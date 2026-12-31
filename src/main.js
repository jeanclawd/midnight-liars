/* ---------- TEXT ---------- */
const TXT = {
  en: { title: 'Midnight Liars', sub: 'A bluffing dice game for 2 to 6 phones', name: 'Your name', host: 'Host a table', join: 'Join', joinT: 'Join table', code: 'Table code', solo: 'Practise against bots', resume: 'Return to your table', rules: 'How to play', close: 'Close', leave: 'Leave', sound: 'Sound', on: 'on', off: 'off',
    scan: 'Friends scan this to join', share: 'Share the link', copied: 'Link copied', bot: 'Add a bot', remove: 'Remove', start: 'Start the game', need: 'Waiting for players', hostStarts: 'The host starts the game', dice: 'Dice each', wild: 'Ones are wild', yes: 'Yes', no: 'No', you: 'you', botTag: 'bot', noshare: 'Open this page from its https:// address to invite friends. A file opened from your disk cannot be shared.',
    roll: 'Roll your dice', shake: 'Shake your phone, or tap', rolling: 'Waiting for {n}', yourTurn: 'Your turn', open: 'Make the first bid', raise: 'Raise the bid, or call the bluff', theirTurn: '{n} is thinking', bid: 'Bid', liar: 'Liar!', less: 'Fewer', more: 'More', face: 'Face {n}',
    cups: 'Cups up…', called: '{a} doubted {b}', found: 'found, {q} bid', holds: 'The bid holds', bluff: 'Bluff caught', loses: '{n} loses a die', youLose: 'You lose a die', out: '{n} is out', youOut: 'You are out', next: 'Next round', finish: 'See the winner', watch: 'You are out, enjoy the show', round: 'Round {n}',
    wins: '{n} wins', youWin: 'You win', party: 'Start the countdown', waitParty: '{n} can start the countdown', again: 'Back to the table', waitAgain: 'The host can start a new game', happy: 'Happy New Year', tap: 'Tap to return',
    find: 'Looking for the table…', findHelp: 'Check the code, and keep the host’s screen on. Both phones on the same Wi-Fi works best.', lost: 'Connection lost. Finding your seat again…', busy: 'A game is in progress. You will get a seat when it ends.', full: 'This table is full.', midnight: 'Midnight in {t}', blocked: 'This network is blocking direct connections. Try the same Wi-Fi or mobile data.', nameNeed: 'Enter your name first', codeNeed: 'Enter the 5-letter table code', low: 'That bid is too low', gone: 'Leave the table?', stay: 'Stay', hostGone: 'You are hosting, so leaving ends the game for everyone.', keep: 'Keep this screen on: your phone runs the game.', err: 'That move did not go through', install: 'Install the app', installT: 'Add it to your home screen', installHelp: ['Tap the Share button in your browser.', 'Choose “Add to Home Screen”.', 'Open Midnight Liars from its icon. To join a friend, type the five-letter table code.'],
    help: ['Everyone rolls in secret. You see only your own dice.', 'Bid on all the dice at the table: “4×{5}” means at least four fives in total.', 'Each bid must go up: more dice, or the same number on a higher face.', 'Think the last bid is too high? Call “Liar!” and all the cups lift.', 'If the bid holds, the doubter loses a die. If not, the bidder does. Last player with dice wins.', 'With “Ones are wild”, every one counts as any face.'] },
  fr: { title: 'Menteurs de minuit', sub: 'Un jeu de dés et de bluff pour 2 à 6 téléphones', name: 'Ton prénom', host: 'Créer une table', join: 'Rejoindre', joinT: 'Rejoindre la table', code: 'Code de la table', solo: 'S’entraîner contre des bots', resume: 'Retourner à ta table', rules: 'Règles du jeu', close: 'Fermer', leave: 'Quitter', sound: 'Son', on: 'activé', off: 'coupé',
    scan: 'Tes amis scannent ce code', share: 'Partager le lien', copied: 'Lien copié', bot: 'Ajouter un bot', remove: 'Retirer', start: 'Lancer la partie', need: 'En attente de joueurs', hostStarts: 'L’hôte lance la partie', dice: 'Dés par joueur', wild: 'As jokers', yes: 'Oui', no: 'Non', you: 'toi', botTag: 'bot', noshare: 'Ouvre cette page depuis son adresse https:// pour inviter des amis. Un fichier ouvert depuis ton disque ne se partage pas.',
    roll: 'Lance tes dés', shake: 'Secoue ton téléphone, ou touche', rolling: 'On attend {n}', yourTurn: 'À toi', open: 'Fais la première annonce', raise: 'Monte l’annonce, ou crie au menteur', theirTurn: '{n} réfléchit', bid: 'Annoncer', liar: 'Menteur !', less: 'Moins', more: 'Plus', face: 'Face {n}',
    cups: 'On soulève les gobelets…', called: '{a} doute de {b}', found: 'trouvés, {q} annoncés', holds: 'L’annonce tient', bluff: 'Bluff démasqué', loses: '{n} perd un dé', youLose: 'Tu perds un dé', out: '{n} est éliminé·e', youOut: 'Tu es éliminé·e', next: 'Manche suivante', finish: 'Voir qui gagne', watch: 'Éliminé·e, profite du spectacle', round: 'Manche {n}',
    wins: '{n} gagne', youWin: 'Tu gagnes', party: 'Lancer le compte à rebours', waitParty: '{n} peut lancer le compte à rebours', again: 'Retour à la table', waitAgain: 'L’hôte peut relancer une partie', happy: 'Bonne année', tap: 'Touche pour revenir',
    find: 'Recherche de la table…', findHelp: 'Vérifie le code et garde l’écran de l’hôte allumé. Le même Wi-Fi marche le mieux.', lost: 'Connexion perdue. On retrouve ta place…', busy: 'Une partie est en cours. Tu auras une place à la fin.', full: 'Cette table est complète.', midnight: 'Minuit dans {t}', blocked: 'Ce réseau bloque les connexions directes. Essaie le même Wi-Fi ou la 4G/5G.', nameNeed: 'Entre d’abord ton prénom', codeNeed: 'Entre le code à 5 lettres', low: 'Cette annonce est trop basse', gone: 'Quitter la table ?', stay: 'Rester', hostGone: 'Tu es l’hôte : si tu pars, la partie s’arrête pour tout le monde.', keep: 'Garde cet écran allumé : ton téléphone fait tourner la partie.', err: 'Ce coup n’est pas passé', install: 'Installer l’appli', installT: 'Ajoute-la à l’écran d’accueil', installHelp: ['Touche le bouton Partager de ton navigateur.', 'Choisis « Sur l’écran d’accueil ».', 'Ouvre Midnight Liars avec son icône. Pour rejoindre un ami, tape le code à cinq lettres.'],
    help: ['Chacun lance ses dés en secret. Tu ne vois que les tiens.', 'Annonce sur tous les dés de la table : « 4×{5} » veut dire au moins quatre cinq en tout.', 'Chaque annonce doit monter : plus de dés, ou autant sur une face plus haute.', 'L’annonce te semble trop haute ? Crie « Menteur ! » et tous les gobelets se lèvent.', 'Si l’annonce tient, celui qui doute perd un dé. Sinon, c’est l’annonceur. Le dernier avec des dés gagne.', 'Avec « As jokers », chaque un compte pour n’importe quelle face.'] },
};
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, x) { try { localStorage.setItem(k, x); } catch { } } };
let lang = store.get('nye-lang') || (/^fr/i.test(navigator.language) ? 'fr' : 'en');
const t = (k, o = {}) => (TXT[lang][k] ?? k).replace(/\{(\w+)\}/g, (m, x) => o[x] ?? m);

