/* ---------- SCENE: everything here is generated in code with Three.js ---------- */
const COLORS = ['#ff6b4a', '#22b8a6', '#f6c445', '#b59bff', '#ff8fc0', '#8fd14f'];
const Scene = (() => {
  const T = THREE, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const V3 = (x, y, z) => new T.Vector3(x, y, z), rand = (a, b) => a + Math.random() * (b - a);
  let ren, table, city, cam, backCam, tags, W = 0, H = 0, inset = { top: 60, bottom: 300 }, lift = 0, liftTo = 0, clock = 0, last = 0;
  let view = null, seats = {}, bidDie, bidTag, tweens = [], fw, digits, mats, glowMats, dimMats, bulbs;

  /* --- materials --- */
  function pipTexture(n, bg, ink) {
    const c = document.createElement('canvas'), S = c.width = c.height = 128, g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, S, S); g.fillStyle = ink;
    PIPS[n].forEach(([x, y]) => { g.beginPath(); g.arc(S * x, S * y, S * (n === 1 ? .15 : .098), 0, 7); g.fill(); });
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const FACES = [1, 6, 2, 5, 3, 4]; // +x -x +y -y +z -z
  const NORMALS = { 1: V3(1, 0, 0), 6: V3(-1, 0, 0), 2: V3(0, 1, 0), 5: V3(0, -1, 0), 3: V3(0, 0, 1), 4: V3(0, 0, -1) };
  const dieMats = (bg, ink, glow = 0) => FACES.map(n => { const map = pipTexture(n, bg, ink); return new T.MeshStandardMaterial({ map, roughness: .35, emissive: glow ? '#fff' : '#000', emissiveMap: glow ? map : null, emissiveIntensity: glow }); });
  let dieGeo;
  const makeDie = size => { const m = new T.Mesh(dieGeo, mats); m.scale.setScalar(size); m.castShadow = true; return m; };
  const faceUp = (n, yaw = 0, up = V3(0, 1, 0)) => new T.Quaternion().setFromAxisAngle(up, yaw).multiply(new T.Quaternion().setFromUnitVectors(NORMALS[n], up));

  /* --- cup: a lathe profile, open side down when it sits on the table --- */
  function makeCup(color) {
    const pts = [[.0, 1.12], [.44, 1.12], [.5, 1.07], [.52, .95], [.61, .22], [.66, .2], [.68, .1], [.66, 0], [.58, 0], [.55, .1], [.45, 1], [0, 1.02]].map(p => new T.Vector2(...p));
    const g = new T.Group(), body = new T.Mesh(new T.LatheGeometry(pts, 40), new T.MeshStandardMaterial({ color, roughness: .55, side: T.DoubleSide }));
    body.castShadow = true; g.add(body);
    const brass = new T.MeshStandardMaterial({ color: '#ffd98a', metalness: .75, roughness: .3 });
    for (const [r, y] of [[.545, .82], [.6, .34]]) { const ring = new T.Mesh(new T.TorusGeometry(r, .022, 8, 40), brass); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring); }
    return g;
  }

  function buildTable() {
    table = new T.Scene();
    table.add(new T.HemisphereLight('#ffe9d2', '#3b1440', 1.5));
    const key = new T.SpotLight('#ffe0b0', 260, 30, .62, .7); key.position.set(-3, 9.5, 3.5); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0006; key.shadow.radius = 5; key.shadow.camera.near = 4; key.shadow.camera.far = 16; table.add(key);
    const rim = new T.PointLight('#ff5f8f', 40, 20); rim.position.set(3, 3, -5); table.add(rim);
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
    g.fillStyle = '#0d5a4c'; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 26000; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.06)'; g.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2); }
    g.translate(512, 512); g.strokeStyle = 'rgba(255,217,138,.62)'; g.lineWidth = 4;
    for (const r of [440, 200]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
    g.lineWidth = 3; for (let i = 0; i < 48; i++) { g.save(); g.rotate(i * Math.PI / 24); g.beginPath(); g.moveTo(0, 208); g.lineTo(0, i % 4 ? 226 : 262); g.stroke(); g.restore(); }
    const felt = new T.CanvasTexture(c); felt.colorSpace = T.SRGBColorSpace; felt.anisotropy = 8;
    const top = new T.Mesh(new T.CircleGeometry(3.35, 96), new T.MeshStandardMaterial({ map: felt, roughness: .95 })); top.rotation.x = -Math.PI / 2; top.receiveShadow = true; table.add(top);
    const wood = new T.MeshStandardMaterial({ color: '#5a2320', roughness: .35 }), brass = new T.MeshStandardMaterial({ color: '#ffd98a', metalness: .8, roughness: .3 });
    const edge = new T.Mesh(new T.TorusGeometry(3.45, .2, 20, 128), wood); edge.rotation.x = Math.PI / 2; edge.scale.z = .75; edge.receiveShadow = edge.castShadow = true; table.add(edge);
    const line = new T.Mesh(new T.TorusGeometry(3.31, .025, 8, 128), brass); line.rotation.x = Math.PI / 2; line.position.y = .04; table.add(line);
    const skirt = new T.Mesh(new T.CylinderGeometry(3.45, 3.2, .8, 96, 1, true), wood); skirt.position.y = -.42; table.add(skirt);
    // paper confetti, scattered round the rim
    const conf = new T.InstancedMesh(new T.CircleGeometry(.045, 8), new T.MeshStandardMaterial({ roughness: .8, side: T.DoubleSide }), 150), o = new T.Object3D(), col = new T.Color();
    for (let i = 0; i < 150; i++) { const a = rand(0, 7), r = Math.sqrt(rand(1.6, 10)); o.position.set(Math.cos(a) * r, .012 + i * 1e-5, Math.sin(a) * r); o.rotation.set(-Math.PI / 2 + rand(-.15, .15), 0, 0); o.scale.setScalar(rand(.6, 1.2)); o.updateMatrix(); conf.setMatrixAt(i, o.matrix); conf.setColorAt(i, col.set(COLORS[i % 6])); }
    conf.receiveShadow = true; table.add(conf);
    bidDie = makeDie(.92); bidDie.visible = false; table.add(bidDie);
    cam = new T.PerspectiveCamera(38, 1, .1, 80);
  }

  function buildCity() {
    city = new T.Scene(); backCam = new T.PerspectiveCamera(60, 1, .1, 400);
    const sky = new T.Mesh(new T.SphereGeometry(200, 32, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
      fragmentShader: 'varying vec3 p; void main(){ float h = p.y; vec3 lo = vec3(.30,.045,.11), mid = vec3(.10,.018,.10), hi = vec3(.014,.006,.035), gnd = vec3(.010,.004,.018); vec3 c = h > 0. ? mix(lo, mix(mid, hi, smoothstep(.2,.7,h)), smoothstep(0.,.26,h)) : mix(lo*.55, gnd, smoothstep(0.,.13,-h)); gl_FragColor = vec4(c,1.);\n#include <colorspace_fragment>\n}' }));
    city.add(sky);
    const star = new Float32Array(900); for (let i = 0; i < 300; i++) { const a = rand(0, 6.3), y = rand(.16, .95), r = Math.sqrt(1 - y * y); star.set([Math.cos(a) * r * 180, y * 180, Math.sin(a) * r * 180], i * 3); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(star, 3)); city.add(new T.Points(sg, new T.PointsMaterial({ color: '#ffe9f0', size: 1.6, sizeAttenuation: false, transparent: true, opacity: .75 })));
    // two rows of roofs with lit windows
    const seed = (n => () => (n = n * 16807 % 2147483647) / 2147483647)(2027);
    for (const [z, base, count, tone, lit] of [[-95, 5, 46, '#2a0d2b', .22], [-60, 1.5, 34, '#150717', .34]]) {
      const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const g = c.getContext('2d');
      let x = 0; while (x < 2048) {
        const w = 30 + seed() * 60, h = 110 + seed() * 190 * (seed() < .15 ? 1.8 : 1); g.fillStyle = tone; g.fillRect(x, 512 - h, w + 1, h);
        const k = seed(); if (k < .3) { g.beginPath(); g.moveTo(x, 512 - h); g.lineTo(x + w * .15, 512 - h - 24); g.lineTo(x + w * .85, 512 - h - 24); g.lineTo(x + w, 512 - h); g.fill(); g.fillRect(x + w * .3, 512 - h - 40, 7, 20); g.fillRect(x + w * .55, 512 - h - 36, 7, 20); } else if (k < .42) { g.beginPath(); g.moveTo(x + w * .3, 512 - h); g.lineTo(x + w * .5, 512 - h - 70); g.lineTo(x + w * .7, 512 - h); g.fill(); }
        for (let yy = 512 - h + 12; yy < 505; yy += 17) for (let xx = x + 7; xx < x + w - 8; xx += 12) if (seed() < lit) { g.fillStyle = ['#ffcf7a', '#ffb35c', '#ffe6b8', '#ff9f8a'][seed() * 4 | 0]; g.globalAlpha = .45 + seed() * .55; g.fillRect(xx, yy, 5, 8); g.globalAlpha = 1; }
        x += w;
      }
      const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; map.wrapS = T.RepeatWrapping; map.repeat.x = 2;
      const hgt = -z * .34, m = new T.Mesh(new T.PlaneGeometry(hgt * 8, hgt), new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.position.set(0, hgt / 2 - base - 4, z); m.renderOrder = z === -60 ? 2 : 1; city.add(m);
    }
    // garland of warm bulbs
    const wire = [], n = 34; for (let i = 0; i <= n; i++) { const u = i / n * 4, f = u % 1; wire.push(V3((i / n - .5) * 26, 5.2 - 1.1 * Math.sin(f * Math.PI), -14)); }
    city.add(Object.assign(new T.Line(new T.BufferGeometry().setFromPoints(wire), new T.LineBasicMaterial({ color: '#2b1020' })), { renderOrder: 3 }));
    const dot = document.createElement('canvas'); dot.width = dot.height = 64; const dg = dot.getContext('2d'), gr = dg.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, '#fff6dc'); gr.addColorStop(.16, '#ffd98a'); gr.addColorStop(.3, 'rgba(255,170,80,.35)'); gr.addColorStop(1, 'rgba(255,140,60,0)'); dg.fillStyle = gr; dg.fillRect(0, 0, 64, 64);
    bulbs = new T.Points(new T.BufferGeometry().setFromPoints(wire), new T.PointsMaterial({ map: new T.CanvasTexture(dot), size: 1.15, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); bulbs.renderOrder = 4; city.add(bulbs);
  }

  /* --- fireworks: one pool of points moved on the CPU --- */
  function buildFireworks() {
    const N = 5200, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), a = new Float32Array(N), sz = new Float32Array(N), geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setAttribute('a', new T.BufferAttribute(a, 1)); geo.setAttribute('sz', new T.BufferAttribute(sz, 1));
    const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, uniforms: { px: { value: 1 } },
      vertexShader: 'attribute vec3 color; attribute float a; attribute float sz; uniform float px; varying vec4 c; void main(){ c = vec4(color,a); vec4 m = modelViewMatrix * vec4(position,1.); gl_PointSize = a <= 0. ? 0. : sz * px / -m.z; gl_Position = projectionMatrix * m; }',
      fragmentShader: 'varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float k = smoothstep(1.,0.,d); gl_FragColor = vec4(mix(c.rgb, vec3(1.), k*k*.6), c.a * k);\n#include <colorspace_fragment>\n}' });
    const pts = new T.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 5; city.add(pts);
    const P = Array.from({ length: N }, () => ({ life: 0 })); let head = 0; const rockets = [], C = new T.Color();
    const emit = (x, y, z, vx, vy, vz, color, life, size, grav = 5, drag = .97, target = null) => {
      const i = head = (head + 1) % N; Object.assign(P[i], { vx, vy, vz, life, max: life, grav, drag, target }); pos.set([x, y, z], i * 3); C.set(color).toArray(col, i * 3); sz[i] = size;
    };
    const burst = (x, y, z, color, big = 1) => {
      const second = Math.random() < .4 ? '#fff1c9' : color, ring = Math.random() < .25, n = calm ? 60 : 130 * big | 0;
      for (let i = 0; i < n; i++) { const t = rand(0, 6.283), u = ring ? rand(-.08, .08) : rand(-1, 1), r = Math.sqrt(1 - u * u), s = rand(9, 12) * Math.sqrt(big) * (i % 5 ? 1 : .55); emit(x, y, z, Math.cos(t) * r * s, u * s, Math.sin(t) * r * s, i % 3 ? color : second, rand(1.1, 2.1), rand(1.1, 1.9), 4.5, .965); }
      Sound.boom(big);
    };
    const launch = (color, o = {}) => {
      const half = Math.tan(backCam.fov * Math.PI / 360) * backCam.aspect * 55, x = o.x ?? rand(-.75, .75) * half, y = o.y ?? rand(13, 24) + lift * rand(-4, 12);
      rockets.push({ x, y: -4, z: -55, ty: y, vx: rand(-1.5, 1.5), color, big: o.big || 1, s: rand(24, 32) }); Sound.whoosh();
    };
    const digitsBurst = text => {
      const c = document.createElement('canvas'); c.width = 400; c.height = 130; const g = c.getContext('2d'); g.font = '120px Limelight, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 200, 70, 390);
      const d = g.getImageData(0, 0, 400, 130).data, spots = []; for (let y = 0; y < 130; y += 4) for (let x = 0; x < 400; x += 4) if (d[(y * 400 + x) * 4 + 3] > 128) spots.push([x - 200, 65 - y]);
      const halfW = Math.tan(backCam.fov * Math.PI / 360) * backCam.aspect * 50, k = Math.min(halfW * .88 / 200, .16), cy = 17;
      spots.forEach(([x, y], i) => emit(0, cy, -50, rand(-4, 4), rand(-4, 4), 0, i % 7 ? '#ffd98a' : '#ff8fc0', rand(6, 7.5), 1.15, 0, .9, [x * k, cy + y * k, -50]));
      Sound.boom(2);
    };
    const step = dt => {
      for (let i = rockets.length; i--;) { const r = rockets[i]; r.y += r.s * dt; r.x += r.vx * dt; for (let k = 0; k < 2; k++) emit(r.x + rand(-.1, .1), r.y - rand(0, .5), r.z, rand(-.5, .5), rand(-3, 0), 0, '#ffcf8a', rand(.25, .55), .8, 3); if (r.y >= r.ty) { rockets.splice(i, 1); burst(r.x, r.y, r.z, r.color, r.big); } }
      for (let i = 0; i < N; i++) { const p = P[i]; if (p.life <= 0) { a[i] = 0; continue; } p.life -= dt; const j = i * 3;
        if (p.target && p.life > 1.2) { const e = 1 - Math.exp(-dt * 3.2); for (let k = 0; k < 3; k++) pos[j + k] += (p.target[k] - pos[j + k]) * e; a[i] = .75 + .25 * Math.sin(clock * 9 + i); }
        else { const f = Math.pow(p.drag, dt * 60); p.vx *= f; p.vz *= f; p.vy = p.vy * f - (p.target ? 5 : p.grav) * dt; pos[j] += p.vx * dt; pos[j + 1] += p.vy * dt; pos[j + 2] += p.vz * dt; const q = Math.max(0, p.life / (p.target ? 1.2 : p.max)); a[i] = q * (q < .5 && i % 3 === 0 ? rand(.3, 1) : 1); } }
      for (const k of ['position', 'color', 'a', 'sz']) geo.attributes[k].needsUpdate = true;
    };
    return { launch, burst, digitsBurst, step, mat };
  }

  /* --- seats --- */
  const seatAngle = i => { const list = view.players, n = list.length, me = Math.max(0, list.findIndex(p => p.id === view.me)); return Math.PI / 2 + ((i - me + n) % n) * 2 * Math.PI / n; };
  function makeSeat(p) {
    const s = { cup: makeCup(COLORS[p.color]), dice: Array.from({ length: 5 }, () => makeDie(.42)), tag: document.createElement('div'), shake: 0, key: '' };
    s.dice.forEach(d => { d.visible = false; table.add(d); }); table.add(s.cup); s.tag.className = 'tag'; tags.append(s.tag); s.cupTo = V3(0, 0, 0); s.tiltTo = 0; return s;
  }
  function dropSeat(id) { const s = seats[id]; table.remove(s.cup, ...s.dice); s.tag.remove(); delete seats[id]; }
  const tween = (dur, fn, delay = 0, end) => tweens.push({ t: -delay, dur, fn, end });

  /* where die k of n lands for a seat */
  function dieSpot(ang, mine, k, n) {
    if (mine) return V3((k - (n - 1) / 2) * .62, .24, 1.72 + (k % 2 ? .07 : -.07));
    const out = V3(Math.cos(ang), 0, Math.sin(ang)), side = V3(-out.z, 0, out.x), row = k < 3 ? 0 : 1, inRow = row ? n - 3 : Math.min(3, n);
    return out.clone().multiplyScalar(2.42 - row * .5).addScaledVector(side, ((row ? k - 3 : k) - (inRow - 1) / 2) * .5).setY(.21);
  }
  function rollOut(s, dice, ang, mine) {
    const from = V3(Math.cos(ang) * 2.5, .5, Math.sin(ang) * 2.5);
    s.dice.forEach((d, k) => { d.visible = k < dice.length; if (!d.visible) return;
      const to = dieSpot(ang, mine, k, dice.length), q = faceUp(dice[k], rand(-.3, .3)), axis = V3(rand(-1, 1), rand(-.4, .4), rand(-1, 1)).normalize(), size = mine ? .5 : .42, spin = new T.Quaternion();
      d.material = mats; d.scale.setScalar(size); d.position.copy(from); d.quaternion.copy(q);
      tween(calm ? .05 : rand(.6, .85), u => { d.position.lerpVectors(from, to, 1 - (1 - u) ** 2); d.position.y = to.y + Math.abs(Math.sin(u * Math.PI * 2.5)) * (1 - u) * 1.1; d.quaternion.copy(q).premultiply(spin.setFromAxisAngle(axis, (1 - u) ** 2 * 11)); }, k * .04); });
    Sound.clack(dice.length);
  }

  function sync(v) {
    const old = view; view = v;
    const ids = v ? v.players.map(p => p.id) : [];
    Object.keys(seats).forEach(id => { if (!ids.includes(id) || (v && old && v.gid !== old.gid)) dropSeat(id); });
    if (!v) { bidDie.visible = false; bidTag.textContent = ''; layout(); return; }
    v.players.forEach((p, i) => {
      const s = seats[p.id] || (seats[p.id] = makeSeat(p)), ang = seatAngle(i), mine = p.id === v.me, base = V3(Math.cos(ang) * 2.5, 0, Math.sin(ang) * 2.5);
      const open = !!(p.dice && p.dice.length) && v.phase !== 'lobby', key = open ? v.round + (v.phase === 'reveal' && !mine ? 'r' : 'o') : 'shut', gone = v.phase !== 'lobby' && v.phase !== 'over' && p.count === 0 && !open;
      s.ang = ang; s.gone = gone;
      if (open) { s.cupTo.copy(mine ? V3(0, 0, 7) : base.clone().multiplyScalar(1.3).setY(.5)); s.tiltTo = mine ? 0 : .9; } else { s.cupTo.copy(base); s.tiltTo = 0; }
      if (key !== s.key) { if (open) { if (mine) s.shake = 0; rollOut(s, p.dice, ang, mine); } else s.dice.forEach(d => { d.visible = false; }); }
      if (old && old.phase === 'roll' && v.round === old.round && p.rolled && !old.players.find(q => q.id === p.id)?.rolled && !mine) { s.shake = .7; Sound.rattle(.5); }
      s.key = key;
      s.tag.style.setProperty('--c', COLORS[p.color]);
      s.tag.classList.toggle('on', v.turn === p.id && v.phase === 'bid' || v.winner === p.id && v.phase === 'over'); s.tag.classList.toggle('out', gone || (v.phase === 'over' && p.count === 0)); s.tag.classList.toggle('off', !p.online && !p.bot);
      s.tag.replaceChildren(Object.assign(document.createElement('b'), { textContent: p.name }), Object.assign(document.createElement('i'), { textContent: v.phase === 'lobby' ? '' : '■'.repeat(p.count) }));
    });
    // the bid, floating over the middle
    const b = v.bid || (v.phase === 'reveal' && v.reveal);
    if (b && v.phase !== 'over') {
      const k = b.q + 'x' + b.f + v.round; if (bidDie.userData.k !== k) { bidDie.userData.k = k; bidDie.userData.pop = 1; if (v.phase === 'bid') Sound.tick(); }
      bidDie.userData.f = b.f; bidDie.visible = true; bidTag.textContent = b.q + '×';
    } else { bidDie.visible = false; bidDie.userData.k = ''; bidTag.textContent = ''; }
    if (v.phase === 'reveal' && (!old || old.phase !== 'reveal')) {
      const r = v.reveal, l = seats[r.loser], lp = v.players.find(p => p.id === r.loser);
      tween(.01, () => {}, 1.3, () => v.players.forEach(p => p.dice?.forEach((d, k) => { const m = seats[p.id]?.dice[k]; if (!m) return; const hit = Rules.matches(d, r.f, v.wild), y0 = m.position.y; m.material = hit ? glowMats : dimMats; if (hit) tween(.35, u => { m.position.y = y0 + .22 * u; }); })));
      // the lost die takes off like a rocket
      const m = l.dice[lp.dice.length - 1]; let p0;
      tween(.8, u => { p0 ||= m.position.clone(); m.position.set(p0.x, p0.y + u * u * 9, p0.z - u * u * 3); m.rotation.y += .3; }, 2.5, () => { m.visible = false; fw.launch(COLORS[lp.color], { big: r.out ? 2.2 : 1.3, x: rand(-6, 6) }); if (r.out) for (let i = 0; i < 4; i++) setTimeout(() => fw.launch(COLORS[lp.color]), 300 + i * 260); });
    }
    if (v.phase === 'over' && old && old.phase !== 'over') { const c = COLORS[v.players.find(p => p.id === v.winner).color]; for (let i = 0; i < 8; i++) setTimeout(() => fw.launch(i % 2 ? c : '#ffd98a'), i * 330); }
    layout();
  }

  /* --- camera: fit the table between the top bar and the bottom panel, on any screen --- */
  let shift = 0, shiftTo = 0;
  function layout() {
    if (!W) return;
    const up = V3(0, 6.6, 6.1).normalize(), sky = Math.max(70, H * .13), area = Math.max(150, H - inset.top - sky - inset.bottom);
    cam.aspect = W / H; cam.clearViewOffset(); cam.updateProjectionMatrix();
    const test = []; for (let i = 0; i < 24; i++) test.push(V3(Math.cos(i * Math.PI / 12) * 3.6, 0, Math.sin(i * Math.PI / 12) * 3.6)); test.push(V3(0, 1.2, -2.9));
    let d = 5, box; const p = V3(0, 0, 0);
    for (; d < 46; d += .25) { cam.position.copy(up).multiplyScalar(d); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); box = [9, -9, 9, -9];
      for (const t of test) { p.copy(t).project(cam); box[0] = Math.min(box[0], p.x); box[1] = Math.max(box[1], p.x); box[2] = Math.min(box[2], p.y); box[3] = Math.max(box[3], p.y); }
      if ((box[1] - box[0]) / 2 <= 1.02 && (box[3] - box[2]) / 2 * H <= area) break; }
    const mid = (1 - (box[2] + box[3]) / 2) / 2 * H; shiftTo = mid - (inset.top + sky + area / 2);
    backCam.aspect = W / H; backCam.updateProjectionMatrix();
  }
  function resize() { W = innerWidth; H = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.setSize(W, H); fw.mat.uniforms.px.value = ren.getDrawingBufferSize(new T.Vector2()).y * .62; layout(); shift = shiftTo; }
  function setInset(top, bottom) { if (top !== inset.top || Math.abs(bottom - inset.bottom) > 2) { inset = { top, bottom }; layout(); } }

  const tmp = V3(0, 0, 0);
  function place(el, x, y, z) { tmp.set(x, y, z).project(cam); const w = el.offsetWidth / 2 + 6; el.style.transform = `translate(${Math.min(W - w, Math.max(w, (tmp.x + 1) / 2 * W))}px,${(1 - tmp.y) / 2 * H}px) translate(-50%,-50%)`; }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; clock += dt;
    const ease = 1 - Math.exp(-dt * 7);
    shift += (shiftTo - shift) * ease; lift += (liftTo - lift) * (1 - Math.exp(-dt * 2.2));
    cam.setViewOffset(W, H, 0, shift - lift * H * .9, W, H);
    const horizon = inset.top + Math.max(70, H * .13) + 26 + lift * H * .42; // where the skyline meets the terrace, in pixels
    backCam.rotation.x = -Math.atan((1 - 2 * horizon / H) * Math.tan(backCam.fov * Math.PI / 360));
    for (let i = tweens.length; i--;) { const w = tweens[i]; w.t += dt; if (w.t < 0) continue; const u = Math.min(1, w.t / w.dur); w.fn(u); if (u >= 1) { tweens.splice(i, 1); w.end?.(); } }
    if (view) view.players.forEach(p => { const s = seats[p.id]; if (!s) return; s.shake = Math.max(0, s.shake - dt); const j = s.shake > 0 && !calm ? 1 : 0, c = s.cup;
      s.at = (s.at || s.cupTo.clone()).lerp(s.cupTo, ease); c.position.copy(s.at); c.visible = !s.gone && s.at.z < 5; if (j) c.position.add(tmp.set(rand(-.1, .1), rand(0, .16), rand(-.1, .1)));
      s.tilt = (s.tilt || 0) + (s.tiltTo - (s.tilt || 0)) * ease; c.quaternion.setFromAxisAngle(tmp.set(Math.sin(s.ang), 0, -Math.cos(s.ang)), s.tilt);
      const mine = p.id === view.me; if (mine) place(s.tag, 0, 0, 3.55); else place(s.tag, Math.cos(s.ang) * 3.3, Math.sin(s.ang) < -.3 ? 1.5 : 0, Math.sin(s.ang) * 3.3 + (Math.abs(Math.sin(s.ang)) < .3 ? 1.15 : 0)); });
    if (bidDie.visible) { const u = bidDie.userData; u.pop = Math.max(0, (u.pop || 0) - dt * 3.5); bidDie.scale.setScalar(.92 * (1 + u.pop * .5)); bidDie.position.set(.52, .85 + (calm ? 0 : Math.sin(clock * 1.8) * .05), -.15); tmp.copy(cam.position).normalize(); bidDie.quaternion.copy(faceUp(u.f, 0, tmp.clone().add(V3(-.12, .1, 0)).normalize())); place(bidTag, -.55, .85, -.15); }
    if (!calm) bulbs.material.size = 1.1 + Math.sin(clock * 2.3) * .08;
    fw.step(dt);
    ren.clear(); ren.render(city, backCam); ren.clearDepth(); if (lift < .97) ren.render(table, cam);
    tags.style.opacity = 1 - Math.min(1, lift * 3);
  }

  let partyTimers = [];
  function party(year) {
    liftTo = 1; partyTimers.forEach(clearTimeout); partyTimers = [setTimeout(() => fw.digitsBurst(year), 500)];
    for (let i = 0; i < 46; i++) partyTimers.push(setTimeout(() => fw.launch(COLORS[Math.random() * 6 | 0], { big: rand(.8, 2) }), 900 + i * 300 + rand(0, 200)));
    partyTimers.push(setTimeout(() => fw.digitsBurst(year), 9500));
  }
  return {
    init(canvas, tagLayer) {
      ren = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); ren.autoClear = false; ren.shadowMap.enabled = true; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.15;
      dieGeo = new T.RoundedBoxGeometry(1, 1, 1, 4, .15); mats = dieMats('#fff3dc', '#2a1030'); glowMats = dieMats('#ffd25e', '#2a1030', .35); dimMats = dieMats('#8d8190', '#3c2f42');
      tags = tagLayer; bidTag = Object.assign(document.createElement('div'), { className: 'bidtag' }); tags.append(bidTag);
      buildTable(); buildCity(); fw = buildFireworks(); addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
    },
    sync, setInset, party, lift: on => { liftTo = on ? 1 : 0; if (!on) partyTimers.forEach(clearTimeout); },
    shakeMine: () => { const s = view && seats[view.me]; if (s) s.shake = .55; }, launch: c => fw.launch(c || COLORS[Math.random() * 6 | 0]),
  };
})();
