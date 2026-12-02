var Am=Object.create;var sf=Object.defineProperty;var Cm=Object.getOwnPropertyDescriptor;var Pm=Object.getOwnPropertyNames;var Im=Object.getPrototypeOf,Lm=Object.prototype.hasOwnProperty;var Tr=(s,e)=>()=>(e||s((e={exports:{}}).exports,e),e.exports);var Dm=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Pm(e))!Lm.call(s,i)&&i!==t&&sf(s,i,{get:()=>e[i],enumerable:!(n=Cm(e,i))||n.enumerable});return s};var Hm=(s,e,t)=>(t=s!=null?Am(Im(s)):{},Dm(e||!s||!s.__esModule?sf(t,"default",{value:s,enumerable:!0}):t,s));var Jh=Tr(Ds=>{"use strict";Object.defineProperty(Ds,"__esModule",{value:!0});Ds.loop=Ds.conditional=Ds.parse=void 0;var Ev=function s(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(o){return s(e,o,n,i)});else if(typeof t=="function")t(e,n,i,s);else{var r=Object.keys(t)[0];Array.isArray(t[r])?(i[r]={},s(e,t[r],n,i[r])):i[r]=t[r](e,n,i,s)}return n};Ds.parse=Ev;var vv=function(e,t){return function(n,i,r,o){t(n,i,r)&&o(n,e,i,r)}};Ds.conditional=vv;var Mv=function(e,t){return function(n,i,r,o){for(var a=[],c=n.pos;t(n,i,r);){var l={};if(o(n,e,i,l),n.pos===c)break;c=n.pos,a.push(l)}return a}};Ds.loop=Mv});var Qh=Tr(yn=>{"use strict";Object.defineProperty(yn,"__esModule",{value:!0});yn.readBits=yn.readArray=yn.readUnsigned=yn.readString=yn.peekBytes=yn.readBytes=yn.peekByte=yn.readByte=yn.buildStream=void 0;var Tv=function(e){return{data:e,pos:0}};yn.buildStream=Tv;var gp=function(){return function(e){return e.data[e.pos++]}};yn.readByte=gp;var Sv=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};yn.peekByte=Sv;var rl=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};yn.readBytes=rl;var bv=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};yn.peekBytes=bv;var wv=function(e){return function(t){return Array.from(rl(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};yn.readString=wv;var Rv=function(e){return function(t){var n=rl(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};yn.readUnsigned=Rv;var Av=function(e,t){return function(n,i,r){for(var o=typeof t=="function"?t(n,i,r):t,a=rl(e),c=new Array(o),l=0;l<o;l++)c[l]=a(n);return c}};yn.readArray=Av;var Cv=function(e,t,n){for(var i=0,r=0;r<n;r++)i+=e[t+r]&&Math.pow(2,n-r-1);return i},Pv=function(e){return function(t){for(var n=gp()(t),i=new Array(8),r=0;r<8;r++)i[7-r]=!!(n&1<<r);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=Cv(i,c.index,c.length):o[a]=i[c.index],o},{})}};yn.readBits=Pv});var xp=Tr(al=>{"use strict";Object.defineProperty(al,"__esModule",{value:!0});al.default=void 0;var Hs=Jh(),St=Qh(),ol={blocks:function(e){for(var t=0,n=[],i=e.data.length,r=0,o=(0,St.readByte)()(e);o!==t&&o;o=(0,St.readByte)()(e)){if(e.pos+o>=i){var a=i-e.pos;n.push((0,St.readBytes)(a)(e)),r+=a;break}n.push((0,St.readBytes)(o)(e)),r+=o}for(var c=new Uint8Array(r),l=0,u=0;u<n.length;u++)c.set(n[u],l),l+=n[u].length;return c}},Iv=(0,Hs.conditional)({gce:[{codes:(0,St.readBytes)(2)},{byteSize:(0,St.readByte)()},{extras:(0,St.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,St.readUnsigned)(!0)},{transparentColorIndex:(0,St.readByte)()},{terminator:(0,St.readByte)()}]},function(s){var e=(0,St.peekBytes)(2)(s);return e[0]===33&&e[1]===249}),Lv=(0,Hs.conditional)({image:[{code:(0,St.readByte)()},{descriptor:[{left:(0,St.readUnsigned)(!0)},{top:(0,St.readUnsigned)(!0)},{width:(0,St.readUnsigned)(!0)},{height:(0,St.readUnsigned)(!0)},{lct:(0,St.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,Hs.conditional)({lct:(0,St.readArray)(3,function(s,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(s,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,St.readByte)()},ol]}]},function(s){return(0,St.peekByte)()(s)===44}),Dv=(0,Hs.conditional)({text:[{codes:(0,St.readBytes)(2)},{blockSize:(0,St.readByte)()},{preData:function(e,t,n){return(0,St.readBytes)(n.text.blockSize)(e)}},ol]},function(s){var e=(0,St.peekBytes)(2)(s);return e[0]===33&&e[1]===1}),Hv=(0,Hs.conditional)({application:[{codes:(0,St.readBytes)(2)},{blockSize:(0,St.readByte)()},{id:function(e,t,n){return(0,St.readString)(n.blockSize)(e)}},ol]},function(s){var e=(0,St.peekBytes)(2)(s);return e[0]===33&&e[1]===255}),Uv=(0,Hs.conditional)({comment:[{codes:(0,St.readBytes)(2)},ol]},function(s){var e=(0,St.peekBytes)(2)(s);return e[0]===33&&e[1]===254}),Nv=[{header:[{signature:(0,St.readString)(3)},{version:(0,St.readString)(3)}]},{lsd:[{width:(0,St.readUnsigned)(!0)},{height:(0,St.readUnsigned)(!0)},{gct:(0,St.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,St.readByte)()},{pixelAspectRatio:(0,St.readByte)()}]},(0,Hs.conditional)({gct:(0,St.readArray)(3,function(s,e){return Math.pow(2,e.lsd.gct.size+1)})},function(s,e){return e.lsd.gct.exists}),{frames:(0,Hs.loop)([Iv,Hv,Uv,Lv,Dv],function(s){var e=(0,St.peekByte)()(s);return e===33||e===44})}],Bv=Nv;al.default=Bv});var yp=Tr(cl=>{"use strict";Object.defineProperty(cl,"__esModule",{value:!0});cl.deinterlace=void 0;var Ov=function(e,t){for(var n=new Array(e.length),i=e.length/t,r=function(d,f){var g=e.slice(f*t,(f+1)*t);n.splice.apply(n,[d*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<i;u+=a[l])r(u,c),c++;return n};cl.deinterlace=Ov});var _p=Tr(ll=>{"use strict";Object.defineProperty(ll,"__esModule",{value:!0});ll.lzw=void 0;var Fv=function(e,t,n){var i=4096,r=-1,o=n,a,c,l,u,h,d,f,w,g,x,P,m,L,T,C,v,p=new Array(n),E=new Array(i),_=new Array(i),y=new Array(i+1);for(m=e,c=1<<m,h=c+1,a=c+2,f=r,u=m+1,l=(1<<u)-1,g=0;g<c;g++)E[g]=0,_[g]=g;var P,w,b,L,T,v,C;for(P=w=b=L=T=v=C=0,x=0;x<o;){if(T===0){if(w<u){P+=t[C]<<w,w+=8,C++;continue}if(g=P&l,P>>=u,w-=u,g>a||g==h)break;if(g==c){u=m+1,l=(1<<u)-1,a=c+2,f=r;continue}if(f==r){y[T++]=_[g],f=g,L=g;continue}for(d=g,g==a&&(y[T++]=L,g=f);g>c;)y[T++]=_[g],g=E[g];L=_[g]&255,y[T++]=L,a<i&&(E[a]=f,_[a]=L,a++,!(a&l)&&a<i&&(u++,l+=a)),f=d}T--,p[v++]=y[T],x++}for(x=v;x<o;x++)p[x]=0;return p};ll.lzw=Fv});var vp=Tr(Us=>{"use strict";Object.defineProperty(Us,"__esModule",{value:!0});Us.decompressFrames=Us.decompressFrame=Us.parseGIF=void 0;var zv=Xv(xp()),Gv=Jh(),kv=Qh(),Vv=yp(),Wv=_p();function Xv(s){return s&&s.__esModule?s:{default:s}}var qv=function(e){var t=new Uint8Array(e);return(0,Gv.parse)((0,kv.buildStream)(t),zv.default)};Us.parseGIF=qv;var jv=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),i=0;i<t;i++){var r=i*4,o=e.pixels[i],a=e.colorTable[o]||[0,0,0];n[r]=a[0],n[r+1]=a[1],n[r+2]=a[2],n[r+3]=o!==e.transparentIndex?255:0}return n},Ep=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var i=e.image,r=i.descriptor.width*i.descriptor.height,o=(0,Wv.lzw)(i.data.minCodeSize,i.data.blocks,r);i.descriptor.lct.interlaced&&(o=(0,Vv.deinterlace)(o,i.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return i.descriptor.lct&&i.descriptor.lct.exists?a.colorTable=i.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),n&&(a.patch=jv(a)),a};Us.decompressFrame=Ep;var Yv=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return Ep(n,e.gct,t)})};Us.decompressFrames=Yv});var Ch="170";var Um=0,rf=1,Nm=2;var L0=1,Ph=2,Zi=3,ui=0,Rn=1,un=2,Di=0,qr=1,wi=2,of=3,af=4,Bm=5,nr=100,Om=101,Fm=102,zm=103,Gm=104,km=200,Vm=201,Wm=202,Xm=203,cu=204,lu=205,qm=206,jm=207,Ym=208,$m=209,Zm=210,Km=211,Jm=212,Qm=213,eg=214,uu=0,hu=1,du=2,Zr=3,fu=4,pu=5,mu=6,gu=7,D0=0,tg=1,ng=2,Ts=0,Ih=1,Lh=2,Dh=3,ma=4,ig=5,Hh=6,Uh=7,cf="attached",sg="detached",H0=300,Kr=301,Jr=302,Qo=303,xu=304,jc=306,dn=1e3,Ji=1001,ea=1002,Hn=1003,Nh=1004;var Vr=1005;var qn=1006,jo=1007;var Li=1008;var ts=1009,U0=1010,N0=1011,ta=1012,Bh=1013,sr=1014,bi=1015,Ri=1016,Oh=1017,Fh=1018,Qr=1020,B0=35902,O0=1021,F0=1022,ci=1023,z0=1024,G0=1025,jr=1026,eo=1027,zh=1028,Gh=1029,k0=1030,kh=1031;var Vh=1033,fc=33776,pc=33777,mc=33778,gc=33779,yu=35840,_u=35841,Eu=35842,vu=35843,Mu=36196,Tu=37492,Su=37496,bu=37808,wu=37809,Ru=37810,Au=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Du=37816,Hu=37817,Uu=37818,Nu=37819,Bu=37820,Ou=37821,xc=36492,Fu=36494,zu=36495,V0=36283,Gu=36284,ku=36285,Vu=36286;var to=2300,no=2301,wl=2302,lf=2400,uf=2401,hf=2402,rg=2500;var W0=0,Yc=1,ga=2,og=3200,ag=3201;var X0=0,cg=1,Ii="",At="srgb",Un="srgb-linear",$c="linear",$t="srgb";var Sr=7680;var df=519,lg=512,ug=513,hg=514,q0=515,dg=516,fg=517,pg=518,mg=519,Wu=35044;var ff="300 es",Qi=2e3,yc=2001,bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,Yo=Math.PI/180,io=180/Math.PI;function li(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function _n(s,e,t){return Math.max(e,Math.min(t,s))}function Wh(s,e){return(s%e+e)%e}function gg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function xg(s,e,t){return s!==e?(t-s)/(e-s):0}function $o(s,e,t){return(1-t)*s+t*e}function yg(s,e,t,n){return $o(s,e,1-Math.exp(-t*n))}function _g(s,e=1){return e-Math.abs(Wh(s,e*2)-e)}function Eg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function vg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Mg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Tg(s,e){return s+Math.random()*(e-s)}function Sg(s){return s*(.5-Math.random())}function bg(s){s!==void 0&&(pf=s);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wg(s){return s*Yo}function Rg(s){return s*io}function Ag(s){return(s&s-1)===0&&s!==0}function Cg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ig(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Kt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var j0={DEG2RAD:Yo,RAD2DEG:io,generateUUID:li,clamp:_n,euclideanModulo:Wh,mapLinear:gg,inverseLerp:xg,lerp:$o,damp:yg,pingpong:_g,smoothstep:Eg,smootherstep:vg,randInt:Mg,randFloat:Tg,randFloatSpread:Sg,seededRandom:bg,degToRad:wg,radToDeg:Rg,isPowerOfTwo:Ag,ceilPowerOfTwo:Cg,floorPowerOfTwo:Pg,setQuaternionFromProperEuler:Ig,normalize:Kt,denormalize:Si},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],E=i[1],_=i[4],y=i[7],P=i[2],w=i[5],b=i[8];return r[0]=o*x+a*E+c*P,r[3]=o*m+a*_+c*w,r[6]=o*p+a*y+c*b,r[1]=l*x+u*E+h*P,r[4]=l*m+u*_+h*w,r[7]=l*p+u*y+h*b,r[2]=d*x+f*E+g*P,r[5]=d*m+f*_+g*w,r[8]=d*p+f*y+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new vt;function Y0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lg(){let s=na("canvas");return s.style.display="block",s}var mf={};function Xo(s){s in mf||(mf[s]=!0,console.warn(s))}function Dg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hg(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ug(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Rt={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===$t&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===$t&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?$c:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gf=[.64,.33,.3,.6,.15,.06],xf=[.2126,.7152,.0722],yf=[.3127,.329],_f=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt.define({[Un]:{primaries:gf,whitePoint:yf,transfer:$c,toXYZ:_f,fromXYZ:Ef,luminanceCoefficients:xf,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:gf,whitePoint:yf,transfer:$t,toXYZ:_f,fromXYZ:Ef,luminanceCoefficients:xf,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var br,Xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{br===void 0&&(br=na("canvas")),br.width=e.width,br.height=e.height;let n=br.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,_c=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Al(i[o].image)):r.push(Al(i[o]))}else r=Al(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bg=0,An=class s extends bs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ji,i=Ji,r=qn,o=Li,a=ci,c=ts,l=s.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=li(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==H0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=H0;An.DEFAULT_ANISOTROPY=1;var Wt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,P=(p+1)/2,w=(u+d)/4,b=(h+x)/4,L=(g+m)/4;return _>y&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=b/n):y>P?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=b/r,i=L/r),this.set(n,i,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qu=class extends bs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _c(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ec=class extends An{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends An{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),w=Math.atan2(P,p*E);m=Math.sin(m*w)/P,a=Math.sin(a*w)/P}let y=a*E;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=P,l*=P,u*=P,h*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new H,vf=new mn,jn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),Ua.subVectors(this.max,Ho),wr.subVectors(e.a,Ho),Rr.subVectors(e.b,Ho),Ar.subVectors(e.c,Ho),ms.subVectors(Rr,wr),gs.subVectors(Ar,Rr),$s.subVectors(wr,Ar);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-$s.z,$s.y,ms.z,0,-ms.x,gs.z,0,-gs.x,$s.z,0,-$s.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-$s.y,$s.x,0];return!Pl(t,wr,Rr,Ar,Ua)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,wr,Rr,Ar,Ua))?!1:(Na.crossVectors(ms,gs),t=[Na.x,Na.y,Na.z],Pl(t,wr,Rr,Ar,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wi=[new H,new H,new H,new H,new H,new H,new H,new H],vi=new H,Ha=new jn,wr=new H,Rr=new H,Ar=new H,ms=new H,gs=new H,$s=new H,Ho=new H,Ua=new H,Na=new H,Zs=new H;function Pl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);let a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Og=new jn,Uo=new H,Il=new H,ei=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Il)),this.expandByPoint(Uo.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new H,Ll=new H,Ba=new H,xs=new H,Dl=new H,Oa=new H,Hl=new H,rr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ll.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=xs.dot(this.direction),c=-xs.dot(Ba),l=xs.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ll).addScaledVector(Ba,d),f}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,r){Dl.subVectors(t,e),Oa.subVectors(n,e),Hl.crossVectors(Dl,Oa);let o=this.direction.dot(Hl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,e);let c=a*this.direction.dot(Oa.crossVectors(xs,Oa));if(c<0)return null;let l=a*this.direction.dot(Dl.cross(xs));if(l<0||c+l>o)return null;let u=-a*xs.dot(Hl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,zg)}lookAt(e,t,n){let i=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ys.crossVectors(n,Jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ys.crossVectors(n,Jn)),ys.normalize(),Fa.crossVectors(Jn,ys),i[0]=ys.x,i[4]=Fa.x,i[8]=Jn.x,i[1]=ys.y,i[5]=Fa.y,i[9]=Jn.y,i[2]=ys.z,i[6]=Fa.z,i[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],E=n[3],_=n[7],y=n[11],P=n[15],w=i[0],b=i[4],L=i[8],T=i[12],v=i[1],C=i[5],U=i[9],z=i[13],G=i[2],ee=i[6],B=i[10],K=i[14],N=i[3],W=i[7],Z=i[11],ue=i[15];return r[0]=o*w+a*v+c*G+l*N,r[4]=o*b+a*C+c*ee+l*W,r[8]=o*L+a*U+c*B+l*Z,r[12]=o*T+a*z+c*K+l*ue,r[1]=u*w+h*v+d*G+f*N,r[5]=u*b+h*C+d*ee+f*W,r[9]=u*L+h*U+d*B+f*Z,r[13]=u*T+h*z+d*K+f*ue,r[2]=g*w+x*v+m*G+p*N,r[6]=g*b+x*C+m*ee+p*W,r[10]=g*L+x*U+m*B+p*Z,r[14]=g*T+x*z+m*K+p*ue,r[3]=E*w+_*v+y*G+P*N,r[7]=E*b+_*C+y*ee+P*W,r[11]=E*L+_*U+y*B+P*Z,r[15]=E*T+_*z+y*K+P*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],E=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,_=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,y=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,P=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,w=t*E+n*_+i*y+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=E*b,e[1]=(x*d*r-h*m*r-x*i*f+n*m*f+h*i*p-n*d*p)*b,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*b,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*b,e[4]=_*b,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*b,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*b,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*b,e[8]=y*b,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*b,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*b,e[12]=P*b,e[13]=(u*x*i-g*h*i+g*n*d-t*x*d-u*n*m+t*h*m)*b,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*b,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,E=c*l,_=c*u,y=c*h,P=n.x,w=n.y,b=n.z;return i[0]=(1-(x+p))*P,i[1]=(f+y)*P,i[2]=(g-_)*P,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+_)*b,i[9]=(m-E)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Cr.set(i[0],i[1],i[2]).length(),o=Cr.set(i[4],i[5],i[6]).length(),a=Cr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Mi.copy(this);let l=1/r,u=1/o,h=1/a;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Qi){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Qi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Qi){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*l,f=(n+i)*u,g,x;if(a===Qi)g=(o+r)*h,x=-2*h;else if(a===yc)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new H,Mi=new lt,Fg=new H(0,0,0),zg=new H(1,1,1),ys=new H,Fa=new H,Jn=new H,Mf=new lt,Tf=new mn,hi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gg=0,Sf=new H,Pr=new mn,qi=new lt,za=new H,No=new H,kg=new H,Vg=new mn,bf=new H(1,0,0),wf=new H(0,1,0),Rf=new H(0,0,1),Af={type:"added"},Wg={type:"removed"},Ir={type:"childadded",child:null},Ul={type:"childremoved",child:null},Gt=class s extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new H,t=new hi,n=new mn,i=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new vt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(No,za,this.up):qi.lookAt(za,No,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),Pr.setFromRotationMatrix(qi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wg),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Gt.DEFAULT_UP=new H(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new H,ji=new H,Nl=new H,Yi=new H,Lr=new H,Dr=new H,Cf=new H,Bl=new H,Ol=new H,Fl=new H,zl=new Wt,Gl=new Wt,kl=new Wt,vs=class s{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ti.subVectors(e,t),i.cross(Ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ti.subVectors(i,t),ji.subVectors(n,t),Nl.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(ji),c=Ti.dot(Nl),l=ji.dot(ji),u=ji.dot(Nl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return zl.setScalar(0),Gl.setScalar(0),kl.setScalar(0),zl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,i){return Ti.subVectors(n,t),ji.subVectors(e,t),Ti.cross(ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ti.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Lr.subVectors(i,n),Dr.subVectors(r,n),Bl.subVectors(e,n);let c=Lr.dot(Bl),l=Dr.dot(Bl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,i);let u=Lr.dot(Ol),h=Dr.dot(Ol);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Lr,o);Fl.subVectors(e,r);let f=Lr.dot(Fl),g=Dr.dot(Fl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Dr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Cf.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Cf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Vl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Rt.workingColorSpace){if(e=Wh(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return Rt.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=$0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Rt.fromWorkingColorSpace(Dn.copy(this),e),Math.round(_n(Dn.r*255,0,255))*65536+Math.round(_n(Dn.g*255,0,255))*256+Math.round(_n(Dn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,r=Dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=At){Rt.fromWorkingColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,i=Dn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(Ga);let n=$o(_s.h,Ga.h,t),i=$o(_s.s,Ga.s,t),r=$o(_s.l,Ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Qe;Qe.NAMES=$0;var Xg=0,Yn=class extends bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=li(),this.name="",this.blending=qr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=lu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cu&&(n.blendSrc=this.blendSrc),this.blendDst!==lu&&(n.blendDst=this.blendDst),this.blendEquation!==nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==df&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pt=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=D0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gn=new H,ka=new ve,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wu&&(e.usage=this.usage),e}};var vc=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mc=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=0,ai=new lt,Wl=new Gt,Hr=new H,Qn=new jn,Bo=new jn,wn=new H,Jt=class s extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?Mc:vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(Qn.min,Bo.min),Qn.expandByPoint(wn),wn.addVectors(Qn.max,Bo.max),Qn.expandByPoint(wn)):(Qn.expandByPoint(Bo.min),Qn.expandByPoint(Bo.max))}Qn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(e,l),wn.add(Hr)),i=Math.max(i,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new H,c[L]=new H;let l=new H,u=new H,h=new H,d=new ve,f=new ve,g=new ve,x=new H,m=new H;function p(L,T,v){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[L].add(x),a[T].add(x),a[v].add(x),c[L].add(m),c[T].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,T=E.length;L<T;++L){let v=E[L],C=v.start,U=v.count;for(let z=C,G=C+U;z<G;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new H,y=new H,P=new H,w=new H;function b(L){P.fromBufferAttribute(i,L),w.copy(P);let T=a[L];_.copy(T),_.sub(P.multiplyScalar(P.dot(T))).normalize(),y.crossVectors(w,T);let C=y.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,C)}for(let L=0,T=E.length;L<T;++L){let v=E[L],C=v.start,U=v.count;for(let z=C,G=C+U;z<G;z+=3)b(e.getX(z+0)),b(e.getX(z+1)),b(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Ft(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new lt,Ks=new rr,Va=new ei,If=new H,Wa=new H,Xa=new H,qa=new H,Xl=new H,ja=new H,Lf=new H,Ya=new H,O=class extends Gt{constructor(e=new Jt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Xl.fromBufferAttribute(h,e),o?ja.addScaledVector(Xl,u):ja.addScaledVector(Xl.sub(t),u))}t.add(ja)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Va.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Va,If)===null||Ks.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,P=_;y<P;y+=3){let w=a.getX(y),b=a.getX(y+1),L=a.getX(y+2);i=$a(this,p,e,n,l,u,h,w,b,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=$a(this,o,e,n,l,u,h,E,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,P=_;y<P;y+=3){let w=y,b=y+1,L=y+2;i=$a(this,p,e,n,l,u,h,w,b,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=m,_=m+1,y=m+2;i=$a(this,o,e,n,l,u,h,E,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function jg(s,e,t,n,i,r,o,a){let c;if(e.side===Rn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ui,a),c===null)return null;Ya.copy(a),Ya.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:s}}function $a(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Wa),s.getVertexPosition(c,Xa),s.getVertexPosition(l,qa);let u=jg(s,e,t,n,Wa,Xa,qa,Lf);if(u){let h=new H;vs.getBarycoord(Lf,Wa,Xa,qa,h),i&&(u.uv=vs.getInterpolatedAttribute(i,a,c,l,h,new ve)),r&&(u.uv1=vs.getInterpolatedAttribute(r,a,c,l,h,new ve)),o&&(u.normal=vs.getInterpolatedAttribute(o,a,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};vs.getNormal(Wa,Xa,qa,d.normal),u.face=d,u.barycoord=h}return u}var Ce=class s extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(x,m,p,E,_,y,P,w,b,L,T){let v=y/b,C=P/L,U=y/2,z=P/2,G=w/2,ee=b+1,B=L+1,K=0,N=0,W=new H;for(let Z=0;Z<B;Z++){let ue=Z*C-z;for(let Me=0;Me<ee;Me++){let Ge=Me*v-U;W[x]=Ge*E,W[m]=ue*_,W[p]=G,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=w>0?1:-1,u.push(W.x,W.y,W.z),h.push(Me/b),h.push(1-Z/L),K+=1}}for(let Z=0;Z<L;Z++)for(let ue=0;ue<b;ue++){let Me=d+ue+ee*Z,Ge=d+ue+ee*(Z+1),ie=d+(ue+1)+ee*(Z+1),de=d+(ue+1)+ee*Z;c.push(Me,Ge,de),c.push(Ge,ie,de),N+=6}a.addGroup(f,N,T),f+=N,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function On(s){let e={};for(let t=0;t<s.length;t++){let n=so(s[t]);for(let i in n)e[i]=n[i]}return e}function Yg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Z0(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Is={clone:so,merge:On},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tc=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new H,Df=new ve,Hf=new ve,En=class extends Tc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Hf),t.subVectors(Hf,Df)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Nr=1,Yu=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new En(Ur,Nr,e,t);i.layers=this.layers,this.add(i);let r=new En(Ur,Nr,e,t);r.layers=this.layers,this.add(r);let o=new En(Ur,Nr,e,t);o.layers=this.layers,this.add(o);let a=new En(Ur,Nr,e,t);a.layers=this.layers,this.add(a);let c=new En(Ur,Nr,e,t);c.layers=this.layers,this.add(c);let l=new En(Ur,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sc=class extends An{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$u=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ce(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Di});r.uniforms.tEquirect.value=t;let o=new O(i,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=qn),new Yu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ql=new H,Kg=new H,Jg=new vt,Ki=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ql.subVectors(n,t).cross(Kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jg.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new ei,Za=new H,sa=class{constructor(e=new Ki,t=new Ki,n=new Ki,i=new Ki,r=new Ki,o=new Ki){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],E=i[13],_=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+u,m+g,y+E).normalize(),n[3].setComponents(c-o,d-u,m-g,y-E).normalize(),n[4].setComponents(c-a,d-h,m-x,y-_).normalize(),t===Qi)n[5].setComponents(c+a,d+h,m+x,y+_).normalize();else if(t===yc)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Za.x=i.normal.x>0?e.max.x:e.min.x,Za.y=i.normal.y>0?e.max.y:e.min.y,Za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function K0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qg(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var it=class s extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let E=p*d-o;for(let _=0;_<l;_++){let y=_*h-r;g.push(y,-E,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let _=E+l*p,y=E+l*(p+1),P=E+1+l*(p+1),w=E+1+l*p;f.push(_,y,w),f.push(y,P,w)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,Jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ny=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,Ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,w1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:cx,batching_vertex:lx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:dx,iridescence_fragment:fx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:yx,color_fragment:_x,color_pars_fragment:Ex,color_pars_vertex:vx,color_vertex:Mx,common:Tx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:bx,displacementmap_pars_vertex:wx,displacementmap_vertex:Rx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Dx,envmap_pars_fragment:Hx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:qx,envmap_vertex:Nx,fog_vertex:Bx,fog_pars_vertex:Ox,fog_fragment:Fx,fog_pars_fragment:zx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:kx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:jx,lights_toon_pars_fragment:Yx,lights_phong_fragment:$x,lights_phong_pars_fragment:Zx,lights_physical_fragment:Kx,lights_physical_pars_fragment:Jx,lights_fragment_begin:Qx,lights_fragment_maps:ey,lights_fragment_end:ty,logdepthbuf_fragment:ny,logdepthbuf_pars_fragment:iy,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:ry,map_fragment:oy,map_pars_fragment:ay,map_particle_fragment:cy,map_particle_pars_fragment:ly,metalnessmap_fragment:uy,metalnessmap_pars_fragment:hy,morphinstance_vertex:dy,morphcolor_vertex:fy,morphnormal_vertex:py,morphtarget_pars_vertex:my,morphtarget_vertex:gy,normal_fragment_begin:xy,normal_fragment_maps:yy,normal_pars_fragment:_y,normal_pars_vertex:Ey,normal_vertex:vy,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:Ty,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:by,iridescence_pars_fragment:wy,opaque_fragment:Ry,packing:Ay,premultiplied_alpha_fragment:Cy,project_vertex:Py,dithering_fragment:Iy,dithering_pars_fragment:Ly,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Ny,shadowmap_vertex:By,shadowmask_pars_fragment:Oy,skinbase_vertex:Fy,skinning_pars_vertex:zy,skinning_vertex:Gy,skinnormal_vertex:ky,specularmap_fragment:Vy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:qy,transmission_fragment:jy,transmission_pars_fragment:Yy,uv_pars_fragment:$y,uv_pars_vertex:Zy,uv_vertex:Ky,worldpos_vertex:Jy,background_vert:Qy,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:r1,depth_frag:o1,distanceRGBA_vert:a1,distanceRGBA_frag:c1,equirect_vert:l1,equirect_frag:u1,linedashed_vert:h1,linedashed_frag:d1,meshbasic_vert:f1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:x1,meshmatcap_frag:y1,meshnormal_vert:_1,meshnormal_frag:E1,meshphong_vert:v1,meshphong_frag:M1,meshphysical_vert:T1,meshphysical_frag:S1,meshtoon_vert:b1,meshtoon_frag:w1,points_vert:R1,points_frag:A1,shadow_vert:C1,shadow_frag:P1,sprite_vert:I1,sprite_frag:L1},Ye={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Pi={basic:{uniforms:On([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:On([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:On([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:On([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:On([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:On([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:On([Ye.points,Ye.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:On([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:On([Ye.common,Ye.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:On([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:On([Ye.sprite,Ye.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:On([Ye.common,Ye.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:On([Ye.lights,Ye.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Pi.physical={uniforms:On([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ka={r:0,b:0,g:0},Qs=new hi,D1=new lt;function H1(s,e,t,n,i,r,o){let a=new Qe(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?t:e).get(_)),_}function x(E){let _=!1,y=g(E);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===jc)?(u===void 0&&(u=new O(new Ce(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:so(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Qs)),u.material.toneMapped=Rt.getTransfer(y.colorSpace)!==$t,(h!==y||d!==y.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new O(new it(2,2),new vn({name:"BackgroundMaterial",uniforms:so(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(y.colorSpace)!==$t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,_){E.getRGB(Ka,Z0(s)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:m}}function U1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,C,U,z,G){let ee=!1,B=h(z,U,C);r!==B&&(r=B,l(r.object)),ee=f(v,z,U,G),ee&&g(v,z,U,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,y(v,C,U,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function u(v){return s.deleteVertexArray(v)}function h(v,C,U){let z=U.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let ee=G[C.id];ee===void 0&&(ee={},G[C.id]=ee);let B=ee[z];return B===void 0&&(B=d(c()),ee[z]=B),B}function d(v){let C=[],U=[],z=[];for(let G=0;G<t;G++)C[G]=0,U[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,C,U,z){let G=r.attributes,ee=C.attributes,B=0,K=U.getAttributes();for(let N in K)if(K[N].location>=0){let Z=G[N],ue=ee[N];if(ue===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),Z===void 0||Z.attribute!==ue||ue&&Z.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function g(v,C,U,z){let G={},ee=C.attributes,B=0,K=U.getAttributes();for(let N in K)if(K[N].location>=0){let Z=ee[N];Z===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let ue={};ue.attribute=Z,Z&&Z.data&&(ue.data=Z.data),G[N]=ue,B++}r.attributes=G,r.attributesNum=B,r.index=z}function x(){let v=r.newAttributes;for(let C=0,U=v.length;C<U;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){let U=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;U[v]=1,z[v]===0&&(s.enableVertexAttribArray(v),z[v]=1),G[v]!==C&&(s.vertexAttribDivisor(v,C),G[v]=C)}function E(){let v=r.newAttributes,C=r.enabledAttributes;for(let U=0,z=C.length;U<z;U++)C[U]!==v[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function _(v,C,U,z,G,ee,B){B===!0?s.vertexAttribIPointer(v,C,U,G,ee):s.vertexAttribPointer(v,C,U,z,G,ee)}function y(v,C,U,z){x();let G=z.attributes,ee=U.getAttributes(),B=C.defaultAttributeValues;for(let K in ee){let N=ee[K];if(N.location>=0){let W=G[K];if(W===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),W!==void 0){let Z=W.normalized,ue=W.itemSize,Me=e.get(W);if(Me===void 0)continue;let Ge=Me.buffer,ie=Me.type,de=Me.bytesPerElement,Ue=ie===s.INT||ie===s.UNSIGNED_INT||W.gpuType===Bh;if(W.isInterleavedBufferAttribute){let me=W.data,qe=me.stride,nt=W.offset;if(me.isInstancedInterleavedBuffer){for(let Je=0;Je<N.locationSize;Je++)p(N.location+Je,me.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Je=0;Je<N.locationSize;Je++)m(N.location+Je);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let Je=0;Je<N.locationSize;Je++)_(N.location+Je,ue/N.locationSize,ie,Z,qe*de,(nt+ue/N.locationSize*Je)*de,Ue)}else{if(W.isInstancedBufferAttribute){for(let me=0;me<N.locationSize;me++)p(N.location+me,W.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let me=0;me<N.locationSize;me++)m(N.location+me);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let me=0;me<N.locationSize;me++)_(N.location+me,ue/N.locationSize,ie,Z,ue*de,ue/N.locationSize*me*de,Ue)}}else if(B!==void 0){let Z=B[K];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(N.location,Z);break;case 3:s.vertexAttrib3fv(N.location,Z);break;case 4:s.vertexAttrib4fv(N.location,Z);break;default:s.vertexAttrib1fv(N.location,Z)}}}}E()}function P(){L();for(let v in n){let C=n[v];for(let U in C){let z=C[U];for(let G in z)u(z[G].object),delete z[G];delete C[U]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let U in C){let z=C[U];for(let G in z)u(z[G].object),delete z[G];delete C[U]}delete n[v.id]}function b(v){for(let C in n){let U=n[C];if(U[v.id]===void 0)continue;let z=U[v.id];for(let G in z)u(z[G].object),delete z[G];delete U[v.id]}}function L(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function N1(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==ci&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let L=b===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ts&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==bi&&!L)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:w}}function O1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ki,a=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let E=r?0:n,_=E*4,y=p.clippingState||null;c.value=y,y=u(g,d,_,f);for(let P=0;P!==_;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function F1(s){let e=new WeakMap;function t(o,a){return a===Qo?o.mapping=Kr:a===xu&&(o.mapping=Jr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===xu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $u(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ws=class extends Tc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wr=4,Uf=[.125,.215,.35,.446,.526,.582],ir=20,jl=new ws,Nf=new Qe,Yl=null,$l=0,Zl=0,Kl=!1,tr=(1+Math.sqrt(5))/2,Br=1/tr,Bf=[new H(-tr,Br,0),new H(tr,Br,0),new H(-Br,0,tr),new H(Br,0,tr),new H(0,tr,-Br),new H(0,tr,Br),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Yl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,$l,Zl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Ri,format:ci,colorSpace:Un,depthBuffer:!1},i=Of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z1(r)),this._blurMaterial=G1(r,e,t)}return i}_compileMaterial(e){let t=new O(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,n,i){let a=new En(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Nf),u.toneMapping=Ts,u.autoClear=!1;let f=new Pt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new O(new Ce,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Nf),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Ja(i,E*_,p>2?_:0,_,_),u.setRenderTarget(i),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Kr||e.mapping===Jr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new O(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,jl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bf[(i-r-1)%Bf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new O(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ir-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):ir;m>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);let p=[],E=0;for(let b=0;b<ir;++b){let L=b/x,T=Math.exp(-L*L/2);p.push(T),b===0?E+=T:b<m&&(E+=2*T)}for(let b=0;b<p.length;b++)p[b]=p[b]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[i],P=3*y*(i>_-Wr?i-_+Wr:0),w=4*(this._cubeSize-y);Ja(t,P,w,3*y,2*y),c.setRenderTarget(t),c.render(h,jl)}};function z1(s){let e=[],t=[],n=[],i=s,r=s-Wr+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Wr?c=Uf[o-s+Wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let b=w%3*2/3-1,L=w>2?0:-1,T=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];E.set(T,x*g*w),_.set(d,m*g*w);let v=[w,w,w,w,w,w];y.set(v,p*g*w)}let P=new Jt;P.setAttribute("position",new Ft(E,x)),P.setAttribute("uv",new Ft(_,m)),P.setAttribute("faceIndex",new Ft(y,p)),e.push(P),i>Wr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Of(s,e,t){let n=new Fn(s,e,t);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function G1(s,e,t){let n=new Float32Array(ir),i=new H(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ff(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function zf(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function k1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qo||c===xu,u=c===Kr||c===Jr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ro(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new ro(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function V1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function W1(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let _=0,y=E.length;_<y;_+=3){let P=E[_+0],w=E[_+1],b=E[_+2];d.push(P,w,w,b,b,P)}}else if(g!==void 0){let E=g.array;x=g.version;for(let _=0,y=E.length/3-1;_<y;_+=3){let P=_+0,w=_+1,b=_+2;d.push(P,w,w,b,b,P)}}else return;let m=new(Y0(d)?Mc:vc)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function X1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*x[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function q1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function j1(s,e,t){let n=new WeakMap,i=new Wt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let T=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*P*4*h),b=new Ec(w,y,P,h);b.type=bi,b.needsUpdate=!0;let L=_*4;for(let v=0;v<h;v++){let C=m[v],U=p[v],z=E[v],G=y*P*4*v;for(let ee=0;ee<C.count;ee++){let B=ee*L;f===!0&&(i.fromBufferAttribute(C,ee),w[G+B+0]=i.x,w[G+B+1]=i.y,w[G+B+2]=i.z,w[G+B+3]=0),g===!0&&(i.fromBufferAttribute(U,ee),w[G+B+4]=i.x,w[G+B+5]=i.y,w[G+B+6]=i.z,w[G+B+7]=0),x===!0&&(i.fromBufferAttribute(z,ee),w[G+B+8]=i.x,w[G+B+9]=i.y,w[G+B+10]=i.z,w[G+B+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new ve(y,P)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Y1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var bc=class extends An{constructor(e,t,n,i,r,o,a,c,l,u=jr){if(u!==jr&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===jr&&(n=sr),n===void 0&&u===eo&&(n=Qr),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Hn,this.minFilter=c!==void 0?c:Hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},J0=new An,Gf=new bc(1,1),Q0=new Ec,ep=new ju,tp=new Sc,kf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function po(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=kf[i];if(r===void 0&&(r=new Float32Array(i),kf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Tn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zc(s,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function $1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2fv(this.addr,e),Tn(t,e)}}function K1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;s.uniform3fv(this.addr,e),Tn(t,e)}}function J1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4fv(this.addr,e),Tn(t,e)}}function Q1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Mn(t,n))return;qf.set(n),s.uniformMatrix2fv(this.addr,!1,qf),Tn(t,n)}}function e_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Mn(t,n))return;Xf.set(n),s.uniformMatrix3fv(this.addr,!1,Xf),Tn(t,n)}}function t_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Mn(t,n))return;Wf.set(n),s.uniformMatrix4fv(this.addr,!1,Wf),Tn(t,n)}}function n_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function i_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2iv(this.addr,e),Tn(t,e)}}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3iv(this.addr,e),Tn(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4iv(this.addr,e),Tn(t,e)}}function o_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function a_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2uiv(this.addr,e),Tn(t,e)}}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3uiv(this.addr,e),Tn(t,e)}}function l_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4uiv(this.addr,e),Tn(t,e)}}function u_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Gf.compareFunction=q0,r=Gf):r=J0,t.setTexture2D(e||r,i)}function h_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ep,i)}function d_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tp,i)}function f_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Q0,i)}function p_(s){switch(s){case 5126:return $1;case 35664:return Z1;case 35665:return K1;case 35666:return J1;case 35674:return Q1;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(s,e){s.uniform1fv(this.addr,e)}function g_(s,e){let t=po(e,this.size,2);s.uniform2fv(this.addr,t)}function x_(s,e){let t=po(e,this.size,3);s.uniform3fv(this.addr,t)}function y_(s,e){let t=po(e,this.size,4);s.uniform4fv(this.addr,t)}function __(s,e){let t=po(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function E_(s,e){let t=po(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function v_(s,e){let t=po(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function M_(s,e){s.uniform1iv(this.addr,e)}function T_(s,e){s.uniform2iv(this.addr,e)}function S_(s,e){s.uniform3iv(this.addr,e)}function b_(s,e){s.uniform4iv(this.addr,e)}function w_(s,e){s.uniform1uiv(this.addr,e)}function R_(s,e){s.uniform2uiv(this.addr,e)}function A_(s,e){s.uniform3uiv(this.addr,e)}function C_(s,e){s.uniform4uiv(this.addr,e)}function P_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||J0,r[o])}function I_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ep,r[o])}function L_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||tp,r[o])}function D_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Q0,r[o])}function H_(s){switch(s){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return E_;case 35676:return v_;case 5124:case 35670:return M_;case 35667:case 35671:return T_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return R_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H_(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function jf(s,e){s.seq.push(e),s.map[e.id]=e}function U_(s,e,t){let n=s.name,i=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){jf(t,l===void 0?new Zu(a,s,e):new Ku(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Ju(a),jf(t,h)),t=h}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);U_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Yf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var N_=37297,B_=0;function O_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $f=new vt;function F_(s){Rt._getMatrix($f,Rt.workingColorSpace,s);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(s)){case $c:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+O_(s.getShaderSource(e),o)}else return i}function z_(s,e){let t=F_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G_(s,e){let t;switch(e){case Ih:t="Linear";break;case Lh:t="Reinhard";break;case Dh:t="Cineon";break;case ma:t="ACESFilmic";break;case Hh:t="AgX";break;case Uh:t="Neutral";break;case ig:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new H;function k_(){Rt.getLuminanceCoefficients(Qa);let s=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function W_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function qo(s){return s!==""}function Kf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(s){return s.replace(q_,Y_)}var j_=new Map;function Y_(s,e){let t=Tt[e];if(t===void 0){let n=j_.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(s){return s.replace($_,Z_)}function Z_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function e0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function K_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===L0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function J_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Kr:case Jr:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Jr:e="ENVMAP_MODE_REFRACTION";break}return e}function eE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case D0:e="ENVMAP_BLENDING_MULTIPLY";break;case tg:e="ENVMAP_BLENDING_MIX";break;case ng:e="ENVMAP_BLENDING_ADD";break}return e}function tE(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function nE(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=K_(t),l=J_(t),u=Q_(t),h=eE(t),d=tE(t),f=V_(t),g=W_(r),x=i.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ts?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,z_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Qu(o),o=Kf(o,t),o=Jf(o,t),a=Qu(a),a=Kf(a,t),a=Jf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+m+o,y=E+p+a,P=Yf(i,i.VERTEX_SHADER,_),w=Yf(i,i.FRAGMENT_SHADER,y);i.attachShader(x,P),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(w).trim(),ee=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ee=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,w);else{let K=Zf(i,P,"vertex"),N=Zf(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+K+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||G==="")&&(B=!1);B&&(C.diagnostics={runnable:ee,programLog:U,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(w),L=new $r(i,x),T=X_(i,x)}let L;this.getUniforms=function(){return L===void 0&&b(this),L};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,N_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=w,this}var iE=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=iE++,this.code=e,this.usedTimes=0}};function sE(s,e,t,n,i,r,o){let a=new ia,c=new eh,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,v,C,U,z){let G=U.fog,ee=z.geometry,B=T.isMeshStandardMaterial?U.environment:null,K=(T.isMeshStandardMaterial?t:e).get(T.envMap||B),N=K&&K.mapping===jc?K.image.height:null,W=g[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let Z=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ue=Z!==void 0?Z.length:0,Me=0;ee.morphAttributes.position!==void 0&&(Me=1),ee.morphAttributes.normal!==void 0&&(Me=2),ee.morphAttributes.color!==void 0&&(Me=3);let Ge,ie,de,Ue;if(W){let be=Pi[W];Ge=be.vertexShader,ie=be.fragmentShader}else Ge=T.vertexShader,ie=T.fragmentShader,c.update(T),de=c.getVertexShaderID(T),Ue=c.getFragmentShaderID(T);let me=s.getRenderTarget(),qe=s.state.buffers.depth.getReversed(),nt=z.isInstancedMesh===!0,Je=z.isBatchedMesh===!0,ft=!!T.map,_e=!!T.matcap,Te=!!K,D=!!T.aoMap,We=!!T.lightMap,fe=!!T.bumpMap,Fe=!!T.normalMap,Ne=!!T.displacementMap,De=!!T.emissiveMap,Re=!!T.metalnessMap,A=!!T.roughnessMap,M=T.anisotropy>0,Y=T.clearcoat>0,se=T.dispersion>0,oe=T.iridescence>0,le=T.sheen>0,je=T.transmission>0,Le=M&&!!T.anisotropyMap,q=Y&&!!T.clearcoatMap,ge=Y&&!!T.clearcoatNormalMap,Q=Y&&!!T.clearcoatRoughnessMap,he=oe&&!!T.iridescenceMap,Ee=oe&&!!T.iridescenceThicknessMap,ke=le&&!!T.sheenColorMap,Ie=le&&!!T.sheenRoughnessMap,et=!!T.specularMap,tt=!!T.specularColorMap,mt=!!T.specularIntensityMap,V=je&&!!T.transmissionMap,ze=je&&!!T.thicknessMap,ae=!!T.gradientMap,R=!!T.alphaMap,X=T.alphaTest>0,J=!!T.alphaHash,re=!!T.extensions,pe=Ts;T.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(pe=s.toneMapping);let Se={shaderID:W,shaderType:T.type,shaderName:T.name,vertexShader:Ge,fragmentShader:ie,defines:T.defines,customVertexShaderID:de,customFragmentShaderID:Ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Je,batchingColor:Je&&z._colorsTexture!==null,instancing:nt,instancingColor:nt&&z.instanceColor!==null,instancingMorph:nt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Un,alphaToCoverage:!!T.alphaToCoverage,map:ft,matcap:_e,envMap:Te,envMapMode:Te&&K.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:We,bumpMap:fe,normalMap:Fe,displacementMap:d&&Ne,emissiveMap:De,normalMapObjectSpace:Fe&&T.normalMapType===cg,normalMapTangentSpace:Fe&&T.normalMapType===X0,metalnessMap:Re,roughnessMap:A,anisotropy:M,anisotropyMap:Le,clearcoat:Y,clearcoatMap:q,clearcoatNormalMap:ge,clearcoatRoughnessMap:Q,dispersion:se,iridescence:oe,iridescenceMap:he,iridescenceThicknessMap:Ee,sheen:le,sheenColorMap:ke,sheenRoughnessMap:Ie,specularMap:et,specularColorMap:tt,specularIntensityMap:mt,transmission:je,transmissionMap:V,thicknessMap:ze,gradientMap:ae,opaque:T.transparent===!1&&T.blending===qr&&T.alphaToCoverage===!1,alphaMap:R,alphaTest:X,alphaHash:J,combine:T.combine,mapUv:ft&&x(T.map.channel),aoMapUv:D&&x(T.aoMap.channel),lightMapUv:We&&x(T.lightMap.channel),bumpMapUv:fe&&x(T.bumpMap.channel),normalMapUv:Fe&&x(T.normalMap.channel),displacementMapUv:Ne&&x(T.displacementMap.channel),emissiveMapUv:De&&x(T.emissiveMap.channel),metalnessMapUv:Re&&x(T.metalnessMap.channel),roughnessMapUv:A&&x(T.roughnessMap.channel),anisotropyMapUv:Le&&x(T.anisotropyMap.channel),clearcoatMapUv:q&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(T.sheenRoughnessMap.channel),specularMapUv:et&&x(T.specularMap.channel),specularColorMapUv:tt&&x(T.specularColorMap.channel),specularIntensityMapUv:mt&&x(T.specularIntensityMap.channel),transmissionMapUv:V&&x(T.transmissionMap.channel),thicknessMapUv:ze&&x(T.thicknessMap.channel),alphaMapUv:R&&x(T.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(Fe||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!ee.attributes.uv&&(ft||R),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:qe,skinning:z.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:ft&&T.map.isVideoTexture===!0&&Rt.getTransfer(T.map.colorSpace)===$t,decodeVideoTextureEmissive:De&&T.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(T.emissiveMap.colorSpace)===$t,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===un,flipSided:T.side===Rn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:re&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&T.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(T){let v=[];if(T.shaderID?v.push(T.shaderID):(v.push(T.customVertexShaderID),v.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)v.push(C),v.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(E(v,T),_(v,T),v.push(s.outputColorSpace)),v.push(T.customProgramCacheKey),v.join()}function E(T,v){T.push(v.precision),T.push(v.outputColorSpace),T.push(v.envMapMode),T.push(v.envMapCubeUVHeight),T.push(v.mapUv),T.push(v.alphaMapUv),T.push(v.lightMapUv),T.push(v.aoMapUv),T.push(v.bumpMapUv),T.push(v.normalMapUv),T.push(v.displacementMapUv),T.push(v.emissiveMapUv),T.push(v.metalnessMapUv),T.push(v.roughnessMapUv),T.push(v.anisotropyMapUv),T.push(v.clearcoatMapUv),T.push(v.clearcoatNormalMapUv),T.push(v.clearcoatRoughnessMapUv),T.push(v.iridescenceMapUv),T.push(v.iridescenceThicknessMapUv),T.push(v.sheenColorMapUv),T.push(v.sheenRoughnessMapUv),T.push(v.specularMapUv),T.push(v.specularColorMapUv),T.push(v.specularIntensityMapUv),T.push(v.transmissionMapUv),T.push(v.thicknessMapUv),T.push(v.combine),T.push(v.fogExp2),T.push(v.sizeAttenuation),T.push(v.morphTargetsCount),T.push(v.morphAttributeCount),T.push(v.numDirLights),T.push(v.numPointLights),T.push(v.numSpotLights),T.push(v.numSpotLightMaps),T.push(v.numHemiLights),T.push(v.numRectAreaLights),T.push(v.numDirLightShadows),T.push(v.numPointLightShadows),T.push(v.numSpotLightShadows),T.push(v.numSpotLightShadowsWithMaps),T.push(v.numLightProbes),T.push(v.shadowMapType),T.push(v.toneMapping),T.push(v.numClippingPlanes),T.push(v.numClipIntersection),T.push(v.depthPacking)}function _(T,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let v=g[T.type],C;if(v){let U=Pi[v];C=Is.clone(U.uniforms)}else C=T.uniforms;return C}function P(T,v){let C;for(let U=0,z=u.length;U<z;U++){let G=u[U];if(G.cacheKey===v){C=G,++C.usedTimes;break}}return C===void 0&&(C=new nE(s,v,T,r),u.push(C)),C}function w(T){if(--T.usedTimes===0){let v=u.indexOf(T);u[v]=u[u.length-1],u.pop(),T.destroy()}}function b(T){c.remove(T)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:L}}function rE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function oE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function t0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function n0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||oE),n.length>1&&n.sort(d||t0),i.length>1&&i.sort(d||t0)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function aE(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new n0,s.set(n,[o])):i>=r.length?(o=new n0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function cE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Qe};break;case"SpotLight":t={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function lE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var uE=0;function hE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function dE(s){let e=new cE,t=lE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let i=new H,r=new lt,o=new lt;function a(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,E=0,_=0,y=0,P=0,w=0,b=0;l.sort(hE);for(let T=0,v=l.length;T<v;T++){let C=l[T],U=C.color,z=C.intensity,G=C.distance,ee=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*z,h+=U.g*z,d+=U.b*z;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],z);b++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,N=t.get(C);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=ee,n.directionalShadowMatrix[f]=C.shadow.matrix,E++}n.directional[f]=B,f++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(U).multiplyScalar(z),B.distance=G,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[x]=B;let K=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,K.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=K.matrix,C.castShadow){let N=t.get(C);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=ee,y++}x++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(U).multiplyScalar(z),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let K=C.shadow,N=t.get(C);N.shadowIntensity=K.intensity,N.shadowBias=K.bias,N.shadowNormalBias=K.normalBias,N.shadowRadius=K.radius,N.shadowMapSize=K.mapSize,N.shadowCameraNear=K.camera.near,N.shadowCameraFar=K.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(z),B.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==P||L.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=P,L.numLightProbes=b,n.version=uE++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function i0(s){let e=new dE(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new i0(s),e.set(i,[a])):r>=o.length?(a=new i0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nh=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},pE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mE=`uniform sampler2D shadow_pass;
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
}`;function gE(s,e,t){let n=new sa,i=new ve,r=new ve,o=new Wt,a=new nh({depthPacking:ag}),c=new ih,l={},u=t.maxTextureSize,h={[ui]:Rn,[Rn]:ui,[un]:un},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:pE,fragmentShader:mE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L0;let p=this.type;this.render=function(w,b,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=s.getRenderTarget(),v=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Di),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=p!==Zi&&this.type===Zi,G=p===Zi&&this.type!==Zi;for(let ee=0,B=w.length;ee<B;ee++){let K=w[ee],N=K.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let W=N.getFrameExtents();if(i.multiply(W),r.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/W.x),i.x=r.x*W.x,N.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/W.y),i.y=r.y*W.y,N.mapSize.y=r.y)),N.map===null||z===!0||G===!0){let ue=this.type!==Zi?{minFilter:Hn,magFilter:Hn}:{};N.map!==null&&N.map.dispose(),N.map=new Fn(i.x,i.y,ue),N.map.texture.name=K.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let Z=N.getViewportCount();for(let ue=0;ue<Z;ue++){let Me=N.getViewport(ue);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),U.viewport(o),N.updateMatrices(K,ue),n=N.getFrustum(),y(b,L,N.camera,K,this.type)}N.isPointLightShadow!==!0&&this.type===Zi&&E(N,L),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,v,C)};function E(w,b){let L=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,L,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,L,f,x,null)}function _(w,b,L,T){let v=null,C=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)v=C;else if(v=L.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let U=v.uuid,z=b.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let ee=G[z];ee===void 0&&(ee=v.clone(),G[z]=ee,b.addEventListener("dispose",P)),v=ee}if(v.visible=b.visible,v.wireframe=b.wireframe,T===Zi?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=L}return v}function y(w,b,L,T,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Zi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let z=e.update(w),G=w.material;if(Array.isArray(G)){let ee=z.groups;for(let B=0,K=ee.length;B<K;B++){let N=ee[B],W=G[N.materialIndex];if(W&&W.visible){let Z=_(w,W,T,v);w.onBeforeShadow(s,w,b,L,z,Z,N),s.renderBufferDirect(L,null,z,Z,w,N),w.onAfterShadow(s,w,b,L,z,Z,N)}}}else if(G.visible){let ee=_(w,G,T,v);w.onBeforeShadow(s,w,b,L,z,ee,null),s.renderBufferDirect(L,null,z,ee,w,null),w.onAfterShadow(s,w,b,L,z,ee,null)}}let U=w.children;for(let z=0,G=U.length;z<G;z++)y(U[z],b,L,T,v)}function P(w){w.target.removeEventListener("dispose",P);for(let L in l){let T=l[L],v=w.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}}var xE={[uu]:hu,[du]:mu,[fu]:gu,[Zr]:pu,[hu]:uu,[mu]:du,[gu]:fu,[pu]:Zr};function yE(s,e){function t(){let V=!1,ze=new Wt,ae=null,R=new Wt(0,0,0,0);return{setMask:function(X){ae!==X&&!V&&(s.colorMask(X,X,X,X),ae=X)},setLocked:function(X){V=X},setClear:function(X,J,re,pe,Se){Se===!0&&(X*=pe,J*=pe,re*=pe),ze.set(X,J,re,pe),R.equals(ze)===!1&&(s.clearColor(X,J,re,pe),R.copy(ze))},reset:function(){V=!1,ae=null,R.set(-1,0,0,0)}}}function n(){let V=!1,ze=!1,ae=null,R=null,X=null;return{setReversed:function(J){if(ze!==J){let re=e.get("EXT_clip_control");ze?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let pe=X;X=null,this.setClear(pe)}ze=J},getReversed:function(){return ze},setTest:function(J){J?me(s.DEPTH_TEST):qe(s.DEPTH_TEST)},setMask:function(J){ae!==J&&!V&&(s.depthMask(J),ae=J)},setFunc:function(J){if(ze&&(J=xE[J]),R!==J){switch(J){case uu:s.depthFunc(s.NEVER);break;case hu:s.depthFunc(s.ALWAYS);break;case du:s.depthFunc(s.LESS);break;case Zr:s.depthFunc(s.LEQUAL);break;case fu:s.depthFunc(s.EQUAL);break;case pu:s.depthFunc(s.GEQUAL);break;case mu:s.depthFunc(s.GREATER);break;case gu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}R=J}},setLocked:function(J){V=J},setClear:function(J){X!==J&&(ze&&(J=1-J),s.clearDepth(J),X=J)},reset:function(){V=!1,ae=null,R=null,X=null,ze=!1}}}function i(){let V=!1,ze=null,ae=null,R=null,X=null,J=null,re=null,pe=null,Se=null;return{setTest:function(be){V||(be?me(s.STENCIL_TEST):qe(s.STENCIL_TEST))},setMask:function(be){ze!==be&&!V&&(s.stencilMask(be),ze=be)},setFunc:function(be,Xe,gt){(ae!==be||R!==Xe||X!==gt)&&(s.stencilFunc(be,Xe,gt),ae=be,R=Xe,X=gt)},setOp:function(be,Xe,gt){(J!==be||re!==Xe||pe!==gt)&&(s.stencilOp(be,Xe,gt),J=be,re=Xe,pe=gt)},setLocked:function(be){V=be},setClear:function(be){Se!==be&&(s.clearStencil(be),Se=be)},reset:function(){V=!1,ze=null,ae=null,R=null,X=null,J=null,re=null,pe=null,Se=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,E=null,_=null,y=null,P=null,w=null,b=new Qe(0,0,0),L=0,T=!1,v=null,C=null,U=null,z=null,G=null,ee=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=K>=1):N.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=K>=2);let W=null,Z={},ue=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),Ge=new Wt().fromArray(ue),ie=new Wt().fromArray(Me);function de(V,ze,ae,R){let X=new Uint8Array(4),J=s.createTexture();s.bindTexture(V,J),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<ae;re++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(ze,0,s.RGBA,1,1,R,0,s.RGBA,s.UNSIGNED_BYTE,X):s.texImage2D(ze+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,X);return J}let Ue={};Ue[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(s.DEPTH_TEST),o.setFunc(Zr),fe(!1),Fe(rf),me(s.CULL_FACE),D(Di);function me(V){u[V]!==!0&&(s.enable(V),u[V]=!0)}function qe(V){u[V]!==!1&&(s.disable(V),u[V]=!1)}function nt(V,ze){return h[V]!==ze?(s.bindFramebuffer(V,ze),h[V]=ze,V===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ze),V===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ze),!0):!1}function Je(V,ze){let ae=f,R=!1;if(V){ae=d.get(ze),ae===void 0&&(ae=[],d.set(ze,ae));let X=V.textures;if(ae.length!==X.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let J=0,re=X.length;J<re;J++)ae[J]=s.COLOR_ATTACHMENT0+J;ae.length=X.length,R=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,R=!0);R&&s.drawBuffers(ae)}function ft(V){return g!==V?(s.useProgram(V),g=V,!0):!1}let _e={[nr]:s.FUNC_ADD,[Om]:s.FUNC_SUBTRACT,[Fm]:s.FUNC_REVERSE_SUBTRACT};_e[zm]=s.MIN,_e[Gm]=s.MAX;let Te={[km]:s.ZERO,[Vm]:s.ONE,[Wm]:s.SRC_COLOR,[cu]:s.SRC_ALPHA,[Zm]:s.SRC_ALPHA_SATURATE,[Ym]:s.DST_COLOR,[qm]:s.DST_ALPHA,[Xm]:s.ONE_MINUS_SRC_COLOR,[lu]:s.ONE_MINUS_SRC_ALPHA,[$m]:s.ONE_MINUS_DST_COLOR,[jm]:s.ONE_MINUS_DST_ALPHA,[Km]:s.CONSTANT_COLOR,[Jm]:s.ONE_MINUS_CONSTANT_COLOR,[Qm]:s.CONSTANT_ALPHA,[eg]:s.ONE_MINUS_CONSTANT_ALPHA};function D(V,ze,ae,R,X,J,re,pe,Se,be){if(V===Di){x===!0&&(qe(s.BLEND),x=!1);return}if(x===!1&&(me(s.BLEND),x=!0),V!==Bm){if(V!==m||be!==T){if((p!==nr||y!==nr)&&(s.blendEquation(s.FUNC_ADD),p=nr,y=nr),be)switch(V){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wi:s.blendFunc(s.ONE,s.ONE);break;case of:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case af:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case of:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case af:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,_=null,P=null,w=null,b.set(0,0,0),L=0,m=V,T=be}return}X=X||ze,J=J||ae,re=re||R,(ze!==p||X!==y)&&(s.blendEquationSeparate(_e[ze],_e[X]),p=ze,y=X),(ae!==E||R!==_||J!==P||re!==w)&&(s.blendFuncSeparate(Te[ae],Te[R],Te[J],Te[re]),E=ae,_=R,P=J,w=re),(pe.equals(b)===!1||Se!==L)&&(s.blendColor(pe.r,pe.g,pe.b,Se),b.copy(pe),L=Se),m=V,T=!1}function We(V,ze){V.side===un?qe(s.CULL_FACE):me(s.CULL_FACE);let ae=V.side===Rn;ze&&(ae=!ae),fe(ae),V.blending===qr&&V.transparent===!1?D(Di):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let R=V.stencilWrite;a.setTest(R),R&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),De(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):qe(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(V){v!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),v=V)}function Fe(V){V!==Um?(me(s.CULL_FACE),V!==C&&(V===rf?s.cullFace(s.BACK):V===Nm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qe(s.CULL_FACE),C=V}function Ne(V){V!==U&&(B&&s.lineWidth(V),U=V)}function De(V,ze,ae){V?(me(s.POLYGON_OFFSET_FILL),(z!==ze||G!==ae)&&(s.polygonOffset(ze,ae),z=ze,G=ae)):qe(s.POLYGON_OFFSET_FILL)}function Re(V){V?me(s.SCISSOR_TEST):qe(s.SCISSOR_TEST)}function A(V){V===void 0&&(V=s.TEXTURE0+ee-1),W!==V&&(s.activeTexture(V),W=V)}function M(V,ze,ae){ae===void 0&&(W===null?ae=s.TEXTURE0+ee-1:ae=W);let R=Z[ae];R===void 0&&(R={type:void 0,texture:void 0},Z[ae]=R),(R.type!==V||R.texture!==ze)&&(W!==ae&&(s.activeTexture(ae),W=ae),s.bindTexture(V,ze||Ue[V]),R.type=V,R.texture=ze)}function Y(){let V=Z[W];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function se(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ke(V){Ge.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Ge.copy(V))}function Ie(V){ie.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),ie.copy(V))}function et(V,ze){let ae=l.get(ze);ae===void 0&&(ae=new WeakMap,l.set(ze,ae));let R=ae.get(V);R===void 0&&(R=s.getUniformBlockIndex(ze,V.name),ae.set(V,R))}function tt(V,ze){let R=l.get(ze).get(V);c.get(ze)!==R&&(s.uniformBlockBinding(ze,R,V.__bindingPointIndex),c.set(ze,R))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},W=null,Z={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,E=null,_=null,y=null,P=null,w=null,b=new Qe(0,0,0),L=0,T=!1,v=null,C=null,U=null,z=null,G=null,Ge.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:qe,bindFramebuffer:nt,drawBuffers:Je,useProgram:ft,setBlending:D,setMaterial:We,setFlipSided:fe,setCullFace:Fe,setLineWidth:Ne,setPolygonOffset:De,setScissorTest:Re,activeTexture:A,bindTexture:M,unbindTexture:Y,compressedTexImage2D:se,compressedTexImage3D:oe,texImage2D:he,texImage3D:Ee,updateUBOMapping:et,uniformBlockBinding:tt,texStorage2D:ge,texStorage3D:Q,texSubImage2D:le,texSubImage3D:je,compressedTexSubImage2D:Le,compressedTexSubImage3D:q,scissor:ke,viewport:Ie,reset:mt}}function s0(s,e,t,n){let i=_E(n);switch(t){case O0:return s*e;case z0:return s*e;case G0:return s*e*2;case zh:return s*e/i.components*i.byteLength;case Gh:return s*e/i.components*i.byteLength;case k0:return s*e*2/i.components*i.byteLength;case kh:return s*e*2/i.components*i.byteLength;case F0:return s*e*3/i.components*i.byteLength;case ci:return s*e*4/i.components*i.byteLength;case Vh:return s*e*4/i.components*i.byteLength;case fc:case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _u:case vu:return Math.max(s,16)*Math.max(e,8)/4;case yu:case Eu:return Math.max(s,8)*Math.max(e,8)/2;case Mu:case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Au:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xc:case Fu:case zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case V0:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ku:case Vu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _E(s){switch(s){case ts:case U0:return{byteLength:1,components:1};case ta:case N0:case Ri:return{byteLength:2,components:1};case Oh:case Fh:return{byteLength:2,components:4};case sr:case Bh:case bi:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function EE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):na("canvas")}function x(A,M,Y){let se=1,oe=Re(A);if((oe.width>Y||oe.height>Y)&&(se=Y/Math.max(oe.width,oe.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let le=Math.floor(se*oe.width),je=Math.floor(se*oe.height);h===void 0&&(h=g(le,je));let Le=M?g(le,je):h;return Le.width=le,Le.height=je,Le.getContext("2d").drawImage(A,0,0,le,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+le+"x"+je+")."),Le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(A,M,Y,se,oe=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le=M;if(M===s.RED&&(Y===s.FLOAT&&(le=s.R32F),Y===s.HALF_FLOAT&&(le=s.R16F),Y===s.UNSIGNED_BYTE&&(le=s.R8)),M===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.R8UI),Y===s.UNSIGNED_SHORT&&(le=s.R16UI),Y===s.UNSIGNED_INT&&(le=s.R32UI),Y===s.BYTE&&(le=s.R8I),Y===s.SHORT&&(le=s.R16I),Y===s.INT&&(le=s.R32I)),M===s.RG&&(Y===s.FLOAT&&(le=s.RG32F),Y===s.HALF_FLOAT&&(le=s.RG16F),Y===s.UNSIGNED_BYTE&&(le=s.RG8)),M===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.RG8UI),Y===s.UNSIGNED_SHORT&&(le=s.RG16UI),Y===s.UNSIGNED_INT&&(le=s.RG32UI),Y===s.BYTE&&(le=s.RG8I),Y===s.SHORT&&(le=s.RG16I),Y===s.INT&&(le=s.RG32I)),M===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(le=s.RGB16UI),Y===s.UNSIGNED_INT&&(le=s.RGB32UI),Y===s.BYTE&&(le=s.RGB8I),Y===s.SHORT&&(le=s.RGB16I),Y===s.INT&&(le=s.RGB32I)),M===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),Y===s.UNSIGNED_INT&&(le=s.RGBA32UI),Y===s.BYTE&&(le=s.RGBA8I),Y===s.SHORT&&(le=s.RGBA16I),Y===s.INT&&(le=s.RGBA32I)),M===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),M===s.RGBA){let je=oe?$c:Rt.getTransfer(se);Y===s.FLOAT&&(le=s.RGBA32F),Y===s.HALF_FLOAT&&(le=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(le=je===$t?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(A,M){let Y;return A?M===null||M===sr||M===Qr?Y=s.DEPTH24_STENCIL8:M===bi?Y=s.DEPTH32F_STENCIL8:M===ta&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===sr||M===Qr?Y=s.DEPTH_COMPONENT24:M===bi?Y=s.DEPTH_COMPONENT32F:M===ta&&(Y=s.DEPTH_COMPONENT16),Y}function P(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Hn&&A.minFilter!==qn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){let M=A.target;M.removeEventListener("dispose",w),L(M),M.isVideoTexture&&u.delete(M)}function b(A){let M=A.target;M.removeEventListener("dispose",b),v(M)}function L(A){let M=n.get(A);if(M.__webglInit===void 0)return;let Y=A.source,se=d.get(Y);if(se){let oe=se[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(A),Object.keys(se).length===0&&d.delete(Y)}n.remove(A)}function T(A){let M=n.get(A);s.deleteTexture(M.__webglTexture);let Y=A.source,se=d.get(Y);delete se[M.__cacheKey],o.memory.textures--}function v(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let oe=0;oe<M.__webglFramebuffer[se].length;oe++)s.deleteFramebuffer(M.__webglFramebuffer[se][oe]);else s.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)s.deleteFramebuffer(M.__webglFramebuffer[se]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=A.textures;for(let se=0,oe=Y.length;se<oe;se++){let le=n.get(Y[se]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(Y[se])}n.remove(A)}let C=0;function U(){C=0}function z(){let A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function G(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ee(A,M){let Y=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let se=A.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Y,A,M);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+M)}function B(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){ie(Y,A,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+M)}function K(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){ie(Y,A,M);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+M)}function N(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){de(Y,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+M)}let W={[dn]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},Z={[Hn]:s.NEAREST,[Nh]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[qn]:s.LINEAR,[jo]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},ue={[lg]:s.NEVER,[mg]:s.ALWAYS,[ug]:s.LESS,[q0]:s.LEQUAL,[hg]:s.EQUAL,[pg]:s.GEQUAL,[dg]:s.GREATER,[fg]:s.NOTEQUAL};function Me(A,M){if(M.type===bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===qn||M.magFilter===jo||M.magFilter===Vr||M.magFilter===Li||M.minFilter===qn||M.minFilter===jo||M.minFilter===Vr||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,W[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,W[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,W[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Z[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Z[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Hn||M.minFilter!==Vr&&M.minFilter!==Li||M.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ge(A,M){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w));let se=M.source,oe=d.get(se);oe===void 0&&(oe={},d.set(se,oe));let le=G(M);if(le!==A.__cacheKey){oe[le]===void 0&&(oe[le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),oe[le].usedTimes++;let je=oe[A.__cacheKey];je!==void 0&&(oe[A.__cacheKey].usedTimes--,je.usedTimes===0&&T(M)),A.__cacheKey=le,A.__webglTexture=oe[le].texture}return Y}function ie(A,M,Y){let se=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=s.TEXTURE_3D);let oe=Ge(A,M),le=M.source;t.bindTexture(se,A.__webglTexture,s.TEXTURE0+Y);let je=n.get(le);if(le.version!==je.__version||oe===!0){t.activeTexture(s.TEXTURE0+Y);let Le=Rt.getPrimaries(Rt.workingColorSpace),q=M.colorSpace===Ii?null:Rt.getPrimaries(M.colorSpace),ge=M.colorSpace===Ii||Le===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Q=x(M.image,!1,i.maxTextureSize);Q=De(M,Q);let he=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),ke=_(M.internalFormat,he,Ee,M.colorSpace,M.isVideoTexture);Me(se,M);let Ie,et=M.mipmaps,tt=M.isVideoTexture!==!0,mt=je.__version===void 0||oe===!0,V=le.dataReady,ze=P(M,Q);if(M.isDepthTexture)ke=y(M.format===eo,M.type),mt&&(tt?t.texStorage2D(s.TEXTURE_2D,1,ke,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,ke,Q.width,Q.height,0,he,Ee,null));else if(M.isDataTexture)if(et.length>0){tt&&mt&&t.texStorage2D(s.TEXTURE_2D,ze,ke,et[0].width,et[0].height);for(let ae=0,R=et.length;ae<R;ae++)Ie=et[ae],tt?V&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Ie.width,Ie.height,he,Ee,Ie.data):t.texImage2D(s.TEXTURE_2D,ae,ke,Ie.width,Ie.height,0,he,Ee,Ie.data);M.generateMipmaps=!1}else tt?(mt&&t.texStorage2D(s.TEXTURE_2D,ze,ke,Q.width,Q.height),V&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,he,Ee,Q.data)):t.texImage2D(s.TEXTURE_2D,0,ke,Q.width,Q.height,0,he,Ee,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){tt&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,ke,et[0].width,et[0].height,Q.depth);for(let ae=0,R=et.length;ae<R;ae++)if(Ie=et[ae],M.format!==ci)if(he!==null)if(tt){if(V)if(M.layerUpdates.size>0){let X=s0(Ie.width,Ie.height,M.format,M.type);for(let J of M.layerUpdates){let re=Ie.data.subarray(J*X/Ie.data.BYTES_PER_ELEMENT,(J+1)*X/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,J,Ie.width,Ie.height,1,he,re)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,Ie.width,Ie.height,Q.depth,he,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,ke,Ie.width,Ie.height,Q.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?V&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,Ie.width,Ie.height,Q.depth,he,Ee,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,ke,Ie.width,Ie.height,Q.depth,0,he,Ee,Ie.data)}else{tt&&mt&&t.texStorage2D(s.TEXTURE_2D,ze,ke,et[0].width,et[0].height);for(let ae=0,R=et.length;ae<R;ae++)Ie=et[ae],M.format!==ci?he!==null?tt?V&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,Ie.width,Ie.height,he,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?V&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Ie.width,Ie.height,he,Ee,Ie.data):t.texImage2D(s.TEXTURE_2D,ae,ke,Ie.width,Ie.height,0,he,Ee,Ie.data)}else if(M.isDataArrayTexture)if(tt){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,ke,Q.width,Q.height,Q.depth),V)if(M.layerUpdates.size>0){let ae=s0(Q.width,Q.height,M.format,M.type);for(let R of M.layerUpdates){let X=Q.data.subarray(R*ae/Q.data.BYTES_PER_ELEMENT,(R+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,R,Q.width,Q.height,1,he,Ee,X)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,Ee,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,Q.width,Q.height,Q.depth,0,he,Ee,Q.data);else if(M.isData3DTexture)tt?(mt&&t.texStorage3D(s.TEXTURE_3D,ze,ke,Q.width,Q.height,Q.depth),V&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,Ee,Q.data)):t.texImage3D(s.TEXTURE_3D,0,ke,Q.width,Q.height,Q.depth,0,he,Ee,Q.data);else if(M.isFramebufferTexture){if(mt)if(tt)t.texStorage2D(s.TEXTURE_2D,ze,ke,Q.width,Q.height);else{let ae=Q.width,R=Q.height;for(let X=0;X<ze;X++)t.texImage2D(s.TEXTURE_2D,X,ke,ae,R,0,he,Ee,null),ae>>=1,R>>=1}}else if(et.length>0){if(tt&&mt){let ae=Re(et[0]);t.texStorage2D(s.TEXTURE_2D,ze,ke,ae.width,ae.height)}for(let ae=0,R=et.length;ae<R;ae++)Ie=et[ae],tt?V&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,he,Ee,Ie):t.texImage2D(s.TEXTURE_2D,ae,ke,he,Ee,Ie);M.generateMipmaps=!1}else if(tt){if(mt){let ae=Re(Q);t.texStorage2D(s.TEXTURE_2D,ze,ke,ae.width,ae.height)}V&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,Ee,Q)}else t.texImage2D(s.TEXTURE_2D,0,ke,he,Ee,Q);m(M)&&p(se),je.__version=le.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function de(A,M,Y){if(M.image.length!==6)return;let se=Ge(A,M),oe=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+Y);let le=n.get(oe);if(oe.version!==le.__version||se===!0){t.activeTexture(s.TEXTURE0+Y);let je=Rt.getPrimaries(Rt.workingColorSpace),Le=M.colorSpace===Ii?null:Rt.getPrimaries(M.colorSpace),q=M.colorSpace===Ii||je===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,Q=M.image[0]&&M.image[0].isDataTexture,he=[];for(let R=0;R<6;R++)!ge&&!Q?he[R]=x(M.image[R],!0,i.maxCubemapSize):he[R]=Q?M.image[R].image:M.image[R],he[R]=De(M,he[R]);let Ee=he[0],ke=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),et=_(M.internalFormat,ke,Ie,M.colorSpace),tt=M.isVideoTexture!==!0,mt=le.__version===void 0||se===!0,V=oe.dataReady,ze=P(M,Ee);Me(s.TEXTURE_CUBE_MAP,M);let ae;if(ge){tt&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,et,Ee.width,Ee.height);for(let R=0;R<6;R++){ae=he[R].mipmaps;for(let X=0;X<ae.length;X++){let J=ae[X];M.format!==ci?ke!==null?tt?V&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X,0,0,J.width,J.height,ke,J.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X,et,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X,0,0,J.width,J.height,ke,Ie,J.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X,et,J.width,J.height,0,ke,Ie,J.data)}}}else{if(ae=M.mipmaps,tt&&mt){ae.length>0&&ze++;let R=Re(he[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,et,R.width,R.height)}for(let R=0;R<6;R++)if(Q){tt?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,he[R].width,he[R].height,ke,Ie,he[R].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,et,he[R].width,he[R].height,0,ke,Ie,he[R].data);for(let X=0;X<ae.length;X++){let re=ae[X].image[R].image;tt?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X+1,0,0,re.width,re.height,ke,Ie,re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X+1,et,re.width,re.height,0,ke,Ie,re.data)}}else{tt?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,ke,Ie,he[R]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,et,ke,Ie,he[R]);for(let X=0;X<ae.length;X++){let J=ae[X];tt?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X+1,0,0,ke,Ie,J.image[R]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+R,X+1,et,ke,Ie,J.image[R])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),le.__version=oe.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ue(A,M,Y,se,oe,le){let je=r.convert(Y.format,Y.colorSpace),Le=r.convert(Y.type),q=_(Y.internalFormat,je,Le,Y.colorSpace),ge=n.get(M),Q=n.get(Y);if(Q.__renderTarget=M,!ge.__hasExternalTextures){let he=Math.max(1,M.width>>le),Ee=Math.max(1,M.height>>le);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,le,q,he,Ee,M.depth,0,je,Le,null):t.texImage2D(oe,le,q,he,Ee,0,je,Le,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Fe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,oe,Q.__webglTexture,0,fe(M)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,oe,Q.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(A,M,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let se=M.depthTexture,oe=se&&se.isDepthTexture?se.type:null,le=y(M.stencilBuffer,oe),je=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=fe(M);Fe(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,le,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,le,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,le,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,je,s.RENDERBUFFER,A)}else{let se=M.textures;for(let oe=0;oe<se.length;oe++){let le=se[oe],je=r.convert(le.format,le.colorSpace),Le=r.convert(le.type),q=_(le.internalFormat,je,Le,le.colorSpace),ge=fe(M);Y&&Fe(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,q,M.width,M.height):Fe(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qe(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(M.depthTexture);se.__renderTarget=M,(!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ee(M.depthTexture,0);let oe=se.__webglTexture,le=fe(M);if(M.depthTexture.format===jr)Fe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(M.depthTexture.format===eo)Fe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function nt(A){let M=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",oe)};se.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=se}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");qe(M.__webglFramebuffer,A)}else if(Y){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=s.createRenderbuffer(),me(M.__webglDepthbuffer[se],A,!1);else{let oe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,le)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),me(M.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(A,M,Y){let se=n.get(A);M!==void 0&&Ue(se.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&nt(A)}function ft(A){let M=A.texture,Y=n.get(A),se=n.get(M);A.addEventListener("dispose",b);let oe=A.textures,le=A.isWebGLCubeRenderTarget===!0,je=oe.length>1;if(je||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=M.version,o.memory.textures++),le){Y.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[Le]=[];for(let q=0;q<M.mipmaps.length;q++)Y.__webglFramebuffer[Le][q]=s.createFramebuffer()}else Y.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Le=0;Le<M.mipmaps.length;Le++)Y.__webglFramebuffer[Le]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(je)for(let Le=0,q=oe.length;Le<q;Le++){let ge=n.get(oe[Le]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Fe(A)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Le=0;Le<oe.length;Le++){let q=oe[Le];Y.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Le]);let ge=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),he=_(q.internalFormat,ge,Q,q.colorSpace,A.isXRRenderTarget===!0),Ee=fe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,he,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),me(Y.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),Me(s.TEXTURE_CUBE_MAP,M);for(let Le=0;Le<6;Le++)if(M.mipmaps&&M.mipmaps.length>0)for(let q=0;q<M.mipmaps.length;q++)Ue(Y.__webglFramebuffer[Le][q],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,q);else Ue(Y.__webglFramebuffer[Le],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Le=0,q=oe.length;Le<q;Le++){let ge=oe[Le],Q=n.get(ge);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Me(s.TEXTURE_2D,ge),Ue(Y.__webglFramebuffer,A,ge,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),m(ge)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let Le=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Le=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Le,se.__webglTexture),Me(Le,M),M.mipmaps&&M.mipmaps.length>0)for(let q=0;q<M.mipmaps.length;q++)Ue(Y.__webglFramebuffer[q],A,M,s.COLOR_ATTACHMENT0,Le,q);else Ue(Y.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Le,0);m(M)&&p(Le),t.unbindTexture()}A.depthBuffer&&nt(A)}function _e(A){let M=A.textures;for(let Y=0,se=M.length;Y<se;Y++){let oe=M[Y];if(m(oe)){let le=E(A),je=n.get(oe).__webglTexture;t.bindTexture(le,je),p(le),t.unbindTexture()}}}let Te=[],D=[];function We(A){if(A.samples>0){if(Fe(A)===!1){let M=A.textures,Y=A.width,se=A.height,oe=s.COLOR_BUFFER_BIT,le=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,je=n.get(A),Le=M.length>1;if(Le)for(let q=0;q<M.length;q++)t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let q=0;q<M.length;q++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,je.__webglColorRenderbuffer[q]);let ge=n.get(M[q]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ge,0)}s.blitFramebuffer(0,0,Y,se,0,0,Y,se,oe,s.NEAREST),c===!0&&(Te.length=0,D.length=0,Te.push(s.COLOR_ATTACHMENT0+q),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Te.push(le),D.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let q=0;q<M.length;q++){t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,je.__webglColorRenderbuffer[q]);let ge=n.get(M[q]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.TEXTURE_2D,ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function fe(A){return Math.min(i.maxSamples,A.samples)}function Fe(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function De(A,M){let Y=A.colorSpace,se=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Un&&Y!==Ii&&(Rt.getTransfer(Y)===$t?(se!==ci||oe!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=ee,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=N,this.rebindTextures=Je,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Fe}function vE(s,e){function t(n,i=Ii){let r,o=Rt.getTransfer(i);if(n===ts)return s.UNSIGNED_BYTE;if(n===Oh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===B0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===U0)return s.BYTE;if(n===N0)return s.SHORT;if(n===ta)return s.UNSIGNED_SHORT;if(n===Bh)return s.INT;if(n===sr)return s.UNSIGNED_INT;if(n===bi)return s.FLOAT;if(n===Ri)return s.HALF_FLOAT;if(n===O0)return s.ALPHA;if(n===F0)return s.RGB;if(n===ci)return s.RGBA;if(n===z0)return s.LUMINANCE;if(n===G0)return s.LUMINANCE_ALPHA;if(n===jr)return s.DEPTH_COMPONENT;if(n===eo)return s.DEPTH_STENCIL;if(n===zh)return s.RED;if(n===Gh)return s.RED_INTEGER;if(n===k0)return s.RG;if(n===kh)return s.RG_INTEGER;if(n===Vh)return s.RGBA_INTEGER;if(n===fc||n===pc||n===mc||n===gc)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===_u||n===Eu||n===vu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mu||n===Tu||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mu||n===Tu)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Su)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bu||n===wu||n===Ru||n===Au||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Hu||n===Uu||n===Nu||n===Bu||n===Ou)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ru)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Au)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ou)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===Fu||n===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===V0||n===Gu||n===ku||n===Vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var sh=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Be=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ME={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ME)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},TE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SE=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new An,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:TE,fragmentShader:SE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new it(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends bs{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=new rh,m=t.getContextAttributes(),p=null,E=null,_=[],y=[],P=new ve,w=null,b=new En;b.viewport=new Wt;let L=new En;L.viewport=new Wt;let T=[b,L],v=new sh,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let de=_[ie];return de===void 0&&(de=new Zo,_[ie]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ie){let de=_[ie];return de===void 0&&(de=new Zo,_[ie]=de),de.getGripSpace()},this.getHand=function(ie){let de=_[ie];return de===void 0&&(de=new Zo,_[ie]=de),de.getHandSpace()};function z(ie){let de=y.indexOf(ie.inputSource);if(de===-1)return;let Ue=_[de];Ue!==void 0&&(Ue.update(ie.inputSource,ie.frame,l||o),Ue.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ee);for(let ie=0;ie<_.length;ie++){let de=y[ie];de!==null&&(y[ie]=null,_[ie].disconnect(de))}C=null,U=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,E=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Fn(f.framebufferWidth,f.framebufferHeight,{format:ci,type:ts,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Ue=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?eo:jr,Ue=m.stencil?Qr:sr);let qe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Fn(d.textureWidth,d.textureHeight,{format:ci,type:ts,depthTexture:new bc(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(ie){for(let de=0;de<ie.removed.length;de++){let Ue=ie.removed[de],me=y.indexOf(Ue);me>=0&&(y[me]=null,_[me].disconnect(Ue))}for(let de=0;de<ie.added.length;de++){let Ue=ie.added[de],me=y.indexOf(Ue);if(me===-1){for(let nt=0;nt<_.length;nt++)if(nt>=y.length){y.push(Ue),me=nt;break}else if(y[nt]===null){y[nt]=Ue,me=nt;break}if(me===-1)break}let qe=_[me];qe&&qe.connect(Ue)}}let B=new H,K=new H;function N(ie,de,Ue){B.setFromMatrixPosition(de.matrixWorld),K.setFromMatrixPosition(Ue.matrixWorld);let me=B.distanceTo(K),qe=de.projectionMatrix.elements,nt=Ue.projectionMatrix.elements,Je=qe[14]/(qe[10]-1),ft=qe[14]/(qe[10]+1),_e=(qe[9]+1)/qe[5],Te=(qe[9]-1)/qe[5],D=(qe[8]-1)/qe[0],We=(nt[8]+1)/nt[0],fe=Je*D,Fe=Je*We,Ne=me/(-D+We),De=Ne*-D;if(de.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(De),ie.translateZ(Ne),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),qe[10]===-1)ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Re=Je+Ne,A=ft+Ne,M=fe-De,Y=Fe+(me-De),se=_e*ft/A*Re,oe=Te*ft/A*Re;ie.projectionMatrix.makePerspective(M,Y,se,oe,Re,A),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function W(ie,de){de===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(de.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let de=ie.near,Ue=ie.far;x.texture!==null&&(x.depthNear>0&&(de=x.depthNear),x.depthFar>0&&(Ue=x.depthFar)),v.near=L.near=b.near=de,v.far=L.far=b.far=Ue,(C!==v.near||U!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,U=v.far),b.layers.mask=ie.layers.mask|2,L.layers.mask=ie.layers.mask|4,v.layers.mask=b.layers.mask|L.layers.mask;let me=ie.parent,qe=v.cameras;W(v,me);for(let nt=0;nt<qe.length;nt++)W(qe[nt],me);qe.length===2?N(v,b,L):v.projectionMatrix.copy(b.projectionMatrix),Z(ie,v,me)};function Z(ie,de,Ue){Ue===null?ie.matrix.copy(de.matrixWorld):(ie.matrix.copy(Ue.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(de.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(de.projectionMatrix),ie.projectionMatrixInverse.copy(de.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=io*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ie){c=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ue=null;function Me(ie,de){if(u=de.getViewerPose(l||o),g=de,u!==null){let Ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let me=!1;Ue.length!==v.cameras.length&&(v.cameras.length=0,me=!0);for(let nt=0;nt<Ue.length;nt++){let Je=Ue[nt],ft=null;if(f!==null)ft=f.getViewport(Je);else{let Te=h.getViewSubImage(d,Je);ft=Te.viewport,nt===0&&(e.setRenderTargetTextures(E,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(E))}let _e=T[nt];_e===void 0&&(_e=new En,_e.layers.enable(nt),_e.viewport=new Wt,T[nt]=_e),_e.matrix.fromArray(Je.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Je.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ft.x,ft.y,ft.width,ft.height),nt===0&&(v.matrix.copy(_e.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),me===!0&&v.cameras.push(_e)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")){let nt=h.getDepthInformation(Ue[0]);nt&&nt.isValid&&nt.texture&&x.init(e,nt,i.renderState)}}for(let Ue=0;Ue<_.length;Ue++){let me=y[Ue],qe=_[Ue];me!==null&&qe!==void 0&&qe.update(me,de,l||o)}ue&&ue(ie,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Ge=new K0;Ge.setAnimationLoop(Me),this.setAnimationLoop=function(ie){ue=ie},this.dispose=function(){}}},er=new hi,bE=new lt;function wE(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Z0(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),_=E.envMap,y=E.envMapRotation;_&&(m.envMap.value=_,er.copy(y),er.x*=-1,er.y*=-1,er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(bE.makeRotationFromEuler(er)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function RE(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let y=_.program;n.uniformBlockBinding(E,y)}function l(E,_){let y=i[E.id];y===void 0&&(g(E),y=u(E),i[E.id]=y,E.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(E,P);let w=e.render.frame;r[E.id]!==w&&(d(E),r[E.id]=w)}function u(E){let _=h();E.__bindingPointIndex=_;let y=s.createBuffer(),P=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=i[E.id],y=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,b=y.length;w<b;w++){let L=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,v=L.length;T<v;T++){let C=L[T];if(f(C,w,T,P)===!0){let U=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],G=0;for(let ee=0;ee<z.length;ee++){let B=z[ee],K=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+G,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,_,y,P){let w=E.value,b=_+"_"+y;if(P[b]===void 0)return typeof w=="number"||typeof w=="boolean"?P[b]=w:P[b]=w.clone(),!0;{let L=P[b];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[b]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(E){let _=E.uniforms,y=0,P=16;for(let b=0,L=_.length;b<L;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let v=0,C=T.length;v<C;v++){let U=T[v],z=Array.isArray(U.value)?U.value:[U.value];for(let G=0,ee=z.length;G<ee;G++){let B=z[G],K=x(B),N=y%P,W=N%K.boundary,Z=N+W;y+=W,Z!==0&&P-Z<K.storage&&(y+=P-Z),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=K.storage}}}let w=y%P;return w>0&&(y+=P-w),E.__size=y,E.__cache={},this}function x(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var wc=class{constructor(e={}){let{canvas:t=Lg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=Ts,this.toneMappingExposure=1;let y=this,P=!1,w=0,b=0,L=null,T=-1,v=null,C=new Wt,U=new Wt,z=null,G=new Qe(0),ee=0,B=t.width,K=t.height,N=1,W=null,Z=null,ue=new Wt(0,0,B,K),Me=new Wt(0,0,B,K),Ge=!1,ie=new sa,de=!1,Ue=!1,me=new lt,qe=new lt,nt=new H,Je=new Wt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Te(){return L===null?N:1}let D=n;function We(S,F){return t.getContext(S,F)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ch}`),t.addEventListener("webglcontextlost",R,!1),t.addEventListener("webglcontextrestored",X,!1),t.addEventListener("webglcontextcreationerror",J,!1),D===null){let F="webgl2";if(D=We(F,S),D===null)throw We(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let fe,Fe,Ne,De,Re,A,M,Y,se,oe,le,je,Le,q,ge,Q,he,Ee,ke,Ie,et,tt,mt,V;function ze(){fe=new V1(D),fe.init(),tt=new vE(D,fe),Fe=new B1(D,fe,e,tt),Ne=new yE(D,fe),Fe.reverseDepthBuffer&&d&&Ne.buffers.depth.setReversed(!0),De=new q1(D),Re=new rE,A=new EE(D,fe,Ne,Re,Fe,tt,De),M=new F1(y),Y=new k1(y),se=new Qg(D),mt=new U1(D,se),oe=new W1(D,se,De,mt),le=new Y1(D,oe,se,De),ke=new j1(D,Fe,A),Q=new O1(Re),je=new sE(y,M,Y,fe,Fe,mt,Q),Le=new wE(y,Re),q=new aE,ge=new fE(fe),Ee=new H1(y,M,Y,Ne,le,f,c),he=new gE(y,le,Fe),V=new RE(D,De,Fe,Ne),Ie=new N1(D,fe,De),et=new X1(D,fe,De),De.programs=je.programs,y.capabilities=Fe,y.extensions=fe,y.properties=Re,y.renderLists=q,y.shadowMap=he,y.state=Ne,y.info=De}ze();let ae=new oh(y,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(S){S!==void 0&&(N=S,this.setSize(B,K,!1))},this.getSize=function(S){return S.set(B,K)},this.setSize=function(S,F,te=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,K=F,t.width=Math.floor(S*N),t.height=Math.floor(F*N),te===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(B*N,K*N).floor()},this.setDrawingBufferSize=function(S,F,te){B=S,K=F,N=te,t.width=Math.floor(S*te),t.height=Math.floor(F*te),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(ue)},this.setViewport=function(S,F,te,ce){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,F,te,ce),Ne.viewport(C.copy(ue).multiplyScalar(N).round())},this.getScissor=function(S){return S.copy(Me)},this.setScissor=function(S,F,te,ce){S.isVector4?Me.set(S.x,S.y,S.z,S.w):Me.set(S,F,te,ce),Ne.scissor(U.copy(Me).multiplyScalar(N).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(S){Ne.setScissorTest(Ge=S)},this.setOpaqueSort=function(S){W=S},this.setTransparentSort=function(S){Z=S},this.getClearColor=function(S){return S.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(S=!0,F=!0,te=!0){let ce=0;if(S){let $=!1;if(L!==null){let Ve=L.texture.format;$=Ve===Vh||Ve===kh||Ve===Gh}if($){let Ve=L.texture.type,$e=Ve===ts||Ve===sr||Ve===ta||Ve===Qr||Ve===Oh||Ve===Fh,rt=Ee.getClearColor(),ot=Ee.getClearAlpha(),_t=rt.r,Et=rt.g,at=rt.b;$e?(g[0]=_t,g[1]=Et,g[2]=at,g[3]=ot,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=_t,x[1]=Et,x[2]=at,x[3]=ot,D.clearBufferiv(D.COLOR,0,x))}else ce|=D.COLOR_BUFFER_BIT}F&&(ce|=D.DEPTH_BUFFER_BIT),te&&(ce|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",R,!1),t.removeEventListener("webglcontextrestored",X,!1),t.removeEventListener("webglcontextcreationerror",J,!1),q.dispose(),ge.dispose(),Re.dispose(),M.dispose(),Y.dispose(),le.dispose(),mt.dispose(),V.dispose(),je.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Zt),ae.removeEventListener("sessionend",tn),k.stop()};function R(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=De.autoReset,F=he.enabled,te=he.autoUpdate,ce=he.needsUpdate,$=he.type;ze(),De.autoReset=S,he.enabled=F,he.autoUpdate=te,he.needsUpdate=ce,he.type=$}function J(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function re(S){let F=S.target;F.removeEventListener("dispose",re),pe(F)}function pe(S){Se(S),Re.remove(S)}function Se(S){let F=Re.get(S).programs;F!==void 0&&(F.forEach(function(te){je.releaseProgram(te)}),S.isShaderMaterial&&je.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,te,ce,$,Ve){F===null&&(F=ft);let $e=$.isMesh&&$.matrixWorld.determinant()<0,rt=pt(S,F,te,ce,$);Ne.setMaterial(ce,$e);let ot=te.index,_t=1;if(ce.wireframe===!0){if(ot=oe.getWireframeAttribute(te),ot===void 0)return;_t=2}let Et=te.drawRange,at=te.attributes.position,zt=Et.start*_t,nn=(Et.start+Et.count)*_t;Ve!==null&&(zt=Math.max(zt,Ve.start*_t),nn=Math.min(nn,(Ve.start+Ve.count)*_t)),ot!==null?(zt=Math.max(zt,0),nn=Math.min(nn,ot.count)):at!=null&&(zt=Math.max(zt,0),nn=Math.min(nn,at.count));let rn=nn-zt;if(rn<0||rn===1/0)return;mt.setup($,ce,rt,te,ot);let Xn,jt=Ie;if(ot!==null&&(Xn=se.get(ot),jt=et,jt.setIndex(Xn)),$.isMesh)ce.wireframe===!0?(Ne.setLineWidth(ce.wireframeLinewidth*Te()),jt.setMode(D.LINES)):jt.setMode(D.TRIANGLES);else if($.isLine){let ut=ce.linewidth;ut===void 0&&(ut=1),Ne.setLineWidth(ut*Te()),$.isLineSegments?jt.setMode(D.LINES):$.isLineLoop?jt.setMode(D.LINE_LOOP):jt.setMode(D.LINE_STRIP)}else $.isPoints?jt.setMode(D.POINTS):$.isSprite&&jt.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)jt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))jt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ut=$._multiDrawStarts,Vi=$._multiDrawCounts,Yt=$._multiDrawCount,Ei=ot?se.get(ot).bytesPerElement:1,Mr=Re.get(ce).currentProgram.getUniforms();for(let Kn=0;Kn<Yt;Kn++)Mr.setValue(D,"_gl_DrawID",Kn),jt.render(ut[Kn]/Ei,Vi[Kn])}else if($.isInstancedMesh)jt.renderInstances(zt,rn,$.count);else if(te.isInstancedBufferGeometry){let ut=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Vi=Math.min(te.instanceCount,ut);jt.renderInstances(zt,rn,Vi)}else jt.render(zt,rn)};function be(S,F,te){S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,ye(S,F,te),S.side=ui,S.needsUpdate=!0,ye(S,F,te),S.side=un):ye(S,F,te)}this.compile=function(S,F,te=null){te===null&&(te=S),p=ge.get(te),p.init(F),_.push(p),te.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),S!==te&&S.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ce=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ve=$.material;if(Ve)if(Array.isArray(Ve))for(let $e=0;$e<Ve.length;$e++){let rt=Ve[$e];be(rt,te,$),ce.add(rt)}else be(Ve,te,$),ce.add(Ve)}),_.pop(),p=null,ce},this.compileAsync=function(S,F,te=null){let ce=this.compile(S,F,te);return new Promise($=>{function Ve(){if(ce.forEach(function($e){Re.get($e).currentProgram.isReady()&&ce.delete($e)}),ce.size===0){$(S);return}setTimeout(Ve,10)}fe.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Xe=null;function gt(S){Xe&&Xe(S)}function Zt(){k.stop()}function tn(){k.start()}let k=new K0;k.setAnimationLoop(gt),typeof self<"u"&&k.setContext(self),this.setAnimationLoop=function(S){Xe=S,ae.setAnimationLoop(S),S===null?k.stop():k.start()},ae.addEventListener("sessionstart",Zt),ae.addEventListener("sessionend",tn),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,L),p=ge.get(S,_.length),p.init(F),_.push(p),qe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ie.setFromProjectionMatrix(qe),Ue=this.localClippingEnabled,de=Q.init(this.clippingPlanes,Ue),m=q.get(S,E.length),m.init(),E.push(m),ae.enabled===!0&&ae.isPresenting===!0){let Ve=y.xr.getDepthSensingMesh();Ve!==null&&xe(Ve,F,-1/0,y.sortObjects)}xe(S,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,Z),_e=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,_e&&Ee.addToRenderList(m,S),this.info.render.frame++,de===!0&&Q.beginShadows();let te=p.state.shadowsArray;he.render(te,S,F),de===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,$=m.transmissive;if(p.setupLights(),F.isArrayCamera){let Ve=F.cameras;if($.length>0)for(let $e=0,rt=Ve.length;$e<rt;$e++){let ot=Ve[$e];I(ce,$,S,ot)}_e&&Ee.render(S);for(let $e=0,rt=Ve.length;$e<rt;$e++){let ot=Ve[$e];we(m,S,ot,ot.viewport)}}else $.length>0&&I(ce,$,S,F),_e&&Ee.render(S),we(m,S,F);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(y,S,F),mt.resetDefaultState(),T=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],de===!0&&Q.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function xe(S,F,te,ce){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)te=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ie.intersectsSprite(S)){ce&&Je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(qe);let $e=le.update(S),rt=S.material;rt.visible&&m.push(S,$e,rt,te,Je.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ie.intersectsObject(S))){let $e=le.update(S),rt=S.material;if(ce&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Je.copy(S.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Je.copy($e.boundingSphere.center)),Je.applyMatrix4(S.matrixWorld).applyMatrix4(qe)),Array.isArray(rt)){let ot=$e.groups;for(let _t=0,Et=ot.length;_t<Et;_t++){let at=ot[_t],zt=rt[at.materialIndex];zt&&zt.visible&&m.push(S,$e,zt,te,Je.z,at)}}else rt.visible&&m.push(S,$e,rt,te,Je.z,null)}}let Ve=S.children;for(let $e=0,rt=Ve.length;$e<rt;$e++)xe(Ve[$e],F,te,ce)}function we(S,F,te,ce){let $=S.opaque,Ve=S.transmissive,$e=S.transparent;p.setupLightsView(te),de===!0&&Q.setGlobalState(y.clippingPlanes,te),ce&&Ne.viewport(C.copy(ce)),$.length>0&&j($,F,te),Ve.length>0&&j(Ve,F,te),$e.length>0&&j($e,F,te),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function I(S,F,te,ce){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new Fn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Ri:ts,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let Ve=p.state.transmissionRenderTarget[ce.id],$e=ce.viewport||C;Ve.setSize($e.z,$e.w);let rt=y.getRenderTarget();y.setRenderTarget(Ve),y.getClearColor(G),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),_e&&Ee.render(te);let ot=y.toneMapping;y.toneMapping=Ts;let _t=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),de===!0&&Q.setGlobalState(y.clippingPlanes,ce),j(S,te,ce),A.updateMultisampleRenderTarget(Ve),A.updateRenderTargetMipmap(Ve),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let at=0,zt=F.length;at<zt;at++){let nn=F[at],rn=nn.object,Xn=nn.geometry,jt=nn.material,ut=nn.group;if(jt.side===un&&rn.layers.test(ce.layers)){let Vi=jt.side;jt.side=Rn,jt.needsUpdate=!0,ne(rn,te,ce,Xn,jt,ut),jt.side=Vi,jt.needsUpdate=!0,Et=!0}}Et===!0&&(A.updateMultisampleRenderTarget(Ve),A.updateRenderTargetMipmap(Ve))}y.setRenderTarget(rt),y.setClearColor(G,ee),_t!==void 0&&(ce.viewport=_t),y.toneMapping=ot}function j(S,F,te){let ce=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Ve=S.length;$<Ve;$++){let $e=S[$],rt=$e.object,ot=$e.geometry,_t=ce===null?$e.material:ce,Et=$e.group;rt.layers.test(te.layers)&&ne(rt,F,te,ot,_t,Et)}}function ne(S,F,te,ce,$,Ve){S.onBeforeRender(y,F,te,ce,$,Ve),S.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(y,F,te,ce,S,Ve),$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=Rn,$.needsUpdate=!0,y.renderBufferDirect(te,F,ce,$,S,Ve),$.side=ui,$.needsUpdate=!0,y.renderBufferDirect(te,F,ce,$,S,Ve),$.side=un):y.renderBufferDirect(te,F,ce,$,S,Ve),S.onAfterRender(y,F,te,ce,$,Ve)}function ye(S,F,te){F.isScene!==!0&&(F=ft);let ce=Re.get(S),$=p.state.lights,Ve=p.state.shadowsArray,$e=$.state.version,rt=je.getParameters(S,$.state,Ve,F,te),ot=je.getProgramCacheKey(rt),_t=ce.programs;ce.environment=S.isMeshStandardMaterial?F.environment:null,ce.fog=F.fog,ce.envMap=(S.isMeshStandardMaterial?Y:M).get(S.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,_t===void 0&&(S.addEventListener("dispose",re),_t=new Map,ce.programs=_t);let Et=_t.get(ot);if(Et!==void 0){if(ce.currentProgram===Et&&ce.lightsStateVersion===$e)return Ke(S,rt),Et}else rt.uniforms=je.getUniforms(S),S.onBeforeCompile(rt,y),Et=je.acquireProgram(rt,ot),_t.set(ot,Et),ce.uniforms=rt.uniforms;let at=ce.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(at.clippingPlanes=Q.uniform),Ke(S,rt),ce.needsLights=Ot(S),ce.lightsStateVersion=$e,ce.needsLights&&(at.ambientLightColor.value=$.state.ambient,at.lightProbe.value=$.state.probe,at.directionalLights.value=$.state.directional,at.directionalLightShadows.value=$.state.directionalShadow,at.spotLights.value=$.state.spot,at.spotLightShadows.value=$.state.spotShadow,at.rectAreaLights.value=$.state.rectArea,at.ltc_1.value=$.state.rectAreaLTC1,at.ltc_2.value=$.state.rectAreaLTC2,at.pointLights.value=$.state.point,at.pointLightShadows.value=$.state.pointShadow,at.hemisphereLights.value=$.state.hemi,at.directionalShadowMap.value=$.state.directionalShadowMap,at.directionalShadowMatrix.value=$.state.directionalShadowMatrix,at.spotShadowMap.value=$.state.spotShadowMap,at.spotLightMatrix.value=$.state.spotLightMatrix,at.spotLightMap.value=$.state.spotLightMap,at.pointShadowMap.value=$.state.pointShadowMap,at.pointShadowMatrix.value=$.state.pointShadowMatrix),ce.currentProgram=Et,ce.uniformsList=null,Et}function He(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=$r.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Ke(S,F){let te=Re.get(S);te.outputColorSpace=F.outputColorSpace,te.batching=F.batching,te.batchingColor=F.batchingColor,te.instancing=F.instancing,te.instancingColor=F.instancingColor,te.instancingMorph=F.instancingMorph,te.skinning=F.skinning,te.morphTargets=F.morphTargets,te.morphNormals=F.morphNormals,te.morphColors=F.morphColors,te.morphTargetsCount=F.morphTargetsCount,te.numClippingPlanes=F.numClippingPlanes,te.numIntersection=F.numClipIntersection,te.vertexAlphas=F.vertexAlphas,te.vertexTangents=F.vertexTangents,te.toneMapping=F.toneMapping}function pt(S,F,te,ce,$){F.isScene!==!0&&(F=ft),A.resetTextureUnits();let Ve=F.fog,$e=ce.isMeshStandardMaterial?F.environment:null,rt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Un,ot=(ce.isMeshStandardMaterial?Y:M).get(ce.envMap||$e),_t=ce.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Et=!!te.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),at=!!te.morphAttributes.position,zt=!!te.morphAttributes.normal,nn=!!te.morphAttributes.color,rn=Ts;ce.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(rn=y.toneMapping);let Xn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,jt=Xn!==void 0?Xn.length:0,ut=Re.get(ce),Vi=p.state.lights;if(de===!0&&(Ue===!0||S!==v)){let oi=S===v&&ce.id===T;Q.setState(ce,S,oi)}let Yt=!1;ce.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Vi.state.version||ut.outputColorSpace!==rt||$.isBatchedMesh&&ut.batching===!1||!$.isBatchedMesh&&ut.batching===!0||$.isBatchedMesh&&ut.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ut.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ut.instancing===!1||!$.isInstancedMesh&&ut.instancing===!0||$.isSkinnedMesh&&ut.skinning===!1||!$.isSkinnedMesh&&ut.skinning===!0||$.isInstancedMesh&&ut.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ut.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ut.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ut.instancingMorph===!1&&$.morphTexture!==null||ut.envMap!==ot||ce.fog===!0&&ut.fog!==Ve||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==Q.numPlanes||ut.numIntersection!==Q.numIntersection)||ut.vertexAlphas!==_t||ut.vertexTangents!==Et||ut.morphTargets!==at||ut.morphNormals!==zt||ut.morphColors!==nn||ut.toneMapping!==rn||ut.morphTargetsCount!==jt)&&(Yt=!0):(Yt=!0,ut.__version=ce.version);let Ei=ut.currentProgram;Yt===!0&&(Ei=ye(ce,F,$));let Mr=!1,Kn=!1,Lo=!1,on=Ei.getUniforms(),Ci=ut.uniforms;if(Ne.useProgram(Ei.program)&&(Mr=!0,Kn=!0,Lo=!0),ce.id!==T&&(T=ce.id,Kn=!0),Mr||v!==S){Ne.buffers.depth.getReversed()?(me.copy(S.projectionMatrix),Hg(me),Ug(me),on.setValue(D,"projectionMatrix",me)):on.setValue(D,"projectionMatrix",S.projectionMatrix),on.setValue(D,"viewMatrix",S.matrixWorldInverse);let fs=on.map.cameraPosition;fs!==void 0&&fs.setValue(D,nt.setFromMatrixPosition(S.matrixWorld)),Fe.logarithmicDepthBuffer&&on.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&on.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Kn=!0,Lo=!0)}if($.isSkinnedMesh){on.setOptional(D,$,"bindMatrix"),on.setOptional(D,$,"bindMatrixInverse");let oi=$.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),on.setValue(D,"boneTexture",oi.boneTexture,A))}$.isBatchedMesh&&(on.setOptional(D,$,"batchingTexture"),on.setValue(D,"batchingTexture",$._matricesTexture,A),on.setOptional(D,$,"batchingIdTexture"),on.setValue(D,"batchingIdTexture",$._indirectTexture,A),on.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&on.setValue(D,"batchingColorTexture",$._colorsTexture,A));let Do=te.morphAttributes;if((Do.position!==void 0||Do.normal!==void 0||Do.color!==void 0)&&ke.update($,te,Ei),(Kn||ut.receiveShadow!==$.receiveShadow)&&(ut.receiveShadow=$.receiveShadow,on.setValue(D,"receiveShadow",$.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Ci.envMap.value=ot,Ci.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&F.environment!==null&&(Ci.envMapIntensity.value=F.environmentIntensity),Kn&&(on.setValue(D,"toneMappingExposure",y.toneMappingExposure),ut.needsLights&&Mt(Ci,Lo),Ve&&ce.fog===!0&&Le.refreshFogUniforms(Ci,Ve),Le.refreshMaterialUniforms(Ci,ce,N,K,p.state.transmissionRenderTarget[S.id]),$r.upload(D,He(ut),Ci,A)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&($r.upload(D,He(ut),Ci,A),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&on.setValue(D,"center",$.center),on.setValue(D,"modelViewMatrix",$.modelViewMatrix),on.setValue(D,"normalMatrix",$.normalMatrix),on.setValue(D,"modelMatrix",$.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let oi=ce.uniformsGroups;for(let fs=0,ps=oi.length;fs<ps;fs++){let nf=oi[fs];V.update(nf,Ei),V.bind(nf,Ei)}}return Ei}function Mt(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Ot(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,F,te){Re.get(S.texture).__webglTexture=F,Re.get(S.depthTexture).__webglTexture=te;let ce=Re.get(S);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=te===void 0,ce.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let te=Re.get(S);te.__webglFramebuffer=F,te.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,te=0){L=S,w=F,b=te;let ce=!0,$=null,Ve=!1,$e=!1;if(S){let ot=Re.get(S);if(ot.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(D.FRAMEBUFFER,null),ce=!1;else if(ot.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(ot.__hasExternalTextures)A.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let at=S.depthTexture;if(ot.__boundDepthTexture!==at){if(at!==null&&Re.has(at)&&(S.width!==at.image.width||S.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&($e=!0);let Et=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[F])?$=Et[F][te]:$=Et[F],Ve=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?$=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?$=Et[te]:$=Et,C.copy(S.viewport),U.copy(S.scissor),z=S.scissorTest}else C.copy(ue).multiplyScalar(N).floor(),U.copy(Me).multiplyScalar(N).floor(),z=Ge;if(Ne.bindFramebuffer(D.FRAMEBUFFER,$)&&ce&&Ne.drawBuffers(S,$),Ne.viewport(C),Ne.scissor(U),Ne.setScissorTest(z),Ve){let ot=Re.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ot.__webglTexture,te)}else if($e){let ot=Re.get(S.texture),_t=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.__webglTexture,te||0,_t)}T=-1},this.readRenderTargetPixels=function(S,F,te,ce,$,Ve,$e){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&$e!==void 0&&(rt=rt[$e]),rt){Ne.bindFramebuffer(D.FRAMEBUFFER,rt);try{let ot=S.texture,_t=ot.format,Et=ot.type;if(!Fe.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-ce&&te>=0&&te<=S.height-$&&D.readPixels(F,te,ce,$,tt.convert(_t),tt.convert(Et),Ve)}finally{let ot=L!==null?Re.get(L).__webglFramebuffer:null;Ne.bindFramebuffer(D.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(S,F,te,ce,$,Ve,$e){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&$e!==void 0&&(rt=rt[$e]),rt){let ot=S.texture,_t=ot.format,Et=ot.type;if(!Fe.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-ce&&te>=0&&te<=S.height-$){Ne.bindFramebuffer(D.FRAMEBUFFER,rt);let at=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.bufferData(D.PIXEL_PACK_BUFFER,Ve.byteLength,D.STREAM_READ),D.readPixels(F,te,ce,$,tt.convert(_t),tt.convert(Et),0);let zt=L!==null?Re.get(L).__webglFramebuffer:null;Ne.bindFramebuffer(D.FRAMEBUFFER,zt);let nn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dg(D,nn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ve),D.deleteBuffer(at),D.deleteSync(nn),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,te=0){S.isTexture!==!0&&(Xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let ce=Math.pow(2,-te),$=Math.floor(S.image.width*ce),Ve=Math.floor(S.image.height*ce),$e=F!==null?F.x:0,rt=F!==null?F.y:0;A.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,$e,rt,$,Ve),Ne.unbindTexture()},this.copyTextureToTexture=function(S,F,te=null,ce=null,$=0){S.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,S=arguments[1],F=arguments[2],$=arguments[3]||0,te=null);let Ve,$e,rt,ot,_t,Et,at,zt,nn,rn=S.isCompressedTexture?S.mipmaps[$]:S.image;te!==null?(Ve=te.max.x-te.min.x,$e=te.max.y-te.min.y,rt=te.isBox3?te.max.z-te.min.z:1,ot=te.min.x,_t=te.min.y,Et=te.isBox3?te.min.z:0):(Ve=rn.width,$e=rn.height,rt=rn.depth||1,ot=0,_t=0,Et=0),ce!==null?(at=ce.x,zt=ce.y,nn=ce.z):(at=0,zt=0,nn=0);let Xn=tt.convert(F.format),jt=tt.convert(F.type),ut;F.isData3DTexture?(A.setTexture3D(F,0),ut=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),ut=D.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),ut=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Vi=D.getParameter(D.UNPACK_ROW_LENGTH),Yt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ei=D.getParameter(D.UNPACK_SKIP_PIXELS),Mr=D.getParameter(D.UNPACK_SKIP_ROWS),Kn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,rn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,_t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Et);let Lo=S.isDataArrayTexture||S.isData3DTexture,on=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ci=Re.get(S),Do=Re.get(F),oi=Re.get(Ci.__renderTarget),fs=Re.get(Do.__renderTarget);Ne.bindFramebuffer(D.READ_FRAMEBUFFER,oi.__webglFramebuffer),Ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let ps=0;ps<rt;ps++)Lo&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,$,Et+ps),S.isDepthTexture?(on&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,$,nn+ps),D.blitFramebuffer(ot,_t,Ve,$e,at,zt,Ve,$e,D.DEPTH_BUFFER_BIT,D.NEAREST)):on?D.copyTexSubImage3D(ut,$,at,zt,nn+ps,ot,_t,Ve,$e):D.copyTexSubImage2D(ut,$,at,zt,nn+ps,ot,_t,Ve,$e);Ne.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else on?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(ut,$,at,zt,nn,Ve,$e,rt,Xn,jt,rn.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(ut,$,at,zt,nn,Ve,$e,rt,Xn,rn.data):D.texSubImage3D(ut,$,at,zt,nn,Ve,$e,rt,Xn,jt,rn):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,$,at,zt,Ve,$e,Xn,jt,rn.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,$,at,zt,rn.width,rn.height,Xn,rn.data):D.texSubImage2D(D.TEXTURE_2D,$,at,zt,Ve,$e,Xn,jt,rn);D.pixelStorei(D.UNPACK_ROW_LENGTH,Vi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Yt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ei),D.pixelStorei(D.UNPACK_SKIP_ROWS,Mr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kn),$===0&&F.generateMipmaps&&D.generateMipmap(ut),Ne.unbindTexture()},this.copyTextureToTexture3D=function(S,F,te=null,ce=null,$=0){return S.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ce=arguments[1]||null,S=arguments[2],F=arguments[3],$=arguments[4]||0),Xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,te,ce,$)},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ne.unbindTexture()},this.resetState=function(){w=0,b=0,L=null,Ne.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Rc=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ac=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wu,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new H,or=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ao=class extends Yn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,Oo=new H,Fr=new H,zr=new H,Gr=new ve,Fo=new ve,np=new lt,ec=new H,zo=new H,tc=new H,r0=new ve,Ql=new ve,o0=new ve,ra=class extends Gt{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oo(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new or(n,3,0,!1)),Or.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Or,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-zr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;nc(ec.set(-.5,-.5,0),zr,o,Fr,i,r),nc(zo.set(.5,-.5,0),zr,o,Fr,i,r),nc(tc.set(.5,.5,0),zr,o,Fr,i,r),r0.set(0,0),Ql.set(1,0),o0.set(1,1);let a=e.ray.intersectTriangle(ec,zo,tc,!1,Oo);if(a===null&&(nc(zo.set(-.5,.5,0),zr,o,Fr,i,r),Ql.set(0,1),a=e.ray.intersectTriangle(ec,tc,zo,!1,Oo),a===null))return;let c=e.ray.origin.distanceTo(Oo);c<e.near||c>e.far||t.push({distance:c,point:Oo.clone(),uv:vs.getInterpolation(Oo,ec,zo,tc,r0,Ql,o0,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function nc(s,e,t,n,i,r){Gr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fo.x=r*Gr.x-i*Gr.y,Fo.y=i*Gr.x+r*Gr.y):Fo.copy(Gr),s.copy(e),s.x+=Fo.x,s.y+=Fo.y,s.applyMatrix4(np)}var a0=new H,c0=new Wt,l0=new Wt,AE=new H,u0=new lt,ic=new H,eu=new ei,h0=new lt,tu=new rr,Cc=class extends O{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ic),this.boundingBox.expandByPoint(ic)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ic),this.boundingSphere.expandByPoint(ic)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eu.copy(this.boundingSphere),eu.applyMatrix4(i),e.ray.intersectsSphere(eu)!==!1&&(h0.copy(i).invert(),tu.copy(e.ray).applyMatrix4(h0),!(this.boundingBox!==null&&tu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;c0.fromBufferAttribute(i.attributes.skinIndex,e),l0.fromBufferAttribute(i.attributes.skinWeight,e),a0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=l0.getComponent(r);if(o!==0){let a=c0.getComponent(r);u0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(AE.copy(a0).applyMatrix4(u0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},oa=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pc=class extends An{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Hn,u=Hn,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d0=new lt,CE=new lt,Ic=class s{constructor(e=[],t=[]){this.uuid=li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:CE;d0.multiplyMatrices(a,t[r]),d0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pc(t,e,e,ci,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new oa),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ar=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new lt,f0=new lt,sc=[],p0=new jn,PE=new lt,Go=new O,ko=new ei,co=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,PE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),p0.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(p0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),ko.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,kr),f0.multiplyMatrices(n,kr),Go.matrixWorld=f0,Go.raycast(e,sc);for(let o=0,a=sc.length;o<a;o++){let c=sc[o];c.instanceId=r,c.object=this,t.push(c)}sc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pc(new Float32Array(i*this.count),i,this.count,zh,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var aa=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lc=new H,Dc=new H,m0=new lt,Vo=new rr,rc=new ei,nu=new H,g0=new H,lo=class extends Gt{constructor(e=new Jt,t=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lc.fromBufferAttribute(t,i-1),Dc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lc.distanceTo(Dc);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(i),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;m0.copy(i).invert(),Vo.copy(e.ray).applyMatrix4(m0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),E=u.getX(x+1),_=oc(this,e,Vo,c,p,E);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=oc(this,e,Vo,c,x,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=oc(this,e,Vo,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=oc(this,e,Vo,c,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Lc.fromBufferAttribute(o,i),Dc.fromBufferAttribute(o,r),t.distanceSqToSegment(Lc,Dc,nu,g0)>n)return;nu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(nu);if(!(c<e.near||c>e.far))return{distance:c,point:g0.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var x0=new H,y0=new H,Hc=class extends lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)x0.fromBufferAttribute(t,i),y0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+x0.distanceTo(y0);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uc=class extends lo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hi=class extends Yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_0=new lt,ah=new rr,ac=new ei,cc=new H,ns=class extends Gt{constructor(e=new Jt,t=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;_0.copy(i).invert(),ah.copy(e.ray).applyMatrix4(_0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);cc.fromBufferAttribute(h,m),E0(cc,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)cc.fromBufferAttribute(h,g),E0(cc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function E0(s,e,t,n,i,r,o){let a=ah.distanceSqToPoint(s);if(a<t){let c=new H;ah.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xn=class extends An{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ve:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,i=[],r=[],o=[],a=new H,c=new lt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_n(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(_n(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ca=class extends di{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends ca{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var lc=new H,iu=new qh,su=new qh,ru=new qh,la=class extends di{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(lc.subVectors(i[0],i[1]).add(i[0]),l=lc);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(lc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=lc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),iu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),su.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),ru.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),su.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ru.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(iu.calc(c),su.calc(c),ru.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v0(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function IE(s,e){let t=1-s;return t*t*e}function LE(s,e){return 2*(1-s)*s*e}function DE(s,e){return s*s*e}function Ko(s,e,t,n){return IE(s,e)+LE(s,t)+DE(s,n)}function HE(s,e){let t=1-s;return t*t*t*e}function UE(s,e){let t=1-s;return 3*t*t*s*e}function NE(s,e){return 3*(1-s)*s*s*e}function BE(s,e){return s*s*s*e}function Jo(s,e,t,n,i){return HE(s,e)+UE(s,t)+NE(s,n)+BE(s,i)}var Nc=class extends di{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,r.x,o.x,a.x),Jo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lh=class extends di{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,r.x,o.x,a.x),Jo(e,i.y,r.y,o.y,a.y),Jo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bc=class extends di{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends di{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends di{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,i.x,r.x,o.x),Ko(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends di{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,i.x,r.x,o.x),Ko(e,i.y,r.y,o.y),Ko(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(v0(a,c.x,l.x,u.x,h.x),v0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:la,CubicBezierCurve:Nc,CubicBezierCurve3:lh,EllipseCurve:ca,LineCurve:Bc,LineCurve3:uh,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:hh,SplineCurve:Fc}),fh=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new dh[i.type]().fromJSON(i))}return this}},fi=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bc(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Oc(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Nc(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new ca(e,t,n,i,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class s extends Jt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=_n(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new H,d=new ve,f=new H,g=new H,x=new H,m=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let E=0;E<=t;E++){let _=n+E*u*i,y=Math.sin(_),P=Math.cos(_);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*P,o.push(h.x,h.y,h.z),d.x=E/t,d.y=w/(e.length-1),a.push(d.x,d.y);let b=c[3*w+0]*y,L=c[3*w+1],T=c[3*w+0]*P;l.push(b,L,T)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let y=_+E*e.length,P=y,w=y+e.length,b=y+e.length+1,L=y+1;r.push(P,w,L),r.push(b,L,w)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var pi=class s extends Jt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,u=new ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pe=class s extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function E(){let y=new H,P=new H,w=0,b=(t-e)/n;for(let L=0;L<=r;L++){let T=[],v=L/r,C=v*(t-e)+e;for(let U=0;U<=i;U++){let z=U/i,G=z*c+a,ee=Math.sin(G),B=Math.cos(G);P.x=C*ee,P.y=-v*n+m,P.z=C*B,h.push(P.x,P.y,P.z),y.set(ee,b,B).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-v),T.push(g++)}x.push(T)}for(let L=0;L<i;L++)for(let T=0;T<r;T++){let v=x[T][L],C=x[T+1][L],U=x[T+1][L+1],z=x[T][L+1];(e>0||T!==0)&&(u.push(v,C,z),w+=3),(t>0||T!==r-1)&&(u.push(C,U,z),w+=3)}l.addGroup(p,w,0),p+=w}function _(y){let P=g,w=new ve,b=new H,L=0,T=y===!0?e:t,v=y===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let C=g;for(let U=0;U<=i;U++){let G=U/i*c+a,ee=Math.cos(G),B=Math.sin(G);b.x=T*B,b.y=m*v,b.z=T*ee,h.push(b.x,b.y,b.z),d.push(0,v,0),w.x=ee*.5+.5,w.y=B*.5*v+.5,f.push(w.x,w.y),g++}for(let U=0;U<i;U++){let z=P+U,G=C+U;y===!0?u.push(G,G+1,z):u.push(G+1,G,z),L+=3}l.addGroup(p,L,y===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xt=class s extends Pe{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ph=class s extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new H,y=new H,P=new H;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],y),f(t[w+2],P),c(_,y,P,E)}function c(E,_,y,P){let w=P+1,b=[];for(let L=0;L<=w;L++){b[L]=[];let T=E.clone().lerp(y,L/w),v=_.clone().lerp(y,L/w),C=w-L;for(let U=0;U<=C;U++)U===0&&L===w?b[L][U]=T:b[L][U]=T.clone().lerp(v,U/C)}for(let L=0;L<w;L++)for(let T=0;T<2*(w-L)-1;T++){let v=Math.floor(T/2);T%2===0?(d(b[L][v+1]),d(b[L+1][v]),d(b[L][v])):(d(b[L][v+1]),d(b[L+1][v+1]),d(b[L+1][v]))}}function l(E){let _=new H;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(E),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let E=new H;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let y=m(E)/2/Math.PI+.5,P=p(E)/Math.PI+.5;o.push(y,1-P)}g(),h()}function h(){for(let E=0;E<o.length;E+=6){let _=o[E+0],y=o[E+2],P=o[E+4],w=Math.max(_,y,P),b=Math.min(_,y,P);w>.9&&b<.1&&(_<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),P<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,_){let y=E*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let E=new H,_=new H,y=new H,P=new H,w=new ve,b=new ve,L=new ve;for(let T=0,v=0;T<r.length;T+=9,v+=6){E.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),w.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),P.copy(E).add(_).add(y).divideScalar(3);let C=m(P);x(w,v+0,E,C),x(b,v+2,_,C),x(L,v+4,y,C)}}function x(E,_,y,P){P<0&&E.x===1&&(o[_]=E.x-1),y.x===0&&y.z===0&&(o[_]=P/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Dt=class extends fi{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fi().fromJSON(i))}return this}},OE={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ip(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,f;if(n&&(r=VE(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return ua(r,o,t,a,c,f,0),o}};function ip(s,e,t,n,i){let r,o;if(i===ev(s,e,t,n)>0)for(r=e;r<t;r+=n)o=M0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=M0(r,s[r],s[r+1],o);return o&&Kc(o,o.next)&&(da(o),o=o.next),o}function cr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Kc(t,t.next)||hn(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(s,e,t,n,i,r,o){if(!s)return;!o&&r&&YE(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?zE(s,n,i,r):FE(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),da(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=GE(cr(s),e,t),ua(s,e,t,n,i,r,2)):o===2&&kE(s,e,t,n,i,r):ua(cr(s),e,t,n,i,r,1);break}}}function FE(s){let e=s.prev,t=s,n=s.next;if(hn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Xr(i,a,r,c,o,l,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zE(s,e,t,n){let i=s.prev,r=s,o=s.next;if(hn(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,x=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=mh(f,g,e,t,n),E=mh(x,m,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Xr(a,u,c,h,l,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Xr(a,u,c,h,l,d,y.x,y.y)&&hn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Xr(a,u,c,h,l,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Xr(a,u,c,h,l,d,y.x,y.y)&&hn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function GE(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Kc(i,r)&&sp(i,n,n.next,r)&&ha(i,r)&&ha(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),da(n),da(n.next),n=s=r),n=n.next}while(n!==s);return cr(n)}function kE(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&KE(o,a)){let c=rp(o,a);o=cr(o,o.next),c=cr(c,c.next),ua(o,e,t,n,i,r,0),ua(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function VE(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=ip(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(ZE(l));for(i.sort(WE),r=0;r<i.length;r++)t=XE(i[r],t);return t}function WE(s,e){return s.x-e.x}function XE(s,e){let t=qE(s,e);if(!t)return e;let n=rp(t,s);return cr(n,n.next),cr(t,t.next)}function qE(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Xr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ha(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&jE(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function jE(s,e){return hn(s.prev,s,e.prev)<0&&hn(e.next,s,s.next)<0}function YE(s,e,t,n){let i=s;do i.z===0&&(i.z=mh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$E(i)}function $E(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function mh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ZE(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function KE(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!JE(s,e)&&(ha(s,e)&&ha(e,s)&&QE(s,e)&&(hn(s.prev,s,e.prev)||hn(s,e.prev,e))||Kc(s,e)&&hn(s.prev,s,s.next)>0&&hn(e.prev,e,e.next)>0)}function hn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Kc(s,e){return s.x===e.x&&s.y===e.y}function sp(s,e,t,n){let i=hc(hn(s,e,t)),r=hc(hn(s,e,n)),o=hc(hn(t,n,s)),a=hc(hn(t,n,e));return!!(i!==r&&o!==a||i===0&&uc(s,t,e)||r===0&&uc(s,n,e)||o===0&&uc(t,s,n)||a===0&&uc(t,e,n))}function uc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function hc(s){return s>0?1:s<0?-1:0}function JE(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ha(s,e){return hn(s.prev,s,s.next)<0?hn(s,e,s.next)>=0&&hn(s,s.prev,e)>=0:hn(s,e,s.prev)<0||hn(s,s.next,e)<0}function QE(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function rp(s,e){let t=new gh(s.i,s.x,s.y),n=new gh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function M0(s,e,t,n){let i=new gh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function da(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ev(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ss=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];T0(e),S0(n,e);let o=e.length;t.forEach(T0);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,S0(n,t[c]);let a=OE.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function T0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function S0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var an=class s extends Jt{constructor(e=new Dt([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ct(i,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:tv,_,y=!1,P,w,b,L;p&&(_=p.getSpacedPoints(u),y=!0,d=!1,P=p.computeFrenetFrames(u,!1),w=new H,b=new H,L=new H),d||(m=0,f=0,g=0,x=0);let T=a.extractPoints(l),v=T.shape,C=T.holes;if(!Ss.isClockWise(v)){v=v.reverse();for(let _e=0,Te=C.length;_e<Te;_e++){let D=C[_e];Ss.isClockWise(D)&&(C[_e]=D.reverse())}}let z=Ss.triangulateShape(v,C),G=v;for(let _e=0,Te=C.length;_e<Te;_e++){let D=C[_e];v=v.concat(D)}function ee(_e,Te,D){return Te||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Te,D)}let B=v.length,K=z.length;function N(_e,Te,D){let We,fe,Fe,Ne=_e.x-Te.x,De=_e.y-Te.y,Re=D.x-_e.x,A=D.y-_e.y,M=Ne*Ne+De*De,Y=Ne*A-De*Re;if(Math.abs(Y)>Number.EPSILON){let se=Math.sqrt(M),oe=Math.sqrt(Re*Re+A*A),le=Te.x-De/se,je=Te.y+Ne/se,Le=D.x-A/oe,q=D.y+Re/oe,ge=((Le-le)*A-(q-je)*Re)/(Ne*A-De*Re);We=le+Ne*ge-_e.x,fe=je+De*ge-_e.y;let Q=We*We+fe*fe;if(Q<=2)return new ve(We,fe);Fe=Math.sqrt(Q/2)}else{let se=!1;Ne>Number.EPSILON?Re>Number.EPSILON&&(se=!0):Ne<-Number.EPSILON?Re<-Number.EPSILON&&(se=!0):Math.sign(De)===Math.sign(A)&&(se=!0),se?(We=-De,fe=Ne,Fe=Math.sqrt(M)):(We=Ne,fe=De,Fe=Math.sqrt(M/2))}return new ve(We/Fe,fe/Fe)}let W=[];for(let _e=0,Te=G.length,D=Te-1,We=_e+1;_e<Te;_e++,D++,We++)D===Te&&(D=0),We===Te&&(We=0),W[_e]=N(G[_e],G[D],G[We]);let Z=[],ue,Me=W.concat();for(let _e=0,Te=C.length;_e<Te;_e++){let D=C[_e];ue=[];for(let We=0,fe=D.length,Fe=fe-1,Ne=We+1;We<fe;We++,Fe++,Ne++)Fe===fe&&(Fe=0),Ne===fe&&(Ne=0),ue[We]=N(D[We],D[Fe],D[Ne]);Z.push(ue),Me=Me.concat(ue)}for(let _e=0;_e<m;_e++){let Te=_e/m,D=f*Math.cos(Te*Math.PI/2),We=g*Math.sin(Te*Math.PI/2)+x;for(let fe=0,Fe=G.length;fe<Fe;fe++){let Ne=ee(G[fe],W[fe],We);me(Ne.x,Ne.y,-D)}for(let fe=0,Fe=C.length;fe<Fe;fe++){let Ne=C[fe];ue=Z[fe];for(let De=0,Re=Ne.length;De<Re;De++){let A=ee(Ne[De],ue[De],We);me(A.x,A.y,-D)}}}let Ge=g+x;for(let _e=0;_e<B;_e++){let Te=d?ee(v[_e],Me[_e],Ge):v[_e];y?(b.copy(P.normals[0]).multiplyScalar(Te.x),w.copy(P.binormals[0]).multiplyScalar(Te.y),L.copy(_[0]).add(b).add(w),me(L.x,L.y,L.z)):me(Te.x,Te.y,0)}for(let _e=1;_e<=u;_e++)for(let Te=0;Te<B;Te++){let D=d?ee(v[Te],Me[Te],Ge):v[Te];y?(b.copy(P.normals[_e]).multiplyScalar(D.x),w.copy(P.binormals[_e]).multiplyScalar(D.y),L.copy(_[_e]).add(b).add(w),me(L.x,L.y,L.z)):me(D.x,D.y,h/u*_e)}for(let _e=m-1;_e>=0;_e--){let Te=_e/m,D=f*Math.cos(Te*Math.PI/2),We=g*Math.sin(Te*Math.PI/2)+x;for(let fe=0,Fe=G.length;fe<Fe;fe++){let Ne=ee(G[fe],W[fe],We);me(Ne.x,Ne.y,h+D)}for(let fe=0,Fe=C.length;fe<Fe;fe++){let Ne=C[fe];ue=Z[fe];for(let De=0,Re=Ne.length;De<Re;De++){let A=ee(Ne[De],ue[De],We);y?me(A.x,A.y+_[u-1].y,_[u-1].x+D):me(A.x,A.y,h+D)}}}ie(),de();function ie(){let _e=i.length/3;if(d){let Te=0,D=B*Te;for(let We=0;We<K;We++){let fe=z[We];qe(fe[2]+D,fe[1]+D,fe[0]+D)}Te=u+m*2,D=B*Te;for(let We=0;We<K;We++){let fe=z[We];qe(fe[0]+D,fe[1]+D,fe[2]+D)}}else{for(let Te=0;Te<K;Te++){let D=z[Te];qe(D[2],D[1],D[0])}for(let Te=0;Te<K;Te++){let D=z[Te];qe(D[0]+B*u,D[1]+B*u,D[2]+B*u)}}n.addGroup(_e,i.length/3-_e,0)}function de(){let _e=i.length/3,Te=0;Ue(G,Te),Te+=G.length;for(let D=0,We=C.length;D<We;D++){let fe=C[D];Ue(fe,Te),Te+=fe.length}n.addGroup(_e,i.length/3-_e,1)}function Ue(_e,Te){let D=_e.length;for(;--D>=0;){let We=D,fe=D-1;fe<0&&(fe=_e.length-1);for(let Fe=0,Ne=u+m*2;Fe<Ne;Fe++){let De=B*Fe,Re=B*(Fe+1),A=Te+We+De,M=Te+fe+De,Y=Te+fe+Re,se=Te+We+Re;nt(A,M,Y,se)}}}function me(_e,Te,D){c.push(_e),c.push(Te),c.push(D)}function qe(_e,Te,D){Je(_e),Je(Te),Je(D);let We=i.length/3,fe=E.generateTopUV(n,i,We-3,We-2,We-1);ft(fe[0]),ft(fe[1]),ft(fe[2])}function nt(_e,Te,D,We){Je(_e),Je(Te),Je(We),Je(Te),Je(D),Je(We);let fe=i.length/3,Fe=E.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);ft(Fe[0]),ft(Fe[1]),ft(Fe[3]),ft(Fe[1]),ft(Fe[2]),ft(Fe[3])}function Je(_e){i.push(c[_e*3+0]),i.push(c[_e*3+1]),i.push(c[_e*3+2])}function ft(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return nv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new dh[i.type]().fromJSON(i)),new s(n,e.options)}},tv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ve(r,o),new ve(a,c),new ve(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ve(o,1-c),new ve(l,1-h),new ve(d,1-g),new ve(x,1-p)]:[new ve(a,1-c),new ve(u,1-h),new ve(f,1-g),new ve(m,1-p)]}};function nv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zc=class s extends ph{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Sn=class s extends Jt{constructor(e=new Dt([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ct(i,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function l(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Ss.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];Ss.isClockWise(E)===!0&&(g[m]=E.reverse())}let x=Ss.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=x.length;m<p;m++){let E=x[m],_=E[0]+h,y=E[1]+h,P=E[2]+h;n.push(_,y,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return iv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function iv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Oe=class s extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new H,d=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let E=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let w=P/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+y,1-_),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=u[p][E+1],y=u[p][E],P=u[p+1][E],w=u[p+1][E+1];(p!==0||o>0)&&f.push(_,y,w),(p!==n-1||c<Math.PI)&&f.push(y,P,w)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var It=class s extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new H,h=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gc=class extends vn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ae=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=X0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ti=class extends Ae{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function dc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function sv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function rv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function b0(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function op(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Rs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends Rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:r=e,a=2*t-n;break;case hf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uf:o=e,c=2*n-t;break;case hf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[u+P]+E*o[l+P]+_*o[c+P]+y*o[h+P];return r}},yh=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},_h=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&sv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=no;var As=class extends mi{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=to;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends mi{};kc.prototype.ValueTypeName="color";var is=class extends mi{};is.prototype.ValueTypeName="number";var Eh=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ss=class extends mi{InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends mi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=to;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends mi{};rs.prototype.ValueTypeName="vector";var Vc=class{constructor(e="",t=-1,n=[],i=rg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=li(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(av(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=rv(c);c=b0(c,1,u),l=b0(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];op(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let E=0;E!==d[g].morphTargets.length;++E){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new is(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(rs,f+".position",d,"pos",i),n(ss,f+".quaternion",d,"rot",i),n(rs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ov(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return kc;case"quaternion":return ss;case"bool":case"boolean":return As;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function av(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ov(s.type);if(s.times===void 0){let t=[],n=[];op(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ms={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},vh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},cv=new vh,os=class{constructor(e){this.manager=e!==void 0?e:cv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},fa=class extends os{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ms.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:i});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=$i[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){E();function E(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,b=u.length;w<b;w++){let L=u[w];L.onProgress&&L.onProgress(P)}p.enqueue(y),E()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ms.add(e,l);let u=$i[e];delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),l;delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Th=class extends os{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ms.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=na("img");function c(){u(),Ms.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var uo=class extends os{constructor(e){super(e)}load(e,t,n,i){let r=new An,o=new Th(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ho=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ni=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ou=new lt,w0=new H,R0=new H,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;w0.setFromMatrixPosition(e.matrixWorld),t.position.copy(w0),R0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(R0),t.updateMatrixWorld(),ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends pa{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=io*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},zn=class extends ho{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},A0=new lt,Wo=new H,au=new H,bh=class extends pa{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wo),au.copy(n.position),au.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(au),n.updateMatrixWorld(),i.makeTranslation(-Wo.x,-Wo.y,-Wo.z),A0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(A0)}},cn=class extends ho{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wh=class extends pa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wc=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ps=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xc=class extends os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ms.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ms.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ms.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ms.add(e,c),r.manager.itemStart(e)}};var fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=C0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=C0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function C0(){return performance.now()}var jh="\\[\\]\\.:\\/",lv=new RegExp("["+jh+"]","g"),Yh="[^"+jh+"]",uv="[^"+jh.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",Yh),dv=/(WCOD+)?/.source.replace("WCOD",uv),fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),mv=new RegExp("^"+hv+dv+fv+pv+"$"),gv=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let i=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(e){let t=mv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Rh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H2=new Float32Array(1);var P0=new lt,qc=class{constructor(e,t,n=0,i=1/0){this.ray=new rr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return P0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P0),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(I0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ah(e[i],this,n,t);return n.sort(I0),n}};function I0(s,e){return s.distance-e.distance}function Ah(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ah(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);var Jc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xv=new ws(-1,1,1,-1,0,1),$h=class extends Jt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},yv=new $h,Ls=class{constructor(e){this._mesh=new O(yv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mo=class extends ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Is.clone(e.uniforms),this.material=new vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ls(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xa=class extends ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Qc=class extends ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var el=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mo(Jc),this.copyPass.material.blending=Di,this.clock=new fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(o instanceof xa?n=!0:o instanceof Qc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tl=class extends ii{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var ap={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var go=class s extends ii{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(r,o,{type:Ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Fn(r,o,{type:Ri});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Fn(r,o,{type:Ri});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=ap;this.highPassUniforms=Is.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Jc;this.copyUniforms=Is.clone(u.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:wi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Qe,this.oldClearAlpha=1,this.basic=new Pt,this.fsQuad=new Ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new vn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new vn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};go.BlurDirectionX=new ve(1,0);go.BlurDirectionY=new ve(0,1);var cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nl=class extends ii{constructor(){super();let e=cp;this.uniforms=Is.clone(e.uniforms),this.material=new Gc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ls(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===$t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var as='"Uncial Antiqua", "Cormorant Garamond", Georgia, serif',il='"Cormorant Garamond", Georgia, serif';function qt(s=7){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function cs(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function ls(s,{repeat:e=[1,1],srgb:t=!0}={}){let n=new xn(s);return t&&(n.colorSpace=At),(e[0]!==1||e[1]!==1)&&(n.wrapS=n.wrapT=dn,n.repeat.set(e[0],e[1])),n.anisotropy=4,n}function Zh(s,e,t,n,i=4e3,r=.06){for(let o=0;o<i;o++){let a=n()<.5?0:255;s.fillStyle=`rgba(${a},${a},${a},${r*n()})`,s.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)}}function _v(s,e,t){let n=(e()-.5)*t;return`rgb(${s.map(i=>Math.max(0,Math.min(255,Math.round(i+n)))).join(",")})`}function up(s=0){let[n,i]=cs(256,640),r=["#7a1418","#1d2f5c","#7a1418"];i.fillStyle=r[s%r.length],i.beginPath(),i.moveTo(0,0),i.lineTo(256,0),i.lineTo(256,570),i.lineTo(256/2,640),i.lineTo(0,570),i.closePath(),i.fill();for(let c=0;c<256;c+=32){let l=i.createLinearGradient(c,0,c+32,0);l.addColorStop(0,"rgba(0,0,0,0.22)"),l.addColorStop(.5,"rgba(255,255,255,0.06)"),l.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=l,i.fillRect(c,0,32,640)}i.strokeStyle="#d4a845",i.lineWidth=10,i.beginPath(),i.moveTo(14,0),i.lineTo(14,564),i.lineTo(256/2,626),i.lineTo(242,564),i.lineTo(242,0),i.stroke(),i.fillStyle="#e2b74e";let o=230;return i.beginPath(),i.moveTo(60,o+40),i.lineTo(60,o-10),i.lineTo(90,o+15),i.lineTo(256/2,o-35),i.lineTo(166,o+15),i.lineTo(196,o-10),i.lineTo(196,o+40),i.closePath(),i.fill(),i.fillRect(56,o+40,144,16),i.fillRect(256/2-6,o+80,12,230),i.fillRect(256/2-50,o+100,100,12),i.beginPath(),i.arc(256/2,o+80,12,0,7),i.fill(),i.beginPath(),i.moveTo(256/2-6,o+310),i.lineTo(256/2,o+340),i.lineTo(256/2+6,o+310),i.fill(),ls(n)}var lp=[["#8c1a1a","#d4a845"],["#1d3a78","#e8e1cf"],["#1f5a32","#d4a845"],["#20201f","#d4a845"],["#8c1a1a","#e8e1cf"],["#1d3a78","#d4a845"],["#5b2a6e","#e8e1cf"]];function lr(s,{W:e=512,H:t=256,taille:n=38,titre:i="",sceau:r=!1}={}){let o=qt(s.join("").length+3),[a,c]=cs(e,t),l=c.createRadialGradient(e/2,t/2,10,e/2,t/2,e*.7);l.addColorStop(0,"#efe0bd"),l.addColorStop(1,"#c9ab76"),c.fillStyle=l,c.fillRect(0,0,e,t),Zh(c,e,t,o,5e3,.08),c.strokeStyle="rgba(90,55,20,0.55)",c.lineWidth=3,c.strokeRect(12,12,e-24,t-24),c.fillStyle="#3b2410",c.textAlign="center",c.textBaseline="middle";let u=t/2;i&&(c.font=`${Math.round(n*.7)}px ${as}`,c.fillStyle="#7a1418",c.fillText(i,e/2,46),c.fillStyle="#3b2410",u=t/2+18),c.font=`italic ${n}px ${il}`;let h=[];for(let g of s){let x=g.split(" "),m="";for(let p of x){let E=m?m+" "+p:p;c.measureText(E).width>e-70&&m?(h.push(m),m=p):m=E}m&&h.push(m)}let d=n;for(;h.length*d*1.15>t-(i?110:60)&&d>16;)d-=2;c.font=`italic ${d}px ${il}`;let f=h.length*d*1.15;return h.forEach((g,x)=>{let m=x===h.length-1&&g.startsWith("\u2014");c.font=m?`${Math.round(d*.8)}px ${il}`:`italic ${d}px ${il}`,c.fillText(g,e/2,u-f/2+d*.58+x*d*1.15)}),r&&(c.fillStyle="#8c1a1a",c.beginPath(),c.arc(e-60,t-56,30,0,7),c.fill(),c.fillStyle="#b8322c",c.beginPath(),c.arc(e-63,t-59,21,0,7),c.fill()),ls(a)}function hp(){let s=qt(9),e=256,t=512,[n,i]=cs(e,t),r=5,o=e/r;for(let a=0;a<r;a++){i.fillStyle=_v([84,52,28],s,22),i.fillRect(a*o,0,o,t);for(let c=0;c<30;c++){i.strokeStyle=`rgba(20,10,0,${.06+s()*.12})`,i.beginPath();let l=a*o+s()*o;i.moveTo(l,0),i.lineTo(l+(s()-.5)*6,t),i.stroke()}i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(a*o,0,3,t)}i.fillStyle="#2a2622";for(let a of[90,300,440]){i.fillRect(0,a,e,20);for(let c=14;c<e;c+=34)i.fillStyle="#4a4540",i.beginPath(),i.arc(c,a+10,5,0,7),i.fill(),i.fillStyle="#2a2622"}return ls(n)}function ya(){let[e,t]=cs(128,128),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return n.addColorStop(0,"rgba(255,240,200,1)"),n.addColorStop(.25,"rgba(255,180,80,0.8)"),n.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),ls(e)}function dp(s){let e=qt(s*13+1),t=512,n=376,[i,r]=cs(t,n),[o,a]=lp[s%lp.length];for(let c=0;c<8;c++){r.fillStyle=o,r.fillRect(c*64,0,64,n),r.fillStyle=`rgba(${e()<.5?"0,0,0":"255,240,220"},${.05+e()*.08})`,r.fillRect(c*64,0,64,n),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(c*64,0,3,n);for(let l=0;l<14;l++){r.strokeStyle=`rgba(0,0,0,${.05+e()*.1})`,r.lineWidth=1,r.beginPath();let u=c*64+e()*64;r.moveTo(u,0),r.lineTo(u+(e()-.5)*4,n),r.stroke()}}Zh(r,t,n,e,5e3,.08);for(let c of[0,t/2])r.strokeStyle=a,r.lineWidth=12,r.strokeRect(c+14,14,t/2-28,n-28),r.strokeStyle="rgba(0,0,0,0.35)",r.lineWidth=2,r.strokeRect(c+22,22,t/2-44,n-44);r.fillStyle="#2a2622";for(let c of[70,n-84])r.fillRect(0,c,120,14),r.fillRect(t-120,c,120,14);return r.fillStyle="rgba(15,10,5,0.6)",r.beginPath(),r.arc(t/2,n/2,112,0,7),r.fill(),r.strokeStyle="#d4a845",r.lineWidth=8,r.stroke(),r.fillStyle="#f6e7c1",r.font=`150px ${as}`,r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(0,0,0,0.6)",r.shadowBlur=10,r.fillText(String(s),t/2,n/2+6),ls(i)}function fp(){let[t,n]=cs(512,376),i=n.createRadialGradient(512/2,376/2,10,512/2,376/2,512*.62);i.addColorStop(0,"#fff3cf"),i.addColorStop(.35,"#ffc867"),i.addColorStop(1,"#6b2a0c"),n.fillStyle=i,n.fillRect(0,0,512,376);let r=qt(77);for(let o=0;o<60;o++)n.fillStyle=`rgba(255,255,240,${.3+r()*.6})`,n.beginPath(),n.arc(r()*512,r()*376,.8+r()*2.2,0,7),n.fill();return ls(t)}function pp(){let[t,n]=cs(256,512);n.fillStyle="#f2e3b0",n.fillRect(0,0,256,512);let i=["#b3221d","#e2a93a","#1d3f8a","#b3221d","#f4e7c0"],r=64;for(let o=-1;o<512/(r/2)+1;o++)for(let a=-1;a<256/r+1;a++){let c=a*r+(o%2?r/2:0),l=o*r/2;n.fillStyle=i[(a*3+o*7+50)%i.length],n.beginPath(),n.moveTo(c,l-r/2),n.lineTo(c+r/2,l),n.lineTo(c,l+r/2),n.lineTo(c-r/2,l),n.closePath(),n.fill(),n.fillStyle="rgba(255,255,255,0.18)",n.beginPath(),n.moveTo(c,l-r/4),n.lineTo(c+r/4,l),n.lineTo(c,l+r/4),n.lineTo(c-r/4,l),n.closePath(),n.fill()}n.strokeStyle="#1c1a18",n.lineWidth=5;for(let o=-512;o<768;o+=r)n.beginPath(),n.moveTo(o,0),n.lineTo(o+512,512),n.stroke(),n.beginPath(),n.moveTo(o,512),n.lineTo(o+512,0),n.stroke();return n.lineWidth=14,n.strokeRect(0,0,256,512),ls(t)}function mp(){let s=qt(5),e=512,t=352,[n,i]=cs(e,t),r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"#d9c393"),r.addColorStop(.47,"#efe2bf"),r.addColorStop(.5,"#b59a68"),r.addColorStop(.53,"#efe2bf"),r.addColorStop(1,"#d9c393"),i.fillStyle=r,i.fillRect(0,0,e,t),Zh(i,e,t,s,3e3,.06),i.fillStyle="#7a1418",i.font=`44px ${as}`,i.textAlign="center",i.fillText("Bienvenue",e*.25,70),i.fillStyle="rgba(59,36,16,0.75)";for(let o of[30,e/2+26])for(let a=o<100?110:50;a<t-30;a+=22){let c=o;for(;c<o+e/2-70;){let l=12+s()*40;i.fillRect(c,a,l,4),c+=l+8}}return ls(n)}function sl(){let[t,n]=cs(256,512);n.fillStyle="#0c0705",n.fillRect(0,0,256,512);let i=n.createRadialGradient(256/2,512*.62,10,256/2,512*.62,512*.6);i.addColorStop(0,"rgba(255,236,190,1)"),i.addColorStop(.25,"rgba(255,190,110,0.85)"),i.addColorStop(.7,"rgba(120,60,20,0.35)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,512);let r=qt(31);for(let o=0;o<18;o++)n.fillStyle=`rgba(255,230,200,${.04+r()*.06})`,n.beginPath(),n.ellipse(r()*256,512*(.45+r()*.5),40+r()*80,10+r()*25,0,0,7),n.fill();return ls(t)}var ul=Hm(vp());async function Mp(s){let e=await fetch(s);if(!e.ok)throw new Error("GIF introuvable : "+s);let t=(0,ul.parseGIF)(await e.arrayBuffer()),n=(0,ul.decompressFrames)(t,!0);if(!n.length)throw new Error("GIF vide");let i=t.lsd.width,r=t.lsd.height,o=document.createElement("canvas");o.width=i,o.height=r;let a=o.getContext("2d"),c=document.createElement("canvas"),l=c.getContext("2d"),u=new xn(o);u.colorSpace=At;let h=0,d=0,f=null;function g(x){if(f&&f.disposalType===2){let E=f.dims;a.clearRect(E.left,E.top,E.width,E.height)}let m=x.dims;c.width=m.width,c.height=m.height;let p=l.createImageData(m.width,m.height);p.data.set(x.patch),l.putImageData(p,0,0),a.drawImage(c,m.left,m.top),f=x,u.needsUpdate=!0}return g(n[0]),{texture:u,ratio:i/r,avancer(x){d+=x;let m=Math.max(n[h].delay||100,20);d<m||(d=0,h=(h+1)%n.length,h===0&&(a.clearRect(0,0,i,r),f=null),g(n[h]))}}}function Cn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Jt,l=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=s[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Tp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let g=Tp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Tp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ft(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function ed(s,e){if(e===W0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ga||e===Yc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ga)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var hl=class extends os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ad(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new vd(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ps.extractUrlBase(e);o=Ps.resolveURL(l,this.path)}else o=Ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new fa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ap){try{o[Lt.KHR_BINARY_GLTF]=new Md(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Cd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Lt.KHR_MATERIALS_UNLIT:o[h]=new rd;break;case Lt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Td(r,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:o[h]=new Sd;break;case Lt.KHR_MESH_QUANTIZATION:o[h]=new bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function $v(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sd=class{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Qe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Un);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Wc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new cn(u),l.distance=h;break;case"spot":l=new zn(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},rd=class{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let i=[];e.color=new Qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}},od=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},dd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(a[0],a[1],a[2],Un),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(a[0],a[1],a[2],Un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},yd=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_d=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ed=class{constructor(e){this.name=Lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},vd=class{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==gi.TRIANGLES&&l.mode!==gi.TRIANGLE_STRIP&&l.mode!==gi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new lt,m=new H,p=new mn,E=new H(1,1,1),_=new co(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&E.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(m,p,E));for(let y in c)if(y==="_COLOR_0"){let P=c[y];_.instanceColor=new ar(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Gt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ap="glTF",_a=12,Sp={JSON:1313821514,BIN:5130562},Md=class{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_a,r=new DataView(e,_a),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Sp.JSON){let l=new Uint8Array(e,_a+o,a);this.content=n.decode(l)}else if(c===Sp.BIN){let l=_a+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Rd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Rd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=xo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(f)},a,l,Un,d)})})}},Sd=class{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bd=class{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}},dl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,E=1-m,_=p-d+h;for(let y=0;y!==a;y++){let P=o[x+y+a],w=o[x+y+c]*u,b=o[g+y+a],L=o[g+y]*u;r[y]=E*P+_*w+m*b+p*L}return r}},Zv=new mn,wd=class extends dl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Zv.fromArray(r).normalize().toArray(r),r}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bp={9728:Hn,9729:qn,9984:Nh,9985:jo,9986:Vr,9987:Li},wp={33071:Ji,33648:ea,10497:dn},td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kv={CUBICSPLINE:void 0,LINEAR:no,STEP:to},nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),s.DefaultMaterial}function ur(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function eM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tM(s){let e,t=s.extensions&&s.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+id(t.attributes):e=s.indices+":"+id(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+id(s.targets[n]);return e}function id(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ad(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iM=new lt,Cd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $v,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new uo(this.options.manager):this.textureLoader=new Xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ur(r,a,i),us(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ps.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=td[i.type],a=xo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ft(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=td[i.type],l=xo[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(E);_||(x=new l(a,p*f,i.count*f/u),_=new oo(x,f/u),t.cache.add(E,_)),m=new or(_,c,d%f/u,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),m=new Ft(x,c,g);if(i.sparse!==void 0){let p=td.SCALAR,E=xo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new E(o[1],_,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,L=P.length;b<L;b++){let T=P[b];if(m.setX(T,w[b*c]),c>=2&&m.setY(T,w[b*c+1]),c>=3&&m.setZ(T,w[b*c+2]),c>=4&&m.setW(T,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=bp[d.magFilter]||qn,u.minFilter=bp[d.minFilter]||Li,u.wrapS=wp[d.wrapS]||dn,u.wrapT=wp[d.wrapT]||dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Hn&&u.minFilter!==qn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new An(x);m.needsUpdate=!0,d(m)}),t.load(Ps.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),us(h,o),h.userData.mimeType=o.mimeType||nM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hi,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new aa,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ae}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Lt.KHR_MATERIALS_UNLIT]){let h=i[Lt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Qe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Un),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,At)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let u=r.alphaMode||nd.OPAQUE;if(u===nd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===nd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Pt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pt){let h=r.emissiveFactor;a.emissive=new Qe().setRGB(h[0],h[1],h[2],Un)}return r.emissiveTexture!==void 0&&o!==Pt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),us(h,r),t.associations.set(h,{materials:e}),r.extensions&&ur(i,h,r),h})}createUniqueName(e){let t=sn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Rp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=tM(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Rp(new Jt,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Jv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,E=l[f];if(m.mode===gi.TRIANGLES||m.mode===gi.TRIANGLE_STRIP||m.mode===gi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Cc(x,E):new O(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===gi.TRIANGLE_STRIP?p.geometry=ed(p.geometry,Yc):m.mode===gi.TRIANGLE_FAN&&(p.geometry=ed(p.geometry,ga));else if(m.mode===gi.LINES)p=new Hc(x,E);else if(m.mode===gi.LINE_STRIP)p=new lo(x,E);else if(m.mode===gi.LINE_LOOP)p=new Uc(x,E);else if(m.mode===gi.POINTS)p=new ns(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&eM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),us(p,r),m.extensions&&ur(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ur(i,h[0],r),h[0];let d=new Be;r.extensions&&ur(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new En(j0.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new lt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ic(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let E=0,_=d.length;E<_;E++){let y=d[E],P=f[E],w=g[E],b=x[E],L=m[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let T=n._createAnimationTracks(y,P,w,b,L);if(T)for(let v=0;v<T.length;v++)p.push(T[v])}return new Vc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,iM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new oa:l.length>1?u=new Be:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),us(u,r),r.extensions&&ur(n,u,r),r.matrix!==void 0){let h=new lt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Be;n.name&&(r.name=i.createUniqueName(n.name)),us(r,n),n.extensions&&ur(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof Yn||d instanceof An)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ns[r.path]===Ns.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ns[r.path]){case Ns.weights:l=is;break;case Ns.rotation:l=ss;break;case Ns.position:case Ns.scale:l=rs;break;default:switch(n.itemSize){case 1:l=is;break;case 2:case 3:default:l=rs;break}break}let u=i.interpolation!==void 0?Kv[i.interpolation]:no,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Ns[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ad(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ss?wd:dl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sM(s,e,t){let n=e.attributes,i=new jn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),a.normalized){let u=Ad(xo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,c=new H;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Ad(xo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ei;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Rd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Rt.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),us(s,e),sM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Qv(s,e.targets,t):s})}var Pd=new Map,Id=new Map,rM=new uo,oM=new hl;function Cp(s,e){return Pd.has(s)||Pd.set(s,new Promise(t=>{rM.load(s,n=>{n.colorSpace=e?At:Ii,n.wrapS=n.wrapT=dn,n.anisotropy=4,t(n)},void 0,()=>t(null))})),Pd.get(s)}function aM(s){return Id.has(s)||Id.set(s,new Promise(e=>{oM.load(s,t=>e(t.scene),void 0,()=>e(null))})),Id.get(s)}async function Pp(s,e){let t=[],n={},i={},r=0,o=()=>e?.(++r/t.length);for(let a of s.textures||[])t.push(Cp(`textures/${a}.jpg`,!0).then(c=>{n[a]=c,o()})),t.push(Cp(`textures/${a}-normal.jpg`,!1).then(c=>{n[a+"-normal"]=c,o()}));for(let[a,c]of Object.entries(s.modeles||{}))t.push(aM(c).then(l=>{i[a]=l,o()}));return await Promise.all(t),{materiau(a,c=1,l=1,u={}){let{relief:h=1,...d}=u,f=n[a],g=n[a+"-normal"],x=new Ae({roughness:.9,...d});return f&&(x.map=f.clone(),x.map.repeat.set(c,l),x.map.needsUpdate=!0),g&&(x.normalMap=g.clone(),x.normalMap.repeat.set(c,l),x.normalMap.needsUpdate=!0,x.normalScale.set(h,h)),x},modele(a,c){let l=i[a];if(!l)return null;let u=l.clone(!0),h=new jn().setFromObject(u),d=h.max.y-h.min.y||1,f=c/d;u.scale.setScalar(f),u.position.y=-h.min.y*f;let g=new Be;return g.add(u),g}}}var Ip=new Ae({color:13146940,metalness:.85,roughness:.35}),Lp=new Ae({color:2828326,metalness:.7,roughness:.55}),Bs=null;function Ld(s){return new H(Math.sin(s),0,Math.cos(s))}var Bi=new Ae({color:4861464,roughness:.85});function Os(s,e,t,n,{hauteur:i=2,recul:r=1.7}={}){let o=new Be;o.position.set(e,0,t),o.rotation.y=n;let a=1.3,c=.95,l=i,u=new O(new it(a,c),new Pt({map:fp()}));u.position.set(0,l,.02),o.add(u);let h=new Ae({color:9404780,roughness:.95}),d=.14;for(let[U,z,G,ee]of[[a+2*d,d,0,c/2+d/2],[a+2*d,d*1.4,0,-c/2-d*.7],[d,c,a/2+d/2,0],[d,c,-a/2-d/2,0]]){let B=new O(new Ce(U,z,.22),h);B.position.set(G,l+ee,.09),o.add(B)}let f=new O(new It(.06,.02,6,16),Ip);f.position.set(0,l+c/2+d+.05,.12),o.add(f);let g=dp(s),x=g.clone();x.repeat.set(.5,1),x.offset.set(0,0),x.needsUpdate=!0;let m=g.clone();m.repeat.set(.5,1),m.offset.set(.5,0),m.needsUpdate=!0;let p=new Ae({map:x,roughness:.8,emissive:16762976,emissiveIntensity:0}),E=new Ae({map:m,roughness:.8,emissive:16762976,emissiveIntensity:0}),_=new Ce(a/2,c,.04),y=new Be;y.position.set(-a/2,l,.06);let P=new O(_,[Bi,Bi,Bi,Bi,p,Bi]);P.position.x=a/4,y.add(P);let w=new Be;w.position.set(a/2,l,.06);let b=new O(_,[Bi,Bi,Bi,Bi,E,Bi]);b.position.x=-a/4,w.add(b),o.add(y,w),Bs??(Bs=ya());let L=new ra(new ao({map:Bs,blending:wi,depthWrite:!1,transparent:!0,opacity:0}));L.position.set(0,l,.25),L.scale.setScalar(2.2),o.add(L);let T=new O(new it(1.25,.46),new Ae({map:lr([`${s} d\xE9cembre`],{taille:52}),roughness:.9}));T.position.set(0,l-c/2-.5,.04),o.add(T);let v={type:"case",jour:s};for(let U of[u,P,b,T])U.userData.action=v;let C=Ld(n);return{groupe:o,ecran:u,plaque:T,halo:L,jour:s,action:v,volets:[y,w],matsVolets:[p,E],ouverture:0,cible:0,lumiere:0,lumiereCible:0,position:new H(e,l,t).addScaledVector(C,.05),normale:C,arret:{x:e+C.x*r,z:t+C.z*r,yaw:n,pitch:Math.atan2(l-1.65,r)},cadreRatio:a/c,coins(){return o.updateMatrixWorld(!0),[[-a/2,c/2],[a/2,c/2],[-a/2,-c/2],[a/2,-c/2]].map(([U,z])=>u.localToWorld(new H(U,z,0)))}}}function hr(s,e,t,n="",i="porte",{voirAuTravers:r=!1}={}){let o=new Be;o.position.set(s,0,e),o.rotation.y=t;let a=new Ae({map:hp(),roughness:.85,side:un}),c=new Dt;c.moveTo(-.95,0),c.lineTo(.95,0),c.lineTo(.95,2.5),c.absarc(0,2.5,.95,0,Math.PI,!1),c.lineTo(-.95,0);let l=new Sn(c,20),u=l.attributes.uv,h=l.attributes.position;for(let b=0;b<u.count;b++)u.setXY(b,(h.getX(b)+.95)/1.9,h.getY(b)/3.45);let d=new Pt({map:sl(),transparent:!0,opacity:0,depthWrite:!1}),f=new O(l,d);f.position.z=.015;let g=new O(l,new Pt({color:525572}));g.position.z=.01,r||o.add(f,g);let x=new Be;x.position.set(-.95,0,.06);let m=new O(new Ce(1.9,2.5,.08),a);m.position.set(.95,1.25,0);let p=new O(new Pe(.95,.95,.08,24,1,!1,-Math.PI/2,Math.PI),a);p.rotation.x=-Math.PI/2,p.position.set(.95,2.5,0);let E=new O(new It(.1,.022,8,20),Lp);E.position.set(1.5,1.2,.07),x.add(m,p,E),o.add(x);let _=new Ae({color:9075300,roughness:.95});for(let b of[-1,1]){let L=new O(new Ce(.26,2.5,.3),_);L.position.set(b*1.08,1.25,.08),o.add(L)}let y=new O(new It(1.08,.14,8,24,Math.PI),_);y.position.set(0,2.5,.08),o.add(y);let P={type:i};for(let b of[m,p])b.userData.action=P;if(n){let b=new O(new it(1.7,.6),new Ae({map:lr([n],{taille:40,W:640,H:224}),roughness:.9}));b.position.set(0,3.95,.06),b.userData.action=P,o.add(b)}let w=Ld(t);return{groupe:o,action:P,battant:x,passage:f,ouverture:0,cible:0,arret:{x:s+w.x*2.4,z:e+w.z*2.4,yaw:t,pitch:.05},traversee:{x:s-w.x*1.2,z:e-w.z*1.2,yaw:t,pitch:.02},animer(b){this.ouverture+=(this.cible-this.ouverture)*Math.min(1,b*1.6),x.rotation.y=-this.ouverture*1.75,d.opacity=Math.min(1,this.ouverture*1.6)}}}function Fs(s,e,t,n=70){Bs??(Bs=ya());let i=new Float32Array(n*3),r=[],o=[],a=(u,h)=>{i[u*3]=s+(Math.random()-.5)*1.4,i[u*3+1]=e+Math.random()*.3,i[u*3+2]=t+(Math.random()-.5)*.5,r[u]=[(Math.random()-.5)*.25,.5+Math.random()*.9,.15+Math.random()*.25],o[u]=h?Math.random()*3:0};for(let u=0;u<n;u++)a(u,!0);let c=new Jt;c.setAttribute("position",new Ft(i,3));let l=new ns(c,new Hi({map:Bs,color:16752709,size:.07,transparent:!0,depthWrite:!1,blending:wi}));return l.userData.ignorerOmbre=!0,{objet:l,animer(u,h){for(let d=0;d<n;d++){if(o[d]+=u,o[d]>2.2+d%5*.3||i[d*3+1]>e+3.2){a(d,!1);continue}let f=r[d];i[d*3]+=(f[0]+Math.sin(h*3+d)*.12)*u,i[d*3+1]+=f[1]*u,i[d*3+2]+=f[2]*u}c.attributes.position.needsUpdate=!0}}}function zs(s,e=220){Bs??(Bs=ya());let t=new Float32Array(e*3),n=[];for(let o=0;o<e;o++)n.push([s.minX+Math.random()*(s.maxX-s.minX),s.minY+Math.random()*(s.maxY-s.minY),s.minZ+Math.random()*(s.maxZ-s.minZ),Math.random()*10]);let i=new Jt;i.setAttribute("position",new Ft(t,3));let r=new ns(i,new Hi({map:Bs,color:16770752,size:.035,transparent:!0,opacity:.45,depthWrite:!1,blending:wi}));return r.userData.ignorerOmbre=!0,{objet:r,animer(o,a){for(let c=0;c<e;c++){let[l,u,h,d]=n[c];t[c*3]=l+Math.sin(a*.13+d)*.35,t[c*3+1]=u+Math.sin(a*.09+d*2)*.25,t[c*3+2]=h+Math.cos(a*.11+d)*.35}i.attributes.position.needsUpdate=!0}}}function Gs(s,e,t,n,i,r){let o=[i];r&&o.push("\u2014 "+r);let a=new O(new it(1.3,.86),new Ae({map:lr(o,{W:512,H:340,taille:34}),roughness:.9}));return a.position.set(s,e,t),a.rotation.y=n,a.position.addScaledVector(Ld(n),.04),a}function fn(s=.25){Bs??(Bs=ya());let e=new ra(new ao({map:Bs,blending:wi,depthWrite:!1,transparent:!0}));return e.scale.setScalar(s),e.userData.base=s,e.userData.phase=Math.random()*10,e}function ks(s,e){for(let t of s){let n=t.userData.phase,i=1+.12*Math.sin(e*9+n)+.08*Math.sin(e*23+n*2);t.scale.set(t.userData.base*i,t.userData.base*i*1.25,1)}}var Gn={OR:Ip,FER:Lp};var Nn=(s,e,t)=>new H(s,e,t),cM=Nn(0,1,0);function lM(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");e.fillStyle="#2a2a2a",e.fillRect(0,0,128,128),e.lineWidth=2.2;for(let n=0;n<16;n++)for(let i=-1;i<17;i++){let r=i*8+(n%2?4:0),o=n*8+4,a=150+(n*7+i*13)%5*14;e.strokeStyle=`rgb(${a},${a},${a-6})`,e.beginPath(),e.ellipse(r,o,4.2,3.4,0,0,Math.PI*2),e.stroke()}let t=new xn(s);return t.wrapS=t.wrapT=dn,t.repeat.set(4,4),t.colorSpace=At,t.anisotropy=4,t}var fl=null;function uM(){return fl||(fl={acier:new Ae({color:12895944,metalness:.9,roughness:.3}),maille:new Ae({color:11842736,map:lM(),metalness:.75,roughness:.5}),tissu:new Ae({vertexColors:!0,roughness:.92}),cuir:new Ae({color:4861468,roughness:.8}),or:new Ae({color:13146940,metalness:.85,roughness:.35}),sombre:new Pt({color:723208})},fl)}var Ea=new Gt;function ht(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return Ea.position.set(e,t,n),Ea.rotation.set(i,r,o),Ea.scale.set(a,c,l),Ea.updateMatrix(),s.applyMatrix4(Ea.matrix),s}function yo(s,e,t,n,i=10){let r=e.clone().sub(s),o=r.length(),a=new Pe(n,t,o,i),c=new lt().compose(s.clone().add(e).multiplyScalar(.5),new mn().setFromUnitVectors(cM,r.normalize()),Nn(1,1,1));return a.applyMatrix4(c)}var pl=class{constructor(){this.p={}}ajouter(e,t,n){var r;let i=t.index?t.toNonIndexed():t;if(i.clearGroups(),e==="tissu"){let o=new Qe(n),a=i.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;i.setAttribute("color",new Ft(c,3))}for(let o of Object.keys(i.attributes))["position","normal","uv","color"].includes(o)||i.deleteAttribute(o);((r=this.p)[e]||(r[e]=[])).push(i)}vers(e){let t=uM();for(let[n,i]of Object.entries(this.p))e.add(new O(Cn(i),t[n]))}};function Dp(s,e){s.ajouter("maille",ht(new Oe(.128,16,12),e.x,e.y-.01,e.z,0,0,0,1,1.12,1)),s.ajouter("sombre",ht(new Oe(.1,14,10),e.x,e.y-.03,e.z-.085,0,0,0,.7,.85,.5))}var hM={heaume(s,e){s.ajouter("acier",ht(new Pe(.13,.142,.3,20),e.x,e.y,e.z)),s.ajouter("acier",ht(new Oe(.13,20,8,0,Math.PI*2,0,Math.PI/2),e.x,e.y+.15,e.z,0,0,0,1,.35,1)),s.ajouter("acier",ht(new Pe(.147,.147,.03,20),e.x,e.y-.135,e.z));for(let t of[-1,1])s.ajouter("sombre",ht(new Ce(.085,.016,.02),e.x+t*.055,e.y+.045,e.z-.134,0,t*.35,0));s.ajouter("acier",ht(new Ce(.026,.27,.016),e.x,e.y-.005,e.z-.14));for(let[t,n]of[[.05,-.04],[.075,-.04],[.1,-.04],[.05,-.075],[.075,-.075],[.1,-.075]])s.ajouter("sombre",ht(new Oe(.008,5,4),e.x+t,e.y+n,e.z-Math.sqrt(.139**2-t*t)));return .195},bec(s,e,t){let n=[[.13,-.12],[.136,0],[.125,.08],[.09,.15],[.04,.19],[.001,.205]].map(([i,r])=>new ve(i,r));s.ajouter("acier",ht(new Ui(n,20),e.x,e.y,e.z)),s.ajouter("acier",ht(new Xt(.105,.17,16),e.x,e.y-.01,e.z-.15,-Math.PI/2,0,0,1,1,.85));for(let i of[-1,1])s.ajouter("sombre",ht(new Ce(.05,.014,.05),e.x+i*.042,e.y+.04,e.z-.115,0,0,-i*.5)),s.ajouter("or",ht(new Oe(.016,8,6),e.x+i*.133,e.y,e.z-.02));for(let[i,r]of[[0,-.07],[.03,-.065],[-.03,-.065]])s.ajouter("sombre",ht(new Oe(.007,5,4),e.x+i,e.y+r,e.z-.15));return s.ajouter("maille",ht(new Pe(.128,.2*t,.17,18),e.x,e.y-.2,e.z,0,0,0,1,1,.85)),.205},conique(s,e){return Dp(s,e),s.ajouter("acier",ht(new Xt(.14,.22,20),e.x,e.y+.15,e.z)),s.ajouter("acier",ht(new Pe(.144,.144,.035,20),e.x,e.y+.045,e.z)),s.ajouter("acier",ht(new Ce(.03,.17,.016),e.x,e.y-.035,e.z-.143)),.26},chapel(s,e){return Dp(s,e),s.ajouter("acier",ht(new Oe(.138,20,8,0,Math.PI*2,0,Math.PI/2),e.x,e.y+.045,e.z,0,0,0,1,.92,1)),s.ajouter("acier",ht(new Pe(.145,.25,.045,24),e.x,e.y+.03,e.z)),s.ajouter("acier",ht(new Ce(.014,.03,.24),e.x,e.y+.17,e.z)),.18},barbute(s,e){let t=[[.136,-.17],[.143,-.05],[.14,.05],[.12,.13],[.07,.18],[.001,.195]].map(([n,i])=>new ve(n,i));return s.ajouter("acier",ht(new Ui(t,20),e.x,e.y,e.z)),s.ajouter("sombre",ht(new Ce(.05,.15,.03),e.x,e.y-.075,e.z-.132)),s.ajouter("sombre",ht(new Ce(.15,.045,.03),e.x,e.y+.02,e.z-.126)),s.ajouter("acier",ht(new Ce(.014,.035,.2),e.x,e.y+.19,e.z)),.2},salade(s,e){let t=[[.132,-.06],[.142,.03],[.122,.12],[.06,.17],[.001,.18]].map(([n,i])=>new ve(n,i));return s.ajouter("acier",ht(new Ui(t,20),e.x,e.y,e.z)),s.ajouter("acier",ht(new Ce(.24,.018,.17),e.x,e.y-.09,e.z+.15,-.55,0,0)),s.ajouter("sombre",ht(new Ce(.17,.018,.03),e.x,e.y+.025,e.z-.128)),s.ajouter("sombre",ht(new Oe(.1,12,8),e.x,e.y-.03,e.z-.02,0,0,0,1,.8,1)),s.ajouter("acier",ht(new Pe(.125,.16,.16,16,1,!1,Math.PI/2,Math.PI),e.x,e.y-.13,e.z)),s.ajouter("or",ht(new Oe(.014,8,6),e.x,e.y-.07,e.z-.14)),.18}},dM={couronne(s,e,t){s.ajouter("or",ht(new Pe(.135,.138,.05,20),e.x,e.y+t-.045,e.z));for(let n=0;n<8;n++){let i=n/8*Math.PI*2;s.ajouter("or",ht(new Xt(.022,.07,6),e.x+Math.sin(i)*.13,e.y+t+.01,e.z+Math.cos(i)*.13)),s.ajouter("or",ht(new Oe(.012,6,4),e.x+Math.sin(i)*.13,e.y+t+.05,e.z+Math.cos(i)*.13))}},plumet(s,e,t,n){for(let i=-2;i<=2;i++)s.ajouter("tissu",ht(new Xt(.028,.32,6),e.x+i*.02,e.y+t+.12,e.z+.06,.45+Math.abs(i)*.08,0,-i*.18,1,1,.6),n);s.ajouter("or",ht(new Pe(.02,.026,.05,8),e.x,e.y+t,e.z+.02))},ailes(s,e,t,n){for(let i of[-1,1])s.ajouter("tissu",ht(new Oe(1,12,8),e.x+i*.07,e.y+t+.07,e.z+.02,0,0,i*.35,.012,.14,.11),n)},cornes(s,e,t,n){for(let i of[-1,1])s.ajouter("tissu",ht(new It(.11,.019,6,14,Math.PI*.5),e.x+i*.245,e.y+t-.09,e.z,0,i<0?Math.PI:0,Math.PI/2),n),s.ajouter("tissu",ht(new Xt(.019,.05,6),e.x+i*.245,e.y+t+.04,e.z),n)},boule(s,e,t){s.ajouter("acier",ht(new Pe(.012,.018,.06,6),e.x,e.y+t+.02,e.z)),s.ajouter("or",ht(new Oe(.035,12,8),e.x,e.y+t+.07,e.z))}},fM={table:s=>[Nn(s*.3,.9,-.3),Nn(s*.17,.93,-.6)],cuisse:s=>[Nn(s*.3,.82,0),Nn(s*.2,.71,-.26)],croise:s=>[Nn(s*.27,.87+(s>0?.01:0),-.06),Nn(-s*.06,.93+(s>0?.04:0),-.17)],coupe:s=>[Nn(s*.33,.98,-.22),Nn(s*.27,1.25,-.36)]},pM={table:{penche:-.15,g:"table",d:"table"},adosse:{penche:.1,g:"cuisse",d:"cuisse"},croise:{penche:.02,g:"croise",d:"croise"},coupe:{penche:-.12,g:"table",d:"coupe"},poing:{penche:-.05,g:"table",d:"cuisse"}};function Hp({couleur:s,couleur2:e=s,motif:t="uni",casque:n="heaume",cimier:i=null,couleurCimier:r=e,pose:o="table",carrure:a=1,phase:c=0}){let l=new Be,u=a,h=pM[o],d=new pl;for(let U of[-1,1]){let z=Nn(U*.11,.6,.04),G=Nn(U*.13,.6,-.4),ee=Nn(U*.14,.1,-.44);d.ajouter("maille",yo(z,G,.082,.07,10)),d.ajouter("acier",ht(new Oe(.066,10,8),G.x,G.y+.01,G.z-.01)),d.ajouter("acier",yo(G,ee,.057,.047,10)),d.ajouter("acier",ht(new Ce(.1,.07,.25),U*.14,.035,-.5)),d.ajouter("tissu",ht(new Ce(.2,.03,.42),U*.11,.69,-.15),t==="parti"&&U>0?e:s)}d.ajouter("tissu",ht(new Ce(.2,.3,.025),0,.53,-.37),s),d.vers(l);let f=new Be;f.position.set(0,.6,.04),f.rotation.x=h.penche,l.add(f),f.updateMatrix();let g=f.matrix.clone().invert(),x=U=>U.clone().applyMatrix4(g),m=new pl,p=.185*u,E=.21*u,_=.02,y=.58,P=.64,w=U=>p+(E-p)*(U-_)/(y-_),b=(U,z,G,ee,B,K=0)=>m.ajouter("tissu",ht(new Pe(w(z)+K,w(U)+K,z-U,20,1,!1,G,ee),0,(U+z)/2,0,0,0,0,1,1,P),B);t==="parti"?(b(_,y,0,Math.PI,e),b(_,y,Math.PI,Math.PI,s)):b(_,y,0,Math.PI*2,s);let L=.006;t==="croix"&&(b(.16,.54,Math.PI-.2,.4,e,L),b(.34,.41,Math.PI-.8,1.6,e,L)),t==="fasce"&&b(.27,.39,0,Math.PI*2,e,L),t==="pal"&&b(_,y,Math.PI-.32,.64,e,L),m.ajouter("cuir",ht(new Pe(w(.14)+.012,w(.1)+.012,.05,20),0,.12,0,0,0,0,1,1,P)),m.ajouter("or",ht(new Ce(.05,.045,.015),0,.12,-(w(.12)+.012)*P-.006)),m.ajouter("maille",ht(new Pe(.085,.215*u,.13,18),0,.6,0,0,0,0,1,1,.78)),m.ajouter("maille",ht(new Pe(.072,.08,.12,12),0,.68,0));for(let U of[-1,1])m.ajouter("acier",ht(new Oe(.1,14,8,0,Math.PI*2,0,Math.PI/2),U*.205*u,.5,0,0,0,U*.25,1.1,.85,1)),m.ajouter("acier",ht(new Pe(.104,.112,.045,14),U*.21*u,.475,0,0,0,U*.25,1.1,1,1));for(let U of[-1,1]){let[z,G]=fM[U<0?h.g:h.d](U),ee=Nn(U*.21*u,.47,0),B=x(z),K=x(G);m.ajouter("maille",yo(ee,B,.058,.052,10)),m.ajouter("acier",ht(new Oe(.06,10,8),B.x,B.y,B.z)),m.ajouter("acier",yo(B,K,.05,.043,10));let N=K.clone().sub(B).normalize();m.ajouter("acier",yo(K.clone().addScaledVector(N,-.01),K.clone().addScaledVector(N,.035),.056,.058,10));let W=K.clone().addScaledVector(N,.115);if(m.ajouter("acier",yo(K,W,.046,.04,8)),m.ajouter("acier",ht(new Oe(.04,8,6),W.x,W.y,W.z)),(U<0?h.g:h.d)==="coupe"){let Z=W.clone().add(Nn(0,.02,0));m.ajouter("or",ht(new Pe(.008,.008,.07,6),Z.x,Z.y+.02,Z.z)),m.ajouter("or",ht(new Pe(.03,.03,.008,12),Z.x,Z.y-.015,Z.z)),m.ajouter("or",ht(new Pe(.048,.026,.08,14),Z.x,Z.y+.09,Z.z))}}let T=Nn(0,.81,0),v=hM[n](m,T,u);i&&dM[i](m,T,v,r),m.vers(f);let C=h.penche;return{groupe:l,animer(U){f.rotation.x=C+.012*Math.sin(U*1.25+c),f.rotation.y=.05*Math.sin(U*.23+c*2.1)+.025*Math.sin(U*.61+c),f.rotation.z=.015*Math.sin(U*.37+c*1.3),f.scale.set(1+.006*Math.sin(U*1.25+c),1,1+.01*Math.sin(U*1.25+c))}}}var pn={gueules:9313051,azur:2047866,sinople:3104050,sable:1973017,or:12095535,argent:14210248,pourpre:5909077,tanne:10115618};var Qt=9,kt=7,Vs=6.5,Up={textures:["mur","sol","bois","bois-sombre","cuir"],modeles:{bouclier:"modeles/kite_shield/modele.json",coupes:"modeles/brass_goblets/modele.json"}};function Np({decor:s=[],res:e}){let t=new Be,n=[],i=q=>(t.add(q),q),r=(q,ge,Q,he,Ee,ke,Ie,et=0)=>{let tt=new O(new Ce(q,ge,Q),he);return tt.position.set(Ee,ke,Ie),tt.rotation.y=et,i(tt)},o=(q,ge,Q=13221294)=>e.materiau("mur",q,ge,{color:Q,roughness:.95,relief:1.4}),a=e.materiau("bois",1,1,{color:10121810,roughness:.8}),c=e.materiau("bois-sombre",1,1,{color:7227958,roughness:.75}),l=Gn.FER;i(new Ni(16771535,2761241,.85));let u=i(new zn(16769724,38,14,.8,.95,1.2));u.position.set(0,6.2,.8),u.target.position.set(0,.8,-.3),i(u.target),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.bias=-4e-4,u.shadow.normalBias=.02,u.shadow.camera.near=1,u.shadow.camera.far=12;let h=i(new cn(16751180,52,17,1.5));h.position.set(0,.9,-kt+1.1),h.castShadow=!0,h.shadow.mapSize.set(512,512),h.shadow.bias=-.002,h.shadow.normalBias=.03,h.shadow.camera.near=.3,h.shadow.camera.far=16;let d=[],f=(q,ge,Q)=>{let he=i(new cn(16763016,16,11,1.5));he.position.set(q,ge,Q),d.push(he)},g=new O(new it(2*Qt,2*kt),e.materiau("sol",2*Qt/3.2,2*kt/3.2,{color:9735040,roughness:1,relief:.8}));g.rotation.x=-Math.PI/2,g.userData.sol=!0,i(g);let x=(q,ge,Q,he)=>{let Ee=new O(new it(q,Vs),o(q/3.4,Vs/3.4));Ee.position.set(ge,Vs/2,Q),Ee.rotation.y=he,Ee.userData.mur=!0,i(Ee)};x(2*Qt,0,-kt,0),x(2*Qt,0,kt,Math.PI),x(2*kt,-Qt,0,Math.PI/2),x(2*kt,Qt,0,-Math.PI/2);let m=new O(new it(2*Qt,2*kt),e.materiau("bois-sombre",4,3,{color:3811356}));m.rotation.x=Math.PI/2,m.position.y=Vs,m.userData.mur=!0,i(m);let p=e.materiau("bois",1,4,{color:5914672});for(let q=-Qt+1.5;q<Qt;q+=3)r(.4,.5,2*kt,p,q,Vs-.25,0);let E=o(.25,1.1,13482398);for(let q of[-7.55,-2.45,2.45,7.55])r(.6,3.4,.32,E,q,1.7,-kt+.16),r(.82,.24,.46,E,q,3.52,-kt+.23);for(let q of[-5,5]){let ge=new Dt;ge.moveTo(-2.25,0),ge.lineTo(2.25,0),ge.lineTo(2.25,3.4),ge.absarc(0,3.4,2.25,0,Math.PI,!1),ge.lineTo(-2.25,0);let Q=new O(new Sn(ge,24),o(1/3.4,1/3.4,9272425));Q.position.set(q,0,-kt+.01),i(Q);let he=new Dt;he.absarc(0,0,2.6,0,Math.PI,!1),he.lineTo(-2.25,0),he.absarc(0,0,2.25,Math.PI,0,!0),he.lineTo(2.6,0);let Ee=new O(new an(he,{depth:.3,bevelEnabled:!1,curveSegments:24}),o(1/1.6,1/1.6,13482398));Ee.position.set(q,3.4,-kt),i(Ee)}let _=-kt;r(.6,2.1,.85,o(.2,.7,12890262),-1.75,1.05,_+.42),r(.6,2.1,.85,o(.2,.7,12890262),1.75,1.05,_+.42);let y=new O(new it(2.9,2.1),new Ae({color:1708299,roughness:1}));y.position.set(0,1.05,_+.02),i(y),r(4.6,.55,.95,c,0,2.375,_+.47),r(4.9,.1,1.12,c,0,2.7,_+.56),r(4,Vs-2.75,.6,o(1.2,1.1,13219226),0,2.75+(Vs-2.75)/2,_+.3),r(3.4,.08,1.5,o(1,.45,9206892),0,.04,_+1);for(let q of[-.45,0,.45]){let ge=new O(new Pe(.1,.11,1,8),c);ge.rotation.z=Math.PI/2,ge.rotation.y=q*.6,ge.position.set(q*.3,.2+Math.abs(q)*.05,_+.6),i(ge)}for(let q of[-.7,.7])r(.05,.45,.6,l,q,.25,_+.6);for(let[q,ge,Q]of[[0,1.2,.55],[-.45,.85,.45],[.45,.9,.45],[.15,.6,.9],[-.2,.5,.8]]){let he=fn(ge);he.position.set(q,Q,_+.6),i(he),n.push(he)}let P=new Ae({color:15786690,roughness:.6,emissive:2759176}),w=(q,ge,Q,he=.22)=>{let Ee=new O(new Pe(.03,.07,.12,10),l);Ee.position.set(q,ge+.06,Q),i(Ee);let ke=new O(new Pe(.035,.035,he,10),P);ke.position.set(q,ge+.12+he/2,Q),i(ke);let Ie=fn(.22);Ie.position.set(q,ge+.12+he+.07,Q),i(Ie),n.push(Ie)};for(let q of[-2.1,-1.6,2])w(q,2.75,_+.6,.18+Math.abs(q)*.03);let b=(q,ge,Q,he)=>{let Ee=new Be;Ee.position.set(q,ge,Q),Ee.rotation.y=he;let ke=new O(new Ce(.06,.06,.42),l);ke.position.set(0,-.25,.2),Ee.add(ke);let Ie=new O(new Pe(.03,.03,.4,6),l);Ie.position.set(0,-.1,.42),Ee.add(Ie);for(let ae=0;ae<7;ae++){let R=ae/7*Math.PI*2,X=new O(new Pe(.012,.012,.5,4),l);X.position.set(Math.cos(R)*.12,.3,.42+Math.sin(R)*.12),X.rotation.set(Math.sin(R)*.28,0,-Math.cos(R)*.28),Ee.add(X)}let et=new O(new It(.2,.015,6,20),l);et.rotation.x=Math.PI/2,et.position.set(0,.52,.42),Ee.add(et);let tt=new O(new Oe(.1,8,6),new Pt({color:16747050}));tt.position.set(0,.22,.42),Ee.add(tt);let mt=fn(.75);mt.position.set(0,.5,.42),Ee.add(mt),n.push(mt);let V=fn(.45);V.position.set(.03,.72,.42),Ee.add(V),n.push(V),i(Ee);let ze=new H(Math.sin(he),0,Math.cos(he));f(q+ze.x*.6,ge+.5,Q+ze.z*.6)};b(-7.55,3,-kt+.32,0),b(7.55,3,-kt+.32,0),b(-5,3.1,kt,Math.PI),b(5,3.1,kt,Math.PI);for(let q of[-1,1]){let ge=q*3.25,Q=-kt+.85,he=new O(new Pe(.03,.03,1.55,6),l);he.position.set(ge,.78,Q),i(he);for(let Ee=0;Ee<3;Ee++){let ke=Ee/3*Math.PI*2,Ie=new O(new Ce(.04,.04,.4),l);Ie.position.set(ge+Math.cos(ke)*.15,.08,Q+Math.sin(ke)*.15),Ie.rotation.y=-ke+Math.PI/2,i(Ie)}r(.7,.04,.05,l,ge,1.55,Q);for(let Ee of[-.3,-.1,.1,.3])w(ge+Ee,1.55,Q,.2+Math.abs(Ee)*.2)}let L=e.materiau("bois",.2,2,{color:8018496}),T=new Ae({color:12106944,metalness:.85,roughness:.35});r(.12,.1,1.9,c,-Qt+.12,2.5,-5.4),r(.12,.1,1.9,c,-Qt+.12,.45,-5.4),[-6.1,-5.65,-5.2,-4.75].forEach((q,ge)=>{let Q=new O(new Pe(.025,.025,2.9,6),L);if(Q.position.set(-Qt+.26,1.5,q),i(Q),ge%2){let Ee=new O(new Ce(.02,.3,.26),T);Ee.position.set(-Qt+.26,2.75,q+.12),i(Ee)}let he=new O(new Xt(.05,.35,4),T);he.position.set(-Qt+.26,3.12,q),i(he)});let v=up(0),C=(q,ge,Q,he)=>{let Ee=new O(new it(1.1,2.75),new Ae({map:v,roughness:.95,transparent:!0,alphaTest:.5,side:un}));if(Ee.position.set(q,3.9,ge),Ee.rotation.y=Q,Ee.position.addScaledVector(new H(Math.sin(Q),0,Math.cos(Q)),.05),i(Ee),he){let ke=e.modele("bouclier",.95);ke&&(ke.position.set(q,3.25,ge),ke.rotation.y=Q,ke.position.addScaledVector(new H(Math.sin(Q),0,Math.cos(Q)),.16),i(ke))}};C(Qt,-5.6,-Math.PI/2,!0),C(7.2,kt,Math.PI,!0),C(-7,kt,Math.PI,!1);let U=3,z=.84,G=e.materiau("cuir",2,2,{color:15251850,roughness:.7,relief:.8}),ee=new O(new Pe(U,U,.08,96),[c,G,c]);ee.position.y=z,ee.userData.sol=!0,i(ee);let B=new O(new Pe(U+.03,U-.05,.16,96,1,!0),c);B.position.y=z-.1,i(B);let K=new Ae({color:3810324,roughness:.9}),N=new Ae({color:9073752,metalness:.7,roughness:.4}),W=[];for(let q=0;q<8;q++){let ge=q/8*Math.PI*2+Math.PI/8,Q=new O(new Ce(.018,.006,U-.4),K);Q.position.set(Math.sin(ge)*(U/2+.2),z+.042,Math.cos(ge)*(U/2+.2)),Q.rotation.y=ge,i(Q);for(let he=.5;he<U-.1;he+=.22)W.push([Math.sin(ge)*he,Math.cos(ge)*he])}for(let q=0;q<120;q++){let ge=q/120*Math.PI*2;W.push([Math.sin(ge)*(U-.08),Math.cos(ge)*(U-.08)])}let Z=new O(new Ce(.62,.01,.62),new Ae({color:7033398,metalness:.5,roughness:.5}));Z.position.y=z+.045,Z.rotation.y=Math.PI/4,i(Z);for(let q=0;q<4;q++){let ge=q/4*Math.PI*2;W.push([Math.sin(ge)*.4,Math.cos(ge)*.4])}let ue=new Oe(.014,6,4),Me=new co(ue,N,W.length),Ge=new lt;W.forEach(([q,ge],Q)=>{Ge.makeTranslation(q,z+.045,ge),Me.setMatrixAt(Q,Ge)}),i(Me);for(let q=0;q<6;q++){let ge=q/6*Math.PI*2;r(.18,z-.08,.18,c,Math.sin(ge)*2.1,(z-.08)/2,Math.cos(ge)*2.1);let Q=ge+Math.PI/6,he=Math.sin(Q)*1.82,Ee=Math.cos(Q)*1.82;r(.1,.12,2.1,c,he,.18,Ee,Q+Math.PI/2)}let ie=e.modele("coupes",.22);ie&&(ie.position.set(.55,z+.04,.35),i(ie));let de=e.materiau("bois",1,1,{color:10120780,roughness:.8}),Ue=(q,ge)=>{let Q=new Dt;return Q.moveTo(-q/2,0),Q.lineTo(q/2,0),Q.lineTo(0,ge),Q.closePath(),new an(Q,{depth:.08,bevelEnabled:!1})},me=U+.6;for(let q=0;q<12;q++){if(q===6)continue;let ge=q===0,Q=q/12*Math.PI*2+Math.PI,he=new Be;he.position.set(Math.sin(Q)*me,0,Math.cos(Q)*me),he.rotation.y=Q;let Ee=ge?.78:.66,ke=ge?1.75:1.3,Ie=.5,et=(mt,V,ze,ae,R,X)=>{let J=new O(new Ce(mt,V,ze),de);J.position.set(ae,R,X),he.add(J)};et(Ee,.07,.58,0,Ie,0),et(Ee-.08,ke,.06,0,Ie+ke/2,.27);for(let mt of[-1,1]){et(.08,Ie+ke+.05,.08,mt*Ee/2,(Ie+ke+.05)/2,.27),et(.07,Ie,.07,mt*(Ee/2-.03),Ie/2,-.25),et(.06,.06,.55,mt*Ee/2,Ie+.3,0),et(.06,.3,.06,mt*Ee/2,Ie+.15,-.25);let V=new O(new Xt(.06,.14,4),de);V.position.set(mt*Ee/2,Ie+ke+.12,.27),V.rotation.y=Math.PI/4,he.add(V)}let tt=new O(Ue(Ee+.04,ge?.42:.3),de);if(tt.position.set(0,Ie+ke,.23),he.add(tt),ge){let mt=new O(Ue(.4,.22),de);mt.position.set(0,Ie+ke+.38,.23),he.add(mt);for(let V of[-1,1]){let ze=new O(new Ce(.05,ke-.2,.02),Gn.OR);ze.position.set(V*.22,Ie+ke/2,.235),he.add(ze)}}i(he)}let qe={0:{couleur:pn.gueules,couleur2:pn.or,motif:"croix",casque:"heaume",cimier:"couronne",pose:"table",carrure:1.08},1:{couleur:pn.azur,couleur2:pn.argent,motif:"parti",casque:"bec",cimier:"plumet",couleurCimier:15525592,pose:"croise",carrure:1},2:{couleur:pn.sinople,couleur2:pn.or,motif:"fasce",casque:"conique",pose:"table",carrure:.95},3:{couleur:pn.tanne,couleur2:pn.sable,motif:"pal",casque:"chapel",pose:"adosse",carrure:1.12},4:{couleur:pn.pourpre,couleur2:pn.argent,motif:"croix",casque:"barbute",cimier:"boule",pose:"coupe",carrure:.98},5:{couleur:pn.sable,couleur2:pn.or,motif:"parti",casque:"salade",pose:"table",carrure:1.02},7:{couleur:pn.argent,couleur2:pn.gueules,motif:"croix",casque:"heaume",cimier:"cornes",couleurCimier:15129796,pose:"poing",carrure:1.1},8:{couleur:pn.sinople,couleur2:pn.argent,motif:"fasce",casque:"bec",pose:"table",carrure:.94},9:{couleur:pn.azur,couleur2:pn.or,motif:"croix",casque:"conique",cimier:"ailes",couleurCimier:pn.or,pose:"adosse",carrure:1},10:{couleur:11887914,casque:"barbute",cimier:"plumet",couleurCimier:pn.gueules,pose:"croise",carrure:1.05},11:{couleur:pn.gueules,couleur2:pn.azur,motif:"parti",casque:"chapel",pose:"table",carrure:.97}},nt=[];for(let[q,ge]of Object.entries(qe)){let Q=q/12*Math.PI*2+Math.PI,he=Hp({...ge,phase:q*1.7});he.groupe.position.set(Math.sin(Q)*me,0,Math.cos(Q)*me),he.groupe.rotation.y=Q,i(he.groupe),nt.push(he)}let Je=new O(new it(1.1,1.9),new Pt({map:pp()}));Je.position.set(-Qt+.03,2.6,4.6),Je.rotation.y=Math.PI/2,i(Je);let ft=new O(new pi(.55,24,0,Math.PI),new Pt({color:11739677}));ft.position.set(-Qt+.03,3.55,4.6),ft.rotation.y=Math.PI/2,i(ft),i(new cn(16763034,4,4,2)).position.set(-Qt+.8,2.6,4.6);let Te=new Be;Te.position.set(-7.2,0,4.6),Te.rotation.y=-Math.PI/2;let D=(q,ge,Q,he,Ee,ke,Ie=c)=>{let et=new O(new Ce(q,ge,Q),Ie);return et.position.set(he,Ee,ke),Te.add(et),et};D(.12,1.05,.12,0,.525,0),D(.6,.08,.1,0,.04,0),D(.1,.08,.6,0,.04,0);let We=D(.72,.04,.5,0,1.12,.02);We.rotation.x=.42;let fe=new Be;fe.position.set(0,1.16,.03),fe.rotation.x=.42,Te.add(fe);let Fe=new O(new Ce(.62,.025,.44),new Ae({color:5902354,roughness:.7}));fe.add(Fe);let Ne=new O(new Ce(.58,.035,.4),[P,P,new Ae({map:mp(),roughness:.9}),P,P,P]);Ne.position.y=.028,fe.add(Ne);let De=new O(new Xt(.02,.32,4),new Ae({color:15262420,roughness:.9}));De.position.set(.3,.07,.12),De.rotation.set(Math.PI/2,0,.9),fe.add(De),i(Te);let Re=new H(-7.2,0,4.6);w(Re.x+.05,1.05,Re.z-.42,.2);let A={type:"livre"};for(let q of[Fe,Ne,We])q.userData.action=A;let M={},Y=[[1,-5,-kt,0],[4,5,-kt,0],[5,-Qt,-2.2,Math.PI/2],[2,-Qt,1.2,Math.PI/2],[6,Qt,-3,-Math.PI/2],[3,Qt,3,-Math.PI/2],[7,-2.6,kt,Math.PI]];for(let[q,ge,Q,he]of Y){let Ee=Os(q,ge,Q,he);i(Ee.groupe),M[q]=Ee}let se=hr(Qt,0,-Math.PI/2);i(se.groupe);let oe=[[Qt,1.9,5.4,-Math.PI/2],[2.2,1.9,kt,Math.PI]];s.slice(0,oe.length).forEach((q,ge)=>{let[Q,he,Ee,ke]=oe[ge];i(Gs(Q,he,Ee,ke,q.replique,q.personnage))});let le=Fs(0,.5,_+.6,70);i(le.objet);let je=zs({minX:-Qt+1,maxX:Qt-1,minY:.4,maxY:Vs-1,minZ:-kt+1,maxZ:kt-1},220);i(je.objet),t.traverse(q=>{if(!q.isMesh||q.userData.ignorerOmbre)return;q.receiveShadow=!0;let ge=[].concat(q.material).every(Q=>Q.isMeshBasicMaterial);q.castShadow=!q.userData.mur&&!q.userData.sol&&!ge&&q!==m}),g.castShadow=!1;let Le=0;return{groupe:t,cases:M,porte:se,sol:g,lumieresOmbre:{fortes:[h],legeres:[u]},limites:{minX:-Qt+.8,maxX:Qt-.8,minZ:-kt+.8,maxZ:kt-.8},obstacles:[{x:0,z:0,r:me+.5},{x:0,z:-kt+.9,r:1.6},{x:-7.2,z:4.6,r:.7},{x:-3.25,z:-kt+.85,r:.45},{x:3.25,z:-kt+.85,r:.45}],depart:{x:0,z:5.5,yaw:0,pitch:.02},vueLivre:{x:-8.15,z:4.6,yaw:-Math.PI/2,pitch:-.42},brouillard:919813,animer(q){let ge=Math.min(.05,Math.max(0,q-Le));Le=q,ks(n,q);for(let Q of nt)Q.animer(q);le.animer(ge,q),je.animer(ge,q),h.intensity=52+10*Math.sin(q*11.7)+6*Math.sin(q*5.3),d.forEach((Q,he)=>{Q.intensity=16+2.5*Math.sin(q*(8+he)+he*2)+1.5*Math.sin(q*19+he)})}}}var Pn=(s,e,t)=>new H(s,e,t),gM=Pn(0,1,0),ml=null;function xM(){return ml||(ml={tissu:new Ae({vertexColors:!0,roughness:.92}),peau:new Ae({vertexColors:!0,roughness:.62}),or:new Ae({color:13146940,metalness:.85,roughness:.35}),etain:new Ae({color:8158071,metalness:.75,roughness:.5}),oeil:new Ae({color:1840144,roughness:.3})},ml)}var va=new Gt;function xt(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return va.position.set(e,t,n),va.rotation.set(i,r,o),va.scale.set(a,c,l),va.updateMatrix(),s.applyMatrix4(va.matrix),s}function Ma(s,e,t,n,i=10){let r=e.clone().sub(s),o=r.length(),a=new Pe(n,t,o,i),c=new lt().compose(s.clone().add(e).multiplyScalar(.5),new mn().setFromUnitVectors(gM,r.normalize()),Pn(1,1,1));return a.applyMatrix4(c)}var Ta=class{constructor(){this.p={}}ajouter(e,t,n){var r;let i=t.index?t.toNonIndexed():t;if(i.clearGroups(),e==="tissu"||e==="peau"){let o=new Qe(n),a=i.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;i.setAttribute("color",new Ft(c,3))}for(let o of Object.keys(i.attributes))["position","normal","uv","color"].includes(o)||i.deleteAttribute(o);((r=this.p)[e]||(r[e]=[])).push(i)}vers(e){let t=xM();for(let[n,i]of Object.entries(this.p))e.add(new O(Cn(i),t[n]))}},yM={table:(s,e)=>[Pn(s*.27,e+.3,-.26),Pn(s*.15,e+.33,-.52)],cuisse:(s,e)=>[Pn(s*.27,e+.22,0),Pn(s*.17,e+.12,-.24)],croise:(s,e)=>[Pn(s*.25,e+.27,-.08),Pn(-s*.05,e+.33+(s>0?.03:0),-.2)],coupe:(s,e)=>[Pn(s*.3,e+.36,-.2),Pn(s*.24,e+.62,-.32)],pain:(s,e)=>[Pn(s*.25,e+.32,-.22),Pn(s*.08,e+.4,-.45)]};function _o({robe:s,garniture:e=12095535,manteau:t=null,peau:n=14198920,cheveux:i=3810326,coiffure:r="court",barbe:o=null,couronne:a=null,jupe:c=!1,gauche:l="table",droit:u="table",penche:h=-.08,carrure:d=1,assise:f=.56,phase:g=0,regard:x=0}){let m=new Be,p=d,E=f,_=new Ta;if(c)_.ajouter("tissu",xt(new Ce(.4,.16,.5),0,E+.03,-.17),s),_.ajouter("tissu",xt(new Pe(.2,.25,E+.03,16,1,!1,Math.PI/2,Math.PI),0,(E+.03)/2,-.38,0,0,0,1.05,1,.55),s),_.ajouter("tissu",xt(new Ce(.46,.035,.08),0,.02,-.46),e);else{for(let N of[-1,1]){let W=Pn(N*.1,E,.03),Z=Pn(N*.12,E,-.4),ue=Pn(N*.13,.09,-.44);_.ajouter("tissu",Ma(W,Z,.075,.062,10),2892830),_.ajouter("tissu",Ma(Z,ue,.055,.045,10),2892830),_.ajouter("tissu",xt(new Ce(.095,.08,.23),N*.13,.04,-.49),2759184),_.ajouter("tissu",xt(new Ce(.2,.035,.44),N*.1,E+.08,-.15),s)}_.ajouter("tissu",xt(new Ce(.36,.26,.025),0,E-.06,-.37),s),_.ajouter("tissu",xt(new Ce(.37,.03,.03),0,E-.19,-.37),e)}_.vers(m);let y=new Be;y.position.set(0,E,.03),y.rotation.x=h,m.add(y),y.updateMatrix();let P=y.matrix.clone().invert(),w=N=>N.clone().applyMatrix4(P),b=new Ta,L=(c?.14:.165)*p,T=(c?.165:.2)*p,v=0,C=.5,U=.66,z=N=>L+(T-L)*(N-v)/(C-v);b.ajouter("tissu",xt(new Pe(T,L,C-v,20),0,(v+C)/2,0,0,0,0,1,1,U),s),b.ajouter("tissu",xt(new Oe(T,20,10,0,Math.PI*2,0,Math.PI/2),0,C,0,0,0,0,1,.45,U),s),b.ajouter("tissu",xt(new It(.075,.016,6,18),0,C+.065,0,Math.PI/2,0,0,1,.85,1),e),b.ajouter("tissu",xt(new Pe(z(.1)+.01,z(.06)+.01,.045,20),0,.08,0,0,0,0,1,1,U),c?e:3810326),c||b.ajouter("or",xt(new Ce(.045,.04,.012),0,.08,-(z(.08)+.01)*U-.005)),c&&b.ajouter("tissu",xt(new Ce(.035,.32,.01),0,.3,-z(.3)*U-.003),e),t&&(b.ajouter("tissu",xt(new Pe(T+.035,T+.08,.58,18,1,!0,-Math.PI/2-.25,Math.PI+.5),0,.27,.01,0,0,0,1,1,.8),t),b.ajouter("or",xt(new Oe(.022,8,6),-.1,C+.03,-.1)),b.ajouter("or",xt(new Oe(.022,8,6),.1,C+.03,-.1)));for(let N of[-1,1]){let W=N<0?l:u,[Z,ue]=yM[W](N,E),Me=Pn(N*(T+.02),C-.04,0),Ge=w(Z),ie=w(ue);b.ajouter("tissu",Ma(Me,Ge,.058,.05,10),s),b.ajouter("tissu",xt(new Oe(.052,10,8),Ge.x,Ge.y,Ge.z),s),b.ajouter("tissu",Ma(Ge,ie,.05,c?.055:.044,10),s),b.ajouter("tissu",Ma(ie.clone().lerp(Ge,.12),ie,.05,.05,10),e);let de=ie.clone().sub(Ge).normalize(),Ue=ie.clone().addScaledVector(de,.06);if(b.ajouter("peau",xt(new Oe(.04,10,8),Ue.x,Ue.y,Ue.z,0,0,0,.9,.65,1.25),n),W==="coupe"){let me=Ue.clone().add(Pn(0,.01,0));b.ajouter("etain",xt(new Pe(.008,.008,.07,6),me.x,me.y+.02,me.z)),b.ajouter("etain",xt(new Pe(.028,.028,.008,12),me.x,me.y-.015,me.z)),b.ajouter("etain",xt(new Pe(.042,.024,.08,14),me.x,me.y+.09,me.z))}W==="pain"&&b.ajouter("tissu",xt(new Oe(.05,10,8),Ue.x,Ue.y+.03,Ue.z-.02,0,0,0,1.3,.6,.8),11037234)}b.ajouter("peau",xt(new Pe(.045,.052,.13,12),0,C+.1,0),n),b.vers(y);let G=new Be,ee=C+.25;G.position.set(0,ee-.08,0),y.add(G);let B=new Ta,K=.08;B.ajouter("peau",xt(new Oe(.1,20,16),0,K,0,0,0,0,.86,1.12,.98),n),B.ajouter("peau",xt(new Oe(.03,8,6),0,K-.015,-.098,0,0,0,.7,1.1,.9),n);for(let N of[-1,1])B.ajouter("oeil",xt(new Oe(.011,8,6),N*.034,K+.018,-.088)),B.ajouter("tissu",xt(new Ce(.04,.008,.012),N*.036,K+.042,-.086,0,0,N*.12),r==="guimpe"?6969936:i),B.ajouter("peau",xt(new Oe(.022,8,6),N*.085,K+.005,.005,0,0,0,.5,1,.8),n);if(B.ajouter("tissu",xt(new Ce(.04,.008,.01),0,K-.058,-.085),8011316),r==="boucle"){B.ajouter("tissu",xt(new Oe(.108,20,12,0,Math.PI*2,0,Math.PI*.55),0,K+.01,.012,.75,0,0,.94,1.08,1.04),i),B.ajouter("tissu",xt(new Oe(.1,16,10),0,K-.01,.03,0,0,0,.9,1,.85),i);let N=7,W=()=>(N=N*16807%2147483647)/2147483647;for(let Z=0;Z<70;Z++){let ue=Math.acos(1-W()*1.25),Me=W()*Math.PI*2,Ge=Math.sin(ue)*Math.sin(Me),ie=Math.cos(ue),de=Math.cos(Me)*Math.sin(ue);if(de<-.35&&ie<.75||de<0&&ie<.2)continue;let Ue=.02+W()*.012;B.ajouter("tissu",xt(new Oe(Ue,7,5),Ge*.104,K+.012+ie*.118,.012+de*.106),i)}}if((r==="court"||r==="long")&&(B.ajouter("tissu",xt(new Oe(.108,20,12,0,Math.PI*2,0,Math.PI*.55),0,K+.01,.012,.8,0,0,.92,1.08,1.04),i),B.ajouter("tissu",xt(new Oe(.1,16,10),0,K-.01,.03,0,0,0,.9,1,.85),i)),r==="long"){B.ajouter("tissu",xt(new Oe(.1,14,12),0,K-.2,.065,.12,0,0,1,2.1,.45),i);for(let N of[-1,1])B.ajouter("tissu",xt(new Oe(.04,10,8),N*.09,K-.14,-.02,.15,0,N*.15,.7,2.4,.8),i)}if(r==="guimpe"&&(B.ajouter("tissu",xt(new Oe(.114,20,14,0,Math.PI*2,0,Math.PI*.62),0,K+.008,.008,.9,0,0,.92,1.08,1.02),15262420),B.ajouter("tissu",xt(new It(.083,.028,8,20,Math.PI),0,K-.015,-.012,-.3,0,Math.PI,1,1.12,1),15262420),B.ajouter("tissu",xt(new Oe(.125,20,12,0,Math.PI*2,0,Math.PI*.5),0,K+.012,.03,.75,0,0,.95,1.08,1.02),i),B.ajouter("tissu",xt(new Pe(.115,.18,.32,18,1,!0,-Math.PI/2-.5,Math.PI+1),0,K-.13,.04,0,0,0,1,1,.9),i)),o==="longue"?(B.ajouter("tissu",xt(new Oe(.075,14,10),0,K-.095,-.05,.35,0,0,1.05,1.3,.75),i),B.ajouter("tissu",xt(new It(.03,.009,6,14,Math.PI),0,K-.04,-.093,0,0,Math.PI,1,.6,1),i)):o==="courte"&&B.ajouter("tissu",xt(new Oe(.088,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),0,K-.01,-.005,.1,0,0,.92,.85,1.02),i),a){let N=a==="roi",W=r==="guimpe"?.12:.106,Z=K+(N?.075:.07),ue=N?8:10;B.ajouter("or",xt(new Pe(W+.004,W,N?.045:.018,22,1,!0),0,Z,.012));for(let Me=0;Me<ue;Me++){let Ge=Me/ue*Math.PI*2,ie=Math.sin(Ge)*W,de=Math.cos(Ge)*W,Ue=Z+(N?.04:.012);N?(B.ajouter("or",xt(new Xt(.018,.055,4),ie,Ue,de+.012,0,Ge,0)),B.ajouter("or",xt(new Oe(.011,6,4),ie,Ue+.033,de+.012))):B.ajouter("or",xt(new Oe(.009,6,4),ie,Ue,de+.012))}}return B.vers(G),{groupe:m,animer(N){y.rotation.x=h+.012*Math.sin(N*1.2+g),y.rotation.y=.04*Math.sin(N*.21+g*2.1)+.02*Math.sin(N*.57+g),y.rotation.z=.012*Math.sin(N*.35+g*1.3),y.scale.set(1+.006*Math.sin(N*1.2+g),1,1+.01*Math.sin(N*1.2+g));let W=Math.sin(N*.16+g*1.7);G.rotation.y=x*Math.max(0,W)*.9+.12*Math.sin(N*.43+g),G.rotation.x=.04*Math.sin(N*.31+g*.7)}}}var Vt=7.5,Ut=5,Oi=5.6,Eo=1.65,Bp={textures:["mur","sol","bois","bois-sombre"]};function Hd(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function Ud(s,e){let t=new xn(s);return t.colorSpace=At,t.anisotropy=4,e&&(t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1])),t}function _M(){let s=qt(41),e=256,t=512,[n,i]=Hd(e,t);i.fillStyle="#111",i.fillRect(0,0,e,t);let r=["#d0202c","#e0482a","#1f9a3a","#3cc04a","#7a2fc0","#9b4ad8","#2a4cc8","#d0202c","#c81e6e","#e89a22"],o=42;for(let a=-1;a<t/(o/2)+2;a++)for(let c=-1;c<e/o+2;c++){let l=c*o+(a%2?o/2:0),u=a*o/2,h=r[Math.floor(s()*r.length)],d=i.createRadialGradient(l,u,2,l,u,o/2);d.addColorStop(0,"#fff6e0"),d.addColorStop(.25,h),d.addColorStop(1,h),i.fillStyle=d,i.beginPath(),i.moveTo(l,u-o/2),i.lineTo(l+o/2,u),i.lineTo(l,u+o/2),i.lineTo(l-o/2,u),i.closePath(),i.fill(),i.fillStyle=`rgba(0,0,0,${s()*.25})`,i.fill()}i.strokeStyle="#141210",i.lineWidth=4;for(let a=-t;a<e+t;a+=o)i.beginPath(),i.moveTo(a,0),i.lineTo(a+t,t),i.stroke(),i.beginPath(),i.moveTo(a,t),i.lineTo(a+t,0),i.stroke();return i.lineWidth=12,i.strokeRect(0,0,e,t),Ud(n)}function Dd(s,e,t=!0){let n=qt(e),i=256,r=384,[o,a]=Hd(i,r),c=[];for(let u=0;u<28;u++){let h=u/28*Math.PI*2,d=i*.44*(.82+n()*.2),f=r*.46*(.85+n()*.15),g=t?1-.25*Math.max(0,Math.cos(h*2)):1;c.push([i/2+Math.sin(h)*d*g,r/2-Math.cos(h)*f])}a.beginPath(),c.forEach(([u,h],d)=>d?a.lineTo(u,h):a.moveTo(u,h)),a.closePath(),a.fillStyle=`rgb(${s.join(",")})`,a.fill(),a.save(),a.clip();for(let u=0;u<3800;u++){let h=n()*i,d=n()*r,f=6+n()*16,g=(n()-.5)*70;a.strokeStyle=`rgba(${s.map(x=>Math.max(0,Math.min(255,Math.round(x+g)))).join(",")},0.55)`,a.lineWidth=1+n()*1.5,a.beginPath(),a.moveTo(h,d),a.quadraticCurveTo(h+(n()-.5)*6,d+f/2,h+(n()-.5)*8,d+f),a.stroke()}let l=a.createRadialGradient(i/2,r/2,20,i/2,r/2,r*.55);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.45)"),a.fillStyle=l,a.fillRect(0,0,i,r),a.restore(),Ud(o)}function EM(){let s=qt(13),e=128,t=64,[n,i]=Hd(e,t);i.fillStyle="#5a3c1c",i.fillRect(0,0,e,t);for(let r=0;r<8;r++)for(let o=0;o<16;o++){let a=150+s()*50;i.fillStyle=`rgb(${a},${a*.72},${a*.4})`;let c=(o+r)%2?0:4;i.fillRect(o*8+1,r*8+c/2,6,6)}return Ud(n,[3,1])}function Op({decor:s=[],res:e}){let t=new Be,n=[],i=(k,xe=t)=>(xe.add(k),k),r=(k,xe,we,I,j,ne,ye,He=0,Ke=t)=>{let pt=new O(new Ce(k,xe,we),I);return pt.position.set(j,ne,ye),pt.rotation.y=He,i(pt,Ke)},o=(k,xe,we=18)=>new O(new Ui(k.map(([I,j])=>new ve(I,j)),we),xe),a=(k,xe,we=11117983,I=1.5)=>e.materiau("mur",k,xe,{color:we,roughness:.95,relief:I}),c=e.materiau("bois-sombre",1,1,{color:5913640,roughness:.72}),l=e.materiau("bois-sombre",3,.5,{color:5190434,roughness:.6}),u=e.materiau("bois",1,1,{color:9069638,roughness:.8}),h=Gn.FER,d=new Ae({color:8158071,metalness:.75,roughness:.5}),f=new Ae({color:7228468,roughness:.55}),g=new Ae({color:11045478,roughness:.6}),x=new Ae({color:15786690,roughness:.6,emissive:2759176});i(new Ni(14080220,1972758,.55));let m=i(new zn(16772829,46,13,.78,.95,1.2));m.position.set(0,5.4,.9),m.target.position.set(0,.8,0),i(m.target),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.bias=-4e-4,m.shadow.normalBias=.02,m.shadow.camera.near=1,m.shadow.camera.far=12;let p=i(new cn(16749640,40,14,1.5));p.position.set(Vt-.75,.9,0),p.castShadow=!0,p.shadow.mapSize.set(512,512),p.shadow.bias=-.002,p.shadow.normalBias=.03,p.shadow.camera.near=.3,p.shadow.camera.far=14;let E=i(new cn(16756838,7,6,1.6));E.position.set(0,1.45,0);let _=[],y=(k,xe,we,I=.22,j=t,ne=.035)=>{let ye=new O(new Pe(ne,ne,I,10),x);ye.position.set(k,xe+I/2,we),i(ye,j);let He=fn(.2);He.position.set(k,xe+I+.06,we),i(He,j),n.push(He)},P=new O(new it(2*Vt,2*Ut),e.materiau("sol",2*Vt/3.2,2*Ut/3.2,{color:8156267,roughness:1,relief:.9}));P.rotation.x=-Math.PI/2,P.userData.sol=!0,i(P);let w=(k,xe,we,I)=>{let j=new O(new it(k,Oi),a(k/3.4,Oi/3.4));return j.position.set(xe,Oi/2,we),j.rotation.y=I,j.userData.mur=!0,i(j)};w(2*Vt,0,-Ut,0),w(2*Ut,-Vt,0,Math.PI/2),w(2*Ut,Vt,0,-Math.PI/2);let b=4.6,L=new Dt;L.moveTo(-Vt,0),L.lineTo(Vt,0),L.lineTo(Vt,Oi),L.lineTo(-Vt,Oi),L.closePath();let T=new fi,v=-b;T.moveTo(v-.95,.001),T.lineTo(v-.95,2.5),T.absarc(v,2.5,.95,Math.PI,0,!0),T.lineTo(v+.95,.001),T.closePath(),L.holes.push(T);let C=new O(new Sn(L,24),a(1/3.4,1/3.4));C.position.set(0,0,Ut),C.rotation.y=Math.PI,C.userData.mur=!0,i(C),C.userData.ombrePorteuse=!0;let U=new O(new it(2*Vt,2*Ut),e.materiau("bois-sombre",4,3,{color:3154458}));U.rotation.x=Math.PI/2,U.position.y=Oi,U.userData.mur=!0,i(U);let z=e.materiau("bois",1,4,{color:4863014});for(let k=-Vt+1.25;k<Vt;k+=2.5)r(.38,.48,2*Ut,z,k,Oi-.24,0);let G=a(4,.12,9406333,1.2);r(2*Vt,.24,.12,G,0,.12,-Ut+.06),r(.12,.24,2*Ut,G,Vt-.06,.12,0);let ee=.92,B=1.75,K=2.15,N=(k,xe)=>{let we=new Dt;return we.moveTo(-k/2,0),we.lineTo(k/2,0),we.lineTo(k/2,xe),we.absarc(-k/2,xe,k,0,Math.PI/3,!1),we.absarc(k/2,xe,k,2*Math.PI/3,Math.PI,!1),we.closePath(),we},W=new Sn(N(ee,B),16);{let k=W.attributes.uv,xe=W.attributes.position,we=B+ee*.866;for(let I=0;I<k.count;I++)k.setXY(I,(xe.getX(I)+ee/2)/ee,xe.getY(I)/we)}let Z=new Pt({map:_M(),color:15263976}),ue=N(ee+.36,B);ue.holes.push(N(ee,B));let Me=new an(ue,{depth:.24,bevelEnabled:!1,curveSegments:16}),Ge=a(1/1.6,1/1.6,12235944);for(let k of[-1.3,1.3]){let xe=new O(W,Z);xe.position.set(k,K,-Ut+.03),i(xe);let we=new O(Me,Ge);we.position.set(k,K,-Ut),i(we),r(ee+.6,.14,.34,Ge,k,K-.07,-Ut+.17)}let ie=i(new zn(12897535,14,8,.75,.9,1.5));ie.position.set(0,3.6,-Ut+.25),ie.target.position.set(0,.6,-.6),i(ie.target);let de=new Be;de.position.set(Vt,0,0),de.rotation.y=-Math.PI/2,i(de);let Ue=a(.2,.6,12235172);for(let k of[-1,1])r(.5,1.95,.85,Ue,k*1.35,.975,.42,0,de),r(.62,.16,.95,Ue,k*1.35,1.95,.47,0,de);let me=new O(new it(2.3,2),new Ae({color:1379592,roughness:1}));me.position.set(0,1,.02),i(me,de),r(3.3,.42,1,a(1,.15,12761515),0,2.24,.5,0,de);let qe=new Dt;qe.moveTo(0,0),qe.lineTo(.98,0),qe.lineTo(.5,Oi-2.45),qe.lineTo(0,Oi-2.45),qe.closePath();let nt=new an(qe,{depth:3,bevelEnabled:!1});nt.rotateY(-Math.PI/2),nt.translate(1.5,2.45,0),i(new O(nt,a(.9,.9,13616824)),de),r(3.5,.1,1.12,a(1,.1,10393227),0,2.5,.56,0,de),r(2.9,.08,1.4,a(1,.45,8616560),0,.04,.85,0,de);for(let k of[-.42,0,.42]){let xe=new O(new Pe(.1,.11,.95,8),c);xe.rotation.z=Math.PI/2,xe.rotation.y=k*.6,xe.position.set(k*.3,.2+Math.abs(k)*.05,.6),i(xe,de)}for(let k of[-.65,.65])r(.05,.45,.6,h,k,.25,.6,0,de);for(let[k,xe,we]of[[0,1.1,.55],[-.42,.8,.45],[.42,.85,.45],[.12,.55,.85]]){let I=fn(xe);I.position.set(k,we,.6),i(I,de),n.push(I)}for(let[k,xe]of[[-1.25,.2],[1.2,.26]])y(k,2.55,.75,xe,de);{let k=o([[0,0],[.06,0],[.075,.08],[.06,.17],[.04,.2],[.045,.22],[0,.2]],f);k.position.set(-.8,2.55,.7),i(k,de)}let Je=(k,xe,we,I=!0,j=7.5)=>{let ne=new Be;ne.position.set(k,2.35,xe),ne.rotation.y=we,r(.07,.55,.03,h,0,0,.015,0,ne),r(.04,.04,.32,h,0,-.12,.17,0,ne);let ye=new O(new Pe(.16,.12,.03,16),h);ye.position.set(0,-.1,.34),ne.add(ye);for(let[He,Ke,pt]of[[-.09,0,.2],[.09,0,.26],[0,.08,.16]])y(He,-.085,.34+Ke,pt,ne,.025);if(i(ne),I){let He=i(new cn(16764824,11,j,1.5));He.position.set(k+Math.sin(we)*.6,2.75,xe+Math.cos(we)*.6),_.push(He)}};Je(-2.55,-Ut,0),Je(2.55,-Ut,0),Je(-2.3,Ut,Math.PI,!0,5.5),Je(2.2,Ut,Math.PI,!1),Je(-Vt,-1.9,Math.PI/2,!1),Je(-Vt,1.9,Math.PI/2,!1),Je(-5.6,Ut,Math.PI,!1);let ft=(k,xe,we,I,j,ne,ye)=>{let He=new O(new it(j,ne),new Ae({map:ye,roughness:1,transparent:!0,alphaTest:.4,side:un}));return He.position.set(k,xe,we),He.rotation.y=I,He.position.addScaledVector(new H(Math.sin(I),0,Math.cos(I)),.06),He.rotation.z=k%1*.05,i(He)},_e=new O(new Pe(.03,.03,2.2,8),u);_e.rotation.z=Math.PI/2,_e.position.set(-4,3.15,Ut-.14),i(_e);for(let k of[-1,1])r(.05,.2,.15,h,-4+k*.95,3.2,Ut-.08);ft(-4.5,2.45,Ut,Math.PI,.85,1.4,Dd([214,196,160],3)),ft(-3.55,2.5,Ut,Math.PI,.8,1.3,Dd([190,168,130],8)),ft(Vt,2.55,-3.3,-Math.PI/2,1.35,1.9,Dd([72,52,38],21,!1));let Te=new Be;Te.position.set(-4,0,Ut-.36),i(Te),r(1.7,.08,.6,c,0,.86,0,0,Te);for(let k of[-1,1])for(let xe of[-1,1])r(.09,.82,.09,c,k*.76,.41,xe*.23,0,Te);r(1.5,.06,.4,c,0,.2,0,0,Te);{let k=o([[0,0],[.07,0],[.09,.06],[.1,.15],[.085,.24],[.05,.3],[.045,.34],[.058,.36],[0,.33]],f);k.position.set(-.45,.9,0),Te.add(k)}{let k=o([[0,0],[.09,0],[.16,.05],[.19,.1],[.17,.1],[.14,.06],[0,.03]],d);k.position.set(.15,.9,0),Te.add(k)}let D=(k,xe,we,I,j,ne=.13)=>{let ye=new O(new Pe(.05,.09,.04,14),h);ye.position.set(k,xe+.02,we),i(ye,j);let He=new O(new Pe(.014,.014,.26,6),h);He.position.set(k,xe+.15,we),i(He,j),r(ne*(I-1)+.05,.025,.025,h,k,xe+.28,we,0,j);for(let Ke=0;Ke<I;Ke++){let pt=(Ke-(I-1)/2)*ne,Mt=new O(new Pe(.035,.02,.03,10),h);Mt.position.set(k+pt,xe+.3,we),i(Mt,j),y(k+pt,xe+.31,we,.16+Ke*7%3*.05,j,.022)}};D(.6,.9,.05,2,Te);let We=new Be;We.position.set(-Vt+.3,0,-3.3),We.rotation.y=Math.PI/2,i(We),r(1.7,.95,.55,c,0,.475,0,0,We);for(let k of[-.42,.42]){r(.74,.7,.02,e.materiau("bois-sombre",.5,.5,{color:4074012}),k,.5,.28,0,We);let xe=new O(new It(.035,.008,6,12),h);xe.position.set(k*.35,.55,.3),We.add(xe)}r(1.76,.05,.6,c,0,.97,0,0,We);for(let k of[-1,1])r(.07,1.3,.3,c,k*.83,1.65,-.12,0,We);r(1.72,1.3,.03,c,0,1.65,-.27,0,We);for(let k of[1.45,2])r(1.6,.04,.3,c,0,k,-.12,0,We);r(1.85,.1,.36,c,0,2.33,-.1,0,We);for(let[k,xe]of[[-.55,1.47],[-.15,1.47],[.25,1.47],[-.4,2.02],[0,2.02]]){let we=new O(new Pe(.17,.17,.015,24),d);we.rotation.x=Math.PI/2-.22,we.position.set(k,xe+.18,-.2),We.add(we)}{let k=o([[0,0],[.06,0],[.075,.08],[.06,.17],[.04,.2],[.045,.22],[0,.2]],g);k.position.set(.55,1.47,-.1),We.add(k)}{let k=o([[0,0],[.05,0],[.06,.06],[.05,.13],[.03,.16],[0,.15]],f);k.position.set(.45,2.02,-.1),We.add(k)}{let k=o([[0,0],[.08,0],[.13,.05],[.15,.09],[.13,.09],[0,.03]],u);k.position.set(.3,.99,.02),We.add(k)}let fe=.8,Fe=fe+.045,Ne=qt(17);for(let k=0;k<5;k++){let xe=-.56+k*.28;r(6.4,.09,.274,l,0,fe+(Ne()-.5)*.006,xe)}for(let k of[-1,1]){for(let xe of[-1,1])r(.16,fe-.045,.16,c,k*2.75,(fe-.045)/2,xe*.5);r(.12,.1,1.1,c,k*2.75,.2,0)}r(5.5,.12,.1,c,0,.2,0),r(6.3,.1,.06,c,0,fe-.09,-.62),r(6.3,.1,.06,c,0,fe-.09,.62);let De=(k,xe)=>{let we=new Dt,I=k*.9;we.moveTo(-k/2,0),we.lineTo(k/2,0),we.lineTo(k/2,xe);let j=Math.acos((I-k/2)/I);return we.absarc(k/2-I,xe,I,0,j,!1),we.absarc(-k/2+I,xe,I,Math.PI-j,Math.PI,!1),we.closePath(),new an(we,{depth:.025,bevelEnabled:!1,curveSegments:10})},Re=e.materiau("bois-sombre",.5,1,{color:2759698,roughness:.85}),A=(k,xe,we,I=2.15)=>{let j=new Be;j.position.set(k,0,xe),j.rotation.y=we;let ne=.78,ye=.5,He=(Ot,S,F,te,ce,$,Ve=c)=>{let $e=new O(new Ce(Ot,S,F),Ve);return $e.position.set(te,ce,$),j.add($e),$e};He(ne,.08,.6,0,ye,0),He(ne-.1,I,.06,0,ye+I/2,.28);for(let Ot of[-1,1]){He(.1,ye+I+.05,.1,Ot*ne/2,(ye+I+.05)/2,.28),He(.09,ye,.09,Ot*(ne/2-.03),ye/2,-.26),He(.07,.07,.6,Ot*ne/2,ye+.32,0),He(.08,.32,.08,Ot*ne/2,ye+.16,-.26);let S=new O(new Xt(.07,.3,4),c);S.position.set(Ot*ne/2,ye+I+.2,.28),S.rotation.y=Math.PI/4,j.add(S);let F=new O(De(.22,I*.55),Re);F.position.set(Ot*.15,ye+.28,.245),F.rotation.y=Math.PI,j.add(F)}let Ke=new Dt;Ke.moveTo(-ne/2+.05,0),Ke.lineTo(ne/2-.05,0),Ke.lineTo(0,.42),Ke.closePath();let pt=new O(new an(Ke,{depth:.08,bevelEnabled:!1}),c);pt.position.set(0,ye+I,.24),j.add(pt);let Mt=new O(new Xt(.05,.18,4),c);return Mt.position.set(0,ye+I+.5,.28),j.add(Mt),He(ne-.1,.06,.1,0,ye+I*.62,.25),i(j),j},M=(k,xe,we)=>{let I=new Be;I.position.set(k,0,xe),I.rotation.y=we;let j=.56,ne=.48,ye=.62,He=(Ke,pt,Mt,Ot,S,F)=>{let te=new O(new Ce(Ke,pt,Mt),c);te.position.set(Ot,S,F),I.add(te)};He(j,.06,.5,0,ne,0);for(let Ke of[-1,1]){He(.07,ne+ye,.07,Ke*(j/2-.03),(ne+ye)/2,.22),He(.06,ne,.06,Ke*(j/2-.03),ne/2,-.21);let pt=new O(new Oe(.05,8,6),c);pt.position.set(Ke*(j/2-.03),ne+ye+.04,.22),I.add(pt)}return He(j-.06,.14,.04,0,ne+ye-.1,.22),He(j-.06,.1,.04,0,ne+ye*.45,.22),He(j-.06,.05,.05,0,.14,-.21),i(I),I};A(3.85,0,Math.PI/2,1.85),M(-1.9,-1.2,Math.PI+.06),M(0,-1.22,Math.PI),M(1.9,-1.2,Math.PI-.08),M(-1.9,1.2,-.05),M(0,1.25,.1),M(1.9,1.2,.03),M(-3.75,.05,-Math.PI/2+.1);let Y=[],se=(k,xe,we,I)=>{let j=_o(I);return j.groupe.position.set(k,0,xe),j.groupe.rotation.y=we,i(j.groupe),Y.push(j),j};se(3.85,0,Math.PI/2,{robe:2373214,garniture:12095535,manteau:4857674,peau:14066818,cheveux:3022098,coiffure:"court",barbe:"courte",couronne:"roi",gauche:"table",droit:"coupe",penche:-.04,assise:.58,phase:.3,regard:.5}),se(1.9,-1.2,Math.PI-.08,{robe:5664842,garniture:13148240,peau:14858138,cheveux:6961694,coiffure:"long",couronne:"reine",jupe:!0,carrure:.92,gauche:"table",droit:"table",penche:-.06,phase:2.1,regard:-.6}),se(1.9,1.2,.03,{robe:3429770,garniture:9071162,peau:13606012,cheveux:1314832,coiffure:"boucle",carrure:1.12,gauche:"cuisse",droit:"pain",penche:.04,phase:4,regard:.6}),se(0,-1.22,Math.PI,{robe:5907510,garniture:10123840,peau:14067336,cheveux:2760740,coiffure:"guimpe",jupe:!0,carrure:.98,gauche:"croise",droit:"croise",penche:.02,phase:5.3,regard:-.7});let oe=(k,xe,we,I=0)=>(k.position.set(xe,Fe,we),k.rotation.y=I,i(k)),le=[[0,0],[.035,0],[.036,.008],[.01,.02],[.008,.09],[.022,.1],[.036,.13],[.04,.17],[.036,.17],[.032,.13],[0,.112]],je=[[0,0],[.11,0],[.15,.018],[.14,.02],[.105,.007],[0,.007]],Le=(k,xe,we)=>{let I=new Be;I.add(o(je,d,24));let j=o(le,d,14);j.position.set(.2,0,.15),I.add(j);let ne=new O(new Ce(.02,.006,.2),d);ne.position.set(-.19,.003,0),ne.rotation.y=.1,I.add(ne),oe(I,k,xe,we)};for(let k of[-1.9,0,1.9])Le(k,-.42,0),Le(k,.42,Math.PI);Le(2.9,0,Math.PI/2),Le(-2.9,0,-Math.PI/2);let q=(k,xe,we,I=f)=>{let j=new Be;j.add(o([[0,0],[.07,0],[.085,.05],[.095,.13],[.085,.2],[.052,.26],[.046,.3],[.058,.33],[.048,.33],[.036,.29],[0,.28]],I));let ne=new O(new It(.065,.013,6,12,Math.PI),I);return ne.rotation.z=-Math.PI/2,ne.position.set(.085,.2,0),j.add(ne),oe(j,k,xe,we)};q(-.35,.12,.4),q(-2.35,-.18,2.2,g),q(2.45,.2,-.6),oe(o(le,d,14),-.15,-.05),oe(o(le,d,14),1.35,.15),D(-1.5,Fe,.02,3,t,.15),D(1.55,Fe,-.03,3,t,.15);let ge=new Ae({color:11037234,roughness:.85}),Q=new Ae({color:14729354,roughness:.9}),he=(k,xe,we)=>{let I=new O(new Oe(.1,14,10),ge);return I.scale.set(k,xe,we),I},Ee=new Be,ke=new O(new Ce(.55,.03,.3),u);ke.position.y=.015,Ee.add(ke);let Ie=he(1.25,.6,1.25);Ie.position.set(-.1,.07,0),Ee.add(Ie);let et=he(1.9,.5,.7);et.position.set(.12,.06,.06),et.rotation.y=.4,Ee.add(et);let tt=new O(new Pe(.07,.07,.025,14),Q);tt.rotation.x=Math.PI/2-.3,tt.position.set(.18,.07,-.08),Ee.add(tt),oe(Ee,-2.35,.2,.15);let mt=new Be,V=new O(new Pe(.19,.14,.13,22,1,!0),new Ae({map:EM(),roughness:.9,side:un}));V.position.y=.065,mt.add(V);let ze=new O(new pi(.14,18),new Ae({color:6965798}));ze.rotation.x=-Math.PI/2,ze.position.y=.005,mt.add(ze);let ae=new O(new It(.19,.014,6,20,Math.PI),new Ae({color:9069622,roughness:.9}));ae.position.y=.13,mt.add(ae);for(let[k,xe,we]of[[-.06,.02,.3],[.07,-.03,1.2],[0,.08,2.1]]){let I=he(.8,.6,.65);I.position.set(k,.12,xe),I.rotation.y=we,mt.add(I)}oe(mt,.95,.16,.3);let R=new Ae({vertexColors:!0,roughness:.75}),X=(k,xe,we)=>{let I=qt(we),j=[];for(let ne=0;ne<k;ne++){let ye=new zc(.045+I()*.03,0);ye.scale(1.3,.35,.8),ye.rotateY(I()*6),ye.rotateX((I()-.5)*1.2);let He=I()*Math.PI*2,Ke=Math.sqrt(I())*xe;ye.translate(Math.cos(He)*Ke,.03+I()*.06*(1-Ke/xe),Math.sin(He)*Ke);let pt=new Qe().setHSL(.25+I()*.06,.6,.1+I()*.1),Mt=new Float32Array(ye.attributes.position.count*3);for(let Ot=0;Ot<Mt.length;Ot+=3)Mt[Ot]=pt.r,Mt[Ot+1]=pt.g,Mt[Ot+2]=pt.b;ye.setAttribute("color",new Ft(Mt,3)),j.push(ye)}return new O(Cn(j.map(ne=>ne.index?ne.toNonIndexed():ne)),R)},J=(k,xe,we)=>{let I=new Be;I.add(o([[0,0],[.08,0],[.14,.04],[.17,.085],[.155,.085],[.13,.05],[0,.03]],u));let j=X(26,.13,we);return j.position.y=.04,I.add(j),oe(I,k,xe)};J(-.95,-.12,3),J(1.95,.05,9);{let k=new Be,xe=new O(new Pe(.34,.31,.025,30),d);xe.scale.z=.66,xe.position.y=.012,k.add(xe);let we=new Oe(.16,20,14),I=we.attributes.position,j=qt(5);for(let Ke=0;Ke<I.count;Ke++){let pt=1+(j()-.5)*.12;I.setXYZ(Ke,I.getX(Ke)*pt,I.getY(Ke)*pt,I.getZ(Ke)*pt)}we.computeVertexNormals();let ne=new O(we,new Ae({color:7027232,roughness:.5}));ne.scale.set(1.35,.62,.85),ne.position.set(.04,.09,0),k.add(ne);let ye=new Ae({color:15260864,roughness:.6});for(let Ke=0;Ke<4;Ke++){let pt=new O(new Pe(.012,.016,.2,6),ye);pt.rotation.z=Math.PI/2+.5,pt.position.set(-.2-Ke*.005,.12,-.08+Ke*.055),k.add(pt)}let He=X(30,.26,12);He.scale.z=.6,He.position.y=.02,k.add(He),oe(k,.25,-.05,.1)}{let k=new Be;k.add(o(je.map(([j,ne])=>[j*1.35,ne]),d,24));let xe=new O(new Pe(.17,.155,.045,28),new Ae({color:12619864,roughness:.85}));xe.position.y=.03,k.add(xe);let we=new O(new pi(.155,28),new Ae({color:5901336,roughness:.3}));we.rotation.x=-Math.PI/2,we.position.y=.0535,k.add(we);let I=new O(new It(.158,.016,6,28),new Ae({color:13606240,roughness:.85}));I.rotation.x=Math.PI/2,I.position.y=.054,k.add(I),oe(k,2.25,-.2)}{let k=new O(new Pe(.11,.11,.08,22,1,!1,0,5.2),new Ae({color:14201438,roughness:.7}));k.position.y=.04;let xe=new Be;xe.add(k),oe(xe,-2,-.28,.6);let we=new Be;we.add(o([[0,0],[.07,0],[.12,.04],[.14,.07],[.125,.07],[0,.025]],u));let I=qt(8);for(let j=0;j<5;j++){let ne=new O(new Oe(.038,12,8),new Ae({color:j%2?9050644:11044394,roughness:.45})),ye=j*1.3;ne.position.set(Math.cos(ye)*.06*(j>0),.06+(j===0)*.03,Math.sin(ye)*.06*(j>0)),we.add(ne),ne.rotation.set(I(),I(),0)}oe(we,-.75,.3)}let re={};for(let[k,xe,we,I]of[[8,-.7,Ut,Math.PI],[9,4.6,-Ut,0],[10,-4.5,-Ut,0]]){let j=Os(k,xe,we,I);i(j.groupe),re[k]=j}let pe=hr(-Vt,0,Math.PI/2,"","retour");i(pe.groupe);let Se=hr(b,Ut,Math.PI,"","porte",{voirAuTravers:!0});i(Se.groupe);let be=vM({res:e,xPorte:b,zMur:Ut,flammes:n,add:i,bougie:y});Se.parcours=be.parcours;let Xe=[[-Vt,1.9,3.4,Math.PI/2],[Vt,1.9,3.3,-Math.PI/2]];s.slice(0,Xe.length).forEach((k,xe)=>{let[we,I,j,ne]=Xe[xe];i(Gs(we,I,j,ne,k.replique,k.personnage))});let gt=Fs(Vt-.6,.5,0,60);gt.objet.rotation.y=-Math.PI/2,gt.objet.position.set(Vt-.6+0,0,-(Vt-.6)),i(gt.objet);let Zt=zs({minX:-Vt+1,maxX:Vt-1,minY:.4,maxY:Oi-1,minZ:-Ut+1,maxZ:Ut-1},200);i(Zt.objet),t.traverse(k=>{if(!k.isMesh||k.userData.ignorerOmbre)return;k.receiveShadow=!0;let xe=[].concat(k.material).every(we=>we.isMeshBasicMaterial);k.castShadow=(!k.userData.mur||k.userData.ombrePorteuse)&&!k.userData.sol&&!xe&&k!==U}),P.castShadow=!1;let tn=0;return{groupe:t,cases:re,porte:Se,porteRetour:pe,sol:P,entree:{x:-5.4,z:0,yaw:-Math.PI/2-.24,pitch:0},depart:{x:-5.6,z:-.4,yaw:-Math.PI/2-.3,pitch:0},lumieresOmbre:{fortes:[p],legeres:[m]},limites:{minX:-Vt+.8,maxX:Vt-.8,minZ:-Ut+.8,maxZ:Ut-.8},obstacles:[{x:-2.2,z:0,r:2},{x:0,z:0,r:2},{x:2.2,z:0,r:2},{x:Vt-.6,z:0,r:1.5},{x:-Vt+.4,z:-3.3,r:.95},{x:-4,z:Ut-.4,r:.95}],brouillard:723208,animer(k){let xe=Math.min(.05,Math.max(0,k-tn));tn=k,ks(n,k),gt.animer(xe,k),Zt.animer(xe,k),p.intensity=40+8*Math.sin(k*11.7)+5*Math.sin(k*5.3),E.intensity=7+.8*Math.sin(k*13.1)+.5*Math.sin(k*7.7),_.forEach((we,I)=>{we.intensity=11+1.5*Math.sin(k*(9+I)+I*2)+Math.sin(k*21+I)}),be.animer(k);for(let we of Y)we.animer(k)}}}function vM({res:s,xPorte:e,zMur:t,flammes:n,add:i,bougie:r}){let a=e,c=t+2.25,l=27,u=18,h=.18,d=Math.PI*2/u,f=.45,g=1.05,x=9,m=(De,Re)=>({x:a-Re*Math.sin(De),z:c-Re*Math.cos(De)}),p=s.materiau("mur",2*Math.PI*2/3.4,x/3.4,{color:10393484,roughness:.95,relief:1.5,side:Rn}),E=s.materiau("sol",1/1.6,1/1.6,{color:10919312,roughness:1,relief:.9}),_=.95,y=c-Math.sqrt(2*2-_*_)+.08,P=s.materiau("mur",.4,1.1,{color:10393484,roughness:.95,relief:1.5});for(let De of[-1,1]){let Re=new O(new it(y-t,3.6),P);Re.position.set(a+De*_,1.8,(t+y)/2),Re.rotation.y=-De*Math.PI/2,i(Re)}let w=new O(new it(2*_,y-t),P);w.rotation.x=Math.PI/2,w.position.set(a,3.6,(t+y)/2),i(w);let b=new O(new it(2*_,y-t+.1),E);b.rotation.x=-Math.PI/2,b.position.set(a,.001,(t+y)/2),i(b);let L=Math.asin(_/2)+.02,T=new O(new Pe(2,2,3.6,40,1,!0,Math.PI+L,Math.PI*2-2*L),p);T.position.set(a,1.8,c),i(T);let v=p.clone();v.map=p.map.clone(),v.map.repeat.set(2*Math.PI*2/3.4,(x-3.6)/3.4),v.map.needsUpdate=!0;let C=new O(new Pe(2,2,x-3.6,40,1,!0),v);C.position.set(a,3.6+(x-3.6)/2,c),i(C);let U=new O(new pi(2,32),E);U.rotation.x=-Math.PI/2,U.position.set(a,.002,c),i(U);let z=new O(new pi(2,32),s.materiau("bois-sombre",1,1,{color:2760214}));z.rotation.x=Math.PI/2,z.position.set(a,x-.6,c),i(z);let G=new O(new Pe(.2,.22,x,16),s.materiau("mur",.4,2.6,{color:10919570,roughness:.95}));G.position.set(a,x/2,c),i(G);let ee=[],B=(De,Re,A,M)=>{let Y=new Dt,se=4,oe=(le,je)=>{let Le=m(le,je);return[Le.x-a,-(Le.z-c)]};Y.moveTo(...oe(De,A));for(let le=0;le<=se;le++)Y.lineTo(...oe(De+(Re-De)*(le/se),M));return Y.lineTo(...oe(Re,A)),Y.closePath(),Y},K=(De,Re,A,M,Y=.18,se=2)=>{let oe=new an(B(De,Re,Y,se),{depth:M,bevelEnabled:!1});oe.rotateX(-Math.PI/2),oe.translate(a,A-M,c),ee.push(oe)};for(let De=0;De<l;De++){let Re=f+De*d;K(Re,Re+d+.01,(De+1)*h,.34)}let N=f+l*d,W=l*h;K(N,N+1.7,W,.4);let Z=new O(Cn(ee),E);i(Z);let ue=new Pt({color:6123414});for(let[De,Re]of[[2.4,2.2],[5.6,4],[8.6,5.9]]){let A=m(De,1.98),M=new O(new it(.11,.85),ue);M.position.set(A.x,Re,A.z),M.lookAt(a,Re,c),i(M);let Y=new O(new it(.42,1.15),new Ae({color:2762274,roughness:1})),se=m(De,2-.01);Y.position.set(se.x,Re,se.z),Y.lookAt(a,Re,c),i(Y),Y.renderOrder=-1,M.position.addScaledVector(new H(a-A.x,0,c-A.z).normalize(),.004)}let Me=Gn.FER,Ge=(De,Re,A)=>{let M=m(De,1.95),Y=new H(a-M.x,0,c-M.z).normalize(),se=new Be;se.position.set(M.x,Re,M.z),se.lookAt(a,Re,c);let oe=new O(new Ce(.07,.07,.28),Me);oe.position.set(0,0,.14),se.add(oe);let le=new O(new Pe(.035,.028,.5,8),new Ae({color:4072980,roughness:.9}));le.position.set(0,.14,.3),le.rotation.x=.3,se.add(le);let je=fn(.55);je.position.set(0,.48,.38),se.add(je),n.push(je);let Le=fn(.32);if(Le.position.set(.02,.62,.38),se.add(Le),n.push(Le),i(se),A){let q=new cn(16756848,6,6,1.5);return q.position.set(M.x+Y.x*.6,Re+.45,M.z+Y.z*.6),i(q),q}return null},ie=Ge(4.7,3.6,!0);Ge(1.9,2.1,!1),Ge(N-1.4,W+1.9,!1);let de=N+.95,Ue=m(de,2-.17),me=new Be;me.position.set(Ue.x,W,Ue.z),me.lookAt(a,W,c),i(me);let qe=new Dt;qe.moveTo(-.5,0),qe.lineTo(.5,0),qe.lineTo(.5,1.9),qe.absarc(0,1.9,.5,0,Math.PI,!1),qe.closePath();let nt=new O(new Sn(qe,12),new Pt({color:16761466}));nt.position.z=.01,me.add(nt);let Je=new Ae({color:5913122,roughness:.85}),ft=new Be;ft.position.set(-.5,0,.03),ft.rotation.y=-.45,me.add(ft);let _e=new O(new Ce(1,1.9,.06),Je);_e.position.set(.5,.95,0),ft.add(_e);let Te=new O(new Pe(.5,.5,.06,16,1,!1,-Math.PI/2,Math.PI),Je);Te.rotation.x=-Math.PI/2,Te.position.set(.5,1.9,0),ft.add(Te);for(let De of[.4,1.5]){let Re=new O(new Ce(.9,.06,.02),Me);Re.position.set(.5,De,.04),ft.add(Re)}let D=new Ae({color:8747626,roughness:.95});for(let De of[-1,1]){let Re=new O(new Ce(.18,1.9,.2),D);Re.position.set(De*.59,.95,.06),me.add(Re)}let We=new O(new It(.59,.1,6,16,Math.PI),D);We.position.set(0,1.9,.06),me.add(We);let fe=fn(1.6);fe.material.opacity=.35,fe.position.set(0,1.1,.4),me.add(fe);let Fe=[{x:e,y:Eo,z:t-2.4},{x:e,y:Eo,z:t-1},{x:e,y:Eo,z:t+.45},{x:e-.12,y:Eo,z:c-g-.05}],Ne=De=>De<f?0:Math.min(W,((De-f)/d+.5)*h);for(let De=.45;De<=N+.35;De+=.32){let Re=m(De,g);Fe.push({x:Re.x,y:Eo+Ne(De),z:Re.z})}for(let[De,Re]of[[de-.3,.62],[de,.5],[de,.68]]){let A=m(De,Re);Fe.push({x:A.x,y:Eo+W,z:A.z})}return{parcours:{points:Fe,duree:8.5},animer(De){ie&&(ie.intensity=6+.9*Math.sin(De*10.3)+.8*Math.sin(De*23))}}}var dr=null;function TM(){if(dr)return dr;let s=256,e=1536,t=document.createElement("canvas");t.width=s,t.height=e,Fp(t,s,e),dr=new xn(t),dr.colorSpace=At,dr.anisotropy=4;try{document.fonts.check(`150px ${as}`)||document.fonts.load(`150px ${as}`).then(()=>{Fp(t,s,e),dr.needsUpdate=!0}).catch(()=>{})}catch{}return dr}function Fp(s,e,t){let n=s.getContext("2d"),i=qt(53);n.fillStyle="#7c1418",n.fillRect(0,0,e,t);for(let h=0;h<5e3;h++)n.fillStyle=`rgba(${i()<.5?"0,0,0":"255,190,170"},${i()*.05})`,n.fillRect(i()*e,i()*t,2,2);n.fillStyle="#c9a046",n.fillRect(10,0,8,t-60),n.fillRect(e-18,0,8,t-60),n.fillStyle="#e2bb5a",n.fillRect(24,0,3,t-60),n.fillRect(e-27,0,3,t-60);let r=250;n.fillStyle="#e2b74e",n.beginPath(),n.moveTo(62,r+34),n.lineTo(62,r-8),n.lineTo(92,r+14),n.lineTo(e/2,r-34),n.lineTo(e-92,r+14),n.lineTo(e-62,r-8),n.lineTo(e-62,r+34),n.closePath(),n.fill(),n.fillRect(58,r+34,e-116,14);for(let h of[62,e/2,e-62])n.beginPath(),n.arc(h,h===e/2?r-40:r-14,8,0,7),n.fill();let o=e/2,a=470,c=170,l=210,u=()=>{n.beginPath(),n.moveTo(o-c/2,a-l/2),n.lineTo(o+c/2,a-l/2),n.lineTo(o+c/2,a),n.quadraticCurveTo(o+c/2-6,a+l*.38,o,a+l/2),n.quadraticCurveTo(o-c/2+6,a+l*.38,o-c/2,a),n.closePath()};u(),n.fillStyle="#e2b74e",n.fill(),n.save(),n.translate(o,a),n.scale(.88,.88),n.translate(-o,-a),u(),n.fillStyle="#6a1014",n.fill(),n.restore(),n.fillStyle="#ecc35c",n.font=`150px ${as}`,n.textAlign="center",n.textBaseline="middle",n.fillText("K",o,a-4),n.fillStyle="#c9a046",n.fillRect(e/2-5,610,10,t-720);for(let h=700;h<t-140;h+=150)n.fillStyle="#e2b74e",n.beginPath(),n.moveTo(e/2,h-22),n.lineTo(e/2+18,h),n.lineTo(e/2,h+22),n.lineTo(e/2-18,h),n.closePath(),n.fill();n.fillStyle="#c9a046",n.fillRect(0,t-64,e,14);for(let h=2;h<e;h+=6)n.fillStyle=h%12?"#b8903a":"#e2bb5a",n.fillRect(h,t-50,3,50);for(let h=0;h<e;h+=43){let d=n.createLinearGradient(h,0,h+43,0);d.addColorStop(0,"rgba(0,0,0,0.18)"),d.addColorStop(.5,"rgba(255,255,255,0.04)"),d.addColorStop(1,"rgba(0,0,0,0.18)"),n.fillStyle=d,n.fillRect(h,0,43,t)}}function Sa({largeur:s=.95,hauteur:e=6,yHaut:t=6.3,ancre:n=-1,lueur:i=0,phase:r=0,portion:o=1}={}){let l=new it(s,e,10,30);if(l.translate(0,-e/2,0),o!==1){let E=l.attributes.uv;for(let _=0;_<E.count;_++)E.setY(_,E.getY(_)*o)}let u=l.attributes.position,h=Float32Array.from(u.array),d=TM(),f=new O(l,new Ae({map:d,roughness:.95,side:ui})),g=new O(l,new Ae({map:d,color:5910576,roughness:1,side:Rn,emissive:i?16777215:0,emissiveMap:i?d:null,emissiveIntensity:i})),x=new Be;x.add(f,g);let m=(E,_,y)=>{let P=Math.max(0,Math.min(1,(y-E)/(_-E)));return P*P*(3-2*P)},p=-1;return{groupe:x,face:f,dos:g,deformer(E,_=0,y=1,P=1){let w=Math.round(_*1e3);for(let b=0;b<u.count;b++){let L=h[b*3],T=h[b*3+1],v=L*-n/s+.5,C=-T/e,U=t+T,z=_*.8*(1-m(2.1,4.2,U)),G=-n*(v*s*(1-z)-s/2),ee=P*.018*C*Math.sin(E*1.3+r+C*3.2+v*1.4),B=z*.07*Math.sin(v*Math.PI*5)*(.4+.6*v),K=y*z*.28*Math.sin(v*Math.PI*.5);u.setXYZ(b,G,T+z*.12*v*C,ee+B+K)}u.needsUpdate=!0,w!==p&&(l.computeVertexNormals(),p=w)}}}var Nt=4,Bt=3.5,si=4.3,gl=1.65,ln=.87,Nd=1.95,Bd=-2.3,SM=[{texte:"Apprendre \xE0 Perceval \xE0 tirer \xE0 l'arc.",note:"Penser \xE0 mettre un casque."},{texte:"Trouver une excuse pour ne pas aller \xE0 la F\xEAte de l'Hiver."},{texte:"R\xE9cup\xE9rer 884 charrettes de bouse pour l'anniversaire de Merlin."}],bM={texte:"D\xE9placer le lit avant de partir en voyage\u2011campagne.",note:"Elle insiste."},Od={parchemin:75,grincement:150},zp="kaamelott-avent-chambre-passage-trouve",Vp={textures:["mur","sol","bois","bois-sombre"]};function fr(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function pr(s,e){let t=new xn(s);return t.colorSpace=At,t.anisotropy=4,e&&(t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1])),t}var wM=s=>Math.max(0,Math.min(255,Math.round(s)));function Gp(s,e,t=null){let n=qt(e),i=512,r=256,[o,a]=fr(i,r);if(a.fillStyle=`rgb(${s.join(",")})`,a.fillRect(0,0,i,r),t)for(let c=0;c<14;c++){let l=n()*i,u=n()*r,h=30+n()*50,d=a.createRadialGradient(l,u,4,l,u,h);d.addColorStop(0,`rgba(${t.join(",")},0.65)`),d.addColorStop(1,`rgba(${t.join(",")},0)`),a.fillStyle=d,a.fillRect(l-h,u-h,h*2,h*2)}for(let c=0;c<9e3;c++){let l=n()*i,u=n()*r,h=6+n()*14,d=(n()-.5)*80;a.strokeStyle=`rgba(${s.map(f=>wM(f+d)).join(",")},0.5)`,a.lineWidth=1+n()*1.4,a.beginPath(),a.moveTo(l,u),a.quadraticCurveTo(l+(n()-.5)*6,u+h/2,l+(n()-.5)*9,u+h),a.stroke()}return pr(o)}function RM(s=4){let e=qt(s),t=256,n=256,[i,r]=fr(t,n);r.fillStyle="#ece6da",r.fillRect(0,0,t,n);for(let o=0;o<n;o+=2)r.fillStyle=`rgba(120,105,80,${.03+e()*.04})`,r.fillRect(0,o,t,1);for(let o=0;o<t;o+=2)r.fillStyle=`rgba(120,105,80,${.02+e()*.03})`,r.fillRect(o,0,1,n);for(let o=0;o<9;o++){let a=e()*t,c=10+e()*30,l=r.createLinearGradient(a-c,0,a+c,0);l.addColorStop(0,"rgba(90,75,55,0)"),l.addColorStop(.5,"rgba(90,75,55,0.10)"),l.addColorStop(1,"rgba(90,75,55,0)"),r.fillStyle=l,r.fillRect(a-c,0,2*c,n)}return pr(i)}function AM(){let s=qt(29),e=256,t=256,[n,i]=fr(e,t);i.fillStyle="#7e1418",i.fillRect(0,0,e,t);for(let r=0;r<2500;r++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,200,180"},${s()*.06})`,i.fillRect(s()*e,s()*t,2,2);for(let r=0;r<7;r++){let o=(r+.5)*(e/7)+(s()-.5)*10,a=14,c=i.createLinearGradient(o-a,0,o+a,0);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.25)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(o-a,t*.45,2*a,t)}return i.fillStyle="#b8902f",i.fillRect(0,t-14,e,6),pr(n)}function CM(){let s=qt(61),e=512,t=384,[n,i]=fr(e,t);i.fillStyle="#5a1c16",i.fillRect(0,0,e,t),i.strokeStyle="#c09048",i.lineWidth=10,i.strokeRect(22,22,e-44,t-44),i.strokeStyle="#1f2c48",i.lineWidth=14,i.strokeRect(44,44,e-88,t-88),i.fillStyle="#2a3a5a";for(let r=0;r<4;r++)for(let o=0;o<3;o++){let a=120+r*92,c=120+o*72;i.beginPath(),i.moveTo(a,c-26),i.lineTo(a+34,c),i.lineTo(a,c+26),i.lineTo(a-34,c),i.closePath(),i.fill(),i.fillStyle="#c09048",i.fillRect(a-4,c-4,8,8),i.fillStyle="#2a3a5a"}for(let r=0;r<9e3;r++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,230,200"},${s()*.08})`,i.fillRect(s()*e,s()*t,2,2);return pr(n)}function PM(){let s=qt(73),e=256,t=512,[n,i]=fr(e,t),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#30436e"),r.addColorStop(1,"#151d33"),i.fillStyle=r,i.fillRect(0,0,e,t);let o=i.createRadialGradient(170,110,4,170,110,70);o.addColorStop(0,"#f4f2e6"),o.addColorStop(.25,"#d8dcec"),o.addColorStop(1,"rgba(120,140,190,0)"),i.fillStyle=o,i.fillRect(0,0,e,t);for(let a=0;a<40;a++)i.fillStyle=`rgba(255,255,255,${.3+s()*.6})`,i.fillRect(s()*e,s()*t*.6,2,2);for(let a=0;a<16;a++)for(let c=0;c<8;c++)i.fillStyle=`rgba(255,255,255,${s()*.06})`,i.fillRect(c*32+2,a*32+2,28,28);i.strokeStyle="#121010",i.lineWidth=4;for(let a=0;a<=e;a+=32)i.beginPath(),i.moveTo(a,0),i.lineTo(a,t),i.stroke();for(let a=0;a<=t;a+=32)i.beginPath(),i.moveTo(0,a),i.lineTo(e,a),i.stroke();return i.lineWidth=14,i.strokeRect(0,0,e,t),pr(n)}function IM(){let s=qt(91),e=512,t=256,[n,i]=fr(e,t);i.clearRect(0,0,e,t);for(let o of[18,t-22])for(let a=0;a<12;a++){let c=o+(s()-.5)*26;i.strokeStyle=`rgba(225,215,195,${.1+s()*.18})`,i.lineWidth=1+s()*2,i.beginPath(),i.moveTo(0,c);for(let l=0;l<=e;l+=32)i.lineTo(l,c+(s()-.5)*3);i.stroke()}let r=i.createLinearGradient(0,0,e,0);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.12,"rgba(0,0,0,1)"),r.addColorStop(.8,"rgba(0,0,0,0.85)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-in",i.fillStyle=r,i.fillRect(0,0,e,t),pr(n)}function kp(s){let e=qt(s),t=256,n=320,[i,r]=fr(t,n),o=r.createRadialGradient(t/2,n/2,10,t/2,n/2,t);o.addColorStop(0,"#f2e6c6"),o.addColorStop(1,"#cdb07a"),r.fillStyle=o,r.fillRect(0,0,t,n),r.strokeStyle="rgba(70,40,15,0.8)",r.lineWidth=2;for(let a=40;a<n-30;a+=24){let c=26+e()*10,l=t-30-e()*70;for(;c<l;){let u=8+e()*26;r.beginPath(),r.moveTo(c,a+(e()-.5)*2),r.lineTo(c+u,a+(e()-.5)*2),r.stroke(),c+=u+6}}return pr(i)}function Wp({decor:s=[],res:e,moteur:t}){let n=new Be,i=[],r=(I,j=n)=>(j.add(I),I),o=(I,j,ne,ye,He,Ke,pt,Mt=0,Ot=n)=>{let S=new O(new Ce(I,j,ne),ye);return S.position.set(He,Ke,pt),S.rotation.y=Mt,r(S,Ot)},a=(I,j,ne=18)=>new O(new Ui(I.map(([ye,He])=>new ve(ye,He)),ne),j),c=(I,j,ne=10723482,ye=1.6)=>e.materiau("mur",I,j,{color:ne,roughness:.95,relief:ye}),l=e.materiau("bois-sombre",1,1,{color:4074014,roughness:.7}),u=e.materiau("bois-sombre",.35,1.2,{color:4862498,roughness:.72}),h=e.materiau("bois-sombre",1.4,.4,{color:4074014,roughness:.7,emissive:16758864,emissiveIntensity:0});h.emissiveMap=h.map;let d=e.materiau("bois-sombre",1,1,{color:5913640,roughness:.75}),f=e.materiau("bois",1,1,{color:9069638,roughness:.8}),g=Gn.FER,x=Gn.OR,m=RM(),p=new Ae({map:m,color:15920870,roughness:.9}),E=new Ae({color:15786690,roughness:.6,emissive:2759176}),_=new Ae({color:8158071,metalness:.75,roughness:.5});r(new Ni(11121868,1709330,.5));let y=r(new zn(16770764,34,12,.72,.95,1.2));y.position.set(ln-.6,si-.15,.3),y.target.position.set(ln+.6,.7,-Bt+1.2),r(y.target),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.bias=-4e-4,y.shadow.normalBias=.02,y.shadow.camera.near=1,y.shadow.camera.far=12;let P=r(new cn(16749640,30,12,1.5));P.position.set(-Nt+.75,.85,0),P.castShadow=!0,P.shadow.mapSize.set(512,512),P.shadow.bias=-.002,P.shadow.normalBias=.03,P.shadow.camera.near=.3,P.shadow.camera.far=12;let w=r(new cn(16756838,6.5,5.5,1.6));w.position.set(ln-1.45,1.25,-Bt+.85);let b=r(new zn(10466536,20,9,.55,.8,1.4));b.position.set(Nt-.2,3.2,Bd),b.target.position.set(Nt-1.9,0,Bd+1.3),r(b.target);let L=[],T=(I,j,ne,ye=.22,He=n,Ke=.035)=>{let pt=new O(new Pe(Ke,Ke,ye,10),E);pt.position.set(I,j+ye/2,ne),r(pt,He);let Mt=fn(.2);Mt.position.set(I,j+ye+.06,ne),r(Mt,He),i.push(Mt)},v=new O(new it(2*Nt,2*Bt),e.materiau("sol",2*Nt/3.2,2*Bt/3.2,{color:7827562,roughness:1,relief:.9}));v.rotation.x=-Math.PI/2,v.userData.sol=!0,r(v);let C=(I,j,ne,ye)=>{let He=new O(new it(I,si),c(I/3,si/3));return He.position.set(j,si/2,ne),He.rotation.y=ye,He.userData.mur=!0,r(He)};C(2*Nt,0,Bt,Math.PI),C(2*Bt,-Nt,0,Math.PI/2),C(2*Bt,Nt,0,-Math.PI/2);let U=.45,z=1.45,G=new Dt;G.moveTo(-Nt,0),G.lineTo(Nt,0),G.lineTo(Nt,si),G.lineTo(-Nt,si),G.closePath();let ee=new fi;ee.moveTo(ln-U,.001),ee.lineTo(ln-U,z),ee.absarc(ln,z,U,Math.PI,0,!0),ee.lineTo(ln+U,.001),ee.closePath(),G.holes.push(ee);let B=new Sn(G,20);{let I=B.attributes.uv,j=B.attributes.position;for(let ne=0;ne<I.count;ne++)I.setXY(ne,(j.getX(ne)+Nt)/(2*Nt),j.getY(ne)/si)}let K=new O(B,c(2*Nt/3,si/3));K.position.set(0,0,-Bt),K.userData.mur=!0,r(K);let N=new O(new it(2*Nt,2*Bt),e.materiau("bois-sombre",4,3,{color:2891801}));N.rotation.x=Math.PI/2,N.position.y=si,N.userData.mur=!0,r(N);let W=e.materiau("bois",4,1,{color:4534303});for(let I=-Bt+1.1;I<Bt;I+=2.2)o(2*Nt,.42,.34,W,0,si-.21,I);let Z=c(4,.12,9077884,1.2);o(2*Nt,.2,.1,Z,0,.1,Bt-.05),o(.1,.2,2*Bt,Z,Nt-.05,.1,0);let ue=new Be;ue.position.set(ln,0,0),r(ue);let Me=2.1,Ge=-Bt+.06,ie=-Bt+2.36,de=.66,Ue=(Ge+ie)/2,me=(I,j,ne,ye,He,Ke,pt)=>o(I,j,ne,ye,He,Ke,pt,0,ue);me(Me-.1,.46,ie-Ge-.12,l,0,.26,Ue+.04),me(.08,.5,ie-Ge-.1,l,-Me/2+.04,.28,Ue+.05),me(.08,.5,ie-Ge-.1,h,Me/2-.04,.28,Ue+.05);for(let I of[-1,1]){me(.13,2.2,.13,l,I*(Me/2-.02),1.1,Ge+.07);let j=new O(new Oe(.085,12,8),l);j.position.set(I*(Me/2-.02),2.27,Ge+.07),r(j,ue),me(.13,.86,.13,I>0?h:l,I*(Me/2-.02),.43,ie-.06);let ne=new O(new Oe(.075,12,8),l);ne.position.set(I*(Me/2-.02),.9,ie-.06),r(ne,ue)}{let I=[],ne=(Me-.3)/7;for(let ye=0;ye<7;ye++){let He=new Ce(ne-.012,1.62,.07);He.translate(-Me/2+.15+ne*(ye+.5),.5+.81,Ge+.06),I.push(He)}r(new O(Cn(I),u),ue),me(Me-.1,.13,.12,l,0,2.12,Ge+.07),me(Me-.1,.09,.1,l,0,.98,Ge+.1)}me(Me-.2,.24,.07,l,0,.6,ie-.06),me(Me-.1,.07,.11,l,0,.74,ie-.06),me(Me-.2,.16,ie-Ge-.22,p,0,de-.08,Ue+.02);for(let I of[-1,1]){let j=new O(new Oe(.5,20,12),p);j.scale.set(.82,.36,.3),j.rotation.x=-.5,j.position.set(I*.45,de+.2,Ge+.33),r(j,ue);let ne=new O(new Oe(.5,18,10),p);ne.scale.set(.78,.28,.24),ne.rotation.x=-.25,ne.position.set(I*.45,de+.08,Ge+.42),r(ne,ue)}let qe=Ge+.85;me(Me-.12,.2,ie-qe-.12,p,0,de+.04,(qe+ie)/2-.06);{let I=new O(new Pe(.05,.05,Me-.1,12),p);I.rotation.z=Math.PI/2,I.position.set(0,de+.13,qe+.02),r(I,ue)}let nt=new Ae({map:Gp([168,82,34],5,[70,30,12]),roughness:1}),Je=new Ae({map:Gp([58,42,32],12),roughness:1});{let I=new O(new Ce(Me+.02,.06,.62),nt);I.position.set(0,de+.165,qe+.8),I.rotation.x=.03,I.rotation.y=-.03,r(I,ue);for(let ne of[-1,1]){let ye=new O(new Ce(.05,.34,.6),nt);ye.position.set(ne*(Me/2+.03),de,qe+.8),r(ye,ue)}let j=new O(new Ce(Me-.3,.07,.34),Je);j.position.set(.12,de+.17,ie-.3),j.rotation.y=.06,r(j,ue)}let ft=[],_e=(I,j)=>{let ne=_o(j);return ne.groupe.position.set(I,0,Ge+.8),ne.groupe.rotation.y=Math.PI,r(ne.groupe,ue),ft.push(ne),ne},Te=_e(-.47,{robe:3819104,garniture:3029070,peau:14066818,cheveux:3022098,coiffure:"court",barbe:"courte",jupe:!0,gauche:"table",droit:"table",penche:.26,assise:.66,phase:.8,regard:.25});_e(.47,{robe:15657180,garniture:14867661,peau:14858138,cheveux:5910552,coiffure:"long",jupe:!0,carrure:.92,gauche:"croise",droit:"croise",penche:.3,assise:.66,phase:2.6,regard:-.75});{let I=new O(new it(.34,.26),new Ae({map:kp(3),roughness:.9,side:un}));I.position.set(0,.66+.4,-.6),I.rotation.x=Math.PI/2+.75,I.rotation.y=Math.PI,Te.groupe.add(I)}let D=fn(1.6);D.material.opacity=0,D.userData.ignorerOmbre=!0,D.position.set(Me/2+.1,.55,Ue+.2),D.scale.set(1.2,1.4,1),r(D,ue);let We={type:"objet",toucher:()=>J()};ue.traverse(I=>{I.isMesh&&(I.userData.action=We)});let fe=new Be;fe.position.set(ln-1.5,0,-Bt+.78),r(fe);let Fe=.68;o(.56,.04,.5,d,0,Fe,0,0,fe);for(let I of[-1,1])for(let j of[-1,1])o(.05,Fe,.05,d,I*.23,Fe/2,j*.2,0,fe);let Ne=new Ae({map:AM(),roughness:.95});o(.62,.012,.56,Ne,0,Fe+.026,0,0,fe);for(let[I,j,ne,ye,He]of[[.62,.012,0,.28,0],[.62,.012,0,-.28,0],[.56,.012,.31,0,Math.PI/2],[.56,.012,-.31,0,Math.PI/2]]){let Ke=o(I,.3,j,Ne,ne,Fe-.12,ye,He,fe);Ke.rotation.y=He}let De=[];{let ne=Fe+.035,ye=new O(new Pe(.05,.08,.03,14),g);ye.position.set(-.12,ne+.015,-.08),fe.add(ye);let He=new O(new Pe(.012,.012,.22,6),g);He.position.set(-.12,ne+.13,-.08),fe.add(He),o(.2,.02,.02,g,-.12,ne+.24,-.08,0,fe);let Ke=new Pt({color:16766090,transparent:!0,opacity:.95});for(let[pt,Mt]of[[-.09,.18],[.09,.13]]){let Ot=new O(new Pe(.022,.022,Mt,10),E);Ot.position.set(-.12+pt,ne+.26+Mt/2,-.08),fe.add(Ot);let S=new Be;S.position.set(-.12+pt,ne+.26+Mt+.005,-.08),fe.add(S);let F=new O(new Xt(.016,.075,8),Ke);F.position.y=.037,S.add(F),F.userData.ignorerOmbre=!0;let te=fn(.2);te.position.y=.07,S.add(te),i.push(te),De.push({pivot:S,cone:F,f:te,phase:pt*40})}}{let I=new Be;I.position.set(.14,Fe+.035,-.1),I.rotation.z=.05;let j=new O(new Pe(.085,.08,.04,22,1,!0),x);j.position.y=.02,I.add(j);for(let ne=0;ne<8;ne++){let ye=ne/8*Math.PI*2,He=new O(new Xt(.016,.05,4),x);He.position.set(Math.sin(ye)*.083,.06,Math.cos(ye)*.083),I.add(He);let Ke=new O(new Oe(.01,6,4),x);Ke.position.set(Math.sin(ye)*.083,.09,Math.cos(ye)*.083),I.add(Ke)}fe.add(I)}let Re=new Ae({map:kp(8),roughness:.9,emissive:16760928,emissiveIntensity:0}),A=new O(new it(.2,.25),Re);A.rotation.x=-Math.PI/2,A.rotation.z=.25,A.position.set(.06,Fe+.036,.12),fe.add(A);{let I=a([[0,0],[.035,0],[.04,.03],[.03,.05],[.015,.055],[.018,.062],[0,.06]],new Ae({color:1841688,roughness:.3}),14);I.position.set(.2,Fe+.035,.14),fe.add(I);let j=new O(new Xt(.018,.26,6),new Ae({color:15262420,roughness:.8}));j.scale.z=.25,j.position.set(.17,Fe+.17,.12),j.rotation.z=.45,fe.add(j)}let M=new O(new Ce(.5,.35,.45),new Pt);M.visible=!1,M.position.set(.02,Fe+.15,.06),fe.add(M);let Y={type:"objet",toucher:()=>re()};for(let I of[A,M])I.userData.action=Y;let se=(I,j,ne,ye,He=6)=>{let Ke=new Be;Ke.position.set(I,j,ne),Ke.rotation.y=ye,o(.07,.5,.03,g,0,0,.015,0,Ke),o(.04,.04,.28,g,0,-.12,.15,0,Ke);let pt=new O(new Pe(.13,.1,.03,16),g);pt.position.set(0,-.1,.3),Ke.add(pt);for(let[Ot,S,F]of[[-.07,0,.18],[.07,0,.23]])T(Ot,-.085,.3+S,F,Ke,.024);r(Ke);let Mt=r(new cn(16764824,7,He,1.5));Mt.position.set(I+Math.sin(ye)*.55,j+.4,ne+Math.cos(ye)*.55),L.push(Mt)};se(-1.35,2.6,-Bt,0,5),se(Nt,2.5,-.4,-Math.PI/2,5);let oe=new Be;oe.position.set(-Nt,0,0),oe.rotation.y=Math.PI/2,r(oe);let le=c(.2,.6,11906465);for(let I of[-1,1])o(.42,1.7,.7,le,I*1.1,.85,.35,0,oe),o(.52,.14,.8,le,I*1.1,1.7,.4,0,oe);let je=new O(new it(1.8,1.75),new Ae({color:1379592,roughness:1}));je.position.set(0,.875,.02),r(je,oe),o(2.7,.36,.85,c(1,.15,12432550),0,1.95,.42,0,oe);let Le=new Dt;Le.moveTo(0,0),Le.lineTo(.84,0),Le.lineTo(.42,si-2.13),Le.lineTo(0,si-2.13),Le.closePath();let q=new an(Le,{depth:2.5,bevelEnabled:!1});q.rotateY(-Math.PI/2),q.translate(1.25,2.13,0),r(new O(q,c(.8,.8,13222066)),oe),o(2.9,.09,.96,c(1,.1,10130055),0,2.17,.48,0,oe),o(2.4,.07,1.2,c(1,.45,8287852),0,.035,.72,0,oe);for(let I of[-.32,0,.32]){let j=new O(new Pe(.085,.095,.8,8),d);j.rotation.z=Math.PI/2,j.rotation.y=I*.6,j.position.set(I*.3,.17+Math.abs(I)*.05,.5),r(j,oe)}for(let I of[-.55,.55])o(.045,.4,.5,g,I,.22,.5,0,oe);for(let[I,j,ne]of[[0,.9,.45],[-.32,.65,.38],[.32,.7,.38],[.1,.45,.72]]){let ye=fn(j);ye.position.set(I,ne,.5),r(ye,oe),i.push(ye)}for(let[I,j]of[[-1.05,.2],[1,.26]])T(I,2.22,.75,j,oe);{let I=a([[0,0],[.06,0],[.075,.08],[.06,.17],[.04,.2],[.045,.22],[0,.2]],new Ae({color:7228468,roughness:.55}));I.position.set(-.6,2.22,.7),r(I,oe)}{let ye=Bd,He=new Dt;He.moveTo(-.92/2,0),He.lineTo(.92/2,0),He.lineTo(.92/2,1.7),He.absarc(0,1.7,.92/2,0,Math.PI,!1),He.closePath();let Ke=new Sn(He,16);{let S=Ke.attributes.uv,F=Ke.attributes.position;for(let te=0;te<S.count;te++)S.setXY(te,(F.getX(te)+.92/2)/.92,F.getY(te)/(1.7+.92/2))}let pt=new O(Ke,new Pt({map:PM(),color:12107992}));pt.position.set(Nt-.02,1.45,ye),pt.rotation.y=-Math.PI/2,r(pt);let Mt=new Dt;Mt.moveTo(-.92/2-.2,-.1),Mt.lineTo(.92/2+.2,-.1),Mt.lineTo(.92/2+.2,1.7),Mt.absarc(0,1.7,.92/2+.2,0,Math.PI,!1),Mt.closePath(),Mt.holes.push(He);let Ot=new O(new an(Mt,{depth:.22,bevelEnabled:!1,curveSegments:16}),c(1/1.5,1/1.5,11840930));Ot.position.set(Nt-.22,1.45,ye),Ot.rotation.y=-Math.PI/2,r(Ot),o(.36,.1,.92+.5,c(1,.1,11840930),Nt-.16,1.45-.05,ye)}{let I=new Be;I.position.set(-1.7,0,Bt-.3),I.rotation.y=Math.PI,r(I),o(1.35,2.1,.55,d,0,1.15,0,0,I),o(1.45,.1,.62,d,0,2.25,0,0,I),o(1.45,.1,.6,d,0,.05,0,0,I);let j=e.materiau("bois-sombre",.4,1,{color:3811356});for(let ne of[-1,1]){o(.58,1.75,.03,j,ne*.32,1.17,.28,0,I);for(let He of[.55,1.75])o(.32,.05,.02,g,ne*.5,He,.3,0,I);let ye=new O(new It(.035,.008,6,12),g);ye.position.set(ne*.07,1.2,.31),I.add(ye)}}{let I=new Be;I.position.set(Nt-.38,0,2.45),I.rotation.y=-Math.PI/2,r(I),o(1.15,.5,.55,d,0,.3,0,0,I);let j=new O(new Pe(.28,.28,1.17,16,1,!1,-Math.PI/2,Math.PI),d);j.rotation.z=Math.PI/2,j.scale.set(1,1,.98),j.position.set(0,.55,0),I.add(j);for(let ne of[-.45,0,.45]){o(.06,.52,.57,g,ne,.3,0,0,I);let ye=new O(new Pe(.29,.29,.06,16,1,!0,-Math.PI/2,Math.PI),g);ye.rotation.z=Math.PI/2,ye.position.set(ne,.55,0),I.add(ye)}for(let ne of[.08,.1])o(.1,.1,.02,g,0,.45+ne,.29,0,I);for(let ne of[-1,1])for(let ye of[-1,1])o(.08,.06,.08,d,ne*.52,.03,ye*.22,0,I)}{let I=new O(new it(2.8,1.9),new Ae({map:CM(),roughness:1}));I.rotation.x=-Math.PI/2,I.position.set(ln-.25,.006,-.12),r(I),I.userData.sol=!0}let ge=new Ae({map:IM(),transparent:!0,depthWrite:!1,roughness:1,opacity:0}),Q=new O(new it(Nd+.3,ie-Ge),ge);Q.rotation.x=-Math.PI/2,Q.position.set(ln+Me/2+(Nd+.3)/2-.25,.004,(Ge+ie)/2),Q.userData.ignorerOmbre=!0,Q.renderOrder=1,r(Q);{let I=DM(),j=new Be;j.position.set(-3.22,0,2.62),j.rotation.y=2.25,r(j);let ne=c(.22,.22,12169894,.8);o(.9,.12,.62,ne,0,.06,0,0,j),o(.78,.62,.5,ne,0,.43,0,0,j),o(.9,.1,.62,ne,0,.79,0,0,j),I.position.y=.84,j.add(I)}let he={};for(let[I,j,ne,ye]of[[11,-2.6,-Bt,0],[12,.35,Bt,Math.PI],[13,Nt,.85,-Math.PI/2]]){let He=Os(I,j,ne,ye);r(He.groupe),he[I]=He}let Ee=hr(2.6,Bt,Math.PI,"","retour");r(Ee.groupe);let ke=LM({res:e,add:r,flammes:i}),Ie=new Be;Ie.position.set(ln+U,0,-Bt-.03),r(Ie);{let I=e.materiau("bois-sombre",.5,1,{color:3811354,roughness:.85,side:un}),j=new O(new Ce(2*U,z,.05),I);j.position.set(-U,z/2,0),Ie.add(j);let ne=new O(new Pe(U,U,.05,16,1,!1,-Math.PI/2,Math.PI),I);ne.rotation.x=-Math.PI/2,ne.position.set(-U,z,0),Ie.add(ne);for(let ye of[.35,1.2]){let He=new O(new Ce(2*U-.1,.05,.02),g);He.position.set(-U,ye,.035),Ie.add(He)}}let et=[{x:ln-.5,z:-Bt+1.05,r:1.2},{x:ln+.5,z:-Bt+1.05,r:1.2}],tt={groupe:(()=>{let I=new Be;return I.position.set(ln,0,-Bt+1.4),I})(),ouverture:0,cible:0,_cible:0,_depart:0,_t0:0,arret:{x:ln-.3,z:.55,yaw:-.05,pitch:-.07},traversee:{x:ln,z:-Bt-.8,yaw:0,pitch:0},parcours:{points:ke.points(ln-.3,.55),duree:8},delaiOuverture:2900,animer(){let I=performance.now()/1e3;this.cible!==this._cible&&(this._cible=this.cible,this._depart=this.ouverture,this._t0=I);let j=this.cible>this._depart,ne=(I-this._t0)/(j?2.8:2.2);this.ouverture=j?Math.min(this.cible,this._depart+ne):Math.max(this.cible,this._depart-ne)}},mt=I=>I*I*(3-2*I),V=I=>Math.max(0,Math.min(1,I)),ze=!1;try{ze=!!localStorage.getItem(zp)}catch{}let ae=()=>!!tt.jour&&t?.estOuverte(tt.jour),R=0,X=4;function J(){if(!ae()){t?.toast("Chut ! Le roi lit."),R=Math.max(R,.25);return}ze=!0;try{localStorage.setItem(zp,"1")}catch{}t?.passer()}function re(){let I=[...SM,...ae()?[{...bM,ajout:!0}]:[]],j=ye=>String(ye).replace(/[&<>"']/g,He=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[He]),ne=`<h3>Choses \xE0 faire</h3><p class="de">\u2014 de la main du roi</p><ul>${I.map(ye=>{let He=ye.barre?`<del>${j(ye.texte)}</del>`:j(ye.texte);return`<li${ye.ajout?' class="ajout"':""}>${He}${ye.note?`<span class="note">${j(ye.note)}</span>`:""}</li>`}).join("")}</ul>`;t?.allerA({x:fe.position.x+.3,z:fe.position.z+1.35,yaw:.15,pitch:-.62},()=>t.lire(ne,{bouton:"Reposer le parchemin"}))}let pe=40,Se=new Float32Array(pe*3),be=new Float32Array(pe).fill(9),Xe=new Jt;Xe.setAttribute("position",new Ft(Se,3));let gt=new ns(Xe,new Hi({color:14208440,size:.03,transparent:!0,opacity:.8,depthWrite:!1}));gt.userData.ignorerOmbre=!0,gt.frustumCulled=!1,r(gt);let Zt=()=>{let I=Math.random;for(let j=0;j<pe;j++)Se[j*3]=ln+(I()-.5)*1.6,Se[j*3+1]=2.3+I()*.5,Se[j*3+2]=-Bt+.05+I()*.12,be[j]=-I()*.8},tn=[[-Nt,1.9,-2.3,Math.PI/2]];s.slice(0,tn.length).forEach((I,j)=>{let[ne,ye,He,Ke]=tn[j];r(Gs(ne,ye,He,Ke,I.replique,I.personnage))});let k=Fs(0,.45,0,45);k.objet.rotation.y=Math.PI/2,k.objet.position.set(-Nt+.55,0,0),r(k.objet);let xe=zs({minX:-Nt+1,maxX:Nt-1,minY:.4,maxY:si-1,minZ:-Bt+1,maxZ:Bt-1},160);r(xe.objet),n.traverse(I=>{if(!I.isMesh||I.userData.ignorerOmbre)return;I.receiveShadow=!0;let j=[].concat(I.material).every(ne=>ne.isMeshBasicMaterial);I.castShadow=!I.userData.mur&&!I.userData.sol&&!j&&I!==N}),ke.groupe.traverse(I=>{I.isMesh&&(I.castShadow=!1)}),v.castShadow=!1;let we=0;return{groupe:n,cases:he,porte:tt,porteRetour:Ee,sol:v,entree:{x:2.5,z:1.4,yaw:.55,pitch:-.03},depart:{x:1.9,z:1.6,yaw:.42,pitch:-.04},lumieresOmbre:{fortes:[P],legeres:[y]},limites:{minX:-Nt+.7,maxX:Nt-.7,minZ:-Bt+.7,maxZ:Bt-.7},obstacles:[...et,{x:ln-1.5,z:-Bt+.78,r:.55},{x:-Nt+.5,z:0,r:1.3},{x:-1.7,z:Bt-.3,r:.85},{x:Nt-.38,z:2.45,r:.7},{x:-3.22,z:2.62,r:.85}],brouillard:526346,animer(I){let j=Math.min(.05,Math.max(0,I-we));we=I,ks(i,I),k.animer(j,I),xe.animer(j,I),P.intensity=30+6*Math.sin(I*11.7)+4*Math.sin(I*5.3),w.intensity=6.5+.7*Math.sin(I*13.1)+.5*Math.sin(I*7.7),L.forEach((F,te)=>{F.intensity=7+1*Math.sin(I*(9+te)+te*2)+.6*Math.sin(I*21+te)}),ke.animer(I);for(let F of ft)F.animer(I);let ne=tt.ouverture,ye=Nd*mt(V(ne/.72)),He=ne>.001&&ne<.72;ue.position.x=ln+ye+(He?Math.sin(I*47)*.006:0),Ie.rotation.y=-1.45*mt(V((ne-.72)/.28)),et[0].x=ln-.5+ye,et[1].x=ln+.5+ye;let Ke=ae(),pt=Ke&&!ze,Mt=t?.tempsDuJour?.()||0,Ot=.5+.5*Math.sin(I*2.6),S=pt&&Mt>Od.grincement?1.6:1;h.emissiveIntensity=pt?(.18+.4*Ot)*S:0,D.material.opacity=pt?(.06+.1*Ot)*S:0,ge.opacity+=((Ke?.85:0)-ge.opacity)*Math.min(1,j*2),Re.emissiveIntensity=pt&&Mt>Od.parchemin?.15+.25*Ot:0;for(let F of De)F.cone.scale.set(1,1+.15*Math.sin(I*11+F.phase),1);pt&&Mt>Od.grincement&&ne<.01&&(X-=j,X<=0&&(X=11+Math.random()*5,R=.7,Zt())),R>0?(R=Math.max(0,R-j),ue.position.x+=Math.sin(I*61)*.012*Math.min(1,R*3),ue.rotation.y=Math.sin(I*43)*.004*Math.min(1,R*3)):ue.rotation.y=0;for(let F=0;F<pe;F++)if(!(be[F]>3)){if(be[F]+=j,be[F]<0){Se[F*3+1]=9;continue}Se[F*3+1]=Math.max(.01,Se[F*3+1]-j*(.5+be[F]*.6)),Se[F*3]+=Math.sin(I*2+F)*j*.05,be[F]>3&&(Se[F*3+1]=-5)}Xe.attributes.position.needsUpdate=!0}}}function LM({res:s,add:e,flammes:t}){let n=new Be;e(n);let i=ln,r=.55,o=-Bt,a=1,c=14,l=.3,u=.2,h=o-a,d=h-c*l,f=d-1.7,g=f-1,x=-c*u,m=(W,Z)=>s.materiau("mur",W,Z,{color:9341313,roughness:.95,relief:1.6}),p=s.materiau("sol",1/1.6,1/1.6,{color:9406332,roughness:1,relief:.9}),E=x-.2,_=2.2,y=o-g;for(let W of[-1,1]){let Z=new O(new it(y,_-E),m(y/2.6,(_-E)/2.6));Z.position.set(i+W*r,(_+E)/2,(o+g)/2),Z.rotation.y=-W*Math.PI/2,n.add(Z)}let P=new O(new it(2*r,_-E),new Pt({color:788229}));P.position.set(i,(_+E)/2,g),n.add(P);let w=[],b=(W,Z,ue,Me=.3)=>{let Ge=new Ce(2*r,Me,W-Z);Ge.translate(i,ue-Me/2,(W+Z)/2),w.push(Ge)};b(o+.02,h,0);for(let W=0;W<c;W++)b(h-W*l,h-(W+1)*l-.02,-(W+1)*u,u+.05);b(d,g,x,.3),n.add(new O(Cn(w),p));let L=m(.6,1.2),T=(W,Z,ue)=>{let Me=new O(new it(2*r,W-Z),L);Me.rotation.x=Math.PI/2,Me.position.set(i,ue,(W+Z)/2),n.add(Me)};T(o,h,2.05);let v=new O(new it(2*r,Math.hypot(h-d,2.05-(x+2.05))),L);v.position.set(i,(2.05+x+2.05)/2,(h+d)/2),v.rotation.x=Math.PI/2-Math.atan2(-x,h-d),n.add(v),T(d,g,x+2.05);{let W=new Dt;W.moveTo(-r,0),W.lineTo(r,0),W.lineTo(r,2.05),W.lineTo(-r,2.05),W.closePath();let Z=new fi;Z.moveTo(-r,.001),Z.lineTo(-r,1.35),Z.absarc(0,1.35,r,Math.PI,0,!0),Z.lineTo(r,.001),Z.closePath(),W.holes.push(Z);let ue=new O(new Sn(W,16),m(.4,.8));ue.position.set(i,x,f),n.add(ue)}let C=[];for(let W of[-1,1]){let Z=Sa({largeur:.95,hauteur:1.97,yHaut:9,ancre:W,lueur:.45,phase:W*1.3,portion:.317741935483871});Z.groupe.position.set(i+W*.485,x+2.05,f-.12),Z.groupe.rotation.y=Math.PI,n.add(Z.groupe),C.push(Z)}let U=new O(new it(1.8,2.4),new Pt({map:sl()}));U.position.set(i,x+1.1,f-.55),n.add(U);let z=new cn(16756848,3.2,2.6,1.5);z.position.set(i,x+.18,f+.1),n.add(z);let G=new Be;G.position.set(i-r+.02,-.5+1.5,h-6*l),G.rotation.y=Math.PI/2,n.add(G);let ee=new O(new Ce(.07,.07,.26),Gn.FER);ee.position.set(0,0,.13),G.add(ee);let B=new O(new Pe(.035,.028,.45,8),new Ae({color:4072980,roughness:.9}));B.position.set(0,.13,.28),B.rotation.x=.3,G.add(B);let K=fn(.5);K.position.set(0,.43,.35),G.add(K),t.push(K);let N=new cn(16756848,4,4.5,1.5);return N.position.set(i-r+.5,1.4,h-6*l),n.add(N),{groupe:n,points(W,Z){let ue=[{x:W,y:gl,z:Z},{x:i+.05,y:gl-.03,z:o+1.5},{x:i,y:1.45,z:o+.25},{x:i,y:1.45,z:o-.5},{x:i,y:1.55,z:h+.05}];for(let Me of[4,8,12])ue.push({x:i,y:-Me*u+1.6,z:h-Me*l-.15});return ue.push({x:i,y:x+gl,z:d-.2}),ue.push({x:i,y:x+gl,z:f+.85}),ue},animer(W){N.intensity=4+.6*Math.sin(W*10.3)+.5*Math.sin(W*23),z.intensity=3.2+.4*Math.sin(W*7.1)+.3*Math.sin(W*17);for(let Z of C)Z.deformer(W,0,1,.7)}}}function DM(){let s=(G,ee,B)=>new H(G,ee,B),e=s(0,1,0),t=[],n=(G,ee,B,K,N=14)=>{let W=ee.clone().sub(G),Z=W.length(),ue=new Pe(K,B,Z,N);ue.applyMatrix4(new lt().compose(G.clone().add(ee).multiplyScalar(.5),new mn().setFromUnitVectors(e,W.normalize()),s(1,1,1))),t.push(ue)},i=(G,ee,B=1,K=1,N=1)=>{let W=new Oe(ee,16,12);W.scale(B,K,N),W.translate(G.x,G.y,G.z),t.push(W)},r=(G,ee,B,K,N,W)=>{let Z=B.clone().normalize(),ue=ee.clone().sub(Z.clone().multiplyScalar(ee.dot(Z))).normalize(),Me=ue.clone().cross(Z),Ge=new Oe(1,20,14);Ge.applyMatrix4(new lt().makeScale(K,N,W)),Ge.applyMatrix4(new lt().makeBasis(ue,Z,Me)),Ge.translate(G.x,G.y,G.z),t.push(Ge)},o=s(-.02,.8,.08),a=s(.07,.8,-.08),c=s(-.35,.52,.11),l=s(-.27,.08,.12),u=s(-.43,.03,.14),h=s(.3,.37,-.1),d=s(.68,.17,-.1),f=s(.76,.02,-.1),g=s(-.13,1.22,.02),x=s(-.45,1.05,0),m=s(.12,1.33,-.01),p=s(.39,1.42,-.03),E=s(-.52,.83,.06),_=s(-.42,.6,.12),y=s(-.31,1.22,.02),P=s(-.36,1.32,.05);n(o,c,.09,.062),i(c,.062),n(c,l,.062,.036),i(l,.037),n(l,u,.04,.03),i(u,.031,1.3,.6,1),n(a,h,.09,.062),i(h,.062),n(h,d,.06,.036),i(d,.037),n(d,f,.04,.026),i(f,.027,1.2,.6,1);let w=s(.02,.81,0),b=g.clone().add(x).multiplyScalar(.5),L=b.clone().sub(w),T=g.clone().sub(x);r(w,s(0,0,1),s(.1,1,0),.15,.12,.13),r(w.clone().lerp(b,.38),T,L,.135,.15,.105),r(w.clone().lerp(b,.72),T,L,.175,.15,.115),n(g,x,.07,.068),i(g,.07),i(x,.068),n(y,P,.052,.046),i(P,.082,.95,1.08,.92),i(P.clone().add(s(.025,.03,-.012)),.085,.98,.82,.97),n(g,m,.05,.042),i(m,.042),n(m,p,.04,.03),i(p.clone().add(s(.035,.015,0)),.034,1.2,.8,1),n(x,E,.05,.042),i(E,.042),n(E,_,.04,.03),i(_.clone().add(s(.015,-.04,.01)),.034,.9,1.25,.8);let v=new Pe(.115,.115,.024,28);v.applyMatrix4(new lt().compose(s(.47,1.45,-.04),new mn().setFromEuler(new hi(Math.PI/2-.1,0,.3)),s(1,1,1))),t.push(v),n(s(-.1,0,-.02),s(-.13,.4,0),.075,.06,10);let C=new Ae({color:15921128,roughness:.5}),U=new O(Cn(t.map(G=>G.index?G.toNonIndexed():G)),C),z=new Be;return z.add(U),z.scale.setScalar(1.15),z}var en=(s,e,t)=>new H(s,e,t),UM=en(0,1,0);function Xp(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function qp(s,e=[1,1]){let t=new xn(s);return t.colorSpace=At,t.anisotropy=4,t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1]),t}function NM(){let s=qt(17),e=256,t=256,[n,i]=Xp(e,t);i.fillStyle="#d9d2c4",i.fillRect(0,0,e,t);for(let r=0;r<t;r+=3)i.fillStyle=`rgba(70,55,35,${.06+s()*.08})`,i.fillRect(0,r,e,1);for(let r=0;r<e;r+=3)i.fillStyle=`rgba(70,55,35,${.04+s()*.07})`,i.fillRect(r,0,1,t);for(let r=0;r<26;r++){let o=s()*e,a=s()*t,c=6+s()*26,l=i.createRadialGradient(o,a,1,o,a,c),u=.25+s()*.35;l.addColorStop(0,`rgba(60,42,24,${u})`),l.addColorStop(1,"rgba(60,42,24,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(o,a,c,c*(.5+s()*.6),s()*3,0,7),i.fill()}i.strokeStyle="rgba(40,30,20,0.55)",i.lineWidth=1.5;for(let r=0;r<7;r++){let o=s()*e,a=s()*t,c=10+s()*20;i.beginPath(),i.moveTo(o,a),i.lineTo(o+c,a+(s()-.5)*6),i.stroke();for(let l=0;l<c;l+=4)i.beginPath(),i.moveTo(o+l,a-3),i.lineTo(o+l+1,a+3),i.stroke()}return qp(n,[2,2])}function BM(){let[t,n]=Xp(256,256);n.fillStyle="#e4dfd2",n.fillRect(0,0,256,256);for(let i=0;i<256;i+=16){let r=n.createLinearGradient(i,0,i+16,0);r.addColorStop(0,"rgba(0,0,0,0.32)"),r.addColorStop(.5,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(0,0,0,0.32)"),n.fillStyle=r,n.fillRect(i,0,16,256),n.fillStyle="rgba(40,30,20,0.5)";for(let o=0;o<256;o+=6)n.fillRect(i,o,1,3)}return qp(t,[1,2])}var xl=null;function jp(){return xl||(xl={tissu:new Ae({vertexColors:!0,roughness:.92}),haillon:new Ae({vertexColors:!0,roughness:1,map:NM()}),matelasse:new Ae({vertexColors:!0,roughness:.95,map:BM()}),peau:new Ae({vertexColors:!0,roughness:.62}),acier:new Ae({color:11580342,metalness:.88,roughness:.34}),fer:new Ae({color:3815220,metalness:.7,roughness:.55}),bois:new Ae({color:6965808,roughness:.85}),cuir:new Ae({color:4074010,roughness:.8}),or:new Ae({color:13146940,metalness:.85,roughness:.35}),oeil:new Ae({color:1840144,roughness:.3}),bouche:new Ae({color:2756106,roughness:.8})},xl)}var OM=["tissu","haillon","matelasse","peau"],ba=new Gt;function ct(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return ba.position.set(e,t,n),ba.rotation.set(i,r,o),ba.scale.set(a,c,l),ba.updateMatrix(),s.applyMatrix4(ba.matrix),s}function kn(s,e,t,n,i=10){let r=e.clone().sub(s),o=r.length(),a=new Pe(n,t,o,i),c=new lt().compose(s.clone().add(e).multiplyScalar(.5),new mn().setFromUnitVectors(UM,r.normalize()),en(1,1,1));return a.applyMatrix4(c)}var xi=class{constructor(){this.p={}}ajouter(e,t,n=16777215){var r;let i=t.index?t.toNonIndexed():t;if(i.clearGroups(),OM.includes(e)){let o=new Qe(n),a=i.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;i.setAttribute("color",new Ft(c,3))}for(let o of Object.keys(i.attributes))["position","normal","uv","color"].includes(o)||i.deleteAttribute(o);((r=this.p)[e]||(r[e]=[])).push(i)}vers(e){let t=jp();for(let[n,i]of Object.entries(this.p))e.add(new O(Cn(i),t[n]))}},vo=(s,e)=>new Qe(s).multiplyScalar(e).getHex(),$n=.92,yl=1.42,Fd=1.53;function Yp(s,{matVet:e,vetement:t,jambe:n,chaussure:i,jupe:r=!1,longueur:o=.52,boue:a=!1,matJambe:c="haillon"}){if(r){s.ajouter(e,ct(new Pe(.2,.32,$n+.06-.06,18,1,!0),0,($n+.06)/2+.03,0,0,0,0,1,1,.8),t),s.ajouter(e,ct(new pi(.32,18),0,.06,0,Math.PI/2,0,0,1,.8,1),vo(t,.5));for(let l of[-1,1])s.ajouter("tissu",ct(new Ce(.1,.07,.22),l*.1,.035,-.08),i);return}for(let l of[-1,1]){let u=en(l*.1,$n,0),h=en(l*.115,.5,-.02),d=en(l*.12,.09,.01);s.ajouter(c,kn(u,h,.08,.062,10),n),s.ajouter(c,kn(h,d,.06,.047,10),a?vo(n,.8):n),a&&s.ajouter("haillon",kn(en(l*.12,.08,.01),en(l*.118,.24,0),.055,.058,10),4864552),s.ajouter("tissu",ct(new Ce(.105,.085,.25),l*.12,.042,-.05),i)}s.ajouter(e,ct(new Pe(.185,.245,$n+.08-o,18,1,!0),0,($n+.08+o)/2,0,0,0,0,1,1,.78),t),s.ajouter(e,ct(new pi(.24,18),0,o+.005,0,Math.PI/2,0,0,1,.78,1),vo(t,.45))}function $p(s,{matVet:e,vetement:t,carrure:n=1,ventre:i=0}){let r=n,o=-.04,a=yl-$n,c=.66;return s.ajouter(e,ct(new Pe(.195*r,.165*r+i*.5,a-o,20),0,(o+a)/2,0,0,0,0,1,1,c),t),i&&s.ajouter(e,ct(new Oe(.2,16,12),0,.12,-.04,0,0,0,1*r,.85,.75+i),t),s.ajouter(e,ct(new Oe(.195*r,20,10,0,Math.PI*2,0,Math.PI/2),0,a,0,0,0,0,1,.42,c),t),{rH:.195*r,ap:c}}function Zp(s,{peau:e,cheveux:t=3810326,sourcils:n=t,bouche:i=!0}){s.ajouter("peau",ct(new Oe(.1,20,16),0,.12,0,0,0,0,.86,1.12,.98),e),s.ajouter("peau",ct(new Oe(.03,8,6),0,.12-.015,-.098,0,0,0,.72,1.1,.9),e);for(let o of[-1,1])s.ajouter("oeil",ct(new Oe(.011,8,6),o*.034,.12+.018,-.088)),s.ajouter("tissu",ct(new Ce(.042,.01,.012),o*.036,.12+.043,-.086,0,0,o*.2),n),s.ajouter("peau",ct(new Oe(.022,8,6),o*.085,.12+.005,.005,0,0,0,.5,1,.8),e);return i||s.ajouter("tissu",ct(new Ce(.04,.008,.01),0,.12-.058,-.085),8011316),.12}function Kp(s,{matVet:e,vetement:t,peau:n,manche:i=.5,poing:r=!1,gant:o=null}){let a=en(0,-.29,.02),c=en(0,-.54,-.05),l=en(0,-.6,-.07);s.ajouter(e,kn(en(0,0,0),a,.06,.052,10),t),s.ajouter(e,ct(new Oe(.054,10,8),a.x,a.y,a.z),t);let u=a.clone().lerp(c,i);return s.ajouter(e,kn(a,u,.052,.05,10),t),i<1&&s.ajouter(o?"cuir":"peau",kn(u,c,.04,.034,10),n),s.ajouter(o?"cuir":"peau",ct(new Oe(.045,10,8),l.x,l.y,l.z,0,0,0,r?1:.85,r?.95:1.2,r?1:.75),n),l}var FM={paille(s,e,t){s.ajouter("tissu",ct(new Oe(.1,16,10),0,e-.005,.03,0,0,0,.92,1,.86),t),s.ajouter("haillon",ct(new Pe(.25,.27,.014,22),0,e+.065,.005,-.08,0,.04),13149790),s.ajouter("haillon",ct(new Pe(.095,.115,.11,18),0,e+.12,.005,-.08,0,.04),12097102),s.ajouter("haillon",ct(new Pe(.117,.117,.022,18),0,e+.08,.005,-.08,0,.04),6965802)},coif(s,e){s.ajouter("haillon",ct(new Oe(.113,20,14,0,Math.PI*2,0,Math.PI*.58),0,e+.01,.01,.55,0,0,.93,1.06,1.02),13616816);for(let t of[-1,1])s.ajouter("haillon",kn(en(t*.085,e-.04,-.01),en(t*.03,e-.11,-.06),.008,.008,5),12629662)},chauve(s,e,t){s.ajouter("tissu",ct(new It(.087,.026,8,20,Math.PI*1.25),0,e-.005,.018,Math.PI/2+.25,0,Math.PI*-.125+Math.PI/2-Math.PI*.5,1,1.05,1),t)},hirsute(s,e,t){s.ajouter("tissu",ct(new Oe(.112,20,12,0,Math.PI*2,0,Math.PI*.56),0,e+.014,.012,.7,0,0,.96,1.1,1.06),t),s.ajouter("tissu",ct(new Oe(.1,16,10),0,e-.005,.035,0,0,0,.95,1,.86),t);let n=11,i=()=>(n=n*16807%2147483647)/2147483647;for(let r=0;r<60;r++){let o=Math.acos(1-i()*1.25),a=i()*Math.PI*2,c=Math.sin(o)*Math.sin(a),l=Math.cos(o),u=Math.cos(a)*Math.sin(o);if(u<-.35&&l<.72||u<0&&l<.2)continue;let h=.022+i()*.014;s.ajouter("tissu",ct(new Oe(h,7,5),c*.112,e+.02+l*.118,.015+u*.11,i()*3,i()*3,0,1,1.6,1),t)}},fichu(s,e,t,n){s.ajouter("tissu",ct(new Oe(.1,14,10),0,e-.06,.05,.2,0,0,1,1.1,.7),t),s.ajouter("haillon",ct(new Oe(.114,20,14,0,Math.PI*2,0,Math.PI*.56),0,e+.012,.01,.62,0,0,.95,1.06,1.04),n),s.ajouter("haillon",ct(new Oe(.03,8,6),0,e-.03,.105,0,0,0,1.3,.8,.9),n);for(let i of[-1,1])s.ajouter("haillon",ct(new Xt(.03,.12,6),i*.03,e-.09,.12,.4,0,i*.35),n)}};function zM(s,e,t,n){t==="courte"&&s.ajouter("tissu",ct(new Oe(.088,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),0,e-.01,-.005,.1,0,0,.93,.88,1.02),n),t==="chaume"&&s.ajouter("tissu",ct(new Oe(.087,14,10,0,Math.PI*2,Math.PI*.55,Math.PI*.35),0,e-.005,-.003,.1,0,0,.93,.85,1),vo(n,.75))}function GM(s,{dents:e=3,bois:t=!1,longueur:n=1.75,bas:i=.82}){let r=-i,o=r+n;s.ajouter("bois",kn(en(0,r,0),en(0,o,0),.02,.018,7));let a=t?"bois":"fer",c=e===2?.13:.2;s.ajouter(a,ct(new Ce(c+.03,.035,.03),0,o,0)),t||s.ajouter("fer",kn(en(0,o-.08,0),en(0,o,0),.024,.02,6));for(let l=0;l<e;l++){let u=e===1?0:-c/2+c*l/(e-1),h=en(u,o,0),d=en(u*1.08,o+.18,-.015),f=en(u*1.1,o+.33,-.045);s.ajouter(a,kn(h,d,t?.014:.009,t?.012:.008,5)),s.ajouter(a,kn(d,f,t?.012:.008,.002,5))}}function kM(s,{bas:e=.84}){let t=-e,n=t+2.25;s.ajouter("bois",kn(en(0,t,0),en(0,n,0),.022,.02,7)),s.ajouter("fer",kn(en(0,t,0),en(0,t+.08,0),.026,.024,7));let i=new Dt;i.moveTo(0,-.14),i.lineTo(.12,-.2),i.quadraticCurveTo(.24,0,.12,.2),i.lineTo(0,.13),i.closePath();let r=new an(i,{depth:.012,bevelEnabled:!1,curveSegments:8});s.ajouter("acier",ct(r,.015,n-.14,-.006,0,0,0)),s.ajouter("acier",ct(new Xt(.022,.13,4),-.07,n-.12,0,0,0,Math.PI/2-.25)),s.ajouter("acier",ct(new Xt(.026,.34,4),0,n+.17,0)),s.ajouter("fer",ct(new Ce(.05,.36,.05),0,n-.16,0))}function Jp({vetement:s,jambe:e=5917756,chaussure:t=3022872,peau:n=13672572,cheveux:i=3810326,coiffe:r="hirsute",couleurCoiffe:o=9058858,barbe:a=null,femme:c=!1,tablier:l=12103320,pieces:u=[],carrure:h=1,ventre:d=0,taille:f=1,dents:g=3,fourcheEnBois:x=!1,phase:m=0}){let p=new Be,E=new Be;E.scale.setScalar(f),p.add(E);let _=new xi;Yp(_,{matVet:"haillon",vetement:s,jambe:e,chaussure:t,jupe:c,longueur:.5,boue:!c}),c&&_.ajouter("haillon",ct(new Pe(.24,.29,.66,12,1,!0,Math.PI-.75,1.5),0,.55,.01,0,0,0,1,1,.85),l),_.vers(E);let y=new Be;y.position.y=$n,E.add(y);let P=new xi,{rH:w}=$p(P,{matVet:"haillon",vetement:s,carrure:h,ventre:d});P.ajouter("haillon",ct(new It(.19*h+d*.12,.016,6,22),0,.02,-d*.03,Math.PI/2,0,0,1,.72+d*.2,1),9205334),c&&(P.ajouter("haillon",ct(new Ce(.26,.24,.02),0,.2,-.145-d*.1),l),P.ajouter("haillon",ct(new It(.1,.012,5,18,Math.PI),0,.52,-.03,-Math.PI/2+.3,0,0,1,1,1),l)),P.ajouter("haillon",ct(new It(.08,.018,6,18),0,yl-$n+.045,0,Math.PI/2,0,0,1,.8,1),vo(s,.75)),u.forEach((N,W)=>{let Z=[-.5,.65,2.4,-2.6][W%4],ue=[.3,.12,.34,.18][W%4];P.ajouter("haillon",ct(new Ce(.09+W%2*.03,.08+W%3*.02,.02),Math.sin(Z)*.19*h,ue,-Math.cos(Z)*.135*h,.04,Z,.12*(W%2?1:-1)),N)}),P.ajouter("peau",ct(new Pe(.046,.054,.14,12),0,Fd-$n+.01,0),n),P.vers(y);let b=new Be;b.position.y=Fd-$n+.05,y.add(b);let L=new xi,T=Zp(L,{peau:n,cheveux:i,sourcils:i});L.ajouter("peau",ct(new Oe(.03,8,6),.055,T-.035,-.07,0,.5,0,1,.6,.35),vo(n,.72)),FM[r](L,T,i,o),a&&zM(L,T,a,i),L.vers(b);let v=new O(new Oe(.024,10,8),jp().bouche);v.position.set(0,T-.058,-.083),v.scale.set(1,.25,.45),b.add(v);let C={};for(let N of[-1,1]){let W=new Be;W.position.set(N*(w+.02),yl-$n-.035,0),y.add(W);let Z=new xi,ue=Kp(Z,{matVet:"haillon",vetement:s,peau:n,manche:.45,poing:!0});Z.vers(W),C[N]={pivot:W,main:ue}}let U=new Be;U.position.copy(C[1].main),U.rotation.order="ZYX",C[1].pivot.add(U);let z=new xi;GM(z,{dents:g,bois:x,bas:.82}),z.vers(U);let G=-99,ee=N=>N*N*(3-2*N),B=N=>Math.max(0,Math.min(1,N)),K={tourne:0};return{groupe:p,get crie(){return G>-50},crier(N){G=N},animer(N,W=null){let Z=N-G,ue=3.3,Me=0,Ge=0,ie=0;Z>=0&&Z<ue?(Me=Z<.35?ee(Z/.35):Z>2.7?1-ee((Z-2.7)/.6):1,Ge=Math.sin(Z*Math.PI*2*2.1+m)*(Z>.3&&Z<2.7?1:0),ie=Z<2.8?.55+.45*Math.abs(Math.sin(Z*7.5+m)):0):Z>=ue&&(G=-99);let de=Me>0&&W!==null?Math.max(-.9,Math.min(.9,W))*Me:0;K.tourne+=(de-K.tourne)*.12;let Ue=Math.sin(N*1.3+m);y.rotation.x=.02*Ue+.1*Me,y.rotation.y=K.tourne*.65+.05*Math.sin(N*.37+m),y.rotation.z=.02*Math.sin(N*.5+m*1.3),E.position.y=Me*.03*Math.abs(Ge),b.rotation.y=K.tourne*.45+(1-Me)*.25*Math.sin(N*.23+m*1.7),b.rotation.x=-.18*Me+.04*Math.sin(N*.31+m),v.scale.y=.25+ie*1,v.scale.x=1+ie*.15;let me=C[1].pivot,qe=C[-1].pivot;me.rotation.x=.22+Me*(2.55+.22*Ge),me.rotation.z=.12+Me*.28,U.rotation.x=-me.rotation.x+Me*.12,U.rotation.z=-me.rotation.z+.04,qe.rotation.x=.06+.03*Ue+Me*(2.75-.25*Ge),qe.rotation.z=-.08-Me*.32}}}function Qp({gambison:s=9207138,tabard:e=8002074,bordure:t=12095535,peau:n=13803646,sourcils:i=3022098,carrure:r=1.05,phase:o=0,dessinTabard:a=null}){let c=new Be,l=new xi;Yp(l,{matVet:"matelasse",vetement:s,jambe:3813416,chaussure:2365455,longueur:.56,matJambe:"tissu"});for(let P of[-1,1])l.ajouter("cuir",ct(new Pe(.062,.058,.3,10),P*.12,.2,.01));for(let P of[-1,1])l.ajouter("tissu",ct(new Ce(.32,.38,.012),0,.77,P*.165,-P*.13,0,0),e);l.ajouter("tissu",ct(new Ce(.33,.028,.016),0,.59,-.19,.13,0,0),t),l.vers(c);let u=new Be;u.position.y=$n,c.add(u);let h=new xi,{rH:d}=$p(h,{matVet:"matelasse",vetement:s,carrure:r});for(let P of[-1,1])h.ajouter("tissu",ct(new Ce(.32,.5,.014),0,.22,P*.13*r),e),h.ajouter("tissu",ct(new Ce(.33,.025,.018),0,.47,P*.131*r),t);if(a){let P=new O(new it(.22,.27),new Ae({map:a,transparent:!0,alphaTest:.3,roughness:.9}));P.position.set(0,.25,-.139*r),P.rotation.y=Math.PI,u.add(P)}h.ajouter("cuir",ct(new It(.195*r,.022,6,22),0,0,0,Math.PI/2,0,0,1,.7,1)),h.ajouter("cuir",kn(en(-.2,-.02,.02),en(-.26,-.75,.12),.03,.026,8)),h.ajouter("fer",ct(new Ce(.16,.025,.03),-.2,0,.015,0,0,.12)),h.ajouter("fer",ct(new Oe(.025,8,6),-.19,.1,.01)),h.ajouter("cuir",kn(en(-.198,0,.015),en(-.192,.09,.01),.015,.015,6)),h.vers(u);let f=new Be;f.position.y=Fd-$n+.05,u.add(f);let g=new xi,x=Zp(g,{peau:n,sourcils:i,bouche:!1});g.ajouter("fer",ct(new Oe(.124,18,12,Math.PI*1.5+.75,Math.PI*2-1.5,0,Math.PI*.8),0,x+.005,.012,0,0,0,1,1.1,1)),g.ajouter("fer",ct(new Pe(.128,.2*r,.16,18,1,!0),0,x-.17,.012,0,0,0,1,1,.85)),g.ajouter("acier",ct(new Xt(.14,.22,20),0,x+.155,.01)),g.ajouter("acier",ct(new Pe(.143,.143,.035,20),0,x+.05,.01)),g.ajouter("acier",ct(new Ce(.03,.15,.016),0,x-.015,-.13)),g.vers(f);let m={};for(let P of[-1,1]){let w=new Be;w.position.set(P*(d+.02),yl-$n-.035,0),u.add(w);let b=new xi,L=Kp(b,{matVet:"matelasse",vetement:s,peau:4074010,manche:1,poing:!0,gant:!0});b.vers(w),m[P]={pivot:w,main:L}}let p=m[1].pivot,E=m[-1].pivot;p.rotation.set(.42,0,.1),E.rotation.set(.15,0,-.42);let _=new Be;_.position.copy(m[1].main),_.rotation.order="ZYX",_.rotation.set(-.42,0,-.1),p.add(_);let y=new xi;return kM(y,{bas:.84}),y.vers(_),{groupe:c,animer(P){let w=Math.sin(P*1.15+o);u.rotation.x=.012*w,u.scale.set(1+.006*w,1,1+.01*w),f.rotation.y=.18*Math.sin(P*.17+o)*Math.max(0,Math.sin(P*.07+o*2))}}}var bt=6.5,yt=10,Fi=7.5,mr=1.65,Ht=.28,Zn=-2.75,hs=-8.75,Ws=3,VM="medias/revolte.mp3",WM=2.8,XM=4.4,em={textures:["mur","sol","bois","bois-sombre"]};function Mo(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function To(s,e){let t=new xn(s);return t.colorSpace=At,t.anisotropy=4,e&&(t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1])),t}function qM(){let s=qt(23),e=256,t=512,[n,i]=Mo(e,t);i.fillStyle="#7a1416",i.fillRect(0,0,e,t);for(let o=0;o<9e3;o++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,200,180"},${s()*.07})`,i.fillRect(s()*e,s()*t,2,2);i.fillStyle="#1e2644",i.fillRect(0,0,22,t),i.fillRect(e-22,0,22,t),i.fillStyle="#c9a046",i.fillRect(22,0,6,t),i.fillRect(e-28,0,6,t),i.fillStyle="#c9a046";for(let o=0;o<t;o+=32)i.fillRect(8,o+10,6,6),i.fillRect(e-14,o+10,6,6);let r=i.createLinearGradient(0,0,e,0);return r.addColorStop(.3,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(255,220,200,0.05)"),r.addColorStop(.7,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,e,t),To(n)}function jM(){let s=qt(37),e=256,t=512,[n,i]=Mo(e,t),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#e8f0ff"),r.addColorStop(1,"#a8b8d4"),i.fillStyle=r,i.fillRect(0,0,e,t);let o=40;for(let a=-1;a<t/(o/2)+2;a++)for(let c=-1;c<e/o+2;c++){let l=c*o+(a%2?o/2:0),u=a*o/2;i.fillStyle=`rgba(${s()<.15?"200,170,90":"120,140,180"},${s()*.18})`,i.beginPath(),i.moveTo(l,u-o/2),i.lineTo(l+o/2,u),i.lineTo(l,u+o/2),i.lineTo(l-o/2,u),i.closePath(),i.fill()}i.strokeStyle="#1a1a1e",i.lineWidth=3;for(let a=-t;a<e+t;a+=o)i.beginPath(),i.moveTo(a,0),i.lineTo(a+t,t),i.stroke(),i.beginPath(),i.moveTo(a,t),i.lineTo(a+t,0),i.stroke();return i.lineWidth=12,i.strokeRect(0,0,e,t),To(n)}function YM(){let[t,n]=Mo(64,256),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.6,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,256),n.globalCompositeOperation="destination-in";let r=n.createLinearGradient(0,0,64,0);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.3,"rgba(0,0,0,1)"),r.addColorStop(.7,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,64,256),To(t)}function $M(){let s=qt(5),e=256,t=512,[n,i]=Mo(e,t),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#f4f6fa"),r.addColorStop(.55,"#dfe4ea"),r.addColorStop(.62,"#b8ae9c"),r.addColorStop(1,"#8a7f6e"),i.fillStyle=r,i.fillRect(0,0,e,t);for(let a=0;a<40;a++)i.fillStyle=`rgba(90,80,65,${.1+s()*.15})`,i.beginPath(),i.ellipse(s()*e,t*(.66+s()*.34),8+s()*18,3+s()*5,0,0,7),i.fill();let o=i.createRadialGradient(e/2,t*.45,10,e/2,t*.45,t*.5);return o.addColorStop(0,"rgba(255,255,255,0.8)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,e,t),To(n)}function ZM(){let s=qt(19),e=512,t=512,[n,i]=Mo(e,t),r=8,o=e/r;for(let a=0;a<r;a++){let c=70+s()*22;i.fillStyle=`rgb(${c+10},${c*.66},${c*.38})`,i.fillRect(a*o,0,o,t);for(let l=0;l<36;l++){i.strokeStyle=`rgba(20,10,0,${.06+s()*.14})`,i.beginPath();let u=a*o+s()*o;i.moveTo(u,0),i.bezierCurveTo(u+(s()-.5)*8,t/3,u+(s()-.5)*8,t*2/3,u+(s()-.5)*6,t),i.stroke()}i.fillStyle="rgba(0,0,0,0.6)",i.fillRect(a*o,0,3,t)}return To(n)}function tm(){let[s,e]=Mo(128,160),t=()=>{e.beginPath(),e.moveTo(14,10),e.lineTo(114,10),e.lineTo(114,70),e.quadraticCurveTo(110,128,64,152),e.quadraticCurveTo(18,128,14,70),e.closePath()};return t(),e.fillStyle="#d4aa48",e.fill(),e.save(),e.translate(64,80),e.scale(.84,.86),e.translate(-64,-80),t(),e.fillStyle="#5e0e12",e.fill(),e.restore(),e.fillStyle="#e8c060",e.font=`96px ${as}`,e.textAlign="center",e.textBaseline="middle",e.fillText("K",64,76),To(s)}function nm({decor:s=[],res:e,moteur:t}){let n=new Be,i=[],r=(R,X=n)=>(X.add(R),R),o=(R,X,J,re,pe,Se,be,Xe=0,gt=n)=>{let Zt=new O(new Ce(R,X,J),re);return Zt.position.set(pe,Se,be),Zt.rotation.y=Xe,r(Zt,gt)},a=new Map,c=new Gt,l=(R,X,J=0,re=0,pe=0,Se=0,be=0,Xe=0)=>{c.position.set(J,re,pe),c.rotation.set(Se,be,Xe),c.scale.set(1,1,1),c.updateMatrix();let gt=X.index?X.toNonIndexed():X;gt.applyMatrix4(c.matrix),gt.clearGroups();for(let Zt of Object.keys(gt.attributes))["position","normal","uv"].includes(Zt)||gt.deleteAttribute(Zt);a.has(R)||a.set(R,[]),a.get(R).push(gt)},u=(R,X,J,re,pe,Se,be,Xe=0)=>l(R,new Ce(X,J,re),pe,Se,be,0,Xe,0),h=(R,X,J=10920344,re=1.6)=>e.materiau("mur",R,X,{color:J,roughness:.95,relief:re}),d=Gn.FER,f=Gn.OR,g=e.materiau("bois-sombre",1,1,{color:3811356,roughness:.65}),x=e.materiau("bois-sombre",1,1,{color:5913640,roughness:.75}),m=e.materiau("bois",4,1,{color:4534303}),p=h(1,2.4,11841186,1.2),E=h(1,1,12235686,1.2),_=new Ae({color:15786690,roughness:.6,emissive:2759176}),y=new Ae({color:7213590,roughness:.85});r(new Ni(11844811,1840915,.6));let P=r(new zn(16770764,70,20,.62,.85,1.1));P.position.set(0,Fi-.4,-4.2),P.target.position.set(0,.9,-8.4),r(P.target),P.castShadow=!0,P.shadow.mapSize.set(1024,1024),P.shadow.bias=-4e-4,P.shadow.normalBias=.02,P.shadow.camera.near=1,P.shadow.camera.far=16;let w=r(new cn(16749640,32,13,1.5));w.position.set(0,.9,yt-.8),w.castShadow=!0,w.shadow.mapSize.set(512,512),w.shadow.bias=-.002,w.shadow.normalBias=.03,w.shadow.camera.near=.3,w.shadow.camera.far=9;let b=r(new zn(13162226,48,24,.55,.75,1));b.position.set(-bt+.3,6.6,.5),b.target.position.set(2,0,1.2),r(b.target);let L=[],T=[],v=(R,X,J,re=.22,pe=n,Se=.035)=>{let be=new O(new Pe(Se,Se,re,10),_);be.position.set(R,X+re/2,J),r(be,pe);let Xe=fn(.2);Xe.position.set(R,X+re+.06,J),r(Xe,pe),i.push(Xe)},C=new O(new it(2*bt,2*yt),e.materiau("sol",2*bt/3.2,2*yt/3.2,{color:8024940,roughness:1,relief:.9}));C.rotation.x=-Math.PI/2,C.userData.sol=!0,r(C);let U=(R,X,J,re,pe)=>{let Se=new Dt;Se.moveTo(-R/2,0),Se.lineTo(R/2,0),Se.lineTo(R/2,Fi),Se.lineTo(-R/2,Fi),Se.closePath();for(let gt of X)Se.holes.push(gt);let be=new Sn(Se,24);{let gt=be.attributes.uv,Zt=be.attributes.position;for(let tn=0;tn<gt.count;tn++)gt.setXY(tn,(Zt.getX(tn)+R/2)/R,Zt.getY(tn)/Fi)}let Xe=new O(be,h(R/3,Fi/3));return Xe.position.set(J,0,re),Xe.rotation.y=pe,Xe.userData.mur=!0,r(Xe)},z=.55,G=1.35,ee=(R,X,J,re)=>{let pe=new fi;return pe.moveTo(R-J,X),pe.lineTo(R-J,X+re),pe.absarc(R,X+re,J,Math.PI,0,!0),pe.lineTo(R+J,X),pe.closePath(),pe},B=1.5,K=3,N=1.9,W=.4,Z=Math.acos(-W/N),ue=(R,X,J=0)=>{let re=new Dt;return re.moveTo(R-B-J,X),re.lineTo(R+B+J,X),re.lineTo(R+B+J,X+K),re.absarc(R-W,X+K,N+J,0,Math.PI-Z,!1),re.absarc(R+W,X+K,N+J,Z,Math.PI,!1),re.closePath(),re};U(2*bt,[ee(Zn,Ht,z,G)],0,-yt,0),U(2*yt,[ue(Ws,0)],bt,0,-Math.PI/2),U(2*yt,[],-bt,0,Math.PI/2),U(2*bt,[],0,yt,Math.PI);let Me=new O(new it(2*bt,2*yt),e.materiau("bois-sombre",4,6,{color:2760472}));Me.rotation.x=Math.PI/2,Me.position.y=Fi,Me.userData.mur=!0,r(Me);for(let R of[-1,1])u(m,.45,.5,2*yt,R*4.5,6.75,0);for(let R=-yt+1.25;R<yt;R+=2.5)u(m,2*bt,.34,.3,0,Fi-.17,R);let Ge=h(4,.12,9077884,1.2);for(let[R,X,J,re]of[[2*bt,0,yt-.05,0],[2*yt,-bt+.05,0,Math.PI/2],[2*yt,bt-.05,0,Math.PI/2]])u(Ge,R,.22,.1,X,.11,J,re);let ie=[];for(let R of[-1,1])for(let X of[-4.5,.5,5.5]){let J=R*4.5;ie.push({x:J,z:X}),l(p,new Ce(1,.16,1),J,.08,X),l(p,new Pe(.44,.5,.24,20),J,.28,X),l(p,new It(.42,.06,8,22),J,.42,X,Math.PI/2),l(p,new Pe(.34,.37,5.5,20),J,3.2,X),l(p,new It(.36,.05,8,22),J,5.92,X,Math.PI/2),l(p,new Pe(.56,.36,.42,20),J,6.17,X),l(p,new Ce(1.2,.14,1.2),J,6.45,X)}let de=e.materiau("sol",8.8/3.2,3.1/3.2,{color:9208952,roughness:.95,relief:.9}),Ue=o(8.8,Ht,3.1,de,0,Ht/2,-yt+1.55);Ue.userData.sol=!0;let me=o(8.8,Ht/2,.36,de,0,Ht/4,-yt+3.28);me.userData.sol=!0,u(E,8.84,.05,.06,0,Ht-.02,-yt+3.1);let qe=qM(),nt=(R,X,J,re,pe,Se=-Math.PI/2)=>{let be=qe.clone();be.wrapS=be.wrapT=dn,be.repeat.set(1,X/(R*2)),be.needsUpdate=!0;let Xe=new O(new it(R,X),new Ae({map:be,roughness:1}));return Xe.rotation.x=Se,Xe.position.set(J,re,pe),Xe.userData.sol=!0,r(Xe)};nt(2.2,1.85,0,Ht+.006,-7.85),nt(2.2,.36,0,Ht/2+.006,-yt+3.28),nt(2.2,Ht/2,0,Ht*.75,-yt+3.1+.005,0),nt(2.2,Ht/2,0,Ht*.25,-yt+3.46+.005,0),nt(2.2,10.1,0,.006,-1.5);let Je=new Be;Je.position.set(0,Ht,hs),r(Je);{let R=(re,pe,Se,be,Xe,gt=0,Zt=0,tn=0)=>{let k=new O(re,pe);return k.position.set(Se,be,Xe),k.rotation.set(gt,Zt,tn),Je.add(k),k};R(new Ce(1.4,.12,1),g,0,.06,0),R(new Ce(1.18,.36,.78),g,0,.3,.02),R(new Ce(1.24,.05,.84),g,0,.47,.03),R(new Ce(1.02,.07,.68),y,0,.53,.06);for(let re of[-1,1])R(new Ce(.1,.36,.1),g,re*.56,.66,.36),R(new Ce(.11,.07,.78),g,re*.56,.86,.02),R(new Oe(.06,12,8),f,re*.56,.91,.4),R(new Ce(.15,3,.15),g,re*.64,1.95,-.33),R(new Xt(.11,.55,4),g,re*.64,3.72,-.33,0,Math.PI/4),R(new Oe(.045,10,8),f,re*.64,4.02,-.33),R(new Ce(.17,.04,.17),f,re*.64,3.45,-.33),R(new Ce(.09,.3,.09),g,re*.29,3.37,-.33),R(new Xt(.07,.36,4),g,re*.29,3.7,-.33,0,Math.PI/4),R(new Oe(.032,8,6),f,re*.29,3.9,-.33);R(new Ce(1.14,2.75,.1),g,0,1.87,-.36);let X=new Dt;X.moveTo(-.2,0),X.lineTo(.2,0),X.lineTo(0,.62),X.closePath(),R(new an(X,{depth:.1,bevelEnabled:!1}),g,0,3.24,-.41),R(new Oe(.04,8,6),f,0,3.88,-.36);let J=(re,pe)=>{let Se=new Dt;return Se.moveTo(-re,0),Se.lineTo(re,0),Se.lineTo(re,pe),Se.absarc(-re*.6,pe,re*1.6,0,Math.acos(.6/1.6),!1),Se.absarc(re*.6,pe,re*1.6,Math.PI-Math.acos(.6/1.6),Math.PI,!1),Se.closePath(),Se};for(let[re,pe,Se]of[[-.31,.13,1.6],[0,.15,1.85],[.31,.13,1.6]]){let be=J(pe+.035,Se);be.holes.push(J(pe,Se)),R(new an(be,{depth:.03,bevelEnabled:!1,curveSegments:10}),f,re,.95,-.31),R(new Sn(J(pe,Se),10),y,re,.95,-.305)}R(new Ce(1.14,.035,.03),f,0,.92,-.3),R(new Ce(1.14,.035,.03),f,0,3.22,-.3)}let ft=[],_e=(R,X,J,re)=>{let pe=_o(re);return pe.groupe.position.set(R,Ht,X),pe.groupe.rotation.y=J,r(pe.groupe),ft.push(pe),pe};_e(0,hs+.04,Math.PI,{robe:2373214,garniture:12095535,manteau:4857674,peau:14066818,cheveux:3022098,coiffure:"court",barbe:"courte",couronne:"roi",gauche:"cuisse",droit:"cuisse",penche:.05,assise:.58,phase:.3,regard:.35});for(let R of[-1,1]){let X=R*1.5,J=hs+.25;u(x,.66,.06,.46,X,Ht+.45,J);for(let Se of[-.26,.26])for(let be of[-.17,.17])u(x,.06,.42,.06,X+Se,Ht+.21,J+be);u(x,.56,.04,.04,X,Ht+.12,J);let re=new Be;re.position.set(X+R*.4,Ht,J+.05),re.rotation.z=-R*.16,r(re),o(.06,.86,.03,new Ae({color:3022356,roughness:.7}),0,.43,0,0,re),o(.065,.06,.035,d,0,.06,0,0,re),o(.24,.035,.04,d,0,.89,0,0,re),o(.035,.17,.035,new Ae({color:3810840,roughness:.8}),0,.99,0,0,re);let pe=new O(new Oe(.035,10,8),d);pe.position.y=1.09,re.add(pe)}_e(-1.5,hs+.27,Math.PI-.14,{robe:5913122,garniture:9071162,manteau:2502986,peau:13803648,cheveux:3810324,coiffure:"court",gauche:"cuisse",droit:"cuisse",penche:0,assise:.5,carrure:1.08,phase:1.7,regard:.55}),_e(1.5,hs+.27,Math.PI+.14,{robe:8018480,garniture:3811866,manteau:3815990,peau:13145204,cheveux:1971728,coiffure:"boucle",barbe:"courte",gauche:"croise",droit:"croise",penche:.04,assise:.5,carrure:1.12,phase:3.9,regard:-.5});{let re=new it(3.5,5.5,70,1),pe=re.attributes.position;for(let be=0;be<pe.count;be++){let Xe=pe.getX(be),gt=pe.getY(be);pe.setZ(be,.07*Math.sin(Xe/3.5*Math.PI*22)*(.8+.2*(gt/5.5+.5))),pe.setX(be,Xe*(1-.02*(.5-gt/5.5)))}re.computeVertexNormals();let Se=new O(re,new Ae({color:15130575,roughness:1}));Se.position.set(0,Ht+5.5/2,-yt+.1),r(Se),u(d,3.5+.3,.05,.05,0,Ht+5.5+.03,-yt+.12,0);for(let be of[-1,1])l(f,new Oe(.07,12,8),be*(3.5/2+.18),Ht+5.5+.03,-yt+.12)}let Te=6.5,D=.95,We=[],fe=(R,X,J,re)=>{let pe=Sa({largeur:D,hauteur:Te-Ht-.02,yHaut:Te,ancre:X,lueur:J,phase:re});return pe.groupe.position.set(R,Te,-yt+.17),r(pe.groupe),We.push(pe),pe},Fe=[fe(Zn-D/2-.005,-1,.35,.3),fe(Zn+D/2+.005,1,.35,1.9)];fe(-Zn-D/2-.005,-1,0,3.1),fe(-Zn+D/2+.005,1,0,4.4);for(let R of[Zn,-Zn]){u(d,2*D+.3,.05,.05,R,Te+.02,-yt+.17);for(let X of[-1,1])u(d,.05,.05,.2,R+X*(D+.1),Te+.02,-yt+.08),l(d,new Xt(.045,.14,8),R+X*(D+.2),Te+.02,-yt+.17,0,0,-X*Math.PI/2)}let Ne=KM({res:e,add:r,flammes:i,WP:z,HP:G});for(let R of[-1,1]){let X=R*4.1,J=-yt+.75;l(d,new Pe(.03,.035,1.75,6),X,Ht+.88,J);for(let re=0;re<3;re++){let pe=re/3*Math.PI*2+.4;l(d,new Ce(.04,.04,.42),X+Math.cos(pe)*.16,Ht+.06,J+Math.sin(pe)*.16,0,-pe+Math.PI/2,0)}l(d,new Ce(.72,.04,.05),X,Ht+1.75,J),l(d,new It(.24,.015,6,18,Math.PI),X,Ht+1.75,J);for(let re of[-.32,-.12,.12,.32])v(X+re,Ht+1.77,J,.18+Math.abs(re)*.25);v(X,Ht+2,J,.26)}let De=new Pt({map:jM(),color:13160672}),Re=h(1/1.5,1/1.5,11840930),A=(R,X)=>{let Se=R*bt,be=-R*Math.PI/2,Xe=new Dt;Xe.moveTo(-.92/2,0),Xe.lineTo(.92/2,0),Xe.lineTo(.92/2,2.1),Xe.absarc(-.92*.3,2.1,.92*.8,0,Math.acos(.3/.8),!1),Xe.absarc(.92*.3,2.1,.92*.8,Math.PI-Math.acos(.3/.8),Math.PI,!1),Xe.closePath();let gt=new Sn(Xe,12),Zt=2.1+Math.sqrt(.8*.8-.3*.3)*.92;{let xe=gt.attributes.uv,we=gt.attributes.position;for(let I=0;I<xe.count;I++)xe.setXY(I,(we.getX(I)+.92/2)/.92,we.getY(I)/Zt)}let tn=new O(gt,De);tn.position.set(Se-R*.02,3.9,X),tn.rotation.y=be,r(tn);let k=new Dt;k.moveTo(-.92/2-.22,-.12),k.lineTo(.92/2+.22,-.12),k.lineTo(.92/2+.22,2.1),k.absarc(-.92*.3,2.1,.92*.8+.22,0,Math.acos(.3/(.8+.22/.92)),!1),k.absarc(.92*.3,2.1,.92*.8+.22,Math.PI-Math.acos(.3/(.8+.22/.92)),Math.PI,!1),k.closePath(),k.holes.push(Xe),l(Re,new an(k,{depth:.24,bevelEnabled:!1,curveSegments:12}),Se-R*.24,3.9,X,0,be,0),u(Re,.4,.1,.92+.5,Se-R*.18,3.9-.07,X)};for(let R of[-7,-2,3,8])A(-1,R);for(let R of[-7,-2,8])A(1,R);{let R=new Pt({map:YM(),color:12110060,transparent:!0,opacity:.075,blending:wi,depthWrite:!1,side:un,fog:!1});for(let X of[-2,3]){let J=new H(-bt+.1,5,X),re=new H(1.2,0,X+.7),pe=re.clone().sub(J),Se=pe.length();for(let be of[0,1]){let Xe=new O(new it(.95,Se),R);Xe.position.copy(J).add(re).multiplyScalar(.5),Xe.quaternion.setFromUnitVectors(new H(0,-1,0),pe.clone().normalize()),Xe.rotateY(be*Math.PI/2),Xe.userData.ignorerOmbre=!0,Xe.renderOrder=2,r(Xe)}}}let M=R=>{l(d,new It(1.05,.035,8,40),0,4.7,R,Math.PI/2),l(d,new It(1.05*.55,.025,6,28),0,4.7+.05,R,Math.PI/2);for(let pe=0;pe<4;pe++){let Se=pe/4*Math.PI*2;l(d,new Ce(2*1.05,.03,.03),0,4.7,R,0,Se,0);let be=Math.cos(Se)*1.05*.9,Xe=Math.sin(Se)*1.05*.9,gt=new H(be,4.7,R+Xe),Zt=new H(0,4.7+1.3,R),tn=Zt.clone().sub(gt),k=new Pe(.01,.01,tn.length(),4);k.applyQuaternion(new mn().setFromUnitVectors(new H(0,1,0),tn.clone().normalize())),l(d,k,(gt.x+Zt.x)/2,(gt.y+Zt.y)/2,(gt.z+Zt.z)/2)}l(d,new Pe(.014,.014,Fi-.34-(4.7+1.3),4),0,(4.7+1.3+Fi-.34)/2,R);for(let pe=0;pe<10;pe++){let Se=pe/10*Math.PI*2,be=Math.cos(Se)*1.05,Xe=R+Math.sin(Se)*1.05;l(d,new Pe(.05,.03,.04,8),be,4.7+.04,Xe),v(be,4.7+.06,Xe,.16+pe%3*.03,n,.028)}let re=r(new cn(16764824,10,10,1.5));re.position.set(0,4.7-.1,R),L.push(re)};M(-2.4),M(4);let Y=(R,X,J,re,pe)=>{let Se=new Be;Se.position.set(R,X,J),Se.rotation.y=re;let be=[],Xe=(xe,we,I,j,ne=0,ye=0)=>{xe.rotateZ(ye),xe.rotateX(ne),xe.translate(we,I,j),be.push(xe.index?xe.toNonIndexed():xe)};Xe(new Ce(.06,.06,.42),0,-.25,.2),Xe(new Pe(.03,.03,.4,6),0,-.1,.42);for(let xe=0;xe<7;xe++){let we=xe/7*Math.PI*2;Xe(new Pe(.012,.012,.5,4),Math.cos(we)*.12,.3,.42+Math.sin(we)*.12,Math.sin(we)*.28,-Math.cos(we)*.28)}let gt=new It(.2,.015,6,20);gt.rotateX(Math.PI/2),gt.translate(0,.52,.42),be.push(gt.toNonIndexed());for(let xe of be){xe.clearGroups();for(let we of Object.keys(xe.attributes))["position","normal","uv"].includes(we)||xe.deleteAttribute(we)}Se.add(new O(Cn(be),d));let Zt=new O(new Oe(.1,8,6),new Pt({color:16747050}));Zt.position.set(0,.22,.42),Se.add(Zt);let tn=fn(.75);tn.position.set(0,.5,.42),Se.add(tn),i.push(tn);let k=fn(.45);if(k.position.set(.03,.72,.42),Se.add(k),i.push(k),r(Se),pe){let xe=new H(Math.sin(re),0,Math.cos(re)),we=r(new cn(16756838,12,9,1.5));we.position.set(R+xe.x*.7,X+.5,J+xe.z*.7),T.push(we)}};Y(-bt,3,-6.6,Math.PI/2,!0),Y(bt,3,-6.6,-Math.PI/2,!0),Y(-bt,3,5.6,Math.PI/2,!1),Y(bt,3,7,-Math.PI/2,!1);let se=new Be;se.position.set(0,0,yt),se.rotation.y=Math.PI,r(se);{let R=h(.2,.6,11906465);for(let pe of[-1,1])o(.42,1.6,.7,R,pe*1.05,.8,.35,0,se),o(.52,.14,.8,R,pe*1.05,1.6,.4,0,se);let X=new O(new it(1.7,1.65),new Ae({color:1379592,roughness:1}));X.position.set(0,.825,.02),se.add(X),o(2.6,.34,.85,h(1,.15,12432550),0,1.84,.42,0,se);let J=new Dt;J.moveTo(0,0),J.lineTo(.84,0),J.lineTo(.38,2.6),J.lineTo(0,2.6),J.closePath();let re=new an(J,{depth:2.4,bevelEnabled:!1});re.rotateY(-Math.PI/2),re.translate(1.2,2.01,0),se.add(new O(re,h(.8,.8,14208960))),o(2.8,.09,.96,h(1,.1,10130055),0,2.05,.48,0,se),o(2.3,.07,1.2,h(1,.45,8287852),0,.035,.72,0,se);for(let pe of[-.3,0,.3]){let Se=new O(new Pe(.085,.095,.8,8),x);Se.rotation.z=Math.PI/2,Se.rotation.y=pe*.6,Se.position.set(pe*.3,.17+Math.abs(pe)*.05,.5),se.add(Se)}for(let pe of[-.55,.55])o(.045,.4,.5,d,pe,.22,.5,0,se);for(let[pe,Se,be]of[[0,.85,.45],[-.3,.6,.38],[.3,.65,.38],[.1,.42,.7]]){let Xe=fn(Se);Xe.position.set(pe,be,.5),se.add(Xe),i.push(Xe)}for(let[pe,Se]of[[-.95,.2],[.9,.24]])v(pe,2.1,.75,Se,se)}{let R=e.materiau("bois",.2,2,{color:8018496}),X=new Ae({color:12106944,metalness:.85,roughness:.35});u(x,.12,.1,1.9,-bt+.12,2.5,7.9),u(x,.12,.1,1.9,-bt+.12,.45,7.9),[7.2,7.65,8.1,8.55].forEach((J,re)=>{l(R,new Pe(.025,.025,2.9,6),-bt+.26,1.5,J),re%2&&l(X,new Ce(.02,.3,.26),-bt+.26,2.75,J+.12),l(X,new Xt(.05,.35,4),-bt+.26,3.12,J)})}for(let R of[-1,1]){let X=Sa({largeur:1,hauteur:3.2,yHaut:6.4,ancre:-1,phase:R*2});X.groupe.position.set(R*2.6,6.4,yt-.12),X.groupe.rotation.y=Math.PI,r(X.groupe),We.push(X),u(d,1.3,.05,.05,R*2.6,6.42,yt-.12)}let oe=JM({res:e,add:r,fondre:l,bloc:u,matPierreClaire:E,formePorte:ue,DW:B,DH:K,DR:N,DC:W,aApex:Z}),le=[],je=tm(),Le=(R,X,J,re,pe)=>{let Se=Qp({...pe,dessinTabard:je});Se.groupe.position.set(R,X,J),Se.groupe.rotation.y=re,r(Se.groupe),le.push(Se)};Le(-4.1,Ht,-7.75,Math.PI,{phase:.4,peau:13936260}),Le(4.1,Ht,-7.75,Math.PI,{phase:2.2,peau:12882032,gambison:8418396}),Le(bt-.7,0,Ws-2.2,Math.PI/2,{phase:3.3,peau:14199432}),Le(bt-.7,0,Ws+2.2,Math.PI/2,{phase:5.1,peau:12091486,gambison:9075290}),Le(-2.6,0,yt-.6,0,{phase:1.2,peau:13408888,gambison:8681054}),Le(2.6,0,yt-.6,0,{phase:4.2,peau:14067848});let q=[],ge=(R,X,J,re)=>{let pe=Jp(J),Se=Math.atan2(-(0-R),-(hs-X))+(J.decalage||0);pe.groupe.position.set(R,0,X),pe.groupe.rotation.y=Se,r(pe.groupe),q.push({p:pe,x:R,z:X,ry:Se,delai:re})};ge(-1.5,-2.2,{vetement:7231032,jambe:5917240,peau:13144176,cheveux:3810326,coiffe:"paille",barbe:"chaume",pieces:[9073748,4866096],carrure:1.05,dents:3,phase:.2,decalage:.1},0),ge(-.5,-2.75,{vetement:6184004,jambe:4997684,peau:14066820,cheveux:3023384,coiffe:"coif",barbe:"courte",pieces:[8022602],carrure:1,dents:2,fourcheEnBois:!0,phase:1.4},.09),ge(.55,-2.35,{vetement:6969928,peau:14461580,cheveux:4860438,coiffe:"fichu",couleurCoiffe:9058858,femme:!0,tablier:11445388,carrure:.9,taille:.94,dents:2,fourcheEnBois:!0,phase:2.7,decalage:-.08},.04),ge(1.5,-2.9,{vetement:5002592,jambe:5260858,peau:13671032,cheveux:2759698,coiffe:"chauve",barbe:"chaume",pieces:[6969924,3948616,8022608],carrure:1.12,ventre:.25,dents:3,phase:3.6,decalage:-.12},.14),ge(-.05,-1.55,{vetement:9073732,jambe:4865584,peau:14725264,cheveux:8010266,coiffe:"hirsute",pieces:[5917236],carrure:.95,taille:1.04,dents:3,phase:4.8},.11);let Q={};for(let[R,X,J,re]of[[15,-bt,-2,Math.PI/2],[14,bt,-2,-Math.PI/2],[16,-4.6,yt,Math.PI]]){let pe=Os(R,X,J,re);r(pe.groupe),Q[R]=pe}let he=[[-bt,1.9,3,Math.PI/2],[bt,1.9,-7.6,-Math.PI/2]];s.slice(0,he.length).forEach((R,X)=>{let[J,re,pe,Se]=he[X];r(Gs(J,re,pe,Se,R.replique,R.personnage))});let Ee=Fs(0,.45,0,40);Ee.objet.rotation.y=Math.PI,Ee.objet.position.set(0,0,yt-.55),r(Ee.objet);let ke=zs({minX:-bt+1,maxX:bt-1,minY:.5,maxY:Fi-1.2,minZ:-yt+1,maxZ:yt-1},260);r(ke.objet);for(let[R,X]of a)r(new O(Cn(X),R));n.traverse(R=>{if(!R.isMesh||R.userData.ignorerOmbre)return;R.receiveShadow=!0;let X=[].concat(R.material).every(J=>J.isMeshBasicMaterial);R.castShadow=!R.userData.mur&&!R.userData.sol&&!X&&R!==Me}),Ne.groupe.traverse(R=>{R.isMesh&&(R.castShadow=!1)}),C.castShadow=!1;for(let R of We)R.groupe.traverse(X=>{X.isMesh&&(X.castShadow=!1)});let Ie={x:-3,z:-4.9},et={groupe:(()=>{let R=new Be;return R.position.set(Zn,0,-yt+.17),R})(),ouverture:0,cible:0,arret:{x:Ie.x,z:Ie.z,yaw:-.05,pitch:.04},traversee:{x:Zn,z:-yt-1.5,yaw:0,pitch:0},delaiOuverture:900,parcours:{duree:4.4,points:[{x:Ie.x,y:mr,z:Ie.z},{x:-3.15,y:mr,z:-6.05},{x:-2.95,y:mr+Ht,z:-7.25},{x:Zn,y:mr+Ht,z:-8.55},{x:Zn,y:mr+Ht,z:-9.5},{x:Zn,y:mr+Ht,z:-10.4},{x:Zn,y:mr+Ht,z:-11.2}]},_k:0,_pousse:-1,_vu:0,animer(R){this.cible>0&&this._k<.02&&this._vu===0&&(this._pousse=this.ouverture>=1?1:-1),this._vu=this.cible;let X=this.cible>this._k?R/.7:R/1.4;this._k=this.cible>this._k?Math.min(this.cible,this._k+X):Math.max(this.cible,this._k-X)}};for(let R of Fe)for(let X of[R.face,R.dos])X.userData.action={type:"retour"};let tt=!0,mt=-99,V=()=>t?.visiteur?.()||null,ze=0,ae=0;return{groupe:n,cases:Q,porte:oe.porte,porteRetour:et,sol:C,entree:{x:Ie.x,z:Ie.z,yaw:3.25,pitch:0},depart:{x:2.3,z:6.6,yaw:.16,pitch:.02},lumieresOmbre:{fortes:[w],legeres:[P]},limites:{minX:-bt+.7,maxX:bt-.7,minZ:-yt+.7,maxZ:yt-.7},obstacles:[{x:0,z:hs,r:1},{x:-1.5,z:hs+.3,r:.6},{x:1.5,z:hs+.3,r:.6},{x:-4.1,z:-7.75,r:.5},{x:4.1,z:-7.75,r:.5},{x:-4.1,z:-yt+.75,r:.45},{x:4.1,z:-yt+.75,r:.45},...ie.map(R=>({x:R.x,z:R.z,r:.65})),...q.map(R=>({x:R.x,z:R.z,r:.45})),{x:bt-.7,z:Ws-2.2,r:.5},{x:bt-.7,z:Ws+2.2,r:.5},{x:0,z:yt-.5,r:1.5},{x:-2.6,z:yt-.6,r:.5},{x:2.6,z:yt-.6,r:.5},{x:-bt+.3,z:7.9,r:.6}],brouillard:657673,animer(R){let X=Math.min(.05,Math.max(0,R-ze));ze=R,ks(i,R),Ee.animer(X,R),ke.animer(X,R),w.intensity=32+6*Math.sin(R*11.7)+4*Math.sin(R*5.3),L.forEach((be,Xe)=>{be.intensity=10+1.2*Math.sin(R*(8+Xe)+Xe*2)+.7*Math.sin(R*19+Xe)}),T.forEach((be,Xe)=>{be.intensity=12+1.6*Math.sin(R*(9+Xe)+Xe*3)+Math.sin(R*23+Xe)}),Ne.animer(R),oe.animer(R);for(let be of ft)be.animer(R);for(let be of le)be.animer(R);let J=et._k;J<.01&&et._kPrec>.01&&(ae=1),et._kPrec=J,ae=Math.max(0,ae-X*.6);let re=J*J*(3-2*J);for(let be of We){let Xe=Fe.includes(be);be.deformer(R,Xe?re:0,et._pousse,1+(Xe?ae*6*Math.sin(R*5):0))}let pe=V(),Se=99;if(pe)for(let be of q)Se=Math.min(Se,Math.hypot(pe.x-be.x,pe.z-be.z));if(tt&&Se<WM&&!t?.occupe?.()){tt=!1,mt=R;for(let be of q)be.p.crier(R+be.delai);t?.jouer?.(VM)}!tt&&Se>XM&&R-mt>3.5&&(tt=!0);for(let be of q){let Xe=null;if(pe){let gt=Math.atan2(-(pe.x-be.x),-(pe.z-be.z))-be.ry;Xe=Math.atan2(Math.sin(gt),Math.cos(gt))}be.p.animer(R,Xe)}}}}function KM({res:s,add:e,flammes:t,WP:n,HP:i}){let r=new Be;e(r);let o=Zn,a=-yt,c=Ht,l=2.6,u=6,h=.3,d=.2,f=a-l,g=f-u*h-.4,x=(B,K)=>s.materiau("mur",B,K,{color:9341313,roughness:.95,relief:1.6}),m=c+2.3,p=c+u*d+2.3;for(let B of[-1,1]){let K=a-g,N=new O(new it(K,p-c+.2),x(K/2.6,(p-c)/2.6));N.position.set(o+B*n,(p+c-.2)/2,(a+g)/2),N.rotation.y=-B*Math.PI/2,r.add(N)}let E=new O(new it(2*n,p-c),x(.5,2));E.position.set(o,(p+c)/2,g),r.add(E);let _=s.materiau("sol",1/1.6,1/1.6,{color:9406332,roughness:1,relief:.9}),y=[],P=(B,K,N,W)=>{let Z=new Ce(2*n,W,B-K);Z.translate(o,N-W/2,(B+K)/2),y.push(Z)};P(a+.02,f,c,.3);for(let B=0;B<u;B++)P(f-B*h,f-(B+1)*h-.02,c+(B+1)*d,(B+1)*d+.3);P(f-u*h,g,c+u*d,u*d+.3),r.add(new O(Cn(y),_));let w=x(.6,1.2),b=new O(new it(2*n,l),w);b.rotation.x=Math.PI/2,b.position.set(o,m,(a+f)/2),r.add(b);let L=f-g,T=u*d,v=new O(new it(2*n,Math.hypot(L,T)),w);v.position.set(o,m+T/2,(f+g)/2),v.rotation.x=Math.PI/2-Math.atan2(T,L),r.add(v);{let B=new Dt;B.moveTo(-n,0),B.lineTo(n,0),B.lineTo(n,2.3),B.lineTo(-n,2.3),B.closePath();let K=new fi;K.moveTo(-n,.001),K.lineTo(-n,i),K.absarc(0,i,n,Math.PI,0,!0),K.lineTo(n,.001),K.closePath(),B.holes.push(K);let N=new O(new Sn(B,16),x(.4,.8));N.position.set(o,c,a-.01),N.rotation.y=Math.PI,r.add(N)}let C=new Be;C.position.set(o-n+.02,c+1.5,a-1.7),C.rotation.y=Math.PI/2,r.add(C);let U=new O(new Ce(.07,.07,.26),Gn.FER);U.position.set(0,0,.13),C.add(U);let z=new O(new Pe(.035,.028,.45,8),new Ae({color:4072980,roughness:.9}));z.position.set(0,.13,.28),z.rotation.x=.3,C.add(z);let G=fn(.5);G.position.set(0,.43,.35),C.add(G),t.push(G);let ee=new cn(16756848,3.5,4.5,1.5);return ee.position.set(o,c+1.6,a-1.6),r.add(ee),{groupe:r,animer(B){ee.intensity=3.5+.5*Math.sin(B*10.3)+.4*Math.sin(B*23)}}}function JM({res:s,add:e,fondre:t,bloc:n,matPierreClaire:i,formePorte:r,DW:o,DH:a,DR:c,DC:l,aApex:u}){let h=new Be;h.position.set(bt,0,Ws),h.rotation.y=-Math.PI/2,e(h);let d=Gn.FER,f=r(0,0,.42);f.holes.push(r(0,0,0));let g=new an(f,{depth:.36,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20}),x=s.materiau("mur",1/1.2,1/1.2,{color:12630186,roughness:.95,relief:1.4}),m=new O(g,x);m.position.z=-.12,h.add(m);{let v=a+Math.sqrt(c*c-l*l),C=new O(new it(.7,.875),new Ae({map:tm(),transparent:!0,alphaTest:.3,roughness:.6,metalness:.2}));C.position.set(0,v+.75,.05),h.add(C)}let p=1.6,E=new O(new it(2*o+.6,6),new Pt({map:$M(),fog:!1}));E.position.set(0,3,-p),h.add(E);for(let v of[-1,1]){let C=new O(new it(p,6),s.materiau("mur",p/3,2,{color:12104360,roughness:.95}));C.position.set(v*o,3,-p/2),C.rotation.y=-v*Math.PI/2,h.add(C)}let _=new O(new it(2*o,p),s.materiau("sol",1,.5,{color:10130054,roughness:1}));_.rotation.x=-Math.PI/2,_.position.set(0,.002,-p/2),h.add(_);let y=new O(new Ce(2*o+.2,.08,.5),i);y.position.set(0,.04,0),h.add(y);let P=new Ae({map:ZM(),roughness:.82,color:12098176});P.map.wrapS=P.map.wrapT=dn,P.map.repeat.set(.33,.2);let w=[],b=a+Math.sqrt(c*c-l*l);for(let v of[-1,1]){let C=new Dt;v<0?(C.moveTo(-o,0),C.lineTo(0,0),C.lineTo(0,b-.01),C.absarc(l,a,c,u,Math.PI,!1)):(C.moveTo(0,0),C.lineTo(o,0),C.lineTo(o,a),C.absarc(-l,a,c,0,Math.PI-u,!1),C.lineTo(0,b-.01)),C.closePath();let U=new an(C,{depth:.1,bevelEnabled:!1,curveSegments:14});U.translate(-v*o,0,0);let z=new Be;z.position.set(v*o,0,-.05),h.add(z),z.add(new O(U,P));let G=[],ee=W=>{let Z=W.index?W.toNonIndexed():W;Z.clearGroups();for(let ue of Object.keys(Z.attributes))["position","normal","uv"].includes(ue)||Z.deleteAttribute(ue);G.push(Z)},B=-v;for(let W of[.55,1.75,2.95]){let Z=new Ce(o*.92,.09,.025);Z.translate(B*o*.46,W,.115),ee(Z);let ue=new It(.07,.018,6,12,Math.PI*1.5);ue.translate(B*o*.93,W+.02,.115),ee(ue);for(let Me=1;Me<7;Me++){let Ge=new Oe(.022,6,4);Ge.translate(B*o*.13*Me,W,.13),ee(Ge)}}for(let W=.25;W<a+.8;W+=.4)for(let Z=1;Z<=3;Z++){if(Math.abs((W-.55)%1.2)<.15)continue;let ue=new Oe(.018,6,4);ue.translate(B*o*(.25*Z),W,.11),ee(ue)}let K=new It(.11,.022,8,18);K.translate(B*(o-.25),1.35,.14),ee(K);let N=new Pe(.07,.07,.02,12);N.rotateX(Math.PI/2),N.translate(B*(o-.25),1.47,.115),ee(N),z.add(new O(Cn(G),d)),w.push({pivot:z,s:v})}let L={type:"porte"};return h.traverse(v=>{v.isMesh&&w.some(C=>v.parent===C.pivot)&&(v.userData.action=L)}),{porte:{groupe:h,action:L,ouverture:0,cible:0,arret:{x:bt-3.4,z:Ws,yaw:-Math.PI/2,pitch:.08},traversee:{x:bt+1.2,z:Ws,yaw:-Math.PI/2,pitch:.02},delaiOuverture:1800,animer(v){this.ouverture+=(this.cible-this.ouverture)*Math.min(1,v*1.3);let C=this.ouverture*1.35;for(let U of w)U.pivot.rotation.y=U.s<0?-C:C}},animer(){}}}var In=window.CALENDRIER||{annee:2026,salles:[],cases:[],decor:[]},xr={"table-ronde":{construire:Np,ressources:Up},"salle-a-manger":{construire:Op,ressources:Bp},"chambre-du-roi":{construire:Wp,ressources:Vp},"salle-du-trone":{construire:nm,ressources:em}},Ze=s=>document.querySelector(s),Sl=/apercu/.test(location.hash)||/apercu/.test(location.search),Yd="kaamelott-avent-vus-"+In.annee,hm="kaamelott-avent-apercu-jour",dm="kaamelott-avent-salle-vue-",qs=1.65,_i=matchMedia("(prefers-reduced-motion: reduce)").matches,Vd=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ro=(s,e,t)=>Math.max(e,Math.min(t,s)),Ca=0;if(Sl)try{Ca=+localStorage.getItem(hm)||1}catch{Ca=1}var e2=s=>new Date(In.annee,11,s);function t2(){try{let e={};for(let t of new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Zurich",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date))e[t.type]=+t.value;if(e.year&&e.month&&e.day)return{a:e.year,m:e.month,j:e.day}}catch{}let s=new Date;return{a:s.getFullYear(),m:s.getMonth()+1,j:s.getDate()}}function Ai(){if(Ca)return Ca;let{a:s,m:e,j:t}=t2();return s<In.annee||s===In.annee&&e<12?+In.avantPremiere||0:s===In.annee&&e===12?Math.min(t,25):25}var ds=s=>s<=Ai(),$d=s=>s<Ai(),Ia=s=>In.cases.find(e=>e.jour===s)||{jour:s};function n2(s){if(!s)return"";let e=String(s).match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);return e?e[1]:/^[\w-]{11}$/.test(s)?s:""}function Zd(s){return Array.isArray(s.repliques)&&s.repliques.length?s.repliques.map(e=>({texte:e.texte||e.replique||"",personnage:e.personnage||"",gif:e.gif||"",mp3:e.mp3||"",mp4:e.mp4||""})):[{texte:s.replique||"",personnage:s.personnage||"",gif:s.gif||"",mp3:s.mp3||"",mp4:s.mp4||""}]}var Wd=s=>s.texte?`\xAB ${s.texte} \xBB`:"R\xE9plique \xE0 renseigner",fm=s=>Zd(s).map(e=>e.mp3).filter(Boolean),Ao=new Set;try{Ao=new Set(JSON.parse(localStorage.getItem(Yd)||"[]"))}catch{}function i2(s){Ao.add(s);try{localStorage.setItem(Yd,JSON.stringify([...Ao]))}catch{}}var im=0;function Ys(s){let e=Ze("#toast");e.textContent=s,e.hidden=!1,clearTimeout(im),im=setTimeout(()=>{e.hidden=!0},2800)}var ri=null,So=!0,Xd=[],sm=new Map,Ra=new Set;function La(){if(ri){ri.state==="suspended"&&ri.resume().catch(()=>{});return}try{ri=new(window.AudioContext||window.webkitAudioContext),ri.resume()}catch{ri=null}}async function s2(s){let e=sm.get(s);if(!e){let t=await fetch(s);e=await ri.decodeAudioData(await t.arrayBuffer()),sm.set(s,e)}return e}function Kd(){for(let s of Xd)try{s.stop()}catch{}Xd=[]}async function _l(s){let e=[].concat(s).filter(Boolean);if(!(!ri||!So||!e.length))try{ri.state==="suspended"&&await ri.resume();let t=await Promise.all(e.map(s2));Kd();let n=ri.currentTime+.02;for(let i of t){let r=ri.createBufferSource();r.buffer=i,r.connect(ri.destination),r.start(n),Xd.push(r),n+=i.duration+.6}}catch{}}var Pa=!1;function pm(){let s=document.documentElement;document.fullscreenElement||!s.requestFullscreen||s.requestFullscreen().then(()=>{Pa=!0}).catch(()=>{})}function r2(){Pa&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Pa=!1}var mm=()=>document.fullscreenElement||document.webkitFullscreenElement||null;function o2(){let s=document.documentElement;if(mm()){Pa=!1,(document.exitFullscreen||document.webkitExitFullscreen)?.call(document);return}let e=s.requestFullscreen||s.webkitRequestFullscreen;if(e){Pa=!1;try{let t=e.call(s);t?.catch&&t.catch(()=>Ys("Le navigateur a refus\xE9 le plein \xE9cran."))}catch{}}}function rm(){let s=document.querySelector("#btnPleinEcran");if(!s)return;let e=!!mm();s.setAttribute("aria-pressed",String(e)),s.querySelector(".lib").textContent=e?"Quitter le plein \xE9cran":"Plein \xE9cran"}var yr=Ze("#scene"),bn=null;try{bn=new wc({canvas:yr,antialias:!0,powerPreference:"high-performance"})}catch{bn=null}var Xs=new Ac,wt=new En(70,1,.05,60);wt.rotation.order="YXZ";var a2=matchMedia("(pointer: coarse)").matches,c2=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3,js=c2?"basse":a2?"moyenne":"haute",om=()=>js==="haute"?1.75:js==="moyenne"?1.5:1.25,l2={uniforms:{tDiffuse:{value:null},temps:{value:0},resolution:{value:new ve(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float temps; uniform vec2 resolution; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 0.82);
      vec3 ombres = vec3(0.90, 0.97, 1.05), hautes = vec3(1.07, 1.0, 0.86);
      c *= mix(ombres, hautes, smoothstep(0.05, 0.75, l));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
      c = c * 0.96 + 0.015;
      float d = distance(vUv, vec2(0.5));
      c *= mix(1.0, 0.5, smoothstep(0.32, 0.86, d));
      float n = fract(sin(dot(vUv * resolution + temps * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * 0.03;
      gl_FragColor = vec4(c, 1.0);
    }`},Gi=null,wo=null,El=null;function u2(){bn.shadowMap.enabled=!0,bn.shadowMap.type=Ph,Gi=new el(bn),Gi.addPass(new tl(Xs,wt)),wo=new go(new ve(innerWidth/2,innerHeight/2),.55,.55,.88),wo.enabled=js!=="basse",Gi.addPass(wo),Gi.addPass(new nl),El=new mo(l2),Gi.addPass(El),Ml()}function vl(s=0){Gi?(El.uniforms.temps.value=s%100,Gi.render()):bn.render(Xs,wt)}function gm(){if(st?.lumieresOmbre){for(let s of st.lumieresOmbre.fortes)s.castShadow=js!=="basse";for(let s of st.lumieresOmbre.legeres)s.shadow.mapSize.set(js==="basse"?512:1024,js==="basse"?512:1024)}}var gr={n:0,somme:0,fait:!1};function h2(s){gr.fait||js==="basse"||(gr.n++,gr.somme+=s,!(gr.n<90)&&(gr.fait=!0,gr.somme/gr.n>.04&&(js="basse",wo&&(wo.enabled=!1),gm(),Ml())))}function Ml(){if(!bn)return;let s=innerWidth,e=innerHeight;bn.setPixelRatio(Math.min(devicePixelRatio,om())),bn.setSize(s,e,!1),Gi&&(Gi.setPixelRatio(Math.min(devicePixelRatio,om())),Gi.setSize(s,e),wo?.resolution.set(s/2,e/2),El?.uniforms.resolution.value.set(s,e)),wt.aspect=s/e,wt.fov=s<e?78:64,wt.updateProjectionMatrix()}bn&&(bn.toneMapping=ma,bn.toneMappingExposure=1.25,addEventListener("resize",Ml),Ml());var st=null,am=(s,e)=>{let t=In.salles.findIndex(n=>n.id===s);return t<0?null:In.salles[t+e]||null},qd=s=>s?.jours?.length?Math.min(...s.jours):25,dt={yaw:0,pitch:-.04,cible:null,glisse:null,parcours:null},bo=new Map,_r=!1,Wn=!1;function d2(s){s.traverse(e=>{e.geometry?.dispose();for(let t of[].concat(e.material||[])){for(let n of["map","normalMap"])t[n]&&!t[n].userData?.gif&&t[n].dispose();t.dispose()}})}function f2(){let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#120b06"),t.addColorStop(.45,"#5e4430"),t.addColorStop(.55,"#b08860"),t.addColorStop(1,"#1a120c"),e.fillStyle=t,e.fillRect(0,0,256,128);let n=new xn(s);n.mapping=Qo,n.colorSpace=At;let i=new ro(bn),r=i.fromEquirectangular(n).texture;return i.dispose(),n.dispose(),r}async function xm(s,e){let t=xr[s],n=await Pp(t.ressources,e);st&&(Xs.remove(st.groupe),d2(st.groupe),bo.clear()),st=t.construire({decor:In.decor||[],res:n,moteur:w2}),st.id=s;let i=am(s,1),r=am(s,-1);st.porte&&(st.porte.versSalle=i?.id||"",st.porte.jour=qd(i)),st.porteRetour&&(st.porteRetour.versSalle=r?.id||""),gm(),Xs.add(st.groupe),Xs.background=new Qe(st.brouillard),Xs.fog=new Rc(st.brouillard,14,34),wt.position.set(st.depart.x,qs,st.depart.z),dt.yaw=st.depart.yaw,dt.pitch=(st.depart.pitch??0)+(innerWidth<innerHeight?.06:0),dt.cible=null,dt.glisse=null,dt.parcours=null,Ze("#nomSalle").textContent=In.salles.find(o=>o.id===s)?.nom||"",Ra.clear();for(let o of Object.keys(st.cases).map(Number)){p2(o);let a=st.cases[o];a.ouverture=a.cible,ym(o)<3.2&&Ra.add(o)}}function ym(s){let e=st.cases[s];return Math.hypot(wt.position.x-e.position.x,wt.position.z-e.position.z)}function zd(s,e){s.map&&s.map!==e&&!s.map.userData?.gif&&s.map.dispose(),s.map=e,s.color.setScalar(1),s.needsUpdate=!0}function _m(s,e,t){let n=s.cadreRatio;e>n?(t.repeat.set(n/e,1),t.offset.set((1-n/e)/2,0)):(t.repeat.set(1,e/n),t.offset.set(0,0))}function p2(s){let e=st?.cases[s];if(!e)return;let t=ds(s),n=$d(s),i=Ia(s);for(let u of e.matsVolets)u.color.setScalar(t?1:.45);if(e.pulse=t&&!n,e.cible=n?1:0,e.lumiereCible=0,!n)return;let r=Zd(i),o=r.map(Wd),a=[...new Set(r.map(u=>u.personnage).filter(Boolean))];a.length===1&&o.push("\u2014 "+a[0]),zd(e.plaque.material,lr(o,{taille:40}));let c=()=>zd(e.ecran.material,lr(r.map(Wd),{W:512,H:376,taille:40,titre:i.episode||""})),l=r.map(u=>u.gif).filter(Boolean);l.length&&!bo.has(s)?(bo.set(s,null),Promise.all(l.map(Mp)).then(u=>{for(let h of u)h.texture.userData.gif=!0;bo.set(s,{liste:u,i:0,t:0,c:e}),_m(e,u[0].ratio,u[0].texture),zd(e.ecran.material,u[0].texture)}).catch(()=>{bo.delete(s),c()})):l.length||c()}function Tl(s,e){let t=st.limites;for(let n=0;n<2;n++){s=Ro(s,t.minX,t.maxX),e=Ro(e,t.minZ,t.maxZ);for(let i of st.obstacles){let r=s-i.x,o=e-i.z,a=Math.hypot(r,o);if(a<i.r){let c=i.r/(a||.001);s=i.x+r*c,e=i.z+o*c}}}return{x:s,z:e}}var cm=new qc;function Em(s,e){let t=new ve(s/innerWidth*2-1,-(e/innerHeight)*2+1);cm.setFromCamera(t,wt);for(let n of cm.intersectObject(st.groupe,!0))if(!n.object.isSprite&&(n.object.userData.action||n.object.userData.sol||n.object.userData.mur))return n;return null}function ki(s,e,t=.35){let n=Tl(s.x,s.z),i={x:wt.position.x,z:wt.position.z},r=null,o=n.x-i.x,a=n.z-i.z,c=o*o+a*a;if(c>1e-4)for(let u of st.obstacles){let h=Ro(((u.x-i.x)*o+(u.z-i.z)*a)/c,0,1),d=i.x+o*h,f=i.z+a*h,g=Math.hypot(d-u.x,f-u.z);if(g<u.r&&h>.05&&h<.95){let x=d-u.x,m=f-u.z;g<.001&&(x=-a,m=o);let p=(u.r+.6)/Math.hypot(x,m),E={x:u.x+x*p,z:u.z+m*p};r={x:2*E.x-(i.x+n.x)/2,z:2*E.z-(i.z+n.z)/2};break}}let l=r?(Math.hypot(r.x-i.x,r.z-i.z)+Math.hypot(n.x-r.x,n.z-r.z))*.8:Math.sqrt(c);dt.cible=null,dt.glisse={de:{x:i.x,z:i.z,yaw:dt.yaw,pitch:dt.pitch},vers:{x:n.x,z:n.z,yaw:s.yaw,pitch:s.pitch??-.02},ctrl:r,t:0,dur:Ro(l/3.4,t,2.4),fin:e}}function vm(s,e,t){let n=new la(s.map(i=>new H(i.x,i.y??qs,i.z)),!1,"centripetal");dt.cible=null,dt.glisse=null,dt.parcours={courbe:n,t:0,dur:e,fin:t,avance:Math.min(.15,2/n.getLength())}}function m2(s){let e=dt.parcours;e.t=Math.min(1,e.t+s/e.dur);let t=Tm(e.t);e.courbe.getPointAt(t,wt.position);let n=e.courbe.getPointAt(Math.min(1,t+e.avance)).sub(wt.position);n.lengthSq()<1e-6&&n.copy(e.courbe.getTangentAt(Math.min(.999,t)));let i=Math.atan2(-n.x,-n.z),r=Ro(Math.atan2(n.y,Math.hypot(n.x,n.z))*.2,-.15,.15),o=Math.min(1,s*4);dt.yaw=Sm(dt.yaw,i,o),dt.pitch+=(r-dt.pitch)*o,wt.rotation.set(dt.pitch,dt.yaw,0),e.t>=1&&(dt.parcours=null,e.fin?.())}function g2(s,e){if(Wn||dt.parcours)return;let t=Em(s,e);if(!t)return;let n=t.object.userData.action;n?.type==="case"?y2(n.jour):n?.type==="porte"?_2():n?.type==="retour"?Da(-1):n?.type==="livre"?A2():n?.type==="objet"?n.toucher?.(t):t.object.userData.sol&&(dt.glisse=null,dt.cible=Tl(t.point.x,t.point.z))}function x2(s){let e=s.coins().map(o=>o.project(wt)),t=e.map(o=>(o.x+1)/2*innerWidth),n=e.map(o=>(1-o.y)/2*innerHeight),i=Math.min(...t),r=Math.min(...n);return{left:i,top:r,width:Math.max(...t)-i,height:Math.max(...n)-r}}function y2(s){if(!ds(s)){Ys(`Patience ! Cette case s'ouvre le ${s} d\xE9cembre.`);return}let e=st.cases[s];pm(),Wn=!0;let t=innerWidth<innerHeight?2.7:1.8,n={x:e.position.x+e.normale.x*t,z:e.position.z+e.normale.z*t,yaw:e.arret.yaw,pitch:Math.atan2(e.position.y-qs,t)};ki(n,()=>{let i=e.ouverture>.9;e.cible=1,e.lumiereCible=1,setTimeout(()=>{Wn=!1,bm(s,x2(e))},_i||i?150:900)},.6)}function _2(){let s=st.porte;if(!s.versSalle){ki(s.arret),Ys("Cette porte ne m\xE8ne nulle part\u2026 pour l'instant.");return}if(!ds(s.jour)){ki(s.arret),Ys(`Cette porte s'ouvrira le ${s.jour} d\xE9cembre.`);return}Da(1)}function Gd(s,e){let t=s.groupe,n=t.rotation.y;return{x:t.position.x+Math.sin(n)*e,z:t.position.z+Math.cos(n)*e,yaw:n+Math.PI,pitch:.02}}async function Mm(s,e){try{localStorage.setItem(dm+s,"1")}catch{}await xm(s);let t=e==="avant"?st.porteRetour:e==="arriere"?st.porte:null,n=e==="avant"?st.entree||t&&Gd(t,2.2):t?Gd(t,2.2):null;if(n)if(t?.parcours&&!_i){let i=[...t.parcours.points].reverse();wt.position.set(i[0].x,i[0].y??qs,i[0].z),dt.yaw=Math.atan2(-(i[1].x-i[0].x),-(i[1].z-i[0].z)),dt.pitch=0,t.ouverture=1,t.cible=1,vm(i,t.parcours.duree*.85,()=>{t.cible=0})}else if(t&&!_i){let i=Gd(t,.9);wt.position.set(i.x,qs,i.z),dt.yaw=n.yaw,dt.pitch=n.pitch??0,t.ouverture=1,t.cible=1,ki(n,()=>{t.cible=0},1.3)}else wt.position.set(n.x,qs,n.z),dt.yaw=n.yaw,dt.pitch=n.pitch??0}function Da(s=1){let e=s>0?st.porte:st.porteRetour;if(!(!e||Wn)){if(!e.versSalle){ki(e.arret);return}Wn=!0,ki(e.arret,()=>{e.cible=1,setTimeout(()=>{if(!xr[e.versSalle]){Ys("La suite du ch\xE2teau se pr\xE9pare\u2026 Revenez bient\xF4t !"),setTimeout(()=>{e.cible=0,Wn=!1},2200);return}let t=Ze("#fondu"),n=async()=>{await Mm(e.versSalle,s>0?"avant":"arriere"),t.classList.remove("actif"),Wn=!1};if(e.parcours&&!_i){let i=e.parcours.duree||5;vm(e.parcours.points,i),setTimeout(()=>t.classList.add("actif"),(i-.9)*1e3),setTimeout(n,i*1e3+100);return}ki(e.traversee,null,1.6),setTimeout(()=>t.classList.add("actif"),700),setTimeout(n,1500)},_i?300:e.delaiOuverture??1700)},.8)}}async function E2(s){if(Wn||!xr[s]||!st||s===st.id)return;Wn=!0;let e=Ze("#fondu");e.classList.add("actif"),await new Promise(n=>setTimeout(n,_i?50:800));let t=In.salles.findIndex(n=>n.id===s)>In.salles.findIndex(n=>n.id===st.id);await Mm(s,t?"avant":"arriere"),e.classList.remove("actif"),Wn=!1}var Vn=null;yr.addEventListener("pointerdown",s=>{s.pointerType==="mouse"&&s.button!==0||(Vn={id:s.pointerId,x:s.clientX,y:s.clientY,t:performance.now(),bouge:0},yr.setPointerCapture?.(s.pointerId))});yr.addEventListener("pointermove",s=>{if(Vn&&s.pointerId===Vn.id){let e=s.clientX-Vn.x,t=s.clientY-Vn.y;if(Vn.x=s.clientX,Vn.y=s.clientY,Vn.bouge+=Math.abs(e)+Math.abs(t),Vn.bouge>8&&!Wn){let n=s.pointerType==="touch"?.006:.004;dt.yaw+=e*n,dt.pitch=Ro(dt.pitch+t*n,-.7,.6),dt.glisse=null}}else if(s.pointerType==="mouse"&&st){let e=Em(s.clientX,s.clientY);yr.style.cursor=e?.object.userData.action?"pointer":"grab"}});yr.addEventListener("pointerup",s=>{if(!Vn||s.pointerId!==Vn.id)return;let e=Vn.bouge<=8&&performance.now()-Vn.t<500;Vn=null,e&&st&&g2(s.clientX,s.clientY)});yr.addEventListener("pointercancel",()=>{Vn=null});var yi=new Set;addEventListener("keydown",s=>{if(s.key==="Escape"){_r?wm():Er?Qd():Ze("#grille").hidden=!0;return}_r||vr||Er||Wn||s.target.closest?.("input, textarea, select")||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","z","q"].includes(s.key)&&(yi.add(s.key),dt.cible=null,dt.glisse=null,s.preventDefault())});addEventListener("keyup",s=>yi.delete(s.key));var Co=new fo,Tm=s=>s*s*(3-2*s);function Sm(s,e,t){let n=((e-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*t}function lm(){let s=Co.getDelta(),e=Math.min(s,.05),t=Co.elapsedTime;if(!st||_r||vr){st&&vr&&(st.animer(t),vl(t));return}h2(s),b2(s);let n=(yi.has("ArrowUp")||yi.has("w")||yi.has("z"))-(yi.has("ArrowDown")||yi.has("s")),i=(yi.has("ArrowLeft")||yi.has("a")||yi.has("q"))-(yi.has("ArrowRight")||yi.has("d"));if(dt.yaw+=i*1.8*e,n){let o=Tl(wt.position.x-Math.sin(dt.yaw)*n*2.6*e,wt.position.z-Math.cos(dt.yaw)*n*2.6*e);wt.position.x=o.x,wt.position.z=o.z}if(dt.cible){let o=dt.cible.x-wt.position.x,a=dt.cible.z-wt.position.z,c=Math.hypot(o,a);if(c<.04)dt.cible=null;else{let l=Math.min(c,2.6*e),u=Tl(wt.position.x+o/c*l,wt.position.z+a/c*l);wt.position.x=u.x,wt.position.z=u.z}}if(dt.glisse){let o=dt.glisse;o.t=Math.min(1,o.t+e/o.dur);let a=Tm(o.t);if(o.ctrl){let c=1-a;wt.position.x=c*c*o.de.x+2*c*a*o.ctrl.x+a*a*o.vers.x,wt.position.z=c*c*o.de.z+2*c*a*o.ctrl.z+a*a*o.vers.z}else wt.position.x=o.de.x+(o.vers.x-o.de.x)*a,wt.position.z=o.de.z+(o.vers.z-o.de.z)*a;dt.yaw=Sm(o.de.yaw,o.vers.yaw,a),dt.pitch=o.de.pitch+(o.vers.pitch-o.de.pitch)*a,o.t>=1&&(dt.glisse=null,o.fin?.())}dt.parcours?m2(e):(wt.position.y=qs,wt.rotation.set(dt.pitch,dt.yaw,0)),st.animer(t),st.porte?.animer(e),st.porteRetour?.animer(e);let r=Ai();for(let o of Object.values(st.cases)){let a=_i?1:Math.min(1,e*3.2);o.ouverture+=(o.cible-o.ouverture)*a;let c=o.ouverture*1.95;o.volets[0].rotation.y=-c,o.volets[1].rotation.y=c,o.lumiere+=(o.lumiereCible-o.lumiere)*Math.min(1,e*4),o.halo.material.opacity=o.lumiere*.9,o.halo.scale.setScalar(1.6+o.lumiere*1.6);let l=o.pulse&&o.jour===r?.18+.16*Math.sin(t*3):0;for(let u of o.matsVolets)u.emissiveIntensity=l}for(let o of bo.values())if(o&&(o.liste[o.i].avancer(e*1e3),o.t+=e,o.liste.length>1&&o.t>6)){o.t=0,o.i=(o.i+1)%o.liste.length;let a=o.liste[o.i];_m(o.c,a.ratio,a.texture),o.c.ecran.material.map=a.texture,o.c.ecran.material.needsUpdate=!0}for(let o of Object.keys(st.cases).map(Number)){let a=fm(Ia(o));if(!$d(o)||!a.length)continue;let c=ym(o);c<2.8&&!Ra.has(o)?(Ra.add(o),_l(a)):c>4&&Ra.delete(o)}vl(t)}var Po=null,Io=null,wa=null;function v2(){return window.YT?.Player?Promise.resolve():wa||(wa=new Promise((s,e)=>{window.onYouTubeIframeAPIReady=()=>s();let t=document.createElement("script");t.src="https://www.youtube.com/iframe_api",t.onerror=()=>e(new Error("API YouTube indisponible")),document.head.appendChild(t),setTimeout(()=>e(new Error("d\xE9lai d\xE9pass\xE9")),8e3)}).catch(s=>{throw wa=null,s}),wa)}function kd(s,e){let t=Ze("#mLecteur");t.innerHTML=s?`<div class="vide"><p>Le lecteur ne peut pas s'afficher ici.</p><a class="btn" href="https://www.youtube.com/watch?v=${Vd(s)}${e?"&t="+ +e+"s":""}" target="_blank" rel="noopener">Regarder l'\xE9pisode sur YouTube</a></div>`:`<div class="vide"><p>L'\xE9pisode de ce jour n'est pas encore renseign\xE9.</p></div>`,Ze("#mFini").hidden=!1}function M2(s,e){let t=Ze("#ouverture");if(!s||_i){e();return}t.style.transition="none",Object.assign(t.style,{left:s.left+"px",top:s.top+"px",width:s.width+"px",height:s.height+"px",opacity:"1"}),t.hidden=!1,t.offsetWidth,t.style.transition="",t.classList.add("plein");let n=!1,i=()=>{n||(n=!0,e(),t.classList.add("fondu"),setTimeout(()=>{t.hidden=!0,t.classList.remove("plein","fondu")},450))};t.addEventListener("transitionend",i,{once:!0}),setTimeout(i,900)}function bm(s,e){let t=Ia(s);Io=s,M2(e,()=>{_r=!0,Ze("#mJour").textContent=`${s} d\xE9cembre`,Ze("#mEpisode").textContent=t.episode||"\xC9pisode \xE0 renseigner",Ze("#mRevel").hidden=!0,Ze("#mFini").hidden=!0,Ze("#mPasser").hidden=!1,Ze("#mPasser").textContent=Ao.has(s)&&s<Ai()?"Voir les r\xE9pliques":"Passer directement \xE0 la r\xE9plique";let n=Ze("#mLecteur");n.innerHTML='<div id="yt"></div>';let i=n2(t.youtube);i?v2().then(()=>{Io===s&&(Po=new YT.Player("yt",{videoId:i,width:"100%",height:"100%",playerVars:{autoplay:1,start:+t.debut||0,...+t.fin?{end:+t.fin}:{},rel:0,playsinline:1,fs:1},events:{onReady:r=>{try{r.target.playVideo()}catch{}},onStateChange:r=>{r.data===0&&Jd()},onError:()=>kd(i,t.debut)}}))}).catch(()=>kd(i,t.debut)):kd("",0),Ze("#modale").hidden=!1,Ze("#modale .fermer").focus({preventScroll:!0})})}function Jd(){let s=Io;if(s==null)return;let e=Ia(s),t=Zd(e);Ze("#mSurTitre").textContent=t.length>1?"Les r\xE9pliques du jour":"La r\xE9plique du jour";let n=Ze("#mListe");n.innerHTML="";let i=(r,o,a)=>{let c=document.createElement("a");return c.className="btn",c.href=r,c.setAttribute("download",o),c.textContent=a,c};t.forEach((r,o)=>{let a=document.createElement("div");a.className="replique";let c=document.createElement("blockquote");if(c.textContent=Wd(r),a.append(c),r.personnage){let h=document.createElement("p");h.className="perso",h.textContent="\u2014 "+r.personnage,a.append(h)}let l=document.createElement("div");l.className="actions";let u=`kaamelott-${String(s).padStart(2,"0")}${t.length>1?"-"+(o+1):""}`;if(r.mp3){let h=document.createElement("button");h.className="btn",h.textContent="\xC9couter",h.addEventListener("click",()=>{La(),_l(r.mp3)}),l.append(h)}r.gif&&l.append(i(r.gif,u+".gif","T\xE9l\xE9charger le GIF")),r.mp3&&l.append(i(r.mp3,u+".mp3","T\xE9l\xE9charger l'audio")),r.mp4&&l.append(i(r.mp4,u+".mp4","T\xE9l\xE9charger la vid\xE9o")),l.children.length&&a.append(l),n.append(a)}),Ze("#mSansFichiers").hidden=t.some(r=>r.gif||r.mp3||r.mp4),Ze("#mRevel").hidden=!1,Ze("#mRevel").scrollTop=0,Ze("#mPasser").hidden=!0,Ze("#mFini").hidden=!0,Ao.has(s)||(i2(s),tf());try{Po?.pauseVideo()}catch{}_l(fm(e))}function T2(){let s=Ia(Io);Ze("#mRevel").hidden=!0,Ze("#mPasser").hidden=!1,Ze("#mPasser").textContent="Voir les r\xE9pliques";try{Po?.seekTo(+s.debut||0,!0),Po?.playVideo()}catch{}}function wm(){try{Po?.destroy()}catch{}let s=Io;Po=null,Io=null,Ze("#mLecteur").innerHTML="",Ze("#modale").hidden=!0,_r=!1,Kd(),r2(),Co.getDelta();let e=st?.cases[s];e&&(e.lumiereCible=0,$d(s)||(e.cible=0))}Ze("#modale .fermer").addEventListener("click",wm);Ze("#mPasser").addEventListener("click",()=>Jd());Ze("#mFini").addEventListener("click",()=>Jd());Ze("#mRevoir").addEventListener("click",T2);var Er=!1;function S2(s,{bouton:e="Reposer"}={}){Ze("#lContenu").innerHTML=s,Ze("#lFermer").textContent=e,Ze("#lecture").hidden=!1,Er=!0,Ze("#lFermer").focus({preventScroll:!0})}function Qd(){Ze("#lecture").hidden=!0,Er=!1,Co.getDelta()}Ze("#lFermer").addEventListener("click",Qd);Ze("#lecture").addEventListener("click",s=>{s.target.id==="lecture"&&Qd()});var ef="kaamelott-avent-temps-jour-",zi={jour:-1,s:0,enregistre:0};function Rm(){let s=Ai();if(zi.jour!==s){let e=0;try{e=+localStorage.getItem(ef+s)||0}catch{}zi={jour:s,s:e,enregistre:e}}return zi.s}function b2(s){if(Rm(),!(Er||document.hidden)&&(zi.s+=Math.min(s,.25),zi.s-zi.enregistre>5)){zi.enregistre=zi.s;try{localStorage.setItem(ef+zi.jour,String(Math.round(zi.s)))}catch{}}}var w2={get jour(){return Ai()},estOuverte:ds,toast:Ys,allerA:(s,e)=>{Wn||ki(s,e)},passer:()=>Da(1),lire:S2,occupe:()=>vr||_r||Er,tempsDuJour:Rm,visiteur:()=>({x:wt.position.x,z:wt.position.z,yaw:dt.yaw}),jouer:s=>_l(s)};function tf(){let s=Ai(),e=i=>{let r=ds(i),o=Ao.has(i)&&i<s,a=r?o?"vue":"ouverte":"fermee",c=r?o?"vue":"\xE0 ouvrir":`le ${i} d\xE9c.`;return`<button class="case ${a}${i===s?" aujourdhui":""}" data-jour="${i}"><span class="num">${i}</span><span class="etat">${c}</span></button>`},t=In.salles.filter(i=>ds(qd(i))),n=In.salles.filter(i=>!ds(qd(i))).flatMap(i=>i.jours);Ze("#gContenu").innerHTML=t.map(i=>{let r=st&&i.id===st.id,o=bn&&st&&!r&&xr[i.id],a=r?' <span class="ici">vous \xEAtes ici</span>':o?` <button class="lien aller" data-salle="${Vd(i.id)}">aller dans cette salle</button>`:"";return`
    <section>
      <h3>${Vd(i.nom)}${a}</h3>
      <div class="cases">${i.jours.map(e).join("")}</div>
    </section>`}).join("")+(n.length?`
    <section>
      <h3>La suite\u2026 surprise !</h3>
      <div class="cases">${n.map(e).join("")}</div>
    </section>`:"")}Ze("#gContenu").addEventListener("click",s=>{let e=s.target.closest(".aller");if(e){Ze("#grille").hidden=!0,E2(e.dataset.salle);return}let t=s.target.closest(".case");if(!t)return;let n=+t.dataset.jour;if(!ds(n)){Ys(`Patience ! Cette case s'ouvre le ${n} d\xE9cembre.`);return}La(),pm(),bm(n,t.getBoundingClientRect())});Ze("#btnGrille").addEventListener("click",()=>{tf(),Ze("#grille").hidden=!1});Ze("#gFermer").addEventListener("click",()=>{bn&&(Ze("#grille").hidden=!0)});(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&(Ze("#btnPleinEcran").hidden=!1,Ze("#btnPleinEcran").addEventListener("click",o2),document.addEventListener("fullscreenchange",rm),document.addEventListener("webkitfullscreenchange",rm));Ze("#btnSon").addEventListener("click",()=>{So=!So,Ze("#btnSon").setAttribute("aria-pressed",String(So)),Ze("#btnSon .lib").textContent=So?"Son activ\xE9":"Son coup\xE9",So||Kd()});var vr=!0,Aa=!1,jd=!0;function R2(){let s=st.vueLivre;wt.position.set(s.x,qs,s.z),dt.yaw=s.yaw,dt.pitch=s.pitch,wt.rotation.set(dt.pitch,dt.yaw,0)}function A2(){st.vueLivre&&(Wn=!0,ki(st.vueLivre,()=>{Wn=!1,vr=!0,Ze("#hud").hidden=!0;let s=Ze("#livre");s.classList.remove("ferme","parti"),s.hidden=!1}))}function C2(){La();let s=Ze("#livre");s.classList.add("ferme"),setTimeout(()=>{s.classList.add("parti"),vr=!1,Co.getDelta(),Ze("#hud").hidden=!1;let e=Aa&&st.porte?.passageAuto;Aa=!1,e?Da():ki(st.depart,null,1.4),jd&&(jd=!1,Ze("#aide").hidden=!1,setTimeout(()=>Ze("#aide").classList.add("estompe"),6e3))},_i?50:750),setTimeout(()=>{s.hidden=!0},_i?100:1300)}function um(){let s=Ai();if(Sl)return`Aper\xE7u : on fait comme si on \xE9tait le ${s>=25?"25":s} d\xE9cembre.`;if(s===0){let e=Math.ceil((e2(1)-new Date)/864e5);return e<=1?"La premi\xE8re case s'ouvre demain !":`La premi\xE8re case s'ouvre dans ${e} jours.`}return s>=25?"Joyeux No\xEBl ! Toutes les cases sont ouvertes.":`Aujourd'hui, la case ${s} vous attend.`}function P2(){if(!Sl)return;let s=Ze("#apJour");s.innerHTML=Array.from({length:25},(e,t)=>t+1).map(e=>`<option value="${e}"${e===Ca?" selected":""}>${e===25?"No\xEBl":e+" d\xE9c."}</option>`).join(""),s.addEventListener("change",()=>{try{localStorage.setItem(hm,s.value)}catch{}location.reload()}),Ze("#apReset").addEventListener("click",()=>{try{localStorage.removeItem(Yd);for(let e of Object.keys(localStorage))(e.startsWith(dm)||e.startsWith(ef)||e.startsWith("kaamelott-avent-chambre-"))&&localStorage.removeItem(e)}catch{}location.reload()}),Ze("#apercu").hidden=!1}async function I2(){Ze("#statut").textContent=um(),P2();let s=Ze("#entrer"),e=In.salles.map(c=>c.id).filter(c=>xr[c]),t=e[0]||Object.keys(xr)[0],n=0;for(let c of In.salles)xr[c.id]&&ds(c.jours[0])&&(t=c.id,n=c.jours[0]);let i=e.indexOf(t);i>0&&Ai()===n&&(Aa=!0,t=e[i-1]);let r=!bn||t===e[0];r||(Ze("#livre").hidden=!0,Ze("#arrivee").hidden=!1);try{await Promise.race([Promise.all([document.fonts.load('64px "Uncial Antiqua"'),document.fonts.load('italic 40px "Cormorant Garamond"'),document.fonts.load('40px "Cormorant Garamond"')]),new Promise(c=>setTimeout(c,3e3))])}catch{}if(!bn){s.disabled=!1,s.textContent="Voir les cases",s.addEventListener("click",()=>{La(),Ze("#livre").hidden=!0,tf(),Ze("#grille").hidden=!1});return}if(u2(),Xs.environment=f2(),Xs.environmentIntensity=.3,await xm(t,c=>{let l=`Le ch\xE2teau se pr\xE9pare\u2026 ${Math.round(c*100)} %`;r?s.textContent=l:Ze("#arriveeTexte").textContent=l}),s.addEventListener("click",C2),r){st.vueLivre&&R2(),vl(),bn.setAnimationLoop(lm),s.disabled=!1,s.textContent="Fermer le livre";return}vr=!1,jd=!1,s.disabled=!1,s.textContent="Fermer le livre",vl(),bn.setAnimationLoop(lm),Co.getDelta(),Ze("#hud").hidden=!1;let a=Ze("#arrivee");a.classList.add("parti"),setTimeout(()=>{a.hidden=!0},_i?50:1300),setTimeout(()=>Ys(um()),_i?100:900),Aa&&st.porte?.passageAuto&&Da(),Aa=!1}for(let s of["pointerup","touchend","click","keydown"])addEventListener(s,La,{passive:!0});var L2=Ai();function bl(){Sl||document.hidden||Ai()!==L2&&!_r&&!Er&&location.reload()}document.addEventListener("visibilitychange",bl);addEventListener("pageshow",bl);addEventListener("focus",bl);setInterval(bl,3e4);I2();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
