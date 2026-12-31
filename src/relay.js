/* ---------- RELAY: the way round when two phones cannot reach each other (guest Wi-Fi, some 4G/5G).
   Same messages, through the public relays that introduce the phones. Each pair of phones shares its own
   AES key (ECDH), so neither the relays nor the other players can read a hand. A peer is 'r:' + its public key. ---------- */
const Relay = (() => {
  const enc = new TextEncoder(), dec = new TextDecoder(), log = (...a) => { if (window.NYE_DEBUG) console.log('[relay]', ...a); };
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const topicOf = async (code, who) => b64(await crypto.subtle.digest('SHA-256', enc.encode('midnight-liars-relay|' + code + '|' + who)));
  let cur = null, hiddenAt = 0;

  function open(code, isHost, onMsg, onJoin) {
    if (cur) return;
    const r = cur = { code, isHost, onMsg, onJoin, socks: new Map(), keys: new Map(), ids: new Set(), host: null, n: 0, signer: createSigner(), dead: false };
    (async () => {
      r.pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
      r.pub = b64(await crypto.subtle.exportKey('raw', r.pair.publicKey));
      r.hostTopic = await topicOf(code, 'host'); r.inbox = isHost ? r.hostTopic : await topicOf(code, r.pub);
      for (let i = 0; !relays().length && i < 50 && !r.dead; i++) await new Promise(f => setTimeout(f, 100));
      if (!r.dead) { relays().forEach(u => dial(r, u)); log('open', isHost ? 'host' : 'guest'); }
    })().catch(e => log('failed', e?.message));
  }
  const relays = () => window.NYE_RELAYS || Object.keys(getRelaySockets());
  function dial(r, url) {
    if (r.dead) return;
    let w; try { w = new WebSocket(url); } catch { return; }
    r.socks.set(url, w);
    w.onopen = () => { w.send(JSON.stringify(['REQ', 'ml' + r.pub.slice(2, 14).replace(/\W/g, ''), { kinds: [topicToKind(r.inbox)], since: Math.floor(Date.now() / 1000) - 60, '#x': [r.inbox] }])); if (!r.isHost && !r.host) knock(r); };
    w.onmessage = m => { try { const [k, , e] = JSON.parse(m.data); if (k === 'EVENT' && !r.ids.has(e.id)) { r.ids.add(e.id); take(r, JSON.parse(e.content)).catch(x => log('bad message', x?.message)); } } catch { } };
    w.onclose = () => { if (r.socks.get(url) === w) setTimeout(() => { if (r.socks.get(url) === w) dial(r, url); }, 4000); };
  }
  const post = async (r, topic, body) => { const e = await createEvent(topic, JSON.stringify({ f: r.pub, ...body }), r.signer); for (const w of r.socks.values()) if (w.readyState === 1) w.send(e); };
  const knock = r => post(r, r.hostTopic, { q: 1 }).catch(() => { });
  function peer(r, pub) { // the shared key for one other phone
    if (!r.keys.has(pub)) r.keys.set(pub, (async () => {
      const other = await crypto.subtle.importKey('raw', unb64(pub), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
      const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: other }, r.pair.privateKey, 256);
      const base = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
      return { got: new Set(), view: 0, inbox: r.isHost ? await topicOf(r.code, pub) : r.hostTopic,
        key: await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode(r.code), info: enc.encode('midnight-liars') }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']) };
    })());
    return r.keys.get(pub);
  }
  async function take(r, d) {
    if (r.dead || typeof d.f !== 'string' || d.f.length > 100 || d.f === r.pub) return;
    const answer = async () => post(r, (await peer(r, d.f)).inbox, { k: 1 });
    if (r.isHost && d.q) return answer();
    if (!r.isHost && d.k) { if (r.host !== d.f) { r.host = d.f; log('found the host'); r.onJoin('r:' + d.f); } return; }
    if (!d.c || (!r.isHost && d.f !== r.host)) return;
    const p = await peer(r, d.f);
    let x; try { x = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(d.i) }, p.key, unb64(d.c)))); }
    catch { if (r.isHost) await answer(); return; } // written for this host before it reloaded: give the new key
    if (r.dead || p.got.has(x.n) || !x.m || typeof x.m !== 'object') return; p.got.add(x.n);
    if (x.m.t === 'view') { if (x.n < p.view) return; p.view = x.n; } // relays may deliver out of order
    r.onMsg(x.m, 'r:' + d.f);
  }
  async function send(data, target) {
    const r = cur; if (!r?.pub) return;
    const pub = target.slice(2), n = ++r.n, p = await peer(r, pub), iv = crypto.getRandomValues(new Uint8Array(12));
    const c = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, p.key, enc.encode(JSON.stringify({ n, m: data })));
    await post(r, p.inbox, { i: b64(iv), c: b64(c) });
  }
  function close() { const r = cur; cur = null; if (r) { r.dead = true; const s = [...r.socks.values()]; r.socks.clear(); s.forEach(w => { try { w.close(); } catch { } }); } }
  /* after a phone was away, its sockets often look open but are not */
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') { hiddenAt = Date.now(); return; }
    const r = cur; if (r && hiddenAt && Date.now() - hiddenAt > 3000) for (const [u, w] of [...r.socks]) { r.socks.delete(u); try { w.close(); } catch { } dial(r, u); }
  });
  return { open, send, close, knock: () => { if (cur?.pub) { cur.host = null; knock(cur); } }, get on() { return !!cur; } };
})();
const viaRelay = peer => typeof peer === 'string' && peer.startsWith('r:');