/* ---------- UI ---------- */
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const face = (n, cls = '') => `<svg class="die ${cls}" viewBox="0 0 100 100" role="img" aria-label="${n}"><rect x="3" y="3" width="94" height="94" rx="20"/>${PIPS[n].map(([x, y]) => `<circle cx="${x * 100}" cy="${y * 100}" r="${n === 1 ? 13 : 9.5}"/>`).join('')}</svg>`;
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ', newCode = () => Array.from({ length: 5 }, () => LETTERS[Rules.rnd(LETTERS.length)]).join('');
const clean = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5), hashCode = () => clean(location.hash.slice(1));
let mode = 'home', code = '', view = null, link = '', sel = { q: 1, f: 2 }, dialog = '', revealAt = 0, partySeen = 0, partyOn = false, html = '', leaving = false, name = store.get('nye-name') || '';
const canShare = location.protocol.startsWith('http');
const me = () => view?.players.find(p => p.id === view.me), P = id => view.players.find(p => p.id === id), isHost = () => view && view.me === view.host;

function toast(x) { const e = $('#toast'); e.textContent = x; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 3200); }

function onView(v) {
  if (window.NYE_DEBUG) (window.nyeLog ||= []).push(JSON.stringify(v));
  const old = view; view = v;
  const fresh = !old || old.gid !== v.gid;
  if (v.phase === 'reveal' && (fresh || old.phase !== 'reveal')) { revealAt = Date.now(); navigator.vibrate?.(60); setTimeout(render, 2550); }
  if (v.phase === 'bid' && v.turn === v.me && (fresh || old.turn !== v.me || old.phase !== 'bid')) {
    Sound.turn(); navigator.vibrate?.([40, 60, 40]);
    const lo = v.wild ? 2 : 1; sel = !v.bid ? { q: 1, f: lo } : v.bid.f < 6 ? { q: v.bid.q, f: v.bid.f + 1 } : { q: v.bid.q + 1, f: lo };
  }
  if (!fresh && v.party > old.party) countdown(10);
  Scene.sync(v); render();
}

