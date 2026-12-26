const Watch = (() => {
  const $ = (id2) => document.getElementById(id2), still = matchMedia("(prefers-reduced-motion: reduce)").matches, TAU = 2 * Math.PI, small = Math.min(screen.width, screen.height) < 600;
  const EV = {
    deep: { chip: "Fly into the Pillars", secs: 72, of: "pillars", dist: [[0, 1], [1, 1]], look: [0, 0], says: [
      [0, "The Pillars of Creation", "Made from Webb’s real picture. Now we fly in"],
      [0.2, "These clouds are really 3D", "We know which pillars lean toward us. How deep they go is partly our guess"],
      [0.45, "Each fingertip is bigger than our whole solar system", "Stars are being born inside. The red spots are some of them"],
      [0.72, "The top of the tallest pillar", "Light from giant stars is slowly wearing it away"]
    ] },
    cliffs: { chip: "Fly over the Cosmic Cliffs", secs: 68, of: "cliffs", dist: [[0, 1], [1, 1]], look: [0, 0], says: [
      [0, "The Cosmic Cliffs", "Made from Webb’s real picture. Now we fly in"],
      [0.22, "Mountains made of gas and dust", "The tallest are about 7 light-years high. How deep they go is our guess"],
      [0.5, "The edge of a giant bubble", "Light from huge young stars above is carving it out"],
      [0.78, "New stars are hiding in here", "Only a heat-seeing telescope like Webb can spot them"]
    ] },
    crash: { chip: "Two galaxies collide", secs: 98, of: "antenn", look: [0, 0], way: [[0, 0, 74, 0.5, 0.62, 0], [0.1, 0.05, 26, 0.7, 0.95, "a"], [0.19, 0.1, 30, 0.9, 0.8, "b"], [0.29, 0.17, 27, 1.1, 0.5, 0], [0.38, 0.24, 50, 1.3, 0.8, 0], [0.48, 0.36, 66, 1.5, 1, 0], [0.57, 0.46, 26, 1.7, 0.75, "b"], [0.68, 0.57, 21, 2, 0.6, 0], [0.8, 0.72, 58, 2.3, 0.8, 0], [0.9, 0.88, 24, 2.6, 0.5, 0], [1, 1, 44, 2.9, 0.55, 0]], says: [
      [0, "Two galaxies collide", "This could be our Milky Way meeting Andromeda, billions of years from now. The odds are about even"],
      [0.08, "The first galaxy", "Spiral arms full of young blue stars"],
      [0.16, "The second galaxy", "Tilted the other way, and falling fast"],
      [0.25, "They fly through each other", "Stars are so far apart that almost none of them hit"],
      [0.37, "Gravity throws out long tails", "Each tail is millions of stars"],
      [0.52, "They fall back together", "They can’t get away from each other’s pull"],
      [0.63, "New stars light up", "Clouds of gas squeeze together. The pink spots are where stars are being born"],
      [0.77, "One big galaxy", "It takes a couple of billion years from the first pass"],
      [0.9, "A new, calmer shape", "The spirals are gone. Our Sun would most likely be fine, just somewhere new"]
    ] },
    nova: { chip: "A star explodes", secs: 96, of: "casa", look: [0, 0], way: [[0, 0, 4.6, -0.6, 0.25, 0], [0.09, 0.06, 3.2, -0.7, 0.35, 0], [0.2, 0.13, 1.95, -0.62, 0.3, 0], [0.28, 0.19, 2.9, -0.8, 0.3, 0], [0.33, 0.229, 3.4, -0.75, 0.25, 0], [0.37, 0.2352, 4.2, -0.7, 0.2, 0], [0.43, 0.262, 5.2, -0.6, 0.2, 0], [0.53, 0.38, 9.4, -0.4, 0.2, 0], [0.63, 0.53, 4.4, -0.1, 0.3, 0], [0.72, 0.69, 9.6, 0.2, 0.2, 0], [0.8, 0.82, 9.6, 0.2, 0.1, 0], [0.86, 0.9, 9.2, 0.2, 0.1, 0], [0.93, 1, 3.2, 0.2, 0.1, 0], [1, 1, 2.8, 0.2, 0.1, 0]], says: [
      [0, "A giant star near its end", "It is hundreds of times wider than our Sun"],
      [0.1, "Inside, it has layers like an onion", "Each deeper layer is hotter and makes heavier things. The layers are drawn extra big here"],
      [0.2, "The middle has turned to iron", "Iron can’t keep a star burning. Its time is up"],
      [0.3, "Its core caves in", "That takes less than a second"],
      [0.355, "Supernova", "For a few weeks it can outshine a whole galaxy"],
      [0.48, "Its insides fly out into space", "The calcium in your bones and the iron in your blood were made in stars"],
      [0.6, "Inside the cloud", "Thousands of miles every second, and still going"],
      [0.76, "About 350 years later", "Cassiopeia A, a real picture of what one looks like now. Webb telescope"],
      [0.91, "What is left of its heart", "A neutron star. More than our whole Sun, squeezed into a ball as wide as a city"]
    ] },
    torn: { chip: "A black hole tears a star apart", secs: 90, of: "sgra", look: [0, 0], way: [[0, 0, 8, 0.3, 0.25, "a"], [0.12, 0.08, 7, 0.4, 0.22, "a"], [0.2, 0.13, 15, 0.5, 0.3, 0], [0.31, 0.19, 12, 0.6, 0.45, 0], [0.44, 0.38, 24, 0.8, 0.6, 0], [0.57, 0.55, 11, 1, 0.13, 0], [0.7, 0.72, 9, 1.3, 0.1, 0], [0.82, 0.85, 11, 1.6, 0.8, 0], [1, 1, 17, 1.9, 0.3, 0]], says: [
      [0, "A star wanders too close", "The star is drawn extra big here so you can see it"],
      [0.14, "Gravity pulls it apart", "The near side is pulled much harder than the far side"],
      [0.27, "The star is now a stream of gas", "Scientists call this being turned into spaghetti"],
      [0.39, "Half of it gets away", "It flies off into space and never comes back"],
      [0.52, "The rest falls back and heats up", "It can shine brighter than billions of Suns"],
      [0.65, "Light bends around the hole", "The bright arch over the top is really the back of the ring"],
      [0.82, "A glowing ring around the hole", "Telescopes have seen this happen dozens of times"]
    ] }
  };
  {
    const o = { ...EV };
    for (const k in EV) delete EV[k];
    for (const k of ["deep", "cliffs", "percy", "rings", "fall", "dino", "moon", "birth", "nova", "holes", "torn", "crash", "web"]) EV[k] = o[k] || Shows.EV[k];
  }
  const box = $("watchv"), gc = $("wgl"), TIER = self.SKY_TIER || 0;
  let gl;
  let w = 1, h = 1, dpr = 1, foot = 100, on = false, id = "crash", E = EV.crash, T = 0, U = 0, playing = false, yaw = 0.5, pitch = 0.6, zoom = 1, last = 0, dirty = true, came = 0, speed = () => 1, said = -1, ready = false, lost = false, G = null, run = 0, slow = 0, q = TIER ? 0.5 : 1, top_ = 9, probed = 0, quick = 0, sl = [0, 0];
  const DATA = {};
  const lerpAt = (l, t) => {
    let i = 0;
    while (i < l.length - 2 && t > l[i + 1][0]) i++;
    const [a, x] = l[i], [b, y] = l[i + 1], k = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return x + (y - x) * k * k * (3 - 2 * k);
  };
  let tgtNow = "";
  function film() {
    const L = E.way;
    if (!L) {
      T = U;
      return { D: lerpAt(E.dist, T), y: 0, p: 0, c: [0, 0, 0] };
    }
    let i = 0;
    while (i < L.length - 2 && U > L[i + 1][0]) i++;
    const a = L[i], b = L[i + 1], h_ = b[0] - a[0], k = Math.max(0, Math.min(1, (U - a[0]) / h_)), g = (r, c) => c === 2 ? Math.log(r[c]) : r[c];
    const slope = (j, c) => {
      if (j <= 0 || j >= L.length - 1) return c === 1 ? (g(L[j ? j : 1], c) - g(L[j ? j - 1 : 0], c)) / (L[j ? j : 1][0] - L[j ? j - 1 : 0][0]) : 0;
      const s1 = (g(L[j], c) - g(L[j - 1], c)) / (L[j][0] - L[j - 1][0]), s2 = (g(L[j + 1], c) - g(L[j], c)) / (L[j + 1][0] - L[j][0]);
      return s1 * s2 <= 0 ? 0 : 2 * s1 * s2 / (s1 + s2);
    };
    const one2 = (c) => {
      const k2 = k * k, k3 = k2 * k;
      return (2 * k3 - 3 * k2 + 1) * g(a, c) + (k3 - 2 * k2 + k) * slope(i, c) * h_ + (3 * k2 - 2 * k3) * g(b, c) + (k3 - k2) * slope(i + 1, c) * h_;
    };
    tgtNow = a[5] && a[5] === b[5] ? a[5] : "";
    T = one2(1);
    const D = Math.exp(one2(2)), A = Shows.spot(a[5], T, G, id), B = Shows.spot(b[5], T, G, id), m = Math.abs(Math.log(a[2] / b[2])) > 0.3 ? Math.max(0, Math.min(1, (D - a[2]) / (b[2] - a[2]))) : k * k * (3 - 2 * k);
    return { D, y: one2(3), p: one2(4), c: A.map((v, j) => v + (B[j] - v) * m) };
  }
  const rng = (s) => () => {
    s |= 0;
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  function* crash() {
    const N = small ? 26e3 : 52e3, K = 96, STEP = 7, dt = 1.25, SC = 160, r = rng(7), X = new Float32Array(N * 3), V = new Float32Array(N * 3), col = new Uint8Array(N * 4), KEY = [];
    const gal = [{ m: 1.15, a: 4.2, tilt: [0.35, 0.5], arms: 2, p: [0, 0, 0], v: [0, 0, 0] }, { m: 1, a: 3.8, tilt: [-0.95, 2.1], arms: 2, p: [0, 0, 0], v: [0, 0, 0] }], M = gal[0].m + gal[1].m;
    {
      const R0 = 52, per = 8.5, v2 = 2 * M / R0, L = Math.sqrt(2 * M * per), vt = L / R0, vr = -Math.sqrt(v2 - vt * vt), k0 = gal[1].m / M, k1 = -gal[0].m / M;
      gal[0].p = [R0 * k0, 0, 0];
      gal[1].p = [R0 * k1, 0, 0];
      gal[0].v = [vr * k0, 0, vt * k0];
      gal[1].v = [vr * k1, 0, vt * k1];
    }
    const gauss = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r());
    for (let i = 0; i < N; i++) {
      const g = gal[i % 20 < 11 ? 0 : 1], bulge = r() < 0.16, glow = r() < 0.16;
      let x, y, z, vx, vy, vz, R;
      const [ti, tw] = g.tilt;
      if (bulge) {
        R = 1.5 * Math.pow(r(), 0.75) / (1 - 0.6 * r());
        const u = r() * 2 - 1, f = r() * TAU, s2 = Math.sqrt(1 - u * u);
        x = R * s2 * Math.cos(f);
        y = R * u * 0.75;
        z = R * s2 * Math.sin(f);
        const om = Math.sqrt(g.m / Math.pow(R * R + g.a * g.a, 1.5));
        const b = gauss(), c2 = gauss(), d = gauss();
        vx = b * om * R * 0.55;
        vy = c2 * om * R * 0.5;
        vz = d * om * R * 0.55;
      } else {
        do
          R = -3.1 * Math.log((1 - r()) * (1 - r()));
        while (R > 14 || R < 0.8);
        const arm = r() < 0.62, om = Math.sqrt(g.m / Math.pow(R * R + g.a * g.a, 1.5));
        let f = arm ? Math.floor(r() * g.arms) * TAU / g.arms + 2.5 * Math.log(R) + gauss() * (0.16 + 0.5 / R) : r() * TAU;
        f = arm ? f + om * 95 : f;
        x = R * Math.cos(f);
        z = R * Math.sin(f);
        y = gauss() * 0.14;
        vx = om * R * Math.sin(f) + gauss() * 0.012;
        vz = -om * R * Math.cos(f) + gauss() * 0.012;
        vy = gauss() * 8e-3;
        const t = r();
        if (arm && t < 0.06) {
          col[i * 4] = 255;
          col[i * 4 + 1] = 70;
          col[i * 4 + 2] = 120;
        } else if (arm && t < 0.75 || R > 8) {
          col[i * 4] = 120;
          col[i * 4 + 1] = 165;
          col[i * 4 + 2] = 255;
        } else {
          col[i * 4] = 255;
          col[i * 4 + 1] = 200;
          col[i * 4 + 2] = 145;
        }
      }
      if (bulge) {
        col[i * 4] = 255;
        col[i * 4 + 1] = 190;
        col[i * 4 + 2] = 110;
      }
      col[i * 4 + 3] = glow ? 200 + 55 * r() : 14 + 34 * r() ** 3;
      const c = Math.cos(ti), s = Math.sin(ti), cw = Math.cos(tw), sw = Math.sin(tw), turn2 = (a, b, d) => {
        const y1 = b * c - d * s, z1 = b * s + d * c;
        return [a * cw + z1 * sw, y1, -a * sw + z1 * cw];
      }, p = turn2(x, y, z), v = turn2(vx, vy, vz);
      for (let k = 0; k < 3; k++) {
        X[i * 3 + k] = p[k] + g.p[k];
        V[i * 3 + k] = v[k] + g.v[k];
      }
    }
    const A = gal[0], B = gal[1], a2 = A.a * A.a, b2 = B.a * B.a;
    const mid = () => {
      const d = [0, 1, 2].map((k) => B.p[k] - A.p[k]), R2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, f = 1 / Math.pow(R2 + 30, 1.5), u = [0, 1, 2].map((k) => B.v[k] - A.v[k]), dr = 0.055 / (1 + (R2 / 170) ** 1.5);
      for (let k = 0; k < 3; k++) {
        A.v[k] += (d[k] * f * B.m + u[k] * dr * B.m / M) * dt;
        B.v[k] -= (d[k] * f * A.m + u[k] * dr * A.m / M) * dt;
        A.p[k] += A.v[k] * dt;
        B.p[k] += B.v[k] * dt;
      }
    };
    const keep = () => {
      const b = new Int16Array(N * 4);
      for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) b[i * 4 + k] = Math.max(-32767, Math.min(32767, X[i * 3 + k] / SC * 32767));
      KEY.push(b);
      cen.push([...A.p, ...B.p]);
    }, cen = [];
    keep();
    let t0 = performance.now();
    for (let k = 1; k < K; k++) {
      for (let s = 0; s < STEP; s++) {
        mid();
        const [ax, ay, az] = A.p, [bx, by, bz] = B.p;
        for (let i = 0, j = 0; i < N; i++, j += 3) {
          const x = X[j], y = X[j + 1], z = X[j + 2], x1 = ax - x, y1 = ay - y, z1 = az - z, x2 = bx - x, y2 = by - y, z2 = bz - z;
          let q1 = x1 * x1 + y1 * y1 + z1 * z1 + a2, q2 = x2 * x2 + y2 * y2 + z2 * z2 + b2;
          q1 = A.m * dt / (q1 * Math.sqrt(q1));
          q2 = B.m * dt / (q2 * Math.sqrt(q2));
          X[j] = x + (V[j] += x1 * q1 + x2 * q2) * dt;
          X[j + 1] = y + (V[j + 1] += y1 * q1 + y2 * q2) * dt;
          X[j + 2] = z + (V[j + 2] += z1 * q1 + z2 * q2) * dt;
        }
      }
      keep();
      if (performance.now() - t0 > 14) {
        yield k / K;
        t0 = performance.now();
      }
    }
    return { N, K, SC, KEY, col, cen };
  }
  function* torn() {
    const N = small ? 22e3 : 44e3, K = 150, SUB = 26, dt = 89e-4, SC = 130, M = 100, rs = 0.5, r = rng(11), X = new Float32Array(N * 3), V = new Float32Array(N * 3), L = new Float32Array(N * 3), col = new Uint8Array(N * 4), gone = new Uint8Array(N), KEY = [];
    const R0 = 15.5, per = 3.7, vt = Math.sqrt(2 * M * per) / R0, vr = -Math.sqrt(2 * M / R0 - vt * vt), P2 = [R0, 0, 0], U2 = [vr, 0, vt];
    let held = true, near = 1e9, tp = 0;
    for (let i = 0; i < N; i++) {
      const u = r() * 2 - 1, f = r() * TAU, s = Math.sqrt(1 - u * u), R = Math.pow(r(), 0.5);
      L[i * 3] = R * s * Math.cos(f);
      L[i * 3 + 1] = R * u;
      L[i * 3 + 2] = R * s * Math.sin(f);
      for (let k = 0; k < 3; k++) {
        X[i * 3 + k] = P2[k] + L[i * 3 + k];
        V[i * 3 + k] = U2[k];
      }
      col[i * 4] = 255;
      col[i * 4 + 1] = 150 + 60 * r();
      col[i * 4 + 2] = 70 + 50 * r();
      col[i * 4 + 3] = r() < 0.12 ? 150 + 60 * r() : 40 + 30 * r();
    }
    const keep = () => {
      const b = new Int16Array(N * 4);
      for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) b[i * 4 + k] = gone[i] ? 0 : Math.max(-32767, Math.min(32767, X[i * 3 + k] / SC * 32767));
      KEY.push(b);
      cen.push([...P2]);
    }, cen = [];
    keep();
    let t0 = performance.now(), t = 0;
    for (let k = 1; k < K; k++) {
      for (let s = 0; s < SUB; s++) {
        t += dt;
        if (held) {
          const d = Math.hypot(...P2), a = -M / (d * (d - rs) ** 2) * dt;
          for (let m = 0; m < 3; m++) U2[m] += P2[m] * a;
          for (let m = 0; m < 3; m++) P2[m] += U2[m] * dt;
          if (d > near + 0.15) {
            held = false;
            tp = t;
          }
          near = Math.min(near, d);
        }
        const hold = held ? 1.6 * Math.min(1, Math.max(0, (Math.hypot(...P2) - 3.6) / 2.4)) : 0, since = t - tp;
        for (let i = 0, j = 0; i < N; i++, j += 3) {
          if (gone[i]) continue;
          let x = X[j], y = X[j + 1], z = X[j + 2], vx = V[j], vy = V[j + 1], vz = V[j + 2];
          const d = Math.sqrt(x * x + y * y + z * z);
          if (d < 1.15) {
            gone[i] = 1;
            continue;
          }
          const a = -M / (d * (d - rs) * (d - rs)) * dt;
          vx += x * a;
          vy += y * a;
          vz += z * a;
          if (held) {
            const g = hold * dt * 14;
            vx += (P2[0] + L[j] - x) * g;
            vy += (P2[1] + L[j + 1] - y) * g;
            vz += (P2[2] + L[j + 2] - z) * g;
            const f = hold * dt * 5;
            vx += (U2[0] - vx) * f;
            vy += (U2[1] - vy) * f;
            vz += (U2[2] - vz) * f;
          } else if (since > 2.2 && d < 10) {
            const c = Math.sqrt(M / d) * d / (d - rs) / Math.hypot(x, z), g = Math.min(1, (since - 2.2) / 6) * dt * 0.55 * (1 - d / 10), sg = 1;
            vx += (-z * c * -sg * -1 - vx) * g;
            vz += (x * c - vz) * g;
            vy -= vy * g * 2;
            const e = g * 0.02;
            vx -= vx * e;
            vz -= vz * e;
          }
          V[j] = vx;
          V[j + 1] = vy;
          V[j + 2] = vz;
          X[j] = x + vx * dt;
          X[j + 1] = y + vy * dt;
          X[j + 2] = z + vz * dt;
        }
      }
      keep();
      if (performance.now() - t0 > 14) {
        yield k / K;
        t0 = performance.now();
      }
    }
    return { N, K, SC, KEY, col, cen, at: tp / t };
  }
  const SIM = { crash, torn, ...Shows.SIM };
  const DEEP = {
    deep: { f: "deep3", n: "cmbpq", lays: [2, 1, 0], tall: 1.731, e0: [5.3, -5.9, 14], box: [230, 250, 600, 760], pad: 0.04, way: [[0, 5.3, -5.9, 14, 5.3, -5.9, 0, 2.3], [0.22, 5.5, -6.1, 8.8, 5.4, -5.7, 0, 1.75], [0.45, 6.3, -6, 5.2, 5.9, -5, -0.6, 1.25], [0.66, 7.3, -5, 3.4, 6.3, -4.1, -1.6, 1.15], [0.84, 7.3, -4, 1.7, 6.5, -3.3, -2.4, 1.15], [1, 6.6, -3.5, 0.9, 7, -2.8, -2.6, 1.2]] },
    cliffs: { f: "cl3", n: "--bpq", lays: [2], tall: 0.5792, e0: [4.5, -2.6, 14], box: [0, 0, 900, 521.3], pad: 0.015, wide: 0.54, side: 0.45, way: [[0, 4.5, -2.55, 14, 4.5, -2.45, 0, 3.9], [0.25, 3.1, -2.7, 9.6, 3.3, -2.35, 0, 2.6], [0.5, 2.9, -2.35, 7, 3.7, -2.05, 0, 1.9], [0.76, 4.1, -2.1, 5.7, 4.7, -2.1, 0.2, 1.7], [1, 5, -1.95, 5.2, 5.35, -2.1, 0.3, 1.75]] }
  };
  const PIC = {};
  let DS = DEEP.deep;
  async function deep() {
    const get = (n2) => new Promise((ok, no) => {
      const im = new Image();
      im.onload = () => ok(im);
      im.onerror = no;
      im.src = "img/" + DS.f + "_" + n2 + ".webp";
    }), [bin, ...ims] = await Promise.all([fetch("img/" + DS.f + ".bin").then((r) => {
      if (!r.ok) throw r.status;
      return r.arrayBuffer();
    }), ...DS.n.split("").map((n2) => n2 === "-" ? null : get(n2))]), [gw, gh, n] = new Uint32Array(bin, 0, 4);
    return { gw, gh, z: Float32Array.from(new Uint16Array(bin, 16, gw * gh * 3), (v) => v / 65535 * 11 - 3.5), ...spread(new Uint16Array(bin, 16 + gw * gh * 6, n * 4), new Uint8Array(bin, 16 + gw * gh * 6 + n * 8, n * 4), n), ims };
  }
  function spread(p, c, n) {
    const P2 = [], C = [], F = 65535, add = (i, x, y) => {
      P2.push(x, y, p[i * 4 + 2] / F, p[i * 4 + 3] / F);
      C.push(c[i * 4], c[i * 4 + 1], c[i * 4 + 2], 255);
    };
    for (let i = 0; i < n; i++) {
      const x = p[i * 4] / F, y = p[i * 4 + 1] / F;
      if (i < n - FRONT) {
        for (const X of [x, x < 0.8 ? -x : null, x > 0.2 ? 2 - x : null]) if (X !== null && (X === x || p[i * 4 + 3] < 3e3 || (X < 0 ? x : 1 - x) > 0.1)) {
          for (const Y of [y, y < 0.3 ? -y : null]) if (Y !== null && (X !== x || Y !== y)) add(i, X, Y);
        }
      }
    }
    for (let i = 0; i < n; i++) add(i, p[i * 4] / F, p[i * 4 + 1] / F);
    return { n: P2.length / 4, pos: new Float32Array(P2), col: new Uint8Array(C) };
  }
  function where(t) {
    let i = 0;
    while (i < DS.way.length - 2 && t > DS.way[i + 1][0]) i++;
    const at = (k) => DS.way[Math.max(0, Math.min(DS.way.length - 1, k))], [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], u = (t - b[0]) / (c[0] - b[0]), h2 = c[0] - b[0];
    return [1, 2, 3, 4, 5, 6, 7].map((k) => {
      const m1 = i ? (c[k] - a[k]) / (c[0] - a[0]) * h2 : 0, m2 = i < DS.way.length - 2 ? (d[k] - b[k]) / (d[0] - b[0]) * h2 : 0, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * b[k] + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * c[k] + (u3 - u2) * m2;
    });
  }
  const XF = `uniform vec3 E0;uniform float TALL;uniform vec3 eye;uniform mat3 V;uniform vec2 f,mid;vec3 place(vec2 u,float z){vec3 p=vec3(u.x*9.,-u.y*9.*TALL,0.);p=E0+(p-E0)*(14.-z)/14.;return p;}vec4 show(vec3 p){vec3 e=V*(p-eye);return vec4(e.xy*f-mid*e.z,-e.z*1.002-.2,-e.z);}`;
  const LV = `#version 300 es
precision highp float;precision highp int;layout(location=0) in vec2 a;uniform highp sampler2D dz;uniform int lay;uniform vec2 gs;out vec2 t;out float far;${XF}
void main(){t=a;ivec2 i=ivec2(a*(gs-1.)+.5);vec3 q=texelFetch(dz,i,0).rgb;vec3 p=place(a,lay==0?q.r:lay==1?q.g:q.b);gl_Position=show(p);far=gl_Position.w;}`;
  const LIN = `vec3 lin(vec3 c){return -log(1.-min(pow(c,vec3(2.2)),vec3(.985)));}`;
  const LF = `#version 300 es
precision highp float;precision highp int;in vec2 t;in float far;out vec4 o;uniform sampler2D c,m,p,q;uniform int lay;uniform float hard,TALL,pad;uniform vec4 box;${LIN}
void main(){vec3 k;float a;if(lay==2){vec2 u=(t*vec2(900.,900.*TALL)-box.xy)/box.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)discard;k=texture(p,u).rgb;a=texture(q,u).r;vec2 g=smoothstep(vec2(0.),vec2(pad),u)*smoothstep(vec2(0.),vec2(pad),1.-u);a*=g.x*g.y;}else{k=texture(c,t).rgb;vec3 n=texture(m,t).rgb;a=lay==0?n.r:n.g;}
a*=smoothstep(.25,1.1,far);if(hard>.5?a<.55:(a>=.55||a<.01))discard;o=vec4(lin(k),a);}`;
  const RF = `#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D b;uniform vec3 eye,E0;uniform float TALL;uniform mat3 V;uniform vec2 f,mid;${LIN}
void main(){vec3 d=transpose(V)*vec3((t*2.-1.-mid)/f,-1.);float s=(-13.-eye.z)/d.z;vec3 p=eye+d*s;p=E0+(p-E0)*14./27.;vec2 u=vec2(p.x/9.,-p.y/9./TALL);vec2 k=max(abs(u-.5)-.5,0.);o=vec4(lin(texture(b,u).rgb)*exp(-dot(k,k)*.8),1.);}`;
  const TV = `#version 300 es
precision highp float;layout(location=0) in vec4 a;layout(location=1) in vec4 k;uniform float px,big;out vec3 C;out float s,sp;${XF}
void main(){vec3 p=place(a.xy,a.z*32.-16.);gl_Position=show(p);float fl=a.w*65535./24.;if(gl_Position.w<.4||(big>.5)!=(fl>520.)){gl_Position=vec4(9.,9.,9.,1.);C=vec3(0);return;}float n=clamp(pow(14./gl_Position.w,.6),.5,1.7);if(big>.5){s=sqrt(fl)*.0036*n;C=k.rgb*1.5;sp=1.;}else{s=.0024+.000011*min(fl,520.);s*=mix(1.,n,.5);C=k.rgb*(.03+.0055*fl)*mix(vec3(1.),k.rgb,1.);sp=0.;}s*=px;float q=max(s,2.);C*=sp>.5?1.:min(1.,s*s/q/q);gl_PointSize=min(q,220.);}`;
  const TF = `#version 300 es
precision highp float;in vec3 C;in float s,sp;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(sp<.5){if(d>1.)discard;float g=1.-d;o=vec4(C*g*g,1.);return;}
float r=sqrt(d),v=0.;for(int i=0;i<3;i++){float a=1.5708+float(i)*1.0472;vec2 u=vec2(cos(a),sin(a));float al=abs(dot(p,u)),ac=abs(dot(p,vec2(-u.y,u.x)));v+=exp(-ac*70./(1.+al))*pow(max(0.,1.-al),3.)*.55;}v+=exp(-abs(p.y)*90.)*pow(max(0.,1.-abs(p.x)*1.6),3.)*.25;o=vec4(C*(v+exp(-d*260.)*5.+exp(-r*13.)*.35)*smoothstep(1.,.6,r),1.);}`;
  function deepStart(d) {
    const T2 = (im, wrap, mip) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      let src = im;
      const mx = Math.min(TIER > 1 ? 2048 : 4096, gl.getParameter(gl.MAX_TEXTURE_SIZE)), big = Math.max(im.width, im.height);
      if (big > mx) {
        src = document.createElement("canvas");
        src.height = Math.round(im.height * mx / big);
        src.width = Math.round(im.width * mx / big);
        src.getContext("2d").drawImage(im, 0, 0, src.width, src.height);
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      return t;
    }, C = gl.CLAMP_TO_EDGE;
    P.lay || (P.lay = prog(LV, LF));
    P.back || (P.back = prog(QV, RF));
    P.pts || (P.pts = prog(TV, TF));
    const { gw, gh } = d, uv = new Float32Array(gw * gh * 2), ix = new Uint32Array((gw - 1) * (gh - 1) * 6), z = new Float32Array(gw * gh * 4);
    for (let j = 0, o = 0, e = 0; j < gh; j++) for (let i = 0; i < gw; i++, o++) {
      uv[o * 2] = i / (gw - 1);
      uv[o * 2 + 1] = j / (gh - 1);
      for (let k = 0; k < 3; k++) z[o * 4 + k] = d.z[k * gw * gh + o];
      if (i < gw - 1 && j < gh - 1) {
        ix.set([o, o + 1, o + gw, o + gw, o + 1, o + gw + 1], e);
        e += 6;
      }
    }
    const dz = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, dz);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, gw, gh, 0, gl.RGBA, gl.FLOAT, z);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, C);
    const eb = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    const [c, m, b, p, q_] = d.ims;
    Object.assign(PIC, { on: true, d, uv: buf(uv), eb, ne: ix.length, dz, c: c && T2(c, C, true), m: m && T2(m, C, true), b: T2(b, gl.MIRRORED_REPEAT), p: T2(p, C, true), q: T2(q_, C, true), pos: buf(d.pos), col: buf(d.col) });
  }
  function deepStop() {
    if (!PIC.on) return;
    for (const k of ["dz", "c", "m", "b", "p", "q"]) gl.deleteTexture(PIC[k]);
    for (const k of ["uv", "eb", "pos", "col"]) gl.deleteBuffer(PIC[k]);
    for (const k in PIC) delete PIC[k];
  }
  function deepDraw(W, H, mid) {
    const [x, y, z, tx, ty, tz, F0] = where(T), open = h - foot, F = (DS.wide ? Math.max(F0 * open, F0 * w * DS.wide) : Math.min(F0 * open, F0 * w * 1.08)) * zoom, f = [2 * F / w, 2 * F / h];
    let e = [x - tx, y - ty, z - tz];
    const R = Math.hypot(...e), a = Math.atan2(e[0], e[2]) - yaw, b = Math.asin(e[1] / R) + pitch;
    e = [Math.sin(a) * Math.cos(b) * R, Math.sin(b) * R, Math.cos(a) * Math.cos(b) * R];
    const eye = [tx + e[0], ty + e[1], tz + e[2]], n = e.map((v) => v / R), rx = [n[2], 0, -n[0]].map((v) => v / Math.hypot(n[2], n[0])), up = [n[1] * rx[2] - n[2] * rx[1], n[2] * rx[0] - n[0] * rx[2], n[0] * rx[1] - n[1] * rx[0]], V = [rx[0], up[0], n[0], rx[1], up[1], n[1], rx[2], up[2], n[2]], o = { eye, V, f, mid, E0: DS.e0, TALL: DS.tall, box: DS.box, pad: DS.pad };
    gl.disable(gl.BLEND);
    use(P.back, o);
    tex(P.back, "b", 0, PIC.b);
    full();
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    for (const hard of [1, 0]) {
      gl.depthMask(!!hard);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
      if (!hard) stars(o, 0);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE);
      use(P.lay, { ...o, hard });
      tex(P.lay, "c", 0, PIC.c || PIC.p);
      tex(P.lay, "m", 1, PIC.m || PIC.q);
      tex(P.lay, "p", 2, PIC.p);
      tex(P.lay, "q", 3, PIC.q);
      tex(P.lay, "dz", 4, PIC.dz);
      gl.uniform2f(P.lay.u.gs, PIC.d.gw, PIC.d.gh);
      for (let i = 1; i < 5; i++) gl.disableVertexAttribArray(i);
      gl.bindBuffer(gl.ARRAY_BUFFER, PIC.uv);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, PIC.eb);
      for (const l of DS.lays) {
        gl.uniform1i(P.lay.u.lay, l);
        gl.drawElements(gl.TRIANGLES, PIC.ne, gl.UNSIGNED_INT, 0);
      }
      push();
    }
    stars(o, 1);
    gl.depthMask(true);
    gl.disable(gl.DEPTH_TEST);
  }
  const FRONT = 60;
  function stars(o, front) {
    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = 2; i < 5; i++) gl.disableVertexAttribArray(i);
    gl.bindBuffer(gl.ARRAY_BUFFER, PIC.pos);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, PIC.col);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 0, 0);
    const n = PIC.d.n;
    for (const big of [0, 1]) {
      use(P.pts, { ...o, px: Math.min(h, w * 1.5) * dpr * q, big });
      front ? gl.drawArrays(gl.POINTS, n - FRONT, FRONT) : gl.drawArrays(gl.POINTS, 0, n - FRONT);
    }
  }
  const PV = `#version 300 es
layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec3 c;layout(location=3) in vec3 d;layout(location=4) in vec4 k;
uniform float u,sc,D,px,kind,side,heat,young,sz,img;uniform mat3 R;uniform vec2 f,co;uniform vec2 mid;out vec3 C;
void main(){vec3 p=.5*((2.*b)+(c-a)*u+(2.*a-5.*b+4.*c-d)*u*u+(3.*b-a-3.*c+d)*u*u*u)*sc,v=c-b;float r=length(p);vec3 e=kind>1.5?R*(b*1e3):R*p;vec3 col=k.rgb*k.rgb;float s=k.a*sz,al=1.;
if(kind<.5){float bl=step(k.r,k.b);col=mix(col*vec3(1.,.92,.82),col*young,bl);col*=mix(1.,.045,step(.7,k.a));}
else if(kind<1.5){float h=heat*smoothstep(11.,3.,r);vec3 hotc=mix(vec3(1.5,.5,.14),mix(vec3(1.6,1.05,.6),vec3(1.05,1.15,1.5),smoothstep(4.2,2.,r)),smoothstep(8.5,3.8,r));col=mix(col*vec3(1.,.8,.6),hotc*.62,h);s*=1.+5.5*h;col*=1./(1.+4.2*h);col*=mix(1.,mix(.1,.62,smoothstep(9.,3.4,r)),heat);float dop=dot(normalize(R*v+1e-9),vec3(0,0,1))*sqrt(clamp(2.5/r,0.,1.));col*=pow(1.+.55*dop*heat,3.);col*=mix(1.,.07,step(.55,k.a));al=smoothstep(1.15,1.7,r);}
float z=D-e.z;if(kind>1.5)z=1e3-e.z;float beh=-e.z;
// light from behind the hole bends around it
if(kind>.5&&beh>0.&&heat>=0.){float te=2.*.5*beh*D/(D+beh);if(kind>1.5)te=2.*.5*D;vec2 q=kind>1.5?e.xy/z*D+co:(e.xy-co)*D/z+co;float l=max(length(q),1e-4),L=.5*(l+(img>.5?-1.:1.)*sqrt(l*l+4.*te));if(img>.5)al*=clamp(abs(L)/l,0.,1.)*.7;e.xy=kind>1.5?(q/l*L-co)*z/D:(q/l*L-co)*z/D+co;}else if(img>.5)al=0.;
if(kind<2.&&side!=0.&&(side>0.)!=(beh>0.))al=0.;
gl_Position=vec4((kind>1.5?e.xy:e.xy-co)*f/z+mid,0.,1.);float ps=s*px/z;if(kind>1.5)ps=(1.+k.a*2.2)*px*.0011;float q2=max(ps,1.6);C=col*al*min(1.,ps*ps/(q2*q2));gl_PointSize=min(q2,120.);if(z<.6||al<=0.){gl_Position=vec4(9.,9.,9.,1.);}}`;
  const PF = `#version 300 es
precision highp float;in vec3 C;out vec4 o;uniform float gain;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;float g=1.-d;o=vec4(C*g*g*gain,1.);}`;
  const QV = `#version 300 es
layout(location=0) in vec2 a;out vec2 t;void main(){t=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
  const BF = `#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D i;uniform vec2 s;void main(){vec3 c=texture(i,t).rgb*.227;for(int k=1;k<5;k++){float w=k==1?.194:k==2?.121:k==3?.054:.016;c+=(texture(i,t+s*float(k)).rgb+texture(i,t-s*float(k)).rgb)*w;}o=vec4(min(c,vec3(60.)),1.);}`;
  const CF = `#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D i,b1,b2;uniform float ex,bl;void main(){vec3 c=texture(i,t).rgb+(texture(b1,t).rgb*.55+texture(b2,t).rgb*.45)*bl;c*=ex;c=1.-exp(-c);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);o=vec4(pow(c,vec3(.4545))+(n-.5)/255.,1.);}`;
  const DF = `#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform vec2 f,mid;uniform float D,glow;void main(){vec2 p=(t*2.-1.-mid)/f*D;float l=length(p)/1.3;float e=fwidth(l);float a=1.-smoothstep(1.-e,1.+e,l);float ph=exp(-pow((l-1.05)/.035,2.))*glow;o=vec4(vec3(1.5,1.1,.75)*ph*(.55-.4*p.x/max(length(p),.01)),max(a,ph));}`;
  const NF = `#version 300 es
precision highp float;precision highp sampler3D;in vec2 t;out vec4 o;uniform sampler3D N;uniform vec2 f,mid;uniform float D,T,tm,cut;uniform mat3 R;uniform vec3 EY;
float n3(vec3 p){return texture(N,p*.125).r;}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03+1.7)*.27+n3(p*4.1+4.1)*.15+n3(p*8.3+2.)*.08;}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));vec3 e=EY;mat3 I=transpose(R);vec3 col=vec3(0);
float boom=T-.235;
if(boom<0.){ // the giant, boiling
 float sq=smoothstep(.2,.232,T),rr=1.*(1.+.012*sin(tm*1.3)+.02*sin(tm*.7))*(1.-.5*sq*sq);float b=dot(e,d),c=dot(e,e)-rr*rr,h=b*b-c;float im=sqrt(max(0.,dot(e,e)-b*b));
 if(h>0.){vec3 p=e+d*(-b-sqrt(h));vec3 n=p/rr,q=I*n;float k=fb(q*2.2+vec3(0,tm*.05,0)),g=fb(q*5.5+k*2.2-vec3(tm*.06,0,0)),m=dot(n,-d);float v=smoothstep(.32,.7,k*.55+g*.5);vec3 a=mix(vec3(.5,.045,.006),vec3(2.7,.85,.16),v);a=mix(a,vec3(4.,2.,.7),smoothstep(.62,.8,v*.55+g*.4));col=a*(.22+.9*pow(max(m,0.),.6))*(1.+sq*3.);}
 if(cut>.001&&h>0.){vec3 E=I*e,V=I*d;float c0=(1.-cut)*1.05;vec3 q=E+V*(-b-sqrt(h));if(q.x>c0&&q.z>c0){float u=1e9;if(V.x<0.)u=min(u,(c0-q.x)/V.x);if(V.z<0.)u=min(u,(c0-q.z)/V.z);vec3 g=q+V*u;float w=1e9;{float bb=dot(q,V),hh=bb*bb-dot(q,q)+.0169;if(hh>0.)w=-bb-sqrt(hh);}if(w>0.&&w<u){vec3 g2=q+V*w,n=g2/.13;float k=fb(g2*16.+tm*.02);col=mix(vec3(.35,.37,.42),vec3(1.1,1.15,1.25),k)*(.25+1.1*max(dot(n,-V),0.))+vec3(.5,.7,1.3)*pow(1.-max(dot(n,-V),0.),3.);}else if(length(g)<rr){float r=length(g)+(fb(g*9.+vec3(0,tm*.03,0))-.5)*.02,k=fb(g*13.+vec3(tm*.05,0,0));float a1=smoothstep(.205,.215,r),a2=smoothstep(.295,.305,r),a3=smoothstep(.395,.405,r),a4=smoothstep(.555,.565,r);vec3 z=vec3(.95,1.05,1.45);z=mix(z,vec3(.10,.26,.95),a1);z=mix(z,vec3(.05,.42,.34),a2);z=mix(z,vec3(.75,.42,.06),a3);z=mix(z,vec3(.42,.075,.012),a4);z*=.12+1.9*k*k*1.6;float ln=1.;for(int i=0;i<4;i++){float x=i==0?.21:i==1?.3:i==2?.4:.56;ln*=1.-.55*exp(-pow((r-x)/.007,2.));}col=z*ln*mix(1.,.55,smoothstep(.5,1.,length(g)))+vec3(.6,.8,1.5)*.02/(length(g)*length(g)*2.+.02)*.5;}else col=vec3(0);}}
 float ga=max(0.,im-rr);col+=vec3(1.,.22,.05)*(.35*exp(-ga*7.)+.05*exp(-ga*1.6))*step(h,0.)*(1.+sq*3.);
 col+=vec3(.8,.9,1.3)*sq*sq*8.*exp(-im*im*5.);
}else{
 float s=boom/.765,rad=.4+4.1*pow(s,.52),hot=exp(-s*13.),age=smoothstep(.03,.34,s);
 float fl=exp(-boom*boom*9e3)*14.+exp(-boom*34.)*5.;float b=dot(e,d);float im=sqrt(max(0.,dot(e,e)-b*b));col+=vec3(.85,.93,1.2)*fl*(exp(-im*im*.9)+.35/(1.+im*im*3.))*.5;
 // rays of the flash
 float h=b*b-dot(e,e)+rad*rad*1.49;if(h>0.){float a0=max(0.,-b-sqrt(h)),a1=-b+sqrt(h),st=(a1-a0)/64.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);vec3 acc=vec3(0);float tr=1.;
  for(int i=0;i<64;i++){vec3 p=I*(e+d*(a0+(float(i)+j)*st))/rad;float r=length(p);if(r>1.22)continue;vec3 q=normalize(p+1e-5);
   float w1=fb(q*2.1+3.),w2=fb(p*3.6+w1*1.4+7.);float edge=.84+.34*(w1-.5)+.1*(w2-.5);float shell=exp(-pow((r-edge)/mix(.26,.11,age),2.));
   vec3 g=p*mix(3.,5.2,age)+vec3(w1,w2,w1+w2)*1.5;float a=n3(g)+.35*n3(g*2.3+3.),c2=n3(g*1.13+17.)+.35*n3(g*2.6+31.);float ra=1.-abs(a-.675)*2.4,rb=1.-abs(c2-.675)*2.4;ra=max(ra,0.);rb=max(rb,0.);
   float thread=pow(ra*rb,mix(3.,9.,age)),fine=pow(max(0.,1.-abs(n3(g*2.7+5.)+.3*n3(g*5.5)-.65)*2.6),mix(4.,12.,age));
   float rim=exp(-pow((r-edge-.14)/.022,2.));float inside=smoothstep(1.02,.35,r)*smoothstep(.02,.3,r);
   float core=exp(-r*r*mix(3.,9.,age));float den=shell*(mix(.8,.012,age)+thread*mix(2.,7.,age)+fine*1.1*age)+core*mix(1.6,.03,age)+inside*age*thread*1.5+rim*.05*age;
   vec3 oxy=vec3(.08,.6,.9),hyd=vec3(1.7,.2,.1),sul=vec3(1.6,.8,.25);float mx=fb(p*1.7+11.);vec3 cold=mix(hyd,oxy,smoothstep(.45,.58,mx));cold=mix(cold,sul,smoothstep(.5,.66,w2)*.8);cold=mix(cold,vec3(.35,.55,1.3),clamp(rim*2.-thread*4.,0.,1.));
   vec3 warm=mix(vec3(1.7,.75,.25),vec3(1.2,1.25,1.5),hot);vec3 c=mix(warm,cold,age);
   float lum=mix(7.,1.15,smoothstep(0.,.36,s));acc+=tr*den*c*lum*st/rad*1.9;tr*=exp(-den*st/rad*mix(3.4,.6,age));}
  col+=acc;}
 col+=vec3(.7,.85,1.2)*exp(-im*im*700.)*3.*smoothstep(.3,.5,s);
}o=vec4(min(col,vec3(60.)),1.);}`;
  const HF = `#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D i;uniform vec2 f,mid,s;uniform float k,z;void main(){vec2 p=(t*2.-1.-mid)/f*z/s;vec2 u=vec2(p.x*.5+.5,.5-p.y*.5);vec2 g=smoothstep(vec2(0.),vec2(.16),u)*smoothstep(vec2(0.),vec2(.16),1.-u);vec3 c=texture(i,clamp(u,0.,1.)).rgb;c=-log(1.-min(pow(c,vec3(2.2)),vec3(.985)));o=vec4(c*g.x*g.y*k,k*0.);}`;
  const SF = `#version 300 es
precision highp float;precision highp sampler3D;in vec2 t;out vec4 o;uniform sampler3D N;uniform vec2 f,mid;uniform float k,tm;
float n3(vec3 p){return texture(N,p*.125).r;}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.)),e=vec3(0,0,5.4);float a=tm*.9,ca=cos(a),sa=sin(a);mat3 S=mat3(ca,0,sa,0,1,0,-sa,0,ca)*mat3(1,0,0,0,.9,-.436,0,.436,.9)*mat3(.921,.389,0,-.389,.921,0,0,0,1);vec3 c=vec3(0);float b=dot(e,d),im=sqrt(max(0.,dot(e,e)-b*b)),h=b*b-dot(e,e)+.36,end=1e9;
if(h>0.){end=-b-sqrt(h);vec3 n=(e+d*end)/.6,q=S*n;float g=n3(q*5.)*.6+n3(q*13.)*.4,p=smoothstep(.86,.99,abs(q.y)),m=max(dot(n,-d),0.);c=mix(vec3(.55,.75,1.25),vec3(1.1,1.2,1.4),g)*(.55+.9*m)+vec3(1.4,1.1,1.6)*p*2.2;}
c+=vec3(.35,.55,1.2)*(.09/(max(im-.6,0.)*2.2+.09))*step(h,0.)*.75;
vec3 l=vec3(0);float st=5.2/56.,x=2.8+st*fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);for(int i=0;i<56;i++){if(x>end)break;vec3 p=S*(e+d*x);float r=length(p),s2=max(1e-3,1.-p.y*p.y/(r*r)),L=r/s2,az=atan(p.z,p.x)/6.28318*9.;float w=exp(-pow((fract(az)-.5)*sqrt(s2)*r*3.6,2.)*3.)*(exp(-pow((L-1.35)/.05,2.))+.8*exp(-pow((L-2.05)/.06,2.))+.55*exp(-pow((L-2.9)/.08,2.)));l+=w*mix(vec3(.55,.4,1.5),vec3(.3,.8,1.5),smoothstep(.6,2.2,r))*st*exp(-r*.35);x+=st;}
c+=l*2.3;o=vec4(c*k,k);}`;
  let P = {}, quad, bgs, FB = null, noise = null, photo = null, hdr = false;
  const push = () => {
    if (TIER) gl.flush();
  }, one = new Uint8Array(4);
  function prog(v, f) {
    skyNote("watch program " + f.length);
    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(o));
      return o;
    }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) console.error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) {
      const a = gl.getActiveUniform(p, i).name;
      u[a] = gl.getUniformLocation(p, a);
    }
    return { p, u };
  }
  function start() {
    hdr = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
    gl.getExtension("OES_texture_float_linear");
    P = { dots: prog(PV, PF), blur: prog(QV, BF), mix: prog(QV, CF), disc: prog(QV, DF) };
    quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    FB = null;
    G = null;
    noise = photo = null;
    const r = rng(3), n = 2600, p = new Int16Array(n * 4), c = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1, f = r() * TAU, s = Math.sqrt(1 - u * u), b = r() ** 7, t = r();
      p[i * 4] = 32700 * s * Math.cos(f);
      p[i * 4 + 1] = 32700 * u;
      p[i * 4 + 2] = 32700 * s * Math.sin(f);
      const k = 0.22 + 0.6 * b;
      c[i * 4] = 255 * k * (t < 0.5 ? 0.85 : 1);
      c[i * 4 + 1] = 255 * k * 0.92;
      c[i * 4 + 2] = 255 * k * (t < 0.5 ? 1 : 0.8);
      c[i * 4 + 3] = 255 * b;
    }
    bgs = { n, p: buf(p), c: buf(c) };
  }
  const buf = (d) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    return b;
  };
  gc.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
  });
  gc.addEventListener("webglcontextrestored", () => {
    lost = false;
    Craft.lost();
    P = {};
    G = null;
    for (const k in PIC) delete PIC[k];
    for (const k in art) delete art[k];
    if (on) go(id);
  });
  function target(W, H) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const b = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, b);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, b, W, H };
  }
  function frames() {
    const W = gc.width, H = gc.height;
    if (FB && FB.W === W && FB.H === H) return;
    if (FB) for (const x of FB.all) {
      gl.deleteTexture(x.t);
      gl.deleteFramebuffer(x.b);
    }
    const s = target(W, H);
    const db = gl.createRenderbuffer();
    if (FB) gl.deleteRenderbuffer(FB.db);
    gl.bindRenderbuffer(gl.RENDERBUFFER, db);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, W, H);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, db);
    const n = (k) => target(Math.max(2, W >> k), Math.max(2, H >> k));
    FB = { W, H, db, s, a: n(2), a2: n(2), b: n(4), b2: n(4) };
    FB.all = [s, FB.a, FB.a2, FB.b, FB.b2];
  }
  const use = (p, o) => {
    gl.useProgram(p.p);
    for (const k in o) {
      const v = o[k], l = p.u[k];
      if (!l) continue;
      if (typeof v === "number") gl.uniform1f(l, v);
      else if (v.length === 2) gl.uniform2f(l, ...v);
      else if (v.length === 3) gl.uniform3f(l, ...v);
      else if (v.length === 4) gl.uniform4f(l, ...v);
      else gl.uniformMatrix3fv(l, false, v);
    }
  };
  const full = () => {
    for (let i = 1; i < 5; i++) gl.disableVertexAttribArray(i);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tex = (p, n, i, t) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.uniform1i(p.u[n], i);
  };
  function dots(ks, col, n) {
    ks.forEach((b, i) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, gl.SHORT, true, 8, 0);
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, col);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.UNSIGNED_BYTE, true, 0, 0);
    gl.drawArrays(gl.POINTS, 0, n);
  }
  function puffs() {
    const n = 64, r = rng(5), d = new Uint8Array(n * n * n), L = 8, g = Float32Array.from({ length: L * L * L }, r), at = (x, y, z) => g[(x & 7) + (y & 7) * 8 + (z & 7) * 64];
    for (let z = 0, o = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, o++) {
      const X = x / 8, Y = y / 8, Z = z / 8, i = X | 0, j = Y | 0, k = Z | 0;
      let a = X - i, b = Y - j, c = Z - k;
      a = a * a * (3 - 2 * a);
      b = b * b * (3 - 2 * b);
      c = c * c * (3 - 2 * c);
      const m = (p, q2, t) => p + (q2 - p) * t;
      d[o] = 255 * m(m(m(at(i, j, k), at(i + 1, j, k), a), m(at(i, j + 1, k), at(i + 1, j + 1, k), a), b), m(m(at(i, j, k + 1), at(i + 1, j, k + 1), a), m(at(i, j + 1, k + 1), at(i + 1, j + 1, k + 1), a), b), c);
    }
    noise = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_3D, noise);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, n, n, n, 0, gl.RED, gl.UNSIGNED_BYTE, d);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, k, gl.REPEAT);
    if (id !== "nova") return;
    NOVA();
  }
  function NOVA() {
    P.nova = prog(QV, NF);
    P.heart = prog(QV, SF);
    P.photo = prog(QV, HF);
    const im = new Image();
    im.onload = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      photo = { t, asp: im.width / im.height };
      dirty = true;
    };
    im.src = "pic/casa.jpg";
  }
  const SHOW_BL = { percy: 0.32, fall: 0.3, dino: 0.4, rings: 0.22, moon: 0.5, birth: 0.5, holes: 0.15, web: 0.32 }, art = {};
  function shelf(src) {
    if (art[src] !== void 0) return art[src];
    art[src] = null;
    const im = new Image();
    im.onload = () => {
      if (lost || !gl) return;
      let s = im;
      const mx = Math.min(TIER ? 2048 : 4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
      if (im.width > mx) {
        s = document.createElement("canvas");
        s.width = mx;
        s.height = Math.round(im.height * mx / im.width);
        s.getContext("2d").drawImage(im, 0, 0, s.width, s.height);
      }
      const t = gl.createTexture(), strip = src.startsWith("rings_z"), mip = strip || src.startsWith("jez") && src !== "jezh.webp";
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, strip ? gl.CLAMP_TO_EDGE : gl.REPEAT], [gl.TEXTURE_WRAP_T, src === "jez4.webp" ? gl.REPEAT : gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      art[src] = { t };
      dirty = true;
      push();
    };
    im.onerror = () => {
      delete art[src];
    };
    im.src = "img/" + src;
    return null;
  }
  function show(base) {
    var _a;
    const v = Shows.values(id, T, { yaw, pitch, G, R: base.R, EY: base.EY, D: base.D, D0: base.D, near: base.near }), F = Shows.FRAG[id], { f, mid, R, D, px, EY, tgt } = base;
    const rocks = (side) => {
      if (!G) return;
      if (!P.dust) P.dust = prog(Shows.DUST, Shows.DOTF);
      const x = Math.min(1, T) * (G.K - 1.001), i = Math.floor(x), at = (k) => G.b[Math.max(0, Math.min(G.K - 1, k))], few = small ? 1.9 : 1;
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      use(P.dust, { f, mid, R, D, EY, tgt, px, side, u: x - i, sc: G.SC, sz: id === "web" ? 0.42 : 0.11 * (small ? 1.25 : 1), gain: id === "web" ? few * (0.12 + 0.75 * ss(0, 0.5, T)) : few * 0.5 * ss(Shows.HIT - 4e-3, Shows.HIT + 0.012, T), grow: ss(0.02, 0.72, T), web: id === "web" ? 1 : 0, hot: id === "moon" ? 1.15 - 1.05 * ss(0.24, 0.62, T) : 0 });
      if (id === "web" || T > Shows.HIT - 0.01) dots([at(i - 1), at(i), at(i + 1), at(i + 2)], G.c, G.N);
      push();
    };
    if (id === "moon") rocks(-1);
    if (id === "web") rocks(0);
    if (F) {
      if (!noise) puffs();
      const p = P[_a = "s_" + id] || (P[_a] = prog(QV, F)), all = Object.entries(Shows.PICS[id] || {}).map(([k, src]) => [k, shelf(src)]);
      if (all.some((a) => !a[1])) {
        $("wwait").hidden = false;
        $("wwait").textContent = "Getting the picture…";
        return;
      }
      if (id === "percy") {
        Craft.setup(gl, prog);
        if (!Craft.ready(() => {
          dirty = true;
        })) {
          $("wwait").hidden = false;
          $("wwait").textContent = "Getting the rover ready…";
          return;
        }
      }
      if (ready) $("wwait").hidden = true;
      const ship = id === "percy";
      if (ship) {
        gl.enableVertexAttribArray(0);
        Craft.before(gc.width, gc.height, T, hdr, TIER);
      }
      use(p, { f, mid, R, D, EY, T, tm: still ? 3 : performance.now() / 1e3 % 1e3, lite: TIER || small ? 1 : 0 });
      for (const k in v) {
        const l = p.u[k] || p.u[k + "[0]"], x = v[k];
        if (!l) continue;
        typeof x === "number" ? gl.uniform1f(l, x) : x.length === 3 ? gl.uniform3fv(l, x) : x.length === 9 ? gl.uniformMatrix3fv(l, false, x) : gl.uniform4fv(l, x);
      }
      if (p.u["pc[0]"]) gl.uniform3fv(p.u["pc[0]"], Shows.PLC);
      all.forEach(([k, a], i) => tex(p, k, i + 1, a.t));
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_3D, noise);
      gl.uniform1i(p.u.N, 0);
      if (ship) {
        gl.activeTexture(gl.TEXTURE9);
        gl.bindTexture(gl.TEXTURE_2D, Craft.shadowMap());
        gl.uniform1i(p.u.sh, 9);
        gl.activeTexture(gl.TEXTURE0);
      }
      if (id === "moon" || id === "birth") {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      } else gl.disable(gl.BLEND);
      full();
      push();
      if (ship) {
        Craft.solids(base, T);
        push();
        Craft.after(FB.s.b, gc.width, gc.height);
        const o = P.s_over || (P.s_over = prog(QV, Shows.OVER));
        if (v.burn > 2e-3 || v.jets > 0.01) {
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          use(o, { f, mid, R, D, EY, T, tm: still ? 3 : performance.now() / 1e3 % 1e3, lite: TIER || small ? 1 : 0, ...v });
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_3D, noise);
          gl.uniform1i(o.u.N, 0);
          full();
          push();
        }
      }
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
    }
    if (id === "moon") rocks(1);
  }
  const ss = (a, b, x) => {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  function draw() {
    if (lost || !gl) return;
    if (!P.dots) start();
    frames();
    const W = gc.width, H = gc.height, cam = film(), ya = yaw + cam.y, pi_ = Math.max(-1.5, Math.min(1.5, pitch + cam.p)), cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi_), sp = Math.sin(pi_), R = [cy, sy * sp, -sy * -cp * -1, 0, cp, sp, 0, 0, 0];
    R[2] = -sy * cp;
    R[6] = sy;
    R[7] = -cy * sp;
    R[8] = cy * cp;
    const open = h - foot, F = Math.min(w * (w < h ? 1.35 : 1), open * 1.15), f = [2 * F / w, 2 * F / h], mid = [2 * sl[0] / w, foot / h - 2 * sl[1] / h];
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.s.b);
    gl.viewport(0, 0, W, H);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.clearColor(6e-4, 8e-4, 22e-4, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const px = F * dpr * q * 1, base = { D: 30, px, f, mid, R, u: 0, sc: 1, side: 0, heat: id === "torn" ? 1 : -1, img: 0, young: 1, sz: 1, gain: 1, kind: 2, co: [0, 0] };
    let ex = 1, bl = 1;
    let D = cam.D / zoom;
    const V = cam.c, off3 = [0, 1, 2].map((j) => R[j] * V[0] + R[j + 3] * V[1] + R[j + 6] * V[2]);
    base.near = tgtNow === "rock";
    base.EY = [off3[0], off3[1], off3[2] + D];
    base.tgt = V;
    if (!Shows.EV[id]) {
      D = base.EY[2];
      base.co = [off3[0], off3[1]];
    }
    base.D = D;
    if (DEEP[id]) {
      if (PIC.on) deepDraw(W, H, mid);
      ex = 1;
      bl = 0.1;
    } else {
      use(P.dots, base);
      dots([bgs.p, bgs.p, bgs.p, bgs.p], bgs.c, bgs.n);
    }
    if (Shows.EV[id]) {
      show(base);
      bl = SHOW_BL[id];
    } else if (id === "nova") {
      if (!noise) puffs();
      if (!P.nova) NOVA();
      const k = photo ? ss(0.7, 0.8, T) : 0, DD = D, kh = ss(0.89, 0.955, U);
      if (k < 1) {
        gl.blendFunc(gl.ONE, gl.ONE);
        use(P.nova, { f, mid, R, D: DD, EY: base.EY, cut: ss(0.03, 0.1, T) * (1 - ss(0.15, 0.19, T)), T, tm: performance.now() / 1e3 % 1e3 });
        if (still) gl.uniform1f(P.nova.u.tm, 3);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_3D, noise);
        gl.uniform1i(P.nova.u.N, 0);
        full();
      }
      if (k > 0) {
        gl.blendColor(0, 0, 0, 1 - k);
        gl.blendFunc(gl.ONE, gl.CONSTANT_ALPHA);
        use(P.photo, { f, mid, s: [4 * photo.asp, 4], k, z: DD * 0.92 });
        tex(P.photo, "i", 0, photo.t);
        full();
      }
      if (kh > 0) {
        gl.blendColor(0, 0, 0, 1 - kh);
        gl.blendFunc(gl.ONE, gl.CONSTANT_ALPHA);
        use(P.heart, { f, mid, k: kh, tm: still ? 2 : performance.now() / 1e3 % 1e3 });
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_3D, noise);
        gl.uniform1i(P.heart.u.N, 0);
        full();
      }
      bl = 0.5 * (1 - k) + 0.35 * kh;
      ex = 1;
    } else if (G) {
      const x = Math.min(1, T) * (G.K - 1.001), i = Math.floor(x), at = (k) => G.b[Math.max(0, Math.min(G.K - 1, k))], fr = [at(i - 1), at(i), at(i + 1), at(i + 2)], o = { u: x - i, sc: G.SC };
      if (id === "crash") {
        const burst = Math.exp(-(((T - 0.17) / 0.035) ** 2)) * 0.5 + Math.exp(-(((T - 0.56) / 0.09) ** 2)) * 1.4;
        use(P.dots, { ...base, ...o, kind: 0, sz: 3.1, young: (1 + burst) * (1 - 0.82 * ss(0.62, 1, T)), gain: small ? 0.5 : 0.27 });
        dots(fr, G.c, G.N);
        ex = 1.15 * Math.min(1, 0.16 + 0.84 * (cam.D / zoom) / 48);
        bl = 0.8;
      } else {
        const heat = ss(G.at - 0.02, G.at + 0.12, T), g = small ? 0.3 : 0.16, set = (m) => {
          use(P.dots, { ...base, ...o, kind: 1, sz: 0.42, heat, gain: g * (1 + 1.6 * ss(0.35, 0.75, T)), ...m });
          dots(fr, G.c, G.N);
        };
        set({ side: 1 });
        set({ side: 1, img: 1 });
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        use(P.disc, { f, mid: [mid[0] - base.co[0] * f[0] / D, mid[1] - base.co[1] * f[1] / D], D: Math.max(D, 0.5), glow: heat * ss(0.35, 0.7, T) });
        full();
        gl.blendFunc(gl.ONE, gl.ONE);
        set({ side: -1 });
        ex = Math.min(1, 0.2 + 0.8 * (cam.D / zoom) / 19);
        bl = 0.3 + 0.35 * heat;
      }
    }
    push();
    gl.disable(gl.BLEND);
    const pass = (a, b, sx, sy2) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.b);
      gl.viewport(0, 0, b.W, b.H);
      use(P.blur, { s: [sx, sy2] });
      tex(P.blur, "i", 0, a.t);
      full();
    };
    pass(FB.s, FB.a2, 1.3 / FB.a.W, 0);
    pass(FB.a2, FB.a, 0, 1.3 / FB.a.H);
    pass(FB.a, FB.b2, 1.5 / FB.b.W, 0);
    pass(FB.b2, FB.b, 0, 1.5 / FB.b.H);
    pass(FB.b, FB.b2, 2.6 / FB.b.W, 0);
    pass(FB.b2, FB.b, 0, 2.6 / FB.b.H);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, W, H);
    use(P.mix, { ex, bl });
    tex(P.mix, "i", 0, FB.s.t);
    tex(P.mix, "b1", 1, FB.a.t);
    tex(P.mix, "b2", 2, FB.b.t);
    full();
  }
  function words() {
    let n = 0;
    E.says.forEach((s, i) => {
      if (U >= s[0] - 1e-6) n = i;
    });
    if (n !== said) {
      said = n;
      $("wname").textContent = E.says[n][1] + ".";
      $("wsub").textContent = " " + E.says[n][2] + ".";
    }
    $("wgo").textContent = E.go || (DEEP[id] ? "See the photo" : "See a real one");
    $("wplay").textContent = playing ? "Pause" : U >= 1 ? "Play again" : "Play";
    $("wtime").value = U;
    $("wtime").setAttribute("aria-valuetext", E.says[n][1]);
  }
  function free() {
    deepStop();
    if (G) {
      for (const b of [...G.b, G.c]) gl.deleteBuffer(b);
      G = null;
    }
  }
  function put(d) {
    free();
    G = { ...d, b: d.KEY.map(buf), c: buf(d.col) };
    dirty = true;
  }
  async function go(k) {
    gl || (gl = gc.getContext("webgl2", { antialias: false, alpha: false, powerPreference: TIER ? "default" : "high-performance" }));
    top_ = 9;
    if (!EV[k]) k = "crash";
    const me = ++run;
    id = k;
    E = EV[k];
    T = U = 0;
    said = -1;
    [yaw, pitch] = E.look;
    zoom = 1;
    sl = [0, 0];
    playing = false;
    free();
    came = performance.now();
    for (const b of $("wchips").children) b.ariaPressed = b.dataset.id === k;
    words();
    size();
    if (!gl) {
      $("wwait").hidden = false;
      $("wwait").textContent = "This device can’t draw this one.";
      return;
    }
    if (!P.dots) start();
    if (SIM[k]) {
      if (!DATA[k]) {
        ready = false;
        $("wwait").hidden = false;
        const it = SIM[k](small || TIER > 0);
        let s;
        while (!(s = it.next()).done) {
          $("wwait").textContent = "Working out the gravity… " + Math.round(s.value * 100) + "%";
          await new Promise((r) => setTimeout(r));
          if (me !== run) return;
        }
        DATA[k] = s.value;
        for (const o in DATA) if (o !== k) delete DATA[o];
      }
      put(DATA[k]);
    }
    if (DEEP[k]) {
      DS = DEEP[k];
      ready = false;
      $("wwait").hidden = false;
      $("wwait").textContent = "Getting the picture…";
      try {
        const d = await deep();
        if (me !== run) return;
        deepStart(d);
      } catch (e) {
        if (me === run) $("wwait").textContent = "The picture didn’t load. Tap its name to try again.";
        return;
      }
    }
    $("wwait").hidden = true;
    ready = true;
    playing = !still;
    box.style.animation = "none";
    box.offsetWidth;
    box.style.animation = "";
    words();
    dirty = true;
  }
  const hands = /* @__PURE__ */ new Map();
  let gap = 0, idle = 0, gone_ = null;
  const shove = (x, y) => {
    sl = [Math.max(-w * 0.6, Math.min(w * 0.6, sl[0] + x)), Math.max(-h * 0.6, Math.min(h * 0.6, sl[1] + y))];
    idle = performance.now();
    dirty = true;
  };
  function frame(now) {
    if (!on) return;
    const dt = Math.min(60, now - last);
    if (now - last > 45 && now - last < 400) slow++;
    else slow = Math.max(0, slow - 0.5);
    last = now;
    if (!TIER && slow > 14 && q > 0.45) {
      q *= 0.8;
      slow = 0;
      size();
    }
    if (playing) {
      U = Math.min(1, U + dt / 1e3 / E.secs * speed());
      if (U >= 1) playing = false;
      words();
      dirty = true;
    }
    if (!DEEP[id] && id !== "rings" && !hands.size && !still && now - idle > 1500 && !playing && id !== "nova") {
      yaw += dt * (id === "holes" ? 16e-6 : 35e-6);
      dirty = true;
    }
    if ((id === "nova" && (T < 0.24 || U > 0.88) || id === "moon" && T < 0.8 || id === "percy" && T > 0.15 && T < 0.97 || id === "dino" || id === "fall") && !still) dirty = true;
    document.body.classList.toggle("calm", playing && now - Watch.touched() > 5e3 && now - came > 6e3);
    if (dirty) {
      dirty = false;
      if (!probe(now)) draw();
    }
    requestAnimationFrame(frame);
  }
  function probe(now) {
    if (!TIER || !ready || lost || now - probed < 700) return false;
    probed = now;
    const t = performance.now();
    draw();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one);
    const ms = performance.now() - t;
    skyNote("watch " + id + " " + Math.round(ms) + "ms at " + q.toFixed(2));
    quick = ms < 14 ? quick + 1 : 0;
    if (ms > 32 && q > 0.31) top_ = Math.max(0.3, q * 0.75);
    const to = ms > 32 ? Math.max(0.3, q * 0.75) : quick > 1 ? Math.min(1, top_, q * 1.25) : q;
    if (Math.abs(to - q) > 0.02) {
      q = to;
      quick = 0;
      size();
      draw();
    }
    return true;
  }
  function size() {
    const r = box.getBoundingClientRect();
    if (!r.width) return;
    w = r.width;
    h = r.height;
    dpr = Math.min(TIER > 1 ? 1 : small ? 1.6 : 1.5, devicePixelRatio || 1);
    gc.width = Math.round(w * dpr * q);
    gc.height = Math.round(h * dpr * q);
    foot = $("watchbar").offsetHeight + 10;
    dirty = true;
  }
  const nearer = (k) => {
    zoom = Math.max(0.55, Math.min(2.6, zoom * k));
    dirty = true;
  }, turn = (a, b) => {
    yaw += a;
    pitch = Math.max(-1.45, Math.min(1.45, pitch + b));
    if (DEEP[id]) {
      const k = (0.12 + 0.2 * Math.min(1, T * 3)) * (DS.side || 1);
      yaw = Math.max(-k, Math.min(k, yaw));
      pitch = Math.max(-k * 0.7, Math.min(k * 0.7, pitch));
    }
    idle = performance.now();
    dirty = true;
  };
  gc.onpointerdown = (e) => {
    gc.setPointerCapture(e.pointerId);
    hands.set(e.pointerId, [e.clientX, e.clientY]);
    if (hands.size === 2) {
      const [a, b] = [...hands.values()];
      gap = Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
  };
  gc.onpointermove = (e) => {
    const p = hands.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1];
    hands.set(e.pointerId, [e.clientX, e.clientY]);
    if (hands.size === 2) {
      const [a, b] = [...hands.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (gap) {
        nearer(g / gap);
        if (gone_) shove(m[0] - gone_[0], m[1] - gone_[1]);
      }
      gap = g;
      gone_ = m;
    } else if (e.shiftKey || e.buttons & 2) shove(dx, dy);
    else turn(dx * 6e-3, dy * 6e-3);
  };
  gc.oncontextmenu = (e) => e.preventDefault();
  gc.onpointerup = gc.onpointercancel = (e) => {
    hands.delete(e.pointerId);
    gap = 0;
    gone_ = null;
  };
  gc.addEventListener("wheel", (e) => {
    e.preventDefault();
    nearer(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * 3e-3));
  }, { passive: false });
  addEventListener("keydown", (e) => {
    if (!on || e.target.closest("input,select,dialog")) return;
    const k = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key];
    if (k) {
      e.preventDefault();
      turn(...k);
    } else if (e.key === "+" || e.key === "=") nearer(1.15);
    else if (e.key === "-") nearer(1 / 1.15);
  });
  $("wtime").oninput = (e) => {
    U = +e.target.value;
    playing = false;
    words();
    dirty = true;
  };
  $("wplay").onclick = () => {
    if (!ready) return;
    if (U >= 1) U = 0;
    playing = !playing;
    words();
  };
  $("wgo").onclick = () => Watch.visit(E.of, E.land);
  $("wchips").replaceChildren(Object.assign(document.createElement("button"), { textContent: "See all", className: "go", onclick: () => Watch.all() }), ...Object.entries(EV).map(([k, s]) => {
    const b = document.createElement("button");
    b.textContent = s.chip;
    b.dataset.id = k;
    b.onclick = () => go(k);
    return b;
  }));
  new ResizeObserver(size).observe(box);
  return { EV, all() {
  }, visit() {
  }, touched: () => 0, set speed(x) {
    speed = x;
  }, show(k) {
    box.hidden = $("watchbar").hidden = false;
    if (!on) {
      on = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
    go(k || id);
  }, hide() {
    if (!on) return;
    on = playing = false;
    run++;
    free();
    for (const o in DATA) delete DATA[o];
    box.hidden = $("watchbar").hidden = true;
  }, get s() {
    return { id, T: U, story: T, playing, ready, yaw, pitch, zoom, q, n: G == null ? void 0 : G.N };
  }, set(t, y, p, z) {
    U = t;
    playing = false;
    if (y !== void 0) {
      yaw = y;
      pitch = p;
    }
    if (z) zoom = z;
    words();
    dirty = true;
  } };
})();
