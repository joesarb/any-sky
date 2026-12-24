// Positions in the sky. Vectors are [x, y, z] in J2000 equatorial axes unless said otherwise; matrices are three rows.
const RAD = Math.PI / 180, LY_KM = 9.4607304725808e12, AU_LY = 149597870.7 / LY_KM, OBL = 23.43928 * RAD;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(a[0], a[1], a[2]);
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const unit = a => mul(a, 1 / (len(a) || 1)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const app = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)], flip = m => [0, 1, 2].map(i => [m[0][i], m[1][i], m[2][i]]);
const mm = (a, b) => { const t = flip(b); return a.map(r => [dot(r, t[0]), dot(r, t[1]), dot(r, t[2])]); };
const rotX = a => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]], rotZ = a => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
const raDec = (ra, de) => [Math.cos(de * RAD) * Math.cos(ra * RAD), Math.cos(de * RAD) * Math.sin(ra * RAD), Math.sin(de * RAD)];

// Earth's axis swings once around in about 25,770 years. Steady rate and tilt: fine for a look around, not for navigation.
const precess = years => mm(rotX(OBL), mm(rotZ(50.288 / 3600 * RAD * years), rotX(-OBL)));
const sidereal = jd => (((280.46061837 + 360.98564736629 * (jd - 2451545)) % 360) + 360) % 360;
// Rows are east, north, up for a place on Earth, in axes of the date
const horizon = (lst, lat) => { const L = lst * RAD, p = lat * RAD, s = Math.sin, c = Math.cos; return [[-s(L), c(L), 0], [-s(p) * c(L), -s(p) * s(L), c(p)], [c(p) * c(L), c(p) * s(L), s(p)]]; };

// JPL's approximate planet orbits, good from 1800 to 2050: a, e, tilt, longitude, perihelion, node and change per century
const ORBIT = {
  Mercury: [[.38709927, .20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593], [.00000037, .00001906, -.00594749, 149472.67411175, .16047689, -.12534081]],
  Venus: [[.72333566, .00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255], [.0000039, -.00004107, -.0007889, 58517.81538729, .00268329, -.27769418]],
  Earth: [[1.00000261, .01671123, -.00001531, 100.46457166, 102.93768193, 0], [.00000562, -.00004392, -.01294668, 35999.37244981, .32327364, 0]],
  Mars: [[1.52371034, .0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [.00001847, .00007882, -.00813131, 19140.30268499, .44441088, -.29257343]],
  Jupiter: [[5.202887, .04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-.00011607, -.00013253, -.00183714, 3034.74612775, .21252668, .20469106]],
  Saturn: [[9.53667594, .05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-.0012506, -.00050991, .00193609, 1222.49362201, -.41897216, -.28867794]],
  Uranus: [[19.18916464, .04725744, .77263783, 313.23810451, 170.9542763, 74.01692503], [-.00196176, -.00004397, -.00242939, 428.48202785, .40805281, .04240589]],
  Neptune: [[30.06992276, .00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [.00026291, .00005105, .00035372, 218.45945325, -.32241464, -.00508664]]
};
const ecl2eq = v => app(rotX(OBL), v);
// Where a planet is around the Sun, in AU. With `turn` (degrees) it gives any other point of the same orbit.
function planet(name, jd, turn = null) {
  const T = (jd - 2451545) / 36525, [a, e, i, L, w, n] = ORBIT[name][0].map((v, j) => v + ORBIT[name][1][j] * T);
  const M = (turn === null ? L - w : turn) * RAD; let E = M; for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const p = [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E), 0];
  return ecl2eq(app(mm(rotZ(n * RAD), mm(rotX(i * RAD), rotZ((w - n) * RAD))), p));
}
// The Moon from Earth, in AU, to about half a degree
function moon(jd) {
  const d = jd - 2451545, s = x => Math.sin(x * RAD), c = x => Math.cos(x * RAD), L = 218.316 + 13.176396 * d, M = 134.963 + 13.064993 * d, F = 93.272 + 13.22935 * d, S = 357.529 + .98560028 * d, D = 297.85 + 12.190749 * d;
  const lon = L + 6.289 * s(M) + 1.274 * s(2 * D - M) + .658 * s(2 * D) - .186 * s(S) - .114 * s(2 * F), lat = 5.128 * s(F) + .281 * s(M + F) + .278 * s(M - F) + .173 * s(2 * D - F);
  const r = (385001 - 20905 * c(M) - 3699 * c(2 * D - M) - 2956 * c(2 * D)) / 149597870.7, lo = lon - 50.288 / 3600 * d / 365.25;
  return ecl2eq([r * c(lat) * c(lo), r * c(lat) * s(lo), r * s(lat)]);
}
const starAt = (s, myr) => [s[0] + s[3] * myr, s[1] + s[4] * myr, s[2] + s[5] * myr];
