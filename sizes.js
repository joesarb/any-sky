// How big? Everything stands in one line at its true size while the camera backs away.
const Ride = (() => {
const $ = id => document.getElementById(id), LYK = 9.4607e12, SUN = 1391400, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// d: width in km. k: ball (a map on a globe), sun (a glowing map), star (drawn), or flat (a picture, w km wide, asp tall)
const L = (o, ...a) => ({ ...o, n: a[0], big: a[1], sub: a[2] }), ly = v => v * LYK;
// cut out from its background, so it stands in the line like a real thing
const C = (map, w, asp) => ({ go: map, d: w, w, asp, k: 'flat', map, add: 2, ext: '.webp' });
const T = [
  L({ ...C('astro', .001654, 1.1489), chip: 'You' }, 'An astronaut', '6 feet tall', 'Start here, at the size of a grown-up'),
  L(C('hubble', .0166, .8193), 'Hubble Space Telescope', '43 feet long', 'About as big as a school bus'),
  L(C('webb', .01354, .8712), 'James Webb Space Telescope', '70 feet long', 'Its sunshield is as big as a tennis court'),
  L(C('iss', .121, .6093), 'International Space Station', '357 feet long', 'As long as a football field, and people live inside'),
  L(C('bennu', .5, 1.0212), 'Asteroid Bennu', '1,600 feet wide', 'A little taller than the Empire State Building. We brought a piece home'),
  L(C('comet', 4.5, .8495), 'Comet 67P', '3 miles long', 'A lump of ice and dust. A small robot landed on it'),
  L(C('phobos', 23, .9499), 'Phobos', '14 miles wide', 'A moon of Mars, the size of a city'),
  L({ d: 504, k: 'ball', map: '../img/enceladus', spin: 1, go: 'enceladus' }, 'Enceladus', '313 miles wide', 'A moon of Saturn with an ocean under the ice'),
  L(C('vesta', 565, .8229), 'Asteroid Vesta', '350 miles wide', 'About as wide as Arizona'),
  L(C('ceres', 940, 1), 'Ceres', '584 miles wide', 'The biggest thing in the asteroid belt'),
  L({ d: 2377, k: 'ball', map: 'pluto', spin: 3.0, wob: 1, tip: .2, go: 'pluto' }, 'Pluto', '1,477 miles wide', 'Two thirds as wide as our Moon'),
  L({ d: 3474.8, k: 'ball', map: '../img/moon', spin: 3.1, wob: 1, go: 'moon' }, 'The Moon', '2,159 miles wide', 'About a quarter as wide as Earth'),
  L({ d: 3643, k: 'ball', map: '../img/io', spin: 2, go: 'io' }, 'Io', '2,264 miles wide', 'A moon of Jupiter covered in volcanoes'),
  L({ d: 4879, k: 'ball', map: 'mercury', spin: 3.1416, wob: 1, go: 'mercury' }, 'Mercury', '3,032 miles wide', 'The smallest planet'),
  L({ d: 6779, k: 'ball', map: '../img/mars', spin: 1.9, tip: .2, go: 'mars' }, 'Mars', '4,212 miles wide', 'Half as wide as Earth'),
  L({ d: 12104, k: 'ball', map: 'venus', spin: 1, go: 'venus' }, 'Venus', '7,521 miles wide', 'Almost Earth’s twin. Seen here with its clouds taken off'),
  L({ d: 12742, k: 'ball', map: '../img/earth', air: 1, spin: 5.3, tip: .35, go: 'earth', chip: 'Earth' }, 'Earth', '7,918 miles wide', 'Everyone you know lives here'),
  L({ d: 49244, k: 'ball', map: 'neptune', spin: 1, tip: .2, go: 'neptune' }, 'Neptune', '30,600 miles wide', 'Nearly 4 Earths side by side'),
  L({ d: 50724, k: 'ball', map: 'uranus', spin: 1, go: 'uranus' }, 'Uranus', '31,500 miles wide', '4 Earths side by side'),
  L({ d: 116460, k: 'ball', map: '../img/saturn', ring: 1, spin: 1, tip: .42, go: 'saturn' }, 'Saturn', '72,400 miles wide', '9 Earths side by side, and 21 across the rings'),
  L({ d: 139822, k: 'ball', map: '../img/jupiter', spin: 2.2, tip: .06, go: 'jupiter', chip: 'Jupiter' }, 'Jupiter', '86,900 miles wide', '11 Earths side by side. The biggest planet we have'),
  L({ d: .154 * SUN, k: 'star', c: [1, .42, .16], c2: [.62, .1, .03], g: 5, go: 'proxima' }, 'Proxima, the nearest star', '133,000 miles wide', 'A tiny red star, not much wider than Jupiter'),
  L({ d: SUN, k: 'sun', map: '../img/sun', c: [1, .62, .2], go: 'sun', chip: 'The Sun' }, 'The Sun', '865,000 miles wide', '109 Earths side by side. Over a million would fit inside'),
  L({ d: 1.71 * SUN, k: 'star', c: [.86, .93, 1], c2: [.42, .6, 1], g: 9, go: 'sirius' }, 'Sirius', '1.5 million miles wide', 'The brightest star in our night sky. 1.7 Suns wide'),
  L({ d: 9.06 * SUN, k: 'star', c: [1, .78, .42], c2: [.86, .4, .1], g: 6, go: 'pollux' }, 'Pollux', '7.8 million miles wide', '9 Suns side by side'),
  L({ d: 25.4 * SUN, k: 'star', c: [1, .68, .3], c2: [.82, .3, .06], g: 5, go: 'arcturus' }, 'Arcturus', '22 million miles wide', '25 Suns side by side'),
  L({ d: 75 * SUN, k: 'star', c: [.8, .9, 1], c2: [.3, .5, 1], g: 9, go: 'rigel' }, 'Rigel', '65 million miles wide', '75 Suns side by side. Orion’s bright blue foot'),
  L({ d: 764 * SUN, k: 'star', c: [1, .5, .2], c2: [.66, .13, .03], g: 2.4, go: 'betel', chip: 'Betelgeuse' }, 'Betelgeuse', '660 million miles wide', 'Over 750 Suns side by side. Orion’s red shoulder'),
  L({ d: 1840 * SUN, k: 'star', c: [1, .36, .13], c2: [.5, .06, .02], g: 1.9, go: 'steph' }, 'Stephenson 2-18', '1.6 billion miles wide', 'Maybe the biggest star we know. Roughly 1,800 Suns side by side'),
  L({ d: 9.0e9, k: 'flat', map: 'solar', w: 9.0e9 / .97, asp: .5, add: 1, chip: 'Solar system', go: 'system' }, 'Our whole solar system', '5.6 billion miles wide', 'The Sun is the dot in the middle. Neptune is the outer ring'),
  L({ d: 3.84e10, k: 'flat', map: 'hole', w: 3.84e10 * 3.5, asp: 1, add: 1, cut: .235, go: 'm87', chip: 'Black holes' }, 'Black hole M87*', '24 billion miles wide', '4 solar systems would fit across the black part'),
  L({ d: 2.4e11, k: 'flat', map: 'hole', w: 2.4e11 * 3.5, asp: 1, add: 1, cut: .235, go: 'ton' }, 'Black hole TON 618', '150 billion miles wide', 'One of the biggest ever found. Light needs 9 days to cross the black part'),
  L({ d: ly(1.06), k: 'flat', map: 'ring', w: ly(1.556), asp: 1.0145, go: 'ring' }, 'Ring Nebula', '1 light-year wide', 'Over 1,000 solar systems side by side'),
  L({ d: ly(3.24), k: 'flat', map: 'brain', w: ly(3.24), asp: 1.0478, go: 'brain' }, 'Brain Nebula', 'About 2 light-years wide', 'The gas a dying star blew off'),
  L({ d: ly(7.96), k: 'flat', map: 'pillars', w: ly(7.96), asp: 1.732, go: 'pillars', chip: 'Pillars' }, 'Pillars of Creation', '5 light-years tall', 'Farther than from here to the nearest star'),
  L({ d: ly(10.2), k: 'flat', map: 'crab', w: ly(10.2), asp: .8708, go: 'crab' }, 'Crab Nebula', '11 light-years wide', 'One exploded star'),
  L({ d: ly(39), k: 'flat', map: 'orion', w: ly(39.1), asp: .9366, go: 'orion' }, 'Orion Nebula', 'This picture is 39 light-years wide', 'A cloud where stars are born'),
  L({ d: ly(159), k: 'flat', map: 'gum', w: ly(159), asp: .7103, go: 'gum' }, 'Part of the Carina Nebula', 'This picture is 160 light-years wide', 'The blue bubble was blown by hot young stars'),
  L({ d: ly(340), k: 'flat', map: 'taran', w: ly(340), asp: .5782, go: 'taran' }, 'Tarantula Nebula', 'This picture is 340 light-years wide', 'The biggest star nursery anywhere near our galaxy'),
  L({ d: ly(1420), k: 'flat', map: 'core', w: ly(1420), asp: 1.1897, go: 'core' }, 'The heart of the Milky Way', 'This picture is 1,400 light-years wide', 'About 300 million stars'),
  L({ d: ly(33100), k: 'flat', map: 'cigar', w: ly(33100), asp: .6741, go: 'cigar' }, 'Cigar Galaxy', 'About 40,000 light-years wide', 'A small galaxy making stars very fast'),
  L({ d: ly(1e5), k: 'flat', map: 'milky', w: ly(1.14e5), asp: 1, add: 1, chip: 'Milky Way', go: 'milky' }, 'The Milky Way, our galaxy', '100,000 light-years wide', 'Every star you can see at night is in here'),
  L({ d: ly(152000), k: 'flat', map: 'andromeda', w: ly(158720), asp: .27, add: 1, go: 'andromeda' }, 'Andromeda Galaxy', '152,000 light-years wide', 'About a trillion stars'),
  L({ d: ly(535000), k: 'flat', map: 'quintet', w: ly(535000), asp: .9588, go: 'quintet' }, 'Stephan’s Quintet', 'This picture is 535,000 light-years wide', 'A group of galaxies pulling on each other'),
  L({ d: ly(941000), k: 'flat', map: 'fornax', w: ly(941000), asp: .4493, go: 'fornax' }, 'Fornax A', 'This picture is 940,000 light-years wide', 'A giant galaxy that has swallowed others'),
  L({ d: ly(1.455e7), k: 'flat', map: 'abell', w: ly(1.455e7), asp: .4507, go: 'abell' }, 'A cluster of galaxies', '15 million light-years wide', 'Hundreds of galaxies held together by gravity'),
  L({ d: ly(1.5e9), k: 'flat', map: 'web', w: ly(1.5e9), asp: 1, add: 1, go: 'web' }, 'The web of galaxies', '1.5 billion light-years wide', 'Galaxies gather in threads. This part comes from a computer model'),
  L({ d: ly(9.3e10), k: 'flat', map: 'universe', w: ly(9.3e10), asp: 1, add: 1, chip: 'Everything', go: 'all' }, 'Everything we can see', '93 billion light-years wide', 'The visible universe. It holds at least hundreds of billions of galaxies, and you are in the middle')
];
const N = T.length - 1; T.forEach((o, i) => { o.w ||= o.d; o.asp ||= 1; o.r = (o.ring ? 2.33 : o.k === 'flat' ? o.w / o.d : 1) * o.d / 2; o.R = o.d / 2; o.tall = o.cut ? o.d * 1.6 : o.w * o.asp; o.sink = o.cut ? o.w * .5 - o.d * .8 : o.map === 'andromeda' || o.map === 'solar' ? 0 : 0;
  if (!i) { o.x = 0; return; } const p = T[i - 1], round = q => q.k !== 'flat' && !q.ring; o.x = p.x + (round(o) && round(p) ? 2 * Math.sqrt(p.R * o.R) * 1.04 + p.R * .22 : Math.min(p.r, p.cut ? p.d * 1.1 : 1e99) + Math.min(o.r, o.cut ? o.d * 1.5 : 1e99) + p.R * .12); });

// look-backs: just before a big one, step back and stand everything we have passed beside it. show: how much of the big one is in view
const at = n => T.findIndex(o => o.n.startsWith(n)), LOOK = [
  ['An astr', 'International', .95, 'Everything so far, side by side. ', 'The speck on the left is the astronaut.'],
  ['The Moon', 'Earth', .85, 'Small worlds next to Earth. ', 'Our Moon is on the left.'],
  ['Earth', 'Jupiter', .9, 'Earth next to the giant planets. ', 'Earth is the little blue one on the left.'],
  ['Earth', 'The Sun', .5, 'The planets next to the Sun. ', 'We live on the blue dot.'],
  ['The Sun', 'Arcturus', .9, 'Our Sun next to bigger stars. ', 'That huge Sun is now the small one on the left.'],
  ['The Sun', 'Betelgeuse', .3, 'Our Sun next to Betelgeuse. ', 'The Sun is the dot on the left.'],
  ['Betelgeuse', 'Our whole', 1, 'Giant stars next to our solar system. ', 'The biggest stars could swallow the inner planets.'],
  ['Our whole', 'Black hole TON', .8, 'Our solar system next to black holes. ', 'The whole solar system is on the left.'],
  ['Ring', 'Crab', 1, 'Nebulas side by side. ', 'Our solar system would be far too small to see here.'],
  ['Pillars', 'Tarantula', .8, 'The Pillars next to bigger nebulas. ', 'The Pillars of Creation are the small ones on the left.'],
  ['The Milky Way', 'A cluster', .3, 'Our galaxy next to a cluster of galaxies. ', 'The Milky Way is the small one on the left.'],
].map(([a, b, show, big, sub]) => ({ a: at(a), b: at(b), t: at(b) - .5, show, big, sub }));
const KEYS = [...T.map((_, i) => ({ t: i })), ...LOOK].sort((a, b) => a.t - b.t), looking = v => LOOK.find(q => Math.abs(q.t - v) < .16);

const box = $('ride'), cv = $('rgl'), ov = $('rov'), c = ov.getContext('2d'); let gl, P = {}, tex = {}, w = 1, h = 1, dpr = 1, t = 0, goal = null, on = false, playing = false, last = 0, clock = 0, dirty = true, speed = () => 1, seenAt = 0, now_ = -1;
const VS = `attribute vec2 p;varying vec2 q;uniform vec2 at,ext,size;uniform float flip;void main(){q=p*ext;vec2 s=(at+vec2(p.x,-p.y*flip)*ext)/size*2.-1.;gl_Position=vec4(s.x,-s.y,0.,1.);}`;
const NO = `float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03+7.)*.26+n3(p*4.1+3.)*.15+n3(p*8.3)*.09;}`;
// q is measured in pixels from the middle of the object
const BALL = `#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec2 q;uniform float r,spin,tip,ring,air,glow,fade,time,grain;uniform vec3 c1,c2;uniform float kind;uniform sampler2D im,im2;${NO}
vec2 wrap(vec3 p){float u=atan(p.x,p.z)/6.2831853+.5+spin/6.2831853,v=fract(u+.5)-.5;return vec2(fwidth(u)<=fwidth(v)+1e-6?u:v,.5-asin(clamp(p.y,-1.,1.))/3.1415927);}
vec4 band(float a){float k=(a-1.236)/1.091;if(k<0.||k>1.)return vec4(0.);vec4 t=texture2D(im2,vec2(k,.5),1.);return vec4(t.rgb*vec3(1.05,1.,.9),t.a);}
void main(){vec2 u=q/r;float d=length(u),e=smoothstep(1.+1./r,1.-1./r,d);vec3 n=vec3(u,sqrt(max(0.,1.-dot(u,u))));float co=cos(tip),si=sin(tip);vec3 b=vec3(n.x,n.y*co-n.z*si,n.y*si+n.z*co);vec3 L=normalize(vec3(-.55,.42,.74));vec4 o=vec4(0.);
if(kind<.5){vec3 a=texture2D(im,wrap(b)).rgb;a=a*a*(a*.3+.7);float li=dot(n,L);vec3 k=a*(pow(max(0.,li*.96+.04),.85)*1.75+.012);k=sqrt(k/(1.+k*.35));if(air>.5)k+=vec3(.2,.45,1.)*pow(1.-n.z,2.6)*smoothstep(-.2,.6,li)*.9;o=vec4(k*e,e);if(air>.5){float g=max(0.,d-1.);o.rgb+=vec3(.25,.5,1.)*exp(-g*30.)*.55*(1.-e)*smoothstep(-.5,.6,dot(u,L.xy));}
if(ring>.5){float z=-u.y*co/si;vec3 w=vec3(u,z);vec4 g=band(length(w));float bb=dot(w,L),sd=length(w-L*bb);float lit=bb<0.?smoothstep(.96,1.02,sd):1.;g.rgb*=.1+.9*lit;if(z>0.||d>1.)o=vec4(mix(o.rgb,g.rgb,g.a),max(o.a,g.a));else o=vec4(o.rgb+g.rgb*g.a*(1.-e),max(o.a,g.a*(1.-e)));}}
else{float g=max(0.,d-1.);vec3 col;if(kind>1.5){vec3 a=texture2D(im,wrap(b)).rgb;a=a*a*1.9;a*=.55+.6*pow(n.z,.5);a+=vec3(1.,.36,.06)*pow(1.-n.z,2.6)*.6;col=sqrt(a/(1.+a*.45))*1.15;}
else{float cs=cos(time*.04),sn=sin(time*.04);vec3 s=vec3(b.x*cs-b.z*sn,b.y,b.x*sn+b.z*cs)*grain+vec3(0.,0.,time*.03);float m=fb(s+1.4*vec3(fb(s*1.2+4.),fb(s*1.2+8.),fb(s*1.2+12.)));m=m*.74+.26*(1.-abs(2.*n3(s*5.+m*4.)-1.))*(.6+.4*n3(s*15.));float mu=n.z;col=mix(c2,c1,smoothstep(.26,.66,m)*(.5+.5*mu));col=mix(col,mix(c1,vec3(1.,.98,.94),.7),smoothstep(.56,.84,m)*.75*mu);col*=.5+.75*pow(mu,.5);}
float ry=n3(vec3(normalize(u+1e-5)*6.,time*.05))*.6+.4;o=vec4(mix((mix(c2,c1,.5)*(.8*exp(-g*11.)+.32*exp(-g*3.2)*ry))*smoothstep(1.2,.4,g),col,e),e);}
gl_FragColor=o*fade;}`;
const FLAT = `precision highp float;varying vec2 q;uniform vec2 half_;uniform float add,fade;uniform sampler2D im;void main(){if(add>1.5){gl_FragColor=texture2D(im,vec2(q.x,-q.y)/half_*.5+.5)*fade;return;}vec2 u=q/half_;vec3 k=texture2D(im,vec2(u.x,-u.y)*.5+.5).rgb;vec2 e=1.-abs(u);float s=min(half_.x,half_.y);vec2 z=e*half_/s;float a=smoothstep(0.,.34,z.x)*smoothstep(0.,.34,z.y);if(add>.5)a=1.;float l=max(k.r,max(k.g,k.b));gl_FragColor=vec4(k,add>.5?min(1.,l*1.6):mix(min(1.,l*2.),1.,.35))*a*fade;}`;
const SKY = `precision highp float;varying vec2 q;uniform vec2 size;uniform float go,time;${NO}
void main(){vec2 u=q/size.y;vec3 k=mix(vec3(.014,.022,.075),vec3(.03,.045,.14),smoothstep(-.5,.45,-u.y));k+=vec3(.05,.03,.10)*pow(fb(vec3(u*2.+vec2(go*.05,0.),1.)),2.)*1.3;for(int i=0;i<2;i++){float s=i==0?26.:52.;vec2 g=(u+vec2(go*(i==0?.022:.011),0.))*s,c=floor(g);float a=h3(vec3(c,float(i)*7.+3.));if(a>.8){vec2 o=vec2(h3(vec3(c,1.7)),h3(vec3(c,5.1)))*.7+.15;k+=mix(vec3(1.,.85,.7),vec3(.75,.85,1.),h3(vec3(c,9.)))*smoothstep(.09,0.,length(g-c-o))*(a-.8)*3.;}}gl_FragColor=vec4(k,1.);}`;
function prog(f) { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; }
function start() { gl = cv.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return; gl.getExtension('OES_standard_derivatives'); P = { ball: prog(BALL), flat: prog(FLAT), sky: prog(SKY) }; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); tex = {}; }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; }); cv.addEventListener('webglcontextrestored', () => { start(); dirty = true; });
const born = {};
function pic(n, ext = '.jpg') { if (n in tex) return tex[n]; tex[n] = null; const im = new Image(), g = gl; im.onload = () => { if (g !== gl) return; const x = gl.createTexture(); let s = im; const m = Math.min(w, h) < 600 ? 1024 : 2048; if (im.width > m && ext === '.jpg') { s = document.createElement('canvas'); s.width = m; s.height = im.height * m / im.width; s.getContext('2d').drawImage(im, 0, 0, s.width, s.height); }
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, ext === '.webp'); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); const two = v => !(v & (v - 1)), ok = two(s.width) && two(s.height); if (ok) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, ok ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, ok && s.width === 2 * s.height ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); tex[n] = x; born[n] = performance.now(); dirty = true; };
  im.onerror = () => setTimeout(() => { delete tex[n]; }, 4000); im.src = 'size/' + n + ext; return null; }
