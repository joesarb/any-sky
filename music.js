const Music = (() => {
  const hz = (m) => 440 * 2 ** ((m - 69) / 12), CHORDS = [[38, 50, 57, 62, 66, 73], [35, 54, 57, 62, 69, 74], [43, 55, 59, 62, 66, 71], [40, 55, 59, 64, 66, 71], [45, 57, 59, 64, 69, 73], [43, 50, 59, 62, 69, 74]], BELLS = [74, 76, 78, 81, 83, 86, 88], LEN = 11;
  let ctx = null, rig = null, on = false, timer = 0, stopAt = 0;
  function build(c, level) {
    const out = c.createGain(), lim = c.createDynamicsCompressor(), echo = c.createConvolver(), wet = c.createGain(), dry = c.createGain(), soft = c.createBiquadFilter(), sway = c.createOscillator(), swayBy = c.createGain();
    const n = Math.floor(c.sampleRate * 5.5), ir = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = ir.getChannelData(k);
      let y = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        y += (Math.random() * 2 - 1 - y) * (0.5 - 0.42 * t);
        d[i] = y * (1 - t) ** 2.6 * Math.min(1, i / 900);
      }
    }
    echo.buffer = ir;
    soft.type = "lowpass";
    soft.frequency.value = 1150;
    soft.Q.value = 0.3;
    sway.frequency.value = 0.045;
    swayBy.gain.value = 420;
    sway.connect(swayBy).connect(soft.frequency);
    sway.start();
    dry.gain.value = 0.55;
    wet.gain.value = 0.9;
    lim.threshold.value = -16;
    lim.ratio.value = 4;
    lim.attack.value = 0.05;
    lim.release.value = 0.6;
    out.gain.value = level;
    soft.connect(dry).connect(lim);
    soft.connect(echo);
    echo.connect(wet).connect(lim);
    lim.connect(out).connect(c.destination);
    return { c, out, soft, echo, next: 0, i: 0 };
  }
  function note(r, m, at, up, hold, down, vol, type, pan, cents) {
    const o = r.c.createOscillator(), g = r.c.createGain(), p = r.c.createStereoPanner ? r.c.createStereoPanner() : null;
    o.type = type;
    o.frequency.value = hz(m);
    o.detune.value = cents;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + up);
    g.gain.setValueAtTime(vol, at + up + hold);
    g.gain.linearRampToValueAtTime(0, at + up + hold + down);
    o.connect(g);
    if (p) {
      p.pan.value = pan;
      g.connect(p).connect(r.soft);
    } else g.connect(r.soft);
    o.start(at);
    o.stop(at + up + hold + down + 0.05);
  }
  function bell(r, m, at, vol) {
    for (const [k, v, d] of [[1, 1, 4.5], [2, 0.28, 2.6], [3.01, 0.1, 1.3]]) {
      const o = r.c.createOscillator(), g = r.c.createGain();
      o.frequency.value = hz(m) * k;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(vol * v, at + 0.03);
      g.gain.setTargetAtTime(0, at + 0.03, d / 4);
      o.connect(g);
      g.connect(r.echo);
      o.start(at);
      o.stop(at + d + 2);
    }
  }
  function chord(r) {
    const at = r.next, C = CHORDS[r.i++ % CHORDS.length];
    C.forEach((m, k) => {
      const v = k ? 0.05 : 0.075;
      for (const s of [-1, 1]) note(r, m, at + k * 0.35, 4.5, LEN - 4.5, 5.5, v, k && k < 4 ? "triangle" : "sine", s * (0.15 + k * 0.12), s * 5);
    });
    for (let k = 0; k < 2; k++) if (Math.random() < 0.75) bell(r, BELLS[Math.floor(Math.random() * BELLS.length)], at + 2 + k * 5 + Math.random() * 3, 0.035);
    r.next += LEN;
  }
  function tick() {
    while (rig.next < ctx.currentTime + 6) {
      rig.next = Math.max(rig.next, ctx.currentTime + 0.05);
      chord(rig);
    }
  }
  const fade = (v) => {
    const g = rig.out.gain, t = ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(v, t + (v ? 2.5 : 1.2));
  };
  function start() {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    if (on) {
      if (ctx.state !== "running" && !document.hidden) ctx.resume();
      return;
    }
    on = true;
    clearTimeout(stopAt);
    if (!ctx) {
      ctx = new A();
      rig = build(ctx, 0);
    }
    ctx.resume();
    fade(0.6);
    tick();
    timer = setInterval(tick, 1e3);
  }
  function stop() {
    if (!on) return;
    on = false;
    clearInterval(timer);
    fade(0);
    stopAt = setTimeout(() => ctx.suspend(), 1400);
  }
  document.addEventListener("visibilitychange", () => {
    if (on) document.hidden ? ctx.suspend() : ctx.resume();
  });
  return {
    start,
    stop,
    get on() {
      return on;
    },
    ok: !!(window.AudioContext || window.webkitAudioContext),
    chime(k) {
      if (on) bell(rig, [86, 83, 81, 78, 76, 74, 71, 69, 66, 64, 62, 59, 57, 54][Math.min(13, Math.floor(k * 14))], ctx.currentTime + 0.02, 0.07);
    },
    // bigger things ring lower
    async test(sec) {
      const c = new OfflineAudioContext(2, 44100 * sec, 44100), r = build(c, 0.85);
      while (r.next < sec) chord(r);
      for (let i = 0; i < 6; i++) bell(r, 80 - i * 3, 3 + i * 2, 0.07);
      return c.startRendering();
    }
  };
})();
