(()=>{var Qf=0,ru=1,tp=2;var _d=1,ep=2,fn=3,Hn=0,He=1,se=2,Yi=0,Ws=1,At=2,au=3,ou=4,ip=5,hs=100,np=101,sp=102,rp=103,ap=104,op=200,lp=201,cp=202,hp=203,$l=204,jl=205,up=206,dp=207,fp=208,pp=209,mp=210,Ap=211,gp=212,vp=213,xp=214,Jl=0,Zl=1,Kl=2,js=3,Ql=4,tc=5,ec=6,ic=7,bd=0,yp=1,_p=2,Fn=0,gh=1,vh=2,xh=3,Wr=4,bp=5,yh=6,_h=7;var Md=300,Js=301,Zs=302,nc=303,sc=304,wo=306,Nr=1e3,ds=1001,rc=1002,Oi=1003,Mp=1004;var aa=1005;var qi=1006,pl=1007;var fs=1008;var xn=1009,Ed=1010,wd=1011,Ur=1012,bh=1013,ps=1014,An=1015,zi=1016,Mh=1017,Eh=1018,Ks=1020,Sd=35902,Td=1021,Rd=1022,Ui=1023,Cd=1024,Pd=1025,Xs=1026,Qs=1027,Id=1028,wh=1029,Dd=1030,Sh=1031;var Th=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,Ac=37811,gc=37812,vc=37813,xc=37814,yc=37815,_c=37816,bc=37817,Mc=37818,Ec=37819,wc=37820,Sc=37821,qa=36492,Tc=36494,Rc=36495,Ld=36283,Cc=36284,Pc=36285,Ic=36286;var Ya=2300,Dc=2301,ml=2302,lu=2400,cu=2401,hu=2402;var Ep=3200,wp=3201;var Sp=0,Tp=1,On="",oi="srgb",rr="srgb-linear",So="linear",me="srgb";var Es=7680;var uu=519,Rp=512,Cp=513,Pp=514,Nd=515,Ip=516,Dp=517,Lp=518,Np=519,Lc=35044;var du="300 es",gn=2e3,$a=2001,zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,qs=Math.PI/180,Or=180/Math.PI;function $i(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function Rh(n,t){return(n%t+t)%t}function Up(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Op(n,t,e){return n!==t?(e-n)/(t-n):0}function Pr(n,t,e){return(1-e)*n+e*t}function Fp(n,t,e,i){return Pr(n,t,1-Math.exp(-e*i))}function Bp(n,t=1){return t-Math.abs(Rh(n,t*2)-t)}function Hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function zp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function kp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gp(n,t){return n+Math.random()*(t-n)}function Vp(n){return n*(.5-Math.random())}function Wp(n){n!==void 0&&(fu=n);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xp(n){return n*qs}function qp(n){return n*Or}function Yp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var gi={DEG2RAD:qs,RAD2DEG:Or,generateUUID:$i,clamp:Be,euclideanModulo:Rh,mapLinear:Up,inverseLerp:Op,lerp:Pr,damp:Fp,pingpong:Bp,smoothstep:Hp,smootherstep:zp,randInt:kp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Wp,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:$p,floorPowerOfTwo:jp,setQuaternionFromProperEuler:Jp,normalize:ge,denormalize:Ni},Z=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],_=s[4],A=s[7],w=s[2],S=s[5],E=s[8];return r[0]=a*x+o*M+l*w,r[3]=a*m+o*_+l*S,r[6]=a*p+o*A+l*E,r[1]=c*x+h*M+u*w,r[4]=c*m+h*_+u*S,r[7]=c*p+h*A+u*E,r[2]=d*x+f*M+g*w,r[5]=d*m+f*_+g*S,r[8]=d*p+f*A+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Zt;function Ud(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){let n=ja("canvas");return n.style.display="block",n}var pu={};function Rr(n){n in pu||(pu[n]=!0,console.warn(n))}function Kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Qp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?So:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],gu=[.3127,.329],vu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[rr]:{primaries:mu,whitePoint:gu,transfer:So,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:mu,whitePoint:gu,transfer:me,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});var ws,Nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ws===void 0&&(ws=ja("canvas")),ws.width=t.width,ws.height=t.height;let i=ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vn(e[i]/255)*255):e[i]=vn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,mi=class n extends zn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ds,s=ds,r=qi,a=fs,o=Ui,l=xn,c=n.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=$i(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Md;mi.DEFAULT_ANISOTROPY=1;var be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,A=(f+1)/2,w=(p+1)/2,S=(h+d)/4,E=(u+x)/4,b=(g+m)/4;return _>A&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=E/i):A>w?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=S/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends zn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new mi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Za=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let w=Math.sqrt(_),S=Math.atan2(w,p*M);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w}let A=o*M;if(l=l*m+d*A,c=c*m+f*A,h=h*m+g*A,u=u*m+x*A,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new P,yu=new kn,bi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),la.subVectors(this.max,yr),Ss.subVectors(t.a,yr),Ts.subVectors(t.b,yr),Rs.subVectors(t.c,yr),Pn.subVectors(Ts,Ss),In.subVectors(Rs,Ts),ns.subVectors(Ss,Rs);let e=[0,-Pn.z,Pn.y,0,-In.z,In.y,0,-ns.z,ns.y,Pn.z,0,-Pn.x,In.z,0,-In.x,ns.z,0,-ns.x,-Pn.y,Pn.x,0,-In.y,In.x,0,-ns.y,ns.x,0];return!xl(e,Ss,Ts,Rs,la)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,Ss,Ts,Rs,la))?!1:(ca.crossVectors(Pn,In),e=[ca.x,ca.y,ca.z],xl(e,Ss,Ts,Rs,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ln=[new P,new P,new P,new P,new P,new P,new P,new P],Ii=new P,oa=new bi,Ss=new P,Ts=new P,Rs=new P,Pn=new P,In=new P,ns=new P,yr=new P,la=new P,ca=new P,ss=new P;function xl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nm=new bi,_r=new P,yl=new P,Fi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):nm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(yl)),this.expandByPoint(_r.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},cn=new P,_l=new P,ha=new P,Dn=new P,bl=new P,ua=new P,Ml=new P,tr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_l.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=Dn.dot(this.direction),l=-Dn.dot(ha),c=Dn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_l).addScaledVector(ha,d),f}intersectSphere(t,e){cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),s=cn.dot(cn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,s,r){bl.subVectors(e,t),ua.subVectors(i,t),Ml.crossVectors(bl,ua);let a=this.direction.dot(Ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Dn.subVectors(this.origin,t);let l=o*this.direction.dot(ua.crossVectors(Dn,ua));if(l<0)return null;let c=o*this.direction.dot(bl.cross(Dn));if(c<0||l+c>a)return null;let h=-o*Dn.dot(Ml);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,i){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ln.crossVectors(i,fi),Ln.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ln.crossVectors(i,fi)),Ln.normalize(),da.crossVectors(fi,Ln),s[0]=Ln.x,s[4]=da.x,s[8]=fi.x,s[1]=Ln.y,s[5]=da.y,s[9]=fi.y,s[2]=Ln.z,s[6]=da.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],_=i[7],A=i[11],w=i[15],S=s[0],E=s[4],b=s[8],v=s[12],y=s[1],T=s[5],N=s[9],D=s[13],U=s[2],O=s[6],F=s[10],X=s[14],k=s[3],j=s[7],nt=s[11],pt=s[15];return r[0]=a*S+o*y+l*U+c*k,r[4]=a*E+o*T+l*O+c*j,r[8]=a*b+o*N+l*F+c*nt,r[12]=a*v+o*D+l*X+c*pt,r[1]=h*S+u*y+d*U+f*k,r[5]=h*E+u*T+d*O+f*j,r[9]=h*b+u*N+d*F+f*nt,r[13]=h*v+u*D+d*X+f*pt,r[2]=g*S+x*y+m*U+p*k,r[6]=g*E+x*T+m*O+p*j,r[10]=g*b+x*N+m*F+p*nt,r[14]=g*v+x*D+m*X+p*pt,r[3]=M*S+_*y+A*U+w*k,r[7]=M*E+_*T+A*O+w*j,r[11]=M*b+_*N+A*F+w*nt,r[15]=M*v+_*D+A*X+w*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,A=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,w=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,S=e*M+i*_+s*A+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=M*E,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*E,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*E,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*E,t[4]=_*E,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*E,t[8]=A*E,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*E,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*E,t[12]=w*E,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*E,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,M=l*c,_=l*h,A=l*u,w=i.x,S=i.y,E=i.z;return s[0]=(1-(x+p))*w,s[1]=(f+A)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(f-A)*S,s[5]=(1-(d+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+_)*E,s[9]=(m-M)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),o=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);let c=1/r,h=1/a,u=1/o;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=gn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===gn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===$a)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===gn)g=(a+r)*u,x=-2*u;else if(o===$a)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new P,Di=new ae,sm=new P(0,0,0),rm=new P(1,1,1),Ln=new P,da=new P,fi=new P,_u=new ae,bu=new kn,yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,Mu=new P,Ps=new kn,hn=new ae,fa=new P,br=new P,om=new P,lm=new kn,Eu=new P(1,0,0),wu=new P(0,1,0),Su=new P(0,0,1),Tu={type:"added"},cm={type:"removed"},Is={type:"childadded",child:null},El={type:"childremoved",child:null},li=class n extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new yn,i=new kn,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(br,fa,this.up):hn.lookAt(fa,br,this.up),this.quaternion.setFromRotationMatrix(hn),s&&(hn.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(hn),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};li.DEFAULT_UP=new P(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new P,un=new P,wl=new P,dn=new P,Ds=new P,Ls=new P,Ru=new P,Sl=new P,Tl=new P,Rl=new P,Cl=new be,Pl=new be,Il=new be,mn=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),un.subVectors(i,e),wl.subVectors(t,e);let a=Li.dot(Li),o=Li.dot(un),l=Li.dot(wl),c=un.dot(un),h=un.dot(wl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,i),Il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),un.subVectors(t,e),Li.cross(un).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Li.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,i),Ls.subVectors(r,i),Sl.subVectors(t,i);let l=Ds.dot(Sl),c=Ls.dot(Sl);if(l<=0&&c<=0)return e.copy(i);Tl.subVectors(t,s);let h=Ds.dot(Tl),u=Ls.dot(Tl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ds,a);Rl.subVectors(t,r);let f=Ds.dot(Rl),g=Ls.dot(Rl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ls,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ru.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ru,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Ds,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Dl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Rh(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Dl(a,r,t+1/3),this.g=Dl(a,r,t),this.b=Dl(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return ne.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Be(Ye.r*255,0,255))*65536+Math.round(Be(Ye.g*255,0,255))*256+Math.round(Be(Ye.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=oi){ne.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(pa);let i=Pr(Nn.h,pa.h,e),s=Pr(Nn.s,pa.s,e),r=Pr(Nn.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new ct;ct.NAMES=Od;var hm=0,_n=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=$i(),this.name="",this.blending=Ws,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=jl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends _n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new P,ma=new Z,zt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}};var Ka=class extends zt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qa=class extends zt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var vt=class extends zt{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=0,_i=new ae,Ll=new li,Ns=new P,pi=new bi,Mr=new bi,Fe=new P,Mt=class n extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Qa:Ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(pi.min,Mr.min),pi.expandByPoint(Fe),Fe.addVectors(pi.max,Mr.max),pi.expandByPoint(Fe)):(pi.expandByPoint(Mr.min),pi.expandByPoint(Mr.max))}pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),Fe.add(Ns)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let b=0;b<i.count;b++)o[b]=new P,l[b]=new P;let c=new P,h=new P,u=new P,d=new Z,f=new Z,g=new Z,x=new P,m=new P;function p(b,v,y){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),o[b].add(x),o[v].add(x),o[y].add(x),l[b].add(m),l[v].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let b=0,v=M.length;b<v;++b){let y=M[b],T=y.start,N=y.count;for(let D=T,U=T+N;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new P,A=new P,w=new P,S=new P;function E(b){w.fromBufferAttribute(s,b),S.copy(w);let v=o[b];_.copy(v),_.sub(w.multiplyScalar(w.dot(v))).normalize(),A.crossVectors(S,v);let T=A.dot(l[b])<0?-1:1;a.setXYZW(b,_.x,_.y,_.z,T)}for(let b=0,v=M.length;b<v;++b){let y=M[b],T=y.start,N=y.count;for(let D=T,U=T+N;D<U;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new ae,rs=new tr,Aa=new Fi,Pu=new P,ga=new P,va=new P,xa=new P,Nl=new P,ya=new P,Iu=new P,_a=new P,ft=class extends li{constructor(t=new Mt,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nl.fromBufferAttribute(u,t),a?ya.addScaledVector(Nl,h):ya.addScaledVector(Nl.sub(e),h))}e.add(ya)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Aa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Aa,Pu)===null||rs.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let A=M,w=_;A<w;A+=3){let S=o.getX(A),E=o.getX(A+1),b=o.getX(A+2);s=ba(this,p,t,i,c,h,u,S,E,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),_=o.getX(m+1),A=o.getX(m+2);s=ba(this,a,t,i,c,h,u,M,_,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=M,w=_;A<w;A+=3){let S=A,E=A+1,b=A+2;s=ba(this,p,t,i,c,h,u,S,E,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,A=m+2;s=ba(this,a,t,i,c,h,u,M,_,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dm(n,t,e,i,s,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;_a.copy(o),_a.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:n}}function ba(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ga),n.getVertexPosition(l,va),n.getVertexPosition(c,xa);let h=dm(n,t,e,i,ga,va,xa,Iu);if(h){let u=new P;mn.getBarycoord(Iu,ga,va,xa,u),s&&(h.uv=mn.getInterpolatedAttribute(s,o,l,c,u,new Z)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,l,c,u,new Z)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};mn.getNormal(ga,va,xa,d.normal),h.face=d,h.barycoord=u}return h}var ke=class n extends Mt{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(x,m,p,M,_,A,w,S,E,b,v){let y=A/E,T=w/b,N=A/2,D=w/2,U=S/2,O=E+1,F=b+1,X=0,k=0,j=new P;for(let nt=0;nt<F;nt++){let pt=nt*T-D;for(let $t=0;$t<O;$t++){let de=$t*y-N;j[x]=de*M,j[m]=pt*_,j[p]=U,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push($t/E),u.push(1-nt/b),X+=1}}for(let nt=0;nt<b;nt++)for(let pt=0;pt<E;pt++){let $t=d+pt+O*nt,de=d+pt+O*(nt+1),J=d+(pt+1)+O*(nt+1),rt=d+(pt+1)+O*nt;l.push($t,de,rt),l.push(de,J,rt),k+=6}o.addGroup(f,k,v),f+=k,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=er(n[e]);for(let s in i)t[s]=i[s]}return t}function fm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var ki={clone:er,merge:Ze},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends _n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},to=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new P,Du=new Z,Lu=new Z,Ke=class extends to{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Lu),e.subVectors(Lu,Du)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Os=1,Fc=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Us,Os,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Us,Os,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Us,Os,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Us,Os,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Us,Os,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Us,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},eo=class extends mi{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bc=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new eo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:Yi});r.uniforms.tEquirect.value=e;let a=new ft(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=qi),new Fc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ul=new P,Am=new P,gm=new Zt,pn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ul.subVectors(i,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Fi,Ma=new P,io=class{constructor(t=new pn,e=new pn,i=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],_=s[14],A=s[15];if(i[0].setComponents(l-r,d-c,m-f,A-p).normalize(),i[1].setComponents(l+r,d+c,m+f,A+p).normalize(),i[2].setComponents(l+a,d+h,m+g,A+M).normalize(),i[3].setComponents(l-a,d-h,m-g,A-M).normalize(),i[4].setComponents(l-o,d-u,m-x,A-_).normalize(),e===gn)i[5].setComponents(l+o,d+u,m+x,A+_).normalize();else if(e===$a)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vm(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ji=class n extends Mt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let _=0;_<c;_++){let A=_*u-r;g.push(A,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let _=M+c*p,A=M+c*(p+1),w=M+1+c*(p+1),S=M+1+c*p;f.push(_,A,S),f.push(A,w,S)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eA=`#ifdef USE_ENVMAP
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
#endif`,iA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aA=`#ifdef USE_GRADIENTMAP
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
}`,oA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hA=`uniform bool receiveShadow;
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
#endif`,uA=`#ifdef USE_ENVMAP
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
#endif`,dA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AA=`PhysicalMaterial material;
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
#endif`,gA=`struct PhysicalMaterial {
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
}`,vA=`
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
#endif`,xA=`#if defined( RE_IndirectDiffuse )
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
#endif`,yA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_A=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EA=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RA=`#if defined( USE_POINTS_UV )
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
#endif`,CA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,DA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NA=`#ifdef USE_MORPHTARGETS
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
#endif`,UA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kA=`#ifdef USE_NORMALMAP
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
#endif`,GA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$A=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,S0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,G0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:xm,alphahash_pars_fragment:ym,alphamap_fragment:_m,alphamap_pars_fragment:bm,alphatest_fragment:Mm,alphatest_pars_fragment:Em,aomap_fragment:wm,aomap_pars_fragment:Sm,batching_pars_vertex:Tm,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Im,iridescence_fragment:Dm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Fm,color_fragment:Bm,color_pars_fragment:Hm,color_pars_vertex:zm,color_vertex:km,common:Gm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:$m,colorspace_fragment:jm,colorspace_pars_fragment:Jm,envmap_fragment:Zm,envmap_common_pars_fragment:Km,envmap_pars_fragment:Qm,envmap_pars_vertex:tA,envmap_physical_pars_fragment:uA,envmap_vertex:eA,fog_vertex:iA,fog_pars_vertex:nA,fog_fragment:sA,fog_pars_fragment:rA,gradientmap_pars_fragment:aA,lightmap_pars_fragment:oA,lights_lambert_fragment:lA,lights_lambert_pars_fragment:cA,lights_pars_begin:hA,lights_toon_fragment:dA,lights_toon_pars_fragment:fA,lights_phong_fragment:pA,lights_phong_pars_fragment:mA,lights_physical_fragment:AA,lights_physical_pars_fragment:gA,lights_fragment_begin:vA,lights_fragment_maps:xA,lights_fragment_end:yA,logdepthbuf_fragment:_A,logdepthbuf_pars_fragment:bA,logdepthbuf_pars_vertex:MA,logdepthbuf_vertex:EA,map_fragment:wA,map_pars_fragment:SA,map_particle_fragment:TA,map_particle_pars_fragment:RA,metalnessmap_fragment:CA,metalnessmap_pars_fragment:PA,morphinstance_vertex:IA,morphcolor_vertex:DA,morphnormal_vertex:LA,morphtarget_pars_vertex:NA,morphtarget_vertex:UA,normal_fragment_begin:OA,normal_fragment_maps:FA,normal_pars_fragment:BA,normal_pars_vertex:HA,normal_vertex:zA,normalmap_pars_fragment:kA,clearcoat_normal_fragment_begin:GA,clearcoat_normal_fragment_maps:VA,clearcoat_pars_fragment:WA,iridescence_pars_fragment:XA,opaque_fragment:qA,packing:YA,premultiplied_alpha_fragment:$A,project_vertex:jA,dithering_fragment:JA,dithering_pars_fragment:ZA,roughnessmap_fragment:KA,roughnessmap_pars_fragment:QA,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:i0,shadowmask_pars_fragment:n0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:A0,worldpos_vertex:g0,background_vert:v0,background_frag:x0,backgroundCube_vert:y0,backgroundCube_frag:_0,cube_vert:b0,cube_frag:M0,depth_vert:E0,depth_frag:w0,distanceRGBA_vert:S0,distanceRGBA_frag:T0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:D0,meshbasic_frag:L0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:O0,meshmatcap_frag:F0,meshnormal_vert:B0,meshnormal_frag:H0,meshphong_vert:z0,meshphong_frag:k0,meshphysical_vert:G0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:$0,shadow_frag:j0,sprite_vert:J0,sprite_frag:Z0},ut={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Qe={basic:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ct(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ze([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ze([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new ct(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ze([ut.points,ut.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ze([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ze([ut.common,ut.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ze([ut.sprite,ut.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ze([ut.common,ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ze([ut.lights,ut.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Qe.physical={uniforms:Ze([Qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ea={r:0,b:0,g:0},os=new yn,K0=new ae;function Q0(n,t,e,i,s,r,a){let o=new ct(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,A=g(M);A===null?p(o,l):A&&A.isColor&&(p(A,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===wo)?(h===void 0&&(h=new ft(new ke(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:er(Qe.backgroundCube.uniforms),vertexShader:Qe.backgroundCube.vertexShader,fragmentShader:Qe.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),os.copy(_.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(os)),h.material.toneMapped=ne.getTransfer(A.colorSpace)!==me,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ft(new ji(2,2),new Bt({name:"BackgroundMaterial",uniforms:er(Qe.background.uniforms),vertexShader:Qe.background.vertexShader,fragmentShader:Qe.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(A.colorSpace)!==me,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Ea,Fd(n)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:m}}function tg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,T,N,D,U){let O=!1,F=u(D,N,T);r!==F&&(r=F,c(r.object)),O=f(y,D,N,U),O&&g(y,D,N,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,A(y,T,N,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,T,N){let D=N.wireframe===!0,U=i[y.id];U===void 0&&(U={},i[y.id]=U);let O=U[T.id];O===void 0&&(O={},U[T.id]=O);let F=O[D];return F===void 0&&(F=d(l()),O[D]=F),F}function d(y){let T=[],N=[],D=[];for(let U=0;U<e;U++)T[U]=0,N[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:D,object:y,attributes:{},index:null}}function f(y,T,N,D){let U=r.attributes,O=T.attributes,F=0,X=N.getAttributes();for(let k in X)if(X[k].location>=0){let nt=U[k],pt=O[k];if(pt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),nt===void 0||nt.attribute!==pt||pt&&nt.data!==pt.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function g(y,T,N,D){let U={},O=T.attributes,F=0,X=N.getAttributes();for(let k in X)if(X[k].location>=0){let nt=O[k];nt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));let pt={};pt.attribute=nt,nt&&nt.data&&(pt.data=nt.data),U[k]=pt,F++}r.attributes=U,r.attributesNum=F,r.index=D}function x(){let y=r.newAttributes;for(let T=0,N=y.length;T<N;T++)y[T]=0}function m(y){p(y,0)}function p(y,T){let N=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;N[y]=1,D[y]===0&&(n.enableVertexAttribArray(y),D[y]=1),U[y]!==T&&(n.vertexAttribDivisor(y,T),U[y]=T)}function M(){let y=r.newAttributes,T=r.enabledAttributes;for(let N=0,D=T.length;N<D;N++)T[N]!==y[N]&&(n.disableVertexAttribArray(N),T[N]=0)}function _(y,T,N,D,U,O,F){F===!0?n.vertexAttribIPointer(y,T,N,U,O):n.vertexAttribPointer(y,T,N,D,U,O)}function A(y,T,N,D){x();let U=D.attributes,O=N.getAttributes(),F=T.defaultAttributeValues;for(let X in O){let k=O[X];if(k.location>=0){let j=U[X];if(j===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let nt=j.normalized,pt=j.itemSize,$t=t.get(j);if($t===void 0)continue;let de=$t.buffer,J=$t.type,rt=$t.bytesPerElement,It=J===n.INT||J===n.UNSIGNED_INT||j.gpuType===bh;if(j.isInterleavedBufferAttribute){let ht=j.data,Ht=ht.stride,qt=j.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<k.locationSize;Vt++)p(k.location+Vt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<k.locationSize;Vt++)m(k.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Vt=0;Vt<k.locationSize;Vt++)_(k.location+Vt,pt/k.locationSize,J,nt,Ht*rt,(qt+pt/k.locationSize*Vt)*rt,It)}else{if(j.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht,j.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ht=0;ht<k.locationSize;ht++)_(k.location+ht,pt/k.locationSize,J,nt,pt*rt,pt/k.locationSize*ht*rt,It)}}else if(F!==void 0){let nt=F[X];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(k.location,nt);break;case 3:n.vertexAttrib3fv(k.location,nt);break;case 4:n.vertexAttrib4fv(k.location,nt);break;default:n.vertexAttrib1fv(k.location,nt)}}}}M()}function w(){b();for(let y in i){let T=i[y];for(let N in T){let D=T[N];for(let U in D)h(D[U].object),delete D[U];delete T[N]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;let T=i[y.id];for(let N in T){let D=T[N];for(let U in D)h(D[U].object),delete D[U];delete T[N]}delete i[y.id]}function E(y){for(let T in i){let N=i[T];if(N[y.id]===void 0)continue;let D=N[y.id];for(let U in D)h(D[U].object),delete D[U];delete N[y.id]}}function b(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function eg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ig(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Ui&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let b=E===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==xn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==An&&!b)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:A,vertexTextures:w,maxSamples:S}}function ng(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,_=M*4,A=p.clippingState||null;l.value=A,A=h(g,d,_,f);for(let w=0;w!==_;++w)A[w]=e[w];p.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,A=f;_!==x;++_,A+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function sg(n){let t=new WeakMap;function e(a,o){return o===nc?a.mapping=Js:o===sc&&(a.mapping=Zs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nc||o===sc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Br=class extends to{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,Nu=[.125,.215,.35,.446,.526,.582],us=20,Ol=new Br,Uu=new ct,Fl=null,Bl=0,Hl=0,zl=!1,cs=(1+Math.sqrt(5))/2,Fs=1/cs,Ou=[new P(-cs,Fs,0),new P(cs,Fs,0),new P(-Fs,0,cs),new P(Fs,0,cs),new P(0,cs,-Fs),new P(0,cs,Fs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],no=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,Bl,Hl),this._renderer.xr.enabled=zl,t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:zi,format:Ui,colorSpace:rr,depthBuffer:!1},s=Fu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=ag(r,t,e)}return s}_compileMaterial(t){let e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Ol)}_sceneToCubeUV(t,e,i,s){let o=new Ke(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Uu),h.toneMapping=Fn,h.autoClear=!1;let f=new xe({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new ft(new ke,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Uu),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;wa(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;wa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ol)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ou[(s-r-1)%Ou.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],M=0;for(let E=0;E<us;++E){let b=E/x,v=Math.exp(-b*b/2);p.push(v),E===0?M+=v:E<m&&(M+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let A=this._sizeLods[s],w=3*A*(s>_-Gs?s-_+Gs:0),S=4*(this._cubeSize-A);wa(e,w,S,3*A,2*A),l.setRenderTarget(e),l.render(u,Ol)}};function rg(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+Nu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Gs?l=Nu[a-n+Gs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),_=new Float32Array(m*g*f),A=new Float32Array(p*g*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,b=S>2?0:-1,v=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];M.set(v,x*g*S),_.set(d,m*g*S);let y=[S,S,S,S,S,S];A.set(y,p*g*S)}let w=new Mt;w.setAttribute("position",new zt(M,x)),w.setAttribute("uv",new zt(_,m)),w.setAttribute("faceIndex",new zt(A,p)),t.push(w),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fu(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ag(n,t,e){let i=new Float32Array(us),s=new P(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Bu(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Hu(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function og(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===nc||l===sc,h=l===Js||l===Zs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new no(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new no(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function lg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cg(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let _=0,A=M.length;_<A;_+=3){let w=M[_+0],S=M[_+1],E=M[_+2];d.push(w,S,S,E,E,w)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,A=M.length/3-1;_<A;_+=3){let w=_+0,S=_+1,E=_+2;d.push(w,S,S,E,E,w)}}else return;let m=new(Ud(d)?Qa:Ka)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function hg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dg(n,t,e){let i=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let v=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let A=o.attributes.position.count*_,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let S=new Float32Array(A*w*4*u),E=new Za(S,A,w,u);E.type=An,E.needsUpdate=!0;let b=_*4;for(let y=0;y<u;y++){let T=m[y],N=p[y],D=M[y],U=A*w*4*y;for(let O=0;O<T.count;O++){let F=O*b;f===!0&&(s.fromBufferAttribute(T,O),S[U+F+0]=s.x,S[U+F+1]=s.y,S[U+F+2]=s.z,S[U+F+3]=0),g===!0&&(s.fromBufferAttribute(N,O),S[U+F+4]=s.x,S[U+F+5]=s.y,S[U+F+6]=s.z,S[U+F+7]=0),x===!0&&(s.fromBufferAttribute(D,O),S[U+F+8]=s.x,S[U+F+9]=s.y,S[U+F+10]=s.z,S[U+F+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Z(A,w)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var so=class extends mi{constructor(t,e,i,s,r,a,o,l,c,h=Xs){if(h!==Xs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xs&&(i=ps),i===void 0&&h===Qs&&(i=Ks),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Oi,this.minFilter=l!==void 0?l:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hd=new mi,zu=new so(1,1),zd=new Za,kd=new Oc,Gd=new eo,ku=[],Gu=[],Vu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function To(n,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Xu.set(i),n.uniformMatrix2fv(this.addr,!1,Xu),Ue(e,i)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Wu.set(i),n.uniformMatrix3fv(this.addr,!1,Wu),Ue(e,i)}}function yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Vu.set(i),n.uniformMatrix4fv(this.addr,!1,Vu),Ue(e,i)}}function _g(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zu.compareFunction=Nd,r=zu):r=Hd,e.setTexture2D(t||r,s)}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kd,s)}function Ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gd,s)}function Dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zd,s)}function Lg(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return Ag;case 35666:return gg;case 35674:return vg;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return bg;case 35668:case 35672:return Mg;case 35669:case 35673:return Eg;case 5125:return wg;case 36294:return Sg;case 36295:return Tg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ng(n,t){n.uniform1fv(this.addr,t)}function Ug(n,t){let e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function Og(n,t){let e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function Fg(n,t){let e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function Bg(n,t){let e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Hg(n,t){let e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zg(n,t){let e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function kg(n,t){n.uniform1iv(this.addr,t)}function Gg(n,t){n.uniform2iv(this.addr,t)}function Vg(n,t){n.uniform3iv(this.addr,t)}function Wg(n,t){n.uniform4iv(this.addr,t)}function Xg(n,t){n.uniform1uiv(this.addr,t)}function qg(n,t){n.uniform2uiv(this.addr,t)}function Yg(n,t){n.uniform3uiv(this.addr,t)}function $g(n,t){n.uniform4uiv(this.addr,t)}function jg(n,t,e){let i=this.cache,s=t.length,r=To(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hd,r[a])}function Jg(n,t,e){let i=this.cache,s=t.length,r=To(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kd,r[a])}function Zg(n,t,e){let i=this.cache,s=t.length,r=To(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Gd,r[a])}function Kg(n,t,e){let i=this.cache,s=t.length,r=To(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zd,r[a])}function Qg(n){switch(n){case 5126:return Ng;case 35664:return Ug;case 35665:return Og;case 35666:return Fg;case 35674:return Bg;case 35675:return Hg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}var Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},kl=/(\w+)(\])?(\[|\.)?/g;function qu(n,t){n.seq.push(t),n.map[t.id]=t}function tv(n,t,e){let i=n.name,s=i.length;for(kl.lastIndex=0;;){let r=kl.exec(i),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(e,c===void 0?new Hc(o,n,t):new zc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new kc(o),qu(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tv(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ev=37297,iv=0;function nv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var $u=new Zt;function sv(n){ne._getMatrix($u,ne.workingColorSpace,n);let t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case So:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ju(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+nv(n.getShaderSource(t),a)}else return s}function rv(n,t){let e=sv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(n,t){let e;switch(t){case gh:e="Linear";break;case vh:e="Reinhard";break;case xh:e="Cineon";break;case Wr:e="ACESFilmic";break;case yh:e="AgX";break;case _h:e="Neutral";break;case bp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sa=new P;function ov(){ne.getLuminanceCoefficients(Sa);let n=Sa.x.toFixed(4),t=Sa.y.toFixed(4),e=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function cv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Cr(n){return n!==""}function Ju(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(uv,fv)}var dv=new Map;function fv(n,t){let e=Qt[t];if(e===void 0){let i=dv.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(n){return n.replace(pv,mv)}function mv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Av(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ep?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function gv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Zs:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function xv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bd:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case _p:t="ENVMAP_BLENDING_ADD";break}return t}function yv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _v(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Av(e),c=gv(e),h=vv(e),u=xv(e),d=yv(e),f=lv(e),g=cv(r),x=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Gc(a),a=Ju(a,e),a=Zu(a,e),o=Gc(o),o=Ju(o,e),o=Zu(o,e),a=Ku(a),o=Ku(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+a,A=M+p+o,w=Yu(s,s.VERTEX_SHADER,_),S=Yu(s,s.FRAGMENT_SHADER,A);s.attachShader(x,w),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(T){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(S).trim(),O=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,S);else{let X=ju(s,w,"vertex"),k=ju(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+X+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||U==="")&&(F=!1);F&&(T.diagnostics={runnable:O,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(w),s.deleteShader(S),b=new $s(s,x),v=hv(s,x)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ev)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var bv=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wc(t),e.set(t,i)),i}},Wc=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function Mv(n,t,e,i,s,r,a){let o=new Fr,l=new Vc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,T,N,D){let U=N.fog,O=D.geometry,F=v.isMeshStandardMaterial?N.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||F),k=X&&X.mapping===wo?X.image.height:null,j=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pt=nt!==void 0?nt.length:0,$t=0;O.morphAttributes.position!==void 0&&($t=1),O.morphAttributes.normal!==void 0&&($t=2),O.morphAttributes.color!==void 0&&($t=3);let de,J,rt,It;if(j){let Ae=Qe[j];de=Ae.vertexShader,J=Ae.fragmentShader}else de=v.vertexShader,J=v.fragmentShader,l.update(v),rt=l.getVertexShaderID(v),It=l.getFragmentShaderID(v);let ht=n.getRenderTarget(),Ht=n.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,Vt=D.isBatchedMesh===!0,oe=!!v.map,Q=!!v.matcap,st=!!X,L=!!v.aoMap,Ot=!!v.lightMap,et=!!v.bumpMap,Tt=!!v.normalMap,dt=!!v.displacementMap,kt=!!v.emissiveMap,Et=!!v.metalnessMap,I=!!v.roughnessMap,R=v.anisotropy>0,G=v.clearcoat>0,Y=v.dispersion>0,tt=v.iridescence>0,$=v.sheen>0,Dt=v.transmission>0,mt=R&&!!v.anisotropyMap,wt=G&&!!v.clearcoatMap,ie=G&&!!v.clearcoatNormalMap,it=G&&!!v.clearcoatRoughnessMap,Ct=tt&&!!v.iridescenceMap,Gt=tt&&!!v.iridescenceThicknessMap,Wt=$&&!!v.sheenColorMap,Pt=$&&!!v.sheenRoughnessMap,re=!!v.specularMap,Kt=!!v.specularColorMap,Me=!!v.specularIntensityMap,B=Dt&&!!v.transmissionMap,gt=Dt&&!!v.thicknessMap,q=!!v.gradientMap,K=!!v.alphaMap,bt=v.alphaTest>0,yt=!!v.alphaHash,jt=!!v.extensions,Ie=Fn;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let Xe={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:de,fragmentShader:J,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:rr,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:Q,envMap:st,envMapMode:st&&X.mapping,envMapCubeUVHeight:k,aoMap:L,lightMap:Ot,bumpMap:et,normalMap:Tt,displacementMap:d&&dt,emissiveMap:kt,normalMapObjectSpace:Tt&&v.normalMapType===Tp,normalMapTangentSpace:Tt&&v.normalMapType===Sp,metalnessMap:Et,roughnessMap:I,anisotropy:R,anisotropyMap:mt,clearcoat:G,clearcoatMap:wt,clearcoatNormalMap:ie,clearcoatRoughnessMap:it,dispersion:Y,iridescence:tt,iridescenceMap:Ct,iridescenceThicknessMap:Gt,sheen:$,sheenColorMap:Wt,sheenRoughnessMap:Pt,specularMap:re,specularColorMap:Kt,specularIntensityMap:Me,transmission:Dt,transmissionMap:B,thicknessMap:gt,gradientMap:q,opaque:v.transparent===!1&&v.blending===Ws&&v.alphaToCoverage===!1,alphaMap:K,alphaTest:bt,alphaHash:yt,combine:v.combine,mapUv:oe&&x(v.map.channel),aoMapUv:L&&x(v.aoMap.channel),lightMapUv:Ot&&x(v.lightMap.channel),bumpMapUv:et&&x(v.bumpMap.channel),normalMapUv:Tt&&x(v.normalMap.channel),displacementMapUv:dt&&x(v.displacementMap.channel),emissiveMapUv:kt&&x(v.emissiveMap.channel),metalnessMapUv:Et&&x(v.metalnessMap.channel),roughnessMapUv:I&&x(v.roughnessMap.channel),anisotropyMapUv:mt&&x(v.anisotropyMap.channel),clearcoatMapUv:wt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(v.sheenRoughnessMap.channel),specularMapUv:re&&x(v.specularMap.channel),specularColorMapUv:Kt&&x(v.specularColorMap.channel),specularIntensityMapUv:Me&&x(v.specularIntensityMap.channel),transmissionMapUv:B&&x(v.transmissionMap.channel),thicknessMapUv:gt&&x(v.thicknessMap.channel),alphaMapUv:K&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Tt||R),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(oe||K),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ht,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:$t,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&ne.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===se,flipSided:v.side===He,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)y.push(T),y.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(M(y,v),_(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function _(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function A(v){let y=g[v.type],T;if(y){let N=Qe[y];T=ki.clone(N.uniforms)}else T=v.uniforms;return T}function w(v,y){let T;for(let N=0,D=h.length;N<D;N++){let U=h[N];if(U.cacheKey===y){T=U,++T.usedTimes;break}}return T===void 0&&(T=new _v(n,y,v,r),h.push(T)),T}function S(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function E(v){l.remove(v)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:A,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:b}}function Ev(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ed(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||wv),i.length>1&&i.sort(d||td),s.length>1&&s.sort(d||td)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Sv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ed,n.set(i,[a])):s>=r.length?(a=new ed,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ct};break;case"SpotLight":e={position:new P,direction:new P,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cv=0;function Pv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Iv(n){let t=new Tv,e=Rv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new ae,a=new ae;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,_=0,A=0,w=0,S=0,E=0;c.sort(Pv);for(let v=0,y=c.length;v<y;v++){let T=c[v],N=T.color,D=T.intensity,U=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*D,u+=N.g*D,d+=N.b*D;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],D);E++}else if(T.isDirectionalLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let X=T.shadow,k=e.get(T);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=T.shadow.matrix,M++}i.directional[f]=F,f++}else if(T.isSpotLight){let F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(N).multiplyScalar(D),F.distance=U,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[x]=F;let X=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,X.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[x]=X.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=O,A++}x++}else if(T.isRectAreaLight){let F=t.get(T);F.color.copy(N).multiplyScalar(D),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=F,m++}else if(T.isPointLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){let X=T.shadow,k=e.get(T);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=T.shadow.matrix,_++}i.point[g]=F,g++}else if(T.isHemisphereLight){let F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(D),F.groundColor.copy(T.groundColor).multiplyScalar(D),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let b=i.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==M||b.numPointShadows!==_||b.numSpotShadows!==A||b.numSpotMaps!==w||b.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=A+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,b.directionalLength=f,b.pointLength=g,b.spotLength=x,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=M,b.numPointShadows=_,b.numSpotShadows=A,b.numSpotMaps=w,b.numLightProbes=E,i.version=Cv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let _=c[p];if(_.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(_.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let A=i.rectArea[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let A=i.hemi[x];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function id(n){let t=new Iv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new id(n),t.set(s,[o])):r>=a.length?(o=new id(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xc=class extends _n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends _n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`;function Uv(n,t,e){let i=new io,s=new Z,r=new Z,a=new be,o=new Xc({depthPacking:wp}),l=new qc,c={},h=e.maxTextureSize,u={[Hn]:He,[He]:Hn,[se]:se},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:Lv,fragmentShader:Nv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let p=this.type;this.render=function(S,E,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let v=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Yi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==fn&&this.type===fn,U=p===fn&&this.type!==fn;for(let O=0,F=S.length;O<F;O++){let X=S[O],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let pt=this.type!==fn?{minFilter:Oi,magFilter:Oi}:{};k.map!==null&&k.map.dispose(),k.map=new ti(s.x,s.y,pt),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let nt=k.getViewportCount();for(let pt=0;pt<nt;pt++){let $t=k.getViewport(pt);a.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),N.viewport(a),k.updateMatrices(X,pt),i=k.getFrustum(),A(E,b,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===fn&&M(k,b),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,y,T)};function M(S,E){let b=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,b,f,x,null)}function _(S,E,b,v){let y=null,T=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)y=T;else if(y=b.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=y.uuid,D=E.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let O=U[D];O===void 0&&(O=y.clone(),U[D]=O,E.addEventListener("dispose",w)),y=O}if(y.visible=E.visible,y.wireframe=E.wireframe,v===fn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=n.properties.get(y);N.light=b}return y}function A(S,E,b,v,y){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===fn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let D=t.update(S),U=S.material;if(Array.isArray(U)){let O=D.groups;for(let F=0,X=O.length;F<X;F++){let k=O[F],j=U[k.materialIndex];if(j&&j.visible){let nt=_(S,j,v,y);S.onBeforeShadow(n,S,E,b,D,nt,k),n.renderBufferDirect(b,null,D,nt,S,k),S.onAfterShadow(n,S,E,b,D,nt,k)}}}else if(U.visible){let O=_(S,U,v,y);S.onBeforeShadow(n,S,E,b,D,O,null),n.renderBufferDirect(b,null,D,O,S,null),S.onAfterShadow(n,S,E,b,D,O,null)}}let N=S.children;for(let D=0,U=N.length;D<U;D++)A(N[D],E,b,v,y)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let v=c[b],y=S.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Ov={[Jl]:Zl,[Kl]:ec,[Ql]:ic,[js]:tc,[Zl]:Jl,[ec]:Kl,[ic]:Ql,[tc]:js};function Fv(n,t){function e(){let B=!1,gt=new be,q=null,K=new be(0,0,0,0);return{setMask:function(bt){q!==bt&&!B&&(n.colorMask(bt,bt,bt,bt),q=bt)},setLocked:function(bt){B=bt},setClear:function(bt,yt,jt,Ie,Xe){Xe===!0&&(bt*=Ie,yt*=Ie,jt*=Ie),gt.set(bt,yt,jt,Ie),K.equals(gt)===!1&&(n.clearColor(bt,yt,jt,Ie),K.copy(gt))},reset:function(){B=!1,q=null,K.set(-1,0,0,0)}}}function i(){let B=!1,gt=!1,q=null,K=null,bt=null;return{setReversed:function(yt){if(gt!==yt){let jt=t.get("EXT_clip_control");gt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=bt;bt=null,this.setClear(Ie)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?ht(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(yt){q!==yt&&!B&&(n.depthMask(yt),q=yt)},setFunc:function(yt){if(gt&&(yt=Ov[yt]),K!==yt){switch(yt){case Jl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case ec:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=yt}},setLocked:function(yt){B=yt},setClear:function(yt){bt!==yt&&(gt&&(yt=1-yt),n.clearDepth(yt),bt=yt)},reset:function(){B=!1,q=null,K=null,bt=null,gt=!1}}}function s(){let B=!1,gt=null,q=null,K=null,bt=null,yt=null,jt=null,Ie=null,Xe=null;return{setTest:function(Ae){B||(Ae?ht(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ae){gt!==Ae&&!B&&(n.stencilMask(Ae),gt=Ae)},setFunc:function(Ae,Ci,an){(q!==Ae||K!==Ci||bt!==an)&&(n.stencilFunc(Ae,Ci,an),q=Ae,K=Ci,bt=an)},setOp:function(Ae,Ci,an){(yt!==Ae||jt!==Ci||Ie!==an)&&(n.stencilOp(Ae,Ci,an),yt=Ae,jt=Ci,Ie=an)},setLocked:function(Ae){B=Ae},setClear:function(Ae){Xe!==Ae&&(n.clearStencil(Ae),Xe=Ae)},reset:function(){B=!1,gt=null,q=null,K=null,bt=null,yt=null,jt=null,Ie=null,Xe=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,A=null,w=null,S=null,E=new ct(0,0,0),b=0,v=!1,y=null,T=null,N=null,D=null,U=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=X>=2);let j=null,nt={},pt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),de=new be().fromArray(pt),J=new be().fromArray($t);function rt(B,gt,q,K){let bt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(B,yt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<q;jt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(gt+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return yt}let It={};It[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(js),et(!1),Tt(ru),ht(n.CULL_FACE),L(Yi);function ht(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Ht(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function qt(B,gt){return u[B]!==gt?(n.bindFramebuffer(B,gt),u[B]=gt,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=gt),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Vt(B,gt){let q=f,K=!1;if(B){q=d.get(gt),q===void 0&&(q=[],d.set(gt,q));let bt=B.textures;if(q.length!==bt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,jt=bt.length;yt<jt;yt++)q[yt]=n.COLOR_ATTACHMENT0+yt;q.length=bt.length,K=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,K=!0);K&&n.drawBuffers(q)}function oe(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Q={[hs]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[sp]:n.FUNC_REVERSE_SUBTRACT};Q[rp]=n.MIN,Q[ap]=n.MAX;let st={[op]:n.ZERO,[lp]:n.ONE,[cp]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[mp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[up]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[pp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[Ap]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function L(B,gt,q,K,bt,yt,jt,Ie,Xe,Ae){if(B===Yi){x===!0&&(Ht(n.BLEND),x=!1);return}if(x===!1&&(ht(n.BLEND),x=!0),B!==ip){if(B!==m||Ae!==v){if((p!==hs||A!==hs)&&(n.blendEquation(n.FUNC_ADD),p=hs,A=hs),Ae)switch(B){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case At:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case At:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,_=null,w=null,S=null,E.set(0,0,0),b=0,m=B,v=Ae}return}bt=bt||gt,yt=yt||q,jt=jt||K,(gt!==p||bt!==A)&&(n.blendEquationSeparate(Q[gt],Q[bt]),p=gt,A=bt),(q!==M||K!==_||yt!==w||jt!==S)&&(n.blendFuncSeparate(st[q],st[K],st[yt],st[jt]),M=q,_=K,w=yt,S=jt),(Ie.equals(E)===!1||Xe!==b)&&(n.blendColor(Ie.r,Ie.g,Ie.b,Xe),E.copy(Ie),b=Xe),m=B,v=!1}function Ot(B,gt){B.side===se?Ht(n.CULL_FACE):ht(n.CULL_FACE);let q=B.side===He;gt&&(q=!q),et(q),B.blending===Ws&&B.transparent===!1?L(Yi):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let K=B.stencilWrite;o.setTest(K),K&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(B){y!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),y=B)}function Tt(B){B!==Qf?(ht(n.CULL_FACE),B!==T&&(B===ru?n.cullFace(n.BACK):B===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),T=B}function dt(B){B!==N&&(F&&n.lineWidth(B),N=B)}function kt(B,gt,q){B?(ht(n.POLYGON_OFFSET_FILL),(D!==gt||U!==q)&&(n.polygonOffset(gt,q),D=gt,U=q)):Ht(n.POLYGON_OFFSET_FILL)}function Et(B){B?ht(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function I(B){B===void 0&&(B=n.TEXTURE0+O-1),j!==B&&(n.activeTexture(B),j=B)}function R(B,gt,q){q===void 0&&(j===null?q=n.TEXTURE0+O-1:q=j);let K=nt[q];K===void 0&&(K={type:void 0,texture:void 0},nt[q]=K),(K.type!==B||K.texture!==gt)&&(j!==q&&(n.activeTexture(q),j=q),n.bindTexture(B,gt||It[B]),K.type=B,K.texture=gt)}function G(){let B=nt[j];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Gt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(B){de.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),de.copy(B))}function Pt(B){J.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function re(B,gt){let q=c.get(gt);q===void 0&&(q=new WeakMap,c.set(gt,q));let K=q.get(B);K===void 0&&(K=n.getUniformBlockIndex(gt,B.name),q.set(B,K))}function Kt(B,gt){let K=c.get(gt).get(B);l.get(gt)!==K&&(n.uniformBlockBinding(gt,K,B.__bindingPointIndex),l.set(gt,K))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,nt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,A=null,w=null,S=null,E=new ct(0,0,0),b=0,v=!1,y=null,T=null,N=null,D=null,U=null,de.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ht,bindFramebuffer:qt,drawBuffers:Vt,useProgram:oe,setBlending:L,setMaterial:Ot,setFlipSided:et,setCullFace:Tt,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:Et,activeTexture:I,bindTexture:R,unbindTexture:G,compressedTexImage2D:Y,compressedTexImage3D:tt,texImage2D:Ct,texImage3D:Gt,updateUBOMapping:re,uniformBlockBinding:Kt,texStorage2D:ie,texStorage3D:it,texSubImage2D:$,texSubImage3D:Dt,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:Wt,viewport:Pt,reset:Me}}function nd(n,t,e,i){let s=Bv(i);switch(e){case Td:return n*t;case Cd:return n*t;case Pd:return n*t*2;case Id:return n*t/s.components*s.byteLength;case wh:return n*t/s.components*s.byteLength;case Dd:return n*t*2/s.components*s.byteLength;case Sh:return n*t*2/s.components*s.byteLength;case Rd:return n*t*3/s.components*s.byteLength;case Ui:return n*t*4/s.components*s.byteLength;case Th:return n*t*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qa:case Tc:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ld:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bv(n){switch(n){case xn:case Ed:return{byteLength:1,components:1};case Ur:case wd:case zi:return{byteLength:2,components:1};case Mh:case Eh:return{byteLength:2,components:4};case ps:case bh:case An:return{byteLength:4,components:1};case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Hv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Z,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return f?new OffscreenCanvas(I,R):ja("canvas")}function x(I,R,G){let Y=1,tt=Et(I);if((tt.width>G||tt.height>G)&&(Y=G/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Y*tt.width),Dt=Math.floor(Y*tt.height);u===void 0&&(u=g($,Dt));let mt=R?g($,Dt):u;return mt.width=$,mt.height=Dt,mt.getContext("2d").drawImage(I,0,0,$,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Dt+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,R,G,Y,tt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=R;if(R===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),R===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),R===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),R===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),R===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),R===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),R===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),R===n.RGBA){let Dt=tt?So:ne.getTransfer(Y);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=Dt===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function A(I,R){let G;return I?R===null||R===ps||R===Ks?G=n.DEPTH24_STENCIL8:R===An?G=n.DEPTH32F_STENCIL8:R===Ur&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ps||R===Ks?G=n.DEPTH_COMPONENT24:R===An?G=n.DEPTH_COMPONENT32F:R===Ur&&(G=n.DEPTH_COMPONENT16),G}function w(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Oi&&I.minFilter!==qi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function S(I){let R=I.target;R.removeEventListener("dispose",S),b(R),R.isVideoTexture&&h.delete(R)}function E(I){let R=I.target;R.removeEventListener("dispose",E),y(R)}function b(I){let R=i.get(I);if(R.__webglInit===void 0)return;let G=I.source,Y=d.get(G);if(Y){let tt=Y[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(I),Object.keys(Y).length===0&&d.delete(G)}i.remove(I)}function v(I){let R=i.get(I);n.deleteTexture(R.__webglTexture);let G=I.source,Y=d.get(G);delete Y[R.__cacheKey],a.memory.textures--}function y(I){let R=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(R.__webglFramebuffer[Y]))for(let tt=0;tt<R.__webglFramebuffer[Y].length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[Y][tt]);else n.deleteFramebuffer(R.__webglFramebuffer[Y]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[Y])}else{if(Array.isArray(R.__webglFramebuffer))for(let Y=0;Y<R.__webglFramebuffer.length;Y++)n.deleteFramebuffer(R.__webglFramebuffer[Y]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Y=0;Y<R.__webglColorRenderbuffer.length;Y++)R.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[Y]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=I.textures;for(let Y=0,tt=G.length;Y<tt;Y++){let $=i.get(G[Y]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(I)}let T=0;function N(){T=0}function D(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function U(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function O(I,R){let G=i.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,I,R);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+R)}function F(I,R){let G=i.get(I);if(I.version>0&&G.__version!==I.version){J(G,I,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+R)}function X(I,R){let G=i.get(I);if(I.version>0&&G.__version!==I.version){J(G,I,R);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+R)}function k(I,R){let G=i.get(I);if(I.version>0&&G.__version!==I.version){rt(G,I,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+R)}let j={[Nr]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},nt={[Oi]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[qi]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},pt={[Rp]:n.NEVER,[Np]:n.ALWAYS,[Cp]:n.LESS,[Nd]:n.LEQUAL,[Pp]:n.EQUAL,[Lp]:n.GEQUAL,[Ip]:n.GREATER,[Dp]:n.NOTEQUAL};function $t(I,R){if(R.type===An&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===qi||R.magFilter===pl||R.magFilter===aa||R.magFilter===fs||R.minFilter===qi||R.minFilter===pl||R.minFilter===aa||R.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,j[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,j[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,j[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,nt[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,pt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Oi||R.minFilter!==aa&&R.minFilter!==fs||R.type===An&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function de(I,R){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",S));let Y=R.source,tt=d.get(Y);tt===void 0&&(tt={},d.set(Y,tt));let $=U(R);if($!==I.__cacheKey){tt[$]===void 0&&(tt[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[$].usedTimes++;let Dt=tt[I.__cacheKey];Dt!==void 0&&(tt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&v(R)),I.__cacheKey=$,I.__webglTexture=tt[$].texture}return G}function J(I,R,G){let Y=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Y=n.TEXTURE_3D);let tt=de(I,R),$=R.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+G);let Dt=i.get($);if($.version!==Dt.__version||tt===!0){e.activeTexture(n.TEXTURE0+G);let mt=ne.getPrimaries(ne.workingColorSpace),wt=R.colorSpace===On?null:ne.getPrimaries(R.colorSpace),ie=R.colorSpace===On||mt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let it=x(R.image,!1,s.maxTextureSize);it=kt(R,it);let Ct=r.convert(R.format,R.colorSpace),Gt=r.convert(R.type),Wt=_(R.internalFormat,Ct,Gt,R.colorSpace,R.isVideoTexture);$t(Y,R);let Pt,re=R.mipmaps,Kt=R.isVideoTexture!==!0,Me=Dt.__version===void 0||tt===!0,B=$.dataReady,gt=w(R,it);if(R.isDepthTexture)Wt=A(R.format===Qs,R.type),Me&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Wt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Wt,it.width,it.height,0,Ct,Gt,null));else if(R.isDataTexture)if(re.length>0){Kt&&Me&&e.texStorage2D(n.TEXTURE_2D,gt,Wt,re[0].width,re[0].height);for(let q=0,K=re.length;q<K;q++)Pt=re[q],Kt?B&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Pt.width,Pt.height,Ct,Gt,Pt.data):e.texImage2D(n.TEXTURE_2D,q,Wt,Pt.width,Pt.height,0,Ct,Gt,Pt.data);R.generateMipmaps=!1}else Kt?(Me&&e.texStorage2D(n.TEXTURE_2D,gt,Wt,it.width,it.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,Ct,Gt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Wt,it.width,it.height,0,Ct,Gt,it.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Kt&&Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Wt,re[0].width,re[0].height,it.depth);for(let q=0,K=re.length;q<K;q++)if(Pt=re[q],R.format!==Ui)if(Ct!==null)if(Kt){if(B)if(R.layerUpdates.size>0){let bt=nd(Pt.width,Pt.height,R.format,R.type);for(let yt of R.layerUpdates){let jt=Pt.data.subarray(yt*bt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*bt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,yt,Pt.width,Pt.height,1,Ct,jt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Pt.width,Pt.height,it.depth,Ct,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Wt,Pt.width,Pt.height,it.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Pt.width,Pt.height,it.depth,Ct,Gt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Wt,Pt.width,Pt.height,it.depth,0,Ct,Gt,Pt.data)}else{Kt&&Me&&e.texStorage2D(n.TEXTURE_2D,gt,Wt,re[0].width,re[0].height);for(let q=0,K=re.length;q<K;q++)Pt=re[q],R.format!==Ui?Ct!==null?Kt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Wt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?B&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Pt.width,Pt.height,Ct,Gt,Pt.data):e.texImage2D(n.TEXTURE_2D,q,Wt,Pt.width,Pt.height,0,Ct,Gt,Pt.data)}else if(R.isDataArrayTexture)if(Kt){if(Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Wt,it.width,it.height,it.depth),B)if(R.layerUpdates.size>0){let q=nd(it.width,it.height,R.format,R.type);for(let K of R.layerUpdates){let bt=it.data.subarray(K*q/it.data.BYTES_PER_ELEMENT,(K+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,Ct,Gt,bt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Ct,Gt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,it.width,it.height,it.depth,0,Ct,Gt,it.data);else if(R.isData3DTexture)Kt?(Me&&e.texStorage3D(n.TEXTURE_3D,gt,Wt,it.width,it.height,it.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Ct,Gt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,it.width,it.height,it.depth,0,Ct,Gt,it.data);else if(R.isFramebufferTexture){if(Me)if(Kt)e.texStorage2D(n.TEXTURE_2D,gt,Wt,it.width,it.height);else{let q=it.width,K=it.height;for(let bt=0;bt<gt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Wt,q,K,0,Ct,Gt,null),q>>=1,K>>=1}}else if(re.length>0){if(Kt&&Me){let q=Et(re[0]);e.texStorage2D(n.TEXTURE_2D,gt,Wt,q.width,q.height)}for(let q=0,K=re.length;q<K;q++)Pt=re[q],Kt?B&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Ct,Gt,Pt):e.texImage2D(n.TEXTURE_2D,q,Wt,Ct,Gt,Pt);R.generateMipmaps=!1}else if(Kt){if(Me){let q=Et(it);e.texStorage2D(n.TEXTURE_2D,gt,Wt,q.width,q.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Gt,it)}else e.texImage2D(n.TEXTURE_2D,0,Wt,Ct,Gt,it);m(R)&&p(Y),Dt.__version=$.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function rt(I,R,G){if(R.image.length!==6)return;let Y=de(I,R),tt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let $=i.get(tt);if(tt.version!==$.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);let Dt=ne.getPrimaries(ne.workingColorSpace),mt=R.colorSpace===On?null:ne.getPrimaries(R.colorSpace),wt=R.colorSpace===On||Dt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ie=R.isCompressedTexture||R.image[0].isCompressedTexture,it=R.image[0]&&R.image[0].isDataTexture,Ct=[];for(let K=0;K<6;K++)!ie&&!it?Ct[K]=x(R.image[K],!0,s.maxCubemapSize):Ct[K]=it?R.image[K].image:R.image[K],Ct[K]=kt(R,Ct[K]);let Gt=Ct[0],Wt=r.convert(R.format,R.colorSpace),Pt=r.convert(R.type),re=_(R.internalFormat,Wt,Pt,R.colorSpace),Kt=R.isVideoTexture!==!0,Me=$.__version===void 0||Y===!0,B=tt.dataReady,gt=w(R,Gt);$t(n.TEXTURE_CUBE_MAP,R);let q;if(ie){Kt&&Me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,re,Gt.width,Gt.height);for(let K=0;K<6;K++){q=Ct[K].mipmaps;for(let bt=0;bt<q.length;bt++){let yt=q[bt];R.format!==Ui?Wt!==null?Kt?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,0,0,yt.width,yt.height,Wt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,re,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,0,0,yt.width,yt.height,Wt,Pt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,re,yt.width,yt.height,0,Wt,Pt,yt.data)}}}else{if(q=R.mipmaps,Kt&&Me){q.length>0&&gt++;let K=Et(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,re,K.width,K.height)}for(let K=0;K<6;K++)if(it){Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct[K].width,Ct[K].height,Wt,Pt,Ct[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,re,Ct[K].width,Ct[K].height,0,Wt,Pt,Ct[K].data);for(let bt=0;bt<q.length;bt++){let jt=q[bt].image[K].image;Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,0,0,jt.width,jt.height,Wt,Pt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,re,jt.width,jt.height,0,Wt,Pt,jt.data)}}else{Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Wt,Pt,Ct[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,re,Wt,Pt,Ct[K]);for(let bt=0;bt<q.length;bt++){let yt=q[bt];Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,0,0,Wt,Pt,yt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,re,Wt,Pt,yt.image[K])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),$.__version=tt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function It(I,R,G,Y,tt,$){let Dt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),wt=_(G.internalFormat,Dt,mt,G.colorSpace),ie=i.get(R),it=i.get(G);if(it.__renderTarget=R,!ie.__hasExternalTextures){let Ct=Math.max(1,R.width>>$),Gt=Math.max(1,R.height>>$);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,wt,Ct,Gt,R.depth,0,Dt,mt,null):e.texImage2D(tt,$,wt,Ct,Gt,0,Dt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Tt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,tt,it.__webglTexture,0,et(R)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,tt,it.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(I,R,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer){let Y=R.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,$=A(R.stencilBuffer,tt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=et(R);Tt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,$,R.width,R.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,$,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,$,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let Y=R.textures;for(let tt=0;tt<Y.length;tt++){let $=Y[tt],Dt=r.convert($.format,$.colorSpace),mt=r.convert($.type),wt=_($.internalFormat,Dt,mt,$.colorSpace),ie=et(R);G&&Tt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,wt,R.width,R.height):Tt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,wt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,wt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(R.depthTexture);Y.__renderTarget=R,(!Y.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let tt=Y.__webglTexture,$=et(R);if(R.depthTexture.format===Xs)Tt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(R.depthTexture.format===Qs)Tt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function qt(I){let R=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Y){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=Y}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ht(R.__webglFramebuffer,I)}else if(G){R.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Y]),R.__webglDepthbuffer[Y]===void 0)R.__webglDepthbuffer[Y]=n.createRenderbuffer(),ht(R.__webglDepthbuffer[Y],I,!1);else{let tt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=R.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ht(R.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(I,R,G){let Y=i.get(I);R!==void 0&&It(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&qt(I)}function oe(I){let R=I.texture,G=i.get(I),Y=i.get(R);I.addEventListener("dispose",E);let tt=I.textures,$=I.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=R.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let wt=0;wt<R.mipmaps.length;wt++)G.__webglFramebuffer[mt][wt]=n.createFramebuffer()}else G.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)G.__webglFramebuffer[mt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let mt=0,wt=tt.length;mt<wt;mt++){let ie=i.get(tt[mt]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Tt(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){let wt=tt[mt];G.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let ie=r.convert(wt.format,wt.colorSpace),it=r.convert(wt.type),Ct=_(wt.internalFormat,ie,it,wt.colorSpace,I.isXRRenderTarget===!0),Gt=et(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,Ct,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),$t(n.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)It(G.__webglFramebuffer[mt][wt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else It(G.__webglFramebuffer[mt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let mt=0,wt=tt.length;mt<wt;mt++){let ie=tt[mt],it=i.get(ie);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),$t(n.TEXTURE_2D,ie),It(G.__webglFramebuffer,I,ie,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),m(ie)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Y.__webglTexture),$t(mt,R),R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)It(G.__webglFramebuffer[wt],I,R,n.COLOR_ATTACHMENT0,mt,wt);else It(G.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,mt,0);m(R)&&p(mt),e.unbindTexture()}I.depthBuffer&&qt(I)}function Q(I){let R=I.textures;for(let G=0,Y=R.length;G<Y;G++){let tt=R[G];if(m(tt)){let $=M(I),Dt=i.get(tt).__webglTexture;e.bindTexture($,Dt),p($),e.unbindTexture()}}}let st=[],L=[];function Ot(I){if(I.samples>0){if(Tt(I)===!1){let R=I.textures,G=I.width,Y=I.height,tt=n.COLOR_BUFFER_BIT,$=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),mt=R.length>1;if(mt)for(let wt=0;wt<R.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<R.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let ie=i.get(R[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,tt,n.NEAREST),l===!0&&(st.length=0,L.length=0,st.push(n.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push($),L.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<R.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let ie=i.get(R[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let R=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function et(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){let R=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function dt(I){let R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function kt(I,R){let G=I.colorSpace,Y=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==rr&&G!==On&&(ne.getTransfer(G)===me?(Y!==Ui||tt!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=Vt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Tt}function zv(n,t){function e(i,s=On){let r,a=ne.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ed)return n.BYTE;if(i===wd)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===bh)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===zi)return n.HALF_FLOAT;if(i===Td)return n.ALPHA;if(i===Rd)return n.RGB;if(i===Ui)return n.RGBA;if(i===Cd)return n.LUMINANCE;if(i===Pd)return n.LUMINANCE_ALPHA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Id)return n.RED;if(i===wh)return n.RED_INTEGER;if(i===Dd)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===Th)return n.RGBA_INTEGER;if(i===Ga||i===Va||i===Wa||i===Xa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===uc||i===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===uc)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===pc||i===mc||i===Ac||i===gc||i===vc||i===xc||i===yc||i===_c||i===bc||i===Mc||i===Ec||i===wc||i===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Tc||i===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ld||i===Cc||i===Pc||i===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rt=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new mi,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bt({vertexShader:Gv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends zn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new $c,m=e.getContextAttributes(),p=null,M=null,_=[],A=[],w=new Z,S=null,E=new Ke;E.viewport=new be;let b=new Ke;b.viewport=new be;let v=[E,b],y=new Yc,T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=_[J];return rt===void 0&&(rt=new Ir,_[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=_[J];return rt===void 0&&(rt=new Ir,_[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=_[J];return rt===void 0&&(rt=new Ir,_[J]=rt),rt.getHandSpace()};function D(J){let rt=A.indexOf(J.inputSource);if(rt===-1)return;let It=_[rt];It!==void 0&&(It.update(J.inputSource,J.frame,c||a),It.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let J=0;J<_.length;J++){let rt=A[J];rt!==null&&(A[J]=null,_[J].disconnect(rt))}T=null,N=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ti(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,It=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Qs:Xs,It=m.stencil?Ks:ps);let Ht={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ti(d.textureWidth,d.textureHeight,{format:Ui,type:xn,depthTexture:new so(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(J){for(let rt=0;rt<J.removed.length;rt++){let It=J.removed[rt],ht=A.indexOf(It);ht>=0&&(A[ht]=null,_[ht].disconnect(It))}for(let rt=0;rt<J.added.length;rt++){let It=J.added[rt],ht=A.indexOf(It);if(ht===-1){for(let qt=0;qt<_.length;qt++)if(qt>=A.length){A.push(It),ht=qt;break}else if(A[qt]===null){A[qt]=It,ht=qt;break}if(ht===-1)break}let Ht=_[ht];Ht&&Ht.connect(It)}}let F=new P,X=new P;function k(J,rt,It){F.setFromMatrixPosition(rt.matrixWorld),X.setFromMatrixPosition(It.matrixWorld);let ht=F.distanceTo(X),Ht=rt.projectionMatrix.elements,qt=It.projectionMatrix.elements,Vt=Ht[14]/(Ht[10]-1),oe=Ht[14]/(Ht[10]+1),Q=(Ht[9]+1)/Ht[5],st=(Ht[9]-1)/Ht[5],L=(Ht[8]-1)/Ht[0],Ot=(qt[8]+1)/qt[0],et=Vt*L,Tt=Vt*Ot,dt=ht/(-L+Ot),kt=dt*-L;if(rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(kt),J.translateZ(dt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ht[10]===-1)J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Et=Vt+dt,I=oe+dt,R=et-kt,G=Tt+(ht-kt),Y=Q*oe/I*Et,tt=st*oe/I*Et;J.projectionMatrix.makePerspective(R,G,Y,tt,Et,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let rt=J.near,It=J.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(It=x.depthFar)),y.near=b.near=E.near=rt,y.far=b.far=E.far=It,(T!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,N=y.far),E.layers.mask=J.layers.mask|2,b.layers.mask=J.layers.mask|4,y.layers.mask=E.layers.mask|b.layers.mask;let ht=J.parent,Ht=y.cameras;j(y,ht);for(let qt=0;qt<Ht.length;qt++)j(Ht[qt],ht);Ht.length===2?k(y,E,b):y.projectionMatrix.copy(E.projectionMatrix),nt(J,y,ht)};function nt(J,rt,It){It===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Or*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let pt=null;function $t(J,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ht=!1;It.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let qt=0;qt<It.length;qt++){let Vt=It[qt],oe=null;if(f!==null)oe=f.getViewport(Vt);else{let st=u.getViewSubImage(d,Vt);oe=st.viewport,qt===0&&(t.setRenderTargetTextures(M,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(M))}let Q=v[qt];Q===void 0&&(Q=new Ke,Q.layers.enable(qt),Q.viewport=new be,v[qt]=Q),Q.matrix.fromArray(Vt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Vt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(oe.x,oe.y,oe.width,oe.height),qt===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(Q)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let qt=u.getDepthInformation(It[0]);qt&&qt.isValid&&qt.texture&&x.init(t,qt,s.renderState)}}for(let It=0;It<_.length;It++){let ht=A[It],Ht=_[It];ht!==null&&Ht!==void 0&&Ht.update(ht,rt,c||a)}pt&&pt(J,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let de=new Bd;de.setAnimationLoop($t),this.setAnimationLoop=function(J){pt=J},this.dispose=function(){}}},ls=new yn,Wv=new ae;function Xv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,A){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,A=M.envMapRotation;_&&(m.envMap.value=_,ls.copy(A),ls.x*=-1,ls.y*=-1,ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(ls)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qv(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let A=_.program;i.uniformBlockBinding(M,A)}function c(M,_){let A=s[M.id];A===void 0&&(g(M),A=h(M),s[M.id]=A,M.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let _=u();M.__bindingPointIndex=_;let A=n.createBuffer(),w=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,A),A}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=s[M.id],A=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,E=A.length;S<E;S++){let b=Array.isArray(A[S])?A[S]:[A[S]];for(let v=0,y=b.length;v<y;v++){let T=b[v];if(f(T,S,v,w)===!0){let N=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],U=0;for(let O=0;O<D.length;O++){let F=D[O],X=x(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,N+U,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,_,A,w){let S=M.value,E=_+"_"+A;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{let b=w[E];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return w[E]=S,!0}else if(b.equals(S)===!1)return b.copy(S),!0}return!1}function g(M){let _=M.uniforms,A=0,w=16;for(let E=0,b=_.length;E<b;E++){let v=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,T=v.length;y<T;y++){let N=v[y],D=Array.isArray(N.value)?N.value:[N.value];for(let U=0,O=D.length;U<O;U++){let F=D[U],X=x(F),k=A%w,j=k%X.boundary,nt=k+j;A+=j,nt!==0&&w-nt<X.storage&&(A+=w-nt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=A,A+=X.storage}}}let S=A%w;return S>0&&(A+=w-S),M.__size=A,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let A=a.indexOf(_.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ro=class{constructor(t={}){let{canvas:e=Zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Fn,this.toneMappingExposure=1;let A=this,w=!1,S=0,E=0,b=null,v=-1,y=null,T=new be,N=new be,D=null,U=new ct(0),O=0,F=e.width,X=e.height,k=1,j=null,nt=null,pt=new be(0,0,F,X),$t=new be(0,0,F,X),de=!1,J=new io,rt=!1,It=!1,ht=new ae,Ht=new ae,qt=new P,Vt=new be,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function st(){return b===null?k:1}let L=i;function Ot(C,H){return e.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let H="webgl2";if(L=Ot(H,C),L===null)throw Ot(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,Tt,dt,kt,Et,I,R,G,Y,tt,$,Dt,mt,wt,ie,it,Ct,Gt,Wt,Pt,re,Kt,Me,B;function gt(){et=new lg(L),et.init(),Kt=new zv(L,et),Tt=new ig(L,et,t,Kt),dt=new Fv(L,et),Tt.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),kt=new ug(L),Et=new Ev,I=new Hv(L,et,dt,Et,Tt,Kt,kt),R=new sg(A),G=new og(A),Y=new vm(L),Me=new tg(L,Y),tt=new cg(L,Y,kt,Me),$=new fg(L,tt,Y,kt),Wt=new dg(L,Tt,I),it=new ng(Et),Dt=new Mv(A,R,G,et,Tt,Me,it),mt=new Xv(A,Et),wt=new Sv,ie=new Dv(et),Gt=new Q0(A,R,G,dt,$,f,l),Ct=new Uv(A,$,Tt),B=new qv(L,kt,Tt,dt),Pt=new eg(L,et,kt),re=new hg(L,et,kt),kt.programs=Dt.programs,A.capabilities=Tt,A.extensions=et,A.properties=Et,A.renderLists=wt,A.shadowMap=Ct,A.state=dt,A.info=kt}gt();let q=new jc(A,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(F,X,!1))},this.getSize=function(C){return C.set(F,X)},this.setSize=function(C,H,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,X=H,e.width=Math.floor(C*k),e.height=Math.floor(H*k),V===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(F*k,X*k).floor()},this.setDrawingBufferSize=function(C,H,V){F=C,X=H,k=V,e.width=Math.floor(C*V),e.height=Math.floor(H*V),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,H,V,W){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,H,V,W),dt.viewport(T.copy(pt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy($t)},this.setScissor=function(C,H,V,W){C.isVector4?$t.set(C.x,C.y,C.z,C.w):$t.set(C,H,V,W),dt.scissor(N.copy($t).multiplyScalar(k).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(C){dt.setScissorTest(de=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(C=!0,H=!0,V=!0){let W=0;if(C){let z=!1;if(b!==null){let at=b.texture.format;z=at===Th||at===Sh||at===wh}if(z){let at=b.texture.type,_t=at===xn||at===ps||at===Ur||at===Ks||at===Mh||at===Eh,Lt=Gt.getClearColor(),Nt=Gt.getClearAlpha(),Yt=Lt.r,Jt=Lt.g,Ut=Lt.b;_t?(g[0]=Yt,g[1]=Jt,g[2]=Ut,g[3]=Nt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Yt,x[1]=Jt,x[2]=Ut,x[3]=Nt,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}H&&(W|=L.DEPTH_BUFFER_BIT),V&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),ie.dispose(),Et.dispose(),R.dispose(),G.dispose(),$.dispose(),Me.dispose(),B.dispose(),Dt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Zh),q.removeEventListener("sessionend",Kh),is.stop()};function K(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=kt.autoReset,H=Ct.enabled,V=Ct.autoUpdate,W=Ct.needsUpdate,z=Ct.type;gt(),kt.autoReset=C,Ct.enabled=H,Ct.autoUpdate=V,Ct.needsUpdate=W,Ct.type=z}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function jt(C){let H=C.target;H.removeEventListener("dispose",jt),Ie(H)}function Ie(C){Xe(C),Et.remove(C)}function Xe(C){let H=Et.get(C).programs;H!==void 0&&(H.forEach(function(V){Dt.releaseProgram(V)}),C.isShaderMaterial&&Dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,V,W,z,at){H===null&&(H=oe);let _t=z.isMesh&&z.matrixWorld.determinant()<0,Lt=Jf(C,H,V,W,z);dt.setMaterial(W,_t);let Nt=V.index,Yt=1;if(W.wireframe===!0){if(Nt=tt.getWireframeAttribute(V),Nt===void 0)return;Yt=2}let Jt=V.drawRange,Ut=V.attributes.position,ce=Jt.start*Yt,Ee=(Jt.start+Jt.count)*Yt;at!==null&&(ce=Math.max(ce,at.start*Yt),Ee=Math.min(Ee,(at.start+at.count)*Yt)),Nt!==null?(ce=Math.max(ce,0),Ee=Math.min(Ee,Nt.count)):Ut!=null&&(ce=Math.max(ce,0),Ee=Math.min(Ee,Ut.count));let we=Ee-ce;if(we<0||we===1/0)return;Me.setup(z,W,Lt,V,Nt);let ai,fe=Pt;if(Nt!==null&&(ai=Y.get(Nt),fe=re,fe.setIndex(ai)),z.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*st()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(z.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),dt.setLineWidth(Ft*st()),z.isLineSegments?fe.setMode(L.LINES):z.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else z.isPoints?fe.setMode(L.POINTS):z.isSprite&&fe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,on=z._multiDrawCounts,pe=z._multiDrawCount,Pi=Nt?Y.get(Nt).bytesPerElement:1,Ms=Et.get(W).currentProgram.getUniforms();for(let di=0;di<pe;di++)Ms.setValue(L,"_gl_DrawID",di),fe.render(Ft[di]/Pi,on[di])}else if(z.isInstancedMesh)fe.renderInstances(ce,we,z.count);else if(V.isInstancedBufferGeometry){let Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,on=Math.min(V.instanceCount,Ft);fe.renderInstances(ce,we,on)}else fe.render(ce,we)};function Ae(C,H,V){C.transparent===!0&&C.side===se&&C.forceSinglePass===!1?(C.side=He,C.needsUpdate=!0,ra(C,H,V),C.side=Hn,C.needsUpdate=!0,ra(C,H,V),C.side=se):ra(C,H,V)}this.compile=function(C,H,V=null){V===null&&(V=C),p=ie.get(V),p.init(H),_.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),C!==V&&C.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let W=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let at=z.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){let Lt=at[_t];Ae(Lt,V,z),W.add(Lt)}else Ae(at,V,z),W.add(at)}),_.pop(),p=null,W},this.compileAsync=function(C,H,V=null){let W=this.compile(C,H,V);return new Promise(z=>{function at(){if(W.forEach(function(_t){Et.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){z(C);return}setTimeout(at,10)}et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ci=null;function an(C){Ci&&Ci(C)}function Zh(){is.stop()}function Kh(){is.start()}let is=new Bd;is.setAnimationLoop(an),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(C){Ci=C,q.setAnimationLoop(C),C===null?is.stop():is.start()},q.addEventListener("sessionstart",Zh),q.addEventListener("sessionend",Kh),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,H,b),p=ie.get(C,_.length),p.init(H),_.push(p),Ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),J.setFromProjectionMatrix(Ht),It=this.localClippingEnabled,rt=it.init(this.clippingPlanes,It),m=wt.get(C,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){let at=A.xr.getDepthSensingMesh();at!==null&&fl(at,H,-1/0,A.sortObjects)}fl(C,H,0,A.sortObjects),m.finish(),A.sortObjects===!0&&m.sort(j,nt),Q=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Q&&Gt.addToRenderList(m,C),this.info.render.frame++,rt===!0&&it.beginShadows();let V=p.state.shadowsArray;Ct.render(V,C,H),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,z=m.transmissive;if(p.setupLights(),H.isArrayCamera){let at=H.cameras;if(z.length>0)for(let _t=0,Lt=at.length;_t<Lt;_t++){let Nt=at[_t];tu(W,z,C,Nt)}Q&&Gt.render(C);for(let _t=0,Lt=at.length;_t<Lt;_t++){let Nt=at[_t];Qh(m,C,Nt,Nt.viewport)}}else z.length>0&&tu(W,z,C,H),Q&&Gt.render(C),Qh(m,C,H);b!==null&&(I.updateMultisampleRenderTarget(b),I.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(A,C,H),Me.resetDefaultState(),v=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],rt===!0&&it.setGlobalState(A.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function fl(C,H,V,W){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){W&&Vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);let _t=$.update(C),Lt=C.material;Lt.visible&&m.push(C,_t,Lt,V,Vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){let _t=$.update(C),Lt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Vt.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Vt.copy(_t.boundingSphere.center)),Vt.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(Lt)){let Nt=_t.groups;for(let Yt=0,Jt=Nt.length;Yt<Jt;Yt++){let Ut=Nt[Yt],ce=Lt[Ut.materialIndex];ce&&ce.visible&&m.push(C,_t,ce,V,Vt.z,Ut)}}else Lt.visible&&m.push(C,_t,Lt,V,Vt.z,null)}}let at=C.children;for(let _t=0,Lt=at.length;_t<Lt;_t++)fl(at[_t],H,V,W)}function Qh(C,H,V,W){let z=C.opaque,at=C.transmissive,_t=C.transparent;p.setupLightsView(V),rt===!0&&it.setGlobalState(A.clippingPlanes,V),W&&dt.viewport(T.copy(W)),z.length>0&&sa(z,H,V),at.length>0&&sa(at,H,V),_t.length>0&&sa(_t,H,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function tu(C,H,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ti(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?zi:xn,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let at=p.state.transmissionRenderTarget[W.id],_t=W.viewport||T;at.setSize(_t.z,_t.w);let Lt=A.getRenderTarget();A.setRenderTarget(at),A.getClearColor(U),O=A.getClearAlpha(),O<1&&A.setClearColor(16777215,.5),A.clear(),Q&&Gt.render(V);let Nt=A.toneMapping;A.toneMapping=Fn;let Yt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),rt===!0&&it.setGlobalState(A.clippingPlanes,W),sa(C,V,W),I.updateMultisampleRenderTarget(at),I.updateRenderTargetMipmap(at),et.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ut=0,ce=H.length;Ut<ce;Ut++){let Ee=H[Ut],we=Ee.object,ai=Ee.geometry,fe=Ee.material,Ft=Ee.group;if(fe.side===se&&we.layers.test(W.layers)){let on=fe.side;fe.side=He,fe.needsUpdate=!0,eu(we,V,W,ai,fe,Ft),fe.side=on,fe.needsUpdate=!0,Jt=!0}}Jt===!0&&(I.updateMultisampleRenderTarget(at),I.updateRenderTargetMipmap(at))}A.setRenderTarget(Lt),A.setClearColor(U,O),Yt!==void 0&&(W.viewport=Yt),A.toneMapping=Nt}function sa(C,H,V){let W=H.isScene===!0?H.overrideMaterial:null;for(let z=0,at=C.length;z<at;z++){let _t=C[z],Lt=_t.object,Nt=_t.geometry,Yt=W===null?_t.material:W,Jt=_t.group;Lt.layers.test(V.layers)&&eu(Lt,H,V,Nt,Yt,Jt)}}function eu(C,H,V,W,z,at){C.onBeforeRender(A,H,V,W,z,at),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(A,H,V,W,C,at),z.transparent===!0&&z.side===se&&z.forceSinglePass===!1?(z.side=He,z.needsUpdate=!0,A.renderBufferDirect(V,H,W,z,C,at),z.side=Hn,z.needsUpdate=!0,A.renderBufferDirect(V,H,W,z,C,at),z.side=se):A.renderBufferDirect(V,H,W,z,C,at),C.onAfterRender(A,H,V,W,z,at)}function ra(C,H,V){H.isScene!==!0&&(H=oe);let W=Et.get(C),z=p.state.lights,at=p.state.shadowsArray,_t=z.state.version,Lt=Dt.getParameters(C,z.state,at,H,V),Nt=Dt.getProgramCacheKey(Lt),Yt=W.programs;W.environment=C.isMeshStandardMaterial?H.environment:null,W.fog=H.fog,W.envMap=(C.isMeshStandardMaterial?G:R).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",jt),Yt=new Map,W.programs=Yt);let Jt=Yt.get(Nt);if(Jt!==void 0){if(W.currentProgram===Jt&&W.lightsStateVersion===_t)return nu(C,Lt),Jt}else Lt.uniforms=Dt.getUniforms(C),C.onBeforeCompile(Lt,A),Jt=Dt.acquireProgram(Lt,Nt),Yt.set(Nt,Jt),W.uniforms=Lt.uniforms;let Ut=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=it.uniform),nu(C,Lt),W.needsLights=Kf(C),W.lightsStateVersion=_t,W.needsLights&&(Ut.ambientLightColor.value=z.state.ambient,Ut.lightProbe.value=z.state.probe,Ut.directionalLights.value=z.state.directional,Ut.directionalLightShadows.value=z.state.directionalShadow,Ut.spotLights.value=z.state.spot,Ut.spotLightShadows.value=z.state.spotShadow,Ut.rectAreaLights.value=z.state.rectArea,Ut.ltc_1.value=z.state.rectAreaLTC1,Ut.ltc_2.value=z.state.rectAreaLTC2,Ut.pointLights.value=z.state.point,Ut.pointLightShadows.value=z.state.pointShadow,Ut.hemisphereLights.value=z.state.hemi,Ut.directionalShadowMap.value=z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ut.spotShadowMap.value=z.state.spotShadowMap,Ut.spotLightMatrix.value=z.state.spotLightMatrix,Ut.spotLightMap.value=z.state.spotLightMap,Ut.pointShadowMap.value=z.state.pointShadowMap,Ut.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Jt,W.uniformsList=null,Jt}function iu(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=$s.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function nu(C,H){let V=Et.get(C);V.outputColorSpace=H.outputColorSpace,V.batching=H.batching,V.batchingColor=H.batchingColor,V.instancing=H.instancing,V.instancingColor=H.instancingColor,V.instancingMorph=H.instancingMorph,V.skinning=H.skinning,V.morphTargets=H.morphTargets,V.morphNormals=H.morphNormals,V.morphColors=H.morphColors,V.morphTargetsCount=H.morphTargetsCount,V.numClippingPlanes=H.numClippingPlanes,V.numIntersection=H.numClipIntersection,V.vertexAlphas=H.vertexAlphas,V.vertexTangents=H.vertexTangents,V.toneMapping=H.toneMapping}function Jf(C,H,V,W,z){H.isScene!==!0&&(H=oe),I.resetTextureUnits();let at=H.fog,_t=W.isMeshStandardMaterial?H.environment:null,Lt=b===null?A.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:rr,Nt=(W.isMeshStandardMaterial?G:R).get(W.envMap||_t),Yt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Jt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!V.morphAttributes.position,ce=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color,we=Fn;W.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(we=A.toneMapping);let ai=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=ai!==void 0?ai.length:0,Ft=Et.get(W),on=p.state.lights;if(rt===!0&&(It===!0||C!==y)){let yi=C===y&&W.id===v;it.setState(W,C,yi)}let pe=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==on.state.version||Ft.outputColorSpace!==Lt||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==Nt||W.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==Yt||Ft.vertexTangents!==Jt||Ft.morphTargets!==Ut||Ft.morphNormals!==ce||Ft.morphColors!==Ee||Ft.toneMapping!==we||Ft.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,Ft.__version=W.version);let Pi=Ft.currentProgram;pe===!0&&(Pi=ra(W,H,z));let Ms=!1,di=!1,vr=!1,Se=Pi.getUniforms(),Xi=Ft.uniforms;if(dt.useProgram(Pi.program)&&(Ms=!0,di=!0,vr=!0),W.id!==v&&(v=W.id,di=!0),Ms||y!==C){dt.buffers.depth.getReversed()?(ht.copy(C.projectionMatrix),Qp(ht),tm(ht),Se.setValue(L,"projectionMatrix",ht)):Se.setValue(L,"projectionMatrix",C.projectionMatrix),Se.setValue(L,"viewMatrix",C.matrixWorldInverse);let Rn=Se.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,qt.setFromMatrixPosition(C.matrixWorld)),Tt.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,di=!0,vr=!0)}if(z.isSkinnedMesh){Se.setOptional(L,z,"bindMatrix"),Se.setOptional(L,z,"bindMatrixInverse");let yi=z.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),Se.setValue(L,"boneTexture",yi.boneTexture,I))}z.isBatchedMesh&&(Se.setOptional(L,z,"batchingTexture"),Se.setValue(L,"batchingTexture",z._matricesTexture,I),Se.setOptional(L,z,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",z._indirectTexture,I),Se.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",z._colorsTexture,I));let xr=V.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&Wt.update(z,V,Pi),(di||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,Se.setValue(L,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Xi.envMap.value=Nt,Xi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&H.environment!==null&&(Xi.envMapIntensity.value=H.environmentIntensity),di&&(Se.setValue(L,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&Zf(Xi,vr),at&&W.fog===!0&&mt.refreshFogUniforms(Xi,at),mt.refreshMaterialUniforms(Xi,W,k,X,p.state.transmissionRenderTarget[C.id]),$s.upload(L,iu(Ft),Xi,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&($s.upload(L,iu(Ft),Xi,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(L,"center",z.center),Se.setValue(L,"modelViewMatrix",z.modelViewMatrix),Se.setValue(L,"normalMatrix",z.normalMatrix),Se.setValue(L,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let yi=W.uniformsGroups;for(let Rn=0,Cn=yi.length;Rn<Cn;Rn++){let su=yi[Rn];B.update(su,Pi),B.bind(su,Pi)}}return Pi}function Zf(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Kf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,H,V){Et.get(C.texture).__webglTexture=H,Et.get(C.depthTexture).__webglTexture=V;let W=Et.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){let V=Et.get(C);V.__webglFramebuffer=H,V.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,V=0){b=C,S=H,E=V;let W=!0,z=null,at=!1,_t=!1;if(C){let Nt=Et.get(C);if(Nt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Nt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Nt.__hasExternalTextures)I.rebindTextures(C,Et.get(C.texture).__webglTexture,Et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ut=C.depthTexture;if(Nt.__boundDepthTexture!==Ut){if(Ut!==null&&Et.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(_t=!0);let Jt=Et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?z=Jt[H][V]:z=Jt[H],at=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?z=Et.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?z=Jt[V]:z=Jt,T.copy(C.viewport),N.copy(C.scissor),D=C.scissorTest}else T.copy(pt).multiplyScalar(k).floor(),N.copy($t).multiplyScalar(k).floor(),D=de;if(dt.bindFramebuffer(L.FRAMEBUFFER,z)&&W&&dt.drawBuffers(C,z),dt.viewport(T),dt.scissor(N),dt.setScissorTest(D),at){let Nt=Et.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Nt.__webglTexture,V)}else if(_t){let Nt=Et.get(C.texture),Yt=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,V||0,Yt)}v=-1},this.readRenderTargetPixels=function(C,H,V,W,z,at,_t){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(Lt=Lt[_t]),Lt){dt.bindFramebuffer(L.FRAMEBUFFER,Lt);try{let Nt=C.texture,Yt=Nt.format,Jt=Nt.type;if(!Tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-W&&V>=0&&V<=C.height-z&&L.readPixels(H,V,W,z,Kt.convert(Yt),Kt.convert(Jt),at)}finally{let Nt=b!==null?Et.get(b).__webglFramebuffer:null;dt.bindFramebuffer(L.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,H,V,W,z,at,_t){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(Lt=Lt[_t]),Lt){let Nt=C.texture,Yt=Nt.format,Jt=Nt.type;if(!Tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-W&&V>=0&&V<=C.height-z){dt.bindFramebuffer(L.FRAMEBUFFER,Lt);let Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),L.readPixels(H,V,W,z,Kt.convert(Yt),Kt.convert(Jt),0);let ce=b!==null?Et.get(b).__webglFramebuffer:null;dt.bindFramebuffer(L.FRAMEBUFFER,ce);let Ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Kp(L,Ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(Ut),L.deleteSync(Ee),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,V=0){C.isTexture!==!0&&(Rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);let W=Math.pow(2,-V),z=Math.floor(C.image.width*W),at=Math.floor(C.image.height*W),_t=H!==null?H.x:0,Lt=H!==null?H.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,_t,Lt,z,at),dt.unbindTexture()},this.copyTextureToTexture=function(C,H,V=null,W=null,z=0){C.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],H=arguments[2],z=arguments[3]||0,V=null);let at,_t,Lt,Nt,Yt,Jt,Ut,ce,Ee,we=C.isCompressedTexture?C.mipmaps[z]:C.image;V!==null?(at=V.max.x-V.min.x,_t=V.max.y-V.min.y,Lt=V.isBox3?V.max.z-V.min.z:1,Nt=V.min.x,Yt=V.min.y,Jt=V.isBox3?V.min.z:0):(at=we.width,_t=we.height,Lt=we.depth||1,Nt=0,Yt=0,Jt=0),W!==null?(Ut=W.x,ce=W.y,Ee=W.z):(Ut=0,ce=0,Ee=0);let ai=Kt.convert(H.format),fe=Kt.convert(H.type),Ft;H.isData3DTexture?(I.setTexture3D(H,0),Ft=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Ft=L.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let on=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pi=L.getParameter(L.UNPACK_SKIP_PIXELS),Ms=L.getParameter(L.UNPACK_SKIP_ROWS),di=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let vr=C.isDataArrayTexture||C.isData3DTexture,Se=H.isDataArrayTexture||H.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Xi=Et.get(C),xr=Et.get(H),yi=Et.get(Xi.__renderTarget),Rn=Et.get(xr.__renderTarget);dt.bindFramebuffer(L.READ_FRAMEBUFFER,yi.__webglFramebuffer),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Cn=0;Cn<Lt;Cn++)vr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(C).__webglTexture,z,Jt+Cn),C.isDepthTexture?(Se&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(H).__webglTexture,z,Ee+Cn),L.blitFramebuffer(Nt,Yt,at,_t,Ut,ce,at,_t,L.DEPTH_BUFFER_BIT,L.NEAREST)):Se?L.copyTexSubImage3D(Ft,z,Ut,ce,Ee+Cn,Nt,Yt,at,_t):L.copyTexSubImage2D(Ft,z,Ut,ce,Ee+Cn,Nt,Yt,at,_t);dt.bindFramebuffer(L.READ_FRAMEBUFFER,null),dt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Se?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ft,z,Ut,ce,Ee,at,_t,Lt,ai,fe,we.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,z,Ut,ce,Ee,at,_t,Lt,ai,we.data):L.texSubImage3D(Ft,z,Ut,ce,Ee,at,_t,Lt,ai,fe,we):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,Ut,ce,at,_t,ai,fe,we.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,Ut,ce,we.width,we.height,ai,we.data):L.texSubImage2D(L.TEXTURE_2D,z,Ut,ce,at,_t,ai,fe,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,on),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ms),L.pixelStorei(L.UNPACK_SKIP_IMAGES,di),z===0&&H.generateMipmaps&&L.generateMipmap(Ft),dt.unbindTexture()},this.copyTextureToTexture3D=function(C,H,V=null,W=null,z=0){return C.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,C=arguments[2],H=arguments[3],z=arguments[4]||0),Rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,V,W,z)},this.initRenderTarget=function(C){Et.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),dt.unbindTexture()},this.resetState=function(){S=0,E=0,b=null,dt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},ao=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oo=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new P,Mi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ni(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bi=class extends _n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Er=new P,Hs=new P,zs=new P,ks=new Z,wr=new Z,Vd=new ae,Ta=new P,Sr=new P,Ra=new P,sd=new Z,Gl=new Z,rd=new Z,Ji=class extends li{constructor(t=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Mt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lo(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Mi(i,3,0,!1)),Bs.setAttribute("uv",new Mi(i,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new Z(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ca(Ta.set(-.5,-.5,0),zs,a,Hs,s,r),Ca(Sr.set(.5,-.5,0),zs,a,Hs,s,r),Ca(Ra.set(.5,.5,0),zs,a,Hs,s,r),sd.set(0,0),Gl.set(1,0),rd.set(1,1);let o=t.ray.intersectTriangle(Ta,Sr,Ra,!1,Er);if(o===null&&(Ca(Sr.set(-.5,.5,0),zs,a,Hs,s,r),Gl.set(0,1),o=t.ray.intersectTriangle(Ta,Ra,Sr,!1,Er),o===null))return;let l=t.ray.origin.distanceTo(Er);l<t.near||l>t.far||e.push({distance:l,point:Er.clone(),uv:mn.getInterpolation(Er,Ta,Sr,Ra,sd,Gl,rd,new Z),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ca(n,t,e,i,s,r){ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(wr.x=r*ks.x-s*ks.y,wr.y=s*ks.x+r*ks.y):wr.copy(ks),n.copy(t),n.x+=wr.x,n.y+=wr.y,n.applyMatrix4(Vd)}var De=class extends _n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},co=new P,ho=new P,ad=new ae,Tr=new tr,Pa=new Fi,Vl=new P,od=new P,ms=class extends li{constructor(t=new Mt,e=new De){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)co.fromBufferAttribute(e,s-1),ho.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=co.distanceTo(ho);t.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;ad.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),_=Ia(this,t,Tr,l,p,M);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ia(this,t,Tr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ia(this,t,Tr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ia(this,t,Tr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ia(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(co.fromBufferAttribute(a,s),ho.fromBufferAttribute(a,r),e.distanceSqToSegment(co,ho,Vl,od)>i)return;Vl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Vl);if(!(l<t.near||l>t.far))return{distance:l,point:od.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ld=new P,cd=new P,ue=class extends ms{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ei=class extends _n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new ae,Jc=new tr,Da=new Fi,La=new P,ye=class extends li{constructor(t=new Mt,e=new Ei){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;hd.copy(s).invert(),Jc.copy(t.ray).applyMatrix4(hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);La.fromBufferAttribute(u,m),ud(La,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)La.fromBufferAttribute(u,g),ud(La,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ud(n,t,e,i,s,r,a){let o=Jc.distanceSqToPoint(n);if(o<e){let l=new P;Jc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zi=class extends mi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Z:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],a=[],o=new P,l=new ae;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Be(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Be(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends wi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Z){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends Hr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Na=new P,Wl=new Ph,Xl=new Ph,ql=new Ph,Kc=class extends wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),c=Na);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Wl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Xl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),ql.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Xl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ql.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Yv(n,t){let e=1-n;return e*e*t}function $v(n,t){return 2*(1-n)*n*t}function jv(n,t){return n*n*t}function Dr(n,t,e,i){return Yv(n,t)+$v(n,e)+jv(n,i)}function Jv(n,t){let e=1-n;return e*e*e*t}function Zv(n,t){let e=1-n;return 3*e*e*n*t}function Kv(n,t){return 3*(1-n)*n*n*t}function Qv(n,t){return n*n*n*t}function Lr(n,t,e,i,s){return Jv(n,t)+Zv(n,e)+Kv(n,i)+Qv(n,s)}var uo=class extends wi{constructor(t=new Z,e=new Z,i=new Z,s=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qc=class extends wi{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y),Lr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends wi{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},th=class extends wi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends wi{constructor(t=new Z,e=new Z,i=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends wi{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(dd(o,l.x,c.x,h.x,u.x),dd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:Kc,CubicBezierCurve:uo,CubicBezierCurve3:Qc,EllipseCurve:Hr,LineCurve:fo,LineCurve3:th,QuadraticBezierCurve:po,QuadraticBezierCurve3:eh,SplineCurve:mo}),nh=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ih[s.type]().fromJSON(s))}return this}},ir=class extends nh{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fo(this.currentPoint.clone(),new Z(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new po(this.currentPoint.clone(),new Z(t,e),new Z(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new uo(this.currentPoint.clone(),new Z(t,e),new Z(i,s),new Z(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new mo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Hr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Gn=class n extends Mt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new Z;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class n extends Mt{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function M(){let A=new P,w=new P,S=0,E=(e-t)/i;for(let b=0;b<=r;b++){let v=[],y=b/r,T=y*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,U=D*l+o,O=Math.sin(U),F=Math.cos(U);w.x=T*O,w.y=-y*i+m,w.z=T*F,u.push(w.x,w.y,w.z),A.set(O,E,F).normalize(),d.push(A.x,A.y,A.z),f.push(D,1-y),v.push(g++)}x.push(v)}for(let b=0;b<s;b++)for(let v=0;v<r;v++){let y=x[v][b],T=x[v+1][b],N=x[v+1][b+1],D=x[v][b+1];(t>0||v!==0)&&(h.push(y,T,D),S+=3),(e>0||v!==r-1)&&(h.push(T,N,D),S+=3)}c.addGroup(p,S,0),p+=S}function _(A){let w=g,S=new Z,E=new P,b=0,v=A===!0?t:e,y=A===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let T=g;for(let N=0;N<=s;N++){let U=N/s*l+o,O=Math.cos(U),F=Math.sin(U);E.x=v*F,E.y=m*y,E.z=v*O,u.push(E.x,E.y,E.z),d.push(0,y,0),S.x=O*.5+.5,S.y=F*.5*y+.5,f.push(S.x,S.y),g++}for(let N=0;N<s;N++){let D=w+N,U=T+N;A===!0?h.push(U,U+1,D):h.push(U+1,U,D),b+=3}c.addGroup(p,b,A===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class n extends ze{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ao=class n extends Mt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new P,A=new P,w=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],A),f(e[S+2],w),l(_,A,w,M)}function l(M,_,A,w){let S=w+1,E=[];for(let b=0;b<=S;b++){E[b]=[];let v=M.clone().lerp(A,b/S),y=_.clone().lerp(A,b/S),T=S-b;for(let N=0;N<=T;N++)N===0&&b===S?E[b][N]=v:E[b][N]=v.clone().lerp(y,N/T)}for(let b=0;b<S;b++)for(let v=0;v<2*(S-b)-1;v++){let y=Math.floor(v/2);v%2===0?(d(E[b][y+1]),d(E[b+1][y]),d(E[b][y])):(d(E[b][y+1]),d(E[b+1][y+1]),d(E[b+1][y]))}}function c(M){let _=new P;for(let A=0;A<r.length;A+=3)_.x=r[A+0],_.y=r[A+1],_.z=r[A+2],_.normalize().multiplyScalar(M),r[A+0]=_.x,r[A+1]=_.y,r[A+2]=_.z}function h(){let M=new P;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let A=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(A,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let _=a[M+0],A=a[M+2],w=a[M+4],S=Math.max(_,A,w),E=Math.min(_,A,w);S>.9&&E<.1&&(_<.2&&(a[M+0]+=1),A<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,_){let A=M*3;_.x=t[A+0],_.y=t[A+1],_.z=t[A+2]}function g(){let M=new P,_=new P,A=new P,w=new P,S=new Z,E=new Z,b=new Z;for(let v=0,y=0;v<r.length;v+=9,y+=6){M.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),A.set(r[v+6],r[v+7],r[v+8]),S.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),b.set(a[y+4],a[y+5]),w.copy(M).add(_).add(A).divideScalar(3);let T=m(w);x(S,y+0,M,T),x(E,y+2,_,T),x(b,y+4,A,T)}}function x(M,_,A,w){w<0&&M.x===1&&(a[_]=M.x-1),A.x===0&&A.z===0&&(a[_]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ua=new P,Oa=new P,Yl=new P,Fa=new mn,Vn=class extends Mt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(qs*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=Fa;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Fa.getNormal(Yl),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let _=(M+1)%3,A=u[M],w=u[_],S=Fa[h[M]],E=Fa[h[_]],b=`${A}_${w}`,v=`${w}_${A}`;v in d&&d[v]?(Yl.dot(d[v].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(E.x,E.y,E.z)),d[v]=null):b in d||(d[b]={index0:c[M],index1:c[_],normal:Yl.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];Ua.fromBufferAttribute(o,x),Oa.fromBufferAttribute(o,m),f.push(Ua.x,Ua.y,Ua.z),f.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new vt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wn=class extends ir{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ir().fromJSON(s))}return this}},tx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=rx(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return zr(r,a,e,o,l,f,0),a}};function Wd(n,t,e,i,s){let r,a;if(s===Ax(n,t,e,i)>0)for(r=t;r<e;r+=i)a=fd(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=fd(r,n[r],n[r+1],a);return a&&Ro(a,a.next)&&(Gr(a),a=a.next),a}function gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ro(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&hx(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?ix(n,i,s,r):ex(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Gr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=nx(gs(n),t,e),zr(n,t,e,i,s,r,2)):a===2&&sx(n,t,e,i,s,r):zr(gs(n),t,e,i,s,r,1);break}}}function ex(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Vs(s,o,r,l,a,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ix(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=sh(f,g,t,e,i),M=sh(x,m,t,e,i),_=n.prevZ,A=n.nextZ;for(;_&&_.z>=p&&A&&A.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Vs(o,h,l,u,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,A.x>=f&&A.x<=x&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&Vs(o,h,l,u,c,d,A.x,A.y)&&Pe(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Vs(o,h,l,u,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;A&&A.z<=M;){if(A.x>=f&&A.x<=x&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&Vs(o,h,l,u,c,d,A.x,A.y)&&Pe(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function nx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ro(s,r)&&Xd(s,i,i.next,r)&&kr(s,r)&&kr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Gr(i),Gr(i.next),i=n=r),i=i.next}while(i!==n);return gs(i)}function sx(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fx(a,o)){let l=qd(a,o);a=gs(a,a.next),l=gs(l,l.next),zr(a,t,e,i,s,r,0),zr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function rx(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Wd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(dx(c));for(s.sort(ax),r=0;r<s.length;r++)e=ox(s[r],e);return e}function ax(n,t){return n.x-t.x}function ox(n,t){let e=lx(n,t);if(!e)return t;let i=qd(e,n);return gs(i,i.next),gs(e,e.next)}function lx(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vs(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),kr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&cx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function cx(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function hx(n,t,e,i){let s=n;do s.z===0&&(s.z=sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ux(s)}function ux(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function dx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function fx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!px(n,t)&&(kr(n,t)&&kr(t,n)&&mx(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Ro(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ro(n,t){return n.x===t.x&&n.y===t.y}function Xd(n,t,e,i){let s=Ha(Pe(n,t,e)),r=Ha(Pe(n,t,i)),a=Ha(Pe(e,i,n)),o=Ha(Pe(e,i,t));return!!(s!==r&&a!==o||s===0&&Ba(n,e,t)||r===0&&Ba(n,i,t)||a===0&&Ba(e,n,i)||o===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ha(n){return n>0?1:n<0?-1:0}function px(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function kr(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function mx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function qd(n,t){let e=new rh(n.i,n.x,n.y),i=new rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fd(n,t,e,i){let s=new rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ax(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Bn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pd(t),md(i,t);let a=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,md(i,e[l]);let o=tx.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var go=class n extends Mt{constructor(t=new Wn([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:gx,_,A=!1,w,S,E,b;p&&(_=p.getSpacedPoints(h),A=!0,d=!1,w=p.computeFrenetFrames(h,!1),S=new P,E=new P,b=new P),d||(m=0,f=0,g=0,x=0);let v=o.extractPoints(c),y=v.shape,T=v.holes;if(!Bn.isClockWise(y)){y=y.reverse();for(let Q=0,st=T.length;Q<st;Q++){let L=T[Q];Bn.isClockWise(L)&&(T[Q]=L.reverse())}}let D=Bn.triangulateShape(y,T),U=y;for(let Q=0,st=T.length;Q<st;Q++){let L=T[Q];y=y.concat(L)}function O(Q,st,L){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(st,L)}let F=y.length,X=D.length;function k(Q,st,L){let Ot,et,Tt,dt=Q.x-st.x,kt=Q.y-st.y,Et=L.x-Q.x,I=L.y-Q.y,R=dt*dt+kt*kt,G=dt*I-kt*Et;if(Math.abs(G)>Number.EPSILON){let Y=Math.sqrt(R),tt=Math.sqrt(Et*Et+I*I),$=st.x-kt/Y,Dt=st.y+dt/Y,mt=L.x-I/tt,wt=L.y+Et/tt,ie=((mt-$)*I-(wt-Dt)*Et)/(dt*I-kt*Et);Ot=$+dt*ie-Q.x,et=Dt+kt*ie-Q.y;let it=Ot*Ot+et*et;if(it<=2)return new Z(Ot,et);Tt=Math.sqrt(it/2)}else{let Y=!1;dt>Number.EPSILON?Et>Number.EPSILON&&(Y=!0):dt<-Number.EPSILON?Et<-Number.EPSILON&&(Y=!0):Math.sign(kt)===Math.sign(I)&&(Y=!0),Y?(Ot=-kt,et=dt,Tt=Math.sqrt(R)):(Ot=dt,et=kt,Tt=Math.sqrt(R/2))}return new Z(Ot/Tt,et/Tt)}let j=[];for(let Q=0,st=U.length,L=st-1,Ot=Q+1;Q<st;Q++,L++,Ot++)L===st&&(L=0),Ot===st&&(Ot=0),j[Q]=k(U[Q],U[L],U[Ot]);let nt=[],pt,$t=j.concat();for(let Q=0,st=T.length;Q<st;Q++){let L=T[Q];pt=[];for(let Ot=0,et=L.length,Tt=et-1,dt=Ot+1;Ot<et;Ot++,Tt++,dt++)Tt===et&&(Tt=0),dt===et&&(dt=0),pt[Ot]=k(L[Ot],L[Tt],L[dt]);nt.push(pt),$t=$t.concat(pt)}for(let Q=0;Q<m;Q++){let st=Q/m,L=f*Math.cos(st*Math.PI/2),Ot=g*Math.sin(st*Math.PI/2)+x;for(let et=0,Tt=U.length;et<Tt;et++){let dt=O(U[et],j[et],Ot);ht(dt.x,dt.y,-L)}for(let et=0,Tt=T.length;et<Tt;et++){let dt=T[et];pt=nt[et];for(let kt=0,Et=dt.length;kt<Et;kt++){let I=O(dt[kt],pt[kt],Ot);ht(I.x,I.y,-L)}}}let de=g+x;for(let Q=0;Q<F;Q++){let st=d?O(y[Q],$t[Q],de):y[Q];A?(E.copy(w.normals[0]).multiplyScalar(st.x),S.copy(w.binormals[0]).multiplyScalar(st.y),b.copy(_[0]).add(E).add(S),ht(b.x,b.y,b.z)):ht(st.x,st.y,0)}for(let Q=1;Q<=h;Q++)for(let st=0;st<F;st++){let L=d?O(y[st],$t[st],de):y[st];A?(E.copy(w.normals[Q]).multiplyScalar(L.x),S.copy(w.binormals[Q]).multiplyScalar(L.y),b.copy(_[Q]).add(E).add(S),ht(b.x,b.y,b.z)):ht(L.x,L.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let st=Q/m,L=f*Math.cos(st*Math.PI/2),Ot=g*Math.sin(st*Math.PI/2)+x;for(let et=0,Tt=U.length;et<Tt;et++){let dt=O(U[et],j[et],Ot);ht(dt.x,dt.y,u+L)}for(let et=0,Tt=T.length;et<Tt;et++){let dt=T[et];pt=nt[et];for(let kt=0,Et=dt.length;kt<Et;kt++){let I=O(dt[kt],pt[kt],Ot);A?ht(I.x,I.y+_[h-1].y,_[h-1].x+L):ht(I.x,I.y,u+L)}}}J(),rt();function J(){let Q=s.length/3;if(d){let st=0,L=F*st;for(let Ot=0;Ot<X;Ot++){let et=D[Ot];Ht(et[2]+L,et[1]+L,et[0]+L)}st=h+m*2,L=F*st;for(let Ot=0;Ot<X;Ot++){let et=D[Ot];Ht(et[0]+L,et[1]+L,et[2]+L)}}else{for(let st=0;st<X;st++){let L=D[st];Ht(L[2],L[1],L[0])}for(let st=0;st<X;st++){let L=D[st];Ht(L[0]+F*h,L[1]+F*h,L[2]+F*h)}}i.addGroup(Q,s.length/3-Q,0)}function rt(){let Q=s.length/3,st=0;It(U,st),st+=U.length;for(let L=0,Ot=T.length;L<Ot;L++){let et=T[L];It(et,st),st+=et.length}i.addGroup(Q,s.length/3-Q,1)}function It(Q,st){let L=Q.length;for(;--L>=0;){let Ot=L,et=L-1;et<0&&(et=Q.length-1);for(let Tt=0,dt=h+m*2;Tt<dt;Tt++){let kt=F*Tt,Et=F*(Tt+1),I=st+Ot+kt,R=st+et+kt,G=st+et+Et,Y=st+Ot+Et;qt(I,R,G,Y)}}}function ht(Q,st,L){l.push(Q),l.push(st),l.push(L)}function Ht(Q,st,L){Vt(Q),Vt(st),Vt(L);let Ot=s.length/3,et=M.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);oe(et[0]),oe(et[1]),oe(et[2])}function qt(Q,st,L,Ot){Vt(Q),Vt(st),Vt(Ot),Vt(st),Vt(L),Vt(Ot);let et=s.length/3,Tt=M.generateSideWallUV(i,s,et-6,et-3,et-2,et-1);oe(Tt[0]),oe(Tt[1]),oe(Tt[3]),oe(Tt[1]),oe(Tt[2]),oe(Tt[3])}function Vt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function oe(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return vx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ih[s.type]().fromJSON(s)),new n(i,t.options)}},gx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Z(r,a),new Z(o,l),new Z(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Z(a,1-l),new Z(c,1-u),new Z(d,1-g),new Z(x,1-p)]:[new Z(o,1-l),new Z(h,1-u),new Z(f,1-g),new Z(m,1-p)]}};function vx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class n extends Ao{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vo=class n extends Ao{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Te=class n extends Mt{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,g=new Z;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let M=p+m,_=M,A=M+i+1,w=M+i+2,S=M+1;o.push(_,A,S),o.push(A,w,S)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class n extends Mt{constructor(t=new Wn([new Z(0,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(r,3)),this.setAttribute("uv",new vt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Bn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];Bn.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=Bn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){let M=x[m],_=M[0]+u,A=M[1]+u,w=M[2]+u;i.push(_,A,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return xx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function xx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Si=class n extends Mt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],_=p/i,A=0;p===0&&a===0?A=.5/e:p===i&&l===Math.PI&&(A=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+A,1-_),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let _=h[p][M+1],A=h[p][M],w=h[p+1][M],S=h[p+1][M+1];(p!==0||a>0)&&f.push(_,A,S),(p!==i-1||l<Math.PI)&&f.push(A,w,S)}this.setIndex(f),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class n extends Mt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(x,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Vr=class n extends Mt{constructor(t=1,e=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new P,d=new P,f=new P,g=new P,x=new P,m=new P,p=new P;for(let _=0;_<=i;++_){let A=_/i*r*Math.PI*2;M(A,r,a,t,f),M(A+.01,r,a,t,g),m.subVectors(g,f),p.addVectors(g,f),x.crossVectors(m,p),p.crossVectors(x,m),x.normalize(),p.normalize();for(let w=0;w<=s;++w){let S=w/s*Math.PI*2,E=-e*Math.cos(S),b=e*Math.sin(S);u.x=f.x+(E*p.x+b*x.x),u.y=f.y+(E*p.y+b*x.y),u.z=f.z+(E*p.z+b*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(_/i),h.push(w/s)}}for(let _=1;_<=i;_++)for(let A=1;A<=s;A++){let w=(s+1)*(_-1)+(A-1),S=(s+1)*_+(A-1),E=(s+1)*_+A,b=(s+1)*(_-1)+A;o.push(w,S,b),o.push(S,E,b)}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2));function M(_,A,w,S,E){let b=Math.cos(_),v=Math.sin(_),y=w/A*_,T=Math.cos(y);E.x=S*(2+T)*.5*b,E.y=S*(2+T)*v*.5,E.z=S*Math.sin(y)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};var qn=class extends Mt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new P,r=new P;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let g=d,x=d+f;g<x;g+=3)for(let m=0;m<3;m++){let p=o.getX(g+m),M=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,M),Ad(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Ad(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new vt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Ad(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}var yo=class extends Bt{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function za(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cu:r=t,o=2*e-i;break;case hu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:a=t,l=2*i-e;break;case hu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,A=f*m-f*x;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+M*a[c+w]+_*a[l+w]+A*a[u+w];return r}},oh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},lh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Dc;var vs=class extends Hi{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ya;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends Hi{};ch.prototype.ValueTypeName="color";var hh=class extends Hi{};hh.prototype.ValueTypeName="number";var uh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_o=class extends Hi{InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Hi{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ya;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Hi{};dh.prototype.ValueTypeName="vector";var fh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},_x=new fh,ph=class{constructor(t){this.manager=t!==void 0?t:_x,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=gd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function gd(){return performance.now()}var Ih="\\[\\]\\.:\\/",bx=new RegExp("["+Ih+"]","g"),Dh="[^"+Ih+"]",Mx="[^"+Ih.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",Dh),wx=/(WCOD+)?/.source.replace("WCOD",Mx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Rx=new RegExp("^"+Ex+wx+Sx+Tx+"$"),Cx=["material","materials","bones","map"],mh=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Rx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=mh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var ys=class extends lo{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var vd=new ae,Mo=class{constructor(t,e,i=0,s=1/0){this.ray=new tr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return Ah(t,this,i,e),i.sort(xd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ah(t[s],this,i,e);return i.sort(xd),i}};function xd(n,t){return n.distance-t.distance}function Ah(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ah(r[a],t,e,!0)}}var yd=new P,ka=new P,Eo=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){yd.subVectors(t,this.start),ka.subVectors(this.end,this.start);let i=ka.dot(ka),r=ka.dot(yd)/i;return e&&(r=Be(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Px=new Br(-1,1,1,-1,0,1),Lh=class extends Mt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},Ix=new Lh,Yn=class{constructor(t){this._mesh=new ft(Ix,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Px)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Po=class extends vi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Bt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ki.clone(t.uniforms),this.material=new Bt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xr=class extends vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Io=class extends vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Do=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Z);this._width=i.width,this._height=i.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Po(Co),this.copyPass.material.blending=Yi,this.clock=new sr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Xr!==void 0&&(a instanceof Xr?i=!0:a instanceof Io&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lo=class extends vi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ct}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Yd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var or=class n extends vi{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Z(t.x,t.y):new Z(256,256),this.clearColor=new ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,a,{type:zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ti(r,a,{type:zi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ti(r,a,{type:zi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Yd;this.highPassUniforms=ki.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Z(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Co;this.copyUniforms=ki.clone(h.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ct,this.oldClearAlpha=1,this.basic=new xe,this.fsQuad=new Yn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Z(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Bt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Bt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};or.BlurDirectionX=new Z(1,0);or.BlurDirectionY=new Z(0,1);var $d={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var No=class extends vi{constructor(){super();let t=$d;this.uniforms=ki.clone(t.uniforms),this.material=new yo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_h&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var jd=new bi,Uo=new P,lr=class extends bo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new vt(t,3)),this.setAttribute("uv",new vt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=new ys(e,6,1);return this.setAttribute("instanceStart",new Mi(i,3,0)),this.setAttribute("instanceEnd",new Mi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=new ys(e,6,1);return this.setAttribute("instanceColorStart",new Mi(i,3,0)),this.setAttribute("instanceColorEnd",new Mi(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new qn(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),jd.setFromBufferAttribute(e),this.boundingBox.union(jd))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Uo.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Uo)),Uo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Uo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};ut.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Z(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Qe.line={uniforms:ki.merge([ut.common,ut.fog,ut.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var cr=class extends Bt{static get type(){return"LineMaterial"}constructor(t){super({uniforms:ki.clone(Qe.line.uniforms),vertexShader:Qe.line.vertexShader,fragmentShader:Qe.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Nh=new be,Jd=new P,Zd=new P,Ge=new be,Ve=new be,Ki=new be,Uh=new P,Oh=new ae,We=new Eo,Kd=new P,Oo=new bi,Fo=new Fi,Qi=new be,tn,_s;function Qd(n,t,e){return Qi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Qi.multiplyScalar(1/Qi.w),Qi.x=_s/e.width,Qi.y=_s/e.height,Qi.applyMatrix4(n.projectionMatrixInverse),Qi.multiplyScalar(1/Qi.w),Math.abs(Math.max(Qi.x,Qi.y))}function Dx(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,a=Math.min(i.instanceCount,s.count);for(let o=0,l=a;o<l;o++){We.start.fromBufferAttribute(s,o),We.end.fromBufferAttribute(r,o),We.applyMatrix4(e);let c=new P,h=new P;tn.distanceSqToSegment(We.start,We.end,h,c),h.distanceTo(c)<_s*.5&&t.push({point:h,pointOnLine:c,distance:tn.origin.distanceTo(h),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function Lx(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,a=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;tn.at(1,Ki),Ki.w=1,Ki.applyMatrix4(t.matrixWorldInverse),Ki.applyMatrix4(i),Ki.multiplyScalar(1/Ki.w),Ki.x*=r.x/2,Ki.y*=r.y/2,Ki.z=0,Uh.copy(Ki),Oh.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(Ge.fromBufferAttribute(l,d),Ve.fromBufferAttribute(c,d),Ge.w=1,Ve.w=1,Ge.applyMatrix4(Oh),Ve.applyMatrix4(Oh),Ge.z>u&&Ve.z>u)continue;if(Ge.z>u){let _=Ge.z-Ve.z,A=(Ge.z-u)/_;Ge.lerp(Ve,A)}else if(Ve.z>u){let _=Ve.z-Ge.z,A=(Ve.z-u)/_;Ve.lerp(Ge,A)}Ge.applyMatrix4(i),Ve.applyMatrix4(i),Ge.multiplyScalar(1/Ge.w),Ve.multiplyScalar(1/Ve.w),Ge.x*=r.x/2,Ge.y*=r.y/2,Ve.x*=r.x/2,Ve.y*=r.y/2,We.start.copy(Ge),We.start.z=0,We.end.copy(Ve),We.end.z=0;let x=We.closestPointToPointParameter(Uh,!0);We.at(x,Kd);let m=gi.lerp(Ge.z,Ve.z,x),p=m>=-1&&m<=1,M=Uh.distanceTo(Kd)<_s*.5;if(p&&M){We.start.fromBufferAttribute(l,d),We.end.fromBufferAttribute(c,d),We.start.applyMatrix4(a),We.end.applyMatrix4(a);let _=new P,A=new P;tn.distanceSqToSegment(We.start,We.end,A,_),e.push({point:A,pointOnLine:_,distance:tn.origin.distanceTo(A),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var Bo=class extends ft{constructor(t=new lr,e=new cr({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Jd.fromBufferAttribute(e,a),Zd.fromBufferAttribute(i,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Jd.distanceTo(Zd);let r=new ys(s,2,1);return t.setAttribute("instanceDistanceStart",new Mi(r,1,0)),t.setAttribute("instanceDistanceEnd",new Mi(r,1,1)),this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;tn=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;_s=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Fo.copy(o.boundingSphere).applyMatrix4(a);let c;if(i)c=_s*.5;else{let u=Math.max(s.near,Fo.distanceToPoint(tn.origin));c=Qd(s,u,l.resolution)}if(Fo.radius+=c,tn.intersectsSphere(Fo)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Oo.copy(o.boundingBox).applyMatrix4(a);let h;if(i)h=_s*.5;else{let u=Math.max(s.near,Oo.distanceToPoint(tn.origin));h=Qd(s,u,l.resolution)}Oo.expandByScalar(h),tn.intersectsBox(Oo)!==!1&&(i?Dx(this,e):Lx(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Nh),this.material.uniforms.resolution.value.set(Nh.z,Nh.w))}};var Mn=(n,t,e)=>n+(t-n)*e,Xt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ce=(n,t,e,i)=>Mn(n,t,1-Math.exp(-e*i));var he=(n=0,t=1)=>n+Math.random()*(t-n),hr=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Ho=[4,8,12,16,20],Ti=`
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*snoise(p); p*=2.03; a*=.5; } return s; }
`,qr=null;function Nx(){if(qr)return qr;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),qr=new Zi(n),qr}function ve(n,t=1,e=1){let i=new Ji(new Bi({map:Nx(),color:n,transparent:!0,opacity:e,blending:At,depthWrite:!1,depthTest:!1}));return i.scale.setScalar(t),i}var ei=class{constructor({font:t="600 26px Rajdhani, sans-serif",color:e="#bdf6ff",width:i=512,height:s=64,scale:r=1}={}){this.canvas=document.createElement("canvas"),this.canvas.width=i,this.canvas.height=s,this.ctx=this.canvas.getContext("2d"),this.font=t,this.color=e,this.text=null,this.tex=new Zi(this.canvas),this.sprite=new Ji(new Bi({map:this.tex,transparent:!0,depthWrite:!1,depthTest:!1})),this.sprite.scale.set(r*i/s,r,1)}set(t,e){if(t===this.text&&(!e||e===this.color))return;this.text=t,e&&(this.color=e);let i=this.ctx,{width:s,height:r}=this.canvas;i.clearRect(0,0,s,r),i.font=this.font,i.textAlign="center",i.textBaseline="middle",i.shadowColor=this.color,i.shadowBlur=10,i.fillStyle=this.color,i.fillText(t,s/2,r/2+1),this.tex.needsUpdate=!0}dispose(){this.tex.dispose(),this.sprite.material.dispose()}};function tf(n){n.traverse(t=>{t.geometry&&t.geometry.dispose();let e=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let i of e){for(let s of Object.keys(i))i[s]&&i[s].isTexture&&i[s]!==qr&&i[s].dispose();i.dispose()}}),n.parent&&n.parent.remove(n)}function $n(n,{seg:t=12,duty:e=.35,opacity:i=.8}={}){return new Bt({transparent:!0,depthWrite:!1,depthTest:!1,blending:At,side:se,uniforms:{uSeg:{value:t},uDuty:{value:e},uOp:{value:i},uSpin:{value:0},uColor:{value:new ct(n)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uSeg, uDuty, uOp, uSpin; uniform vec3 uColor; varying vec2 vP;
      void main(){ float a = atan(vP.y, vP.x)/6.28318 + .5; float s = fract(a*uSeg + uSpin);
        if(s < uDuty) discard; gl_FragColor = vec4(uColor, uOp); }`})}var ef=new Set;function nf(n,t){for(let e of ef)e.resolution.set(n,t)}var bn=class{constructor(t,{width:e=2,color:i="#ffffff",vertexColors:s=!1,opacity:r=1,depthTest:a=!1}={}){this.max=t,this.geom=new lr,this.pos=new Float32Array(t*6),this.geom.setPositions(this.pos),s&&(this.col=new Float32Array(t*6).fill(1),this.geom.setColors(this.col)),this.mat=new cr({color:i,linewidth:e,vertexColors:s,transparent:!0,opacity:r,depthWrite:!1,depthTest:a,blending:At}),this.mat.resolution.set(innerWidth,innerHeight),ef.add(this.mat),this.mesh=new Bo(this.geom,this.mat),this.mesh.frustumCulled=!1,this.geom.instanceCount=0,this.count=0}seg(t,e,i,s,r,a,o,l=1,c=1,h=1,u=l,d=c,f=h){let g=t*6,x=this.pos;if(x[g]=e,x[g+1]=i,x[g+2]=s,x[g+3]=r,x[g+4]=a,x[g+5]=o,this.col){let m=this.col;m[g]=l,m[g+1]=c,m[g+2]=h,m[g+3]=u,m[g+4]=d,m[g+5]=f}}commit(t){this.count=Math.max(0,Math.min(t,this.max)),this.geom.attributes.instanceStart.data.needsUpdate=!0,this.col&&(this.geom.attributes.instanceColorStart.data.needsUpdate=!0),this.geom.instanceCount=this.count}};var xt={enabled:!0,speed:1,glow:1,density:1,reduced:!1,quality:"high"};try{window.matchMedia("(prefers-reduced-motion: reduce)").matches&&(xt.reduced=!0)}catch{}var ii={linear:n=>n,outCubic:n=>1-Math.pow(1-n,3),inCubic:n=>n*n*n,inOutCubic:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,outBack:n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2),outExpo:n=>n===1?1:1-Math.pow(2,-10*n)},Yr=class{constructor(t=0,e=140,i=1){this.value=t,this.target=t,this.vel=0,this.k=e,this.zeta=i}update(t){let e=this.k,i=2*Math.sqrt(e)*this.zeta,s=Math.max(1,Math.ceil(t/.008)),r=t/s;for(let a=0;a<s;a++){let o=-e*(this.value-this.target)-i*this.vel;this.vel+=o*r,this.value+=this.vel*r}return this.value}snap(t){this.value=this.target=t,this.vel=0}},zo=class{constructor(t=140,e=1){this.x=new Yr(0,t,e),this.y=new Yr(0,t,e),this.z=new Yr(0,t,e),this.init=!1}setTarget(t){if(!this.init){this.snap(t);return}this.x.target=t.x,this.y.target=t.y,this.z.target=t.z}snap(t){this.x.snap(t.x),this.y.snap(t.y),this.z.snap(t.z),this.init=!0}update(t,e){return e.set(this.x.update(t),this.y.update(t),this.z.update(t)),e}},ko=class{constructor(){this.list=[]}add({dur:t=1,delay:e=0,ease:i=ii.outCubic,onUpdate:s,onDone:r}){let a={t:-e,dur:Math.max(.001,t),e:i,onUpdate:s,onDone:r,dead:!1};return this.list.push(a),a}update(t){for(let e of this.list){if(e.dead||(e.t+=t,e.t<0))continue;let i=Math.min(1,e.t/e.dur);e.onUpdate&&e.onUpdate(e.e(i),i),i>=1&&(e.dead=!0,e.onDone&&e.onDone())}this.list.length>32&&(this.list=this.list.filter(e=>!e.dead))}};var ur={ultra:{pixelRatio:1.75,bloom:!0,bloomScale:1,particles:1,trails:!0,fpsCap:0,glass:!0},high:{pixelRatio:1,bloom:!0,bloomScale:.5,particles:1,trails:!0,fpsCap:60,glass:!1},medium:{pixelRatio:.9,bloom:!0,bloomScale:.5,particles:.6,trails:!0,fpsCap:60,glass:!1},low:{pixelRatio:.85,bloom:!1,bloomScale:.5,particles:.35,trails:!1,fpsCap:60,glass:!1},minimal:{pixelRatio:.7,bloom:!1,bloomScale:.5,particles:.2,trails:!1,fpsCap:30,glass:!1}},$e=["minimal","low","medium","high","ultra"],Ux="high",sf="jarvis.gfx.v2",Ox=3;function Fx(){try{return JSON.parse(localStorage.getItem(sf)||"{}")||{}}catch{return{}}}function Bx(n){try{localStorage.setItem(sf,JSON.stringify(n))}catch{}}var Go=class{constructor(t,{software:e=!1,integrated:i=!1,forceLevel:s=null,initialMode:r="auto"}={}){this.apply=t,this.mode=null,this.level=null,this.fps=60,this.frames=0,this.acc=0,this.lowFor=0,this.goodFor=0,this.settle=0,this.paused=!1,this.upgraded=!1,this.caps={},this.want=null,this.onNotice=null,this.protect=!1,this.mem=Fx(),this.mem.ceilingAt&&Date.now()-this.mem.ceilingAt>Ox*864e5&&(delete this.mem.ceiling,delete this.mem.ceilingAt),this.hw=e?"software":i?"integrated":"dedicated",e&&(this.mem.ceiling="minimal"),this.startLevel=s||this.mem.level||(e?"minimal":"medium"),this.setMode(r)}setMode(t){t=["auto",...$e].includes(t)?t:"auto",t!==this.mode&&(this.mode=t,this._set(t==="auto"?this._clamp(this.level||this.startLevel):t))}_clamp(t){let e=this.mem.ceiling;return e&&$e.indexOf(t)>$e.indexOf(e)?e:t}_capped(t){let e=t;for(let i of Object.values(this.caps))i&&$e.indexOf(e)>$e.indexOf(i)&&(e=i);return e}_set(t){if(ur[t]&&(this.want=t,t=this._capped(t),t!==this.level)){this.level=t,xt.quality=t==="minimal"?"low":t,this.lowFor=this.goodFor=0,this.frames=0,this.acc=0,this.settle=2;try{this.apply(t,ur[t])}catch(e){console.error("quality apply failed",e)}}}_remember(t){Object.assign(this.mem,t),Bx(this.mem)}get params(){return ur[this.level]}get ceiling(){return this.mem.ceiling||"high"}pause(t){this.paused!==!!t&&(this.paused=!!t,this.frames=0,this.acc=0,this.settle=1)}setCap(t,e){e&&!ur[e]||(e?this.caps[t]=e:delete this.caps[t],this._set(this.want||this.level))}get capped(){return this.want&&this._capped(this.want)!==this.want}degrade(){let t=$e.indexOf(this.level),e=$e[Math.max(0,t-1)];return this.mode!=="auto"&&!this.protect?this.level:(this._remember({ceiling:e,ceilingAt:Date.now(),level:e}),this.mode==="auto"?this._set(e):this.protect&&this.setCap("gpu",e),e)}tick(t){if(this.paused||document.hidden){this.frames=0,this.acc=0;return}if(this.settle>0){this.settle-=t;return}if(t>.5){if(this.longRun=(this.longRun||0)+1,this.longRun<3){this.frames=0,this.acc=0;return}}else this.longRun=0;if(this.frames++,this.acc+=t,this.acc<1)return;if(this.fps=this.frames/this.acc,this.frames=0,this.acc=0,this.mode!=="auto"){let o=ur[this.level].fpsCap||60,l=$e.indexOf(this.level);if(this.fixedLow=this.fps<o*.72?(this.fixedLow||0)+1:0,this.protect&&this.fixedLow>=8&&l>0&&!this.caps.fps){let c=$e[l-1],h=this.level;this.setCap("fps",c);try{this.onNotice?.(`Graphics: "${h}" runs at only ${this.fps.toFixed(0)} fps on this PC \u2014 using "${c}" so it stays smooth. Choose Auto in HOLO FX to let JARVIS pick.`)}catch{}}return}let e=ur[this.level].fpsCap||60,i=$e.indexOf(this.level),s=this.fps>=e*.9,r=this.fps<e*.72;if(this.fps<e*.45?this.lowFor+=2:r?this.lowFor+=1:this.lowFor=Math.max(0,this.lowFor-1),this.goodFor=s?this.goodFor+1:0,this.lowFor>=3&&i>0){let o=$e[i-1];this._remember({ceiling:o,ceilingAt:Date.now(),level:o}),this._set(o)}else if(this.goodFor>=30){this.goodFor=0,this.mem.level!==this.level&&this._remember({level:this.level});let o=$e[i+1];o&&!this.upgraded&&$e.indexOf(o)<=$e.indexOf(this.ceiling)&&$e.indexOf(o)<=$e.indexOf(Ux)&&(this.upgraded=!0,this._set(o))}}};var Hx=1.95,Ri=(n,t,e,i,s,r,a)=>a*Math.exp(-((n-e)**2)/(2*s*s)-(t-i)**2/(2*r*r));function zx(n,t){let e=0;if(t<.14&&t>-.32){let i=Math.min(1,Math.max(0,(.14-t)/.38)),s=.045+.035*i;e+=(.04+.19*Math.pow(i,1.4))*Math.exp(-(n*n)/(2*s*s))*(t<-.27?Math.exp(-((t+.27)**2)/8e-4):1)}e+=Ri(n,t,0,-.245,.065,.045,.05),e+=Ri(n,t,.085,-.27,.04,.035,.045)+Ri(n,t,-.085,-.27,.04,.035,.045);for(let i of[-1,1])e+=Ri(n,t,.29*i,.12,.12,.07,-.085),e+=Ri(n,t,.29*i,.112,.06,.034,.038),e+=Ri(n,t,.3*i,.27,.16,.04,.05),e+=Ri(n,t,.41*i,-.08,.12,.12,.05),e+=Ri(n,t,.63*i,.25,.1,.16,-.04);return e+=Ri(n,t,0,-.43,.17,.035,.06),e+=Ri(n,t,0,-.52,.15,.04,.06),e+=Ri(n,t,0,-.475,.18,.012,-.035),e+=Ri(n,t,0,-.75,.14,.08,.06),e}function jn(n,t,e=new P){let i;t>.15?i=Math.sqrt(Math.max(0,1-((t-.15)/.92)**2))*.8:i=.8-Math.pow((.15-t)/1.15,1.7)*.5,i=Math.max(.02,i);let s=Math.sin(n)*i,r=Math.cos(n)*i*1.05;return r+=Math.max(0,Math.cos(n))*zx(s,t),e.set(s,t,r)}var Fh=(n,t)=>t>-.47?0:Math.min(1,(-.47-t)/.14)*(1-Math.min(1,Math.max(0,(Math.abs(n)-.3)/.3))),kx=`
  attribute vec3 aRand; attribute float aJaw; attribute float aSeed; attribute float aFront;
  uniform float uTime, uAppear, uJaw, uScan, uPix, uSize;
  varying float vA; varying float vScan;
  void main(){
    vec3 p = position;
    p.y -= uJaw * .13 * aJaw; p.z -= uJaw * .035 * aJaw;
    float k = clamp(uAppear * 1.7 - aSeed * .7, 0., 1.); k = k*k*(3. - 2.*k);
    vec3 scatter = aRand * (1.4 + aSeed * 1.6); scatter.y += (1. - k) * aSeed * .9;
    p = mix(p + scatter, p, k);
    p += aRand * .005 * sin(uTime * 3. + aSeed * 40.);
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    vScan = smoothstep(.07, 0., abs(position.y - uScan));
    gl_PointSize = (uSize + aSeed * 1.3 + vScan * 1.8) * uPix * (8. / -mv.z);
    vA = (.22 + .55 * aFront) * k * smoothstep(-1.02, -.72, position.y);
    gl_Position = projectionMatrix * mv;
  }`,Gx=`
  uniform vec3 uC; uniform float uOp; varying float vA; varying float vScan;
  void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard;
    vec3 col = mix(uC, vec3(1.), .25 + vScan * .55);
    gl_FragColor = vec4(col, smoothstep(.5, .05, d) * vA * uOp); }`,Vx=`
  attribute float aJaw; attribute float aBright;
  uniform float uAppear, uJaw, uScan, uTime;
  varying float vB;
  void main(){
    vec3 p = position; p.y -= uJaw * .13 * aJaw; p.z -= uJaw * .035 * aJaw;
    float scan = smoothstep(.06, 0., abs(position.y - uScan));
    vB = aBright * (1. + scan * 1.6) * smoothstep(0., 1., clamp(uAppear * 1.3 - .3, 0., 1.)) * smoothstep(-1.0, -.7, position.y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }`,Wx=`uniform vec3 uC; uniform float uOp; varying float vB;
  void main(){ gl_FragColor = vec4(mix(uC, vec3(1.), clamp(vB - .8, 0., .7)) * 1.2, vB * uOp); }`,Vo=class{constructor(t){this.group=new Rt,this.group.visible=!1,this.group.position.set(0,.15,.6),this.group.scale.setScalar(1.18),t.add(this.group),this.head=new Rt,this.group.add(this.head),this.appear=0,this.vis=0,this.jaw=0,this.t=0,this.hold=0,this.enabled=!0,this.look=new Z,this.scanY=0,this.color=new ct("#7fe8ff"),this.uni={uTime:{value:0},uAppear:{value:0},uJaw:{value:0},uScan:{value:0},uPix:{value:1},uSize:{value:1},uC:{value:this.color},uOp:{value:1}},this._buildCloud(),this._buildLines(),this._buildDust(),this._buildLabels(),this._buildPad()}_buildCloud(){let e=[],i=[],s=[],r=[],a=[],o=new P,l=0;for(;l<5600;){let h=Math.random()<.12,u=h?(Math.random()*2-1)*Math.PI:(Math.random()*2-1)*Hx,d=Math.random()*1.96-.98,f=Math.max(0,Math.cos(u));if(!h&&Math.random()>.3+.7*f)continue;jn(u,d,o),h&&o.multiplyScalar(1+Math.random()*.12),e.push(o.x,o.y,o.z);let g=Math.random()*Math.PI*2,x=Math.acos(Math.random()*2-1);i.push(Math.sin(x)*Math.cos(g),Math.cos(x),Math.sin(x)*Math.sin(g)),s.push(Fh(o.x,o.y)),r.push(Math.random()),a.push(h?.25:.35+.65*f),l++}let c=new Mt;c.setAttribute("position",new vt(e,3)),c.setAttribute("aRand",new vt(i,3)),c.setAttribute("aJaw",new vt(s,1)),c.setAttribute("aSeed",new vt(r,1)),c.setAttribute("aFront",new vt(a,1)),this.cloud=new ye(c,new Bt({uniforms:this.uni,vertexShader:kx,fragmentShader:Gx,transparent:!0,depthWrite:!1,blending:At})),this.cloud.frustumCulled=!1,this.head.add(this.cloud)}_buildLines(){let t=[],e=[],i=[],s=new P,r=new P,a=(h,u,d)=>{t.push(h.x,h.y,h.z,u.x,u.y,u.z),e.push(Fh(h.x,h.y),Fh(u.x,u.y)),i.push(d,d)};for(let h=-.86;h<=.9;h+=.07)for(let u=0;u<52;u++){let d=-1.5+u/52*3,f=-1.5+(u+1)/52*3;jn(d,h,s),jn(f,h,r),s.multiplyScalar(1.004),r.multiplyScalar(1.004),a(s,r,.16+.34*Math.max(0,Math.cos((d+f)/2))**2)}for(let h=-1.4;h<=1.41;h+=.14)for(let u=0;u<52;u++){let d=-.93+u/52*1.88,f=-.93+(u+1)/52*1.88;jn(h,d,s),jn(h,f,r),s.multiplyScalar(1.004),r.multiplyScalar(1.004),a(s,r,.12+.3*Math.max(0,Math.cos(h))**2)}let o=(h,u,d,f=.012)=>{let g=Math.asin(Math.max(-.99,Math.min(.99,h/.8)));return jn(g,u,d),d.x=h,d.z+=f,d},l=(h,u,d,f,g)=>{for(let x=0;x<d;x++){let m=x/d*Math.PI*2,p=(x+1)/d*Math.PI*2;o(h(m),u(m),s,g),o(h(p),u(p),r,g),a(s,r,f)}};for(let h of[-1,1]){let u=.29*h,d=.118;l(f=>u+Math.cos(f)*.105,f=>d+Math.sin(f)*(Math.sin(f)>0?.042:.03),40,1.25,.03),l(f=>u+Math.cos(f)*.028,f=>d+Math.sin(f)*.028,20,1.6,.045),l(f=>u+Math.cos(f)*.155,f=>d+.03+Math.sin(f)*.085,40,.45,.02)}l(h=>Math.cos(h)*.16,h=>-.475+Math.sin(h)*(Math.sin(h)>0?.04:.055),48,1.1,.04);for(let h=.12;h>-.25;h-=.025)o(0,h,s,.02),o(0,h-.025,r,.02),a(s,r,.9);l(h=>.085+Math.cos(h)*.035,h=>-.275+Math.sin(h)*.022,16,.8,.03),l(h=>-.085+Math.cos(h)*.035,h=>-.275+Math.sin(h)*.022,16,.8,.03);let c=new Mt;c.setAttribute("position",new vt(t,3)),c.setAttribute("aJaw",new vt(e,1)),c.setAttribute("aBright",new vt(i,1)),this.lineUni={uAppear:this.uni.uAppear,uJaw:this.uni.uJaw,uScan:this.uni.uScan,uTime:this.uni.uTime,uC:this.uni.uC,uOp:{value:1}},this.lines=new ue(c,new Bt({uniforms:this.lineUni,vertexShader:Vx,fragmentShader:Wx,transparent:!0,depthWrite:!1,blending:At})),this.lines.frustumCulled=!1,this.head.add(this.lines)}_buildDust(){let e=[],i=[],s=[],r=new P;for(let o=0;o<1800;o++){let l=(Math.random()<.5?-1:1)*(.9+Math.random()*1.3),c=Math.random()*1.9-.95;jn(l,c,r),e.push(r.x,r.y,r.z);let h=r.clone().setY(r.y*.4).normalize();i.push(h.x+(Math.random()-.5)*.6,h.y+(Math.random()-.2)*.5,h.z+(Math.random()-.5)*.6),s.push(Math.random())}let a=new Mt;a.setAttribute("position",new vt(e,3)),a.setAttribute("aDir",new vt(i,3)),a.setAttribute("aSeed",new vt(s,1)),this.dust=new ye(a,new Bt({uniforms:this.uni,transparent:!0,depthWrite:!1,blending:At,vertexShader:`attribute vec3 aDir; attribute float aSeed; uniform float uTime, uAppear, uPix; varying float vA;
        void main(){ float life = fract(uTime * (.08 + aSeed * .12) + aSeed * 7.);
          vec3 p = position + aDir * life * (.25 + aSeed * .7);
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_PointSize = (1.2 + aSeed * 2.) * uPix * (8. / -mv.z);
          vA = sin(life * 3.14159) * smoothstep(.3, 1., uAppear) * (.35 + .65 * aSeed);
          gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uC; uniform float uOp; varying float vA;
        void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(mix(uC, vec3(1.), .4) * 1.3, smoothstep(.5, 0., d) * vA * uOp); }`})),this.dust.frustumCulled=!1,this.head.add(this.dust)}_buildLabels(){this.labels=[];let t=(e,i,s,r,a,o)=>{let l=new ei({font:"700 30px 'JetBrains Mono', monospace",color:"#d4f8ff",width:512,height:52,scale:.105});l.set(e),l.sprite.position.set(i+(o<0?-.22:.22),s+.045,.2);let c=new P;jn(Math.asin(Math.max(-.99,Math.min(.99,r/.8))),a,c);let h=[c.x,c.y,c.z+.02,i+o*.05,s,.2,i+o*.05,s,.2,i+o*.46,s,.2],u=new Mt;u.setAttribute("position",new vt(h,3));let d=new ue(u,new De({color:"#7fe8ff",transparent:!0,opacity:0,blending:At,depthWrite:!1})),f=new ft(new Gn(.014,12),new xe({color:"#ffffff",transparent:!0,opacity:0,blending:At,depthWrite:!1}));f.position.set(c.x,c.y,c.z+.025),this.group.add(l.sprite,d,f),this.labels.push({sp:l,line:d,dot:f})};t("FACIAL MESH v3.1",-1.15,.72,-.35,.55,-1),t("SCANNING",1,.55,.45,.42,1),t("SCANNING",-1.2,.08,-.62,.05,-1),t("STRUCTURAL ANALYSIS",-1.05,-.72,-.25,-.68,-1),t("STRUCTURAL ANALYSIS",1.05,-.6,.35,-.55,1),this.data=[0,1].map(e=>{let i=new ei({font:"500 24px 'JetBrains Mono', monospace",color:"#7fd8ff",width:256,height:40,scale:.06});return i.sprite.position.set(e?1.28:-1.42,e?.42:.6,.2),this.group.add(i.sprite),i}),this.dataT=0}_buildPad(){this.pad=new Rt,this.pad.position.set(0,-1.32,0),this.group.add(this.pad);let t=i=>new xe({color:"#5fd0ff",transparent:!0,opacity:i,side:se,blending:At,depthWrite:!1});for(let[i,s,r]of[[.55,.02,.8],[.72,.008,.5],[.9,.012,.35]]){let a=new ft(new Te(i,i+s,96),t(r));a.rotation.x=-Math.PI/2,a.userData.op=r,this.pad.add(a)}let e=new ft(new ze(.7,.5,.75,48,1,!0),new Bt({uniforms:{uC:this.uni.uC,uOp:{value:0}},transparent:!0,depthWrite:!1,blending:At,side:se,vertexShader:"varying float vY; void main(){ vY = position.y / .75 + .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 uC; uniform float uOp; varying float vY; void main(){ gl_FragColor = vec4(uC, pow(1. - vY, 1.6) * .16 * uOp); }"}));e.position.y=.37,this.beam=e,this.pad.add(e)}setDetail(t){this.cloud.geometry.setDrawRange(0,Math.floor(this.cloud.geometry.attributes.position.count*Math.max(.35,t))),this.dust.geometry.setDrawRange(0,Math.floor(this.dust.geometry.attributes.position.count*Math.max(.25,t)))}update(t,{speaking:e,level:i,state:s,pointer:r,pix:a,color:o,accent:l}){this.t+=t,e&&this.enabled?this.hold=1.3:this.hold=Math.max(0,this.hold-t);let c=this.hold>0?1:0;if(this.appear+=(c-this.appear)*(1-Math.exp(-t*(c?2.6:1.8))),this.group.visible=this.appear>.005,this.vis=this.appear,!this.group.visible)return;o&&this.color.copy(o).lerp(new ct("#9ff4ff"),.45);let h=e?Math.min(1,i*1.8):0;this.jaw+=(h-this.jaw)*(1-Math.exp(-t*(h>this.jaw?22:10)));let u=(r?.x||0)*.38+Math.sin(this.t*.6)*.06,d=(r?.y||0)*.18+(s==="THINKING"?-.12:0)+Math.sin(this.t*.45)*.03;this.look.x+=(u-this.look.x)*(1-Math.exp(-t*2.5)),this.look.y+=(d-this.look.y)*(1-Math.exp(-t*2.5)),this.head.rotation.set(this.look.y,this.look.x,s==="LISTENING"?Math.sin(this.t*.8)*.04:0),this.scanY=Math.sin(this.t*(s==="THINKING"?2.2:.9))*.95;let f=this.uni;f.uTime.value=this.t,f.uAppear.value=this.appear,f.uJaw.value=this.jaw,f.uScan.value=this.scanY,f.uPix.value=a||1,f.uOp.value=.75,this.lineUni.uOp.value=.6;let g=Math.max(0,(this.appear-.55)/.45);for(let x of this.labels)x.sp.sprite.material.opacity=g*.9,x.line.material.opacity=g*.55,x.dot.material.opacity=g;this.dataT-=t,this.dataT<=0&&(this.dataT=.35,this.data.forEach(x=>x.set(Array.from({length:2},()=>(Math.random()*9999|0).toString().padStart(4,"0")).join("  ")))),this.data.forEach(x=>x.sprite.material.opacity=g*.7),this.pad.children.forEach(x=>{x.userData.op!=null&&(x.material.opacity=x.userData.op*this.appear)}),this.pad.children[0].rotation.z+=t*.8,this.pad.children[2].rotation.z-=t*.4,this.beam.material.uniforms.uOp.value=this.appear*(.7+i*.6)}};var Gi={INITIALISING:{c1:"#7fb2ff",c2:"#0a2350",ring:"#7fb2ff",acc:"#7fb2ff",speed:.8,glow:.8},STANDBY:{c1:"#2f62ff",c2:"#040d2a",ring:"#2a55d8",acc:"#2a55d8",speed:.22,glow:.38},LISTENING:{c1:"#00d4ff",c2:"#00324d",ring:"#00e5ff",acc:"#00d4ff",speed:1,glow:1},THINKING:{c1:"#ffb000",c2:"#3a2000",ring:"#ffc640",acc:"#ffb000",speed:2.6,glow:1.1},PROCESSING:{c1:"#ffb000",c2:"#3a2000",ring:"#ffc640",acc:"#ffb000",speed:2.2,glow:1.05},SPEAKING:{c1:"#48ecff",c2:"#00405f",ring:"#ff8a1a",acc:"#48ecff",speed:1.7,glow:1.3},MUTED:{c1:"#ff2a55",c2:"#3a0010",ring:"#ff4d6d",acc:"#ff2a55",speed:.45,glow:.7},TOOL:{c1:"#56f0ff",c2:"#003a55",ring:"#ffb000",acc:"#56f0ff",speed:2.1,glow:1.15},ERROR:{c1:"#ff9f1a",c2:"#3a1a00",ring:"#ff5a2a",acc:"#ff9f1a",speed:.8,glow:.85},OFFLINE:{c1:"#4d6a85",c2:"#0a121a",ring:"#3a5068",acc:"#6f8ba6",speed:.25,glow:.32},LINKING:{c1:"#6aa8ff",c2:"#081d44",ring:"#8fc4ff",acc:"#6aa8ff",speed:1.6,glow:.8},SEARCHING:{c1:"#3dffc8",c2:"#003a33",ring:"#00d4ff",acc:"#3dffc8",speed:2,glow:1.1},READING:{c1:"#8fa2ff",c2:"#0d1650",ring:"#5ff0ff",acc:"#9fb0ff",speed:1.6,glow:1.05},ANALYZING:{c1:"#ffb000",c2:"#3a2000",ring:"#3dffc8",acc:"#ffc640",speed:2.4,glow:1.15},PRESENTING:{c1:"#a8f7ff",c2:"#00405f",ring:"#00ff9c",acc:"#7ff4ff",speed:1.1,glow:1.3}},rf=JSON.parse(JSON.stringify(Gi)),ot=(n,t,e,i,s,r)=>({c1:n,c2:t,ring:e,acc:i,speed:s,glow:r}),En={nebula:{label:"Plasma Nebula \u2014 Blue, Violet & Magenta",css:{bg:"#02010a",bgRgb:"2, 1, 10",surf:"12, 9, 38",input:"#07051c",solid:"#0b0826",text:"#e4ecff",dim:"#8d93d6",faint:"#3b3a7c",onPri:"#05031a",dust:"#a9bcff",sec:"176, 92, 255",nebula:1,acc:{sys:"0, 229, 255",gest:"176, 110, 255",log:"70, 140, 255",file:"255, 80, 205",cmd:"60, 255, 214",research:"60, 255, 214"}},states:{INITIALISING:ot("#6f9bff","#0b0f48","#b07cff","#7fa8ff",.8,.8),STANDBY:ot("#3b2fb0","#07041c","#5a2fb0","#6a5cff",.22,.4),LISTENING:ot("#2f8bff","#0a0f4a","#b05cff","#4fc3ff",1,1),THINKING:ot("#9b6bff","#1a0a4a","#4fc3ff","#b48cff",2.6,1.1),PROCESSING:ot("#9b6bff","#1a0a4a","#4fc3ff","#b48cff",2.2,1.05),SPEAKING:ot("#5fd0ff","#0a1a5a","#ff4fd8","#7fd8ff",1.7,1.3),TOOL:ot("#3ff0ff","#062a4a","#ff4fd8","#3ff0ff",2.1,1.15),LINKING:ot("#7f8bff","#0d0f44","#b07cff","#8f9bff",1.6,.8),SEARCHING:ot("#3dffd6","#033a3a","#9b6bff","#3dffd6",2,1.1),READING:ot("#8fa2ff","#0f1650","#3dffd6","#a0b0ff",1.6,1.05),ANALYZING:ot("#c06bff","#2a0a55","#3ff0ff","#c88cff",2.4,1.15),PRESENTING:ot("#a8f0ff","#0a2a5f","#ff7ae0","#b8f4ff",1.1,1.3)}},classic:{label:"Arc Blue (classic)",css:{},states:{}},ironman:{label:"Iron Man \u2014 Crimson & Gold",css:{bg:"#070201",bgRgb:"7, 2, 1",surf:"26, 8, 4",input:"#120402",solid:"#1a0703",text:"#ffe9cc",dim:"#b98256",faint:"#5a3220",onPri:"#1a0700",dust:"#d2622a"},states:{INITIALISING:ot("#ffb347","#3a1400","#ff6a3d","#ffb347",.8,.8),STANDBY:ot("#9c3a20","#1a0503","#7a2414","#b5502e",.22,.4),LISTENING:ot("#ffc23d","#4a1600","#ff4d2e","#ffc23d",1,1),THINKING:ot("#ff8a2a","#3a0d00","#ffd27a","#ff9a3d",2.6,1.1),PROCESSING:ot("#ff8a2a","#3a0d00","#ffd27a","#ff9a3d",2.2,1.05),SPEAKING:ot("#ffe08a","#5a1a00","#ff3b2e","#ffd56a",1.7,1.3),MUTED:ot("#8f9bb3","#141a26","#5c6680","#c3cbe0",.45,.6),TOOL:ot("#ffd27a","#3a1400","#ff4d2e","#ffd27a",2.1,1.15),LINKING:ot("#ff9f5a","#2a0c00","#ffc23d","#ff9f5a",1.6,.8),SEARCHING:ot("#ffe66b","#3a1a00","#ff7a1a","#ffe66b",2,1.1),READING:ot("#ffb08a","#3a0f05","#ffd27a","#ffc0a0",1.6,1.05),ANALYZING:ot("#ff9a3d","#3a1000","#ffe66b","#ffb347",2.4,1.15),PRESENTING:ot("#fff1b8","#5a2a00","#ffc23d","#fff1b8",1.1,1.3)}},emerald:{label:"Emerald Matrix",css:{bg:"#000704",bgRgb:"0, 7, 4",surf:"2, 22, 14",input:"#00110a",solid:"#03170f",text:"#c9ffe6",dim:"#4fa382",faint:"#1d5740",onPri:"#001a0e",dust:"#2fd08a"},states:{INITIALISING:ot("#7dffc0","#03301c","#7dffc0","#7dffc0",.8,.58),STANDBY:ot("#1f8a5a","#021a10","#1a7a50","#2fae74",.22,.29),LISTENING:ot("#1fd98a","#003322","#00c9a7","#2dffa0",1,.72),THINKING:ot("#d4ff3d","#2a3a00","#ffe066","#d4ff3d",2.6,.79),PROCESSING:ot("#d4ff3d","#2a3a00","#ffe066","#d4ff3d",2.2,.76),SPEAKING:ot("#7dffd0","#004a36","#ffd24a","#7dffd0",1.7,.94),TOOL:ot("#5fffc0","#00402e","#d4ff3d","#5fffc0",2.1,.83),LINKING:ot("#7dd8ff","#06303f","#7dffc0","#7dd8ff",1.6,.58),SEARCHING:ot("#a8ff5a","#1f3a00","#2dffa0","#a8ff5a",2,.79),READING:ot("#5affe6","#003a36","#a8ff5a","#5affe6",1.6,.76),ANALYZING:ot("#e6ff5a","#333a00","#2dffa0","#e6ff5a",2.4,.83),PRESENTING:ot("#d0fff0","#00503a","#2dffa0","#b8ffe6",1.1,.94)}},violet:{label:"Nebula Violet",css:{bg:"#04010a",bgRgb:"4, 1, 10",surf:"16, 6, 30",input:"#0b0316",solid:"#12061f",text:"#eedcff",dim:"#9a7cc0",faint:"#45305f",onPri:"#12001f",dust:"#a46bff"},states:{INITIALISING:ot("#c4a0ff","#1f0a40","#c4a0ff","#c4a0ff",.8,.8),STANDBY:ot("#5a2fa8","#0c041c","#4a2690","#7a4ad0",.22,.4),LISTENING:ot("#b57aff","#2a0a55","#ff5ae0","#c08cff",1,1),THINKING:ot("#ff7ad8","#40083a","#ffb0f0","#ff7ad8",2.6,1.1),PROCESSING:ot("#ff7ad8","#40083a","#ffb0f0","#ff7ad8",2.2,1.05),SPEAKING:ot("#e0c4ff","#3a1066","#ff5ae0","#d8b4ff",1.7,1.3),TOOL:ot("#d0a8ff","#2a0a55","#ff7ad8","#d0a8ff",2.1,1.15),LINKING:ot("#8fb4ff","#0a1a44","#c4a0ff","#8fb4ff",1.6,.8),SEARCHING:ot("#ff9aff","#3a0a40","#b57aff","#ff9aff",2,1.1),READING:ot("#a8c4ff","#0f1a4a","#ff9aff","#b4caff",1.6,1.05),ANALYZING:ot("#ff7ad8","#40083a","#c08cff","#ff8ae0",2.4,1.15),PRESENTING:ot("#f4e6ff","#3a1066","#ff5ae0","#f0dcff",1.1,1.3)}},aurora:{label:"Aurora \u2014 Emerald, Teal & Rose",css:{bg:"#010904",bgRgb:"1, 9, 4",surf:"6, 26, 18",input:"#04150c",solid:"#07201a",text:"#d8ffee",dim:"#63b28f",faint:"#2a5c46",onPri:"#03170e",dust:"#5fffc0",sec:"0, 255, 170",acc:{sys:"0, 255, 170",gest:"60, 255, 140",log:"0, 220, 120",file:"255, 105, 180",cmd:"0, 230, 230",research:"90, 255, 200"}},states:{INITIALISING:ot("#5fffc0","#03301f","#00e6c8","#7dffd0",.8,.8),STANDBY:ot("#1f7a58","#02160e","#1a6a50","#2fae74",.22,.4),LISTENING:ot("#00ffaa","#003325","#3cff9e","#2dffc0",1,1),THINKING:ot("#40ffbe","#03402c","#ff6ad8","#5fffd0",2.6,1.1),PROCESSING:ot("#40ffbe","#03402c","#ff6ad8","#5fffd0",2.2,1.05),SPEAKING:ot("#7dffe0","#00493a","#ff69b4","#a8ffe8",1.7,1.3),TOOL:ot("#00e6c8","#003a38","#5fffc0","#2df0d8",2.1,1.15),LINKING:ot("#6affd8","#06302a","#00ffaa","#8fffe0",1.6,.8),SEARCHING:ot("#3cff9e","#10401f","#00e6c8","#5dffbe",2,1.1),READING:ot("#90ffca","#0a3a26","#00e6ff","#a8ffd8",1.6,1.05),ANALYZING:ot("#ff69b4","#3a0a2e","#00ffaa","#ff8ad0",2.4,1.15),PRESENTING:ot("#d8fff0","#005040","#00ffaa","#b8ffe6",1.1,1.3)}},sunset:{label:"Sunset \u2014 Amber, Coral & Violet",css:{bg:"#0a0210",bgRgb:"10, 2, 16",surf:"30, 8, 26",input:"#170416",solid:"#200621",text:"#ffe6d8",dim:"#c08a7a",faint:"#5f3a4a",onPri:"#1a0310",dust:"#ff9a6a",sec:"255, 94, 120",acc:{sys:"255, 176, 0",gest:"255, 110, 90",log:"255, 94, 158",file:"200, 90, 255",cmd:"255, 200, 87",research:"255, 140, 66"}},states:{INITIALISING:ot("#ffbf6a","#3a1420","#ff8a5a","#ffc88a",.8,.8),STANDBY:ot("#8a4a6a","#1a0518","#6a3a5f","#a05a80",.22,.4),LISTENING:ot("#ffb000","#4a1a00","#ff5e78","#ffc857",1,1),THINKING:ot("#ff6e5a","#4a0f28","#ffd27a","#ff8e7a",2.6,1.1),PROCESSING:ot("#ff6e5a","#4a0f28","#ffd27a","#ff8e7a",2.2,1.05),SPEAKING:ot("#ff8ed0","#5a103a","#ffd27a","#ffa8e0",1.7,1.3),TOOL:ot("#ff9a42","#4a1400","#ff5e9e","#ffb46a",2.1,1.15),LINKING:ot("#c85aff","#2a0a4a","#ff9a6a","#d88aff",1.6,.8),SEARCHING:ot("#ff6eb4","#3a0f2e","#ffc23d","#ff9ad8",2,1.1),READING:ot("#ffab7a","#3a1a20","#ff6eb4","#ffc8a0",1.6,1.05),ANALYZING:ot("#ffd27a","#4a2a00","#c85aff","#ffe6a8",2.4,1.15),PRESENTING:ot("#ffe6d0","#5a2038","#ff8a5a","#ffd8c0",1.1,1.3)}},prism:{label:"Prism \u2014 Full Spectrum",css:{bg:"#02010a",bgRgb:"2, 1, 10",surf:"12, 9, 38",input:"#07051c",solid:"#0b0826",text:"#f0f4ff",dim:"#9398d6",faint:"#3b3a7c",onPri:"#05031a",dust:"#cfe0ff",sec:"140, 80, 255",nebula:1,acc:{sys:"255, 80, 80",gest:"255, 180, 0",log:"50, 220, 80",file:"0, 180, 255",cmd:"140, 80, 255",research:"255, 60, 200"}},states:{INITIALISING:ot("#5ff0ff","#0a2a4a","#ff5ad8","#7ff6ff",.8,.8),STANDBY:ot("#3a5ab0","#071026","#2f8bff","#5a7ad0",.22,.4),LISTENING:ot("#00e5ff","#002a4a","#ff2ad8","#4ff0ff",1,1),THINKING:ot("#ffc800","#3a2a00","#00e5ff","#ffd84a",2.6,1.1),PROCESSING:ot("#d800ff","#2a0a4a","#ffc800","#e84aff",2.2,1.05),SPEAKING:ot("#ff2ad8","#3a0a30","#00ffd0","#ff5ae0",1.7,1.3),TOOL:ot("#00ffd0","#003a3a","#ff2ad8","#3ff0e0",2.1,1.15),LINKING:ot("#7f8bff","#0d1044","#00e5ff","#8f9bff",1.6,.8),SEARCHING:ot("#3dffd6","#033a3a","#ffc800","#3dffd6",2,1.1),READING:ot("#00b4ff","#0a1a4a","#ff5ad8","#4fc3ff",1.6,1.05),ANALYZING:ot("#ff9a00","#3a1a00","#00e5ff","#ffb84a",2.4,1.15),PRESENTING:ot("#ffffff","#1a2a5a","#ffc800","#e8f0ff",1.1,1.3)}}},Hh="nebula",Xx={bg:"#00050a",bgRgb:"0, 5, 10",surf:"2, 16, 26",input:"#000c13",solid:"#03131d",text:"#bdf6ff",dim:"#4f8fa3",faint:"#1d4757",onPri:"#001018",dust:"#3aa8c8",sec:"",nebula:0,acc:{}};function zh(n){return{...Xx,...(En[n]||En[Hh]).css}}function kh(n){let t=En[n]||En[Hh];for(let e of Object.keys(rf))Gi[e]={...rf[e],...t.states[e]||{}}}function Jn(){try{let n=localStorage.getItem("jarvis.theme");if(n&&En[n])return n}catch{}return Hh}kh(Jn());var af=new Set(["THINKING","PROCESSING","TOOL","LINKING","SEARCHING","READING","ANALYZING"]),qx=new Set(["TOOL","SEARCHING","READING"]),Yx=(()=>{try{return Math.min(.5,Number(new URLSearchParams(location.search).get("dtcap"))||.05)}catch{return .05}})(),$x=new ct(1,1,1),jx=new ct("#3dffc8"),Jx=(n,t,e)=>n+(t-n)*e,ni=(n,t,e,i)=>Jx(n,t,1-Math.exp(-e*i)),Bh=class{constructor(t){this.canvas=t,this.state="INITIALISING",this.awake=!0,this.mic=0,this.out=0,this.level=0,this.speed=.8,this.glow=.8,this.time=0,this.burst=0,this.shock=[],this.flash=0,this.inflow=0,this.toolAmt=0,this.rippleT=0,this.systems=[],this.fxFocus=0,this.focus=0,this.ampMode="live",this.quietOut=0,this.useBloom=!0,this.rot={x:.18,y:0,vx:0,vy:0},this.dragging=!1,this.pointer={x:0,y:0},this.col={c1:new ct,c2:new ct,ring:new ct,acc:new ct},this.tgt={c1:new ct,c2:new ct,ring:new ct,acc:new ct},this._applyPalette("INITIALISING",!0);let e=of("jarvis.gfx.safe"),i=this.renderer=new ro({canvas:t,antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio||1,1)),this.gpu="unknown";try{let s=i.getContext(),r=s.getExtension("WEBGL_debug_renderer_info");this.gpu=String(r?s.getParameter(r.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER))||"unknown"}catch{}this.gpuSoftware=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(this.gpu),this.gpuIntegrated=!this.gpuSoftware&&/intel|uhd|iris|hd graphics|radeon\(tm\)|radeon graphics|vega \d|mali|adreno/i.test(this.gpu)&&!/arc\(tm\) a\d|arc a\d/i.test(this.gpu),this.gfxSafe=e,this.contextLost=!1,this.lostFor=0,t.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.contextLost=!0,this.lostFor=0;try{this.onGfxEvent?.("lost")}catch(r){console.error(r)}},!1),t.addEventListener("webglcontextrestored",()=>{this.contextLost=!1;try{this.quality?.degrade(),this.resize(),this.onGfxEvent?.("restored")}catch(s){console.error(s)}},!1),i.setClearColor(1290,1),i.toneMapping=Wr,i.toneMappingExposure=1.05,this.scene=new oo,this.scene.fog=new ao(1290,.035),this.camera=new Ke(42,1,.1,200),this.camera.position.set(0,.35,11.5),this.camZ=11.5,this.root=new Rt,this.scene.add(this.root),this._buildCore(),this._buildRings(),this._buildParticles(),this._buildDust(),this._buildFloor(),this._buildHUDRing(),this._buildShockwaves(),this._buildSatellites(),this._buildLightning(),this._buildDials(),this.avatar=new Vo(this.scene),this.composer=new Do(i),this.composer.addPass(new Lo(this.scene,this.camera)),this.bloom=new or(new Z(512,512),.8,.42,.32),this.composer.addPass(this.bloom),this.composer.addPass(new No),this.quality=new Go((s,r)=>this.applyQuality(s,r),{software:!1,integrated:this.gpuIntegrated,forceLevel:null,initialMode:"ultra"}),this._bindPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.clock=new sr,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_buildCore(){this.uCore={uTime:{value:0},uLevel:{value:0},uGlow:{value:1},uVeins:{value:.4},uDetail:{value:1},uC1:{value:this.col.c1},uC2:{value:this.col.c2}};let t=new Bt({uniforms:this.uCore,transparent:!0,depthWrite:!1,blending:At,vertexShader:Ti+`
        uniform float uTime, uLevel; varying vec3 vN; varying vec3 vV; varying float vNoise; varying vec3 vP;
        void main(){
          vP = position;
          float n  = snoise(normal*1.5 + vec3(uTime*.32));
          float n2 = snoise(normal*4.2 - vec3(uTime*.9));
          float d  = n*(.045 + uLevel*.30) + n2*(.012 + uLevel*.06);
          vec3 p = position + normal*d; vNoise = n;
          vec4 mv = modelViewMatrix*vec4(p,1.);
          vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:Ti+`
        uniform vec3 uC1, uC2; uniform float uGlow, uLevel, uTime, uVeins, uDetail; varying vec3 vN; varying vec3 vV; varying float vNoise; varying vec3 vP;
        void main(){
          float f = pow(1. - max(dot(vN, vV), 0.), 2.4);
          vec3 c = mix(uC2*.5, uC1, f) * (0.12 + f*0.95) * uGlow;
          c += uC1 * smoothstep(.35, .95, vNoise*.5+.5) * (.08 + uLevel*.55) * uGlow;
          // plasma fill: swirling fbm so the ball reads as dense energy, not a hollow shell
          float v1 = 0., v2 = 0.;
          if (uDetail > .5) {                                   // skipped on the "low" graphics level
            vec3 q = vP*1.7; q.y -= uTime*.5;
            float sw = fbm(q + vec3(uTime*.15, 0., -uTime*.1));
            c += mix(uC2, uC1*.8, sw*.5+.5) * smoothstep(-.1, .7, sw) * .14 * uGlow;
            // electric veins crawling over the surface (ridged noise \u2192 thin bright filaments)
            v1 = pow(1. - abs(snoise(vP*2.4 + vec3(0., uTime*.7, uTime*.35))), 16.);
            v2 = pow(1. - abs(snoise(vP*4.6 - vec3(uTime*.9, 0., uTime*.5))), 22.);
          }
          vec3 vein = mix(uC1, vec3(1.), .55) * (v1 + v2*.7) * uVeins * uGlow;
          c += vein;
          gl_FragColor = vec4(c, .12 + f*.6 + (v1 + v2)*.5*uVeins); }`});this.core=new ft(new Ai(1.05,48),t),this.root.add(this.core),this.heartMat=new xe({color:16777215,transparent:!0,opacity:.9,blending:At,depthWrite:!1}),this.heart=new ft(new Si(.22,32,32),this.heartMat),this.root.add(this.heart);let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),this.haloMat=new Bi({map:new Zi(e),color:this.col.c1,transparent:!0,blending:At,depthWrite:!1}),this.halo=new Ji(this.haloMat),this.halo.scale.setScalar(2.6),this.root.add(this.halo),this.shellMat=new xe({color:this.col.c1,wireframe:!0,transparent:!0,opacity:.12,blending:At,depthWrite:!1}),this.shell=new ft(new Ai(1.45,2),this.shellMat),this.root.add(this.shell);let r=new ye(new Ai(1.45,2),new Ei({color:16777215,size:.035,transparent:!0,opacity:.7,blending:At,depthWrite:!1}));this.shellPts=r,this.shell.add(r)}_ringMat(t,e,i){return new Bt({transparent:!0,depthWrite:!1,blending:At,side:se,uniforms:{uTime:{value:0},uSeg:{value:t},uDuty:{value:e},uOp:{value:i},uColor:{value:this.col.ring},uSpin:{value:0}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uSeg, uDuty, uOp, uSpin; uniform vec3 uColor; varying vec2 vP;
        void main(){ float a = atan(vP.y, vP.x)/6.28318 + .5; float s = fract(a*uSeg + uSpin);
          float on = step(uDuty, s); if(on < .5) discard; gl_FragColor = vec4(uColor, uOp*.8); }`})}_buildRings(){this.rings=[];let t=[{r:1.95,w:.035,seg:3,duty:.18,op:.95,tilt:[1.25,0,.2],spd:.18},{r:2.18,w:.012,seg:64,duty:.45,op:.75,tilt:[1.25,0,.2],spd:-.06},{r:2.45,w:.05,seg:5,duty:.55,op:.55,tilt:[1.05,.5,-.3],spd:-.12},{r:2.75,w:.008,seg:1,duty:0,op:.35,tilt:[1.05,.5,-.3],spd:0},{r:1.7,w:.02,seg:12,duty:.3,op:.8,tilt:[.35,1.2,0],spd:.25},{r:3.2,w:.02,seg:2,duty:.7,op:.5,tilt:[1.45,0,0],spd:.05}];for(let e of t){let i=new ft(new Te(e.r,e.r+e.w,256,1),this._ringMat(e.seg,e.duty,e.op)),s=new Rt;s.rotation.set(...e.tilt),s.add(i),this.root.add(s),this.rings.push({mesh:i,pivot:s,spd:e.spd,spin:Math.random()})}}_buildParticles(){let e=new Mt,i=new Float32Array(4200*3),s=new Float32Array(4200*4);for(let a=0;a<4200;a++){let o=Math.random(),l=o<.7?2+Math.pow(Math.random(),1.6)*1.9:1.2+Math.random()*3.6,c=Math.random()*Math.PI*2,h=(Math.random()-.5)*(o<.7?.18:2.8)*(1+l*.08);s.set([l,c,h,.4+Math.random()*.9],a*4)}e.setAttribute("position",new zt(i,3)),e.setAttribute("aData",new zt(s,4)),this.uPart={uTime:{value:0},uSpeed:{value:0},uBurst:{value:0},uLevel:{value:0},uInflow:{value:0},uC1:{value:this.col.c1},uAcc:{value:this.col.ring},uPix:{value:1}};let r=new Bt({uniforms:this.uPart,transparent:!0,depthWrite:!1,blending:At,vertexShader:`attribute vec4 aData; uniform float uTime, uSpeed, uBurst, uLevel, uPix, uInflow; varying float vA; varying float vMix;
        void main(){
          float r = aData.x * (1. + uBurst*1.6) + sin(uTime*1.7 + aData.y*6.)*uLevel*.12;
          float flow = fract(uTime*.32*aData.w + aData.y*.159);                 // THINKING: particles stream inward
          r = mix(r, r*(1. - .62*flow), uInflow);
          float a = aData.y + uSpeed * (.9 / (r*.55)) * aData.w;
          vec3 p = vec3(cos(a)*r, aData.z*(1. + uBurst), sin(a)*r);
          vec4 mv = modelViewMatrix*vec4(p,1.);
          gl_PointSize = (2.2 + aData.w*2.2) * uPix * (7.5 / -mv.z);
          vA = (0.35 + .65*fract(aData.y*13.7)) * (1. - uBurst*.6) * mix(1., smoothstep(.0, .25, 1.-flow)*1.3, uInflow); vMix = fract(aData.y*7.31);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform vec3 uC1, uAcc; varying float vA; varying float vMix;
        void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if(d > .5) discard;
          float s = smoothstep(.5, 0., d); vec3 col = mix(uC1, uAcc, step(.86, vMix));
          gl_FragColor = vec4(col, s*s*vA*.55); }`});this.particles=new ye(e,r),this.particles.frustumCulled=!1,this.particles.rotation.x=.28,this.root.add(this.particles)}_buildDust(){let e=new Float32Array(4200);for(let s=0;s<1400;s++){let r=14+Math.random()*40,a=Math.random()*Math.PI*2,o=Math.acos(2*Math.random()-1);e.set([r*Math.sin(o)*Math.cos(a),r*Math.cos(o)*.6,r*Math.sin(o)*Math.sin(a)],s*3)}let i=new Mt;i.setAttribute("position",new zt(e,3)),this.dust=new ye(i,new Ei({color:3844296,size:.06,transparent:!0,opacity:.45,depthWrite:!1,blending:At})),this.scene.add(this.dust)}_buildSky(){let i=document.createElement("canvas");i.width=768,i.height=384;let s=i.getContext("2d"),r=s.createImageData(768,384),a=r.data,o=new Uint8Array(512);for(let A=0;A<256;A++)o[A]=A;for(let A=255;A>0;A--){let w=Math.random()*(A+1)|0;[o[A],o[w]]=[o[w],o[A]]}for(let A=0;A<256;A++)o[A+256]=o[A];let l=A=>A*A*(3-2*A),c=(A,w)=>{let S=Math.floor(A),E=Math.floor(w),b=A-S,v=w-E,y=(D,U)=>o[o[D&255]+(U&255)&511]/255,T=l(b),N=l(v);return(y(S,E)*(1-T)+y(S+1,E)*T)*(1-N)+(y(S,E+1)*(1-T)+y(S+1,E+1)*T)*N},h=(A,w)=>{let S=0,E=.5,b=1;for(let v=0;v<5;v++)S+=E*c(A*b,w*b),b*=2.02,E*=.5;return S},u=[70,30,170],d=[20,60,255],f=[200,40,160],g=[20,160,200];for(let A=0;A<384;A++){let w=Math.exp(-Math.pow((A/384-.5)/.28,2));for(let S=0;S<768;S++){let E=S/768*8,b=A/384*4,v=h(E,b),y=h(E+5.2,b+1.3),T=h(E*2+9,b*2),N=Math.max(0,v-.42)*2.4*w,D=Math.max(0,T-.55)*2*w,U=(A*768+S)*4,O=y,F=Math.max(0,y-.5)*2;for(let X=0;X<3;X++){let k=u[X]*(1-O)+d[X]*O;a[U+X]=Math.min(255,k*N+f[X]*F*N*.8+g[X]*D*.6)}a[U+3]=255}}s.putImageData(r,0,0);let x=new Zi(i);x.colorSpace=oi,x.wrapS=Nr,this.skyMat=new xe({map:x,side:He,fog:!1,depthWrite:!1,transparent:!0,opacity:0,toneMapped:!1}),this.sky=new ft(new Si(80,48,24),this.skyMat),this.sky.renderOrder=-10;let m=1600,p=new Float32Array(m*3),M=new Float32Array(m*2);for(let A=0;A<m;A++){let w=Math.random()*2-1,S=Math.random()*Math.PI*2,E=76,b=Math.sqrt(1-w*w);p.set([E*b*Math.cos(S),E*w*.9,E*b*Math.sin(S)],A*3),M.set([Math.random()<.07?1:0,Math.random()],A*2)}let _=new Mt;_.setAttribute("position",new zt(p,3)),_.setAttribute("aS",new zt(M,2)),this.uStars={uTime:{value:0},uOp:{value:0},uPix:{value:1}},this.stars=new ye(_,new Bt({uniforms:this.uStars,transparent:!0,depthWrite:!1,blending:At,fog:!1,vertexShader:`attribute vec2 aS; uniform float uTime, uPix; varying float vA; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          float tw = .65 + .35 * sin(uTime * (1. + aS.y * 2.5) + aS.y * 40.);
          gl_PointSize = (aS.x > .5 ? 2.6 : 1.3 + aS.y * .7) * uPix; vA = (aS.x > .5 ? 1. : .45 + aS.y * .4) * tw;
          vC = mix(vec3(.75, .82, 1.), aS.y > .8 ? vec3(1., .75, .95) : vec3(.6, .9, 1.), .5); }`,fragmentShader:`uniform float uOp; varying float vA; varying vec3 vC;
        void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vC, smoothstep(.5, .1, d) * vA * uOp); }`})),this.stars.renderOrder=-9,this.stars.frustumCulled=!1,this.sky.add(this.stars),this.scene.add(this.sky)}_buildFloor(){this.uFloor={uTime:{value:0},uC:{value:this.col.c1},uOp:{value:.5}};let t=new Bt({uniforms:this.uFloor,transparent:!0,depthWrite:!1,blending:At,vertexShader:"varying vec2 vW; void main(){ vW = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uTime, uOp; uniform vec3 uC; varying vec2 vW;
        float line(float x, float w){ float f = abs(fract(x - .5) - .5); return smoothstep(w, 0., f); }
        void main(){ vec2 p = vW*.9; p.y += uTime*.25;
          float g = max(line(p.x, .03), line(p.y, .03));
          float r = length(vW); float fade = smoothstep(18., 2., r);
          float ripple = smoothstep(.15, 0., abs(fract(r*.12 - uTime*.12) - .5))*.6;
          gl_FragColor = vec4(uC, (g*.55 + ripple*.25) * fade * uOp); }`});this.floor=new ft(new ji(60,60,1,1),t),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-3.3,this.scene.add(this.floor)}_buildHUDRing(){let t=[];for(let s=0;s<180;s++){let r=s/180*Math.PI*2,a=s%15===0,o=3.55,l=o+(a?.22:.08);t.push(Math.cos(r)*o,Math.sin(r)*o,0,Math.cos(r)*l,Math.sin(r)*l,0)}let e=new Mt;e.setAttribute("position",new vt(t,3)),this.ticksMat=new De({color:this.col.c1,transparent:!0,opacity:.35,blending:At,depthWrite:!1}),this.ticks=new ue(e,this.ticksMat),this.scene.add(this.ticks);let i=new Te(3.9,3.93,128,1,0,Math.PI*.55);this.arcMat=new xe({color:this.col.ring,transparent:!0,opacity:.7,side:se,blending:At,depthWrite:!1}),this.arc1=new ft(i,this.arcMat),this.arc2=new ft(i,this.arcMat),this.arc2.rotation.z=Math.PI,this.scene.add(this.arc1,this.arc2)}_buildShockwaves(){this.shockPool=[];for(let t=0;t<4;t++){let e=new ft(new Te(.98,1,128),new xe({color:16777215,transparent:!0,opacity:0,side:se,blending:At,depthWrite:!1}));e.visible=!1,this.scene.add(e),this.shockPool.push({m:e,t:1,dur:1,max:6})}}_buildSatellites(){this.sats=new Rt,this.root.add(this.sats);let t=this.haloMat.map;this.satSprites=[0,1,2].map(e=>{let i=new Ji(new Bi({map:t,color:"#ffd27a",transparent:!0,opacity:0,blending:At,depthWrite:!1}));return i.scale.setScalar(.32),this.sats.add(i),i}),this.satTrack=new ft(new Te(1.68,1.7,128),this._ringMat(24,.5,0)),this.satTrack.rotation.x=Math.PI/2,this.sats.add(this.satTrack)}_buildLightning(){this.bolts=new bn(520,{width:2,vertexColors:!0}),this.boltsGlow=new bn(520,{width:6,vertexColors:!0,opacity:.18}),this.boltsGlow.pos=this.bolts.pos,this.boltsGlow.col=this.bolts.col,this.boltsGlow.geom.setPositions(this.bolts.pos),this.boltsGlow.geom.setColors(this.bolts.col),this.root.add(this.boltsGlow.mesh,this.bolts.mesh),this.boltT=0,this.boltAmt=.3}_sparkBolts(t,e){let i=this.bolts,s=this.col.c1,r=this.col.ring,a=0,o=(m,p,M,_)=>{if(a>=i.max)return;let A=1-M*.75,w=1-_*.75,S=(v,y)=>[1-(1-v.r)*y,1-(1-v.g)*y,1-(1-v.b)*y],E=S(M>.6?r:s,M),b=S(_>.6?r:s,_);i.seg(a++,m.x,m.y,m.z,p.x,p.y,p.z,E[0]*A*1.4,E[1]*A*1.4,E[2]*A*1.4,b[0]*w*1.4,b[1]*w*1.4,b[2]*w*1.4)},l=()=>Math.random()*2-1,c=new P,h=new P,u=new P,d=new P,f=(m,p,M,_,A,w)=>{u.copy(m);for(let S=1;S<=M;S++){let E=S/M,b=_*Math.sin(E*Math.PI);if(d.lerpVectors(m,p,E).add(c.set(l()*b,l()*b,l()*b)),o(u,d,A+(w-A)*(S-1)/M,A+(w-A)*E),S>2&&S<M-1&&Math.random()<.18&&a<i.max-8){let v=d.clone().add(c.set(l(),l(),l()).multiplyScalar(e*.45)),y=d.clone();f(y,v,4,_*.6,A+(w-A)*E,1),u.copy(y);continue}u.copy(d)}},g=3+Math.round(t*9);for(let m=0;m<g;m++){h.set(l(),l(),l()).normalize();let p=h.clone().multiplyScalar(e*Math.random()*.2),M=h.clone().applyAxisAngle(c.set(l(),l(),l()).normalize(),l()*.6).multiplyScalar(e*(.85+Math.random()*.3));f(p,M,9,e*.17,0,1)}let x=1+Math.round(t*3);for(let m=0;m<x&&a<i.max-14;m++){let p=new P(l(),l(),l()).normalize(),M=p.clone().add(c.set(l(),l(),l()).multiplyScalar(.8)).normalize();u.copy(p).multiplyScalar(e*1.02);for(let _=1;_<=12;_++){let A=_/12;d.copy(p).lerp(M,A).normalize().multiplyScalar(e*(1.02+Math.random()*.05)).add(c.set(l(),l(),l()).multiplyScalar(e*.035)),o(u,d,.45,.55),u.copy(d)}}i.commit(a),this.boltsGlow.geom.instanceCount=a,this.boltsGlow.geom.attributes.instanceStart.data.needsUpdate=!0,this.boltsGlow.geom.attributes.instanceColorStart.data.needsUpdate=!0}_buildDials(){this.dials=new Rt,this.scene.add(this.dials);let t=(r,a,o,l,c,h,u)=>{let d=new ft(new Te(r,r+a,192,1),this._ringMat(o,l,c));return d.material.uniforms.uColor.value=this.col[u],this.dials.add(d),{m:d,spd:h,baseOp:c}};this.dialRings=[t(1.3,.012,1,0,.55,0,"c1"),t(1.42,.05,3,.14,.75,.1,"ring"),t(1.56,.008,90,.5,.65,-.05,"c1"),t(1.7,.024,2,.6,.6,-.16,"ring"),t(1.84,.006,1,0,.35,0,"c1"),t(2.02,.04,6,.55,.4,.07,"c1")];let e=[];for(let r=0;r<120;r++){let a=r/120*Math.PI*2,o=r%10===0,l=1.86,c=l+(o?.1:.04);e.push(Math.cos(a)*l,Math.sin(a)*l,0,Math.cos(a)*c,Math.sin(a)*c,0)}let i=new Mt;i.setAttribute("position",new vt(e,3)),this.dialTicksMat=new De({color:this.col.c1,transparent:!0,opacity:.5,blending:At,depthWrite:!1}),this.dialTicks=new ue(i,this.dialTicksMat),this.dials.add(this.dialTicks);let s=new Wn;s.moveTo(0,0),s.lineTo(-.05,.09),s.lineTo(.05,.09),s.lineTo(0,0),this.notchMat=new xe({color:this.col.ring,transparent:!0,opacity:.85,blending:At,depthWrite:!1,side:se}),this.notches=new Rt,this.dials.add(this.notches);for(let r=0;r<4;r++){let a=new ft(new xo(s),this.notchMat),o=r*Math.PI/2;a.position.set(Math.cos(o)*2.16,Math.sin(o)*2.16,0),a.rotation.z=o+Math.PI/2,this.notches.add(a)}this.dialSpin=0,this.waveT=0}setState(t){Gi[t]||(t="LISTENING"),!(!this.awake&&t!=="STANDBY")&&(this.state=t,this._applyPalette(t))}setAwake(t){let e=this.awake;this.awake=t,t?e||(this.state="LISTENING",this._applyPalette("LISTENING"),this.wakeBurst()):(this.state="STANDBY",this._applyPalette("STANDBY"))}setLevels(t,e){this.mic=t,this.out=e}wakeBurst(){this.burst=1,this.shockwave(this.col.c1,9,1.4),setTimeout(()=>this.shockwave(this.col.ring,7,1.2),180)}clapPulse(){this.shockwave(new ct("#ffd27a"),5,.8)}gesturePulse(){this.shockwave(new ct("#ffb000"),4,.7)}shockwave(t,e=6,i=1){let s=this.shockPool.find(r=>r.t>=1)||this.shockPool[0];s.t=0,s.dur=i,s.max=e,s.m.visible=!0,s.m.material.color.copy(t instanceof ct?t:new ct(t))}setHand(){}requestPulse(){xt.reduced||this.shockwave(this.col.c1,4.5,.9),this.burst=Math.max(this.burst,.22)}successFlash(){this.flash=1,this.shockwave(new ct("#3dffc8"),3.5,.8)}impact(){this.burst=Math.max(this.burst,.55),this.flash=Math.max(this.flash,.6),this.shockwave(new ct("#bff6ff"),6,.9)}applyQuality(t,e){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pixelRatio)),this.useBloom=e.bloom,this.bloomScale=e.bloomScale||1,this.particles.geometry.setDrawRange(0,Math.floor(4200*e.particles)),this.dust.geometry.setDrawRange(0,Math.floor(1400*Math.max(.4,e.particles))),this.uCore.uDetail.value=t==="low"?0:1,this.lowGfx=t==="low"||t==="minimal",this.fpsCap=e.fpsCap??60,this.avatar&&this.avatar.setDetail(e.particles);try{document.body.dataset.gfx=t}catch{}this.resize()}_applyPalette(t,e=!1){let i=Gi[t]||Gi.LISTENING;if(this.tgt.c1.set(i.c1),this.tgt.c2.set(i.c2),this.tgt.ring.set(i.ring),this.tgt.acc.set(i.acc),this.tgtSpeed=i.speed,this.tgtGlow=i.glow,e){for(let s of["c1","c2","ring","acc"])this.col[s].copy(this.tgt[s]);this.speed=i.speed,this.glow=i.glow}}setTheme(t){kh(t);let e=zh(t);this.nebulaTarget=e.nebula?1:0,e.nebula&&!this.sky&&this._buildSky();try{this.renderer.setClearColor(new ct(e.bg),1)}catch{}try{this.scene.fog&&this.scene.fog.color.set(e.bg)}catch{}try{this.dust&&this.dust.material.color.set(e.dust)}catch{}this._applyPalette(this.awake?this.state:"STANDBY")}accentCSS(){return{hex:"#"+this.col.acc.getHexString(),rgb:[this.col.acc.r,this.col.acc.g,this.col.acc.b].map(t=>Math.round(t*255)).join(",")}}_bindPointer(){let t=null,e=(i,s)=>{try{return this.pointerHook?this.pointerHook(i,s):!1}catch(r){return console.error(r),!1}};this.canvas.addEventListener("contextmenu",i=>i.preventDefault()),this.canvas.addEventListener("pointerdown",i=>{this.canvas.setPointerCapture(i.pointerId),!e("down",i)&&(this.dragging=!0,t=[i.clientX,i.clientY])}),this.canvas.addEventListener("pointerup",i=>{e("up",i),this.dragging=!1,t=null}),this.canvas.addEventListener("pointermove",i=>{this.pointer.x=i.clientX/innerWidth*2-1,this.pointer.y=i.clientY/innerHeight*2-1,!e("move",i)&&this.dragging&&t&&(this.rot.vy+=(i.clientX-t[0])*.0035,this.rot.vx+=(i.clientY-t[1])*.0025,t=[i.clientX,i.clientY])}),this.canvas.addEventListener("wheel",i=>{e("wheel",i)||(this.camZ=Math.min(17,Math.max(6.5,this.camZ+i.deltaY*.004)))},{passive:!0}),this.canvas.addEventListener("dblclick",()=>{this.camZ=11.5,this.rot.vx=this.rot.vy=0,this.rot.x=.18,this.wakeBurst()})}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloom.resolution.set(t,e);let i=this.renderer.getPixelRatio(),s=this.bloomScale||1;s!==1&&this.bloom.setSize(Math.max(64,Math.round(t*i*s)),Math.max(64,Math.round(e*i*s))),this.camera.aspect=t/e,this.camera.fov=t/e<1.2?50:40,this.camera.updateProjectionMatrix(),nf(t,e);let r=this.renderer.getPixelRatio();this.uPart.uPix.value=r*(e/900),this.pix=r*(e/900)}_loop(t){requestAnimationFrame(this._loop),t=t||performance.now();let e=!this.awake&&this.burst<.01?30:this.fpsCap??60;if(e>0&&this._lastFrame&&t-this._lastFrame<1e3/e-4)return;this._lastFrame=t;let i=this.clock.getDelta();if(this.contextLost){if(this.lostFor+=i,this.lostFor>6&&!this._stuckSent){this._stuckSent=!0;try{this.onGfxEvent?.("stuck")}catch{}}return}let s=Math.min(i,Yx);this.time+=s;let r=this.time;this.quality.pause(!this.awake),this.quality.tick(i);for(let _ of["c1","c2","ring","acc"])this.col[_].lerp(this.tgt[_],1-Math.exp(-3.5*s));this.speed=ni(this.speed,this.tgtSpeed,2.5,s),this.glow=ni(this.glow,this.tgtGlow,2.5,s);let a=this.state==="SPEAKING"?Math.max(this.out,this.mic*.3):this.mic*(this.awake?1:.15);this.state==="SPEAKING"?(this.quietOut=this.out<.015?this.quietOut+s:0,this.ampMode=this.quietOut>.6?"estimated":"live",this.ampMode==="estimated"&&(a=.3+.22*Math.abs(Math.sin(r*7.3)*Math.sin(r*2.1)))):this.ampMode="live",this.level=ni(this.level,Math.min(.85,a*1.2),a>this.level?18:5,s),this.burst=ni(this.burst,0,1.6,s),this.flash=ni(this.flash,0,2.2,s),this.inflow=ni(this.inflow,af.has(this.state)?1:0,3,s),this.toolAmt=ni(this.toolAmt,qx.has(this.state)?1:0,4,s);let o=this.level;this.focus=ni(this.focus,this.fxFocus,4,s),this.avatar.update(s,{speaking:this.state==="SPEAKING"&&this.awake&&!this.wsOpen,level:this.level,state:this.state,pointer:this.pointer,pix:this.pix,color:this.col.c1});let l=this.avatar.vis;this.wsAmt=ni(this.wsAmt||0,this.wsOpen?1:0,3,s);let c=(1-this.focus*.6)*(1-l*.6)*(1-this.wsAmt*.85),h=1-l*.96;this.state==="LISTENING"&&this.awake&&!xt.reduced&&(this.rippleT-=s,this.rippleT<=0&&(this.rippleT=2.6,this.shockwave(this.col.c1,3.2+o*2,1.6))),this.sats.rotation.y+=s*2.4,this.sats.rotation.x=.35,this.satSprites.forEach((_,A)=>{let w=r*3.2+A*2.094;_.position.set(Math.cos(w)*1.69,0,Math.sin(w)*1.69),_.material.opacity=this.toolAmt*.95}),this.satTrack.material.uniforms.uOp.value=this.toolAmt*.6,this.satTrack.material.uniforms.uSpin.value+=s*1.5,this.uPart.uInflow.value=this.inflow,this.uCore.uTime.value=r*(.6+this.speed*.5),this.uCore.uLevel.value=o+this.burst*.4,this.uCore.uGlow.value=this.glow*c*h;let u=this.awake?1:.92+Math.sin(r*1.4)*.05,d=(1+o*.16+this.burst*.25)*u;this.core.scale.setScalar(d),this.heart.scale.setScalar(.7+o*.8+Math.sin(r*3)*.05+this.burst),this.heartMat.opacity=(.22+this.glow*.2)*c*h,this.heartMat.color.copy(this.col.c1).lerp($x,.65).lerp(jx,this.flash*.7),this.heart.scale.multiplyScalar(1+this.flash*.6),this.haloMat.opacity=(.04+this.glow*.06+o*.2)*c*h,this.halo.scale.setScalar(2.3+o*1.2+this.burst*2.5),this.shellMat.opacity=(.04+this.glow*.06+o*.1)*c*h,this.shellPts.material.opacity=.45*c*h,this.shell.rotation.y+=s*.08*this.speed,this.shell.rotation.x+=s*.03*this.speed,this.shell.scale.setScalar(1+this.burst*.6+o*.06);for(let _ of this.rings)_.spin+=s*_.spd*this.speed,_.mesh.material.uniforms.uSpin.value=_.spin,_.mesh.rotation.z+=s*_.spd*.6*this.speed,_.mesh.scale.setScalar(1+this.burst*.35+o*.05),_.mesh.material.uniforms.uOp.value=(_.baseOp??=_.mesh.material.uniforms.uOp.value)*c*.7;let f=af.has(this.state)||this.state==="TOOL"?.35:0;this.boltAmt=ni(this.boltAmt,Math.min(1,(this.awake?.22:.05)+o*1.4+f+this.burst),6,s),this.boltT-=s,this.boltT<=0&&!xt.reduced&&(this._sparkBolts(this.boltAmt*(this.lowGfx?.4:1),1*d),this.boltT=(.12-this.boltAmt*.075)*(this.lowGfx?2:1));let g=.75+Math.random()*.25;this.bolts.mat.opacity=(.25+this.boltAmt*.75)*c*h*g*(this.awake?1:.4),this.boltsGlow.mat.opacity=this.lowGfx?0:this.bolts.mat.opacity*.22,this.uCore.uVeins.value=(.25+this.boltAmt*.9)*(this.awake?1:.3);let x=this.state==="TOOL"?5:f?2.2:this.state==="SPEAKING"?1.4:1;this.dialSpin+=s*x,this.dialRings.forEach((_,A)=>{_.m.rotation.z+=s*_.spd*x,_.m.material.uniforms.uOp.value=_.baseOp*c*(this.awake?1:.35)*(.85+o*.4)}),this.dials.scale.setScalar(1+o*.06+this.burst*.3),this.dialTicks.rotation.z-=s*.03*x,this.dialTicksMat.opacity=(.3+this.glow*.25)*c,this.notches.rotation.z+=s*.22*x,this.notchMat.opacity=(.5+o*.5)*c*(this.awake?1:.3),f&&this.awake&&!xt.reduced&&(this.waveT-=s,this.waveT<=0&&(this.waveT=.85,this.shockwave(this.col.ring,3+o*2,1.1))),this.uPart.uTime.value=r,this.uPart.uSpeed.value+=s*this.speed*.6,this.uPart.uBurst.value=this.burst,this.uPart.uLevel.value=o,this.tickAng=(this.tickAng||0)-s*.04*this.speed,this.arcAng=(this.arcAng||0)+s*.35*this.speed,this.ticksMat.opacity=.18+this.glow*.18,this.arcMat.opacity=.25+this.glow*.4,this.uFloor.uTime.value=r*(.4+this.speed*.4),this.uFloor.uOp.value=.12+this.glow*.16,this.dust.rotation.y+=s*.01,this.sky&&(this.skyMat.opacity=ni(this.skyMat.opacity,(this.nebulaTarget||0)*(this.awake?.85:.35),1.5,s),this.sky.visible=this.skyMat.opacity>.01,this.uStars.uOp.value=Math.min(1,this.skyMat.opacity*1.2),this.uStars.uTime.value+=s,this.uStars.uPix.value=this.renderer.getPixelRatio(),this.sky.rotation.y+=s*.004);for(let _ of this.shockPool){if(_.t>=1){_.m.visible=!1;continue}_.t=Math.min(1,_.t+s/_.dur);let A=1-Math.pow(1-_.t,3);_.m.scale.setScalar(.5+A*_.max),_.m.material.opacity=(1-_.t)*.85,_.m.quaternion.copy(this.camera.quaternion)}this.rot.vy*=Math.exp(-2.2*s),this.rot.vx*=Math.exp(-2.2*s),this.rot.y+=this.rot.vy*s*4+s*.05*this.speed,this.rot.x=Math.max(-.9,Math.min(.9,this.rot.x+this.rot.vx*s*4)),this.rot.x=ni(this.rot.x,.18,this.dragging?0:.6,s),this.root.rotation.set(this.rot.x,this.rot.y,0);let m=xt.reduced?0:1,p=(Math.sin(r*.13)*.35+this.pointer.x*.35)*m,M=.35+(Math.sin(r*.17)*.15-this.pointer.y*.2)*m;this.camera.position.x=ni(this.camera.position.x,p,1.5,s),this.camera.position.y=ni(this.camera.position.y,M,1.5,s),this.camera.position.z=ni(this.camera.position.z,this.camZ-this.burst*1.2,3,s),this.camera.lookAt(0,-.55,0),this.ticks.quaternion.copy(this.camera.quaternion),this.ticks.rotateZ(this.tickAng),this.arc1.quaternion.copy(this.camera.quaternion),this.arc1.rotateZ(this.arcAng),this.arc2.quaternion.copy(this.camera.quaternion),this.arc2.rotateZ(this.arcAng+Math.PI);for(let _ of this.systems)if(!_._dead)try{_.update(s,r,this.pix||1)}catch(A){_._dead=!0,console.error("[scene] system disabled:",A)}this.bloom.strength=(.45+this.glow*.3*c+o*.3+this.burst*.5+this.flash*.4)*xt.glow*(1-this.focus*.15)*(1-this.avatar.vis*.45)*(1-(this.wsAmt||0)*.4),this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.onFrame&&this.onFrame(this)}};function of(n){try{return sessionStorage.getItem(n)==="1"}catch{return!1}}function lf(n){try{if(of("jarvis.gfx.2d"))throw new Error("3D switched off after repeated graphics-card resets");return new Bh(n)}catch(t){console.error("WebGL unavailable \u2014 using 2D fallback:",t&&t.message);let e=n.getContext("2d"),i={state:"LISTENING",awake:!0,level:0,time:0,mic:0,out:0,onFrame:null,renderer:{capabilities:{isWebGL2:!1}}},s=Gi.LISTENING.acc,r=Object.assign(i,{setState(o){Gi[o]&&(i.state=o,s=Gi[o].acc)},setTheme(o){kh(o),s=Gi[i.awake?i.state:"STANDBY"].acc},setAwake(o){i.awake=o,s=o?Gi.LISTENING.acc:Gi.STANDBY.acc},setLevels(o,l){i.mic=o,i.out=l},setHand(){},wakeBurst(){},clapPulse(){},gesturePulse(){},shockwave(){},requestPulse(){},successFlash(){},impact(){},systems:[],ampMode:"live",fallback2d:!0,accentCSS(){let o=new ct(s);return{hex:s,rgb:[o.r,o.g,o.b].map(l=>Math.round(l*255)).join(",")}}}),a=()=>{requestAnimationFrame(a),i.time+=1/60;let o=i.state==="SPEAKING"?i.out:i.mic;i.level+=(o-i.level)*.2;let l=n.width=innerWidth,c=n.height=innerHeight;e.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--bg")||"#00050a",e.fillRect(0,0,l,c);let h=Math.min(l,c)*(.16+i.level*.04),u=l/2,d=c*.44,f=e.createRadialGradient(u,d,0,u,d,h*2.2);f.addColorStop(0,"#ffffff"),f.addColorStop(.18,s),f.addColorStop(1,"transparent"),e.fillStyle=f,e.beginPath(),e.arc(u,d,h*2.2,0,7),e.fill(),e.strokeStyle=s,e.lineWidth=2;for(let g=0;g<3;g++)e.beginPath(),e.arc(u,d,h*(1.4+g*.35),i.time*(g+1)*.6,i.time*(g+1)*.6+2),e.stroke();i.onFrame&&i.onFrame(i)};return requestAnimationFrame(a),r}}var Zx={schema:2,voice:"Charon",start_in_standby:!1,hide_window_on_sleep:!0,greet_on_wake:!0,clap:{enabled:!0,sensitivity:.55,claps_to_wake:2,double_clap_sleeps:!1},gestures:{enabled:!0,camera_consent:!0,camera_index:null,show_preview:!0,active_in_standby:!1,hold_seconds:.7,air_mouse_speed:1.5,mapping:{open_palm:"wake_or_unmute",fist:"none",thumbs_up:"play_pause",thumbs_down:"stop_speaking",peace:"cycle_panel",three:"toggle_air_mouse",rock:"look_at_screen",point:"none",swipe_left:"prev_track",swipe_right:"next_track",swipe_up:"volume_up",swipe_down:"volume_down"}},holo:{enabled:!0,orb:!0,shield:!0,blast:!0,panel:!0,wireframe:!0,portal:!0,objects:!0,laser:!0,particle_density:1,glow:1,speed:1,quality:(()=>{try{return new URLSearchParams(location.search).get("gfx")}catch{return null}})()||"ultra",sensitivity:.5,reduced_motion:!1,blast_cooldown:1.6,panel_offset:1},llm:{provider:"auto",gemini_model:"gemini-2.5-flash-lite"}},Kx=[[-.3,1,0],[-.08,1.05,0],[.14,1,0],[.34,.9,0]],Qx=[[.45,.28,.24],[.5,.3,.25],[.46,.28,.23],[.36,.22,.2]];function ty({cx:n=.5,cy:t=.55,size:e=.16,pitch:i=0,roll:s=0,curl:r=[0,0,0,0],thumb:a="out",pinch:o=!1,mirror:l=!1}={}){let c=[[0,0,0],[-.25,.15,.05]],h=a==="out"?[[-.45,.35,.08],[-.62,.52,.1],[-.76,.68,.1]]:a==="up"?[[-.42,.45,.25],[-.45,.75,.3],[-.46,1,.3]]:[[-.35,.4,.2],[-.25,.55,.3],[-.12,.62,.32]];if(c.push(...h),Kx.forEach((x,m)=>{c.push(x);let[p,M,_]=x,A=o&&m===0?.45:r[m];Qx[m].forEach((w,S)=>{let E=A*(S+1)*1.15;M+=Math.cos(E)*w,_+=Math.sin(E)*w,c.push([p,M,_])})}),o){let x=c[8];c[4]=[x[0]-.02,x[1]-.03,x[2]],c[3]=[x[0]-.2,x[1]-.2,x[2]-.05]}let u=Math.cos(i),d=Math.sin(i),f=Math.cos(s),g=Math.sin(s);return c.map(([x,m,p])=>{l&&(x=-x);let M=m*u-p*d,_=m*d+p*u,A=x*f-M*g,w=x*g+M*f;return[n+A*e,t-w*e*4/3,-_*e]})}var ey=n=>Math.hypot(n[4][0]-n[8][0],n[4][1]-n[8][1])/(Math.hypot(n[0][0]-n[9][0],n[0][1]-n[9][1])+1e-6);function Vi(n,t,e="Right"){let i=ty(n);return{lm:i,pose:t,side:e,score:.97,pinchRatio:ey(i)}}var iy=[1,1,1,1],ny=[0,1,1,1],Gh={orb:n=>[Vi({cx:.3+Math.sin(n*.5)*.04,cy:.6,size:.17,pitch:-.25},"open_palm")],fist:n=>n<1.6?[Vi({cx:.3,cy:.6,size:.17,pitch:-.25},"open_palm")]:[Vi({cx:.3,cy:.6,size:.17,curl:iy,thumb:"in"},"fist")],shield:n=>{let t=n<.9?0:Math.min(1,(n-.9)/.2);return[Vi({cx:.7,cy:.6,size:.15+t*.06},"open_palm")]},panel:n=>[Vi({cx:.68,cy:.74,size:.15,pitch:-1.45},"open_palm")],blast:n=>{let t=n<1.4?0:Math.min(1,(n-1.4)/.22);return[Vi({cx:.36,cy:.62,size:.15+t*.07,pitch:-.2},"open_palm")]},laser:n=>{let t=n*3.1;return[Vi({cx:.5+Math.cos(t)*.13,cy:.5+Math.sin(t)*.17,size:.15,curl:ny,thumb:"in"},"point")]},pinch:n=>[Vi({cx:.29+Math.min(1,Math.max(0,(n-2)/2))*.16,cy:.42,size:.15,pinch:n>1.2,roll:n>4?-(n-4)*.5:0},n>1.2?"unknown":"open_palm")],two:n=>[Vi({cx:.3,cy:.58,size:.16},"open_palm","Left"),Vi({cx:.7,cy:.58,size:.16,mirror:!0},"open_palm","Right")],wire:n=>[Vi({cx:.45+Math.sin(n)*.1,cy:.55,size:.17,curl:[0,0,Math.max(0,Math.sin(n*2)),Math.max(0,Math.sin(n*2))],roll:Math.sin(n*.7)*.3},"open_palm")]},$r=[["orb",4],["fist",3.5],["shield",3.5],["blast",3],["panel",3.5],["laser",4.5],["two",3]];function cf(n){let t=new URLSearchParams(location.search),e=t.get("demo")||"",i=t.get("holo")||"tour",s=JSON.parse(JSON.stringify(Zx)),r=!1,a=e!=="asleep",o=!0,l=!1,c=(p,M={})=>n.onEvent(p,JSON.stringify(M));setTimeout(()=>{if(n.onSettings(s),c("platform",{os:"Windows"}),c("link",{online:!0}),c("gestures",{enabled:!0,consent:!0}),c("camera",{state:i==="off"?"off":"live"}),!a){c("asleep");return}n.onState("LISTENING"),n.addLog("sys","SYS: JARVIS online. (browser demo \u2014 synthetic hand data, no Python bridge)"),n.addLog("you","You: What's the weather like in Chandigarh?"),n.addLog("ai","Jarvis: 31 degrees and clear skies in Chandigarh, sir. Light breeze from the north-west."),n.addLog("gesture","GESTURE: \u270C two-finger \u2192 switch panel"),e==="setup"&&c("setup",{has_gemini:!1,has_openrouter:!1,os:"windows",detected:"windows"}),e==="settings"&&document.querySelector("#b-settings").click(),e==="holo"&&document.querySelector("#b-holo").click();let p=window.__jarvis.holo;p&&i==="objects"&&["globe","brain","robot","core","arch"].forEach((M,_)=>setTimeout(()=>p.spawn(M),_*250)),p&&i==="pinch"&&p.spawn("globe"),p&&i==="portal"&&setTimeout(()=>p.portal.openPortal(),400),t.get("module")&&window.__jarvis.HX?.setModule(t.get("module")),t.get("tool")&&(n.onState("TOOL"),c("tool",{name:"web_search",phase:"start"}))},300);let h={cpu:22,mem:48,net:.4,gpu:31,tmp:54},u=()=>{for(let p in h)h[p]=Math.max(1,Math.min(p==="net"?9:98,h[p]+(Math.random()-.5)*(p==="net"?.8:9)));n.onMetrics({...h,uptime:3600*5+performance.now()/1e3,procs:287})};for(let p=0;p<40;p++)u();setInterval(u,1500);let d=[["LISTENING",2600],["THINKING",1400],["SPEAKING",4200,"Sir, I've opened Spotify and queued your focus playlist. Shall I dim the lights as well?"],["LISTENING",3e3]],f=0,g=0,x=()=>{if(!a||e==="quiet"||i!=="tour"&&i!=="off"||t.get("tool"))return setTimeout(x,1e3);let[p,M,_]=d[f++%d.length];if(r||n.onState(p),_){let A=_.split(" "),w=0,S=setInterval(()=>{w++,n.onCaption("jarvis",A.slice(0,w).join(" ")),w>=A.length&&clearInterval(S)},M/A.length/1.2);g=performance.now()+M}setTimeout(x,M)};setTimeout(x,1500);let m=performance.now();return setInterval(()=>{let p=(performance.now()-m)/1e3,_=performance.now()<g&&!r?Math.max(0,.35+.35*Math.sin(p*13)*Math.sin(p*3.1)+Math.random()*.2):0,A=a&&!r?.05+Math.max(0,Math.sin(p*2.1))*.1*Math.random():0;n.setLevels(A,_);let w=[];if(o&&a&&i!=="off"&&i!=="objects"&&i!=="portal")if(i==="tour"){let E=$r.reduce((y,[,T])=>y+T,0),b=(p-1)%E,v=0;for(;v<$r.length-1&&b>$r[v][1];)b-=$r[v][1],v++;p>1&&(w=Gh[$r[v][0]](b))}else Gh[i]&&(w=Gh[i](Math.max(0,p-1)));let S=w[0];n.onHand(S?{present:!0,hands:w,lm:S.lm,pose:S.pose,hold:0,pinch:S.pinchRatio<.3,pinchRatio:S.pinchRatio,air:l,fps:30,palm:[(S.lm[0][0]+S.lm[9][0])/2,(S.lm[0][1]+S.lm[9][1])/2]}:{present:!1,fps:30,hands:[]})},33),n.S.camLive=!0,document.body.classList.add("cam-live"),{handle(p,M){switch(p){case"sendText":n.addLog("you","You: "+M[0]),setTimeout(()=>n.addLog("ai","Jarvis: (demo) Connect me through main.py and I'll actually do that, sir."),700);break;case"toggleMute":r=!r,c("mute",{muted:r}),n.onState(r?"MUTED":"LISTENING");break;case"sleep":a=!1,c("asleep");break;case"wake":a=!0,c("awake"),c("clap",{count:2,action:"wake"});break;case"toggleGestures":o=!o,s.gestures.enabled=o,n.onSettings(s),c("gestures",{enabled:o,consent:!0}),c("camera",{state:o?"live":"off"}),document.body.classList.toggle("cam-live",o);break;case"toggleAirMouse":l=!l,c("air_mouse",{on:l});break;case"stopSpeaking":g=0,n.onState("LISTENING"),n.onCaption("jarvis","");break;case"saveSettings":{let _=JSON.parse(M[0]);for(let A in _)s[A]=typeof _[A]=="object"&&_[A]&&!Array.isArray(_[A])?{...s[A],..._[A]}:_[A];n.onSettings(s);break}case"saveSetup":c("setup_done");break;case"setCameraConsent":s.gestures.camera_consent=!!M[0],n.onSettings(s);break;case"clearFile":n.onFileInfo("");break;case"toggleFullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();break;case"openUrl":window.open(M[0],"_blank");break;case"startResearch":case"retrySource":case"reanalyze":case"saveReport":c("toast",{icon:"\u2315",title:"BACKEND REQUIRED",sub:"run python main.py \u2014 the browser preview can't search the web"});break;case"researchHistory":c("research_history",{items:[]});break}}}}var Vh=4/3,Wo=class{constructor(t,e=6){this.camera=t,this.D=e,this.group=new Rt,this.group.name="handSpace",t.add(this.group),this.w=1,this.h=1,this.s=1,this.sw=innerWidth,this.sh=innerHeight}resize(){let t=this.camera;this.h=2*this.D*Math.tan(gi.degToRad(t.fov/2)),this.w=this.h*t.aspect,this.s=Math.max(this.w,this.h*Vh),this.sw=innerWidth,this.sh=innerHeight}toLocal(t,e,i=0,s=new P){return s.set((t-.5)*this.s,-(e-.5)*this.s/Vh,-this.D-i*this.s*.6)}toScreen(t,e){let i=this.sw/this.w;return{x:this.sw/2+(t-.5)*this.s*i,y:this.sh/2+(e-.5)*this.s/Vh*i}}screenToLocal(t,e,i=new P){let s=this.w/this.sw;return i.set((t-this.sw/2)*s,-(e-this.sh/2)*s,-this.D)}unitsToNorm(t){return t/this.s}},Xo=class{constructor(t){this.id=t,this.side="Unknown",this.lm=Array.from({length:21},()=>new P),this.raw=Array.from({length:21},()=>new P),this.present=!1,this.age=0,this.lostFor=0,this.seen=0,this.score=0,this.pose="none",this.poseFrames=0,this.prevPose="none",this.pinchRatio=1,this.pinch=!1,this.palm=new Z,this.palmPrev=new Z,this.vel=new Z,this.size=.15,this.sizeHist=[],this.normal=new P(0,0,1),this.facing=0,this.upness=0,this.roll=0,this.rollPrev=0,this.openness=0,this.confidence=0,this.speed=0,this.tipHist=[]}ingest(t,e,i){let s=!this.present||this.lostFor>.4;this.present=!0,this.lostFor=0,this.seen++,this.side=t.side||this.side,this.score=t.score??1,this.pinchRatio=t.pinchRatio??this.pinchRatio,t.pose===this.pose?this.poseFrames++:(this.prevPose=this.pose,this.pose=t.pose,this.poseFrames=1);for(let p=0;p<21;p++){let M=t.lm[p];this.raw[p].set(M[0],M[1],M[2]||0)}let r=s?1:Xt(this.raw[9].distanceTo(this.lm[9])*40,.25,1),a=s?1:1-Math.exp(-e*(14+40*r));for(let p=0;p<21;p++)this.lm[p].lerp(this.raw[p],a);let o=this.lm;if(this.palmPrev.copy(this.palm),this.palm.set((o[0].x+o[5].x+o[9].x+o[13].x+o[17].x)/5,(o[0].y+o[5].y+o[9].y+o[13].y+o[17].y)/5),!s&&e>0){let p=this.palm.clone().sub(this.palmPrev).divideScalar(e);this.vel.lerp(p,.35),this.speed=this.vel.length()}else this.vel.set(0,0),this.speed=0;for(this.size=Math.hypot(o[0].x-o[9].x,o[0].y-o[9].y)*.6+Math.hypot(o[5].x-o[17].x,o[5].y-o[17].y)*.4,this.sizeHist.push([i,this.size]);this.sizeHist.length&&i-this.sizeHist[0][0]>.6;)this.sizeHist.shift();let l=o[5].clone().sub(o[0]),c=o[17].clone().sub(o[0]);l.y*=.75,c.y*=.75;let h=l.cross(c);h.lengthSq()>1e-9&&h.normalize(),this.normal.lerp(h,s?1:.3).normalize(),this.facing=Math.abs(this.normal.z),this.upness=Math.abs(this.normal.y);let u=Math.atan2(o[17].y-o[5].y,o[17].x-o[5].x);for(;u-this.roll>Math.PI;)u-=2*Math.PI;for(;u-this.roll<-Math.PI;)u+=2*Math.PI;this.rollPrev=this.roll,this.roll=s?u:this.roll+(u-this.roll)*.5;let d=0;for(let p of[4,8,12,16,20])d+=Math.hypot(o[p].x-this.palm.x,(o[p].y-this.palm.y)*.75);let f=d/5/Math.max(1e-4,this.size);this.spread=s?Xt((f-.3)/.7):Ce(this.spread??0,Xt((f-.3)/.7),10,e);let g=this.pose==="open_palm"||this.pose==="four"?1:0;this.openness=Ce(this.openness,g,10,e),this.indexOut=Math.hypot(o[8].x-this.palm.x,(o[8].y-this.palm.y)*.75)/Math.max(1e-4,this.size);let x=this.pose==="fist"||this.indexOut<.42;!this.pinch&&this.pinchRatio<.24&&this.indexOut>.52&&this.pose!=="fist"?this.pinch=!0:this.pinch&&(this.pinchRatio>.36||x)&&(this.pinch=!1);let m=Xt(this.seen/8)*Xt(1.4-this.speed*.8,.3,1);this.confidence=Ce(this.confidence,Xt(this.score)*m,6,e),this.age+=e}lose(t){this.lostFor+=t,this.lostFor>.25&&(this.present=!1,this.seen=0,this.pinch=!1,this.tipHist.length=0),this.confidence=Ce(this.confidence,0,6,t),this.openness=Ce(this.openness,0,4,t)}growth(t=.25){let e=this.sizeHist;if(e.length<3)return 1;let i=e[e.length-1][0],s=e.length-1;for(;s>0&&i-e[s-1][0]<=t;)s--;return e[e.length-1][1]/Math.max(1e-4,e[s][1])}get pinchPoint(){return{x:(this.lm[4].x+this.lm[8].x)/2,y:(this.lm[4].y+this.lm[8].y)/2,z:(this.lm[4].z+this.lm[8].z)/2}}},qo=class{constructor(){this.tracks=[new Xo(0),new Xo(1)],this.t=0}update(t,e){this.t+=e;let i=new Set;for(let s of t||[]){if(!s||!s.lm||s.lm.length<21)continue;let r=null,a=1e9;for(let o of this.tracks){if(i.has(o))continue;let l=(s.lm[0][0]+s.lm[9][0])/2,c=(s.lm[0][1]+s.lm[9][1])/2,h=o.present?Math.hypot(o.palm.x-l,o.palm.y-c):5;o.present&&s.side&&s.side!=="Unknown"&&o.side===s.side&&(h-=.5),h<a&&(a=h,r=o)}r&&(i.add(r),r.ingest(s,e,this.t))}for(let s of this.tracks)i.has(s)||s.lose(e);return this.tracks}get present(){return this.tracks.filter(t=>t.present)}};var Yo=class{constructor(t){this.sys=t,this.state="IDLE",this.perHand=[0,1].map(()=>({shieldT:0,panelT:0,shieldOn:!1,panelOn:!1,offT:0,laserOn:!1,laserFrames:0,lastBlast:-99,pushAt:-99,charge:0})),this.bothT=0,this.lastWorkspace=-99,this.lastPortal=-99,this.grab=null,this.twoScale=null,this.t=0}get cfg(){return this.sys.settings}get sens(){return Xt(this.cfg.sensitivity??.5)}update(t,e){this.t+=e;let i=this.sens,s=this.cfg,r=this.sys,a=t.filter(d=>d.present&&d.confidence>.35),o={hands:a,orb:[],shield:null,panel:null,laser:null,labels:[]};a.length||(this.state="IDLE",this._endGrab(),this.bothT=0);let l=Mn(.6,.3,i),c=Mn(.6,.3,i),h=Mn(1.32,1.14,i),u=Mn(.18,.32,i);for(let d of t){let f=this.perHand[d.id];if(!d.present||d.confidence<=.35){f.shieldT=f.panelT=0,f.laserFrames=0,(f.shieldOn||f.panelOn)&&(f.offT+=e,f.offT>.35&&(f.shieldOn=f.panelOn=!1)),f.laserOn=!1,f.charge=Math.max(0,f.charge-e*3);continue}let g=!!r.workspace?.open,x=d.openness>.55&&!g,m=d.pose==="fist"&&!g,p=d.facing>.72,M=d.upness>.55&&d.facing<.65;s.orb&&(x||m&&d.prevPose==="open_palm"||m&&f.orbRecent>0)?(f.orbRecent=x?1.2:(f.orbRecent||0)-e,o.orb.push({track:d,compress:m?1:0,charge:f.charge})):f.orbRecent=Math.max(0,(f.orbRecent||0)-e),s.panel&&x&&M?f.panelT+=e:f.panelT=Math.max(0,f.panelT-e*2),!f.panelOn&&f.panelT>=c&&(f.panelOn=!0,r.emit("panel",{on:!0})),f.panelOn&&!(x&&d.upness>.4)&&(f.panelOn=!1,r.emit("panel",{on:!1})),f.panelOn&&!o.panel&&(o.panel={track:d});let _=d.growth(.28);f.charge=Xt(f.charge+(x&&_>1.04?(_-1)*e*18:-e*2.5));let A=s.blast_cooldown??1.6,w=x&&_>=h&&d.speed<1.4&&d.confidence>.5;w&&(f.pushAt=this.t),s.blast&&w&&this.t-f.lastBlast>A&&(f.lastBlast=this.t,f.charge=0,r.emit("blast",{track:d}));let S=this.t-(f.pushAt??-99)<1.6||f.shieldT>.05;s.shield&&x&&p&&d.speed<u&&!M&&S?f.shieldT+=e:f.shieldT=Math.max(0,f.shieldT-e*2),!f.shieldOn&&f.shieldT>=l&&(f.shieldOn=!0,f.offT=0,r.emit("shield",{on:!0})),f.shieldOn&&(x?f.offT=0:(f.offT+=e,f.offT>.35&&(f.shieldOn=!1,f.shieldT=0,r.emit("shield",{on:!1})))),f.shieldOn&&!o.shield&&(o.shield={track:d,build:Xt(f.shieldT/l)});let E=d.pose==="point";if(f.laserFrames=E?f.laserFrames+1:0,f.laserOn=s.laser&&f.laserFrames>=3&&!d.pinch,f.laserOn&&!o.laser){let b=r.space.toScreen(d.lm[8].x,d.lm[8].y);for(o.laser={track:d,x:b.x,y:b.y},d.tipHist.push([this.t,b.x,b.y]);d.tipHist.length&&this.t-d.tipHist[0][0]>2.2;)d.tipHist.shift();s.portal&&this.t-this.lastPortal>2.5&&this._isCircle(d.tipHist)&&(this.lastPortal=this.t,d.tipHist.length=0,r.emit("portal",{x:b.x,y:b.y}))}else E||(d.tipHist.length=0);o.labels.push(d)}return a.length===2&&a.every(d=>d.openness>.6&&d.speed<.45&&!d.pinch)?this.bothT+=e:this.bothT=0,this.bothT>Mn(1.2,.6,i)&&this.t-this.lastWorkspace>2.5&&(this.lastWorkspace=this.t,this.bothT=0,r.emit("workspace",{})),s.objects&&!r.airMouse?this._grabLogic(a):this._endGrab(),this.state=this.grab?"GRAB":o.shield?"SHIELD":o.panel?"PANEL":o.laser?"LASER":o.orb.length?"ORB":a.length?"TRACKING":"IDLE",o}_grabLogic(t){let e=this.sys,i=e.objects,s=t.filter(u=>u.pinch);if(s.length===2&&i.selected){let u=Math.hypot(s[0].palm.x-s[1].palm.x,s[0].palm.y-s[1].palm.y);this.twoScale||(this.twoScale={d0:Math.max(.05,u),s0:i.selected.scale.x}),i.setScale(i.selected,this.twoScale.s0*(u/this.twoScale.d0));return}this.twoScale=null;let r=s[0];if(!r){this._endGrab();return}let a=r.pinchPoint,o=e.space.toScreen(a.x,a.y);if(!this.grab){let u=i.pick(o.x,o.y);if(!u)return;this.grab={track:r,obj:u,lastRoll:r.roll},i.beginDrag(u,o.x,o.y),e.emit("grab",{name:u.userData.label});return}if(this.grab.track!==r){this._endGrab();return}let l=this.grab,c=l.obj;l.size0??=r.size,l.x0??=o.x,l.y0??=o.y,l.px??=o.x,l.py??=o.y;let h=r.roll-l.lastRoll;if(l.lastRoll=r.roll,c.userData.stage)i.rotateXY(c,(o.x-l.px)*.008,(o.y-l.py)*.008),l.scale0??=c.scale.x,i.setScale(c,l.scale0*Math.pow(l.size0/Math.max(.001,r.size),1.4));else{if(i.drag&&i.drag.obj===c){l.dist0??=i.drag.dist;let u=e.space?.camera,d=Math.tan((u?.fov||40)*Math.PI/180/2),f=Math.max(5,(c.userData.radius||1)*(c.scale?.x||1)/(.5*d));i.drag.dist=Xt(l.dist0*Math.pow(r.size/l.size0,1.3),f,16)}i.dragTo(c,o.x,o.y)}Math.abs(h)<.5&&i.rotateBy(c,-h*1.4),l.px=o.x,l.py=o.y}_endGrab(){this.grab&&(this.sys.objects.endDrag(this.grab.obj),this.sys.emit("release",{})),this.grab=null,this.twoScale=null}_isCircle(t){if(t.length<16)return!1;let e=t[t.length-1][0];for(let i=0;i<=t.length-16&&!(e-t[i][0]<.45);i+=3)if(this._circleFit(t.slice(i)))return!0;return!1}_circleFit(t){let e=0,i=0;for(let u of t)e+=u[1],i+=u[2];e/=t.length,i/=t.length;let s=t.map(u=>Math.hypot(u[1]-e,u[2]-i)),r=s.reduce((u,d)=>u+d,0)/s.length;if(r<45||Math.sqrt(s.reduce((u,d)=>u+(d-r)**2,0)/s.length)/r>Mn(.28,.42,this.sens))return!1;let o=0,l=Math.atan2(t[0][2]-i,t[0][1]-e);for(let u=1;u<t.length;u++){let d=Math.atan2(t[u][2]-i,t[u][1]-e),f=d-l;f>Math.PI&&(f-=2*Math.PI),f<-Math.PI&&(f+=2*Math.PI),o+=f,l=d}let c=Mn(2*Math.PI*.92,2*Math.PI*.78,this.sens),h=Math.hypot(t[0][1]-t[t.length-1][1],t[0][2]-t[t.length-1][2]);return Math.abs(o)>=c&&h<r*.9}};var jr=700,hf=7,Wh=14,Jr=class{constructor(t){this.group=new Rt,this.group.visible=!1,t.add(this.group),this.vis=0,this.open=0,this.compress=0,this.intensity=.6,this.charge=0,this.spawn=0,this.radius=.5,this.t=0,this.arcT=0,this.active=!1,this.pos=new P,this.target=new P,this.uni={uTime:{value:0},uIntensity:{value:1},uCompress:{value:0},uAlpha:{value:0},uC1:{value:new ct("#33d6ff")},uC2:{value:new ct("#0a3cff")}};let e=a=>new Bt({uniforms:{...this.uni,uLayer:{value:a}},transparent:!0,depthWrite:!1,depthTest:!1,blending:At,vertexShader:Ti+`
        uniform float uTime, uLayer, uIntensity; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          vec3 p = position;
          float n = snoise(normal*2.2 + vec3(0., uTime*(.9+uLayer*.6), uTime*.4));
          p += normal * n * (.06 + uLayer*.09) * (0.6 + uIntensity*.6);      // flame-like surface motion
          vP = p; vec4 mv = modelViewMatrix*vec4(p,1.);
          vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:Ti+`
        uniform float uTime, uLayer, uIntensity, uCompress, uAlpha; uniform vec3 uC1, uC2;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){
          float f = pow(1. - max(dot(vN, vV), 0.), 1.6 + uLayer);
          vec3 q = vP*2.4; q.y -= uTime*(1.2+uLayer);                          // rising, swirling plasma
          float swirl = fbm(q + vec3(fbm(q + uTime*.5), 0., fbm(q - uTime*.35)));
          float tendril = smoothstep(.05, .55, swirl) * (1. - smoothstep(.55, 1., swirl));
          float flick = .75 + .25*snoise(vec3(uTime*6., uLayer*7., 0.));
          vec3 col = mix(uC2, uC1, clamp(swirl*1.4 + .3, 0., 1.));
          col = mix(col, vec3(.85,.97,1.), tendril*.55 + uCompress*.35);
          float a = (f*.85 + tendril*(.55 - uLayer*.25)) * flick * (uLayer > .5 ? .55 : 1.);
          gl_FragColor = vec4(col * (1.1 + uIntensity*.9), a * uAlpha); }`});this.inner=new ft(new Ai(1,5),e(0)),this.outer=new ft(new Ai(1.35,4),e(1)),this.core=ve("#ffffff",1,1),this.coreTint=ve("#6fe8ff",1,1),this.scatter=ve("#1f8bff",1,.6),this.group.add(this.scatter,this.outer,this.inner,this.coreTint,this.core);let i=new Mt;i.setAttribute("position",new zt(new Float32Array(hf*Wh*2*3),3)),this.arcMat=new De({color:"#bff6ff",transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1}),this.arcs=new ue(i,this.arcMat),this.arcs.frustumCulled=!1,this.group.add(this.arcs);let s=new Mt,r=new Float32Array(jr*4);for(let a=0;a<jr;a++)r.set([he(1.05,2.1),he(0,Math.PI*2),Math.acos(he(-1,1)),he(.4,1.6)],a*4);s.setAttribute("position",new zt(new Float32Array(jr*3),3)),s.setAttribute("aSeed",new zt(r,4)),this.pUni={uTime:{value:0},uSpawn:{value:0},uAlpha:{value:0},uPix:{value:1},uCompress:{value:0},uR:{value:1}},this.particles=new ye(s,new Bt({uniforms:this.pUni,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,vertexShader:`
        attribute vec4 aSeed; uniform float uTime, uSpawn, uPix, uCompress, uR; varying float vA;
        void main(){
          float r = aSeed.x * mix(1., .55, uCompress);
          float spawnR = mix(4.2 + aSeed.w*2., r, smoothstep(0., 1., uSpawn));   // converge on spawn
          float th = aSeed.y + uTime*aSeed.w*(1.4 + uCompress*2.); float ph = aSeed.z + sin(uTime*.7 + aSeed.y)*.25;
          vec3 p = vec3(sin(ph)*cos(th), cos(ph), sin(ph)*sin(th)) * spawnR * uR;
          vec4 mv = modelViewMatrix*vec4(p,1.);
          gl_PointSize = (2. + aSeed.w*2.6) * uPix * (6. / -mv.z);
          vA = (0.4 + .6*fract(aSeed.y*9.1)) * (1. - smoothstep(1.6, 2.2, aSeed.x)*.5);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:`
        uniform float uAlpha; varying float vA;
        void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
          gl_FragColor = vec4(vec3(.55,.92,1.)*1.4, smoothstep(.5,0.,d)*vA*uAlpha); }`})),this.particles.frustumCulled=!1,this.group.add(this.particles)}follow(t,e,i,s,r,a=null,o=null){this.active=!0,this.target.copy(t);let l=o==null?1:.8+o*.55;this.radius=Xt(e*.3*l,.14,.95),this.compress=i,this.charge=s,this.intensity=r,a!=null&&(this.rollTarget=-a)}release(){this.active=!1}update(t,e){this.t+=t;let i=this.active&&xt.enabled?1:0;if(this.vis=Ce(this.vis,i,i?5:2.5,t),this.spawn=i?Math.min(1,this.spawn+t*1.6):Math.max(0,this.spawn-t*.8),this.vis<.01&&!this.active){this.group.visible=!1,this.spawn=0;return}this.group.visible=!0,(this.pos.lengthSq()===0||this.vis<.05)&&this.pos.copy(this.target),this.pos.lerp(this.target,1-Math.exp(-t*18)),this.group.position.copy(this.pos),this.rollTarget!=null&&(this.roll=(this.roll??this.rollTarget)+(this.rollTarget-(this.roll??this.rollTarget))*(1-Math.exp(-t*12)),this.group.rotation.z=this.roll),this.open=Ce(this.open,1-this.compress,9,t);let s=1-this.open,r=this.radius*(.45+.55*this.open)*(.35+.65*this.spawn)*(1+this.charge*.35),a=xt.glow,o=Xt(this.intensity*(.8+s*.6)+this.charge*1.2,0,2.5);this.inner.scale.setScalar(r),this.outer.scale.setScalar(r),this.uni.uTime.value=this.t*(xt.reduced?.5:1),this.uni.uIntensity.value=o,this.uni.uCompress.value=s,this.uni.uAlpha.value=this.vis*Xt(this.spawn*1.6)*a*.8,this.core.scale.setScalar(r*(.85+s*.5+this.charge)*(.95+.05*Math.sin(this.t*20))),this.core.material.opacity=this.vis*(.75+s*.25)*a,this.coreTint.scale.setScalar(r*1.7),this.coreTint.material.opacity=this.vis*.42*a,this.scatter.scale.setScalar(r*(3+o*.8)),this.scatter.material.opacity=this.vis*(.1+o*.06)*a;let l=Math.floor(jr*Xt(xt.density,.1,1.5)*(xt.quality==="low"?.35:xt.quality==="medium"?.65:1));this.particles.geometry.setDrawRange(0,Math.min(jr,l)),this.pUni.uTime.value=this.t,this.pUni.uSpawn.value=this.spawn,this.pUni.uCompress.value=s,this.pUni.uR.value=r,this.pUni.uPix.value=e,this.pUni.uAlpha.value=this.vis*a,this.arcT-=t,this.arcT<=0&&(this._spark(r),this.arcT=xt.reduced?.25:he(.05,.09)),this.arcMat.opacity=this.vis*(.35+o*.25)*a*(xt.reduced?.5:1)}_spark(t){let e=this.arcs.geometry.attributes.position.array,i=0;for(let s=0;s<hf;s++){let r=he(0,Math.PI*2),a=Math.acos(he(-1,1)),o=t*he(.9,1.45),l=Math.sin(a)*Math.cos(r)*o,c=Math.cos(a)*o,h=Math.sin(a)*Math.sin(r)*o,u=0,d=0,f=0;for(let g=1;g<=Wh;g++){let x=g/Wh,m=t*.18*Math.sin(x*Math.PI),p=l*x+he(-m,m),M=c*x+he(-m,m),_=h*x+he(-m,m);e[i++]=u,e[i++]=d,e[i++]=f,e[i++]=p,e[i++]=M,e[i++]=_,u=p,d=M,f=_}}this.arcs.geometry.attributes.position.needsUpdate=!0}};var $o=new P,uf=new ae,Zr=new P,jo=new P,bs=new P,Jo=class{constructor(t,e,{onImpact:i,onFlash:s}={}){this.world=t,this.camera=e,this.onImpact=i,this.onFlash=s,this.group=new Rt,this.group.visible=!1,t.add(this.group),this.t=-1,this.A=new P,this.B=new P,this.impacted=!1,this.charge=ve("#9ff1ff",1,0),this.chargeRing=new ft(new Te(.9,1,96),new xe({color:"#ff6ad8",transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1,side:se})),this.shock=new ft(new Te(.92,1,128),new xe({color:"#9d8cff",transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1,side:se})),this.impact=new ft(new Te(.9,1,128),new xe({color:"#b48cff",transparent:!0,opacity:0,blending:At,depthWrite:!1,side:se})),this.impactGlow=ve("#bff6ff",1,0),this.bUni={uTime:{value:0},uAlpha:{value:0},uLen:{value:1},uHead:{value:0}},this.beam=new ft(new ji(1,1,64,1),new Bt({uniforms:this.bUni,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,side:se,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ti+`
        uniform float uTime, uAlpha, uLen, uHead; varying vec2 vUv;
        void main(){
          float x = vUv.x; float y = abs(vUv.y - .5)*2.;
          if (x > uHead) discard;                                       // projectile head travelling along the beam
          float n = snoise(vec3(x*uLen*1.6 - uTime*14., y*3., uTime*2.));
          float core = smoothstep(.22, 0., y + n*.05);
          float sheath = smoothstep(1., .1, y) * (.45 + .35*n);
          float headGlow = smoothstep(.12, 0., abs(x - uHead)) * 1.5;
          vec3 col = mix(vec3(.15,.55,1.), vec3(.9,.98,1.), core);
          gl_FragColor = vec4(col*(1.4 + headGlow), (core + sheath*.6 + headGlow*smoothstep(.6,0.,y)) * uAlpha); }`})),this.beam.frustumCulled=!1;let r=5,a=18;this.arcGeo=new Mt,this.arcGeo.setAttribute("position",new zt(new Float32Array(r*a*6),3)),this.arcs=new ue(this.arcGeo,new De({color:"#d8fbff",transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1})),this.arcs.frustumCulled=!1,this.AR=r,this.SEG=a;let o=260;this.NP=o,this.trailSeed=new Float32Array(o*3).map(()=>Math.random()),this.trail=new ye(new Mt().setAttribute("position",new zt(new Float32Array(o*3),3)),new Ei({color:"#9fefff",size:.06,transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1})),this.trail.frustumCulled=!1,this.group.add(this.beam,this.arcs,this.trail,this.charge,this.chargeRing,this.shock,this.impact,this.impactGlow)}get busy(){return this.t>=0&&this.t<1.6}fire(t,e,i){this.A.copy(t),this.B.copy(e),this.t=0,this.impacted=!1,this.screen=i,this.group.visible=!0}update(t){if(this.t<0)return;this.t+=t;let e=this.t,i=xt.glow,s=this.camera;if(e>1.6){this.t=-1,this.group.visible=!1;return}let r=.32,a=Xt(e/r),o=Xt((e-r)/.35),l=1-Xt((e-r-.35)/.9);this.charge.position.copy(this.A),this.charge.scale.setScalar(.4+a*1.4+(e>r?.8*(1-o):0)),this.charge.material.opacity=(e<r?a:l)*i,this.chargeRing.position.copy(this.A),this.chargeRing.quaternion.copy(s.quaternion),this.chargeRing.scale.setScalar(sy(1.6,.25,ii.inCubic(a))),this.chargeRing.material.opacity=e<r?a*.9:0,this.shock.position.copy(this.A),this.shock.quaternion.copy(s.quaternion),this.shock.scale.setScalar(.2+ii.outCubic(o)*2.6),this.shock.material.opacity=e>r?(1-o)*.95*i:0,e>r&&!this._flashed&&(this._flashed=!0,this.onFlash&&!xt.reduced&&this.onFlash(this.screen)),e<=r&&(this._flashed=!1);let c=this.A.distanceTo(this.B);if($o.copy(this.A).add(this.B).multiplyScalar(.5),Zr.copy(this.B).sub(this.A).normalize(),bs.copy(s.position).sub($o),bs.addScaledVector(Zr,-bs.dot(Zr)).normalize(),jo.crossVectors(bs,Zr).normalize(),uf.makeBasis(Zr,jo,bs),this.beam.quaternion.setFromRotationMatrix(uf),this.beam.position.copy($o),this.beam.scale.set(c,.34*(1+(1-l)*.4),1),this.bUni.uTime.value=e,this.bUni.uLen.value=c,this.bUni.uHead.value=ii.outExpo(o)*1.02,this.bUni.uAlpha.value=e>r?l*i:0,e>r){let h=this.arcGeo.attributes.position.array,u=0,d=this.bUni.uHead.value;for(let x=0;x<this.AR;x++){let m=this.A.clone();for(let p=1;p<=this.SEG;p++){let M=p/this.SEG*d,_=.16*Math.sin(M*Math.PI*3+x),A=this.A.clone().lerp(this.B,M).addScaledVector(jo,he(-_,_)).addScaledVector(bs,he(-_,_)*.5);h[u++]=m.x,h[u++]=m.y,h[u++]=m.z,h[u++]=A.x,h[u++]=A.y,h[u++]=A.z,m=A}}this.arcGeo.attributes.position.needsUpdate=!0,this.arcs.material.opacity=l*.8*i*(xt.reduced?.4:1);let f=this.trail.geometry.attributes.position.array,g=this.trailSeed;for(let x=0;x<this.NP;x++){let m=g[x*3]*d,p=(e-r)*(.4+g[x*3+1]),M=$o.copy(this.A).lerp(this.B,m).addScaledVector(jo,(g[x*3+2]-.5)*.5*p).addScaledVector(bs,(g[x*3+1]-.5)*.3*p);f[x*3]=M.x,f[x*3+1]=M.y,f[x*3+2]=M.z}this.trail.geometry.attributes.position.needsUpdate=!0,this.trail.material.opacity=l*.9*i,this.trail.geometry.setDrawRange(0,xt.quality==="low"?80:this.NP)}else this.arcs.material.opacity=0,this.trail.material.opacity=0;if(o>=.95&&!this.impacted&&(this.impacted=!0,this.impactT=0,this.onImpact&&this.onImpact()),this.impacted){this.impactT+=t;let h=Xt(this.impactT/.8);this.impact.position.copy(this.B),this.impact.quaternion.copy(s.quaternion),this.impact.scale.setScalar(.4+ii.outCubic(h)*3.2),this.impact.material.opacity=(1-h)*.9*i,this.impactGlow.position.copy(this.B),this.impactGlow.scale.setScalar(2+h*3),this.impactGlow.material.opacity=(1-h)*.8*i}else this.impact.material.opacity=0,this.impactGlow.material.opacity=0}},sy=(n,t,e)=>n+(t-n)*e,Zo=class{constructor(t){this.group=new Rt,this.group.visible=!1,t.add(this.group),this.on=!1,this.amount=0,this.t=0,this.ripples=[-9,-9,-9],this.ri=0,this.nextRipple=0,this.pos=new P,this.target=new P,this.size=1,this.uni={uTime:{value:0},uAmt:{value:0},uR:{value:[-9,-9,-9]},uGlow:{value:1}};let e=new Si(1,64,32,0,Math.PI*2,0,.95);this.cap=new ft(e,new Bt({uniforms:this.uni,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,side:se,vertexShader:`varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP = position;
        vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix*mv; }`,fragmentShader:`
        uniform float uTime, uAmt, uGlow; uniform float uR[3]; varying vec3 vP; varying vec3 vN; varying vec3 vV;
        float hexDist(vec2 p){ p = abs(p); return max(dot(p, normalize(vec2(1.,1.732))), p.x); }
        vec3 hex(vec2 uv){ vec2 r = vec2(1.,1.732), h = r*.5; vec2 a = mod(uv,r)-h, b = mod(uv-h,r)-h;
          vec2 g = dot(a,a) < dot(b,b) ? a : b; return vec3(.5 - hexDist(g), uv - g); }
        void main(){
          vec2 uv = vP.xz * 7.;                                     // cap faces +Y \u2192 project onto its base plane
          vec3 hx = hex(uv);
          float edge = smoothstep(.06, .0, hx.x);
          float d = length(vP.xz);                                  // distance from the palm (cap centre)
          float rim = smoothstep(.62, .82, d);                      // energy flowing around the boundary
          float flow = smoothstep(.85, 1., sin(atan(vP.z, vP.x)*6. - uTime*3.)) * rim;
          float lines = smoothstep(.96, 1., sin(d*30. - uTime*4.));
          float rip = 0.;
          for (int i = 0; i < 3; i++) { float age = uTime - uR[i]; rip += smoothstep(.08, 0., abs(d - age*.9)) * exp(-age*2.2); }
          float cell = .5 + .5*sin(hx.y*1.7 + hx.z*2.3 + uTime*2.);
          float reveal = smoothstep(uAmt*1.05, uAmt*1.05 - .15, d);   // expands outward from the palm
          float fres = pow(1. - abs(dot(vN, vV)), 2.);
          vec3 col = mix(mix(vec3(.05,.35,1.), vec3(.55,.25,1.), clamp(d, 0., 1.)), vec3(.8,.9,1.), edge*.7) + vec3(.9,.3,.8)*rip*.6;
          float a = (.035 + edge*(.42 + cell*.3) + lines*.08 + rip*.8 + flow*.75 + rim*.2 + fres*.15) * reveal;
          gl_FragColor = vec4(col*(.85 + rip), a * uGlow); }`})),this.cap.rotation.x=Math.PI/2,this.rings=[.98,1.08,1.2].map((i,s)=>new ft(new Te(i,i+.012+s*.006,160),$n(["#7fe9ff","#b07cff","#ff5ad8"][s],{seg:[24,6,3][s],duty:[.4,.55,.7][s],opacity:.8}))),this.group.add(this.cap,...this.rings)}set(t,e,i){t&&!this.on&&this.ripple(),this.on=t,e&&(this.target.copy(e),this.size=Xt(i*.85,.5,1.7))}ripple(){this.ripples[this.ri]=this.t,this.ri=(this.ri+1)%3}update(t){this.t+=t;let e=this.on&&xt.enabled?1:0;if(this.amount=Ce(this.amount,e,e?4:6,t),this.amount<.01&&!this.on){this.group.visible=!1;return}this.group.visible=!0,this.amount<.05&&this.pos.copy(this.target),this.pos.lerp(this.target,1-Math.exp(-t*14)),this.group.position.copy(this.pos),this.group.position.z+=.1;let i=this.size*(.3+.7*ii.outBack(Xt(this.amount)));this.group.scale.setScalar(i),this.on&&this.t>this.nextRipple&&(this.ripple(),this.nextRipple=this.t+(xt.reduced?2.4:1.1)),this.uni.uTime.value=this.t,this.uni.uAmt.value=this.amount,this.uni.uR.value=this.ripples,this.uni.uGlow.value=this.amount*xt.glow,this.rings.forEach((s,r)=>{s.material.uniforms.uSpin.value+=t*(r%2?-.25:.35)*xt.speed,s.material.uniforms.uOp.value=this.amount*.75*xt.glow})}};var Xh=[{key:"voice",label:"VOICE",angle:90},{key:"vision",label:"VISION",angle:0},{key:"system",label:"SYSTEM",angle:180},{key:"agents",label:"AGENTS",angle:270}];function ry(n,t,e,i){let s=document.createElement("canvas");return s.width=192,s.height=224,df(s.getContext("2d"),n,t,e,i),s}function df(n,t,e,i,s){if(n.clearRect(0,0,192,224),n.strokeStyle=i,n.fillStyle=i,n.lineWidth=4,n.shadowColor=i,n.shadowBlur=s?18:8,n.beginPath(),n.arc(96,86,62,0,Math.PI*2),n.stroke(),n.globalAlpha=.18,n.fill(),n.globalAlpha=1,n.lineWidth=5,n.beginPath(),t==="voice")n.roundRect(80,46,32,52,16),n.moveTo(66,82),n.arc(96,82,30,Math.PI,0,!0),n.moveTo(96,112),n.lineTo(96,126);else if(t==="vision")n.moveTo(52,86),n.quadraticCurveTo(96,40,140,86),n.quadraticCurveTo(96,132,52,86),n.moveTo(112,86),n.arc(96,86,16,0,Math.PI*2);else if(t==="system"){n.rect(68,58,56,56);for(let r=0;r<3;r++){let a=72+r*16;n.moveTo(a,58),n.lineTo(a,46),n.moveTo(a,114),n.lineTo(a,126),n.moveTo(68,a-4),n.lineTo(56,a-4),n.moveTo(124,a-4),n.lineTo(136,a-4)}}else{for(let[r,a]of[[96,52],[62,108],[130,108]])n.moveTo(r+11,a),n.arc(r,a,11,0,Math.PI*2);n.moveTo(96,63),n.lineTo(66,98),n.moveTo(96,63),n.lineTo(126,98),n.moveTo(73,108),n.lineTo(119,108)}n.stroke(),n.shadowBlur=6,n.font="700 26px Rajdhani, sans-serif",n.textAlign="center",n.fillText(Xh.find(r=>r.key===t).label,96,176),n.font="600 22px 'JetBrains Mono', monospace",n.fillStyle="#e9fdff",n.fillText(e,96,206)}var Ko=class{constructor(t){this.group=new Rt,this.group.visible=!1,t.add(this.group),this.tilt=new Rt,this.tilt.rotation.x=-.55,this.group.add(this.tilt),this.on=!1,this.amount=0,this.t=0,this.size=1,this.follow=new zo(90,1),this.pos=new P,this.lastGood=new P,this.context={voice:"IDLE",vision:"OFF",system:"--",agents:"IDLE",active:"voice"},this.rings=[.62,1,1.34,1.42].map((i,s)=>{let r=new ft(new Te(i,i+[.02,.012,.03,.006][s],160),$n(s===2?"#ff5ad8":s===1?"#b07cff":"#5ff0ff",{seg:[3,48,8,1][s],duty:[.3,.5,.75,0][s],opacity:.8}));return r.position.z=-s*.05,this.tilt.add(r),r}),this.center=ve("#7fe9ff",.9,.8),this.tilt.add(this.center),this.title=new ei({font:"700 30px Orbitron, sans-serif",color:"#dffbff",width:512,height:64,scale:.16}),this.title.sprite.position.set(0,0,.12),this.tilt.add(this.title.sprite),this.nodes=Xh.map(i=>{let s=ry(i.key,"--","#5ff0ff",!1),r=new Zi(s),a=new Ji(new Bi({map:r,transparent:!0,depthWrite:!1,depthTest:!1})),o=gi.degToRad(i.angle);return a.position.set(Math.cos(o)*1,Math.sin(o)*1,.18+(i.key==="voice"?.12:0)),a.scale.set(.56,.65,1),this.tilt.add(a),{...i,sp:a,canvas:s,tex:r,status:"--",active:!1}});let e=new Mt;e.setAttribute("position",new zt(new Float32Array(Xh.length*6),3)),this.lines=new ue(e,new De({color:"#9b7bff",transparent:!0,opacity:.5,blending:At,depthWrite:!1,depthTest:!1})),this.tilt.add(this.lines),this._redrawT=0}setContext(t){Object.assign(this.context,t)}set(t,e,i,s){if(this.on=t,!!e){if(s>.55){let r=(this.offset??1)*Xt(i,.6,1.6)*1.15;this.lastGood.set(e.x,e.y+r,e.z+.4),this.size=Xt(i*.95,.65,1.5)}this.follow.setTarget(this.lastGood)}}update(t){this.t+=t;let e=this.on&&xt.enabled?1:0;if(this.amount=Ce(this.amount,e,e?5:7,t),this.amount<.01&&!this.on){this.group.visible=!1;return}this.group.visible=!0,this.follow.update(t,this.pos),this.group.position.copy(this.pos),this.group.rotation.y=Xt(-this.pos.x*.06,-.35,.35);let i=this.amount,s=ii.outBack(Xt(i));this.tilt.scale.setScalar(this.size*(.4+.6*s)),this.rings.forEach((a,o)=>{let l=a.material.uniforms;l.uSpin.value+=t*[.25,-.08,.15,0][o]*xt.speed,l.uOp.value=Xt(i*1.4-o*.18)*.8*xt.glow}),this.center.material.opacity=i*.55*xt.glow,this.center.scale.setScalar(.7+Math.sin(this.t*2.4)*.05),this.title.set((this.context.state||"J.A.R.V.I.S").toUpperCase()),this.title.sprite.material.opacity=i;let r=this.lines.geometry.attributes.position.array;if(this.nodes.forEach((a,o)=>{let l=Xt(i*1.6-.3-o*.12);a.sp.material.opacity=l;let c=this.context.active===a.key,h=c?1.18:1;a.sp.scale.set(.56*h,.65*h,1);let u=Math.sin(this.t*1.6+o)*.03;a.sp.position.z=(a.key==="voice"?.3:.18)+u,r.set([0,0,.05,a.sp.position.x*.78*l,a.sp.position.y*.78*l,a.sp.position.z],o*6)}),this.lines.geometry.attributes.position.needsUpdate=!0,this.lines.material.opacity=i*(.35+.15*Math.sin(this.t*5))*xt.glow,this._redrawT-=t,this._redrawT<=0){this._redrawT=.25;for(let a of this.nodes){let o=String(this.context[a.key]??"--").slice(0,12),l=this.context.active===a.key;(o!==a.status||l!==a.active)&&(a.status=o,a.active=l,df(a.canvas.getContext("2d"),a.key,o,l?"#ffffff":"#5ff0ff",l),a.tex.needsUpdate=!0)}}}};var dr=14,ay=new P(0,0,1),oy={open_palm:"OPEN PALM",fist:"FIST",point:"POINT",peace:"TWO-FINGER",rock:"ROCK",thumbs_up:"THUMBS UP",thumbs_down:"THUMBS DOWN",four:"FOUR",three:"THREE",unknown:"TRACKING",none:"\u2014"},ff=[0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5],qh=["#9fd8ff","#ff5ad8","#3ff0ff","#5f9bff","#b07cff","#3dffd6"].map(n=>new ct(n)),ly=[[0,1,2,3,4],[0,5,6,7,8],[0,9,10,11,12],[0,13,14,15,16],[0,17,18,19,20]],Yh="#7ff3ff",Qo=class{constructor(t){this.group=new Rt,this.group.renderOrder=20,t.add(this.group),this.vis=0,this.t=Math.random()*10;let e=new Mt;e.setAttribute("position",new zt(new Float32Array(63),3)),e.setAttribute("aSize",new zt(new Float32Array(21).map((o,l)=>Ho.includes(l)?1.6:l===0?1.4:1),1)),e.setAttribute("aColor",new zt(new Float32Array(63),3)),this.uJ={uOp:{value:0},uPix:{value:1},uTime:{value:0}},this.joints=new ye(e,new Bt({uniforms:this.uJ,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,vertexShader:`attribute float aSize; attribute vec3 aColor; uniform float uPix, uTime; varying vec3 vC; varying float vP;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vC = aColor;
          vP = .5 + .5*sin(uTime*5. + position.x*8. + position.y*6.);
          gl_PointSize = (17. + vP*4.)*aSize*uPix*(6. / -mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uOp; varying vec3 vC; varying float vP; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
        float core = smoothstep(.17,.0,d); float ring = smoothstep(.045,.0,abs(d-.34-vP*.05)); float halo = smoothstep(.5,.1,d)*.25;
        gl_FragColor = vec4(mix(vC, vec3(1.), core*.7)*1.6, (core + ring*.9 + halo)*uOp); }`})),this.bones=new bn(hr.length,{width:3,vertexColors:!0}),this.bonesGlow=new bn(hr.length,{width:11,vertexColors:!0,opacity:.22});let i=new Mt;i.setAttribute("position",new zt(new Float32Array(45),3)),i.setAttribute("aUV",new zt(new Float32Array(30),2)),this.uP={uOp:{value:0},uC:{value:new ct(Yh)},uC2:{value:new ct("#b07cff")},uTime:{value:0}},this.palm=new ft(i,new Bt({uniforms:this.uP,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,side:se,vertexShader:"attribute vec2 aUV; varying vec2 vUV; void main(){ vUV = aUV; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uOp, uTime; uniform vec3 uC, uC2; varying vec2 vUV;
        float hex(vec2 p){ p *= 9.; vec2 r = vec2(1., 1.732); vec2 h = r*.5;
          vec2 a = mod(p, r) - h, b = mod(p - h, r) - h; vec2 g = dot(a,a) < dot(b,b) ? a : b;
          float d = max(abs(g.x)*.866 + abs(g.y)*.5, abs(g.y)); return smoothstep(.43, .5, d); }
        void main(){ float e = hex(vUV + vec2(0., uTime*.05)); float sweep = smoothstep(.12, 0., abs(fract(vUV.y*.8 - uTime*.4) - .5));
          vec3 c = mix(uC, uC2, vUV.y); gl_FragColor = vec4(c, (e*.5 + .06 + sweep*.25)*uOp); }`}));let s=new Mt;s.setAttribute("position",new zt(new Float32Array(30),3)),this.pulseMat=new Ei({color:"#ffffff",size:.09,transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1}),this.pulses=new ye(s,this.pulseMat);let r=new Mt;r.setAttribute("position",new zt(new Float32Array(5*(dr-1)*6),3)),r.setAttribute("color",new zt(new Float32Array(5*(dr-1)*6),3)),this.trails=new ue(r,new De({vertexColors:!0,transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1})),this.hist=Ho.map(()=>[]),this.palmRing=new ft(new Te(.3,.33,48),new xe({color:"#ffb000",transparent:!0,opacity:0,side:se,blending:At,depthWrite:!1,depthTest:!1}));let a=new Mt;a.setAttribute("position",new zt(new Float32Array(6),3)),this.arrow=new ue(a,new De({color:"#ffb000",transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1})),this.box=new bn(9,{width:2.2,color:"#7ff3ff"}),this.label=new ei({font:"700 26px 'JetBrains Mono', monospace",color:"#bff6ff",width:768,height:52,scale:.078}),this.sub=new ei({font:"500 22px 'JetBrains Mono', monospace",color:"#8fb8ff",width:640,height:44,scale:.062}),this.group.add(this.palm,this.trails,this.bonesGlow.mesh,this.bones.mesh,this.joints,this.pulses,this.palmRing,this.arrow,this.box.mesh,this.label.sprite,this.sub.sprite);for(let o of[this.joints,this.trails,this.arrow,this.palm,this.pulses])o.frustumCulled=!1;this.P=Array.from({length:21},()=>new P),this.tint=new ct(Yh)}update(t,e,i,s,r,a,o){this.t+=t;let l=s&&e&&e.present?1:0;if(this.vis=Ce(this.vis,l,l?12:5,t),this.group.visible=this.vis>.01,!this.group.visible){this.hist.forEach(E=>E.length=0);return}if(e&&e.present)for(let E=0;E<21;E++)i.toLocal(e.lm[E].x,e.lm[E].y,e.lm[E].z,this.P[E]);let c=this.P,h=this.vis,u=o&&o.getHexString()!==Yh.slice(1),d=E=>u?qh[ff[E]].clone().lerp(o,.7):qh[ff[E]],f=this.joints.geometry.attributes.position.array,g=this.joints.geometry.attributes.aColor.array;for(let E=0;E<21;E++){f.set([c[E].x,c[E].y,c[E].z],E*3);let b=d(E);g.set([b.r,b.g,b.b],E*3)}this.joints.geometry.attributes.position.needsUpdate=!0,this.joints.geometry.attributes.aColor.needsUpdate=!0,this.uJ.uOp.value=h,this.uJ.uPix.value=r,this.uJ.uTime.value=this.t,hr.forEach(([E,b],v)=>{let y=d(b),T=d(b);this.bones.seg(v,c[E].x,c[E].y,c[E].z,c[b].x,c[b].y,c[b].z,y.r,y.g,y.b,T.r,T.g,T.b),this.bonesGlow.seg(v,c[E].x,c[E].y,c[E].z,c[b].x,c[b].y,c[b].z,y.r,y.g,y.b,T.r,T.g,T.b)}),this.bones.commit(hr.length),this.bonesGlow.commit(hr.length),this.bones.mat.opacity=h*.95,this.bonesGlow.mat.opacity=h*.16;let x=[0,1,5,9,13,17],m=this.palm.geometry.attributes.position.array,p=this.palm.geometry.attributes.aUV.array;for(let E=0;E<5;E++)[x[0],x[E+1>5?5:E+1],x[E+2>5?5:E+2]].forEach((v,y)=>{m.set([c[v].x,c[v].y,c[v].z],(E*3+y)*3),p.set([(c[v].x-c[0].x)*.6,(c[v].y-c[0].y)*.6],(E*3+y)*2)});this.palm.geometry.attributes.position.needsUpdate=!0,this.palm.geometry.attributes.aUV.needsUpdate=!0,this.uP.uOp.value=h*.55,this.uP.uTime.value=this.t,u?(this.uP.uC.value.copy(o),this.uP.uC2.value.copy(o)):(this.uP.uC.value.set("#3ff0ff"),this.uP.uC2.value.set("#b07cff"));let M=this.pulses.geometry.attributes.position.array,_=new P;ly.forEach((E,b)=>{for(let v=0;v<2;v++){let y=(this.t*.9+b*.17+v*.5)%1*(E.length-1),T=Math.floor(y),N=y-T;_.lerpVectors(c[E[T]],c[E[Math.min(E.length-1,T+1)]],N),M.set([_.x,_.y,_.z],(b*2+v)*3)}}),this.pulses.geometry.attributes.position.needsUpdate=!0,this.pulseMat.opacity=xt.reduced?0:h*.9,this.pulseMat.size=.07*(r||1)+.03;let A=this.trails.geometry.attributes.position.array,w=this.trails.geometry.attributes.color.array,S=0;if(Ho.forEach((E,b)=>{let v=this.hist[b],y=d(E);e&&e.present&&(v.unshift(c[E].clone()),v.length>dr&&v.pop());for(let T=0;T<dr-1;T++){let N=v[T]||c[E],D=v[T+1]||N,U=1-T/dr,O=1-(T+1)/dr;A.set([N.x,N.y,N.z,D.x,D.y,D.z],S),w.set([y.r*U,y.g*U,y.b*U,y.r*O,y.g*O,y.b*O],S),S+=6}}),this.trails.geometry.attributes.position.needsUpdate=!0,this.trails.geometry.attributes.color.needsUpdate=!0,this.trails.material.opacity=a&&!xt.reduced?h*.85:0,e&&e.present){let E=new P().addVectors(c[0],c[9]).multiplyScalar(.5),b=new P(e.normal.x,-e.normal.y,-e.normal.z).normalize(),v=c[0].distanceTo(c[9]);this.palmRing.position.copy(E),this.palmRing.scale.setScalar(v*.55),this.palmRing.quaternion.setFromUnitVectors(ay,b),this.arrow.geometry.attributes.position.array.set([E.x,E.y,E.z,E.x+b.x*v*.9,E.y+b.y*v*.9,E.z+b.z*v*.9]),this.arrow.geometry.attributes.position.needsUpdate=!0;let T=1e9,N=1e9,D=-1e9,U=-1e9,O=0;for(let pt of c)T=Math.min(T,pt.x),D=Math.max(D,pt.x),N=Math.min(N,pt.y),U=Math.max(U,pt.y),O+=pt.z;O/=21;let F=v*.28;T-=F,D+=F,N-=F,U+=F;let X=Math.min(D-T,U-N)*.18,k=this.box;k.seg(0,T,U,O,T+X,U,O),k.seg(1,T,U,O,T,U-X,O),k.seg(2,D,U,O,D-X,U,O),k.seg(3,D,U,O,D,U-X,O),k.seg(4,T,N,O,T+X,N,O),k.seg(5,T,N,O,T,N+X,O),k.seg(6,D,N,O,D-X,N,O),k.seg(7,D,N,O,D,N+X,O);let j=N+(U-N)*(.5+.5*Math.sin(this.t*2.2));k.seg(8,T+X*.4,j,O,D-X*.4,j,O),k.commit(9),k.mat.color.copy(u?o:qh[2]),k.mat.opacity=h*.75;let nt=Math.round(e.confidence*100);this.label.set(`X-RAY \xB7 ${(e.side||"?").toUpperCase()} \xB7 ${oy[e.pose]||e.pose} \xB7 ${nt}%`),this.label.sprite.position.set(T+this.label.sprite.scale.x/2,U+.13,O),this.sub.set(`JOINTS 21/21 \xB7 DEPTH ${(-e.lm[9].z*100).toFixed(0).padStart(3," ")} \xB7 ROLL ${(e.roll*180/Math.PI).toFixed(0)}\xB0`),this.sub.sprite.position.set(T+this.sub.sprite.scale.x/2,N-.1,O)}this.palmRing.material.opacity=h*.35,this.arrow.material.opacity=h*.5,this.label.sprite.material.opacity=h*.95,this.sub.sprite.material.opacity=h*.7}},tl=class{constructor(t){this.rigs=[new Qo(t),new Qo(t)],this.enabled=!0}update(t,e,i,s,r,a){this.rigs.forEach((o,l)=>o.update(t,e[l],i,this.enabled&&xt.enabled,s,r,a(e[l])))}};var en=[{key:"chat",label:"CHAT",icon:"\u{1F4AC}",hint:"Conversation & command line"},{key:"research",label:"RESEARCH",icon:"\u2315",hint:"In-app web research with sources"},{key:"vision",label:"VISION",icon:"\u{1F441}",hint:"Analyse screen or camera"},{key:"agents",label:"AGENTS",icon:"\u{1F6F0}",hint:"Multi-step agent tasks"},{key:"system",label:"SYSTEM MONITOR",icon:"\u{1F4CA}",hint:"Live diagnostics"},{key:"files",label:"FILES",icon:"\u{1F4C1}",hint:"File uplink"}],el=class{constructor(t,e){this.sys=e,this.group=new Rt,this.group.visible=!1,this.group.position.set(0,.15,-7),t.add(this.group),this.open=!1,this.amount=0,this.t=0,this.sel=0,this.screenR=120,this.uni={uTime:{value:0},uAmt:{value:0},uGlow:{value:1}},this.disc=new ft(new Gn(1,96),new Bt({uniforms:this.uni,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,vertexShader:"varying vec2 vUv; void main(){ vUv = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ti+`
        uniform float uTime, uAmt, uGlow; varying vec2 vUv;
        void main(){
          float r = length(vUv), a = atan(vUv.y, vUv.x);
          float spiral = a*2. + log(r + .02)*4. - uTime*2.2;           // logarithmic swirl
          float n = fbm(vec3(cos(spiral)*1.5, sin(spiral)*1.5, r*3. - uTime*.6));
          float arms = smoothstep(.0, .9, .5 + .5*sin(spiral*3. + n*3.));
          float core = smoothstep(.35, 0., r);
          float edge = smoothstep(.75, 1., r) * smoothstep(1.02, .95, r);
          float pulse = smoothstep(.06, 0., abs(fract(r - uTime*.45) - .5) - .44);   // radial energy pulses
          vec3 col = mix(mix(vec3(.25,.05,.7), vec3(.04,.2,.8), r), vec3(.55,.85,1.), arms*.7 + core) + vec3(.8,.2,.7)*arms*(1.-core)*.35;
          float alpha = (arms*.55*(1.-r) + core*.9 + edge*.8 + pulse*.35*(1.-r)) * smoothstep(1., .9, r);
          float open = smoothstep(r - .1, r + .05, uAmt*1.05);         // irises open from the centre
          gl_FragColor = vec4(col*(1.2 + core), alpha*open*uGlow); }`})),this.group.add(this.disc),this.rings=[1.04,1.13,1.27,1.42,1.62].map((l,c)=>{let h=new ft(new Te(l,l+[.03,.01,.05,.012,.02][c],192),$n(c===2?"#ff5ad8":c%2?"#b07cff":"#5ff0ff",{seg:[6,72,12,1,4][c],duty:[.25,.5,.6,0,.8][c],opacity:.85}));return this.group.add(h),h}),this.carrier=new Rt,this.group.add(this.carrier);let i=new ke(.22,.06,.02),s=new xe({color:"#b07cff",transparent:!0,opacity:.8,blending:At,depthWrite:!1,depthTest:!1});for(let l=0;l<12;l++){let c=new ft(i,s),h=l/12*Math.PI*2;c.position.set(Math.cos(h)*1.52,Math.sin(h)*1.52,.02),c.rotation.z=h+Math.PI/2,this.carrier.add(c)}this.segMat=s;let r=900,a=new Float32Array(r*3).map(()=>Math.random()),o=new Mt;o.setAttribute("position",new zt(new Float32Array(r*3),3)),o.setAttribute("aSeed",new zt(a,3)),this.pUni={uTime:{value:0},uAmt:{value:0},uPix:{value:1}},this.particles=new ye(o,new Bt({uniforms:this.pUni,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,vertexShader:`attribute vec3 aSeed; uniform float uTime, uAmt, uPix; varying float vA;
        void main(){ float life = fract(aSeed.x + uTime*(.18 + aSeed.y*.25));
          float r = mix(2.6, .05, life*life); float a = aSeed.z*6.2832 + life*3.5;
          vec3 p = vec3(cos(a)*r, sin(a)*r, (1.-life)*.3);
          vec4 mv = modelViewMatrix*vec4(p,1.); gl_PointSize = (1.6 + aSeed.y*2.) * uPix * (7. / -mv.z);
          vA = sin(life*3.1416) * uAmt; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying float vA; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
        gl_FragColor = vec4(vec3(.6,.95,1.)*1.4, smoothstep(.5,0.,d)*vA); }`})),this.particles.frustumCulled=!1,this.particles.userData.noMaterialize=!0,this.group.add(this.particles),this.menu=document.createElement("div"),this.menu.id="portal-menu",this.menu.innerHTML='<div class="pm-title">SELECT MODULE</div>'+en.map((l,c)=>`<button class="pm-item" data-holo-target data-module="${l.key}" style="--i:${c}"><span class="ic">${l.icon}</span><b>${l.label}</b><small>${l.hint}</small></button>`).join("")+'<button class="pm-close" data-holo-target data-close>\u2715 CLOSE</button>',document.body.appendChild(this.menu),this.menu.addEventListener("click",l=>{let c=l.target.closest("button");if(c){if(c.dataset.close!==void 0){this.close();return}this.select(c.dataset.module)}})}toggle(){this.open?this.close():this.openPortal()}openPortal(){this.open||(this.open=!0,this.sel=0,this.group.visible=!0,this.sys.mat.materialize(this.group,{count:600,duration:.9}),this.sys.emit("portal_state",{open:!0}),this._highlight())}close(){this.open&&(this.open=!1,document.body.classList.remove("portal-open"),this.sys.emit("portal_state",{open:!1}))}select(t){this.sys.emit("module",{key:t}),this.close()}move(t){this.sel=(this.sel+t+en.length)%en.length,this._highlight()}confirm(){this.select(en[this.sel].key)}_highlight(){this.menu.querySelectorAll(".pm-item").forEach((t,e)=>t.classList.toggle("sel",e===this.sel))}update(t,e,i){this.t+=t;let s=this.open&&xt.enabled?1:0;if(this.amount=Ce(this.amount,s,s?2.6:5,t),this.amount<.01&&!this.open){this.group.visible=!1;return}this.group.visible=!0;let r=this.amount,a=.2+.8*ii.outBack(Xt(r)),o=Math.min(e.h*.24,e.w*.16)*a;this.group.scale.setScalar(o),this.uni.uTime.value=this.t,this.uni.uAmt.value=r,this.uni.uGlow.value=xt.glow,this.rings.forEach((h,u)=>{let d=h.material.uniforms;d.uSpin.value+=t*[.3,-.06,.12,0,-.2][u]*xt.speed*(xt.reduced?.4:1),d.uOp.value=Xt(r*1.6-u*.15)*.85*xt.glow}),this.carrier.rotation.z-=t*.35*xt.speed*(xt.reduced?.4:1),this.carrier.scale.setScalar(.85+.15*ii.outCubic(Xt(r*1.3-.3))),this.segMat.opacity=Xt(r*1.4-.4)*.8,this.pUni.uTime.value=this.t,this.pUni.uAmt.value=r*xt.glow,this.pUni.uPix.value=i;let l=-this.group.position.z,c=e.sw/(e.w*l/e.D);this.screenR=1.72*o*c,this.menu.style.setProperty("--r",`${this.screenR}px`),this.menu.style.setProperty("--cy",`${e.sh/2-this.group.position.y*c}px`),document.body.classList.toggle("portal-open",this.open&&r>.55)}};var pf={high:9e3,medium:5e3,low:1800};function cy(n,t){let e=[];return n.traverse(i=>{if(i===t||t&&t.children.includes(i))return;let s=Array.isArray(i.material)?i.material:i.material?[i.material]:[];for(let r of s)r.userData.baseOpacity===void 0&&(r.userData.baseOpacity=r.uniforms?.uOp?r.uniforms.uOp.value:r.opacity),r.transparent=!0,e.push(r)}),e}function il(n,t){for(let e of n){let i=e.userData.baseOpacity??1;e.uniforms?.uOp?e.uniforms.uOp.value=i*t:e.opacity=i*t}}function hy(n,t){let e=[],i=new ae().copy(n.matrixWorld).invert(),s=new ae,r=new P,a=[];if(n.updateWorldMatrix(!0,!0),n.traverse(l=>{l.geometry?.attributes?.position&&!l.userData.noMaterialize&&a.push(l)}),!a.length)return e;let o=a.reduce((l,c)=>l+c.geometry.attributes.position.count,0);for(let l of a){let c=l.geometry.attributes.position,h=Math.max(1,Math.round(t*c.count/o));s.multiplyMatrices(i,l.matrixWorld);for(let u=0;u<h;u++)r.fromBufferAttribute(c,Math.floor(Math.random()*c.count)).applyMatrix4(s),e.push(r.clone())}return e}var nl=class{constructor(){this.jobs=[],this.active=0}materialize(t,e={}){return this._start(t,!1,e)}dematerialize(t,e={}){return this._start(t,!0,e)}_start(t,e,{count:i=700,duration:s=1.2,color:r="#7fe9ff",intensity:a=1,spread:o=2.2,onDone:l}={}){for(let S of this.jobs)S.obj===t&&this._finish(S,!0);let c=pf[xt.quality]||pf.high,h=Math.max(0,Math.min(Math.floor(i*Xt(xt.density,.1,1.5)),c-this.active)),u=cy(t);if(!xt.enabled||xt.reduced||h<20){let S={obj:t,mats:u,reverse:e,t:0,dur:xt.reduced?.35:s*.5,n:0,onDone:l,fadeOnly:!0};return il(u,e?1:0),this.jobs.push(S),S}let d=hy(t,h),f=d.length,g=new Mt,x=new Float32Array(f*3),m=new Float32Array(f*3),p=new Float32Array(f),M=0;for(let S of d)M=Math.max(M,S.length());M=Math.max(M,.3),d.forEach((S,E)=>{let b=new P(he(-1,1),he(-1,1),he(-1,1)).normalize(),v=S.clone().addScaledVector(b,M*he(.6,o)),y=e?S:v,T=e?v:S;x.set([y.x,y.y,y.z],E*3),m.set([T.x,T.y,T.z],E*3),p[E]=Math.random()}),g.setAttribute("position",new zt(m.slice(),3)),g.setAttribute("aStart",new zt(x,3)),g.setAttribute("aSeed",new zt(p,1));let _={uP:{value:0},uColor:{value:new ct(r)},uI:{value:a},uPix:{value:devicePixelRatio||1}},A=new ye(g,new Bt({uniforms:_,transparent:!0,depthWrite:!1,depthTest:!1,blending:At,vertexShader:`
        attribute vec3 aStart; attribute float aSeed; uniform float uP, uPix; varying float vA;
        void main(){
          float p = clamp((uP - aSeed*.35) / .65, 0., 1.);         // staggered arrival
          float e = 1. - pow(1. - p, 3.);
          vec3 pos = mix(aStart, position, e);
          pos += normalize(aStart - position + 1e-4) * sin(p*3.1416) * .08;   // slight swirl/arc on the way
          vec4 mv = modelViewMatrix*vec4(pos,1.);
          gl_PointSize = (2.5 + aSeed*2.) * uPix * (6. / -mv.z);
          vA = sin(p*3.1416)*.9 + .1*(1.-p);
          gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform vec3 uColor; uniform float uI; varying float vA;
        void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor = vec4(uColor*1.5, smoothstep(.5,0.,d)*vA*uI); }`}));A.frustumCulled=!1,A.userData.noMaterialize=!0,t.add(A),il(u,e?1:0);let w={obj:t,mats:u,pts:A,uni:_,reverse:e,t:0,dur:s,n:f,onDone:l};return this.active+=f,this.jobs.push(w),w}update(t){for(let e of this.jobs){if(e.done)continue;e.t+=t;let i=Xt(e.t/e.dur),s=e.fadeOnly?e.reverse?1-i:i:e.reverse?1-ii.inCubic(Xt(i/.6)):ii.outCubic(Xt((i-.45)/.55));il(e.mats,s),e.uni&&(e.uni.uP.value=i,e.uni.uI.value=xt.glow*(e.reverse?1:1+Math.sin(i*Math.PI)*.5)),i>=1&&this._finish(e,!1)}this.jobs.length>8&&(this.jobs=this.jobs.filter(e=>!e.done))}_finish(t,e){t.done||(t.done=!0,t.pts&&(t.obj.remove(t.pts),t.pts.geometry.dispose(),t.pts.material.dispose(),this.active-=t.n),e||il(t.mats,t.reverse?0:1),!e&&t.onDone&&t.onDone())}};var mf="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADI/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/P8/IOT//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD+///f////////AAAAAAAAAAB4AAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAPj//3/+//////8fAAAAgB0AAHz+AwAAgD8AAAAAAAAAAAAAAAAAAAAAAAAAGPD//wf8//////8DAACA/38AAAAAAAAAAP8EAAAAAAAAAAAAAAAAAAAAAAB4+N3///n//////38AAACA/wcAAAAAAAAAAIAfAAAAAAAAAAAAAAAAAAAAAOA4BHjyP/D///////8DAAAAPA4AAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAPzH+PP/P8D///////8DAAAAEAAAAAAA+gEAAJj/HwAAAAAAAAAAAAAAAAAAAMD/97//HwAA/v////8BAAAAAAAAAADgHwAA4P//PwAA4N8BAAAAAAAAAAAAAE8cAHD/DwAA+P////8BAAAAAAAAAAD4AAAA/P//HwAAAAMAAAAAAAAAAAAAgP8Bx/f5fwAA8P////8AAAAAAAAAAAAeAAzw/////4cfAAcAAAAAAAAAAAAAwP//52/8/wEA8P///z8AAAAAAAAAAAAPAN7+//////8fgP8BAAAAAwAAAAAAAO//D3/8/x8A8P///z8AAAAAAAAAAAAPgP////////8///8PAACAAAD4/wAAEMD/P/j4//8A4P///z8AAAAAAPwHAACYgN//////////////DwAAAAD+///j/5//f/7D//8B4P///w8AAAAA4P8/ADCAn9///////////////99/A8D////////7P/7Ph/8DgP///wMAAAAA/P//B+P//9//////////////////HwD/////////////h/kfwP//BwAAAAAA/P//H/P//9///////////////////8P/////////////A/x/wP//AyAYAAAA/v////////////////////////////H/////////////gf8ZgP9/APA/AAAA//d/8P//////////////////////4MD////////////vx/8HAP8PAOA/AADA//H//v////////////////////9/AAf+///////////jRvAPAP4HAAADAADw//z///////////////////////9/AMD///////////8Aw8cPAP4DAAAAAAD8P/7/////////////////////////AMD//////////38AwB8AAPgDAAAAAAD+H/7/////////////////////+f8DAOD//////////z8AwH8IAMABAAAAAAT+f/7/////////////////////wH8AAAD8N4D//////x8AwH8cAAAAAAAAAAD+f/j///////////////////9/8AAAAAD0DwD8/////38AwP8/AAAAAAAAgAGcH/z//////////////////wMAeAAAAADADgDw//////8AgP9/AAAAAAAA8ANAX/b//////////////////wAAfgAAAAAwAgDg//////8PkP9/AAAAAAAA4ANwH/7/////////////////PwAAfwAAAAAeAADA////////wP//AAAAAAAA4AfwB/7/////////////////HwCAPwAAAIABAACA/v//////8///BwAAAAAAfA/w8///////////////////PwCAPwAAADgAAACA/P//////4///DwAAAAAAPA/+/////////////////////wUADwAAAAAAAAAA+f//////5///DwAAAAAAvD///////////////////////w8ABwAABAAAAAAA8P//////////HwAAAAAAhJ///////////////////////w8AAwAAAAAAAAAA8P//////////DQAAAAAAgOf//////////////////////w2AAAAAAAAAAAAA4P////////8xPAAAAAAAAPz//////////////////////w0AAAAAAAAAAAAAgP////////8PfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAgP////////8P/gAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+fAAAAAAAAAPz//////B/+////////////PwwAAAAAAAAAAAAAAP//////////AAAAAAAAAPj////j/g/+////////////HwIBAAAAAAAAAAAAAP////////8fAAAAAAAAAPj//f9h/of/////////////D04AAAAAAAAAAAAAAP///////z8EAAAAAAAA+P/H8/8B8If/////////////Bz4AAAAAAAAAAAAAgP///////z8AAAAAAAAA+H+gx/8A4A/+//////////9/AA8AAAAAAAAAAAAAAP///////z8AAAAAAAAA+H8wj//44R/8//////////8/AAEAAAAAAAAAAAAAAP///////wcAAAAAAAAA+B8wvP///z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+I8wEM///x/8/////////28OAAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+A8AGM///x/8/////////wMegAMAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcADv7//x/8/////////3ccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AIT3/////////////z888AEAAAAAAAAAAAAAAPj//////wEAAAAAAAAAQPh/ABAg/////////////w88/gEAAAAAAAAAAAAAAPj/////fwAAAAAAAAAA4P9/AAAg/////////////w+MfwAAAAAAAAAAAAAAAOD/////HwAAAAAAAAAA8P//AACA/////////////x/gDwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BweA/////////////x/gAAAAAAAAAAAAAAAAAID/////BwAAAAAAAAAA/P//D3/M/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P///////////////////z8AAAAAAAAAAAAAAAAAAAD//78HBgAAAAAAAAAA/P///////9///////////z8AAAAAAAAAAAAAAAAAAAD2/w8ADgAAAAAAAAAA/////////5///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////+//x///////////x8AAAAAAAAAAAAAAAAAAADY/wcATAAAAAAAAADA//////8//z/8/////////w8AAAAAAAAAAAAAAAAAAACQ/wcADAAAAAAAAADg//////9//v/Y/////////w8AAAAAAAAAAAAAAAAAAAAw/wcAYAAAAAAAAADg//////9//v8cgP///////zcAAAAAAAAAAAAAAAAAAABg/gMAAAEAAAAAAADw/////////P9/AP///////zEAAAAAAAAAAAAAAAAAAAAA/AOAPwAAAAAAAAD4////////+f//AP7/////fxAAAAAAAAAAAAAAAAAAAAAA/Acc8AAAAAAAAAD4////////+f//AP7/H///DwAAAAAAAAAAAACAAAAAAAAA/AcewAMAAAAAAAD4////////+f9/AOD/B/9/BAAAAAAAAAAAAAAAAQAAAAAA+A8eAHgAAAAAAAD4////////4f8/AOD/A/4/BgAAAAAAAAAAAAAAAAAAAAAA8P8PQPwCAAAAAADw////////4/8fAOD/APw/AiAAAAAAAAAAAAAAAAAAAAAAwP8PAAAAAAAAAADw////////x/8PAOB/APx/AHAAAAAAAAAAAAAAAAAAAAAAAP8PAABAAAAAAAD4////////x/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAMj/AAAAAAAAAAD4////////j/8AAMAfAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nz8AAMAPAMD/AXAAAAAAAAAAAAAAAAAAAAAAAAD8AQAAAAAAAAD4/////////wcAAIAfAMD/A/AAAAAAAAAAAAAAAAAAAAAAAADgAQAAAAAAAAD4/////////wAAAIAPAMH+A6ABAAAAAAAAAAAAAAAAAAAAAADAAHwAAAAAAADw/////////3AAAIAPAMD4AcgDAAAAAAAAAAAAAAAAAAAAAADAAf97AAAAAADg/////////38AAAAPAED4AMgDAAAAAAAAAAAAAAAAAAAAAACAE/9/AAAAAADA/////////38AAAAfAMBgAMQCAAAAAAAAAAAAAAAAAAAAAAAA////AQAAAACA/////////z8AAAASAMAAAIIHAAAAAAAAAAAAAAAAAAAAAAAAzP//AwAAAACA/////////z8AAAAwAIABAMAHAAAAAAAAAAAAAAAAAAAAAAAAwP//BwAAAAAA/v///////x8AAAAwAAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAABgHgAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAEAD8/////w8AAAAAADAPwAcAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAADg/////wcAAAAAAOAO4AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADA/////wMAAAAAAOAP+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAf/icZAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg////fwAAAAAAAIAP/vMZAAAAAAAAAAAAAAAAAAAAAAAD+P///x8AAAAAAADg////fwAAAAAAAAAf/gvIAwAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAf/vmAMwAAAAAAAAAAAAAAAAAAAAAA+P////8DAAAAAADA////HwAAAAAAAAB+/DkA9wEAAAAAAAAAAAAAAAAAAAAA+P////8fAAAAAACA////DwAAAAAAAAA80Hl8/g8AAAAAAAAAAAAAAAAAAAAA+P////9/AAAAAACA////DwAAAAAAAAA4AHgA+D8YAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////DwAAAAAAAAAwAFgAwH9PAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////DwAAAAAAAADgDQAAxP+GAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//DwAAAAAAAACAPwCAwP8AAwAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAA8P8HQM8BCgAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAAABgBAIAHEAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//HwAAAAAAAAAAAIAAAAAGIAAAAAAAAAAAAAAAAAAAwP////9/AAAAAAAA/P//HwAAAAAAAAAAAADAEwQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAADAHwwAAAAAgAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADAHw4AAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzgAAAAAAAAAAADuDx4AAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////H3wAAAAAAAAAAAD/Hz4AAAgAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAID/Pz4AAAiAAAAAAAAAAAAAAAAAAPD///8fAAAAAACA////Az8AAAAAAAAAAMD//z8AAABgAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////AR8AAAAAAAAAAMD//38AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8gAAAAAAAAAP7///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8DAAYAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P//gA8AAAAAAAAAwP////8HAAQAAAAAAAAAAAAAAAAAAOD//38AAAAAAAAA/P//gA8AAAAAAAAA4P////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA/P9/AA8AAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAMAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAPD//wcAAAAAAAAA8P8fAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8H/P8fAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A+P8PAAAAAAAAAAAAAAAAAAAAAPD/PwAAAAAAAAAAgAMAAAAAAAAAAAAAgAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8HAAAGAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8DAAAMAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPz/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAB8AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJABAAAZAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOABAAAPAAAAAAAAAAAAAAAAAPwPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAOABAAAAAAAAAAAAAAAAAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAMAfAAAAgP//fIDn/wAAAAAAAAAAAAAAAAAAAAAAAIAHAAAAAAAAAAAAAAAAAP7/PwDA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAg8P///wP8//////////9vAAAAAAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAADw+////wP/////////////DwAAAAAAAAAAAAAAAAAAAPN/AAAAAAAAIIJ//17///////H/////////////3wcAAAAAAAAAAAAAAAAAAP5/AAAAAAAA//////////////j//////////////38AAAAAAAAAAAAA4A8AAHL+AAAAAACA////////////f////////////////z8AAAAAAAAAYAYA4P///f//AAAAAADw/////////////////////////////y8AAAAAAACA8f83gP////9/AAAAAAD8/////////////////////////////wEAAAAAAPT///////////8PAAAAAOD/////////////////////////////fwAAAAAAwP///////////38AAAAAwP//////////////////////////////fwAAAADA/////////////wMAAAAA/v///////////////////////////////xwAAAAD////////////P8ABAPwA/////////////////////////////////wcAAAAf8v////////////ADAP4B8f//////////////////////////////HwAAAAAAwP///////////wH6wB8A/P//////////////////////////////HwAAAAAA/v////////////8HAAD8////////////////////////////////PwAAAAAA/P////////////8/8P///////////////////////////////////wMAAP7///////////////////////////////////////////////////////8BAPj///////////////////////////////////////////////////////9fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";var wn="#5ff0ff",hi=(n=wn,t=.75)=>new De({color:n,transparent:!0,opacity:t,blending:At,depthWrite:!1}),si=(n=wn,t=.15)=>new xe({color:n,transparent:!0,opacity:t,blending:At,depthWrite:!1,side:se}),pr=(n=wn,t=.04,e=.9)=>new Ei({color:n,size:t,transparent:!0,opacity:e,blending:At,depthWrite:!1}),sl=null;function uy(n,t){if(!sl){let r=atob(mf);sl=new Uint8Array(r.length);for(let a=0;a<r.length;a++)sl[a]=r.charCodeAt(a)}let e=Math.min(179,Math.max(0,Math.floor((90-n)/180*180))),i=(Math.floor((t+180)/360*360)%360+360)%360,s=e*360+i;return sl[s>>3]>>(s&7)&1}function xi(n=1,t=1.2,e="#3fc8ff"){let i=new Rt,s=new ft(new Gn(n*.85,64),new Bt({uniforms:{uC:{value:new ct(e)},uOp:{value:1}},transparent:!0,depthWrite:!1,blending:At,side:se,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 uC; uniform float uOp; varying vec2 vP; void main(){ float r = length(vP)/${(n*.85).toFixed(3)};
      gl_FragColor = vec4(uC, (pow(1.-r, 2.)*.55 + smoothstep(.03,0.,abs(r-.55))*.5) * uOp); }`}));s.rotation.x=-Math.PI/2,i.add(s);let r=[];for(let[u,d,f,g,x,m]of[[.62,.035,3,.2,.9,.6],[.78,.012,60,.5,.7,-.25],[.95,.02,2,.6,.6,.15],[1.12,.006,1,0,.45,0]]){let p=new ft(new Te(u*n,(u+d)*n,128),$n(e,{seg:f,duty:g,opacity:x}));p.rotation.x=-Math.PI/2,p.userData.spd=m,i.add(p),r.push(p)}let a=[];for(let u=0;u<72;u++){let d=u/72*Math.PI*2,f=1.16*n,g=f+(u%6?.04:.1)*n;a.push(Math.cos(d)*f,0,Math.sin(d)*f,Math.cos(d)*g,0,Math.sin(d)*g)}let o=new Mt;o.setAttribute("position",new vt(a,3));let l=new ue(o,hi(e,.5));i.add(l);let c=new ft(new ze(n*.95,n*.22,t,48,1,!0),new Bt({uniforms:{uC:{value:new ct(e)},uOp:{value:1},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:At,side:se,vertexShader:`varying float vY; varying vec2 vUv; void main(){ vY = position.y/${t.toFixed(3)} + .5; vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 uC; uniform float uOp, uTime; varying float vY; varying vec2 vUv;
      void main(){ float streak = .6 + .4*sin(vUv.x*60. + uTime*2.) * sin(vUv.x*23. - uTime);
        gl_FragColor = vec4(uC*1.2, pow(1.-vY, 1.3) * .28 * streak * uOp); }`}));c.position.y=t/2,i.add(c);let h=ve("#e8fbff",n*.7,.9);return h.position.y=.02,i.add(h),i.userData.update=(u,d)=>{r.forEach(f=>f.rotation.z+=u*f.userData.spd),l.rotation.y-=u*.05,c.material.uniforms.uTime.value=d},i}function dy(){let n=new Rt,t=1,e=new Rt;n.add(e);let i=[],s=[],r=[],a=16e3,o=Math.PI*(3-Math.sqrt(5));for(let m=0;m<a;m++){let p=1-m/(a-1)*2,M=Math.sqrt(1-p*p),_=o*m,A=Math.cos(_)*M,w=Math.sin(_)*M,S=Math.asin(p)*180/Math.PI,E=Math.atan2(-w,A)*180/Math.PI;uy(S,E)?(i.push(A*t,p*t,w*t),Math.random()<.03&&Math.abs(S)<62&&r.push(A*t*1.006,p*t*1.006,w*t*1.006)):m%7===0&&s.push(A*t,p*t,w*t)}let l=(m,p,M,_)=>{let A=new Mt;return A.setAttribute("position",new vt(m,3)),new ye(A,pr(p,M,_))};e.add(l(i,"#7fe6ff",.024,.95),l(s,"#2a5cff",.014,.45),l(r,"#fff4c8",.05,1));let c=[];for(let m=-60;m<=60;m+=30){let p=Math.cos(gi.degToRad(m))*t*1.002,M=Math.sin(gi.degToRad(m))*t;for(let _=0;_<72;_++){let A=_/72*Math.PI*2,w=(_+1)/72*Math.PI*2;c.push(Math.cos(A)*p,M,Math.sin(A)*p,Math.cos(w)*p,M,Math.sin(w)*p)}}for(let m=0;m<180;m+=30){let p=Math.cos(gi.degToRad(m)),M=Math.sin(gi.degToRad(m));for(let _=0;_<72;_++){let A=_/72*Math.PI*2,w=(_+1)/72*Math.PI*2;c.push(Math.cos(A)*p*t,Math.sin(A)*t,Math.cos(A)*M*t,Math.cos(w)*p*t,Math.sin(w)*t,Math.cos(w)*M*t)}}let h=new Mt;h.setAttribute("position",new vt(c,3)),e.add(new ue(h,hi("#3f8cff",.16)));let u=new ft(new Si(t*1.07,48,32),new Bt({uniforms:{uOp:{value:.9}},transparent:!0,depthWrite:!1,blending:At,side:He,vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform float uOp; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.-abs(dot(vN,vV)), 3.); gl_FragColor = vec4(vec3(.2,.6,1.)*1.4, f*uOp); }"}));n.add(u);let d=new ft(new Si(t*1.25,64,40),new Bt({uniforms:{uTime:{value:0},uOp:{value:1}},transparent:!0,depthWrite:!1,blending:At,side:se,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform float uTime, uOp; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      float hexEdge(vec2 p){ vec2 r = vec2(1., 1.732), h = r*.5; vec2 a = mod(p, r) - h, b = mod(p - h, r) - h; vec2 q = dot(a,a) < dot(b,b) ? a : b;
        float d = max(abs(q.x)*.866 + abs(q.y)*.5, abs(q.y)); return smoothstep(.40, .49, d); }
      void main(){ float e = hexEdge(vec2(vUv.x*36., vUv.y*14.));
        float rim = pow(1. - abs(dot(vN, vV)), 2.2); float band = smoothstep(.15, .45, vUv.y) * smoothstep(.98, .6, vUv.y);
        float wave = .5 + .5*sin(vUv.y*20. - uTime*1.5);
        gl_FragColor = vec4(vec3(.25,.7,1.)*1.3, e * (rim*.8 + .05) * band * (.6 + .4*wave) * uOp); }`}));n.add(d);let f=xi(.95,1.05,"#3fc8ff");f.position.y=-t*1.25-.95,n.add(f);let g=new ft(new Xn(1.42,.005,6,160),si("#b07cff",.7));g.rotation.x=1.25,n.add(g);let x=ve("#ff9ae8",.16,.95);return g.add(x),n.userData={label:"GLOBE",radius:1.55,update:(m,p)=>{e.rotation.y+=m*.22,d.material.uniforms.uTime.value=p,d.rotation.y-=m*.03,x.position.set(Math.cos(p*.8)*1.42,Math.sin(p*.8)*1.42,0),f.userData.update(m,p)}},n}function fy(){let n=new Rt,t=[],e=[];for(let u=0;u<1400;u++){let d=u%2?1:-1,f=Math.random()*2-1,g=Math.random()*Math.PI*2,x=Math.sqrt(1-f*f),m=x*Math.cos(g)*.62,p=f*.62,M=x*Math.sin(g)*.85,_=1+.08*Math.sin(m*18+p*11)*Math.cos(M*14);m=m*_+d*.36,p*=_*.9,M*=_,t.push(m,p,M),e.push(new P(m,p,M))}let i=new Mt;i.setAttribute("position",new vt(t,3)),n.add(new ye(i,pr("#c9a2ff",.03,.9)));let s=[];for(let u=0;u<420;u++){let d=e[Math.floor(Math.random()*e.length)],f=null,g=1e9;for(let x=0;x<24;x++){let m=e[Math.floor(Math.random()*e.length)],p=d.distanceTo(m);p>.05&&p<g&&(g=p,f=m)}f&&g<.35&&s.push(d.x,d.y,d.z,f.x,f.y,f.z)}let r=new Mt;r.setAttribute("position",new vt(s,3));let a=hi("#ff7ae0",.35);n.add(new ue(r,a));let o=new ft(new ze(.08,.14,.6,12,4,!0),si("#b07cff",.22));o.position.y=-.75,n.add(o);let l=xi(.7,.8,"#b07cff");l.position.y=-1.85,n.add(l);let c=new Rt;n.add(c);let h=Array.from({length:10},()=>{let u=ve("#ffffff",.12,.9);return c.add(u),{s:u,a:e[0],b:e[1],t:1}});return n.userData={label:"AI BRAIN",radius:1.25,update:(u,d)=>{n.children[0].rotation.y+=u*.18,n.children[1].rotation.y=n.children[0].rotation.y,c.rotation.y=n.children[0].rotation.y,l.userData.update(u,d),a.opacity=(a.userData.baseOpacity??.35)*(.7+.3*Math.sin(d*3));for(let f of h)f.t+=u*1.4,f.t>=1&&(f.t=0,f.a=e[Math.floor(Math.random()*e.length)],f.b=e[Math.floor(Math.random()*e.length)]),f.s.position.lerpVectors(f.a,f.b,f.t)}},n}function py(){let n=new Rt,t=(l,c,h,u,d,f)=>{let g=new ue(new Vn(new ke(l,c,h)),hi(wn,.85));g.position.set(u,d,f);let x=new ft(new ke(l,c,h),si(wn,.06));return g.add(x),n.add(g),g},e=t(.42,.36,.38,0,.92,0),i=ve("#ffb000",.36,1);i.position.set(0,.02,.2),e.add(i),t(.72,.8,.42,0,.28,0);let s=t(.16,.7,.16,-.5,.24,0),r=t(.16,.7,.16,.5,.24,0);t(.2,.75,.2,-.18,-.55,0),t(.2,.75,.2,.18,-.55,0);let a=ve("#ff7ae0",.32,1);a.position.set(0,.32,.23),n.add(a);let o=xi(.65,.6,"#3ff0ff");return o.position.y=-1,n.add(o),n.userData={label:"ROBOT",radius:1.35,update:(l,c)=>{o.userData.update(l,c),s.rotation.x=Math.sin(c*2)*.35,r.rotation.x=-Math.sin(c*2)*.35,i.material.opacity=(i.material.userData.baseOpacity??1)*(.6+.4*Math.sin(c*6))}},n}function my(){let n=new Rt,t=new ue(new qn(new Vr(.62,.16,120,10,2,3)),hi("#9b7bff",.4));n.add(t);let e=new ft(new Ai(.34,3),new Bt({uniforms:{uTime:{value:0},uOp:{value:1}},transparent:!0,depthWrite:!1,blending:At,vertexShader:Ti+"uniform float uTime; varying float vN; void main(){ float n = snoise(normal*3. + uTime); vN = n; gl_Position = projectionMatrix*modelViewMatrix*vec4(position + normal*n*.08, 1.); }",fragmentShader:"uniform float uOp; varying float vN; void main(){ gl_FragColor = vec4(mix(vec3(.1,.45,1.), vec3(.7,.95,1.), vN*.5+.5)*.9, uOp*.55); }"}));n.add(e);let i=[0,1,2].map(s=>{let r=new ft(new Xn(.95+s*.12,.008,6,128),si(s===1?"#ff5ad8":wn,.8));return r.rotation.set(Math.random()*3,Math.random()*3,0),n.add(r),r});return n.userData={label:"ENERGY CORE",radius:1.2,update:(s,r)=>{t.rotation.y+=s*.5,t.rotation.x+=s*.2,e.material.uniforms.uTime.value=r,i.forEach((a,o)=>{a.rotation.x+=s*(.4+o*.2),a.rotation.y+=s*(.3-o*.1)})}},n}function Ay(){let n=new Rt,e=[["VOICE / UI",-1.3,.75],["GEMINI LIVE",0,.75],["TOOLS",1.3,.75],["MEMORY",-.75,-.35],["GESTURES",.75,-.35],["HOLO FX",0,-1.1]].map(([o,l,c])=>{let h=new ue(new Vn(new ke(.78,.3,.12)),hi(wn,.9));h.position.set(l,c,0),n.add(h);let u=new ft(new ji(.78,.3),si(wn,.08));h.add(u);let d=new ei({font:"700 30px Rajdhani, sans-serif",color:"#dffbff",width:384,height:64,scale:.13});return d.set(o),d.sprite.position.z=.08,d.sprite.userData.noMaterialize=!0,h.add(d.sprite),new P(l,c,0)}),i=[[0,1],[1,2],[1,3],[1,4],[4,5],[0,4],[2,3]],s=[];for(let[o,l]of i)s.push(e[o].x,e[o].y,0,e[l].x,e[l].y,0);let r=new Mt;r.setAttribute("position",new vt(s,3)),n.add(new ue(r,hi(wn,.4)));let a=i.map(([o,l],c)=>{let h=ve(c%3?"#9ff6ff":"#ffb000",.12,1);return n.add(h),{s:h,a:e[o],b:e[l],t:Math.random()}});return n.userData={label:"ARCHITECTURE",radius:1.7,update:(o,l)=>{n.rotation.y=Math.sin(l*.3)*.35;for(let c of a)c.t=(c.t+o*.6)%1,c.s.position.lerpVectors(c.a,c.b,c.t)}},n}function gy(n,t,e,i,s){let r=new Wn,a=Math.PI*2/n;for(let c=0;c<n;c++){let h=c*a;[[e,h],[t,h+a*.18],[t,h+a*.5],[e,h+a*.68]].forEach(([d,f],g)=>{let x=Math.cos(f)*d,m=Math.sin(f)*d;c===0&&g===0?r.moveTo(x,m):r.lineTo(x,m)})}r.closePath();let o=new ir;o.absarc(0,0,i,0,Math.PI*2,!0),r.holes.push(o);let l=new go(r,{depth:s,bevelEnabled:!1,curveSegments:18});return l.translate(0,0,-s/2),l}function Oe(n,t,e,i=.13,s=.8,r=25){let a=new Rt;return a.add(new ft(n,si(t,i))),a.add(new ue(new Vn(n,r),hi(e,s))),a}function vy(){let n=new Rt,t=[],e="#9b6bff",i="#4f8bff",s="#5ff0ff",r="#ff6ad8",a=new Rt;a.rotation.set(.35,-.72,.06),n.add(a);let o=(y,T,N,D,U)=>(y.position.copy(T),a.add(y),t.push({obj:y,base:T.clone(),dir:N,label:D,labelDir:U}),y),l=(y,T,N)=>new P(y,T,N),c=new Rt;c.add(Oe(new ke(.62,.52,.56),i,s,.1,.85));let h=Oe(new ze(.2,.2,.66,28,1,!0),e,e,.18,.7);h.rotation.z=Math.PI/2,c.add(h);let u=Oe(new ze(.12,.14,.14,20),i,s,.15,.8);u.position.y=.33,c.add(u),o(c,l(0,0,0),l(0,0,0),"FUSION CORE STATUS",l(.25,-1,0));let d=(y,T,N)=>{let D=new Rt;D.add(Oe(new ze(y*.25,y*.25,.16,24),N,s,.18,.9)),D.add(Oe(new Xn(y,y*.06,8,48),N,s,.15,.6,40));let U=new ke(y*.72,.03,.1);for(let O=0;O<T;O++){let F=Oe(U,N,N,.2,.6),X=O/T*Math.PI*2;F.position.set(Math.cos(X)*y*.6,Math.sin(X)*y*.6,0),F.rotation.set(.5,0,X),D.add(F)}return D.rotation.y=Math.PI/2,D},f=o(d(.42,18,e),l(-.62,.02,0),l(-1.15,.12,0),"TURBINE ASSEMBLY",l(-.6,.9,0)),g=o(d(.32,14,i),l(-.48,.02,0),l(-.7,.05,0),null),x=o(d(.34,16,e),l(.6,.02,0),l(1.05,.1,0),"TURBINE ASSEMBLY",l(.7,.9,0)),m=[];[[22,.26,.22,-.95,r],[16,.18,.15,-.8,i],[28,.31,.27,.92,e],[14,.15,.12,.78,r],[18,.2,.17,1.1,i]].forEach(([y,T,N,D,U])=>{let O=Oe(gy(y,T,N,T*.3,.06),U,U,.2,.85,30);O.rotation.y=Math.PI/2,m.push(o(O,l(D*.55,.02,0),l(D*1.25-D*.55,0,0),null))}),m[2].userData.label="GEARBOX",t.find(y=>y.obj===m[2]).label="GEARBOX",t.find(y=>y.obj===m[2]).labelDir=l(.4,-.9,0),o(Oe(new ze(.025,.025,2.2,8),s,s,.03,.22).rotateZ(Math.PI/2),l(0,.02,0),l(0,0,0),null);let p=()=>{let y=new Rt;y.add(Oe(new ze(.035,.035,.32,12),s,s,.25,.9));let T=Oe(new As(.035,.1,12),r,r,.3,.9);T.position.y=-.21,T.rotation.x=Math.PI,y.add(T);let N=Oe(new ze(.06,.06,.08,14),i,s,.2,.9);return N.position.y=.2,y.add(N),y};o(p(),l(-.1,.42,.1),l(-.05,.62,.05),"FUEL INJECTOR",l(.2,1,0)),o(p(),l(.14,.42,-.08),l(.1,.5,-.05),null);let M=new Rt;M.add(Oe(new ze(.16,.16,.2,24),e,s,.18,.9));let _=Oe(new ke(.06,.42,.05),i,s,.2,.8);_.position.y=-.3,M.add(_);let A=Oe(new ze(.03,.03,.36,10),r,r,.3,.9);A.rotation.z=Math.PI/2,A.position.y=-.02,M.add(A),M.rotation.z=-1,o(M,l(.28,-.32,.25),l(.75,-.5,.45),"FUEL INJECTOR",l(.6,-.8,0));for(let y=0;y<6;y++){let T=Oe(new ze(.018,.018,.16,8),s,s,.3,.8);T.rotation.z=Math.random()*3;let N=y/6*Math.PI*2;o(T,l(Math.cos(N)*.28,Math.sin(N)*.24,.3),l(Math.cos(N)*.5,Math.sin(N)*.45,.6),null)}let w=t.filter(y=>y.label).map(y=>{let T=new ei({font:"700 26px 'JetBrains Mono', monospace",color:"#d9e6ff",width:512,height:48,scale:.075});T.set(y.label),T.sprite.userData.noMaterialize=!0;let N=new Mt;N.setAttribute("position",new zt(new Float32Array(9),3));let D=new ms(N,hi("#9fb8ff",.7));return D.frustumCulled=!1,D.userData.noMaterialize=!0,a.add(T.sprite,D),{p:y,tx:T,ln:D}}),S=.85,E=.85,b=new P,v=new P;return n.userData={label:"ENGINE ASSEMBLY",radius:1.5,parts:t,callouts:w,rig:a,setExploded(y){E=y?.9:0},get exploded(){return E>.5},update:(y,T)=>{S+=(E-S)*(1-Math.exp(-y*2.2));let N=S*(.92+.08*Math.sin(T*.7));for(let D of t)D.obj.position.copy(D.base).addScaledVector(D.dir,N);f.rotation.x+=y*2.4,g.rotation.x-=y*3,x.rotation.x-=y*2.1,m.forEach((D,U)=>D.rotation.x+=y*(U%2?-1.6:1.1));for(let D of w){b.copy(D.p.obj.position),v.copy(b).addScaledVector(D.p.labelDir,.45);let U=D.ln.geometry.attributes.position.array,O=D.p.labelDir.x>=0?.35:-.35;U.set([b.x,b.y,b.z,v.x,v.y,v.z,v.x+O,v.y,v.z]),D.ln.geometry.attributes.position.needsUpdate=!0,D.tx.sprite.position.set(v.x+O+(O>0?1:-1)*D.tx.sprite.scale.x*.45,v.y+.05,v.z)}}},n}var fr={engine:{label:"Engine assembly",build:vy},globe:{label:"Holographic globe",build:dy},brain:{label:"AI brain",build:fy},robot:{label:"Wireframe robot",build:py},core:{label:"Energy core",build:my},arch:{label:"System architecture",build:Ay},dna:{label:"DNA double helix",build:xy},solar:{label:"Solar system",build:yy},rocket:{label:"Model rocket",build:_y},molecule:{label:"Molecule lattice",build:by},heart:{label:"Beating heart",build:My},torus:{label:"Torus knot",build:Ey},chart:{label:"3D data chart",build:wy},crystal:{label:"Crystal cluster",build:Sy},volcano:{label:"Active volcano",build:Ty},atom:{label:"Atomic model",build:Ry}},rl=(n,t,e,i)=>{let s=new Mt;return s.setAttribute("position",new vt(n,3)),new ye(s,pr(t,e,i))},Zn=(n,t,e)=>{let i=new Mt;return i.setAttribute("position",new vt(n,3)),new ue(i,hi(t,e))};function xy(){let n=new Rt,t=new Rt;n.add(t);let e=.42,i=2.2,s=150,r=h=>{let u=[];for(let d=0;d<s;d++){let f=d/(s-1),g=(f-.5)*i,x=f*Math.PI*4+h;u.push(Math.cos(x)*e,g,Math.sin(x)*e)}return u},a=r(0),o=r(Math.PI);t.add(rl(a,"#7fe6ff",.035,.95),rl(o,"#c9a2ff",.035,.95));let l=[];for(let h=6;h<s-4;h+=8)l.push(a[h*3],a[h*3+1],a[h*3+2],o[h*3],o[h*3+1],o[h*3+2]);t.add(Zn(l,"#ff7ae0",.5));let c=xi(.55,.6,"#5ff0ff");return c.position.y=-i/2-.75,n.add(c),n.userData={label:"DNA",radius:1.3,update:(h,u)=>{t.rotation.y+=h*.5,c.userData.update(h,u)}},n}function yy(){let n=new Rt,t=new ft(new Ai(.2,2),si("#ffd24a",.85));n.add(t);let e=ve("#ffb000",.9,.85);n.add(e);let i=[[.42,.022,1.7,"#ff9f5a",.5,.05],[.6,.028,1.25,"#7fe6ff",2.1,.02],[.8,.036,1,"#5fffc0",.4,-.03],[1,.03,.82,"#ff7ae0",3.4,.04],[1.22,.048,.62,"#b0c4ff",1.3,-.02]],s=[];for(let[a,o,l,c,h,u]of i){let d=new ft(new Xn(a,.004,6,110),si(c,.42));d.rotation.x=Math.PI/2+u,d.rotation.z=h*.5,n.add(d);let f=new ft(new Si(o,12,8),si(c,.95));if(f.add(new ue(new qn(f.geometry),hi(c,.6))),d.add(f),s.push({r:a,spd:l,p:f}),u>0){let g=ve("#ffffff",.05,.8);g.position.set(o*2.4,0,0),f.add(g)}}let r=xi(.75,.5,"#ffb000");return r.position.y=-1.15,n.add(r),n.userData={label:"SOLAR SYSTEM",radius:1.4,update:(a,o)=>{for(let l of s){let c=o*l.spd+l.phase;l.p.position.set(Math.cos(c)*l.r,Math.sin(c)*l.r,0)}e.scale.setScalar(.9+.08*Math.sin(o*2.2)),t.rotation.y+=a*.3,r.userData.update(a,o)}},n}function _y(){let n=new Rt,t=new Rt;n.add(t);let e="#9b6bff",i="#5ff0ff",s=Oe(new As(.16,.38,16),e,i,.18,.9);s.position.y=.75,t.add(s);let r=Oe(new ze(.16,.19,.82,16),i,i,.1,.85);r.position.y=.16,t.add(r);let a=Oe(new Xn(.175,.016,6,24),"#ff7ae0","#ff7ae0",.3,.8);a.rotation.x=Math.PI/2,a.position.y=.28,t.add(a);let o=ve("#7fe6ff",.12,1);o.position.set(0,.48,.17),t.add(o);let l=()=>Oe(new ke(.02,.32,.2),e,i,.2,.85);for(let m=0;m<3;m++){let p=l(),M=m/3*Math.PI*2;p.position.set(Math.cos(M)*.22,-.36,Math.sin(M)*.22),p.rotation.y=-M,t.add(p)}let c=new ft(new As(.13,.55,14,1,!0),si("#ffb347",.7));c.rotation.x=Math.PI,c.position.y=-.68,t.add(c);let h=ve("#ff9a3d",.4,.9);h.position.y=-.62,t.add(h);let u=50,d=[];for(let m=0;m<u;m++)d.push((Math.random()-.5)*.14,-.72-Math.random()*.7,(Math.random()-.5)*.14);let f=new Mt;f.setAttribute("position",new vt(d,3));let g=new ye(f,pr("#ffd27a",.035,.85));g.frustumCulled=!1,t.add(g),t.rotation.z=.3;let x=xi(.55,.5,"#5ff0ff");return x.position.y=-1.15,n.add(x),n.userData={label:"ROCKET",radius:1.15,update:(m,p)=>{t.rotation.y+=m*.4,t.position.y=Math.sin(p*1.4)*.06;let M=f.attributes.position.array;for(let A=0;A<u;A++)M[A*3+1]-=m*(.9+A%7*.12),M[A*3+1]<-1.5&&(M[A*3]=(Math.random()-.5)*.1,M[A*3+1]=-.72,M[A*3+2]=(Math.random()-.5)*.1);f.attributes.position.needsUpdate=!0;let _=.75+.25*Math.sin(p*21);c.scale.set(1,_,1),h.material.opacity=(h.material.userData.baseOpacity??.9)*_,x.userData.update(m,p)}},n}function by(){let n=new Rt,t=new Rt;n.add(t);let e=[];for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)e.push([a*.55,o*.55,l*.55]);for(let a=0;a<6;a++){let o=a/6*Math.PI*2;e.push([Math.cos(o)*.95,he(-.25,.25),Math.sin(o)*.95])}let i=[];for(let a=0;a<e.length;a++)for(let o=a+1;o<e.length;o++)Math.hypot(e[a][0]-e[o][0],e[a][1]-e[o][1],e[a][2]-e[o][2])<.62&&i.push(...e[a],...e[o]);t.add(Zn(i,"#5ff0ff",.45));for(let a=0;a<e.length;a++){let o=a%3===0?"#ff7ae0":"#7fe6ff",l=new ft(new Si(a%3===0?.055:.045,12,8),si(o,.65));l.position.set(...e[a]),t.add(l)}let s=ve("#b07cff",1.5,.14);t.add(s);let r=xi(.6,.55,"#9b6bff");return r.position.y=-1.2,n.add(r),n.userData={label:"MOLECULE",radius:1.2,update:(a,o)=>{t.rotation.y+=a*.22,t.rotation.x=Math.sin(o*.25)*.18,r.userData.update(a,o)}},n}var $h=(n,t=.075)=>[t*16*Math.pow(Math.sin(n),3),t*(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n))-.12];function My(){let n=new Rt,t=new Rt;n.add(t);let e=80,i="#ff5a8a";for(let o of[1,.72,.45]){let l=[];for(let c=0;c<e;c++){let h=c/e*Math.PI*2,u=(c+1)/e*Math.PI*2,[d,f]=$h(h,.075*o),[g,x]=$h(u,.075*o),m=.26*o*Math.sin(h),p=.26*o*Math.sin(u);l.push(d,f,m,g,x,p)}t.add(Zn(l,i,.7))}let s=[];for(let o=0;o<420;o++){let l=Math.random()*Math.PI*2,c=.3+.7*Math.sqrt(Math.random()),[h,u]=$h(l,.075*c);s.push(h+he(-.02,.02),u+he(-.02,.02),.26*c*Math.sin(l)+he(-.02,.02))}t.add(rl(s,"#ffd0e0",.03,.8));let r=ve("#ff7ae0",1,.35);r.position.y=.05,t.add(r);let a=xi(.6,.55,"#ff5a8a");return a.position.y=-1.25,n.add(a),n.userData={label:"HEART",radius:1.15,update:(o,l)=>{let c=l*1.15%1,h=1+.09*Math.exp(-Math.pow((c-.12)/.055,2))+.055*Math.exp(-Math.pow((c-.3)/.06,2));t.scale.setScalar(h),r.material.opacity=(r.material.userData.baseOpacity??.35)*(.6+(h-1)*4),t.rotation.y+=o*.3,a.userData.update(o,l)}},n}function Ey(){let n=new Rt,t=new Vr(.55,.18,120,12,2,3),e=new ue(new qn(t),hi("#b48cff",.22)),i=new ye(t,pr("#7fe6ff",.02,.5));n.add(e,i);let s=ve("#9b6bff",1.6,.16);n.add(s);let r=xi(.65,.5,"#9b6bff");return r.position.y=-1.1,n.add(r),n.userData={label:"TORUS KNOT",radius:1.05,update:(a,o)=>{e.rotation.y+=a*.4,e.rotation.x+=a*.12,i.rotation.y-=a*.25,i.rotation.z=Math.sin(o*.3)*.2,r.userData.update(a,o)}},n}function wy(){let n=new Rt,t="#9b6bff",e="#5ff0ff",i=6,s=4,r=-1.05,a=-.75,o=-.62,l=.42,c=.42,h=.75,u=[];for(let m=0;m<=i;m++)u.push(r+m*l,o,a,r+m*l,o,a+s*c);for(let m=0;m<=s;m++)u.push(r,o,a+m*c,r+i*l,o,a+m*c);n.add(Zn(u,e,.22));let d=[r,o,a,r+i*l+.12,o,a,r,o,a,r,o,a+s*c+.12,r,o,a,r,o+h+.15,a];n.add(Zn(d,e,.75));let f=[];for(let m=0;m<i;m++)for(let p=0;p<s;p++){let M=new Rt,_=new ft(new ke(.24,1,.24),si(t,.2)),A=new ue(new Vn(new ke(.24,1,.24)),hi(e,.7));M.add(_,A),M.position.set(r+(m+.5)*l,o+.5,a+(p+.5)*c),n.add(M),f.push({grp:M,seed:Math.random()*6.283+m*.7+p*1.3})}let g=[["0",r-.14,o,a-.1],[String(Math.round(h*100)),r-.2,o+h,a-.1],["1",r+i*l+.12,o-.07,a-.1],["4",r,o-.07,a+s*c+.14]];for(let[m,p,M,_]of g){let A=new ei({font:"700 26px 'JetBrains Mono', monospace",color:"#bfe4ff",width:128,height:64,scale:.12});A.set(m),A.sprite.position.set(p,M,_),A.sprite.userData.noMaterialize=!0,n.add(A.sprite)}let x=xi(.85,.45,"#4fc3ff");return x.position.y=o-.55,n.add(x),n.userData={label:"3D CHART",radius:1.45,update:(m,p)=>{for(let M of f){let _=h*(.16+.84*(.5+.5*Math.sin(p*.9+M.seed)));M.grp.scale.y=_,M.grp.position.y=o+_/2}x.userData.update(m,p)}},n}function Sy(){let n=new Rt,t=[[0,0,0,1.05],[.3,.16,-.12,.66],[-.26,.1,.14,.74],[.1,-.24,.22,.5],[-.34,-.14,-.16,.56],[.24,.28,.24,.4]],e=[];for(let[r,a,o,l]of t){let c=new Rt,h=new vo(.3*l,0);h.scale(1,2.4,1),c.add(new ft(h,si("#9b6bff",.16))),c.add(new ue(new Vn(h,20),hi("#c9a2ff",.9))),c.position.set(r,o+.6*l,a),c.rotation.set(he(-.28,.28),he(0,3.14),he(-.28,.28));let u=ve("#e8d5ff",.16*l+.08,.7);u.position.y=.68*l,c.add(u),n.add(c),e.push({grp:c,tip:u,seed:he(0,6.283)})}let i=ve("#b07cff",1.5,.18);n.add(i);let s=xi(.7,.5,"#b07cff");return s.position.y=-.62,n.add(s),n.userData={label:"CRYSTAL",radius:1.15,update:(r,a)=>{n.rotation.y+=r*.08;for(let o of e)o.tip.material.opacity=(o.tip.material.userData.baseOpacity??.7)*(.55+.45*Math.sin(a*2.4+o.seed));s.userData.update(r,a)}},n}function Ty(){let n=new Rt,t=1.05,e=.26,i=1.2,s=7,r=new ft(new As(t,i,28,1,!0),si("#ff5a2a",.06));r.position.y=i/2-.55,n.add(r);for(let x=0;x<=s;x++){let m=x/s,p=-.55+m*i,M=t+(e-t)*m,_=[];for(let A=0;A<40;A++){let w=A/40*Math.PI*2,S=(A+1)/40*Math.PI*2;_.push(Math.cos(w)*M,p,Math.sin(w)*M,Math.cos(S)*M,p,Math.sin(S)*M)}n.add(Zn(_,x===s?"#ffb347":"#ff7a1a",x===s?.9:.45))}let a=[];for(let x=0;x<8;x++){let m=x/8*Math.PI*2;a.push(Math.cos(m)*t,-.55,Math.sin(m)*t,Math.cos(m)*e,-.55+i,Math.sin(m)*e)}n.add(Zn(a,"#ff7a1a",.3));let o=ve("#ff5a2a",.55,.85);o.position.y=-.55+i,n.add(o);let l=ve("#ffb347",.9,.25);l.position.y=-.55+i+.3,n.add(l);let c=70,h=[],u=[];for(let x=0;x<c;x++){let m=-.55+i+Math.random()*.9;u.push(.35+Math.random()*.5),h.push((Math.random()-.5)*.3,m,(Math.random()-.5)*.3)}let d=new Mt;d.setAttribute("position",new vt(h,3));let f=new ye(d,pr("#ffd27a",.03,.9));f.frustumCulled=!1,n.add(f);let g=xi(1.05,.4,"#ff7a1a");return g.position.y=-.95,n.add(g),n.userData={label:"VOLCANO",radius:1.4,update:(x,m)=>{n.rotation.y+=x*.06;let p=d.attributes.position.array;for(let _=0;_<c;_++)p[_*3+1]+=x*u[_],p[_*3]+=Math.sin(m*2+_)*x*.05,p[_*3+1]>1.6&&(p[_*3]=(Math.random()-.5)*.2,p[_*3+1]=-.55+i,p[_*3+2]=(Math.random()-.5)*.2);d.attributes.position.needsUpdate=!0;let M=.5+.5*Math.sin(m*1.6);o.material.opacity=(o.material.userData.baseOpacity??.85)*(.55+.45*M),o.scale.setScalar(.5+.12*M),l.scale.setScalar(.9+.1*Math.sin(m*.8)),g.userData.update(x,m)}},n}function Ry(){let n=new Rt,t=new ft(new Ai(.16,2),si("#ffd24a",.85));n.add(t);let e=ve("#ffb000",.5,.85);n.add(e);let i=[];for(let a=0;a<30;a++)i.push(he(-.13,.13),he(-.13,.13),he(-.13,.13));n.add(rl(i,"#fff1b8",.02,.7));let s=[];for(let a=0;a<3;a++){let o=new Rt;o.rotation.set(a*Math.PI/3,a*1.1,.35*(a-1)),n.add(o);let l=.85,c=.85*(.55+a*.08),h=["#5ff0ff","#ff7ae0","#7dffc0"][a],u=72,d=[];for(let g=0;g<u;g++){let x=g/u*Math.PI*2,m=(g+1)/u*Math.PI*2;d.push(Math.cos(x)*l,Math.sin(x)*c,0,Math.cos(m)*l,Math.sin(m)*c,0)}o.add(Zn(d,h,.5));let f=ve(h,.12,1);o.add(f),s.push({a:l,b:c,e:f,spd:1.4-a*.3,ph:a*2.1})}let r=xi(.6,.5,"#5ff0ff");return r.position.y=-1.15,n.add(r),n.userData={label:"ATOM",radius:1.15,update:(a,o)=>{for(let l of s){let c=o*l.spd+l.ph;l.e.position.set(Math.cos(c)*l.a,Math.sin(c)*l.b,0)}t.rotation.y+=a*.6,e.scale.setScalar(.5+.04*Math.sin(o*3.1)),r.userData.update(a,o)}},n}var Cy=[[/dna|gene|genetic|genome|helix/i,"dna"],[/rocket|spacecraft|launch|missile|shuttle/i,"rocket"],[/molecul|chemistry|compound|bond|molecular/i,"molecule"],[/heart|love|cardiac|cardio/i,"heart"],[/knot|torus/i,"torus"],[/graph|chart|data|bar|statistic|plot|analytics/i,"chart"],[/crystal|gem|diamond|quartz|mineral/i,"crystal"],[/volcano|lava|eruption|magma|volcanic/i,"volcano"],[/planet|solar|space|orbit|universe|galaxy|star|astronomy|mars|jupiter|saturn/i,"solar"],[/brain|neural|ai|mind|intelligence|synapse/i,"brain"],[/earth|world|globe|map|country|continent|geograph/i,"globe"],[/robot|android|bot|droid|humanoid/i,"robot"],[/engine|motor|gear|turbine|machine|piston/i,"engine"],[/architecture|system|network|software|app|pipeline|stack/i,"arch"]];function Py(n){let t=String(n||"");if(/physic|quantum|atom|electron|proton|neutron|nucleus/i.test(t))return"atom";for(let[e,i]of Cy)if(e.test(t))return i;return"core"}var Iy={red:.99,orange:.075,yellow:.135,green:.36,teal:.465,cyan:.5,blue:.62,violet:.76,magenta:.86,white:null,rainbow:"cycle"};function Dy(n,t){if(!t||t==="none")return;let e=Iy[t];if(e===void 0)return;let i=[];if(n.traverse(s=>{if(s.userData&&s.userData.noMaterialize)return;let r=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(let a of r){let o=a.color||a.uniforms&&a.uniforms.uC&&a.uniforms.uC.value;o&&o.isColor&&i.push({m:a,c:o})}}),!!i.length){for(let s of i){let r={};s.c.getHSL(r),s.m.userData.tintBase={h:r.h,s:r.s,l:r.l},e!=="cycle"&&(e===null?s.c.setHSL(0,Math.min(r.s,.12),Math.max(r.l,.75)):s.c.setHSL(e,Math.min(1,r.s*1.05),r.l))}if(e==="cycle"){let s=n.userData.update;n.userData.update=(r,a)=>{s&&s(r,a);for(let o of i){let l=o.m.userData.tintBase||{h:0,s:.8,l:.6};o.c.setHSL((a*.07+l.l*.5+(o.m.userData.tintPhase||0))%1,Math.max(l.s,.7),l.l)}},i.forEach((r,a)=>{r.m.userData.tintPhase=a*.09})}}}var al=class{constructor(t,e,i){this.scene=t,this.camera=e,this.sys=i,this.group=new Rt,this.group.name="holoObjects",t.add(this.group),this.items=[],this.selected=null,this.hovered=null,this.t=0,this.ray=new Mo,this.drag=null,this.selRing=new ft(new Te(.98,1,96),new xe({color:"#ff5ad8",transparent:!0,opacity:0,side:se,blending:At,depthWrite:!1,depthTest:!1})),this.hoverRing=new ft(new Te(.985,1,96),new xe({color:"#7fe9ff",transparent:!0,opacity:0,side:se,blending:At,depthWrite:!1,depthTest:!1})),t.add(this.selRing,this.hoverRing),this.label=new ei({font:"700 28px Orbitron, sans-serif",color:"#f0dcff",width:512,height:56,scale:.2}),t.add(this.label.sprite)}spawn(t){let e=String(t||"").split("|"),i=e[0].trim(),s=(e[1]||"").trim()||null,r=(e[2]||"").trim().toLowerCase()||null;if(i==="auto"||!fr[i]){let f=Py(s||i);i=f==="auto"?"core":f}let a=fr[i];if(!a)return null;this.items.length>=5&&this.remove(this.items[0]);let o=a.build();o.userData.kind=i,o.userData.labelText=s||a.label,o.userData.label=String(o.userData.labelText).toUpperCase(),o.userData.tint=r;try{Dy(o,r)}catch(f){console.error("holo tint",f)}let l=[[-1.9,.5],[1.9,.5],[-1.6,-1.2],[1.6,-1.2],[0,1.5]],c=new Set(this.items.map(f=>f.userData.slot)),h=l.findIndex((f,g)=>!c.has(g));o.userData.slot=h<0?0:h;let[u,d]=l[o.userData.slot];return o.position.set(u,d,3.2),o.scale.setScalar(.7),this.group.add(o),this.items.push(o),this.sys.mat.materialize(o,{count:900,duration:1.3}),this.select(o),this.sys.emit("object",{action:"spawn",label:o.userData.label}),o}spawnAt(t,e,i=1,{stage:s=!1}={}){let r=fr[t];if(!r)return null;let a=r.build();return a.userData.kind=t,a.userData.stage=s,a.userData.slot=-1,a.userData.labelText=a.userData.labelText||r.label,a.userData.label=String(a.userData.labelText).toUpperCase(),a.position.copy(e),a.scale.setScalar(i),this.group.add(a),this.items.push(a),this.sys.mat.materialize(a,{count:1400,duration:1.1}),a}remove(t){t&&(this.items=this.items.filter(e=>e!==t),this.selected===t&&(this.selected=null),this.hovered===t&&(this.hovered=null),this.sys.mat.dematerialize(t,{count:600,duration:.8,onDone:()=>tf(t)}))}clear(){[...this.items].forEach(t=>this.remove(t))}select(t){this.selected=t}_rayFrom(t,e){let i=new Z(t/innerWidth*2-1,-(e/innerHeight)*2+1);return this.ray.setFromCamera(i,this.camera),this.ray.ray}pick(t,e){let i=this._rayFrom(t,e),s=null,r=1e9;for(let a of this.items){if(!a.visible)continue;let o=a.getWorldPosition(new P),l=a.userData.radius*a.scale.x;if(i.distanceSqToPoint(o)<=l*l){let h=o.distanceTo(this.camera.position);h<r&&(r=h,s=a)}}return s}hover(t,e){return this.hovered=t==null?null:this.pick(t,e),this.hovered}beginDrag(t,e,i){this.select(t);let s=this._rayFrom(e,i),r=t.position.clone(),a=r.clone().sub(s.origin).dot(s.direction),o=s.origin.clone().addScaledVector(s.direction,a);this.drag={obj:t,dist:a,offset:r.sub(o)}}dragTo(t,e,i){if(!this.drag||this.drag.obj!==t)return;let s=this._rayFrom(e,i),r=s.origin.clone().addScaledVector(s.direction,this.drag.dist).add(this.drag.offset);t.userData.target=r}endDrag(){this.drag=null}rotateBy(t,e){let i=this.camera.getWorldDirection(new P);t.rotateOnWorldAxis(i,e)}rotateXY(t,e,i){t.rotateOnWorldAxis(new P(0,1,0),e),t.rotateOnWorldAxis(new P(1,0,0),i)}setScale(t,e){t.scale.setScalar(Xt(e,.3,3))}update(t){this.t+=t;for(let s of this.items){try{s.userData.update?.(t*(xt.reduced?.4:1)*xt.speed,this.t)}catch(r){console.error("holo object",r),s.userData.update=null}s.userData.target&&s.position.lerp(s.userData.target,1-Math.exp(-t*16))}let e=(s,r,a)=>{if(!r||!this.items.includes(r)){s.material.opacity=Ce(s.material.opacity,0,8,t);return}s.position.copy(r.getWorldPosition(new P)),s.quaternion.copy(this.camera.quaternion),s.scale.setScalar(r.userData.radius*r.scale.x*(1.05+.02*Math.sin(this.t*4))),s.material.opacity=Ce(s.material.opacity,a,8,t)};e(this.selRing,this.selected,this.drag?1:.7),e(this.hoverRing,this.hovered!==this.selected?this.hovered:null,.6);let i=this.selected&&this.items.includes(this.selected)?this.selected:null;if(i){let s=i.getWorldPosition(new P);this.label.set(`${i.userData.label}${this.drag?" \xB7 HELD":""}`),this.label.sprite.position.set(s.x,s.y-i.userData.radius*i.scale.x-.25,s.z),this.label.sprite.material.opacity=Ce(this.label.sprite.material.opacity,.95,6,t)}else this.label.sprite.material.opacity=Ce(this.label.sprite.material.opacity,0,6,t)}};var gf=.9,ol=class{constructor(t,e){this.sys=t,this.el=document.createElement("div"),this.el.id="laser",this.el.innerHTML='<svg viewBox="0 0 40 40"><circle class="lz-dwell" cx="20" cy="20" r="16"/></svg><i></i>',document.body.appendChild(this.el),this.on=!1,this.x=0,this.y=0,this.vis=0,this.target=null,this.dwell=0;let i=new Mt;i.setAttribute("position",new zt(new Float32Array(6),3)),this.beam=new ms(i,new De({color:"#ff4fd8",transparent:!0,opacity:0,blending:At,depthWrite:!1,depthTest:!1})),this.beam.frustumCulled=!1,e.add(this.beam),this._a=new P,this._b=new P}set(t){this.on=!!t,t&&(this.x=this.vis<.05?t.x:this.x+(t.x-this.x)*.55,this.y=this.vis<.05?t.y:this.y+(t.y-this.y)*.55,this.track=t.track)}update(t,e){if(this.vis=Ce(this.vis,this.on?1:0,14,t),this.el.style.opacity=this.vis.toFixed(3),this.el.style.transform=`translate(${this.x}px, ${this.y}px)`,this.on&&this.track){let r=this.track.lm;e.toLocal(r[5].x,r[5].y,r[5].z,this._a),e.toLocal(r[8].x,r[8].y,r[8].z,this._b),this.beam.geometry.attributes.position.array.set([this._a.x,this._a.y,this._a.z,this._b.x,this._b.y,this._b.z]),this.beam.geometry.attributes.position.needsUpdate=!0}if(this.beam.material.opacity=this.vis*.9*xt.glow,!this.on){this._clear();return}this.el.style.visibility="hidden";let i=document.elementFromPoint(this.x,this.y);this.el.style.visibility="";let s=i?i.closest("[data-holo-target]"):null;s!==this.target&&(this._clear(),this.target=s,s&&s.classList.add("laser-hover")),this.sys.objects.hover(this.x,this.y),s&&(this.dwell+=t,this.el.style.setProperty("--dwell",Xt(this.dwell/gf).toFixed(3)),this.dwell>=gf&&(s.click(),this.sys.emit("laser_click",{label:(s.textContent||"").trim().slice(0,40)}),this._clear(),this.cool=.8))}_clear(){this.target&&this.target.classList.remove("laser-hover"),this.target=null,this.dwell=0,this.el.style.setProperty("--dwell","0")}};var Qr={enabled:!0,orb:!0,shield:!0,blast:!0,panel:!0,wireframe:!0,portal:!0,objects:!0,laser:!0,particle_density:1,glow:1,speed:1,quality:"ultra",auto_protect:!1,sensitivity:.5,reduced_motion:!1,blast_cooldown:1.6,panel_offset:1,avatar:!0,ar_mirror:!0,wake_hologram:!0},ll=class{constructor(t){this.core=t,this.settings={...Qr},this.listeners={},this.tweens=new ko,this.failed=new Set,this.airMouse=!1,this.lastHandsAt=-1,this.now=0,this.mouse={orb:!1,down:!1,x:innerWidth/2,y:innerHeight/2,shield:!1,panel:!1},this.status={tracking:"camera off",gesture:"IDLE",active:[]},t.scene.add(t.camera),this.space=new Wo(t.camera,6),this.tracker=new qo,this.gestures=new Yo(this),this.mat=new nl,this.orbs=[new Jr(this.space.group),new Jr(this.space.group)],this.shield=new Zo(this.space.group),this.blasts=[0,1].map(()=>new Jo(t.scene,t.camera,{onImpact:()=>t.impact?.(),onFlash:e=>this.emit("flash",e)})),this.panel=new Ko(this.space.group),this.wire=new tl(this.space.group),this.portal=new el(this.space.group,this),this.objects=new al(t.scene,t.camera,this),this.laser=new ol(this,this.space.group),this.space.resize(),window.addEventListener("resize",()=>this.space.resize()),this.on("blast",({track:e,screen:i})=>this.fireBlast(e,i)),this.on("portal",()=>this.portal.openPortal()),t.systems.push(this)}on(t,e){(this.listeners[t]||=[]).push(e)}emit(t,e={}){for(let i of this.listeners[t]||[])try{i(e)}catch(s){console.error(`holo event ${t}`,s)}}applySettings(t={}){this.settings={...Qr,...t};let e=this.settings;xt.enabled=!!e.enabled,xt.speed=Number(e.speed)||1,xt.glow=Number(e.glow)||1,xt.density=Number(e.particle_density)||1,xt.reduced=!!e.reduced_motion||matchMedia?.("(prefers-reduced-motion: reduce)")?.matches||!1,this.panel.offset=Number(e.panel_offset)||1,this.wire.enabled=!!e.wireframe,this.core.avatar&&(this.core.avatar.enabled=e.avatar!==!1&&!!e.enabled),this.core.quality&&(this.core.quality.protect=!!e.auto_protect),this.core.quality?.setMode(e.quality||"ultra"),e.enabled||(this.portal.close(),this.mouse.orb=this.mouse.shield=this.mouse.panel=!1)}effectOn(t){return this.settings.enabled&&this.settings[t]}setHands(t){let e=performance.now()/1e3,i=this.lastHandsAt<0?1/30:Math.min(.2,e-this.lastHandsAt);this.lastHandsAt=e,this.airMouse=!!(t&&t.air);let s=t&&t.present?t.hands&&t.hands.length?t.hands:t.lm?[{lm:t.lm,pose:t.pose,pinchRatio:t.pinchRatio,side:"Unknown",score:1}]:[]:[];this.tracker.update(s,i),this.frame=this.gestures.update(this.tracker.tracks,i)}setAppContext(t){this.panel.setContext(t)}fireBlast(t,e){if(!this.effectOn("blast"))return;let i=this.blasts.find(a=>!a.busy)||this.blasts[0],s=new P,r=e||(t?this.space.toScreen(t.palm.x,t.palm.y):{x:this.mouse.x,y:this.mouse.y});t?this.space.toLocal(t.palm.x,t.palm.y,0,s):this.space.screenToLocal(r.x,r.y,s),s.z+=.3,this.space.group.localToWorld(s),i.fire(s,new P(0,0,0),r),this.emit("blast_fired",{})}toggleMouseOrb(){this.mouse.orb=!this.mouse.orb,this.emit("fx",{orb:this.mouse.orb})}toggleMouseShield(){this.mouse.shield=!this.mouse.shield,this.mouse.shield&&this.shield.ripple(),this.emit("shield",{on:this.mouse.shield})}toggleMousePanel(){this.mouse.panel=!this.mouse.panel,this.emit("panel",{on:this.mouse.panel})}togglePortal(){this.effectOn("portal")&&this.portal.toggle()}spawn(t){if(this.effectOn("objects"))return this.objects.spawn(t)}removeSelected(){this.objects.remove(this.objects.selected)}update(t,e,i){if(this.now=e,this.tweens.update(t),performance.now()/1e3-this.lastHandsAt>.6){let h=Math.min(t,.1);this.tracker.update([],h),this.frame=this.gestures.update(this.tracker.tracks,h)}let s=this.frame||{orb:[],hands:[]},r=this.space,a=xt.enabled?t*xt.speed:t,o=new P;this.safe("orb",()=>{let h=new Set;if(this.effectOn("orb")){for(let u of s.orb){let d=u.track,f=this.orbs[d.id];h.add(f);let g=d.lm,x=(d.palm.x*2+g[9].x)/3,m=(d.palm.y*2+g[9].y)/3;r.toLocal(x,m,0,o),o.z+=.35;let p=r.s*d.size,M=.55+Math.min(1,d.speed*.8)*.5+d.confidence*.3;f.follow(o,p,u.compress,u.charge,M,d.roll,d.spread)}if(this.mouse.orb){let u=this.orbs[1];h.add(u),r.screenToLocal(this.mouse.x,this.mouse.y,o),u.follow(o,1.1,this.mouse.down?1:0,0,.9)}}for(let u of this.orbs)h.has(u)||u.release(),u.update(a,i)}),this.safe("shield",()=>{let h=this.effectOn("shield")&&(!!s.shield||this.mouse.shield);if(s.shield){let u=s.shield.track;r.toLocal(u.palm.x,u.palm.y,0,o),this.shield.set(h,o,r.s*u.size)}else this.mouse.shield?(r.screenToLocal(this.mouse.x,this.mouse.y,o),this.shield.set(h,o,1.2)):this.shield.set(!1);this.shield.update(a)}),this.safe("panel",()=>{let h=this.effectOn("panel")&&(!!s.panel||this.mouse.panel);if(s.panel){let u=s.panel.track;r.toLocal(u.palm.x,u.palm.y,0,o),this.panel.set(h,o,r.s*u.size,u.confidence)}else this.mouse.panel?(r.screenToLocal(this.mouse.x,this.mouse.y+60,o),this.panel.set(h,o,1.1,1)):this.panel.set(!1);this.panel.update(a)}),this.safe("blast",()=>{for(let h of this.blasts)h.update(a)}),this.safe("wireframe",()=>this.wire.update(t,this.tracker.tracks,r,i,this.core.quality?.params.trails!==!1,h=>this._handColor(h))),this.safe("laser",()=>{this.laser.set(this.effectOn("laser")?s.laser:null),this.laser.update(t,r)}),this.safe("portal",()=>this.portal.update(a,r,i)),this.safe("objects",()=>{let h=this.core.avatar?this.core.avatar.vis:0,u=this.gestures.grab;for(let d of this.objects.items){let f=d.userData;if(f.wake){if(u&&u.obj===d||this.objects.drag?.obj===d){f.wake=!1;continue}f.home||(f.home={x:d.position.x,y:d.position.y,s:d.scale.x}),f.aside=(f.aside||0)+((h>.2?1:0)-(f.aside||0))*Math.min(1,t*3),d.position.x=f.home.x-.55*f.aside,d.position.y=f.home.y-.3*f.aside,d.scale.setScalar(f.home.s*(1-.3*f.aside))}}this.objects.update(t)}),this.safe("materializer",()=>this.mat.update(a||t));let l=this.tracker.tracks.filter(h=>h.present),c=[];this.orbs.some(h=>h.vis>.1)&&c.push("plasma orb"),this.shield.amount>.1&&c.push("shield"),this.panel.amount>.1&&c.push("control panel"),this.blasts.some(h=>h.busy)&&c.push("repulsor blast"),this.portal.amount>.1&&c.push("portal"),this.laser.vis>.1&&c.push("laser"),this.gestures.grab&&c.push("grab"),this.core.fxFocus=Math.min(1,Math.max(...this.orbs.map(h=>h.vis),this.shield.amount,this.panel.amount,this.portal.amount)),this.status={hands:l.length,gesture:this.gestures.state,active:c,handInfo:l.map(h=>({side:h.side,pose:h.pose,conf:Math.round(h.confidence*100)}))}}_handColor(t){return t?this.gestures.grab&&this.gestures.grab.track===t?new ct("#ffd27a"):t.pinch?new ct("#ffffff"):this.airMouse?new ct("#b98cff"):new ct("#7ff3ff"):new ct("#7ff3ff")}safe(t,e){if(!this.failed.has(t))try{e()}catch(i){this.failed.add(t),console.error(`[holo] effect "${t}" failed and was disabled:`,i),this.emit("effect_error",{name:t,error:String(i&&i.message||i)})}}};var ri=(n,t=document)=>t.querySelector(n),vf=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Kn=[["engine","ENGINE ASSEMBLY"],["globe","HOLOGRAPHIC GLOBE"],["brain","AI BRAIN"],["robot","WIREFRAME ROBOT"],["core","ENERGY CORE"],["arch","SYSTEM ARCHITECTURE"]];function xf({holo:n,scene:t,S:e,call:i,toast:s,openResearch:r,setModule:a}){let o=document.createElement("section");o.id="holo-ws",o.innerHTML=`
    <div class="ws-glass">
      <header class="ws-bar">
        <i class="ws-dots"><b></b><b></b><b></b></i>
        <span class="ws-title">HOLOGRAPHIC WORKSPACE <em id="ws-name">ENGINE ASSEMBLY</em></span>
        <span class="ws-hint">\u{1F90F} pinch-drag rotate \xB7 pull to zoom \xB7 \u261D point &amp; hold to pick \xB7 \u270C next \xB7 \u{1F64C} close</span>
        <button class="ws-x" data-ws="close" title="Close (Esc)">\u2715</button>
      </header>
      <aside class="ws-left">
        <div class="ws-tools">
          <button data-ws="research" title="Research workspace">\u2315</button>
          <button data-ws="vision" title="Analyse my screen">\u{1F441}</button>
          <button data-ws="agents" title="Agents">\u{1F6F0}</button>
          <button data-ws="system" title="System monitor">\u{1F4CA}</button>
        </div>
        <div class="ws-card"><h4>PARAMETERS</h4><div id="ws-params"></div></div>
        <div class="ws-card"><h4>TELEMETRY</h4><dl id="ws-tele"></dl></div>
      </aside>
      <div class="ws-stage" id="ws-stage"><svg id="ws-lines"></svg><div id="ws-callouts"></div><div class="ws-reticle"></div></div>
      <aside class="ws-right">
        <div class="ws-card"><h4>SCHEMATIC</h4><canvas id="ws-schem" width="260" height="130"></canvas>
          <div class="ws-big"><div><b id="ws-cpu">--</b><small>%</small><label>CPU LOAD</label></div><div><b id="ws-mem">--</b><small>%</small><label>MEMORY</label></div></div></div>
        <div class="ws-card"><h4>MENU</h4><ul id="ws-menu">${Kn.map(([v,y])=>`<li data-kind="${v}"><span>${y}</span><i></i></li>`).join("")}</ul></div>
      </aside>
      <footer class="ws-foot">
        <button data-ws="explode">\u21C6 ASSEMBLE</button><button data-ws="spin">\u27F3 AUTO-SPIN: ON</button><button data-ws="reset">\u2316 RESET VIEW</button>
        <span id="ws-status">READY</span>
      </footer>
    </div>`,document.body.append(o);let l={open:!1,kind:"engine",obj:null,spin:!0,sel:0,dwell:null,dwellT:0,schem:null,t:0,palmPrev:null,grabStart:null};n.workspace=l;function c(){let v=ri("#ws-stage").getBoundingClientRect(),y=v.left+v.width/2,T=v.top+v.height/2,N=t.camera,D=3,U=new P(y/innerWidth*2-1,-(T/innerHeight)*2+1,.5).unproject(N).sub(N.position).normalize(),O=(D-N.position.z)/U.z,F=N.position.clone().addScaledVector(U,O),X=2*Math.tan(gi.degToRad(N.fov/2))*Math.abs(N.position.z-D);return{pos:F,unitsPerPx:X/innerHeight,h:v.height}}function h(v,{quiet:y=!1}={}){Kn.find(D=>D[0]===v)||(v="engine"),l.kind=v,l.sel=Kn.findIndex(D=>D[0]===v),l.obj&&(n.objects.remove(l.obj),l.obj=null);let T=c();if(l.obj=n.objects.spawnAt(v,T.pos,1,{stage:!0}),!l.obj)return;let N=T.h*.4*T.unitsPerPx/(l.obj.userData.radius||1.2);l.obj.scale.setScalar(N),l.obj.userData.baseScale=N,l.obj.userData.home=T.pos.clone(),l.obj.userData.callouts?.forEach(D=>{D.tx.sprite.visible=!1,D.ln.visible=!1}),ri("#ws-name").textContent=Kn[l.sel][1],o.querySelectorAll("#ws-menu li").forEach((D,U)=>D.classList.toggle("on",U===l.sel)),o.querySelector('[data-ws="explode"]').style.display=l.obj.userData.setExploded?"":"none",o.querySelector('[data-ws="explode"]').textContent=l.obj.userData.exploded?"\u21C6 ASSEMBLE":"\u21C6 EXPLODE",x(),M(),y||s("\u25C8",Kn[l.sel][1],"materialised in the workspace")}function u(){l.open||(l.open=!0,t.wsOpen=!0,o.classList.add("open"),document.body.classList.add("ws-open","workspace"),ri("#b-ws")?.classList.add("on"),n.objects.items.filter(v=>v.userData.wake).forEach(v=>n.objects.remove(v)),n.objects.items.forEach(v=>{v.userData.stage||(v.userData.wsHidden=!0,v.visible=!1)}),setTimeout(()=>h(l.kind,{quiet:!0}),380),n.emit("workspace_state",{open:!0}))}function d(){l.open&&(l.open=!1,t.wsOpen=!1,o.classList.remove("open"),document.body.classList.remove("ws-open","workspace"),ri("#b-ws")?.classList.remove("on"),l.obj&&(n.objects.remove(l.obj),l.obj=null),n.objects.items.forEach(v=>{v.userData.wsHidden&&(v.userData.wsHidden=!1,v.visible=!0)}),ri("#ws-callouts").innerHTML="",ri("#ws-lines").innerHTML="",n.emit("workspace_state",{open:!1}))}let f=v=>v??!l.open?u():d();function g(v=1){h(Kn[(l.sel+v+Kn.length)%Kn.length][0])}function x(){let v=ri("#ws-callouts");v.innerHTML="",ri("#ws-lines").innerHTML="",l.callouts=(l.obj?.userData.callouts||[]).map(y=>{let T=document.createElement("div");T.className="ws-call",T.textContent=y.p.label,v.append(T);let N=document.createElementNS("http://www.w3.org/2000/svg","polyline");return ri("#ws-lines").append(N),{c:y,d:T,ln:N}})}let m=new P;function p(){if(!l.callouts?.length||!l.obj)return;let v=ri("#ws-stage").getBoundingClientRect();l.callouts.forEach(({c:y,d:T,ln:N},D)=>{y.p.obj.getWorldPosition(m),m.project(t.camera);let U=(m.x*.5+.5)*innerWidth-v.left,O=(-m.y*.5+.5)*innerHeight-v.top,F=y.p.labelDir.x>=0,X=F?Math.min(v.width-8,U+70):Math.max(8,U-70),k=O+y.p.labelDir.y*-46;T.style.transform=`translate(${F?X+6:X-6}px, ${k-10}px) translateX(${F?0:-100}%)`,N.setAttribute("points",`${U},${O} ${X},${k} ${F?X+4:X-4},${k}`);let j=l.obj.userData.exploded===!1?0:1;T.style.opacity=j,N.style.opacity=j*.8})}function M(){let v=[],y=[],T=new ae,N=new ae;if(!l.obj){l.schem=null;return}l.obj.updateWorldMatrix(!0,!0),N.copy(l.obj.matrixWorld).invert(),l.obj.traverse(O=>{let F=O.geometry?.attributes?.position;if(!F||O.isSprite||O.userData.noMaterialize||!O.visible)return;T.multiplyMatrices(N,O.matrixWorld);let X=new P,k=new P;if(O.isLineSegments){let j=Math.max(1,Math.floor(F.count/2/900))*2;for(let nt=0;nt+1<F.count;nt+=j)X.fromBufferAttribute(F,nt).applyMatrix4(T),k.fromBufferAttribute(F,nt+1).applyMatrix4(T),v.push(X.x,X.y,X.z,k.x,k.y,k.z)}else if(O.isPoints){let j=Math.max(1,Math.floor(F.count/700));for(let nt=0;nt<F.count;nt+=j)X.fromBufferAttribute(F,nt).applyMatrix4(T),y.push(X.x,X.y,X.z)}});let D=0;for(let O of[v,y])for(let F=0;F<O.length;F+=3)D=Math.max(D,O[F]*O[F]+O[F+1]*O[F+1]+O[F+2]*O[F+2]);let U=Math.max(.3,Math.sqrt(D)||l.obj.userData.radius||1.2);l.schem={segs:v,pts:y,r:l.schem&&l.schem.obj===l.obj?l.schem.r+(U-l.schem.r)*.35:U,obj:l.obj}}function _(){let v=ri("#ws-schem"),y=v.getContext("2d"),T=l.schem;y.clearRect(0,0,v.width,v.height),y.strokeStyle="rgba(120,150,255,.15)",y.lineWidth=1;for(let j=0;j<v.width;j+=20)y.beginPath(),y.moveTo(j,0),y.lineTo(j,v.height),y.stroke();for(let j=0;j<v.height;j+=20)y.beginPath(),y.moveTo(0,j),y.lineTo(v.width,j),y.stroke();if(!T)return;let N=l.t*.5,D=Math.cos(N),U=Math.sin(N),O=v.height*.46/T.r,F=v.width/2,X=v.height/2,k=(j,nt,pt)=>[F+(j*D+pt*U)*O,X-(nt*.9+(pt*D-j*U)*.15)*O];y.strokeStyle="rgba(95,240,255,.75)",y.beginPath();for(let j=0;j<T.segs.length;j+=6){let nt=k(T.segs[j],T.segs[j+1],T.segs[j+2]),pt=k(T.segs[j+3],T.segs[j+4],T.segs[j+5]);y.moveTo(nt[0],nt[1]),y.lineTo(pt[0],pt[1])}y.stroke(),y.fillStyle="rgba(176,140,255,.85)";for(let j=0;j<T.pts.length;j+=3){let nt=k(T.pts[j],T.pts[j+1],T.pts[j+2]);y.fillRect(nt[0],nt[1],1.4,1.4)}}function A(){let v=e.metrics||{},y=(U,O,F="%",X=100,k="0,229,255")=>`<div class="ws-row"><label>${U}</label><div class="ws-meter"><i style="width:${Math.min(100,O/X*100)||0}%;--c:${k}"></i></div><b>${O==null||O<0?"N/A":(F==="%"?O.toFixed(0):O.toFixed(1))+F}</b></div>`;ri("#ws-params").innerHTML=y("CPU",v.cpu,"%",100,"0,229,255")+y("MEM",v.mem,"%",100,"176,110,255")+y("NET",v.net," MB/s",10,"60,255,214")+y("GPU",v.gpu,"%",100,"255,80,205");let T=n.status||{},N=t.quality,D=l.obj?l.obj.userData.parts?.length||l.schem?.segs.length/6|0:0;ri("#ws-tele").innerHTML=`<dt>RENDER</dt><dd>${N?N.fps.toFixed(0)+" FPS \xB7 "+N.level.toUpperCase():"2D"}</dd>
      <dt>HANDS</dt><dd>${T.hands||0} \xB7 ${vf(T.gesture||"IDLE")}</dd><dt>CAMERA</dt><dd>${vf((e.camState||"off").toUpperCase())}</dd>
      <dt>ELEMENTS</dt><dd>${D}</dd><dt>MODE</dt><dd>${l.obj?.userData.exploded===!1?"ASSEMBLED":"EXPLODED"}</dd>`,ri("#ws-cpu").textContent=v.cpu!=null?v.cpu.toFixed(0):"--",ri("#ws-mem").textContent=v.mem!=null?v.mem.toFixed(0):"--"}o.addEventListener("click",v=>{let y=v.target.closest("#ws-menu li");if(y){h(y.dataset.kind);return}let T=v.target.closest("[data-ws]");T&&w(T.dataset.ws)});function w(v){v==="close"?d():v==="explode"&&l.obj?.userData.setExploded?(l.obj.userData.setExploded(!l.obj.userData.exploded),o.querySelector('[data-ws="explode"]').textContent=l.obj.userData.exploded?"\u21C6 ASSEMBLE":"\u21C6 EXPLODE"):v==="spin"?(l.spin=!l.spin,o.querySelector('[data-ws="spin"]').textContent=`\u27F3 AUTO-SPIN: ${l.spin?"ON":"OFF"}`):v==="reset"&&l.obj?(l.obj.rotation.set(0,0,0),l.obj.scale.setScalar(l.obj.userData.baseScale),l.obj.position.copy(l.obj.userData.home),l.obj.userData.target=null):v==="research"?(d(),r?.()):v==="vision"?i("sendText","Look at my screen and tell me what you see."):v==="agents"?(d(),a?.("agents")):v==="system"&&(d(),a?.("system"))}document.addEventListener("keydown",v=>{if(!l.open||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return;let y=v.key;y==="Escape"?(d(),v.stopPropagation()):y==="ArrowDown"||y==="ArrowRight"?(g(1),v.preventDefault()):y==="ArrowUp"||y==="ArrowLeft"?(g(-1),v.preventDefault()):y.toLowerCase()==="e"?w("explode"):y.toLowerCase()==="r"&&w("reset")},!0),window.addEventListener("resize",()=>{if(l.open&&l.obj){let v=c();l.obj.userData.home=v.pos.clone(),l.obj.position.copy(v.pos)}});let S=0,E=0;function b(v){if(l.t+=v,!l.open)return;let y=l.obj;if(y){let U=n.gestures.grab&&n.gestures.grab.obj===y;l.spin&&!U&&(y.rotation.y+=v*.18);let O=n.tracker.tracks.find(F=>F.present&&F.openness>.6&&!F.pinch&&F.pose!=="point");if(O&&!U){if(y.rotation.y+=O.vel.x*v*5,l.palmPrev!=null){let F=O.roll-l.palmPrev;Math.abs(F)<.4&&(y.rotation.z-=F*.8)}l.palmPrev=O.roll}else l.palmPrev=null}let T=n.frame,N=T&&T.laser,D=null;if(N){let U=document.elementFromPoint(N.x,N.y);D=U&&U.closest("#holo-ws #ws-menu li, #holo-ws [data-ws]")}D!==l.dwell&&(l.dwell?.classList.remove("dwell"),l.dwell=D,l.dwellT=0,D?.classList.add("dwell")),D&&(l.dwellT+=v,D.style.setProperty("--dwell",Math.min(1,l.dwellT/1)),l.dwellT>=1&&(l.dwellT=-1.5,D.click())),p(),E-=v,E<=0&&(E=.08,(l.schemBuild=(l.schemBuild||0)+1)%5===0&&M(),_()),S-=v,S<=0&&(S=.5,A())}return t.systems.push({update:v=>{try{b(v)}catch(y){console.error("[workspace]",y)}}}),{open:u,close:d,toggle:f,next:g,setStage:h,get isOpen(){return l.open},state:l}}var _e=n=>document.querySelector(n),ta=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ea=en.map(n=>n.key);function yf({scene:n,S:t,call:e,toast:i,addLog:s}){let r=null;if(!n.fallback2d)try{r=new ll(n)}catch(A){console.error("holographic system failed to start",A),s("err","ERR: holographic effects unavailable \u2014 "+A.message)}t.tools=[],t.module=null,t.camState="off",t.consentAsked=!1,t.metrics={},window.__jarvis.holo=r,r&&(r.on("blast_fired",()=>{xt.reduced||document.body.classList.add("fx-blast"),setTimeout(()=>document.body.classList.remove("fx-blast"),420)}),r.on("flash",A=>{if(xt.reduced||!A)return;let w=_e("#fx-flash");w.style.setProperty("--fx",`${A.x}px`),w.style.setProperty("--fy",`${A.y}px`),w.classList.remove("on"),w.offsetWidth,w.classList.add("on")}),r.on("portal",()=>i("\u25CE","ENERGY PORTAL","select a module")),r.on("workspace",()=>u()),r.on("module",({key:A})=>a(A)),r.on("object",({label:A})=>i("\u25C8",A,"hologram materialised")),r.on("grab",({name:A})=>M(`grabbed ${A}`)),r.on("effect_error",({name:A,error:w})=>{i("\u26A0","EFFECT DISABLED",A),s("err",`ERR: holographic effect "${A}" failed and was switched off (${w})`)}));function a(A){A&&!ea.includes(A)||(t.module=A||null,document.body.dataset.module=A||"",A==="research"&&window.__jarvis.RS?.open(),l(),A==="chat"&&setTimeout(()=>_e("#cmd-input").focus(),50),A&&i(en.find(w=>w.key===A).icon,en.find(w=>w.key===A).label,"module active"))}function o(A=1){let w=t.module?ea.indexOf(t.module):-1;a(ea[(w+A+ea.length)%ea.length])}function l(){let A=_e("#module-card"),w=t.module;if(!w||w==="chat"||w==="research"){A.classList.remove("open"),A.innerHTML="";return}let S=en.find(b=>b.key===w),E="";if(w==="vision")E=`
      <p>Ask J.A.R.V.I.S. to look and describe. Nothing is captured until you press a button.</p>
      <div class="mc-actions">
        <button data-holo-target data-act="screen">\u{1F5A5} Analyse my screen</button>
        <button data-holo-target data-act="camera">\u{1F4F7} Analyse my camera</button>
      </div><div class="mc-meta">Camera: <b>${ta(d())}</b></div>`;else if(w==="agents")E=`
      <p>Give a multi-step goal \u2014 J.A.R.V.I.S. plans it and runs the tools.</p>
      <form class="mc-form" id="agent-form"><input id="agent-goal" placeholder="e.g. research best laptops under \u20B980k and save a summary" autocomplete="off">
      <button data-holo-target type="submit">START</button></form>
      <div class="mc-list">${t.tools.length?t.tools.map(b=>`<div class="tl ${b.phase}"><i></i>${ta(b.name.replace(/_/g," "))}<span>${b.phase==="start"?"running\u2026":b.phase}</span></div>`).join(""):"<em>No tool activity yet this session.</em>"}</div>`;else if(w==="system"){let b=t.metrics||{},v=(y,T)=>`<div class="mc-gauge"><label>${y}</label><b>${T}</b></div>`;E=`<div class="mc-gauges">${v("CPU",b.cpu!=null?b.cpu.toFixed(0)+"%":"--")}${v("MEMORY",b.mem!=null?b.mem.toFixed(0)+"%":"--")}
        ${v("NETWORK",b.net!=null?b.net<1?(b.net*1024).toFixed(0)+" KB/s":b.net.toFixed(1)+" MB/s":"--")}
        ${v("GPU",b.gpu>=0?b.gpu.toFixed(0)+"%":"N/A")}${v("TEMP",b.tmp>=0?b.tmp.toFixed(0)+"\xB0C":"N/A")}
        ${v("RENDER",n.quality?n.quality.fps.toFixed(0)+" FPS \xB7 "+n.quality.level:"2D")}</div>`}else w==="files"&&(E=`
      <p>${t.file?`Loaded: <b>${ta(t.file.name)}</b> (${ta(t.file.size)}). Tell J.A.R.V.I.S. what to do with it.`:"No file loaded. Drop a file anywhere or browse."}</p>
      <div class="mc-actions"><button data-holo-target data-act="browse">\u{1F4C2} Browse\u2026</button>${t.file?'<button data-holo-target data-act="clear">\u2715 Remove</button>':""}</div>`);A.innerHTML=`<header><span>${S.icon}</span><b>${S.label}</b><button class="x" data-holo-target data-act="close">\u2715</button></header>${E}`,A.classList.add("open")}_e("#module-card").addEventListener("click",A=>{let w=A.target.closest("[data-act]");if(!w)return;let S=w.dataset.act;S==="close"?a(null):S==="screen"?e("sendText","Look at my screen and tell me what you see."):S==="camera"?e("sendText","Look at me through the camera and briefly describe what you see."):S==="browse"?e("browseFile"):S==="clear"&&e("clearFile")}),_e("#module-card").addEventListener("submit",A=>{A.preventDefault();let w=_e("#agent-goal").value.trim();w&&(e("sendText",`Run this as an agent task (use agent_task): ${w}`),_e("#agent-goal").value="")}),setInterval(()=>{t.module==="system"&&l()},2e3);let c=!1,h=r?xf({holo:r,scene:n,S:t,call:e,toast:i,openResearch:()=>window.__jarvis.RS?.open(),setModule:A=>a(A)}):null;function u(A){if(!h)return;let w=A??!h.isOpen;h.toggle(w),i("\u2B21",w?"HOLOGRAPHIC WORKSPACE":"WORKSPACE CLOSED",w?"\u{1F90F} pinch-drag rotate \xB7 \u270C next \xB7 \u{1F64C} close":"")}_e("#b-ws").onclick=()=>u();function d(){return{off:"off",starting:"starting\u2026",live:"live",error:"error","no-consent":"waiting for permission"}[t.camState]||t.camState}function f(A){A.enabled&&A.consent===!1&&!t.consentAsked&&(t.consentAsked=!0,_e("#consent-modal").classList.add("open")),A.consent&&_e("#consent-modal").classList.remove("open")}_e("#consent-allow").onclick=()=>{e("setCameraConsent",!0),_e("#consent-modal").classList.remove("open")},_e("#consent-deny").onclick=()=>{e("setCameraConsent",!1),_e("#consent-modal").classList.remove("open")};let g=()=>({...Qr,...t.settings.holo||{}});function x(){let A=g();document.querySelectorAll("#holo-form [data-h]").forEach(w=>{let S=A[w.dataset.h];w.type==="checkbox"?w.checked=!!S:w.value=S;let E=w.parentElement.querySelector("output");E&&(E.textContent=Number(w.value).toFixed(2).replace(/0$/,""))}),_e("#holo-cam").checked=!!(t.settings.gestures||{}).enabled}document.querySelectorAll("#holo-form input[type=range]").forEach(A=>A.addEventListener("input",()=>{A.parentElement.querySelector("output").textContent=Number(A.value).toFixed(2).replace(/0$/,"")})),_e("#holo-form").addEventListener("submit",A=>{A.preventDefault();let w={};document.querySelectorAll("#holo-form [data-h]").forEach(b=>{w[b.dataset.h]=b.type==="checkbox"?b.checked:b.type==="range"?Number(b.value):b.value}),e("saveSettings",JSON.stringify({holo:w}));let S=_e("#holo-cam").checked,E=!!(t.settings.gestures||{}).enabled;S!==E&&e("toggleGestures"),_e("#holo-modal").classList.remove("open"),i("\u25C8","HOLOGRAPHIC EFFECTS SAVED","")}),_e("#holo-close").onclick=()=>_e("#holo-modal").classList.remove("open"),_e("#b-ar").onclick=A=>{A.stopPropagation();let w=!document.body.classList.contains("ar-on");document.body.classList.toggle("ar-on",w),_e("#b-ar").classList.toggle("on",w),e("saveSettings",JSON.stringify({holo:{...g(),ar_mirror:w}})),i("\u25CE",w?"AR MIRROR ON":"AR MIRROR OFF",w?"your camera shows behind the holograms":"")},_e("#b-holo").onclick=()=>{x(),_e("#holo-modal").classList.add("open")};let m=_e("#holo-lab"),p=Object.entries(fr).slice(0,12);m.innerHTML=p.map(([A,w],S)=>`<button type="button" data-holo-target data-spawn="${A}"><kbd>${S+1}</kbd>${ta(w.label)}</button>`).join("")+'<button type="button" data-holo-target data-spawn="__clear"><kbd>0</kbd>Clear all</button>',m.addEventListener("click",A=>{let w=A.target.closest("[data-spawn]");!w||!r||(w.dataset.spawn==="__clear"?r.objects.clear():r.spawn(w.dataset.spawn))});function M(A){let w=_e("#holo-activity");w&&(w.textContent=A)}setInterval(()=>{if(!r)return;let A=r.status;document.body.classList.toggle("holo-active",(n.fxFocus||0)>.35||!!r.gestures.grab||r.laser.vis>.3);let w=t.camState!=="live"?d():A.hands?`${A.hands} hand${A.hands>1?"s":""} \xB7 ${A.handInfo.map(v=>`${v.side[0]||"?"} ${v.conf}%`).join(" \xB7 ")}`:"searching for hands",S=(v,y)=>{let T=document.getElementById(v);T&&T.textContent!==y&&(T.textContent=y)};S("hs-camera",d()),S("hs-tracking",w),S("hs-gesture",A.gesture),S("hs-active",A.active.length?A.active.join(", "):"none"),S("hs-quality",n.quality?`${n.quality.level} \xB7 ${n.quality.fps.toFixed(0)} fps`:"2D fallback"),S("holo-activity",A.active.length?A.active.join(" \xB7 ").toUpperCase():A.gesture==="IDLE"?"":A.gesture);let E=t.tools[0];r.setAppContext({state:t.state,voice:t.muted?"MUTED":t.state==="SPEAKING"?"SPEAKING":t.awake?"LIVE":"STANDBY",vision:t.camState==="live"?`CAM ${A.hands}H`:"CAM OFF",system:t.metrics.cpu!=null?`CPU ${t.metrics.cpu.toFixed(0)}%`:"--",agents:E&&E.phase==="start"?E.name.slice(0,10).toUpperCase():"IDLE",active:t.state==="TOOL"?"agents":t.state==="SPEAKING"||t.state==="LISTENING"?"voice":t.module==="vision"?"vision":t.module==="system"?"system":"voice"});let b=_e("#amp-mode");if(b){let v=n.ampMode==="estimated"&&t.state==="SPEAKING";b.textContent=v?"AMPLITUDE: ESTIMATED":""}},250),document.addEventListener("keydown",A=>{let w=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||document.querySelector(".modal.open");if(!r)return;if(r.portal.open){if(A.key==="ArrowRight"||A.key==="ArrowDown"){r.portal.move(1),A.preventDefault();return}if(A.key==="ArrowLeft"||A.key==="ArrowUp"){r.portal.move(-1),A.preventDefault();return}if(A.key==="Enter"){r.portal.confirm(),A.preventDefault();return}if(A.key==="Escape"){r.portal.close();return}}if(w||A.ctrlKey||A.metaKey||A.altKey)return;let S=A.key.toLowerCase(),E={o:()=>r.toggleMouseOrb(),b:()=>r.fireBlast(null,{x:_.x,y:_.y}),h:()=>r.toggleMouseShield(),c:()=>r.toggleMousePanel(),p:()=>r.togglePortal(),w:()=>u(),x:()=>{e("saveSettings",JSON.stringify({holo:{...g(),wireframe:!g().wireframe}}))},tab:()=>o(A.shiftKey?-1:1),delete:()=>r.removeSelected(),backspace:()=>r.removeSelected(),0:()=>r.objects.clear(),escape:()=>a(null)};Object.keys(fr).slice(0,12).forEach((b,v)=>{v<9&&(E[String(v+1)]=()=>r.spawn(b))}),E[S]&&(A.preventDefault(),E[S]())});let _={x:innerWidth/2,y:innerHeight/2,drag:null};return window.addEventListener("pointermove",A=>{_.x=A.clientX,_.y=A.clientY,r&&(r.mouse.x=A.clientX,r.mouse.y=A.clientY)},{passive:!0}),n.pointerHook=(A,w)=>{if(!r)return!1;let S=r.objects;if(A==="down"){r.mouse.down=!0;let E=S.pick(w.clientX,w.clientY);return E?(w.button===2?(_.drag={mode:"rot",o:E,x:w.clientX,y:w.clientY},S.select(E)):(_.drag={mode:"move",o:E},S.beginDrag(E,w.clientX,w.clientY)),!0):(S.select(null),r.mouse.orb)}if(A==="move")return S.hover(w.clientX,w.clientY),_.drag?(_.drag.mode==="move"?S.dragTo(_.drag.o,w.clientX,w.clientY):(S.rotateXY(_.drag.o,(w.clientX-_.drag.x)*.01,(w.clientY-_.drag.y)*.01),_.drag.x=w.clientX,_.drag.y=w.clientY),!0):r.mouse.orb&&r.mouse.down;if(A==="up")return r.mouse.down=!1,_.drag?(S.endDrag(),_.drag=null,!0):!1;if(A==="wheel"){let E=S.pick(w.clientX,w.clientY);return E?(S.setScale(E,E.scale.x*(w.deltaY<0?1.08:.92)),!0):!1}return!1},{holo:r,onHand(A){r&&r.setHands(A)},onSettings(A){r&&r.applySettings(A.holo||{});let w={...Qr,...A.holo||{}};document.body.classList.toggle("ar-on",!!w.ar_mirror&&!!w.enabled),_e("#b-ar")?.classList.toggle("on",!!w.ar_mirror)},onState(A){},onMetrics(A){t.metrics=A},onFileInfo(A){t.file=A,t.module==="files"&&l()},onEvent(A,w){switch(A){case"camera":t.camState=w.state,w.state==="no-consent"&&f({enabled:!0,consent:!1});break;case"gestures":f(w);break;case"request":n.requestPulse?.();break;case"awake":r&&g().wake_hologram&&g().objects&&!h?.isOpen&&!c&&!r.objects.items.some(S=>S.userData.wake)&&(c=!0,setTimeout(()=>{if(c=!1,h?.isOpen||r.objects.items.some(b=>b.userData.wake))return;let S=["globe","brain","robot"][Math.floor(Math.random()*3)],E=r.spawn(S);E&&(E.userData.wake=!0,r.objects.select(null),setTimeout(()=>{r.objects.items.includes(E)&&E.userData.wake&&!(r.gestures.grab&&r.gestures.grab.obj===E)&&r.objects.remove(E)},3e4))},900));break;case"asleep":r&&r.objects.items.filter(S=>S.userData.wake).forEach(S=>r.objects.remove(S));break;case"tool":if(w.phase==="start")t.tools.unshift({name:w.name,phase:"start",t:Date.now()});else{let S=t.tools.find(E=>E.name===w.name&&E.phase==="start");S?S.phase=w.phase:t.tools.unshift({name:w.name,phase:w.phase})}t.tools=t.tools.slice(0,8),w.phase==="done"&&n.successFlash?.(),t.module==="agents"&&l();break;case"holo_action":w.action==="cycle_panel"?h?.isOpen?h.next(1):o(1):w.action==="open_portal"?r?.togglePortal():w.action==="toggle_workspace"?u():w.action==="clear_holograms"?r?.objects.clear():String(w.action).startsWith("spawn:")&&r?.spawn(String(w.action).slice(6));break}},setModule:a,cycleModule:o,toggleWorkspace:u,ws:h}}var ee=(n,t=document)=>t.querySelector(n),le=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Sf=[["understanding","UNDERSTAND"],["searching","SEARCH"],["reading","READ"],["analyzing","ANALYSE"],["writing","REPORT"]],Tf=Object.fromEntries(Sf.map(([n],t)=>[n,t])),_f={queued:"Queued",understanding:"Understanding the request",searching:"Searching the web",reading:"Reading sources",analyzing:"Analysing",writing:"Preparing the report",done:"Completed",failed:"Failed",cancelled:"Cancelled",cancelling:"Stopping\u2026"},Ly={pending:["QUEUED","q"],reading:["READING\u2026","r"],read:["FULL TEXT","ok"],snippet:["SNIPPET ONLY","sn"],failed:["FAILED","bad"],blocked:["NOT ACCESSIBLE","bad"]},ia=new Set(["queued","understanding","searching","reading","analyzing","writing","cancelling"]);function Qn(n){let t=/`([^`\n]+)`|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|\[(\d{1,2})\]|\*\*([^*\n]+)\*\*|(?<![\w*])\*([^*\n]+)\*(?![\w*])/g,e="",i=0,s;for(;s=t.exec(n);)e+=le(n.slice(i,s.index)),i=t.lastIndex,s[1]!=null?e+=`<code>${le(s[1])}</code>`:s[2]!=null?e+=`<a class="rs-link" href="#" data-url="${le(s[3])}" title="${le(s[3])} \u2014 opens in your browser">${le(s[2])} \u2197</a>`:s[4]!=null?e+=`<button class="cite" data-n="${s[4]}" type="button">${s[4]}</button>`:s[5]!=null?e+=`<b>${Qn(s[5])}</b>`:s[6]!=null&&(e+=`<i>${Qn(s[6])}</i>`);return e+le(n.slice(i))}var bf=n=>/^\s*\|.*\|\s*$/.test(n),Mf=n=>n.trim().replace(/^\||\|$/g,"").split("|").map(t=>t.trim());function Ny(n){let t=String(n||"").replace(/\r/g,"").split(`
`),e="",i=0,s=[],r=()=>{s.length&&(e+=`<p>${Qn(s.join(" "))}</p>`,s=[])};for(;i<t.length;){let a=t[i];if(!a.trim()){r(),i++;continue}let o;if(o=a.match(/^(#{1,4})\s+(.*)$/)){r();let l=Math.min(4,Math.max(2,o[1].length));e+=`<h${l}>${Qn(o[2])}</h${l}>`,i++;continue}if(bf(a)&&i+1<t.length&&/^\s*\|?\s*:?-{2,}/.test(t[i+1])){r();let l=Mf(a);i+=2;let c=[];for(;i<t.length&&bf(t[i]);)c.push(Mf(t[i++]));e+=`<div class="rs-table"><table><thead><tr>${l.map(h=>`<th>${Qn(h)}</th>`).join("")}</tr></thead><tbody>`+c.map(h=>`<tr>${l.map((u,d)=>`<td>${Qn(h[d]??"")}</td>`).join("")}</tr>`).join("")+"</tbody></table></div>";continue}if(/^\s*([-*•]|\d+[.)])\s+/.test(a)){r();let l=/^\s*\d+[.)]/.test(a),c=[];for(;i<t.length&&/^\s*([-*•]|\d+[.)])\s+/.test(t[i]);){let h=t[i].replace(/^\s*([-*•]|\d+[.)])\s+/,"");for(i++;i<t.length&&/^\s{2,}\S/.test(t[i])&&!/^\s*([-*•]|\d+[.)])\s+/.test(t[i]);)h+=" "+t[i++].trim();c.push(`<li>${Qn(h)}</li>`)}e+=l?`<ol>${c.join("")}</ol>`:`<ul>${c.join("")}</ul>`;continue}if(/^\s*>/.test(a)){r();let l=[];for(;i<t.length&&/^\s*>/.test(t[i]);)l.push(t[i++].replace(/^\s*>\s?/,""));e+=`<blockquote>${Qn(l.join(" "))}</blockquote>`;continue}s.push(a.trim()),i++}return r(),e}var Ef=n=>Math.max(0,...Object.keys(n?.timings||{}).map(t=>Tf[t]??-1)),wf=n=>{if(!n)return"";let t=new Date(n);return isNaN(t)?String(n).slice(0,10):t.toLocaleDateString([],{day:"2-digit",month:"short",year:"numeric"})};function Rf({S:n,call:t,toast:e,scene:i,addLog:s}){let r=document.createElement("section");r.id="research",r.setAttribute("aria-label","Research workspace"),r.innerHTML=`
    <header class="rs-head">
      <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>
      <b>RESEARCH WORKSPACE</b><span class="rs-state" id="rs-state">IDLE</span>
      <span class="rs-meta" id="rs-meta"></span>
      <button class="rs-x" data-r="close" type="button" title="Close (Esc)">\u2715</button>
    </header>
    <form id="rs-form" autocomplete="off">
      <input id="rs-q" maxlength="500" spellcheck="false" placeholder="Ask anything \u2014 \u201Clatest AI agent developments\u201D, \u201Ccompare LangGraph, CrewAI and AutoGen\u201D, or paste a URL to summarise">
      <div class="rs-seg" id="rs-depth" title="How much to read">
        <button type="button" data-depth="quick">QUICK</button><button type="button" data-depth="standard" class="on">STANDARD</button><button type="button" data-depth="deep">DEEP</button>
      </div>
      <button type="button" class="rs-icon" data-r="voice" title="Ask by voice \u2014 just speak to J.A.R.V.I.S.">
        <svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
      <button type="submit" class="rs-go" id="rs-go">RESEARCH</button>
      <button type="button" class="rs-cancel" data-r="cancel" id="rs-cancel">\u25A0 CANCEL</button>
    </form>
    <div class="rs-progress">
      <ol id="rs-pipe">${Sf.map(([b,v],y)=>`<li data-k="${b}"><i>${y+1}</i><span>${v}</span></li>`).join("")}</ol>
      <div class="rs-detail"><span id="rs-detail">Type a question above, or ask J.A.R.V.I.S. by voice. Results stay inside this dashboard.</span><em id="rs-elapsed"></em></div>
      <div class="rs-queries" id="rs-queries"></div>
    </div>
    <div class="rs-body">
      <article id="rs-answer" tabindex="0"></article>
      <aside id="rs-sources"><h3>SOURCES <span id="rs-count"></span></h3><div id="rs-list"><div class="rs-empty">No sources yet.</div></div></aside>
    </div>
    <footer class="rs-foot">
      <button type="button" data-r="history">\u25F7 HISTORY</button>
      <span class="sp"></span>
      <button type="button" data-r="copy" disabled>\u29C9 COPY</button>
      <button type="button" data-r="reanalyze" disabled title="Run the analysis again on the sources already collected">\u21BB RE-ANALYSE</button>
      <button type="button" data-r="save" disabled title="Save as Markdown to Documents/JARVIS Research">\u2913 SAVE REPORT</button>
    </footer>
    <div class="rs-drawer" id="rs-history"><header><b>RESEARCH HISTORY</b><button type="button" data-r="history-close">\u2715</button></header><div id="rs-hlist"></div></div>`,document.body.append(r);let a={open:!1,job:null,data:null,depth:"standard",t0:0,timer:0,warnings:[],expanded:{}};n.research=a;function o(b=!0){a.open||(a.open=!0,r.classList.add("open"),document.body.classList.add("research-open"),ee("#b-research")?.classList.add("on")),b&&setTimeout(()=>ee("#rs-q").focus(),60)}function l(){a.open=!1,r.classList.remove("open"),document.body.classList.remove("research-open"),ee("#b-research")?.classList.remove("on"),ee("#rs-history").classList.remove("open")}let c=()=>a.open?l():o();function h(b,v){a.job=b,a.data={id:b,query:v,phase:"queued",sources:[],answer:""},a.warnings=[],a.expanded={},a.lastStep=0,v&&(ee("#rs-q").value=v),ee("#rs-answer").innerHTML=`<div class="rs-wait"><b>${le(v||"")}</b><span>Working \u2014 live status above. Findings will appear here with citations.</span></div>`,ee("#rs-queries").innerHTML="",ee("#rs-meta").textContent="",x(),u()}function u(){a.t0=performance.now(),clearInterval(a.timer),a.timer=setInterval(()=>{if(!ia.has(a.data?.phase))return clearInterval(a.timer);ee("#rs-elapsed").textContent=((performance.now()-a.t0)/1e3).toFixed(0)+"s"},500)}function d(b,v){if(!a.data)return;let y=a.data.phase;a.data.phase=b==="cancelling"?y:b;let T=ia.has(b);r.classList.toggle("running",T),ee("#rs-detail").textContent=v||_f[b]||b,ee("#rs-state").textContent=(_f[b]||b).toUpperCase(),ee("#rs-state").className="rs-state "+(b==="done"?"ok":b==="failed"?"bad":b==="cancelled"?"warn":T?"run":"");let N=Tf[b==="cancelling"?y:b];N!=null&&(a.lastStep=N);let D=[...ee("#rs-pipe").children];if(D.forEach((O,F)=>{O.className="",b==="done"?O.classList.add("done"):N!=null&&O.classList.add(F<N?"done":F===N?b==="cancelling"?"stop":"cur":"todo")}),b==="failed"||b==="cancelled"){let O=a.lastStep??0;D.forEach((F,X)=>F.className=X<O?"done":X===O?b==="failed"?"err":"stop":"todo")}if(!T){clearInterval(a.timer);let O=a.data;ee("#rs-elapsed").textContent=O.finished&&O.started?(O.finished-O.started).toFixed(1)+"s":a.t0?((performance.now()-a.t0)/1e3).toFixed(1)+"s":""}let U=a.data.phase==="done"&&!!a.data.answer;r.querySelector('[data-r="save"]').disabled=!U,r.querySelector('[data-r="copy"]').disabled=!U,r.querySelector('[data-r="reanalyze"]').disabled=T||!(a.data.sources||[]).length}function f(b){let[v,y]=Ly[b.status]||[b.status.toUpperCase(),"q"];return`<span class="bdg ${y}">${v}${b.status==="read"&&b.words?` \xB7 ${b.words.toLocaleString()} words`:""}</span>`}function g(b,v){let y=a.expanded[v];return`<div class="src ${b.cited?"cited":""} st-${b.status}" data-i="${v}" id="rs-src-${b.id}">
      <div class="src-top"><span class="n">${b.id}</span><div class="src-t"><b title="${le(b.title)}">${le(b.title||b.domain)}</b>
        <small>${le(b.domain)}${b.published?" \xB7 "+le(wf(b.published)):""}${b.cited?" \xB7 <em>CITED</em>":""}</small></div>${f(b)}</div>
      ${b.snippet?`<p class="snip"><span>SEARCH EXCERPT</span>${le(b.snippet.slice(0,320))}${b.snippet.length>320?"\u2026":""}</p>`:""}
      ${b.reason?`<p class="why">${le(b.reason)}</p>`:""}
      ${y?`<div class="full"><span>EXTRACTED PAGE TEXT \u2014 untrusted content, shown as plain text</span>
        ${y.description?`<p class="desc">${le(y.description)}</p>`:""}<pre>${le(y.content||"(no text extracted)")}</pre>
        ${(y.links||[]).length?`<details class="links"><summary>${y.links.length} links on this page</summary>${y.links.map(T=>`<a class="rs-link" href="#" data-url="${le(T.url)}" title="${le(T.url)} \u2014 opens in your browser">${le(T.text)} \u2197</a>`).join("")}</details>`:""}</div>`:""}
      <div class="src-act">
        <span class="url" title="${le(b.url)}">${le(b.url)}</span>
        ${b.status==="read"?`<button type="button" data-s="expand">${y?"COLLAPSE":"EXPAND"}</button>`:""}
        ${["failed","blocked","snippet"].includes(b.status)&&!ia.has(a.data?.phase)?'<button type="button" data-s="retry">RETRY</button>':""}
        <button type="button" data-s="open" title="Open this source in your web browser">OPEN \u2197</button>
      </div></div>`}function x(){let b=a.data?.sources||[];ee("#rs-count").textContent=b.length?`${b.filter(v=>v.status==="read").length} read \xB7 ${b.length} found`:"",ee("#rs-list").innerHTML=b.length?b.map(g).join(""):`<div class="rs-empty">${ia.has(a.data?.phase)?"Waiting for search results\u2026":"No sources yet."}</div>`}function m(b,v){if(!a.data)return;a.data.sources[b]=v;let y=ee(`#rs-list .src[data-i="${b}"]`);y?y.outerHTML=g(v,b):x(),ee("#rs-count").textContent=`${a.data.sources.filter(T=>T.status==="read").length} read \xB7 ${a.data.sources.length} found`}function p(){let b=a.data,v=ee("#rs-answer");if(!b)return;if(b.phase==="failed"){v.innerHTML=`<div class="rs-fail"><b>Research failed</b><p>${le(b.detail||b.error||"unknown error")}</p>
        <p class="hint">Nothing was made up: no answer is shown because no reliable sources could be used. ${/search|key|provider|network|connect/i.test(b.error||b.detail||"")?"Check your internet connection and search API key (see README \u2192 Web research).":"Try rephrasing, a different URL, or RETRY on a source."}</p></div>`;return}if(b.phase==="cancelled"&&!b.answer){v.innerHTML=`<div class="rs-fail warn"><b>Research cancelled</b><p>${le(b.detail||"")}</p></div>`;return}if(!b.answer)return;let y=(b.sources||[]).filter(D=>D.cited),T=(b.sources||[]).filter(D=>!D.cited),N=D=>`<li><button class="cite" data-n="${D.id}" type="button">${D.id}</button> <a class="rs-link" href="#" data-url="${le(D.url)}">${le(D.title||D.domain)} \u2197</a>
      <small>${le(D.domain)}${D.published?" \xB7 "+le(wf(D.published)):""} \xB7 ${D.kind==="full"?"full page read":"search snippet only"}</small></li>`;v.innerHTML=`${b.title?`<h1>${le(b.title)}</h1>`:""}
      <div class="rs-md">${Ny(b.answer)}</div>
      <section class="rs-srcs"><h2>Sources</h2>${y.length?`<ol>${y.map(N).join("")}</ol>`:"<p><em>No source was cited.</em></p>"}
      ${T.length?`<details><summary>${T.length} more found but not cited</summary><ol>${T.map(N).join("")}</ol></details>`:""}</section>
      <p class="rs-foot-note">Provider: ${le(b.provider||"\u2014")} \xB7 ${b.depth||""} depth \xB7 ${b.finished&&b.started?(b.finished-b.started).toFixed(1)+"s":""} \xB7 answers are generated from the listed sources; verify important facts.</p>`,v.scrollTop=0}function M(){let b=a.data;b&&(ee("#rs-q").value=b.query||ee("#rs-q").value,ee("#rs-meta").textContent=b.provider?`via ${b.provider}`:"",ee("#rs-queries").innerHTML=(b.queries||[]).map(v=>`<span>\u2315 ${le(v)}</span>`).join(""),x(),d(b.phase,b.detail),p())}function _(b){if(!b||!b.job)return;if(b.job!==a.job){if(b.type==="result"&&b.loaded){a.job=b.job,a.data=b.job_data,a.t0=0,a.lastStep=Ef(a.data),M(),o(!1);return}if(b.type==="status"&&b.phase==="understanding")h(b.job,b.query);else{if(b.type!=="result")return;a.job||(a.job=b.job,a.data=b.job_data,M());return}}let v=a.data;switch(b.type){case"status":b.phase!=="cancelling"&&(v.phase=b.phase,v.detail=b.detail),b.title&&(v.title=b.title),d(b.phase,b.detail),(b.phase==="searching"||b.phase==="reading")&&x();break;case"plan":v.queries=b.queries||[],v.title=b.title||v.title,ee("#rs-queries").innerHTML=v.queries.map(y=>`<span>\u2315 ${le(y)}</span>`).join("");break;case"sources":v.sources=b.sources||[],v.provider=b.provider,ee("#rs-meta").textContent=b.provider?`via ${b.provider}`:"",x();break;case"source":b.source&&m(b.index,b.source);break;case"warning":a.warnings.push(b.message),s?.("sys","SYS: research \u2014 "+b.message);break;case"result":a.data=b.job_data,a.lastStep=Math.max(a.lastStep??0,Ef(a.data)),M(),a.data.phase==="done"?e("\u2315","RESEARCH COMPLETE",`${a.data.sources.filter(y=>y.cited).length} sources cited`):a.data.phase==="failed"&&e("\u26A0","RESEARCH FAILED",(a.data.detail||"").slice(0,70),"err"),t("researchHistory");break}}function A(b,v){switch(b){case"research":return _(v),!0;case"research_open":return o(!1),v.job&&v.job!==a.job&&h(v.job,v.query),!0;case"research_saved":return v.error?e("\u26A0","SAVE FAILED",v.error,"err"):(e("\u2913","REPORT SAVED",v.path),s?.("sys","SYS: research report saved \u2192 "+v.path)),!0;case"research_history":return w(v.items||[]),!0;case"research_source":return v.job===a.job&&v.source&&(a.expanded[v.index]=v.source,m(v.index,a.data.sources[v.index])),!0}return!1}function w(b){ee("#rs-hlist").innerHTML=b.length?b.map(v=>`<button type="button" class="h" data-job="${le(v.id)}">
      <b>${le(v.title||v.query)}</b><small>${new Date((v.started||0)*1e3).toLocaleString([],{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})} \xB7 ${v.sources} sources \xB7 ${le(v.phase)}</small></button>`).join(""):'<div class="rs-empty">No saved research yet.</div>'}ee("#rs-depth").addEventListener("click",b=>{let v=b.target.closest("button[data-depth]");v&&(a.depth=v.dataset.depth,[...ee("#rs-depth").children].forEach(y=>y.classList.toggle("on",y===v)))}),ee("#rs-form").addEventListener("submit",b=>{b.preventDefault();let v=ee("#rs-q").value.trim();v&&(ia.has(a.data?.phase)&&e("\u2315","NEW RESEARCH","the previous request was cancelled"),ee("#rs-detail").textContent="Sending request\u2026",t("startResearch",v,a.depth))}),r.addEventListener("click",b=>{let v=b.target.closest(".cite");if(v){S(+v.dataset.n);return}let y=b.target.closest("a.rs-link");if(y){b.preventDefault(),t("openUrl",y.dataset.url),e("\u2197","OPENING IN BROWSER",y.dataset.url.slice(0,60));return}let T=b.target.closest("[data-s]");if(T){let D=+T.closest(".src").dataset.i,U=a.data.sources[D];T.dataset.s==="open"?(t("openUrl",U.url),e("\u2197","OPENING IN BROWSER",U.domain)):T.dataset.s==="retry"?t("retrySource",a.job,D):T.dataset.s==="expand"&&(a.expanded[D]?(delete a.expanded[D],m(D,U)):t("sourceContent",a.job,D));return}let N=b.target.closest("[data-r]");if(N)switch(N.dataset.r){case"close":l();break;case"cancel":a.job&&t("cancelResearch",a.job);break;case"save":t("saveReport",a.job);break;case"reanalyze":t("reanalyze",a.job);break;case"copy":E(a.data?.answer||"");break;case"history":ee("#rs-history").classList.toggle("open"),t("researchHistory");break;case"history-close":ee("#rs-history").classList.remove("open");break;case"voice":n.awake?n.muted&&t("toggleMute"):t("wake"),e("\u{1F399}","LISTENING","ask your research question out loud");break}}),ee("#rs-hlist").addEventListener("click",b=>{let v=b.target.closest("[data-job]");v&&(ee("#rs-history").classList.remove("open"),t("loadResearch",v.dataset.job))});function S(b){let v=ee(`#rs-src-${b}`);v&&(v.scrollIntoView({block:"nearest",behavior:"smooth"}),v.classList.remove("flash"),v.offsetWidth,v.classList.add("flash"))}function E(b){let v=()=>e("\u29C9","COPIED","report markdown on the clipboard");try{navigator.clipboard.writeText(b).then(v,y)}catch{y()}function y(){let T=document.createElement("textarea");T.value=b,document.body.append(T),T.select();try{document.execCommand("copy"),v()}catch{}T.remove()}}return document.addEventListener("keydown",b=>{b.key==="Escape"&&a.open&&!document.querySelector(".modal.open")&&(ee("#rs-history").classList.contains("open")?ee("#rs-history").classList.remove("open"):l()),b.ctrlKey&&b.shiftKey&&(b.key==="R"||b.key==="r")&&(b.preventDefault(),c())}),{open:o,close:l,toggle:c,onEvent:A,get isOpen(){return a.open},onState(b){a.open&&(r.dataset.core=b)}}}var lt=n=>document.querySelector(n),ts=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},es=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Sn={open_palm:["\u270B","Open palm"],fist:["\u270A","Fist"],thumbs_up:["\u{1F44D}","Thumbs up"],thumbs_down:["\u{1F44E}","Thumbs down"],peace:["\u270C\uFE0F","Peace"],rock:["\u{1F918}","Rock on"],point:["\u261D\uFE0F","Point"],four:["\u{1F590}","Four fingers"],three:["\u{1F91F}","Three"],unknown:["\u2726","Tracking"],swipe_left:["\u21E0","Swipe left"],swipe_right:["\u21E2","Swipe right"],swipe_up:["\u21E1","Swipe up"],swipe_down:["\u21E3","Swipe down"],ok:["\u{1F44C}","OK"],love:["\u{1FAF0}","Finger heart"],call_me:["\u{1F919}","Call me"]},dl={none:"\u2014",wake_or_unmute:"Wake / unmute",wake:"Wake",sleep:"Standby",mute:"Mute mic",unmute:"Unmute mic",toggle_mute:"Toggle mic",toggle_air_mouse:"Air mouse on/off",stop_speaking:"Silence JARVIS",look_at_screen:"Analyse my screen",play_pause:"Play / pause",next_track:"Next track",prev_track:"Previous track",volume_up:"Volume up",volume_down:"Volume down",toggle_fullscreen:"Fullscreen",cycle_panel:"Switch panel",open_portal:"Open portal",toggle_workspace:"Expand workspace",take_screenshot:"Take screenshot",spawn_hologram:"Spawn hologram",call_report:"Missed-call report"},Cf=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],St={bridge:null,settings:{},awake:!0,muted:!1,state:"INITIALISING",gestOn:!1,camLive:!1,air:!1,clapOn:!0,link:!1,os:"",hand:null,setup:null};function Of(n){let t=zh(n),e=document.documentElement.style;e.setProperty("--bg",t.bg),e.setProperty("--bg-rgb",t.bgRgb),e.setProperty("--surf-rgb",t.surf),e.setProperty("--input-bg",t.input),e.setProperty("--panel-solid",t.solid),e.setProperty("--text",t.text),e.setProperty("--dim",t.dim),e.setProperty("--faint",t.faint),e.setProperty("--on-pri",t.onPri),t.sec?e.setProperty("--sec-rgb",t.sec):e.removeProperty("--sec-rgb");for(let i of["sys","gest","log","file","cmd","research"])t.acc&&t.acc[i]?e.setProperty(`--acc-${i}`,t.acc[i]):e.removeProperty(`--acc-${i}`);document.body.dataset.theme=n}var Pf=["sys","gest","log","file","cmd","research"],Uy=[["#b-mic",.99],["#b-power",.11],["#b-gest",.1],["#b-research",.42],["#b-air",.93],["#b-full",.55],["#b-holo",.92],["#b-ws",.78],["#b-settings",.48]],nn=null;function Oy(){nn?.timer&&clearInterval(nn.timer),nn=null}function Fy(){if(nn)return;let n=Object.fromEntries(Pf.map((s,r)=>[s,(En.prism.css.acc||{})[s]])),t=(s,r)=>((s+r/360)%1+1)%1,e=(s,r,a)=>{let o=l=>{let c=(l+s*12)%12;return Math.round(255*(a-r*Math.min(a,1-a)*Math.max(-1,Math.min(c-3,9-c,1))))};return`${o(0)}, ${o(8)}, ${o(4)}`};nn={rot:0,timer:null};let i=()=>{nn.rot=(nn.rot+1)%360;let s=([r,a,o])=>{let l=Math.max(r,a,o),c=Math.min(r,a,o),h=l-c;return h?(l===r?((a-o)/h+6)%6:l===a?(o-r)/h+2:(r-a)/h+4)/6:0};Pf.forEach(r=>{let[a,o,l]=String(n[r]).split(",").map(g=>parseInt(g.trim(),10)/255),c=Math.max(a,o,l),h=Math.min(a,o,l),u=(c+h)/2,d=c-h,f=d?d/(1-Math.abs(2*u-1)):.8;document.documentElement.style.setProperty(`--acc-${r}`,e(t(s([a,o,l]),nn.rot),Math.max(f,.7),Math.max(u,.5)))});for(let[r,a]of Uy){let o=document.querySelector(r);o&&o.style.setProperty("--acc",e(t(a,nn.rot),.95,.6))}};i(),nn.timer=setInterval(i,2e3)}function na(n,t=!0){En[n]||(n=Jn()),Oy(),document.querySelectorAll("#dock button").forEach(e=>e.style.removeProperty("--acc")),Of(n);try{te.setTheme?.(n)}catch(e){console.error(e)}if(n==="prism"&&Fy(),t)try{localStorage.setItem("jarvis.theme",n)}catch{}}Of(Jn());var te=lf(lt("#scene"));Jn()==="prism"&&na("prism",!1);te.setTheme?.(Jn());window.__jarvis={scene:te,S:St};var Tn=null,gr=null,je=(n,...t)=>{St.bridge&&typeof St.bridge[n]=="function"?St.bridge[n](...t):St.demo&&St.demo.handle(n,t)},Ff=[["cpu","CPU","#00d4ff"],["mem","MEM","#ffb000"],["net","NET","#00ff9c"],["gpu","GPU","#ff7a1a"],["tmp","TMP","#ff5d8f"]],Bf={};for(let[n,t,e]of Ff){let i=ts("div","metric");i.style.setProperty("--c",e),i.innerHTML=`<label>${t}</label><canvas class="spark"></canvas><b>--</b><div class="bar"><i></i></div>`,lt("#metrics").append(i),Bf[n]={row:i,hist:[],c:e,cv:i.querySelector("canvas"),val:i.querySelector("b"),bar:i.querySelector(".bar i")}}function By(n){let t=n.cv,e=devicePixelRatio||1,i=t.clientWidth,s=t.clientHeight;if(!i)return;t.width=i*e,t.height=s*e;let r=t.getContext("2d");r.scale(e,e);let a=40,o=n.hist.slice(-a);if(o.length<2)return;r.beginPath(),o.forEach((c,h)=>{let u=h/(a-1)*i,d=s-2-c/100*(s-4);h?r.lineTo(u,d):r.moveTo(u,d)}),r.strokeStyle=n.c,r.lineWidth=1.3,r.shadowColor=n.c,r.shadowBlur=6,r.stroke(),r.lineTo((o.length-1)/(a-1)*i,s),r.lineTo(0,s),r.closePath();let l=r.createLinearGradient(0,0,0,s);l.addColorStop(0,n.c+"44"),l.addColorStop(1,n.c+"00"),r.fillStyle=l,r.shadowBlur=0,r.fill()}function jh(n){let t=typeof n=="string"?JSON.parse(n):n;Tn?.onMetrics(t),qy(t.mem);let e={cpu:i=>[i,i.toFixed(0)+"%"],mem:i=>[i,i.toFixed(0)+"%"],net:i=>[Math.min(100,i*10),i<1?(i*1024).toFixed(0)+" KB/s":i.toFixed(1)+" MB/s"],gpu:i=>i<0?[0,"N/A"]:[i,i.toFixed(0)+"%"],tmp:i=>i<0?[0,"N/A"]:[Math.min(100,i),i.toFixed(0)+"\xB0C"]};for(let[i]of Ff){if(t[i]==null)continue;let[s,r]=e[i](t[i]),a=Bf[i];a.hist.push(s),a.hist.length>60&&a.hist.shift(),a.val.textContent=r,a.val.style.color=s>85?"var(--red)":s>65?"var(--amber)":"",a.bar.style.width=s+"%",By(a)}if(t.uptime!=null){let i=Math.floor(t.uptime/3600),s=Math.floor(t.uptime%3600/60);lt("#m-uptime").textContent=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}t.procs!=null&&(lt("#m-procs").textContent=t.procs)}var Hy={you:"YOU",ai:"J.A.R.V.I.S",sys:"SYSTEM",err:"ALERT",file:"FILE",gesture:"SENSOR"};function rn(n,t){let e=String(t);e=e.replace(/^(you|jarvis|sys|file|err|gesture|clap)\s*:\s*/i,"");let i=ts("div","msg "+n),s=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1});i.innerHTML=`<div class="meta"><span>${Hy[n]||"SYSTEM"}</span><span>${s}</span></div>${es(e)}`;let r=lt("#log"),a=r.scrollHeight-r.scrollTop-r.clientHeight<60;for(r.append(i);r.children.length>220;)r.firstChild.remove();a&&(r.scrollTop=r.scrollHeight)}var If=0;function Hf(n,t){let e=lt("#caption");if(!t){e.classList.remove("show");return}e.querySelector(".who").textContent=n==="you"?"YOU":"JARVIS",e.querySelector(".txt").textContent=t.length>220?"\u2026"+t.slice(-220):t,e.classList.add("show"),clearTimeout(If),If=setTimeout(()=>e.classList.remove("show"),5e3)}var zy={INITIALISING:"INITIALISING",LISTENING:"LISTENING",THINKING:"THINKING",PROCESSING:"PROCESSING",SPEAKING:"SPEAKING",MUTED:"MUTED",STANDBY:"STANDBY",TOOL:"EXECUTING TOOL",ERROR:"WARNING",OFFLINE:"OFFLINE \u2014 NO LINK",LINKING:"LINKING",SEARCHING:"SEARCHING THE WEB",READING:"READING SOURCES",ANALYZING:"ANALYSING",PRESENTING:"PRESENTING FINDINGS"};function hl(n){St.state=n,te.setState(n),lt("#state-label").textContent=zy[n]||n,document.body.classList.toggle("speaking",n==="SPEAKING"),(n==="LISTENING"||n==="SPEAKING"||n==="THINKING"||n==="TOOL")&&(St.link=!0,Wi()),gr?.onState(n),(n==="OFFLINE"||n==="LINKING")&&(St.link=!1,Wi()),document.body.dataset.state=n,Tn?.onState(n)}function Wi(){let n=(t,e)=>{let i=lt(t);i.classList.remove("on","warn","bad"),e&&i.classList.add(e)};n("#chip-link",St.link?"on":St.state==="INITIALISING"||St.state==="LINKING"?"warn":"bad"),n("#chip-mic",St.muted?"bad":St.awake?"on":"warn"),n("#chip-clap",St.clapOn?"on":null),n("#chip-gest",St.gestOn?St.camLive?"on":"warn":null),n("#chip-air",St.air?"on":null),lt("#b-mic").classList.toggle("alert",St.muted),lt("#b-mic").classList.toggle("on",!St.muted),lt("#b-mic span").textContent=St.muted?"MUTED":"MIC",lt("#b-gest").classList.toggle("on",St.gestOn),lt("#b-air").classList.toggle("on",St.air),lt("#b-research").classList.toggle("on",!!gr?.isOpen),lt("#b-power span").textContent=St.awake?"STANDBY":"WAKE",document.body.classList.toggle("cam-live",St.camLive)}function sn(n,t,e,i=""){let s=ts("div","toast "+i,`<span class="ic">${n}</span><div><b>${es(t)}</b>${e?`<small>${es(e)}</small>`:""}</div>`);for(lt("#toasts").append(s),setTimeout(()=>s.remove(),2800);lt("#toasts").children.length>3;)lt("#toasts").firstChild.remove()}var mr=lt("#cam-overlay");function ky(n){let t=mr.clientWidth,e=mr.clientHeight,i=devicePixelRatio||1;mr.width!==t*i&&(mr.width=t*i,mr.height=e*i);let s=mr.getContext("2d");if(s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,t,e),!n||!n.present)return;let r=(n.hands||[]).slice(1);for(let l of r){let c=l.lm.map(h=>[h[0]*t,h[1]*e]);s.strokeStyle="#7f9bff",s.lineWidth=1.4,s.beginPath();for(let[h,u]of Cf)s.moveTo(...c[h]),s.lineTo(...c[u]);s.stroke()}let a=n.lm.map(l=>[l[0]*t,l[1]*e]),o=n.pinch?"#ffffff":n.hold>0?"#ffb000":n.air?"#b98cff":"#5ff0ff";s.strokeStyle=o,s.lineWidth=1.6,s.shadowColor=o,s.shadowBlur=8,s.beginPath();for(let[l,c]of Cf)s.moveTo(...a[l]),s.lineTo(...a[c]);if(s.stroke(),s.fillStyle=o,a.forEach((l,c)=>{s.beginPath(),s.arc(l[0],l[1],[4,8,12,16,20].includes(c)?3.2:2,0,7),s.fill()}),n.hold>0){let l=a[9];s.lineWidth=3,s.strokeStyle="#ffb000",s.beginPath(),s.arc(l[0],l[1],22,-Math.PI/2,-Math.PI/2+n.hold*Math.PI*2),s.stroke()}}function zf(n){let t=typeof n=="string"?JSON.parse(n):n;St.hand=t,Tn?.onHand(t),ky(t),t.fps!=null&&(lt("#gest-fps").textContent=t.present||St.camLive?`${t.fps} FPS`:"");let e=lt("#hold-arc");if(!t.present){lt("#pose-icon").textContent="\xB7",lt("#pose-name").textContent=St.camLive?"NO HAND":"OFFLINE",lt("#pose-action").textContent=St.camLive?"show your hand to the camera":"camera is off",e.style.strokeDashoffset=119.4;return}let[i,s]=Sn[t.pose]||Sn.unknown,r=(St.settings.gestures||{}).mapping||{},a=t.air?t.pose==="fist"?"Scroll":t.pinch?"Click / drag":t.pose==="peace"?"Hold: exit air mouse":"Moving cursor":r[t.pose]&&r[t.pose]!=="none"?"Hold: "+dl[r[t.pose]]:"\u2014";lt("#pose-icon").textContent=i,lt("#pose-name").textContent=s.toUpperCase(),lt("#pose-action").textContent=a,e.style.strokeDashoffset=119.4*(1-(t.hold||0))}function Jh(n){let t=lt("#cam"),e=lt("#ar-mirror");if(!n){t.removeAttribute("src"),e.removeAttribute("src"),St.camLive=!1,Wi();return}t.src=n,document.body.classList.contains("ar-on")&&(e.src=n),St.camLive||(St.camLive=!0,Wi())}function Gy(){let n=(St.settings.gestures||{}).mapping||{},t=lt("#legend");t.innerHTML="";for(let[e,i]of Object.entries(n)){if(!Sn[e])continue;let s=ts("li",i==="none"?"off":"",`<i>${Sn[e][0]}</i>${es(dl[i]||i)}`);s.dataset.g=e,s.title=Sn[e][1],t.append(s)}}function kf(n,t){let[e,i]=Sn[n]||["\u2726",n];sn(e,i.toUpperCase(),"\u2192 "+(dl[t]||t).toUpperCase()),te.gesturePulse();let s=document.querySelector(`#legend li[data-g="${n}"]`);s&&(s.classList.add("hit"),setTimeout(()=>s.classList.remove("hit"),1200))}function Gf(n,t){let e={};try{e=t?JSON.parse(t):{}}catch{e={value:t}}try{Tn?.onEvent(n,e)}catch(i){console.error(i)}try{if(gr?.onEvent(n,e))return}catch(i){console.error(i)}switch(n){case"platform":St.os=e.os,lt("#m-os").textContent={Windows:"WIN",Darwin:"macOS",Linux:"LINUX"}[e.os]||e.os;break;case"awake":Df(!0);break;case"asleep":Df(!1);break;case"mute":St.muted=!!e.muted,Wi();break;case"link":St.link=!!e.online,Wi();break;case"clap":sn("\u{1F44F}",(e.count||2)>2?"CLAPS DETECTED":"DOUBLE CLAP",e.action?"\u2192 "+e.action.toUpperCase():"","clap"),te.clapPulse();break;case"clap_single":te.shockwave("#ffd27a",2.5,.5);break;case"camera":{let i={"no-consent":"Waiting for your permission to use the camera",starting:e.msg||"Starting camera\u2026",error:e.msg||"Camera error",off:"Press F6 or the \u270B button to enable"}[e.state];i&&(lt("#cam-msg").textContent=i),St.camState=e.state,Wi();break}case"gestures":St.gestOn=!!e.enabled,e.enabled?e.msg&&(St.camState!=="live"||e.msg.startsWith("ERR"))&&(lt("#cam-msg").textContent=e.msg.replace(/^ERR:\s*/,"")):(lt("#cam-msg").textContent="Gesture control is off \u2014 press F6 or the \u270B button",Jh("")),Wi();break;case"air_mouse":St.air=!!e.on,Wi(),sn("\u{1F5B1}",e.on?"AIR MOUSE ONLINE":"AIR MOUSE OFF",e.on?"pinch = click \xB7 fist = scroll \xB7 \u{1F91F} hold = exit":"");break;case"drag":document.body.classList.toggle("dragging",t==="enter");break;case"setup":Wf(e);break;case"setup_done":lt("#setup-modal").classList.remove("open"),sn("\u25C8","SYSTEMS INITIALISED","neural uplink configured");break;case"toast":sn(e.icon||"\u25C8",e.title||"",e.sub||"");break}}function Df(n){let t=St.awake;St.awake=n,document.body.classList.toggle("asleep",!n),te.setAwake(n),n?t||(hl(St.muted?"MUTED":"LISTENING"),sn("\u26A1","J.A.R.V.I.S ONLINE","all systems nominal")):hl("STANDBY"),Wi()}function Vf(n){St.settings=typeof n=="string"?JSON.parse(n):n,St.clapOn=!!(St.settings.clap||{}).enabled,St.gestOn=!!(St.settings.gestures||{}).enabled,na((St.settings.ui||{}).theme||Jn()),Gy(),Wi(),Tn?.onSettings(St.settings),lt("#settings-modal").classList.contains("open")&&Xf()}var ul="windows";function Wf(n){St.setup=n,ul=n.os||n.detected||"windows",lt("#os-detected").textContent=n.detected?`auto-detected: ${n.detected}`:"",lt("#k-gemini").placeholder=n.has_gemini?"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022 saved \u2014 leave blank to keep":"AIza\u2026",lt("#k-or").placeholder=n.has_openrouter?"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022 saved \u2014 leave blank to keep":"optional \u2014 sk-or-\u2026",document.querySelectorAll("#os-seg button").forEach(t=>t.classList.toggle("on",t.dataset.os===ul)),lt("#setup-err").textContent="",lt("#setup-modal").classList.add("open"),setTimeout(()=>lt("#k-gemini").focus(),100)}document.querySelectorAll("#os-seg button").forEach(n=>n.onclick=()=>{ul=n.dataset.os,document.querySelectorAll("#os-seg button").forEach(t=>t.classList.toggle("on",t===n))});lt("#setup-form").onsubmit=n=>{n.preventDefault();let t=lt("#k-gemini").value.trim(),e=lt("#k-or").value.trim(),i=St.setup||{};if(!t&&!i.has_gemini){lt("#setup-err").textContent="A Gemini API key is required.";return}je("saveSetup",t,e,ul),lt("#k-gemini").value=lt("#k-or").value=""};var Vy=(n,t)=>t.split(".").reduce((e,i)=>e==null?e:e[i],n);function Lf(n,t,e){let i=t.split("."),s=n;i.slice(0,-1).forEach(r=>s=s[r]=s[r]||{}),s[i.at(-1)]=e}function Xf(){document.querySelectorAll("#settings-form [data-k]").forEach(e=>{let i=Vy(St.settings,e.dataset.k);e.type==="checkbox"?e.checked=!!i:e.dataset.type==="camera"?e.value=i==null?"":String(i):e.value=i??"";let s=e.parentElement.querySelector("output");s&&(s.textContent=Number(e.value).toFixed(2).replace(/0$/,""))});let n=lt("#map-grid");n.innerHTML="";let t=(St.settings.gestures||{}).mapping||{};for(let e of Object.keys(t)){if(!Sn[e])continue;let i=ts("select");i.dataset.map=e;for(let[s,r]of Object.entries(dl)){let a=ts("option",null,es(r));a.value=s,i.append(a)}i.value=t[e],n.append(ts("span",null,`${Sn[e][0]} ${Sn[e][1]}`),i)}}document.querySelectorAll("#settings-form input[type=range]").forEach(n=>n.oninput=()=>{n.parentElement.querySelector("output").textContent=Number(n.value).toFixed(2).replace(/0$/,"")});lt("#settings-form").onsubmit=n=>{n.preventDefault();let t={};document.querySelectorAll("#settings-form [data-k]").forEach(i=>{let s=i.type==="checkbox"?i.checked:i.type==="range"?Number(i.value):i.value;i.dataset.type==="camera"&&(s=i.value===""?null:Number(i.value)),Lf(t,i.dataset.k,s)});let e={};document.querySelectorAll("#map-grid select").forEach(i=>e[i.dataset.map]=i.value),Lf(t,"gestures.mapping",e),je("saveSettings",JSON.stringify(t)),t.ui&&t.ui.theme&&na(t.ui.theme),lt("#settings-modal").classList.remove("open"),sn("\u25C8","CONFIGURATION SAVED","")};lt("#settings-close").onclick=()=>{lt("#settings-modal").classList.remove("open"),na((St.settings.ui||{}).theme||Jn())};lt("#theme-select").innerHTML=Object.entries(En).map(([n,t])=>`<option value="${n}">${es(t.label)}</option>`).join("");lt("#theme-select").onchange=n=>na(n.target.value,!1);lt("#settings-keys").onclick=()=>{lt("#settings-modal").classList.remove("open"),Wf({...St.setup||{},has_gemini:!0,has_openrouter:!0,os:St.setup?.os||"windows"})};document.querySelectorAll(".modal").forEach(n=>n.addEventListener("mousedown",t=>{t.target===n&&n.id!=="setup-modal"&&n.classList.remove("open")}));lt("#cmd").onsubmit=n=>{n.preventDefault();let t=lt("#cmd-input").value.trim();t&&(je("sendText",t),lt("#cmd-input").value="")};lt("#b-mic").onclick=()=>je("toggleMute");lt("#b-power").onclick=()=>je(St.awake?"sleep":"wake");lt("#b-gest").onclick=()=>je("toggleGestures");lt("#b-air").onclick=()=>je("toggleAirMouse");lt("#b-stop").onclick=()=>je("stopSpeaking");lt("#b-full").onclick=()=>je("toggleFullscreen");lt("#b-research").onclick=()=>gr?.toggle();lt("#b-cam-stop").onclick=()=>{St.gestOn&&je("toggleGestures")};lt("#b-settings").onclick=()=>{Xf(),lt("#settings-modal").classList.add("open")};lt("#drop").onclick=n=>{!n.target.closest("#file-clear")&&!lt("#drop").classList.contains("has-file")&&je("browseFile")};lt("#file-clear").onclick=n=>{n.stopPropagation(),je("clearFile")};document.addEventListener("click",n=>{let t=n.target.closest("a[target=_blank]");t&&(n.preventDefault(),je("openUrl",t.href))});["dragover","drop"].forEach(n=>window.addEventListener(n,t=>t.preventDefault()));document.addEventListener("keydown",n=>{n.key==="/"&&document.activeElement!==lt("#cmd-input")&&!document.querySelector(".modal.open")&&(n.preventDefault(),lt("#cmd-input").focus()),n.key==="Escape"&&document.querySelectorAll(".modal.open").forEach(t=>t.id!=="setup-modal"&&t.classList.remove("open"))});function qf(n){let t=n?JSON.parse(n):null,e=lt("#drop");Tn?.onFileInfo(t),e.classList.toggle("has-file",!!t),t&&(lt("#file-ext").textContent=t.ext.slice(0,5),lt("#file-name").textContent=t.name,lt("#file-meta").textContent=`${t.size} \xB7 ${t.cat}`,lt("#file-name").title=t.path)}function Yf(){let n=new Date;lt("#clock").textContent=n.toLocaleTimeString([],{hour12:!1}),lt("#date").textContent=n.toLocaleDateString([],{weekday:"short",day:"2-digit",month:"short",year:"numeric"})}setInterval(Yf,1e3);Yf();var Ar=lt("#wave"),cl=Ar.getContext("2d"),Nf="";te.onFrame=n=>{let{hex:t,rgb:e}=n.accentCSS();t!==Nf&&(Nf=t,document.documentElement.style.setProperty("--pri",t),document.documentElement.style.setProperty("--pri-rgb",e),document.documentElement.style.setProperty("--line",`rgba(${e},.18)`),document.documentElement.style.setProperty("--line-strong",`rgba(${e},.45)`));let i=devicePixelRatio||1,s=Ar.clientWidth,r=Ar.clientHeight;if(!s)return;Ar.width!==Math.round(s*i)&&(Ar.width=s*i,Ar.height=r*i),cl.setTransform(i,0,0,i,0,0),cl.clearRect(0,0,s,r);let a=72,o=s/a,l=n.level,c=n.time;for(let h=0;h<a;h++){let u=h-a/2+.5,d=Math.exp(-(u*u)/(a*a*.09)),f=.5+.5*Math.sin(h*.9+c*9)*Math.sin(h*.37-c*5.3),g=(.06+l*(.35+.65*f))*d*(n.awake?1:.4),x=Math.max(1.5,g*r);cl.fillStyle=`rgba(${e},${.25+g*.9})`,cl.fillRect(h*o+o*.2,r/2-x/2,o*.6,x)}};function Wy(){let n=te.renderer.capabilities.isWebGL2?"WebGL2":"WebGL",t=[["J.A.R.V.I.S  MARK XL v2.6  \u2014  BOOT SEQUENCE",""],["\u203A neural core ...................","ONLINE"],["\u203A holographic renderer .......... ",n],["\u203A audio subsystem ...............","OK"],["\u203A clap detector .................","ARMED"],["\u203A gesture tracker ...............","READY"],["\u203A gemini live uplink ............","LINKING"]],e=lt("#boot-lines");t.forEach(([i,s],r)=>setTimeout(()=>{e.append(ts("div",null,`${es(i)} <b>${es(s)}</b>`))},120+r*150)),setTimeout(()=>{if(document.body.classList.remove("booting"),St.awake){te.wakeBurst();try{Tn?.onEvent("awake",{})}catch(i){console.error(i)}}},120+t.length*150+250)}function Xy(n){St.bridge=n,window.open=()=>(console.warn("window.open blocked in the J.A.R.V.I.S. dashboard"),null),n.stateChanged.connect(hl),n.logAdded.connect(rn),n.caption.connect(Hf),n.metrics.connect(jh),n.levels.connect((t,e)=>te.setLevels(t,e)),n.hand.connect(zf),n.preview.connect(Jh),n.gesture.connect(kf),n.event.connect(Gf),n.settingsChanged.connect(Vf),n.fileInfo.connect(qf),n.ready()}gr=Rf({S:St,call:je,toast:sn,scene:te,addLog:rn});window.__jarvis.RS=gr;Tn=yf({scene:te,S:St,call:je,toast:sn,addLog:rn});window.__jarvis.HX=Tn;window.__jarvis.onMetrics=n=>jh(n);var $f=n=>{try{return sessionStorage.getItem(n)}catch{return null}},Uf=(n,t)=>{try{sessionStorage.setItem(n,t)}catch{}};function jf(n){let t={gpu:te.gpu||"",level:te.quality?te.quality.level:"2d",software:!!te.gpuSoftware,safe:!!te.gfxSafe,fallback2d:!!te.fallback2d};je("gfxEvent",n,JSON.stringify(t))}setTimeout(()=>{te.fallback2d?rn("err",$f("jarvis.gfx.2d")==="1"?"ERR: 3D view switched off after repeated graphics-card resets \u2014 simple 2D mode for this session. Restart JARVIS to try 3D again.":"ERR: 3D graphics unavailable on this PC \u2014 using simple 2D mode."):rn("sys",`SYS: Graphics \u2014 ${te.gpu} \xB7 quality ${te.quality.level}`+(te.gfxSafe?" (safe mode after a graphics reset)":"")+(te.gpuSoftware?" \xB7 \u26A0 drawn WITHOUT the graphics card \u2014 update the graphics driver":"")),jf("info")},2500);var ui={high:0,ok:0,on:!1,told:!1};function qy(n){if(!(te.fallback2d||!te.quality||typeof n!="number"||n<=0))if(n>=90?(ui.high++,ui.ok=0):n<82?(ui.ok++,ui.high=0):(ui.high=0,ui.ok=0),!ui.on&&ui.high>=5){ui.on=!0;let t=!!te.quality.protect;t&&te.quality.setCap("memory","low"),ui.told||(ui.told=!0,rn("err",`ERR: PC memory is ${n.toFixed(0)}% full \u2014 this makes everything stutter. `+(t?"JARVIS switched to lighter graphics for now. ":"")+"Close apps you aren't using (browser tabs, VS Code, other programs) to free memory."),sn("\u26A0","MEMORY ALMOST FULL",`${n.toFixed(0)}% used \u2014 close other apps`))}else ui.on&&ui.ok>=40&&(ui.on=!1,te.quality.caps.memory&&(te.quality.setCap("memory",null),rn("sys","SYS: Memory back to normal \u2014 graphics restored.")))}!te.fallback2d&&te.quality&&(te.quality.onNotice=n=>rn("err","ERR: "+n));te.fallback2d||(te.onGfxEvent=n=>{jf(n);let t=lt("#gfx-veil");if(n==="lost"&&t.classList.add("on"),n==="restored"&&(t.classList.remove("on"),rn("err",`ERR: graphics card reset \u2014 the 3D view recovered (quality: ${te.quality.level}).`)),n==="stuck"){let e=Number($f("jarvis.gfx.reloads")||0)+1;Uf("jarvis.gfx.reloads",String(e)),Uf(e>=2?"jarvis.gfx.2d":"jarvis.gfx.safe","1"),setTimeout(()=>location.reload(),300)}});var Yy={onState:hl,addLog:rn,onCaption:Hf,onMetrics:jh,onHand:zf,onPreview:Jh,onGesture:kf,onEvent:Gf,onSettings:Vf,onFileInfo:qf,scene:te,S:St,setLevels:(n,t)=>te.setLevels(n,t)};window.qt&&window.qt.webChannelTransport&&window.QWebChannel?new window.QWebChannel(window.qt.webChannelTransport,n=>Xy(n.objects.bridge)):St.demo=cf(Yy);Wy();})();
