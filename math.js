const RAD = Math.PI / 180, LY_KM = 94607304725808e-1, AU_LY = 1495978707e-1 / LY_KM, OBL = 23.43928 * RAD;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(a[0], a[1], a[2]);
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const unit = (a) => mul(a, 1 / (len(a) || 1)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const app = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)], flip = (m) => [0, 1, 2].map((i) => [m[0][i], m[1][i], m[2][i]]);
const mm = (a, b) => {
  const t = flip(b);
  return a.map((r) => [dot(r, t[0]), dot(r, t[1]), dot(r, t[2])]);
};
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], rotZ = (a) => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
const raDec = (ra, de) => [Math.cos(de * RAD) * Math.cos(ra * RAD), Math.cos(de * RAD) * Math.sin(ra * RAD), Math.sin(de * RAD)];
const precess = (years) => mm(rotX(OBL), mm(rotZ(50.288 / 3600 * RAD * years), rotX(-OBL)));
const sidereal = (jd) => ((280.46061837 + 360.98564736629 * (jd - 2451545)) % 360 + 360) % 360;
const horizon = (lst, lat) => {
  const L = lst * RAD, p = lat * RAD, s = Math.sin, c = Math.cos;
  return [[-s(L), c(L), 0], [-s(p) * c(L), -s(p) * s(L), c(p)], [c(p) * c(L), c(p) * s(L), s(p)]];
};
const ORBIT = {
  Mercury: [[0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593], [37e-8, 1906e-8, -594749e-8, 149472.67411175, 0.16047689, -0.12534081]],
  Venus: [[0.72333566, 677672e-8, 3.39467605, 181.9790995, 131.60246718, 76.67984255], [39e-7, -4107e-8, -7889e-7, 58517.81538729, 268329e-8, -0.27769418]],
  Earth: [[1.00000261, 0.01671123, -1531e-8, 100.46457166, 102.93768193, 0], [562e-8, -4392e-8, -0.01294668, 35999.37244981, 0.32327364, 0]],
  Mars: [[1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [1847e-8, 7882e-8, -813131e-8, 19140.30268499, 0.44441088, -0.29257343]],
  Jupiter: [[5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-11607e-8, -13253e-8, -183714e-8, 3034.74612775, 0.21252668, 0.20469106]],
  Saturn: [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-12506e-7, -50991e-8, 193609e-8, 1222.49362201, -0.41897216, -0.28867794]],
  Uranus: [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503], [-196176e-8, -4397e-8, -242939e-8, 428.48202785, 0.40805281, 0.04240589]],
  Neptune: [[30.06992276, 859048e-8, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [26291e-8, 5105e-8, 35372e-8, 218.45945325, -0.32241464, -508664e-8]]
};
const ecl2eq = (v) => app(rotX(OBL), v);
function planet(name, jd, turn = null) {
  const T = (jd - 2451545) / 36525, [a, e, i, L, w, n] = ORBIT[name][0].map((v, j) => v + ORBIT[name][1][j] * T);
  const M = (turn === null ? L - w : turn) * RAD;
  let E = M;
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const p = [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E), 0];
  return ecl2eq(app(mm(rotZ(n * RAD), mm(rotX(i * RAD), rotZ((w - n) * RAD))), p));
}
function moon(jd) {
  const d = jd - 2451545, s = (x) => Math.sin(x * RAD), c = (x) => Math.cos(x * RAD), L = 218.316 + 13.176396 * d, M = 134.963 + 13.064993 * d, F = 93.272 + 13.22935 * d, S = 357.529 + 0.98560028 * d, D = 297.85 + 12.190749 * d;
  const lon = L + 6.289 * s(M) + 1.274 * s(2 * D - M) + 0.658 * s(2 * D) - 0.186 * s(S) - 0.114 * s(2 * F), lat = 5.128 * s(F) + 0.281 * s(M + F) + 0.278 * s(M - F) + 0.173 * s(2 * D - F);
  const r = (385001 - 20905 * c(M) - 3699 * c(2 * D - M) - 2956 * c(2 * D)) / 1495978707e-1, lo = lon - 50.288 / 3600 * d / 365.25;
  return ecl2eq([r * c(lat) * c(lo), r * c(lat) * s(lo), r * s(lat)]);
}
const starAt = (s, myr) => [s[0] + s[3] * myr, s[1] + s[4] * myr, s[2] + s[5] * myr];