// pixels per km that make one object fill its share of the screen
const fit = o => Math.min(h * (o.k === 'flat' && !o.cut ? .52 : .44) / o.tall, w * (w < h ? .72 : .5) / (o.cut ? o.d * 3 : o.ring ? o.d * 2.33 : o.w));
const reach_ = o => o.cut ? o.d * 1.5 : o.r;
function stand(q) {                                                  // where the camera stands for one stop
  if (q.show === undefined) return { s: fit(T[q.t]), x: T[q.t].x };
  const A = T[q.a], B = T[q.b], left = A.x - reach_(A), right = B.x - reach_(B) + 2 * reach_(B) * q.show; let s = w * .93 / (right - left), top = 0; for (let i = q.a; i < q.b; i++) top = Math.max(top, T[i].tall); s = Math.min(s, ground() * .72 / top); if (q.show > .6) s = Math.min(s, ground() * .84 / B.tall);
  return { s, x: left + (mid() - Math.max(w * .035, (w - (right - left) * s) / 2)) / s };
}
function cam() { let j = 0; while (j < KEYS.length - 2 && KEYS[j + 1].t <= t) j++; const p = KEYS[j], q = KEYS[j + 1], u = (t - p.t) / (q.t - p.t), A = stand(p), B = stand(q), a = A.s, b = B.s, k = b / a, s = a * k ** u, f = Math.abs(k - 1) < .02 ? u : (1 / s - 1 / a) / (1 / b - 1 / a); return { s, x: A.x + (B.x - A.x) * f }; }
const ground = () => h * (w < h ? .62 : .7), mid = () => w * (w < h ? .46 : .4);
let spots = [], slow = 16, fine_ = 1;
function draw() {
  if (!gl) return; const m = cam(), G = ground(), X0 = mid(); gl.viewport(0, 0, cv.width, cv.height); const near = Math.round(t), sh = looking(t); for (let j = Math.max(0, near - 3); j <= Math.min(N, near + 3); j++) if (T[j].map) { pic(T[j].map, T[j].ext); if (T[j].ring) pic('../img/rings_z', '.png'); }
  gl.useProgram(P.sky.p); gl.uniform2f(P.sky.u.at, w / 2, h / 2); gl.uniform1f(P.sky.u.flip, 1); gl.uniform2f(P.sky.u.ext, w / 2, h / 2); gl.uniform2f(P.sky.u.size, w, h); gl.uniform1f(P.sky.u.go, t); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); spots = [];
  for (let pass = 0; pass < 2; pass++) for (let i = N; i >= 0; i--) {              // reflections first, then the line itself, big ones behind
    const o = T[i], R = o.R * m.s; if (R > 9 * Math.hypot(w, h) * 3 || R < .35) continue; const flat_ = o.k === 'flat', hx = (flat_ ? o.w / 2 : o.r) * m.s, hy = flat_ ? hx * o.asp : R, low = o.cut ? o.d * .8 * m.s : hy, x = X0 + (o.x - m.x) * m.s, y = G - low; let gx = hx, gy = hy; if (o.k === 'star' || o.k === 'sun') gx = gy = R * 2.1; else if (o.air) gx = gy = R * 1.2; else if (o.ring) gx = R * 2.34, gy = R * 1.3;
    if (x - gx > w || x + gx < 0) continue; const p = flat_ ? P.flat : P.ball, U = p.u, T0 = o.map && pic(o.map, o.ext); if (o.map && !T0) continue; const age = o.map ? Math.min(1, (performance.now() - born[o.map]) / 500) : 1; if (age < 1) dirty = true; const fade = age * Math.min(1, (R - .35) / 1.2);
    gl.useProgram(p.p); gl.uniform2f(U.size, w, h); gl.uniform2f(U.at, x, pass ? y : 2 * G - y + 4); gl.uniform2f(U.ext, gx, gy); gl.uniform1f(U.flip, pass ? 1 : -1); gl.uniform1f(U.fade, fade * (pass ? 1 : .13)); if (T0) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T0); gl.uniform1i(U.im, 0); }
    if (flat_) { gl.uniform2f(U.half_, hx, hy); gl.uniform1f(U.add, o.add || 0); }
    else { const rt = o.ring && pic('../img/rings_z', '.png'); gl.uniform1i(U.im2, 1); if (rt) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, rt); } gl.uniform1f(U.r, R); gl.uniform1f(U.spin, (o.spin || 0) + (o.wob ? Math.sin(clock * .25) * .45 : -clock * .05)); gl.uniform1f(U.tip, o.tip || .001); gl.uniform1f(U.ring, rt ? 1 : 0); gl.uniform1f(U.air, o.air || 0); gl.uniform1f(U.time, clock); gl.uniform1f(U.grain, o.g || 6); gl.uniform1f(U.kind, o.k === 'ball' ? 0 : o.k === 'sun' ? 2 : 1); gl.uniform3fv(U.c1, o.c || [1, 1, 1]); gl.uniform3fv(U.c2, o.c2 || o.c || [1, 1, 1]); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); if (pass) spots.push({ i, x, y, hx: o.cut ? R * 2.2 : hx, hy: o.cut ? R * 1.6 : hy, top: G - (o.cut ? o.d * 1.6 * m.s : 2 * hy) });
  }
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; const used = [], cur = Math.round(t);
  if (sh) back(sh); else spots.sort((a, b) => (Math.abs(a.i - t) - Math.abs(b.i - t))); if (!sh) for (const s of spots) { const o = T[s.i], me = s.i === cur; c.font = `${me ? 600 : 500} ${me ? 15 : 13}px Lexend,"Trebuchet MS",sans-serif`; const tw = c.measureText(o.n).width, small = s.hy < 7; if (s.hy < (me ? 2.4 : 5) || s.x < 6 - s.hx * .5 || s.x > w + s.hx * .2) continue; let y = s.top - 10; if (y < 58) continue; const x = Math.max(tw / 2 + 10, Math.min(w - tw / 2 - 10, s.x)); if (Math.abs(x - s.x) > Math.max(30, s.hx * .8)) continue; const b = [x - tw / 2 - 7, y - 14, x + tw / 2 + 7, y + 5]; if (used.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])) continue; used.push(b); if (small && !me) c.globalAlpha = .75; c.lineWidth = 4; c.strokeStyle = '#070d28cc'; c.strokeText(o.n, x, y); c.fillStyle = me ? '#fff' : '#c3c9ea'; c.fillText(o.n, x, y); c.globalAlpha = 1; }
}
// names for a look-back: the smallest and the biggest first, the rest wherever there is room, stepping up when it is crowded
function back(q) {
  const used = []; c.font = '500 13px Lexend,"Trebuchet MS",sans-serif'; for (const s of spots.filter(s => s.i >= q.a && s.i <= q.b).sort((a, b) => (a.i === q.a ? -2 : a.i === q.b ? -1 : 0) - (b.i === q.a ? -2 : b.i === q.b ? -1 : 0) || b.i - a.i)) {
    const o = T[s.i], n = o.n.split(',')[0], tw = c.measureText(n).width, end = s.i === q.a || s.i === q.b; if (s.hy < .5) continue; if (s.i === q.a && s.hy < 26) { const y = ground() + 22, x = Math.max(tw / 2 + 10, s.x); c.lineWidth = 4; c.strokeStyle = '#070d28cc'; c.strokeText(n, x, y); c.fillStyle = '#fff'; c.fillText(n, x, y); continue; } const lo = Math.max(14, s.x - s.hx) + tw / 2, hi = Math.min(w - 12, s.x + s.hx) - tw / 2, x = Math.max(tw / 2 + 10, Math.min(w - tw / 2 - 12, s.i === q.b && hi > lo ? (lo + hi) / 2 : s.x));
    for (let k = 0; k < (end ? 8 : 5); k++) { const y = Math.max(72, s.top - 12) - k * 19, b = [x - tw / 2 - 7, y - 14, x + tw / 2 + 7, y + 5]; if (y < 66 || used.some(g => b[0] < g[2] && b[2] > g[0] && b[1] < g[3] && b[3] > g[1])) continue; used.push(b); if (k) { used.push([s.x - 3, y + 5, s.x + 3, s.top - 2]); c.beginPath(); c.moveTo(s.x, y + 6); c.lineTo(s.x, s.top - 3); c.strokeStyle = '#ffffff70'; c.lineWidth = 1; c.stroke(); } c.lineWidth = 4; c.strokeStyle = '#070d28cc'; c.strokeText(n, x, y); c.fillStyle = end ? '#fff' : '#c3c9ea'; c.fillText(n, x, y); break; }
  }
}
function words() { const i = Math.round(t), q = looking(t); if (q) { if (now_ !== q) { now_ = q; $('rname').textContent = q.big; $('rbig').textContent = q.big; $('rsub').textContent = q.sub; $('rgo').hidden = true; for (const b of $('rchips').children) b.ariaPressed = false; $('rat').setAttribute('aria-valuetext', q.big); } } else if (i !== now_) { now_ = i; const o = T[i]; $('rname').textContent = o.n; $('rbig').textContent = o.big + '. '; $('rsub').textContent = o.sub + '.'; $('rgo').hidden = !(o.go && Ride.has(o.go)); $('rat').setAttribute('aria-valuetext', o.n); for (const b of $('rchips').children) if (b.ariaPressed = +b.dataset.i === i) $('rchips').scrollTo({ left: b.offsetLeft - w * .4, behavior: still ? 'auto' : 'smooth' }); } $('rat').value = t / N; $('rplay').textContent = playing ? 'Pause' : t >= N - .01 ? 'Play again' : 'Play'; }
function set(v) { t = Math.max(0, Math.min(N, v)); dirty = true; words(); }
let rest = 0; const hold = q => rest = q.show === undefined ? 1000 : 4200;                 // a breath at every stop, longer when we look back
function play(v) { playing = v; goal = null; rest = 0; if (v && t >= N - .01) t = 0; if (v && !t) rest = 1200; seenAt = performance.now(); words(); }
function frame(now) {
  if (!on) return; if (now - last < 250) slow = slow * .94 + (now - last) * .06; if (slow > 30 && fine_ > .6) { fine_ = Math.max(.6, fine_ * .85); slow = 20; size(); } const dt = Math.min(60, now - last); last = now; if (!still || playing) { clock += dt / 1000; dirty = true; }
  if (playing && rest > 0) rest -= dt * speed();
  else if (playing) { let j = 0; while (j < KEYS.length - 2 && KEYS[j + 1].t <= t + 1e-6) j++; const p = KEYS[j], q = KEYS[j + 1], L = q.t - p.t, u = (t - p.t) / L, jump = Math.abs(Math.log10(stand(p).s / stand(q).s)), pace = L / (1050 + 650 * jump), v = t + dt * pace * speed() * (.16 + 1.9 * Math.sin(Math.PI * u) ** 2);
    if (v >= q.t - 1e-4) { set(q.t); hold(q); Music.chime(q.t / N); } else set(v); if (t >= N) { playing = false; words(); } }
  else if (goal !== null) { const k = still ? 1 : 1 - Math.exp(-dt / 300), far = goal - t; set(Math.abs(far) < .004 ? goal : t + Math.sign(far) * Math.min(Math.abs(far) * k, dt * .02)); if (t === goal) goal = null; }
  else if (Math.abs(push) > 1e-5 && !ptr.size) { set(t + push * dt); push *= Math.exp(-dt / 240); }
  document.body.classList.toggle('calm', playing && now - Ride.touched() > 2500); if (dirty) { dirty = false; draw(); } requestAnimationFrame(frame);
}
function size() { const r = box.getBoundingClientRect(); if (!r.width) return; w = r.width; h = r.height; dpr = Math.min(2, devicePixelRatio || 1); const g = Math.min(dpr, 1.6) * fine_; cv.width = w * g; cv.height = h * g; ov.width = w * dpr; ov.height = h * dpr; dirty = true; }
// hands: drag along the line, scroll or pinch to back away or come closer, tap something to go to it
const ptr = new Map(); let push = 0, path = 0, pinch = 0, when = 0;
ov.onpointerdown = e => { ov.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); path = 0; push = 0; goal = null; if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } };
ov.onpointermove = e => { const q = ptr.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); path += Math.hypot(dx, dy); if (path > 6 && playing) play(false); if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); set(t + Math.log(pinch / d) * 1.3); pinch = d; return; } if (path > 6) { const v = -dx / (w * .45); set(t + v); const now = performance.now(); push = push * .6 + v / Math.max(8, now - when) * .4; when = now; } };
ov.onpointerup = ov.onpointercancel = e => { ptr.delete(e.pointerId); if (performance.now() - when > 90) push = 0; if (path <= 6 && e.type === 'pointerup') { const r = ov.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, s = spots.filter(s => Math.abs(x - s.x) < s.hx + 10 && Math.abs(y - s.y) < s.hy + 24).sort((a, b) => a.hx - b.hx)[0]; if (s) { playing = false; goal = s.i; words(); } } };
ov.addEventListener('wheel', e => { e.preventDefault(); if (playing) play(false); goal = null; set(t + Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * .0022); }, { passive: false });
$('rat').oninput = e => { playing = false; goal = null; set(+e.target.value * N); }; $('rplay').onclick = () => play(!playing); $('rgo').onclick = () => { const g = T[Math.round(t)].go; Ride.visit(g); };
$('rchips').replaceChildren(...T.flatMap((o, i) => { if (!o.chip) return []; const b = document.createElement('button'); b.textContent = o.chip; b.dataset.i = i; b.onclick = () => { playing = false; goal = i; words(); }; return [b]; }));
new ResizeObserver(size).observe(box);
return { T, N, LOOK, visit() {}, has: () => false, touched: () => 0, set speed(f) { speed = f; }, show(first) { if (on) return; on = true; box.hidden = $('ridebar').hidden = false; if (!gl) start(); size(); now_ = -1; if (first) t = 0; play(!still); last = performance.now(); requestAnimationFrame(frame); }, hide() { on = playing = false; box.hidden = $('ridebar').hidden = true; if (gl) { for (const k in tex) if (tex[k]) gl.deleteTexture(tex[k]); tex = {}; } }, toggle: () => play(!playing), jump(v) { playing = false; goal = null; set(v); }, get s() { return { t, playing, goal, rest, name: T[Math.round(t)].n }; } };
})();
