/* ---------- NETWORK: host-in-charge, peer to peer. Public relays introduce the phones, and carry the
   messages for a phone that cannot connect directly (relay.js). ---------- */
/* Optional: a TURN server, for direct connections on more networks, e.g.
   [{ urls: 'turn:your.turn.host:3478', username: 'user', credential: 'pass' }] */
const TURN_SERVERS = [];
const Net = (() => {
  let room = null, msg = null, gen = 0;
  const log = (...a) => { if (window.NYE_DEBUG) console.log('[net]', ...a); };
  function open(code, onMsg, onJoin, onLeave, onErr) {
    const g = ++gen, conf = { appId: 'midnight-liars-dice-nye-v1', identity: 'none' };
    if (TURN_SERVERS.length) conf.turnConfig = TURN_SERVERS;
    if (window.NYE_RELAYS) conf.relayConfig = { urls: window.NYE_RELAYS };
    const r = room = joinRoom(conf, code), m = msg = r.makeAction('m');
    const live = fn => x => { if (g === gen) fn(x); };
    m.onMessage((data, { peerId }) => { if (g === gen && data && typeof data === 'object') onMsg(data, peerId); });
    r.onPeerJoin(live(({ peerId }) => { log('join', peerId); onJoin?.(peerId); }));
    r.onPeerLeave(live(({ peerId }) => { log('leave', peerId); onLeave?.(peerId); }));
    r.onError(live(e => { log('error', e.code, e.message); onErr?.(e); }));
  }
  const send = (data, target) => { if (viaRelay(target)) { Relay.send(data, target).catch(e => log('relay send', e?.message)); return; } try { Promise.resolve(msg?.send(data, target ? { target } : undefined)).catch(e => log('send', e?.message)); } catch (e) { log('send', e?.message); } };
  async function close() { gen++; const r = room; room = msg = null; if (r) try { await Promise.race([r.leave(), new Promise(f => setTimeout(f, 1500))]); } catch { } }
  return { open, send, close };
})();

/* The host's phone: owns the full state, checks every move, sends each player only their own view */
const Host = (() => {
  let s = null, hostId = null, code = '', peers = {}, heardOn = {}, seen = {}, sent = {}, timer = null, due = 0, dueV = -1, lastSaved = -1, onView = () => { };
  const SAVE = 'nye-host';
  const push = () => {
    for (const [peer, key] of Object.entries(peers)) { const p = s.players.find(q => q.key === key); if (p && sent[peer] !== s.v) { sent[peer] = s.v; Net.send({ t: 'view', view: Rules.view(s, p.id, hostId) }, peer); } }
    if (lastSaved !== s.v) { lastSaved = s.v; try { localStorage.setItem(SAVE, JSON.stringify({ code, s, hostId, at: Date.now() })); } catch { } }
    onView(Rules.view(s, hostId, hostId));
  };
  function hello(d, peer) {
    if (typeof d.key !== 'string' || d.key.length < 8) return;
    let p = s.players.find(q => q.key === d.key);
    if (p && p.id === hostId) return;
    if (!p) p = Rules.add(s, { key: d.key, name: d.name });
    if (!p) { Net.send({ t: 'busy', full: s.phase === 'lobby' }, peer); return; }
    heardOn[peer] = Date.now();
    const fresh = peers[peer] !== d.key; peers[peer] = d.key; seen[d.key] = Date.now();
    if (fresh || d.v !== s.gid + ':' + s.v) delete sent[peer];
    if (!p.online || p.away) { p.online = true; if (p.away) { p.away = false; p.bot = false; } s.v++; }
    if (sent[peer] === undefined) push(); else Net.send({ t: 'ok' }, peer);
  }
  function message(d, peer) {
    if (d.t === 'hi') return hello(d, peer);
    if (d.t === 'drop') { delete peers[peer]; delete sent[peer]; return; } // that phone now has a direct connection
    const p = s.players.find(q => q.key === peers[peer]); if (!p) return;
    if (d.t === 'act') { const e = Rules.act(s, p.id, d.a, false); if (e) { Net.send({ t: 'err', e }, peer); delete sent[peer]; } push(); }
    if (d.t === 'bye') { delete peers[peer]; if (s.phase === 'lobby') s.players = s.players.filter(q => q !== p); else { p.bot = true; p.away = true; } s.v++; push(); }
  }
  /* every half second: play for the bots, and for anyone who has dropped off */
  function tick() {
    const now = Date.now(); let changed = false;
    for (const peer of Object.keys(peers)) if (viaRelay(peer) && now - (heardOn[peer] || 0) > 20000) { delete peers[peer]; delete sent[peer]; }
    for (const p of s.players) if (!p.bot && p.id !== hostId) { const on = now - (seen[p.key] || 0) < 12000; if (p.online !== on) { p.online = on; changed = true; } }
    if (changed) { s.v++; push(); }
    const stand = p => p.bot || !p.online;
    let todo = null, wait = 0;
    if (s.phase === 'roll') { const p = s.players.find(q => !q.rolled && stand(q)); if (p) { todo = [p, { t: 'roll' }]; wait = p.bot ? 500 : 6000; } }
    if (s.phase === 'bid') { const p = Rules.find(s, s.turn); if (stand(p)) { todo = [p, null]; wait = p.bot ? 1700 + Math.random() * 1200 : 12000; } }
    if (!todo) { dueV = -1; return; }
    if (dueV !== s.v) { dueV = s.v; due = now + wait; return; }
    if (now < due) return;
    Rules.act(s, todo[0].id, todo[1] || Rules.bot(Rules.view(s, todo[0].id, hostId))); push();
  }
  function run(online) {
    peers = {}; heardOn = {}; seen = {}; sent = {}; dueV = -1; clearInterval(timer); timer = setInterval(tick, 500);
    s.players.forEach(p => { if (!p.bot && p.id !== hostId) seen[p.key] = Date.now(); });
    Relay.close();
    if (online) Net.open(code, message, null, peer => { const k = peers[peer]; delete peers[peer]; delete sent[peer]; if (k && !Object.values(peers).includes(k)) seen[k] = 0; });
    if (online) Relay.open(code, true, message, () => { });
    push();
  }
  const saved = () => { try { const x = JSON.parse(localStorage.getItem(SAVE)); return x && x.code && Date.now() - x.at < 6 * 36e5 ? x : null; } catch { return null; } };
  return {
    start(c, name, cb) { onView = cb; code = c; s = Rules.create(); hostId = Rules.add(s, { name }).id; run(!!c); },
    resume(cb) { const x = saved(); if (!x) return null; onView = cb; ({ code, s, hostId } = x); s.v++; run(true); return code; },
    saved, act(a) { const e = Rules.act(s, hostId, a, true); push(); return e; },
    addBot() { const used = s.players.map(p => p.name), n = ['Magnum', 'Bulle', 'Cuvée', 'Sabre', 'Brut'].find(x => !used.includes(x)); Rules.add(s, { name: n || 'Bot', bot: true }); push(); },
    stop() { clearInterval(timer); s = null; onView = () => { }; try { localStorage.removeItem(SAVE); } catch { } Relay.close(); return Net.close(); },
    debug: () => s,
  };
})();

