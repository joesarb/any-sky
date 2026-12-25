const Land = (() => {
  const $ = (id2) => document.getElementById(id2), still = matchMedia("(prefers-reduced-motion: reduce)").matches, RAD = Math.PI / 180;
  const SITES = {
    a11: { chip: "Apollo 11, the first Moon landing", of: "moon", at: [0.67, 23.47], n: "The Moon", x: "Apollo 11, July 1969. Neil Armstrong took these pictures on the first Moon walk.", face: 0.13, look: -5, span: 175, top: 35.26, bot: -32.66, w: 7817, h: 3034, mid: 5274, marks: [[0.101, 0.455, "Eagle, the lander that brought them"], [0.037, 0.73, "Neil Armstrong’s shadow"], [0.43, 0.715, "A camera for close-ups of the dust"], [0.83, 0.545, "A crater about 100 feet wide"]], sky: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]] },
    a14: { chip: "Apollo 14, on the Moon", of: "moon", at: [-3.65, -17.47], n: "The Moon", x: "Apollo 14, February 1971. The third time people landed here.", face: 0.33, look: 0, span: 360, top: 36.6, bot: -20.88, w: 14392, h: 2298, mid: 7196, marks: [[0.342, 0.29, "Antares, their lander"], [0.285, 0.68, "Flag"], [0.066, 0.85, "Shadow of the astronaut taking the pictures"], [0.61, 0.36, "The Sun"]], sky: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]] },
    a17: { chip: "Apollo 17, on the Moon", of: "moon", at: [20.19, 30.77], n: "The Moon", x: "Apollo 17, December 1972. The last people to walk here so far.", face: 0.72, look: -2, span: 360, top: 36.48, bot: -16.09, w: 15376, h: 2245, mid: 7688, marks: [[0.6, 0.64, "Moon buggy"], [0.773, 0.55, "Harrison Schmitt, astronaut"], [0.207, 0.3, "The Sun"]], sky: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]] },
    rock: { chip: "The giant Moon boulder", of: "moon", at: [20.29, 30.77], n: "Split Rock, the Moon", x: "This boulder rolled down a mountain and broke apart. Apollo 17, December 1972.", face: 0.54, look: -6, span: 266, top: 32.46, bot: -26.58, w: 11182, h: 2482, mid: 6144, marks: [[0.479, 0.8, "Harrison Schmitt, astronaut"], [0.683, 0.71, "Moon buggy"]], sky: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]] },
    airey: { chip: "Airey Hill, Mars", of: "mars", at: [18.44, 77.45], n: "Airey Hill, Mars", x: "You are standing on the Perseverance rover, November 2023.", face: 0.4, look: -9, span: 360, top: 13.61, bot: -87.41, w: 28672, h: 8045, mid: 8192, marks: [[0.647, 0.145, "Perseverance rover"], [0.268, 0.49, "Rover tracks"], [0.925, 0.35, "Robot arm"]], sky: [[155, 119, 86], [152, 117, 85], [148, 115, 84], [144, 113, 83], [141, 112, 83], [139, 110, 82], [137, 109, 81], [136, 108, 81], [136, 108, 80], [138, 109, 80], [140, 110, 80], [143, 112, 80], [146, 114, 81], [150, 116, 81], [154, 118, 81], [157, 119, 82], [160, 121, 83], [162, 122, 84], [164, 122, 85], [164, 123, 86], [164, 123, 86], [163, 122, 87], [161, 121, 87], [159, 120, 87], [129, 100, 71]] },
    sajama: { chip: "Curiosity, Mars", of: "mars", at: [-4.59, 137.44], n: "Mount Sharp, Mars", x: "The Curiosity rover, partway up a mountain taller than any in the lower 48 states.", face: 0.3, look: -7, span: 360, top: 26.81, bot: -44, w: 28672, h: 5639, mid: 8192, marks: [[0.231, 0.56, "Curiosity rover"], [0.03, 0.32, "Far rim of the crater"]], sky: [[242, 240, 236], [247, 244, 240], [249, 246, 242], [248, 246, 242], [245, 244, 240], [239, 239, 235], [231, 231, 229], [220, 221, 220], [209, 211, 211], [199, 202, 203], [191, 196, 197], [186, 191, 193], [182, 188, 191], [178, 186, 189], [175, 184, 187], [173, 181, 185], [171, 179, 183], [170, 179, 182], [173, 182, 185], [180, 188, 190], [192, 197, 199], [206, 209, 209], [220, 221, 220], [233, 232, 229], [178, 180, 180]] },
    first: { chip: "Perseverance landing, Mars", of: "mars", at: [18.44, 77.45], n: "Jezero Crater, Mars", x: "What Perseverance saw three days after it landed. A lake filled this crater billions of years ago.", face: 0.47, look: -9, span: 360, top: 33.01, bot: -83.5, w: 28672, h: 9279, mid: 8192, marks: [[0.512, 0.322, "Perseverance rover"], [0.356, 0.25, "Crater rim, miles away"], [0.8, 0.45, "Robot arm"]], sky: [[164, 134, 96], [164, 137, 100], [170, 146, 109], [181, 160, 121], [195, 177, 136], [209, 195, 151], [222, 211, 165], [233, 223, 176], [240, 232, 183], [243, 235, 185], [243, 234, 185], [240, 230, 181], [236, 224, 175], [231, 217, 168], [225, 209, 161], [220, 201, 153], [213, 192, 145], [207, 184, 137], [201, 175, 129], [195, 167, 122], [189, 159, 115], [182, 151, 108], [175, 143, 102], [168, 137, 97], [177, 160, 122]] },
    spirit: { chip: "Spirit, Mars", of: "mars", at: [-14.6, 175.53], n: "Gusev Crater, Mars", x: "The Spirit rover parked on this hill for the whole winter of 2006.", face: 0.33, look: -9, span: 360, top: 18.39, bot: -87.47, w: 11174, h: 3286, mid: 8192, marks: [[0.836, 0.53, "Spirit’s solar panels"], [0.296, 0.37, "Trench dug by its stuck wheel"]], sky: [[197, 158, 120], [193, 155, 118], [188, 151, 114], [181, 145, 110], [173, 138, 105], [165, 131, 99], [156, 123, 94], [148, 116, 88], [140, 110, 83], [134, 104, 79], [129, 100, 76], [127, 99, 75], [128, 99, 75], [131, 102, 77], [136, 106, 81], [143, 112, 85], [151, 119, 91], [160, 127, 96], [168, 134, 102], [177, 141, 107], [184, 148, 112], [191, 153, 116], [195, 157, 119], [197, 159, 120], [139, 111, 84]] }
  };
  const box = $("landv"), gc = $("lgl"), cv = $("lov"), c = cv.getContext("2d");
  let gl;
  let w = 1, h = 1, dpr = 1, foot = 100, on = false, id = null, S = null, yaw = 0, pitch = 0, f = 800, to = null, turning = false, way = 1, last = 0, dirty = true, came = 0, speed = () => 1, P, mesh, lost = false;
  const tex = {};
  const NX = 28, NY = 14;
  function start() {
    gl || (gl = gc.getContext("webgl", { antialias: false, alpha: false }));
    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    };
    P = gl.createProgram();
    gl.attachShader(P, sh(gl.VERTEX_SHADER, "attribute vec2 p;uniform vec4 b;uniform vec4 r;uniform vec3 v;varying vec2 t;void main(){t=p;float a=mix(b.x,b.y,p.x),e=mix(b.z,b.w,p.y);vec3 d=vec3(cos(e)*sin(a),sin(e),cos(e)*cos(a));float y=d.y*r.x-d.z*r.y,z=d.y*r.y+d.z*r.x;gl_Position=vec4(d.x*v.x,y*v.y+v.z*z,0.,z);}"));
    gl.attachShader(P, sh(gl.FRAGMENT_SHADER, "precision mediump float;varying vec2 t;uniform sampler2D i;uniform float k;uniform vec2 s;void main(){gl_FragColor=vec4(texture2D(i,mix(s,1.-s,t)).rgb,k);}"));
    gl.linkProgram(P);
    P.u = Object.fromEntries(["b", "r", "v", "k", "s"].map((n) => [n, gl.getUniformLocation(P, n)]));
    const v = [];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const a = [i / NX, j / NY], b = [(i + 1) / NX, j / NY], d = [i / NX, (j + 1) / NY], e = [(i + 1) / NX, (j + 1) / NY];
      v.push(...a, ...b, ...d, ...d, ...b, ...e);
    }
    mesh = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }
  gc.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
  });
  gc.addEventListener("webglcontextrestored", () => {
    lost = false;
    P = null;
    for (const k in tex) delete tex[k];
    dirty = true;
  });
  function upload(src, name) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return tex[name] = { t, w: src.width, h: src.height, born: performance.now(), used: performance.now() };
  }
  let loading = 0;
  function pic(name) {
    const q = tex[name];
    if (q) {
      if (q.t) {
        q.used = performance.now();
        return q;
      }
      return null;
    }
    if (loading > 3) {
      dirty = true;
      return null;
    }
    tex[name] = {};
    loading++;
    const im = new Image();
    im.onload = () => {
      loading--;
      if (!tex[name] || lost) return;
      let src = im;
      const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      if (im.width > max) {
        src = document.createElement("canvas");
        src.width = max;
        src.height = Math.round(im.height * max / im.width);
        src.getContext("2d").drawImage(im, 0, 0, src.width, src.height);
      }
      upload(src, name);
      dirty = true;
    };
    im.onerror = () => {
      loading--;
      setTimeout(() => {
        delete tex[name];
        dirty = true;
      }, 5e3);
    };
    im.src = "land/" + name + ".webp";
    return null;
  }
  function sky() {
    var _a;
    const n = "sky_" + id;
    if ((_a = tex[n]) == null ? void 0 : _a.t) return tex[n];
    const k = document.createElement("canvas");
    k.width = 256;
    k.height = 32;
    const x = k.getContext("2d"), d = x.createImageData(256, 32), C = 24, z = S.sky[C];
    for (let i = 0; i < 256; i++) {
      const u = ((i / 255 * C - 0.5) % C + C) % C, a = Math.floor(u), q = u - a;
      for (let j = 0; j < 32; j++) {
        const v = Math.min(1, (31 - j) / 31 * 1.3), s = v * v * (3 - 2 * v), o = (j * 256 + i) * 4;
        for (let m = 0; m < 3; m++) d.data[o + m] = (S.sky[a][m] * (1 - q) + S.sky[(a + 1) % C][m] * q) * (1 - s) + z[m] * s;
        d.data[o + 3] = 255;
      }
    }
    x.putImageData(d, 0, 0);
    return upload(k, n);
  }
  const clear = () => S.w / (S.span * RAD) * 1.15, wide = () => Math.max((h - foot) / 2 / Math.tan((S.span < 360 ? 26 : 41) * RAD) * (S.span < 360 && w < h ? 0.7 : 1), w / 2 / Math.tan((S.span < 360 ? 42 : 52) * RAD));
  const up = () => (h - foot) / 2;
  function fit() {
    f = Math.max(wide(), Math.min(Math.max(wide(), clear()), f));
    const dn = Math.atan((h - (S.bot > -35 ? 0 : foot) - up()) / f), hi = Math.atan(up() / f);
    pitch = Math.max(S.bot * RAD + dn, Math.min(88 * RAD - hi, pitch));
    if (S.span < 360) {
      const m = Math.min(S.span * RAD / 2, Math.atan(w / 2 / f));
      yaw = Math.max(m, Math.min(S.span * RAD - m, yaw));
    }
  }
  function draw() {
    if (lost) return;
    if (!P) start();
    const now = performance.now(), n = S.span * RAD, cp = Math.cos(pitch), sp = Math.sin(pitch);
    gl.viewport(0, 0, gc.width, gc.height);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(P, 0, "p");
    const loc = gl.getAttribLocation(P, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform4f(P.u.r, cp, sp, 0, 0);
    gl.uniform3f(P.u.v, 2 * f / w, 2 * f / h, 1 - 2 * up() / h);
    const put = (q, a0, a1, e0, e1, k) => {
      gl.bindTexture(gl.TEXTURE_2D, q.t);
      gl.uniform2f(P.u.s, 0.5 / q.w, 0.5 / q.h);
      gl.uniform1f(P.u.k, k);
      gl.uniform4f(P.u.b, a0 - yaw, a1 - yaw, e0, e1);
      gl.drawArrays(gl.TRIANGLES, 0, NX * NY * 6);
    }, grow = (q) => {
      const k = still ? 1 : Math.min(1, (now - q.born) / 300);
      if (k < 1) dirty = true;
      return k;
    };
    const top = S.top * RAD, bot = S.bot * RAD;
    if (S.span === 360) put(sky(), 0, n, Math.PI / 2, top, 1);
    const base = pic(id);
    if (base) put(base, 0, n, top, bot, grow(base));
    $("lwait").hidden = !!base;
    if (!base) return;
    const need = f * dpr * n, half = Math.atan(Math.hypot(w, h) / 2 / f), small = Math.min(w, h) < 600;
    let left = small ? 8 : 18;
    for (const [tag, W, H, from] of [["_m", S.mid, Math.round(S.h * S.mid / S.w), 4096], ["", S.w, S.h, S.mid * 1.15]]) {
      if (need < from || W <= S.mid && !tag) continue;
      const T = 2048, see = [];
      for (let j = 0; j * T < H; j++) for (let i = 0; i * T < W; i++) {
        const a0 = i * T / W * n, a1 = Math.min(W, i * T + T) / W * n, e0 = top - j * T / H * (top - bot), e1 = top - Math.min(H, j * T + T) / H * (top - bot), da = Math.abs(((a0 + a1) / 2 - yaw + 9 * Math.PI) % (2 * Math.PI) - Math.PI), dy = Math.max(0, da - (a1 - a0) / 2), pe = Math.max(e1, Math.min(e0, pitch)), gap2 = Math.acos(Math.min(1, Math.sin(pe) * sp + Math.cos(pe) * cp * Math.cos(dy)));
        if (gap2 < half) see.push([gap2 + da * 0.1, i, j, a0, a1, e0, e1]);
      }
      see.sort((a, b) => a[0] - b[0]);
      for (const [, i, j, a0, a1, e0, e1] of see.slice(0, left)) {
        const q = pic(`${id}${tag}_${i}_${j}`);
        if (q) put(q, a0, a1, e0, e1, grow(q));
      }
      left = Math.max(4, left - see.length);
    }
    const old = Object.keys(tex).filter((k) => tex[k].t && k !== id && k !== "sky_" + id).sort((a, b) => tex[a].used - tex[b].used);
    while (old.length > (small ? 12 : 30)) {
      const k = old.shift();
      if (now - tex[k].used < 50) break;
      gl.deleteTexture(tex[k].t);
      delete tex[k];
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    c.textAlign = "center";
    c.lineJoin = "round";
    c.font = '500 14px Lexend,"Trebuchet MS",sans-serif';
    for (const [u, v, t] of S.marks) {
      const q = spot(u * n, top - v * (top - bot));
      if (!q || q[0] < 0 || q[0] > w || q[1] < 60 || q[1] > h - foot) continue;
      const m = c.measureText(t).width / 2 + 8, x = Math.max(m, Math.min(w - m, q[0]));
      c.lineWidth = 4;
      c.strokeStyle = "#070d28b0";
      c.strokeText(t, x, q[1] - 11);
      c.fillStyle = "#fff";
      c.fillText(t, x, q[1] - 11);
      c.beginPath();
      c.arc(q[0], q[1], 2.6, 0, 7);
      c.lineWidth = 2;
      c.stroke();
      c.fill();
    }
  }
  function spot(a, e) {
    const x = Math.cos(e) * Math.sin(a - yaw), y0 = Math.sin(e), z0 = Math.cos(e) * Math.cos(a - yaw), y = y0 * Math.cos(pitch) - z0 * Math.sin(pitch), z = y0 * Math.sin(pitch) + z0 * Math.cos(pitch);
    return z < 0.05 ? null : [w / 2 + x / z * f, up() - y / z * f];
  }
  function words() {
    $("lname").textContent = S.n + ".";
    $("lsub").textContent = " " + S.x;
    $("lturn").textContent = turning ? "Stop" : "Look around";
    for (const b of $("lchips").children) {
      b.ariaPressed = b.dataset.id === id;
      if (b.dataset.id === id) $("lchips").scrollTo({ left: b.offsetLeft - w * 0.3, behavior: still ? "auto" : "smooth" });
    }
  }
  function go(k) {
    var _a;
    if (!SITES[k]) k = "airey";
    for (const n in tex) if (tex[n].t && n.split("_")[0] !== k && n !== "sky_" + k) {
      gl.deleteTexture(tex[n].t);
      delete tex[n];
    }
    id = k;
    S = SITES[k];
    words();
    size();
    yaw = S.face * S.span * RAD;
    pitch = ((_a = S.look) != null ? _a : -6) * RAD;
    f = Math.max(wide(), w < h ? h * 0.62 : w * 0.62);
    to = null;
    turning = !still;
    push = 0;
    fit();
    words();
    came = performance.now();
    box.style.animation = "none";
    box.offsetWidth;
    box.style.animation = "";
    dirty = true;
  }
  let down = null, push = 0, when = 0;
  const hands = /* @__PURE__ */ new Map();
  let gap = 0;
  function frame(now) {
    if (!on) return;
    const dt = Math.min(60, now - last);
    last = now;
    if (turning && !hands.size) {
      const y = yaw;
      yaw += way * dt / 1e3 * 3.2 * RAD * speed();
      fit();
      if (S.span < 360 && Math.abs(yaw - y) < 1e-9) way = -way;
      dirty = true;
    } else if (!hands.size && Math.abs(push) > 1e-6) {
      yaw += push * dt;
      push *= Math.exp(-dt / 260);
      fit();
      dirty = true;
    }
    document.body.classList.toggle("calm", now - Land.touched() > 5e3 && now - came > 6e3);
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
    for (const k of [gc, cv]) {
      k.width = Math.round(w * dpr);
      k.height = Math.round(h * dpr);
    }
    foot = $("landbar").offsetHeight;
    if (S) fit();
    dirty = true;
  }
  const stop = () => {
    if (turning) {
      turning = false;
      words();
    }
    push = 0;
  };
  function zoom(k, x = w / 2, y = up()) {
    const a = Math.atan((x - w / 2) / f), b = Math.atan((up() - y) / f);
    f *= k;
    fit();
    yaw += a - Math.atan((x - w / 2) / f);
    pitch += b - Math.atan((up() - y) / f);
    fit();
    dirty = true;
  }
  cv.onpointerdown = (e) => {
    cv.setPointerCapture(e.pointerId);
    hands.set(e.pointerId, [e.clientX, e.clientY]);
    stop();
    if (hands.size === 2) {
      const [a, b] = [...hands.values()];
      gap = Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
  };
  cv.onpointermove = (e) => {
    const p = hands.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1];
    hands.set(e.pointerId, [e.clientX, e.clientY]);
    if (hands.size === 2) {
      const [a, b] = [...hands.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]), r = box.getBoundingClientRect();
      if (gap) zoom(g / gap, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
      gap = g;
    }
    if (hands.size > 2) return;
    const k = 1 / f / hands.size, d = -dx * k / Math.max(0.25, Math.cos(pitch)), now = performance.now();
    yaw += d;
    pitch += dy * k;
    push = push * 0.6 + d / Math.max(8, now - when) * 0.4;
    when = now;
    fit();
    dirty = true;
  };
  cv.onpointerup = cv.onpointercancel = (e) => {
    hands.delete(e.pointerId);
    gap = 0;
    if (performance.now() - when > 90 || still) push = 0;
  };
  cv.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = box.getBoundingClientRect();
    zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * 4e-3), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  addEventListener("keydown", (e) => {
    if (!on || e.target.closest("input,select,dialog")) return;
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (k) {
      e.preventDefault();
      stop();
      yaw += k[0] * 0.12 * 700 / f;
      pitch += k[1] * 0.1 * 700 / f;
      fit();
      dirty = true;
    } else if (e.key === "+" || e.key === "=") zoom(1.2);
    else if (e.key === "-") zoom(1 / 1.2);
  });
  $("lturn").onclick = () => {
    turning = !turning;
    push = 0;
    words();
  };
  $("lup").onclick = () => Land.leave(S.of);
  $("lchips").replaceChildren(Object.assign(document.createElement("button"), { textContent: "See all", className: "go", onclick: () => Land.all() }), ...Object.entries(SITES).map(([k, s]) => {
    const b = document.createElement("button");
    b.textContent = s.chip;
    b.dataset.id = k;
    b.onclick = () => go(k);
    return b;
  }));
  new ResizeObserver(size).observe(box);
  return { SITES, leave() {
  }, all() {
  }, touched: () => 0, set speed(q) {
    speed = q;
  }, show(k) {
    box.hidden = $("landbar").hidden = false;
    go(k || id);
    if (on) return;
    on = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }, hide() {
    if (!on) return;
    on = turning = false;
    box.hidden = $("landbar").hidden = true;
    for (const n in tex) {
      if (tex[n].t) gl.deleteTexture(tex[n].t);
      delete tex[n];
    }
  }, get s() {
    return !S ? { id } : { id, yaw: yaw / RAD, pitch: pitch / RAD, f, turning, clear: clear(), wide: wide(), tiles: Object.keys(tex).filter((k) => tex[k].t) };
  }, set(y, p, q) {
    stop();
    yaw = y * RAD;
    pitch = p * RAD;
    if (q) f = q;
    fit();
    dirty = true;
  } };
})();
