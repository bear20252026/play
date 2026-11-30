(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1014,d=1015,f=1016,p=1020,m=1023,h=1026,g=1027,_=2300,v=2301,y=2302,b=2400,x=2401,S=2402,C=3e3,w=3001,T=3200,E=3201,D=`srgb`,O=`srgb-linear`,k=`display-p3`,A=`display-p3-linear`,j=`linear`,M=`srgb`,N=`rec709`,P=7680,F=35044,I=1035,L=2e3,ee=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},te=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ne=1234567,re=Math.PI/180,ie=180/Math.PI;function ae(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(te[e&255]+te[e>>8&255]+te[e>>16&255]+te[e>>24&255]+`-`+te[t&255]+te[t>>8&255]+`-`+te[t>>16&15|64]+te[t>>24&255]+`-`+te[n&63|128]+te[n>>8&255]+`-`+te[n>>16&255]+te[n>>24&255]+te[r&255]+te[r>>8&255]+te[r>>16&255]+te[r>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function se(e,t){return(e%t+t)%t}function ce(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function le(e,t,n){return e===t?0:(n-e)/(t-e)}function ue(e,t,n){return(1-n)*e+n*t}function de(e,t,n,r){return ue(e,t,1-Math.exp(-n*r))}function fe(e,t=1){return t-Math.abs(se(e,t*2)-t)}function pe(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function R(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function me(e,t){return e+Math.floor(Math.random()*(t-e+1))}function he(e,t){return e+Math.random()*(t-e)}function ge(e){return e*(.5-Math.random())}function z(e){e!==void 0&&(ne=e);let t=ne+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _e(e){return e*re}function ve(e){return e*ie}function ye(e){return!(e&e-1)&&e!==0}function be(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function xe(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Se(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ce(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function we(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var B={DEG2RAD:re,RAD2DEG:ie,generateUUID:ae,clamp:oe,euclideanModulo:se,mapLinear:ce,inverseLerp:le,lerp:ue,damp:de,pingpong:fe,smoothstep:pe,smootherstep:R,randInt:me,randFloat:he,randFloatSpread:ge,seededRandom:z,degToRad:_e,radToDeg:ve,isPowerOfTwo:ye,ceilPowerOfTwo:be,floorPowerOfTwo:xe,setQuaternionFromProperEuler:Se,normalize:we,denormalize:Ce},V=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},H=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Te.makeScale(e,t)),this}rotate(e){return this.premultiply(Te.makeRotation(-e)),this}translate(e,t){return this.premultiply(Te.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Te=new H;function Ee(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function De(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Oe(){let e=De(`canvas`);return e.style.display=`block`,e}var ke={};function Ae(e){e in ke||(ke[e]=!0,console.warn(e))}var je=new H().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Me=new H().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ne={[O]:{transfer:j,primaries:N,toReference:e=>e,fromReference:e=>e},[D]:{transfer:M,primaries:N,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[A]:{transfer:j,primaries:`p3`,toReference:e=>e.applyMatrix3(Me),fromReference:e=>e.applyMatrix3(je)},[k]:{transfer:M,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Me),fromReference:e=>e.applyMatrix3(je).convertLinearToSRGB()}},Pe=new Set([O,A]),Fe={enabled:!0,_workingColorSpace:O,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Pe.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=Ne[t].toReference,i=Ne[n].fromReference;return i(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Ne[e].primaries},getTransfer:function(e){return e===``?j:Ne[e].transfer}};function Ie(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Le(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Re,ze=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Re===void 0&&(Re=De(`canvas`)),Re.width=e.width,Re.height=e.height;let n=Re.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Re}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=De(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ie(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ie(t[e]/255)*255):t[e]=Ie(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Be=0,Ve=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Be++}),this.uuid=ae(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(He(r[t].image)):e.push(He(r[t]))}else e=He(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function He(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ze.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Ue=0,We=class r extends ee{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=m,f=l,p=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=ae(),this.name=``,this.source=new Ve(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h==`string`?this.colorSpace=h:(Ae(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=h===3001?D:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ae(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?w:C}set encoding(e){Ae(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?D:``}};We.DEFAULT_IMAGE=null,We.DEFAULT_MAPPING=300,We.DEFAULT_ANISOTROPY=1;var Ge=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ke=class extends ee{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Ae(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?D:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new We(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ve(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},qe=class extends Ke{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Je=class extends We{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ye=class extends We{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xe=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qe.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qe.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ze.copy(this).projectOnVector(e),this.sub(Ze)}reflect(e){return this.sub(Ze.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ze=new U,Qe=new Xe,$e=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tt):tt.fromBufferAttribute(r,t),tt.applyMatrix4(e.matrixWorld),this.expandByPoint(tt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nt.copy(e.boundingBox)),nt.applyMatrix4(e.matrixWorld),this.union(nt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,tt),tt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lt),ut.subVectors(this.max,lt),rt.subVectors(e.a,lt),it.subVectors(e.b,lt),at.subVectors(e.c,lt),ot.subVectors(it,rt),st.subVectors(at,it),ct.subVectors(rt,at);let t=[0,-ot.z,ot.y,0,-st.z,st.y,0,-ct.z,ct.y,ot.z,0,-ot.x,st.z,0,-st.x,ct.z,0,-ct.x,-ot.y,ot.x,0,-st.y,st.x,0,-ct.y,ct.x,0];return!pt(t,rt,it,at,ut)||(t=[1,0,0,0,1,0,0,0,1],!pt(t,rt,it,at,ut))?!1:(dt.crossVectors(ot,st),t=[dt.x,dt.y,dt.z],pt(t,rt,it,at,ut))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(et[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),et[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),et[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),et[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),et[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),et[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),et[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),et[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(et)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},et=[new U,new U,new U,new U,new U,new U,new U,new U],tt=new U,nt=new $e,rt=new U,it=new U,at=new U,ot=new U,st=new U,ct=new U,lt=new U,ut=new U,dt=new U,ft=new U;function pt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ft.fromArray(e,a);let o=i.x*Math.abs(ft.x)+i.y*Math.abs(ft.y)+i.z*Math.abs(ft.z),s=t.dot(ft),c=n.dot(ft),l=r.dot(ft);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mt=new $e,ht=new U,gt=new U,_t=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ht.subVectors(e,this.center);let t=ht.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ht,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ht.copy(e.center).add(gt)),this.expandByPoint(ht.copy(e.center).sub(gt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vt=new U,yt=new U,bt=new U,xt=new U,St=new U,Ct=new U,wt=new U,Tt=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vt.copy(this.origin).addScaledVector(this.direction,t),vt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yt.copy(e).add(t).multiplyScalar(.5),bt.copy(t).sub(e).normalize(),xt.copy(this.origin).sub(yt);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bt),o=xt.dot(this.direction),s=-xt.dot(bt),c=xt.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yt).addScaledVector(bt,d),f}intersectSphere(e,t){vt.subVectors(e.center,this.origin);let n=vt.dot(this.direction),r=vt.dot(vt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vt)!==null}intersectTriangle(e,t,n,r,i){St.subVectors(t,e),Ct.subVectors(n,e),wt.crossVectors(St,Ct);let a=this.direction.dot(wt),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xt.subVectors(this.origin,e);let s=o*this.direction.dot(Ct.crossVectors(xt,Ct));if(s<0)return null;let c=o*this.direction.dot(St.cross(xt));if(c<0||s+c>a)return null;let l=-o*xt.dot(wt);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Dt.setFromMatrixColumn(e,0).length(),i=1/Dt.setFromMatrixColumn(e,1).length(),a=1/Dt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kt,e,At)}lookAt(e,t,n){let r=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),jt.crossVectors(n,Nt),jt.lengthSq()===0&&(Math.abs(n.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),jt.crossVectors(n,Nt)),jt.normalize(),Mt.crossVectors(Nt,jt),r[0]=jt.x,r[4]=Mt.x,r[8]=Nt.x,r[1]=jt.y,r[5]=Mt.y,r[9]=Nt.y,r[2]=jt.z,r[6]=Mt.z,r[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Dt.set(r[0],r[1],r[2]).length(),a=Dt.set(r[4],r[5],r[6]).length(),o=Dt.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Ot.copy(this);let s=1/i,c=1/a,l=1/o;return Ot.elements[0]*=s,Ot.elements[1]*=s,Ot.elements[2]*=s,Ot.elements[4]*=c,Ot.elements[5]*=c,Ot.elements[6]*=c,Ot.elements[8]*=l,Ot.elements[9]*=l,Ot.elements[10]*=l,t.setFromRotationMatrix(Ot),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=L){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=L){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dt=new U,Ot=new Et,kt=new U(0,0,0),At=new U(1,1,1),jt=new U,Mt=new U,Nt=new U,Pt=new Et,Ft=new Xe,It=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-oe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(oe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ft.setFromEuler(this),this.setFromQuaternion(Ft,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};It.DEFAULT_ORDER=`XYZ`;var Lt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Rt=0,zt=new U,Bt=new Xe,Vt=new Et,Ht=new U,Ut=new U,Wt=new U,Gt=new Xe,Kt=new U(1,0,0),qt=new U(0,1,0),Jt=new U(0,0,1),Yt={type:`added`},Xt={type:`removed`},Zt=class e extends ee{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=ae(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new It,r=new Xe,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new H}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bt.setFromAxisAngle(e,t),this.quaternion.multiply(Bt),this}rotateOnWorldAxis(e,t){return Bt.setFromAxisAngle(e,t),this.quaternion.premultiply(Bt),this}rotateX(e){return this.rotateOnAxis(Kt,e)}rotateY(e){return this.rotateOnAxis(qt,e)}rotateZ(e){return this.rotateOnAxis(Jt,e)}translateOnAxis(e,t){return zt.copy(e).applyQuaternion(this.quaternion),this.position.add(zt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kt,e)}translateY(e){return this.translateOnAxis(qt,e)}translateZ(e){return this.translateOnAxis(Jt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ht.copy(e):Ht.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ut.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vt.lookAt(Ut,Ht,this.up):Vt.lookAt(Ht,Ut,this.up),this.quaternion.setFromRotationMatrix(Vt),r&&(Vt.extractRotation(r.matrixWorld),Bt.setFromRotationMatrix(Vt),this.quaternion.premultiply(Bt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Yt)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xt)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vt),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ut,e,Wt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ut,Gt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Zt.DEFAULT_UP=new U(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=new U,$t=new U,en=new U,tn=new U,nn=new U,rn=new U,an=new U,on=new U,sn=new U,cn=new U,ln=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qt.subVectors(e,t),r.cross(Qt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Qt.subVectors(r,t),$t.subVectors(n,t),en.subVectors(e,t);let a=Qt.dot(Qt),o=Qt.dot($t),s=Qt.dot(en),c=$t.dot($t),l=$t.dot(en),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tn)!==null&&tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tn.x),s.addScaledVector(a,tn.y),s.addScaledVector(o,tn.z),s)}static isFrontFacing(e,t,n,r){return Qt.subVectors(n,t),$t.subVectors(e,t),Qt.cross($t).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),$t.subVectors(this.a,this.b),Qt.cross($t).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nn.subVectors(r,n),rn.subVectors(i,n),on.subVectors(e,n);let s=nn.dot(on),c=rn.dot(on);if(s<=0&&c<=0)return t.copy(n);sn.subVectors(e,r);let l=nn.dot(sn),u=rn.dot(sn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(nn,a);cn.subVectors(e,i);let f=nn.dot(cn),p=rn.dot(cn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return an.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(an,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nn,a).addScaledVector(rn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},un={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},fn={h:0,s:0,l:0};function pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=D){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Fe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Fe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Fe.workingColorSpace){if(e=se(e,1),t=oe(t,0,1),n=oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pn(i,r,e+1/3),this.g=pn(i,r,e),this.b=pn(i,r,e-1/3)}return Fe.toWorkingColorSpace(this,r),this}setStyle(e,t=D){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=D){let n=un[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ie(e.r),this.g=Ie(e.g),this.b=Ie(e.b),this}copyLinearToSRGB(e){return this.r=Le(e.r),this.g=Le(e.g),this.b=Le(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=D){return Fe.fromWorkingColorSpace(mn.copy(this),e),Math.round(oe(mn.r*255,0,255))*65536+Math.round(oe(mn.g*255,0,255))*256+Math.round(oe(mn.b*255,0,255))}getHexString(e=D){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Fe.workingColorSpace){Fe.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,i=mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=D){Fe.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(fn);let n=ue(dn.h,fn.h,t),r=ue(dn.s,fn.s,t),i=ue(dn.l,fn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new W;W.NAMES=un;var hn=0,gn=class extends ee{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=ae(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=P,this.stencilZFail=P,this.stencilZPass=P,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_n=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vn=new U,yn=new V,bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=F,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=d,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Ae(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXY(t,yn.x,yn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ce(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=we(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ce(t,this.array)),t}setX(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ce(t,this.array)),t}setY(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ce(t,this.array)),t}setZ(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ce(t,this.array)),t}setW(e,t){return this.normalized&&(t=we(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=we(t,this.array),n=we(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=we(t,this.array),n=we(n,this.array),r=we(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=we(t,this.array),n=we(n,this.array),r=we(r,this.array),i=we(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},xn=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sn=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cn=0,wn=new Et,Tn=new Zt,En=new U,Dn=new $e,On=new $e,kn=new U,An=class e extends ee{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=ae(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ee(e)?Sn:xn)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Tn.lookAt(e),Tn.updateMatrix(),this.applyMatrix4(Tn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(En).negate(),this.translate(En.x,En.y,En.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new G(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dn.setFromBufferAttribute(n),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];On.setFromBufferAttribute(n),this.morphTargetsRelative?(kn.addVectors(Dn.min,On.min),Dn.expandByPoint(kn),kn.addVectors(Dn.max,On.max),Dn.expandByPoint(kn)):(Dn.expandByPoint(On.min),Dn.expandByPoint(On.max))}Dn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)kn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(kn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)kn.fromBufferAttribute(a,t),o&&(En.fromBufferAttribute(e,t),kn.add(En)),r=Math.max(r,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new bn(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new U,l[e]=new U;let u=new U,d=new U,f=new U,p=new V,m=new V,h=new V,g=new U,_=new U;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new U,x=new U,S=new U,C=new U;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bn(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},jn=new Et,Mn=new Tt,Nn=new _t,Pn=new U,Fn=new U,In=new U,Ln=new U,Rn=new U,zn=new U,Bn=new V,Vn=new V,Hn=new V,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U,K=class extends Zt{constructor(e=new An,t=new _n){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){zn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Rn.fromBufferAttribute(s,e),a?zn.addScaledVector(Rn,r):zn.addScaledVector(Rn.sub(t),r))}t.add(zn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nn.copy(n.boundingSphere),Nn.applyMatrix4(i),Mn.copy(e.ray).recast(e.near),Nn.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(Nn,Pn)===null||Mn.origin.distanceToSquared(Pn)>(e.far-e.near)**2)||(jn.copy(i).invert(),Mn.copy(e.ray).applyMatrix4(jn),(n.boundingBox===null||Mn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Mn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Yn(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Yn(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Yn(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Yn(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Jn(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;qn.copy(s),qn.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(qn);return l<n.near||l>n.far?null:{distance:l,point:qn.clone(),object:e}}function Yn(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Fn),e.getVertexPosition(c,In),e.getVertexPosition(l,Ln);let u=Jn(e,t,n,r,Fn,In,Ln,Kn);if(u){i&&(Bn.fromBufferAttribute(i,s),Vn.fromBufferAttribute(i,c),Hn.fromBufferAttribute(i,l),u.uv=ln.getInterpolation(Kn,Fn,In,Ln,Bn,Vn,Hn,new V)),a&&(Bn.fromBufferAttribute(a,s),Vn.fromBufferAttribute(a,c),Hn.fromBufferAttribute(a,l),u.uv1=ln.getInterpolation(Kn,Fn,In,Ln,Bn,Vn,Hn,new V),u.uv2=u.uv1),o&&(Un.fromBufferAttribute(o,s),Wn.fromBufferAttribute(o,c),Gn.fromBufferAttribute(o,l),u.normal=ln.getInterpolation(Kn,Fn,In,Ln,Un,Wn,Gn,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new U,materialIndex:0};ln.getNormal(Fn,In,Ln,e.normal),u.face=e}return u}var Xn=class e extends An{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zn(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Qn(e){let t={};for(let n=0;n<e.length;n++){let r=Zn(e[n]);for(let e in r)t[e]=r[e]}return t}function $n(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function er(e){return e.getRenderTarget()===null?e.outputColorSpace:Fe.workingColorSpace}var tr={clone:Zn,merge:Qn},nr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ir=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nr,this.fragmentShader=rr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zn(e.uniforms),this.uniformsGroups=$n(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends Zt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=L}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new U,sr=new V,cr=new V,lr=class extends ar{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ie*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(re*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ie*2*Math.atan(Math.tan(re*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,sr,cr),t.subVectors(cr,sr)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(re*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,dr=1,fr=class extends Zt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lr(ur,dr,e,t);r.layers=this.layers,this.add(r);let i=new lr(ur,dr,e,t);i.layers=this.layers,this.add(i);let a=new lr(ur,dr,e,t);a.layers=this.layers,this.add(a);let o=new lr(ur,dr,e,t);o.layers=this.layers,this.add(o);let s=new lr(ur,dr,e,t);s.layers=this.layers,this.add(s);let c=new lr(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pr=class extends We{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends qe{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Ae(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?D:``),this.texture=new pr(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?o:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Xn(5,5,5),i=new ir({name:`CubemapFromEquirect`,uniforms:Zn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new fr(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hr=new U,gr=new U,_r=new H,vr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hr.subVectors(n,t).cross(gr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_r.getNormalMatrix(e),r=this.coplanarPoint(hr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new _t,br=new U,xr=class{constructor(e=new vr,t=new vr,n=new vr,r=new vr,i=new vr,a=new vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=L){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){return yr.center.set(0,0,0),yr.radius=.7071067811865476,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(br.x=r.normal.x>0?e.max.x:e.min.x,br.y=r.normal.y>0?e.max.y:e.min.y,br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cr(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer();e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback();let c;if(i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}function o(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)}function s(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))}function c(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}return{get:o,remove:s,update:c}}var wr=class e extends An{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tr={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Er={basic:{uniforms:Qn([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Tr.meshbasic_vert,fragmentShader:Tr.meshbasic_frag},lambert:{uniforms:Qn([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:Tr.meshlambert_vert,fragmentShader:Tr.meshlambert_frag},phong:{uniforms:Qn([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30}}]),vertexShader:Tr.meshphong_vert,fragmentShader:Tr.meshphong_frag},standard:{uniforms:Qn([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tr.meshphysical_vert,fragmentShader:Tr.meshphysical_frag},toon:{uniforms:Qn([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:Tr.meshtoon_vert,fragmentShader:Tr.meshtoon_frag},matcap:{uniforms:Qn([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Tr.meshmatcap_vert,fragmentShader:Tr.meshmatcap_frag},points:{uniforms:Qn([q.points,q.fog]),vertexShader:Tr.points_vert,fragmentShader:Tr.points_frag},dashed:{uniforms:Qn([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tr.linedashed_vert,fragmentShader:Tr.linedashed_frag},depth:{uniforms:Qn([q.common,q.displacementmap]),vertexShader:Tr.depth_vert,fragmentShader:Tr.depth_frag},normal:{uniforms:Qn([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Tr.meshnormal_vert,fragmentShader:Tr.meshnormal_frag},sprite:{uniforms:Qn([q.sprite,q.fog]),vertexShader:Tr.sprite_vert,fragmentShader:Tr.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tr.background_vert,fragmentShader:Tr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Tr.backgroundCube_vert,fragmentShader:Tr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tr.cube_vert,fragmentShader:Tr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tr.equirect_vert,fragmentShader:Tr.equirect_frag},distanceRGBA:{uniforms:Qn([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tr.distanceRGBA_vert,fragmentShader:Tr.distanceRGBA_frag},shadow:{uniforms:Qn([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Tr.shadow_vert,fragmentShader:Tr.shadow_frag}};Er.physical={uniforms:Qn([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Tr.meshphysical_vert,fragmentShader:Tr.meshphysical_frag};var Dr={r:0,b:0,g:0};function Or(e,t,n,r,i,a,o){let s=new W(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(a,m){let g=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?n:t).get(_)),_===null?h(s,c):_&&_.isColor&&(h(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new K(new Xn(1,1,1),new ir({name:`BackgroundCubeMaterial`,uniforms:Zn(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Fe.getTransfer(_.colorSpace)!==M,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new K(new wr(2,2),new ir({name:`BackgroundMaterial`,uniforms:Zn(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(_.colorSpace)!==M,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}function h(t,n){t.getRGB(Dr,er(e)),r.buffers.color.setClear(Dr.r,Dr.g,Dr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:m}}function kr(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=g(null),l=c,u=!1;function d(t,r,i,a,s){let c=!1;if(o){let e=h(a,i,r);l!==e&&(l=e,p(l.object)),c=_(t,a,i,s),c&&v(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,w(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))}function f(){return r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()}function p(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function m(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function h(e,t,n){let r=n.wireframe===!0,i=s[e.id];i===void 0&&(i={},s[e.id]=i);let a=i[t.id];a===void 0&&(a={},i[t.id]=a);let o=a[r];return o===void 0&&(o=g(f()),a[r]=o),o}function g(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function _(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function v(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function y(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function b(e){x(e,0)}function x(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function S(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function C(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function w(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;y();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)x(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)x(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)b(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)C(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}S()}function T(){O();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e]}}function E(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)m(n[e].object),delete n[e];delete t[e]}delete s[e.id]}function D(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)m(r[e].object),delete r[e];delete n[e.id]}}function O(){k(),u=!0,l!==c&&(l=c,p(l.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:b,disableUnusedAttributes:S}}function Ar(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}function s(t,r){e.drawArrays(a,t,r),n.update(r,a,1)}function c(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)}function l(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.render=s,this.renderInstances=c,this.renderMultiDraw=l}function jr(e,t,n){let r;function i(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,s=n.precision===void 0?`highp`:n.precision,c=a(s);c!==s&&(console.warn(`THREE.WebGLRenderer:`,s,`not supported, using`,c,`instead.`),s=c);let l=o||t.has(`WEBGL_draw_buffers`),u=n.logarithmicDepthBuffer===!0,d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||t.has(`OES_texture_float`),x=y&&b,S=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:a,precision:s,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:x,maxSamples:S}}function Mr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vr,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Nr(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new mr(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Pr=class extends ar{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fr=4,Ir=[.125,.215,.35,.446,.526,.582],Lr=20,Rr=new Pr,zr=new W,Br=null,Vr=0,Hr=0,Ur=(1+Math.sqrt(5))/2,Wr=1/Ur,Gr=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Ur,Wr),new U(0,Ur,-Wr),new U(Wr,0,Ur),new U(-Wr,0,Ur),new U(Ur,Wr,0),new U(-Ur,Wr,0)],Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Br=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Br,Vr,Hr),e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Br=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Hr=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:f,format:m,colorSpace:O,depthBuffer:!1},r=Jr(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jr(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qr(r)),this._blurMaterial=Xr(r,e,t)}return r}_compileMaterial(e){let t=new K(this._lodPlanes[0],e);this._renderer.compile(t,Rr)}_sceneToCubeUV(e,t,n,r){let i=new lr(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(zr),s.toneMapping=0,s.autoClear=!1;let u=new _n({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new K(new Xn,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(zr),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;Yr(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qr()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zr());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new K(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Yr(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Rr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=Gr[(t-1)%Gr.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new K(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Lr;m>Lr&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lr}`);let h=[],g=0;for(let e=0;e<Lr;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Yr(t,3*v*(r>_-Fr?r-_+Fr:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Rr)}};function qr(e){let t=[],n=[],r=[],i=e,a=e-Fr+1+Ir.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Fr?s=Ir[o-e+Fr-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new An;h.setAttribute(`position`,new bn(f,3)),h.setAttribute(`uv`,new bn(p,2)),h.setAttribute(`faceIndex`,new bn(m,1)),t.push(h),i>Fr&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Jr(e,t,n){let r=new qe(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Yr(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Xr(e,t,n){let r=new Float32Array(Lr),i=new U(0,1,0);return new ir({name:`SphericalGaussianBlur`,defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Zr(){return new ir({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:$r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qr(){return new ir({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $r(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ei(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let i=t.get(r);return n===null&&(n=new Kr(e)),i=s?n.fromEquirectangular(r,i):n.fromCubemap(r,i),t.set(r,i),i.texture}if(t.has(r))return t.get(r).texture;{let o=r.image;if(s&&o&&o.height>0||c&&o&&i(o)){n===null&&(n=new Kr(e));let i=s?n.fromEquirectangular(r):n.fromCubemap(r);return t.set(r,i),r.addEventListener(`dispose`,a),i.texture}return null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function ti(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function ni(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(Ee(n)?Sn:xn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ri(e,t,n,r){let i=r.isWebGL2,a;function o(e){a=e}let s,c;function l(e){s=e.type,c=e.bytesPerElement}function u(t,r){e.drawElements(a,r,s,t*c),n.update(r,a,1)}function d(r,o,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,o,s,r*c,l),n.update(o,a,l)}function f(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t]/c,r[t]);else{o.multiDrawElementsWEBGL(a,r,0,s,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function ii(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ai(e,t){return e[0]-t[0]}function oi(e,t){return Math.abs(t[1])-Math.abs(e[1])}function si(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new Ge,s=[];for(let e=0;e<8;e++)s[e]=[e,0];function c(c,l,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],f=l.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),r===!0&&(p=3);let m=l.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*i),_=new Je(g,m,h,i);_.type=d,_.needsUpdate=!0;let v=p*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=f[t],l=m*h*4*t;for(let t=0;t<i.count;t++){let c=t*v;e===!0&&(o.fromBufferAttribute(i,t),g[l+c+0]=o.x,g[l+c+1]=o.y,g[l+c+2]=o.z,g[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),g[l+c+4]=o.x,g[l+c+5]=o.y,g[l+c+6]=o.z,g[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),g[l+c+8]=o.x,g[l+c+9]=o.y,g[l+c+10]=o.z,g[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:_,size:new V(m,h)},a.set(l,s);function y(){_.dispose(),a.delete(l),l.removeEventListener(`dispose`,y)}l.addEventListener(`dispose`,y)}let c=0;for(let e=0;e<f.length;e++)c+=f[e];let p=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,p),u.getUniforms().setValue(e,`morphTargetInfluences`,f),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=f===void 0?0:f.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=f[e]}n.sort(oi);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(ai);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let d=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,d),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}return{update:c}}function ci(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var li=class extends We{constructor(e,t,n,i,a,o,s,c,l,d){if(d=d===void 0?h:d,d!==1026&&d!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&d===1026&&(n=u),n===void 0&&d===1027&&(n=p),super(null,i,a,o,s,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s===void 0?r:s,this.minFilter=c===void 0?r:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ui=new We,di=new li(1,1);di.compareFunction=515;var fi=new Je,pi=new Ye,mi=new pr,hi=[],gi=[],_i=new Float32Array(16),vi=new Float32Array(9),yi=new Float32Array(4);function bi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hi[i];if(a===void 0&&(a=new Float32Array(i),hi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xi(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Si(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ci(e,t){let n=gi[t];n===void 0&&(n=new Int32Array(t),gi[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ti(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xi(n,t))return;e.uniform2fv(this.addr,t),Si(n,t)}}function Ei(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xi(n,t))return;e.uniform3fv(this.addr,t),Si(n,t)}}function Di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xi(n,t))return;e.uniform4fv(this.addr,t),Si(n,t)}}function Oi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xi(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Si(n,t)}else{if(xi(n,r))return;yi.set(r),e.uniformMatrix2fv(this.addr,!1,yi),Si(n,r)}}function ki(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xi(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Si(n,t)}else{if(xi(n,r))return;vi.set(r),e.uniformMatrix3fv(this.addr,!1,vi),Si(n,r)}}function Ai(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xi(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Si(n,t)}else{if(xi(n,r))return;_i.set(r),e.uniformMatrix4fv(this.addr,!1,_i),Si(n,r)}}function ji(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xi(n,t))return;e.uniform2iv(this.addr,t),Si(n,t)}}function Ni(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xi(n,t))return;e.uniform3iv(this.addr,t),Si(n,t)}}function Pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xi(n,t))return;e.uniform4iv(this.addr,t),Si(n,t)}}function Fi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ii(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xi(n,t))return;e.uniform2uiv(this.addr,t),Si(n,t)}}function Li(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xi(n,t))return;e.uniform3uiv(this.addr,t),Si(n,t)}}function Ri(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xi(n,t))return;e.uniform4uiv(this.addr,t),Si(n,t)}}function zi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?di:ui;n.setTexture2D(t||a,i)}function Bi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pi,i)}function Vi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||mi,i)}function Hi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fi,i)}function Ui(e){switch(e){case 5126:return wi;case 35664:return Ti;case 35665:return Ei;case 35666:return Di;case 35674:return Oi;case 35675:return ki;case 35676:return Ai;case 5124:case 35670:return ji;case 35667:case 35671:return Mi;case 35668:case 35672:return Ni;case 35669:case 35673:return Pi;case 5125:return Fi;case 36294:return Ii;case 36295:return Li;case 36296:return Ri;case 35678:case 36198:case 36298:case 36306:case 35682:return zi;case 35679:case 36299:case 36307:return Bi;case 35680:case 36300:case 36308:case 36293:return Vi;case 36289:case 36303:case 36311:case 36292:return Hi}}function Wi(e,t){e.uniform1fv(this.addr,t)}function Gi(e,t){let n=bi(t,this.size,2);e.uniform2fv(this.addr,n)}function Ki(e,t){let n=bi(t,this.size,3);e.uniform3fv(this.addr,n)}function qi(e,t){let n=bi(t,this.size,4);e.uniform4fv(this.addr,n)}function Ji(e,t){let n=bi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Yi(e,t){let n=bi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Xi(e,t){let n=bi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Zi(e,t){e.uniform1iv(this.addr,t)}function Qi(e,t){e.uniform2iv(this.addr,t)}function $i(e,t){e.uniform3iv(this.addr,t)}function ea(e,t){e.uniform4iv(this.addr,t)}function ta(e,t){e.uniform1uiv(this.addr,t)}function na(e,t){e.uniform2uiv(this.addr,t)}function ra(e,t){e.uniform3uiv(this.addr,t)}function ia(e,t){e.uniform4uiv(this.addr,t)}function aa(e,t,n){let r=this.cache,i=t.length,a=Ci(n,i);xi(r,a)||(e.uniform1iv(this.addr,a),Si(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||ui,a[e])}function oa(e,t,n){let r=this.cache,i=t.length,a=Ci(n,i);xi(r,a)||(e.uniform1iv(this.addr,a),Si(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pi,a[e])}function sa(e,t,n){let r=this.cache,i=t.length,a=Ci(n,i);xi(r,a)||(e.uniform1iv(this.addr,a),Si(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||mi,a[e])}function ca(e,t,n){let r=this.cache,i=t.length,a=Ci(n,i);xi(r,a)||(e.uniform1iv(this.addr,a),Si(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fi,a[e])}function la(e){switch(e){case 5126:return Wi;case 35664:return Gi;case 35665:return Ki;case 35666:return qi;case 35674:return Ji;case 35675:return Yi;case 35676:return Xi;case 5124:case 35670:return Zi;case 35667:case 35671:return Qi;case 35668:case 35672:return $i;case 35669:case 35673:return ea;case 5125:return ta;case 36294:return na;case 36295:return ra;case 36296:return ia;case 35678:case 36198:case 36298:case 36306:case 35682:return aa;case 35679:case 36299:case 36307:return oa;case 35680:case 36300:case 36308:case 36293:return sa;case 36289:case 36303:case 36311:case 36292:return ca}}var ua=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ui(t.type)}},da=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=la(t.type)}},fa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pa=/(\w+)(\])?(\[|\.)?/g;function ma(e,t){e.seq.push(t),e.map[t.id]=t}function ha(e,t,n){let r=e.name,i=r.length;for(pa.lastIndex=0;;){let a=pa.exec(r),o=pa.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ma(n,l===void 0?new ua(s,e,t):new da(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fa(s),ma(n,e)),n=e}}}var ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ha(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _a(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var va=37297,ya=0;function ba(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function xa(e){let t=Fe.getPrimaries(Fe.workingColorSpace),n=Fe.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case O:case A:return[r,`LinearTransferOETF`];case D:case k:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function Sa(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ba(e.getShaderSource(t),r)}return i}function Ca(e,t){let n=xa(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function wa(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function Ta(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.alphaToCoverage||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(ka).join(`
`)}function Ea(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ka).join(`
`)}function Da(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oa(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ka(e){return e!==``}function Aa(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ja(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ma=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(e){return e.replace(Ma,Fa)}var Pa=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function Fa(e,t){let n=Tr[t];if(n===void 0){let e=Pa.get(t);if(e!==void 0)n=Tr[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Na(n)}var Ia=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function La(e){return e.replace(Ia,Ra)}function Ra(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function za(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	`;return e.isWebGL2&&(t+=`precision ${e.precision} sampler3D;
		precision ${e.precision} sampler2DArray;
		precision ${e.precision} sampler2DShadow;
		precision ${e.precision} samplerCubeShadow;
		precision ${e.precision} sampler2DArrayShadow;
		precision ${e.precision} isampler2D;
		precision ${e.precision} isampler3D;
		precision ${e.precision} isamplerCube;
		precision ${e.precision} isampler2DArray;
		precision ${e.precision} usampler2D;
		precision ${e.precision} usampler3D;
		precision ${e.precision} usamplerCube;
		precision ${e.precision} usampler2DArray;
		`),e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Ba(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Va(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Ha(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Ua(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Wa(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Ga(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ba(n),l=Va(n),u=Ha(n),d=Ua(n),f=Wa(n),p=n.isWebGL2?``:Ta(n),m=Ea(n),h=Da(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ka).join(`
`),_.length>0&&(_+=`
`),v=[p,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ka).join(`
`),v.length>0&&(v+=`
`)):(_=[za(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ka).join(`
`),v=[p,za(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tr.tonemapping_pars_fragment,n.toneMapping===0?``:wa(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tr.colorspace_pars_fragment,Ca(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ka).join(`
`)),o=Na(o),o=Aa(o,n),o=ja(o,n),s=Na(s),s=Aa(s,n),s=ja(s,n),o=La(o),s=La(s),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=_a(i,i.VERTEX_SHADER,b),C=_a(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g).trim(),r=i.getShaderInfoLog(S).trim(),a=i.getShaderInfoLog(C).trim(),o=!0,s=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=Sa(i,S,`vertex`),r=Sa(i,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:a,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new ga(i,g),E=Oa(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,va)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ya++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var Ka=0,qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ja(e),t.set(e,n)),n}},Ja=class{constructor(e){this.id=Ka++,this.code=e,this.usedTimes=0}};function Ya(e,t,n,r,i,a,o){let s=new Lt,c=new qa,l=new Set,u=[],d=i.isWebGL2,f=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,h={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function g(e){return l.add(e),e===0?`uv`:`uv${e}`}function _(a,s,u,_,v){let y=_.fog,b=v.geometry,x=a.isMeshStandardMaterial?_.environment:null,S=(a.isMeshStandardMaterial?n:t).get(a.envMap||x),C=S&&S.mapping===306?S.image.height:null,w=h[a.type];a.precision!==null&&(m=i.getMaxPrecision(a.precision),m!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,m,`instead.`));let T=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,E=T===void 0?0:T.length,D=0;b.morphAttributes.position!==void 0&&(D=1),b.morphAttributes.normal!==void 0&&(D=2),b.morphAttributes.color!==void 0&&(D=3);let k,A,j,M;if(w){let e=Er[w];k=e.vertexShader,A=e.fragmentShader}else k=a.vertexShader,A=a.fragmentShader,c.update(a),j=c.getVertexShaderID(a),M=c.getFragmentShaderID(a);let N=e.getRenderTarget(),P=v.isInstancedMesh===!0,F=v.isBatchedMesh===!0,I=!!a.map,L=!!a.matcap,ee=!!S,te=!!a.aoMap,ne=!!a.lightMap,re=!!a.bumpMap,ie=!!a.normalMap,ae=!!a.displacementMap,oe=!!a.emissiveMap,se=!!a.metalnessMap,ce=!!a.roughnessMap,le=a.anisotropy>0,ue=a.clearcoat>0,de=a.iridescence>0,fe=a.sheen>0,pe=a.transmission>0,R=le&&!!a.anisotropyMap,me=ue&&!!a.clearcoatMap,he=ue&&!!a.clearcoatNormalMap,ge=ue&&!!a.clearcoatRoughnessMap,z=de&&!!a.iridescenceMap,_e=de&&!!a.iridescenceThicknessMap,ve=fe&&!!a.sheenColorMap,ye=fe&&!!a.sheenRoughnessMap,be=!!a.specularMap,xe=!!a.specularColorMap,Se=!!a.specularIntensityMap,Ce=pe&&!!a.transmissionMap,we=pe&&!!a.thicknessMap,B=!!a.gradientMap,V=!!a.alphaMap,H=a.alphaTest>0,Te=!!a.alphaHash,Ee=!!a.extensions,De=0;a.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(De=e.toneMapping);let Oe={isWebGL2:d,shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:k,fragmentShader:A,defines:a.defines,customVertexShaderID:j,customFragmentShaderID:M,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:m,batching:F,instancing:P,instancingColor:P&&v.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:N===null?e.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:O,alphaToCoverage:!!a.alphaToCoverage,map:I,matcap:L,envMap:ee,envMapMode:ee&&S.mapping,envMapCubeUVHeight:C,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:p&&ae,emissiveMap:oe,normalMapObjectSpace:ie&&a.normalMapType===1,normalMapTangentSpace:ie&&a.normalMapType===0,metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:R,clearcoat:ue,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,iridescence:de,iridescenceMap:z,iridescenceThicknessMap:_e,sheen:fe,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:pe,transmissionMap:Ce,thicknessMap:we,gradientMap:B,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:V,alphaTest:H,alphaHash:Te,combine:a.combine,mapUv:I&&g(a.map.channel),aoMapUv:te&&g(a.aoMap.channel),lightMapUv:ne&&g(a.lightMap.channel),bumpMapUv:re&&g(a.bumpMap.channel),normalMapUv:ie&&g(a.normalMap.channel),displacementMapUv:ae&&g(a.displacementMap.channel),emissiveMapUv:oe&&g(a.emissiveMap.channel),metalnessMapUv:se&&g(a.metalnessMap.channel),roughnessMapUv:ce&&g(a.roughnessMap.channel),anisotropyMapUv:R&&g(a.anisotropyMap.channel),clearcoatMapUv:me&&g(a.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(a.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&g(a.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(a.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(a.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(a.sheenRoughnessMap.channel),specularMapUv:be&&g(a.specularMap.channel),specularColorMapUv:xe&&g(a.specularColorMap.channel),specularIntensityMapUv:Se&&g(a.specularIntensityMap.channel),transmissionMapUv:Ce&&g(a.transmissionMap.channel),thicknessMapUv:we&&g(a.thicknessMap.channel),alphaMapUv:V&&g(a.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(ie||le),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!b.attributes.uv&&(I||V),fog:!!y,useFog:a.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:v.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,useLegacyLights:e._useLegacyLights,decodeVideoTexture:I&&a.map.isVideoTexture===!0&&Fe.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:Ee&&a.extensions.derivatives===!0,extensionFragDepth:Ee&&a.extensions.fragDepth===!0,extensionDrawBuffers:Ee&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ee&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ee&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:Ee&&a.extensions.multiDraw===!0&&r.has(`WEBGL_multi_draw`),rendererExtensionFragDepth:d||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:d||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:d||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function v(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(y(n,t),b(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function y(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function b(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.alphaToCoverage&&s.enable(20),e.push(s.mask)}function x(e){let t=h[e.type],n;if(t){let e=Er[t];n=tr.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Ga(e,n,t,a),u.push(r)),r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function w(e){c.remove(e)}function T(){c.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:T}}function Xa(){let e=new WeakMap;function t(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function n(t){e.delete(t)}function r(t,n,r){e.get(t)[n]=r}function i(){e=new WeakMap}return{get:t,remove:n,update:r,dispose:i}}function Za(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $a(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Za),r.length>1&&r.sort(t||Qa),i.length>1&&i.sort(t||Qa)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function eo(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $a,e.set(t,[i])):n>=r.length?(i=new $a,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function to(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function no(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ro=0;function io(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ao(e,t){let n=new to,r=no(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new U);let a=new U,o=new Et,s=new Et;function c(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(io);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=q.LTC_FLOAT_1,i.rectAreaLTC2=q.LTC_FLOAT_2):(i.rectAreaLTC1=q.LTC_HALF_1,i.rectAreaLTC2=q.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=q.LTC_FLOAT_1,i.rectAreaLTC2=q.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=q.LTC_HALF_1,i.rectAreaLTC2=q.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=ro++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:c,setupView:l,state:i}}function oo(e,t){let n=new ao(e,t),r=[],i=[];function a(){r.length=0,i.length=0}function o(e){r.push(e)}function s(e){i.push(e)}function c(e){n.setup(r,e)}function l(e){n.setupView(r,e)}return{init:a,state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function so(e,t){let n=new WeakMap;function r(r,i=0){let a=n.get(r),o;return a===void 0?(o=new oo(e,t),n.set(r,[o])):i>=a.length?(o=new oo(e,t),a.push(o)):o=a[i],o}function i(){n=new WeakMap}return{get:r,dispose:i}}var co=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=T,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lo=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},uo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fo=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function po(e,t,n){let i=new xr,a=new V,o=new V,s=new Ge,c=new co({depthPacking:E}),l=new lo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:uo,fragmentShader:fo}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new An;h.setAttribute(`position`,new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new K(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new qe(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new qe(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function mo(e,t,n){let r=n.isWebGL2;function i(){let t=!1,n=new Ge,r=null,i=new Ge(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function a(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}}function o(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let s=new i,c=new a,l=new o,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new W(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,I=e.getParameter(e.VERSION);I.indexOf(`WebGL`)===-1?I.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=F>=1);let L=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ge().fromArray(te),ie=new Ge().fromArray(ne);function ae(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),s.setClear(0,0,0,1),c.setClear(1),l.setClear(0),se(e.DEPTH_TEST),c.setFunc(3),he(!1),ge(1),se(e.CULL_FACE),R(0);function se(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function ce(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function le(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n)),!0)}function ue(r,i){let a=h,o=!1;if(r){if(a=m.get(i),a===void 0&&(a=[],m.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))}function de(t){return g!==t&&(e.useProgram(t),g=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)fe[103]=e.MIN,fe[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(fe[103]=e.MIN_EXT,fe[104]=e.MAX_EXT)}let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function R(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ce(e.BLEND),_=!1);else if(_===!1&&(se(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(fe[n],fe[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?R(0):R(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),c.setFunc(t.depthFunc),c.setTest(t.depthTest),c.setMask(t.depthWrite),s.setMask(t.colorWrite);let i=t.stencilWrite;l.setTest(i),i&&(l.setMask(t.stencilWriteMask),l.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),l.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ge(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function z(t){t!==A&&(P&&e.lineWidth(t),A=t)}function _e(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(e.polygonOffset(n,r),j=n,M=r)):ce(e.POLYGON_OFFSET_FILL)}function ve(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+N-1),L!==t&&(e.activeTexture(t),L=t)}function be(t,n,r){r===void 0&&(r=L===null?e.TEXTURE0+N-1:L);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(L!==r&&(e.activeTexture(r),L=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=ee[L];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function B(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function V(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function H(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ae(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function je(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Me(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},L=null,ee={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new W(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),s.reset(),c.reset(),l.reset()}return{buffers:{color:s,depth:c,stencil:l},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:R,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:z,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:De,texImage3D:Oe,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:we,texSubImage3D:B,compressedTexSubImage2D:V,compressedTexSubImage3D:H,scissor:ke,viewport:Ae,reset:Ne}}function ho(l,d,f,m,h,g,_){let v=h.isWebGL2,y=d.has(`WEBGL_multisampled_render_to_texture`)?d.get(`WEBGL_multisampled_render_to_texture`):null,b=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap,S,C=new WeakMap,w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):De(`canvas`)}function E(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?xe:Math.floor,a=r(i*e.width),o=r(i*e.height);S===void 0&&(S=T(a,o));let s=n?T(a,o):S;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function D(e){return ye(e.width)&&ye(e.height)}function O(e){return v?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}function k(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function A(e){l.generateMipmap(e)}function M(e,t,n,r,i=!1){if(v===!1)return t;if(e!==null){if(l[e]!==void 0)return l[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RGBA){let e=i?j:Fe.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&d.get(`EXT_color_buffer_float`),a}function N(e,t,n){return k(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){return e===1003||e===1004||e===1005?l.NEAREST:l.LINEAR}function F(e){let t=e.target;t.removeEventListener(`dispose`,F),ee(t),t.isVideoTexture&&x.delete(t)}function L(e){let t=e.target;t.removeEventListener(`dispose`,L),ne(t)}function ee(e){let t=m.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=C.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&te(e),Object.keys(r).length===0&&C.delete(n)}m.remove(e)}function te(e){let t=m.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=C.get(n);delete r[t.__cacheKey],_.memory.textures--}function ne(e){let t=e.texture,n=m.get(e),r=m.get(t);if(r.__webglTexture!==void 0&&(l.deleteTexture(r.__webglTexture),_.memory.textures--),e.depthTexture&&e.depthTexture.dispose(),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(n.__webglFramebuffer[e]))for(let t=0;t<n.__webglFramebuffer[e].length;t++)l.deleteFramebuffer(n.__webglFramebuffer[e][t]);else l.deleteFramebuffer(n.__webglFramebuffer[e]);n.__webglDepthbuffer&&l.deleteRenderbuffer(n.__webglDepthbuffer[e])}else{if(Array.isArray(n.__webglFramebuffer))for(let e=0;e<n.__webglFramebuffer.length;e++)l.deleteFramebuffer(n.__webglFramebuffer[e]);else l.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&l.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&l.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let e=0;e<n.__webglColorRenderbuffer.length;e++)n.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(n.__webglColorRenderbuffer[e]);n.__webglDepthRenderbuffer&&l.deleteRenderbuffer(n.__webglDepthRenderbuffer)}if(e.isWebGLMultipleRenderTargets)for(let e=0,n=t.length;e<n;e++){let n=m.get(t[e]);n.__webglTexture&&(l.deleteTexture(n.__webglTexture),_.memory.textures--),m.remove(t[e])}m.remove(t),m.remove(e)}let re=0;function ie(){re=0}function ae(){let e=re;return e>=h.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+h.maxTextures),re+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let n=m.get(e);if(e.isVideoTexture&&Te(e),e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{he(n,e,t);return}}f.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?he(n,e,t):f.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?he(n,e,t):f.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?ge(n,e,t):f.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function R(e,t,n){if(t.type===1015&&d.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),n?(l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[t.minFilter])):(l.texParameteri(e,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(e,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,l.CLAMP_TO_EDGE),(t.wrapS!==1001||t.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),l.texParameteri(e,l.TEXTURE_MAG_FILTER,P(t.magFilter)),l.texParameteri(e,l.TEXTURE_MIN_FILTER,P(t.minFilter)),t.minFilter!==1003&&t.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),d.has(`EXT_texture_filter_anisotropic`)===!0){let n=d.get(`EXT_texture_filter_anisotropic`);if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&d.has(`OES_texture_float_linear`)===!1||v===!1&&t.type===1016&&d.has(`OES_texture_half_float_linear`)===!1)return;(t.anisotropy>1||m.get(t).__currentAnisotropy)&&(l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,h.getMaxAnisotropy())),m.get(t).__currentAnisotropy=t.anisotropy)}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,F));let r=t.source,i=C.get(r);i===void 0&&(i={},C.set(r,i));let a=oe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},_.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&te(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;f.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=m.get(a);if(a.version!==o.__version||i===!0){f.activeTexture(l.TEXTURE0+n);let e=Fe.getPrimaries(Fe.workingColorSpace),s=t.colorSpace===``?null:Fe.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let d=O(t)&&D(t.image)===!1,m=E(t.image,d,!1,h.maxTextureSize);m=Ee(t,m);let _=D(m)||v,y=g.convert(t.format,t.colorSpace),b=g.convert(t.type),x=M(t.internalFormat,y,b,t.colorSpace,t.isVideoTexture);R(r,t,_);let S,C=t.mipmaps,w=v&&t.isVideoTexture!==!0&&x!==36196,T=o.__version===void 0||i===!0,j=a.dataReady,P=N(t,m,_);if(t.isDepthTexture)x=l.DEPTH_COMPONENT,v?x=t.type===1015?l.DEPTH_COMPONENT32F:t.type===1014?l.DEPTH_COMPONENT24:t.type===1020?l.DEPTH24_STENCIL8:l.DEPTH_COMPONENT16:t.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),t.format===1026&&x===l.DEPTH_COMPONENT&&t.type!==1012&&t.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),t.type=u,b=g.convert(t.type)),t.format===1027&&x===l.DEPTH_COMPONENT&&(x=l.DEPTH_STENCIL,t.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),t.type=p,b=g.convert(t.type))),T&&(w?f.texStorage2D(l.TEXTURE_2D,1,x,m.width,m.height):f.texImage2D(l.TEXTURE_2D,0,x,m.width,m.height,0,y,b,null));else if(t.isDataTexture){if(C.length>0&&_){w&&T&&f.texStorage2D(l.TEXTURE_2D,P,x,C[0].width,C[0].height);for(let e=0,t=C.length;e<t;e++)S=C[e],w?j&&f.texSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,b,S.data):f.texImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,y,b,S.data);t.generateMipmaps=!1}else w?(T&&f.texStorage2D(l.TEXTURE_2D,P,x,m.width,m.height),j&&f.texSubImage2D(l.TEXTURE_2D,0,0,0,m.width,m.height,y,b,m.data)):f.texImage2D(l.TEXTURE_2D,0,x,m.width,m.height,0,y,b,m.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){w&&T&&f.texStorage3D(l.TEXTURE_2D_ARRAY,P,x,C[0].width,C[0].height,m.depth);for(let e=0,n=C.length;e<n;e++)S=C[e],t.format===1023?w?j&&f.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,m.depth,y,b,S.data):f.texImage3D(l.TEXTURE_2D_ARRAY,e,x,S.width,S.height,m.depth,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?j&&f.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,m.depth,y,S.data,0,0):f.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,x,S.width,S.height,m.depth,0,S.data,0,0)}else{w&&T&&f.texStorage2D(l.TEXTURE_2D,P,x,C[0].width,C[0].height);for(let e=0,n=C.length;e<n;e++)S=C[e],t.format===1023?w?j&&f.texSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,b,S.data):f.texImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?j&&f.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,S.data):f.compressedTexImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,S.data)}}else if(t.isDataArrayTexture)w?(T&&f.texStorage3D(l.TEXTURE_2D_ARRAY,P,x,m.width,m.height,m.depth),j&&f.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,y,b,m.data)):f.texImage3D(l.TEXTURE_2D_ARRAY,0,x,m.width,m.height,m.depth,0,y,b,m.data);else if(t.isData3DTexture)w?(T&&f.texStorage3D(l.TEXTURE_3D,P,x,m.width,m.height,m.depth),j&&f.texSubImage3D(l.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,y,b,m.data)):f.texImage3D(l.TEXTURE_3D,0,x,m.width,m.height,m.depth,0,y,b,m.data);else if(t.isFramebufferTexture){if(T){if(w)f.texStorage2D(l.TEXTURE_2D,P,x,m.width,m.height);else{let e=m.width,t=m.height;for(let n=0;n<P;n++)f.texImage2D(l.TEXTURE_2D,n,x,e,t,0,y,b,null),e>>=1,t>>=1}}}else if(C.length>0&&_){w&&T&&f.texStorage2D(l.TEXTURE_2D,P,x,C[0].width,C[0].height);for(let e=0,t=C.length;e<t;e++)S=C[e],w?j&&f.texSubImage2D(l.TEXTURE_2D,e,0,0,y,b,S):f.texImage2D(l.TEXTURE_2D,e,x,y,b,S);t.generateMipmaps=!1}else w?(T&&f.texStorage2D(l.TEXTURE_2D,P,x,m.width,m.height),j&&f.texSubImage2D(l.TEXTURE_2D,0,0,0,y,b,m)):f.texImage2D(l.TEXTURE_2D,0,x,y,b,m);k(t,_)&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;f.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=m.get(i);if(i.version!==a.__version||r===!0){f.activeTexture(l.TEXTURE0+n);let e=Fe.getPrimaries(Fe.workingColorSpace),o=t.colorSpace===``?null:Fe.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,d=[];for(let e=0;e<6;e++)!c&&!u?d[e]=E(t.image[e],!1,!0,h.maxCubemapSize):d[e]=u?t.image[e].image:t.image[e],d[e]=Ee(t,d[e]);let p=d[0],m=D(p)||v,_=g.convert(t.format,t.colorSpace),y=g.convert(t.type),b=M(t.internalFormat,_,y,t.colorSpace),x=v&&t.isVideoTexture!==!0,S=a.__version===void 0||r===!0,C=i.dataReady,w=N(t,p,m);R(l.TEXTURE_CUBE_MAP,t,m);let T;if(c){x&&S&&f.texStorage2D(l.TEXTURE_CUBE_MAP,w,b,p.width,p.height);for(let e=0;e<6;e++){T=d[e].mipmaps;for(let n=0;n<T.length;n++){let r=T[n];t.format===1023?x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,y,r.data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,b,r.width,r.height,0,_,y,r.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?C&&f.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,r.data):f.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,b,r.width,r.height,0,r.data)}}}else{T=t.mipmaps,x&&S&&(T.length>0&&w++,f.texStorage2D(l.TEXTURE_CUBE_MAP,w,b,d[0].width,d[0].height));for(let e=0;e<6;e++)if(u){x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,d[e].width,d[e].height,_,y,d[e].data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,d[e].width,d[e].height,0,_,y,d[e].data);for(let t=0;t<T.length;t++){let n=T[t].image[e].image;x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,y,n.data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,b,n.width,n.height,0,_,y,n.data)}}else{x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,y,d[e]):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,_,y,d[e]);for(let t=0;t<T.length;t++){let n=T[t];x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,y,n.image[e]):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,b,_,y,n.image[e])}}}k(t,m)&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function z(e,t,n,r,i,a){let o=g.convert(n.format,n.colorSpace),s=g.convert(n.type),c=M(n.internalFormat,o,s,n.colorSpace);if(!m.get(t).__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?f.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):f.texImage2D(i,a,c,e,n,0,o,s,null)}f.bindFramebuffer(l.FRAMEBUFFER,e),H(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,m.get(n).__webglTexture,0,V(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,m.get(n).__webglTexture,a),f.bindFramebuffer(l.FRAMEBUFFER,null)}function _e(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer&&!t.stencilBuffer){let r=v===!0?l.DEPTH_COMPONENT24:l.DEPTH_COMPONENT16;if(n||H(t)){let e=t.depthTexture;e&&e.isDepthTexture&&(e.type===1015?r=l.DEPTH_COMPONENT32F:e.type===1014&&(r=l.DEPTH_COMPONENT24));let n=V(t);H(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,n,r,t.width,t.height):l.renderbufferStorageMultisample(l.RENDERBUFFER,n,r,t.width,t.height)}else l.renderbufferStorage(l.RENDERBUFFER,r,t.width,t.height);l.framebufferRenderbuffer(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.RENDERBUFFER,e)}else if(t.depthBuffer&&t.stencilBuffer){let r=V(t);n&&H(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,r,l.DEPTH24_STENCIL8,t.width,t.height):H(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,r,l.DEPTH24_STENCIL8,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,l.DEPTH_STENCIL,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.RENDERBUFFER,e)}else{let e=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let r=0;r<e.length;r++){let i=e[r],a=g.convert(i.format,i.colorSpace),o=g.convert(i.type),s=M(i.internalFormat,a,o,i.colorSpace),c=V(t);n&&H(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):H(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ve(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(f.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);m.get(t.depthTexture).__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),se(t.depthTexture,0);let n=m.get(t.depthTexture).__webglTexture,r=V(t);if(t.depthTexture.format===1026)H(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,n,0,r):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,n,0);else if(t.depthTexture.format===1027)H(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,n,0,r):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,n,0);else throw Error(`Unknown depthTexture format`)}function be(e){let t=m.get(e),n=e.isWebGLCubeRenderTarget===!0;if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);ve(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)f.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]=l.createRenderbuffer(),_e(t.__webglDepthbuffer[n],e,!1)}else f.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer=l.createRenderbuffer(),_e(t.__webglDepthbuffer,e,!1);f.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){let r=m.get(e);t!==void 0&&z(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&be(e)}function Ce(e){let t=e.texture,n=m.get(e),r=m.get(t);e.addEventListener(`dispose`,L),e.isWebGLMultipleRenderTargets!==!0&&(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,_.memory.textures++);let i=e.isWebGLCubeRenderTarget===!0,a=e.isWebGLMultipleRenderTargets===!0,o=D(e)||v;if(i){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(v&&t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(v&&t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(a){if(h.drawBuffers){let t=e.texture;for(let e=0,n=t.length;e<n;e++){let n=m.get(t[e]);n.__webglTexture===void 0&&(n.__webglTexture=l.createTexture(),_.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(v&&e.samples>0&&H(e)===!1){let r=a?t:[t];n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],f.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<r.length;t++){let i=r[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=g.convert(i.format,i.colorSpace),o=g.convert(i.type),s=M(i.internalFormat,a,o,i.colorSpace,e.isXRRenderTarget===!0),c=V(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),_e(n.__webglDepthRenderbuffer,e,!0)),f.bindFramebuffer(l.FRAMEBUFFER,null)}}if(i){f.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),R(l.TEXTURE_CUBE_MAP,t,o);for(let r=0;r<6;r++)if(v&&t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)z(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else z(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t,o)&&A(l.TEXTURE_CUBE_MAP),f.unbindTexture()}else if(a){let t=e.texture;for(let r=0,i=t.length;r<i;r++){let i=t[r],a=m.get(i);f.bindTexture(l.TEXTURE_2D,a.__webglTexture),R(l.TEXTURE_2D,i,o),z(n.__webglFramebuffer,e,i,l.COLOR_ATTACHMENT0+r,l.TEXTURE_2D,0),k(i,o)&&A(l.TEXTURE_2D)}f.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(v?i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),f.bindTexture(i,r.__webglTexture),R(i,t,o),v&&t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)z(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else z(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t,o)&&A(i),f.unbindTexture()}e.depthBuffer&&be(e)}function we(e){let t=D(e)||v,n=e.isWebGLMultipleRenderTargets===!0?e.texture:[e.texture];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(k(i,t)){let t=e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:l.TEXTURE_2D,n=m.get(i).__webglTexture;f.bindTexture(t,n),A(t),f.unbindTexture()}}}function B(e){if(v&&e.samples>0&&H(e)===!1){let t=e.isWebGLMultipleRenderTargets?e.texture:[e.texture],n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=[],o=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=m.get(e),c=e.isWebGLMultipleRenderTargets===!0;if(c)for(let e=0;e<t.length;e++)f.bindFramebuffer(l.FRAMEBUFFER,s.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),f.bindFramebuffer(l.FRAMEBUFFER,s.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);f.bindFramebuffer(l.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),f.bindFramebuffer(l.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let u=0;u<t.length;u++){a.push(l.COLOR_ATTACHMENT0+u),e.depthBuffer&&a.push(o);let d=s.__ignoreDepthValues!==void 0&&s.__ignoreDepthValues;if(d===!1&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),c&&l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,s.__webglColorRenderbuffer[u]),d===!0&&(l.invalidateFramebuffer(l.READ_FRAMEBUFFER,[o]),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[o])),c){let e=m.get(t[u]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),b&&l.invalidateFramebuffer(l.READ_FRAMEBUFFER,a)}if(f.bindFramebuffer(l.READ_FRAMEBUFFER,null),f.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){f.bindFramebuffer(l.FRAMEBUFFER,s.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=m.get(t[e]).__webglTexture;f.bindFramebuffer(l.FRAMEBUFFER,s.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}f.bindFramebuffer(l.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}}function V(e){return Math.min(h.maxSamples,e.samples)}function H(e){let t=m.get(e);return v&&e.samples>0&&d.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Te(e){let t=_.render.frame;x.get(e)!==t&&(x.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||n!==`srgb-linear`&&n!==``&&(Fe.getTransfer(n)===`srgb`?v===!1?d.has(`EXT_sRGB`)===!0&&r===1023?(e.format=I,e.minFilter=o,e.generateMipmaps=!1):t=ze.sRGBToLinear(t):(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}this.allocateTextureUnit=ae,this.resetTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=z,this.useMultisampledRTT=H}function go(e,t,n){let r=n.isWebGL2;function i(n,i=``){let a,o=Fe.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`),a===null?null:a.HALF_FLOAT_OES);if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return a=t.get(`EXT_sRGB`),a===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return a=t.get(`WEBGL_compressed_texture_etc1`),a===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`),a===null?null:a.UNSIGNED_INT_24_8_WEBGL):e[n]===void 0?null:e[n]}return{convert:i}}var _o=class extends lr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vo=class extends Zt{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yo={type:`move`},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,So=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Co=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new We,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new ir({extensions:{fragDepth:!0},vertexShader:xo,fragmentShader:So,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new wr(20,20),n)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},wo=class extends ee{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,d=null,f=null,_=null,v=null,y=null,b=new Co,x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new V,D=null,O=new lr;O.layers.enable(1),O.viewport=new Ge;let k=new lr;k.layers.enable(2),k.viewport=new Ge;let A=[O,k],j=new _o;j.layers.enable(1),j.layers.enable(2);let M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new bo,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new bo,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new bo,w[e]=t),t.getHandSpace()};function P(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,I);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}M=null,N=null,b.reset(),e.setRenderTarget(S),v=null,_=null,f=null,r=null,C=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,I),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),C=new qe(v.framebufferWidth,v.framebufferHeight,{format:m,type:l,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let n=null,a=null,o=null;x.depth&&(o=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?g:h,a=x.stencil?p:u);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=new XRWebGLBinding(r,t),_=f.createProjectionLayer(s),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),C=new qe(_.textureWidth,_.textureHeight,{format:m,type:l,depthTexture:new li(_.textureWidth,_.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let c=e.properties.get(C);c.__ignoreDepthValues=_.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function I(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let L=new U,ee=new U;function te(e,t,n){L.setFromMatrixPosition(t.matrixWorld),ee.setFromMatrixPosition(n.matrixWorld);let r=L.distanceTo(ee),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;b.texture!==null&&(e.near=b.depthNear,e.far=b.depthFar),j.near=k.near=O.near=e.near,j.far=k.far=O.far=e.far,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far,O.near=M,O.far=N,k.near=M,k.far=N,O.updateProjectionMatrix(),k.updateProjectionMatrix(),e.updateProjectionMatrix());let t=e.parent,n=j.cameras;ne(j,t);for(let e=0;e<n.length;e++)ne(n[e],t);n.length===2?te(j,O,k):j.projectionMatrix.copy(O.projectionMatrix),re(e,j,t)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ie*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(_!==null||v!==null)return s},this.setFoveation=function(e){s=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null};let ae=null;function oe(t,i){if(d=i.getViewerPose(c||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(C,v.framebuffer),e.setRenderTarget(C));let n=!1;t.length!==j.cameras.length&&(j.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(v!==null)a=v.getViewport(i);else{let t=f.getViewSubImage(_,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(C,t.colorTexture,_.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(C))}let o=A[r];o===void 0&&(o=new lr,o.layers.enable(r),o.viewport=new Ge,A[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),n===!0&&j.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=f.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&b.init(e,n,r.renderState)}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}b.render(e,j),ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}let se=new Sr;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}};function To(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,er(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Eo(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16;o!==0&&16-o<a.boundary&&(n+=16-o),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Do=class{constructor(e={}){let{canvas:t=Oe(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;m=n===null?a:n.getContextAttributes().alpha;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=D,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let x=this,S=!1,C=0,w=0,T=null,E=-1,k=null,A=new Ge,j=new Ge,M=null,N=new W(0),P=0,F=t.width,I=t.height,L=1,ee=null,te=null,ne=new Ge(0,0,F,I),re=new Ge(0,0,F,I),ie=!1,ae=new xr,oe=!1,se=!1,ce=null,le=new Et,ue=new V,de=new U,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return T===null?L:1}let R=n;function me(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r161`),t.addEventListener(`webglcontextlost`,Be,!1),t.addEventListener(`webglcontextrestored`,Ve,!1),t.addEventListener(`webglcontextcreationerror`,He,!1),R===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(x.isWebGL1Renderer===!0&&t.shift(),R=me(t,e),R===null)throw me(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&R instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),R.getShaderPrecisionFormat===void 0&&(R.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let he,ge,z,_e,ve,ye,be,Se,Ce,we,B,H,Te,Ee,De,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le;function Re(){he=new ti(R),ge=new jr(R,he,e),he.init(ge),Fe=new go(R,he,ge),z=new mo(R,he,ge),_e=new ii(R),ve=new Xa,ye=new ho(R,he,z,ve,ge,Fe,_e),be=new Nr(x),Se=new ei(x),Ce=new Cr(R,ge),Ie=new kr(R,he,Ce,ge),we=new ni(R,Ce,_e,Ie),B=new ci(R,we,Ce,_e),Me=new si(R,ge,ye),ke=new Mr(ve),H=new Ya(x,be,Se,he,ge,Ie,ke),Te=new To(x,ve),Ee=new eo,De=new so(he,ge),je=new Or(x,be,Se,z,B,m,s),Ae=new po(x,B,ge),Le=new Eo(R,_e,ge,z),Ne=new Ar(R,he,_e,ge),Pe=new ri(R,he,_e,ge),_e.programs=H.programs,x.capabilities=ge,x.extensions=he,x.properties=ve,x.renderLists=Ee,x.shadowMap=Ae,x.state=z,x.info=_e}Re();let ze=new wo(x,R);this.xr=ze,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){ze.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(A)},this.getViewport=function(e){return e.copy(ne)},this.setViewport=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),z.viewport(A.copy(ne).multiplyScalar(L).floor())},this.getScissor=function(e){return e.copy(re)},this.setScissor=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),z.scissor(j.copy(re).multiplyScalar(L).floor())},this.getScissorTest=function(){return ie},this.setScissorTest=function(e){z.setScissorTest(ie=e)},this.setOpaqueSort=function(e){ee=e},this.setTransparentSort=function(e){te=e},this.getClearColor=function(e){return e.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=T.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=je.getClearColor(),r=je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,R.clearBufferuiv(R.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,R.clearBufferiv(R.COLOR,0,g))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Be,!1),t.removeEventListener(`webglcontextrestored`,Ve,!1),t.removeEventListener(`webglcontextcreationerror`,He,!1),Ee.dispose(),De.dispose(),ve.dispose(),be.dispose(),Se.dispose(),B.dispose(),Ie.dispose(),Le.dispose(),H.dispose(),ze.dispose(),ze.removeEventListener(`sessionstart`,Ze),ze.removeEventListener(`sessionend`,Qe),ce&&=(ce.dispose(),null),$e.stop()};function Be(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function Ve(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=_e.autoReset,t=Ae.enabled,n=Ae.autoUpdate,r=Ae.needsUpdate,i=Ae.type;Re(),_e.autoReset=e,Ae.enabled=t,Ae.autoUpdate=n,Ae.needsUpdate=r,Ae.type=i}function He(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ue(e){let t=e.target;t.removeEventListener(`dispose`,Ue),We(t)}function We(e){Ke(e),ve.remove(e)}function Ke(e){let t=ve.get(e).programs;t!==void 0&&(t.forEach(function(e){H.releaseProgram(e)}),e.isShaderMaterial&&H.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ct(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=we.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ie.setup(i,r,s,n,c);let h,g=Ne;if(c!==null&&(h=Ce.get(c),g=Pe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*pe()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*pe()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Je(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,at(e,t,n),e.side=0,e.needsUpdate=!0,at(e,t,n),e.side=2):at(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=De.get(n),v.init(),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights(x._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Je(a,n,e),r.add(a)}else Je(t,n,e),r.add(t)}}),b.pop(),v=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){ve.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ye=null;function Xe(e){Ye&&Ye(e)}function Ze(){$e.stop()}function Qe(){$e.start()}let $e=new Sr;$e.setAnimationLoop(Xe),typeof self<`u`&&$e.setContext(self),this.setAnimationLoop=function(e){Ye=e,ze.setAnimationLoop(e),e===null?$e.stop():$e.start()},ze.addEventListener(`sessionstart`,Ze),ze.addEventListener(`sessionend`,Qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(t),t=ze.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,T),v=De.get(e,b.length),v.init(),b.push(v),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ae.setFromProjectionMatrix(le),se=this.localClippingEnabled,oe=ke.init(this.clippingPlanes,se),_=Ee.get(e,y.length),_.init(),y.push(_),et(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ee,te),this.info.render.frame++,oe===!0&&ke.beginShadows();let n=v.state.shadowsArray;if(Ae.render(n,e,t),oe===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1)&&je.render(_,e),v.setupLights(x._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];tt(_,e,r,r.viewport)}}else tt(_,e,t);T!==null&&(ye.updateMultisampleRenderTarget(T),ye.updateRenderTargetMipmap(T)),e.isScene===!0&&e.onAfterRender(x,e,t),Ie.resetDefaultState(),E=-1,k=null,b.pop(),v=b.length>0?b[b.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null};function et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ae.intersectsSprite(e)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let t=B.update(e),i=e.material;i.visible&&_.push(e,t,i,n,de.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ae.intersectsObject(e))){let t=B.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),de.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,de.z,o)}}else i.visible&&_.push(e,t,i,n,de.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)et(i[e],t,n,r)}function tt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),oe===!0&&ke.setGlobalState(x.clippingPlanes,n),a.length>0&&nt(i,a,t,n),r&&z.viewport(A.copy(r)),i.length>0&&rt(i,t,n),a.length>0&&rt(a,t,n),o.length>0&&rt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function nt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=ge.isWebGL2;ce===null&&(ce=new qe(1,1,{generateMipmaps:!0,type:he.has(`EXT_color_buffer_half_float`)?f:l,minFilter:c,samples:i?4:0})),x.getDrawingBufferSize(ue),i?ce.setSize(ue.x,ue.y):ce.setSize(xe(ue.x),xe(ue.y));let a=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(N),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let o=x.toneMapping;x.toneMapping=0,rt(e,n,r),ye.updateMultisampleRenderTarget(ce),ye.updateRenderTargetMipmap(ce);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,it(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(ye.updateMultisampleRenderTarget(ce),ye.updateRenderTargetMipmap(ce)),x.setRenderTarget(a),x.setClearColor(N,P),x.toneMapping=o}function rt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&it(o,t,n,s,c,l)}}function it(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function at(e,t,n){t.isScene!==!0&&(t=fe);let r=ve.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=H.getParameters(e,i.state,a,t,n),c=H.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Se:be).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,Ue),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return st(e,s),u}else s.uniforms=H.getUniforms(e),e.onBuild(n,s,x),e.onBeforeCompile(s,x),u=H.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ke.uniform),st(e,s),r.needsLights=ut(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ga.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function st(e,t){let n=ve.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ct(e,t,n,r,i){t.isScene!==!0&&(t=fe),ye.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:O,c=(r.isMeshStandardMaterial?Se:be).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=ve.get(r),y=v.state.lights;if(oe===!0&&(se===!0||e!==k)){let t=e===k&&r.id===E;ke.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ke.numPlanes||_.numIntersection!==ke.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?ge.isWebGL2===!0&&_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=at(r,t,i));let C=!1,w=!1,D=!1,A=S.getUniforms(),j=_.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,D=!0),r.id!==E&&(E=r.id,w=!0),C||k!==e){A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,de.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),k!==e&&(k=e,w=!0,D=!0)}if(i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(ge.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,ye)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,ye));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0&&ge.isWebGL2===!0)&&Me.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(j.envMap.value=c,j.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),w&&(A.setValue(R,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&lt(j,D),a&&r.fog===!0&&Te.refreshFogUniforms(j,a),Te.refreshMaterialUniforms(j,r,L,I,ce),ga.upload(R,ot(_),j,ye)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ga.upload(R,ot(_),j,ye),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(ge.isWebGL2){let n=e[t];Le.update(n,S),Le.bind(n,S)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return S}function lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ut(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){ve.get(e.texture).__webglTexture=t,ve.get(e.depthTexture).__webglTexture=n;let r=ve.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||he.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=ve.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){T=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=ve.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?ye.setupRenderTarget(e):s.__hasExternalTextures&&ye.rebindTextures(e,ve.get(e.texture).__webglTexture,ve.get(e.depthTexture).__webglTexture):(z.bindFramebuffer(R.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=ve.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=ge.isWebGL2&&e.samples>0&&ye.useMultisampledRTT(e)===!1?ve.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,A.copy(e.viewport),j.copy(e.scissor),M=e.scissorTest}else A.copy(ne).multiplyScalar(L).floor(),j.copy(re).multiplyScalar(L).floor(),M=ie;if(z.bindFramebuffer(R.FRAMEBUFFER,i)&&ge.drawBuffers&&r&&z.drawBuffers(e,i),z.viewport(A),z.scissor(j),z.setScissorTest(M),a){let r=ve.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=ve.get(e.texture),i=t||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}E=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){z.bindFramebuffer(R.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&Fe.convert(s)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(he.has(`EXT_color_buffer_half_float`)||ge.isWebGL2&&he.has(`EXT_color_buffer_float`));if(c!==1009&&Fe.convert(c)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(ge.isWebGL2||he.has(`OES_texture_float`)||he.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Fe.convert(s),Fe.convert(c),a)}finally{let e=T===null?null:ve.get(T).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);ye.setTexture2D(t,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,e.x,e.y,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=Fe.convert(n.format),s=Fe.convert(n.type);ye.setTexture2D(n,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,n.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):R.texSubImage2D(R.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),z.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(x.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=Fe.convert(r.format),l=Fe.convert(r.type),u;if(r.isData3DTexture)ye.setTexture3D(r,0),u=R.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)ye.setTexture2DArray(r,0),u=R.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,r.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,r.unpackAlignment);let d=R.getParameter(R.UNPACK_ROW_LENGTH),f=R.getParameter(R.UNPACK_IMAGE_HEIGHT),p=R.getParameter(R.UNPACK_SKIP_PIXELS),m=R.getParameter(R.UNPACK_SKIP_ROWS),h=R.getParameter(R.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,g.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,g.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,e.min.x),R.pixelStorei(R.UNPACK_SKIP_ROWS,e.min.y),R.pixelStorei(R.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?R.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),R.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):R.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),R.pixelStorei(R.UNPACK_ROW_LENGTH,d),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,f),R.pixelStorei(R.UNPACK_SKIP_PIXELS,p),R.pixelStorei(R.UNPACK_SKIP_ROWS,m),R.pixelStorei(R.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&R.generateMipmap(u),z.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?ye.setTextureCube(e,0):e.isData3DTexture?ye.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ye.setTexture2DArray(e,0):ye.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){C=0,w=0,T=null,z.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return L}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=Fe.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?w:C}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?D:O}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},Oo=class extends Do{};Oo.prototype.isWebGL1Renderer=!0;var ko=class extends Zt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ao=class extends We{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jo=class extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mo=new Et,No=new Et,Po=[],Fo=new $e,Io=new Et,Lo=new K,Ro=new _t,zo=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Io)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $e),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mo),Fo.copy(e.boundingBox).applyMatrix4(Mo),this.boundingBox.union(Fo)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mo),Ro.copy(e.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Mo),No.multiplyMatrices(n,Mo),Lo.matrixWorld=No,Lo.raycast(e,Po);for(let e=0,n=Po.length;e<n;e++){let n=Po[e];n.instanceId=i,n.object=this,t.push(n)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},Bo=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new U,Ho=new U,Uo=new Et,Wo=new Tt,Go=new _t,Ko=class extends Zt{constructor(e=new An,t=new Bo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Vo.fromBufferAttribute(t,e-1),Ho.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Vo.distanceTo(Ho);e.setAttribute(`lineDistance`,new G(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Go.radius+=i,e.ray.intersectsSphere(Go)===!1)return;Uo.copy(r).invert(),Wo.copy(e.ray).applyMatrix4(Uo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new U,l=new U,u=new U,d=new U,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),Wo.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),Wo.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},qo=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jo=new Et,Yo=new Tt,Xo=new _t,Zo=new U,Qo=class extends Zt{constructor(e=new An,t=new qo){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Xo.radius+=i,e.ray.intersectsSphere(Xo)===!1)return;Jo.copy(r).invert(),Yo.copy(e.ray).applyMatrix4(Jo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Zo.fromBufferAttribute(l,n),$o(Zo,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Zo.fromBufferAttribute(l,a),$o(Zo,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function $o(e,t,n,r,i,a,o){let s=Yo.distanceSqToPoint(e);if(s<n){let n=new U;Yo.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,object:o})}}var es=class extends We{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,r=[],i=[],a=[],o=new U,s=new Et;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(oe(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(oe(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ns=class extends ts{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t){let n=t||new V,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rs=class extends ns{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function is(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var as=new U,os=new is,ss=new is,cs=new is,ls=class extends ts{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(as.subVectors(r[0],r[1]).add(r[0]),c=as);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(as.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=as),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),os.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ss.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),cs.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(os.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ss.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),cs.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(os.calc(s),ss.calc(s),cs.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function us(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ds(e,t){let n=1-e;return n*n*t}function fs(e,t){return 2*(1-e)*e*t}function ps(e,t){return e*e*t}function ms(e,t,n,r){return ds(e,t)+fs(e,n)+ps(e,r)}function hs(e,t){let n=1-e;return n*n*n*t}function gs(e,t){let n=1-e;return 3*n*n*e*t}function _s(e,t){return 3*(1-e)*e*e*t}function vs(e,t){return e*e*e*t}function ys(e,t,n,r,i){return hs(e,t)+gs(e,n)+_s(e,r)+vs(e,i)}var bs=class extends ts{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,r.x,i.x,a.x,o.x),ys(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xs=class extends ts{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ys(e,r.x,i.x,a.x,o.x),ys(e,r.y,i.y,a.y,o.y),ys(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ss=class extends ts{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends ts{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends ts{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ms(e,r.x,i.x,a.x),ms(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends ts{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ms(e,r.x,i.x,a.x),ms(e,r.y,i.y,a.y),ms(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Es=class extends ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(us(o,s.x,c.x,l.x,u.x),us(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Ds=Object.freeze({__proto__:null,ArcCurve:rs,CatmullRomCurve3:ls,CubicBezierCurve:bs,CubicBezierCurve3:xs,EllipseCurve:ns,LineCurve:Ss,LineCurve3:Cs,QuadraticBezierCurve:ws,QuadraticBezierCurve3:Ts,SplineCurve:Es}),Os=class extends ts{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ds[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ds[n.type]().fromJSON(n))}return this}},ks=class extends Os{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ss(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ws(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new bs(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Es([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ns(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},As=class e extends An{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=oe(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new V,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},js=class e extends As{constructor(e=1,t=1,n=4,r=8){let i=new ks;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},Ms=class e extends An{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class e extends Ms{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ps=class e extends An{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fs=class e extends An{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new U,u=new U,d=new U;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Is=class e extends An{constructor(e=new Ts(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new V,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ds[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ls=class extends gn{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new W(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Rs=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zs(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Bs(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Vs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Hs=class extends Vs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:b,endingEnd:b}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case x:i=e,o=2*t-n;break;case S:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case x:a=e,s=2*n-t;break;case S:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Us=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ws=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Us(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _:t=this.InterpolantFactoryMethodDiscrete;break;case v:t=this.InterpolantFactoryMethodLinear;break;case y:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _;case this.InterpolantFactoryMethodLinear:return v;case this.InterpolantFactoryMethodSmooth:return y}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Bs(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===y,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Gs.prototype.TimeBufferType=Float32Array,Gs.prototype.ValueBufferType=Float32Array,Gs.prototype.DefaultInterpolation=v;var Ks=class extends Gs{};Ks.prototype.ValueTypeName=`bool`,Ks.prototype.ValueBufferType=Array,Ks.prototype.DefaultInterpolation=_,Ks.prototype.InterpolantFactoryMethodLinear=void 0,Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Gs{};qs.prototype.ValueTypeName=`color`;var Js=class extends Gs{};Js.prototype.ValueTypeName=`number`;var Ys=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Xe.slerpFlat(i,0,a,c-o,a,c,s);return i}},Xs=class extends Gs{InterpolantFactoryMethodLinear(e){return new Ys(this.times,this.values,this.getValueSize(),e)}};Xs.prototype.ValueTypeName=`quaternion`,Xs.prototype.DefaultInterpolation=v,Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Gs{};Zs.prototype.ValueTypeName=`string`,Zs.prototype.ValueBufferType=Array,Zs.prototype.DefaultInterpolation=_,Zs.prototype.InterpolantFactoryMethodLinear=void 0,Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Gs{};Qs.prototype.ValueTypeName=`vector`;var $s=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ec=class extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new Et,nc=new U,rc=new U,ic=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(nc),rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rc),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ac=class extends ic{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sc=class extends An{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cc=`\\[\\]\\.:\\/`,lc=RegExp(`[\\[\\]\\.:\\/]`,`g`),uc=`[^\\[\\]\\.:\\/]`,dc=`[^`+cc.replace(`\\.`,``)+`]`,fc=`((?:WC+[\\/:])*)`.replace(`WC`,uc),pc=`(WCOD+)?`.replace(`WCOD`,dc),mc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uc),hc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uc),gc=RegExp(`^`+fc+pc+mc+hc+`$`),_c=[`material`,`materials`,`bones`,`map`],vc=class{constructor(e,t,n){let r=n||yc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lc,``)}static parseTrackName(e){let t=gc.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_c.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yc.Composite=vc,yc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yc.prototype.GetterByBindingType=[yc.prototype._getValue_direct,yc.prototype._getValue_array,yc.prototype._getValue_arrayElement,yc.prototype._getValue_toArray],yc.prototype.SetterByBindingTypeAndVersioning=[[yc.prototype._setValue_direct,yc.prototype._setValue_direct_setNeedsUpdate,yc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yc.prototype._setValue_array,yc.prototype._setValue_array_setNeedsUpdate,yc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yc.prototype._setValue_arrayElement,yc.prototype._setValue_arrayElement_setNeedsUpdate,yc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yc.prototype._setValue_fromArray,yc.prototype._setValue_fromArray_setNeedsUpdate,yc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`161`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`161`);var bc=6400,xc=24e3,Sc=5e3,Cc={POWDER:{id:`powder`,label:`COLD POWDER`,grip:.86,baseDrag:.0155,sinkDepth:.25,chatter:.08,sprayMult:1.35},PACKED:{id:`packed`,label:`WIND PACK`,grip:.96,baseDrag:.0085,sinkDepth:.09,chatter:.24,sprayMult:.72},CRUST:{id:`crust`,label:`WIND CRUST`,grip:.76,baseDrag:.0068,sinkDepth:.05,chatter:.56,sprayMult:.42},ICE:{id:`ice`,label:`BLUE ICE`,grip:.42,baseDrag:.0038,sinkDepth:.015,chatter:.95,sprayMult:.16},GRANITE:{id:`granite`,label:`EXPOSED GRANITE`,grip:.28,baseDrag:.024,sinkDepth:0,chatter:1.25,sprayMult:.06},CORN:{id:`corn`,label:`SPRING CORN`,grip:.92,baseDrag:.0105,sinkDepth:.08,chatter:.18,sprayMult:.6}};function wc(e,t,n,r,i,a){let o=n*r,s=new Int32Array(o),c=0,l=a&&a.length>0?a[0]:-1;for(let t=0;t<r;t++){let r=t*n;for(let i=0;i<n;i++){let o=r+i,u;if(o===0)u=0;else if(t===0)u=s[o-1];else if(i===0)u=s[o-n];else{let e=s[o-1],t=s[o-n],r=s[o-n-1],i=e<t?e:t,a=e>t?e:t;u=r>=a?i:r<=i?a:e+t-r}let d;o===l?(d=a[c+1],c+=2,l=c<a.length?a[c]:-1):d=e[o*4]-128,s[o]=u+d}}let u=new Uint8Array(o*4);for(let e=0;e<o;e++){let n=s[e]*i;n<0?n=0:n>65535&&(n=65535);let r=e*4;u[r]=n>>8,u[r+1]=n&255,u[r+2]=t[r],u[r+3]=255}return{data:u,width:n,height:r}}async function Tc(e,t){let[n,r]=await Promise.all([Ec(`${t}/${e.res}`),Ec(`${t}/${e.ao}`)]);return wc(n.data,r.data,n.width,n.height,e.step,e.esc)}function Ec(e){return new Promise((t,n)=>{let r=new Image;e.startsWith(`data:`)||(r.crossOrigin=`anonymous`),r.onload=()=>{let e=document.createElement(`canvas`);e.width=r.width,e.height=r.height;let n=e.getContext(`2d`,{willReadFrequently:!0});n.drawImage(r,0,0);let i=n.getImageData(0,0,r.width,r.height).data;t({img:r,data:i,width:r.width,height:r.height})},r.onerror=t=>n(Error(`Failed to load ${e.slice(0,64)}: ${t?.message||t}`)),r.src=e})}function Dc(e,n,r,i=o,a=t){let s=new Ao(e,n,r,m,l);return s.minFilter=i,s.magFilter=i,s.wrapS=a,s.wrapT=a,s.generateMipmaps=!1,s.flipY=!1,s.colorSpace=``,s.needsUpdate=!0,s}function Oc(t,n=!1){return new Promise((r,i)=>{let a=new Image;t.startsWith(`data:`)||(a.crossOrigin=`anonymous`),a.onload=()=>{let t=new We(a);t.wrapS=e,t.wrapT=e,t.minFilter=c,t.magFilter=o,t.anisotropy=8,t.colorSpace=n?D:``,t.needsUpdate=!0,r(t)},a.onerror=e=>i(Error(`Failed to load texture ${t.slice(0,64)}: ${e?.message||e}`)),a.src=t})}function kc(e,t,n,r){let i=Math.sin(e*.047+t*.029)*Math.cos(e*.023-t*.051),a=Math.sin(e*.115-t*.088+1.3)*Math.cos(e*.072+t*.131-.7),o=Math.sin(e*.24+t*.195-2.1)*Math.sin(e*.18-t*.27+.5),s=Math.sin((e*.74+t*.67)*.082+i*1.4)*.68,c=Math.min(1,Math.max(0,(n-.08)/.45)),l=Math.min(1,Math.max(0,(n-.78)/.45)),u=(.55+.45*r)*(.45+.55*c)*(1-l*.45),d=l*(Math.abs(a)*1.65+o*.55);return(i*1.35+s*.85+a*.42+o*.14)*u+d}function Ac(e,t,n){if(n<=.72)return 0;let r=Math.min(1,Math.max(0,(n-.72)/.55));return(1-Math.abs(Math.sin(e*.019+t*.014)*Math.cos(e*.012-t*.023))-.5)*4.5*r}var jc=class{constructor(){this.meta=null,this.coreSize=1024,this.outerSize=512,this.coreElev=null,this.coreAO=null,this.corePowder=null,this.coreCurv=null,this.textures={}}async load(e=`./assets`){let n=async e=>{let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status} loading ${e}`);return t.json()},[i,a]=await Promise.all([n(`${e}/chamonix_meta.json`),n(`${e}/dem_packed.json`)]),s=t=>`${e}/${t}`,[c,l,u,d,f,p,m,h,g,_,v,y,b,x]=await Promise.all([Tc(a.core_dem,e),Ec(s(`core_aux1.webp`)),Ec(s(`core_aux2.webp`)),Tc(a.outer_dem,e),Ec(s(`outer_aux1.webp`)),Ec(s(`outer_aux2.webp`)),Oc(s(`granite_albedo.webp`),!0),Oc(s(`granite_normal.webp`),!1),Oc(s(`snow_normal.webp`),!1),Oc(s(`snow_cavity.webp`),!1),Oc(s(`ice_normal.webp`),!1),Oc(s(`powder_puff.webp`),!1),Oc(s(`spruce_bough.webp`),!0),Oc(s(`ski_topsheet.webp`),!0)]);this.meta=i,this.coreSize=c.width,this.outerSize=d.width;let S=this.coreSize;this.coreElev=new Float32Array(S*S),this.coreAO=new Float32Array(S*S),this.corePowder=new Float32Array(S*S),this.coreCurv=new Float32Array(S*S);let C=c.data,w=l.data,T=u.data;for(let e=0;e<S*S;e++){let t=e*4,n=C[t],r=C[t+1];this.coreElev[e]=(n*256+r)/65535*Sc,this.coreAO[e]=C[t+2]/255,this.corePowder[e]=w[t]/255,this.coreCurv[e]=T[t+2]/255}let E=this.outerSize;this.outerElev=new Float32Array(E*E);let D=d.data;for(let e=0;e<E*E;e++){let t=e*4;this.outerElev[e]=(D[t]*256+D[t+1])/65535*Sc}return this.textures={coreDem:Dc(new Uint8Array(c.data),S,S,r),coreAux1:Dc(new Uint8Array(l.data),S,S,o),coreAux2:Dc(new Uint8Array(u.data),S,S,o),outerDem:Dc(new Uint8Array(d.data),E,E,r),outerAux1:Dc(new Uint8Array(f.data),E,E,o),outerAux2:Dc(new Uint8Array(p.data),E,E,o),graniteAlbedo:m,graniteNormal:h,snowNormal:g,snowCavity:_,iceNormal:v,powderPuff:y,spruceBough:b,skiTopsheet:x},y.wrapS=t,y.wrapT=t,b.wrapS=t,b.wrapT=t,x.wrapS=t,x.wrapT=t,this}sampleRawDEM(e,t){let n=this.coreSize,r=(e+bc)/(2*bc)*(n-1),i=(t+bc)/(2*bc)*(n-1);if(r>=0&&r<=n-1&&i>=0&&i<=n-1){let e=Math.min(n-2,Math.max(0,Math.floor(r))),t=Math.min(n-2,Math.max(0,Math.floor(i))),a=r-e,o=i-t,s=t*n+e,c=(t+1)*n+e,l=this.coreElev[s],u=this.coreElev[s+1],d=this.coreElev[c],f=this.coreElev[c+1];return{elev:(l*(1-a)+u*a)*(1-o)+(d*(1-a)+f*a)*o,ao:(this.coreAO[s]*(1-a)+this.coreAO[s+1]*a)*(1-o)+(this.coreAO[c]*(1-a)+this.coreAO[c+1]*a)*o,powder:(this.corePowder[s]*(1-a)+this.corePowder[s+1]*a)*(1-o)+(this.corePowder[c]*(1-a)+this.corePowder[c+1]*a)*o,curv:(this.coreCurv[s]*(1-a)+this.coreCurv[s+1]*a)*(1-o)+(this.coreCurv[c]*(1-a)+this.coreCurv[c+1]*a)*o,inCore:!0}}let a=this.outerSize,o=Math.min(a-1.001,Math.max(0,(e+xc)/(2*xc)*(a-1))),s=Math.min(a-1.001,Math.max(0,(t+xc)/(2*xc)*(a-1))),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*a+c,p=(l+1)*a+c;return{elev:(this.outerElev[f]*(1-u)+this.outerElev[f+1]*u)*(1-d)+(this.outerElev[p]*(1-u)+this.outerElev[p+1]*u)*d,ao:.7,powder:.5,curv:.5,inCore:!1}}sampleHeight(e,t){let n=this.sampleRawDEM(e,t);if(!n.inCore)return n.elev;let r=(this.sampleRawDEM(e+8,t).elev-this.sampleRawDEM(e-8,t).elev)/16,i=(this.sampleRawDEM(e,t+8).elev-this.sampleRawDEM(e,t-8).elev)/16,a=Math.hypot(r,i);return n.elev+kc(e,t,a,n.powder)+Ac(e,t,a)}sampleTerrain(e,t){let n=this.sampleRawDEM(e,t),r=(this.sampleRawDEM(e+8,t).elev-this.sampleRawDEM(e-8,t).elev)/16,i=(this.sampleRawDEM(e,t+8).elev-this.sampleRawDEM(e,t-8).elev)/16,a=Math.hypot(r,i),o=n.elev+(n.inCore?kc(e,t,a,n.powder)+Ac(e,t,a):0),s=1.1,c=this.sampleHeight(e-s,t),l=this.sampleHeight(e+s,t),u=this.sampleHeight(e,t-s),d=this.sampleHeight(e,t+s),f=(l-c)/(2*s),p=(d-u)/(2*s),m=1/Math.sqrt(f*f+1+p*p),h=-f*m,g=m,_=-p*m,v=Math.acos(Math.min(1,Math.max(0,g))),y=v*180/Math.PI,b,x=_>.25;return b=y>48||y>43&&n.curv>.62?Cc.GRANITE:y>37.5&&n.curv>.58&&o>2350?Cc.ICE:n.curv>.63&&n.powder<.42?Cc.CRUST:o<1850&&x?Cc.CORN:n.powder>.48&&o>1950?Cc.POWDER:Cc.PACKED,{y:o,rawY:n.elev,nx:h,ny:g,nz:_,gx:f,gz:p,slopeRad:v,slopeDeg:y,ao:n.ao,powder:n.powder,curv:n.curv,surface:b}}},Mc=[{id:`afternoon`,name:`15:30 ALPINE SUN`,subtitle:`Crisp low-raking SW sun · deep cobalt shadows`,azDeg:218,elDeg:21,sunColor:new W(1,.91,.78),sunIntensity:2.15,skyZenith:new W(.018,.068,.28),skyHorizon:new W(.38,.54,.78),shadowSkyColor:new W(.32,.48,.78),shadowFillStrength:.64,groundBounceColor:new W(.46,.56,.74),sssColor:new W(.14,.48,.9),fogColor:new W(.42,.57,.78),fogDensity:46e-6,valleyCloudAlt:1480,valleyCloudDensity:.68,cloudShadowStrength:.44,cloudCoverage:.24,snowfallRate:.1,exposure:.72,sparkleIntensity:3.4,horizonBlend:[0,0,1,0]},{id:`morning`,name:`09:15 CRISP MORNING`,subtitle:`Sharp eastern raking light · long blue valley shadows`,azDeg:112,elDeg:19,sunColor:new W(1,.89,.74),sunIntensity:2.05,skyZenith:new W(.015,.062,.27),skyHorizon:new W(.42,.56,.78),shadowSkyColor:new W(.3,.46,.78),shadowFillStrength:.6,groundBounceColor:new W(.44,.54,.72),sssColor:new W(.12,.46,.92),fogColor:new W(.45,.58,.76),fogDensity:52e-6,valleyCloudAlt:1580,valleyCloudDensity:.82,cloudShadowStrength:.36,cloudCoverage:.2,snowfallRate:.08,exposure:.76,sparkleIntensity:3.8,horizonBlend:[1,0,0,0]},{id:`noon`,name:`12:30 HIGH NOON`,subtitle:`High-altitude sapphire zenith · vivid diamond dust`,azDeg:162,elDeg:38,sunColor:new W(1,.96,.9),sunIntensity:2.18,skyZenith:new W(.012,.048,.23),skyHorizon:new W(.34,.52,.8),shadowSkyColor:new W(.29,.48,.8),shadowFillStrength:.6,groundBounceColor:new W(.48,.58,.76),sssColor:new W(.12,.52,.94),fogColor:new W(.39,.56,.8),fogDensity:36e-6,valleyCloudAlt:1360,valleyCloudDensity:.38,cloudShadowStrength:.3,cloudCoverage:.14,snowfallRate:.05,exposure:.66,sparkleIntensity:4.2,horizonBlend:[0,1,0,0]},{id:`alpenglow`,name:`17:35 ALPENGLOW`,subtitle:`Low amber-rose west sun · deep indigo twilight`,azDeg:258,elDeg:10.5,sunColor:new W(1,.48,.26),sunIntensity:2.45,skyZenith:new W(.02,.04,.16),skyHorizon:new W(.76,.42,.34),shadowSkyColor:new W(.11,.19,.48),shadowFillStrength:.4,groundBounceColor:new W(.2,.24,.4),sssColor:new W(.18,.38,.84),fogColor:new W(.4,.35,.5),fogDensity:58e-6,valleyCloudAlt:1620,valleyCloudDensity:.78,cloudShadowStrength:.32,cloudCoverage:.32,snowfallRate:.06,exposure:.86,sparkleIntensity:3,horizonBlend:[0,0,0,1]},{id:`storm`,name:`ALPINE SQUALL`,subtitle:`Flat overcast light · driving snow & low visibility`,azDeg:218,elDeg:24,sunColor:new W(.7,.78,.88),sunIntensity:.55,skyZenith:new W(.18,.23,.31),skyHorizon:new W(.4,.46,.54),shadowSkyColor:new W(.28,.35,.46),shadowFillStrength:.76,groundBounceColor:new W(.32,.38,.46),sssColor:new W(.24,.46,.72),fogColor:new W(.46,.52,.6),fogDensity:56e-5,valleyCloudAlt:2250,valleyCloudDensity:.94,cloudShadowStrength:.14,cloudCoverage:.92,snowfallRate:1,exposure:.9,sparkleIntensity:.15,horizonBlend:[0,0,1,0]}];function Nc(e){let t=B.degToRad(e.azDeg),n=B.degToRad(e.elDeg),r=Math.cos(n);return new U(Math.sin(t)*r,Math.sin(n),-Math.cos(t)*r).normalize()}function Pc(){let e=new Ps(42e3,48,32),t={uSunDir:{value:new U(.4,.5,.5)},uSunColor:{value:new W(1,.94,.85)},uZenith:{value:new W(.055,.145,.42)},uHorizon:{value:new W(.56,.72,.9)},uTime:{value:0},uCloudCov:{value:.28},uStorm:{value:0}},n=new K(e,new ir({side:1,depthWrite:!1,depthTest:!0,uniforms:t,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform float uTime;
      uniform float uCloudCov;
      uniform float uStorm;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.52;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 5; i++) {
          v += amp * vnoise(p);
          p = rot * p * 2.04 + vec2(13.1, 7.7);
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float el = clamp(d.y, -0.15, 1.0);
        float tGrad = pow(max(0.0, el), 0.52);

        // High-altitude Mont Blanc sky: deep cobalt-navy overhead, crisp glacial horizon
        vec3 col = mix(uHorizon, uZenith, tGrad);

        // Subtle Rayleigh horizon warm-silver scatter band near sun azimuth
        // Smooth physical angular solar core + dual Mie corona (eliminates wide-FOV perspective oval distortion!)
        vec3 sunN = normalize(uSunDir);
        float sunCos = clamp(dot(d, sunN), -1.0, 1.0);
        float sunAng = acos(sunCos); // true spherical radians from solar center
        float mieWide = pow(max(0.0, sunCos), 5.5) * (1.0 - max(0.0, el) * 0.62);
        float mieMid  = exp(-sunAng * 10.5);
        float mieCore = exp(-sunAng * 38.0);
        float sunDisk = (1.0 - smoothstep(0.011, 0.022, sunAng)) * 0.85 + exp(-sunAng * sunAng * 6800.0);

        float clearFactor = 1.0 - uStorm * 0.88;
        col += uSunColor * (0.26 * mieWide + 0.42 * mieMid + 1.15 * mieCore) * clearFactor;
        col += mix(uSunColor, vec3(1.0, 0.99, 0.96), 0.55) * 4.4 * sunDisk * clearFactor;

        // Below horizon fill (matches valley fog smoothly)
        if (d.y < 0.0) {
          col = mix(uHorizon, uHorizon * 0.68, clamp(-d.y * 4.5, 0.0, 1.0));
        }

        // Two-layer parallax alpine clouds:
        //  1) High wispy jetstream cirrus veil
        //  2) Mid-altitude volumetric orographic lenticular / cumulus billows wrapping Mont Blanc ridges with 3-tap self-shadowing!
        if (d.y > 0.012) {
          vec2 windDir = vec2(0.0085, 0.0032);
          float horFade = smoothstep(0.012, 0.14, d.y);
          vec2 sunStep = normalize(sunN.xz + vec2(1e-4));

          // Layer 1: High thin alpine cirrus streaks
          vec2 uvHi = d.xz / (d.y + 0.18);
          float hiF = fbm(uvHi * vec2(1.4, 0.55) + windDir * uTime * 1.15);
          float hiStreak = fbm(uvHi * vec2(3.1, 1.2) - windDir * uTime * 0.4 + vec2(hiF * 0.75, 0.0));
          float cirrusMask = smoothstep(mix(0.66, 0.34, uCloudCov), mix(0.92, 0.68, uCloudCov), hiF * 0.6 + hiStreak * 0.4) * horFade * smoothstep(0.02, 0.25, d.y);
          vec3 cirrusCol = mix(uHorizon * 1.25, vec3(0.98, 0.97, 0.99) * (0.55 + 0.45 * uSunColor), 0.72) + uSunColor * 0.32 * mieWide * clearFactor;
          col = mix(col, cirrusCol, cirrusMask * mix(0.42, 0.68, uStorm));

          // Layer 2: Volumetric sunlit orographic cumulus/lenticular billows with 3-tap sun-direction optical depth
          vec2 uv = d.xz / (d.y + 0.11);
          vec2 wind = windDir * uTime;
          float w = fbm(uv * vec2(0.72, 1.32) + wind);
          float c2 = fbm(uv * vec2(1.95, 0.92) - wind * 0.55 + vec2(w * 0.88, -w * 0.48));
          float baseDens = w * 0.62 + c2 * 0.44;
          float thresh = mix(0.64, 0.26, uCloudCov);
          float cloudMask = smoothstep(thresh, thresh + 0.25, baseDens) * horFade;

          if (cloudMask > 0.005) {
            // 3-tap directional optical depth march toward sun for soft volumetric silver-lining rims & sculpted undersides
            float s1 = fbm((uv + sunStep * 0.045) * vec2(0.72, 1.32) + wind);
            float s2 = fbm((uv + sunStep * 0.105) * vec2(0.72, 1.32) + wind);
            float s3 = fbm((uv + sunStep * 0.190) * vec2(0.72, 1.32) + wind);
            float depthOcc = clamp((s1 * 0.48 + s2 * 0.34 + s3 * 0.18) - thresh * 0.72, 0.0, 0.95);
            float lit = clamp(exp(-depthOcc * 2.8) * 0.92 + (w - s1) * 1.85 + 0.18, 0.0, 1.15);
            // Warm alpenglow/sunset under-bounce along sunlit cloud fringes
            float powderPhase = (1.0 - exp(-cloudMask * 2.4)) * pow(max(0.0, sunCos), 3.0) * clearFactor;
            vec3 cloudDark = mix(uZenith * 1.40 + vec3(0.22, 0.27, 0.37), vec3(0.30, 0.35, 0.43), uStorm);
            vec3 cloudLit = mix(vec3(0.95, 0.97, 1.0) * (0.58 + 0.42 * uSunColor), uSunColor * 1.38, 0.36 + 0.38 * mieWide);
            vec3 cloudCol = mix(cloudDark, cloudLit, clamp(lit * (1.0 - uStorm * 0.55) + 0.12, 0.0, 1.0));
            // Crisp Mie silver-lining halo on cloud edges backlit by the alpine sun
            float silverRim = (1.0 - cloudMask * 0.62) * (0.48 * pow(max(0.0, sunCos), 8.0) + 0.35 * powderPhase) * clearFactor;
            cloudCol += uSunColor * silverRim;
            col = mix(col, cloudCol, cloudMask * mix(0.78, 0.95, uStorm));
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}));n.frustumCulled=!1,n.renderOrder=-100;let r=new wr(52e3,52e3,1,1);r.rotateX(-Math.PI/2);let i={uTime:{value:0},uSunDir:{value:new U(.4,.5,.5)},uSunColor:{value:new W(1,.94,.85)},uShadowColor:{value:new W(.38,.52,.72)},uDensity:{value:.62},uTwilight:{value:0},uCamPos:{value:new U}},a=new K(r,new ir({transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:i,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShadowColor;
      uniform float uDensity;
      uniform float uTwilight;
      uniform vec3 uCamPos;
      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.5);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.4) * 0.30 + vnoise(p * 4.31 - 3.9) * 0.15;
      }

      void main() {
        vec2 p = vWorldPos.xz * 0.00042 + vec2(uTime * 0.004, uTime * 0.0018);
        float n = fbm(p);
        float n2 = fbm(p + normalize(uSunDir.xz + vec2(1e-4)) * 0.14);
        float dist = length(vWorldPos.xz - uCamPos.xz);
        // Only softly appear in the deep valley (>700m away or when well below skier)
        float aboveFade = smoothstep(80.0, 380.0, uCamPos.y - vWorldPos.y);
        float distFade = smoothstep(550.0, 2600.0, dist) * (1.0 - smoothstep(18000.0, 25000.0, dist));
        float billow = smoothstep(mix(0.32, 0.44, uTwilight), 0.80, n);
        float lit = clamp((n - n2) * 3.2 + 0.62, 0.0, 1.0);
        vec3 col = mix(uShadowColor * 1.15, vec3(0.95, 0.97, 1.0) * (0.5 + 0.5 * uSunColor), lit);
        // Warm upward light-pollution underglow illuminating thin evening mist above Chamonix / Arve valley!
        if (uTwilight > 0.02) {
          float dCham = length(vWorldPos.xz - vec2(-2759.0, -5001.0));
          float dBoss = length(vWorldPos.xz - vec2(-3900.0, -3600.0));
          float dHouch = length(vWorldPos.xz - vec2(-5200.0, -2500.0));
          float dPraz = length(vWorldPos.xz - vec2(-1750.0, -5850.0));
          float townHalo = exp(-dCham * dCham / 1.9e6) * 1.15
                         + exp(-dBoss * dBoss / 1.1e6) * 0.72
                         + exp(-dHouch * dHouch / 1.2e6) * 0.68
                         + exp(-dPraz * dPraz / 0.9e6) * 0.55;
          col += vec3(1.0, 0.34, 0.03) * min(townHalo, 1.35) * uTwilight * (0.28 + 0.42 * (1.0 - billow));
        }
        // Softly part clouds over twilight valley floor so glowing Chamonix lights glimmer through mist!
        float alpha = billow * uDensity * mix(1.0, 0.44, uTwilight) * distFade * aboveFade * 0.68;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}));return a.position.set(0,1460,0),a.renderOrder=2,{skyMesh:n,valleyCloudMesh:a,update(e,r,o,s){n.position.copy(e),t.uSunDir.value.copy(o),t.uSunColor.value.copy(r.sunColor),t.uZenith.value.copy(r.skyZenith),t.uHorizon.value.copy(r.skyHorizon),t.uTime.value=s,t.uCloudCov.value=r.cloudCoverage,t.uStorm.value=+(r.id===`storm`),a.position.y=r.valleyCloudAlt,i.uTime.value=s,i.uSunDir.value.copy(o),i.uSunColor.value.copy(r.sunColor),i.uShadowColor.value.copy(r.shadowSkyColor),i.uDensity.value=r.valleyCloudDensity,i.uTwilight.value=r.id===`alpenglow`?1:r.id===`morning`?.18:0,i.uCamPos.value.copy(e)}}}var Fc=class{constructor(e,t=64,n=1536,r=360,i=1024){this.renderer=e,this.worldSpan=t,this.res=n,this.originX=0,this.originZ=0,this.macroSpan=r,this.macroRes=i,this.macroOriginX=0,this.macroOriginZ=0,this.initialized=!1;let a={minFilter:o,magFilter:o,format:m,type:l,depthBuffer:!1,stencilBuffer:!1};this.rtA=new qe(n,n,a),this.rtB=new qe(n,n,a),this.macroA=new qe(i,i,a),this.macroB=new qe(i,i,a),this.orthoCam=new Pr(-1,1,1,-1,0,1);let s=new wr(2,2);this.copyMat=new ir({depthTest:!1,depthWrite:!1,uniforms:{uPrev:{value:null},uShiftUV:{value:new V(0,0)},uDecay:{value:0}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D uPrev;
        uniform vec2 uShiftUV;
        uniform float uDecay;
        varying vec2 vUv;
        void main() {
          vec2 srcUv = vUv + uShiftUV;
          if (srcUv.x < 0.002 || srcUv.x > 0.998 || srcUv.y < 0.002 || srcUv.y > 0.998) {
            gl_FragColor = vec4(0.0);
            return;
          }
          vec4 c = texture2D(uPrev, srcUv);
          c.rgb = max(vec3(0.0), c.rgb - vec3(uDecay));
          gl_FragColor = c;
        }
      `}),this.copyScene=new ko,this.copyScene.add(new K(s,this.copyMat)),this.twinMat=new ir({depthTest:!1,depthWrite:!1,uniforms:{uPrev:{value:null},uLA:{value:new V},uLB:{value:new V},uRA:{value:new V},uRB:{value:new V},uSingleMode:{value:0},uRadiusUV:{value:.002},uDepth:{value:.85},uBerm:{value:.72},uIceGlint:{value:.65},uSkewSide:{value:0}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D uPrev;
        uniform vec2 uLA, uLB, uRA, uRB;
        uniform float uSingleMode;
        uniform float uRadiusUV;
        uniform float uDepth;
        uniform float uBerm;
        uniform float uIceGlint;
        uniform float uSkewSide;
        varying vec2 vUv;

        void evalCapsule(vec2 uv, vec2 a, vec2 b, float r, out float tr, out float bm, out float gl) {
          vec2 ab = b - a;
          float ab2 = dot(ab, ab);
          float t = ab2 > 1e-10 ? clamp(dot(uv - a, ab) / ab2, 0.0, 1.0) : 0.0;
          vec2 diff = uv - (a + ab * t);
          float dist = length(diff);
          vec2 dir = ab2 > 1e-10 ? normalize(ab) : vec2(0.0, 1.0);
          vec2 perp = vec2(-dir.y, dir.x);
          float side = dot(diff, perp);

          // Anti-aliased U-trench profile (edge feather guaranteed >= 2.2 texels wide to eliminate Nyquist diagonal scallops!)
          float aa = max(r * 0.48, 0.00145);
          tr = smoothstep(r + aa, max(0.0, r - aa * 0.75), dist) * uDepth;
          // Smooth flanking snow berm strictly OUTSIDE trench wall (preserves crisp untouched snow rib between parallel skis!)
          float bermCenter = r + aa * 1.45;
          float bermW = max(r * 0.72, 0.0018);
          float bermRing = exp(-pow((dist - bermCenter) / bermW, 2.0));
          float sideBoost = clamp(1.0 + sign(side) * uSkewSide * 0.72, 0.40, 1.72);
          bm = bermRing * uBerm * sideBoost * (1.0 - smoothstep(r + aa * 0.5, max(0.0, r - aa * 0.5), dist));
          gl = smoothstep(r + aa * 0.5, max(0.0, r * 0.15), dist) * uIceGlint;
        }

        void main() {
          vec4 prev = texture2D(uPrev, vUv);
          float r = max(uRadiusUV, 0.0005);
          float trL, bmL, glL;
          evalCapsule(vUv, uLA, uLB, r, trL, bmL, glL);
          float tr = trL, bm = bmL, gl = glL;
          if (uSingleMode < 0.5) {
            float trR, bmR, glR;
            evalCapsule(vUv, uRA, uRB, r, trR, bmR, glR);
            tr = max(trL, trR);
            // Center snow ridge between both skis piles slightly crisp & bright!
            bm = clamp(max(bmL, bmR) + min(bmL, bmR) * 0.35, 0.0, 1.0);
            gl = max(glL, glR);
          }
          float outR = max(prev.r, tr);
          float outG = clamp(max(prev.g, bm) * (1.0 - outR * 0.78), 0.0, 1.0);
          float outB = max(prev.b, gl);
          gl_FragColor = vec4(outR, outG, outB, max(prev.a, max(outR, outG)));
        }
      `}),this.stampScene=new ko,this.stampScene.add(new K(s,this.twinMat))}get texture(){return this.rtA.texture}get macroTexture(){return this.macroA.texture}reset(e,t){this.originX=e,this.originZ=t,this.macroOriginX=e,this.macroOriginZ=t,this.initialized=!0;let n=this.renderer.getRenderTarget();this.renderer.setClearColor(0,0);for(let e of[this.rtA,this.rtB,this.macroA,this.macroB])this.renderer.setRenderTarget(e),this.renderer.clear(!0,!1,!1);this.renderer.setRenderTarget(n)}worldToUV(e,t){return[(e-this.originX)/this.worldSpan+.5,(t-this.originZ)/this.worldSpan+.5]}worldToMacroUV(e,t){return[(e-this.macroOriginX)/this.macroSpan+.5,(t-this.macroOriginZ)/this.macroSpan+.5]}recenterIfNeeded(e,t,n=0){if(!this.initialized){this.reset(e,t);return}let r=e-this.originX,i=t-this.originZ;if(Math.hypot(r,i)>=7||n>1e-5){let e=this.worldSpan/this.res,t=Math.round(r/e)*e,a=Math.round(i/e)*e;if(t!==0||a!==0||n>1e-5){let e=t/this.worldSpan,r=a/this.worldSpan;this.originX+=t,this.originZ+=a;let i=this.renderer.getRenderTarget();this.copyMat.uniforms.uPrev.value=this.rtA.texture,this.copyMat.uniforms.uShiftUV.value.set(e,r),this.copyMat.uniforms.uDecay.value=n,this.renderer.setRenderTarget(this.rtB),this.renderer.render(this.copyScene,this.orthoCam),this.renderer.setRenderTarget(i);let o=this.rtA;this.rtA=this.rtB,this.rtB=o}}let a=e-this.macroOriginX,o=t-this.macroOriginZ;if(Math.hypot(a,o)>=48||n>1e-5){let e=this.macroSpan/this.macroRes,t=Math.round(a/e)*e,r=Math.round(o/e)*e;if(t!==0||r!==0||n>1e-5){this.macroOriginX+=t,this.macroOriginZ+=r;let e=this.renderer.getRenderTarget();this.copyMat.uniforms.uPrev.value=this.macroA.texture,this.copyMat.uniforms.uShiftUV.value.set(t/this.macroSpan,r/this.macroSpan),this.copyMat.uniforms.uDecay.value=n*.5,this.renderer.setRenderTarget(this.macroB),this.renderer.render(this.copyScene,this.orthoCam),this.renderer.setRenderTarget(e);let i=this.macroA;this.macroA=this.macroB,this.macroB=i}}}stampTwinSkis(e,t,n,r,i,a,o,s=.65,c=0){if(!this.initialized)return;let l=this.renderer.getRenderTarget(),u=this.twinMat.uniforms,[d,f]=this.worldToUV(e[0],e[1]),[p,m]=this.worldToUV(t[0],t[1]),[h,g]=this.worldToUV(n[0],n[1]),[_,v]=this.worldToUV(r[0],r[1]);if(!(Math.max(d,p,h,_)<-.05||Math.min(d,p,h,_)>1.05)){u.uPrev.value=this.rtA.texture,u.uLA.value.set(d,f),u.uLB.value.set(p,m),u.uRA.value.set(h,g),u.uRB.value.set(_,v),u.uSingleMode.value=0,u.uRadiusUV.value=i/this.worldSpan,u.uDepth.value=a,u.uBerm.value=o,u.uIceGlint.value=s,u.uSkewSide.value=c,this.renderer.setRenderTarget(this.rtB),this.renderer.render(this.stampScene,this.orthoCam);let e=this.rtA;this.rtA=this.rtB,this.rtB=e}let[y,b]=this.worldToMacroUV(e[0],e[1]),[x,S]=this.worldToMacroUV(t[0],t[1]),[C,w]=this.worldToMacroUV(n[0],n[1]),[T,E]=this.worldToMacroUV(r[0],r[1]);if(!(Math.max(y,x,C,T)<-.05||Math.min(y,x,C,T)>1.05)){u.uPrev.value=this.macroA.texture,u.uLA.value.set(y,b),u.uLB.value.set(x,S),u.uRA.value.set(C,w),u.uRB.value.set(T,E),u.uSingleMode.value=0,u.uRadiusUV.value=Math.max(i*1.4,.36)/this.macroSpan,u.uDepth.value=a,u.uBerm.value=o*.92,u.uIceGlint.value=s*.85,u.uSkewSide.value=c,this.renderer.setRenderTarget(this.macroB),this.renderer.render(this.stampScene,this.orthoCam);let e=this.macroA;this.macroA=this.macroB,this.macroB=e}this.renderer.setRenderTarget(l)}stampPoleDimple(e,t,n=.14,r=.58){this.initialized&&this.stampCapsule(e,t,e+.02,t+.02,n,r,r*.72,.25,0,!1)}stampCapsule(e,t,n,r,i,a,o,s=.6,c=0,l=!0){if(!this.initialized)return;let u=this.renderer.getRenderTarget(),d=this.twinMat.uniforms,[f,p]=this.worldToUV(e,t),[m,h]=this.worldToUV(n,r);if(!(Math.max(f,m)<-.05||Math.min(f,m)>1.05||Math.max(p,h)<-.05||Math.min(p,h)>1.05)){d.uPrev.value=this.rtA.texture,d.uLA.value.set(f,p),d.uLB.value.set(m,h),d.uSingleMode.value=1,d.uRadiusUV.value=i/this.worldSpan,d.uDepth.value=a,d.uBerm.value=o,d.uIceGlint.value=s,d.uSkewSide.value=c,this.renderer.setRenderTarget(this.rtB),this.renderer.render(this.stampScene,this.orthoCam);let e=this.rtA;this.rtA=this.rtB,this.rtB=e}if(l){let[l,u]=this.worldToMacroUV(e,t),[f,p]=this.worldToMacroUV(n,r);if(!(Math.max(l,f)<-.05||Math.min(l,f)>1.05||Math.max(u,p)<-.05||Math.min(u,p)>1.05)){d.uPrev.value=this.macroA.texture,d.uLA.value.set(l,u),d.uLB.value.set(f,p),d.uSingleMode.value=1,d.uRadiusUV.value=Math.max(i,.42)/this.macroSpan,d.uDepth.value=a,d.uBerm.value=o*.85,d.uIceGlint.value=s,d.uSkewSide.value=c,this.renderer.setRenderTarget(this.macroB),this.renderer.render(this.stampScene,this.orthoCam);let e=this.macroA;this.macroA=this.macroB,this.macroB=e}}this.renderer.setRenderTarget(u)}},Ic=`
const float CORE_HALF = ${bc.toFixed(1)};
const float OUTER_HALF = ${xc.toFixed(1)};
const float MAX_ELEV = ${Sc.toFixed(1)};

float decodeRG(vec4 t) {
  return ((t.r * 255.0 * 256.0 + t.g * 255.0) / 65535.0) * MAX_ELEV;
}

// Exact manual 4-tap bilinear decode on NearestFilter 16-bit RG height PNG (GLSL1-safe, ZERO wrap spikes!)
vec3 samplePackedDEM(sampler2D demTex, float texSize, vec2 worldXZ, float halfSpan) {
  vec2 uvf = clamp((worldXZ + halfSpan) / (2.0 * halfSpan), 0.0, 1.0) * (texSize - 1.0);
  vec2 i0 = floor(uvf);
  vec2 iMax = vec2(texSize - 1.0);
  vec2 i1 = min(i0 + vec2(1.0), iMax);
  vec2 f = fract(uvf);
  float invS = 1.0 / texSize;

  vec4 t00 = texture2D(demTex, (i0 + 0.5) * invS);
  vec4 t10 = texture2D(demTex, (vec2(i1.x, i0.y) + 0.5) * invS);
  vec4 t01 = texture2D(demTex, (vec2(i0.x, i1.y) + 0.5) * invS);
  vec4 t11 = texture2D(demTex, (i1 + 0.5) * invS);

  float h00 = decodeRG(t00);
  float h10 = decodeRG(t10);
  float h01 = decodeRG(t01);
  float h11 = decodeRG(t11);
  float h = mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
  float ao = mix(mix(t00.b, t10.b, f.x), mix(t01.b, t11.b, f.x), f.y);
  return vec3(h, ao, 1.0);
}

// Shared deterministic micro-relief matching JS microRelief() 1:1!
float microRelief(vec2 xz, float slopeMag, float powder) {
  float x = xz.x;
  float z = xz.y;
  float w1 = sin(x * 0.047 + z * 0.029) * cos(x * 0.023 - z * 0.051);
  float w2 = sin(x * 0.115 - z * 0.088 + 1.3) * cos(x * 0.072 + z * 0.131 - 0.7);
  float w3 = sin(x * 0.240 + z * 0.195 - 2.1) * sin(x * 0.180 - z * 0.270 + 0.5);
  float roller = sin((x * 0.74 + z * 0.67) * 0.082 + w1 * 1.4) * 0.68;
  float midSlope = clamp((slopeMag - 0.08) / 0.45, 0.0, 1.0);
  float steepRock = clamp((slopeMag - 0.78) / 0.45, 0.0, 1.0);
  float snowAmp = (0.55 + 0.45 * powder) * (0.45 + 0.55 * midSlope) * (1.0 - steepRock * 0.45);
  float rockRib = steepRock * (abs(w2) * 1.65 + w3 * 0.55);
  return (w1 * 1.35 + roller * 0.85 + w2 * 0.42 + w3 * 0.14) * snowAmp + rockRib;
}
`;function Lc(e,t){let n=e/2,r=e/4-2,i=[],a=[],o=new Int32Array((e+1)*(e+1)).fill(-1);for(let t=0;t<=e;t++)for(let r=0;r<=e;r++){let a=r-n,s=t-n,c=i.length/3;i.push(a,0,s),o[t*(e+1)+r]=c}for(let i=0;i<e;i++)for(let s=0;s<e;s++){let c=s-n+.5,l=i-n+.5;if(t&&Math.abs(c)<r&&Math.abs(l)<r)continue;let u=o[i*(e+1)+s],d=o[i*(e+1)+(s+1)],f=o[(i+1)*(e+1)+s],p=o[(i+1)*(e+1)+(s+1)];a.push(u,f,d),a.push(d,f,p)}let s=new An;return s.setAttribute(`position`,new G(i,3)),s.setIndex(a),s}function Rc(e=176){let t=new An,n=[],r=[],i=2*xc/e,a=bc-420;for(let t=0;t<=e;t++)for(let r=0;r<=e;r++){let e=-xc+r*i,a=-xc+t*i;n.push(e,0,a)}for(let t=0;t<e;t++)for(let n=0;n<e;n++){let o=-xc+(n+.5)*i,s=-xc+(t+.5)*i;if(Math.abs(o)<a-i&&Math.abs(s)<a-i)continue;let c=t*(e+1)+n,l=c+1,u=c+(e+1),d=u+1;r.push(c,u,l),r.push(l,u,d)}return t.setAttribute(`position`,new G(n,3)),t.setIndex(r),t}function zc(e,t){let n={uCoreDem:{value:e.textures.coreDem},uCoreAux1:{value:e.textures.coreAux1},uCoreAux2:{value:e.textures.coreAux2},uOuterDem:{value:e.textures.outerDem},uOuterAux1:{value:e.textures.outerAux1},uOuterAux2:{value:e.textures.outerAux2},uGraniteAlbedo:{value:e.textures.graniteAlbedo},uGraniteNormal:{value:e.textures.graniteNormal},uSnowNormal:{value:e.textures.snowNormal},uSnowCavity:{value:e.textures.snowCavity},uIceNormal:{value:e.textures.iceNormal},uTrackTex:{value:t.texture},uTrackOrigin:{value:new V(0,0)},uTrackSpan:{value:t.worldSpan},uTrackRes:{value:t.res},uMacroTrackTex:{value:t.macroTexture},uMacroTrackOrigin:{value:new V(0,0)},uMacroTrackSpan:{value:t.macroSpan},uMacroTrackRes:{value:t.macroRes},uAvyActive:{value:0},uAvyOrigin:{value:new V(0,0)},uAvyDir:{value:new V(0,1)},uAvyFront:{value:0},uAvyWidth:{value:26},uSunDir:{value:new U(.4,.5,.5)},uSunElev:{value:.52},uSunColor:{value:new W(1,.94,.85)},uSunIntensity:{value:3.55},uShadowSkyColor:{value:new W(.24,.43,.78)},uShadowFillStrength:{value:.78},uGroundBounceColor:{value:new W(.54,.65,.78)},uSSSColor:{value:new W(.2,.56,.94)},uFogColor:{value:new W(.62,.75,.9)},uFogDensity:{value:48e-6},uValleyCloudAlt:{value:1460},uValleyCloudDensity:{value:.62},uCloudShadowStrength:{value:.34},uSparkleIntensity:{value:2.1},uHorizonBlend:{value:new Ge(0,0,1,0)},uTime:{value:0},uCamPos:{value:new U},uStorm:{value:0},uTwilight:{value:0},uCoreSize:{value:e.coreSize},uOuterSize:{value:e.outerSize}},r=`
    precision highp float;

    uniform sampler2D uCoreDem;
    uniform sampler2D uCoreAux1;
    uniform sampler2D uCoreAux2;
    uniform sampler2D uOuterDem;
    uniform sampler2D uOuterAux1;
    uniform sampler2D uOuterAux2;
    uniform sampler2D uGraniteAlbedo;
    uniform sampler2D uGraniteNormal;
    uniform sampler2D uSnowNormal;
    uniform sampler2D uSnowCavity;
    uniform sampler2D uIceNormal;
    uniform sampler2D uTrackTex;
    uniform vec2 uTrackOrigin;
    uniform float uTrackSpan;
    uniform float uTrackRes;
    uniform sampler2D uMacroTrackTex;
    uniform vec2 uMacroTrackOrigin;
    uniform float uMacroTrackSpan;
    uniform float uMacroTrackRes;
    uniform float uAvyActive;
    uniform vec2 uAvyOrigin;
    uniform vec2 uAvyDir;
    uniform float uAvyFront;
    uniform float uAvyWidth;

    uniform vec3 uSunDir;
    uniform float uSunElev;
    uniform vec3 uSunColor;
    uniform float uSunIntensity;
    uniform vec3 uShadowSkyColor;
    uniform float uShadowFillStrength;
    uniform vec3 uGroundBounceColor;
    uniform vec3 uSSSColor;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uValleyCloudAlt;
    uniform float uValleyCloudDensity;
    uniform float uCloudShadowStrength;
    uniform float uSparkleIntensity;
    uniform vec4 uHorizonBlend;
    uniform float uTime;
    uniform vec3 uCamPos;
    uniform float uStorm;
    uniform float uTwilight;
    uniform float uCoreSize;
    uniform float uOuterSize;
    uniform vec2 uChildCenter;
    uniform float uChildHalf;
    uniform float uIsOuterMesh;

    varying vec3 vWorldPos;
    varying float vIsOuter;
    varying float vDist;

    ${Ic}

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    vec3 hash33(vec3 p) {
      p = fract(p * vec3(0.1031, 0.1030, 0.0973));
      p += dot(p, p.yxz + 33.33);
      return fract((p.xxy + p.yxx) * p.zyx);
    }

    float vnoise2(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
        mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float cloudShadowAt(vec2 xz, float t) {
      vec2 p = (xz - vec2(t * 22.0, t * 8.5)) * 0.00052;
      float n = vnoise2(p) * 0.62 + vnoise2(p * 2.15 + vec2(7.3, -4.1)) * 0.38;
      return smoothstep(0.50, 0.78, n);
    }

    // Triplanar Mont Blanc Protogine Granite albedo & normal (zero vertical cliff UV stretching!)
    void sampleTriplanarGranite(vec3 wp, vec3 wNorm, out vec3 alb, out vec3 triN) {
      vec3 blend = pow(abs(wNorm), vec3(4.0));
      blend /= max(blend.x + blend.y + blend.z, 1e-4);

      float sA = 0.022;
      float sB = 0.0055; // macro strata variation so huge cliffs never visibly tile!
      // Subtle tectonic stratification angle (authentic Mont Blanc granite bands dip ~22°)
      vec2 uvX = vec2(wp.z * sA + wp.y * 0.009, wp.y * sA);
      vec2 uvY = wp.xz * sA;
      vec2 uvZ = vec2(wp.x * sA - wp.y * 0.009, wp.y * sA);

      vec3 cX = texture2D(uGraniteAlbedo, uvX).rgb;
      vec3 cY = texture2D(uGraniteAlbedo, uvY).rgb;
      vec3 cZ = texture2D(uGraniteAlbedo, uvZ).rgb;
      vec3 cMacro = texture2D(uGraniteAlbedo, wp.xz * sB + wp.y * 0.002).rgb;
      alb = (cX * blend.x + cY * blend.y + cZ * blend.z) * (0.68 + 0.62 * cMacro);

      vec3 nX = texture2D(uGraniteNormal, uvX).xyz * 2.0 - 1.0;
      vec3 nY = texture2D(uGraniteNormal, uvY).xyz * 2.0 - 1.0;
      vec3 nZ = texture2D(uGraniteNormal, uvZ).xyz * 2.0 - 1.0;
      vec3 tX = vec3(0.0, nX.y, nX.x);
      vec3 tY = vec3(nY.x, 0.0, nY.y);
      vec3 tZ = vec3(nZ.x, nZ.y, 0.0);
      triN = normalize(wNorm + (tX * blend.x + tY * blend.y + tZ * blend.z) * 0.62);
    }

    // True 2D slope-tangent HDR diamond-dust snow crystal sparkles with subtle prismatic dispersion!
    // Wraps world coordinates via mod(wp.xz, 32.0) FIRST so IEEE fp32 hash precision NEVER collapses into diagonal stripes
    // at ±6000m across Mont Blanc, and uses two irrational rotated lattices with organic noise warp (ZERO corduroy moire!).
    vec3 snowSparkle(vec3 wp, vec3 wNorm, vec3 viewDir, vec3 sunDir, float dist) {
      if (dist > 78.0) return vec3(0.0);
      float farFade = 1.0 - smoothstep(14.0, 78.0, dist);
      float nearFade = 1.0 - smoothstep(3.5, 24.0, dist);
      vec3 hVec = normalize(sunDir + viewDir);
      // Forward sun cone boost: snow flashes brightest glancing toward the sun!
      float sunAlign = 0.36 + 0.64 * pow(max(0.0, dot(wNorm, hVec)), 2.2);

      // Wrap world XZ into small high-precision [0..32m] tile so fp32 sin/fract hash stays 100% razor-random everywhere!
      vec2 wMod = mod(wp.xz, 32.0);
      vec2 warp = vec2(vnoise2(wMod * 0.65 + vec2(3.1, 7.4)), vnoise2(wMod * 0.65 - vec2(5.2, 2.7))) * 0.22;

      // Irrational rotation matrices break all axis-aligned or slope-aligned diagonals
      mat2 rot1 = mat2(0.848, -0.530, 0.530, 0.848);
      mat2 rot2 = mat2(0.616, -0.788, 0.788, 0.616);

      // Layer 1: Mid-range crisp pinpoint ice facets (~3.8cm spacing, visible out to 78m!)
      vec2 p1 = rot1 * (wMod + warp) * 26.0;
      vec2 c1 = floor(p1);
      vec2 h1 = vec2(hash21(c1 + vec2(1.7, 9.2)), hash21(c1 + vec2(8.3, 2.8)));
      vec2 f1 = fract(p1) - (0.15 + 0.70 * h1);
      float rad1 = mix(0.20, 0.34, smoothstep(6.0, 46.0, dist));
      float dot1 = smoothstep(rad1, 0.02, length(f1));
      vec3 rnd1 = normalize(vec3(hash21(c1 + 3.1) - 0.5, 0.85 + hash21(c1 + 7.7) * 0.4, hash21(c1 + 5.9) - 0.5) * 1.25 + wNorm * 0.85);
      float gate1 = step(0.64, hash21(c1 + vec2(17.1, 13.7)));
      float g1 = pow(max(0.0, dot(rnd1, hVec)), 88.0) * gate1 * dot1;

      // Subtle optical prismatic dispersion per facet (warm-gold / crisp-white / ice-cyan crystal hues!)
      float phase1 = hash21(c1 + vec2(41.2, 19.8));
      vec3 tint1 = mix(
        mix(vec3(1.18, 0.94, 0.72), vec3(1.0, 1.04, 1.12), smoothstep(0.0, 0.55, phase1)),
        vec3(0.76, 0.96, 1.24),
        smoothstep(0.55, 1.0, phase1)
      );

      // Layer 2: Ultra-fine close-range micro-crystal diamond glints (~1.5cm spacing, crisp at 1–24m!)
      vec2 p2 = rot2 * (mod(wp.xz + vec2(11.3, 5.7), 16.0) + warp * 0.6) * 66.0;
      vec2 c2 = floor(p2);
      vec2 h2 = vec2(hash21(c2 + vec2(4.1, 6.7)), hash21(c2 + vec2(2.9, 8.1)));
      vec2 f2 = fract(p2) - (0.14 + 0.72 * h2);
      float dot2 = smoothstep(0.24, 0.02, length(f2));
      vec3 rnd2 = normalize(vec3(hash21(c2 + 11.3) - 0.5, 0.78 + hash21(c2 + 15.1) * 0.5, hash21(c2 + 23.7) - 0.5) * 1.40 + wNorm * 0.72);
      float gate2 = step(0.60, hash21(c2 + vec2(31.7, 7.3)));
      float g2 = pow(max(0.0, dot(rnd2, hVec)), 105.0) * gate2 * dot2 * nearFade;
      float phase2 = hash21(c2 + vec2(12.6, 54.1));
      vec3 tint2 = mix(vec3(1.15, 0.98, 0.78), vec3(0.80, 0.98, 1.22), phase2);

      return (tint1 * g1 * 3.1 + tint2 * g2 * 4.4) * farFade * sunAlign;
    }

    void main() {
      vec2 xz = vWorldPos.xz;
      if (uIsOuterMesh < 0.5 && (abs(xz.x) > CORE_HALF - 38.0 || abs(xz.y) > CORE_HALF - 38.0)) discard;
      if (uChildHalf > 0.0) {
        vec2 dc = abs(xz - uChildCenter);
        if (dc.x < uChildHalf && dc.y < uChildHalf) discard;
      }
      bool inCore = (uIsOuterMesh < 0.5) && (abs(xz.x) < CORE_HALF - 30.0) && (abs(xz.y) < CORE_HALF - 30.0);

      float hCenter, ao, powder, curv, hShadowAng;
      vec3 baseN;

      if (inCore) {
        vec2 uv = clamp((xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
        vec3 aux1 = texture2D(uCoreAux1, uv).rgb; // R=powder, G=horE, B=horSSE
        vec3 aux2 = texture2D(uCoreAux2, uv).rgb; // R=horSSW, G=horW, B=curv
        powder = aux1.r;
        curv = aux2.b;
        vec4 horAngles = vec4(aux1.g, aux1.b, aux2.r, aux2.g) * (3.14159265 * 0.5);
        hShadowAng = dot(horAngles, uHorizonBlend);

        // High-precision analytical gradient (DEM + microRelief)
        float epsRaw = mix(6.0, 16.0, clamp(vDist / 2500.0, 0.0, 1.0));
        vec3 c0 = samplePackedDEM(uCoreDem, uCoreSize, xz, CORE_HALF);
        float hR = samplePackedDEM(uCoreDem, uCoreSize, xz + vec2(epsRaw, 0.0), CORE_HALF).x;
        float hL = samplePackedDEM(uCoreDem, uCoreSize, xz - vec2(epsRaw, 0.0), CORE_HALF).x;
        float hS = samplePackedDEM(uCoreDem, uCoreSize, xz + vec2(0.0, epsRaw), CORE_HALF).x;
        float hN = samplePackedDEM(uCoreDem, uCoreSize, xz - vec2(0.0, epsRaw), CORE_HALF).x;
        vec2 rawGrad = vec2(hR - hL, hS - hN) / (2.0 * epsRaw);
        float rawSlope = length(rawGrad);

        // Add exact analytical micro-relief gradient near camera (fades gracefully at far massif)
        float microW = 1.0 - smoothstep(260.0, 1800.0, vDist);
        vec2 mGrad = vec2(0.0);
        if (microW > 0.01) {
          float me = 0.75;
          float mR = microRelief(xz + vec2(me, 0.0), rawSlope, powder);
          float mL = microRelief(xz - vec2(me, 0.0), rawSlope, powder);
          float mS = microRelief(xz + vec2(0.0, me), rawSlope, powder);
          float mN = microRelief(xz - vec2(0.0, me), rawSlope, powder);
          mGrad = vec2(mR - mL, mS - mN) / (2.0 * me) * microW;
        }
        vec2 grad = rawGrad + mGrad;
        baseN = normalize(vec3(-grad.x, 1.0, -grad.y));
        hCenter = c0.x;
        ao = c0.y;
      } else {
        vec2 uv = clamp((xz + OUTER_HALF) / (2.0 * OUTER_HALF), 0.0, 1.0);
        vec3 aux1 = texture2D(uOuterAux1, uv).rgb;
        vec3 aux2 = texture2D(uOuterAux2, uv).rgb;
        powder = aux1.r;
        curv = aux2.b;
        vec4 horAngles = vec4(aux1.g, aux1.b, aux2.r, aux2.g) * (3.14159265 * 0.5);
        hShadowAng = dot(horAngles, uHorizonBlend);

        float eps = 72.0;
        vec3 c0 = samplePackedDEM(uOuterDem, uOuterSize, xz, OUTER_HALF);
        float hR = samplePackedDEM(uOuterDem, uOuterSize, xz + vec2(eps, 0.0), OUTER_HALF).x;
        float hL = samplePackedDEM(uOuterDem, uOuterSize, xz - vec2(eps, 0.0), OUTER_HALF).x;
        float hS = samplePackedDEM(uOuterDem, uOuterSize, xz + vec2(0.0, eps), OUTER_HALF).x;
        float hN = samplePackedDEM(uOuterDem, uOuterSize, xz - vec2(0.0, eps), OUTER_HALF).x;
        vec2 grad = vec2(hR - hL, hS - hN) / (2.0 * eps);
        baseN = normalize(vec3(-grad.x, 1.0, -grad.y));
        hCenter = c0.x;
        ao = c0.y;
      }

      vec3 sunDir = normalize(uSunDir);
      vec3 viewDir = normalize(uCamPos - vWorldPos);
      float slopeRad = acos(clamp(baseN.y, 0.0, 1.0));
      float slopeDeg = degrees(slopeRad);

      // Dual-cascade persistent snow tracks:
      //  - Near cascade: 64×64m @ 4.1cm/px (razor-sharp parallel twin ski rails & pole dimples)
      //  - Macro cascade: 360×360m @ 35cm/px (full 180m+ S-turn descent line visible looking back or in Replay!)
      vec2 tUv = (xz - uTrackOrigin) / uTrackSpan + 0.5;
      float trackDepth = 0.0;
      float trackBerm = 0.0;
      float trackIce = 0.0;
      float trackSunOcc = 1.0;
      vec2 trackGrad = vec2(0.0);
      float nearW = 0.0;
      if (inCore && tUv.x > 0.01 && tUv.x < 0.99 && tUv.y > 0.01 && tUv.y < 0.99) {
        nearW = smoothstep(0.01, 0.11, min(min(tUv.x, 1.0 - tUv.x), min(tUv.y, 1.0 - tUv.y)));
        vec4 tr = texture2D(uTrackTex, tUv);
        trackDepth = tr.r * nearW;
        trackBerm = tr.g * nearW;
        trackIce = tr.b * nearW;
        if (tr.a > 0.004) {
          float du = 1.15 / max(512.0, uTrackRes);
          vec4 tx1 = texture2D(uTrackTex, tUv + vec2(du, 0.0));
          vec4 tx0 = texture2D(uTrackTex, tUv - vec2(du, 0.0));
          vec4 tz1 = texture2D(uTrackTex, tUv + vec2(0.0, du));
          vec4 tz0 = texture2D(uTrackTex, tUv - vec2(0.0, du));
          float hX1 = tx1.g * 0.16 - tx1.r * 0.44;
          float hX0 = tx0.g * 0.16 - tx0.r * 0.44;
          float hZ1 = tz1.g * 0.16 - tz1.r * 0.44;
          float hZ0 = tz0.g * 0.16 - tz0.r * 0.44;
          float stepM = 2.0 * du * uTrackSpan;
          trackGrad = vec2(hX1 - hX0, hZ1 - hZ0) / stepM * 2.2 * nearW;

          // Mini directional horizon self-shadow inside carved trench toward sun!
          vec2 sStep = normalize(sunDir.xz + vec2(1e-4)) * (0.28 / uTrackSpan);
          vec4 tSun = texture2D(uTrackTex, clamp(tUv + sStep, 0.005, 0.995));
          float rimH = (tSun.g * 0.22 - tSun.r * 0.28) - (tr.g * 0.22 - tr.r * 0.34);
          trackSunOcc = 1.0 - smoothstep(0.02, 0.24, rimH) * 0.65 * nearW;
        }
      }
      if (inCore && nearW < 0.99) {
        vec2 mUv = (xz - uMacroTrackOrigin) / uMacroTrackSpan + 0.5;
        if (mUv.x > 0.01 && mUv.x < 0.99 && mUv.y > 0.01 && mUv.y < 0.99) {
          float mEdge = smoothstep(0.01, 0.09, min(min(mUv.x, 1.0 - mUv.x), min(mUv.y, 1.0 - mUv.y)));
          float mw = (1.0 - nearW) * mEdge;
          vec4 mr = texture2D(uMacroTrackTex, mUv);
          if (mr.a > 0.004) {
            trackDepth += mr.r * mw * 0.92;
            trackBerm += mr.g * mw * 0.85;
            trackIce += mr.b * mw * 0.78;
            float mdu = 1.15 / max(512.0, uMacroTrackRes);
            vec4 mx1 = texture2D(uMacroTrackTex, mUv + vec2(mdu, 0.0));
            vec4 mx0 = texture2D(uMacroTrackTex, mUv - vec2(mdu, 0.0));
            vec4 mz1 = texture2D(uMacroTrackTex, mUv + vec2(0.0, mdu));
            vec4 mz0 = texture2D(uMacroTrackTex, mUv - vec2(0.0, mdu));
            float stepMM = 2.0 * mdu * uMacroTrackSpan;
            vec2 mGrad = vec2((mx1.g * 0.14 - mx1.r * 0.42) - (mx0.g * 0.14 - mx0.r * 0.42),
                              (mz1.g * 0.14 - mz1.r * 0.42) - (mz0.g * 0.14 - mz0.r * 0.42)) / stepMM * 2.8;
            trackGrad += mGrad * mw;
          }
        }
      }

      // Dynamic Slab Avalanche Crown Fracture Line & Scraped Bed Surface (sharp cobalt overhang + sliding blocks!)
      float avyCrown = 0.0;
      float avyCrownRim = 0.0;
      float avyBed = 0.0;
      float avyDebris = 0.0;
      if (uAvyActive > 0.01 && inCore) {
        vec2 relA = xz - uAvyOrigin;
        float along = dot(relA, uAvyDir);
        vec2 sideVec = vec2(-uAvyDir.y, uAvyDir.x);
        float across = dot(relA, sideVec);
        float zig = (vnoise2(xz * 0.095) - 0.5) * 7.5 + sin(across * 0.24) * 3.4 + (vnoise2(xz * 0.26) - 0.5) * 2.2;
        float wMask = 1.0 - smoothstep(uAvyWidth * 0.62, uAvyWidth * 1.08, abs(across));
        if (wMask > 0.01) {
          float dCrown = along - zig;
          // Deep vertical shadow face right beneath broken slab lip (0..3.6m wide for crisp photographic visibility!)
          avyCrown = smoothstep(-0.3, 0.6, dCrown) * (1.0 - smoothstep(1.2, 4.2, dCrown)) * wMask * uAvyActive;
          // Crisp bright upper fractured snow cornice rim right above the wall
          avyCrownRim = smoothstep(-2.4, -0.3, dCrown) * (1.0 - smoothstep(-0.1, 0.8, dCrown)) * wMask * uAvyActive;
          // Smoothly scraped icy-blue bed surface trailing behind advancing debris wave
          avyBed = smoothstep(0.6, 4.0, dCrown) * (1.0 - smoothstep(uAvyFront - 8.0, uAvyFront + 2.0, along)) * wMask * uAvyActive;
          // Scattered fractured slab chunks sliding down the bed!
          float chunk = smoothstep(0.54, 0.78, vnoise2(vec2(across * 0.42, (along - uAvyFront * 0.4) * 0.35)));
          avyDebris = chunk * avyBed;
        }
      }

      // Dual-frequency wind-sculpted sastrugi snow normals + crisp analytical wind-ripple sculpting!
      float detailFade = 1.0 - smoothstep(140.0, 1800.0, vDist);
      float closeFade = 1.0 - smoothstep(18.0, 220.0, vDist);
      vec2 windUV1 = vec2(xz.x * 0.042 + xz.y * 0.015, -xz.x * 0.015 + xz.y * 0.042); // ~24m macro drifts
      vec2 windUV2 = vec2(xz.x * 0.22 + xz.y * 0.09, -xz.x * 0.09 + xz.y * 0.22);     // ~4.5m wind-carved sastrugi
      vec2 windUV3 = vec2(xz.x * 0.95 - xz.y * 0.32, xz.x * 0.32 + xz.y * 0.95);      // ~1.0m granular wind crust ripples
      vec3 sN1 = texture2D(uSnowNormal, windUV1).xyz * 2.0 - 1.0;
      vec3 sN2 = texture2D(uSnowNormal, windUV2).xyz * 2.0 - 1.0;
      vec3 sN3 = texture2D(uSnowNormal, windUV3).xyz * 2.0 - 1.0;
      vec3 sCav1 = texture2D(uSnowCavity, windUV1).rgb; // R=cavityAO, G=height, B=grain
      vec3 sCav2 = texture2D(uSnowCavity, windUV2).rgb;
      float microCavityAO = mix(1.0, clamp(sCav1.r * 0.58 + sCav2.r * 0.42, 0.36, 1.08), detailFade * 0.85);
      float microGrain = (sCav2.b - 0.5) * 0.065 * closeFade;
      vec3 iN = texture2D(uIceNormal, xz * 0.068).xyz * 2.0 - 1.0;

      // Analytical macro wind-drift cavity shading (breaks up broad white snow slopes into readable alpine relief!)
      float driftMacro = vnoise2(xz * 0.0085 + vec2(1.7, -3.2));
      float driftMid = vnoise2(vec2(xz.x * 0.032 + xz.y * 0.014, -xz.x * 0.014 + xz.y * 0.032));
      float driftCavity = smoothstep(0.22, 0.78, driftMacro * 0.55 + driftMid * 0.45);
      // Directional derivative of drift waves to catch raking sunlight clearly across foreground snow!
      float dR = vnoise2((xz + vec2(1.8, 0.0)) * 0.042);
      float dL = vnoise2((xz - vec2(1.8, 0.0)) * 0.042);
      float dS = vnoise2((xz + vec2(0.0, 1.8)) * 0.042);
      float dN = vnoise2((xz - vec2(0.0, 1.8)) * 0.042);
      vec2 driftGrad = vec2(dR - dL, dS - dN) * 0.92 * detailFade;

      // Combine triplanar Mont Blanc granite strata + procedural far-mountain cliff sharpening!
      vec3 granAlb;
      vec3 granN;
      sampleTriplanarGranite(vWorldPos, baseN, granAlb, granN);

      // Chiseled Protogine granite couloir/arete micro-fissures & diagonal cleavage strata (gives smooth DEM peaks razor-sharp Chamonix needles!)
      vec2 strataCoord = vec2(xz.x * 0.0085 + xz.y * 0.0052 + vWorldPos.y * 0.0065, xz.y * 0.0085 - xz.x * 0.0052 - vWorldPos.y * 0.0042);
      float f1 = 1.0 - abs(vnoise2(xz * 0.0075 + vec2(vWorldPos.y * 0.004, -vWorldPos.y * 0.003)) * 2.0 - 1.0);
      float f2 = 1.0 - abs(vnoise2(xz * 0.022 - vec2(vWorldPos.y * 0.009, vWorldPos.y * 0.006)) * 2.0 - 1.0);
      float f3 = 1.0 - abs(vnoise2(strataCoord * 2.6) * 2.0 - 1.0);
      // Finite-difference crag normal along diagonal granite cleavage planes so distant faces catch sharp sunlit/shaded facets
      float crR = 1.0 - abs(vnoise2((strataCoord + vec2(0.08, 0.0)) * 2.6) * 2.0 - 1.0);
      float crU = 1.0 - abs(vnoise2((strataCoord + vec2(0.0, 0.08)) * 2.6) * 2.0 - 1.0);
      float ridgeCrack = pow(f1, 2.8) * 0.45 + pow(f2, 2.4) * 0.33 + pow(f3, 2.2) * 0.22;
      float farSharpen = mix(0.46, 0.85, smoothstep(220.0, 2600.0, vDist));
      vec3 ridgeFissureN = normalize(
        granN
        + vec3((f1 - 0.5) * 0.52 + (crR - f3) * 0.68 * farSharpen, (crU - f3) * 0.38 * farSharpen, (f2 - 0.5) * 0.52 + (crU - f3) * 0.62 * farSharpen)
      );

      // Physical snow-shedding mask: realistic Chamonix dark-granite spires burst through sharply above ~32–44°!
      float highAlt = smoothstep(2350.0, 3250.0, hCenter);
      float strataJitter = (granAlb.r - 0.46) * 14.0 + (curv - 0.5) * 20.0 + (ridgeCrack - 0.4) * 13.0 + (f3 - 0.5) * 8.0;
      float rockMask = smoothstep(32.0 - highAlt * 4.2, 43.5 - highAlt * 3.5, slopeDeg + strataJitter);
      // Upward-facing micro-ledges & diagonal snow-filled couloir veins slicing down dark granite faces!
      float ledgeDust = smoothstep(0.60, 0.85, ridgeFissureN.y) * smoothstep(1850.0, 2700.0, hCenter);
      float couloirSnow = (1.0 - smoothstep(0.34, 0.62, curv)) * (1.0 - smoothstep(31.0, 46.0, slopeDeg)) * 0.52;
      float couloirVein = pow(f3, 4.2) * smoothstep(2450.0, 3300.0, hCenter) * (1.0 - smoothstep(52.0, 72.0, slopeDeg)) * 0.48;
      rockMask *= (1.0 - clamp(ledgeDust * 0.62 + couloirSnow + couloirVein, 0.0, 0.88));

      // Valley grass/alpine pine-needle ground below snowline (~1150..1580m on gentler sunlit faces)
      float lowValley = (1.0 - smoothstep(1060.0, 1620.0, hCenter)) * (1.0 - rockMask);
      float forestFloor = (1.0 - smoothstep(1450.0, 2060.0, hCenter)) * smoothstep(26.0, 40.0, slopeDeg + (vnoise2(xz * 0.008) - 0.5) * 12.0);

      // Natural intermittent broken glacial crevasse icefalls with 3D parallax chasm depth & overhanging snow-lip rim!
      float iceNoise = vnoise2(xz * 0.0095 + vec2(3.1, -5.7));
      float crevPatch = smoothstep(0.62, 0.80, vnoise2(xz * 0.0038 + vec2(4.2, -7.1)));
      float crevBreak = smoothstep(0.42, 0.72, vnoise2(xz * 0.019 - vec2(1.5, 6.2)));
      float crevPhase = xz.x * 0.022 + xz.y * 0.017 + iceNoise * 5.2;
      float crevSin = sin(crevPhase);
      float crevWave = abs(crevSin);
      float crevGate = crevPatch * crevBreak
                     * smoothstep(16.0, 29.0, slopeDeg) * (1.0 - smoothstep(34.0, 42.0, slopeDeg))
                     * smoothstep(2450.0, 2950.0, hCenter) * (1.0 - smoothstep(3450.0, 3750.0, hCenter))
                     * (1.0 - rockMask);
      float crevasseMask = (1.0 - smoothstep(0.012, 0.095, crevWave)) * crevGate;
      // View-dependent parallax offset looks INSIDE the recessed glacial wall & dark abyssal core!
      vec2 crevPar = -viewDir.xz / max(0.38, viewDir.y) * 1.15;
      float innerNoise = vnoise2((xz + crevPar) * 0.0095 + vec2(3.1, -5.7));
      float innerWave = abs(sin((xz.x + crevPar.x) * 0.022 + (xz.y + crevPar.y) * 0.017 + innerNoise * 5.2));
      float crevAbyss = (1.0 - smoothstep(0.006, 0.044, innerWave)) * crevasseMask;
      // Crisp bright overhanging snow-lip rim right along both edges of the fracture
      float crevLip = smoothstep(0.055, 0.092, crevWave) * (1.0 - smoothstep(0.092, 0.145, crevWave)) * crevGate;
      vec2 crevDir = normalize(vec2(0.022, 0.017));
      vec2 crevGrad = crevDir * sign(crevSin) * (crevLip * 1.45 - crevasseMask * 1.95);

      float iceMask = smoothstep(27.0, 39.0, slopeDeg) * smoothstep(0.51, 0.70, curv + (iceNoise - 0.5) * 0.28)
                    * smoothstep(2150.0, 2650.0, hCenter) * (1.0 - rockMask);
      float snowMask = 1.0 - rockMask;

      // Perturb snow normal strongly with multi-scale sastrugi + drift derivatives + razor-smooth carved tracks + crown cliff wall + crevasse rim!
      vec2 crownGrad = uAvyDir * (-avyCrown * 2.2 + avyDebris * 0.65);
      vec3 snowN = normalize(
        baseN
        + vec3(-driftGrad.x, 0.0, -driftGrad.y) * (0.85 + 0.45 * powder)
        + vec3(sN1.x, 0.0, sN1.y) * (0.42 * detailFade)
        + vec3(sN2.x, 0.0, sN2.y) * (0.38 * closeFade * (1.0 - trackDepth * 0.55))
        + vec3(sN3.x, 0.0, sN3.y) * (0.24 * (1.0 - smoothstep(8.0, 55.0, vDist)) * (1.0 - trackDepth * 0.72))
        + vec3(iN.x, 0.0, iN.y) * (0.42 * (iceMask + crevasseMask * 0.7) * detailFade)
        + vec3(-trackGrad.x, 0.0, -trackGrad.y) * snowMask * 1.42
        + vec3(crownGrad.x + crevGrad.x, 0.0, crownGrad.y + crevGrad.y) * snowMask
      );

      vec3 N = normalize(mix(snowN, ridgeFissureN, rockMask));

      // Surface Albedos (TRUE physical reflectance values + baked cavity micro-relief!)
      vec3 snowAlb = mix(vec3(0.78, 0.83, 0.89), vec3(0.87, 0.90, 0.94), powder);
      // Subtle tonal variation from wind-drift cavities + baked sastrugi cavity AO (keeps shadowed & storm faces sculpted!)
      snowAlb *= mix(vec3(0.76, 0.84, 0.94), vec3(1.02, 1.02, 1.02), driftCavity * 0.55 + microCavityAO * 0.45);
      snowAlb += vec3(microGrain);
      // Glacial blue-ice exposure
      vec3 iceAlb = vec3(0.28, 0.58, 0.82);
      snowAlb = mix(snowAlb, iceAlb, iceMask * 0.78);
      // 3D parallax glacier crevasse: bright sunlit snow overhang rim -> cyan-teal ice wall -> deep indigo-navy chasm!
      snowAlb = mix(snowAlb, vec3(0.95, 0.97, 1.00), crevLip * 0.55);
      vec3 crevWallCol = mix(vec3(0.06, 0.32, 0.54), vec3(0.015, 0.055, 0.16), crevAbyss * 0.92);
      snowAlb = mix(snowAlb, crevWallCol, crevasseMask * 0.94);
      // Avalanche slab crown fracture wall (crisp shadowed cobalt cliff + sunlit overhang rim + scraped sliding bed & chunks!)
      snowAlb = mix(snowAlb, vec3(0.46, 0.63, 0.82), avyBed * 0.56);
      snowAlb = mix(snowAlb, vec3(0.92, 0.95, 0.99), avyDebris * 0.62 + avyCrownRim * 0.45);
      snowAlb = mix(snowAlb, vec3(0.07, 0.20, 0.44), avyCrown * 0.94);
      // Natural compacted cobalt-white twin-ski trench + crisp sunlit snow berm rib between & flanking skis!
      snowAlb = mix(snowAlb, vec3(0.64, 0.76, 0.90), trackDepth * 0.34);
      snowAlb = mix(snowAlb, vec3(0.96, 0.98, 1.00), trackBerm * 0.44);

      // Sub-alpine scree / dark pine floor patches deep in Chamonix valley
      vec3 valleyAlb = mix(vec3(0.14, 0.19, 0.14), vec3(0.62, 0.68, 0.74), smoothstep(0.35, 0.72, vnoise2(xz * 0.0045)));
      float townSpot = smoothstep(1120.0, 1020.0, hCenter) * smoothstep(14.0, 3.0, slopeDeg);
      float roofs = step(0.62, vnoise2(xz * 0.032)) * townSpot;
      valleyAlb = mix(valleyAlb, vec3(0.22, 0.20, 0.19), roofs * 0.72);
      snowAlb = mix(snowAlb, valleyAlb, clamp(lowValley * 0.58 + forestFloor * 0.36, 0.0, 0.82));

      // Authentic dark-contrast Chamonix Protogine Granite (chiseled dihedral crevices + crisp ochre-slate sunlit facets!)
      float farRockCrisp = vnoise2(xz * 0.048 + vec2(vWorldPos.y * 0.025, -vWorldPos.y * 0.018));
      float creviceAO = smoothstep(0.10, 0.52, ridgeCrack) * (0.72 + 0.45 * farRockCrisp);
      vec3 rockCol = granAlb * vec3(0.42, 0.42, 0.46) * mix(vec3(0.36, 0.40, 0.48), vec3(1.26, 1.14, 1.02), clamp(creviceAO, 0.0, 1.15));
      // Frosty snow rim dusting caught along sharp upward granite fractures
      float frostRim = smoothstep(0.56, 0.84, ridgeFissureN.y) * smoothstep(0.45, 0.82, farRockCrisp) * rockMask * 0.34;
      rockCol = mix(rockCol, vec3(0.86, 0.90, 0.96), frostRim);
      vec3 albedo = mix(snowAlb, rockCol, rockMask);

      // --- LIGHTING HIERARCHY (Real Mountain Horizon Shadows + Cloud Shadows + Cobalt Sky Fill) ---
      float horDiff = uSunElev - hShadowAng;
      float mtnShadow = smoothstep(-0.020, 0.044, horDiff);
      mtnShadow = mix(mtnShadow, 0.32, uStorm * 0.85);

      // Drifting high-altitude cloud shadow bands sweeping dynamically across massif
      float csh = cloudShadowAt(xz, uTime) * uCloudShadowStrength * (1.0 - uStorm * 0.8);
      float directVis = mtnShadow * (1.0 - csh);

      // Self-occlusion inside carved ski trench, directional trench rim shadow & glacier crevasses
      float trackAO = (1.0 - trackDepth * 0.26) * (1.0 - crevasseMask * 0.78) * (1.0 - avyCrown * 0.65);

      float NdotL = max(0.0, dot(N, sunDir));
      // Keep wrap lighting tight so raking sunlight reveals crisp shadow relief across every wind pillow & ripple!
      float wrapNdotL = max(0.0, (dot(N, sunDir) + 0.06) / 1.06);
      float diffFactor = mix(wrapNdotL * 0.14 + NdotL * 0.86, NdotL, rockMask);
      vec3 directLight = uSunColor * uSunIntensity * diffFactor * directVis * trackAO * trackSunOcc;

      // Luminous Cobalt-Cerulean Sky Hemisphere + Indirect Snow Bounce + Baked Multi-Scale Sastrugi Cavity AO!
      float skyFactor = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
      float shadowMicro = clamp(0.74 + 0.34 * dot(N, normalize(vec3(-sunDir.x, 0.72, -sunDir.z))), 0.52, 1.24);
      float cavityAO = mix(0.42, 1.0, pow(ao, 1.05)) * trackAO * mix(0.76, 1.08, driftCavity * 0.45 + microCavityAO * 0.55);
      vec3 skyFill = mix(uGroundBounceColor * 0.64, uShadowSkyColor, skyFactor) * uShadowFillStrength * cavityAO * shadowMicro;

      // Blue-Cyan Subsurface Scattering (SSS) in backlit ridges, powder crests, crevasses & carved ski track walls!
      float backLight = pow(clamp(dot(viewDir, -sunDir + N * 0.42), 0.0, 1.0), 3.0);
      float rimFres = pow(1.0 - max(0.0, dot(N, viewDir)), 3.2);
      float sssMask = snowMask * (0.28 + 0.72 * powder) * (0.35 + 0.65 * curv + trackDepth * 1.45 + crevasseMask * 1.8);
      vec3 sss = uSSSColor * (backLight * 0.42 + rimFres * 0.16 + trackDepth * 0.36 + crevasseMask * 0.45) * sssMask * (0.22 + 0.78 * directVis) * (1.0 - uStorm * 0.7);

      // --- DUAL-LOBE PHOTOREAL SNOW GLEAM (Grazing Solar Glaze Ribbon + Wind-Slab Sheen + Glassy Track Walls!) ---
      vec3 H = normalize(sunDir + viewDir);
      float NdotH = max(0.0, dot(N, H));
      float NdotV = max(0.0, dot(N, viewDir));
      float fresnel = pow(1.0 - NdotV, 3.6);
      // Natural alternating patchwork of matte cold velvet powder vs. sun-baked glossy wind-slab crust!
      float crustNoise = vnoise2(xz * 0.013 + vec2(2.4, -6.1)) * 0.62 + vnoise2(xz * 0.048 - vec2(5.1, 3.7)) * 0.38;
      float crustPatch = smoothstep(0.34, 0.78, crustNoise + (curv - 0.5) * 0.45) * (1.0 - powder * 0.42);
      float glazeWeight = clamp(0.24 + crustPatch * 0.58 + iceMask * 0.85 + trackIce * 0.72 + trackDepth * 0.45, 0.0, 1.5);
      // Broad silky grazing sun-glaze sheet directly beneath the sun azimuth (forward-scatter micro-roughness!)
      float fwdCone = pow(max(0.0, dot(-viewDir, normalize(vec3(sunDir.x, -sunDir.y * 0.25, sunDir.z)))), 3.0);
      float broadGlaze = pow(NdotH, mix(18.0, 10.0, crustPatch * 0.5)) * (0.26 + 0.56 * crustPatch + 0.35 * fwdCone) * (0.35 + 0.65 * fresnel);
      // Tight crisp specular lobe on wind-scoured crust, convex sastrugi lips, blue-ice exposures & ironed ski-track edges!
      float tightPow = mix(46.0, 132.0, clamp(iceMask + trackIce * 0.75 + trackDepth * 0.35, 0.0, 1.0));
      float tightGleam = pow(NdotH, tightPow) * (0.28 + 0.72 * crustPatch + 1.15 * iceMask + 1.05 * trackIce + 0.65 * trackBerm);
      // Grazing velvety horizon sheen along backlit sastrugi crests
      float sheenSpec = fresnel * (0.16 + 0.36 * fwdCone) * (0.28 + 0.72 * NdotL);
      // Subtle mica specular sparkle on sharp granite cliffs
      float rockSpec = pow(NdotH, 32.0) * (0.16 + 0.18 * ridgeCrack) * rockMask;
      vec3 specTint = mix(uSunColor, vec3(0.96, 0.98, 1.04), 0.32);
      vec3 specular = specTint * ((broadGlaze * 0.72 + tightGleam * 0.85 + sheenSpec) * snowMask * (0.65 + 0.35 * glazeWeight) + rockSpec)
                    * directVis * uSunIntensity * 0.52 * (1.0 - uStorm * 0.82);

      // View-dependent Prismatic HDR Diamond-Dust Snow Crystal Sparkle Glints!
      vec3 spk = snowSparkle(vWorldPos, N, viewDir, sunDir, vDist) * snowMask * (1.0 - lowValley * 0.8);
      vec3 sparkleCol = spk * (uSunColor * 0.85 + vec3(0.28, 0.34, 0.44)) * uSparkleIntensity * directVis * (0.32 + 0.68 * NdotL) * (0.78 + 0.45 * crustPatch) * (1.0 - uStorm * 0.90);

      vec3 col = albedo * (directLight + skyFill) + sss + specular + sparkleCol;

      // --- AERIAL PERSPECTIVE (Rayleigh/Mie Alpine Haze + Valley Sea-of-Clouds Mist) ---
      float distFog = 1.0 - exp(-vDist * uFogDensity * (1.0 + 0.25 * max(0.0, (2500.0 - hCenter) / 1500.0)));
      distFog = clamp(distFog, 0.0, 0.94);

      // Sun forward scatter tint in aerial perspective (warm alpine glow looking toward sun, crisp blue looking away)
      float sunScatter = pow(max(0.0, dot(-viewDir, sunDir)), 4.0) * (1.0 - uStorm * 0.9);
      vec3 aerialCol = mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter);
      col = mix(col, aerialCol, distFog);

      // Soft low-valley sea-of-clouds height mist blanketing Chamonix valley bottom (< uValleyCloudAlt)
      float valleyFogAmt = 0.0;
      if (hCenter < uValleyCloudAlt + 260.0) {
        float hBand = smoothstep(uValleyCloudAlt + 260.0, uValleyCloudAlt - 180.0, hCenter);
        float mistNoise = 0.65 + 0.35 * vnoise2(xz * 0.0008 + vec2(uTime * 0.006, 0.0));
        float mistScale = mix(1.0, 0.56, uTwilight);
        valleyFogAmt = clamp(hBand * uValleyCloudDensity * mistNoise * mistScale * smoothstep(140.0, 900.0, vDist), 0.0, 0.90);
        vec3 cloudMistCol = mix(uShadowSkyColor * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62);
        col = mix(col, cloudMistCol, valleyFogAmt);
      }

      // --- GLOWING CHAMONIX VALLEY TOWN LIGHTS IN ALPENGLOW / TWILIGHT (fp32-safe modular cells!) ---
      // Warm tungsten-amber alpine chalet clusters, downtown Chamonix village glow & Arve valley streetlamp ribbons
      // twinkling softly beneath the purple-indigo mer de nuages mist!
      if (uTwilight > 0.02 && hCenter < 1340.0 && slopeDeg < 21.0) {
        float elevMask = smoothstep(1340.0, 1110.0, hCenter);
        float flatMask = smoothstep(20.5, 4.5, slopeDeg);
        // Village population weights across real Chamonix–Arve valley towns (densest in downtown Chamonix!)
        float wCham = exp(-dot(xz - vec2(-2759.0, -5001.0), xz - vec2(-2759.0, -5001.0)) / 9.0e5);
        float wPraz = exp(-dot(xz - vec2(-1800.0, -5850.0), xz - vec2(-1800.0, -5850.0)) / 6.5e5) * 0.78;
        float wBoss = exp(-dot(xz - vec2(-3880.0, -3650.0), xz - vec2(-3880.0, -3650.0)) / 7.5e5) * 0.85;
        float wHouch = exp(-dot(xz - vec2(-5180.0, -2520.0), xz - vec2(-5180.0, -2520.0)) / 9.5e5) * 0.82;
        // Continuous Arve valley road ribbon connecting Les Houches -> Les Bossons -> Chamonix -> Les Praz
        float valleySpine = exp(-pow(abs((xz.x + 2759.0) * 0.70 + (xz.y + 5001.0) * 0.71) / 340.0, 2.0));
        // Organic village parcel clustering so dark indigo snowy meadows separate warm golden neighborhoods!
        float parcelMask = smoothstep(0.26, 0.74, vnoise2(xz * 0.0028 + vec2(4.1, -2.7)) * 0.65 + vnoise2(xz * 0.0072) * 0.35);
        float coreBoost = clamp(wCham * 1.35 + wPraz * 0.92 + wBoss * 0.95 + wHouch * 0.92, 0.0, 1.5);
        float popDensity = clamp((0.08 + coreBoost) * (0.35 + 0.85 * parcelMask) + valleySpine * 0.28, 0.0, 1.45);
        float townBase = elevMask * flatMask * smoothstep(240.0, 820.0, vDist) * (1.0 - uStorm * 0.82);

        if (townBase > 0.005) {
          // Slightly tighter spots preserve starry village definition without merging into a flat white sheet
          float distExpand = clamp(1.0 + vDist * 0.00011, 1.0, 1.75);

          // Layer 1: Dense village streetlamp & chalet window grid (44m cell, fp32-safe modular hash!)
          vec2 c1 = xz / 44.0;
          vec2 id1 = floor(c1);
          vec2 gv1 = fract(c1) - 0.5;
          vec2 mid1 = mod(id1, 512.0);
          float r1 = hash21(mid1 * vec2(1.13, 1.79) + vec2(3.1, 7.4));
          vec2 jit1 = (vec2(hash21(mid1 + 11.7), hash21(mid1 + 29.3)) - 0.5) * 0.68;
          float d1 = length(gv1 - jit1);
          float on1 = step(clamp(0.86 - popDensity * 0.40, 0.38, 0.92), r1);
          float rad1 = 0.088 * distExpand;
          float twk1 = 0.80 + 0.20 * sin(uTime * 2.1 + r1 * 62.8);
          float dot1 = exp(-(d1 * d1) / max(0.001, rad1 * rad1)) * on1 * twk1;
          // ACES-calibrated ultra-saturated sodium-orange & golden tungsten (low blue prevents ACES white desaturation!)
          vec3 col1 = (r1 > 0.965) ? vec3(1.00, 0.82, 0.42)
                    : ((r1 > 0.80) ? vec3(1.00, 0.46, 0.045) : vec3(1.00, 0.28, 0.018));

          // Layer 2: Coarser glowing plazas, hotel facades & arterial roundabouts (92m cell)
          vec2 c2 = xz / 92.0;
          vec2 id2 = floor(c2);
          vec2 gv2 = fract(c2) - 0.5;
          vec2 mid2 = mod(id2, 512.0);
          float r2 = hash21(mid2 * vec2(2.31, 0.91) + vec2(19.2, 5.8));
          vec2 jit2 = (vec2(hash21(mid2 + 41.2), hash21(mid2 + 73.9)) - 0.5) * 0.54;
          float d2 = length(gv2 - jit2);
          float on2 = step(clamp(0.84 - popDensity * 0.38, 0.42, 0.90), r2);
          float rad2 = 0.112 * distExpand;
          float twk2 = 0.88 + 0.12 * sin(uTime * 1.45 + r2 * 41.0);
          float dot2 = exp(-(d2 * d2) / max(0.001, rad2 * rad2)) * on2 * twk2;
          vec3 col2 = mix(vec3(1.00, 0.30, 0.02), vec3(1.00, 0.54, 0.06), fract(r2 * 13.7));

          // Layer 3: Winding glowing highway / streetlamp ribbon along Arve valley (RN205 / Rue du Dr Paccard!)
          float roadWave = sin(xz.x * 0.0018 + xz.y * 0.0015 + vnoise2(xz * 0.0016) * 2.4);
          float roadLine = smoothstep(0.095, 0.01, abs(roadWave)) * smoothstep(0.32, 0.78, valleySpine);
          float lampPulse = 0.35 + 0.65 * pow(max(0.0, sin((xz.x - xz.y) * 0.065)), 6.0);

          // Rich deep amber light-pollution glow resting softly on snowy ground around Chamonix town & villages
          float clusterGlow = smoothstep(0.24, 0.90, vnoise2(xz * 0.0042)) * coreBoost;
          vec3 ambientPoll = vec3(1.00, 0.34, 0.03) * (clusterGlow * 0.30 + roadLine * 0.24) * (0.48 + 0.52 * wCham);

          // Moderated HDR amber intensity keeps rich golden-orange hues vivid through ACES filmic curve!
          vec3 lights = col1 * dot1 * 2.15
                      + col2 * dot2 * 2.65
                      + vec3(1.00, 0.36, 0.025) * roadLine * lampPulse * 1.15
                      + ambientPoll;
          // Darken base valley floor subtly under twilight shadow before adding warm city lights so amber pops!
          float duskDeep = clamp(townBase * uTwilight * 0.46, 0.0, 0.50);
          col = mix(col, col * vec3(0.50, 0.55, 0.72), duskDeep);
          float airTrans = exp(-vDist * uFogDensity * 0.32);
          float mistTrans = mix(1.0, 0.48, valleyFogAmt);
          col += lights * townBase * uTwilight * airTrans * mistTrans;
        }
      }

      // Alpha = 0.55 marks solid world terrain for BOTH sharp motion blur (worldMask=1.0) AND exact god-ray ridge occlusion!
      gl_FragColor = vec4(col, 0.55);
    }
  `,i=new vo,a=[];for(let e=0;e<11;e++){let t=.45*2**e,o=Lc(64,e>0),s=new ir({uniforms:{...n,uSnapCenter:{value:new V(0,0)},uGridStep:{value:t},uGridHalf:{value:32},uLevel:{value:e},uChildCenter:{value:new V(0,0)},uChildHalf:{value:-1},uIsOuterMesh:{value:0}},vertexShader:`
        precision highp float;
        uniform sampler2D uCoreDem;
        uniform sampler2D uCoreAux1;
        uniform sampler2D uOuterDem;
        uniform sampler2D uTrackTex;
        uniform vec2 uTrackOrigin;
        uniform float uTrackSpan;
        uniform vec2 uSnapCenter;
        uniform float uGridStep;
        uniform float uGridHalf;
        uniform float uLevel;
        uniform float uCoreSize;
        uniform float uOuterSize;
        uniform vec3 uCamPos;

        varying vec3 vWorldPos;
        varying float vIsOuter;
        varying float vDist;

        ${Ic}

        float evalCoreHeight(vec2 wxz) {
          vec3 s = samplePackedDEM(uCoreDem, uCoreSize, wxz, CORE_HALF);
          vec2 uv = clamp((wxz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
          float powder = texture2D(uCoreAux1, uv).r;
          float e = 8.0;
          float hR = samplePackedDEM(uCoreDem, uCoreSize, wxz + vec2(e, 0.0), CORE_HALF).x;
          float hL = samplePackedDEM(uCoreDem, uCoreSize, wxz - vec2(e, 0.0), CORE_HALF).x;
          float hS = samplePackedDEM(uCoreDem, uCoreSize, wxz + vec2(0.0, e), CORE_HALF).x;
          float hN = samplePackedDEM(uCoreDem, uCoreSize, wxz - vec2(0.0, e), CORE_HALF).x;
          float slopeMag = length(vec2(hR - hL, hS - hN) / (2.0 * e));
          float h = s.x + microRelief(wxz, slopeMag, powder);

          // Blend smoothly into outer DEM right at the core margin (±5950m..±6400m)
          float edgeD = max(abs(wxz.x), abs(wxz.y));
          if (edgeD > CORE_HALF - 450.0) {
            float blendOut = smoothstep(CORE_HALF - 450.0, CORE_HALF - 20.0, edgeD);
            float hOut = samplePackedDEM(uOuterDem, uOuterSize, wxz, OUTER_HALF).x;
            h = mix(h, hOut, blendOut);
          }

          // Ultra-gentle blurred physical sag (avoids 0.55m diagonal grid triangle scalloping!)
          // Sharp twin-ski edge walls & sun horizon self-shadow are rendered at 4.1cm/px in fragment shader!
          if (uLevel < 2.5) {
            vec2 tUv = (wxz - uTrackOrigin) / uTrackSpan + 0.5;
            if (tUv.x > 0.01 && tUv.x < 0.99 && tUv.y > 0.01 && tUv.y < 0.99) {
              float o = 0.35 / uTrackSpan;
              float trR = (texture2D(uTrackTex, tUv).r
                        + texture2D(uTrackTex, tUv + vec2(o, 0.0)).r
                        + texture2D(uTrackTex, tUv - vec2(o, 0.0)).r
                        + texture2D(uTrackTex, tUv + vec2(0.0, o)).r
                        + texture2D(uTrackTex, tUv - vec2(0.0, o)).r) * 0.2;
              float edgeFade = smoothstep(0.01, 0.08, min(min(tUv.x, 1.0 - tUv.x), min(tUv.y, 1.0 - tUv.y)));
              float rockSuppress = 1.0 - smoothstep(0.82, 1.15, slopeMag);
              h -= trR * 0.018 * edgeFade * rockSuppress;
            }
          }
          // Subtle analytical ridged granite sharpening on steep far spires (>36°)
          if (slopeMag > 0.72) {
            float sharpM = clamp((slopeMag - 0.72) / 0.55, 0.0, 1.0);
            float ridgeS = 1.0 - abs(sin(wxz.x * 0.019 + wxz.y * 0.014) * cos(wxz.x * 0.012 - wxz.y * 0.023));
            h += (ridgeS - 0.5) * 4.5 * sharpM;
          }
          return h;
        }

        void main() {
          vec2 local = position.xz; // integers in [-uGridHalf .. +uGridHalf]
          vec2 wxz = uSnapCenter + local * uGridStep;

          // Exact power-of-two geomorphing across outer perimeter so odd vertices snap onto parent level (ZERO T-junction cracks!)
          float maxAbs = max(abs(local.x), abs(local.y));
          float morph = smoothstep(uGridHalf * 0.72, uGridHalf * 0.999, maxAbs);
          vec2 fracOdd = mod(abs(local), 2.0); // 1 on odd coordinate, 0 on even
          // Snap direction toward the two flanking even parent vertices
          vec2 offsetStep = fracOdd * uGridStep;

          float h = evalCoreHeight(wxz);
          if (morph > 0.001 && (fracOdd.x > 0.5 || fracOdd.y > 0.5)) {
            float hCoarse;
            if (fracOdd.x > 0.5 && fracOdd.y > 0.5) {
              // Diagonal interior odd vertex -> average 4 corners or diagonal edge
              hCoarse = 0.5 * (evalCoreHeight(wxz - offsetStep) + evalCoreHeight(wxz + offsetStep));
            } else {
              hCoarse = 0.5 * (evalCoreHeight(wxz - offsetStep) + evalCoreHeight(wxz + offsetStep));
            }
            h = mix(h, hCoarse, morph);
          }

          vec3 wp = vec3(wxz.x, h, wxz.y);
          vWorldPos = wp;
          vIsOuter = (max(abs(wxz.x), abs(wxz.y)) > CORE_HALF - 40.0) ? 1.0 : 0.0;
          vDist = length(wp - uCamPos);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
        }
      `,fragmentShader:r}),c=new K(o,s);c.frustumCulled=!1,i.add(c),a.push({mesh:c,mat:s,step:t,lv:e})}let o=new K(Rc(176),new ir({uniforms:{...n,uChildCenter:{value:new V(0,0)},uChildHalf:{value:bc-55},uIsOuterMesh:{value:1}},vertexShader:`
      precision highp float;
      uniform sampler2D uOuterDem;
      uniform float uOuterSize;
      uniform vec3 uCamPos;
      varying vec3 vWorldPos;
      varying float vIsOuter;
      varying float vDist;
      ${Ic}
      void main() {
        vec2 wxz = position.xz;
        float h = samplePackedDEM(uOuterDem, uOuterSize, wxz, OUTER_HALF).x;
        // Tuck overlap margin slightly down inside core boundary to prevent z-fighting
        float edgeD = max(abs(wxz.x), abs(wxz.y));
        if (edgeD < CORE_HALF + 80.0) {
          h -= (1.0 - smoothstep(CORE_HALF - 380.0, CORE_HALF + 80.0, edgeD)) * 22.0;
        }
        vec3 wp = vec3(wxz.x, h, wxz.y);
        vWorldPos = wp;
        vIsOuter = 1.0;
        vDist = length(wp - uCamPos);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:r}));return o.frustumCulled=!1,i.add(o),{group:i,sharedUniforms:n,update(e,t,r,i,o,s,c=null){n.uCamPos.value.copy(e),n.uTime.value=o,n.uSunDir.value.copy(i),n.uSunElev.value=Math.asin(B.clamp(i.y,-1,1)),n.uSunColor.value.copy(r.sunColor),n.uSunIntensity.value=r.sunIntensity,n.uShadowSkyColor.value.copy(r.shadowSkyColor),n.uShadowFillStrength.value=r.shadowFillStrength,n.uGroundBounceColor.value.copy(r.groundBounceColor),n.uSSSColor.value.copy(r.sssColor),n.uFogColor.value.copy(r.fogColor),n.uFogDensity.value=r.fogDensity,n.uValleyCloudAlt.value=r.valleyCloudAlt,n.uValleyCloudDensity.value=r.valleyCloudDensity,n.uCloudShadowStrength.value=r.cloudShadowStrength,n.uSparkleIntensity.value=r.sparkleIntensity,n.uHorizonBlend.value.set(...r.horizonBlend),n.uStorm.value=+(r.id===`storm`),n.uTwilight.value=r.id===`alpenglow`?1:r.id===`morning`?.18:0,n.uTrackTex.value=s.texture,n.uTrackOrigin.value.set(s.originX,s.originZ),n.uTrackSpan.value=s.worldSpan,n.uTrackRes.value=s.res,n.uMacroTrackTex.value=s.macroTexture,n.uMacroTrackOrigin.value.set(s.macroOriginX,s.macroOriginZ),n.uMacroTrackSpan.value=s.macroSpan,n.uMacroTrackRes.value=s.macroRes,c&&c.active?(n.uAvyActive.value=c.strength,n.uAvyOrigin.value.set(c.originX,c.originZ),n.uAvyDir.value.set(c.dirX,c.dirZ),n.uAvyFront.value=c.frontDist,n.uAvyWidth.value=c.width):n.uAvyActive.value=0;for(let e=0;e<a.length;e++){let n=a[e],r=n.step*2,i=Math.round(t.x/r)*r,o=Math.round(t.y/r)*r;if(n.mat.uniforms.uSnapCenter.value.set(i,o),e>0){let t=a[e-1];n.mat.uniforms.uChildCenter.value.copy(t.mat.uniforms.uSnapCenter.value),n.mat.uniforms.uChildHalf.value=32*t.step-t.step*1.25}}}}}function Bc(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vc(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.a = 0.55;`)},e.customProgramCacheKey=()=>`chamonix_world_opaque_v8`,e}function Hc(e,t,n=11){let r=new Ms(e*.48,e*1.08,t,36,18,!1),i=r.attributes.position;for(let e=0;e<i.count;e++){let r=i.getX(e),a=i.getY(e),o=i.getZ(e),s=Math.hypot(r,o),c=B.clamp((a+t*.5)/Math.max(.01,t),0,1);if(s>.01){let t=Math.atan2(o,r),s=1+.2*Math.sin(t*3+n*.7)*Math.cos(c*4.2)+.11*Math.sin(t*5-c*6.5+n)+.06*Math.cos(t*8+c*9-n*.4),l=1+.055*Math.sin(c*18+Math.cos(t*2+n)*1.4),u=1+.035*Math.sin(t*11+c*14),d=s*l*u,f=(Math.sin(t*4+c*10+n)*.9+Math.cos(t*7-c*8)*.45)*(1-c*.65);i.setXYZ(e,r*d,a+f,o*d)}}Kc(r);let a=r.attributes.position.count,o=r.attributes.normal,s=r.attributes.position,c=new Float32Array(a*3),l=new Float32Array(a*3);for(let e=0;e<a;e++){let r=o.getY(e),i=s.getY(e),a=s.getX(e),u=s.getZ(e),d=B.clamp((i+t*.5)/Math.max(.01,t),0,1),f=.8+.28*Math.sin(i*.22+a*.04-u*.03),p=B.smoothstep(r,.48,.78),m=.34*f,h=.33*f,g=.36*f;c[e*3]=m*(1-p)+.88*p,c[e*3+1]=h*(1-p)+.91*p,c[e*3+2]=g*(1-p)+.96*p;let _=B.smoothstep(d,.03,.16)*(1-p*.48),v=B.clamp(.56+d*.38+r*.14,.42,1);l[e*3]=_,l[e*3+1]=v,l[e*3+2]=n*.17%1}return r.setAttribute(`color`,new bn(c,3)),r.setAttribute(`aProp`,new bn(l,3)),r}function Uc(e=13116962){let t=new vo,n=Vc(new Rs({color:e,roughness:.36,metalness:.22})),r=Vc(new Rs({color:15791352,roughness:.42,metalness:.18})),i=Vc(new Rs({color:3818061,roughness:.45,metalness:.72})),a=Vc(new Rs({color:1977402,emissive:16754234,emissiveIntensity:.45,roughness:.14,metalness:.65}));t.userData.winMat=a;let o=new K(new Xn(1.4,1.1,6.2),i);o.position.set(0,0,0),t.add(o);let s=new K(new Xn(.65,9.5,1.1),i);s.position.set(0,-4.8,0),t.add(s);let c=new K(new Xn(5.6,3,8.8),n);c.position.set(0,-13,0),t.add(c);let l=new K(new Xn(5.8,2.5,8.4),a);l.position.set(0,-10.5,0),t.add(l);let u=new K(new Xn(5.75,.75,8.95),r);u.position.set(0,-11.95,0),t.add(u);let d=new K(new Xn(5.4,.9,8.6),r);return d.position.set(0,-9,0),t.add(d),t}function Wc(e,t,n=null){let r=new vo,i=t.sampleHeight(e.x,e.z);r.position.set(e.x,i,e.z);let a=Vc(new Rs({color:13160408,roughness:.78,metalness:.06})),o=Vc(new Rs({color:2501942,roughness:.48,metalness:.72})),s=Vc(new Rs({color:3894932,emissive:16754754,emissiveIntensity:.55,roughness:.12,metalness:.45})),c=Vc(new Rs({color:16726818,emissive:16722964,emissiveIntensity:1.4,roughness:.25,metalness:.1})),l=Vc(new Rs({color:15857146,roughness:.78,metalness:0})),u=Vc(new Rs({color:14235690,roughness:.42,metalness:.32})),d=Vc(new Rs({color:15660024,roughness:.5,metalness:.25})),f=n||Vc(new Rs({vertexColors:!0,roughness:.9,metalness:.04})),p=new K(Hc(33,80,17),f);p.position.set(0,14,0),p.scale.set(1.08,1,.88),r.add(p);let m=new K(Hc(26,66,41),f);m.position.set(38,6,-26),m.scale.set(.95,1,.85),r.add(m);let h=new K(new Ms(16.5,19.5,12,16),a);h.position.set(0,44,0),r.add(h);let g=new K(new Ms(12.2,14.5,24,16),a);g.position.set(0,60,0),r.add(g);let _=new K(new Ms(14.6,13.6,2.2,20),a);_.position.set(0,69,0),r.add(_);let v=new K(new Ms(13.8,13.8,5.2,20),s);v.position.set(0,72.5,0),r.add(v);let y=new K(new Ms(13.6,14.8,3.2,20),l);y.position.set(0,76.5,0),r.add(y);let b=new K(new Ms(1.5,3.8,22,10),a);b.position.set(0,87,0),r.add(b);let x=[u,d,u,d,u];for(let e=0;e<x.length;e++){let t=new K(new Ms(Math.max(.18,1.05-e*.2),Math.max(.24,1.25-e*.2),6.2,8),x[e]);t.position.set(0,100+e*6.2,0),r.add(t)}let S=new K(new Ps(1.15,10,8),c);S.position.set(0,100+x.length*6.2+.6,0),r.add(S);let C=new K(new Xn(24,15,18),a);C.position.set(37,42,-25),r.add(C);let w=new K(new Xn(24.6,4.2,14),s);w.position.set(37,44.5,-25),r.add(w);let T=new K(new Xn(25.2,2.4,19),l);T.position.set(37,50.6,-25),r.add(T);let E=Math.atan2(25,37),D=new vo;D.position.set(18.5,49,-12.5),D.rotation.y=E,D.add(new K(new Xn(46,1.8,4.2),o));let O=new K(new Xn(46,2.4,.35),o);O.position.set(0,1.9,1.9);let k=O.clone();k.position.z=-1.9,D.add(O,k),r.add(D);let A=-1503-e.x,j=-2545-e.z,M=t.sampleHeight(-1503,-2545)-i,N=(e,t=0)=>{let n=37+t,r=A+t,i=j,a=M+26,o=Math.sin(e*Math.PI)*-98;return new U(n+(r-n)*e,44+(a-44)*e+o,-25+(i- -25)*e)},P=new Bo({color:1712169,transparent:!0,opacity:.72,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});for(let e of[-4.5,4.5]){let t=[];for(let n=0;n<=32;n++)t.push(N(n/32,e));r.add(new Ko(new An().setFromPoints(t),P))}let F=Uc(13904932),I=Uc(13904932),L=Math.atan2(A-37,j+25);F.rotation.y=L,I.rotation.y=L,r.add(F,I);let ee=(e,t=0)=>{let n=.5-.5*Math.cos(e*.028),r=.09+n*.82,i=.91-n*.82;F.position.copy(N(r,-4.5)),I.position.copy(N(i,4.5)),F.rotation.z=Math.sin(e*.85)*.035,I.rotation.z=Math.cos(e*.78)*.035;let a=.35+t*2.55;s.emissiveIntensity=a,F.userData.winMat.emissiveIntensity=.3+t*2.25,I.userData.winMat.emissiveIntensity=.3+t*2.25;let o=.65+.35*Math.sin(e*3.1);c.emissiveIntensity=(.85+t*3.8)*o};return ee(0,0),{group:r,updateCableCars:ee}}function Gc(e=101,t=`tall`){let n=Bc(e),r=[],i=[],a=[],o=t===`broad`?11.8:t===`far`?13.4:14.4,s=-2.4,c=(e,t,n,s,c,l,u,d,f,p,m,h,g,_=.25)=>{let v=s-e,y=c-t,b=l-n,x=u-e,S=d-t,C=f-n,w=y*C-b*S,T=b*x-v*C,E=v*S-y*x,D=Math.hypot(w,T,E)||1;w/=D,T/=D,E/=D;let O=[[e,t,n,m],[s,c,l,h],[u,d,f,g]];for(let e=0;e<3;e++){let[t,n,s,c]=O[e];r.push(t,n,s);let l=Math.hypot(t,Math.max(.4,n*.25),s)||1,u=t/l,d=p>1.5?.82:n>0?.35:-.2,f=s/l,m=w*(1-_)+u*_,h=T*(1-_)+d*_,g=E*(1-_)+f*_,v=Math.hypot(m,h,g)||1;i.push(m/v,h/v,g/v),a.push(p,c,B.clamp(n/o,0,1))}},l=(e,t,n,r,i,a,o,s,l,u=.25)=>{c(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2],i,a,o,s,u),c(e[0],e[1],e[2],n[0],n[1],n[2],r[0],r[1],r[2],i,a,s,l,u)},u=t===`far`?3:5,d=(n()-.5)*.44,f=(n()-.5)*.44,p=[];for(let e=0;e<=u;e++){let n=e/u,r=s+(o*.96-s)*n,i=(t===`broad`?.52:.44)*(1-n*.88)**1.15*(n<.18?1.25:1),a=Math.sin(n*Math.PI)*d,c=Math.sin(n*Math.PI)*f,l=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2;l.push([a+Math.cos(t)*i,r,c+Math.sin(t)*i])}p.push({ring:l,t:n})}for(let e=0;e<u;e++){let t=p[e].ring,n=p[e+1].ring,r=.3+p[e].t*.25,i=.3+p[e+1].t*.25;for(let e=0;e<6;e++){let a=(e+1)%6;l(t[e],n[e],n[a],t[a],0,r,i,i,r,.35)}}let m=(e,t,r,i,a,o,s,u,d,f=!1)=>{let p=Math.cos(i),m=Math.sin(i),h=-Math.sin(i),g=Math.cos(i),_=i=>{let o=a*i,c=-s*i**1.38+i**2.8*(s*.22),l=i>.1&&i<.95?(n()-.5)*.09:0;return[e+p*o,t+c+l,r+m*o]},v=_(0),y=_(.46),b=_(1),x=o*.34,S=o*(f?.92:1),C=u*.95,w=u*.72,T=[v[0],v[1]+C*.45,v[2]],E=[v[0]+h*x,v[1]-C*.18,v[2]+g*x],D=[v[0],v[1]-C*.65,v[2]],O=[v[0]-h*x,v[1]-C*.18,v[2]-g*x],k=[y[0],y[1]+w*.42,y[2]],A=[y[0]+h*S,y[1]-w*.28,y[2]+g*S],j=[y[0],y[1]-w*.78,y[2]],M=[y[0]-h*S,y[1]-w*.28,y[2]-g*S],N=[b[0],b[1]-w*.12,b[2]],P=f?.52:.22,F=f?.78:.72,I=.98;if(l(T,E,A,k,1,P*1.1,P*.85,F*.92,F*1.05,.22),l(T,k,M,O,1,P*1.1,F*1.05,F*.92,P*.85,.22),l(E,D,j,A,1,P*.65,P*.4,F*.44,F*.74,.18),l(D,O,M,j,1,P*.4,P*.65,F*.74,F*.44,.18),c(k[0],k[1],k[2],A[0],A[1],A[2],N[0],N[1],N[2],1,F*1.05,F*.92,I,.25),c(k[0],k[1],k[2],N[0],N[1],N[2],M[0],M[1],M[2],1,F*1.05,I,F*.92,.25),c(A[0],A[1],A[2],j[0],j[1],j[2],N[0],N[1],N[2],1,F*.78,F*.46,I*.82,.2),c(j[0],j[1],j[2],M[0],M[1],M[2],N[0],N[1],N[2],1,F*.46,F*.78,I*.82,.2),d>.04){let e=_(.1),t=_(.42),n=_(.76),r=o*.28,i=o*.66,a=[e[0],e[1]+C*.34+d*.65,e[2]],s=[e[0]+h*r,e[1]+C*.12,e[2]+g*r],u=[e[0]-h*r,e[1]+C*.12,e[2]-g*r],f=[t[0],t[1]+w*.34+d*.88,t[2]],p=[t[0]+h*i,t[1]+w*.08,t[2]+g*i],m=[t[0]-h*i,t[1]+w*.08,t[2]-g*i],v=[n[0],n[1]+w*.18+d*.28,n[2]];l(a,s,p,f,2,.78,.62,.82,.98,.48),l(a,f,m,u,2,.78,.98,.82,.62,.48),c(f[0],f[1],f[2],p[0],p[1],p[2],v[0],v[1],v[2],2,.98,.82,.94,.48),c(f[0],f[1],f[2],v[0],v[1],v[2],m[0],m[1],m[2],2,.98,.94,.82,.48),c(p[0],p[1],p[2],v[0],v[1]-d*.24,v[2],v[0],v[1],v[2],2,.65,.72,.9,.35),c(m[0],m[1],m[2],v[0],v[1],v[2],v[0],v[1]-d*.24,v[2],2,.65,.9,.72,.35)}},h=t===`far`?8:12,g=t===`broad`?4.35:t===`far`?3.85:3.95,_=t===`broad`?.55:.85,v=o-.55,y=n()*Math.PI*2;for(let e=0;e<h;e++){let r=e/Math.max(1,h-1),i=_+(v-_)*r**.92,a=Math.sin((i-s)/(o-s)*Math.PI)*d,c=Math.sin((i-s)/(o-s)*Math.PI)*f,l=(1-r*.82)**(t===`broad`?.82:.94),u=t===`far`?Math.max(4,Math.round(6-r*2.2)):Math.max(4,Math.round((t===`broad`?7.5:7)-r*2.8));y+=2.399963;for(let e=0;e<u;e++){if(r>.22&&r<.86&&u>=5&&n()<.14)continue;let o=y+e/u*Math.PI*2+(n()-.5)*(.58/u*4.5),s=g*l*(.64+n()*.72),d=i+(n()-.5)*.68*(1-r*.35),f=(.46+s*.27)*(.78+n()*.42),p=s*(.36+(1-r)*.19)*(.74+n()*.46),h=(.28+s*.12)*(.82+n()*.34),_=n()>.34?(.14+l*.26+n()*.14)*(t===`broad`?1.15:1):0;if(m(a,d,c,o,s,f,p,h,_,!1),t!==`far`&&s>1.05){let i=Math.cos(o),l=Math.sin(o),u=s*(.32+n()*.16),g=d-p*(u/s)**1.38+.03,v=a+i*u,y=c+l*u;for(let e of[-1,1]){if(r>.72&&n()<.4)continue;let t=o+e*(.5+n()*.26),i=s*(.44+n()*.18),a=f*.56,c=i*.4,l=n()>.56?_*.48:0;m(v,g,y,t,i,a,c,h*.64,l,!0)}if(t===`close`&&r<.64&&s>1.5){let t=s*(.6+n()*.12),r=t/s,u=d-p*r**1.38+r**2.8*(p*.22),g=a+i*t,_=c+l*t,v=e%2==0?1:-1;for(let e of[v,-v]){if(e!==v&&n()<.45)continue;let t=o+e*(.58+n()*.3),r=s*(.3+n()*.14),i=f*.36,a=r*.48;m(g,u-.04,_,t,r,i,a,h*.44,0,!0)}}}}}let b=o-.55,x=Math.sin(.95*Math.PI)*d,S=Math.sin(.95*Math.PI)*f;for(let e=0;e<5;e++){let t=e/5*Math.PI*2+n()*.45;m(x,b-.18,S,t,.85+n()*.25,.34,.26,.26,n()>.4?.14:0,!0)}let C=o+.25,w=.22;for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=(e+1)/5*Math.PI*2;c(x+Math.cos(t)*w,b-.15,S+Math.sin(t)*w,x,C,S,x+Math.cos(n)*w,b-.15,S+Math.sin(n)*w,1,.82,1,.82,.4)}let T=new An;return T.setAttribute(`position`,new G(r,3)),T.setAttribute(`normal`,new G(i,3)),T.setAttribute(`aMat`,new G(a,3)),T}function Kc(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let e=0;e<t.count;e++){let i=`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`,a=r.get(i);a||(a=[0,0,0,[]],r.set(i,a)),a[0]+=n.getX(e),a[1]+=n.getY(e),a[2]+=n.getZ(e),a[3].push(e)}for(let e of r.values()){let t=Math.hypot(e[0],e[1],e[2])||1,r=e[0]/t,i=e[1]/t,a=e[2]/t;for(let t of e[3])n.setXYZ(t,r,i,a)}n.needsUpdate=!0}function qc(e=1){let t=[],n=[],r=[],i=[],a=(e,a,o,s,c,l,u,d,f=!1)=>{let p=f?new Ps(1,20,12):new Ps(1,22,16),m=p.attributes.position,h=Math.cos(u),g=Math.sin(u);for(let t=0;t<m.count;t++){let n=m.getX(t),r=m.getY(t),i=m.getZ(t),u,p,_;if(f){let e=1+.14*Math.sin(Math.atan2(i,n)*3+d);u=n*s*e,_=i*l*e,p=r>0?r**.72*c*(.85+.2*Math.cos(n*2.5+d)):r*1.15}else{let e=r*.44+n*.89,t=n*.62-i*.78+r*.35,a=1-Math.abs(Math.sin(e*2+i*1.2+d*.4)),o=1-Math.abs(Math.cos(t*2.4+d*.9)),f=.5+.5*Math.sin(n*3.9+i*3.1-r*3.2),m=.68+.36*a+.2*o+.08*f,h=(Math.abs(n)**2.5+Math.abs(r)**2.5+Math.abs(i)**2.5+1e-4)**(1/2.5),g=.58,v=n*.42000000000000004+n/h*g,y=r*.42000000000000004+r/h*g,b=i*.42000000000000004+i/h*g,x=r<0?1+-r*.42:1-r*.14;u=v*s*m*x+(r>0?r*.18:0),_=b*l*m*x-(r>0?r*.12:0),p=y*c*(r>0?.82+.32*a:1.05)}let v=u*h-_*g+e,y=u*g+_*h+o;m.setXYZ(t,v,p+a,y)}Kc(p);let _=p.attributes.normal,v=t.length/3;for(let i=0;i<m.count;i++){let a=m.getX(i),s=m.getY(i),c=m.getZ(i);if(t.push(a,s,c),n.push(_.getX(i),_.getY(i),_.getZ(i)),f)r.push(0,.86+Math.min(.14,Math.max(0,s*.25)),d);else{let t=B.smoothstep(s,-.25,.14),n=Math.hypot(a-e*.5,c-o*.5),i=B.clamp(.48+s*.42+n*.14,.36,1);r.push(t,i,d)}}let y=p.index;for(let e=0;e<y.count;e++)i.push(v+y.getX(e));p.dispose()};a(0,0,0,1.24,.92,.88,0,e,!1),a(.95,-.26,.34,.66,.52,.58,.72,e+17,!1),a(-.82,-.34,-.28,.52,.4,.48,-.95,e+41,!1),a(.08,-.3,.06,1.72,.32,1.35,.2,e+5,!0);let o=new An;return o.setAttribute(`position`,new G(t,3)),o.setAttribute(`normal`,new G(n,3)),o.setAttribute(`aProp`,new G(r,3)),o.setIndex(i),o}function Jc(e=311){let t=[],n=[],r=[],i=[],a=(e,a,o,s,c,l,u,d,f,p,m=0)=>{let h=-1.55,g=c-h,_=new Xn(s*2,g,l*2,6,9,6),v=_.attributes.position,y=_.attributes.normal,b=Math.cos(u),x=Math.sin(u),S=p*.137%1,C=Math.sin(p*1.7)*.24*c,w=Math.cos(p*2.3)*.22*c,T=new Uint8Array(v.count),E=new Float32Array(v.count);for(let t=0;t<v.count;t++){T[t]=+(y.getY(t)>.5);let n=v.getX(t),r=v.getY(t),i=v.getZ(t),u=n/Math.max(.01,s),m=i/Math.max(.01,l),_=B.clamp((r+g*.5)/Math.max(.01,g),0,1);E[t]=_;let S=1-_**1.35*.24,D=_<.28?((.28-_)/.28)**1.5*.26:0,O=_>.85?Math.sin((_-.85)/.15*Math.PI*.85)*.075:0,k=Math.sin(_*15.5+p*2.1+u*.6),A=.068*Math.sign(k)*Math.abs(k)**.62*Math.sin(_*Math.PI),j=.065*Math.cos(_*9+u*2.4-m*2.1+p)*Math.sin(_*Math.PI),M=S+D+O+A+j,N=Math.max(0,1-u*u),P=Math.max(0,1-m*m),F=Math.sin(_*Math.PI),I=Math.abs(Math.sin(m*3.8+p+_*1.4))-.55,L=Math.abs(Math.cos(u*3.8-p+_*1.2))-.55,ee=-.15*P*Math.abs(u)*F*(.45+.55*I),te=-.15*N*Math.abs(m)*F*(.45+.55*L),ne=n*M+ee*Math.sign(n||1)+_*d,re=i*M+te*Math.sign(i||1)+_*f,ie=.06*Math.abs(Math.sin(u*2.6+p))*Math.cos(m*1.8-p),ae=h+(c+u*C+m*w+ie-h)*_;if(_>.99){let e=Math.max(0,1-u*u)*Math.max(0,1-m*m)*.055*c;ae+=e}let oe=ne*b-re*x+e,se=ne*x+re*b+o;v.setXYZ(t,oe,ae+a,se)}_.computeVertexNormals();let D=_.attributes.normal,O=t.length/3;for(let i=0;i<v.count;i++){let a=v.getX(i),c=v.getY(i),u=v.getZ(i),d=E[i];if(t.push(a,c,u),n.push(D.getX(i),D.getY(i),D.getZ(i)),T[i]){let t=Math.hypot(a-e,u-o)/Math.max(.5,Math.hypot(s,l));r.push(0,B.clamp(1.03-t*.14,.86,1.04),S)}else{let e=B.smoothstep(d,.22,.36)*(1-B.smoothstep(d,.9,.985)),t=1-.36*Math.exp(-(((d-.86)/.09)**2)),n=B.lerp(.36,1,B.smoothstep(d,.14,.58)),i=Math.hypot(a,u),o=B.lerp(1-m,1,B.clamp(i/1.55,0,1));r.push(e,B.clamp(n*t*o,.2,1.04),S)}}let k=_.index;for(let e=0;e<k.count;e++)i.push(O+k.getX(e));_.dispose()};a(0,0,0,.86,1.24,.5,.04,.14,.2,e+1,.2),a(-.9,-.1,.14,.66,.94,.42,-.26,-.18,.14,e+19,.3),a(.92,-.14,-.12,.7,.84,.44,.29,.16,.24,e+37,.3),a(-.24,-.22,.54,.6,.56,.32,.15,-.08,.26,e+53,.38),a(.38,-.24,-.46,.62,.66,.34,-.18,.1,-.1,e+71,.32),a(-1.42,-.42,.58,.32,.34,.24,.52,-.06,.08,e+89,.15),a(1.38,-.44,.48,.28,.28,.22,-.48,.07,.05,e+103,.15),a(.18,-.46,.98,.3,.25,.2,.24,-.04,.06,e+127,.12);let o=new Ps(1,26,12),s=o.attributes.position;for(let t=0;t<s.count;t++){let n=s.getX(t),r=s.getY(t),i=s.getZ(t),a=Math.atan2(i,n),o=1+.16*Math.sin(a*2+e)+.1*Math.cos(a*3-e),c=n*1.56*o,l=i*1.04*o,u=r>0?r**.96*.24*(.76+.24*Math.sin(n*2.4+i*2.1))-.24:r*1.85-.24;s.setXYZ(t,c,u,l)}Kc(o);let c=o.attributes.normal,l=t.length/3;for(let e=0;e<s.count;e++)t.push(s.getX(e),s.getY(e),s.getZ(e)),n.push(c.getX(e),c.getY(e),c.getZ(e)),r.push(0,.85,.5);let u=o.index;for(let e=0;e<u.count;e++)i.push(l+u.getX(e));o.dispose();let d=new An;return d.setAttribute(`position`,new G(t,3)),d.setAttribute(`normal`,new G(n,3)),d.setAttribute(`aProp`,new G(r,3)),d.setIndex(i),d}function Yc(){let e=[],t=[],n=[];for(let n=0;n<=14;n++){let r=n/14,i=(.5-r)*11,a=0;if(r<.78)a=(r/.78)**1.85;else{let e=(r-.78)/.22;a=Math.cos(e*Math.PI*.5)}for(let n=0;n<=12;n++){let o=n/12,s=(o-.5)*7.6,c=Math.cos((o-.5)*Math.PI),l=r===0||r===14||n===0||n===12?-.95:0,u=a*c*2.15+l;e.push(s,u,i),t.push(0,1,0)}}for(let e=0;e<14;e++)for(let t=0;t<12;t++){let r=e*13+t,i=r+1,a=r+13,o=a+1;n.push(r,a,i),n.push(i,a,o)}let r=new An;r.setAttribute(`position`,new G(e,3)),r.setAttribute(`normal`,new G(t,3));let i=new Float32Array(e.length/3*3);for(let t=0;t<e.length/3;t++)i[t*3]=0,i[t*3+1]=1,i[t*3+2]=.5;return r.setAttribute(`aProp`,new G(i,3)),r.setIndex(n),r.computeVertexNormals(),r}function Xc(e){let t=new vo,n=[],r=[],i=[],a={uSunDir:{value:new U(.4,.5,.5)},uSunElev:{value:.36},uSunColor:{value:new W(1,.94,.85)},uSunIntensity:{value:2.15},uShadowSky:{value:new W(.32,.48,.78)},uShadowFill:{value:.64},uGroundBounce:{value:new W(.46,.56,.74)},uSSSColor:{value:new W(.14,.48,.9)},uCloudShadowStrength:{value:.44},uValleyCloudAlt:{value:1480},uValleyCloudDensity:{value:.68},uHorizonBlend:{value:new Ge(0,0,1,0)},uFogColor:{value:new W(.42,.57,.78)},uFogDensity:{value:46e-6},uCamPos:{value:new U},uStorm:{value:0},uTime:{value:0},uTwilight:{value:0}},o=(t,n=!0)=>new ir({uniforms:{...a,uMode:{value:t},uGraniteAlbedo:{value:e.textures.graniteAlbedo},uGraniteNormal:{value:e.textures.graniteNormal},uIceNormal:{value:e.textures.iceNormal},uSnowNormal:{value:e.textures.snowNormal},uSnowCavity:{value:e.textures.snowCavity},uCoreDem:{value:e.textures.coreDem},uCoreAux1:{value:e.textures.coreAux1},uCoreAux2:{value:e.textures.coreAux2}},vertexShader:n?`
      attribute vec3 aProp; // x = expose [0=snow collar/cap .. 1=bare rock/ice], y = cavityAO, z = strataSeed
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vProp;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        // True inverse-transpose normal transform for orthogonal rotation + non-uniform scale (prevents skewed lighting!)
        vec3 c0 = instanceMatrix[0].xyz;
        vec3 c1 = instanceMatrix[1].xyz;
        vec3 c2 = instanceMatrix[2].xyz;
        vec3 invSq = vec3(1.0 / max(1e-5, dot(c0, c0)), 1.0 / max(1e-5, dot(c1, c1)), 1.0 / max(1e-5, dot(c2, c2)));
        mat3 nMat = mat3(c0 * invSq.x, c1 * invSq.y, c2 * invSq.z);
        vWorldNormal = normalize(nMat * normal);
        vWorldPos = wp.xyz;
        vProp = aProp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `:`
      attribute vec3 aProp;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vProp;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec3 c0 = modelMatrix[0].xyz;
        vec3 c1 = modelMatrix[1].xyz;
        vec3 c2 = modelMatrix[2].xyz;
        vec3 invSq = vec3(1.0 / max(1e-5, dot(c0, c0)), 1.0 / max(1e-5, dot(c1, c1)), 1.0 / max(1e-5, dot(c2, c2)));
        mat3 nMat = mat3(c0 * invSq.x, c1 * invSq.y, c2 * invSq.z);
        vWorldNormal = normalize(nMat * normal);
        vWorldPos = wp.xyz;
        vProp = aProp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uGraniteAlbedo;
      uniform sampler2D uGraniteNormal;
      uniform sampler2D uIceNormal;
      uniform sampler2D uSnowNormal;
      uniform sampler2D uSnowCavity;
      uniform sampler2D uCoreDem;
      uniform sampler2D uCoreAux1;
      uniform sampler2D uCoreAux2;
      uniform vec3 uSunDir;
      uniform float uSunElev;
      uniform vec3 uSunColor;
      uniform float uSunIntensity;
      uniform vec3 uShadowSky;
      uniform float uShadowFill;
      uniform vec3 uGroundBounce;
      uniform vec3 uSSSColor;
      uniform float uCloudShadowStrength;
      uniform float uValleyCloudAlt;
      uniform float uValleyCloudDensity;
      uniform vec4 uHorizonBlend;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uCamPos;
      uniform float uStorm;
      uniform float uTime;
      uniform float uTwilight;
      uniform float uMode;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vProp;

      const float CORE_HALF = ${bc.toFixed(1)};

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // Exact match to terrain_renderer.js cloudShadowAt()!
      float cloudShadowAt(vec2 xz, float t) {
        vec2 p = (xz - vec2(t * 22.0, t * 8.5)) * 0.00052;
        float n = vnoise2(p) * 0.62 + vnoise2(p * 2.15 + vec2(7.3, -4.1)) * 0.38;
        return smoothstep(0.50, 0.78, n);
      }

      vec3 blendTriNormal(vec3 baseN, vec3 nX, vec3 nY, vec3 nZ, vec3 w, float strength) {
        vec3 wnX = vec3(0.0, nX.y, nX.x);
        vec3 wnY = vec3(nY.x, 0.0, nY.y);
        vec3 wnZ = vec3(nZ.x, nZ.y, 0.0);
        return normalize(baseN + (wnX * w.x + wnY * w.y + wnZ * w.z) * strength);
      }

      void main() {
        vec3 baseN = normalize(vWorldNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(uCamPos - vWorldPos);
        float dist = length(vWorldPos - uCamPos);
        float closeFade = 1.0 - smoothstep(18.0, 180.0, dist);
        float expose = clamp(vProp.x, 0.0, 1.0);
        float cavVertAO = clamp(vProp.y, 0.20, 1.05);

        // Per-fragment real Chamonix terrain horizon shadow, DEM Sky-View Factor AO & drifting cloud shadow (1:1 with terrain_renderer.js!)
        vec2 xz = vWorldPos.xz;
        vec2 pUv = clamp((xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
        vec3 aux1 = texture2D(uCoreAux1, pUv).rgb;
        vec3 aux2 = texture2D(uCoreAux2, pUv).rgb;
        float demAO = texture2D(uCoreDem, pUv).b;
        float hAng = dot(vec4(aux1.g, aux1.b, aux2.r, aux2.g) * 1.5707963, uHorizonBlend);
        float mtnShadow = smoothstep(-0.020, 0.044, uSunElev - hAng);
        mtnShadow = mix(mtnShadow, 0.32, uStorm * 0.85);
        float csh = cloudShadowAt(xz, uTime) * uCloudShadowStrength * (1.0 - uStorm * 0.8);
        float directVis = mtnShadow * (1.0 - csh);
        float envAO = mix(0.42, 1.0, pow(demAO, 1.05));

        // fp32-safe modular world coords prevent precision striping at ±6400m
        vec3 wp = mod(vWorldPos, 64.0);
        vec3 w = pow(abs(baseN), vec3(4.0));
        w /= max(w.x + w.y + w.z, 1e-4);

        vec3 N = baseN;
        vec3 alb = vec3(0.84, 0.88, 0.92);
        vec3 sss = vec3(0.0);
        vec3 spec = vec3(0.0);
        vec3 H = normalize(L + V);
        float propSnowMask = 0.0;

        if (uMode < 0.5) {
          // 0. Triplanar Chamonix Protogine Granite Outcrop with snow-drift base collar & crisp snow top-ledge cap!
          float s = 0.24;
          vec2 uvX = vec2(wp.z * s + wp.y * 0.08, wp.y * s);
          vec2 uvY = wp.xz * s;
          vec2 uvZ = vec2(wp.x * s - wp.y * 0.08, wp.y * s);

          vec3 cX = texture2D(uGraniteAlbedo, uvX).rgb;
          vec3 cY = texture2D(uGraniteAlbedo, uvY).rgb;
          vec3 cZ = texture2D(uGraniteAlbedo, uvZ).rgb;
          vec3 cMacro = texture2D(uGraniteAlbedo, wp.xz * 0.065 + vec2(wp.y * 0.04, -wp.y * 0.03)).rgb;
          vec3 granTex = (cX * w.x + cY * w.y + cZ * w.z) * (0.58 + 0.72 * cMacro);

          vec3 nX = texture2D(uGraniteNormal, uvX).xyz * 2.0 - 1.0;
          vec3 nY = texture2D(uGraniteNormal, uvY).xyz * 2.0 - 1.0;
          vec3 nZ = texture2D(uGraniteNormal, uvZ).xyz * 2.0 - 1.0;
          vec3 rockN = blendTriNormal(baseN, nX, nY, nZ, w, 0.92 * (0.45 + 0.55 * closeFade));

          vec2 sUv = wp.xz * 0.26;
          vec3 sN = texture2D(uSnowNormal, sUv).xyz * 2.0 - 1.0;
          float sCav = texture2D(uSnowCavity, sUv).r;
          vec3 snowN = normalize(baseN + vec3(sN.x, 0.0, sN.y) * (0.28 * closeFade + 0.08));

          float topSnow = smoothstep(0.66, 0.88, baseN.y + (rockN.y - baseN.y) * 0.35 + (cMacro.r - 0.5) * 0.16);
          float snowMask = clamp(max(topSnow, 1.0 - expose), 0.0, 1.0);
          float creviceAO = smoothstep(0.14, 0.68, granTex.r);
          vec3 granAlb = granTex * vec3(0.38, 0.37, 0.41) * mix(vec3(0.28, 0.32, 0.42), vec3(1.26, 1.12, 0.98), creviceAO);
          vec3 snowAlb = mix(vec3(0.78, 0.83, 0.89), vec3(0.89, 0.92, 0.96), sCav * 0.45 + 0.45);
          alb = mix(granAlb, snowAlb, snowMask);
          N = normalize(mix(rockN, snowN, snowMask));

          float NdotH = max(0.0, dot(N, H));
          float micaSpec = pow(NdotH, 34.0) * (0.20 + 0.28 * (1.0 - creviceAO)) * (1.0 - snowMask);
          float snowSpec = pow(NdotH, 24.0) * 0.22 * snowMask;
          spec = uSunColor * (micaSpec + snowSpec) * uSunIntensity * directVis * 0.48 * (1.0 - uStorm * 0.82);
        } else if (uMode < 1.5) {
          // 1. Authentic Chamonix Vallée Blanche Glacial Serac Icefall:
          //    Mostly compressed frosted white-grey firn snow & fractured pale icy slate!
          //    Subtle cool glacial blue ONLY emerges inside deep fractured cavities & shaded overhangs (NEVER bright neon aqua!)
          float s1 = 0.22;
          float s2 = 0.068;
          vec2 uvX = vec2(wp.z * s1, wp.y * s1 * 1.15);
          vec2 uvY = wp.xz * s1;
          vec2 uvZ = vec2(wp.x * s1, wp.y * s1 * 1.15);
          vec3 nX = texture2D(uIceNormal, uvX).xyz * 2.0 - 1.0;
          vec3 nY = texture2D(uIceNormal, uvY).xyz * 2.0 - 1.0;
          vec3 nZ = texture2D(uIceNormal, uvZ).xyz * 2.0 - 1.0;
          vec3 nMacro = texture2D(uIceNormal, wp.xz * s2 + vec2(wp.y * s2, -wp.y * s2)).xyz * 2.0 - 1.0;

          // Organic glacier fracture micro-grain & vertical dust/conchoidal veining
          float gX = texture2D(uGraniteAlbedo, vec2(wp.z * 0.16, wp.y * 0.24)).r;
          float gZ = texture2D(uGraniteAlbedo, vec2(wp.x * 0.16, wp.y * 0.24)).r;
          float gY = texture2D(uGraniteAlbedo, wp.xz * 0.16).r;
          float iceGrain = gX * w.x + gY * w.y + gZ * w.z;

          vec3 iceN = normalize(blendTriNormal(baseN, nX, nY, nZ, w, 0.94 * (0.42 + 0.58 * closeFade))
                              + vec3(nMacro.x, nMacro.y * 0.35, nMacro.z) * 0.26);

          vec2 sUv = wp.xz * 0.18 + vec2(wp.y * 0.07, -wp.y * 0.05);
          vec3 sN = texture2D(uSnowNormal, sUv).xyz * 2.0 - 1.0;
          float sCav = texture2D(uSnowCavity, sUv).r;
          vec3 snowN = normalize(baseN + vec3(sN.x, 0.0, sN.y) * (0.30 * closeFade + 0.09));

          // Combine baked snow collar/cornice cap (expose=0) + upward-facing snow shelves!
          float topShelf = smoothstep(0.68, 0.88, baseN.y + (nMacro.y * 0.12));
          float frostRim = smoothstep(0.58, 0.88, iceGrain) * 0.28;
          float snowMask = clamp(max(topShelf, 1.0 - expose), 0.0, 1.0);
          propSnowMask = snowMask;

          // Authentic natural glacier ice stratification (layered horizontal firn bands & vertical conchoidal fractures)
          float firnNoise = vnoise2(vec2(wp.y * 1.15 + vProp.z * 7.0, (wp.x + wp.z) * 0.18));
          float firnBand = smoothstep(0.24, 0.74, firnNoise + (iceGrain - 0.5) * 0.44);
          float crackDark = smoothstep(0.18, 0.58, iceGrain);

          // Real physical glacier reflectance:
          //  - Sunlit outer fractured firn is dusty frosted off-white / pale icy blue-grey (adapts cleanly to Alpenglow rose, Afternoon warm cream, Storm flat grey!)
          //  - Deep muted glacier slate-cerulean appears strictly inside recessed cavity crevices & overhangs!
          vec3 cleftBlue  = vec3(0.20, 0.37, 0.54);
          vec3 firnMid    = vec3(0.54, 0.67, 0.78);
          vec3 frostedIce = vec3(0.79, 0.85, 0.90);
          float deepMask = clamp((1.0 - cavVertAO) * 1.55 + (1.0 - crackDark) * 0.58, 0.0, 1.0);
          vec3 iceAlb = mix(firnMid, frostedIce, clamp(firnBand * 0.58 + frostRim, 0.0, 1.0));
          iceAlb = mix(iceAlb, cleftBlue, deepMask * 0.78);
          // Subtle pale turquoise-slate hue shift only where thick sunlit ice absorbs red internally (never neon!)
          vec3 snowAlb = mix(vec3(0.78, 0.83, 0.89), vec3(0.89, 0.92, 0.96), sCav * 0.45 + 0.45);
          alb = mix(iceAlb, snowAlb, snowMask);
          N = normalize(mix(iceN, snowN, snowMask));

          // Strictly sunlight-coupled, preset-adaptive subsurface scattering (drops cleanly to 0 in shadow & storm, tints warm in Alpenglow!)
          float NdotV = max(0.0, dot(N, V));
          float fres = pow(1.0 - NdotV, 3.6);
          float back = pow(clamp(dot(V, -L + N * 0.44), 0.0, 1.0), 3.2);
          float sunLum = dot(uSunColor, vec3(0.299, 0.587, 0.114));
          vec3 sssTint = mix(uSSSColor, uSunColor * vec3(0.52, 0.78, 1.0), 0.32);
          sss = sssTint * (back * 0.30 + fres * 0.05) * (1.0 - snowMask * 0.65) * directVis * sunLum * (1.0 - uStorm * 0.85);

          float NdotH = max(0.0, dot(N, H));
          float iceSpec = (pow(NdotH, 54.0) * 0.36 + pow(NdotH, 16.0) * 0.14) * (1.0 - snowMask * 0.65);
          float snowSpec = pow(NdotH, 24.0) * 0.22 * snowMask;
          spec = mix(uSunColor, vec3(0.95, 0.98, 1.0), 0.25) * (iceSpec + snowSpec) * uSunIntensity * directVis * 0.44 * (1.0 - uStorm * 0.82);
        } else {
          // 3. Natural sculpted snow wind-lip kicker (dual-scale sastrugi normal + cavity AO + glossy cornice gleam!)
          vec2 uv1 = wp.xz * 0.14;
          vec2 uv2 = wp.xz * 0.42;
          vec3 sN1 = texture2D(uSnowNormal, uv1).xyz * 2.0 - 1.0;
          vec3 sN2 = texture2D(uSnowNormal, uv2).xyz * 2.0 - 1.0;
          float c1 = texture2D(uSnowCavity, uv1).r;
          float c2 = texture2D(uSnowCavity, uv2).r;
          float cav = c1 * 0.60 + c2 * 0.40;
          N = normalize(baseN + vec3(sN1.x, 0.0, sN1.y) * 0.26 + vec3(sN2.x, 0.0, sN2.y) * (0.22 * closeFade));
          alb = mix(vec3(0.78, 0.83, 0.89), vec3(0.89, 0.92, 0.96), cav * 0.48 + clamp(N.y * 0.5 + 0.5, 0.0, 1.0) * 0.32 + 0.20);
          float back = pow(clamp(dot(V, -L + N * 0.38), 0.0, 1.0), 3.0);
          sss = uSSSColor * back * 0.28 * directVis * (1.0 - uStorm * 0.78);
          float NdotH = max(0.0, dot(N, H));
          float fres = pow(1.0 - max(0.0, dot(N, V)), 3.2);
          spec = uSunColor * (pow(NdotH, 28.0) * 0.26 + fres * 0.12) * uSunIntensity * directVis * 0.44 * (1.0 - uStorm * 0.82);
        }

        // Exact 1:1 terrain_renderer.js lighting hierarchy!
        float NdotL = max(0.0, dot(N, L));
        float wrapN = max(0.0, (dot(N, L) + 0.06) / 1.06);
        float diff = (uMode < 0.5) ? NdotL : mix(NdotL, wrapN, 0.14);
        // Baked inter-slab crevice occlusion shadows direct sun softly inside tight serac fissures
        float localDirectAO = mix(0.32, 1.0, smoothstep(0.24, 0.82, cavVertAO));
        vec3 direct = uSunColor * uSunIntensity * diff * directVis * localDirectAO;

        float skyFactor = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
        float shadowMicro = clamp(0.76 + 0.30 * dot(N, normalize(vec3(-L.x, 0.72, -L.z))), 0.56, 1.22);
        vec3 fill = mix(uGroundBounce * 0.64, uShadowSky, skyFactor) * uShadowFill * envAO * cavVertAO * shadowMicro;

        // Subtle deeper alpine blue-cyan glacial translucency strictly on EXPOSED sheared ice walls (NEVER glowing on snow collars/caps!)
        if (uMode > 0.5 && uMode < 1.5) {
          float iceOnly = 1.0 - propSnowMask;
          float cleftShade = (1.0 - clamp(cavVertAO, 0.22, 1.0)) * (1.0 - clamp(NdotL * directVis, 0.0, 1.0));
          fill *= mix(vec3(1.0), vec3(0.76, 0.94, 1.16), cleftShade * 0.72 * iceOnly * (1.0 - uStorm * 0.75));
          // Calibrated internal glacial sky-scatter ONLY on exposed sheared ice faces so Alpenglow seracs stay sculptural & deep
          float iceLift = iceOnly * (1.0 - uStorm * 0.75) * (0.04 + 0.10 * uTwilight) * (1.0 - clamp(NdotL * directVis, 0.0, 1.0));
          fill += mix(uShadowSky * 0.65, uSSSColor * 0.55 + vec3(0.05, 0.16, 0.28), 0.55) * iceLift * (0.45 + 0.55 * clamp(cavVertAO, 0.25, 1.0));
        }

        vec3 col = alb * (direct + fill) + sss + spec;

        // Exact 1:1 terrain_renderer.js aerial perspective (altitude haze + sun forward scatter + low-valley mist!)
        float distFog = clamp(1.0 - exp(-dist * uFogDensity * (1.0 + 0.25 * max(0.0, (2500.0 - vWorldPos.y) / 1500.0))), 0.0, 0.94);
        float sunScatter = pow(max(0.0, dot(-V, L)), 4.0) * (1.0 - uStorm * 0.9);
        vec3 aerialCol = mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter);
        col = mix(col, aerialCol, distFog);

        if (vWorldPos.y < uValleyCloudAlt + 260.0) {
          float hBand = 1.0 - smoothstep(uValleyCloudAlt - 180.0, uValleyCloudAlt + 260.0, vWorldPos.y);
          float mistNoise = 0.65 + 0.35 * vnoise2(xz * 0.0008 + vec2(uTime * 0.006, 0.0));
          float mistScale = mix(1.0, 0.56, uTwilight);
          float valleyFog = clamp(hBand * uValleyCloudDensity * mistNoise * mistScale * smoothstep(140.0, 900.0, dist), 0.0, 0.90);
          vec3 cloudMistCol = mix(uShadowSky * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62);
          col = mix(col, cloudMistCol, valleyFog);
        }

        // Alpha = 0.55 marks opaque world geometry (blurs with world AND cleanly occludes god-rays!)
        gl_FragColor = vec4(col, 0.55);
      }
    `}),s=null;if(e.meta&&e.meta.aiguilleSpire){let n=o(0,!1);s=Wc(e.meta.aiguilleSpire,e,n),t.add(s.group)}let c=new Ms(.044,.054,2.65,8),l=Vc(new Rs({color:4929835,roughness:.86})),u=new Ms(.049,.05,.28,8),d=Vc(new Rs({color:14701090,roughness:.52})),f=new Ps(.18,12,8),p=f.attributes.position,m=new Float32Array(p.count*3);for(let e=0;e<p.count;e++){let t=p.getY(e);p.setY(e,t>0?t*.16:t*.85),m[e*3]=0,m[e*3+1]=.8,m[e*3+2]=.5}f.computeVertexNormals(),f.setAttribute(`aProp`,new bn(m,3));let h=o(2,!1),g=new U(0,1,0),_=new U;for(let n of e.meta.dropZones){let r=Math.cos(n.yaw),a=Math.sin(n.yaw);for(let o of[-4.2,4.2]){let s=n.x+r*o,p=n.z+a*o,m=e.sampleTerrain(s,p),v=m.y,y=new K(c,l);y.position.set(s,v+.78,p),y.rotation.z=o>0?-.045:.045,y.castShadow=!0;let b=new K(u,d);b.position.set(0,1.02,0),b.castShadow=!0,y.add(b),t.add(y);let x=new K(f,h);_.set(m.nx,m.ny,m.nz).normalize(),x.quaternion.setFromUnitVectors(g,_),x.position.set(s-_.x*.008,v-_.y*.008,p-_.z*.008),t.add(x),i.push({x:s,y:v,z:p,nx:m.nx,ny:m.ny,nz:m.nz,radius:.34,height:2.1,opacity:.72,kind:3})}}let v=new ir({uniforms:{...a,uSnowNormal:{value:e.textures.snowNormal},uSnowCavity:{value:e.textures.snowCavity},uCoreAux1:{value:e.textures.coreAux1},uCoreAux2:{value:e.textures.coreAux2}},side:2,vertexShader:`
      attribute vec3 aMat;  // x = matType (0=bark, 1=needles, 2=snowPillow), y = coreAO, z = hNorm
      attribute float aTint;
      uniform sampler2D uCoreAux1;
      uniform sampler2D uCoreAux2;
      uniform vec4 uHorizonBlend;
      uniform float uSunElev;
      uniform float uStorm;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vMat;
      varying float vTint;
      varying float vMtnSun;
      const float CORE_HALF = ${bc.toFixed(1)};
      void main() {
        vMat = aMat;
        vTint = aTint;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        mat3 nMat = mat3(instanceMatrix);
        vWorldNormal = normalize(nMat * normal);
        // Sample real mountain horizon self-shadow at tree base so spruces in valley shadow NEVER glow sunlit!
        vec2 tXZ = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz;
        // Organic elastic cantilever alpine wind-sway + outer bough tip micro-flutter (stronger in Alpine Squall!)
        float phase = mod(tXZ.x * 0.13 + tXZ.y * 0.17, 62.83) + aTint * 6.283;
        float gust = sin(uTime * 1.15 + phase + sin(uTime * 0.42 + mod(tXZ.x, 128.0) * 0.05))
                   + 0.42 * sin(uTime * 2.35 + phase * 1.6);
        float bendMask = pow(clamp(aMat.z, 0.0, 1.0), 1.65);
        float swayAmp = mix(0.11, 0.46, uStorm);
        vec2 windDir = vec2(0.84, 0.54);
        vec2 crossDir = vec2(-0.54, 0.84);
        float lat = sin(uTime * 1.65 + phase * 1.3) * swayAmp * 0.34 * bendMask;
        float tipMask = smoothstep(0.45, 0.98, aMat.y) * smoothstep(0.08, 0.48, aMat.z);
        float flutter = sin(uTime * 4.6 + position.x * 2.1 + position.z * 2.4 + phase) * tipMask * mix(0.028, 0.11, uStorm);
        wp.xz += windDir * (gust * swayAmp * bendMask + flutter) + crossDir * lat;
        wp.y  -= abs(gust * swayAmp * bendMask) * 0.08 + flutter * 0.30;
        vWorldPos = wp.xyz;
        vec2 pUv = clamp((tXZ + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
        vec3 aux1 = texture2D(uCoreAux1, pUv).rgb;
        vec3 aux2 = texture2D(uCoreAux2, pUv).rgb;
        float hAng = dot(vec4(aux1.g, aux1.b, aux2.r, aux2.g) * 1.5707963, uHorizonBlend);
        float mtnSun = smoothstep(-0.025, 0.045, uSunElev - hAng);
        vMtnSun = mix(mtnSun, 0.30, uStorm * 0.85);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uSnowNormal;
      uniform sampler2D uSnowCavity;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunIntensity;
      uniform vec3 uShadowSky;
      uniform float uShadowFill;
      uniform vec3 uSSSColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uCamPos;
      uniform float uStorm;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vMat;
      varying float vTint;
      varying float vMtnSun;

      float hash31(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float vnoise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i);
        float n100 = hash31(i + vec3(1,0,0));
        float n010 = hash31(i + vec3(0,1,0));
        float n110 = hash31(i + vec3(1,1,0));
        float n001 = hash31(i + vec3(0,0,1));
        float n101 = hash31(i + vec3(1,0,1));
        float n011 = hash31(i + vec3(0,1,1));
        float n111 = hash31(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      void main() {
        vec3 N = normalize(gl_FrontFacing ? vWorldNormal : -vWorldNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(uCamPos - vWorldPos);
        float dist = length(vWorldPos - uCamPos);
        float matType = vMat.x;
        float coreAO = clamp(vMat.y, 0.16, 1.0);
        float hNorm = clamp(vMat.z, 0.0, 1.0);
        float closeFade = 1.0 - smoothstep(25.0, 180.0, dist);
        float stormVis = mix(1.0, 0.32, uStorm) * vMtnSun;

        vec3 wMod = mod(vWorldPos, 32.0);
        vec3 col;
        if (matType < 0.5) {
          // 1. Furrowed weathered dark alpine spruce bark
          float barkF = vnoise3(vec3(wMod.x * 5.0, wMod.y * 1.4, wMod.z * 5.0));
          vec3 barkAlb = mix(vec3(0.065, 0.044, 0.032), vec3(0.14, 0.098, 0.072), barkF);
          float NdotL = max(0.0, dot(N, L));
          col = barkAlb * (uSunColor * uSunIntensity * NdotL * stormVis * 0.65 + uShadowSky * uShadowFill * 0.42) * (0.45 + 0.55 * coreAO);
        } else if (matType < 1.5) {
          // 2. Feathery 3D evergreen Norway spruce needles with micro-tuft bump normal, ultra-fine needle shimmer & frosted tips!
          float tuft1 = vnoise3(wMod * 3.8);
          float tuft2 = vnoise3(wMod * 10.5);
          float ultraFade = 1.0 - smoothstep(10.0, 56.0, dist);
          float tuft3 = 0.5;
          if (ultraFade > 0.02) {
            tuft3 = vnoise3(wMod * 24.5);
          }
          float needleGrain = tuft1 * 0.46 + tuft2 * 0.34 + mix(0.5, tuft3, ultraFade) * 0.20;

          // Perturb normal at needle-spray scale so boughs look lush, prickly & photographic up close!
          vec3 bN = normalize(N + vec3((tuft1 - 0.5) * 0.58 + (tuft3 - 0.5) * 0.24 * ultraFade,
                                       (tuft2 - 0.5) * 0.44,
                                       (needleGrain - 0.5) * 0.58) * (0.45 + 0.55 * closeFade));

          // Authentic deep dark Chamonix alpine evergreen hue (rich emerald-pine depth against snow pillows!)
          vec3 deepPine = mix(vec3(0.011, 0.036, 0.018), vec3(0.022, 0.054, 0.024), vTint);
          vec3 tipPine  = mix(vec3(0.026, 0.070, 0.034), vec3(0.044, 0.090, 0.042), vTint);
          vec3 needleAlb = mix(deepPine, tipPine, needleGrain * (0.4 + 0.6 * coreAO));

          // Subtle crystalline hoarfrost dusting only very top-facing outer needles (keeps pine deeply green!)
          float frost = smoothstep(0.58, 0.90, bN.y + (needleGrain - 0.52) * 0.38) * smoothstep(0.45, 0.95, coreAO);
          needleAlb = mix(needleAlb, vec3(0.80, 0.85, 0.92), frost * 0.18);

          // Crown vertical AO + deep inner branch core darkening (creates lush layered silhouette!)
          float crownAO = mix(0.32, 1.05, coreAO) * mix(0.68, 1.05, hNorm);
          float wrapSun = clamp((dot(bN, L) + 0.22) / 1.22, 0.0, 1.0);
          vec3 direct = uSunColor * uSunIntensity * wrapSun * stormVis * 0.86;
          vec3 fill = uShadowSky * uShadowFill * (0.36 + 0.64 * clamp(bN.y * 0.5 + 0.5, 0.0, 1.0));

          // Subtle waxy cuticle / hoarfrost needle specular glint when raking sun kisses outer boughs
          vec3 H = normalize(L + V);
          float waxySpec = pow(max(0.0, dot(bN, H)), 28.0) * (0.04 + 0.14 * frost) * coreAO * stormVis;

          // Warm translucent needle rim glow when backlit by alpine sun (pops dramatically alongside god-rays!)
          float back = pow(clamp(dot(V, -L + bN * 0.25), 0.0, 1.0), 2.5) * (1.0 - uStorm * 0.85) * vMtnSun;
          vec3 rim = vec3(0.13, 0.30, 0.13) * uSunColor * back * coreAO * 1.10;
          col = needleAlb * (direct + fill) * crownAO + rim + uSunColor * waxySpec * uSunIntensity;
        } else {
          // 3. Sculpted 3D rounded snow pillow resting atop each bough (matched 1:1 to mountain snow shader!)
          vec2 sUv = wMod.xz * 0.34 + vec2(wMod.y * 0.18, -wMod.y * 0.14);
          vec3 sN = texture2D(uSnowNormal, sUv).xyz * 2.0 - 1.0;
          vec3 sCav = texture2D(uSnowCavity, sUv).rgb;
          vec3 snowN = normalize(N + vec3(sN.x, 0.0, sN.y) * (0.28 * closeFade + 0.08));

          vec3 snowAlb = mix(vec3(0.76, 0.82, 0.90), vec3(0.90, 0.93, 0.97), sCav.r * 0.48 + hNorm * 0.22 + 0.30);
          float NdotL = max(0.0, dot(snowN, L));
          float wrapN = max(0.0, (dot(snowN, L) + 0.10) / 1.10);
          float diff = mix(NdotL, wrapN, 0.18);

          float aoShade = mix(0.62, 1.04, coreAO);
          vec3 direct = uSunColor * uSunIntensity * diff * stormVis * 0.96;
          vec3 fill = uShadowSky * uShadowFill * (0.48 + 0.52 * clamp(snowN.y * 0.5 + 0.5, 0.0, 1.0)) * aoShade;

          // Subtle preset-coupled subsurface scattering through puffed overhanging snow cushions!
          float back = pow(clamp(dot(V, -L + snowN * 0.40), 0.0, 1.0), 2.8) * (1.0 - uStorm * 0.78);
          float rimFres = pow(1.0 - max(0.0, dot(snowN, V)), 3.2);
          vec3 sss = uSSSColor * (back * 0.30 + rimFres * 0.10) * (0.12 + 0.88 * stormVis);
          col = snowAlb * (direct + fill) + sss;
        }

        float fog = clamp(1.0 - exp(-dist * uFogDensity * (1.0 + 0.25 * uStorm)), 0.0, 0.94);
        float sunScatter = pow(max(0.0, dot(-V, L)), 4.0) * (1.0 - uStorm * 0.9);
        vec3 aerialCol = mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter);
        col = mix(col, aerialCol, fog);
        // Alpha = 0.55 marks opaque evergreen foliage/snow for pixel-accurate volumetric god-ray shafts!
        gl_FragColor = vec4(col, 0.55);
      }
    `}),y=Gc(4808,`close`),b=Gc(5112,`tall`),x=Gc(7321,`broad`),S=Gc(9104,`far`),C=Bc(4808),w=new Zt,T=[],E=[],D=[],O=[],k=e.meta.dropZones.find(e=>e.id===`plan_aiguille`)||{x:-1613,z:-2487,yaw:-2.1158},A=(t,r,a=!1)=>{let o=e.sampleTerrain(t,r);if(o.rawY<1040||o.rawY>2265||o.slopeDeg>38.5||Math.hypot(t-k.x,r-k.z)<20)return!1;let s=B.clamp((2340-o.rawY)/480,.58,1.38),c=(.78+C()*.7)*s,l=c*(.9+C()*.28),u=C()*Math.PI*2,d=C(),f=.62+Math.max(0,o.slopeDeg-16)*.032,p={x:t,y:o.y-f*c,z:r,sc:c,hScale:l,yaw:u,tint:d},m=Math.hypot(t-k.x,r-k.z);if((a||m<230)&&T.length<130)T.push(p),n.push({x:t,y:o.y,z:r,r:.75*c,h:10.5*l,kind:`tree`});else if(m<680&&E.length+D.length<880)C()<.58?E.push(p):D.push(p),n.push({x:t,y:o.y,z:r,r:.75*c,h:10.5*l,kind:`tree`});else if(O.length<1350)O.push(p),O.length<700&&n.push({x:t,y:o.y,z:r,r:.75*c,h:10.5*l,kind:`tree`});else return!1;return i.push({x:t,y:o.y,z:r,nx:o.nx,ny:o.ny,nz:o.nz,radius:3.15*c,height:12.6*l,opacity:.85,kind:0,seed:C()}),!0},j=Math.sin(k.yaw||-2.1158),M=-Math.cos(k.yaw||-2.1158),N=Math.cos(k.yaw||-2.1158),P=Math.sin(k.yaw||-2.1158);for(let[e,t]of[[28,-14],[34,16],[42,-22],[48,12],[56,-15],[64,24],[72,-28],[76,17],[84,-12],[92,26],[104,-19],[116,14]])A(k.x+j*e+N*t,k.z+M*e+P*t,!0);for(let e=0;e<5600&&T.length+E.length+D.length+O.length<2350;e++){let t,n;if(e<1150){let e=32+C()*840,r=(C()-.5)*640;if(e<95&&Math.abs(r)<14)continue;t=k.x+j*e+N*r,n=k.z+M*e+P*r}else e<3e3?(t=k.x-1650+C()*2600,n=k.z-2200+C()*2600):(t=-5600+C()*11200,n=-5800+C()*5200);A(t,n,!1)}let F=(e,n)=>{if(!n.length)return;let r=new zo(e,v,n.length),i=new Float32Array(n.length);for(let e=0;e<n.length;e++){let t=n[e];w.position.set(t.x,t.y,t.z),w.rotation.set((C()-.5)*.03,t.yaw,(C()-.5)*.03),w.scale.set(t.sc,t.hScale,t.sc),w.updateMatrix(),r.setMatrixAt(e,w.matrix),i[e]=t.tint}e.setAttribute(`aTint`,new jo(i,1)),r.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,t.add(r)};F(y,T),F(b,E),F(x,D),F(S,O);let I=T.length+E.length+D.length+O.length,L=qc(77),ee=o(0),te=[];for(let t of e.meta.dropZones){let r=Math.sin(t.yaw),a=-Math.cos(t.yaw),o=Math.cos(t.yaw),s=Math.sin(t.yaw);for(let c=0;c<125;c++){let c=68+C()*1850,l=(C()-.5)*760;if(c<120&&Math.abs(l)<34)continue;let u=t.x+r*c+o*l,d=t.z+a*c+s*l;if(Math.abs(u)>5900||Math.abs(d)>5900)continue;let f=e.sampleTerrain(u,d);if(f.slopeDeg<18)continue;let p=1.6+C()**2*6.2,m=p*(.8+C()*.38),h=p*(.28+Math.max(0,f.slopeDeg-18)*.01);te.push({x:u,y:f.y-h,z:d,sc:p,sy:m,rx:(C()-.5)*.24,ry:C()*Math.PI*2,rz:(C()-.5)*.24}),te.length<800&&n.push({x:u,y:f.y,z:d,r:p*.78,h:m*.95,kind:`rock`}),i.push({x:u,y:f.y,z:d,nx:f.nx,ny:f.ny,nz:f.nz,radius:p*.96,height:m*1.15,opacity:.58,kind:1,seed:C()})}}let ne=new zo(L,ee,te.length);te.forEach((e,t)=>{w.position.set(e.x,e.y,e.z),w.rotation.set(e.rx,e.ry,e.rz),w.scale.set(e.sc*(.9+C()*.45),e.sy,e.sc*(.9+C()*.45)),w.updateMatrix(),ne.setMatrixAt(t,w.matrix)}),ne.instanceMatrix.needsUpdate=!0,ne.frustumCulled=!1,t.add(ne);let re=Jc(311),ie=o(1),ae=[],oe=e.meta.dropZones.find(e=>e.id===`vallee_blanche`)||{x:-587.5,z:172.3,yaw:2.0672},se=(t,r,a=null)=>{if(Math.abs(t)>5800||Math.abs(r)>5800)return!1;let o=e.sampleTerrain(t,r);if(a===null&&(o.rawY<2520||o.rawY>3680||o.slopeDeg<22||o.slopeDeg>42||o.curv<.49))return!1;for(let e of ae)if(Math.hypot(t-e.x,r-e.z)<95)return!1;let s=Math.hypot(o.gx,o.gz)>.05?Math.atan2(o.gx,-o.gz)+(C()-.5)*.45:C()*Math.PI*2,c=a??3.4+C()*5.2,l=c*(.28+Math.max(0,o.slopeDeg-18)*.018);return ae.push({x:t,y:o.y-l,z:r,sc:c,ry:s,slopeDeg:o.slopeDeg,nx:o.nx,ny:o.ny,nz:o.nz}),n.push({x:t,y:o.y,z:r,r:c*1.45,h:c*1.25,kind:`serac`}),i.push({x:t,y:o.y,z:r,nx:o.nx,ny:o.ny,nz:o.nz,radius:c*1.75,height:c*1.35,opacity:.7,kind:2,seed:C()}),!0},ce=Math.sin(oe.yaw),le=-Math.cos(oe.yaw),ue=Math.cos(oe.yaw),de=Math.sin(oe.yaw);for(let[e,t,n]of[[165,-72,5.2],[290,96,6],[435,-110,6.8]])se(oe.x+ce*e+ue*t,oe.z+le*e+de*t,n);for(let t=0;t<650&&ae.length<48;t++){let t=-2500+C()*4800,n=-1e3+C()*4200,r=!1;for(let i of e.meta.dropZones)Math.hypot(t-i.x,n-i.z)<110&&(r=!0);r||se(t,n,null)}let fe=new zo(re,ie,Math.max(1,ae.length)),pe=new U(0,1,0),R=new U,me=new Xe,he=new Xe;ae.forEach((e,t)=>{w.position.set(e.x,e.y,e.z),R.set(e.nx,e.ny,e.nz).lerp(pe,.54).normalize(),me.setFromUnitVectors(pe,R),he.setFromAxisAngle(pe,e.ry),w.quaternion.copy(me).multiply(he),w.scale.set(e.sc*(.95+C()*.25),e.sc*(.85+C()*.3),e.sc*(.9+C()*.2)),w.updateMatrix(),fe.setMatrixAt(t,w.matrix)}),w.quaternion.identity(),fe.count=ae.length,fe.instanceMatrix.needsUpdate=!0,fe.frustumCulled=!1,t.add(fe);let ge=Yc(),z=o(3),_e=[];new U(0,1,0);let ve=new U,ye=new U,be=new U,xe=new Et;for(let t of e.meta.dropZones){let n=Math.sin(t.yaw),i=-Math.cos(t.yaw),a=Math.cos(t.yaw),o=Math.sin(t.yaw);for(let s of[{along:135,across:14,sc:1.05},{along:280,across:-24,sc:1.25},{along:460,across:28,sc:1.35},{along:680,across:-36,sc:1.4},{along:940,across:18,sc:1.3}]){let c=t.x+n*s.along+a*s.across,l=t.z+i*s.along+o*s.across;if(Math.abs(c)>5800||Math.abs(l)>5800)continue;let u=e.sampleTerrain(c,l);if(u.slopeDeg>41||u.slopeDeg<11)continue;let d=Math.hypot(u.gx,u.gz),f=d>.08?-u.gx/d:n,p=d>.08?-u.gz/d:i;_e.push({x:c,y:u.y-.12,z:l,nx:u.nx,ny:u.ny,nz:u.nz,kx:f,kz:p,sc:s.sc}),r.push({x:c,y:u.y,z:l,fwdX:f,fwdZ:p,radius:4.8*s.sc,rampSlope:.21+.035*s.sc,boost:2.8+.8*s.sc,width:4*s.sc})}}let Se=new zo(ge,z,Math.max(1,_e.length));_e.forEach((e,t)=>{ve.set(e.nx,e.ny,e.nz).normalize(),ye.set(e.kx,0,e.kz),ye.addScaledVector(ve,-ye.dot(ve)).normalize(),be.crossVectors(ye,ve).normalize();let n=new U().crossVectors(be,ye).normalize();xe.makeBasis(be,n,ye.clone().negate()),w.position.set(e.x,e.y,e.z),w.quaternion.setFromRotationMatrix(xe),w.scale.set(e.sc,e.sc*.9,e.sc),w.updateMatrix(),Se.setMatrixAt(t,w.matrix)}),Se.count=_e.length,Se.instanceMatrix.needsUpdate=!0,Se.frustumCulled=!1,t.add(Se);let Ce=new wr(1,1,4,10);Ce.rotateX(-Math.PI/2);let we=new Float32Array(i.length*3),V=new Float32Array(i.length*3),H=new Float32Array(i.length*4),Te=new Float32Array(i.length);for(let e=0;e<i.length;e++){let t=i[e];we[e*3]=t.x,we[e*3+1]=t.y,we[e*3+2]=t.z,V[e*3]=t.nx,V[e*3+1]=t.ny,V[e*3+2]=t.nz,H[e*4]=t.radius,H[e*4+1]=t.height,H[e*4+2]=t.opacity,H[e*4+3]=t.kind??0,Te[e]=t.seed??.5}let Ee=new sc;Ee.index=Ce.index,Ee.attributes.position=Ce.attributes.position,Ee.attributes.uv=Ce.attributes.uv,Ee.setAttribute(`aOrigin`,new jo(we,3)),Ee.setAttribute(`aNormal`,new jo(V,3)),Ee.setAttribute(`aMeta`,new jo(H,4)),Ee.setAttribute(`aSeed`,new jo(Te,1)),Ee.instanceCount=i.length;let De=new K(Ee,new ir({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2.8,polygonOffsetUnits:-2.8,uniforms:{...a,uCoreDem:{value:e.textures.coreDem},uCoreAux1:{value:e.textures.coreAux1},uCoreAux2:{value:e.textures.coreAux2},uCoreSize:{value:e.coreSize}},vertexShader:`
      attribute vec3 aOrigin;
      attribute vec3 aNormal;
      attribute vec4 aMeta; // x=crownRadius, y=height, z=opacity, w=kind (0=spruce, 1=rock, 2=serac)
      attribute float aSeed;
      uniform sampler2D uCoreDem;
      uniform sampler2D uCoreAux1;
      uniform sampler2D uCoreAux2;
      uniform float uCoreSize;
      uniform vec3 uSunDir;
      uniform float uSunElev;
      uniform vec3 uSunColor;
      uniform float uSunIntensity;
      uniform vec3 uShadowSky;
      uniform float uShadowFill;
      uniform vec3 uGroundBounce;
      uniform vec4 uHorizonBlend;
      uniform vec3 uCamPos;
      uniform float uStorm;

      varying vec2 vMeters;     // (lx across, lz along sun-away axis in meters, (0,0) = trunk center!)
      varying vec4 vParams;     // (crownR, castLen, kind, baseOpacity)
      varying vec3 vDirMult;    // physical HDR multiplicative tint when blocking direct sun
      varying float vLitFactor; // 0..1 direct sunlight strength at trunk (0 in mountain shadow / storm!)
      varying float vSeed;
      varying float vDist;

      const float CORE_HALF = ${bc.toFixed(1)};
      const float MAX_ELEV = ${Sc.toFixed(1)};

      float decodeRG(vec4 t) {
        return ((t.r * 255.0 * 256.0 + t.g * 255.0) / 65535.0) * MAX_ELEV;
      }
      float sampleDemH(vec2 wxz) {
        vec2 uvf = clamp((wxz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0) * (uCoreSize - 1.0);
        vec2 i0 = floor(uvf);
        vec2 i1 = min(i0 + vec2(1.0), vec2(uCoreSize - 1.0));
        vec2 f = fract(uvf);
        float invS = 1.0 / uCoreSize;
        float h00 = decodeRG(texture2D(uCoreDem, (i0 + 0.5) * invS));
        float h10 = decodeRG(texture2D(uCoreDem, (vec2(i1.x, i0.y) + 0.5) * invS));
        float h01 = decodeRG(texture2D(uCoreDem, (vec2(i0.x, i1.y) + 0.5) * invS));
        float h11 = decodeRG(texture2D(uCoreDem, (i1 + 0.5) * invS));
        return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
      }
      float microRelief(vec2 xz, float slopeMag, float powder) {
        float x = xz.x, z = xz.y;
        float w1 = sin(x * 0.047 + z * 0.029) * cos(x * 0.023 - z * 0.051);
        float w2 = sin(x * 0.115 - z * 0.088 + 1.3) * cos(x * 0.072 + z * 0.131 - 0.7);
        float w3 = sin(x * 0.240 + z * 0.195 - 2.1) * sin(x * 0.180 - z * 0.270 + 0.5);
        float roller = sin((x * 0.74 + z * 0.67) * 0.082 + w1 * 1.4) * 0.68;
        float midSlope = clamp((slopeMag - 0.08) / 0.45, 0.0, 1.0);
        float steepRock = clamp((slopeMag - 0.78) / 0.45, 0.0, 1.0);
        float snowAmp = (0.55 + 0.45 * powder) * (0.45 + 0.55 * midSlope) * (1.0 - steepRock * 0.45);
        float rockRib = steepRock * (abs(w2) * 1.65 + w3 * 0.55);
        return (w1 * 1.35 + roller * 0.85 + w2 * 0.42 + w3 * 0.14) * snowAmp + rockRib;
      }

      void main() {
        vec3 N = normalize(aNormal);
        vec3 L = normalize(uSunDir);
        float radius = aMeta.x;
        float h = aMeta.y;
        float baseOp = aMeta.z;
        float kind = aMeta.w;

        // Exact mountain horizon self-shadow check matching terrain_renderer.js 1:1!
        vec2 oUv = clamp((aOrigin.xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
        vec3 oAux1 = texture2D(uCoreAux1, oUv).rgb;
        vec3 oAux2 = texture2D(uCoreAux2, oUv).rgb;
        float hAng = dot(vec4(oAux1.g, oAux1.b, oAux2.r, oAux2.g) * 1.5707963, uHorizonBlend);
        float mtnShadow = smoothstep(-0.020, 0.044, uSunElev - hAng);
        float ndl = max(0.0, dot(N, L));
        float litFactor = mtnShadow * smoothstep(0.02, 0.20, ndl) * (1.0 - uStorm * 0.92);

        // Physically exact HDR attenuation ratio calibrated for ACES filmic shoulder!
        // Sunlit snow sits around linear HDR ~2.2 (sRGB 225). Multiplying down to ~0.28..0.68 brings linear HDR
        // straight to the real mountain shadow luminance (~0.35..0.62 -> sRGB 126..158, cool alpine slate-blue, NEVER neon!).
        vec3 directL = uSunColor * uSunIntensity * ndl * mtnShadow * (1.0 - uStorm * 0.92);
        float skyFactor = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
        vec3 skyL = mix(uGroundBounce * 0.64, uShadowSky, skyFactor) * uShadowFill;
        vec3 occL = skyL * 0.62;
        vec3 rawRatio = occL / max(directL + skyL, vec3(0.06));
        // Calibrated for HDR ACES Filmic curve: snow linear ~2.2 * (0.08, 0.15, 0.27) -> sRGB ~[108, 138, 178] matching mountain shadow!
        vDirMult = clamp(rawRatio, vec3(0.07, 0.13, 0.25), vec3(1.0));
        vLitFactor = litFactor;
        vSeed = aSeed;

        // Horizontal ray direction directly away from sun
        vec2 castXZ = -L.xz;
        float cLen = length(castXZ);
        vec2 alongXZ = cLen > 0.001 ? castXZ / cLen : vec2(1.0, 0.0);
        vec2 acrossXZ = vec2(-alongXZ.y, alongXZ.x);

        // True 3D ray-plane intersection of tree apex (0, h, 0) onto sloped ground plane P·N = 0:
        //   s = (h * N.y) / max(0.24, dot(N, L))  ->  castLen = s * |L.xz|
        float denom = max(0.26, dot(N, L));
        float rawCast = (h * max(0.35, N.y) / denom) * cLen;
        float castLen = clamp(rawCast, radius * 0.6, min(h * 1.75, 22.0)) * litFactor;

        float backPad = radius * 1.38;
        float halfSpanX = radius * 1.48 + castLen * 0.10;
        float zMin = -backPad;
        float zMax = max(backPad, castLen + radius * 0.85);

        float lx = position.x * 2.0 * halfSpanX;
        float lz = mix(zMin, zMax, position.z + 0.5);
        vMeters = vec2(lx, lz);
        vParams = vec4(radius, max(0.01, castLen), kind, baseOp);

        vec2 wxz = aOrigin.xz + acrossXZ * lx + alongXZ * lz;

        // Snap vertex cleanly onto real DEM + microRelief surface (+0.06m close-up -> ZERO hover & ZERO branch-slicing!)
        float e = 8.0;
        float hC = sampleDemH(wxz);
        float sMag = length(vec2(sampleDemH(wxz + vec2(e, 0.0)) - sampleDemH(wxz - vec2(e, 0.0)),
                                 sampleDemH(wxz + vec2(0.0, e)) - sampleDemH(wxz - vec2(0.0, e))) / (2.0 * e));
        vec2 pUv = clamp((wxz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
        float powd = texture2D(uCoreAux1, pUv).r;
        float gy = hC + microRelief(wxz, sMag, powd);
        if (sMag > 0.72) {
          float sharpM = clamp((sMag - 0.72) / 0.55, 0.0, 1.0);
          float ridgeS = 1.0 - abs(sin(wxz.x * 0.019 + wxz.y * 0.014) * cos(wxz.x * 0.012 - wxz.y * 0.023));
          gy += (ridgeS - 0.5) * 4.5 * sharpM;
        }

        float dist = length(vec3(wxz.x, gy, wxz.y) - uCamPos);
        vDist = dist;
        // 0.18m clears curved Level 1/2 clipmap chord sag for far trees; 0.035m hugs stakes tightly near drop-in!
        float distLift = clamp((dist - 18.0) * 0.0026, 0.0, 2.0);
        float baseLift = kind > 2.5 ? 0.035 : 0.18;
        vec3 wp = vec3(wxz.x, gy + baseLift + distLift, wxz.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform float uFogDensity;
      uniform float uStorm;
      varying vec2 vMeters;
      varying vec4 vParams;
      varying vec3 vDirMult;
      varying float vLitFactor;
      varying float vSeed;
      varying float vDist;

      void main() {
        float distFade = 1.0 - smoothstep(950.0, 2600.0, vDist);
        if (distFade < 0.01) discard;

        float crownR = vParams.x;
        float castLen = vParams.y;
        float kind = vParams.z;
        float baseOp = vParams.w;
        float lx = vMeters.x;
        float lz = vMeters.y;

        // 1. Soft circular sky-dome ambient occlusion directly underneath tree skirt / rock base (present in BOTH sun & shade!)
        float rNorm = length(vec2(lx, lz)) / max(0.22, crownR * (kind > 2.5 ? 0.58 : 1.24));
        float aoCore = exp(-rNorm * rNorm * (kind > 2.5 ? 3.2 : 1.85)) * (1.0 - smoothstep(0.10, 1.42, rNorm));
        float aoStrength = aoCore * (kind < 0.5 ? 0.84 : (kind > 2.5 ? 0.62 : 0.56)) * baseOp;

        // 2. Directional ray-projected cast shadow (strictly gated by vLitFactor -> ZERO streaks in mountain shade!)
        float dirMask = 0.0;
        if (vLitFactor > 0.02 && castLen > 0.45) {
          float hFrac = clamp(lz / castLen, 0.0, 1.0);
          float startFade = smoothstep(kind > 2.5 ? -0.08 : -crownR * 0.60, kind > 2.5 ? 0.05 : crownR * 0.08, lz);
          float endPen = kind > 2.5 ? (0.28 + castLen * 0.055) : (0.45 + castLen * 0.075);
          float endFade = 1.0 - smoothstep(castLen - endPen * 0.45, castLen + endPen, lz);

          if (kind > 2.5) {
            // Soft natural sun-penumbra shadow strip cast by drop-in wooden safety stake
            float halfW = mix(0.048, 0.088, hFrac);
            float pen = 0.052 + hFrac * 0.085;
            float across = 1.0 - smoothstep(halfW, halfW + pen, abs(lx));
            dirMask = across * startFade * endFade * vLitFactor * baseOp * 0.86;
          } else if (kind < 0.5) {
            // Broad organic conical Norway spruce shadow with scalloped drooping bough tiers + soft solar penumbra!
            float coneEnv = crownR * mix(1.16, 0.18, pow(hFrac, 0.86));
            float tiers = 1.0 + (0.20 * sin(hFrac * 19.0 + vSeed * 6.283) + 0.11 * cos(hFrac * 35.0 - vSeed * 9.0))
                        * smoothstep(0.0, 0.12, hFrac) * (1.0 - hFrac * 0.28);
            float halfW = coneEnv * tiers;
            // Penumbra widens naturally away from trunk (sun angular diameter + swaying conifer needles)
            float pen = crownR * (0.14 + hFrac * 0.26) + castLen * 0.024 * hFrac;
            float across = 1.0 - smoothstep(halfW - pen * 0.45, halfW + pen, abs(lx));
            // Solid lower canopy shadow softening gradually toward wispy upper spire
            float canopyDensity = mix(1.0, 0.72, pow(hFrac, 1.35));
            dirMask = across * startFade * endFade * canopyDensity * vLitFactor * clamp(baseOp * 1.18, 0.0, 1.0);
          } else {
            // Rounded soft boulder / glacial serac cast shadow dome
            float domeEnv = crownR * mix(1.04, 0.36, pow(hFrac, 0.9));
            float pen = crownR * (0.24 + hFrac * 0.22);
            float across = 1.0 - smoothstep(domeEnv - pen * 0.5, domeEnv + pen, abs(lx));
            dirMask = across * startFade * endFade * vLitFactor * baseOp * 0.92;
          }
        }

        // Fade shadow gracefully with aerial haze fog & distance so far silhouettes never stamp dark ink spots
        float fogFade = exp(-vDist * uFogDensity * 1.05) * distFade;
        float totalMask = clamp(max(dirMask, aoStrength), 0.0, 1.0) * fogFade;
        if (totalMask < 0.004) discard;

        // Physically calibrated HDR linear multiplicative color:
        //  - Directional cast uses exact sky/sun ratio (vDirMult -> crisp alpine blue-slate matching mountain shadows!)
        //  - Sunken tree-well cavity underneath drooping spruce skirt (cool turquoise-indigo bowl + organic dark needle-litter center!)
        float angW = (lx * lx + lz * lz) > 1e-6 ? atan(lz, lx) : 0.0;
        float wellPert = 1.0 + 0.14 * sin(angW * 5.0 + vSeed * 19.3) + 0.09 * cos(angW * 9.0 - vSeed * 11.7);
        float rWell = rNorm * wellPert;
        vec3 aoMult = vec3(0.22, 0.29, 0.41);
        if (kind < 0.5) {
          float deepWell = exp(-rWell * rWell * 3.8);
          float litterCore = (1.0 - smoothstep(0.08, 0.32, rWell)) * (0.72 + 0.28 * sin(angW * 13.0 + vSeed * 31.0));
          // Deep cool turquoise-indigo sunken snow wall tapering to dark pine-needle/bark litter ring right at trunk base
          aoMult = mix(vec3(0.22, 0.30, 0.42), vec3(0.12, 0.21, 0.35), deepWell * 0.85);
          aoMult = mix(aoMult, vec3(0.09, 0.11, 0.12), litterCore * 0.65);
        }
        vec3 multDir = mix(vec3(1.0), vDirMult, clamp(dirMask * fogFade, 0.0, 1.0));
        vec3 multAo  = mix(vec3(1.0), aoMult,   clamp(aoStrength * fogFade * 0.95, 0.0, 1.0));
        vec3 finalMult = min(multDir, multAo);
        gl_FragColor = vec4(clamp(finalMult, vec3(0.06, 0.11, 0.14), vec3(1.0)), 1.0);
      }
    `}));return De.frustumCulled=!1,De.renderOrder=1,t.add(De),{group:t,colliders:n,kickers:r,landmarks:{rocks:te,seracs:ae,kickers:_e,heroTrees:T},stats:{trees:I,rocks:te.length,seracs:ae.length,kickers:_e.length,shadows:i.length},update(e,t,n,r=0){let i=t.id===`alpenglow`?1:t.id===`morning`?.18:0;a.uCamPos.value.copy(e),a.uSunDir.value.copy(n),a.uSunElev.value=Math.asin(B.clamp(n.y,-1,1)),a.uSunColor.value.copy(t.sunColor),a.uSunIntensity.value=t.sunIntensity,a.uShadowSky.value.copy(t.shadowSkyColor),a.uShadowFill.value=t.shadowFillStrength,a.uGroundBounce.value.copy(t.groundBounceColor),a.uSSSColor.value.copy(t.sssColor),a.uCloudShadowStrength.value=t.cloudShadowStrength,a.uValleyCloudAlt.value=t.valleyCloudAlt,a.uValleyCloudDensity.value=t.valleyCloudDensity,a.uHorizonBlend.value.set(...t.horizonBlend),a.uFogColor.value.copy(t.fogColor),a.uFogDensity.value=t.fogDensity,a.uStorm.value=+(t.id===`storm`),a.uTime.value=r,a.uTwilight.value=i,s&&s.updateCableCars(r,i)}}}var Zc=class{constructor(e,t=1800,n=2600){this.group=new vo,this.maxPuffs=t,this.cursor=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.expand=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t),this.rot=new Float32Array(t),this.peakAlpha=new Float32Array(t),this.opacity=new Float32Array(t),this.kind=new Float32Array(t),this.life.fill(-1);let r=new An;r.setAttribute(`position`,new bn(this.pos,3)),r.setAttribute(`aSize`,new bn(this.size,1)),r.setAttribute(`aAlpha`,new bn(this.opacity,1)),r.setAttribute(`aRot`,new bn(this.rot,1)),r.setAttribute(`aKind`,new bn(this.kind,1)),this.puffUniforms={uMap:{value:e},uCamPos:{value:new U},uSunDir:{value:new U(.4,.5,.5)},uSunColor:{value:new W(1,.94,.85)},uShadowColor:{value:new W(.32,.5,.78)},uFocalScale:{value:650},uStorm:{value:0}};let i=new ir({transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:this.puffUniforms,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute float aRot;
        attribute float aKind;
        uniform float uFocalScale;
        uniform vec3 uCamPos;
        varying float vAlpha;
        varying float vRot;
        varying float vKind;
        varying vec3 vWorldPos;
        void main() {
          vRot = aRot;
          vKind = aKind;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mv = viewMatrix * wp;
          float camDist = length(wp.xyz - uCamPos);
          // Smooth near-camera proximity fade so billowing spray never blasts solid white discs across the lens!
          float nearStart = aKind > 0.5 ? 2.2 : 0.95;
          float nearEnd   = aKind > 0.5 ? 5.0 : 2.35;
          float nearFade  = smoothstep(nearStart, nearEnd, camDist) * smoothstep(0.65, 1.95, -mv.z);
          vAlpha = aAlpha * nearFade;
          float dist = max(0.35, -mv.z);
          float maxPx = aKind > 0.5 ? 280.0 : 160.0;
          gl_PointSize = clamp((aSize * uFocalScale) / dist, 1.0, maxPx);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uCamPos;
        uniform vec3 uSunDir;
        uniform vec3 uShadowColor;
        uniform vec3 uSunColor;
        uniform float uStorm;
        varying float vAlpha;
        varying float vRot;
        varying float vKind;
        varying vec3 vWorldPos;
        void main() {
          if (vAlpha <= 0.004) discard;
          vec2 uv = gl_PointCoord - 0.5;
          float c = cos(vRot), s = sin(vRot);
          uv = mat2(c, -s, s, c) * uv + 0.5;
          if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
          vec4 tex = texture2D(uMap, uv);
          float a = tex.a * vAlpha;
          if (a < 0.008) discard;

          // Directional Mie forward scattering (warm golden silver-lining halo when backlit by Chamonix sun!)
          vec3 viewDir = normalize(vWorldPos - uCamPos);
          float fwdScatter = pow(max(0.0, dot(viewDir, normalize(uSunDir))), 3.0) * (1.0 - uStorm * 0.85);
          // Volumetric puff top-to-bottom shading (upper crest catches warm sun, underbelly rests in cobalt shadow)
          float topMask = clamp(1.0 - gl_PointCoord.y, 0.0, 1.0);
          float lit = clamp(tex.g * 0.52 + topMask * 0.42 + 0.08 * (1.0 - tex.b), 0.0, 1.0);

          // Sculpted belly-to-crest shading: richer shadowed cobalt underside on churning avalanche billows!
          vec3 belly = mix(uShadowColor * 1.02, uShadowColor * 0.68, step(0.5, vKind));
          vec3 crest = vec3(0.96, 0.98, 1.0) * mix(vec3(0.84, 0.88, 0.94), uSunColor * 1.32, 1.0 - uStorm * 0.72);
          vec3 col = mix(belly, crest, lit);
          // Luminous silver-lining rim around wispy outer edges of coldsmoke / avalanche billows!
          float rimEdge = (1.0 - tex.b) * smoothstep(0.02, 0.45, tex.a);
          col += uSunColor * rimEdge * (0.36 + 0.85 * fwdScatter) * (1.0 - uStorm * 0.8);
          gl_FragColor = vec4(col, clamp(a, 0.0, 0.94));
        }
      `});this.puffMesh=new Qo(r,i),this.puffMesh.frustumCulled=!1,this.puffMesh.renderOrder=5,this.group.add(this.puffMesh),this.maxFlakes=n,this.flakeBase=new Float32Array(n*3),this.flakeSeed=new Float32Array(n);for(let e=0;e<n;e++)this.flakeBase[e*3]=(Math.random()-.5)*44,this.flakeBase[e*3+1]=(Math.random()-.5)*26,this.flakeBase[e*3+2]=(Math.random()-.5)*44,this.flakeSeed[e]=Math.random();let a=new An;a.setAttribute(`position`,new bn(this.flakeBase,3)),a.setAttribute(`aSeed`,new bn(this.flakeSeed,1)),this.flakeUniforms={uCamPos:{value:new U},uTime:{value:0},uRate:{value:.12},uStorm:{value:0},uWind:{value:new U(6.5,-2.4,3.2)},uSunDir:{value:new U(.4,.5,.5)},uSunColor:{value:new W(1,.96,.9)},uFocalScale:{value:650}};let o=new ir({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:this.flakeUniforms,vertexShader:`
        attribute float aSeed;
        uniform vec3 uCamPos;
        uniform float uTime;
        uniform float uRate;
        uniform float uStorm;
        uniform vec3 uWind;
        uniform vec3 uSunDir;
        uniform float uFocalScale;
        varying float vAlpha;
        varying float vSpark;
        varying float vDiamond;
        varying float vPhase;
        void main() {
          vec3 box = vec3(44.0, 26.0, 44.0);
          float isDiamond = step(0.86, aSeed) * (1.0 - uStorm * 0.92);
          vec3 wind = mix(uWind, uWind * 0.22 + vec3(0.6, -0.35, 0.3), isDiamond);
          vec3 p = position + wind * (uTime * (0.55 + aSeed * 0.95));
          p.x += sin(uTime * 1.9 + aSeed * 30.0) * mix(1.25, 0.45, isDiamond);
          p.z += cos(uTime * 1.5 + aSeed * 25.0) * mix(1.25, 0.45, isDiamond);
          vec3 rel = mod(p - uCamPos + box * 0.5, box) - box * 0.5;
          // Concentrate airborne diamond dust smoothly inside closer 1.2–16m sparkling volume!
          vec3 wp = uCamPos + mix(rel, rel * 0.44, isDiamond);
          vec4 mv = viewMatrix * vec4(wp, 1.0);
          float dist = max(0.3, -mv.z);

          float activeSnow = step(aSeed, uRate);
          float isActive = max(activeSnow, isDiamond);
          vec3 viewDir = normalize(wp - uCamPos);
          float fwdSun = pow(max(0.0, dot(viewDir, normalize(uSunDir))), 2.2);

          // Twinkling prismatic diamond-dust glint (smoothly blinks in & out as crystal tumbles in sunlight!)
          float twinkle = pow(0.5 + 0.5 * sin(uTime * (4.2 + fract(aSeed * 37.0) * 5.0) + aSeed * 190.0), 4.0);
          float snowA = activeSnow * smoothstep(2.2, 4.5, dist) * (1.0 - smoothstep(14.0, 22.0, dist)) * (0.30 + 0.52 * uRate);
          float diamA = isDiamond * smoothstep(1.8, 3.6, dist) * (1.0 - smoothstep(9.0, 17.0, dist)) * (0.10 + 0.85 * twinkle) * (0.32 + 0.68 * fwdSun) * 0.68;

          vAlpha = max(snowA, diamA);
          vSpark = step(0.84, aSeed);
          vDiamond = isDiamond * (0.35 + 0.65 * twinkle) * (0.55 + 0.95 * fwdSun);
          vPhase = fract(aSeed * 71.3);

          float szSnow = mix(0.05, 0.11, fract(aSeed * 13.7)) * (0.75 + 0.85 * uRate);
          float szDiam = mix(0.015, 0.032, fract(aSeed * 29.1)) * (0.75 + 0.65 * twinkle);
          float sz = mix(szSnow, szDiam, isDiamond);
          gl_PointSize = clamp((sz * uFocalScale) / dist, 1.2, isDiamond > 0.5 ? 4.4 : 8.5) * isActive;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uSunColor;
        varying float vAlpha;
        varying float vSpark;
        varying float vDiamond;
        varying float vPhase;
        void main() {
          if (vAlpha <= 0.005) discard;
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          if (r2 > 0.25) discard;
          float soft = smoothstep(0.25, 0.02, r2);
          float star = vDiamond > 0.1 ? exp(-abs(d.x) * 18.0 - abs(d.y) * 4.5) + exp(-abs(d.y) * 18.0 - abs(d.x) * 4.5) : 0.0;
          vec3 prism = mix(vec3(1.22, 0.96, 0.72), vec3(0.76, 0.98, 1.26), vPhase);
          vec3 baseCol = mix(vec3(0.95, 0.98, 1.02), uSunColor * 1.85, vSpark * 0.65);
          // Delicate HDR prismatic diamond-dust twinkle (soft, subtle ice motes in bloom!)
          vec3 diamCol = prism * (uSunColor * 1.15 + vec3(0.55)) * (1.5 + star * 1.4);
          vec3 col = mix(baseCol, diamCol, clamp(vDiamond, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp((soft + star * 0.35 * vDiamond) * vAlpha, 0.0, 0.95));
        }
      `});this.flakeMesh=new Qo(a,o),this.flakeMesh.frustumCulled=!1,this.flakeMesh.renderOrder=6,this.group.add(this.flakeMesh),this._avyAccum=0,this.bannerUniforms=null}addRidgeSnowBanners(e){if(!e||!e.length)return;let t=e.filter(e=>e.elev>=3650);if(!t.length)return;this.bannerUniforms={uTime:{value:0},uSunDir:{value:new U(.4,.5,.5)},uSunColor:{value:new W(1,.94,.85)},uShadowColor:{value:new W(.32,.5,.78)},uFogColor:{value:new W(.42,.57,.78)},uFogDensity:{value:46e-6},uCamPos:{value:new U},uStorm:{value:0}};let n=new ir({transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:this.bannerUniforms,vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uShadowColor;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform vec3 uCamPos;
        uniform float uStorm;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                     mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.52;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = p * 2.08 + vec2(9.2, -5.7);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          // u=0 right at summit crest -> u=1 fading out downwind along snow banner!
          float u = vUv.x;
          float v = vUv.y;
          float arch = 0.42 + u * 0.14 - u * u * 0.22;
          float spread = mix(0.14, 0.46, pow(u, 0.65));
          float dy = abs(v - arch) / spread;
          float envY = exp(-dy * dy * 2.6) * smoothstep(1.0, 0.70, dy);
          float envX = smoothstep(0.0, 0.09, u) * pow(1.0 - u, 1.55);

          vec2 flow = vec2(u * 3.8 - uTime * 0.14, (v - arch) * 5.2 + sin(u * 4.5 - uTime * 0.3) * 0.25);
          float wisp = fbm(flow);
          float wisp2 = fbm(flow * 2.2 + vec2(-uTime * 0.12, 3.1));
          float dens = smoothstep(0.28, 0.78, wisp * 0.65 + wisp2 * 0.35) * envX * envY;
          float dist = length(vWorldPos - uCamPos);
          // Fade out if camera gets very close so giant billboards never cross lens harshly
          float prox = smoothstep(260.0, 950.0, dist);
          float a = dens * (0.42 + 0.16 * uStorm) * prox;
          if (a < 0.008) discard;

          vec3 viewDir = normalize(vWorldPos - uCamPos);
          float backLit = pow(max(0.0, dot(viewDir, normalize(uSunDir))), 2.4) * (1.0 - uStorm * 0.85);
          vec3 col = mix(uShadowColor * 1.35, vec3(0.95, 0.97, 1.0) * (0.85 + 0.45 * uSunColor), 0.55 + 0.35 * v);
          col += uSunColor * (0.45 + 1.35 * backLit) * (1.0 - uStorm * 0.82);
          float fog = clamp(1.0 - exp(-dist * uFogDensity * 0.55), 0.0, 0.78);
          col = mix(col, uFogColor, fog * 0.5);
          gl_FragColor = vec4(col, clamp(a * (1.0 - fog * 0.4), 0.0, 0.62));
        }
      `}),r=new U(.86,.04,.51).normalize(),i=new wr(1,1,6,1);i.translate(.5,0,0);for(let e of t){let t=e.elev>4400?1150:e.elev>4e3?880:620,a=t*.32;for(let o=0;o<2;o++){let s=new K(i,n);s.position.set(e.x,e.elev+15+o*18,e.z),s.scale.set(t,a,1);let c=-Math.atan2(r.z,r.x)+(o===1?.34:0);s.rotation.set(o===1?.24:-.1,c,.04),s.frustumCulled=!1,s.renderOrder=4,this.group.add(s)}}}emitPuff(e,t,n,r,i,a,o=1.2,s=1.9,c=.65,l=1.75,u=0){let d=this.cursor;this.cursor=(this.cursor+1)%this.maxPuffs;let f=d*3;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=r,this.vel[f+1]=i,this.vel[f+2]=a,this.size[d]=o,this.expand[d]=l,this.age[d]=0,this.life[d]=s,this.rot[d]=Math.random()*Math.PI*2,this.peakAlpha[d]=c,this.opacity[d]=c*.25,this.kind[d]=u}emitBurst(e,t,n,r,i,a,o,s,c=.72,l=2,u=0){for(let d=0;d<r;d++){let r=Math.random()*Math.PI*2,d=(.3+Math.random()*.7)*i;this.emitPuff(e+(Math.random()-.5)*1.1,t+Math.random()*.45,n+(Math.random()-.5)*1.1,Math.cos(r)*d,.35+Math.random()*Math.min(2.2,i*.3),Math.sin(r)*d,a+Math.random()*(o-a),s*(.72+Math.random()*.55),c,l,u)}}emitCarveRoosterTail(e){let t=Math.min(2.2,e.rate),n=t>1.25?2:1;for(let r=0;r<n;r++){let n=(.55+Math.random()*.55)*(.76+.32*t),r=.95+Math.random()*.72;this.emitPuff(e.x+(Math.random()-.5)*.42,e.y+.08+Math.random()*.18,e.z+(Math.random()-.5)*.42,e.vx+(Math.random()-.5)*1.8,e.vy*.62+Math.random()*.45,e.vz+(Math.random()-.5)*1.8,n,r,.3+Math.min(.2,t*.1),.82+Math.random()*.35,0)}}emitAvalancheWave(e,t,n){if(!e||!e.active||e.strength<.05)return;this._avyAccum+=n*(38+e.speed*1.5);let r=Math.min(18,Math.floor(this._avyAccum));if(r<=0)return;this._avyAccum-=r;let i=-e.dirZ,a=e.dirX;for(let n=0;n<r;n++){let n=Math.random()<.72,r=n?e.frontDist-Math.random()*10:Math.max(2,e.frontDist-8-Math.random()*Math.min(e.frontDist,42)),o=(Math.random()-.5)*2*e.width*(n?.92:.78),s=e.originX+e.dirX*r+i*o,c=e.originZ+e.dirZ*r+a*o,l=t.sampleHeight(s,c),u=n?4.2+Math.random()*5.2:3.4+Math.random()*4.4,d=e.speed*(n?.75:.35);this.emitPuff(s,l+(n?1.4+Math.random()*2.6:1+Math.random()*2.2),c,e.dirX*d+(Math.random()-.5)*4.5,(n?3.2:1.4)+Math.random()*3.8,e.dirZ*d+(Math.random()-.5)*4.5,u,n?2.2+Math.random()*1.6:2.6+Math.random()*1.6,(n?.84:.62)*e.strength,n?3.2:2.1,1)}}clearAvalanchePuffs(){for(let e=0;e<this.maxPuffs;e++)this.kind[e]===1&&(this.life[e]=-1,this.opacity[e]=0);this._avyAccum=0,this.puffMesh.geometry.attributes.aAlpha.needsUpdate=!0}update(e,t,n,r,i,a,o){let s=n*.5/Math.tan(B.degToRad(r*.5));this.puffUniforms.uFocalScale.value=s,this.puffUniforms.uCamPos.value.copy(t),this.puffUniforms.uSunDir.value.copy(a),this.puffUniforms.uSunColor.value.copy(i.sunColor),this.puffUniforms.uShadowColor.value.copy(i.shadowSkyColor),this.puffUniforms.uStorm.value=+(i.id===`storm`);let c=i.id===`storm`?9.5:3.4,l=i.id===`storm`?4.2:1.5;for(let t=0;t<this.maxPuffs;t++)if(this.life[t]<=0)this.opacity[t]=0;else if(e>0){this.age[t]+=e;let n=this.age[t]/this.life[t];if(n>=1){this.life[t]=-1,this.opacity[t]=0;continue}let r=t*3,i=Math.exp(-e*(this.kind[t]>.5?1.35:1.85));this.vel[r]=this.vel[r]*i+c*(1-i)*.45,this.vel[r+1]=this.vel[r+1]*i-(this.kind[t]>.5?1.4:2.3)*e,this.vel[r+2]=this.vel[r+2]*i+l*(1-i)*.45,this.pos[r]+=this.vel[r]*e,this.pos[r+1]+=this.vel[r+1]*e,this.pos[r+2]+=this.vel[r+2]*e,this.size[t]+=e*this.expand[t]*(.55+(1-n)*.85),this.rot[t]+=e*(this.kind[t]>.5?.72:.45)*(t%2?1:-1);let a=Math.sin(Math.min(1,n*5.2)*Math.PI*.5)*(1-n)**1.38;this.opacity[t]=a*this.peakAlpha[t]}else{let e=Math.min(.99,this.age[t]/Math.max(.001,this.life[t])),n=Math.sin(Math.min(1,Math.max(.25,e*5.2))*Math.PI*.5)*(1-e)**1.38;this.opacity[t]=n*this.peakAlpha[t]}this.puffMesh.geometry.attributes.position.needsUpdate=!0,this.puffMesh.geometry.attributes.aSize.needsUpdate=!0,this.puffMesh.geometry.attributes.aAlpha.needsUpdate=!0,this.puffMesh.geometry.attributes.aRot.needsUpdate=!0,this.puffMesh.geometry.attributes.aKind.needsUpdate=!0,this.flakeUniforms.uCamPos.value.copy(t),this.flakeUniforms.uTime.value=o,this.flakeUniforms.uRate.value=i.snowfallRate,this.flakeUniforms.uStorm.value=+(i.id===`storm`),this.flakeUniforms.uSunDir.value.copy(a),this.flakeUniforms.uSunColor.value.copy(i.sunColor),this.flakeUniforms.uFocalScale.value=s,this.flakeUniforms.uWind.value.set(i.id===`storm`?16.5:4.2,i.id===`storm`?-5.4:-1.5,i.id===`storm`?7.8:1.8),this.bannerUniforms&&(this.bannerUniforms.uTime.value=o,this.bannerUniforms.uSunDir.value.copy(a),this.bannerUniforms.uSunColor.value.copy(i.sunColor),this.bannerUniforms.uShadowColor.value.copy(i.shadowSkyColor),this.bannerUniforms.uFogColor.value.copy(i.fogColor),this.bannerUniforms.uFogDensity.value=i.fogDensity,this.bannerUniforms.uCamPos.value.copy(t),this.bannerUniforms.uStorm.value=+(i.id===`storm`))}},Qc={uFgBounceCol:{value:new W(.68,.78,.94)},uFgRimCol:{value:new W(.86,.92,1)},uFgBounceAmt:{value:.24},uFgFrost:{value:0}};function $c(e,t=0,n=.16){return e.customProgramCacheKey=()=>`chamonix_fg_mask_v3`,e.onBeforeCompile=e=>{e.uniforms.uFgBounceCol=Qc.uFgBounceCol,e.uniforms.uFgRimCol=Qc.uFgRimCol,e.uniforms.uFgBounceAmt=Qc.uFgBounceAmt,e.uniforms.uFgFrost=Qc.uFgFrost,e.uniforms.uFgFrostScale={value:t},e.uniforms.uFgSheen={value:n},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uFgBounceCol;
        uniform vec3 uFgRimCol;
        uniform float uFgBounceAmt;
        uniform float uFgFrost;
        uniform float uFgFrostScale;
        uniform float uFgSheen;`).replace(`#include <dithering_fragment>`,`vec3 fgUpV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        vec3 fgV = normalize(vViewPosition);
        vec3 fgN = normalize(normal);
        float fgDown = clamp(dot(fgN, -fgUpV) * 0.55 + 0.45, 0.0, 1.0);
        float fgUpHem = clamp(dot(fgN, fgUpV) * 0.5 + 0.5, 0.0, 1.0);
        float fgNdotV = max(0.0, dot(fgN, fgV));
        float fgRim = pow(1.0 - fgNdotV, 2.45);
        float fgVelvet = pow(1.0 - fgNdotV, 1.85) * uFgSheen;
        // Realistic snowfield upward bounce + soft sky hemisphere fill + cloth/leather grazing sheen
        // (scales strictly with uFgBounceAmt so shadowed gloves stay rich & tactile in sun, never glow in twilight!)
        vec3 fgBounce = uFgBounceCol * (fgDown * 0.24 + 0.068) + uFgRimCol * (fgUpHem * 0.095 + fgRim * 0.24 + fgVelvet * 0.36);
        gl_FragColor.rgb += fgBounce * uFgBounceAmt * (0.24 + 0.76 * diffuseColor.rgb + vec3(0.14));
        if (uFgFrostScale > 0.001) {
          float fgUp = smoothstep(0.32, 0.85, dot(fgN, fgUpV));
          float fgFrostMix = clamp(fgUp * uFgFrost * uFgFrostScale, 0.0, 0.32);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uFgRimCol * 0.82, fgFrostMix);
        }
        #include <dithering_fragment>
        gl_FragColor.a = 0.0;`)},e}function el(e,t){let n={uPowSink:{value:0},uEdgeRoll:{value:0},uFlowDist:{value:0},uSideSign:{value:t?-1:1},uSnowLitCol:{value:new W(1,1.04,1.12)},uSnowShadCol:{value:new W(.32,.45,.68)},uSnowSSSCol:{value:new W(.18,.5,.88)},uPowSunVis:{value:1},uPowStorm:{value:0}};return e.transparent=!0,e.depthWrite=!0,e.blending=5,e.blendEquation=100,e.blendSrc=204,e.blendDst=205,e.blendEquationAlpha=100,e.blendSrcAlpha=200,e.blendDstAlpha=205,e.customProgramCacheKey=()=>`chamonix_ski_powder_v2`,e.onBeforeCompile=e=>{e.uniforms.uFgBounceCol=Qc.uFgBounceCol,e.uniforms.uFgRimCol=Qc.uFgRimCol,e.uniforms.uFgBounceAmt=Qc.uFgBounceAmt,e.uniforms.uPowSink=n.uPowSink,e.uniforms.uEdgeRoll=n.uEdgeRoll,e.uniforms.uFlowDist=n.uFlowDist,e.uniforms.uSideSign=n.uSideSign,e.uniforms.uSnowLitCol=n.uSnowLitCol,e.uniforms.uSnowShadCol=n.uSnowShadCol,e.uniforms.uSnowSSSCol=n.uSnowSSSCol,e.uniforms.uPowSunVis=n.uPowSunVis,e.uniforms.uPowStorm=n.uPowStorm,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec2 vSkiUv;
        varying float vSkiLocalY;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vSkiUv = uv;
        vSkiLocalY = position.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uFgBounceCol;
        uniform vec3 uFgRimCol;
        uniform float uFgBounceAmt;
        uniform float uPowSink;
        uniform float uEdgeRoll;
        uniform float uFlowDist;
        uniform float uSideSign;
        uniform vec3 uSnowLitCol;
        uniform vec3 uSnowShadCol;
        uniform vec3 uSnowSSSCol;
        uniform float uPowSunVis;
        uniform float uPowStorm;
        varying vec2 vSkiUv;
        varying float vSkiLocalY;

        float skiHash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float skiVnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(skiHash21(i), skiHash21(i + vec2(1.0, 0.0)), u.x),
            mix(skiHash21(i + vec2(0.0, 1.0)), skiHash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }`).replace(`#include <dithering_fragment>`,`vec3 fgUpV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        vec3 fgV = normalize(vViewPosition);
        vec3 fgN = normalize(normal);
        float fgDown = clamp(dot(fgN, -fgUpV) * 0.55 + 0.45, 0.0, 1.0);
        float fgRim = pow(1.0 - max(0.0, dot(fgN, fgV)), 2.75);
        vec3 fgLift = uFgBounceCol * (fgDown * 0.16 + 0.036) * uFgBounceAmt + uFgRimCol * (fgRim * 0.22 * uFgBounceAmt);
        gl_FragColor.rgb += fgLift * (0.28 + 0.72 * diffuseColor.rgb + vec3(0.18));

        float emergeAlpha = 1.0;
        if (uPowSink > 0.02) {
          float acrossSigned = vSkiUv.x * 2.0 - 1.0; // -1 left edge .. +1 right edge
          float across = abs(acrossSigned);
          float t = vSkiUv.y; // 0 tail .. 0.44 boot .. 0.84 wide shovel .. 1.0 nose

          // Isotropic world-meter snow-break ripple (gentle organic curve across snow slit — ZERO blotchy dark holes!)
          vec2 pMet = vec2((vSkiUv.x - 0.5) * 0.15 + uSideSign * 0.43, vSkiUv.y * 1.84 + uFlowDist * 0.82);
          float n1 = skiVnoise(pMet * 7.2 + vec2(2.3, -1.7));
          float n2 = skiVnoise(pMet * 19.5 + vec2(5.1, 3.4));
          float n3 = skiVnoise(pMet * 46.0 - vec2(1.9, 2.8));

          // Physical emergence curve along ski: standing/slow (~0.62) -> rockered nose rises cleanly UP out of real snow!
          // Planing fast / leaning back (~0.34) exposes full body; deep stomp / dive (~0.78) leaves upturned tips poking out!
          float sinkNorm = clamp(uPowSink, 0.0, 1.0);
          float emergeT = mix(0.28, 0.80, sinkNorm);
          // Natural parabolic V-arch curve: outer edges & dark sidewall dive slightly earlier into snow than center crown
          float isWall = smoothstep(0.92, 0.995, across) * (1.0 - smoothstep(0.002, 0.012, vSkiLocalY));
          float edgeArch = pow(across, 1.55) * 0.095 + isWall * 0.085;
          // Asymmetric carving roll: biting edge dips deeper under snow while uphill edge lifts cleanly above!
          float edgeTilt = clamp(acrossSigned * uEdgeRoll * 0.145, -0.09, 0.14);
          // Subtle organic drift curve along the parted snow boundary
          float ripple = (n1 - 0.5) * 0.068 + (n2 - 0.5) * 0.028;

          // Positive subDepth = buried beneath the real snow surface; negative = emerged cleanly into open air!
          float subDepth = (emergeT + edgeArch + edgeTilt + ripple) - t;

          // For twin-tip rear tail (t < 0.14): keep tail buried softly along with waist when deep in powder
          float frostWeight = smoothstep(0.0, 0.35, sinkNorm);
          // Smooth optical dissolve directly into the REAL terrain snow behind the ski (1.0 -> 0.0!)
          float softSpan = mix(0.18, 0.27, sinkNorm);
          float vis = 1.0 - smoothstep(0.0, softSpan, subDepth);
          emergeAlpha = mix(1.0, vis, frostWeight);
          if (emergeAlpha < 0.012) discard;

          // Translucent frosted snow veil seen RIGHT THROUGH the shallow 2-8cm snow crust just before vanishing
          // + delicate crystal powder dusting right along the break line (ZERO dark grey blotches!)
          vec3 powVeil = mix(uSnowShadCol, uSnowLitCol, clamp(0.45 + 0.45 * n1, 0.0, 1.0));
          float frostDust = smoothstep(-0.14, 0.02, subDepth) * (1.0 - smoothstep(0.04, 0.18, subDepth))
                          * (0.14 + 0.22 * n2 + 0.16 * pow(across, 1.8)) * frostWeight;
          float shallowScatter = smoothstep(-0.02, softSpan * 0.72, subDepth) * 0.58 * frostWeight;
          // Whisper-soft cool blue-white snow subsurface tint (NO dark mold stain!)
          vec3 coolScatter = mix(powVeil, uSnowShadCol * 0.85 + uSnowSSSCol * 0.40, 0.32 * (1.0 - uPowStorm * 0.7));
          float veilMix = clamp(max(shallowScatter, frostDust), 0.0, 0.72);
          // Tiny sunlit snow crystal sparkle glints kissing the frost dusting rim
          float spark = pow(max(0.0, n3 * n2), 5.6) * (1.0 - uPowStorm * 0.85) * uPowSunVis * frostDust * 2.2;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, coolScatter, veilMix) + uSnowLitCol * spark * 0.35;
          // Extremely subtle 8% cool AO whisper right along the snow entry crease for 3D depth
          float slitAO = smoothstep(-0.025, 0.015, subDepth) * (1.0 - smoothstep(0.025, 0.085, subDepth));
          gl_FragColor.rgb *= (1.0 - slitAO * 0.08 * frostWeight);
        }
        #include <dithering_fragment>
        gl_FragColor.a = emergeAlpha;`)},{mat:e,powderUniforms:n}}function tl(t=[255,255,255],n=0,r=4){let i=document.createElement(`canvas`);i.width=512,i.height=512;let a=i.getContext(`2d`),o=a.createImageData(512,512),s=document.createElement(`canvas`);s.width=512,s.height=512;let c=s.getContext(`2d`),l=c.createImageData(512,512),u=document.createElement(`canvas`);u.width=512,u.height=512;let d=u.getContext(`2d`),f=d.createImageData(512,512),p=Math.PI*2/512;for(let e=0;e<512;e++){let r=e*p,i=e%16==0||e%16==1?1:e%8==0?.45:0;for(let a=0;a<512;a++){let s=a*p,c=a%16==0||a%16==1?1:a%8==0?.45:0,u=Math.max(c,i),d=(a>>1)+(e>>1)&1?.42:-.36,m=(a+e)%4<2?.3:-.25,h=Math.sin(s*2+r*1+Math.cos(r*2)*.6)*.48+Math.cos(s*1-r*3+1.4)*.34+Math.sin(s*4+r*3-.9)*.18,g=(Math.sin(a*12.9898+e*78.233)*43758.5453%1+1)%1,_=Math.max(0,Math.min(255,Math.round(128+(c+i)*26+d*11+m*7+h*38+(g-.5)*12))),v=Math.sin(s*2+.8)*Math.cos(r*2-.4)+Math.sin(s*5-r*4)*.35,y=n>0?Math.max(0,v-.44)*n:0,b=.94+h*.075+(u>.6?-.055:.015)+d*.018+(g-.5)*.02,x=Math.max(105,Math.min(248,Math.round(182-(c+i)*16+h*16-d*6+y*40))),S=(e*512+a)*4;o.data[S]=Math.max(0,Math.min(255,Math.round(t[0]*b*(1-y*.4)+235*y*.4))),o.data[S+1]=Math.max(0,Math.min(255,Math.round(t[1]*b*(1-y*.4)+242*y*.4))),o.data[S+2]=Math.max(0,Math.min(255,Math.round(t[2]*b*(1-y*.4)+252*y*.4))),o.data[S+3]=255,l.data[S]=l.data[S+1]=l.data[S+2]=_,l.data[S+3]=255,f.data[S]=f.data[S+1]=f.data[S+2]=x,f.data[S+3]=255}}a.putImageData(o,0,0),c.putImageData(l,0,0),d.putImageData(f,0,0);let m=new es(i);m.wrapS=m.wrapT=e,m.repeat.set(r,r),m.anisotropy=8,m.colorSpace=D,m.needsUpdate=!0;let h=new es(s);h.wrapS=h.wrapT=e,h.repeat.set(r,r),h.anisotropy=8,h.needsUpdate=!0;let g=new es(u);return g.wrapS=g.wrapT=e,g.repeat.set(r,r),g.anisotropy=8,g.needsUpdate=!0,{map:m,bumpMap:h,roughMap:g}}function nl(t=[190,132,78],n=[132,82,44],r=2.5){let i=document.createElement(`canvas`);i.width=256,i.height=256;let a=i.getContext(`2d`),o=a.createImageData(256,256),s=document.createElement(`canvas`);s.width=256,s.height=256;let c=s.getContext(`2d`),l=c.createImageData(256,256),u=document.createElement(`canvas`);u.width=256,u.height=256;let d=u.getContext(`2d`),f=d.createImageData(256,256),p=new Float32Array(1024),m=new Float32Array(1024);for(let e=0;e<1024;e++){let t=Math.sin(e*127.1+311.7)*43758.5453,n=Math.sin(e*269.5+183.3)*43758.5453;p[e]=.18+.64*(t-Math.floor(t)),m[e]=.18+.64*(n-Math.floor(n))}let h=Math.PI*2/256;for(let e=0;e<256;e++){let r=e/256*32,i=Math.floor(r),a=e*h;for(let s=0;s<256;s++){let c=s/256*32,u=Math.floor(c),d=s*h,g=9,_=9;for(let e=-1;e<=1;e++){let t=(i+e+32)%32;for(let n=-1;n<=1;n++){let a=(u+n+32)%32,o=t*32+a,s=u+n+p[o]-c,l=i+e+m[o]-r,d=s*s+l*l;d<g?(_=g,g=d):d<_&&(_=d)}}let v=Math.sqrt(_)-Math.sqrt(g),y=Math.min(1,v*2.6),b=Math.abs(Math.sin(d*3+a*2+Math.sin(a*4)*.45)),x=Math.abs(Math.sin(d*5-a*3+Math.cos(d*3)*.35)),S=b**.35*.65+x**.4*.35,C=.5+.3*Math.sin(d*1+a*2)+.2*Math.cos(d*2-a*1+.7),w=(Math.sin(s*12.9898+e*78.233)*43758.5453%1+1)%1,T=y*.72+S*.28,E=Math.max(0,Math.min(255,Math.round(70+T*150+(w-.5)*14))),D=Math.max(0,Math.min(1,T*.78+C*.22)),O=(e*256+s)*4;o.data[O]=Math.max(0,Math.min(255,Math.round((n[0]*(1-D)+t[0]*D)*(.94+w*.08)))),o.data[O+1]=Math.max(0,Math.min(255,Math.round((n[1]*(1-D)+t[1]*D)*(.94+w*.08)))),o.data[O+2]=Math.max(0,Math.min(255,Math.round((n[2]*(1-D)+t[2]*D)*(.94+w*.08)))),o.data[O+3]=255,l.data[O]=l.data[O+1]=l.data[O+2]=E,l.data[O+3]=255;let k=Math.max(92,Math.min(228,Math.round(212-y*78-C*32+(w-.5)*10)));f.data[O]=f.data[O+1]=f.data[O+2]=k,f.data[O+3]=255}}a.putImageData(o,0,0),c.putImageData(l,0,0),d.putImageData(f,0,0);let g=new es(i);g.wrapS=g.wrapT=e,g.repeat.set(r,r),g.anisotropy=8,g.colorSpace=D,g.needsUpdate=!0;let _=new es(s);_.wrapS=_.wrapT=e,_.repeat.set(r,r),_.anisotropy=8,_.needsUpdate=!0;let v=new es(u);return v.wrapS=v.wrapT=e,v.repeat.set(r,r),v.anisotropy=8,v.needsUpdate=!0,{map:g,bumpMap:_,roughMap:v}}function rl(t=[38,44,54],n=[78,86,98]){let r=document.createElement(`canvas`);r.width=128,r.height=128;let i=r.getContext(`2d`),a=i.createImageData(128,128),o=document.createElement(`canvas`);o.width=128,o.height=128;let s=o.getContext(`2d`),c=s.createImageData(128,128);for(let e=0;e<128;e++)for(let r=0;r<128;r++){let i=Math.floor(r/16)%2==0?r+e:r-e+256,o=Math.sin(i*.785)*.5+.5,s=+(r<7||r>120),l=Math.min(1,o*.75+s*.25),u=(e*128+r)*4;a.data[u]=Math.round(t[0]*(1-l*.45)+n[0]*(l*.45)),a.data[u+1]=Math.round(t[1]*(1-l*.45)+n[1]*(l*.45)),a.data[u+2]=Math.round(t[2]*(1-l*.45)+n[2]*(l*.45)),a.data[u+3]=255;let d=Math.round(85+o*130+s*25);c.data[u]=c.data[u+1]=c.data[u+2]=Math.min(255,d),c.data[u+3]=255}i.putImageData(a,0,0),s.putImageData(c,0,0);let l=new es(r);l.wrapS=l.wrapT=e,l.repeat.set(1,6),l.colorSpace=D,l.needsUpdate=!0;let u=new es(o);return u.wrapS=u.wrapT=e,u.repeat.set(1,6),u.needsUpdate=!0,{map:l,bumpMap:u}}function il(){let t=document.createElement(`canvas`);t.width=64,t.height=64;let n=t.getContext(`2d`),r=n.createImageData(64,64);for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=t+e>>1&1?165:95,i=(e*64+t)*4;r.data[i]=r.data[i+1]=r.data[i+2]=n,r.data[i+3]=255}n.putImageData(r,0,0);let i=new es(t);return i.wrapS=i.wrapT=e,i.repeat.set(3,24),i.needsUpdate=!0,i}var al=1.84,ol=.44,sl=.192;function cl(e){let t=.044;if(e>=.84){let t=B.clamp((e-.84)/.16,0,1),n=Math.max(0,1-t**3)**.38;return Math.max(.02,.086*n)}if(e<=.14){let t=B.clamp((.14-e)/.14,0,1),n=Math.max(0,1-t**2.85)**.38;return Math.max(.018,.078*n)}return e>=ol?t+.041999999999999996*((e-ol)/.39999999999999997)**1.52:t+.034*((ol-e)/.3)**1.52}function ll(e){let t=B.clamp(e,0,1);if(t<.015||t>.985)return cl(t);let n=.022,r=cl(Math.max(0,t-n*2)),i=cl(Math.max(0,t-n)),a=cl(t),o=cl(Math.min(1,t+n)),s=cl(Math.min(1,t+n*2)),c=t>.92||t<.08?.25:1,l=r*.08+i*.22+a*.4+o*.22+s*.08;return B.lerp(a,l,c)}function ul(e){let t=e>.72?((e-.72)/.28)**2.18*.092:0,n=e<.19?((.19-e)/.19)**2.08*.052:0,r=Math.sin(e*Math.PI)*.006;return t+n+r}function dl(){let e=[];for(let t=0;t<12;t++){let n=t/12;e.push(.14*(1-Math.cos(n*Math.PI*.5)))}for(let t=0;t<28;t++)e.push(.14+t/28*.7);for(let t=0;t<=14;t++){let n=t/14;e.push(.84+(1-.84)*Math.sin(n*Math.PI*.5))}return e[0]=0,e[e.length-1]=1,e}function fl(e,t=null){let n=new vo,r=dl(),i=r.length,a=[],o=[],s=[],c=[],l=[],u=[],d=[];for(let e=0;e<i;e++){let t=r[e],n=(ol-t)*al,f=ul(t),p=ll(t),m=(t>.78?((t-.78)/.22)**1.6*.005:0)+(t<.16?((.16-t)/.16)**1.6*.003:0),h=-.006-(t>=.16&&t<=.74?1:t>.74?Math.max(0,1-(t-.74)/.11):Math.max(0,(t-.05)/.11))*.038,g=.012+.007*Math.sin(t*Math.PI),_=g*.5,v=[-p,-p,-p*.87,p*.87,p,p],y=[0,0,.056,.944,1,1],b=[h+m,_+m,g,g,_+m,h+m];for(let e=0;e<6;e++){let r=f+b[e];a.push(v[e],r,n),u.push(r),d.push(t),o.push(y[e],t),s.push(e===0?-.96:e===1?-.45:e===4?.45:e===5?.96:0,e===0||e===5?.08:.95,t>.76?.35:t<.18?-.25:0),e===0||e===5?c.push(.12,.14,.18):e===1||e===4?c.push(.86,.9,.96):c.push(1,1,1)}if(e<i-1){let t=e*6,n=(e+1)*6;for(let e=0;e<5;e++)l.push(t+e,t+e+1,n+e),l.push(t+e+1,n+e+1,n+e)}}l.push(0,5,1),l.push(1,5,4),l.push(1,4,2),l.push(2,4,3);let f=(i-1)*6;l.push(f+0,f+1,f+5),l.push(f+1,f+4,f+5),l.push(f+1,f+2,f+4),l.push(f+2,f+3,f+4);let p=new An;p.setAttribute(`position`,new G(a,3)),p.setAttribute(`uv`,new G(o,2)),p.setAttribute(`normal`,new G(s,3)),p.setAttribute(`color`,new G(c,3)),p.setIndex(l),p.computeVertexNormals();let{mat:m,powderUniforms:h}=el(new Rs({map:t||null,vertexColors:!0,roughness:.25,metalness:.28,side:0}),e),g=new K(p,m);g.castShadow=!0,g.receiveShadow=!0,g.renderOrder=3,n.add(g);let _=[],v=[],y=[],b=[];for(let e=0;e<=12;e++){let t=e/12,n=.56+t*.34,r=(ol-n)*al,i=ll(n)*(.72*Math.sin(t*Math.PI)+.14),a=ul(n)+.019,o=Math.sin(t*Math.PI)*.011,s=[-i,0,i],c=[a,a+o,a];for(let e=0;e<3;e++)_.push(s[e],c[e],r),y.push(c[e]),b.push(n);if(e<12){let t=e*3,n=(e+1)*3;v.push(t,n,t+1,t+1,n,n+1),v.push(t+1,n+1,t+2,t+2,n+1,n+2)}}let x=new An;x.setAttribute(`position`,new G(_,3)),x.setIndex(v),x.computeVertexNormals();let S=new Rs({color:16054524,roughness:.92,metalness:0,transparent:!0,opacity:0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201}),C=new K(x,S);C.receiveShadow=!0,C.renderOrder=4,n.add(C);let w=[],T=[],E=[],D=[],O=[],k=(e,t,n,r)=>{let i=w.length/3;for(let a=0;a<=16;a++){let o=a/16,s=.32+o*.7,c=(ol-s)*al,l=B.clamp(s,0,1),u=ul(l),d=ll(l),f=Math.sin(o**.76*Math.PI),p=d*(1.12+f*1.48)+n*f;for(let n=0;n<=8;n++){let i=n/8*2-1,a=Math.abs(i),s=i*p,l=a**1.55*(.14+.13*f)*t,d=(1-a*a)*(.028+.045*f)*t,m=o**2.2*.042*t,h=u+r+d+l+m,g=c+a*a*f*.18*(1+e*.35);w.push(s,h,g),T.push(n/8,o),E.push(e,a,f),D.push(u+.008)}if(a<16){let e=i+a*9,t=i+(a+1)*9;for(let n=0;n<8;n++)O.push(e+n,t+n,e+n+1),O.push(e+n+1,t+n,t+n+1)}}};k(0,.85,.09,.018),k(1,1.42,.21,.036);let A=new An;A.setAttribute(`position`,new G(w,3)),A.setAttribute(`uv`,new G(T,2)),A.setAttribute(`aBow`,new G(E,3)),A.setAttribute(`aBaseY`,new G(D,1)),A.setIndex(O),A.computeVertexNormals();let j={uTime:{value:0},uFlowDist:{value:0},uIntensity:{value:0},uNestAmt:{value:0},uEdgeBias:{value:0},uSkiRoll:{value:0},uSideSign:{value:e?-1:1},uSunDir:{value:new U(.4,.5,.5)},uSunColor:{value:new W(1,.94,.85)},uSunIntensity:{value:2.2},uShadowSky:{value:new W(.32,.5,.78)},uShadowFill:{value:.7},uSnowLitCol:{value:new W(.85,.9,.98)},uSnowShadCol:{value:new W(.3,.44,.66)},uSnowSSSCol:{value:new W(.14,.44,.82)},uStorm:{value:0},uSunVis:{value:1}},M=new K(A,new ir({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:j,vertexShader:`
      attribute vec3 aBow; // x=layer (0 inner, 1 outer lip), y=absS (0 center..1 edge), z=env
      attribute float aBaseY;
      uniform float uTime;
      uniform float uFlowDist;
      uniform float uIntensity;
      uniform float uNestAmt;
      uniform float uEdgeBias;
      uniform float uSkiRoll;
      uniform float uSideSign;
      varying vec2 vUv;
      varying vec3 vBow;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vUv = uv;
        vBow = aBow;
        float surge = clamp(uIntensity, 0.0, 1.25);
        float bowAmt = max(surge, uNestAmt * 0.44);
        vec3 p = position;
        // Calm banked snow-trough pillow when stationary/slow in powder; dynamic surging curls at speed!
        float wave1 = sin(uv.y * 14.0 + uFlowDist * 1.85 + aBow.y * 5.0 + uSideSign * 1.7);
        float wave2 = cos(uv.y * 23.0 + uFlowDist * 2.40 - uv.x * 9.0);
        float swell = (0.08 + 0.92 * surge) * aBow.z;
        float sidePush = (uv.x * 2.0 - 1.0);
        p.x *= mix(0.56, 1.15, bowAmt);
        p.x += (-uEdgeBias * 0.14) * aBow.y * aBow.z * surge;
        // Scale ONLY height above the rockered ski curve so snow collar stays strictly seated at the tip too!
        float waveH = p.y - aBaseY;
        float yScale = mix(mix(0.12, 0.22, uNestAmt), 1.05, clamp(surge, 0.0, 1.0));
        p.y = aBaseY + waveH * yScale + (wave1 * 0.020 + wave2 * 0.011) * aBow.y * swell * (1.0 + aBow.x * 0.45);
        // Counter-tilt outer snow collar back toward terrain slope plane when ski rolls steeply on edge!
        float rClamp = clamp(uSkiRoll, -0.96, 0.96);
        float wingWeight = smoothstep(0.16, 0.62, aBow.y);
        float biteGain = (p.x * (-rClamp)) > 0.0 ? 1.08 : 0.92;
        p.y += (-p.x * tan(rClamp)) * biteGain * wingWeight;
        p.z += wave1 * 0.022 * aBow.y * swell;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normalize(normal + vec3(sidePush * 0.35, 0.55, 0.18)));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uFlowDist;
      uniform float uIntensity;
      uniform float uNestAmt;
      uniform float uSideSign;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunIntensity;
      uniform vec3 uShadowSky;
      uniform float uShadowFill;
      uniform vec3 uSnowLitCol;
      uniform vec3 uSnowShadCol;
      uniform vec3 uSnowSSSCol;
      uniform float uStorm;
      uniform float uSunVis;
      varying vec2 vUv;
      varying vec3 vBow;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      void main() {
        float spray = clamp(uIntensity, 0.0, 1.0);
        float bowAmt = max(spray, uNestAmt * 0.52);
        if (bowAmt < 0.02) discard;
        // Hide outer tall spray curl layer when only nesting slowly in static powder so zero floating mist halo!
        if (vBow.x > 0.5 && uIntensity < 0.12) discard;
        float across = abs(vUv.x * 2.0 - 1.0);
        float edgeFade = 1.0 - smoothstep(0.62, 0.99, across);
        float longFade = smoothstep(0.04, 0.22, vUv.y) * (1.0 - smoothstep(0.84, 0.99, vUv.y));
        // Keep central ski topsheet COMPLETELY clear so powder parts cleanly AROUND the ski flanks (ZERO milky veil over graphics!)
        float wingFocus = smoothstep(0.26, 0.58, across);
        float layerGain = vBow.x > 0.5 ? spray : clamp(bowAmt, 0.0, 1.0);
        float envAlpha = edgeFade * longFade * wingFocus * layerGain;
        if (envAlpha < 0.02) discard;

        // Fast isotropic 2-octave turbulent billowing coldsmoke noise coupled to actual ski travel distance (still when stopped!)
        vec2 flowUv = vec2(vUv.x * 3.6 + uSideSign * 1.9, vUv.y * 9.8 + uFlowDist * 0.85);
        float n1 = vnoise(flowUv);
        float n2 = vnoise(flowUv * 2.15 + vec2(3.7 + n1 * 0.75, uFlowDist * 0.35));
        float cloud = smoothstep(0.22, 0.82, n1 * 0.62 + n2 * 0.44);

        // Ultra-gentle velvety bank opacity when standing still (preserves real skier shadow!), rich curling wave when ripping!
        float layerAlpha = mix(mix(0.24, 0.56, clamp(spray * 1.8, 0.0, 1.0)), 0.38, vBow.x);
        float alpha = cloud * envAlpha * layerAlpha;
        if (alpha < 0.015) discard;

        // Exact terrain-matched HDR snow color (eliminates bright white halo caused by upturned normal facing low sun!)
        vec3 N = normalize(vWorldNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float directVis = uSunVis * (1.0 - uStorm * 0.85);
        float sunSculpt = clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0);
        // Subtle 3D pillow relief: static collar stays 1:1 with slope snow; active airborne spray catches bright sunlit rim!
        float crestMix = mix(0.45 + 0.40 * n1, clamp(0.35 + 0.45 * n1 + 0.28 * sunSculpt, 0.0, 1.0), spray);
        vec3 baseCol = mix(uSnowShadCol, uSnowLitCol, crestMix) * (0.94 + 0.10 * (n2 - 0.5));
        // Subtle glacial blue trough shading right next to ski sidewall where snow banks against the edge
        float innerRim = (1.0 - smoothstep(0.30, 0.62, across)) * (1.0 - uStorm * 0.75);
        baseCol = mix(baseCol, uSnowShadCol * 0.78 + uSnowSSSCol * 0.35, innerRim * 0.38);
        // Airborne sunlit forward-scatter mist glow ONLY when moving fast (spray > 0.15)!
        float backScatter = pow(max(0.0, dot(-V, L)), 2.8) * directVis * spray;
        float rim = smoothstep(0.35, 0.75, across) * (1.0 - cloud * 0.5) * spray;
        baseCol += uSunColor * rim * (0.10 + 0.34 * backScatter) * directVis;

        gl_FragColor = vec4(baseCol, clamp(alpha, 0.0, 0.72));
      }
    `}));M.renderOrder=5,M.visible=!1,n.add(M);let N=$c(new Rs({color:1711652,roughness:.36,metalness:.56})),P=$c(new Rs({color:3423303,roughness:.28,metalness:.76})),F=$c(new Rs({color:11582152,roughness:.2,metalness:.9})),I=$c(new Rs({color:14633510,roughness:.28,metalness:.6})),L=$c(new Rs({color:1316635,roughness:.86,metalness:.04})),ee=new K(new Xn(.066,.015,.125),N);ee.position.set(0,.025,-.152),n.add(ee);let te=new K(new Ms(.028,.034,.034,10),P);te.position.set(0,.044,-.18),n.add(te);for(let e of[-1,1]){let t=new K(new Xn(.013,.024,.062),F);t.position.set(e*.033,.044,-.152),t.rotation.y=e*.28,n.add(t)}let ne=new K(new Xn(.04,.013,.038),I);ne.position.set(0,.054,-.204),ne.rotation.x=.32,n.add(ne);let re=new K(new Ms(.036,.04,.022,12),N);re.position.set(0,.028,.165),n.add(re);let ie=new K(new Ms(.03,.033,.056,12),P);ie.position.set(0,.062,.175),ie.rotation.x=-.18,n.add(ie);let ae=new K(new Xn(.042,.016,.055),I);ae.position.set(0,.062,.215),ae.rotation.x=-.45,n.add(ae);for(let e of[-1,1]){let t=new K(new Ms(.004,.004,.11,6),F);t.position.set(e*.05,.046,.105),t.rotation.x=Math.PI*.44,t.rotation.z=e*-.12,n.add(t);let r=new K(new Xn(.012,.016,.022),L);r.position.set(e*.053,.062,.155),n.add(r)}let oe=$c(new Rs({color:2897218,roughness:.36,metalness:.2}),.55),se=$c(new Rs({color:2107186,roughness:.68,metalness:.08}),.45),ce=new vo,le=new K(new Xn(.088,.024,.295),L);le.position.set(0,.036,0),ce.add(le);let ue=new K(new Ms(.044,.047,.21,12),oe);ue.rotation.x=Math.PI*.5,ue.scale.set(1.02,1,.86),ue.position.set(0,.068,-.005),ce.add(ue);let de=new K(new Ps(.044,12,10),oe);de.scale.set(1.02,.76,1.15),de.position.set(0,.064,-.108),ce.add(de);let fe=new K(new Ps(.046,12,10),oe);fe.scale.set(.98,.92,.95),fe.position.set(0,.072,.1),ce.add(fe);let pe=new K(new Ms(.055,.048,.175,14),oe);pe.position.set(0,.145,.042),pe.rotation.x=-.24,ce.add(pe);let R=new K(new Ms(.042,.038,.165,10),se);R.position.set(0,.152,.012),R.rotation.x=-.24,ce.add(R);let me=new K(new Fs(.046,.007,6,14,Math.PI*1.15),I);me.position.set(0,.088,-.052),me.rotation.set(Math.PI*.42,0,Math.PI*-.07),ce.add(me);let he=new K(new Fs(.05,.007,6,14,Math.PI*1.1),I);he.position.set(0,.125,.018),he.rotation.set(Math.PI*.44,0,Math.PI*-.05),ce.add(he);let ge=new K(new Ms(.058,.056,.028,14),I);ge.position.set(0,.205,.025),ge.rotation.x=-.24,ce.add(ge);let z=new Zt;return z.position.set(0,.215,.02),ce.add(z),n.add(ce),n.userData={dustMat:S,dustMesh:C,bowWaveMesh:M,bowUniforms:j,powderUniforms:h,dBaseY:y,dTVals:b,isLeft:e,baseBlade:g,baseY:u,tVals:d,ankleAnchor:z,lastFlex:-99},n}function pl(e,t,n){let{baseBlade:r,baseY:i,tVals:a,dustMesh:o,dBaseY:s,dTVals:c}=e.userData,l=r.geometry.attributes.position;for(let e=0;e<l.count;e++){let r=a[e],o=0;if(r>.56){let e=(r-.56)/.44;o=e*e*t+e*e*n}else if(r<.24){let e=(.24-r)/.24;o=e*e*t*.35}l.setY(e,i[e]+o)}if(l.needsUpdate=!0,o&&e.userData.dustMat.opacity>.01){let e=o.geometry.attributes.position;for(let r=0;r<e.count;r++){let i=c[r],a=Math.max(0,(i-.56)/.44);e.setY(r,s[r]+a*a*t+a*a*n)}e.needsUpdate=!0}}function ml(e,t){let n=new vo,{carbonTex:r,webTex:i}=t,a=$c(new Rs({color:2106928,roughness:.28,metalness:.62,bumpMap:r,bumpScale:.009}),.15,.14),o=$c(new Rs({color:2500911,roughness:.86,metalness:.04,bumpMap:r,bumpScale:.005}),.2,.18),s=$c(new Rs({color:3880240,roughness:.9,metalness:.02,bumpMap:r,bumpScale:.007}),.15,.22),c=$c(new Rs({color:1843754,roughness:.7,metalness:.12}),.4,.12),l=$c(new Rs({color:15093284,roughness:.3,metalness:.56}),.1,.18),u=$c(new Rs({color:11976910,roughness:.2,metalness:.9}),.05,.1),d=$c(new Rs({map:i?i.map:null,bumpMap:i?i.bumpMap:null,bumpScale:.01,color:16777215,roughness:.82,metalness:.04}),.28,.24),f=new K(new Ms(.0094,.0058,1.24,16),a);f.position.set(0,-.6,0),n.add(f);let p=new K(new Ms(.0124,.0114,.048,16),l);p.position.set(0,-.34,0),n.add(p);let m=new K(new Ms(.0132,.0126,.012,16),u);m.position.set(0,-.318,0),n.add(m);let h=new K((new js,new js(.0038,.022,4,8)),u);h.position.set(e*.013,-.34,-.004),h.rotation.z=e*.14,n.add(h);let g=new K(new Ms(.0102,.0099,.055,16),l);g.position.set(0,-.23,0),n.add(g);let _=new K(new Ms(.008,.0076,.036,16),l);_.position.set(0,-.64,0),n.add(_);let v=new K(new As([new V(.0098,-.195),new V(.0138,-.185),new V(.0142,-.11),new V(.0134,-.092),new V(.0168,-.072),new V(.0156,-.048),new V(.0166,-.03),new V(.0158,-.014),new V(.0168,.004),new V(.016,.02),new V(.017,.036),new V(.0162,.048),new V(.0218,.064),new V(.0226,.075),new V(.0195,.084),new V(.011,.089),new V(5e-4,.09)],24),o);n.add(v);let y=new K(new Ms(.0105,.0122,.006,18),l);y.position.set(0,.089,0),n.add(y);let b=new K(new Ms(.0055,.0055,.007,14),u);b.position.set(0,.09,0),n.add(b);let x=new K(new Fs(.0142,.0022,8,20),s);x.rotation.x=Math.PI*.5,x.position.set(0,-.092,0),n.add(x);let S=new Is(new ls([new U(0,.065,.014),new U(e*.028,.044,.046),new U(e*.045,.012,.088),new U(e*.028,-.024,.112),new U(-e*.004,-.016,.098),new U(-e*.012,.014,.058),new U(-e*.005,.047,.025),new U(0,.062,.014)],!1,`centripetal`),32,.0036,8,!1);S.computeVertexNormals();let C=new K(S,d);n.add(C);let w=new K(new Ms(.007,.007,.016,10),u);w.rotation.z=Math.PI*.5,w.position.set(0,.066,.014),n.add(w);let T=new K(new Fs(.047,.0055,8,20),c);T.rotation.x=Math.PI*.5,T.position.set(0,-1.14,0),n.add(T);let E=new K(new Ms(.019,.014,.022,14),c);E.position.set(0,-1.14,0),n.add(E);let D=new K(new Ms(.046,.018,.009,18,1,!0),c);D.position.set(0,-1.139,0),n.add(D);for(let e=0;e<6;e++){let t=e/6*Math.PI*2,r=new K(new Ms(.0024,.0024,.046,6),c);r.rotation.z=Math.PI*.5,r.rotation.y=t,r.position.set(Math.cos(t)*.024,-1.14,-Math.sin(t)*.024),n.add(r)}let O=new K(new Ns(.0058,.048,10),u);return O.rotation.x=Math.PI,O.position.set(0,-1.21,0),n.add(O),n}function hl(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128);let n=t.createRadialGradient(64,64,8,64,64,58);n.addColorStop(0,`rgba(26, 46, 78, 0.46)`),n.addColorStop(.55,`rgba(30, 52, 86, 0.20)`),n.addColorStop(1,`rgba(30, 52, 86, 0.0)`),t.fillStyle=n,t.fillRect(0,0,128,128),t.save(),t.filter=`blur(4px)`,t.fillStyle=`rgba(20, 38, 68, 0.52)`,t.beginPath(),t.ellipse(64,64,18,28,0,0,Math.PI*2),t.fill(),t.fillRect(46,16,8,96),t.fillRect(74,16,8,96),t.restore();let r=new es(e);return r.needsUpdate=!0,r}function gl(e=20){let t=new Float32Array((e+1)*2*3),n=new Float32Array((e+1)*2*2),r=new Float32Array((e+1)*2),i=[];for(let t=0;t<=e;t++){let r=t/e;if(n[t*4+0]=-1,n[t*4+1]=r,n[t*4+2]=1,n[t*4+3]=r,t<e){let e=t*2,n=e+2;i.push(e,n,e+1,e+1,n,n+1)}}let a=new An;a.setAttribute(`position`,new bn(t,3)),a.setAttribute(`uv`,new bn(n,2)),a.setAttribute(`aLift`,new bn(r,1)),a.setIndex(i);let o=new ir({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uOpacity:{value:.9},uTint:{value:new W(.38,.48,.66)},uEmergeT:{value:-1}},vertexShader:`
      attribute float aLift;
      varying vec2 vUv;
      varying float vLift;
      void main() {
        vUv = uv;
        vLift = aLift;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uTint;
      uniform float uEmergeT;
      varying vec2 vUv;
      varying float vLift;
      void main() {
        float u = abs(vUv.x); // 0 center .. 1 edge of shadow ribbon
        float t = vUv.y;      // 0 tail .. 1 tip
        // Smooth rounded longitudinal taper matching the blunt spoon twin-tip ends
        float noseFade = 1.0 - smoothstep(0.92, 1.0, t);
        float tailFade = smoothstep(0.0, 0.08, t);
        // In deep powder, buried waist/mid-body sits UNDER the snow -> ONLY emerged upturned tip casts shadow on top!
        float emergeFade = uEmergeT > 0.0 ? smoothstep(uEmergeT - 0.06, uEmergeT + 0.12, t) : 1.0;
        // Tight sharp contact core beneath planted waist; softer penumbra as rockered shovel rises off the snow!
        float sharpness = mix(3.4, 1.55, clamp(vLift * 7.5, 0.0, 1.0));
        float across = exp(-pow(u * 1.18, 2.0) * sharpness) * (1.0 - smoothstep(0.58, 1.0, u));
        float tipSoft = mix(1.0, 0.68, clamp(vLift * 6.5, 0.0, 1.0));
        float m = across * noseFade * tailFade * emergeFade * tipSoft * uOpacity;
        if (m < 0.004) discard;
        // Pure linear multiply: natural alpine cool-slate shadow darkening!
        vec3 col = mix(vec3(1.0), uTint, clamp(m, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }
    `}),s=new K(a,o);return s.frustumCulled=!1,s.renderOrder=2,{mesh:s,geo:a,mat:o,segs:e}}function _l(e,t,n,r={}){let i=r.radSegs||24,a=r.lenSegs||20,o=r.scaleX||1,s=r.scaleZ||1,c=r.bulgeMid||0,l=r.foldAmp??.0052,u=r.foldFreq||5.5,d=r.phase||0,f=r.gatherBot||0,p=r.gatherTop||0,m=r.sideSeam??!0,h=[],g=[],_=[],v=i+1;for(let n=0;n<=a;n++){let r=n/a,_=r-.5,v=e+(t-e)*r+c*Math.sin(r*Math.PI)*(.65+.35*r),y=Math.max(0,1-r*3.2)**1.6,b=Math.max(0,(r-.68)/.32)**1.6;for(let e=0;e<=i;e++){let t=e/i,n=t*Math.PI*2,a=Math.cos(n),c=Math.sin(n),x=Math.sin(r*u*Math.PI+c*1.45+a*.75+d),S=Math.cos(u*1.65*r*Math.PI-a*1.8+c*.9+d*1.7),C=(y*f+b*p)*Math.sin(r*26+a*2.4+d),w=(x*.62+S*.38)*l*(.45+.55*(y+b+.45)),T=m?Math.exp(-c*c*42)*.0014:0,E=v*(1+y*f*.14-b*p*.04)+w+C*.0038+T,D=B.lerp(o,1,r*.35),O=B.lerp(s,1,r*.35);h.push(a*E*D,_,c*E*O),g.push(t*1.5,r*1.5)}}for(let e=0;e<a;e++){let t=e*v,n=(e+1)*v;for(let e=0;e<i;e++)_.push(t+e,n+e,t+e+1),_.push(t+e+1,n+e,n+e+1)}let y=new An;y.setAttribute(`position`,new G(h,3)),y.setAttribute(`uv`,new G(g,2)),y.setIndex(_),y.computeVertexNormals();let b=new vo,x=new K(y,n);return b.add(x),b}var vl=new U,yl=new U,bl=new U(0,1,0),xl=new U,Sl=new U,Cl=new U,wl=new Et;new Xe;function Tl(e,t,n,r=1,i=1,a=0,o=0){vl.subVectors(n,t);let s=vl.length();s<.001||(yl.addVectors(t,n).multiplyScalar(.5),e.position.copy(yl),vl.divideScalar(s),Cl.set(i,a,o),Math.abs(vl.dot(Cl))>.94&&Cl.set(0,0,-1),Sl.crossVectors(Cl,vl).normalize(),xl.crossVectors(vl,Sl).normalize(),wl.makeBasis(xl,vl,Sl),e.quaternion.setFromRotationMatrix(wl),e.scale.set(r,s,r))}function El(e,t,n=20,r=12,i=.88){let a=e.computeFrenetFrames(n,!1),o=[],s=[],c=[],l=r+1,u=[],d=[];for(let r=0;r<=n;r++){let i=r/n,o=e.getPoint(i),s=a.tangents[r],c=a.normals[r],l=new U().crossVectors(s,c).normalize(),f=new U().crossVectors(l,s).normalize();u.push(o),d.push({p:o,T:s,N:f,B:l,u:i,r:t(i)})}let f=d[d.length-1],p=[.42,.85,1.25,Math.PI*.5];for(let e=0;e<p.length;e++){let t=p[e],n=f.p.clone().addScaledVector(f.T,Math.sin(t)*f.r*.95),r=Math.max(4e-4,f.r*Math.cos(t));d.push({p:n,T:f.T,N:f.N,B:f.B,u:1+(e+1)*.04,r})}let m=d.length;for(let e=0;e<m;e++){let{p:t,N:n,B:a,u:c,r:l}=d[e];for(let e=0;e<=r;e++){let u=e/r,d=u*Math.PI*2,f=Math.cos(d),p=Math.sin(d),m=c>.25&&c<.82?Math.sin(c*42)*55e-5*Math.max(0,-f):0,h=(l+m)*i,g=l+m*.5,_=t.x+n.x*(f*h)+a.x*(p*g),v=t.y+n.y*(f*h)+a.y*(p*g),y=t.z+n.z*(f*h)+a.z*(p*g);o.push(_,v,y),s.push(u*.85,c*1.4)}}for(let e=0;e<m-1;e++){let t=e*l,n=(e+1)*l;for(let e=0;e<r;e++)c.push(t+e,t+e+1,n+e),c.push(t+e+1,n+e+1,n+e)}let h=new An;return h.setAttribute(`position`,new G(o,3)),h.setAttribute(`uv`,new G(s,2)),h.setIndex(c),h.computeVertexNormals(),h}function Dl(e,t){let{gloveTanMat:n,glovePalmMat:r,gloveShellMat:i,stitchMat:a,webbingMat:o,orangePullMat:s,buckleMat:c}=t,l=new vo,u=[],d=[],f=[];for(let t=0;t<=14;t++){let n=t/14,r=B.lerp(.1,-.016,n),i=.032+.014*Math.sin(n**.72*Math.PI*.78)+(n>.75?-.002*((n-.75)/.25):0),a=.0235-.0042*n,o=e*(.006+.0085*n),s=.001-.003*(1-n);for(let t=0;t<=24;t++){let c=t/24,l=c*Math.PI*2,f=Math.cos(l),p=Math.sin(l),m=Math.sign(f)*Math.abs(f)**.78,h=Math.sign(p)*Math.abs(p)**.82,g=o+m*a,_=s+h*i,v=Math.max(0,-f*e);g+=e*v*.004*Math.sin(n*Math.PI);let y=Math.max(0,-f*e)*Math.max(0,p+.18),b=Math.sin(Math.min(1,Math.max(0,(n-.14)/.72))*Math.PI);g-=e*y*.0058*b,_+=y*.0048*b;let x=Math.max(0,f*e),S=x*n**2.2*(.0028+.002*Math.cos(p*Math.PI*3.8)),C=Math.sin(n*20+p*2.2)*.0012*(1-n*.35);g+=e*(S+C*(.35+.65*x));let w=n>.96?1-(n-.96)/.04*.14:1;u.push(o+(g-o)*w,s+(_-s)*w,r),d.push(c*1.4,n*1.1)}}for(let e=0;e<14;e++){let t=e*25,n=(e+1)*25;for(let e=0;e<24;e++)f.push(t+e,n+e,t+e+1),f.push(t+e+1,n+e,n+e+1)}let p=u.length/3;u.push(e*.014,.001,-.02),d.push(.5,1);for(let e=0;e<24;e++)f.push(350+e,p,350+e+1);let m=new An;m.setAttribute(`position`,new G(u,3)),m.setAttribute(`uv`,new G(d,2)),m.setIndex(f),m.computeVertexNormals(),l.add(new K(m,n));let h=[],g=[],_=[];for(let t=0;t<=10;t++){let n=.08+t/10*.72,r=B.lerp(.1,-.016,n),i=.032+.014*Math.sin(n**.72*Math.PI*.78)+(n>.75?-.002*((n-.75)/.25):0),a=.0235-.0042*n,o=e*(.006+.0085*n),s=.001-.003*(1-n),c=Math.sin(t/10*Math.PI*4)*.001,l=Math.sin(Math.min(1,Math.max(0,(n-.14)/.72))*Math.PI);for(let u=0;u<=14;u++){let d=u/14*2-1,f=.22+d*.96,p=e>0?f:Math.PI-f,m=Math.cos(p),_=Math.sin(p),v=Math.sign(m)*Math.abs(m)**.78,y=Math.sign(_)*Math.abs(_)**.82,b=Math.max(0,-m*e),x=Math.max(0,m*e),S=Math.max(0,-m*e)*Math.max(0,_+.18),C=x*n**2.2*(.0028+.002*Math.cos(_*Math.PI*3.8)),w=Math.sin(n*20+_*2.2)*.0012*(1-n*.35),T=o+v*a+e*(b*.004*Math.sin(n*Math.PI)-S*.0058*l+C+w*(.35+.65*x)),E=s+y*i+S*.0048*l,D=.0028+c*Math.cos(d*1.2),O=T+m*D,k=E+_*D;h.push(O,k,r),g.push(u/14,t/10)}}for(let t=0;t<10;t++){let n=t*15,r=(t+1)*15;for(let t=0;t<14;t++)e>0?(_.push(n+t,r+t,n+t+1),_.push(n+t+1,r+t,r+t+1)):(_.push(n+t,n+t+1,r+t),_.push(n+t+1,r+t+1,r+t))}let v=new An;v.setAttribute(`position`,new G(h,3)),v.setAttribute(`uv`,new G(g,2)),v.setIndex(_),v.computeVertexNormals(),l.add(new K(v,i));let y=[];for(let t=0;t<=12;t++){let n=t/12*2-1,r=.36+n*1.12,i=e>0?r:Math.PI-r,a=Math.cos(i),o=Math.sin(i),s=Math.sign(a)*Math.abs(a)**.78,c=Math.sign(o)*Math.abs(o)**.82,l=.008+Math.abs(n)*.008;y.push(new U(e*.013+s*.0218,c*.0425,l))}l.add(new K(new Is(new ls(y),18,.0016,6,!1),a));for(let t=0;t<3;t++){let i=-.001-t*.0068,a=[];for(let n=0;n<=10;n++){let r=.32+(n/10*2-1)*1.04,o=e>0?r:Math.PI-r,s=Math.cos(o),c=Math.sin(o),l=Math.sign(s)*Math.abs(s)**.78,u=Math.sign(c)*Math.abs(c)**.82;a.push(new U(e*.0135+l*(.0205-t*8e-4),u*.041,i))}let o=t===1?r:n;l.add(new K(new Is(new ls(a),16,.0029,8,!1),o))}let b=[];for(let t=0;t<=8;t++){let n=t/8;b.push(new U(-e*(.01+Math.sin(n*Math.PI)*.008),B.lerp(-.028,.026,n),B.lerp(.056,.012,Math.sin(n*Math.PI*.7))))}let x=new K(new Is(new ls(b),12,.0095,8,!1),r);x.scale.set(.55,1,1.35),l.add(x);let S=-e*.012,C=-.024,w=[{y:.0305,r:.0118,reach:1.02,tuck:.96},{y:.0095,r:.0124,reach:1.06,tuck:1},{y:-.0115,r:.0115,reach:1.02,tuck:.98},{y:-.0305,r:.0101,reach:.96,tuck:.92}];for(let t=0;t<w.length;t++){let i=w[t],a=.0165+i.r*.86,o=new ls([new U(e*.0145,i.y+.001,-.002),new U(e*(.0185+i.r*.16),i.y,C-.006*i.reach),new U(-e*.0015,i.y-.002,C-a*1.04*i.reach),new U(S-e*a*.92*i.tuck,i.y-.001,C-a*.14),new U(S-e*a*.56*i.tuck,i.y+.001,C+a*.64)],!1,`centripetal`),s=El(o,e=>{let t=1-.16*e,n=Math.exp(-(((e-.48)/.11)**2))*.11,r=Math.exp(-(((e-.76)/.09)**2))*.07;return i.r*(t+n+r)},18,12,.9);if(l.add(new K(s,n)),t<3){let t=new K(new Is(new ls([o.getPoint(.6),o.getPoint(.75),o.getPoint(.88),o.getPoint(.98)]),8,i.r*.87,8,!1),r);t.position.set(e*.0012,0,.0012),l.add(t)}}let T=El(new ls([new U(e*.005,.015,.056),new U(-e*.006,.024,.026),new U(-e*.022,.034,0),new U(-e*.028,.039,-.021),new U(-e*.008,.041,-.043)],!1,`centripetal`),e=>(e<.25?B.lerp(.0092,.0138,e/.25):B.lerp(.0138,.0108,(e-.25)/.75))+Math.exp(-(((e-.62)/.13)**2))*.0014,18,14,.86);l.add(new K(T,n));let E=new ls([new U(e*.001,.029,.04),new U(-e*.007,.033,.014),new U(-e*.016,.036,-.01)]);l.add(new K(new Is(E,10,.0018,6,!1),a));let D=[],O=[],k=[];for(let t=0;t<=8;t++){let n=t/8,r=B.lerp(.082,.138,n),i=1+Math.sin(n*Math.PI*.65)*.14,a=.0255*i+Math.sin(n*14)*.0012,o=.0345*i+Math.sin(n*14)*.0012;for(let t=0;t<=20;t++){let i=t/20,s=i*Math.PI*2;D.push(e*.004+Math.cos(s)*a,-.001+Math.sin(s)*o,r),O.push(i*1.4,n*.6)}}for(let e=0;e<8;e++){let t=e*21,n=(e+1)*21;for(let e=0;e<20;e++)k.push(t+e,t+e+1,n+e),k.push(t+e+1,n+e+1,n+e)}let A=new An;A.setAttribute(`position`,new G(D,3)),A.setAttribute(`uv`,new G(O,2)),A.setIndex(k),A.computeVertexNormals(),l.add(new K(A,i));let j=[];for(let t=0;t<=16;t++){let n=t/16*Math.PI*1.55-Math.PI*.72,r=e>0?n:Math.PI-n;j.push(new U(e*.004+Math.cos(r)*.0285,-.001+Math.sin(r)*.0372,.092))}l.add(new K(new Is(new ls(j),18,.0052,8,!1),o));let M=new K(new Fs(.011,.0026,6,12,Math.PI*1.3),s);M.position.set(e*.006,-.036,.098),M.rotation.set(.45,Math.PI*.5,0),l.add(M);let N=new K(new Fs(.0068,.0016,6,10),c);return N.position.set(e*.018,-.03,.088),N.rotation.y=Math.PI*.5,l.add(N),l}function Ol(){let e=[],t=[],n=[];for(let n=0;n<=22;n++){let r=n/22,i=B.lerp(-.025,.485,r),a=-.018*Math.exp(-(((r-.28)/.16)**2)),o=.03*Math.exp(-(((r-.74)/.22)**2)),s=.012*Math.max(0,1-r*4)**1.6,c=r>.86?1-((r-.86)/.14)**1.6*.24:1,l=(.194+a+o+s)*1.08*c,u=(.124+a*.6+o*.72+s*.5)*c;for(let n=0;n<=32;n++){let a=n/32,o=a*Math.PI*2,s=Math.cos(o),c=Math.sin(o),d=Math.exp(-(((r-.24)/.14)**2))*Math.sin(r*34+s*1.8)*.0042,f=(c<0?Math.abs(c):0)*Math.exp(-(((r-.72)/.18)**2))*(.008*Math.abs(s)**.7),p=Math.sin(r*16+s*2.2-c*1.5)*.0028,m=Math.sign(s)*Math.abs(s)**.9,h=Math.sign(c)*Math.abs(c)**.9;e.push(m*(l+d+p),i,h*(u+d*.7+p*.7+f)-.004),t.push(a*2.2,r*2)}}for(let e=0;e<22;e++){let t=e*33,r=(e+1)*33;for(let e=0;e<32;e++)n.push(t+e,r+e,t+e+1),n.push(t+e+1,r+e,r+e+1)}let r=new An;return r.setAttribute(`position`,new G(e,3)),r.setAttribute(`uv`,new G(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function kl(){let e=[],t=[],n=[];for(let n=0;n<=18;n++){let r=n/18,i=B.lerp(.03,.48,r),a=Math.sin(r**.85*Math.PI),o=Math.max(.04,a)**.25,s=(.172-r*.018)*o,c=(.088-Math.abs(r-.5)*.02)*o;for(let n=0;n<=28;n++){let a=n/28,o=a*Math.PI*2,l=Math.cos(o),u=Math.sin(o),d=Math.sign(l)*Math.abs(l)**.72,f=Math.sign(u)*Math.abs(u)**.78,p=u<0?f*c*.52:f*c*1.04;e.push(d*s,i,.152+p),t.push(a*1.5,r*1.5)}}for(let e=0;e<18;e++){let t=e*29,r=(e+1)*29;for(let e=0;e<28;e++)n.push(t+e,r+e,t+e+1),n.push(t+e+1,r+e,r+e+1)}let r=new An;return r.setAttribute(`position`,new G(e,3)),r.setAttribute(`uv`,new G(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function Al(e=null,t=null){let n=new vo,r=new vo;n.add(r);let i=new vo,a=fl(!0,e),o=fl(!1,e);a.position.set(-.192,.02,0),o.position.set(sl,.02,0),i.add(a),i.add(o),r.add(i);let s=new _n({map:hl(),transparent:!0,opacity:.72,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201}),c=new wr(2.6,3.6);c.rotateX(-Math.PI/2);let l=new K(c,s);l.renderOrder=2,n.add(l);let u=gl(20),d=gl(20);n.add(u.mesh,d.mesh);let f=new wr(1,1,14,34);f.rotateX(-Math.PI/2);let p=new Float32Array(1050),m=0;for(let e=0;e<=34;e++){let t=e/34;for(let e=0;e<=14;e++)p[m++]=e/14,p[m++]=t}f.setAttribute(`aCatchUv`,new bn(p,2));let h={uCatchTint:{value:new U(.16,.27,.48)},uCatchStrength:{value:.9},uSunDir:{value:new U(.4,.5,.5)}},g=new Ls({color:new W(16777215),opacity:1,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4});g.onBeforeCompile=e=>{e.uniforms.uCatchTint=h.uCatchTint,e.uniforms.uCatchStrength=h.uCatchStrength,e.uniforms.uSunDir=h.uSunDir,e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec2 aCatchUv;
uniform vec3 uSunDir;
varying vec2 vCatchUv;
varying float vSunLit;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vCatchUv = aCatchUv;
	vSunLit = smoothstep(-0.05, 0.10, dot(normalize(objectNormal), uSunDir));`),e.fragmentShader=e.fragmentShader.replace(`uniform float opacity;`,`uniform float opacity;
uniform vec3 uCatchTint;
uniform float uCatchStrength;
varying vec2 vCatchUv;
varying float vSunLit;`).replace(`gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );`,`float fadeX = smoothstep(0.0, 0.14, vCatchUv.x) * (1.0 - smoothstep(0.86, 1.0, vCatchUv.x));
        float fadeY = smoothstep(0.0, 0.06, vCatchUv.y) * (1.0 - smoothstep(0.88, 1.0, vCatchUv.y));
        float borderFade = fadeX * fadeY * vSunLit;
        float shOcc = clamp((1.0 - getShadowMask()) * uCatchStrength * borderFade, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(1.0), uCatchTint, shOcc), 1.0);`)},g.customProgramCacheKey=()=>`chamonix_mult_shadow_catcher_v9`,g.blending=5,g.blendEquation=100,g.blendSrc=208,g.blendDst=200,g.blendEquationAlpha=100,g.blendSrcAlpha=200,g.blendDstAlpha=201;let _=new K(f,g);_.receiveShadow=!0,_.frustumCulled=!1,_.renderOrder=1,n.add(_);let v=new vo;n.add(v);let y=tl([216,66,38],.12,4),b=tl([48,58,74],.16,4),x=tl([46,56,72],.28,4),S=nl([198,138,82],[134,82,44],2.4),C=nl([76,58,48],[42,32,27],2.8),w=rl([38,44,54],[82,92,106]),T=il(),E=$c(new Rs({map:x.map,roughness:.84,metalness:.04,bumpMap:x.bumpMap,bumpScale:.017,roughnessMap:x.roughMap}),.4,.22),D=$c(new Rs({color:2502202,roughness:.86,metalness:.05,bumpMap:x.bumpMap,bumpScale:.018}),.34,.18),O=$c(new Rs({color:3885148,roughness:.72,metalness:.06,bumpMap:x.bumpMap,bumpScale:.012}),.22,.2),k=$c(new Rs({map:y.map,roughness:.72,metalness:.04,bumpMap:y.bumpMap,bumpScale:.019,roughnessMap:y.roughMap}),.22,.28),A=$c(new Rs({map:b.map,roughness:.74,metalness:.06,bumpMap:b.bumpMap,bumpScale:.017,roughnessMap:b.roughMap}),.26,.24),j=$c(new Rs({color:11976910,roughness:.2,metalness:.9}),.05,.1),M=$c(new Rs({color:16017444,roughness:.36,metalness:.1}),.08,.2),N=$c(new Rs({map:b.map,color:13687012,roughness:.78,metalness:.05,bumpMap:x.bumpMap,bumpScale:.015}),.24,.22),P=$c(new Rs({color:2238774,roughness:.22,metalness:.3}),.14,.14),F=$c(new Rs({color:15633446,roughness:.05,metalness:.94}),0,.08),I=$c(new Rs({map:S.map,roughness:.64,metalness:.03,bumpMap:S.bumpMap,bumpScale:.025,roughnessMap:S.roughMap}),.3,.3),L=$c(new Rs({map:C.map,roughness:.7,metalness:.05,bumpMap:C.bumpMap,bumpScale:.02,roughnessMap:C.roughMap}),.28,.22),ee=$c(new Rs({map:b.map,color:13161184,roughness:.72,metalness:.05,bumpMap:b.bumpMap,bumpScale:.016,roughnessMap:b.roughMap}),.34,.26),te=$c(new Rs({color:15123345,roughness:.85,metalness:.02}),.12,.2),ne=$c(new Rs({map:w.map,bumpMap:w.bumpMap,bumpScale:.011,color:16777215,roughness:.8,metalness:.04}),.22,.24),re=$c(new Rs({color:1843240,roughness:.6,metalness:.08}),.16,.16),ie=$c(new Rs({color:14476526,roughness:.42,metalness:.25}),.05,.14),ae=e=>{let t=_l(.074,.078,E,{radSegs:24,lenSegs:18,scaleX:.96,scaleZ:1.06,bulgeMid:.009,foldAmp:.0052,foldFreq:5,phase:e*1.1,gatherBot:.65,gatherTop:.45}),n=new K(new Ms(.076,.088,.25,24),D);n.position.set(0,-.39,0),t.add(n);let r=new K(new Ms(.08,.09,.3,16,1,!0,e>0?Math.PI*.68:-Math.PI*.32,Math.PI*.64),D);r.position.set(-e*.004,-.34,0),t.add(r),v.add(t);let i=new vo,a=new K(new Ps(.079,22,16),E);a.scale.set(.98,1.06,1.08),i.add(a);let o=new K(new Ps(.078,20,12,Math.PI*1.5-.78,1.56,.95,1.22),O);o.scale.set(1.03,1.05,1.09),i.add(o);for(let e of[-.022,.024]){let t=new K(new Fs(.076,.0024,6,16,Math.PI*.55),D);t.rotation.set(Math.PI*.5,0,Math.PI*.22),t.position.set(0,e,-.012),i.add(t)}v.add(i);let s=_l(.079,.099,E,{radSegs:24,lenSegs:18,scaleX:.96,scaleZ:1.08,bulgeMid:.012,foldAmp:.0056,foldFreq:4.5,phase:e*2.3,gatherBot:.55,gatherTop:.3}),c=new K(new Ps(.056,14,12),O);c.scale.set(.32,1.85,.96),c.position.set(e*.071,-.01,-.018),s.add(c);let l=new ls([new U(e*.078,-.22,-.014),new U(e*.087,0,-.018),new U(e*.092,.22,-.014)]);s.add(new K(new Is(l,12,.0055,6,!1),D));let u=new ls([new U(e*.077,.095,-.064),new U(e*.089,.098,-.018),new U(e*.078,.095,.026)]);s.add(new K(new Is(u,10,.0095,8,!1),O));let d=new K((new js,new js(.0052,.024,4,8)),M);return d.position.set(e*.091,.19,-.018),s.add(d),v.add(s),{shinSeg:t,kneeBall:i,thighSeg:s}},oe=ae(-1),se=ae(1),ce=new vo;v.add(ce);let le=new K(new Ms(.198,.194,.25,32),E);le.scale.set(1.09,1,.72),ce.add(le);for(let e of[-1,1]){let t=new K(new Ps(.092,20,14),E);t.scale.set(.96,.9,.94),t.position.set(e*.096,-.05,-.004),ce.add(t)}let ue=new K(new Ms(.196,.194,.038,28),ne);ue.scale.set(1.07,1,.7),ue.position.set(0,.088,0),ce.add(ue);let de=new K(new Ps(.026,12,10),j);de.scale.set(1.15,.78,.45),de.position.set(0,.088,-.132),ce.add(de);let fe=new vo;fe.position.set(0,.08,0),ce.add(fe);let pe=new K(new Ms(.198,.224,.22,32),k);pe.scale.set(1.08,1,.71),pe.position.set(0,.008,.004),fe.add(pe);let R=new vo;fe.add(R);let me=new K(Ol(),k);R.add(me);let he=new K(new Ms(.146,.21,.082,32),A);he.scale.set(1.07,1,.63),he.position.set(0,.448,.002),R.add(he);let ge=new K(new Ps(.15,32,14,0,Math.PI*2,0,Math.PI*.5),A);ge.scale.set(1.06,.26,.62),ge.position.set(0,.486,.002),R.add(ge);let z=new K(new Ps(.08,24,14),D);z.scale.set(1,.72,.96),z.position.set(0,.52,.004),R.add(z);let _e=new ls([new U(0,0,-.13),new U(0,.14,-.12),new U(0,.34,-.146),new U(0,.46,-.128)]);R.add(new K(new Is(_e,16,.0075,8,!1),A));let ve=new K((new js,new js(.0055,.018,4,8)),M);ve.position.set(0,.415,-.142),ve.rotation.x=.24,R.add(ve);let ye=new ls([new U(-.126,.28,-.118),new U(-.062,.28,-.142),new U(0,.28,-.148),new U(.062,.28,-.142),new U(.126,.28,-.118)]);R.add(new K(new Is(ye,16,.0095,8,!1),ne));let be=new K(new Ps(.017,12,10),M);be.scale.set(1.25,.78,.62),be.position.set(0,.28,-.15),R.add(be);for(let e of[-1,1]){let t=new ls([new U(e*.068,.39,-.132),new U(e*.088,.34,-.144),new U(e*.1,.28,-.136)]);R.add(new K(new Is(t,10,.0052,6,!1),A));let n=new K(new Is(new ls([new U(e*.122,.06,-.106),new U(e*.124,.2,-.126),new U(e*.132,.36,-.134),new U(e*.126,.495,-.02),new U(e*.112,.455,.115)]),20,.017,8,!1),ne);n.scale.set(1,1,.96),R.add(n);let r=new K(new Ps(.078,20,14),k);r.scale.set(.9,.94,.96),r.position.set(e*.194,.418,0),R.add(r)}let xe=new K(new Ms(.014,.014,.088,12),M);xe.position.set(-.13,.33,-.146),xe.rotation.z=.12,R.add(xe);let Se=new K((new js,new js(.0085,.042,4,8)),M);Se.rotation.z=Math.PI*.5,Se.position.set(-.134,.285,-.15),R.add(Se);let Ce=new vo,we=new K(kl(),N);Ce.add(we);let V=new K(new Ps(.144,28,14),D);V.scale.set(1.04,.28,.52),V.position.set(0,.456,.155),Ce.add(V);let H=new K(new Ms(.207,.209,.044,32),ne);H.scale.set(1.08,1,.71),H.position.set(0,.085,.002),Ce.add(H);let Te=new ls([new U(-.105,.12,.214),new U(0,.255,.241),new U(.105,.39,.212)]);Ce.add(new K(new Is(Te,16,.0085,8,!1),ne));let Ee=new ls([new U(0,.13,.233),new U(0,.255,.242),new U(0,.38,.23)]);Ce.add(new K(new Is(Ee,14,.0068,8,!1),M)),fe.add(Ce);let De=new vo,Oe=new K(new Ms(.108,.14,.095,24),k);Oe.position.set(0,.525,.01),De.add(Oe);let ke=new K(new Fs(.088,.022,10,20,Math.PI*.85),k);ke.rotation.set(Math.PI*.44,0,Math.PI*.075),ke.position.set(0,.542,.068),De.add(ke);let Ae=new vo;Ae.position.set(0,.655,-.015);let je=new K(new Ps(.116,22,16),D);je.scale.set(.9,1.06,.98),je.position.set(0,-.022,-.012),Ae.add(je);let Me=new K(new Ps(.135,26,20,0,Math.PI*2,0,Math.PI*.62),P);Me.scale.set(.97,1.02,1.09),Me.position.set(0,.012,.005),Ae.add(Me);let Ne=new K(new Ps(.133,22,14,Math.PI*.14,Math.PI*.72,Math.PI*.48,Math.PI*.34),P);Ne.scale.set(.97,1.02,1.09),Ne.position.set(0,.012,.005),Ae.add(Ne);let Pe=new K(new Ms(.13,.146,.02,20,1,!0,Math.PI*.72,Math.PI*.56),P);Pe.position.set(0,.036,-.024),Pe.rotation.x=.28,Ae.add(Pe);let Fe=new K(new Ps(.139,26,14,Math.PI*1.21,Math.PI*.58,Math.PI*.39,Math.PI*.27),F);Fe.position.set(0,-.006,-.016),Ae.add(Fe);let Ie=new K(new Ps(.137,26,14,Math.PI*1.19,Math.PI*.62,Math.PI*.37,Math.PI*.31),re);Ie.position.set(0,-.006,-.012),Ae.add(Ie);let Le=new K(new Ms(.133,.133,.044,24,1,!0),ne);Le.position.set(0,-.004,.006),Ae.add(Le);let Re=new K((new js,new js(.011,.034,4,8)),M);Re.position.set(0,-.004,.14),Ae.add(Re),De.add(Ae),fe.add(De);let ze=new _n({colorWrite:!1,depthWrite:!1}),Be=new vo,Ve=new K(new Ps(.14,12,10),ze);Ve.scale.set(.96,1.02,1.08),Ve.position.set(0,.68,-.02),Ve.castShadow=!0,Ve.receiveShadow=!1,Ve.frustumCulled=!1;let He=new K(new Ms(.11,.145,.16,10),ze);He.position.set(0,.56,.01),He.castShadow=!0,He.receiveShadow=!1,He.frustumCulled=!1,Be.add(Ve,He),fe.add(Be);let Ue=new vo,We=new K(new Ms(.21,.19,.44,12),ze);We.scale.set(1.08,1,.64),We.position.set(0,.28,0),We.castShadow=!0,We.frustumCulled=!1;let Ge=new K(new Ms(.15,.16,.43,12),ze);Ge.scale.set(1.06,1,.6),Ge.position.set(0,.26,.165),Ge.castShadow=!0,Ge.frustumCulled=!1,Ue.add(We,Ge),Ue.visible=!1,fe.add(Ue);let Ke={gloveTanMat:I,glovePalmMat:L,gloveShellMat:ee,stitchMat:te,webbingMat:ne,orangePullMat:M,buckleMat:j},qe={carbonTex:T,webTex:w},Je=e=>{let t=new K(new Ps(.076,20,14),k);t.scale.set(.94,1,.96),v.add(t);let n=_l(.064,.074,k,{radSegs:24,lenSegs:16,scaleX:.96,scaleZ:1.04,bulgeMid:.008,foldAmp:.005,foldFreq:4.5,phase:e*.9,gatherBot:.55,gatherTop:.35});if(e<0){let e=new K(new Ms(.022,.022,.006,16),A);e.rotation.z=Math.PI*.5,e.position.set(-.073,.12,0),n.add(e);let t=new K(new Ns(.013,.018,3),ie);t.rotation.z=Math.PI*.5,t.position.set(-.076,.12,0),n.add(t)}v.add(n);let r=new vo,i=new K(new Ps(.066,20,14),k);i.scale.set(.95,1.05,1.02),r.add(i);let a=new K(new Ps(.0668,16,10,Math.PI*.5-.65,1.3,.95,1.15),A);a.scale.set(1.01,1.04,1.04),r.add(a),v.add(r);let o=_l(.041,.063,k,{radSegs:24,lenSegs:20,scaleX:.92,scaleZ:1.08,bulgeMid:.006,foldAmp:.0038,foldFreq:6,phase:e*1.7+.5,gatherBot:0,gatherTop:.5});v.add(o);let s=new vo,c=_l(.05,.056,A,{radSegs:24,lenSegs:8,scaleX:.93,scaleZ:1.09,foldAmp:.0012,foldFreq:8,phase:e*.6,gatherBot:0,gatherTop:0});c.scale.set(1,.058,1),c.position.set(0,.019,0),s.add(c);let l=new K(new Fs(.05,.0038,8,24),re);l.rotation.x=Math.PI*.5,l.scale.set(.93,1.09,1),l.position.set(0,-.01,0),s.add(l);let u=[];for(let t=0;t<=14;t++){let n=t/14*Math.PI*1.15-Math.PI*.35,r=e>0?n:Math.PI-n;u.push(new U(Math.cos(r)*.054*.93,.014,Math.sin(r)*.054*1.09))}let d=new K(new Is(new ls(u),16,.0068,8,!1),re);d.scale.set(1,.65,1),s.add(d);let f=new K((new js,new js(.0032,.014,4,8)),M);if(f.position.set(e*.042,.014,-.032),f.rotation.set(0,e*.4,Math.PI*.5),s.add(f),e<0){let e=new ls([new U(-.048,.085,-.022),new U(-.053,.13,-.024),new U(-.057,.175,-.022)]);s.add(new K(new Is(e,10,.003,6,!1),re));let t=new K((new js,new js(.0028,.012,4,6)),M);t.position.set(-.058,.165,-.025),t.rotation.z=.25,s.add(t)}v.add(s);let p=new vo;p.rotation.order=`YXZ`;let m=Dl(e,Ke);p.add(m);let h=ml(e,qe);h.position.set(-e*.012,0,-.024),p.add(h);let g=new Zt;return g.position.set(e*.004,-.001,.098),p.add(g),v.add(p),{shoulderBall:t,upperSeg:n,elbowBall:r,lowerSeg:o,cuffNode:s,handNode:p,pole:h,wristAnchor:g}},Ye=Je(-1),Ze=Je(1),Qe=e=>{e.traverse(e=>{e.isMesh&&e!==a.userData.dustMesh&&e!==o.userData.dustMesh&&e!==a.userData.bowWaveMesh&&e!==o.userData.bowWaveMesh&&e.material!==ze&&(e.castShadow=!0,e.receiveShadow=!0)})};Qe(r),Qe(v);let $e=0,et=0,tt=0,nt=0,rt=0,it=0,at=0,ot=0,st=NaN,ct=NaN,lt=new Xe,ut=new Xe,dt=!1,ft={minClearLCm:0,minClearRCm:0,powSinkL:0,powSinkR:0,concaveFlexL:0,concaveFlexR:0,dyL:0,dyR:0,dpLDeg:0,dpRDeg:0,surface:`powder`},pt=new U,mt=new U,ht=new U,gt=new U,_t=new W(1,1,1),vt=new W(.32,.45,.68),yt=new W(.14,.48,.9),bt=new W,xt=new W,St=new W,Ct=[.06,.18,.44,.64,.82,.96],wt=[.06,.18,.32,.44,.64,.82,.96],Tt=new Float64Array(Ct.length),Dt=(e,t)=>{if(e>.56){let n=(e-.56)/.44;return n*n*t}if(e<.24){let n=(.24-e)/.24;return n*n*t*.35}return 0},Ot=new U,kt=new U,At=new U,jt=new U,Mt=new U,Nt=new Et,Pt=new U(.4,.5,.5),Ft=new Et,It=new U,Lt=new U,Rt=new U,zt=new U,Bt=new U,Vt=new U,Ht=new U,Ut=new U,Wt=new U,Gt=new U,Kt=new U,qt=new U,Jt=new U,Yt=new U,Xt=new U;return{group:n,lastDiag:ft,update(e,n,c,p,m=Pt,g=!1,y=0,b=1,x=!1,S=!1,C=null){r.position.set(e.x,e.y,e.z),r.quaternion.copy(e.quat);let w=Number.isNaN(st)||Math.hypot(e.x-st,e.z-ct)>3.5||n>=.45;st=e.x,ct=e.z,e.grounded&&!e.crashed&&(it+=e.speed*n);let T=e.surface?e.surface.id:`powder`,E=T===`powder`,D=T===`corn`;$e=e.grounded&&E&&e.speed>5?Math.min(.18,$e+n*(.06+Math.abs(e.slipAngle)*.16)):Math.max(0,$e-n*(e.grounded?.08:.25)),a.userData.dustMat.opacity=$e,o.userData.dustMat.opacity=$e;let O=e=>e-Math.floor(e),k=(e,t)=>{let n=O(e*123.34),r=O(t*456.21),i=n*(n+45.32)+r*(r+45.32);return n+=i,r+=i,O(n*r)},A=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=k(n,r),l=k(n+1,r),u=k(n,r+1),d=k(n+1,r+1);return(c*(1-o)+l*o)*(1-s)+(u*(1-o)+d*o)*s},j=(e,t,n)=>{let r=B.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)},M=(e.x-p*22)*52e-5,N=(e.z-p*8.5)*52e-5,P=A(M,N)*.62+A(M*2.15+7.3,N*2.15-4.1)*.38,F=C?j(.5,.78,P)*(C.cloudShadowStrength||0)*(g?.2:1):0,I=(g?.3:b)*(1-F);if(C){let t=e.normal||bl,n=t.x*m.x+t.y*m.y+t.z*m.z,r=Math.max(0,n),i=Math.max(0,(n+.06)/1.06)*.14+r*.86,a=B.clamp(.42+.58*t.y,.16,1);St.copy(C.groundBounceColor).multiplyScalar(.64),bt.copy(St).lerp(C.shadowSkyColor,a).multiplyScalar(C.shadowFillStrength*.84),xt.copy(C.sunColor).multiplyScalar(C.sunIntensity*i*I);let o=.77,s=.825,c=.9;_t.setRGB((bt.r*1+xt.r*1.02)*o,(bt.g*1+xt.g*1.02)*s,(bt.b*1+xt.b*1.02)*c),vt.setRGB((bt.r*.9+xt.r*.52)*o,(bt.g*.9+xt.g*.52)*s,(bt.b*.9+xt.b*.52)*c);let l=(.1+.32*I)*(x?.45:.72);yt.copy(C.sssColor).multiplyScalar(l)}let L=e.edgeAngle,ee=e.insideUnweight||0,te=e.scissorSpread||0,ne=-L*(L>0?.96:.86),re=-L*(L<0?.96:.86),ie=+!e.grounded;tt=w?ie:tt+(ie-tt)*(1-Math.exp(-n*(e.grounded?14:18)));let ae=-e.crouch*.14,le=tt*(.12+et*.4);et+=((e.grabbing&&!e.grounded?1:0)-et)*Math.min(1,n*14),i.position.set(0,tt*(ae+le),-tt*et*.22),i.rotation.set(tt*(et*.42+e.foreAft*.18),tt*(et*.46+e.shiftyAngle),0);let ue=Math.sin(e.yaw),de=-Math.cos(e.yaw),pe=Math.cos(e.yaw),me=Math.sin(e.yaw),he=e.grounded?Math.sin(p*75)*.004*e.surface.chatter*Math.min(1,e.speed/18):0,_e=e.grounded?Math.sin(p*69+1.9)*.004*e.surface.chatter*Math.min(1,e.speed/18):0,ve=e.turnLead*.09+te*.11,ye=-e.turnLead*.09-te*.11;pt.set(1,0,0).applyQuaternion(e.quat),mt.set(0,1,0).applyQuaternion(e.quat),ht.set(0,0,-1).applyQuaternion(e.quat);let be=Math.max(.32,mt.y),xe=E?.02:.028,Se=0,we=0,H=0,Te=0,Ee=0,Oe=0,ke=(n,r,i)=>{let a=Math.cos(i),o=Math.abs(Math.sin(i)),s=i<-.015?1:i>.015?-1:0;for(let i=0;i<Ct.length;i++){let o=Ct[i],c=-((ol-o)*al+r),l=e.x+pt.x*n+ht.x*c,u=e.y+pt.y*n+ht.y*c,d=e.z+pt.z*n+ht.z*c,f=t.sampleHeight(l,d)-u,p=ll(o);if(s!==0){let e=s*p*a,n=t.sampleHeight(l+pt.x*e,d+pt.z*e)-(u+pt.y*e);n>f&&(f=n)}else{let e=t.sampleHeight(l-pt.x*p,d-pt.z*p)-(u-pt.y*p),n=t.sampleHeight(l+pt.x*p,d+pt.z*p)-(u+pt.y*p);e>f&&(f=e),n>f&&(f=n)}Tt[i]=f*be}let c=(Ct[4]-Ct[1])*al,l=B.clamp(Math.atan2(Tt[4]-Tt[1],c),-.44,.44),u=Math.max(0,.5*(Tt[4]+Tt[1])-Tt[2]);return{dp:l,concaveFlex:Math.min(.085,u*1.05),errCopy:Float64Array.from(Tt),cosR:a,absSinR:o}},je=null,Me=null;e.grounded&&t&&(je=ke(-.192,ve,ne),Me=ke(sl,ye,re),Se=je.dp,we=Me.dp,Ee=je.concaveFlex,Oe=Me.concaveFlex);let Ne=e.grounded?e.landImpact*.095+Math.abs(L)*.036+Math.min(.03,e.speed*.0011):et*.026,Pe=e.grounded?1+B.clamp(ee*.38,-.3,.42):1,Fe=e.grounded?1-B.clamp(ee*.38,-.42,.3):1,Ie=Ne*Pe+Ee,Le=Ne*Fe+Oe;if(w)nt=Ie,rt=Le;else{let e=Math.min(1,n*16);nt+=(Ie-nt)*e,rt+=(Le-rt)*e}let Re=e.grounded?Math.sin(p*72)*.01*e.surface.chatter*Math.min(1,e.speed/16)*(.85+.3*Pe):0,ze=e.grounded?Math.sin(p*67+2.1)*.01*e.surface.chatter*Math.min(1,e.speed/16)*(.85+.3*Fe):0;pl(a,nt,Re),pl(o,rt,ze);let Ve=(e,t)=>{let{dp:n,errCopy:r,cosR:i,absSinR:a}=e,o=Math.sin(n),s=Math.cos(n),c=-1e9;for(let e=0;e<Ct.length;e++){let n=Ct[e],l=(ol-n)*al,u=ll(n),d=.012+.007*Math.sin(n*Math.PI),f=ul(n)+Dt(n,t)+d*.5,p=(-u*a+f*i)*s-l*o,m=r[e]+xe-p;m>c&&(c=m)}return B.clamp(c,-.38,.48)};e.grounded&&t&&je&&Me&&(H=Ve(je,nt),Te=Ve(Me,rt));let He=e.grounded&&ee<0?Math.abs(ee)*.036:0,We=e.grounded&&ee>0?Math.abs(ee)*.036:0,Ge=e.grounded&&ee<0?Math.abs(ee)*.045:0,Ke=e.grounded&&ee>0?Math.abs(ee)*.045:0;a.rotation.set(Se+Ge,0,ne),o.rotation.set(we+Ke,0,re),a.position.set(-.192,H+He+he,ve),o.position.set(sl,Te+We+_e,ye),r.updateMatrixWorld(!0);let qe=0,Je=0;if(e.grounded&&t){let e=xe/be,n=(n,r)=>{let i=1e9;for(let a=0;a<2;a++){let a=0;i=1e9;let o=n.matrixWorld;for(let n=0;n<wt.length;n++){let s=wt[n],c=(ol-s)*al,l=ll(s),u=.012+.007*Math.sin(s*Math.PI),d=ul(s)+Dt(s,r)+u*.5;for(let n=-1;n<=1;n++){gt.set(n*l,d,c).applyMatrix4(o);let r=t.sampleHeight(gt.x,gt.z),s=gt.y-r;s<i&&(i=s);let u=e-s;u>a&&(a=u)}}if(a>.001)n.position.y+=Math.min(.45,a*be),n.updateMatrixWorld(!0);else break}let a=1e9,o=n.matrixWorld;for(let e=0;e<wt.length;e++){let n=wt[e],i=(ol-n)*al,s=ll(n),c=.012+.007*Math.sin(n*Math.PI),l=ul(n)+Dt(n,r)+c*.5;for(let e=-1;e<=1;e++){gt.set(e*s,l,i).applyMatrix4(o);let n=gt.y-t.sampleHeight(gt.x,gt.z);n<a&&(a=n)}}return a};qe=n(a,nt),Je=n(o,rt)}let Xe=0,U=0;if(e.grounded&&!e.crashed){let t=e.foreAft||0,n=Math.abs(L),r=Math.abs(Math.sin(e.slipAngle||0));if(E){let i=B.clamp((e.speed-5)/16,0,1)*.25,a=Math.max(0,-t)*.24,o=Math.max(0,t)*.18,s=(e.landImpact||0)*.3,c=.62-i-a+o+s+n*.14+r*.16;Xe=B.clamp(c+ee*.14+B.clamp(Ee*3.5,0,.2),.22,.94),U=B.clamp(c-ee*.14+B.clamp(Oe*3.5,0,.2),.22,.94)}else if(D){let t=B.clamp((n*.26+r*.24)*Math.min(1,e.speed/8),0,.28);Xe=t,U=t}}if(w)at=Xe,ot=U;else{let t=1-Math.exp(-n*(e.grounded?8.5:5.5));at+=(Xe-at)*t,ot+=(U-ot)*t,at<.002&&Xe===0&&(at=0),ot<.002&&U===0&&(ot=0)}let Qe=.5*(at+ot);if(Qc.uFgFrost.value=B.clamp($e*2.1+Qe*.42,0,.72),C){let e=g?.3:.24+.24*b;Qc.uFgBounceAmt.value=x?e*(.48+.38*b):e,Qc.uFgBounceCol.value.copy(C.groundBounceColor).lerp(C.sunColor,g?.12:.42),Qc.uFgRimCol.value.copy(C.shadowSkyColor).lerp(C.sunColor,g?.22:.48)}let Et=(t,n,r)=>{let i=t.userData.powderUniforms;i&&(i.uPowSink.value=n,i.uEdgeRoll.value=r,i.uFlowDist.value=it,i.uSnowLitCol.value.copy(_t),i.uSnowShadCol.value.copy(vt),i.uSnowSSSCol.value.copy(yt),i.uPowSunVis.value=b,i.uPowStorm.value=+!!g,t.userData.baseBlade.material.depthWrite=n<.02,t.userData.baseBlade.castShadow=!(e.grounded&&n>.25))};Et(a,at,-ne/.96),Et(o,ot,-re/.96);let Zt=e.grounded&&!e.crashed&&e.speed>3.5&&e.bowWave||0,Qt=(e,t,n,r)=>{let i=e.userData.bowWaveMesh,a=e.userData.bowUniforms;if(!i||!a)return;let o=B.clamp(Zt*t,0,1.15);i.visible=o>.035,i.visible&&(a.uTime.value=p,a.uFlowDist.value=it,a.uIntensity.value=o,a.uNestAmt.value=0,a.uEdgeBias.value=L,a.uSkiRoll.value=r,a.uSunDir.value.copy(m),a.uStorm.value=+!!g,a.uSunVis.value=I,a.uSnowLitCol.value.copy(_t),a.uSnowShadCol.value.copy(vt),a.uSnowSSSCol.value.copy(yt),C&&(a.uSunColor.value.copy(C.sunColor),a.uSunIntensity.value=C.sunIntensity,a.uShadowSky.value.copy(C.shadowSkyColor),a.uShadowFill.value=C.shadowFillStrength))};Qt(a,L>.08?1.08:L<-.08?.44:.92,at,ne),Qt(o,L<-.08?1.08:L>.08?.44:.92,ot,re),ft.minClearLCm=+(qe*be*100).toFixed(2),ft.minClearRCm=+(Je*be*100).toFixed(2),ft.minVertLCm=+(qe*100).toFixed(2),ft.minVertRCm=+(Je*100).toFixed(2),ft.powSinkL=+at.toFixed(3),ft.powSinkR=+ot.toFixed(3),ft.concaveFlexL=+(Ee*100).toFixed(2),ft.concaveFlexR=+(Oe*100).toFixed(2),ft.dyL=+(a.position.y*100).toFixed(2),ft.dyR=+(o.position.y*100).toFixed(2),ft.dpLDeg=+B.radToDeg(Se).toFixed(1),ft.dpRDeg=+B.radToDeg(we).toFixed(1),ft.surface=T;let $t=Math.max(0,e.y-e.terrainY),en=!e.crashed&&t&&$t<.95;if(u.mesh.visible=en,d.mesh.visible=en,en){let n=Math.max(.28,m.y),r=-m.x/n,i=-m.z/n,a=Math.hypot(r,i),o=2.4,s=a>o?r/a*o:r,c=a>o?i/a*o:i,l=(n,r,i,a,o,l)=>{let u=n.geo.attributes.position,d=n.geo.attributes.aLift,f=e.grounded,p=f?pt.x:pe,m=f?pt.z:me,h=f?ht.x:ue,_=f?ht.z:de,v=Math.hypot(p,m)||1,y=p/v,S=m/v;for(let l=0;l<=n.segs;l++){let f=l/n.segs,v=(f-ol)*al-i,b=ul(f),x=a*(f>.56?((f-.56)/.44)**2:0),C=Math.max(.008,$t+o+b+x),w=g?0:s*C*.85,T=g?0:c*C*.85,E=e.x+p*r+h*v+w,D=e.z+m*r+_*v+T,O=ll(f)+.036+C*.34,k=E-y*O,A=D-S*O,j=E+y*O,M=D+S*O,N=t.sampleHeight(k,A)+.012,P=t.sampleHeight(j,M)+.012,F=l*2;u.setXYZ(F,k,N,A),u.setXYZ(F+1,j,P,M),d.setX(F,C),d.setX(F+1,C)}u.needsUpdate=!0,d.needsUpdate=!0;let C=Math.max(0,1-$t/.95),w=!e.crashed&&t&&!g&&b>.08&&$t<2.8;n.mat.uniforms.uEmergeT.value=l>.02&&e.grounded?B.lerp(.28,.8,B.clamp(l,0,1)):-1;let T=1-B.clamp(l*.34,0,.34);n.mat.uniforms.uOpacity.value=(g?.56:w?.68:.88)*C*T,g?n.mat.uniforms.uTint.value.setRGB(.5,.55,.62):x?n.mat.uniforms.uTint.value.setRGB(.2,.25,.48):n.mat.uniforms.uTint.value.setRGB(.22,.32,.52)};l(u,-.192,ve,nt,He,at),l(d,sl,ye,rt,We,ot)}let tn=!e.crashed||c;if(v.visible=tn,tn){if(v.position.set(e.x,e.y,e.z),e.grounded?lt.setFromAxisAngle(bl,-e.yaw):lt.copy(e.bodyQuat||e.quat),!dt||w)ut.copy(lt),dt=!0;else{let t=e.grounded?tt>.02?14:28:26;ut.slerp(lt,1-Math.exp(-n*t))}v.quaternion.copy(ut),v.updateMatrixWorld(!0),Ft.copy(v.matrixWorld).invert(),De.visible=c,Be.visible=!c,R.visible=!S,Ce.visible=!S,Ue.visible=S,z.visible=c,ge.visible=c,V.visible=c||!S&&Math.abs(y)<.85,Ye.shoulderBall.visible=!S,Ze.shoulderBall.visible=!S,a.userData.ankleAnchor.getWorldPosition(It).applyMatrix4(Ft),o.userData.ankleAnchor.getWorldPosition(Lt).applyMatrix4(Ft),It.y-=.045,Lt.y-=.045;let t=e.crouch,r=e.landImpact||0,i=Math.abs(L),s=tt*(.1+et*.24),l=(It.y+Lt.y)*.5,u=(c?.11:.04)+t*.1+r*.085,d=.36-t*.1-r*.075-i*.04+s*.28,f=L*.15;Rt.set(It.x+f*.85,It.y+d+te*.025,It.z-u),zt.set(Lt.x+f*.85,Lt.y+d-te*.025,Lt.z-u);let m=L*.22,h=l+.65-t*.2-r*.17-i*.07+s*.26,g=.13+t*.06+r*.05;ce.position.set(m,h,g),ce.rotation.set(-.05-t*.12-r*.1,0,-L*.42),Bt.set(m-.13,h-.03,g-.01),Vt.set(m+.13,h-.03,g-.01),Tl(oe.shinSeg,It,Rt,1),Tl(se.shinSeg,Lt,zt,1),oe.kneeBall.position.copy(Rt),se.kneeBall.position.copy(zt),Tl(oe.thighSeg,Rt,Bt,1),Tl(se.thighSeg,zt,Vt,1);let _=e.grounded?Math.max(e.skatePush||0,(e.poleStrokePulse||0)*.65):0,b=e.skatePhase||0,x=Math.cos(b),C=Math.max(0,Math.sin(b)),T=e.grounded?Math.sin(Math.min(1,e.polePlantL||0)*Math.PI):0,E=e.grounded?Math.sin(Math.min(1,e.polePlantR||0)*Math.PI):0,D=c||S?0:Math.sin(y)*.36,O=-.11-t*.16-r*.14-(e.foreAft||0)*.08-_*C*.2-Math.max(T,E)*.06,k=(T-E)*.15;fe.rotation.set(O,-L*.26-D+k,L*.3),Ae.rotation.set(.18,L*.2,0),v.updateMatrixWorld(!0),Ht.set(-.194,.418,0).applyMatrix4(fe.matrixWorld).applyMatrix4(Ft),Ut.set(.194,.418,0).applyMatrix4(fe.matrixWorld).applyMatrix4(Ft);let A=Math.sin(p*2.4)*.008,j=Math.sin(p*3.1)*.02*Math.min(1,e.speed/12),M=t*.06,N=r*.085,P=r*.055,F=r*.06,I=Math.cos(D),ee=Math.sin(D),ne=c?.4:S?.54:.4,re=c?.06:S?.055:-.05,ie=c?.34:.36,ae=_*x*.24,le=_*(x*.15-C*.08),ue=_*x*.12,de=x*.08*_,pe=-ie-N+M-L*.05-T*.02,me=-ne-F-t*.06-T*.15-ae;Kt.set(m+pe*I-me*ee,h+re-P-t*.05+A+j+T*.08+le,g+pe*ee+me*I);let he=-ie-.04-N*.65-T*.02,_e=0-T*.09-ue;Wt.set(m+he*I-_e*ee,h+.11-P*.5+T*.06+de,g+he*ee+_e*I);let ve=ie+N-M-L*.05+E*.02,ye=-ne-F-t*.06-E*.15-ae,be=m+ve*I-ye*ee,xe=h+re-P-t*.05+A-j+E*.08+le,Se=g+ve*ee+ye*I;if(et>.02&&tt>.05){let e=et*tt;Xt.set(-.04,.04,-.36).applyMatrix4(o.matrixWorld).applyMatrix4(Ft),qt.set(B.lerp(be,Xt.x,e),B.lerp(xe,Xt.y+.03,e),B.lerp(Se,Xt.z,e)),Gt.set(B.lerp(m+ie+.04,(Ut.x+qt.x)*.5+.12,e),B.lerp(h+.11,(Ut.y+qt.y)*.5-.05,e),B.lerp(g+0,(Ut.z+qt.z)*.5+.06,e))}else{qt.set(be,xe,Se);let e=ie+.04+N*.65+E*.02,t=0-E*.09-ue;Gt.set(m+e*I-t*ee,h+.11-P*.5+E*.06+de,g+e*ee+t*I)}!c&&tt>.02&&(Kt.x-=.06*tt,Kt.y-=.05*tt,Kt.z+=.06*tt);let we=_*(x*.72-.08),H=-.42-t*.18+r*.16+T*.64+we,Te=-.42-t*.18+r*.16+et*tt*.38+E*.64+we;Ye.handNode.position.copy(Kt),Ye.handNode.rotation.set(H,-.22-D+T*.08,-.44+T*.08-N*.6),Ye.pole.rotation.set(0,0,0),Ye.handNode.updateMatrix(),Jt.copy(Ye.wristAnchor.position).applyMatrix4(Ye.handNode.matrix),Ze.handNode.position.copy(qt),Ze.handNode.rotation.set(Te,.22-D-E*.08,.44-et*tt*.3-E*.08+N*.6),Ze.pole.rotation.set(0,0,0),Ze.handNode.updateMatrix(),Yt.copy(Ze.wristAnchor.position).applyMatrix4(Ze.handNode.matrix),Ye.shoulderBall.position.copy(Ht),Ye.shoulderBall.scale.setScalar(1),Tl(Ye.upperSeg,Wt,Ht,1),Ye.elbowBall.position.copy(Wt),Ye.elbowBall.scale.setScalar(1),Tl(Ye.lowerSeg,Jt,Wt,1),Tl(Ye.cuffNode,Jt,Wt,1),Ye.cuffNode.position.copy(Jt),Ye.cuffNode.scale.set(1,1,1),Ze.shoulderBall.position.copy(Ut),Ze.shoulderBall.scale.setScalar(1),Tl(Ze.upperSeg,Gt,Ut,1),Ze.elbowBall.position.copy(Gt),Ze.elbowBall.scale.setScalar(1),Tl(Ze.lowerSeg,Yt,Gt,1),Tl(Ze.cuffNode,Yt,Gt,1),Ze.cuffNode.position.copy(Yt),Ze.cuffNode.scale.set(1,1,1)}let nn=!e.crashed&&t&&!g&&b>.08&&$t<2.8;if(_.visible=nn,nn){let n=f.attributes.position,r=Math.hypot(m.x,m.z),i=r>.05?-m.x/r:0,a=r>.05?-m.z/r:1,o=a,s=-i,c=m.y/Math.max(.05,r),l=28;for(let n=1;n<=32;n++){let r=n*1;if(e.y+1.98-r*c<=t.sampleHeight(e.x+i*r,e.z+a*r)){l=r;break}}let u=2.6+B.clamp(l*1.32+5,9,38),d=0;for(let r=0;r<=34;r++){let c=r/34,l=-2.6+(.52*c+.48*c*c)*u,f=e.x+i*l,p=e.z+a*l,m=.032+Math.max(0,l)*.004;for(let e=0;e<=14;e++){let r=(e/14*2-1)*3.8,i=f+o*r,a=p+s*r,c=t.sampleHeight(i,a)+m;n.setXYZ(d++,i,c,a)}}n.needsUpdate=!0,f.computeVertexNormals();let p=Math.max(0,1-$t/2.8);h.uSunDir.value.copy(m).normalize(),h.uCatchStrength.value=.9*b*p,x?h.uCatchTint.value.set(.16,.23,.48):h.uCatchTint.value.set(.18,.29,.5)}if(l.visible=!e.crashed&&$t<38&&(!e.grounded&&$t>.45||c&&(g||b<=.15)),l.visible){Ot.copy(e.normal).normalize();let t=Math.max(.24,m.y),n=$t/t,r=e.x-m.x*Math.min(18,n*.65),i=e.z-m.z*Math.min(18,n*.65),a=e.terrainY+.1+Math.min(.35,$t*.015);l.position.set(r,a,i),kt.set(-m.x,0,-m.z),kt.lengthSq()<.001&&kt.set(0,0,1),kt.normalize(),At.copy(kt).addScaledVector(Ot,-kt.dot(Ot)).normalize(),jt.crossVectors(At,Ot).normalize(),Mt.crossVectors(jt,At).normalize(),Nt.makeBasis(jt,Mt,At),l.quaternion.setFromRotationMatrix(Nt);let o=1+$t*.14,u=g?1:Math.min(2.6,1+.65/t);l.scale.set(o*1.05,1,o*u);let d=Math.max(.16,1-$t/32),f=!e.grounded||c?.85:.48;s.opacity=d*f*(g?.36:.72)}}}}var jl=9.81;function Ml(e){let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var Nl=class{constructor(e,t=[],n=[]){this.terrainData=e,this.colliders=t,this.kickers=n,this.keys=new Set,this.mouseSteer=0,this.gamepadSteer=0,this.gamepadFore=0,this.gamepadBrake=0,this.gamepadCork=0,this.gamepadJump=!1,this.gamepadGrab=!1,this.touchSteer=0,this.touchFore=0,this.smoothCarve=!1,this._smoothKeySteer=0,this.lookYawOff=0,this.lookPitchOff=0,this.headSteerEnabled=!1,this.freeLookHeld=!1,this.grabHeld=!1,this.touchPoleHeld=!1,this.jumpHeld=!1,this.prevJumpHeld=!1,this.state={x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:0,yaw:0,edgeAngle:0,crouch:0,popCharge:0,foreAft:0,slipAngle:0,turnLead:0,shiftyAngle:0,isSwitch:!1,grounded:!0,crashed:!1,crashTimer:0,crashReason:``,grabbing:!1,airTime:0,peakAirHeight:0,launchY:0,airPitch:0,airYaw:0,airRoll:0,angPitch:0,angYaw:0,angRoll:0,grabDuration:0,surface:Cc.POWDER,slopeDeg:0,terrainY:0,normal:new U(0,1,0),quat:new Xe,bodyQuat:new Xe,prevLeftSki:null,prevRightSki:null,rollContact:0,pitchContact:0,startElev:0,verticalDropped:0,maxSpeedKmh:0,lastTrickText:``,lastTrickTime:-99,lastLandingQuality:``,faceShotIntensity:0,camShake:0,landImpact:0,sluffTrigger:0,sprayRate:0,breathing:0,polePlantL:0,polePlantR:0,skatePhase:0,skatePush:0,insideUnweight:0,scissorSpread:0,bowWave:0,edgeDeg:0,fallAngleDeg:0,uphillEdge:0,sideslip:0,washOut:0,carveLoadG:1,stanceMode:`FLAT`,poleStrokePulse:0,stepBounce:0},this.avalanchesEnabled=!0,this.avalanche={active:!1,strength:0,originX:0,originZ:0,dirX:0,dirZ:1,frontDist:0,width:28,speed:20,age:0,maxDist:920,proximity:0,engulfed:!1,cooldown:0},this.replayFrames=[],this._recAccum=0,this._kickerCooldown=0,this._sprayAccum=0,this._sluffAccum=0,this._prevEdgeSign=0,this._poleCooldown=0,this._bootCreakCD=0,this._prevCrouch=0,this._prevSkateSin=0,this._smoothKeySteer=0,this._airPitchHoldMask=0,this._whooshCD=new Map,this._poleDriveTimer=0,this._poleDriveDur=.28,this._poleDriveImpulse=0,this._poleDriveSide=0,this._poleStrokeCD=0,this._lastPoleHand=0,this._lastPoleTime=-99,this._prevPoleF=!1,this._prevPoleQ=!1,this._prevPoleE=!1,this._prevWPoling=!1,this._poleBobY=0,this._stepPhase=0,this._reboundUnweight=0,this._carveOmega=0,this._tmpGrav=new U,this._tmpGravTan=new U,this._tmpFwd=new U,this._tmpRight=new U,this._tmpVel=new U,this._tmpPushDir=new U,this._tmpEuler=new It(0,0,0,`YXZ`),this._camFwdTmp=new U,this._camUpTmp=new U,this._camRgtTmp=new U,this.camMode=`gopro`,this._smoothNormal=new U(0,1,0),this._smoothCamRoll=0,this._smoothSlopePitch=0,this._switchYawBlend=0,this._landDisp=0,this._landVel=0,this._landPitch=0,this._landPitchVel=0,this._landRoll=0,this._landRollVel=0,this._scissorTarget=0,this._switchSpinRem=0,this._switchSpinDir=1,this._switchHopT=0,this._landingQuatBlend=0,this._landingStartQuat=new Xe,this._tmpQuatTarget=new Xe,this._airBodyQuat=new Xe,this._upAxis=new U(0,1,0),this._landCamDelta=new U,this._prevCamRel=new U,this._prevCamWasAir=!1,this._hasPrevCamRel=!1,this.events=[]}spawn(e){let t=this.terrainData.sampleTerrain(e.x,e.z),n=this.state;if(n.x=e.x,n.z=e.z,n.y=t.y,n.terrainY=t.y,n.yaw=e.yaw,n.vx=0,n.vy=0,n.vz=0,n.speed=0,n.edgeAngle=0,n.crouch=0,n.popCharge=0,n.foreAft=0,n.slipAngle=0,n.turnLead=0,n.shiftyAngle=0,n.isSwitch=!1,n.grounded=!0,n.crashed=!1,n.crashTimer=0,n.crashReason=``,n.grabbing=!1,n.airTime=0,n.peakAirHeight=0,n.airPitch=0,n.airYaw=0,n.airRoll=0,n.angPitch=0,n.angYaw=0,n.angRoll=0,n.grabDuration=0,n.surface=t.surface,n.slopeDeg=t.slopeDeg,n.normal.set(t.nx,t.ny,t.nz),this._smoothNormal.set(t.nx,t.ny,t.nz),n.startElev=t.y,n.verticalDropped=0,n.maxSpeedKmh=0,n.prevLeftSki=null,n.prevRightSki=null,n.faceShotIntensity=0,n.camShake=0,n.landImpact=0,n.sluffTrigger=0,n.sprayRate=0,n.breathing=0,n.polePlantL=0,n.polePlantR=0,n.skatePhase=0,n.skatePush=0,n.insideUnweight=0,n.scissorSpread=0,n.bowWave=0,n.edgeDeg=0,Math.hypot(t.gx,t.gz)>.025){let e=Math.atan2(-t.gx,t.gz);n.fallAngleDeg=B.radToDeg(Ml(e-n.yaw))}else n.fallAngleDeg=0;n.uphillEdge=0,n.sideslip=0,n.washOut=0,n.carveLoadG=1,n.stanceMode=t.slopeDeg<5?`FLAT`:`GLIDE`,n.poleStrokePulse=0,n.stepBounce=0,n.lastTrickText=``,n.rollContact=0,n.pitchContact=0,this.lookYawOff=0,this.lookPitchOff=-.14,this._smoothCamRoll=0,this._switchYawBlend=0,this._landDisp=0,this._landVel=0,this._landPitch=0,this._landPitchVel=0,this._landRoll=0,this._landRollVel=0,this._scissorTarget=0,this._switchSpinRem=0,this._switchSpinDir=1,this._switchHopT=0,this._landingQuatBlend=0,this._airBodyQuat.setFromAxisAngle(this._upAxis,-n.yaw),n.bodyQuat.copy(this._airBodyQuat),this._landCamDelta.set(0,0,0),this._prevCamWasAir=!1,this._hasPrevCamRel=!1;let r=Math.sin(n.yaw),i=-Math.cos(n.yaw);this._smoothSlopePitch=-Math.atan2(-t.gx*r-t.gz*i,1),this._updateGroundedQuaternion(),this.resetAvalanche(),this.replayFrames=[],this._recAccum=0,this._kickerCooldown=0,this._sprayAccum=0,this._sluffAccum=0,this._prevEdgeSign=0,this._poleCooldown=0,this._bootCreakCD=0,this._prevCrouch=0,this._prevSkateSin=0,this._smoothKeySteer=0,this._airPitchHoldMask=0,this._poleDriveTimer=0,this._poleDriveImpulse=0,this._poleDriveSide=0,this._poleStrokeCD=0,this._lastPoleHand=0,this._lastPoleTime=-99,this._prevPoleF=!1,this._prevPoleQ=!1,this._prevPoleE=!1,this._prevWPoling=!1,this._poleBobY=0,this._stepPhase=0,this._reboundUnweight=0,this._carveOmega=0,this._whooshCD=new Map,this.events.length=0}resetAvalanche(){let e=this.avalanche;e.active=!1,e.strength=0,e.frontDist=0,e.age=0,e.proximity=0,e.engulfed=!1,e.cooldown=0}setAvalanchesEnabled(e){this.avalanchesEnabled=!!e,this.avalanchesEnabled||(this.avalanche.active&&(this.state.camShake=0,this.events=this.events.filter(e=>e.type!==`avalancheStart`)),this.resetAvalanche())}triggerAvalanche(e=-22,t=30,n=!1){if(!this.avalanchesEnabled&&!n)return!1;let r=this.state,i=this.terrainData.sampleTerrain(r.x,r.z),a=-i.gx,o=-i.gz,s=Math.hypot(a,o);s>.04?(a/=s,o/=s):(a=Math.sin(r.yaw),o=-Math.cos(r.yaw));let c=this.avalanche;return c.active=!0,c.strength=1,c.originX=r.x+a*e,c.originZ=r.z+o*e,c.dirX=a,c.dirZ=o,c.frontDist=4,c.width=t,c.speed=16.5+B.clamp((i.slopeDeg-20)*.45,0,10),c.age=0,c.proximity=.65,c.engulfed=!1,c.cooldown=42,r.camShake=Math.max(r.camShake,.72),this.events.push({type:`avalancheStart`,x:c.originX,y:this.terrainData.sampleHeight(c.originX,c.originZ),z:c.originZ,width:c.width}),!0}standUpHere(){let e=this.state,t=this.terrainData.sampleTerrain(e.x,e.z);e.y=t.y,e.vx*=.1,e.vy=0,e.vz*=.1,e.crashed=!1,e.crashTimer=0,e.grounded=!0,e.isSwitch=!1,e.edgeAngle=0,e.crouch=0,e.polePlantL=0,e.polePlantR=0,e.skatePush=0,e.insideUnweight=0,e.scissorSpread=0,e.bowWave=0,e.edgeDeg=0,e.sideslip=0,e.washOut=0,e.carveLoadG=1,e.poleStrokePulse=0,e.stepBounce=0,this._poleDriveTimer=0,this._poleDriveImpulse=0,this._poleBobY=0,this._reboundUnweight=0,this._carveOmega=0,this._landDisp=0,this._landVel=0,this._landPitch=0,this._landPitchVel=0,this._landRoll=0,this._landRollVel=0,this._scissorTarget=0,this._switchSpinRem=0,this._switchSpinDir=1,this._switchHopT=0,this._landingQuatBlend=0,e.landImpact=0,e.angPitch=e.angYaw=e.angRoll=0,e.airPitch=e.airYaw=e.airRoll=0,e.prevLeftSki=null,e.prevRightSki=null,Math.hypot(t.gx,t.gz)>.08&&(e.yaw=Math.atan2(-t.gx,t.gz)),this.lookYawOff=0,this.lookPitchOff=-.14,this._updateGroundedQuaternion()}toggleSwitch(e=0,t=!1){let n=this.state;if(!n.grounded||n.crashed)return!1;if(n.isSwitch=!n.isSwitch,this._switchYawBlend=0,t){let e=this._switchSpinRem>.001?this._switchSpinDir*this._switchSpinRem:0;n.yaw=Ml(n.yaw+Math.PI-e),this._switchSpinRem=0,this._switchHopT=0,this.lookYawOff=0;let t=Math.sin(n.yaw),r=-Math.cos(n.yaw),i=-(this.terrainData.sampleHeight(n.x+t*8,n.z+r*8)-n.y)/8,a=this.camMode===`chesty`?-.22:-.14;this._smoothSlopePitch=B.clamp(-Math.atan(i)*.48+a,-.68,.46),this._landingQuatBlend=0,this._updateGroundedQuaternion()}else{let e=Math.abs(n.edgeAngle)>.08?Math.sign(n.edgeAngle):1;this._switchSpinRem>.01?(this._switchSpinRem=Math.PI-this._switchSpinRem,this._switchSpinDir=-this._switchSpinDir):(this._switchSpinRem=Math.PI,this._switchSpinDir=e),this._switchHopT=1,this._landVel=Math.max(this._landVel,.45)}return!0}getLookBounds(e=this.camMode){let t=e===`chesty`,n=t?58:this.state.isSwitch&&this.state.grounded?118:82,r=B.degToRad(n);return{maxYaw:this.state.grounded?r:Math.min(r,B.degToRad(72)),minPitch:t?B.degToRad(-42):B.degToRad(-38),maxPitch:t?B.degToRad(42):B.degToRad(46)}}setCamMode(e){this.camMode=e||`gopro`,this.clampLookOffsets(this.camMode)}clampLookOffsets(e=this.camMode){let{maxYaw:t,minPitch:n,maxPitch:r}=this.getLookBounds(e);this.lookYawOff=B.clamp(Ml(this.lookYawOff),-t,t),this.lookPitchOff=B.clamp(this.lookPitchOff,n,r)}addHeadLookDelta(e,t){if(this.state.crashed)return;let{maxYaw:n,minPitch:r,maxPitch:i}=this.getLookBounds(this.camMode);this.lookYawOff=B.clamp(this.lookYawOff+e,-n,n),this.lookPitchOff=B.clamp(this.lookPitchOff+t,r,i)}enforceCameraClearance(e,t=.42,n=!0){if(!this.terrainData)return;let r=e.position;this._camFwdTmp.set(0,0,-1).applyQuaternion(e.quaternion),this._camUpTmp.set(0,1,0).applyQuaternion(e.quaternion),this._camRgtTmp.set(1,0,0).applyQuaternion(e.quaternion);let i=this.terrainData.sampleTerrain(r.x,r.z),a=Math.min(1.15,Math.hypot(i.gx,i.gz))*.24,o=i.y+t+a,s=Math.max(.38,Math.min(2.2,t*.65)),c=[[s,0],[-s,0],[0,s],[0,-s],[this._camFwdTmp.x*.34,this._camFwdTmp.z*.34],[this._camFwdTmp.x*.72,this._camFwdTmp.z*.72],[this._camFwdTmp.x*.34+this._camRgtTmp.x*.28,this._camFwdTmp.z*.34+this._camRgtTmp.z*.28],[this._camFwdTmp.x*.34-this._camRgtTmp.x*.28,this._camFwdTmp.z*.34-this._camRgtTmp.z*.28]];for(let e=0;e<c.length;e++){let n=c[e][0],i=c[e][1],a=this.terrainData.sampleHeight(r.x+n,r.z+i),s=e>=4,l=s?Math.max(.26,t*.58):t*.72,u=s?Math.max(0,-this._camFwdTmp.y*(e===5?.72:.34)):0,d=a+l+u;d>o&&(o=d)}if(n&&this.colliders&&this.colliders.length>0)for(let e=0;e<this.colliders.length;e++){let n=this.colliders[e];if(n.kind===`tree`)continue;let i=r.x-n.x,a=n.r+.85;if(Math.abs(i)>a)continue;let s=r.z-n.z;if(Math.abs(s)>a||r.y>n.y+n.h+.55)continue;let c=Math.hypot(i,s);if(c<a){if(r.y>n.y+n.h*.65)o=Math.max(o,n.y+n.h+.45);else if(c>.001){r.x=n.x+i/c*a,r.z=n.z+s/c*a;let e=this.terrainData.sampleHeight(r.x,r.z)+t;e>o&&(o=e)}else o=Math.max(o,n.y+n.h+.45)}}r.y<o&&(r.y=o)}_updateGroundedQuaternion(e=0){let t=this.state,n=this._smoothNormal,r=new U(Math.sin(t.yaw),0,-Math.cos(t.yaw)),i=r.clone().addScaledVector(n,-r.dot(n)).normalize(),a=new U().crossVectors(i,n).normalize(),o=new U().crossVectors(a,i).normalize(),s=new Et().makeBasis(a,o,i.clone().negate());if(this._landingQuatBlend>.001&&e>0){this._tmpQuatTarget.setFromRotationMatrix(s),this._landingQuatBlend=Math.max(0,this._landingQuatBlend-e*7.2);let n=1-this._landingQuatBlend*this._landingQuatBlend;t.quat.copy(this._landingStartQuat).slerp(this._tmpQuatTarget,n)}else t.quat.setFromRotationMatrix(s)}_sampleFourPoint(e,t,n){let r=Math.sin(n),i=-Math.cos(n),a=Math.cos(n),o=Math.sin(n),s=this.terrainData.sampleHeight(e-a*.28,t-o*.28),c=this.terrainData.sampleHeight(e+a*.28,t+o*.28),l=this.terrainData.sampleHeight(e+r*.96,t+i*.96),u=this.terrainData.sampleHeight(e-r*.86,t-i*.86);return{rollContact:(c-s)/.56,pitchContact:(l-u)/1.82}}_recordFrame(e){let t=this.state;this.replayFrames.length>=3600&&this.replayFrames.shift(),this.replayFrames.push({t:e,x:t.x,y:t.y,z:t.z,terrainY:t.terrainY,nx:t.normal.x,ny:t.normal.y,nz:t.normal.z,qx:t.quat.x,qy:t.quat.y,qz:t.quat.z,qw:t.quat.w,yaw:t.yaw,edgeAngle:t.edgeAngle,crouch:t.crouch,foreAft:t.foreAft,slipAngle:t.slipAngle,turnLead:t.turnLead,shiftyAngle:t.shiftyAngle,landImpact:t.landImpact,grabbing:t.grabbing,speed:t.speed,grounded:t.grounded,crashed:t.crashed,isSwitch:t.isSwitch,slopeDeg:t.slopeDeg,surfId:t.surface.id,sprayRate:t.sprayRate,polePlantL:t.polePlantL,polePlantR:t.polePlantR,skatePhase:t.skatePhase,skatePush:t.skatePush,insideUnweight:t.insideUnweight,scissorSpread:t.scissorSpread,bowWave:t.bowWave,edgeDeg:t.edgeDeg,fallAngleDeg:t.fallAngleDeg,stanceMode:t.stanceMode})}_stepAvalanche(e,t){let n=this.avalanche;if(n.cooldown>0&&(n.cooldown=Math.max(0,n.cooldown-e)),!n.active){n.proximity=0;return}n.age+=e;let r=n.originX+n.dirX*n.frontDist,i=n.originZ+n.dirZ*n.frontDist,a=this.terrainData.sampleTerrain(r,i),o=B.clamp(9+Math.max(0,a.slopeDeg-10)*.65,10,29);if(n.speed+=(o-n.speed)*Math.min(1,e*1.4),n.frontDist+=n.speed*e,n.width=Math.min(54,n.width+e*.55),(n.age>28||n.frontDist>n.maxDist)&&(n.strength=Math.max(0,n.strength-e*.16),n.strength<=.01)){n.active=!1,n.proximity=0;return}let s=t.x-n.originX,c=t.z-n.originZ,l=s*n.dirX+c*n.dirZ,u=s*-n.dirZ+c*n.dirX,d=Math.hypot(l-n.frontDist,Math.max(0,Math.abs(u)-n.width*.72));n.proximity=B.clamp(1-d/135,0,1)*n.strength,n.proximity>.25&&(t.camShake=Math.max(t.camShake,n.proximity*.36));let f=Math.abs(u)<n.width*.85&&l>5,p=n.frontDist>=l-3.5&&n.frontDist<=l+42,m=t.y-t.terrainY;f&&p&&m<6.5&&!t.crashed&&n.age>1.4&&(t.faceShotIntensity=Math.min(1,t.faceShotIntensity+e*3.8),n.frontDist>=l+3&&!n.engulfed&&(n.engulfed=!0,this._triggerCrash(`ENGULFED BY SLAB AVALANCHE`,this.terrainData.sampleTerrain(t.x,t.z),18)))}step(e,t){let n=this.state,r=this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`)?1:0,i=this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`)?1:0,a=this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`)?1:0,o=this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`)?1:0,s=+!!this.keys.has(`KeyQ`),c=+!!this.keys.has(`KeyE`),l=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)?1:0,u=Math.min(1,Math.max(l,this.gamepadBrake||0)),d=i-r;if(this.smoothCarve){let t=d===0?9.5:6.2;this._smoothKeySteer+=(d-this._smoothKeySteer)*Math.min(1,e*t),Math.abs(this._smoothKeySteer)<.005&&d===0&&(this._smoothKeySteer=0)}else this._smoothKeySteer=d;let f=B.clamp(this._smoothKeySteer+this.mouseSteer+(this.gamepadSteer||0)+(this.touchSteer||0),-1.35,1.35),p=B.clamp(a-o+(this.gamepadFore||0)+(this.touchFore||0),-1,1),m=B.clamp(c-s+(this.gamepadCork||0),-1,1),h=this.keys.has(`Space`)||this.jumpHeld||!!this.gamepadJump,g=this.keys.has(`KeyF`)||this.grabHeld||!!this.gamepadGrab;n.grabbing=g,this._kickerCooldown>0&&(this._kickerCooldown=Math.max(0,this._kickerCooldown-e));let _=this.terrainData.sampleTerrain(n.x,n.z);n.terrainY=_.y,n.surface=_.surface,n.slopeDeg=_.slopeDeg,n.normal.set(_.nx,_.ny,_.nz),this._smoothNormal.lerp(n.normal,Math.min(1,e*16)).normalize(),this._stepAvalanche(e,n),n.faceShotIntensity=Math.max(0,n.faceShotIntensity-e*2.4),n.camShake=Math.max(0,n.camShake-e*3.2),n.sluffTrigger=Math.max(0,n.sluffTrigger-e*1.5);let v=-28*this._landDisp-8.9*this._landVel;this._landVel+=v*e,this._landDisp=B.clamp(this._landDisp+this._landVel*e,-.05,.44),Math.abs(this._landDisp)<4e-4&&Math.abs(this._landVel)<.002&&(this._landDisp=0,this._landVel=0),n.landImpact=B.clamp(Math.max(0,this._landDisp)/.28,0,1);let y=-36*this._landPitch-10.2*this._landPitchVel;this._landPitchVel+=y*e,this._landPitch=B.clamp(this._landPitch+this._landPitchVel*e,-.26,.14);let b=-42*this._landRoll-9.8*this._landRollVel;if(this._landRollVel+=b*e,this._landRoll=B.clamp(this._landRoll+this._landRollVel*e,-.24,.24),this._switchSpinRem>5e-4&&n.grounded&&!n.crashed){let t=Math.min(this._switchSpinRem,Math.max(e*7.2,this._switchSpinRem*Math.min(1,e*13.5)));n.yaw=Ml(n.yaw+this._switchSpinDir*t),this._switchSpinRem=Math.max(0,this._switchSpinRem-t),this.lookYawOff*=Math.exp(-e*12)}else(!n.grounded||n.crashed)&&(this._switchSpinRem=0);if(this._switchHopT>0&&(this._switchHopT=Math.max(0,this._switchHopT-e*3.85)),n.crashed){n.crashTimer+=e;let r=n.normal,i=-9.81*r.y;n.vx+=-r.x*i*e*.45,n.vz+=-r.z*i*e*.45;let a=Math.exp(-e*2.15);n.vx*=a,n.vz*=a,n.x+=n.vx*e,n.z+=n.vz*e;let o=this.terrainData.sampleTerrain(n.x,n.z);n.y=o.y+.35,n.speed=Math.hypot(n.vx,n.vz);let s=Math.min(1,n.speed/6),c=new Xe().setFromEuler(new It(e*4.8*s,e*2.6*s,e*5.2*s));n.quat.multiply(c),n.sprayRate=s*1.4,s>.15&&this.events.push({type:`crashTrail`,x:n.x,y:o.y,z:n.z,speed:n.speed}),n.crashTimer>2.35&&n.speed<2.2&&this.standUpHere(),this._recAccum+=e,this._recAccum>=1/30&&(this._recAccum-=1/30,this._recordFrame(t)),this.prevJumpHeld=h;return}let x=5850;(Math.abs(n.x)>x||Math.abs(n.z)>x)&&(n.x=B.clamp(n.x,-5850,x),n.z=B.clamp(n.z,-5850,x),n.vx*=-.25,n.vz*=-.25);let S=s||+(this.gamepadCork<-.5),C=c||+(this.gamepadCork>.5);n.grounded?this._stepGrounded(e,_,f,p,u,h,S,C,g||this.touchPoleHeld,t):this._stepAirborne(e,_,f,p,m,g,t),this._checkCollisions(t),n.verticalDropped=Math.max(n.verticalDropped,n.startElev-n.y);let w=n.speed*3.6;w>n.maxSpeedKmh&&(n.maxSpeedKmh=w),n.breathing=w>32?Math.min(1,n.breathing+e*.16):Math.max(0,n.breathing-e*.055),(n.speed>.25||!n.grounded||this.replayFrames.length>0)&&(this._recAccum+=e,this._recAccum>=1/30&&(this._recAccum-=1/30,this._recordFrame(t))),this.prevJumpHeld=h}triggerPoleStroke(e=0,t=0,n=1){let r=this.state;if(!r.grounded||r.crashed)return!1;let i=e===0,a=i?.44:.21;if(this._poleStrokeCD>0&&i||!i&&this._poleStrokeCD>.16&&this._lastPoleHand===e)return!1;let o=this.terrainData.sampleTerrain(r.x,r.z),s=r.normal.set(o.nx,o.ny,o.nz),c=Math.sin(r.yaw),l=-Math.cos(r.yaw),u=c*s.x+l*s.z,d=this._tmpPushDir.set(c-u*s.x,-u*s.y,l-u*s.z).normalize(),f=this._tmpRight.crossVectors(d,s).normalize(),p=r.isSwitch?-1:1,m=(r.vx*d.x+r.vy*d.y+r.vz*d.z)*p,h=i?8:7.4;if(m>=h)return!1;let g=B.clamp(1-Math.max(0,m)/h,.08,1),_=o.surface,v=_.id===`packed`||_.id===`corn`?1.04:_.id===`crust`?.96:_.id===`powder`?.86:.6,y=t-this._lastPoleTime,b=!i&&this._lastPoleHand!==0&&this._lastPoleHand!==e&&y>.14&&y<1.05?1.15:1,x=(i?1.8:1.28)*v*b*n*g**.78;if(this._poleDriveDur=i?.28:.22,this._poleDriveTimer=this._poleDriveDur,this._poleDriveImpulse=x,this._poleDriveSide=e,this._poleStrokeCD=a,this._lastPoleHand=e,this._lastPoleTime=t,r.poleStrokePulse=1,i){r.polePlantL=Math.max(r.polePlantL,.95),r.polePlantR=Math.max(r.polePlantR,.95),r.skatePush=Math.max(r.skatePush,.85);let e=r.x-f.x*.44+d.x*.46,t=r.z-f.z*.44+d.z*.46,i=r.x+f.x*.44+d.x*.46,a=r.z+f.z*.44+d.z*.46;this.events.push({type:`polePlant`,side:-.42,x:e,y:this.terrainData.sampleHeight(e,t),z:t,strength:.56*n,powder:_.id===`powder`}),this.events.push({type:`polePlant`,side:.42,x:i,y:this.terrainData.sampleHeight(i,a),z:a,strength:.56*n,powder:_.id===`powder`})}else{e<0?r.polePlantL=1:r.polePlantR=1;let t=r.x+f.x*e*.48+d.x*.52,i=r.z+f.z*e*.48+d.z*.52;this.events.push({type:`polePlant`,side:e*.72,x:t,y:this.terrainData.sampleHeight(t,i),z:i,strength:.62*n,powder:_.id===`powder`})}return!0}_stepGrounded(e,t,n,r,i,a,o=0,s=0,c=!1,l=0){let u=this.state,d=t.surface,f=u.normal,p=this.keys.has(`AltLeft`)||this.keys.has(`AltRight`)||this.freeLookHeld,m=n,h=this._sampleFourPoint(u.x,u.z,u.yaw);u.rollContact=h.rollContact,u.pitchContact=h.pitchContact,u.foreAft+=(r-u.foreAft)*Math.min(1,e*8),a&&(u.popCharge=Math.min(1,u.popCharge+e*2.2));let g=Ml(this.lookYawOff),_=Math.hypot(u.vx,u.vy,u.vz);this.headSteerEnabled&&!p&&_>6.5&&Math.abs(g)>2.05&&(this.lookYawOff=Ml(this.lookYawOff*Math.exp(-e*4.5)),g=Ml(this.lookYawOff));let v=0;if(this.headSteerEnabled&&!p&&this._switchSpinRem<=.05){if(r>.1&&_<5&&Math.abs(g)>.025){let t=Math.sign(g)*Math.min(Math.abs(g),3.6*e);u.yaw+=t,this.lookYawOff=Ml(this.lookYawOff-t),g=Ml(this.lookYawOff)}if(_>=.85||r>.1){let e=.025;if(Math.abs(g)>e){let t=g-Math.sign(g)*e;v=B.clamp(t/.52,-1.1,1.1)}}}let y=this._tmpGrav.set(0,-9.81,0),b=y.dot(f),x=Math.max(.5,-b),S=this._tmpGravTan.copy(y).addScaledVector(f,-b),C=S.length(),w=Math.min(1,C/jl),T=Math.sin(u.yaw),E=-Math.cos(u.yaw),D=T*f.x+E*f.z,O=this._tmpFwd.set(T-D*f.x,-D*f.y,E-D*f.z).normalize(),k=this._tmpRight.crossVectors(O,f).normalize(),A=S.dot(O),j=S.dot(k),M=C>.16,N=M?Math.atan2(j,A):0,P=M?j/C:0,F=M?A/C:1,I=Math.abs(j)>.18?-Math.sign(j):0;u.fallAngleDeg=B.radToDeg(N);let L=u.vx*O.x+u.vy*O.y+u.vz*O.z;u.vx*k.x+u.vy*k.y+u.vz*k.z,this._poleStrokeCD>0&&(this._poleStrokeCD=Math.max(0,this._poleStrokeCD-e)),u.poleStrokePulse=Math.max(0,u.poleStrokePulse-e*2.8);let ee=!!o,te=!!s,ne=!!c,re=ee&&!this._prevPoleQ,ie=te&&!this._prevPoleE,ae=ne&&!this._prevPoleF;this._prevPoleQ=ee,this._prevPoleE=te,this._prevPoleF=ne,!i&&!a&&(ae||ne&&this._poleStrokeCD<=0&&_<7.8?this.triggerPoleStroke(0,l,1.06):re||ee&&!te&&this._poleStrokeCD<=0&&_<7.2?this.triggerPoleStroke(-1,l,1):(ie||te&&!ee&&this._poleStrokeCD<=0&&_<7.2)&&this.triggerPoleStroke(1,l,1));let oe=A<2.25?7.6:5,se=r>.14&&!i&&!a&&L*(u.isSwitch?-1:1)<oe;if(se){u.skatePush=Math.min(1,u.skatePush+e*5.8),this._prevWPoling||(u.skatePhase=.18,this.triggerPoleStroke(0,l,.96*r));let t=9.4+Math.min(2.2,_*.24);u.skatePhase+=e*t;let n=Math.sin(u.skatePhase);this._prevSkateSin<=0&&n>0&&this._poleStrokeCD<=0&&this.triggerPoleStroke(0,l,.96*r),this._prevSkateSin=n}else this._poleDriveTimer>0&&this._poleDriveSide===0?(u.skatePush=Math.min(1,u.skatePush+e*6.5),u.skatePhase+=e*10.2,this._prevSkateSin=Math.sin(u.skatePhase)):(u.skatePush=Math.max(0,u.skatePush-e*4.8),this._prevSkateSin=0);this._prevWPoling=se;let ce=0;if(this._poleDriveTimer>0){let t=1-this._poleDriveTimer/Math.max(.05,this._poleDriveDur),n=Math.sin(t*Math.PI)*(Math.PI*.5),r=this._poleDriveImpulse/Math.max(.05,this._poleDriveDur)*n*e,i=u.isSwitch?-1:1;if(u.vx+=O.x*i*r,u.vy+=O.y*i*r,u.vz+=O.z*i*r,this._poleDriveSide!==0){let t=-this._poleDriveSide*.032*(n/Math.max(.05,this._poleDriveDur))*e;u.yaw+=t}ce=(this._poleDriveSide===0?-.044:-.022)*Math.sin(t*Math.PI),this._poleDriveTimer=Math.max(0,this._poleDriveTimer-e)}this._poleBobY+=(ce-this._poleBobY)*Math.min(1,e*18);let le=Math.max(a?.92:se?.24:r>.2?.62:i?.36:.12,u.landImpact*.36),ue=le<u.crouch&&(this._landVel>.05||u.landImpact>.14);u.crouch+=(le-u.crouch)*Math.min(1,e*(ue?2.2:11)),this._bootCreakCD>0&&(this._bootCreakCD=Math.max(0,this._bootCreakCD-e));let de=Math.abs(u.crouch-this._prevCrouch);_<1.3&&de>.0045&&this._bootCreakCD<=0&&(this.events.push({type:`bootCreak`,strength:Math.min(1,de*75)}),this._bootCreakCD=.52),this._prevCrouch=u.crouch;let fe=B.clamp(m+v,-1.35,1.35),pe=B.clamp(fe,-1,1),R=M?-P*B.clamp(w*.64,0,.22)*(1-Math.min(1,i)):0,me=B.clamp(.3+_*.048+w*.44,.3,1),he=M&&pe*j<-.15?w*.18:0,ge=Math.min(1.04,me+he),z;z=i?(Math.abs(pe)>.12?Math.sign(pe):I===0?Math.abs(u.edgeAngle)>.08?Math.sign(u.edgeAngle):1:I)*Math.min(1.02,(_>.8?.78:.62)+w*.34):Math.abs(pe)>.04?B.clamp(pe*ge,-1.04,1.04):R;let _e=u.edgeAngle,ve=Math.abs(z)<Math.abs(u.edgeAngle),ye=i?9.2:ve?4.8:6.6+Math.min(2.4,_*.1);u.edgeAngle+=(z-u.edgeAngle)*Math.min(1,e*ye),_e*u.edgeAngle<-.002&&Math.abs(_e-u.edgeAngle)>.01&&_>5&&(this._reboundUnweight=Math.min(1,_/16)),this._reboundUnweight=Math.max(0,this._reboundUnweight-e*3.8),u.edgeDeg=u.edgeAngle*64,u.uphillEdge=!M||Math.abs(u.edgeAngle)<.08?0:Math.sign(u.edgeAngle)===I?1:-1,u.turnLead+=(Math.sign(u.edgeAngle)*Math.min(1,Math.abs(u.edgeAngle))-u.turnLead)*Math.min(1,e*7.5);let be=B.clamp(u.edgeAngle*Math.min(1,.25+_/12),-1,1);if(u.insideUnweight+=(be-u.insideUnweight)*Math.min(1,e*10),this._scissorTarget*=Math.exp(-e*2.6),u.scissorSpread+=(this._scissorTarget-u.scissorSpread)*Math.min(1,e*14),u.polePlantL=Math.max(0,u.polePlantL-e*3),u.polePlantR=Math.max(0,u.polePlantR-e*3),this._poleCooldown>0&&(this._poleCooldown=Math.max(0,this._poleCooldown-e)),Math.abs(u.edgeAngle)<.08&&Math.abs(z)<.1&&(this._prevEdgeSign=0),_>4&&!i&&u.skatePush<.25&&this._poleDriveTimer<=0&&Math.abs(z)>.28){let e=Math.sign(z);if(e!==this._prevEdgeSign&&this._poleCooldown<=0){e>0?u.polePlantR=1:u.polePlantL=1,this._prevEdgeSign=e,this._poleCooldown=.44;let t=u.x+k.x*e*.56+O.x*.65,n=u.z+k.z*e*.56+O.z*.65,r=this.terrainData.sampleHeight(t,n);this.events.push({type:`polePlant`,side:e,x:t,y:r,z:n,strength:Math.min(1,.45+_/22),powder:d.id===`powder`})}}let xe=Math.abs(u.edgeAngle),Se=u.edgeAngle*1.12,Ce=Math.abs(Math.sin(Se)),we=1-u.foreAft*(u.foreAft>=0?.2:.26),V=15.5*B.clamp(we,.76,1.32),H=Math.abs(u.slipAngle),Te=1-B.smoothstep(H,.22,1.08)*.56,Ee=x*(.42+1.88*d.grip*Ce**.85),De=Math.sin(Se)*(1+.44*Ce)/V,Oe=B.clamp(L,-24,36),ke=Oe*De*Te,Ae=Math.abs(Oe*ke),je=Ae>Ee&&_>5?B.clamp((Ae-Ee)/Math.max(3.5,Ee),0,1):0;u.washOut+=(je-u.washOut)*Math.min(1,e*10);let Me=Ae>Ee&&Ae>.01?Ee/Ae:1,Ne=ke*((.36+.64*d.grip)*(.45+.55*Me));this._carveOmega=Ne;let Pe=1-B.smoothstep(_,.8,4.8),Fe=m,Ie=this._switchSpinRem>.05?0:Fe*1.12*Pe;Pe>.25&&Math.abs(Fe)>.15?(this._stepPhase+=e*11.5,u.stepBounce=Math.abs(Math.sin(this._stepPhase))*Pe):u.stepBounce*=Math.exp(-e*12);let Le=0;if(i&&_>.8){let e=Math.abs(pe)>.1?Math.sign(pe):I===0?Math.abs(u.edgeAngle)>.08?Math.sign(u.edgeAngle):1:I,t=Math.abs(pe)<=.1&&M&&Math.abs(Math.abs(N)-Math.PI*.5)<.2?.18:1;Le=e*(1.85+.45*d.grip)*t*Math.min(1,_/3)}else if(_>1.2&&Math.abs(pe)>.05){let e=d.id===`powder`?.34:d.id===`corn`?.24:.18,t=M&&pe*j>.2?1+w*.45:1;Le=pe*e*t*Math.min(1,_/5)}let Re=1-B.smoothstep(xe,.12,.52),ze=B.smoothstep(t.slopeDeg,5.5,22),Be=B.smoothstep(_,.5,4),Ve=u.isSwitch?-P:P,He=M&&!i&&this._switchSpinRem<=.05?Ve*w*Re*ze*Be*(.34+.22*Math.min(1,_/14)):0,Ue=d.id===`ice`||d.id===`crust`?B.clamp(h.rollContact*.24,-.35,.35)*Math.min(1,_/16):0,We=0;if(v!==0){let t=i?2.2:.9+.85*Math.min(1,_/14);We=v*t*(.6+.4*d.grip)*e,Math.abs(We)>Math.abs(g)&&(We=g)}let Ge=Ne+Ie+Le+He+Ue*.38;u.yaw+=Ge*e+We,this.lookYawOff=Ml(this.lookYawOff-We);let Ke=fe,qe=Math.sin(u.yaw),Je=-Math.cos(u.yaw),Ye=qe*f.x+Je*f.z;O.set(qe-Ye*f.x,-Ye*f.y,Je-Ye*f.z).normalize(),k.crossVectors(O,f).normalize();let Xe=this._tmpVel.set(u.vx,u.vy,u.vz);Xe.addScaledVector(S,e);let U=Xe.dot(f);Xe.addScaledVector(f,-U);let Ze=Xe.dot(O),Qe=Xe.dot(k),$e=Math.hypot(Ze,Qe);this._switchSpinRem<=.05&&$e>2.4&&(u.isSwitch&&Ze>2.2?u.isSwitch=!1:!u.isSwitch&&Ze<-5.8&&Math.abs(Qe)<1.8&&(u.isSwitch=!0)),u.slipAngle=$e>.55?Math.atan2(Qe,Math.max(.28,Math.abs(Ze))):0;let et=Math.abs(u.slipAngle),tt=Math.abs(Ze*Ne),nt=Math.sqrt(x*x+tt*tt);u.carveLoadG+=(B.clamp(nt/jl,.65,2.8)-u.carveLoadG)*Math.min(1,e*8);let rt=Math.sign(Math.abs(Qe)>.1?Qe:j),it=Math.max(0,-u.edgeAngle*rt),at=Math.max(0,u.edgeAngle*rt),ot=Math.sin(Math.min(1.16,it*1.12)),st=d.id===`ice`?.09:d.id===`crust`?.15:d.id===`powder`?.22:.19,ct=1+Math.min(.55,(u.carveLoadG-1)*.42),lt=d.id===`powder`?.2*Math.min(1.2,Math.abs(Qe)/4.2):0,ut=x*ct*d.grip*(st+1.82*ot**.88+(i?.92*d.grip:0)+lt)*(1-this._reboundUnweight*.25);(d.id===`ice`||d.id===`crust`)&&(Math.abs(h.rollContact)>.32&&et>.42&&$e>10||u.washOut>.25||at>.35&&Math.abs(Qe)>3.5)&&(u.camShake=Math.max(u.camShake,Math.min(.45,.16+u.washOut*.3)));let dt=Math.min(Math.abs(Qe),ut*e),ft=Qe-Math.sign(Qe)*dt,pt=Math.max(0,Math.abs(ft)-.65)/5.5,mt=B.clamp(pt*(.5+.5*Math.sin(et)),0,1);u.sideslip+=(mt-u.sideslip)*Math.min(1,e*8);let ht=0;if(d.id===`powder`&&!u.isSwitch&&u.foreAft>.55&&h.pitchContact>.12&&$e>10){let t=Math.min(1,(h.pitchContact-.12)*3)*(u.foreAft-.45);ht=t*4.2,u.faceShotIntensity=Math.min(.42,u.faceShotIntensity+t*e*.55),u.camShake=Math.max(u.camShake,t*.3)}let gt=d.id===`powder`?.066:d.id===`corn`?.044:d.id===`packed`?.036:d.id===`crust`?.03:d.id===`ice`?.016:.095,_t=d.id===`powder`?1+.34*(1-B.clamp($e/9,0,1))-Math.max(0,-u.foreAft)*.28-B.clamp(($e-9)/18,0,.22):1,vt=d.id===`powder`?.00135*$e*$e*(1-Math.max(0,-u.foreAft)*.35):0,yt=xe*xe*(d.id===`powder`?.36:.16)*x*.06,bt=.003-Math.max(0,u.foreAft)*.0011-u.crouch*55e-5,xt=Math.max(.00125,bt)*$e*$e,St=Math.sin(et),Ct=St>.18?((St-.18)/.82)**1.55*x*(.28+d.sinkDepth*2.15+(i?.58:0))*(.35+.65*Math.min(1.6,$e/12)):0,wt=gt*x*_t+yt+vt+xt+Ct+ht,Tt=Ze;if(Math.abs(Tt)>.01){let t=Math.min(Math.abs(Tt),wt*e);Tt-=Math.sign(Tt)*t}if(i&&$e>.35){let t=.42+.58*St,n=(4.4+5.8*d.grip)*t*(.48+.52*Math.min(1,$e/12))*(x/jl),r=Math.min(Math.abs(Tt),n*e);Tt-=Math.sign(Tt)*r}else u.foreAft<-.3&&$e>4&&d.id!==`powder`&&(Tt*=Math.exp(-e*.18*-u.foreAft));let Et=(1-B.smoothstep(et,.18,.72))*B.smoothstep(it,.1,.42),Dt=d.id===`packed`||d.id===`corn`?.9:d.id===`powder`?.78:d.id===`ice`?.55:.68,Ot=i?.04:.12+(Dt-.12)*Et,kt=Math.max(0,Qe*Qe-ft*ft);kt>1e-6&&(Math.abs(Tt)>.25||Et>.25)&&(Tt=(Math.abs(Tt)>.05?Math.sign(Tt):Ze>=0?1:-1)*Math.sqrt(Tt*Tt+Ot*kt)),i&&Math.hypot(Tt,ft)<.45&&Math.abs(A)<4.5&&(Tt*=Math.exp(-e*12)),this._poleDriveTimer<=0&&!se&&t.slopeDeg<5&&Math.hypot(Tt,ft)<.18&&Math.abs(A)<gt*x*1.15&&(Tt=0),t.slopeDeg<6.5&&Math.abs(ft)<.08&&Math.abs(j)<ut*.9?Xe.copy(O).multiplyScalar(Tt):Xe.copy(O).multiplyScalar(Tt).addScaledVector(k,ft),u.vx=Xe.x,u.vy=Xe.y,u.vz=Xe.z,u.speed=Xe.length(),u.stanceMode=this._poleDriveTimer>0||se?`POLE`:i?u.speed>1.2?`SKID`:`HOLD`:M&&t.slopeDeg>3.5&&F<-.25&&u.speed>.6?`UPHILL`:u.washOut>.28||u.sideslip>.26&&it<.35?`SLIP`:Et>.32&&xe>.26&&u.speed>4?`CARVE`:et>.34&&u.speed>3.5?`SKID`:t.slopeDeg<4.5&&u.speed<.8?`FLAT`:`GLIDE`;let At=u.x+u.vx*e,jt=u.z+u.vz*e,Mt=this.terrainData.sampleTerrain(At,jt),Nt=null;if(this._kickerCooldown<=0&&u.speed>7.5&&this.kickers.length>0)for(let e=0;e<this.kickers.length;e++){let t=this.kickers[e],n=At-t.x;if(Math.abs(n)>t.radius)continue;let r=jt-t.z;if(Math.abs(r)>t.radius)continue;let i=n*t.fwdX+r*t.fwdZ,a=Math.abs(n*-t.fwdZ+r*t.fwdX),o=(u.vx*t.fwdX+u.vz*t.fwdZ)/Math.max(.1,Math.hypot(u.vx,u.vz));if(i>1.2&&i<t.radius&&a<t.width&&o>.35){Nt=t;break}}let Pt=!a&&this.prevJumpHeld&&u.popCharge>.04,Ft=u.y+u.vy*e,It=Ft-Mt.y,Lt=Math.hypot(u.vx,u.vz),Rt=It>.14&&Lt>13&&(u.slopeDeg>20||Mt.slopeDeg>u.slopeDeg+6);if(Pt||Rt||Nt){if(u.grounded=!1,u.stanceMode=`AIR`,u.airTime=0,u.launchY=u.y,u.peakAirHeight=0,u.airPitch=0,u.airYaw=0,u.airRoll=0,u.grabDuration=0,u.prevLeftSki=null,u.prevRightSki=null,this._poleDriveTimer=0,this._airBodyQuat.setFromAxisAngle(this._upAxis,-u.yaw),u.bodyQuat.copy(this._airBodyQuat),this._airPitchHoldMask=+(r>.2),Nt){this._kickerCooldown=1.6;let e=Nt.rampSlope||.24,t=Math.min(4.8,u.speed*e),n=u.popCharge*1.1,i=B.clamp(t+n,1.8,5.6),a=f.x*.55,o=f.y*.78+.22,s=f.z*.55,c=Math.hypot(a,o,s)||1;u.vx+=a/c*i,u.vy+=o/c*i,u.vz+=s/c*i,u.angYaw=Ke*1.3,u.angPitch=r<-.2?r*1.4:0,u.angRoll=0,this.events.push({type:`pop`,x:u.x,y:u.y,z:u.z,charge:Math.max(.6,u.popCharge)})}else if(Pt){let e=d.id===`powder`?.8:d.id===`corn`?.9:1,t=B.clamp((_-6)/18,0,1)*.35*u.popCharge,n=(1.4+1.65*u.popCharge**.85)*e+t,i=f.x*.82,a=f.y*.82+.18,o=f.z*.82,s=Math.hypot(i,a,o)||1;u.vx+=i/s*n,u.vy+=a/s*n,u.vz+=o/s*n,u.angYaw=Ke*(1.1+1.9*u.popCharge),u.angPitch=r<-.2?r*(1.2+1.8*u.popCharge):0,u.angRoll=0,this.events.push({type:`pop`,x:u.x,y:u.y,z:u.z,charge:u.popCharge})}else u.angYaw=Ke*.55,u.angPitch=0,u.angRoll=0;u.popCharge=0,this._landingQuatBlend=0,Pt&&(this._landVel=Math.min(0,this._landVel)-.35),u.x=At,u.z=jt,u.y=Math.max(Ft,Mt.y+.035);return}u.x=At,u.z=jt,u.y=Mt.y;let zt=u.speed*(Math.abs(Math.sin(u.slipAngle))*1.45+xe*.55+u.sideslip*.65+(i?1.15:0));u.sprayRate=B.clamp(zt/11.5*d.sprayMult,0,2.5);let Bt=0;if(d.id===`powder`){let e=B.clamp((u.speed-4.8)/13,0,1);Bt=B.clamp(e*(.44+.5*Math.abs(u.edgeAngle)+.52*Math.abs(Math.sin(u.slipAngle))+Math.max(0,u.foreAft)*.25),0,1)}else(d.id===`packed`||d.id===`corn`)&&i&&u.speed>7&&(Bt=B.clamp((u.speed-7)/18,0,.35));if(u.bowWave+=(Bt-u.bowWave)*Math.min(1,e*6.5),u.sprayRate>1.35&&d.id===`powder`&&u.speed>13.5&&(u.faceShotIntensity=Math.min(.55,u.faceShotIntensity+e*(u.sprayRate-1.25)*.42)),u.slopeDeg>33&&u.sprayRate>.52&&d.id===`powder`&&(u.sluffTrigger=Math.min(1,u.sluffTrigger+e*1.25)),u.slopeDeg>27&&d.id===`powder`&&u.sprayRate>.4&&u.speed>5){let n=Math.hypot(t.gx,t.gz);if(n>.15&&(this._sluffAccum+=e*(4.5+u.sprayRate*5*Math.min(1.5,(u.slopeDeg-24)/16)),this._sluffAccum>=1)){this._sluffAccum=Math.min(2,this._sluffAccum-1);let e=-t.gx/n,r=-t.gz/n,i=-r,a=e,o=(Math.random()-.5)*2.2,s=u.x+i*o+e*(.8+Math.random()*1.4),c=u.z+a*o+r*(.8+Math.random()*1.4);this.events.push({type:`sluffStream`,x:s,y:this.terrainData.sampleHeight(s,c)+.08,z:c,dirX:e,dirZ:r,slopeDeg:u.slopeDeg,strength:B.clamp((u.slopeDeg-26)/18+u.sprayRate*.35,.25,1)})}}else this._sluffAccum=0;this.avalanchesEnabled&&!this.avalanche.active&&this.avalanche.cooldown<=0&&u.slopeDeg>32&&t.powder>.5&&u.sprayRate>1.45&&u.speed>13&&Math.random()<e*.16&&this.triggerAvalanche(-22,30);let Vt=.31,Ht=Math.cos(u.yaw),Ut=Math.sin(u.yaw),Wt=u.x-Ht*Vt,Gt=u.z-Ut*Vt,Kt=u.x+Ht*Vt,qt=u.z+Ut*Vt;if(d.sinkDepth>.01&&u.speed>.35){if(u.prevLeftSki){let e=Math.hypot(Wt-u.prevLeftSki[0],Gt-u.prevLeftSki[1]);if(e>.14&&e<6){let e=B.clamp(d.sinkDepth*3.15*(.48+.52*Math.min(1,u.speed/12)+Math.abs(u.edgeAngle)*.32),.14,.94),t=B.clamp(e*(.62+Math.abs(Math.sin(u.slipAngle))*.68+(i?.5:0)),.18,.96),n=.088+Math.abs(Math.sin(u.slipAngle))*.036+(i?.068:0);this.events.push({type:`track`,lA:u.prevLeftSki,lB:[Wt,Gt],rA:u.prevRightSki,rB:[Kt,qt],radius:n,depth:e,berm:t,skew:Math.sign(u.edgeAngle||u.slipAngle||1)*Math.min(1,Math.abs(u.slipAngle)*1.6),iceGlint:d.id===`powder`?.45:.88}),u.prevLeftSki=[Wt,Gt],u.prevRightSki=[Kt,qt]}}else u.prevLeftSki=[Wt,Gt],u.prevRightSki=[Kt,qt]}if(u.sprayRate>.16&&u.speed>2.8){if(this._sprayAccum+=e*(18+u.sprayRate*16),this._sprayAccum>=1){this._sprayAccum=Math.min(2,this._sprayAccum-1);let e=u.edgeAngle>=0?-1:1;this.events.push({type:`spray`,x:u.x+Ht*e*.35-Math.sin(u.yaw)*.45,y:u.y+.08,z:u.z+Ut*e*.35+Math.cos(u.yaw)*.45,vx:u.vx*.28+Ht*e*(1.8+u.sprayRate*2.6),vy:.72+u.sprayRate*1.05,vz:u.vz*.28+Ut*e*(1.8+u.sprayRate*2.6),rate:u.sprayRate,sluff:u.sluffTrigger>.3,slopeX:-t.gx,slopeZ:-t.gz})}}else this._sprayAccum=0;this._updateGroundedQuaternion(e)}_stepAirborne(e,t,n,r,i,a,o){let s=this.state;s.airTime+=e,s.stanceMode=`AIR`,s.sideslip=0,s.washOut=0,s.carveLoadG=0,s.sprayRate=0,s.bowWave=Math.max(0,s.bowWave-e*6),s.polePlantL=Math.max(0,s.polePlantL-e*4.5),s.polePlantR=Math.max(0,s.polePlantR-e*4.5),s.skatePush=Math.max(0,s.skatePush-e*5),s.insideUnweight*=Math.exp(-e*4),s.vy-=jl*e;let c=Math.exp(-e*.045);s.vx*=c,s.vz*=c,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.speed=Math.hypot(s.vx,s.vy,s.vz);let l=this.terrainData.sampleTerrain(s.x,s.z);s.terrainY=l.y,s.normal.set(l.nx,l.ny,l.nz);let u=s.y-l.y;u>s.peakAirHeight&&(s.peakAirHeight=u);let d=a?1.24:1;a&&(s.grabDuration+=e),s.crouch+=((a?.85:.32)-s.crouch)*Math.min(1,e*9);let f=6.2*d,p=5.4*d,m=4.6*d,h=this.keys.has(`AltLeft`)||this.keys.has(`AltRight`)||this.freeLookHeld,g=this.headSteerEnabled&&!h&&Math.abs(this.lookYawOff)>.08?B.clamp((this.lookYawOff-Math.sign(this.lookYawOff)*.08)*.72,-.58,.58):0,_=B.clamp(n+g,-1.25,1.25);if(Math.abs(_)>.05?s.angYaw=B.clamp(s.angYaw+_*11.5*d*e,-f,f):s.angYaw*=Math.exp(-e*2.2),Math.abs(g)>.01){let t=Math.sign(this.lookYawOff)*Math.min(Math.abs(this.lookYawOff),Math.abs(s.angYaw)*e*.45);this.lookYawOff=Ml(this.lookYawOff-t)}this._airPitchHoldMask&&r<=.15&&(this._airPitchHoldMask=0);let v=this._airPitchHoldMask&&r>0?0:r;Math.abs(v)>.05?s.angPitch=B.clamp(s.angPitch-v*10.2*d*e,-p,p):s.angPitch*=Math.exp(-e*3.2),Math.abs(i)>.05?s.angRoll=B.clamp(s.angRoll+i*9.5*d*e,-m,m):s.angRoll*=Math.exp(-e*2.6),s.airYaw+=s.angYaw*e,s.airPitch+=s.angPitch*e,s.airRoll+=s.angRoll*e;let y=new Xe().setFromEuler(new It(s.angPitch*e,-s.angYaw*e,-s.angRoll*e,`YXZ`));s.quat.multiply(y).normalize(),this._airBodyQuat.multiply(y).normalize(),s.bodyQuat.copy(this._airBodyQuat);let b=new U(0,0,-1).applyQuaternion(s.quat);if(Math.hypot(b.x,b.z)>.25&&(s.yaw=Math.atan2(b.x,-b.z)),s.y<=l.y){s.y=l.y,s.grounded=!0;let t=new U(l.nx,l.ny,l.nz),n=new U(s.vx,s.vy,s.vz),r=Math.max(0,-n.dot(t)),i=new U(0,1,0).applyQuaternion(s.quat),a=new U(0,0,-1).applyQuaternion(s.quat),c=i.dot(t),u=B.radToDeg(Math.acos(B.clamp(c,-1,1))),d=n.clone().addScaledVector(t,-n.dot(t)),f=d.length(),p=0,m=1;if(f>3){let e=d.clone().normalize(),n=a.clone().addScaledVector(t,-a.dot(t));n.length()>.1&&(n.normalize(),m=n.dot(e),p=B.radToDeg(Math.acos(B.clamp(Math.abs(m),0,1))))}let h=l.surface,g=h.id===`powder`?21.5:h.id===`packed`||h.id===`corn`?16.5:13,_=h.id===`powder`?58:h.id===`ice`||h.id===`granite`?38:48,v=h.id===`powder`?68:h.id===`ice`?42:54,y=s.airTime>.42&&s.peakAirHeight>.72;if(u>_||r>g||y&&p>v&&f>11){let e=`OVER-ROTATED LANDING`;r>g?e=`FLAT IMPACT (${r.toFixed(0)} m/s)`:p>v?e=`CAUGHT EDGE (${p.toFixed(0)}° CROSS-LINE)`:c<0&&(e=`INVERTED IMPACT`),this._triggerCrash(e,l,r);return}let b=s.isSwitch,x=m<-.35;s.isSwitch=x;let S=u>_*.65||r>g*.72||p>v*.72;s.lastLandingQuality=S?`SKETCHY`:`STOMPED`,S?(s.vx*=.72,s.vz*=.72,s.camShake=.85):(s.vx*=h.id===`powder`?.9:.96,s.vz*=h.id===`powder`?.9:.96,s.camShake=Math.min(.55,r*.04));let C=new U(s.vx,s.vy,s.vz);C.addScaledVector(t,-C.dot(t)),s.vx=C.x,s.vy=C.y,s.vz=C.z;let w=h.id===`powder`?.88:h.id===`ice`?1.12:1.02,T=1.25+Math.min(3.3,r*.36);if(this._landVel+=Math.min(4.4,T*w),this._landPitchVel-=Math.min(2.6,(.55+r*.19)*w),S?this._landRollVel+=(s.edgeAngle>=0?1:-1)*Math.min(2.4,r*.16):this._landRollVel+=(s.edgeAngle>=0?-1:1)*Math.min(.45,r*.03),this._scissorTarget=(S?.86:Math.min(.6,r*.05))*(s.edgeAngle>=0?1:-1),h.id===`powder`&&(s.bowWave=Math.min(1,Math.max(s.bowWave,r*.085))),s.faceShotIntensity=Math.min(.65,s.faceShotIntensity+(h.id===`powder`?Math.min(.38,r*.03):.06)),this.avalanchesEnabled&&!this.avalanche.active&&this.avalanche.cooldown<=0&&l.slopeDeg>32&&l.powder>.5&&r>9.5&&Math.random()<.45&&this.triggerAvalanche(-18,32),y){let e=[];b&&e.push(`SWITCH`);let t=Math.round(Math.abs(s.airPitch)/(Math.PI*1.65)),n=Math.round(Math.abs(s.airYaw)/(Math.PI*.85))*180,r=Math.abs(s.airRoll)>1.25;t>=1&&e.push(s.airPitch>0?t>1?`DOUBLE BACKFLIP`:`BACKFLIP`:t>1?`DOUBLE FRONTFLIP`:`FRONTFLIP`),r&&n>=360?e.push(`CORK ${n}`):n>=180&&e.push(`${n}°`),s.grabDuration>.18&&e.push(`MUTE GRAB`),x&&!b&&e.push(`TO SWITCH`);let i=e.length?e.join(` · `):`CLIFF DROP`;s.lastTrickText=`${s.lastLandingQuality} · ${i} (${s.peakAirHeight.toFixed(1)}m AIR)`,s.lastTrickTime=o}this.events.push({type:`land`,x:s.x,y:l.y,z:s.z,impact:r,powder:h.id===`powder`,sketchy:S}),s.angPitch=s.angYaw=s.angRoll=0,this.clampLookOffsets(this.camMode),this._landingStartQuat.copy(s.quat),this._landingQuatBlend=1,this._updateGroundedQuaternion(e)}}_triggerCrash(e,t,n){let r=this.state;r.crashed=!0,r.crashTimer=0,r.crashReason=e,r.lastLandingQuality=`WIPEOUT`,r.lastTrickText=`WIPEOUT · ${e}`,r.lastTrickTime=performance.now()*.001,r.faceShotIntensity=.72,r.camShake=1,r.vx*=.55,r.vz*=.55,r.vy=0,this.events.push({type:`crash`,x:r.x,y:t.y,z:r.z,impact:Math.max(8,n),reason:e})}_checkCollisions(e=0){let t=this.state;if(t.crashed)return;let n=t.speed>9,r=n?1/Math.max(.1,Math.hypot(t.vx,t.vz)):0,i=n?t.vx*r:0,a=n?t.vz*r:0,o=Math.cos(t.yaw+this.lookYawOff),s=Math.sin(t.yaw+this.lookYawOff);for(let r=0;r<this.colliders.length;r++){let c=this.colliders[r],l=n&&c.kind===`tree`?9.8:c.r+1.5,u=t.x-c.x;if(Math.abs(u)>l)continue;let d=t.z-c.z;if(Math.abs(d)>l||t.y>c.y+c.h)continue;let f=Math.hypot(u,d),p=c.r+.55;if(f<p&&f>.001){let e=u/f,n=d/f;t.x=c.x+e*p,t.z=c.z+n*p;let r=t.vx*e+t.vz*n;if(r<-10.5){this._triggerCrash(`STRUCK ${c.kind.toUpperCase()}`,this.terrainData.sampleTerrain(t.x,t.z),-r);return}r<0&&(t.vx-=e*r*1.35,t.vz-=n*r*1.35,t.camShake=Math.max(t.camShake,.55))}else if(n&&c.kind===`tree`&&f<9.5){let n=c.x-t.x,l=c.z-t.z,u=n*i+l*a;if(u>-2.2&&u<3.5&&e-(this._whooshCD.get(r)??-99)>1.8){this._whooshCD.set(r,e);let i=n*o+l*s;this.events.push({type:`treeWhoosh`,pan:B.clamp(i/5.5,-1,1),closeness:B.clamp(1-f/9.5,.12,1),speed:t.speed})}}}}applyCamera(e,t=`gopro`,n=0,r=.016){let i=this.state;this.camMode=t,this.clampLookOffsets(t);let a=t===`chesty`,o=i.grounded?this._poleBobY+(i.stepBounce||0)*.018:0,s=i.grounded&&this._switchHopT>0?Math.sin(this._switchHopT*Math.PI)*.085:0,c=Math.max(-.04,this._landDisp)*(a?.78:.96),l=(a?1.2-i.crouch*.24-c:1.63-i.crouch*.36-c)+o+s,u=new U(0,l,a?-.14:-.06);if(i.crashed){u.set(0,.56,0),u.applyQuaternion(i.quat),e.position.set(i.x+u.x,Math.max(i.terrainY+.52,i.y+u.y),i.z+u.z),e.quaternion.copy(i.quat),this.enforceCameraClearance(e,.48,!0),e.fov+=(94-e.fov)*Math.min(1,r*8),e.updateProjectionMatrix();return}if(i.grounded){let t=i.surface.chatter*Math.min(1,i.speed/22)*(a?.025:.022),o=i.camShake*.032,s=Math.sin(n*57)*t+(Math.sin(n*31)*.65+Math.cos(n*49)*.35)*o,c=Math.cos(n*43)*t*.8+(Math.cos(n*37)*.65+Math.sin(n*53)*.35)*o;this._switchYawBlend=0;let u=i.yaw+this.lookYawOff,d=Math.sin(u),f=-Math.cos(u),p=Math.sin(i.yaw),m=-Math.cos(i.yaw),h=Math.cos(i.yaw),g=Math.sin(i.yaw),_=-(this.terrainData.sampleHeight(i.x+d*8,i.z+f*8)-i.y)/8,v=a?-.22:-.14,y=B.clamp(-Math.atan(_)*.48+v,-.68,.46);this._smoothSlopePitch+=(y-this._smoothSlopePitch)*Math.min(1,r*5.5);let b=a?-.78:-.74,x=a?.7:.84,S=B.clamp(this._smoothSlopePitch+this.lookPitchOff+this._landPitch,b,x);if(a){let t=i.edgeAngle*.16,n=.12+(i.skatePush||0)*Math.sin(i.skatePhase||0)*.025,r=i.x+p*n+h*t,a=i.z+m*n+g*t;e.position.set(r+d*.13+s,i.y+l+c,a+f*.13)}else{let t=i.edgeAngle*.18,n=.03+i.crouch*.02,r=B.smoothstep(-S,.28,.74),a=.22+r*.14,o=Math.min(1,Math.abs(this.lookYawOff)/1.4),u=r*.07+o*.04,_=i.x-p*n+h*t,v=i.z-m*n+g*t;e.position.set(_+d*a+s,i.y+l+u+c,v+f*a)}let C=e.position.x-i.x,w=e.position.y-i.y,T=e.position.z-i.z;this._prevCamWasAir&&this._hasPrevCamRel&&this._landCamDelta.set(B.clamp(this._prevCamRel.x-C,-.55,.55),B.clamp(this._prevCamRel.y-w,-.45,.45),B.clamp(this._prevCamRel.z-T,-.55,.55)),this._landCamDelta.multiplyScalar(Math.exp(-r*15)),this._landCamDelta.lengthSq()>1e-6&&e.position.add(this._landCamDelta),this._prevCamRel.set(e.position.x-i.x,e.position.y-i.y,e.position.z-i.z),this._prevCamWasAir=!1,this._hasPrevCamRel=!0;let E=B.clamp(-i.edgeAngle*(a?.36:.32),-.38,.34);this._smoothCamRoll+=(E-this._smoothCamRoll)*Math.min(1,r*8.5),this._tmpEuler.set(S,-u,this._smoothCamRoll+this._landRoll+Math.sin(n*31)*t*.55,`YXZ`),e.quaternion.setFromEuler(this._tmpEuler),this.enforceCameraClearance(e,a?.56:.62,!0)}else{let t=Math.sin(this.lookYawOff),n=-Math.cos(this.lookYawOff),o=B.clamp(this._smoothSlopePitch+this.lookPitchOff,a?-.78:-.74,a?.7:.84);if(a){let e=i.edgeAngle*.16;u.set(e+t*.13,l,-.12+n*.13)}else{let e=i.edgeAngle*.18,r=.03+i.crouch*.02,a=B.smoothstep(-o,.28,.74),s=.22+a*.14,c=Math.min(1,Math.abs(this.lookYawOff)/1.4),d=a*.07+c*.04;u.set(e+t*s,l+d,r+n*s)}u.applyQuaternion(this._airBodyQuat),e.position.set(i.x+u.x,Math.max(i.terrainY+.62,i.y+u.y),i.z+u.z),this._prevCamRel.set(e.position.x-i.x,e.position.y-i.y,e.position.z-i.z),this._prevCamWasAir=!0,this._hasPrevCamRel=!0,this._landCamDelta.set(0,0,0);let s=Math.sin(i.yaw+this.lookYawOff),c=-Math.cos(i.yaw+this.lookYawOff),d=-(this.terrainData.sampleHeight(i.x+s*8,i.z+c*8)-i.terrainY)/8,f=a?-.22:-.14,p=B.clamp(-Math.atan(d)*.48+f,-.68,.46);this._smoothSlopePitch+=(p-this._smoothSlopePitch)*Math.min(1,r*3),this._smoothCamRoll*=Math.exp(-r*4.5);let m=new Xe().setFromEuler(new It(o,-this.lookYawOff,this._smoothCamRoll,`YXZ`));e.quaternion.copy(this._airBodyQuat).multiply(m),this.enforceCameraClearance(e,.6,!0)}let d=(a?92:t===`gopro`?86:74)+Math.min(16,i.speed*3.6*.145)+(i.grounded?0:4);e.fov+=(d-e.fov)*Math.min(1,r*6),e.updateProjectionMatrix()}},Pl=class{constructor(e,t,n){this.renderer=e,this.width=Math.max(1,t),this.height=Math.max(1,n);let r=e.getContext(),i=e.capabilities.isWebGL2,a=i&&!!r.getExtension(`EXT_color_buffer_float`)||!!r.getExtension(`EXT_color_buffer_half_float`),s=a?f:l;this.isHDR=a;let c=i?Math.min(4,e.capabilities.maxSamples||0):0;if(c>0){let e=r.createFramebuffer(),t=r.createRenderbuffer();r.bindFramebuffer(r.FRAMEBUFFER,e),r.bindRenderbuffer(r.RENDERBUFFER,t);let n=a?r.RGBA16F:r.RGBA8;try{r.renderbufferStorageMultisample(r.RENDERBUFFER,c,n,4,4),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,t),(r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE||r.getError()!==r.NO_ERROR)&&(c=0)}catch{c=0}r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindRenderbuffer(r.RENDERBUFFER,null),r.deleteRenderbuffer(t),r.deleteFramebuffer(e)}this.maxHardwareSamples=c,this.msaaSamples=c,this.rtType=s;let u={type:s,format:m,minFilter:o,magFilter:o,depthBuffer:!0,stencilBuffer:!1,samples:c},d={type:s,format:m,minFilter:o,magFilter:o,depthBuffer:!1,stencilBuffer:!1};this.sceneRT=new qe(this.width,this.height,u),this.bloomA=new qe(Math.max(1,this.width>>1),Math.max(1,this.height>>1),d),this.bloomB=new qe(Math.max(1,this.width>>1),Math.max(1,this.height>>1),d),this.godRayRT=new qe(Math.max(1,this.width>>1),Math.max(1,this.height>>1),d),this.orthoCam=new Pr(-1,1,1,-1,0,1);let p=new wr(2,2);this.brightMat=new ir({depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.sceneRT.texture},uTexel:{value:new V(1/this.width,1/this.height)},uThresh:{value:1.18}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D uScene;
        uniform vec2 uTexel;
        uniform float uThresh;
        varying vec2 vUv;
        vec3 extractBright(vec2 uv) {
          vec3 c = texture2D(uScene, clamp(uv, 0.0, 1.0)).rgb;
          float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float soft = max(0.0, lum - uThresh) / (lum + 0.001);
          return c * clamp(soft, 0.0, 2.5);
        }
        void main() {
          vec3 sum = extractBright(vUv) * 0.227027;
          vec2 stepX = vec2(uTexel.x * 2.2, 0.0);
          sum += (extractBright(vUv + stepX * 1.0) + extractBright(vUv - stepX * 1.0)) * 0.1945946;
          sum += (extractBright(vUv + stepX * 2.0) + extractBright(vUv - stepX * 2.0)) * 0.1216216;
          sum += (extractBright(vUv + stepX * 3.0) + extractBright(vUv - stepX * 3.0)) * 0.054054;
          sum += (extractBright(vUv + stepX * 4.0) + extractBright(vUv - stepX * 4.0)) * 0.016216;
          gl_FragColor = vec4(sum, 1.0);
        }
      `}),this.brightScene=new ko,this.brightScene.add(new K(p,this.brightMat)),this.blurVMat=new ir({depthTest:!1,depthWrite:!1,uniforms:{uSrc:{value:this.bloomA.texture},uTexel:{value:new V(1/Math.max(1,this.width>>1),1/Math.max(1,this.height>>1))}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D uSrc;
        uniform vec2 uTexel;
        varying vec2 vUv;
        void main() {
          vec3 sum = texture2D(uSrc, vUv).rgb * 0.227027;
          vec2 stepY = vec2(0.0, uTexel.y * 1.8);
          sum += (texture2D(uSrc, clamp(vUv + stepY * 1.0, 0.0, 1.0)).rgb + texture2D(uSrc, clamp(vUv - stepY * 1.0, 0.0, 1.0)).rgb) * 0.1945946;
          sum += (texture2D(uSrc, clamp(vUv + stepY * 2.0, 0.0, 1.0)).rgb + texture2D(uSrc, clamp(vUv - stepY * 2.0, 0.0, 1.0)).rgb) * 0.1216216;
          sum += (texture2D(uSrc, clamp(vUv + stepY * 3.0, 0.0, 1.0)).rgb + texture2D(uSrc, clamp(vUv - stepY * 3.0, 0.0, 1.0)).rgb) * 0.054054;
          sum += (texture2D(uSrc, clamp(vUv + stepY * 4.0, 0.0, 1.0)).rgb + texture2D(uSrc, clamp(vUv - stepY * 4.0, 0.0, 1.0)).rgb) * 0.016216;
          gl_FragColor = vec4(sum, 1.0);
        }
      `}),this.blurVScene=new ko,this.blurVScene.add(new K(p,this.blurVMat)),this.godRayMat=new ir({depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.sceneRT.texture},uSunUV:{value:new V(.5,.8)},uSunColor:{value:new W(1,.91,.78)},uGodRayVis:{value:0},uGodRayStrength:{value:.55},uAspect:{value:this.width/this.height}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        precision highp float;
        uniform sampler2D uScene;
        uniform vec2 uSunUV;
        uniform vec3 uSunColor;
        uniform float uGodRayVis;
        uniform float uGodRayStrength;
        uniform float uAspect;
        varying vec2 vUv;

        // Interleaved Gradient Noise (Jimenez 2014) — blue-noise-like jitter eliminates radial banding!
        float ign(vec2 p) {
          return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
        }

        void main() {
          vec2 asp = vec2(uAspect, 1.0);
          vec2 delta = uSunUV - vUv;
          float distToSun = length(delta * asp);
          if (distToSun > 1.22 || uGodRayVis <= 0.005 || uGodRayStrength <= 0.005) {
            gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
            return;
          }
          float offScreen = smoothstep(-0.55, 0.06, uSunUV.x) * smoothstep(1.55, 0.94, uSunUV.x)
                          * smoothstep(-0.45, 0.06, uSunUV.y) * smoothstep(1.45, 0.94, uSunUV.y);
          if (offScreen <= 0.001) {
            gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
            return;
          }

          const int NUM_SAMPLES = 22;
          float density = 0.94;
          vec2 stepUv = delta * (density / float(NUM_SAMPLES));
          float jitter = ign(gl_FragCoord.xy);
          vec2 tc = vUv + stepUv * jitter;

          float illumDecay = 1.0;
          float decay = 0.942;
          vec3 accum = vec3(0.0);
          for (int i = 0; i < NUM_SAMPLES; i++) {
            float inBounds = step(0.001, tc.x) * step(tc.x, 0.999) * step(0.001, tc.y) * step(tc.y, 0.999);
            vec4 tap = texture2D(uScene, clamp(tc, 0.001, 0.999));
            float skyMask = smoothstep(0.72, 0.96, tap.a) * inBounds;
            float tapR = length((tc - uSunUV) * asp);
            float coronaW = exp(-tapR * 4.2) * 0.95 + exp(-tapR * 12.5) * 2.85 + exp(-tapR * 28.0) * 2.10;
            float tapLum = clamp(dot(tap.rgb, vec3(0.25, 0.60, 0.15)), 0.0, 3.6);
            vec3 warmSun = mix(uSunColor, vec3(1.0, 0.74, 0.36), 0.32);
            vec3 emitCol = mix(warmSun, min(tap.rgb, vec3(2.6)), 0.22);
            accum += emitCol * (skyMask * coronaW * (0.26 + 0.50 * min(tapLum, 2.2))) * illumDecay;
            illumDecay *= decay;
            tc += stepUv;
          }

          float radialEnv = exp(-distToSun * 1.12) * smoothstep(1.24, 0.04, distToSun);
          vec3 shafts = (accum / float(NUM_SAMPLES)) * uGodRayStrength * uGodRayVis * offScreen * radialEnv;
          gl_FragColor = vec4(shafts, 1.0);
        }
      `}),this.godRayScene=new ko,this.godRayScene.add(new K(p,this.godRayMat)),this.compMat=new ir({depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.sceneRT.texture},uBloom:{value:this.bloomB.texture},uGodRays:{value:this.godRayRT.texture},uHasGodRays:{value:0},uTexel:{value:new V(1/this.width,1/this.height)},uExposure:{value:.72},uBloomStrength:{value:.24},uBarrel:{value:.055},uSpeedFactor:{value:0},uAngVel:{value:new V(0,0)},uRollVel:{value:0},uHorizonUV:{value:new V(.5,.55)},uSunUV:{value:new V(.5,.8)},uSunVis:{value:0},uGodRayVis:{value:0},uGodRayStrength:{value:.55},uSunColor:{value:new W(1,.91,.78)},uFaceShot:{value:0},uLensWet:{value:0},uBreath:{value:0},uStormStreaks:{value:0},uAspect:{value:this.width/this.height},uTime:{value:0}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        precision highp float;
        uniform sampler2D uScene;
        uniform sampler2D uBloom;
        uniform sampler2D uGodRays;
        uniform float uHasGodRays;
        uniform vec2 uTexel;
        uniform float uExposure;
        uniform float uBloomStrength;
        uniform float uBarrel;
        uniform float uSpeedFactor;
        uniform vec2 uAngVel;
        uniform float uRollVel;
        uniform vec2 uHorizonUV;
        uniform vec2 uSunUV;
        uniform float uSunVis;
        uniform float uGodRayVis;
        uniform float uGodRayStrength;
        uniform vec3 uSunColor;
        uniform float uFaceShot;
        uniform float uLensWet;
        uniform float uBreath;
        uniform float uStormStreaks;
        uniform float uAspect;
        uniform float uTime;
        varying vec2 vUv;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

        vec3 acesFilm(vec3 x) {
          const float a = 2.51;
          const float b = 0.03;
          const float c = 2.43;
          const float d = 0.59;
          const float e = 0.14;
          return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
        }

        vec2 barrelUV(vec2 uv, float k) {
          vec2 c = uv - 0.5;
          float r2 = dot(c, c);
          float scale = 1.0 - k * 0.25;
          return 0.5 + c * (1.0 + k * r2) * scale;
        }

        // Fast directional FXAA pass (cleans diagonal ski edges & high-contrast silhouette seams!)
        vec3 sampleFXAA(vec2 uv) {
          vec3 cM  = texture2D(uScene, uv).rgb;
          vec3 cNW = texture2D(uScene, uv + vec2(-1.0, -1.0) * uTexel).rgb;
          vec3 cNE = texture2D(uScene, uv + vec2( 1.0, -1.0) * uTexel).rgb;
          vec3 cSW = texture2D(uScene, uv + vec2(-1.0,  1.0) * uTexel).rgb;
          vec3 cSE = texture2D(uScene, uv + vec2( 1.0,  1.0) * uTexel).rgb;
          float lM = luma(cM), lNW = luma(cNW), lNE = luma(cNE), lSW = luma(cSW), lSE = luma(cSE);
          float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
          float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
          if (lMax - lMin < max(0.05, lMax * 0.12)) return cM;
          vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
          float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
          float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
          dir = clamp(dir * rcp, vec2(-4.0), vec2(4.0)) * uTexel;
          vec3 rgbA = 0.5 * (texture2D(uScene, uv + dir * (1.0/3.0 - 0.5)).rgb + texture2D(uScene, uv + dir * (2.0/3.0 - 0.5)).rgb);
          vec3 rgbB = rgbA * 0.5 + 0.25 * (texture2D(uScene, uv + dir * -0.5).rgb + texture2D(uScene, uv + dir * 0.5).rgb);
          float lB = luma(rgbB);
          return (lB < lMin || lB > lMax) ? rgbA : rgbB;
        }

        vec2 lensDroplets(vec2 uv, float wet) {
          if (wet <= 0.01) return vec2(0.0);
          vec2 p = vec2(uv.x * uAspect, uv.y) * 9.5;
          vec2 id = floor(p);
          vec2 gv = fract(p) - 0.5;
          float rnd = hash21(id + vec2(4.7, 9.2));
          if (rnd < 0.72) return vec2(0.0);
          vec2 off = vec2(hash21(id + 1.1) - 0.5, hash21(id + 2.3) - 0.5) * 0.45;
          float rad = (0.10 + 0.16 * fract(rnd * 13.7)) * wet;
          vec2 d = gv - off;
          float dist = length(d);
          float edgeMask = smoothstep(0.18, 0.52, length(uv - 0.5));
          float drop = smoothstep(rad, rad * 0.25, dist) * edgeMask;
          return -d * drop * 0.18;
        }

        // Organic wind-whipped blowing snow crystals/wisps strictly in Alpine Squall blizzard!
        float drivingSnowLayer(vec2 uv, float t, float scale, float speed, float density, float ang) {
          vec2 p = vec2(uv.x * uAspect, uv.y);
          // Subtle swirling wind turbulence wobble so flakes never form rigid ruler-straight barcode lines!
          p.y += sin(p.x * 3.8 + t * 2.1) * 0.032;
          mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
          vec2 q = rot * p;
          q.x *= scale * 0.62;
          q.y *= scale * 1.45;
          q.x -= t * speed;
          vec2 id = floor(q);
          vec2 gv = fract(q) - 0.5;
          float h = hash21(id);
          if (h > density) return 0.0;
          float yOff = (fract(h * 19.3) - 0.5) * 0.62;
          float xOff = (fract(h * 27.7) - 0.5) * 0.25;
          float xLen = 0.05 + 0.14 * fract(h * 7.1);
          float dY = abs(gv.y - yOff);
          float dX = max(0.0, abs(gv.x - xOff) - xLen);
          float rad = 0.045 + 0.055 * fract(h * 53.1);
          float wisp = exp(-pow(length(vec2(dX * 1.8, dY * 1.6)) / rad, 2.0));
          return wisp * (0.30 + 0.65 * fract(h * 37.9));
        }

        // Crisp 5-tap upsample gather of half-res Volumetric Screen-Space God-Rays (preserves sharp bough-shadow spokes!)
        vec3 sampleGodRays(vec2 suv, float centerAlpha) {
          if (uHasGodRays < 0.5) return vec3(0.0);
          vec2 t = uTexel * 1.15;
          vec3 shafts = texture2D(uGodRays, suv).rgb * 0.48
                      + texture2D(uGodRays, clamp(suv + vec2( t.x, 0.0), 0.001, 0.999)).rgb * 0.13
                      + texture2D(uGodRays, clamp(suv + vec2(-t.x, 0.0), 0.001, 0.999)).rgb * 0.13
                      + texture2D(uGodRays, clamp(suv + vec2(0.0,  t.y), 0.001, 0.999)).rgb * 0.13
                      + texture2D(uGodRays, clamp(suv + vec2(0.0, -t.y), 0.001, 0.999)).rgb * 0.13;
          // Boost across dark spruce silhouettes & mountain ridges while preserving crisp sky headroom (zero white clip!)
          float isSkyPx = smoothstep(0.72, 0.96, centerAlpha);
          float isFgPx  = 1.0 - smoothstep(0.10, 0.42, centerAlpha);
          float pixelGain = mix(1.62, 0.26, isSkyPx) * mix(1.0, 0.45, isFgPx);
          shafts *= pixelGain;
          return shafts / (1.0 + shafts * 0.82);
        }

        // Restrained photoreal action-cam optical sun lens flare: 6-point diffraction starburst, delicate veiling glare & 3 chromatic ghost reflections!
        // Includes real 5-tap GPU alpha occlusion probe around sunUv so even 3D Norway spruce trunks & boughs flash the starburst!
        vec3 evalSunFlare(vec2 uv, vec2 sunUv, float vis, vec3 sunCol) {
          if (vis <= 0.005) return vec3(0.0);
          float gpuVis = 1.0;
          if (sunUv.x > 0.02 && sunUv.x < 0.98 && sunUv.y > 0.02 && sunUv.y < 0.98) {
            vec2 o = vec2(0.011 / uAspect, 0.011);
            float v0 = smoothstep(0.72, 0.96, texture2D(uScene, sunUv).a);
            float v1 = smoothstep(0.72, 0.96, texture2D(uScene, clamp(sunUv + vec2( o.x, 0.0), 0.001, 0.999)).a);
            float v2 = smoothstep(0.72, 0.96, texture2D(uScene, clamp(sunUv + vec2(-o.x, 0.0), 0.001, 0.999)).a);
            float v3 = smoothstep(0.72, 0.96, texture2D(uScene, clamp(sunUv + vec2(0.0,  o.y), 0.001, 0.999)).a);
            float v4 = smoothstep(0.72, 0.96, texture2D(uScene, clamp(sunUv + vec2(0.0, -o.y), 0.001, 0.999)).a);
            gpuVis = clamp((v0 * 2.0 + v1 + v2 + v3 + v4) / 6.0, 0.0, 1.0);
            if (gpuVis <= 0.01) return vec3(0.0);
          }
          vec2 asp = vec2(uAspect, 1.0);
          vec2 d = (uv - sunUv) * asp;
          float r = length(d);

          // Soft aperture corona + subtle 6-point optical diffraction starburst
          float ang = r > 1e-4 ? atan(d.y, d.x) : 0.0;
          float rays6 = pow(abs(cos(ang * 3.0 + 0.26)), 18.0) * 0.55 + pow(abs(cos(ang * 6.0)), 26.0) * 0.22;
          float star = exp(-r * 7.2) * (0.35 + 1.05 * rays6) * smoothstep(0.65, 0.0, r);
          // Delicate horizontal anamorphic polycarbonate goggle micro-streak
          float streak = exp(-abs(d.y) * 58.0) * exp(-abs(d.x) * 3.2) * 0.22;
          // Warm optical veiling glare falling softly across sunny lens quadrant
          float veil = exp(-r * 2.15) * 0.14;

          vec3 flare = sunCol * (star * 0.42 + streak * 0.48 + veil);

          // 3 ultra-subtle internal coated-glass ghost reflections along the optical axis through screen center
          vec2 axis = vec2(0.5) - sunUv;
          float g1r = length((uv - (vec2(0.5) + axis * 0.48)) * asp);
          float g1 = exp(-pow((g1r - 0.042) / 0.024, 2.0)) * 0.024 + exp(-g1r * g1r * 360.0) * 0.018;
          flare += vec3(1.05, 0.78, 0.52) * g1;

          float g2r = length((uv - (vec2(0.5) + axis * 0.96)) * asp);
          float g2 = smoothstep(0.075, 0.018, g2r) * smoothstep(0.004, 0.036, g2r) * 0.020;
          flare += vec3(0.54, 0.86, 1.15) * g2;

          float g3r = length((uv - (vec2(0.5) + axis * 1.48)) * asp);
          float g3 = exp(-pow((g3r - 0.095) / 0.036, 2.0)) * 0.014;
          flare += vec3(0.95, 0.58, 0.78) * g3;

          // Fade naturally near extreme off-screen edges
          float edgeSoft = smoothstep(-0.35, 0.08, sunUv.x) * smoothstep(1.35, 0.92, sunUv.x)
                         * smoothstep(-0.30, 0.08, sunUv.y) * smoothstep(1.30, 0.92, sunUv.y);
          return flare * vis * gpuVis * edgeSoft;
        }

        void main() {
          vec2 uv = barrelUV(vUv, uBarrel);
          vec2 dropOff = lensDroplets(uv, uLensWet);
          vec2 suv = clamp(uv + dropOff, 0.001, 0.999);

          vec2 fromCenter = suv - 0.5;
          float r2 = dot(fromCenter, fromCenter);
          float ca = (0.0012 + uSpeedFactor * 0.0020) * r2 * (uBarrel > 0.01 ? 1.0 : 0.35);

          // Alpha channel encodes 3-state MSAA mask:
          //   0.00 = foreground skier/skis/poles (SHARP!), 0.55 = rushing world/trees/terrain, 1.00 = open sky dome!
          vec4 centerRaw = texture2D(uScene, suv);
          float worldMask = smoothstep(0.10, 0.44, centerRaw.a);

          // Real 1/120s shutter velocity vector:
          //  1) Horizon-weighted ground-rush streak (distant alpine peaks stay sharp; rushing snow near ski tips streaks fast!)
          //  2) Angular camera whip-pan blur from fast mouse head turns, carving yaw, and mid-air spins!
          vec2 vpDelta = suv - uHorizonUV;
          float groundW = mix(0.08, 1.0, smoothstep(uHorizonUV.y + 0.14, uHorizonUV.y - 0.56, suv.y));
          float periph = smoothstep(0.05, 0.50, length(vpDelta));
          vec2 radialVec = vpDelta * (uSpeedFactor * 0.032 * groundW * (0.28 + 0.72 * periph));
          vec2 rollVec = vec2(-(suv.y - 0.5), suv.x - 0.5) * uRollVel;
          vec2 blurVec = (radialVec + uAngVel + rollVec) * worldMask;
          float blurMag = length(blurVec);
          if (blurMag > 0.048) blurVec *= (0.048 / blurMag);

          vec3 baseAA = sampleFXAA(suv);
          vec3 col;
          if (blurMag > 0.0014 && worldMask > 0.08) {
            vec3 acc = baseAA;
            float wSum = 1.0;
            // Subtle deterministic per-pixel jitter prevents 9-tap stepping/ghosting bands on high-contrast pine trees!
            float j = (hash21(gl_FragCoord.xy) - 0.5) * 0.20;
            for (int i = -4; i <= 4; i++) {
              if (i == 0) continue;
              float fi = (float(i) + j) / 4.0;
              vec2 buv = clamp(suv + blurVec * fi, 0.001, 0.999);
              vec4 tap = texture2D(uScene, buv);
              // Reject taps hitting foreground skis/gloves (a = 0.0) while accepting world (0.55) & sky (1.0)!
              float tw = smoothstep(0.14, 0.46, tap.a) * (1.0 - abs(fi) * 0.35);
              acc += tap.rgb * tw;
              wSum += tw;
            }
            vec3 blurred = acc / max(wSum, 0.001);
            // Preserve slight chromatic aberration on extreme corners
            blurred.r = mix(blurred.r, texture2D(uScene, clamp(suv + fromCenter * ca, 0.0, 1.0)).r, 0.25);
            blurred.b = mix(blurred.b, texture2D(uScene, clamp(suv - fromCenter * ca, 0.0, 1.0)).b, 0.25);
            col = mix(baseAA, blurred, worldMask);
          } else {
            col.r = mix(baseAA.r, texture2D(uScene, clamp(suv + fromCenter * ca, 0.0, 1.0)).r, 0.50);
            col.g = baseAA.g;
            col.b = mix(baseAA.b, texture2D(uScene, clamp(suv - fromCenter * ca, 0.0, 1.0)).b, 0.50);
          }

          col += texture2D(uBloom, suv).rgb * uBloomStrength;
          col += sampleGodRays(suv, centerRaw.a);
          col += evalSunFlare(suv, uSunUV, uSunVis, uSunColor);

          // Driving storm snow gusts (3 parallax layers with varied swirl angles — organic blizzard feel!)
          if (uStormStreaks > 0.02) {
            float s1 = drivingSnowLayer(vUv, uTime + 11.0, 11.0, 11.0, 0.24, -0.34);
            float s2 = drivingSnowLayer(vUv, uTime + 47.0, 21.0, 17.0, 0.30, -0.26);
            float s3 = drivingSnowLayer(vUv, uTime + 83.0, 38.0, 24.0, 0.36, -0.41);
            float snow = clamp((s1 * 0.48 + s2 * 0.38 + s3 * 0.28) * uStormStreaks, 0.0, 0.85);
            col = mix(col, vec3(0.92, 0.96, 1.02), snow * 0.78);
          }

          // Subtle peripheral coldsmoke powder mist during deep slashes / landings / wipeouts
          // (keeps center sightline & dark foreground skis razor-clear — never bleaches whole screen white!)
          if (uFaceShot > 0.005) {
            vec2 dv = vUv - 0.5;
            float r = length(dv);
            float rimMask = smoothstep(0.28, 0.74, r);
            if (rimMask > 0.001) {
              float ang = atan(dv.y, dv.x);
              float wisp = 0.58 + 0.42 * sin(ang * 5.0 + uTime * 3.8 + r * 6.5) * cos(ang * 3.0 - uTime * 2.4);
              float fgKeep = mix(0.35, 1.0, smoothstep(0.10, 0.42, centerRaw.a));
              float wash = uFaceShot * rimMask * (0.55 + 0.45 * wisp) * 0.36 * fgKeep;
              col = mix(col, vec3(0.90, 0.94, 1.00), clamp(wash, 0.0, 0.28));
            }
          }

          // Subtle pulsing high-altitude breath fog along lower goggle rim when pausing after a hard pitch!
          if (uBreath > 0.02) {
            float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
            float lowMask = smoothstep(0.26, 0.0, vUv.y) * smoothstep(0.58, 0.14, abs(vUv.x - 0.5));
            col = mix(col, vec3(0.84, 0.90, 0.96), lowMask * uBreath * pulse * 0.14);
          }

          if (uLensWet > 0.02) {
            // Optical droplets in lensDroplets() convey wet lens cleanly; keep edge sheen whisper-subtle (zero milky veil!)
            float rim = smoothstep(0.48, 0.78, length(vUv - 0.5)) * uLensWet * 0.04;
            col = mix(col, vec3(0.86, 0.92, 0.99), rim);
          }

          float vig = 1.0 - smoothstep(0.36, 0.88, length(vUv - 0.5)) * (uBarrel > 0.01 ? 0.22 : 0.13);
          col = acesFilm(col * uExposure * vig);
          col = pow(col, vec3(1.0 / 2.2));
          float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
          col = clamp(col + dither, 0.0, 1.0);
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.compScene=new ko,this.compScene.add(new K(p,this.compMat))}setMSAA(e){let t=Math.max(0,Math.min(this.maxHardwareSamples||0,e|0));if(t===this.msaaSamples)return;this.msaaSamples=t;let n=this.sceneRT;this.sceneRT=new qe(this.width,this.height,{type:this.rtType,format:m,minFilter:o,magFilter:o,depthBuffer:!0,stencilBuffer:!1,samples:this.msaaSamples}),n&&n.dispose()}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.sceneRT.setSize(this.width,this.height);let n=Math.max(1,this.width>>1),r=Math.max(1,this.height>>1);this.bloomA.setSize(n,r),this.bloomB.setSize(n,r),this.godRayRT.setSize(n,r),this.brightMat.uniforms.uTexel.value.set(1/this.width,1/this.height),this.blurVMat.uniforms.uTexel.value.set(1/n,1/r),this.godRayMat.uniforms.uAspect.value=this.width/this.height,this.compMat.uniforms.uTexel.value.set(1/this.width,1/this.height),this.compMat.uniforms.uAspect.value=this.width/this.height}render(e,t,n){this.renderer.setRenderTarget(this.sceneRT),this.renderer.render(e,t);let r=!n.skipBloom&&(n.bloomStrength??.22)>.005;r&&(this.brightMat.uniforms.uScene.value=this.sceneRT.texture,this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.brightScene,this.orthoCam),this.blurVMat.uniforms.uSrc.value=this.bloomA.texture,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.blurVScene,this.orthoCam));let i=n.godRayVis??0,a=n.godRayStrength??.55,o=!n.skipGodRays&&i>.005&&a>.005;if(o){let e=this.godRayMat.uniforms;e.uScene.value=this.sceneRT.texture,n.sunUV&&e.uSunUV.value.set(n.sunUV.x,n.sunUV.y),n.sunColor&&e.uSunColor.value.copy(n.sunColor),e.uGodRayVis.value=i,e.uGodRayStrength.value=a,this.renderer.setRenderTarget(this.godRayRT),this.renderer.render(this.godRayScene,this.orthoCam)}let s=this.compMat.uniforms;s.uScene.value=this.sceneRT.texture,s.uBloom.value=this.bloomB.texture,s.uGodRays.value=this.godRayRT.texture,s.uHasGodRays.value=+!!o,s.uExposure.value=n.exposure,s.uBloomStrength.value=r?n.bloomStrength??.22:0,s.uBarrel.value=n.barrel??.055;let c=!n.disableMotionBlur;s.uSpeedFactor.value=c?n.speedFactor??0:0,c&&n.angVel?s.uAngVel.value.set(n.angVel.x,n.angVel.y):s.uAngVel.value.set(0,0),s.uRollVel.value=c?n.rollVel??0:0,n.horizonUV?s.uHorizonUV.value.set(n.horizonUV.x,n.horizonUV.y):s.uHorizonUV.value.set(.5,.55),n.sunUV&&s.uSunUV.value.set(n.sunUV.x,n.sunUV.y),s.uSunVis.value=n.sunVis??0,s.uGodRayVis.value=n.godRayVis??0,s.uGodRayStrength.value=n.godRayStrength??.55,n.sunColor&&s.uSunColor.value.copy(n.sunColor),s.uFaceShot.value=n.faceShot??0,s.uLensWet.value=n.lensWet??0,s.uBreath.value=n.breath??0,s.uStormStreaks.value=n.stormStreaks??0,s.uTime.value=n.time??0,this.renderer.setRenderTarget(null),this.renderer.render(this.compScene,this.orthoCam)}},Fl=class{constructor(){this.ctx=null,this.enabled=!1,this.muted=!1,this.volume=1,this.master=null,this.noiseBuf=null,this.nodes={},this._nextCreakTime=12,this._breathPhase=0}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);let n=t.sampleRate*3,r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;a=.997*a+t*.029,o=.985*o+t*.032,s=.95*s+t*.048,i[e]=Math.max(-1,Math.min(1,(a+o+s+t*.16)*1.4))}this.noiseBuf=r;let c=(e,n,i)=>{let a=t.createBufferSource();a.buffer=r,a.loop=!0;let o=t.createBiquadFilter();o.type=e,o.frequency.value=n,o.Q.value=i;let s=t.createStereoPanner(),c=t.createGain();return c.gain.value=1e-4,a.connect(o),o.connect(s),s.connect(c),c.connect(this.master),a.start(),{src:a,flt:o,pan:s,gain:c}};this.nodes.wind=c(`bandpass`,260,.9),this.nodes.windHi=c(`highpass`,1400,.7),this.nodes.powder=c(`lowpass`,620,.7),this.nodes.carve=c(`bandpass`,1850,1.4),this.nodes.ice=c(`bandpass`,3600,3.8),this.nodes.sluff=c(`bandpass`,920,.8),this.nodes.breath=c(`bandpass`,720,1.8),this.nodes.avySub=c(`lowpass`,115,1.1),this.nodes.avyMid=c(`bandpass`,380,.75),this.nodes.jacketSpray=c(`bandpass`,2400,1.1)}unlock(){this.init(),this.ctx&&(this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.enabled=!0,!this.muted&&this.master&&this.master.gain.setTargetAtTime(.68*this.volume,this.ctx.currentTime,.15))}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),this.volume===0?this.muted=!0:this.muted&&this.volume>0&&(this.muted=!1),this.ctx&&this.master&&(this.ctx.state===`suspended`&&this.volume>0&&this.ctx.resume().catch(()=>{}),this.master.gain.setTargetAtTime(this.muted?0:.68*this.volume,this.ctx.currentTime,.06))}toggleMute(){return this.init(),this.ctx?(this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.enabled=!0,this.muted=!this.muted,!this.muted&&this.volume<=.01&&(this.volume=.75),this.master.gain.setTargetAtTime(this.muted?0:.68*this.volume,this.ctx.currentTime,.1),!this.muted):!1}playImpact(e=.6,t=!0,n=!1){if(!this.ctx||!this.enabled||this.muted)return;let r=this.ctx.currentTime,i=this.ctx.createOscillator();i.type=`sine`,i.frequency.setValueAtTime(n?95:t?76:118,r),i.frequency.exponentialRampToValueAtTime(28,r+(n?.38:.22));let a=this.ctx.createGain();a.gain.setValueAtTime(Math.min(.65,.18+e*.35),r),a.gain.exponentialRampToValueAtTime(.001,r+(n?.42:.25)),i.connect(a),a.connect(this.master),i.start(r),i.stop(r+.45);let o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;let s=this.ctx.createBiquadFilter();s.type=t?`lowpass`:`bandpass`,s.frequency.value=t?950:2100;let c=this.ctx.createGain();c.gain.setValueAtTime(Math.min(.55,.14+e*.32),r),c.gain.exponentialRampToValueAtTime(.001,r+(n?.85:.42)),o.connect(s),s.connect(c),c.connect(this.master),o.start(r,Math.random()*1.5,.9)}playPop(e=.5){if(!this.ctx||!this.enabled||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuf;let r=this.ctx.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(650,t),r.frequency.exponentialRampToValueAtTime(1900,t+.14);let i=this.ctx.createGain();i.gain.setValueAtTime(.14+e*.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(r),r.connect(i),i.connect(this.master),n.start(t,Math.random(),.2);let a=this.ctx.createOscillator();a.type=`triangle`,a.frequency.setValueAtTime(1950+e*550,t),a.frequency.exponentialRampToValueAtTime(420,t+.038);let o=this.ctx.createGain();o.gain.setValueAtTime(.11+e*.1,t),o.gain.exponentialRampToValueAtTime(8e-4,t+.042),a.connect(o),o.connect(this.master),a.start(t),a.stop(t+.048)}playAvalancheCrack(){if(!this.ctx||!this.enabled||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type=`sine`,t.frequency.setValueAtTime(64,e),t.frequency.exponentialRampToValueAtTime(22,e+.95);let n=this.ctx.createGain();n.gain.setValueAtTime(.75,e),n.gain.exponentialRampToValueAtTime(.001,e+1.15),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+1.2);let r=this.ctx.createBufferSource();r.buffer=this.noiseBuf;let i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.setValueAtTime(280,e),i.Q.value=.6;let a=this.ctx.createGain();a.gain.setValueAtTime(.55,e),a.gain.exponentialRampToValueAtTime(.001,e+1.4),r.connect(i),i.connect(a),a.connect(this.master),r.start(e,.2,1.5)}playPolePlant(e=1,t=.7,n=!0){if(!this.ctx||!this.enabled||this.muted)return;let r=this.ctx.currentTime,i=this.ctx.createStereoPanner();i.pan.value=Math.max(-.75,Math.min(.75,e*.56)),i.connect(this.master);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;let o=this.ctx.createBiquadFilter();o.type=`bandpass`,o.frequency.setValueAtTime(n?720:1650,r),o.frequency.exponentialRampToValueAtTime(n?260:620,r+.085),o.Q.value=n?1:2.2;let s=this.ctx.createGain();s.gain.setValueAtTime(Math.min(.32,.09+t*.14),r),s.gain.exponentialRampToValueAtTime(.001,r+.095),a.connect(o),o.connect(s),s.connect(i),a.start(r,Math.random()*1.8,.12);let c=this.ctx.createOscillator();c.type=`triangle`,c.frequency.setValueAtTime(n?640:1480,r),c.frequency.exponentialRampToValueAtTime(140,r+.03);let l=this.ctx.createGain();l.gain.setValueAtTime(.04+t*(n?.045:.09),r),l.gain.exponentialRampToValueAtTime(8e-4,r+.034),c.connect(l),l.connect(i),c.start(r),c.stop(r+.04)}playTreeWhoosh(e=.7,t=.7,n=18){if(!this.ctx||!this.enabled||this.muted)return;let r=this.ctx.currentTime,i=Math.min(1.5,Math.max(.35,n/20)),a=Math.max(.18,Math.min(.46,.44-i*.16)),o=this.ctx.createStereoPanner();o.pan.setValueAtTime(Math.max(-.92,Math.min(.92,e*.85)),r),o.pan.linearRampToValueAtTime(Math.max(-.92,Math.min(.92,e*.35)),r+a),o.connect(this.master);let s=this.ctx.createBufferSource();s.buffer=this.noiseBuf;let c=this.ctx.createBiquadFilter();c.type=`bandpass`;let l=760+i*640;c.frequency.setValueAtTime(l,r),c.frequency.exponentialRampToValueAtTime(195,r+a),c.Q.value=1.65;let u=this.ctx.createGain(),d=Math.min(.42,(.09+t*.26)*i);u.gain.setValueAtTime(.001,r),u.gain.linearRampToValueAtTime(d,r+a*.28),u.gain.exponentialRampToValueAtTime(8e-4,r+a),s.connect(c),c.connect(u),u.connect(o),s.start(r,Math.random()*1.5,a+.04)}playBootCreak(e=.5){if(!this.ctx||!this.enabled||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type=`sawtooth`,n.frequency.setValueAtTime(155+Math.random()*40,t),n.frequency.linearRampToValueAtTime(118+Math.random()*25,t+.14);let r=this.ctx.createBiquadFilter();r.type=`bandpass`,r.frequency.value=460,r.Q.value=6.5;let i=this.ctx.createGain();i.gain.setValueAtTime(8e-4,t),i.gain.linearRampToValueAtTime(.032*Math.min(1,e),t+.04),i.gain.exponentialRampToValueAtTime(6e-4,t+.16),n.connect(r),r.connect(i),i.connect(this.master),n.start(t),n.stop(t+.18)}_playGlacierCreak(){if(!this.ctx||!this.enabled||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createStereoPanner();t.pan.value=(Math.random()-.5)*1.4,t.connect(this.master);let n=this.ctx.createOscillator();n.type=`sawtooth`;let r=48+Math.random()*44;n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*.52,e+1.45);let i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.value=210+Math.random()*240,i.Q.value=4.2;let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.085,e+.14),a.gain.exponentialRampToValueAtTime(8e-4,e+1.75),n.connect(i),i.connect(a),a.connect(t),n.start(e),n.stop(e+1.85)}update(e,t,n=null,r=.016){if(!this.ctx||!this.enabled||this.muted)return;let i=this.ctx.currentTime,a=e.speed,o=a*3.6,s=+(t.id===`storm`),c=Math.max(.08,Math.min(.45,(e.y-1600)/3600))+s*.35,l=Math.min(1,o/105),u=(.04+c*.12+l*l*.42)*(e.grounded?1:1.32);this.nodes.wind.flt.frequency.setTargetAtTime(180+l*720+(e.grounded?0:160),i,.08),this.nodes.wind.gain.gain.setTargetAtTime(u,i,.08),this.nodes.windHi.gain.gain.setTargetAtTime(l*l*(e.grounded?.06:.15)+s*.05,i,.08);let d=Math.abs(Math.sin(e.slipAngle)),f=e.sideslip||0,p=e.washOut||0,m=Math.min(1,Math.abs(e.edgeAngle)),h=Math.max(-.78,Math.min(.78,-e.edgeAngle*.78)),g=e.surface.id,_=e.grounded&&!e.crashed?Math.min(1,a/15):0,v=_*(.24+d*1.15+f*.72+m*.42),y=g===`powder`?v*.44:g===`packed`||g===`corn`?v*.14:1e-4,b=g===`packed`||g===`corn`||g===`crust`?v*.34:g===`powder`?v*.12:v*.2,x=g===`ice`||g===`granite`?v*.4+p*.24:g===`crust`?v*.15+p*.18:p*.14,S=e.grounded?.05:.025;this.nodes.powder.gain.gain.setTargetAtTime(Math.max(1e-4,y),i,S),this.nodes.powder.flt.frequency.setTargetAtTime(380+_*520+d*300,i,.06),this.nodes.powder.pan.pan.setTargetAtTime(h,i,.05),this.nodes.carve.gain.gain.setTargetAtTime(Math.max(1e-4,b),i,S),this.nodes.carve.flt.frequency.setTargetAtTime(1400+o*16+d*700,i,.06),this.nodes.carve.pan.pan.setTargetAtTime(h,i,.05),this.nodes.ice.gain.gain.setTargetAtTime(Math.max(1e-4,x),i,S),this.nodes.ice.flt.frequency.setTargetAtTime(g===`granite`?2400:3400+o*14,i,.05),this.nodes.ice.pan.pan.setTargetAtTime(h,i,.05),this.nodes.sluff.gain.gain.setTargetAtTime(Math.max(1e-4,e.sluffTrigger*.14),i,.25),this._breathPhase+=r*(2.2+e.breathing*1.4);let C=Math.max(0,1-o/18),w=e.breathing>.15?(e.breathing-.15)*C:0,T=Math.sin(this._breathPhase),E=Math.abs(T)**1.6,D=T>0?820:520;this.nodes.breath.flt.frequency.setTargetAtTime(D,i,.08),this.nodes.breath.gain.gain.setTargetAtTime(Math.max(1e-4,w*E*.16),i,.08),this._nextCreakTime-=r,this._nextCreakTime<=0&&(e.y>2750&&o<22&&(!n||!n.active)&&this._playGlacierCreak(),this._nextCreakTime=11+Math.random()*14);let O=n&&n.active?n.proximity:0;this.nodes.avySub.gain.gain.setTargetAtTime(Math.max(1e-4,O*.62),i,.16),this.nodes.avyMid.gain.gain.setTargetAtTime(Math.max(1e-4,O*.36),i,.16),this.nodes.avyMid.flt.frequency.setTargetAtTime(260+O*380,i,.16);let k=Math.max(e.faceShotIntensity||0,(e.bowWave||0)*.55);this.nodes.jacketSpray.gain.gain.setTargetAtTime(Math.max(1e-4,k*.19),i,.06),this.nodes.jacketSpray.flt.frequency.setTargetAtTime(1950+k*1350,i,.06)}},Il=new URLSearchParams(window.location.search),Ll=document.getElementById(`viewport`),J={loader:document.getElementById(`loader`),loaderMsg:document.getElementById(`loaderMsg`),hud:document.getElementById(`hud`),speedVal:document.getElementById(`speedVal`),altVal:document.getElementById(`altVal`),slopeVal:document.getElementById(`slopeVal`),edgeVal:document.getElementById(`edgeVal`),dropVal:document.getElementById(`dropVal`),fallArrowGroup:document.getElementById(`fallArrowGroup`),surfaceChip:document.getElementById(`surfaceChip`),stanceChip:document.getElementById(`stanceChip`),switchChip:document.getElementById(`switchChip`),airBadge:document.getElementById(`airBadge`),avyBanner:document.getElementById(`avyBanner`),avyDetail:document.getElementById(`avyDetail`),modeBanner:document.getElementById(`modeBanner`),modeTitle:document.getElementById(`modeTitle`),modeSub:document.getElementById(`modeSub`),replayBar:document.getElementById(`replayBar`),replayFill:document.getElementById(`replayFill`),trickToast:document.getElementById(`trickToast`),crashBanner:document.getElementById(`crashBanner`),crashReason:document.getElementById(`crashReason`),zoneName:document.getElementById(`zoneName`),lightName:document.getElementById(`lightName`),camName:document.getElementById(`camName`),fpsVal:document.getElementById(`fpsVal`),popBar:document.getElementById(`popBar`),popFill:document.getElementById(`popFill`),compassRibbon:document.getElementById(`compassRibbon`),controlsHint:document.getElementById(`controlsHint`),dropMenu:document.getElementById(`dropMenu`),btnSound:document.getElementById(`btnSound`),btnCam:document.getElementById(`btnCam`),btnLight:document.getElementById(`btnLight`),btnScout:document.getElementById(`btnScout`),btnReplay:document.getElementById(`btnReplay`),btnAvyToggle:document.getElementById(`btnAvyToggle`),btnAvy:document.getElementById(`btnAvy`),btnHeadSteer:document.getElementById(`btnHeadSteer`),btnReset:document.getElementById(`btnReset`),btnHelp:document.getElementById(`btnHelp`),btnSettings:document.getElementById(`btnSettings`),btnSettingsClose:document.getElementById(`btnSettingsClose`),btnSettingsReset:document.getElementById(`btnSettingsReset`),settingsPanel:document.getElementById(`settingsPanel`),qualGroup:document.getElementById(`qualGroup`),setQualLabel:document.getElementById(`setQualLabel`),setQualDetail:document.getElementById(`setQualDetail`),setVolSlider:document.getElementById(`setVolSlider`),setVolVal:document.getElementById(`setVolVal`),setSensSlider:document.getElementById(`setSensSlider`),setSensVal:document.getElementById(`setSensVal`),setInvertY:document.getElementById(`setInvertY`),setMotionBlur:document.getElementById(`setMotionBlur`),setSmoothCarve:document.getElementById(`setSmoothCarve`),setAvalanches:document.getElementById(`setAvalanches`),setGamepadStatus:document.getElementById(`setGamepadStatus`),fpsChip:document.getElementById(`fpsChip`),lockHint:document.getElementById(`lockHint`),startOverlay:document.getElementById(`startOverlay`),rawRecPill:document.getElementById(`rawRecPill`),rawRecTime:document.getElementById(`rawRecTime`),rawRecMeta:document.getElementById(`rawRecMeta`)},Rl=Il.get(`autoCapture`)===`1`;function zl(e,t){let n=document.getElementById(`webglFallbackBanner`);if(!n){n=document.createElement(`div`),n.id=`webglFallbackBanner`,n.setAttribute(`role`,`alert`),n.setAttribute(`aria-live`,`assertive`),Object.assign(n.style,{position:`fixed`,inset:`0`,zIndex:`9999`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`24px`,background:`rgba(8, 14, 26, 0.92)`,color:`#f1f5f9`,fontFamily:`system-ui, -apple-system, sans-serif`,textAlign:`center`});let e=document.createElement(`div`);Object.assign(e.style,{maxWidth:`420px`,padding:`24px 28px`,borderRadius:`14px`,background:`rgba(15, 23, 42, 0.95)`,border:`1px solid rgba(148, 163, 184, 0.28)`,boxShadow:`0 20px 50px rgba(0, 0, 0, 0.5)`});let t=document.createElement(`h2`);t.id=`webglFallbackTitle`,Object.assign(t.style,{margin:`0 0 8px`,fontSize:`18px`,fontWeight:`700`});let r=document.createElement(`p`);r.id=`webglFallbackDetail`,Object.assign(r.style,{margin:`0`,fontSize:`14px`,lineHeight:`1.5`,color:`#cbd5e1`}),e.append(t,r),n.appendChild(e),document.body.appendChild(n)}let r=document.getElementById(`webglFallbackTitle`),i=document.getElementById(`webglFallbackDetail`);r&&(r.textContent=e),i&&(i.textContent=t),n.style.display=`flex`,J.loader&&(J.loader.style.display=`none`)}var Bl=Ll?.getContext(`webgl2`,{antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:Rl});if(!Bl)throw zl(`WebGL2 Required`,`Chamonix Ski Sim requires a browser and GPU with WebGL2 enabled. Please enable hardware acceleration or try a supported browser.`),Error(`WebGL2 context unavailable`);var Vl;try{Vl=new Do({canvas:Ll,context:Bl,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:Rl})}catch(e){throw zl(`Graphics Initialization Failed`,`Unable to initialize the WebGL2 3D renderer on this device. Please reload or check browser hardware acceleration.`),e}Ll.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),zl(`Graphics Context Lost`,`The WebGL2 graphics context was interrupted. Waiting for GPU recovery—if it does not resume, please reload the page.`)}),Ll.addEventListener(`webglcontextrestored`,()=>{let e=document.getElementById(`webglFallbackBanner`);e&&(e.style.display=`none`)});var Hl=Rl?1:Math.min(2,Math.max(1,window.devicePixelRatio||1));Vl.setPixelRatio(Hl),Vl.setSize(window.innerWidth,window.innerHeight,!1),Vl.outputColorSpace=O,Vl.shadowMap.enabled=!0,Vl.shadowMap.type=2;var Ul=new ko,Y=new lr(86,window.innerWidth/window.innerHeight,.09,52e3),Wl=new oc(16773336,2.15);Wl.castShadow=!0,Wl.shadow.mapSize.set(1024,1024),Wl.shadow.camera.near=1,Wl.shadow.camera.far=62,Wl.shadow.camera.left=-3.6,Wl.shadow.camera.right=3.6,Wl.shadow.camera.top=3.6,Wl.shadow.camera.bottom=-3.6,Wl.shadow.bias=-45e-5,Wl.shadow.normalBias=.015,Ul.add(Wl),Ul.add(Wl.target);var Gl=new ec(4881888,8821688,.64);Ul.add(Gl);var Kl,ql,Jl,Yl,Xl,X,Zl,Z,Ql,$l,eu=0,tu=0,nu=[{id:`gopro`,label:`HELMET POV`},{id:`chesty`,label:`CHESTY CAM`},{id:`clean`,label:`VISOR POV`}],ru=0,Q=0,iu=0,au=1/120,ou=0,su=.72,cu=Il.get(`hud`),lu=cu===`0`?2:+(cu===`raw`),uu=lu===0,du=0,fu=0,pu=60,mu=!1,hu=null,gu=null,_u=0,vu=!1,yu=Il.has(`autostart`)||Il.has(`zone`)||Il.has(`cam`)||Il.has(`light`)||Il.has(`demo`),bu=!1,xu=0,Su=11.5,Cu=!1,wu=0,Tu=null,Eu=``,Du=-99,Ou=`chamonix_ski_settings_v1`,ku={quality:`auto`,volume:1,lookSens:1,invertY:!1,motionBlur:!0,smoothCarve:!1,avalanches:!0},$={...ku},Au=!1,ju=0,Mu=!1,Nu=!1,Pu=0,Fu=0,Iu=0,Lu=0;function Ru(){try{let e=window.localStorage&&window.localStorage.getItem(Ou);if(e){let t=JSON.parse(e);t&&typeof t==`object`&&([`auto`,`high`,`med`,`low`].includes(t.quality)&&($.quality=t.quality),typeof t.volume==`number`&&($.volume=B.clamp(t.volume,0,1)),typeof t.lookSens==`number`&&($.lookSens=B.clamp(t.lookSens,.4,2.2)),typeof t.invertY==`boolean`&&($.invertY=t.invertY),typeof t.motionBlur==`boolean`&&($.motionBlur=t.motionBlur),typeof t.smoothCarve==`boolean`&&($.smoothCarve=t.smoothCarve),typeof t.avalanches==`boolean`&&($.avalanches=t.avalanches))}}catch{}let e=(Il.get(`quality`)||``).toLowerCase();[`auto`,`high`,`med`,`low`].includes(e)&&($.quality=e);let t=(Il.get(`avy`)??Il.get(`avalanches`)??``).toLowerCase();t===`0`||t===`false`||t===`off`?$.avalanches=!1:(t===`1`||t===`true`||t===`on`)&&($.avalanches=!0)}function zu(){try{window.localStorage&&window.localStorage.setItem(Ou,JSON.stringify($))}catch{}}function Bu(e,t=!0){ju=B.clamp(e|0,0,2);let n=Rl?1:Math.min(2,Math.max(1,window.devicePixelRatio||1)),r=n,i=Ql?Ql.maxHardwareSamples:4;Nu=!1,Mu=!1,ju===1?(r=Math.max(.75,Math.min(1.15,n*.78)),i=0):ju===2&&(r=Math.max(.62,Math.min(.76,n*.65)),i=0,Nu=!0,Mu=!0),Hl=r;let a=window.innerWidth,o=window.innerHeight,s=Math.max(1,Math.round(a*Hl)),c=Math.max(1,Math.round(o*Hl));Vl.setPixelRatio(Hl),Vl.setSize(a,o,!1),Ql&&(Ql.setMSAA(i),Ql.resize(s,c)),J.fpsChip&&J.fpsChip.classList.toggle(`adapted`,$.quality===`auto`&&ju>0),Uu(),t||Zu(`AUTO QUALITY → ${[`HIGH`,`MEDIUM`,`LOW`][ju]} (${s}×${c})`,2.6)}function Vu(e){[`auto`,`high`,`med`,`low`].includes(e)&&($.quality=e,Iu=0,Lu=0,Bu(e===`high`?0:e===`med`?1:e===`low`?2:0,!0),zu())}function Hu(e=null){if(Au=e===null?!Au:!!e,J.settingsPanel&&J.settingsPanel.classList.toggle(`open`,Au),J.btnSettings&&J.btnSettings.classList.toggle(`active`,Au),Au&&document.pointerLockElement===Ll&&document.exitPointerLock)try{document.exitPointerLock()}catch{}}function Uu(){let e=[`HIGH`,`MED`,`LOW`],t=Math.max(1,Math.round(window.innerWidth*Hl)),n=Math.max(1,Math.round(window.innerHeight*Hl)),r=Ql&&Ql.msaaSamples>0?`${Ql.msaaSamples}× MSAA`:`FXAA`,i=Nu?`Fast Optics`:`God-Rays + Bloom`;J.setQualLabel&&(J.setQualLabel.textContent=$.quality===`auto`?`AUTO (${e[ju]})`:e[ju]),J.setQualDetail&&(J.setQualDetail.textContent=`${t}×${n} · ${r} · ${i}`),J.qualGroup&&J.qualGroup.querySelectorAll(`.seg-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.q===$.quality)}),J.setVolSlider&&(J.setVolSlider.value=String(Math.round($.volume*100))),J.setVolVal&&(J.setVolVal.textContent=`${Math.round($.volume*100)}%`),J.setSensSlider&&(J.setSensSlider.value=String(Math.round($.lookSens*100))),J.setSensVal&&(J.setSensVal.textContent=`${$.lookSens.toFixed(1)}×`),J.setInvertY&&(J.setInvertY.textContent=$.invertY?`ON`:`OFF`,J.setInvertY.classList.toggle(`on`,$.invertY)),J.setMotionBlur&&(J.setMotionBlur.textContent=$.motionBlur?`ON`:`OFF`,J.setMotionBlur.classList.toggle(`on`,$.motionBlur)),J.setSmoothCarve&&(J.setSmoothCarve.textContent=$.smoothCarve?`SMOOTH`:`DIRECT`,J.setSmoothCarve.classList.toggle(`on`,$.smoothCarve)),J.setAvalanches&&(J.setAvalanches.textContent=$.avalanches?`ON`:`OFF`,J.setAvalanches.classList.toggle(`on`,$.avalanches)),J.btnAvyToggle&&(J.btnAvyToggle.textContent=$.avalanches?`AVY: ON`:`AVY: OFF`,J.btnAvyToggle.classList.toggle(`on`,$.avalanches),J.btnAvyToggle.classList.toggle(`off`,!$.avalanches)),J.btnAvy&&(J.btnAvy.classList.toggle(`avy-off`,!$.avalanches),$.avalanches||J.btnAvy.classList.remove(`active`))}function Wu(e,t=!1){$.avalanches=!!e,Z&&Z.setAvalanchesEnabled($.avalanches),$.avalanches||(X&&X.clearAvalanchePuffs(),J.avyBanner&&J.avyBanner.classList.remove(`show`),J.btnAvy&&J.btnAvy.classList.remove(`active`)),Uu(),zu(),t&&Zu($.avalanches?`AVALANCHES ENABLED`:`AVALANCHES OFF`,2)}var Gu={};function Ku(){if(!J.setGamepadStatus)return;let e=null;try{let t=navigator.getGamepads?navigator.getGamepads():[];for(let n=0;n<t.length;n++)if(t[n]&&t[n].connected){e=t[n];break}}catch{}if(e){let t=(e.id||`Controller`).split(`(`)[0].trim().slice(0,24);J.setGamepadStatus.textContent=`GAMEPAD: ${t.toUpperCase()}`,J.setGamepadStatus.classList.add(`connected`)}else J.setGamepadStatus.textContent=`GAMEPAD: NONE DETECTED`,J.setGamepadStatus.classList.remove(`connected`)}function qu(e,t=.12){let n=Math.abs(e);if(n<=t)return 0;let r=(n-t)/(1-t);return Math.sign(e)*(r*.45+r*r*r*.55)}function Ju(e){if(!Z)return;let t=null;try{let e=navigator.getGamepads?navigator.getGamepads():[];for(let n=0;n<e.length;n++)if(e[n]&&e[n].connected){t=e[n];break}}catch{return}if(!t){Z.gamepadSteer=0,Z.gamepadFore=0,Z.gamepadBrake=0,Z.gamepadCork=0,Z.gamepadJump=!1,Z.gamepadGrab=!1;return}let n=qu(t.axes[0]||0,.1),r=qu(t.axes[1]||0,.12),i=qu(t.axes[2]||0,.13),a=qu(t.axes[3]||0,.13),o=e=>!!(t.buttons[e]&&(t.buttons[e].pressed||t.buttons[e].value>.35)),s=e=>t.buttons[e]?t.buttons[e].value:0,c=e=>{let t=o(e),n=!!Gu[e];return Gu[e]=t,t&&!n};if(!yu&&(Math.abs(n)>.25||Math.abs(r)>.25||o(0)||o(7))&&($l.unlock(),yu=!0,J.startOverlay.classList.add(`hidden`),Z.triggerPoleStroke(0,Q,.85)),Z.gamepadSteer=n,Z.gamepadFore=-r,Z.gamepadBrake=s(6)>.08?s(6):0,Z.gamepadJump=o(0)||s(7)>.35,Z.gamepadGrab=o(1),Z.gamepadCork=+!!o(5)-!!o(4),(Math.abs(i)>0||Math.abs(a)>0)&&yu&&!bu&&!Cu&&!gd){let t=$.invertY?1:-1;Z.addHeadLookDelta(i*2.5*$.lookSens*e,a*1.9*$.lookSens*t*e)}c(3)&&(nd(),td(ru+1)),c(2)&&Z.state.grounded&&!Z.state.crashed&&Z.toggleSwitch(Q,!1)&&($l.playPop(.45),Zu(Z.state.isSwitch?`SWITCH STANCE (FAKIE · VIEW FLIPPED 180°)`:`FORWARD STANCE`,1.8)),c(12)&&ed(eu+1),c(14)&&ad(tu-1),c(15)&&ad(tu+1),c(9)&&(bu||Cu?nd():Z.state.crashed?Z.standUpHere():ad(tu)),c(8)&&Hu()}var Yu={};Object.values(Cc).forEach(e=>{Yu[e.id]=e});var Xu={x:0,y:0,z:0,terrainY:0,normal:new U(0,1,0),quat:new Xe,yaw:0,edgeAngle:0,crouch:0,foreAft:0,slipAngle:0,turnLead:0,shiftyAngle:0,landImpact:0,grabbing:!1,speed:0,grounded:!0,crashed:!1,isSwitch:!1,slopeDeg:0,surface:Cc.POWDER,sprayRate:0,polePlantL:0,polePlantR:0,skatePhase:0,skatePush:0,insideUnweight:0,scissorSpread:0,bowWave:0};function Zu(e,t=2.6){Eu=e,Du=Q+t}function Qu(e){lu=(e%3+3)%3,uu=lu===0,J.hud.classList.toggle(`hidden`,lu!==0),J.rawRecPill&&J.rawRecPill.classList.toggle(`show`,lu===1)}function $u(e){Qu(e===`raw`||e===1?1:e===`hidden`||e===2||e===!1?2:0)}function ed(e){eu=(e%Mc.length+Mc.length)%Mc.length;let t=Mc[eu];su=t.exposure,J.lightName.textContent=t.name;let n=Nc(t);Wl.position.copy(n).multiplyScalar(8e3),Wl.color.copy(t.sunColor),Wl.intensity=t.sunIntensity*.95,Gl.color.copy(t.shadowSkyColor),Gl.groundColor.copy(t.groundBounceColor),Gl.intensity=t.shadowFillStrength*.95}function td(e){ru=(e%nu.length+nu.length)%nu.length,J.camName.textContent=nu[ru].label,Z&&Z.setCamMode(nu[ru].id)}function nd(){bu=!1,Cu=!1,Tu=null,J.btnScout.classList.remove(`active`),J.btnReplay.classList.remove(`active`)}function rd(e=null){let t=e===null?!bu:e;nd(),bu=t,bu&&(xu=0,J.btnScout.classList.add(`active`),yu||(yu=!0,J.startOverlay.classList.add(`hidden`)))}function id(e=null){let t=e===null?!Cu:e;t&&Z.replayFrames.length<10?Zu(`SKI A LINE FIRST TO RECORD REPLAY`,2.4):(nd(),Cu=t,Cu&&(wu=0,J.btnReplay.classList.add(`active`),yu||(yu=!0,J.startOverlay.classList.add(`hidden`))))}function ad(e){nd();let t=Kl.meta.dropZones;tu=(e%t.length+t.length)%t.length;let n=t[tu];if(Z.spawn(n),ql.reset(n.x,n.z),!(Z.state.surface&&Z.state.surface.id===`powder`)){let e=Math.sin(n.yaw),t=-Math.cos(n.yaw),r=Math.cos(n.yaw),i=Math.sin(n.yaw),a=.192;ql.stampTwinSkis([n.x-r*a-e*.68,n.z-i*a-t*.68],[n.x-r*a+e*.74,n.z-i*a+t*.74],[n.x+r*a-e*.68,n.z+i*a-t*.68],[n.x+r*a+e*.74,n.z+i*a+t*.74],.068,.08,.018,.03,0)}ou=0,vd!==void 0&&(vd=!1),J.zoneName.textContent=n.name.toUpperCase(),document.querySelectorAll(`.drop-btn`).forEach((e,t)=>e.classList.toggle(`active`,t===tu))}function od(e,t){let n=Z.state,r=t.id===`storm`?.65:n.y>2900?.24:.08;if(Math.random()<r){let e=Math.random()*Math.PI*2,t=16+Math.random()*48,r=n.x+Math.cos(e)*t,i=n.z+Math.sin(e)*t,a=Kl.sampleTerrain(r,i);a.curv>.54&&a.rawY>2400&&X.emitPuff(r,a.y+.35,i,5.5+Math.random()*4.5,.4+Math.random()*1.1,2.2+Math.random()*2.5,2.4+Math.random()*3.2,2.7,.28,1.4,2)}}function sd(){let e=Z.events;for(let t=0;t<e.length;t++){let n=e[t];if(n.type===`track`)ql.stampTwinSkis(n.lA,n.lB,n.rA,n.rB,n.radius,n.depth,n.berm,n.iceGlint,n.skew);else if(n.type===`spray`){if(X.emitCarveRoosterTail(n),n.sluff&&Math.random()<.38){let e=Math.hypot(n.slopeX,n.slopeZ)||1;X.emitPuff(n.x,n.y+.18,n.z,n.slopeX/e*7.2,-1,n.slopeZ/e*7.2,1.8,2.4,.42,1.8,0)}}else if(n.type===`polePlant`)$l.playPolePlant(n.side,n.strength,n.powder),ql.stampPoleDimple(n.x,n.z,n.powder?.15:.11,n.powder?.56:.34),X.emitBurst(n.x,n.y+.06,n.z,n.powder?5:3,1.15+n.strength*.75,.18,.36,.55+n.strength*.25,n.powder?.56:.34,.65,0);else if(n.type===`treeWhoosh`)$l.playTreeWhoosh(n.pan,n.closeness,n.speed);else if(n.type===`bootCreak`)$l.playBootCreak(n.strength);else if(n.type===`sluffStream`){let e=6.2+n.strength*5.4,t=-n.dirZ,r=n.dirX;for(let i=0;i<2;i++){let a=(Math.random()-.5)*.65;X.emitPuff(n.x+t*a,n.y+.05+i*.04,n.z+r*a,n.dirX*e+(Math.random()-.5)*.9,-.65,n.dirZ*e+(Math.random()-.5)*.9,.42+n.strength*.42,1.35+Math.random()*.55,.36+n.strength*.22,.72,0)}}else if(n.type===`pop`)$l.playPop(n.charge),X.emitBurst(n.x,n.y+.1,n.z,12,3.2,.65,1.35,1.05,.54,1.8,0);else if(n.type===`land`){$l.playImpact(Math.min(1,n.impact/14),n.powder,!1);let e=.48+Math.min(.85,n.impact*.055);ql.stampCapsule(n.x-.24,n.z,n.x+.24,n.z,e,.95,.92,.6,0),X.emitBurst(n.x,n.y+.2,n.z,Math.min(22,8+Math.round(n.impact*1.2)),3.8+n.impact*.35,.85,2,1.5,.5,1.9,0),n.powder&&n.impact>6&&(ou=Math.min(.85,ou+.16))}else if(n.type===`crash`)$l.playImpact(1,!0,!0),ql.stampCapsule(n.x-.5,n.z-.5,n.x+.5,n.z+.5,1.35,1,1,.5,0),X.emitBurst(n.x,n.y+.25,n.z,26,6.2,1,2.6,1.9,.56,2.1,0),ou=.6;else if(n.type===`crashTrail`)ql.stampCapsule(n.x-.2,n.z,n.x+.2,n.z,.8,.9,.85,.3,0),X.emitPuff(n.x,n.y+.2,n.z,(Math.random()-.5)*4,2,(Math.random()-.5)*4,1.4,1.6,.6,2,0);else if(n.type===`avalancheStart`){$l.playAvalancheCrack();let e=Z.avalanche,t=-e.dirZ,n=e.dirX;for(let r=-8;r<=8;r++){let i=r/8*e.width*.85,a=e.originX+t*i,o=e.originZ+n*i,s=Kl.sampleHeight(a,o);X.emitPuff(a,s+1.2,o,e.dirX*10+(Math.random()-.5)*3,2.8+Math.random()*2.8,e.dirZ*10+(Math.random()-.5)*3,3.4+Math.random()*2.8,2.8,.78,2.6,1)}}}e.length=0}function cd(e){let t=Kl.meta.dropZones[tu],n=Math.sin(t.yaw),r=-Math.cos(t.yaw);if(t.traceEnd&&t.traceEnd.length===2){let e=t.traceEnd[0]-t.x,i=t.traceEnd[1]-t.z,a=Math.hypot(e,i);a>40&&(n=e/a,r=i/a)}let i=-r,a=n,o=Math.sin(e*Math.PI),s=24+o*275,c=Math.sin(e*Math.PI*2)*58+26*o,l=t.x+n*s+i*c,u=t.z+r*s+a*c,d=Kl.sampleHeight(l,u),f=28+Math.sin(e*Math.PI)*44;Y.position.set(l,d+f,u);let p=e<.62?s+260:s-120,m=t.x+n*p,h=t.z+r*p,g=Kl.sampleHeight(m,h);return Y.lookAt(m,g+8,h),Z&&Z.enforceCameraClearance(Y,8,!1),Y.fov=66,Y.updateProjectionMatrix(),new V(l+n*45,u+r*45)}function ld(e){let t=Z.replayFrames;if(!t.length)return null;e>0&&(wu+=e*30,wu>=t.length&&(wu=0));let n=Math.min(t.length-1,Math.floor(wu)),r=t[n];if(Xu.x=r.x,Xu.y=r.y,Xu.z=r.z,Xu.terrainY=r.terrainY,Xu.normal.set(r.nx,r.ny,r.nz),Xu.quat.set(r.qx,r.qy,r.qz,r.qw),Xu.yaw=r.yaw,Xu.edgeAngle=r.edgeAngle,Xu.crouch=r.crouch,Xu.foreAft=r.foreAft,Xu.slipAngle=r.slipAngle,Xu.turnLead=r.turnLead,Xu.shiftyAngle=r.shiftyAngle,Xu.landImpact=r.landImpact,Xu.grabbing=r.grabbing,Xu.speed=r.speed,Xu.grounded=r.grounded,Xu.crashed=r.crashed,Xu.isSwitch=r.isSwitch,Xu.slopeDeg=r.slopeDeg,Xu.surface=Yu[r.surfId]||Cc.POWDER,Xu.sprayRate=r.sprayRate,Xu.polePlantL=r.polePlantL||0,Xu.polePlantR=r.polePlantR||0,Xu.skatePhase=r.skatePhase||0,Xu.skatePush=r.skatePush||0,Xu.insideUnweight=r.insideUnweight||0,Xu.scissorSpread=r.scissorSpread||0,Xu.bowWave=r.bowWave||0,Xu.edgeDeg=r.edgeDeg??r.edgeAngle*64,Xu.fallAngleDeg=r.fallAngleDeg||0,Xu.stanceMode=r.stanceMode||(r.grounded?`GLIDE`:`AIR`),e>0&&r.sprayRate>.25&&r.grounded){let e=Math.cos(r.yaw),t=Math.sin(r.yaw),n=r.edgeAngle>=0?-1:1;X.emitPuff(r.x+e*n*.35,r.y+.15,r.z+t*n*.35,e*n*3.8,2.2,t*n*3.8,1.35+r.sprayRate*.85,1.65,.62,2.1,0)}let i=t.length>1?n/(t.length-1):0,a=Math.sin(r.yaw),o=-Math.cos(r.yaw),s=Math.cos(r.yaw),c=Math.sin(r.yaw),l=r.edgeAngle>=0?1:-1,u=r.x+a*12.5+s*l*14,d=r.z+o*12.5+c*l*14,f=Kl.sampleHeight(u,d),p=Math.max(f+3.8,r.y+5.6);return Y.position.set(u,p,d),Y.lookAt(r.x-a*4.5,r.y+1,r.z-o*4.5),Z&&Z.enforceCameraClearance(Y,4.2,!0),Y.fov=50,Y.updateProjectionMatrix(),{state:Xu,prog:i}}function ud(e,t){if(!uu||!Kl?.meta?.peaks)return;let n=-new It().setFromQuaternion(Y.quaternion,`YXZ`).y,r=B.degToRad(Y.fov*.55*Y.aspect*.58),i=[];for(let a of Kl.meta.peaks){let o=a.x-e,s=a.z-t,c=Math.hypot(o,s);if(c<180)continue;let l=Math.atan2(o,-s)-n;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;if(Math.abs(l)>r)continue;let u=50+l/r*44;i.push({pk:a,dist:c,pct:u})}i.sort((e,t)=>t.pk.elev-e.pk.elev);let a=[],o=``;for(let e of i){if(e.pct<16||e.pct>84||a.some(t=>Math.abs(t-e.pct)<36))continue;a.push(e.pct);let t=e.dist>=1e3?`${(e.dist/1e3).toFixed(1)}km`:`${Math.round(e.dist)}m`;o+=`<div class="peak-pin" style="left:${e.pct.toFixed(1)}%"><span class="pk-tick"></span><span class="pk-name">${e.pk.name}</span><span class="pk-alt">${e.pk.altLabel} · ${t}</span></div>`}J.compassRibbon.innerHTML=o}function dd(e,t,n=0){if(lu===1&&J.rawRecTime&&J.rawRecMeta){let n=Math.max(0,Math.floor(e)),r=String(Math.floor(n/60)).padStart(2,`0`),i=String(n%60).padStart(2,`0`);J.rawRecTime.textContent=`REC ${r}:${i}`;let a=nu[ru].id===`chesty`?`CHESTY`:`4K`;J.rawRecMeta.textContent=`${a} · 60 · ${Math.round(t.y)}m`;return}if(!uu)return;let r=t,i=Math.round(r.speed*3.6);if(J.speedVal.textContent=String(i).padStart(2,`0`),J.altVal.textContent=`${Math.round(r.y)}`,J.slopeVal.textContent=`${Math.round(r.slopeDeg)}°`,J.edgeVal){let e=Math.round(r.edgeDeg||0);J.edgeVal.textContent=Math.abs(e)<4?`FLAT`:`${Math.abs(e)}°${e>0?`R`:`L`}`}if(J.fallArrowGroup&&(r.slopeDeg<1.5?(J.fallArrowGroup.style.opacity=`0.28`,J.fallArrowGroup.style.transform=`rotate(0deg)`):(J.fallArrowGroup.style.opacity=`1`,J.fallArrowGroup.style.transform=`rotate(${Math.round(r.fallAngleDeg||0)}deg)`)),J.dropVal.textContent=`${Math.round(Z.state.verticalDropped)}m`,J.surfaceChip.textContent=r.grounded?r.surface.label:`AIRBORNE`,J.surfaceChip.dataset.surf=r.grounded?r.surface.id:`air`,J.stanceChip){let e=r.grounded?r.stanceMode||`GLIDE`:`AIR`;J.stanceChip.textContent=e,J.stanceChip.dataset.mode=e}J.switchChip.classList.toggle(`show`,!!r.isSwitch),J.fpsVal.textContent=`${Math.round(pu)}`,bu?(J.modeBanner.classList.add(`show`),J.modeTitle.textContent=`LINE SCOUT · HELICOPTER PREVIEW`,J.modeSub.textContent=`Press V or ESC to drop into helmet POV`,J.replayBar.classList.remove(`show`)):Cu?(J.modeBanner.classList.add(`show`),J.modeTitle.textContent=`HELICOPTER REPLAY · 30 HZ`,J.modeSub.textContent=`${Z.replayFrames.length} frames recorded · Press P or ESC to exit`,J.replayBar.classList.add(`show`),J.replayFill.style.width=`${Math.round(n*100)}%`):(J.modeBanner.classList.remove(`show`),J.replayBar.classList.remove(`show`));let a=Z.avalanche;if(a.active&&!bu&&!Cu){J.avyBanner.classList.add(`show`);let e=Z.state.x-a.originX,t=Z.state.z-a.originZ,n=e*a.dirX+t*a.dirZ,r=Math.max(0,Math.round(n-a.frontDist)),i=Math.round(a.speed*3.6);J.avyDetail.textContent=`SLAB FRACTURE · ${i} KM/H · ${r>0?`${r}m BEHIND`:`SLAB PASSING — SKI SIDEWAYS!`}`,J.btnAvy.classList.add(`active`)}else J.avyBanner.classList.remove(`show`),J.btnAvy.classList.remove(`active`);if(!Cu&&!bu&&Z.state.popCharge>.04&&Z.state.grounded?(J.popBar.classList.add(`show`),J.popFill.style.width=`${Math.round(Z.state.popCharge*100)}%`):J.popBar.classList.remove(`show`),!Cu&&!bu&&!Z.state.grounded&&Z.state.airTime>.16&&!Z.state.crashed){J.airBadge.classList.add(`show`);let e=Math.abs(Z.state.airPitch)/(Math.PI*2),t=Math.round(Math.abs(Z.state.airYaw)*180/Math.PI),n=Z.state.grabbing?` · MUTE GRAB`:``;J.airBadge.textContent=`AIR ${Z.state.airTime.toFixed(1)}s · ${Z.state.peakAirHeight.toFixed(1)}m · ${t}°${e>.4?` · FLIP`:``}${n}`}else J.airBadge.classList.remove(`show`);let o=e-Z.state.lastTrickTime;Eu&&e<Du?(J.trickToast.classList.add(`show`),J.trickToast.textContent=Eu,J.trickToast.dataset.quality=`info`):Z.state.lastTrickText&&o>=0&&o<3.6&&!Z.state.crashed?(J.trickToast.classList.add(`show`),J.trickToast.textContent=Z.state.lastTrickText,J.trickToast.dataset.quality=Z.state.lastLandingQuality.toLowerCase()):J.trickToast.classList.remove(`show`),!Cu&&!bu&&Z.state.crashed?(J.crashBanner.classList.add(`show`),J.crashReason.textContent=Z.state.crashReason||`EDGE CATCH`):J.crashBanner.classList.remove(`show`),ud(Y.position.x,Y.position.z)}function fd(e){let t=au,n=Mc[eu],r=Nc(n);if(e===`tracks`){Z.state.vx=Math.sin(Z.state.yaw)*4,Z.state.vz=-Math.cos(Z.state.yaw)*4;for(let e=0;e<528;e++){Z.keys.clear();let i=e*t;i<1.1?Z.keys.add(`KeyD`):i>=1.3&&i<2.8?Z.keys.add(`KeyA`):i>=3&&i<4.2&&Z.keys.add(`KeyD`),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(Z.state.x,Z.state.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q)}Z.keys.clear(),Z.lookYawOff=Math.PI*.94,Z.lookPitchOff=.05,Z.state.vx=0,Z.state.vy=0,Z.state.vz=0,Z.state.speed=0}else if(e===`carve`||e===`replay`){Z.state.vx=Math.sin(Z.state.yaw)*6,Z.state.vz=-Math.cos(Z.state.yaw)*6;for(let e=0;e<504;e++){Z.keys.clear();let i=e*t;i<1.1?Z.keys.add(`KeyD`):i>=1.25&&i<2.65?Z.keys.add(`KeyA`):i>=2.8&&Z.keys.add(`KeyD`),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(Z.state.x,Z.state.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q)}Z.keys.clear();let i=Z.state;i.isSwitch=!1,i.edgeAngle=.78;let a=Math.sin(i.yaw),o=-Math.cos(i.yaw),s=Math.cos(i.yaw),c=Math.sin(i.yaw);for(let e=0;e<X.maxPuffs;e++)if(X.life[e]>0){let t=e*3;Math.hypot(X.pos[t]-i.x,X.pos[t+2]-i.z)<4.5&&(X.life[e]=-1,X.opacity[e]=0)}for(let e=0;e<34;e++){let t=e/33,n=.8+t*9.8,r=.55+t**.78*3.8,l=.35+Math.sin(Math.min(1,t*1.15)*Math.PI)*2.55+(Math.random()-.5)*.4,u=i.x-a*n+s*-1*r+(Math.random()-.5)*.45,d=i.z-o*n+c*-1*r+(Math.random()-.5)*.45,f=Kl.sampleHeight(u,d),p=.85+Math.sin(Math.min(1,t*1.2)*Math.PI)*1.45+t*.75;X.emitPuff(u,f+l,d,s*-1*2.5,1.4,c*-1*2.5,p,2.2,.86-t*.3,.95,0);let m=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[m]=.48+t*.35}e===`replay`&&Z.replayFrames.length>10?(Cu=!0,wu=Math.floor(Z.replayFrames.length-1),J.btnReplay.classList.add(`active`)):Z.lookYawOff=-.34}else if(e===`air`){Z.state.vx=Math.sin(Z.state.yaw)*7.5,Z.state.vz=-Math.cos(Z.state.yaw)*7.5;for(let e=0;e<446;e++){Z.keys.clear(),Z.keys.add(`KeyW`);let i=e*t;i>2.15&&i<3.4&&Z.keys.add(`Space`),i>=3.42&&(Z.keys.add(`KeyF`),Z.keys.add(`KeyD`)),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(Z.state.x,Z.state.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q)}Z.keys.clear(),Z.lookPitchOff=-.32}else if(e===`avalanche`){let e=Z.state,i=Math.sin(e.yaw),a=-Math.cos(e.yaw);e.x+=i*36,e.z+=a*36;let o=Kl.sampleTerrain(e.x,e.z);e.y=o.y,e.terrainY=o.y,e.slopeDeg=o.slopeDeg,e.normal.set(o.nx,o.ny,o.nz),e.vx=0,e.vy=0,e.vz=0,e.speed=0,e.isSwitch=!1,Z.triggerAvalanche(15,34,!0);let s=Z.avalanche;for(let e=0;e<252;e++)Q+=t,s.age+=t,s.frontDist+=20*t,s.width=Math.min(46,s.width+t*1.4),X.emitAvalancheWave(s,Kl,t),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q);let c=-s.dirZ,l=s.dirX;for(let e=-10;e<=10;e++){let t=e/10*s.width*.85,n=s.frontDist-4+Math.sin(e*.9)*3.5,r=s.originX+s.dirX*n+c*t,i=s.originZ+s.dirZ*n+l*t,a=Kl.sampleHeight(r,i);X.emitPuff(r,a+2.8+Math.abs(Math.cos(e*.7))*3.2,i,0,2,0,5.2+Math.random()*3.8,3,.92,1.5,1);let o=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[o]=.65}e.yaw=Math.atan2(s.dirX,-s.dirZ),Z._updateGroundedQuaternion(),Z.lookYawOff=0,Z.lookPitchOff=-.26,e.faceShotIntensity=0,e.camShake=0}else if(e===`scout`)bu=!0,xu=.34,J.btnScout.classList.add(`active`);else if(e===`trees_closeup`){let e=Z.state,t=Math.sin(e.yaw),n=-Math.cos(e.yaw),r=Math.cos(e.yaw),i=Math.sin(e.yaw);e.x+=t*18-r*4,e.z+=n*18-i*4;let a=Kl.sampleTerrain(e.x,e.z);e.y=a.y,e.terrainY=a.y,e.slopeDeg=a.slopeDeg,e.normal.set(a.nx,a.ny,a.nz),Z._smoothNormal.set(a.nx,a.ny,a.nz),Z._updateGroundedQuaternion(),Z.lookYawOff=B.degToRad(-24),Z.lookPitchOff=.08}else if(e===`headturn`){let e=Z.state,i=e.yaw;e.vx=Math.sin(e.yaw)*6.5,e.vz=-Math.cos(e.yaw)*6.5,Z.addHeadLookDelta(B.degToRad(48),B.degToRad(-12));for(let i=0;i<288;i++)Z.keys.clear(),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(e.x,e.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q);let a=B.radToDeg(e.yaw-i).toFixed(1);Zu(`FREE HEAD LOOK · HEAD ${B.radToDeg(Z.lookYawOff).toFixed(1)}° · SKI YAW Δ ${a}° (INDEPENDENT)`,9.9),Z.keys.clear()}else if(e===`speedblur`){let e=Z.state;e.vx=Math.sin(e.yaw)*14,e.vz=-Math.cos(e.yaw)*14;for(let i=0;i<252;i++)Z.keys.clear(),Z.keys.add(`KeyW`),i>140&&Z.keys.add(`KeyD`),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(e.x,e.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q);let i=Math.sin(e.yaw),a=-Math.cos(e.yaw);e.vx=i*21.8,e.vz=a*21.8,e.speed=21.8,e.edgeAngle=.42,Z.lookPitchOff=-.34,xd.set(-.0045,.0012),Z.keys.clear()}else if(e===`godrays`){let e=Z.state,t=Xl.landmarks&&Xl.landmarks.heroTrees||[],n=Math.hypot(r.x,r.z)||1,i=r.x/n,a=r.z/n,o=-a,s=i,c=r.y/n,l=null,u=e.x,d=e.z,f=1e9;for(let e of t){if(e.hScale<.78)continue;let t=e.y+14.4*e.hScale*.58;for(let n=7.5;n<=24;n+=1.25){let r=e.x-i*n+o*(.98*e.sc),p=e.z-a*n+s*(.98*e.sc),m=Kl.sampleHeight(r,p)+1.63+c*n,h=Math.abs(m-t)+Math.abs(n-13.5)*.14;h<f&&(f=h,l=e,u=r,d=p)}}if(l){e.x=u,e.z=d;let t=Kl.sampleTerrain(e.x,e.z);e.y=t.y,e.terrainY=t.y,e.slopeDeg=t.slopeDeg,e.normal.set(t.nx,t.ny,t.nz),Z._smoothNormal.set(t.nx,t.ny,t.nz),e.yaw=Math.atan2(r.x,-r.z),Z._updateGroundedQuaternion(),Z.lookYawOff=B.degToRad(-2.5),Z.lookPitchOff=Math.atan2(r.y,n)-.12,e.vx=0,e.vy=0,e.vz=0,e.speed=0}}else if(e===`valley_lights`){let e=Z.state;e.x=-2600,e.z=-1680,e.yaw=Math.atan2(-2980-e.x,-(-4850-e.z));let t=Kl.sampleTerrain(e.x,e.z);e.y=t.y,e.terrainY=t.y,e.slopeDeg=t.slopeDeg,e.normal.set(t.nx,t.ny,t.nz),Z._smoothNormal.set(t.nx,t.ny,t.nz),Z._updateGroundedQuaternion(),Z.lookYawOff=0,Z.lookPitchOff=B.degToRad(-12.5),e.vx=0,e.vy=0,e.vz=0,e.speed=0}else if(e===`boulder`||e===`serac`){let t=Z.state,n=Xl.landmarks&&(e===`serac`?Xl.landmarks.seracs:Xl.landmarks.rocks)||[],i=null;if(e===`serac`&&n.length>0)i=n[0];else{let e=1e9;for(let a of n){if(a.sc<3.2||jd(a.x,a.y+a.sc*1.1,a.z,r)<.5)continue;let n=Math.hypot(a.x-t.x,a.z-t.z);n<e&&(e=n,i=a)}!i&&n.length>0&&(i=n[0])}if(i){let n,a,o;if(e===`serac`){let e=i.ry+.52;n=Math.sin(e),a=Math.cos(e),o=i.sc*3.6+6.5}else{let e=Math.hypot(r.x,r.z)||1;n=r.x/e*.72-r.z/e*.69,a=r.z/e*.72+r.x/e*.69,o=i.sc*2.55+4.4}t.x=i.x+n*o,t.z=i.z+a*o;let s=Kl.sampleTerrain(t.x,t.z);t.y=s.y,t.terrainY=s.y,t.slopeDeg=s.slopeDeg,t.normal.set(s.nx,s.ny,s.nz),Z._smoothNormal.set(s.nx,s.ny,s.nz),t.yaw=Math.atan2(i.x-t.x,-(i.z-t.z)),Z._updateGroundedQuaternion();let c=i.y+i.sc*(e===`serac`?.68:.45);Z.lookYawOff=0,Z.lookPitchOff=Math.atan2(c-(t.y+1.63),o),t.vx=0,t.vy=0,t.vz=0,t.speed=0}}else if(e===`midi_glow`){let e=Z.state,t=Kl.meta.aiguilleSpire;if(t){e.x=t.x+510,e.z=t.z+185;let n=Kl.sampleTerrain(e.x,e.z);e.y=n.y,e.terrainY=n.y,e.slopeDeg=n.slopeDeg,e.normal.set(n.nx,n.ny,n.nz),Z._smoothNormal.set(n.nx,n.ny,n.nz);let r=Kl.sampleHeight(t.x,t.z)+56,i=Math.hypot(t.x-e.x,t.z-e.z);e.yaw=Math.atan2(t.x-e.x,-(t.z-e.z)),Z._updateGroundedQuaternion(),Z.lookYawOff=0,Z.lookPitchOff=Math.atan2(r-(e.y+1.63),i),e.vx=0,e.vy=0,e.vz=0,e.speed=0}}else if(e===`chesty_carve`){let e=Z.state.yaw;Z.state.vx=Math.sin(e)*9,Z.state.vz=-Math.cos(e)*9;for(let e=0;e<312;e++){Z.keys.clear();let i=e*t;i<.72?Z.keys.add(`KeyA`):i>=.9&&i<1.72?Z.keys.add(`KeyD`):i>=1.95&&i<2.25?Z.keys.add(`KeyA`):i>=2.3&&Z.keys.add(`KeyD`),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(Z.state.x,Z.state.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q)}Z.keys.clear();let i=Z.state,a=Kl.sampleTerrain(i.x,i.z);Math.hypot(a.gx,a.gz),i.yaw=Math.atan2(-a.gx,a.gz)+.28,Z._smoothNormal.set(a.nx,a.ny,a.nz),Z._updateGroundedQuaternion(),i.isSwitch=!1,i.edgeAngle=.56,i.edgeDeg=i.edgeAngle*64,i.fallAngleDeg=B.radToDeg(-.28),i.stanceMode=`CARVE`,i.insideUnweight=.64,i.polePlantR=.52,i.polePlantL=0,i.skatePush=0,i.bowWave=.94,i.crouch=.26;let o=Math.sin(i.yaw),s=-Math.cos(i.yaw),c=Math.cos(i.yaw),l=Math.sin(i.yaw);i.vx=o*17.5,i.vz=s*17.5,i.speed=17.5;for(let e=0;e<X.maxPuffs;e++)if(X.life[e]>0){let t=e*3;Math.hypot(X.pos[t]-i.x,X.pos[t+2]-i.z)<4.5&&(X.life[e]=-1,X.opacity[e]=0)}let u=i.x+c*.78+o*.96,d=i.z+l*.78+s*.96,f=Kl.sampleHeight(u,d);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;X.emitPuff(u+Math.cos(t)*.14,f+.06+e%2*.04,d+Math.sin(t)*.14,Math.cos(t)*.45,.28,Math.sin(t)*.45,.18+e%3*.04,.75,.42,.3,0);let n=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[n]=.16}for(let e=0;e<26;e++){let t=e/25,n=.85+t*7.8,r=.45+t**.8*2.9,a=.25+Math.sin(Math.min(1,t*1.15)*Math.PI)*1.9,u=i.x-o*n-c*r+(Math.random()-.5)*.35,d=i.z-s*n-l*r+(Math.random()-.5)*.35,f=Kl.sampleHeight(u,d);X.emitPuff(u,f+a,d,-c*2.2,1.2,-l*2.2,.72+t*1.25,2,.78-t*.26,.85,0);let p=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[p]=.46+t*.3}Z.lookYawOff=0,Z.lookPitchOff=-.14,Q=Math.max(Q,42)}else if(e===`skate_push`){let e=Z.state,t=Math.sin(e.yaw),n=-Math.cos(e.yaw),r=Math.cos(e.yaw),i=Math.sin(e.yaw);e.vx=t*3.8,e.vz=n*3.8,e.speed=3.8,e.skatePush=1,e.skatePhase=.22,e.polePlantL=0,e.polePlantR=0,e.edgeAngle=0,e.insideUnweight=0,e.bowWave=.14,e.crouch=.22;for(let a of[-1,1]){let o=e.x+r*a*.44+t*.92,s=e.z+i*a*.44+n*.92,c=Kl.sampleHeight(o,s);for(let e=0;e<4;e++){X.emitPuff(o+(e-1.5)*.06,c+.08,s+e%2*.06,0,.3,0,.2,.8,.48,.25,0);let t=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[t]=.14}}Z.lookYawOff=0,Z.lookPitchOff=-.2,Q=Math.max(Q,18)}else if(e===`sluff_carve`){Z.state.vx=Math.sin(Z.state.yaw)*7.5,Z.state.vz=-Math.cos(Z.state.yaw)*7.5;for(let e=0;e<240;e++){Z.keys.clear();let i=e*t;i<.8?Z.keys.add(`KeyD`):i>1&&i<1.7&&Z.keys.add(`KeyA`),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(Z.state.x,Z.state.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q)}Z.keys.clear();let e=Z.state,i=Kl.sampleTerrain(e.x,e.z),a=Math.hypot(i.gx,i.gz)||1,o=-i.gx/a,s=-i.gz/a,c=-s,l=o;e.yaw=Math.atan2(o,-s)-.24,Z._smoothNormal.set(i.nx,i.ny,i.nz),Z._updateGroundedQuaternion(),e.edgeAngle=-.52,e.insideUnweight=-.58,e.polePlantL=.5,e.polePlantR=0,e.bowWave=.88,e.scissorSpread=.35,e.crouch=.24;let u=Math.sin(e.yaw),d=-Math.cos(e.yaw);e.vx=u*15.8,e.vz=d*15.8,e.speed=15.8;for(let t=0;t<X.maxPuffs;t++)if(X.life[t]>0){let n=t*3;Math.hypot(X.pos[n]-e.x,X.pos[n+2]-e.z)<6.5&&(X.life[t]=-1,X.opacity[t]=0)}for(let t=0;t<2;t++){let n=t===0?-1:1,r=n*1.15;for(let i=0;i<28;i++){let a=i/27,u=2+a*15.5,d=r+Math.sin(a*4.8+t*2.1)*.48+n*a*1.35,f=e.x+o*u+c*d+(Math.random()-.5)*.22,p=e.z+s*u+l*d+(Math.random()-.5)*.22,m=Kl.sampleHeight(f,p),h=.85+Math.sin(a*Math.PI)*.95+a*.65,g=(.34-a*.14)*(.45+.55*Math.sin(Math.min(1,a*3)*Math.PI*.5));X.emitPuff(f,m+.18+a*.2,p,o*8,-1,s*8,h,1.8,g,.65,0);let _=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[_]=.32+a*.25}}Z.lookYawOff=0,Z.lookPitchOff=-.14,Q=Math.max(Q,64)}else if(e===`switch_fakie`){let e=Z.state.yaw;Z.state.vx=Math.sin(e)*8.5,Z.state.vz=-Math.cos(e)*8.5;for(let e=0;e<234;e++){Z.keys.clear();let i=e*t;i<.65?Z.keys.add(`KeyA`):i>=.8&&i<1.5&&Z.keys.add(`KeyD`),Q+=t,Z.step(t,Q),ql.recenterIfNeeded(Z.state.x,Z.state.z,0),sd(),X.update(t,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q)}Z.keys.clear(),Z.toggleSwitch(Q,!0);let i=Z.state,a=Math.sin(i.yaw),o=-Math.cos(i.yaw);i.vx=-a*10.6,i.vz=-o*10.6,i.speed=10.6,i.edgeAngle=-.26,i.edgeDeg=i.edgeAngle*64,i.stanceMode=`SWITCH`,i.bowWave=.42,i.crouch=.22,Z.lookYawOff=0,Z.lookPitchOff=-.1,Zu(`SWITCH STANCE (FAKIE · VIEW FLIPPED 180°)`,6),Q=Math.max(Q,28)}else if(e===`landing_stomp`){let e=Z.state,t=Math.sin(e.yaw),n=-Math.cos(e.yaw),r=Math.cos(e.yaw),i=Math.sin(e.yaw);e.vx=t*14.5,e.vz=n*14.5,e.speed=14.5,e.grounded=!0,e.crouch=.34,Z._landDisp=.215,Z._landVel=0,Z._landPitch=-.065,Z._landRoll=.032,e.landImpact=.72,e.scissorSpread=.44,Z._scissorTarget=.44,e.edgeAngle=.16,e.edgeDeg=e.edgeAngle*64,e.bowWave=.88,e.stanceMode=`STOMP`;for(let a=0;a<18;a++){let o=a/18*Math.PI*2,s=Math.cos(o)*(.75+a%3*.22),c=Math.sin(o)*.85+.55;if(Math.abs(s)<.36&&c>.2)continue;let l=e.x+r*s+t*c,u=e.z+i*s+n*c,d=Kl.sampleHeight(l,u);X.emitPuff(l,d+.16+a%2*.14,u,r*s*1.4,.7,i*s*1.4,.48+a%3*.14,1.4,.44,.55,0);let f=(X.cursor+X.maxPuffs-1)%X.maxPuffs;X.age[f]=.22}Z.lookYawOff=0,Z.lookPitchOff=-.18,Zu(`STOMPED LANDING · SPRING-DAMPER ABSORB`,6),Q=Math.max(Q,35)}else if(e===`body_close`||e===`body_back`){Tu=e;let t=Z.state;t.edgeAngle=.22,t.edgeDeg=t.edgeAngle*64,t.polePlantR=.35,t.crouch=.18,t.speed=6.5,t.vx=Math.sin(t.yaw)*6.5,t.vz=-Math.cos(t.yaw)*6.5}}async function pd(){try{J.loaderMsg.textContent=`Decoding real Chamonix / Mont Blanc EU-DEM topography & textures...`,Kl=await new jc().load(`./assets`),J.dropMenu.innerHTML=``,Kl.meta.dropZones.forEach((e,t)=>{let n=document.createElement(`button`);n.className=`drop-btn`,n.innerHTML=`<span class="k">${t+1}</span><span class="lbl">${e.name}</span><span class="alt">${Math.round(e.elev)}m · ${e.slopeDeg}°</span>`,n.addEventListener(`click`,()=>{ad(t),$l.unlock(),yu||(yu=!0,J.startOverlay.classList.add(`hidden`))}),J.dropMenu.appendChild(n)}),ql=new Fc(Vl,64,1536),Jl=zc(Kl,ql),Ul.add(Jl.group),Yl=Pc(),Ul.add(Yl.skyMesh),Ul.add(Yl.valleyCloudMesh),Xl=Xc(Kl),Ul.add(Xl.group),X=new Zc(Kl.textures.powderPuff,1800,2600),X.addRidgeSnowBanners(Kl.meta.peaks),Ul.add(X.group),Zl=Al(Kl.textures.skiTopsheet,Kl),Ul.add(Zl.group),Z=new Nl(Kl,Xl.colliders,Xl.kickers),$l=new Fl,Ru(),Z.smoothCarve=$.smoothCarve,Wu($.avalanches,!1),$l.setVolume($.volume),J.btnSound&&J.btnSound.classList.toggle(`muted`,$.volume<=.001),Ql=new Pl(Vl,Math.round(window.innerWidth*Hl),Math.round(window.innerHeight*Hl)),Vu($.quality),Il.get(`settings`)===`1`&&Hu(!0),Ku();let e=Il.get(`zone`),t=Il.get(`light`),n=Il.get(`cam`);if(e){let t=Kl.meta.dropZones.findIndex(t=>t.id===e);t>=0&&(tu=t)}if(t){let e=Mc.findIndex(e=>e.id===t);e>=0&&(eu=e)}if(n){let e=nu.findIndex(e=>e.id===n);e>=0&&(ru=e)}ed(eu),td(ru),ad(tu),Qu(lu);let r=Il.get(`demo`);if(r&&fd(r),Il.has(`fwdOff`)){let e=parseFloat(Il.get(`fwdOff`))||0,t=Z.state,n=t.x+Math.sin(t.yaw)*e,r=t.z-Math.cos(t.yaw)*e,i=Kl.sampleTerrain(n,r);t.x=n,t.z=r,t.y=i.y,t.terrainY=i.y,t.surface=i.surface,t.slopeDeg=i.slopeDeg,t.normal.set(i.nx,i.ny,i.nz),Z._smoothNormal.set(i.nx,i.ny,i.nz),Il.has(`yawAdd`)&&(t.yaw+=B.degToRad(parseFloat(Il.get(`yawAdd`))||0)),Z._updateGroundedQuaternion(),ql.reset(n,r)}else Il.has(`yawAdd`)&&(Z.state.yaw+=B.degToRad(parseFloat(Il.get(`yawAdd`))||0),Z._updateGroundedQuaternion());if(Il.has(`edge`)){let e=B.clamp(parseFloat(Il.get(`edge`))||0,-1,1);Z.state.edgeAngle=e,Z.state.edgeDeg=e*64,Z.state.insideUnweight=e*.72,Z.state.stanceMode=Math.abs(e)>.25?`CARVE`:`GLIDE`}Il.has(`foreAft`)&&(Z.state.foreAft=B.clamp(parseFloat(Il.get(`foreAft`))||0,-1,1)),Il.has(`lookYaw`)&&(Z.lookYawOff=B.degToRad(parseFloat(Il.get(`lookYaw`)))),Il.has(`lookPitch`)&&(Z.lookPitchOff=B.degToRad(parseFloat(Il.get(`lookPitch`)))),Il.get(`breath`)&&(Z.state.breathing=parseFloat(Il.get(`breath`))),yu&&J.startOverlay.classList.add(`hidden`),J.loader.classList.add(`hidden`),window.__CHAMONIX_SIM__={getState:()=>({x:Z.state.x,y:Z.state.y,z:Z.state.z,speedKmh:+(Z.state.speed*3.6).toFixed(1),slopeDeg:+Z.state.slopeDeg.toFixed(1),edgeDeg:+(Z.state.edgeDeg||0).toFixed(1),fallAngleDeg:+(Z.state.fallAngleDeg||0).toFixed(1),uphillEdge:Z.state.uphillEdge||0,slipAngleDeg:+B.radToDeg(Z.state.slipAngle||0).toFixed(1),sideslip:+(Z.state.sideslip||0).toFixed(3),washOut:+(Z.state.washOut||0).toFixed(3),carveLoadG:+(Z.state.carveLoadG||1).toFixed(2),stanceMode:Z.state.stanceMode||`GLIDE`,surface:Z.state.surface.id,skiDiag:Zl?{...Zl.lastDiag}:null,grounded:Z.state.grounded,isSwitch:Z.state.isSwitch,crashed:Z.state.crashed,airTime:+Z.state.airTime.toFixed(2),peakAirHeight:+Z.state.peakAirHeight.toFixed(2),avyActive:Z.avalanche.active,avyFront:+Z.avalanche.frontDist.toFixed(1),avalanchesEnabled:$.avalanches,faceShot:+Z.state.faceShotIntensity.toFixed(3),lensWet:+ou.toFixed(3),sprayRate:+Z.state.sprayRate.toFixed(2),replayFrames:Z.replayFrames.length,scoutActive:bu,replayActive:Cu,headSteerEnabled:Z.headSteerEnabled,pointerLocked:mu,lookYawDeg:+B.radToDeg(Z.lookYawOff).toFixed(1),skiYawDeg:+B.radToDeg(Z.state.yaw).toFixed(1),camPos:[+Y.position.x.toFixed(3),+Y.position.y.toFixed(3),+Y.position.z.toFixed(3)],camYawDeg:(()=>{let e=new U(0,0,-1).applyQuaternion(Y.quaternion);return+B.radToDeg(Math.atan2(e.x,-e.z)).toFixed(1)})(),camPitchDeg:(()=>{let e=new U(0,0,-1).applyQuaternion(Y.quaternion);return+B.radToDeg(Math.asin(B.clamp(e.y,-1,1))).toFixed(1)})(),landImpact:+Z.state.landImpact.toFixed(3),landDisp:+Z._landDisp.toFixed(4),crouch:+Z.state.crouch.toFixed(3),switchSpinRemDeg:+B.radToDeg(Z._switchSpinRem).toFixed(1),msaaSamples:Ql.msaaSamples,qualityMode:$.quality,activeTier:ju,dpr:+Hl.toFixed(2),motionBlur:$.motionBlur,smoothCarve:$.smoothCarve,zone:Kl.meta.dropZones[tu].id,light:Mc[eu].id,cam:nu[ru].id,props:Xl.stats,fps:Math.round(pu),ready:!0}),setZone:e=>{let t=Kl.meta.dropZones.findIndex(t=>t.id===e);t>=0&&ad(t)},setPosition:(e,t,n=null)=>{let r=Kl.sampleTerrain(e,t),i=Z.state;i.x=e,i.z=t,i.y=r.y,i.terrainY=r.y,i.vx=0,i.vy=0,i.vz=0,i.speed=0,i.grounded=!0,i.crashed=!1,i.isSwitch=!1,i.edgeAngle=0,i.edgeDeg=0,i.slipAngle=0,i.sideslip=0,i.washOut=0,i.prevLeftSki=null,i.prevRightSki=null,i.surface=r.surface,i.slopeDeg=r.slopeDeg,i.normal.set(r.nx,r.ny,r.nz),Z._smoothNormal.set(r.nx,r.ny,r.nz),n!==null&&(i.yaw=B.degToRad(n)),Z._updateGroundedQuaternion(),ql.reset(e,t)},polePush:(e=0)=>Z.triggerPoleStroke(e,Q,1),setLight:e=>{let t=Mc.findIndex(t=>t.id===e);t>=0&&ed(t)},setCam:e=>{let t=nu.findIndex(t=>t.id===e);t>=0&&td(t)},setLook:(e,t)=>{Z.lookYawOff=B.degToRad(e),Z.lookPitchOff=B.degToRad(t),Z.clampLookOffsets()},moveHead:(e,t=0)=>{Z.addHeadLookDelta(B.degToRad(e),B.degToRad(t))},stepSeconds:(e,t=[])=>{Z.keys.clear(),t.forEach(e=>Z.keys.add(e));let n=Math.round(e/au);for(let e=0;e<n;e++)Q+=au,Z.step(au,Q),sd();Z.keys.clear()},triggerAvalanche:()=>Z.triggerAvalanche(-22,30),setAvalanches:e=>Wu(!!e,!1),toggleScout:()=>rd(),toggleReplay:()=>id(),toggleSwitch:(e=!1)=>Z.toggleSwitch(Q,e),triggerJump:(e=.85)=>{Z.state.popCharge=e,Z.prevJumpHeld=!0,Z.keys.delete(`Space`)},setHud:e=>$u(e),setQuality:e=>Vu(e),toggleSettings:(e=null)=>Hu(e),runDemo:e=>fd(e),renderOnce:()=>Md(.016,!1)},md(),requestAnimationFrame(Nd)}catch(e){console.error(`__BOOT_ERROR__`,e),J.loaderMsg.textContent=`Load error: ${e.message}`}}function md(){window.addEventListener(`resize`,()=>{let e=window.innerWidth,t=window.innerHeight;Vl.setSize(e,t,!1),Y.aspect=e/t,Y.updateProjectionMatrix(),Ql.resize(Math.round(e*Hl),Math.round(t*Hl)),Uu()});let e=()=>{try{if(Ll.requestPointerLock&&document.pointerLockElement!==Ll){let e=Ll.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}}catch{}},t=()=>{Z.lookYawOff=0,Z.lookPitchOff=-.14,Zu(`HEAD VIEW CENTERED`,1.4)};document.addEventListener(`pointerlockchange`,()=>{mu=document.pointerLockElement===Ll,hu=null,gu=null,J.lockHint&&(J.lockHint.textContent=mu?`HEAD LOOK LOCKED · L / MMB = CENTER · ESC = CURSOR`:`MOVE MOUSE TO LOOK AROUND · CLICK SNOW TO LOCK VIEW`,J.lockHint.classList.toggle(`locked`,mu))}),window.addEventListener(`keydown`,e=>{if([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),$l.unlock(),!yu&&[`KeyW`,`ArrowUp`,`Space`,`Enter`,`KeyF`,`KeyQ`,`KeyE`].includes(e.code)&&(yu=!0,J.startOverlay.classList.add(`hidden`),Z.triggerPoleStroke(0,Q,.85)),Z.keys.add(e.code),e.code===`Digit1`)ad(0);else if(e.code===`Digit2`)ad(1);else if(e.code===`Digit3`)ad(2);else if(e.code===`Digit4`)ad(3);else if(e.code===`Digit5`)ad(4);else if(e.code===`Digit6`)ad(5);else if(e.code===`KeyT`)ed(eu+1);else if(e.code===`KeyC`)nd(),td(ru+1);else if(e.code===`KeyV`)rd();else if(e.code===`KeyP`)id();else if(e.code===`KeyL`)t();else if(e.code===`KeyG`)$.avalanches?(nd(),Z.triggerAvalanche(-22,32)&&Zu(`SLAB AVALANCHE RELEASED — SKI SIDEWAYS!`,3.2)):Zu(`AVALANCHES ARE OFF — CLICK AVY: OFF TO ENABLE`,2.4);else if(e.code===`KeyX`)Z.state.grounded&&!Z.state.crashed&&Z.toggleSwitch(Q,!1)&&($l.playPop(.45),Zu(Z.state.isSwitch?`SWITCH STANCE (FAKIE · VIEW FLIPPED 180°)`:`FORWARD STANCE`,1.8));else if(e.code===`Escape`)Au?Hu(!1):nd();else if(e.code===`KeyO`)Hu();else if(e.code===`KeyR`)bu||Cu?nd():Z.state.crashed?Z.standUpHere():ad(tu);else if(e.code===`KeyM`){let e=$l.toggleMute();J.btnSound.classList.toggle(`muted`,!e),e&&$.volume<=.01&&($.volume=$l.volume),Uu()}else e.code===`KeyH`&&Qu(lu+1)}),window.addEventListener(`keyup`,e=>{Z.keys.delete(e.code)}),window.addEventListener(`mousemove`,e=>{if(!yu||bu||Cu||gd)return;let t=$.lookSens,n=$.invertY?1:-1;if(mu){let r=Math.abs(e.movementX)<220?e.movementX:0,i=Math.abs(e.movementY)<220?e.movementY:0;Z.addHeadLookDelta(r*.0024*t,i*.002*t*n)}else if(e.target!==Ll||Au)vu=!1,hu=null,gu=null;else{if(vu=!0,_u=e.clientX/Math.max(1,window.innerWidth)*2-1,hu!==null&&gu!==null){let r=e.clientX-hu,i=e.clientY-gu;Math.abs(r)<160&&Math.abs(i)<160&&Z.addHeadLookDelta(r*.0032*t,i*.0025*t*n)}hu=e.clientX,gu=e.clientY}}),Ll.addEventListener(`pointerleave`,()=>{vu=!1,hu=null,gu=null}),window.addEventListener(`mousedown`,n=>{if(n.button===2)Z.grabHeld=!0;else if(n.button===1)t(),n.preventDefault();else if(n.button===0&&n.target===Ll){if(Au){Hu(!1);return}$l.unlock(),yu||(yu=!0,J.startOverlay.classList.add(`hidden`)),e()}}),window.addEventListener(`mouseup`,e=>{e.button===2&&(Z.grabHeld=!1),e.button===1&&(Z.freeLookHeld=!1)}),Ll.addEventListener(`contextmenu`,e=>e.preventDefault()),J.startOverlay.addEventListener(`click`,()=>{$l.unlock(),yu=!0,J.startOverlay.classList.add(`hidden`),e(),Z.triggerPoleStroke(0,Q,.85)}),J.btnSound.addEventListener(`click`,()=>{let e=$l.toggleMute();J.btnSound.classList.toggle(`muted`,!e),e&&$.volume<=.01&&($.volume=$l.volume),Uu()}),J.btnCam.addEventListener(`click`,()=>{nd(),td(ru+1)}),J.btnLight.addEventListener(`click`,()=>ed(eu+1)),J.btnScout.addEventListener(`click`,()=>rd()),J.btnReplay.addEventListener(`click`,()=>id()),J.btnAvyToggle&&J.btnAvyToggle.addEventListener(`click`,()=>Wu(!$.avalanches,!0)),J.btnAvy.addEventListener(`click`,()=>{$.avalanches?(nd(),Z.triggerAvalanche(-22,32)&&Zu(`SLAB AVALANCHE RELEASED — SKI SIDEWAYS!`,3.2)):Zu(`AVALANCHES ARE OFF — CLICK AVY: OFF TO ENABLE`,2.4)}),J.btnReset.addEventListener(`click`,()=>ad(tu)),J.btnHelp.addEventListener(`click`,()=>J.controlsHint.classList.toggle(`collapsed`)),J.btnSettings&&J.btnSettings.addEventListener(`click`,()=>Hu()),J.btnSettingsClose&&J.btnSettingsClose.addEventListener(`click`,()=>Hu(!1)),J.qualGroup&&J.qualGroup.addEventListener(`click`,e=>{let t=e.target.closest(`.seg-btn`);t&&t.dataset.q&&Vu(t.dataset.q)}),J.setVolSlider&&J.setVolSlider.addEventListener(`input`,e=>{$l.unlock(),$.volume=Math.max(0,Math.min(1,parseInt(e.target.value,10)/100)),$l.setVolume($.volume),J.btnSound.classList.toggle(`muted`,$.volume<=.001),Uu(),zu()}),J.setSensSlider&&J.setSensSlider.addEventListener(`input`,e=>{$.lookSens=Math.max(.4,Math.min(2.2,parseInt(e.target.value,10)/100)),Uu(),zu()}),J.setInvertY&&J.setInvertY.addEventListener(`click`,()=>{$.invertY=!$.invertY,Uu(),zu()}),J.setMotionBlur&&J.setMotionBlur.addEventListener(`click`,()=>{$.motionBlur=!$.motionBlur,Uu(),zu()}),J.setSmoothCarve&&J.setSmoothCarve.addEventListener(`click`,()=>{$.smoothCarve=!$.smoothCarve,Z.smoothCarve=$.smoothCarve,Uu(),zu()}),J.setAvalanches&&J.setAvalanches.addEventListener(`click`,()=>{Wu(!$.avalanches,!0)}),J.btnSettingsReset&&J.btnSettingsReset.addEventListener(`click`,()=>{Object.assign($,ku),Z.smoothCarve=$.smoothCarve,Wu($.avalanches,!1),$l.setVolume($.volume),J.btnSound.classList.remove(`muted`),Vu($.quality),Uu(),zu()}),window.addEventListener(`gamepadconnected`,()=>{Ku(),Zu(`GAMEPAD CONNECTED · STICKS = CARVE / LOOK`,2.8)}),window.addEventListener(`gamepaddisconnected`,()=>{Ku()});let n=null,r=0,i=0,a=null,o=0,s=0;Ll.addEventListener(`touchstart`,e=>{$l.unlock(),yu||(yu=!0,J.startOverlay.classList.add(`hidden`),Z.triggerPoleStroke(0,Q,.85));let t=window.innerWidth*.5;for(let c=0;c<e.changedTouches.length;c++){let l=e.changedTouches[c];l.clientX<t&&n===null?(n=l.identifier,r=l.clientX,i=l.clientY):l.clientX>=t&&a===null&&(a=l.identifier,o=l.clientX,s=l.clientY)}},{passive:!0}),Ll.addEventListener(`touchmove`,e=>{let t=$.lookSens,c=$.invertY?1:-1;for(let l=0;l<e.changedTouches.length;l++){let u=e.changedTouches[l];if(u.identifier===n)Z.touchSteer=B.clamp((u.clientX-r)/85,-1,1),Z.touchFore=B.clamp(-(u.clientY-i)/85,-1,1);else if(u.identifier===a){let e=u.clientX-o,n=u.clientY-s;Z.addHeadLookDelta(e*.0042*t,n*.0034*t*c),o=u.clientX,s=u.clientY}}},{passive:!0});let c=e=>{for(let t=0;t<e.changedTouches.length;t++){let r=e.changedTouches[t];r.identifier===n?(n=null,Z.touchSteer=0,Z.touchFore=0):r.identifier===a&&(a=null)}};Ll.addEventListener(`touchend`,c,{passive:!0}),Ll.addEventListener(`touchcancel`,c,{passive:!0});let l=document.querySelector(`.top-left`),u=document.querySelector(`.zone-pill`);l&&u&&(u.addEventListener(`click`,e=>{e.stopPropagation(),l.classList.toggle(`open`)}),document.addEventListener(`click`,e=>{l.contains(e.target)||l.classList.remove(`open`)}));let d=document.getElementById(`btnTouchPole`),f=document.getElementById(`btnTouchSwitch`),p=document.getElementById(`btnTouchPop`);if(d){let e=e=>{e.preventDefault(),e.stopPropagation(),$l.unlock(),yu||(yu=!0,J.startOverlay.classList.add(`hidden`)),Z.touchPoleHeld=!0,d.classList.add(`active`),Z.triggerPoleStroke(0,Q,1)},t=()=>{Z.touchPoleHeld=!1,d.classList.remove(`active`)};d.addEventListener(`pointerdown`,e),d.addEventListener(`pointerup`,t),d.addEventListener(`pointercancel`,t),d.addEventListener(`pointerleave`,t)}if(f&&f.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),$l.unlock(),yu||(yu=!0,J.startOverlay.classList.add(`hidden`)),Z.state.grounded&&!Z.state.crashed&&Z.toggleSwitch(Q,!1)&&($l.playPop(.45),Zu(Z.state.isSwitch?`SWITCH STANCE (FAKIE · VIEW FLIPPED 180°)`:`FORWARD STANCE`,1.8))}),p){let e=null;p.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),$l.unlock(),yu||(yu=!0,J.startOverlay.classList.add(`hidden`)),e&&=(clearTimeout(e),null),Z.jumpHeld=!0,p.classList.add(`active`)});let t=()=>{p.classList.remove(`active`),Z.jumpHeld&&Z.state.popCharge<.08?(e&&clearTimeout(e),e=setTimeout(()=>{Z.jumpHeld=!1,e=null},90)):Z.jumpHeld=!1};p.addEventListener(`pointerup`,t),p.addEventListener(`pointercancel`,t),p.addEventListener(`pointerleave`,t)}}var hd=performance.now(),gd=Il.get(`pause`)===`1`,_d=new Xe,vd=!1,yd=new V(0,0),bd=0,xd=new V(0,0),Sd=new U,Cd=new V(.5,.8),wd=new V(.5,.55),Td=new U,Ed=new U,Dd=new U,Od=new U,kd=new U,Ad=0;function jd(e,t,n,r){if(!Kl||r.y<=.02)return 0;let i=1e9,a=[45,110,240,480,860,1450,2250,3250,4450,5800];for(let o=0;o<a.length;o++){let s=a[o],c=e+r.x*s,l=n+r.z*s;if(Math.abs(c)>6300||Math.abs(l)>6300)break;let u=(t+r.y*s-Kl.sampleHeight(c,l))/s;if(u<i&&(i=u),i<-.028)return 0}return B.smoothstep(i,-.022,.036)}function Md(e,t=!0){let n=Mc[eu],r=Nc(n),i=t&&yu&&!gd&&!bu&&!Cu&&!Tu;if(i){if(!mu&&vu&&Math.abs(_u)>.8){let t=(Math.abs(_u)-.8)/.2;Z.addHeadLookDelta(Math.sign(_u)*t*1.15*e,0)}for(iu=Math.min(.08,iu+e);iu>=au;)Q+=au,Z.step(au,Q),sd(),iu-=au;let t=n.id===`storm`?5e-4:0;ql.recenterIfNeeded(Z.state.x,Z.state.z,t),X.emitAvalancheWave(Z.avalanche,Kl,e),od(e,n)}else t&&!gd&&(Q+=e);let a=Z.state;a.faceShotIntensity>.4&&i?ou=Math.min(.85,ou+e*a.faceShotIntensity*.25):i&&(ou=Math.max(0,ou-e*.28));let o=nu[ru].id,s=a,c=new V(a.x,a.z),l=!1,u=0;if(bu)gd||(xu+=e/Su,xu>=1&&rd(!1)),bu&&(c=cd(xu),l=!0);else if(Cu){let t=ld(gd?0:e);t&&(s=t.state,u=t.prog,c.set(s.x,s.z),l=!0)}else if(Tu){l=!0;let e=Math.sin(a.yaw),t=-Math.cos(a.yaw),n=Math.cos(a.yaw),r=Math.sin(a.yaw),i=Tu===`body_back`,o=a.x+(i?-e*2.15+n*1.15:e*2.05+n*1.32),s=a.z+(i?-t*2.15+r*1.15:t*2.05+r*1.32),c=Math.max(Kl.sampleHeight(o,s)+.65,a.y+(i?1.55:1.32));Y.position.set(o,c,s),Y.lookAt(a.x+e*.08,a.y+.96,a.z+t*.08),Y.fov=48,Y.updateProjectionMatrix()}bu||Cu||Tu||Z.applyCamera(Y,o,Q,e),Y.updateMatrixWorld(!0);let d=n.id===`storm`,f=d?.15:jd(s.x,s.y+1.1,s.z,r),p=d?0:jd(Y.position.x,Y.position.y+.2,Y.position.z,r),m=s.x,h=s.y+.9,g=s.z;Wl.target.position.set(m,h,g),Wl.target.updateMatrixWorld(),Wl.position.set(m+r.x*14,h+r.y*14,g+r.z*14),Wl.intensity=n.sunIntensity*.95*(d?.35:.14+.86*f);let _=gd?Q||4.2:Q,v=n.id===`alpenglow`,y=!l&&!bu&&!Cu,b=o===`chesty`&&y;Zl.update(s,gd?.016:e,l,_,r,d,Z.lookYawOff,f,v,b,n),Td.set(0,0,-1).applyQuaternion(Y.quaternion),Ed.set(1,0,0).applyQuaternion(Y.quaternion),Dd.set(0,1,0).applyQuaternion(Y.quaternion);let x=Td.dot(r),S=0,C=0;x>.08&&!d&&(Sd.copy(Y.position).addScaledVector(r,5e3).project(Y),Cd.set(Sd.x*.5+.5,Sd.y*.5+.5),C=B.smoothstep(x,.08,.5),x>.18&&p>.01&&(S=p*B.smoothstep(x,.18,.55))),Ad=gd?S:Ad+(S-Ad)*Math.min(1,e*10);let w=Math.max(0,x)*p,T=(1-Math.max(0,s.normal.dot(r))*f)*.16,E=Ad*.12,D=n.exposure*(1-w*.18-E+T);if(su=gd?D:su+(D-su)*Math.min(1,e*1.45),vd&&!gd&&!bu&&!Cu&&e>5e-4){Od.set(0,0,-1).applyQuaternion(_d),kd.set(0,1,0).applyQuaternion(_d);let t=Od.dot(Ed),n=Od.dot(Dd),r=kd.dot(Ed);if(Math.hypot(t,n)<.35){let i=.0085/Math.max(.004,e),a=1/Math.tan(B.degToRad(Y.fov*.5)),o=B.clamp(t*a*i*.55,-.042,.042),s=B.clamp(n*a*i*.55,-.042,.042);yd.x+=(o-yd.x)*Math.min(1,e*18),yd.y+=(s-yd.y)*Math.min(1,e*18),bd+=(B.clamp(r*i*.35,-.025,.025)-bd)*Math.min(1,e*18)}else yd.set(0,0),bd=0}else xd.lengthSq()>0?(yd.copy(xd),bd=0):gd&&(yd.set(0,0),bd=0);_d.copy(Y.quaternion),vd=!0;let O=s.speed;if(O>1.5){Sd.set(s.vx/O,s.vy/O,s.vz/O);let e=Sd.dot(Td);Math.abs(e)>.15?(Sd.multiplyScalar(e>=0?5e3:-5e3).add(Y.position).project(Y),wd.set(B.clamp(Sd.x*.5+.5,-.35,1.35),B.clamp(Sd.y*.5+.5,-.25,1.25))):wd.set(.5,.56)}else wd.set(.5,.56);Yl.update(Y.position,n,r,_),Jl.update(Y.position,c,n,r,_,ql,Z.avalanche),Xl.update(Y.position,n,r,_),X.update(t&&!gd?e:0,Y.position,window.innerHeight*Hl,Y.fov,n,r,Q),$l.update(a,n,Z.avalanche,e);let k=s.speed*3.6,A=bu||Cu||Tu?0:B.clamp((k-22)/68,0,1.15),j=y?B.clamp((a.breathing-.15)*(1-k/20),0,1):0,M=d?.88:0;Ql.render(Ul,Y,{exposure:su,bloomStrength:d?.1:n.id===`alpenglow`?.34:.27,skipBloom:Mu,skipGodRays:Nu,disableMotionBlur:!$.motionBlur,barrel:(o===`gopro`||o===`chesty`)&&y?.055:0,speedFactor:A,angVel:yd,rollVel:bd,horizonUV:wd,sunUV:Cd,sunVis:d?0:Ad,godRayVis:C,godRayStrength:d?0:v?.92:n.id===`afternoon`?.8:n.id===`morning`?.65:.42,sunColor:n.sunColor,faceShot:y?a.faceShotIntensity:0,lensWet:y?ou:0,breath:j,stormStreaks:M,time:gd?4.2:Q}),dd(Q,s,u)}function Nd(e){let t=Math.min(.05,Math.max(.001,(e-hd)/1e3));if(hd=e,Ju(t),du++,fu+=t,fu>=.4&&(pu=du/fu,du=0,fu=0,J.fpsChip&&J.fpsChip.classList.toggle(`low`,pu<32)),$.quality===`auto`&&!Rl&&!gd&&yu&&(Fu++,Pu+=t,Pu>=2.4)){let e=Fu/Pu;Fu=0,Pu=0,e<32&&ju<2?(Iu++,Lu=0,Iu>=2&&(Iu=0,Bu(ju+1,!1))):e>54&&ju>0?(Lu++,Iu=0,Lu>=4&&(Lu=0,Bu(ju-1,!1))):(Iu=0,Lu=0)}Md(t,!0),requestAnimationFrame(Nd)}pd();