/* Everyone else: say hello until the host answers, then keep checking in so a dropped phone finds its seat again */
const Guest = (() => {
  let code, name, key, host = null, heard = 0, opened = 0, beat = 0, v = '', timer = null, cb = {}, state = '';
  const status = x => { if (x !== state) { state = x; cb.status(x); } };
  const hi = peer => Net.send({ t: 'hi', key, name, v }, peer);
  function take(d, peer) {
    const better = viaRelay(host) && !viaRelay(peer);
    if (host && peer !== host && !viaRelay(host) && Date.now() - heard < 8000) return; // a direct host keeps its place
    if (!['view', 'ok', 'busy', 'err'].includes(d.t)) return;
    if (better) Net.send({ t: 'drop' }, host);
    if (!viaRelay(peer) && Relay.on) setTimeout(() => { if (!viaRelay(host)) Relay.close(); }, 1000);
    host = peer; heard = Date.now();
    if (d.t === 'busy') return status(d.full ? 'full' : 'busy');
    status('on');
    if (d.t === 'view' && d.view) { v = d.view.gid + ':' + d.view.v; cb.view(d.view); }
    if (d.t === 'err') cb.err(d.e);
  }
  function connect() {
    opened = Date.now(); if (!viaRelay(host)) host = null;
    Net.open(code, take, hi, peer => { if (peer === host) { host = null; heard = 0; } }, e => { if (e.code === 'peer-connect-failed' && !host) cb.err('blocked'); });
  }
  function tick() {
    const quiet = Date.now() - heard, age = Date.now() - opened;
    if (quiet > 11000) { status(state === '' || state === 'find' ? 'find' : 'lost'); if (viaRelay(host)) Relay.knock(); host = null; if (age > 25000) { opened = Date.now(); Net.close().then(connect); return; } }
    if (!viaRelay(host) && quiet > 5000 && age > 4000) { // nothing directly: go through the relays, and keep trying directly
      if (Relay.on) Relay.knock(); else Relay.open(code, false, take, hi);
    }
    if (viaRelay(host) && ++beat % 2) return; // relays are shared: check in half as often
    hi(host || undefined);
  }
  return {
    join(c, n, callbacks) {
      code = c; name = n; cb = callbacks; v = ''; state = ''; heard = 0; host = null; beat = 0; Relay.close();
      const K = 'nye-key-' + c; try { key = sessionStorage.getItem(K) || localStorage.getItem(K) || Rules.uid(); sessionStorage.setItem(K, key); localStorage.setItem(K, key); } catch { key = Rules.uid(); }
      status('find'); connect(); clearInterval(timer); timer = setInterval(tick, 2500);
    },
    wake() { if (timer && code) hi(host || undefined); },
    act: a => Net.send({ t: 'act', a }, host || undefined),
    stop() { clearInterval(timer); timer = null; Net.send({ t: 'bye' }, host || undefined); return new Promise(r => setTimeout(r, 150)).then(() => { Relay.close(); return Net.close(); }); },
  };
})();
