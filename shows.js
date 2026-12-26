const Shows = (() => {
  const TAU = 2 * Math.PI, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => {
    x = lim((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  }, mix = (a, b, k) => a + (b - a) * k;
  const rng = (s) => () => {
    s |= 0;
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const EV = {
    rings: { chip: "Fly through Saturn’s rings", secs: 92, of: "saturn", go: "Visit Saturn", look: [0, 0], way: [[0, 0, 1, 0, 0], [0.16, 0.2, 1, 0, 0], [0.28, 0.38, 1, 0, 0], [0.36, 0.47, 1, 0, 0], [0.6, 0.68, 1, 0, 0], [0.7, 0.84, 1, 0, 0], [0.8, 1, 1, 0, 0], [1, 1.3, 1, 0, 0]], says: [
      [0, "Saturn’s rings", "Wide enough to reach most of the way from Earth to the Moon"],
      [0.17, "They look solid", "But in most places they are only as thick as a house is tall"],
      [0.3, "Going in", "Every ring is a crowd of separate pieces, all circling Saturn"],
      [0.39, "They are pieces of ice", "Some are like grains of sugar, some are as big as a house"],
      [0.53, "Everything here is falling", "It goes around so fast that it always misses the planet"],
      [0.67, "Out the other side", "Nobody knows for sure how the rings got there. One idea is a moon that broke apart"],
      [0.86, "The night side", "Sunlight shines through the rings. Only a spaceship can see this view"]
    ] },
    moon: { chip: "How the Moon was made", secs: 96, of: "moon", go: "Visit the Moon", look: [0, 0], way: [[0, 0, 5.8, 0.25, 0.3, 0], [0.1, 0.07, 2.5, 0.1, 0.16, "theia"], [0.19, 0.165, 4.4, -0.1, 0.2, 0], [0.25, 0.203, 3.3, -0.15, 0.2, "hit"], [0.34, 0.235, 2.9, 0.05, 0.3, "hit"], [0.45, 0.36, 8.6, 0.3, 0.5, 0], [0.55, 0.5, 2.6, 0.5, 0.3, "moon"], [0.67, 0.64, 1.9, 0.55, 0.22, "moon"], [0.78, 0.82, 1.5, 0.5, 0.15, "moon"], [0.89, 0.975, 1, 0.35, 0.1, "moon"], [1, 1, 7.2, 0.55, 0.3, 0]], says: [
      [0, "Young Earth, 4.5 billion years ago", "It was still hot and new. There was no Moon yet"],
      [0.07, "Another planet is coming", "It is about as big as Mars. We call it Theia"],
      [0.2, "They crash", "Most scientists think this is how we got our Moon"],
      [0.29, "Both of them melt", "The rock turns to glowing liquid, and the two planets mix together"],
      [0.39, "Melted rock flies into space", "Some falls back. The rest circles the Earth"],
      [0.51, "The pieces clump together", "They pull on each other until one big ball is left"],
      [0.7, "The new Moon sweeps up what is left", "The last big hits made craters we can still see"],
      [0.84, "It cools down", "The dark patches are old floods of lava"],
      [0.93, "Our Moon", "It started out more than ten times closer than it is today"]
    ] },
    birth: { chip: "The solar system is born", secs: 104, of: "disk", look: [0, 0], way: [[0, 0, 9, 0.3, 0.5, 0], [0.1, 0.1, 6.2, 0.4, 0.4, 0], [0.22, 0.25, 5.6, 0.6, 0.5, 0], [0.32, 0.38, 3.2, 0.7, 0.35, 0], [0.39, 0.44, 2.3, 0.8, 0.22, 0], [0.49, 0.54, 4.6, 1, 0.55, 0], [0.59, 0.66, 1.5, 1.3, 0.4, "pl4"], [0.68, 0.76, 1, 1.7, 0.35, "pl5"], [0.78, 0.905, 0.36, 2.75, 0.28, "pl2"], [0.88, 0.965, 2.6, 2.3, 0.4, 0], [1, 1, 7, 2.6, 0.5, 0]], says: [
      [0, "A cold, dark cloud", "Gas and dust, bigger than the whole solar system"],
      [0.13, "It falls inward and spins faster", "Like a skater pulling in their arms"],
      [0.32, "The Sun lights up", "The middle got so squeezed and so hot that it began to shine"],
      [0.43, "A spinning disk is left over", "Everything we know, even you, is made of what was in it"],
      [0.55, "Jupiter grows first", "It sweeps up gas and dust and clears a path of its own"],
      [0.65, "Then Saturn", "It grabbed gas too. The rings came later"],
      [0.75, "Our Earth", "Built out of smaller rocks that crashed and stuck together"],
      [0.86, "The young Sun blows the last dust away", "The planets stay behind"],
      [0.94, "Our solar system", "Planets and gaps are drawn extra big here so you can see them"]
    ] },
    holes: { chip: "Two black holes crash", secs: 88, of: "sgra", go: "Visit a black hole", look: [0, 0], way: [[0, 0, 30, 0.1, 0.22, 0], [0.13, 0.13, 15, 0.3, 0.1, 0], [0.27, 0.32, 13, 0.6, 0.75, 0], [0.42, 0.5, 11, 0.9, 1.15, 0], [0.55, 0.625, 7.4, 1.2, 0.5, 0], [0.62, 0.652, 6.4, 1.35, 0.3, 0], [0.67, 0.662, 8, 1.45, 0.28, 0], [0.8, 0.78, 27, 1.7, 0.4, 0], [0.91, 0.95, 12, 1.9, 0.2, 0], [1, 1, 7, 2.1, 0.12, 0]], says: [
      [0, "Two black holes circle each other", "We can only see them because they bend the starlight behind them"],
      [0.14, "Nothing gets out", "Not even light. The black part is the shadow they leave on the sky"],
      [0.29, "Seen from above", "They are shaking space itself, and that slowly pulls them together"],
      [0.45, "Closer and faster", "Near the end they circle many times every second"],
      [0.61, "They become one", "For an instant this is more powerful than all the stars in the universe"],
      [0.7, "Space ripples", "Drawn extra big here. The first ones we ever felt, in 2015, moved us far less than the width of an atom"],
      [0.88, "One bigger black hole", "It weighs a little less than the two did. The rest became the ripples"]
    ] },
    fall: { chip: "Fall into a black hole", secs: 88, of: "m87", go: "Visit the real one", look: [0, 0], way: [[0, 0, 34, 0.2, 0.16, 0], [0.14, 0.2, 17, 0.5, 0.13, 0], [0.28, 0.4, 7.5, 0.9, 0.3, 0], [0.42, 0.6, 2.6, 1.3, 0.5, 0], [0.52, 0.7, 1.25, 1.6, 0.55, 0], [0.62, 0.78, 0.8, 1.8, 0.5, 0], [0.78, 0.88, 0.3, 2.2, 0.45, 0], [0.92, 0.96, 0.035, 2.6, 0.42, 0], [1, 1, 0.012, 2.8, 0.4, 0]], says: [
      [0, "A giant black hole", "Bigger than our whole solar system. We are going in"],
      [0.13, "It bends light around itself", "The arch over the top is really the back of the glowing ring"],
      [0.27, "Past the hot gas", "It circles at close to the speed of light"],
      [0.38, "Time gets strange", "Hover close to the edge for one hour, and years could go by back home"],
      [0.5, "The point of no return", "Nothing gets back out from here. In one this big, you would not feel a thing"],
      [0.62, "Inside", "You can still see the stars outside. They can never see you again"],
      [0.76, "The sky squeezes into a ring", "All the light from outside gets pressed into one thin band around you"],
      [0.92, "The middle", "Nobody knows what happens here. It is one of the biggest mysteries there is"]
    ] },
    dino: { chip: "The asteroid that ended the dinosaurs", secs: 96, of: "eros", go: "Visit an asteroid", look: [0, 0], way: [[0, 0, 46e-4, -0.2, 0.75, "rock"], [0.11, 0.13, 34e-4, -0.42, 0.95, "rock"], [0.2, 0.245, 5e-3, -0.5, 1, "rock"], [0.265, 0.2985, 0.8, -0.3, 0.4, "site"], [0.31, 0.302, 0.55, -0.1, 0.13, "site"], [0.38, 0.33, 0.95, 0.05, 0.16, "site"], [0.47, 0.385, 1.9, 0.15, 0.5, "site"], [0.58, 0.5, 3.1, 0.2, 0.95, 0], [0.7, 0.66, 3, 0.1, 1, 0], [0.84, 0.86, 2.8, 0, 1.02, 0], [1, 1, 2.35, -0.1, 0.98, 0]], says: [
      [0, "A mountain in space", "66 million years ago, this rock was about 6 miles wide"],
      [0.1, "Earth is in the way", "It is moving about 20 times faster than a bullet"],
      [0.21, "Last seconds", "It goes from space to the ground in just a few seconds"],
      [0.295, "It hits Mexico", "The hole it made is over 100 miles wide. It is still there, buried"],
      [0.4, "Rock is thrown into space", "It falls back all over the world, and the sky glows hot"],
      [0.56, "The Sun goes dark", "Dust and smoke block the light for years. Plants die, then the animals that eat them"],
      [0.72, "Slowly, the sky clears", "Three out of every four kinds of plants and animals are gone"],
      [0.88, "Life comes back", "A few small dinosaurs made it. We call them birds"]
    ] },
    percy: { chip: "Land on Mars with Perseverance", secs: 112, of: "mars", go: "Stand where it landed", land: "first", look: [0, 0], way: [[0, 0, 30, -0.75, 0.5, 0], [0.12, 0.12, 15, -0.35, 0.3, 0], [0.2, 0.2, 13, 0.25, 0.1, 0], [0.3, 0.3, 11.5, 0.75, 0.02, 0], [0.36, 0.36, 34, 0.8, 0.02, 0], [0.39, 0.39, 78, 0.7, 0.06, "chute"], [0.43, 0.43, 38, 0.5, -0.55, "canopy"], [0.455, 0.455, 15, 0.3, 0.5, 0], [0.475, 0.475, 13, 0.2, 1.12, "shield"], [0.51, 0.51, 26, 0.1, 1.2, "shield"], [0.55, 0.55, 24, -0.1, 0.5, 0], [0.6, 0.6, 13, -0.35, 0.12, 0], [0.7, 0.7, 11.5, -0.5, 0.14, "mid"], [0.78, 0.78, 19, -0.3, 0.1, "mid"], [0.845, 0.845, 17, 0, 0.11, "mid"], [0.9, 0.9, 12, 0.25, 0.14, "rover"], [1, 1, 6.6, 0.62, 0.13, "rover"]], says: [
      [0, "Almost there", "Seven months in space. The rover is folded up inside. This really happened, on February 18, 2021"],
      [0.11, "It is on its own", "A radio call to Mars takes 11 minutes, so nobody can steer it from home"],
      [0.19, "The air catches fire", "It hits the sky at 12,000 miles an hour. The shield gets hotter than lava"],
      [0.36, "Parachute", "As wide as a 7 story building is tall. The stripes hide a secret message: Dare Mighty Things"],
      [0.455, "The shield drops away", "Now the rover can see the ground. It checks the view against its own map to find a safe spot"],
      [0.56, "Let go and fire the jets", "The parachute flies off, and eight jets slow the fall"],
      [0.69, "The sky crane", "It lowers the rover on ropes, so the jets do not blow dust all over it"],
      [0.845, "Touchdown", "The ropes are cut and the crane flies far away"],
      [0.92, "Jezero Crater", "A lake filled this place billions of years ago. The rover is looking for signs of tiny ancient life"]
    ] },
    web: { chip: "The universe grows its web", secs: 88, of: "web", go: "Fly to the web", look: [0, 0], way: [[0, 0, 24, 0.5, 0.3, 0], [0.16, 0.13, 13, 0.7, 0.25, 0], [0.3, 0.34, 20, 1, 0.3, 0], [0.45, 0.6, 17, 1.3, 0.35, 0], [0.6, 0.8, 5.5, 1.7, 0.25, "knot"], [0.74, 0.92, 4.2, 2.4, 0.1, "knot"], [0.86, 0.98, 9, 2.8, 0.25, "knot"], [1, 1, 17, 3.2, 0.3, 0]], says: [
      [0, "After the Big Bang", "Everything was spread out almost perfectly evenly"],
      [0.13, "Gravity starts to pull", "Places with a tiny bit extra pulled in more and more"],
      [0.34, "A web takes shape", "Long threads, with great empty spaces between them"],
      [0.53, "Into one of the knots", "Galaxies slide along the threads and pile up where they cross"],
      [0.68, "A city of galaxies", "A big one holds thousands, each with billions of stars"],
      [0.86, "The web of galaxies", "It is the biggest thing there is. We live on one of the threads"]
    ] }
  };
  const HEAD = `#version 300 es
precision highp float;precision highp int;precision highp sampler3D;in vec2 t;out vec4 o;uniform sampler3D N;uniform vec2 f,mid;uniform float D,T,tm,lite;uniform mat3 R;uniform vec3 EY;
float n3(vec3 p){return texture(N,p*.125).r;}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03+1.7)*.27+n3(p*4.1+4.1)*.15+n3(p*8.3+2.)*.08;}
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float dith(){return fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);}
vec2 ball(vec3 e,vec3 d,float r){float b=dot(e,d),h=b*b-dot(e,e)+r*r;return h<0.?vec2(1e9,-1e9):vec2(-b-sqrt(h),-b+sqrt(h));}
`;
  const SKYF = `uniform sampler2D way;
vec3 stars(vec3 d,float blur){vec3 c=vec3(0);for(int k=0;k<2;k++){float s=k==0?34.:80.;vec3 a=abs(d);vec3 g;vec2 u;float w;if(a.x>a.y&&a.x>a.z){u=d.yz/a.x;w=d.x>0.?1.:2.;}else if(a.y>a.z){u=d.xz/a.y;w=d.y>0.?3.:4.;}else{u=d.xy/a.z;w=d.z>0.?5.:6.;}u*=s;vec2 i=floor(u);vec3 q=vec3(i,w+float(k)*9.);float r=h1(q);if(r>.72){vec2 p=vec2(h1(q+3.1),h1(q+7.7))*.7+.15;float e=length(u-i-p)/s,sz=.0011+blur*.75,m=pow((r-.72)/.28,7.)*2.6+.07;c+=mix(vec3(1.,.72,.45),vec3(.62,.78,1.),h1(q+5.5))*m*exp(-e*e/(sz*sz))*min(1.,1.3e-6/(sz*sz)+.12);}}return c;}
vec3 sky(vec3 d){vec2 u=vec2(atan(d.x,-d.z)/6.28318+.5,.5-asin(clamp(d.y,-1.,1.))/3.14159);vec3 k=textureLod(way,u,0.).rgb;float l=dot(k,vec3(.33));return pow(k,vec3(2.6))*(.05+.62*l*l*l);}`;
  const HOLES = HEAD + SKYF + `uniform vec3 a1,a2;uniform float r1,r2,wave,front;
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);vec3 p=I*EY,v=I*d;
// ripples spread out from the crash
if(wave>.001){float b=-dot(p,v);vec3 c=p+v*b;float r=length(c),an=atan(c.z,c.x);float w=sin(r*1.9-front*1.9-2.*an)*exp(-pow((r-front)/3.4,2.))*wave*smoothstep(3.2,6.5,r);v=normalize(v+normalize(c+1e-4)*w*.05);}
vec3 v0=v;float dark=0.;int n=lite>.5?54:84;float near=1e9;for(int i=0;i<84;i++){if(i>=n)break;vec3 x1=p-a1,x2=p-a2;float d1=length(x1),d2=length(x2);if(d1<r1||(r2>0.&&d2<r2)){dark=1.;break;}float l=min(d1-r1*.8,r2>0.?d2-r2*.8:1e3);if(l>D*1.2&&dot(p,v)>0.)break;float st=clamp(l*.22,.035,2.2);vec3 h1_=cross(x1,v),h2_=cross(x2,v);vec3 a=-1.5*r1*dot(h1_,h1_)*x1/pow(d1,5.);if(r2>0.)a+=-1.5*r2*dot(h2_,h2_)*x2/pow(d2,5.);v+=a*st;p+=normalize(v)*st;v=normalize(v);near=min(near,l);}
vec3 c=vec3(0);if(dark<.5){float bl=min(.05,length(fwidth(v))*.6);c=sky(v);c=pow(c,vec3(1.25))*1.5/(1.+1.1*dot(c,vec3(.33)))+stars(v,bl*.6)*1.7;}
o=vec4(c,1.);}`;
  const FALL = HEAD + SKYF + `uniform float beta,shut,tip,ex,occ;
vec3 gas(vec3 p,vec3 v,out float a){float r=length(p.xz);a=0.;if(r<2.6||r>12.5)return vec3(0);float an=atan(p.z,p.x),w=5.5/pow(r,1.5),q=0.;for(int k=0;k<2;k++){float ph=fract(tm/9.+float(k)*.5),b=an+w*(ph-.5)*9.*.6;vec2 c=vec2(cos(b),sin(b))*r;float n=n3(vec3(c*.9,r*1.7+float(k)*5.))*.5+n3(vec3(c*2.6,r*5.+float(k)*3.))*.32+n3(vec3(c*.35,r*11.))*.3;q+=n*(1.-abs(ph*2.-1.));}
float e=smoothstep(2.6,3.4,r)*smoothstep(12.5,6.5,r);a=clamp(e*smoothstep(.22,.78,q)*1.25,0.,1.)*.93;float h=clamp((r-2.8)/7.5,0.,1.);vec3 c=mix(vec3(3.4,2.75,2.1),vec3(1.7,.55,.13),pow(h,.55));vec3 t_=normalize(vec3(-p.z,0,p.x))*sqrt(.5/max(r-1.,.6));float g=1./max(1.-dot(t_,-v),.35);g=mix(1.15,g,occ);return c*pow(g,2.6)*(.3+1.1*q)*pow(3.2/r,.9)*1.5;}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);d=vec3(d.x,d.y*cos(tip)-d.z*sin(tip),d.y*sin(tip)+d.z*cos(tip));vec3 p=I*EY,n=I*d;float r0=length(p);vec3 u0=p/r0;float ca=dot(n,u0);vec3 v=normalize(n+beta*u0);vec3 col=vec3(0);float tr=1.,dark=beta>1.&&1.+beta*ca<=0.?1.:0.;int m=dark>.5?0:lite>.5?70:120;float out_=max(r0*1.25,15.);
for(int i=0;i<120;i++){if(i>=m){if(r0<1.)dark=1.;break;}float r=length(p),in_=dot(p,v);if(in_<0.&&r<min(1.,r0)*.985){dark=1.;break;}if(r>out_&&in_>0.)break;vec3 h=cross(p,v);float st=clamp(r*(r<4.?.09:.16),1e-4,3.)/max(length(v),1e-4);vec3 a=-1.5*dot(h,h)*p/pow(r,5.);v+=a*st*.5;vec3 q=p+v*st;float r2=length(q);v+=-1.5*dot(h,h)*q/pow(r2,5.)*st*.5;
if(q.y*p.y<0.){vec3 x=mix(p,q,p.y/(p.y-q.y));float k;vec3 c=gas(x,normalize(v),k);col+=tr*k*c;tr*=1.-k*occ;}p=q;}
float g=1./max(1.+beta*ca,.12);if(dark<.5){vec3 w=normalize(v);float bl=min(.03,length(fwidth(w))*.6);vec3 c=sky(w);c=pow(c,vec3(1.35))*1.1/(1.+dot(c,vec3(.33)))+stars(w,bl*.6)*1.7;c*=mix(vec3(1.,.55,.3),vec3(.8,.92,1.25),clamp(g-.4,0.,1.));col+=tr*c;}
col*=clamp(pow(g,1.6),.1,1.9)*ex;o=vec4(col*(1.-shut),1.);}`;
  const DINO = HEAD + SKYF + `uniform sampler2D map;uniform vec3 ro,sun;uniform mat3 G;uniform float rk,air,age,ejh,ejr,heat,soot,dead,hot;
float rock(vec3 p){float l=length(p);vec3 q=p/l;vec3 z=p*vec3(1.,1.22,.92);float s=length(z)-(.66+.6*(n3(q*1.7+3.)-.2)+.17*(n3(q*4.3+9.)-.4));for(int i=0;i<3;i++){float k=i==0?2.1:i==1?4.2:8.;vec3 c=q*k+float(i)*7.,b=floor(c);float m=1.;for(int j=0;j<8;j++){vec3 o_=b+vec3(j&1,j>>1&1,j>>2);vec3 h=o_+.25+.5*vec3(h1(o_+.5),h1(o_+1.5),h1(o_+2.5));m=min(m,length(c-h)/(.35+.3*h1(o_+4.5)));}s+=(.12*smoothstep(1.,.2,m)-.035*exp(-pow((m-1.02)/.16,2.)))/k*1.35;}return s*.62;}
vec3 earth(vec3 p,vec3 d,out float sea){vec3 n=G*p;vec2 uv=vec2(atan(n.x,n.z)/6.28318+.5,acos(clamp(n.y,-1.,1.))/3.14159);vec3 c=pow(textureLod(map,uv,0.).rgb,vec3(2.1));sea=smoothstep(.0,.05,c.b-max(c.r,c.g)*.95);float l=dot(c,vec3(.3,.5,.2));vec3 bare=mix(vec3(.16,.10,.06),vec3(.3,.22,.15),clamp(l*3.,0.,1.));return mix(c,bare,dead*(1.-sea));}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);vec3 e=I*EY;d=I*d;vec3 col=(sky(d)*.8+stars(d,.0006))*(1.-hot*.8);float end=1e9;vec3 S=vec3(0,1,0);
vec2 b=ball(e,d,1.);float bb=dot(e,d),im=sqrt(max(0.,dot(e,e)-bb*bb));bool hitE=b.x>0.&&b.x<1e8;
if(hitE){end=b.x;vec3 p=e+d*b.x,n=p;float sea;vec3 c=earth(p,d,sea);float l=dot(n,sun),day=smoothstep(-.08,.25,l);float cth=acos(clamp(n.y,-1.,1.));
 vec3 q=p*2.6+vec3(tm*.004,0,0);float cn=fb(q+fb(q*1.7)*1.6),cl=smoothstep(.485,.66,cn+(n3(p*19.+cn*4.)-.5)*.15+(n3(p*47.)-.5)*.09)*(.6+.4*n3(p*9.));float band=smoothstep(ejr+.12,ejr-.18,cth+(cn-.5)*.5);cl*=1.-band*heat*.95;
 c=mix(c*1.95,c*vec3(.55,.75,1.)*1.25,sea);vec3 g=c*max(l,0.)*(1.-.55*band*heat);if(sea>.1)g+=vec3(1.,.9,.75)*pow(max(dot(reflect(d,n),sun),0.),50.)*.7*sea*(1.-soot);g=mix(g,vec3(1.)*max(l+.05,0.)*1.05,cl*(1.-soot)*.9);
 g*=1.-soot*.93;float sm=.45+.9*fb(p*3.4+vec3(tm*.012,3.,0.)+fb(p*2.)*2.);g=mix(g,vec3(.085,.06,.045)*sm*(.12+max(l+.15,0.))*1.5,soot);
 // hot ground spreading out from the hole, then the whole sky glowing as the rock falls back
 float w1=n3(p*24.)*.6+n3(p*61.)*.4;float hole=smoothstep(.028,.016,cth+(w1-.5)*.01)*hot;g+=vec3(4.,1.2,.2)*hole*(.5+w1)+vec3(3.,.7,.1)*exp(-cth*cth/(.0025+ejr*ejr*.12))*hot*hot*.8;
 float fire=pow(fb(p*5.+vec3(0,tm*.05,0)),2.2)*2.4+pow(max(0.,1.-abs(n3(p*31.+tm*.1)*2.-1.)),7.)*.7;g+=vec3(1.5,.27,.025)*fire*fire*1.5*band*heat+vec3(.22,.045,.008)*band*heat;
 col=g;float rim=pow(1.-max(dot(n,-d),0.),3.2);col+=mix(vec3(.22,.45,1.),vec3(.7,.3,.12),clamp(soot+heat*.7,0.,1.))*rim*(day*.85+heat*band*.6)*(1.-soot*.6);}
else if(bb<0.){float x=im-1.;vec3 cp=normalize(e-d*bb);float l=smoothstep(-.25,.35,dot(cp,sun));col+=mix(vec3(.2,.45,1.),vec3(.8,.3,.1),clamp(soot+heat*.7,0.,1.))*exp(-x*42.)*(l+heat*.7)*(1.-soot*.5);}
// the curtain of rock thrown up
if(ejh>.002){float H=ejh*1.35;vec2 z=ball(e-S*.98,d,H*1.5+.05);float a0=max(z.x,0.),a1=min(z.y,end);if(a1>a0&&z.x<1e8){int n=lite>.5?36:64;float st=(a1-a0)/float(n),x=a0+st*dith(),tr=1.;vec3 ac=vec3(0);for(int i=0;i<64;i++){if(i>=n||tr<.02)break;vec3 p=e+d*x;float r=length(p),h=r-1.,th=acos(clamp(p.y/r,-1.,1.));if(h<H&&h>0.){float hh=h/H;vec3 np=vec3(p.x,p.y*.55-age*3.,p.z)/(.12+ejh*.75);float no=fb(np*3.2),fine=n3(np*15.);float rad=.022+.17*ejh+H*(.62*pow(hh,1.25));float wd=(.018+.10*ejh)*(.7+hh*.9);float k=exp(-pow((th-rad-(no-.5)*.45*ejh)/wd,2.));k*=smoothstep(1.,.55,hh+(no-.5)*.8)*smoothstep(.28,.62,no*.75+fine*.3);float core=exp(-pow(th/(.02+.10*ejh),2.))*smoothstep(1.,.1,hh*1.25+(no-.5)*.6)*.9;k=k*1.5+core;
  if(k>.004){float T_=clamp(1.25-hh*1.05-age*1.6+(fine-.5)*.5,0.,1.);vec3 g=vec3(.30,.22,.17)*(.25+.85*clamp(dot(normalize(vec3(p.x,.25,p.z)),sun)*.5+.55,0.,1.))+vec3(3.6,1.05,.16)*T_*T_*(.5+hot)+vec3(1.4,1.1,.6)*pow(T_,6.)*2.;float dn=k*9./(.05+ejh);tr*=exp(-dn*st);ac+=tr*dn*st*g;}}x+=st;}col=col*tr+ac;}
 float s2=dot(S*1.01-e,d);float g2=length(cross(e-S*1.01,d));if(s2>0.)col+=vec3(1.,.8,.55)*hot*hot*(.0016/(g2*g2+.0004)+.05/(g2+.05));}
// the rock itself, at its true size
if(rk>0.){vec2 z=ball(ro/rk,d,1.25);if(z.x<1e8&&z.y>0.){float u=max(z.x,0.);bool h=false;vec3 q0=ro/rk;for(int i=0;i<48;i++){float m=rock(q0+d*u);if(m<.0025){h=true;break;}u+=m;if(u>z.y)break;}if(h){vec3 p=q0+d*u;vec2 q=vec2(.007,0);vec3 n=normalize(vec3(rock(p+q.xyy)-rock(p-q.xyy),rock(p+q.yxy)-rock(p-q.yxy),rock(p+q.yyx)-rock(p-q.yyx)));n=normalize(n+(vec3(n3(p*21.),n3(p*21.+7.),n3(p*21.+13.))-.5)*.42+(vec3(n3(p*55.),n3(p*55.+7.),n3(p*55.+13.))-.5)*.3);float l=max(dot(n,sun),0.);float al=.5+.7*fb(p*6.);col=vec3(.34,.30,.26)*al*l*2.3+vec3(.05,.08,.13)*max(-dot(n,normalize(ro)),0.)*.35*al;col+=vec3(3.,1.1,.25)*air*(.4+1.6*pow(1.-max(dot(n,-d),0.),2.)+l*.5);}}
 float g=length(cross(ro,d))/rk;if(air>0.&&dot(-ro,d)>0.)col+=vec3(2.6,1.1,.35)*air*(.5/(g*g*.3+.4));}
o=vec4(col,1.);}`;
  const MARSG = HEAD + SKYF + `precision highp sampler2DShadow;uniform sampler2D map,j1,j2,j3,j4,jh;uniform sampler2DShadow sh;uniform vec3 sun,Lo,stg;uniform mat3 Lm,G;uniform float h,far_,down,low;
const float RP=3389500.;
vec3 air(vec3 d){float a=dot(normalize(d.xz+1e-5),normalize(sun.xz))*.5+.5,g=max(dot(d,sun),0.);vec3 lo=mix(vec3(.36,.225,.12),vec3(.80,.60,.34),a*a*a),hi=mix(vec3(.20,.125,.07),vec3(.36,.25,.15),a);return mix(lo,hi,smoothstep(0.,.75,max(d.y,0.)))+vec3(.9,.85,.8)*pow(g,38.)*.35+vec3(1.,.97,.95)*pow(g,900.)*4.;}
vec3 L_(vec3 c){return pow(c,vec3(2.2));}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);vec3 e=I*EY;d=I*d;float H=max(h+e.y,.3),b=d.y*(RP+H),c0=2.*RP*H+H*H,q_=b*b-c0,thin=exp(-H/11000.);vec3 A=air(d),col;float el=degrees(asin(clamp(d.y,-1.,1.)));
float az=(atan(d.x,-d.z)-atan(sun.x,-sun.z))/6.28318+.385;vec3 strip=L_(textureLod(jh,vec2(az,clamp((4.-el)/9.,.03,.98)),0.).rgb)*vec3(1.1,1.,.95);float sw=(1.-smoothstep(60.,420.,H));
if(b<0.&&q_>0.){float t_=c0/(-b+sqrt(q_));vec3 p=e+d*t_;vec3 n=normalize(vec3(p.x,RP+H+d.y*t_,p.z));float a=far_/RP;vec3 s_=vec3(n.x*cos(a)+n.y*sin(a),n.y*cos(a)-n.x*sin(a),n.z);vec2 o_=t_<4e4?p.xz+vec2(far_,0.):s_.xz*RP;
 vec3 m=G*s_;vec3 c=L_(textureLod(map,vec2(atan(m.x,m.z)/6.28318+.5,acos(clamp(m.y,-1.,1.))/3.14159),0.).rgb);float ft=t_*fwidth(d.x+d.y)*.5;
 if(s_.y>.5){vec2 u=o_/1600e3;float w=smoothstep(.5,.40,max(abs(u.x),abs(u.y)));vec3 g=L_(texture(j1,u+.5).rgb);c=mix(c,g*1.15,w);u=o_/50e3;w=smoothstep(.41,.33,max(abs(u.x),abs(u.y)));g=L_(texture(j2,u+.5).rgb);c=mix(c,g*1.35,w);u=o_/8e3;w=smoothstep(.5,.4,max(abs(u.x),abs(u.y)));g=L_(texture(j3,u+.5).rgb);c=mix(c,g*1.55,w);}
 float l=dot(c,vec3(.4,.4,.2));c=mix(c,vec3(1.62,.86,.46)*l,.72)*1.18;
 if(t_<3e4){vec2 z=o_;float k=0.,w=smoothstep(3e4,3e3,t_);k+=(n3(vec3(z/70.,1.))-.5)*.5+(n3(vec3(z/19.,5.))-.5)*.5*smoothstep(8e3,1500.,t_)+(n3(vec3(z/5.,9.))-.5)*.5*smoothstep(2500.,500.,t_);c*=1.+k*w*.9;}
 float nr=smoothstep(700.,90.,t_);if(nr>0.){mat2 r_=mat2(.8,.6,-.6,.8);vec3 g=L_(texture(j4,o_/4.2).rgb),g2=L_(texture(j4,r_*o_/9.7+.3).rgb),g3=L_(texture(j4,r_*r_*o_/31.).rgb);float mx=smoothstep(.35,.65,n3(vec3(o_/6.5,3.)));g=mix(g,g2,mx);g=mix(g,g3,smoothstep(20.,120.,t_)*.7);g*=.8+.45*n3(vec3(o_/2.7,7.))*2.*.5+.25*(n3(vec3(o_/14.,2.))-.5);c=mix(c,g*2.6,nr*.94);}
 float lit=smoothstep(-.1,.5,dot(n,sun)),s=1.;
 if(t_<400.&&down>-90.){vec3 l3=Lm*(p-Lo)/3.4;if(max(abs(l3.x),abs(l3.y))<.97&&l3.z<0.){float k=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)k+=texture(sh,vec3((l3.xy+vec2(i,j)*(.0016+.0008*length(l3)))*.5+.5,.5-max(l3.z,-1.95)*.25-.003));s=k/25.;}
  vec3 v=p-stg;float dz=dot(v,sun);vec3 x=v-sun*dz;s*=1.-.62*smoothstep(1.7+.02*abs(dz),.5,length(x*vec3(1.,1.4,1.)))*step(dz,0.)*smoothstep(90.,10.,-dz);float cl=p.y-Lo.y+1.15;vec2 w=(p.xz-Lo.xz)/vec2(1.45,1.45);c*=1.-.6*smoothstep(1.35,.25,length(w))*smoothstep(-1.6,0.,cl+.0);}
 c*=lit*mix(.30,1.,s)*mix(vec3(.9,.8,.75),vec3(1.),s);
 float mass=min(t_,11000.*(1.-thin)/max(-d.y,.004)+1.),tau=mass/62000.;vec3 fg=mix(vec3(.44,.28,.16),vec3(.62,.44,.25),dot(normalize(d.xz+1e-5),normalize(sun.xz))*.5+.5);c=mix(fg*lit,c,exp(-tau));c+=vec3(.35,.2,.1)*pow(1.-max(dot(n,-d),0.),5.)*(1.-thin)*lit*.6;
 col=mix(c,strip,sw*smoothstep(-4.7,-2.2,el));
}else{float hm=b>0.?H:max(0.,(c0-b*b)/(2.*RP));float tau=b>0.?thin*1.1/(max(d.y,0.)+.157):exp(-hm/10500.)*7.;vec3 sp=(sky(d)*.8+stars(d,.0006))*(1.-smoothstep(45e3,12e3,H));float lit=1.;col=sp*exp(-tau*1.6)+A*(1.-exp(-tau))*mix(.85,1.,thin);col+=vec3(.25,.4,.6)*exp(-pow((hm-42000.)/9000.,2.))*.05*step(b,0.)*(1.-thin);
 col=mix(col,strip,sw*exp(-max(el-3.4,0.)/6.));}
o=vec4(col,1.);}`;
  const MARSO = HEAD + `uniform float burn,jets,h,dust,aged;uniform vec3 stg,sun;uniform mat3 A;
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);vec3 e=I*EY;d=I*d;vec3 col=vec3(0);float al=0.;
if(burn>.002){vec3 E=transpose(A)*e,q=transpose(A)*d;vec2 z=ball(E-vec3(0,5.5,0),q,8.5);if(z.x<1e8&&z.y>0.){int n=lite>.5?34:60;float a0=max(z.x,0.),st=(z.y-a0)/float(n),x=a0+st*dith();for(int i=0;i<60;i++){if(i>=n)break;vec3 p=E+q*x;float r=length(p.xz);if(p.y>-.85&&p.y<2.35&&r<2.3*(1.-max(p.y,0.)*.31)&&!(p.y<0.&&p.y<-(2.25-r)*.364))break;float a=atan(p.z,p.x);
  float sf=-1.12+.085*r*r,cap=exp(-pow((p.y-sf-.12)/(.17+.05*r),2.))*smoothstep(3.5,2.3,r);float fl=n3(vec3(p.x*1.6,p.y*.55-tm*13.,p.z*1.6))*.6+n3(vec3(p.x*4.3,p.y*.9-tm*21.,p.z*4.3))*.4;
  float wy=p.y-.1,wr=2.55+.10*wy-.02*wy*wy*.6,wake=wy>-.6?exp(-pow((r-wr)/(.24+.13*max(wy,0.)),2.))*smoothstep(-.6,.2,wy)*exp(-max(wy,0.)*.17):0.;float in_=wy>2.?smoothstep(wr,.2,r)*exp(-(wy-2.)*.22)*smoothstep(2.,3.6,wy)*.55:0.;
  wake*=smoothstep(.36,.72,fl)*2.1;in_*=smoothstep(.34,.75,fl)*1.6;col+=st*burn*(cap*(vec3(3.4,2.3,1.25)*(1.4-.2*r)+vec3(.9,.4,1.1)*.4)+wake*mix(vec3(3.1,1.15,.30),vec3(1.5,.35,.42),clamp(wy*.16,0.,1.))+in_*vec3(1.6,.45,.28));x+=st;}al=clamp(dot(col,vec3(.22)),0.,.85);}}
if(jets>.01){for(int k=0;k<8;k++){float a=.7854+float(k/2)*1.5708,s=(k&1)==0?-1.:1.;vec3 c=vec3(cos(a),0,sin(a)),n=vec3(c.x*1.95-c.z*.2*s,.3,c.z*1.95+c.x*.2*s)+stg,l=normalize(vec3(c.x*.30,-.95,c.z*.30));n+=l*.58;vec3 w=n-e;float dl=dot(d,l),den=max(1.-dl*dl,.02),u=(dl*dot(w,d)-dot(w,l))/den;u=clamp(u,0.,7.);vec3 p=n+l*u;float x=max(dot(p-e,d),0.),g=length(e+d*x-p),wd=.10+u*.115;float di=.75+.25*cos(u*9.);col+=jets*exp(-g*g/(wd*wd))*(vec3(.62,.62,.72)*.13*exp(-u*.6)+vec3(1.3,.9,.6)*exp(-u*2.8)*di);}}
if(dust>.01){float gy=-h,a0=0.,a1=60.;float top=5.5;if(abs(d.y)>1e-4){float x0=(gy-e.y)/d.y,x1=(gy+top-e.y)/d.y;a0=max(a0,min(x0,x1));a1=min(a1,max(x0,x1));}else if(e.y>gy+top)a1=-1.;if(a1>a0){int n=lite>.5?18:32;float st=(a1-a0)/float(n),x=a0+st*dith(),tr=1.;vec3 ac=vec3(0);for(int i=0;i<32;i++){if(i>=n||tr<.03)break;vec3 p=e+d*x;vec2 g=p.xz-stg.xz*.35;float r=length(g),y=p.y-gy;vec2 u=g/max(r,.01);float ph=tm*2.2*(1.-aged*.8);float k1=n3(vec3(u*3.2+4.,r*.42-ph)+y*.3),k2=n3(vec3(g*.6-u*ph*1.6,y*1.1-ph*.4)),k3=n3(vec3(g*1.9-u*ph*2.4,y*2.+ph));float no=k1*.4+k2*.4+k3*.2;float ho=.35+r*.12+aged*1.5;float de=smoothstep(.40,.72,no+.10*dust)*exp(-y/ho)*smoothstep(1.2,4.5,r)*smoothstep(26.,9.,r)*smoothstep(1.,7.,x)*dust;tr*=exp(-de*st*.55);ac+=tr*de*st*.55*vec3(.62,.40,.23)*(.75+.5*max(dot(d,sun),0.));x+=st;}col+=ac;al=max(al,1.-tr);}}
o=vec4(col,al);}`;
  const RINGS = HEAD + SKYF + `uniform sampler2D sat,ring;uniform vec3 eye,sun,ride;uniform mat3 V;uniform float ice,hgt;
vec4 rg(float r){float u=(r-1.11)/(2.37-1.11);vec4 k=u<0.||u>1.?vec4(0):texture(ring,vec2(u,.5));return vec4(pow(k.rgb,vec3(1.7)),k.a);}
float rock(vec3 p,float s,float k){return length(p)-s*(.66+.5*(n3(p/s*1.5+k*31.)-.2)+.07*n3(p/s*4.5+k*17.));}
void main(){vec3 d=V*normalize(vec3((t*2.-1.-mid)/f,-1.));vec3 q=vec3(1.,1./.902,1.);
vec3 col=sky(d)*.7+stars(d,.0006)*.9;float tb=1e9;vec2 b=ball(eye*q,normalize(d*q),1.);float sc=length(d*q);
if(b.x>0.&&b.x<1e8){tb=b.x/sc;vec3 p=eye+d*tb,n=normalize(p*q*q),s=normalize(p*q);float lon=atan(s.z,s.x)/6.28318+.5;vec3 c=pow(textureLod(sat,vec2(lon,acos(clamp(s.y,-1.,1.))/3.14159),0.).rgb,vec3(2.2));float l=dot(n,sun),sh=1.;float ts=-p.y/sun.y;if(ts>0.){vec3 h=p+sun*ts;sh=1.-.88*rg(length(h.xz)).a;}c*=max(l,0.)*sh*vec3(2.5,2.25,1.85)*smoothstep(-.02,.14,l)+.012;c*=.55+.45*pow(max(dot(n,-d),0.),.45);float e=smoothstep(0.,.03,1.-length(cross(eye*q,normalize(d*q))));col=mix(col,c,e);}
float tr=-eye.y/d.y;vec3 sheet=vec3(.62,.55,.47);if(tr>0.&&tr<tb){vec3 p=eye+d*tr;float r=length(p.xz);vec4 k=rg(r);if(k.a>.003){vec3 qv=p*q;float m=dot(qv,normalize(sun*q)),dd=length(qv-m*normalize(sun*q));float sh=m<0.?smoothstep(.97,1.02,dd):1.;float lit=sign(eye.y)==sign(sun.y)?1.:.28+.3*(1.-k.a);float fine=.86+.28*n3(vec3(r*900.,1.,1.))*smoothstep(.0,.01,.02-tr*.02)+0.;vec3 c=k.rgb*vec3(2.6,2.3,1.95)*lit*sh*fine;float a=min(1.,k.a*(1.+.25/max(abs(d.y),.12)));a*=smoothstep(0.,1.,tr/max(1e-9,hgt*.6));sheet=c/max(a,.01)*a;col=mix(col,c,a);}}
if(ice>.001){ // metres from here on: ride is where we are among the ice
 const float H=9.;float ta=0.,tz=260.;if(abs(d.y)>1e-5){float u=(H-ride.y)/d.y,w=(-H-ride.y)/d.y;ta=max(0.,min(u,w));tz=min(tz,max(u,w));}else if(abs(ride.y)>H)tz=-1.;
 if(tz>ta){float C=7.;vec3 p=ride+d*(ta+1e-3);vec3 c=floor(p/C),sg=sign(d),inv=1./max(abs(d),1e-5),tm_=((c+max(sg,0.))*C-ride)*sg*inv,dl=C*inv;bool hit=false;float th=ta;int n=lite>.5?26:44;vec3 hc=vec3(0);float hs=0.,hk=0.;
  for(int i=0;i<44;i++){if(i>=n||th>tz)break;float k=h1(c+.5);if(k<.62){float s=mix(.35,2.5,pow(h1(c+4.5),4.))*(h1(c+9.5)>.96?1.3:1.);vec3 o_=(c+.5+(vec3(h1(c+1.5),h1(c+2.5),h1(c+3.5))-.5)*(1.-s*1.3/C*1.6))*C;o_.y*=1.;if(abs(o_.y)<H){vec2 z=ball(ride-o_,d,s*1.18);if(z.y>0.&&z.x<1e8){float u=max(z.x,0.);for(int j=0;j<9;j++){float e=rock(ride+d*u-o_,s,k);if(e<.004*(1.+u*.05)){hit=true;break;}u+=e*.9;if(u>z.y)break;}if(hit){th=u;hc=o_;hs=s;hk=k;break;}}}}
   if(tm_.x<tm_.y&&tm_.x<tm_.z){th=tm_.x;tm_.x+=dl.x;c.x+=sg.x;}else if(tm_.y<tm_.z){th=tm_.y;tm_.y+=dl.y;c.y+=sg.y;}else{th=tm_.z;tm_.z+=dl.z;c.z+=sg.z;}}
  if(hit){vec3 x=ride+d*th-hc;vec2 e=vec2(.03*hs,0);vec3 nn=normalize(vec3(rock(x+e.xyy,hs,hk)-rock(x-e.xyy,hs,hk),rock(x+e.yxy,hs,hk)-rock(x-e.yxy,hs,hk),rock(x+e.yyx,hs,hk)-rock(x-e.yyx,hs,hk)));nn=normalize(nn+(vec3(n3(x*7.),n3(x*7.+7.),n3(x*7.+13.))-.5)*.55+(vec3(n3(x*19.),n3(x*19.+7.),n3(x*19.+13.))-.5)*.3);float l=max(dot(nn,sun),0.);float g=.72+.5*(n3(x*3.+hk*9.)-.4);vec3 al=mix(vec3(.93,.96,1.),vec3(.82,.72,.6),smoothstep(.45,.75,n3(x*1.1/hs+hk*5.)));vec3 k=al*g*(l*1.55+.018+.13*max(dot(nn,normalize(-eye)),0.)*vec3(1.,.8,.5)+.05*max(-nn.y*sign(sun.y)*.5+.5,0.));k+=vec3(1.)*pow(max(dot(reflect(d,nn),sun),0.),24.)*.5*l;float fd=smoothstep(60.,210.,th)*.0+smoothstep(130.,250.,th);col=mix(col,k,ice*(1.-fd));}
  // fine icy dust catching the light
  float path=min(hit?th:tz,120.)-ta;col+=vec3(.5,.47,.42)*ice*max(path,0.)*.0011*(.6+1.6*pow(max(dot(d,sun),0.),6.));}}
o=vec4(col,1.);}`;
  const MOON = HEAD + `uniform vec3 th,mo,sun;uniform float tr_,mr,melt,joined,cool;uniform sampler2D lun;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float lump(vec3 p){float w=melt*.09;return w*(n3(p*2.1+tm*.05)-.45)+w*.35*(n3(p*5.+3.)-.45);}
float map(vec3 p){float e=length(p)-1.;if(tr_>.01){vec3 q=p-th;float b=length(q)-tr_;e=smin(e,b,.03+.55*joined);}return e+lump(p);}
vec3 lava(float h){h=max(h,0.);return vec3(1.5,.23,.025)*h*h+vec3(1.9,1.15,.35)*h*h*h*h*.75;}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);vec3 e=I*EY;d=I*d;vec3 col=vec3(0);float a=0.,hitT=1e9;
vec2 bb=ball(e,d,tr_>.01?max(1.25,length(th)+tr_+.1):1.3);int n=lite>.5?34:56;
if(bb.y>0.&&bb.x<1e8){float u=max(bb.x,0.);bool h=false;for(int i=0;i<56;i++){if(i>=n)break;float m=map(e+d*u);if(m<.003){h=true;break;}u+=m*.85;if(u>bb.y)break;}
 if(h){vec3 p=e+d*u;vec2 q=vec2(.006,0);vec3 nn=normalize(vec3(map(p+q.xyy)-map(p-q.xyy),map(p+q.yxy)-map(p-q.yxy),map(p+q.yyx)-map(p-q.yyx)));bool other=tr_>.01&&length(p-th)-tr_<length(p)-1.;vec3 s=other?(p-th)/max(tr_,.05)*1.4+7.:p*1.0;
  float k=fb(s*2.3),m=fb(s*6.+k*2.),g=n3(s*17.)*.6+n3(s*31.)*.4;vec3 nb=normalize(nn+(vec3(n3(s*13.),n3(s*13.+9.),n3(s*13.+17.))-.5)*.5*(1.-melt*.7));float l=max(dot(nb,sun),0.);
  vec3 rock=mix(other?vec3(.20,.13,.09):vec3(.11,.10,.105),other?vec3(.42,.29,.2):vec3(.27,.235,.21),m)*(.7+.6*g);
  float cr=max(0.,1.-abs(k*2.-.98)*11.);cr=max(cr,max(0.,1.-abs(m*2.-.98)*9.)*.65);float hot=mix(cr*.85*smoothstep(.38,.62,n3(s*1.3+4.)),.12+1.25*smoothstep(.30,.72,m*.62+k*.42),melt);
  // hottest where they touch
  if(tr_>.01){float sea=abs((length(p)-1.)-(length(p-th)-tr_));hot+=joined*1.1*exp(-sea*3.2);}
  float mu=max(dot(nn,-d),0.);col=rock*rock*l*2.6*(1.-melt*.6)+lava(clamp(hot,0.,1.7))*(.42+.58*mu);float rim=pow(1.-mu,3.);col+=mix(vec3(.12,.2,.38)*max(dot(nn,sun)+.25,0.),vec3(1.,.2,.03),melt)*rim*.55;a=1.;hitT=u;}
 else{float im=length(cross(e,d))-1.;col+=mix(vec3(.05,.09,.2),vec3(1.1,.2,.03),melt)*exp(-max(im,0.)*8.)*.45;}}
if(mr>.004){vec3 x=e-mo;vec2 b=ball(x,d,mr);if(b.x>0.&&b.x<min(hitT,1e8)){vec3 p=(x+d*b.x)/mr;float k=fb(p*3.+3.),m=fb(p*8.);float lon=atan(p.x,p.z)/6.28318+.5;vec3 tx=pow(textureLod(lun,vec2(lon,acos(clamp(p.y,-1.,1.))/3.14159),0.).rgb,vec3(1.7));vec3 r=mix(vec3(.1,.085,.075)*(.6+m),tx*.8,cool);vec3 nb=normalize(p+(vec3(n3(p*9.),n3(p*9.+5.),n3(p*9.+11.))-.5)*.5*(1.-cool));float l=max(dot(nb,sun),0.);float hot=(1.-cool)*(.2+1.*smoothstep(.3,.72,m*.7+k*.35));col=r*l*2.1+lava(hot)*(.4+.6*max(dot(p,-d),0.));a=1.;}}
o=vec4(col,a);}`;
  const BIRTH = HEAD + `uniform vec4 pl[8];uniform float flat_,star_,clear_,gap;uniform vec3 pc[8];
const float RAD[8]=float[8](.62,.86,1.12,1.4,2.0,2.65,3.25,3.8);
float gaps(float r){float g=1.;for(int i=0;i<8;i++){float w=i<4?.055:(i<6?.15:.11);float x=(r-RAD[i])/w;g*=1.-gap*(i<4?.75:.96)*exp(-x*x);}return g;}
float den(vec3 p,out float r){float s=mix(1.,5.5,flat_);r=length(p.xz);float an=(1.6/pow(r*.5+.35,1.5))*(T*26.)*smoothstep(.0,.35,T)*.35+flat_*1.2/(r+.4);float c=cos(an),q=sin(an);vec3 w=vec3(p.x*c-p.z*q,p.y,p.x*q+p.z*c);
float n1=fb(w*mix(1.1,2.1,flat_)+vec3(0,flat_*2.,0)),n2=n3(w*mix(2.6,6.,flat_)+n1*3.);float y=p.y*s/(1.+flat_*.35*(r*.45-.4));float R3=length(vec3(p.x,y,p.z))/mix(4.6,4.3,flat_);
float cl=smoothstep(1.05,.3,R3+(n1-.5)*1.5)*pow(smoothstep(.36,.72,n1*.72+n2*.36),2.6)*3.4;
float sp=n3(vec3(r*7.,1.+.25*sin(an+atan(p.z,p.x)),3.))*.6+n2*.6;float ds=exp(-y*y*2.6)*smoothstep(4.5,3.4,r+n2*.5)*smoothstep(.12,.42,r)*pow(smoothstep(.22,.85,sp),1.7)*2.7*gaps(r);return mix(cl,ds,flat_)*(1.-clear_);}
void main(){vec3 d=normalize(vec3((t*2.-1.-mid)/f,-1.));mat3 I=transpose(R);vec3 e=I*EY;d=I*d;vec3 col=vec3(0);float tz=1e9,a=0.;vec3 pcol=vec3(0);
if(gap>.05)for(int i=0;i<8;i++){vec3 x=e-pl[i].xyz;float r=pl[i].w*smoothstep(.05,.8,gap);vec2 b=ball(x,d,r);if(b.x>0.&&b.x<tz&&b.x<1e8){vec3 p=(x+d*b.x)/r;float l=max(dot(p,normalize(-pl[i].xyz)),0.);float band=i>3?.8+.35*sin(p.y*(i==4?17.:9.)+n3(p*3.)*3.):.65+.7*n3(p*4.+float(i));tz=b.x;pcol=pc[i]*band*(l*2.6+.1);a=1.;}
 if(i==5){float u=-(x.y+x.x*.35)/(d.y+d.x*.35);vec3 p=x+d*u;float q=length(p)/r;if(u>0.&&u<tz&&q>1.35&&q<2.3){float k=smoothstep(1.35,1.5,q)*smoothstep(2.3,2.2,q)*(q>1.95&&q<2.03?.25:1.);pcol=mix(pcol*a,vec3(.75,.66,.5),k*.8);a=max(a,k*.8);if(k>.5)tz=u;}}}
float bh=mix(5.2,.95,smoothstep(.55,1.,flat_));float ta=0.,te=0.;{vec2 b=ball(e,d,5.2);ta=max(b.x,0.);te=b.y;if(flat_>.55){float u=(bh-e.y)/d.y,w=(-bh-e.y)/d.y;ta=max(ta,min(u,w));te=min(te,max(u,w));}te=min(te,tz);}
float tr=1.;if(te>ta&&clear_<.995){int n=lite>.5?34:58;float st=(te-ta)/float(n),x=ta+st*dith();for(int i=0;i<58;i++){if(i>=n||tr<.02)break;vec3 p=e+d*x;float r;float k=den(p,r);if(k>.003){float R=length(p);float near=exp(-R*1.1);
 float edge=exp(-k*1.5);vec3 amb=mix(mix(vec3(.05,.035,.05),vec3(.16,.26,.52),edge)*smoothstep(-4.,4.5,p.y+p.x*.7+p.z*.3)*1.5,vec3(.03,.025,.035),flat_);vec3 warm=mix(vec3(1.,.36,.12),vec3(1.,.72,.42),exp(-R*.9));vec3 li=amb+warm*star_*(1.25/(R*R*.9+.10)+.22*exp(-R*.35));float dn=k*3.1;tr*=exp(-dn*st);col+=tr*dn*st*li*.62;}x+=st;}}
col+=tr*pcol*a;
// the young Sun
float im=length(cross(e,d)),be=-dot(e,d);if(be>0.&&be<tz+.2){float s=star_;float vis=mix(1.,tr,.75);col+=vis*s*(vec3(1.,.82,.55)*smoothstep(.17,.13,im)*9.+vec3(1.,.55,.22)*(.05/(im*im*5.+.02)*.5+.10*exp(-im*1.2)));}
o=vec4(col,max(a,1.-tr));}`;
  const DUST = `#version 300 es
layout(location=0) in vec3 a;layout(location=1) in vec3 b;layout(location=2) in vec3 c;layout(location=3) in vec3 d;layout(location=4) in vec4 k;
uniform float u,sc,D,px,side,sz,gain,grow,web,hot;uniform mat3 R;uniform vec2 f,mid;uniform vec3 sun,tgt,EY;out vec3 C;
void main(){vec3 p=.5*((2.*b)+(c-a)*u+(2.*a-5.*b+4.*c-d)*u*u+(3.*b-a-3.*c+d)*u*u*u)*sc;vec3 q0=R*(p-tgt),e=R*p;float z=D-q0.z,al=1.;vec3 col=k.rgb*k.rgb;float s=k.a*sz;
if(web>.5){float g=k.a;s=mix(.5,.26+.12*(1.-g)+.35*step(.95,g),smoothstep(0.,.6,grow))*sz;col=mix(vec3(.10,.13,.36),mix(vec3(.10,.09,.34),col*col*1.25,smoothstep(.2,.7,g))*(.10+1.9*g*g*(1.-.5*smoothstep(.8,1.,g))),grow);float l=length(p);al=smoothstep(1.,.72,l/11.8)*smoothstep(.6,3.5,z)*mix(1.,exp(-q0.z*q0.z/5.5),smoothstep(0.,.6,grow));}
else{if(side!=0.&&(side>0.)!=(dot(e,EY)<1.))al=0.;float lr=length(p);if(lr<.98)al=0.;vec3 h=vec3(2.4,.5,.06)+vec3(1.,.8,.3)*k.g*k.g;float ho=hot*(.35+.9*k.r);col=mix(vec3(.30,.26,.23)*(.4+k.b)*1.1,h,clamp(ho,0.,1.));}
gl_Position=vec4(q0.xy*f/z+mid,0.,1.);float ps=s*px/z,q=max(ps,1.5);C=col*al*gain*min(1.,ps*ps/(q*q));gl_PointSize=min(q,70.);if(z<.5||al<=.002)gl_Position=vec4(9.,9.,9.,1.);}`;
  const DOTF = `#version 300 es
precision highp float;in vec3 C;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;float g=1.-d;o=vec4(C*g*g,1.);}`;
  const HIT = 0.2, JOIN = 0.3;
  const theia = (T) => {
    const k = (T - HIT) / HIT;
    if (k < 0) {
      const s2 = -k;
      return { p: [1.02 + 7.2 * s2 + 0.9 * s2 * s2, 0.42 + 1.9 * s2, 0.45 + 3.1 * s2], r: 0.53 };
    }
    const s = lim((T - HIT) / (JOIN - HIT));
    return { p: [mix(1.02, 0.28, ss(0, 1, s)), mix(0.42, 0.1, s), mix(0.45, -0.25, s)], r: 0.53 * (1 - ss(0.35, 1, s)) };
  };
  const moonAt = (T) => {
    const a = 1.1 + (T - 0.4) * 15;
    return [3.7 * Math.cos(a), 0, -3.7 * Math.sin(a)];
  };
  function* moon(small) {
    const N = small ? 2e4 : 34e3, K = 110, SC = 12, r = rng(5), X = new Float32Array(N * 3), V = new Float32Array(N * 3), gone = new Uint8Array(N), col = new Uint8Array(N * 4), KEY = [], TK = [], got = [], gau = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r());
    for (let i = 0; i < N; i++) {
      const u = r(), w = 0.25 + 1.05 * Math.sqrt(r()), c = [0.86, 0.3, 0.42], q = [gau() * 0.2, gau() * 0.2, gau() * 0.2];
      for (let k = 0; k < 3; k++) X[i * 3 + k] = c[k] * (1.02 + 0.12 * r()) + q[k];
      const l = Math.hypot(X[i * 3], X[i * 3 + 1], X[i * 3 + 2]) / 1.05;
      if (l < 1) for (let k = 0; k < 3; k++) X[i * 3 + k] /= l;
      V[i * 3] = w * (0.18 + 0.55 * r()) + gau() * 0.16;
      V[i * 3 + 1] = gau() * 0.2 + 0.1 * w;
      V[i * 3 + 2] = -w * 1.18 + gau() * 0.18;
      col[i * 4] = 60 + 195 * r();
      col[i * 4 + 1] = 255 * r();
      col[i * 4 + 2] = 90 + 165 * r();
      col[i * 4 + 3] = 25 + 60 * r() ** 2 + (r() < 0.03 ? 130 * r() : 0);
    }
    const keep = () => {
      const b = new Int16Array(N * 4);
      for (let i = 0; i < N * 3; i++) b[(i / 3 | 0) * 4 + i % 3] = gone[i / 3 | 0] ? 0 : Math.max(-32767, Math.min(32767, X[i] / SC * 32767));
      KEY.push(b);
      let g = 0;
      for (let i = 0; i < N; i++) g += gone[i] === 2;
      got.push(g);
    };
    let t0 = performance.now();
    for (let k = 0; k < K; k++) {
      const T = k / (K - 1);
      keep();
      if (T < HIT) continue;
      const SUB = 9, dt = 0.062;
      for (let s = 0; s < SUB; s++) {
        const T1 = T + s / SUB / (K - 1), m = moonAt(T1), pull = ss(0.36, 0.56, T1), eat = T1 > 0.46 ? 0.12 + 0.55 * ss(0.46, 0.84, T1) : 0, late = ss(0.74, 0.9, T1);
        for (let i = 0, j = 0; i < N; i++, j += 3) {
          if (gone[i]) continue;
          let x = X[j], y = X[j + 1], z = X[j + 2];
          const r2 = x * x + y * y + z * z, d = Math.sqrt(r2);
          if (d < 0.99) {
            gone[i] = 1;
            continue;
          }
          const a = -dt / (r2 * d);
          let vx = V[j] + x * a, vy = V[j + 1] + y * a, vz = V[j + 2] + z * a;
          if (pull > 0) {
            const rh = Math.hypot(x, z), c = 1 / Math.sqrt(rh), g = pull * dt * 0.22, to = (3.7 - rh) * 0.06;
            vx += (z / rh * c + x / rh * to - vx) * g;
            vz += (-x / rh * c + z / rh * to - vz) * g;
            vy += (-y * 0.8 - vy * 0.6) * g;
          }
          if (eat) {
            const mx = m[0] - x, my = m[1] - y, mz = m[2] - z, q = mx * mx + my * my + mz * mz, qd = Math.sqrt(q);
            if (qd < eat * 0.42 + late * 1.2 * r()) {
              gone[i] = 2;
              continue;
            }
            const g = (0.055 * eat + 0.5 * late) * dt / (q * qd + 0.05);
            vx += mx * g;
            vy += my * g;
            vz += mz * g;
            if (late > 0.2 && r() < late * 0.02) {
              gone[i] = 2;
              continue;
            }
          }
          V[j] = vx;
          V[j + 1] = vy;
          V[j + 2] = vz;
          X[j] = x + vx * dt;
          X[j + 1] = y + vy * dt;
          X[j + 2] = z + vz * dt;
        }
      }
      if (performance.now() - t0 > 14) {
        yield k / K;
        t0 = performance.now();
      }
    }
    const all = got[K - 1] || 1;
    return { N, K, SC, KEY, col, got: got.map((g) => g / all) };
  }
  function* web(small) {
    const n = small ? 40 : 52, N = n ** 3, G = 64, G3 = G ** 3, K = 44, r = rng(21), H = G / 2, gau = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r());
    let t0 = performance.now();
    const cs = new Float32Array(H), sn = new Float32Array(H);
    for (let i = 0; i < H; i++) {
      cs[i] = Math.cos(TAU * i / G);
      sn[i] = Math.sin(TAU * i / G);
    }
    const lr = new Float32Array(G), li = new Float32Array(G), rev = Array.from({ length: G }, (_, i) => {
      let v = 0;
      for (let b = 1, k = i; b < G; b <<= 1, k >>= 1) v = v << 1 | k & 1;
      return v;
    });
    const line = (R, I, o, st, inv) => {
      for (let i = 0; i < G; i++) {
        lr[rev[i]] = R[o + i * st];
        li[rev[i]] = I[o + i * st];
      }
      for (let s = 2; s <= G; s <<= 1) {
        const h = s >> 1, q = G / s;
        for (let i = 0; i < G; i += s) for (let j = 0; j < h; j++) {
          const c = cs[j * q], d = inv ? sn[j * q] : -sn[j * q], a = i + j, b = a + h, x = lr[b] * c - li[b] * d, y = lr[b] * d + li[b] * c;
          lr[b] = lr[a] - x;
          li[b] = li[a] - y;
          lr[a] += x;
          li[a] += y;
        }
      }
      for (let i = 0; i < G; i++) {
        R[o + i * st] = lr[i];
        I[o + i * st] = li[i];
      }
    };
    const fft = (R, I, inv) => {
      for (let a = 0; a < G; a++) for (let b = 0; b < G; b++) {
        line(R, I, (a * G + b) * G, 1, inv);
      }
      for (let a = 0; a < G; a++) for (let b = 0; b < G; b++) line(R, I, a * G * G + b, G, inv);
      for (let a = 0; a < G; a++) for (let b = 0; b < G; b++) line(R, I, a * G + b, G * G, inv);
    };
    const k_ = (i) => i < H ? i : i - G, green = new Float32Array(G3);
    for (let z = 0, o = 0; z < G; z++) for (let y = 0; y < G; y++) for (let x = 0; x < G; x++, o++) {
      const k2 = (k_(x) ** 2 + k_(y) ** 2 + k_(z) ** 2) * (TAU / G) ** 2;
      green[o] = k2 ? -1 / k2 / G3 : 0;
    }
    const A = new Float32Array(G3), B = new Float32Array(G3);
    for (let i = 0; i < G3; i++) A[i] = gau();
    fft(A, B, false);
    for (let i = 0; i < G3; i++) {
      const k = green[i] ? Math.sqrt(-1 / green[i] / G3) * G / TAU : 0, p = k ? Math.sqrt(k / (1 + (k / 3.2) ** 2) ** 1.5) * Math.exp(-((k / 8.5) ** 4)) : 0;
      A[i] *= p * green[i];
      B[i] *= p * green[i];
    }
    fft(A, B, true);
    yield 0.05;
    const X = new Float32Array(N * 3), V = new Float32Array(N * 3), at = (F, x, y, z) => F[(z & 63) * G * G + (y & 63) * G + (x & 63)], grad = (F, x, y, z, out) => {
      const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = x - i, b = y - j, c = z - k;
      out[0] = out[1] = out[2] = 0;
      for (let q = 0; q < 8; q++) {
        const u = q & 1, v = q >> 1 & 1, w = q >> 2, m = (u ? a : 1 - a) * (v ? b : 1 - b) * (w ? c : 1 - c), p = i + u, s = j + v, t = k + w;
        out[0] += m * (at(F, p + 1, s, t) - at(F, p - 1, s, t)) * 0.5;
        out[1] += m * (at(F, p, s + 1, t) - at(F, p, s - 1, t)) * 0.5;
        out[2] += m * (at(F, p, s, t + 1) - at(F, p, s, t - 1)) * 0.5;
      }
    }, g = [0, 0, 0];
    let rms = 0;
    for (let i = 0; i < N; i++) {
      const p = [(i % n + 0.5 + 0.5 * (r() - 0.5)) / n * G, ((i / n | 0) % n + 0.5 + 0.5 * (r() - 0.5)) / n * G, ((i / n / n | 0) + 0.5 + 0.5 * (r() - 0.5)) / n * G];
      grad(A, ...p, g);
      for (let k = 0; k < 3; k++) {
        X[i * 3 + k] = p[k];
        V[i * 3 + k] = -g[k];
        rms += g[k] * g[k];
      }
    }
    rms = Math.sqrt(rms / N);
    const a0 = 0.02, amp = 7 / rms;
    for (let i = 0; i < N * 3; i++) {
      V[i] *= amp;
      X[i] += V[i] * a0;
    }
    const KEY = [], keep = () => {
      const b = new Int16Array(N * 4);
      for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) b[i * 4 + k] = (X[i * 3 + k] - H) / G * 32767;
      KEY.push(b);
    };
    const rho = A, im = B, steps = K - 1, dD = (1 - a0) / steps, cell = G3 / N;
    keep();
    for (let s = 0; s < steps; s++) {
      const Dn = a0 + (s + 0.5) * dD;
      rho.fill(0);
      im.fill(0);
      for (let i = 0; i < N; i++) {
        const x = X[i * 3], y = X[i * 3 + 1], z = X[i * 3 + 2], a = Math.floor(x), b = Math.floor(y), c = Math.floor(z), u = x - a, v = y - b, w = z - c;
        for (let q = 0; q < 8; q++) rho[(c + (q >> 2) & 63) * G * G + (b + (q >> 1 & 1) & 63) * G + (a + (q & 1) & 63)] += (q & 1 ? u : 1 - u) * (q >> 1 & 1 ? v : 1 - v) * (q >> 2 ? w : 1 - w) * cell;
      }
      fft(rho, im, false);
      for (let i = 0; i < G3; i++) {
        rho[i] *= green[i];
        im[i] *= green[i];
      }
      fft(rho, im, true);
      const h = 1.5 / Dn * dD;
      for (let i = 0; i < N; i++) {
        grad(rho, X[i * 3], X[i * 3 + 1], X[i * 3 + 2], g);
        for (let k = 0; k < 3; k++) {
          const j = i * 3 + k;
          V[j] += (-g[k] / Dn - V[j]) * h / (1 + h * 0.5);
          X[j] += V[j] * dD;
        }
      }
      keep();
      if (performance.now() - t0 > 14) {
        yield 0.05 + 0.95 * s / steps;
        t0 = performance.now();
      }
    }
    const cnt = new Float32Array(G3), col = new Uint8Array(N * 4), id = (i) => ((X[i * 3 + 2] | 0) & 63) * G * G + ((X[i * 3 + 1] | 0) & 63) * G + ((X[i * 3] | 0) & 63);
    for (let i = 0; i < N; i++) cnt[id(i)]++;
    const RAMP = [[70, 70, 190], [130, 80, 215], [235, 105, 150], [255, 175, 95], [255, 240, 205]];
    for (let i = 0; i < N; i++) {
      const v = lim(Math.log2(1 + cnt[id(i)] * cell) / 7.2), q = v * 3.999, a = q | 0, m = q - a;
      for (let k = 0; k < 3; k++) col[i * 4 + k] = mix(RAMP[a][k], RAMP[a + 1][k], m);
      col[i * 4 + 3] = 255 * lim(v * 0.9 + 0.1 * r());
    }
    let top = 0, cell_ = 0;
    for (let i = 0; i < G3; i++) {
      const p = [i % G, (i / G | 0) % G, i / G / G | 0], l = Math.hypot(...p.map((v) => v - H));
      if (l < 15 && l > 5 && cnt[i] > top) {
        top = cnt[i];
        cell_ = i;
      }
    }
    const c0 = [cell_ % G + 0.5, (cell_ / G | 0) % G + 0.5, (cell_ / G / G | 0) + 0.5], knot = c0.map((v) => (v - H) / G * 24);
    return { N, K, SC: 24, KEY, col, knot };
  }
  function spot(n, T, G, id) {
    if (id === "percy") return Craft.spot(n, T);
    if (!n) return [0, 0, 0];
    if (n === "theia") return theia(T).p;
    if (n === "hit") return [0.75, 0.22, 0.25];
    if (n === "moon") return moonAt(T);
    if (n === "site") return [0, 1.02 + 0.3 * ss(HITD, HITD + 0.06, T), 0];
    if (n === "rock") return rock_(T);
    if (n === "knot") return (G == null ? void 0 : G.knot) || [0, 0, 0];
    if (n.startsWith("pl")) {
      const i = +n[2], a = orb(i, T);
      return [PLR[i] * Math.cos(a), 0, -PLR[i] * Math.sin(a)];
    }
    if (G == null ? void 0 : G.cen) {
      const x = T * (G.K - 1.001), i = Math.floor(x), k = x - i, o = n === "b" ? 3 : 0;
      return [0, 1, 2].map((j) => mix(G.cen[i][o + j], G.cen[Math.min(G.K - 1, i + 1)][o + j], k));
    }
    return [0, 0, 0];
  }
  const edge_ = (r) => {
    if (r >= 1) return 0;
    const b = 1 / Math.sqrt(r);
    let lo = 0, hi = Math.PI / 2;
    for (let i = 0; i < 24; i++) {
      const m = (lo + hi) / 2;
      r * Math.sin(m) > 2.598 * (1 - b * Math.cos(m)) ? lo = m : hi = m;
    }
    return lo;
  };
  const HITD = 0.3, INW = [0.25, 0.85, 0.46].map((v) => v / Math.hypot(0.25, 0.85, 0.46)), rock_ = (T) => {
    const k = 34 * Math.max(0, 1 - T / HITD) ** 2.6;
    return [INW[0] * k, 1 + INW[1] * k, INW[2] * k];
  };
  const GEO = (() => {
    const la = 21.3 * Math.PI / 180, lo = -89.5 * Math.PI / 180, S = [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)], N = [-Math.sin(la) * Math.sin(lo), Math.cos(la), -Math.sin(la) * Math.cos(lo)], E = [Math.cos(lo), 0, -Math.sin(lo)];
    return [...E, ...S, ...N.map((v) => -v)];
  })();
  const JEZ = (() => {
    const la = 18.4447 * Math.PI / 180, lo = 77.4508 * Math.PI / 180, S = [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)], N = [-Math.sin(la) * Math.sin(lo), Math.cos(la), -Math.sin(la) * Math.cos(lo)], E = [Math.cos(lo), 0, -Math.sin(lo)];
    return [...E, ...S, ...N.map((v) => -v)];
  })();
  const orb = (i, T) => 1.3 + i * 2.4 + T * 30 / PLR[i] ** 1.5 * 0.55;
  const FLY = [[0, -1.1, 1.25, 4.3, -0.05, -0.28, -1], [0.2, 0.5, 0.62, 3.1, -0.25, -0.26, -1], [0.36, 1.25, 0.13, 1.75, -0.62, -0.1, -1], [0.46, 1.3, 0.012, 1.28, -0.75, 0.02, -1], [0.56, 1.3, 6e-4, 1.2, -0.78, 0.05, -1], [0.72, 1.3, -6e-4, 1.14, -0.8, 0.1, -1], [0.84, 1.45, -0.1, 1.4, -0.7, 0.12, -1], [1, 1.75, -0.95, 3.1, -0.46, 0.27, -1], [1.14, 3.9, -0.55, 1.1, -1, 0.12, -0.42], [1.3, 2.7, 0.78, -3.7, -0.56, -0.17, 0.82]];
  function fly(t) {
    let i = 0;
    while (i < FLY.length - 2 && t > FLY[i + 1][0]) i++;
    const a = FLY[i], b = FLY[i + 1], k = (t - a[0]) / (b[0] - a[0]), P = FLY[Math.max(0, i - 1)], Q = FLY[Math.min(FLY.length - 1, i + 2)], h = b[0] - a[0], one = (c) => {
      const g = c === 2 ? ((v2) => Math.asinh(v2 * 2e3)) : ((v2) => v2), m1 = (g(b[c]) - g(P[c])) / (b[0] - P[0]) * h, m2 = (g(Q[c]) - g(a[c])) / (Q[0] - a[0]) * h, k2 = k * k, k3 = k2 * k, v = (2 * k3 - 3 * k2 + 1) * g(a[c]) + (k3 - 2 * k2 + k) * m1 + (3 * k2 - 2 * k3) * g(b[c]) + (k3 - k2) * m2;
      return c === 2 ? Math.sinh(v) / 2e3 : v;
    };
    return [1, 2, 3, 4, 5, 6].map(one);
  }
  const FRAG = { percy: MARSG, fall: FALL, dino: DINO, holes: HOLES, rings: RINGS, moon: MOON, birth: BIRTH }, PICS = { percy: { way: "skyway.webp", map: "mars.jpg", j1: "jez1.webp", j2: "jez2.webp", j3: "jez3.webp", j4: "jez4.webp", jh: "jezh.webp" }, fall: { way: "skyway.webp" }, dino: { way: "skyway.webp", map: "earth.jpg" }, holes: { way: "skyway.webp" }, rings: { way: "skyway.webp", sat: "saturn.jpg", ring: "rings_z.png" }, moon: { lun: "moon.jpg" } }, SUNR = [-0.5, 0.34, 0.8], SUNM = [-0.55, 0.35, 0.76];
  const PLR = [0.62, 0.86, 1.12, 1.4, 2, 2.65, 3.25, 3.8], PLS = [0.032, 0.05, 0.053, 0.04, 0.17, 0.135, 0.09, 0.088], PLC = [0.62, 0.56, 0.5, 0.95, 0.8, 0.5, 0.28, 0.5, 0.95, 0.9, 0.4, 0.2, 0.95, 0.72, 0.48, 0.95, 0.82, 0.52, 0.55, 0.88, 0.95, 0.28, 0.45, 1];
  function values(id, T, c) {
    if (id === "percy") {
      const C = Craft, h = C.high(T), o = T > C.AT.cut ? C.flyOff(T) : [0, 0, 0];
      return { h, far_: C.away(T), sun: C.SUN, G: JEZ, Lm: C.Lm, Lo: C.roverAt(T), stg: o, down: T > C.AT.free ? 0 : -99, burn: ss(0.165, 0.215, T) * (1 - ss(0.29, 0.345, T)), jets: ss(C.AT.free + 4e-3, C.AT.free + 0.012, T), dust: 0.75 * ss(26, 11, h) * (1 - 0.75 * ss(0.862, 0.885, T)) * (1 - ss(0.885, 0.95, T)), aged: ss(0.86, 0.95, T), A: C.axis(T) };
    }
    if (id === "fall") return { beta: Math.min(9, Math.sqrt(1 / c.D)), occ: ss(0.75, 1.3, c.D), shut: ss(0.93, 0.975, T), tip: -edge_(c.D) * ss(1, 0.5, c.D), ex: 1 - 0.72 * ss(20, 7, c.D) * ss(1, 2.2, c.D) - 0.2 * ss(1.2, 0.5, c.D) };
    if (id === "dino") {
      const a = Math.max(0, T - HITD), p = rock_(T), hit = T >= HITD, R = c.R, e = c.EY, E = [0, 1, 2].map((j) => R[j * 3] * e[0] + R[j * 3 + 1] * e[1] + R[j * 3 + 2] * e[2]), off = c.near ? [0, 1, 2].map((j) => R[j * 3 + 2] * c.D0) : E.map((v, j) => v - p[j]), s = Math.hypot(-0.45, 0.62, 0.64);
      return { ro: off, rk: hit ? 0 : 78e-5, air: ss(0.2875, 0.2925, T) * (hit ? 0 : 1), age: a, sun: [-0.45 / s, 0.62 / s, 0.64 / s], G: GEO, hot: hit ? Math.exp(-a * 22) * ss(0, 6e-4, a) + 0 : 0, ejh: hit ? 0.62 * (1 - Math.exp(-a * 17)) * (1 - ss(0.12, 0.2, a)) : 0, ejr: a * 21, heat: ss(0.035, 0.09, a) * (1 - ss(0.14, 0.24, a)), soot: 0.97 * ss(0.12, 0.24, a) * (1 - ss(0.36, 0.6, a)), dead: ss(0.1, 0.2, a) * (1 - ss(0.5, 0.68, a)) };
    }
    if (id === "holes") {
      const M = 0.655, two = T < M, s = Math.max(1e-4, 1 - T / M), a = two ? 0.95 + 8.4 * s ** 0.42 : 0, ph = 44 * (1 - s ** 0.625) + (two ? 0 : 0), r1 = 0.62, r2 = 0.5, q = r2 / (r1 + r2), late = T - M;
      return { a1: two ? [a * q * Math.cos(ph), 0, a * q * Math.sin(ph)] : [0, 0, 0], a2: two ? [-a * (1 - q) * Math.cos(ph), 0, -a * (1 - q) * Math.sin(ph)] : [0, 0, 0], r1: two ? r1 : 1.06 + 0.1 * Math.exp(-late * 40) * Math.cos(late * 260), r2: two ? r2 : 0, wave: two ? 0.35 * ss(0.35, M, T) : 1.25 * (1 - ss(0.85, 1, T)), front: two ? 3 : 3 + late * 52 };
    }
    if (id === "rings") {
      let [x, y, z, lx, ly, lz] = fly(T);
      if (innerWidth < innerHeight) lx = mix(lx, -x / z, 0.85 * (1 - ss(0.22, 0.42, T)));
      const n = (v) => {
        const l = Math.hypot(...v);
        return v.map((a) => a / l);
      }, fw = n([lx, ly, lz]), ya = Math.atan2(fw[0], fw[2]) - c.yaw, pi = lim(Math.asin(fw[1]) + c.pitch, -1.4, 1.4), F = [Math.sin(ya) * Math.cos(pi), Math.sin(pi), Math.cos(ya) * Math.cos(pi)], b = F.map((v) => -v), rx = n([b[2], 0, -b[0]]), up = [b[1] * rx[2] - b[2] * rx[1], b[2] * rx[0] - b[0] * rx[2], b[0] * rx[1] - b[1] * rx[0]], m = lim(y / 6e-4, -40, 40);
      return { eye: [x, Math.abs(y) < 2e-5 ? 2e-5 : y, z], V: [...rx, ...up, ...b], sun: n(SUNR), ice: ss(0.4, 0.5, T) * (1 - ss(0.8, 0.88, T)), hgt: Math.abs(y), ride: [T * 520, m * 6.5, -T * 640 + 9.5] };
    }
    if (id === "moon") {
      const h = theia(T), k = c.G ? c.G.got[Math.min(c.G.K - 1, Math.round(T * (c.G.K - 1)))] : 0;
      return { th: h.p, tr_: h.r > 0.02 ? h.r : 0, joined: ss(HIT - 0.012, HIT + 0.03, T), melt: ss(HIT, HIT + 0.06, T) * (1 - 0.82 * ss(0.5, 0.97, T)), mo: moonAt(T), mr: T > 0.45 ? 0.273 * Math.cbrt(lim(0.06 * ss(0.45, 0.5, T) + 0.94 * k)) : 0, cool: ss(0.84, 0.99, T), sun: SUNM.map((v) => v / Math.hypot(...SUNM)) };
    }
    if (id === "birth") {
      const p = [];
      for (let i = 0; i < 8; i++) {
        const a = orb(i, T);
        p.push(PLR[i] * Math.cos(a), 0, -PLR[i] * Math.sin(a), PLS[i]);
      }
      return { pl: p, flat_: ss(0.12, 0.42, T), star_: 0.16 * ss(0.12, 0.34, T) + 0.84 * ss(0.37, 0.45, T), clear_: ss(0.74, 0.93, T), gap: ss(0.5, 0.76, T) };
    }
    return {};
  }
  return { EV, OVER: MARSO, SIM: { moon, web }, FRAG, PICS, PLC, DUST, DOTF, values, spot, ss, HIT };
})();