function home() {
  const h = hashCode(), sv = Host.saved();
  return `<label class="field"><span>${t('name')}</span><input id="name" maxlength="14" autocomplete="given-name" value="${esc(name)}"></label>
  ${h ? `<button class="go" data-a="join">${t('joinT')} ${h}</button><button data-a="nohash">${t('host')}</button>`
      : `<button class="go" data-a="host">${t('host')}</button>
  <div class="row"><input id="code" class="code" maxlength="5" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="${t('code')}" aria-label="${t('code')}"><button data-a="join">${t('join')}</button></div>`}
  ${sv && !h ? `<button data-a="resume">${t('resume')} ${sv.code}</button>` : ''}
  <div class="row links"><button class="link" data-a="solo">${t('solo')}</button><button class="link" data-a="rules">${t('rules')}</button></div>
  ${canInstall() ? `<button class="link" data-a="install">${t('install')}</button>` : ''}`;
}
function qr(text) { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="QR ${code}"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#1d0a22"/></svg>`; }
function lobby() {
  const h = isHost(), v = view, seg = (label, a, opts) => `<div class="opt"><span>${label}</span><div class="seg">${opts.map(([x, l, on]) => `<button data-a="${a}" data-x="${x}" aria-pressed="${on}" ${h ? '' : 'disabled'}>${l}</button>`).join('')}</div></div>`;
  return `${h && mode === 'host' ? (canShare ? `<div class="invite">${qr(link)}<div><span>${t('scan')}</span><strong class="big">${code}</strong><button data-a="share">${t('share')}</button></div></div>` : `<p class="note">${t('noshare')}</p>`) : ''}
  <ul class="people">${v.players.map(p => `<li style="--c:${COLORS[p.color]}" class="${p.online || p.bot ? '' : 'off'}"><b>${esc(p.name)}</b>${p.id === v.me ? `<i>${t('you')}</i>` : p.bot ? `<i>${t('botTag')}</i>` : ''}${h && p.id !== v.me ? `<button class="x" data-a="kick" data-x="${p.id}" aria-label="${t('remove')} ${esc(p.name)}">×</button>` : ''}</li>`).join('')}
  ${h && v.players.length < Rules.MAX ? `<li class="add"><button data-a="bot">+ ${t('bot')}</button></li>` : ''}</ul>
  <div class="opts">${seg(t('dice'), 'dice', [[5, 5, v.start === 5], [3, 3, v.start === 3]])}${seg(t('wild'), 'wild', [[0, t('no'), !v.wild], [1, t('yes'), v.wild]])}</div>
  ${h ? `<button class="go" data-a="start" ${v.players.length < 2 ? 'disabled' : ''}>${v.players.length < 2 ? t('need') : t('start')}</button>` : `<p class="wait">${t('hostStarts')}</p>`}`;
}
const names = l => l.map(p => esc(p.name)).join(', ');
function bidding() {
  const v = view, tot = Rules.total(v), lo = v.wild ? 2 : 1;
  if (me().count === 0) return `<p class="wait">${t('watch')}</p>`;
  if (v.turn !== v.me) return `<p class="wait">${t('theirTurn', { n: esc(P(v.turn).name) })}</p>`;
  const minQ = f => Rules.minQ(v.bid, f), any = [1, 2, 3, 4, 5, 6].some(f => f >= lo && minQ(f) <= tot);
  return `<p class="turn"><b>${t('yourTurn')}</b> ${t(v.bid ? 'raise' : 'open')}</p>
  ${any ? `<div class="pick"><div class="step"><button data-a="q" data-x="-1" aria-label="${t('less')}" ${sel.q <= minQ(sel.f) ? 'disabled' : ''}>−</button><output>${sel.q}</output><button data-a="q" data-x="1" aria-label="${t('more')}" ${sel.q >= tot ? 'disabled' : ''}>+</button></div>
  <div class="faces">${[1, 2, 3, 4, 5, 6].filter(f => f >= lo).map(f => `<button data-a="f" data-x="${f}" aria-label="${t('face', { n: f })}" aria-pressed="${f === sel.f}" ${minQ(f) > tot ? 'disabled' : ''}>${face(f)}</button>`).join('')}</div></div>` : ''}
  <div class="row act">${v.bid ? `<button class="liar" data-a="call">${t('liar')}</button>` : ''}${any ? `<button class="go" data-a="bid">${t('bid')} ${sel.q}×${face(sel.f)}</button>` : ''}</div>`;
}
function reveal() {
  const v = view, r = v.reveal, late = Date.now() - revealAt > 2500, l = P(r.loser), mine = r.loser === v.me;
  if (!late) return `<p class="wait"><b>${t('called', { a: esc(P(r.caller).name), b: esc(P(r.bidder).name) })}</b><br>${t('cups')}</p>`;
  return `<div class="result"><strong>${r.count}×${face(r.f)}</strong><span>${t('found', { q: r.q })}</span></div>
  <p class="wait"><b>${t(r.holds ? 'holds' : 'bluff')}.</b> ${r.out ? (mine ? t('youOut') : t('out', { n: esc(l.name) })) : mine ? t('youLose') : t('loses', { n: esc(l.name) })}.</p>
  <button class="go" data-a="next">${t(Rules.alive(v).length === 1 ? 'finish' : 'next')}</button>`;
}
function over() {
  const v = view, w = P(v.winner), can = isHost() || v.me === v.winner || w.bot;
  return `<p class="crown">${v.me === v.winner ? t('youWin') : t('wins', { n: esc(w.name) })}</p>
  ${can ? `<button class="go" data-a="party">${t('party')}</button>` : `<p class="wait">${t('waitParty', { n: esc(w.name) })}</p>`}
  ${isHost() ? `<button data-a="lobby">${t('again')}</button>` : `<p class="note">${t('waitAgain')}</p>`}`;
}
function panel() {
  if (dialog === 'rules') return `<h2>${t('rules')}</h2><ol class="help">${TXT[lang].help.map(x => `<li>${esc(x).replace('{5}', face(5))}</li>`).join('')}</ol><button class="go" data-a="close">${t('close')}</button>`;
  if (dialog === 'install') return `<h2>${t('installT')}</h2><ol class="help">${TXT[lang].installHelp.map(x => `<li>${esc(x)}</li>`).join('')}</ol><button class="go" data-a="close">${t('close')}</button>`;
  if (dialog === 'leave') return `<h2>${t('gone')}</h2>${mode === 'host' ? `<p>${t('hostGone')}</p>` : ''}<div class="row act"><button data-a="close">${t('stay')}</button><button class="liar" data-a="quit">${t('leave')}</button></div>`;
  if (mode === 'home') return home();
  if (mode === 'guest' && (net !== 'on' || !view)) return `<p class="wait"><b>${t(net || 'find')}</b></p>${net === 'busy' || net === 'full' ? '' : `<p class="note">${t('findHelp')}</p>`}<button data-a="quit">${t('leave')}</button>`;
  if (view.phase === 'lobby') return lobby();
  if (view.phase === 'roll') { const w = view.players.filter(p => !p.rolled); return me().rolled ? `<p class="wait">${me().count ? t('rolling', { n: names(w) }) : t('watch')}</p>` : `<button class="go tall" data-a="roll">${t('roll')}</button><p class="note">${t('shake')}</p>`; }
  if (view.phase === 'bid') return bidding();
  if (view.phase === 'reveal') return reveal();
  return over();
}
let net = '';
function render() {
  const p = $('#panel'), h = panel(); document.body.dataset.mode = mode; document.documentElement.lang = lang;
  if (h !== html) { const had = document.activeElement?.closest?.('#panel') ? [document.activeElement.dataset.a, document.activeElement.dataset.x] : null; html = p.innerHTML = h; if (had?.[0]) p.querySelector(`[data-a="${had[0]}"]${had[1] ? `[data-x="${had[1]}"]` : ''}`)?.focus({ preventScroll: true }); }
  $('#title').innerHTML = `<h1>${t('title')}</h1><p>${t('sub')}</p>`;
  $('#info').textContent = view && view.round ? t('round', { n: view.round }) : mode === 'home' || mode === 'solo' ? '' : code;
  $('#lang').textContent = lang === 'en' ? 'FR' : 'EN'; $('#lang').setAttribute('aria-label', lang === 'en' ? 'Français' : 'English');
  $('#snd').textContent = `${t('sound')} ${t(Sound.muted ? 'off' : 'on')}`; $('#help').textContent = '?'; $('#help').setAttribute('aria-label', t('rules'));
  $('#out').textContent = t('leave'); $('#out').hidden = mode === 'home'; $('#snd').hidden = false;
  measure();
}
const measure = () => Scene.setInset(mode === 'home' ? Math.min(150, innerHeight * .2) : $('#bar').offsetHeight, $('#panel').offsetHeight + 46);

/* ---------- MOVES ---------- */
function act(a) { if (mode === 'guest') return Guest.act(a); const e = Host.act(a); if (e) toast(t(e === 'low' ? 'low' : 'err')); }
let rolledFor = '';
function roll() {
  if (!view || view.phase !== 'roll' || me().rolled) return; const k = view.gid + view.round; if (rolledFor === k) return; rolledFor = k;
  Scene.shakeMine(); Sound.rattle(); navigator.vibrate?.([30, 30, 30, 30, 60]); setTimeout(() => { act({ t: 'roll' }); setTimeout(() => { rolledFor = ''; }, 2500); }, 550);
}
let motionOn = false, jolt = 0, joltAt = 0;
function motion() { // must be called from a tap: iPhones ask for permission
  if (motionOn || !window.DeviceMotionEvent) return; motionOn = true;
  const listen = () => addEventListener('devicemotion', e => { const a = e.accelerationIncludingGravity; if (!a) return; const g = Math.abs(Math.hypot(a.x, a.y, a.z) - 9.8), now = Date.now(); if (now - joltAt > 700) jolt = 0; if (g > 9) { jolt++; joltAt = now; if (jolt >= 4) { jolt = 0; roll(); } } });
  if (DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().then(r => r === 'granted' && listen()).catch(() => { }); else listen();
}
let lock = null; async function awake() { try { if (mode !== 'home' && document.visibilityState === 'visible' && (!lock || lock.released)) lock = await navigator.wakeLock?.request('screen'); } catch { } }
function session(x) { try { x ? sessionStorage.setItem('nye-at', JSON.stringify(x)) : sessionStorage.removeItem('nye-at'); } catch { } }
const setHash = c => { try { history.replaceState(null, '', location.pathname + location.search + (c ? '#' + c : '')); } catch { } link = location.href.split('#')[0] + '#' + c; };
function takeName() { const e = $('#name'); name = (e ? e.value : name).trim(); if (!name) { toast(t('nameNeed')); e?.focus(); return false; } store.set('nye-name', name); return true; }
function enter(m, c) { mode = m; code = c; view = null; net = ''; dialog = ''; setHash(m === 'solo' ? '' : c); session(m === 'solo' ? null : { m, c }); awake(); }
function hostTable() { enter('host', newCode()); Host.start(code, name, onView); toast(t('keep')); }
function joinTable(c) { enter('guest', c); Guest.join(c, name, { view: onView, status: x => { net = x; render(); }, err: e => toast(t(['blocked', 'low'].includes(e) ? e : 'err')) }); render(); }
function resumeTable() { enter('host', Host.saved().code); Host.resume(onView); }
async function quit() { if (leaving) return; leaving = true; const m = mode; mode = 'home'; dialog = ''; view = null; session(null); setHash(''); stopParty(); Scene.sync(null); render(); lock?.release?.().catch(() => { }); lock = null; await (m === 'guest' ? Guest.stop() : Host.stop()); leaving = false; render(); }
async function share() { try { if (navigator.share) return await navigator.share({ title: t('title'), url: link }); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(link); toast(t('copied')); } catch { toast(link); } }

/* ---------- APP: install and offline ---------- */
const installed = () => navigator.standalone === true || matchMedia('(display-mode:standalone)').matches;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let prompter = null;
const canInstall = () => !installed() && !!(prompter || (isApple && location.protocol === 'https:'));
async function install() {
  if ($('#name')) name = $('#name').value;
  if (!prompter) { dialog = 'install'; return render(); } // iPhones have no install prompt, so explain the steps
  const p = prompter; prompter = null; try { await p.prompt(); } catch { } render();
}
const refreshHome = () => { if (mode === 'home' && !dialog) { if ($('#name')) name = $('#name').value; render(); } };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompter = e; refreshHome(); });
addEventListener('appinstalled', () => { prompter = null; refreshHome(); });
if ('serviceWorker' in navigator && canShare) navigator.serviceWorker.register('sw.js').catch(() => { }); // still playable without it

