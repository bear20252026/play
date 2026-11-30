import{n as e}from"./BufferGeometryUtils-DJvhlhC6.js";import"./index-aF9TrMUk.js";var t=22,n=.3,r=[[66.6,38,9.5,3.6,.574],[-40,30.5,4,2.2,.3],[-6,44,5,2.4,-.4],[132.6,36.8,6,4.3,.985]];function i(e){let t=Math.imul(e>>>0,747796405)+0xac564b05>>>0,n=Math.imul((t>>>(t>>>28)+4^t)>>>0,277803737)>>>0;return(n>>>22^n)>>>0}var a=e=>(e>>>8)/16777216,o=(e,t)=>i((e+32768>>>0)+i(t+32768>>>0)>>>0);function s(e,s,c,l=[]){l.length=0;let u=Math.floor((e-c)/t),d=Math.floor((e+c)/t),f=Math.floor((s-c)/t),p=Math.floor((s+c)/t);for(let e=u;e<=d;e++)for(let r=f;r<=p;r++){let s=o(e,r);if(a(s)>=n)continue;s=i(s);let c=a(s);s=i(s);let u=a(s);s=i(s);let d=1.4+3.4*a(s);l.push({x:(e+.15+.7*c)*t,z:(r+.15+.7*u)*t,r:d*1.5})}for(let e of r)l.push({x:e[0],z:e[1],r:e[2]*1.5});return l}`${t.toFixed(1)}${t.toFixed(1)}${n}`;async function c(t){let{THREE:n,scene:r,gait:i,LOOK:a,rng:o}=t,{GAIT:c,NLEGS:l}=i,u=c.T,d=(1-c.duty)*u,f=.2,p={value:0},m={value:Array.from({length:l},()=>new n.Vector4(0,0,99,0))},h={value:Array(l).fill(99)},g={value:Array.from({length:l*8},()=>new n.Vector3)},_={value:new n.Vector3},v={value:Array(l).fill(.25)},y={value:new n.Vector2},b={value:new n.Vector2},x={value:a.fogColor},S={value:a.hemiSky.clone().multiplyScalar(a.hemiIntensity*.55)},C=`
uniform vec4 uPlant[${l}];      // plant x, z, age since touchdown
uniform float uLiftAge[${l}];   // seconds since last lift-off
uniform vec3 uFoot[${l*8}];  // sole centre at liftoff + k*${f}
uniform float uTime; uniform vec3 uCam; uniform float uWet[${l}];
const float G = 9.81;
vec3 footAt(int leg, float td, out vec3 vel){
  float f = clamp(td / ${f.toFixed(2)}, 0.0, ${6.9990000000000006.toFixed(3)});
  int k = int(floor(f));
  vec3 a = uFoot[leg * 8 + k], b = uFoot[leg * 8 + k + 1];
  vel = (b - a) / ${f.toFixed(2)};
  return mix(a, b, fract(f));
}
// r: 4 uniform randoms. Returns world position; scale (0 = hidden); vel; age since emission
vec3 particle(int leg, float kind, vec4 r, float speedMul, out float scale, out vec3 vel, out float age){
  scale = 1.0;
  vec3 p0, v0;
  if (kind < 0.5) {
    // touchdown burst from the rim of the sole
    vec4 pl = uPlant[leg];
    age = pl.z - r.w * 0.06;
    float ang = r.x * 6.28318;
    vec2 dir = vec2(cos(ang), sin(ang));
    float rad = 2.9 + 0.6 * r.y;
    // a third of the debris squirts out at the claw tips
    if (r.w > 0.66) { float kk = floor(r.x * 4.0); vec2 cd = kk < 1.0 ? vec2(0.0, 1.0) : kk < 2.0 ? vec2(0.891, 0.454) : kk < 3.0 ? vec2(-0.891, 0.454) : vec2(0.0, -1.0);
      cd.y *= sign(pl.y); dir = normalize(cd + (vec2(r.y, r.z) - 0.5) * 0.6); rad = 5.0 + 0.4 * r.y; }
    p0 = vec3(pl.x + dir.x * rad, 0.1 + 0.3 * r.z, pl.y + dir.y * rad);
    float wk = 1.0 + 0.35 * uWet[leg];
    float up = mix(1.6, 10.5, r.z * r.z * r.z) * speedMul * wk;
    float out_ = mix(2.5, 10.5, r.y) * speedMul * wk;
    v0 = vec3(dir.x * out_, up, dir.y * out_);
  } else {
    // dirt / clods dropping off a lifted foot
    float td = 1.3 * r.w * r.w;
    vec3 fv;
    vec3 fp = footAt(leg, td, fv);
    age = uLiftAge[leg] - td;
    float ang = r.x * 6.28318, rad = 3.2 * sqrt(r.y);
    p0 = fp + vec3(cos(ang) * rad * 1.1, -0.05 - 0.2 * r.z, sin(ang) * rad * 0.85);
    v0 = fv * 0.55 + vec3(cos(ang), -0.5, sin(ang)) * (0.4 + 0.8 * r.z) * speedMul;
  }
  if (age < 0.0) { scale = 0.0; vel = vec3(0.0); return p0; }
  // air drag on horizontal motion
  float k = 1.2;
  float e = (1.0 - exp(-k * age)) / k;
  float tl = (v0.y + sqrt(max(v0.y * v0.y + 2.0 * G * p0.y, 0.0))) / G;   // landing time
  float ta = min(age, tl);
  float ea = (1.0 - exp(-k * ta)) / k;
  vec3 p = vec3(p0.x + v0.x * ea, p0.y + v0.y * ta - 0.5 * G * ta * ta, p0.z + v0.z * ea);
  vel = vec3(v0.x * exp(-k * ta), v0.y - G * ta, v0.z * exp(-k * ta));
  if (age > tl) { p.y = -0.02; vel = vec3(0.0); scale *= 1.0 - smoothstep(0.3, 2.2, age - tl); }
  scale *= 1.0 - smoothstep(3.6, 4.2, age);
  scale *= smoothstep(1.6, 3.6, distance(p, uCam));   // keep debris out of the lens
  return p;
}
mat3 rotAxis(vec3 a, float ang){
  float s = sin(ang), c = cos(ang), oc = 1.0 - c;
  return mat3(oc*a.x*a.x + c, oc*a.x*a.y + a.z*s, oc*a.z*a.x - a.y*s,
              oc*a.x*a.y - a.z*s, oc*a.y*a.y + c, oc*a.y*a.z + a.x*s,
              oc*a.z*a.x + a.y*s, oc*a.y*a.z - a.x*s, oc*a.z*a.z + c);
}
`;function w(e,t){let r=new n.InstancedBufferGeometry;r.index=e.index;for(let t in e.attributes)r.setAttribute(t,e.attributes[t]);let i=t,a=l*(i[0]+i[1]),s=new Float32Array(a),c=new Float32Array(a),u=new Float32Array(a*4),d=o(e.uuid.length*31+i[0]*7+i[1]),f=0;for(let e=0;e<l;e++)for(let t=0;t<2;t++)for(let n=0;n<i[t];n++){s[f]=e,c[f]=t;for(let e=0;e<4;e++)u[f*4+e]=d();f++}return r.setAttribute(`aLeg`,new n.InstancedBufferAttribute(s,1)),r.setAttribute(`aKind`,new n.InstancedBufferAttribute(c,1)),r.setAttribute(`aRnd`,new n.InstancedBufferAttribute(u,4)),r.instanceCount=a,r}let T={uTime:p,uPlant:m,uLiftAge:h,uFoot:g,uCam:_,uWet:v},E=[],D=(e,t)=>(e.frustumCulled=!1,e.name=`fx-`+t,r.add(e),E.push(e),e);{let t=new n.IcosahedronGeometry(1,0);t.deleteAttribute(`uv`),t.deleteAttribute(`normal`),t=e(t);let r=t.getAttribute(`position`),i=o(12);for(let e=0;e<r.count;e++)r.setXYZ(e,r.getX(e)*(.7+.6*i()),r.getY(e)*(.35+.4*i()),r.getZ(e)*(.7+.6*i()));t.computeVertexNormals();let a=w(t,[190,60]),s=new n.MeshStandardMaterial({color:6969928,roughness:.42,metalness:0});s.onBeforeCompile=e=>{Object.assign(e.uniforms,T),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aLeg, aKind; attribute vec4 aRnd;
${C}
vec3 cPos; mat3 cRot; float cScale; varying vec3 vTint;`).replace(`#include <beginnormal_vertex>`,`
{
  float sc; vec3 vel; float age;
  // mostly crumbs, a few fist-to-head sized lumps; the heavy ones are the slow, low ones
  float big = aKind < 0.5 ? pow((1.0 - aRnd.y) * (1.0 - aRnd.z * aRnd.z), 2.5) : pow(aRnd.z * aRnd.x, 2.0);
  cPos = particle(int(aLeg), aKind, aRnd, 1.05 - 0.3 * big, sc, vel, age);
  float size = mix(0.018, 0.13, big) * (0.7 + 0.6 * fract(aRnd.w * 13.7));
  // wet earth, clay, and torn sod carrying grass
  float tq = fract(aRnd.x * 29.3);
  vTint = tq < 0.55 ? mix(vec3(0.55, 0.47, 0.40), vec3(0.95, 0.82, 0.68), fract(aRnd.y * 17.0)) : tq < 0.8 ? vec3(1.1, 1.0, 0.9) : vec3(0.55, 0.78, 0.36);
  cScale = size * sc;
  vec3 ax = normalize(vec3(aRnd.y - 0.5, aRnd.z - 0.5, aRnd.x - 0.5) + 1e-3);
  cRot = rotAxis(ax, age * (3.0 + 6.0 * aRnd.w) * step(0.0, vel.y * vel.y - 1e-4) + aRnd.x * 6.0);
}
vec3 objectNormal = cRot * normal;`).replace(`#include <begin_vertex>`,`vec3 transformed = cPos + cRot * position * cScale;
if (cScale < 1e-4) transformed = vec3(0.0, -60.0, 0.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= vTint;`)};let c=D(new n.Mesh(a,s),`clods`);c.castShadow=!1,c.receiveShadow=!0}{let e=new n.PlaneGeometry(1,1);e.deleteAttribute(`normal`);let t=w(e,[900,260]),r=new n.ShaderMaterial({uniforms:{...T,uAmb:S,uFog:x,uJit:y},vertexShader:`
attribute float aLeg, aKind; attribute vec4 aRnd;
${C}
varying vec2 vUv; varying float vWet; varying float vKeep;
void main(){
  float sc; vec3 vel; float age;
  int leg = int(aLeg);
  vec3 p = particle(leg, aKind, aRnd, 1.3, sc, vel, age);
  float size = mix(0.012, 0.055, aRnd.z * aRnd.z) * sc;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  // never thinner than ~1 px (thin out by hashing instead), motion streak along view-space velocity
  float pxs = -mv.z * 0.0011;
  float s2 = max(size, pxs);
  vKeep = size * size / (s2 * s2);
  vec3 vv = (viewMatrix * vec4(vel, 0.0)).xyz;
  vec2 sv = vv.xy; float sl = length(sv);
  vec2 ax = sl > 1e-3 ? sv / sl : vec2(0.0, 1.0);
  vec2 corner = position.xy;
  vec2 off = ax * corner.y * (s2 + sl * 0.016) + vec2(-ax.y, ax.x) * corner.x * s2;
  mv.xy += off;
  // water share grows with how wet the ground is where the foot landed (kind 1 = run-off from the lifted foot)
  float wet = aKind < 0.5 ? uWet[leg] : 0.75;
  vUv = position.xy + 0.5; vWet = step(1.0 - wet, fract(aRnd.x * 7.31));
  gl_Position = projectionMatrix * mv;
  if (size < 1e-4) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`
uniform vec3 uAmb, uFog; uniform vec2 uJit;
varying vec2 vUv; varying float vWet; varying float vKeep;
float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec2 q = vUv - 0.5;
  if (dot(q, q) > 0.25) discard;
  if (vKeep < 0.999 && h12(gl_FragCoord.xy + uJit) > vKeep) discard;
  vec3 mud = vec3(0.060, 0.050, 0.040) * uAmb;
  // water drops: neutral grey, lit by the sky (no blue cast)
  vec3 drop = vec3(dot(uFog, vec3(0.3, 0.5, 0.2))) * 1.25 + vec3(0.02, 0.012, 0.004);
  gl_FragColor = vec4(mix(mud, drop, vWet), 1.0);
}`}),i=D(new n.Mesh(t,r),`spray`);i.userData.noReflect=!0}{let e=new n.PlaneGeometry(1,1),t=(t,r,i)=>{let a=new n.InstancedBufferGeometry;a.index=e.index,a.setAttribute(`position`,e.getAttribute(`position`));let s=l*t,c=new Float32Array(s),u=new Float32Array(s*4),d=o(r);for(let e=0;e<s;e++){c[e]=Math.floor(e/t);for(let t=0;t<4;t++)u[e*4+t]=d()}a.setAttribute(`aLeg`,new n.InstancedBufferAttribute(c,1)),a.setAttribute(`aRnd`,new n.InstancedBufferAttribute(u,4)),a.instanceCount=s;let f=new n.ShaderMaterial({defines:i?{HASHED:1}:{},uniforms:{uTime:p,uPlant:m,uFog:x,uCam:_,uWet:v,uJit:y},transparent:!i,depthWrite:i,vertexShader:`
uniform vec4 uPlant[${l}]; uniform float uWet[${l}]; uniform float uTime; uniform vec3 uCam;
attribute float aLeg; attribute vec4 aRnd;
varying vec2 vUv; varying float vA; varying float vY; varying vec4 vR; varying float vDark;
void main(){
  int leg = int(aLeg);
  vec4 pl = uPlant[leg];
  float a = pl.z, wet = uWet[leg];
  float ang = aRnd.x * 6.28318;
  vec2 dir = vec2(cos(ang), sin(ang));
  vec3 c; float w, h;
#ifdef HASHED
  if (aRnd.w < 0.42) {
    // fast, low shock ring of mist racing outward along the ground
    float R = 3.6 + (13.0 + 7.0 * aRnd.y) * (1.0 - exp(-a * 2.4));
    c = vec3(pl.x + dir.x * R * 1.08, 0.35 + 0.35 * aRnd.z + 0.25 * a, pl.y + dir.y * R * 0.92);
    w = 2.6 + 3.2 * a; h = 0.75 + 0.7 * a;
    vA = smoothstep(0.0, 0.07, a) * (1.0 - smoothstep(0.2, 1.1, a)) * (0.4 + 0.3 * aRnd.z);
    vDark = 0.3;
  } else {
    // dirty spray sheet thrown up around the pad: rises fast, hangs, rains back down
    float v0 = (2.6 + 5.0 * aRnd.z * aRnd.z) * (1.0 + 0.45 * wet);
    float t1 = max(a - 0.05 * aRnd.y, 0.0);
    float up = v0 * (1.0 - exp(-t1 * 2.6)) / 2.6 - 1.1 * t1 * t1 * 0.5;
    float R = 3.3 + 0.7 * aRnd.y + (1.5 + 3.5 * aRnd.y) * (1.0 - exp(-t1 * 1.8));
    c = vec3(pl.x + dir.x * R * 1.08, 0.3 + max(up, 0.0), pl.y + dir.y * R * 0.92);
    w = 1.2 + 1.6 * t1 + 0.8 * aRnd.w; h = 0.9 + 1.2 * t1 + 0.7 * aRnd.z;
    vA = smoothstep(0.0, 0.06, a) * (1.0 - smoothstep(0.3, 1.35, a)) * (0.5 + 0.35 * aRnd.y) * (1.0 + 0.4 * wet);
    vDark = 0.8 * (1.0 - 0.5 * wet) * exp(-a * 0.9);     // muddy at first, clearing to mist
  }
#else
  // slow rolling mist left behind by the impact (blended, only reads over the ground and the legs)
  float R = 4.0 + (6.0 + 6.0 * aRnd.y) * (1.0 - exp(-a * 0.9));
  c = vec3(pl.x + dir.x * R * 1.08, 0.5 + 0.7 * aRnd.z + a * 0.22, pl.y + dir.y * R * 0.92);
  w = (3.2 + 2.6 * aRnd.w) * (0.9 + a * 0.45); h = w * 0.42;
  vA = smoothstep(0.1, 0.8, a) * (1.0 - smoothstep(1.6, 4.8, a)) * (0.45 + 0.55 * aRnd.z) * 0.5;
  vDark = 0.0;
#endif
  vec3 toCam = uCam - c;
  vA *= smoothstep(3.0, 8.0, length(toCam));
  vA *= 1.0 - 0.6 * smoothstep(0.08, 0.3, toCam.y / length(toCam));   // never foam discs from above
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
  vec3 p = c + right * position.x * w + vec3(0.0, 1.0, 0.0) * position.y * h;
  vUv = position.xy + 0.5; vY = p.y; vR = aRnd;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  if (vA < 1e-3) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`
uniform vec3 uFog; uniform vec2 uJit;
varying vec2 vUv; varying float vA; varying float vY; varying vec4 vR; varying float vDark;
float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 x){ vec2 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(h12(i), h12(i + vec2(1,0)), f.x), mix(h12(i + vec2(0,1)), h12(i + vec2(1,1)), f.x), f.y); }
void main(){
  vec2 q = vUv - 0.5;
  float d = length(q) * 2.0;
  float n = vn(vUv * vec2(4.0, 1.6) + vR.xy * 20.0) * 0.6 + vn(vUv * vec2(9.0, 3.5) + vR.zw * 20.0) * 0.4;
  float a = smoothstep(1.0, 0.15, d) * smoothstep(0.22, 0.72, n) * vA * smoothstep(0.0, 0.5, vY);
  // neutral grey mist (a blue tint made wet metal behind it look painted blue), slightly muddy when fresh
  float fl = dot(uFog, vec3(0.3, 0.5, 0.2));
  vec3 col = mix(uFog, vec3(fl), 0.8) * 1.12 + vec3(0.012);
  col = mix(col, vec3(0.062, 0.054, 0.046), vDark * (0.6 + 0.4 * n));
#ifdef HASHED
  // steep alpha: mostly solid sheets with a droplet fringe instead of sparse static
  if (smoothstep(0.05, 0.5, a) * 0.72 <= h12(gl_FragCoord.xy + uJit)) discard;
  gl_FragColor = vec4(col * (0.72 + 0.3 * n), 1.0);
#else
  gl_FragColor = vec4(col, a);
#endif
}`});return new n.Mesh(a,f)},r=D(t(70,91,!0),`impactSheet`);r.userData.noReflect=!0;let i=D(t(30,92,!1),`impactMist`);i.renderOrder=2,i.userData.noReflect=!0}{let e=new n.PlaneGeometry(1,1),t=new n.InstancedBufferGeometry;t.index=e.index,t.setAttribute(`position`,e.getAttribute(`position`));let r=new Float32Array(184),i=o(303);for(let e=0;e<46;e++)r[e*4]=i()*180,r[e*4+1]=i()*180,r[e*4+2]=i(),r[e*4+3]=i();t.setAttribute(`aOff`,new n.InstancedBufferAttribute(r,4)),t.instanceCount=46;let a=new n.ShaderMaterial({uniforms:{uTime:p,uFog:x,uCam:_,uCtr:b},transparent:!0,depthWrite:!1,vertexShader:`
uniform float uTime; uniform vec3 uCam; uniform vec2 uCtr;
attribute vec4 aOff;
varying vec2 vUv; varying float vA; varying vec3 vWP; varying vec2 vR;
void main(){
  vec2 drift = vec2(0.55, 0.18) * uTime;
  vec2 rel = mod(aOff.xy + drift - uCtr + 90.0, 180.0) - 90.0;
  vec2 xz = uCtr + rel;
  float edge = 1.0 - smoothstep(${64.8.toFixed(1)}, ${88.2.toFixed(1)}, max(abs(rel.x), abs(rel.y)));
  vec3 c = vec3(xz.x, 0.6 + 1.6 * aOff.z, xz.y);
  vec3 toCam = uCam - c;
  float dist = length(toCam);
  float w = 9.0 + 12.0 * aOff.w, h = 2.0 + 2.5 * aOff.z;
  vA = edge * smoothstep(5.0, 18.0, dist) * (0.4 + 0.6 * aOff.w);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
  vec3 p = c + right * position.x * w + vec3(0.0, position.y * h, 0.0);
  vUv = position.xy + 0.5; vWP = p; vR = aOff.zw;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
uniform vec3 uFog; uniform float uTime;
varying vec2 vUv; varying float vA; varying vec3 vWP; varying vec2 vR;
float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 x){ vec2 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(h12(i), h12(i + vec2(1,0)), f.x), mix(h12(i + vec2(0,1)), h12(i + vec2(1,1)), f.x), f.y); }
void main(){
  vec2 q = (vUv - 0.5) * 2.0;
  float env = smoothstep(1.0, 0.1, length(q * vec2(1.0, 1.15)));
  vec2 np = vUv * vec2(4.0, 1.6) + vR * 40.0 + vec2(uTime * 0.03, 0.0);
  float n = vn(np) * 0.55 + vn(np * 2.1 + 3.0) * 0.3 + vn(np * 4.3 + 9.0) * 0.15;
  float a = env * smoothstep(0.35, 0.8, n) * vA * smoothstep(0.0, 0.8, vWP.y);
  gl_FragColor = vec4(uFog * 1.6, a * 0.11);
}`}),s=D(new n.Mesh(t,a),`wisps`);s.renderOrder=1,s.userData.noReflect=!0}{let e=1400,t=new n.PlaneGeometry(1,1),r=new n.InstancedBufferGeometry;r.index=t.index,r.setAttribute(`position`,t.getAttribute(`position`));let i=new Float32Array(e*4),a=o(505);for(let t=0;t<e;t++)i[t*4]=a()*26,i[t*4+1]=a()*14,i[t*4+2]=a()*26,i[t*4+3]=a();r.setAttribute(`aOff`,new n.InstancedBufferAttribute(i,4)),r.instanceCount=e;let s=new n.ShaderMaterial({uniforms:{uTime:p,uCam:_,uCtr:b},transparent:!0,depthWrite:!1,blending:n.AdditiveBlending,vertexShader:`
uniform float uTime; uniform vec3 uCam; uniform vec2 uCtr;
attribute vec4 aOff;
varying float vA; varying vec2 vUv;
void main(){
  bool mote = aOff.w < 0.25;
  vec3 vel = mote ? vec3(0.25, -0.12 + 0.1 * sin(uTime * 0.7 + aOff.w * 30.0), 0.1) : vec3(0.6, -3.2 - 1.5 * aOff.w, 0.25);
  vec3 p = aOff.xyz + vel * uTime;
  vec3 c = vec3(uCtr.x, uCam.y - 3.0, uCtr.y);
  vec3 rel = mod(p - c + vec3(13.0, 7.0, 13.0), vec3(26.0, 14.0, 26.0)) - vec3(13.0, 7.0, 13.0);
  vec3 wp = c + rel;
  vec3 toCam = uCam - wp; float dist = length(toCam);
  float edge = 1.0 - smoothstep(${9.36.toFixed(1)}, ${12.74.toFixed(1)}, max(abs(rel.x), abs(rel.z)));
  edge *= 1.0 - smoothstep(5.0, 7.0, abs(rel.y));
  vA = edge * smoothstep(1.0, 3.0, dist) * (1.0 - smoothstep(10.0, 13.0, dist)) * step(0.0, wp.y);
  vec3 dir = normalize(vel);
  vec3 side = normalize(cross(dir, toCam));
  float len = mote ? 0.012 : 0.22, wid = mote ? 0.012 : 0.0045;
  vec3 pp = wp + dir * position.y * len + side * position.x * wid;
  vUv = position.xy + 0.5;
  vA *= mote ? 1.6 : 1.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(pp, 1.0);
}`,fragmentShader:`
varying float vA; varying vec2 vUv;
void main(){
  float a = (1.0 - abs(vUv.x - 0.5) * 2.0) * sin(vUv.y * 3.14159) * vA;
  gl_FragColor = vec4(vec3(0.10, 0.12, 0.17) * a, 1.0);
}`}),c=D(new n.Mesh(r,s),`drizzle`);c.renderOrder=3,c.userData.noReflect=!0}{let e=[0,0,.35,0,0,-.3,-1,0,0,0,0,.35,0,0,-.3,1,0,0],t=new n.BufferGeometry;t.setAttribute(`position`,new n.Float32BufferAttribute(e,3));let r=new n.InstancedBufferGeometry;r.setAttribute(`position`,t.getAttribute(`position`));let i=new Float32Array(56),a=o(808);for(let e=0;e<14;e++)i[e*4]=(a()-.5)*30,i[e*4+1]=(a()-.5)*8,i[e*4+2]=(a()-.5)*30,i[e*4+3]=a();r.setAttribute(`aOff`,new n.InstancedBufferAttribute(i,4)),r.instanceCount=14;let s=new n.ShaderMaterial({uniforms:{uTime:p},side:n.DoubleSide,vertexShader:`
uniform float uTime; attribute vec4 aOff;
void main(){
  float w = uTime * 0.075;
  vec3 ctr = vec3(160.0 + 150.0 * cos(w), 58.0, -260.0 + 90.0 * sin(w));
  vec3 fwd = normalize(vec3(-sin(w), 0.0, cos(w) * 0.6));
  vec3 rt = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  float flap = sin(uTime * (8.0 + 3.0 * aOff.w) + aOff.w * 40.0);
  vec3 lp = position * 0.55;
  lp.y += abs(position.x) * flap * 0.45;
  vec3 wp = ctr + aOff.xyz + aOff.xyz * 0.15 * sin(uTime * 0.3 + aOff.w * 9.0) + rt * lp.x + vec3(0.0, lp.y, 0.0) + fwd * lp.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,fragmentShader:`void main(){ gl_FragColor = vec4(0.012, 0.014, 0.02, 1.0); }`});D(new n.Mesh(r,s),`birds`)}let O={},k={},A=[];return{update(e,n){let r=n.camera;p.value=e,_.value.copy(r.position);let a=-r.matrixWorld.elements[8],o=-r.matrixWorld.elements[10],c=Math.hypot(a,o)||1;b.value.set(r.position.x+a/c*6,r.position.z+o/c*6),y.value.set(e*61.7%1*113,e*37.3%1*71);for(let n=0;n<l;n++){i.footState(n,e,O),m.value[n].set(O.plantX,O.z,O.plantAge,0);let r=.25;s(O.plantX,O.z,16,A);for(let e of A){let t=e.r/1.5,n=Math.hypot(e.x-O.plantX,e.z-O.z),i=Math.min(1,Math.max(0,(n-t*.8)/(t*.5+8)));r=Math.max(r,1-i*i*(3-2*i))}v.value[n]=r;let a=O.swing>0?O.liftAge:O.plantAge+d;h.value[n]=a;let o=e-a;for(let e=0;e<8;e++)i.footState(n,o+e*f+1e-4,k),g.value[n*8+e].set(k.x,Math.max(.05,k.y-t.CFG.ANKLE_H+.1),k.z)}}}}export{c as create};