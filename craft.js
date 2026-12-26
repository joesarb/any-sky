const Craft = (() => {
  const ss = (a, b, x) => {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  }, mix = (a, b, k) => a + (b - a) * k;
  const curve = (L, t) => {
    let i = 0;
    while (i < L.length - 2 && t > L[i + 1][0]) i++;
    const s = (j) => j < 0 || j >= L.length - 1 ? 0 : (L[j + 1][1] - L[j][1]) / (L[j + 1][0] - L[j][0]), m = (j) => {
      const a2 = s(j - 1), b2 = s(j);
      return j === 0 ? b2 : j === L.length - 1 ? a2 : a2 * b2 <= 0 ? 0 : 2 * a2 * b2 / (a2 + b2);
    }, a = L[i], b = L[i + 1], h = b[0] - a[0], k = Math.max(0, Math.min(1, (t - a[0]) / h)), k2 = k * k, k3 = k2 * k;
    return (2 * k3 - 3 * k2 + 1) * a[1] + (k3 - 2 * k2 + k) * h * m(i) + (3 * k2 - 2 * k3) * b[1] + (k3 - k2) * h * m(i + 1);
  };
  const AT = { chute: 0.36, drop: 0.455, free: 0.56, down: 0.845, cut: 0.862 }, RK = 2.45, FEET = 1.08;
  const ALT = [[0, 9e5], [0.12, 24e4], [0.19, 12e4], [0.3, 34e3], [0.36, 12e3], [0.455, 8200], [0.52, 3600], [0.56, 2100], [0.64, 160], [0.69, 34], [0.76, 17], [AT.down, 8.6 + FEET], [1, 8.6 + FEET]].map((a) => [a[0], Math.log(a[1])]);
  const FAR = [[0, 15e5], [0.12, 1e6], [0.19, 56e4], [0.3, 7e4], [0.36, 11e3], [0.455, 1800], [0.56, 260], [0.64, 24], [0.7, 1]].map((a) => [a[0], Math.log(a[1])]);
  const TIP = [[0, 12], [0.19, 14], [0.3, 26], [0.36, 48], [0.455, 78], [0.54, 90], [1, 90]];
  const high = (t) => Math.exp(curve(ALT, Math.min(t, AT.down))), away = (t) => t > 0.7 ? 0 : -Math.exp(curve(FAR, t)) * (1 - ss(0.66, 0.7, t));
  function axis(t) {
    const g = curve(TIP, t) * Math.PI / 180 + (t > AT.chute && t < AT.free ? 0.05 * Math.sin((t - AT.chute) * 130) * Math.exp(-(t - AT.chute) * 14) : 0), c = Math.cos(g), s = Math.sin(g);
    return [s, c, 0, -c, s, 0, 0, 0, 1];
  }
  const along_ = (t, y) => {
    const m = axis(t);
    return [m[3] * y, m[4] * y, 0];
  };
  const rope = (t) => 1.55 + 7.05 * ss(0.7, 0.785, t), roverAt = (t) => [0, -rope(t), 0];
  const shieldAt = (t) => {
    const a = Math.max(0, t - AT.drop) * 100, p = along_(t, -0.02), d = 1.2 * a + 1.9 * a * a;
    return [p[0] + d * 0.16, p[1] - d, p[2] - d * 0.05];
  };
  const shellUp = (t) => {
    const a = Math.max(0, t - AT.free) * 100;
    return 3 * a + 9 * a * a;
  };
  const flyOff = (t) => {
    const a = Math.max(0, t - AT.cut) * 100;
    return [-1.1 * a * a - 0.1 * a ** 3, 0.9 * a + 1.5 * a * a, -0.9 * a * a - 0.08 * a ** 3];
  };
  const SUN = ((v) => {
    const l = Math.hypot(...v);
    return v.map((x) => x / l);
  })([-0.66, 0.62, 0.52]);
  function spot(n, t) {
    if (n === "rover") return [0, -rope(t) * ss(0.62, 0.7, t) - 0.1, 0];
    if (n === "mid") return [0, -rope(t) * 0.34, 0];
    if (n === "chute") return along_(t, 26);
    if (n === "canopy") return along_(t, 47);
    if (n === "shield") return shieldAt(t);
    return along_(t, 0.5);
  }
  function maker() {
    const P = [], N = [], C = [], I = [];
    const v = (p, n, c) => (P.push(...p), N.push(...n), C.push(...c), P.length / 3 - 1);
    const lathe = (L, n, col, o = {}) => {
      const rows = L.length, base = P.length / 3, at = o.at || [0, 0, 0], M = o.m;
      for (let i = 0; i < rows; i++) for (let j = 0; j <= n; j++) {
        const a = j / n * 6.283185, k = o.r ? o.r(i, j / n) : 1, r = L[i][0] * k, p0 = L[Math.max(0, i - 1)], p1 = L[Math.min(rows - 1, i + 1)], dr = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dr, dy) || 1;
        let p = [r * Math.cos(a), L[i][1], r * Math.sin(a)], q = [dy / l * Math.cos(a), -dr / l, dy / l * Math.sin(a)];
        if (M) {
          p = M(p);
          q = M(q);
        }
        v(p.map((x, k2) => x + at[k2]), q, col(i, j / n));
      }
      for (let i = 0; i < rows - 1; i++) for (let j = 0; j < n; j++) {
        const a = base + i * (n + 1) + j, b = a + n + 1;
        I.push(a, b, a + 1, a + 1, b, b + 1);
      }
    };
    const box = (c, s, col, ry = 0) => {
      const cs = Math.cos(ry), sn = Math.sin(ry);
      for (let f = 0; f < 6; f++) {
        const ax = f >> 1, sg = f & 1 ? 1 : -1, u = (ax + 1) % 3, w = (ax + 2) % 3, b = P.length / 3;
        for (const [a, d] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const p = [0, 0, 0], n = [0, 0, 0];
          p[ax] = sg * s[ax];
          p[u] = a * s[u];
          p[w] = d * s[w];
          n[ax] = sg;
          v([c[0] + p[0] * cs + p[2] * sn, c[1] + p[1], c[2] - p[0] * sn + p[2] * cs], [n[0] * cs + n[2] * sn, n[1], -n[0] * sn + n[2] * cs], col);
        }
        I.push(b, b + 1, b + 2, b, b + 2, b + 3);
      }
    };
    const tube = (a, b, r, col, n = 8) => {
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), y = d.map((x2) => x2 / l), h = Math.abs(y[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      let x = [y[1] * h[2] - y[2] * h[1], y[2] * h[0] - y[0] * h[2], y[0] * h[1] - y[1] * h[0]];
      const lx = Math.hypot(...x);
      x = x.map((q) => q / lx);
      const z = [y[1] * x[2] - y[2] * x[1], y[2] * x[0] - y[0] * x[2], y[0] * x[1] - y[1] * x[0]], R = Array.isArray(r) ? r : [r, r];
      lathe([[R[0], 0], [R[1], l]], n, () => col, { at: a, m: (p) => [0, 1, 2].map((k) => x[k] * p[0] + y[k] * p[1] + z[k] * p[2]) });
    };
    const ball = (c, r, col, n = 18) => lathe(Array.from({ length: 11 }, (_, i) => {
      const a = -Math.PI / 2 + i / 10 * Math.PI;
      return [Math.cos(a) * r + 1e-4, Math.sin(a) * r];
    }), n, () => col, { at: c });
    return { P, N, C, I, lathe, box, tube, ball, v };
  }
  const WHITE = [0.8, 0.78, 0.74, 0.55], GOLD = [0.75, 0.5, 0.16, 1.3], STEEL = [0.55, 0.56, 0.58, 1.35], DARK = [0.035, 0.035, 0.04, 0.7], FOIL = [0.62, 0.6, 0.56, 1.45];
  function shell() {
    const m = maker(), L = [[2.25, 0], [2.25, 0.07], [2.14, 0.2], [1.72, 0.86], [1.7, 0.9], [1.3, 1.52], [1.28, 1.55], [0.8, 1.93], [0.78, 2.02], [0.76, 2.26], [0.5, 2.3], [0.02, 2.31]], F2 = [];
    for (let i = 0; i < L.length - 1; i++) for (let k = 0; k < 4; k++) F2.push([mix(L[i][0], L[i + 1][0], k / 4), mix(L[i][1], L[i + 1][1], k / 4)]);
    F2.push(L.at(-1));
    m.lathe(F2, 96, (i, a) => {
      const seam = Math.min(...[0, 1, 2, 3, 4, 5].map((k) => Math.abs((a * 6 + k) % 6 - 0))) < 0.03 || F2[i][1] > 0.84 && F2[i][1] < 0.92 || F2[i][1] > 1.5 && F2[i][1] < 1.56, y = F2[i][1];
      const s = 1 - 0.22 * ss(0.3, 0, y);
      return seam ? [0.42, 0.38, 0.32, 0.7] : [0.8 * s, 0.74 * s, 0.64 * s, 0.7];
    });
    for (let k = 0; k < 4; k++) {
      const a = 0.5 + k * 1.5708;
      m.lathe([[0.17, 0], [0.17, 0.1], [0.12, 0.1], [0.1, 0.02], [0.01, 0.02]], 14, (i) => i > 1 ? DARK : [0.6, 0.55, 0.47, 0.7], { at: [Math.cos(a) * 1.9, 0.55, Math.sin(a) * 1.9], m: (p) => {
        const c = Math.cos(a), s = Math.sin(a), x = p[0] * 0.55 + p[1] * 0.84, y = p[1] * 0.55 - p[0] * 0.84;
        return [x * c - p[2] * s, y, x * s + p[2] * c];
      } });
    }
    return m;
  }
  function shield() {
    const m = maker(), L = [];
    for (let i = 0; i <= 26; i++) {
      const r = 2.25 * (1 - i / 26), y = r > 0.55 ? -(2.25 - r) * 0.36397 : -(1.7 * 0.36397) - 0.55 * 0.18199 * (1 - (r / 0.55) ** 2);
      L.push([Math.max(r, 4e-3), y]);
    }
    L.unshift([2.23, 0.1], [2.27, 0.04]);
    m.lathe(L.reverse().map((p) => p), 108, (i, a) => {
      const r = L[i][0], n = r > 1.55 ? 36 : r > 0.85 ? 24 : 12, g = a * n % 1, ring = Math.abs(r - 1.55) < 0.045 || Math.abs(r - 0.85) < 0.045, e = ring || g < 4 / 108 * n / 12 * 0.5;
      const t = 0.86 + 0.14 * Math.sin(Math.floor(a * n) * 12.9 + Math.floor(r * 1.3) * 7.1);
      return e ? [0.16, 0.11, 0.07, 0.9] : [0.42 * t, 0.29 * t, 0.18 * t, 0.85];
    });
    m.lathe([[2.2, 0.1], [1.9, 0.02], [1.2, -0.22], [0.4, -0.42], [0.01, -0.45]], 60, (i, a) => Math.floor(a * 12) & 1 ? [0.5, 0.48, 0.45, 1.4] : [0.36, 0.33, 0.28, 1.5]);
    for (let k = 0; k < 9; k++) {
      const a = k * 0.698;
      m.box([Math.cos(a) * 1.35, -0.08, Math.sin(a) * 1.35], [0.13, 0.07, 0.1], k & 1 ? GOLD : WHITE, -a);
    }
    return m;
  }
  function stage() {
    const m = maker();
    m.box([0, 0.34, 0], [0.62, 0.12, 0.78], WHITE);
    m.box([0, 0.1, 0], [0.8, 0.05, 0.8], STEEL);
    m.box([0.1, 0.52, 0.28], [0.3, 0.1, 0.22], GOLD);
    m.box([-0.3, 0.5, -0.35], [0.2, 0.09, 0.25], FOIL);
    m.lathe([[0.02, 0.95], [0.24, 0.93], [0.3, 0.86], [0.05, 0.62], [0.05, 0.45]], 24, () => WHITE, { at: [0.05, 0, -0.1] });
    for (const [x, z, r] of [[0.98, 0, 0.37], [-0.98, 0, 0.37], [0, 1.02, 0.34], [0, -1.02, 0.34]]) {
      m.ball([x, 0.34, z], r, GOLD);
      m.lathe([[r + 0.02, -0.03], [r + 0.02, 0.03]], 24, () => STEEL, { at: [x, 0.34, z] });
    }
    m.ball([0.55, 0.62, -0.62], 0.2, STEEL);
    m.ball([-0.55, 0.62, 0.62], 0.2, STEEL);
    for (let k = 0; k < 4; k++) {
      const a = 0.785 + k * 1.5708, c = Math.cos(a), s = Math.sin(a), e = [c * 1.95, 0.28, s * 1.95];
      m.tube([c * 0.7, 0.36, s * 0.7], [c * 1.95, 0.42, s * 1.95], 0.055, WHITE);
      m.tube([c * 0.7, 0.08, s * 0.7], [c * 1.95, 0.3, s * 1.95], 0.045, STEEL);
      m.tube([c * 0.75 - s * 0.5, 0.3, s * 0.75 + c * 0.5], e, 0.035, WHITE);
      m.tube([c * 0.75 + s * 0.5, 0.3, s * 0.75 - c * 0.5], e, 0.035, WHITE);
      m.box([e[0], 0.34, e[2]], [0.2, 0.15, 0.28], WHITE, -a);
      for (const q of [-1, 1]) {
        const b = [e[0] - s * 0.2 * q, 0.2, e[2] + c * 0.2 * q], l = [c * 0.3, -0.95, s * 0.3], p = (r) => [b[0] + l[0] * r, b[1] + l[1] * r, b[2] + l[2] * r];
        m.tube(p(0), p(0.18), 0.055, STEEL, 12);
        m.tube(p(0.18), p(0.55), [0.05, 0.15], [0.17, 0.15, 0.14, 1.45], 16);
      }
    }
    return m;
  }
  const WORDS_ = [[4, 1, 18, 5, 127, 127, 127, 127], [13, 9, 7, 8, 20, 25, 127, 127], [20, 8, 9, 14, 7, 19, 127, 127], [34, 11, 58, 14, 118, 10, 31, 23]], bit = (r, a) => {
    const g = Math.floor(a * 80) % 80;
    return WORDS_[r][Math.floor(g / 10)] >> 9 - g % 10 & 1;
  };
  function chute() {
    const m = maker(), L = [], R = [];
    const add = (r, y, k) => {
      L.push([r, y]);
      R.push(k);
    };
    for (const [a, b, k] of [[0.09, 0.22, -1], [0.22, 0.44, 0], [0.44, 0.66, 1], [0.66, 0.9, 2], [0.9, 1, -1]]) for (let i = 0; i <= 5; i++) {
      const q = mix(a, b, i / 5), an = q * 1.28;
      add(7.15 * Math.sin(an) / Math.sin(1.28), 5.3 * (Math.cos(an) - Math.cos(1.28)) + 3.2, k);
    }
    const cut = L.length;
    for (let i = 0; i <= 5; i++) add(7.2 - 0.12 * i / 5, 2.35 - 2.35 * i / 5, 3);
    const col = (R_) => (i, a) => {
      const k = R_[i], o = k < 0 ? 0 : bit(k, a + 1e-6);
      return o ? [0.8, 0.16, 0.035, 0.9] : [0.86, 0.84, 0.78, 0.9];
    }, puff = (i, a) => 1 + 0.012 * Math.cos(a * 6.283185 * 80);
    for (const [a, b] of [[0, cut], [cut, L.length]]) {
      const l = L.slice(a, b), r = R.slice(a, b);
      for (let i = 0; i < l.length - 1; i++) if (l[i][1] !== l[i + 1][1] || l[i][0] !== l[i + 1][0]) m.lathe([l[i], l[i + 1]], 320, (q, u) => col(r)(i + 1, Math.floor(u * 80 - 1e-4) / 80 + 1e-3), { r: puff });
    }
    smooth_(m);
    return m;
  }
  function smooth_(m) {
    for (let i = 0; i < m.P.length; i += 3) {
      const x = m.P[i], y = m.P[i + 1], z = m.P[i + 2], a = Math.atan2(z, x), r = Math.hypot(x, z), up = y > 2.9 ? 0.35 + 0.65 * (1 - r / 7.3) : 0, h = Math.sqrt(1 - up * up), w = 0.5 * Math.sin(a * 80);
      const nx = Math.cos(a) * h - Math.sin(a) * w, nz = Math.sin(a) * h + Math.cos(a) * w, l = Math.hypot(nx, up, nz);
      m.N[i] = nx / l;
      m.N[i + 1] = up / l;
      m.N[i + 2] = nz / l;
    }
  }
  function cords() {
    const m = maker();
    for (let k = 0; k < 80; k++) {
      const a = (k + 0.5) / 80 * 6.283185, x = 7.08 * Math.cos(a), z = 7.08 * Math.sin(a);
      m.v([x, 0, z], [0, 1, 0], [0.34, 0.3, 0.24, 0.9]);
      m.v([x * 0.03, -40, z * 0.03], [0, 1, 0], [0.34, 0.3, 0.24, 0.9]);
    }
    for (let k = 0; k < 3; k++) {
      const a = k * 2.094;
      m.v([0, -40, 0], [0, 1, 0], WHITE);
      m.v([0.6 * Math.cos(a), -43.7, 0.6 * Math.sin(a)], [0, 1, 0], WHITE);
    }
    return m;
  }
  function rocks() {
    const m = maker();
    let s = 11;
    const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 420; k++) {
      const a = r() * 6.283, d = 3.6 + 46 * r() ** 1.5, R = (0.05 + 0.32 * r() ** 5) * (1 + d * 0.018), c = [Math.cos(a) * d, 0, Math.sin(a) * d], n = R > 0.16 ? 14 : 8, w = [0.75 + r() * 0.6, 0.45 + r() * 0.4, 0.75 + r() * 0.6], ph = [r() * 9, r() * 9, r() * 9], b = m.P.length / 3, t = 0.75 + r() * 0.5, tone = r() < 0.22 ? [0.2, 0.125, 0.075] : [0.105, 0.062, 0.04], pl = Array.from({ length: 11 }, () => {
        const u = r() * 2 - 1, v = r() * 6.283, s2 = Math.sqrt(1 - u * u);
        return [s2 * Math.cos(v), u, s2 * Math.sin(v), 0.55 + r() * 0.4];
      });
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n * 2; j++) {
        const u = i / n * Math.PI, v = j / n * Math.PI, q = [Math.sin(u) * Math.cos(v), Math.cos(u), Math.sin(u) * Math.sin(v)], h = Math.min(1.25, ...pl.map(([a2, b2, c2, d2]) => {
          const e = q[0] * a2 + q[1] * b2 + q[2] * c2;
          return e > 0.05 ? d2 / e : 9;
        })) * (1 + 0.035 * Math.sin(q[0] * 11 + ph[0]) * Math.sin(q[2] * 13 + ph[1])), f = h;
        m.v(q.map((x, z) => c[z] + x * f * R * w[z]), q.map((x, z) => x / w[z]), ((g) => [tone[0] * g, tone[1] * g, tone[2] * g, 0.95])(t * (0.84 + 0.32 * r())));
      }
      const W = n * 2 + 1;
      for (let i = 0; i < n; i++) for (let j = 0; j < n * 2; j++) {
        const p = b + i * W + j;
        m.I.push(p, p + 1, p + W, p + 1, p + W + 1, p + W);
      }
    }
    for (let i = 0; i < m.P.length / 3; i++) m.N[i * 3] = m.N[i * 3 + 1] = m.N[i * 3 + 2] = 0;
    for (let i = 0; i < m.I.length; i += 3) {
      const [a, b, c] = [m.I[i], m.I[i + 1], m.I[i + 2]], g = (x, y) => [0, 1, 2].map((k) => m.P[y * 3 + k] - m.P[x * 3 + k]), u = g(a, c), w = g(a, b), q = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      for (const j of [a, b, c]) for (let k = 0; k < 3; k++) m.N[j * 3 + k] += q[k];
    }
    for (let i = 0; i < m.N.length; i += 3) {
      const l = Math.hypot(m.N[i], m.N[i + 1], m.N[i + 2]) || 1;
      for (let k = 0; k < 3; k++) m.N[i + k] /= l;
    }
    return m;
  }
  const V = `#version 300 es
precision highp float;layout(location=0)in vec3 p;layout(location=1)in vec4 n;layout(location=2)in vec4 c;layout(location=3)in vec2 uv;layout(location=4)in vec2 ao;uniform mat3 M,R;uniform vec3 o,EY;uniform float k,nasa;uniform vec2 f,mid,zr;uniform vec4 us;out vec3 w,q,nn;out vec4 vc;out vec2 vu,va;
vec3 oct(vec2 e){vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));if(v.z<0.)v.xy=(1.-abs(v.yx))*vec2(v.x<0.?-1.:1.,v.y<0.?-1.:1.);return normalize(v);}
void main(){q=nasa>.5?p*2.-1.:p;w=M*q*k+o;nn=M*(nasa>.5?oct(n.xy):n.xyz);vc=c;vu=us.xy+uv*us.zw;va=nasa>.5?ao:vec2(1);vec3 v=R*w-EY;gl_Position=vec4(v.xy*f-v.z*mid,(-v.z*(zr.x+zr.y)-2.*zr.x*zr.y)/(zr.y-zr.x),-v.z);}`;
  const F = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 w,q,nn;in vec4 vc;in vec2 vu,va;out vec4 o_;uniform vec3 sun,E,amb,gnd;uniform mat3 Lm;uniform vec3 Lo;uniform float nasa,tx,hot,shd,cloth,char_,fade;uniform sampler2D im;uniform sampler2DShadow sh;