const actions = {
  install,
  host: () => takeName() && !leaving && hostTable(), solo() { if (leaving) return; name = $('#name').value.trim() || name || t('you'); enter('solo', ''); Host.start('', name, onView); for (let i = 0; i < 3; i++) Host.addBot(); },
  join() { const c = hashCode() || clean($('#code')?.value); if (!takeName() || leaving) return; if (c.length !== 5) { toast(t('codeNeed')); $('#code')?.focus(); return; } joinTable(c); },
  resume: () => resumeTable(), nohash() { name = $('#name').value; setHash(''); render(); }, rules() { if ($('#name')) name = $('#name').value; dialog = 'rules'; render(); }, close() { dialog = ''; render(); }, leave() { dialog = 'leave'; render(); }, quit, share,
  bot: () => Host.addBot(), kick: x => act({ t: 'kick', id: x }), dice: x => act({ t: 'opt', start: +x }), wild: x => act({ t: 'opt', wild: x === '1' }), start: () => act({ t: 'start' }), roll,
  q(x) { sel.q = Math.max(Rules.minQ(view.bid, sel.f), Math.min(Rules.total(view), sel.q + +x)); render(); }, f(x) { sel.f = +x; sel.q = Math.max(sel.q, Rules.minQ(view.bid, sel.f)); render(); },
  bid: () => act({ t: 'bid', q: sel.q, f: sel.f }), call: () => act({ t: 'call' }), next: () => act({ t: 'next', round: view.round }), party: () => act({ t: 'party' }), lobby: () => act({ t: 'lobby' }),
};
document.addEventListener('click', e => { Sound.wake(); const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; if (['host', 'join', 'solo', 'resume', 'roll', 'start'].includes(b.dataset.a)) motion(); actions[b.dataset.a](b.dataset.x); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'name') $('#panel .go').click(); if (e.key === 'Enter' && e.target.id === 'code') actions.join(); });
$('#lang').onclick = () => { if ($('#name')) name = $('#name').value; lang = lang === 'en' ? 'fr' : 'en'; store.set('nye-lang', lang); render(); };
$('#snd').onclick = () => { Sound.toggle(); render(); }; $('#help').onclick = () => { if ($('#name')) name = $('#name').value; dialog = dialog === 'rules' ? '' : 'rules'; render(); };
$('#out').onclick = () => { if (mode === 'solo' || (mode === 'guest' && !view)) quit(); else { dialog = 'leave'; render(); } };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { awake(); if (mode === 'guest') Guest.wake(); } });
addEventListener('hashchange', () => { if (mode === 'home') render(); });

