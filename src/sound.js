/* ---------- SOUND: synthesised, no audio files ---------- */
const Sound = (() => {
  let ac, out, noise, muted = false; try { muted = localStorage.getItem('nye-mute') === '1'; } catch { }
  function wake() {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createDynamicsCompressor(); const g = ac.createGain(); g.gain.value = .7; out.connect(g).connect(ac.destination); noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    if (ac.state !== 'running') ac.resume().catch(() => { });
  }
  const on = () => ac && !muted && ac.state === 'running';
  function hiss(t, dur, f0, f1, vol, type = 'bandpass', q = 1) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .8); s.stop(t + dur); }
  function tone(t, dur, f0, f1, vol, type = 'sine') { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur); }
  const play = fn => (...a) => { if (on()) fn(ac.currentTime, ...a); };
  return {
    wake, get muted() { return muted; }, toggle() { muted = !muted; try { localStorage.setItem('nye-mute', muted ? '1' : '0'); } catch { } },
    rattle: play((t, vol = 1) => { for (let i = 0; i < 9; i++) hiss(t + i * .06 + Math.random() * .03, .05, 1800 + Math.random() * 1500, 900, .5 * vol, 'bandpass', 4); }),
    clack: play((t, n = 5) => { for (let i = 0; i < n * 2; i++) { const d = t + .1 + Math.random() * .6; hiss(d, .04, 2600 + Math.random() * 1600, 1400, .45, 'bandpass', 5); } }),
    tick: play(t => tone(t, .12, 880, 620, .22, 'triangle')), turn: play(t => { tone(t, .16, 660, 660, .2, 'triangle'); tone(t + .13, .28, 990, 990, .2, 'triangle'); }),
    whoosh: play(t => { hiss(t, .8, 500, 2600, .06, 'bandpass', 2); tone(t, .7, 500, 1500, .025); }),
    boom: play((t, big = 1) => { tone(t, .5, 120, 38, .5 * Math.min(1.4, big)); hiss(t, .7, 1400, 140, .35, 'lowpass'); for (let i = 0; i < 12; i++) hiss(t + .25 + Math.random() * .8, .03, 5200, 3600, .09, 'highpass'); }),
    bell: play((t, last) => { tone(t, last ? 1.6 : .6, last ? 1046 : 523, last ? 1040 : 520, .35, 'triangle'); tone(t, last ? 1.6 : .4, last ? 1568 : 1046, last ? 1560 : 1040, .14); }),
  };
})();
