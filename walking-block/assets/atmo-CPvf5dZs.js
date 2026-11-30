async function e(e){let{THREE:t,scene:n,walker:r,gait:i,LOOK:a,CFG:o,rng:s}=e,{GAIT:c,NLEGS:l,SPEED:u,LEGS:d}=i,f=c.T,p=(1-c.duty)*f,m=.28,h=(e,t=2)=>Number(e).toFixed(t),g={value:0},_={value:new t.Vector3},v={value:new t.Vector2},y={value:new t.Vector2},b={value:Array.from({length:l},()=>new t.Vector4(0,0,99,0))},x={value:Array.from({length:l},()=>new t.Vector4)},S={value:Array.from({length:l*2},()=>new t.Vector4(0,0,0,99))},C={value:Array(l).fill(99)},w={value:Array.from({length:l*8},()=>new t.Vector3)},T={value:u},E={value:o.RIDE_H},D={value:(()=>{let e=s(4242),n=new Uint8Array(65536);for(let t=0;t<4;t++){let r=new Float32Array(16384),i=.5;for(let t=0;t<5;t++){let n=4<<t,a=new Float32Array(n*n);for(let t=0;t<n*n;t++)a[t]=e();for(let e=0;e<128;e++)for(let t=0;t<128;t++){let o=t/128*n,s=e/128*n,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(c+1)%n,p=(l+1)%n,m=a[l*n+c],h=a[l*n+f],g=a[p*n+c],_=a[p*n+f];r[e*128+t]+=i*(m+(h-m)*u+(g-m)*d+(m-h-g+_)*u*d)}i*=.5}let a=1e9,o=-1e9;for(let e=0;e<16384;e++)a=Math.min(a,r[e]),o=Math.max(o,r[e]);for(let e=0;e<16384;e++)n[e*4+t]=Math.round(255*(r[e]-a)/(o-a))}let r=new t.DataTexture(n,128,128,t.RGBAFormat);return r.wrapS=r.wrapT=t.RepeatWrapping,r.minFilter=t.LinearMipmapLinearFilter,r.magFilter=t.LinearFilter,r.generateMipmaps=!0,r.needsUpdate=!0,r})()},O=(e=1,n=1)=>{let r=new t.PlaneGeometry(1,1,e,n);return r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r};function k(e,n,r){let i=new t.InstancedBufferGeometry;i.index=e.index,i.setAttribute(`position`,e.getAttribute(`position`));for(let e in n)i.setAttribute(e,new t.InstancedBufferAttribute(n[e],n[e].length/r));return i.instanceCount=r,i}let A=(e,t,r,i=n)=>(e.frustumCulled=!1,e.name=`atmo-`+t,e.renderOrder=r,e.userData.noReflect=!0,e.castShadow=!1,e.receiveShadow=!1,i.add(e),e),j=a.mistColor.clone().lerp(a.fogColor,.25);{let e=s(1101),n=new Float32Array(336);for(let t=0;t<84;t++)n[t*4]=e()*250,n[t*4+1]=e()*170,n[t*4+2]=e(),n[t*4+3]=e();let r=new t.ShaderMaterial({uniforms:{uTime:g,uCam:_,uCtr:v,uPlant:b,uFootNow:x,tN:D,uCol:{value:j}},transparent:!0,depthWrite:!1,vertexShader:`
uniform float uTime; uniform vec3 uCam; uniform vec2 uCtr;
uniform vec4 uPlant[${l}]; uniform vec4 uFootNow[${l}];
attribute vec4 aOff;
varying vec2 vUv; varying float vA; varying float vY; varying vec2 vR; varying float vWarm;
void main(){
  vec2 HALF = vec2(${h(125,1)}, ${h(85,1)});
  vec2 drift = vec2(-0.32, 0.2) * uTime * (0.7 + 0.6 * aOff.z);
  vec2 rel = mod(aOff.xy + drift - uCtr + HALF, HALF * 2.0) - HALF;
  vec2 xz = uCtr + rel;
  vec2 er = abs(rel) / HALF;
  float edge = (1.0 - smoothstep(0.72, 0.98, er.x)) * (1.0 - smoothstep(0.72, 0.98, er.y));
  // footfalls shove the fog outward and tear a hole; a lifting foot drags it along
  vec2 push = vec2(0.0); float thin = 0.0;
  for (int i = 0; i < ${l}; i++) {
    vec4 pl = uPlant[i];
    vec2 v = xz - pl.xy; float d = length(v) + 1e-3;
    float win = (1.0 - exp(-pl.z * 3.0)) * exp(-pl.z * 0.42) * smoothstep(${h(f)}, ${h(f*.6)}, pl.z);
    push += v / d * 7.0 * exp(-d * d / 200.0) * win;
    thin += exp(-d * d / 60.0) * win;
    vec4 f = uFootNow[i];
    vec2 fv = xz - f.xz;
    push += vec2(3.0, 0.0) * exp(-dot(fv, fv) / 110.0) * sin(3.14159 * f.w);
  }
  xz += push;
  float w = 24.0 + 30.0 * aOff.w, h = 3.2 + 3.6 * aOff.z;
  vec3 c = vec3(xz.x, h * 0.40, xz.y);
  vec3 toCam = uCam - c; float dist = length(toCam);
  vA = edge * smoothstep(9.0, 36.0, dist) * (0.55 + 0.45 * fract(aOff.w * 7.3)) * (1.0 - 0.7 * min(thin, 1.0));
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
  vec3 p = c + right * position.x * w + vec3(0.0, position.y * h, 0.0);
  // warm spill from the belly lamps
  vec3 q = vec3(max(abs(p.x - uCtr.x) - 40.0, 0.0), p.y - 11.0, p.z);
  vWarm = 1.0 / (1.0 + dot(q, q) / 130.0);
  vUv = position.xy + 0.5; vY = p.y; vR = aOff.zw;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  if (vA < 1e-3) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`
uniform sampler2D tN; uniform vec3 uCol; uniform float uTime;
varying vec2 vUv; varying float vA; varying float vY; varying vec2 vR; varying float vWarm;
void main(){
  vec2 q = (vUv - 0.5) * 2.0;
  float env = smoothstep(1.0, 0.15, abs(q.x)) * smoothstep(1.0, -0.4, q.y) * smoothstep(-1.0, -0.6, q.y);
  vec2 np = vUv * vec2(1.3, 0.38) + vR * 9.0 + vec2(uTime * 0.007, uTime * 0.002);
  float n = texture2D(tN, np).r * 0.62 + texture2D(tN, np * 2.7 + 0.31).g * 0.38;
  float a = env * smoothstep(0.30, 0.74, n) * vA * smoothstep(-0.15, 0.9, vY);
  vec3 col = uCol * (1.06 + 0.2 * n) + vec3(0.42, 0.19, 0.06) * 0.16 * vWarm;
  gl_FragColor = vec4(col, a * 0.34);
}`});A(new t.Mesh(k(O(),{aOff:n},84),r),`fogBanks`,1)}{let e=[],n=s(2202);for(let[t,r,i]of[[-36,-6,3.8],[-22,-6.9,0],[-7.5,-6.2,-3.8],[7.5,-6.2,3.8],[22,-6.9,0],[36,-6,-3.8]])e.push([t,r+.5,i,0,9.5+2*n(),4.2+1.2*n(),.075,n()]);for(let t of[1,-1])for(let r=0;r<5;r++)e.push([-35+r*17.5+(n()-.5)*5,9.5+(n()-.5)*3,t*10.2,t>0?1:2,15,11.5,.05+.02*n(),n()]);for(let t of[1,-1])e.push([t*46,10,0,t>0?3:4,9.5,11,.05,n()]);let i=e.length,a=new Float32Array(i*4),o=new Float32Array(i*4);e.forEach((e,t)=>{a.set(e.slice(0,4),t*4),o.set(e.slice(4,8),t*4)});let c=new t.ShaderMaterial({uniforms:{uTime:g,uCam:_,tN:D},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,side:t.DoubleSide,vertexShader:`
uniform vec3 uCam;
attribute vec4 aP; attribute vec4 aQ;
varying vec2 vUv; varying float vI; varying float vK; varying float vR;
void main(){
  vec3 o = (modelMatrix * vec4(aP.xyz, 1.0)).xyz;
  vec3 p; float I = aQ.z;
  if (aP.w < 0.5) {
    float tt = 0.5 - position.y;                       // 0 at the lamp, 1 at the far end
    vec3 c = o - vec3(0.0, tt * aQ.x, 0.0);
    vec3 toCam = uCam - c;
    vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
    p = c + side * position.x * 2.0 * mix(0.35, aQ.y, tt);
    vec3 mid = o - vec3(0.0, aQ.x * 0.5, 0.0);
    vec3 vd = normalize(uCam - mid);
    I *= smoothstep(0.96, 0.7, abs(vd.y)) * smoothstep(5.0, 14.0, length(uCam - mid));
  } else {
    vec3 ax = aP.w < 2.5 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 0.0, 1.0);
    p = o + ax * position.x * 2.0 * aQ.x + vec3(0.0, position.y * 2.0 * aQ.y, 0.0);
    vec3 nrm = aP.w < 1.5 ? vec3(0.0, 0.0, 1.0) : aP.w < 2.5 ? vec3(0.0, 0.0, -1.0) : aP.w < 3.5 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 0.0, 0.0) - vec3(1.0, 0.0, 0.0);
    vec3 toCam = uCam - o; float dist = length(toCam);
    I *= smoothstep(16.0, 95.0, dist) * smoothstep(0.02, 0.35, dot(toCam / dist, nrm));
  }
  vUv = position.xy + 0.5; vI = I; vK = aP.w; vR = aQ.w;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  if (I < 1e-4) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`
uniform sampler2D tN; uniform float uTime;
varying vec2 vUv; varying float vI; varying float vK; varying float vR;
void main(){
  vec2 q = (vUv - 0.5) * 2.0; float a;
  if (vK < 0.5) {
    float tt = 1.0 - vUv.y;
    float core = pow(max(1.0 - q.x * q.x, 0.0), 1.6);
    float n = texture2D(tN, vec2(q.x * 0.16 + vR * 3.0, tt * 0.22 - uTime * 0.012)).r;
    tt = clamp(tt, 0.0, 1.0);
    a = core * smoothstep(0.0, 0.05, tt) * pow(1.0 - tt, 1.4) / (1.0 + 2.5 * tt) * (0.45 + 1.1 * n);
  } else {
    float n = texture2D(tN, vUv * 0.55 + vR * 5.0 + vec2(uTime * 0.004, 0.0)).b;
    float g = exp(-dot(q, q) * 2.6) - 0.0743;
    a = max(g, 0.0) * (0.55 + 0.9 * n);
  }
  gl_FragColor = vec4(vec3(1.0, 0.47, 0.16) * a * vI, 1.0);
}`});A(new t.Mesh(k(O(2,8),{aP:a,aQ:o},i),c),`glow`,4,r)}{let e=[],n=s(3303),r=(t,r,i,a,o)=>{for(let s=0;s<o;s++)e.push([t,r,i,a,n(),(s+n())/o,n(),n()])};for(let[e,t,n]of[[-39,20.4,1.5],[-21,23.5,-2],[-3,17.5,2.2],[5.5,17.3,-2.5],[20,20.4,-1],[38,23.5,1.2]])r(e,t,n,0,14);for(let[e,t,n]of[[-30,-4.9,5.5],[-4,-5.1,-5],[14,-4.9,6],[33,-5.1,-4.5],[-45.2,-2.6,3]])r(e,t,n,1,8);for(let e=0;e<l;e++)r(e*2,0,0,2,6),r(e*2+1,0,0,2,4),r(e,0,0,3,8);let i=new t.Color(.15,.18,.235),a=new t.Color(.105,.138,.2),o=e=>new t.ShaderMaterial({defines:e?{HASHED:1}:{},transparent:!e,depthWrite:e,uniforms:{uTime:g,uCam:_,uJit:y,uJoint:S,uLift:C,uFoot:w,uSpeed:T,uRide:E,tN:D,uSteam:{value:i},uSmoke:{value:a}},vertexShader:`
uniform float uTime, uSpeed, uRide; uniform vec3 uCam; uniform vec3 uSteam, uSmoke;
uniform vec4 uJoint[${l*2}]; uniform float uLift[${l}]; uniform vec3 uFoot[${l*8}];
attribute vec4 aEm; attribute vec4 aRnd;
varying vec2 vUv; varying float vA; varying vec3 vCol; varying vec2 vR;
void main(){
  float kind = aEm.w, age, size, alpha; vec3 p; vec3 col = uSteam;
  if (kind < 0.5) {
    float life = 11.0;
    age = fract(uTime / life + aRnd.y) * life;
    float te = uTime - age;
    p = vec3(uSpeed * te + aEm.x, uRide + aEm.y, aEm.z);
    p += vec3(-0.45, 0.0, 0.3) * age;
    p.y += 1.5 * (1.0 - exp(-0.24 * age)) / 0.24;
    p += vec3(sin(age * 0.6 + aRnd.x * 6.28), 0.3 * sin(age * 0.9 + aRnd.z * 6.28), cos(age * 0.5 + aRnd.w * 6.28)) * 0.22 * age;
    size = 0.75 + 0.42 * age;
    alpha = smoothstep(0.0, 0.5, age) * (1.0 - smoothstep(life * 0.45, life, age)) * 0.85 / (1.0 + 0.14 * age);
    col = mix(uSmoke, uSteam, 0.35 + 0.4 * aRnd.z);
  } else if (kind < 1.5) {
    float life = 4.2;
    age = fract(uTime / life + aRnd.y) * life;
    float te = uTime - age;
    p = vec3(uSpeed * te + aEm.x, uRide + aEm.y, aEm.z);
    p += vec3(-0.5 + (aRnd.x - 0.5), 0.0, (aRnd.w - 0.5) * 1.2) * age;
    p.y += -1.5 * (1.0 - exp(-1.3 * age)) + 0.22 * age * age;
    size = 0.5 + 0.6 * age;
    alpha = smoothstep(0.0, 0.3, age) * (1.0 - smoothstep(life * 0.4, life, age)) * 0.5;
    col = uSteam + vec3(0.22, 0.10, 0.03) * exp(-age * 0.8);
  } else if (kind < 2.5) {
    // hydraulic steam vented at knee (even) / hip (odd) right after the foot slams down
    int j = int(aEm.x);
    float hip = mod(aEm.x, 2.0);
    float td = aRnd.y * 0.55;
    age = uJoint[j].w - 0.08 - td;
    vec3 o = uJoint[j].xyz + vec3(uSpeed * (0.45 + 0.5 * hip) * td, 0.0, 0.0);
    float sgn = sign(o.z);
    vec3 dir = normalize(vec3(aRnd.x - 0.6, -0.15 + 0.7 * aRnd.z, sgn * (0.5 + aRnd.w)));
    p = o + dir * (0.9 + 3.6 * (1.0 - exp(-2.2 * max(age, 0.0))) / 2.2 * (0.6 + aRnd.w)) + vec3(-0.3, 0.55, 0.0) * max(age, 0.0);
    size = 0.45 + 1.0 * max(age, 0.0);
    alpha = step(0.0, age) * smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(0.5, 2.6, age)) * 0.36;
    col = uSteam * 1.08;
  } else {
    // ground mist dragged along behind a lifting foot
    int leg = int(aEm.x);
    float td = (0.1 + 0.9 * aRnd.y) * ${h(p)};
    float f = clamp(td / ${h(m)}, 0.0, ${h(6.9990000000000006,3)});
    int k = int(floor(f));
    vec3 a0 = uFoot[leg * 8 + k], b0 = uFoot[leg * 8 + k + 1];
    vec3 fv = (b0 - a0) / ${h(m)};
    vec3 fp = mix(a0, b0, fract(f));
    age = uLift[leg] - td;
    float e = (1.0 - exp(-1.3 * max(age, 0.0))) / 1.3;
    p = vec3(fp.x - 2.5 + (aRnd.x - 0.5) * 5.0, 0.5 + 1.3 * aRnd.z, fp.z + (aRnd.w - 0.5) * 6.5);
    p += vec3(fv.x * 0.42 * e, 0.35 * max(age, 0.0) + min(fp.y, 3.0) * 0.35 * e, (aRnd.w - 0.5) * 1.5 * e);
    size = 1.5 + 0.9 * max(age, 0.0);
    alpha = step(0.0, age) * smoothstep(0.0, 0.35, age) * (1.0 - smoothstep(1.0, 3.4, age)) * 0.22;
    col = uSteam * 0.92;
  }
  float dist = length(uCam - p);
  alpha *= smoothstep(3.0, 8.0, dist);
  if (kind > 0.5) alpha *= 1.0 - 0.6 * smoothstep(0.08, 0.3, (uCam.y - p.y) / dist);   // puffs must not read as discs from above
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float ang = aRnd.x * 6.28318 + age * (aRnd.z - 0.5) * 0.5;
  vec2 cr = vec2(cos(ang), sin(ang));
  mv.xy += (vec2(cr.x * position.x - cr.y * position.y, cr.y * position.x + cr.x * position.y)) * size * 2.0;
  vUv = position.xy + 0.5; vA = alpha; vCol = col; vR = aRnd.zw;
  gl_Position = projectionMatrix * mv;
  if (alpha < 1e-3) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`
uniform sampler2D tN; uniform vec2 uJit;
varying vec2 vUv; varying float vA; varying vec3 vCol; varying vec2 vR;
float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec2 q = (vUv - 0.5) * 2.0;
  float r = length(q);
  vec4 nz = texture2D(tN, vUv * 0.42 + vR * 7.0);
  float a = smoothstep(1.0, 0.25, r + (nz.r - 0.5) * 0.7) * smoothstep(0.18, 0.62, nz.g * 0.6 + nz.r * 0.4) * vA;
  vec3 col = vCol * (0.84 + 0.22 * q.y + 0.25 * nz.b);
#ifdef HASHED
  if (a <= h12(gl_FragCoord.xy + uJit)) discard;
  gl_FragColor = vec4(col, 1.0);
#else
  gl_FragColor = vec4(col, a * smoothstep(0.3, 0.75, nz.b * 0.5 + nz.g * 0.5));
#endif
}`}),c=(e,n,r,i)=>{let a=e.length,s=new Float32Array(a*4),c=new Float32Array(a*4);e.forEach((e,t)=>{s.set(e.slice(0,4),t*4),c.set(e.slice(4,8),t*4)}),A(new t.Mesh(k(O(),{aEm:s,aRnd:c},a),o(n)),r,i)};c(e.filter(e=>e[3]===0),!0,`smoke`,0),c(e.filter(e=>e[3]!==0),!1,`steam`,2)}{let e=[],n=s(4404);for(let t=0;t<900;t++){let t=n()<.6?1:-1;e.push([n()*92-46,n()*31,t*(8.7+4.6*n()*n()),0,n(),n(),n(),n()])}for(let t=0;t<170;t++){let t=n()<.5?1:-1;e.push([n()*86-43,-4.45,t*(8.1+.5*n()),1,n(),n(),n(),n()])}for(let[t,r,i]of[[-36,-6,3.8],[-22,-6.9,0],[-7.5,-6.2,-3.8],[7.5,-6.2,3.8],[22,-6.9,0],[36,-6,-3.8]])for(let a=0;a<6;a++)e.push([t,r,i,2,n(),n(),n(),n()]);let i=e.length,a=new Float32Array(i*4),o=new Float32Array(i*4);e.forEach((e,t)=>{a.set(e.slice(0,4),t*4),o.set(e.slice(4,8),t*4)});let c=new t.ShaderMaterial({uniforms:{uTime:g,uCam:_,uSpeed:T,uRide:E,tN:D},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:`
uniform float uTime, uSpeed, uRide; uniform vec3 uCam; uniform sampler2D tN;
attribute vec4 aP; attribute vec4 aR;
varying vec2 vUv; varying vec3 vC;
void main(){
  vec3 lp = aP.xyz, dir = vec3(0.0, -1.0, 0.0); float len, wid, I; vec3 col;
  if (aP.w < 0.5) {
    float vy = 7.0 + 2.5 * aR.x;
    lp.y = mod(aP.y - vy * uTime, 31.0) - 6.5;
    lp.x = mod(aP.x - (uSpeed + 0.5) * uTime + 46.0, 92.0) - 46.0;
    dir = normalize(vec3(-(uSpeed + 0.5), -vy, 0.0));
    len = 0.34; wid = 0.007;
    // pools of window light along the facade, belly-lamp light below it
    float lit = smoothstep(0.42, 0.8, texture2D(tN, vec2(lp.x * 0.021, lp.y * 0.034) + 0.37).a);
    float fac = lp.y > 0.5 ? lit * smoothstep(24.0, 19.0, lp.y) : 0.55 * smoothstep(-7.0, -2.0, lp.y);
    I = fac * exp(-(abs(lp.z) - 8.6) * 0.45) * 0.55 * smoothstep(0.0, 1.5, lp.y + 6.5);
    col = vec3(1.0, 0.52, 0.2);
  } else if (aP.w < 1.5) {
    float per = 1.3 + 2.8 * aR.x;
    float tau = fract(uTime / per + aR.y) * per;
    lp.y = aP.y - 4.9 * tau * tau;
    float v = 9.8 * tau;
    len = 0.05 + v * 0.022; wid = 0.012;
    I = step(-uRide + 0.2, lp.y) * (0.5 + 0.5 * aR.z) * 0.5;
    col = vec3(0.30, 0.36, 0.48) + vec3(0.5, 0.24, 0.08) * 0.7 * exp(-tau * 2.5);
  } else {
    // moths circling the lamps
    float w = 1.3 + 1.6 * aR.x, R = 0.5 + 1.1 * aR.y;
    lp += vec3(sin(uTime * w + aR.z * 6.28) * R, -0.5 + 0.55 * sin(uTime * w * 1.37 + aR.w * 6.28) * R, cos(uTime * w * 0.83 + aR.y * 6.28) * R);
    lp += vec3(sin(uTime * 17.0 + aR.w * 40.0), sin(uTime * 23.0 + aR.x * 40.0), sin(uTime * 19.0 + aR.z * 40.0)) * 0.07;
    len = 0.05; wid = 0.05;
    I = 0.8 * (0.45 + 0.55 * sin(uTime * 47.0 + aR.y * 60.0));
    col = vec3(1.0, 0.6, 0.28);
  }
  vec3 wp = (modelMatrix * vec4(lp, 1.0)).xyz;
  vec3 toCam = uCam - wp; float dist = length(toCam);
  float pxw = dist * 0.0011;                    // ~1 px at film framing: keep streaks from aliasing away
  float w2 = max(wid, pxw);
  I *= wid / w2 * smoothstep(2.5, 5.0, dist) * (1.0 - smoothstep(60.0, 110.0, dist));
  vec3 side = normalize(cross(dir, toCam));
  vec3 pp = wp + dir * position.y * max(len, pxw) + side * position.x * w2;
  vUv = position.xy + 0.5; vC = col * I;
  gl_Position = projectionMatrix * viewMatrix * vec4(pp, 1.0);
  if (I < 1e-3 || wp.y < 0.0) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`
varying vec2 vUv; varying vec3 vC;
void main(){
  float a = (1.0 - abs(vUv.x - 0.5) * 2.0) * sin(vUv.y * 3.14159);
  gl_FragColor = vec4(vC * a, 1.0);
}`});A(new t.Mesh(k(O(),{aP:a,aR:o},i),c),`streaks`,5,r)}{let e=[0,0,.35,0,0,-.3,-1,0,0,0,0,.35,0,0,-.3,1,0,0],n=l*7,r=s(5505),i=new t.InstancedBufferGeometry;i.setAttribute(`position`,new t.Float32BufferAttribute(e,3));let a=new Float32Array(n*4),o=new Float32Array(n);for(let e=0;e<n;e++){o[e]=Math.floor(e/7);for(let t=0;t<4;t++)a[e*4+t]=r()}i.setAttribute(`aB`,new t.InstancedBufferAttribute(a,4)),i.setAttribute(`aL`,new t.InstancedBufferAttribute(o,1)),i.instanceCount=n;let c=new t.ShaderMaterial({uniforms:{uTime:g,uCam:_,uPlant:b},side:t.DoubleSide,vertexShader:`
uniform float uTime; uniform vec3 uCam; uniform vec4 uPlant[${l}];
attribute vec4 aB; attribute float aL;
void main(){
  vec4 pl = uPlant[int(aL)];
  float sgn = sign(pl.y);
  float a = pl.z - 0.12 - 0.7 * aB.x;                      // staggered take-off
  float on = step(pl.w, 0.4) * step(0.0, a);
  float h1 = fract(pl.w * 37.0), h2 = fract(pl.w * 91.0);
  vec3 s0 = vec3(pl.x + 5.0 + (h1 - 0.5) * 14.0 + (aB.y - 0.5) * 7.0, 0.35, pl.y + sgn * (10.0 + 7.0 * h2 + 5.0 * aB.z));
  vec3 dh = normalize(vec3(-0.9 + 1.4 * h2 + (aB.w - 0.5) * 0.5, 0.0, sgn * (0.8 + 0.4 * aB.y)));
  float aa = max(a, 0.0);
  float run = (8.0 + 3.0 * aB.w) * (aa - (1.0 - exp(-1.6 * aa)) / 1.6);
  vec3 c = s0 + dh * run + vec3(0.0, 4.5 * (1.0 - exp(-0.9 * aa)) + (0.9 + 0.8 * aB.z) * aa + 0.4 * sin(aa * 2.3 + aB.x * 9.0), 0.0);
  c += vec3(-dh.z, 0.0, dh.x) * sin(aa * 1.1 + aB.y * 6.28) * 1.5;
  vec3 rt = normalize(cross(dh, vec3(0.0, 1.0, 0.0)));
  float flap = sin(uTime * (17.0 + 6.0 * aB.w) + aB.w * 40.0);
  float sc = on * smoothstep(0.0, 0.3, a) * (1.0 - smoothstep(4.6, 5.6, a)) * smoothstep(7.0, 16.0, length(uCam - c));
  vec3 lp = position * 0.34 * sc;
  lp.y += abs(position.x) * flap * 0.3 * sc;
  vec3 wp = c + rt * lp.x + vec3(0.0, lp.y, 0.0) + dh * lp.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (sc < 1e-3) gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
}`,fragmentShader:`void main(){ gl_FragColor = vec4(0.014, 0.016, 0.022, 1.0); }`});A(new t.Mesh(i,c),`flock`,0)}let M={},N={},P={},F=[0,0,0],I=[0,0,0],L=[0,0,0],R=[0,1,0],z=e=>e-Math.floor(e);return{update(e,t){g.value=e,_.value.setFromMatrixPosition(t.camera.matrixWorld),v.value.set(u*e,0),y.value.set(z(e*61.7)*113,z(e*37.3)*71);for(let t=0;t<l;t++){let n=d[t];i.footState(t,e,M);let r=Math.floor(e/f+n.phase);b.value[t].set(M.plantX,M.z,M.plantAge,z(Math.sin(r*12.9898+t*78.233)*43758.5453)),x.value[t].set(M.x,M.y,M.z,M.swing);let a=e-M.plantAge+1e-4;i.bodyPose(a,P),i.footState(t,a,N),F[0]=P.x+n.hip[0],F[1]=P.y+n.hip[1],F[2]=P.z+n.hip[2],I[0]=N.x,I[1]=N.y,I[2]=N.z,i.solveKnee(F,I,R,o.THIGH,o.SHIN,L),S.value[t*2].set(L[0],L[1]-.6,L[2],M.plantAge),S.value[t*2+1].set(F[0],F[1]-.4,F[2]+n.side*1.6,M.plantAge);let s=M.swing>0?M.liftAge:M.plantAge+p;C.value[t]=s;let c=e-s;for(let e=0;e<8;e++)i.footState(t,c+e*m+1e-4,N),w.value[t*8+e].set(N.x,Math.max(0,N.y-o.ANKLE_H),N.z)}}}}export{e as create};