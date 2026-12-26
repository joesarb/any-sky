(async () => {
  var _a, _b, _c, _d;
  const $ = (id) => document.getElementById(id), cv = $("gl"), ov = $("over"), c = ov.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get: (k) => {
    try {
      return localStorage.getItem("sky-" + k);
    } catch {
      return null;
    }
  }, set: (k, v) => {
    try {
      localStorage.setItem("sky-" + k, v);
    } catch {
    }
  } };
  const smooth = (a, b, x) => {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  const fine = (n) => Math.round(n).toLocaleString("en-US");
  function big(n) {
    for (const [v, w2] of [[1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]]) if (n >= v) return (n / v >= 100 ? fine(n / v) : +(n / v).toPrecision(2)) + " " + w2;
    return n >= 1e3 ? fine(+n.toPrecision(2)) : n >= 10 ? fine(n) : String(+n.toPrecision(2));
  }
  const MILE = LY_KM / 1.609344;
  const far = (ly) => ly * MILE < 0.8 ? big(ly * MILE * 5280) + " feet" : ly < 0.1 ? big(ly * MILE) + " miles" : big(ly) + " light-years";
  function span(y) {
    const s = y * 31557600;
    for (const [v, w2] of [[31557600, "year"], [2629800, "month"], [86400, "day"], [3600, "hour"], [60, "minute"]]) if (s >= v * 0.995) {
      const t = big(s / v);
      return t + " " + w2 + (t === "1" ? "" : "s");
    }
    return big(s) + " seconds";
  }
  const yearName = (y) => {
    y = Math.round(y);
    return y > 0 ? y > 9999 ? "AD " + fine(y) : "Year " + y : fine(1 - y) + " BC";
  };
  let S, F, LAND;
  try {
    [S, F, LAND] = await Promise.all(["stars", "figures", "land"].map(async (n) => {
      const r = await fetch(n + ".json");
      if (!r.ok) throw r.status;
      return r.json();
    }));
  } catch {
    $("wait").textContent = "The star catalog did not load. Reload the page to try again.";
    return;
  }
  const FLAT = LAND.map((L) => {
    const q = L.slice();
    for (let i = 2; i < q.length; i += 2) q[i] += 360 * Math.round((q[i - 2] - q[i]) / 360);
    const n = q.length, turn = q[n - 2] - q[0];
    if (Math.abs(turn) > 180) q.push(q[n - 2], -90, q[0], -90);
    return q;
  });
  const FIG = Object.fromEntries(F.map((f) => [f.id, Object.assign(f, { ids: [...new Set(f.l.flat())] })]));
  S.find((s) => s[8] === "Rigil Kentaurus")[8] = "Alpha Centauri";
  const N = S.length, NOW = /* @__PURE__ */ new Date(), nowYear = NOW.getFullYear();
  const mag = (s, d) => s[6] + 5 * Math.log10(d / 32.6156);
  let mode = "fly", years = 0, az = 0, alt = 30, fov = 85, chosen = "Ori", star = null, under = false, lock = true, dirty = true;
  const CITY = [["Albuquerque", 35.08, -106.65], ["Anchorage", 61.22, -149.9], ["Atlanta", 33.75, -84.39], ["Austin", 30.27, -97.74], ["Baltimore", 39.29, -76.61], ["Birmingham", 33.52, -86.8], ["Boise", 43.61, -116.2], ["Boston", 42.36, -71.06], ["Buffalo", 42.89, -78.88], ["Charlotte", 35.23, -80.84], ["Chicago", 41.85, -87.65], ["Cincinnati", 39.13, -84.51], ["Cleveland", 41.5, -81.7], ["Columbus", 39.96, -83], ["Dallas", 32.78, -96.81], ["Denver", 39.74, -104.98], ["Des Moines", 41.6, -93.61], ["Detroit", 42.33, -83.05], ["El Paso", 31.76, -106.49], ["Fargo", 46.88, -96.79], ["Fort Worth", 32.73, -97.32], ["Honolulu", 21.31, -157.86], ["Houston", 29.76, -95.36], ["Indianapolis", 39.77, -86.16], ["Jacksonville", 30.33, -81.66], ["Kansas City", 39.1, -94.58], ["Las Vegas", 36.17, -115.14], ["Little Rock", 34.75, -92.29], ["Los Angeles", 34.05, -118.24], ["Louisville", 38.25, -85.76], ["Memphis", 35.15, -90.05], ["Miami", 25.77, -80.19], ["Milwaukee", 43.04, -87.91], ["Minneapolis", 44.98, -93.26], ["Nashville", 36.17, -86.78], ["New Orleans", 29.95, -90.08], ["New York", 40.71, -74.01], ["Oklahoma City", 35.47, -97.52], ["Omaha", 41.26, -95.94], ["Orlando", 28.54, -81.38], ["Philadelphia", 39.95, -75.16], ["Phoenix", 33.45, -112.07], ["Pittsburgh", 40.44, -80], ["Portland", 45.52, -122.68], ["Raleigh", 35.77, -78.64], ["Sacramento", 38.58, -121.49], ["Salt Lake City", 40.76, -111.89], ["San Antonio", 29.42, -98.49], ["San Diego", 32.72, -117.16], ["San Francisco", 37.77, -122.42], ["Seattle", 47.61, -122.33], ["St. Louis", 38.63, -90.2], ["Tampa", 27.95, -82.46], ["Tulsa", 36.15, -95.99], ["Washington", 38.9, -77.04]];
  const ZONE = { "America/Chicago": "Chicago", "America/New_York": "New York", "America/Detroit": "Detroit", "America/Indianapolis": "Indianapolis", "America/Indiana/Indianapolis": "Indianapolis", "America/Louisville": "Louisville", "America/Kentucky/Louisville": "Louisville", "America/Denver": "Denver", "America/Boise": "Boise", "America/Phoenix": "Phoenix", "America/Los_Angeles": "Los Angeles", "America/Anchorage": "Anchorage", "Pacific/Honolulu": "Honolulu" };
  let lat = 40, lon = -NOW.getTimezoneOffset() / 4, hour = 21, date = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()), city = "";
  let off = [0, 0], D = 4e-9, yaw = 0, pitch = 0.2, home = true, focus = [0, 0, 0], glide = null, trip = null, side = null, place = null, hop = null, tour = null, gk = 1, handled = 0, cz = null, roll = 0;
  let w = 1, h = 1, dpr = 1, M = null, sc = 1, hor, jd, Fo = [0, 0, 0], wantD = null;
  const gl = cv.getContext("webgl", { antialias: false, alpha: false });
  cv.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    document.hidden ? document.addEventListener("visibilitychange", () => skyLost(true), { once: true }) : skyLost();
  });
  if (gl.isContextLost() || !gl.createShader(gl.VERTEX_SHADER)) return skyDead();
  const TIER = self.SKY_TIER || 0;
  let gd = 1;
  const SPECK = `vec3 specks(vec3 d){vec3 c=vec3(0.);for(int k=0;k<3;k++){float s=k==0?38.:k==1?75.:130.;vec3 g=d*s,i=floor(g);float r=h3(i+float(k)*31.);if(r>.84){vec3 o=vec3(h3(i+1.7),h3(i+5.1),h3(i+9.3))*.6+.2;float e=length(g-i-o);c+=mix(vec3(1.,.8,.6),vec3(.7,.82,1.),h3(i+3.3))*smoothstep(k==0?.06:k==1?.09:.13,.0,e)*(r-.84)*6.;}}return c;}`;
  const NOISE = `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.1)*.27+n3(p*4.3)*.15+n3(p*8.7)*.08;}`;
  const PROJ = `uniform vec2 size,off;uniform float sc,sky;
vec4 place(vec3 v){float k=sky>.5?2./(1.+v.z):1./v.z;return vec4((v.xy*k*sc+off)/size*2.,0.,1.);}`;
  const push = () => {
    if (TIER) gl.flush();
  };
  const prog = (vs, fs) => {
    skyNote("program " + fs.length);
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const o = gl.createShader(t);
      if (!o) {
        skyLost();
        throw Error("graphics lost");
      }
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      gl.attachShader(p, o);
    }
    gl.linkProgram(p);
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const a = gl.getActiveUniform(p, i).name;
      u[a] = gl.getUniformLocation(p, a);
    }
    return { p, u, a: (n) => gl.getAttribLocation(p, n) };
  };
  const DOT = `precision mediump float;varying vec4 col;varying float core;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(core,core*.55,r)+.42*pow(max(0.,1.-r),2.6);gl_FragColor=vec4(mix(col.rgb,vec3(1.),smoothstep(core*.7,0.,r)*.55),1.)*min(1.,a)*col.a;}`;
  const pStar = prog(`precision highp float;attribute vec3 p,v,c;attribute vec2 e;uniform mat3 R;uniform float t,D,dpr,boost,fade,dim,hideR;uniform vec3 fo;varying vec4 col;varying float core;${PROJ}
void main(){vec3 q=p+v*t;float d;vec3 a;if(sky>.5){d=length(q);a=R*q/d;}else{a=R*(q/D-fo)+vec3(0.,0.,1.);d=length(a)*D;}
float m=e.x+5.*log(max(d,1e-4)/32.6156)/2.302585-boost;float hide=(sky>.5?step(a.z,-.8):step(a.z,.001)+step(.5,e.y)+step(d,hideR));
float s=clamp(7.6*pow(10.,-.115*m),1.2,18.)*(sky>.5?1.:dim);float al=clamp(1.18-.115*m,.06,1.)*fade;
gl_Position=hide>.5?vec4(9.,9.,9.,1.):place(a);gl_PointSize=s*2.6*dpr;core=.38;col=vec4(c,al);}`, DOT);
  const pCloud = prog(`precision highp float;attribute vec3 p,c;attribute float s;uniform mat3 R;uniform float k,dpr,fade;uniform vec3 fo;varying vec4 col;varying float core;${PROJ}
void main(){vec3 a=R*(p*k-fo)+vec3(0.,0.,1.);gl_Position=a.z<.02?vec4(9.,9.,9.,1.):place(a);gl_PointSize=clamp(s*dpr/max(a.z,.3),1.,60.*dpr);core=.5;col=vec4(c,fade*clamp(a.z*4.,0.,1.));}`, DOT);
  const pBack = prog(`attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}`, `precision highp float;varying vec2 q;uniform mat3 Rt,G;uniform vec2 size,off;uniform float sc,sky,pass,ground,milky,extra;uniform vec3 up,north;${NOISE}${SPECK}
void main(){vec2 s=(q*size*.5-off)/sc;vec3 v;if(sky>.5){float r=dot(s,s)*.25;v=vec3(s,1.-r)/(1.+r);}else v=normalize(vec3(s,1.));
float al=asin(clamp(dot(v,up),-1.,1.));vec3 ea=cross(north,up);float azi=atan(dot(v,ea),dot(v,north));vec3 rim=vec3(cos(azi),sin(azi),0.);
float hill=.035+.05*n3(rim*2.4+3.)+.016*n3(rim*13.)+.016*n3(rim*70.)*n3(rim*9.+7.);
if(pass>.5){float g=smoothstep(hill+.003,hill-.003,al);vec3 c=mix(vec3(.018,.032,.085),vec3(.035,.06,.13),smoothstep(-.25,hill,al));gl_FragColor=vec4(c,1.)*g*ground;return;}
vec3 g=G*(Rt*v);float b=asin(clamp(g.z,-1.,1.)),l=atan(g.y,g.x);float cl=cos(l)*.5+.5;
float n=fb(g*5.+vec3(41.3,17.7,29.1));float wd=mix(.11,.26,cl*cl*cl);float band=exp(-pow(abs(b+.02)/wd,1.6))*(.32+.9*cl*cl)*(.45+1.1*n);
float dust=smoothstep(.46,.68,fb(g*vec3(7.,6.2,16.)+vec3(23.4,61.8,37.2)))*exp(-pow(abs(b)/.085,2.));band*=1.-.75*dust;
vec3 c=sky>.5?mix(vec3(.105,.17,.40),vec3(.022,.042,.145),smoothstep(-.05,.95,al))+vec3(.10,.09,.15)*exp(-max(al,0.)*7.):vec3(.018,.03,.10);
c+=mix(vec3(.42,.48,.80),vec3(.95,.74,.66),cl*cl*.8)*band*.43*milky;if(extra>.01)c+=specks(normalize(Rt*v))*extra;c+=(h3(vec3(gl_FragCoord.xy,1.))-.5)/160.;gl_FragColor=vec4(c,1.);}`);
  const buf = (a) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    return b;
  };
  const tint = (b) => {
    const t = Math.max(-0.3, Math.min(1.9, b)), K = [[-0.3, 0.62, 0.73, 1], [0, 0.8, 0.86, 1], [0.4, 1, 0.98, 0.95], [0.8, 1, 0.9, 0.7], [1.3, 1, 0.77, 0.52], [1.9, 1, 0.62, 0.4]];
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) {
      const f = (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]);
      return [1, 2, 3].map((j) => K[i - 1][j] * (1 - f) + K[i][j] * f);
    }
    return [1, 0.62, 0.4];
  };
  const sbuf = buf(new Float32Array(S.flatMap((s) => [s[0], s[1], s[2], s[3], s[4], s[5], ...tint(s[7]), s[6], s[9] & 2 ? 1 : 0])));
  const quad = buf(new Float32Array([-1, -1, 3, -1, -1, 3]));
  const quad4 = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const GX = raDec(266.405, -28.936), GZ = raDec(192.859, 27.128), GAL = [GX, cross(GZ, GX), GZ], fromGal = (v) => app(flip(GAL), v);
  let sd = 7;
  const rnd = () => {
    sd = sd * 16807 % 2147483647;
    return sd / 2147483647;
  }, gau = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.2832 * rnd());
  const milk = [], CORE = 26700;
  for (let i = 0; i < 52e3; i++) {
    let x, y, z, col, s = 1.1 + rnd() * 1.3;
    const u = rnd();
    if (u < 0.2) {
      const r = 5200 * Math.pow(rnd(), 0.8);
      const a = 6.2832 * rnd();
      x = r * Math.cos(a) * 1.5;
      y = r * Math.sin(a) * 0.75;
      const q = Math.cos(0.47), k = Math.sin(0.47);
      [x, y] = [x * q - y * k, x * k + y * q];
      z = gau() * 1500 * Math.exp(-r / 5e3);
      col = [1, 0.82, 0.62];
    } else {
      const r = Math.min(56e3, 5e3 - 13500 * Math.log(1 - rnd() * 0.975)), arm = Math.floor(rnd() * 4) * 1.5708, loose = rnd() < 0.3;
      const a = loose ? 6.2832 * rnd() : arm + Math.log(r / 5e3) / 0.22 + gau() * (0.13 + 700 / r);
      x = r * Math.cos(a) + gau() * 500;
      y = r * Math.sin(a) + gau() * 500;
      z = gau() * 420;
      const pink = !loose && rnd() < 0.035;
      col = pink ? [1, 0.45, 0.6] : loose ? [0.8, 0.78, 0.9] : [0.6, 0.73, 1];
      if (pink) s = 3;
    }
    milk.push(...fromGal([x + CORE, y, z]).map((v) => v / 1e3), ...col.map((v) => v * (0.35 + 0.4 * rnd())), s);
  }
  const web = [], NODE = Array.from({ length: 330 }, () => {
    const r = 46.5 * Math.cbrt(rnd()), a = 6.2832 * rnd(), q = 2 * rnd() - 1, e = Math.sqrt(1 - q * q);
    return [r * e * Math.cos(a), r * e * Math.sin(a), r * q];
  });
  NODE[0] = [0, 0, 0];
  NODE.forEach((n, i) => {
    NODE.map((m, j) => [len(add(m, n, -1)), j]).sort((a, b) => a[0] - b[0]).slice(1, 5).forEach(([d, j]) => {
      if (j < i && rnd() < 0.5) return;
      const m = NODE[j];
      for (let k = 0; k < 16 + d * 9; k++) {
        const f = Math.pow(rnd(), 1.4) * 0.5, g = rnd() < 0.5 ? f : 1 - f, wob = 0.18 + 0.5 * Math.sin(g * 3.14);
        const p = add(add(mul(n, 1 - g), m, g), [gau(), gau(), gau()], wob * 0.55);
        if (len(p) < 46.5) web.push(...p, ...(rnd() < 0.4 ? [1, 0.72, 0.6] : [0.66, 0.62, 1]).map((v) => v * (0.35 + 0.5 * rnd())), 1.2 + rnd() * 1.4);
      }
    });
  });
  const near = [];
  const VIR = mul(raDec(187.7, 12.39), 54);
  for (let i = 0; i < 5200; i++) {
    const f = Math.pow(rnd(), 1.5), r = 8 + 70 * Math.abs(gau());
    let p = rnd() < 0.3 ? add(VIR, [gau(), gau(), gau()], 6) : add(mul(VIR, f * 1.5), [gau(), gau(), gau()], r);
    near.push(...p, ...(rnd() < 0.4 ? [1, 0.8, 0.66] : [0.72, 0.74, 1]).map((v) => v * (0.3 + 0.5 * rnd())), 1.3 + rnd() * 1.6);
  }
  const CLOUD = [{ b: buf(new Float32Array(milk)), n: milk.length / 7, u: 1e3, f: (d) => 0.8 * smooth(3e3, 3e4, d) * (1 - smooth(4e6, 3e7, d)) }, { b: buf(new Float32Array(near)), n: near.length / 7, u: 1e6, f: (d) => 0.9 * smooth(3e6, 3e7, d) * (1 - smooth(6e8, 5e9, d)) }, { b: buf(new Float32Array(web)), n: web.length / 7, u: 1e9, f: (d) => 0.95 * smooth(5e8, 8e9, d) }];
  const GALAXY = [["Large Magellanic Cloud", 80.89, -69.76, 0.163, 32, "#cfd3ff"], ["Small Magellanic Cloud", 13.19, -72.83, 0.2, 19, "#cfd3ff"], ["Andromeda", 10.68, 41.27, 2.5, 152, "#ffdcc2"], ["Triangulum", 23.46, 30.66, 2.73, 60, "#cddcff"], ["Bode’s Galaxy", 148.89, 69.07, 11.8, 90, "#ffe3c7"], ["Centaurus A", 201.37, -43.02, 12, 97, "#ffd2b8"], ["Sculptor Galaxy", 11.89, -25.29, 11.4, 90, "#ffdcc2"], ["Whirlpool", 202.47, 47.2, 28, 77, "#cddcff"], ["Pinwheel", 210.8, 54.35, 21, 170, "#cddcff"], ["Sombrero", 190, -11.62, 30, 60, "#ffe3c7"], ["Virgo Cluster", 187.7, 12.39, 54, 7e3, "#ffc9a8"], ["Fornax Cluster", 54.6, -35.45, 62, 4e3, "#ffc9a8"], ["Perseus Cluster", 49.95, 41.51, 240, 11e3, "#ffc9a8"], ["Coma Cluster", 194.95, 27.98, 320, 2e4, "#ffc9a8"]].map((g) => ({ name: g[0], p: mul(raDec(g[1], g[2]), g[3] * 1e6), r: g[4] * 500, col: g[5] }));
  const at_ = () => place || (cz == null ? void 0 : cz.p) || null;
  const DMIN = 15e-10, DMAX = 16e10, toS = (d) => Math.log(d / DMIN) / Math.log(DMAX / DMIN), toD = (s) => DMIN * Math.pow(DMAX / DMIN, s);
  const skyYear = () => date.getFullYear() + years, inRange = () => skyYear() >= 1800 && skyYear() < 2050;
  function clock() {
    const n = /* @__PURE__ */ new Date();
    date = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    jd = Date.now() / 864e5 + 24405875e-1;
    hor = horizon(sidereal(jd) + lon, lat);
    if ((place || cz) && mode === "fly") jd = 24611365e-1 + ((14.5 - lon / 15) / 24 % 1 + 1) % 1;
  }
  const basis = (d, fixed2) => {
    const k = fixed2 != null ? fixed2 : place || cz ? gk : smooth(-2, 1, Math.log10(d)), E = rotX(OBL), ecl = flip(E), z = unit(add(mul(ecl[2], 1 - k), GAL[2], k)), x0 = add(mul(ecl[0], 1 - k), GAL[0], k), x = unit(add(x0, z, -dot(x0, z)));
    return [x, cross(z, x), z];
  };
  function setup() {
    clock();
    if (mode === "look") {
      if (chosen && lock) {
        const v = app(hor, app(precess(yrsJ()), centre(chosen, years)));
        az = Math.atan2(v[0], v[1]) / RAD;
        alt = Math.asin(v[2]) / RAD;
        if (alt < 38 && alt > 2) alt = Math.max(alt, 16);
      } else under = alt < (under ? -2 : -7);
      const a = az * RAD, e = alt * RAD, f = [Math.cos(e) * Math.sin(a), Math.cos(e) * Math.cos(a), Math.sin(e)], r = [Math.cos(a), -Math.sin(a), 0];
      const V = [r, cross(r, f), f];
      M = mm(V, mm(hor, precess(yrsJ())));
      hor.V = V;
      sc = Math.min(w, h * 1.25) / 2 / (2 * Math.tan(fov * RAD / 4));
    } else {
      const pt = place && !place.photo && !(hop == null ? void 0 : hop.p) ? mix(pitch, Math.min(pitch, -0.6), smooth(2e3, 5e4, D)) : pitch;
      const b = basis(D), f = add(add(mul(b[0], Math.cos(pt) * Math.cos(yaw)), b[1], Math.cos(pt) * Math.sin(yaw)), b[2], Math.sin(pt)), r = add(mul(b[0], Math.sin(yaw)), b[1], -Math.cos(yaw));
      const u0 = cross(r, f), ro2 = ((hop == null ? void 0 : hop.roll) || 0) + roll;
      M = ro2 ? [add(mul(r, Math.cos(ro2)), u0, Math.sin(ro2)), add(mul(u0, Math.cos(ro2)), r, -Math.sin(ro2)), f] : [r, u0, f];
      sc = Math.min(w, h * 1.1) / 2 / Math.tan(27 * RAD) * ((hop == null ? void 0 : hop.tele) || 1);
      Fo = focus;
    }
  }
  const yrsJ = () => skyYear() - 2e3, myr = () => yrsJ() / 1e6;
  function centre(id, y) {
    let s = [0, 0, 0];
    for (const i of FIG[id].ids) s = add(s, unit(starAt(S[i], (date.getFullYear() - 2e3 + y) / 1e6)));
    return unit(s);
  }
  const flat = (v) => {
    const k = mode === "look" ? v[2] < -0.6 ? 0 : 2 / (1 + v[2]) : v[2] < 2e-3 ? 0 : 1 / v[2];
    return k ? [w / 2 + off[0] + v[0] * k * sc, h / 2 - off[1] - v[1] * k * sc] : null;
  };
  const seen = (p) => mode === "look" ? app(M, unit(p)) : add(app(M, mul(add(p, Fo, -1), 1 / D)), [0, 0, 1]);
  const above = (v) => mode !== "look" || under || hor.V[0][2] * v[0] + hor.V[1][2] * v[1] + hor.V[2][2] * v[2] > 0.06;
  function points(p, b, stride, attrs) {
    gl.useProgram(p.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    for (const [n, size2, off2] of attrs) {
      const a = p.a(n);
      if (a < 0) continue;
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, size2, gl.FLOAT, false, stride * 4, off2 * 4);
    }
  }
  function common(p) {
    gl.uniform2f(p.u.size, w, h);
    gl.uniform2f(p.u.off, off[0], off[1]);
    gl.uniform1f(p.u.sc, sc);
    gl.uniform1f(p.u.sky, mode === "look" ? 1 : 0);
    if (p.u.dpr) gl.uniform1f(p.u.dpr, gd);
    if (p.u.R) gl.uniformMatrix3fv(p.u.R, false, flip(M).flat());
  }
  const dusk = () => {
    var _a2;
    return ((_a2 = at_()) == null ? void 0 : _a2.photo) ? mix(0.12, 1, smooth(6, 60, len(add(eye(), at_().pos, -1)) / at_().R)) : 1;
  };
  function backdrop(pass) {
    points(pBack, quad, 2, [["p", 2, 0]]);
    common(pBack);
    gl.uniform1f(pBack.u.pass, pass);
    gl.uniformMatrix3fv(pBack.u.Rt, false, M.flat());
    gl.uniformMatrix3fv(pBack.u.G, false, flip(GAL).flat());
    const V = hor.V || [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    gl.uniform3f(pBack.u.up, V[0][2], V[1][2], V[2][2]);
    gl.uniform3f(pBack.u.north, V[0][1], V[1][1], V[2][1]);
    gl.uniform1f(pBack.u.ground, under ? 0.45 : 1);
    gl.uniform1f(pBack.u.milky, mode === "look" ? 1 : 0.8 * (1 - smooth(1500, 12e3, D)) * (1 - smooth(2e4, 1e5, len(Fo))) * dusk());
    gl.uniform1f(pBack.u.extra, mode === "look" ? 0 : smooth(1500, 5e3, len(Fo)) * (1 - smooth(800, 9e3, D)) * (len(Fo) > 1e5 ? 0.45 : 1) * dusk());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let pDisk;
  function disk() {
    if (len(Fo) > 2e6) return 0;
    const f = smooth(9e3, 3e4, D) * (1 - smooth(3e6, 1e7, D));
    if (f < 4e-3) return 0;
    const t = pic("milky");
    if (!t) return 0;
    born.milky || (born.milky = still ? 1 : performance.now());
    const a = Math.min(1, (performance.now() - born.milky) / 900) * f;
    if (a < f) dirty = true;
    pDisk || (pDisk = prog(DISK.v, DISK.f));
    const u = pDisk.u, H = 57e3, o = mul(seen(mul(GX, CORE)), -D / H);
    points(pDisk, quad, 2, [["p", 2, 0]]);
    common(pDisk);
    gl.uniform3fv(u.o, o);
    gl.uniform3fv(u.X, app(M, mul(GAL[1], -1)));
    gl.uniform3fv(u.Y, app(M, GAL[0]));
    gl.uniform3fv(u.Z, app(M, GAL[2]));
    gl.uniform1f(u.fade, a);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.uniform1i(u.im, 0);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.blendFunc(gl.ONE, gl.ONE);
    return a;
  }
  function draw() {
    self.__at = "at " + ((place == null ? void 0 : place.id) || mode);
    setup();
    const A = at_();
    gl.viewport(0, 0, cv.width, cv.height);
    gl.disable(gl.BLEND);
    backdrop(0);
    push();
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const paint = mode === "fly" ? disk() : 0;
    if (mode === "fly") for (const k of CLOUD) {
      const f = k.f(D) * (k === CLOUD[0] ? 1 - 0.82 * paint : 1);
      if (f < 4e-3) continue;
      points(pCloud, k.b, 7, [["p", 3, 0], ["c", 3, 3], ["s", 1, 6]]);
      common(pCloud);
      gl.uniform1f(pCloud.u.k, k.u / D);
      gl.uniform1f(pCloud.u.fade, f);
      gl.uniform3fv(pCloud.u.fo, mul(Fo, 1 / D));
      gl.drawArrays(gl.POINTS, 0, k.n);
      push();
    }
    const fade = mode === "look" ? 1 : (1 - smooth(5e3, 4e4, D)) * (1 - smooth(1500, 6e3, len(Fo)) * (1 - smooth(800, 4e3, D)));
    if (fade > 4e-3) {
      points(pStar, sbuf, 11, [["p", 3, 0], ["v", 3, 3], ["c", 3, 6], ["e", 2, 9]]);
      common(pStar);
      gl.uniform1f(pStar.u.t, myr());
      gl.uniform1f(pStar.u.hideR, A && D < 0.1 ? D * 3 : 0);
      gl.uniform1f(pStar.u.D, D);
      gl.uniform1f(pStar.u.fade, side ? 0.5 : Math.max(fade, (A == null ? void 0 : A.photo) ? 1 - smooth(20, 500, len(eye())) : 0) * (1 - 0.72 * smooth(1300, 5e3, D) * ((A == null ? void 0 : A.photo) ? smooth(20, 500, len(eye())) : 1)));
      gl.uniform1f(pStar.u.dim, side ? 0.55 : 0.85);
      gl.uniform3fv(pStar.u.fo, mul(Fo, 1 / D));
      gl.uniform1f(pStar.u.boost, mode === "look" ? 0.55 * Math.log2(85 / fov) : mix((A == null ? void 0 : A.photo) || (hop == null ? void 0 : hop.p) ? 0.5 : 9, 3.4 * Math.log10(1 + Math.min(D, 900) / 25), (A == null ? void 0 : A.photo) || (hop == null ? void 0 : hop.p) ? smooth(3, 500, len(eye())) : 1));
      gl.drawArrays(gl.POINTS, 0, N);
      push();
    }
    if (mode === "fly") andromeda();
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (mode === "look") backdrop(1);
    else {
      PL.earth.pos = mul(planet("Earth", jd), AU_LY);
      PL.moon.pos = spot3(PL.moon);
      const near2 = D < 1e-5 && len(add(Fo, PL.earth.pos, -1)) < 1e-6 ? [PL.earth, PL.moon].sort((a, b) => seen(b.pos)[2] - seen(a.pos)[2]) : [];
      for (const p of /* @__PURE__ */ new Set([...near2, ...place ? [hop == null ? void 0 : hop.from, PL[place.of], place] : cz ? cz.near.sort((a, b) => seen(b.pos)[2] - seen(a.pos)[2]) : []])) if (p) {
        solid(p);
        push();
      }
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (mode === "fly" && ghostT > 0) {
      c.globalAlpha = ez(ghostT);
      c.drawImage(ghost, 0, 0, w, h);
      c.globalAlpha = 1;
    }
    c.lineCap = c.lineJoin = "round";
    if (mode === "fly" && (place || cz)) {
      const g = c.createLinearGradient(0, h - Math.min(h * 0.46, 320), 0, h);
      g.addColorStop(0, "#070d2800");
      g.addColorStop(0.5, "#070d2858");
      g.addColorStop(1, "#070d28a8");
      c.fillStyle = g;
      c.fillRect(0, h * 0.5, w, h * 0.5);
    }
    boxes.length = 0;
    boxes.push(...blocks);
    mode === "look" ? overLook() : overFly();
    uncut();
  }
  const PL = Object.fromEntries(PLACES.map((p) => [p.id, p])), QUADV = "attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}", ready = {};
  for (const p of PLACES) if (p.kind === "mesh") {
    p.D = (p.z || (p.rock ? 3.1 : 2.6)) * p.R;
    p.min = 1.12 * p.R;
  } else if (p.kind === "view") {
    p.D = p.z;
    p.min = 1.15 * p.R;
  } else if (p.id !== "earth" && !p.photo) {
    p.min *= p.R;
    p.D *= p.R;
  }
  function hang2(p) {
    const P = PL[p.of], z = P.pole ? raDec(...P.pole) : flip(rotX(OBL))[2], c2 = spot3(P), s0 = P.id === "sun" ? unit([0.4, 0.9, 0.1]) : unit(mul(c2, -1)), a = unit(add(s0, z, -dot(s0, z))), b = cross(z, a);
    return { c: c2, z, out: unit(add(add(mul(a, Math.cos(0.75)), b, Math.sin(0.75)), z, p.lift || 0)) };
  }
  function spot3(p) {
    if (cz && p.line) return p.line;
    if (p.P) return p.P;
    if (p.gal) return mul(GX, CORE * p.gal);
    if (p.l2) return mul(mul(planet("Earth", jd), AU_LY), 1.01 + p.l2 * 4e-4);
    if (p.geo) {
      const P = PL[p.of], R = P.R + p.geo[2] * KM;
      return add(P.id === "moon" ? spot3(P) : mul(planet("Earth", jd), AU_LY), geoUp(p), R);
    }
    if (p.of) {
      const q = hang2(p);
      return add(q.c, q.out, p.orbit / LY_KM);
    }
    return p.at ? mul(raDec(p.at[0], p.at[1]), p.at[2]) : p.star ? starAt(S.find((s) => s[8] === p.star), myr()) : p.id === "sun" ? [0, 0, 0] : p.id === "moon" ? add(mul(planet("Earth", jd), AU_LY), mul(moon(jd), AU_LY)) : mul(planet(p.as || p.n, jd), AU_LY);
  }
  function geoUp(p) {
    if (p.of === "earth") return unit(app(flip(turned()), raDec(p.geo[1], p.geo[0])));
    const m = mul(moon(jd), -1), s = unit(mul(spot3(PL.moon), -1));
    return unit(add(s, unit(m), 0.4));
  }
  function stand(p) {
    let z, x;
    if (p.geo) {
      z = geoUp(p);
      x = cross([0, 0, 1], z);
    } else if (p.of) {
      const q = hang2(p);
      x = q.out;
      z = q.z;
    } else {
      x = unit(p.pos || spot3(p));
      z = p.pole ? raDec(...p.pole) : flip(rotX(OBL))[2];
    }
    if (p.pole) x = unit(add(x, z, -dot(x, z)));
    else if (p.geo) x = unit(x);
    else z = unit(add(z, x, -dot(z, x)));
    return [x, cross(z, x), z];
  }
  const poleFrame = (p) => {
    if (!p.pole) return GAL;
    const z = raDec(...p.pole), x = unit(cross([0, 0, 1], z));
    return [x, cross(z, x), z];
  };
  const copy = prog(QUADV, "precision mediump float;varying vec2 q;uniform sampler2D im;void main(){gl_FragColor=texture2D(im,q*.5+.5);}");
  const tex = gl.createTexture(), fbo = gl.createFramebuffer();
  let tw = 0, th = 0, qual = 1;
  const landTex = gl.createTexture();
  {
    const m = document.createElement("canvas");
    m.width = 2048;
    m.height = 1024;
    const x = m.getContext("2d");
    x.fillStyle = "#000";
    x.fillRect(0, 0, 2048, 1024);
    x.fillStyle = "#fff";
    for (const L of FLAT) for (const o of [-180, 180, 540]) {
      x.beginPath();
      for (let i = 0; i < L.length; i += 2) x.lineTo((L[i] + o) / 360 * 2048, (90 - L[i + 1]) / 180 * 1024);
      x.fill();
    }
    gl.bindTexture(gl.TEXTURE_2D, landTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  const turned = () => mm(rotZ(-sidereal(jd) * RAD), precess(yrsJ()));
  gl.getExtension("OES_standard_derivatives");
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic"), pics = {};
  const tileName = /_\d+_\d+$/;
  const packs = /* @__PURE__ */ new Map();
  function packed(name) {
    var _a2;
    const [g, i, j] = name.split("_"), ph = (_a2 = PL[g]) == null ? void 0 : _a2.photo, at2 = g === "spot", n = ph || at2 ? 0 : +g.split("-")[1] || SHARP[g].at(-1), C = n === 4 ? 4 : 2, R = ph ? 2 : 8 / C, file = at2 ? `globes/spot_${i}.bin` : `${ph ? "pic" : "globes"}/${g}_${Math.floor(i / C)}_${Math.floor(j / R)}.bin`, k = at2 ? +j : i % C * R + j % R;
    let P = packs.get(file);
    if (!P) {
      const hands = Array.from({ length: 8 }, () => {
        const o = {};
        o.p = new Promise((yes, no) => {
          o.yes = yes;
          o.no = no;
        });
        o.p.catch(() => {
        });
        return o;
      });
      P = hands.map((o) => o.p);
      (async () => {
        const r = await fetch(file);
        if (!r.ok) throw r.status;
        const size2 = +r.headers.get("content-length") || 0, rd = r.body.getReader();
        let buf2 = new Uint8Array(Math.max(size2, 1 << 20)), got = 0, at3 = 32, next = 0, len2;
        for (; ; ) {
          const { done, value } = await rd.read();
          if (done) break;
          if (got + value.length > buf2.length) {
            const b = new Uint8Array((got + value.length) * 2);
            b.set(buf2.subarray(0, got));
            buf2 = b;
          }
          buf2.set(value, got);
          got += value.length;
          if (!len2 && got >= 32) len2 = new Uint32Array(buf2.slice(0, 32).buffer);
          while (len2 && next < 8 && got >= at3 + len2[next]) {
            hands[next].yes(new Blob([buf2.slice(at3, at3 + len2[next])], { type: "image/avif" }));
            at3 += len2[next++];
          }
        }
        if (next < 8) throw "short";
      })().catch((e) => {
        packs.delete(file);
        hands.forEach((o) => o.no(e));
      });
    }
    packs.delete(file);
    packs.set(file, P);
    while (packs.size > 12) packs.delete(packs.keys().next().value);
    return P[k];
  }
  function pic(name) {
    var _a2;
    if (name in pics) return pics[name];
    pics[name] = void 0;
    const sharp = tileName.test(name);
    let im = sharp ? null : new Image();
    const ready2 = () => {
      if (gl.isContextLost()) return;
      const t = gl.createTexture(), max = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), TIER > 1 && !sharp ? 1024 : Math.min(w, h) < 600 || TIER ? 2048 : 4096);
      let src = im;
      if (im.width > max) {
        src = document.createElement("canvas");
        src.width = max;
        src.height = Math.round(im.height * max / im.width);
        src.getContext("2d").drawImage(im, 0, 0, src.width, src.height);
      }
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      const two = (n) => (n & n - 1) === 0, ok = two(src.width) && two(src.height);
      if (ok) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, ok ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, ok && src.width === 2 * src.height ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso && ok) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      pics[name] = t;
      dirty = true;
      push();
      skyNote("map " + name + " " + src.width);
    };
    const again = () => setTimeout(() => {
      delete pics[name];
      dirty = true;
    }, sharp ? 2e4 : 4e3);
    if (sharp) return void packed(name).then((b) => createImageBitmap(b)).then((b) => {
      if (!(name in pics)) return b.close();
      im = b;
      ready2();
      b.close();
    }).catch(again);
    im.onload = ready2;
    im.onerror = again;
    im.src = (((_a2 = PL[name.split("_")[0]]) == null ? void 0 : _a2.photo) ? "pic/" : "img/") + name + (name.endsWith("_z") ? ".png" : ".jpg");
  }
  let pPhoto, pan = [0, 0], pushed = [0, 0];
  const born = {}, used = {}, LY = () => D / sc;
  const flySc = () => Math.min(w, h * 1.1) / 2 / Math.tan(27 * RAD);
  const clear = () => dpr > 1 ? 0.75 : 1.05;
  function reach(p) {
    const { w: W, asp, px, z = 1 } = p.photo, a = w / W, b = h / (W * asp), all = Math.min(a, b), k = flySc(), d = len(p.pos);
    const sub = p === place && (p.photo.in || []).find((q) => {
      const g = nest(p, q), x = pan[0] - g.x, y = pan[1] - g.y;
      return Math.abs(x * g.c + y * g.s) < g.w * 0.6 && Math.abs(y * g.c - x * g.s) < g.w * g.asp * 0.6;
    });
    return { lo: k * (sub ? sub.w * W / PL[sub.id].photo.px : W / px) / clear(), hi: Math.min(d, d < 12e3 ? d : k / all * 30), at: k / Math.min(px / W, Math.sqrt(all * Math.max(a, b)) * z) };
  }
  const nest = (p, q) => {
    const { w: W, asp } = p.photo, a = q.rot * RAD;
    return { x: (q.u - 0.5) * W, y: (0.5 - q.v) * W * asp, w: q.w * W, asp: PL[q.id].photo.asp, c: Math.cos(a), s: Math.sin(a) };
  };
  const into = (p, g) => Math.min(flySc() * g.w / w * (w < h ? 1.6 : 1.15), reach(p).at * 0.55);
  function dive(q, keep) {
    const p = place, g = nest(p, q);
    if (!keep) tour = null;
    tripWords();
    settle = { t: 0, ms: 3200, D: [D, into(p, g)], x: [pan[0], g.x], y: [pan[1], g.y] };
  }
  const middle = (p) => {
    const { w: W, asp, c: c2 = [0.5, 0.5] } = p.photo;
    return [(c2[0] - 0.5) * W, (0.5 - c2[1]) * W * asp];
  };
  function slide(x, y) {
    const { w: W, asp } = place.photo, u = LY(), near2 = 1 - smooth(1.6, 4, D / reach(place).at), k = (v, half, view) => {
      const e = Math.max(half - view * 0.35, half * 0.25) * near2;
      return Math.max(-e, Math.min(e, v));
    };
    pan = [k(x, W / 2, w / 2 * u), k(y, W * asp / 2, h / 2 * u)];
    focus = add(add(place.pos, M[0], pan[0]), M[1], pan[1]);
    dirty = true;
  }
  function zoomAt(d, x = w / 2 + off[0], y = h / 2 - off[1]) {
    const q = reach(place), a = x - w / 2 - off[0], b = h / 2 - off[1] - y, u = LY();
    D = Math.max(q.lo, Math.min(q.hi, d));
    slide(pan[0] + a * (u - LY()), pan[1] + b * (u - LY()));
    far_();
  }
  function photoFrame(p) {
    if (cz && p.line) return [cz.f.x, cz.f.u, mul(cz.f.f, -1)];
    const z = unit(mul(p.pos, -1)), y = unit(add(GAL[2], z, -dot(GAL[2], z)));
    return [cross(y, z), y, z];
  }
  function photo(p) {
    var _a2;
    const base = pic(p.id);
    if (!base) return false;
    const { w: W, asp, px, n } = p.photo, F3 = photoFrame(p), now = performance.now(), grow = (k, ms) => {
      born[k] || (born[k] = still ? 1 : now);
      const a = Math.min(1, (now - born[k]) / ms);
      if (a < 1) dirty = true;
      return a;
    };
    pPhoto || (pPhoto = prog(PHOTO.v, PHOTO.f));
    const u = pPhoto.u, R = mm(M, flip(F3)).map((r) => mul(r, 1 / D)), o = seen(p.pos);
    points(pPhoto, quad4, 2, [["p", 2, 0]]);
    gl.uniformMatrix3fv(u.R, false, flip(R).flat());
    gl.uniform3fv(u.o, o);
    gl.uniform2f(u.box, W, W * asp);
    gl.uniform2f(u.size, w, h);
    gl.uniform2f(u.off, off[0], off[1]);
    gl.uniform1f(u.sc, sc);
    gl.uniform1i(u.im, 0);
    gl.uniform1f(u.soft, p.id === "andromeda" || p.id === "m33" ? 1 : 1 - smooth(35, 130, pxOf(p)));
    gl.activeTexture(gl.TEXTURE0);
    const put = (t, x0, y0, x1, y1, b, f) => {
      gl.uniform4f(u.t, x0, y0, x1, y1);
      gl.uniform1f(u.b, b);
      gl.uniform1f(u.fade, f);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }, fade = grow(p.id, 700) * smooth(1.5, 14, pxOf(p)) * (cz ? (_a2 = cz.veil[p.id]) != null ? _a2 : 1 : 1);
    put(base, 0, 0, 1, 1, 0, fade);
    if (p !== at_() || hop || !n[0]) return true;
    const U = sc / D;
    let hid = false;
    const subs = (p.photo.in || []).map((q) => {
      const g = nest(p, q);
      return { q, g, px: g.w * U, dx: (g.x - pan[0]) * U, dy: (g.y - pan[1]) * U };
    }).filter((a) => a.px > 40 && Math.abs(a.dx) < w / 2 + a.px * 0.6 && Math.abs(a.dy) < h / 2 + a.px * 0.6);
    for (const a of subs) if (a.px * a.g.asp > h * 1.7 && Math.hypot(a.dx, a.dy) < a.px * 0.2) hid = true;
    const inner = () => {
      for (const { q, g, px: px2 } of subs) {
        const im2 = pic(q.id), P2 = PL[q.id].photo, m = P2.n;
        if (!im2) continue;
        const f = grow("in" + q.id, 700) * smooth(60, 200, px2) * smooth(reach(p).at * 0.85, into(p, g), D);
        if (f <= 0) continue;
        const F4 = [add(mul(F3[0], g.c), F3[1], g.s), add(mul(F3[1], g.c), F3[0], -g.s), F3[2]], pos = add(add(p.pos, F3[0], g.x), F3[1], g.y), H = g.w * g.asp;
        gl.uniformMatrix3fv(u.R, false, flip(mm(M, flip(F4)).map((r) => mul(r, 1 / D))).flat());
        gl.uniform3fv(u.o, seen(pos));
        gl.uniform2f(u.box, g.w, H);
        gl.uniform1f(u.soft, 0);
        put(im2, 0, 0, 1, 1, 0, f);
        if (px2 * dpr < 2300 * Math.min(1, 1 / g.asp)) continue;
        const vis = [], half = Math.hypot(g.w / m[0], H / m[1]) / 2 * U;
        for (let j = 0; j < m[1]; j++) for (let i = 0; i < m[0]; i++) {
          const x = ((i + 0.5) / m[0] - 0.5) * g.w, y = (0.5 - (j + 0.5) / m[1]) * H, X2 = (g.x + x * g.c - y * g.s - pan[0]) * U, Y2 = (g.y + x * g.s + y * g.c - pan[1]) * U;
          if (Math.abs(X2) < w / 2 + half * 0.8 && Math.abs(Y2) < h / 2 + half * 0.8) vis.push([Math.hypot(X2, Y2), i, j]);
        }
        const most = Math.min(w, h) < 600 ? 6 : 12;
        let late = 0;
        if (vis.length <= most * 1.4) for (const [, i, j] of vis.sort((a, b) => a[0] - b[0])) {
          const k = `${q.id}_${i}_${j}`;
          if (!pics[k] && late > 2) continue;
          const t = pic(k);
          used[k] = now;
          if (t) put(t, i / m[0], j / m[1], (i + 1) / m[0], (j + 1) / m[1], 8 / 2048, grow(k, 350) * f);
          else late++;
        }
      }
      return true;
    };
    if (hid) return inner();
    const see2 = [], X = (i) => ((i / n[0] - 0.5) * W - pan[0]) * U + w / 2 + off[0], Y = (j) => ((j / n[1] - 0.5) * W * asp + pan[1]) * U + h / 2 - off[1];
    if (W * U * dpr < 2300 * Math.min(1, 1 / asp)) return inner();
    for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) if (X(i + 1) > 0 && X(i) < w && Y(j + 1) > 0 && Y(j) < h) see2.push([Math.hypot((X(i) + X(i + 1) - w) / 2, (Y(j) + Y(j + 1) - h) / 2), i, j]);
    const cap = Math.min(w, h) < 600 ? 6 : 12;
    if (see2.length > cap) return inner();
    let wait = 0;
    for (const [, i, j] of see2.sort((a, b) => a[0] - b[0])) {
      const k = `${p.id}_${i}_${j}`;
      if (!pics[k] && wait > 2) continue;
      const t = pic(k);
      used[k] = now;
      if (t) put(t, i / n[0], j / n[1], (i + 1) / n[0], (j + 1) / n[1], 8 / 2048, grow(k, 350) * fade);
      else wait++;
    }
    const old = Object.keys(used).filter((k) => pics[k]).sort((a, b) => used[a] - used[b]);
    while (old.length > cap + 3 + (subs.length ? 6 : 0) && used[old[0]] !== now) drop(old.shift());
    return inner();
  }
  function drop(n) {
    if (pics[n]) gl.deleteTexture(pics[n]);
    delete pics[n];
    delete born[n];
    delete used[n];
  }
  const needs = (p) => [...p.photo ? [p.id] : [], ...(MAPS[p.id] || []).slice(1), ...p.of ? needs(PL[p.of]) : []];
  function tidy() {
    const next = PLACES[(PLACES.indexOf(place) + 1) % PLACES.length], hold2 = [place, next].map((p) => p.id);
    for (const n in shapes) if (!hold2.includes(n)) {
      dropShape(shapes[n]);
      delete shapes[n];
    }
    if (next.kind === "mesh") shape(next.id);
    const keep = new Set([place, next, PL.earth, ...place.ref === "sun" ? [PL.sun] : []].flatMap(needs));
    for (const n in pics) if (!keep.has(n) && pics[n]) drop(n);
    needs(next).map(pic);
  }
  const MAPS = { milky: ["", "milky"], earth: ["earthmap", "earth", "night", "relief"], moon: ["moonmap", "moon", "moonrelief"], sun: ["sunmap", "sun"], mars: ["planetmap", "mars"], jupiter: ["planetmap", "jupiter"], saturn: ["planetmap", "saturn", "rings_z"], mercury: ["planetmap", "mercury"], venus: ["planetmap", "venus"], pluto: ["planetmap", "pluto"], io: ["planetmap", "io"], enceladus: ["planetmap", "enceladus"], uranus: ["planetmap", "uranus"], neptune: ["planetmap", "neptune"], ...Object.fromEntries("europa ganymede callisto titan triton ceres".split(" ").map((n) => [n, ["planetmap", n]])) };
  function hang(k, names) {
    names.forEach((n, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, pic(n));
      if (k.u["im" + (i ? i + 1 : "")]) gl.uniform1i(k.u["im" + (i ? i + 1 : "")], i);
    });
    gl.activeTexture(gl.TEXTURE0);
  }
  const moonFrame = (p) => {
    const x = cz && p.line ? unit(add(mul(planet("Earth", jd), AU_LY), add(mul(planet("Earth", jd), AU_LY), mul(moon(jd), AU_LY)), -1)) : unit(add(PL.earth.pos, p.pos, -1)), n = flip(rotX(OBL))[2], z = unit(add(n, x, -dot(n, x)));
    return [x, cross(z, x), z];
  };
  const eye = () => add(Fo, M[2], -D), pxOf = (p) => {
    const d = len(add(p.pos, eye(), -1));
    return sc * p.R / d;
  };
  const lampNow = (p) => 0.42 * (1 - smooth(1.45, 2.3, D / p.R)), spun = (p, sun) => p.id === "earth" || p.id === "moon" ? 0 : Math.atan2(sun[1], sun[0]) + 0.9, thrifty = () => Math.min(w, h) < 600;
  function sharpen(p, k, O, ro2, sun) {
    var _a2;
    const base = p.id === "moon" || p.id === "mercury" || p.id === "earth" || p.id === "enceladus" ? 4096 : 2048, up = len(ro2) - 1;
    if (6.2832 / base / up * sc * dpr < 0.9) return;
    const ph = spun(p, sun), cc = Math.cos(ph), ss = Math.sin(ph), at2 = [];
    for (let j = 0; j <= 12; j++) for (let i = 0; i <= 16; i++) {
      const d = unit(app(O, [(i / 16 * w - w / 2 - off[0]) / sc, (h / 2 - j / 12 * h - off[1]) / sc, 1])), b = dot(ro2, d), q = b * b - dot(ro2, ro2) + 1;
      if (q <= 0 || b > 0) continue;
      const v = add(ro2, d, -b - Math.sqrt(q));
      at2.push([Math.atan2(v[1] * cc - v[0] * ss, v[0] * cc + v[1] * ss) / 6.2832 + 0.5, 0.5 - Math.asin(Math.max(-1, Math.min(1, v[2]))) / 3.14159, Math.hypot(i - 8, j - 6)]);
    }
    const cap = thrifty() ? 6 : 12, now = performance.now();
    let late = 0;
    gl.activeTexture(gl.TEXTURE0);
    for (const n of SHARP[p.id]) {
      const see2 = /* @__PURE__ */ new Map();
      for (const [u, v, d] of at2) {
        const i = Math.min(n - 1, Math.floor(u * n)), j = Math.max(0, Math.min(n / 2 - 1, Math.floor(v * n / 2))), key = `${p.id}${n !== SHARP[p.id].at(-1) ? "-" + n : ""}_${i}_${j}`;
        if (!(((_a2 = see2.get(key)) == null ? void 0 : _a2[2]) <= d)) see2.set(key, [i, j, d]);
      }
      if (see2.size > cap) break;
      for (const [key, [i, j]] of [...see2].sort((a, b) => a[1][2] - b[1][2])) {
        if (!pics[key] && late > 2) continue;
        const t = pic(key);
        used[key] = now;
        if (!t) {
          late++;
          continue;
        }
        born[key] || (born[key] = still ? 1 : now);
        const f = Math.min(1, (now - born[key]) / 450);
        if (f < 1) dirty = true;
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.uniform4f(k.u.tile, i / n, j * 2 / n, 1 / n, 2 / n);
        gl.uniform1f(k.u.hf, Math.max(0.01, f));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    }
    if (p.id === "earth") closeUps(O, ro2, sun, now);
    const old = Object.keys(used).filter((q) => pics[q]).sort((a, b) => used[a] - used[b]);
    while (old.length > cap * 1.25 && used[old[0]] !== now) drop(old.shift());
  }
  let pClose;
  const SPOTV = SPOTS.earth.map(([a, o]) => {
    a *= RAD;
    o *= RAD;
    const c2 = [Math.cos(a) * Math.cos(o), Math.cos(a) * Math.sin(o), Math.sin(a)], e = [-Math.sin(o), Math.cos(o), 0];
    return { c: c2, e, n: cross(c2, e) };
  }), HALF = [163840, 40960, 10240].map((v) => v / 6371e3);
  function closeUps(O, ro2, sun, now) {
    const up = len(ro2) - 1, here2 = mul(ro2, 1 / (up + 1));
    if (up > 0.4) return;
    const L = SPOTV.map((v, i) => [Math.acos(Math.min(1, dot(v.c, here2))), i]).filter((a) => a[0] < HALF[0] * 1.5 + up * 0.8).sort((a, b) => a[0] - b[0]).slice(0, 3).reverse();
    if (!L.length) return;
    pClose || (pClose = prog(QUADV, CLOSE));
    points(pClose, quad, 2, [["p", 2, 0]]);
    const u = pClose.u;
    gl.uniformMatrix3fv(u.O, false, flip(O).flat());
    gl.uniform3fv(u.ro, ro2);
    gl.uniform3fv(u.sun, sun);
    gl.uniform2f(u.size, w, h);
    gl.uniform2f(u.off, off[0], off[1]);
    gl.uniform1f(u.sc, sc);
    gl.uniform1i(u.im, 0);
    gl.uniform1f(u.c0, up * (2 + up));
    gl.uniform1f(u.lamp, lampNow(PL.earth) * (cz ? 0.4 : 1));
    for (let l = 0; l < 3; l++) for (const [d, i] of L) {
      if (HALF[l] * sc * dpr / up < 130 || l && d > HALF[l] * 1.5 + up * 0.8) continue;
      const key = `spot_${i}_${l}`, t = pic(key);
      used[key] = now;
      if (!t) continue;
      born[key] || (born[key] = still ? 1 : now);
      const f = Math.min(1, (now - born[key]) / 450), v = SPOTV[i];
      if (f < 1) dirty = true;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.uniform3fv(u.c, add(ro2, v.c, -1));
      gl.uniform3fv(u.e, v.e);
      gl.uniform3fv(u.n, v.n);
      gl.uniform1f(u.half_, HALF[l]);
      gl.uniform1f(u.fade, f * smooth(130, 300, HALF[l] * sc * dpr / up));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
  function floor_() {
    var _a2;
    const n = ((_a2 = SHARP[place == null ? void 0 : place.id]) == null ? void 0 : _a2.at(-1)) || ((place == null ? void 0 : place.look) && MAPS[place.id] ? { ganymede: 1, callisto: 1 }[place.id] || 2 : 0), dot1 = n ? 6.2832 / (n * 2032) * sc / clear() * 0.85 : 0;
    if ((place == null ? void 0 : place.id) !== "earth") return Math.max(place.min, place.R * (1 + dot1));
    const e = unit(app(turned(), add(eye(), place.pos, -1))), d = Math.min(...SPOTV.map((v) => len(add(e, v.c, -1))));
    return place.R * (1 + Math.max(16e-4, Math.min(dot1, (d - 6e-4) * 1.2 + Math.max(0, d - 0.02) * 4)));
  }
  const low = () => {
    if (place && !place.photo) {
      setup();
      const m = floor_();
      if (D < m) {
        D = m;
        far_();
        dirty = true;
      }
    }
  };
  function visitSpot(la, lo) {
    setup();
    const p = place, F3 = p.id === "moon" ? moonFrame(p) : p.id === "earth" ? turned() : poleFrame(p), sun = app(F3, unit(mul(p.pos, -1))), o = (lo - (MID[p.id] || 0)) * RAD + spun(p, sun), v = app(basis(1, gk), mul(app(flip(F3), [Math.cos(la * RAD) * Math.cos(o), Math.cos(la * RAD) * Math.sin(o), Math.sin(la * RAD)]), -1)), y = Math.atan2(v[1], v[0]);
    if (tour) {
      tour = null;
      tripWords();
    }
    handled = 1e15;
    glide = { t: 0, ms: still ? 1 : 3800 / Math.max(0.5, Math.min(3, speed)), yaw: [yaw, y + 6.283185 * Math.round((yaw - y) / 6.283185)], pitch: [pitch, Math.asin(Math.max(-1, Math.min(1, v[2])))], roll: roll - 6.283185 * Math.round(roll / 6.283185), D: [D, p.id === "earth" ? p.R * 1.0024 : Math.max(floor_(), p.R * 1.16)], R: p.R };
  }
  function onGround() {
    const L = SPOTS[place.id], home2 = place.id === "earth", a = 1 - (home2 ? smooth(3.4, 4.6, D / place.R) : smooth(1.75, 2.4, D / place.R));
    if (!L || hop || a <= 0.02) return;
    const F3 = place.id === "moon" ? moonFrame(place) : home2 ? turned() : poleFrame(place), sun = app(F3, unit(mul(place.pos, -1))), e = mul(app(F3, add(eye(), place.pos, -1)), 1 / place.R), ph = spun(place, sun);
    c.globalAlpha = a;
    for (const [la, lo, n, ld] of L) {
      const o = (lo - (MID[place.id] || 0)) * RAD + ph, v = [Math.cos(la * RAD) * Math.cos(o), Math.cos(la * RAD) * Math.sin(o), Math.sin(la * RAD)];
      if (dot(v, e) < 1 + Math.min(0.02, (len(e) - 1) * 0.3)) continue;
      const q = flat(seen(add(place.pos, app(flip(F3), v), place.R)));
      if (!q || q[0] < 0 || q[0] > w || q[1] < 50 || q[1] > h - 120) continue;
      if (text(n, q[0], q[1] - 10, { s: 14, c: ld ? "#ffd3da" : "#fff" })) {
        hits.push([q, { spot: [la, lo], land: ld }]);
        c.beginPath();
        c.arc(q[0], q[1], 2.6, 0, 7);
        c.fillStyle = ld ? "#ff9fb0" : "#fff";
        c.strokeStyle = "#070d28c0";
        c.lineWidth = 2;
        c.stroke();
        c.fill();
      }
    }
    c.globalAlpha = 1;
  }
  const shapes = {};
  let pMesh, pCast, shot = null, cast = null;
  async function fetchShape(id) {
    const r = await fetch("mesh/" + id + ".bin");
    if (!r.ok) throw r.status;
    const b = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), l = new DataView(b).getUint32(0, true), h2 = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l)));
    let o = 4 + l;
    const part = (n) => {
      const v = new Uint8Array(b, o, n);
      o += n;
      return v;
    };
    const pos = part(h2.v * 8), nor = part(h2.v * 4), col = part(h2.v * 4), uv = h2.pic.length ? part(h2.v * 4) : null, idx = part(h2.n * (h2.big ? 4 : 2));
    o = Math.ceil(o / 4) * 4;
    const pics2 = await Promise.all(h2.pic.map((n) => createImageBitmap(new Blob([part(n)], { type: "image/webp" }))));
    const put = (t, a) => {
      const q = gl.createBuffer();
      gl.bindBuffer(t, q);
      gl.bufferData(t, a, gl.STATIC_DRAW);
      return q;
    };
    if (h2.big) gl.getExtension("OES_element_index_uint");
    const s = { ...h2, pos: put(gl.ARRAY_BUFFER, pos), dir: put(gl.ARRAY_BUFFER, nor), col: put(gl.ARRAY_BUFFER, col), uv: uv && put(gl.ARRAY_BUFFER, uv), idx: put(gl.ELEMENT_ARRAY_BUFFER, idx) };
    s.tex = pics2.map((m) => {
      const t = gl.createTexture(), two = (n) => (n & n - 1) === 0, ok = two(m.width) && two(m.height);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m);
      if (ok) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, ok ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      for (const a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, ok ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      if (aniso && ok) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      m.close();
      return t;
    });
    return s;
  }
  function shape(id) {
    if (!(id in shapes)) {
      shapes[id] = null;
      fetchShape(id).then((s) => {
        if (id in shapes) shapes[id] = s;
        else dropShape(s);
        dirty = true;
      }).catch(() => setTimeout(() => {
        delete shapes[id];
        dirty = true;
      }, 5e3));
    }
    return shapes[id];
  }
  function dropShape(s) {
    if (!s) return;
    for (const k of ["pos", "dir", "col", "uv", "idx"]) if (s[k]) gl.deleteBuffer(s[k]);
    s.tex.forEach((t) => gl.deleteTexture(t));
  }
  function canvas_(o, W, H, soft2) {
    if (o && o.W === W && o.H === H) return o;
    if (o) {
      gl.deleteTexture(o.t);
      gl.deleteFramebuffer(o.f);
      gl.deleteRenderbuffer(o.d);
    }
    o = { W, H, t: gl.createTexture(), f: gl.createFramebuffer(), d: gl.createRenderbuffer() };
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, o.t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const a of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, a, soft2 ? gl.LINEAR : gl.NEAREST);
    for (const a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, gl.CLAMP_TO_EDGE);
    gl.bindRenderbuffer(gl.RENDERBUFFER, o.d);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, W, H);
    gl.bindFramebuffer(gl.FRAMEBUFFER, o.f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.t, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, o.d);
    return o;
  }
  const GLOW = { earth: [0.2, 0.33, 0.55], moon: [0.24, 0.23, 0.22], sun: [1.5, 0.8, 0.3], mars: [0.42, 0.22, 0.12], jupiter: [0.42, 0.33, 0.25], saturn: [0.4, 0.34, 0.22] };
  function model(p) {
    var _a2;
    const s = shape(p.id);
    if (!s) return;
    const o = seen(p.pos), k = p.R / D, d = len(o);
    if (o[2] < -k) return;
    pMesh || (pMesh = prog(MESH.v, MESH.f));
    pCast || (pCast = prog(MESH.sv, MESH.sf));
    const Q = mm(M, flip(stand(p))), Rm = flip(Q).flat(), L = unit(p.rock ? [-0.66, 0.46, -0.6] : [-0.5, 0.62, -0.68]), X = unit(cross([0, 1, 0], L)), Y = cross(L, X), P = p.of && PL[p.of], gd2 = P ? app(M, unit(add(P.pos, eye(), -1))) : [0, -1, 0];
    const at2 = (u2, n, b, size2, type, off2 = 0, stride = 0) => {
      const a = u2.a(n);
      if (a < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, size2, type, true, stride, off2);
    }, bare = () => {
      for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    }, T = s.big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, Z = s.big ? 4 : 2;
    bare();
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.depthMask(true);
    gl.clearDepth(1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, s.idx);
    cast = canvas_(cast, 1536, 1536);
    gl.bindFramebuffer(gl.FRAMEBUFFER, cast.f);
    gl.viewport(0, 0, 1536, 1536);
    gl.clearColor(1, 1, 1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pCast.p);
    at2(pCast, "p", s.pos, 3, gl.UNSIGNED_SHORT, 0, 8);
    gl.uniformMatrix3fv(pCast.u.R, false, Rm);
    gl.uniform3fv(pCast.u.L, L);
    gl.uniform3fv(pCast.u.X, X);
    gl.uniform3fv(pCast.u.Y, Y);
    gl.drawElements(gl.TRIANGLES, s.n, T, 0);
    const t1 = performance.now(), gap = t1 - (p.t1 || 0);
    p.t1 = t1;
    if (gap < 400) p.lag = ((_a2 = p.lag) != null ? _a2 : 16) * 0.85 + gap * 0.15;
    if (p.lag > 36 && (p.slow = (p.slow || 0) + 1) > 25) p.lite = true;
    const g = p.lite ? 1 : Math.min(dpr > 1.4 ? 1.5 : 2, Math.max(1, Math.sqrt(9e6 / (cv.width * cv.height))), 4096 / Math.max(cv.width, cv.height)), W = Math.round(cv.width * Math.max(1, g)), H = Math.round(cv.height * Math.max(1, g));
    shot = canvas_(shot, W, H, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, shot.f);
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    bare();
    const u = pMesh.u;
    gl.useProgram(pMesh.p);
    at2(pMesh, "p", s.pos, 3, gl.UNSIGNED_SHORT, 0, 8);
    at2(pMesh, "ao", s.pos, 2, gl.UNSIGNED_BYTE, 6, 8);
    at2(pMesh, "n", s.dir, 2, gl.SHORT);
    at2(pMesh, "c", s.col, 4, gl.UNSIGNED_BYTE);
    if (s.uv) at2(pMesh, "uv", s.uv, 2, gl.UNSIGNED_SHORT);
    const n0 = Math.max(o[2] - k * 1.05, k * 0.02), glow = P ? mul(GLOW[p.of] || [0, 0, 0], Math.min(1, 2.2 * P.R / len(add(P.pos, eye(), -1)))) : [0, 0, 0];
    gl.uniformMatrix3fv(u.R, false, Rm);
    gl.uniform3fv(u.o, o);
    gl.uniform1f(u.k, k);
    gl.uniform1f(u.sc, sc);
    gl.uniform2f(u.size, w, h);
    gl.uniform2f(u.off, off[0], off[1]);
    gl.uniform2f(u.zr, n0, o[2] + k * 1.05);
    gl.uniform3fv(u.L, L);
    gl.uniform3fv(u.X, X);
    gl.uniform3fv(u.Y, Y);
    gl.uniform3fv(u.glow, glow);
    gl.uniform3fv(u.gd, gd2);
    gl.uniform1f(u.rock, p.rock || 0);
    gl.uniform1f(u.mode, s.mode || 0);
    gl.uniform1i(u.im, 0);
    gl.uniform1i(u.sh, 1);
    gl.uniform1i(u.nm, 2);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, cast.t);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, s.mode ? s.tex[s.nor] : landTex);
    gl.activeTexture(gl.TEXTURE0);
    for (const q of s.parts) {
      const t = q.tex !== void 0;
      gl.bindTexture(gl.TEXTURE_2D, t ? s.tex[q.tex] : landTex);
      gl.uniform1f(u.tx, t ? 1 : 0);
      gl.uniform4fv(u.us, q.uv || [0, 0, 1, 1]);
      gl.drawElements(gl.TRIANGLES, q.n, T, q.i * Z);
    }
    bare();
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
    points(copy, quad, 2, [["p", 2, 0]]);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, shot.t);
    gl.uniform1i(copy.u.im, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function solid(p) {
    if (p.kind === "view") return;
    if (p.kind === "mesh") {
      if (pxOf(p) > 1.6) model(p);
      return;
    }
    if (p.photo) {
      if (pxOf(p) > 1.6) photo(p);
      return;
    }
    const map2 = MAPS[p.id], has = map2 && map2.slice(1).map(pic).every(Boolean), kind = has ? map2[0] : p.kind;
    if (!SHADERS[kind] || pxOf(p) < 1.6 || p.photo) return;
    const z = seen(p.pos)[2];
    if (z < 0 && len(add(p.pos, eye(), -1)) > p.R * 3) return;
    const k = ready[kind] || (ready[kind] = prog(QUADV, SHADERS[kind].s)), base = SHADERS[kind].q, full = base === 1, q = Math.min(1, base * qual), W = full ? cv.width : Math.max(80, Math.round(w * q)), H = full ? cv.height : Math.max(80, Math.round(h * q));
    if (!full) {
      if (W !== tw || H !== th) {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
        tw = W;
        th = H;
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, W, H);
      gl.disable(gl.BLEND);
    }
    points(k, quad, 2, [["p", 2, 0]]);
    if (has) hang(k, map2.slice(1));
    else if (p.id === "earth") {
      gl.bindTexture(gl.TEXTURE_2D, landTex);
      gl.uniform1i(k.u.im, 0);
    }
    const F0 = p.id === "earth" ? turned() : p.id === "moon" ? moonFrame(p) : poleFrame(p), line_ = cz && p.twist, F3 = line_ ? mm(F0, p.twist) : F0, O = mm(F3, flip(M)), ro2 = mul(app(F3, add(eye(), p.pos, -1)), 1 / p.R), sun = line_ ? app(F0, p.sunny) : app(F3, unit(mul(p.pos, -1))), day = p.D && p.kind !== "star" && p.kind !== "hole" ? line_ ? 1 : 1 - smooth(1.5, 3.4, len(ro2) * p.R / p.D) : 0, ball2 = place === p && p.kind !== "star" && p.kind !== "hole", cam = unit(ro2), ang = Math.acos(Math.max(-1, Math.min(1, dot(cam, sun)))), near_ = ball2 && ang > 1.05 ? turnTo(cam, sun, 1.05 / ang) : sun, low_ = [place, hop == null ? void 0 : hop.from].find((q2) => (q2 == null ? void 0 : q2.geo) && q2.of === p.id), lit = low_ ? app(F3, unit(add(stand(low_)[2], stand(low_)[1], 0.75))) : day ? turnTo(near_, app(F3, unit(add(add(mul(M[2], -1), M[1], 0.1), M[0], -0.09))), day) : near_;
    gl.uniformMatrix3fv(k.u.O, false, flip(O).flat());
    gl.uniform3fv(k.u.ro, ro2);
    if (k.u.sun) gl.uniform3fv(k.u.sun, lit);
    if (k.u.lon0) gl.uniform1f(k.u.lon0, Math.atan2(sun[1], sun[0]));
    gl.uniform2f(k.u.size, w, h);
    gl.uniform2f(k.u.off, off[0], off[1]);
    gl.uniform1f(k.u.sc, sc);
    if (k.u.px) gl.uniform1f(k.u.px, Math.max(1e-4, len(ro2) / sc / gd));
    if (k.u.time) gl.uniform1f(k.u.time, clockS % 3e3);
    if (k.u.opt) gl.uniform1f(k.u.opt, p.id === "moon" ? 2.2 : p.id === "mars" ? 2 : p.look ? p.look : MAPS[p.id] && "mercuryvenusplutoioenceladus".includes(p.id) ? 3 : p.id === "uranus" ? 4 : p.id === "neptune" ? 5 : p.id === "saturn" || p.id === "betel" || p.jet ? 1 : p.tone || 0);
    if (k.u.hf) {
      gl.uniform1f(k.u.hf, 0);
      gl.uniform1f(k.u.lamp, p === at_() && SHARP[p.id] ? lampNow(p) * (cz ? 0.4 : 1) : 0);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);
    if (has && k.u.hf && (p === at_() || (place == null ? void 0 : place.geo) && place.of === p.id) && !hop && SHARP[p.id]) sharpen(p, k, O, ro2, sun);
    if (!full) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, cv.width, cv.height);
      points(copy, quad, 2, [["p", 2, 0]]);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(copy.u.im, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
  const ANDP = mul(raDec(10.68, 41.27), 25e5), ANDQ = (() => {
    const l = unit(ANDP), n = raDec(10.68 + 90, 0), u = cross(l, n), a = 37 * RAD, maj = unit(add(mul(u, Math.cos(a)), n, Math.sin(a))), mn = cross(l, maj), t = 77 * RAD, z = unit(add(mul(l, Math.cos(t)), mn, Math.sin(t)));
    return flip([maj, cross(z, maj), z]);
  })();
  function andromeda() {
    if (cz) return;
    const d = len(add(ANDP, eye(), -1));
    if (d > 2e7 || (place == null ? void 0 : place.id) === "andromeda" && pics.andromeda) return;
    const f = 0.6 * (1 - smooth(4e6, 16e6, d)) * (d > 1e6 ? smooth(3e5, 18e5, D) : 1), k = CLOUD[0], Q = mm(ANDQ, GAL), u = 1350 / D;
    if (f < 4e-3) return;
    points(pCloud, k.b, 7, [["p", 3, 0], ["c", 3, 3], ["s", 1, 6]]);
    common(pCloud);
    gl.uniformMatrix3fv(pCloud.u.R, false, flip(mm(M, Q)).flat());
    gl.uniform1f(pCloud.u.k, u);
    gl.uniform1f(pCloud.u.fade, f);
    gl.uniform3fv(pCloud.u.fo, add(mul(GX, CORE / 1e3 * u), app(flip(Q), mul(add(Fo, ANDP, -1), 1 / D))));
    gl.drawArrays(gl.POINTS, 0, k.n);
  }
  let clockS = 0;
  const boxes = [];
  let blocks = [];
  function text(s, x, y, o = {}) {
    if (mute) return false;
    c.font = `${o.w ? 500 : 400} ${Math.round((o.s || 14) * 0.86)}px Lexend,"Trebuchet MS",sans-serif`;
    const m = c.measureText(s).width, L = o.a === "left" ? x : x - m / 2, r = [L - 4, y - 13, L + m + 4, y + 5];
    if (!o.force && (r[0] < 0 || r[2] > w || r[1] < 0 || r[3] > h || boxes.some((b) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]))) return false;
    boxes.push(r);
    c.textAlign = "left";
    c.strokeStyle = "#070d28c0";
    c.lineWidth = 3.5;
    c.strokeText(s, L, y);
    c.fillStyle = o.c || "#dfe3ff";
    c.fillText(s, L, y);
    return true;
  }
  function figure(id, t, color, width, dash) {
    c.beginPath();
    for (const run of FIG[id].l) for (let i = 1; i < run.length; i++) {
      const A = S[run[i - 1]], B = S[run[i]];
      if (mode === "fly" && (A[9] | B[9]) & 2) continue;
      const a = seen(starAt(A, t)), b = seen(starAt(B, t));
      if (!above(a) || !above(b)) continue;
      const p = flat(a), q = flat(b);
      if (!p || !q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 3 * Math.max(w, h)) continue;
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), g = Math.min(6, l / 4) / (l || 1);
      c.moveTo(p[0] + (q[0] - p[0]) * g, p[1] + (q[1] - p[1]) * g);
      c.lineTo(q[0] - (q[0] - p[0]) * g, q[1] - (q[1] - p[1]) * g);
    }
    c.setLineDash(dash || []);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
    c.setLineDash([]);
  }
  function ring(p, col = "#ff9fb0", r = 10) {
    c.beginPath();
    c.arc(p[0], p[1], r, 0, 7);
    c.strokeStyle = col;
    c.lineWidth = 2;
    c.stroke();
  }
  const DOTS = { Mercury: ["#d8cfc4", 3], Venus: ["#fff6dd", 6.5], Mars: ["#ff9468", 4.5], Jupiter: ["#ffe9c9", 6], Saturn: ["#f6dc9c", 4.8], Uranus: ["#a9ecf2", 2.6], Neptune: ["#7ea6ff", 2.2], Earth: ["#6db7ff", 4] };
  let pins = [];
  function pinAll() {
    pins = [];
    const g = dip ? Math.max(0, 1 - dip.t * 1.3) : 1, r = 9, put = [];
    for (const id of PINS) {
      const p = PL[id], v = seen(skyDir(p)), q = above(v) && flat(v);
      if (!q || q[0] < -r || q[0] > w + r || q[1] < 40 || q[1] > h - 95 || put.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 44)) continue;
      put.push(q);
      pins.push({ q, p, r });
    }
    c.globalAlpha = g;
    for (const { q, p } of pins) {
      if (!p.star) {
        c.beginPath();
        c.arc(q[0], q[1], 2.2, 0, 7);
        c.fillStyle = "#ffd3da";
        c.fill();
      }
      text(p.n, q[0], q[1] + 19, { s: 14, c: "#ffd3da", w: 1 }) || text(p.n, q[0], q[1] - 11, { s: 14, c: "#ffd3da", w: 1 });
    }
    c.globalAlpha = 1;
    if (!dip && !store.get("dove")) text("Tap a pink name to fly there", w / 2, h - $("lookbar").offsetHeight - 12, { s: 15, c: "#ffd3da", force: true });
  }
  function overLook() {
    const t = myr();
    if (dip) c.globalAlpha = Math.max(0, 1 - dip.t * 1.6);
    for (const f of F) if (f.id !== chosen) figure(f.id, t, "#8ea2f04d", 1);
    if (chosen) {
      if (Math.abs(years) > 1500) figure(chosen, (date.getFullYear() - 2e3) / 1e6, "#e8ebff90", 1.4, [3, 6]);
      figure(chosen, t, "#ff9fb0", 2);
    }
    c.globalAlpha = 1;
    pinAll();
    if (dip) return;
    if (inRange()) {
      const e = planet("Earth", jd);
      for (const n of ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]) {
        const v2 = seen(add(planet(n, jd), e, -1)), p2 = above(v2) && flat(v2);
        if (!p2) continue;
        c.beginPath();
        c.arc(p2[0], p2[1], DOTS[n][1], 0, 7);
        c.fillStyle = DOTS[n][0];
        c.fill();
        if (n === "Saturn") {
          c.beginPath();
          c.ellipse(p2[0], p2[1], 9, 3, -0.4, 0, 7);
          c.strokeStyle = "#f6dc9c";
          c.lineWidth = 1.5;
          c.stroke();
        }
        text(n, p2[0], p2[1] - 13, { w: 500, c: DOTS[n][0] });
        pins.push({ q: p2, p: PL[n.toLowerCase()], r: 8 });
      }
      const mo = moon(jd), v = seen(mo), p = above(v) && flat(v);
      if (p) {
        const sun = mul(e, -1), lit = (1 - dot(unit(mo), unit(sun))) / 2, sv = app(M, unit(sun)), dir = Math.atan2(-(sv[1] - v[1] * dot(sv, v)), sv[0] - v[0] * dot(sv, v)), r = 13;
        c.save();
        c.translate(p[0], p[1]);
        c.rotate(dir);
        const g = c.createRadialGradient(0, 0, r, 0, 0, 60);
        g.addColorStop(0, `rgba(240,240,255,${0.35 * lit})`);
        g.addColorStop(1, "rgba(240,240,255,0)");
        c.fillStyle = g;
        c.fillRect(-60, -60, 120, 120);
        c.beginPath();
        c.arc(0, 0, r, 0, 7);
        c.fillStyle = "#2b3766";
        c.fill();
        c.beginPath();
        c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
        c.ellipse(0, 0, r * Math.abs(1 - 2 * lit), r, 0, Math.PI / 2, -Math.PI / 2, lit < 0.5);
        c.fillStyle = "#fbf8ea";
        c.fill();
        c.restore();
        text("Moon", p[0], p[1] - 20, { w: 500 });
        pins.push({ q: p, p: PL.moon, r: 14 });
      }
    }
    if (star !== null) {
      const v = seen(starAt(S[star], t)), p = above(v) && flat(v);
      if (p) {
        ring(p);
        if (sunFor(S[star][8])) pins.push({ q: p, p: sunFor(S[star][8]), r: 4 });
        text(S[star][8], p[0], p[1] - 20, { w: 600, c: "#ffd3da" });
      }
    }
    if (chosen) nameFig(FIG[chosen], t, "#ffb9c5", 15, 600);
    const pole = app(M, flip(precess(yrsJ()))[2]), q = above(pole) && flat(pole);
    if (q) {
      c.beginPath();
      c.moveTo(q[0] - 6, q[1]);
      c.lineTo(q[0] + 6, q[1]);
      c.moveTo(q[0], q[1] - 6);
      c.lineTo(q[0], q[1] + 6);
      c.strokeStyle = "#fff";
      c.lineWidth = 1.3;
      c.stroke();
      text("Sky turns around here", q[0], q[1] + 22, { s: 13, c: "#b9c0e6" });
    }
    ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"].forEach((n, i) => {
      const a = i * 45 * RAD, p = flat(app(hor.V, [Math.sin(a), Math.cos(a), -0.035]));
      if (p) text(n, p[0], p[1] + 8, { s: 15, w: 600, c: "#fff" });
    });
    family();
    for (let i = 0; i < 60; i++) if (S[i][9] & 1 && i !== star) {
      const v = seen(starAt(S[i], t)), p = above(v) && flat(v);
      if (p) text(S[i][8], p[0], p[1] + 21, { s: 13, c: "#dfe3ff" });
    }
    for (const f of F) if (f.id !== chosen && f.r <= (fov < 60 ? 3 : 1)) nameFig(f, t, "#97a6ee", 14, 400);
  }
  function nameFig(f, t, col, s, wt) {
    let v = [0, 0, 0];
    for (const i of f.ids) v = add(v, unit(starAt(S[i], t)));
    const q = app(M, unit(v)), p = above(q) && flat(q);
    if (p) text(f.n, p[0], p[1] + 5, { s, c: col, w: wt });
  }
  function family() {
    if (under) return;
    const a = 172 * RAD, p = flat(app(hor.V, unit([Math.sin(a), Math.cos(a), 0.042]))), q = flat(app(hor.V, unit([Math.sin(a), Math.cos(a), 0.142])));
    if (!p || !q) return;
    const u = Math.hypot(q[0] - p[0], q[1] - p[1]) / 10;
    if (u > 60) return;
    c.save();
    c.translate(p[0], p[1]);
    c.rotate(Math.atan2(q[0] - p[0], p[1] - q[1]));
    c.scale(u, u);
    c.fillStyle = c.strokeStyle = "#060b22";
    c.lineCap = "round";
    c.beginPath();
    c.ellipse(0, 1.6, 15, 1.9, 0, 0, 7);
    c.fill();
    const who = (x, s, arm) => {
      c.save();
      c.translate(x, 0.4);
      c.scale(s, s);
      c.beginPath();
      c.arc(0, -8.1, 1.05, 0, 7);
      c.fill();
      c.beginPath();
      c.moveTo(-1.1, -6.6);
      c.quadraticCurveTo(0, -7.3, 1.1, -6.6);
      c.lineTo(1.35, -3.2);
      c.lineTo(1, 0);
      c.lineTo(0.25, 0);
      c.lineTo(0, -2.8);
      c.lineTo(-0.25, 0);
      c.lineTo(-1, 0);
      c.lineTo(-1.35, -3.2);
      c.fill();
      if (arm) {
        c.lineWidth = 0.62;
        c.beginPath();
        c.moveTo(0.8, -6.3);
        c.lineTo(3.1, -8.9);
        c.stroke();
      }
      c.restore();
    };
    who(-5.4, 1, false);
    who(-2.6, 0.62, true);
    who(0.2, 0.74, true);
    c.lineWidth = 0.4;
    c.beginPath();
    c.moveTo(6, -4.4);
    c.lineTo(4.2, 0.6);
    c.moveTo(6, -4.4);
    c.lineTo(6.2, 0.6);
    c.moveTo(6, -4.4);
    c.lineTo(8, 0.6);
    c.stroke();
    c.lineWidth = 1.15;
    c.lineCap = "butt";
    c.beginPath();
    c.moveTo(4, -3);
    c.lineTo(8.7, -6.4);
    c.stroke();
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(8, -5.9);
    c.lineTo(9.2, -6.75);
    c.stroke();
    c.restore();
  }
  function ball(p, r, col, sunDir) {
    const l = app(M, sunDir), g = c.createRadialGradient(p[0] + l[0] * r * 0.55, p[1] - l[1] * r * 0.55, r * 0.1, p[0], p[1], r * 1.05);
    const lit = Math.max(0.08, 0.5 - l[2] * 0.5);
    g.addColorStop(0, col);
    g.addColorStop(Math.min(0.95, 0.35 + lit * 0.5), col);
    g.addColorStop(1, "#0a1030");
    c.beginPath();
    c.arc(p[0], p[1], r, 0, 7);
    c.fillStyle = g;
    c.fill();
  }
  const dot_ = (q) => {
    c.beginPath();
    c.arc(q[0], q[1], 4, 0, 7);
    c.fillStyle = "#ff9fb0";
    c.fill();
  };
  function trail() {
    var _a2;
    const N2 = cz.ways.indexOf(cz.now);
    if (cz.now.view || ((_a2 = cz.p) == null ? void 0 : _a2.photo) && pxOf(cz.p) > 60) return;
    for (let j = Math.min(N2, cz.ways.length - 1); j > 0 && j > N2 - 5; j--) {
      const p = cz.ways[j].p;
      if (!p) continue;
      const v = seen(p.pos), q = v[2] > 0 && flat(v), r = pxOf(p);
      if (!q || r > 46 || r < 0.02) continue;
      if (r < 1.8 && !p.photo) {
        c.beginPath();
        c.arc(q[0], q[1], 1.8, 0, 7);
        c.fillStyle = "#fff";
        c.fill();
      }
      text(p.n, q[0], q[1] + Math.max(6, p.photo ? r * 0.7 : r) + 17, { w: 500 });
    }
  }
  function here() {
    const E = PL.earth.pos, R = 6371 / LY_KM, e = add(eye(), E, -1), r = sc * R / len(e);
    let p = E;
    if (r > 7) {
      const n = app(flip(cz && E && PL.earth.twist ? mm(turned(), PL.earth.twist) : turned()), raDec(lon, lat));
      if (dot(n, e) < R * 1.02) return;
      p = add(E, n, R);
    } else if ((place == null ? void 0 : place.id) === "earth" && r < 1e-9) return;
    if (mute) return;
    const v = seen(p), q = flat(v);
    if (!q || q[0] < 0 || q[0] > w || q[1] < 0 || q[1] > h || v[2] <= 0) return;
    dot_(q);
    text("You are here", q[0], q[1] - 11, { w: 600, c: "#ffd3da", force: true });
  }
  function mask() {
    const A = at_(), L = !A || A.photo ? [] : [A.kind === "view" || A.kind === "mesh" && !A.rock ? null : A, A.of && PL[A.of]].filter((p) => p && pxOf(p) >= 14);
    let on = false;
    for (const p of L) {
      const v = seen(p.pos), d = len(add(p.pos, eye(), -1)) / p.R;
      if (d <= 1 || v[2] < -Math.sqrt(d * d - 1) * len(v) / d) continue;
      if (!on) c.save();
      on = true;
      c.beginPath();
      c.rect(0, 0, w, h);
      const g = Math.asin(1 / d), t = Math.atan2(Math.hypot(v[0], v[1]), v[2]);
      if (v[2] > 0.05 && t + g < 1.3) {
        const q = flat(v);
        c.arc(q[0], q[1], sc / Math.sqrt(d * d - 1), 0, 7);
      } else {
        const f = unit(v), a = unit(cross(f, Math.abs(f[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), b = cross(f, a), P = [];
        for (let i = 0; i < 120; i++) {
          const e = i * 0.05236, r = add(add(mul(f, Math.cos(g)), a, Math.sin(g) * Math.cos(e)), b, Math.sin(g) * Math.sin(e));
          P.push(r);
        }
        c.beginPath();
        c.rect(0, 0, w, h);
        let pen = false;
        const cutAt = 0.02;
        for (let i = 0; i < 120; i++) {
          const A0 = P[i], B0 = P[(i + 1) % 120];
          for (const r of [A0[2] > cutAt ? A0 : null, A0[2] > cutAt !== B0[2] > cutAt ? add(A0, add(B0, A0, -1), (cutAt - A0[2]) / (B0[2] - A0[2])) : null]) if (r) {
            const q = [w / 2 + off[0] + r[0] / r[2] * sc, h / 2 - off[1] - r[1] / r[2] * sc];
            pen ? c.lineTo(...q) : c.moveTo(...q);
            pen = true;
          }
        }
        if (pen) c.closePath();
      }
      c.clip("evenodd");
    }
    return on;
  }
  let cut = false;
  const uncut = () => {
    if (cut) c.restore();
    cut = false;
  };
  function overFly() {
    var _a2, _b2, _c2;
    cut = mask();
    const E = mul(planet("Earth", jd), AU_LY), px = (p, r) => {
      const v = seen(p);
      return v[2] > 2e-3 ? sc * r / D / v[2] : 0;
    }, lab = (s, p, o) => {
      const v = seen(p), q = flat(v);
      if (q) text(s, q[0], q[1], o);
      return q;
    };
    if ((place == null ? void 0 : place.photo) && len(place.pos) > 0.01) {
      const k = 1 - smooth(20, 500, len(eye()));
      if (k > 0.02) {
        c.globalAlpha = k;
        for (const f of F) if (dot(M[2], centre(f.id, 0)) > 0.83) figure(f.id, myr(), "#8ea2f05c", 1);
        const q = flat(seen(place.pos));
        if (q && D > 100) {
          ring(q, "#ffb9c5", 11);
          text(place.n, q[0], q[1] - 20, { w: 500, c: "#ffd3da", force: true });
        }
        c.globalAlpha = 1;
      }
    }
    const ls = 1 - smooth(4e3, 2e4, D), sunP = flat(seen(cz && cz.sys < 0.5 ? PL.sun.pos : [0, 0, 0]));
    const homey = side || len(Fo) < D * 30 || len(Fo) < 1 && ((_a2 = at_()) == null ? void 0 : _a2.id) !== "sun";
    if (side && D < 2e4) {
      c.globalAlpha = ls;
      if (D < 1500) {
        for (const f of F) if (f.id !== chosen) figure(f.id, myr(), side ? "#8ea2f01c" : "#8ea2f038", 1);
      }
      if (chosen) {
        if (D > 1.5 && sunP) {
          c.beginPath();
          for (const i of FIG[chosen].ids) if (!(S[i][9] & 2)) {
            const q = flat(seen(starAt(S[i], myr())));
            if (q) {
              c.moveTo(...sunP);
              c.lineTo(...q);
            }
          }
          c.strokeStyle = "#ffe9a838";
          c.lineWidth = 1;
          c.stroke();
        }
        figure(chosen, myr(), "#ff9fb0", 2);
        if (D > 20 && D < 9e3) {
          if (sunP) text("You are here", sunP[0], sunP[1] + 24, { w: 600, c: "#ffe9a8", force: true });
          for (const i of FIG[chosen].ids.slice().sort((a, b) => a - b)) if (!(S[i][9] & 2)) lab2(i);
        } else lab(FIG[chosen].n, mul(unit(centre(chosen, years)), 1e5), { c: "#ffb9c5", w: 600, s: 15 });
      }
      c.globalAlpha = 1;
    }
    if (homey && D < 0.4 && D > 2e-6) {
      const fa = (1 - smooth(0.03, 0.3, D)) * smooth(2e-6, 1e-5, D) * (cz ? cz.sys : 1);
      c.globalAlpha = fa;
      for (const n in ORBIT) {
        const a = ORBIT[n][0][0] * AU_LY / D;
        if (a < 0.012 || n === "Earth" && D < 6e-6) continue;
        c.beginPath();
        let pen = false;
        for (let i = 0; i <= 180; i++) {
          const q = flat(seen(mul(planet(n, jd, i * 2), AU_LY)));
          if (q && Math.abs(q[0]) < 9e3 && Math.abs(q[1]) < 9e3) {
            pen ? c.lineTo(...q) : c.moveTo(...q);
            pen = true;
          } else pen = false;
        }
        c.strokeStyle = n === "Earth" ? "#6db7ffb0" : "#aab4ee66";
        c.lineWidth = 1.4;
        c.stroke();
      }
      for (const n in ORBIT) {
        const p = mul(planet(n, jd), AU_LY), q = flat(seen(p));
        if (!q || n === "Earth" && D < 1e-5 || ORBIT[n][0][0] * AU_LY / D < 0.03) continue;
        const r = { Jupiter: 9, Saturn: 7.5, Uranus: 6, Neptune: 6, Earth: 5 }[n] || 4;
        ball(q, r, DOTS[n][0], unit(mul(p, -1)));
        if (n === "Saturn") {
          c.beginPath();
          c.ellipse(q[0], q[1], 14, 4, -0.35, 0, 7);
          c.strokeStyle = "#f6dc9c";
          c.lineWidth = 2;
          c.stroke();
        }
        n === "Earth" && cz || text(n, q[0], q[1] - 15, { w: n === "Earth" ? 600 : 400, c: "#f2f3ff" });
      }
      c.globalAlpha = 1;
    }
    if (homey && sunP && D < 3e4 && ((_b2 = at_()) == null ? void 0 : _b2.of) !== "sun" && !(((_c2 = at_()) == null ? void 0 : _c2.id) === "sun" && px([0, 0, 0], 695700 / LY_KM) > 5)) {
      const r = Math.max(D < 1 ? 5 : 3, px([0, 0, 0], 695700 / LY_KM)), g = c.createRadialGradient(sunP[0], sunP[1], 0, sunP[0], sunP[1], r * 6);
      g.addColorStop(0, "#fff");
      g.addColorStop(0.17, "#fff3c4");
      g.addColorStop(0.3, "#ffd97866");
      g.addColorStop(1, "#ffd97800");
      c.fillStyle = g;
      c.beginPath();
      c.arc(sunP[0], sunP[1], r * 6, 0, 7);
      c.fill();
      if (D < 25 && !(at_() && !at_().photo && pxOf(at_()) > 14)) text("Sun", sunP[0], sunP[1] + 24, { w: 600, c: "#ffe9a8" });
    }
    if (!cz && D < 1e-5 && len(add(Fo, E, -1)) < D * 60) {
      const sd2 = unit(mul(E, -1)), m = add(E, mul(moon(jd), AU_LY)), fa = 1 - smooth(3e-6, 9e-6, D), q = flat(seen(E));
      c.globalAlpha = fa;
      if (D > 15e-9 && (place == null ? void 0 : place.id) !== "moon") {
        c.beginPath();
        for (let i = 0; i <= 96; i++) {
          const a = i / 96 * 27.3217, p = flat(seen(add(E, mul(moon(jd + a), AU_LY))));
          p && c.lineTo(...p);
        }
        c.strokeStyle = "#aab4ee80";
        c.lineWidth = 1.4;
        c.stroke();
      }
      const mr = Math.max(3, px(m, 1737.4 / LY_KM)), er = Math.max(5, px(E, 6371 / LY_KM)), mq = flat(seen(m)), front = seen(m)[2] < seen(E)[2], mo = () => {
        if (mq) {
          if (mr < 4) ball(mq, mr, "#dcdde6", sd2);
          if (D > 12e-9) text("Moon", mq[0], mq[1] - mr - 8, { w: 500 });
        }
      };
      if (!front) mo();
      if (q) {
        if (er < 5.1) {
          c.beginPath();
          c.arc(q[0], q[1], 5, 0, 7);
          c.fillStyle = "#6db7ff";
          c.fill();
        }
        if (er < 60 && !cz) text("Earth", q[0], q[1] + er + 20, { w: 600 });
      }
      if (front) {
        c.globalAlpha = 1;
        uncut();
        c.globalAlpha = fa;
        mo();
      }
      c.globalAlpha = 1;
    }
    if (homey && D > 0.3 && D < 60) for (const i of NEAR) {
      const p = starAt(S[i], myr());
      if (len(p) < D * 0.9) lab(S[i][8], p, { s: 13 }) && 0;
    }
    if (star !== null && D < 2e4 && !(S[star][9] & 2)) {
      const q = flat(seen(starAt(S[star], myr())));
      if (q) {
        ring(q);
        text(S[star][8], q[0], q[1] - 20, { w: 600, c: "#ffd3da" });
      }
    }
    if (D > 9e3 && D < 9e6) {
      const g = flat(seen(mul(GX, CORE)));
      if (g) {
        const r = px(mul(GX, CORE), 9e3);
        if (r > 1) {
          const k = c.createRadialGradient(g[0], g[1], 0, g[0], g[1], r);
          k.addColorStop(0, `rgba(255,226,180,${0.55 * smooth(9e3, 5e4, D) * (pics.milky ? 0 : 1)})`);
          k.addColorStop(1, "rgba(255,200,150,0)");
          c.fillStyle = k;
          c.beginPath();
          c.arc(g[0], g[1], r, 0, 7);
          c.fill();
        }
        if (D < 5e5 && !cz) text("Center of the galaxy", g[0], g[1] + 5, { c: "#ffe3c0" });
      }
    }
    if (D > 15e4) {
      if (D < 4e9) for (const g of GALAXY) {
        const v = seen(g.p), q = flat(v);
        if (!q || cz && !cz.now.view || g.name === "Andromeda" && (cz || D < 2e6) || len(g.p) > D * 1.6 || len(g.p) < D * (g.name.includes("Magellanic") ? 0.06 : 0.1)) continue;
        const r = Math.max(3.5, Math.min(120, 1.5 * px(g.p, g.r)));
        c.save();
        c.translate(...q);
        c.rotate(g.p[0] % 3);
        c.scale(1, 0.45);
        const k = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.5);
        k.addColorStop(0, "#fff");
        k.addColorStop(0.25, g.col + "cc");
        k.addColorStop(1, g.col + "00");
        c.fillStyle = k;
        c.beginPath();
        c.arc(0, 0, r * 1.5, 0, 7);
        c.fill();
        if (r > 14) {
          c.strokeStyle = "#ffffff50";
          c.lineWidth = r * 0.07;
          for (const o of [0, Math.PI]) {
            c.beginPath();
            for (let i = 0; i < 26; i++) {
              const a = o + i * 0.19, z = r * (0.16 + i * 0.036);
              c.lineTo(z * Math.cos(a), z * Math.sin(a));
            }
            c.stroke();
          }
        }
        c.restore();
        text(g.name, q[0], q[1] + Math.min(r, 60) * 0.6 + 20, { w: g.name === "Andromeda" ? 600 : 400 });
      }
    }
    const wide_ = (place == null ? void 0 : place.kind) === "view" && place.id !== "system";
    if (wide_) here();
    if (place) spots();
    if (cz || (place == null ? void 0 : place.id) === "earth") here();
    if (cz) trail();
    if (D > 2e10) {
      const q = flat(seen([0, 0, 0])), v = 465e8 / D;
      if (q && v < 0.98) {
        const r = sc * v / Math.sqrt(1 - v * v);
        c.globalAlpha = smooth(5e10, 11e10, D);
        const g = c.createRadialGradient(q[0], q[1], r * 0.93, q[0], q[1], r * 1.05);
        g.addColorStop(0, "#ff9fb000");
        g.addColorStop(0.6, "#ff9fb070");
        g.addColorStop(1, "#ff9fb000");
        c.fillStyle = g;
        c.beginPath();
        c.arc(q[0], q[1], r * 1.05, 0, 7);
        c.fill();
        c.globalAlpha = 1;
      }
    }
  }
  let hits = [], cardTop = 1e4;
  function spots() {
    hits = [];
    for (const p of PLACES) {
      if (p.id === "earth" || p.id === "sun" || p.id === "moon" || p.kind === "mesh" || p.kind === "view") continue;
      const v = seen(p.pos), q = flat(v), d = len(p.pos);
      if (!q || q[0] < 0 || q[0] > w || q[1] < 0 || q[1] > h) continue;
      const r = pxOf(p), solar = d < 0.01;
      if (solar || p === place && (r > 12 || p.photo) || (place == null ? void 0 : place.photo) && p !== place) continue;
      if (solar ? D < 3e-6 || D > 0.01 : D < 30 || d > D * 6 || d < D * 8e-3) continue;
      if (!text(p.n, q[0], q[1] - 11, { s: 14, c: "#ffd3da", w: p === place })) continue;
      hits.push([q, p]);
      if (r < 12) {
        c.beginPath();
        c.arc(q[0], q[1], 3, 0, 7);
        c.fillStyle = "#ff9fb0";
        c.fill();
      }
    }
    if (D > 40 && len(Fo) > 40) {
      const q = flat(seen([0, 0, 0]));
      if (q && len(Fo) < D * 6 && D < 9e3) {
        dot_(q);
        text("Home", q[0], q[1] + 20, { w: 600, c: "#ffd3da" });
      }
    }
    uncut();
    if (!hop && (needs(place).some((n) => !pics[n]) || place.kind === "mesh" && !shapes[place.id])) text("Loading the picture…", w / 2, h / 2, { force: true });
    if (place.photo && !hop) {
      const U = sc / D, at2 = (x, y) => [w / 2 + off[0] + (x - pan[0]) * U, h / 2 - off[1] - (y - pan[1]) * U];
      for (const q of place.photo.in || []) {
        const g = nest(place, q), px = g.w * U, a = Math.min(1, smooth(16, 40, px) * (1 - smooth(w * 0.55, w * 0.95, px)));
        if (a <= 0) continue;
        const H = g.asp / 2 * g.w, W2 = g.w / 2, k = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([i, j]) => at2(g.x + i * W2 * g.c - j * H * g.s, g.y + i * W2 * g.s + j * H * g.c));
        c.globalAlpha = a;
        c.beginPath();
        k.forEach((v) => c.lineTo(...v));
        c.closePath();
        c.strokeStyle = "#ffd3daa0";
        c.lineWidth = 1.3;
        c.stroke();
        const y = Math.max(Math.min(...k.map((v) => v[1])), Math.max(...k.map((v) => v[1])) > 130 ? 84 : -99), m = at2(g.x, g.y);
        if (text(q.t, m[0], y - 9, { s: 13, c: "#ffd3da", w: 500 })) hits.push([[m[0], y - 9], { dive: q, mid: m, r: px / 2 }]);
        c.globalAlpha = 1;
      }
      for (const q of place.photo.marks || []) {
        const m = at2((q.u - 0.5) * place.photo.w, (0.5 - q.v) * place.photo.w * place.photo.asp);
        if (m[0] < 0 || m[0] > w || m[1] < 0 || m[1] > h) continue;
        ring(m, "#ffd3da", 9);
        if (text(q.t, m[0], m[1] - 17, { s: 13, c: "#ffd3da", w: 500 })) hits.push([m, PL[q.id]]);
      }
    }
    if (!place.photo) onGround();
    if (place.of && !place.geo && !hop) {
      const P = PL[place.of], v = seen(P.pos), q = flat(v), R = pxOf(P);
      const o = flat(seen(place.pos)), y = q && (o && Math.hypot(q[0] - o[0], q[1] + R + 12 - o[1]) < pxOf(place) + 24 ? q[1] - R - 10 : q[1] + R + 17);
      if (q && v[2] > 0 && q[0] > 30 && q[0] < w - 30 && y > 60 && y < h - 130 && R > 4 && !(o && Math.hypot(q[0] - o[0], y - o[1]) < pxOf(place) * 0.97)) text(P.n, q[0], y, { c: "#fff" });
    }
  }
  function lab2(i) {
    const p = starAt(S[i], myr()), q = flat(seen(p));
    if (q) text(`${S[i][8]}, ${big(len(p))}`, q[0], q[1] - 12, { s: 13 });
  }
  const NEAR = S.map((s, i) => [len(s), i]).filter((a) => a[0] < 16 && S[a[1]][9] & 1).sort((a, b) => a[0] - b[0]).map((a) => a[1]).slice(0, 14);
  let open = false;
  function card(title, ...parts) {
    parts = parts.filter(Boolean);
    const k = $("card"), H = document.createElement("h2"), acts = document.createElement("div"), more = document.createElement("div");
    H.textContent = title;
    acts.className = "acts";
    more.className = "more";
    k.replaceChildren(H);
    const lead = parts.find((p) => p.tagName === "P");
    if (lead) k.append(lead);
    for (const p of parts) if (p !== lead) (p.tagName === "BUTTON" ? acts : more).append(p);
    if (more.childNodes.length) {
      const b = act("", () => {
        open = !open;
        show();
      }), show = () => {
        more.hidden = !open;
        b.textContent = open ? "Less" : "More";
        b.ariaExpanded = open;
      };
      show();
      acts.append(b);
      k.append(more);
    }
    acts.append(act("Hide", () => {
      k.hidden = true;
      star = null;
      dirty = true;
    }));
    k.insertBefore(acts, more.parentNode === k ? more : null);
    k.hidden = false;
    dirty = true;
  }
  const para = (t) => {
    const p = document.createElement("p");
    p.textContent = t;
    return p;
  }, act = (t, f) => {
    const b = document.createElement("button");
    b.textContent = t;
    b.onclick = f;
    return b;
  };
  const facts = (l) => {
    const d = document.createElement("dl");
    for (const [a, b] of l) {
      const x = document.createElement("div"), y = document.createElement("dt"), z = document.createElement("dd");
      y.textContent = a;
      z.textContent = b;
      x.append(y, z);
      d.append(x);
    }
    return d;
  };
  const EVENTS = [[1969, "people first walked on the Moon"], [1903, "the Wright brothers first flew"], [1876, "the telephone was invented"], [1776, "the Declaration of Independence was signed"], [1687, "Isaac Newton explained gravity"], [1609, "Galileo first pointed a telescope at the sky"], [1492, "Columbus crossed the Atlantic"], [1347, "the Black Death reached Europe"], [1215, "Magna Carta was sealed"], [1066, "the Normans invaded England"], [800, "Charlemagne was crowned emperor"], [476, "the Roman Empire fell in the west"], [79, "Vesuvius buried Pompeii"], [-43, "Julius Caesar was killed"], [-489, "the Battle of Marathon was fought"], [-775, "the first Olympic Games were held"]];
  function starCard(i, lead) {
    star = i;
    const s = S[i], p = starAt(s, myr()), d = len(p), was = skyYear() - d, ev = EVENTS.map((e) => [Math.abs(e[0] - was), e]).sort((a, b) => a[0] - b[0])[0], L = Math.pow(10, 0.4 * (4.83 - s[6]));
    if (s[9] & 2) return card(s[8], lead && para(lead), para("Nobody has a good distance for this star yet. It is very far away."));
    const sp = s[7] < 0 ? "Blue-white and very hot" : s[7] < 0.4 ? "White and hot" : s[7] < 0.8 ? "Yellow-white, like the Sun" : s[7] < 1.3 ? "Orange, cooler than the Sun" : "Red-orange and cool";
    card(s[8], mode === "look" && (SUNS[s[8]] || PLACES.some((p2) => p2.star === s[8])) && act("Fly there", () => sink(sunFor(s[8]))), para(lead || `About ${far(d)} away. This light left around ${yearName(d > 200 ? Math.round(was / 10) * 10 : was).replace("Year ", "")}.`), facts([["Distance", "About " + far(d)], ["The light you see left it", "Around " + yearName(d > 200 ? Math.round(was / 10) * 10 : was).replace("Year ", "") + (ev[0] < d * 0.06 + 1 ? ", near the time " + ev[1][1] : "")], ["Color", sp], ["Real brightness", L >= 1.5 ? big(L) + " times the Sun" : L > 0.67 ? "About the same as the Sun" : "Dimmer than the Sun"], ["Driving there at 65 mph", big(d * MILE / 65 / 8766) + " years"]]));
  }
  const SHAPES = { Ori: "The hunter. Three stars in a row make his belt.", UMa: "The great bear. Its back and tail make the Big Dipper.", Cas: "A queen on her throne, drawn as a W.", Cyg: "A swan flying down the Milky Way.", Leo: "A crouching lion with a mane like a backward question mark.", Sco: "A scorpion with a curled tail and a red heart.", Cru: "The Southern Cross, seen on the flags of Australia and New Zealand.", Tau: "A bull with one angry orange eye.", Gem: "Twins standing side by side.", CMa: "A big dog, home to Sirius, the brightest star at night.", Lyr: "A small harp with one brilliant star.", UMi: "The little bear, with Polaris at the tip of its tail." };
  function figCard(id) {
    star = null;
    const f = FIG[id], L = f.ids.filter((i) => !(S[i][9] & 2)).map((i) => [len(starAt(S[i], myr())), S[i][8]]).sort((a2, b2) => a2[0] - b2[0]), a = L[0], b = L.at(-1), v = app(hor, app(precess(yrsJ()), centre(id, years)));
    card(
      f.n,
      SHAPES[id] && para(SHAPES[id]),
      mode === "look" && v[2] < 0 && para("It is below the horizon from here right now, so you are looking through the ground."),
      para(`Its stars look like neighbors, but they aren’t. ${a[1]} is about ${big(a[0])} light-years away and ${b[1]} is about ${big(b[0])}.`),
      mode === "look" ? act("See it from the side", () => fromSide(id)) : para("Yellow lines run from us to each star. The numbers are light-years. Drag to walk around it."),
      mode === "fly" && act("Back to Earth’s view", () => {
        setMode("look");
        choose(id);
      })
    );
  }
  function placeCard(p) {
    star = null;
    const d = len(p.pos);
    card(p.n, para(`${far(p.size)} ${p.how}.`.replace(/^./, (a) => a.toUpperCase())), para(p.x), p.id !== "earth" && p.kind !== "view" && facts([...p.by ? [["Picture by", { Webb: "James Webb telescope", Hubble: "Hubble telescope", Roman: "Nancy Grace Roman telescope", Rosetta: "Rosetta spacecraft", Rubin: "Rubin Observatory" }[p.by] || p.by + " telescopes"]] : [], ...p.about ? [["Where", p.about]] : p.dist ? [["Where", p.dist]] : [["Distance from home", "About " + far(d < 0.01 && p.id !== "sun" ? len(add(p.pos, PL.earth.pos, -1)) : p.id === "sun" ? AU_LY : d)]], ...d < 0.01 && !p.about && !p.dist ? [["Light gets there in", span(d < 0.01 && p.id !== "sun" ? len(add(p.pos, PL.earth.pos, -1)) : p.id === "sun" ? AU_LY : d)]] : []]));
  }
  const solarK = (p) => {
    var _a2;
    return (_a2 = p.k) != null ? _a2 : !p.photo && p.pos && len(p.pos) < 0.01 ? 0 : 1;
  };
  function beside3(p) {
    const F3 = flip(stand(p)), [a, e] = p.from.map((v2) => v2 * RAD), d = app(F3, [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)]), up = app(F3, [0, 0, 1]), f = mul(d, -1), x = unit(cross(up, f)).map((v2) => -v2), b = basis(1, 0), v = app(b, f), y = Math.atan2(v[1], v[0]), t = Math.asin(Math.max(-1, Math.min(1, v[2]))), n = face(y, t, 0), X = dot(cross(x, f), up) > 0 ? x : mul(x, -1);
    return [y, t, Math.atan2(dot(X, n.u), dot(X, n.x))];
  }
  function pose(p) {
    var _a2;
    if (p.kind === "mesh") return beside3(p);
    if (p.kind === "view") return p.id === "system" ? [(() => {
      const v = app(basis(1, 0), unit(PL.earth.pos));
      return Math.atan2(v[1], v[0]);
    })() + p.look[0], p.look[1]] : p.look;
    if (p.photo) {
      const v = app(basis(1, 1), unit(p.pos));
      return [Math.atan2(v[1], v[0]), Math.asin(v[2])];
    }
    if (p.id === "moon") {
      const e = unit(add(PL.earth.pos, p.pos, -1)), s0 = unit(mul(p.pos, -1)), a = unit(add(s0, e, -dot(s0, e))), up = cross(e, a), k = up[2] < 0 ? 1 : -1, t = 24 * RAD, dir = add(mul(e, -Math.cos(t)), add(mul(a, 0.72), up, 0.69 * k), Math.sin(t)), v = app(basis(1, 0), mul(dir, -1));
      return [Math.atan2(v[1], v[0]), Math.asin(v[2])];
    }
    if (p.of) {
      const q = hang2(p), v = app(basis(1, 0), mul(unit(add(add(q.out, cross(q.z, q.out), w < h ? 0.06 : 0.3), q.z, w < h ? 0.3 : 0.1)), -1));
      return [Math.atan2(v[1], v[0]), Math.asin(v[2])];
    }
    if (p.pole) {
      const z = raDec(...p.pole), s0 = unit(mul(p.pos, -1)), sl = dot(s0, z), side0 = unit(add(s0, z, -sl)), side1 = cross(z, side0), e = ({ saturn: 23, uranus: 24, neptune: 20 }[p.id] || 8) * RAD * (sl < 0 ? -1 : 1), a = 42 * RAD, dir = add(mul(add(mul(side0, Math.cos(a)), side1, Math.sin(a)), Math.cos(e)), z, Math.sin(e)), v = app(basis(1, 0), mul(dir, -1));
      return [Math.atan2(v[1], v[0]), Math.asin(v[2])];
    }
    if (p.id === "earth") {
      const v = app(basis(1, 0), mul(app(flip(turned()), raDec(lon - 4, lat * 0.92)), -1));
      return [Math.atan2(v[1], v[0]), Math.asin(v[2])];
    }
    let y = (_a2 = p.yaw) != null ? _a2 : 0.6;
    if (len(p.pos) < 0.01 && p.id !== "sun") {
      const v = app(basis(1, 0), unit(p.pos));
      y = Math.atan2(v[1], v[0]) + 0.75;
    }
    return [y, p.pitch];
  }
  const STARRY = 2500, far2 = (p) => len(p.pos) > 0.01, turnTo = (a, b, t) => {
    const c2 = Math.max(-1, Math.min(1, dot(a, b))), g = Math.acos(c2);
    if (g < 1e-6) return b;
    const e = unit(add(b, a, -c2 + (c2 < -0.9999 ? 1e-3 : 0)));
    return unit(add(mul(a, Math.cos(g * t)), e, Math.sin(g * t)));
  };
  function lookVia(p, now, sky) {
    const from = place && mode === "fly" ? place : null;
    if (!from) {
      setMode("fly", true);
      chooseBar();
    }
    const home0 = sky ? PL.earth.pos : [0, 0, 0], away_ = (q2) => sky || far2(q2), e0 = from ? eye() : home0, end = p.photo ? reach(p).at : p.D, mid = p.photo ? middle(p) : [0, 0], q = { p, from, t: 0, D0: D, gk0: gk, e0, end };
    place = p;
    setup();
    gk = solarK(p);
    const [y, t] = pose(p), b = basis(1, gk);
    q.f1 = unit(add(add(mul(b[0], Math.cos(t) * Math.cos(y)), b[1], Math.cos(t) * Math.sin(y)), b[2], Math.sin(t)));
    const rx = unit(add(mul(b[0], Math.sin(y)), b[1], -Math.cos(y))), up = cross(rx, q.f1);
    q.aim = add(add(p.pos, rx, mid[0]), up, mid[1]);
    q.pan = mid;
    q.pose = [y, t];
    gk = q.gk0;
    place = from;
    const dq = from && len(from.pos), out = from && far2(from);
    q.d = sky ? len(add(p.pos, home0, -1)) : far2(p) ? len(p.pos) : end * 80;
    q.dir1 = mul(q.f1, -1);
    q.home = away_(p) ? mul(unit(add(q.aim, home0, -1)), -1) : q.dir1;
    q.start = away_(p) ? unit(add(q.aim, home0, -1)) : q.f1;
    q.f0 = sky ? q.start : from ? M[2] : unit(add(q.start, [0.35, 0.25, -0.3]));
    if (out) {
      q.s0 = len(add(e0, from.pos, -1));
      q.v0 = unit(add(e0, from.pos, -1));
      q.dq = dq;
    }
    const L = (a, b2) => Math.abs(Math.log10(a / b2));
    const ms = [out ? 700 + 420 * L(dq, q.s0) : from ? 900 : 300, 700 + 900 * Math.acos(Math.max(-1, Math.min(1, dot(out ? unit(from.pos) : q.f0, q.start)))) / 3.14, 1300 + 620 * L(q.d, end)], T = ms[0] + ms[1] + ms[2];
    q.a = ms[0] / T;
    q.b = (ms[0] + ms[1]) / T;
    q.ms = T;
    q.out = out;
    if (sky) {
      q.a = 1e-6;
      q.b = 2e-6;
      q.ms = Math.max(3200, ms[2]);
      q.sky = sky;
    }
    roll = ((roll + 9.42478) % 6.28319 + 6.28319) % 6.28319 - 3.14159;
    hop = q;
    place = p;
    chooseBar();
    needs(p).map(pic);
    if (now || still) q.t = 1;
    $("card").hidden = true;
    pushed = [0, 0];
    mark(p);
    viaStep(0);
    dirty = true;
  }
  function viaStep(dt) {
    var _a2;
    const q = hop, X = (a, b, k2) => Math.exp(mix(Math.log(a), Math.log(b), k2));
    q.t = Math.min(1, q.t + dt * Math.max(0.15, speed) / q.ms);
    const t = q.t, u = ez(Math.min(1, t / q.a)), v = ez(Math.max(0, Math.min(1, (t - q.a) / (q.b - q.a)))), k = ez(Math.max(0, Math.min(1, (t - q.b) / (1 - q.b)))), away = Math.min(STARRY, q.d < 1 ? STARRY : q.d);
    let E, f;
    if (t < q.b) {
      E = q.e0;
      f = q.f0;
      let g = q.f0;
      if (q.out) {
        const h0 = mul(unit(q.from.pos), -1), dir = turnTo(q.v0, h0, u);
        E = add(q.from.pos, dir, X(q.s0, q.dq, u));
        g = unit(q.from.pos);
        f = turnTo(q.f0, g, u);
      }
      f = v ? turnTo(q.out ? g : q.f0, q.start, v) : f;
      const E1 = add(q.aim, q.home, q.d);
      E = add(E, add(E1, E, -1), v);
      D = X(q.from ? q.D0 : away, q.out ? Math.min(STARRY, q.dq) : away, u);
      D = X(D, away, v);
      q.s = q.out && !v ? len(add(E, q.from.pos, -1)) : q.d;
      gk = mix(q.gk0, solarK(q.p), v);
    } else {
      const s = X(q.d, q.end, k), dir = turnTo(q.home, q.dir1, k);
      E = add(q.aim, dir, s);
      f = turnTo(q.start, q.f1, k);
      D = X(away, q.end, k);
      q.s = s;
      gk = solarK(q.p);
    }
    const y = app(basis(1, gk), f);
    yaw = Math.atan2(y[1], y[0]);
    pitch = Math.asin(Math.max(-1, Math.min(1, y[2])));
    focus = add(E, f, D);
    if (q.sky) {
      q.roll = 0;
      q.tele = 1;
      setup();
      const g = sc;
      (_a2 = q.r0) != null ? _a2 : q.r0 = Math.atan2(dot(q.sky.x, M[1]), dot(q.sky.x, M[0]));
      q.roll = q.r0 * (1 - ez(Math.min(1, t * 1.25)));
      q.tele = Math.exp(Math.log(q.sky.sc / g) * (1 - ez(Math.min(1, t * 1.6))));
    }
    if (t >= 1) {
      hop = null;
      D = q.end;
      [yaw, pitch] = q.pose;
      focus = q.aim;
      setup();
      if (q.p.photo) {
        pan = q.pan;
        slide(...pan);
      }
      landed();
    }
    far_();
    dirty = true;
  }
  const fadeFrom = () => {
    ghost.width = cv.width;
    ghost.height = cv.height;
    ghost.getContext("2d").drawImage(cv, 0, 0);
    ghostT = still ? 0 : 1;
  }, ghost = document.createElement("canvas");
  let ghostT = 0, dip = null;
  const skyDir = (p) => p.star ? unit(starAt(S.find((s) => s[8] === p.star), myr())) : unit(add(p.pos, p.at ? [0, 0, 0] : PL.earth.pos, -1));
  function sunFor(n) {
    const id = "star " + n;
    const own = PLACES.find((p) => p.star === n);
    if (own) return own;
    if (!SUNS[n]) return null;
    if (!PL[id]) {
      const [r, tone, x] = SUNS[n], R = r * 695700 * KM;
      PL[id] = { id, n, kind: "star", star: n, tone, R, D: (3.4 + 1.6 / r) * R, min: 1.25 * R, size: 2 * R, pitch: -0.2, how: "wide", ref: "sun", x: x + (r > 1.9 ? ` About ${+r.toPrecision(2)} Suns would fit side by side across it.` : "") };
    }
    PL[id].pos = spot3(PL[id]);
    return PL[id];
  }
  function sink(p) {
    clock();
    PL.earth.pos = spot3(PL.earth);
    p.pos = spot3(p);
    needs(p).map(pic);
    if (now_still()) return goTo(p, true);
    lock = false;
    chosen = null;
    $("find").value = "";
    $("card").hidden = true;
    star = null;
    $("spots").hidden = true;
    const v = app(hor, app(precess(yrsJ()), skyDir(p))), a = Math.atan2(v[0], v[1]) / RAD;
    dip = { p, t: 0, az: [az, a + 360 * Math.round((az - a) / 360)], alt: [alt, Math.max(-89, Math.min(89, Math.asin(v[2]) / RAD))], fov: [fov, Math.min(fov * 0.8, 16)] };
    dip.ms = 1500 + 9 * Math.hypot(dip.az[1] - az, dip.alt[1] - alt);
    dirty = true;
  }
  const now_still = () => still;
  function sinkStep(dt) {
    const q = dip;
    q.t = Math.min(1, q.t + dt * Math.max(0.15, speed) / q.ms);
    const k = ez(Math.min(1, q.t * 1.35)), z = ez(Math.max(0, (q.t - 0.2) / 0.8));
    az = mix(...q.az, k);
    alt = mix(...q.alt, k);
    fov = Math.exp(mix(Math.log(q.fov[0]), Math.log(q.fov[1]), z));
    dirty = true;
    if (q.t >= 1) {
      draw();
      fadeFrom();
      setup();
      const sky = { x: M[0], sc };
      dip = null;
      fov = 85;
      mode = "fly";
      place = q.p;
      clock();
      mode = "look";
      place = null;
      PL.earth.pos = spot3(PL.earth);
      for (const o of PLACES) if (!o.at && !o.star) o.pos = spot3(o);
      if (!store.get("dove")) store.set("dove", 1);
      lookVia(q.p, false, sky);
    }
  }
  function landed() {
    last_ = place.id;
    placeCard(place);
    tidy();
    if (tour) {
      tour.wait = place.photo ? 15e3 : 11e3;
      tour.dived = false;
    }
  }
  function mark(p) {
    for (const b of $("spots").children) b.ariaPressed = b.dataset.id === p.id;
    for (const b of $("spots").children) if (b.dataset.id === p.id) roll_($("spots"), b);
  }
  function goTo(p, now) {
    if (!now) {
      arrived = performance.now();
      settle_();
      compare(false);
      slid = [0, 0];
    }
    if (cz) {
      cz = null;
      unline();
    }
    endGuide();
    if (p === place && p.photo && !hop && mode === "fly") {
      const c2 = middle(p);
      settle = { t: 0, D: [D, reach(p).at], x: [pan[0], c2[0]], y: [pan[1], c2[1]] };
      placeCard(p);
      return;
    }
    if ((hop == null ? void 0 : hop.p) && hop.t < 1) {
      const q = hop;
      hop = null;
      if (place === p) {
        hop = q;
        return;
      }
    }
    settle = null;
    if (p.photo || (place == null ? void 0 : place.photo) && mode === "fly") {
      const pl2 = place, md2 = mode;
      place = p;
      mode = "fly";
      clock();
      place = pl2;
      mode = md2;
      PL.earth.pos = spot3(PL.earth);
      for (const q of PLACES) if (!q.at && !q.star) q.pos = spot3(q);
      return lookVia(p, now);
    }
    const pl = place, md = mode;
    place = p;
    mode = "fly";
    clock();
    place = pl;
    mode = md;
    PL.earth.pos = spot3(PL.earth);
    for (const q of PLACES) if (!q.at && !q.star) q.pos = spot3(q);
    if (mode !== "fly" || !place) {
      setMode("fly", true);
      place = p;
      clock();
      PL.earth.pos = spot3(PL.earth);
      p.pos = spot3(p);
      focus = p.pos;
      D = p.D * 6;
      gk = solarK(p);
      [yaw, pitch] = pose(p);
      roll = 0;
      yaw -= 0.5;
      chooseBar();
    }
    const from = place, [y, t, r1 = 0] = pose(p), y2 = y + Math.round((yaw - y) / 6.28319) * 6.28319, dist = len(add(p.pos, focus, -1)), peak = Math.max(D, p.D, dist * 1.25), dec = Math.log10(peak / D) + Math.log10(peak / p.D);
    needs(p).map(pic);
    if (p.kind === "mesh") shape(p.id);
    hop = { from, t: now || still ? 1 : 0, ms: dist ? 4200 + 480 * dec : 1800 + 400 * dec, f: [focus, p.pos], D: [D, peak, p.D], yaw: [yaw, y2], pitch: [pitch, t], k: [gk, solarK(p)], r1 };
    roll = r1 + ((roll - r1 + 9.42478) % 6.28319 + 6.28319) % 6.28319 - 3.14159;
    place = p;
    $("card").hidden = true;
    chooseBar();
    mark(p);
    if (now || still) hopStep(0);
    dirty = true;
  }
  let settle = null;
  function hopStep(dt) {
    if (hop.p) return viaStep(dt);
    const q = hop;
    q.t = Math.min(1, q.t + dt * Math.max(0.15, speed) / q.ms);
    const t = q.t, up = smooth(0, 0.44, t), down = smooth(0.56, 1, t), L = Math.log, far1 = q.D[1] > q.D[0] * 1.01 || q.D[1] > q.D[2] * 1.01;
    D = far1 ? Math.exp(t < 0.5 ? mix(L(q.D[0]), L(q.D[1]), up) : mix(L(q.D[1]), L(q.D[2]), down)) : Math.exp(mix(L(q.D[0]), L(q.D[2]), ez(t)));
    const m = smooth(0.4, 0.6, t);
    focus = t >= 0.6 ? q.f[1] : m ? add(q.f[0], add(q.f[1], q.f[0], -1), m) : q.f[0];
    const e = ez(t);
    yaw = mix(...q.yaw, e);
    pitch = mix(...q.pitch, e);
    gk = mix(...q.k, smooth(0.3, 0.7, t));
    if (t >= 1) {
      hop = null;
      D = q.D[2];
      roll = q.r1;
      landed();
    }
    far_();
    dirty = true;
  }
  const INSIDE = { pillars: ["!deep", "Fly inside"], cliffs: ["!cliffs", "Fly over"], saturn: ["!rings", "Fly through the rings"] };
  const KNOWN = { you: ["An astronaut", 18e-4, "size/astro.webp", "astronauts"], esb: ["Empire State Building", 0.443, "", "Empire State Buildings"], town: ["Manhattan, end to end", 21.6, "", "Manhattans"], moon: ["Our Moon", 3474.8, "far/moon.webp", "Moons"], earth: ["Earth", 12742, "far/earth.webp", "Earths"], sun: ["Our Sun", 1391400, "far/sun.webp", "Suns"], solar: ["Our whole solar system", 9e9, "size/solar.jpg", "solar systems"], gap: ["Sun to the next star", 4017e10, "", ""], milky: ["Our Milky Way", 946e15, "size/milky.jpg", "Milky Ways"] };
  const known = (p, W) => p.id === "earth" ? "moon" : p.kind === "hole" ? W < 1e9 ? "sun" : "solar" : W < 0.3 ? "you" : W < 9 ? "esb" : W < 100 ? "town" : p.id === "moon" || p.id === "sun" ? "earth" : W < 1e3 ? "moon" : p.kind === "star" ? "sun" : W < 1e6 ? "earth" : W < 1e13 ? "solar" : W < 4e15 ? "gap" : "milky";
  function portrait(p, W) {
    const e = document.createElement("canvas"), c2 = e.getContext("2d"), N2 = 300;
    e.width = e.height = N2;
    const L = W / LY_KM;
    if (p.photo) {
      const im = portrait.all || (portrait.all = Object.assign(new Image(), { src: "thumb/all.jpg", onload: () => {
        if (!$("cmp").hidden) compare(true);
      } }));
      if (!im.complete || !im.width) return null;
      const k2 = PLACES.indexOf(p), R = Math.ceil(PLACES.length / 10), tw2 = im.width / 10, th2 = im.height / R;
      e.height = N2 * th2 / tw2;
      c2.drawImage(im, k2 % 10 * tw2, Math.floor(k2 / 10) * th2, tw2, th2, 0, 0, N2, e.height);
      return { e, w: 1, box: 1 };
    }
    if (p.kind === "hole") {
      const m2 = N2 / 2, g = c2.createRadialGradient(m2, m2, m2 * 0.62, m2, m2, m2);
      g.addColorStop(0, "#fff3d6");
      g.addColorStop(0.25, "#ff9a3c");
      g.addColorStop(1, "#ff5a0000");
      c2.fillStyle = g;
      c2.fillRect(0, 0, N2, N2);
      c2.fillStyle = "#000";
      c2.beginPath();
      c2.arc(m2, m2, m2 * 0.64, 0, 7);
      c2.fill();
      return { e, w: 0.64, box: 0 };
    }
    if (p.kind === "mesh" && !shape(p.id)) {
      setTimeout(() => {
        if (!$("cmp").hidden && place === p) compare(true);
      }, 400);
      return null;
    }
    const was = [D, off, pan];
    D = p.D;
    off = [0, 0];
    draw();
    const q = flat(seen(p.pos)), U = sc / D, m = p.id === "saturn" ? 1.12 : 1.12, half = L * U * m / 2, k = cv.width / w;
    if (q) c2.drawImage(cv, (q[0] - half) * k, (q[1] - half) * k, half * 2 * k, half * 2 * k, 0, 0, N2, N2);
    [D, off, pan] = was;
    dirty = true;
    if (p.kind === "mesh" || p.kind === "comet" || p.id === "saturn") {
      const g = c2.createRadialGradient(N2 / 2, N2 / 2, N2 * 0.36, N2 / 2, N2 / 2, N2 * 0.5);
      g.addColorStop(0, "#000");
      g.addColorStop(1, "#0000");
      c2.globalCompositeOperation = "destination-in";
      c2.fillStyle = g;
      c2.fillRect(0, 0, N2, N2);
    } else {
      c2.globalCompositeOperation = "destination-in";
      c2.beginPath();
      c2.arc(N2 / 2, N2 / 2, N2 / 2 / m * 1.02, 0, 7);
      c2.fill();
    }
    return { e, w: 1 / m, box: 0 };
  }
  function compare(on) {
    var _a2;
    $("cmp").hidden = !on;
    $("sizes").ariaPressed = !!on;
    if (!on || !place) return;
    const p = place, W = p.photo ? p.photo.w * LY_KM : (p.size || 2 * p.R) * LY_KM, id = known(p, W), [n, K, src, many] = KNOWN[id], im = src && (compare[src] || (compare[src] = Object.assign(new Image(), { src, onload: () => {
      if (!$("cmp").hidden) compare(true);
    } }))), P_ = portrait(p, W), e = $("cmpc"), c2 = e.getContext("2d"), vw = 240, vh = 150;
    e.width = vw * 2;
    e.height = vh * 2;
    c2.setTransform(2, 0, 0, 2, 0, 0);
    const ratio = W / K, top = 104, big_ = Math.max(W, K), wide = (P_ == null ? void 0 : P_.box) ? 150 : top, fit = Math.min(1, 212 / ((W + K) / big_ * wide)), a = W / big_ * wide * fit, b = K / big_ * wide * fit, gap_ = p.kind === "hole" ? 46 : 18, tot = a + b + gap_, x0 = vw / 2 - tot / 2 + a / 2, x1 = vw / 2 + tot / 2 - b / 2, y = 64, dotty = b < 6, dx = Math.max(x1, 30), mark2 = (x, y2) => {
      c2.beginPath();
      c2.arc(x, y2, 1.6, 0, 7);
      c2.fillStyle = "#ffe9a8";
      c2.fill();
    };
    if (P_) {
      const s = a / P_.w, hh = s * P_.e.height / P_.e.width;
      if (a < 3) mark2(x0, y);
      else c2.drawImage(P_.e, x0 - s / 2, y - hh / 2, s, hh);
    }
    if (dotty) {
      mark2(dx, y);
      c2.beginPath();
      c2.arc(dx, y, 8, 0, 7);
      c2.strokeStyle = "#ffb9c5";
      c2.lineWidth = 1.2;
      c2.stroke();
    } else if (id === "gap") {
      mark2(x1 - b / 2, y);
      mark2(x1 + b / 2, y);
      c2.setLineDash([3, 4]);
      c2.beginPath();
      c2.moveTo(x1 - b / 2 + 4, y);
      c2.lineTo(x1 + b / 2 - 4, y);
      c2.strokeStyle = "#ffe9a8";
      c2.stroke();
      c2.setLineDash([]);
    } else if (id === "esb") {
      c2.fillStyle = "#c3c9ea";
      for (const [u, v0, v1] of [[0.13, 0, 0.62], [0.09, 0.6, 0.8], [0.045, 0.79, 0.87], [0.012, 0.86, 1]]) c2.fillRect(x1 - b * u, y + b / 2 - b * v1, b * u * 2, b * (v1 - v0));
    } else if (id === "town") {
      c2.fillStyle = "#c3c9ea";
      c2.fillRect(x1 - b / 2, y - 1.5, b, 3);
      c2.fillRect(x1 - b / 2, y - 5, 1.5, 10);
      c2.fillRect(x1 + b / 2 - 1.5, y - 5, 1.5, 10);
    } else if ((im == null ? void 0 : im.complete) && im.width) {
      const f = im.width > im.height ? 1 : im.height / im.width;
      c2.globalCompositeOperation = "lighten";
      const z = ((_a2 = compare.fit) == null ? void 0 : _a2[src]) || 1;
      c2.drawImage(im, x1 - b * z / 2, y - b * z * f / 2 * (im.height / im.width) / f, b * z, b * z * im.height / im.width);
      c2.globalCompositeOperation = "source-over";
    }
    const num = (v) => v >= 100 ? (+v.toPrecision(2)).toLocaleString("en-US") : v >= 10 ? Math.round(v) : +v.toFixed(1);
    $("cmpa").textContent = p.n;
    $("cmpb").textContent = n;
    $("cmps").textContent = id === "gap" ? ratio > 1.15 ? `${num(ratio)} times the gap to the next star` : ratio < 0.87 ? `The gap is ${num(1 / ratio)} times wider` : "About the same" : ratio > 1.15 ? `${num(ratio)} ${many} side by side` + (b < 0.8 ? ". Even this dot is too big" : "") : ratio < 0.87 ? `${num(1 / ratio)} of these would fit across ${n.replace("Our", "our")}` : "About the same size";
  }
  function chooseBar() {
    var _a2;
    $("stops").hidden = $("turn").hidden = !cz;
    $("zgo").hidden = !(cz == null ? void 0 : cz.p);
    $("trip").hidden = !!side;
    $("spots").hidden = !place;
    $("sizes").hidden = !place || place.kind === "view";
    $("home").hidden = (place == null ? void 0 : place.id) !== "earth";
    $("lhere").hidden = !["moon", "mars"].includes(place == null ? void 0 : place.id) && !INSIDE[place == null ? void 0 : place.id];
    $("lhere").textContent = ((_a2 = INSIDE[place == null ? void 0 : place.id]) == null ? void 0 : _a2[1]) || "Land here";
    $("visit").ariaPressed = !!place && mode === "fly";
    $("fly").ariaPressed = !!cz;
    $("find").hidden = mode !== "look" && !side;
    tripWords();
  }
  function choose(id) {
    chosen = id || null;
    $("find").value = id || "";
    if (!id) {
      dirty = true;
      return;
    }
    lock = true;
    setup();
    if (mode === "look") {
      const v = app(hor, app(precess(yrsJ()), centre(id, years)));
      under = v[2] < 0;
      if (fov > 85) fov = 85;
      figCard(id);
    } else {
      fromSide(id);
    }
    dirty = true;
  }
  function track() {
    if (mode === "look" && chosen && lock) {
      clock();
      under = app(hor, app(precess(yrsJ()), centre(chosen, years)))[2] < 0;
    }
  }
  function fromSide(id) {
    setMode("fly", true);
    chosen = id;
    const L = FIG[id].ids.filter((i) => !(S[i][9] & 2)).map((i) => len(S[i])).sort((a, b2) => a - b2), d = L[L.length >> 1], dir = centre(id, years);
    focus = mul(dir, d * 0.62);
    side = id;
    chooseBar();
    D = d * 0.64;
    const b = basis(D * 1.6), v = app(b, dir);
    yaw = Math.atan2(v[1], v[0]);
    pitch = Math.asin(v[2]);
    glide = { t: 0, ms: still ? 1 : 5200, yaw: [yaw, yaw + 1.35], pitch: [pitch, pitch * 0.25 + 0.22], D: [D, d * 1.75] };
    figCard(id);
    dirty = true;
  }
  let event_ = null;
  Watch.speed = () => speed;
  Watch.touched = () => touched;
  Watch.visit = (id, on) => on ? see("@" + on) : goTo(PL[id]);
  $("watch").onclick = () => gallery("watch");
  let landing = null;
  Land.speed = () => speed;
  Land.touched = () => shown - 6e3;
  Land.all = () => gallery("land");
  Watch.all = () => gallery("watch");
  Ride.all = () => gallery("size");
  Beam.all = () => gallery("beam");
  $("find").onclick = () => gallery("find");
  Land.leave = (id) => goTo(PL[id], true);
  function land(id) {
    const s = Land.SITES[id];
    tour = null;
    tripWords();
    if (mode === "fly" && (place == null ? void 0 : place.id) === s.of && !hop && !still) {
      visitSpot(...s.at);
      landing = id;
    } else {
      landing = id;
      setMode("land");
    }
  }
  function setMode(m, quiet2) {
    endGuide();
    mode = m;
    slid = [0, 0];
    compare(false);
    if (cz) {
      cz = null;
      unline();
    }
    for (const [b, k] of [["look", "look"], ["size", "size"], ["beam", "beam"], ["land", "land"], ["watch", "watch"]]) $(b).ariaPressed = k === m;
    $("lookbar").hidden = m !== "look";
    $("flybar").hidden = m !== "fly";
    if (m === "size") Ride.show(!Ride.s.t);
    else Ride.hide();
    if (m === "beam") Beam.show();
    else Beam.hide();
    if (m === "land") Land.show(landing);
    else Land.hide();
    if (m === "watch") Watch.show(event_);
    else Watch.hide();
    event_ = null;
    landing = null;
    $("stage").classList.toggle("riding", m === "size" || m === "beam" || m === "land" || m === "watch");
    trip = glide = null;
    heading = 1;
    focus = [0, 0, 0];
    roll = 0;
    cz = side = place = hop = tour = null;
    $("card").hidden = true;
    star = null;
    dip = null;
    paceOff();
    size();
    if (m === "fly" && !quiet2) {
      board();
      if (!still) trip = {};
    }
    if (m === "look") under = false;
    chooseBar();
    size();
    words();
    dirty = true;
  }
  function far_() {
    var _a2;
    if (cz) {
      $("far").value = cz.t / cz.end;
      $("far").ariaLabel = "Along the zoom out";
      $("far").setAttribute("aria-valuetext", cz.now.n);
      $("dist").textContent = cz.now.n;
      $("note").textContent = far(len(add(cz.eye, PL.earth.pos, -1))) + " from home";
      if (!trip) tripWords();
      return;
    }
    const ph = (place == null ? void 0 : place.photo) && !hop, ball_ = place && !place.photo && place.kind !== "hole" && place.kind !== "view" && !hop, wide = ph ? w * LY() : (_a2 = hop == null ? void 0 : hop.s) != null ? _a2 : ball_ ? D - place.R : D, q = ph && reach(place);
    $("far").value = ph ? Math.log(D / q.lo) / Math.log(q.hi / q.lo) : (place == null ? void 0 : place.kind) === "mesh" ? Math.log(D / place.min) / Math.log(60) : toS(D);
    $("far").setAttribute("aria-valuetext", far(wide));
    $("far").ariaLabel = ph ? "Zoom" : "Distance from home";
    $("dist").textContent = far(wide);
    $("note").textContent = side ? "looking sideways at " + FIG[side].n : "from home";
    if (place) $("note").textContent = hop ? "on the way to " + place.n : place.photo ? "wide" : place.kind === "view" ? "from the middle" : (D < place.R * 1.5 && place.kind !== "hole" ? "above " : "from ") + place.n;
    if (!trip) tripWords();
  }
  function words() {
    clock();
    const pl = city || `${Math.abs(lat).toFixed(0)}° ${lat < 0 ? "south" : "north"}, ${Math.abs(lon).toFixed(0)}° ${lon < 0 ? "west" : "east"}`, day = app(hor, app(precess(yrsJ()), mul(planet("Earth", jd), -1)))[2] > -0.1;
    $("where").textContent = `${pl}, ${(/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}${day ? ". Daylight switched off" : ""}`;
  }
  function aim() {
    const m = $("card").querySelector(".more"), on = m && !m.hidden && !$("card").hidden;
    const a = w > 700 ? [on ? w * 0.1 : 0, 16] : [0, on ? 110 : 40];
    if (slid[0] || slid[1]) {
      shove(0, 0);
      a[0] += slid[0];
      a[1] += slid[1];
    }
    return a;
  }
  $("look").onclick = () => {
    if (mode !== "look") {
      setMode("look");
      fov = 85;
      chosen = best();
      lock = true;
      track();
      dirty = true;
    }
  };
  $("fly").onclick = () => {
    if (!cz) setMode("fly");
  };
  $("size").onclick = () => {
    if (mode !== "size") setMode("size");
  };
  Ride.speed = () => speed;
  Ride.has = (id) => !!PL[id];
  Ride.visit = (id) => goTo(PL[id]);
  Ride.touched = () => touched;
  $("beam").onclick = () => {
    if (mode !== "beam") setMode("beam");
  };
  Beam.speed = () => speed;
  Beam.has = Ride.has;
  Beam.visit = Ride.visit;
  Beam.touched = Ride.touched;
  $("land").onclick = () => gallery("land");
  $("lhere").onclick = () => INSIDE[place.id] ? see(INSIDE[place.id][0]) : land(place.id === "moon" ? "a11" : "airey");
  $("visit").onclick = () => gallery();
  $("explore").onclick = () => {
    $("explore").blur();
    const k = lastList();
    k ? gallery(k) : menu_();
  };
  const menu_ = () => {
    var _a2;
    const at_2 = guide ? "trips" : mode === "fly" ? cz ? "fly" : "visit" : mode;
    for (const b of $("dmenu").querySelectorAll(".menu button")) {
      if (b.id === at_2) b.ariaCurrent = "location";
      else b.removeAttribute("aria-current");
    }
    $("dmenu").showModal();
    (_a2 = $(at_2)) == null ? void 0 : _a2.focus({ preventScroll: true });
    $("dmenu").scrollTop = 0;
  };
  $("dmenu").addEventListener("click", (e) => {
    if (e.target === $("dmenu") || e.target.closest("button")) $("dmenu").close();
  }, true);
  let last_ = "pillars";
  function see(id) {
    const q = id.slice(1);
    if (id[0] === "@") {
      if (mode === "land") Land.show(q);
      else {
        landing = q;
        setMode("land");
      }
    } else if (id[0] === "!") {
      if (mode === "watch") Watch.show(q);
      else {
        event_ = q;
        setMode("watch");
      }
    } else goTo(PL[id]);
  }
  let guide = null, led = false;
  function endGuide() {
    if (!guide || led) return;
    guide = null;
    $("guide").hidden = true;
    document.body.classList.remove("led");
  }
  function step(i) {
    const T = guide.trip, [id, x] = T.s[i];
    guide.i = i;
    guide.t = 0;
    $("gname").textContent = `${T.n}${/\?$/.test(T.n) ? "" : ","} ${i + 1} of ${T.s.length}`;
    $("gnext").style.setProperty("--p", 0);
    $("gsub").textContent = " " + x;
    $("gnext").textContent = i + 1 < T.s.length ? "Next stop" : "Pick another trip";
    $("gback").hidden = !i;
    $("guide").hidden = false;
    document.body.classList.add("led");
    led = true;
    try {
      tour = null;
      see(id);
    } finally {
      led = false;
    }
  }
  $("gnext").onclick = () => {
    if (guide.i + 1 < guide.trip.s.length) step(guide.i + 1);
    else gallery("trips");
  };
  $("gback").onclick = () => step(guide.i - 1);
  $("gend").onclick = endGuide;
  $("trips").onclick = () => gallery("trips");
  setInterval(() => {
    if (!guide) return;
    const film = mode === "watch", n = film ? Watch.s : null;
    if (film) $("gsub").textContent = " " + (n.T > 0.15 ? $("wname").textContent + $("wsub").textContent : guide.trip.s[guide.i][1]);
    const end = guide.i + 1 >= guide.trip.s.length, held = still || document.hidden || document.querySelector("dialog[open]") || performance.now() - touched < 4e3, ok = mode === "fly" ? place && !hop && !glide : film ? n.ready && n.T >= 1 : true;
    if (!end && !held && ok) guide.t += 0.25 * Math.sqrt(speed);
    const need = film ? 4 : mode === "land" ? 16 : 11, p = Math.min(1, guide.t / need);
    $("gnext").style.setProperty("--p", end || still ? 1 : film ? n.ready ? 0.9 * n.T + 0.1 * p : 0 : p);
    if (p >= 1 && !end) step(guide.i + 1);
  }, 250);
  const MORE = "a11 a14 a17 rock airey sajama first spirit deep cliffs percy rings fall dino moon birth nova holes torn crash web look size".split(" ");
  function pictureOf(el, id) {
    const s = el.style;
    if (/^[@!*]/.test(id)) {
      const k2 = MORE.indexOf(id.slice(1));
      s.background = `#0d1540 url(thumb/more.webp) ${k2 % 5 / 4 * 100}% ${Math.floor(k2 / 5) / 4 * 100}%/500% 500%`;
      return el;
    }
    const k = PLACES.indexOf(PL[id]), R = Math.ceil(PLACES.length / 10);
    s.background = k < 0 ? "#0d1540" : `#0d1540 url(thumb/all.jpg) ${k % 10 / 9 * 100}% ${Math.floor(k / 10) / (R - 1) * 100}%/1000% ${R * 100}%`;
    return el;
  }
  function drawn(id) {
    const e = document.createElement("canvas"), c2 = e.getContext("2d"), m = centre(id, years), E = unit(cross([0, 0, 1], m)), U = cross(m, E), at2 = {};
    let r = 0.05;
    e.width = 320;
    e.height = 200;
    for (const i of FIG[id].ids) {
      const v = unit(starAt(S[i], myr())), z = Math.max(0.2, dot(v, m));
      at2[i] = [-dot(v, E) / z, -dot(v, U) / z];
      r = Math.max(r, Math.abs(at2[i][0]) / 1.5, Math.abs(at2[i][1]));
    }
    const k = 82 / r, q = (i) => [160 + at2[i][0] * k, 100 + at2[i][1] * k];
    c2.strokeStyle = "#ff9fb0";
    c2.lineWidth = 2;
    c2.beginPath();
    for (const l of FIG[id].l) l.forEach((i, n) => n ? c2.lineTo(...q(i)) : c2.moveTo(...q(i)));
    c2.stroke();
    c2.fillStyle = "#fff";
    for (const i in at2) {
      c2.beginPath();
      c2.arc(...q(i), 4, 0, 7);
      c2.fill();
    }
    return e;
  }
  const pictured = (o) => {
    var _a2;
    return PL[o.go] ? o.go : { "Our whole solar system": "system" }[o.n] || ((_a2 = PLACES.find((p) => p.n === o.n)) == null ? void 0 : _a2.id) || "system";
  }, ofGroups = (L) => () => L.map(([n, l]) => [n, l.split(" ").map((id) => ({ id, n: id[0] === "@" ? Land.SITES[id.slice(1)].chip : id[0] === "!" ? Watch.EV[id.slice(1)].chip : PL[id].n, pic: id, go: () => {
    tour = null;
    tripWords();
    endGuide();
    see(id);
  } }))]), only = (n) => ofGroups(GROUPS.filter((g) => g[0] === n).map((g) => ["", g[1]]));
  const SCREENS = {
    places: { h: "Where to?", of: ofGroups(GROUPS), now: () => mode === "land" ? "@" + Land.s.id : mode === "watch" ? "!" + Watch.s.id : place == null ? void 0 : place.id },
    land: { h: "Where do you want to stand?", of: only("Stand on the ground"), now: () => mode === "land" && "@" + Land.s.id },
    watch: { h: "What do you want to watch?", of: only("Watch it happen"), now: () => mode === "watch" && "!" + Watch.s.id },
    trips: { h: "Pick a trip", of: () => [["", TRIPS.map((T, i) => ({ id: "t" + i, n: T.n, x: T.x, pic: T.p, go: () => {
      guide = { trip: T };
      step(0);
    } }))]], now: () => guide && "t" + TRIPS.indexOf(guide.trip) },
    size: { h: "How big?", of: () => [["From smallest to biggest", Ride.T.map((o, i) => ({ id: "s" + i, n: o.n, x: o.big, pic: pictured(o), go: () => Ride.pick(i) }))]], now: () => "s" + Ride.at },
    beam: { h: "How far?", of: () => [["From nearest to farthest", Beam.T.map((o, i) => ({ id: "b" + i, n: o.n, x: o.big, pic: pictured(o), go: () => Beam.pick(i) }))]], now: () => "b" + Beam.at },
    out: { h: "Zoom out to where?", of: () => [["From nearest to farthest", cz.ways.map((a, i) => {
      var _a2;
      return { id: "z" + i, n: a.n, pic: ((_a2 = a.p) == null ? void 0 : _a2.id) || { "Solar system": "system", "Milky Way": "milky", "Galaxy clusters": "web", Everything: "all" }[a.n], go: () => skipTo(i) };
    })]], now: () => "z" + cz.i },
    find: { h: "Find a constellation", of: () => {
      const L = F.filter((f) => f.n !== "Serpens Cauda").sort((a, b) => a.n.localeCompare(b.n)).map((f) => ({ id: f.id, n: f.n, draw: 1, up: upNow(f.id) > 0.05, go: () => choose(f.id) }));
      return [["In the sky right now", L.filter((o) => o.up)], ["Below the ground right now", L.filter((o) => !o.up)]];
    }, now: () => chosen }
  };
  let screen_ = "", list_ = "";
  const lastList = () => {
    const has = (k) => k && SCREENS[k] && (k !== "out" || cz) && { size: mode === "size", beam: mode === "beam", find: mode === "look" }[k] !== false && SCREENS[k].now() && SCREENS[k].of().some((g) => g[1].some((o) => o.id === SCREENS[k].now()));
    return has(list_) ? list_ : !list_ && !guide ? "" : guide ? "trips" : mode === "watch" ? "watch" : mode === "land" ? "land" : mode === "fly" && place ? "places" : "";
  };
  function gallery(kind) {
    const k = SCREENS[kind] ? kind : "places", X = SCREENS[k];
    $("dallh").textContent = X.h;
    list_ = k;
    if (screen_ !== k || k === "find" || k === "out") {
      screen_ = k;
      $("all").replaceChildren(...X.of().flatMap(([n, l]) => {
        if (!l.length) return [];
        const t = document.createElement("h3"), g = document.createElement("div");
        t.textContent = n;
        t.hidden = !n;
        g.className = "grid";
        g.append(...l.map((o) => {
          const b = act("", () => {
            $("dall").close();
            o.go();
          }), e = o.draw ? drawn(o.id) : pictureOf(document.createElement("i"), o.pic);
          b.append(e, o.n);
          if (o.x) {
            const x = document.createElement("small");
            x.textContent = o.x;
            b.append(x);
          }
          b.dataset.id = o.id;
          return b;
        }));
        return [t, g];
      }));
    }
    if (!$("dall").open) $("dall").showModal();
    let now_ = null;
    const here2 = X.now();
    for (const b of $("all").querySelectorAll("button")) {
      if (b.dataset.id === here2) {
        b.ariaCurrent = "location";
        now_ = b;
      } else b.removeAttribute("aria-current");
    }
    if (now_) {
      now_.focus({ preventScroll: true });
      now_.scrollIntoView({ block: "center" });
    } else $("dall").scrollTop = 0;
  }
  for (const [k, id] of [["visit", "pillars"], ["trips", "!birth"], ["watch", "!holes"], ["land", "@airey"], ["look", "*look"], ["size", "*size"], ["beam", "voyager"], ["fly", "milky"]]) pictureOf($(k).querySelector("i"), id);
  $("tomenu").onclick = () => {
    $("dall").close();
    menu_();
  };
  for (const i of ["look", "size", "beam", "fly"]) $(i).addEventListener("click", () => {
    list_ = "";
  });
  $("dice").onclick = () => {
    const L = [...$("all").querySelectorAll("button:not([aria-current])")].filter((b) => b.dataset.id !== "earth");
    L[Math.floor(Math.random() * L.length)].click();
  };
  $("done4").onclick = () => $("dall").close();
  $("dall").onclick = (e) => {
    if (e.target === $("dall")) $("dall").close();
  };
  $("sizes").onclick = () => compare($("cmp").hidden);
  $("cmp").onclick = () => compare(false);
  const roll_ = (bar, b) => {
    if (performance.now() - (bar.used || -1e9) > 5e3) bar.scrollTo({ left: b.offsetLeft - 110, behavior: still ? "auto" : "smooth" });
  };
  for (const bar of [$("spots"), $("stops")]) {
    let from = null, went = 0;
    const busy = () => {
      bar.used = performance.now();
    };
    bar.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        bar.scrollLeft += e.deltaY * (e.deltaMode ? 30 : 1);
      }
      busy();
    }, { passive: false });
    bar.addEventListener("touchmove", busy, { passive: true });
    bar.addEventListener("pointerdown", (e) => {
      went = 0;
      if (e.pointerType === "mouse" && !e.button) from = [e.clientX, bar.scrollLeft];
    });
    addEventListener("pointermove", (e) => {
      if (!from) return;
      const d = e.clientX - from[0];
      went = Math.max(went, Math.abs(d));
      if (went > 5) {
        bar.scrollLeft = from[1] - d;
        bar.classList.add("drag");
        busy();
      }
    });
    addEventListener("pointerup", () => {
      from = null;
      bar.classList.remove("drag");
    });
    bar.addEventListener("click", (e) => {
      if (went > 5) {
        e.stopPropagation();
        e.preventDefault();
        went = 0;
      } else bar.used = -1e9;
    }, true);
    bar.addEventListener("dragstart", (e) => e.preventDefault());
  }
  $("spots").replaceChildren(Object.assign(act("See all", () => gallery()), { className: "go" }), ...PLACES.map((p) => {
    const b = act(p.n, () => {
      tour = null;
      tripWords();
      goTo(p);
    });
    b.dataset.id = p.id;
    return b;
  }));
  $("far").oninput = (e) => {
    endTrip();
    glide = null;
    if (cz) {
      cz.t = +e.target.value * cz.end;
      cz.o = [0, 0];
      return cruise(0);
    }
    if ((place == null ? void 0 : place.photo) && !hop) {
      tour = settle = null;
      tripWords();
      const q = reach(place);
      return zoomAt(q.lo * (q.hi / q.lo) ** +e.target.value);
    }
    if (place) {
      if (hop == null ? void 0 : hop.p) {
        hop.t = 1;
        viaStep(0);
        return;
      }
      hop = tour = null;
      focus = place.pos;
      gk = solarK(place);
      setup();
      D = place.kind === "mesh" ? place.min * 60 ** +e.target.value : Math.max(floor_(), toD(+e.target.value));
      far_();
      dirty = true;
      return;
    }
    D = toD(+e.target.value);
    far_();
    dirty = true;
  };
  const SPEED = [0.25, 0.5, 1, 1.5, 2, 4, 8];
  let speed = 1, heading = 1;
  function setSpeed(v) {
    speed = SPEED.includes(v) ? v : 1;
    for (const e of document.querySelectorAll(".spd b")) e.textContent = speed + "×";
    for (const b of $("pace").children) b.ariaPressed = +b.dataset.v === speed;
    store.set("pace", speed);
  }
  $("pace").replaceChildren(...SPEED.map((v) => {
    const b = act(v + "×", () => {
      setSpeed(v);
      paceOff();
    });
    b.dataset.v = v;
    return b;
  }));
  const paceOff = () => {
    if ($("pace").hidden) return;
    const f = $("pace").contains(document.activeElement);
    $("pace").hidden = true;
    for (const e of document.querySelectorAll(".spd")) {
      if (f && e.ariaExpanded === "true") e.focus({ preventScroll: true });
      e.ariaExpanded = false;
    }
  };
  for (const e of document.querySelectorAll(".spd")) e.onclick = () => {
    if (!$("pace").hidden) return paceOff();
    $("pace").hidden = false;
    e.ariaExpanded = true;
    $("pace").style.bottom = $("stage").getBoundingClientRect().bottom - e.getBoundingClientRect().top + 6 + "px";
  };
  addEventListener("pointerdown", (e) => {
    if (!e.target.closest("#pace,.spd")) paceOff();
  }, true);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") paceOff();
  });
  function tripWords() {
    $("trip").textContent = place ? tour ? "Stop tour" : "Grand tour" : trip ? "Pause" : cz && cz.t <= 0 ? "Take the trip" : cz && cz.t >= cz.end ? "Play again" : "Keep going";
  }
  function endTrip() {
    trip = null;
    tripWords();
  }
  $("trip").onclick = () => {
    if (place) {
      tour = tour ? null : { wait: 600 };
      return tripWords();
    }
    if (!cz) return;
    if (trip) return endTrip();
    if (heading > 0 && cz.t >= cz.end) cz.t = 0;
    if (heading < 0 && cz.t <= 0) heading = 1;
    trip = {};
    tripWords();
  };
  $("turn").onclick = () => {
    heading = -heading;
    if (!trip) $("trip").click();
  };
  $("zgo").onclick = () => {
    const p = cz == null ? void 0 : cz.p;
    if (p) goTo(p);
  };
  const LEAVE = 5.8, MEET = 2.4, LEG = LEAVE + MEET;
  function face(y, t, k) {
    const b = basis(1, k), f = add(add(mul(b[0], Math.cos(t) * Math.cos(y)), b[1], Math.cos(t) * Math.sin(y)), b[2], Math.sin(t)), x = add(mul(b[0], Math.sin(y)), b[1], -Math.cos(y));
    return { f, x, u: cross(x, f) };
  }
  const LINE = { c: unit(raDec(142, 50)), k: 0.5 };
  function unline() {
    for (const p of PLACES) if (p.line) {
      delete p.line;
      delete p.twist;
      p.pos = spot3(p);
    }
  }
  function board() {
    unline();
    cz = { t: 0, o: [0, 0], veil: {} };
    clock();
    PL.earth.pos = spot3(PL.earth);
    for (const p of PLACES) p.pos = spot3(p);
    const E = PL.earth.pos, away = (p) => len(add(p.pos, E, -1)), tall = w < h, v = app(basis(1, LINE.k), mul(LINE.c, -1)), Y = Math.atan2(v[1], v[0]), T = Math.asin(v[2]), F2 = face(Y, T, LINE.k);
    const near2 = ["moon", "mercury", "sun", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"].map((id) => PL[id]), deep = [PL.betel, PL.orion, PL.butter, PL.pillars, PL.gum, PL.casa, PL.sgra, PL.andromeda, PL.cigar, PL.whirl, PL.m87, PL.wheel];
    const seq = [...near2, ...deep].filter(Boolean).map((p) => ({ p, n: p.n, d: away(p) })).concat({ n: "Solar system", d: 0, z: 11e-4 }, { n: "Milky Way", d: 0, z: 125e3 }, { n: "Galaxy clusters", d: 0, z: 22e7 }, { n: "Everything", d: 0, z: 135e9 });
    let side_ = 1;
    cz.y = Y;
    cz.pt = T;
    cz.f = F2;
    cz.ways = [{ p: PL.earth, n: PL.earth.n, d: 0, z: 23e-10, view: true }, ...seq].map((a) => {
      const p = a.p;
      if (!p) return { ...a, view: true };
      const [y, t] = p.id === "moon" ? ((q) => [Math.atan2(q[1], q[0]), Math.asin(q[2])])(app(basis(1, 0), unit(add(p.pos, E, -1)))) : p.photo ? [0, 0] : pose(p), G = face(y, t, solarK(p)), at2 = add(E, LINE.c, a.d);
      if (!p.photo) {
        p.twist = mm(flip([G.x, G.u, G.f]), [F2.x, F2.u, F2.f]);
        p.sunny = unit(mul(p.pos, -1));
      }
      if (p.photo) {
        a.mid = middle(p);
        p.line = add(add(at2, F2.x, -a.mid[0]), F2.u, -a.mid[1]);
        a.z = reach(p).at * 0.3;
      } else if (p.id === "earth") p.line = E;
      else {
        const g = p.R * ({ saturn: 2.5, uranus: 1.5, neptune: 1.5, sun: 1.15, betel: 1.15 }[p.id] || (p.kind === "hole" ? 7 : 1));
        side_ = -side_;
        a.z = (tall ? 2.35 : 1.95) * g;
        p.line = add(add(at2, F2.x, (tall ? 0.3 : 1.3) * g * side_), F2.u, (tall ? 1.25 : 0.3) * g);
      }
      p.pos = p.line;
      return a;
    }).sort((a, b) => a.d + a.z - b.d - b.z);
    cz.end = (cz.ways.length - 1) * LEG;
    $("stops").replaceChildren(Object.assign(act("See all", () => gallery("out")), { className: "go" }), ...cz.ways.map((a, i) => act(a.n, () => skipTo(i))));
    cruise(0);
  }
  function along(i, s) {
    const A = cz.ways[i], B = cz.ways[i + 1], x = Math.max(0, Math.min(1, s / LEG)), h0 = A.d + A.z, h1 = B.d + B.z;
    if (B.view) return A.d + A.z * Math.exp(Math.log((h1 - A.d) / A.z) * smooth(0, 1, x ** 1.35));
    const gap = B.d - A.d, m = 1 - x, za = A.z * Math.exp(Math.log(Math.max(1.5, gap / A.z)) * (0.05 * x + 0.95 * Math.min(1, x / 0.74) ** 4.4)), zb = B.z * (1 - (Math.exp(Math.min(60, Math.log(1 + gap / B.z) * (0.05 * m + 0.95 * (m / 0.36) ** 1.7))) - 1)), back = Math.max(0, gap + Math.max(zb, -gap)), fore = za / (1 + 0.85 * Math.max(0, za - A.z) / gap), k = 0.3 * Math.max(fore, back), q = Math.max(0, k - Math.abs(fore - back)) / k;
    return A.d + Math.max(fore, back) + q * q * k / 4;
  }
  function cruise(dt) {
    var _a2, _b2, _c2;
    cz.t = Math.max(0, Math.min(cz.end, cz.t + dt));
    const i = Math.min(cz.ways.length - 2, Math.floor(cz.t / LEG)), s = cz.t - i * LEG, A = cz.ways[i], B = cz.ways[i + 1], r = along(i, s), W = smooth(0.62, 0.8, s / LEG), deep = (a) => a.p && !a.p.photo && !a.view ? Math.hypot(r - a.d, a.z * 0.7) : Math.max(Math.abs(r - a.d), a.z * 0.2);
    cz.eye = add(PL.earth.pos, LINE.c, r);
    cz.r = r;
    D = Math.exp(mix(Math.log(deep(A)), Math.log(deep(B)), W));
    gk = LINE.k;
    yaw = cz.y;
    pitch = cz.pt;
    roll = 0;
    focus = add(cz.eye, cz.f.f, D);
    if (!ptr.size) cz.o = cz.o.map((v) => Math.abs(v) < 1e-3 ? 0 : v * Math.exp(-Math.abs(dt) * 0.7));
    yaw += cz.o[0];
    pitch += cz.o[1];
    const N2 = W > 0.5 ? B : A;
    cz.p = N2.p;
    cz.now = N2;
    cz.i = W > 0.5 ? i + 1 : i;
    cz.near = [(_a2 = cz.ways[i - 1]) == null ? void 0 : _a2.p, A.p, B.p].filter((p) => p && (p !== PL.earth || r < 1e-5));
    cz.sys = smooth(0, 0.8, (cz.t - (cz.ways.findIndex((a) => a.n === "Solar system") - 0.55) * LEG) / LEG);
    cz.veil = {};
    if (B.p) cz.veil[B.p.id] = smooth(0.12, 0.7, (r - B.d) / B.z);
    if (A.p) cz.veil[A.p.id] = 1;
    if (N2.mid) pan = N2.mid;
    if (B.p) {
      needs(B.p).map(pic);
      if ((_b2 = SHARP[B.p.id]) == null ? void 0 : _b2[1]) packed(B.p.id + "-4_0_0").catch(() => {
      });
    }
    const C = (_c2 = cz.ways[i + 2]) == null ? void 0 : _c2.p;
    if (C && s > 2) needs(C).map(pic);
    if (cz.i !== cz.was) {
      cz.was = cz.i;
      const keep = new Set([PL.earth, PL.moon, ...cz.ways.slice(Math.max(0, i - 1), i + 4).map((a) => a.p)].filter(Boolean).flatMap(needs));
      for (const n in pics) if (!keep.has(n) && pics[n]) drop(n);
      [...$("stops").querySelectorAll("button:not(.go)")].forEach((b, j) => {
        b.ariaPressed = j === cz.i;
        if (j === cz.i) roll_($("stops"), b);
      });
      $("zgo").hidden = !cz.p;
    }
    far_();
    dirty = true;
  }
  function travel(dt) {
    if (!cz) return;
    cruise(dt / 1e3 * speed * heading);
    if (heading > 0 ? cz.t >= cz.end : cz.t <= 0) {
      touched = performance.now();
      endTrip();
      heading = 1;
    }
  }
  function skipTo(i) {
    draw();
    fadeFrom();
    cz.t = i * LEG;
    cz.o = [0, 0];
    slid = [0, 0];
    cruise(0);
    tripWords();
  }
  $("city").replaceChildren(...[["", "Pick a city"], ...CITY.map((k) => [k[0], k[0]])].map(([v, t]) => {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = t;
    return o;
  }));
  function map() {
    const m = $("globe"), g = m.getContext("2d"), W = m.width, H = m.height;
    g.fillStyle = "#25469c";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#8fc98a";
    for (const L of FLAT) for (const o of [-180, 180, 540]) {
      g.beginPath();
      for (let i = 0; i < L.length; i += 2) g.lineTo((L[i] + o) / 360 * W, (90 - L[i + 1]) / 180 * H);
      g.fill();
    }
    const x = (lon + 180) / 360 * W, y = (90 - lat) / 180 * H;
    g.beginPath();
    g.arc(x, y, 13, 0, 7);
    g.fillStyle = "#ff9fb0";
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = "#fff";
    g.stroke();
  }
  function moved() {
    store.set("place", JSON.stringify([lat, lon, city]));
    $("city").value = CITY.some((k) => k[0] === city) ? city : "";
    map();
    if (chosen && mode === "look") choose(chosen);
    words();
    if (cz) {
      const t = cz.t;
      board();
      cruise(t);
    } else if (place && !hop && len(place.pos) < 0.01) {
      const p = place, was = p.pos;
      clock();
      PL.earth.pos = spot3(PL.earth);
      p.pos = spot3(p);
      focus = add(focus, add(p.pos, was, -1));
      if (p.id === "earth") {
        roll = 0;
        [yaw, pitch] = pose(p);
      }
    }
    dirty = true;
  }
  $("globe").onclick = (e) => {
    const r = $("globe").getBoundingClientRect();
    lon = (e.clientX - r.left) / r.width * 360 - 180;
    lat = Math.max(-89.9, Math.min(89.9, 90 - (e.clientY - r.top) / r.height * 180));
    city = "";
    moved();
  };
  $("city").onchange = (e) => {
    const k = CITY.find((k2) => k2[0] === e.target.value);
    if (k) {
      [city, lat, lon] = k;
      moved();
    }
  };
  const whereAmI = () => {
    $("city").value = CITY.some((k) => k[0] === city) ? city : "";
    $("town").value = "";
    $("found").replaceChildren();
    map();
    $("oops").hidden = true;
    $("dplace").showModal();
    towns();
  };
  $("place").onclick = $("spot").onclick = $("home").onclick = whereAmI;
  let list = null, listing = null;
  const plain = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\bsaint\b/g, "st").replace(/\bmount\b/g, "mt").replace(/\bfort\b/g, "ft").replace(/[^a-z0-9]/g, "");
  const STATE = Object.fromEntries("AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,DC District of Columbia,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,PR Puerto Rico,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming".split(",").map((t) => [t.slice(0, 2), plain(t.slice(3))]));
  const towns = () => listing || (listing = fetch("towns.json").then((r) => {
    if (!r.ok) throw r.status;
    return r.json();
  }).then((t) => {
    list = t.split("\n").map((l) => {
      const [n, st, a, o, p, z] = l.split("|");
      let pre = "";
      return { n, st, k: plain(n), lat: a / 100, lon: o / 100, p: +p, z: z ? z.split(" ").map((v) => v.length > 2 ? (pre = v.slice(0, 3), v) : pre + v) : [] };
    });
    hunt();
  }).catch(() => {
    listing = null;
    $("found").textContent = "The town list didn’t load. Pick a city or tap the map.";
  }));
  function look_(q) {
    q = q.trim();
    if (/^\d{3,5}(-\d*)?$/.test(q)) {
      const z = q.slice(0, 5);
      return list.filter((t) => t.z.some((v) => v.startsWith(z))).sort((a, b) => b.p - a.p).slice(0, 5);
    }
    const k = plain(q);
    if (k.length < 2) return [];
    const out = [];
    for (const t of list) {
      const full = STATE[t.st] || "", s = t.st.toLowerCase();
      let v = t.k === k ? 3 : t.k.startsWith(k) ? 1 : 0;
      if (k.startsWith(t.k) && k.length > t.k.length) {
        const rest = k.slice(t.k.length);
        if (rest === s) v = 4;
        else if (full.startsWith(rest)) v = Math.max(v, 2.5);
      }
      if (v) out.push([v * 1.2 + Math.log10(t.p + 1), t]);
    }
    return out.sort((a, b) => b[0] - a[0]).slice(0, 5).map((a) => a[1]);
  }
  function hunt() {
    const q = $("town").value;
    if (!q.trim()) return $("found").replaceChildren();
    if (!list) {
      $("found").textContent = "Loading towns…";
      towns();
      return;
    }
    const L = look_(q).filter((t, i, A) => A.findIndex((o) => o.n === t.n && o.st === t.st) === i);
    if (L.length) $("found").replaceChildren(...L.map((t) => act(`${t.n}, ${t.st}`, () => settleIn(t))));
    else $("found").textContent = plain(q).length < 2 ? "" : "No match. Try the ZIP code, or tap the map.";
  }
  function settleIn(t) {
    lat = t.lat;
    lon = t.lon;
    city = `${t.n}, ${t.st}`;
    $("town").value = city;
    $("found").replaceChildren();
    $("town").blur();
    moved();
  }
  $("town").oninput = hunt;
  $("town").onkeydown = (e) => {
    var _a2;
    if (e.key === "Enter") {
      e.preventDefault();
      (_a2 = $("found").querySelector("button")) == null ? void 0 : _a2.click();
    }
  };
  const may = (_c = (_b = (_a = document.permissionsPolicy || document.featurePolicy) == null ? void 0 : _a.allowsFeature) == null ? void 0 : _b.call(_a, "geolocation")) != null ? _c : true;
  $("gps").hidden = !navigator.geolocation || !may;
  $("gps").onclick = () => {
    $("oops").hidden = true;
    navigator.geolocation.getCurrentPosition((p) => {
      lat = +p.coords.latitude.toFixed(2);
      lon = +p.coords.longitude.toFixed(2);
      city = "Your location";
      $("town").value = "";
      $("found").replaceChildren();
      moved();
    }, () => {
      $("oops").hidden = false;
    }, { maximumAge: 6e5, timeout: 12e3 });
  };
  $("info").onclick = () => $("dinfo").showModal();
  $("done1").onclick = () => $("dplace").close();
  $("done3").onclick = () => $("dinfo").close();
  for (const d of document.querySelectorAll("dialog")) d.onclick = (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  };
  const ptr = /* @__PURE__ */ new Map();
  let moved_ = 0, pinch = 0, hold = null, lastMove = 0;
  const flatView = () => mode === "fly" && (place == null ? void 0 : place.photo) && !hop, let_go = () => {
    handled = performance.now();
    if (tour) {
      tour = null;
      tripWords();
    }
    settle = null;
  };
  ov.onpointerdown = (e) => {
    ov.setPointerCapture(e.pointerId);
    ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.size === 1) moved_ = 0;
    pinch = 0;
    hold = null;
    pushed = [0, 0];
    grab = null;
    if (ptr.size === 1 && isBall()) {
      const r = ov.getBoundingClientRect();
      setup();
      const b = under3(e.clientX - r.left, e.clientY - r.top);
      if (b) grab = app(flip(M), b);
    }
  };
  ov.onpointermove = (e) => {
    const p = ptr.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1];
    ptr.set(e.pointerId, [e.clientX, e.clientY]);
    moved_ += Math.abs(dx) + Math.abs(dy);
    if (ptr.size === 2) {
      const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (flatView()) {
        const r2 = ov.getBoundingClientRect(), m = [(a[0] + b[0]) / 2 - r2.left, (a[1] + b[1]) / 2 - r2.top];
        let_go();
        if (pinch) {
          slide(pan[0] - (m[0] - hold[0]) * LY(), pan[1] + (m[1] - hold[1]) * LY());
          zoomAt(D * pinch / d, ...m);
        }
        hold = m;
        pinch = d;
        return;
      }
      const r = ov.getBoundingClientRect(), mx = (a[0] + b[0]) / 2 - r.left, my = (a[1] + b[1]) / 2 - r.top;
      if (pinch && mode !== "look" && hold && !hop) shove(mx - hold[0], my - hold[1]);
      hold = [mx, my];
      grab = null;
      if (pinch) zoom(pinch / d, mx, my);
      handled = performance.now();
      pinch = d;
      return;
    }
    if (moved_ < 6) return;
    if (e.pointerType === "mouse" && (e.shiftKey || e.buttons & 2) && !flatView() && mode === "fly" && !hop) {
      handled = performance.now();
      return shove(dx, dy);
    }
    if (mode === "look") {
      if (dip) return;
      lock = false;
      const k = 57.3 / sc;
      az -= dx * k / Math.max(0.3, Math.cos(alt * RAD));
      alt = Math.max(-89, Math.min(89, alt + dy * k));
    } else {
      if (hop) return;
      if (flatView()) {
        let_go();
        const u = LY(), n = performance.now(), g2 = Math.max(8, n - lastMove);
        lastMove = n;
        pushed = [mix(pushed[0], dx / g2, 0.5), mix(pushed[1], dy / g2, 0.5)];
        return slide(pan[0] - dx * u, pan[1] + dy * u);
      }
      handled = performance.now();
      if (glide == null ? void 0 : glide.yaw) glide = null;
      const g = place && !place.photo ? Math.min(6e-3, 1.25 * (D - place.R) / place.R / sc) : 6e-3;
      if (isBall()) {
        const r = ov.getBoundingClientRect();
        pull(e.clientX - r.left, e.clientY - r.top, dx, dy);
      } else if (place) spin(dx * g, -dy * g);
      else if (cz) {
        cz.o[0] += dx * g;
        cz.o[1] = Math.max(-1.2, Math.min(1.2, cz.o[1] - dy * g));
        cruise(0);
      } else {
        yaw += dx * g;
        pitch = Math.max(-1.5, Math.min(1.5, pitch - dy * g));
      }
    }
    dirty = true;
  };
  ov.oncontextmenu = (e) => e.preventDefault();
  let slid = [0, 0];
  function shove(dx, dy) {
    const b = place && !place.photo ? pxOf(place) * 0.9 : 0, m = [w * 0.42 + b, h * 0.42 + b], was = slid;
    slid = [Math.max(-m[0], Math.min(m[0], slid[0] + dx)), Math.max(-m[1], Math.min(m[1], slid[1] - dy))];
    off = [off[0] + slid[0] - was[0], off[1] + slid[1] - was[1]];
    dirty = true;
  }
  ov.onpointerup = ov.onpointercancel = (e) => {
    ptr.delete(e.pointerId);
    pinch = 0;
    grab = null;
    if (performance.now() - lastMove > 70 || still) pushed = [0, 0];
    if (e.type === "pointerup" && moved_ < 6 && !ptr.size) tap(e);
  };
  function under_(x, y) {
    setup();
    const a = (x - w / 2 - off[0]) / sc, b = (h / 2 - off[1] - y) / sc, q = (a * a + b * b) / 4, z = (1 - q) / (1 + q), v = app(flip(hor.V), [a * (1 + z) / 2, b * (1 + z) / 2, z]);
    return [Math.atan2(v[0], v[1]) / RAD, Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD];
  }
  let grab = null;
  const isBall = () => place && !place.photo && place.kind !== "hole" && place.kind !== "view" && !hop && mode === "fly";
  function under3(x, y) {
    const d = unit([(x - w / 2 - off[0]) / sc, (h / 2 - off[1] - y) / sc, 1]), b = d[2] * D, q = b * b - D * D + place.R * place.R;
    if (q < 0) return null;
    const t = b - Math.sqrt(q);
    return mul(add(mul(d, t), [0, 0, D], -1), 1 / place.R);
  }
  function aim_(x, f) {
    f = unit(f);
    const v = app(basis(D), f);
    yaw = Math.atan2(v[1], v[0]);
    pitch = Math.asin(Math.max(-1, Math.min(1, v[2])));
    const n = face(yaw, pitch, gk);
    roll = Math.atan2(dot(x, n.u), dot(x, n.x));
    dirty = true;
  }
  function pull(x, y, dx, dy) {
    setup();
    const b = under3(x, y);
    if (!b) {
      const g = Math.min(6e-3, 1.25 * (D - place.R) / place.R / sc);
      grab = null;
      return spin(dx * g, -dy * g);
    }
    if (!grab) {
      grab = app(flip(M), b);
      return;
    }
    const a = app(M, grab), k = cross(a, b), n = len(k);
    if (n < 1e-9) return;
    const e = mul(k, 1 / n), t = Math.atan2(n, dot(a, b)), co = Math.cos(t), si = Math.sin(t), Q = (v) => add(add(mul(v, co), cross(e, v), si), e, dot(e, v) * (1 - co)), q = [Q([1, 0, 0]), Q([0, 1, 0]), Q([0, 0, 1])];
    const row = (i) => add(add(mul(M[0], q[0][i]), M[1], q[1][i]), M[2], q[2][i]);
    aim_(row(0), row(2));
    low();
  }
  function around(z, a) {
    setup();
    const co = Math.cos(a), si = Math.sin(a), Q = (v) => add(add(mul(v, co), cross(z, v), si), z, dot(z, v) * (1 - co));
    aim_(Q(M[0]), Q(M[2]));
  }
  function spin(a, b) {
    setup();
    let [x, u, f] = M;
    const f1 = add(mul(f, Math.cos(a)), x, -Math.sin(a)), x1 = add(mul(x, Math.cos(a)), f, Math.sin(a));
    f = add(mul(f1, Math.cos(b)), u, Math.sin(b));
    u = add(mul(u, Math.cos(b)), f1, -Math.sin(b));
    f = unit(f);
    const v = app(basis(D), f);
    yaw = Math.atan2(v[1], v[0]);
    pitch = Math.asin(Math.max(-1, Math.min(1, v[2])));
    const n = face(yaw, pitch, gk);
    roll = Math.atan2(dot(x1, n.u), dot(x1, n.x));
    dirty = true;
  }
  function zoom(k, x = w / 2 + off[0], y = h / 2 - off[1]) {
    if (mode === "look") {
      if (dip) return;
      const g = under_(x, y);
      fov = Math.max(10, Math.min(130, fov * k));
      if (Math.hypot(x - w / 2 - off[0], y - h / 2 + off[1]) > 3) {
        lock = false;
        for (let i = 0; i < 3; i++) {
          const q = under_(x, y);
          az += (g[0] - q[0] + 540) % 360 - 180;
          alt = Math.max(-89, Math.min(89, alt + g[1] - q[1]));
        }
      }
      if (k < 1 && fov < 20) {
        const q = pins.map((o) => [Math.hypot(o.q[0] - x, o.q[1] - y), o]).sort((a, b) => a[0] - b[0])[0];
        if (q && q[0] < Math.min(w, h) * (fov < 11 ? 0.5 : 0.16)) sink(q[1].p);
      }
    } else {
      if (cz) {
        endTrip();
        return cruise(Math.log(k) * 1.6);
      }
      glide = null;
      if (hop) return;
      if (flatView()) {
        let_go();
        return zoomAt(D * k);
      }
      if (tour) {
        tour = null;
        tripWords();
      }
      const base = place ? floor_() : DMIN;
      D = place && D < place.R * 3 ? Math.max(base, place.R + (D - place.R) * k) : Math.max(base, Math.min(DMAX, D * (side || place && D < place.R * 12 ? k : k ** 2.4)));
      far_();
    }
    dirty = true;
  }
  ov.onwheel = (e) => {
    e.preventDefault();
    if (flatView()) {
      let_go();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return slide(pan[0] + e.deltaX * LY(), pan[1]);
      const r = ov.getBoundingClientRect();
      return zoomAt(D * Math.exp(Math.max(-80, Math.min(80, e.deltaY)) * 2e-3), e.clientX - r.left, e.clientY - r.top);
    }
    const z = ov.getBoundingClientRect(), x = e.clientX - z.left, y = e.clientY - z.top;
    if (isBall() && e.deltaY < 0) {
      setup();
      const b = under3(x, y);
      grab = b && app(flip(M), b);
    }
    zoom(Math.exp(Math.max(-80, Math.min(80, e.deltaY)) * 16e-4), x, y);
    if (isBall() && e.deltaY < 0 && grab) {
      handled = performance.now();
      pull(x, y, 0, 0);
      grab = null;
    }
  };
  const hint = (ms) => {
    $("hint").hidden = false;
    clearTimeout(hint.t);
    hint.t = setTimeout(() => {
      $("hint").hidden = true;
    }, ms);
  };
  function tap(e) {
    if (quiet() && mode === "fly" && document.body.classList.contains("clean") | (down_ == null ? void 0 : down_.calm)) {
      $("hint").hidden = true;
      return reveal();
    }
    const r = ov.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let b = null;
    if (place) {
      const q = hits.map(([q2, p]) => [Math.min(Math.hypot(q2[0] - x, q2[1] - 8 - y), p.dive ? Math.hypot(p.mid[0] - x, p.mid[1] - y) / Math.max(1, p.r / 30) : 1e9), p]).sort((a, b2) => a[0] - b2[0])[0];
      if (q && q[0] < 34 && !hop) q[1].land ? land(q[1].land) : q[1].spot ? visitSpot(...q[1].spot) : q[1].dive ? dive(q[1].dive) : goTo(q[1]);
      else if (e.pointerType !== "mouse") settle_();
      return;
    }
    if (dip) return;
    if (mode === "look") {
      const q = pins.map((o) => [Math.min(Math.hypot(o.q[0] - x, o.q[1] - y), Math.hypot((o.q[0] - x) * 0.45, o.q[1] + (o.r === 9 ? 15 : -16) - y)) - o.r, o.p]).sort((a, b2) => a[0] - b2[0])[0];
      if (q && q[0] < 18) return sink(q[1]);
    }
    if (mode === "fly" && (D < 0.3 || D > 1e4)) return;
    S.forEach((s, i) => {
      if (mode === "fly" && s[9] & 2) return;
      const p = starAt(s, myr()), m = mag(s, len(p));
      if (mode === "look" ? m > 6.3 : m > 6.5 && len(p) > 20) return;
      const v = seen(p);
      if (!above(v)) return;
      const q = flat(v);
      if (!q) return;
      const d = Math.hypot(q[0] - x, q[1] - y);
      if (d < 24) {
        const k = d + m * 3;
        if (!b || k < b[0]) b = [k, i];
      }
    });
    if (b) {
      starCard(b[1]);
    }
  }
  addEventListener("keydown", (e) => {
    if (e.target.closest("input,select,dialog")) return;
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (k) {
      e.preventDefault();
      if (mode === "look") {
        lock = false;
        az += k[0] * 5;
        alt = Math.max(-89, Math.min(89, alt + k[1] * 5));
      } else if (flatView()) {
        let_go();
        slide(pan[0] + k[0] * w * 0.12 * LY(), pan[1] + k[1] * h * 0.12 * LY());
      } else if (!hop) {
        const g = place ? 0.1 * Math.min(1, (D - place.R) / place.R) : 0.1;
        if (place) spin(-k[0] * g, k[1] * g);
        else if (cz) {
          cz.o[0] -= k[0] * 0.1;
          cz.o[1] += k[1] * 0.1;
          cruise(0);
        } else {
          yaw -= k[0] * g;
          pitch = Math.max(-1.5, Math.min(1.5, pitch + k[1] * g));
        }
      }
      dirty = true;
    } else if (e.key === "+" || e.key === "=") zoom(0.85);
    else if (e.key === "-") zoom(1.18);
  });
  let soft = [2, 0.8, 0.6, 0.5][TIER], probed = 0, quick = 0, top_ = 9;
  const FINEST = [2, 1.6, 1, 0.7][TIER], one = new Uint8Array(4);
  function probe_(now) {
    if (!TIER || now - probed < 700) return false;
    probed = now;
    const t = performance.now();
    draw();
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one);
    const ms = performance.now() - t;
    skyNote("frame " + Math.round(ms) + "ms at " + soft.toFixed(1));
    quick = ms < 15 ? quick + 1 : 0;
    if (ms > 34 && soft > 0.46) top_ = Math.max(0.45, soft * 0.75);
    const to = ms > 34 ? Math.max(0.45, soft * 0.75) : quick > 1 ? Math.min(FINEST, top_, soft * 1.3) : soft;
    if (Math.abs(to - soft) > 0.02) {
      soft = to;
      quick = 0;
      size();
      draw();
    }
    return true;
  }
  function size() {
    const r = $("stage").getBoundingClientRect();
    if (!r.width || !r.height) return;
    w = r.width;
    h = r.height;
    dpr = Math.min(2, devicePixelRatio || 1);
    gd = TIER ? Math.min(soft, dpr) : dpr;
    for (const [k, r2] of [[cv, gd], [ov, dpr]]) {
      k.width = Math.round(w * r2);
      k.height = Math.round(h * r2);
    }
    dirty = true;
  }
  let touched = 0, shown = performance.now() + 7e3, mute = false, keyed = false;
  const quiet = () => mode === "fly" && !!place && !cz || mode === "land", reveal = () => {
    shown = performance.now() + (document.querySelector("#card .more") && open ? 3e4 : 6e3);
    document.body.classList.remove("calm", "clean");
    mute = false;
    dirty = true;
  }, settle_ = () => {
    shown = 0;
  };
  const wake = (e) => {
    touched = performance.now();
    if (!quiet()) document.body.classList.remove("calm");
    else if ((e == null ? void 0 : e.type) === "keydown" || (e == null ? void 0 : e.type) === "focusin" && keyed || (e == null ? void 0 : e.type) === "pointermove" && e.pointerType === "mouse" && !e.buttons && touched - arrived > 900 && Math.abs(e.movementX) + Math.abs(e.movementY) > 1) reveal();
    if (e) keyed = e.type === "keydown" || e.type === "focusin" && keyed;
  };
  let arrived = 0, down_ = null;
  addEventListener("pointerdown", (e) => {
    down_ = { x: e.clientX, y: e.clientY, calm: document.body.classList.contains("calm") };
    if (quiet() && e.target.closest("header,footer,#card,#pace")) reveal();
  }, true);
  addEventListener("input", () => {
    if (quiet()) reveal();
  }, true);
  addEventListener("pointerup", (e) => {
    if (mode === "land" && down_ && e.target.id === "lov" && Math.hypot(e.clientX - down_.x, e.clientY - down_.y) < 8) down_.calm || e.pointerType === "mouse" ? reveal() : settle_();
  }, true);
  addEventListener("click", (e) => {
    if ((down_ == null ? void 0 : down_.calm) && e.detail && e.target.closest("header,footer,#card") && !e.target.closest("dialog")) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
  addEventListener("touchend", (e) => {
    if ((down_ == null ? void 0 : down_.calm) && e.cancelable && !e.target.closest("#guide,#cmp,dialog")) e.preventDefault();
  }, { capture: true, passive: false });
  for (const t of ["pointermove", "pointerdown", "keydown", "wheel", "focusin"]) addEventListener(t, wake, { passive: true, capture: true });
  if (document.fullscreenEnabled) {
    $("full").hidden = false;
    $("full").onclick = () => {
      var _a2, _b2;
      (_b2 = (_a2 = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()) == null ? void 0 : _a2.catch) == null ? void 0 : _b2.call(_a2, () => {
        $("full").hidden = true;
      });
    };
    document.onfullscreenchange = () => {
      $("full").textContent = document.fullscreenElement ? "Exit full screen" : "Full screen";
    };
  }
  addEventListener("keydown", (e) => {
    if (e.target.closest("input,select,dialog,button")) return;
    if (e.key === " ") {
      e.preventDefault();
      $(mode === "size" ? "rplay" : mode === "beam" ? "bplay" : mode === "land" ? "lturn" : mode === "watch" ? "wplay" : "trip").click();
    }
    if (e.key === "]" || e.key === "[") setSpeed(SPEED[Math.max(0, Math.min(SPEED.length - 1, SPEED.indexOf(speed) + (e.key === "]" ? 1 : -1)))]);
  });
  let ticked = 0, fixed = 0, slow = 20, last = 0;
  const ez = (x) => x * x * (3 - 2 * x), mix = (a, b, x) => a + (b - a) * x;
  function frame(now) {
    var _a2, _b2;
    if (mode === "size" || mode === "beam" || mode === "land" || mode === "watch") {
      last = now;
      return requestAnimationFrame(frame);
    }
    const raw = now - last, dt = Math.min(60, raw);
    last = now;
    if (mode === "look" && now - ticked > 15e3) {
      ticked = now;
      words();
      dirty = true;
    }
    if (ghostT > 0 && mode === "fly") {
      ghostT = Math.max(0, ghostT - dt * Math.max(0.3, speed) / 900);
      dirty = true;
    }
    if (trip) travel(dt);
    if (dip) sinkStep(dt);
    clockS += dt / 1e3 * Math.min(4, Math.max(0.3, speed));
    if (hop) {
      const r1 = hop.r1 || 0;
      roll = Math.abs(roll - r1) < 1e-3 || still ? r1 : r1 + (roll - r1) * Math.exp(-dt * Math.max(0.4, speed) / 320);
      hopStep(dt);
    } else if (place) {
      if (tour && (tour.wait -= dt * Math.max(0.4, Math.sqrt(speed))) < 0) {
        let i = PLACES.indexOf(place);
        const seen_ = (((_a2 = place.photo) == null ? void 0 : _a2.in) || []).map((q) => q.id);
        do
          i = (i + 1) % PLACES.length;
        while (seen_.includes(PLACES[i].id));
        goTo(PLACES[i]);
      }
      if (place.photo) {
        if (settle) {
          settle.t = Math.min(1, settle.t + dt / (settle.ms || 900));
          const k = ez(still ? settle.t = 1 : settle.t), [a, b] = settle.D;
          D = Math.exp(mix(Math.log(a), Math.log(b), k));
          const f = Math.abs(Math.log(a / b)) < 0.3 ? k : (a - D) / (a - b);
          slide(mix(...settle.x, f), mix(...settle.y, f));
          far_();
          if (settle.t >= 1) settle = null;
        } else if (!ptr.size && Math.hypot(...pushed) > 0.02) {
          slide(pan[0] - pushed[0] * dt * LY(), pan[1] + pushed[1] * dt * LY());
          pushed = pushed.map((v) => v * Math.exp(-dt / 260));
        } else if (tour && !tour.dived && tour.wait < 9e3 && place.photo.in) {
          tour.dived = true;
          tour.wait += 3e3;
          dive(place.photo.in[0], true);
        } else if (tour && !still && !tour.dived) {
          const c2 = middle(place), g = place.photo.asp < 0.5 ? 1 : 0.35;
          D *= 1 - dt * 28e-6;
          slide(c2[0] + Math.sin(tour.wait / 15e3 * 5) * w * 0.22 * g * LY() * -1, c2[1]);
          far_();
        }
      } else if (!still || tour) {
        if (now - handled > 3500 && !ptr.size && D < place.R * 40 && D > place.R * 1.8) {
          if (place.kind === "mesh") around(stand(place)[2], place.rock ? dt * 12e-5 * Math.min(6, speed) : Math.cos((clockS - ((_b2 = place.t0) != null ? _b2 : place.t0 = clockS)) * 0.16) * dt * 9e-5 * Math.min(4, speed));
          else yaw += dt * 7e-5 * Math.min(6, speed);
          dirty = true;
        } else if (["hole", "star"].includes(place.kind) && D < place.R * 60) dirty = true;
      }
    }
    if (!fixed && place && dirty && SHADERS[place.kind]) {
      slow = slow * 0.92 + Math.min(200, raw) * 0.08;
      if (slow > 36 && qual > 0.35) {
        qual = Math.max(0.35, qual * 0.88);
        slow = 26;
      } else if (slow < 18.5 && qual < 1.35) qual = Math.min(1.35, qual * 1.01);
    }
    if (landing && (!glide || hop)) landing = null;
    if (glide) {
      glide.t = Math.min(1, glide.t + dt / glide.ms);
      const k = ez(glide.t);
      if (glide.yaw) {
        yaw = mix(...glide.yaw, k);
        pitch = mix(...glide.pitch, k);
      }
      const gR = glide.R || 0;
      if (gR) roll = glide.roll * (1 - k);
      D = gR + Math.exp(mix(Math.log(glide.D[0] - gR), Math.log(glide.D[1] - gR), gR ? k ** 1.6 : k));
      far_();
      if (glide.t >= 1) {
        glide = null;
        if (landing) return setMode("land"), requestAnimationFrame(frame);
      }
      dirty = true;
    }
    {
      const clean = quiet() && mode === "fly" && now > shown && !document.querySelector("dialog[open]") && $("pace").hidden;
      if (clean !== mute) {
        mute = clean;
        dirty = true;
        if (clean && !store.get("tapped")) {
          store.set("tapped", "1");
          hint(4500);
        }
      }
      document.body.classList.toggle("clean", clean);
      document.body.classList.toggle("wide", (place == null ? void 0 : place.kind) === "view");
      document.body.classList.toggle("calm", clean || !quiet() && !!trip && now - touched > 2500);
    }
    const [tx, ty] = aim();
    if (Math.hypot(tx - off[0], ty - off[1]) > 0.5) {
      const q = still ? 1 : 1 - Math.exp(-dt / 180);
      off = [mix(off[0], tx, q), mix(off[1], ty, q)];
      dirty = true;
    }
    if (dirty || trip) {
      dirty = false;
      const z = ov.getBoundingClientRect();
      blocks = [...document.querySelectorAll("header>*,#card:not([hidden]),footer:not([hidden])")].map((e) => e.getBoundingClientRect()).map((q) => [q.left - z.left - 4, q.top - z.top - 4, q.right - z.left + 4, q.bottom - z.top + 4]);
      cardTop = $("card").hidden ? 1e4 : $("card").getBoundingClientRect().top - z.top;
      if (trip || hop || !probe_(now)) draw();
    } else if (TIER && soft < FINEST && now - probed > 700 && now - touched > 700 && now - probed < 6e4 && looks < 12) {
      looks++;
      dirty = true;
    }
    requestAnimationFrame(frame);
  }
  let looks = 0;
  {
    const k = CITY.find((k2) => k2[0] === ZONE[Intl.DateTimeFormat().resolvedOptions().timeZone]);
    if (k) [city, lat, lon] = k;
  }
  try {
    const p = JSON.parse(store.get("place"));
    if (p && isFinite(p[0]) && isFinite(p[1])) [lat, lon, city] = p;
  } catch {
  }
  setSpeed(+store.get("pace") || 1);
  try {
    localStorage.removeItem("sky-age");
  } catch {
  }
  const foot = new ResizeObserver(() => document.body.style.setProperty("--foot", ($("lookbar").offsetHeight || $("flybar").offsetHeight || $("ridebar").offsetHeight) + 8 + "px"));
  foot.observe($("lookbar"));
  foot.observe($("flybar"));
  foot.observe($("ridebar"));
  const ro = new ResizeObserver(size);
  ro.observe($("stage"));
  size();
  $("wait").remove();
  clock();
  for (const p of PLACES) p.pos = spot3(p);
  words();
  const upNow = (id) => app(hor, app(precess(yrsJ()), centre(id, 0)))[2];
  const best = () => upNow("Ori") > 0.15 ? "Ori" : ["UMa", "Cyg", "Sco", "Leo", "Cas", "Cru", "Tau"].sort((a, b) => upNow(b) - upNow(a))[0];
  chosen = best();
  goTo(PL.earth, true);
  setup();
  (_d = document.fonts) == null ? void 0 : _d.ready.then(() => dirty = true);
  requestAnimationFrame(frame);
  const at = PL[location.hash.slice(1)];
  if (at) goTo(at, true);
  if (location.hash === "#line") setMode("size");
  if (location.hash === "#light") setMode("beam");
  if (location.hash.startsWith("#watch")) {
    event_ = location.hash.slice(7);
    setMode("watch");
  }
  if (location.hash.startsWith("#land")) {
    landing = location.hash.slice(6);
    setMode("land");
  }
  self.__sky = { PL, hits: () => hits.filter((h2) => h2[1].dive).map((h2) => h2[0]), skip: skipTo, ways: () => cz.ways.map((a) => a.n), where(x, y) {
    setup();
    const b = under3(x, y);
    return b && app(flip(M), b);
  }, get soft() {
    return soft;
  }, get look3() {
    return [yaw, pitch, off[0], off[1]];
  }, cruiseTo(t) {
    trip = null;
    cz.t = t;
    cruise(0);
  }, spin, along: () => {
    const o = [];
    for (let i = 0; i < cz.ways.length - 1; i++) {
      let was = 0, bad = 0;
      for (let k = 0; k <= 400; k++) {
        const v = along(i, k / 400 * LEG);
        if (v < was * (1 - 1e-12)) bad++;
        was = v;
      }
      const A = cz.ways[i], B = cz.ways[i + 1];
      o.push([A.n, bad, (along(i, 0) / (A.d + A.z) - 1).toExponential(1), ((along(i, LEG) - B.d) / B.z).toFixed(3)].join(" "));
    }
    return o;
  }, probe(t) {
    trip = null;
    cz.t = t;
    cruise(0);
    setup();
    return cz.near.map((p) => {
      const v = seen(p.pos), q = flat(v);
      return q && v[2] > 0 ? [p.id, q[0], q[1], pxOf(p)] : [p.id];
    });
  }, visitSpot, floor: () => floor_() / place.R, over(la, lo, z) {
    const F3 = place.id === "moon" ? moonFrame(place) : place.id === "earth" ? turned() : poleFrame(place), sun = app(F3, unit(mul(place.pos, -1))), o = (lo - (MID[place.id] || 0)) * RAD + spun(place, sun), v = app(basis(1, 0), mul(app(flip(F3), [Math.cos(la * RAD) * Math.cos(o), Math.cos(la * RAD) * Math.sin(o), Math.sin(la * RAD)]), -1));
    yaw = Math.atan2(v[1], v[0]);
    pitch = Math.asin(v[2]);
    roll = 0;
    D = place.R * z;
    handled = 1e15;
    dirty = true;
  }, near(z) {
    D = place.R * z;
    handled = 1e15;
    dirty = true;
    far_();
  }, shapes: () => Object.keys(shapes).filter((k) => shapes[k]), tiles: () => Object.keys(pics).filter((k) => pics[k] && tileName.test(k)).join(" "), hits: () => hits.map((a) => [a[0][0], a[0][1] + 8]), get here() {
    return { mode, at: mode === "land" ? "@" + Land.s.id : mode === "watch" ? "!" + Watch.s.id : place == null ? void 0 : place.id };
  }, get view() {
    return { pan, D };
  }, pan(x, y, z) {
    settle = null;
    const W = place.photo.w;
    D = reach(place).at * z;
    slide(x * W, y * W);
    far_();
  }, turn(a, b, z) {
    [yaw, pitch] = pose(place);
    yaw += a;
    pitch += b;
    D = place.D * (z || 1);
    handled = 1e15;
    dirty = true;
  }, q(v) {
    fixed = v;
    qual = v;
    dirty = true;
  }, get s() {
    return { place: place == null ? void 0 : place.id, hop: hop == null ? void 0 : hop.t, dip: dip == null ? void 0 : dip.t, tour: !!tour, zt: cz == null ? void 0 : cz.t, zn: cz == null ? void 0 : cz.now.n, roll, yaw, pitch, qual, speed, trip: !!trip, heading, mode, D, years, az, alt, chosen, under, star, side };
  }, S, dive_: (id) => sink(PL[id] || sunFor(id)), pins: () => pins.map((p) => [p.p.id, ...p.q]), pace: (v) => setSpeed(v) };
})();
(() => {
  const b = document.getElementById("mute"), get = () => {
    try {
      return localStorage.getItem("sky-music");
    } catch {
      return null;
    }
  };
  let want = get() !== "off";
  const show = () => {
    b.textContent = want ? "Mute" : "Unmute";
  };
  b.hidden = !Music.ok;
  show();
  b.onclick = (e) => {
    e.stopPropagation();
    if (want && !Music.on) return Music.start();
    want = !want;
    try {
      localStorage.setItem("sky-music", want ? "on" : "off");
    } catch {
    }
    want ? Music.start() : Music.stop();
    show();
  };
  for (const t of ["pointerup", "touchend", "click", "keydown"]) addEventListener(t, (e) => {
    var _a, _b;
    if (want && !((_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, "#mute"))) Music.start();
  }, true);
})();