/* ---------- MIDNIGHT ---------- */
const newYear = () => { const d = new Date(); return d.getMonth() === 0 && d.getDate() < 8 ? d.getFullYear() : d.getFullYear() + 1; };
let cd = null;
function countdown(n) {
  if (partyOn) return; partyOn = true; const el = $('#count'), year = String(newYear()); el.hidden = false; let end = Date.now() + n * 1000, shown = null; Scene.lift(true); document.body.classList.add('party');
  cd = setInterval(() => {
    const left = Math.ceil((end - Date.now()) / 1000); if (left === shown) return; shown = left;
    if (left > 0) { el.innerHTML = `<strong>${left}</strong>`; Sound.bell(false); navigator.vibrate?.(40); }
    else { clearInterval(cd); Sound.bell(true); navigator.vibrate?.([200, 80, 200]); el.innerHTML = `<p>${t('happy')}</p><button class="link" id="back">${t('tap')}</button>`; Scene.party(year); cd = setTimeout(stopParty, 20000); el.onclick = stopParty; }
  }, 80);
}
function stopParty() { if (!partyOn) return; partyOn = false; clearInterval(cd); clearTimeout(cd); const el = $('#count'); el.onclick = null; el.hidden = true; el.innerHTML = ''; Scene.lift(false); document.body.classList.remove('party'); }
let realDone = false;
setInterval(() => { // the real midnight, on every phone, whatever is happening in the game
  const d = new Date(), ms = new Date(d.getFullYear() + 1, 0, 1) - d, el = $('#clock'); if (ms > 864e5) { el.textContent = ''; return; }
  const s = Math.ceil(ms / 1000), z = x => String(x).padStart(2, '0'); el.textContent = t('midnight', { t: `${s / 3600 | 0}:${z((s % 3600) / 60 | 0)}:${z(s % 60)}` });
  if (s <= 10 && !realDone) { realDone = true; stopParty(); countdown(ms / 1000); }
}, 250);

/* ---------- START ---------- */
Scene.init($('#stage'), $('#tags')); new ResizeObserver(measure).observe($('#panel')); render();
document.fonts?.ready.then(measure);
(() => { let at = null; try { at = JSON.parse(sessionStorage.getItem('nye-at')); } catch { } if (!at) return; // a reload puts you back in your seat
  if (at.m === 'host' && Host.saved()?.code === at.c) resumeTable(); else if (at.m === 'guest' && name && (!hashCode() || hashCode() === at.c)) joinTable(at.c); })();
