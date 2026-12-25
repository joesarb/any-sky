const Beam = (() => {
  const $ = (id) => document.getElementById(id), still = matchMedia("(prefers-reduced-motion: reduce)").matches, MIN = 60, HR = 3600, DAY = 86400, YR = 31557600;
  const S = (s, img, n, big, sub, o = {}) => ({ s, img, n, big, sub, k: 1, side: 1, ...o });
  const T = [
    S(0, "earth", "Earth", "Home", "We are leaving on a beam of light, the fastest thing there is", { chip: "Earth", go: "earth" }),
    S(134e-5, "iss", "International Space Station", "250 miles away", "People live up here. On some nights you can see it cross your sky", { side: -1, go: "iss" }),
    S(1.28, "moon", "The Moon", "239,000 miles away", "It took the Apollo astronauts 3 days", { chip: "The Moon", go: "moon" }),
    S(182, "mars", "Mars, at its closest", "34 million miles away", "A spaceship needs about 7 months", { side: -1, chip: "Mars", go: "mars" }),
    S(499, "sun", "The Sun", "93 million miles away", "If it went dark, we would not know for over 8 minutes", { k: 1.35, chip: "The Sun", go: "sun" }),
    S(43 * MIN, "jupiter", "Jupiter", "About 480 million miles away", "Every other planet would fit inside it", { side: -1, go: "jupiter" }),
    S(79 * MIN, "saturn", "Saturn", "About 890 million miles away", "The farthest planet you can easily see without a telescope", { k: 1.3, go: "saturn" }),
    S(4.9 * HR, "pluto", "Pluto", "About 3.3 billion miles away", "New Horizons, one of the fastest spacecraft ever, took 9 years", { side: -1, chip: "Pluto", go: "pluto" }),
    S(DAY, "voyager", "Voyager 1", "About 16 billion miles away", "The farthest thing people ever made. It left in 1977", { chip: "Voyager 1", go: "voyager" }),
    S(4.246 * YR, "prox", "Proxima, the nearest star", "25 trillion miles away", "Voyager would need over 70,000 years to get this far", { side: -1, k: 1.3, chip: "Nearest star", go: "proxima" }),
    S(500 * YR, "betel", "Betelgeuse", "About 500 light-years away", "The light we see tonight left when Leonardo da Vinci was painting", { k: 1.4, go: "betel" }),
    S(1344 * YR, "orion", "Orion Nebula", "1,300 light-years away", "The light we see tonight left before there were Vikings", { side: -1, k: 1.25, chip: "Orion Nebula", go: "orion" }),
    S(6500 * YR, "pillars", "Pillars of Creation", "6,500 light-years away", "The light we see left before the pyramids were built", { k: 1.2, chip: "Pillars", go: "pillars" }),
    S(26700 * YR, "hole", "The black hole in the middle of our galaxy", "27,000 light-years away", "The light we see left during the Ice Age, when mammoths were alive", { side: -1, k: 1.35, chip: "Our black hole", go: "sgra" }),
    S(25e5 * YR, "andromeda", "Andromeda Galaxy", "2.5 million light-years away", "You can see it with just your eyes, on a very dark night", { k: 1.7, chip: "Andromeda", go: "andromeda" }),
    S(27e6 * YR, "whirl", "Whirlpool Galaxy", "27 million light-years away", "Each of its stars is as far from the next as we are from ours", { side: -1, k: 1.6, go: "whirl" }),
    S(46e8 * YR, "deep", "Webb’s deep field", "4.6 billion light-years away", "The big galaxies here sent this light around the time Earth was born", { k: 1.2, chip: "Deep field", go: "deep" }),
    S(138e8 * YR, "universe", "The oldest light there is", "13.8 billion years of travel", "Nobody can see farther. Older light does not exist", { side: -1, chip: "The end", go: "all" })
  ];
  const N = T.length - 1, box = $("beamv"), cv = $("bov"), c = cv.getContext("2d");
  let w = 1, h = 1, dpr = 1, t = 0, goal = null, on = false, playing = false, last = 0, dirty = true, now_ = -1, rush = 0, foot = 120, speed = () => 1;
  const pics = {}, pic = (n) => {
    if (pics[n]) return pics[n].ok ? pics[n] : null;
    const im = pics[n] = new Image();
    im.onload = () => {
      im.ok = im.born = performance.now();
      dirty = true;
    };
    im.onerror = () => setTimeout(() => delete pics[n], 4e3);
    im.src = "far/" + n + ".webp";
    return null;
  };
  const rnd = /* @__PURE__ */ ((i) => () => (i = i * 16807 % 2147483647) / 2147483647)(77), HUE = ["#ffffff", "#cfe0ff", "#fff0d8", "#ffd9c0"], stars = Array.from({ length: 620 }, () => ({ a: rnd() * 6.2832, r: 0.08 + rnd() * 1.3, z: 0.04 + rnd() * 0.96, c: HUE[Math.floor(rnd() * 4)], m: 0.5 + rnd() }));
  const secs = (v) => {
    const i = Math.min(N - 1, Math.floor(v)), u = v - i, a = Math.max(1e-4, T[i].s), b = T[i + 1].s;
    return v <= 0 ? 0 : a * (b / a) ** u;
  };
  const num = (v, u) => {
    const s = v >= 100 ? Math.round(v / 10 ** (Math.floor(Math.log10(v)) - 2)) * 10 ** (Math.floor(Math.log10(v)) - 2) : v >= 10 ? Math.round(v) : +v.toFixed(1);
    return `${s.toLocaleString("en-US")} ${u}${s === 1 ? "" : "s"}`;
  };
  function clock(s) {
    if (s <= 0) return "Ready to go";
    if (s < 1) return `${s < 0.1 ? s.toFixed(4) : s.toFixed(2)} seconds`;
    if (s < 60) return num(s, "second");
    if (s < 3600) {
      const m = Math.floor(s / 60), r = Math.floor(s % 60);
      return `${m} minute${m > 1 ? "s" : ""}` + (r && m < 20 ? ` ${r} second${r > 1 ? "s" : ""}` : "");
    }
    if (s < DAY - 1) {
      const q = Math.round(s / 60), H = Math.floor(q / 60), m = q % 60;
      return `${H} hour${H > 1 ? "s" : ""}` + (m && H < 10 ? ` ${m} minutes` : "");
    }
    if (s < 60 * DAY) return num(Math.round(s / DAY), "day");
    if (s < YR) return num(Math.round(s / DAY / 30.4), "month");
    const y = s / YR;
    return y < 1e6 ? num(y, "year") : y < 1e9 ? num(y / 1e6, "million year") : `${(y / 1e9).toFixed(1)} billion years`;
  }
  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const X = w / 2, Y = (h - foot) * (w < h ? 0.43 : 0.47), B = c.createRadialGradient(X, Y, 0, X, Y, Math.hypot(w, h) * 0.62);
    B.addColorStop(0, "#141c4c");
    B.addColorStop(0.5, "#0a1034");
    B.addColorStop(1, "#050922");
    c.globalAlpha = 1;
    c.fillStyle = B;
    c.fillRect(0, 0, w, h);
    const F = Math.max(w, h) * 0.42, tail = Math.min(0.5, rush * 0.16);
    c.lineCap = "round";
    for (const s2 of stars) {
      const a = s2.r * F / s2.z, x = X + Math.cos(s2.a) * a, y = Y + Math.sin(s2.a) * a;
      if (x < -60 || x > w + 60 || y < -60 || y > h + 60) continue;
      const b = s2.r * F / (s2.z + tail * (0.4 + s2.z)), g = Math.min(1, (1 - s2.z) * 4) * Math.min(1, 0.4 + s2.m * 0.5);
      c.globalAlpha = g;
      c.strokeStyle = s2.c;
      c.lineWidth = Math.min(3, 0.9 + 0.5 * s2.m / (s2.z + 0.25));
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(X + Math.cos(s2.a) * b + 0.01, Y + Math.sin(s2.a) * b);
      c.stroke();
    }
    const room = Math.min(w * 0.8, (h - foot) * (w < h ? 0.5 : 0.58));
    let label = null;
    for (let i = Math.min(N, Math.ceil(t) + 1); i >= Math.max(0, Math.floor(t)); i--) {
      const o = T[i], im = pic(o.img);
      if (!im) continue;
      const u = t - i, z = Math.exp(u * 3.1), k = room * o.k * z, asp = im.height / im.width, W = asp > 1 ? k / asp : k, H = W * asp, x = X + o.side * Math.max(0, z - 1) * room * 0.62, y = Y + Math.max(0, z - 1) * room * 0.1;
      let a = Math.min(1, (performance.now() - im.ok) / 400) * Math.min(1, (z - 0.035) / 0.05) * Math.min(1, Math.max(0, (7 - z) / 3));
      if (a < 1) dirty = true;
      if (a <= 0 || Math.abs(x - X) - W / 2 > w) continue;
      c.globalAlpha = a;
      c.drawImage(im, x - W / 2, y - H / 2, W, H);
      if (Math.abs(u) < 0.42) label = [o, x, y - H / 2 * (/sun|prox|betel/.test(o.img) ? 0.7 : 1), 1 - Math.max(0, (Math.abs(u) - 0.22) / 0.2)];
    }
    c.textAlign = "center";
    c.lineJoin = "round";
    const say = (s2, x, y, f, col, a = 1) => {
      c.globalAlpha = a;
      c.font = f + ' Lexend,"Trebuchet MS",sans-serif';
      c.lineWidth = 5;
      c.strokeStyle = "#070d28b0";
      c.strokeText(s2, x, y);
      c.fillStyle = col;
      c.fillText(s2, x, y);
    };
    if (label) {
      c.font = '600 16px Lexend,"Trebuchet MS",sans-serif';
      const tw = c.measureText(label[0].n).width / 2 + 12;
      say(label[0].n, Math.max(tw, Math.min(w - tw, label[1])), Math.max(66, label[2] - 14), "600 16px", "#fff", label[3]);
    }
    const s = secs(t), txt = clock(s), px = (c.font = '600 44px Lexend,"Trebuchet MS",sans-serif', Math.min(44, w < 600 ? 38 : 44, 44 * (w - 36) / c.measureText(txt).width));
    say(txt, X, h - foot - 26, `600 ${px}px`, "#fff");
    if (s > 0) say("at the speed of light", X, h - foot - 4, "400 13px", "#c3c9ea");
    c.globalAlpha = 1;
  }
  function words() {
    const i = Math.round(t);
    if (i !== now_) {
      now_ = i;
      const o = T[i];
      $("bname").textContent = `${o.n}. ${clock(o.s)}`;
      $("bbig").textContent = o.big + ". ";
      $("bsub").textContent = o.sub + ".";
      $("bgo").hidden = !(o.go && Beam.has(o.go));
      $("bat").setAttribute("aria-valuetext", o.n);
      for (const b of $("bchips").children) if (b.ariaPressed = +b.dataset.i === i) $("bchips").scrollTo({ left: b.offsetLeft - w * 0.4, behavior: still ? "auto" : "smooth" });
      for (let j = Math.max(0, i - 1); j <= Math.min(N, i + 2); j++) pic(T[j].img);
      foot = $("beambar").offsetHeight + 8;
    }
    $("bat").value = t / N;
    $("bplay").textContent = playing ? "Pause" : t >= N - 0.01 ? "Go again" : "Go";
  }
  function set(v) {
    t = Math.max(0, Math.min(N, v));
    dirty = true;
    words();
  }
  function play(v) {
    playing = v;
    goal = null;
    if (v && t >= N - 0.01) t = 0;
    words();
  }
  function frame(now) {
    if (!on) return;
    const dt = Math.min(60, now - last), t0 = t;
    last = now;
    if (playing) {
      const u = t - Math.floor(t);
      set(t + dt / 3400 * speed() * (0.16 + 1.68 * Math.sin(Math.PI * u) ** 2));
      if (t >= N) {
        playing = false;
        words();
      }
    } else if (goal !== null) {
      const k = still ? 1 : 1 - Math.exp(-dt / 420), far = goal - t;
      set(Math.abs(far) < 4e-3 ? goal : t + Math.sign(far) * Math.min(Math.abs(far) * k, dt * 8e-3));
      if (t === goal) goal = null;
    } else if (Math.abs(push) > 1e-5 && !down) {
      set(t + push * dt);
      push *= Math.exp(-dt / 240);
    }
    const v = dt ? (t - t0) / dt * 1e3 : 0;
    rush += (Math.min(3, Math.abs(v)) - rush) * Math.min(1, dt / 120);
    if (!still || v) {
      const go = (still ? 0 : 0.012) + Math.max(-2.2, Math.min(2.2, v)) * 0.55;
      for (const s of stars) {
        s.z -= go * dt / 1e3 * (0.4 + s.z);
        if (s.z < 0.035) {
          s.z += 0.96;
          s.a = rnd() * 6.2832;
        } else if (s.z > 1) s.z -= 0.96;
      }
      dirty = true;
    }
    document.body.classList.toggle("calm", playing && now - Beam.touched() > 2500);
    if (dirty) {
      dirty = false;
      draw();
    }
    requestAnimationFrame(frame);
  }
  function size() {
    const r = box.getBoundingClientRect();
    if (!r.width) return;
    w = r.width;
    h = r.height;
    dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = w * dpr;
    cv.height = h * dpr;
    foot = $("beambar").offsetHeight + 8;
    dirty = true;
  }
  let down = null, push = 0, path = 0, when = 0;
  cv.onpointerdown = (e) => {
    cv.setPointerCapture(e.pointerId);
    down = [e.clientX, e.clientY];
    path = push = 0;
    goal = null;
  };
  cv.onpointermove = (e) => {
    if (!down) return;
    const dx = e.clientX - down[0], dy = e.clientY - down[1];
    down = [e.clientX, e.clientY];
    path += Math.hypot(dx, dy);
    if (path < 7) return;
    if (playing) play(false);
    const v = -(dx + dy) / (Math.min(w, h) * 0.7), now = performance.now();
    set(t + v);
    push = push * 0.6 + v / Math.max(8, now - when) * 0.4;
    when = now;
  };
  cv.onpointerup = cv.onpointercancel = (e) => {
    down = null;
    if (performance.now() - when > 90) push = 0;
    if (path < 7 && e.type === "pointerup") play(!playing);
  };
  cv.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (playing) play(false);
    goal = null;
    set(t + Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * 2e-3);
  }, { passive: false });
  $("bat").oninput = (e) => {
    playing = false;
    goal = null;
    set(+e.target.value * N);
  };
  $("bplay").onclick = () => play(!playing);
  $("bgo").onclick = () => Beam.visit(T[Math.round(t)].go);
  $("bchips").replaceChildren(Object.assign(document.createElement("button"), { textContent: "See all", className: "go", onclick: () => Beam.all() }), ...T.flatMap((o, i) => {
    if (!o.chip) return [];
    const b = document.createElement("button");
    b.textContent = o.chip;
    b.dataset.i = i;
    b.onclick = () => {
      playing = false;
      goal = i;
      words();
    };
    return [b];
  }));
  new ResizeObserver(size).observe(box);
  return { T, clock, all() {
  }, get at() {
    return Math.round(t);
  }, pick(i) {
    playing = false;
    goal = i;
    words();
  }, visit() {
  }, has: () => false, touched: () => 0, set speed(f) {
    speed = f;
  }, show() {
    if (on) return;
    on = true;
    box.hidden = $("beambar").hidden = false;
    now_ = -1;
    words();
    size();
    play(!still);
    last = performance.now();
    requestAnimationFrame(frame);
  }, hide() {
    on = playing = false;
    box.hidden = $("beambar").hidden = true;
  }, jump(v) {
    playing = false;
    goal = null;
    set(v);
  }, get s() {
    return { t, playing, goal, name: T[Math.round(t)].n, clock: clock(secs(t)) };
  } };
})();