float shade(vec3 p){vec3 l=Lm*(p-Lo)/3.4;if(max(abs(l.x),abs(l.y))>.98)return 1.;float s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3((l.xy+vec2(i,j)*.0022)*.5+.5,.5-l.z*.25-.004));return s/9.;}
void main(){vec3 v=normalize(E-w),n=normalize(nn);float fr=dot(n,v),ao=fr<0.?va.y:va.x;if(cloth>1.5)n=normalize(sun+v);else if(fr<0.)n=-n;vec3 c=vc.rgb;float ro,me;if(nasa>.5){c=pow(c,vec3(2.2));if(tx>.5)c*=pow(texture(im,vu).rgb,vec3(2.2));float pk=floor(vc.a*255.+.5);me=floor(pk/16.)/15.;ro=clamp(mod(pk,16.)/15.,.25,1.);}else{me=step(1.,vc.a);ro=clamp(vc.a-me,.2,1.);}
c*=1.-char_*.45*smoothstep(1.6,-.2,q.y)*(.7+.3*sin(atan(q.z,q.x)*23.+q.y*7.));float l=max(dot(n,sun),0.),nv=max(dot(n,v),.04),s=shd>.5?shade(w+n*.03):1.;vec3 h=normalize(sun+v);float nh=max(dot(n,h),0.),a=ro*ro+.002,d=a*a/(3.14159*pow(nh*nh*(a*a-1.)+1.,2.));vec3 F0=mix(vec3(.04),c,me);
vec3 K=vec3(2.9,2.6,2.2)*(cloth>.5?.85:1.);vec3 g=c*(1.-me)*l*K*s*mix(1.,ao,.4);if(cloth>.5)g+=c*max(-dot(n,sun),0.)*K*.42;g+=min(d*.25/max(.1,mix(l,1.,ro*.5)*mix(nv,1.,ro*.5)),10.)*F0*l*K*s;
vec3 am=mix(gnd,amb,n.y*.5+.5);g+=c*(1.-me*.75)*am*mix(1.,ao,.85);vec3 r=reflect(-v,n);vec3 en=mix(gnd,amb*1.25,smoothstep(-.12*ro-.02,.12*ro+.02,r.y));g+=en*(F0+(1.-F0)*pow(1.-nv,5.)*(1.-ro)*.7)*mix(1.,ao,.8)*(me>.5?1.:.6);
g+=vec3(5.,1.5,.28)*hot*(.4+.6*pow(max(0.,1.-length(q.xz)/2.5),.5));o_=vec4(g*fade,fade);}`;
  const SV = `#version 300 es
