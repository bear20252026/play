import{t as e}from"./BufferGeometryUtils-DJvhlhC6.js";import{t}from"./index-aF9TrMUk.js";var n=22,r=.3,i=[[66.6,38,9.5,3.6,.574],[-40,30.5,4,2.2,.3],[-6,44,5,2.4,-.4],[132.6,36.8,6,4.3,.985]],a=48,o=16,s=6;function c(e){let t=Math.imul(e>>>0,747796405)+0xac564b05>>>0,n=Math.imul((t>>>(t>>>28)+4^t)>>>0,277803737)>>>0;return(n>>>22^n)>>>0}var l=e=>(e>>>8)/16777216,u=(e,t)=>c((e+32768>>>0)+c(t+32768>>>0)>>>0);function d(e,t,a,o=[]){o.length=0;let s=Math.floor((e-a)/n),d=Math.floor((e+a)/n),f=Math.floor((t-a)/n),p=Math.floor((t+a)/n);for(let e=s;e<=d;e++)for(let t=f;t<=p;t++){let i=u(e,t);if(l(i)>=r)continue;i=c(i);let a=l(i);i=c(i);let s=l(i);i=c(i);let d=1.4+3.4*l(i);o.push({x:(e+.15+.7*a)*n,z:(t+.15+.7*s)*n,r:d*1.5})}for(let e of i)o.push({x:e[0],z:e[1],r:e[2]*1.5});return o}var f=`
float sq(float x){ return x * x; }
uint pcg(uint v){ uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
uint cellHash(ivec2 c){ return pcg(uint(c.x + 32768) + pcg(uint(c.y + 32768))); }
float u2f(uint h){ return float(h >> 8u) * (1.0 / 16777216.0); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 noised(vec2 x){
  vec2 i = floor(x), f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return vec3(a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y,
              du * (vec2(b - a, c - a) + (a - b - c + d) * u.yx));
}
float vnoise(vec2 x){ return noised(x).x; }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= 0.5; } return s / 0.9375; }
float fbm2(vec2 p){ return (vnoise(p) * 0.6 + vnoise(p * 2.03 + 5.2) * 0.4); }

uniform vec4 uHero[4];   // x z a b
uniform float uHeroRot[4];
float ellipseD(vec2 p, vec2 c, float a, float b, float r){
  vec2 q = p - c; float cs = cos(r), sn = sin(r);
  vec2 l = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return length(l / vec2(a, b));
}
// normalized puddle distance: < 1 water, ~1..1.5 muddy rim
float puddleField(vec2 p){
  float d = 9.0;
  vec2 cf = floor(p / ${n.toFixed(1)});
  for (int k = 0; k < 9; k++){
    vec2 c = cf + vec2(float(k - (k / 3) * 3) - 1.0, float(k / 3) - 1.0);
    uint h = cellHash(ivec2(c));
    float u0 = u2f(h);
    h = pcg(h); float u1 = u2f(h); h = pcg(h); float u2 = u2f(h); h = pcg(h); float u3 = u2f(h);
    h = pcg(h); float u4 = u2f(h); h = pcg(h); float u5 = u2f(h);
    float a = 1.4 + 3.4 * u3;
    vec2 ctr = (c + vec2(0.15) + 0.7 * vec2(u1, u2)) * ${n.toFixed(1)};
    d = min(d, u0 < ${r} ? ellipseD(p, ctr, a, a * (0.45 + 0.4 * u4), u5 * 3.14159) : 9.0);
  }
  for (int k = 0; k < 4; k++) d = min(d, ellipseD(p, uHero[k].xy, uHero[k].z, uHero[k].w, uHeroRot[k]));
  return d + ((fbm2(p * 0.32) - 0.5) * 0.55 + (vnoise(p * 1.9) - 0.5) * 0.16) * step(d, 2.2);
}
// tyre ruts: field road = two wobbly parallel tracks, one each side of the walker's path (world-stable)
float rutMask(vec2 p){
  float zc = p.y > 0.0 ? 35.0 + 2.5 * sin(p.x * 0.021) + 1.2 * sin(p.x * 0.067 + 1.0)
                       : -35.0 + 2.5 * sin(p.x * 0.017 + 1.3) + 1.0 * sin(p.x * 0.061);
  float dz = abs(p.y - zc);
  if (dz > 1.6) return 0.0;
  float r = smoothstep(0.36, 0.12, abs(dz - 0.85));
  return r * smoothstep(0.2, 0.5, vnoise(p * vec2(0.05, 0.3) + 4.0));
}
// tussocks: x = strength 0..1 (peak at the clump centre), yz = outward direction * strength
vec3 tussock(vec2 p){
  const float C = 0.9;
  vec2 c = floor(p / C);
  uint h = cellHash(ivec2(c) + 911);
  float u0 = u2f(h); h = pcg(h); float u1 = u2f(h); h = pcg(h); float u2 = u2f(h); h = pcg(h); float u3 = u2f(h);
  if (u0 > 0.62) return vec3(0.0);
  vec2 q = p - (c + 0.3 + 0.4 * vec2(u1, u2)) * C;
  float l = length(q);
  float k = smoothstep(1.0, 0.2, l / (C * (0.24 + 0.2 * u3)));
  return vec3(k * (0.45 + 0.55 * u3), q / max(l, 1e-3) * k);
}
float mudMask(vec2 p){
  return smoothstep(0.66, 0.76, fbm2(p * 0.09 + 17.0) + (vnoise(p * 0.7) - 0.5) * 0.18);
}
`,p=`
uniform vec3 uWalker; uniform float uFacZ;
// soft sky occlusion under the walker's belly (the block hides a big part of the sky dome)
float skyOcc(vec3 P){
  vec2 d = abs(P.xz - uWalker.xz);
  float o = smoothstep(60.0, 34.0, d.x) * smoothstep(24.0, 3.0, d.y);
  return 1.0 - 0.55 * o * o;
}
vec3 facadeGlow(vec3 P, vec3 R, float blur){
  float zf = uWalker.z + uFacZ * 7.5;
  float s = (zf - P.z) / (abs(R.z) < 1e-4 ? 1e-4 : R.z);
  if (s <= 0.0 || R.y <= 0.0) return vec3(0.0);
  vec3 H = P + R * s;
  float bl = 0.6 + blur * s;
  float lx = H.x - uWalker.x, ly = H.y - uWalker.y;
  float mx = smoothstep(-44.0 - bl, -44.0 + bl, lx) * smoothstep(44.0 + bl, 44.0 - bl, lx);
  float my = smoothstep(-0.5 - bl, 1.0 + bl, ly) * smoothstep(19.0 + bl, 17.0 - bl, ly);
  float belly = smoothstep(-4.5 - bl, -3.5 + bl, ly) * smoothstep(0.5 + bl, -0.5 - bl, ly) * 0.5;
  // floors: brighter bands at window height, blurred out with roughness
  float rows = mix(0.55 + 0.45 * sin(ly * 2.094 - 1.2), 0.55, smoothstep(0.5, 3.0, bl));
  float cols = mix(0.5 + 0.5 * step(0.45, fract(lx * 0.22 + floor(ly / 3.0) * 0.37)), 0.5, smoothstep(0.3, 2.0, bl));
  return vec3(0.42, 0.17, 0.045) * (mx * (my * rows * cols * 1.4 + belly)) * exp(-s * 0.004);
}
`;async function m(n){let{THREE:r,scene:c,gait:l,LOOK:u,rng:m}=n,{GAIT:g,SPEED:_,NLEGS:v}=l,y=n.renderer,b=n.Q?n.Q.get(`envdbg`):null,x=performance.now(),S={value:0},ee={value:new r.Vector3},C={value:new r.Vector3(0,h(n),0)},w={value:1},te={value:i.map(e=>new r.Vector4(e[0],e[1],e[2],e[3]))},T={value:i.map(e=>e[4])},E=Array.from({length:a},()=>new r.Vector4(0,0,1e5,0)),D=Array.from({length:o},()=>new r.Vector4(0,0,1e5,0)),ne={value:D},re=Array.from({length:v},()=>new r.Vector4(0,0,1e5,1)),ie={value:re},ae={value:new r.Vector2(_*g.T,g.T)},oe={uZenith:{value:u.zenith},uHorizon:{value:u.horizon},uSkyGlowDir:{value:u.skyGlowDir},uSkyGlow:{value:u.skyGlow}},se=Math.min(960,Math.round(y.domElement.width*.75))||960,ce=y.domElement.width/y.domElement.height||16/9,O=new r.WebGLRenderTarget(se,Math.round(se/ce*1.25),{type:r.HalfFloatType,samples:0,minFilter:r.LinearFilter,magFilter:r.LinearFilter}),k={uTime:S,uWalker:C,uFacZ:w,uHero:te,uHeroRot:T,uLeg:ie,uCyc:ae,...oe,tMirror:{value:O.texture},uMirrorMat:{value:new r.Matrix4},uMirrorOn:{value:0},uFogCol:{value:u.fogColor},uFogD:{value:u.fogDensity},uMist:{value:u.mistDensity}},le=new r.MeshStandardMaterial({color:0xffffff,roughness:.8,metalness:0,envMapIntensity:.5});le.onBeforeCompile=e=>{Object.assign(e.uniforms,k),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;
uniform float uTime, uMirrorOn, uFogD, uMist;
uniform vec3 uFogCol;
uniform sampler2D tMirror; uniform mat4 uMirrorMat;
uniform vec4 uLeg[${v}];   // last plant of every leg: x, z, age (s), side
uniform vec2 uCyc;            // metres / seconds between two prints of the same leg
${t}
${f}
${p}
float gRough = 0.8, gWater = 0.0, gWet = 0.0, gDepth = 1.0, gBits = 0.0, gJit = 0.5;
vec3 gN = vec3(0.0, 1.0, 0.0);
vec2 gWaterGrad = vec2(0.0);
// footprint height profile (m). Foot = round pad r 2.75 with radial tread + 4 claws (outward, +-63deg
// forward/back, inward); squeezed-up mud rim around the pad, ridges beside and mounds ahead of every claw.
// side flips z so "outward" is canonical +y.
float printH(vec2 q, float side){
  q.y *= side;
  float r = length(q);
  float ang = atan(q.y, q.x);
  float h = -0.17 * smoothstep(2.95, 2.5, r) * (1.0 - 0.2 * cos(ang * 12.0) * smoothstep(0.7, 2.0, r));
  h += 0.10 * exp(-sq((r - 3.15) / 0.34)) * (0.7 + 0.3 * cos(ang * 7.0 + 1.0));
  for (int k = 0; k < 4; k++){
    vec2 dir = k == 0 ? vec2(0.0, 1.0) : k == 1 ? vec2(0.891, 0.454) : k == 2 ? vec2(-0.891, 0.454) : vec2(0.0, -1.0);
    float L = k == 3 ? 4.6 : 5.25;
    float al = dot(q, dir), pe = abs(dot(q, vec2(-dir.y, dir.x)));
    float along = smoothstep(2.4, 3.0, al) * smoothstep(L + 0.15, L - 0.6, al);
    float g = smoothstep(0.75, 0.15, pe) * along;
    h -= g * (0.11 + 0.2 * smoothstep(3.0, L, al));
    h += 0.055 * exp(-sq((pe - 0.98) / 0.2)) * along;
    h += 0.09 * exp(-sq((al - L - 0.4) / 0.32)) * smoothstep(1.0, 0.0, pe);
  }
  return h;
}
`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec2 p = vWP.xz;
  float dCam = length(cameraPosition - vWP);
  float m1 = fbm(p * 0.035);
  vec3 n1 = noised(p * 0.9), n2 = noised(p * 2.7 + 5.0), n3 = noised(p * 8.3 + 11.0), n4 = noised(p * 23.0 + 3.0);
  float clump = n1.x * 0.45 + n2.x * 0.3 + n3.x * 0.15 + n4.x * 0.1;
  float mud = mudMask(p);
  float rut = rutMask(p);
  float pd = puddleField(p);
  float water = smoothstep(1.0, 0.86, pd);
  float rim = smoothstep(1.26, 0.99, pd);
  // footprints
  float ph = 0.0, phs = 0.0, pmask = 0.0, pfresh = 0.0, pwater = 0.0;
  float pd1 = 1e9, pd2 = 1e9; vec4 pr1 = vec4(0.0, 0.0, 1e5, 1.0), pr2 = pr1;
  for (int i = 0; i < ${v}; i++){   // each leg's trail is periodic: only its print nearest to this pixel matters
    vec4 lg = uLeg[i];
    float kp = clamp(floor((lg.x - p.x) / uCyc.x + 0.5), 0.0, ${5 .toFixed(1)});
    vec4 pr = vec4(lg.x - kp * uCyc.x, lg.y, lg.z + kp * uCyc.y, lg.w);
    vec2 q = p - pr.xy; float dq = dot(q, q);
    if (dq < pd1) { pd2 = pd1; pr2 = pr1; pd1 = dq; pr1 = pr; } else if (dq < pd2) { pd2 = dq; pr2 = pr; }
  }
  for (int i = 0; i < 2; i++){
    vec4 pr = i == 0 ? pr1 : pr2;
    vec2 q = p - pr.xy;
    float inr = step(dot(q, q), 46.0);
    float h0 = 0.0;
    if (inr > 0.5) h0 = printH(q, pr.w);
    ph = min(ph, h0); phs += h0;
    float e = length(q) / 2.9;
    float m = max(smoothstep(1.3, 1.0, e + (n2.x - 0.5) * 0.3), smoothstep(-0.02, -0.08, h0));
    pmask = max(pmask, m);
    // churned mud spatter and clods thrown around the print
    float spl = smoothstep(2.2, 1.1, e + (n3.x - 0.5) * 0.8) * step(0.42, n4.x + n2.x * 0.4);
    pmask = max(pmask, spl * 0.85);
    pfresh = max(pfresh, m * exp(-pr.z * 0.02));
    // ground water seeps into the pad and the claw trenches within a few seconds
    float seep = 0.07 * exp(-pr.z * 0.2);
    pwater = max(pwater, inr * smoothstep(-0.115 - seep, -0.165 - seep, h0 + (n2.x - 0.5) * 0.09 + (n1.x - 0.5) * 0.05));
  }
  // slope of the print relief from screen-space derivatives (one height evaluation per print)
  vec2 dpx = dFdx(p), dpy = dFdy(p); float dhx = dFdx(phs), dhy = dFdy(phs);
  float pdet = dpx.x * dpy.y - dpx.y * dpy.x;
  vec2 pgrad = abs(pdet) > 1e-10 ? clamp(vec2(dhx * dpy.y - dhy * dpx.y, dhy * dpx.x - dhx * dpy.x) / pdet, -1.5, 1.5) : vec2(0.0);
  mud = max(max(mud, rut * 0.9), max(rim * 0.85, pmask));
  // standing water: puddles, flooded prints, water in the ruts, small pools in churned mud
  float rutW = rut * smoothstep(0.40, 0.58, vnoise(p * vec2(0.13, 0.45) + 9.0));
  float pool = smoothstep(0.68, 0.75, n2.x * 0.65 + n1.x * 0.35) * smoothstep(0.7, 0.98, mud);
  float shallow = max(pwater, max(rutW, pool)) * 0.92;
  gDepth = max(smoothstep(1.0, 0.6, pd) * water, 0.35 * shallow);
  water = max(water, shallow);
  // albedo
  vec3 grassC = mix(vec3(0.018, 0.030, 0.012), vec3(0.034, 0.038, 0.014), smoothstep(0.35, 0.75, m1));
  grassC = mix(grassC, vec3(0.050, 0.044, 0.028), smoothstep(0.6, 0.85, n2.x * 0.6 + n4.x * 0.5) * 0.55);
  float macro = fbm(p * 0.012 + 40.0);
  grassC = mix(grassC, vec3(0.040, 0.036, 0.020), smoothstep(0.55, 0.8, macro) * 0.6);   // dry straw meadow patches
  grassC *= mix(0.7, 1.15, smoothstep(0.2, 0.7, fbm2(p * 0.05 + 3.0)));
  // fine anisotropic streaks so the far field reads as grass, not paint
  grassC *= 0.8 + 0.4 * vnoise(p * vec2(6.0, 1.3) + n2.x);
  grassC *= (0.55 + 0.75 * clump) * 0.75;
  vec3 mudC = mix(vec3(0.018, 0.014, 0.011), vec3(0.030, 0.024, 0.018), n3.x);
  mudC = mix(mudC, vec3(0.012, 0.010, 0.008), pfresh * 0.6);
  // crushed straw pressed into the print floor, dead thatch at the puddle rims
  float straw = smoothstep(0.58, 0.72, vnoise(p * vec2(11.0, 2.4) + n2.x * 2.0)) * 0.5 + smoothstep(0.6, 0.75, vnoise(p.yx * vec2(9.0, 2.0) + 7.0)) * 0.5;
  mudC = mix(mudC, vec3(0.055, 0.046, 0.026), straw * max(pmask * 0.55, rim * (1.0 - water) * 0.35));
  vec3 alb = mix(grassC, mudC, mud);
  float hollow = smoothstep(0.42, 0.28, m1 + (n1.x - 0.5) * 0.2);
  gWet = clamp(max(hollow * 0.6, mud * 0.85), 0.0, 1.0);
  alb *= 1.0 - 0.4 * gWet;
  alb *= 1.0 - 0.45 * smoothstep(-0.02, -0.14, ph);            // depth of the print reads darker
  alb *= vec3(2.0, 1.55, 0.68) * skyOcc(vWP);                 // look-dev: olive, clearly green under the blue dusk light
  gRough = mix(mix(0.95, 0.75, n3.x), 0.28 + 0.2 * n2.x, gWet);
  vec2 grad = (n1.yz * 0.9 * 0.05 + n2.yz * 2.7 * 0.03 + n3.yz * 8.3 * 0.01) * (1.0 - 0.6 * mud)
            + (n3.yz * 8.3 * 0.006 + n4.yz * 23.0 * 0.0015) * mud + (n3.yz * 8.3 * 0.014 + n4.yz * 23.0 * 0.005) * pfresh + pgrad * 0.9;
  // pebbles and small stones pressed into bare soil (two sizes, one cell lookup each, near field only)
  float nearK = smoothstep(34.0, 16.0, dCam);
  if (nearK > 0.0){
    float pk = 0.0; vec2 pg = vec2(0.0); float pc = 0.0;
    for (int s = 0; s < 2; s++){
      vec2 pp = p * (s == 0 ? 2.7 : 8.5) + float(s) * 17.0;
      vec2 c = floor(pp), f = fract(pp);
      float h1 = hash12(c + 17.3), h2 = hash12(c + 4.4);
      vec2 q = f - (0.32 + 0.36 * vec2(hash12(c + 1.7), hash12(c + 9.2)));
      q.x *= 0.75 + 0.6 * h1;
      float d = length(q) / (0.10 + 0.20 * h2);
      float dens = (s == 0 ? 0.07 : 0.12) + (s == 0 ? 0.33 : 0.5) * mud;
      float k = step(hash12(c + 31.7), dens) * smoothstep(1.0, 0.8, d);
      if (k > pk){ pk = k; pg = q * smoothstep(0.15, 1.0, d) * (s == 0 ? 2.2 : 4.0); pc = h1; }
    }
    pk *= nearK * (1.0 - 0.8 * water);
    alb = mix(alb, mix(vec3(0.040, 0.040, 0.038), vec3(0.10, 0.097, 0.088), pc) * (0.6 + 0.4 * n4.x) * skyOcc(vWP), pk);
    gRough = mix(gRough, 0.34, pk);
    grad -= pg * pk * 3.0;
  }
  // muddy bottom showing through the shallow edge, dark deep water
  alb = mix(alb, mix(vec3(0.060, 0.047, 0.030), vec3(0.010, 0.010, 0.009), gDepth), water);
  diffuseColor.rgb = alb;
  gN = normalize(vec3(-grad.x, 1.0, -grad.y));
  gWater = water;
  // water ripples: wind cat's-paws + rain rings; calmer (sharper mirror) towards the far rim
  vec2 rp = p * 2.2;
  vec3 r1 = noised(rp + uTime * vec2(0.35, 0.12)), r2 = noised(rp * 2.3 - uTime * vec2(0.2, 0.41));
  float gust = 0.35 + 1.3 * smoothstep(0.35, 0.75, vnoise(p * 0.22 + uTime * vec2(0.28, 0.09)));
  vec2 wg = (r1.yz * 0.5 + r2.yz * 1.6) * 0.006 * gust;
  vec2 rc = floor(p * 1.6);
  for (int j = 0; j < 4; j++){
    vec2 cc = rc + vec2(float(j & 1), float(j >> 1));
    float hh = hash12(cc * 1.37 + 0.5);
    float ph2 = fract(uTime * 0.45 + hh * 7.0);
    vec2 ctr = (cc + vec2(hash12(cc + 3.1), hash12(cc + 7.7))) / 1.6;
    vec2 dq = p - ctr; float dd = length(dq);
    float rr = ph2 * 0.34;
    float ring = sin((dd - rr) * 70.0) * exp(-sq((dd - rr) * 18.0)) * (1.0 - ph2) * step(0.5, hh);
    wg += dq / max(dd, 1e-3) * ring * 0.06;
  }
  gWaterGrad = wg * mix(1.0, 0.4, smoothstep(5.0, 30.0, dCam));
  gJit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uTime * 37.0);
  // floating grass bits and seeds, gathered near the banks
  vec2 bp = p * 6.5 + n2.x * 0.6;
  vec2 bc = floor(bp), bf = fract(bp) - 0.5;
  float ba = hash12(bc + 2.3) * 6.2832;
  vec2 bq = vec2(cos(ba) * bf.x + sin(ba) * bf.y, -sin(ba) * bf.x + cos(ba) * bf.y);
  gBits = smoothstep(0.05, 0.02, abs(bq.y)) * smoothstep(0.40, 0.30, abs(bq.x))
        * step(hash12(bc + 7.1), 0.06 + 0.3 * smoothstep(0.55, 0.98, pd)) * smoothstep(40.0, 15.0, dCam);
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(gRough, 1.0, gWater);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(gN, 0.0)).xyz);`).replace(`#include <opaque_fragment>`,`
{
  vec3 V = normalize(cameraPosition - vWP);
  // warm smear of the facade + cold sky sheen on wet ground
  vec3 Nw = normalize(mix(gN, vec3(0.0, 1.0, 0.0), 0.5));
  vec3 Rg = reflect(-V, Nw);
  float Fg = 0.04 + 0.96 * pow(1.0 - max(dot(Nw, V), 0.0), 5.0);
  outgoingLight += facadeGlow(vWP, Rg, 0.02 + gRough * 0.25) * Fg * gWet * (1.0 - gWater) * 0.8;
  outgoingLight += skyColor(normalize(vec3(Rg.x, max(Rg.y, 0.03), Rg.z))) * Fg * gWet * (1.0 - gWater) * 0.12 * skyOcc(vWP);
  if (gWater > 0.001){
    vec3 Nr = normalize(vec3(-gWaterGrad.x, 1.0, -gWaterGrad.y));
    vec3 R = reflect(-V, Nr);
    R.y = max(R.y, 0.012);
    float F = mix(mix(0.16, 0.34, gDepth), 1.0, pow(1.0 - max(dot(Nr, V), 0.0), 5.0));
    vec3 fd = normalize(vec3(R.x, R.y * 0.35 + 0.03, R.z));
    vec3 fogc = mix(uFogCol, skyColor(fd), 0.55);
    vec3 sky = skyColor(normalize(vec3(R.x, max(R.y, 0.02), R.z)));
    vec3 refl = sky, streak = vec3(0.0);
    float hitA = 0.0;
    if (uMirrorOn > 0.5){
      // planar mirror: project the point the reflected ray would hit into the mirror camera
      float zf = uWalker.z + uFacZ * 7.5;
      float sD = (zf - vWP.z) / (abs(R.z) < 1e-3 ? 1e-3 : R.z);
      sD = sD > 0.0 ? clamp(sD, 8.0, 160.0) : 60.0;
      vec3 P0 = vec3(vWP.x, 0.0, vWP.z);
      vec4 pc = uMirrorMat * vec4(P0 + R * sD, 1.0);
      vec2 uv = pc.xy / pc.w;
      vec4 m = textureLod(tMirror, clamp(uv, 0.002, 0.998), 0.0);
      float inb = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0) * step(0.0, pc.w);
      hitA = clamp(m.a, 0.0, 1.0) * inb;
      refl = mix(sky, m.rgb, hitA);
      // ripple glitter: bright lights (windows, lamps) smear into long vertical streaks towards the viewer
      vec3 R1 = normalize(R + vec3(0.0, 0.46, 0.0));
      vec4 pc1 = uMirrorMat * vec4(P0 + R1 * sD, 1.0);
      vec2 uv1 = pc1.xy / pc1.w;
      for (int k = 0; k < 8; k++){
        float fk = (float(k) + 0.25 + 0.5 * gJit) / 8.0;
        vec2 uvk = mix(uv, uv1, fk) + vec2(sin(vWP.x * 5.0 + vWP.z * 3.0 + fk * 23.0 + uTime * 1.3) * 0.0035 * fk, 0.0);
        vec4 mk = textureLod(tMirror, clamp(uvk, 0.002, 0.998), 0.0);
        streak += mk.rgb * smoothstep(0.3, 1.0, max(mk.r, mk.g)) * clamp(mk.a, 0.0, 1.0) * (1.0 - 0.8 * fk);
      }
      streak = mix(streak, dot(streak, vec3(0.45, 0.45, 0.1)) * vec3(1.0, 0.60, 0.26), 0.6) * 0.24 * step(0.0, pc1.w);   // keep the smear amber, never red
    } else {
      refl += facadeGlow(vWP, R, 0.004) * 2.2;
      hitA = 0.5;
    }
    // reflected path is not fogged by post: approximate extinction along it
    float D = length(uWalker - vWP);
    float extW = uFogD * D * 0.8 + uMist * min(D, 4.0 / max(R.y, 0.06)) * 0.5;
    float ext = mix(6.0, extW, hitA);
    refl = mix(refl, fogc, 1.0 - exp(-ext)) + streak * exp(-extW);
    vec3 waterCol = outgoingLight * mix(0.85, 0.3, gDepth) * (1.0 - F) + refl * F;
    waterCol = mix(waterCol, vec3(0.036, 0.034, 0.022) * skyOcc(vWP), gBits);
    outgoingLight = mix(outgoingLight, waterCol, gWater);
  }
}
#include <opaque_fragment>`)};let A=new r.Mesh(new r.PlaneGeometry(3e3,3e3,1,1).rotateX(-Math.PI/2),le);A.receiveShadow=!0,A.frustumCulled=!1,A.name=`env-ground`,c.add(A);let j=[],M=0;function N(e,n,i,a){let s=new r.InstancedBufferGeometry;s.index=n.index,s.setAttribute(`position`,n.getAttribute(`position`)),s.setAttribute(`normal`,n.getAttribute(`normal`)),s.setAttribute(`aPart`,n.getAttribute(`aPart`)),n.getAttribute(`uv`)&&s.setAttribute(`uv`,n.getAttribute(`uv`)),M+=i*(n.index?n.index.count:n.getAttribute(`position`).count)/3;let l=new Float32Array(i*2),u=m(a.seed),d=Math.ceil(Math.sqrt(i));for(let e=0;e<i;e++){let t=e%d,n=Math.floor(e/d);l[e*2]=(t+u())/d*a.S,l[e*2+1]=(n+u())/d*a.S}s.setAttribute(`aOff`,new r.InstancedBufferAttribute(l,2)),s.instanceCount=i;let h={uTime:S,uCam:ee,uWalker:C,uFacZ:w,uHero:te,uHeroRot:T,uPrintN:ne,...oe,uNear:{value:a.near||0},uAO:{value:a.ao??.7},uS:{value:a.S},uCtr:{value:new r.Vector2},uFade:{value:new r.Vector2(a.fade0,a.fade1)},uH:{value:new r.Vector2(a.h0,a.h1)},uW:{value:new r.Vector2(a.w0,a.w1)},uLean:{value:a.lean},uWind:{value:a.wind},uMode:{value:a.mode||0},uNUp:{value:a.nup??.55},uDens:{value:a.dens??1},uDry:{value:a.dry??.08},uAbs:{value:a.abs||0},uTus:{value:a.tus||0},uPatch:{value:a.patch||0},uTallDens:{value:a.tallDens||0},uJit:{value:a.S/Math.sqrt(i)*.9}},g=new r.MeshStandardMaterial({color:0xffffff,roughness:.45,metalness:0,side:r.DoubleSide,envMapIntensity:.3});a.map&&(g.map=a.map,g.alphaToCoverage=!0),g.onBeforeCompile=e=>{Object.assign(e.uniforms,h),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aOff; attribute float aPart;
uniform vec3 uCam; uniform vec2 uCtr; uniform float uAO, uNear, uTime, uS, uLean, uWind, uMode, uNUp, uDens, uDry, uAbs, uTus, uPatch, uTallDens, uJit;
uniform vec2 uFade, uH, uW;
uniform vec4 uPrintN[${o}];
varying vec3 vGCol; varying vec3 vGDry; varying float vV; varying vec3 vWP; varying float vSeed; varying float vPart; varying float vSide; varying vec2 vDim;
${f}
vec3 gPos;
`).replace(`#include <beginnormal_vertex>`,`
vec3 objectNormal;
{
  float part = floor(aPart + 0.5);
  float side = (aPart - part) / 0.3;
  vec2 camxz = uCam.xz;
  vec2 rel = mod(aOff - uCtr + 0.5 * uS, uS) - 0.5 * uS;
  vec2 root = uCtr + rel;
  float edgeF = 1.0 - smoothstep(0.36 * uS, 0.49 * uS, max(abs(rel.x), abs(rel.y)));
  ivec2 tile = ivec2(floor((root - aOff) / uS + 0.5));
  uint h = pcg(uint(gl_InstanceID) * 7919u + cellHash(tile));
  float r1 = u2f(h); h = pcg(h); float r2 = u2f(h); h = pcg(h); float r3 = u2f(h); h = pcg(h); float r4 = u2f(h);
  h = pcg(h); float r5 = u2f(h); h = pcg(h); float r6 = u2f(h); h = pcg(h); float r7 = u2f(h); h = pcg(h); float r8 = u2f(h);
  root += (vec2(r1, r2) - 0.5) * uJit;
  float dist = length(root - camxz);
  float fade = (1.0 - smoothstep(uFade.x, uFade.y, dist)) * edgeF * smoothstep(uNear, uNear * 1.8, dist);
  // where it grows
  float pd = puddleField(root);
  float mudm = mudMask(root), rutm = rutMask(root);
  float g; vec3 tk = vec3(0.0); float tallP = 0.5;
  if (uMode < 0.5) {
    g = smoothstep(0.95, 1.16, pd);
    g *= 1.0 - 0.75 * mudm;
    g *= 1.0 - 0.9 * rutm;
    // big-scale density variation (meadow patches), tall-grass patches, tussocks
    g *= 0.55 + 0.45 * smoothstep(0.25, 0.6, fbm2(root * 0.06 + 2.0));
    tallP = smoothstep(0.3, 0.7, fbm2(root * 0.035 + 5.0));
    g *= mix(1.0, 0.2 + 0.8 * tallP, uTallDens);
    if (uTus > 0.0) tk = tussock(root);
  } else if (uMode < 1.5) {
    // reeds: love puddle borders (also standing in the shallows), sparse elsewhere
    float edge = exp(-sq((pd - 1.04) / 0.16));
    g = max(edge, 0.08 * smoothstep(0.55, 0.8, fbm2(root * 0.05 + 9.0))) * step(0.86, pd) * (1.0 - 0.9 * rutm);
  } else if (uMode < 2.5) {
    // weeds: patchy colonies
    g = smoothstep(0.98, 1.2, pd) * (1.0 - 0.8 * mudm) * (1.0 - rutm);
    g *= 0.10 + 0.90 * smoothstep(0.42, 0.68, fbm2(root * 0.045 + uPatch));
  } else {
    // stones and clods: mostly where the soil is bare
    g = (0.22 + 0.78 * max(mudm, max(rutm, smoothstep(1.3, 1.02, pd)))) * step(0.97, pd);
  }
  // footprints: press blades flat outward
  float press = 0.0; vec2 pdir = vec2(0.0);
  for (int i = 0; i < ${o}; i++){
    vec2 q = root - uPrintN[i].xy;
    float e = length(q) / 2.9;
    float k = smoothstep(1.3, 0.95, e);
    if (k > press) { press = k; pdir = q / max(length(q), 1e-3); }
    g *= 1.0 - 0.9 * smoothstep(1.0, 0.75, e);
  }
  float alive = step(r3, g * uDens);
  float clumpN = vnoise(root * 1.7 + 11.0) * 0.6 + vnoise(root * 0.45) * 0.4;
  float H;
  if (uMode > 2.5) H = mix(uH.x, uH.y, r4 * r4 * r4) * fade * alive;
  else {
    H = mix(uH.x, uH.y, r4 * r4) * fade * alive * (0.55 + 0.45 * g) * (0.45 + 1.0 * clumpN);
    if (uMode < 0.5) H *= mix(0.7, 1.4, tallP) * (1.0 + uTus * (2.0 * tk.x - 0.3));
    H *= 1.0 - 0.7 * press;
    if (uAbs > 0.5) H = min(H, uH.y * 1.7);   // no metre-long blades whipping across the lens
  }
  float wsc = mix(uW.x, uW.y, r6) * (0.4 + 0.6 * fade);
  float xs = uAbs > 0.5 ? wsc : wsc * H;
  float yaw = r5 * 6.28318;
  vec2 dir = vec2(cos(yaw), sin(yaw));
  // local model -> rotated
  vec3 lp = position;
  vec3 ln = normal;
  vec2 rn = vec2(dir.x * ln.z + dir.y * ln.x, dir.y * ln.z - dir.x * ln.x);
  float v;
  if (uMode > 2.5) {
    vec3 q = lp * H; q.y *= 0.5 + 0.45 * r6;
    vec2 rxz = vec2(dir.x * q.z + dir.y * q.x, dir.y * q.z - dir.x * q.x);
    gPos = vec3(root.x + rxz.x, q.y + H * (0.10 - 0.25 * r7), root.y + rxz.y);
    objectNormal = normalize(vec3(rn.x, ln.y * 1.5, rn.y));
    v = clamp(lp.y + 0.5, 0.0, 1.0);
  } else {
    vec2 lxz = lp.xz * xs;
    vec2 rxz = vec2(dir.x * lxz.y + dir.y * lxz.x, dir.y * lxz.y - dir.x * lxz.x);
    v = clamp(lp.y, 0.0, 1.2);
    // wind (pure function of time) + lean
    float wph = uTime * 1.25 + dot(root, vec2(0.23, 0.11));
    float gust = 0.5 + 0.5 * sin(uTime * 0.37 + root.x * 0.045 + root.y * 0.02);
    vec2 wind = vec2(0.85, 0.35) * (0.08 + 0.22 * gust) * (0.7 + 0.3 * sin(wph))
              + vec2(sin(wph * 2.3 + r1 * 6.0), cos(wph * 1.9 + r2 * 5.0)) * 0.035;
    vec2 bend = dir * uLean * (0.15 + 1.3 * r7 * r7) + wind * uWind + pdir * press * 1.6 + tk.yz * uTus * 0.55;
    float bl = dot(bend, bend);
    vec2 off = bend * v * v * H;
    float y = lp.y * H * (1.0 - 0.3 * min(bl, 2.0) * v);
    gPos = vec3(root.x + rxz.x + off.x, y, root.y + rxz.y + off.y);
    objectNormal = normalize(mix(normalize(vec3(rn.x, 0.0, rn.y) + 1e-5), vec3(0.0, 1.0, 0.0), uNUp));
  }
  if (H < 0.003) gPos = vec3(root.x, -50.0, root.y); // collapse dead blades (degenerate tris gave NaN normals)
  vWP = gPos; vV = v; vSeed = r8; vPart = part; vSide = side; vDim = vec2(uAbs > 0.5 ? xs : xs * (part > 3.5 ? 0.14 : 0.02), H);
  // colour: dark green -> olive, some blue-green, rare straw; dead / dry parts khaki and brown
  vec3 cA = vec3(0.026, 0.050, 0.012), cB = vec3(0.050, 0.055, 0.014), cC = vec3(0.020, 0.044, 0.020), cD = vec3(0.11, 0.088, 0.045);
  vec3 tintG = vec3(1.75, 1.32, 0.58);             // look-dev: olive green under the blue dusk light
  vec3 tintD = vec3(1.12, 1.04, 0.86);
  vec3 col; vec3 tint = tintD;
  if (part < 0.5) {
    col = mix(cA, cB, r7);
    col = mix(col, cC, smoothstep(0.6, 1.0, r2) * 0.8);
    float dry = step(r1, uDry + 0.25 * tk.x * uTus);
    vec3 cDry = vec3(0.098, 0.088, 0.060) / tintG * tintD;   // pale khaki straw (never orange)
    col = mix(col, cDry, dry * smoothstep(0.15, 0.9, v) * 0.9);
    col = mix(col, cDry, smoothstep(0.65, 1.0, v) * 0.3);
    tint = tintG;
  } else if (part < 1.5) col = mix(vec3(0.090, 0.082, 0.060), vec3(0.050, 0.045, 0.034), r4);
  else if (part < 2.5) col = vec3(0.035, 0.022, 0.012);
  else if (part < 3.5) col = mix(vec3(0.070, 0.062, 0.045), vec3(0.030, 0.026, 0.020), r4);
  else if (part < 4.5) {
    col = mix(vec3(0.020, 0.046, 0.016), vec3(0.036, 0.050, 0.014), r7);
    col = mix(col, vec3(0.060, 0.036, 0.020), step(0.78, r2) * 0.55);
    tint = tintG;
  } else if (part < 5.5) col = mix(vec3(0.070, 0.038, 0.024), vec3(0.042, 0.026, 0.018), r4);
  else {
    col = mix(vec3(0.045, 0.045, 0.043), vec3(0.10, 0.096, 0.088), r7);
    col = mix(col, vec3(0.026, 0.021, 0.016), step(0.6, r2));
    tint = vec3(1.0);
  }
  float shade = mix(uAO, 1.0, smoothstep(0.0, 0.5, v)) * (0.75 + 0.5 * r6) * mix(0.85, 1.0, press);
  vGCol = col * shade * tint;
  vGDry = vec3(0.098, 0.088, 0.060) * tintD * shade;
}`).replace(`#include <begin_vertex>`,`vec3 transformed = gPos;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGCol; varying vec3 vGDry; varying float vV; varying vec3 vWP; varying float vSeed; varying float vPart; varying float vSide; varying vec2 vDim;
${t}
${p}
float hashF(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
`).replace(`#include <color_fragment>`,`#include <color_fragment>
#ifdef USE_MAP
  diffuseColor.rgb = mix(vGCol, vGDry, sampledDiffuseColor.g) * (0.35 + 0.9 * sampledDiffuseColor.r);
  diffuseColor.a = clamp((sampledDiffuseColor.a - 0.45) / max(fwidth(sampledDiffuseColor.a), 1e-4) + 0.5, 0.0, 1.0);
  if (diffuseColor.a < 0.02) discard;
#else
  diffuseColor.rgb = vGCol;
  // feathered seed heads: ragged edges
  if ((vPart > 0.5 && vPart < 1.5) || (vPart > 4.5 && vPart < 5.5)){
    if (hashF(vec2(floor(vV * 90.0) + vSeed * 31.0, floor(vSide * 2.0 + 2.0))) < abs(vSide) * 1.1 - 0.15) discard;
  }
#endif
  diffuseColor.rgb *= skyOcc(vWP);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = vPart > 5.5 ? 0.36 : mix(0.9, 0.5, vV);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
if (vPart < 5.5) { // two-sided blades: flip only the horizontal part so back faces still face the sky
  vec3 nw = normalize((vec4(normalize(vNormal), 0.0) * viewMatrix).xyz);
  if (!gl_FrontFacing) nw.xz = -nw.xz;
  normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz);
}`).replace(`#include <opaque_fragment>`,`
float vPx = length(vec2(dFdx(vV), dFdy(vV)));
if (vPart < 5.5) {
  vec3 V = normalize(cameraPosition - vWP);
  vec3 Nw = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
  float dist = length(cameraPosition - vWP);
  // translucency / sky rim: blades lit through from the dusk sky
  float rim = pow(1.0 - abs(dot(Nw, V)), 2.0);
  vec3 skyL = skyColor(normalize(vec3(-V.x, 0.25, -V.z)));
  outgoingLight += vGCol * mix(skyL, vec3(dot(skyL, vec3(0.33))), 0.88) * (1.6 * vV * vV + 1.0 * rim * vV + 0.5) * 2.0;
  vec3 R = reflect(-V, Nw);
  outgoingLight += facadeGlow(vWP, R, 0.03) * 0.25 * rim * vV;
  float nearF = smoothstep(11.0, 3.0, dist) * smoothstep(0.55, 1.1, dist);
  if (nearF > 0.0 && (vPart < 0.5 || vPart > 3.5)) {
    vec3 skyR = skyColor(normalize(vec3(R.x, abs(R.y) + 0.15, R.z)));
    vec3 cold = mix(skyR, vec3(dot(skyR, vec3(0.4))), 0.45);
    // wet film on the blade edges
    float edge = smoothstep(0.5, 1.0, abs(vSide)) * smoothstep(0.05, 0.4, vV);
    outgoingLight += (cold * 0.55 + facadeGlow(vWP, R, 0.02) * 1.2) * edge * nearF;
    // dew beads: tiny lens-like drops sitting along the blade, each catches the bright sky and the warm windows
    float wid = max(vDim.x * pow(max(1.0 - vV, 0.02), 0.6), 0.004);
    float nb = max(vDim.y / 0.016, 1.0);
    float cell = floor(vV * nb);
    float hb = hashF(vec2(cell + vSeed * 91.7, vSeed * 13.1 + cell * 0.37));
    float cv = (fract(vV * nb) - 0.5) * 0.016;
    float cs = (vSide - (hashF(vec2(cell * 1.7, vSeed * 57.0)) - 0.5) * 1.3) * wid * 0.5;
    float px = max(vPx * vDim.y, 1e-5);
    float rad = 0.0020 + 0.0022 * fract(hb * 17.0);
    float re = max(rad, px * 0.8);
    float bead = smoothstep(re, re * 0.45, length(vec2(cv, cs))) * step(0.66, hb) * (rad / re) * smoothstep(0.12, 0.3, vV);
    if (bead > 0.0) {
      vec2 bo = vec2(cs, cv) / re;
      vec3 Nb = normalize(Nw + vec3(bo.x * V.z, bo.y * 0.9, -bo.x * V.x) * 0.8);
      vec3 Rb = reflect(-V, Nb);
      vec3 glint = facadeGlow(vWP, Rb, 0.002) * 7.0 + cold * 4.5 + vec3(0.03, 0.04, 0.06);
      outgoingLight += glint * bead * nearF * (0.45 + 0.55 * fract(hb * 5.0));
    }
  }
}
#include <opaque_fragment>`)};let _=new r.Mesh(s,g);return _.frustumCulled=!1,_.receiveShadow=!0,_.castShadow=!1,_.name=`env-`+e,b!==`noveg`&&b!==`no`+e&&c.add(_),j.push(_),_.userData.ahead=a.ahead||0,_.userData.uCtr=h.uCtr,_.userData.inMirror=!!a.mirror,_}function P(e,t,n,i){let a=new r.BufferGeometry;return a.setAttribute(`position`,new r.Float32BufferAttribute(e,3)),a.setAttribute(`normal`,new r.Float32BufferAttribute(t,3)),a.setAttribute(`aPart`,new r.Float32BufferAttribute(n,1)),a.setIndex(i),a}function F(e,t,n,r,i,a,o,s,c,l,u,d=.6,f=0){let p=e.length/3,m=Math.cos(l),h=Math.sin(l);for(let r=0;r<=i;r++){let l=r/i,p=r===i?0:s*(typeof d==`function`?d(l):(1-l)**d),g=c*l*l*o,_=a[0]+m*g,v=a[2]+h*g,y=a[1]+f+l*o,b=-h,x=m;e.push(_-b*p*.5,y,v-x*p*.5,_+b*p*.5,y,v+x*p*.5),t.push(m,0,h,m,0,h),n.push(u-.3,u+.3)}for(let e=0;e<i;e++){let t=p+e*2;e===i-1?r.push(t,t+1,t+3):r.push(t,t+1,t+3,t,t+3,t+2)}}let I=e=>.22+.78*Math.sin(Math.PI*Math.min(1,.08+e*1)),L=e=>.25+.75*Math.sin(Math.PI*Math.min(1,.1+e*.9));function ue(e){let t=[],n=[],r=[],i=[];for(let i=0;i<e;i++){let a=i/e,o=(1-a)**.6;t.push(-.5*o,a,0,.5*o,a,0),n.push(0,0,1,0,0,1),r.push(-.3,.3)}t.push(0,1,0),n.push(0,0,1),r.push(0);for(let t=0;t<e-1;t++){let e=t*2;i.push(e,e+1,e+3,e,e+3,e+2)}let a=(e-1)*2;return i.push(a,a+1,e*2),P(t,n,r,i)}function de(){let e=[],t=[],n=[],i=[],a=[];for(let r=0;r<2;r++){let o=r*Math.PI/2,s=Math.cos(o),c=Math.sin(o),l=e.length/3;for(let[r,i]of[[0,0],[1,0],[1,1],[0,1]]){let o=(r-.5)*2;e.push(s*o,i,c*o),t.push(-c,0,s),n.push(0),a.push(r,i)}i.push(l,l+1,l+2,l,l+2,l+3)}let o=P(e,t,n,i);return o.setAttribute(`uv`,new r.Float32BufferAttribute(a,2)),o}function fe(){let e=1024;return n.TEX.canvasTexture(e,512,t=>{t.clearRect(0,0,e,512);let n=m(31337);for(let e=0;e<64;e++){let r=e>=52,i=14+n()*996,a=r?512*(.72+.26*n()):512*(.2+.5*n()*n()+.02),o=(n()-.5)*(r?.5:1.1)*a,s=r?1.6+n()*1.2:3+n()*5.5,c=Math.round(105+n()*150),l=Math.round(n()<.3?200:60+n()*120),u=t.createLinearGradient(0,512,0,512-a);if(u.addColorStop(0,`rgb(${Math.round(c*.75)},0,0)`),u.addColorStop(r?.3:.55,`rgb(${c},${r?l:0},0)`),u.addColorStop(1,`rgb(${c},${l},0)`),t.fillStyle=u,t.beginPath(),t.moveTo(i-s,512),t.quadraticCurveTo(i-s*.6+o*.3,512-a*.55,i+o,512-a),t.quadraticCurveTo(i+s*.6+o*.3,512-a*.55,i+s,512),t.closePath(),t.fill(),r){t.fillStyle=`rgb(${c},235,0)`;let e=o>=0?1:-1;for(let r=0;r<16;r++){let s=r/15,c=i+o+e*s*26+(n()-.5)*6,l=512-a+s*s*30-6+(n()-.5)*8;t.beginPath(),t.ellipse(c,l,2.2+n()*2.5,4+n()*5,e*.6,0,6.3),t.fill()}}}},{repeat:!1,srgb:!1})}function pe(){let e=[],t=[],n=[],r=[],i=m(5);return F(e,t,n,r,4,[0,0,0],.84,.008,.22,0,0,.25),F(e,t,n,r,3,[.17479999999999998,.8,0],.2,.05,1.6,.25,1,L),F(e,t,n,r,3,[0,0,0],.62,.022,.95,2.2+i(),0,.7),F(e,t,n,r,3,[0,0,0],.5,.02,1.3,4.3+i(),0,.7),F(e,t,n,r,2,[.03,.34,0],.36,.016,1.5,.9,0,.8),P(e,t,n,r)}function me(){let e=[],t=[],n=[],r=[];return F(e,t,n,r,3,[0,0,0],1,.022,.12,0,3,.3),F(e,t,n,r,1,[.1,.78,0],.22,.07,.6,.4,1,.2),F(e,t,n,r,2,[0,0,0],.4,.07,.9,2.5,0,.7),P(e,t,n,r)}function he(){let e=[],t=[],n=[],r=[],i=m(9);for(let a=0;a<2;a++){let o=(i()-.5)*.1,s=(i()-.5)*.1,c=.7+i()*.3,l=i()*6.28,u=.06+i()*.12;F(e,t,n,r,4,[o,0,s],c,.008,u,l,0,.2),a<1&&F(e,t,n,r,2,[o+Math.cos(l)*u*c*.55,c*.74,s+Math.sin(l)*u*c*.55],.13,.024,0,l+1.57,2,e=>.9-.3*e),F(e,t,n,r,3,[o,0,s],c*.85,.02,.55+i()*.4,l+2+i(),0,.8)}return P(e,t,n,r)}function ge(){let e=[],t=[],n=[],r=[],i=m(21);for(let a=0;a<5;a++){let o=a*1.2566+i()*.5;F(e,t,n,r,3,[Math.cos(o)*.02,0,Math.sin(o)*.02],.26+i()*.16,.13+i()*.05,1.3+i()*.9,o,4,I)}return F(e,t,n,r,3,[0,0,0],.7,.014,.08,.3,3,.2),F(e,t,n,r,3,[.03,.55,0],.45,.07,.15,.3,5,L),F(e,t,n,r,3,[.03,.55,0],.42,.07,.1,1.87,5,L),F(e,t,n,r,2,[.02,.4,0],.3,.035,1.2,3.4,5,L),P(e,t,n,r)}function _e(){let e=[],t=[],n=[],r=[],i=m(33);F(e,t,n,r,3,[0,0,0],.86,.014,.06,0,3,.3);let a=[.045,.85,0];for(let o=0;o<7;o++){let s=o*.8976+i()*.3,c=.1+i()*.05,l=.09+i()*.05;F(e,t,n,r,1,a,l,.006,c/l,s,3,.2),F(e,t,n,r,1,[a[0]+Math.cos(s)*c,a[1]+l-.012,a[2]+Math.sin(s)*c],.035,.05,0,s+1.57,1,.5)}let o=2.4,s=.2,c=.26;F(e,t,n,r,2,[0,.46,0],c,.008,s/c,o,3,.2);let l=[Math.cos(o)*s,.72,Math.sin(o)*s];for(let i=0;i<4;i++){let a=i*1.57+.4,o=.06,s=.06;F(e,t,n,r,1,l,s,.005,o/s,a,3,.2),F(e,t,n,r,1,[l[0]+Math.cos(a)*o,l[1]+s-.01,l[2]+Math.sin(a)*o],.028,.04,0,a+1.57,1,.5)}return F(e,t,n,r,2,[0,0,0],.22,.07,1.6,4.4,3,I),F(e,t,n,r,2,[0,0,0],.18,.06,1.9,1.1,3,I),P(e,t,n,r)}function ve(){let e=new r.IcosahedronGeometry(.5,0),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.28*Math.sin(n*9.1+r*5.3+1)*Math.cos(i*7.7-r*3.9);t.setXYZ(e,n*a*1.15,r*a*.8,i*a)}return e.deleteAttribute(`uv`),e.computeVertexNormals(),e.setAttribute(`aPart`,new r.Float32BufferAttribute(new Float32Array(t.count).fill(6),1)),e}N(`grassNear`,ue(4),36e3,{seed:1,S:13,ahead:4.2,near:.65,fade0:5.2,fade1:8,h0:.11,h1:.52,w0:.011,w1:.03,lean:.55,wind:1,abs:1,tus:1}),N(`grassMid`,de(),3e4,{seed:2,S:72,ahead:28,fade0:40,fade1:52,near:3,h0:.28,h1:.8,w0:.24,w1:.4,lean:.25,wind:.6,nup:.85,ao:.75,map:fe(),abs:1,tus:.4}),N(`grassTall`,pe(),5200,{seed:3,S:44,ahead:16,fade0:22,fade1:30,near:1.7,h0:.6,h1:2.1,w0:.8,w1:1.25,lean:.3,wind:1.6,dens:1,dry:.5,tallDens:1}),N(`weeds`,ge(),1300,{seed:6,S:46,ahead:17,fade0:22,fade1:30,near:1.5,h0:.45,h1:1.15,w0:.8,w1:1.3,lean:.12,wind:.6,mode:2,patch:9,dry:.15,ao:.6}),N(`umbels`,_e(),1500,{seed:7,S:84,ahead:34,fade0:48,fade1:64,near:1.8,h0:1.1,h1:3,w0:.8,w1:1.2,lean:.12,wind:.8,mode:2,patch:23,nup:.5,mirror:!0}),N(`stalksFar`,me(),5e3,{seed:5,S:120,ahead:52,fade0:75,fade1:100,near:14,h0:.7,h1:1.8,w0:.9,w1:1.3,lean:.15,wind:1.2,dens:.8,dry:.6,nup:.6}),N(`reeds`,he(),2600,{seed:4,S:50,ahead:18,near:1.4,fade0:19,fade1:25,h0:.9,h1:1.9,w0:.8,w1:1.2,lean:.1,wind:1,mode:1,dry:.3,mirror:!0}),N(`stones`,ve(),1600,{seed:8,S:30,ahead:10,near:.6,fade0:13,fade1:17,h0:.03,h1:.26,w0:1,w1:1,lean:0,wind:0,mode:3,nup:0,ao:.55});let R=0,z=0;{let t=m(4242),n=[],i=(e,t)=>{let n=e.getAttribute(`position`).count,i=new Float32Array(n*3);for(let e=0;e<n;e++)i[e*3]=t[0],i[e*3+1]=t[1],i[e*3+2]=t[2];if(e.setAttribute(`color`,new r.BufferAttribute(i,3)),e.index){let t=e.toNonIndexed();return e.dispose(),t}return e},a=(e,t,n,i)=>{let a=[],o=[],s=e.length;for(let r=0;r<s;r++){let o=e[Math.max(0,r-1)],c=e[Math.min(s-1,r+1)],l=c[0]-o[0],u=c[1]-o[1],d=c[2]-o[2],f=Math.hypot(l,u,d)||1;l/=f,u/=f,d/=f;let p=+(Math.abs(u)>.9),m=Math.abs(u)>.9?0:1,h=u*0-d*m,g=d*p-l*0,_=l*m-u*p,v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v;let y=u*_-d*g,b=d*h-l*_,x=l*g-u*h,S=t+(n-t)*(s>1?r/(s-1):0);for(let t=0;t<i;t++){let n=t/i*6.2832,o=Math.cos(n)*S,s=Math.sin(n)*S;a.push(e[r][0]+h*o+y*s,e[r][1]+g*o+b*s,e[r][2]+_*o+x*s)}}for(let e=0;e<s-1;e++)for(let t=0;t<i;t++){let n=e*i+t,r=e*i+(t+1)%i,a=n+i,s=r+i;o.push(n,r,s,n,s,a)}let c=new r.BufferGeometry;return c.setAttribute(`position`,new r.Float32BufferAttribute(a,3)),c.setIndex(o),c.computeVertexNormals(),c},o=(e,n,i=.85)=>{let a=new r.IcosahedronGeometry(e,n),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++){let n=o.getX(e),r=o.getY(e),a=o.getZ(e),s=1+.25*Math.sin(n*2.1+r*1.3)*Math.cos(a*1.7-r*.9)+(t()-.5)*.15;o.setXYZ(e,n*s,r*s*i,a*s)}return a.computeVertexNormals(),a},s=(e,t,r,i,a=0)=>{e.rotateY(a),e.translate(t,r,i),n.push(e)},l=(e,n)=>{let a=t()<.35,c=a?14+t()*9:8+t()*9,l=.6+t()*.4,u=new r.CylinderGeometry(.1,.3,c*.75,5,1,!0);s(i(u,[.018*l,.018*l,.017*l]),e,c*.375,n);let d=3+Math.floor(t()*3);for(let r=0;r<d;r++){let u=r/(d-1),f=c*(a?.1+.05*(1-Math.abs(u-.4)):.14+t()*.1)*(1-.35*u),p=a?.08:.3;s(i(o(f,1,a?2.2:1.25),[.014*l,.02*l,.017*l]),e+(t()-.5)*c*p,c*(.42+.48*u),n+(t()-.5)*c*p,t()*6)}},u=(e,n)=>{let r=1.2+t()*2.5,a=.6+t()*.4;s(i(o(r,1),[.016*a,.024*a,.02*a]),e,r*.4,n,t()*6)},d=()=>{let e=(t()<.72?-1:1)<0?-(70+t()**1.3*260):235+t()*170;return[-450+t()*1150,e]};for(let e=0;e<26;e++){let[e,n]=d();if(l(e,n),t()<.45)for(let r=0;r<2+t()*3;r++)l(e+(t()-.5)*30,n+(t()-.5)*18)}for(let e=0;e<80;e++){let[e,t]=d();u(e,t)}let f=[];for(let e=-450;e<=720;e+=55){let n=e+(t()-.5)*6,a=-150+(t()-.5)*3,o=10.5+t()*1;f.push([n,a,o]),s(i(new r.CylinderGeometry(.13,.2,o,5,1,!0),[.018,.016,.014]),n,o/2,a),s(i(new r.BoxGeometry(.15,.15,2.4),[.018,.016,.014]),n,o-.6,a)}for(let e=0;e+1<f.length;e++){let[t,a,o]=f[e],[s,c,l]=f[e+1];for(let e of[-1,0,1]){let u=[];for(let n=0;n<=10;n++){let r=n/10,i=5.6*r*(1-r),d=t+(s-t)*r,f=a+(c-a)*r+e,p=o-.6+(l-o)*r-i+.1;u.push(d,p+.03,f,d,p-.03,f)}let d=[];for(let e=0;e<10;e++){let t=e*2;d.push(t,t+1,t+3,t,t+3,t+2)}let f=new r.BufferGeometry;f.setAttribute(`position`,new r.Float32BufferAttribute(u,3)),f.setIndex(d),f.computeVertexNormals(),n.push(i(f,[.01,.01,.01]))}}let p=(e,o,s,c,l,u,d)=>{let f=Math.hypot(s-e,c-o),p=Math.floor(f/l),m=null;for(let l=0;l<=p;l++){let f=l/p;if(t()<u){m=null;continue}let h=e+(s-e)*f+(t()-.5)*.3,g=o+(c-o)*f+(t()-.5)*.3,_=1.15+t()*.35,v=(t()-.5)*.45,y=(t()-.5)*.45,b=[h+v*_,_,g+y*_];if(n.push(i(a([[h,-.1,g],b],.055,.045,5),[d[0]*(.7+.5*t()),d[1]*(.7+.5*t()),d[2]*(.7+.5*t())])),m&&t()>.12)for(let e of[.92,.55]){let a=[m[0]+(m[3]-m[0])*e,m[4]*e,m[2]+(m[5]-m[2])*e],o=[h+v*_*e,_*e,g+y*_*e],s=.08+t()*.3,c=[];for(let e=0;e<=4;e++){let t=e/4,n=a[1]+(o[1]-a[1])*t-s*4*t*(1-t),r=a[0]+(o[0]-a[0])*t,i=a[2]+(o[2]-a[2])*t;c.push(r,Math.max(n,.03)+.012,i,r,Math.max(n,.03)-.012,i)}let l=[];for(let e=0;e<4;e++){let t=e*2;l.push(t,t+1,t+3,t,t+3,t+2)}let u=new r.BufferGeometry;u.setAttribute(`position`,new r.Float32BufferAttribute(c,3)),u.setIndex(l),u.computeVertexNormals(),n.push(i(u,[.012,.011,.01]))}m=[h,0,g,b[0],_,b[2]]}};p(-260,-64,520,-58,3.3,.07,[.03,.027,.022]),p(-240,82,480,76,3.3,.1,[.03,.027,.022]),p(119.5,45.5,123.3,38.5,2.6,0,[.04,.034,.027]),p(-30,47,-21.5,38,2.8,.15,[.04,.034,.027]);let h=(e,o,s)=>{let c=16+Math.floor(t()*10),l=.8+t()*.5;for(let u=0;u<c;u++){let c=t()*6.283,u=.08+t()*t()*.5,d=s*(.5+.5*t()),f=e+Math.cos(c)*.22*s*t(),p=o+Math.sin(c)*.22*s*t(),m=Math.cos(c),h=Math.sin(c),g=[f+m*u*d*.3,d*.5,p+h*u*d*.3],_=[f+m*u*d,d,p+h*u*d],v=[.04*l,.036*l,.031*l];n.push(i(a([[f,-.05,p],g,_],.01+.006*s,.003,3),v));for(let e=0;e<2;e++){let e=.25+.6*t(),o=c+(t()-.5)*2.6,u=d*(.2+.25*t()),f=[g[0]+(_[0]-g[0])*e,g[1]+(_[1]-g[1])*e,g[2]+(_[2]-g[2])*e],p=[f[0]+Math.cos(o)*u*.6,f[1]+u*.8,f[2]+Math.sin(o)*u*.6];n.push(i(a([f,p],.006+.002*s,.002,3),v));let m=.025+.02*t(),h=.1+.08*t(),y=t()*6.283,b=new r.BufferGeometry;b.setAttribute(`position`,new r.Float32BufferAttribute([p[0]-Math.cos(y)*m,p[1],p[2]-Math.sin(y)*m,p[0]+Math.cos(y)*m,p[1],p[2]+Math.sin(y)*m,p[0]+Math.sin(y)*h*.5,p[1]-h,p[2]-Math.cos(y)*h*.5],3)),b.computeVertexNormals(),n.push(i(b,[.034*l,.046*l,.022*l]))}}},g=e=>Math.abs(e)>31&&Math.abs(Math.abs(e)-35)>4.5;for(let e=0;e<46;e++){let e=-130+t()*480,n=(t()<.5?-1:1)*(31+t()*85),r=.9+t()*t()*2.6;!g(n)||Math.hypot(e-150,n-50)<9||Math.hypot(e-134,n-40)<12||Math.hypot(e-86,n-34)<6||(h(e,n,r),t()<.4&&h(e+(t()-.5)*4,n+(t()-.5)*4,r*.6))}h(113,43.5,2),h(100.5,31.5,1.3),h(-12,41,2.6),h(-14.5,42.5,1.5),h(60,52,1.8),h(-33,44.5,2.2),h(96,44,2.6),h(138,33.5,1.4);let _=e(n.map(e=>(e.getAttribute(`normal`)||e.computeVertexNormals(),e.deleteAttribute(`uv`),e)),!1);n.forEach(e=>e.dispose());let v=new r.MeshStandardMaterial({vertexColors:!0,roughness:1,metalness:0,side:r.DoubleSide}),y=new r.Mesh(_,v);y.name=`env-far`,y.frustumCulled=!1,c.add(y),R=_.getAttribute(`position`).count/3;{let n=[],o=(e,t,r,a,o,s=0,c=0,l=0)=>{e.rotateZ(l),e.rotateX(c),e.rotateY(s),e.translate(r,a,o),n.push(i(e,t))},s=[.05,.041,.031],l=[.115,.115,.11],u=[.085,.04,.02],d=[.013,.013,.014],f=(e,n,i,a=2.4,c=0,l=.03)=>o(new r.BoxGeometry(a,.045,.17,3,1,1),[s[0]*(.7+.6*t()),s[1]*(.7+.6*t()),s[2]*(.7+.6*t())],e,l,n,i,.05*(t()-.5),c),p=(e,s,c,d,f,p,m,h=2)=>{let g=new r.BoxGeometry(c,d,f,3,2,3),_=g.getAttribute(`position`);for(let e=0;e<_.count;e++){let t=_.getX(e),n=_.getY(e),r=_.getZ(e),i=1-.3*Math.abs(Math.sin(t*5.1+r*3.3+n*4.7+c*9));_.setXYZ(e,t*i,n*(.85+.3*Math.abs(Math.sin(t*3+r*2.1))),r*i)}g.computeVertexNormals(),o(g,[l[0]*(.75+.4*t()),l[1]*(.75+.4*t()),l[2]*(.75+.4*t())],e,d*.28,s,p,m,m*.6);for(let r=0;r<h;r++){let r=p+(t()-.5)*1.2,o=e+Math.cos(r)*c*.45,l=s-Math.sin(r)*c*.45,f=.4+t()*.6;n.push(i(a([[o,d*.35,l],[o+Math.cos(r)*f*.5,d*.5+f*.35,l-Math.sin(r)*f*.5],[o+Math.cos(r+.6)*f,d*.4+f*.3,l-Math.sin(r+.6)*f]],.012,.012,3),u))}},m=(e,t,n,i,a=.05)=>o(new r.TorusGeometry(.4,.155,7,16),d,e,.155-a,t,i,Math.PI/2+n,0),h=(e,t,s,c)=>{let l=[e+Math.sin(c)*2.1,2.1*Math.cos(c),t];n.push(i(a([[e,-.2,t],[e+Math.sin(c)*.8,.95,t],l],.03,.028,5),[.07,.065,.06])),o(new r.BoxGeometry(.62,.62,.012),[.2,.19,.17],l[0],l[1]-.25,l[2]+.04,s,.12,c*.8+.5),o(new r.BoxGeometry(.5,.16,.014),[.035,.05,.085],l[0]-.05,l[1]-.72,l[2]+.045,s,.1,c*.8-.15)};m(125.1,39.4,.18,.4,.07),f(130.6,41.2,.9,2.6,.04),f(131.3,40.6,.35,1.7,-.05,.05),f(127.4,31.6,2.3,2.2),p(134.9,30.6,1.3,.55,.8,.5,.22,3),p(136.4,31.5,.5,.3,.4,1.9,.3,1),h(134.8,50.6,.5,.33),p(141.5,39.5,.7,.35,.5,1.1,.25,1),p(80.9,32.4,.9,.42,.6,.8,.28,2),f(84.2,30.6,1.9,2,.06),m(78.2,34.6,.5,1.2,.02),((e,t,n,i=.62,a=1.3)=>{o(new r.CylinderGeometry(i,i,a,14,1,!0),l,e,i*.72,t,n,0,Math.PI/2),o(new r.CylinderGeometry(i*.76,i*.76,a,14,1,!0),[.03,.03,.03],e,i*.72,t,n,0,Math.PI/2);for(let s of[-1,1]){let c=new r.RingGeometry(i*.76,i,14);c.rotateY(Math.PI/2),c.translate(s*a/2,0,0),o(c,[l[0]*.8,l[1]*.8,l[2]*.8],e,i*.72,t,n)}})(-24.6,39.6,.7),p(-27.5,41.5,1.1,.5,.7,2.2,.2,2),f(-40.5,51.2,.4,2.8,.03),m(-58.5,49.5,.1,2),p(-62,46.5,.8,.4,.55,.3,.3,2),f(71.5,41.5,1.2,2.2),m(61.5,43.5,.3,.7,.06),p(64,45.5,.9,.4,.6,1.4,.25,2),p(-36.5,33.5,.8,.4,.6,.6,.3,2),f(-44,34.5,2.6,2.4);for(let e=0;e<26;e++){let e=-120+t()*460,n=(t()<.5?-1:1)*(30.5+t()*26),r=t();Math.hypot(e-150,n-50)<6||Math.hypot(e-136,n-43.8)<5||Math.hypot(e-86,n-34)<3||Math.hypot(e-75.8,n-44)<5||n>44&&e>-62&&e<-14||n<-29&&e>20&&e<40||(r<.4?p(e,n,.5+t()*.9,.25+t()*.3,.4+t()*.5,t()*6.3,.15+t()*.25,t()<.5?2:0):r<.75?f(e,n,t()*6.3,1.4+t()*1.6,(t()-.5)*.1):r<.9?m(e,n,t()*.5,t()*6.3,t()*.08):h(e,n,t()*6.3,.15+t()*.4))}let g=e(n.map(e=>(e.getAttribute(`normal`)||e.computeVertexNormals(),e.deleteAttribute(`uv`),e)),!1);n.forEach(e=>e.dispose());let _=new r.MeshStandardMaterial({vertexColors:!0,roughness:.6,metalness:0,side:r.DoubleSide,envMapIntensity:.45});_.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;
float pH(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float pN(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(pH(i), pH(i + vec3(1, 0, 0)), f.x), mix(pH(i + vec3(0, 1, 0)), pH(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(pH(i + vec3(0, 0, 1)), pH(i + vec3(1, 0, 1)), f.x), mix(pH(i + vec3(0, 1, 1)), pH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float gPropN = 0.5;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ // grime mottling, lichen and a mud skirt where the thing sits in the soil
  gPropN = pN(vWP * 6.0) * 0.6 + pN(vWP * 21.0) * 0.4;
  diffuseColor.rgb *= 0.5 + 1.0 * gPropN;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.030, 0.036, 0.016), smoothstep(0.66, 0.84, pN(vWP * 2.3 + 7.0)) * 0.22);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.032, 0.025, 0.017), smoothstep(0.30, 0.02, vWP.y + (gPropN - 0.5) * 0.25) * 0.85);
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.38, 0.85, gPropN);`)};let v=new r.Mesh(g,_);v.name=`env-props`,v.receiveShadow=!0,v.frustumCulled=!1,c.add(v),z=g.getAttribute(`position`).count/3}}let B=new r.PerspectiveCamera,V=new r.Vector3(0,1,0),H=new r.Vector3,U=new r.Vector3,W=new r.Matrix4,ye=new r.Vector3,be=new r.Vector3,xe=new r.Vector3,G=new r.Vector4,K=new r.Plane,q=new r.Vector4,Se=new r.Color,J=null,Y=!1;A.onBeforeRender=(e,t,n)=>{if(k.uMirrorOn.value=0,!Y||n.isOrthographicCamera||b===`nomirror`||(U.setFromMatrixPosition(n.matrixWorld),U.y<=.02))return;H.set(U.x,0,U.z),be.subVectors(H,U).reflect(V).negate().add(H),W.extractRotation(n.matrixWorld),ye.set(0,0,-1).applyMatrix4(W).add(U),xe.subVectors(H,ye).reflect(V).negate().add(H),B.position.copy(be),B.up.set(0,1,0).applyMatrix4(W).reflect(V),B.lookAt(xe),B.far=n.far,B.updateMatrixWorld();let r=B.projectionMatrix.copy(n.projectionMatrix).elements,i=Math.asin(Math.max(-1,Math.min(1,-n.matrixWorld.elements[9]))),a=1/n.projectionMatrix.elements[5],o=Math.min(4,Math.max(1,Math.tan(Math.min(i+.82,1.45))/a)),s=Math.min(1,Math.max(-.7,-Math.tan(i)/a+.3)),c=2/(s+o),l=(o-s)/(s+o);r[5]*=c,r[9]=c*r[9]-l;let u=k.uMirrorMat.value;u.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),u.multiply(B.projectionMatrix).multiply(B.matrixWorldInverse),K.setFromNormalAndCoplanarPoint(V,H).applyMatrix4(B.matrixWorldInverse),q.set(K.normal.x,K.normal.y,K.normal.z,K.constant);let d=B.projectionMatrix,f=d.elements;G.x=(Math.sign(q.x)+f[8])/f[0],G.y=(Math.sign(q.y)+f[9])/f[5],G.z=-1,G.w=(1+f[10])/f[14],q.multiplyScalar(2/q.dot(G)),f[2]=q.x,f[6]=q.y,f[10]=q.z+1-.003,f[14]=q.w,B.projectionMatrixInverse.copy(d).invert(),J||(J=[],t.traverse(e=>{e.userData&&e.userData.noReflect&&J.push(e)}));let p=[A,...j.filter(e=>!e.userData.inMirror),...J].filter(e=>e.visible);p.forEach(e=>{e.visible=!1});let m=e.getRenderTarget(),h=e.shadowMap.autoUpdate;e.getClearColor(Se);let g=e.getClearAlpha();e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),e.setRenderTarget(O),e.state.buffers.depth.setMask(!0),e.clear(),e.render(t,B),e.setRenderTarget(m),e.setClearColor(Se,g),e.shadowMap.autoUpdate=h,p.forEach(e=>{e.visible=!0}),k.uMirrorOn.value=1},b===`stats`&&console.warn(`[env] tris: veg ${Math.round(M)} far ${Math.round(R)} props ${Math.round(z)} total ${Math.round(M+R+z+2)}; build ${(performance.now()-x).toFixed(0)} ms`);let X={},Z=new r.Frustum,Ce=new r.Matrix4,Q=new r.Sphere,we=[],$=[],Te=_*g.T;return{update(e,t){let n=t.camera;S.value=e,ee.value.copy(n.position),C.value.set(t.pose.x,t.pose.y,t.pose.z),w.value=n.position.z>=t.pose.z?1:-1;let r=-n.matrixWorld.elements[8],i=-n.matrixWorld.elements[10],c=Math.hypot(r,i)||1;for(let e of j)e.userData.uCtr.value.set(n.position.x+r/c*e.userData.ahead,n.position.z+i/c*e.userData.ahead);A.position.set(Math.round(n.position.x/100)*100,0,Math.round(n.position.z/100)*100);let u=0;$.length=0;for(let t=0;t<v;t++){l.footState(t,e,X),re[t].set(X.plantX,X.z,X.plantAge,X.z>0?1:-1);for(let e=0;e<s;e++){let t=X.plantX-e*Te,n=X.plantAge+e*g.T;E[u++].set(t,X.z,n,X.z>0?1:-1),$.push(u-1)}}let f=n.position.x,p=n.position.z;$.sort((e,t)=>Math.hypot(E[e].x-f,E[e].y-p)-Math.hypot(E[t].x-f,E[t].y-p));for(let e=0;e<o;e++)D[e].copy(E[$[e]]);Ce.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Z.setFromProjectionMatrix(Ce),Y=!1,d(f,p,170,we);for(let e of we)if(Q.center.set(e.x,0,e.z),Q.radius=e.r,Math.hypot(e.x-f,e.z-p)-e.r<170&&Z.intersectsSphere(Q)){Y=!0;break}if(!Y)for(let e=0;e<a;e++){let t=E[e];if(Q.center.set(t.x,0,t.y),Q.radius=5,Math.hypot(t.x-f,t.y-p)<60&&Z.intersectsSphere(Q)){Y=!0;break}}}}}function h(e){return e.CFG.RIDE_H}export{m as create,d as puddlesNear};