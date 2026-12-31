/* ---------- RULES: plain functions over one state object, no graphics, no network ---------- */
const Rules = (() => {
  const MAX = 6;
  const rnd = n => { // unbiased random integer 0..n-1
    const lim = 256 - 256 % n, b = new Uint8Array(1);
    do crypto.getRandomValues(b); while (b[0] >= lim);
    return b[0] % n;
  };
  const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
  const create = () => ({ gid: uid().slice(0, 6), v: 1, phase: 'lobby', players: [], seq: 0, start: 5, wild: false,
    round: 0, turn: null, bid: null, reveal: null, winner: null, party: 0, first: null });
  const find = (s, id) => s.players.find(p => p.id === id);
  const alive = s => s.players.filter(p => p.count > 0);
  const total = s => s.players.reduce((n, p) => n + p.count, 0);

  function add(s, { key, name, bot = false }) {
    if (s.phase !== 'lobby' || s.players.length >= MAX) return null;
    let color = 0; while (s.players.some(p => p.color === color)) color++;
    let base = String(name || '').trim().slice(0, 14) || '?', n = base, i = 2;
    while (s.players.some(p => p.name === n)) n = base + ' ' + i++;
    const p = { id: 'p' + ++s.seq, key: key || uid(), name: n, bot, online: true, color, count: 0, dice: [], rolled: false };
    s.players.push(p); s.v++;
    return p;
  }
  function nextAlive(s, id) {
    const i = s.players.findIndex(p => p.id === id), n = s.players.length;
    for (let k = 1; k <= n; k++) { const p = s.players[(i + k) % n]; if (p.count > 0) return p.id; }
    return null;
  }
  function startRound(s, first) {
    s.round++; s.phase = 'roll'; s.bid = null; s.reveal = null; s.turn = first;
    for (const p of s.players) { p.rolled = p.count === 0; p.dice = Array.from({ length: p.count }, () => 1 + rnd(6)); }
  }
  /* Lowest quantity that legally raises `bid` on face f */
  const minQ = (bid, f) => !bid ? 1 : f > bid.f ? bid.q : bid.q + 1;
  const canBid = (s, q, f) => Number.isInteger(q) && Number.isInteger(f) && f >= (s.wild ? 2 : 1) && f <= 6 && q >= minQ(s.bid, f) && q <= total(s);
  const matches = (d, f, wild) => d === f || (wild && d === 1);

  /* Applies one action. Returns null when accepted, or an error code. */
  function act(s, id, a, isHost = false) {
    const p = find(s, id);
    if (!p || !a) return 'unknown';
    const done = () => { s.v++; return null; };
    switch (a.t) {
      case 'start':
        if (!isHost) return 'host'; if (s.phase !== 'lobby') return 'phase'; if (s.players.length < 2) return 'players';
        s.players.forEach(q => { q.count = s.start; }); s.round = 0; s.winner = null; s.party = 0;
        startRound(s, s.players[rnd(s.players.length)].id); return done();
      case 'opt':
        if (!isHost) return 'host'; if (s.phase !== 'lobby') return 'phase';
        if ([3, 5].includes(a.start)) s.start = a.start; if (typeof a.wild === 'boolean') s.wild = a.wild; return done();
      case 'kick':
        if (!isHost) return 'host'; if (s.phase !== 'lobby' || a.id === id) return 'phase';
        s.players = s.players.filter(q => q.id !== a.id); return done();
      case 'lobby':
        if (!isHost) return 'host'; if (s.phase !== 'over') return 'phase';
        s.phase = 'lobby'; s.bid = s.reveal = s.turn = null; s.players.forEach(q => { q.count = 0; q.dice = []; }); return done();
      case 'roll':
        if (s.phase !== 'roll' || p.rolled) return 'phase';
        p.rolled = true; if (s.players.every(q => q.rolled)) s.phase = 'bid'; return done();
      case 'bid':
        if (s.phase !== 'bid') return 'phase'; if (s.turn !== id) return 'turn'; if (!canBid(s, a.q, a.f)) return 'low';
        s.bid = { q: a.q, f: a.f, by: id }; s.turn = nextAlive(s, id); return done();
      case 'call': {
        if (s.phase !== 'bid') return 'phase'; if (s.turn !== id) return 'turn'; if (!s.bid) return 'nobid';
        const { q, f, by } = s.bid;
        const count = s.players.flatMap(x => x.dice).filter(d => matches(d, f, s.wild)).length;
        const holds = count >= q, loser = find(s, holds ? id : by);
        loser.count--;
        s.reveal = { q, f, count, holds, caller: id, bidder: by, loser: loser.id, out: loser.count === 0 };
        s.first = loser.count ? loser.id : nextAlive(s, loser.id);
        s.phase = 'reveal'; s.turn = null; return done();
      }
      case 'next':
        if (s.phase !== 'reveal' || a.round !== s.round) return 'phase';
        if (alive(s).length === 1) { s.phase = 'over'; s.winner = alive(s)[0].id; s.players.forEach(q => { q.dice = []; }); }
        else startRound(s, s.first);
        return done();
      case 'party':
        if (s.phase !== 'over') return 'phase';
        if (!(isHost || id === s.winner || find(s, s.winner).bot)) return 'turn';
        s.party++; return done();
    }
    return 'unknown';
  }
  /* The ONLY thing a player is ever sent: everyone else's dice are left out until the reveal. */
  function view(s, id, hostId) {
    const { gid, v, phase, start, wild, round, turn, bid, reveal, winner, party } = s;
    return { gid, v, phase, start, wild, round, turn, bid, reveal, winner, party, me: id, host: hostId,
      players: s.players.map(p => ({ id: p.id, name: p.name, bot: p.bot, online: p.online, color: p.color, count: p.count, rolled: p.rolled,
        dice: phase === 'reveal' || (p.id === id && p.rolled) ? p.dice.slice() : null })) };
  }
  /* Chance that at least k of n unseen dice match */
  function atLeast(k, n, p) {
    if (k <= 0) return 1; if (k > n) return 0;
    let sum = 0, c = 1;
    for (let i = 0; i <= n; i++) { if (i >= k) sum += c * p ** i * (1 - p) ** (n - i); c = c * (n - i) / (i + 1); }
    return sum;
  }
  /* Computer player: decides from its own view only, exactly like a person */
  function bot(v, rand = Math.random) {
    const mine = v.players.find(p => p.id === v.me).dice, tot = v.players.reduce((n, p) => n + p.count, 0);
    const unseen = tot - mine.length, p = v.wild ? 1 / 3 : 1 / 6;
    const chance = (q, f) => atLeast(q - mine.filter(d => matches(d, f, v.wild)).length, unseen, p);
    const opts = [];
    for (let f = v.wild ? 2 : 1; f <= 6; f++) {
      const lo = minQ(v.bid, f);
      for (let q = lo; q <= Math.min(tot, lo + (v.bid ? 1 : Math.ceil(tot / 3))); q++) {
        const c = chance(q, f); opts.push({ t: 'bid', q, f, c, w: c + (v.bid ? 0 : q / tot * 1.1) + rand() * .22 });
      }
    }
    const best = opts.sort((a, b) => b.w - a.w)[0];
    if (v.bid) {
      const truth = chance(v.bid.q, v.bid.f);
      if (!best || truth < .12 + rand() * .2 || best.c < (1 - truth) * (.55 + rand() * .4)) return { t: 'call' };
    }
    return { t: 'bid', q: best.q, f: best.f };
  }
  return { MAX, create, add, act, view, bot, find, alive, total, minQ, canBid, matches, atLeast, uid, rnd };
})();