precision highp float;layout(location=0)in vec3 p;uniform mat3 M,Lm;uniform vec3 o,Lo;uniform float k,nasa;void main(){vec3 l=Lm*(M*(nasa>.5?p*2.-1.:p)*k+o-Lo)/3.4;gl_Position=vec4(l.xy,-l.z*.5,1.);}`, SF_ = `#version 300 es
precision highp float;void main(){}`;
  let gl, prog, S = null, rover, loading = null, ms = null, wait = () => {
  };
  const buf = (t, d) => {
    const b = gl.createBuffer();
    gl.bindBuffer(t, b);
    gl.bufferData(t, d, gl.STATIC_DRAW);
    return b;
  };
  function put(m, lines2) {
    const v = gl.createVertexArray();
    gl.bindVertexArray(v);
    const f = (i, d, n) => {
      buf(gl.ARRAY_BUFFER, new Float32Array(d));
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0);
    };
    f(0, m.P, 3);
    f(1, m.N, 3);
    f(2, m.C, 4);
    if (!lines2) buf(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(m.I));
    gl.bindVertexArray(null);
    return { v, n: lines2 ? m.P.length / 3 : m.I.length, lines: lines2, T: gl.UNSIGNED_INT };
  }
  async function fetchRover() {
    const r = await fetch("mesh/percy.bin");
    if (!r.ok) throw r.status;
    const b = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), l = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l)));
    let o = 4 + l;
    const part = (n) => {
      const v2 = new Uint8Array(b, o, n);
      o += n;
      return v2;
    }, pos = part(h.v * 8), nor = part(h.v * 4), col = part(h.v * 4), uv = part(h.v * 4), idx = part(h.n * (h.big ? 4 : 2));
    o = Math.ceil(o / 4) * 4;
    const pics = await Promise.all(h.pic.map((n) => createImageBitmap(new Blob([part(n)], { type: "image/webp" })))), v = gl.createVertexArray();
    gl.bindVertexArray(v);
    const at = (b2, i, n, t, st, of, nz = true) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, b2);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, t, nz, st, of);
    }, p = buf(gl.ARRAY_BUFFER, pos);
    at(p, 0, 3, gl.UNSIGNED_SHORT, 8, 0);
    at(p, 4, 2, gl.UNSIGNED_BYTE, 8, 6);
    at(buf(gl.ARRAY_BUFFER, nor), 1, 2, gl.SHORT, 0, 0);
    at(buf(gl.ARRAY_BUFFER, col), 2, 4, gl.UNSIGNED_BYTE, 0, 0);
    at(buf(gl.ARRAY_BUFFER, uv), 3, 2, gl.UNSIGNED_SHORT, 0, 0);
    buf(gl.ELEMENT_ARRAY_BUFFER, idx);
    gl.bindVertexArray(null);
    const tex = pics.map((m) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      m.close();
      return t;
    });
    return { ...h, vao: v, tex, T: h.big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, Z: h.big ? 4 : 2 };
  }
  const Lm = (() => {
    const z = SUN, l = Math.hypot(z[2], z[0]), x = [z[2] / l, 0, -z[0] / l], y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]];
  })();
  function setup(g, pr) {
    if (S && gl === g) return true;
    gl = g;
    prog = pr;
    S = { shell: put(shell()), shield: put(shield()), stage: put(stage()), chute: put(chute()), cords: put(cords(), true), rocks: put(rocks()), P: prog(V, F), Q: prog(SV, SF_), map: gl.createTexture(), fb: gl.createFramebuffer() };
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, S.map);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, 1024, 1024, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, S.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, S.map, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    rover = null;
    loading = null;
    ms = null;
    return true;
  }
  const lost = () => {
    S = null;
    rover = loading = ms = null;
  };
  function ready(done) {
    if (rover) return true;
    loading || (loading = fetchRover().then((r) => {
      rover = r;
      done();
    }).catch(() => setTimeout(() => {
      loading = null;
      done();
    }, 4e3)));
    return false;
  }
  const uni = (p, o) => {
    gl.useProgram(p.p);
    for (const k in o) {
      const l = p.u[k], v = o[k];
      if (!l) continue;
      typeof v === "number" ? gl.uniform1f(l, v) : v.length === 2 ? gl.uniform2fv(l, v) : v.length === 3 ? gl.uniform3fv(l, v) : v.length === 4 ? gl.uniform4fv(l, v) : gl.uniformMatrix3fv(l, false, v);
    }
  };
  const ID = [1, 0, 0, 0, 1, 0, 0, 0, 1], TURN = (() => {
    const c = Math.cos(0.6), s = Math.sin(0.6);
    return [c, 0, -s, 0, 1, 0, s, 0, c];
  })();
  function target(W, H, hdr, n) {
    if (ms && ms.W === W && ms.H === H) return ms;
    if (ms) {
      gl.deleteFramebuffer(ms.f);
      gl.deleteRenderbuffer(ms.c);
      gl.deleteRenderbuffer(ms.d);
    }
    ms = { W, H, f: gl.createFramebuffer(), c: gl.createRenderbuffer(), d: gl.createRenderbuffer() };
    const s = Math.min(n, gl.getParameter(gl.MAX_SAMPLES));
    gl.bindRenderbuffer(gl.RENDERBUFFER, ms.c);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, hdr ? gl.RGBA16F : gl.RGBA8, W, H);
    gl.bindRenderbuffer(gl.RENDERBUFFER, ms.d);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, gl.DEPTH_COMPONENT24, W, H);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, ms.c);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, ms.d);
    return ms;
  }
  function before(W, H, T, hdr, tier) {
    const on = T > AT.free - 0.01;
    if (on) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, S.fb);
      gl.viewport(0, 0, 1024, 1024);
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.clearDepth(1);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      uni(S.Q, { M: TURN, Lm, o: roverAt(T), Lo: roverAt(T), k: RK, nasa: 1 });
      gl.bindVertexArray(rover.vao);
      gl.drawElements(gl.TRIANGLES, rover.n, rover.T, 0);
      gl.bindVertexArray(null);
    }
    gl.disable(gl.DEPTH_TEST);
    const t = target(W, H, hdr, tier > 1 ? 2 : 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.f);
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  }
  function solids(b, T) {
    const { f, mid, R, EY } = b, h = high(T), air = Math.exp(-h / 14e3), day = mix(0.16, 1, air), I = [0, 1, 2].map((j) => R[j * 3] * EY[0] + R[j * 3 + 1] * EY[1] + R[j * 3 + 2] * EY[2]), amb = [0.5 * air + 0.02, 0.37 * air + 0.02, 0.23 * air + 0.03], gnd = [0.34 * mix(0.6, 1, air), 0.19 * mix(0.6, 1, air), 0.1 * mix(0.6, 1, air)];
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
    const all = { f, mid, R, EY, zr: [Math.max(0.05, b.D * 0.02), b.D * 6 + 160], sun: SUN, E: I, amb, gnd, Lm, Lo: roverAt(T), us: [0, 0, 1, 1], nasa: 0, tx: 0, hot: 0, shd: 0, cloth: 0, char_: 0, fade: 1, k: 1 };
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, S.map);
    uni(S.P, all);
    gl.uniform1i(S.P.u.sh, 1);
    gl.uniform1i(S.P.u.im, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, rover.tex[0]);
    const put_ = (s, M, o, x = {}) => {
      uni(S.P, { hot: 0, shd: 0, cloth: 0, char_: 0, ...x, M, o });
      gl.bindVertexArray(s.v);
      s.lines ? gl.drawArrays(gl.LINES, 0, s.n) : gl.drawElements(gl.TRIANGLES, s.n, s.T, 0);
    };
    const A = axis(T), burn = ss(0.17, 0.23, T) * (1 - ss(0.29, 0.345, T)), up = shellUp(T), burnt = ss(0.2, 0.3, T);
    if (T < AT.free + 0.1) {
      const o = T > AT.free ? [up * 0.22, up, -up * 0.1] : [0, 0, 0];
      put_(S.shell, A, o, { char_: burnt });
      if (T > AT.chute) {
        const g = ss(AT.chute, AT.chute + 0.018, T), g2 = 1 + 0.05 * Math.sin(T * 900) * (1 - ss(AT.chute, AT.chute + 0.06, T)), w = mix(0.05, 1, g) * g2, y1 = mix(0.12, 1, ss(AT.chute - 2e-3, AT.chute + 0.012, T)), m = [A[0] * w, A[1] * w, 0, A[3] * y1, A[4] * y1, 0, 0, 0, w], p = along_(T, 2.2 + 43.8 * y1), q = [p[0] + o[0], p[1] + o[1], o[2]];
        put_(S.chute, m, q, { cloth: 1 });
        put_(S.cords, m, q, { cloth: 2 });
      }
    }
    if (T < AT.drop + 0.09) {
      const a = Math.max(0, T - AT.drop) * 100, c = Math.cos(a * 0.06), s = Math.sin(a * 0.06), M = [A[0], A[1] * c, A[1] * s, A[3], A[4] * c, A[4] * s, 0, -s, c];
      put_(S.shield, M, shieldAt(T), { hot: burn, char_: burnt });
    }
    if (T > AT.drop && T < 0.95) {
      const o = T > AT.cut ? flyOff(T) : [0, 0, 0], l = T > AT.cut ? Math.min(0.6, (T - AT.cut) * 12) : 0, c = Math.cos(l), s = Math.sin(l), M = T > AT.cut ? [c, s, 0, -s, c, 0, 0, 0, 1] : A;
      put_(S.stage, M, [o[0] + A[3] * 0.1, o[1] + 0.1, o[2]]);
      if (T > 0.69 && T < AT.cut + 0.012) lines(T, o);
    }
    if (T > AT.drop) {
      const M = T > 0.55 ? TURN : mul(A, TURN), y = rope(T);
      uni(S.P, { hot: 0, shd: T > AT.free ? 1 : 0, cloth: 0, char_: 0, nasa: 1, k: RK, M, o: [A[3] * -y, A[4] * -y, 0] });
      gl.bindVertexArray(rover.vao);
      for (const q of rover.parts) {
        const t = q.tex !== void 0;
        if (t) gl.bindTexture(gl.TEXTURE_2D, rover.tex[q.tex]);
        uni(S.P, { tx: t ? 1 : 0, us: q.uv || [0, 0, 1, 1] });
        gl.drawElements(gl.TRIANGLES, q.n, rover.T, q.i * rover.Z);
      }
      uni(S.P, { nasa: 0, tx: 0, k: 1 });
    }
    if (h < 400) put_(S.rocks, ID, [0, -h, 0], { shd: 1 });
    gl.bindVertexArray(null);
    gl.disable(gl.DEPTH_TEST);
  }
  const mul = (a, b) => {
    const o = [];
    for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(a[r] * b[c * 3] + a[r + 3] * b[c * 3 + 1] + a[r + 6] * b[c * 3 + 2]);
    return o;
  };
  let cord = null;
  function lines(T, o) {
    const m = maker(), y = -rope(T) + 0.75, cut = T > AT.cut ? Math.min(1, (T - AT.cut) * 120) : 0;
    for (const [x, z] of [[0.55, 0.5], [-0.55, 0.5], [0, -0.6]]) {
      const e = [x + o[0] * 0.3, mix(y, y + 5.5, cut), z + o[2] * 0.3];
      m.tube([x * 0.35 + o[0], o[1] + 0.05, z * 0.35 + o[2]], e, 0.017, [0.75, 0.7, 0.6, 0.8], 5);
    }
    for (let i = 0; i < 24 && !cut; i++) {
      const k = i / 24, k2 = (i + 1) / 24, q = (u) => [0.12 * Math.sin(u * 40) * Math.min(1, u * 5), y * u + 0.02, 0.12 * Math.cos(u * 40) * Math.min(1, u * 5)];
      m.tube(q(k), q(k2), 0.014, [0.6, 0.45, 0.2, 0.7], 4);
    }
    if (cord) {
      gl.deleteVertexArray(cord.v);
    }
    cord = put(m);
    uni(S.P, { M: ID, o: [0, 0, 0] });
    gl.bindVertexArray(cord.v);
    gl.drawElements(gl.TRIANGLES, cord.n, cord.T, 0);
  }
  function after(to, W, H) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms.f);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to);
    gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to);
  }
  const shadowMap = () => S.map;
  return { AT, SUN, Lm, high, away, axis, spot, rope, roverAt, flyOff, shellUp, setup, ready, before, solids, after, lost, shadowMap, ss };
})();
