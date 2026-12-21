var ah=Object.defineProperty;var oh=(n,t,e)=>t in n?ah(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var $s=(n,t,e)=>oh(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jl="180",lh=0,Pc=1,ch=2,Kl=1,fh=2,ai=3,Di=0,on=1,wn=2,bi=0,kr=1,Lc=2,Dc=3,Uc=4,uh=5,Ki=100,hh=101,dh=102,ph=103,mh=104,gh=200,_h=201,xh=202,vh=203,Xo=204,qo=205,Mh=206,Sh=207,yh=208,Eh=209,Th=210,bh=211,Ah=212,wh=213,Rh=214,Yo=0,jo=1,Ko=2,Kr=3,Zo=4,$o=5,Jo=6,Qo=7,Ha=0,Ch=1,Ph=2,Ai=0,Lh=1,Dh=2,Uh=3,Ih=4,Nh=5,Fh=6,Oh=7,$f=300,Zr=301,$r=302,tl=303,el=304,Ga=306,Jr=1e3,Qi=1001,nl=1002,vn=1003,Bh=1004,Js=1005,Xn=1006,oo=1007,tr=1008,Zn=1009,Jf=1010,Qf=1011,Ls=1012,Zl=1013,ar=1014,qn=1015,Ws=1016,$l=1017,Jl=1018,Ds=1020,tu=35902,eu=35899,nu=1021,iu=1022,Nn=1023,Us=1026,Is=1027,Ql=1028,tc=1029,ru=1030,ec=1031,nc=1033,ya=33776,Ea=33777,Ta=33778,ba=33779,il=35840,rl=35841,sl=35842,al=35843,ol=36196,ll=37492,cl=37496,fl=37808,ul=37809,hl=37810,dl=37811,pl=37812,ml=37813,gl=37814,_l=37815,xl=37816,vl=37817,Ml=37818,Sl=37819,yl=37820,El=37821,Tl=36492,bl=36494,Al=36495,wl=36283,Rl=36284,Cl=36285,Pl=36286,kh=3200,zh=3201,Va=0,Hh=1,yi="",rn="srgb",Qr="srgb-linear",La="linear",ge="srgb",mr=7680,Ic=519,Gh=512,Vh=513,Wh=514,su=515,Xh=516,qh=517,Yh=518,jh=519,Nc=35044,Fc="300 es",Yn=2e3,Da=2001;class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oc=1234567;const ws=Math.PI/180,Ns=180/Math.PI;function as(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function ic(n,t){return(n%t+t)%t}function Kh(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Zh(n,t,e){return n!==t?(e-n)/(t-n):0}function Rs(n,t,e){return(1-e)*n+e*t}function $h(n,t,e,i){return Rs(n,t,1-Math.exp(-e*i))}function Jh(n,t=1){return t-Math.abs(ic(n,t*2)-t)}function Qh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function td(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ed(n,t){return n+Math.floor(Math.random()*(t-n+1))}function nd(n,t){return n+Math.random()*(t-n)}function id(n){return n*(.5-Math.random())}function rd(n){n!==void 0&&(Oc=n);let t=Oc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(n){return n*ws}function ad(n){return n*Ns}function od(n){return(n&n-1)===0&&n!==0}function ld(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fd(n,t,e,i,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+i)/2),f=a((t+i)/2),h=s((t-i)/2),d=a((t-i)/2),p=s((i-t)/2),x=a((i-t)/2);switch(r){case"XYX":n.set(o*f,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*f,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*f,o*c);break;case"XZX":n.set(o*f,l*x,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*x,o*c);break;case"ZYZ":n.set(l*x,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ei={DEG2RAD:ws,RAD2DEG:Ns,generateUUID:as,clamp:ae,euclideanModulo:ic,mapLinear:Kh,inverseLerp:Zh,lerp:Rs,damp:$h,pingpong:Jh,smoothstep:Qh,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:rd,degToRad:sd,radToDeg:ad,isPowerOfTwo:od,ceilPowerOfTwo:ld,floorPowerOfTwo:cd,setQuaternionFromProperEuler:fd,normalize:en,denormalize:Dr};class ne{constructor(t=0,e=0){ne.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class os{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const d=s[a+0],p=s[a+1],x=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=_;return}if(h!==_||l!==d||c!==p||f!==x){let m=1-o;const u=l*d+c*p+f*x+h*_,g=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){const w=Math.sqrt(E),A=Math.atan2(w,u*g);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const v=o*g;if(l=l*m+d*v,c=c*m+p*v,f=f*m+x*v,h=h*m+_*v,m===1-o){const w=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=w,c*=w,f*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[a],d=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+f*h+l*p-c*d,t[e+1]=l*x+f*d+c*h-o*p,t[e+2]=c*x+f*p+o*d-l*h,t[e+3]=f*x-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),h=o(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=d*f*h+c*p*x,this._y=c*p*h-d*f*x,this._z=c*f*x+d*p*h,this._w=c*f*h-d*p*x;break;case"YXZ":this._x=d*f*h+c*p*x,this._y=c*p*h-d*f*x,this._z=c*f*x-d*p*h,this._w=c*f*h+d*p*x;break;case"ZXY":this._x=d*f*h-c*p*x,this._y=c*p*h+d*f*x,this._z=c*f*x+d*p*h,this._w=c*f*h-d*p*x;break;case"ZYX":this._x=d*f*h-c*p*x,this._y=c*p*h+d*f*x,this._z=c*f*x-d*p*h,this._w=c*f*h+d*p*x;break;case"YZX":this._x=d*f*h+c*p*x,this._y=c*p*h+d*f*x,this._z=c*f*x-d*p*h,this._w=c*f*h-d*p*x;break;case"XZY":this._x=d*f*h-c*p*x,this._y=c*p*h-d*f*x,this._z=c*f*x+d*p*h,this._w=c*f*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-e)*f)/c,d=Math.sin(e*f)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),f=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+l*c+a*h-o*f,this.y=i+l*f+o*c-s*h,this.z=r+l*h+s*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new k,Bc=new os;class Qt{constructor(t,e,i,r,s,a,o,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){const f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=e,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],d=i[2],p=i[5],x=i[8],_=r[0],m=r[3],u=r[6],g=r[1],E=r[4],v=r[7],w=r[2],A=r[5],b=r[8];return s[0]=a*_+o*g+l*w,s[3]=a*m+o*E+l*A,s[6]=a*u+o*v+l*b,s[1]=c*_+f*g+h*w,s[4]=c*m+f*E+h*A,s[7]=c*u+f*v+h*b,s[2]=d*_+p*g+x*w,s[5]=d*m+p*E+x*A,s[8]=d*u+p*v+x*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,d=o*l-f*s,p=c*s-a*l,x=e*h+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return t[0]=h*_,t[1]=(r*c-f*i)*_,t[2]=(o*i-r*a)*_,t[3]=d*_,t[4]=(f*e-r*l)*_,t[5]=(r*s-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(co.makeScale(t,e)),this}rotate(t){return this.premultiply(co.makeRotation(-t)),this}translate(t,e){return this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const co=new Qt;function au(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Fs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ud(){const n=Fs("canvas");return n.style.display="block",n}const kc={};function Os(n){n in kc||(kc[n]=!0,console.warn(n))}function hd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const zc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){const n={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ge&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?La:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qr]:{primaries:t,whitePoint:i,transfer:La,toXYZ:zc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:zc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const ce=dd();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gr;class pd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Fs("canvas")),gr.width=t.width,gr.height=t.height;const r=gr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=fi(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let md=0;class rc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(fo(r[a].image)):s.push(fo(r[a]))}else s=fo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function fo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gd=0;const uo=new k;class qe extends ss{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,i=Qi,r=Qi,s=Xn,a=tr,o=Nn,l=Zn,c=qe.DEFAULT_ANISOTROPY,f=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=as(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=$f;qe.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,i=0,r=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],p=l[5],x=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,v=(p+1)/2,w=(u+1)/2,A=(f+d)/4,b=(h+_)/4,C=(x+m)/4;return E>v&&E>w?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=A/i,s=b/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=A/r,s=C/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=b/s,r=C/s),this.set(i,r,s,e),this}let g=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(h-_)/g,this.z=(d-f)/g,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new qe(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new rc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class or extends _d{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class ou extends qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends qe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),ta.subVectors(this.max,fs),_r.subVectors(t.a,fs),xr.subVectors(t.b,fs),vr.subVectors(t.c,fs),pi.subVectors(xr,_r),mi.subVectors(vr,xr),Hi.subVectors(_r,vr);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Hi.z,Hi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Hi.z,0,-Hi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Hi.y,Hi.x,0];return!ho(e,_r,xr,vr,ta)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,_r,xr,vr,ta))?!1:(ea.crossVectors(pi,mi),e=[ea.x,ea.y,ea.z],ho(e,_r,xr,vr,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new k,new k,new k,new k,new k,new k,new k,new k],Pn=new k,Qs=new cr,_r=new k,xr=new k,vr=new k,pi=new k,mi=new k,Hi=new k,fs=new k,ta=new k,ea=new k,Gi=new k;function ho(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Gi.fromArray(n,s);const o=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),f=i.dot(Gi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const vd=new cr,us=new k,po=new k;class Xs{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):vd.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(us,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(po)),this.expandByPoint(us.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new k,mo=new k,na=new k,gi=new k,go=new k,ia=new k,_o=new k;class Md{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){mo.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(mo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=gi.dot(this.direction),l=-gi.dot(na),c=gi.lengthSq(),f=Math.abs(1-a*a);let h,d,p,x;if(f>0)if(h=a*l-o,d=a*o-l,x=s*f,h>=0)if(d>=-x)if(d<=x){const _=1/f;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(mo).addScaledVector(na,d),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const i=ei.dot(this.direction),r=ei.dot(ei)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),f>=0?(s=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(s=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,r,s){go.subVectors(e,t),ia.subVectors(i,t),_o.crossVectors(go,ia);let a=this.direction.dot(_o),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);const l=o*this.direction.dot(ia.crossVectors(gi,ia));if(l<0)return null;const c=o*this.direction.dot(go.cross(gi));if(c<0||l+c>a)return null;const f=-o*gi.dot(_o);return f<0?null:this.at(f/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,r,s,a,o,l,c,f,h,d,p,x,_,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,f,h,d,p,x,_,m)}set(t,e,i,r,s,a,o,l,c,f,h,d,p,x,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=d,u[3]=p,u[7]=x,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=a*f,p=a*h,x=o*f,_=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=p+x*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*f,p=l*h,x=c*f,_=c*h;e[0]=d+_*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=p*o-x,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*f,p=l*h,x=c*f,_=c*h;e[0]=d-_*o,e[4]=-a*h,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*f,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*f,p=a*h,x=o*f,_=o*h;e[0]=l*f,e[4]=x*c-p,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*f,e[4]=_-d*h,e[8]=x*h+p,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*h+x,e[10]=d-_*h}else if(t.order==="XZY"){const d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+_,e[5]=a*f,e[9]=p*h-x,e[2]=x*h-p,e[6]=o*f,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,yd)}lookAt(t,e,i){const r=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),_i.crossVectors(i,pn),_i.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),_i.crossVectors(i,pn)),_i.normalize(),ra.crossVectors(pn,_i),r[0]=_i.x,r[4]=ra.x,r[8]=pn.x,r[1]=_i.y,r[5]=ra.y,r[9]=pn.y,r[2]=_i.z,r[6]=ra.z,r[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],d=i[9],p=i[13],x=i[2],_=i[6],m=i[10],u=i[14],g=i[3],E=i[7],v=i[11],w=i[15],A=r[0],b=r[4],C=r[8],M=r[12],S=r[1],P=r[5],N=r[9],X=r[13],O=r[2],U=r[6],D=r[10],H=r[14],G=r[3],$=r[7],et=r[11],lt=r[15];return s[0]=a*A+o*S+l*O+c*G,s[4]=a*b+o*P+l*U+c*$,s[8]=a*C+o*N+l*D+c*et,s[12]=a*M+o*X+l*H+c*lt,s[1]=f*A+h*S+d*O+p*G,s[5]=f*b+h*P+d*U+p*$,s[9]=f*C+h*N+d*D+p*et,s[13]=f*M+h*X+d*H+p*lt,s[2]=x*A+_*S+m*O+u*G,s[6]=x*b+_*P+m*U+u*$,s[10]=x*C+_*N+m*D+u*et,s[14]=x*M+_*X+m*H+u*lt,s[3]=g*A+E*S+v*O+w*G,s[7]=g*b+E*P+v*U+w*$,s[11]=g*C+E*N+v*D+w*et,s[15]=g*M+E*X+v*H+w*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],p=t[14],x=t[3],_=t[7],m=t[11],u=t[15];return x*(+s*l*h-r*c*h-s*o*d+i*c*d+r*o*p-i*l*p)+_*(+e*l*p-e*c*d+s*a*d-r*a*p+r*c*f-s*l*f)+m*(+e*c*h-e*o*p-s*a*h+i*a*p+s*o*f-i*c*f)+u*(-r*o*f-e*l*h+e*o*d+r*a*h-i*a*d+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],p=t[11],x=t[12],_=t[13],m=t[14],u=t[15],g=h*m*c-_*d*c+_*l*p-o*m*p-h*l*u+o*d*u,E=x*d*c-f*m*c-x*l*p+a*m*p+f*l*u-a*d*u,v=f*_*c-x*h*c+x*o*p-a*_*p-f*o*u+a*h*u,w=x*h*l-f*_*l-x*o*d+a*_*d+f*o*m-a*h*m,A=e*g+i*E+r*v+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=g*b,t[1]=(_*d*s-h*m*s-_*r*p+i*m*p+h*r*u-i*d*u)*b,t[2]=(o*m*s-_*l*s+_*r*c-i*m*c-o*r*u+i*l*u)*b,t[3]=(h*l*s-o*d*s-h*r*c+i*d*c+o*r*p-i*l*p)*b,t[4]=E*b,t[5]=(f*m*s-x*d*s+x*r*p-e*m*p-f*r*u+e*d*u)*b,t[6]=(x*l*s-a*m*s-x*r*c+e*m*c+a*r*u-e*l*u)*b,t[7]=(a*d*s-f*l*s+f*r*c-e*d*c-a*r*p+e*l*p)*b,t[8]=v*b,t[9]=(x*h*s-f*_*s-x*i*p+e*_*p+f*i*u-e*h*u)*b,t[10]=(a*_*s-x*o*s+x*i*c-e*_*c-a*i*u+e*o*u)*b,t[11]=(f*o*s-a*h*s-f*i*c+e*h*c+a*i*p-e*o*p)*b,t[12]=w*b,t[13]=(f*_*r-x*h*r+x*i*d-e*_*d-f*i*m+e*h*m)*b,t[14]=(x*o*r-a*_*r-x*i*l+e*_*l+a*i*m-e*o*m)*b,t[15]=(a*h*r-f*o*r+f*i*l-e*h*l-a*i*d+e*o*d)*b,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,f=a+a,h=o+o,d=s*c,p=s*f,x=s*h,_=a*f,m=a*h,u=o*h,g=l*c,E=l*f,v=l*h,w=i.x,A=i.y,b=i.z;return r[0]=(1-(_+u))*w,r[1]=(p+v)*w,r[2]=(x-E)*w,r[3]=0,r[4]=(p-v)*A,r[5]=(1-(d+u))*A,r[6]=(m+g)*A,r[7]=0,r[8]=(x+E)*b,r[9]=(m-g)*b,r[10]=(1-(d+_))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Mr.set(r[0],r[1],r[2]).length();const a=Mr.set(r[4],r[5],r[6]).length(),o=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ln.copy(this);const c=1/s,f=1/a,h=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=Yn,l=!1){const c=this.elements,f=2*s/(e-t),h=2*s/(i-r),d=(e+t)/(e-t),p=(i+r)/(i-r);let x,_;if(l)x=s/(a-s),_=a*s/(a-s);else if(o===Yn)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Da)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=Yn,l=!1){const c=this.elements,f=2/(e-t),h=2/(i-r),d=-(e+t)/(e-t),p=-(i+r)/(i-r);let x,_;if(l)x=1/(a-s),_=a/(a-s);else if(o===Yn)x=-2/(a-s),_=-(a+s)/(a-s);else if(o===Da)x=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Mr=new k,Ln=new Ee,Sd=new k(0,0,0),yd=new k(1,1,1),_i=new k,ra=new k,pn=new k,Gc=new Ee,Vc=new os;class Cn{constructor(t=0,e=0,i=0,r=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],h=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class lu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ed=0;const Wc=new k,Sr=new os,ni=new Ee,sa=new k,hs=new k,Td=new k,bd=new os,Xc=new k(1,0,0),qc=new k(0,1,0),Yc=new k(0,0,1),jc={type:"added"},Ad={type:"removed"},yr={type:"childadded",child:null},xo={type:"childremoved",child:null};class Me extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new k,e=new Cn,i=new os,r=new k(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Qt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(hs,sa,this.up):ni.lookAt(sa,hs,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(ni),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Me.DEFAULT_UP=new k(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new k,ii=new k,vo=new k,ri=new k,Er=new k,Tr=new k,Kc=new k,Mo=new k,So=new k,yo=new k,Eo=new Le,To=new Le,bo=new Le;class Un{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Dn.subVectors(t,e),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Dn.subVectors(r,e),ii.subVectors(i,e),vo.subVectors(t,e);const a=Dn.dot(Dn),o=Dn.dot(ii),l=Dn.dot(vo),c=ii.dot(ii),f=ii.dot(vo),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-o*f)*d,x=(a*f-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Eo.setScalar(0),To.setScalar(0),bo.setScalar(0),Eo.fromBufferAttribute(t,e),To.fromBufferAttribute(t,i),bo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Eo,s.x),a.addScaledVector(To,s.y),a.addScaledVector(bo,s.z),a}static isFrontFacing(t,e,i,r){return Dn.subVectors(i,e),ii.subVectors(t,e),Dn.cross(ii).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Dn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Un.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;Er.subVectors(r,i),Tr.subVectors(s,i),Mo.subVectors(t,i);const l=Er.dot(Mo),c=Tr.dot(Mo);if(l<=0&&c<=0)return e.copy(i);So.subVectors(t,r);const f=Er.dot(So),h=Tr.dot(So);if(f>=0&&h<=f)return e.copy(r);const d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(Er,a);yo.subVectors(t,s);const p=Er.dot(yo),x=Tr.dot(yo);if(x>=0&&p<=x)return e.copy(s);const _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Tr,o);const m=f*x-p*h;if(m<=0&&h-f>=0&&p-x>=0)return Kc.subVectors(s,r),o=(h-f)/(h-f+(p-x)),e.copy(r).addScaledVector(Kc,o);const u=1/(m+_+d);return a=_*u,o=d*u,e.copy(i).addScaledVector(Er,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Ao(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ce.workingColorSpace){if(t=ic(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ao(a,s,t+1/3),this.g=Ao(a,s,t),this.b=Ao(a,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ce.workingToColorSpace(Ze.copy(this),t),Math.round(ae(Ze.r*255,0,255))*65536+Math.round(ae(Ze.g*255,0,255))*256+Math.round(ae(Ze.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ze.copy(this),e);const i=Ze.r,r=Ze.g,s=Ze.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=rn){ce.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,i=Ze.g,r=Ze.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(aa);const i=Rs(xi.h,aa.h,e),r=Rs(xi.s,aa.s,e),s=Rs(xi.l,aa.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new $t;$t.NAMES=cu;let wd=0;class fr extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=as(),this.name="",this.type="Material",this.blending=kr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=qo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xo&&(i.blendSrc=this.blendSrc),this.blendDst!==qo&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class di extends fr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new k,oa=new ne;let Rd=0;class Mn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}}class fu extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class uu extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Re extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Cd=0;const bn=new Ee,wo=new Me,br=new k,mn=new cr,ds=new cr,ze=new k;class yn extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?uu:fu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(mn.min,ds.min),mn.expandByPoint(ze),ze.addVectors(mn.max,ds.max),mn.expandByPoint(ze)):(mn.expandByPoint(ds.min),mn.expandByPoint(ds.max))}mn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)ze.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ze));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ze.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(t,c),ze.add(br)),r=Math.max(r,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new k,l[C]=new k;const c=new k,f=new k,h=new k,d=new ne,p=new ne,x=new ne,_=new k,m=new k;function u(C,M,S){c.fromBufferAttribute(i,C),f.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,M),x.fromBufferAttribute(s,S),f.sub(c),h.sub(c),p.sub(d),x.sub(d);const P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(_.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(P),o[C].add(_),o[M].add(_),o[S].add(_),l[C].add(m),l[M].add(m),l[S].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let C=0,M=g.length;C<M;++C){const S=g[C],P=S.start,N=S.count;for(let X=P,O=P+N;X<O;X+=3)u(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const E=new k,v=new k,w=new k,A=new k;function b(C){w.fromBufferAttribute(r,C),A.copy(w);const M=o[C];E.copy(M),E.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(A,M);const P=v.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,P)}for(let C=0,M=g.length;C<M;++C){const S=g[C],P=S.start,N=S.count;for(let X=P,O=P+N;X<O;X+=3)b(t.getX(X+0)),b(t.getX(X+1)),b(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,f=new k,h=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){const x=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f);let p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let u=0;u<f;u++)d[x++]=c[p++]}return new Mn(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new yn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,h=c.length;f<h;f++){const d=c[f],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];f.push(p.toJSON(t.data))}f.length>0&&(r[l]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(e))}const s=t.morphAttributes;for(const c in s){const f=[],h=s[c];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,f=a.length;c<f;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new Ee,Vi=new Md,la=new Xs,$c=new k,ca=new k,fa=new k,ua=new k,Ro=new k,ha=new k,Jc=new k,da=new k;class De extends Me{constructor(t=new yn,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){ha.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=o[l],h=s[l];f!==0&&(Ro.fromBufferAttribute(h,t),a?ha.addScaledVector(Ro,f):ha.addScaledVector(Ro.sub(e),f))}e.add(ha)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(s),Vi.copy(t.ray).recast(t.near),!(la.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(la,$c)===null||Vi.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Zc.copy(s).invert(),Vi.copy(t.ray).applyMatrix4(Zc),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){const m=d[x],u=a[m.materialIndex],g=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=g,w=E;v<w;v+=3){const A=o.getX(v),b=o.getX(v+1),C=o.getX(v+2);r=pa(this,u,t,i,c,f,h,A,b,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,u=_;m<u;m+=3){const g=o.getX(m),E=o.getX(m+1),v=o.getX(m+2);r=pa(this,a,t,i,c,f,h,g,E,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){const m=d[x],u=a[m.materialIndex],g=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=g,w=E;v<w;v+=3){const A=v,b=v+1,C=v+2;r=pa(this,u,t,i,c,f,h,A,b,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,u=_;m<u;m+=3){const g=m,E=m+1,v=m+2;r=pa(this,a,t,i,c,f,h,g,E,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Pd(n,t,e,i,r,s,a,o){let l;if(t.side===on?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Di,o),l===null)return null;da.copy(o),da.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:n}}function pa(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,ca),n.getVertexPosition(l,fa),n.getVertexPosition(c,ua);const f=Pd(n,t,e,i,ca,fa,ua,Jc);if(f){const h=new k;Un.getBarycoord(Jc,ca,fa,ua,h),r&&(f.uv=Un.getInterpolatedAttribute(r,o,l,c,h,new ne)),s&&(f.uv1=Un.getInterpolatedAttribute(s,o,l,c,h,new ne)),a&&(f.normal=Un.getInterpolatedAttribute(a,o,l,c,h,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};Un.getNormal(ca,fa,ua,d.normal),f.face=d,f.barycoord=h}return f}class $n extends yn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],h=[];let d=0,p=0;x("z","y","x",-1,-1,i,e,t,a,s,0),x("z","y","x",1,-1,i,e,-t,a,s,1),x("x","z","y",1,1,t,i,e,r,a,2),x("x","z","y",1,-1,t,i,-e,r,a,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(h,2));function x(_,m,u,g,E,v,w,A,b,C,M){const S=v/b,P=w/C,N=v/2,X=w/2,O=A/2,U=b+1,D=C+1;let H=0,G=0;const $=new k;for(let et=0;et<D;et++){const lt=et*P-X;for(let Lt=0;Lt<U;Lt++){const _t=Lt*S-N;$[_]=_t*g,$[m]=lt*E,$[u]=O,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[u]=A>0?1:-1,f.push($.x,$.y,$.z),h.push(Lt/b),h.push(1-et/C),H+=1}}for(let et=0;et<C;et++)for(let lt=0;lt<b;lt++){const Lt=d+lt+U*et,_t=d+lt+U*(et+1),kt=d+(lt+1)+U*(et+1),wt=d+(lt+1)+U*et;l.push(Lt,_t,wt),l.push(_t,kt,wt),G+=6}o.addGroup(p,G,M),p+=G,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function nn(n){const t={};for(let e=0;e<n.length;e++){const i=ts(n[e]);for(const r in i)t[r]=i[r]}return t}function Ld(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Dd={clone:ts,merge:nn};var Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends fr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class du extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new k,Qc=new ne,tf=new ne;class An extends du{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,tf),e.subVectors(tf,Qc)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ws*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ar=-90,wr=1;class Nd extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Ar,wr,t,e);r.layers=this.layers,this.add(r);const s=new An(Ar,wr,t,e);s.layers=this.layers,this.add(s);const a=new An(Ar,wr,t,e);a.layers=this.layers,this.add(a);const o=new An(Ar,wr,t,e);o.layers=this.layers,this.add(o);const l=new An(Ar,wr,t,e);l.layers=this.layers,this.add(l);const c=new An(Ar,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,f),t.setRenderTarget(h,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class pu extends qe{constructor(t=[],e=Zr,i,r,s,a,o,l,c,f){super(t,e,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fd extends or{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new pu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $n(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:bi});s.uniforms.tEquirect.value=e;const a=new De(r,s),o=e.minFilter;return e.minFilter===tr&&(e.minFilter=Xn),new Nd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}class ys extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Od={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ys;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class sc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new sc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bd extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kd extends qe{constructor(t=null,e=1,i=1,r,s,a,o,l,c=vn,f=vn,h,d){super(null,a,o,l,c,f,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ef extends Mn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rr=new Ee,nf=new Ee,ma=[],rf=new cr,zd=new Ee,ps=new De,ms=new Xs;class Bs extends De{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ef(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),rf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(rf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),ms.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(i),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rr),nf.multiplyMatrices(i,Rr),ps.matrixWorld=nf,ps.raycast(t,ma);for(let a=0,o=ma.length;a<o;a++){const l=ma[a];l.instanceId=s,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ef(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new kd(new Float32Array(r*this.count),r,this.count,Ql,qn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Po=new k,Hd=new k,Gd=new Qt;class Yi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Po.subVectors(i,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Po),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gd.getNormalMatrix(t),r=this.coplanarPoint(Po).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Xs,Vd=new ne(.5,.5),ga=new k;class ac{constructor(t=new Yi,e=new Yi,i=new Yi,r=new Yi,s=new Yi,a=new Yi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],h=s[5],d=s[6],p=s[7],x=s[8],_=s[9],m=s[10],u=s[11],g=s[12],E=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-a,p-f,u-x,w-g).normalize(),r[1].setComponents(c+a,p+f,u+x,w+g).normalize(),r[2].setComponents(c+o,p+h,u+_,w+E).normalize(),r[3].setComponents(c-o,p-h,u-_,w-E).normalize(),i)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,p-d,u-m,w-v).normalize();else if(r[4].setComponents(c-l,p-d,u-m,w-v).normalize(),e===Yn)r[5].setComponents(c+l,p+d,u+m,w+v).normalize();else if(e===Da)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=Vd.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ga.x=r.normal.x>0?t.max.x:t.min.x,ga.y=r.normal.y>0?t.max.y:t.min.y,ga.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wd extends qe{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mu extends qe{constructor(t,e,i=ar,r,s,a,o=vn,l=vn,c,f=Us,h=1){if(f!==Us&&f!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gu extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class oc extends yn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new k,f=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const p=i+h/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Oi extends yn{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],d=[],p=[];let x=0;const _=[],m=i/2;let u=0;g(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2));function g(){const v=new k,w=new k;let A=0;const b=(e-t)/i;for(let C=0;C<=s;C++){const M=[],S=C/s,P=S*(e-t)+t;for(let N=0;N<=r;N++){const X=N/r,O=X*l+o,U=Math.sin(O),D=Math.cos(O);w.x=P*U,w.y=-S*i+m,w.z=P*D,h.push(w.x,w.y,w.z),v.set(U,b,D).normalize(),d.push(v.x,v.y,v.z),p.push(X,1-S),M.push(x++)}_.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const S=_[M][C],P=_[M+1][C],N=_[M+1][C+1],X=_[M][C+1];(t>0||M!==0)&&(f.push(S,P,X),A+=3),(e>0||M!==s-1)&&(f.push(P,N,X),A+=3)}c.addGroup(u,A,0),u+=A}function E(v){const w=x,A=new ne,b=new k;let C=0;const M=v===!0?t:e,S=v===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),x++;const P=x;for(let N=0;N<=r;N++){const O=N/r*l+o,U=Math.cos(O),D=Math.sin(O);b.x=M*D,b.y=m*S,b.z=M*U,h.push(b.x,b.y,b.z),d.push(0,S,0),A.x=U*.5+.5,A.y=D*.5*S+.5,p.push(A.x,A.y),x++}for(let N=0;N<r;N++){const X=w+N,O=P+N;v===!0?f.push(O,O+1,X):f.push(O+1,O,X),C+=3}c.addGroup(u,C,v===!0?1:2),u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lc extends yn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],a=[];o(r),c(i),f(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const E=new k,v=new k,w=new k;for(let A=0;A<e.length;A+=3)p(e[A+0],E),p(e[A+1],v),p(e[A+2],w),l(E,v,w,g)}function l(g,E,v,w){const A=w+1,b=[];for(let C=0;C<=A;C++){b[C]=[];const M=g.clone().lerp(v,C/A),S=E.clone().lerp(v,C/A),P=A-C;for(let N=0;N<=P;N++)N===0&&C===A?b[C][N]=M:b[C][N]=M.clone().lerp(S,N/P)}for(let C=0;C<A;C++)for(let M=0;M<2*(A-C)-1;M++){const S=Math.floor(M/2);M%2===0?(d(b[C][S+1]),d(b[C+1][S]),d(b[C][S])):(d(b[C][S+1]),d(b[C+1][S+1]),d(b[C+1][S]))}}function c(g){const E=new k;for(let v=0;v<s.length;v+=3)E.x=s[v+0],E.y=s[v+1],E.z=s[v+2],E.normalize().multiplyScalar(g),s[v+0]=E.x,s[v+1]=E.y,s[v+2]=E.z}function f(){const g=new k;for(let E=0;E<s.length;E+=3){g.x=s[E+0],g.y=s[E+1],g.z=s[E+2];const v=m(g)/2/Math.PI+.5,w=u(g)/Math.PI+.5;a.push(v,1-w)}x(),h()}function h(){for(let g=0;g<a.length;g+=6){const E=a[g+0],v=a[g+2],w=a[g+4],A=Math.max(E,v,w),b=Math.min(E,v,w);A>.9&&b<.1&&(E<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),w<.2&&(a[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function p(g,E){const v=g*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function x(){const g=new k,E=new k,v=new k,w=new k,A=new ne,b=new ne,C=new ne;for(let M=0,S=0;M<s.length;M+=9,S+=6){g.set(s[M+0],s[M+1],s[M+2]),E.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),A.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),w.copy(g).add(E).add(v).divideScalar(3);const P=m(w);_(A,S+0,g,P),_(b,S+2,E,P),_(C,S+4,v,P)}}function _(g,E,v,w){w<0&&g.x===1&&(a[E]=g.x-1),v.x===0&&v.z===0&&(a[E]=w/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lc(t.vertices,t.indices,t.radius,t.details)}}class qs extends lc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qs(t.radius,t.detail)}}class Jn extends yn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,h=t/o,d=e/l,p=[],x=[],_=[],m=[];for(let u=0;u<f;u++){const g=u*d-a;for(let E=0;E<c;E++){const v=E*h-s;x.push(v,-g,0),_.push(0,0,1),m.push(E/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<o;g++){const E=g+c*u,v=g+c*(u+1),w=g+1+c*(u+1),A=g+1+c*u;p.push(E,v,A),p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(_,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.widthSegments,t.heightSegments)}}class cc extends yn{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],f=[];let h=t;const d=(e-t)/r,p=new k,x=new ne;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const u=s+m/i*a;p.x=h*Math.cos(u),p.y=h*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,f.push(x.x,x.y)}h+=d}for(let _=0;_<r;_++){const m=_*(i+1);for(let u=0;u<i;u++){const g=u+m,E=g,v=g+i+1,w=g+i+2,A=g+1;o.push(E,v,A),o.push(v,w,A)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class lr extends yn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const f=[],h=new k,d=new k,p=[],x=[],_=[],m=[];for(let u=0;u<=i;u++){const g=[],E=u/i;let v=0;u===0&&a===0?v=.5/e:u===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const A=w/e;h.x=-t*Math.cos(r+A*s)*Math.sin(a+E*o),h.y=t*Math.cos(a+E*o),h.z=t*Math.sin(r+A*s)*Math.sin(a+E*o),x.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-E),g.push(c++)}f.push(g)}for(let u=0;u<i;u++)for(let g=0;g<e;g++){const E=f[u][g+1],v=f[u][g],w=f[u+1][g],A=f[u+1][g+1];(u!==0||a>0)&&p.push(E,v,A),(u!==i-1||l<Math.PI)&&p.push(v,w,A)}this.setIndex(p),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(_,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xd extends fr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qd extends fr{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class es extends fr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yd extends fr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jd extends fr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Kd{constructor(t,e,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){const h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Zd=new Kd;class fc{constructor(t){this.manager=t!==void 0?t:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}fc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cr=new WeakMap;class $d extends fc{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Lo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let h=Cr.get(a);h===void 0&&(h=[],Cr.set(a,h)),h.push({onLoad:e,onError:r})}return a}const o=Fs("img");function l(){f(),e&&e(this);const h=Cr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}Cr.delete(this),s.manager.itemEnd(t)}function c(h){f(),r&&r(h),Lo.remove(`image:${t}`);const d=Cr.get(this)||[];for(let p=0;p<d.length;p++){const x=d[p];x.onError&&x.onError(h)}Cr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Lo.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class _u extends fc{constructor(t){super(t)}load(t,e,i,r){const s=new qe,a=new $d(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class xu extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jd extends xu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new Ee,sf=new k,af=new k;class Qd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vu extends du{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tp extends Qd{constructor(){super(new vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ep extends xu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new tp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class np extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function of(n,t,e,i){const r=ip(i);switch(e){case nu:return n*t;case Ql:return n*t/r.components*r.byteLength;case tc:return n*t/r.components*r.byteLength;case ru:return n*t*2/r.components*r.byteLength;case ec:return n*t*2/r.components*r.byteLength;case iu:return n*t*3/r.components*r.byteLength;case Nn:return n*t*4/r.components*r.byteLength;case nc:return n*t*4/r.components*r.byteLength;case ya:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(n,16)*Math.max(t,8)/4;case il:case sl:return Math.max(n,8)*Math.max(t,8)/2;case ol:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tl:case bl:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wl:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(n){switch(n){case Zn:case Jf:return{byteLength:1,components:1};case Ls:case Qf:case Ws:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case ar:case Zl:case qn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mu(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function rp(n){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){const x=h[d],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const _=h[p];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,rm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h0=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,d0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,S0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,b0=`#define NORMAL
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
}`,A0=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,w0=`#define PHONG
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
}`,R0=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,C0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,P0=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,L0=`#define TOON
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
}`,D0=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,U0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,N0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,O0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:sp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:fp,aomap_fragment:up,aomap_pars_fragment:hp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:_p,iridescence_fragment:xp,bumpmap_pars_fragment:vp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:bp,color_pars_vertex:Ap,color_vertex:wp,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Up,emissivemap_pars_fragment:Ip,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:$p,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Kp,lights_pars_begin:Zp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:rm,lights_fragment_maps:sm,lights_fragment_end:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:fm,map_fragment:um,map_pars_fragment:hm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:_m,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:Mm,morphtarget_vertex:Sm,normal_fragment_begin:ym,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:bm,normal_vertex:Am,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Dm,packing:Um,premultiplied_alpha_fragment:Im,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:jm,specularmap_pars_fragment:Km,tonemapping_fragment:Zm,tonemapping_pars_fragment:$m,transmission_fragment:Jm,transmission_pars_fragment:Qm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:r0,background_frag:s0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:f0,depth_frag:u0,distanceRGBA_vert:h0,distanceRGBA_frag:d0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:_0,meshbasic_vert:x0,meshbasic_frag:v0,meshlambert_vert:M0,meshlambert_frag:S0,meshmatcap_vert:y0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:b0,meshphong_vert:A0,meshphong_frag:w0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:P0,meshtoon_frag:L0,points_vert:D0,points_frag:U0,shadow_vert:I0,shadow_frag:N0,sprite_vert:F0,sprite_frag:O0},ft={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Gn={basic:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new $t(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:nn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:nn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new $t(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:nn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:nn([ft.points,ft.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:nn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:nn([ft.common,ft.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:nn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:nn([ft.sprite,ft.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:nn([ft.common,ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:nn([ft.lights,ft.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Gn.physical={uniforms:nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const _a={r:0,b:0,g:0},Xi=new Cn,B0=new Ee;function k0(n,t,e,i,r,s,a){const o=new $t(0);let l=s===!0?0:1,c,f,h=null,d=0,p=null;function x(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function _(E){let v=!1;const w=x(E);w===null?u(o,l):w&&w.isColor&&(u(w,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,v){const w=x(v);w&&(w.isCubeTexture||w.mapping===Ga)?(f===void 0&&(f=new De(new $n(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:ts(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(Xi)),f.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,(h!==w||d!==w.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,h=w,d=w.version,p=n.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new De(new Jn(2,2),new hi({name:"BackgroundMaterial",uniforms:ts(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,v){E.getRGB(_a,hu(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,v,a)}function g(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(o,l)},render:_,addToRenderList:m,dispose:g}}function z0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(S,P,N,X,O){let U=!1;const D=h(X,N,P);s!==D&&(s=D,c(s.object)),U=p(S,X,N,O),U&&x(S,X,N,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(S,P,N,X),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,P,N){const X=N.wireframe===!0;let O=i[S.id];O===void 0&&(O={},i[S.id]=O);let U=O[P.id];U===void 0&&(U={},O[P.id]=U);let D=U[X];return D===void 0&&(D=d(l()),U[X]=D),D}function d(S){const P=[],N=[],X=[];for(let O=0;O<e;O++)P[O]=0,N[O]=0,X[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:X,object:S,attributes:{},index:null}}function p(S,P,N,X){const O=s.attributes,U=P.attributes;let D=0;const H=N.getAttributes();for(const G in H)if(H[G].location>=0){const et=O[G];let lt=U[G];if(lt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;D++}return s.attributesNum!==D||s.index!==X}function x(S,P,N,X){const O={},U=P.attributes;let D=0;const H=N.getAttributes();for(const G in H)if(H[G].location>=0){let et=U[G];et===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));const lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),O[G]=lt,D++}s.attributes=O,s.attributesNum=D,s.index=X}function _(){const S=s.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function m(S){u(S,0)}function u(S,P){const N=s.newAttributes,X=s.enabledAttributes,O=s.attributeDivisors;N[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),O[S]!==P&&(n.vertexAttribDivisor(S,P),O[S]=P)}function g(){const S=s.newAttributes,P=s.enabledAttributes;for(let N=0,X=P.length;N<X;N++)P[N]!==S[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function E(S,P,N,X,O,U,D){D===!0?n.vertexAttribIPointer(S,P,N,O,U):n.vertexAttribPointer(S,P,N,X,O,U)}function v(S,P,N,X){_();const O=X.attributes,U=N.getAttributes(),D=P.defaultAttributeValues;for(const H in U){const G=U[H];if(G.location>=0){let $=O[H];if($===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const et=$.normalized,lt=$.itemSize,Lt=t.get($);if(Lt===void 0)continue;const _t=Lt.buffer,kt=Lt.type,wt=Lt.bytesPerElement,W=kt===n.INT||kt===n.UNSIGNED_INT||$.gpuType===Zl;if($.isInterleavedBufferAttribute){const Q=$.data,St=Q.stride,Ht=$.offset;if(Q.isInstancedInterleavedBuffer){for(let Tt=0;Tt<G.locationSize;Tt++)u(G.location+Tt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Tt=0;Tt<G.locationSize;Tt++)m(G.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Tt=0;Tt<G.locationSize;Tt++)E(G.location+Tt,lt/G.locationSize,kt,et,St*wt,(Ht+lt/G.locationSize*Tt)*wt,W)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)u(G.location+Q,$.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Q=0;Q<G.locationSize;Q++)E(G.location+Q,lt/G.locationSize,kt,et,lt*wt,lt/G.locationSize*Q*wt,W)}}else if(D!==void 0){const et=D[H];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(G.location,et);break;case 3:n.vertexAttrib3fv(G.location,et);break;case 4:n.vertexAttrib4fv(G.location,et);break;default:n.vertexAttrib1fv(G.location,et)}}}}g()}function w(){C();for(const S in i){const P=i[S];for(const N in P){const X=P[N];for(const O in X)f(X[O].object),delete X[O];delete P[N]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const N in P){const X=P[N];for(const O in X)f(X[O].object),delete X[O];delete P[N]}delete i[S.id]}function b(S){for(const P in i){const N=i[P];if(N[S.id]===void 0)continue;const X=N[S.id];for(const O in X)f(X[O].object),delete X[O];delete N[S.id]}}function C(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function H0(n,t,e){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function a(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function o(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=f[x];e.update(p,i,1)}function l(c,f,h,d){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,h);let x=0;for(let _=0;_<h;_++)x+=f[_]*d[_];e.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G0(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Nn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const C=b===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Zn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==qn&&!C)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:g,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function V0(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new Yi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,p){const x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!r||x===null||x.length===0||s&&!m)s?f(null):c();else{const g=s?0:i,E=g*4;let v=u.clippingState||null;l.value=v,v=f(x,d,E,p);for(let w=0;w!==E;++w)v[w]=e[w];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,p,x){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,x!==!0||m===null){const u=p+_*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,v=p;E!==_;++E,v+=4)a.copy(h[E]).applyMatrix4(g,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function W0(n){let t=new WeakMap;function e(a,o){return o===tl?a.mapping=Zr:o===el&&(a.mapping=$r),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===tl||o===el)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fd(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Nr=4,lf=[.125,.215,.35,.446,.526,.582],Zi=20,Uo=new vu,cf=new $t;let Io=null,No=0,Fo=0,Oo=!1;const ji=(1+Math.sqrt(5))/2,Pr=1/ji,ff=[new k(-ji,Pr,0),new k(ji,Pr,0),new k(-Pr,0,ji),new k(Pr,0,ji),new k(0,ji,-Pr),new k(0,ji,Pr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],X0=new k;class uf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:a=256,position:o=X0}=s;Io=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,No,Fo),this._renderer.xr.enabled=Oo,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Ws,format:Nn,colorSpace:Qr,depthBuffer:!1},r=hf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(s)),this._blurMaterial=Y0(s,t,e)}return r}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,i,r,s){const l=new An(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(cf),h.toneMapping=Ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new di({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new De(new $n,_);let u=!1;const g=t.background;g?g.isColor&&(_.color.copy(g),t.background=null,u=!0):(_.color.copy(cf),u=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[E],s.y,s.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[E]));const w=this._cubeSize;xa(r,v*w,E>2?w:0,w,w),h.setRenderTarget(r),u&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Zr||t.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;xa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Uo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ff[(r-s-1)%ff.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new De(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),_=s/x,m=isFinite(s)?1+Math.floor(f*_):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const u=[];let g=0;for(let b=0;b<Zi;++b){const C=b/_,M=Math.exp(-C*C/2);u.push(M),b===0?g+=M:b<m&&(g+=2*M)}for(let b=0;b<u.length;b++)u[b]=u[b]/g;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=x,d.mipInt.value=E-i;const v=this._sizeLods[r],w=3*v*(r>E-Nr?r-E+Nr:0),A=4*(this._cubeSize-v);xa(e,w,A,3*v,2*v),l.setRenderTarget(e),l.render(h,Uo)}}function q0(n){const t=[],e=[],i=[];let r=n;const s=n-Nr+1+lf.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>n-Nr?l=lf[a-n+Nr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,x=6,_=3,m=2,u=1,g=new Float32Array(_*x*p),E=new Float32Array(m*x*p),v=new Float32Array(u*x*p);for(let A=0;A<p;A++){const b=A%3*2/3-1,C=A>2?0:-1,M=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];g.set(M,_*x*A),E.set(d,m*x*A);const S=[A,A,A,A,A,A];v.set(S,u*x*A)}const w=new yn;w.setAttribute("position",new Mn(g,_)),w.setAttribute("uv",new Mn(E,m)),w.setAttribute("faceIndex",new Mn(v,u)),t.push(w),r>Nr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hf(n,t,e){const i=new or(n,t,e);return i.texture.mapping=Ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Y0(n,t,e){const i=new Float32Array(Zi),r=new k(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function df(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function pf(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function j0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===tl||l===el,f=l===Zr||l===$r;if(c||f){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new uf(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||f&&p&&r(p)?(e===null&&(e=new uf(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function K0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Z0(n,t,e,i){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,x=h.attributes.position;let _=0;if(p!==null){const g=p.array;_=p.version;for(let E=0,v=g.length;E<v;E+=3){const w=g[E+0],A=g[E+1],b=g[E+2];d.push(w,A,A,b,b,w)}}else if(x!==void 0){const g=x.array;_=x.version;for(let E=0,v=g.length/3-1;E<v;E+=3){const w=E+0,A=E+1,b=E+2;d.push(w,A,A,b,b,w)}}else return;const m=new(au(d)?uu:fu)(d,1);m.version=_;const u=s.get(h);u&&t.remove(u),s.set(h,m)}function f(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function $0(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*a),e.update(p,i,1)}function c(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,s,d*a,x),e.update(p,i,x))}function f(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,x);let m=0;for(let u=0;u<x;u++)m+=p[u];e.update(m,i,1)}function h(d,p,x,_){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/a,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,x);let u=0;for(let g=0;g<x;g++)u+=p[g]*_[g];e.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function J0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Q0(n,t,e){const i=new WeakMap,r=new Le;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const x=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let v=0;x===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let w=o.attributes.position.count*v,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*A*4*h),C=new ou(b,w,A,h);C.type=qn,C.needsUpdate=!0;const M=v*4;for(let P=0;P<h;P++){const N=u[P],X=g[P],O=E[P],U=w*A*4*P;for(let D=0;D<N.count;D++){const H=D*M;x===!0&&(r.fromBufferAttribute(N,D),b[U+H+0]=r.x,b[U+H+1]=r.y,b[U+H+2]=r.z,b[U+H+3]=0),_===!0&&(r.fromBufferAttribute(X,D),b[U+H+4]=r.x,b[U+H+5]=r.y,b[U+H+6]=r.z,b[U+H+7]=0),m===!0&&(r.fromBufferAttribute(O,D),b[U+H+8]=r.x,b[U+H+9]=r.y,b[U+H+10]=r.z,b[U+H+11]=O.itemSize===4?r.w:1)}}d={count:h,texture:C,size:new ne(w,A)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];const _=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function tg(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Su=new qe,mf=new mu(1,1),yu=new ou,Eu=new xd,Tu=new pu,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);function ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=gf[r];if(s===void 0&&(s=new Float32Array(r),gf[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wa(n,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function eg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function sg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),Oe(e,i)}}function ag(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;vf.set(i),n.uniformMatrix3fv(this.addr,!1,vf),Oe(e,i)}}function og(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),Oe(e,i)}}function lg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function hg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function gg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=su,s=mf):s=Su,e.setTexture2D(t||s,r)}function _g(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Eu,r)}function xg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Tu,r)}function vg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||yu,r)}function Mg(n){switch(n){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return rg;case 35674:return sg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return fg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}function Sg(n,t){n.uniform1fv(this.addr,t)}function yg(n,t){const e=ls(t,this.size,2);n.uniform2fv(this.addr,e)}function Eg(n,t){const e=ls(t,this.size,3);n.uniform3fv(this.addr,e)}function Tg(n,t){const e=ls(t,this.size,4);n.uniform4fv(this.addr,e)}function bg(n,t){const e=ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ag(n,t){const e=ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wg(n,t){const e=ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rg(n,t){n.uniform1iv(this.addr,t)}function Cg(n,t){n.uniform2iv(this.addr,t)}function Pg(n,t){n.uniform3iv(this.addr,t)}function Lg(n,t){n.uniform4iv(this.addr,t)}function Dg(n,t){n.uniform1uiv(this.addr,t)}function Ug(n,t){n.uniform2uiv(this.addr,t)}function Ig(n,t){n.uniform3uiv(this.addr,t)}function Ng(n,t){n.uniform4uiv(this.addr,t)}function Fg(n,t,e){const i=this.cache,r=t.length,s=Wa(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),Oe(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Su,s[a])}function Og(n,t,e){const i=this.cache,r=t.length,s=Wa(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),Oe(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Eu,s[a])}function Bg(n,t,e){const i=this.cache,r=t.length,s=Wa(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),Oe(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Tu,s[a])}function kg(n,t,e){const i=this.cache,r=t.length,s=Wa(e,r);Fe(i,s)||(n.uniform1iv(this.addr,s),Oe(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||yu,s[a])}function zg(n){switch(n){case 5126:return Sg;case 35664:return yg;case 35665:return Eg;case 35666:return Tg;case 35674:return bg;case 35675:return Ag;case 35676:return wg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ug;case 36295:return Ig;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}class Hg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}}class Gg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}}class Vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function Sf(n,t){n.seq.push(t),n.map[t.id]=t}function Wg(n,t,e){const i=n.name,r=i.length;for(Bo.lastIndex=0;;){const s=Bo.exec(i),a=Bo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sf(e,c===void 0?new Hg(o,n,t):new Gg(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Vg(o),Sf(e,h)),e=h}}}class Aa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Wg(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function yf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Xg=37297;let qg=0;function Yg(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ef=new Qt;function jg(n){ce._getMatrix(Ef,ce.workingColorSpace,n);const t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case La:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Yg(n.getShaderSource(t),o)}else return s}function Kg(n,t){const e=jg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zg(n,t){let e;switch(t){case Lh:e="Linear";break;case Dh:e="Reinhard";break;case Uh:e="Cineon";break;case Ih:e="ACESFilmic";break;case Fh:e="AgX";break;case Oh:e="Neutral";break;case Nh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const va=new k;function $g(){ce.getLuminanceCoefficients(va);const n=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Qg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Es(n){return n!==""}function bf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(e1,i1)}const n1=new Map;function i1(n,t){let e=ee[t];if(e===void 0){const i=n1.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}const r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(n){return n.replace(r1,s1)}function s1(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function a1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function o1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zr:case $r:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $r:t="ENVMAP_MODE_REFRACTION";break}return t}function c1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ha:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Ph:t="ENVMAP_BLENDING_ADD";break}return t}function f1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function u1(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=a1(e),c=o1(e),f=l1(e),h=c1(e),d=f1(e),p=Jg(e),x=Qg(s),_=r.createProgram();let m,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Es).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Es).join(`
`),u.length>0&&(u+=`
`)):(m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),u=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Kg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=Ll(a),a=bf(a,e),a=Af(a,e),o=Ll(o),o=bf(o,e),o=Af(o,e),a=wf(a),o=wf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=g+m+a,v=g+u+o,w=yf(r,r.VERTEX_SHADER,E),A=yf(r,r.FRAGMENT_SHADER,v);r.attachShader(_,w),r.attachShader(_,A),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(P){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",X=r.getShaderInfoLog(w)||"",O=r.getShaderInfoLog(A)||"",U=N.trim(),D=X.trim(),H=O.trim();let G=!0,$=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,A);else{const et=Tf(r,w,"vertex"),lt=Tf(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+et+`
`+lt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||H==="")&&($=!1);$&&(P.diagnostics={runnable:G,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:H,prefix:u}})}r.deleteShader(w),r.deleteShader(A),C=new Aa(r,_),M=t1(r,_)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,Xg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let h1=0;class d1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new p1(t),e.set(t,i)),i}}class p1{constructor(t){this.id=h1++,this.code=t,this.usedTimes=0}}function m1(n,t,e,i,r,s,a){const o=new lu,l=new d1,c=new Set,f=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,P,N,X){const O=N.fog,U=X.geometry,D=M.isMeshStandardMaterial?N.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),G=H&&H.mapping===Ga?H.image.height:null,$=x[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,lt=et!==void 0?et.length:0;let Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let _t,kt,wt,W;if($){const fe=Gn[$];_t=fe.vertexShader,kt=fe.fragmentShader}else _t=M.vertexShader,kt=M.fragmentShader,l.update(M),wt=l.getVertexShaderID(M),W=l.getFragmentShaderID(M);const Q=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Ht=X.isInstancedMesh===!0,Tt=X.isBatchedMesh===!0,jt=!!M.map,je=!!M.matcap,L=!!H,Te=!!M.aoMap,Kt=!!M.lightMap,Vt=!!M.bumpMap,Rt=!!M.normalMap,be=!!M.displacementMap,Ct=!!M.emissiveMap,te=!!M.metalnessMap,ke=!!M.roughnessMap,Ue=M.anisotropy>0,R=M.clearcoat>0,y=M.dispersion>0,V=M.iridescence>0,Z=M.sheen>0,tt=M.transmission>0,K=Ue&&!!M.anisotropyMap,It=R&&!!M.clearcoatMap,ot=R&&!!M.clearcoatNormalMap,Pt=R&&!!M.clearcoatRoughnessMap,Dt=V&&!!M.iridescenceMap,rt=V&&!!M.iridescenceThicknessMap,pt=Z&&!!M.sheenColorMap,Gt=Z&&!!M.sheenRoughnessMap,Ut=!!M.specularMap,ut=!!M.specularColorMap,Jt=!!M.specularIntensityMap,I=tt&&!!M.transmissionMap,st=tt&&!!M.thicknessMap,ct=!!M.gradientMap,yt=!!M.alphaMap,nt=M.alphaTest>0,J=!!M.alphaHash,At=!!M.extensions;let qt=Ai;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(qt=n.toneMapping);const ve={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:_t,fragmentShader:kt,defines:M.defines,customVertexShaderID:wt,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&X._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&X.instanceColor!==null,instancingMorph:Ht&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qr,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:je,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:G,aoMap:Te,lightMap:Kt,bumpMap:Vt,normalMap:Rt,displacementMap:d&&be,emissiveMap:Ct,normalMapObjectSpace:Rt&&M.normalMapType===Hh,normalMapTangentSpace:Rt&&M.normalMapType===Va,metalnessMap:te,roughnessMap:ke,anisotropy:Ue,anisotropyMap:K,clearcoat:R,clearcoatMap:It,clearcoatNormalMap:ot,clearcoatRoughnessMap:Pt,dispersion:y,iridescence:V,iridescenceMap:Dt,iridescenceThicknessMap:rt,sheen:Z,sheenColorMap:pt,sheenRoughnessMap:Gt,specularMap:Ut,specularColorMap:ut,specularIntensityMap:Jt,transmission:tt,transmissionMap:I,thicknessMap:st,gradientMap:ct,opaque:M.transparent===!1&&M.blending===kr&&M.alphaToCoverage===!1,alphaMap:yt,alphaTest:nt,alphaHash:J,combine:M.combine,mapUv:jt&&_(M.map.channel),aoMapUv:Te&&_(M.aoMap.channel),lightMapUv:Kt&&_(M.lightMap.channel),bumpMapUv:Vt&&_(M.bumpMap.channel),normalMapUv:Rt&&_(M.normalMap.channel),displacementMapUv:be&&_(M.displacementMap.channel),emissiveMapUv:Ct&&_(M.emissiveMap.channel),metalnessMapUv:te&&_(M.metalnessMap.channel),roughnessMapUv:ke&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:It&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(M.sheenRoughnessMap.channel),specularMapUv:Ut&&_(M.specularMap.channel),specularColorMapUv:ut&&_(M.specularColorMap.channel),specularIntensityMapUv:Jt&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:st&&_(M.thicknessMap.channel),alphaMapUv:yt&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Rt||Ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!U.attributes.uv&&(jt||yt),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:X.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:Ct&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function u(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(g(S,M),E(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function g(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function E(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const S=x[M.type];let P;if(S){const N=Gn[S];P=Dd.clone(N.uniforms)}else P=M.uniforms;return P}function w(M,S){let P;for(let N=0,X=f.length;N<X;N++){const O=f[N];if(O.cacheKey===S){P=O,++P.usedTimes;break}}return P===void 0&&(P=new u1(n,S,M,s),f.push(P)),P}function A(M){if(--M.usedTimes===0){const S=f.indexOf(M);f[S]=f[f.length-1],f.pop(),M.destroy()}}function b(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:b,programs:f,dispose:C}}function g1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function _1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pf(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(h,d,p,x,_,m){let u=n[t];return u===void 0?(u={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},n[t]=u):(u.id=h.id,u.object=h,u.geometry=d,u.material=p,u.groupOrder=x,u.renderOrder=h.renderOrder,u.z=_,u.group=m),t++,u}function o(h,d,p,x,_,m){const u=a(h,d,p,x,_,m);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):e.push(u)}function l(h,d,p,x,_,m){const u=a(h,d,p,x,_,m);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):e.unshift(u)}function c(h,d){e.length>1&&e.sort(h||_1),i.length>1&&i.sort(d||Cf),r.length>1&&r.sort(d||Cf)}function f(){for(let h=t,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function x1(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new Pf,n.set(i,[a])):r>=s.length?(a=new Pf,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function v1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function M1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let S1=0;function y1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function E1(n){const t=new v1,e=M1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,s=new Ee,a=new Ee;function o(c){let f=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,x=0,_=0,m=0,u=0,g=0,E=0,v=0,w=0,A=0,b=0;c.sort(y1);for(let M=0,S=c.length;M<S;M++){const P=c[M],N=P.color,X=P.intensity,O=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=N.r*X,h+=N.g*X,d+=N.b*X;else if(P.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(P.sh.coefficients[D],X);b++}else if(P.isDirectionalLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=P.shadow.matrix,g++}i.directional[p]=D,p++}else if(P.isSpotLight){const D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(N).multiplyScalar(X),D.distance=O,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,i.spot[_]=D;const H=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=H.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=U,v++}_++}else if(P.isRectAreaLight){const D=t.get(P);D.color.copy(N).multiplyScalar(X),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=D,m++}else if(P.isPointLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const H=P.shadow,G=e.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,i.pointShadow[x]=G,i.pointShadowMap[x]=U,i.pointShadowMatrix[x]=P.shadow.matrix,E++}i.point[x]=D,x++}else if(P.isHemisphereLight){const D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(X),D.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[u]=D,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==g||C.numPointShadows!==E||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=v+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,C.directionalLength=p,C.pointLength=x,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=g,C.numPointShadows=E,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=b,i.version=S1++)}function l(c,f){let h=0,d=0,p=0,x=0,_=0;const m=f.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){const E=c[u];if(E.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(E.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const v=i.rectArea[x];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Lf(n){const t=new E1(n),e=[],i=[];function r(f){c.camera=f,e.length=0,i.length=0}function s(f){e.push(f)}function a(f){i.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function T1(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Lf(n),t.set(r,[o])):s>=a.length?(o=new Lf(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
}`;function w1(n,t,e){let i=new ac;const r=new ne,s=new ne,a=new Le,o=new Yd({depthPacking:zh}),l=new jd,c={},f=e.maxTextureSize,h={[Di]:on,[on]:Di,[wn]:wn},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:b1,fragmentShader:A1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const x=new yn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let u=this.type;this.render=function(A,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const X=u!==ai&&this.type===ai,O=u===ai&&this.type!==ai;for(let U=0,D=A.length;U<D;U++){const H=A[U],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const $=G.getFrameExtents();if(r.multiply($),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/$.x),r.x=s.x*$.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/$.y),r.y=s.y*$.y,G.mapSize.y=s.y)),G.map===null||X===!0||O===!0){const lt=this.type!==ai?{minFilter:vn,magFilter:vn}:{};G.map!==null&&G.map.dispose(),G.map=new or(r.x,r.y,lt),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const et=G.getViewportCount();for(let lt=0;lt<et;lt++){const Lt=G.getViewport(lt);a.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),N.viewport(a),G.updateMatrices(H,lt),i=G.getFrustum(),v(b,C,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===ai&&g(G,C),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,P)};function g(A,b){const C=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new or(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,C,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,C,p,_,null)}function E(A,b,C,M){let S=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const N=S.uuid,X=b.uuid;let O=c[N];O===void 0&&(O={},c[N]=O);let U=O[X];U===void 0&&(U=S.clone(),O[X]=U,b.addEventListener("dispose",w)),S=U}if(S.visible=b.visible,S.wireframe=b.wireframe,M===ai?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=n.properties.get(S);N.light=C}return S}function v(A,b,C,M,S){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ai)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const X=t.update(A),O=A.material;if(Array.isArray(O)){const U=X.groups;for(let D=0,H=U.length;D<H;D++){const G=U[D],$=O[G.materialIndex];if($&&$.visible){const et=E(A,$,M,S);A.onBeforeShadow(n,A,b,C,X,et,G),n.renderBufferDirect(C,null,X,et,A,G),A.onAfterShadow(n,A,b,C,X,et,G)}}}else if(O.visible){const U=E(A,O,M,S);A.onBeforeShadow(n,A,b,C,X,U,null),n.renderBufferDirect(C,null,X,U,A,null),A.onAfterShadow(n,A,b,C,X,U,null)}}const N=A.children;for(let X=0,O=N.length;X<O;X++)v(N[X],b,C,M,S)}function w(A){A.target.removeEventListener("dispose",w);for(const C in c){const M=c[C],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const R1={[Yo]:jo,[Ko]:Jo,[Zo]:Qo,[Kr]:$o,[jo]:Yo,[Jo]:Ko,[Qo]:Zo,[$o]:Kr};function C1(n,t){function e(){let I=!1;const st=new Le;let ct=null;const yt=new Le(0,0,0,0);return{setMask:function(nt){ct!==nt&&!I&&(n.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){I=nt},setClear:function(nt,J,At,qt,ve){ve===!0&&(nt*=qt,J*=qt,At*=qt),st.set(nt,J,At,qt),yt.equals(st)===!1&&(n.clearColor(nt,J,At,qt),yt.copy(st))},reset:function(){I=!1,ct=null,yt.set(-1,0,0,0)}}}function i(){let I=!1,st=!1,ct=null,yt=null,nt=null;return{setReversed:function(J){if(st!==J){const At=t.get("EXT_clip_control");J?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),st=J;const qt=nt;nt=null,this.setClear(qt)}},getReversed:function(){return st},setTest:function(J){J?Q(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(J){ct!==J&&!I&&(n.depthMask(J),ct=J)},setFunc:function(J){if(st&&(J=R1[J]),yt!==J){switch(J){case Yo:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case Ko:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=J}},setLocked:function(J){I=J},setClear:function(J){nt!==J&&(st&&(J=1-J),n.clearDepth(J),nt=J)},reset:function(){I=!1,ct=null,yt=null,nt=null,st=!1}}}function r(){let I=!1,st=null,ct=null,yt=null,nt=null,J=null,At=null,qt=null,ve=null;return{setTest:function(fe){I||(fe?Q(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(fe){st!==fe&&!I&&(n.stencilMask(fe),st=fe)},setFunc:function(fe,Qn,Hn){(ct!==fe||yt!==Qn||nt!==Hn)&&(n.stencilFunc(fe,Qn,Hn),ct=fe,yt=Qn,nt=Hn)},setOp:function(fe,Qn,Hn){(J!==fe||At!==Qn||qt!==Hn)&&(n.stencilOp(fe,Qn,Hn),J=fe,At=Qn,qt=Hn)},setLocked:function(fe){I=fe},setClear:function(fe){ve!==fe&&(n.clearStencil(fe),ve=fe)},reset:function(){I=!1,st=null,ct=null,yt=null,nt=null,J=null,At=null,qt=null,ve=null}}}const s=new e,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let f={},h={},d=new WeakMap,p=[],x=null,_=!1,m=null,u=null,g=null,E=null,v=null,w=null,A=null,b=new $t(0,0,0),C=0,M=!1,S=null,P=null,N=null,X=null,O=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,H=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=H>=2);let $=null,et={};const lt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),_t=new Le().fromArray(lt),kt=new Le().fromArray(Lt);function wt(I,st,ct,yt){const nt=new Uint8Array(4),J=n.createTexture();n.bindTexture(I,J),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<ct;At++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(st+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return J}const W={};W[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Kr),Vt(!1),Rt(Pc),Q(n.CULL_FACE),Te(bi);function Q(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function St(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function Ht(I,st){return h[I]!==st?(n.bindFramebuffer(I,st),h[I]=st,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Tt(I,st){let ct=p,yt=!1;if(I){ct=d.get(st),ct===void 0&&(ct=[],d.set(st,ct));const nt=I.textures;if(ct.length!==nt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let J=0,At=nt.length;J<At;J++)ct[J]=n.COLOR_ATTACHMENT0+J;ct.length=nt.length,yt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,yt=!0);yt&&n.drawBuffers(ct)}function jt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const je={[Ki]:n.FUNC_ADD,[hh]:n.FUNC_SUBTRACT,[dh]:n.FUNC_REVERSE_SUBTRACT};je[ph]=n.MIN,je[mh]=n.MAX;const L={[gh]:n.ZERO,[_h]:n.ONE,[xh]:n.SRC_COLOR,[Xo]:n.SRC_ALPHA,[Th]:n.SRC_ALPHA_SATURATE,[yh]:n.DST_COLOR,[Mh]:n.DST_ALPHA,[vh]:n.ONE_MINUS_SRC_COLOR,[qo]:n.ONE_MINUS_SRC_ALPHA,[Eh]:n.ONE_MINUS_DST_COLOR,[Sh]:n.ONE_MINUS_DST_ALPHA,[bh]:n.CONSTANT_COLOR,[Ah]:n.ONE_MINUS_CONSTANT_COLOR,[wh]:n.CONSTANT_ALPHA,[Rh]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(I,st,ct,yt,nt,J,At,qt,ve,fe){if(I===bi){_===!0&&(St(n.BLEND),_=!1);return}if(_===!1&&(Q(n.BLEND),_=!0),I!==uh){if(I!==m||fe!==M){if((u!==Ki||v!==Ki)&&(n.blendEquation(n.FUNC_ADD),u=Ki,v=Ki),fe)switch(I){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}g=null,E=null,w=null,A=null,b.set(0,0,0),C=0,m=I,M=fe}return}nt=nt||st,J=J||ct,At=At||yt,(st!==u||nt!==v)&&(n.blendEquationSeparate(je[st],je[nt]),u=st,v=nt),(ct!==g||yt!==E||J!==w||At!==A)&&(n.blendFuncSeparate(L[ct],L[yt],L[J],L[At]),g=ct,E=yt,w=J,A=At),(qt.equals(b)===!1||ve!==C)&&(n.blendColor(qt.r,qt.g,qt.b,ve),b.copy(qt),C=ve),m=I,M=!1}function Kt(I,st){I.side===wn?St(n.CULL_FACE):Q(n.CULL_FACE);let ct=I.side===on;st&&(ct=!ct),Vt(ct),I.blending===kr&&I.transparent===!1?Te(bi):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const yt=I.stencilWrite;o.setTest(yt),yt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ct(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function Rt(I){I!==lh?(Q(n.CULL_FACE),I!==P&&(I===Pc?n.cullFace(n.BACK):I===ch?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),P=I}function be(I){I!==N&&(D&&n.lineWidth(I),N=I)}function Ct(I,st,ct){I?(Q(n.POLYGON_OFFSET_FILL),(X!==st||O!==ct)&&(n.polygonOffset(st,ct),X=st,O=ct)):St(n.POLYGON_OFFSET_FILL)}function te(I){I?Q(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function ke(I){I===void 0&&(I=n.TEXTURE0+U-1),$!==I&&(n.activeTexture(I),$=I)}function Ue(I,st,ct){ct===void 0&&($===null?ct=n.TEXTURE0+U-1:ct=$);let yt=et[ct];yt===void 0&&(yt={type:void 0,texture:void 0},et[ct]=yt),(yt.type!==I||yt.texture!==st)&&($!==ct&&(n.activeTexture(ct),$=ct),n.bindTexture(I,st||W[I]),yt.type=I,yt.texture=st)}function R(){const I=et[$];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(I){_t.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),_t.copy(I))}function Gt(I){kt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),kt.copy(I))}function Ut(I,st){let ct=c.get(st);ct===void 0&&(ct=new WeakMap,c.set(st,ct));let yt=ct.get(I);yt===void 0&&(yt=n.getUniformBlockIndex(st,I.name),ct.set(I,yt))}function ut(I,st){const yt=c.get(st).get(I);l.get(st)!==yt&&(n.uniformBlockBinding(st,yt,I.__bindingPointIndex),l.set(st,yt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},$=null,et={},h={},d=new WeakMap,p=[],x=null,_=!1,m=null,u=null,g=null,E=null,v=null,w=null,A=null,b=new $t(0,0,0),C=0,M=!1,S=null,P=null,N=null,X=null,O=null,_t.set(0,0,n.canvas.width,n.canvas.height),kt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:St,bindFramebuffer:Ht,drawBuffers:Tt,useProgram:jt,setBlending:Te,setMaterial:Kt,setFlipSided:Vt,setCullFace:Rt,setLineWidth:be,setPolygonOffset:Ct,setScissorTest:te,activeTexture:ke,bindTexture:Ue,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:Dt,texImage3D:rt,updateUBOMapping:Ut,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:Pt,texSubImage2D:Z,texSubImage3D:tt,compressedTexSubImage2D:K,compressedTexSubImage3D:It,scissor:pt,viewport:Gt,reset:Jt}}function P1(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,f=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,y){return p?new OffscreenCanvas(R,y):Fs("canvas")}function _(R,y,V){let Z=1;const tt=Ue(R);if((tt.width>V||tt.height>V)&&(Z=V/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(Z*tt.width),It=Math.floor(Z*tt.height);h===void 0&&(h=x(K,It));const ot=y?x(K,It):h;return ot.width=K,ot.height=It,ot.getContext("2d").drawImage(R,0,0,K,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+It+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function u(R){n.generateMipmap(R)}function g(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,y,V,Z,tt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=y;if(y===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),y===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),y===n.RGBA){const It=tt?La:ce.getTransfer(Z);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=It===ge?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,y){let V;return R?y===null||y===ar||y===Ds?V=n.DEPTH24_STENCIL8:y===qn?V=n.DEPTH32F_STENCIL8:y===Ls&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ar||y===Ds?V=n.DEPTH_COMPONENT24:y===qn?V=n.DEPTH_COMPONENT32F:y===Ls&&(V=n.DEPTH_COMPONENT16),V}function w(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Xn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){const y=R.target;y.removeEventListener("dispose",A),C(y),y.isVideoTexture&&f.delete(y)}function b(R){const y=R.target;y.removeEventListener("dispose",b),S(y)}function C(R){const y=i.get(R);if(y.__webglInit===void 0)return;const V=R.source,Z=d.get(V);if(Z){const tt=Z[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(R),Object.keys(Z).length===0&&d.delete(V)}i.remove(R)}function M(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const V=R.source,Z=d.get(V);delete Z[y.__cacheKey],a.memory.textures--}function S(R){const y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let tt=0;tt<y.__webglFramebuffer[Z].length;tt++)n.deleteFramebuffer(y.__webglFramebuffer[Z][tt]);else n.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[Z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=R.textures;for(let Z=0,tt=V.length;Z<tt;Z++){const K=i.get(V[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[Z])}i.remove(R)}let P=0;function N(){P=0}function X(){const R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function O(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function U(R,y){const V=i.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,R,y);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function D(R,y){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){W(V,R,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function H(R,y){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){W(V,R,y);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function G(R,y){const V=i.get(R);if(R.version>0&&V.__version!==R.version){Q(V,R,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}const $={[Jr]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},et={[vn]:n.NEAREST,[Bh]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},lt={[Gh]:n.NEVER,[jh]:n.ALWAYS,[Vh]:n.LESS,[su]:n.LEQUAL,[Wh]:n.EQUAL,[Yh]:n.GEQUAL,[Xh]:n.GREATER,[qh]:n.NOTEQUAL};function Lt(R,y){if(y.type===qn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Xn||y.magFilter===oo||y.magFilter===Js||y.magFilter===tr||y.minFilter===Xn||y.minFilter===oo||y.minFilter===Js||y.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,$[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,$[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,$[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,et[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,et[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,lt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==Js&&y.minFilter!==tr||y.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function _t(R,y){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A));const Z=y.source;let tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));const K=O(y);if(K!==R.__cacheKey){tt[K]===void 0&&(tt[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[K].usedTimes++;const It=tt[R.__cacheKey];It!==void 0&&(tt[R.__cacheKey].usedTimes--,It.usedTimes===0&&M(y)),R.__cacheKey=K,R.__webglTexture=tt[K].texture}return V}function kt(R,y,V){return Math.floor(Math.floor(R/V)/y)}function wt(R,y,V,Z){const K=R.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,Z,y.data);else{K.sort((rt,pt)=>rt.start-pt.start);let It=0;for(let rt=1;rt<K.length;rt++){const pt=K[It],Gt=K[rt],Ut=pt.start+pt.count,ut=kt(Gt.start,y.width,4),Jt=kt(pt.start,y.width,4);Gt.start<=Ut+1&&ut===Jt&&kt(Gt.start+Gt.count-1,y.width,4)===ut?pt.count=Math.max(pt.count,Gt.start+Gt.count-pt.start):(++It,K[It]=Gt)}K.length=It+1;const ot=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let rt=0,pt=K.length;rt<pt;rt++){const Gt=K[rt],Ut=Math.floor(Gt.start/4),ut=Math.ceil(Gt.count/4),Jt=Ut%y.width,I=Math.floor(Ut/y.width),st=ut,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,Jt,I,st,ct,V,Z,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function W(R,y,V){let Z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=n.TEXTURE_3D);const tt=_t(R,y),K=y.source;e.bindTexture(Z,R.__webglTexture,n.TEXTURE0+V);const It=i.get(K);if(K.version!==It.__version||tt===!0){e.activeTexture(n.TEXTURE0+V);const ot=ce.getPrimaries(ce.workingColorSpace),Pt=y.colorSpace===yi?null:ce.getPrimaries(y.colorSpace),Dt=y.colorSpace===yi||ot===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let rt=_(y.image,!1,r.maxTextureSize);rt=ke(y,rt);const pt=s.convert(y.format,y.colorSpace),Gt=s.convert(y.type);let Ut=E(y.internalFormat,pt,Gt,y.colorSpace,y.isVideoTexture);Lt(Z,y);let ut;const Jt=y.mipmaps,I=y.isVideoTexture!==!0,st=It.__version===void 0||tt===!0,ct=K.dataReady,yt=w(y,rt);if(y.isDepthTexture)Ut=v(y.format===Is,y.type),st&&(I?e.texStorage2D(n.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,rt.width,rt.height,0,pt,Gt,null));else if(y.isDataTexture)if(Jt.length>0){I&&st&&e.texStorage2D(n.TEXTURE_2D,yt,Ut,Jt[0].width,Jt[0].height);for(let nt=0,J=Jt.length;nt<J;nt++)ut=Jt[nt],I?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,pt,Gt,ut.data):e.texImage2D(n.TEXTURE_2D,nt,Ut,ut.width,ut.height,0,pt,Gt,ut.data);y.generateMipmaps=!1}else I?(st&&e.texStorage2D(n.TEXTURE_2D,yt,Ut,rt.width,rt.height),ct&&wt(y,rt,pt,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ut,rt.width,rt.height,0,pt,Gt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){I&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ut,Jt[0].width,Jt[0].height,rt.depth);for(let nt=0,J=Jt.length;nt<J;nt++)if(ut=Jt[nt],y.format!==Nn)if(pt!==null)if(I){if(ct)if(y.layerUpdates.size>0){const At=of(ut.width,ut.height,y.format,y.type);for(const qt of y.layerUpdates){const ve=ut.data.subarray(qt*At/ut.data.BYTES_PER_ELEMENT,(qt+1)*At/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,qt,ut.width,ut.height,1,pt,ve)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,pt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Ut,ut.width,ut.height,rt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,rt.depth,pt,Gt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Ut,ut.width,ut.height,rt.depth,0,pt,Gt,ut.data)}else{I&&st&&e.texStorage2D(n.TEXTURE_2D,yt,Ut,Jt[0].width,Jt[0].height);for(let nt=0,J=Jt.length;nt<J;nt++)ut=Jt[nt],y.format!==Nn?pt!==null?I?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,pt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Ut,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ut.width,ut.height,pt,Gt,ut.data):e.texImage2D(n.TEXTURE_2D,nt,Ut,ut.width,ut.height,0,pt,Gt,ut.data)}else if(y.isDataArrayTexture)if(I){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ut,rt.width,rt.height,rt.depth),ct)if(y.layerUpdates.size>0){const nt=of(rt.width,rt.height,y.format,y.type);for(const J of y.layerUpdates){const At=rt.data.subarray(J*nt/rt.data.BYTES_PER_ELEMENT,(J+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,pt,Gt,At)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Gt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,pt,Gt,rt.data);else if(y.isData3DTexture)I?(st&&e.texStorage3D(n.TEXTURE_3D,yt,Ut,rt.width,rt.height,rt.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Gt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,pt,Gt,rt.data);else if(y.isFramebufferTexture){if(st)if(I)e.texStorage2D(n.TEXTURE_2D,yt,Ut,rt.width,rt.height);else{let nt=rt.width,J=rt.height;for(let At=0;At<yt;At++)e.texImage2D(n.TEXTURE_2D,At,Ut,nt,J,0,pt,Gt,null),nt>>=1,J>>=1}}else if(Jt.length>0){if(I&&st){const nt=Ue(Jt[0]);e.texStorage2D(n.TEXTURE_2D,yt,Ut,nt.width,nt.height)}for(let nt=0,J=Jt.length;nt<J;nt++)ut=Jt[nt],I?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt,Gt,ut):e.texImage2D(n.TEXTURE_2D,nt,Ut,pt,Gt,ut);y.generateMipmaps=!1}else if(I){if(st){const nt=Ue(rt);e.texStorage2D(n.TEXTURE_2D,yt,Ut,nt.width,nt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Gt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,pt,Gt,rt);m(y)&&u(Z),It.__version=K.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Q(R,y,V){if(y.image.length!==6)return;const Z=_t(R,y),tt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);const K=i.get(tt);if(tt.version!==K.__version||Z===!0){e.activeTexture(n.TEXTURE0+V);const It=ce.getPrimaries(ce.workingColorSpace),ot=y.colorSpace===yi?null:ce.getPrimaries(y.colorSpace),Pt=y.colorSpace===yi||It===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Dt=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!Dt&&!rt?pt[J]=_(y.image[J],!0,r.maxCubemapSize):pt[J]=rt?y.image[J].image:y.image[J],pt[J]=ke(y,pt[J]);const Gt=pt[0],Ut=s.convert(y.format,y.colorSpace),ut=s.convert(y.type),Jt=E(y.internalFormat,Ut,ut,y.colorSpace),I=y.isVideoTexture!==!0,st=K.__version===void 0||Z===!0,ct=tt.dataReady;let yt=w(y,Gt);Lt(n.TEXTURE_CUBE_MAP,y);let nt;if(Dt){I&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Jt,Gt.width,Gt.height);for(let J=0;J<6;J++){nt=pt[J].mipmaps;for(let At=0;At<nt.length;At++){const qt=nt[At];y.format!==Nn?Ut!==null?I?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,0,0,qt.width,qt.height,Ut,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,Jt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,0,0,qt.width,qt.height,Ut,ut,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,Jt,qt.width,qt.height,0,Ut,ut,qt.data)}}}else{if(nt=y.mipmaps,I&&st){nt.length>0&&yt++;const J=Ue(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Jt,J.width,J.height)}for(let J=0;J<6;J++)if(rt){I?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,Ut,ut,pt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,pt[J].width,pt[J].height,0,Ut,ut,pt[J].data);for(let At=0;At<nt.length;At++){const ve=nt[At].image[J].image;I?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,0,0,ve.width,ve.height,Ut,ut,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,Jt,ve.width,ve.height,0,Ut,ut,ve.data)}}else{I?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,ut,pt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Ut,ut,pt[J]);for(let At=0;At<nt.length;At++){const qt=nt[At];I?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,0,0,Ut,ut,qt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,Jt,Ut,ut,qt.image[J])}}}m(y)&&u(n.TEXTURE_CUBE_MAP),K.__version=tt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function St(R,y,V,Z,tt,K){const It=s.convert(V.format,V.colorSpace),ot=s.convert(V.type),Pt=E(V.internalFormat,It,ot,V.colorSpace),Dt=i.get(y),rt=i.get(V);if(rt.__renderTarget=y,!Dt.__hasExternalTextures){const pt=Math.max(1,y.width>>K),Gt=Math.max(1,y.height>>K);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,Pt,pt,Gt,y.depth,0,It,ot,null):e.texImage2D(tt,K,Pt,pt,Gt,0,It,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,tt,rt.__webglTexture,0,be(y)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,tt,rt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(R,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const Z=y.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,K=v(y.stencilBuffer,tt),It=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=be(y);Ct(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,K,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,K,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,K,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,R)}else{const Z=y.textures;for(let tt=0;tt<Z.length;tt++){const K=Z[tt],It=s.convert(K.format,K.colorSpace),ot=s.convert(K.type),Pt=E(K.internalFormat,It,ot,K.colorSpace),Dt=be(y);V&&Ct(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Pt,y.width,y.height):Ct(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Pt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),U(y.depthTexture,0);const tt=Z.__webglTexture,K=be(y);if(y.depthTexture.format===Us)Ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(y.depthTexture.format===Is)Ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function jt(R){const y=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=Z}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Z=R.texture.mipmaps;Z&&Z.length>0?Tt(y.__webglFramebuffer[0],R):Tt(y.__webglFramebuffer,R)}else if(V){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ht(y.__webglDepthbuffer[Z],R,!1);else{const tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,K)}}else{const Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ht(y.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function je(R,y,V){const Z=i.get(R);y!==void 0&&St(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&jt(R)}function L(R){const y=R.texture,V=i.get(R),Z=i.get(y);R.addEventListener("dispose",b);const tt=R.textures,K=R.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=y.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let Pt=0;Pt<y.mipmaps.length;Pt++)V.__webglFramebuffer[ot][Pt]=n.createFramebuffer()}else V.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)V.__webglFramebuffer[ot]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(It)for(let ot=0,Pt=tt.length;ot<Pt;ot++){const Dt=i.get(tt[ot]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ct(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<tt.length;ot++){const Pt=tt[ot];V.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const Dt=s.convert(Pt.format,Pt.colorSpace),rt=s.convert(Pt.type),pt=E(Pt.internalFormat,Dt,rt,Pt.colorSpace,R.isXRRenderTarget===!0),Gt=be(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,pt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)St(V.__webglFramebuffer[ot][Pt],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt);else St(V.__webglFramebuffer[ot],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(y)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ot=0,Pt=tt.length;ot<Pt;ot++){const Dt=tt[ot],rt=i.get(Dt);let pt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,rt.__webglTexture),Lt(pt,Dt),St(V.__webglFramebuffer,R,Dt,n.COLOR_ATTACHMENT0+ot,pt,0),m(Dt)&&u(pt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Lt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)St(V.__webglFramebuffer[Pt],R,y,n.COLOR_ATTACHMENT0,ot,Pt);else St(V.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,ot,0);m(y)&&u(ot),e.unbindTexture()}R.depthBuffer&&jt(R)}function Te(R){const y=R.textures;for(let V=0,Z=y.length;V<Z;V++){const tt=y[V];if(m(tt)){const K=g(R),It=i.get(tt).__webglTexture;e.bindTexture(K,It),u(K),e.unbindTexture()}}}const Kt=[],Vt=[];function Rt(R){if(R.samples>0){if(Ct(R)===!1){const y=R.textures,V=R.width,Z=R.height;let tt=n.COLOR_BUFFER_BIT;const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(R),ot=y.length>1;if(ot)for(let Dt=0;Dt<y.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Pt=R.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<y.length;Dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);const rt=i.get(y[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,tt,n.NEAREST),l===!0&&(Kt.length=0,Vt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Kt.push(K),Vt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Dt=0;Dt<y.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);const rt=i.get(y[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function be(R){return Math.min(r.maxSamples,R.samples)}function Ct(R){const y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function te(R){const y=a.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function ke(R,y){const V=R.colorSpace,Z=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Qr&&V!==yi&&(ce.getTransfer(V)===ge?(Z!==Nn||tt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=je,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ct}function L1(n,t){function e(i,r=yi){let s;const a=ce.getTransfer(r);if(i===Zn)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Nn)return n.RGBA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Is)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===ya||i===Ea||i===Ta||i===ba)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===rl||i===sl||i===al)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===ll||i===cl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ol||i===ll)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fl||i===ul||i===hl||i===dl||i===pl||i===ml||i===gl||i===_l||i===xl||i===vl||i===Ml||i===Sl||i===yl||i===El)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===bl||i===Al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Tl)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Rl||i===Cl||i===Pl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new gu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new hi({vertexShader:D1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N1 extends ss{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,p=null,x=null;const _=typeof XRWebGLBinding<"u",m=new I1,u={},g=e.getContextAttributes();let E=null,v=null;const w=[],A=[],b=new ne;let C=null;const M=new An;M.viewport=new Le;const S=new An;S.viewport=new Le;const P=[M,S],N=new np;let X=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=w[W];return Q===void 0&&(Q=new Co,w[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=w[W];return Q===void 0&&(Q=new Co,w[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=w[W];return Q===void 0&&(Q=new Co,w[W]=Q),Q.getHandSpace()};function U(W){const Q=A.indexOf(W.inputSource);if(Q===-1)return;const St=w[Q];St!==void 0&&(St.update(W.inputSource,W.frame,c||a),St.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",H);for(let W=0;W<w.length;W++){const Q=A[W];Q!==null&&(A[W]=null,w[W].disconnect(Q))}X=null,O=null,m.reset();for(const W in u)delete u[W];t.setRenderTarget(E),p=null,d=null,h=null,r=null,v=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",D),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ht=null,Tt=null;g.depth&&(Tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=g.stencil?Is:Us,Ht=g.stencil?Ds:ar);const jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(jt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new or(d.textureWidth,d.textureHeight,{format:Nn,type:Zn,depthTexture:new mu(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new or(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),wt.setContext(r),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(W){for(let Q=0;Q<W.removed.length;Q++){const St=W.removed[Q],Ht=A.indexOf(St);Ht>=0&&(A[Ht]=null,w[Ht].disconnect(St))}for(let Q=0;Q<W.added.length;Q++){const St=W.added[Q];let Ht=A.indexOf(St);if(Ht===-1){for(let jt=0;jt<w.length;jt++)if(jt>=A.length){A.push(St),Ht=jt;break}else if(A[jt]===null){A[jt]=St,Ht=jt;break}if(Ht===-1)break}const Tt=w[Ht];Tt&&Tt.connect(St)}}const G=new k,$=new k;function et(W,Q,St){G.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(St.matrixWorld);const Ht=G.distanceTo($),Tt=Q.projectionMatrix.elements,jt=St.projectionMatrix.elements,je=Tt[14]/(Tt[10]-1),L=Tt[14]/(Tt[10]+1),Te=(Tt[9]+1)/Tt[5],Kt=(Tt[9]-1)/Tt[5],Vt=(Tt[8]-1)/Tt[0],Rt=(jt[8]+1)/jt[0],be=je*Vt,Ct=je*Rt,te=Ht/(-Vt+Rt),ke=te*-Vt;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ke),W.translateZ(te),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Tt[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ue=je+te,R=L+te,y=be-ke,V=Ct+(Ht-ke),Z=Te*L/R*Ue,tt=Kt*L/R*Ue;W.projectionMatrix.makePerspective(y,V,Z,tt,Ue,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function lt(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Q=W.near,St=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=S.near=M.near=Q,N.far=S.far=M.far=St,(X!==N.near||O!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),X=N.near,O=N.far),N.layers.mask=W.layers.mask|6,M.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const Ht=W.parent,Tt=N.cameras;lt(N,Ht);for(let jt=0;jt<Tt.length;jt++)lt(Tt[jt],Ht);Tt.length===2?et(N,M,S):N.projectionMatrix.copy(M.projectionMatrix),Lt(W,N,Ht)};function Lt(W,Q,St){St===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(St.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ns*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return u[W]};let _t=null;function kt(W,Q){if(f=Q.getViewerPose(c||a),x=Q,f!==null){const St=f.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Ht=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Ht=!0);for(let L=0;L<St.length;L++){const Te=St[L];let Kt=null;if(p!==null)Kt=p.getViewport(Te);else{const Rt=h.getViewSubImage(d,Te);Kt=Rt.viewport,L===0&&(t.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(v))}let Vt=P[L];Vt===void 0&&(Vt=new An,Vt.layers.enable(L),Vt.viewport=new Le,P[L]=Vt),Vt.matrix.fromArray(Te.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Te.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),L===0&&(N.matrix.copy(Vt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ht===!0&&N.cameras.push(Vt)}const Tt=r.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const L=h.getDepthInformation(St[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let L=0;L<St.length;L++){const Te=St[L].camera;if(Te){let Kt=u[Te];Kt||(Kt=new gu,u[Te]=Kt);const Vt=h.getCameraImage(Te);Kt.sourceTexture=Vt}}}}for(let St=0;St<w.length;St++){const Ht=A[St],Tt=w[St];Ht!==null&&Tt!==void 0&&Tt.update(Ht,Q,c||a)}_t&&_t(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}const wt=new Mu;wt.setAnimationLoop(kt),this.setAnimationLoop=function(W){_t=W},this.dispose=function(){}}}const qi=new Cn,F1=new Ee;function O1(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,hu(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,g,E,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),f(m,u)):u.isMeshStandardMaterial?(s(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(s(m,u),x(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),_(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,g,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===on&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===on&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const g=t.get(u),E=g.envMap,v=g.envMapRotation;E&&(m.envMap.value=E,qi.copy(v),qi.x*=-1,qi.y*=-1,qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(qi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,g,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*g,m.scale.value=E*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,g){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===on&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const g=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function B1(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,E){const v=E.program;i.uniformBlockBinding(g,v)}function c(g,E){let v=r[g.id];v===void 0&&(x(g),v=f(g),r[g.id]=v,g.addEventListener("dispose",m));const w=E.program;i.updateUBOMapping(g,w);const A=t.render.frame;s[g.id]!==A&&(d(g),s[g.id]=A)}function f(g){const E=h();g.__bindingPointIndex=E;const v=n.createBuffer(),w=g.__size,A=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,v),v}function h(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const E=r[g.id],v=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,b=v.length;A<b;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,S=C.length;M<S;M++){const P=C[M];if(p(P,A,M,w)===!0){const N=P.__offset,X=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let U=0;U<X.length;U++){const D=X[U],H=_(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,N+O,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,O),O+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(g,E,v,w){const A=g.value,b=E+"_"+v;if(w[b]===void 0)return typeof A=="number"||typeof A=="boolean"?w[b]=A:w[b]=A.clone(),!0;{const C=w[b];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[b]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function x(g){const E=g.uniforms;let v=0;const w=16;for(let b=0,C=E.length;b<C;b++){const M=Array.isArray(E[b])?E[b]:[E[b]];for(let S=0,P=M.length;S<P;S++){const N=M[S],X=Array.isArray(N.value)?N.value:[N.value];for(let O=0,U=X.length;O<U;O++){const D=X[O],H=_(D),G=v%w,$=G%H.boundary,et=G+$;v+=$,et!==0&&w-et<H.storage&&(v+=w-et),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=H.storage}}}const A=v%w;return A>0&&(v+=w-A),g.__size=v,g.__cache={},this}function _(g){const E={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(E.boundary=4,E.storage=4):g.isVector2?(E.boundary=8,E.storage=8):g.isVector3||g.isColor?(E.boundary=16,E.storage=12):g.isVector4?(E.boundary=16,E.storage=16):g.isMatrix3?(E.boundary=48,E.storage=48):g.isMatrix4?(E.boundary=64,E.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),E}function m(g){const E=g.target;E.removeEventListener("dispose",m);const v=a.indexOf(E.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function u(){for(const g in r)n.deleteBuffer(r[g]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}class k1{constructor(t={}){const{canvas:e=ud(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const g=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=rn;let A=0,b=0,C=null,M=-1,S=null;const P=new Le,N=new Le;let X=null;const O=new $t(0);let U=0,D=e.width,H=e.height,G=1,$=null,et=null;const lt=new Le(0,0,D,H),Lt=new Le(0,0,D,H);let _t=!1;const kt=new ac;let wt=!1,W=!1;const Q=new Ee,St=new k,Ht=new Le,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function je(){return C===null?G:1}let L=i;function Te(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jl}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),L===null){const B="webgl2";if(L=Te(B,T),L===null)throw Te(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Kt,Vt,Rt,be,Ct,te,ke,Ue,R,y,V,Z,tt,K,It,ot,Pt,Dt,rt,pt,Gt,Ut,ut,Jt;function I(){Kt=new K0(L),Kt.init(),Ut=new L1(L,Kt),Vt=new G0(L,Kt,t,Ut),Rt=new C1(L,Kt),Vt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),be=new J0(L),Ct=new g1,te=new P1(L,Kt,Rt,Ct,Vt,Ut,be),ke=new W0(v),Ue=new j0(v),R=new rp(L),ut=new z0(L,R),y=new Z0(L,R,be,ut),V=new tg(L,y,R,be),rt=new Q0(L,Vt,te),ot=new V0(Ct),Z=new m1(v,ke,Ue,Kt,Vt,ut,ot),tt=new O1(v,Ct),K=new x1,It=new T1(Kt),Dt=new k0(v,ke,Ue,Rt,V,p,l),Pt=new w1(v,V,Vt),Jt=new B1(L,be,Vt,Rt),pt=new H0(L,Kt,be),Gt=new $0(L,Kt,be),be.programs=Z.programs,v.capabilities=Vt,v.extensions=Kt,v.properties=Ct,v.renderLists=K,v.shadowMap=Pt,v.state=Rt,v.info=be}I();const st=new N1(v,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(D,H,!1))},this.getSize=function(T){return T.set(D,H)},this.setSize=function(T,B,q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,H=B,e.width=Math.floor(T*G),e.height=Math.floor(B*G),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(D*G,H*G).floor()},this.setDrawingBufferSize=function(T,B,q){D=T,H=B,G=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,B,q,Y){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,B,q,Y),Rt.viewport(P.copy(lt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,B,q,Y){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,B,q,Y),Rt.scissor(N.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){Rt.setScissorTest(_t=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let z=!1;if(C!==null){const it=C.texture.format;z=it===nc||it===ec||it===tc}if(z){const it=C.texture.type,dt=it===Zn||it===ar||it===Ls||it===Ds||it===$l||it===Jl,bt=Dt.getClearColor(),Mt=Dt.getClearAlpha(),zt=bt.r,Wt=bt.g,Ft=bt.b;dt?(x[0]=zt,x[1]=Wt,x[2]=Ft,x[3]=Mt,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=zt,_[1]=Wt,_[2]=Ft,_[3]=Mt,L.clearBufferiv(L.COLOR,0,_))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Dt.dispose(),K.dispose(),It.dispose(),Ct.dispose(),ke.dispose(),Ue.dispose(),V.dispose(),ut.dispose(),Jt.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",Hn),st.removeEventListener("sessionend",Tc),ki.stop()};function ct(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=be.autoReset,B=Pt.enabled,q=Pt.autoUpdate,Y=Pt.needsUpdate,z=Pt.type;I(),be.autoReset=T,Pt.enabled=B,Pt.autoUpdate=q,Pt.needsUpdate=Y,Pt.type=z}function nt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){const B=T.target;B.removeEventListener("dispose",J),At(B)}function At(T){qt(T),Ct.remove(T)}function qt(T){const B=Ct.get(T).programs;B!==void 0&&(B.forEach(function(q){Z.releaseProgram(q)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,z,it){B===null&&(B=Tt);const dt=z.isMesh&&z.matrixWorld.determinant()<0,bt=th(T,B,q,Y,z);Rt.setMaterial(Y,dt);let Mt=q.index,zt=1;if(Y.wireframe===!0){if(Mt=y.getWireframeAttribute(q),Mt===void 0)return;zt=2}const Wt=q.drawRange,Ft=q.attributes.position;let re=Wt.start*zt,me=(Wt.start+Wt.count)*zt;it!==null&&(re=Math.max(re,it.start*zt),me=Math.min(me,(it.start+it.count)*zt)),Mt!==null?(re=Math.max(re,0),me=Math.min(me,Mt.count)):Ft!=null&&(re=Math.max(re,0),me=Math.min(me,Ft.count));const Ce=me-re;if(Ce<0||Ce===1/0)return;ut.setup(z,Y,bt,q,Mt);let Se,xe=pt;if(Mt!==null&&(Se=R.get(Mt),xe=Gt,xe.setIndex(Se)),z.isMesh)Y.wireframe===!0?(Rt.setLineWidth(Y.wireframeLinewidth*je()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(z.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),Rt.setLineWidth(Ot*je()),z.isLineSegments?xe.setMode(L.LINES):z.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else z.isPoints?xe.setMode(L.POINTS):z.isSprite&&xe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))xe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,Ae=z._multiDrawCounts,le=z._multiDrawCount,hn=Mt?R.get(Mt).bytesPerElement:1,pr=Ct.get(Y).currentProgram.getUniforms();for(let dn=0;dn<le;dn++)pr.setValue(L,"_gl_DrawID",dn),xe.render(Ot[dn]/hn,Ae[dn])}else if(z.isInstancedMesh)xe.renderInstances(re,Ce,z.count);else if(q.isInstancedBufferGeometry){const Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,Ot);xe.renderInstances(re,Ce,Ae)}else xe.render(re,Ce)};function ve(T,B,q){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=on,T.needsUpdate=!0,Zs(T,B,q),T.side=Di,T.needsUpdate=!0,Zs(T,B,q),T.side=wn):Zs(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),u=It.get(q),u.init(B),E.push(u),q.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),T!==q&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();const Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const bt=it[dt];ve(bt,q,z),Y.add(bt)}else ve(it,q,z),Y.add(it)}),u=E.pop(),Y},this.compileAsync=function(T,B,q=null){const Y=this.compile(T,B,q);return new Promise(z=>{function it(){if(Y.forEach(function(dt){Ct.get(dt).currentProgram.isReady()&&Y.delete(dt)}),Y.size===0){z(T);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let fe=null;function Qn(T){fe&&fe(T)}function Hn(){ki.stop()}function Tc(){ki.start()}const ki=new Mu;ki.setAnimationLoop(Qn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(T){fe=T,st.setAnimationLoop(T),T===null?ki.stop():ki.start()},st.addEventListener("sessionstart",Hn),st.addEventListener("sessionend",Tc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,C),u=It.get(T,E.length),u.init(B),E.push(u),Q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),kt.setFromProjectionMatrix(Q,Yn,B.reversedDepth),W=this.localClippingEnabled,wt=ot.init(this.clippingPlanes,W),m=K.get(T,g.length),m.init(),g.push(m),st.enabled===!0&&st.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&so(it,B,-1/0,v.sortObjects)}so(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,et),jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,jt&&Dt.addToRenderList(m,T),this.info.render.frame++,wt===!0&&ot.beginShadows();const q=u.state.shadowsArray;Pt.render(q,T,B),wt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,z=m.transmissive;if(u.setupLights(),B.isArrayCamera){const it=B.cameras;if(z.length>0)for(let dt=0,bt=it.length;dt<bt;dt++){const Mt=it[dt];Ac(Y,z,T,Mt)}jt&&Dt.render(T);for(let dt=0,bt=it.length;dt<bt;dt++){const Mt=it[dt];bc(m,T,Mt,Mt.viewport)}}else z.length>0&&Ac(Y,z,T,B),jt&&Dt.render(T),bc(m,T,B);C!==null&&b===0&&(te.updateMultisampleRenderTarget(C),te.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,B),ut.resetDefaultState(),M=-1,S=null,E.pop(),E.length>0?(u=E[E.length-1],wt===!0&&ot.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function so(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||kt.intersectsSprite(T)){Y&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);const dt=V.update(T),bt=T.material;bt.visible&&m.push(T,dt,bt,q,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||kt.intersectsObject(T))){const dt=V.update(T),bt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ht.copy(dt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(bt)){const Mt=dt.groups;for(let zt=0,Wt=Mt.length;zt<Wt;zt++){const Ft=Mt[zt],re=bt[Ft.materialIndex];re&&re.visible&&m.push(T,dt,re,q,Ht.z,Ft)}}else bt.visible&&m.push(T,dt,bt,q,Ht.z,null)}}const it=T.children;for(let dt=0,bt=it.length;dt<bt;dt++)so(it[dt],B,q,Y)}function bc(T,B,q,Y){const z=T.opaque,it=T.transmissive,dt=T.transparent;u.setupLightsView(q),wt===!0&&ot.setGlobalState(v.clippingPlanes,q),Y&&Rt.viewport(P.copy(Y)),z.length>0&&Ks(z,B,q),it.length>0&&Ks(it,B,q),dt.length>0&&Ks(dt,B,q),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ac(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Y.id]===void 0&&(u.state.transmissionRenderTarget[Y.id]=new or(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Ws:Zn,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const it=u.state.transmissionRenderTarget[Y.id],dt=Y.viewport||P;it.setSize(dt.z*v.transmissionResolutionScale,dt.w*v.transmissionResolutionScale);const bt=v.getRenderTarget(),Mt=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(O),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Dt.render(q);const Wt=v.toneMapping;v.toneMapping=Ai;const Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),u.setupLightsView(Y),wt===!0&&ot.setGlobalState(v.clippingPlanes,Y),Ks(T,q,Y),te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let me=0,Ce=B.length;me<Ce;me++){const Se=B[me],xe=Se.object,Ot=Se.geometry,Ae=Se.material,le=Se.group;if(Ae.side===wn&&xe.layers.test(Y.layers)){const hn=Ae.side;Ae.side=on,Ae.needsUpdate=!0,wc(xe,q,Y,Ot,Ae,le),Ae.side=hn,Ae.needsUpdate=!0,re=!0}}re===!0&&(te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it))}v.setRenderTarget(bt,Mt,zt),v.setClearColor(O,U),Ft!==void 0&&(Y.viewport=Ft),v.toneMapping=Wt}function Ks(T,B,q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,it=T.length;z<it;z++){const dt=T[z],bt=dt.object,Mt=dt.geometry,zt=dt.group;let Wt=dt.material;Wt.allowOverride===!0&&Y!==null&&(Wt=Y),bt.layers.test(q.layers)&&wc(bt,B,q,Mt,Wt,zt)}}function wc(T,B,q,Y,z,it){T.onBeforeRender(v,B,q,Y,z,it),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,B,q,Y,T,it),z.transparent===!0&&z.side===wn&&z.forceSinglePass===!1?(z.side=on,z.needsUpdate=!0,v.renderBufferDirect(q,B,Y,z,T,it),z.side=Di,z.needsUpdate=!0,v.renderBufferDirect(q,B,Y,z,T,it),z.side=wn):v.renderBufferDirect(q,B,Y,z,T,it),T.onAfterRender(v,B,q,Y,z,it)}function Zs(T,B,q){B.isScene!==!0&&(B=Tt);const Y=Ct.get(T),z=u.state.lights,it=u.state.shadowsArray,dt=z.state.version,bt=Z.getParameters(T,z.state,it,B,q),Mt=Z.getProgramCacheKey(bt);let zt=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?Ue:ke).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",J),zt=new Map,Y.programs=zt);let Wt=zt.get(Mt);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===dt)return Cc(T,bt),Wt}else bt.uniforms=Z.getUniforms(T),T.onBeforeCompile(bt,v),Wt=Z.acquireProgram(bt,Mt),zt.set(Mt,Wt),Y.uniforms=bt.uniforms;const Ft=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Cc(T,bt),Y.needsLights=nh(T),Y.lightsStateVersion=dt,Y.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function Rc(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Aa.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Cc(T,B){const q=Ct.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function th(T,B,q,Y,z){B.isScene!==!0&&(B=Tt),te.resetTextureUnits();const it=B.fog,dt=Y.isMeshStandardMaterial?B.environment:null,bt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qr,Mt=(Y.isMeshStandardMaterial?Ue:ke).get(Y.envMap||dt),zt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,me=!!q.morphAttributes.color;let Ce=Ai;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=v.toneMapping);const Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=Se!==void 0?Se.length:0,Ot=Ct.get(Y),Ae=u.state.lights;if(wt===!0&&(W===!0||T!==S)){const tn=T===S&&Y.id===M;ot.setState(Y,T,tn)}let le=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ae.state.version||Ot.outputColorSpace!==bt||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Mt||Y.fog===!0&&Ot.fog!==it||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ot.numPlanes||Ot.numIntersection!==ot.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Ft||Ot.morphNormals!==re||Ot.morphColors!==me||Ot.toneMapping!==Ce||Ot.morphTargetsCount!==xe)&&(le=!0):(le=!0,Ot.__version=Y.version);let hn=Ot.currentProgram;le===!0&&(hn=Zs(Y,B,z));let pr=!1,dn=!1,cs=!1;const we=hn.getUniforms(),En=Ot.uniforms;if(Rt.useProgram(hn.program)&&(pr=!0,dn=!0,cs=!0),Y.id!==M&&(M=Y.id,dn=!0),pr||S!==T){Rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(L,"projectionMatrix",T.projectionMatrix),we.setValue(L,"viewMatrix",T.matrixWorldInverse);const cn=we.map.cameraPosition;cn!==void 0&&cn.setValue(L,St.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&we.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&we.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,dn=!0,cs=!0)}if(z.isSkinnedMesh){we.setOptional(L,z,"bindMatrix"),we.setOptional(L,z,"bindMatrixInverse");const tn=z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),we.setValue(L,"boneTexture",tn.boneTexture,te))}z.isBatchedMesh&&(we.setOptional(L,z,"batchingTexture"),we.setValue(L,"batchingTexture",z._matricesTexture,te),we.setOptional(L,z,"batchingIdTexture"),we.setValue(L,"batchingIdTexture",z._indirectTexture,te),we.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&we.setValue(L,"batchingColorTexture",z._colorsTexture,te));const Tn=q.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&rt.update(z,q,hn),(dn||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,we.setValue(L,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=Mt,En.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(En.envMapIntensity.value=B.environmentIntensity),dn&&(we.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&eh(En,cs),it&&Y.fog===!0&&tt.refreshFogUniforms(En,it),tt.refreshMaterialUniforms(En,Y,G,H,u.state.transmissionRenderTarget[T.id]),Aa.upload(L,Rc(Ot),En,te)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Aa.upload(L,Rc(Ot),En,te),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&we.setValue(L,"center",z.center),we.setValue(L,"modelViewMatrix",z.modelViewMatrix),we.setValue(L,"normalMatrix",z.normalMatrix),we.setValue(L,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const tn=Y.uniformsGroups;for(let cn=0,ao=tn.length;cn<ao;cn++){const zi=tn[cn];Jt.update(zi,hn),Jt.bind(zi,hn)}}return hn}function eh(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function nh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,q){const Y=Ct.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ct.get(T.texture).__webglTexture=B,Ct.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const q=Ct.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const ih=L.createFramebuffer();this.setRenderTarget=function(T,B=0,q=0){C=T,A=B,b=q;let Y=!0,z=null,it=!1,dt=!1;if(T){const Mt=Ct.get(T);if(Mt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Mt.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(Mt.__hasExternalTextures)te.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ft=T.depthTexture;if(Mt.__boundDepthTexture!==Ft){if(Ft!==null&&Ct.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}const zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(dt=!0);const Wt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][q]:z=Wt[B],it=!0):T.samples>0&&te.useMultisampledRTT(T)===!1?z=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[q]:z=Wt,P.copy(T.viewport),N.copy(T.scissor),X=T.scissorTest}else P.copy(lt).multiplyScalar(G).floor(),N.copy(Lt).multiplyScalar(G).floor(),X=_t;if(q!==0&&(z=ih),Rt.bindFramebuffer(L.FRAMEBUFFER,z)&&Y&&Rt.drawBuffers(T,z),Rt.viewport(P),Rt.scissor(N),Rt.setScissorTest(X),it){const Mt=Ct.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,q)}else if(dt){const Mt=B;for(let zt=0;zt<T.textures.length;zt++){const Wt=Ct.get(T.textures[zt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,q,Mt)}}else if(T!==null&&q!==0){const Mt=Ct.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(T,B,q,Y,z,it,dt,bt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){Rt.bindFramebuffer(L.FRAMEBUFFER,Mt);try{const zt=T.textures[bt],Wt=zt.format,Ft=zt.type;if(!Vt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-z&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),L.readPixels(B,q,Y,z,Ut.convert(Wt),Ut.convert(Ft),it))}finally{const zt=C!==null?Ct.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,z,it,dt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt)if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-z){Rt.bindFramebuffer(L.FRAMEBUFFER,Mt);const zt=T.textures[bt],Wt=zt.format,Ft=zt.type;if(!Vt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.bufferData(L.PIXEL_PACK_BUFFER,it.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),L.readPixels(B,q,Y,z,Ut.convert(Wt),Ut.convert(Ft),0);const me=C!==null?Ct.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,me);const Ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hd(L,Ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,it),L.deleteBuffer(re),L.deleteSync(Ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,q=0){const Y=Math.pow(2,-q),z=Math.floor(T.image.width*Y),it=Math.floor(T.image.height*Y),dt=B!==null?B.x:0,bt=B!==null?B.y:0;te.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,dt,bt,z,it),Rt.unbindTexture()};const rh=L.createFramebuffer(),sh=L.createFramebuffer();this.copyTextureToTexture=function(T,B,q=null,Y=null,z=0,it=null){it===null&&(z!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let dt,bt,Mt,zt,Wt,Ft,re,me,Ce;const Se=T.isCompressedTexture?T.mipmaps[it]:T.image;if(q!==null)dt=q.max.x-q.min.x,bt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Wt=q.min.y,Ft=q.isBox3?q.min.z:0;else{const Tn=Math.pow(2,-z);dt=Math.floor(Se.width*Tn),bt=Math.floor(Se.height*Tn),T.isDataArrayTexture?Mt=Se.depth:T.isData3DTexture?Mt=Math.floor(Se.depth*Tn):Mt=1,zt=0,Wt=0,Ft=0}Y!==null?(re=Y.x,me=Y.y,Ce=Y.z):(re=0,me=0,Ce=0);const xe=Ut.convert(B.format),Ot=Ut.convert(B.type);let Ae;B.isData3DTexture?(te.setTexture3D(B,0),Ae=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(te.setTexture2DArray(B,0),Ae=L.TEXTURE_2D_ARRAY):(te.setTexture2D(B,0),Ae=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const le=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),pr=L.getParameter(L.UNPACK_SKIP_PIXELS),dn=L.getParameter(L.UNPACK_SKIP_ROWS),cs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ft);const we=T.isDataArrayTexture||T.isData3DTexture,En=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Tn=Ct.get(T),tn=Ct.get(B),cn=Ct.get(Tn.__renderTarget),ao=Ct.get(tn.__renderTarget);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ao.__webglFramebuffer);for(let zi=0;zi<Mt;zi++)we&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,z,Ft+zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(B).__webglTexture,it,Ce+zi)),L.blitFramebuffer(zt,Wt,dt,bt,re,me,dt,bt,L.DEPTH_BUFFER_BIT,L.NEAREST);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Ct.has(T)){const Tn=Ct.get(T),tn=Ct.get(B);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,rh),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,sh);for(let cn=0;cn<Mt;cn++)we?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tn.__webglTexture,z,Ft+cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tn.__webglTexture,z),En?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,it,Ce+cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,it),z!==0?L.blitFramebuffer(zt,Wt,dt,bt,re,me,dt,bt,L.COLOR_BUFFER_BIT,L.NEAREST):En?L.copyTexSubImage3D(Ae,it,re,me,Ce+cn,zt,Wt,dt,bt):L.copyTexSubImage2D(Ae,it,re,me,zt,Wt,dt,bt);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else En?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ae,it,re,me,Ce,dt,bt,Mt,xe,Ot,Se.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,it,re,me,Ce,dt,bt,Mt,xe,Se.data):L.texSubImage3D(Ae,it,re,me,Ce,dt,bt,Mt,xe,Ot,Se):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,it,re,me,dt,bt,xe,Ot,Se.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,it,re,me,Se.width,Se.height,xe,Se.data):L.texSubImage2D(L.TEXTURE_2D,it,re,me,dt,bt,xe,Ot,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pr),L.pixelStorei(L.UNPACK_SKIP_ROWS,dn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,cs),it===0&&B.generateMipmaps&&L.generateMipmap(Ae),Rt.unbindTexture()},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){A=0,b=0,C=null,Rt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function hc(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new yn;let c=0;for(let f=0;f<n.length;++f){const h=n[f];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(e){let f=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+f);f+=n[d].attributes.position.count}l.setIndex(h)}for(const f in s){const h=Df(s[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in a){const h=a[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<h;++d){const p=[];for(let _=0;_<a[f].length;++_)p.push(a[f][_][d]);const x=Df(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function Df(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){const f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*e}const a=new t(s),o=new Mn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const h=l/e;for(let d=0,p=f.count;d<p;d++)for(let x=0;x<e;x++){const _=f.getComponent(d,x);o.setComponent(d+h,x,_)}}else a.set(f.array,l);l+=f.count*e}return r!==void 0&&(o.gpuType=r),o}function z1(n,t){const i=n.createImageData(512,512),r=i.data,s=[[0,0,1]],a=1/Math.sqrt(5);for(let d=0;d<5;d++){const p=d*2*Math.PI/5;s.push([2*a*Math.sin(p),2*a*Math.cos(p),a])}const o=[],l=[];for(let d=0;d<512;d++){const p=(d+.5-256)*Math.PI/512;o.push(Math.sin(p)),l.push(Math.cos(p))}const c=[43,46,56],f=[250,247,238],h=[145,148,154];for(let d=0;d<512;d++){const p=(d+.5)*Math.PI/512,x=Math.cos(p),_=Math.sin(p);for(let m=0;m<512;m++){const u=_*o[m],g=_*l[m];let E=0,v=0,w=0;for(let P=0;P<6;P++){const N=s[P],X=Math.abs(u*N[0]+x*N[1]+g*N[2]);X>E?(w=v,v=E,E=X):X>v?(w=v,v=X):X>w&&(w=X)}const A=(E+v+w)/(1+2*a),b=(E/A-a)/(1-a),C=(w/A-a)/(1-a),M=b>=2/3?c:C<.013||b>.647?h:f,S=(d*512+m)*4;r[S]=M[0],r[S+1]=M[1],r[S+2]=M[2],r[S+3]=255}}n.putImageData(i,512,t)}function Uf(n,t,e){n.save(),n.translate(256,t);const i=n.createLinearGradient(0,0,0,512);i.addColorStop(0,"#2e62dc"),i.addColorStop(.45,"#58a7ff"),i.addColorStop(1,"#2666d3"),n.fillStyle=e?"#fff9ec":i,n.fillRect(-256,0,1024,512);function r(o,l,c){n.beginPath();for(const[f,h]of o)n.lineTo(f,h);n.strokeStyle=l,n.lineWidth=c,n.stroke()}if(e){n.fillStyle="#636673",n.fillRect(-256,0,1024,512),n.fillStyle="#fffbef",n.fillRect(-191,0,382,512),n.fillStyle="#bebfc2",n.fillRect(-147,0,294,100),n.fillStyle=i,n.fillRect(-256,190,1024,155);for(const o of[-1,1])r([[o*157,190],[o*156,266]],"#fffef3",18);r([[-256,343],[768,343]],"#2358c4",6)}const s=e?190:117,a=[[-256,s],[-105,s],[0,s+32],[105,s],[768,s]];r(a,"#2152b4",18),r(a,"white",8),n.translate(0,e?273:267),e&&n.scale(.79,.66),r([[-49,1],[-49,-35]],"white",19),n.beginPath(),n.moveTo(-43,-46),n.quadraticCurveTo(-13,-46,0,-8),n.quadraticCurveTo(16,-46,59,-46),n.strokeStyle="white",n.lineWidth=20,n.stroke(),n.textAlign="center",n.fillStyle="white",n.font="bold 36px Arial",n.fillText("iM Bank",0,46,157),r([[-87,-81],[-74,-75],[-59,-82]],"white",5),n.fillStyle="#184792",n.beginPath(),n.moveTo(53,-97),n.lineTo(93,-97),n.lineTo(88,-70),n.lineTo(73,-61),n.lineTo(58,-70),n.fill(),n.strokeStyle="#f3c05e",n.lineWidth=3,n.stroke(),n.fillStyle="white",n.font="bold 15px Arial",n.fillText("DFC",73,-76),n.restore(),e&&z1(n,t)}function H1(n,t,e){const i=[],r=[];function p(g,E,v,w,A,b,C,M=0){const S=new lr(1,16,12);S.scale(w,A,b),S.rotateZ(M),S.translate(g,E,v);const P=new $t(C),N=S.attributes.position,X=new Float32Array(N.count*3);for(let O=0;O<N.count;O++)P.toArray(X,3*O);S.setAttribute("color",new Mn(X,3)),i.push(S)}function x(g,E,v,w,A,b){const C=new lr(1,52,36);C.scale(v,w,A),C.translate(g,E,0);const M=C.attributes.uv;for(let S=0;S<M.count;S++)M.setY(S,(M.getY(S)*.998+.001+(b?0:1))/2);r.push(C)}x(0,2.63,1.68,1.98,1.32,!1),p(0,1.04,0,1.84,.99,1.42,1658819),p(0,5.42,0,2.1,1.86,1.75,16757022),p(.35,6.99,0,.43,.72,.36,16757022,.68);for(const g of[-1,1])p(2.04*g,5.03,0,.44,.5,.37,16357904),p(g*.54,5.31,1.69,.175,.24,.108,3152936),p(g*.54-.04,5.37,1.79,.051,.061,.023,16776698),p(g*.63,5.87,1.59,.209,.098,.083,3152936,g*.36),p(g*1.41,.84,1.03,.79,.79,1.01,16357904),p(g*1.89,.98,1.69,.78,.98,.59,16757022,-g*.38);p(-1.52,3.43,.09,.78,.57,.59,3572976,-.29),p(-1.96,3.58,.13,.22,.57,.58,1658819,-.29),p(-2.42,3.82,.16,.84,.44,.44,16757022,-.48),p(-2.45,4.19,.18,.19,.37,.24,16757022,.32),p(1.42,3.17,.68,.61,.64,.7,3572976),p(1.43,2.98,1.08,.53,.54,.33,1658819),p(1.31,2.62,1.46,.43,.72,.43,16357904,-.3),p(.97,2.78,1.55,.27,.19,.21,16357904);const _=4.83;x(_,2.76,2.26,2.7,1.83,!0);for(const g of[-1,1]){p(_+g*.81,.66,1.27,.515,.68,.56,9868185,g*.22),p(_+g*.98,4.77,.94,.31,.34,.25,9868185),p(_+g*.98,4.75,1.05,.2,.22,.19,16035746),p(_+g*.62,4.29,1.43,.126,.134,.09,3152936),p(_+g*.62-.024,4.326,1.518,.04,.042,.018,16776698),p(_+g*.89,4.05,1.44,.212,.11,.087,16035746);const E=g===1?3.41:3.02;p(_+g*1.84,E,.88,.55,.286,.32,3572976,g===1?.69:.32),p(_+g*2.11,E+g*.16,1.02,.21,.294,.32,1658819,g===1?.69:.32);const v=_+g*2.29,w=E+g*.28;p(v,w,1.24,.31,.32,.33,9868185),p(v,w-.06,1.555,.109,.1,.038,12489368);for(const A of[-1,0,1])p(v+.12*A,w+.098,1.526,.049,.06,.035,12489368)}p(_,4.106,1.58,.307,.166,.154,14654617),p(_,4.196,1.703,.077,.045,.041,3152936),p(_,4.065,1.734,.151,.016,.014,3152936);const m=e(1024,1024,g=>{Uf(g,0,!1),Uf(g,512,!0)}),u=new ys;for(const[g,E]of[[i,{vertexColors:!0}],[r,{map:m}]]){const v=new De(hc(g),new qd({...E,shininess:21,specular:2697513}));v.castShadow=!0,u.add(v)}u.position.set(62.85,.04,84),n.add(u),t(62.85,84.22,4.32,3.5),t(62.85,85.54,4.95,1.45),t(62.85+_,84,4.39,3.57)}const Ys=["S","E","N","W"],Ui=[5,9,5,6],ks=[84,120,84,120],G1=n=>n<13?1:2,bu=n=>n*.67+(n>=13?1.25:0),js=n=>.92+n*.43+(n>=13?1:0);function jn(n,t){for(let e=1;e<Ui[n];e++)if(t<Dl(n,e))return e;return Ui[n]}function Dl(n,t){return n===3?[-60,-42,-25,0,25,42,60][t]:n===1&&t===5?9.5:ks[n]*(t/Ui[n]-.5)}const Xa=(n,t)=>n===2?t===5?"원정":"중립":n===0?"홈 응원":"홈";function Ii(n,t,e){return n===2&&t===5?e!=="home":e!=="away"}function sn(n,t){var i;const e=ks[n]*((t-.5)/Ui[n]-.5);return((i=[[-34,-18,0,18,34],[-54,-40,-27,-14,5,14,27,40,54],[-34,-17,0,17,34],[-51,-33,-16,16,33,51]][n])==null?void 0:i[t-1])??e}function dc(n,t,e){return n===0&&t===3&&e<13}function V1(n,t){return[Dl(n,t-1),Dl(n,t)]}const W1=[["11110","10001","10001","10001","11110"],["01110","10001","11111","10001","10001"],["11111","10000","11110","10000","11111"],["01111","10000","10111","10001","01111"],["10001","10001","10001","10001","01110"]];function X1(n,t){var i,r;const e=Math.floor(14.5-n/3);return((r=(i=W1[Math.floor(e/6)])==null?void 0:i[Math.floor((29-t)/2)])==null?void 0:r[e%6])==="1"}const Bn=[["S",81,42,[-12,12],["2","3"]],["E",63,60,[-21,0,21],["4","5","6"]],["N",81,42,[-12,28],["7","8"]],["W",63,60,[-44],["9"]]],zs=[[1,42,16,"전수창오리주물럭","#802923","white"],[1,10.5,13,"대구FC 팀스토어","#151d26","white",null],[1,-10.5,13,"고바슨","#33241e","white"],[1,-43,14,"emart24","#f6ba21","#272833"],[0,21.7,7.7,"바른치킨","#453e38","white"],[0,29.7,8,"청정숯불아나고곰장어","#1453aa","white"],[0,38,8,"만복국수집","#f5ebcd","#291e16","멸치쌀국수"],[2,-23,12,"피자와썹","#52afe5","white"]],pc=n=>n[6]!==void 0,Ul=25.2;function q1(n,t){return[["S","S"],["E","E","E"],["N1–4 중립","N5 원정"],["W1–3 · T1"]][n][t]}const ht=js(12),ci=13,li=10.55,ui=34;function Il(n){return ht*Math.min(1,Math.max(0,Math.ceil((n-1)*ui/10.8)/ui))}function mc(n,t,e){const i=n*Math.PI/2,r=Bn[n][1]-e;return[t*Math.cos(i)+r*Math.sin(i),r*Math.cos(i)-t*Math.sin(i)]}const fn={angle:-Math.PI/4,top:8.65,u:18/Math.SQRT2,r:110.45/Math.SQRT2+12.55};function Nl(n){return ht*Math.min(1,Math.max(0,Math.ceil((n-.65)*ui/(fn.top-.65))/ui))}function Au(n,t=0){const e=fn.u+t,i=fn.r-n;return[(e-i)/Math.SQRT2,(e+i)/Math.SQRT2]}function _n(n,t){if(n<-42&&t>60){const _=fn.r-(t-n)/Math.SQRT2,m=(n+t)/Math.SQRT2-fn.u,u=Math.abs(m);if(_>=fn.top&&_<11.91&&u<6.1)return u>=2.94&&_<10.56?{kind:"blocked",i:3,n:6,u:m,d:_,y:ht}:{kind:"deck",corner:!0,gate1:!0,i:3,n:6,u:m,d:_,y:ht};if(u<3.37&&_>=-.98&&_<fn.top)return{kind:"stairs",i:3,n:6,u:m,d:_,gate:0,gate1:!0,y:Nl(_)};if(u<4&&_>=-.4&&_<11.91)return{kind:"blocked",i:3,n:6,u:m,d:_,y:0}}const e=Math.abs(n)>Math.abs(t)-18?n>0?1:3:t>0?0:2,[i,r]=[[n,t],[-t,n],[-n,-t],[t,-n]][e],[,s,a,o]=Bn[e],l=s-r,c=o.find(_=>Math.abs(_-i)<2.63),f=zs.find(([_,m,u])=>e===_&&Math.abs(i-m)<u/2-.3),h=e===2?i>=Ul?5:Math.min(4,jn(e,i)):jn(e,i),d={i:e,u:i,d:l,n:h,gate:c,y:0,kind:"outside"};if(l<-.98||Math.abs(n)+Math.abs(t)>125)return d;const p=Math.abs(n),x=Math.abs(t);if(p>42&&x>60&&Math.abs(p+x-110.45)<.91)return{...d,kind:"deck",corner:!0,gate1:n<0&&t>0,y:ht};if(e===3&&Math.abs(i)<=a&&Math.abs(i+44)>3.45&&l>=li+.35&&l<11.85)return{...d,kind:"deck",y:ht};if(Math.abs(i)<=a&&l>=11.85&&l<=13.18)return{...d,kind:"deck",y:ht};if(c!==void 0&&l<11.85)return{...d,kind:"stairs",y:Il(l),n:e===2?c===28?5:2:h};if(f&&pc(f)&&l<7.1){const _=Math.abs(i-f[1]);if(l<-.4||_<1.18||l>.4&&l<6.25&&(_<f[2]/2-2.05||l<1.1||l>5.6))return{...d,kind:"shop",shop:f}}return l<-.4?d:{...d,kind:"blocked"}}function Fl(n,t,e){return!(t.kind==="blocked"||Math.abs(t.y-n.y)>.65||t.kind==="stairs"&&t.d>-.7&&t.d<1&&Math.abs(Math.abs(t.u-t.gate)-1.7)<.5||(t.kind==="deck"||t.kind==="stairs")&&(!Ii(t.i,t.n,e)||n.kind==="deck"&&e!=="plain"&&!Ii(n.i,n.n,e))||t.kind==="shop"&&n.kind==="shop"&&n.shop!==t.shop&&t.d>-.4)}function Y1(n,t){return n>=-85.8&&n<=103.1&&t>=-98.1&&t<=116}const ns=(n,t)=>Math.abs(t-sn(n,jn(n,t)))<.64,gc=110.45/Math.SQRT2;function qa(n,t=0){const e=n+18/Math.SQRT2,i=gc+t;return[(i-e)/Math.SQRT2,-(i+e)/Math.SQRT2]}function Ua(n,t){return n>42&&t<-60&&Math.abs(n-t-110.45)<.91&&Math.abs(n+t+18)<.85}function Ya(n,t=0){const e=n-18/Math.SQRT2,i=gc+t;return[(i+e)/Math.SQRT2,(i-e)/Math.SQRT2]}function _c(n,t){const e=(n-t+18)/Math.SQRT2;return n>42&&t>60&&Math.abs(n+t-110.45)<.91&&Math.abs(Math.abs(e)-2.25)<.55?Math.sign(e):0}function wu(n,t,e,i,r=!1){const s=jn(n,t);return Math.abs(t)>ks[n]/2-.25||!Ii(n,s,i)||n===3&&(r||Math.abs(t)<ci+.32)?!1:ns(n,t)||!r&&e>=1.07}function j1(n,t){const e=Math.abs(n),i=Math.abs(t),r=(s,a)=>Math.max(a-.58,Math.min(a+.58,s));if(e<=42&&Math.abs(i-68.45)<1.25)return[n,Math.sign(t)*r(i,68.45)];if(i<=60&&Math.abs(e-50.45)<1.25)return[Math.sign(n)*r(e,50.45),t]}function K1(n,t,e,i,r,s){if(n.kind!=="deck"||n.corner||t.i!==n.i||t.kind!=="blocked")return!1;const a=t.d<11.85;if(!a&&t.d<=13.18)return!1;const o=[-i,-e,i,e][n.i],l=n.i%2?i:e;return(a?-o:o)<=0||r<1.07&&Math.abs(o)<=Math.abs(l)+1e-6?!1:wu(n.i,n.u,r,s,a)}function Z1(n,t){const{u:e,r:i,top:r}=fn,s=(r-.65)/ui,a=11976645,o=6913417,l=16775920;for(let c=0;c<ui;c++){const f=.65+(c+.5)*s,h=Nl(f);n(e,h/2,i-f,7.6,h,s+.003,a),n(e,h+.006,i-f+s*.36,7.6,.014,.048,c%6?o:16764758)}n(e,ht-.16,i-(r+11.75)/2,12.6,.32,11.8-r,a);for(const c of[-1,1]){n(e+c*1.7,.67,i+.27,.42,1.34,1.15,1191240),n(e+c*1.7,1.36,i+.27,.43,.045,.75,3337151);for(let p=0;p<ui;p++){const x=.65+(p+.5)*s,_=Nl(x);n(e+c*3.79,_/2,i-x,.15,_+.1,s+.01,o),p%4===0&&n(e+c*3.69,_+.53,i-x,.07,1.06,.07,o),n(e+c*3.69,_+1.05,i-x,.105,.095,s*1.38,o)}const f=e+4.67*c,h=i-9.42,d=c<0?1729180:1670269;n(f,ht+1.05,h+.73,2.8,2.1,.07,2311e3);for(const p of[-1,1])for(const x of[-1,1])n(f+p*1.34,ht+1.15,h+x*.71,.07,2.3,.07,l);n(f,ht+.48,h-.52,2.75,.96,.53,d),n(f,ht+1,h-.53,2.91,.09,.66,l),n(f,ht+2.34,h,3,.16,1.98,d);for(let p=-4;p<=4;p++)n(f+p*.33,ht+2.17,h-.96,.33,.29,.07,p%2?l:d);for(let p=-4;p<=4;p++)n(f+p*.255,ht+1.22,h-.5,.16,.35,.17,[15578439,15163958,5882322][(p+4)%3]),n(f+p*.255,ht+1.41,h-.5,.12,.035,.12,l);n(f,ht+1.27,h+.34,2.55,.075,.48,o);for(let p=-3;p<=3;p++)n(f+p*.31,ht+1.49,h+.34,.24,.38,.2,p%2?16762713:15230279);t(f,ht+2.57,h+.94,2.88,.47,c<0?"임시 매점  1":"임시 매점  2",c<0?"#164984":"#16676c")}}function $1(n,t,e){const i=new es({color:12577535,transparent:!0,opacity:.31,depthWrite:!1,side:wn});for(const r of[-1,1]){const s=33*r,a=-37.9,o=3427941;n(s,.13,a,11.8,.18,2.16,5464684);for(let f=-7;f<=7;f++){const h=s+f*.72,d=r<0?1335979:1650248;n(h,.64,a,.61,.15,.61,d),n(h,1.08,a-.27,.61,.85,.15,d),n(h,1.58,a-.28,.44,.19,.17,7915246),n(h,.4,a,.18,.43,.29,o),n(h+.32,.85,a,.065,.09,.57,o)}const l=new De(new Oi(1.17,1.17,11.82,16,1,!0,0,Math.PI),i);l.rotation.z=Math.PI/2,l.position.set(-37.9,1.27,-s),e.add(l);const c=new De(new Jn(11.82,1.2),i);c.rotation.y=Math.PI/2,c.position.set(-39.07,.7,-s),e.add(c);for(const f of[-5.9,0,5.9]){n(s+f,.67,a-1.17,.055,1.28,.055,o);for(let h=0;h<14;h++){const d=(h+.5)*Math.PI/14;n(s+f,1.27+1.17*Math.sin(d),a+1.17*Math.cos(d),.068,.085,.282,o)}}for(const f of[-1,1])n(s,1.29,a+1.16*f,11.9,.09,.09,o);n(s,2.39,a+.27,11.9,.29,.18,1393795),t(s,2.39,a+.37,7,.26,r<0?"DAEGU FC    /    HOME":"AWAY    /    TEAM","#154483")}}const Ru="두려워말고 다 태우자";function J1(n,t,e,i){const r=n,s="#102641";if(r.fillStyle=i?s:"#fffdf6",r.fillRect(0,0,t,e),r.textAlign="center",i){for(let a=0;a<6;a++){r.fillStyle=a%2?"#45abe0":"#8edaff";for(const o of[-1,1])r.fillRect(t/2+o*(715-a*47)-13,0,26,e)}r.fillStyle="#8ad8ff",r.beginPath(),r.moveTo(345,18),r.lineTo(506,18),r.lineTo(488,137),r.lineTo(425,186),r.lineTo(362,137),r.fill(),r.fillStyle=s,r.font="italic 1000 96px Arial",r.fillText("12",420,124),r.fillStyle="white",r.font="italic 1000 151px Arial",r.fillText("GRAZIE",847,135),r.fillStyle="#80d7ff",r.font="bold 32px Arial",r.fillText("D A E G U    F C    •    S U P P O R T E R S",840,179)}else{const a={두:"M82 6L18 10L19 45L83 42 M5 65L96 60 M51 65L48 98",려:"M6 15L43 12L42 43L9 46L9 81L51 77 M56 35L83 32 M56 59L82 56 M84 6L81 97",워:"M31 7C-1 9 1 48 32 45C66 42 56 4 31 7 M3 59L61 55 M31 58L29 87 M52 75L85 72 M84 4L83 98",말:"M8 10L9 44L46 41L46 7L8 10 M72 4L71 48 M73 24L94 20 M17 59L74 56L73 74L19 76L19 97L79 93",고:"M13 17L82 12L75 71 M41 50L40 86 M3 89L95 84",다:"M52 16L9 20L10 80L53 76 M74 4L71 98 M74 43L97 39",태:"M43 16L6 19L7 82L43 78 M8 50L39 47 M61 9L59 93 M61 46L86 43 M89 3L87 98",우:"M48 5C7 8 7 54 52 49C95 44 88 1 48 5 M3 68L96 62 M50 66L47 98",자:"M6 20L59 13 M42 19Q34 62 4 85 M32 52L58 78 M74 4L71 98 M74 43L97 39"};r.lineCap="round",r.strokeStyle=s;let o=70;for(const[l,c]of[...Ru].entries()){if(c===" "){o+=55;continue}r.save(),r.translate(o,22+l%3*5),r.scale(1.25,1.32),r.rotate(l%2?-.05:.025),a[c].split(" M").forEach((f,h)=>{r.lineWidth=8+(l+h)%4,r.stroke(new Path2D(h?"M"+f:f))}),r.restore(),o+=144}r.fillStyle="#218bce",r.fill(new Path2D("M70 185Q750 145 1460 174Q820 164 70 185"))}for(let a=0;a<t;a+=62){const o=r.createLinearGradient(a,0,a+62,0);o.addColorStop(0,"#0000"),o.addColorStop(.45,"#0002"),o.addColorStop(.72,"#fff1"),o.addColorStop(1,"#0000"),r.fillStyle=o,r.fillRect(a,0,62,e)}for(let a=12;a<t;a+=151)for(let o of[9,e-9])r.fillStyle="#68737b",r.beginPath(),r.arc(a,o,5,0,Math.PI*2),r.fill()}function Q1(n,t,e,i){const a=[],o=d=>new k(...d);function l(d,p,x,_=x){const m=o(p).sub(o(d)),u=o(d).lerp(o(p),.5),g=new Oi(_,x,m.length(),12);g.applyQuaternion(new os().setFromUnitVectors(new k(0,1,0),m.normalize())),a.push(g.translate(...u.toArray()))}function c(d,p,x=p,_=p){a.push(new lr(1,14,10).scale(p,x,_).translate(...d))}const f=1.38;n(57,.13,84,4.5,.26,3.5,4412772),n(57,.78,84,3.7,1.04,2.75,2307399),n(57,1.34,84,3.81,.08,2.83,14263380),t(57,.8,84+1.39,3.42,.5,"세징야  ·  CESINHA   11","#192733","#ffd487"),e(57,84,4.5,3.5),c([.77,.39,.37],.39);for(const d of[-1,1]){const p=[d*.25,2.04,0],x=d<0?[-.45,1.13,.05]:[.75,1.5,.8],_=d<0?[-.55,.18,-.14]:[.77,.93,.25];l(p,x,.27,.167),l(p,o(p).lerp(o(x),.6).toArray(),.313,.26),c(x,.17),l(x,_,.166,.116),c([_[0],_[1]-.035,_[2]+.11],.17,.137,.333);const m=[d*.46,3.19,0],u=[d*1.09,3.51,.02],g=[d*1.56,3.94,.05];l(m,u,.21,.124),c(m,.23),c(u,.13),l(m,[d*.86,3.39,.01],.23,.194),l(u,g,.14,.09),c([d*1.62,4,.05],.125,.15,.12)}c([0,2.08,0],.523,.32,.34),l([0,2.1,0],[0,3.22,0],.46,.592),c([0,3.21,0],.56,.19,.42),l([0,3.2,0],[0,3.62,0],.21,.18),c([0,3.78,.03],.29,.358,.31),c([0,3.99,-.02],.301,.19,.316);const h=new De(hc(a),new Xd({color:12023872,metalness:.31,roughness:.49}));h.position.set(57,f,84),h.castShadow=!0,i.add(h),t(57,4.05,84+.57,.54,.51,"11","#0000","#ffd58b")}function t_(n,t,e){const i=n.querySelector(".destList");let r=null,s=!1;i.addEventListener("pointerdown",o=>{s=!1,!(o.button!==0||!o.isPrimary||o.target.closest("select")||o.pointerType==="touch"&&!e())&&(r={id:o.pointerId,y:t(o)[1],top:i.scrollTop})}),i.addEventListener("pointermove",o=>{if((r==null?void 0:r.id)!==o.pointerId)return;const l=r.y-t(o)[1];!s&&Math.abs(l)<7||(s||i.setPointerCapture(o.pointerId),s=!0,i.scrollTop=r.top+l)});function a(o){(r==null?void 0:r.id)===o.pointerId&&(r=null)}i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("click",o=>{s&&o.detail&&(o.preventDefault(),o.stopPropagation())},!0),n.addEventListener("close",()=>{r=null,s=!1})}const ue={x:35.25,z:85.8},Ia=[["미스터 손",-.53,-1.03,Math.PI,5793345],["이 변",.55,-1.03,Math.PI,16251647],["이 팀장",-1.55,.12,-1.95,6868735],["김 부장",1.55,.12,1.95,5283801]],If=1600;class e_{constructor(){$s(this,"phase","idle");$s(this,"soberAt",0);$s(this,"armed",!0)}get drinking(){return this.phase==="drink"}sway(t){const e=this.soberAt-t,i=(If-e)/1e3;return i<=0||e<=0?0:Math.min(1,i*6,e/450)*(.76*Math.sin(i*6.6)+.24*Math.sin(i*10.2))}sip(t){const e=(t-this.since)/1e3,i=r=>{const s=Math.min(1,Math.max(0,r));return s*s*(3-2*s)};return{lift:i(e/.65)-i((e-1.53)/.65),tip:i((e-.55)/.5)-i((e-1.35)/.36)}}get active(){return this.phase!=="idle"}get text(){return{ask:"아이고~ 막걸리 한잔 하이소",decline:"그럼 갈길 가이소~",serve:"막걸리 한 잔을 받았다!"}[this.phase]}answer(t,e){this.phase!=="ask"||![0,1].includes(t)||(this.phase=t===0?"serve":"decline",this.since=e)}update(t,e,i,r){const s=Math.hypot(e-ue.x,i-ue.z);this.active?this.phase==="serve"&&t-this.since>=2250?(this.phase="drink",this.since=t):this.drinking&&t-this.since>=2250?(this.phase="idle",this.soberAt=t+If):this.phase==="decline"&&t-this.since>=1700&&(this.phase="idle"):(s>4.7&&(this.armed=!0),r&&this.armed&&s<3.55&&(this.phase="ask",this.since=t,this.armed=!1))}}function n_(n,t){const e=new Oi(.5,.5,1,20);function i(l,c,f,...h){n(ue.x+l,c,ue.z+f,...h)}function r(l,c,f,h,d,p){i(l,c,f,h,d,h,p,0,e)}const s=9851437,a=16774355,o=2569541;for(const[,l,c]of Ia)r(l,.45,c,.58,.11,12992819),r(l,.24,c,.42,.4,9969942);for(const l of[-1,1])for(const c of[-1,1])i(l*.99,.42,c*.53,.11,.84,.11,o);i(0,.77,0,2.34,.13,1.42,s);for(let l=-3;l<=3;l++)i(0,.85,l*.2,2.4,.06,.195,l%2?11826757:13207889);r(0,.906,.08,.95,.052,a),r(0,.946,.08,.83,.051,14917949);for(let l=0;l<35;l++){const c=l*2.4,f=.33*Math.sqrt(l/35);i(Math.cos(c)*f,.976,Math.sin(c)*f+.08,.105,.012,.035,[4223787,16444293,11617317,7972675][l%4])}for(const l of[-1,1]){r(.67*l,.916,.2,.23,.07,a),r(.67*l,.956,.2,.19,.013,5251092);for(let c=0;c<2;c++)i(.76*l,.894,.57+c*.04,.49,.022,.016,12173765);r(.96*l,1.072,-.41,.17,.37,1214808),r(.96*l,1.09,-.41,.175,.21,a),r(.96*l,1.31,-.41,.078,.14,1214808),r(.96*l,1.38,-.41,.083,.047,16382177),r(.99*l,.928,.07,.2,.12,14920777),r(.99*l,.995,.07,.18,.015,a)}r(.52,.93,-.5,.21,.12,14920777),r(.52,1,-.5,.18,.015,a),t(ue.x,.751,ue.z+.717,1.74,.23,"파전  ·  막걸리","#562a19","#fff0ac")}function i_(n){const t=new Me,e=new Me,i=15840903,r=1515830,s=1395900,a=16251647;function o(l,c,f,h,d,p,x,_=0){e.position.set(l,c,f),e.rotation.set(0,0,_),e.scale.set(h,d,p),e.updateMatrix(),n(e.matrix.premultiply(t.matrix),x)}return(l,c)=>{const f=l.phase==="serve",h=(c-l.since)/1e3,d=f?Math.sin(Math.PI*Math.min(1,h/1.75)):0;for(const[u,[,g,E,v,w]]of Ia.entries()){const A=u===0?d*.24:0;t.position.set(ue.x+g,0,ue.z+E+A),t.rotation.y=v,t.updateMatrix();const b=u===0?3160355:u===1?s:r;o(0,.91,0,.58,.65,.38,w),o(0,1.48,0,.55,.54,.53,i),o(0,1.74,0,.59,.18,.57,r),o(0,1.54,.23,.59,.34,.13,r);const C=u===0&&(l.phase==="ask"&&h<.78||l.phase==="decline"&&h<.65);o(0,1.34,-.274,.12,C?.05+.025*Math.sin(25*h):.027,.02,r);for(const M of[-1,1]){o(.14*M,.58,-.13,.25,.22,.56,b),o(.14*M,.33,-.32,.23,.49,.23,b),o(.14*M,.12,-.4,.25,.18,.39,r),o(.118*M,1.51,-.274,.055,.066,.018,r),o(.36*M,1.04,0,.17,.32,.28,w);const S=u===0&&M===-1;if(o(.36*M,.99+(S?.15*d:0),-.2-(S?.15*d:0),.15,.15,.48+(S?.28*d:0),i),o(.36*M,1.12,0,.19,.065,.29,b),u===2){for(const P of[-1,1])o(M*.135,1.505+P*.075,-.298,.22,.028,.03,r);for(const P of[-1,1])o(M*.135+.1*P,1.505,-.298,.025,.16,.03,r)}}if(u<2&&(o(0,1.84,0,.62,.19,.62,u?s:w),o(0,1.785,-.32,.61,.055,.29,u?s:b),o(0,1.85,-.319,.1,.077,.02,u?a:16764760)),u===0){for(let M=0;M<10;M++)o((M%3-1)*.17,.69+M%5*.105,-.197,.13,.089,.019,M%2?3489581:9998950);o(0,1.146,-.216,.11,.053,.021,16764760)}else if(u===1){for(let M=-2;M<=2;M++)o(M*.106,.9,-.195,.009,.59,.015,s);o(0,1.03,-.205,.48,.12,.022,s)}else o(0,1.2,0,.67,.14,.46,b),o(0,1.2,-.237,.64,.044,.017,a),o(.17,.97,-.227,.127,.47,.081,b),u===2&&o(0,1.53,-.301,.081,.03,.026,r)}if(l.drinking)return;t.position.set(ue.x,0,ue.z),t.rotation.y=0,t.updateMatrix();const p=f?Math.min(1,Math.max(0,(h-.65)/.88)):0,x=-.17+.53*p,_=-.56+d*.47+1.94*p,m=1.07+.32*d+.31*p;p>0&&(o(x,m-.163,_+.16,.27,.21,.57,i),o(x+.05,m-.31,_+.7,.34,.32,.67,6735871)),o(x,m,_,.24,.135,.24,15973202),o(x,m+.054,_,.295,.055,.295,16765036),o(x,m+.084,_,.25,.01,.25,16774619)}}const{PI:$e,sin:He,cos:ir,abs:Ol}=Math,wi=n=>Math.max(0,Math.min(1,n)),Je=n=>wi(n)**2*(3-2*wi(n)),er=(n,t,e)=>n+(t-n)*e,r_=.06,Na=.145,Ri=r_+Na,ko=6,Cu=2.1,si=.62,Ma=40,zo=51.08,Nf=54.13,Ff=[[2.18,1,1.28],[-2.54,1,1.6],[-2.18,-1,1.28],[2.72,1,.81],[-2.68,-1,1.94],[2.18,1,1.28],[2.42,-1,1],[-2.18,-1,1.28]],is=(n,t,e,i)=>Je((n-t)/(e-t))-Je((n-e)/(i-e));function wa(n){return-.6*is(n,-.38,-.19,-.06)+is(n,-.15,.05,.37)}function Of(n,t,e){for(let i=0;i<5;i++){const r=(t+Math.sqrt(t*t+19.62*(n-Ri)))/9.81;if(e<=r)return n+t*e-4.905*e*e;e-=r,t=(9.81*r-t)*.46,n=Ri}return Ri}function s_(n,t){const e=n%ko,i=e-Cu,[r,s,a]=t?[t.target*2.18,t.choice??(t.target===0?1:0),t.target===0?1.1:1.28]:Ff[Math.floor(n/ko)%Ff.length],o=t?t.target===t.choice:Ol(r-s*2.18)<.3&&Ol(a-1.28)<.29,l=o?si:si*(Nf-Ma)/(zo-Ma),c=i-l;let f;if(i<0){const g=t?1:wi((e-.55)/1.35);f={x:9*(1-g)*(1-.25*g),y:Ri,z:Ma}}else if(c<=0){const g=i/si;f={x:r*g,y:er(Ri,a,g)+4.905*i*(si-i),z:er(Ma,zo,g)}}else{const g=(1-Math.exp(-c*1.65))/1.65,E=er(Ri,a,l/si)+4.905*l*(si-l);f=o?{x:r+(s||.3)*10*g,y:Of(a,2.25,c),z:zo-7*g}:{x:r*l/si,y:Of(E,.24,c),z:Nf-2.4*g}}f.scale=Je(e/.16)*Je((ko-e)/.3);const h=Je((i-.14)/(si-.14)),d=Je((i-si)/.37),p=Je((i-1.38)/1.44),x=h*(1-Je((i-1.27)/.65)),_=is(i,-1.5,-.28,.34),m=s*(1.15*h+.42*d)*(1-Je((i-1.28)/.75)),u={x:er(.45*He(e*$e*5/6),s*.98,h)*(1-p),z:51.55,hip:.89-.14*_+.17*h-.59*d+.42*Je((i-1.3)/.78),roll:m,reach:x,dir:s,ready:_,step:He(e*$e*3)*(.2*(1-h)+.48*is(i,1.92,2.4,2.83))};return t&&s===0&&(u.x=0,u.hip=.88-.11*_,u.step=0,u.reach=0,u.cover=x),{t:e,dt:i,ball:f,keeper:u,saved:o,age:c}}function a_(n){const e=$e*3.4;let i=n%(72+2*e);return i<36?{x:i-18,z:-34-3.4,yaw:-$e/2}:(i-=36,i<e?{x:18+3.4*He(i/3.4),z:-34-3.4*ir(i/3.4),yaw:-$e/2-i/3.4}:(i-=e,i<36?{x:18-i,z:-34+3.4,yaw:$e/2}:(i=(i-36)/3.4,{x:-18-3.4*He(i),z:-34+3.4*ir(i),yaw:$e/2-i})))}function o_(n,t,e,i,r){const{t:s,dt:a,keeper:o,ball:l}=s_(i?Cu+i.dt:n,i),c=(i==null?void 0:i.approach)!=null;i!=null&&i.hint&&(o.x=.47*i.hint),t(1,c&&!i.shooting?{x:0,z:51.55,yaw:1.05}:{...o,yaw:0});const f=Je(i?(a+.55)/.55:(s-.53)/1.57),h=Je((a-.52)/2.43),d=He($e*wi((s-.53)/1.57))-He($e*wi((a-.52)/2.43)),p=i&&!i.shooting,x=i==null?void 0:i.entrance,_=x==null?null:{x:.16,z:37.96-1.8*(1-Je(x)),yaw:$e,step:He(x*$e*4)*.78};t(p?8:9,_??(c&&i.shooting?{x:0,z:38,yaw:2.08}:{x:.16,z:39.38+(i?1.42:3.98)*(f-h-1),yaw:$e,step:He(a*12)*(i&&a<=-.549?0:d),kick:wa(a)})),t(7,{x:9.62,z:40.16,yaw:$e/2,kick:wa(s-.55)}),c&&(l.scale=0),e(0,l);for(let m=0;m<2;m++){if(m===1&&r){r.poses.forEach((b,C)=>t(4+C,b)),e(2,r.ball);continue}const u=2.15+m*.23,g=n+m*.86,E=g%(2*u),v=wi(E%u/1.66),w=E<u?1:-1,A=m?26:-26;for(const b of[-1,1]){const C=(E+(b<0?u:0)+u)%(2*u)-u;t((m?4:2)+(b>0?1:0),{x:A-.16*b,z:b*7.62,yaw:b>0?0:$e,kick:wa(C),step:.1*He(6*C),hip:.87+.025*He(5*g+b)})}e(m+1,{x:A,y:Ri+.045*Ol(He(v*$e*3))*(1-v),z:w*(7-14*v*(1.22-.22*v)),scale:1})}for(let m=0;m<3;m++){const u=n*5.35+m*5.4;t([6,p?9:8,10][m],{...a_(u),step:He(u*2.18),travel:ir(u*2.18),running:!0})}for(let m=0;m<2;m++){if(i!=null&&i.briefing&&!m){t(11,{x:-6,z:38.5,yaw:-2.84,coach:!0,clap:0,gap:.15,point:.65+.28*He(n*4)});continue}if(c&&!m){const E=i.approach,v=i.shooting?1:-1,w=i.shooting?38:51.55,A=Je(E),b=Je((E-.84)/.16),C=4.65,M=w+v*.68-38.5;t(11,{coach:!0,x:-6+C*A,z:38.5+M*A,yaw:er(Math.atan2(-C,-M),i.shooting?-1.1:-2.04,b),step:He(A*Math.hypot(C,M)*3.2)*(1-b),clap:b,gap:.18+.1*ir(n*16),point:0});continue}const u=m?(n+1)%5:s,g=is(u,2.55,2.83,4.12);t(11+m,{x:m?4:-6,z:m?-24:38.5,yaw:m?.32:-1.74,coach:!0,clap:g,gap:.081+.235*(.5+.5*ir(u*19)),point:is(u,.15,.67,2.06)})}}const gs=[{x:26,z:-7.62},{x:26,z:7.62}],Bf=(n,t)=>Math.atan2(n.x-t.x,n.z-t.z);function Ho(n,t,e=.15){return{x:n.x-.57*He(t)+e*ir(t),z:n.z-.57*ir(t)-e*He(t)}}class l_{constructor(){this.count=0,this.leg=-1,this.kicked=-1/0}pass(t,e,i){this.leg===-1&&(this.kicked=t,this.direction=Bf({x:e,z:i},gs[0]),this.launch(t,Ho({x:e,z:i},this.direction,.39),0,gs[0]))}launch(t,e,i,r){this.leg=i,this.from=e,this.start=t,this.duration=Math.max(.5,Math.hypot(r.x-e.x,r.z-e.z)/12)}sample(t,e,i,r){const s={x:e,z:i},a=Ho(s,r,.39),o=gs.map((d,p)=>({...d,yaw:Bf(d,p?s:gs[1])})),l=t-this.kicked,c=l<.39?He(Math.PI*wi(l/.39)):0;let f=a,h=0;if(this.leg!==-1){const d=this.leg===2?a:Ho(o[this.leg],o[this.leg].yaw),p=wi((t-this.start)/this.duration);if(f={x:er(this.from.x,d.x,p),z:er(this.from.z,d.z,p)},h=.16*He($e*p),this.leg<2){const x=t-this.start-this.duration;o[this.leg].kick=wa(x-.24),x>=.24&&this.launch(t,d,this.leg+1,gs[this.leg+1]??a)}else p===1&&(this.leg=-1,this.count++)}return{poses:o,ball:{...f,y:Ri+h,scale:1},swing:c}}}const c_=["왼쪽","가운데","오른쪽"],Pu=["몰라","아빠 사우디 갔어","아빠 회 사 먹으러 갔어"],Bl=5;class f_{constructor(t=Math.random,e=!1){this.shooting=e,this.random=t,this.results=[],this.phase="ready"}begin(t){if(!(this.phase!=="ready"&&this.phase!=="done")){if(this.shooting){this.start(t);return}this.results=[],this.phase="intro",this.introAt=t}}start(t){["ready","done"].includes(this.phase)&&(this.results=[],this.next(t))}next(t){this.phase="choose",this.target=Math.floor(this.random()*3)-1,this.deadline=t+3e3,this.cueAt=this.deadline-1400+this.results.length*170,this.choice=null}pick(t,e){this.phase!=="choose"||![-1,0,1].includes(t)||(this.choice=e<this.deadline?t:null,this.phase="shot",this.kickAt=e+550)}update(t){this.phase==="intro"&&t>=this.introAt+2e3&&this.next(t),this.phase==="choose"&&t>=this.deadline&&this.pick(0,t),this.phase==="shot"&&t>=this.kickAt+810&&(this.results.push(this.choice!==null&&(this.shooting?this.choice!==this.target:this.choice===this.target)),this.phase="result"),this.phase==="result"&&t>=this.kickAt+2360&&(this.results.length===Bl?(this.phase="done",this.finished=t):this.next(t))}get recruited(){return this.phase==="done"&&this.score*2>=Bl}get meeting(){return this.phase==="done"&&(this.recruited||!this.shooting)}get message(){return this.shooting?this.recruited?"코치　“자네 대구FC에 입단할 생각 없나?”":"다섯 번의 슈팅을 모두 마쳤어요.":this.phase==="ready"?"코치　“지금 슈팅 연습을 하는 선수는 대구의 8번 김이안 선수다.”":this.recruited?"코치　“김이안 선수 공을 막다니! 대구 FC 선수 해볼생각 없나?”":this.score===2?"코치　“김이안 선수의 번개 같은 슛을 두 번이나 막다니, 대단하군! 한 번 더 도전해 보겠나?”":this.score===1?"코치　“한 번은 멋지게 막았잖나! 상심하지 말게나. 언제든 또 도전하게나!”":"코치　“김이안 선수의 슛은 번개처럼 빠르다네. 상심하지 말게나. 언제든 또 도전하게나!”"}get score(){return this.results.filter(Boolean).length}sample(t){return{dt:this.phase==="shot"||this.phase==="result"?Math.max(-.55,Math.min(2.36,(t-this.kickAt)/1e3)):-.55,entrance:this.phase==="intro"?Math.max(0,Math.min(1,(t-this.introAt)/2e3)):null,briefing:!this.shooting&&this.phase==="ready",shooting:this.shooting,approach:this.meeting?Math.min(1,(t-this.finished)/3200):null,hint:this.shooting&&this.phase==="choose"&&t>=this.cueAt?-this.target:0,target:this.shooting?-(this.choice??this.target??0):this.target??0,choice:this.shooting?-(this.target??0):this.choice}}}class u_{constructor(){this.phase="walk",this.angle=0,this.armed=!0}answer(t,e){this.phase!=="ask"||!Pu[t]||(this.phase=t===0?"thanks":"cry",this.until=e+(t===0?1500:5e3))}update(t,e,i,r,s){this.phase==="walk"&&(this.angle+=e*.87);const a=this.angle;this.x=59.4+.55*Math.cos(a),this.z=-10.5+1.1*Math.sin(a);const o=Math.hypot(this.x-i,this.z-r);(i>=63||i<55.8||Math.abs(r+10.5)>6.5)&&(this.armed=!0),this.phase==="walk"&&s&&this.armed&&o<2.85&&(this.phase="ask",this.armed=!1),(this.phase==="cry"||this.phase==="thanks")&&t>=this.until&&(this.phase="walk"),this.yaw=this.phase==="walk"?Math.atan2(.55*Math.sin(a),-1.1*Math.cos(a)):-Math.PI/2}}function h_(n,t,e){const i=D=>document.getElementById(D),r=new u_,s=i("world"),a=i("keeper"),o=i("talk"),l=[i("blueCap"),i("lulu")],c=[new k,new k],f=[...i("dives").children],h=[...i("marks").children],d=new e_,p=Ia.map(([D])=>{const H=document.createElement("span");return H.className="childName guest",H.textContent=D,H.hidden=!0,s.append(H),H}),x=new k;let _=null,m="",u=null;function g(D,H,G){u={node:D,text:H,start:G},D.textContent=""}function E(D){if(!u)return;const{node:H,text:G,start:$}=u,et=Math.max(1,Math.ceil((D-$)/33));H.textContent=G.slice(0,et),et>=G.length&&(u=null)}function v(){u&&(u.node.textContent=u.text,u=null)}i("bubble").onclick=v,i("briefText").onclick=v;function w(D){v(),n(),s.classList.toggle("busy",!!D),a.hidden=D!=="game",o.hidden=D!=="talk"}function A(){_=null,w(null),m=""}function b(D){_=new f_(Math.random,D),w("game")}const C=i("squadNo");for(let D=1;D<=99;D++)C.add(new Option(String(D),String(D)));i("decline").onclick=A,i("accept").onclick=()=>{_!=null&&_.recruited&&(v(),i("decision").hidden=!0,i("signing").hidden=!1,C.value=String(e.number||12),i("briefText").textContent=e.name+" 선수, 등번호를 골라 주세요.")},i("join").onclick=()=>{!(_!=null&&_.recruited)||i("signing").hidden||(A(),t(Number(C.value)))},i("tryKeeper").onclick=()=>b(!1),i("tryShot").onclick=()=>b(!0),i("endGame").onclick=A,i("begin").onclick=()=>{v(),_==null||_.begin(performance.now())};function M(D){_==null||_.pick(D,performance.now())}f.forEach((D,H)=>{D.onpointerdown=G=>{G.button===0&&(G.preventDefault(),M(H-1))},D.onclick=G=>{G.detail||M(H-1)}});function S(D){d.active?d.answer(D,performance.now()):r.answer(D,performance.now())}function P(D,H,G,$,et){m!==D&&(m=D,i("speaker").textContent=H,g(i("speech"),G,et),i("answers").replaceChildren(),i("answers").hidden=!$,o.classList.toggle("reply",!$),$==null||$.forEach((lt,Lt)=>{const _t=document.createElement("button");_t.textContent=lt,_t.onclick=()=>S(Lt),i("answers").append(_t)}))}function N(D){if(_)if(D==="Escape")A();else if((D==="Enter"||D==="Space")&&!_.recruited&&!i("begin").hidden)i("begin").click();else{const H={ArrowLeft:-1,ArrowUp:0,ArrowDown:0,ArrowRight:1,KeyA:-1,KeyS:0,KeyD:1,Digit1:-1,Digit2:0,Digit3:1}[D];H!==void 0&&M(H)}else/^Digit[123]$/.test(D)&&S(Number(D.at(-1))-1)}function X(D){_.update(D);const{phase:H,target:G,choice:$,results:et}=_,lt=H==="choose",Lt=H==="done",_t=_.shooting,kt=_t?"득점":"선방",wt=_.recruited,W=!_t&&H==="ready";if(i("brief").classList.toggle("offer",_.meeting||W),i("intro").hidden=H!=="intro",H==="intro"){m=H,i("brief").hidden=i("matchHUD").hidden=!0;return}const Q=lt&&D>=_.cueAt,St=Math.max(0,_.deadline-D),Ht=_.meeting&&D-_.finished<3200;if(m!==H||Ht){if(Ht){i("brief").hidden=i("matchHUD").hidden=!0;return}m=H,i("brief").hidden=!(Lt||H==="ready"),i("matchHUD").hidden=!i("brief").hidden,i("briefTitle").textContent=Lt?_.score+" / 5 "+kt:_t?"슈팅 체험":"골키퍼 체험",i("rules").hidden=!W,i("coachName").textContent=_.meeting||W?"코치":"DAEGU FC　 /　 CHALLENGE",W||_.meeting?g(i("briefText"),_.message.replace(/^코치　“|”$/g,""),D):i("briefText").textContent=Lt?_.message:`3초 안에 골키퍼의 방향을 피해 슛하세요.
왼쪽 ←　가운데 ↑　오른쪽 →`,i("decision").hidden=!wt,i("signing").hidden=!0,i("begin").hidden=wt,i("begin").textContent=Lt?"다시 도전":"5회 도전 시작",i("dives").hidden=!lt,i("kickCount").textContent="슈팅 "+Math.min(Bl,et.length+(H==="result"?0:1))+" / 5",i("saves").textContent=kt+" "+_.score,h.forEach((Tt,jt)=>{Tt.textContent=jt>=et.length?"·":et[jt]?"✓":"×",Tt.className=jt>=et.length?"":et[jt]?"saved":"miss"})}lt?(i("bar").style.transform="scaleX("+Math.min(1,St/3e3)+")",i("seconds").textContent=(St/1e3).toFixed(1)+"초"):(i("bar").style.transform="scaleX(0)",i("seconds").textContent=""),i("call").textContent=lt?Q?(_t?"골키퍼　":"")+["← 왼쪽","↑ 가운데","오른쪽 →"][G+1]:"신호를 기다리세요":H==="shot"?$===null?"시간 초과":c_[$+1]+" 선택":$===null?"시간 초과 · 실패":et.at(-1)?kt+"!":_t?"골키퍼가 막았어요":"실점",f.forEach((Tt,jt)=>{Tt.classList.toggle("cue",Q&&!_t&&G===jt-1),Tt.classList.toggle("blocked",Q&&_t&&G===jt-1)})}function O(D,H,G,$,et,lt,Lt){if(E(D),i("tryKeeper").hidden=i("tryShot").hidden=!et,_){X(D);return}const _t=d.active;if(d.update(D,G,$,Lt),d.active){if(_t||w("talk"),d.drinking){o.hidden=!0;return}const Q=d.phase==="serve";Q&&D<d.since+990?P("handoff","미스터 손","…",null,D):P(d.phase,Q?"획득":"미스터 손",d.text,d.phase==="ask"?["네","아니오"]:null,D);return}const kt=r.phase;if(r.update(D,H,G,$,lt),kt!==r.phase&&r.phase==="ask"&&w("talk"),r.phase==="walk"){(_t||!o.hidden)&&(w(null),m="");return}const wt=r.phase==="cry",W=r.phase==="ask";P(r.phase,wt?"이현이":"루루",W?"삼촌 우리아빠 어딨어요? 제 이름은 루루예요":wt?"루루야 아빠 곧 올거야!":"알겠어요, 삼촌!",W?Pu:null,D)}function U(D,H,G){if(p.forEach((_t,kt)=>{if(!G){_t.hidden=!0;return}const[,wt,W]=Ia[kt];x.set(ue.x+wt,kt<2?2.08:1.99,ue.z+W).project(D),_t.hidden=Math.abs(x.z)>1||Math.abs(x.x)>1||Math.abs(x.y)>1,_t.hidden||(_t.style.left=50+50*x.x+"%",_t.style.top=50-50*x.y+"%")}),!H){for(const _t of l)_t.hidden=!0;return}const $=s.clientWidth,et=s.clientHeight;l.forEach((_t,kt)=>{const wt=kt?1:-1,W=c[kt];W.set(r.x+wt*.425*Math.cos(r.yaw),r.phase==="cry"?1.14:1.555,r.z-wt*.425*Math.sin(r.yaw)),W.project(D),_t.hidden=Math.abs(W.z)>1||Math.abs(W.x)>1||Math.abs(W.y)>1,W.x=Math.max(40,Math.min($-40,(1+W.x)*$/2)),W.y=Math.max(40,(1-W.y)*et/2-13),W.anchorX=W.x});const[lt,Lt]=c;if(!l.some(_t=>_t.hidden)&&Math.abs(lt.x-Lt.x)<80&&Math.abs(lt.y-Lt.y)<42){const _t=Math.max(80,Math.min($-80,(lt.x+Lt.x)/2)),kt=lt.x<Lt.x?lt:Lt,wt=kt===lt?Lt:lt;kt.x=_t-40,wt.x=_t+40}l.forEach((_t,kt)=>{if(_t.hidden)return;const wt=c[kt].anchorX-c[kt].x;_t.style.setProperty("--tip",Math.max(-23,Math.min(23,wt))+"px"),_t.style.setProperty("--lean",Math.max(-1.45,Math.min(1.45,(wt-Math.sign(wt)*23)/11))*(Math.abs(wt)>23?1:0)),_t.style.left=c[kt].x+"px",_t.style.top=c[kt].y+"px"})}return{friends:r,meal:d,key:N,update:O,project:U,get playing(){return _},get talking(){return r.phase!=="walk"},get busy(){return!!_||d.active||r.phase!=="walk"}}}function d_(n){const t=new Me,e=new Me,i=16763295,r=1322064,s=6474495,a=16251647;function o(l,c,f,h,d,p,x,_=0,m=0){e.position.set(l,c,f),e.scale.set(h,d,p),e.rotation.set(m,0,_),e.updateMatrix(),n(e.matrix.premultiply(t.matrix),x)}return(l,c)=>{const f=l.phase==="cry",h=l.phase==="walk";for(const d of[-1,1]){const p=f&&d===1,x=d<0?s:a,_=d<0?r:s,m=p?.022*Math.sin(c*19):h?.025*Math.abs(Math.sin(c*8)):0,u=(f?-.39:0)+m;t.position.set(l.x+d*.425*Math.cos(l.yaw),.074,l.z-d*.425*Math.sin(l.yaw)),t.rotation.y=l.yaw,t.updateMatrix(),o(0,.01,0,.61,.018,.42,5463144);for(const g of[-1,1]){const E=h?g*Math.sin(c*8+d*.2):0;f?(o(g*.13,.122,-.18,.19,.19,.53,r),o(g*.13,.13,-.475,.2,.21,.16,a)):(o(g*.117,.276,.11*E,.18,.4,.19,r,0,E*.53),o(g*.117,.076,-.04+.21*E,.19,.13,.26,a))}o(0,.66+u,0,.42,.46,.3,x),o(0,.86+u,0,.44,.07,.32,_),o(0,.66+u,-.16,.29,.056,.03,r),o(0,1.1+u,0,.46,.43,.43,i),o(0,1.3+u,0,.5,.13,.46,3154720),o(0,1.16+u,.2,.49,.24,.12,3154720),o(0,1.39+u,0,.515,.11,.5,d<0?r:16758072),o(0,1.345+u,-.24,.52,.05,.22,d<0?s:16758072),o(0,1.005+u,-.222,.105,p?.095:.022,.02,p?8922164:r);for(const g of[-1,1])if(o(g*.101,1.114+u,-.224,p?.083:.048,p?.03:.07,.022,r,p?g*.34:0),p)o(g*.1,1.03+u,-.239,.036,.115,.026,1415935),o(g*.115,.96+u-(c*2.45+g*.25)%1*.36,-.255,.046,.067,.043,s),o(g*.24,.765+u,-.16,.138,.24,.29,x),o(g*.186,.925+u,-.274,.14,.27,.14,i,g*.41);else if(f&&g===1){const E=.5+.5*Math.cos(c*10);o(.31,.39,.13,.16,.16,.36,x,0,.18),o(.51,.36+.08*E,.264,.51,.135,.135,i,.05+.33*E),o(.68,.35+.175*E,.209+.065*E,.18,.16,.13,i)}else g===-d?(o(g*.303,.69+u,0,.27,.13,.15,x,-g*.45),o(g*.415,.624+u,0,.16,.127,.143,i)):(o(g*.268,.718+u,0,.127,.24,.15,_),o(g*.27,(f?.59:.52)+u,.09*Math.sin(c*8)*(h?1:0),.125,.23,.13,i))}}}const{abs:Mi}=Math,Lr=663608,_s=16186111,xs=5555711,kf=13106996,vs=1382691,p_=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],m_=[[0,.117],[.063,.06],[.063,-.06],[0,-.117],[-.063,-.06],[-.063,.06],[0,0]];function g_(){const n=new lr(Na,24,16),t=n.attributes.position,e=[],i=new qs(1,0),r=i.attributes.position,s=new k,a=new k;for(let o=0;o<t.count;o++){s.fromBufferAttribute(t,o).normalize();let l=0;for(let c=0;c<r.count;c++)l=Math.max(l,s.dot(a.fromBufferAttribute(r,c)));e.push(...l>.94?[.012,.045,.1]:[1,1,1])}return i.dispose(),n.setAttribute("color",new Re(e,3)),n}function __(n,t){const e=new Bs(g_(),new es({vertexColors:!0}),3),i=new Bs(new oc(1,12),new di({color:927512,transparent:!0,opacity:.49,depthWrite:!1}),15);e.frustumCulled=i.frustumCulled=!1,n.add(e,i);const r=new Me,s=new Me,a=new k,o=new k(0,1,0);function l(u,g,E,v,w){s.position.set(g,.078,E),s.rotation.set(-Math.PI/2,0,0),s.scale.set(v,w,1),s.updateMatrix(),i.setMatrixAt(u,s.matrix)}function c(u,g){s.position.set(g.x,g.y,g.z),s.rotation.set(g.z/Na,0,-g.x/Na),s.scale.setScalar(g.scale),s.updateMatrix(),e.setMatrixAt(u,s.matrix),l(12+u,g.x,g.z,.18*g.scale,.14*g.scale)}function f(u){s.updateMatrix(),t(s.matrix.premultiply(r.matrix),u)}function h(u,g,E,v,w,A,b){s.position.set(u,g,E),s.rotation.set(0,0,0),s.scale.set(v,w,A),f(b)}function d(u,g,E,v){a.subVectors(g,u),s.position.lerpVectors(u,g,.5),s.scale.set(E,a.length()+.04,E),s.quaternion.setFromUnitVectors(o,a.normalize()),f(v)}const p=new k,x=new k,_=new k;function m(u,g){const E=u===1,v=g.coach,w=v?vs:E?kf:xs,A=[15379579,15908758,10049845,14193257][u%4],b=[16732711,_s,16768306,Lr][u%4],C=v?vs:E?2375732:Lr,{roll:M=0,step:S=0,kick:P=0,reach:N=0,ready:X=0}=g,O=g.hip??.88+(g.running?.13:.025)*Mi(S);if(l(u-1,g.x,g.z,E?.56+N*.48:.46,.29),r.position.set(g.x,O,g.z),r.rotation.set(0,g.yaw,-M,"YXZ"),r.updateMatrix(),h(0,.27,0,.56,.63,.34,w),h(0,.575,0,.27,.07,.36,v?xs:Lr),h(0,.427,-.178,.14,.115,.025,_s),h(0,.42,-.194,.084,.072,.015,xs),h(0,.25,-.177,.39,.073,.018,v?xs:Lr),!v)for(let U=0;U<(u===10?2:1);U++){const D=p_[u===10?1-U:u];for(let H=0;H<7;H++)if(D.includes("abcdefg"[H])){const[G,$]=m_[H],et=H%3===0;h((u===10?.1-U*.2:0)-G,.295+$,.178,et?.155:.038,et?.037:.124,.022,Lr)}}h(0,.833,-.025,.48,.475,.46,A),h(0,1.065,0,.52,.15,.51,u%3?2694426:5452836),h(0,.923,.17,.49,.24,.15,vs),v&&h(0,1.035,-.15,.55,.1,.61,vs);for(const U of[-1,1]){h(.105*U,.864,-.26,.052,.069,.018,Lr);const D=U*S,H=U===1?P:0,G=g.running?Math.max(0,U*g.travel)*(.28-.17*D):Math.max(0,-D)*.19;if(p.set(U*.145,0,0),x.set(U*.16,-.366+Mi(D)*.14+Mi(H)*.095,-.21*D-.26*Mi(H)-.11*X),_.set(U*(.16+.085*X),-.75+(g.running?-.08:.1)*Mi(D)+G+.14*Mi(H)+.15*X,-.39*D-.57*H),d(p,x,.235,C),d(x,_,.166,v?vs:E?kf:_s),h(_.x,_.y,_.z-.052,.207,.159,.34,v?_s:b),v&&h(U*.274,-.175,0,.026,.32,.075,xs),p.set(.332*U,.477,0),v){const $=g.clap,et=U===1?g.point:0;x.set(U*(.39+.08*$),.165+.185*$+.315*et,-.13-.18*$-.22*et),_.set(U*(.352*(1-$)+g.gap*$),-.122+.714*$+.672*et,-.224-.34*$-.52*et)}else if(g.cover){const $=g.cover;x.set(.49*U,.24,-.2),_.set((.59-.48*$)*U,.03+.19*$,-.32-.15*$)}else E?(x.set(.52*U*(1-N)+(.24*U+g.dir*.08)*N,.24+.61*N,-.17-.24*N),_.set(.59*U*(1-N)+(g.dir*.25+U*.128)*N,.03+1.18*N+.14*X,-.32-.15*N)):(x.set(.364*U,.16+.07*Mi(D),D*.29-.07),_.set(.386*U,.03+D*-.23+.13*Mi(D),D*.42-.24));d(p,x,.19,w),d(x,_,.145,v||E?w:A),h(_.x,_.y,_.z,E?.237:.17,E?.26:.17,E?.22:.158,E?_s:A)}}return(u,g,E)=>{o_(u,m,c,g,E),e.instanceMatrix.needsUpdate=i.instanceMatrix.needsUpdate=!0}}function x_(n,t,e){const i=Math.atan2(Math.sin(t-n),Math.cos(t-n)),r=e*5*Math.PI;return n+Math.max(-r,Math.min(r,i))}function v_(n,t){return Math.hypot(n,t)>1e-6?Math.atan2(-n,-t):null}const ja=Array.from({length:8},(n,t)=>t===7?[2,2,4,4]:[2,4,4]),Hr=.57,Lu=.95,Ra=.97,Du=n=>Lu*(n+1),kl=n=>1.42+Ra*n,Uu=n=>1+(ja[n].reduce((t,e)=>t+e,0)-.5)*Hr;function zl(n,t){let e=Math.max(0,Math.round((Math.abs(t)-1)/Hr-.5));const i=Math.sign(t)*(1+(e+.5)*Hr);for(const[r,s]of ja[n].entries()){if(e<s)return{center:i,size:s,number:r+1,chair:e+1};e-=s}}function M_({box:n,finishRow:t},e,i,r){for(const[l,c]of ja.entries()){const f=r+Du(l),h=i+kl(l);for(let d=0;d<3;d++){const p=f-(2-d)*Lu/3;n(e,p-.18,h+(d-1)*Ra/3,2,.36,.33,12502735),n(e,p+.005,h+(d-1)*Ra/3-.13,1.96,.01,.04,16764244)}for(const d of[-1,1]){const p=Uu(l)+Hr/2-1;n(e+d*(1+p/2),f-.49,h,p,.98,Ra,8622750);let x=1;for(const _ of c){const m=Hr*_,u=e+d*(x+m/2);n(u,f+.76,h-.37,m-.055,.065,.36,15330803),n(u,f+.56,h-.54,m-.065,.36,.05,1654154);for(const g of[-1,1])n(u+g*(m/2-.08),f+.36,h-.43,.055,.72,.055,1654154);for(let g=0;g<_;g++){const E=e+d*(x+(g+.5)*Hr);n(E,f+.27,h+.13,.46,.13,.4,4158150),n(E,f+.52,h+.32,.46,.46,.085,1654154)}x+=m}n(e+d*(p+1),f+.5,h,.07,1,.07,8622750),n(e+d*(p+1),f+1,h,.07,.06,1.04,8622750)}t()}const o=i+kl(7)+.5;n(e,r+8.1,o,16,.98,.12,8622750),t()}const Si=16448251,oi=7524351,Ca=10267836,$i=1057082,S_=16306022;function y_({box:n,sign:t},e,i,r=Bn[e][1]){const s=10.8/ui;for(let a=0;a<ui;a++){const o=1+(a+.5)*s,l=Il(o);n(i,l/2,r-o,6,l,s+.005,12305095),n(i,l+.006,r-o+s*.4,6,.014,.056,a%6===0?S_:6387082)}for(const a of[-1,1]){n(i+a*1.7,.64,r+.25,.44,1.28,1.2,$i),n(i+a*1.7,1.29,r+.25,.44,.05,.8,4255676),n(i+a*1.7,.87,r+.86,.3,.3,.04,Si);for(let o=0;o<12;o++){const l=1+o*.93,c=Il(l);n(i+a*3.05,(c+1.15)/2,r-l,.25,c+1.15,1,Ca),n(i+a*2.88,c+.96,r-l,.12,.11,1,oi)}}n(i,3.24,r+.38,5.8,.65,.18,$i),t(i,3.24,r+.5,5.64,.56,"검표   ↑   관중석   STANDS","#112a44","#a9e6ff")}function E_({box:n,sign:t,ball:e,panel:i,photos:r,fabric:s},a){const[o,l,c,f,h,d,p]=a,x=Bn[o][1],_=!p,m=6503717,u=2105383,g=(A,b,C,...M)=>n(l+A,b,x-C,...M),E=(A,b,C,...M)=>t(l+A,b,x-C,...M),v=c/2;if(!pc(a)){g(0,2,.25,c,4,.4,u),g(0,3.7,0,c,1.1,.25,u),E(0,3.7,-.14,c-.12,.91,f,h,d),i(l,1.58,x,c,3.14,f==="emart24"?r.shop:r.cafe).material.color.setScalar(.47);const C=i(l,1.58,x+.02,c,3.14,null);C.material.color.set(11464191),C.material.opacity=.12,C.material.depthWrite=!1,C.renderOrder=1;for(let M=-v;M<=v;M+=1.25)g(M,1.6,-.06,.065,3.2,.1,Ca);for(let M of[-1,1])g(M*.14,1.21,-.15,.04,.8,.07,Si);g(0,.16,-.07,c,.32,.19,u),E(0,1.87,-.24,2.25,.5,"체험 휴업 · 내부 미확인","#19242b");return}for(const A of[-1,1]){const b=i(l+A*(v+1.45)/2,1.61,x+.015,v-1.45,3.12,null);b.material.color.set(12382207),b.material.opacity=.105,b.material.depthWrite=!1}g(0,2.12,7.15,c,4.24,.13,_?$i:15258294),g(0,4.18,3.5,c,.14,7.25,u),g(0,.035,3.6,c,.07,7.2,_?14410470:8541499),g(0,3.73,0,c,1.16,.32,_?u:m),E(0,3.73,-.18,c-.25,.85,_?"DAEGU FC   TEAM STORE":f,h,d),g(0,3.19,-.6,c,.11,1.4,_?oi:3813419);for(let A of[-1,1]){g(A*(v-.09),2,3.55,.18,4,7.2,_?4543592:15851979),g(A*(v-.19),.61,3.8,.12,1.22,6.4,_?$i:m);for(let b=1.48;b<=v;b+=1.4)g(A*b,1.6,0,.09,3.2,.1,Ca);g(A*(v+1.45)/2,.27,0,v-1.45,.54,.17,_?u:m),g(A*1.47,1.55,-.15,.15,3.1,.3,_?u:m);for(let b=1;b<7;b+=2)g(A*(v-1.32),3.72,b,.04,.91,.04,u),g(A*(v-1.32),3.28,b,.55,.18,.55,u),g(A*(v-1.32),3.16,b,.4,.08,.4,16773806)}if(_){E(0,2.48,6.99,5,1.65,"WE ARE DAEGU","#004694","#f1fcff"),g(0,.56,6.56,4.7,1.07,.88,oi),E(0,.7,6.1,3.4,.45,"MARKING   /   마킹","#09254a");for(const A of[-1,1]){const b=4.95*A;g(b,1.75,6.78,4.25,3.5,.35,u),g(b,3.32,6.51,4.28,.41,.19,oi);for(let C of[.21,1.67,3.02])g(b,C,6.31,4.1,.08,.7,$i);for(let C=-1;C<=1;C++)for(let M of[1,2.38]){const S=b+C*1.25,P=C===0?Si:oi;g(S,M,6.24,.76,1,.11,P),g(S,M+.26,6.25,1.12,.36,.13,P),g(S,M+.45,6.15,.32,.14,.08,$i),E(S,M-.05,6.16,.47,.36,C===0?"9":"11",C===0?"#ffffff":"#72cfff","#0b2844")}g(b,.6,3,3.7,1.18,1.65,$i);for(let C=0;C<6;C++)for(let M=0;M<3;M++)g(b-1.5+C*.6,1.24+M*.085,3,.51,.076,.9,M%2?Si:oi),g(b-1.5+C*.6,.77,2.1,.4,.42,.14,Si),g(b-1.5+C*.6,.77,2,.16,.16,.08,oi,0,e);for(let C=0;C<3;C++){const M=b+(C-1)*1.18;g(M,1.52,.5,.71,1,.14,C===1?Si:oi),g(M,1.78,.5,1.09,.35,.15,C===1?14414669:oi),g(M,2.09,.5,.06,.28,.05,Ca)}g(b,2.25,.5,3.8,.06,.08,u)}}else{E(0,2.7,7,Math.min(c-1,6),.68,p+"   ·   "+f,h,d),g(0,.63,6.72,c-1,1.22,.6,m);for(let A of[-1,1]){const b=(v-1.25)*A,C=s(768,200,S=>{const P=f==="만복국수집"?["멸치쌀국수","비빔국수","해물파전","보쌈"]:["메뉴",p,"음료"];for(let N=0;N<10;N++)S.fillStyle="#d5af80",S.fillRect(N*77,0,73,200),S.fillStyle="#30201a",S.font="bold 30px sans-serif",S.textAlign="center",Array.from(P[N%P.length]).forEach((X,O)=>S.fillText(X,N*77+37,32+O*30))}),M=i(l+(v-.24)*A,2.16,x-3.46,4.95,.96,C);M.rotation.y-=A*Math.PI/2;for(let S of[1.92,4.63]){g(b,.78,S,1.46,.12,1.47,m);for(let P of[-1,1]){g(b,.25,S+P*.99,1.37,.5,.41,u);for(let N of[-1,1])g(b+.58*N,.4,S+P*.58,.1,.8,.1,m)}g(b,.91,S,.51,.2,.51,Si,0,e),g(b,.99,S,.38,.07,.38,15185236,0,e),g(b+.42,.99,S-.3,.14,.3,.14,Si)}}}}const vt=n=>document.querySelector(n),at=Math.PI,{sin:se,cos:de,abs:mt}=Math;let zf=419;const Rn=()=>(zf=zf*16807%2147483647)/2147483647,Be=new Bd,Zt=new An(65,1,.06,610),kn=new k1({antialias:!0,powerPreference:"high-performance"});kn.domElement.id="view";vt("#world").append(kn.domElement);let Fr=!1,Ts=1.6,Go=0,Vo=0;function T_(n){if(document.hidden||n>.06||(Vo+=n,++Go<120))return;const t=Go/Vo;Go=Vo=0,t<38&&Ts>1&&devicePixelRatio>1&&(Ts=Math.max(1,Ts-.2),kn.setPixelRatio(Math.min(devicePixelRatio,Ts)))}function Ci(n){return Fr?[n.clientY,innerWidth-n.clientX]:[n.clientX,n.clientY]}function Ka(){Fr=innerHeight>innerWidth;const n=Fr?innerHeight:innerWidth,t=Fr?innerWidth:innerHeight;vt("#world").classList.toggle("turned",Fr),Zt.aspect=n/t,Zt.fov=Zt.aspect<1?78:63,Zt.updateProjectionMatrix(),kn.setPixelRatio(Math.min(devicePixelRatio,Ts)),kn.setSize(n,t)}onresize=Ka;Ka();const Or=vt("#fullScreen"),Cs=document.documentElement,Hf=Cs.requestFullscreen||Cs.webkitRequestFullscreen,Gf=document.exitFullscreen||document.webkitExitFullscreen,Iu=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);function Vf(){const n=Iu(),t=n?"전체화면 종료":"전체화면";Or.title=t,Or.setAttribute("aria-label",t),Or.querySelector("span").textContent=t,Or.querySelector("path").setAttribute("d",n?"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5":"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5")}if(Hf&&Gf&&(document.fullscreenEnabled??document.webkitFullscreenEnabled)){Or.hidden=!1,Vf(),Or.onclick=async()=>{un();try{Iu()?await Gf.call(document):Cs.requestFullscreen?await Cs.requestFullscreen({navigationUI:"hide"}):await Hf.call(Cs)}catch{Ye("전체화면을 전환할 수 없습니다. 기본 브라우저에서 열어 주세요.")}};for(const n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{Vf(),requestAnimationFrame(Ka)})}Be.background=new $t(11919096);Be.fog=new sc(13625072,.0039);const b_=new De(new lr(490,32,20),new hi({side:on,depthWrite:!1,vertexShader:"varying float h;void main(){h=position.y/490.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(mix(vec3(.88,.94,.99),vec3(.17,.59,.94),smoothstep(-.08,.7,h)),1.);}"}));Be.add(b_,new Jd(14808063,12038312,1.75));const ur=new ep(16773596,2.15);ur.position.set(105,145,65);Be.add(ur);kn.shadowMap.enabled=!0;kn.shadowMap.type=Kl;kn.shadowMap.autoUpdate=!1;kn.shadowMap.needsUpdate=!0;ur.castShadow=!0;Object.assign(ur.shadow.camera,{left:-138,right:138,top:138,bottom:-138,near:1,far:390});ur.shadow.mapSize.set(2048,2048);ur.shadow.normalBias=.07;ur.shadow.bias=-2e-4;const xc=new $n,A_=new qs(.5,1),Gr=new Map,Ms=new Me,Nt=16054007,_e=1059147,In=6343162,Yt=9018282,Pe=13225425,zn=2376794;let Et=0,Pi=null;const Nu=[],w_=new Jn(1,1);function Za(n,t,e){return new k(n*de(Et)+e*se(Et),t,e*de(Et)-n*se(Et))}function F(n,t,e,i,r,s,a,o=0,l=xc){Ms.position.copy(Za(n,t,e)),Ms.rotation.set(0,Et,o,"YXZ"),Ms.scale.set(i,r,s),Ms.updateMatrix();const c=Pi??l;Gr.has(c)||Gr.set(c,[]),Gr.get(c).push([Ms.matrix.clone(),new $t(a)])}function Ni(n,t,e,i,r,s,a){F((n+e)/2,(t+i)/2,r,Math.hypot(e-n,i-t),s,s,a,Math.atan2(i-t,e-n))}function Bi(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const r=new Wd(i);return r.colorSpace=rn,r.anisotropy=4,r}const Vr=[];function ln(n,t,e,i,r,s,a=!1){const o=new De(new Jn(i,r),new di({map:s,transparent:!0}));return o.rotation.set(a?-at/2:0,Et,0,"YXZ"),o.position.copy(Za(n,t,e)),Be.add(o),a||Vr.push([o,se(Et),de(Et),Math.max(30,i*6)]),o}function Xt(n,t,e,i,r,s,a="#102c50",o="white"){const c=Math.min(2048,Math.round(i/r*128));ln(n,t,e,i,r,Bi(c,128,f=>{f.fillStyle=a,f.fillRect(0,0,c,128),f.fillStyle=o,f.textAlign="center",f.textBaseline="middle",f.font="900 91px Arial, sans-serif",f.fillText(s,c/2,69,c*.92)}))}const Ne={},R_=new _u;for(const n of["concrete","lawn","leaves","skyline","boxes","cafe","shop","match"]){const t=R_.load("./"+n+".webp");t.colorSpace=rn,t.anisotropy=2,Ne[n]=t}for(const n of["concrete","lawn","shop"]){const t=Ne[n];t.wrapS=t.wrapT=Jr}Ne.leaves.wrapS=Jr;Ne.shop.center.set(.5,.5);Ne.shop.rotation=at/2;Ne.shop.repeat.set(1,4);Ne.lawn.repeat.set(13,19);Ne.concrete.repeat.set(4,1);const Fu=new $n,Ou=new qs(.5,1),rs=Bi(512,512,n=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){const i=t===0||e===0?119+Rn()*15:157+Rn()*37;n.fillStyle="rgb("+i+","+(i-2)+","+(i-6)+")",n.fillRect(t*32,e*32,32,32),n.fillStyle="#4149507a",n.fillRect(t*32,e*32,32,1),n.fillRect(t*32,e*32,1,32)}for(let t=0;t<25e3;t++)n.fillStyle="rgba(60,52,38,.12)",n.fillRect(Rn()*512,Rn()*512,1,1)});rs.wrapS=rs.wrapT=Jr;rs.repeat.set(42,42);Ne.concrete.onUpdate=()=>{Ne.concrete.onUpdate=null;const n=rs.image.getContext("2d");n.globalCompositeOperation="overlay",n.globalAlpha=.65,n.drawImage(Ne.concrete.image,0,0,512,512),rs.needsUpdate=!0};const vc=new De(new Jn(340,340),new es({map:rs}));vc.rotation.x=-at/2;vc.receiveShadow=!0;Be.add(vc);F(0,-.13,0,900,.2,900,9547653);const Bu=new $n;let ku;function zu(n,t,e,i){for(let o=0;o<18;o++)F(n,.02,t+i*((o+.5)/18-.5),e,.04,i/18,o%2?4822862:5677911);const r=ln(n,.045,t,e,i,Ne.lawn,!0);r.material.color.setRGB(.42,.89,.34),r.material.opacity=.43,r.material.depthWrite=!1;const s=(o,l,c,f)=>F(n+o,.055,t+l,c,.02,f,Nt);s(0,0,68,.13);for(let o of[-1,1]){s(o*34,0,.13,105),s(0,o*52.5,68,.13);for(let[l,c]of[[40.32,16.5],[18.32,5.5]]){s(0,o*(52.5-c),l,.13);for(let f of[-1,1])s(f*l/2,o*(52.5-c/2),.13,c)}s(0,o*41.5,.25,.25);for(let l of[-1,1])F(n+l*3.66,1.25,t+o*52.5,.13,2.5,.13,Nt);F(n,2.5,t+o*52.5,7.45,.13,.13,Nt);for(const l of[-3.66,3.66]){F(n+l,2.5,t+o*53.4,.065,.065,1.8,Nt),F(n+l,1.25,t+o*54.3,.055,2.5,.055,Nt);for(let c=1;c<9;c++)F(n+l,1.25,t+o*(52.5+c*.2),.017,2.5,.017,Nt);for(let c=1;c<13;c++)F(n+l,c*.2,t+o*53.4,.017,.017,1.8,Nt)}n===0&&o===1&&(Pi=Bu);for(let l=-18;l<=18;l++)F(n+l*.2,1.25,t+o*54.3,.02,2.5,.02,Nt);for(let l=0;l<13;l++)F(n,l*.2+.08,t+o*54.3,7.3,.02,.02,Nt);Pi=null}const a=new De(new cc(9.08,9.22,80),new di({color:Nt}));a.rotation.x=-at/2,a.position.copy(Za(n,.07,t)),Be.add(a)}zu(0,0,81,117);const C_=new Oi(.055,.17,.34,8);for(const[n,t]of[[-18,-34],[18,-34],[-9,-34],[9,-34],[0,-34],[-5,39],[5,39],[10,41],[-27,8],[-27,-8],[27,8],[27,-8]])F(n,.09,t,.42,.07,.42,16735257),F(n,.29,t,1,1,1,16741911,0,C_),F(n,.32,t,.23,.06,.23,Nt);Et=at/2;zu(123,0,74,112);Et=0;const Hl=Bi(2048,64,(n,t,e)=>{const i=[["iM뱅크","#008581"],["DAEGU FC","#103c78"],["대구광역시","#0072bf"],["WE ARE DAEGU","#14203c"],["iM금융그룹","#008b90"]];n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Arial, sans-serif";for(let r=0;r<i.length;r++){const[s,a]=i[r],o=t/i.length;n.fillStyle=a,n.fillRect(r*o,0,o+1,e),n.fillStyle="#fff",n.fillText(s,(r+.5)*o,34,o*.89)}n.fillStyle="#12253b50";for(let r=0;r<e;r+=3)n.fillRect(0,r,t,1);for(let r=0;r<t;r+=4)n.fillRect(r,0,1,e)});for(let n=0;n<4;n++){Et=n*at/2;const t=n%2?108:72,e=n%2?38.6:56.7,i=n%2?3:2;if(n===3){for(const r of[-1,1])for(const[s,a]of[[3.2,26.6],[39.4,54]]){const o=r*(s+a)/2,l=a-s;F(o,.59,e,l,1.14,.28,1778474);for(const c of[1,-1]){c<0&&(Et+=at);const f=ln(c*o,.61,c*e+.19,l,.98,Hl);f.material.transparent=!1,c<0&&(Et-=at)}}continue}F(0,.59,e,t,1.14,.28,1778474);for(let r=0;r<i;r++)for(const s of[1,-1]){const a=36*(r+.5)-t/2;s<0&&(Et+=at);const o=ln(s*a,.61,s*e+.19,35.95,.98,Hl);o.material.transparent=!1,s<0&&(Et-=at)}for(let r=-t/2;r<=t/2;r+=3)F(r,.5,e,.076,1.13,.32,2632496)}Et=0;const Gl=new $n,Vl=[];let Hu;const Wl=new $n().rotateX(-.34);function P_(n,t,e){for(const r of[17.36,18.69,19.4])F(n,r,t,12,.095,.14,6586508);for(let r=0;r<6;r++){const s=n-6+r*2;Ni(s,18.68,s+1,19.43,t,.085,Yt),Ni(s+1,19.43,s+2,18.68,t,.085,Yt),r%2===0&&F(s+.1,18.38,t,.12,2.21,.14,6586508)}if(e)for(let r=0;r<10;r++)for(let s=0;s<2;s++){const a=n-5.4+r*1.2,o=17.73+.61*s;F(a,o,t,.98,.56,.54,2306881),F(a,o,t-.31,.87,.45,.09,16774091,0,Wl)}}function Wf(n,t,e){for(const r of[-1,1]){const s=n+r*e/4;F(s,4.2,t,e/2,.19,.22,3359564),F(s,.48,t,e/2,.86,.14,6912385);for(const a of[.94,2.17,3.91])F(s,a,t,e/2,.095,.12,3359564);for(let a=.12;a<e/2;a+=.23)F(n+r*a,2.5,t,.048,3.31,.07,Yt);for(const a of[.06,e/2])F(n+r*a,2.13,t,.12,4.24,.19,3359564);Ni(s-e*.23,1,s+e*.23,3.9,t+.06,.088,Yt)}F(n,2.15,t+.11,.84,.23,.09,14790200)}function L_(n,t){const r=(s,a,o,l,c,f,h)=>F(n+s,a,t+o,l,c,f,h);r(0,.74,0,2.14,.72,5.65,Nt),r(0,1.68,.76,2.12,1.63,4.14,Nt),r(0,1.53,-1.72,2,.94,1.23,zn),r(0,2.07,-1.73,2.09,.18,1.35,Nt),r(0,1.1,-2.5,2.06,.34,.65,Nt),r(0,.67,-2.86,1.24,.36,.08,_e),r(0,1.09,0,2.17,.21,5.72,1086312),r(0,2.53,-1,1.85,.16,.41,Yt);for(const s of[-1,1]){for(const a of[-1.8,1.7])r(s*.99,.39,a,.29,.72,.73,1317408),r(s*1.15,.39,a,.03,.4,.4,Yt);r(s*.69,2.67,-1,.52,.19,.36,13842215),r(s*.82,.84,-2.86,.39,.2,.08,16775387),r(s*.95,.81,2.86,.17,.48,.08,13842215),r(s*.5,1.8,2.84,.87,.66,.08,zn),r(s*1.07,1.8,.92,.05,.88,.28,1086312),r(s*1.07,1.8,.92,.05,.28,.88,1086312)}Xt(n,1.39,t+2.9,1.7,.31,"119   구급차","#ffffff","#137451"),Et+=at,Xt(-n,1.12,2.89-t,1.64,.27,"119   AMBULANCE","#ffffff","#bf3027"),Et-=at}function D_([n,t,e,i,r],s){Et=s*at/2,nx(e,t);const a=n==="W",o=(l,c=0)=>i.some(f=>mt(l-f)<3.2+c);for(let l=-e;l<e;l+=3)o(l,2)||F(l,4.91,t+1.48,.04,.38,1.95,Yt),o(l+1.5,3)||F(l+1.5,4.71,t+1.86,2.9,.055,.12,Nt);for(let l=-e+.5;l<e;l++)!o(l)&&!zs.some(([c,f,h])=>s===c&&mt(f-l)<h/2+.4)&&(F(l,2.5,t-3,1,5,6,zn),F(l,2,t+.04,.08,4,.08,Yt),F(l,.36,t+.04,1,.72,.1,_e));for(let l=-e;l<e;l+=6){const c=l+3;if(o(c,3)||zs.some(([h,d,p])=>s===h&&mt(d-c)<p/2+3))continue;const f=ln(c,2.52,t+.014,5.98,3.54,null);f.material.color.set(11922943),f.material.opacity=.13,f.material.depthWrite=!1}F(0,4.76,t,e*2,.35,3,_e);for(let[l,c]of i.entries()){F(c,4.6,t+1.45,10,1.7,.6,1064050),Xt(c,4.6,t+1.77,9.9,1.64,"GATE  "+r[l]+"  |  "+q1(s,l),r[l]==="8"?"#94342c":"#103c72");for(let f of[-1,1])F(c+3.45*f,1.98,t+1,.58,3.96,1.4,In);if(y_({box:F,sign:Xt},s,c),a){for(const f of[-1,1])F(c+f*3.2,5,t-5.25,.16,9.8,10.5,14341573);Xt(c,ht+2.7,t-11.65,6,.6,"← W1    |    W2 · W3 · T1 →"),Xt(c-5,3,t+.24,3.25,.64,"엔젤클럽  매표소")}F(c,.019,t+15,.38,.03,27,15317330)}if(F(0,ht-.16,t-12.68,e*2,.32,1.82,Pe),!a){let l=-e;for(const c of[...i,e+3])F((l+c-3)/2,ht-.17,t-11.54,c-3-l,.32,.55,Pe),l=c+3}F(0,ht+.01,t-13.36,e*2,.02,.12,16764244);for(let l=-e;l<e;l++)mt(l+.5-sn(s,jn(s,l+.5)))<1||((l===e-1||mt(l+1.5-sn(s,jn(s,l+1.5)))<1)&&F(l+1,ht+.51,t-13.5,.05,1,.05,Yt),F(l,ht+.51,t-13.5,.05,1,.05,Yt),F(l+.5,ht+1,t-13.5,1,.06,.06,Yt));if(s===2&&(F(Ul,ht+.014,t-12.62,.16,.025,1.66,15038259),Xt(Ul,ht+2.4,t-12.5,4,.55,"N5 · 원정 구역","#9c3e32")),s===1){F(0,js(29)+.98,t-.32,120,.66,.13,_e),Xt(10,21,t+1.69,30,2.54,"대구 iM뱅크 PARK","#8296a7","#0a365d");for(const l of[-1,1])Xt(l*54,3.75,t+.18,7.6,1,"매표소  TICKETS"),Xt(l*27,3.65,t+.18,3,.65,"E/L · 승강기")}else if(a)for(const[l,c]of[[-26,"10  SKY BOX / VIP"],[0,"11  MEDIA"],[26,"12"]])Xt(l,3.7,t+.18,10,1,"GATE "+c);Et+=at;for(let l=1;l<=Ui[s];l++){const c=sn(s,l);Xt(-c,ht+2.24,13.57-t,4.3,.72,n+l+"   ↓   "+Xa(s,l),s===2&&l===5?"#932f22":"#174667")}Et-=at;for(let l=0;l<(a?13:30);l++){const c=l>=13,f=t-21.5+l*.67+(c?1.25:0),h=.92+l*.43+(c?1:0);if(l===12){for(let p=1;p<=Ui[s];p++){const x=sn(s,p);if(!a)for(let _=0;_<4;_++)F(x,ht+.18+_*.35-.1,t-11.87+_*.39,1.96,.2,.42,Pe)}continue}const d=c&&l<(s===1?20:21);if(a&&l<5)for(const p of[-1,1])F(p*31.5,h-.28,f,57,.56,.7,Pe);else{let p=-e;for(const x of[...d?i:[],e+3])F((p+x-3)/2,h-.28,f,x-3-p,.56,.7,s===1&&l>=20?4282220:Pe),p=x+3}for(let p=-e+.5;p<e;p++)if(!(d&&o(p)||a&&l<5&&mt(p)<3)&&(a&&mt(p)<ci&&F(p,h+.46,f-.32,.96,.08,.14,Nt),!(mt(p-sn(s,jn(s,p)))<1||dc(s,jn(s,p),l))))for(let x of[-.25,.25]){let _=a&&mt(p)<ci?11393777:c?_e:Rn()<.22?3445446:6604526;s===1&&c&&X1(p+x,l)&&(_=Nt),Pi="seat"+s+"-"+Math.floor((p+e)/24),F(p+x,h+.2,f,.45,.14,.43,_),Pi="back"+s+"-"+Math.floor((p+e)/24),F(p+x,h+.42,f+.18,.45,.44,.095,_),Pi=null}}if(a){Et+=at,U_(t);const l=21.5-t;$1(F,Xt,Be),F(0,1.32,l-9,5.96,2.62,.12,_e),F(0,2.61,l-4.5,6.05,.16,9,Yt),F(0,.067,l-1.1,5.88,.04,15.9,2586526);for(let f=1;f<9;f+=2)F(0,2.515,l-f,3.2,.03,.21,16775366);Xt(0,2.87,l+.18,6.02,.62,"WE ARE DAEGU","#59bcef","#062754");for(const f of[-1,1])F(f*3,1.34,l-4.5,.2,2.68,9,In),F(f*2.81,.092,l-1.1,.08,.013,15.9,Nt),Xt(-f*8,ht+.51,13.57-t,6,.78,f<0?"T1   /   TABLE":"T2   /   TABLE");const c=ln(0,13.05,12.61-t,117,6,Ne.boxes);c.geometry.attributes.uv.set([0,.47,1,.91,0,.18,1,.13]),c.material.transparent=!1,Et-=at,F(0,13.1,t-7,118,6,10,zn);for(let f of[10,13.5,16])F(0,f,t-7,119,.5,11,Nt);F(0,10.1,t-14,43,.52,3.2,15328472);for(let f=-21;f<=21;f++)F(f,10.83,t-15.52,.055,1.06,.06,Yt);F(0,11.35,t-15.52,42,.07,.08,Yt);for(const f of[-1,1]){F(40*f,15.38,t-12.72,38,1.54,.28,14801605),F(40*f,10.85,t-12.72,38,1.26,.28,14801605);for(let h=21;h<60;h+=5)F(h*f,13,t-12.72,1.48,4.8,.28,14801605)}for(let f=-59;f<60;f+=3)F(f,13,t-12,.12,6,.18,Yt)}for(let l=-e;l<e;l+=12){F(l+6,20,t-11,12,1,26,14870763);for(let c=0;c<25;c+=3)F(l,18.95,t+1-c,.25,.33,3.1,Yt);F(l+6,19.2,t-23,12,.62,.7,In),P_(l+6,t-23.48,(s===1||s===3)&&mt(l+6)<49),s===0&&mt(l)<38&&F(l+6,20.6,t-10,11,.15,10,_e)}Et+=at,Xt(0,17,-t+19,23,1.5,n+"    /    DAEGU FC","#145a92"),Et-=at}function U_(n){const i=(r,s,a,o,l,c,f)=>F(-r,ht+s,a-n,o,l,c,f);for(const[r,s]of[[-60,-47.2],[-40.8,-ci],[-ci,ci],[ci,60]]){const a=(r+s)/2,o=s-r,l=li,c=Math.max(11.78,l);if(i(a,-.38,(c+1)/2,o,.76,c-1,Pe),i(a,1.93,5,o,3.86,.22,14210249),i(a,.33,l-.1,o,.66,.2,14210249),i(a,3.25,l-.1,o,1.24,.2,14210249),i(a,2.63,l,o,.13,.16,2373962),i(a,.69,l,o,.12,.16,Yt),i(a,2.94,l,o,.07,.05,In),mt(a)>ci)for(let d=r+2;d<s-1;d+=5)i(d,1.65,l+.06,1.9,2.1,.14,14210249);const f=ln(-a,ht+1.66,l-n,o,1.86,null);f.material.color.set(10279406),f.material.opacity=.15,f.material.depthWrite=!1;const h=Math.round(o/3);for(let d=0;d<h;d++){const p=r+(d+.5)*o/h;if(i(r+d*o/h,1.66,l,.11,2,.13,2373962),d%3===0&&i(r+d*o/h,1.8,(5+l)/2,.14,3.6,l-5,14210249),i(p,3.55,l-2,1.9,.1,.48,16774347),i(p,.78,l-1.45,2.2,.1,.85,12226664),i(p-.77,.39,l-1.45,.46,.77,.79,Nt),i(p+.87,.39,l-1.45,.08,.77,.79,Yt),i(p,1,l-1.47,.08,.35,.1,2373962),i(p,1.28,l-1.47,.82,.49,.09,2373962),i(p+.22,.94,l-2.25,.62,.95,.14,zn),d%3===1)for(let x=0;x<8;x++)i(p,2.54-x*.095,l-.08,o/h-.12,.07,.04,Nt)}for(const d of[r,s])i(d,1.9,(5+l)/2,.16,3.8,l-5,14210249)}Xt(44,ht+3.01,10.73-n,6,.55,"9   EXIT   ·   출구"),Xt(0,ht+3.25,li+.13-n,9,.55,"DAEGU FC    /    OFFICE");for(const r of[-1,1]){const s=r*9;i(s,1.22,li+.09,1.55,2.44,.12,2373962),i(s,1.16,li+.16,1.35,2.32,.05,zn),i(s+.51,1,li+.22,.045,.46,.08,Nt),Xt(-s,ht+1.65,li+.2-n,1.18,.24,"관계자 외 출입금지","#95352a"),Xt(-s,ht+2.77,li+.15-n,3,.38,"← W6     본부동     W1 →")}}Bn.forEach(D_);const I_=new _u;function Gu(n){const t=I_.load("./"+n+".jpg",()=>t.dispatchEvent({type:"update"}));return t.colorSpace=rn,t.anisotropy=4,t}const N_=Gu("legends"),Wo=Gu("players");for(let n=0;n<4;n++){Et=n*at/2;const t=Bn[n][1];for(let e of Bn[n][3])for(let i=0;i<2;i++){const r=Wo.clone();r.repeat.x=.5,r.offset.x=.5*i,r.needsUpdate=!0,Wo.addEventListener("update",()=>{r.needsUpdate=!0}),ln(e+(i===0?-1:1)*4.9,1.82,t+1.85,1.19,3.55,r)}if(n!==3)for(let e=-36;e<=36;e+=24)ln(e,15.86,t+1.89,11.91,5.96,N_),e<36&&ln(e+12,15.86,t+1.89,11.91,5.96,Wo);Et+=at;for(let e=1;e<=Ui[n];e++){const i=Ys[n]+e+"  "+Xa(n,e),r=n===2&&e===5?"#95382f":n===2?"#2a5a58":"#0c548e";Xt(-sn(n,e),.62,22.1-t,6.8,.88,i+"  1F",r),n!==3&&Xt(-sn(n,e),9.7,12.27-t,7,.83,i+"  2F",r)}}for(const n of zs)Et=n[0]*at/2,E_({box:F,sign:Xt,ball:A_,panel:ln,photos:Ne,fabric:Bi},n);Et=0;for(let n of[27,32]){F(n,.72,84,1.4,.14,1.1,13124922),F(n,.36,84,.24,.72,.24,Yt);for(let t of[-1,1])F(n,.27,84+t,.55,.52,.52,1214305),F(n,.65,84+t*1.23,.55,.52,.09,1214305)}for(let n=0;n<4;n++){Et=at/4+n*at/2;const t=n%2?12.73:-12.73,e=86.97,i=110.45/Math.SQRT2;F(t,ht-.161,i,13.45,.32,1.85,Pe);for(const r of[-1,1])if(!(n===3&&r===1)){if(F(t,ht+.015,i+r*.8,12,.02,.12,16764738),n===0&&r===1){F(t,ht+1,i+.9,3,.065,.065,Yt);for(const s of[-1,1])F(t+4.4*s,ht+1,i+.9,2.8,.065,.065,Yt)}else if(n===1&&r===1)for(const s of[-1,1])F(t+s*3.38,ht+1,i+.9,4.76,.065,.065,Yt);else F(t,ht+1,i+r*.9,11.25,.065,.065,Yt);for(let s=-5;s<=5;s++)r===1&&(n===3&&mt(s)<3||n===0&&mt(s)===2||n===1&&s===0)||F(t+s,ht+.5,i+r*.9,.055,1,.055,Yt)}if(n===1){F(t,ht-.19,i+4.78,16,.36,7.85,Pe);for(const r of[-7,7])F(t+r,ht/2,i+3.8,.42,ht,.42,Pe);Pi=Gl,M_({box:F,finishRow:()=>Vl.push(Gr.get(Gl).length)},t,i,ht),Pi=null,Et+=at,Xt(-t,ht+.26,.85-i,7,.5,"E9   ·   E10    TABLE","#134592"),Et-=at}if(n===3){Et+=at;for(const r of[-1,1])Xt(-t-4.67*r,ht+2.56,10.41-fn.r,2.86,.43,r<0?"임시 매점  1":"임시 매점  2","#15365e");Et-=at}if(n>1&&Xt(t,ht+2.62,i-.86,7,.56,n===3?"← W6 · W5 · W4 · T2   |   S1 →":"←  연결 통로  →","#124578"),n===3){Z1(F,Xt);const r=fn.u,s=fn.r;for(const a of[-1,1])F(r+a*9.36,3.35,e-2,11.25,6.7,4,15328470),F(r+a*4.05,6,s-.9,.44,12,.44,Nt),Wf(r+a*5.7,s,3),F(r+a*3.97,2,s-2,.24,4,4,Pe),F(r+a*4.5,2.2,s+3,.14,4.4,.14,Yt),F(r+a*4.5,4.48,s+1,.17,.2,4.2,Yt);F(r-10,7,e-2,8,14,4.2,14933694);for(let a=1;a<14;a++)F(r-10,a,e+.12,8,.03,.035,11512208);F(r-10,1.2,e+.16,2.4,2.4,.12,11908270),F(r,4.58,s+3,9.18,.24,.28,Nt),F(r,4.08,s+.16,9.1,1,.18,Nt),Xt(r,4.08,s+.27,8.95,.84,"GATE 1   W4–6 / T2","#b7e7f1","#152f44"),F(r,.018,s+4,.19,.03,7.8,14925139),Et+=at,Xt(-r,ht+2.25,-i-.87,6,.64,"출구 1   EXIT   ↓","#123f6a"),Et-=at}else{for(const r of[-1,1])F(t+r*9.5,2.5,e-1,11,5,2,zn);if(F(t,4.65,e-1,8,.8,2,Yt),Wf(t,e+.1,8),n===2){L_(t+1.3,78.2),Xt(t,4.65,e+.06,6.6,.58,"119   구급차 전용   |   비상 통로","#166856");for(const r of[-1,1])F(t+1.3+r*1.72,.04,80,.1,.02,13,16767817)}F(t,5.7,e,30,1.35,1,Pe),F(t,11.7,e,30,1.35,1,Pe),F(t,21,e+1,31,3,1,Yt);for(let r=-15;r<15;r+=.5)F(t+r,21,e+1.53,.1,3,.14,7637143);for(let r=-10;r<=10;r+=10)for(let s of[-1,1])Ni(t+r+4*s,5,t+r-3*s,20,e+1+s*.42,.8,Nt)}if(n===3){F(t,21,e+1,31,3,1,Nt);for(const r of[-12,-5,5,12])F(t+r,13,e,.44,13,.44,Nt);for(let r=-15;r<15;r+=3)Ni(t+r,17.6,t+r+3,19.6,e,.13,Yt)}n||Xt(t,21,e+1.7,25,2.8,"대구 iM뱅크 PARK","#8296a7","#062c55");for(let r=0;r<22;r++)F(t,19.98,e+1-r,31-Math.max(0,r-1)*1.35,1,1.1,Nt);if(n===0){F(t,5.68,i-1.08,12,.78,1.25,Pe),F(t,3.27,i-1.45,9.9,3.96,.25,1516078);for(const r of[-1,1]){F(t+r*5,2.76,i-1.1,.54,5.52,1.65,Pe),F(t+r*1.48,7.54,i+3.2,.16,3,4.75,Pe);for(let s=0;s<6;s++){const a=ht+.43*(s+1),o=i+1.24+s*.67;F(t+r*3.75,a-.23,o,4.5,.46,.68,Pe);for(let l=0;l<6;l++){const c=t+r*(3.25+.5*l);F(c,a+.2,o,.45,.14,.43,s<3?In:_e),F(c,a+.42,o+.18,.45,.44,.095,s<3?In:_e)}}}F(t,9.12,i+3.2,3.15,.32,4.76,Pe),F(t,7.58,i+5.55,12,3.1,.18,zn),Et+=at,Xt(-t,5.68,1.75-i,11,.73,"대구 iM뱅크 PARK","#117fba"),Xt(-t,9.12,-i-.78,2.8,.32,"S5    |    E1","#1771a2"),Et-=at}if(n%2===0){const r=n===0?i+5.8:e-13;F(t,14,r,16,8,1,_e),Et+=at,ln(-t,14.8,1-r,15,5.78,Ne.match),Xt(-t,10.94,1-r,15,1.62,"DAEGU   0 : 0   AWAY","#0b497c");for(const s of Vr.slice(-2))s[3]=190}}Et=0;const Vu=[];function hr(n,t,e,i){Vu.push([n,t,e/2+.38,i/2+.38])}n_(F,Xt);Q1(F,Xt,hr,Be);H1(Be,hr,Bi);Xt(ue.x+.55,1.033,ue.z-.79,.49,.136,"Lions","#164abb");hr(ue.x,ue.z,3.84,2.74);function Br(n,t){hr(n,t,.65,.65),F(n,2,t,.41,4,.41,6768693);for(let e=0;e<6;e++){const i=e*2,r=4+Rn()*2;Ni(n,2.1,n+se(i)*1.7,r,t,.14,6246468),F(n+se(i)*1.4,r,t+de(i)*1.4,3.4,3.6+Rn(),3.2,[14019270,16775635,11720643][e%3],i,Ou)}}for(let n=-9;n<=9;n++)Br(102,n*10),Br(n*10,114),Br(-79,n*10),mt(n)<6&&Br(n*10,-95);for(let n of[-56,-47,-33,-17,-7,6,17,37,52])Br(74,n),F(74,.06,n,2.75,.12,5.3,8954725),F(74,.04,n,3,.08,5.6,Pe);for(let n=-80;n<=-56;n+=3)F(n,.34,85,.61,.67,.61,Nt),F(n,.52,85,.64,.09,.64,Yt),hr(n,85,.61,.61);for(let n=-80;n<85;n+=14)F(-79,.09,n,3.5,.17,4.4,7903061);for(let n=-30;n<=-18;n+=3)F(90,.045,n+1.5,5.36,.014,2.82,4617883),F(87.7,.13,n+1.5,.14,.18,1.65,_e);for(const n of[-30,-18])F(86,1.15,n,.07,2.3,.07,Yt),F(86,2.08,n,.1,.76,.65,1530788),Et=-at/2,Xt(n,2.08,-85.93,.62,.63,"P ♿","#175ba4"),Et=0;for(let n=-9;n<=9;n++)mt(n)>1&&F(n*4,.2,-96.8,3.98,.4,.9,5994555),mt(n)>2&&Br(n*4,-91);for(const n of[-68,-63,-58,-53])F(132,2,n,1,4,1,Nt),F(132,1.28,n,1.3,2.56,1.3,2585976);F(132,5,-60,17,.75,26,Nt);F(123.41,5,-60,.2,.78,26,33910);Et=-at/2;Xt(-60,5,-123.28,7,.71,"GS칼텍스","#007b70");Et=0;for(let n=-4;n<=4;n++)F(124,1.2,24+n*6,.34,2.4,.36,Pe),F(124,1.86,27+n*6,.1,.13,6,Yt);Et=-at/2;Xt(24,2.45,-123.76,8,1.2,"칠성고등학교","#244557");Et=0;F(-142,.02,0,110,.04,157,4424780);F(-94,.32,0,14,.6,115,8947845);for(let n=0;n<9;n++)F(-88-n*.82,3.33-.36*n,0,.86,.42,113,Pe),F(-88-n*.82,3.61-.36*n,0,.7,.24,112,4417408);for(let n=-56;n<=56;n+=4)F(-87,4.6,n,.11,9.2,.11,4613213);for(let n=1;n<9;n+=.42)F(-87,n,0,.045,.04,112,4810844);F(-87,1.68,0,.52,3.36,112,9214364);Et=at/2;Xt(0,2.05,-86.69,14,1.35,"대구복합스포츠타운  야구장","#25534f");Et=0;for(let n of[-49,49]){F(-97,14,n,.7,28,.7,Yt),F(-97,28,n,1,4.2,8,Yt);for(let t=-3;t<=3;t++)for(let e=-1;e<=1;e++)F(-96.42,28+e*1.24,n+t,.28,.89,.89,Nt)}F(-126,.06,20,42,.06,42,11957067);F(-62,2.5,-122,10,5,50,Pe);F(-62,3,-96.88,9,2.9,.18,zn);Xt(-62,3.46,-96.72,9,.88,"마시그래이","#ffd055","#141414");hr(-62,-122,10,50);for(let n=-56;n<59;n+=3)F(n,3,-99,.12,6,.12,3360326);for(let n=-56;n<59;n+=.48)F(n,2.65,-99,.026,5.3,.026,2573878);for(let n=.2;n<=5.9;n+=.38)F(1,n,-99,114,.028,.027,3229752);F(1,.38,-98.9,114,.76,.5,5534001);Xt(0,2.47,-98.75,14,1.3,"대구FC  유소년축구센터","#143656","#9fddff");for(const n of[0,1]){Et=n*at/2;const t=n?103.5:116.5,e=n?67:-40;for(let i=-100;i<100;i+=2)mt(i-e)>5&&F(i,.08,t,1.98,.15,.35,Pe);for(let i=0;i<14;i++)F(e,.073,t+.6+i*1.04,5,.025,.51,Nt);for(let i=-6;i<=6;i++)F(e+6,.05,t-9+i,.39,.04,.8,Nt);F(e+5,2.62,t-1,.12,5.24,.12,Yt),Et+=at,Xt(-e-5,4.78,1.16-t,4,.95,n?"침산로":"고성로","#1468a0")}Et=0;for(let n=0;n<2;n++){Et=n*at/2;const t=n?111:124;F(0,.02,t,340,.04,15,5594728);for(let e=-154;e<154;e+=7)F(e,.05,t,3,.02,.18,Nt);for(let e=-140;e<140;e+=16){if(n&&e>30&&e<84)continue;const i=n?6+Rn()*15:21+Rn()*53;if(!n){Et+=at;const r=ln(-e,i/2,9.12-t-24,15,i,Ne.skyline),s=(e+140)/16%3,a=[.048,.28,.42][s],o=[.108,.346,.477][s],l=[.695,.74,.72][s];r.geometry.attributes.uv.set([a,l,o,l,a,.08,o,.08]),r.material.transparent=!1,Et-=at}if(F(e,i/2,t+24,15,i,18,[14078664,10857651,15130323][Math.floor(Rn()*3)]),n)for(let r=3;r<i;r+=3.3)for(let s=-5;s<=5;s+=3)F(e+s,r,t+14.9,2,1.7,.3,zn)}}Et=0;for(let n=0;n<4;n++){Et=n%3*at/2;const t=[108,90,89,96][n],e=n===1?75:42;F(0,.018,t,e*2,.03,5.9,8751502);for(let i=-e;i<e;i+=3){if(F(i,.05,t,.1,.02,5.4,Nt),Rn()<.42||mt(i)<6||n===2&&mt(mt(i)-21)<5||n===1&&mt(i-10)<5||n===3&&mt(i-36)<6)continue;const r=[Nt,Yt,_e,12928572,2633526][Math.floor(Rn()*5)];F(i+1.5,.61,t,1.93,.83,4.5,r),F(i+1.5,1.21,t,1.78,.54,2.65,zn),F(i+1.5,1.52,t,1.8,.12,2.7,r);for(let a of[-1,1])for(let o of[-1,1])F(i+1.5+a*.91,.34,t+o*1.4,.24,.65,.68,1513759),F(i+1.5+a*.69,.8,t+o*2.26,.44,.22,.06,o===1?Nt:15544625);const s=Za(i+1.5,0,t);hr(s.x,s.z,n===1?4.5:2,n===1?2:4.5)}}Et=0;for(let n of[-61,-38,10,27,57])F(81,3.6,n,.16,7.2,.16,Yt),F(81,7.2,n,1.2,.15,.55,_e),Et=at/2,Xt(-n,4,80.8,1.6,3.3,"DFC","#118ed3"),Et=0;Et=at;const F_=[!1,!0].map(n=>Bi(1536,200,(t,e,i)=>J1(t,e,i,n)));for(const n of[-13,0,13]){const t=F_[+(n!==0)];F(n,1.42,-58.65,12.1,1.63,.11,_e),ln(n,1.42,-58.57,12,1.56,t),Et=0,ln(-n,1.42,58.72,12,1.56,t),Et=at}Et=0;const O_=new Oi(.43,.38,.72,18),Xf=new Oi(.44,.44,.06,18);for(const n of[-4,0,4])F(n,1.63,59.22,1,1,1,1797031,0,O_),F(n,2.02,59.22,1,1,1,Nt,0,Xf),F(n,1.26,59.22,1,1,1,Yt,0,Xf);const Wu=[];for(const n of[-8,8]){F(n,4.5,61,.09,6,.09,Yt);const t=new De(new Jn(3.3,2,15,4),new di({side:wn,map:Bi(256,128,e=>{e.fillStyle="#51bde8",e.fillRect(0,0,256,128),e.fillStyle="#0a2f57",e.fillRect(0,26,256,76),e.fillStyle="white",e.font="bold 44px Arial",e.textAlign="center",e.fillText("DAEGU",128,80)})}));t.position.set(n+1.65,6.4,61),Wu.push(t),Be.add(t)}function B_(n){for(let t of Wu){const e=t.geometry.attributes.position;for(let i=0;i<e.count;i++)e.setZ(i,(e.getX(i)+1.65)*.18*se(e.getX(i)*2.6-n*.005));e.needsUpdate=!0}for(let t=0;t<3;t++)Ji((t-1)*4,59.92,0,se(n*.009+t*.24),30+t,.92,!0);for(let t=0;t<55;t++){const e=2+2*Math.floor(t/11),i=(t%11-5)*1.46;mt(i)<2.1||e===2||e===10||Ji(i,59.5+bu(e),0,.8*se(n*.007+t),40+t,js(e)+.11*mt(se(n*.006+t)),!1,!0)}}for(const n of[Hl,Ne.skyline]){const t=[];for(let i=Vr.length-1;i>=0;i--){const[r]=Vr[i];r.material.map===n&&(r.updateMatrix(),t.push(r.geometry.applyMatrix4(r.matrix)),Be.remove(r),Vr.splice(i,1),r.material.dispose())}const e=new De(hc(t),new di({map:n,polygonOffset:!0,polygonOffsetUnits:-3,polygonOffsetFactor:-1}));Be.add(e)}for(let[n,t]of Gr){const e=typeof n=="string"?xc:n,i=e===Wl?new di:new es(e===Ou?{map:Ne.leaves}:e===Fu?{map:Ne.concrete,emissive:5462377}:{}),r=new Bs(e,i,t.length);if(n===Gl&&(Hu=r),n===Bu&&(ku=r),t.forEach(([s,a],o)=>{r.setMatrixAt(o,s),r.setColorAt(o,a)}),typeof n=="string"){r.computeBoundingSphere();const a=n.startsWith("back")?new Bs(w_,new es({side:wn}),t.length):null;a&&(a.instanceMatrix=r.instanceMatrix,a.instanceColor=r.instanceColor,a.boundingSphere=r.boundingSphere,Be.add(a)),Nu.push({inst:r,far:a,center:r.boundingSphere.center})}r.receiveShadow=!0,r.castShadow=e!==Wl&&typeof n!="string",Be.add(r)}Gr.clear();const Kn=new Bs(xc,new es,3500);Kn.frustumCulled=!1;Be.add(Kn);let Ti=0;const Sa=new Me,Ss=new Me,Xu=new $t;function Mc(n,t){Kn.setMatrixAt(Ti,n),Kn.setColorAt(Ti++,Xu.set(t))}const k_=i_(Mc),z_=__(Be,Mc),H_=d_(Mc);function Ji(n,t,e,i,r,s=0,a=!1,o=!1,l=null,c=0){const f=!r&&he,h=!l&&!r&&Fi>performance.now(),d=!r&&(j==null?void 0:j.sat),p=r||f?_e:[_e,Nt,1447969,4353438][Bt.pants],x=f?5555711:a||o?r%4?In:Nt:r?[In,_e,Nt,2137055,16760131][r%5]:{home:In,away:13052224,plain:15524299}[Bt.kit],_=[2302775,4729376,1513506][r%3],m=15906190;Sa.position.set(n,s+.055,t),Sa.rotation.set(0,e,c,"YXZ"),Sa.updateMatrix();function u(g,E,v,w,A,b,C,M=0){Ss.position.set(g,E-(d&&(E>.65||Bt.scarf&&mt(v)===.295)?.29:0),v),Ss.rotation.x=M,Ss.scale.set(w,A,b),Ss.updateMatrix(),Kn.setMatrixAt(Ti,Ss.matrix.premultiply(Sa.matrix)),Kn.setColorAt(Ti++,Xu.set(C))}u(0,.012,0,.87,.02,.56,5857383);for(let g of[-1,1]){const E=f&&g===1&&Wr.swing?Wr.swing*1.55:i*g;if(d?(u(.16*g,.42,-.22,.27,.23,.52,p),u(.16*g,.16,-.4,.26,.39,.26,p)):u(.16*g,.36,E*.17,.27,.57,.29,p,E*.56),u(.16*g+(f&&g===1?.21*Wr.swing:0),.107,d?-.49:E*.33-.05,.29,.19,.44,Nt),l){const v=1+.32*l.lift;u(.37*g,1.095+.1*l.lift,-.15,.2,.25,.37,x),u(.28*g,v,-.395,.17,.17,.45,m,.62*l.lift),u(.185*g,.99+.44*l.lift,-.54,.16,.17,.18,m)}else if(a){const v=(1+E)*.5;u(.4*g,1.04+v*.18,-.22,.2,.21,.59,x,v*.5),u(.39*g,1.11+v*.28,-.58,.058,.06,.54,15183989,-.34+v*1.32),u(.39*g,1.05+v*.53,-.78,.16,.16,.16,Nt)}else if(h){const v=.5+.5*se(performance.now()*.008);u(.36*g,1.12+v*.21,-.29,.19,.18,.64,m,v*.57),u(.39*g,1.12,-.09,.23,.25,.26,x)}else o?(u(.44*g,1.41+.12*E,-.21,.18,.76,.21,m,-.6),u(.44*g,1.26,-.12,.21,.36,.24,x,-.6)):(u(.427*g,.94,-E*.16,.215,.53,.29,m,-E*.7),u(.427*g,1.12,-E*.05,.23,.31,.32,x,-E*.7));u(.132*g,1.54,-.326,.055,.088,.018,_e)}if(u(0,.95,0,.62,.69,.38,x),u(0,1.28,0,.69,.12,.47,Nt),u(0,1.58,0,.65,.57,.64,m),u(0,1.84,0,.71,.19,.7,_),u(0,1.64,.29,.7,.34,.18,_),u(-.18,1.72,-.33,.29,.15,.09,_),(r?r%2===0:Bt.hat!==3)&&(u(0,1.93,0,.76,.17,.76,r?_e:[_e,In,Nt][Bt.hat]),(r||Bt.hat!==2)&&u(0,1.88,-.45,.74,.07,.36,In)),!r){if(l){const g=1.025+.4*l.lift+.04*l.tip,E=.87*l.tip,v=(w,A,b,C)=>{u(0,g+w*de(E),-.54+.049*l.lift+w*se(E),A,b,A,C,E)};u(0,1.405,-.324,.106,.036,.016,8730177),v(0,.265,.14,14852157),v(.06,.32,.05,16765290),v(.089,.277,.012,16774879)}else if(h){const g=.5+.5*se(performance.now()*.008);u(0,1.04+g*.39,-.53,.39,.19,.35,Nt),u(0,1.15+g*.39,-.53,.35,.06,.31,14853185),u(0,1.14+g*.27,-.37,.13,.045,.04,9587256)}else!f&&Bt.souvenir&&(u(-.52,.68,-.08,.34,.34,.34,Nt),u(-.52,.68,.09,.15,.15,.04,_e));if(!f&&Bt.scarf){u(0,1.277,0,.88,.21,.64,_e),u(0,1.31,0,.896,.063,.652,Nt);for(const g of[-1,1]){const E=g*.217,v=g*.295;for(let w=0;w<8;w++)u(E,1.19-w*.089,v,.2,.09,.102,[_e,Nt,40667,_e][w%4]);for(let w=-2;w<=2;w++)u(E+w*.039,.49,v,.023,.115,.07,Nt)}}if(f||Bt.kit!=="plain"){for(let g of[-1,1])f||u(.09*g,.96,.207,.067,.31,.03,_e),l?u(.37*g,1.095+.1*l.lift,-.292,.214,.262,.055,_e):u(.41*g,1.02,0,.25,.055,.35,_e);u(-.17,1.14,-.201,.1,.12,.04,_e)}}}const[G_,V_]=Au(-8),qu=[["슈팅 훈련",0,2,-14.25,5,-.725,-.178],["패스 훈련",1,5,0,4,at/2,-.19],["달리기 훈련",2,3,1.25,5,at,-.15]],dr=[["5번 게이트",84,0,at/2],["1번 게이트 · W/S",G_,V_,fn.angle],["9번 게이트 · W1–3",-71,-44,-at/2],["팀스토어",62.5,-10.5,at/2,0,1],["세징야 기념광장",57,97,0,0,1],["빅토·리카 대형풍선",65,95,0,0,1],["W 중앙 통로",-50.45,0,-at/2,ht,1],...qu,["남측 식당가",29,92,0],["동측 상가",76,12,at/2],["만복국수집",38,90,.35],["파전 테이블",ue.x,ue.z+4.2,0],["홈 응원석",0,55,at],["E·N 테이블석",...qa(0),3*at/4,ht],["W·N 구급차",-56,-76,5*at/4],["S·E 전광판 아래",...Ya(0),at/4,ht],["서측 관중석",-47,0,-at/2,5.65],["북측 8번 게이트",-28,-86,at],["유소년축구센터",0,-86,0],["야구장 앞",-70,1,at/2],["남측 주차장",0,102,at/2],["경기장 전경",84,0,.64,0,2]];let We=0,xn=0,Ur=4.6,gt,xt,an,oe,Ge,pe,Hs=0,Gs=0,qf=0;const nr=new Set,gn=vt("#dest"),Vs=vt("#pad"),$a=vt("#cam");function Fn(n,t=1){Zt.zoom=t,Zt.updateProjectionMatrix(),pe=n,$a.textContent=["1인칭 보기","3인칭 보기","3인칭 보기"][n]}function Ja(){he&&(he=Wr=null,vt("#world").classList.remove("training"))}function Sn([n,t,e,i,r=0,s=0]){const a=qu.find(o=>o[0]===n);if(a){const[,o,l,c,f,h,d]=a;gn.close(),Vn(o,l)&&(Ps(o,l,f),j.u=c,On(),oe=We=xn=h,Ge=d,Fn(1,o===2?1.28:1.52),Ye(n+" · 화면을 드래그해 훈련을 둘러보세요"));return}if(n==="E·N 테이블석"){gn.close(),Vn(1,9)&&io();return}if(n==="S·E 전광판 아래"){gn.close(),Vn(0,5)&&Ec(1);return}if(n==="W 중앙 통로"&&!Vn(3,3)){gn.close();return}if(n==="서측 관중석"){gn.close(),Vn(3,5)&&Ps(3,5,10);return}if(n==="홈 응원석"){gn.close(),Vn(0,3)&&(Ps(0,3,3),j.u=6.4,On(),oe=1.16,Ge=-.32,Fn(1),Ye("S3 · "+Ru));return}Ja(),j=null,ye=Li=Fi=0,un(),gt=t,xt=e,an=r,We=xn=oe=i,Ur=4.6,Ge=an?-.13:.085,Fn(s),gn.close(),n==="빅토·리카 대형풍선"&&(Ge=.18),n==="팀스토어"&&(Ge=-.23),(n==="파전 테이블"||n==="만복국수집")&&(Ge=-.18,Fn(1))}for(let n of dr){const t=document.createElement("button");t.textContent=n[0],t.onclick=()=>Sn(n),vt("#dest section").append(t)}function un(){nr.clear(),rr=sr=null,Vs.style.opacity=0,Hs=Gs=0,vt("i").style.transform=""}t_(gn,Ci,()=>Fr);vt("#places").onclick=vt("#map").onclick=()=>{un(),gn.showModal(),gn.querySelector(".destList").scrollTop=0};vt("#close").onclick=()=>gn.close();$a.onclick=()=>{if(pe===2){Sn(dr[0]);return}Fn(pe===0?1:0)};const Fa=vt("#layout");try{localStorage.getItem("dgfc-keys")==="asdf"&&(Fa.value="asdf")}catch{}Fa.onchange=()=>{un();try{localStorage.setItem("dgfc-keys",Fa.value)}catch{}};let he=null,Wr=null;onkeydown=n=>{if(Ve.busy){if(n.target.tagName==="SELECT"&&n.code!=="Escape"||n.target.tagName==="BUTTON"&&["Space","Enter"].includes(n.code)&&!n.target.closest("[hidden]")||n.ctrlKey||n.metaKey||n.altKey)return;n.code!=="Tab"&&n.preventDefault(),n.repeat||Ve.key(n.code);return}ro.open||gn.open||Qa.open||eo.open||n.repeat||n.ctrlKey||n.metaKey||n.altKey||(n.code.startsWith("Arrow")&&n.preventDefault(),nr.add(n.code),n.code==="KeyE"&&he?Ku():n.code==="KeyE"&&!Qe.hidden&&Qe.click(),n.code==="KeyQ"&&!Xe.hidden&&Xe.click(),n.code==="KeyR"&&vt("#home").click(),n.code==="Space"&&(n.preventDefault(),Zu()),n.code==="KeyC"&&$a.click(),n.code==="KeyM"&&vt("#places").click())};onkeyup=n=>nr.delete(n.code);onblur=un;onresize=()=>{un(),Ka()};let rr,sr,Xl,ql;function W_(n){const[t,e]=Ci(n),i=t-parseFloat(Vs.style.left)-59,r=e-parseFloat(Vs.style.top)-59,s=Math.max(36,Math.hypot(i,r));Hs=i/s,Gs=-r/s,vt("i").style.transform="translate("+Hs*34+"px,"+-Gs*34+"px)"}const Xr=vt("#move"),Qa=vt("#editor"),Yu=vt("input"),bs=vt("#tag"),Bt={name:"대구팬",kit:"home",pants:0,hat:0,scarf:0};try{const n=JSON.parse(localStorage.getItem("dgfc-player"));if(Number.isInteger(n==null?void 0:n.number)&&n.number>=1&&n.number<=99&&(Bt.number=n.number),n&&(Bt.souvenir=!!n.souvenir),n&&typeof n.name=="string"&&["home","plain","away"].includes(n.kit)){Bt.name=n.name.slice(0,12),Bt.kit=n.kit;for(let t of["pants","hat","scarf"])vt("#"+t).options[n[t]]&&(Bt[t]=Number(n[t]))}}catch{}const Ve=h_(un,Sc,Bt),Wn=new De(new Jn(.585,.58),new di({transparent:!0,depthWrite:!1}));Wn.visible=!1;Be.add(Wn);function Sc(n,t=!1){var e;Sn(t?["",-48,0,-at/2]:["",19,9,-.4]),Ge=.04,Bt.number=n,to(),he=new l_,vt("#world").classList.add("training"),(e=Wn.material.map)==null||e.dispose(),Wn.material.map=Bi(512,512,i=>{i.fillStyle="#072340",i.textAlign="center",i.font="900 106px sans-serif",i.fillText(Bt.name,256,107,490),i.font="900 390px sans-serif",i.fillText(String(n),256,454,475)}),Wn.material.needsUpdate=!0,Ye("등번호 "+n+" · 패스 버튼이나 E로 동료에게 공을 보내세요")}vt("#practice").onclick=()=>Sc(Bt.number);function to(){bs.textContent=vt("#nickname").textContent=Bt.name;try{localStorage.setItem("dgfc-player",JSON.stringify(Bt))}catch{}}to();vt("#name").onclick=()=>{un(),Yu.value=Bt.name,vt("#kit").value=Bt.kit;for(let n of["pants","hat","scarf"])vt("#"+n).selectedIndex=Bt[n];Qa.showModal()};vt("form").onsubmit=n=>{n.preventDefault();const t=Bt.kit!==vt("#kit").value;Bt.name=Yu.value.trim()||"대구팬",Bt.kit=vt("#kit").value;for(let e of["pants","hat","scarf"])Bt[e]=vt("#"+e).selectedIndex;to(),Qa.close(),t&&(j&&!Ii(j.i,j.n,Bt.kit)||!j&&mt(gt)<64&&mt(xt)<82)&&(Sn(dr[0]),Ye("유니폼을 변경해 입구로 돌아왔어요."))};vt("#cancel").onclick=()=>Qa.close();vt("#home").onclick=()=>{un(),Sn(dr[0])};Xr.onpointerdown=n=>{rr==null&&(rr=n.pointerId,Xr.setPointerCapture(rr),Object.assign(Vs.style,{left:Ci(n)[0]-59+"px",top:Ci(n)[1]-59+"px",opacity:1}),vt("#hint").style.opacity=0)};Xr.onpointermove=n=>{rr===n.pointerId&&W_(n)};Xr.onpointerup=Xr.onpointercancel=Xr.onlostpointercapture=n=>{rr===n.pointerId&&(rr=null,Vs.style.opacity=0,Hs=Gs=0,vt("i").style.transform="")};const qr=kn.domElement;qr.onpointerdown=n=>{sr==null&&(sr=n.pointerId,qr.setPointerCapture(sr),[Xl,ql]=Ci(n))};qr.onpointermove=n=>{n.pointerId===sr&&(oe-=(Ci(n)[0]-Xl)*.006,Ge=Ei.clamp(Ge-(Ci(n)[1]-ql)*.004,-.85,.91),[Xl,ql]=Ci(n))};qr.onpointerup=qr.onpointercancel=qr.onlostpointercapture=n=>{n.pointerId===sr&&(sr=null)};setTimeout(()=>vt("#hint").style.opacity=0,6500);const eo=vt("#choose"),no=vt("#stand"),Yr=vt("#block"),Yl=vt("#level"),Qe=vt("#sit"),Xe=vt("#exitSeat");let j=null,Yf;function Ye(n){vt("#toast").textContent=n,vt("#toast").hidden=!1,clearTimeout(Yf),Yf=setTimeout(()=>vt("#toast").hidden=!0,2600)}function Vn(n,t){return Ii(n,t,Bt.kit)?!0:(Ye(Bt.kit==="away"?"원정 유니폼은 N5만 입장 가능해요. 꾸미기에서 상의를 바꿔 주세요.":"N5 원정석은 홈 유니폼 입장 제한 구역입니다. 꾸미기에서 상의를 바꿔 주세요."),!1)}function ju(){const n=+no.value;Yr.replaceChildren();for(let t=1;t<=Ui[n];t++)Yr.add(new Option(Ys[n]+t+" · "+Xa(n,t),t));n===1&&Yr.add(new Option("E9·E10 · 코너 테이블석","table")),Yl.options[1].disabled=n===3,n===3&&(Yl.value="1")}no.onchange=ju;function X_(n=1,t=5){un(),gn.close(),no.value=n,ju(),Yr.value=t,eo.showModal()}vt("#seats").onclick=()=>X_();vt("#back").onclick=()=>eo.close();vt("#enter").onclick=()=>{const n=+no.value,t=+Yr.value;if(eo.close(),Yr.value==="table"){Vn(1,9)&&io();return}Vn(n,t)&&Ps(n,t,Yl.value==="1"?10:21)};function Ps(n,t,e){Ja(),ye=Li=Fi=0,un(),j={i:n,n:t,row:e,u:sn(n,t),sat:!1},We=xn=oe=n*at/2,Ge=-.17,Fn(0),vt("#hint").style.opacity=0,Ye("좌우로 열 사이 이동 · 계단에서 위아래 이동"),On()}function Oa(n,t,e){return e>=13&&e<(n===1?20:21)&&Bn[n][3].some(i=>mt(i-t)<3.2)}function io(n=!1){Ja(),n||(un(),We=xn=oe=3*at/4,Ge=-.14,Fn(0)),ye=Li=Fi=0,j={i:1,n:9,table:!0,row:0,u:0,sat:!1},On()}function yc(){const{row:n,u:t,sat:e}=j,i=Math.max(0,Math.round(n)),r=mt(t)<1,s=r?null:zl(i,t);[gt,xt]=qa(t,kl(n)+(e?.13:0)),an=ht+Du(n);const a=s?(t<0?"E9":"E10")+" · "+s.size+"인 "+s.number+"번 테이블 · "+s.chair+"번":"E·N 테이블석 · 계단";vt("#where").textContent=a+" · "+(i+1)+"열",Qe.textContent=e?"일어서기":r?"옆 좌석으로":"앉기",Xe.textContent="통로 나가기",Qe.hidden=Xe.hidden=!1}function Ec(n,t=!1){Ja(),t||un(),ye=Li=Fi=0,j={i:0,n:5,board:n,row:0,u:2.25,sat:!1},t||(We=xn=oe=at/4,Ge=-.15,Fn(0)),On()}function Ba(){return j.u<2.8}function Ir(){return j.table?3*at/4:j.board?at/4:j.i*at/2}function On(){if(j.table)return yc();if(j.board){const d=Math.round(j.row);[gt,xt]=Ya(j.board*j.u,1.24+.67*d-(j.sat?.04:.29)),an=ht+.43*(d+1),vt("#where").textContent="S·E 전광판 아래 · "+(d+1)+"열 "+(Ba()?"계단":Math.max(1,Math.floor((j.u-3)*2)+1)+"번"),Qe.textContent=j.sat?"일어서기":Ba()?"옆 좌석으로":"앉기",Xe.textContent="통로 나가기",Qe.hidden=Xe.hidden=!1;return}const{i:n,n:t,u:e,row:i,sat:r}=j,s=Math.round(i),a=n*at/2,o=Bn[n][1]-21.5+bu(s)-(r?.04:.29);gt=e*de(a)+o*se(a),xt=o*de(a)-e*se(a),an=js(s);const l=G1(s),c=mt(e-sn(n,t))<1,f=dc(n,t,s)||s===12||Oa(n,e,s),h=c?ns(n,e)?"계단":"계단 가장자리":f?"스탠딩":Math.max(1,Math.floor((e-V1(n,t)[0])*2)+1)+"번";vt("#where").textContent=(n===3&&mt(e)<ci?e<0?"T1":"T2":Ys[n]+t)+" "+Xa(n,t)+" · "+l+"층 "+(s+1-(l===2?13:0))+"열 "+h,Qe.textContent=r?"일어서기":c?"옆 좌석으로":f?"스탠딩 구역":"앉기",Xe.textContent="통로 나가기",Qe.hidden=Xe.hidden=!1}function jf(n){const{i:t,u:e}=j;ye>0&&(ye=Math.max(0,ye+an-ht)),[gt,xt]=mc(t,e,n),j=null,an=ht}function q_(n,t,e,i){if(j.sat)return;const{i:r,n:s,row:a,u:o}=j,l=sn(r,s),c=e*(i?5.4:3.15)/Math.max(1,Math.hypot(n,t));if(j.table){if(mt(t)>mt(n)){if(mt(o)>.68)return;if(j.u=0,j.row=Math.min(ja.length-1,a-t*c*.78),j.row<-.75){[gt,xt]=qa(0),j=null,an=ht;return}}else{j.row=Math.max(0,Math.round(a));const f=Uu(j.row);j.u=Ei.clamp(o+n*c,-f,f)}yc();return}if(j.board){if(mt(t)>mt(n)){if(!Ba())return;if(j.u=2.25,j.row=Math.min(5,a-t*c*1.25),j.row<0){[gt,xt]=Ya(j.board*2.25),j=null,an=ht;return}}else j.u=Ei.clamp(o+n*j.board*c,2.25,5.75);On();return}if(mt(t)>mt(n)){const f=ns(r,o),h=a-t*c*1.25;if(a<=11&&h>11&&wu(r,o,ye,Bt.kit)){f&&(j.u=l),jf(13.08);return}if(a>=13&&h<13&&ns(r,o)){j.u=l,jf(11.98);return}if(!f&&mt(o-l)<1){Ye("계단 가운데로 이동하세요");return}f&&(j.u=l,j.row=Ei.clamp(h,a<12?0:13,a<12?11:29))}else{const f=Ei.clamp(o+n*c,-ks[r]/2+.35,ks[r]/2-.35),h=jn(r,f);if(r===3&&a<5&&mt(f)<3.15)return;Ii(r,h,Bt.kit)&&!Oa(r,f,Math.round(a))&&(j.u=f,j.n=h)}On()}function Ku(){ye===0&&he.leg===-1&&(he.pass(performance.now()/1e3,gt,xt),We=xn=he.direction)}Qe.onclick=()=>{if(!j){Q_();return}if(ye>0)return;if(j.table){j.row=Math.max(0,Math.round(j.row)),mt(j.u)<1?j.u=zl(j.row,j.u<0?-1:1).center:(j.u=zl(j.row,j.u).center,j.sat=!j.sat,We=xn=oe=Ir()),yc();return}if(j.board){Ba()?j.u=3.25:(j.u=Math.max(3.25,Math.floor(j.u*2)/2+.25),j.sat=!j.sat,We=xn=oe=at/4),On();return}const{i:n,n:t,u:e,row:i}=j;if(mt(e-sn(n,t))<1){const r=sn(n,t);j.u=Oa(n,r+1.25,Math.round(i))?r-1.25:r+1.25,On();return}if(Math.round(i)===12||Oa(n,e,Math.round(i))){Ye("관중석 통로입니다. 계단에서 다른 열로 이동하세요.");return}if(dc(n,t,Math.round(i))){Ye("S3 1층은 서서 응원하는 구역입니다.");return}j.sat=!j.sat,j.u=Math.floor(e*2)/2+.25,We=xn=oe=n*at/2,Ge=-.16,On()};let As=!1,ye=0,Li=0,Fi=0;const ro=vt("#shop"),Pa=vt("#sprint"),ka=vt("#leap"),za=["홈 유니폼","응원 머플러","하늘색 캡","기념 축구공"];let jr=[];try{jr=JSON.parse(localStorage.getItem("dgfc-goods")||"[]").filter(n=>za.includes(n))}catch{}function Y_(n,t){if(ro.close(),t[6])Fn(0),Fi=performance.now()+4200,Ye(n+" · "+(n.includes("커피")?"마시는 중":"먹는 중"));else{const e=za.indexOf(n);jr.includes(n)||jr.push(n),e||(Bt.kit="home"),e===1&&(Bt.scarf=1),e===2&&(Bt.hat=1),e===3&&(Bt.souvenir=!Bt.souvenir);try{localStorage.setItem("dgfc-goods",JSON.stringify(jr))}catch{}to(),Ye(n+(e===3?Bt.souvenir?" 꺼냈어요":" 보관했어요":" 착용했어요"))}}function j_(n){un(),vt("#shopTitle").textContent=n[3];const t=vt("#shop section");t.replaceChildren();const e=n[6]?[n[6],...n[3]==="만복국수집"?["해물파전","보쌈"]:["시원한 음료"]]:za;for(const i of e){const r=document.createElement("button");r.textContent=i+" · "+(n[6]?"주문":jr.includes(i)?i===za[3]&&Bt.souvenir?"보관":"사용":"구매"),r.onclick=()=>Y_(i,n),t.append(r)}vt("#owned").textContent=n[6]?"시식할 메뉴를 골라 주세요.":"보유 굿즈　"+(jr.join(" · ")||"없음"),ro.showModal()}vt("#dismiss").onclick=()=>ro.close();Pa.onclick=()=>{As=!As,Pa.setAttribute("aria-pressed",As),Pa.textContent=As?"걷기로":"달리기"};function Zu(){if(he&&he.leg===-1){Ku();return}ye>0||j!=null&&j.sat||pe===2||he&&gt<-40||(Li=6.65)}ka.onclick=Zu;function K_(){for(const n of[ka,Pa,$a,Qe,Xe,vt("#home"),vt("#places"),vt("#name")]){const t=n.onclick;n.onpointerdown=e=>{e.button===0&&(e.preventDefault(),n.setPointerCapture(e.pointerId),t())},n.onclick=e=>{e.detail===0&&t()}}}function Z_(n,t,e,i){if(!K1(n,t,e,i,ye,Bt.kit))return!1;const r=t.d<11.85,s=jn(n.i,n.u),a=sn(n.i,s);return!r&&ye>0&&(ye+=ht-js(11)),j={i:n.i,n:s,u:mt(n.u-a)<1?a:n.u,row:r?13:11,sat:!1},On(),!0}function Kf(n,t,e,i){if(j)return;const r=_n(gt,xt),s=_n(n,t);if(!$u(n,t,r)){if(r.corner){if(Ua(gt,xt)&&e-i>mt(e+i)&&n-t>111.36&&Ii(1,9,Bt.kit)){io(!0);return}const a=_c(gt,xt);if(a&&e+i>mt(e-i)&&n+t>111.36&&Ii(0,5,Bt.kit)){Ec(a,!0);return}const o=j1(n,t);if(o&&Fl(r,_n(...o),Bt.kit)){[gt,xt]=o;return}}if(r.kind==="deck"&&Z_(r,s,e,i))return;if(r.kind==="deck"&&(r.corner||mt(r.u)>Bn[r.i][2]-.3)&&s.kind==="blocked"){const a=((n-gt)*Math.sign(gt)-(t-xt)*Math.sign(xt))/2,o=gt+a*Math.sign(gt),l=xt-a*Math.sign(xt),c=_n(o,l);c.kind==="deck"&&Fl(r,c,Bt.kit)&&(gt=o,xt=l)}(s.kind==="stairs"||s.kind==="deck")&&Vn(s.i,s.n);return}s.kind==="stairs"&&r.kind!=="stairs"&&r.kind!=="deck"&&Ye("검표 완료 · 계단을 올라가세요"),s.kind==="deck"&&r.kind!=="deck"&&Ye(r.gate1?"왼쪽 본부동을 따라 W6 → W5 → W4 · T2":r.i===3?"왼쪽 W1 · 오른쪽 W2 → W3 · T1":"좌우로 이동 · 계단으로 진입 · 점프로 낮은 난간 넘기"),gt=n,xt=t,an=s.y}function $u(n,t,e=_n(gt,xt)){if(!Y1(n,t))return!1;const i=_n(n,t);return Fl(e,i,Bt.kit)?i.kind!=="outside"||!Vu.some(([r,s,a,o])=>mt(r-n)<a&&mt(s-t)<o):!1}function $_(){if(j.table){Sn(["",...qa(0),3*at/4,ht]);return}if(j.board){Sn(["",...Ya(j.board*2.25),at/4,ht]);return}const{i:n,n:t}=j,[e,i]=mc(n,sn(n,t),12.55);Sn(["",e,i,n*at/2,ht])}function Ju(n){return Bt.number&&n.kind==="deck"&&n.i===3&&!n.corner&&mt(n.u)<3}function J_(){const n=(he==null?void 0:he.leg)===-1?"패스":"↑ 점프";if(ka.textContent!==n&&(ka.textContent=n),he){Qe.hidden=!0,Xe.hidden=!1,Xe.textContent="훈련 종료";return}if(j)return;const t=_n(gt,xt),e=t.kind==="shop"&&t.d>-.35;Xe.hidden=!!t.corner&&!t.gate1||!e&&t.kind!=="deck",Qe.hidden=!Ua(gt,xt)&&!_c(gt,xt)&&(!!t.corner||Xe.hidden||t.kind==="deck"&&!ns(t.i,t.u)),Ju(t)?(Qe.hidden=!1,Qe.textContent="선수 터널 입장",Xe.textContent="출구 찾기"):e?(Qe.textContent=t.shop[6]?"메뉴 주문":"굿즈 구매",Xe.textContent="매장 나가기"):t.kind==="deck"&&(Qe.textContent=Ua(gt,xt)?"테이블석 입장":t.corner?"전광판 아래 입장":Ys[t.i]+t.n+" 입장",Xe.textContent=t.gate1||t.i===3&&t.n>=4?"1번 출구 찾기":"출구 찾기")}function Q_(){const n=_n(gt,xt);if(Ju(n)){Sc(Bt.number,!0);return}if(n.kind==="shop"&&j_(n.shop),n.kind==="deck"&&Vn(n.i,n.n)){const t=_c(gt,xt);if(Ua(gt,xt)){io();return}if(t){Ec(t);return}!n.corner&&ns(n.i,n.u)?Ps(n.i,n.n,10):Ye("가까운 구역 표지 아래 계단으로 이동하세요")}}Xe.onclick=()=>{if(he){Sn(dr[0]);return}if(j){$_();return}const n=_n(gt,xt);if(n.kind==="deck"&&(n.gate1||n.i===3&&n.n>=4)){Sn(["",...Au(12.55),fn.angle+at,ht]),Ge=-.21,Ye("1번 게이트 · 계단을 내려가세요");return}const t=n.shop?n.shop[1]:Bn[n.i][3].filter(r=>n.i!==2||r===28==(n.n===5)).sort((r,s)=>mt(r-n.u)-mt(s-n.u))[0],[e,i]=mc(n.i,t,n.shop?-3:12.55);Sn(["",e,i,n.i*at/2+at,n.shop?0:ht]),n.shop||(Ge=-.21,Ye("앞으로 걸어 계단을 내려가세요"))};K_();Sn(dr[0]);const ie=vt("#map").getContext("2d");function tx(){ie.clearRect(0,0,240,240),ie.save(),ie.translate(120,120),ie.fillStyle="#adc4d4",ie.beginPath(),ie.roundRect(-48,-62,96,124,15),ie.fill(),ie.fillStyle="#224859",ie.fillRect(-33,-47,66,94),ie.fillStyle="#499974",ie.fillRect(-26,-40,52,80),ie.fillRect(-40,-104,80,32),ie.strokeStyle="white",ie.strokeRect(-26,-40,52,80),ie.strokeRect(-26,0,52,40),ie.beginPath(),ie.arc(0,0,7,0,at*2),ie.stroke(),ie.font="bold 19px system-ui",ie.textAlign="center",ie.fillStyle="white",ie.fillText("N",0,-79),ie.fillText("S",0,86),ie.fillText("E",77,6),ie.fillText("W",-77,6),ie.translate(gt*.75,xt*.75),ie.rotate(pe===0?-We:-oe),ie.beginPath(),ie.moveTo(0,-16),ie.lineTo(10,10),ie.lineTo(0,6),ie.lineTo(-10,10),ie.closePath(),ie.lineWidth=4,ie.stroke(),ie.fillStyle="#00bbff",ie.fill(),ie.restore();let n=pe===2?"항공 시점":mt(gt)<41&&mt(xt)<59?"그라운드":xt<-96?"보조구장":mt(gt)<64&&mt(xt)<82&&mt(gt)+mt(xt)<125?"입장 통로 · 가상 동선":xt>80?"남측 광장":xt<-80?"북측 광장":gt>62?"동측 광장":"서측 광장";if(pe!==2&&!j){gt>98?n="침산로 · 동측 인도":xt>111?n="고성로 · 남측 인도":gt<-76?n="야구장 앞":xt<-90&&(n="유소년축구센터 앞");const t=_n(gt,xt);if(t.gate1)n=t.corner?"← W6　·　1번 게이트 임시 매점　·　S1 →":t.d>1?"1번 계단 · 위에서 왼쪽으로":"1번 게이트 · 검표대";else if(gt<-42&&xt<-60&&mt(gt-xt-18)<10&&t.kind==="outside")n="W·N 모서리 · 구급차 대기 구역";else if(gt<-42&&xt>60&&mt(gt+xt-18)<8&&t.kind==="outside")n="남서 광장 · GATE 1";else if(t.corner&&gt>0&&xt<0)n="E9 · E10 테이블석 ↔ N1";else if(t.corner&&gt>0&&xt>0)n="S5 ↔ E1 · 전광판 아래 계단";else if(t.corner)n="모서리 연결 통로 · 가상";else if(t.kind==="deck"&&t.i===3&&mt(t.u)<20)n="W"+t.n+" · 본부동 앞 연결 통로";else if(t.kind==="deck")n=Ys[t.i]+t.n+" · 관중석 통로";else if(t.kind==="stairs"&&t.i===3)n="9번 계단 · ← W1  |  W2 · W3 · T1 →";else if(t.kind==="stairs")n=t.d>1?"관중석 계단":"검표대";else if(t.kind==="shop")n=t.shop[3];else if(gt>63&&mt(xt)<5)n="동측 광장 · GATE 5";else for(const e of zs){const[i,r,s,a]=e;i===t.i&&mt(r-t.u)<s/2&&t.d>-10&&(n=a+(pc(e)?" · 입구":" · 체험 휴업"))}}he&&(n=Bt.name+" · "+Bt.number+"번　|　삼각 패스 "+he.count+"회"),!j&&vt("#where").textContent!==n&&(vt("#where").textContent=n)}const ex=matchMedia("(prefers-reduced-motion: reduce)");let Zf=performance.now();function Qu(n){const t=Math.min(.08,(n-Zf)/1e3);Zf=n,T_(t);const e=_n(gt,xt);vt("#practice").hidden=!Bt.number||!!he;const i=!he&&pe!==2&&(!!j||e.kind==="deck"||e.kind==="stairs"&&e.d>1),r=e.kind==="shop"&&e.shop[6]===null&&e.d>0,s=pe!==2&&!j&&r&&e.d>1&&!document.querySelector("dialog[open]")&&!ye,a=Math.hypot(gt-ue.x,xt-ue.z),o=pe!==2&&!j&&!he&&e.kind==="outside"&&!ye&&!document.querySelector("dialog[open]");Ve.update(n,t,gt,xt,i,s,o);const l=Ve.playing,c=Ve.talking,f=Ve.meal,h=Ve.busy||pe===2||j||he||document.querySelector("dialog[open]")?0:f.sway(n),d=(O,U)=>Number(nr.has("Key"+O)||nr.has("Arrow"+U)),p=Fa.value==="asdf",x=Hs+d(p?"F":"D","Right")-d("A","Left"),_=Gs+d(p?"D":"W","Up")-d("S","Down"),m=Math.hypot(x,_),u=As||nr.has("ShiftLeft")||nr.has("ShiftRight"),g=t*(u?9.4:4.45)/Math.max(1,m);Li-=t*16,ye=Math.max(0,ye+Li*t),ye===0&&(Li=0),pe===2&&m>.04&&Sn(dr[0]);const E=gt,v=xt,w=j,A=j==null?void 0:j.row;if(Zt.zoom!==1&&m>.04&&Fn(pe),he){const O=mt(xt)<2.45?-49.5:-33;gt=Ei.clamp(gt+(x*de(oe)-_*se(oe))*g,O,33);const U=gt<-33?2.449:51;xt=Ei.clamp(xt+(-x*se(oe)-_*de(oe))*g,-U,U)}else if(j&&m>.04){const O=oe-Ir();q_(x*de(O)-_*se(O),_*de(O)+x*se(O),t,u)}else if(m>.04){const O=Math.ceil(g/.115)||1,U=oe+(e.kind==="outside"?.18*h:0),D=x*de(U)-_*se(U),H=-x*se(U)-_*de(U);for(let G=0;G<O;G++)Kf(gt+D*g/O,xt,D,H),Kf(gt,xt+H*g/O,D,H)}Ti=0;const b=Ti,C=j&&w===j&&j.row!==A?Ir()+(j.row>A?at:0):v_(gt-E,xt-v),M=C!==null;M?(Fi=0,xn=C,qf+=t*(j?7:u?15:9)):j!=null&&j.sat?xn=Ir():pe===1&&(xn=oe),We=x_(We,xn,t),Wr=he==null?void 0:he.sample(n/1e3,gt,xt,We),Wn.visible=!!he&&pe===0,he&&gt<=-37.5&&(Wn.visible=!1),Wn.visible&&(Wn.rotation.y=We,Wn.position.set(gt+.195*se(We),an+ye+.975,xt+.195*de(We))),f.drinking&&Ji(ue.x,ue.z+3.35,0,0,0,0,!1,!1,f.sip(n)),!Ve.busy&&pe!==1&&!(he&&gt<=-37.5)&&Ji(gt,xt,!M&&n<Fi?oe+2.55:We,ye>.02?.85:M?se(qf):0,0,an+ye,!1,!1,null,M?.16*h:0);const S=Ti;for(let O=1;O<=23;O++){const U=n*34e-5+O*3.9,D=se(U),H=de(U)>0;c||Ve.meal.active||(O<=12?Ji(66+O%5*1.4,D*54,H?at:0,se(U*17),O):O<20?Ji(D*48,88+O%3*2,H?-at/2:at/2,se(U*17),O):Ji(O%2?50.4:-50.4,O%2?D*42:(O===20?1:-1)*D*49,H?at:0,se(U*17),O,ht))}if(B_(n),l||H_(Ve.friends,n*.001),!l&&(pe===2||a<65)&&k_(Ve.meal,n),z_(n*.001,l==null?void 0:l.sample(n),Wr),ku.visible=!l||l.shooting,Kn.count=Ti,Kn.instanceMatrix.needsUpdate=!0,Kn.instanceColor.needsUpdate=!0,Ve.busy)if(Zt.zoom!==1&&Fn(pe),l)if(l.phase==="intro"){const O=Math.min(1,Math.max(0,(n-l.introAt)/2e3)),U=O*O*(3-2*O),D=-2.96+U*3.36,H=2.22+.42*se(at*U),G=36.16+1.8*U;Zt.position.set(.16+H*se(D),.58+U*.86,G+H*de(D)),Zt.lookAt(.16-.38*(1-U),1.09+.18*U,G)}else if(!l.shooting&&l.phase==="ready")Zt.position.set(-5.1,1.5,41.15),Zt.lookAt(-6,.79,38.5);else if(l.meeting){const O=l.shooting?38:51.55,U=l.shooting?1:-1,D=Math.min(1,(n-l.finished)/3200);Zt.position.set(-.68,1.48,O+U*(3.6+3*(1-D))),Zt.lookAt(-.68,.65,O)}else l.shooting?(Zt.position.set(0,2.6,34.6),Zt.lookAt(0,1.02,43)):(Zt.position.set(0,2.62,57.55),Zt.lookAt(0,1.15,49.55));else if(f.drinking)Zt.position.set(ue.x+1.28,1.6,ue.z+1.66),Zt.lookAt(ue.x,1.21,ue.z+3.27);else if(Ve.meal.active){const O=Math.min(1,Math.max(0,(n-Ve.meal.since)/640)),U=Ve.meal.phase==="ask"?(1-O)**2:0;Zt.position.set(ue.x,2.38+.3*U,ue.z+3.57+U),Zt.lookAt(ue.x,.56,ue.z)}else{const O=Ve.friends,U=O.phase==="cry";Zt.position.set(O.x+(U?2.38:2.88),U?1.97:1.19,O.z+(U?.67:0)),Zt.lookAt(O.x,.39,O.z)}else if(he){const O=pe===0&&gt>-37.5,U=Ge-(O?.39:0),D=O?3.85:0,H=O?1.03:0;Zt.position.set(gt+D*de(U)*se(oe)+H*de(oe),Math.max(.45,1.58+ye-D*se(U)),xt+D*de(U)*de(oe)-H*se(oe)),Zt.rotation.set(U,oe,0,"YXZ")}else if(pe===2){const O=Zt.aspect<1?192:145;Zt.position.set(se(oe)*O,180,de(oe)*O),Zt.lookAt(0,0,0)}else{const O=_n(gt,xt),U=!j&&O.kind==="stairs",D=O.gate1?fn.angle:O.i*at/2,H=Ei.clamp(Ge-(j?.46:.32)+(U&&O.d>0?.27*de(oe-D):0),-1.13,.15),G=an+ye*.86+(j!=null&&j.sat?1.27:1.64);let $=0;if(pe===0)for(let lt=.2;lt<=(j?3.41:4.61);lt+=.2){const Lt=lt*de(H),_t=gt+se(oe)*Lt,kt=xt+de(oe)*Lt,wt=G-lt*se(H),W=_n(_t,kt);if(W.i===3&&!W.gate1&&mt(W.u)<60&&mt(W.u+44)>3&&W.d<li+.16&&wt>ht-.2)break;if(j){if(j.table&&wt>18.45||j.board&&((_t+kt)/Math.SQRT2>gc+4.66||mt(_t-kt+18)/Math.SQRT2<1.65)||wt<an+Math.max(0,Lt*de(oe-Ir())*.64)+.68)break}else if(U||O.kind==="deck"){if(W.kind==="stairs"&&W.y+.55>wt)break;if(W.kind==="blocked"&&W.d<11.8&&W.d>0){if(W.i===3&&!W.gate1){if(wt>=9.65||W.d<1)break}else if(W.d<1||wt<ht+1.7+(11.8-W.d)*.63)break}if(W.kind==="stairs"&&wt>ht+3.2&&W.d>5||W.d>13&&wt<ht+.5)break}else if(!$u(_t,kt,O)||W.y+.45>wt||O.kind==="shop"&&wt>3.8)break;$=lt}Ur=Math.min($,Ur+t*7);const et=Ur*de(H);if(pe===0&&Ur<1.15)for(let lt=b;lt<S;lt++)Kn.setMatrixAt(lt,new Ee().makeScale(0,0,0));Zt.position.set(gt+se(oe)*et,G-Ur*se(H),xt+de(oe)*et),Zt.rotation.set(pe===1?Ge+(U?.32*de(oe-D):0):H,oe,0,"YXZ")}h&&!ex.matches&&(Zt.rotateZ(.045*h),Zt.rotateX(.016*h)),Zt.updateMatrixWorld();const P=gt>=63&&gt<84&&mt(xt+10.5)<7;Ve.project(Zt,!l&&pe!==2&&!j&&(r||P||c),!l&&pe!==2&&!j&&!f.drinking&&a<12&&xt>=81);const N=new k(gt,an+ye+(j!=null&&j.sat?2.08:2.38),xt).project(Zt);bs.hidden=pe!==0||N.z>1||N.z<0||Math.hypot(Zt.position.x-gt,Zt.position.z-xt)<1.5,bs.hidden||(bs.style.left=(N.x+1)*50+"%",bs.style.top=(1-N.y)*50+"%");for(const[O,U,D,H]of Vr){const G=Zt.position.x-O.position.x,$=Zt.position.z-O.position.z;O.visible=pe!==2&&G*U+$*D>0&&G*G+$*$<H*H}const X=pe===2||j||mt(gt)<63&&mt(xt)<81;for(const{inst:O,far:U,center:D}of Nu)O.visible=Zt.position.distanceToSquared(D)<1764,U&&(U.visible=!!X&&!O.visible);Hu.count=j!=null&&j.table&&pe===0&&de(oe-Ir())>.1?Vl[Math.max(0,Math.round(j.row))]:Vl.at(-1),tx(),J_(),kn.render(Be,Zt),requestAnimationFrame(Qu)}requestAnimationFrame(Qu);function nx(n,t){for(let e=0;e<2;e++){const i=5.7+e*6;for(let r=-n;r<n;r+=12)F(r+6,i,t,12,1.35,1,16777215,0,Fu);F(0,i+.76,t,n*2,.16,1.1,Nt);for(let r=0;r<3;r++)F(0,i+.95+r*.27,t,n*2,.055,.07,Yt);for(let r=-n;r<n;r+=2)F(r,i+1.15,t,.07,1,.07,Yt)}for(let e=-n;e<n;e+=12){for(let i of[-1,1])Ni(e+5+i*4,5.1,e+5-i*3,20,t+.94+i*.42,.79,15001060);F(e,12.5,t-2,.55,15,.55,Yt);for(let i=0;i<4;i++)Ni(e+i*3,18.2,e+i*3+1.5,19.9,t,.15,Nt)}F(0,21,t+1,n*2,3,1,Yt);for(let e=-n;e<n;e+=.48)F(e,21,t+1.53,.09,3,.15,7637143)}
