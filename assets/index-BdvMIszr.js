var Kf=Object.defineProperty;var $f=(n,t,e)=>t in n?Kf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var qs=(n,t,e)=>$f(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();function Zf(n,t,e){const i=n.querySelector(".destList");let r=null,s=!1;i.addEventListener("pointerdown",a=>{s=!1,!(a.button!==0||!a.isPrimary||a.target.closest("select")||a.pointerType==="touch"&&!e())&&(r={id:a.pointerId,y:t(a)[1],top:i.scrollTop})}),i.addEventListener("pointermove",a=>{if((r==null?void 0:r.id)!==a.pointerId)return;const c=r.y-t(a)[1];!s&&Math.abs(c)<7||(s||i.setPointerCapture(a.pointerId),s=!0,i.scrollTop=r.top+c)});function o(a){(r==null?void 0:r.id)===a.pointerId&&(r=null)}i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("click",a=>{s&&a.detail&&(a.preventDefault(),a.stopPropagation())},!0),n.addEventListener("close",()=>{r=null,s=!1})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zc="180",Jf=0,El=1,Qf=2,Hc=1,th=2,ii=3,Di=0,an=1,Pn=2,Ti=0,Lr=1,yl=2,Tl=3,bl=4,eh=5,qi=100,nh=101,ih=102,rh=103,sh=104,oh=200,ah=201,ch=202,lh=203,za=204,Ha=205,uh=206,fh=207,hh=208,dh=209,ph=210,mh=211,gh=212,_h=213,xh=214,Ga=0,Va=1,Wa=2,Gr=3,Xa=4,qa=5,Ya=6,ja=7,Gc=0,vh=1,Mh=2,bi=0,Sh=1,Eh=2,yh=3,Th=4,bh=5,Ah=6,wh=7,Bu=300,Vr=301,Wr=302,Ka=303,$a=304,ko=306,Xr=1e3,$i=1001,Za=1002,mn=1003,Rh=1004,Ys=1005,Gn=1006,ia=1007,Zi=1008,Yn=1009,ku=1010,zu=1011,Es=1012,Vc=1013,ir=1014,Vn=1015,Fs=1016,Wc=1017,Xc=1018,ys=1020,Hu=35902,Gu=35899,Vu=1021,Wu=1022,Un=1023,Ts=1026,bs=1027,qc=1028,Yc=1029,Xu=1030,jc=1031,Kc=1033,vo=33776,Mo=33777,So=33778,Eo=33779,Ja=35840,Qa=35841,tc=35842,ec=35843,nc=36196,ic=37492,rc=37496,sc=37808,oc=37809,ac=37810,cc=37811,lc=37812,uc=37813,fc=37814,hc=37815,dc=37816,pc=37817,mc=37818,gc=37819,_c=37820,xc=37821,vc=36492,Mc=36494,Sc=36495,Ec=36283,yc=36284,Tc=36285,bc=36286,Ch=3200,Ph=3201,qu=0,Dh=1,Si="",nn="srgb",qr="srgb-linear",Ro="linear",me="srgb",lr=7680,Al=519,Lh=512,Uh=513,Ih=514,Yu=515,Nh=516,Fh=517,Oh=518,Bh=519,wl=35044,Rl="300 es",Wn=2e3,Co=2001;class Zr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cl=1234567;const vs=Math.PI/180,As=180/Math.PI;function Jr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function $c(n,t){return(n%t+t)%t}function kh(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function zh(n,t,e){return n!==t?(e-n)/(t-n):0}function Ms(n,t,e){return(1-e)*n+e*t}function Hh(n,t,e,i){return Ms(n,t,1-Math.exp(-e*i))}function Gh(n,t=1){return t-Math.abs($c(n,t*2)-t)}function Vh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xh(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qh(n,t){return n+Math.random()*(t-n)}function Yh(n){return n*(.5-Math.random())}function jh(n){n!==void 0&&(Cl=n);let t=Cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kh(n){return n*vs}function $h(n){return n*As}function Zh(n){return(n&n-1)===0&&n!==0}function Jh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function td(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),d=o((t-i)/2),p=s((i-t)/2),_=o((i-t)/2);switch(r){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*_,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*_,a*l);break;case"ZYZ":n.set(c*_,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ar(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ei={DEG2RAD:vs,RAD2DEG:As,generateUUID:Jr,clamp:se,euclideanModulo:$c,mapLinear:kh,inverseLerp:zh,lerp:Ms,damp:Hh,pingpong:Gh,smoothstep:Vh,smootherstep:Wh,randInt:Xh,randFloat:qh,randFloatSpread:Yh,seededRandom:jh,degToRad:Kh,radToDeg:$h,isPowerOfTwo:Zh,ceilPowerOfTwo:Jh,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:td,normalize:tn,denormalize:Ar};class ne{constructor(t=0,e=0){ne.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Os{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const d=s[o+0],p=s[o+1],_=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(h!==x||c!==d||l!==p||u!==_){let m=1-a;const f=c*d+l*p+u*_+h*x,g=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const w=Math.sqrt(y),R=Math.atan2(w,f*g);m=Math.sin(m*R)/w,a=Math.sin(a*R)/w}const v=a*g;if(c=c*m+d*v,l=l*m+p*v,u=u*m+_*v,h=h*m+x*v,m===1-a){const w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],_=s[o+3];return t[e]=a*_+u*h+c*p-l*d,t[e+1]=c*_+u*d+l*h-a*p,t[e+2]=l*_+u*p+a*d-c*h,t[e+3]=u*_-a*h-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),p=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*_,this._y=l*p*h-d*u*_,this._z=l*u*_+d*p*h,this._w=l*u*h-d*p*_;break;case"YXZ":this._x=d*u*h+l*p*_,this._y=l*p*h-d*u*_,this._z=l*u*_-d*p*h,this._w=l*u*h+d*p*_;break;case"ZXY":this._x=d*u*h-l*p*_,this._y=l*p*h+d*u*_,this._z=l*u*_+d*p*h,this._w=l*u*h-d*p*_;break;case"ZYX":this._x=d*u*h-l*p*_,this._y=l*p*h+d*u*_,this._z=l*u*_-d*p*h,this._w=l*u*h+d*p*_;break;case"YZX":this._x=d*u*h+l*p*_,this._y=l*p*h+d*u*_,this._z=l*u*_-d*p*h,this._w=l*u*h-d*p*_;break;case"XZY":this._x=d*u*h-l*p*_,this._y=l*p*h-d*u*_,this._z=l*u*_+d*p*h,this._w=l*u*h+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ra=new z,Pl=new Os;class Jt{constructor(t,e,i,r,s,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],_=i[8],x=r[0],m=r[3],f=r[6],g=r[1],y=r[4],v=r[7],w=r[2],R=r[5],b=r[8];return s[0]=o*x+a*g+c*w,s[3]=o*m+a*y+c*R,s[6]=o*f+a*v+c*b,s[1]=l*x+u*g+h*w,s[4]=l*m+u*y+h*R,s[7]=l*f+u*v+h*b,s[2]=d*x+p*g+_*w,s[5]=d*m+p*y+_*R,s[8]=d*f+p*v+_*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*s,p=l*s-o*c,_=e*h+i*d+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=h*x,t[1]=(r*l-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Jt;function ju(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ed(){const n=ws("canvas");return n.style.display="block",n}const Dl={};function Rs(n){n in Dl||(Dl[n]=!0,console.warn(n))}function nd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Ll=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){const n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===me&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(r.r=Ur(r.r),r.g=Ur(r.g),r.b=Ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Si?Ro:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:t,whitePoint:i,transfer:Ro,toXYZ:Ll,fromXYZ:Ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Ll,fromXYZ:Ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const le=id();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ur;class rd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=ws("canvas")),ur.width=t.width,ur.height=t.height;const r=ur.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sd=0;class Zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(oa(r[o].image)):s.push(oa(r[o]))}else s=oa(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let od=0;const aa=new z;class We extends Zr{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,i=$i,r=$i,s=Gn,o=Zi,a=Un,c=Yn,l=We.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Jr(),this.name="",this.source=new Zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Bu;We.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,i=0,r=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],_=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(p+1)/2,w=(f+1)/2,R=(u+d)/4,b=(h+x)/4,C=(_+m)/4;return y>v&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=R/i,s=b/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=R/r,s=C/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=b/s,r=C/s),this.set(i,r,s,e),this}let g=Math.sqrt((m-_)*(m-_)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(h-x)/g,this.z=(d-u)/g,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ad extends Zr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new We(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Zc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rr extends ad{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ku extends We{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cd extends We{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sr{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),Ks.subVectors(this.max,is),fr.subVectors(t.a,is),hr.subVectors(t.b,is),dr.subVectors(t.c,is),di.subVectors(hr,fr),pi.subVectors(dr,hr),Bi.subVectors(fr,dr);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Bi.z,Bi.y,di.z,0,-di.x,pi.z,0,-pi.x,Bi.z,0,-Bi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Bi.y,Bi.x,0];return!ca(e,fr,hr,dr,Ks)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,fr,hr,dr,Ks))?!1:($s.crossVectors(di,pi),e=[$s.x,$s.y,$s.z],ca(e,fr,hr,dr,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new z,new z,new z,new z,new z,new z,new z,new z],wn=new z,js=new sr,fr=new z,hr=new z,dr=new z,di=new z,pi=new z,Bi=new z,is=new z,Ks=new z,$s=new z,ki=new z;function ca(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ki.fromArray(n,s);const a=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),u=i.dot(ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const ld=new sr,rs=new z,la=new z;class Bs{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ld.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(rs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(la)),this.expandByPoint(rs.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Jn=new z,ua=new z,Zs=new z,mi=new z,fa=new z,Js=new z,ha=new z;class ud{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ua.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(ua);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Zs),a=mi.dot(this.direction),c=-mi.dot(Zs),l=mi.lengthSq(),u=Math.abs(1-o*o);let h,d,p,_;if(u>0)if(h=o*c-a,d=o*a-c,_=s*u,h>=0)if(d>=-_)if(d<=_){const x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=_?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ua).addScaledVector(Zs,d),p}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const i=Jn.dot(this.direction),r=Jn.dot(Jn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,r,s){fa.subVectors(e,t),Js.subVectors(i,t),ha.crossVectors(fa,Js);let o=this.direction.dot(ha),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);const c=a*this.direction.dot(Js.crossVectors(mi,Js));if(c<0)return null;const l=a*this.direction.dot(fa.cross(mi));if(l<0||c+l>o)return null;const u=-a*mi.dot(ha);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,r,s,o,a,c,l,u,h,d,p,_,x,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,u,h,d,p,_,x,m)}set(t,e,i,r,s,o,a,c,l,u,h,d,p,_,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=_,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/pr.setFromMatrixColumn(t,0).length(),s=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,p=o*h,_=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+_*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,p=c*h,_=l*u,x=l*h;e[0]=d+x*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,p=c*h,_=l*u,x=l*h;e[0]=d-x*a,e[4]=-o*h,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,p=o*h,_=a*u,x=a*h;e[0]=c*u,e[4]=_*l-p,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*u,e[4]=x-d*h,e[8]=_*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+_,e[10]=d-x*h}else if(t.order==="XZY"){const d=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+x,e[5]=o*u,e[9]=p*h-_,e[2]=_*h-p,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,hd)}lookAt(t,e,i){const r=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),gi.crossVectors(i,fn),gi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),gi.crossVectors(i,fn)),gi.normalize(),Qs.crossVectors(fn,gi),r[0]=gi.x,r[4]=Qs.x,r[8]=fn.x,r[1]=gi.y,r[5]=Qs.y,r[9]=fn.y,r[2]=gi.z,r[6]=Qs.z,r[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],_=i[2],x=i[6],m=i[10],f=i[14],g=i[3],y=i[7],v=i[11],w=i[15],R=r[0],b=r[4],C=r[8],M=r[12],E=r[1],P=r[5],N=r[9],X=r[13],O=r[2],I=r[6],L=r[10],G=r[14],H=r[3],Z=r[7],et=r[11],at=r[15];return s[0]=o*R+a*E+c*O+l*H,s[4]=o*b+a*P+c*I+l*Z,s[8]=o*C+a*N+c*L+l*et,s[12]=o*M+a*X+c*G+l*at,s[1]=u*R+h*E+d*O+p*H,s[5]=u*b+h*P+d*I+p*Z,s[9]=u*C+h*N+d*L+p*et,s[13]=u*M+h*X+d*G+p*at,s[2]=_*R+x*E+m*O+f*H,s[6]=_*b+x*P+m*I+f*Z,s[10]=_*C+x*N+m*L+f*et,s[14]=_*M+x*X+m*G+f*at,s[3]=g*R+y*E+v*O+w*H,s[7]=g*b+y*P+v*I+w*Z,s[11]=g*C+y*N+v*L+w*et,s[15]=g*M+y*X+v*G+w*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],p=t[14],_=t[3],x=t[7],m=t[11],f=t[15];return _*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*p-i*c*p)+x*(+e*c*p-e*l*d+s*o*d-r*o*p+r*l*u-s*c*u)+m*(+e*l*h-e*a*p-s*o*h+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-e*c*h+e*a*d+r*o*h-i*o*d+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],p=t[11],_=t[12],x=t[13],m=t[14],f=t[15],g=h*m*l-x*d*l+x*c*p-a*m*p-h*c*f+a*d*f,y=_*d*l-u*m*l-_*c*p+o*m*p+u*c*f-o*d*f,v=u*x*l-_*h*l+_*a*p-o*x*p-u*a*f+o*h*f,w=_*h*c-u*x*c-_*a*d+o*x*d+u*a*m-o*h*m,R=e*g+i*y+r*v+s*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/R;return t[0]=g*b,t[1]=(x*d*s-h*m*s-x*r*p+i*m*p+h*r*f-i*d*f)*b,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*f+i*c*f)*b,t[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*p-i*c*p)*b,t[4]=y*b,t[5]=(u*m*s-_*d*s+_*r*p-e*m*p-u*r*f+e*d*f)*b,t[6]=(_*c*s-o*m*s-_*r*l+e*m*l+o*r*f-e*c*f)*b,t[7]=(o*d*s-u*c*s+u*r*l-e*d*l-o*r*p+e*c*p)*b,t[8]=v*b,t[9]=(_*h*s-u*x*s-_*i*p+e*x*p+u*i*f-e*h*f)*b,t[10]=(o*x*s-_*a*s+_*i*l-e*x*l-o*i*f+e*a*f)*b,t[11]=(u*a*s-o*h*s-u*i*l+e*h*l+o*i*p-e*a*p)*b,t[12]=w*b,t[13]=(u*x*r-_*h*r+_*i*d-e*x*d-u*i*m+e*h*m)*b,t[14]=(_*a*r-o*x*r-_*i*c+e*x*c+o*i*m-e*a*m)*b,t[15]=(o*h*r-u*a*r+u*i*c-e*h*c-o*i*d+e*a*d)*b,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,d=s*l,p=s*u,_=s*h,x=o*u,m=o*h,f=a*h,g=c*l,y=c*u,v=c*h,w=i.x,R=i.y,b=i.z;return r[0]=(1-(x+f))*w,r[1]=(p+v)*w,r[2]=(_-y)*w,r[3]=0,r[4]=(p-v)*R,r[5]=(1-(d+f))*R,r[6]=(m+g)*R,r[7]=0,r[8]=(_+y)*b,r[9]=(m-g)*b,r[10]=(1-(d+x))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=pr.set(r[0],r[1],r[2]).length();const o=pr.set(r[4],r[5],r[6]).length(),a=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Rn.copy(this);const l=1/s,u=1/o,h=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,e.setFromRotationMatrix(Rn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Wn,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(i-r),d=(e+t)/(e-t),p=(i+r)/(i-r);let _,x;if(c)_=s/(o-s),x=o*s/(o-s);else if(a===Wn)_=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Co)_=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Wn,c=!1){const l=this.elements,u=2/(e-t),h=2/(i-r),d=-(e+t)/(e-t),p=-(i+r)/(i-r);let _,x;if(c)_=1/(o-s),x=o/(o-s);else if(a===Wn)_=-2/(o-s),x=-(o+s)/(o-s);else if(a===Co)_=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const pr=new z,Rn=new Ee,fd=new z(0,0,0),hd=new z(1,1,1),gi=new z,Qs=new z,fn=new z,Il=new Ee,Nl=new Os;class jn{constructor(t=0,e=0,i=0,r=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Il,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class $u{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dd=0;const Fl=new z,mr=new Os,Qn=new Ee,to=new z,ss=new z,pd=new z,md=new Os,Ol=new z(1,0,0),Bl=new z(0,1,0),kl=new z(0,0,1),zl={type:"added"},gd={type:"removed"},gr={type:"childadded",child:null},da={type:"childremoved",child:null};class ve extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new z,e=new jn,i=new Os,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Jt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?to.copy(t):to.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ss,to,this.up):Qn.lookAt(to,ss,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(Qn),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}ve.DEFAULT_UP=new z(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new z,ti=new z,pa=new z,ei=new z,_r=new z,xr=new z,Hl=new z,ma=new z,ga=new z,_a=new z,xa=new De,va=new De,Ma=new De;class Dn{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Cn.subVectors(t,e),r.cross(Cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Cn.subVectors(r,e),ti.subVectors(i,e),pa.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(ti),c=Cn.dot(pa),l=ti.dot(ti),u=ti.dot(pa),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(l*c-a*u)*d,_=(o*u-a*c)*d;return s.set(1-p-_,_,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return xa.setScalar(0),va.setScalar(0),Ma.setScalar(0),xa.fromBufferAttribute(t,e),va.fromBufferAttribute(t,i),Ma.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(xa,s.x),o.addScaledVector(va,s.y),o.addScaledVector(Ma,s.z),o}static isFrontFacing(t,e,i,r){return Cn.subVectors(i,e),ti.subVectors(t,e),Cn.cross(ti).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Cn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Dn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;_r.subVectors(r,i),xr.subVectors(s,i),ma.subVectors(t,i);const c=_r.dot(ma),l=xr.dot(ma);if(c<=0&&l<=0)return e.copy(i);ga.subVectors(t,r);const u=_r.dot(ga),h=xr.dot(ga);if(u>=0&&h<=u)return e.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(_r,o);_a.subVectors(t,s);const p=_r.dot(_a),_=xr.dot(_a);if(_>=0&&p<=_)return e.copy(s);const x=p*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(i).addScaledVector(xr,a);const m=u*_-p*h;if(m<=0&&h-u>=0&&p-_>=0)return Hl.subVectors(s,r),a=(h-u)/(h-u+(p-_)),e.copy(r).addScaledVector(Hl,a);const f=1/(m+x+d);return o=x*f,a=d*f,e.copy(i).addScaledVector(_r,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Sa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class oe{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=le.workingColorSpace){if(t=$c(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Sa(o,s,t+1/3),this.g=Sa(o,s,t),this.b=Sa(o,s,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,e=nn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return le.workingToColorSpace(Ye.copy(this),t),Math.round(se(Ye.r*255,0,255))*65536+Math.round(se(Ye.g*255,0,255))*256+Math.round(se(Ye.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ye.copy(this),e);const i=Ye.r,r=Ye.g,s=Ye.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=nn){le.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,r=Ye.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(eo);const i=Ms(_i.h,eo.h,e),r=Ms(_i.s,eo.s,e),s=Ms(_i.l,eo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new oe;oe.NAMES=Zu;let _d=0;class ks extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Lr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ha,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==za&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fi extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new z,no=new ne;let xd=0;class bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ar(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=tn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}}class Ju extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Qu extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Re extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let vd=0;const Sn=new Ee,Ea=new ve,vr=new z,hn=new sr,os=new sr,Be=new z;class _n extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Qu:Ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(hn.min,os.min),hn.expandByPoint(Be),Be.addVectors(hn.max,os.max),hn.expandByPoint(Be)):(hn.expandByPoint(os.min),hn.expandByPoint(os.max))}hn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Be));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Be.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(t,l),Be.add(vr)),r=Math.max(r,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new z,c[C]=new z;const l=new z,u=new z,h=new z,d=new ne,p=new ne,_=new ne,x=new z,m=new z;function f(C,M,E){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,E),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,M),_.fromBufferAttribute(s,E),u.sub(l),h.sub(l),p.sub(d),_.sub(d);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),a[C].add(x),a[M].add(x),a[E].add(x),c[C].add(m),c[M].add(m),c[E].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let C=0,M=g.length;C<M;++C){const E=g[C],P=E.start,N=E.count;for(let X=P,O=P+N;X<O;X+=3)f(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const y=new z,v=new z,w=new z,R=new z;function b(C){w.fromBufferAttribute(r,C),R.copy(w);const M=a[C];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(R,M);const P=v.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,M=g.length;C<M;++C){const E=g[C],P=E.start,N=E.count;for(let X=P,O=P+N;X<O;X+=3)b(t.getX(X+0)),b(t.getX(X+1)),b(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let p=0,_=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let f=0;f<u;f++)d[_++]=l[p++]}return new bn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _n,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],p=t(d,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new Ee,zi=new ud,io=new Bs,Vl=new z,ro=new z,so=new z,oo=new z,ya=new z,ao=new z,Wl=new z,co=new z;class ze extends ve{constructor(t=new _n,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ao.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(ya.fromBufferAttribute(h,t),o?ao.addScaledVector(ya,u):ao.addScaledVector(ya.sub(e),u))}e.add(ao)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(s),zi.copy(t.ray).recast(t.near),!(io.containsPoint(zi.origin)===!1&&(zi.intersectSphere(io,Vl)===null||zi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Gl.copy(s).invert(),zi.copy(t.ray).applyMatrix4(Gl),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const m=d[_],f=o[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=g,w=y;v<w;v+=3){const R=a.getX(v),b=a.getX(v+1),C=a.getX(v+2);r=lo(this,f,t,i,l,u,h,R,b,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=_,f=x;m<f;m+=3){const g=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=lo(this,o,t,i,l,u,h,g,y,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const m=d[_],f=o[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=g,w=y;v<w;v+=3){const R=v,b=v+1,C=v+2;r=lo(this,f,t,i,l,u,h,R,b,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=_,f=x;m<f;m+=3){const g=m,y=m+1,v=m+2;r=lo(this,o,t,i,l,u,h,g,y,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Md(n,t,e,i,r,s,o,a){let c;if(t.side===an?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Di,a),c===null)return null;co.copy(a),co.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:n}}function lo(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,ro),n.getVertexPosition(c,so),n.getVertexPosition(l,oo);const u=Md(n,t,e,i,ro,so,oo,Wl);if(u){const h=new z;Dn.getBarycoord(Wl,ro,so,oo,h),r&&(u.uv=Dn.getInterpolatedAttribute(r,a,c,l,h,new ne)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,a,c,l,h,new ne)),o&&(u.normal=Dn.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new z,materialIndex:0};Dn.getNormal(ro,so,oo,d.normal),u.face=d,u.barycoord=h}return u}class Kn extends _n{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,p=0;_("z","y","x",-1,-1,i,e,t,o,s,0),_("z","y","x",1,-1,i,e,-t,o,s,1),_("x","z","y",1,1,t,i,e,r,o,2),_("x","z","y",1,-1,t,i,-e,r,o,3),_("x","y","z",1,-1,t,e,i,r,s,4),_("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function _(x,m,f,g,y,v,w,R,b,C,M){const E=v/b,P=w/C,N=v/2,X=w/2,O=R/2,I=b+1,L=C+1;let G=0,H=0;const Z=new z;for(let et=0;et<L;et++){const at=et*P-X;for(let Pt=0;Pt<I;Pt++){const mt=Pt*E-N;Z[x]=mt*g,Z[m]=at*y,Z[f]=O,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[f]=R>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(Pt/b),h.push(1-et/C),G+=1}}for(let et=0;et<C;et++)for(let at=0;at<b;at++){const Pt=d+at+I*et,mt=d+at+I*(et+1),Bt=d+(at+1)+I*(et+1),bt=d+(at+1)+I*et;c.push(Pt,mt,bt),c.push(mt,Bt,bt),H+=6}a.addGroup(p,H,M),p+=H,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function en(n){const t={};for(let e=0;e<n.length;e++){const i=Yr(n[e]);for(const r in i)t[r]=i[r]}return t}function Sd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Ed={clone:Yr,merge:en};var yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ef extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new z,Xl=new ne,ql=new ne;class En extends ef{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,ql),e.subVectors(ql,Xl)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Mr=-90,Sr=1;class bd extends ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new En(Mr,Sr,t,e);r.layers=this.layers,this.add(r);const s=new En(Mr,Sr,t,e);s.layers=this.layers,this.add(s);const o=new En(Mr,Sr,t,e);o.layers=this.layers,this.add(o);const a=new En(Mr,Sr,t,e);a.layers=this.layers,this.add(a);const c=new En(Mr,Sr,t,e);c.layers=this.layers,this.add(c);const l=new En(Mr,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class nf extends We{constructor(t=[],e=Vr,i,r,s,o,a,c,l,u){super(t,e,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ad extends rr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new nf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kn(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Ti});s.uniforms.tEquirect.value=e;const o=new ze(r,s),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Gn),new bd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class uo extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wd={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new uo;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Jc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new oe(t),this.density=e}clone(){return new Jc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rd extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cd extends We{constructor(t=null,e=1,i=1,r,s,o,a,c,l=mn,u=mn,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yl extends bn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Er=new Ee,jl=new Ee,fo=[],Kl=new sr,Pd=new Ee,as=new ze,cs=new Bs;class Cs extends ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Pd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),Kl.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),cs.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(i),t.ray.intersectsSphere(cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),jl.multiplyMatrices(i,Er),as.matrixWorld=jl,as.raycast(t,fo);for(let o=0,a=fo.length;o<a;o++){const c=fo[o];c.instanceId=s,c.object=this,e.push(c)}fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cd(new Float32Array(r*this.count),r,this.count,qc,Vn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ba=new z,Dd=new z,Ld=new Jt;class Wi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ba.subVectors(i,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ba),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ld.getNormalMatrix(t),r=this.coplanarPoint(ba).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new Bs,Ud=new ne(.5,.5),ho=new z;class Qc{constructor(t=new Wi,e=new Wi,i=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],_=s[8],x=s[9],m=s[10],f=s[11],g=s[12],y=s[13],v=s[14],w=s[15];if(r[0].setComponents(l-o,p-u,f-_,w-g).normalize(),r[1].setComponents(l+o,p+u,f+_,w+g).normalize(),r[2].setComponents(l+a,p+h,f+x,w+y).normalize(),r[3].setComponents(l-a,p-h,f-x,w-y).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,p-d,f-m,w-v).normalize();else if(r[4].setComponents(l-c,p-d,f-m,w-v).normalize(),e===Wn)r[5].setComponents(l+c,p+d,f+m,w+v).normalize();else if(e===Co)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=Ud.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ho.x=r.normal.x>0?t.max.x:t.min.x,ho.y=r.normal.y>0?t.max.y:t.min.y,ho.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Id extends We{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rf extends We{constructor(t,e,i=ir,r,s,o,a=mn,c=mn,l,u=Ts,h=1){if(u!==Ts&&u!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class sf extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tl extends _n{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new z,u=new ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const p=i+h/e*r;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qr extends _n{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let _=0;const x=[],m=i/2;let f=0;g(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2));function g(){const v=new z,w=new z;let R=0;const b=(e-t)/i;for(let C=0;C<=s;C++){const M=[],E=C/s,P=E*(e-t)+t;for(let N=0;N<=r;N++){const X=N/r,O=X*c+a,I=Math.sin(O),L=Math.cos(O);w.x=P*I,w.y=-E*i+m,w.z=P*L,h.push(w.x,w.y,w.z),v.set(I,b,L).normalize(),d.push(v.x,v.y,v.z),p.push(X,1-E),M.push(_++)}x.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const E=x[M][C],P=x[M+1][C],N=x[M+1][C+1],X=x[M][C+1];(t>0||M!==0)&&(u.push(E,P,X),R+=3),(e>0||M!==s-1)&&(u.push(P,N,X),R+=3)}l.addGroup(f,R,0),f+=R}function y(v){const w=_,R=new ne,b=new z;let C=0;const M=v===!0?t:e,E=v===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),_++;const P=_;for(let N=0;N<=r;N++){const O=N/r*c+a,I=Math.cos(O),L=Math.sin(O);b.x=M*L,b.y=m*E,b.z=M*I,h.push(b.x,b.y,b.z),d.push(0,E,0),R.x=I*.5+.5,R.y=L*.5*E+.5,p.push(R.x,R.y),_++}for(let N=0;N<r;N++){const X=w+N,O=P+N;v===!0?u.push(O,O+1,X):u.push(O+1,O,X),C+=3}l.addGroup(f,C,v===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class el extends _n{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const y=new z,v=new z,w=new z;for(let R=0;R<e.length;R+=3)p(e[R+0],y),p(e[R+1],v),p(e[R+2],w),c(y,v,w,g)}function c(g,y,v,w){const R=w+1,b=[];for(let C=0;C<=R;C++){b[C]=[];const M=g.clone().lerp(v,C/R),E=y.clone().lerp(v,C/R),P=R-C;for(let N=0;N<=P;N++)N===0&&C===R?b[C][N]=M:b[C][N]=M.clone().lerp(E,N/P)}for(let C=0;C<R;C++)for(let M=0;M<2*(R-C)-1;M++){const E=Math.floor(M/2);M%2===0?(d(b[C][E+1]),d(b[C+1][E]),d(b[C][E])):(d(b[C][E+1]),d(b[C+1][E+1]),d(b[C+1][E]))}}function l(g){const y=new z;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(g),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){const g=new z;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];const v=m(g)/2/Math.PI+.5,w=f(g)/Math.PI+.5;o.push(v,1-w)}_(),h()}function h(){for(let g=0;g<o.length;g+=6){const y=o[g+0],v=o[g+2],w=o[g+4],R=Math.max(y,v,w),b=Math.min(y,v,w);R>.9&&b<.1&&(y<.2&&(o[g+0]+=1),v<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function p(g,y){const v=g*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){const g=new z,y=new z,v=new z,w=new z,R=new ne,b=new ne,C=new ne;for(let M=0,E=0;M<s.length;M+=9,E+=6){g.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),R.set(o[E+0],o[E+1]),b.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),w.copy(g).add(y).add(v).divideScalar(3);const P=m(w);x(R,E+0,g,P),x(b,E+2,y,P),x(C,E+4,v,P)}}function x(g,y,v,w){w<0&&g.x===1&&(o[y]=g.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.vertices,t.indices,t.radius,t.details)}}class zs extends el{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zs(t.radius,t.detail)}}class hi extends _n{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=t/a,d=e/c,p=[],_=[],x=[],m=[];for(let f=0;f<u;f++){const g=f*d-o;for(let y=0;y<l;y++){const v=y*h-s;_.push(v,-g,0),x.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<a;g++){const y=g+l*f,v=g+l*(f+1),w=g+1+l*(f+1),R=g+1+l*f;p.push(y,v,R),p.push(v,w,R)}this.setIndex(p),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class nl extends _n{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/r,p=new z,_=new ne;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const f=s+m/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}h+=d}for(let x=0;x<r;x++){const m=x*(i+1);for(let f=0;f<i;f++){const g=f+m,y=g,v=g+i+1,w=g+i+2,R=g+1;a.push(y,v,R),a.push(v,w,R)}}this.setIndex(a),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zo extends _n{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new z,d=new z,p=[],_=[],x=[],m=[];for(let f=0;f<=i;f++){const g=[],y=f/i;let v=0;f===0&&o===0?v=.5/e:f===i&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const R=w/e;h.x=-t*Math.cos(r+R*s)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(r+R*s)*Math.sin(o+y*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(R+v,1-y),g.push(l++)}u.push(g)}for(let f=0;f<i;f++)for(let g=0;g<e;g++){const y=u[f][g+1],v=u[f][g],w=u[f+1][g],R=u[f+1][g+1];(f!==0||o>0)&&p.push(y,v,R),(f!==i-1||c<Math.PI)&&p.push(v,w,R)}this.setIndex(p),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ps extends ks{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nd extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fd extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Aa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Od{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const p=l[h],_=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Bd=new Od;class il{constructor(t){this.manager=t!==void 0?t:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}il.DEFAULT_MATERIAL_NAME="__DEFAULT";const yr=new WeakMap;class kd extends il{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Aa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let h=yr.get(o);h===void 0&&(h=[],yr.set(o,h)),h.push({onLoad:e,onError:r})}return o}const a=ws("img");function c(){u(),e&&e(this);const h=yr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}yr.delete(this),s.manager.itemEnd(t)}function l(h){u(),r&&r(h),Aa.remove(`image:${t}`);const d=yr.get(this)||[];for(let p=0;p<d.length;p++){const _=d[p];_.onError&&_.onError(h)}yr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Aa.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class of extends il{constructor(t){super(t)}load(t,e,i,r){const s=new We,o=new kd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class af extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zd extends af{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new Ee,$l=new z,Zl=new z;class Hd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qc,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class cf extends ef{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gd extends Hd{constructor(){super(new cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vd extends af{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Gd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wd extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Jl(n,t,e,i){const r=Xd(i);switch(e){case Vu:return n*t;case qc:return n*t/r.components*r.byteLength;case Yc:return n*t/r.components*r.byteLength;case Xu:return n*t*2/r.components*r.byteLength;case jc:return n*t*2/r.components*r.byteLength;case Wu:return n*t*3/r.components*r.byteLength;case Un:return n*t*4/r.components*r.byteLength;case Kc:return n*t*4/r.components*r.byteLength;case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:case ec:return Math.max(n,16)*Math.max(t,8)/4;case Ja:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vc:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ec:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(n){switch(n){case Yn:case ku:return{byteLength:1,components:1};case Es:case zu:case Fs:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case ir:case Vc:case Vn:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lf(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function qd(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<h.length;p++){const _=h[d],x=h[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){const x=h[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`struct PhysicalMaterial {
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Yd,alphahash_pars_fragment:jd,alphamap_fragment:Kd,alphamap_pars_fragment:$d,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:Qd,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:rp,bsdfs:sp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:cp,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:up,clipping_planes_vertex:fp,color_fragment:hp,color_pars_fragment:dp,color_pars_vertex:pp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:xp,displacementmap_pars_vertex:vp,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:Ep,colorspace_fragment:yp,colorspace_pars_fragment:Tp,envmap_fragment:bp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:wp,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:kp,envmap_vertex:Cp,fog_vertex:Pp,fog_pars_vertex:Dp,fog_fragment:Lp,fog_pars_fragment:Up,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:zp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:jp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:Qp,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:rm,morphinstance_vertex:sm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:um,normal_fragment_maps:fm,normal_pars_fragment:hm,normal_pars_vertex:dm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:xm,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:Em,project_vertex:ym,dithering_fragment:Tm,dithering_pars_fragment:bm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Dm,skinbase_vertex:Lm,skinning_pars_vertex:Um,skinning_vertex:Im,skinnormal_vertex:Nm,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:Bm,tonemapping_pars_fragment:km,transmission_fragment:zm,transmission_pars_fragment:Hm,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:jm,backgroundCube_frag:Km,cube_vert:$m,cube_frag:Zm,depth_vert:Jm,depth_frag:Qm,distanceRGBA_vert:t0,distanceRGBA_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:r0,linedashed_frag:s0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:u0,meshmatcap_frag:f0,meshnormal_vert:h0,meshnormal_frag:d0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:_0,meshtoon_vert:x0,meshtoon_frag:v0,points_vert:M0,points_frag:S0,shadow_vert:E0,shadow_frag:y0,sprite_vert:T0,sprite_frag:b0},ut={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Hn={basic:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new oe(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:en([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:en([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new oe(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:en([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:en([ut.points,ut.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:en([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:en([ut.common,ut.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:en([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:en([ut.sprite,ut.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:en([ut.common,ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:en([ut.lights,ut.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Hn.physical={uniforms:en([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const po={r:0,b:0,g:0},Gi=new jn,A0=new Ee;function w0(n,t,e,i,r,s,o){const a=new oe(0);let c=s===!0?0:1,l,u,h=null,d=0,p=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const w=_(y);w===null?f(a,c):w&&w.isColor&&(f(w,1),v=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){const w=_(v);w&&(w.isCubeTexture||w.mapping===ko)?(u===void 0&&(u=new ze(new Kn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Yr(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(Gi)),u.material.toneMapped=le.getTransfer(w.colorSpace)!==me,(h!==w||d!==w.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ze(new hi(2,2),new ui({name:"BackgroundMaterial",uniforms:Yr(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=le.getTransfer(w.colorSpace)!==me,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(po,tf(n)),i.buffers.color.setClear(po.r,po.g,po.b,v,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:x,addToRenderList:m,dispose:g}}function R0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,P,N,X,O){let I=!1;const L=h(X,N,P);s!==L&&(s=L,l(s.object)),I=p(E,X,N,O),I&&_(E,X,N,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(E,P,N,X),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,P,N){const X=N.wireframe===!0;let O=i[E.id];O===void 0&&(O={},i[E.id]=O);let I=O[P.id];I===void 0&&(I={},O[P.id]=I);let L=I[X];return L===void 0&&(L=d(c()),I[X]=L),L}function d(E){const P=[],N=[],X=[];for(let O=0;O<e;O++)P[O]=0,N[O]=0,X[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:X,object:E,attributes:{},index:null}}function p(E,P,N,X){const O=s.attributes,I=P.attributes;let L=0;const G=N.getAttributes();for(const H in G)if(G[H].location>=0){const et=O[H];let at=I[H];if(at===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;L++}return s.attributesNum!==L||s.index!==X}function _(E,P,N,X){const O={},I=P.attributes;let L=0;const G=N.getAttributes();for(const H in G)if(G[H].location>=0){let et=I[H];et===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(et=E.instanceColor));const at={};at.attribute=et,et&&et.data&&(at.data=et.data),O[H]=at,L++}s.attributes=O,s.attributesNum=L,s.index=X}function x(){const E=s.newAttributes;for(let P=0,N=E.length;P<N;P++)E[P]=0}function m(E){f(E,0)}function f(E,P){const N=s.newAttributes,X=s.enabledAttributes,O=s.attributeDivisors;N[E]=1,X[E]===0&&(n.enableVertexAttribArray(E),X[E]=1),O[E]!==P&&(n.vertexAttribDivisor(E,P),O[E]=P)}function g(){const E=s.newAttributes,P=s.enabledAttributes;for(let N=0,X=P.length;N<X;N++)P[N]!==E[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function y(E,P,N,X,O,I,L){L===!0?n.vertexAttribIPointer(E,P,N,O,I):n.vertexAttribPointer(E,P,N,X,O,I)}function v(E,P,N,X){x();const O=X.attributes,I=N.getAttributes(),L=P.defaultAttributeValues;for(const G in I){const H=I[G];if(H.location>=0){let Z=O[G];if(Z===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){const et=Z.normalized,at=Z.itemSize,Pt=t.get(Z);if(Pt===void 0)continue;const mt=Pt.buffer,Bt=Pt.type,bt=Pt.bytesPerElement,W=Bt===n.INT||Bt===n.UNSIGNED_INT||Z.gpuType===Vc;if(Z.isInterleavedBufferAttribute){const Q=Z.data,vt=Q.stride,zt=Z.offset;if(Q.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)f(H.location+Et,Q.meshPerAttribute);E.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Et=0;Et<H.locationSize;Et++)m(H.location+Et);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Et=0;Et<H.locationSize;Et++)y(H.location+Et,at/H.locationSize,Bt,et,vt*bt,(zt+at/H.locationSize*Et)*bt,W)}else{if(Z.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)f(H.location+Q,Z.meshPerAttribute);E.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Q=0;Q<H.locationSize;Q++)y(H.location+Q,at/H.locationSize,Bt,et,at*bt,at/H.locationSize*Q*bt,W)}}else if(L!==void 0){const et=L[G];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(H.location,et);break;case 3:n.vertexAttrib3fv(H.location,et);break;case 4:n.vertexAttrib4fv(H.location,et);break;default:n.vertexAttrib1fv(H.location,et)}}}}g()}function w(){C();for(const E in i){const P=i[E];for(const N in P){const X=P[N];for(const O in X)u(X[O].object),delete X[O];delete P[N]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;const P=i[E.id];for(const N in P){const X=P[N];for(const O in X)u(X[O].object),delete X[O];delete P[N]}delete i[E.id]}function b(E){for(const P in i){const N=i[P];if(N[E.id]===void 0)continue;const X=N[E.id];for(const O in X)u(X[O].object),delete X[O];delete N[E.id]}}function C(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function C0(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_];e.update(p,i,1)}function c(l,u,h,d){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],u[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let _=0;for(let x=0;x<h;x++)_+=u[x]*d[x];e.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function P0(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Un&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const C=b===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Yn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Vn&&!C)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:R}}function D0(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Wi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){const _=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||_===null||_.length===0||s&&!m)s?u(null):l();else{const g=s?0:i,y=g*4;let v=f.clippingState||null;c.value=v,v=u(_,d,y,p);for(let w=0;w!==y;++w)v[w]=e[w];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,_){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=c.value,_!==!0||m===null){const f=p+x*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(g,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function L0(n){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Vr:a===$a&&(o.mapping=Wr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ka||a===$a)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ad(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Cr=4,Ql=[.125,.215,.35,.446,.526,.582],Yi=20,Ra=new cf,tu=new oe;let Ca=null,Pa=0,Da=0,La=!1;const Xi=(1+Math.sqrt(5))/2,Tr=1/Xi,eu=[new z(-Xi,Tr,0),new z(Xi,Tr,0),new z(-Tr,0,Xi),new z(Tr,0,Xi),new z(0,Xi,-Tr),new z(0,Xi,Tr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],U0=new z;class nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=U0}=s;Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,Pa,Da),this._renderer.xr.enabled=La,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Fs,format:Un,colorSpace:qr,depthBuffer:!1},r=iu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I0(s)),this._blurMaterial=N0(s,t,e)}return r}_compileMaterial(t){const e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,i,r,s){const c=new En(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(tu),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const x=new fi({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new ze(new Kn,x);let f=!1;const g=t.background;g?g.isColor&&(x.color.copy(g),t.background=null,f=!0):(x.color.copy(tu),f=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));const w=this._cubeSize;mo(r,v*w,y>2?w:0,w,w),h.setRenderTarget(r),f&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Vr||t.mapping===Wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;mo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ra)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=eu[(r-s-1)%eu.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ze(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),x=s/_,m=isFinite(s)?1+Math.floor(u*x):Yi;m>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const f=[];let g=0;for(let b=0;b<Yi;++b){const C=b/x,M=Math.exp(-C*C/2);f.push(M),b===0?g+=M:b<m&&(g+=2*M)}for(let b=0;b<f.length;b++)f[b]=f[b]/g;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-i;const v=this._sizeLods[r],w=3*v*(r>y-Cr?r-y+Cr:0),R=4*(this._cubeSize-v);mo(e,w,R,3*v,2*v),c.setRenderTarget(e),c.render(h,Ra)}}function I0(n){const t=[],e=[],i=[];let r=n;const s=n-Cr+1+Ql.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Cr?c=Ql[o-n+Cr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,x=3,m=2,f=1,g=new Float32Array(x*_*p),y=new Float32Array(m*_*p),v=new Float32Array(f*_*p);for(let R=0;R<p;R++){const b=R%3*2/3-1,C=R>2?0:-1,M=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];g.set(M,x*_*R),y.set(d,m*_*R);const E=[R,R,R,R,R,R];v.set(E,f*_*R)}const w=new _n;w.setAttribute("position",new bn(g,x)),w.setAttribute("uv",new bn(y,m)),w.setAttribute("faceIndex",new bn(v,f)),t.push(w),r>Cr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function iu(n,t,e){const i=new rr(n,t,e);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function N0(n,t,e){const i=new Float32Array(Yi),r=new z(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ru(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function su(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function F0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ka||c===$a,u=c===Vr||c===Wr;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new nu(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new nu(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function O0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Rs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function B0(n,t,e,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const p in d)t.update(d[p],n.ARRAY_BUFFER)}function l(h){const d=[],p=h.index,_=h.attributes.position;let x=0;if(p!==null){const g=p.array;x=p.version;for(let y=0,v=g.length;y<v;y+=3){const w=g[y+0],R=g[y+1],b=g[y+2];d.push(w,R,R,b,b,w)}}else if(_!==void 0){const g=_.array;x=_.version;for(let y=0,v=g.length/3-1;y<v;y+=3){const w=y+0,R=y+1,b=y+2;d.push(w,R,R,b,b,w)}}else return;const m=new(ju(d)?Qu:Ju)(d,1);m.version=x;const f=s.get(h);f&&t.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function k0(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),e.update(p,i,1)}function l(d,p,_){_!==0&&(n.drawElementsInstanced(i,p,s,d*o,_),e.update(p,i,_))}function u(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];e.update(m,i,1)}function h(d,p,_,x){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,_);let f=0;for(let g=0;g<_;g++)f+=p[g]*x[g];e.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function z0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function H0(n,t,e){const i=new WeakMap,r=new De;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let w=a.attributes.position.count*v,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*R*4*h),C=new Ku(b,w,R,h);C.type=Vn,C.needsUpdate=!0;const M=v*4;for(let P=0;P<h;P++){const N=f[P],X=g[P],O=y[P],I=w*R*4*P;for(let L=0;L<N.count;L++){const G=L*M;_===!0&&(r.fromBufferAttribute(N,L),b[I+G+0]=r.x,b[I+G+1]=r.y,b[I+G+2]=r.z,b[I+G+3]=0),x===!0&&(r.fromBufferAttribute(X,L),b[I+G+4]=r.x,b[I+G+5]=r.y,b[I+G+6]=r.z,b[I+G+7]=0),m===!0&&(r.fromBufferAttribute(O,L),b[I+G+8]=r.x,b[I+G+9]=r.y,b[I+G+10]=r.z,b[I+G+11]=O.itemSize===4?r.w:1)}}d={count:h,texture:C,size:new ne(w,R)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const x=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function G0(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const uf=new We,ou=new rf(1,1),ff=new Ku,hf=new cd,df=new nf,au=[],cu=[],lu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function ts(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=au[r];if(s===void 0&&(s=new Float32Array(r),au[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ho(n,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function V0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function W0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function X0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function Y0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;fu.set(i),n.uniformMatrix2fv(this.addr,!1,fu),Fe(e,i)}}function j0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;uu.set(i),n.uniformMatrix3fv(this.addr,!1,uu),Fe(e,i)}}function K0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,i))return;lu.set(i),n.uniformMatrix4fv(this.addr,!1,lu),Fe(e,i)}}function $0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function Q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function rg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ou.compareFunction=Yu,s=ou):s=uf,e.setTexture2D(t||s,r)}function sg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||hf,r)}function og(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||df,r)}function ag(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||ff,r)}function cg(n){switch(n){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return j0;case 35676:return K0;case 5124:case 35670:return $0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(n,t){n.uniform1fv(this.addr,t)}function ug(n,t){const e=ts(t,this.size,2);n.uniform2fv(this.addr,e)}function fg(n,t){const e=ts(t,this.size,3);n.uniform3fv(this.addr,e)}function hg(n,t){const e=ts(t,this.size,4);n.uniform4fv(this.addr,e)}function dg(n,t){const e=ts(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function pg(n,t){const e=ts(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mg(n,t){const e=ts(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gg(n,t){n.uniform1iv(this.addr,t)}function _g(n,t){n.uniform2iv(this.addr,t)}function xg(n,t){n.uniform3iv(this.addr,t)}function vg(n,t){n.uniform4iv(this.addr,t)}function Mg(n,t){n.uniform1uiv(this.addr,t)}function Sg(n,t){n.uniform2uiv(this.addr,t)}function Eg(n,t){n.uniform3uiv(this.addr,t)}function yg(n,t){n.uniform4uiv(this.addr,t)}function Tg(n,t,e){const i=this.cache,r=t.length,s=Ho(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||uf,s[o])}function bg(n,t,e){const i=this.cache,r=t.length,s=Ho(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||hf,s[o])}function Ag(n,t,e){const i=this.cache,r=t.length,s=Ho(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||df,s[o])}function wg(n,t,e){const i=this.cache,r=t.length,s=Ho(e,r);Ne(i,s)||(n.uniform1iv(this.addr,s),Fe(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ff,s[o])}function Rg(n){switch(n){case 5126:return lg;case 35664:return ug;case 35665:return fg;case 35666:return hg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return Sg;case 36295:return Eg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return wg}}class Cg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}}class Pg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rg(e.type)}}class Dg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function hu(n,t){n.seq.push(t),n.map[t.id]=t}function Lg(n,t,e){const i=n.name,r=i.length;for(Ua.lastIndex=0;;){const s=Ua.exec(i),o=Ua.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){hu(e,l===void 0?new Cg(a,n,t):new Pg(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Dg(a),hu(e,h)),e=h}}}class yo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Lg(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function du(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ug=37297;let Ig=0;function Ng(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const pu=new Jt;function Fg(n){le._getMatrix(pu,le.workingColorSpace,n);const t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Ro:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ng(n.getShaderSource(t),a)}else return s}function Og(n,t){const e=Fg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bg(n,t){let e;switch(t){case Sh:e="Linear";break;case Eh:e="Reinhard";break;case yh:e="Cineon";break;case Th:e="ACESFilmic";break;case Ah:e="AgX";break;case wh:e="Neutral";break;case bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const go=new z;function kg(){le.getLuminanceCoefficients(go);const n=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function Hg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ms(n){return n!==""}function gu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(n){return n.replace(Vg,Xg)}const Wg=new Map;function Xg(n,t){let e=te[t];if(e===void 0){const i=Wg.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}const qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(n){return n.replace(qg,Yg)}function Yg(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function jg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Kg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vr:case Wr:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $g(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wr:t="ENVMAP_MODE_REFRACTION";break}return t}function Zg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gc:t="ENVMAP_BLENDING_MULTIPLY";break;case vh:t="ENVMAP_BLENDING_MIX";break;case Mh:t="ENVMAP_BLENDING_ADD";break}return t}function Jg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qg(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=jg(e),l=Kg(e),u=$g(e),h=Zg(e),d=Jg(e),p=zg(e),_=Hg(s),x=r.createProgram();let m,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ms).join(`
`),f.length>0&&(f+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),f=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?te.tonemapping_pars_fragment:"",e.toneMapping!==bi?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),o=Ac(o),o=gu(o,e),o=_u(o,e),a=Ac(a),a=gu(a,e),a=_u(a,e),o=xu(o),a=xu(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=g+m+o,v=g+f+a,w=du(r,r.VERTEX_SHADER,y),R=du(r,r.FRAGMENT_SHADER,v);r.attachShader(x,w),r.attachShader(x,R),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(P){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(x)||"",X=r.getShaderInfoLog(w)||"",O=r.getShaderInfoLog(R)||"",I=N.trim(),L=X.trim(),G=O.trim();let H=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,R);else{const et=mu(r,w,"vertex"),at=mu(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+et+`
`+at)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||G==="")&&(Z=!1);Z&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:G,prefix:f}})}r.deleteShader(w),r.deleteShader(R),C=new yo(r,x),M=Gg(r,x)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,Ug)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=R,this}let t_=0;class e_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new n_(t),e.set(t,i)),i}}class n_{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}}function i_(n,t,e,i,r,s,o){const a=new $u,c=new e_,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,P,N,X){const O=N.fog,I=X.geometry,L=M.isMeshStandardMaterial?N.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||L),H=G&&G.mapping===ko?G.image.height:null,Z=_[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,at=et!==void 0?et.length:0;let Pt=0;I.morphAttributes.position!==void 0&&(Pt=1),I.morphAttributes.normal!==void 0&&(Pt=2),I.morphAttributes.color!==void 0&&(Pt=3);let mt,Bt,bt,W;if(Z){const fe=Hn[Z];mt=fe.vertexShader,Bt=fe.fragmentShader}else mt=M.vertexShader,Bt=M.fragmentShader,c.update(M),bt=c.getVertexShaderID(M),W=c.getFragmentShaderID(M);const Q=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),zt=X.isInstancedMesh===!0,Et=X.isBatchedMesh===!0,jt=!!M.map,Xe=!!M.matcap,D=!!G,ye=!!M.aoMap,Kt=!!M.lightMap,Vt=!!M.bumpMap,At=!!M.normalMap,Te=!!M.displacementMap,wt=!!M.emissiveMap,Qt=!!M.metalnessMap,Oe=!!M.roughnessMap,Le=M.anisotropy>0,A=M.clearcoat>0,S=M.dispersion>0,V=M.iridescence>0,$=M.sheen>0,tt=M.transmission>0,K=Le&&!!M.anisotropyMap,It=A&&!!M.clearcoatMap,ot=A&&!!M.clearcoatNormalMap,Ct=A&&!!M.clearcoatRoughnessMap,Dt=V&&!!M.iridescenceMap,rt=V&&!!M.iridescenceThicknessMap,dt=$&&!!M.sheenColorMap,Ht=$&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,ft=!!M.specularColorMap,Zt=!!M.specularIntensityMap,U=tt&&!!M.transmissionMap,st=tt&&!!M.thicknessMap,ct=!!M.gradientMap,St=!!M.alphaMap,nt=M.alphaTest>0,J=!!M.alphaHash,Tt=!!M.extensions;let qt=bi;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(qt=n.toneMapping);const xe={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:mt,fragmentShader:Bt,defines:M.defines,customVertexShaderID:bt,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Et,batchingColor:Et&&X._colorsTexture!==null,instancing:zt,instancingColor:zt&&X.instanceColor!==null,instancingMorph:zt&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qr,alphaToCoverage:!!M.alphaToCoverage,map:jt,matcap:Xe,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:H,aoMap:ye,lightMap:Kt,bumpMap:Vt,normalMap:At,displacementMap:d&&Te,emissiveMap:wt,normalMapObjectSpace:At&&M.normalMapType===Dh,normalMapTangentSpace:At&&M.normalMapType===qu,metalnessMap:Qt,roughnessMap:Oe,anisotropy:Le,anisotropyMap:K,clearcoat:A,clearcoatMap:It,clearcoatNormalMap:ot,clearcoatRoughnessMap:Ct,dispersion:S,iridescence:V,iridescenceMap:Dt,iridescenceThicknessMap:rt,sheen:$,sheenColorMap:dt,sheenRoughnessMap:Ht,specularMap:Lt,specularColorMap:ft,specularIntensityMap:Zt,transmission:tt,transmissionMap:U,thicknessMap:st,gradientMap:ct,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:St,alphaTest:nt,alphaHash:J,combine:M.combine,mapUv:jt&&x(M.map.channel),aoMapUv:ye&&x(M.aoMap.channel),lightMapUv:Kt&&x(M.lightMap.channel),bumpMapUv:Vt&&x(M.bumpMap.channel),normalMapUv:At&&x(M.normalMap.channel),displacementMapUv:Te&&x(M.displacementMap.channel),emissiveMapUv:wt&&x(M.emissiveMap.channel),metalnessMapUv:Qt&&x(M.metalnessMap.channel),roughnessMapUv:Oe&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:It&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Lt&&x(M.specularMap.channel),specularColorMapUv:ft&&x(M.specularColorMap.channel),specularIntensityMapUv:Zt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:st&&x(M.thicknessMap.channel),alphaMapUv:St&&x(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(At||Le),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!I.attributes.uv&&(jt||St),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:vt,skinning:X.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Pt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:jt&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===me,decodeVideoTextureEmissive:wt&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===an,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Tt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&M.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function f(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)E.push(P),E.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(g(E,M),y(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function g(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const E=_[M.type];let P;if(E){const N=Hn[E];P=Ed.clone(N.uniforms)}else P=M.uniforms;return P}function w(M,E){let P;for(let N=0,X=u.length;N<X;N++){const O=u[N];if(O.cacheKey===E){P=O,++P.usedTimes;break}}return P===void 0&&(P=new Qg(n,E,M,s),u.push(P)),P}function R(M){if(--M.usedTimes===0){const E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function b(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:w,releaseProgram:R,releaseShaderCache:b,programs:u,dispose:C}}function r_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function s_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Mu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Su(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h,d,p,_,x,m){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:_,renderOrder:h.renderOrder,z:x,group:m},n[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=x,f.group=m),t++,f}function a(h,d,p,_,x,m){const f=o(h,d,p,_,x,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):e.push(f)}function c(h,d,p,_,x,m){const f=o(h,d,p,_,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):e.unshift(f)}function l(h,d){e.length>1&&e.sort(h||s_),i.length>1&&i.sort(d||Mu),r.length>1&&r.sort(d||Mu)}function u(){for(let h=t,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function o_(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Su,n.set(i,[o])):r>=s.length?(o=new Su,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function a_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new oe};break;case"SpotLight":e={position:new z,direction:new z,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function c_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let l_=0;function u_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f_(n){const t=new a_,e=c_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const r=new z,s=new Ee,o=new Ee;function a(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,_=0,x=0,m=0,f=0,g=0,y=0,v=0,w=0,R=0,b=0;l.sort(u_);for(let M=0,E=l.length;M<E;M++){const P=l[M],N=P.color,X=P.intensity,O=P.distance,I=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*X,h+=N.g*X,d+=N.b*X;else if(P.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(P.sh.coefficients[L],X);b++}else if(P.isDirectionalLight){const L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=P.shadow.matrix,g++}i.directional[p]=L,p++}else if(P.isSpotLight){const L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(N).multiplyScalar(X),L.distance=O,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,i.spot[x]=L;const G=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,G.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=G.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=I,v++}x++}else if(P.isRectAreaLight){const L=t.get(P);L.color.copy(N).multiplyScalar(X),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=L,m++}else if(P.isPointLight){const L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){const G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,i.pointShadow[_]=H,i.pointShadowMap[_]=I,i.pointShadowMatrix[_]=P.shadow.matrix,y++}i.point[_]=L,_++}else if(P.isHemisphereLight){const L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(X),L.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[f]=L,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==_||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==g||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,C.directionalLength=p,C.pointLength=_,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=g,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=b,i.version=l_++)}function c(l,u){let h=0,d=0,p=0,_=0,x=0;const m=u.matrixWorldInverse;for(let f=0,g=l.length;f<g;f++){const y=l[f];if(y.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Eu(n){const t=new f_(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function h_(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Eu(n),t.set(r,[a])):s>=o.length?(a=new Eu(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(n,t,e){let i=new Qc;const r=new ne,s=new ne,o=new De,a=new Nd({depthPacking:Ph}),c=new Fd,l={},u=e.maxTextureSize,h={[Di]:an,[an]:Di,[Pn]:Pn},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new _n;_.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ze(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let f=this.type;this.render=function(R,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const M=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ti),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const X=f!==ii&&this.type===ii,O=f===ii&&this.type!==ii;for(let I=0,L=R.length;I<L;I++){const G=R[I],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const Z=H.getFrameExtents();if(r.multiply(Z),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,H.mapSize.y=s.y)),H.map===null||X===!0||O===!0){const at=this.type!==ii?{minFilter:mn,magFilter:mn}:{};H.map!==null&&H.map.dispose(),H.map=new rr(r.x,r.y,at),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const et=H.getViewportCount();for(let at=0;at<et;at++){const Pt=H.getViewport(at);o.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),N.viewport(o),H.updateMatrices(G,at),i=H.getFrustum(),v(b,C,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===ii&&g(H,C),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,E,P)};function g(R,b){const C=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new rr(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,C,d,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,C,p,x,null)}function y(R,b,C,M){let E=null;const P=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)E=P;else if(E=C.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const N=E.uuid,X=b.uuid;let O=l[N];O===void 0&&(O={},l[N]=O);let I=O[X];I===void 0&&(I=E.clone(),O[X]=I,b.addEventListener("dispose",w)),E=I}if(E.visible=b.visible,E.wireframe=b.wireframe,M===ii?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:h[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=n.properties.get(E);N.light=C}return E}function v(R,b,C,M,E){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===ii)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const X=t.update(R),O=R.material;if(Array.isArray(O)){const I=X.groups;for(let L=0,G=I.length;L<G;L++){const H=I[L],Z=O[H.materialIndex];if(Z&&Z.visible){const et=y(R,Z,M,E);R.onBeforeShadow(n,R,b,C,X,et,H),n.renderBufferDirect(C,null,X,et,R,H),R.onAfterShadow(n,R,b,C,X,et,H)}}}else if(O.visible){const I=y(R,O,M,E);R.onBeforeShadow(n,R,b,C,X,I,null),n.renderBufferDirect(C,null,X,I,R,null),R.onAfterShadow(n,R,b,C,X,I,null)}}const N=R.children;for(let X=0,O=N.length;X<O;X++)v(N[X],b,C,M,E)}function w(R){R.target.removeEventListener("dispose",w);for(const C in l){const M=l[C],E=R.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}const g_={[Ga]:Va,[Wa]:Ya,[Xa]:ja,[Gr]:qa,[Va]:Ga,[Ya]:Wa,[ja]:Xa,[qa]:Gr};function __(n,t){function e(){let U=!1;const st=new De;let ct=null;const St=new De(0,0,0,0);return{setMask:function(nt){ct!==nt&&!U&&(n.colorMask(nt,nt,nt,nt),ct=nt)},setLocked:function(nt){U=nt},setClear:function(nt,J,Tt,qt,xe){xe===!0&&(nt*=qt,J*=qt,Tt*=qt),st.set(nt,J,Tt,qt),St.equals(st)===!1&&(n.clearColor(nt,J,Tt,qt),St.copy(st))},reset:function(){U=!1,ct=null,St.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,ct=null,St=null,nt=null;return{setReversed:function(J){if(st!==J){const Tt=t.get("EXT_clip_control");J?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),st=J;const qt=nt;nt=null,this.setClear(qt)}},getReversed:function(){return st},setTest:function(J){J?Q(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(J){ct!==J&&!U&&(n.depthMask(J),ct=J)},setFunc:function(J){if(st&&(J=g_[J]),St!==J){switch(J){case Ga:n.depthFunc(n.NEVER);break;case Va:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case Xa:n.depthFunc(n.EQUAL);break;case qa:n.depthFunc(n.GEQUAL);break;case Ya:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=J}},setLocked:function(J){U=J},setClear:function(J){nt!==J&&(st&&(J=1-J),n.clearDepth(J),nt=J)},reset:function(){U=!1,ct=null,St=null,nt=null,st=!1}}}function r(){let U=!1,st=null,ct=null,St=null,nt=null,J=null,Tt=null,qt=null,xe=null;return{setTest:function(fe){U||(fe?Q(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(fe){st!==fe&&!U&&(n.stencilMask(fe),st=fe)},setFunc:function(fe,$n,zn){(ct!==fe||St!==$n||nt!==zn)&&(n.stencilFunc(fe,$n,zn),ct=fe,St=$n,nt=zn)},setOp:function(fe,$n,zn){(J!==fe||Tt!==$n||qt!==zn)&&(n.stencilOp(fe,$n,zn),J=fe,Tt=$n,qt=zn)},setLocked:function(fe){U=fe},setClear:function(fe){xe!==fe&&(n.clearStencil(fe),xe=fe)},reset:function(){U=!1,st=null,ct=null,St=null,nt=null,J=null,Tt=null,qt=null,xe=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,p=[],_=null,x=!1,m=null,f=null,g=null,y=null,v=null,w=null,R=null,b=new oe(0,0,0),C=0,M=!1,E=null,P=null,N=null,X=null,O=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,G=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),L=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),L=G>=2);let Z=null,et={};const at=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),mt=new De().fromArray(at),Bt=new De().fromArray(Pt);function bt(U,st,ct,St){const nt=new Uint8Array(4),J=n.createTexture();n.bindTexture(U,J),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<ct;Tt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(st+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return J}const W={};W[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Gr),Vt(!1),At(El),Q(n.CULL_FACE),ye(Ti);function Q(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function vt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function zt(U,st){return h[U]!==st?(n.bindFramebuffer(U,st),h[U]=st,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Et(U,st){let ct=p,St=!1;if(U){ct=d.get(st),ct===void 0&&(ct=[],d.set(st,ct));const nt=U.textures;if(ct.length!==nt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Tt=nt.length;J<Tt;J++)ct[J]=n.COLOR_ATTACHMENT0+J;ct.length=nt.length,St=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,St=!0);St&&n.drawBuffers(ct)}function jt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const Xe={[qi]:n.FUNC_ADD,[nh]:n.FUNC_SUBTRACT,[ih]:n.FUNC_REVERSE_SUBTRACT};Xe[rh]=n.MIN,Xe[sh]=n.MAX;const D={[oh]:n.ZERO,[ah]:n.ONE,[ch]:n.SRC_COLOR,[za]:n.SRC_ALPHA,[ph]:n.SRC_ALPHA_SATURATE,[hh]:n.DST_COLOR,[uh]:n.DST_ALPHA,[lh]:n.ONE_MINUS_SRC_COLOR,[Ha]:n.ONE_MINUS_SRC_ALPHA,[dh]:n.ONE_MINUS_DST_COLOR,[fh]:n.ONE_MINUS_DST_ALPHA,[mh]:n.CONSTANT_COLOR,[gh]:n.ONE_MINUS_CONSTANT_COLOR,[_h]:n.CONSTANT_ALPHA,[xh]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(U,st,ct,St,nt,J,Tt,qt,xe,fe){if(U===Ti){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),U!==eh){if(U!==m||fe!==M){if((f!==qi||v!==qi)&&(n.blendEquation(n.FUNC_ADD),f=qi,v=qi),fe)switch(U){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.ONE,n.ONE);break;case Tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}g=null,y=null,w=null,R=null,b.set(0,0,0),C=0,m=U,M=fe}return}nt=nt||st,J=J||ct,Tt=Tt||St,(st!==f||nt!==v)&&(n.blendEquationSeparate(Xe[st],Xe[nt]),f=st,v=nt),(ct!==g||St!==y||J!==w||Tt!==R)&&(n.blendFuncSeparate(D[ct],D[St],D[J],D[Tt]),g=ct,y=St,w=J,R=Tt),(qt.equals(b)===!1||xe!==C)&&(n.blendColor(qt.r,qt.g,qt.b,xe),b.copy(qt),C=xe),m=U,M=!1}function Kt(U,st){U.side===Pn?vt(n.CULL_FACE):Q(n.CULL_FACE);let ct=U.side===an;st&&(ct=!ct),Vt(ct),U.blending===Lr&&U.transparent===!1?ye(Ti):ye(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const St=U.stencilWrite;a.setTest(St),St&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){E!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),E=U)}function At(U){U!==Jf?(Q(n.CULL_FACE),U!==P&&(U===El?n.cullFace(n.BACK):U===Qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),P=U}function Te(U){U!==N&&(L&&n.lineWidth(U),N=U)}function wt(U,st,ct){U?(Q(n.POLYGON_OFFSET_FILL),(X!==st||O!==ct)&&(n.polygonOffset(st,ct),X=st,O=ct)):vt(n.POLYGON_OFFSET_FILL)}function Qt(U){U?Q(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function Oe(U){U===void 0&&(U=n.TEXTURE0+I-1),Z!==U&&(n.activeTexture(U),Z=U)}function Le(U,st,ct){ct===void 0&&(Z===null?ct=n.TEXTURE0+I-1:ct=Z);let St=et[ct];St===void 0&&(St={type:void 0,texture:void 0},et[ct]=St),(St.type!==U||St.texture!==st)&&(Z!==ct&&(n.activeTexture(ct),Z=ct),n.bindTexture(U,st||W[U]),St.type=U,St.texture=st)}function A(){const U=et[Z];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(U){mt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function Ht(U){Bt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Bt.copy(U))}function Lt(U,st){let ct=l.get(st);ct===void 0&&(ct=new WeakMap,l.set(st,ct));let St=ct.get(U);St===void 0&&(St=n.getUniformBlockIndex(st,U.name),ct.set(U,St))}function ft(U,st){const St=l.get(st).get(U);c.get(st)!==St&&(n.uniformBlockBinding(st,St,U.__bindingPointIndex),c.set(st,St))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,et={},h={},d=new WeakMap,p=[],_=null,x=!1,m=null,f=null,g=null,y=null,v=null,w=null,R=null,b=new oe(0,0,0),C=0,M=!1,E=null,P=null,N=null,X=null,O=null,mt.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:vt,bindFramebuffer:zt,drawBuffers:Et,useProgram:jt,setBlending:ye,setMaterial:Kt,setFlipSided:Vt,setCullFace:At,setLineWidth:Te,setPolygonOffset:wt,setScissorTest:Qt,activeTexture:Oe,bindTexture:Le,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:Dt,texImage3D:rt,updateUBOMapping:Lt,uniformBlockBinding:ft,texStorage2D:ot,texStorage3D:Ct,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:K,compressedTexSubImage3D:It,scissor:dt,viewport:Ht,reset:Zt}}function x_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,S){return p?new OffscreenCanvas(A,S):ws("canvas")}function x(A,S,V){let $=1;const tt=Le(A);if((tt.width>V||tt.height>V)&&($=V/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor($*tt.width),It=Math.floor($*tt.height);h===void 0&&(h=_(K,It));const ot=S?_(K,It):h;return ot.width=K,ot.height=It,ot.getContext("2d").drawImage(A,0,0,K,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+It+")."),ot}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,S,V,$,tt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=S;if(S===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),S===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),S===n.RGBA){const It=tt?Ro:le.getTransfer($);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=It===me?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(A,S){let V;return A?S===null||S===ir||S===ys?V=n.DEPTH24_STENCIL8:S===Vn?V=n.DEPTH32F_STENCIL8:S===Es&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ir||S===ys?V=n.DEPTH_COMPONENT24:S===Vn?V=n.DEPTH_COMPONENT32F:S===Es&&(V=n.DEPTH_COMPONENT16),V}function w(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==Gn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){const S=A.target;S.removeEventListener("dispose",R),C(S),S.isVideoTexture&&u.delete(S)}function b(A){const S=A.target;S.removeEventListener("dispose",b),E(S)}function C(A){const S=i.get(A);if(S.__webglInit===void 0)return;const V=A.source,$=d.get(V);if($){const tt=$[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(A),Object.keys($).length===0&&d.delete(V)}i.remove(A)}function M(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const V=A.source,$=d.get(V);delete $[S.__cacheKey],o.memory.textures--}function E(A){const S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let tt=0;tt<S.__webglFramebuffer[$].length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[$][tt]);else n.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)n.deleteFramebuffer(S.__webglFramebuffer[$]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=A.textures;for(let $=0,tt=V.length;$<tt;$++){const K=i.get(V[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(V[$])}i.remove(A)}let P=0;function N(){P=0}function X(){const A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function O(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function I(A,S){const V=i.get(A);if(A.isVideoTexture&&Qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,A,S);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function L(A,S){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){W(V,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function G(A,S){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){W(V,A,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function H(A,S){const V=i.get(A);if(A.version>0&&V.__version!==A.version){Q(V,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}const Z={[Xr]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Za]:n.MIRRORED_REPEAT},et={[mn]:n.NEAREST,[Rh]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},at={[Lh]:n.NEVER,[Bh]:n.ALWAYS,[Uh]:n.LESS,[Yu]:n.LEQUAL,[Ih]:n.EQUAL,[Oh]:n.GEQUAL,[Nh]:n.GREATER,[Fh]:n.NOTEQUAL};function Pt(A,S){if(S.type===Vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Gn||S.magFilter===ia||S.magFilter===Ys||S.magFilter===Zi||S.minFilter===Gn||S.minFilter===ia||S.minFilter===Ys||S.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Z[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Z[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Z[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,et[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==Ys&&S.minFilter!==Zi||S.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function mt(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));const $=S.source;let tt=d.get($);tt===void 0&&(tt={},d.set($,tt));const K=O(S);if(K!==A.__cacheKey){tt[K]===void 0&&(tt[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[K].usedTimes++;const It=tt[A.__cacheKey];It!==void 0&&(tt[A.__cacheKey].usedTimes--,It.usedTimes===0&&M(S)),A.__cacheKey=K,A.__webglTexture=tt[K].texture}return V}function Bt(A,S,V){return Math.floor(Math.floor(A/V)/S)}function bt(A,S,V,$){const K=A.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,$,S.data);else{K.sort((rt,dt)=>rt.start-dt.start);let It=0;for(let rt=1;rt<K.length;rt++){const dt=K[It],Ht=K[rt],Lt=dt.start+dt.count,ft=Bt(Ht.start,S.width,4),Zt=Bt(dt.start,S.width,4);Ht.start<=Lt+1&&ft===Zt&&Bt(Ht.start+Ht.count-1,S.width,4)===ft?dt.count=Math.max(dt.count,Ht.start+Ht.count-dt.start):(++It,K[It]=Ht)}K.length=It+1;const ot=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let rt=0,dt=K.length;rt<dt;rt++){const Ht=K[rt],Lt=Math.floor(Ht.start/4),ft=Math.ceil(Ht.count/4),Zt=Lt%S.width,U=Math.floor(Lt/S.width),st=ft,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Zt,U,st,ct,V,$,S.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function W(A,S,V){let $=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=n.TEXTURE_3D);const tt=mt(A,S),K=S.source;e.bindTexture($,A.__webglTexture,n.TEXTURE0+V);const It=i.get(K);if(K.version!==It.__version||tt===!0){e.activeTexture(n.TEXTURE0+V);const ot=le.getPrimaries(le.workingColorSpace),Ct=S.colorSpace===Si?null:le.getPrimaries(S.colorSpace),Dt=S.colorSpace===Si||ot===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let rt=x(S.image,!1,r.maxTextureSize);rt=Oe(S,rt);const dt=s.convert(S.format,S.colorSpace),Ht=s.convert(S.type);let Lt=y(S.internalFormat,dt,Ht,S.colorSpace,S.isVideoTexture);Pt($,S);let ft;const Zt=S.mipmaps,U=S.isVideoTexture!==!0,st=It.__version===void 0||tt===!0,ct=K.dataReady,St=w(S,rt);if(S.isDepthTexture)Lt=v(S.format===bs,S.type),st&&(U?e.texStorage2D(n.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,rt.width,rt.height,0,dt,Ht,null));else if(S.isDataTexture)if(Zt.length>0){U&&st&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Zt[0].width,Zt[0].height);for(let nt=0,J=Zt.length;nt<J;nt++)ft=Zt[nt],U?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ft.width,ft.height,dt,Ht,ft.data):e.texImage2D(n.TEXTURE_2D,nt,Lt,ft.width,ft.height,0,dt,Ht,ft.data);S.generateMipmaps=!1}else U?(st&&e.texStorage2D(n.TEXTURE_2D,St,Lt,rt.width,rt.height),ct&&bt(S,rt,dt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Lt,rt.width,rt.height,0,dt,Ht,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,Zt[0].width,Zt[0].height,rt.depth);for(let nt=0,J=Zt.length;nt<J;nt++)if(ft=Zt[nt],S.format!==Un)if(dt!==null)if(U){if(ct)if(S.layerUpdates.size>0){const Tt=Jl(ft.width,ft.height,S.format,S.type);for(const qt of S.layerUpdates){const xe=ft.data.subarray(qt*Tt/ft.data.BYTES_PER_ELEMENT,(qt+1)*Tt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,qt,ft.width,ft.height,1,dt,xe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,rt.depth,dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Lt,ft.width,ft.height,rt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,ft.width,ft.height,rt.depth,dt,Ht,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Lt,ft.width,ft.height,rt.depth,0,dt,Ht,ft.data)}else{U&&st&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Zt[0].width,Zt[0].height);for(let nt=0,J=Zt.length;nt<J;nt++)ft=Zt[nt],S.format!==Un?dt!==null?U?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Lt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ft.width,ft.height,dt,Ht,ft.data):e.texImage2D(n.TEXTURE_2D,nt,Lt,ft.width,ft.height,0,dt,Ht,ft.data)}else if(S.isDataArrayTexture)if(U){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,rt.width,rt.height,rt.depth),ct)if(S.layerUpdates.size>0){const nt=Jl(rt.width,rt.height,S.format,S.type);for(const J of S.layerUpdates){const Tt=rt.data.subarray(J*nt/rt.data.BYTES_PER_ELEMENT,(J+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,dt,Ht,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,Ht,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,dt,Ht,rt.data);else if(S.isData3DTexture)U?(st&&e.texStorage3D(n.TEXTURE_3D,St,Lt,rt.width,rt.height,rt.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,Ht,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,dt,Ht,rt.data);else if(S.isFramebufferTexture){if(st)if(U)e.texStorage2D(n.TEXTURE_2D,St,Lt,rt.width,rt.height);else{let nt=rt.width,J=rt.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Lt,nt,J,0,dt,Ht,null),nt>>=1,J>>=1}}else if(Zt.length>0){if(U&&st){const nt=Le(Zt[0]);e.texStorage2D(n.TEXTURE_2D,St,Lt,nt.width,nt.height)}for(let nt=0,J=Zt.length;nt<J;nt++)ft=Zt[nt],U?ct&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,dt,Ht,ft):e.texImage2D(n.TEXTURE_2D,nt,Lt,dt,Ht,ft);S.generateMipmaps=!1}else if(U){if(st){const nt=Le(rt);e.texStorage2D(n.TEXTURE_2D,St,Lt,nt.width,nt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ht,rt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,dt,Ht,rt);m(S)&&f($),It.__version=K.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Q(A,S,V){if(S.image.length!==6)return;const $=mt(A,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);const K=i.get(tt);if(tt.version!==K.__version||$===!0){e.activeTexture(n.TEXTURE0+V);const It=le.getPrimaries(le.workingColorSpace),ot=S.colorSpace===Si?null:le.getPrimaries(S.colorSpace),Ct=S.colorSpace===Si||It===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let J=0;J<6;J++)!Dt&&!rt?dt[J]=x(S.image[J],!0,r.maxCubemapSize):dt[J]=rt?S.image[J].image:S.image[J],dt[J]=Oe(S,dt[J]);const Ht=dt[0],Lt=s.convert(S.format,S.colorSpace),ft=s.convert(S.type),Zt=y(S.internalFormat,Lt,ft,S.colorSpace),U=S.isVideoTexture!==!0,st=K.__version===void 0||$===!0,ct=tt.dataReady;let St=w(S,Ht);Pt(n.TEXTURE_CUBE_MAP,S);let nt;if(Dt){U&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Zt,Ht.width,Ht.height);for(let J=0;J<6;J++){nt=dt[J].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){const qt=nt[Tt];S.format!==Un?Lt!==null?U?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,qt.width,qt.height,Lt,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,Zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,qt.width,qt.height,Lt,ft,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,Zt,qt.width,qt.height,0,Lt,ft,qt.data)}}}else{if(nt=S.mipmaps,U&&st){nt.length>0&&St++;const J=Le(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Zt,J.width,J.height)}for(let J=0;J<6;J++)if(rt){U?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,dt[J].width,dt[J].height,Lt,ft,dt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Zt,dt[J].width,dt[J].height,0,Lt,ft,dt[J].data);for(let Tt=0;Tt<nt.length;Tt++){const xe=nt[Tt].image[J].image;U?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,xe.width,xe.height,Lt,ft,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,Zt,xe.width,xe.height,0,Lt,ft,xe.data)}}else{U?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,ft,dt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Zt,Lt,ft,dt[J]);for(let Tt=0;Tt<nt.length;Tt++){const qt=nt[Tt];U?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,Lt,ft,qt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,Zt,Lt,ft,qt.image[J])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),K.__version=tt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function vt(A,S,V,$,tt,K){const It=s.convert(V.format,V.colorSpace),ot=s.convert(V.type),Ct=y(V.internalFormat,It,ot,V.colorSpace),Dt=i.get(S),rt=i.get(V);if(rt.__renderTarget=S,!Dt.__hasExternalTextures){const dt=Math.max(1,S.width>>K),Ht=Math.max(1,S.height>>K);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,Ct,dt,Ht,S.depth,0,It,ot,null):e.texImage2D(tt,K,Ct,dt,Ht,0,It,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),wt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,tt,rt.__webglTexture,0,Te(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,tt,rt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(A,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const $=S.depthTexture,tt=$&&$.isDepthTexture?$.type:null,K=v(S.stencilBuffer,tt),It=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Te(S);wt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,K,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,K,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,K,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,A)}else{const $=S.textures;for(let tt=0;tt<$.length;tt++){const K=$[tt],It=s.convert(K.format,K.colorSpace),ot=s.convert(K.type),Ct=y(K.internalFormat,It,ot,K.colorSpace),Dt=Te(S);V&&wt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Ct,S.width,S.height):wt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);const tt=$.__webglTexture,K=Te(S);if(S.depthTexture.format===Ts)wt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(S.depthTexture.format===bs)wt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function jt(A){const S=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=$}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const $=A.texture.mipmaps;$&&$.length>0?Et(S.__webglFramebuffer[0],A):Et(S.__webglFramebuffer,A)}else if(V){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=n.createRenderbuffer(),zt(S.__webglDepthbuffer[$],A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,K)}}else{const $=A.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),zt(S.__webglDepthbuffer,A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(A,S,V){const $=i.get(A);S!==void 0&&vt($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&jt(A)}function D(A){const S=A.texture,V=i.get(A),$=i.get(S);A.addEventListener("dispose",b);const tt=A.textures,K=A.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=S.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)V.__webglFramebuffer[ot][Ct]=n.createFramebuffer()}else V.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)V.__webglFramebuffer[ot]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(It)for(let ot=0,Ct=tt.length;ot<Ct;ot++){const Dt=i.get(tt[ot]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&wt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<tt.length;ot++){const Ct=tt[ot];V.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const Dt=s.convert(Ct.format,Ct.colorSpace),rt=s.convert(Ct.type),dt=y(Ct.internalFormat,Dt,rt,Ct.colorSpace,A.isXRRenderTarget===!0),Ht=Te(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)vt(V.__webglFramebuffer[ot][Ct],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct);else vt(V.__webglFramebuffer[ot],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(S)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ot=0,Ct=tt.length;ot<Ct;ot++){const Dt=tt[ot],rt=i.get(Dt);let dt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,rt.__webglTexture),Pt(dt,Dt),vt(V.__webglFramebuffer,A,Dt,n.COLOR_ATTACHMENT0+ot,dt,0),m(Dt)&&f(dt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ot=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Pt(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)vt(V.__webglFramebuffer[Ct],A,S,n.COLOR_ATTACHMENT0,ot,Ct);else vt(V.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,ot,0);m(S)&&f(ot),e.unbindTexture()}A.depthBuffer&&jt(A)}function ye(A){const S=A.textures;for(let V=0,$=S.length;V<$;V++){const tt=S[V];if(m(tt)){const K=g(A),It=i.get(tt).__webglTexture;e.bindTexture(K,It),f(K),e.unbindTexture()}}}const Kt=[],Vt=[];function At(A){if(A.samples>0){if(wt(A)===!1){const S=A.textures,V=A.width,$=A.height;let tt=n.COLOR_BUFFER_BIT;const K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(A),ot=S.length>1;if(ot)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Ct=A.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);const rt=i.get(S[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,tt,n.NEAREST),c===!0&&(Kt.length=0,Vt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Kt.push(K),Vt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Dt]);const rt=i.get(S[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Te(A){return Math.min(r.maxSamples,A.samples)}function wt(A){const S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qt(A){const S=o.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Oe(A,S){const V=A.colorSpace,$=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==qr&&V!==Si&&(le.getTransfer(V)===me?($!==Un||tt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Le(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=N,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=Xe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=wt}function v_(n,t){function e(i,r=Si){let s;const o=le.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===zu)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===Vu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===Un)return n.RGBA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===Xu)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===vo||i===Mo||i===So||i===Eo)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===vo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===vo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Qa||i===tc||i===ec)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===rc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nc||i===ic)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sc||i===oc||i===ac||i===cc||i===lc||i===uc||i===fc||i===hc||i===dc||i===pc||i===mc||i===gc||i===_c||i===xc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===Mc||i===Sc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===vc)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===yc||i===Tc||i===bc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ec)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class E_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new sf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ui({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y_ extends Zr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",m=new E_,f={},g=e.getContextAttributes();let y=null,v=null;const w=[],R=[],b=new ne;let C=null;const M=new En;M.viewport=new De;const E=new En;E.viewport=new De;const P=[M,E],N=new Wd;let X=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=w[W];return Q===void 0&&(Q=new Ta,w[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=w[W];return Q===void 0&&(Q=new Ta,w[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=w[W];return Q===void 0&&(Q=new Ta,w[W]=Q),Q.getHandSpace()};function I(W){const Q=R.indexOf(W.inputSource);if(Q===-1)return;const vt=w[Q];vt!==void 0&&(vt.update(W.inputSource,W.frame,l||o),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",G);for(let W=0;W<w.length;W++){const Q=R[W];Q!==null&&(R[W]=null,w[W].disconnect(Q))}X=null,O=null,m.reset();for(const W in f)delete f[W];t.setRenderTarget(y),p=null,d=null,h=null,r=null,v=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",L),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,zt=null,Et=null;g.depth&&(Et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=g.stencil?bs:Ts,zt=g.stencil?ys:ir);const jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(jt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new rr(d.textureWidth,d.textureHeight,{format:Un,type:Yn,depthTexture:new rf(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new rr(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),bt.setContext(r),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(W){for(let Q=0;Q<W.removed.length;Q++){const vt=W.removed[Q],zt=R.indexOf(vt);zt>=0&&(R[zt]=null,w[zt].disconnect(vt))}for(let Q=0;Q<W.added.length;Q++){const vt=W.added[Q];let zt=R.indexOf(vt);if(zt===-1){for(let jt=0;jt<w.length;jt++)if(jt>=R.length){R.push(vt),zt=jt;break}else if(R[jt]===null){R[jt]=vt,zt=jt;break}if(zt===-1)break}const Et=w[zt];Et&&Et.connect(vt)}}const H=new z,Z=new z;function et(W,Q,vt){H.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(vt.matrixWorld);const zt=H.distanceTo(Z),Et=Q.projectionMatrix.elements,jt=vt.projectionMatrix.elements,Xe=Et[14]/(Et[10]-1),D=Et[14]/(Et[10]+1),ye=(Et[9]+1)/Et[5],Kt=(Et[9]-1)/Et[5],Vt=(Et[8]-1)/Et[0],At=(jt[8]+1)/jt[0],Te=Xe*Vt,wt=Xe*At,Qt=zt/(-Vt+At),Oe=Qt*-Vt;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Oe),W.translateZ(Qt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Et[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Le=Xe+Qt,A=D+Qt,S=Te-Oe,V=wt+(zt-Oe),$=ye*D/A*Le,tt=Kt*D/A*Le;W.projectionMatrix.makePerspective(S,V,$,tt,Le,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function at(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Q=W.near,vt=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),N.near=E.near=M.near=Q,N.far=E.far=M.far=vt,(X!==N.near||O!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),X=N.near,O=N.far),N.layers.mask=W.layers.mask|6,M.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;const zt=W.parent,Et=N.cameras;at(N,zt);for(let jt=0;jt<Et.length;jt++)at(Et[jt],zt);Et.length===2?et(N,M,E):N.projectionMatrix.copy(M.projectionMatrix),Pt(W,N,zt)};function Pt(W,Q,vt){vt===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=As*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return f[W]};let mt=null;function Bt(W,Q){if(u=Q.getViewerPose(l||o),_=Q,u!==null){const vt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let zt=!1;vt.length!==N.cameras.length&&(N.cameras.length=0,zt=!0);for(let D=0;D<vt.length;D++){const ye=vt[D];let Kt=null;if(p!==null)Kt=p.getViewport(ye);else{const At=h.getViewSubImage(d,ye);Kt=At.viewport,D===0&&(t.setRenderTargetTextures(v,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(v))}let Vt=P[D];Vt===void 0&&(Vt=new En,Vt.layers.enable(D),Vt.viewport=new De,P[D]=Vt),Vt.matrix.fromArray(ye.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(ye.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),D===0&&(N.matrix.copy(Vt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),zt===!0&&N.cameras.push(Vt)}const Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const D=h.getDepthInformation(vt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<vt.length;D++){const ye=vt[D].camera;if(ye){let Kt=f[ye];Kt||(Kt=new sf,f[ye]=Kt);const Vt=h.getCameraImage(ye);Kt.sourceTexture=Vt}}}}for(let vt=0;vt<w.length;vt++){const zt=R[vt],Et=w[vt];zt!==null&&Et!==void 0&&Et.update(zt,Q,l||o)}mt&&mt(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),_=null}const bt=new lf;bt.setAnimationLoop(Bt),this.setAnimationLoop=function(W){mt=W},this.dispose=function(){}}}const Vi=new jn,T_=new Ee;function b_(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,tf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,g,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,g,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===an&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===an&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const g=t.get(f),y=g.envMap,v=g.envMapRotation;y&&(m.envMap.value=y,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Vi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,g,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*g,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,g){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const g=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function A_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,y){const v=y.program;i.uniformBlockBinding(g,v)}function l(g,y){let v=r[g.id];v===void 0&&(_(g),v=u(g),r[g.id]=v,g.addEventListener("dispose",m));const w=y.program;i.updateUBOMapping(g,w);const R=t.render.frame;s[g.id]!==R&&(d(g),s[g.id]=R)}function u(g){const y=h();g.__bindingPointIndex=y;const v=n.createBuffer(),w=g.__size,R=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function h(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const y=r[g.id],v=g.uniforms,w=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,b=v.length;R<b;R++){const C=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,E=C.length;M<E;M++){const P=C[M];if(p(P,R,M,w)===!0){const N=P.__offset,X=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let I=0;I<X.length;I++){const L=X[I],G=x(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,N+O,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,O),O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(g,y,v,w){const R=g.value,b=y+"_"+v;if(w[b]===void 0)return typeof R=="number"||typeof R=="boolean"?w[b]=R:w[b]=R.clone(),!0;{const C=w[b];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return w[b]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function _(g){const y=g.uniforms;let v=0;const w=16;for(let b=0,C=y.length;b<C;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let E=0,P=M.length;E<P;E++){const N=M[E],X=Array.isArray(N.value)?N.value:[N.value];for(let O=0,I=X.length;O<I;O++){const L=X[O],G=x(L),H=v%w,Z=H%G.boundary,et=H+Z;v+=Z,et!==0&&w-et<G.storage&&(v+=w-et),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=G.storage}}}const R=v%w;return R>0&&(v+=w-R),g.__size=v,g.__cache={},this}function x(g){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function m(g){const y=g.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const g in r)n.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}class w_{constructor(t={}){const{canvas:e=ed(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const g=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=nn;let R=0,b=0,C=null,M=-1,E=null;const P=new De,N=new De;let X=null;const O=new oe(0);let I=0,L=e.width,G=e.height,H=1,Z=null,et=null;const at=new De(0,0,L,G),Pt=new De(0,0,L,G);let mt=!1;const Bt=new Qc;let bt=!1,W=!1;const Q=new Ee,vt=new z,zt=new De,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Xe(){return C===null?H:1}let D=i;function ye(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){const B="webgl2";if(D=ye(B,T),D===null)throw ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Kt,Vt,At,Te,wt,Qt,Oe,Le,A,S,V,$,tt,K,It,ot,Ct,Dt,rt,dt,Ht,Lt,ft,Zt;function U(){Kt=new O0(D),Kt.init(),Lt=new v_(D,Kt),Vt=new P0(D,Kt,t,Lt),At=new __(D,Kt),Vt.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),Te=new z0(D),wt=new r_,Qt=new x_(D,Kt,At,wt,Vt,Lt,Te),Oe=new L0(v),Le=new F0(v),A=new qd(D),ft=new R0(D,A),S=new B0(D,A,Te,ft),V=new G0(D,S,A,Te),rt=new H0(D,Vt,Qt),ot=new D0(wt),$=new i_(v,Oe,Le,Kt,Vt,ft,ot),tt=new b_(v,wt),K=new o_,It=new h_(Kt),Dt=new w0(v,Oe,Le,At,V,p,c),Ct=new m_(v,V,Vt),Zt=new A_(D,Te,Vt,At),dt=new C0(D,Kt,Te),Ht=new k0(D,Kt,Te),Te.programs=$.programs,v.capabilities=Vt,v.extensions=Kt,v.properties=wt,v.renderLists=K,v.shadowMap=Ct,v.state=At,v.info=Te}U();const st=new y_(v,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(L,G,!1))},this.getSize=function(T){return T.set(L,G)},this.setSize=function(T,B,q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=T,G=B,e.width=Math.floor(T*H),e.height=Math.floor(B*H),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(L*H,G*H).floor()},this.setDrawingBufferSize=function(T,B,q){L=T,G=B,H=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,B,q,Y){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,B,q,Y),At.viewport(P.copy(at).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,B,q,Y){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,B,q,Y),At.scissor(N.copy(Pt).multiplyScalar(H).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(T){At.setScissorTest(mt=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let k=!1;if(C!==null){const it=C.texture.format;k=it===Kc||it===jc||it===Yc}if(k){const it=C.texture.type,ht=it===Yn||it===ir||it===Es||it===ys||it===Wc||it===Xc,yt=Dt.getClearColor(),_t=Dt.getClearAlpha(),kt=yt.r,Wt=yt.g,Ft=yt.b;ht?(_[0]=kt,_[1]=Wt,_[2]=Ft,_[3]=_t,D.clearBufferuiv(D.COLOR,0,_)):(x[0]=kt,x[1]=Wt,x[2]=Ft,x[3]=_t,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Dt.dispose(),K.dispose(),It.dispose(),wt.dispose(),Oe.dispose(),Le.dispose(),V.dispose(),ft.dispose(),Zt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",zn),st.removeEventListener("sessionend",gl),Fi.stop()};function ct(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=Te.autoReset,B=Ct.enabled,q=Ct.autoUpdate,Y=Ct.needsUpdate,k=Ct.type;U(),Te.autoReset=T,Ct.enabled=B,Ct.autoUpdate=q,Ct.needsUpdate=Y,Ct.type=k}function nt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){const B=T.target;B.removeEventListener("dispose",J),Tt(B)}function Tt(T){qt(T),wt.remove(T)}function qt(T){const B=wt.get(T).programs;B!==void 0&&(B.forEach(function(q){$.releaseProgram(q)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,k,it){B===null&&(B=Et);const ht=k.isMesh&&k.matrixWorld.determinant()<0,yt=Vf(T,B,q,Y,k);At.setMaterial(Y,ht);let _t=q.index,kt=1;if(Y.wireframe===!0){if(_t=S.getWireframeAttribute(q),_t===void 0)return;kt=2}const Wt=q.drawRange,Ft=q.attributes.position;let ie=Wt.start*kt,pe=(Wt.start+Wt.count)*kt;it!==null&&(ie=Math.max(ie,it.start*kt),pe=Math.min(pe,(it.start+it.count)*kt)),_t!==null?(ie=Math.max(ie,0),pe=Math.min(pe,_t.count)):Ft!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,Ft.count));const Ce=pe-ie;if(Ce<0||Ce===1/0)return;ft.setup(k,Y,yt,q,_t);let Me,ge=dt;if(_t!==null&&(Me=A.get(_t),ge=Ht,ge.setIndex(Me)),k.isMesh)Y.wireframe===!0?(At.setLineWidth(Y.wireframeLinewidth*Xe()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(k.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),At.setLineWidth(Ot*Xe()),k.isLineSegments?ge.setMode(D.LINES):k.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else k.isPoints?ge.setMode(D.POINTS):k.isSprite&&ge.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ge.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ot=k._multiDrawStarts,be=k._multiDrawCounts,ce=k._multiDrawCount,ln=_t?A.get(_t).bytesPerElement:1,cr=wt.get(Y).currentProgram.getUniforms();for(let un=0;un<ce;un++)cr.setValue(D,"_gl_DrawID",un),ge.render(Ot[un]/ln,be[un])}else if(k.isInstancedMesh)ge.renderInstances(ie,Ce,k.count);else if(q.isInstancedBufferGeometry){const Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,be=Math.min(q.instanceCount,Ot);ge.renderInstances(ie,Ce,be)}else ge.render(ie,Ce)};function xe(T,B,q){T.transparent===!0&&T.side===Pn&&T.forceSinglePass===!1?(T.side=an,T.needsUpdate=!0,Xs(T,B,q),T.side=Di,T.needsUpdate=!0,Xs(T,B,q),T.side=Pn):Xs(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),f=It.get(q),f.init(B),y.push(f),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),T!==q&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const it=k.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){const yt=it[ht];xe(yt,q,k),Y.add(yt)}else xe(it,q,k),Y.add(it)}),f=y.pop(),Y},this.compileAsync=function(T,B,q=null){const Y=this.compile(T,B,q);return new Promise(k=>{function it(){if(Y.forEach(function(ht){wt.get(ht).currentProgram.isReady()&&Y.delete(ht)}),Y.size===0){k(T);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let fe=null;function $n(T){fe&&fe(T)}function zn(){Fi.stop()}function gl(){Fi.start()}const Fi=new lf;Fi.setAnimationLoop($n),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(T){fe=T,st.setAnimationLoop(T),T===null?Fi.stop():Fi.start()},st.addEventListener("sessionstart",zn),st.addEventListener("sessionend",gl),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,C),f=It.get(T,y.length),f.init(B),y.push(f),Q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Bt.setFromProjectionMatrix(Q,Wn,B.reversedDepth),W=this.localClippingEnabled,bt=ot.init(this.clippingPlanes,W),m=K.get(T,g.length),m.init(),g.push(m),st.enabled===!0&&st.isPresenting===!0){const it=v.xr.getDepthSensingMesh();it!==null&&ea(it,B,-1/0,v.sortObjects)}ea(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,et),jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,jt&&Dt.addToRenderList(m,T),this.info.render.frame++,bt===!0&&ot.beginShadows();const q=f.state.shadowsArray;Ct.render(q,T,B),bt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,k=m.transmissive;if(f.setupLights(),B.isArrayCamera){const it=B.cameras;if(k.length>0)for(let ht=0,yt=it.length;ht<yt;ht++){const _t=it[ht];xl(Y,k,T,_t)}jt&&Dt.render(T);for(let ht=0,yt=it.length;ht<yt;ht++){const _t=it[ht];_l(m,T,_t,_t.viewport)}}else k.length>0&&xl(Y,k,T,B),jt&&Dt.render(T),_l(m,T,B);C!==null&&b===0&&(Qt.updateMultisampleRenderTarget(C),Qt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,B),ft.resetDefaultState(),M=-1,E=null,y.pop(),y.length>0?(f=y[y.length-1],bt===!0&&ot.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function ea(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Bt.intersectsSprite(T)){Y&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);const ht=V.update(T),yt=T.material;yt.visible&&m.push(T,ht,yt,q,zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Bt.intersectsObject(T))){const ht=V.update(T),yt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),zt.copy(ht.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(yt)){const _t=ht.groups;for(let kt=0,Wt=_t.length;kt<Wt;kt++){const Ft=_t[kt],ie=yt[Ft.materialIndex];ie&&ie.visible&&m.push(T,ht,ie,q,zt.z,Ft)}}else yt.visible&&m.push(T,ht,yt,q,zt.z,null)}}const it=T.children;for(let ht=0,yt=it.length;ht<yt;ht++)ea(it[ht],B,q,Y)}function _l(T,B,q,Y){const k=T.opaque,it=T.transmissive,ht=T.transparent;f.setupLightsView(q),bt===!0&&ot.setGlobalState(v.clippingPlanes,q),Y&&At.viewport(P.copy(Y)),k.length>0&&Ws(k,B,q),it.length>0&&Ws(it,B,q),ht.length>0&&Ws(ht,B,q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function xl(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new rr(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Fs:Yn,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const it=f.state.transmissionRenderTarget[Y.id],ht=Y.viewport||P;it.setSize(ht.z*v.transmissionResolutionScale,ht.w*v.transmissionResolutionScale);const yt=v.getRenderTarget(),_t=v.getActiveCubeFace(),kt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(O),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Dt.render(q);const Wt=v.toneMapping;v.toneMapping=bi;const Ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),bt===!0&&ot.setGlobalState(v.clippingPlanes,Y),Ws(T,q,Y),Qt.updateMultisampleRenderTarget(it),Qt.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let pe=0,Ce=B.length;pe<Ce;pe++){const Me=B[pe],ge=Me.object,Ot=Me.geometry,be=Me.material,ce=Me.group;if(be.side===Pn&&ge.layers.test(Y.layers)){const ln=be.side;be.side=an,be.needsUpdate=!0,vl(ge,q,Y,Ot,be,ce),be.side=ln,be.needsUpdate=!0,ie=!0}}ie===!0&&(Qt.updateMultisampleRenderTarget(it),Qt.updateRenderTargetMipmap(it))}v.setRenderTarget(yt,_t,kt),v.setClearColor(O,I),Ft!==void 0&&(Y.viewport=Ft),v.toneMapping=Wt}function Ws(T,B,q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,it=T.length;k<it;k++){const ht=T[k],yt=ht.object,_t=ht.geometry,kt=ht.group;let Wt=ht.material;Wt.allowOverride===!0&&Y!==null&&(Wt=Y),yt.layers.test(q.layers)&&vl(yt,B,q,_t,Wt,kt)}}function vl(T,B,q,Y,k,it){T.onBeforeRender(v,B,q,Y,k,it),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,B,q,Y,T,it),k.transparent===!0&&k.side===Pn&&k.forceSinglePass===!1?(k.side=an,k.needsUpdate=!0,v.renderBufferDirect(q,B,Y,k,T,it),k.side=Di,k.needsUpdate=!0,v.renderBufferDirect(q,B,Y,k,T,it),k.side=Pn):v.renderBufferDirect(q,B,Y,k,T,it),T.onAfterRender(v,B,q,Y,k,it)}function Xs(T,B,q){B.isScene!==!0&&(B=Et);const Y=wt.get(T),k=f.state.lights,it=f.state.shadowsArray,ht=k.state.version,yt=$.getParameters(T,k.state,it,B,q),_t=$.getProgramCacheKey(yt);let kt=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?Le:Oe).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",J),kt=new Map,Y.programs=kt);let Wt=kt.get(_t);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===ht)return Sl(T,yt),Wt}else yt.uniforms=$.getUniforms(T),T.onBeforeCompile(yt,v),Wt=$.acquireProgram(yt,_t),kt.set(_t,Wt),Y.uniforms=yt.uniforms;const Ft=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Sl(T,yt),Y.needsLights=Xf(T),Y.lightsStateVersion=ht,Y.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMap.value=k.state.directionalShadowMap,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotShadowMap.value=k.state.spotShadowMap,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMap.value=k.state.pointShadowMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function Ml(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=yo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Sl(T,B){const q=wt.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Vf(T,B,q,Y,k){B.isScene!==!0&&(B=Et),Qt.resetTextureUnits();const it=B.fog,ht=Y.isMeshStandardMaterial?B.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qr,_t=(Y.isMeshStandardMaterial?Le:Oe).get(Y.envMap||ht),kt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color;let Ce=bi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=v.toneMapping);const Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=Me!==void 0?Me.length:0,Ot=wt.get(Y),be=f.state.lights;if(bt===!0&&(W===!0||T!==E)){const Qe=T===E&&Y.id===M;ot.setState(Y,T,Qe)}let ce=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==be.state.version||Ot.outputColorSpace!==yt||k.isBatchedMesh&&Ot.batching===!1||!k.isBatchedMesh&&Ot.batching===!0||k.isBatchedMesh&&Ot.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ot.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ot.instancing===!1||!k.isInstancedMesh&&Ot.instancing===!0||k.isSkinnedMesh&&Ot.skinning===!1||!k.isSkinnedMesh&&Ot.skinning===!0||k.isInstancedMesh&&Ot.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ot.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ot.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ot.instancingMorph===!1&&k.morphTexture!==null||Ot.envMap!==_t||Y.fog===!0&&Ot.fog!==it||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ot.numPlanes||Ot.numIntersection!==ot.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Ft||Ot.morphNormals!==ie||Ot.morphColors!==pe||Ot.toneMapping!==Ce||Ot.morphTargetsCount!==ge)&&(ce=!0):(ce=!0,Ot.__version=Y.version);let ln=Ot.currentProgram;ce===!0&&(ln=Xs(Y,B,k));let cr=!1,un=!1,ns=!1;const Ae=ln.getUniforms(),vn=Ot.uniforms;if(At.useProgram(ln.program)&&(cr=!0,un=!0,ns=!0),Y.id!==M&&(M=Y.id,un=!0),cr||E!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(D,"projectionMatrix",T.projectionMatrix),Ae.setValue(D,"viewMatrix",T.matrixWorldInverse);const cn=Ae.map.cameraPosition;cn!==void 0&&cn.setValue(D,vt.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,un=!0,ns=!0)}if(k.isSkinnedMesh){Ae.setOptional(D,k,"bindMatrix"),Ae.setOptional(D,k,"bindMatrixInverse");const Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ae.setValue(D,"boneTexture",Qe.boneTexture,Qt))}k.isBatchedMesh&&(Ae.setOptional(D,k,"batchingTexture"),Ae.setValue(D,"batchingTexture",k._matricesTexture,Qt),Ae.setOptional(D,k,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",k._indirectTexture,Qt),Ae.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",k._colorsTexture,Qt));const Mn=q.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&rt.update(k,q,ln),(un||Ot.receiveShadow!==k.receiveShadow)&&(Ot.receiveShadow=k.receiveShadow,Ae.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(vn.envMap.value=_t,vn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),un&&(Ae.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Wf(vn,ns),it&&Y.fog===!0&&tt.refreshFogUniforms(vn,it),tt.refreshMaterialUniforms(vn,Y,H,G,f.state.transmissionRenderTarget[T.id]),yo.upload(D,Ml(Ot),vn,Qt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(yo.upload(D,Ml(Ot),vn,Qt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(D,"center",k.center),Ae.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(D,"normalMatrix",k.normalMatrix),Ae.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Qe=Y.uniformsGroups;for(let cn=0,na=Qe.length;cn<na;cn++){const Oi=Qe[cn];Zt.update(Oi,ln),Zt.bind(Oi,ln)}}return ln}function Wf(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Xf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,q){const Y=wt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),wt.get(T.texture).__webglTexture=B,wt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const q=wt.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const qf=D.createFramebuffer();this.setRenderTarget=function(T,B=0,q=0){C=T,R=B,b=q;let Y=!0,k=null,it=!1,ht=!1;if(T){const _t=wt.get(T);if(_t.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(_t.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Qt.rebindTextures(T,wt.get(T.texture).__webglTexture,wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ft=T.depthTexture;if(_t.__boundDepthTexture!==Ft){if(Ft!==null&&wt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}const kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ht=!0);const Wt=wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?k=Wt[B][q]:k=Wt[B],it=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?k=wt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[q]:k=Wt,P.copy(T.viewport),N.copy(T.scissor),X=T.scissorTest}else P.copy(at).multiplyScalar(H).floor(),N.copy(Pt).multiplyScalar(H).floor(),X=mt;if(q!==0&&(k=qf),At.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&At.drawBuffers(T,k),At.viewport(P),At.scissor(N),At.setScissorTest(X),it){const _t=wt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,q)}else if(ht){const _t=B;for(let kt=0;kt<T.textures.length;kt++){const Wt=wt.get(T.textures[kt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+kt,Wt.__webglTexture,q,_t)}}else if(T!==null&&q!==0){const _t=wt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(T,B,q,Y,k,it,ht,yt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){At.bindFramebuffer(D.FRAMEBUFFER,_t);try{const kt=T.textures[yt],Wt=kt.format,Ft=kt.type;if(!Vt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(B,q,Y,k,Lt.convert(Wt),Lt.convert(Ft),it))}finally{const kt=C!==null?wt.get(C).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,k,it,ht,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t)if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-k){At.bindFramebuffer(D.FRAMEBUFFER,_t);const kt=T.textures[yt],Wt=kt.format,Ft=kt.type;if(!Vt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(B,q,Y,k,Lt.convert(Wt),Lt.convert(Ft),0);const pe=C!==null?wt.get(C).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,pe);const Ce=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nd(D,Ce,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(ie),D.deleteSync(Ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,q=0){const Y=Math.pow(2,-q),k=Math.floor(T.image.width*Y),it=Math.floor(T.image.height*Y),ht=B!==null?B.x:0,yt=B!==null?B.y:0;Qt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,ht,yt,k,it),At.unbindTexture()};const Yf=D.createFramebuffer(),jf=D.createFramebuffer();this.copyTextureToTexture=function(T,B,q=null,Y=null,k=0,it=null){it===null&&(k!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=k,k=0):it=0);let ht,yt,_t,kt,Wt,Ft,ie,pe,Ce;const Me=T.isCompressedTexture?T.mipmaps[it]:T.image;if(q!==null)ht=q.max.x-q.min.x,yt=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,kt=q.min.x,Wt=q.min.y,Ft=q.isBox3?q.min.z:0;else{const Mn=Math.pow(2,-k);ht=Math.floor(Me.width*Mn),yt=Math.floor(Me.height*Mn),T.isDataArrayTexture?_t=Me.depth:T.isData3DTexture?_t=Math.floor(Me.depth*Mn):_t=1,kt=0,Wt=0,Ft=0}Y!==null?(ie=Y.x,pe=Y.y,Ce=Y.z):(ie=0,pe=0,Ce=0);const ge=Lt.convert(B.format),Ot=Lt.convert(B.type);let be;B.isData3DTexture?(Qt.setTexture3D(B,0),be=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qt.setTexture2DArray(B,0),be=D.TEXTURE_2D_ARRAY):(Qt.setTexture2D(B,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const ce=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),cr=D.getParameter(D.UNPACK_SKIP_PIXELS),un=D.getParameter(D.UNPACK_SKIP_ROWS),ns=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);const Ae=T.isDataArrayTexture||T.isData3DTexture,vn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Mn=wt.get(T),Qe=wt.get(B),cn=wt.get(Mn.__renderTarget),na=wt.get(Qe.__renderTarget);At.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let Oi=0;Oi<_t;Oi++)Ae&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(T).__webglTexture,k,Ft+Oi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(B).__webglTexture,it,Ce+Oi)),D.blitFramebuffer(kt,Wt,ht,yt,ie,pe,ht,yt,D.DEPTH_BUFFER_BIT,D.NEAREST);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||wt.has(T)){const Mn=wt.get(T),Qe=wt.get(B);At.bindFramebuffer(D.READ_FRAMEBUFFER,Yf),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,jf);for(let cn=0;cn<_t;cn++)Ae?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mn.__webglTexture,k,Ft+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mn.__webglTexture,k),vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,it,Ce+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,it),k!==0?D.blitFramebuffer(kt,Wt,ht,yt,ie,pe,ht,yt,D.COLOR_BUFFER_BIT,D.NEAREST):vn?D.copyTexSubImage3D(be,it,ie,pe,Ce+cn,kt,Wt,ht,yt):D.copyTexSubImage2D(be,it,ie,pe,kt,Wt,ht,yt);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(be,it,ie,pe,Ce,ht,yt,_t,ge,Ot,Me.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(be,it,ie,pe,Ce,ht,yt,_t,ge,Me.data):D.texSubImage3D(be,it,ie,pe,Ce,ht,yt,_t,ge,Ot,Me):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,ie,pe,ht,yt,ge,Ot,Me.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,ie,pe,Me.width,Me.height,ge,Me.data):D.texSubImage2D(D.TEXTURE_2D,it,ie,pe,ht,yt,ge,Ot,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,cr),D.pixelStorei(D.UNPACK_SKIP_ROWS,un),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ns),it===0&&B.generateMipmaps&&D.generateMipmap(be),At.unbindTexture()},this.initRenderTarget=function(T){wt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){R=0,b=0,C=null,At.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const he={x:35.25,z:85.8},Po=[["손중령",-.53,-1.03,Math.PI,5793345],["이 변",.55,-1.03,Math.PI,16251647],["이 팀장",-1.55,.12,-1.95,6868735],["김 부장",1.55,.12,1.95,5283801]],yu=3e3;class R_{constructor(){qs(this,"phase","idle");qs(this,"soberAt",0);qs(this,"armed",!0)}get drinking(){return this.phase==="drink"}sway(t){const e=this.soberAt-t,i=(yu-e)/1e3;return i<=0||e<=0?0:Math.min(1,i*3,e/650)*(.76*Math.sin(i*3.4)+.24*Math.sin(i*5.1))}sip(t){const e=(t-this.since)/1e3,i=r=>{const s=Math.min(1,Math.max(0,r));return s*s*(3-2*s)};return{lift:i(e/.65)-i((e-1.53)/.65),tip:i((e-.55)/.5)-i((e-1.35)/.36)}}get active(){return this.phase!=="idle"}get text(){return{ask:"아이고~ 막걸리 한잔 하이소",decline:"그럼 갈길 가이소~",serve:"막걸리 한 잔을 받았다!"}[this.phase]}answer(t,e){this.phase!=="ask"||![0,1].includes(t)||(this.phase=t===0?"serve":"decline",this.since=e)}update(t,e,i,r){const s=Math.hypot(e-he.x,i-he.z);this.active?this.phase==="serve"&&t-this.since>=2250?(this.phase="drink",this.since=t):this.drinking&&t-this.since>=2250?(this.phase="idle",this.soberAt=t+yu):this.phase==="decline"&&t-this.since>=1700&&(this.phase="idle"):(s>4.7&&(this.armed=!0),r&&this.armed&&s<3.55&&(this.phase="ask",this.since=t,this.armed=!1))}}function C_(n,t){const e=new Qr(.5,.5,1,20);function i(c,l,u,...h){n(he.x+c,l,he.z+u,...h)}function r(c,l,u,h,d,p){i(c,l,u,h,d,h,p,0,e)}const s=9851437,o=16774355,a=2569541;for(const[,c,l]of Po)r(c,.45,l,.58,.11,12992819),r(c,.24,l,.42,.4,9969942);for(const c of[-1,1])for(const l of[-1,1])i(c*.99,.42,l*.53,.11,.84,.11,a);i(0,.77,0,2.34,.13,1.42,s);for(let c=-3;c<=3;c++)i(0,.85,c*.2,2.4,.06,.195,c%2?11826757:13207889);r(0,.906,.08,.95,.052,o),r(0,.946,.08,.83,.051,14917949);for(let c=0;c<35;c++){const l=c*2.4,u=.33*Math.sqrt(c/35);i(Math.cos(l)*u,.976,Math.sin(l)*u+.08,.105,.012,.035,[4223787,16444293,11617317,7972675][c%4])}for(const c of[-1,1]){r(.67*c,.916,.2,.23,.07,o),r(.67*c,.956,.2,.19,.013,5251092);for(let l=0;l<2;l++)i(.76*c,.894,.57+l*.04,.49,.022,.016,12173765);r(.96*c,1.072,-.41,.17,.37,1214808),r(.96*c,1.09,-.41,.175,.21,o),r(.96*c,1.31,-.41,.078,.14,1214808),r(.96*c,1.38,-.41,.083,.047,16382177),r(.99*c,.928,.07,.2,.12,14920777),r(.99*c,.995,.07,.18,.015,o)}r(.52,.93,-.5,.21,.12,14920777),r(.52,1,-.5,.18,.015,o),t(he.x,.751,he.z+.717,1.74,.23,"파전  ·  막걸리","#562a19","#fff0ac")}function P_(n){const t=new ve,e=new ve,i=15840903,r=1515830,s=1395900,o=16251647;function a(c,l,u,h,d,p,_,x=0){e.position.set(c,l,u),e.rotation.set(0,0,x),e.scale.set(h,d,p),e.updateMatrix(),n(e.matrix.premultiply(t.matrix),_)}return(c,l)=>{const u=c.phase==="serve",h=(l-c.since)/1e3,d=u?Math.sin(Math.PI*Math.min(1,h/1.75)):0;for(const[f,[,g,y,v,w]]of Po.entries()){const R=f===0?d*.24:0;t.position.set(he.x+g,0,he.z+y+R),t.rotation.y=v,t.updateMatrix();const b=f===0?3160355:f===1?s:r;a(0,.91,0,.58,.65,.38,w),a(0,1.48,0,.55,.54,.53,i),a(0,1.74,0,.59,.18,.57,r),a(0,1.54,.23,.59,.34,.13,r);const C=f===0&&(c.phase==="ask"&&h<.78||c.phase==="decline"&&h<.65);a(0,1.34,-.274,.12,C?.05+.025*Math.sin(25*h):.027,.02,r);for(const M of[-1,1]){a(.14*M,.58,-.13,.25,.22,.56,b),a(.14*M,.33,-.32,.23,.49,.23,b),a(.14*M,.12,-.4,.25,.18,.39,r),a(.118*M,1.51,-.274,.055,.066,.018,r),a(.36*M,1.04,0,.17,.32,.28,w);const E=f===0&&M===-1;if(a(.36*M,.99+(E?.15*d:0),-.2-(E?.15*d:0),.15,.15,.48+(E?.28*d:0),i),a(.36*M,1.12,0,.19,.065,.29,b),f===2){for(const P of[-1,1])a(M*.135,1.505+P*.075,-.298,.22,.028,.03,r);for(const P of[-1,1])a(M*.135+.1*P,1.505,-.298,.025,.16,.03,r)}}if(f<2&&(a(0,1.84,0,.62,.19,.62,f?s:w),a(0,1.785,-.32,.61,.055,.29,f?s:b),a(0,1.85,-.319,.1,.077,.02,f?o:16764760)),f===0){for(let M=0;M<10;M++)a((M%3-1)*.17,.69+M%5*.105,-.197,.13,.089,.019,M%2?3489581:9998950);a(0,1.146,-.216,.11,.053,.021,16764760)}else if(f===1){for(let M=-2;M<=2;M++)a(M*.106,.9,-.195,.009,.59,.015,s);a(0,1.03,-.205,.48,.12,.022,s)}else a(0,1.2,0,.67,.14,.46,b),a(0,1.2,-.237,.64,.044,.017,o),a(.17,.97,-.227,.127,.47,.081,b),f===2&&a(0,1.53,-.301,.081,.03,.026,r)}if(c.drinking)return;t.position.set(he.x,0,he.z),t.rotation.y=0,t.updateMatrix();const p=u?Math.min(1,Math.max(0,(h-.65)/.88)):0,_=-.17+.53*p,x=-.56+d*.47+1.94*p,m=1.07+.32*d+.31*p;p>0&&(a(_,m-.163,x+.16,.27,.21,.57,i),a(_+.05,m-.31,x+.7,.34,.32,.67,6735871)),a(_,m,x,.24,.135,.24,15973202),a(_,m+.054,x,.295,.055,.295,16765036),a(_,m+.084,x,.25,.01,.25,16774619)}}const{PI:je,sin:ke,cos:tr,abs:wc}=Math,Ai=n=>Math.max(0,Math.min(1,n)),Ke=n=>Ai(n)**2*(3-2*Ai(n)),Ji=(n,t,e)=>n+(t-n)*e,D_=.06,Do=.145,wi=D_+Do,Ia=6,pf=2.1,ni=.62,_o=40,Na=51.08,Tu=54.13,bu=[[2.18,1,1.28],[-2.54,1,1.6],[-2.18,-1,1.28],[2.72,1,.81],[-2.68,-1,1.94],[2.18,1,1.28],[2.42,-1,1],[-2.18,-1,1.28]],jr=(n,t,e,i)=>Ke((n-t)/(e-t))-Ke((n-e)/(i-e));function To(n){return-.6*jr(n,-.38,-.19,-.06)+jr(n,-.15,.05,.37)}function Au(n,t,e){for(let i=0;i<5;i++){const r=(t+Math.sqrt(t*t+19.62*(n-wi)))/9.81;if(e<=r)return n+t*e-4.905*e*e;e-=r,t=(9.81*r-t)*.46,n=wi}return wi}function L_(n,t){const e=n%Ia,i=e-pf,[r,s,o]=t?[t.target*2.18,t.choice??(t.target===0?1:0),t.target===0?1.1:1.28]:bu[Math.floor(n/Ia)%bu.length],a=t?t.target===t.choice:wc(r-s*2.18)<.3&&wc(o-1.28)<.29,c=a?ni:ni*(Tu-_o)/(Na-_o),l=i-c;let u;if(i<0){const g=t?1:Ai((e-.55)/1.35);u={x:9*(1-g)*(1-.25*g),y:wi,z:_o}}else if(l<=0){const g=i/ni;u={x:r*g,y:Ji(wi,o,g)+4.905*i*(ni-i),z:Ji(_o,Na,g)}}else{const g=(1-Math.exp(-l*1.65))/1.65,y=Ji(wi,o,c/ni)+4.905*c*(ni-c);u=a?{x:r+(s||.3)*10*g,y:Au(o,2.25,l),z:Na-7*g}:{x:r*c/ni,y:Au(y,.24,l),z:Tu-2.4*g}}u.scale=Ke(e/.16)*Ke((Ia-e)/.3);const h=Ke((i-.14)/(ni-.14)),d=Ke((i-ni)/.37),p=Ke((i-1.38)/1.44),_=h*(1-Ke((i-1.27)/.65)),x=jr(i,-1.5,-.28,.34),m=s*(1.15*h+.42*d)*(1-Ke((i-1.28)/.75)),f={x:Ji(.45*ke(e*je*5/6),s*.98,h)*(1-p),z:51.55,hip:.89-.14*x+.17*h-.59*d+.42*Ke((i-1.3)/.78),roll:m,reach:_,dir:s,ready:x,step:ke(e*je*3)*(.2*(1-h)+.48*jr(i,1.92,2.4,2.83))};return t&&s===0&&(f.x=0,f.hip=.88-.11*x,f.step=0,f.reach=0,f.cover=_),{t:e,dt:i,ball:u,keeper:f,saved:a,age:l}}function U_(n){const e=je*3.4;let i=n%(72+2*e);return i<36?{x:i-18,z:-34-3.4,yaw:-je/2}:(i-=36,i<e?{x:18+3.4*ke(i/3.4),z:-34-3.4*tr(i/3.4),yaw:-je/2-i/3.4}:(i-=e,i<36?{x:18-i,z:-34+3.4,yaw:je/2}:(i=(i-36)/3.4,{x:-18-3.4*ke(i),z:-34+3.4*tr(i),yaw:je/2-i})))}function I_(n,t,e,i,r){const{t:s,dt:o,keeper:a,ball:c}=L_(i?pf+i.dt:n,i),l=(i==null?void 0:i.approach)!=null;i!=null&&i.hint&&(a.x=.47*i.hint),t(1,l&&!i.shooting?{x:0,z:51.55,yaw:1.05}:{...a,yaw:0});const u=Ke(i?(o+.55)/.55:(s-.53)/1.57),h=Ke((o-.52)/2.43),d=ke(je*Ai((s-.53)/1.57))-ke(je*Ai((o-.52)/2.43)),p=i&&!i.shooting,_=i==null?void 0:i.entrance,x=_==null?null:{x:.16,z:37.96-1.8*(1-Ke(_)),yaw:je,step:ke(_*je*4)*.78};t(p?8:9,x??(l&&i.shooting?{x:0,z:38,yaw:2.08}:{x:.16,z:39.38+(i?1.42:3.98)*(u-h-1),yaw:je,step:ke(o*12)*(i&&o<=-.549?0:d),kick:To(o)})),t(7,{x:9.62,z:40.16,yaw:je/2,kick:To(s-.55)}),l&&(c.scale=0),e(0,c);for(let m=0;m<2;m++){if(m===1&&r){r.poses.forEach((b,C)=>t(4+C,b)),e(2,r.ball);continue}const f=2.15+m*.23,g=n+m*.86,y=g%(2*f),v=Ai(y%f/1.66),w=y<f?1:-1,R=m?26:-26;for(const b of[-1,1]){const C=(y+(b<0?f:0)+f)%(2*f)-f;t((m?4:2)+(b>0?1:0),{x:R-.16*b,z:b*7.62,yaw:b>0?0:je,kick:To(C),step:.1*ke(6*C),hip:.87+.025*ke(5*g+b)})}e(m+1,{x:R,y:wi+.045*wc(ke(v*je*3))*(1-v),z:w*(7-14*v*(1.22-.22*v)),scale:1})}for(let m=0;m<3;m++){const f=n*5.35+m*5.4;t([6,p?9:8,10][m],{...U_(f),step:ke(f*2.18),travel:tr(f*2.18),running:!0})}for(let m=0;m<2;m++){if(i!=null&&i.briefing&&!m){t(11,{x:-6,z:38.5,yaw:-2.84,coach:!0,clap:0,gap:.15,point:.65+.28*ke(n*4)});continue}if(l&&!m){const y=i.approach,v=i.shooting?1:-1,w=i.shooting?38:51.55,R=Ke(y),b=Ke((y-.84)/.16),C=4.65,M=w+v*.68-38.5;t(11,{coach:!0,x:-6+C*R,z:38.5+M*R,yaw:Ji(Math.atan2(-C,-M),i.shooting?-1.1:-2.04,b),step:ke(R*Math.hypot(C,M)*3.2)*(1-b),clap:b,gap:.18+.1*tr(n*16),point:0});continue}const f=m?(n+1)%5:s,g=jr(f,2.55,2.83,4.12);t(11+m,{x:m?4:-6,z:m?-24:38.5,yaw:m?.32:-1.74,coach:!0,clap:g,gap:.081+.235*(.5+.5*tr(f*19)),point:jr(f,.15,.67,2.06)})}}const ls=[{x:26,z:-7.62},{x:26,z:7.62}],wu=(n,t)=>Math.atan2(n.x-t.x,n.z-t.z);function Fa(n,t,e=.15){return{x:n.x-.57*ke(t)+e*tr(t),z:n.z-.57*tr(t)-e*ke(t)}}class N_{constructor(){this.count=0,this.leg=-1,this.kicked=-1/0}pass(t,e,i){this.leg===-1&&(this.kicked=t,this.direction=wu({x:e,z:i},ls[0]),this.launch(t,Fa({x:e,z:i},this.direction,.39),0,ls[0]))}launch(t,e,i,r){this.leg=i,this.from=e,this.start=t,this.duration=Math.max(.5,Math.hypot(r.x-e.x,r.z-e.z)/12)}sample(t,e,i,r){const s={x:e,z:i},o=Fa(s,r,.39),a=ls.map((d,p)=>({...d,yaw:wu(d,p?s:ls[1])})),c=t-this.kicked,l=c<.39?ke(Math.PI*Ai(c/.39)):0;let u=o,h=0;if(this.leg!==-1){const d=this.leg===2?o:Fa(a[this.leg],a[this.leg].yaw),p=Ai((t-this.start)/this.duration);if(u={x:Ji(this.from.x,d.x,p),z:Ji(this.from.z,d.z,p)},h=.16*ke(je*p),this.leg<2){const _=t-this.start-this.duration;a[this.leg].kick=To(_-.24),_>=.24&&this.launch(t,d,this.leg+1,ls[this.leg+1]??o)}else p===1&&(this.leg=-1,this.count++)}return{poses:a,ball:{...u,y:wi+h,scale:1},swing:l}}}const F_=["왼쪽","가운데","오른쪽"],mf=["몰라","아빠 사우디 갔어","아빠 회 사 먹으러 갔어"],Rc=5;class O_{constructor(t=Math.random,e=!1){this.shooting=e,this.random=t,this.results=[],this.phase="ready"}begin(t){if(!(this.phase!=="ready"&&this.phase!=="done")){if(this.shooting){this.start(t);return}this.results=[],this.phase="intro",this.introAt=t}}start(t){["ready","done"].includes(this.phase)&&(this.results=[],this.next(t))}next(t){this.phase="choose",this.target=Math.floor(this.random()*3)-1,this.deadline=t+3e3,this.cueAt=this.deadline-1400+this.results.length*170,this.choice=null}pick(t,e){this.phase!=="choose"||![-1,0,1].includes(t)||(this.choice=e<this.deadline?t:null,this.phase="shot",this.kickAt=e+550)}update(t){this.phase==="intro"&&t>=this.introAt+2e3&&this.next(t),this.phase==="choose"&&t>=this.deadline&&this.pick(0,t),this.phase==="shot"&&t>=this.kickAt+810&&(this.results.push(this.choice!==null&&(this.shooting?this.choice!==this.target:this.choice===this.target)),this.phase="result"),this.phase==="result"&&t>=this.kickAt+2360&&(this.results.length===Rc?(this.phase="done",this.finished=t):this.next(t))}get recruited(){return this.phase==="done"&&this.score*2>=Rc}get meeting(){return this.phase==="done"&&(this.recruited||!this.shooting)}get message(){return this.shooting?this.recruited?"코치　“자네 대구FC에 입단할 생각 없나?”":"다섯 번의 슈팅을 모두 마쳤어요.":this.phase==="ready"?"코치　“지금 슈팅 연습을 하는 선수는 대구의 8번 김이안 선수다.”":this.recruited?"코치　“김이안 선수 공을 막다니! 대구 FC 선수 해볼생각 없나?”":this.score===2?"코치　“김이안 선수의 번개 같은 슛을 두 번이나 막다니, 대단하군! 한 번 더 도전해 보겠나?”":this.score===1?"코치　“한 번은 멋지게 막았잖나! 상심하지 말게나. 언제든 또 도전하게나!”":"코치　“김이안 선수의 슛은 번개처럼 빠르다네. 상심하지 말게나. 언제든 또 도전하게나!”"}get score(){return this.results.filter(Boolean).length}sample(t){return{dt:this.phase==="shot"||this.phase==="result"?Math.max(-.55,Math.min(2.36,(t-this.kickAt)/1e3)):-.55,entrance:this.phase==="intro"?Math.max(0,Math.min(1,(t-this.introAt)/2e3)):null,briefing:!this.shooting&&this.phase==="ready",shooting:this.shooting,approach:this.meeting?Math.min(1,(t-this.finished)/3200):null,hint:this.shooting&&this.phase==="choose"&&t>=this.cueAt?-this.target:0,target:this.shooting?-(this.choice??this.target??0):this.target??0,choice:this.shooting?-(this.target??0):this.choice}}}class B_{constructor(){this.phase="walk",this.angle=0,this.armed=!0}answer(t,e){this.phase!=="ask"||!mf[t]||(this.phase=t===0?"thanks":"cry",this.until=e+(t===0?1500:5e3))}update(t,e,i,r,s){this.phase==="walk"&&(this.angle+=e*.87);const o=this.angle;this.x=59.4+.55*Math.cos(o),this.z=-10.5+1.1*Math.sin(o);const a=Math.hypot(this.x-i,this.z-r);(i>=63||i<55.8||Math.abs(r+10.5)>6.5)&&(this.armed=!0),this.phase==="walk"&&s&&this.armed&&a<2.85&&(this.phase="ask",this.armed=!1),(this.phase==="cry"||this.phase==="thanks")&&t>=this.until&&(this.phase="walk"),this.yaw=this.phase==="walk"?Math.atan2(.55*Math.sin(o),-1.1*Math.cos(o)):-Math.PI/2}}function k_(n,t,e){const i=L=>document.getElementById(L),r=new B_,s=i("world"),o=i("keeper"),a=i("talk"),c=[i("ihyeon"),i("ruwon")],l=[new z,new z],u=[...i("dives").children],h=[...i("marks").children],d=new R_,p=Po.map(([L])=>{const G=document.createElement("span");return G.className="childName guest",G.textContent=L,G.hidden=!0,s.append(G),G}),_=new z;let x=null,m="",f=null;function g(L,G,H){f={node:L,text:G,start:H},L.textContent=""}function y(L){if(!f)return;const{node:G,text:H,start:Z}=f,et=Math.max(1,Math.ceil((L-Z)/33));G.textContent=H.slice(0,et),et>=H.length&&(f=null)}function v(){f&&(f.node.textContent=f.text,f=null)}i("bubble").onclick=v,i("briefText").onclick=v;function w(L){v(),n(),s.classList.toggle("busy",!!L),o.hidden=L!=="game",a.hidden=L!=="talk"}function R(){x=null,w(null),m=""}function b(L){x=new O_(Math.random,L),w("game")}const C=i("squadNo");for(let L=1;L<=99;L++)C.add(new Option(String(L),String(L)));i("decline").onclick=R,i("accept").onclick=()=>{x!=null&&x.recruited&&(v(),i("decision").hidden=!0,i("signing").hidden=!1,C.value=String(e.number||12),i("briefText").textContent=e.name+" 선수, 등번호를 골라 주세요.")},i("join").onclick=()=>{!(x!=null&&x.recruited)||i("signing").hidden||(R(),t(Number(C.value)))},i("tryKeeper").onclick=()=>b(!1),i("tryShot").onclick=()=>b(!0),i("endGame").onclick=R,i("begin").onclick=()=>{v(),x==null||x.begin(performance.now())};function M(L){x==null||x.pick(L,performance.now())}u.forEach((L,G)=>{L.onpointerdown=H=>{H.button===0&&(H.preventDefault(),M(G-1))},L.onclick=H=>{H.detail||M(G-1)}});function E(L){d.active?d.answer(L,performance.now()):r.answer(L,performance.now())}function P(L,G,H,Z,et){m!==L&&(m=L,i("speaker").textContent=G,g(i("speech"),H,et),i("answers").replaceChildren(),i("answers").hidden=!Z,a.classList.toggle("reply",!Z),Z==null||Z.forEach((at,Pt)=>{const mt=document.createElement("button");mt.textContent=at,mt.onclick=()=>E(Pt),i("answers").append(mt)}))}function N(L){if(x)if(L==="Escape")R();else if((L==="Enter"||L==="Space")&&!x.recruited&&!i("begin").hidden)i("begin").click();else{const G={ArrowLeft:-1,ArrowUp:0,ArrowDown:0,ArrowRight:1,KeyA:-1,KeyS:0,KeyD:1,Digit1:-1,Digit2:0,Digit3:1}[L];G!==void 0&&M(G)}else/^Digit[123]$/.test(L)&&E(Number(L.at(-1))-1)}function X(L){x.update(L);const{phase:G,target:H,choice:Z,results:et}=x,at=G==="choose",Pt=G==="done",mt=x.shooting,Bt=mt?"득점":"선방",bt=x.recruited,W=!mt&&G==="ready";if(i("brief").classList.toggle("offer",x.meeting||W),i("intro").hidden=G!=="intro",G==="intro"){m=G,i("brief").hidden=i("matchHUD").hidden=!0;return}const Q=at&&L>=x.cueAt,vt=Math.max(0,x.deadline-L),zt=x.meeting&&L-x.finished<3200;if(m!==G||zt){if(zt){i("brief").hidden=i("matchHUD").hidden=!0;return}m=G,i("brief").hidden=!(Pt||G==="ready"),i("matchHUD").hidden=!i("brief").hidden,i("briefTitle").textContent=Pt?x.score+" / 5 "+Bt:mt?"슈팅 체험":"골키퍼 체험",i("rules").hidden=!W,i("coachName").textContent=x.meeting||W?"코치":"DAEGU FC　 /　 CHALLENGE",W||x.meeting?g(i("briefText"),x.message.replace(/^코치　“|”$/g,""),L):i("briefText").textContent=Pt?x.message:`3초 안에 골키퍼의 방향을 피해 슛하세요.
왼쪽 ←　가운데 ↑　오른쪽 →`,i("decision").hidden=!bt,i("signing").hidden=!0,i("begin").hidden=bt,i("begin").textContent=Pt?"다시 도전":"5회 도전 시작",i("dives").hidden=!at,i("kickCount").textContent="슈팅 "+Math.min(Rc,et.length+(G==="result"?0:1))+" / 5",i("saves").textContent=Bt+" "+x.score,h.forEach((Et,jt)=>{Et.textContent=jt>=et.length?"·":et[jt]?"✓":"×",Et.className=jt>=et.length?"":et[jt]?"saved":"miss"})}at?(i("bar").style.transform="scaleX("+Math.min(1,vt/3e3)+")",i("seconds").textContent=(vt/1e3).toFixed(1)+"초"):(i("bar").style.transform="scaleX(0)",i("seconds").textContent=""),i("call").textContent=at?Q?(mt?"골키퍼　":"")+["← 왼쪽","↑ 가운데","오른쪽 →"][H+1]:"신호를 기다리세요":G==="shot"?Z===null?"시간 초과":F_[Z+1]+" 선택":Z===null?"시간 초과 · 실패":et.at(-1)?Bt+"!":mt?"골키퍼가 막았어요":"실점",u.forEach((Et,jt)=>{Et.classList.toggle("cue",Q&&!mt&&H===jt-1),Et.classList.toggle("blocked",Q&&mt&&H===jt-1)})}function O(L,G,H,Z,et,at,Pt){if(y(L),i("tryKeeper").hidden=i("tryShot").hidden=!et,x){X(L);return}const mt=d.active;if(d.update(L,H,Z,Pt),d.active){if(mt||w("talk"),d.drinking){a.hidden=!0;return}const Q=d.phase==="serve";Q&&L<d.since+990?P("handoff","손중령","…",null,L):P(d.phase,Q?"획득":"손중령",d.text,d.phase==="ask"?["네","아니오"]:null,L);return}const Bt=r.phase;if(r.update(L,G,H,Z,at),Bt!==r.phase&&r.phase==="ask"&&w("talk"),r.phase==="walk"){(mt||!a.hidden)&&(w(null),m="");return}const bt=r.phase==="cry",W=r.phase==="ask";P(r.phase,bt?"김이현":"김루원",W?"삼촌 우리아빠 어딨어요? 제 이름은 루원이에요":bt?"루원아 아빠 곧 올거야!":"알겠어요, 삼촌!",W?mf:null,L)}function I(L,G,H){if(p.forEach((mt,Bt)=>{if(!H){mt.hidden=!0;return}const[,bt,W]=Po[Bt];_.set(he.x+bt,Bt<2?2.08:1.99,he.z+W).project(L),mt.hidden=Math.abs(_.z)>1||Math.abs(_.x)>1||Math.abs(_.y)>1,mt.hidden||(mt.style.left=50+50*_.x+"%",mt.style.top=50-50*_.y+"%")}),!G){for(const mt of c)mt.hidden=!0;return}const Z=s.clientWidth,et=s.clientHeight;c.forEach((mt,Bt)=>{const bt=Bt?1:-1,W=l[Bt];W.set(r.x+bt*.425*Math.cos(r.yaw),r.phase==="cry"?1.14:1.555,r.z-bt*.425*Math.sin(r.yaw)),W.project(L),mt.hidden=Math.abs(W.z)>1||Math.abs(W.x)>1||Math.abs(W.y)>1,W.x=Math.max(40,Math.min(Z-40,(1+W.x)*Z/2)),W.y=Math.max(40,(1-W.y)*et/2-13),W.anchorX=W.x});const[at,Pt]=l;if(!c.some(mt=>mt.hidden)&&Math.abs(at.x-Pt.x)<80&&Math.abs(at.y-Pt.y)<42){const mt=Math.max(80,Math.min(Z-80,(at.x+Pt.x)/2)),Bt=at.x<Pt.x?at:Pt,bt=Bt===at?Pt:at;Bt.x=mt-40,bt.x=mt+40}c.forEach((mt,Bt)=>{if(mt.hidden)return;const bt=l[Bt].anchorX-l[Bt].x;mt.style.setProperty("--tip",Math.max(-23,Math.min(23,bt))+"px"),mt.style.setProperty("--lean",Math.max(-1.45,Math.min(1.45,(bt-Math.sign(bt)*23)/11))*(Math.abs(bt)>23?1:0)),mt.style.left=l[Bt].x+"px",mt.style.top=l[Bt].y+"px"})}return{friends:r,meal:d,key:N,update:O,project:I,get playing(){return x},get talking(){return r.phase!=="walk"},get busy(){return!!x||d.active||r.phase!=="walk"}}}function z_(n){const t=new ve,e=new ve,i=16763295,r=1322064,s=6474495,o=16251647;function a(c,l,u,h,d,p,_,x=0,m=0){e.position.set(c,l,u),e.scale.set(h,d,p),e.rotation.set(m,0,x),e.updateMatrix(),n(e.matrix.premultiply(t.matrix),_)}return(c,l)=>{const u=c.phase==="cry",h=c.phase==="walk";for(const d of[-1,1]){const p=u&&d===1,_=d<0?s:o,x=d<0?r:s,m=p?.022*Math.sin(l*19):h?.025*Math.abs(Math.sin(l*8)):0,f=(u?-.39:0)+m;t.position.set(c.x+d*.425*Math.cos(c.yaw),.074,c.z-d*.425*Math.sin(c.yaw)),t.rotation.y=c.yaw,t.updateMatrix(),a(0,.01,0,.61,.018,.42,5463144);for(const g of[-1,1]){const y=h?g*Math.sin(l*8+d*.2):0;u?(a(g*.13,.122,-.18,.19,.19,.53,r),a(g*.13,.13,-.475,.2,.21,.16,o)):(a(g*.117,.276,.11*y,.18,.4,.19,r,0,y*.53),a(g*.117,.076,-.04+.21*y,.19,.13,.26,o))}a(0,.66+f,0,.42,.46,.3,_),a(0,.86+f,0,.44,.07,.32,x),a(0,.66+f,-.16,.29,.056,.03,r),a(0,1.1+f,0,.46,.43,.43,i),a(0,1.3+f,0,.5,.13,.46,3154720),a(0,1.16+f,.2,.49,.24,.12,3154720),a(0,1.39+f,0,.515,.11,.5,d<0?r:16758072),a(0,1.345+f,-.24,.52,.05,.22,d<0?s:16758072),a(0,1.005+f,-.222,.105,p?.095:.022,.02,p?8922164:r);for(const g of[-1,1])if(a(g*.101,1.114+f,-.224,p?.083:.048,p?.03:.07,.022,r,p?g*.34:0),p)a(g*.1,1.03+f,-.239,.036,.115,.026,1415935),a(g*.115,.96+f-(l*2.45+g*.25)%1*.36,-.255,.046,.067,.043,s),a(g*.24,.765+f,-.16,.138,.24,.29,_),a(g*.186,.925+f,-.274,.14,.27,.14,i,g*.41);else if(u&&g===1){const y=.5+.5*Math.cos(l*10);a(.31,.39,.13,.16,.16,.36,_,0,.18),a(.51,.36+.08*y,.264,.51,.135,.135,i,.05+.33*y),a(.68,.35+.175*y,.209+.065*y,.18,.16,.13,i)}else g===-d?(a(g*.303,.69+f,0,.27,.13,.15,_,-g*.45),a(g*.415,.624+f,0,.16,.127,.143,i)):(a(g*.268,.718+f,0,.127,.24,.15,x),a(g*.27,(u?.59:.52)+f,.09*Math.sin(l*8)*(h?1:0),.125,.23,.13,i))}}}const{abs:vi}=Math,br=663608,us=16186111,fs=5555711,Ru=13106996,hs=1382691,H_=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],G_=[[0,.117],[.063,.06],[.063,-.06],[0,-.117],[-.063,-.06],[-.063,.06],[0,0]];function V_(){const n=new zo(Do,24,16),t=n.attributes.position,e=[],i=new zs(1,0),r=i.attributes.position,s=new z,o=new z;for(let a=0;a<t.count;a++){s.fromBufferAttribute(t,a).normalize();let c=0;for(let l=0;l<r.count;l++)c=Math.max(c,s.dot(o.fromBufferAttribute(r,l)));e.push(...c>.94?[.012,.045,.1]:[1,1,1])}return i.dispose(),n.setAttribute("color",new Re(e,3)),n}function W_(n,t){const e=new Cs(V_(),new Ps({vertexColors:!0}),3),i=new Cs(new tl(1,12),new fi({color:927512,transparent:!0,opacity:.49,depthWrite:!1}),15);e.frustumCulled=i.frustumCulled=!1,n.add(e,i);const r=new ve,s=new ve,o=new z,a=new z(0,1,0);function c(f,g,y,v,w){s.position.set(g,.078,y),s.rotation.set(-Math.PI/2,0,0),s.scale.set(v,w,1),s.updateMatrix(),i.setMatrixAt(f,s.matrix)}function l(f,g){s.position.set(g.x,g.y,g.z),s.rotation.set(g.z/Do,0,-g.x/Do),s.scale.setScalar(g.scale),s.updateMatrix(),e.setMatrixAt(f,s.matrix),c(12+f,g.x,g.z,.18*g.scale,.14*g.scale)}function u(f){s.updateMatrix(),t(s.matrix.premultiply(r.matrix),f)}function h(f,g,y,v,w,R,b){s.position.set(f,g,y),s.rotation.set(0,0,0),s.scale.set(v,w,R),u(b)}function d(f,g,y,v){o.subVectors(g,f),s.position.lerpVectors(f,g,.5),s.scale.set(y,o.length()+.04,y),s.quaternion.setFromUnitVectors(a,o.normalize()),u(v)}const p=new z,_=new z,x=new z;function m(f,g){const y=f===1,v=g.coach,w=v?hs:y?Ru:fs,R=[15379579,15908758,10049845,14193257][f%4],b=[16732711,us,16768306,br][f%4],C=v?hs:y?2375732:br,{roll:M=0,step:E=0,kick:P=0,reach:N=0,ready:X=0}=g,O=g.hip??.88+(g.running?.13:.025)*vi(E);if(c(f-1,g.x,g.z,y?.56+N*.48:.46,.29),r.position.set(g.x,O,g.z),r.rotation.set(0,g.yaw,-M,"YXZ"),r.updateMatrix(),h(0,.27,0,.56,.63,.34,w),h(0,.575,0,.27,.07,.36,v?fs:br),h(0,.427,-.178,.14,.115,.025,us),h(0,.42,-.194,.084,.072,.015,fs),h(0,.25,-.177,.39,.073,.018,v?fs:br),!v)for(let I=0;I<(f===10?2:1);I++){const L=H_[f===10?1-I:f];for(let G=0;G<7;G++)if(L.includes("abcdefg"[G])){const[H,Z]=G_[G],et=G%3===0;h((f===10?.1-I*.2:0)-H,.295+Z,.178,et?.155:.038,et?.037:.124,.022,br)}}h(0,.833,-.025,.48,.475,.46,R),h(0,1.065,0,.52,.15,.51,f%3?2694426:5452836),h(0,.923,.17,.49,.24,.15,hs),v&&h(0,1.035,-.15,.55,.1,.61,hs);for(const I of[-1,1]){h(.105*I,.864,-.26,.052,.069,.018,br);const L=I*E,G=I===1?P:0,H=g.running?Math.max(0,I*g.travel)*(.28-.17*L):Math.max(0,-L)*.19;if(p.set(I*.145,0,0),_.set(I*.16,-.366+vi(L)*.14+vi(G)*.095,-.21*L-.26*vi(G)-.11*X),x.set(I*(.16+.085*X),-.75+(g.running?-.08:.1)*vi(L)+H+.14*vi(G)+.15*X,-.39*L-.57*G),d(p,_,.235,C),d(_,x,.166,v?hs:y?Ru:us),h(x.x,x.y,x.z-.052,.207,.159,.34,v?us:b),v&&h(I*.274,-.175,0,.026,.32,.075,fs),p.set(.332*I,.477,0),v){const Z=g.clap,et=I===1?g.point:0;_.set(I*(.39+.08*Z),.165+.185*Z+.315*et,-.13-.18*Z-.22*et),x.set(I*(.352*(1-Z)+g.gap*Z),-.122+.714*Z+.672*et,-.224-.34*Z-.52*et)}else if(g.cover){const Z=g.cover;_.set(.49*I,.24,-.2),x.set((.59-.48*Z)*I,.03+.19*Z,-.32-.15*Z)}else y?(_.set(.52*I*(1-N)+(.24*I+g.dir*.08)*N,.24+.61*N,-.17-.24*N),x.set(.59*I*(1-N)+(g.dir*.25+I*.128)*N,.03+1.18*N+.14*X,-.32-.15*N)):(_.set(.364*I,.16+.07*vi(L),L*.29-.07),x.set(.386*I,.03+L*-.23+.13*vi(L),L*.42-.24));d(p,_,.19,w),d(_,x,.145,v||y?w:R),h(x.x,x.y,x.z,y?.237:.17,y?.26:.17,y?.22:.158,y?us:R)}}return(f,g,y)=>{I_(f,m,l,g,y),e.instanceMatrix.needsUpdate=i.instanceMatrix.needsUpdate=!0}}function X_(n,t,e){const i=Math.atan2(Math.sin(t-n),Math.cos(t-n)),r=e*5*Math.PI;return n+Math.max(-r,Math.min(r,i))}function q_(n,t){return Math.hypot(n,t)>1e-6?Math.atan2(-n,-t):null}const Go=Array.from({length:8},(n,t)=>t===7?[2,2,4,4]:[2,4,4]),Ir=.57,gf=.95,bo=.97,_f=n=>gf*(n+1),Cc=n=>1.42+bo*n,xf=n=>1+(Go[n].reduce((t,e)=>t+e,0)-.5)*Ir;function Pc(n,t){let e=Math.max(0,Math.round((Math.abs(t)-1)/Ir-.5));const i=Math.sign(t)*(1+(e+.5)*Ir);for(const[r,s]of Go[n].entries()){if(e<s)return{center:i,size:s,number:r+1,chair:e+1};e-=s}}function Y_({box:n,finishRow:t},e,i,r){for(const[c,l]of Go.entries()){const u=r+_f(c),h=i+Cc(c);for(let d=0;d<3;d++){const p=u-(2-d)*gf/3;n(e,p-.18,h+(d-1)*bo/3,2,.36,.33,12502735),n(e,p+.005,h+(d-1)*bo/3-.13,1.96,.01,.04,16764244)}for(const d of[-1,1]){const p=xf(c)+Ir/2-1;n(e+d*(1+p/2),u-.49,h,p,.98,bo,8622750);let _=1;for(const x of l){const m=Ir*x,f=e+d*(_+m/2);n(f,u+.76,h-.37,m-.055,.065,.36,15330803),n(f,u+.56,h-.54,m-.065,.36,.05,1654154);for(const g of[-1,1])n(f+g*(m/2-.08),u+.36,h-.43,.055,.72,.055,1654154);for(let g=0;g<x;g++){const y=e+d*(_+(g+.5)*Ir);n(y,u+.27,h+.13,.46,.13,.4,4158150),n(y,u+.52,h+.32,.46,.46,.085,1654154)}_+=m}n(e+d*(p+1),u+.5,h,.07,1,.07,8622750),n(e+d*(p+1),u+1,h,.07,.06,1.04,8622750)}t()}const a=i+Cc(7)+.5;n(e,r+8.1,a,16,.98,.12,8622750),t()}const Hs=["S","E","N","W"],Li=[5,9,5,6],Ds=[84,120,84,120],j_=n=>n<13?1:2,vf=n=>n*.67+(n>=13?1.25:0),Gs=n=>.92+n*.43+(n>=13?1:0);function Xn(n,t){for(let e=1;e<Li[n];e++)if(t<Dc(n,e))return e;return Li[n]}function Dc(n,t){return n===3?[-60,-42,-25,0,25,42,60][t]:n===1&&t===5?9.5:Ds[n]*(t/Li[n]-.5)}const Vo=(n,t)=>n===2?t===5?"원정":"중립":n===0?"홈 응원":"홈";function Ui(n,t,e){return n===2&&t===5?e!=="home":e!=="away"}function rn(n,t){var i;const e=Ds[n]*((t-.5)/Li[n]-.5);return((i=[[-34,-18,0,18,34],[-54,-40,-27,-14,5,14,27,40,54],[-34,-17,0,17,34],[-51,-33,-16,16,33,51]][n])==null?void 0:i[t-1])??e}function sl(n,t,e){return n===0&&t===3&&e<13}function K_(n,t){return[Dc(n,t-1),Dc(n,t)]}const $_=[["11110","10001","10001","10001","11110"],["01110","10001","11111","10001","10001"],["11111","10000","11110","10000","11111"],["01111","10000","10111","10001","01111"],["10001","10001","10001","10001","01110"]];function Z_(n,t){var i,r;const e=Math.floor(14.5-n/3);return((r=(i=$_[Math.floor(e/6)])==null?void 0:i[Math.floor((29-t)/2)])==null?void 0:r[e%6])==="1"}const On=[["S",81,42,[-12,12],["2","3"]],["E",63,60,[-21,0,21],["4","5","6"]],["N",81,42,[-12,28],["7","8"]],["W",63,60,[-44],["9"]]],Ls=[[1,42,16,"전수창오리주물럭","#802923","white"],[1,10.5,13,"대구FC 팀스토어","#151d26","white",null],[1,-10.5,13,"고바슨","#33241e","white"],[1,-43,14,"emart24","#f6ba21","#272833"],[0,21.7,7.7,"바른치킨","#453e38","white"],[0,29.7,8,"청정숯불아나고곰장어","#1453aa","white"],[0,38,8,"만복국수집","#f5ebcd","#291e16","멸치쌀국수"],[2,-23,12,"피자와썹","#52afe5","white"]],ol=n=>n[6]!==void 0,Lc=25.2;function J_(n,t){return[["S","S"],["E","E","E"],["N1–4 중립","N5 원정"],["W1–3 · T1"]][n][t]}const Ut=Gs(12),oi=13,si=10.55,Lo=34;function Uo(n){return Ut*Math.min(1,Math.max(0,Math.ceil((n-1)*Lo/10.8)/Lo))}function al(n,t,e){const i=n*Math.PI/2,r=On[n][1]-e;return[t*Math.cos(i)+r*Math.sin(i),r*Math.cos(i)-t*Math.sin(i)]}const In={angle:-Math.PI/4,u:18/Math.SQRT2,r:110.45/Math.SQRT2+12.55};function Mf(n,t=0){const e=In.u+t,i=In.r-n;return[(e-i)/Math.SQRT2,(e+i)/Math.SQRT2]}function dn(n,t){if(n<-42&&t>60){const x=In.r-(t-n)/Math.SQRT2,m=(n+t)/Math.SQRT2-In.u;if(Math.abs(m)<2.63&&x>=-.98&&x<11.91)return{kind:"stairs",i:3,n:6,u:m,d:x,gate:0,gate1:!0,y:Uo(x)};if(Math.abs(m)<3.5&&x>=-.4&&x<11.91)return{kind:"blocked",i:3,n:6,u:m,d:x,y:0}}const e=Math.abs(n)>Math.abs(t)-18?n>0?1:3:t>0?0:2,[i,r]=[[n,t],[-t,n],[-n,-t],[t,-n]][e],[,s,o,a]=On[e],c=s-r,l=a.find(x=>Math.abs(x-i)<2.63),u=Ls.find(([x,m,f])=>e===x&&Math.abs(i-m)<f/2-.3),h=e===2?i>=Lc?5:Math.min(4,Xn(e,i)):Xn(e,i),d={i:e,u:i,d:c,n:h,gate:l,y:0,kind:"outside"};if(c<-.98||Math.abs(n)+Math.abs(t)>125)return d;const p=Math.abs(n),_=Math.abs(t);if(p>42&&_>60&&Math.abs(p+_-110.45)<.91)return{...d,kind:"deck",corner:!0,gate1:n<0&&t>0,y:Ut};if(e===3&&Math.abs(i)<=o&&Math.abs(i+44)>3.45&&c>=si+.35&&c<11.85)return{...d,kind:"deck",y:Ut};if(Math.abs(i)<=o&&c>=11.85&&c<=13.18)return{...d,kind:"deck",y:Ut};if(l!==void 0&&c<11.85)return{...d,kind:"stairs",y:Uo(c),n:e===2?l===28?5:2:h};if(u&&ol(u)&&c<7.1){const x=Math.abs(i-u[1]);if(c<-.4||x<1.18||c>.4&&c<6.25&&(x<u[2]/2-2.05||c<1.1||c>5.6))return{...d,kind:"shop",shop:u}}return c<-.4?d:{...d,kind:"blocked"}}function Uc(n,t,e){return!(t.kind==="blocked"||Math.abs(t.y-n.y)>.65||t.kind==="stairs"&&t.d>-.7&&t.d<1&&Math.abs(Math.abs(t.u-t.gate)-1.7)<.5||(t.kind==="deck"||t.kind==="stairs")&&(!Ui(t.i,t.n,e)||n.kind==="deck"&&e!=="plain"&&!Ui(n.i,n.n,e))||t.kind==="shop"&&n.kind==="shop"&&n.shop!==t.shop&&t.d>-.4)}function Q_(n,t){return n>=-85.8&&n<=103.1&&t>=-98.1&&t<=116}const Kr=(n,t)=>Math.abs(t-rn(n,Xn(n,t)))<.64,cl=110.45/Math.SQRT2;function Wo(n,t=0){const e=n+18/Math.SQRT2,i=cl+t;return[(i-e)/Math.SQRT2,-(i+e)/Math.SQRT2]}function Io(n,t){return n>42&&t<-60&&Math.abs(n-t-110.45)<.91&&Math.abs(n+t+18)<.85}function Xo(n,t=0){const e=n-18/Math.SQRT2,i=cl+t;return[(i+e)/Math.SQRT2,(i-e)/Math.SQRT2]}function ll(n,t){const e=(n-t+18)/Math.SQRT2;return n>42&&t>60&&Math.abs(n+t-110.45)<.91&&Math.abs(Math.abs(e)-2.25)<.55?Math.sign(e):0}function Sf(n,t,e,i,r=!1){const s=Xn(n,t);return Math.abs(t)>Ds[n]/2-.25||!Ui(n,s,i)||n===3&&(r||Math.abs(t)<oi+.32)?!1:Kr(n,t)||!r&&e>=1.07}function t1(n,t){const e=Math.abs(n),i=Math.abs(t),r=(s,o)=>Math.max(o-.58,Math.min(o+.58,s));if(e<=42&&Math.abs(i-68.45)<1.25)return[n,Math.sign(t)*r(i,68.45)];if(i<=60&&Math.abs(e-50.45)<1.25)return[Math.sign(n)*r(e,50.45),t]}function e1(n,t,e,i,r,s){if(n.kind!=="deck"||n.corner||t.i!==n.i||t.kind!=="blocked")return!1;const o=t.d<11.85;if(!o&&t.d<=13.18)return!1;const a=[-i,-e,i,e][n.i],c=n.i%2?i:e;return(o?-a:a)<=0||r<1.07&&Math.abs(a)<=Math.abs(c)+1e-6?!1:Sf(n.i,n.u,r,s,o)}const Mi=16448251,ri=7524351,Ao=10267836,ji=1057082,n1=16306022;function Ef({box:n,sign:t},e,i,r=On[e][1]){const s=10.8/Lo;for(let o=0;o<Lo;o++){const a=1+(o+.5)*s,c=Uo(a);n(i,c/2,r-a,6,c,s+.005,12305095),n(i,c+.006,r-a+s*.4,6,.014,.056,o%6===0?n1:6387082)}for(const o of[-1,1]){n(i+o*1.7,.64,r+.25,.44,1.28,1.2,ji),n(i+o*1.7,1.29,r+.25,.44,.05,.8,4255676),n(i+o*1.7,.87,r+.86,.3,.3,.04,Mi);for(let a=0;a<12;a++){const c=1+a*.93,l=Uo(c);n(i+o*3.05,(l+1.15)/2,r-c,.25,l+1.15,1,Ao),n(i+o*2.88,l+.96,r-c,.12,.11,1,ri)}}n(i,3.24,r+.38,5.8,.65,.18,ji),t(i,3.24,r+.5,5.64,.56,"검표   ↑   관중석   STANDS","#112a44","#a9e6ff")}function i1({box:n,sign:t,ball:e,panel:i,photos:r,fabric:s},o){const[a,c,l,u,h,d,p]=o,_=On[a][1],x=!p,m=6503717,f=2105383,g=(b,C,M,...E)=>n(c+b,C,_-M,...E),y=(b,C,M,...E)=>t(c+b,C,_-M,...E),v=l/2,w=!ol(o),R=r.reflection;if(w){g(0,2,.25,l,4,.4,f),g(0,3.7,0,l,1.1,.25,f),y(0,3.7,-.14,l-.12,.91,u,h,d),i(c,1.58,_,l,3.14,u==="emart24"?r.shop:r.cafe).material.color.setScalar(.47);const M=i(c,1.58,_+.02,l,3.14,R);M.material.opacity=.38,M.material.depthWrite=!1,M.renderOrder=1;for(let E=-v;E<=v;E+=1.25)g(E,1.6,-.06,.065,3.2,.1,Ao);for(let E of[-1,1])g(E*.14,1.21,-.15,.04,.8,.07,Mi);g(0,.16,-.07,l,.32,.19,f),y(0,1.87,-.24,2.25,.5,"체험 휴업 · 내부 미확인","#19242b");return}for(const b of[-1,1]){const C=i(c+b*(v+1.45)/2,1.61,_+.015,v-1.45,3.12,R);C.material.opacity=.29,C.material.depthWrite=!1}g(0,2.12,7.15,l,4.24,.13,x?ji:15258294),g(0,4.18,3.5,l,.14,7.25,f),g(0,.035,3.6,l,.07,7.2,x?14410470:8541499),g(0,3.73,0,l,1.16,.32,x?f:m),y(0,3.73,-.18,l-.25,.85,x?"DAEGU FC   TEAM STORE":u,h,d),g(0,3.19,-.6,l,.11,1.4,x?ri:3813419);for(let b of[-1,1]){g(b*(v-.09),2,3.55,.18,4,7.2,x?4543592:15851979),g(b*(v-.19),.61,3.8,.12,1.22,6.4,x?ji:m);for(let C=1.48;C<=v;C+=1.4)g(b*C,1.6,0,.09,3.2,.1,Ao);g(b*(v+1.45)/2,.27,0,v-1.45,.54,.17,x?f:m),g(b*1.47,1.55,-.15,.15,3.1,.3,x?f:m);for(let C=1;C<7;C+=2)g(b*(v-1.32),3.72,C,.04,.91,.04,f),g(b*(v-1.32),3.28,C,.55,.18,.55,f),g(b*(v-1.32),3.16,C,.4,.08,.4,16773806)}if(x){y(0,2.48,6.99,5,1.65,"WE ARE DAEGU","#004694","#f1fcff"),g(0,.56,6.56,4.7,1.07,.88,ri),y(0,.7,6.1,3.4,.45,"MARKING   /   마킹","#09254a");for(const b of[-1,1]){const C=4.95*b;g(C,1.75,6.78,4.25,3.5,.35,f),g(C,3.32,6.51,4.28,.41,.19,ri);for(let M of[.21,1.67,3.02])g(C,M,6.31,4.1,.08,.7,ji);for(let M=-1;M<=1;M++)for(let E of[1,2.38]){const P=C+M*1.25,N=M===0?Mi:ri;g(P,E,6.24,.76,1,.11,N),g(P,E+.26,6.25,1.12,.36,.13,N),g(P,E+.45,6.15,.32,.14,.08,ji),y(P,E-.05,6.16,.47,.36,M===0?"9":"11",M===0?"#ffffff":"#72cfff","#0b2844")}g(C,.6,3,3.7,1.18,1.65,ji);for(let M=0;M<6;M++)for(let E=0;E<3;E++)g(C-1.5+M*.6,1.24+E*.085,3,.51,.076,.9,E%2?Mi:ri),g(C-1.5+M*.6,.77,2.1,.4,.42,.14,Mi),g(C-1.5+M*.6,.77,2,.16,.16,.08,ri,0,e);for(let M=0;M<3;M++){const E=C+(M-1)*1.18;g(E,1.52,.5,.71,1,.14,M===1?Mi:ri),g(E,1.78,.5,1.09,.35,.15,M===1?14414669:ri),g(E,2.09,.5,.06,.28,.05,Ao)}g(C,2.25,.5,3.8,.06,.08,f)}}else{y(0,2.7,7,Math.min(l-1,6),.68,p+"   ·   "+u,h,d),g(0,.63,6.72,l-1,1.22,.6,m);for(let b of[-1,1]){const C=(v-1.25)*b,M=s(768,200,P=>{const N=u==="만복국수집"?["멸치쌀국수","비빔국수","해물파전","보쌈"]:["메뉴",p,"음료"];for(let X=0;X<10;X++)P.fillStyle="#d5af80",P.fillRect(X*77,0,73,200),P.fillStyle="#30201a",P.font="bold 30px sans-serif",P.textAlign="center",Array.from(N[X%N.length]).forEach((O,I)=>P.fillText(O,X*77+37,32+I*30))}),E=i(c+(v-.24)*b,2.16,_-3.46,4.95,.96,M);E.rotation.y-=b*Math.PI/2;for(let P of[1.92,4.63]){g(C,.78,P,1.46,.12,1.47,m);for(let N of[-1,1]){g(C,.25,P+N*.99,1.37,.5,.41,f);for(let X of[-1,1])g(C+.58*X,.4,P+N*.58,.1,.8,.1,m)}g(C,.91,P,.51,.2,.51,Mi,0,e),g(C,.99,P,.38,.07,.38,15185236,0,e),g(C+.42,.99,P-.3,.14,.3,.14,Mi)}}}}function r1(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new _n;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let _=0;_<p.count;++_)h.push(p.getX(_)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Cu(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][d]);const _=Cu(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function Cu(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new bn(o,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,p=u.count;d<p;d++)for(let _=0;_<e;_++){const x=u.getComponent(d,_);a.setComponent(d+h,_,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const xt=n=>document.querySelector(n),lt=Math.PI,{sin:re,cos:de,abs:pt}=Math;let Pu=419;const Tn=()=>(Pu=Pu*16807%2147483647)/2147483647,Ze=new Rd,$t=new En(65,1,.06,610),Bn=new w_({antialias:!0,powerPreference:"high-performance"});Bn.domElement.id="view";xt("#world").append(Bn.domElement);let Pr=!1,gs=1.6,Oa=0,Ba=0;function s1(n){if(document.hidden||n>.06||(Ba+=n,++Oa<120))return;const t=Oa/Ba;Oa=Ba=0,t<38&&gs>1&&devicePixelRatio>1&&(gs=Math.max(1,gs-.2),Bn.setPixelRatio(Math.min(devicePixelRatio,gs)))}function Ri(n){return Pr?[n.clientY,innerWidth-n.clientX]:[n.clientX,n.clientY]}function ul(){Pr=innerHeight>innerWidth;const n=Pr?innerHeight:innerWidth,t=Pr?innerWidth:innerHeight;xt("#world").classList.toggle("turned",Pr),$t.aspect=n/t,$t.fov=$t.aspect<1?78:63,$t.updateProjectionMatrix(),Bn.setPixelRatio(Math.min(devicePixelRatio,gs)),Bn.setSize(n,t)}onresize=ul;ul();Ze.background=new oe(11919096);Ze.fog=new Jc(13625072,.0039);const o1=new ze(new zo(490,32,20),new ui({side:an,depthWrite:!1,vertexShader:"varying float h;void main(){h=position.y/490.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(mix(vec3(.88,.94,.99),vec3(.17,.59,.94),smoothstep(-.08,.7,h)),1.);}"}));Ze.add(o1,new zd(14808063,12038312,1.75));const or=new Vd(16773596,2.15);or.position.set(105,145,65);Ze.add(or);Bn.shadowMap.enabled=!0;Bn.shadowMap.type=Hc;Bn.shadowMap.autoUpdate=!1;Bn.shadowMap.needsUpdate=!0;or.castShadow=!0;Object.assign(or.shadow.camera,{left:-138,right:138,top:138,bottom:-138,near:1,far:390});or.shadow.mapSize.set(2048,2048);or.shadow.normalBias=.07;or.shadow.bias=-2e-4;const fl=new Kn,a1=new zs(.5,1),Nr=new Map,ds=new ve,Nt=16054007,_e=1059147,Ln=6343162,Xt=9018282,Pe=13225425,kn=2376794;let Rt=0,Ci=null;const yf=[],c1=new hi(1,1);function qo(n,t,e){return new z(n*de(Rt)+e*re(Rt),t,e*de(Rt)-n*re(Rt))}function F(n,t,e,i,r,s,o,a=0,c=fl){ds.position.copy(qo(n,t,e)),ds.rotation.set(0,Rt,a,"YXZ"),ds.scale.set(i,r,s),ds.updateMatrix();const l=Ci??c;Nr.has(l)||Nr.set(l,[]),Nr.get(l).push([ds.matrix.clone(),new oe(o)])}function Ii(n,t,e,i,r,s,o){F((n+e)/2,(t+i)/2,r,Math.hypot(e-n,i-t),s,s,o,Math.atan2(i-t,e-n))}function es(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const r=new Id(i);return r.colorSpace=nn,r.anisotropy=4,r}const Fr=[];function An(n,t,e,i,r,s,o=!1){const a=new ze(new hi(i,r),new fi({map:s,transparent:!0}));return a.rotation.set(o?-lt/2:0,Rt,0,"YXZ"),a.position.copy(qo(n,t,e)),Ze.add(a),o||Fr.push([a,re(Rt),de(Rt),Math.max(30,i*6)]),a}function Yt(n,t,e,i,r,s,o="#102c50",a="white"){const l=Math.min(2048,Math.round(i/r*128));An(n,t,e,i,r,es(l,128,u=>{u.fillStyle=o,u.fillRect(0,0,l,128),u.fillStyle=a,u.textAlign="center",u.textBaseline="middle",u.font="900 91px Arial, sans-serif",u.fillText(s,l/2,69,l*.92)}))}const Ue={},l1=new of;for(const n of["concrete","lawn","leaves","skyline","boxes","cafe","shop","reflection","match"]){const t=l1.load("./"+n+".webp");t.colorSpace=nn,t.anisotropy=2,Ue[n]=t}for(const n of["concrete","lawn","shop"]){const t=Ue[n];t.wrapS=t.wrapT=Xr}Ue.leaves.wrapS=Xr;Ue.shop.center.set(.5,.5);Ue.shop.rotation=lt/2;Ue.shop.repeat.set(1,4);Ue.lawn.repeat.set(13,19);Ue.concrete.repeat.set(4,1);const Tf=new Kn,bf=new zs(.5,1),$r=es(512,512,n=>{for(let t=0;t<16;t++)for(let e=0;e<16;e++){const i=t===0||e===0?119+Tn()*15:157+Tn()*37;n.fillStyle="rgb("+i+","+(i-2)+","+(i-6)+")",n.fillRect(t*32,e*32,32,32),n.fillStyle="#4149507a",n.fillRect(t*32,e*32,32,1),n.fillRect(t*32,e*32,1,32)}for(let t=0;t<25e3;t++)n.fillStyle="rgba(60,52,38,.12)",n.fillRect(Tn()*512,Tn()*512,1,1)});$r.wrapS=$r.wrapT=Xr;$r.repeat.set(42,42);Ue.concrete.onUpdate=()=>{Ue.concrete.onUpdate=null;const n=$r.image.getContext("2d");n.globalCompositeOperation="overlay",n.globalAlpha=.65,n.drawImage(Ue.concrete.image,0,0,512,512),$r.needsUpdate=!0};const hl=new ze(new hi(340,340),new Ps({map:$r}));hl.rotation.x=-lt/2;hl.receiveShadow=!0;Ze.add(hl);F(0,-.13,0,900,.2,900,9547653);const Af=new Kn;let wf;function Rf(n,t,e,i){for(let a=0;a<18;a++)F(n,.02,t+i*((a+.5)/18-.5),e,.04,i/18,a%2?4822862:5677911);const r=An(n,.045,t,e,i,Ue.lawn,!0);r.material.color.setRGB(.42,.89,.34),r.material.opacity=.43,r.material.depthWrite=!1;const s=(a,c,l,u)=>F(n+a,.055,t+c,l,.02,u,Nt);s(0,0,68,.13);for(let a of[-1,1]){s(a*34,0,.13,105),s(0,a*52.5,68,.13);for(let[c,l]of[[40.32,16.5],[18.32,5.5]]){s(0,a*(52.5-l),c,.13);for(let u of[-1,1])s(u*c/2,a*(52.5-l/2),.13,l)}s(0,a*41.5,.25,.25);for(let c of[-1,1])F(n+c*3.66,1.25,t+a*52.5,.13,2.5,.13,Nt);F(n,2.5,t+a*52.5,7.45,.13,.13,Nt);for(const c of[-3.66,3.66]){F(n+c,2.5,t+a*53.4,.065,.065,1.8,Nt),F(n+c,1.25,t+a*54.3,.055,2.5,.055,Nt);for(let l=1;l<9;l++)F(n+c,1.25,t+a*(52.5+l*.2),.017,2.5,.017,Nt);for(let l=1;l<13;l++)F(n+c,l*.2,t+a*53.4,.017,.017,1.8,Nt)}n===0&&a===1&&(Ci=Af);for(let c=-18;c<=18;c++)F(n+c*.2,1.25,t+a*54.3,.02,2.5,.02,Nt);for(let c=0;c<13;c++)F(n,c*.2+.08,t+a*54.3,7.3,.02,.02,Nt);Ci=null}const o=new ze(new nl(9.08,9.22,80),new fi({color:Nt}));o.rotation.x=-lt/2,o.position.copy(qo(n,.07,t)),Ze.add(o)}Rf(0,0,81,117);const u1=new Qr(.055,.17,.34,8);for(const[n,t]of[[-18,-34],[18,-34],[-9,-34],[9,-34],[0,-34],[-5,39],[5,39],[10,41],[-27,8],[-27,-8],[27,8],[27,-8]])F(n,.09,t,.42,.07,.42,16735257),F(n,.29,t,1,1,1,16741911,0,u1),F(n,.32,t,.23,.06,.23,Nt);Rt=lt/2;Rf(123,0,74,112);Rt=0;const Cf=es(2048,64,(n,t,e)=>{const i=[["iM뱅크","#008581"],["DAEGU FC","#103c78"],["하나은행","#00786e"],["대구광역시","#0072bf"],["WE ARE DAEGU","#14203c"],["iM금융그룹","#008b90"]];n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Arial, sans-serif";for(let r=0;r<i.length;r++){const[s,o]=i[r],a=t/i.length;n.fillStyle=o,n.fillRect(r*a,0,a+1,e),n.fillStyle="#fff",n.fillText(s,(r+.5)*a,34,a*.89)}n.fillStyle="#12253b50";for(let r=0;r<e;r+=3)n.fillRect(0,r,t,1);for(let r=0;r<t;r+=4)n.fillRect(r,0,1,e)});for(let n=0;n<4;n++){Rt=n*lt/2;const t=n%2?108:72,e=n%2?38.6:56.7,i=n%2?3:2;F(0,.59,e,t,1.14,.28,1778474);for(let r=0;r<i;r++)for(const s of[1,-1]){const o=36*(r+.5)-t/2;s<0&&(Rt+=lt);const a=An(s*o,.61,s*e+.19,35.95,.98,Cf);a.material.transparent=!1,s<0&&(Rt-=lt)}for(let r=-t/2;r<=t/2;r+=3)F(r,.5,e,.076,1.13,.32,2632496)}Rt=0;const Ic=new Kn,Nc=[];let Pf;const Fc=new Kn().rotateX(-.34);function f1(n,t,e){for(const r of[17.36,18.69,19.4])F(n,r,t,12,.095,.14,6586508);for(let r=0;r<6;r++){const s=n-6+r*2;Ii(s,18.68,s+1,19.43,t,.085,Xt),Ii(s+1,19.43,s+2,18.68,t,.085,Xt),r%2===0&&F(s+.1,18.38,t,.12,2.21,.14,6586508)}if(e)for(let r=0;r<10;r++)for(let s=0;s<2;s++){const o=n-5.4+r*1.2,a=17.73+.61*s;F(o,a,t,.98,.56,.54,2306881),F(o,a,t-.31,.87,.45,.09,16774091,0,Fc)}}function Du(n,t,e){for(const r of[-1,1]){const s=n+r*e/4;F(s,4.2,t,e/2,.19,.22,3359564),F(s,.48,t,e/2,.86,.14,6912385);for(const o of[.94,2.17,3.91])F(s,o,t,e/2,.095,.12,3359564);for(let o=.12;o<e/2;o+=.23)F(n+r*o,2.5,t,.048,3.31,.07,Xt);for(const o of[.06,e/2])F(n+r*o,2.13,t,.12,4.24,.19,3359564);Ii(s-e*.23,1,s+e*.23,3.9,t+.06,.088,Xt)}F(n,2.15,t+.11,.84,.23,.09,14790200)}function h1(n,t){const r=(s,o,a,c,l,u,h)=>F(n+s,o,t+a,c,l,u,h);r(0,.74,0,2.14,.72,5.65,Nt),r(0,1.68,.76,2.12,1.63,4.14,Nt),r(0,1.53,-1.72,2,.94,1.23,kn),r(0,2.07,-1.73,2.09,.18,1.35,Nt),r(0,1.1,-2.5,2.06,.34,.65,Nt),r(0,.67,-2.86,1.24,.36,.08,_e),r(0,1.09,0,2.17,.21,5.72,1086312),r(0,2.53,-1,1.85,.16,.41,Xt);for(const s of[-1,1]){for(const o of[-1.8,1.7])r(s*.99,.39,o,.29,.72,.73,1317408),r(s*1.15,.39,o,.03,.4,.4,Xt);r(s*.69,2.67,-1,.52,.19,.36,13842215),r(s*.82,.84,-2.86,.39,.2,.08,16775387),r(s*.95,.81,2.86,.17,.48,.08,13842215),r(s*.5,1.8,2.84,.87,.66,.08,kn),r(s*1.07,1.8,.92,.05,.88,.28,1086312),r(s*1.07,1.8,.92,.05,.28,.88,1086312)}Yt(n,1.39,t+2.9,1.7,.31,"119   구급차","#ffffff","#137451"),Rt+=lt,Yt(-n,1.12,2.89-t,1.64,.27,"119   AMBULANCE","#ffffff","#bf3027"),Rt-=lt}function d1([n,t,e,i,r],s){Rt=s*lt/2,F1(e,t);const o=n==="W",a=(c,l=0)=>i.some(u=>pt(c-u)<3.2+l);for(let c=-e;c<e;c+=3)a(c,2)||F(c,4.91,t+1.48,.04,.38,1.95,Xt),a(c+1.5,3)||F(c+1.5,4.71,t+1.86,2.9,.055,.12,Nt);for(let c=-e+.5;c<e;c++)!a(c)&&!Ls.some(([l,u,h])=>s===l&&pt(u-c)<h/2+.4)&&(F(c,2.5,t-3,1,5,6,kn),F(c,2,t+.04,.08,4,.08,Xt),F(c,.36,t+.04,1,.72,.1,_e));for(let c=-e;c<e;c+=6){const l=c+3;if(a(l,3)||Ls.some(([h,d,p])=>s===h&&pt(d-l)<p/2+3))continue;const u=An(l,2.52,t+.014,5.98,3.54,Ue.reflection);u.material.opacity=.49}F(0,4.76,t,e*2,.35,3,_e);for(let[c,l]of i.entries()){F(l,4.6,t+1.45,10,1.7,.6,1064050),Yt(l,4.6,t+1.77,9.9,1.64,"GATE  "+r[c]+"  |  "+J_(s,c),r[c]==="8"?"#94342c":"#103c72");for(let u of[-1,1])F(l+3.45*u,1.98,t+1,.58,3.96,1.4,Ln);if(Ef({box:F,sign:Yt},s,l),o){for(const u of[-1,1])F(l+u*3.2,5,t-5.25,.16,9.8,10.5,14341573);Yt(l,Ut+2.7,t-11.65,6,.6,"← W1    |    W2 · W3 · T1 →"),Yt(l-5,3,t+.24,3.25,.64,"엔젤클럽  매표소")}F(l,.019,t+15,.38,.03,27,15317330)}if(F(0,Ut-.16,t-12.68,e*2,.32,1.82,Pe),!o){let c=-e;for(const l of[...i,e+3])F((c+l-3)/2,Ut-.17,t-11.54,l-3-c,.32,.55,Pe),c=l+3}F(0,Ut+.01,t-13.36,e*2,.02,.12,16764244);for(let c=-e;c<e;c++)pt(c+.5-rn(s,Xn(s,c+.5)))<1||((c===e-1||pt(c+1.5-rn(s,Xn(s,c+1.5)))<1)&&F(c+1,Ut+.51,t-13.5,.05,1,.05,Xt),F(c,Ut+.51,t-13.5,.05,1,.05,Xt),F(c+.5,Ut+1,t-13.5,1,.06,.06,Xt));if(s===2&&(F(Lc,Ut+.014,t-12.62,.16,.025,1.66,15038259),Yt(Lc,Ut+2.4,t-12.5,4,.55,"N5 · 원정 구역","#9c3e32")),s===1){F(0,Gs(29)+.98,t-.32,120,.66,.13,_e),Yt(10,21,t+1.69,30,2.54,"대구 iM뱅크 PARK","#8296a7","#0a365d");for(const c of[-1,1])Yt(c*54,3.75,t+.18,7.6,1,"매표소  TICKETS"),Yt(c*27,3.65,t+.18,3,.65,"E/L · 승강기")}else if(o)for(const[c,l]of[[-26,"10  SKY BOX / VIP"],[0,"11  MEDIA"],[26,"12"]])Yt(c,3.7,t+.18,10,1,"GATE "+l);Rt+=lt;for(let c=1;c<=Li[s];c++){const l=rn(s,c);Yt(-l,Ut+2.24,13.57-t,4.3,.72,n+c+"   ↓   "+Vo(s,c),s===2&&c===5?"#932f22":"#174667")}Rt-=lt;for(let c=0;c<(o?13:30);c++){const l=c>=13,u=t-21.5+c*.67+(l?1.25:0),h=.92+c*.43+(l?1:0);if(c===12){for(let p=1;p<=Li[s];p++){const _=rn(s,p);if(!o)for(let x=0;x<4;x++)F(_,Ut+.18+x*.35-.1,t-11.87+x*.39,1.96,.2,.42,Pe)}continue}const d=l&&c<(s===1?20:21);if(o&&c<5)for(const p of[-1,1])F(p*31.5,h-.28,u,57,.56,.7,Pe);else{let p=-e;for(const _ of[...d?i:[],e+3])F((p+_-3)/2,h-.28,u,_-3-p,.56,.7,s===1&&c>=20?4282220:Pe),p=_+3}for(let p=-e+.5;p<e;p++)if(!(d&&a(p)||o&&c<5&&pt(p)<3)&&(o&&pt(p)<oi&&F(p,h+.46,u-.32,.96,.08,.14,Nt),!(pt(p-rn(s,Xn(s,p)))<1||sl(s,Xn(s,p),c))))for(let _ of[-.25,.25]){let x=o&&pt(p)<oi?11393777:l?_e:Tn()<.22?3445446:6604526;s===1&&l&&Z_(p+_,c)&&(x=Nt),Ci="seat"+s+"-"+Math.floor((p+e)/24),F(p+_,h+.2,u,.45,.14,.43,x),Ci="back"+s+"-"+Math.floor((p+e)/24),F(p+_,h+.42,u+.18,.45,.44,.095,x),Ci=null}}if(o){Rt+=lt,p1(t);const c=21.5-t;F(0,1.43,c+.05,5.96,2.85,.08,1122355),F(0,2.94,c-1.45,6.3,.23,3.35,Ln);for(const u of[-1,1])F(u*3,1.44,c-1.45,.2,2.88,3.35,Xt),Yt(-u*8,Ut+.51,13.57-t,6,.78,u<0?"T1   /   TABLE":"T2   /   TABLE");const l=An(0,13.05,12.61-t,117,6,Ue.boxes);l.geometry.attributes.uv.set([0,.47,1,.91,0,.18,1,.13]),l.material.transparent=!1,Rt-=lt,F(0,13.1,t-7,118,6,10,kn);for(let u of[10,13.5,16])F(0,u,t-7,119,.5,11,Nt);F(0,10.1,t-14,43,.52,3.2,15328472);for(let u=-21;u<=21;u++)F(u,10.83,t-15.52,.055,1.06,.06,Xt);F(0,11.35,t-15.52,42,.07,.08,Xt);for(const u of[-1,1]){F(40*u,15.38,t-12.72,38,1.54,.28,14801605),F(40*u,10.85,t-12.72,38,1.26,.28,14801605);for(let h=21;h<60;h+=5)F(h*u,13,t-12.72,1.48,4.8,.28,14801605)}for(let u=-59;u<60;u+=3)F(u,13,t-12,.12,6,.18,Xt)}for(let c=-e;c<e;c+=12){F(c+6,20,t-11,12,1,26,14870763);for(let l=0;l<25;l+=3)F(c,18.95,t+1-l,.25,.33,3.1,Xt);F(c+6,19.2,t-23,12,.62,.7,Ln),f1(c+6,t-23.48,(s===1||s===3)&&pt(c+6)<49),s===0&&pt(c)<38&&F(c+6,20.6,t-10,11,.15,10,_e)}Rt+=lt,Yt(0,17,-t+19,23,1.5,n+"    /    DAEGU FC","#145a92"),Rt-=lt}function p1(n){const i=(r,s,o,a,c,l,u)=>F(-r,Ut+s,o-n,a,c,l,u);for(const[r,s]of[[-60,-47.2],[-40.8,-oi],[-oi,oi],[oi,60]]){const o=(r+s)/2,a=s-r,c=si,l=Math.max(11.78,c);if(i(o,-.38,(l+1)/2,a,.76,l-1,Pe),i(o,1.93,5,a,3.86,.22,14210249),i(o,.33,c-.1,a,.66,.2,14210249),i(o,3.25,c-.1,a,1.24,.2,14210249),i(o,2.63,c,a,.13,.16,2373962),i(o,.69,c,a,.12,.16,Xt),i(o,2.94,c,a,.07,.05,Ln),pt(o)>oi)for(let d=r+2;d<s-1;d+=5)i(d,1.65,c+.06,1.9,2.1,.14,14210249);const u=An(-o,Ut+1.66,c-n,a,1.86,Ue.reflection);u.material.opacity=.19,u.material.depthWrite=!1;const h=Math.round(a/3);for(let d=0;d<h;d++){const p=r+(d+.5)*a/h;if(i(r+d*a/h,1.66,c,.11,2,.13,2373962),d%3===0&&i(r+d*a/h,1.8,(5+c)/2,.14,3.6,c-5,14210249),i(p,3.55,c-2,1.9,.1,.48,16774347),i(p,.78,c-1.45,2.2,.1,.85,12226664),i(p-.77,.39,c-1.45,.46,.77,.79,Nt),i(p+.87,.39,c-1.45,.08,.77,.79,Xt),i(p,1,c-1.47,.08,.35,.1,2373962),i(p,1.28,c-1.47,.82,.49,.09,2373962),i(p+.22,.94,c-2.25,.62,.95,.14,kn),d%3===1)for(let _=0;_<8;_++)i(p,2.54-_*.095,c-.08,a/h-.12,.07,.04,Nt)}for(const d of[r,s])i(d,1.9,(5+c)/2,.16,3.8,c-5,14210249)}Yt(44,Ut+3.01,10.73-n,6,.55,"9   EXIT   ·   출구"),Yt(0,Ut+3.25,si+.13-n,9,.55,"DAEGU FC    /    OFFICE");for(const r of[-1,1]){const s=r*9;i(s,1.22,si+.09,1.55,2.44,.12,2373962),i(s,1.16,si+.16,1.35,2.32,.05,kn),i(s+.51,1,si+.22,.045,.46,.08,Nt),Yt(-s,Ut+1.65,si+.2-n,1.18,.24,"관계자 외 출입금지","#95352a"),Yt(-s,Ut+2.77,si+.15-n,3,.38,"← W6     본부동     W1 →")}}On.forEach(d1);const m1=new of;function Df(n){const t=m1.load("./"+n+".jpg",()=>t.dispatchEvent({type:"update"}));return t.colorSpace=nn,t.anisotropy=4,t}const g1=Df("legends"),ka=Df("players");for(let n=0;n<4;n++){Rt=n*lt/2;const t=On[n][1];for(let e of On[n][3])for(let i=0;i<2;i++){const r=ka.clone();r.repeat.x=.5,r.offset.x=.5*i,r.needsUpdate=!0,ka.addEventListener("update",()=>{r.needsUpdate=!0}),An(e+(i===0?-1:1)*4.9,1.82,t+1.85,1.19,3.55,r)}if(n!==3)for(let e=-36;e<=36;e+=24)An(e,15.86,t+1.89,11.91,5.96,g1),e<36&&An(e+12,15.86,t+1.89,11.91,5.96,ka);Rt+=lt;for(let e=1;e<=Li[n];e++){const i=Hs[n]+e+"  "+Vo(n,e),r=n===2&&e===5?"#95382f":n===2?"#2a5a58":"#0c548e";Yt(-rn(n,e),.62,22.1-t,6.8,.88,i+"  1F",r),n!==3&&Yt(-rn(n,e),9.7,12.27-t,7,.83,i+"  2F",r)}}for(const n of Ls)Rt=n[0]*lt/2,i1({box:F,sign:Yt,ball:a1,panel:An,photos:Ue,fabric:es},n);Rt=0;for(let n of[27,32]){F(n,.72,84,1.4,.14,1.1,13124922),F(n,.36,84,.24,.72,.24,Xt);for(let t of[-1,1])F(n,.27,84+t,.55,.52,.52,1214305),F(n,.65,84+t*1.23,.55,.52,.09,1214305)}for(let n=0;n<4;n++){Rt=lt/4+n*lt/2;const t=n%2?12.73:-12.73,e=86.97,i=110.45/Math.SQRT2;F(t,Ut-.161,i,13.45,.32,1.85,Pe);for(const r of[-1,1]){if(F(t,Ut+.015,i+r*.8,12,.02,.12,16764738),n===0&&r===1){F(t,Ut+1,i+.9,3,.065,.065,Xt);for(const s of[-1,1])F(t+4.4*s,Ut+1,i+.9,2.8,.065,.065,Xt)}else if(n===1&&r===1)for(const s of[-1,1])F(t+s*3.38,Ut+1,i+.9,4.76,.065,.065,Xt);else if(n===3&&r===1)for(const s of[-1,1])F(t+s*4.4,Ut+1,i+.9,2.8,.065,.065,Xt);else F(t,Ut+1,i+r*.9,11.25,.065,.065,Xt);for(let s=-5;s<=5;s++)r===1&&(n===3&&pt(s)<3||n===0&&pt(s)===2||n===1&&s===0)||F(t+s,Ut+.5,i+r*.9,.055,1,.055,Xt)}if(n===1){F(t,Ut-.19,i+4.78,16,.36,7.85,Pe);for(const r of[-7,7])F(t+r,Ut/2,i+3.8,.42,Ut,.42,Pe);Ci=Ic,Y_({box:F,finishRow:()=>Nc.push(Nr.get(Ic).length)},t,i,Ut),Ci=null,Rt+=lt,Yt(-t,Ut+.26,.85-i,7,.5,"E9   ·   E10    TABLE","#134592"),Rt-=lt}if(n>1&&Yt(t,Ut+2.62,i-.86,7,.56,n===3?"← W6 · W5 · W4 · T2   |   S1 →":"←  연결 통로  →","#124578"),n===3){Ef({box:F,sign:Yt},3,In.u,In.r);const r=In.u,s=In.r;for(const o of[-1,1])F(r+o*9.36,3.35,e-2,11.25,6.7,4,15328470),F(r+o*3.5,6,s-.9,.44,12,.44,Nt),Du(r+o*5,s,3),F(r+o*3.3,2,s-2,.24,4,4,Pe),F(r+o*4.5,2.2,s+3,.14,4.4,.14,Xt),F(r+o*4.5,4.48,s+1,.17,.2,4.2,Xt);F(r-10,7,e-2,8,14,4.2,14933694);for(let o=1;o<14;o++)F(r-10,o,e+.12,8,.03,.035,11512208);F(r-10,1.2,e+.16,2.4,2.4,.12,11908270),F(r,4.58,s+3,9.18,.24,.28,Nt),F(r,4.08,s+.16,9.1,1,.18,Nt),Yt(r,4.08,s+.27,8.95,.84,"GATE 1   W4–6 / T2","#b7e7f1","#152f44"),F(r,.018,s+4,.19,.03,7.8,14925139),Rt+=lt,Yt(-r,Ut+2.25,-i-.87,6,.64,"출구 1   EXIT   ↓","#123f6a"),Rt-=lt}else{for(const r of[-1,1])F(t+r*9.5,2.5,e-1,11,5,2,kn);if(F(t,4.65,e-1,8,.8,2,Xt),Du(t,e+.1,8),n===2){h1(t+1.3,78.2),Yt(t,4.65,e+.06,6.6,.58,"119   구급차 전용   |   비상 통로","#166856");for(const r of[-1,1])F(t+1.3+r*1.72,.04,80,.1,.02,13,16767817)}F(t,5.7,e,30,1.35,1,Pe),F(t,11.7,e,30,1.35,1,Pe),F(t,21,e+1,31,3,1,Xt);for(let r=-15;r<15;r+=.5)F(t+r,21,e+1.53,.1,3,.14,7637143);for(let r=-10;r<=10;r+=10)for(let s of[-1,1])Ii(t+r+4*s,5,t+r-3*s,20,e+1+s*.42,.8,Nt)}if(n===3){F(t,21,e+1,31,3,1,Nt);for(const r of[-12,-5,5,12])F(t+r,13,e,.44,13,.44,Nt);for(let r=-15;r<15;r+=3)Ii(t+r,17.6,t+r+3,19.6,e,.13,Xt)}n||Yt(t,21,e+1.7,25,2.8,"대구 iM뱅크 PARK","#8296a7","#062c55");for(let r=0;r<22;r++)F(t,19.98,e+1-r,31-Math.max(0,r-1)*1.35,1,1.1,Nt);if(n===0){F(t,5.68,i-1.08,12,.78,1.25,Pe),F(t,3.27,i-1.45,9.9,3.96,.25,1516078);for(const r of[-1,1]){F(t+r*5,2.76,i-1.1,.54,5.52,1.65,Pe),F(t+r*1.48,7.54,i+3.2,.16,3,4.75,Pe);for(let s=0;s<6;s++){const o=Ut+.43*(s+1),a=i+1.24+s*.67;F(t+r*3.75,o-.23,a,4.5,.46,.68,Pe);for(let c=0;c<6;c++){const l=t+r*(3.25+.5*c);F(l,o+.2,a,.45,.14,.43,s<3?Ln:_e),F(l,o+.42,a+.18,.45,.44,.095,s<3?Ln:_e)}}}F(t,9.12,i+3.2,3.15,.32,4.76,Pe),F(t,7.58,i+5.55,12,3.1,.18,kn),Rt+=lt,Yt(-t,5.68,1.75-i,11,.73,"대구 iM뱅크 PARK","#117fba"),Yt(-t,9.12,-i-.78,2.8,.32,"S5    |    E1","#1771a2"),Rt-=lt}if(n%2===0){const r=n===0?i+5.8:e-13;F(t,14,r,16,8,1,_e),Rt+=lt,An(-t,14.8,1-r,15,5.78,Ue.match),Yt(-t,10.94,1-r,15,1.62,"DAEGU   0 : 0   AWAY","#0b497c");for(const s of Fr.slice(-2))s[3]=190}}Rt=0;const Lf=[];function Vs(n,t,e,i){Lf.push([n,t,e/2+.38,i/2+.38])}C_(F,Yt);Yt(he.x+.55,1.033,he.z-.79,.49,.136,"Lions","#164abb");Vs(he.x,he.z,3.84,2.74);function Dr(n,t){Vs(n,t,.65,.65),F(n,2,t,.41,4,.41,6768693);for(let e=0;e<6;e++){const i=e*2,r=4+Tn()*2;Ii(n,2.1,n+re(i)*1.7,r,t,.14,6246468),F(n+re(i)*1.4,r,t+de(i)*1.4,3.4,3.6+Tn(),3.2,[14019270,16775635,11720643][e%3],i,bf)}}for(let n=-9;n<=9;n++)Dr(102,n*10),Dr(n*10,114),Dr(-79,n*10),pt(n)<6&&Dr(n*10,-95);for(let n of[-56,-47,-33,-17,-7,6,17,37,52])Dr(74,n),F(74,.06,n,2.75,.12,5.3,8954725),F(74,.04,n,3,.08,5.6,Pe);for(let n=-80;n<=-56;n+=3)F(n,.34,85,.61,.67,.61,Nt),F(n,.52,85,.64,.09,.64,Xt),Vs(n,85,.61,.61);for(let n=-80;n<85;n+=14)F(-79,.09,n,3.5,.17,4.4,7903061);for(let n=-30;n<=-18;n+=3)F(90,.045,n+1.5,5.36,.014,2.82,4617883),F(87.7,.13,n+1.5,.14,.18,1.65,_e);for(const n of[-30,-18])F(86,1.15,n,.07,2.3,.07,Xt),F(86,2.08,n,.1,.76,.65,1530788),Rt=-lt/2,Yt(n,2.08,-85.93,.62,.63,"P ♿","#175ba4"),Rt=0;for(let n=-9;n<=9;n++)pt(n)>1&&F(n*4,.2,-96.8,3.98,.4,.9,5994555),pt(n)>2&&Dr(n*4,-91);for(const n of[-68,-63,-58,-53])F(132,2,n,1,4,1,Nt),F(132,1.28,n,1.3,2.56,1.3,2585976);F(132,5,-60,17,.75,26,Nt);F(123.41,5,-60,.2,.78,26,33910);Rt=-lt/2;Yt(-60,5,-123.28,7,.71,"GS칼텍스","#007b70");Rt=0;for(let n=-4;n<=4;n++)F(124,1.2,24+n*6,.34,2.4,.36,Pe),F(124,1.86,27+n*6,.1,.13,6,Xt);Rt=-lt/2;Yt(24,2.45,-123.76,8,1.2,"칠성고등학교","#244557");Rt=0;F(-142,.02,0,110,.04,157,4424780);F(-94,.32,0,14,.6,115,8947845);for(let n=0;n<9;n++)F(-88-n*.82,3.33-.36*n,0,.86,.42,113,Pe),F(-88-n*.82,3.61-.36*n,0,.7,.24,112,4417408);for(let n=-56;n<=56;n+=4)F(-87,4.6,n,.11,9.2,.11,4613213);for(let n=1;n<9;n+=.42)F(-87,n,0,.045,.04,112,4810844);F(-87,1.68,0,.52,3.36,112,9214364);Rt=lt/2;Yt(0,2.05,-86.69,14,1.35,"대구복합스포츠타운  야구장","#25534f");Rt=0;for(let n of[-49,49]){F(-97,14,n,.7,28,.7,Xt),F(-97,28,n,1,4.2,8,Xt);for(let t=-3;t<=3;t++)for(let e=-1;e<=1;e++)F(-96.42,28+e*1.24,n+t,.28,.89,.89,Nt)}F(-126,.06,20,42,.06,42,11957067);F(-62,2.5,-122,10,5,50,Pe);F(-62,3,-96.88,9,2.9,.18,kn);Yt(-62,3.46,-96.72,9,.88,"마시그래이","#ffd055","#141414");Vs(-62,-122,10,50);for(let n=-56;n<59;n+=3)F(n,3,-99,.12,6,.12,3360326);for(let n=-56;n<59;n+=.48)F(n,2.65,-99,.026,5.3,.026,2573878);for(let n=.2;n<=5.9;n+=.38)F(1,n,-99,114,.028,.027,3229752);F(1,.38,-98.9,114,.76,.5,5534001);Yt(0,2.47,-98.75,14,1.3,"대구FC  유소년축구센터","#143656","#9fddff");for(const n of[0,1]){Rt=n*lt/2;const t=n?103.5:116.5,e=n?67:-40;for(let i=-100;i<100;i+=2)pt(i-e)>5&&F(i,.08,t,1.98,.15,.35,Pe);for(let i=0;i<14;i++)F(e,.073,t+.6+i*1.04,5,.025,.51,Nt);for(let i=-6;i<=6;i++)F(e+6,.05,t-9+i,.39,.04,.8,Nt);F(e+5,2.62,t-1,.12,5.24,.12,Xt),Rt+=lt,Yt(-e-5,4.78,1.16-t,4,.95,n?"침산로":"고성로","#1468a0")}Rt=0;for(let n=0;n<2;n++){Rt=n*lt/2;const t=n?111:124;F(0,.02,t,340,.04,15,5594728);for(let e=-154;e<154;e+=7)F(e,.05,t,3,.02,.18,Nt);for(let e=-140;e<140;e+=16){if(n&&e>30&&e<84)continue;const i=n?6+Tn()*15:21+Tn()*53;if(!n){Rt+=lt;const r=An(-e,i/2,9.12-t-24,15,i,Ue.skyline),s=(e+140)/16%3,o=[.048,.28,.42][s],a=[.108,.346,.477][s],c=[.695,.74,.72][s];r.geometry.attributes.uv.set([o,c,a,c,o,.08,a,.08]),r.material.transparent=!1,Rt-=lt}if(F(e,i/2,t+24,15,i,18,[14078664,10857651,15130323][Math.floor(Tn()*3)]),n)for(let r=3;r<i;r+=3.3)for(let s=-5;s<=5;s+=3)F(e+s,r,t+14.9,2,1.7,.3,kn)}}Rt=0;for(let n=0;n<4;n++){Rt=n%3*lt/2;const t=[108,90,89,96][n],e=n===1?75:42;F(0,.018,t,e*2,.03,5.9,8751502);for(let i=-e;i<e;i+=3){if(F(i,.05,t,.1,.02,5.4,Nt),Tn()<.42||pt(i)<6||n===2&&pt(pt(i)-21)<5||n===1&&pt(i-10)<5||n===3&&pt(i-36)<6)continue;const r=[Nt,Xt,_e,12928572,2633526][Math.floor(Tn()*5)];F(i+1.5,.61,t,1.93,.83,4.5,r),F(i+1.5,1.21,t,1.78,.54,2.65,kn),F(i+1.5,1.52,t,1.8,.12,2.7,r);for(let o of[-1,1])for(let a of[-1,1])F(i+1.5+o*.91,.34,t+a*1.4,.24,.65,.68,1513759),F(i+1.5+o*.69,.8,t+a*2.26,.44,.22,.06,a===1?Nt:15544625);const s=qo(i+1.5,0,t);Vs(s.x,s.z,n===1?4.5:2,n===1?2:4.5)}}Rt=0;for(let n of[-61,-38,10,27,57])F(81,3.6,n,.16,7.2,.16,Xt),F(81,7.2,n,1.2,.15,.55,_e),Rt=lt/2,Yt(-n,4,80.8,1.6,3.3,"DFC","#118ed3"),Rt=0;Rt=lt;for(const[n,t]of[[-13,"우리의 대구"],[0,"후회없이 뛰자!"],[13,"WE ARE DAEGU"]])F(n,1.42,-58.65,12.1,1.63,.11,_e),Yt(n,1.42,-58.57,12,1.56,t,"#072c56","#e0f6ff"),Rt=0,Yt(-n,1.42,58.72,12,1.56,t,"#072c56","#e0f6ff"),Rt=lt;Rt=0;const _1=new Qr(.43,.38,.72,18),Lu=new Qr(.44,.44,.06,18);for(const n of[-4,0,4])F(n,1.63,59.22,1,1,1,1797031,0,_1),F(n,2.02,59.22,1,1,1,Nt,0,Lu),F(n,1.26,59.22,1,1,1,Xt,0,Lu);const Uf=[];for(const n of[-8,8]){F(n,4.5,61,.09,6,.09,Xt);const t=new ze(new hi(3.3,2,15,4),new fi({side:Pn,map:es(256,128,e=>{e.fillStyle="#51bde8",e.fillRect(0,0,256,128),e.fillStyle="#0a2f57",e.fillRect(0,26,256,76),e.fillStyle="white",e.font="bold 44px Arial",e.textAlign="center",e.fillText("DAEGU",128,80)})}));t.position.set(n+1.65,6.4,61),Uf.push(t),Ze.add(t)}function x1(n){for(let t of Uf){const e=t.geometry.attributes.position;for(let i=0;i<e.count;i++)e.setZ(i,(e.getX(i)+1.65)*.18*re(e.getX(i)*2.6-n*.005));e.needsUpdate=!0}for(let t=0;t<3;t++)Ki((t-1)*4,59.92,0,re(n*.009+t*.24),30+t,.92,!0);for(let t=0;t<55;t++){const e=2+2*Math.floor(t/11),i=(t%11-5)*1.46;pt(i)<2.1||e===2||e===10||Ki(i,59.5+vf(e),0,.8*re(n*.007+t),40+t,Gs(e)+.11*pt(re(n*.006+t)),!1,!0)}}for(const n of[Cf,Ue.skyline]){const t=[];for(let i=Fr.length-1;i>=0;i--){const[r]=Fr[i];r.material.map===n&&(r.updateMatrix(),t.push(r.geometry.applyMatrix4(r.matrix)),Ze.remove(r),Fr.splice(i,1),r.material.dispose())}const e=new ze(r1(t),new fi({map:n,polygonOffset:!0,polygonOffsetUnits:-3,polygonOffsetFactor:-1}));Ze.add(e)}for(let[n,t]of Nr){const e=typeof n=="string"?fl:n,i=e===Fc?new fi:new Ps(e===bf?{map:Ue.leaves}:e===Tf?{map:Ue.concrete,emissive:5462377}:{}),r=new Cs(e,i,t.length);if(n===Ic&&(Pf=r),n===Af&&(wf=r),t.forEach(([s,o],a)=>{r.setMatrixAt(a,s),r.setColorAt(a,o)}),typeof n=="string"){r.computeBoundingSphere();const o=n.startsWith("back")?new Cs(c1,new Ps({side:Pn}),t.length):null;o&&(o.instanceMatrix=r.instanceMatrix,o.instanceColor=r.instanceColor,o.boundingSphere=r.boundingSphere,Ze.add(o)),yf.push({inst:r,far:o,center:r.boundingSphere.center})}r.receiveShadow=!0,r.castShadow=e!==Fc&&typeof n!="string",Ze.add(r)}Nr.clear();const qn=new Cs(fl,new Ps,3500);qn.frustumCulled=!1;Ze.add(qn);let yi=0;const xo=new ve,ps=new ve,If=new oe;function dl(n,t){qn.setMatrixAt(yi,n),qn.setColorAt(yi++,If.set(t))}const v1=P_(dl),M1=W_(Ze,dl),S1=z_(dl);function Ki(n,t,e,i,r,s=0,o=!1,a=!1,c=null,l=0){const u=!r&&we,h=!c&&!r&&Ni>performance.now(),d=!r&&(j==null?void 0:j.sat),p=r||u?_e:[_e,Nt,1447969,4353438][Gt.pants],_=u?5555711:o||a?r%4?Ln:Nt:r?[Ln,_e,Nt,2137055,16760131][r%5]:{home:Ln,away:13052224,plain:15524299}[Gt.kit],x=[2302775,4729376,1513506][r%3],m=15906190;xo.position.set(n,s+.055,t),xo.rotation.set(0,e,l,"YXZ"),xo.updateMatrix();function f(g,y,v,w,R,b,C,M=0){ps.position.set(g,y-(d&&(y>.65||Gt.scarf&&pt(v)===.295)?.29:0),v),ps.rotation.x=M,ps.scale.set(w,R,b),ps.updateMatrix(),qn.setMatrixAt(yi,ps.matrix.premultiply(xo.matrix)),qn.setColorAt(yi++,If.set(C))}f(0,.012,0,.87,.02,.56,5857383);for(let g of[-1,1]){const y=u&&g===1&&Or.swing?Or.swing*1.55:i*g;if(d?(f(.16*g,.42,-.22,.27,.23,.52,p),f(.16*g,.16,-.4,.26,.39,.26,p)):f(.16*g,.36,y*.17,.27,.57,.29,p,y*.56),f(.16*g+(u&&g===1?.21*Or.swing:0),.107,d?-.49:y*.33-.05,.29,.19,.44,Nt),c){const v=1+.32*c.lift;f(.37*g,1.095+.1*c.lift,-.15,.2,.25,.37,_),f(.28*g,v,-.395,.17,.17,.45,m,.62*c.lift),f(.185*g,.99+.44*c.lift,-.54,.16,.17,.18,m)}else if(o){const v=(1+y)*.5;f(.4*g,1.04+v*.18,-.22,.2,.21,.59,_,v*.5),f(.39*g,1.11+v*.28,-.58,.058,.06,.54,15183989,-.34+v*1.32),f(.39*g,1.05+v*.53,-.78,.16,.16,.16,Nt)}else if(h){const v=.5+.5*re(performance.now()*.008);f(.36*g,1.12+v*.21,-.29,.19,.18,.64,m,v*.57),f(.39*g,1.12,-.09,.23,.25,.26,_)}else a?(f(.44*g,1.41+.12*y,-.21,.18,.76,.21,m,-.6),f(.44*g,1.26,-.12,.21,.36,.24,_,-.6)):(f(.427*g,.94,-y*.16,.215,.53,.29,m,-y*.7),f(.427*g,1.12,-y*.05,.23,.31,.32,_,-y*.7));f(.132*g,1.54,-.326,.055,.088,.018,_e)}if(f(0,.95,0,.62,.69,.38,_),f(0,1.28,0,.69,.12,.47,Nt),f(0,1.58,0,.65,.57,.64,m),f(0,1.84,0,.71,.19,.7,x),f(0,1.64,.29,.7,.34,.18,x),f(-.18,1.72,-.33,.29,.15,.09,x),(r?r%2===0:Gt.hat!==3)&&(f(0,1.93,0,.76,.17,.76,r?_e:[_e,Ln,Nt][Gt.hat]),(r||Gt.hat!==2)&&f(0,1.88,-.45,.74,.07,.36,Ln)),!r){if(c){const g=1.025+.4*c.lift+.04*c.tip,y=.87*c.tip,v=(w,R,b,C)=>{f(0,g+w*de(y),-.54+.049*c.lift+w*re(y),R,b,R,C,y)};f(0,1.405,-.324,.106,.036,.016,8730177),v(0,.265,.14,14852157),v(.06,.32,.05,16765290),v(.089,.277,.012,16774879)}else if(h){const g=.5+.5*re(performance.now()*.008);f(0,1.04+g*.39,-.53,.39,.19,.35,Nt),f(0,1.15+g*.39,-.53,.35,.06,.31,14853185),f(0,1.14+g*.27,-.37,.13,.045,.04,9587256)}else!u&&Gt.souvenir&&(f(-.52,.68,-.08,.34,.34,.34,Nt),f(-.52,.68,.09,.15,.15,.04,_e));if(!u&&Gt.scarf){f(0,1.277,0,.88,.21,.64,_e),f(0,1.31,0,.896,.063,.652,Nt);for(const g of[-1,1]){const y=g*.217,v=g*.295;for(let w=0;w<8;w++)f(y,1.19-w*.089,v,.2,.09,.102,[_e,Nt,40667,_e][w%4]);for(let w=-2;w<=2;w++)f(y+w*.039,.49,v,.023,.115,.07,Nt)}}if(u||Gt.kit!=="plain"){for(let g of[-1,1])u||f(.09*g,.96,.207,.067,.31,.03,_e),c?f(.37*g,1.095+.1*c.lift,-.292,.214,.262,.055,_e):f(.41*g,1.02,0,.25,.055,.35,_e);f(-.17,1.14,-.201,.1,.12,.04,_e)}}}const[E1,y1]=Mf(-8),Nf=[["슈팅 훈련",0,2,-14.25,5,-.725,-.178],["패스 훈련",1,5,0,4,lt/2,-.19],["달리기 훈련",2,3,1.25,5,lt,-.15]],ar=[["5번 게이트",84,0,lt/2],["1번 게이트 · W/S",E1,y1,In.angle],["9번 게이트 · W1–3",-71,-44,-lt/2],["팀스토어",62.5,-10.5,lt/2,0,1],...Nf,["남측 식당가",29,92,0],["동측 상가",76,12,lt/2],["만복국수집",38,90,.35],["파전 테이블",he.x,he.z+4.2,0],["홈 응원석",0,55,lt],["E·N 테이블석",...Wo(0),3*lt/4,Ut],["W·N 구급차",-56,-76,5*lt/4],["S·E 전광판 아래",...Xo(0),lt/4,Ut],["서측 관중석",-47,0,-lt/2,5.65],["북측 8번 게이트",-28,-86,lt],["유소년축구센터",0,-86,0],["야구장 앞",-70,1,lt/2],["남측 주차장",0,102,lt/2],["경기장 전경",84,0,.64,0,2]];let Ge=0,pn=0,wr=4.6,Mt,gt,sn,ae,Ve,ue,Us=0,Is=0,Uu=0;const Qi=new Set,yn=xt("#dest"),Ns=xt("#pad"),Yo=xt("#cam");function Nn(n,t=1){$t.zoom=t,$t.updateProjectionMatrix(),ue=n,Yo.textContent=["1인칭 보기","3인칭 보기","3인칭 보기"][n]}function jo(){we&&(we=Or=null,xt("#world").classList.remove("training"))}function gn([n,t,e,i,r=0,s=0]){const o=Nf.find(a=>a[0]===n);if(o){const[,a,c,l,u,h,d]=o;yn.close(),ai(a,c)&&(Ss(a,c,u),j.u=l,Fn(),ae=Ge=pn=h,Ve=d,Nn(1,a===2?1.28:1.52),Je(n+" · 화면을 드래그해 훈련을 둘러보세요"));return}if(n==="E·N 테이블석"){yn.close(),ai(1,9)&&Qo();return}if(n==="S·E 전광판 아래"){yn.close(),ai(0,5)&&ml(1);return}if(n==="서측 관중석"){yn.close(),ai(3,5)&&Ss(3,5,10);return}if(n==="홈 응원석"){yn.close(),ai(0,3)&&(Ss(0,3,3),j.u=6.4,Fn(),ae=1.16,Ve=-.32,Nn(1),Je("S3 · 후회없이 뛰자!"));return}jo(),j=null,Se=Pi=Ni=0,xn(),Mt=t,gt=e,sn=r,Ge=pn=ae=i,wr=4.6,Ve=sn?-.13:.085,Nn(s),yn.close(),n==="팀스토어"&&(Ve=-.23),(n==="파전 테이블"||n==="만복국수집")&&(Ve=-.18,Nn(1))}for(let n of ar){const t=document.createElement("button");t.textContent=n[0],t.onclick=()=>gn(n),xt("#dest section").append(t)}function xn(){Qi.clear(),er=nr=null,Ns.style.opacity=0,Us=Is=0,xt("i").style.transform=""}Zf(yn,Ri,()=>Pr);xt("#places").onclick=xt("#map").onclick=()=>{xn(),yn.showModal(),yn.querySelector(".destList").scrollTop=0};xt("#close").onclick=()=>yn.close();Yo.onclick=()=>{if(ue===2){gn(ar[0]);return}Nn(ue===0?1:0)};const No=xt("#layout");try{localStorage.getItem("dgfc-keys")==="asdf"&&(No.value="asdf")}catch{}No.onchange=()=>{xn();try{localStorage.setItem("dgfc-keys",No.value)}catch{}};let we=null,Or=null;onkeydown=n=>{if(He.busy){if(n.target.tagName==="SELECT"&&n.code!=="Escape"||n.target.tagName==="BUTTON"&&["Space","Enter"].includes(n.code)&&!n.target.closest("[hidden]")||n.ctrlKey||n.metaKey||n.altKey)return;n.code!=="Tab"&&n.preventDefault(),n.repeat||He.key(n.code);return}ta.open||yn.open||Ko.open||Zo.open||n.repeat||n.ctrlKey||n.metaKey||n.altKey||(n.code.startsWith("Arrow")&&n.preventDefault(),Qi.add(n.code),n.code==="KeyE"&&!on.hidden&&on.click(),n.code==="KeyQ"&&!$e.hidden&&$e.click(),n.code==="KeyR"&&xt("#home").click(),n.code==="Space"&&(n.preventDefault(),zf()),n.code==="KeyC"&&Yo.click(),n.code==="KeyM"&&xt("#places").click())};onkeyup=n=>Qi.delete(n.code);onblur=xn;onresize=()=>{xn(),ul()};let er,nr,Oc,Bc;function T1(n){const[t,e]=Ri(n),i=t-parseFloat(Ns.style.left)-59,r=e-parseFloat(Ns.style.top)-59,s=Math.max(36,Math.hypot(i,r));Us=i/s,Is=-r/s,xt("i").style.transform="translate("+Us*34+"px,"+-Is*34+"px)"}const Br=xt("#move"),Ko=xt("#editor"),Ff=xt("input"),_s=xt("#tag"),Gt={name:"대구팬",kit:"home",pants:0,hat:0,scarf:0};try{const n=JSON.parse(localStorage.getItem("dgfc-player"));if(Number.isInteger(n==null?void 0:n.number)&&n.number>=1&&n.number<=99&&(Gt.number=n.number),n&&(Gt.souvenir=!!n.souvenir),n&&typeof n.name=="string"&&["home","plain","away"].includes(n.kit)){Gt.name=n.name.slice(0,12),Gt.kit=n.kit;for(let t of["pants","hat","scarf"])xt("#"+t).options[n[t]]&&(Gt[t]=Number(n[t]))}}catch{}const He=k_(xn,Of,Gt),ci=new ze(new hi(.585,.58),new fi({transparent:!0,depthWrite:!1}));ci.visible=!1;Ze.add(ci);function Of(n){var t;gn(["",19,9,-.4]),Ve=.04,Gt.number=n,$o(),we=new N_,xt("#world").classList.add("training"),(t=ci.material.map)==null||t.dispose(),ci.material.map=es(512,512,e=>{e.fillStyle="#072340",e.textAlign="center",e.font="900 106px sans-serif",e.fillText(Gt.name,256,107,490),e.font="900 390px sans-serif",e.fillText(String(n),256,454,475)}),ci.material.needsUpdate=!0,Je("등번호 "+n+" · 패스 버튼이나 E로 동료에게 공을 보내세요")}xt("#practice").onclick=()=>Of(Gt.number);function $o(){_s.textContent=xt("#nickname").textContent=Gt.name;try{localStorage.setItem("dgfc-player",JSON.stringify(Gt))}catch{}}$o();xt("#name").onclick=()=>{xn(),Ff.value=Gt.name,xt("#kit").value=Gt.kit;for(let n of["pants","hat","scarf"])xt("#"+n).selectedIndex=Gt[n];Ko.showModal()};xt("form").onsubmit=n=>{n.preventDefault();const t=Gt.kit!==xt("#kit").value;Gt.name=Ff.value.trim()||"대구팬",Gt.kit=xt("#kit").value;for(let e of["pants","hat","scarf"])Gt[e]=xt("#"+e).selectedIndex;$o(),Ko.close(),t&&(j&&!Ui(j.i,j.n,Gt.kit)||!j&&pt(Mt)<64&&pt(gt)<82)&&(gn(ar[0]),Je("유니폼을 변경해 입구로 돌아왔어요."))};xt("#cancel").onclick=()=>Ko.close();xt("#home").onclick=()=>{xn(),gn(ar[0])};Br.onpointerdown=n=>{er==null&&(er=n.pointerId,Br.setPointerCapture(er),Object.assign(Ns.style,{left:Ri(n)[0]-59+"px",top:Ri(n)[1]-59+"px",opacity:1}),xt("#hint").style.opacity=0)};Br.onpointermove=n=>{er===n.pointerId&&T1(n)};Br.onpointerup=Br.onpointercancel=Br.onlostpointercapture=n=>{er===n.pointerId&&(er=null,Ns.style.opacity=0,Us=Is=0,xt("i").style.transform="")};const kr=Bn.domElement;kr.onpointerdown=n=>{nr==null&&(nr=n.pointerId,kr.setPointerCapture(nr),[Oc,Bc]=Ri(n))};kr.onpointermove=n=>{n.pointerId===nr&&(ae-=(Ri(n)[0]-Oc)*.006,Ve=Ei.clamp(Ve-(Ri(n)[1]-Bc)*.004,-.85,.91),[Oc,Bc]=Ri(n))};kr.onpointerup=kr.onpointercancel=kr.onlostpointercapture=n=>{n.pointerId===nr&&(nr=null)};setTimeout(()=>xt("#hint").style.opacity=0,6500);const Zo=xt("#choose"),Jo=xt("#stand"),zr=xt("#block"),kc=xt("#level"),on=xt("#sit"),$e=xt("#exitSeat");let j=null,Iu;function Je(n){xt("#toast").textContent=n,xt("#toast").hidden=!1,clearTimeout(Iu),Iu=setTimeout(()=>xt("#toast").hidden=!0,2600)}function ai(n,t){return Ui(n,t,Gt.kit)?!0:(Je(Gt.kit==="away"?"원정 유니폼은 N5만 입장 가능해요. 꾸미기에서 상의를 바꿔 주세요.":"N5 원정석은 홈 유니폼 입장 제한 구역입니다. 꾸미기에서 상의를 바꿔 주세요."),!1)}function Bf(){const n=+Jo.value;zr.replaceChildren();for(let t=1;t<=Li[n];t++)zr.add(new Option(Hs[n]+t+" · "+Vo(n,t),t));n===1&&zr.add(new Option("E9·E10 · 코너 테이블석","table")),kc.options[1].disabled=n===3,n===3&&(kc.value="1")}Jo.onchange=Bf;function b1(n=1,t=5){xn(),yn.close(),Jo.value=n,Bf(),zr.value=t,Zo.showModal()}xt("#seats").onclick=()=>b1();xt("#back").onclick=()=>Zo.close();xt("#enter").onclick=()=>{const n=+Jo.value,t=+zr.value;if(Zo.close(),zr.value==="table"){ai(1,9)&&Qo();return}ai(n,t)&&Ss(n,t,kc.value==="1"?10:21)};function Ss(n,t,e){jo(),Se=Pi=Ni=0,xn(),j={i:n,n:t,row:e,u:rn(n,t),sat:!1},Ge=pn=ae=n*lt/2,Ve=-.17,Nn(0),xt("#hint").style.opacity=0,Je("좌우로 열 사이 이동 · 계단에서 위아래 이동"),Fn()}function Fo(n,t,e){return e>=13&&e<(n===1?20:21)&&On[n][3].some(i=>pt(i-t)<3.2)}function Qo(n=!1){jo(),n||(xn(),Ge=pn=ae=3*lt/4,Ve=-.14,Nn(0)),Se=Pi=Ni=0,j={i:1,n:9,table:!0,row:0,u:0,sat:!1},Fn()}function pl(){const{row:n,u:t,sat:e}=j,i=Math.max(0,Math.round(n)),r=pt(t)<1,s=r?null:Pc(i,t);[Mt,gt]=Wo(t,Cc(n)+(e?.13:0)),sn=Ut+_f(n);const o=s?(t<0?"E9":"E10")+" · "+s.size+"인 "+s.number+"번 테이블 · "+s.chair+"번":"E·N 테이블석 · 계단";xt("#where").textContent=o+" · "+(i+1)+"열",on.textContent=e?"일어서기":r?"옆 좌석으로":"앉기",$e.textContent="통로 나가기",on.hidden=$e.hidden=!1}function ml(n,t=!1){jo(),t||xn(),Se=Pi=Ni=0,j={i:0,n:5,board:n,row:0,u:2.25,sat:!1},t||(Ge=pn=ae=lt/4,Ve=-.15,Nn(0)),Fn()}function Oo(){return j.u<2.8}function Rr(){return j.table?3*lt/4:j.board?lt/4:j.i*lt/2}function Fn(){if(j.table)return pl();if(j.board){const d=Math.round(j.row);[Mt,gt]=Xo(j.board*j.u,1.24+.67*d-(j.sat?.04:.29)),sn=Ut+.43*(d+1),xt("#where").textContent="S·E 전광판 아래 · "+(d+1)+"열 "+(Oo()?"계단":Math.max(1,Math.floor((j.u-3)*2)+1)+"번"),on.textContent=j.sat?"일어서기":Oo()?"옆 좌석으로":"앉기",$e.textContent="통로 나가기",on.hidden=$e.hidden=!1;return}const{i:n,n:t,u:e,row:i,sat:r}=j,s=Math.round(i),o=n*lt/2,a=On[n][1]-21.5+vf(s)-(r?.04:.29);Mt=e*de(o)+a*re(o),gt=a*de(o)-e*re(o),sn=Gs(s);const c=j_(s),l=pt(e-rn(n,t))<1,u=sl(n,t,s)||s===12||Fo(n,e,s),h=l?Kr(n,e)?"계단":"계단 가장자리":u?"스탠딩":Math.max(1,Math.floor((e-K_(n,t)[0])*2)+1)+"번";xt("#where").textContent=(n===3&&pt(e)<oi?e<0?"T1":"T2":Hs[n]+t)+" "+Vo(n,t)+" · "+c+"층 "+(s+1-(c===2?13:0))+"열 "+h,on.textContent=r?"일어서기":l?"옆 좌석으로":u?"스탠딩 구역":"앉기",$e.textContent="통로 나가기",on.hidden=$e.hidden=!1}function Nu(n){const{i:t,u:e}=j;Se>0&&(Se=Math.max(0,Se+sn-Ut)),[Mt,gt]=al(t,e,n),j=null,sn=Ut}function A1(n,t,e,i){if(j.sat)return;const{i:r,n:s,row:o,u:a}=j,c=rn(r,s),l=e*(i?5.4:3.15)/Math.max(1,Math.hypot(n,t));if(j.table){if(pt(t)>pt(n)){if(pt(a)>.68)return;if(j.u=0,j.row=Math.min(Go.length-1,o-t*l*.78),j.row<-.75){[Mt,gt]=Wo(0),j=null,sn=Ut;return}}else{j.row=Math.max(0,Math.round(o));const u=xf(j.row);j.u=Ei.clamp(a+n*l,-u,u)}pl();return}if(j.board){if(pt(t)>pt(n)){if(!Oo())return;if(j.u=2.25,j.row=Math.min(5,o-t*l*1.25),j.row<0){[Mt,gt]=Xo(j.board*2.25),j=null,sn=Ut;return}}else j.u=Ei.clamp(a+n*j.board*l,2.25,5.75);Fn();return}if(pt(t)>pt(n)){const u=Kr(r,a),h=o-t*l*1.25;if(o<=11&&h>11&&Sf(r,a,Se,Gt.kit)){u&&(j.u=c),Nu(13.08);return}if(o>=13&&h<13&&Kr(r,a)){j.u=c,Nu(11.98);return}if(!u&&pt(a-c)<1){Je("계단 가운데로 이동하세요");return}u&&(j.u=c,j.row=Ei.clamp(h,o<12?0:13,o<12?11:29))}else{const u=Ei.clamp(a+n*l,-Ds[r]/2+.35,Ds[r]/2-.35),h=Xn(r,u);if(r===3&&o<5&&pt(u)<3.15)return;Ui(r,h,Gt.kit)&&!Fo(r,u,Math.round(o))&&(j.u=u,j.n=h)}Fn()}on.onclick=()=>{if(we){Se===0&&we.leg===-1&&(we.pass(performance.now()/1e3,Mt,gt),Ge=pn=we.direction);return}if(!j){U1();return}if(Se>0)return;if(j.table){j.row=Math.max(0,Math.round(j.row)),pt(j.u)<1?j.u=Pc(j.row,j.u<0?-1:1).center:(j.u=Pc(j.row,j.u).center,j.sat=!j.sat,Ge=pn=ae=Rr()),pl();return}if(j.board){Oo()?j.u=3.25:(j.u=Math.max(3.25,Math.floor(j.u*2)/2+.25),j.sat=!j.sat,Ge=pn=ae=lt/4),Fn();return}const{i:n,n:t,u:e,row:i}=j;if(pt(e-rn(n,t))<1){const r=rn(n,t);j.u=Fo(n,r+1.25,Math.round(i))?r-1.25:r+1.25,Fn();return}if(Math.round(i)===12||Fo(n,e,Math.round(i))){Je("관중석 통로입니다. 계단에서 다른 열로 이동하세요.");return}if(sl(n,t,Math.round(i))){Je("S3 1층은 서서 응원하는 구역입니다.");return}j.sat=!j.sat,j.u=Math.floor(e*2)/2+.25,Ge=pn=ae=n*lt/2,Ve=-.16,Fn()};let xs=!1,Se=0,Pi=0,Ni=0;const ta=xt("#shop"),wo=xt("#sprint"),kf=xt("#leap"),Bo=["홈 유니폼","응원 머플러","하늘색 캡","기념 축구공"];let Hr=[];try{Hr=JSON.parse(localStorage.getItem("dgfc-goods")||"[]").filter(n=>Bo.includes(n))}catch{}function w1(n,t){if(ta.close(),t[6])Nn(0),Ni=performance.now()+4200,Je(n+" · "+(n.includes("커피")?"마시는 중":"먹는 중"));else{const e=Bo.indexOf(n);Hr.includes(n)||Hr.push(n),e||(Gt.kit="home"),e===1&&(Gt.scarf=1),e===2&&(Gt.hat=1),e===3&&(Gt.souvenir=!Gt.souvenir);try{localStorage.setItem("dgfc-goods",JSON.stringify(Hr))}catch{}$o(),Je(n+(e===3?Gt.souvenir?" 꺼냈어요":" 보관했어요":" 착용했어요"))}}function R1(n){xn(),xt("#shopTitle").textContent=n[3];const t=xt("#shop section");t.replaceChildren();const e=n[6]?[n[6],...n[3]==="만복국수집"?["해물파전","보쌈"]:["시원한 음료"]]:Bo;for(const i of e){const r=document.createElement("button");r.textContent=i+" · "+(n[6]?"주문":Hr.includes(i)?i===Bo[3]&&Gt.souvenir?"보관":"사용":"구매"),r.onclick=()=>w1(i,n),t.append(r)}xt("#owned").textContent=n[6]?"시식할 메뉴를 골라 주세요.":"보유 굿즈　"+(Hr.join(" · ")||"없음"),ta.showModal()}xt("#dismiss").onclick=()=>ta.close();wo.onclick=()=>{xs=!xs,wo.setAttribute("aria-pressed",xs),wo.textContent=xs?"걷기로":"달리기"};function zf(){Se>0||j!=null&&j.sat||ue===2||(Pi=6.65)}kf.onclick=zf;function C1(){for(const n of[kf,wo,Yo,on,$e,xt("#home"),xt("#places"),xt("#name")]){const t=n.onclick;n.onpointerdown=e=>{e.button===0&&(e.preventDefault(),n.setPointerCapture(e.pointerId),t())},n.onclick=e=>{e.detail===0&&t()}}}function P1(n,t,e,i){if(!e1(n,t,e,i,Se,Gt.kit))return!1;const r=t.d<11.85,s=Xn(n.i,n.u),o=rn(n.i,s);return!r&&Se>0&&(Se+=Ut-Gs(11)),j={i:n.i,n:s,u:pt(n.u-o)<1?o:n.u,row:r?13:11,sat:!1},Fn(),!0}function Fu(n,t,e,i){if(j)return;const r=dn(Mt,gt),s=dn(n,t);if(!Hf(n,t,r)){if(r.corner){if(Io(Mt,gt)&&e-i>pt(e+i)&&n-t>111.36&&Ui(1,9,Gt.kit)){Qo(!0);return}const o=ll(Mt,gt);if(o&&e+i>pt(e-i)&&n+t>111.36&&Ui(0,5,Gt.kit)){ml(o,!0);return}const a=t1(n,t);if(a&&Uc(r,dn(...a),Gt.kit)){[Mt,gt]=a;return}}if(r.kind==="deck"&&P1(r,s,e,i))return;if(r.kind==="deck"&&(r.corner||pt(r.u)>On[r.i][2]-.3)&&s.kind==="blocked"){const o=((n-Mt)*Math.sign(Mt)-(t-gt)*Math.sign(gt))/2,a=Mt+o*Math.sign(Mt),c=gt-o*Math.sign(gt),l=dn(a,c);l.kind==="deck"&&Uc(r,l,Gt.kit)&&(Mt=a,gt=c)}(s.kind==="stairs"||s.kind==="deck")&&ai(s.i,s.n);return}s.kind==="stairs"&&r.kind!=="stairs"&&r.kind!=="deck"&&Je("검표 완료 · 계단을 올라가세요"),s.kind==="deck"&&r.kind!=="deck"&&Je(r.gate1?"왼쪽 본부동을 따라 W6 → W5 → W4 · T2":r.i===3?"왼쪽 W1 · 오른쪽 W2 → W3 · T1":"좌우로 이동 · 계단으로 진입 · 점프로 낮은 난간 넘기"),Mt=n,gt=t,sn=s.y}function Hf(n,t,e=dn(Mt,gt)){if(!Q_(n,t))return!1;const i=dn(n,t);return Uc(e,i,Gt.kit)?i.kind!=="outside"||!Lf.some(([r,s,o,a])=>pt(r-n)<o&&pt(s-t)<a):!1}function D1(){if(j.table){gn(["",...Wo(0),3*lt/4,Ut]);return}if(j.board){gn(["",...Xo(j.board*2.25),lt/4,Ut]);return}const{i:n,n:t}=j,[e,i]=al(n,rn(n,t),12.55);gn(["",e,i,n*lt/2,Ut])}function L1(){if(we){on.hidden=$e.hidden=!1,on.textContent=we.leg<0?"패스":"패스 중…",$e.textContent="훈련 종료";return}if(j)return;const n=dn(Mt,gt),t=n.kind==="shop"&&n.d>-.35;$e.hidden=!!n.corner&&!n.gate1||!t&&n.kind!=="deck",on.hidden=!Io(Mt,gt)&&!ll(Mt,gt)&&(!!n.corner||$e.hidden||n.kind==="deck"&&!Kr(n.i,n.u)),t?(on.textContent=n.shop[6]?"메뉴 주문":"굿즈 구매",$e.textContent="매장 나가기"):n.kind==="deck"&&(on.textContent=Io(Mt,gt)?"테이블석 입장":n.corner?"전광판 아래 입장":Hs[n.i]+n.n+" 입장",$e.textContent=n.gate1||n.i===3&&n.n>=4?"1번 출구 찾기":"출구 찾기")}function U1(){const n=dn(Mt,gt);if(n.kind==="shop"&&R1(n.shop),n.kind==="deck"&&ai(n.i,n.n)){const t=ll(Mt,gt);if(Io(Mt,gt)){Qo();return}if(t){ml(t);return}!n.corner&&Kr(n.i,n.u)?Ss(n.i,n.n,10):Je("가까운 구역 표지 아래 계단으로 이동하세요")}}$e.onclick=()=>{if(we){gn(ar[0]);return}if(j){D1();return}const n=dn(Mt,gt);if(n.kind==="deck"&&(n.gate1||n.i===3&&n.n>=4)){gn(["",...Mf(12.55),In.angle+lt,Ut]),Ve=-.21,Je("1번 게이트 · 계단을 내려가세요");return}const t=n.shop?n.shop[1]:On[n.i][3].filter(r=>n.i!==2||r===28==(n.n===5)).sort((r,s)=>pt(r-n.u)-pt(s-n.u))[0],[e,i]=al(n.i,t,n.shop?-3:12.55);gn(["",e,i,n.i*lt/2+lt,n.shop?0:Ut]),n.shop||(Ve=-.21,Je("앞으로 걸어 계단을 내려가세요"))};C1();gn(ar[0]);const ee=xt("#map").getContext("2d");function I1(){ee.clearRect(0,0,240,240),ee.save(),ee.translate(120,120),ee.fillStyle="#adc4d4",ee.beginPath(),ee.roundRect(-48,-62,96,124,15),ee.fill(),ee.fillStyle="#224859",ee.fillRect(-33,-47,66,94),ee.fillStyle="#499974",ee.fillRect(-26,-40,52,80),ee.fillRect(-40,-104,80,32),ee.strokeStyle="white",ee.strokeRect(-26,-40,52,80),ee.strokeRect(-26,0,52,40),ee.beginPath(),ee.arc(0,0,7,0,lt*2),ee.stroke(),ee.font="bold 19px system-ui",ee.textAlign="center",ee.fillStyle="white",ee.fillText("N",0,-79),ee.fillText("S",0,86),ee.fillText("E",77,6),ee.fillText("W",-77,6),ee.translate(Mt*.75,gt*.75),ee.rotate(ue===0?-Ge:-ae),ee.beginPath(),ee.moveTo(0,-16),ee.lineTo(10,10),ee.lineTo(0,6),ee.lineTo(-10,10),ee.closePath(),ee.lineWidth=4,ee.stroke(),ee.fillStyle="#00bbff",ee.fill(),ee.restore();let n=ue===2?"항공 시점":pt(Mt)<41&&pt(gt)<59?"그라운드":gt<-96?"보조구장":pt(Mt)<64&&pt(gt)<82&&pt(Mt)+pt(gt)<125?"입장 통로 · 가상 동선":gt>80?"남측 광장":gt<-80?"북측 광장":Mt>62?"동측 광장":"서측 광장";if(ue!==2&&!j){Mt>98?n="침산로 · 동측 인도":gt>111?n="고성로 · 남측 인도":Mt<-76?n="야구장 앞":gt<-90&&(n="유소년축구센터 앞");const t=dn(Mt,gt);if(t.gate1)n=t.corner?"← W6 · W5 · W4 · T2  |  1번 출구":t.d>1?"1번 계단 · 위에서 왼쪽으로":"1번 게이트 · 검표대";else if(Mt<-42&&gt<-60&&pt(Mt-gt-18)<10&&t.kind==="outside")n="W·N 모서리 · 구급차 대기 구역";else if(Mt<-42&&gt>60&&pt(Mt+gt-18)<8&&t.kind==="outside")n="남서 광장 · GATE 1";else if(t.corner&&Mt>0&&gt<0)n="E9 · E10 테이블석 ↔ N1";else if(t.corner&&Mt>0&&gt>0)n="S5 ↔ E1 · 전광판 아래 계단";else if(t.corner)n="모서리 연결 통로 · 가상";else if(t.kind==="deck"&&t.i===3&&pt(t.u)<20)n="W"+t.n+" · 본부동 앞 연결 통로";else if(t.kind==="deck")n=Hs[t.i]+t.n+" · 관중석 통로";else if(t.kind==="stairs"&&t.i===3)n="9번 계단 · ← W1  |  W2 · W3 · T1 →";else if(t.kind==="stairs")n=t.d>1?"관중석 계단":"검표대";else if(t.kind==="shop")n=t.shop[3];else if(Mt>63&&pt(gt)<5)n="동측 광장 · GATE 5";else for(const e of Ls){const[i,r,s,o]=e;i===t.i&&pt(r-t.u)<s/2&&t.d>-10&&(n=o+(ol(e)?" · 입구":" · 체험 휴업"))}}we&&(n=Gt.name+" · "+Gt.number+"번　|　삼각 패스 "+we.count+"회"),!j&&xt("#where").textContent!==n&&(xt("#where").textContent=n)}const N1=matchMedia("(prefers-reduced-motion: reduce)");let Ou=performance.now();function Gf(n){const t=Math.min(.08,(n-Ou)/1e3);Ou=n,s1(t);const e=dn(Mt,gt);xt("#practice").hidden=!Gt.number||!!we;const i=!we&&ue!==2&&(!!j||e.kind==="deck"||e.kind==="stairs"&&e.d>1),r=e.kind==="shop"&&e.shop[6]===null&&e.d>0,s=ue!==2&&!j&&r&&e.d>1&&!document.querySelector("dialog[open]")&&!Se,o=Math.hypot(Mt-he.x,gt-he.z),a=ue!==2&&!j&&!we&&e.kind==="outside"&&!Se&&!document.querySelector("dialog[open]");He.update(n,t,Mt,gt,i,s,a);const c=He.playing,l=He.talking,u=He.meal,h=He.busy||ue===2||j||we||document.querySelector("dialog[open]")?0:u.sway(n),d=(O,I)=>Number(Qi.has("Key"+O)||Qi.has("Arrow"+I)),p=No.value==="asdf",_=Us+d(p?"F":"D","Right")-d("A","Left"),x=Is+d(p?"D":"W","Up")-d("S","Down"),m=Math.hypot(_,x),f=xs||Qi.has("ShiftLeft")||Qi.has("ShiftRight"),g=t*(f?9.4:4.45)/Math.max(1,m);Pi-=t*16,Se=Math.max(0,Se+Pi*t),Se===0&&(Pi=0),ue===2&&m>.04&&gn(ar[0]);const y=Mt,v=gt,w=j,R=j==null?void 0:j.row;if($t.zoom!==1&&m>.04&&Nn(ue),we)Mt=Ei.clamp(Mt+(_*de(ae)-x*re(ae))*g,-33,33),gt=Ei.clamp(gt+(-_*re(ae)-x*de(ae))*g,-51,51);else if(j&&m>.04){const O=ae-Rr();A1(_*de(O)-x*re(O),x*de(O)+_*re(O),t,f)}else if(m>.04){const O=Math.ceil(g/.115)||1,I=ae+(e.kind==="outside"?.18*h:0),L=_*de(I)-x*re(I),G=-_*re(I)-x*de(I);for(let H=0;H<O;H++)Fu(Mt+L*g/O,gt,L,G),Fu(Mt,gt+G*g/O,L,G)}yi=0;const b=yi,C=j&&w===j&&j.row!==R?Rr()+(j.row>R?lt:0):q_(Mt-y,gt-v),M=C!==null;M?(Ni=0,pn=C,Uu+=t*(j?7:f?15:9)):j!=null&&j.sat?pn=Rr():ue===1&&(pn=ae),Ge=X_(Ge,pn,t),Or=we==null?void 0:we.sample(n/1e3,Mt,gt,Ge),ci.visible=!!we&&ue===0,ci.visible&&(ci.rotation.y=Ge,ci.position.set(Mt+.195*re(Ge),sn+Se+.975,gt+.195*de(Ge))),u.drinking&&Ki(he.x,he.z+3.35,0,0,0,0,!1,!1,u.sip(n)),!He.busy&&ue!==1&&Ki(Mt,gt,!M&&n<Ni?ae+2.55:Ge,Se>.02?.85:M?re(Uu):0,0,sn+Se,!1,!1,null,M?.112*h:0);const E=yi;for(let O=1;O<=23;O++){const I=n*34e-5+O*3.9,L=re(I),G=de(I)>0;l||He.meal.active||(O<=12?Ki(66+O%5*1.4,L*54,G?lt:0,re(I*17),O):O<20?Ki(L*48,88+O%3*2,G?-lt/2:lt/2,re(I*17),O):Ki(O%2?50.4:-50.4,O%2?L*42:(O===20?1:-1)*L*49,G?lt:0,re(I*17),O,Ut))}if(x1(n),c||S1(He.friends,n*.001),!c&&(ue===2||o<65)&&v1(He.meal,n),M1(n*.001,c==null?void 0:c.sample(n),Or),wf.visible=!c||c.shooting,qn.count=yi,qn.instanceMatrix.needsUpdate=!0,qn.instanceColor.needsUpdate=!0,He.busy)if($t.zoom!==1&&Nn(ue),c)if(c.phase==="intro"){const O=Math.min(1,Math.max(0,(n-c.introAt)/2e3)),I=O*O*(3-2*O),L=-2.96+I*3.36,G=2.22+.42*re(lt*I),H=36.16+1.8*I;$t.position.set(.16+G*re(L),.58+I*.86,H+G*de(L)),$t.lookAt(.16-.38*(1-I),1.09+.18*I,H)}else if(!c.shooting&&c.phase==="ready")$t.position.set(-5.1,1.5,41.15),$t.lookAt(-6,.79,38.5);else if(c.meeting){const O=c.shooting?38:51.55,I=c.shooting?1:-1,L=Math.min(1,(n-c.finished)/3200);$t.position.set(-.68,1.48,O+I*(3.6+3*(1-L))),$t.lookAt(-.68,.65,O)}else c.shooting?($t.position.set(0,2.6,34.6),$t.lookAt(0,1.02,43)):($t.position.set(0,2.62,57.55),$t.lookAt(0,1.15,49.55));else if(u.drinking)$t.position.set(he.x+1.28,1.6,he.z+1.66),$t.lookAt(he.x,1.21,he.z+3.27);else if(He.meal.active){const O=Math.min(1,Math.max(0,(n-He.meal.since)/640)),I=He.meal.phase==="ask"?(1-O)**2:0;$t.position.set(he.x,2.38+.3*I,he.z+3.57+I),$t.lookAt(he.x,.56,he.z)}else{const O=He.friends,I=O.phase==="cry";$t.position.set(O.x+(I?2.38:2.88),I?1.97:1.19,O.z+(I?.67:0)),$t.lookAt(O.x,.39,O.z)}else if(we){const O=Ve-(ue===0?.39:0),I=ue===0?3.85:0,L=ue===0?1.03:0;$t.position.set(Mt+I*de(O)*re(ae)+L*de(ae),Math.max(.45,1.58+Se-I*re(O)),gt+I*de(O)*de(ae)-L*re(ae)),$t.rotation.set(O,ae,0,"YXZ")}else if(ue===2){const O=$t.aspect<1?192:145;$t.position.set(re(ae)*O,180,de(ae)*O),$t.lookAt(0,0,0)}else{const O=dn(Mt,gt),I=!j&&O.kind==="stairs",L=O.gate1?In.angle:O.i*lt/2,G=Ei.clamp(Ve-(j?.46:.32)+(I&&O.d>0?.27*de(ae-L):0),-1.13,.15),H=sn+Se*.86+(j!=null&&j.sat?1.27:1.64);let Z=0;if(ue===0)for(let at=.2;at<=(j?3.41:4.61);at+=.2){const Pt=at*de(G),mt=Mt+re(ae)*Pt,Bt=gt+de(ae)*Pt,bt=H-at*re(G),W=dn(mt,Bt);if(W.i===3&&!W.gate1&&pt(W.u)<60&&pt(W.u+44)>3&&W.d<si+.16&&bt>Ut-.2)break;if(j){if(j.table&&bt>18.45||j.board&&((mt+Bt)/Math.SQRT2>cl+4.66||pt(mt-Bt+18)/Math.SQRT2<1.65)||bt<sn+Math.max(0,Pt*de(ae-Rr())*.64)+.68)break}else if(I||O.kind==="deck"){if(W.kind==="stairs"&&W.y+.55>bt)break;if(W.kind==="blocked"&&W.d<11.8&&W.d>0){if(W.i===3&&!W.gate1){if(bt>=9.65||W.d<1)break}else if(W.d<1||bt<Ut+1.7+(11.8-W.d)*.63)break}if(W.kind==="stairs"&&bt>Ut+3.2&&W.d>5||W.d>13&&bt<Ut+.5)break}else if(!Hf(mt,Bt,O)||W.y+.45>bt||O.kind==="shop"&&bt>3.8)break;Z=at}wr=Math.min(Z,wr+t*7);const et=wr*de(G);if(ue===0&&wr<1.15)for(let at=b;at<E;at++)qn.setMatrixAt(at,new Ee().makeScale(0,0,0));$t.position.set(Mt+re(ae)*et,H-wr*re(G),gt+de(ae)*et),$t.rotation.set(ue===1?Ve+(I?.32*de(ae-L):0):G,ae,0,"YXZ")}h&&!N1.matches&&($t.rotateZ(.022*h),$t.rotateX(.008*h)),$t.updateMatrixWorld();const P=Mt>=63&&Mt<84&&pt(gt+10.5)<7;He.project($t,!c&&ue!==2&&!j&&(r||P||l),!c&&ue!==2&&!j&&!u.drinking&&o<12&&gt>=81);const N=new z(Mt,sn+Se+(j!=null&&j.sat?2.08:2.38),gt).project($t);_s.hidden=ue!==0||N.z>1||N.z<0||Math.hypot($t.position.x-Mt,$t.position.z-gt)<1.5,_s.hidden||(_s.style.left=(N.x+1)*50+"%",_s.style.top=(1-N.y)*50+"%");for(const[O,I,L,G]of Fr){const H=$t.position.x-O.position.x,Z=$t.position.z-O.position.z;O.visible=ue!==2&&H*I+Z*L>0&&H*H+Z*Z<G*G}const X=ue===2||j||pt(Mt)<63&&pt(gt)<81;for(const{inst:O,far:I,center:L}of yf)O.visible=$t.position.distanceToSquared(L)<1764,I&&(I.visible=!!X&&!O.visible);Pf.count=j!=null&&j.table&&ue===0&&de(ae-Rr())>.1?Nc[Math.max(0,Math.round(j.row))]:Nc.at(-1),I1(),L1(),Bn.render(Ze,$t),requestAnimationFrame(Gf)}requestAnimationFrame(Gf);function F1(n,t){for(let e=0;e<2;e++){const i=5.7+e*6;for(let r=-n;r<n;r+=12)F(r+6,i,t,12,1.35,1,16777215,0,Tf);F(0,i+.76,t,n*2,.16,1.1,Nt);for(let r=0;r<3;r++)F(0,i+.95+r*.27,t,n*2,.055,.07,Xt);for(let r=-n;r<n;r+=2)F(r,i+1.15,t,.07,1,.07,Xt)}for(let e=-n;e<n;e+=12){for(let i of[-1,1])Ii(e+5+i*4,5.1,e+5-i*3,20,t+.94+i*.42,.79,15001060);F(e,12.5,t-2,.55,15,.55,Xt);for(let i=0;i<4;i++)Ii(e+i*3,18.2,e+i*3+1.5,19.9,t,.15,Nt)}F(0,21,t+1,n*2,3,1,Xt);for(let e=-n;e<n;e+=.48)F(e,21,t+1.53,.09,3,.15,7637143)}
