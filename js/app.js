var Cm=Object.create;var sf=Object.defineProperty;var Pm=Object.getOwnPropertyDescriptor;var Im=Object.getOwnPropertyNames;var Lm=Object.getPrototypeOf,Dm=Object.prototype.hasOwnProperty;var Tr=(s,e)=>()=>(e||s((e={exports:{}}).exports,e),e.exports);var Hm=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Im(e))!Dm.call(s,i)&&i!==t&&sf(s,i,{get:()=>e[i],enumerable:!(n=Pm(e,i))||n.enumerable});return s};var Um=(s,e,t)=>(t=s!=null?Cm(Lm(s)):{},Hm(e||!s||!s.__esModule?sf(t,"default",{value:s,enumerable:!0}):t,s));var Jh=Tr(Ds=>{"use strict";Object.defineProperty(Ds,"__esModule",{value:!0});Ds.loop=Ds.conditional=Ds.parse=void 0;var vv=function s(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(o){return s(e,o,n,i)});else if(typeof t=="function")t(e,n,i,s);else{var r=Object.keys(t)[0];Array.isArray(t[r])?(i[r]={},s(e,t[r],n,i[r])):i[r]=t[r](e,n,i,s)}return n};Ds.parse=vv;var Mv=function(e,t){return function(n,i,r,o){t(n,i,r)&&o(n,e,i,r)}};Ds.conditional=Mv;var Tv=function(e,t){return function(n,i,r,o){for(var a=[],c=n.pos;t(n,i,r);){var l={};if(o(n,e,i,l),n.pos===c)break;c=n.pos,a.push(l)}return a}};Ds.loop=Tv});var Qh=Tr(_n=>{"use strict";Object.defineProperty(_n,"__esModule",{value:!0});_n.readBits=_n.readArray=_n.readUnsigned=_n.readString=_n.peekBytes=_n.readBytes=_n.peekByte=_n.readByte=_n.buildStream=void 0;var Sv=function(e){return{data:e,pos:0}};_n.buildStream=Sv;var gp=function(){return function(e){return e.data[e.pos++]}};_n.readByte=gp;var bv=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};_n.peekByte=bv;var rl=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};_n.readBytes=rl;var wv=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};_n.peekBytes=wv;var Rv=function(e){return function(t){return Array.from(rl(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};_n.readString=Rv;var Av=function(e){return function(t){var n=rl(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};_n.readUnsigned=Av;var Cv=function(e,t){return function(n,i,r){for(var o=typeof t=="function"?t(n,i,r):t,a=rl(e),c=new Array(o),l=0;l<o;l++)c[l]=a(n);return c}};_n.readArray=Cv;var Pv=function(e,t,n){for(var i=0,r=0;r<n;r++)i+=e[t+r]&&Math.pow(2,n-r-1);return i},Iv=function(e){return function(t){for(var n=gp()(t),i=new Array(8),r=0;r<8;r++)i[7-r]=!!(n&1<<r);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=Pv(i,c.index,c.length):o[a]=i[c.index],o},{})}};_n.readBits=Iv});var xp=Tr(al=>{"use strict";Object.defineProperty(al,"__esModule",{value:!0});al.default=void 0;var Hs=Jh(),bt=Qh(),ol={blocks:function(e){for(var t=0,n=[],i=e.data.length,r=0,o=(0,bt.readByte)()(e);o!==t&&o;o=(0,bt.readByte)()(e)){if(e.pos+o>=i){var a=i-e.pos;n.push((0,bt.readBytes)(a)(e)),r+=a;break}n.push((0,bt.readBytes)(o)(e)),r+=o}for(var c=new Uint8Array(r),l=0,u=0;u<n.length;u++)c.set(n[u],l),l+=n[u].length;return c}},Lv=(0,Hs.conditional)({gce:[{codes:(0,bt.readBytes)(2)},{byteSize:(0,bt.readByte)()},{extras:(0,bt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,bt.readUnsigned)(!0)},{transparentColorIndex:(0,bt.readByte)()},{terminator:(0,bt.readByte)()}]},function(s){var e=(0,bt.peekBytes)(2)(s);return e[0]===33&&e[1]===249}),Dv=(0,Hs.conditional)({image:[{code:(0,bt.readByte)()},{descriptor:[{left:(0,bt.readUnsigned)(!0)},{top:(0,bt.readUnsigned)(!0)},{width:(0,bt.readUnsigned)(!0)},{height:(0,bt.readUnsigned)(!0)},{lct:(0,bt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,Hs.conditional)({lct:(0,bt.readArray)(3,function(s,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(s,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,bt.readByte)()},ol]}]},function(s){return(0,bt.peekByte)()(s)===44}),Hv=(0,Hs.conditional)({text:[{codes:(0,bt.readBytes)(2)},{blockSize:(0,bt.readByte)()},{preData:function(e,t,n){return(0,bt.readBytes)(n.text.blockSize)(e)}},ol]},function(s){var e=(0,bt.peekBytes)(2)(s);return e[0]===33&&e[1]===1}),Uv=(0,Hs.conditional)({application:[{codes:(0,bt.readBytes)(2)},{blockSize:(0,bt.readByte)()},{id:function(e,t,n){return(0,bt.readString)(n.blockSize)(e)}},ol]},function(s){var e=(0,bt.peekBytes)(2)(s);return e[0]===33&&e[1]===255}),Nv=(0,Hs.conditional)({comment:[{codes:(0,bt.readBytes)(2)},ol]},function(s){var e=(0,bt.peekBytes)(2)(s);return e[0]===33&&e[1]===254}),Bv=[{header:[{signature:(0,bt.readString)(3)},{version:(0,bt.readString)(3)}]},{lsd:[{width:(0,bt.readUnsigned)(!0)},{height:(0,bt.readUnsigned)(!0)},{gct:(0,bt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,bt.readByte)()},{pixelAspectRatio:(0,bt.readByte)()}]},(0,Hs.conditional)({gct:(0,bt.readArray)(3,function(s,e){return Math.pow(2,e.lsd.gct.size+1)})},function(s,e){return e.lsd.gct.exists}),{frames:(0,Hs.loop)([Lv,Uv,Nv,Dv,Hv],function(s){var e=(0,bt.peekByte)()(s);return e===33||e===44})}],Ov=Bv;al.default=Ov});var yp=Tr(cl=>{"use strict";Object.defineProperty(cl,"__esModule",{value:!0});cl.deinterlace=void 0;var Fv=function(e,t){for(var n=new Array(e.length),i=e.length/t,r=function(d,f){var g=e.slice(f*t,(f+1)*t);n.splice.apply(n,[d*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<i;u+=a[l])r(u,c),c++;return n};cl.deinterlace=Fv});var _p=Tr(ll=>{"use strict";Object.defineProperty(ll,"__esModule",{value:!0});ll.lzw=void 0;var zv=function(e,t,n){var i=4096,r=-1,o=n,a,c,l,u,h,d,f,w,g,x,P,m,I,T,C,v,p=new Array(n),E=new Array(i),_=new Array(i),y=new Array(i+1);for(m=e,c=1<<m,h=c+1,a=c+2,f=r,u=m+1,l=(1<<u)-1,g=0;g<c;g++)E[g]=0,_[g]=g;var P,w,b,I,T,v,C;for(P=w=b=I=T=v=C=0,x=0;x<o;){if(T===0){if(w<u){P+=t[C]<<w,w+=8,C++;continue}if(g=P&l,P>>=u,w-=u,g>a||g==h)break;if(g==c){u=m+1,l=(1<<u)-1,a=c+2,f=r;continue}if(f==r){y[T++]=_[g],f=g,I=g;continue}for(d=g,g==a&&(y[T++]=I,g=f);g>c;)y[T++]=_[g],g=E[g];I=_[g]&255,y[T++]=I,a<i&&(E[a]=f,_[a]=I,a++,!(a&l)&&a<i&&(u++,l+=a)),f=d}T--,p[v++]=y[T],x++}for(x=v;x<o;x++)p[x]=0;return p};ll.lzw=zv});var vp=Tr(Us=>{"use strict";Object.defineProperty(Us,"__esModule",{value:!0});Us.decompressFrames=Us.decompressFrame=Us.parseGIF=void 0;var Gv=qv(xp()),kv=Jh(),Vv=Qh(),Wv=yp(),Xv=_p();function qv(s){return s&&s.__esModule?s:{default:s}}var jv=function(e){var t=new Uint8Array(e);return(0,kv.parse)((0,Vv.buildStream)(t),Gv.default)};Us.parseGIF=jv;var Yv=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),i=0;i<t;i++){var r=i*4,o=e.pixels[i],a=e.colorTable[o]||[0,0,0];n[r]=a[0],n[r+1]=a[1],n[r+2]=a[2],n[r+3]=o!==e.transparentIndex?255:0}return n},Ep=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var i=e.image,r=i.descriptor.width*i.descriptor.height,o=(0,Xv.lzw)(i.data.minCodeSize,i.data.blocks,r);i.descriptor.lct.interlaced&&(o=(0,Wv.deinterlace)(o,i.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return i.descriptor.lct&&i.descriptor.lct.exists?a.colorTable=i.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),n&&(a.patch=Yv(a)),a};Us.decompressFrame=Ep;var $v=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return Ep(n,e.gct,t)})};Us.decompressFrames=$v});var Ch="170";var Nm=0,rf=1,Bm=2;var L0=1,Ph=2,Zi=3,hi=0,An=1,un=2,Di=0,qr=1,wi=2,of=3,af=4,Om=5,nr=100,Fm=101,zm=102,Gm=103,km=104,Vm=200,Wm=201,Xm=202,qm=203,cu=204,lu=205,jm=206,Ym=207,$m=208,Zm=209,Km=210,Jm=211,Qm=212,eg=213,tg=214,uu=0,hu=1,du=2,Zr=3,fu=4,pu=5,mu=6,gu=7,D0=0,ng=1,ig=2,Ts=0,Ih=1,Lh=2,Dh=3,ma=4,sg=5,Hh=6,Uh=7,cf="attached",rg="detached",H0=300,Kr=301,Jr=302,Qo=303,xu=304,jc=306,dn=1e3,Ji=1001,ea=1002,Nn=1003,Nh=1004;var Vr=1005;var jn=1006,jo=1007;var Li=1008;var ts=1009,U0=1010,N0=1011,ta=1012,Bh=1013,sr=1014,bi=1015,Ri=1016,Oh=1017,Fh=1018,Qr=1020,B0=35902,O0=1021,F0=1022,li=1023,z0=1024,G0=1025,jr=1026,eo=1027,zh=1028,Gh=1029,k0=1030,kh=1031;var Vh=1033,fc=33776,pc=33777,mc=33778,gc=33779,yu=35840,_u=35841,Eu=35842,vu=35843,Mu=36196,Tu=37492,Su=37496,bu=37808,wu=37809,Ru=37810,Au=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Du=37816,Hu=37817,Uu=37818,Nu=37819,Bu=37820,Ou=37821,xc=36492,Fu=36494,zu=36495,V0=36283,Gu=36284,ku=36285,Vu=36286;var to=2300,no=2301,wl=2302,lf=2400,uf=2401,hf=2402,og=2500;var W0=0,Yc=1,ga=2,ag=3200,cg=3201;var X0=0,lg=1,Ii="",Pt="srgb",Bn="srgb-linear",$c="linear",Jt="srgb";var Sr=7680;var df=519,ug=512,hg=513,dg=514,q0=515,fg=516,pg=517,mg=518,gg=519,Wu=35044;var ff="300 es",Qi=2e3,yc=2001,bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,Yo=Math.PI/180,io=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function En(s,e,t){return Math.max(e,Math.min(t,s))}function Wh(s,e){return(s%e+e)%e}function xg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yg(s,e,t){return s!==e?(t-s)/(e-s):0}function $o(s,e,t){return(1-t)*s+t*e}function _g(s,e,t,n){return $o(s,e,1-Math.exp(-t*n))}function Eg(s,e=1){return e-Math.abs(Wh(s,e*2)-e)}function vg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Sg(s,e){return s+Math.random()*(e-s)}function bg(s){return s*(.5-Math.random())}function wg(s){s!==void 0&&(pf=s);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rg(s){return s*Yo}function Ag(s){return s*io}function Cg(s){return(s&s-1)===0&&s!==0}function Pg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ig(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var j0={DEG2RAD:Yo,RAD2DEG:io,generateUUID:ui,clamp:En,euclideanModulo:Wh,mapLinear:xg,inverseLerp:yg,lerp:$o,damp:_g,pingpong:Eg,smoothstep:vg,smootherstep:Mg,randInt:Tg,randFloat:Sg,randFloatSpread:bg,seededRandom:wg,degToRad:Rg,radToDeg:Ag,isPowerOfTwo:Cg,ceilPowerOfTwo:Pg,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:Lg,normalize:Qt,denormalize:Si},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],E=i[1],_=i[4],y=i[7],P=i[2],w=i[5],b=i[8];return r[0]=o*x+a*E+c*P,r[3]=o*m+a*_+c*w,r[6]=o*p+a*y+c*b,r[1]=l*x+u*E+h*P,r[4]=l*m+u*_+h*w,r[7]=l*p+u*y+h*b,r[2]=d*x+f*E+g*P,r[5]=d*m+f*_+g*w,r[8]=d*p+f*y+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Mt;function Y0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dg(){let s=na("canvas");return s.style.display="block",s}var mf={};function Xo(s){s in mf||(mf[s]=!0,console.warn(s))}function Hg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ug(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ng(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ct={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Jt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Jt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?$c:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gf=[.64,.33,.3,.6,.15,.06],xf=[.2126,.7152,.0722],yf=[.3127,.329],_f=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Bn]:{primaries:gf,whitePoint:yf,transfer:$c,toXYZ:_f,fromXYZ:Ef,luminanceCoefficients:xf,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:gf,whitePoint:yf,transfer:Jt,toXYZ:_f,fromXYZ:Ef,luminanceCoefficients:xf,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var br,Xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{br===void 0&&(br=na("canvas")),br.width=e.width,br.height=e.height;let n=br.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bg=0,_c=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Al(i[o].image)):r.push(Al(i[o]))}else r=Al(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Og=0,Cn=class s extends bs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ji,i=Ji,r=jn,o=Li,a=li,c=ts,l=s.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ui(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==H0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=H0;Cn.DEFAULT_ANISOTROPY=1;var jt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,P=(p+1)/2,w=(u+d)/4,b=(h+x)/4,I=(g+m)/4;return _>y&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=b/n):y>P?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=I/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=b/r,i=I/r),this.set(n,i,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qu=class extends bs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _c(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ec=class extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),w=Math.atan2(P,p*E);m=Math.sin(m*w)/P,a=Math.sin(a*w)/P}let y=a*E;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=P,l*=P,u*=P,h*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new H,vf=new mn,Yn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),Ua.subVectors(this.max,Ho),wr.subVectors(e.a,Ho),Rr.subVectors(e.b,Ho),Ar.subVectors(e.c,Ho),ms.subVectors(Rr,wr),gs.subVectors(Ar,Rr),$s.subVectors(wr,Ar);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-$s.z,$s.y,ms.z,0,-ms.x,gs.z,0,-gs.x,$s.z,0,-$s.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-$s.y,$s.x,0];return!Pl(t,wr,Rr,Ar,Ua)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,wr,Rr,Ar,Ua))?!1:(Na.crossVectors(ms,gs),t=[Na.x,Na.y,Na.z],Pl(t,wr,Rr,Ar,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wi=[new H,new H,new H,new H,new H,new H,new H,new H],vi=new H,Ha=new Yn,wr=new H,Rr=new H,Ar=new H,ms=new H,gs=new H,$s=new H,Ho=new H,Ua=new H,Na=new H,Zs=new H;function Pl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);let a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Fg=new Yn,Uo=new H,Il=new H,ei=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Il)),this.expandByPoint(Uo.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new H,Ll=new H,Ba=new H,xs=new H,Dl=new H,Oa=new H,Hl=new H,rr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ll.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=xs.dot(this.direction),c=-xs.dot(Ba),l=xs.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ll).addScaledVector(Ba,d),f}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,r){Dl.subVectors(t,e),Oa.subVectors(n,e),Hl.crossVectors(Dl,Oa);let o=this.direction.dot(Hl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,e);let c=a*this.direction.dot(Oa.crossVectors(xs,Oa));if(c<0)return null;let l=a*this.direction.dot(Dl.cross(xs));if(l<0||c+l>o)return null;let u=-a*xs.dot(Hl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zg,e,Gg)}lookAt(e,t,n){let i=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ys.crossVectors(n,Jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ys.crossVectors(n,Jn)),ys.normalize(),Fa.crossVectors(Jn,ys),i[0]=ys.x,i[4]=Fa.x,i[8]=Jn.x,i[1]=ys.y,i[5]=Fa.y,i[9]=Jn.y,i[2]=ys.z,i[6]=Fa.z,i[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],E=n[3],_=n[7],y=n[11],P=n[15],w=i[0],b=i[4],I=i[8],T=i[12],v=i[1],C=i[5],U=i[9],z=i[13],G=i[2],Q=i[6],B=i[10],J=i[14],N=i[3],X=i[7],Z=i[11],le=i[15];return r[0]=o*w+a*v+c*G+l*N,r[4]=o*b+a*C+c*Q+l*X,r[8]=o*I+a*U+c*B+l*Z,r[12]=o*T+a*z+c*J+l*le,r[1]=u*w+h*v+d*G+f*N,r[5]=u*b+h*C+d*Q+f*X,r[9]=u*I+h*U+d*B+f*Z,r[13]=u*T+h*z+d*J+f*le,r[2]=g*w+x*v+m*G+p*N,r[6]=g*b+x*C+m*Q+p*X,r[10]=g*I+x*U+m*B+p*Z,r[14]=g*T+x*z+m*J+p*le,r[3]=E*w+_*v+y*G+P*N,r[7]=E*b+_*C+y*Q+P*X,r[11]=E*I+_*U+y*B+P*Z,r[15]=E*T+_*z+y*J+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],E=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,_=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,y=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,P=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,w=t*E+n*_+i*y+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=E*b,e[1]=(x*d*r-h*m*r-x*i*f+n*m*f+h*i*p-n*d*p)*b,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*b,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*b,e[4]=_*b,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*b,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*b,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*b,e[8]=y*b,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*b,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*b,e[12]=P*b,e[13]=(u*x*i-g*h*i+g*n*d-t*x*d-u*n*m+t*h*m)*b,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*b,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,E=c*l,_=c*u,y=c*h,P=n.x,w=n.y,b=n.z;return i[0]=(1-(x+p))*P,i[1]=(f+y)*P,i[2]=(g-_)*P,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+_)*b,i[9]=(m-E)*b,i[10]=(1-(d+x))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Cr.set(i[0],i[1],i[2]).length(),o=Cr.set(i[4],i[5],i[6]).length(),a=Cr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Mi.copy(this);let l=1/r,u=1/o,h=1/a;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Qi){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Qi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Qi){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*l,f=(n+i)*u,g,x;if(a===Qi)g=(o+r)*h,x=-2*h;else if(a===yc)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new H,Mi=new ut,zg=new H(0,0,0),Gg=new H(1,1,1),ys=new H,Fa=new H,Jn=new H,Mf=new ut,Tf=new mn,di=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,Sf=new H,Pr=new mn,qi=new ut,za=new H,No=new H,Vg=new H,Wg=new mn,bf=new H(1,0,0),wf=new H(0,1,0),Rf=new H(0,0,1),Af={type:"added"},Xg={type:"removed"},Ir={type:"childadded",child:null},Ul={type:"childremoved",child:null},Vt=class s extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new H,t=new di,n=new mn,i=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Mt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(No,za,this.up):qi.lookAt(za,No,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),Pr.setFromRotationMatrix(qi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xg),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Vt.DEFAULT_UP=new H(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new H,ji=new H,Nl=new H,Yi=new H,Lr=new H,Dr=new H,Cf=new H,Bl=new H,Ol=new H,Fl=new H,zl=new jt,Gl=new jt,kl=new jt,vs=class s{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ti.subVectors(e,t),i.cross(Ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ti.subVectors(i,t),ji.subVectors(n,t),Nl.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(ji),c=Ti.dot(Nl),l=ji.dot(ji),u=ji.dot(Nl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return zl.setScalar(0),Gl.setScalar(0),kl.setScalar(0),zl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,i){return Ti.subVectors(n,t),ji.subVectors(e,t),Ti.cross(ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ti.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Lr.subVectors(i,n),Dr.subVectors(r,n),Bl.subVectors(e,n);let c=Lr.dot(Bl),l=Dr.dot(Bl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,i);let u=Lr.dot(Ol),h=Dr.dot(Ol);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Lr,o);Fl.subVectors(e,r);let f=Lr.dot(Fl),g=Dr.dot(Fl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Dr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Cf.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Cf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Vl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=Wh(e,1),t=En(t,0,1),n=En(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return Ct.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=$0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Ct.fromWorkingColorSpace(Un.copy(this),e),Math.round(En(Un.r*255,0,255))*65536+Math.round(En(Un.g*255,0,255))*256+Math.round(En(Un.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Un.copy(this),t);let n=Un.r,i=Un.g,r=Un.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Pt){Ct.fromWorkingColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,i=Un.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(Ga);let n=$o(_s.h,Ga.h,t),i=$o(_s.s,Ga.s,t),r=$o(_s.l,Ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new tt;tt.NAMES=$0;var qg=0,$n=class extends bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ui(),this.name="",this.blending=qr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=lu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cu&&(n.blendSrc=this.blendSrc),this.blendDst!==lu&&(n.blendDst=this.blendDst),this.blendEquation!==nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==df&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=D0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xn=new H,ka=new Me,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wu&&(e.usage=this.usage),e}};var vc=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mc=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jg=0,ci=new ut,Wl=new Vt,Hr=new H,Qn=new Yn,Bo=new Yn,Rn=new H,en=class s extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?Mc:vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(Qn.min,Bo.min),Qn.expandByPoint(Rn),Rn.addVectors(Qn.max,Bo.max),Qn.expandByPoint(Rn)):(Qn.expandByPoint(Bo.min),Qn.expandByPoint(Bo.max))}Qn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Rn.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(e,l),Rn.add(Hr)),i=Math.max(i,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new H,c[I]=new H;let l=new H,u=new H,h=new H,d=new Me,f=new Me,g=new Me,x=new H,m=new H;function p(I,T,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[I].add(x),a[T].add(x),a[v].add(x),c[I].add(m),c[T].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,T=E.length;I<T;++I){let v=E[I],C=v.start,U=v.count;for(let z=C,G=C+U;z<G;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new H,y=new H,P=new H,w=new H;function b(I){P.fromBufferAttribute(i,I),w.copy(P);let T=a[I];_.copy(T),_.sub(P.multiplyScalar(P.dot(T))).normalize(),y.crossVectors(w,T);let C=y.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,C)}for(let I=0,T=E.length;I<T;++I){let v=E[I],C=v.start,U=v.count;for(let z=C,G=C+U;z<G;z+=3)b(e.getX(z+0)),b(e.getX(z+1)),b(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Gt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new ut,Ks=new rr,Va=new ei,If=new H,Wa=new H,Xa=new H,qa=new H,Xl=new H,ja=new H,Lf=new H,Ya=new H,O=class extends Vt{constructor(e=new en,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Xl.fromBufferAttribute(h,e),o?ja.addScaledVector(Xl,u):ja.addScaledVector(Xl.sub(t),u))}t.add(ja)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Va.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Va,If)===null||Ks.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,P=_;y<P;y+=3){let w=a.getX(y),b=a.getX(y+1),I=a.getX(y+2);i=$a(this,p,e,n,l,u,h,w,b,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=$a(this,o,e,n,l,u,h,E,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,P=_;y<P;y+=3){let w=y,b=y+1,I=y+2;i=$a(this,p,e,n,l,u,h,w,b,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=m,_=m+1,y=m+2;i=$a(this,o,e,n,l,u,h,E,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Yg(s,e,t,n,i,r,o,a){let c;if(e.side===An?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===hi,a),c===null)return null;Ya.copy(a),Ya.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:s}}function $a(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Wa),s.getVertexPosition(c,Xa),s.getVertexPosition(l,qa);let u=Yg(s,e,t,n,Wa,Xa,qa,Lf);if(u){let h=new H;vs.getBarycoord(Lf,Wa,Xa,qa,h),i&&(u.uv=vs.getInterpolatedAttribute(i,a,c,l,h,new Me)),r&&(u.uv1=vs.getInterpolatedAttribute(r,a,c,l,h,new Me)),o&&(u.normal=vs.getInterpolatedAttribute(o,a,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};vs.getNormal(Wa,Xa,qa,d.normal),u.face=d,u.barycoord=h}return u}var we=class s extends en{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(h,2));function g(x,m,p,E,_,y,P,w,b,I,T){let v=y/b,C=P/I,U=y/2,z=P/2,G=w/2,Q=b+1,B=I+1,J=0,N=0,X=new H;for(let Z=0;Z<B;Z++){let le=Z*C-z;for(let be=0;be<Q;be++){let ke=be*v-U;X[x]=ke*E,X[m]=le*_,X[p]=G,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(be/b),h.push(1-Z/I),J+=1}}for(let Z=0;Z<I;Z++)for(let le=0;le<b;le++){let be=d+le+Q*Z,ke=d+le+Q*(Z+1),ne=d+(le+1)+Q*(Z+1),he=d+(le+1)+Q*Z;c.push(be,ke,he),c.push(ke,ne,he),N+=6}a.addGroup(f,N,T),f+=N,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function so(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zn(s){let e={};for(let t=0;t<s.length;t++){let n=so(s[t]);for(let i in n)e[i]=n[i]}return e}function $g(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Z0(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Is={clone:so,merge:zn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends $n{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=$g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tc=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new H,Df=new Me,Hf=new Me,vn=class extends Tc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Hf),t.subVectors(Hf,Df)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Nr=1,Yu=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vn(Ur,Nr,e,t);i.layers=this.layers,this.add(i);let r=new vn(Ur,Nr,e,t);r.layers=this.layers,this.add(r);let o=new vn(Ur,Nr,e,t);o.layers=this.layers,this.add(o);let a=new vn(Ur,Nr,e,t);a.layers=this.layers,this.add(a);let c=new vn(Ur,Nr,e,t);c.layers=this.layers,this.add(c);let l=new vn(Ur,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sc=class extends Cn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$u=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new we(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Di});r.uniforms.tEquirect.value=t;let o=new O(i,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=jn),new Yu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ql=new H,Jg=new H,Qg=new Mt,Ki=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ql.subVectors(n,t).cross(Jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qg.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new ei,Za=new H,sa=class{constructor(e=new Ki,t=new Ki,n=new Ki,i=new Ki,r=new Ki,o=new Ki){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],E=i[13],_=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+u,m+g,y+E).normalize(),n[3].setComponents(c-o,d-u,m-g,y-E).normalize(),n[4].setComponents(c-a,d-h,m-x,y-_).normalize(),t===Qi)n[5].setComponents(c+a,d+h,m+x,y+_).normalize();else if(t===yc)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Za.x=i.normal.x>0?e.max.x:e.min.x,Za.y=i.normal.y>0?e.max.y:e.min.y,Za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function K0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ex(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var rt=class s extends en{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let E=p*d-o;for(let _=0;_<l;_++){let y=_*h-r;g.push(y,-E,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let _=E+l*p,y=E+l*(p+1),P=E+1+l*(p+1),w=E+1+l*p;f.push(_,y,w),f.push(y,P,w)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,bx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,ey=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,by=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,R1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:tx,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:cx,batching_pars_vertex:lx,batching_vertex:ux,begin_vertex:hx,beginnormal_vertex:dx,bsdfs:fx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:_x,color_fragment:Ex,color_pars_fragment:vx,color_pars_vertex:Mx,color_vertex:Tx,common:Sx,cube_uv_reflection_fragment:bx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Ax,emissivemap_fragment:Cx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Ux,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:jx,envmap_vertex:Bx,fog_vertex:Ox,fog_pars_vertex:Fx,fog_fragment:zx,fog_pars_fragment:Gx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:Yx,lights_toon_pars_fragment:$x,lights_phong_fragment:Zx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ey,lights_fragment_maps:ty,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:ry,logdepthbuf_vertex:oy,map_fragment:ay,map_pars_fragment:cy,map_particle_fragment:ly,map_particle_pars_fragment:uy,metalnessmap_fragment:hy,metalnessmap_pars_fragment:dy,morphinstance_vertex:fy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:_y,normal_pars_fragment:Ey,normal_pars_vertex:vy,normal_vertex:My,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:by,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ry,opaque_fragment:Ay,packing:Cy,premultiplied_alpha_fragment:Py,project_vertex:Iy,dithering_fragment:Ly,dithering_pars_fragment:Dy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:By,shadowmap_vertex:Oy,shadowmask_pars_fragment:Fy,skinbase_vertex:zy,skinning_pars_vertex:Gy,skinning_vertex:ky,skinnormal_vertex:Vy,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:qy,tonemapping_pars_fragment:jy,transmission_fragment:Yy,transmission_pars_fragment:$y,uv_pars_fragment:Zy,uv_pars_vertex:Ky,uv_vertex:Jy,worldpos_vertex:Qy,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:d1,linedashed_frag:f1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:y1,meshmatcap_frag:_1,meshnormal_vert:E1,meshnormal_frag:v1,meshphong_vert:M1,meshphong_frag:T1,meshphysical_vert:S1,meshphysical_frag:b1,meshtoon_vert:w1,meshtoon_frag:R1,points_vert:A1,points_frag:C1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:D1},$e={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Pi={basic:{uniforms:zn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:zn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new tt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:zn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:zn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:zn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new tt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:zn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:zn([$e.points,$e.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:zn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:zn([$e.common,$e.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:zn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:zn([$e.sprite,$e.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:zn([$e.common,$e.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:zn([$e.lights,$e.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Pi.physical={uniforms:zn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Ka={r:0,b:0,g:0},Qs=new di,H1=new ut;function U1(s,e,t,n,i,r,o){let a=new tt(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?t:e).get(_)),_}function x(E){let _=!1,y=g(E);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===jc)?(u===void 0&&(u=new O(new we(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:so(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Qs)),u.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Jt,(h!==y||d!==y.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new O(new rt(2,2),new Mn({name:"BackgroundMaterial",uniforms:so(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(y.colorSpace)!==Jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,_){E.getRGB(Ka,Z0(s)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:m}}function N1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,C,U,z,G){let Q=!1,B=h(z,U,C);r!==B&&(r=B,l(r.object)),Q=f(v,z,U,G),Q&&g(v,z,U,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(v,C,U,z),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function u(v){return s.deleteVertexArray(v)}function h(v,C,U){let z=U.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let Q=G[C.id];Q===void 0&&(Q={},G[C.id]=Q);let B=Q[z];return B===void 0&&(B=d(c()),Q[z]=B),B}function d(v){let C=[],U=[],z=[];for(let G=0;G<t;G++)C[G]=0,U[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,C,U,z){let G=r.attributes,Q=C.attributes,B=0,J=U.getAttributes();for(let N in J)if(J[N].location>=0){let Z=G[N],le=Q[N];if(le===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),Z===void 0||Z.attribute!==le||le&&Z.data!==le.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function g(v,C,U,z){let G={},Q=C.attributes,B=0,J=U.getAttributes();for(let N in J)if(J[N].location>=0){let Z=Q[N];Z===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let le={};le.attribute=Z,Z&&Z.data&&(le.data=Z.data),G[N]=le,B++}r.attributes=G,r.attributesNum=B,r.index=z}function x(){let v=r.newAttributes;for(let C=0,U=v.length;C<U;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){let U=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;U[v]=1,z[v]===0&&(s.enableVertexAttribArray(v),z[v]=1),G[v]!==C&&(s.vertexAttribDivisor(v,C),G[v]=C)}function E(){let v=r.newAttributes,C=r.enabledAttributes;for(let U=0,z=C.length;U<z;U++)C[U]!==v[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function _(v,C,U,z,G,Q,B){B===!0?s.vertexAttribIPointer(v,C,U,G,Q):s.vertexAttribPointer(v,C,U,z,G,Q)}function y(v,C,U,z){x();let G=z.attributes,Q=U.getAttributes(),B=C.defaultAttributeValues;for(let J in Q){let N=Q[J];if(N.location>=0){let X=G[J];if(X===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){let Z=X.normalized,le=X.itemSize,be=e.get(X);if(be===void 0)continue;let ke=be.buffer,ne=be.type,he=be.bytesPerElement,Ne=ne===s.INT||ne===s.UNSIGNED_INT||X.gpuType===Bh;if(X.isInterleavedBufferAttribute){let ge=X.data,je=ge.stride,st=X.offset;if(ge.isInstancedInterleavedBuffer){for(let et=0;et<N.locationSize;et++)p(N.location+et,ge.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let et=0;et<N.locationSize;et++)m(N.location+et);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let et=0;et<N.locationSize;et++)_(N.location+et,le/N.locationSize,ne,Z,je*he,(st+le/N.locationSize*et)*he,Ne)}else{if(X.isInstancedBufferAttribute){for(let ge=0;ge<N.locationSize;ge++)p(N.location+ge,X.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ge=0;ge<N.locationSize;ge++)m(N.location+ge);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let ge=0;ge<N.locationSize;ge++)_(N.location+ge,le/N.locationSize,ne,Z,le*he,le/N.locationSize*ge*he,Ne)}}else if(B!==void 0){let Z=B[J];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(N.location,Z);break;case 3:s.vertexAttrib3fv(N.location,Z);break;case 4:s.vertexAttrib4fv(N.location,Z);break;default:s.vertexAttrib1fv(N.location,Z)}}}}E()}function P(){I();for(let v in n){let C=n[v];for(let U in C){let z=C[U];for(let G in z)u(z[G].object),delete z[G];delete C[U]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let U in C){let z=C[U];for(let G in z)u(z[G].object),delete z[G];delete C[U]}delete n[v.id]}function b(v){for(let C in n){let U=n[C];if(U[v.id]===void 0)continue;let z=U[v.id];for(let G in z)u(z[G].object),delete z[G];delete U[v.id]}}function I(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function B1(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function O1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==li&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let I=b===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ts&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==bi&&!I)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:w}}function F1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ki,a=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let E=r?0:n,_=E*4,y=p.clippingState||null;c.value=y,y=u(g,d,_,f);for(let P=0;P!==_;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function z1(s){let e=new WeakMap;function t(o,a){return a===Qo?o.mapping=Kr:a===xu&&(o.mapping=Jr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===xu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $u(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ws=class extends Tc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wr=4,Uf=[.125,.215,.35,.446,.526,.582],ir=20,jl=new ws,Nf=new tt,Yl=null,$l=0,Zl=0,Kl=!1,tr=(1+Math.sqrt(5))/2,Br=1/tr,Bf=[new H(-tr,Br,0),new H(tr,Br,0),new H(-Br,0,tr),new H(Br,0,tr),new H(0,tr,-Br),new H(0,tr,Br),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Yl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,$l,Zl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Ri,format:li,colorSpace:Bn,depthBuffer:!1},i=Of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=k1(r,e,t)}return i}_compileMaterial(e){let t=new O(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,n,i){let a=new vn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Nf),u.toneMapping=Ts,u.autoClear=!1;let f=new Dt({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),g=new O(new we,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Nf),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Ja(i,E*_,p>2?_:0,_,_),u.setRenderTarget(i),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Kr||e.mapping===Jr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new O(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,jl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bf[(i-r-1)%Bf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new O(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ir-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):ir;m>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);let p=[],E=0;for(let b=0;b<ir;++b){let I=b/x,T=Math.exp(-I*I/2);p.push(T),b===0?E+=T:b<m&&(E+=2*T)}for(let b=0;b<p.length;b++)p[b]=p[b]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[i],P=3*y*(i>_-Wr?i-_+Wr:0),w=4*(this._cubeSize-y);Ja(t,P,w,3*y,2*y),c.setRenderTarget(t),c.render(h,jl)}};function G1(s){let e=[],t=[],n=[],i=s,r=s-Wr+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Wr?c=Uf[o-s+Wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let b=w%3*2/3-1,I=w>2?0:-1,T=[b,I,0,b+2/3,I,0,b+2/3,I+1,0,b,I,0,b+2/3,I+1,0,b,I+1,0];E.set(T,x*g*w),_.set(d,m*g*w);let v=[w,w,w,w,w,w];y.set(v,p*g*w)}let P=new en;P.setAttribute("position",new Gt(E,x)),P.setAttribute("uv",new Gt(_,m)),P.setAttribute("faceIndex",new Gt(y,p)),e.push(P),i>Wr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Of(s,e,t){let n=new Gn(s,e,t);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function k1(s,e,t){let n=new Float32Array(ir),i=new H(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ff(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function zf(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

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
	`}function V1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qo||c===xu,u=c===Kr||c===Jr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ro(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new ro(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function W1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function X1(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let _=0,y=E.length;_<y;_+=3){let P=E[_+0],w=E[_+1],b=E[_+2];d.push(P,w,w,b,b,P)}}else if(g!==void 0){let E=g.array;x=g.version;for(let _=0,y=E.length/3-1;_<y;_+=3){let P=_+0,w=_+1,b=_+2;d.push(P,w,w,b,b,P)}}else return;let m=new(Y0(d)?Mc:vc)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function q1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*x[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function j1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Y1(s,e,t){let n=new WeakMap,i=new jt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let T=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*P*4*h),b=new Ec(w,y,P,h);b.type=bi,b.needsUpdate=!0;let I=_*4;for(let v=0;v<h;v++){let C=m[v],U=p[v],z=E[v],G=y*P*4*v;for(let Q=0;Q<C.count;Q++){let B=Q*I;f===!0&&(i.fromBufferAttribute(C,Q),w[G+B+0]=i.x,w[G+B+1]=i.y,w[G+B+2]=i.z,w[G+B+3]=0),g===!0&&(i.fromBufferAttribute(U,Q),w[G+B+4]=i.x,w[G+B+5]=i.y,w[G+B+6]=i.z,w[G+B+7]=0),x===!0&&(i.fromBufferAttribute(z,Q),w[G+B+8]=i.x,w[G+B+9]=i.y,w[G+B+10]=i.z,w[G+B+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new Me(y,P)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function $1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var bc=class extends Cn{constructor(e,t,n,i,r,o,a,c,l,u=jr){if(u!==jr&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===jr&&(n=sr),n===void 0&&u===eo&&(n=Qr),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nn,this.minFilter=c!==void 0?c:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},J0=new Cn,Gf=new bc(1,1),Q0=new Ec,ep=new ju,tp=new Sc,kf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function po(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=kf[i];if(r===void 0&&(r=new Float32Array(i),kf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zc(s,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Z1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function K1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function J1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function Q1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function e_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Tn(t,n))return;qf.set(n),s.uniformMatrix2fv(this.addr,!1,qf),Sn(t,n)}}function t_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Tn(t,n))return;Xf.set(n),s.uniformMatrix3fv(this.addr,!1,Xf),Sn(t,n)}}function n_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Tn(t,n))return;Wf.set(n),s.uniformMatrix4fv(this.addr,!1,Wf),Sn(t,n)}}function i_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function o_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function a_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function c_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function l_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function h_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Gf.compareFunction=q0,r=Gf):r=J0,t.setTexture2D(e||r,i)}function d_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ep,i)}function f_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tp,i)}function p_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Q0,i)}function m_(s){switch(s){case 5126:return Z1;case 35664:return K1;case 35665:return J1;case 35666:return Q1;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(s,e){s.uniform1fv(this.addr,e)}function x_(s,e){let t=po(e,this.size,2);s.uniform2fv(this.addr,t)}function y_(s,e){let t=po(e,this.size,3);s.uniform3fv(this.addr,t)}function __(s,e){let t=po(e,this.size,4);s.uniform4fv(this.addr,t)}function E_(s,e){let t=po(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function v_(s,e){let t=po(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function M_(s,e){let t=po(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function T_(s,e){s.uniform1iv(this.addr,e)}function S_(s,e){s.uniform2iv(this.addr,e)}function b_(s,e){s.uniform3iv(this.addr,e)}function w_(s,e){s.uniform4iv(this.addr,e)}function R_(s,e){s.uniform1uiv(this.addr,e)}function A_(s,e){s.uniform2uiv(this.addr,e)}function C_(s,e){s.uniform3uiv(this.addr,e)}function P_(s,e){s.uniform4uiv(this.addr,e)}function I_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Tn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||J0,r[o])}function L_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Tn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ep,r[o])}function D_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Tn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||tp,r[o])}function H_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);Tn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Q0,r[o])}function U_(s){switch(s){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return __;case 35674:return E_;case 35675:return v_;case 35676:return M_;case 5124:case 35670:return T_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return w_;case 5125:return R_;case 36294:return A_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return H_}}var Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}},Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U_(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function jf(s,e){s.seq.push(e),s.map[e.id]=e}function N_(s,e,t){let n=s.name,i=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){jf(t,l===void 0?new Zu(a,s,e):new Ku(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Ju(a),jf(t,h)),t=h}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);N_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Yf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var B_=37297,O_=0;function F_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $f=new Mt;function z_(s){Ct._getMatrix($f,Ct.workingColorSpace,s);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case $c:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+F_(s.getShaderSource(e),o)}else return i}function G_(s,e){let t=z_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k_(s,e){let t;switch(e){case Ih:t="Linear";break;case Lh:t="Reinhard";break;case Dh:t="Cineon";break;case ma:t="ACESFilmic";break;case Hh:t="AgX";break;case Uh:t="Neutral";break;case sg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new H;function V_(){Ct.getLuminanceCoefficients(Qa);let s=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function X_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function qo(s){return s!==""}function Kf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(s){return s.replace(j_,$_)}var Y_=new Map;function $_(s,e){let t=St[e];if(t===void 0){let n=Y_.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}var Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(s){return s.replace(Z_,K_)}function K_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function e0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function J_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===L0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Q_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Kr:case Jr:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Jr:e="ENVMAP_MODE_REFRACTION";break}return e}function tE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case D0:e="ENVMAP_BLENDING_MULTIPLY";break;case ng:e="ENVMAP_BLENDING_MIX";break;case ig:e="ENVMAP_BLENDING_ADD";break}return e}function nE(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function iE(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=J_(t),l=Q_(t),u=eE(t),h=tE(t),d=nE(t),f=W_(t),g=X_(r),x=i.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?St.tonemapping_pars_fragment:"",t.toneMapping!==Ts?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),V_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Qu(o),o=Kf(o,t),o=Jf(o,t),a=Qu(a),a=Kf(a,t),a=Jf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+m+o,y=E+p+a,P=Yf(i,i.VERTEX_SHADER,_),w=Yf(i,i.FRAGMENT_SHADER,y);i.attachShader(x,P),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(w).trim(),Q=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,w);else{let J=Zf(i,P,"vertex"),N=Zf(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+J+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||G==="")&&(B=!1);B&&(C.diagnostics={runnable:Q,programLog:U,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(w),I=new $r(i,x),T=q_(i,x)}let I;this.getUniforms=function(){return I===void 0&&b(this),I};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,B_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=w,this}var sE=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=sE++,this.code=e,this.usedTimes=0}};function rE(s,e,t,n,i,r,o){let a=new ia,c=new eh,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,v,C,U,z){let G=U.fog,Q=z.geometry,B=T.isMeshStandardMaterial?U.environment:null,J=(T.isMeshStandardMaterial?t:e).get(T.envMap||B),N=J&&J.mapping===jc?J.image.height:null,X=g[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let Z=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,le=Z!==void 0?Z.length:0,be=0;Q.morphAttributes.position!==void 0&&(be=1),Q.morphAttributes.normal!==void 0&&(be=2),Q.morphAttributes.color!==void 0&&(be=3);let ke,ne,he,Ne;if(X){let Ee=Pi[X];ke=Ee.vertexShader,ne=Ee.fragmentShader}else ke=T.vertexShader,ne=T.fragmentShader,c.update(T),he=c.getVertexShaderID(T),Ne=c.getFragmentShaderID(T);let ge=s.getRenderTarget(),je=s.state.buffers.depth.getReversed(),st=z.isInstancedMesh===!0,et=z.isBatchedMesh===!0,mt=!!T.map,ve=!!T.matcap,Re=!!J,D=!!T.aoMap,Xe=!!T.lightMap,de=!!T.bumpMap,ze=!!T.normalMap,Be=!!T.displacementMap,Le=!!T.emissiveMap,Ce=!!T.metalnessMap,A=!!T.roughnessMap,M=T.anisotropy>0,Y=T.clearcoat>0,ie=T.dispersion>0,se=T.iridescence>0,ce=T.sheen>0,Ye=T.transmission>0,He=M&&!!T.anisotropyMap,j=Y&&!!T.clearcoatMap,xe=Y&&!!T.clearcoatNormalMap,K=Y&&!!T.clearcoatRoughnessMap,ue=se&&!!T.iridescenceMap,Se=se&&!!T.iridescenceThicknessMap,Ve=ce&&!!T.sheenColorMap,Ie=ce&&!!T.sheenRoughnessMap,nt=!!T.specularMap,it=!!T.specularColorMap,ft=!!T.specularIntensityMap,V=Ye&&!!T.transmissionMap,Ge=Ye&&!!T.thicknessMap,oe=!!T.gradientMap,me=!!T.alphaMap,L=T.alphaTest>0,W=!!T.alphaHash,ae=!!T.extensions,fe=Ts;T.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(fe=s.toneMapping);let pe={shaderID:X,shaderType:T.type,shaderName:T.name,vertexShader:ke,fragmentShader:ne,defines:T.defines,customVertexShaderID:he,customFragmentShaderID:Ne,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:et,batchingColor:et&&z._colorsTexture!==null,instancing:st,instancingColor:st&&z.instanceColor!==null,instancingMorph:st&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ge===null?s.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Bn,alphaToCoverage:!!T.alphaToCoverage,map:mt,matcap:ve,envMap:Re,envMapMode:Re&&J.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:Xe,bumpMap:de,normalMap:ze,displacementMap:d&&Be,emissiveMap:Le,normalMapObjectSpace:ze&&T.normalMapType===lg,normalMapTangentSpace:ze&&T.normalMapType===X0,metalnessMap:Ce,roughnessMap:A,anisotropy:M,anisotropyMap:He,clearcoat:Y,clearcoatMap:j,clearcoatNormalMap:xe,clearcoatRoughnessMap:K,dispersion:ie,iridescence:se,iridescenceMap:ue,iridescenceThicknessMap:Se,sheen:ce,sheenColorMap:Ve,sheenRoughnessMap:Ie,specularMap:nt,specularColorMap:it,specularIntensityMap:ft,transmission:Ye,transmissionMap:V,thicknessMap:Ge,gradientMap:oe,opaque:T.transparent===!1&&T.blending===qr&&T.alphaToCoverage===!1,alphaMap:me,alphaTest:L,alphaHash:W,combine:T.combine,mapUv:mt&&x(T.map.channel),aoMapUv:D&&x(T.aoMap.channel),lightMapUv:Xe&&x(T.lightMap.channel),bumpMapUv:de&&x(T.bumpMap.channel),normalMapUv:ze&&x(T.normalMap.channel),displacementMapUv:Be&&x(T.displacementMap.channel),emissiveMapUv:Le&&x(T.emissiveMap.channel),metalnessMapUv:Ce&&x(T.metalnessMap.channel),roughnessMapUv:A&&x(T.roughnessMap.channel),anisotropyMapUv:He&&x(T.anisotropyMap.channel),clearcoatMapUv:j&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(T.sheenRoughnessMap.channel),specularMapUv:nt&&x(T.specularMap.channel),specularColorMapUv:it&&x(T.specularColorMap.channel),specularIntensityMapUv:ft&&x(T.specularIntensityMap.channel),transmissionMapUv:V&&x(T.transmissionMap.channel),thicknessMapUv:Ge&&x(T.thicknessMap.channel),alphaMapUv:me&&x(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ze||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(mt||me),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:je,skinning:z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:be,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:mt&&T.map.isVideoTexture===!0&&Ct.getTransfer(T.map.colorSpace)===Jt,decodeVideoTextureEmissive:Le&&T.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(T.emissiveMap.colorSpace)===Jt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===un,flipSided:T.side===An,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ae&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&T.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function p(T){let v=[];if(T.shaderID?v.push(T.shaderID):(v.push(T.customVertexShaderID),v.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)v.push(C),v.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(E(v,T),_(v,T),v.push(s.outputColorSpace)),v.push(T.customProgramCacheKey),v.join()}function E(T,v){T.push(v.precision),T.push(v.outputColorSpace),T.push(v.envMapMode),T.push(v.envMapCubeUVHeight),T.push(v.mapUv),T.push(v.alphaMapUv),T.push(v.lightMapUv),T.push(v.aoMapUv),T.push(v.bumpMapUv),T.push(v.normalMapUv),T.push(v.displacementMapUv),T.push(v.emissiveMapUv),T.push(v.metalnessMapUv),T.push(v.roughnessMapUv),T.push(v.anisotropyMapUv),T.push(v.clearcoatMapUv),T.push(v.clearcoatNormalMapUv),T.push(v.clearcoatRoughnessMapUv),T.push(v.iridescenceMapUv),T.push(v.iridescenceThicknessMapUv),T.push(v.sheenColorMapUv),T.push(v.sheenRoughnessMapUv),T.push(v.specularMapUv),T.push(v.specularColorMapUv),T.push(v.specularIntensityMapUv),T.push(v.transmissionMapUv),T.push(v.thicknessMapUv),T.push(v.combine),T.push(v.fogExp2),T.push(v.sizeAttenuation),T.push(v.morphTargetsCount),T.push(v.morphAttributeCount),T.push(v.numDirLights),T.push(v.numPointLights),T.push(v.numSpotLights),T.push(v.numSpotLightMaps),T.push(v.numHemiLights),T.push(v.numRectAreaLights),T.push(v.numDirLightShadows),T.push(v.numPointLightShadows),T.push(v.numSpotLightShadows),T.push(v.numSpotLightShadowsWithMaps),T.push(v.numLightProbes),T.push(v.shadowMapType),T.push(v.toneMapping),T.push(v.numClippingPlanes),T.push(v.numClipIntersection),T.push(v.depthPacking)}function _(T,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let v=g[T.type],C;if(v){let U=Pi[v];C=Is.clone(U.uniforms)}else C=T.uniforms;return C}function P(T,v){let C;for(let U=0,z=u.length;U<z;U++){let G=u[U];if(G.cacheKey===v){C=G,++C.usedTimes;break}}return C===void 0&&(C=new iE(s,v,T,r),u.push(C)),C}function w(T){if(--T.usedTimes===0){let v=u.indexOf(T);u[v]=u[u.length-1],u.pop(),T.destroy()}}function b(T){c.remove(T)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:w,releaseShaderCache:b,programs:u,dispose:I}}function oE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function aE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function t0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function n0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||aE),n.length>1&&n.sort(d||t0),i.length>1&&i.sort(d||t0)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function cE(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new n0,s.set(n,[o])):i>=r.length?(o=new n0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function lE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new tt};break;case"SpotLight":t={position:new H,direction:new H,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function uE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var hE=0;function dE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fE(s){let e=new lE,t=uE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let i=new H,r=new ut,o=new ut;function a(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,E=0,_=0,y=0,P=0,w=0,b=0;l.sort(dE);for(let T=0,v=l.length;T<v;T++){let C=l[T],U=C.color,z=C.intensity,G=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*z,h+=U.g*z,d+=U.b*z;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],z);b++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,N=t.get(C);N.shadowIntensity=J.intensity,N.shadowBias=J.bias,N.shadowNormalBias=J.normalBias,N.shadowRadius=J.radius,N.shadowMapSize=J.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=C.shadow.matrix,E++}n.directional[f]=B,f++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(U).multiplyScalar(z),B.distance=G,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[x]=B;let J=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,J.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=J.matrix,C.castShadow){let N=t.get(C);N.shadowIntensity=J.intensity,N.shadowBias=J.bias,N.shadowNormalBias=J.normalBias,N.shadowRadius=J.radius,N.shadowMapSize=J.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=Q,y++}x++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(U).multiplyScalar(z),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let J=C.shadow,N=t.get(C);N.shadowIntensity=J.intensity,N.shadowBias=J.bias,N.shadowNormalBias=J.normalBias,N.shadowRadius=J.radius,N.shadowMapSize=J.mapSize,N.shadowCameraNear=J.camera.near,N.shadowCameraFar=J.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(z),B.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==P||I.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=P,I.numLightProbes=b,n.version=hE++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function i0(s){let e=new fE(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new i0(s),e.set(i,[a])):r>=o.length?(a=new i0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nh=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},mE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gE=`uniform sampler2D shadow_pass;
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
}`;function xE(s,e,t){let n=new sa,i=new Me,r=new Me,o=new jt,a=new nh({depthPacking:cg}),c=new ih,l={},u=t.maxTextureSize,h={[hi]:An,[An]:hi,[un]:un},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:mE,fragmentShader:gE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new O(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L0;let p=this.type;this.render=function(w,b,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=s.getRenderTarget(),v=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Di),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=p!==Zi&&this.type===Zi,G=p===Zi&&this.type!==Zi;for(let Q=0,B=w.length;Q<B;Q++){let J=w[Q],N=J.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let X=N.getFrameExtents();if(i.multiply(X),r.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,N.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,N.mapSize.y=r.y)),N.map===null||z===!0||G===!0){let le=this.type!==Zi?{minFilter:Nn,magFilter:Nn}:{};N.map!==null&&N.map.dispose(),N.map=new Gn(i.x,i.y,le),N.map.texture.name=J.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let Z=N.getViewportCount();for(let le=0;le<Z;le++){let be=N.getViewport(le);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),U.viewport(o),N.updateMatrices(J,le),n=N.getFrustum(),y(b,I,N.camera,J,this.type)}N.isPointLightShadow!==!0&&this.type===Zi&&E(N,I),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,v,C)};function E(w,b){let I=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,I,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,I,f,x,null)}function _(w,b,I,T){let v=null,C=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)v=C;else if(v=I.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let U=v.uuid,z=b.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let Q=G[z];Q===void 0&&(Q=v.clone(),G[z]=Q,b.addEventListener("dispose",P)),v=Q}if(v.visible=b.visible,v.wireframe=b.wireframe,T===Zi?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=I}return v}function y(w,b,I,T,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Zi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let z=e.update(w),G=w.material;if(Array.isArray(G)){let Q=z.groups;for(let B=0,J=Q.length;B<J;B++){let N=Q[B],X=G[N.materialIndex];if(X&&X.visible){let Z=_(w,X,T,v);w.onBeforeShadow(s,w,b,I,z,Z,N),s.renderBufferDirect(I,null,z,Z,w,N),w.onAfterShadow(s,w,b,I,z,Z,N)}}}else if(G.visible){let Q=_(w,G,T,v);w.onBeforeShadow(s,w,b,I,z,Q,null),s.renderBufferDirect(I,null,z,Q,w,null),w.onAfterShadow(s,w,b,I,z,Q,null)}}let U=w.children;for(let z=0,G=U.length;z<G;z++)y(U[z],b,I,T,v)}function P(w){w.target.removeEventListener("dispose",P);for(let I in l){let T=l[I],v=w.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}}var yE={[uu]:hu,[du]:mu,[fu]:gu,[Zr]:pu,[hu]:uu,[mu]:du,[gu]:fu,[pu]:Zr};function _E(s,e){function t(){let V=!1,Ge=new jt,oe=null,me=new jt(0,0,0,0);return{setMask:function(L){oe!==L&&!V&&(s.colorMask(L,L,L,L),oe=L)},setLocked:function(L){V=L},setClear:function(L,W,ae,fe,pe){pe===!0&&(L*=fe,W*=fe,ae*=fe),Ge.set(L,W,ae,fe),me.equals(Ge)===!1&&(s.clearColor(L,W,ae,fe),me.copy(Ge))},reset:function(){V=!1,oe=null,me.set(-1,0,0,0)}}}function n(){let V=!1,Ge=!1,oe=null,me=null,L=null;return{setReversed:function(W){if(Ge!==W){let ae=e.get("EXT_clip_control");Ge?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let fe=L;L=null,this.setClear(fe)}Ge=W},getReversed:function(){return Ge},setTest:function(W){W?ge(s.DEPTH_TEST):je(s.DEPTH_TEST)},setMask:function(W){oe!==W&&!V&&(s.depthMask(W),oe=W)},setFunc:function(W){if(Ge&&(W=yE[W]),me!==W){switch(W){case uu:s.depthFunc(s.NEVER);break;case hu:s.depthFunc(s.ALWAYS);break;case du:s.depthFunc(s.LESS);break;case Zr:s.depthFunc(s.LEQUAL);break;case fu:s.depthFunc(s.EQUAL);break;case pu:s.depthFunc(s.GEQUAL);break;case mu:s.depthFunc(s.GREATER);break;case gu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=W}},setLocked:function(W){V=W},setClear:function(W){L!==W&&(Ge&&(W=1-W),s.clearDepth(W),L=W)},reset:function(){V=!1,oe=null,me=null,L=null,Ge=!1}}}function i(){let V=!1,Ge=null,oe=null,me=null,L=null,W=null,ae=null,fe=null,pe=null;return{setTest:function(Ee){V||(Ee?ge(s.STENCIL_TEST):je(s.STENCIL_TEST))},setMask:function(Ee){Ge!==Ee&&!V&&(s.stencilMask(Ee),Ge=Ee)},setFunc:function(Ee,Fe,qe){(oe!==Ee||me!==Fe||L!==qe)&&(s.stencilFunc(Ee,Fe,qe),oe=Ee,me=Fe,L=qe)},setOp:function(Ee,Fe,qe){(W!==Ee||ae!==Fe||fe!==qe)&&(s.stencilOp(Ee,Fe,qe),W=Ee,ae=Fe,fe=qe)},setLocked:function(Ee){V=Ee},setClear:function(Ee){pe!==Ee&&(s.clearStencil(Ee),pe=Ee)},reset:function(){V=!1,Ge=null,oe=null,me=null,L=null,W=null,ae=null,fe=null,pe=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,E=null,_=null,y=null,P=null,w=null,b=new tt(0,0,0),I=0,T=!1,v=null,C=null,U=null,z=null,G=null,Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=J>=1):N.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=J>=2);let X=null,Z={},le=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),ke=new jt().fromArray(le),ne=new jt().fromArray(be);function he(V,Ge,oe,me){let L=new Uint8Array(4),W=s.createTexture();s.bindTexture(V,W),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<oe;ae++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Ge,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,L):s.texImage2D(Ge+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,L);return W}let Ne={};Ne[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(s.DEPTH_TEST),o.setFunc(Zr),de(!1),ze(rf),ge(s.CULL_FACE),D(Di);function ge(V){u[V]!==!0&&(s.enable(V),u[V]=!0)}function je(V){u[V]!==!1&&(s.disable(V),u[V]=!1)}function st(V,Ge){return h[V]!==Ge?(s.bindFramebuffer(V,Ge),h[V]=Ge,V===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Ge),V===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Ge),!0):!1}function et(V,Ge){let oe=f,me=!1;if(V){oe=d.get(Ge),oe===void 0&&(oe=[],d.set(Ge,oe));let L=V.textures;if(oe.length!==L.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let W=0,ae=L.length;W<ae;W++)oe[W]=s.COLOR_ATTACHMENT0+W;oe.length=L.length,me=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,me=!0);me&&s.drawBuffers(oe)}function mt(V){return g!==V?(s.useProgram(V),g=V,!0):!1}let ve={[nr]:s.FUNC_ADD,[Fm]:s.FUNC_SUBTRACT,[zm]:s.FUNC_REVERSE_SUBTRACT};ve[Gm]=s.MIN,ve[km]=s.MAX;let Re={[Vm]:s.ZERO,[Wm]:s.ONE,[Xm]:s.SRC_COLOR,[cu]:s.SRC_ALPHA,[Km]:s.SRC_ALPHA_SATURATE,[$m]:s.DST_COLOR,[jm]:s.DST_ALPHA,[qm]:s.ONE_MINUS_SRC_COLOR,[lu]:s.ONE_MINUS_SRC_ALPHA,[Zm]:s.ONE_MINUS_DST_COLOR,[Ym]:s.ONE_MINUS_DST_ALPHA,[Jm]:s.CONSTANT_COLOR,[Qm]:s.ONE_MINUS_CONSTANT_COLOR,[eg]:s.CONSTANT_ALPHA,[tg]:s.ONE_MINUS_CONSTANT_ALPHA};function D(V,Ge,oe,me,L,W,ae,fe,pe,Ee){if(V===Di){x===!0&&(je(s.BLEND),x=!1);return}if(x===!1&&(ge(s.BLEND),x=!0),V!==Om){if(V!==m||Ee!==T){if((p!==nr||y!==nr)&&(s.blendEquation(s.FUNC_ADD),p=nr,y=nr),Ee)switch(V){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wi:s.blendFunc(s.ONE,s.ONE);break;case of:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case af:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case of:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case af:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,_=null,P=null,w=null,b.set(0,0,0),I=0,m=V,T=Ee}return}L=L||Ge,W=W||oe,ae=ae||me,(Ge!==p||L!==y)&&(s.blendEquationSeparate(ve[Ge],ve[L]),p=Ge,y=L),(oe!==E||me!==_||W!==P||ae!==w)&&(s.blendFuncSeparate(Re[oe],Re[me],Re[W],Re[ae]),E=oe,_=me,P=W,w=ae),(fe.equals(b)===!1||pe!==I)&&(s.blendColor(fe.r,fe.g,fe.b,pe),b.copy(fe),I=pe),m=V,T=!1}function Xe(V,Ge){V.side===un?je(s.CULL_FACE):ge(s.CULL_FACE);let oe=V.side===An;Ge&&(oe=!oe),de(oe),V.blending===qr&&V.transparent===!1?D(Di):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let me=V.stencilWrite;a.setTest(me),me&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Le(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):je(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(V){v!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),v=V)}function ze(V){V!==Nm?(ge(s.CULL_FACE),V!==C&&(V===rf?s.cullFace(s.BACK):V===Bm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):je(s.CULL_FACE),C=V}function Be(V){V!==U&&(B&&s.lineWidth(V),U=V)}function Le(V,Ge,oe){V?(ge(s.POLYGON_OFFSET_FILL),(z!==Ge||G!==oe)&&(s.polygonOffset(Ge,oe),z=Ge,G=oe)):je(s.POLYGON_OFFSET_FILL)}function Ce(V){V?ge(s.SCISSOR_TEST):je(s.SCISSOR_TEST)}function A(V){V===void 0&&(V=s.TEXTURE0+Q-1),X!==V&&(s.activeTexture(V),X=V)}function M(V,Ge,oe){oe===void 0&&(X===null?oe=s.TEXTURE0+Q-1:oe=X);let me=Z[oe];me===void 0&&(me={type:void 0,texture:void 0},Z[oe]=me),(me.type!==V||me.texture!==Ge)&&(X!==oe&&(s.activeTexture(oe),X=oe),s.bindTexture(V,Ge||Ne[V]),me.type=V,me.texture=Ge)}function Y(){let V=Z[X];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ie(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(V){ke.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ke.copy(V))}function Ie(V){ne.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),ne.copy(V))}function nt(V,Ge){let oe=l.get(Ge);oe===void 0&&(oe=new WeakMap,l.set(Ge,oe));let me=oe.get(V);me===void 0&&(me=s.getUniformBlockIndex(Ge,V.name),oe.set(V,me))}function it(V,Ge){let me=l.get(Ge).get(V);c.get(Ge)!==me&&(s.uniformBlockBinding(Ge,me,V.__bindingPointIndex),c.set(Ge,me))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},X=null,Z={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,E=null,_=null,y=null,P=null,w=null,b=new tt(0,0,0),I=0,T=!1,v=null,C=null,U=null,z=null,G=null,ke.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:je,bindFramebuffer:st,drawBuffers:et,useProgram:mt,setBlending:D,setMaterial:Xe,setFlipSided:de,setCullFace:ze,setLineWidth:Be,setPolygonOffset:Le,setScissorTest:Ce,activeTexture:A,bindTexture:M,unbindTexture:Y,compressedTexImage2D:ie,compressedTexImage3D:se,texImage2D:ue,texImage3D:Se,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:xe,texStorage3D:K,texSubImage2D:ce,texSubImage3D:Ye,compressedTexSubImage2D:He,compressedTexSubImage3D:j,scissor:Ve,viewport:Ie,reset:ft}}function s0(s,e,t,n){let i=EE(n);switch(t){case O0:return s*e;case z0:return s*e;case G0:return s*e*2;case zh:return s*e/i.components*i.byteLength;case Gh:return s*e/i.components*i.byteLength;case k0:return s*e*2/i.components*i.byteLength;case kh:return s*e*2/i.components*i.byteLength;case F0:return s*e*3/i.components*i.byteLength;case li:return s*e*4/i.components*i.byteLength;case Vh:return s*e*4/i.components*i.byteLength;case fc:case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _u:case vu:return Math.max(s,16)*Math.max(e,8)/4;case yu:case Eu:return Math.max(s,8)*Math.max(e,8)/2;case Mu:case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Au:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xc:case Fu:case zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case V0:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ku:case Vu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EE(s){switch(s){case ts:case U0:return{byteLength:1,components:1};case ta:case N0:case Ri:return{byteLength:2,components:1};case Oh:case Fh:return{byteLength:2,components:4};case sr:case Bh:case bi:return{byteLength:4,components:1};case B0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function vE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):na("canvas")}function x(A,M,Y){let ie=1,se=Ce(A);if((se.width>Y||se.height>Y)&&(ie=Y/Math.max(se.width,se.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(ie*se.width),Ye=Math.floor(ie*se.height);h===void 0&&(h=g(ce,Ye));let He=M?g(ce,Ye):h;return He.width=ce,He.height=Ye,He.getContext("2d").drawImage(A,0,0,ce,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ce+"x"+Ye+")."),He}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(A,M,Y,ie,se=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce=M;if(M===s.RED&&(Y===s.FLOAT&&(ce=s.R32F),Y===s.HALF_FLOAT&&(ce=s.R16F),Y===s.UNSIGNED_BYTE&&(ce=s.R8)),M===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.R8UI),Y===s.UNSIGNED_SHORT&&(ce=s.R16UI),Y===s.UNSIGNED_INT&&(ce=s.R32UI),Y===s.BYTE&&(ce=s.R8I),Y===s.SHORT&&(ce=s.R16I),Y===s.INT&&(ce=s.R32I)),M===s.RG&&(Y===s.FLOAT&&(ce=s.RG32F),Y===s.HALF_FLOAT&&(ce=s.RG16F),Y===s.UNSIGNED_BYTE&&(ce=s.RG8)),M===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ce=s.RG16UI),Y===s.UNSIGNED_INT&&(ce=s.RG32UI),Y===s.BYTE&&(ce=s.RG8I),Y===s.SHORT&&(ce=s.RG16I),Y===s.INT&&(ce=s.RG32I)),M===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),Y===s.UNSIGNED_INT&&(ce=s.RGB32UI),Y===s.BYTE&&(ce=s.RGB8I),Y===s.SHORT&&(ce=s.RGB16I),Y===s.INT&&(ce=s.RGB32I)),M===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ce=s.RGBA32UI),Y===s.BYTE&&(ce=s.RGBA8I),Y===s.SHORT&&(ce=s.RGBA16I),Y===s.INT&&(ce=s.RGBA32I)),M===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),M===s.RGBA){let Ye=se?$c:Ct.getTransfer(ie);Y===s.FLOAT&&(ce=s.RGBA32F),Y===s.HALF_FLOAT&&(ce=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ce=Ye===Jt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(A,M){let Y;return A?M===null||M===sr||M===Qr?Y=s.DEPTH24_STENCIL8:M===bi?Y=s.DEPTH32F_STENCIL8:M===ta&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===sr||M===Qr?Y=s.DEPTH_COMPONENT24:M===bi?Y=s.DEPTH_COMPONENT32F:M===ta&&(Y=s.DEPTH_COMPONENT16),Y}function P(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nn&&A.minFilter!==jn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){let M=A.target;M.removeEventListener("dispose",w),I(M),M.isVideoTexture&&u.delete(M)}function b(A){let M=A.target;M.removeEventListener("dispose",b),v(M)}function I(A){let M=n.get(A);if(M.__webglInit===void 0)return;let Y=A.source,ie=d.get(Y);if(ie){let se=ie[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(A),Object.keys(ie).length===0&&d.delete(Y)}n.remove(A)}function T(A){let M=n.get(A);s.deleteTexture(M.__webglTexture);let Y=A.source,ie=d.get(Y);delete ie[M.__cacheKey],o.memory.textures--}function v(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let se=0;se<M.__webglFramebuffer[ie].length;se++)s.deleteFramebuffer(M.__webglFramebuffer[ie][se]);else s.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)s.deleteFramebuffer(M.__webglFramebuffer[ie]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=A.textures;for(let ie=0,se=Y.length;ie<se;ie++){let ce=n.get(Y[ie]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(Y[ie])}n.remove(A)}let C=0;function U(){C=0}function z(){let A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function G(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Q(A,M){let Y=n.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let ie=A.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(Y,A,M);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+M)}function B(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){ne(Y,A,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+M)}function J(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){ne(Y,A,M);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+M)}function N(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){he(Y,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+M)}let X={[dn]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},Z={[Nn]:s.NEAREST,[Nh]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[jn]:s.LINEAR,[jo]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},le={[ug]:s.NEVER,[gg]:s.ALWAYS,[hg]:s.LESS,[q0]:s.LEQUAL,[dg]:s.EQUAL,[mg]:s.GEQUAL,[fg]:s.GREATER,[pg]:s.NOTEQUAL};function be(A,M){if(M.type===bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===jn||M.magFilter===jo||M.magFilter===Vr||M.magFilter===Li||M.minFilter===jn||M.minFilter===jo||M.minFilter===Vr||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,X[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,X[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,X[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Z[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Z[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Nn||M.minFilter!==Vr&&M.minFilter!==Li||M.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ke(A,M){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w));let ie=M.source,se=d.get(ie);se===void 0&&(se={},d.set(ie,se));let ce=G(M);if(ce!==A.__cacheKey){se[ce]===void 0&&(se[ce]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[ce].usedTimes++;let Ye=se[A.__cacheKey];Ye!==void 0&&(se[A.__cacheKey].usedTimes--,Ye.usedTimes===0&&T(M)),A.__cacheKey=ce,A.__webglTexture=se[ce].texture}return Y}function ne(A,M,Y){let ie=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=s.TEXTURE_3D);let se=ke(A,M),ce=M.source;t.bindTexture(ie,A.__webglTexture,s.TEXTURE0+Y);let Ye=n.get(ce);if(ce.version!==Ye.__version||se===!0){t.activeTexture(s.TEXTURE0+Y);let He=Ct.getPrimaries(Ct.workingColorSpace),j=M.colorSpace===Ii?null:Ct.getPrimaries(M.colorSpace),xe=M.colorSpace===Ii||He===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let K=x(M.image,!1,i.maxTextureSize);K=Le(M,K);let ue=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),Ve=_(M.internalFormat,ue,Se,M.colorSpace,M.isVideoTexture);be(ie,M);let Ie,nt=M.mipmaps,it=M.isVideoTexture!==!0,ft=Ye.__version===void 0||se===!0,V=ce.dataReady,Ge=P(M,K);if(M.isDepthTexture)Ve=y(M.format===eo,M.type),ft&&(it?t.texStorage2D(s.TEXTURE_2D,1,Ve,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Ve,K.width,K.height,0,ue,Se,null));else if(M.isDataTexture)if(nt.length>0){it&&ft&&t.texStorage2D(s.TEXTURE_2D,Ge,Ve,nt[0].width,nt[0].height);for(let oe=0,me=nt.length;oe<me;oe++)Ie=nt[oe],it?V&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Ie.width,Ie.height,ue,Se,Ie.data):t.texImage2D(s.TEXTURE_2D,oe,Ve,Ie.width,Ie.height,0,ue,Se,Ie.data);M.generateMipmaps=!1}else it?(ft&&t.texStorage2D(s.TEXTURE_2D,Ge,Ve,K.width,K.height),V&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,ue,Se,K.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,K.width,K.height,0,ue,Se,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Ve,nt[0].width,nt[0].height,K.depth);for(let oe=0,me=nt.length;oe<me;oe++)if(Ie=nt[oe],M.format!==li)if(ue!==null)if(it){if(V)if(M.layerUpdates.size>0){let L=s0(Ie.width,Ie.height,M.format,M.type);for(let W of M.layerUpdates){let ae=Ie.data.subarray(W*L/Ie.data.BYTES_PER_ELEMENT,(W+1)*L/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,W,Ie.width,Ie.height,1,ue,ae)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Ie.width,Ie.height,K.depth,ue,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,Ve,Ie.width,Ie.height,K.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?V&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Ie.width,Ie.height,K.depth,ue,Se,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,Ve,Ie.width,Ie.height,K.depth,0,ue,Se,Ie.data)}else{it&&ft&&t.texStorage2D(s.TEXTURE_2D,Ge,Ve,nt[0].width,nt[0].height);for(let oe=0,me=nt.length;oe<me;oe++)Ie=nt[oe],M.format!==li?ue!==null?it?V&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,Ie.width,Ie.height,ue,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,Ve,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?V&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Ie.width,Ie.height,ue,Se,Ie.data):t.texImage2D(s.TEXTURE_2D,oe,Ve,Ie.width,Ie.height,0,ue,Se,Ie.data)}else if(M.isDataArrayTexture)if(it){if(ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Ve,K.width,K.height,K.depth),V)if(M.layerUpdates.size>0){let oe=s0(K.width,K.height,M.format,M.type);for(let me of M.layerUpdates){let L=K.data.subarray(me*oe/K.data.BYTES_PER_ELEMENT,(me+1)*oe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,K.width,K.height,1,ue,Se,L)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,Se,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,K.width,K.height,K.depth,0,ue,Se,K.data);else if(M.isData3DTexture)it?(ft&&t.texStorage3D(s.TEXTURE_3D,Ge,Ve,K.width,K.height,K.depth),V&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,Se,K.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,K.width,K.height,K.depth,0,ue,Se,K.data);else if(M.isFramebufferTexture){if(ft)if(it)t.texStorage2D(s.TEXTURE_2D,Ge,Ve,K.width,K.height);else{let oe=K.width,me=K.height;for(let L=0;L<Ge;L++)t.texImage2D(s.TEXTURE_2D,L,Ve,oe,me,0,ue,Se,null),oe>>=1,me>>=1}}else if(nt.length>0){if(it&&ft){let oe=Ce(nt[0]);t.texStorage2D(s.TEXTURE_2D,Ge,Ve,oe.width,oe.height)}for(let oe=0,me=nt.length;oe<me;oe++)Ie=nt[oe],it?V&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ue,Se,Ie):t.texImage2D(s.TEXTURE_2D,oe,Ve,ue,Se,Ie);M.generateMipmaps=!1}else if(it){if(ft){let oe=Ce(K);t.texStorage2D(s.TEXTURE_2D,Ge,Ve,oe.width,oe.height)}V&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Se,K)}else t.texImage2D(s.TEXTURE_2D,0,Ve,ue,Se,K);m(M)&&p(ie),Ye.__version=ce.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function he(A,M,Y){if(M.image.length!==6)return;let ie=ke(A,M),se=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+Y);let ce=n.get(se);if(se.version!==ce.__version||ie===!0){t.activeTexture(s.TEXTURE0+Y);let Ye=Ct.getPrimaries(Ct.workingColorSpace),He=M.colorSpace===Ii?null:Ct.getPrimaries(M.colorSpace),j=M.colorSpace===Ii||Ye===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let xe=M.isCompressedTexture||M.image[0].isCompressedTexture,K=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let me=0;me<6;me++)!xe&&!K?ue[me]=x(M.image[me],!0,i.maxCubemapSize):ue[me]=K?M.image[me].image:M.image[me],ue[me]=Le(M,ue[me]);let Se=ue[0],Ve=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),nt=_(M.internalFormat,Ve,Ie,M.colorSpace),it=M.isVideoTexture!==!0,ft=ce.__version===void 0||ie===!0,V=se.dataReady,Ge=P(M,Se);be(s.TEXTURE_CUBE_MAP,M);let oe;if(xe){it&&ft&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,nt,Se.width,Se.height);for(let me=0;me<6;me++){oe=ue[me].mipmaps;for(let L=0;L<oe.length;L++){let W=oe[L];M.format!==li?Ve!==null?it?V&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L,0,0,W.width,W.height,Ve,W.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L,nt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L,0,0,W.width,W.height,Ve,Ie,W.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L,nt,W.width,W.height,0,Ve,Ie,W.data)}}}else{if(oe=M.mipmaps,it&&ft){oe.length>0&&Ge++;let me=Ce(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,nt,me.width,me.height)}for(let me=0;me<6;me++)if(K){it?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ue[me].width,ue[me].height,Ve,Ie,ue[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,nt,ue[me].width,ue[me].height,0,Ve,Ie,ue[me].data);for(let L=0;L<oe.length;L++){let ae=oe[L].image[me].image;it?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L+1,0,0,ae.width,ae.height,Ve,Ie,ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L+1,nt,ae.width,ae.height,0,Ve,Ie,ae.data)}}else{it?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ve,Ie,ue[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,nt,Ve,Ie,ue[me]);for(let L=0;L<oe.length;L++){let W=oe[L];it?V&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L+1,0,0,Ve,Ie,W.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,L+1,nt,Ve,Ie,W.image[me])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),ce.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ne(A,M,Y,ie,se,ce){let Ye=r.convert(Y.format,Y.colorSpace),He=r.convert(Y.type),j=_(Y.internalFormat,Ye,He,Y.colorSpace),xe=n.get(M),K=n.get(Y);if(K.__renderTarget=M,!xe.__hasExternalTextures){let ue=Math.max(1,M.width>>ce),Se=Math.max(1,M.height>>ce);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ce,j,ue,Se,M.depth,0,Ye,He,null):t.texImage2D(se,ce,j,ue,Se,0,Ye,He,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ze(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,se,K.__webglTexture,0,de(M)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,se,K.__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(A,M,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let ie=M.depthTexture,se=ie&&ie.isDepthTexture?ie.type:null,ce=y(M.stencilBuffer,se),Ye=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=de(M);ze(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,ce,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,ce,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ce,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ye,s.RENDERBUFFER,A)}else{let ie=M.textures;for(let se=0;se<ie.length;se++){let ce=ie[se],Ye=r.convert(ce.format,ce.colorSpace),He=r.convert(ce.type),j=_(ce.internalFormat,Ye,He,ce.colorSpace),xe=de(M);Y&&ze(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,j,M.width,M.height):ze(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function je(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(M.depthTexture);ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Q(M.depthTexture,0);let se=ie.__webglTexture,ce=de(M);if(M.depthTexture.format===jr)ze(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(M.depthTexture.format===eo)ze(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function st(A){let M=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",se)};ie.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=ie}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");je(M.__webglFramebuffer,A)}else if(Y){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=s.createRenderbuffer(),ge(M.__webglDepthbuffer[ie],A,!1);else{let se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ge(M.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function et(A,M,Y){let ie=n.get(A);M!==void 0&&Ne(ie.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&st(A)}function mt(A){let M=A.texture,Y=n.get(A),ie=n.get(M);A.addEventListener("dispose",b);let se=A.textures,ce=A.isWebGLCubeRenderTarget===!0,Ye=se.length>1;if(Ye||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=M.version,o.memory.textures++),ce){Y.__webglFramebuffer=[];for(let He=0;He<6;He++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[He]=[];for(let j=0;j<M.mipmaps.length;j++)Y.__webglFramebuffer[He][j]=s.createFramebuffer()}else Y.__webglFramebuffer[He]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let He=0;He<M.mipmaps.length;He++)Y.__webglFramebuffer[He]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ye)for(let He=0,j=se.length;He<j;He++){let xe=n.get(se[He]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ze(A)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let He=0;He<se.length;He++){let j=se[He];Y.__webglColorRenderbuffer[He]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[He]);let xe=r.convert(j.format,j.colorSpace),K=r.convert(j.type),ue=_(j.internalFormat,xe,K,j.colorSpace,A.isXRRenderTarget===!0),Se=de(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,ue,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,Y.__webglColorRenderbuffer[He])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ce){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),be(s.TEXTURE_CUBE_MAP,M);for(let He=0;He<6;He++)if(M.mipmaps&&M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Ne(Y.__webglFramebuffer[He][j],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+He,j);else Ne(Y.__webglFramebuffer[He],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let He=0,j=se.length;He<j;He++){let xe=se[He],K=n.get(xe);t.bindTexture(s.TEXTURE_2D,K.__webglTexture),be(s.TEXTURE_2D,xe),Ne(Y.__webglFramebuffer,A,xe,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,0),m(xe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let He=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(He=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(He,ie.__webglTexture),be(He,M),M.mipmaps&&M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Ne(Y.__webglFramebuffer[j],A,M,s.COLOR_ATTACHMENT0,He,j);else Ne(Y.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,He,0);m(M)&&p(He),t.unbindTexture()}A.depthBuffer&&st(A)}function ve(A){let M=A.textures;for(let Y=0,ie=M.length;Y<ie;Y++){let se=M[Y];if(m(se)){let ce=E(A),Ye=n.get(se).__webglTexture;t.bindTexture(ce,Ye),p(ce),t.unbindTexture()}}}let Re=[],D=[];function Xe(A){if(A.samples>0){if(ze(A)===!1){let M=A.textures,Y=A.width,ie=A.height,se=s.COLOR_BUFFER_BIT,ce=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=n.get(A),He=M.length>1;if(He)for(let j=0;j<M.length;j++)t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let j=0;j<M.length;j++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),He){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[j]);let xe=n.get(M[j]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,Y,ie,0,0,Y,ie,se,s.NEAREST),c===!0&&(Re.length=0,D.length=0,Re.push(s.COLOR_ATTACHMENT0+j),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Re.push(ce),D.push(ce),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),He)for(let j=0;j<M.length;j++){t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[j]);let xe=n.get(M[j]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function de(A){return Math.min(i.maxSamples,A.samples)}function ze(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Le(A,M){let Y=A.colorSpace,ie=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Bn&&Y!==Ii&&(Ct.getTransfer(Y)===Jt?(ie!==li||se!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=N,this.rebindTextures=et,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ze}function ME(s,e){function t(n,i=Ii){let r,o=Ct.getTransfer(i);if(n===ts)return s.UNSIGNED_BYTE;if(n===Oh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===B0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===U0)return s.BYTE;if(n===N0)return s.SHORT;if(n===ta)return s.UNSIGNED_SHORT;if(n===Bh)return s.INT;if(n===sr)return s.UNSIGNED_INT;if(n===bi)return s.FLOAT;if(n===Ri)return s.HALF_FLOAT;if(n===O0)return s.ALPHA;if(n===F0)return s.RGB;if(n===li)return s.RGBA;if(n===z0)return s.LUMINANCE;if(n===G0)return s.LUMINANCE_ALPHA;if(n===jr)return s.DEPTH_COMPONENT;if(n===eo)return s.DEPTH_STENCIL;if(n===zh)return s.RED;if(n===Gh)return s.RED_INTEGER;if(n===k0)return s.RG;if(n===kh)return s.RG_INTEGER;if(n===Vh)return s.RGBA_INTEGER;if(n===fc||n===pc||n===mc||n===gc)if(o===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===_u||n===Eu||n===vu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mu||n===Tu||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mu||n===Tu)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Su)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bu||n===wu||n===Ru||n===Au||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Hu||n===Uu||n===Nu||n===Bu||n===Ou)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ru)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Au)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bu)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ou)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===Fu||n===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===V0||n===Gu||n===ku||n===Vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var sh=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Oe=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},TE={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(TE)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},SE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bE=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Cn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:SE,fragmentShader:bE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends bs{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=new rh,m=t.getContextAttributes(),p=null,E=null,_=[],y=[],P=new Me,w=null,b=new vn;b.viewport=new jt;let I=new vn;I.viewport=new jt;let T=[b,I],v=new sh,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let he=_[ne];return he===void 0&&(he=new Zo,_[ne]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ne){let he=_[ne];return he===void 0&&(he=new Zo,_[ne]=he),he.getGripSpace()},this.getHand=function(ne){let he=_[ne];return he===void 0&&(he=new Zo,_[ne]=he),he.getHandSpace()};function z(ne){let he=y.indexOf(ne.inputSource);if(he===-1)return;let Ne=_[he];Ne!==void 0&&(Ne.update(ne.inputSource,ne.frame,l||o),Ne.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Q);for(let ne=0;ne<_.length;ne++){let he=y[ne];he!==null&&(y[ne]=null,_[ne].disconnect(he))}C=null,U=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,E=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Gn(f.framebufferWidth,f.framebufferHeight,{format:li,type:ts,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let he=null,Ne=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?eo:jr,Ne=m.stencil?Qr:sr);let je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(je),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Gn(d.textureWidth,d.textureHeight,{format:li,type:ts,depthTexture:new bc(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(ne){for(let he=0;he<ne.removed.length;he++){let Ne=ne.removed[he],ge=y.indexOf(Ne);ge>=0&&(y[ge]=null,_[ge].disconnect(Ne))}for(let he=0;he<ne.added.length;he++){let Ne=ne.added[he],ge=y.indexOf(Ne);if(ge===-1){for(let st=0;st<_.length;st++)if(st>=y.length){y.push(Ne),ge=st;break}else if(y[st]===null){y[st]=Ne,ge=st;break}if(ge===-1)break}let je=_[ge];je&&je.connect(Ne)}}let B=new H,J=new H;function N(ne,he,Ne){B.setFromMatrixPosition(he.matrixWorld),J.setFromMatrixPosition(Ne.matrixWorld);let ge=B.distanceTo(J),je=he.projectionMatrix.elements,st=Ne.projectionMatrix.elements,et=je[14]/(je[10]-1),mt=je[14]/(je[10]+1),ve=(je[9]+1)/je[5],Re=(je[9]-1)/je[5],D=(je[8]-1)/je[0],Xe=(st[8]+1)/st[0],de=et*D,ze=et*Xe,Be=ge/(-D+Xe),Le=Be*-D;if(he.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Le),ne.translateZ(Be),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),je[10]===-1)ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let Ce=et+Be,A=mt+Be,M=de-Le,Y=ze+(ge-Le),ie=ve*mt/A*Ce,se=Re*mt/A*Ce;ne.projectionMatrix.makePerspective(M,Y,ie,se,Ce,A),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function X(ne,he){he===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(he.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let he=ne.near,Ne=ne.far;x.texture!==null&&(x.depthNear>0&&(he=x.depthNear),x.depthFar>0&&(Ne=x.depthFar)),v.near=I.near=b.near=he,v.far=I.far=b.far=Ne,(C!==v.near||U!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,U=v.far),b.layers.mask=ne.layers.mask|2,I.layers.mask=ne.layers.mask|4,v.layers.mask=b.layers.mask|I.layers.mask;let ge=ne.parent,je=v.cameras;X(v,ge);for(let st=0;st<je.length;st++)X(je[st],ge);je.length===2?N(v,b,I):v.projectionMatrix.copy(b.projectionMatrix),Z(ne,v,ge)};function Z(ne,he,Ne){Ne===null?ne.matrix.copy(he.matrixWorld):(ne.matrix.copy(Ne.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(he.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=io*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let le=null;function be(ne,he){if(u=he.getViewerPose(l||o),g=he,u!==null){let Ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ge=!1;Ne.length!==v.cameras.length&&(v.cameras.length=0,ge=!0);for(let st=0;st<Ne.length;st++){let et=Ne[st],mt=null;if(f!==null)mt=f.getViewport(et);else{let Re=h.getViewSubImage(d,et);mt=Re.viewport,st===0&&(e.setRenderTargetTextures(E,Re.colorTexture,d.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(E))}let ve=T[st];ve===void 0&&(ve=new vn,ve.layers.enable(st),ve.viewport=new jt,T[st]=ve),ve.matrix.fromArray(et.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(et.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(mt.x,mt.y,mt.width,mt.height),st===0&&(v.matrix.copy(ve.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ge===!0&&v.cameras.push(ve)}let je=i.enabledFeatures;if(je&&je.includes("depth-sensing")){let st=h.getDepthInformation(Ne[0]);st&&st.isValid&&st.texture&&x.init(e,st,i.renderState)}}for(let Ne=0;Ne<_.length;Ne++){let ge=y[Ne],je=_[Ne];ge!==null&&je!==void 0&&je.update(ge,he,l||o)}le&&le(ne,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let ke=new K0;ke.setAnimationLoop(be),this.setAnimationLoop=function(ne){le=ne},this.dispose=function(){}}},er=new di,wE=new ut;function RE(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Z0(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===An&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===An&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),_=E.envMap,y=E.envMapRotation;_&&(m.envMap.value=_,er.copy(y),er.x*=-1,er.y*=-1,er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(wE.makeRotationFromEuler(er)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function AE(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let y=_.program;n.uniformBlockBinding(E,y)}function l(E,_){let y=i[E.id];y===void 0&&(g(E),y=u(E),i[E.id]=y,E.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(E,P);let w=e.render.frame;r[E.id]!==w&&(d(E),r[E.id]=w)}function u(E){let _=h();E.__bindingPointIndex=_;let y=s.createBuffer(),P=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,P,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=i[E.id],y=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,b=y.length;w<b;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,v=I.length;T<v;T++){let C=I[T];if(f(C,w,T,P)===!0){let U=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],G=0;for(let Q=0;Q<z.length;Q++){let B=z[Q],J=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+G,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,_,y,P){let w=E.value,b=_+"_"+y;if(P[b]===void 0)return typeof w=="number"||typeof w=="boolean"?P[b]=w:P[b]=w.clone(),!0;{let I=P[b];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return P[b]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(E){let _=E.uniforms,y=0,P=16;for(let b=0,I=_.length;b<I;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let v=0,C=T.length;v<C;v++){let U=T[v],z=Array.isArray(U.value)?U.value:[U.value];for(let G=0,Q=z.length;G<Q;G++){let B=z[G],J=x(B),N=y%P,X=N%J.boundary,Z=N+X;y+=X,Z!==0&&P-Z<J.storage&&(y+=P-Z),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=J.storage}}}let w=y%P;return w>0&&(y+=P-w),E.__size=y,E.__cache={},this}function x(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var wc=class{constructor(e={}){let{canvas:t=Dg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Ts,this.toneMappingExposure=1;let y=this,P=!1,w=0,b=0,I=null,T=-1,v=null,C=new jt,U=new jt,z=null,G=new tt(0),Q=0,B=t.width,J=t.height,N=1,X=null,Z=null,le=new jt(0,0,B,J),be=new jt(0,0,B,J),ke=!1,ne=new sa,he=!1,Ne=!1,ge=new ut,je=new ut,st=new H,et=new jt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Re(){return I===null?N:1}let D=n;function Xe(S,F){return t.getContext(S,F)}try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ch}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",W,!1),D===null){let F="webgl2";if(D=Xe(F,S),D===null)throw Xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let de,ze,Be,Le,Ce,A,M,Y,ie,se,ce,Ye,He,j,xe,K,ue,Se,Ve,Ie,nt,it,ft,V;function Ge(){de=new W1(D),de.init(),it=new ME(D,de),ze=new O1(D,de,e,it),Be=new _E(D,de),ze.reverseDepthBuffer&&d&&Be.buffers.depth.setReversed(!0),Le=new j1(D),Ce=new oE,A=new vE(D,de,Be,Ce,ze,it,Le),M=new z1(y),Y=new V1(y),ie=new ex(D),ft=new N1(D,ie),se=new X1(D,ie,Le,ft),ce=new $1(D,se,ie,Le),Ve=new Y1(D,ze,A),K=new F1(Ce),Ye=new rE(y,M,Y,de,ze,ft,K),He=new RE(y,Ce),j=new cE,xe=new pE(de),Se=new U1(y,M,Y,Be,ce,f,c),ue=new xE(y,ce,ze),V=new AE(D,Le,ze,Be),Ie=new B1(D,de,Le),nt=new q1(D,de,Le),Le.programs=Ye.programs,y.capabilities=ze,y.extensions=de,y.properties=Ce,y.renderLists=j,y.shadowMap=ue,y.state=Be,y.info=Le}Ge();let oe=new oh(y,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=de.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=de.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(S){S!==void 0&&(N=S,this.setSize(B,J,!1))},this.getSize=function(S){return S.set(B,J)},this.setSize=function(S,F,ee=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,J=F,t.width=Math.floor(S*N),t.height=Math.floor(F*N),ee===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(B*N,J*N).floor()},this.setDrawingBufferSize=function(S,F,ee){B=S,J=F,N=ee,t.width=Math.floor(S*ee),t.height=Math.floor(F*ee),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,F,ee,re){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,F,ee,re),Be.viewport(C.copy(le).multiplyScalar(N).round())},this.getScissor=function(S){return S.copy(be)},this.setScissor=function(S,F,ee,re){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,F,ee,re),Be.scissor(U.copy(be).multiplyScalar(N).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(S){Be.setScissorTest(ke=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){Z=S},this.getClearColor=function(S){return S.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(S=!0,F=!0,ee=!0){let re=0;if(S){let $=!1;if(I!==null){let We=I.texture.format;$=We===Vh||We===kh||We===Gh}if($){let We=I.texture.type,Ze=We===ts||We===sr||We===ta||We===Qr||We===Oh||We===Fh,at=Se.getClearColor(),ct=Se.getClearAlpha(),_t=at.r,vt=at.g,lt=at.b;Ze?(g[0]=_t,g[1]=vt,g[2]=lt,g[3]=ct,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=_t,x[1]=vt,x[2]=lt,x[3]=ct,D.clearBufferiv(D.COLOR,0,x))}else re|=D.COLOR_BUFFER_BIT}F&&(re|=D.DEPTH_BUFFER_BIT),ee&&(re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",W,!1),j.dispose(),xe.dispose(),Ce.dispose(),M.dispose(),Y.dispose(),ce.dispose(),ft.dispose(),V.dispose(),Ye.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Et),oe.removeEventListener("sessionend",$t),k.stop()};function me(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=Le.autoReset,F=ue.enabled,ee=ue.autoUpdate,re=ue.needsUpdate,$=ue.type;Ge(),Le.autoReset=S,ue.enabled=F,ue.autoUpdate=ee,ue.needsUpdate=re,ue.type=$}function W(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ae(S){let F=S.target;F.removeEventListener("dispose",ae),fe(F)}function fe(S){pe(S),Ce.remove(S)}function pe(S){let F=Ce.get(S).programs;F!==void 0&&(F.forEach(function(ee){Ye.releaseProgram(ee)}),S.isShaderMaterial&&Ye.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,ee,re,$,We){F===null&&(F=mt);let Ze=$.isMesh&&$.matrixWorld.determinant()<0,at=gt(S,F,ee,re,$);Be.setMaterial(re,Ze);let ct=ee.index,_t=1;if(re.wireframe===!0){if(ct=se.getWireframeAttribute(ee),ct===void 0)return;_t=2}let vt=ee.drawRange,lt=ee.attributes.position,kt=vt.start*_t,nn=(vt.start+vt.count)*_t;We!==null&&(kt=Math.max(kt,We.start*_t),nn=Math.min(nn,(We.start+We.count)*_t)),ct!==null?(kt=Math.max(kt,0),nn=Math.min(nn,ct.count)):lt!=null&&(kt=Math.max(kt,0),nn=Math.min(nn,lt.count));let rn=nn-kt;if(rn<0||rn===1/0)return;ft.setup($,re,at,ee,ct);let qn,Zt=Ie;if(ct!==null&&(qn=ie.get(ct),Zt=nt,Zt.setIndex(qn)),$.isMesh)re.wireframe===!0?(Be.setLineWidth(re.wireframeLinewidth*Re()),Zt.setMode(D.LINES)):Zt.setMode(D.TRIANGLES);else if($.isLine){let ht=re.linewidth;ht===void 0&&(ht=1),Be.setLineWidth(ht*Re()),$.isLineSegments?Zt.setMode(D.LINES):$.isLineLoop?Zt.setMode(D.LINE_LOOP):Zt.setMode(D.LINE_STRIP)}else $.isPoints?Zt.setMode(D.POINTS):$.isSprite&&Zt.setMode(D.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Zt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Zt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ht=$._multiDrawStarts,Vi=$._multiDrawCounts,Kt=$._multiDrawCount,Ei=ct?ie.get(ct).bytesPerElement:1,Mr=Ce.get(re).currentProgram.getUniforms();for(let Kn=0;Kn<Kt;Kn++)Mr.setValue(D,"_gl_DrawID",Kn),Zt.render(ht[Kn]/Ei,Vi[Kn])}else if($.isInstancedMesh)Zt.renderInstances(kt,rn,$.count);else if(ee.isInstancedBufferGeometry){let ht=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Vi=Math.min(ee.instanceCount,ht);Zt.renderInstances(kt,rn,Vi)}else Zt.render(kt,rn)};function Ee(S,F,ee){S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=An,S.needsUpdate=!0,_e(S,F,ee),S.side=hi,S.needsUpdate=!0,_e(S,F,ee),S.side=un):_e(S,F,ee)}this.compile=function(S,F,ee=null){ee===null&&(ee=S),p=xe.get(ee),p.init(F),_.push(p),ee.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),S!==ee&&S.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let re=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let We=$.material;if(We)if(Array.isArray(We))for(let Ze=0;Ze<We.length;Ze++){let at=We[Ze];Ee(at,ee,$),re.add(at)}else Ee(We,ee,$),re.add(We)}),_.pop(),p=null,re},this.compileAsync=function(S,F,ee=null){let re=this.compile(S,F,ee);return new Promise($=>{function We(){if(re.forEach(function(Ze){Ce.get(Ze).currentProgram.isReady()&&re.delete(Ze)}),re.size===0){$(S);return}setTimeout(We,10)}de.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let Fe=null;function qe(S){Fe&&Fe(S)}function Et(){k.stop()}function $t(){k.start()}let k=new K0;k.setAnimationLoop(qe),typeof self<"u"&&k.setContext(self),this.setAnimationLoop=function(S){Fe=S,oe.setAnimationLoop(S),S===null?k.stop():k.start()},oe.addEventListener("sessionstart",Et),oe.addEventListener("sessionend",$t),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,I),p=xe.get(S,_.length),p.init(F),_.push(p),je.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ne.setFromProjectionMatrix(je),Ne=this.localClippingEnabled,he=K.init(this.clippingPlanes,Ne),m=j.get(S,E.length),m.init(),E.push(m),oe.enabled===!0&&oe.isPresenting===!0){let We=y.xr.getDepthSensingMesh();We!==null&&ye(We,F,-1/0,y.sortObjects)}ye(S,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,Z),ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ve&&Se.addToRenderList(m,S),this.info.render.frame++,he===!0&&K.beginShadows();let ee=p.state.shadowsArray;ue.render(ee,S,F),he===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,$=m.transmissive;if(p.setupLights(),F.isArrayCamera){let We=F.cameras;if($.length>0)for(let Ze=0,at=We.length;Ze<at;Ze++){let ct=We[Ze];R(re,$,S,ct)}ve&&Se.render(S);for(let Ze=0,at=We.length;Ze<at;Ze++){let ct=We[Ze];Te(m,S,ct,ct.viewport)}}else $.length>0&&R(re,$,S,F),ve&&Se.render(S),Te(m,S,F);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,F),ft.resetDefaultState(),T=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],he===!0&&K.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ye(S,F,ee,re){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)ee=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ne.intersectsSprite(S)){re&&et.setFromMatrixPosition(S.matrixWorld).applyMatrix4(je);let Ze=ce.update(S),at=S.material;at.visible&&m.push(S,Ze,at,ee,et.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ne.intersectsObject(S))){let Ze=ce.update(S),at=S.material;if(re&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),et.copy(S.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),et.copy(Ze.boundingSphere.center)),et.applyMatrix4(S.matrixWorld).applyMatrix4(je)),Array.isArray(at)){let ct=Ze.groups;for(let _t=0,vt=ct.length;_t<vt;_t++){let lt=ct[_t],kt=at[lt.materialIndex];kt&&kt.visible&&m.push(S,Ze,kt,ee,et.z,lt)}}else at.visible&&m.push(S,Ze,at,ee,et.z,null)}}let We=S.children;for(let Ze=0,at=We.length;Ze<at;Ze++)ye(We[Ze],F,ee,re)}function Te(S,F,ee,re){let $=S.opaque,We=S.transmissive,Ze=S.transparent;p.setupLightsView(ee),he===!0&&K.setGlobalState(y.clippingPlanes,ee),re&&Be.viewport(C.copy(re)),$.length>0&&q($,F,ee),We.length>0&&q(We,F,ee),Ze.length>0&&q(Ze,F,ee),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function R(S,F,ee,re){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Gn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Ri:ts,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let We=p.state.transmissionRenderTarget[re.id],Ze=re.viewport||C;We.setSize(Ze.z,Ze.w);let at=y.getRenderTarget();y.setRenderTarget(We),y.getClearColor(G),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),ve&&Se.render(ee);let ct=y.toneMapping;y.toneMapping=Ts;let _t=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),he===!0&&K.setGlobalState(y.clippingPlanes,re),q(S,ee,re),A.updateMultisampleRenderTarget(We),A.updateRenderTargetMipmap(We),de.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let lt=0,kt=F.length;lt<kt;lt++){let nn=F[lt],rn=nn.object,qn=nn.geometry,Zt=nn.material,ht=nn.group;if(Zt.side===un&&rn.layers.test(re.layers)){let Vi=Zt.side;Zt.side=An,Zt.needsUpdate=!0,te(rn,ee,re,qn,Zt,ht),Zt.side=Vi,Zt.needsUpdate=!0,vt=!0}}vt===!0&&(A.updateMultisampleRenderTarget(We),A.updateRenderTargetMipmap(We))}y.setRenderTarget(at),y.setClearColor(G,Q),_t!==void 0&&(re.viewport=_t),y.toneMapping=ct}function q(S,F,ee){let re=F.isScene===!0?F.overrideMaterial:null;for(let $=0,We=S.length;$<We;$++){let Ze=S[$],at=Ze.object,ct=Ze.geometry,_t=re===null?Ze.material:re,vt=Ze.group;at.layers.test(ee.layers)&&te(at,F,ee,ct,_t,vt)}}function te(S,F,ee,re,$,We){S.onBeforeRender(y,F,ee,re,$,We),S.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(y,F,ee,re,S,We),$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=An,$.needsUpdate=!0,y.renderBufferDirect(ee,F,re,$,S,We),$.side=hi,$.needsUpdate=!0,y.renderBufferDirect(ee,F,re,$,S,We),$.side=un):y.renderBufferDirect(ee,F,re,$,S,We),S.onAfterRender(y,F,ee,re,$,We)}function _e(S,F,ee){F.isScene!==!0&&(F=mt);let re=Ce.get(S),$=p.state.lights,We=p.state.shadowsArray,Ze=$.state.version,at=Ye.getParameters(S,$.state,We,F,ee),ct=Ye.getProgramCacheKey(at),_t=re.programs;re.environment=S.isMeshStandardMaterial?F.environment:null,re.fog=F.fog,re.envMap=(S.isMeshStandardMaterial?Y:M).get(S.envMap||re.environment),re.envMapRotation=re.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,_t===void 0&&(S.addEventListener("dispose",ae),_t=new Map,re.programs=_t);let vt=_t.get(ct);if(vt!==void 0){if(re.currentProgram===vt&&re.lightsStateVersion===Ze)return Qe(S,at),vt}else at.uniforms=Ye.getUniforms(S),S.onBeforeCompile(at,y),vt=Ye.acquireProgram(at,ct),_t.set(ct,vt),re.uniforms=at.uniforms;let lt=re.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(lt.clippingPlanes=K.uniform),Qe(S,at),re.needsLights=zt(S),re.lightsStateVersion=Ze,re.needsLights&&(lt.ambientLightColor.value=$.state.ambient,lt.lightProbe.value=$.state.probe,lt.directionalLights.value=$.state.directional,lt.directionalLightShadows.value=$.state.directionalShadow,lt.spotLights.value=$.state.spot,lt.spotLightShadows.value=$.state.spotShadow,lt.rectAreaLights.value=$.state.rectArea,lt.ltc_1.value=$.state.rectAreaLTC1,lt.ltc_2.value=$.state.rectAreaLTC2,lt.pointLights.value=$.state.point,lt.pointLightShadows.value=$.state.pointShadow,lt.hemisphereLights.value=$.state.hemi,lt.directionalShadowMap.value=$.state.directionalShadowMap,lt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,lt.spotShadowMap.value=$.state.spotShadowMap,lt.spotLightMatrix.value=$.state.spotLightMatrix,lt.spotLightMap.value=$.state.spotLightMap,lt.pointShadowMap.value=$.state.pointShadowMap,lt.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=vt,re.uniformsList=null,vt}function De(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=$r.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Qe(S,F){let ee=Ce.get(S);ee.outputColorSpace=F.outputColorSpace,ee.batching=F.batching,ee.batchingColor=F.batchingColor,ee.instancing=F.instancing,ee.instancingColor=F.instancingColor,ee.instancingMorph=F.instancingMorph,ee.skinning=F.skinning,ee.morphTargets=F.morphTargets,ee.morphNormals=F.morphNormals,ee.morphColors=F.morphColors,ee.morphTargetsCount=F.morphTargetsCount,ee.numClippingPlanes=F.numClippingPlanes,ee.numIntersection=F.numClipIntersection,ee.vertexAlphas=F.vertexAlphas,ee.vertexTangents=F.vertexTangents,ee.toneMapping=F.toneMapping}function gt(S,F,ee,re,$){F.isScene!==!0&&(F=mt),A.resetTextureUnits();let We=F.fog,Ze=re.isMeshStandardMaterial?F.environment:null,at=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Bn,ct=(re.isMeshStandardMaterial?Y:M).get(re.envMap||Ze),_t=re.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,vt=!!ee.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),lt=!!ee.morphAttributes.position,kt=!!ee.morphAttributes.normal,nn=!!ee.morphAttributes.color,rn=Ts;re.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(rn=y.toneMapping);let qn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Zt=qn!==void 0?qn.length:0,ht=Ce.get(re),Vi=p.state.lights;if(he===!0&&(Ne===!0||S!==v)){let ai=S===v&&re.id===T;K.setState(re,S,ai)}let Kt=!1;re.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Vi.state.version||ht.outputColorSpace!==at||$.isBatchedMesh&&ht.batching===!1||!$.isBatchedMesh&&ht.batching===!0||$.isBatchedMesh&&ht.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ht.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ht.instancing===!1||!$.isInstancedMesh&&ht.instancing===!0||$.isSkinnedMesh&&ht.skinning===!1||!$.isSkinnedMesh&&ht.skinning===!0||$.isInstancedMesh&&ht.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ht.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ht.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ht.instancingMorph===!1&&$.morphTexture!==null||ht.envMap!==ct||re.fog===!0&&ht.fog!==We||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==K.numPlanes||ht.numIntersection!==K.numIntersection)||ht.vertexAlphas!==_t||ht.vertexTangents!==vt||ht.morphTargets!==lt||ht.morphNormals!==kt||ht.morphColors!==nn||ht.toneMapping!==rn||ht.morphTargetsCount!==Zt)&&(Kt=!0):(Kt=!0,ht.__version=re.version);let Ei=ht.currentProgram;Kt===!0&&(Ei=_e(re,F,$));let Mr=!1,Kn=!1,Lo=!1,on=Ei.getUniforms(),Ci=ht.uniforms;if(Be.useProgram(Ei.program)&&(Mr=!0,Kn=!0,Lo=!0),re.id!==T&&(T=re.id,Kn=!0),Mr||v!==S){Be.buffers.depth.getReversed()?(ge.copy(S.projectionMatrix),Ug(ge),Ng(ge),on.setValue(D,"projectionMatrix",ge)):on.setValue(D,"projectionMatrix",S.projectionMatrix),on.setValue(D,"viewMatrix",S.matrixWorldInverse);let fs=on.map.cameraPosition;fs!==void 0&&fs.setValue(D,st.setFromMatrixPosition(S.matrixWorld)),ze.logarithmicDepthBuffer&&on.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&on.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Kn=!0,Lo=!0)}if($.isSkinnedMesh){on.setOptional(D,$,"bindMatrix"),on.setOptional(D,$,"bindMatrixInverse");let ai=$.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),on.setValue(D,"boneTexture",ai.boneTexture,A))}$.isBatchedMesh&&(on.setOptional(D,$,"batchingTexture"),on.setValue(D,"batchingTexture",$._matricesTexture,A),on.setOptional(D,$,"batchingIdTexture"),on.setValue(D,"batchingIdTexture",$._indirectTexture,A),on.setOptional(D,$,"batchingColorTexture"),$._colorsTexture!==null&&on.setValue(D,"batchingColorTexture",$._colorsTexture,A));let Do=ee.morphAttributes;if((Do.position!==void 0||Do.normal!==void 0||Do.color!==void 0)&&Ve.update($,ee,Ei),(Kn||ht.receiveShadow!==$.receiveShadow)&&(ht.receiveShadow=$.receiveShadow,on.setValue(D,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Ci.envMap.value=ct,Ci.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&F.environment!==null&&(Ci.envMapIntensity.value=F.environmentIntensity),Kn&&(on.setValue(D,"toneMappingExposure",y.toneMappingExposure),ht.needsLights&&Tt(Ci,Lo),We&&re.fog===!0&&He.refreshFogUniforms(Ci,We),He.refreshMaterialUniforms(Ci,re,N,J,p.state.transmissionRenderTarget[S.id]),$r.upload(D,De(ht),Ci,A)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&($r.upload(D,De(ht),Ci,A),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&on.setValue(D,"center",$.center),on.setValue(D,"modelViewMatrix",$.modelViewMatrix),on.setValue(D,"normalMatrix",$.normalMatrix),on.setValue(D,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let ai=re.uniformsGroups;for(let fs=0,ps=ai.length;fs<ps;fs++){let nf=ai[fs];V.update(nf,Ei),V.bind(nf,Ei)}}return Ei}function Tt(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function zt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,F,ee){Ce.get(S.texture).__webglTexture=F,Ce.get(S.depthTexture).__webglTexture=ee;let re=Ce.get(S);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ee===void 0,re.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let ee=Ce.get(S);ee.__webglFramebuffer=F,ee.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,ee=0){I=S,w=F,b=ee;let re=!0,$=null,We=!1,Ze=!1;if(S){let ct=Ce.get(S);if(ct.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(D.FRAMEBUFFER,null),re=!1;else if(ct.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(ct.__hasExternalTextures)A.rebindTextures(S,Ce.get(S.texture).__webglTexture,Ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let lt=S.depthTexture;if(ct.__boundDepthTexture!==lt){if(lt!==null&&Ce.has(lt)&&(S.width!==lt.image.width||S.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Ze=!0);let vt=Ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(vt[F])?$=vt[F][ee]:$=vt[F],We=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?$=Ce.get(S).__webglMultisampledFramebuffer:Array.isArray(vt)?$=vt[ee]:$=vt,C.copy(S.viewport),U.copy(S.scissor),z=S.scissorTest}else C.copy(le).multiplyScalar(N).floor(),U.copy(be).multiplyScalar(N).floor(),z=ke;if(Be.bindFramebuffer(D.FRAMEBUFFER,$)&&re&&Be.drawBuffers(S,$),Be.viewport(C),Be.scissor(U),Be.setScissorTest(z),We){let ct=Ce.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct.__webglTexture,ee)}else if(Ze){let ct=Ce.get(S.texture),_t=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.__webglTexture,ee||0,_t)}T=-1},this.readRenderTargetPixels=function(S,F,ee,re,$,We,Ze){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ze!==void 0&&(at=at[Ze]),at){Be.bindFramebuffer(D.FRAMEBUFFER,at);try{let ct=S.texture,_t=ct.format,vt=ct.type;if(!ze.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-re&&ee>=0&&ee<=S.height-$&&D.readPixels(F,ee,re,$,it.convert(_t),it.convert(vt),We)}finally{let ct=I!==null?Ce.get(I).__webglFramebuffer:null;Be.bindFramebuffer(D.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(S,F,ee,re,$,We,Ze){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ze!==void 0&&(at=at[Ze]),at){let ct=S.texture,_t=ct.format,vt=ct.type;if(!ze.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-re&&ee>=0&&ee<=S.height-$){Be.bindFramebuffer(D.FRAMEBUFFER,at);let lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,We.byteLength,D.STREAM_READ),D.readPixels(F,ee,re,$,it.convert(_t),it.convert(vt),0);let kt=I!==null?Ce.get(I).__webglFramebuffer:null;Be.bindFramebuffer(D.FRAMEBUFFER,kt);let nn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hg(D,nn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,We),D.deleteBuffer(lt),D.deleteSync(nn),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,ee=0){S.isTexture!==!0&&(Xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let re=Math.pow(2,-ee),$=Math.floor(S.image.width*re),We=Math.floor(S.image.height*re),Ze=F!==null?F.x:0,at=F!==null?F.y:0;A.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,ee,0,0,Ze,at,$,We),Be.unbindTexture()},this.copyTextureToTexture=function(S,F,ee=null,re=null,$=0){S.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,S=arguments[1],F=arguments[2],$=arguments[3]||0,ee=null);let We,Ze,at,ct,_t,vt,lt,kt,nn,rn=S.isCompressedTexture?S.mipmaps[$]:S.image;ee!==null?(We=ee.max.x-ee.min.x,Ze=ee.max.y-ee.min.y,at=ee.isBox3?ee.max.z-ee.min.z:1,ct=ee.min.x,_t=ee.min.y,vt=ee.isBox3?ee.min.z:0):(We=rn.width,Ze=rn.height,at=rn.depth||1,ct=0,_t=0,vt=0),re!==null?(lt=re.x,kt=re.y,nn=re.z):(lt=0,kt=0,nn=0);let qn=it.convert(F.format),Zt=it.convert(F.type),ht;F.isData3DTexture?(A.setTexture3D(F,0),ht=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),ht=D.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),ht=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Vi=D.getParameter(D.UNPACK_ROW_LENGTH),Kt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ei=D.getParameter(D.UNPACK_SKIP_PIXELS),Mr=D.getParameter(D.UNPACK_SKIP_ROWS),Kn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,rn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ct),D.pixelStorei(D.UNPACK_SKIP_ROWS,_t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,vt);let Lo=S.isDataArrayTexture||S.isData3DTexture,on=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ci=Ce.get(S),Do=Ce.get(F),ai=Ce.get(Ci.__renderTarget),fs=Ce.get(Do.__renderTarget);Be.bindFramebuffer(D.READ_FRAMEBUFFER,ai.__webglFramebuffer),Be.bindFramebuffer(D.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let ps=0;ps<at;ps++)Lo&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(S).__webglTexture,$,vt+ps),S.isDepthTexture?(on&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(F).__webglTexture,$,nn+ps),D.blitFramebuffer(ct,_t,We,Ze,lt,kt,We,Ze,D.DEPTH_BUFFER_BIT,D.NEAREST)):on?D.copyTexSubImage3D(ht,$,lt,kt,nn+ps,ct,_t,We,Ze):D.copyTexSubImage2D(ht,$,lt,kt,nn+ps,ct,_t,We,Ze);Be.bindFramebuffer(D.READ_FRAMEBUFFER,null),Be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else on?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(ht,$,lt,kt,nn,We,Ze,at,qn,Zt,rn.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(ht,$,lt,kt,nn,We,Ze,at,qn,rn.data):D.texSubImage3D(ht,$,lt,kt,nn,We,Ze,at,qn,Zt,rn):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,$,lt,kt,We,Ze,qn,Zt,rn.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,$,lt,kt,rn.width,rn.height,qn,rn.data):D.texSubImage2D(D.TEXTURE_2D,$,lt,kt,We,Ze,qn,Zt,rn);D.pixelStorei(D.UNPACK_ROW_LENGTH,Vi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Kt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ei),D.pixelStorei(D.UNPACK_SKIP_ROWS,Mr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Kn),$===0&&F.generateMipmaps&&D.generateMipmap(ht),Be.unbindTexture()},this.copyTextureToTexture3D=function(S,F,ee=null,re=null,$=0){return S.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,re=arguments[1]||null,S=arguments[2],F=arguments[3],$=arguments[4]||0),Xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,ee,re,$)},this.initRenderTarget=function(S){Ce.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Be.unbindTexture()},this.resetState=function(){w=0,b=0,I=null,Be.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Rc=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ac=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wu,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new H,or=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ao=class extends $n{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,Oo=new H,Fr=new H,zr=new H,Gr=new Me,Fo=new Me,np=new ut,ec=new H,zo=new H,tc=new H,r0=new Me,Ql=new Me,o0=new Me,ra=class extends Vt{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new en;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oo(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new or(n,3,0,!1)),Or.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Or,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-zr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;nc(ec.set(-.5,-.5,0),zr,o,Fr,i,r),nc(zo.set(.5,-.5,0),zr,o,Fr,i,r),nc(tc.set(.5,.5,0),zr,o,Fr,i,r),r0.set(0,0),Ql.set(1,0),o0.set(1,1);let a=e.ray.intersectTriangle(ec,zo,tc,!1,Oo);if(a===null&&(nc(zo.set(-.5,.5,0),zr,o,Fr,i,r),Ql.set(0,1),a=e.ray.intersectTriangle(ec,tc,zo,!1,Oo),a===null))return;let c=e.ray.origin.distanceTo(Oo);c<e.near||c>e.far||t.push({distance:c,point:Oo.clone(),uv:vs.getInterpolation(Oo,ec,zo,tc,r0,Ql,o0,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function nc(s,e,t,n,i,r){Gr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fo.x=r*Gr.x-i*Gr.y,Fo.y=i*Gr.x+r*Gr.y):Fo.copy(Gr),s.copy(e),s.x+=Fo.x,s.y+=Fo.y,s.applyMatrix4(np)}var a0=new H,c0=new jt,l0=new jt,CE=new H,u0=new ut,ic=new H,eu=new ei,h0=new ut,tu=new rr,Cc=class extends O{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ic),this.boundingBox.expandByPoint(ic)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ic),this.boundingSphere.expandByPoint(ic)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eu.copy(this.boundingSphere),eu.applyMatrix4(i),e.ray.intersectsSphere(eu)!==!1&&(h0.copy(i).invert(),tu.copy(e.ray).applyMatrix4(h0),!(this.boundingBox!==null&&tu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new jt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;c0.fromBufferAttribute(i.attributes.skinIndex,e),l0.fromBufferAttribute(i.attributes.skinWeight,e),a0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=l0.getComponent(r);if(o!==0){let a=c0.getComponent(r);u0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(CE.copy(a0).applyMatrix4(u0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},oa=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pc=class extends Cn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Nn,u=Nn,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d0=new ut,PE=new ut,Ic=class s{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:PE;d0.multiplyMatrices(a,t[r]),d0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pc(t,e,e,li,bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new oa),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ar=class extends Gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new ut,f0=new ut,sc=[],p0=new Yn,IE=new ut,Go=new O,ko=new ei,co=class extends O{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,IE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),p0.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(p0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),ko.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,kr),f0.multiplyMatrices(n,kr),Go.matrixWorld=f0,Go.raycast(e,sc);for(let o=0,a=sc.length;o<a;o++){let c=sc[o];c.instanceId=r,c.object=this,t.push(c)}sc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pc(new Float32Array(i*this.count),i,this.count,zh,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var aa=class extends $n{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lc=new H,Dc=new H,m0=new ut,Vo=new rr,rc=new ei,nu=new H,g0=new H,lo=class extends Vt{constructor(e=new en,t=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lc.fromBufferAttribute(t,i-1),Dc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lc.distanceTo(Dc);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(i),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;m0.copy(i).invert(),Vo.copy(e.ray).applyMatrix4(m0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),E=u.getX(x+1),_=oc(this,e,Vo,c,p,E);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=oc(this,e,Vo,c,x,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=oc(this,e,Vo,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=oc(this,e,Vo,c,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Lc.fromBufferAttribute(o,i),Dc.fromBufferAttribute(o,r),t.distanceSqToSegment(Lc,Dc,nu,g0)>n)return;nu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(nu);if(!(c<e.near||c>e.far))return{distance:c,point:g0.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var x0=new H,y0=new H,Hc=class extends lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)x0.fromBufferAttribute(t,i),y0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+x0.distanceTo(y0);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Uc=class extends lo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hi=class extends $n{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_0=new ut,ah=new rr,ac=new ei,cc=new H,ns=class extends Vt{constructor(e=new en,t=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;_0.copy(i).invert(),ah.copy(e.ray).applyMatrix4(_0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);cc.fromBufferAttribute(h,m),E0(cc,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)cc.fromBufferAttribute(h,g),E0(cc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function E0(s,e,t,n,i,r,o){let a=ah.distanceSqToPoint(s);if(a<t){let c=new H;ah.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yn=class extends Cn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Me:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,i=[],r=[],o=[],a=new H,c=new ut;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(En(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(En(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ca=class extends fi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends ca{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var lc=new H,iu=new qh,su=new qh,ru=new qh,la=class extends fi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(lc.subVectors(i[0],i[1]).add(i[0]),l=lc);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(lc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=lc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),iu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),su.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),ru.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),su.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ru.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(iu.calc(c),su.calc(c),ru.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v0(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function LE(s,e){let t=1-s;return t*t*e}function DE(s,e){return 2*(1-s)*s*e}function HE(s,e){return s*s*e}function Ko(s,e,t,n){return LE(s,e)+DE(s,t)+HE(s,n)}function UE(s,e){let t=1-s;return t*t*t*e}function NE(s,e){let t=1-s;return 3*t*t*s*e}function BE(s,e){return 3*(1-s)*s*s*e}function OE(s,e){return s*s*s*e}function Jo(s,e,t,n,i){return UE(s,e)+NE(s,t)+BE(s,n)+OE(s,i)}var Nc=class extends fi{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,r.x,o.x,a.x),Jo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lh=class extends fi{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,r.x,o.x,a.x),Jo(e,i.y,r.y,o.y,a.y),Jo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bc=class extends fi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends fi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends fi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,i.x,r.x,o.x),Ko(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends fi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,i.x,r.x,o.x),Ko(e,i.y,r.y,o.y),Ko(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(v0(a,c.x,l.x,u.x,h.x),v0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:la,CubicBezierCurve:Nc,CubicBezierCurve3:lh,EllipseCurve:ca,LineCurve:Bc,LineCurve3:uh,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:hh,SplineCurve:Fc}),fh=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new dh[i.type]().fromJSON(i))}return this}},pi=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bc(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Oc(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Nc(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new ca(e,t,n,i,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class s extends en{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=En(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new H,d=new Me,f=new H,g=new H,x=new H,m=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let E=0;E<=t;E++){let _=n+E*u*i,y=Math.sin(_),P=Math.cos(_);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*P,o.push(h.x,h.y,h.z),d.x=E/t,d.y=w/(e.length-1),a.push(d.x,d.y);let b=c[3*w+0]*y,I=c[3*w+1],T=c[3*w+0]*P;l.push(b,I,T)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let y=_+E*e.length,P=y,w=y+e.length,b=y+e.length+1,I=y+1;r.push(P,w,I),r.push(b,I,w)}this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("uv",new It(a,2)),this.setAttribute("normal",new It(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var mi=class s extends en{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,u=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ae=class s extends en{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function E(){let y=new H,P=new H,w=0,b=(t-e)/n;for(let I=0;I<=r;I++){let T=[],v=I/r,C=v*(t-e)+e;for(let U=0;U<=i;U++){let z=U/i,G=z*c+a,Q=Math.sin(G),B=Math.cos(G);P.x=C*Q,P.y=-v*n+m,P.z=C*B,h.push(P.x,P.y,P.z),y.set(Q,b,B).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-v),T.push(g++)}x.push(T)}for(let I=0;I<i;I++)for(let T=0;T<r;T++){let v=x[T][I],C=x[T+1][I],U=x[T+1][I+1],z=x[T][I+1];(e>0||T!==0)&&(u.push(v,C,z),w+=3),(t>0||T!==r-1)&&(u.push(C,U,z),w+=3)}l.addGroup(p,w,0),p+=w}function _(y){let P=g,w=new Me,b=new H,I=0,T=y===!0?e:t,v=y===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let C=g;for(let U=0;U<=i;U++){let G=U/i*c+a,Q=Math.cos(G),B=Math.sin(G);b.x=T*B,b.y=m*v,b.z=T*Q,h.push(b.x,b.y,b.z),d.push(0,v,0),w.x=Q*.5+.5,w.y=B*.5*v+.5,f.push(w.x,w.y),g++}for(let U=0;U<i;U++){let z=P+U,G=C+U;y===!0?u.push(G,G+1,z):u.push(G+1,G,z),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wt=class s extends Ae{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ph=class s extends en{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new H,y=new H,P=new H;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],y),f(t[w+2],P),c(_,y,P,E)}function c(E,_,y,P){let w=P+1,b=[];for(let I=0;I<=w;I++){b[I]=[];let T=E.clone().lerp(y,I/w),v=_.clone().lerp(y,I/w),C=w-I;for(let U=0;U<=C;U++)U===0&&I===w?b[I][U]=T:b[I][U]=T.clone().lerp(v,U/C)}for(let I=0;I<w;I++)for(let T=0;T<2*(w-I)-1;T++){let v=Math.floor(T/2);T%2===0?(d(b[I][v+1]),d(b[I+1][v]),d(b[I][v])):(d(b[I][v+1]),d(b[I+1][v+1]),d(b[I+1][v]))}}function l(E){let _=new H;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(E),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let E=new H;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let y=m(E)/2/Math.PI+.5,P=p(E)/Math.PI+.5;o.push(y,1-P)}g(),h()}function h(){for(let E=0;E<o.length;E+=6){let _=o[E+0],y=o[E+2],P=o[E+4],w=Math.max(_,y,P),b=Math.min(_,y,P);w>.9&&b<.1&&(_<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),P<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,_){let y=E*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let E=new H,_=new H,y=new H,P=new H,w=new Me,b=new Me,I=new Me;for(let T=0,v=0;T<r.length;T+=9,v+=6){E.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),w.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),P.copy(E).add(_).add(y).divideScalar(3);let C=m(P);x(w,v+0,E,C),x(b,v+2,_,C),x(I,v+4,y,C)}}function x(E,_,y,P){P<0&&E.x===1&&(o[_]=E.x-1),y.x===0&&y.z===0&&(o[_]=P/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Ut=class extends pi{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new pi().fromJSON(i))}return this}},FE={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ip(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,f;if(n&&(r=WE(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return ua(r,o,t,a,c,f,0),o}};function ip(s,e,t,n,i){let r,o;if(i===tv(s,e,t,n)>0)for(r=e;r<t;r+=n)o=M0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=M0(r,s[r],s[r+1],o);return o&&Kc(o,o.next)&&(da(o),o=o.next),o}function cr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Kc(t,t.next)||hn(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(s,e,t,n,i,r,o){if(!s)return;!o&&r&&$E(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?GE(s,n,i,r):zE(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),da(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=kE(cr(s),e,t),ua(s,e,t,n,i,r,2)):o===2&&VE(s,e,t,n,i,r):ua(cr(s),e,t,n,i,r,1);break}}}function zE(s){let e=s.prev,t=s,n=s.next;if(hn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Xr(i,a,r,c,o,l,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function GE(s,e,t,n){let i=s.prev,r=s,o=s.next;if(hn(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,x=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=mh(f,g,e,t,n),E=mh(x,m,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Xr(a,u,c,h,l,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Xr(a,u,c,h,l,d,y.x,y.y)&&hn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Xr(a,u,c,h,l,d,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Xr(a,u,c,h,l,d,y.x,y.y)&&hn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function kE(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Kc(i,r)&&sp(i,n,n.next,r)&&ha(i,r)&&ha(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),da(n),da(n.next),n=s=r),n=n.next}while(n!==s);return cr(n)}function VE(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&JE(o,a)){let c=rp(o,a);o=cr(o,o.next),c=cr(c,c.next),ua(o,e,t,n,i,r,0),ua(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function WE(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=ip(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(KE(l));for(i.sort(XE),r=0;r<i.length;r++)t=qE(i[r],t);return t}function XE(s,e){return s.x-e.x}function qE(s,e){let t=jE(s,e);if(!t)return e;let n=rp(t,s);return cr(n,n.next),cr(t,t.next)}function jE(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Xr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ha(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&YE(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function YE(s,e){return hn(s.prev,s,e.prev)<0&&hn(e.next,s,s.next)<0}function $E(s,e,t,n){let i=s;do i.z===0&&(i.z=mh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ZE(i)}function ZE(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function mh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function KE(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function JE(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!QE(s,e)&&(ha(s,e)&&ha(e,s)&&ev(s,e)&&(hn(s.prev,s,e.prev)||hn(s,e.prev,e))||Kc(s,e)&&hn(s.prev,s,s.next)>0&&hn(e.prev,e,e.next)>0)}function hn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Kc(s,e){return s.x===e.x&&s.y===e.y}function sp(s,e,t,n){let i=hc(hn(s,e,t)),r=hc(hn(s,e,n)),o=hc(hn(t,n,s)),a=hc(hn(t,n,e));return!!(i!==r&&o!==a||i===0&&uc(s,t,e)||r===0&&uc(s,n,e)||o===0&&uc(t,s,n)||a===0&&uc(t,e,n))}function uc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function hc(s){return s>0?1:s<0?-1:0}function QE(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ha(s,e){return hn(s.prev,s,s.next)<0?hn(s,e,s.next)>=0&&hn(s,s.prev,e)>=0:hn(s,e,s.prev)<0||hn(s,s.next,e)<0}function ev(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function rp(s,e){let t=new gh(s.i,s.x,s.y),n=new gh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function M0(s,e,t,n){let i=new gh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function da(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ss=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];T0(e),S0(n,e);let o=e.length;t.forEach(T0);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,S0(n,t[c]);let a=FE.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function T0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function S0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var an=class s extends en{constructor(e=new Ut([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new It(i,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:nv,_,y=!1,P,w,b,I;p&&(_=p.getSpacedPoints(u),y=!0,d=!1,P=p.computeFrenetFrames(u,!1),w=new H,b=new H,I=new H),d||(m=0,f=0,g=0,x=0);let T=a.extractPoints(l),v=T.shape,C=T.holes;if(!Ss.isClockWise(v)){v=v.reverse();for(let ve=0,Re=C.length;ve<Re;ve++){let D=C[ve];Ss.isClockWise(D)&&(C[ve]=D.reverse())}}let z=Ss.triangulateShape(v,C),G=v;for(let ve=0,Re=C.length;ve<Re;ve++){let D=C[ve];v=v.concat(D)}function Q(ve,Re,D){return Re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(Re,D)}let B=v.length,J=z.length;function N(ve,Re,D){let Xe,de,ze,Be=ve.x-Re.x,Le=ve.y-Re.y,Ce=D.x-ve.x,A=D.y-ve.y,M=Be*Be+Le*Le,Y=Be*A-Le*Ce;if(Math.abs(Y)>Number.EPSILON){let ie=Math.sqrt(M),se=Math.sqrt(Ce*Ce+A*A),ce=Re.x-Le/ie,Ye=Re.y+Be/ie,He=D.x-A/se,j=D.y+Ce/se,xe=((He-ce)*A-(j-Ye)*Ce)/(Be*A-Le*Ce);Xe=ce+Be*xe-ve.x,de=Ye+Le*xe-ve.y;let K=Xe*Xe+de*de;if(K<=2)return new Me(Xe,de);ze=Math.sqrt(K/2)}else{let ie=!1;Be>Number.EPSILON?Ce>Number.EPSILON&&(ie=!0):Be<-Number.EPSILON?Ce<-Number.EPSILON&&(ie=!0):Math.sign(Le)===Math.sign(A)&&(ie=!0),ie?(Xe=-Le,de=Be,ze=Math.sqrt(M)):(Xe=Be,de=Le,ze=Math.sqrt(M/2))}return new Me(Xe/ze,de/ze)}let X=[];for(let ve=0,Re=G.length,D=Re-1,Xe=ve+1;ve<Re;ve++,D++,Xe++)D===Re&&(D=0),Xe===Re&&(Xe=0),X[ve]=N(G[ve],G[D],G[Xe]);let Z=[],le,be=X.concat();for(let ve=0,Re=C.length;ve<Re;ve++){let D=C[ve];le=[];for(let Xe=0,de=D.length,ze=de-1,Be=Xe+1;Xe<de;Xe++,ze++,Be++)ze===de&&(ze=0),Be===de&&(Be=0),le[Xe]=N(D[Xe],D[ze],D[Be]);Z.push(le),be=be.concat(le)}for(let ve=0;ve<m;ve++){let Re=ve/m,D=f*Math.cos(Re*Math.PI/2),Xe=g*Math.sin(Re*Math.PI/2)+x;for(let de=0,ze=G.length;de<ze;de++){let Be=Q(G[de],X[de],Xe);ge(Be.x,Be.y,-D)}for(let de=0,ze=C.length;de<ze;de++){let Be=C[de];le=Z[de];for(let Le=0,Ce=Be.length;Le<Ce;Le++){let A=Q(Be[Le],le[Le],Xe);ge(A.x,A.y,-D)}}}let ke=g+x;for(let ve=0;ve<B;ve++){let Re=d?Q(v[ve],be[ve],ke):v[ve];y?(b.copy(P.normals[0]).multiplyScalar(Re.x),w.copy(P.binormals[0]).multiplyScalar(Re.y),I.copy(_[0]).add(b).add(w),ge(I.x,I.y,I.z)):ge(Re.x,Re.y,0)}for(let ve=1;ve<=u;ve++)for(let Re=0;Re<B;Re++){let D=d?Q(v[Re],be[Re],ke):v[Re];y?(b.copy(P.normals[ve]).multiplyScalar(D.x),w.copy(P.binormals[ve]).multiplyScalar(D.y),I.copy(_[ve]).add(b).add(w),ge(I.x,I.y,I.z)):ge(D.x,D.y,h/u*ve)}for(let ve=m-1;ve>=0;ve--){let Re=ve/m,D=f*Math.cos(Re*Math.PI/2),Xe=g*Math.sin(Re*Math.PI/2)+x;for(let de=0,ze=G.length;de<ze;de++){let Be=Q(G[de],X[de],Xe);ge(Be.x,Be.y,h+D)}for(let de=0,ze=C.length;de<ze;de++){let Be=C[de];le=Z[de];for(let Le=0,Ce=Be.length;Le<Ce;Le++){let A=Q(Be[Le],le[Le],Xe);y?ge(A.x,A.y+_[u-1].y,_[u-1].x+D):ge(A.x,A.y,h+D)}}}ne(),he();function ne(){let ve=i.length/3;if(d){let Re=0,D=B*Re;for(let Xe=0;Xe<J;Xe++){let de=z[Xe];je(de[2]+D,de[1]+D,de[0]+D)}Re=u+m*2,D=B*Re;for(let Xe=0;Xe<J;Xe++){let de=z[Xe];je(de[0]+D,de[1]+D,de[2]+D)}}else{for(let Re=0;Re<J;Re++){let D=z[Re];je(D[2],D[1],D[0])}for(let Re=0;Re<J;Re++){let D=z[Re];je(D[0]+B*u,D[1]+B*u,D[2]+B*u)}}n.addGroup(ve,i.length/3-ve,0)}function he(){let ve=i.length/3,Re=0;Ne(G,Re),Re+=G.length;for(let D=0,Xe=C.length;D<Xe;D++){let de=C[D];Ne(de,Re),Re+=de.length}n.addGroup(ve,i.length/3-ve,1)}function Ne(ve,Re){let D=ve.length;for(;--D>=0;){let Xe=D,de=D-1;de<0&&(de=ve.length-1);for(let ze=0,Be=u+m*2;ze<Be;ze++){let Le=B*ze,Ce=B*(ze+1),A=Re+Xe+Le,M=Re+de+Le,Y=Re+de+Ce,ie=Re+Xe+Ce;st(A,M,Y,ie)}}}function ge(ve,Re,D){c.push(ve),c.push(Re),c.push(D)}function je(ve,Re,D){et(ve),et(Re),et(D);let Xe=i.length/3,de=E.generateTopUV(n,i,Xe-3,Xe-2,Xe-1);mt(de[0]),mt(de[1]),mt(de[2])}function st(ve,Re,D,Xe){et(ve),et(Re),et(Xe),et(Re),et(D),et(Xe);let de=i.length/3,ze=E.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);mt(ze[0]),mt(ze[1]),mt(ze[3]),mt(ze[1]),mt(ze[2]),mt(ze[3])}function et(ve){i.push(c[ve*3+0]),i.push(c[ve*3+1]),i.push(c[ve*3+2])}function mt(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return iv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new dh[i.type]().fromJSON(i)),new s(n,e.options)}},nv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Me(r,o),new Me(a,c),new Me(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-h),new Me(d,1-g),new Me(x,1-p)]:[new Me(a,1-c),new Me(u,1-h),new Me(f,1-g),new Me(m,1-p)]}};function iv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zc=class s extends ph{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var bn=class s extends en{constructor(e=new Ut([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new It(i,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(o,2));function l(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Ss.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];Ss.isClockWise(E)===!0&&(g[m]=E.reverse())}let x=Ss.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=x.length;m<p;m++){let E=x[m],_=E[0]+h,y=E[1]+h,P=E[2]+h;n.push(_,y,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function sv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ue=class s extends en{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new H,d=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let E=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let P=0;P<=t;P++){let w=P/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+y,1-_),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=u[p][E+1],y=u[p][E],P=u[p+1][E],w=u[p+1][E+1];(p!==0||o>0)&&f.push(_,y,w),(p!==n-1||c<Math.PI)&&f.push(y,P,w)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lt=class s extends en{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new H,h=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gc=class extends Mn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Pe=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=X0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ti=class extends Pe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function dc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function rv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ov(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function b0(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function op(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Rs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends Rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:r=e,a=2*t-n;break;case hf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uf:o=e,c=2*n-t;break;case hf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[u+P]+E*o[l+P]+_*o[c+P]+y*o[h+P];return r}},yh=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},_h=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&rv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=no;var As=class extends gi{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=to;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends gi{};kc.prototype.ValueTypeName="color";var is=class extends gi{};is.prototype.ValueTypeName="number";var Eh=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ss=class extends gi{InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends gi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=to;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends gi{};rs.prototype.ValueTypeName="vector";var Vc=class{constructor(e="",t=-1,n=[],i=og){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(cv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(gi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=ov(c);c=b0(c,1,u),l=b0(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];op(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let E=0;E!==d[g].morphTargets.length;++E){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new is(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(rs,f+".position",d,"pos",i),n(ss,f+".quaternion",d,"rot",i),n(rs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function av(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return kc;case"quaternion":return ss;case"bool":case"boolean":return As;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function cv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=av(s.type);if(s.times===void 0){let t=[],n=[];op(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ms={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},vh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},lv=new vh,os=class{constructor(e){this.manager=e!==void 0?e:lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},fa=class extends os{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ms.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:i});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=$i[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){E();function E(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,b=u.length;w<b;w++){let I=u[w];I.onProgress&&I.onProgress(P)}p.enqueue(y),E()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ms.add(e,l);let u=$i[e];delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),l;delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Th=class extends os{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ms.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=na("img");function c(){u(),Ms.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var uo=class extends os{constructor(e){super(e)}load(e,t,n,i){let r=new Cn,o=new Th(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ho=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ni=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ou=new ut,w0=new H,R0=new H,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;w0.setFromMatrixPosition(e.matrixWorld),t.position.copy(w0),R0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(R0),t.updateMatrixWorld(),ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends pa{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=io*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},kn=class extends ho{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},A0=new ut,Wo=new H,au=new H,bh=class extends pa{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wo),au.copy(n.position),au.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(au),n.updateMatrixWorld(),i.makeTranslation(-Wo.x,-Wo.y,-Wo.z),A0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(A0)}},cn=class extends ho{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wh=class extends pa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wc=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ps=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xc=class extends os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ms.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ms.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ms.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ms.add(e,c),r.manager.itemStart(e)}};var fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=C0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=C0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function C0(){return performance.now()}var jh="\\[\\]\\.:\\/",uv=new RegExp("["+jh+"]","g"),Yh="[^"+jh+"]",hv="[^"+jh.replace("\\.","")+"]",dv=/((?:WC+[\/:])*)/.source.replace("WC",Yh),fv=/(WCOD+)?/.source.replace("WCOD",hv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),gv=new RegExp("^"+dv+fv+pv+mv+"$"),xv=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let i=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Rh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UT=new Float32Array(1);var P0=new ut,qc=class{constructor(e,t,n=0,i=1/0){this.ray=new rr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return P0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P0),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(I0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ah(e[i],this,n,t);return n.sort(I0),n}};function I0(s,e){return s.distance-e.distance}function Ah(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ah(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);var Jc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yv=new ws(-1,1,1,-1,0,1),$h=class extends en{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}},_v=new $h,Ls=class{constructor(e){this._mesh=new O(_v,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mo=class extends ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Is.clone(e.uniforms),this.material=new Mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ls(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xa=class extends ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Qc=class extends ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var el=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mo(Jc),this.copyPass.material.blending=Di,this.clock=new fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(o instanceof xa?n=!0:o instanceof Qc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tl=class extends ii{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tt}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var ap={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var go=class s extends ii{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(r,o,{type:Ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Gn(r,o,{type:Ri});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Gn(r,o,{type:Ri});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=ap;this.highPassUniforms=Is.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Jc;this.copyUniforms=Is.clone(u.uniforms),this.blendMaterial=new Mn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:wi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tt,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new Ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Mn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};go.BlurDirectionX=new Me(1,0);go.BlurDirectionY=new Me(0,1);var cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nl=class extends ii{constructor(){super();let e=cp;this.uniforms=Is.clone(e.uniforms),this.material=new Gc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ls(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var as='"Uncial Antiqua", "Cormorant Garamond", Georgia, serif',il='"Cormorant Garamond", Georgia, serif';function Yt(s=7){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function cs(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function ls(s,{repeat:e=[1,1],srgb:t=!0}={}){let n=new yn(s);return t&&(n.colorSpace=Pt),(e[0]!==1||e[1]!==1)&&(n.wrapS=n.wrapT=dn,n.repeat.set(e[0],e[1])),n.anisotropy=4,n}function Zh(s,e,t,n,i=4e3,r=.06){for(let o=0;o<i;o++){let a=n()<.5?0:255;s.fillStyle=`rgba(${a},${a},${a},${r*n()})`,s.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)}}function Ev(s,e,t){let n=(e()-.5)*t;return`rgb(${s.map(i=>Math.max(0,Math.min(255,Math.round(i+n)))).join(",")})`}function up(s=0){let[n,i]=cs(256,640),r=["#7a1418","#1d2f5c","#7a1418"];i.fillStyle=r[s%r.length],i.beginPath(),i.moveTo(0,0),i.lineTo(256,0),i.lineTo(256,570),i.lineTo(256/2,640),i.lineTo(0,570),i.closePath(),i.fill();for(let c=0;c<256;c+=32){let l=i.createLinearGradient(c,0,c+32,0);l.addColorStop(0,"rgba(0,0,0,0.22)"),l.addColorStop(.5,"rgba(255,255,255,0.06)"),l.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=l,i.fillRect(c,0,32,640)}i.strokeStyle="#d4a845",i.lineWidth=10,i.beginPath(),i.moveTo(14,0),i.lineTo(14,564),i.lineTo(256/2,626),i.lineTo(242,564),i.lineTo(242,0),i.stroke(),i.fillStyle="#e2b74e";let o=230;return i.beginPath(),i.moveTo(60,o+40),i.lineTo(60,o-10),i.lineTo(90,o+15),i.lineTo(256/2,o-35),i.lineTo(166,o+15),i.lineTo(196,o-10),i.lineTo(196,o+40),i.closePath(),i.fill(),i.fillRect(56,o+40,144,16),i.fillRect(256/2-6,o+80,12,230),i.fillRect(256/2-50,o+100,100,12),i.beginPath(),i.arc(256/2,o+80,12,0,7),i.fill(),i.beginPath(),i.moveTo(256/2-6,o+310),i.lineTo(256/2,o+340),i.lineTo(256/2+6,o+310),i.fill(),ls(n)}var lp=[["#8c1a1a","#d4a845"],["#1d3a78","#e8e1cf"],["#1f5a32","#d4a845"],["#20201f","#d4a845"],["#8c1a1a","#e8e1cf"],["#1d3a78","#d4a845"],["#5b2a6e","#e8e1cf"]];function lr(s,{W:e=512,H:t=256,taille:n=38,titre:i="",sceau:r=!1}={}){let o=Yt(s.join("").length+3),[a,c]=cs(e,t),l=c.createRadialGradient(e/2,t/2,10,e/2,t/2,e*.7);l.addColorStop(0,"#efe0bd"),l.addColorStop(1,"#c9ab76"),c.fillStyle=l,c.fillRect(0,0,e,t),Zh(c,e,t,o,5e3,.08),c.strokeStyle="rgba(90,55,20,0.55)",c.lineWidth=3,c.strokeRect(12,12,e-24,t-24),c.fillStyle="#3b2410",c.textAlign="center",c.textBaseline="middle";let u=t/2;i&&(c.font=`${Math.round(n*.7)}px ${as}`,c.fillStyle="#7a1418",c.fillText(i,e/2,46),c.fillStyle="#3b2410",u=t/2+18),c.font=`italic ${n}px ${il}`;let h=[];for(let g of s){let x=g.split(" "),m="";for(let p of x){let E=m?m+" "+p:p;c.measureText(E).width>e-70&&m?(h.push(m),m=p):m=E}m&&h.push(m)}let d=n;for(;h.length*d*1.15>t-(i?110:60)&&d>16;)d-=2;c.font=`italic ${d}px ${il}`;let f=h.length*d*1.15;return h.forEach((g,x)=>{let m=x===h.length-1&&g.startsWith("\u2014");c.font=m?`${Math.round(d*.8)}px ${il}`:`italic ${d}px ${il}`,c.fillText(g,e/2,u-f/2+d*.58+x*d*1.15)}),r&&(c.fillStyle="#8c1a1a",c.beginPath(),c.arc(e-60,t-56,30,0,7),c.fill(),c.fillStyle="#b8322c",c.beginPath(),c.arc(e-63,t-59,21,0,7),c.fill()),ls(a)}function hp(){let s=Yt(9),e=256,t=512,[n,i]=cs(e,t),r=5,o=e/r;for(let a=0;a<r;a++){i.fillStyle=Ev([84,52,28],s,22),i.fillRect(a*o,0,o,t);for(let c=0;c<30;c++){i.strokeStyle=`rgba(20,10,0,${.06+s()*.12})`,i.beginPath();let l=a*o+s()*o;i.moveTo(l,0),i.lineTo(l+(s()-.5)*6,t),i.stroke()}i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(a*o,0,3,t)}i.fillStyle="#2a2622";for(let a of[90,300,440]){i.fillRect(0,a,e,20);for(let c=14;c<e;c+=34)i.fillStyle="#4a4540",i.beginPath(),i.arc(c,a+10,5,0,7),i.fill(),i.fillStyle="#2a2622"}return ls(n)}function ya(){let[e,t]=cs(128,128),n=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return n.addColorStop(0,"rgba(255,240,200,1)"),n.addColorStop(.25,"rgba(255,180,80,0.8)"),n.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),ls(e)}function dp(s){let e=Yt(s*13+1),t=512,n=376,[i,r]=cs(t,n),[o,a]=lp[s%lp.length];for(let c=0;c<8;c++){r.fillStyle=o,r.fillRect(c*64,0,64,n),r.fillStyle=`rgba(${e()<.5?"0,0,0":"255,240,220"},${.05+e()*.08})`,r.fillRect(c*64,0,64,n),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(c*64,0,3,n);for(let l=0;l<14;l++){r.strokeStyle=`rgba(0,0,0,${.05+e()*.1})`,r.lineWidth=1,r.beginPath();let u=c*64+e()*64;r.moveTo(u,0),r.lineTo(u+(e()-.5)*4,n),r.stroke()}}Zh(r,t,n,e,5e3,.08);for(let c of[0,t/2])r.strokeStyle=a,r.lineWidth=12,r.strokeRect(c+14,14,t/2-28,n-28),r.strokeStyle="rgba(0,0,0,0.35)",r.lineWidth=2,r.strokeRect(c+22,22,t/2-44,n-44);r.fillStyle="#2a2622";for(let c of[70,n-84])r.fillRect(0,c,120,14),r.fillRect(t-120,c,120,14);return r.fillStyle="rgba(15,10,5,0.6)",r.beginPath(),r.arc(t/2,n/2,112,0,7),r.fill(),r.strokeStyle="#d4a845",r.lineWidth=8,r.stroke(),r.fillStyle="#f6e7c1",r.font=`150px ${as}`,r.textAlign="center",r.textBaseline="middle",r.shadowColor="rgba(0,0,0,0.6)",r.shadowBlur=10,r.fillText(String(s),t/2,n/2+6),ls(i)}function fp(){let[t,n]=cs(512,376),i=n.createRadialGradient(512/2,376/2,10,512/2,376/2,512*.62);i.addColorStop(0,"#fff3cf"),i.addColorStop(.35,"#ffc867"),i.addColorStop(1,"#6b2a0c"),n.fillStyle=i,n.fillRect(0,0,512,376);let r=Yt(77);for(let o=0;o<60;o++)n.fillStyle=`rgba(255,255,240,${.3+r()*.6})`,n.beginPath(),n.arc(r()*512,r()*376,.8+r()*2.2,0,7),n.fill();return ls(t)}function pp(){let[t,n]=cs(256,512);n.fillStyle="#f2e3b0",n.fillRect(0,0,256,512);let i=["#b3221d","#e2a93a","#1d3f8a","#b3221d","#f4e7c0"],r=64;for(let o=-1;o<512/(r/2)+1;o++)for(let a=-1;a<256/r+1;a++){let c=a*r+(o%2?r/2:0),l=o*r/2;n.fillStyle=i[(a*3+o*7+50)%i.length],n.beginPath(),n.moveTo(c,l-r/2),n.lineTo(c+r/2,l),n.lineTo(c,l+r/2),n.lineTo(c-r/2,l),n.closePath(),n.fill(),n.fillStyle="rgba(255,255,255,0.18)",n.beginPath(),n.moveTo(c,l-r/4),n.lineTo(c+r/4,l),n.lineTo(c,l+r/4),n.lineTo(c-r/4,l),n.closePath(),n.fill()}n.strokeStyle="#1c1a18",n.lineWidth=5;for(let o=-512;o<768;o+=r)n.beginPath(),n.moveTo(o,0),n.lineTo(o+512,512),n.stroke(),n.beginPath(),n.moveTo(o,512),n.lineTo(o+512,0),n.stroke();return n.lineWidth=14,n.strokeRect(0,0,256,512),ls(t)}function mp(){let s=Yt(5),e=512,t=352,[n,i]=cs(e,t),r=i.createLinearGradient(0,0,e,0);r.addColorStop(0,"#d9c393"),r.addColorStop(.47,"#efe2bf"),r.addColorStop(.5,"#b59a68"),r.addColorStop(.53,"#efe2bf"),r.addColorStop(1,"#d9c393"),i.fillStyle=r,i.fillRect(0,0,e,t),Zh(i,e,t,s,3e3,.06),i.fillStyle="#7a1418",i.font=`44px ${as}`,i.textAlign="center",i.fillText("Bienvenue",e*.25,70),i.fillStyle="rgba(59,36,16,0.75)";for(let o of[30,e/2+26])for(let a=o<100?110:50;a<t-30;a+=22){let c=o;for(;c<o+e/2-70;){let l=12+s()*40;i.fillRect(c,a,l,4),c+=l+8}}return ls(n)}function sl(){let[t,n]=cs(256,512);n.fillStyle="#0c0705",n.fillRect(0,0,256,512);let i=n.createRadialGradient(256/2,512*.62,10,256/2,512*.62,512*.6);i.addColorStop(0,"rgba(255,236,190,1)"),i.addColorStop(.25,"rgba(255,190,110,0.85)"),i.addColorStop(.7,"rgba(120,60,20,0.35)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,512);let r=Yt(31);for(let o=0;o<18;o++)n.fillStyle=`rgba(255,230,200,${.04+r()*.06})`,n.beginPath(),n.ellipse(r()*256,512*(.45+r()*.5),40+r()*80,10+r()*25,0,0,7),n.fill();return ls(t)}var ul=Um(vp());async function Mp(s){let e=await fetch(s);if(!e.ok)throw new Error("GIF introuvable : "+s);let t=(0,ul.parseGIF)(await e.arrayBuffer()),n=(0,ul.decompressFrames)(t,!0);if(!n.length)throw new Error("GIF vide");let i=t.lsd.width,r=t.lsd.height,o=document.createElement("canvas");o.width=i,o.height=r;let a=o.getContext("2d"),c=document.createElement("canvas"),l=c.getContext("2d"),u=new yn(o);u.colorSpace=Pt;let h=0,d=0,f=null;function g(x){if(f&&f.disposalType===2){let E=f.dims;a.clearRect(E.left,E.top,E.width,E.height)}let m=x.dims;c.width=m.width,c.height=m.height;let p=l.createImageData(m.width,m.height);p.data.set(x.patch),l.putImageData(p,0,0),a.drawImage(c,m.left,m.top),f=x,u.needsUpdate=!0}return g(n[0]),{texture:u,ratio:i/r,avancer(x){d+=x;let m=Math.max(n[h].delay||100,20);d<m||(d=0,h=(h+1)%n.length,h===0&&(a.clearRect(0,0,i,r),f=null),g(n[h]))}}}function Pn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new en,l=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=s[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Tp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let g=Tp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Tp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Gt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function ed(s,e){if(e===W0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ga||e===Yc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ga)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var hl=class extends os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ad(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new vd(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ps.extractUrlBase(e);o=Ps.resolveURL(l,this.path)}else o=Ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new fa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ap){try{o[Ht.KHR_BINARY_GLTF]=new Md(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Cd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ht.KHR_MATERIALS_UNLIT:o[h]=new rd;break;case Ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new Td(r,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:o[h]=new Sd;break;case Ht.KHR_MESH_QUANTIZATION:o[h]=new bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Zv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sd=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new tt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Bn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Wc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new cn(u),l.distance=h;break;case"spot":l=new kn(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},rd=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let i=[];e.color=new tt(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}},od=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new tt(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},dd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new tt().setRGB(a[0],a[1],a[2],Bn),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new tt().setRGB(a[0],a[1],a[2],Bn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},yd=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_d=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ed=class{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},vd=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==xi.TRIANGLES&&l.mode!==xi.TRIANGLE_STRIP&&l.mode!==xi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new ut,m=new H,p=new mn,E=new H(1,1,1),_=new co(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&E.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(m,p,E));for(let y in c)if(y==="_COLOR_0"){let P=c[y];_.instanceColor=new ar(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Vt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ap="glTF",_a=12,Sp={JSON:1313821514,BIN:5130562},Md=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_a,r=new DataView(e,_a),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Sp.JSON){let l=new Uint8Array(e,_a+o,a);this.content=n.decode(l)}else if(c===Sp.BIN){let l=_a+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Rd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Rd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=xo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(f)},a,l,Bn,d)})})}},Sd=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bd=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},dl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,E=1-m,_=p-d+h;for(let y=0;y!==a;y++){let P=o[x+y+a],w=o[x+y+c]*u,b=o[g+y+a],I=o[g+y]*u;r[y]=E*P+_*w+m*b+p*I}return r}},Kv=new mn,wd=class extends dl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Kv.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bp={9728:Nn,9729:jn,9984:Nh,9985:jo,9986:Vr,9987:Li},wp={33071:Ji,33648:ea,10497:dn},td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jv={CUBICSPLINE:void 0,LINEAR:no,STEP:to},nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),s.DefaultMaterial}function ur(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function tM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nM(s){let e,t=s.extensions&&s.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+id(t.attributes):e=s.indices+":"+id(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+id(s.targets[n]);return e}function id(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ad(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sM=new ut,Cd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new uo(this.options.manager):this.textureLoader=new Xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ur(r,a,i),us(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ps.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=td[i.type],a=xo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Gt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=td[i.type],l=xo[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(E);_||(x=new l(a,p*f,i.count*f/u),_=new oo(x,f/u),t.cache.add(E,_)),m=new or(_,c,d%f/u,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),m=new Gt(x,c,g);if(i.sparse!==void 0){let p=td.SCALAR,E=xo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new E(o[1],_,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,I=P.length;b<I;b++){let T=P[b];if(m.setX(T,w[b*c]),c>=2&&m.setY(T,w[b*c+1]),c>=3&&m.setZ(T,w[b*c+2]),c>=4&&m.setW(T,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=bp[d.magFilter]||jn,u.minFilter=bp[d.minFilter]||Li,u.wrapS=wp[d.wrapS]||dn,u.wrapT=wp[d.wrapT]||dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Nn&&u.minFilter!==jn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Cn(x);m.needsUpdate=!0,d(m)}),t.load(Ps.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),us(h,o),h.userData.mimeType=o.mimeType||iM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hi,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new aa,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){let h=i[Ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new tt(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Bn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let u=r.alphaMode||nd.OPAQUE;if(u===nd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===nd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let h=r.emissiveFactor;a.emissive=new tt().setRGB(h[0],h[1],h[2],Bn)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),us(h,r),t.associations.set(h,{materials:e}),r.extensions&&ur(i,h,r),h})}createUniqueName(e){let t=sn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Rp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=nM(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Rp(new en,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Qv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,E=l[f];if(m.mode===xi.TRIANGLES||m.mode===xi.TRIANGLE_STRIP||m.mode===xi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Cc(x,E):new O(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===xi.TRIANGLE_STRIP?p.geometry=ed(p.geometry,Yc):m.mode===xi.TRIANGLE_FAN&&(p.geometry=ed(p.geometry,ga));else if(m.mode===xi.LINES)p=new Hc(x,E);else if(m.mode===xi.LINE_STRIP)p=new lo(x,E);else if(m.mode===xi.LINE_LOOP)p=new Uc(x,E);else if(m.mode===xi.POINTS)p=new ns(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&tM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),us(p,r),m.extensions&&ur(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ur(i,h[0],r),h[0];let d=new Oe;r.extensions&&ur(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vn(j0.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ut;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ic(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let E=0,_=d.length;E<_;E++){let y=d[E],P=f[E],w=g[E],b=x[E],I=m[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let T=n._createAnimationTracks(y,P,w,b,I);if(T)for(let v=0;v<T.length;v++)p.push(T[v])}return new Vc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,sM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new oa:l.length>1?u=new Oe:l.length===1?u=l[0]:u=new Vt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),us(u,r),r.extensions&&ur(n,u,r),r.matrix!==void 0){let h=new ut;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Oe;n.name&&(r.name=i.createUniqueName(n.name)),us(r,n),n.extensions&&ur(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof $n||d instanceof Cn)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ns[r.path]===Ns.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ns[r.path]){case Ns.weights:l=is;break;case Ns.rotation:l=ss;break;case Ns.position:case Ns.scale:l=rs;break;default:switch(n.itemSize){case 1:l=is;break;case 2:case 3:default:l=rs;break}break}let u=i.interpolation!==void 0?Jv[i.interpolation]:no,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Ns[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ad(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ss?wd:dl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rM(s,e,t){let n=e.attributes,i=new Yn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),a.normalized){let u=Ad(xo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,c=new H;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Ad(xo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ei;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Rd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ct.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),us(s,e),rM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?eM(s,e.targets,t):s})}var Pd=new Map,Id=new Map,oM=new uo,aM=new hl;function Cp(s,e){return Pd.has(s)||Pd.set(s,new Promise(t=>{oM.load(s,n=>{n.colorSpace=e?Pt:Ii,n.wrapS=n.wrapT=dn,n.anisotropy=4,t(n)},void 0,()=>t(null))})),Pd.get(s)}function cM(s){return Id.has(s)||Id.set(s,new Promise(e=>{aM.load(s,t=>e(t.scene),void 0,()=>e(null))})),Id.get(s)}async function Pp(s,e){let t=[],n={},i={},r=0,o=()=>e?.(++r/t.length);for(let a of s.textures||[])t.push(Cp(`textures/${a}.jpg`,!0).then(c=>{n[a]=c,o()})),t.push(Cp(`textures/${a}-normal.jpg`,!1).then(c=>{n[a+"-normal"]=c,o()}));for(let[a,c]of Object.entries(s.modeles||{}))t.push(cM(c).then(l=>{i[a]=l,o()}));return await Promise.all(t),{materiau(a,c=1,l=1,u={}){let{relief:h=1,...d}=u,f=n[a],g=n[a+"-normal"],x=new Pe({roughness:.9,...d});return f&&(x.map=f.clone(),x.map.repeat.set(c,l),x.map.needsUpdate=!0),g&&(x.normalMap=g.clone(),x.normalMap.repeat.set(c,l),x.normalMap.needsUpdate=!0,x.normalScale.set(h,h)),x},modele(a,c){let l=i[a];if(!l)return null;let u=l.clone(!0),h=new Yn().setFromObject(u),d=h.max.y-h.min.y||1,f=c/d;u.scale.setScalar(f),u.position.y=-h.min.y*f;let g=new Oe;return g.add(u),g}}}var Ip=new Pe({color:13146940,metalness:.85,roughness:.35}),Lp=new Pe({color:2828326,metalness:.7,roughness:.55}),Bs=null;function Ld(s){return new H(Math.sin(s),0,Math.cos(s))}var Bi=new Pe({color:4861464,roughness:.85});function Os(s,e,t,n,{hauteur:i=2,recul:r=1.7}={}){let o=new Oe;o.position.set(e,0,t),o.rotation.y=n;let a=1.3,c=.95,l=i,u=new O(new rt(a,c),new Dt({map:fp()}));u.position.set(0,l,.02),o.add(u);let h=new Pe({color:9404780,roughness:.95}),d=.14;for(let[U,z,G,Q]of[[a+2*d,d,0,c/2+d/2],[a+2*d,d*1.4,0,-c/2-d*.7],[d,c,a/2+d/2,0],[d,c,-a/2-d/2,0]]){let B=new O(new we(U,z,.22),h);B.position.set(G,l+Q,.09),o.add(B)}let f=new O(new Lt(.06,.02,6,16),Ip);f.position.set(0,l+c/2+d+.05,.12),o.add(f);let g=dp(s),x=g.clone();x.repeat.set(.5,1),x.offset.set(0,0),x.needsUpdate=!0;let m=g.clone();m.repeat.set(.5,1),m.offset.set(.5,0),m.needsUpdate=!0;let p=new Pe({map:x,roughness:.8,emissive:16762976,emissiveIntensity:0}),E=new Pe({map:m,roughness:.8,emissive:16762976,emissiveIntensity:0}),_=new we(a/2,c,.04),y=new Oe;y.position.set(-a/2,l,.06);let P=new O(_,[Bi,Bi,Bi,Bi,p,Bi]);P.position.x=a/4,y.add(P);let w=new Oe;w.position.set(a/2,l,.06);let b=new O(_,[Bi,Bi,Bi,Bi,E,Bi]);b.position.x=-a/4,w.add(b),o.add(y,w),Bs??(Bs=ya());let I=new ra(new ao({map:Bs,blending:wi,depthWrite:!1,transparent:!0,opacity:0}));I.position.set(0,l,.25),I.scale.setScalar(2.2),o.add(I);let T=new O(new rt(1.25,.46),new Pe({map:lr([`${s} d\xE9cembre`],{taille:52}),roughness:.9}));T.position.set(0,l-c/2-.5,.04),o.add(T);let v={type:"case",jour:s};for(let U of[u,P,b,T])U.userData.action=v;let C=Ld(n);return{groupe:o,ecran:u,plaque:T,halo:I,jour:s,action:v,volets:[y,w],matsVolets:[p,E],ouverture:0,cible:0,lumiere:0,lumiereCible:0,position:new H(e,l,t).addScaledVector(C,.05),normale:C,arret:{x:e+C.x*r,z:t+C.z*r,yaw:n,pitch:Math.atan2(l-1.65,r)},cadreRatio:a/c,coins(){return o.updateMatrixWorld(!0),[[-a/2,c/2],[a/2,c/2],[-a/2,-c/2],[a/2,-c/2]].map(([U,z])=>u.localToWorld(new H(U,z,0)))}}}function hr(s,e,t,n="",i="porte",{voirAuTravers:r=!1}={}){let o=new Oe;o.position.set(s,0,e),o.rotation.y=t;let a=new Pe({map:hp(),roughness:.85,side:un}),c=new Ut;c.moveTo(-.95,0),c.lineTo(.95,0),c.lineTo(.95,2.5),c.absarc(0,2.5,.95,0,Math.PI,!1),c.lineTo(-.95,0);let l=new bn(c,20),u=l.attributes.uv,h=l.attributes.position;for(let b=0;b<u.count;b++)u.setXY(b,(h.getX(b)+.95)/1.9,h.getY(b)/3.45);let d=new Dt({map:sl(),transparent:!0,opacity:0,depthWrite:!1}),f=new O(l,d);f.position.z=.015;let g=new O(l,new Dt({color:525572}));g.position.z=.01,r||o.add(f,g);let x=new Oe;x.position.set(-.95,0,.06);let m=new O(new we(1.9,2.5,.08),a);m.position.set(.95,1.25,0);let p=new O(new Ae(.95,.95,.08,24,1,!1,-Math.PI/2,Math.PI),a);p.rotation.x=-Math.PI/2,p.position.set(.95,2.5,0);let E=new O(new Lt(.1,.022,8,20),Lp);E.position.set(1.5,1.2,.07),x.add(m,p,E),o.add(x);let _=new Pe({color:9075300,roughness:.95});for(let b of[-1,1]){let I=new O(new we(.26,2.5,.3),_);I.position.set(b*1.08,1.25,.08),o.add(I)}let y=new O(new Lt(1.08,.14,8,24,Math.PI),_);y.position.set(0,2.5,.08),o.add(y);let P={type:i};for(let b of[m,p])b.userData.action=P;if(n){let b=new O(new rt(1.7,.6),new Pe({map:lr([n],{taille:40,W:640,H:224}),roughness:.9}));b.position.set(0,3.95,.06),b.userData.action=P,o.add(b)}let w=Ld(t);return{groupe:o,action:P,battant:x,passage:f,ouverture:0,cible:0,arret:{x:s+w.x*2.4,z:e+w.z*2.4,yaw:t,pitch:.05},traversee:{x:s-w.x*1.2,z:e-w.z*1.2,yaw:t,pitch:.02},animer(b){this.ouverture+=(this.cible-this.ouverture)*Math.min(1,b*1.6),x.rotation.y=-this.ouverture*1.75,d.opacity=Math.min(1,this.ouverture*1.6)}}}function Fs(s,e,t,n=70){Bs??(Bs=ya());let i=new Float32Array(n*3),r=[],o=[],a=(u,h)=>{i[u*3]=s+(Math.random()-.5)*1.4,i[u*3+1]=e+Math.random()*.3,i[u*3+2]=t+(Math.random()-.5)*.5,r[u]=[(Math.random()-.5)*.25,.5+Math.random()*.9,.15+Math.random()*.25],o[u]=h?Math.random()*3:0};for(let u=0;u<n;u++)a(u,!0);let c=new en;c.setAttribute("position",new Gt(i,3));let l=new ns(c,new Hi({map:Bs,color:16752709,size:.07,transparent:!0,depthWrite:!1,blending:wi}));return l.userData.ignorerOmbre=!0,{objet:l,animer(u,h){for(let d=0;d<n;d++){if(o[d]+=u,o[d]>2.2+d%5*.3||i[d*3+1]>e+3.2){a(d,!1);continue}let f=r[d];i[d*3]+=(f[0]+Math.sin(h*3+d)*.12)*u,i[d*3+1]+=f[1]*u,i[d*3+2]+=f[2]*u}c.attributes.position.needsUpdate=!0}}}function zs(s,e=220){Bs??(Bs=ya());let t=new Float32Array(e*3),n=[];for(let o=0;o<e;o++)n.push([s.minX+Math.random()*(s.maxX-s.minX),s.minY+Math.random()*(s.maxY-s.minY),s.minZ+Math.random()*(s.maxZ-s.minZ),Math.random()*10]);let i=new en;i.setAttribute("position",new Gt(t,3));let r=new ns(i,new Hi({map:Bs,color:16770752,size:.035,transparent:!0,opacity:.45,depthWrite:!1,blending:wi}));return r.userData.ignorerOmbre=!0,{objet:r,animer(o,a){for(let c=0;c<e;c++){let[l,u,h,d]=n[c];t[c*3]=l+Math.sin(a*.13+d)*.35,t[c*3+1]=u+Math.sin(a*.09+d*2)*.25,t[c*3+2]=h+Math.cos(a*.11+d)*.35}i.attributes.position.needsUpdate=!0}}}function Gs(s,e,t,n,i,r){let o=[i];r&&o.push("\u2014 "+r);let a=new O(new rt(1.3,.86),new Pe({map:lr(o,{W:512,H:340,taille:34}),roughness:.9}));return a.position.set(s,e,t),a.rotation.y=n,a.position.addScaledVector(Ld(n),.04),a}function fn(s=.25){Bs??(Bs=ya());let e=new ra(new ao({map:Bs,blending:wi,depthWrite:!1,transparent:!0}));return e.scale.setScalar(s),e.userData.base=s,e.userData.phase=Math.random()*10,e}function ks(s,e){for(let t of s){let n=t.userData.phase,i=1+.12*Math.sin(e*9+n)+.08*Math.sin(e*23+n*2);t.scale.set(t.userData.base*i,t.userData.base*i*1.25,1)}}var Vn={OR:Ip,FER:Lp};var On=(s,e,t)=>new H(s,e,t),lM=On(0,1,0);function uM(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d");e.fillStyle="#2a2a2a",e.fillRect(0,0,128,128),e.lineWidth=2.2;for(let n=0;n<16;n++)for(let i=-1;i<17;i++){let r=i*8+(n%2?4:0),o=n*8+4,a=150+(n*7+i*13)%5*14;e.strokeStyle=`rgb(${a},${a},${a-6})`,e.beginPath(),e.ellipse(r,o,4.2,3.4,0,0,Math.PI*2),e.stroke()}let t=new yn(s);return t.wrapS=t.wrapT=dn,t.repeat.set(4,4),t.colorSpace=Pt,t.anisotropy=4,t}var fl=null;function hM(){return fl||(fl={acier:new Pe({color:12895944,metalness:.9,roughness:.3}),maille:new Pe({color:11842736,map:uM(),metalness:.75,roughness:.5}),tissu:new Pe({vertexColors:!0,roughness:.92}),cuir:new Pe({color:4861468,roughness:.8}),or:new Pe({color:13146940,metalness:.85,roughness:.35}),sombre:new Dt({color:723208})},fl)}var Ea=new Vt;function dt(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return Ea.position.set(e,t,n),Ea.rotation.set(i,r,o),Ea.scale.set(a,c,l),Ea.updateMatrix(),s.applyMatrix4(Ea.matrix),s}function yo(s,e,t,n,i=10){let r=e.clone().sub(s),o=r.length(),a=new Ae(n,t,o,i),c=new ut().compose(s.clone().add(e).multiplyScalar(.5),new mn().setFromUnitVectors(lM,r.normalize()),On(1,1,1));return a.applyMatrix4(c)}var pl=class{constructor(){this.p={}}ajouter(e,t,n){var r;let i=t.index?t.toNonIndexed():t;if(i.clearGroups(),e==="tissu"){let o=new tt(n),a=i.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;i.setAttribute("color",new Gt(c,3))}for(let o of Object.keys(i.attributes))["position","normal","uv","color"].includes(o)||i.deleteAttribute(o);((r=this.p)[e]||(r[e]=[])).push(i)}vers(e){let t=hM();for(let[n,i]of Object.entries(this.p))e.add(new O(Pn(i),t[n]))}};function Dp(s,e){s.ajouter("maille",dt(new Ue(.128,16,12),e.x,e.y-.01,e.z,0,0,0,1,1.12,1)),s.ajouter("sombre",dt(new Ue(.1,14,10),e.x,e.y-.03,e.z-.085,0,0,0,.7,.85,.5))}var dM={heaume(s,e){s.ajouter("acier",dt(new Ae(.13,.142,.3,20),e.x,e.y,e.z)),s.ajouter("acier",dt(new Ue(.13,20,8,0,Math.PI*2,0,Math.PI/2),e.x,e.y+.15,e.z,0,0,0,1,.35,1)),s.ajouter("acier",dt(new Ae(.147,.147,.03,20),e.x,e.y-.135,e.z));for(let t of[-1,1])s.ajouter("sombre",dt(new we(.085,.016,.02),e.x+t*.055,e.y+.045,e.z-.134,0,t*.35,0));s.ajouter("acier",dt(new we(.026,.27,.016),e.x,e.y-.005,e.z-.14));for(let[t,n]of[[.05,-.04],[.075,-.04],[.1,-.04],[.05,-.075],[.075,-.075],[.1,-.075]])s.ajouter("sombre",dt(new Ue(.008,5,4),e.x+t,e.y+n,e.z-Math.sqrt(.139**2-t*t)));return .195},bec(s,e,t){let n=[[.13,-.12],[.136,0],[.125,.08],[.09,.15],[.04,.19],[.001,.205]].map(([i,r])=>new Me(i,r));s.ajouter("acier",dt(new Ui(n,20),e.x,e.y,e.z)),s.ajouter("acier",dt(new Wt(.105,.17,16),e.x,e.y-.01,e.z-.15,-Math.PI/2,0,0,1,1,.85));for(let i of[-1,1])s.ajouter("sombre",dt(new we(.05,.014,.05),e.x+i*.042,e.y+.04,e.z-.115,0,0,-i*.5)),s.ajouter("or",dt(new Ue(.016,8,6),e.x+i*.133,e.y,e.z-.02));for(let[i,r]of[[0,-.07],[.03,-.065],[-.03,-.065]])s.ajouter("sombre",dt(new Ue(.007,5,4),e.x+i,e.y+r,e.z-.15));return s.ajouter("maille",dt(new Ae(.128,.2*t,.17,18),e.x,e.y-.2,e.z,0,0,0,1,1,.85)),.205},conique(s,e){return Dp(s,e),s.ajouter("acier",dt(new Wt(.14,.22,20),e.x,e.y+.15,e.z)),s.ajouter("acier",dt(new Ae(.144,.144,.035,20),e.x,e.y+.045,e.z)),s.ajouter("acier",dt(new we(.03,.17,.016),e.x,e.y-.035,e.z-.143)),.26},chapel(s,e){return Dp(s,e),s.ajouter("acier",dt(new Ue(.138,20,8,0,Math.PI*2,0,Math.PI/2),e.x,e.y+.045,e.z,0,0,0,1,.92,1)),s.ajouter("acier",dt(new Ae(.145,.25,.045,24),e.x,e.y+.03,e.z)),s.ajouter("acier",dt(new we(.014,.03,.24),e.x,e.y+.17,e.z)),.18},barbute(s,e){let t=[[.136,-.17],[.143,-.05],[.14,.05],[.12,.13],[.07,.18],[.001,.195]].map(([n,i])=>new Me(n,i));return s.ajouter("acier",dt(new Ui(t,20),e.x,e.y,e.z)),s.ajouter("sombre",dt(new we(.05,.15,.03),e.x,e.y-.075,e.z-.132)),s.ajouter("sombre",dt(new we(.15,.045,.03),e.x,e.y+.02,e.z-.126)),s.ajouter("acier",dt(new we(.014,.035,.2),e.x,e.y+.19,e.z)),.2},salade(s,e){let t=[[.132,-.06],[.142,.03],[.122,.12],[.06,.17],[.001,.18]].map(([n,i])=>new Me(n,i));return s.ajouter("acier",dt(new Ui(t,20),e.x,e.y,e.z)),s.ajouter("acier",dt(new we(.24,.018,.17),e.x,e.y-.09,e.z+.15,-.55,0,0)),s.ajouter("sombre",dt(new we(.17,.018,.03),e.x,e.y+.025,e.z-.128)),s.ajouter("sombre",dt(new Ue(.1,12,8),e.x,e.y-.03,e.z-.02,0,0,0,1,.8,1)),s.ajouter("acier",dt(new Ae(.125,.16,.16,16,1,!1,Math.PI/2,Math.PI),e.x,e.y-.13,e.z)),s.ajouter("or",dt(new Ue(.014,8,6),e.x,e.y-.07,e.z-.14)),.18}},fM={couronne(s,e,t){s.ajouter("or",dt(new Ae(.135,.138,.05,20),e.x,e.y+t-.045,e.z));for(let n=0;n<8;n++){let i=n/8*Math.PI*2;s.ajouter("or",dt(new Wt(.022,.07,6),e.x+Math.sin(i)*.13,e.y+t+.01,e.z+Math.cos(i)*.13)),s.ajouter("or",dt(new Ue(.012,6,4),e.x+Math.sin(i)*.13,e.y+t+.05,e.z+Math.cos(i)*.13))}},plumet(s,e,t,n){for(let i=-2;i<=2;i++)s.ajouter("tissu",dt(new Wt(.028,.32,6),e.x+i*.02,e.y+t+.12,e.z+.06,.45+Math.abs(i)*.08,0,-i*.18,1,1,.6),n);s.ajouter("or",dt(new Ae(.02,.026,.05,8),e.x,e.y+t,e.z+.02))},ailes(s,e,t,n){for(let i of[-1,1])s.ajouter("tissu",dt(new Ue(1,12,8),e.x+i*.07,e.y+t+.07,e.z+.02,0,0,i*.35,.012,.14,.11),n)},cornes(s,e,t,n){for(let i of[-1,1])s.ajouter("tissu",dt(new Lt(.11,.019,6,14,Math.PI*.5),e.x+i*.245,e.y+t-.09,e.z,0,i<0?Math.PI:0,Math.PI/2),n),s.ajouter("tissu",dt(new Wt(.019,.05,6),e.x+i*.245,e.y+t+.04,e.z),n)},boule(s,e,t){s.ajouter("acier",dt(new Ae(.012,.018,.06,6),e.x,e.y+t+.02,e.z)),s.ajouter("or",dt(new Ue(.035,12,8),e.x,e.y+t+.07,e.z))}},pM={table:s=>[On(s*.3,.9,-.3),On(s*.17,.93,-.6)],cuisse:s=>[On(s*.3,.82,0),On(s*.2,.71,-.26)],croise:s=>[On(s*.27,.87+(s>0?.01:0),-.06),On(-s*.06,.93+(s>0?.04:0),-.17)],coupe:s=>[On(s*.33,.98,-.22),On(s*.27,1.25,-.36)]},mM={table:{penche:-.15,g:"table",d:"table"},adosse:{penche:.1,g:"cuisse",d:"cuisse"},croise:{penche:.02,g:"croise",d:"croise"},coupe:{penche:-.12,g:"table",d:"coupe"},poing:{penche:-.05,g:"table",d:"cuisse"}};function Hp({couleur:s,couleur2:e=s,motif:t="uni",casque:n="heaume",cimier:i=null,couleurCimier:r=e,pose:o="table",carrure:a=1,phase:c=0}){let l=new Oe,u=a,h=mM[o],d=new pl;for(let U of[-1,1]){let z=On(U*.11,.6,.04),G=On(U*.13,.6,-.4),Q=On(U*.14,.1,-.44);d.ajouter("maille",yo(z,G,.082,.07,10)),d.ajouter("acier",dt(new Ue(.066,10,8),G.x,G.y+.01,G.z-.01)),d.ajouter("acier",yo(G,Q,.057,.047,10)),d.ajouter("acier",dt(new we(.1,.07,.25),U*.14,.035,-.5)),d.ajouter("tissu",dt(new we(.2,.03,.42),U*.11,.69,-.15),t==="parti"&&U>0?e:s)}d.ajouter("tissu",dt(new we(.2,.3,.025),0,.53,-.37),s),d.vers(l);let f=new Oe;f.position.set(0,.6,.04),f.rotation.x=h.penche,l.add(f),f.updateMatrix();let g=f.matrix.clone().invert(),x=U=>U.clone().applyMatrix4(g),m=new pl,p=.185*u,E=.21*u,_=.02,y=.58,P=.64,w=U=>p+(E-p)*(U-_)/(y-_),b=(U,z,G,Q,B,J=0)=>m.ajouter("tissu",dt(new Ae(w(z)+J,w(U)+J,z-U,20,1,!1,G,Q),0,(U+z)/2,0,0,0,0,1,1,P),B);t==="parti"?(b(_,y,0,Math.PI,e),b(_,y,Math.PI,Math.PI,s)):b(_,y,0,Math.PI*2,s);let I=.006;t==="croix"&&(b(.16,.54,Math.PI-.2,.4,e,I),b(.34,.41,Math.PI-.8,1.6,e,I)),t==="fasce"&&b(.27,.39,0,Math.PI*2,e,I),t==="pal"&&b(_,y,Math.PI-.32,.64,e,I),m.ajouter("cuir",dt(new Ae(w(.14)+.012,w(.1)+.012,.05,20),0,.12,0,0,0,0,1,1,P)),m.ajouter("or",dt(new we(.05,.045,.015),0,.12,-(w(.12)+.012)*P-.006)),m.ajouter("maille",dt(new Ae(.085,.215*u,.13,18),0,.6,0,0,0,0,1,1,.78)),m.ajouter("maille",dt(new Ae(.072,.08,.12,12),0,.68,0));for(let U of[-1,1])m.ajouter("acier",dt(new Ue(.1,14,8,0,Math.PI*2,0,Math.PI/2),U*.205*u,.5,0,0,0,U*.25,1.1,.85,1)),m.ajouter("acier",dt(new Ae(.104,.112,.045,14),U*.21*u,.475,0,0,0,U*.25,1.1,1,1));for(let U of[-1,1]){let[z,G]=pM[U<0?h.g:h.d](U),Q=On(U*.21*u,.47,0),B=x(z),J=x(G);m.ajouter("maille",yo(Q,B,.058,.052,10)),m.ajouter("acier",dt(new Ue(.06,10,8),B.x,B.y,B.z)),m.ajouter("acier",yo(B,J,.05,.043,10));let N=J.clone().sub(B).normalize();m.ajouter("acier",yo(J.clone().addScaledVector(N,-.01),J.clone().addScaledVector(N,.035),.056,.058,10));let X=J.clone().addScaledVector(N,.115);if(m.ajouter("acier",yo(J,X,.046,.04,8)),m.ajouter("acier",dt(new Ue(.04,8,6),X.x,X.y,X.z)),(U<0?h.g:h.d)==="coupe"){let Z=X.clone().add(On(0,.02,0));m.ajouter("or",dt(new Ae(.008,.008,.07,6),Z.x,Z.y+.02,Z.z)),m.ajouter("or",dt(new Ae(.03,.03,.008,12),Z.x,Z.y-.015,Z.z)),m.ajouter("or",dt(new Ae(.048,.026,.08,14),Z.x,Z.y+.09,Z.z))}}let T=On(0,.81,0),v=dM[n](m,T,u);i&&fM[i](m,T,v,r),m.vers(f);let C=h.penche;return{groupe:l,animer(U){f.rotation.x=C+.012*Math.sin(U*1.25+c),f.rotation.y=.05*Math.sin(U*.23+c*2.1)+.025*Math.sin(U*.61+c),f.rotation.z=.015*Math.sin(U*.37+c*1.3),f.scale.set(1+.006*Math.sin(U*1.25+c),1,1+.01*Math.sin(U*1.25+c))}}}var pn={gueules:9313051,azur:2047866,sinople:3104050,sable:1973017,or:12095535,argent:14210248,pourpre:5909077,tanne:10115618};var tn=9,Xt=7,Vs=6.5,Up={textures:["mur","sol","bois","bois-sombre","cuir"],modeles:{bouclier:"modeles/kite_shield/modele.json",coupes:"modeles/brass_goblets/modele.json"}};function Np({decor:s=[],res:e}){let t=new Oe,n=[],i=j=>(t.add(j),j),r=(j,xe,K,ue,Se,Ve,Ie,nt=0)=>{let it=new O(new we(j,xe,K),ue);return it.position.set(Se,Ve,Ie),it.rotation.y=nt,i(it)},o=(j,xe,K=13221294)=>e.materiau("mur",j,xe,{color:K,roughness:.95,relief:1.4}),a=e.materiau("bois",1,1,{color:10121810,roughness:.8}),c=e.materiau("bois-sombre",1,1,{color:7227958,roughness:.75}),l=Vn.FER;i(new Ni(16771535,2761241,.85));let u=i(new kn(16769724,38,14,.8,.95,1.2));u.position.set(0,6.2,.8),u.target.position.set(0,.8,-.3),i(u.target),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.bias=-4e-4,u.shadow.normalBias=.02,u.shadow.camera.near=1,u.shadow.camera.far=12;let h=i(new cn(16751180,52,17,1.5));h.position.set(0,.9,-Xt+1.1),h.castShadow=!0,h.shadow.mapSize.set(512,512),h.shadow.bias=-.002,h.shadow.normalBias=.03,h.shadow.camera.near=.3,h.shadow.camera.far=16;let d=[],f=(j,xe,K)=>{let ue=i(new cn(16763016,16,11,1.5));ue.position.set(j,xe,K),d.push(ue)},g=new O(new rt(2*tn,2*Xt),e.materiau("sol",2*tn/3.2,2*Xt/3.2,{color:9735040,roughness:1,relief:.8}));g.rotation.x=-Math.PI/2,g.userData.sol=!0,i(g);let x=(j,xe,K,ue)=>{let Se=new O(new rt(j,Vs),o(j/3.4,Vs/3.4));Se.position.set(xe,Vs/2,K),Se.rotation.y=ue,Se.userData.mur=!0,i(Se)};x(2*tn,0,-Xt,0),x(2*tn,0,Xt,Math.PI),x(2*Xt,-tn,0,Math.PI/2),x(2*Xt,tn,0,-Math.PI/2);let m=new O(new rt(2*tn,2*Xt),e.materiau("bois-sombre",4,3,{color:3811356}));m.rotation.x=Math.PI/2,m.position.y=Vs,m.userData.mur=!0,i(m);let p=e.materiau("bois",1,4,{color:5914672});for(let j=-tn+1.5;j<tn;j+=3)r(.4,.5,2*Xt,p,j,Vs-.25,0);let E=o(.25,1.1,13482398);for(let j of[-7.55,-2.45,2.45,7.55])r(.6,3.4,.32,E,j,1.7,-Xt+.16),r(.82,.24,.46,E,j,3.52,-Xt+.23);for(let j of[-5,5]){let xe=new Ut;xe.moveTo(-2.25,0),xe.lineTo(2.25,0),xe.lineTo(2.25,3.4),xe.absarc(0,3.4,2.25,0,Math.PI,!1),xe.lineTo(-2.25,0);let K=new O(new bn(xe,24),o(1/3.4,1/3.4,9272425));K.position.set(j,0,-Xt+.01),i(K);let ue=new Ut;ue.absarc(0,0,2.6,0,Math.PI,!1),ue.lineTo(-2.25,0),ue.absarc(0,0,2.25,Math.PI,0,!0),ue.lineTo(2.6,0);let Se=new O(new an(ue,{depth:.3,bevelEnabled:!1,curveSegments:24}),o(1/1.6,1/1.6,13482398));Se.position.set(j,3.4,-Xt),i(Se)}let _=-Xt;r(.6,2.1,.85,o(.2,.7,12890262),-1.75,1.05,_+.42),r(.6,2.1,.85,o(.2,.7,12890262),1.75,1.05,_+.42);let y=new O(new rt(2.9,2.1),new Pe({color:1708299,roughness:1}));y.position.set(0,1.05,_+.02),i(y),r(4.6,.55,.95,c,0,2.375,_+.47),r(4.9,.1,1.12,c,0,2.7,_+.56),r(4,Vs-2.75,.6,o(1.2,1.1,13219226),0,2.75+(Vs-2.75)/2,_+.3),r(3.4,.08,1.5,o(1,.45,9206892),0,.04,_+1);for(let j of[-.45,0,.45]){let xe=new O(new Ae(.1,.11,1,8),c);xe.rotation.z=Math.PI/2,xe.rotation.y=j*.6,xe.position.set(j*.3,.2+Math.abs(j)*.05,_+.6),i(xe)}for(let j of[-.7,.7])r(.05,.45,.6,l,j,.25,_+.6);for(let[j,xe,K]of[[0,1.2,.55],[-.45,.85,.45],[.45,.9,.45],[.15,.6,.9],[-.2,.5,.8]]){let ue=fn(xe);ue.position.set(j,K,_+.6),i(ue),n.push(ue)}let P=new Pe({color:15786690,roughness:.6,emissive:2759176}),w=(j,xe,K,ue=.22)=>{let Se=new O(new Ae(.03,.07,.12,10),l);Se.position.set(j,xe+.06,K),i(Se);let Ve=new O(new Ae(.035,.035,ue,10),P);Ve.position.set(j,xe+.12+ue/2,K),i(Ve);let Ie=fn(.22);Ie.position.set(j,xe+.12+ue+.07,K),i(Ie),n.push(Ie)};for(let j of[-2.1,-1.6,2])w(j,2.75,_+.6,.18+Math.abs(j)*.03);let b=(j,xe,K,ue)=>{let Se=new Oe;Se.position.set(j,xe,K),Se.rotation.y=ue;let Ve=new O(new we(.06,.06,.42),l);Ve.position.set(0,-.25,.2),Se.add(Ve);let Ie=new O(new Ae(.03,.03,.4,6),l);Ie.position.set(0,-.1,.42),Se.add(Ie);for(let oe=0;oe<7;oe++){let me=oe/7*Math.PI*2,L=new O(new Ae(.012,.012,.5,4),l);L.position.set(Math.cos(me)*.12,.3,.42+Math.sin(me)*.12),L.rotation.set(Math.sin(me)*.28,0,-Math.cos(me)*.28),Se.add(L)}let nt=new O(new Lt(.2,.015,6,20),l);nt.rotation.x=Math.PI/2,nt.position.set(0,.52,.42),Se.add(nt);let it=new O(new Ue(.1,8,6),new Dt({color:16747050}));it.position.set(0,.22,.42),Se.add(it);let ft=fn(.75);ft.position.set(0,.5,.42),Se.add(ft),n.push(ft);let V=fn(.45);V.position.set(.03,.72,.42),Se.add(V),n.push(V),i(Se);let Ge=new H(Math.sin(ue),0,Math.cos(ue));f(j+Ge.x*.6,xe+.5,K+Ge.z*.6)};b(-7.55,3,-Xt+.32,0),b(7.55,3,-Xt+.32,0),b(-5,3.1,Xt,Math.PI),b(5,3.1,Xt,Math.PI);for(let j of[-1,1]){let xe=j*3.25,K=-Xt+.85,ue=new O(new Ae(.03,.03,1.55,6),l);ue.position.set(xe,.78,K),i(ue);for(let Se=0;Se<3;Se++){let Ve=Se/3*Math.PI*2,Ie=new O(new we(.04,.04,.4),l);Ie.position.set(xe+Math.cos(Ve)*.15,.08,K+Math.sin(Ve)*.15),Ie.rotation.y=-Ve+Math.PI/2,i(Ie)}r(.7,.04,.05,l,xe,1.55,K);for(let Se of[-.3,-.1,.1,.3])w(xe+Se,1.55,K,.2+Math.abs(Se)*.2)}let I=e.materiau("bois",.2,2,{color:8018496}),T=new Pe({color:12106944,metalness:.85,roughness:.35});r(.12,.1,1.9,c,-tn+.12,2.5,-5.4),r(.12,.1,1.9,c,-tn+.12,.45,-5.4),[-6.1,-5.65,-5.2,-4.75].forEach((j,xe)=>{let K=new O(new Ae(.025,.025,2.9,6),I);if(K.position.set(-tn+.26,1.5,j),i(K),xe%2){let Se=new O(new we(.02,.3,.26),T);Se.position.set(-tn+.26,2.75,j+.12),i(Se)}let ue=new O(new Wt(.05,.35,4),T);ue.position.set(-tn+.26,3.12,j),i(ue)});let v=up(0),C=(j,xe,K,ue)=>{let Se=new O(new rt(1.1,2.75),new Pe({map:v,roughness:.95,transparent:!0,alphaTest:.5,side:un}));if(Se.position.set(j,3.9,xe),Se.rotation.y=K,Se.position.addScaledVector(new H(Math.sin(K),0,Math.cos(K)),.05),i(Se),ue){let Ve=e.modele("bouclier",.95);Ve&&(Ve.position.set(j,3.25,xe),Ve.rotation.y=K,Ve.position.addScaledVector(new H(Math.sin(K),0,Math.cos(K)),.16),i(Ve))}};C(tn,-5.6,-Math.PI/2,!0),C(7.2,Xt,Math.PI,!0),C(-7,Xt,Math.PI,!1);let U=3,z=.84,G=e.materiau("cuir",2,2,{color:15251850,roughness:.7,relief:.8}),Q=new O(new Ae(U,U,.08,96),[c,G,c]);Q.position.y=z,Q.userData.sol=!0,i(Q);let B=new O(new Ae(U+.03,U-.05,.16,96,1,!0),c);B.position.y=z-.1,i(B);let J=new Pe({color:3810324,roughness:.9}),N=new Pe({color:9073752,metalness:.7,roughness:.4}),X=[];for(let j=0;j<8;j++){let xe=j/8*Math.PI*2+Math.PI/8,K=new O(new we(.018,.006,U-.4),J);K.position.set(Math.sin(xe)*(U/2+.2),z+.042,Math.cos(xe)*(U/2+.2)),K.rotation.y=xe,i(K);for(let ue=.5;ue<U-.1;ue+=.22)X.push([Math.sin(xe)*ue,Math.cos(xe)*ue])}for(let j=0;j<120;j++){let xe=j/120*Math.PI*2;X.push([Math.sin(xe)*(U-.08),Math.cos(xe)*(U-.08)])}let Z=new O(new we(.62,.01,.62),new Pe({color:7033398,metalness:.5,roughness:.5}));Z.position.y=z+.045,Z.rotation.y=Math.PI/4,i(Z);for(let j=0;j<4;j++){let xe=j/4*Math.PI*2;X.push([Math.sin(xe)*.4,Math.cos(xe)*.4])}let le=new Ue(.014,6,4),be=new co(le,N,X.length),ke=new ut;X.forEach(([j,xe],K)=>{ke.makeTranslation(j,z+.045,xe),be.setMatrixAt(K,ke)}),i(be);for(let j=0;j<6;j++){let xe=j/6*Math.PI*2;r(.18,z-.08,.18,c,Math.sin(xe)*2.1,(z-.08)/2,Math.cos(xe)*2.1);let K=xe+Math.PI/6,ue=Math.sin(K)*1.82,Se=Math.cos(K)*1.82;r(.1,.12,2.1,c,ue,.18,Se,K+Math.PI/2)}let ne=e.modele("coupes",.22);ne&&(ne.position.set(.55,z+.04,.35),i(ne));let he=e.materiau("bois",1,1,{color:10120780,roughness:.8}),Ne=(j,xe)=>{let K=new Ut;return K.moveTo(-j/2,0),K.lineTo(j/2,0),K.lineTo(0,xe),K.closePath(),new an(K,{depth:.08,bevelEnabled:!1})},ge=U+.6;for(let j=0;j<12;j++){if(j===6)continue;let xe=j===0,K=j/12*Math.PI*2+Math.PI,ue=new Oe;ue.position.set(Math.sin(K)*ge,0,Math.cos(K)*ge),ue.rotation.y=K;let Se=xe?.78:.66,Ve=xe?1.75:1.3,Ie=.5,nt=(ft,V,Ge,oe,me,L)=>{let W=new O(new we(ft,V,Ge),he);W.position.set(oe,me,L),ue.add(W)};nt(Se,.07,.58,0,Ie,0),nt(Se-.08,Ve,.06,0,Ie+Ve/2,.27);for(let ft of[-1,1]){nt(.08,Ie+Ve+.05,.08,ft*Se/2,(Ie+Ve+.05)/2,.27),nt(.07,Ie,.07,ft*(Se/2-.03),Ie/2,-.25),nt(.06,.06,.55,ft*Se/2,Ie+.3,0),nt(.06,.3,.06,ft*Se/2,Ie+.15,-.25);let V=new O(new Wt(.06,.14,4),he);V.position.set(ft*Se/2,Ie+Ve+.12,.27),V.rotation.y=Math.PI/4,ue.add(V)}let it=new O(Ne(Se+.04,xe?.42:.3),he);if(it.position.set(0,Ie+Ve,.23),ue.add(it),xe){let ft=new O(Ne(.4,.22),he);ft.position.set(0,Ie+Ve+.38,.23),ue.add(ft);for(let V of[-1,1]){let Ge=new O(new we(.05,Ve-.2,.02),Vn.OR);Ge.position.set(V*.22,Ie+Ve/2,.235),ue.add(Ge)}}i(ue)}let je={0:{couleur:pn.gueules,couleur2:pn.or,motif:"croix",casque:"heaume",cimier:"couronne",pose:"table",carrure:1.08},1:{couleur:pn.azur,couleur2:pn.argent,motif:"parti",casque:"bec",cimier:"plumet",couleurCimier:15525592,pose:"croise",carrure:1},2:{couleur:pn.sinople,couleur2:pn.or,motif:"fasce",casque:"conique",pose:"table",carrure:.95},3:{couleur:pn.tanne,couleur2:pn.sable,motif:"pal",casque:"chapel",pose:"adosse",carrure:1.12},4:{couleur:pn.pourpre,couleur2:pn.argent,motif:"croix",casque:"barbute",cimier:"boule",pose:"coupe",carrure:.98},5:{couleur:pn.sable,couleur2:pn.or,motif:"parti",casque:"salade",pose:"table",carrure:1.02},7:{couleur:pn.argent,couleur2:pn.gueules,motif:"croix",casque:"heaume",cimier:"cornes",couleurCimier:15129796,pose:"poing",carrure:1.1},8:{couleur:pn.sinople,couleur2:pn.argent,motif:"fasce",casque:"bec",pose:"table",carrure:.94},9:{couleur:pn.azur,couleur2:pn.or,motif:"croix",casque:"conique",cimier:"ailes",couleurCimier:pn.or,pose:"adosse",carrure:1},10:{couleur:11887914,casque:"barbute",cimier:"plumet",couleurCimier:pn.gueules,pose:"croise",carrure:1.05},11:{couleur:pn.gueules,couleur2:pn.azur,motif:"parti",casque:"chapel",pose:"table",carrure:.97}},st=[];for(let[j,xe]of Object.entries(je)){let K=j/12*Math.PI*2+Math.PI,ue=Hp({...xe,phase:j*1.7});ue.groupe.position.set(Math.sin(K)*ge,0,Math.cos(K)*ge),ue.groupe.rotation.y=K,i(ue.groupe),st.push(ue)}let et=new O(new rt(1.1,1.9),new Dt({map:pp()}));et.position.set(-tn+.03,2.6,4.6),et.rotation.y=Math.PI/2,i(et);let mt=new O(new mi(.55,24,0,Math.PI),new Dt({color:11739677}));mt.position.set(-tn+.03,3.55,4.6),mt.rotation.y=Math.PI/2,i(mt),i(new cn(16763034,4,4,2)).position.set(-tn+.8,2.6,4.6);let Re=new Oe;Re.position.set(-7.2,0,4.6),Re.rotation.y=-Math.PI/2;let D=(j,xe,K,ue,Se,Ve,Ie=c)=>{let nt=new O(new we(j,xe,K),Ie);return nt.position.set(ue,Se,Ve),Re.add(nt),nt};D(.12,1.05,.12,0,.525,0),D(.6,.08,.1,0,.04,0),D(.1,.08,.6,0,.04,0);let Xe=D(.72,.04,.5,0,1.12,.02);Xe.rotation.x=.42;let de=new Oe;de.position.set(0,1.16,.03),de.rotation.x=.42,Re.add(de);let ze=new O(new we(.62,.025,.44),new Pe({color:5902354,roughness:.7}));de.add(ze);let Be=new O(new we(.58,.035,.4),[P,P,new Pe({map:mp(),roughness:.9}),P,P,P]);Be.position.y=.028,de.add(Be);let Le=new O(new Wt(.02,.32,4),new Pe({color:15262420,roughness:.9}));Le.position.set(.3,.07,.12),Le.rotation.set(Math.PI/2,0,.9),de.add(Le),i(Re);let Ce=new H(-7.2,0,4.6);w(Ce.x+.05,1.05,Ce.z-.42,.2);let A={type:"livre"};for(let j of[ze,Be,Xe])j.userData.action=A;let M={},Y=[[1,-5,-Xt,0],[4,5,-Xt,0],[5,-tn,-2.2,Math.PI/2],[2,-tn,1.2,Math.PI/2],[6,tn,-3,-Math.PI/2],[3,tn,3,-Math.PI/2],[7,-2.6,Xt,Math.PI]];for(let[j,xe,K,ue]of Y){let Se=Os(j,xe,K,ue);i(Se.groupe),M[j]=Se}let ie=hr(tn,0,-Math.PI/2);i(ie.groupe);let se=[[tn,1.9,5.4,-Math.PI/2],[2.2,1.9,Xt,Math.PI]];s.slice(0,se.length).forEach((j,xe)=>{let[K,ue,Se,Ve]=se[xe];i(Gs(K,ue,Se,Ve,j.replique,j.personnage))});let ce=Fs(0,.5,_+.6,70);i(ce.objet);let Ye=zs({minX:-tn+1,maxX:tn-1,minY:.4,maxY:Vs-1,minZ:-Xt+1,maxZ:Xt-1},220);i(Ye.objet),t.traverse(j=>{if(!j.isMesh||j.userData.ignorerOmbre)return;j.receiveShadow=!0;let xe=[].concat(j.material).every(K=>K.isMeshBasicMaterial);j.castShadow=!j.userData.mur&&!j.userData.sol&&!xe&&j!==m}),g.castShadow=!1;let He=0;return{groupe:t,cases:M,porte:ie,sol:g,lumieresOmbre:{fortes:[h],legeres:[u]},limites:{minX:-tn+.8,maxX:tn-.8,minZ:-Xt+.8,maxZ:Xt-.8},obstacles:[{x:0,z:0,r:ge+.5},{x:0,z:-Xt+.9,r:1.6},{x:-7.2,z:4.6,r:.7},{x:-3.25,z:-Xt+.85,r:.45},{x:3.25,z:-Xt+.85,r:.45}],depart:{x:0,z:5.5,yaw:0,pitch:.02},vueLivre:{x:-8.15,z:4.6,yaw:-Math.PI/2,pitch:-.42},brouillard:919813,animer(j){let xe=Math.min(.05,Math.max(0,j-He));He=j,ks(n,j);for(let K of st)K.animer(j);ce.animer(xe,j),Ye.animer(xe,j),h.intensity=52+10*Math.sin(j*11.7)+6*Math.sin(j*5.3),d.forEach((K,ue)=>{K.intensity=16+2.5*Math.sin(j*(8+ue)+ue*2)+1.5*Math.sin(j*19+ue)})}}}var In=(s,e,t)=>new H(s,e,t),xM=In(0,1,0),ml=null;function yM(){return ml||(ml={tissu:new Pe({vertexColors:!0,roughness:.92}),peau:new Pe({vertexColors:!0,roughness:.62}),or:new Pe({color:13146940,metalness:.85,roughness:.35}),etain:new Pe({color:8158071,metalness:.75,roughness:.5}),oeil:new Pe({color:1840144,roughness:.3})},ml)}var va=new Vt;function xt(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return va.position.set(e,t,n),va.rotation.set(i,r,o),va.scale.set(a,c,l),va.updateMatrix(),s.applyMatrix4(va.matrix),s}function Ma(s,e,t,n,i=10){let r=e.clone().sub(s),o=r.length(),a=new Ae(n,t,o,i),c=new ut().compose(s.clone().add(e).multiplyScalar(.5),new mn().setFromUnitVectors(xM,r.normalize()),In(1,1,1));return a.applyMatrix4(c)}var Ta=class{constructor(){this.p={}}ajouter(e,t,n){var r;let i=t.index?t.toNonIndexed():t;if(i.clearGroups(),e==="tissu"||e==="peau"){let o=new tt(n),a=i.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;i.setAttribute("color",new Gt(c,3))}for(let o of Object.keys(i.attributes))["position","normal","uv","color"].includes(o)||i.deleteAttribute(o);((r=this.p)[e]||(r[e]=[])).push(i)}vers(e){let t=yM();for(let[n,i]of Object.entries(this.p))e.add(new O(Pn(i),t[n]))}},_M={table:(s,e)=>[In(s*.27,e+.3,-.26),In(s*.15,e+.33,-.52)],cuisse:(s,e)=>[In(s*.27,e+.22,0),In(s*.17,e+.12,-.24)],croise:(s,e)=>[In(s*.25,e+.27,-.08),In(-s*.05,e+.33+(s>0?.03:0),-.2)],coupe:(s,e)=>[In(s*.3,e+.36,-.2),In(s*.24,e+.62,-.32)],pain:(s,e)=>[In(s*.25,e+.32,-.22),In(s*.08,e+.4,-.45)]};function _o({robe:s,garniture:e=12095535,manteau:t=null,peau:n=14198920,cheveux:i=3810326,coiffure:r="court",barbe:o=null,couronne:a=null,jupe:c=!1,gauche:l="table",droit:u="table",penche:h=-.08,carrure:d=1,assise:f=.56,phase:g=0,regard:x=0}){let m=new Oe,p=d,E=f,_=new Ta;if(c)_.ajouter("tissu",xt(new we(.4,.16,.5),0,E+.03,-.17),s),_.ajouter("tissu",xt(new Ae(.2,.25,E+.03,16,1,!1,Math.PI/2,Math.PI),0,(E+.03)/2,-.38,0,0,0,1.05,1,.55),s),_.ajouter("tissu",xt(new we(.46,.035,.08),0,.02,-.46),e);else{for(let N of[-1,1]){let X=In(N*.1,E,.03),Z=In(N*.12,E,-.4),le=In(N*.13,.09,-.44);_.ajouter("tissu",Ma(X,Z,.075,.062,10),2892830),_.ajouter("tissu",Ma(Z,le,.055,.045,10),2892830),_.ajouter("tissu",xt(new we(.095,.08,.23),N*.13,.04,-.49),2759184),_.ajouter("tissu",xt(new we(.2,.035,.44),N*.1,E+.08,-.15),s)}_.ajouter("tissu",xt(new we(.36,.26,.025),0,E-.06,-.37),s),_.ajouter("tissu",xt(new we(.37,.03,.03),0,E-.19,-.37),e)}_.vers(m);let y=new Oe;y.position.set(0,E,.03),y.rotation.x=h,m.add(y),y.updateMatrix();let P=y.matrix.clone().invert(),w=N=>N.clone().applyMatrix4(P),b=new Ta,I=(c?.14:.165)*p,T=(c?.165:.2)*p,v=0,C=.5,U=.66,z=N=>I+(T-I)*(N-v)/(C-v);b.ajouter("tissu",xt(new Ae(T,I,C-v,20),0,(v+C)/2,0,0,0,0,1,1,U),s),b.ajouter("tissu",xt(new Ue(T,20,10,0,Math.PI*2,0,Math.PI/2),0,C,0,0,0,0,1,.45,U),s),b.ajouter("tissu",xt(new Lt(.075,.016,6,18),0,C+.065,0,Math.PI/2,0,0,1,.85,1),e),b.ajouter("tissu",xt(new Ae(z(.1)+.01,z(.06)+.01,.045,20),0,.08,0,0,0,0,1,1,U),c?e:3810326),c||b.ajouter("or",xt(new we(.045,.04,.012),0,.08,-(z(.08)+.01)*U-.005)),c&&b.ajouter("tissu",xt(new we(.035,.32,.01),0,.3,-z(.3)*U-.003),e),t&&(b.ajouter("tissu",xt(new Ae(T+.035,T+.08,.58,18,1,!0,-Math.PI/2-.25,Math.PI+.5),0,.27,.01,0,0,0,1,1,.8),t),b.ajouter("or",xt(new Ue(.022,8,6),-.1,C+.03,-.1)),b.ajouter("or",xt(new Ue(.022,8,6),.1,C+.03,-.1)));for(let N of[-1,1]){let X=N<0?l:u,[Z,le]=_M[X](N,E),be=In(N*(T+.02),C-.04,0),ke=w(Z),ne=w(le);b.ajouter("tissu",Ma(be,ke,.058,.05,10),s),b.ajouter("tissu",xt(new Ue(.052,10,8),ke.x,ke.y,ke.z),s),b.ajouter("tissu",Ma(ke,ne,.05,c?.055:.044,10),s),b.ajouter("tissu",Ma(ne.clone().lerp(ke,.12),ne,.05,.05,10),e);let he=ne.clone().sub(ke).normalize(),Ne=ne.clone().addScaledVector(he,.06);if(b.ajouter("peau",xt(new Ue(.04,10,8),Ne.x,Ne.y,Ne.z,0,0,0,.9,.65,1.25),n),X==="coupe"){let ge=Ne.clone().add(In(0,.01,0));b.ajouter("etain",xt(new Ae(.008,.008,.07,6),ge.x,ge.y+.02,ge.z)),b.ajouter("etain",xt(new Ae(.028,.028,.008,12),ge.x,ge.y-.015,ge.z)),b.ajouter("etain",xt(new Ae(.042,.024,.08,14),ge.x,ge.y+.09,ge.z))}X==="pain"&&b.ajouter("tissu",xt(new Ue(.05,10,8),Ne.x,Ne.y+.03,Ne.z-.02,0,0,0,1.3,.6,.8),11037234)}b.ajouter("peau",xt(new Ae(.045,.052,.13,12),0,C+.1,0),n),b.vers(y);let G=new Oe,Q=C+.25;G.position.set(0,Q-.08,0),y.add(G);let B=new Ta,J=.08;B.ajouter("peau",xt(new Ue(.1,20,16),0,J,0,0,0,0,.86,1.12,.98),n),B.ajouter("peau",xt(new Ue(.03,8,6),0,J-.015,-.098,0,0,0,.7,1.1,.9),n);for(let N of[-1,1])B.ajouter("oeil",xt(new Ue(.011,8,6),N*.034,J+.018,-.088)),B.ajouter("tissu",xt(new we(.04,.008,.012),N*.036,J+.042,-.086,0,0,N*.12),r==="guimpe"?6969936:i),B.ajouter("peau",xt(new Ue(.022,8,6),N*.085,J+.005,.005,0,0,0,.5,1,.8),n);if(B.ajouter("tissu",xt(new we(.04,.008,.01),0,J-.058,-.085),8011316),r==="boucle"){B.ajouter("tissu",xt(new Ue(.108,20,12,0,Math.PI*2,0,Math.PI*.55),0,J+.01,.012,.75,0,0,.94,1.08,1.04),i),B.ajouter("tissu",xt(new Ue(.1,16,10),0,J-.01,.03,0,0,0,.9,1,.85),i);let N=7,X=()=>(N=N*16807%2147483647)/2147483647;for(let Z=0;Z<70;Z++){let le=Math.acos(1-X()*1.25),be=X()*Math.PI*2,ke=Math.sin(le)*Math.sin(be),ne=Math.cos(le),he=Math.cos(be)*Math.sin(le);if(he<-.35&&ne<.75||he<0&&ne<.2)continue;let Ne=.02+X()*.012;B.ajouter("tissu",xt(new Ue(Ne,7,5),ke*.104,J+.012+ne*.118,.012+he*.106),i)}}if((r==="court"||r==="long")&&(B.ajouter("tissu",xt(new Ue(.108,20,12,0,Math.PI*2,0,Math.PI*.55),0,J+.01,.012,.8,0,0,.92,1.08,1.04),i),B.ajouter("tissu",xt(new Ue(.1,16,10),0,J-.01,.03,0,0,0,.9,1,.85),i)),r==="long"){B.ajouter("tissu",xt(new Ue(.1,14,12),0,J-.2,.065,.12,0,0,1,2.1,.45),i);for(let N of[-1,1])B.ajouter("tissu",xt(new Ue(.04,10,8),N*.09,J-.14,-.02,.15,0,N*.15,.7,2.4,.8),i)}if(r==="guimpe"&&(B.ajouter("tissu",xt(new Ue(.114,20,14,0,Math.PI*2,0,Math.PI*.62),0,J+.008,.008,.9,0,0,.92,1.08,1.02),15262420),B.ajouter("tissu",xt(new Lt(.083,.028,8,20,Math.PI),0,J-.015,-.012,-.3,0,Math.PI,1,1.12,1),15262420),B.ajouter("tissu",xt(new Ue(.125,20,12,0,Math.PI*2,0,Math.PI*.5),0,J+.012,.03,.75,0,0,.95,1.08,1.02),i),B.ajouter("tissu",xt(new Ae(.115,.18,.32,18,1,!0,-Math.PI/2-.5,Math.PI+1),0,J-.13,.04,0,0,0,1,1,.9),i)),o==="longue"?(B.ajouter("tissu",xt(new Ue(.075,14,10),0,J-.095,-.05,.35,0,0,1.05,1.3,.75),i),B.ajouter("tissu",xt(new Lt(.03,.009,6,14,Math.PI),0,J-.04,-.093,0,0,Math.PI,1,.6,1),i)):o==="courte"&&B.ajouter("tissu",xt(new Ue(.088,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),0,J-.01,-.005,.1,0,0,.92,.85,1.02),i),a){let N=a==="roi",X=r==="guimpe"?.12:.106,Z=J+(N?.075:.07),le=N?8:10;B.ajouter("or",xt(new Ae(X+.004,X,N?.045:.018,22,1,!0),0,Z,.012));for(let be=0;be<le;be++){let ke=be/le*Math.PI*2,ne=Math.sin(ke)*X,he=Math.cos(ke)*X,Ne=Z+(N?.04:.012);N?(B.ajouter("or",xt(new Wt(.018,.055,4),ne,Ne,he+.012,0,ke,0)),B.ajouter("or",xt(new Ue(.011,6,4),ne,Ne+.033,he+.012))):B.ajouter("or",xt(new Ue(.009,6,4),ne,Ne,he+.012))}}return B.vers(G),{groupe:m,animer(N){y.rotation.x=h+.012*Math.sin(N*1.2+g),y.rotation.y=.04*Math.sin(N*.21+g*2.1)+.02*Math.sin(N*.57+g),y.rotation.z=.012*Math.sin(N*.35+g*1.3),y.scale.set(1+.006*Math.sin(N*1.2+g),1,1+.01*Math.sin(N*1.2+g));let X=Math.sin(N*.16+g*1.7);G.rotation.y=x*Math.max(0,X)*.9+.12*Math.sin(N*.43+g),G.rotation.x=.04*Math.sin(N*.31+g*.7)}}}var qt=7.5,Bt=5,Oi=5.6,Eo=1.65,Bp={textures:["mur","sol","bois","bois-sombre"]};function Hd(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function Ud(s,e){let t=new yn(s);return t.colorSpace=Pt,t.anisotropy=4,e&&(t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1])),t}function EM(){let s=Yt(41),e=256,t=512,[n,i]=Hd(e,t);i.fillStyle="#111",i.fillRect(0,0,e,t);let r=["#d0202c","#e0482a","#1f9a3a","#3cc04a","#7a2fc0","#9b4ad8","#2a4cc8","#d0202c","#c81e6e","#e89a22"],o=42;for(let a=-1;a<t/(o/2)+2;a++)for(let c=-1;c<e/o+2;c++){let l=c*o+(a%2?o/2:0),u=a*o/2,h=r[Math.floor(s()*r.length)],d=i.createRadialGradient(l,u,2,l,u,o/2);d.addColorStop(0,"#fff6e0"),d.addColorStop(.25,h),d.addColorStop(1,h),i.fillStyle=d,i.beginPath(),i.moveTo(l,u-o/2),i.lineTo(l+o/2,u),i.lineTo(l,u+o/2),i.lineTo(l-o/2,u),i.closePath(),i.fill(),i.fillStyle=`rgba(0,0,0,${s()*.25})`,i.fill()}i.strokeStyle="#141210",i.lineWidth=4;for(let a=-t;a<e+t;a+=o)i.beginPath(),i.moveTo(a,0),i.lineTo(a+t,t),i.stroke(),i.beginPath(),i.moveTo(a,t),i.lineTo(a+t,0),i.stroke();return i.lineWidth=12,i.strokeRect(0,0,e,t),Ud(n)}function Dd(s,e,t=!0){let n=Yt(e),i=256,r=384,[o,a]=Hd(i,r),c=[];for(let u=0;u<28;u++){let h=u/28*Math.PI*2,d=i*.44*(.82+n()*.2),f=r*.46*(.85+n()*.15),g=t?1-.25*Math.max(0,Math.cos(h*2)):1;c.push([i/2+Math.sin(h)*d*g,r/2-Math.cos(h)*f])}a.beginPath(),c.forEach(([u,h],d)=>d?a.lineTo(u,h):a.moveTo(u,h)),a.closePath(),a.fillStyle=`rgb(${s.join(",")})`,a.fill(),a.save(),a.clip();for(let u=0;u<3800;u++){let h=n()*i,d=n()*r,f=6+n()*16,g=(n()-.5)*70;a.strokeStyle=`rgba(${s.map(x=>Math.max(0,Math.min(255,Math.round(x+g)))).join(",")},0.55)`,a.lineWidth=1+n()*1.5,a.beginPath(),a.moveTo(h,d),a.quadraticCurveTo(h+(n()-.5)*6,d+f/2,h+(n()-.5)*8,d+f),a.stroke()}let l=a.createRadialGradient(i/2,r/2,20,i/2,r/2,r*.55);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.45)"),a.fillStyle=l,a.fillRect(0,0,i,r),a.restore(),Ud(o)}function vM(){let s=Yt(13),e=128,t=64,[n,i]=Hd(e,t);i.fillStyle="#5a3c1c",i.fillRect(0,0,e,t);for(let r=0;r<8;r++)for(let o=0;o<16;o++){let a=150+s()*50;i.fillStyle=`rgb(${a},${a*.72},${a*.4})`;let c=(o+r)%2?0:4;i.fillRect(o*8+1,r*8+c/2,6,6)}return Ud(n,[3,1])}function Op({decor:s=[],res:e}){let t=new Oe,n=[],i=(k,ye=t)=>(ye.add(k),k),r=(k,ye,Te,R,q,te,_e,De=0,Qe=t)=>{let gt=new O(new we(k,ye,Te),R);return gt.position.set(q,te,_e),gt.rotation.y=De,i(gt,Qe)},o=(k,ye,Te=18)=>new O(new Ui(k.map(([R,q])=>new Me(R,q)),Te),ye),a=(k,ye,Te=11117983,R=1.5)=>e.materiau("mur",k,ye,{color:Te,roughness:.95,relief:R}),c=e.materiau("bois-sombre",1,1,{color:5913640,roughness:.72}),l=e.materiau("bois-sombre",3,.5,{color:5190434,roughness:.6}),u=e.materiau("bois",1,1,{color:9069638,roughness:.8}),h=Vn.FER,d=new Pe({color:8158071,metalness:.75,roughness:.5}),f=new Pe({color:7228468,roughness:.55}),g=new Pe({color:11045478,roughness:.6}),x=new Pe({color:15786690,roughness:.6,emissive:2759176});i(new Ni(14080220,1972758,.55));let m=i(new kn(16772829,46,13,.78,.95,1.2));m.position.set(0,5.4,.9),m.target.position.set(0,.8,0),i(m.target),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.bias=-4e-4,m.shadow.normalBias=.02,m.shadow.camera.near=1,m.shadow.camera.far=12;let p=i(new cn(16749640,40,14,1.5));p.position.set(qt-.75,.9,0),p.castShadow=!0,p.shadow.mapSize.set(512,512),p.shadow.bias=-.002,p.shadow.normalBias=.03,p.shadow.camera.near=.3,p.shadow.camera.far=14;let E=i(new cn(16756838,7,6,1.6));E.position.set(0,1.45,0);let _=[],y=(k,ye,Te,R=.22,q=t,te=.035)=>{let _e=new O(new Ae(te,te,R,10),x);_e.position.set(k,ye+R/2,Te),i(_e,q);let De=fn(.2);De.position.set(k,ye+R+.06,Te),i(De,q),n.push(De)},P=new O(new rt(2*qt,2*Bt),e.materiau("sol",2*qt/3.2,2*Bt/3.2,{color:8156267,roughness:1,relief:.9}));P.rotation.x=-Math.PI/2,P.userData.sol=!0,i(P);let w=(k,ye,Te,R)=>{let q=new O(new rt(k,Oi),a(k/3.4,Oi/3.4));return q.position.set(ye,Oi/2,Te),q.rotation.y=R,q.userData.mur=!0,i(q)};w(2*qt,0,-Bt,0),w(2*Bt,-qt,0,Math.PI/2),w(2*Bt,qt,0,-Math.PI/2);let b=4.6,I=new Ut;I.moveTo(-qt,0),I.lineTo(qt,0),I.lineTo(qt,Oi),I.lineTo(-qt,Oi),I.closePath();let T=new pi,v=-b;T.moveTo(v-.95,.001),T.lineTo(v-.95,2.5),T.absarc(v,2.5,.95,Math.PI,0,!0),T.lineTo(v+.95,.001),T.closePath(),I.holes.push(T);let C=new O(new bn(I,24),a(1/3.4,1/3.4));C.position.set(0,0,Bt),C.rotation.y=Math.PI,C.userData.mur=!0,i(C),C.userData.ombrePorteuse=!0;let U=new O(new rt(2*qt,2*Bt),e.materiau("bois-sombre",4,3,{color:3154458}));U.rotation.x=Math.PI/2,U.position.y=Oi,U.userData.mur=!0,i(U);let z=e.materiau("bois",1,4,{color:4863014});for(let k=-qt+1.25;k<qt;k+=2.5)r(.38,.48,2*Bt,z,k,Oi-.24,0);let G=a(4,.12,9406333,1.2);r(2*qt,.24,.12,G,0,.12,-Bt+.06),r(.12,.24,2*Bt,G,qt-.06,.12,0);let Q=.92,B=1.75,J=2.15,N=(k,ye)=>{let Te=new Ut;return Te.moveTo(-k/2,0),Te.lineTo(k/2,0),Te.lineTo(k/2,ye),Te.absarc(-k/2,ye,k,0,Math.PI/3,!1),Te.absarc(k/2,ye,k,2*Math.PI/3,Math.PI,!1),Te.closePath(),Te},X=new bn(N(Q,B),16);{let k=X.attributes.uv,ye=X.attributes.position,Te=B+Q*.866;for(let R=0;R<k.count;R++)k.setXY(R,(ye.getX(R)+Q/2)/Q,ye.getY(R)/Te)}let Z=new Dt({map:EM(),color:15263976}),le=N(Q+.36,B);le.holes.push(N(Q,B));let be=new an(le,{depth:.24,bevelEnabled:!1,curveSegments:16}),ke=a(1/1.6,1/1.6,12235944);for(let k of[-1.3,1.3]){let ye=new O(X,Z);ye.position.set(k,J,-Bt+.03),i(ye);let Te=new O(be,ke);Te.position.set(k,J,-Bt),i(Te),r(Q+.6,.14,.34,ke,k,J-.07,-Bt+.17)}let ne=i(new kn(12897535,14,8,.75,.9,1.5));ne.position.set(0,3.6,-Bt+.25),ne.target.position.set(0,.6,-.6),i(ne.target);let he=new Oe;he.position.set(qt,0,0),he.rotation.y=-Math.PI/2,i(he);let Ne=a(.2,.6,12235172);for(let k of[-1,1])r(.5,1.95,.85,Ne,k*1.35,.975,.42,0,he),r(.62,.16,.95,Ne,k*1.35,1.95,.47,0,he);let ge=new O(new rt(2.3,2),new Pe({color:1379592,roughness:1}));ge.position.set(0,1,.02),i(ge,he),r(3.3,.42,1,a(1,.15,12761515),0,2.24,.5,0,he);let je=new Ut;je.moveTo(0,0),je.lineTo(.98,0),je.lineTo(.5,Oi-2.45),je.lineTo(0,Oi-2.45),je.closePath();let st=new an(je,{depth:3,bevelEnabled:!1});st.rotateY(-Math.PI/2),st.translate(1.5,2.45,0),i(new O(st,a(.9,.9,13616824)),he),r(3.5,.1,1.12,a(1,.1,10393227),0,2.5,.56,0,he),r(2.9,.08,1.4,a(1,.45,8616560),0,.04,.85,0,he);for(let k of[-.42,0,.42]){let ye=new O(new Ae(.1,.11,.95,8),c);ye.rotation.z=Math.PI/2,ye.rotation.y=k*.6,ye.position.set(k*.3,.2+Math.abs(k)*.05,.6),i(ye,he)}for(let k of[-.65,.65])r(.05,.45,.6,h,k,.25,.6,0,he);for(let[k,ye,Te]of[[0,1.1,.55],[-.42,.8,.45],[.42,.85,.45],[.12,.55,.85]]){let R=fn(ye);R.position.set(k,Te,.6),i(R,he),n.push(R)}for(let[k,ye]of[[-1.25,.2],[1.2,.26]])y(k,2.55,.75,ye,he);{let k=o([[0,0],[.06,0],[.075,.08],[.06,.17],[.04,.2],[.045,.22],[0,.2]],f);k.position.set(-.8,2.55,.7),i(k,he)}let et=(k,ye,Te,R=!0,q=7.5)=>{let te=new Oe;te.position.set(k,2.35,ye),te.rotation.y=Te,r(.07,.55,.03,h,0,0,.015,0,te),r(.04,.04,.32,h,0,-.12,.17,0,te);let _e=new O(new Ae(.16,.12,.03,16),h);_e.position.set(0,-.1,.34),te.add(_e);for(let[De,Qe,gt]of[[-.09,0,.2],[.09,0,.26],[0,.08,.16]])y(De,-.085,.34+Qe,gt,te,.025);if(i(te),R){let De=i(new cn(16764824,11,q,1.5));De.position.set(k+Math.sin(Te)*.6,2.75,ye+Math.cos(Te)*.6),_.push(De)}};et(-2.55,-Bt,0),et(2.55,-Bt,0),et(-2.3,Bt,Math.PI,!0,5.5),et(2.2,Bt,Math.PI,!1),et(-qt,-1.9,Math.PI/2,!1),et(-qt,1.9,Math.PI/2,!1),et(-5.6,Bt,Math.PI,!1);let mt=(k,ye,Te,R,q,te,_e)=>{let De=new O(new rt(q,te),new Pe({map:_e,roughness:1,transparent:!0,alphaTest:.4,side:un}));return De.position.set(k,ye,Te),De.rotation.y=R,De.position.addScaledVector(new H(Math.sin(R),0,Math.cos(R)),.06),De.rotation.z=k%1*.05,i(De)},ve=new O(new Ae(.03,.03,2.2,8),u);ve.rotation.z=Math.PI/2,ve.position.set(-4,3.15,Bt-.14),i(ve);for(let k of[-1,1])r(.05,.2,.15,h,-4+k*.95,3.2,Bt-.08);mt(-4.5,2.45,Bt,Math.PI,.85,1.4,Dd([214,196,160],3)),mt(-3.55,2.5,Bt,Math.PI,.8,1.3,Dd([190,168,130],8)),mt(qt,2.55,-3.3,-Math.PI/2,1.35,1.9,Dd([72,52,38],21,!1));let Re=new Oe;Re.position.set(-4,0,Bt-.36),i(Re),r(1.7,.08,.6,c,0,.86,0,0,Re);for(let k of[-1,1])for(let ye of[-1,1])r(.09,.82,.09,c,k*.76,.41,ye*.23,0,Re);r(1.5,.06,.4,c,0,.2,0,0,Re);{let k=o([[0,0],[.07,0],[.09,.06],[.1,.15],[.085,.24],[.05,.3],[.045,.34],[.058,.36],[0,.33]],f);k.position.set(-.45,.9,0),Re.add(k)}{let k=o([[0,0],[.09,0],[.16,.05],[.19,.1],[.17,.1],[.14,.06],[0,.03]],d);k.position.set(.15,.9,0),Re.add(k)}let D=(k,ye,Te,R,q,te=.13)=>{let _e=new O(new Ae(.05,.09,.04,14),h);_e.position.set(k,ye+.02,Te),i(_e,q);let De=new O(new Ae(.014,.014,.26,6),h);De.position.set(k,ye+.15,Te),i(De,q),r(te*(R-1)+.05,.025,.025,h,k,ye+.28,Te,0,q);for(let Qe=0;Qe<R;Qe++){let gt=(Qe-(R-1)/2)*te,Tt=new O(new Ae(.035,.02,.03,10),h);Tt.position.set(k+gt,ye+.3,Te),i(Tt,q),y(k+gt,ye+.31,Te,.16+Qe*7%3*.05,q,.022)}};D(.6,.9,.05,2,Re);let Xe=new Oe;Xe.position.set(-qt+.3,0,-3.3),Xe.rotation.y=Math.PI/2,i(Xe),r(1.7,.95,.55,c,0,.475,0,0,Xe);for(let k of[-.42,.42]){r(.74,.7,.02,e.materiau("bois-sombre",.5,.5,{color:4074012}),k,.5,.28,0,Xe);let ye=new O(new Lt(.035,.008,6,12),h);ye.position.set(k*.35,.55,.3),Xe.add(ye)}r(1.76,.05,.6,c,0,.97,0,0,Xe);for(let k of[-1,1])r(.07,1.3,.3,c,k*.83,1.65,-.12,0,Xe);r(1.72,1.3,.03,c,0,1.65,-.27,0,Xe);for(let k of[1.45,2])r(1.6,.04,.3,c,0,k,-.12,0,Xe);r(1.85,.1,.36,c,0,2.33,-.1,0,Xe);for(let[k,ye]of[[-.55,1.47],[-.15,1.47],[.25,1.47],[-.4,2.02],[0,2.02]]){let Te=new O(new Ae(.17,.17,.015,24),d);Te.rotation.x=Math.PI/2-.22,Te.position.set(k,ye+.18,-.2),Xe.add(Te)}{let k=o([[0,0],[.06,0],[.075,.08],[.06,.17],[.04,.2],[.045,.22],[0,.2]],g);k.position.set(.55,1.47,-.1),Xe.add(k)}{let k=o([[0,0],[.05,0],[.06,.06],[.05,.13],[.03,.16],[0,.15]],f);k.position.set(.45,2.02,-.1),Xe.add(k)}{let k=o([[0,0],[.08,0],[.13,.05],[.15,.09],[.13,.09],[0,.03]],u);k.position.set(.3,.99,.02),Xe.add(k)}let de=.8,ze=de+.045,Be=Yt(17);for(let k=0;k<5;k++){let ye=-.56+k*.28;r(6.4,.09,.274,l,0,de+(Be()-.5)*.006,ye)}for(let k of[-1,1]){for(let ye of[-1,1])r(.16,de-.045,.16,c,k*2.75,(de-.045)/2,ye*.5);r(.12,.1,1.1,c,k*2.75,.2,0)}r(5.5,.12,.1,c,0,.2,0),r(6.3,.1,.06,c,0,de-.09,-.62),r(6.3,.1,.06,c,0,de-.09,.62);let Le=(k,ye)=>{let Te=new Ut,R=k*.9;Te.moveTo(-k/2,0),Te.lineTo(k/2,0),Te.lineTo(k/2,ye);let q=Math.acos((R-k/2)/R);return Te.absarc(k/2-R,ye,R,0,q,!1),Te.absarc(-k/2+R,ye,R,Math.PI-q,Math.PI,!1),Te.closePath(),new an(Te,{depth:.025,bevelEnabled:!1,curveSegments:10})},Ce=e.materiau("bois-sombre",.5,1,{color:2759698,roughness:.85}),A=(k,ye,Te,R=2.15)=>{let q=new Oe;q.position.set(k,0,ye),q.rotation.y=Te;let te=.78,_e=.5,De=(zt,S,F,ee,re,$,We=c)=>{let Ze=new O(new we(zt,S,F),We);return Ze.position.set(ee,re,$),q.add(Ze),Ze};De(te,.08,.6,0,_e,0),De(te-.1,R,.06,0,_e+R/2,.28);for(let zt of[-1,1]){De(.1,_e+R+.05,.1,zt*te/2,(_e+R+.05)/2,.28),De(.09,_e,.09,zt*(te/2-.03),_e/2,-.26),De(.07,.07,.6,zt*te/2,_e+.32,0),De(.08,.32,.08,zt*te/2,_e+.16,-.26);let S=new O(new Wt(.07,.3,4),c);S.position.set(zt*te/2,_e+R+.2,.28),S.rotation.y=Math.PI/4,q.add(S);let F=new O(Le(.22,R*.55),Ce);F.position.set(zt*.15,_e+.28,.245),F.rotation.y=Math.PI,q.add(F)}let Qe=new Ut;Qe.moveTo(-te/2+.05,0),Qe.lineTo(te/2-.05,0),Qe.lineTo(0,.42),Qe.closePath();let gt=new O(new an(Qe,{depth:.08,bevelEnabled:!1}),c);gt.position.set(0,_e+R,.24),q.add(gt);let Tt=new O(new Wt(.05,.18,4),c);return Tt.position.set(0,_e+R+.5,.28),q.add(Tt),De(te-.1,.06,.1,0,_e+R*.62,.25),i(q),q},M=(k,ye,Te)=>{let R=new Oe;R.position.set(k,0,ye),R.rotation.y=Te;let q=.56,te=.48,_e=.62,De=(Qe,gt,Tt,zt,S,F)=>{let ee=new O(new we(Qe,gt,Tt),c);ee.position.set(zt,S,F),R.add(ee)};De(q,.06,.5,0,te,0);for(let Qe of[-1,1]){De(.07,te+_e,.07,Qe*(q/2-.03),(te+_e)/2,.22),De(.06,te,.06,Qe*(q/2-.03),te/2,-.21);let gt=new O(new Ue(.05,8,6),c);gt.position.set(Qe*(q/2-.03),te+_e+.04,.22),R.add(gt)}return De(q-.06,.14,.04,0,te+_e-.1,.22),De(q-.06,.1,.04,0,te+_e*.45,.22),De(q-.06,.05,.05,0,.14,-.21),i(R),R};A(3.85,0,Math.PI/2,1.85),M(-1.9,-1.2,Math.PI+.06),M(0,-1.22,Math.PI),M(1.9,-1.2,Math.PI-.08),M(-1.9,1.2,-.05),M(0,1.25,.1),M(1.9,1.2,.03),M(-3.75,.05,-Math.PI/2+.1);let Y=[],ie=(k,ye,Te,R)=>{let q=_o(R);return q.groupe.position.set(k,0,ye),q.groupe.rotation.y=Te,i(q.groupe),Y.push(q),q};ie(3.85,0,Math.PI/2,{robe:2373214,garniture:12095535,manteau:4857674,peau:14066818,cheveux:3022098,coiffure:"court",barbe:"courte",couronne:"roi",gauche:"table",droit:"coupe",penche:-.04,assise:.58,phase:.3,regard:.5}),ie(1.9,-1.2,Math.PI-.08,{robe:5664842,garniture:13148240,peau:14858138,cheveux:6961694,coiffure:"long",couronne:"reine",jupe:!0,carrure:.92,gauche:"table",droit:"table",penche:-.06,phase:2.1,regard:-.6}),ie(1.9,1.2,.03,{robe:3429770,garniture:9071162,peau:13606012,cheveux:1314832,coiffure:"boucle",carrure:1.12,gauche:"cuisse",droit:"pain",penche:.04,phase:4,regard:.6}),ie(0,-1.22,Math.PI,{robe:5907510,garniture:10123840,peau:14067336,cheveux:2760740,coiffure:"guimpe",jupe:!0,carrure:.98,gauche:"croise",droit:"croise",penche:.02,phase:5.3,regard:-.7});let se=(k,ye,Te,R=0)=>(k.position.set(ye,ze,Te),k.rotation.y=R,i(k)),ce=[[0,0],[.035,0],[.036,.008],[.01,.02],[.008,.09],[.022,.1],[.036,.13],[.04,.17],[.036,.17],[.032,.13],[0,.112]],Ye=[[0,0],[.11,0],[.15,.018],[.14,.02],[.105,.007],[0,.007]],He=(k,ye,Te)=>{let R=new Oe;R.add(o(Ye,d,24));let q=o(ce,d,14);q.position.set(.2,0,.15),R.add(q);let te=new O(new we(.02,.006,.2),d);te.position.set(-.19,.003,0),te.rotation.y=.1,R.add(te),se(R,k,ye,Te)};for(let k of[-1.9,0,1.9])He(k,-.42,0),He(k,.42,Math.PI);He(2.9,0,Math.PI/2),He(-2.9,0,-Math.PI/2);let j=(k,ye,Te,R=f)=>{let q=new Oe;q.add(o([[0,0],[.07,0],[.085,.05],[.095,.13],[.085,.2],[.052,.26],[.046,.3],[.058,.33],[.048,.33],[.036,.29],[0,.28]],R));let te=new O(new Lt(.065,.013,6,12,Math.PI),R);return te.rotation.z=-Math.PI/2,te.position.set(.085,.2,0),q.add(te),se(q,k,ye,Te)};j(-.35,.12,.4),j(-2.35,-.18,2.2,g),j(2.45,.2,-.6),se(o(ce,d,14),-.15,-.05),se(o(ce,d,14),1.35,.15),D(-1.5,ze,.02,3,t,.15),D(1.55,ze,-.03,3,t,.15);let xe=new Pe({color:11037234,roughness:.85}),K=new Pe({color:14729354,roughness:.9}),ue=(k,ye,Te)=>{let R=new O(new Ue(.1,14,10),xe);return R.scale.set(k,ye,Te),R},Se=new Oe,Ve=new O(new we(.55,.03,.3),u);Ve.position.y=.015,Se.add(Ve);let Ie=ue(1.25,.6,1.25);Ie.position.set(-.1,.07,0),Se.add(Ie);let nt=ue(1.9,.5,.7);nt.position.set(.12,.06,.06),nt.rotation.y=.4,Se.add(nt);let it=new O(new Ae(.07,.07,.025,14),K);it.rotation.x=Math.PI/2-.3,it.position.set(.18,.07,-.08),Se.add(it),se(Se,-2.35,.2,.15);let ft=new Oe,V=new O(new Ae(.19,.14,.13,22,1,!0),new Pe({map:vM(),roughness:.9,side:un}));V.position.y=.065,ft.add(V);let Ge=new O(new mi(.14,18),new Pe({color:6965798}));Ge.rotation.x=-Math.PI/2,Ge.position.y=.005,ft.add(Ge);let oe=new O(new Lt(.19,.014,6,20,Math.PI),new Pe({color:9069622,roughness:.9}));oe.position.y=.13,ft.add(oe);for(let[k,ye,Te]of[[-.06,.02,.3],[.07,-.03,1.2],[0,.08,2.1]]){let R=ue(.8,.6,.65);R.position.set(k,.12,ye),R.rotation.y=Te,ft.add(R)}se(ft,.95,.16,.3);let me=new Pe({vertexColors:!0,roughness:.75}),L=(k,ye,Te)=>{let R=Yt(Te),q=[];for(let te=0;te<k;te++){let _e=new zc(.045+R()*.03,0);_e.scale(1.3,.35,.8),_e.rotateY(R()*6),_e.rotateX((R()-.5)*1.2);let De=R()*Math.PI*2,Qe=Math.sqrt(R())*ye;_e.translate(Math.cos(De)*Qe,.03+R()*.06*(1-Qe/ye),Math.sin(De)*Qe);let gt=new tt().setHSL(.25+R()*.06,.6,.1+R()*.1),Tt=new Float32Array(_e.attributes.position.count*3);for(let zt=0;zt<Tt.length;zt+=3)Tt[zt]=gt.r,Tt[zt+1]=gt.g,Tt[zt+2]=gt.b;_e.setAttribute("color",new Gt(Tt,3)),q.push(_e)}return new O(Pn(q.map(te=>te.index?te.toNonIndexed():te)),me)},W=(k,ye,Te)=>{let R=new Oe;R.add(o([[0,0],[.08,0],[.14,.04],[.17,.085],[.155,.085],[.13,.05],[0,.03]],u));let q=L(26,.13,Te);return q.position.y=.04,R.add(q),se(R,k,ye)};W(-.95,-.12,3),W(1.95,.05,9);{let k=new Oe,ye=new O(new Ae(.34,.31,.025,30),d);ye.scale.z=.66,ye.position.y=.012,k.add(ye);let Te=new Ue(.16,20,14),R=Te.attributes.position,q=Yt(5);for(let Qe=0;Qe<R.count;Qe++){let gt=1+(q()-.5)*.12;R.setXYZ(Qe,R.getX(Qe)*gt,R.getY(Qe)*gt,R.getZ(Qe)*gt)}Te.computeVertexNormals();let te=new O(Te,new Pe({color:7027232,roughness:.5}));te.scale.set(1.35,.62,.85),te.position.set(.04,.09,0),k.add(te);let _e=new Pe({color:15260864,roughness:.6});for(let Qe=0;Qe<4;Qe++){let gt=new O(new Ae(.012,.016,.2,6),_e);gt.rotation.z=Math.PI/2+.5,gt.position.set(-.2-Qe*.005,.12,-.08+Qe*.055),k.add(gt)}let De=L(30,.26,12);De.scale.z=.6,De.position.y=.02,k.add(De),se(k,.25,-.05,.1)}{let k=new Oe;k.add(o(Ye.map(([q,te])=>[q*1.35,te]),d,24));let ye=new O(new Ae(.17,.155,.045,28),new Pe({color:12619864,roughness:.85}));ye.position.y=.03,k.add(ye);let Te=new O(new mi(.155,28),new Pe({color:5901336,roughness:.3}));Te.rotation.x=-Math.PI/2,Te.position.y=.0535,k.add(Te);let R=new O(new Lt(.158,.016,6,28),new Pe({color:13606240,roughness:.85}));R.rotation.x=Math.PI/2,R.position.y=.054,k.add(R),se(k,2.25,-.2)}{let k=new O(new Ae(.11,.11,.08,22,1,!1,0,5.2),new Pe({color:14201438,roughness:.7}));k.position.y=.04;let ye=new Oe;ye.add(k),se(ye,-2,-.28,.6);let Te=new Oe;Te.add(o([[0,0],[.07,0],[.12,.04],[.14,.07],[.125,.07],[0,.025]],u));let R=Yt(8);for(let q=0;q<5;q++){let te=new O(new Ue(.038,12,8),new Pe({color:q%2?9050644:11044394,roughness:.45})),_e=q*1.3;te.position.set(Math.cos(_e)*.06*(q>0),.06+(q===0)*.03,Math.sin(_e)*.06*(q>0)),Te.add(te),te.rotation.set(R(),R(),0)}se(Te,-.75,.3)}let ae={};for(let[k,ye,Te,R]of[[8,-.7,Bt,Math.PI],[9,4.6,-Bt,0],[10,-4.5,-Bt,0]]){let q=Os(k,ye,Te,R);i(q.groupe),ae[k]=q}let fe=hr(-qt,0,Math.PI/2,"","retour");i(fe.groupe);let pe=hr(b,Bt,Math.PI,"","porte",{voirAuTravers:!0});i(pe.groupe);let Ee=MM({res:e,xPorte:b,zMur:Bt,flammes:n,add:i,bougie:y});pe.parcours=Ee.parcours;let Fe=[[-qt,1.9,3.4,Math.PI/2],[qt,1.9,3.3,-Math.PI/2]];s.slice(0,Fe.length).forEach((k,ye)=>{let[Te,R,q,te]=Fe[ye];i(Gs(Te,R,q,te,k.replique,k.personnage))});let qe=Fs(qt-.6,.5,0,60);qe.objet.rotation.y=-Math.PI/2,qe.objet.position.set(qt-.6+0,0,-(qt-.6)),i(qe.objet);let Et=zs({minX:-qt+1,maxX:qt-1,minY:.4,maxY:Oi-1,minZ:-Bt+1,maxZ:Bt-1},200);i(Et.objet),t.traverse(k=>{if(!k.isMesh||k.userData.ignorerOmbre)return;k.receiveShadow=!0;let ye=[].concat(k.material).every(Te=>Te.isMeshBasicMaterial);k.castShadow=(!k.userData.mur||k.userData.ombrePorteuse)&&!k.userData.sol&&!ye&&k!==U}),P.castShadow=!1;let $t=0;return{groupe:t,cases:ae,porte:pe,porteRetour:fe,sol:P,entree:{x:-5.4,z:0,yaw:-Math.PI/2-.24,pitch:0},depart:{x:-5.6,z:-.4,yaw:-Math.PI/2-.3,pitch:0},lumieresOmbre:{fortes:[p],legeres:[m]},limites:{minX:-qt+.8,maxX:qt-.8,minZ:-Bt+.8,maxZ:Bt-.8},obstacles:[{x:-2.2,z:0,r:2},{x:0,z:0,r:2},{x:2.2,z:0,r:2},{x:qt-.6,z:0,r:1.5},{x:-qt+.4,z:-3.3,r:.95},{x:-4,z:Bt-.4,r:.95}],brouillard:723208,animer(k){let ye=Math.min(.05,Math.max(0,k-$t));$t=k,ks(n,k),qe.animer(ye,k),Et.animer(ye,k),p.intensity=40+8*Math.sin(k*11.7)+5*Math.sin(k*5.3),E.intensity=7+.8*Math.sin(k*13.1)+.5*Math.sin(k*7.7),_.forEach((Te,R)=>{Te.intensity=11+1.5*Math.sin(k*(9+R)+R*2)+Math.sin(k*21+R)}),Ee.animer(k);for(let Te of Y)Te.animer(k)}}}function MM({res:s,xPorte:e,zMur:t,flammes:n,add:i,bougie:r}){let a=e,c=t+2.25,l=27,u=18,h=.18,d=Math.PI*2/u,f=.45,g=1.05,x=9,m=(Le,Ce)=>({x:a-Ce*Math.sin(Le),z:c-Ce*Math.cos(Le)}),p=s.materiau("mur",2*Math.PI*2/3.4,x/3.4,{color:10393484,roughness:.95,relief:1.5,side:An}),E=s.materiau("sol",1/1.6,1/1.6,{color:10919312,roughness:1,relief:.9}),_=.95,y=c-Math.sqrt(2*2-_*_)+.08,P=s.materiau("mur",.4,1.1,{color:10393484,roughness:.95,relief:1.5});for(let Le of[-1,1]){let Ce=new O(new rt(y-t,3.6),P);Ce.position.set(a+Le*_,1.8,(t+y)/2),Ce.rotation.y=-Le*Math.PI/2,i(Ce)}let w=new O(new rt(2*_,y-t),P);w.rotation.x=Math.PI/2,w.position.set(a,3.6,(t+y)/2),i(w);let b=new O(new rt(2*_,y-t+.1),E);b.rotation.x=-Math.PI/2,b.position.set(a,.001,(t+y)/2),i(b);let I=Math.asin(_/2)+.02,T=new O(new Ae(2,2,3.6,40,1,!0,Math.PI+I,Math.PI*2-2*I),p);T.position.set(a,1.8,c),i(T);let v=p.clone();v.map=p.map.clone(),v.map.repeat.set(2*Math.PI*2/3.4,(x-3.6)/3.4),v.map.needsUpdate=!0;let C=new O(new Ae(2,2,x-3.6,40,1,!0),v);C.position.set(a,3.6+(x-3.6)/2,c),i(C);let U=new O(new mi(2,32),E);U.rotation.x=-Math.PI/2,U.position.set(a,.002,c),i(U);let z=new O(new mi(2,32),s.materiau("bois-sombre",1,1,{color:2760214}));z.rotation.x=Math.PI/2,z.position.set(a,x-.6,c),i(z);let G=new O(new Ae(.2,.22,x,16),s.materiau("mur",.4,2.6,{color:10919570,roughness:.95}));G.position.set(a,x/2,c),i(G);let Q=[],B=(Le,Ce,A,M)=>{let Y=new Ut,ie=4,se=(ce,Ye)=>{let He=m(ce,Ye);return[He.x-a,-(He.z-c)]};Y.moveTo(...se(Le,A));for(let ce=0;ce<=ie;ce++)Y.lineTo(...se(Le+(Ce-Le)*(ce/ie),M));return Y.lineTo(...se(Ce,A)),Y.closePath(),Y},J=(Le,Ce,A,M,Y=.18,ie=2)=>{let se=new an(B(Le,Ce,Y,ie),{depth:M,bevelEnabled:!1});se.rotateX(-Math.PI/2),se.translate(a,A-M,c),Q.push(se)};for(let Le=0;Le<l;Le++){let Ce=f+Le*d;J(Ce,Ce+d+.01,(Le+1)*h,.34)}let N=f+l*d,X=l*h;J(N,N+1.7,X,.4);let Z=new O(Pn(Q),E);i(Z);let le=new Dt({color:6123414});for(let[Le,Ce]of[[2.4,2.2],[5.6,4],[8.6,5.9]]){let A=m(Le,1.98),M=new O(new rt(.11,.85),le);M.position.set(A.x,Ce,A.z),M.lookAt(a,Ce,c),i(M);let Y=new O(new rt(.42,1.15),new Pe({color:2762274,roughness:1})),ie=m(Le,2-.01);Y.position.set(ie.x,Ce,ie.z),Y.lookAt(a,Ce,c),i(Y),Y.renderOrder=-1,M.position.addScaledVector(new H(a-A.x,0,c-A.z).normalize(),.004)}let be=Vn.FER,ke=(Le,Ce,A)=>{let M=m(Le,1.95),Y=new H(a-M.x,0,c-M.z).normalize(),ie=new Oe;ie.position.set(M.x,Ce,M.z),ie.lookAt(a,Ce,c);let se=new O(new we(.07,.07,.28),be);se.position.set(0,0,.14),ie.add(se);let ce=new O(new Ae(.035,.028,.5,8),new Pe({color:4072980,roughness:.9}));ce.position.set(0,.14,.3),ce.rotation.x=.3,ie.add(ce);let Ye=fn(.55);Ye.position.set(0,.48,.38),ie.add(Ye),n.push(Ye);let He=fn(.32);if(He.position.set(.02,.62,.38),ie.add(He),n.push(He),i(ie),A){let j=new cn(16756848,6,6,1.5);return j.position.set(M.x+Y.x*.6,Ce+.45,M.z+Y.z*.6),i(j),j}return null},ne=ke(4.7,3.6,!0);ke(1.9,2.1,!1),ke(N-1.4,X+1.9,!1);let he=N+.95,Ne=m(he,2-.17),ge=new Oe;ge.position.set(Ne.x,X,Ne.z),ge.lookAt(a,X,c),i(ge);let je=new Ut;je.moveTo(-.5,0),je.lineTo(.5,0),je.lineTo(.5,1.9),je.absarc(0,1.9,.5,0,Math.PI,!1),je.closePath();let st=new O(new bn(je,12),new Dt({color:16761466}));st.position.z=.01,ge.add(st);let et=new Pe({color:5913122,roughness:.85}),mt=new Oe;mt.position.set(-.5,0,.03),mt.rotation.y=-.45,ge.add(mt);let ve=new O(new we(1,1.9,.06),et);ve.position.set(.5,.95,0),mt.add(ve);let Re=new O(new Ae(.5,.5,.06,16,1,!1,-Math.PI/2,Math.PI),et);Re.rotation.x=-Math.PI/2,Re.position.set(.5,1.9,0),mt.add(Re);for(let Le of[.4,1.5]){let Ce=new O(new we(.9,.06,.02),be);Ce.position.set(.5,Le,.04),mt.add(Ce)}let D=new Pe({color:8747626,roughness:.95});for(let Le of[-1,1]){let Ce=new O(new we(.18,1.9,.2),D);Ce.position.set(Le*.59,.95,.06),ge.add(Ce)}let Xe=new O(new Lt(.59,.1,6,16,Math.PI),D);Xe.position.set(0,1.9,.06),ge.add(Xe);let de=fn(1.6);de.material.opacity=.35,de.position.set(0,1.1,.4),ge.add(de);let ze=[{x:e,y:Eo,z:t-2.4},{x:e,y:Eo,z:t-1},{x:e,y:Eo,z:t+.45},{x:e-.12,y:Eo,z:c-g-.05}],Be=Le=>Le<f?0:Math.min(X,((Le-f)/d+.5)*h);for(let Le=.45;Le<=N+.35;Le+=.32){let Ce=m(Le,g);ze.push({x:Ce.x,y:Eo+Be(Le),z:Ce.z})}for(let[Le,Ce]of[[he-.3,.62],[he,.5],[he,.68]]){let A=m(Le,Ce);ze.push({x:A.x,y:Eo+X,z:A.z})}return{parcours:{points:ze,duree:8.5},animer(Le){ne&&(ne.intensity=6+.9*Math.sin(Le*10.3)+.8*Math.sin(Le*23))}}}var dr=null;function SM(){if(dr)return dr;let s=256,e=1536,t=document.createElement("canvas");t.width=s,t.height=e,Fp(t,s,e),dr=new yn(t),dr.colorSpace=Pt,dr.anisotropy=4;try{document.fonts.check(`150px ${as}`)||document.fonts.load(`150px ${as}`).then(()=>{Fp(t,s,e),dr.needsUpdate=!0}).catch(()=>{})}catch{}return dr}function Fp(s,e,t){let n=s.getContext("2d"),i=Yt(53);n.fillStyle="#7c1418",n.fillRect(0,0,e,t);for(let h=0;h<5e3;h++)n.fillStyle=`rgba(${i()<.5?"0,0,0":"255,190,170"},${i()*.05})`,n.fillRect(i()*e,i()*t,2,2);n.fillStyle="#c9a046",n.fillRect(10,0,8,t-60),n.fillRect(e-18,0,8,t-60),n.fillStyle="#e2bb5a",n.fillRect(24,0,3,t-60),n.fillRect(e-27,0,3,t-60);let r=250;n.fillStyle="#e2b74e",n.beginPath(),n.moveTo(62,r+34),n.lineTo(62,r-8),n.lineTo(92,r+14),n.lineTo(e/2,r-34),n.lineTo(e-92,r+14),n.lineTo(e-62,r-8),n.lineTo(e-62,r+34),n.closePath(),n.fill(),n.fillRect(58,r+34,e-116,14);for(let h of[62,e/2,e-62])n.beginPath(),n.arc(h,h===e/2?r-40:r-14,8,0,7),n.fill();let o=e/2,a=470,c=170,l=210,u=()=>{n.beginPath(),n.moveTo(o-c/2,a-l/2),n.lineTo(o+c/2,a-l/2),n.lineTo(o+c/2,a),n.quadraticCurveTo(o+c/2-6,a+l*.38,o,a+l/2),n.quadraticCurveTo(o-c/2+6,a+l*.38,o-c/2,a),n.closePath()};u(),n.fillStyle="#e2b74e",n.fill(),n.save(),n.translate(o,a),n.scale(.88,.88),n.translate(-o,-a),u(),n.fillStyle="#6a1014",n.fill(),n.restore(),n.fillStyle="#ecc35c",n.font=`150px ${as}`,n.textAlign="center",n.textBaseline="middle",n.fillText("K",o,a-4),n.fillStyle="#c9a046",n.fillRect(e/2-5,610,10,t-720);for(let h=700;h<t-140;h+=150)n.fillStyle="#e2b74e",n.beginPath(),n.moveTo(e/2,h-22),n.lineTo(e/2+18,h),n.lineTo(e/2,h+22),n.lineTo(e/2-18,h),n.closePath(),n.fill();n.fillStyle="#c9a046",n.fillRect(0,t-64,e,14);for(let h=2;h<e;h+=6)n.fillStyle=h%12?"#b8903a":"#e2bb5a",n.fillRect(h,t-50,3,50);for(let h=0;h<e;h+=43){let d=n.createLinearGradient(h,0,h+43,0);d.addColorStop(0,"rgba(0,0,0,0.18)"),d.addColorStop(.5,"rgba(255,255,255,0.04)"),d.addColorStop(1,"rgba(0,0,0,0.18)"),n.fillStyle=d,n.fillRect(h,0,43,t)}}function Sa({largeur:s=.95,hauteur:e=6,yHaut:t=6.3,ancre:n=-1,lueur:i=0,phase:r=0,portion:o=1}={}){let l=new rt(s,e,10,30);if(l.translate(0,-e/2,0),o!==1){let E=l.attributes.uv;for(let _=0;_<E.count;_++)E.setY(_,E.getY(_)*o)}let u=l.attributes.position,h=Float32Array.from(u.array),d=SM(),f=new O(l,new Pe({map:d,roughness:.95,side:hi})),g=new O(l,new Pe({map:d,color:5910576,roughness:1,side:An,emissive:i?16777215:0,emissiveMap:i?d:null,emissiveIntensity:i})),x=new Oe;x.add(f,g);let m=(E,_,y)=>{let P=Math.max(0,Math.min(1,(y-E)/(_-E)));return P*P*(3-2*P)},p=-1;return{groupe:x,face:f,dos:g,deformer(E,_=0,y=1,P=1){let w=Math.round(_*1e3);for(let b=0;b<u.count;b++){let I=h[b*3],T=h[b*3+1],v=I*-n/s+.5,C=-T/e,U=t+T,z=_*.8*(1-m(2.1,4.2,U)),G=-n*(v*s*(1-z)-s/2),Q=P*.018*C*Math.sin(E*1.3+r+C*3.2+v*1.4),B=z*.07*Math.sin(v*Math.PI*5)*(.4+.6*v),J=y*z*.28*Math.sin(v*Math.PI*.5);u.setXYZ(b,G,T+z*.12*v*C,Q+B+J)}u.needsUpdate=!0,w!==p&&(l.computeVertexNormals(),p=w)}}}var Ot=4,Ft=3.5,si=4.3,gl=1.65,ln=.87,Nd=1.95,Bd=-2.3,bM=[{texte:"Apprendre \xE0 Perceval \xE0 tirer \xE0 l'arc.",note:"Penser \xE0 mettre un casque."},{texte:"Trouver une excuse pour ne pas aller \xE0 la F\xEAte de l'Hiver."},{texte:"R\xE9cup\xE9rer 884 charrettes de bouse pour l'anniversaire de Merlin."}],wM={texte:"D\xE9placer le lit avant de partir en voyage\u2011campagne.",note:"Elle insiste."},Od={parchemin:75,grincement:150},zp="kaamelott-avent-chambre-passage-trouve",Vp={textures:["mur","sol","bois","bois-sombre"]};function fr(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function pr(s,e){let t=new yn(s);return t.colorSpace=Pt,t.anisotropy=4,e&&(t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1])),t}var RM=s=>Math.max(0,Math.min(255,Math.round(s)));function Gp(s,e,t=null){let n=Yt(e),i=512,r=256,[o,a]=fr(i,r);if(a.fillStyle=`rgb(${s.join(",")})`,a.fillRect(0,0,i,r),t)for(let c=0;c<14;c++){let l=n()*i,u=n()*r,h=30+n()*50,d=a.createRadialGradient(l,u,4,l,u,h);d.addColorStop(0,`rgba(${t.join(",")},0.65)`),d.addColorStop(1,`rgba(${t.join(",")},0)`),a.fillStyle=d,a.fillRect(l-h,u-h,h*2,h*2)}for(let c=0;c<9e3;c++){let l=n()*i,u=n()*r,h=6+n()*14,d=(n()-.5)*80;a.strokeStyle=`rgba(${s.map(f=>RM(f+d)).join(",")},0.5)`,a.lineWidth=1+n()*1.4,a.beginPath(),a.moveTo(l,u),a.quadraticCurveTo(l+(n()-.5)*6,u+h/2,l+(n()-.5)*9,u+h),a.stroke()}return pr(o)}function AM(s=4){let e=Yt(s),t=256,n=256,[i,r]=fr(t,n);r.fillStyle="#ece6da",r.fillRect(0,0,t,n);for(let o=0;o<n;o+=2)r.fillStyle=`rgba(120,105,80,${.03+e()*.04})`,r.fillRect(0,o,t,1);for(let o=0;o<t;o+=2)r.fillStyle=`rgba(120,105,80,${.02+e()*.03})`,r.fillRect(o,0,1,n);for(let o=0;o<9;o++){let a=e()*t,c=10+e()*30,l=r.createLinearGradient(a-c,0,a+c,0);l.addColorStop(0,"rgba(90,75,55,0)"),l.addColorStop(.5,"rgba(90,75,55,0.10)"),l.addColorStop(1,"rgba(90,75,55,0)"),r.fillStyle=l,r.fillRect(a-c,0,2*c,n)}return pr(i)}function CM(){let s=Yt(29),e=256,t=256,[n,i]=fr(e,t);i.fillStyle="#7e1418",i.fillRect(0,0,e,t);for(let r=0;r<2500;r++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,200,180"},${s()*.06})`,i.fillRect(s()*e,s()*t,2,2);for(let r=0;r<7;r++){let o=(r+.5)*(e/7)+(s()-.5)*10,a=14,c=i.createLinearGradient(o-a,0,o+a,0);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.25)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(o-a,t*.45,2*a,t)}return i.fillStyle="#b8902f",i.fillRect(0,t-14,e,6),pr(n)}function PM(){let s=Yt(61),e=512,t=384,[n,i]=fr(e,t);i.fillStyle="#5a1c16",i.fillRect(0,0,e,t),i.strokeStyle="#c09048",i.lineWidth=10,i.strokeRect(22,22,e-44,t-44),i.strokeStyle="#1f2c48",i.lineWidth=14,i.strokeRect(44,44,e-88,t-88),i.fillStyle="#2a3a5a";for(let r=0;r<4;r++)for(let o=0;o<3;o++){let a=120+r*92,c=120+o*72;i.beginPath(),i.moveTo(a,c-26),i.lineTo(a+34,c),i.lineTo(a,c+26),i.lineTo(a-34,c),i.closePath(),i.fill(),i.fillStyle="#c09048",i.fillRect(a-4,c-4,8,8),i.fillStyle="#2a3a5a"}for(let r=0;r<9e3;r++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,230,200"},${s()*.08})`,i.fillRect(s()*e,s()*t,2,2);return pr(n)}function IM(){let s=Yt(73),e=256,t=512,[n,i]=fr(e,t),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#30436e"),r.addColorStop(1,"#151d33"),i.fillStyle=r,i.fillRect(0,0,e,t);let o=i.createRadialGradient(170,110,4,170,110,70);o.addColorStop(0,"#f4f2e6"),o.addColorStop(.25,"#d8dcec"),o.addColorStop(1,"rgba(120,140,190,0)"),i.fillStyle=o,i.fillRect(0,0,e,t);for(let a=0;a<40;a++)i.fillStyle=`rgba(255,255,255,${.3+s()*.6})`,i.fillRect(s()*e,s()*t*.6,2,2);for(let a=0;a<16;a++)for(let c=0;c<8;c++)i.fillStyle=`rgba(255,255,255,${s()*.06})`,i.fillRect(c*32+2,a*32+2,28,28);i.strokeStyle="#121010",i.lineWidth=4;for(let a=0;a<=e;a+=32)i.beginPath(),i.moveTo(a,0),i.lineTo(a,t),i.stroke();for(let a=0;a<=t;a+=32)i.beginPath(),i.moveTo(0,a),i.lineTo(e,a),i.stroke();return i.lineWidth=14,i.strokeRect(0,0,e,t),pr(n)}function LM(){let s=Yt(91),e=512,t=256,[n,i]=fr(e,t);i.clearRect(0,0,e,t);for(let o of[18,t-22])for(let a=0;a<12;a++){let c=o+(s()-.5)*26;i.strokeStyle=`rgba(225,215,195,${.1+s()*.18})`,i.lineWidth=1+s()*2,i.beginPath(),i.moveTo(0,c);for(let l=0;l<=e;l+=32)i.lineTo(l,c+(s()-.5)*3);i.stroke()}let r=i.createLinearGradient(0,0,e,0);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.12,"rgba(0,0,0,1)"),r.addColorStop(.8,"rgba(0,0,0,0.85)"),r.addColorStop(1,"rgba(0,0,0,0)"),i.globalCompositeOperation="destination-in",i.fillStyle=r,i.fillRect(0,0,e,t),pr(n)}function kp(s){let e=Yt(s),t=256,n=320,[i,r]=fr(t,n),o=r.createRadialGradient(t/2,n/2,10,t/2,n/2,t);o.addColorStop(0,"#f2e6c6"),o.addColorStop(1,"#cdb07a"),r.fillStyle=o,r.fillRect(0,0,t,n),r.strokeStyle="rgba(70,40,15,0.8)",r.lineWidth=2;for(let a=40;a<n-30;a+=24){let c=26+e()*10,l=t-30-e()*70;for(;c<l;){let u=8+e()*26;r.beginPath(),r.moveTo(c,a+(e()-.5)*2),r.lineTo(c+u,a+(e()-.5)*2),r.stroke(),c+=u+6}}return pr(i)}function Wp({decor:s=[],res:e,moteur:t}){let n=new Oe,i=[],r=(R,q=n)=>(q.add(R),R),o=(R,q,te,_e,De,Qe,gt,Tt=0,zt=n)=>{let S=new O(new we(R,q,te),_e);return S.position.set(De,Qe,gt),S.rotation.y=Tt,r(S,zt)},a=(R,q,te=18)=>new O(new Ui(R.map(([_e,De])=>new Me(_e,De)),te),q),c=(R,q,te=10723482,_e=1.6)=>e.materiau("mur",R,q,{color:te,roughness:.95,relief:_e}),l=e.materiau("bois-sombre",1,1,{color:4074014,roughness:.7}),u=e.materiau("bois-sombre",.35,1.2,{color:4862498,roughness:.72}),h=e.materiau("bois-sombre",1.4,.4,{color:4074014,roughness:.7,emissive:16758864,emissiveIntensity:0});h.emissiveMap=h.map;let d=e.materiau("bois-sombre",1,1,{color:5913640,roughness:.75}),f=e.materiau("bois",1,1,{color:9069638,roughness:.8}),g=Vn.FER,x=Vn.OR,m=AM(),p=new Pe({map:m,color:15920870,roughness:.9}),E=new Pe({color:15786690,roughness:.6,emissive:2759176}),_=new Pe({color:8158071,metalness:.75,roughness:.5});r(new Ni(11121868,1709330,.5));let y=r(new kn(16770764,34,12,.72,.95,1.2));y.position.set(ln-.6,si-.15,.3),y.target.position.set(ln+.6,.7,-Ft+1.2),r(y.target),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.bias=-4e-4,y.shadow.normalBias=.02,y.shadow.camera.near=1,y.shadow.camera.far=12;let P=r(new cn(16749640,30,12,1.5));P.position.set(-Ot+.75,.85,0),P.castShadow=!0,P.shadow.mapSize.set(512,512),P.shadow.bias=-.002,P.shadow.normalBias=.03,P.shadow.camera.near=.3,P.shadow.camera.far=12;let w=r(new cn(16756838,6.5,5.5,1.6));w.position.set(ln-1.45,1.25,-Ft+.85);let b=r(new kn(10466536,20,9,.55,.8,1.4));b.position.set(Ot-.2,3.2,Bd),b.target.position.set(Ot-1.9,0,Bd+1.3),r(b.target);let I=[],T=(R,q,te,_e=.22,De=n,Qe=.035)=>{let gt=new O(new Ae(Qe,Qe,_e,10),E);gt.position.set(R,q+_e/2,te),r(gt,De);let Tt=fn(.2);Tt.position.set(R,q+_e+.06,te),r(Tt,De),i.push(Tt)},v=new O(new rt(2*Ot,2*Ft),e.materiau("sol",2*Ot/3.2,2*Ft/3.2,{color:7827562,roughness:1,relief:.9}));v.rotation.x=-Math.PI/2,v.userData.sol=!0,r(v);let C=(R,q,te,_e)=>{let De=new O(new rt(R,si),c(R/3,si/3));return De.position.set(q,si/2,te),De.rotation.y=_e,De.userData.mur=!0,r(De)};C(2*Ot,0,Ft,Math.PI),C(2*Ft,-Ot,0,Math.PI/2),C(2*Ft,Ot,0,-Math.PI/2);let U=.45,z=1.45,G=new Ut;G.moveTo(-Ot,0),G.lineTo(Ot,0),G.lineTo(Ot,si),G.lineTo(-Ot,si),G.closePath();let Q=new pi;Q.moveTo(ln-U,.001),Q.lineTo(ln-U,z),Q.absarc(ln,z,U,Math.PI,0,!0),Q.lineTo(ln+U,.001),Q.closePath(),G.holes.push(Q);let B=new bn(G,20);{let R=B.attributes.uv,q=B.attributes.position;for(let te=0;te<R.count;te++)R.setXY(te,(q.getX(te)+Ot)/(2*Ot),q.getY(te)/si)}let J=new O(B,c(2*Ot/3,si/3));J.position.set(0,0,-Ft),J.userData.mur=!0,r(J);let N=new O(new rt(2*Ot,2*Ft),e.materiau("bois-sombre",4,3,{color:2891801}));N.rotation.x=Math.PI/2,N.position.y=si,N.userData.mur=!0,r(N);let X=e.materiau("bois",4,1,{color:4534303});for(let R=-Ft+1.1;R<Ft;R+=2.2)o(2*Ot,.42,.34,X,0,si-.21,R);let Z=c(4,.12,9077884,1.2);o(2*Ot,.2,.1,Z,0,.1,Ft-.05),o(.1,.2,2*Ft,Z,Ot-.05,.1,0);let le=new Oe;le.position.set(ln,0,0),r(le);let be=2.1,ke=-Ft+.06,ne=-Ft+2.36,he=.66,Ne=(ke+ne)/2,ge=(R,q,te,_e,De,Qe,gt)=>o(R,q,te,_e,De,Qe,gt,0,le);ge(be-.1,.46,ne-ke-.12,l,0,.26,Ne+.04),ge(.08,.5,ne-ke-.1,l,-be/2+.04,.28,Ne+.05),ge(.08,.5,ne-ke-.1,h,be/2-.04,.28,Ne+.05);for(let R of[-1,1]){ge(.13,2.2,.13,l,R*(be/2-.02),1.1,ke+.07);let q=new O(new Ue(.085,12,8),l);q.position.set(R*(be/2-.02),2.27,ke+.07),r(q,le),ge(.13,.86,.13,R>0?h:l,R*(be/2-.02),.43,ne-.06);let te=new O(new Ue(.075,12,8),l);te.position.set(R*(be/2-.02),.9,ne-.06),r(te,le)}{let R=[],te=(be-.3)/7;for(let _e=0;_e<7;_e++){let De=new we(te-.012,1.62,.07);De.translate(-be/2+.15+te*(_e+.5),.5+.81,ke+.06),R.push(De)}r(new O(Pn(R),u),le),ge(be-.1,.13,.12,l,0,2.12,ke+.07),ge(be-.1,.09,.1,l,0,.98,ke+.1)}ge(be-.2,.24,.07,l,0,.6,ne-.06),ge(be-.1,.07,.11,l,0,.74,ne-.06),ge(be-.2,.16,ne-ke-.22,p,0,he-.08,Ne+.02);for(let R of[-1,1]){let q=new O(new Ue(.5,20,12),p);q.scale.set(.82,.36,.3),q.rotation.x=-.5,q.position.set(R*.45,he+.2,ke+.33),r(q,le);let te=new O(new Ue(.5,18,10),p);te.scale.set(.78,.28,.24),te.rotation.x=-.25,te.position.set(R*.45,he+.08,ke+.42),r(te,le)}let je=ke+.85;ge(be-.12,.2,ne-je-.12,p,0,he+.04,(je+ne)/2-.06);{let R=new O(new Ae(.05,.05,be-.1,12),p);R.rotation.z=Math.PI/2,R.position.set(0,he+.13,je+.02),r(R,le)}let st=new Pe({map:Gp([168,82,34],5,[70,30,12]),roughness:1}),et=new Pe({map:Gp([58,42,32],12),roughness:1});{let R=new O(new we(be+.02,.06,.62),st);R.position.set(0,he+.165,je+.8),R.rotation.x=.03,R.rotation.y=-.03,r(R,le);for(let te of[-1,1]){let _e=new O(new we(.05,.34,.6),st);_e.position.set(te*(be/2+.03),he,je+.8),r(_e,le)}let q=new O(new we(be-.3,.07,.34),et);q.position.set(.12,he+.17,ne-.3),q.rotation.y=.06,r(q,le)}let mt=[],ve=(R,q)=>{let te=_o(q);return te.groupe.position.set(R,0,ke+.8),te.groupe.rotation.y=Math.PI,r(te.groupe,le),mt.push(te),te},Re=ve(-.47,{robe:3819104,garniture:3029070,peau:14066818,cheveux:3022098,coiffure:"court",barbe:"courte",jupe:!0,gauche:"table",droit:"table",penche:.26,assise:.66,phase:.8,regard:.25});ve(.47,{robe:15657180,garniture:14867661,peau:14858138,cheveux:5910552,coiffure:"long",jupe:!0,carrure:.92,gauche:"croise",droit:"croise",penche:.3,assise:.66,phase:2.6,regard:-.75});{let R=new O(new rt(.34,.26),new Pe({map:kp(3),roughness:.9,side:un}));R.position.set(0,.66+.4,-.6),R.rotation.x=Math.PI/2+.75,R.rotation.y=Math.PI,Re.groupe.add(R)}let D=fn(1.6);D.material.opacity=0,D.userData.ignorerOmbre=!0,D.position.set(be/2+.1,.55,Ne+.2),D.scale.set(1.2,1.4,1),r(D,le);let Xe={type:"objet",toucher:()=>W()};le.traverse(R=>{R.isMesh&&(R.userData.action=Xe)});let de=new Oe;de.position.set(ln-1.5,0,-Ft+.78),r(de);let ze=.68;o(.56,.04,.5,d,0,ze,0,0,de);for(let R of[-1,1])for(let q of[-1,1])o(.05,ze,.05,d,R*.23,ze/2,q*.2,0,de);let Be=new Pe({map:CM(),roughness:.95});o(.62,.012,.56,Be,0,ze+.026,0,0,de);for(let[R,q,te,_e,De]of[[.62,.012,0,.28,0],[.62,.012,0,-.28,0],[.56,.012,.31,0,Math.PI/2],[.56,.012,-.31,0,Math.PI/2]]){let Qe=o(R,.3,q,Be,te,ze-.12,_e,De,de);Qe.rotation.y=De}let Le=[];{let te=ze+.035,_e=new O(new Ae(.05,.08,.03,14),g);_e.position.set(-.12,te+.015,-.08),de.add(_e);let De=new O(new Ae(.012,.012,.22,6),g);De.position.set(-.12,te+.13,-.08),de.add(De),o(.2,.02,.02,g,-.12,te+.24,-.08,0,de);let Qe=new Dt({color:16766090,transparent:!0,opacity:.95});for(let[gt,Tt]of[[-.09,.18],[.09,.13]]){let zt=new O(new Ae(.022,.022,Tt,10),E);zt.position.set(-.12+gt,te+.26+Tt/2,-.08),de.add(zt);let S=new Oe;S.position.set(-.12+gt,te+.26+Tt+.005,-.08),de.add(S);let F=new O(new Wt(.016,.075,8),Qe);F.position.y=.037,S.add(F),F.userData.ignorerOmbre=!0;let ee=fn(.2);ee.position.y=.07,S.add(ee),i.push(ee),Le.push({pivot:S,cone:F,f:ee,phase:gt*40})}}{let R=new Oe;R.position.set(.14,ze+.035,-.1),R.rotation.z=.05;let q=new O(new Ae(.085,.08,.04,22,1,!0),x);q.position.y=.02,R.add(q);for(let te=0;te<8;te++){let _e=te/8*Math.PI*2,De=new O(new Wt(.016,.05,4),x);De.position.set(Math.sin(_e)*.083,.06,Math.cos(_e)*.083),R.add(De);let Qe=new O(new Ue(.01,6,4),x);Qe.position.set(Math.sin(_e)*.083,.09,Math.cos(_e)*.083),R.add(Qe)}de.add(R)}let Ce=new Pe({map:kp(8),roughness:.9,emissive:16760928,emissiveIntensity:0}),A=new O(new rt(.2,.25),Ce);A.rotation.x=-Math.PI/2,A.rotation.z=.25,A.position.set(.06,ze+.036,.12),de.add(A);{let R=a([[0,0],[.035,0],[.04,.03],[.03,.05],[.015,.055],[.018,.062],[0,.06]],new Pe({color:1841688,roughness:.3}),14);R.position.set(.2,ze+.035,.14),de.add(R);let q=new O(new Wt(.018,.26,6),new Pe({color:15262420,roughness:.8}));q.scale.z=.25,q.position.set(.17,ze+.17,.12),q.rotation.z=.45,de.add(q)}let M=new O(new we(.5,.35,.45),new Dt);M.visible=!1,M.position.set(.02,ze+.15,.06),de.add(M);let Y={type:"objet",toucher:()=>ae()};for(let R of[A,M])R.userData.action=Y;let ie=(R,q,te,_e,De=6)=>{let Qe=new Oe;Qe.position.set(R,q,te),Qe.rotation.y=_e,o(.07,.5,.03,g,0,0,.015,0,Qe),o(.04,.04,.28,g,0,-.12,.15,0,Qe);let gt=new O(new Ae(.13,.1,.03,16),g);gt.position.set(0,-.1,.3),Qe.add(gt);for(let[zt,S,F]of[[-.07,0,.18],[.07,0,.23]])T(zt,-.085,.3+S,F,Qe,.024);r(Qe);let Tt=r(new cn(16764824,7,De,1.5));Tt.position.set(R+Math.sin(_e)*.55,q+.4,te+Math.cos(_e)*.55),I.push(Tt)};ie(-1.35,2.6,-Ft,0,5),ie(Ot,2.5,-.4,-Math.PI/2,5);let se=new Oe;se.position.set(-Ot,0,0),se.rotation.y=Math.PI/2,r(se);let ce=c(.2,.6,11906465);for(let R of[-1,1])o(.42,1.7,.7,ce,R*1.1,.85,.35,0,se),o(.52,.14,.8,ce,R*1.1,1.7,.4,0,se);let Ye=new O(new rt(1.8,1.75),new Pe({color:1379592,roughness:1}));Ye.position.set(0,.875,.02),r(Ye,se),o(2.7,.36,.85,c(1,.15,12432550),0,1.95,.42,0,se);let He=new Ut;He.moveTo(0,0),He.lineTo(.84,0),He.lineTo(.42,si-2.13),He.lineTo(0,si-2.13),He.closePath();let j=new an(He,{depth:2.5,bevelEnabled:!1});j.rotateY(-Math.PI/2),j.translate(1.25,2.13,0),r(new O(j,c(.8,.8,13222066)),se),o(2.9,.09,.96,c(1,.1,10130055),0,2.17,.48,0,se),o(2.4,.07,1.2,c(1,.45,8287852),0,.035,.72,0,se);for(let R of[-.32,0,.32]){let q=new O(new Ae(.085,.095,.8,8),d);q.rotation.z=Math.PI/2,q.rotation.y=R*.6,q.position.set(R*.3,.17+Math.abs(R)*.05,.5),r(q,se)}for(let R of[-.55,.55])o(.045,.4,.5,g,R,.22,.5,0,se);for(let[R,q,te]of[[0,.9,.45],[-.32,.65,.38],[.32,.7,.38],[.1,.45,.72]]){let _e=fn(q);_e.position.set(R,te,.5),r(_e,se),i.push(_e)}for(let[R,q]of[[-1.05,.2],[1,.26]])T(R,2.22,.75,q,se);{let R=a([[0,0],[.06,0],[.075,.08],[.06,.17],[.04,.2],[.045,.22],[0,.2]],new Pe({color:7228468,roughness:.55}));R.position.set(-.6,2.22,.7),r(R,se)}{let _e=Bd,De=new Ut;De.moveTo(-.92/2,0),De.lineTo(.92/2,0),De.lineTo(.92/2,1.7),De.absarc(0,1.7,.92/2,0,Math.PI,!1),De.closePath();let Qe=new bn(De,16);{let S=Qe.attributes.uv,F=Qe.attributes.position;for(let ee=0;ee<S.count;ee++)S.setXY(ee,(F.getX(ee)+.92/2)/.92,F.getY(ee)/(1.7+.92/2))}let gt=new O(Qe,new Dt({map:IM(),color:12107992}));gt.position.set(Ot-.02,1.45,_e),gt.rotation.y=-Math.PI/2,r(gt);let Tt=new Ut;Tt.moveTo(-.92/2-.2,-.1),Tt.lineTo(.92/2+.2,-.1),Tt.lineTo(.92/2+.2,1.7),Tt.absarc(0,1.7,.92/2+.2,0,Math.PI,!1),Tt.closePath(),Tt.holes.push(De);let zt=new O(new an(Tt,{depth:.22,bevelEnabled:!1,curveSegments:16}),c(1/1.5,1/1.5,11840930));zt.position.set(Ot-.22,1.45,_e),zt.rotation.y=-Math.PI/2,r(zt),o(.36,.1,.92+.5,c(1,.1,11840930),Ot-.16,1.45-.05,_e)}{let R=new Oe;R.position.set(-1.7,0,Ft-.3),R.rotation.y=Math.PI,r(R),o(1.35,2.1,.55,d,0,1.15,0,0,R),o(1.45,.1,.62,d,0,2.25,0,0,R),o(1.45,.1,.6,d,0,.05,0,0,R);let q=e.materiau("bois-sombre",.4,1,{color:3811356});for(let te of[-1,1]){o(.58,1.75,.03,q,te*.32,1.17,.28,0,R);for(let De of[.55,1.75])o(.32,.05,.02,g,te*.5,De,.3,0,R);let _e=new O(new Lt(.035,.008,6,12),g);_e.position.set(te*.07,1.2,.31),R.add(_e)}}{let R=new Oe;R.position.set(Ot-.38,0,2.45),R.rotation.y=-Math.PI/2,r(R),o(1.15,.5,.55,d,0,.3,0,0,R);let q=new O(new Ae(.28,.28,1.17,16,1,!1,-Math.PI/2,Math.PI),d);q.rotation.z=Math.PI/2,q.scale.set(1,1,.98),q.position.set(0,.55,0),R.add(q);for(let te of[-.45,0,.45]){o(.06,.52,.57,g,te,.3,0,0,R);let _e=new O(new Ae(.29,.29,.06,16,1,!0,-Math.PI/2,Math.PI),g);_e.rotation.z=Math.PI/2,_e.position.set(te,.55,0),R.add(_e)}for(let te of[.08,.1])o(.1,.1,.02,g,0,.45+te,.29,0,R);for(let te of[-1,1])for(let _e of[-1,1])o(.08,.06,.08,d,te*.52,.03,_e*.22,0,R)}{let R=new O(new rt(2.8,1.9),new Pe({map:PM(),roughness:1}));R.rotation.x=-Math.PI/2,R.position.set(ln-.25,.006,-.12),r(R),R.userData.sol=!0}let xe=new Pe({map:LM(),transparent:!0,depthWrite:!1,roughness:1,opacity:0}),K=new O(new rt(Nd+.3,ne-ke),xe);K.rotation.x=-Math.PI/2,K.position.set(ln+be/2+(Nd+.3)/2-.25,.004,(ke+ne)/2),K.userData.ignorerOmbre=!0,K.renderOrder=1,r(K);{let R=HM(),q=new Oe;q.position.set(-3.22,0,2.62),q.rotation.y=2.25,r(q);let te=c(.22,.22,12169894,.8);o(.9,.12,.62,te,0,.06,0,0,q),o(.78,.62,.5,te,0,.43,0,0,q),o(.9,.1,.62,te,0,.79,0,0,q),R.position.y=.84,q.add(R)}let ue={};for(let[R,q,te,_e]of[[11,-2.6,-Ft,0],[12,.35,Ft,Math.PI],[13,Ot,.85,-Math.PI/2]]){let De=Os(R,q,te,_e);r(De.groupe),ue[R]=De}let Se=hr(2.6,Ft,Math.PI,"","retour");r(Se.groupe);let Ve=DM({res:e,add:r,flammes:i}),Ie=new Oe;Ie.position.set(ln+U,0,-Ft-.03),r(Ie);{let R=e.materiau("bois-sombre",.5,1,{color:3811354,roughness:.85,side:un}),q=new O(new we(2*U,z,.05),R);q.position.set(-U,z/2,0),Ie.add(q);let te=new O(new Ae(U,U,.05,16,1,!1,-Math.PI/2,Math.PI),R);te.rotation.x=-Math.PI/2,te.position.set(-U,z,0),Ie.add(te);for(let _e of[.35,1.2]){let De=new O(new we(2*U-.1,.05,.02),g);De.position.set(-U,_e,.035),Ie.add(De)}}let nt=[{x:ln-.5,z:-Ft+1.05,r:1.2},{x:ln+.5,z:-Ft+1.05,r:1.2}],it={groupe:(()=>{let R=new Oe;return R.position.set(ln,0,-Ft+1.4),R})(),ouverture:0,cible:0,_cible:0,_depart:0,_t0:0,arret:{x:ln-.3,z:.55,yaw:-.05,pitch:-.07},traversee:{x:ln,z:-Ft-.8,yaw:0,pitch:0},parcours:{points:Ve.points(ln-.3,.55),duree:8},delaiOuverture:2900,animer(){let R=performance.now()/1e3;this.cible!==this._cible&&(this._cible=this.cible,this._depart=this.ouverture,this._t0=R);let q=this.cible>this._depart,te=(R-this._t0)/(q?2.8:2.2);this.ouverture=q?Math.min(this.cible,this._depart+te):Math.max(this.cible,this._depart-te)}},ft=R=>R*R*(3-2*R),V=R=>Math.max(0,Math.min(1,R)),Ge=!1;try{Ge=!!localStorage.getItem(zp)}catch{}let oe=()=>!!it.jour&&t?.estOuverte(it.jour),me=0,L=4;function W(){if(!oe()){t?.toast("Chut ! Le roi lit."),me=Math.max(me,.25);return}Ge=!0;try{localStorage.setItem(zp,"1")}catch{}t?.passer()}function ae(){let R=[...bM,...oe()?[{...wM,ajout:!0}]:[]],q=_e=>String(_e).replace(/[&<>"']/g,De=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[De]),te=`<h3>Choses \xE0 faire</h3><p class="de">\u2014 de la main du roi</p><ul>${R.map(_e=>{let De=_e.barre?`<del>${q(_e.texte)}</del>`:q(_e.texte);return`<li${_e.ajout?' class="ajout"':""}>${De}${_e.note?`<span class="note">${q(_e.note)}</span>`:""}</li>`}).join("")}</ul>`;t?.allerA({x:de.position.x+.3,z:de.position.z+1.35,yaw:.15,pitch:-.62},()=>t.lire(te,{bouton:"Reposer le parchemin"}))}let fe=40,pe=new Float32Array(fe*3),Ee=new Float32Array(fe).fill(9),Fe=new en;Fe.setAttribute("position",new Gt(pe,3));let qe=new ns(Fe,new Hi({color:14208440,size:.03,transparent:!0,opacity:.8,depthWrite:!1}));qe.userData.ignorerOmbre=!0,qe.frustumCulled=!1,r(qe);let Et=()=>{let R=Math.random;for(let q=0;q<fe;q++)pe[q*3]=ln+(R()-.5)*1.6,pe[q*3+1]=2.3+R()*.5,pe[q*3+2]=-Ft+.05+R()*.12,Ee[q]=-R()*.8},$t=[[-Ot,1.9,-2.3,Math.PI/2]];s.slice(0,$t.length).forEach((R,q)=>{let[te,_e,De,Qe]=$t[q];r(Gs(te,_e,De,Qe,R.replique,R.personnage))});let k=Fs(0,.45,0,45);k.objet.rotation.y=Math.PI/2,k.objet.position.set(-Ot+.55,0,0),r(k.objet);let ye=zs({minX:-Ot+1,maxX:Ot-1,minY:.4,maxY:si-1,minZ:-Ft+1,maxZ:Ft-1},160);r(ye.objet),n.traverse(R=>{if(!R.isMesh||R.userData.ignorerOmbre)return;R.receiveShadow=!0;let q=[].concat(R.material).every(te=>te.isMeshBasicMaterial);R.castShadow=!R.userData.mur&&!R.userData.sol&&!q&&R!==N}),Ve.groupe.traverse(R=>{R.isMesh&&(R.castShadow=!1)}),v.castShadow=!1;let Te=0;return{groupe:n,cases:ue,porte:it,porteRetour:Se,sol:v,entree:{x:2.5,z:1.4,yaw:.55,pitch:-.03},depart:{x:1.9,z:1.6,yaw:.42,pitch:-.04},lumieresOmbre:{fortes:[P],legeres:[y]},limites:{minX:-Ot+.7,maxX:Ot-.7,minZ:-Ft+.7,maxZ:Ft-.7},obstacles:[...nt,{x:ln-1.5,z:-Ft+.78,r:.55},{x:-Ot+.5,z:0,r:1.3},{x:-1.7,z:Ft-.3,r:.85},{x:Ot-.38,z:2.45,r:.7},{x:-3.22,z:2.62,r:.85}],brouillard:526346,animer(R){let q=Math.min(.05,Math.max(0,R-Te));Te=R,ks(i,R),k.animer(q,R),ye.animer(q,R),P.intensity=30+6*Math.sin(R*11.7)+4*Math.sin(R*5.3),w.intensity=6.5+.7*Math.sin(R*13.1)+.5*Math.sin(R*7.7),I.forEach((F,ee)=>{F.intensity=7+1*Math.sin(R*(9+ee)+ee*2)+.6*Math.sin(R*21+ee)}),Ve.animer(R);for(let F of mt)F.animer(R);let te=it.ouverture,_e=Nd*ft(V(te/.72)),De=te>.001&&te<.72;le.position.x=ln+_e+(De?Math.sin(R*47)*.006:0),Ie.rotation.y=-1.45*ft(V((te-.72)/.28)),nt[0].x=ln-.5+_e,nt[1].x=ln+.5+_e;let Qe=oe(),gt=Qe&&!Ge,Tt=t?.tempsDuJour?.()||0,zt=.5+.5*Math.sin(R*2.6),S=gt&&Tt>Od.grincement?1.6:1;h.emissiveIntensity=gt?(.18+.4*zt)*S:0,D.material.opacity=gt?(.06+.1*zt)*S:0,xe.opacity+=((Qe?.85:0)-xe.opacity)*Math.min(1,q*2),Ce.emissiveIntensity=gt&&Tt>Od.parchemin?.15+.25*zt:0;for(let F of Le)F.cone.scale.set(1,1+.15*Math.sin(R*11+F.phase),1);gt&&Tt>Od.grincement&&te<.01&&(L-=q,L<=0&&(L=11+Math.random()*5,me=.7,Et())),me>0?(me=Math.max(0,me-q),le.position.x+=Math.sin(R*61)*.012*Math.min(1,me*3),le.rotation.y=Math.sin(R*43)*.004*Math.min(1,me*3)):le.rotation.y=0;for(let F=0;F<fe;F++)if(!(Ee[F]>3)){if(Ee[F]+=q,Ee[F]<0){pe[F*3+1]=9;continue}pe[F*3+1]=Math.max(.01,pe[F*3+1]-q*(.5+Ee[F]*.6)),pe[F*3]+=Math.sin(R*2+F)*q*.05,Ee[F]>3&&(pe[F*3+1]=-5)}Fe.attributes.position.needsUpdate=!0}}}function DM({res:s,add:e,flammes:t}){let n=new Oe;e(n);let i=ln,r=.55,o=-Ft,a=1,c=14,l=.3,u=.2,h=o-a,d=h-c*l,f=d-1.7,g=f-1,x=-c*u,m=(X,Z)=>s.materiau("mur",X,Z,{color:9341313,roughness:.95,relief:1.6}),p=s.materiau("sol",1/1.6,1/1.6,{color:9406332,roughness:1,relief:.9}),E=x-.2,_=2.2,y=o-g;for(let X of[-1,1]){let Z=new O(new rt(y,_-E),m(y/2.6,(_-E)/2.6));Z.position.set(i+X*r,(_+E)/2,(o+g)/2),Z.rotation.y=-X*Math.PI/2,n.add(Z)}let P=new O(new rt(2*r,_-E),new Dt({color:788229}));P.position.set(i,(_+E)/2,g),n.add(P);let w=[],b=(X,Z,le,be=.3)=>{let ke=new we(2*r,be,X-Z);ke.translate(i,le-be/2,(X+Z)/2),w.push(ke)};b(o+.02,h,0);for(let X=0;X<c;X++)b(h-X*l,h-(X+1)*l-.02,-(X+1)*u,u+.05);b(d,g,x,.3),n.add(new O(Pn(w),p));let I=m(.6,1.2),T=(X,Z,le)=>{let be=new O(new rt(2*r,X-Z),I);be.rotation.x=Math.PI/2,be.position.set(i,le,(X+Z)/2),n.add(be)};T(o,h,2.05);let v=new O(new rt(2*r,Math.hypot(h-d,2.05-(x+2.05))),I);v.position.set(i,(2.05+x+2.05)/2,(h+d)/2),v.rotation.x=Math.PI/2-Math.atan2(-x,h-d),n.add(v),T(d,g,x+2.05);{let X=new Ut;X.moveTo(-r,0),X.lineTo(r,0),X.lineTo(r,2.05),X.lineTo(-r,2.05),X.closePath();let Z=new pi;Z.moveTo(-r,.001),Z.lineTo(-r,1.35),Z.absarc(0,1.35,r,Math.PI,0,!0),Z.lineTo(r,.001),Z.closePath(),X.holes.push(Z);let le=new O(new bn(X,16),m(.4,.8));le.position.set(i,x,f),n.add(le)}let C=[];for(let X of[-1,1]){let Z=Sa({largeur:.95,hauteur:1.97,yHaut:9,ancre:X,lueur:.45,phase:X*1.3,portion:.317741935483871});Z.groupe.position.set(i+X*.485,x+2.05,f-.12),Z.groupe.rotation.y=Math.PI,n.add(Z.groupe),C.push(Z)}let U=new O(new rt(1.8,2.4),new Dt({map:sl()}));U.position.set(i,x+1.1,f-.55),n.add(U);let z=new cn(16756848,3.2,2.6,1.5);z.position.set(i,x+.18,f+.1),n.add(z);let G=new Oe;G.position.set(i-r+.02,-.5+1.5,h-6*l),G.rotation.y=Math.PI/2,n.add(G);let Q=new O(new we(.07,.07,.26),Vn.FER);Q.position.set(0,0,.13),G.add(Q);let B=new O(new Ae(.035,.028,.45,8),new Pe({color:4072980,roughness:.9}));B.position.set(0,.13,.28),B.rotation.x=.3,G.add(B);let J=fn(.5);J.position.set(0,.43,.35),G.add(J),t.push(J);let N=new cn(16756848,4,4.5,1.5);return N.position.set(i-r+.5,1.4,h-6*l),n.add(N),{groupe:n,points(X,Z){let le=[{x:X,y:gl,z:Z},{x:i+.05,y:gl-.03,z:o+1.5},{x:i,y:1.45,z:o+.25},{x:i,y:1.45,z:o-.5},{x:i,y:1.55,z:h+.05}];for(let be of[4,8,12])le.push({x:i,y:-be*u+1.6,z:h-be*l-.15});return le.push({x:i,y:x+gl,z:d-.2}),le.push({x:i,y:x+gl,z:f+.85}),le},animer(X){N.intensity=4+.6*Math.sin(X*10.3)+.5*Math.sin(X*23),z.intensity=3.2+.4*Math.sin(X*7.1)+.3*Math.sin(X*17);for(let Z of C)Z.deformer(X,0,1,.7)}}}function HM(){let s=(G,Q,B)=>new H(G,Q,B),e=s(0,1,0),t=[],n=(G,Q,B,J,N=14)=>{let X=Q.clone().sub(G),Z=X.length(),le=new Ae(J,B,Z,N);le.applyMatrix4(new ut().compose(G.clone().add(Q).multiplyScalar(.5),new mn().setFromUnitVectors(e,X.normalize()),s(1,1,1))),t.push(le)},i=(G,Q,B=1,J=1,N=1)=>{let X=new Ue(Q,16,12);X.scale(B,J,N),X.translate(G.x,G.y,G.z),t.push(X)},r=(G,Q,B,J,N,X)=>{let Z=B.clone().normalize(),le=Q.clone().sub(Z.clone().multiplyScalar(Q.dot(Z))).normalize(),be=le.clone().cross(Z),ke=new Ue(1,20,14);ke.applyMatrix4(new ut().makeScale(J,N,X)),ke.applyMatrix4(new ut().makeBasis(le,Z,be)),ke.translate(G.x,G.y,G.z),t.push(ke)},o=s(-.02,.8,.08),a=s(.07,.8,-.08),c=s(-.35,.52,.11),l=s(-.27,.08,.12),u=s(-.43,.03,.14),h=s(.3,.37,-.1),d=s(.68,.17,-.1),f=s(.76,.02,-.1),g=s(-.13,1.22,.02),x=s(-.45,1.05,0),m=s(.12,1.33,-.01),p=s(.39,1.42,-.03),E=s(-.52,.83,.06),_=s(-.42,.6,.12),y=s(-.31,1.22,.02),P=s(-.36,1.32,.05);n(o,c,.09,.062),i(c,.062),n(c,l,.062,.036),i(l,.037),n(l,u,.04,.03),i(u,.031,1.3,.6,1),n(a,h,.09,.062),i(h,.062),n(h,d,.06,.036),i(d,.037),n(d,f,.04,.026),i(f,.027,1.2,.6,1);let w=s(.02,.81,0),b=g.clone().add(x).multiplyScalar(.5),I=b.clone().sub(w),T=g.clone().sub(x);r(w,s(0,0,1),s(.1,1,0),.15,.12,.13),r(w.clone().lerp(b,.38),T,I,.135,.15,.105),r(w.clone().lerp(b,.72),T,I,.175,.15,.115),n(g,x,.07,.068),i(g,.07),i(x,.068),n(y,P,.052,.046),i(P,.082,.95,1.08,.92),i(P.clone().add(s(.025,.03,-.012)),.085,.98,.82,.97),n(g,m,.05,.042),i(m,.042),n(m,p,.04,.03),i(p.clone().add(s(.035,.015,0)),.034,1.2,.8,1),n(x,E,.05,.042),i(E,.042),n(E,_,.04,.03),i(_.clone().add(s(.015,-.04,.01)),.034,.9,1.25,.8);let v=new Ae(.115,.115,.024,28);v.applyMatrix4(new ut().compose(s(.47,1.45,-.04),new mn().setFromEuler(new di(Math.PI/2-.1,0,.3)),s(1,1,1))),t.push(v),n(s(-.1,0,-.02),s(-.13,.4,0),.075,.06,10);let C=new Pe({color:15921128,roughness:.5}),U=new O(Pn(t.map(G=>G.index?G.toNonIndexed():G)),C),z=new Oe;return z.add(U),z.scale.setScalar(1.15),z}var wt=(s,e,t)=>new H(s,e,t),NM=wt(0,1,0);function Xp(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function qp(s,e=[1,1]){let t=new yn(s);return t.colorSpace=Pt,t.anisotropy=4,t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1]),t}function BM(){let s=Yt(17),e=256,t=256,[n,i]=Xp(e,t);i.fillStyle="#d9d2c4",i.fillRect(0,0,e,t);for(let r=0;r<t;r+=3)i.fillStyle=`rgba(70,55,35,${.06+s()*.08})`,i.fillRect(0,r,e,1);for(let r=0;r<e;r+=3)i.fillStyle=`rgba(70,55,35,${.04+s()*.07})`,i.fillRect(r,0,1,t);for(let r=0;r<26;r++){let o=s()*e,a=s()*t,c=6+s()*26,l=i.createRadialGradient(o,a,1,o,a,c),u=.25+s()*.35;l.addColorStop(0,`rgba(60,42,24,${u})`),l.addColorStop(1,"rgba(60,42,24,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(o,a,c,c*(.5+s()*.6),s()*3,0,7),i.fill()}i.strokeStyle="rgba(40,30,20,0.55)",i.lineWidth=1.5;for(let r=0;r<7;r++){let o=s()*e,a=s()*t,c=10+s()*20;i.beginPath(),i.moveTo(o,a),i.lineTo(o+c,a+(s()-.5)*6),i.stroke();for(let l=0;l<c;l+=4)i.beginPath(),i.moveTo(o+l,a-3),i.lineTo(o+l+1,a+3),i.stroke()}return qp(n,[2,2])}function OM(){let[t,n]=Xp(256,256);n.fillStyle="#e4dfd2",n.fillRect(0,0,256,256);for(let i=0;i<256;i+=16){let r=n.createLinearGradient(i,0,i+16,0);r.addColorStop(0,"rgba(0,0,0,0.32)"),r.addColorStop(.5,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(0,0,0,0.32)"),n.fillStyle=r,n.fillRect(i,0,16,256),n.fillStyle="rgba(40,30,20,0.5)";for(let o=0;o<256;o+=6)n.fillRect(i,o,1,3)}return qp(t,[1,2])}var xl=null;function jp(){return xl||(xl={tissu:new Pe({vertexColors:!0,roughness:.92}),haillon:new Pe({vertexColors:!0,roughness:1,map:BM()}),matelasse:new Pe({vertexColors:!0,roughness:.95,map:OM()}),peau:new Pe({vertexColors:!0,roughness:.62}),acier:new Pe({color:11580342,metalness:.88,roughness:.34}),fer:new Pe({color:3815220,metalness:.7,roughness:.55}),bois:new Pe({color:6965808,roughness:.85}),cuir:new Pe({color:4074010,roughness:.8}),or:new Pe({color:13146940,metalness:.85,roughness:.35}),oeil:new Pe({color:1840144,roughness:.3}),bouche:new Pe({color:2756106,roughness:.8})},xl)}var FM=["tissu","haillon","matelasse","peau"],ba=new Vt;function Ke(s,e,t,n,i=0,r=0,o=0,a=1,c=1,l=1){return ba.position.set(e,t,n),ba.rotation.set(i,r,o),ba.scale.set(a,c,l),ba.updateMatrix(),s.applyMatrix4(ba.matrix),s}function gn(s,e,t,n,i=10){let r=e.clone().sub(s),o=r.length(),a=new Ae(n,t,o,i),c=new ut().compose(s.clone().add(e).multiplyScalar(.5),new mn().setFromUnitVectors(NM,r.normalize()),wt(1,1,1));return a.applyMatrix4(c)}var ri=class{constructor(){this.p={}}ajouter(e,t,n=16777215){var r;let i=t.index?t.toNonIndexed():t;if(i.clearGroups(),FM.includes(e)){let o=new tt(n),a=i.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c[l*3]=o.r,c[l*3+1]=o.g,c[l*3+2]=o.b;i.setAttribute("color",new Gt(c,3))}for(let o of Object.keys(i.attributes))["position","normal","uv","color"].includes(o)||i.deleteAttribute(o);((r=this.p)[e]||(r[e]=[])).push(i)}vers(e){let t=jp();for(let[n,i]of Object.entries(this.p))e.add(new O(Pn(i),t[n]))}},vo=(s,e)=>new tt(s).multiplyScalar(e).getHex(),Ln=.92,yl=1.42,Fd=1.53;function Yp(s,{matVet:e,vetement:t,jambe:n,chaussure:i,jupe:r=!1,longueur:o=.52,boue:a=!1,matJambe:c="haillon"}){if(r){s.ajouter(e,Ke(new Ae(.2,.32,Ln+.06-.06,18,1,!0),0,(Ln+.06)/2+.03,0,0,0,0,1,1,.8),t),s.ajouter(e,Ke(new mi(.32,18),0,.06,0,Math.PI/2,0,0,1,.8,1),vo(t,.5));for(let l of[-1,1])s.ajouter("tissu",Ke(new we(.1,.07,.22),l*.1,.035,-.08),i);return}for(let l of[-1,1]){let u=wt(l*.1,Ln,0),h=wt(l*.115,.5,-.02),d=wt(l*.12,.09,.01);s.ajouter(c,gn(u,h,.08,.062,10),n),s.ajouter(c,gn(h,d,.06,.047,10),a?vo(n,.8):n),a&&s.ajouter("haillon",gn(wt(l*.12,.08,.01),wt(l*.118,.24,0),.055,.058,10),4864552),s.ajouter("tissu",Ke(new we(.105,.085,.25),l*.12,.042,-.05),i)}s.ajouter(e,Ke(new Ae(.185,.245,Ln+.08-o,18,1,!0),0,(Ln+.08+o)/2,0,0,0,0,1,1,.78),t),s.ajouter(e,Ke(new mi(.24,18),0,o+.005,0,Math.PI/2,0,0,1,.78,1),vo(t,.45))}function $p(s,{matVet:e,vetement:t,carrure:n=1,ventre:i=0}){let r=n,o=-.04,a=yl-Ln,c=.66;return s.ajouter(e,Ke(new Ae(.195*r,.165*r+i*.5,a-o,20),0,(o+a)/2,0,0,0,0,1,1,c),t),i&&s.ajouter(e,Ke(new Ue(.2,16,12),0,.12,-.04,0,0,0,1*r,.85,.75+i),t),s.ajouter(e,Ke(new Ue(.195*r,20,10,0,Math.PI*2,0,Math.PI/2),0,a,0,0,0,0,1,.42,c),t),{rH:.195*r,ap:c}}function Zp(s,{peau:e,cheveux:t=3810326,sourcils:n=t,bouche:i=!0}){s.ajouter("peau",Ke(new Ue(.1,20,16),0,.12,0,0,0,0,.86,1.12,.98),e),s.ajouter("peau",Ke(new Ue(.03,8,6),0,.12-.015,-.098,0,0,0,.72,1.1,.9),e);for(let o of[-1,1])s.ajouter("oeil",Ke(new Ue(.011,8,6),o*.034,.12+.018,-.088)),s.ajouter("tissu",Ke(new we(.042,.01,.012),o*.036,.12+.043,-.086,0,0,o*.2),n),s.ajouter("peau",Ke(new Ue(.022,8,6),o*.085,.12+.005,.005,0,0,0,.5,1,.8),e);return i||s.ajouter("tissu",Ke(new we(.04,.008,.01),0,.12-.058,-.085),8011316),.12}function Kp(s,{matVet:e,vetement:t,peau:n,manche:i=.5,poing:r=!1,gant:o=null}){let a=wt(0,-.29,.02),c=wt(0,-.54,-.05),l=wt(0,-.6,-.07);s.ajouter(e,gn(wt(0,0,0),a,.06,.052,10),t),s.ajouter(e,Ke(new Ue(.054,10,8),a.x,a.y,a.z),t);let u=a.clone().lerp(c,i);return s.ajouter(e,gn(a,u,.052,.05,10),t),i<1&&s.ajouter(o?"cuir":"peau",gn(u,c,.04,.034,10),n),s.ajouter(o?"cuir":"peau",Ke(new Ue(.045,10,8),l.x,l.y,l.z,0,0,0,r?1:.85,r?.95:1.2,r?1:.75),n),l}var zM={paille(s,e,t){s.ajouter("tissu",Ke(new Ue(.1,16,10),0,e-.005,.03,0,0,0,.92,1,.86),t),s.ajouter("haillon",Ke(new Ae(.25,.27,.014,22),0,e+.065,.005,-.08,0,.04),13149790),s.ajouter("haillon",Ke(new Ae(.095,.115,.11,18),0,e+.12,.005,-.08,0,.04),12097102),s.ajouter("haillon",Ke(new Ae(.117,.117,.022,18),0,e+.08,.005,-.08,0,.04),6965802)},coif(s,e){s.ajouter("haillon",Ke(new Ue(.113,20,14,0,Math.PI*2,0,Math.PI*.58),0,e+.01,.01,.55,0,0,.93,1.06,1.02),13616816);for(let t of[-1,1])s.ajouter("haillon",gn(wt(t*.085,e-.04,-.01),wt(t*.03,e-.11,-.06),.008,.008,5),12629662)},chauve(s,e,t){s.ajouter("tissu",Ke(new Lt(.087,.026,8,20,Math.PI*1.25),0,e-.005,.018,Math.PI/2+.25,0,Math.PI*-.125+Math.PI/2-Math.PI*.5,1,1.05,1),t)},hirsute(s,e,t){s.ajouter("tissu",Ke(new Ue(.112,20,12,0,Math.PI*2,0,Math.PI*.56),0,e+.014,.012,.7,0,0,.96,1.1,1.06),t),s.ajouter("tissu",Ke(new Ue(.1,16,10),0,e-.005,.035,0,0,0,.95,1,.86),t);let n=11,i=()=>(n=n*16807%2147483647)/2147483647;for(let r=0;r<60;r++){let o=Math.acos(1-i()*1.25),a=i()*Math.PI*2,c=Math.sin(o)*Math.sin(a),l=Math.cos(o),u=Math.cos(a)*Math.sin(o);if(u<-.35&&l<.72||u<0&&l<.2)continue;let h=.022+i()*.014;s.ajouter("tissu",Ke(new Ue(h,7,5),c*.112,e+.02+l*.118,.015+u*.11,i()*3,i()*3,0,1,1.6,1),t)}},fichu(s,e,t,n){s.ajouter("tissu",Ke(new Ue(.1,14,10),0,e-.06,.05,.2,0,0,1,1.1,.7),t),s.ajouter("haillon",Ke(new Ue(.114,20,14,0,Math.PI*2,0,Math.PI*.56),0,e+.012,.01,.62,0,0,.95,1.06,1.04),n),s.ajouter("haillon",Ke(new Ue(.03,8,6),0,e-.03,.105,0,0,0,1.3,.8,.9),n);for(let i of[-1,1])s.ajouter("haillon",Ke(new Wt(.03,.12,6),i*.03,e-.09,.12,.4,0,i*.35),n)}};function GM(s,e,t,n){t==="courte"&&s.ajouter("tissu",Ke(new Ue(.088,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),0,e-.01,-.005,.1,0,0,.93,.88,1.02),n),t==="chaume"&&s.ajouter("tissu",Ke(new Ue(.087,14,10,0,Math.PI*2,Math.PI*.55,Math.PI*.35),0,e-.005,-.003,.1,0,0,.93,.85,1),vo(n,.75))}function kM(s,{dents:e=3,bois:t=!1,longueur:n=1.75,bas:i=.82}){let r=-i,o=r+n;s.ajouter("bois",gn(wt(0,r,0),wt(0,o,0),.02,.018,7));let a=t?"bois":"fer",c=e===2?.13:.2;s.ajouter(a,Ke(new we(c+.03,.035,.03),0,o,0)),t||s.ajouter("fer",gn(wt(0,o-.08,0),wt(0,o,0),.024,.02,6));for(let l=0;l<e;l++){let u=e===1?0:-c/2+c*l/(e-1),h=wt(u,o,0),d=wt(u*1.08,o+.18,-.015),f=wt(u*1.1,o+.33,-.045);s.ajouter(a,gn(h,d,t?.014:.009,t?.012:.008,5)),s.ajouter(a,gn(d,f,t?.012:.008,.002,5))}}function VM(s,{bas:e=.84}){let t=-e,n=t+2.25;s.ajouter("bois",gn(wt(0,t,0),wt(0,n,0),.022,.02,7)),s.ajouter("fer",gn(wt(0,t,0),wt(0,t+.08,0),.026,.024,7));let i=new Ut;i.moveTo(0,-.14),i.lineTo(.12,-.2),i.quadraticCurveTo(.24,0,.12,.2),i.lineTo(0,.13),i.closePath();let r=new an(i,{depth:.012,bevelEnabled:!1,curveSegments:8});s.ajouter("acier",Ke(r,.015,n-.14,-.006,0,0,0)),s.ajouter("acier",Ke(new Wt(.022,.13,4),-.07,n-.12,0,0,0,Math.PI/2-.25)),s.ajouter("acier",Ke(new Wt(.026,.34,4),0,n+.17,0)),s.ajouter("fer",Ke(new we(.05,.36,.05),0,n-.16,0))}function Jp({vetement:s,jambe:e=5917756,chaussure:t=3022872,peau:n=13672572,cheveux:i=3810326,coiffe:r="hirsute",couleurCoiffe:o=9058858,barbe:a=null,femme:c=!1,tablier:l=12103320,pieces:u=[],carrure:h=1,ventre:d=0,taille:f=1,dents:g=3,fourcheEnBois:x=!1,phase:m=0}){let p=new Oe,E=new Oe;E.scale.setScalar(f),p.add(E);let _=new ri;Yp(_,{matVet:"haillon",vetement:s,jambe:e,chaussure:t,jupe:c,longueur:.5,boue:!c}),c&&_.ajouter("haillon",Ke(new Ae(.24,.29,.66,12,1,!0,Math.PI-.75,1.5),0,.55,.01,0,0,0,1,1,.85),l),_.vers(E);let y=new Oe;y.position.y=Ln,E.add(y);let P=new ri,{rH:w}=$p(P,{matVet:"haillon",vetement:s,carrure:h,ventre:d});P.ajouter("haillon",Ke(new Lt(.19*h+d*.12,.016,6,22),0,.02,-d*.03,Math.PI/2,0,0,1,.72+d*.2,1),9205334),c&&(P.ajouter("haillon",Ke(new we(.26,.24,.02),0,.2,-.145-d*.1),l),P.ajouter("haillon",Ke(new Lt(.1,.012,5,18,Math.PI),0,.52,-.03,-Math.PI/2+.3,0,0,1,1,1),l)),P.ajouter("haillon",Ke(new Lt(.08,.018,6,18),0,yl-Ln+.045,0,Math.PI/2,0,0,1,.8,1),vo(s,.75)),u.forEach((N,X)=>{let Z=[-.5,.65,2.4,-2.6][X%4],le=[.3,.12,.34,.18][X%4];P.ajouter("haillon",Ke(new we(.09+X%2*.03,.08+X%3*.02,.02),Math.sin(Z)*.19*h,le,-Math.cos(Z)*.135*h,.04,Z,.12*(X%2?1:-1)),N)}),P.ajouter("peau",Ke(new Ae(.046,.054,.14,12),0,Fd-Ln+.01,0),n),P.vers(y);let b=new Oe;b.position.y=Fd-Ln+.05,y.add(b);let I=new ri,T=Zp(I,{peau:n,cheveux:i,sourcils:i});I.ajouter("peau",Ke(new Ue(.03,8,6),.055,T-.035,-.07,0,.5,0,1,.6,.35),vo(n,.72)),zM[r](I,T,i,o),a&&GM(I,T,a,i),I.vers(b);let v=new O(new Ue(.024,10,8),jp().bouche);v.position.set(0,T-.058,-.083),v.scale.set(1,.25,.45),b.add(v);let C={};for(let N of[-1,1]){let X=new Oe;X.position.set(N*(w+.02),yl-Ln-.035,0),y.add(X);let Z=new ri,le=Kp(Z,{matVet:"haillon",vetement:s,peau:n,manche:.45,poing:!0});Z.vers(X),C[N]={pivot:X,main:le}}let U=new Oe;U.position.copy(C[1].main),U.rotation.order="ZYX",C[1].pivot.add(U);let z=new ri;kM(z,{dents:g,bois:x,bas:.82}),z.vers(U);let G=-99,Q=N=>N*N*(3-2*N),B=N=>Math.max(0,Math.min(1,N)),J={tourne:0};return{groupe:p,get crie(){return G>-50},crier(N){G=N},animer(N,X=null){let Z=N-G,le=3.3,be=0,ke=0,ne=0;Z>=0&&Z<le?(be=Z<.35?Q(Z/.35):Z>2.7?1-Q((Z-2.7)/.6):1,ke=Math.sin(Z*Math.PI*2*2.1+m)*(Z>.3&&Z<2.7?1:0),ne=Z<2.8?.55+.45*Math.abs(Math.sin(Z*7.5+m)):0):Z>=le&&(G=-99);let he=be>0&&X!==null?Math.max(-.9,Math.min(.9,X))*be:0;J.tourne+=(he-J.tourne)*.12;let Ne=Math.sin(N*1.3+m);y.rotation.x=.02*Ne+.1*be,y.rotation.y=J.tourne*.65+.05*Math.sin(N*.37+m),y.rotation.z=.02*Math.sin(N*.5+m*1.3),E.position.y=be*.03*Math.abs(ke),b.rotation.y=J.tourne*.45+(1-be)*.25*Math.sin(N*.23+m*1.7),b.rotation.x=-.18*be+.04*Math.sin(N*.31+m),v.scale.y=.25+ne*1,v.scale.x=1+ne*.15;let ge=C[1].pivot,je=C[-1].pivot;ge.rotation.x=.22+be*(2.55+.22*ke),ge.rotation.z=.12+be*.28,U.rotation.x=-ge.rotation.x+be*.12,U.rotation.z=-ge.rotation.z+.04,je.rotation.x=.06+.03*Ne+be*(2.75-.25*ke),je.rotation.z=-.08-be*.32}}}function Qp({gambison:s=9207138,tabard:e=8002074,bordure:t=12095535,peau:n=13803646,sourcils:i=3022098,carrure:r=1.05,phase:o=0,dessinTabard:a=null}){let c=new Oe,l=new ri;Yp(l,{matVet:"matelasse",vetement:s,jambe:3813416,chaussure:2365455,longueur:.56,matJambe:"tissu"});for(let P of[-1,1])l.ajouter("cuir",Ke(new Ae(.062,.058,.3,10),P*.12,.2,.01));for(let P of[-1,1])l.ajouter("tissu",Ke(new we(.32,.38,.012),0,.77,P*.165,-P*.13,0,0),e);l.ajouter("tissu",Ke(new we(.33,.028,.016),0,.59,-.19,.13,0,0),t),l.vers(c);let u=new Oe;u.position.y=Ln,c.add(u);let h=new ri,{rH:d}=$p(h,{matVet:"matelasse",vetement:s,carrure:r});for(let P of[-1,1])h.ajouter("tissu",Ke(new we(.32,.5,.014),0,.22,P*.13*r),e),h.ajouter("tissu",Ke(new we(.33,.025,.018),0,.47,P*.131*r),t);if(a){let P=new O(new rt(.22,.27),new Pe({map:a,transparent:!0,alphaTest:.3,roughness:.9}));P.position.set(0,.25,-.139*r),P.rotation.y=Math.PI,u.add(P)}h.ajouter("cuir",Ke(new Lt(.195*r,.022,6,22),0,0,0,Math.PI/2,0,0,1,.7,1)),h.ajouter("cuir",gn(wt(-.2,-.02,.02),wt(-.26,-.75,.12),.03,.026,8)),h.ajouter("fer",Ke(new we(.16,.025,.03),-.2,0,.015,0,0,.12)),h.ajouter("fer",Ke(new Ue(.025,8,6),-.19,.1,.01)),h.ajouter("cuir",gn(wt(-.198,0,.015),wt(-.192,.09,.01),.015,.015,6)),h.vers(u);let f=new Oe;f.position.y=Fd-Ln+.05,u.add(f);let g=new ri,x=Zp(g,{peau:n,sourcils:i,bouche:!1});g.ajouter("fer",Ke(new Ue(.124,18,12,Math.PI*1.5+.75,Math.PI*2-1.5,0,Math.PI*.8),0,x+.005,.012,0,0,0,1,1.1,1)),g.ajouter("fer",Ke(new Ae(.128,.2*r,.16,18,1,!0),0,x-.17,.012,0,0,0,1,1,.85)),g.ajouter("acier",Ke(new Wt(.14,.22,20),0,x+.155,.01)),g.ajouter("acier",Ke(new Ae(.143,.143,.035,20),0,x+.05,.01)),g.ajouter("acier",Ke(new we(.03,.15,.016),0,x-.015,-.13)),g.vers(f);let m={};for(let P of[-1,1]){let w=new Oe;w.position.set(P*(d+.02),yl-Ln-.035,0),u.add(w);let b=new ri,I=Kp(b,{matVet:"matelasse",vetement:s,peau:4074010,manche:1,poing:!0,gant:!0});b.vers(w),m[P]={pivot:w,main:I}}let p=m[1].pivot,E=m[-1].pivot;p.rotation.set(.42,0,.1),E.rotation.set(.15,0,-.42);let _=new Oe;_.position.copy(m[1].main),_.rotation.order="ZYX",_.rotation.set(-.42,0,-.1),p.add(_);let y=new ri;return VM(y,{bas:.84}),y.vers(_),{groupe:c,animer(P){let w=Math.sin(P*1.15+o);u.rotation.x=.012*w,u.scale.set(1+.006*w,1,1+.01*w),f.rotation.y=.18*Math.sin(P*.17+o)*Math.max(0,Math.sin(P*.07+o*2))}}}function em({socle:s=3811356}={}){let e=new Oe,t=new ri;t.ajouter("bois",Ke(new we(.62,.08,.5),0,.04,0)),t.ajouter("bois",gn(wt(0,.08,.05),wt(0,.62,.05),.03,.03,8));let n=.08;for(let o of[-1,1]){let a=wt(o*.1,n+Ln,0),c=wt(o*.115,n+.5,-.02),l=wt(o*.12,n+.09,.01);t.ajouter("acier",gn(a,c,.085,.068,12)),t.ajouter("acier",Ke(new Ue(.072,12,8),c.x,c.y,c.z-.015,0,0,0,1,1,1.1)),t.ajouter("acier",Ke(new Wt(.04,.06,8),c.x,c.y,c.z-.085,-Math.PI/2)),t.ajouter("acier",gn(c,l,.064,.05,12)),t.ajouter("acier",Ke(new we(.11,.07,.27),o*.12,n+.035,-.06))}t.ajouter("fer",Ke(new Ae(.21,.27,.36,18,1,!0),0,n+Ln-.12,0,0,0,0,1,1,.78));let i=n+Ln;t.ajouter("acier",Ke(new Ae(.215,.19,.5,20),0,i+.24,0,0,0,0,1,1,.68)),t.ajouter("acier",Ke(new Ue(.2,18,12),0,i+.3,-.03,0,0,0,1,1.05,.72));for(let o=0;o<3;o++)t.ajouter("acier",Ke(new Ae(.2+o*.012,.21+o*.012,.06,18),0,i-o*.055,0,0,0,0,1,1,.72));t.ajouter("or",Ke(new Lt(.075,.012,6,16),0,i+.52,0,Math.PI/2,0,0,1,.8,1));for(let o of[-1,1]){t.ajouter("acier",Ke(new Ue(.11,14,8,0,Math.PI*2,0,Math.PI/2),o*.23,i+.47,0,0,0,o*.3,1.1,.85,1));let a=wt(o*.23,i+.45,0),c=wt(o*.27,i+.17,.02),l=wt(o*.27,i-.08,-.04);t.ajouter("acier",gn(a,c,.06,.054,10)),t.ajouter("acier",Ke(new Ue(.06,10,8),c.x,c.y,c.z)),t.ajouter("acier",gn(c,l,.052,.046,10)),t.ajouter("acier",Ke(new we(.07,.11,.09),l.x,l.y-.06,l.z-.01))}let r=wt(0,i+.74,0);t.ajouter("acier",Ke(new Ae(.13,.142,.3,20),r.x,r.y,r.z)),t.ajouter("acier",Ke(new Ue(.13,20,8,0,Math.PI*2,0,Math.PI/2),r.x,r.y+.15,r.z,0,0,0,1,.35,1));for(let o of[-1,1])t.ajouter("fer",Ke(new we(.085,.016,.02),r.x+o*.055,r.y+.045,r.z-.134,0,o*.35,0));return t.ajouter("acier",Ke(new we(.026,.27,.016),r.x,r.y-.005,r.z-.14)),t.ajouter("fer",gn(wt(0,i+.52,0),wt(0,i+.6,0),.06,.07,10)),t.vers(e),{groupe:e}}var Rt=6.5,yt=10,Fi=7.5,mr=1.65,Nt=.28,Zn=-2.75,hs=-8.75,Ws=3,WM="medias/revolte.mp3",XM=2.8,qM=4.4,tm={textures:["mur","sol","bois","bois-sombre"]};function Mo(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function To(s,e){let t=new yn(s);return t.colorSpace=Pt,t.anisotropy=4,e&&(t.wrapS=t.wrapT=dn,t.repeat.set(e[0],e[1])),t}function jM(){let s=Yt(23),e=256,t=512,[n,i]=Mo(e,t);i.fillStyle="#7a1416",i.fillRect(0,0,e,t);for(let o=0;o<9e3;o++)i.fillStyle=`rgba(${s()<.5?"0,0,0":"255,200,180"},${s()*.07})`,i.fillRect(s()*e,s()*t,2,2);i.fillStyle="#1e2644",i.fillRect(0,0,22,t),i.fillRect(e-22,0,22,t),i.fillStyle="#c9a046",i.fillRect(22,0,6,t),i.fillRect(e-28,0,6,t),i.fillStyle="#c9a046";for(let o=0;o<t;o+=32)i.fillRect(8,o+10,6,6),i.fillRect(e-14,o+10,6,6);let r=i.createLinearGradient(0,0,e,0);return r.addColorStop(.3,"rgba(0,0,0,0)"),r.addColorStop(.5,"rgba(255,220,200,0.05)"),r.addColorStop(.7,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,e,t),To(n)}function YM(){let s=Yt(37),e=256,t=512,[n,i]=Mo(e,t),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#e8f0ff"),r.addColorStop(1,"#a8b8d4"),i.fillStyle=r,i.fillRect(0,0,e,t);let o=40;for(let a=-1;a<t/(o/2)+2;a++)for(let c=-1;c<e/o+2;c++){let l=c*o+(a%2?o/2:0),u=a*o/2;i.fillStyle=`rgba(${s()<.15?"200,170,90":"120,140,180"},${s()*.18})`,i.beginPath(),i.moveTo(l,u-o/2),i.lineTo(l+o/2,u),i.lineTo(l,u+o/2),i.lineTo(l-o/2,u),i.closePath(),i.fill()}i.strokeStyle="#1a1a1e",i.lineWidth=3;for(let a=-t;a<e+t;a+=o)i.beginPath(),i.moveTo(a,0),i.lineTo(a+t,t),i.stroke(),i.beginPath(),i.moveTo(a,t),i.lineTo(a+t,0),i.stroke();return i.lineWidth=12,i.strokeRect(0,0,e,t),To(n)}function $M(){let[t,n]=Mo(64,256),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.6,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,256),n.globalCompositeOperation="destination-in";let r=n.createLinearGradient(0,0,64,0);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.3,"rgba(0,0,0,1)"),r.addColorStop(.7,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,64,256),To(t)}function ZM(){let s=Yt(5),e=256,t=512,[n,i]=Mo(e,t),r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"#f4f6fa"),r.addColorStop(.55,"#dfe4ea"),r.addColorStop(.62,"#b8ae9c"),r.addColorStop(1,"#8a7f6e"),i.fillStyle=r,i.fillRect(0,0,e,t);for(let a=0;a<40;a++)i.fillStyle=`rgba(90,80,65,${.1+s()*.15})`,i.beginPath(),i.ellipse(s()*e,t*(.66+s()*.34),8+s()*18,3+s()*5,0,0,7),i.fill();let o=i.createRadialGradient(e/2,t*.45,10,e/2,t*.45,t*.5);return o.addColorStop(0,"rgba(255,255,255,0.8)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,e,t),To(n)}function KM(){let s=Yt(19),e=512,t=512,[n,i]=Mo(e,t),r=8,o=e/r;for(let a=0;a<r;a++){let c=70+s()*22;i.fillStyle=`rgb(${c+10},${c*.66},${c*.38})`,i.fillRect(a*o,0,o,t);for(let l=0;l<36;l++){i.strokeStyle=`rgba(20,10,0,${.06+s()*.14})`,i.beginPath();let u=a*o+s()*o;i.moveTo(u,0),i.bezierCurveTo(u+(s()-.5)*8,t/3,u+(s()-.5)*8,t*2/3,u+(s()-.5)*6,t),i.stroke()}i.fillStyle="rgba(0,0,0,0.6)",i.fillRect(a*o,0,3,t)}return To(n)}function nm(){let[s,e]=Mo(128,160),t=()=>{e.beginPath(),e.moveTo(14,10),e.lineTo(114,10),e.lineTo(114,70),e.quadraticCurveTo(110,128,64,152),e.quadraticCurveTo(18,128,14,70),e.closePath()};return t(),e.fillStyle="#d4aa48",e.fill(),e.save(),e.translate(64,80),e.scale(.84,.86),e.translate(-64,-80),t(),e.fillStyle="#5e0e12",e.fill(),e.restore(),e.fillStyle="#e8c060",e.font=`96px ${as}`,e.textAlign="center",e.textBaseline="middle",e.fillText("K",64,76),To(s)}function im({decor:s=[],res:e,moteur:t}){let n=new Oe,i=[],r=(L,W=n)=>(W.add(L),L),o=(L,W,ae,fe,pe,Ee,Fe,qe=0,Et=n)=>{let $t=new O(new we(L,W,ae),fe);return $t.position.set(pe,Ee,Fe),$t.rotation.y=qe,r($t,Et)},a=new Map,c=new Vt,l=(L,W,ae=0,fe=0,pe=0,Ee=0,Fe=0,qe=0)=>{c.position.set(ae,fe,pe),c.rotation.set(Ee,Fe,qe),c.scale.set(1,1,1),c.updateMatrix();let Et=W.index?W.toNonIndexed():W;Et.applyMatrix4(c.matrix),Et.clearGroups();for(let $t of Object.keys(Et.attributes))["position","normal","uv"].includes($t)||Et.deleteAttribute($t);a.has(L)||a.set(L,[]),a.get(L).push(Et)},u=(L,W,ae,fe,pe,Ee,Fe,qe=0)=>l(L,new we(W,ae,fe),pe,Ee,Fe,0,qe,0),h=(L,W,ae=10920344,fe=1.6)=>e.materiau("mur",L,W,{color:ae,roughness:.95,relief:fe}),d=Vn.FER,f=Vn.OR,g=e.materiau("bois-sombre",1,1,{color:3811356,roughness:.65}),x=e.materiau("bois-sombre",1,1,{color:5913640,roughness:.75}),m=e.materiau("bois",4,1,{color:4534303}),p=h(1,2.4,11841186,1.2),E=h(1,1,12235686,1.2),_=new Pe({color:15786690,roughness:.6,emissive:2759176}),y=new Pe({color:7213590,roughness:.85});r(new Ni(11844811,1840915,.6));let P=r(new kn(16770764,70,20,.62,.85,1.1));P.position.set(0,Fi-.4,-4.2),P.target.position.set(0,.9,-8.4),r(P.target),P.castShadow=!0,P.shadow.mapSize.set(1024,1024),P.shadow.bias=-4e-4,P.shadow.normalBias=.02,P.shadow.camera.near=1,P.shadow.camera.far=16;let w=r(new cn(16749640,32,13,1.5));w.position.set(0,.9,yt-.8),w.castShadow=!0,w.shadow.mapSize.set(512,512),w.shadow.bias=-.002,w.shadow.normalBias=.03,w.shadow.camera.near=.3,w.shadow.camera.far=9;let b=r(new kn(13162226,48,24,.55,.75,1));b.position.set(-Rt+.3,6.6,.5),b.target.position.set(2,0,1.2),r(b.target);let I=[],T=[],v=(L,W,ae,fe=.22,pe=n,Ee=.035)=>{let Fe=new O(new Ae(Ee,Ee,fe,10),_);Fe.position.set(L,W+fe/2,ae),r(Fe,pe);let qe=fn(.2);qe.position.set(L,W+fe+.06,ae),r(qe,pe),i.push(qe)},C=new O(new rt(2*Rt,2*yt),e.materiau("sol",2*Rt/3.2,2*yt/3.2,{color:8024940,roughness:1,relief:.9}));C.rotation.x=-Math.PI/2,C.userData.sol=!0,r(C);let U=(L,W,ae,fe,pe)=>{let Ee=new Ut;Ee.moveTo(-L/2,0),Ee.lineTo(L/2,0),Ee.lineTo(L/2,Fi),Ee.lineTo(-L/2,Fi),Ee.closePath();for(let Et of W)Ee.holes.push(Et);let Fe=new bn(Ee,24);{let Et=Fe.attributes.uv,$t=Fe.attributes.position;for(let k=0;k<Et.count;k++)Et.setXY(k,($t.getX(k)+L/2)/L,$t.getY(k)/Fi)}let qe=new O(Fe,h(L/3,Fi/3));return qe.position.set(ae,0,fe),qe.rotation.y=pe,qe.userData.mur=!0,r(qe)},z=.55,G=1.35,Q=(L,W,ae,fe)=>{let pe=new pi;return pe.moveTo(L-ae,W),pe.lineTo(L-ae,W+fe),pe.absarc(L,W+fe,ae,Math.PI,0,!0),pe.lineTo(L+ae,W),pe.closePath(),pe},B=1.5,J=3,N=1.9,X=.4,Z=Math.acos(-X/N),le=(L,W,ae=0)=>{let fe=new Ut;return fe.moveTo(L-B-ae,W),fe.lineTo(L+B+ae,W),fe.lineTo(L+B+ae,W+J),fe.absarc(L-X,W+J,N+ae,0,Math.PI-Z,!1),fe.absarc(L+X,W+J,N+ae,Z,Math.PI,!1),fe.closePath(),fe};U(2*Rt,[Q(Zn,Nt,z,G)],0,-yt,0),U(2*yt,[le(Ws,0)],Rt,0,-Math.PI/2),U(2*yt,[],-Rt,0,Math.PI/2),U(2*Rt,[],0,yt,Math.PI);let be=new O(new rt(2*Rt,2*yt),e.materiau("bois-sombre",4,6,{color:2760472}));be.rotation.x=Math.PI/2,be.position.y=Fi,be.userData.mur=!0,r(be);for(let L of[-1,1])u(m,.45,.5,2*yt,L*4.5,6.75,0);for(let L=-yt+1.25;L<yt;L+=2.5)u(m,2*Rt,.34,.3,0,Fi-.17,L);let ke=h(4,.12,9077884,1.2);for(let[L,W,ae,fe]of[[2*Rt,0,yt-.05,0],[2*yt,-Rt+.05,0,Math.PI/2],[2*yt,Rt-.05,0,Math.PI/2]])u(ke,L,.22,.1,W,.11,ae,fe);let ne=[];for(let L of[-1,1])for(let W of[-4.5,.5,5.5]){let ae=L*4.5;ne.push({x:ae,z:W}),l(p,new we(1,.16,1),ae,.08,W),l(p,new Ae(.44,.5,.24,20),ae,.28,W),l(p,new Lt(.42,.06,8,22),ae,.42,W,Math.PI/2),l(p,new Ae(.34,.37,5.5,20),ae,3.2,W),l(p,new Lt(.36,.05,8,22),ae,5.92,W,Math.PI/2),l(p,new Ae(.56,.36,.42,20),ae,6.17,W),l(p,new we(1.2,.14,1.2),ae,6.45,W)}let he=e.materiau("sol",8.8/3.2,3.1/3.2,{color:9208952,roughness:.95,relief:.9}),Ne=o(8.8,Nt,3.1,he,0,Nt/2,-yt+1.55);Ne.userData.sol=!0;let ge=o(8.8,Nt/2,.36,he,0,Nt/4,-yt+3.28);ge.userData.sol=!0,u(E,8.84,.05,.06,0,Nt-.02,-yt+3.1);let je=jM(),st=(L,W,ae,fe,pe,Ee=-Math.PI/2)=>{let Fe=je.clone();Fe.wrapS=Fe.wrapT=dn,Fe.repeat.set(1,W/(L*2)),Fe.needsUpdate=!0;let qe=new O(new rt(L,W),new Pe({map:Fe,roughness:1}));return qe.rotation.x=Ee,qe.position.set(ae,fe,pe),qe.userData.sol=!0,r(qe)};st(2.2,1.85,0,Nt+.006,-7.85),st(2.2,.36,0,Nt/2+.006,-yt+3.28),st(2.2,Nt/2,0,Nt*.75,-yt+3.1+.005,0),st(2.2,Nt/2,0,Nt*.25,-yt+3.46+.005,0),st(2.2,10.1,0,.006,-1.5);let et=new Oe;et.position.set(0,Nt,hs),r(et);{let L=(fe,pe,Ee,Fe,qe,Et=0,$t=0,k=0)=>{let ye=new O(fe,pe);return ye.position.set(Ee,Fe,qe),ye.rotation.set(Et,$t,k),et.add(ye),ye};L(new we(1.4,.12,1),g,0,.06,0),L(new we(1.18,.36,.78),g,0,.3,.02),L(new we(1.24,.05,.84),g,0,.47,.03),L(new we(1.02,.07,.68),y,0,.53,.06);for(let fe of[-1,1])L(new we(.1,.36,.1),g,fe*.56,.66,.36),L(new we(.11,.07,.78),g,fe*.56,.86,.02),L(new Ue(.06,12,8),f,fe*.56,.91,.4),L(new we(.15,3,.15),g,fe*.64,1.95,-.33),L(new Wt(.11,.55,4),g,fe*.64,3.72,-.33,0,Math.PI/4),L(new Ue(.045,10,8),f,fe*.64,4.02,-.33),L(new we(.17,.04,.17),f,fe*.64,3.45,-.33),L(new we(.09,.3,.09),g,fe*.29,3.37,-.33),L(new Wt(.07,.36,4),g,fe*.29,3.7,-.33,0,Math.PI/4),L(new Ue(.032,8,6),f,fe*.29,3.9,-.33);L(new we(1.14,2.75,.1),g,0,1.87,-.36);let W=new Ut;W.moveTo(-.2,0),W.lineTo(.2,0),W.lineTo(0,.62),W.closePath(),L(new an(W,{depth:.1,bevelEnabled:!1}),g,0,3.24,-.41),L(new Ue(.04,8,6),f,0,3.88,-.36);let ae=(fe,pe)=>{let Ee=new Ut;return Ee.moveTo(-fe,0),Ee.lineTo(fe,0),Ee.lineTo(fe,pe),Ee.absarc(-fe*.6,pe,fe*1.6,0,Math.acos(.6/1.6),!1),Ee.absarc(fe*.6,pe,fe*1.6,Math.PI-Math.acos(.6/1.6),Math.PI,!1),Ee.closePath(),Ee};for(let[fe,pe,Ee]of[[-.31,.13,1.6],[0,.15,1.85],[.31,.13,1.6]]){let Fe=ae(pe+.035,Ee);Fe.holes.push(ae(pe,Ee)),L(new an(Fe,{depth:.03,bevelEnabled:!1,curveSegments:10}),f,fe,.95,-.31),L(new bn(ae(pe,Ee),10),y,fe,.95,-.305)}L(new we(1.14,.035,.03),f,0,.92,-.3),L(new we(1.14,.035,.03),f,0,3.22,-.3)}let mt=[],ve=(L,W,ae,fe)=>{let pe=_o(fe);return pe.groupe.position.set(L,Nt,W),pe.groupe.rotation.y=ae,r(pe.groupe),mt.push(pe),pe};ve(0,hs+.04,Math.PI,{robe:2373214,garniture:12095535,manteau:4857674,peau:14066818,cheveux:3022098,coiffure:"court",barbe:"courte",couronne:"roi",gauche:"cuisse",droit:"cuisse",penche:.05,assise:.58,phase:.3,regard:.35});for(let L of[-1,1]){let W=L*1.5,ae=hs+.25;u(x,.66,.06,.46,W,Nt+.45,ae);for(let Ee of[-.26,.26])for(let Fe of[-.17,.17])u(x,.06,.42,.06,W+Ee,Nt+.21,ae+Fe);u(x,.56,.04,.04,W,Nt+.12,ae);let fe=new Oe;fe.position.set(W+L*.4,Nt,ae+.05),fe.rotation.z=-L*.16,r(fe),o(.06,.86,.03,new Pe({color:3022356,roughness:.7}),0,.43,0,0,fe),o(.065,.06,.035,d,0,.06,0,0,fe),o(.24,.035,.04,d,0,.89,0,0,fe),o(.035,.17,.035,new Pe({color:3810840,roughness:.8}),0,.99,0,0,fe);let pe=new O(new Ue(.035,10,8),d);pe.position.y=1.09,fe.add(pe)}ve(-1.5,hs+.27,Math.PI-.14,{robe:5913122,garniture:9071162,manteau:2502986,peau:13803648,cheveux:3810324,coiffure:"court",gauche:"cuisse",droit:"cuisse",penche:0,assise:.5,carrure:1.08,phase:1.7,regard:.55}),ve(1.5,hs+.27,Math.PI+.14,{robe:8018480,garniture:3811866,manteau:3815990,peau:13145204,cheveux:1971728,coiffure:"boucle",barbe:"courte",gauche:"croise",droit:"croise",penche:.04,assise:.5,carrure:1.12,phase:3.9,regard:-.5});{let fe=new rt(3.5,5.5,70,1),pe=fe.attributes.position;for(let Fe=0;Fe<pe.count;Fe++){let qe=pe.getX(Fe),Et=pe.getY(Fe);pe.setZ(Fe,.07*Math.sin(qe/3.5*Math.PI*22)*(.8+.2*(Et/5.5+.5))),pe.setX(Fe,qe*(1-.02*(.5-Et/5.5)))}fe.computeVertexNormals();let Ee=new O(fe,new Pe({color:15130575,roughness:1}));Ee.position.set(0,Nt+5.5/2,-yt+.1),r(Ee),u(d,3.5+.3,.05,.05,0,Nt+5.5+.03,-yt+.12,0);for(let Fe of[-1,1])l(f,new Ue(.07,12,8),Fe*(3.5/2+.18),Nt+5.5+.03,-yt+.12)}let Re=6.5,D=.95,Xe=[],de=(L,W,ae,fe)=>{let pe=Sa({largeur:D,hauteur:Re-Nt-.02,yHaut:Re,ancre:W,lueur:ae,phase:fe});return pe.groupe.position.set(L,Re,-yt+.17),r(pe.groupe),Xe.push(pe),pe},ze=[de(Zn-D/2-.005,-1,.35,.3),de(Zn+D/2+.005,1,.35,1.9)];de(-Zn-D/2-.005,-1,0,3.1),de(-Zn+D/2+.005,1,0,4.4);for(let L of[Zn,-Zn]){u(d,2*D+.3,.05,.05,L,Re+.02,-yt+.17);for(let W of[-1,1])u(d,.05,.05,.2,L+W*(D+.1),Re+.02,-yt+.08),l(d,new Wt(.045,.14,8),L+W*(D+.2),Re+.02,-yt+.17,0,0,-W*Math.PI/2)}let Be=JM({res:e,add:r,flammes:i,WP:z,HP:G});for(let L of[-1,1]){let W=L*4.1,ae=-yt+.75;l(d,new Ae(.03,.035,1.75,6),W,Nt+.88,ae);for(let fe=0;fe<3;fe++){let pe=fe/3*Math.PI*2+.4;l(d,new we(.04,.04,.42),W+Math.cos(pe)*.16,Nt+.06,ae+Math.sin(pe)*.16,0,-pe+Math.PI/2,0)}l(d,new we(.72,.04,.05),W,Nt+1.75,ae),l(d,new Lt(.24,.015,6,18,Math.PI),W,Nt+1.75,ae);for(let fe of[-.32,-.12,.12,.32])v(W+fe,Nt+1.77,ae,.18+Math.abs(fe)*.25);v(W,Nt+2,ae,.26)}let Le=new Dt({map:YM(),color:13160672}),Ce=h(1/1.5,1/1.5,11840930),A=(L,W)=>{let Ee=L*Rt,Fe=-L*Math.PI/2,qe=new Ut;qe.moveTo(-.92/2,0),qe.lineTo(.92/2,0),qe.lineTo(.92/2,2.1),qe.absarc(-.92*.3,2.1,.92*.8,0,Math.acos(.3/.8),!1),qe.absarc(.92*.3,2.1,.92*.8,Math.PI-Math.acos(.3/.8),Math.PI,!1),qe.closePath();let Et=new bn(qe,12),$t=2.1+Math.sqrt(.8*.8-.3*.3)*.92;{let Te=Et.attributes.uv,R=Et.attributes.position;for(let q=0;q<Te.count;q++)Te.setXY(q,(R.getX(q)+.92/2)/.92,R.getY(q)/$t)}let k=new O(Et,Le);k.position.set(Ee-L*.02,3.9,W),k.rotation.y=Fe,r(k);let ye=new Ut;ye.moveTo(-.92/2-.22,-.12),ye.lineTo(.92/2+.22,-.12),ye.lineTo(.92/2+.22,2.1),ye.absarc(-.92*.3,2.1,.92*.8+.22,0,Math.acos(.3/(.8+.22/.92)),!1),ye.absarc(.92*.3,2.1,.92*.8+.22,Math.PI-Math.acos(.3/(.8+.22/.92)),Math.PI,!1),ye.closePath(),ye.holes.push(qe),l(Ce,new an(ye,{depth:.24,bevelEnabled:!1,curveSegments:12}),Ee-L*.24,3.9,W,0,Fe,0),u(Ce,.4,.1,.92+.5,Ee-L*.18,3.9-.07,W)};for(let L of[-7,-2,3,8])A(-1,L);for(let L of[-7,-2,8])A(1,L);{let L=new Dt({map:$M(),color:12110060,transparent:!0,opacity:.075,blending:wi,depthWrite:!1,side:un,fog:!1});for(let W of[-2,3]){let ae=new H(-Rt+.1,5,W),fe=new H(1.2,0,W+.7),pe=fe.clone().sub(ae),Ee=pe.length();for(let Fe of[0,1]){let qe=new O(new rt(.95,Ee),L);qe.position.copy(ae).add(fe).multiplyScalar(.5),qe.quaternion.setFromUnitVectors(new H(0,-1,0),pe.clone().normalize()),qe.rotateY(Fe*Math.PI/2),qe.userData.ignorerOmbre=!0,qe.renderOrder=2,r(qe)}}}let M=L=>{l(d,new Lt(1.05,.035,8,40),0,4.7,L,Math.PI/2),l(d,new Lt(1.05*.55,.025,6,28),0,4.7+.05,L,Math.PI/2);for(let pe=0;pe<4;pe++){let Ee=pe/4*Math.PI*2;l(d,new we(2*1.05,.03,.03),0,4.7,L,0,Ee,0);let Fe=Math.cos(Ee)*1.05*.9,qe=Math.sin(Ee)*1.05*.9,Et=new H(Fe,4.7,L+qe),$t=new H(0,4.7+1.3,L),k=$t.clone().sub(Et),ye=new Ae(.01,.01,k.length(),4);ye.applyQuaternion(new mn().setFromUnitVectors(new H(0,1,0),k.clone().normalize())),l(d,ye,(Et.x+$t.x)/2,(Et.y+$t.y)/2,(Et.z+$t.z)/2)}l(d,new Ae(.014,.014,Fi-.34-(4.7+1.3),4),0,(4.7+1.3+Fi-.34)/2,L);for(let pe=0;pe<10;pe++){let Ee=pe/10*Math.PI*2,Fe=Math.cos(Ee)*1.05,qe=L+Math.sin(Ee)*1.05;l(d,new Ae(.05,.03,.04,8),Fe,4.7+.04,qe),v(Fe,4.7+.06,qe,.16+pe%3*.03,n,.028)}let fe=r(new cn(16764824,10,10,1.5));fe.position.set(0,4.7-.1,L),I.push(fe)};M(-2.4),M(4);let Y=(L,W,ae,fe,pe)=>{let Ee=new Oe;Ee.position.set(L,W,ae),Ee.rotation.y=fe;let Fe=[],qe=(Te,R,q,te,_e=0,De=0)=>{Te.rotateZ(De),Te.rotateX(_e),Te.translate(R,q,te),Fe.push(Te.index?Te.toNonIndexed():Te)};qe(new we(.06,.06,.42),0,-.25,.2),qe(new Ae(.03,.03,.4,6),0,-.1,.42);for(let Te=0;Te<7;Te++){let R=Te/7*Math.PI*2;qe(new Ae(.012,.012,.5,4),Math.cos(R)*.12,.3,.42+Math.sin(R)*.12,Math.sin(R)*.28,-Math.cos(R)*.28)}let Et=new Lt(.2,.015,6,20);Et.rotateX(Math.PI/2),Et.translate(0,.52,.42),Fe.push(Et.toNonIndexed());for(let Te of Fe){Te.clearGroups();for(let R of Object.keys(Te.attributes))["position","normal","uv"].includes(R)||Te.deleteAttribute(R)}Ee.add(new O(Pn(Fe),d));let $t=new O(new Ue(.1,8,6),new Dt({color:16747050}));$t.position.set(0,.22,.42),Ee.add($t);let k=fn(.75);k.position.set(0,.5,.42),Ee.add(k),i.push(k);let ye=fn(.45);if(ye.position.set(.03,.72,.42),Ee.add(ye),i.push(ye),r(Ee),pe){let Te=new H(Math.sin(fe),0,Math.cos(fe)),R=r(new cn(16756838,12,9,1.5));R.position.set(L+Te.x*.7,W+.5,ae+Te.z*.7),T.push(R)}};Y(-Rt,3,-6.6,Math.PI/2,!0),Y(Rt,3,-6.6,-Math.PI/2,!0),Y(-Rt,3,5.6,Math.PI/2,!1),Y(Rt,3,7,-Math.PI/2,!1);let ie=new Oe;ie.position.set(0,0,yt),ie.rotation.y=Math.PI,r(ie);{let L=h(.2,.6,11906465);for(let pe of[-1,1])o(.42,1.6,.7,L,pe*1.05,.8,.35,0,ie),o(.52,.14,.8,L,pe*1.05,1.6,.4,0,ie);let W=new O(new rt(1.7,1.65),new Pe({color:1379592,roughness:1}));W.position.set(0,.825,.02),ie.add(W),o(2.6,.34,.85,h(1,.15,12432550),0,1.84,.42,0,ie);let ae=new Ut;ae.moveTo(0,0),ae.lineTo(.84,0),ae.lineTo(.38,2.6),ae.lineTo(0,2.6),ae.closePath();let fe=new an(ae,{depth:2.4,bevelEnabled:!1});fe.rotateY(-Math.PI/2),fe.translate(1.2,2.01,0),ie.add(new O(fe,h(.8,.8,14208960))),o(2.8,.09,.96,h(1,.1,10130055),0,2.05,.48,0,ie),o(2.3,.07,1.2,h(1,.45,8287852),0,.035,.72,0,ie);for(let pe of[-.3,0,.3]){let Ee=new O(new Ae(.085,.095,.8,8),x);Ee.rotation.z=Math.PI/2,Ee.rotation.y=pe*.6,Ee.position.set(pe*.3,.17+Math.abs(pe)*.05,.5),ie.add(Ee)}for(let pe of[-.55,.55])o(.045,.4,.5,d,pe,.22,.5,0,ie);for(let[pe,Ee,Fe]of[[0,.85,.45],[-.3,.6,.38],[.3,.65,.38],[.1,.42,.7]]){let qe=fn(Ee);qe.position.set(pe,Fe,.5),ie.add(qe),i.push(qe)}for(let[pe,Ee]of[[-.95,.2],[.9,.24]])v(pe,2.1,.75,Ee,ie)}let se=[];for(let L of[-1,1]){let W=em();W.groupe.position.set(L*2.6,0,yt-.6),W.groupe.rotation.y=Math.PI,r(W.groupe),se.push(W)}{let L=e.materiau("bois",.2,2,{color:8018496}),W=new Pe({color:12106944,metalness:.85,roughness:.35});u(x,.12,.1,1.9,-Rt+.12,2.5,7.9),u(x,.12,.1,1.9,-Rt+.12,.45,7.9),[7.2,7.65,8.1,8.55].forEach((ae,fe)=>{l(L,new Ae(.025,.025,2.9,6),-Rt+.26,1.5,ae),fe%2&&l(W,new we(.02,.3,.26),-Rt+.26,2.75,ae+.12),l(W,new Wt(.05,.35,4),-Rt+.26,3.12,ae)})}for(let L of[-1,1]){let W=Sa({largeur:1,hauteur:3.2,yHaut:6.4,ancre:-1,phase:L*2});W.groupe.position.set(L*2.6,6.4,yt-.12),W.groupe.rotation.y=Math.PI,r(W.groupe),Xe.push(W),u(d,1.3,.05,.05,L*2.6,6.42,yt-.12)}let ce=QM({res:e,add:r,fondre:l,bloc:u,matPierreClaire:E,formePorte:le,DW:B,DH:J,DR:N,DC:X,aApex:Z}),Ye=[],He=nm(),j=(L,W,ae,fe,pe)=>{let Ee=Qp({...pe,dessinTabard:He});Ee.groupe.position.set(L,W,ae),Ee.groupe.rotation.y=fe,r(Ee.groupe),Ye.push(Ee)};j(-4.1,Nt,-7.75,Math.PI,{phase:.4,peau:13936260}),j(4.1,Nt,-7.75,Math.PI,{phase:2.2,peau:12882032,gambison:8418396}),j(Rt-.7,0,Ws-2.2,Math.PI/2,{phase:3.3,peau:14199432}),j(Rt-.7,0,Ws+2.2,Math.PI/2,{phase:5.1,peau:12091486,gambison:9075290});let xe=[],K=(L,W,ae,fe)=>{let pe=Jp(ae),Ee=Math.atan2(-(0-L),-(hs-W))+(ae.decalage||0);pe.groupe.position.set(L,0,W),pe.groupe.rotation.y=Ee,r(pe.groupe),xe.push({p:pe,x:L,z:W,ry:Ee,delai:fe})};K(-1.5,-2.2,{vetement:7231032,jambe:5917240,peau:13144176,cheveux:3810326,coiffe:"paille",barbe:"chaume",pieces:[9073748,4866096],carrure:1.05,dents:3,phase:.2,decalage:.1},0),K(-.5,-2.75,{vetement:6184004,jambe:4997684,peau:14066820,cheveux:3023384,coiffe:"coif",barbe:"courte",pieces:[8022602],carrure:1,dents:2,fourcheEnBois:!0,phase:1.4},.09),K(.55,-2.35,{vetement:6969928,peau:14461580,cheveux:4860438,coiffe:"fichu",couleurCoiffe:9058858,femme:!0,tablier:11445388,carrure:.9,taille:.94,dents:2,fourcheEnBois:!0,phase:2.7,decalage:-.08},.04),K(1.5,-2.9,{vetement:5002592,jambe:5260858,peau:13671032,cheveux:2759698,coiffe:"chauve",barbe:"chaume",pieces:[6969924,3948616,8022608],carrure:1.12,ventre:.25,dents:3,phase:3.6,decalage:-.12},.14),K(-.05,-1.55,{vetement:9073732,jambe:4865584,peau:14725264,cheveux:8010266,coiffe:"hirsute",pieces:[5917236],carrure:.95,taille:1.04,dents:3,phase:4.8},.11);let ue={};for(let[L,W,ae,fe]of[[14,-Rt,-2,Math.PI/2],[15,Rt,-2,-Math.PI/2],[16,-4.6,yt,Math.PI]]){let pe=Os(L,W,ae,fe);r(pe.groupe),ue[L]=pe}let Se=[[-Rt,1.9,3,Math.PI/2],[Rt,1.9,-7.6,-Math.PI/2]];s.slice(0,Se.length).forEach((L,W)=>{let[ae,fe,pe,Ee]=Se[W];r(Gs(ae,fe,pe,Ee,L.replique,L.personnage))});let Ve=Fs(0,.45,0,40);Ve.objet.rotation.y=Math.PI,Ve.objet.position.set(0,0,yt-.55),r(Ve.objet);let Ie=zs({minX:-Rt+1,maxX:Rt-1,minY:.5,maxY:Fi-1.2,minZ:-yt+1,maxZ:yt-1},260);r(Ie.objet);for(let[L,W]of a)r(new O(Pn(W),L));n.traverse(L=>{if(!L.isMesh||L.userData.ignorerOmbre)return;L.receiveShadow=!0;let W=[].concat(L.material).every(ae=>ae.isMeshBasicMaterial);L.castShadow=!L.userData.mur&&!L.userData.sol&&!W&&L!==be}),Be.groupe.traverse(L=>{L.isMesh&&(L.castShadow=!1)}),C.castShadow=!1;for(let L of Xe)L.groupe.traverse(W=>{W.isMesh&&(W.castShadow=!1)});let nt={x:-3,z:-4.9},it={groupe:(()=>{let L=new Oe;return L.position.set(Zn,0,-yt+.17),L})(),ouverture:0,cible:0,arret:{x:nt.x,z:nt.z,yaw:-.05,pitch:.04},traversee:{x:Zn,z:-yt-1.5,yaw:0,pitch:0},delaiOuverture:900,parcours:{duree:4.4,points:[{x:nt.x,y:mr,z:nt.z},{x:-3.15,y:mr,z:-6.05},{x:-2.95,y:mr+Nt,z:-7.25},{x:Zn,y:mr+Nt,z:-8.55},{x:Zn,y:mr+Nt,z:-9.5},{x:Zn,y:mr+Nt,z:-10.4},{x:Zn,y:mr+Nt,z:-11.2}]},_k:0,_pousse:-1,_vu:0,animer(L){this.cible>0&&this._k<.02&&this._vu===0&&(this._pousse=this.ouverture>=1?1:-1),this._vu=this.cible;let W=this.cible>this._k?L/.7:L/1.4;this._k=this.cible>this._k?Math.min(this.cible,this._k+W):Math.max(this.cible,this._k-W)}};for(let L of ze)for(let W of[L.face,L.dos])W.userData.action={type:"retour"};let ft=!0,V=-99,Ge=()=>t?.visiteur?.()||null,oe=0,me=0;return{groupe:n,cases:ue,porte:ce.porte,porteRetour:it,sol:C,entree:{x:nt.x,z:nt.z,yaw:3.25,pitch:0},depart:{x:2.3,z:6.6,yaw:.16,pitch:.02},lumieresOmbre:{fortes:[w],legeres:[P]},limites:{minX:-Rt+.7,maxX:Rt-.7,minZ:-yt+.7,maxZ:yt-.7},obstacles:[{x:0,z:hs,r:1},{x:-1.5,z:hs+.3,r:.6},{x:1.5,z:hs+.3,r:.6},{x:-4.1,z:-7.75,r:.5},{x:4.1,z:-7.75,r:.5},{x:-4.1,z:-yt+.75,r:.45},{x:4.1,z:-yt+.75,r:.45},...ne.map(L=>({x:L.x,z:L.z,r:.65})),...xe.map(L=>({x:L.x,z:L.z,r:.45})),{x:Rt-.7,z:Ws-2.2,r:.5},{x:Rt-.7,z:Ws+2.2,r:.5},{x:0,z:yt-.5,r:1.5},{x:-2.6,z:yt-.6,r:.6},{x:2.6,z:yt-.6,r:.6},{x:-Rt+.3,z:7.9,r:.6}],brouillard:657673,animer(L){let W=Math.min(.05,Math.max(0,L-oe));oe=L,ks(i,L),Ve.animer(W,L),Ie.animer(W,L),w.intensity=32+6*Math.sin(L*11.7)+4*Math.sin(L*5.3),I.forEach((Fe,qe)=>{Fe.intensity=10+1.2*Math.sin(L*(8+qe)+qe*2)+.7*Math.sin(L*19+qe)}),T.forEach((Fe,qe)=>{Fe.intensity=12+1.6*Math.sin(L*(9+qe)+qe*3)+Math.sin(L*23+qe)}),Be.animer(L),ce.animer(L);for(let Fe of mt)Fe.animer(L);for(let Fe of Ye)Fe.animer(L);let ae=it._k;ae<.01&&it._kPrec>.01&&(me=1),it._kPrec=ae,me=Math.max(0,me-W*.6);let fe=ae*ae*(3-2*ae);for(let Fe of Xe){let qe=ze.includes(Fe);Fe.deformer(L,qe?fe:0,it._pousse,1+(qe?me*6*Math.sin(L*5):0))}let pe=Ge(),Ee=99;if(pe)for(let Fe of xe)Ee=Math.min(Ee,Math.hypot(pe.x-Fe.x,pe.z-Fe.z));if(ft&&Ee<XM&&!t?.occupe?.()){ft=!1,V=L;for(let Fe of xe)Fe.p.crier(L+Fe.delai);t?.jouer?.(WM)}!ft&&Ee>qM&&L-V>3.5&&(ft=!0);for(let Fe of xe){let qe=null;if(pe){let Et=Math.atan2(-(pe.x-Fe.x),-(pe.z-Fe.z))-Fe.ry;qe=Math.atan2(Math.sin(Et),Math.cos(Et))}Fe.p.animer(L,qe)}}}}function JM({res:s,add:e,flammes:t,WP:n,HP:i}){let r=new Oe;e(r);let o=Zn,a=-yt,c=Nt,l=2.6,u=6,h=.3,d=.2,f=a-l,g=f-u*h-.4,x=(B,J)=>s.materiau("mur",B,J,{color:9341313,roughness:.95,relief:1.6}),m=c+2.3,p=c+u*d+2.3;for(let B of[-1,1]){let J=a-g,N=new O(new rt(J,p-c+.2),x(J/2.6,(p-c)/2.6));N.position.set(o+B*n,(p+c-.2)/2,(a+g)/2),N.rotation.y=-B*Math.PI/2,r.add(N)}let E=new O(new rt(2*n,p-c),x(.5,2));E.position.set(o,(p+c)/2,g),r.add(E);let _=s.materiau("sol",1/1.6,1/1.6,{color:9406332,roughness:1,relief:.9}),y=[],P=(B,J,N,X)=>{let Z=new we(2*n,X,B-J);Z.translate(o,N-X/2,(B+J)/2),y.push(Z)};P(a+.02,f,c,.3);for(let B=0;B<u;B++)P(f-B*h,f-(B+1)*h-.02,c+(B+1)*d,(B+1)*d+.3);P(f-u*h,g,c+u*d,u*d+.3),r.add(new O(Pn(y),_));let w=x(.6,1.2),b=new O(new rt(2*n,l),w);b.rotation.x=Math.PI/2,b.position.set(o,m,(a+f)/2),r.add(b);let I=f-g,T=u*d,v=new O(new rt(2*n,Math.hypot(I,T)),w);v.position.set(o,m+T/2,(f+g)/2),v.rotation.x=Math.PI/2-Math.atan2(T,I),r.add(v);{let B=new Ut;B.moveTo(-n,0),B.lineTo(n,0),B.lineTo(n,2.3),B.lineTo(-n,2.3),B.closePath();let J=new pi;J.moveTo(-n,.001),J.lineTo(-n,i),J.absarc(0,i,n,Math.PI,0,!0),J.lineTo(n,.001),J.closePath(),B.holes.push(J);let N=new O(new bn(B,16),x(.4,.8));N.position.set(o,c,a-.01),N.rotation.y=Math.PI,r.add(N)}let C=new Oe;C.position.set(o-n+.02,c+1.5,a-1.7),C.rotation.y=Math.PI/2,r.add(C);let U=new O(new we(.07,.07,.26),Vn.FER);U.position.set(0,0,.13),C.add(U);let z=new O(new Ae(.035,.028,.45,8),new Pe({color:4072980,roughness:.9}));z.position.set(0,.13,.28),z.rotation.x=.3,C.add(z);let G=fn(.5);G.position.set(0,.43,.35),C.add(G),t.push(G);let Q=new cn(16756848,3.5,4.5,1.5);return Q.position.set(o,c+1.6,a-1.6),r.add(Q),{groupe:r,animer(B){Q.intensity=3.5+.5*Math.sin(B*10.3)+.4*Math.sin(B*23)}}}function QM({res:s,add:e,fondre:t,bloc:n,matPierreClaire:i,formePorte:r,DW:o,DH:a,DR:c,DC:l,aApex:u}){let h=new Oe;h.position.set(Rt,0,Ws),h.rotation.y=-Math.PI/2,e(h);let d=Vn.FER,f=r(0,0,.42);f.holes.push(r(0,0,0));let g=new an(f,{depth:.36,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20}),x=s.materiau("mur",1/1.2,1/1.2,{color:12630186,roughness:.95,relief:1.4}),m=new O(g,x);m.position.z=-.12,h.add(m);{let v=a+Math.sqrt(c*c-l*l),C=new O(new rt(.7,.875),new Pe({map:nm(),transparent:!0,alphaTest:.3,roughness:.6,metalness:.2}));C.position.set(0,v+.75,.05),h.add(C)}let p=1.6,E=new O(new rt(2*o+.6,6),new Dt({map:ZM(),fog:!1}));E.position.set(0,3,-p),h.add(E);for(let v of[-1,1]){let C=new O(new rt(p,6),s.materiau("mur",p/3,2,{color:12104360,roughness:.95}));C.position.set(v*o,3,-p/2),C.rotation.y=-v*Math.PI/2,h.add(C)}let _=new O(new rt(2*o,p),s.materiau("sol",1,.5,{color:10130054,roughness:1}));_.rotation.x=-Math.PI/2,_.position.set(0,.002,-p/2),h.add(_);let y=new O(new we(2*o+.2,.08,.5),i);y.position.set(0,.04,0),h.add(y);let P=new Pe({map:KM(),roughness:.82,color:12098176});P.map.wrapS=P.map.wrapT=dn,P.map.repeat.set(.33,.2);let w=[],b=a+Math.sqrt(c*c-l*l);for(let v of[-1,1]){let C=new Ut;v<0?(C.moveTo(-o,0),C.lineTo(0,0),C.lineTo(0,b-.01),C.absarc(l,a,c,u,Math.PI,!1)):(C.moveTo(0,0),C.lineTo(o,0),C.lineTo(o,a),C.absarc(-l,a,c,0,Math.PI-u,!1),C.lineTo(0,b-.01)),C.closePath();let U=new an(C,{depth:.1,bevelEnabled:!1,curveSegments:14});U.translate(-v*o,0,0);let z=new Oe;z.position.set(v*o,0,-.05),h.add(z),z.add(new O(U,P));let G=[],Q=X=>{let Z=X.index?X.toNonIndexed():X;Z.clearGroups();for(let le of Object.keys(Z.attributes))["position","normal","uv"].includes(le)||Z.deleteAttribute(le);G.push(Z)},B=-v;for(let X of[.55,1.75,2.95]){let Z=new we(o*.92,.09,.025);Z.translate(B*o*.46,X,.115),Q(Z);let le=new Lt(.07,.018,6,12,Math.PI*1.5);le.translate(B*o*.93,X+.02,.115),Q(le);for(let be=1;be<7;be++){let ke=new Ue(.022,6,4);ke.translate(B*o*.13*be,X,.13),Q(ke)}}for(let X=.25;X<a+.8;X+=.4)for(let Z=1;Z<=3;Z++){if(Math.abs((X-.55)%1.2)<.15)continue;let le=new Ue(.018,6,4);le.translate(B*o*(.25*Z),X,.11),Q(le)}let J=new Lt(.11,.022,8,18);J.translate(B*(o-.25),1.35,.14),Q(J);let N=new Ae(.07,.07,.02,12);N.rotateX(Math.PI/2),N.translate(B*(o-.25),1.47,.115),Q(N),z.add(new O(Pn(G),d)),w.push({pivot:z,s:v})}let I={type:"porte"};return h.traverse(v=>{v.isMesh&&w.some(C=>v.parent===C.pivot)&&(v.userData.action=I)}),{porte:{groupe:h,action:I,ouverture:0,cible:0,arret:{x:Rt-3.4,z:Ws,yaw:-Math.PI/2,pitch:.08},traversee:{x:Rt+1.2,z:Ws,yaw:-Math.PI/2,pitch:.02},delaiOuverture:1800,animer(v){this.ouverture+=(this.cible-this.ouverture)*Math.min(1,v*1.3);let C=this.ouverture*1.35;for(let U of w)U.pivot.rotation.y=U.s<0?-C:C}},animer(){}}}var Dn=window.CALENDRIER||{annee:2026,salles:[],cases:[],decor:[]},xr={"table-ronde":{construire:Np,ressources:Up},"salle-a-manger":{construire:Op,ressources:Bp},"chambre-du-roi":{construire:Wp,ressources:Vp},"salle-du-trone":{construire:im,ressources:tm}},Je=s=>document.querySelector(s),Sl=/apercu/.test(location.hash)||/apercu/.test(location.search),Yd="kaamelott-avent-vus-"+Dn.annee,dm="kaamelott-avent-apercu-jour",fm="kaamelott-avent-salle-vue-",qs=1.65,_i=matchMedia("(prefers-reduced-motion: reduce)").matches,Vd=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ro=(s,e,t)=>Math.max(e,Math.min(t,s)),Ca=0;if(Sl)try{Ca=+localStorage.getItem(dm)||1}catch{Ca=1}var tT=s=>new Date(Dn.annee,11,s);function nT(){try{let e={};for(let t of new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Zurich",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date))e[t.type]=+t.value;if(e.year&&e.month&&e.day)return{a:e.year,m:e.month,j:e.day}}catch{}let s=new Date;return{a:s.getFullYear(),m:s.getMonth()+1,j:s.getDate()}}function Ai(){if(Ca)return Ca;let{a:s,m:e,j:t}=nT();return s<Dn.annee||s===Dn.annee&&e<12?+Dn.avantPremiere||0:s===Dn.annee&&e===12?Math.min(t,25):25}var ds=s=>s<=Ai(),$d=s=>s<Ai(),Ia=s=>Dn.cases.find(e=>e.jour===s)||{jour:s};function iT(s){if(!s)return"";let e=String(s).match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);return e?e[1]:/^[\w-]{11}$/.test(s)?s:""}function Zd(s){return Array.isArray(s.repliques)&&s.repliques.length?s.repliques.map(e=>({texte:e.texte||e.replique||"",personnage:e.personnage||"",gif:e.gif||"",mp3:e.mp3||"",mp4:e.mp4||""})):[{texte:s.replique||"",personnage:s.personnage||"",gif:s.gif||"",mp3:s.mp3||"",mp4:s.mp4||""}]}var Wd=s=>s.texte?`\xAB ${s.texte} \xBB`:"R\xE9plique \xE0 renseigner",pm=s=>Zd(s).map(e=>e.mp3).filter(Boolean),Ao=new Set;try{Ao=new Set(JSON.parse(localStorage.getItem(Yd)||"[]"))}catch{}function sT(s){Ao.add(s);try{localStorage.setItem(Yd,JSON.stringify([...Ao]))}catch{}}var sm=0;function Ys(s){let e=Je("#toast");e.textContent=s,e.hidden=!1,clearTimeout(sm),sm=setTimeout(()=>{e.hidden=!0},2800)}var oi=null,So=!0,Xd=[],rm=new Map,Ra=new Set;function La(){if(oi){oi.state==="suspended"&&oi.resume().catch(()=>{});return}try{oi=new(window.AudioContext||window.webkitAudioContext),oi.resume()}catch{oi=null}}async function rT(s){let e=rm.get(s);if(!e){let t=await fetch(s);e=await oi.decodeAudioData(await t.arrayBuffer()),rm.set(s,e)}return e}function Kd(){for(let s of Xd)try{s.stop()}catch{}Xd=[]}async function _l(s){let e=[].concat(s).filter(Boolean);if(!(!oi||!So||!e.length))try{oi.state==="suspended"&&await oi.resume();let t=await Promise.all(e.map(rT));Kd();let n=oi.currentTime+.02;for(let i of t){let r=oi.createBufferSource();r.buffer=i,r.connect(oi.destination),r.start(n),Xd.push(r),n+=i.duration+.6}}catch{}}var Pa=!1;function mm(){let s=document.documentElement;document.fullscreenElement||!s.requestFullscreen||s.requestFullscreen().then(()=>{Pa=!0}).catch(()=>{})}function oT(){Pa&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Pa=!1}var gm=()=>document.fullscreenElement||document.webkitFullscreenElement||null;function aT(){let s=document.documentElement;if(gm()){Pa=!1,(document.exitFullscreen||document.webkitExitFullscreen)?.call(document);return}let e=s.requestFullscreen||s.webkitRequestFullscreen;if(e){Pa=!1;try{let t=e.call(s);t?.catch&&t.catch(()=>Ys("Le navigateur a refus\xE9 le plein \xE9cran."))}catch{}}}function om(){let s=document.querySelector("#btnPleinEcran");if(!s)return;let e=!!gm();s.setAttribute("aria-pressed",String(e)),s.querySelector(".lib").textContent=e?"Quitter le plein \xE9cran":"Plein \xE9cran"}var yr=Je("#scene"),wn=null;try{wn=new wc({canvas:yr,antialias:!0,powerPreference:"high-performance"})}catch{wn=null}var Xs=new Ac,At=new vn(70,1,.05,60);At.rotation.order="YXZ";var cT=matchMedia("(pointer: coarse)").matches,lT=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3,js=lT?"basse":cT?"moyenne":"haute",am=()=>js==="haute"?1.75:js==="moyenne"?1.5:1.25,uT={uniforms:{tDiffuse:{value:null},temps:{value:0},resolution:{value:new Me(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`},Gi=null,wo=null,El=null;function hT(){wn.shadowMap.enabled=!0,wn.shadowMap.type=Ph,Gi=new el(wn),Gi.addPass(new tl(Xs,At)),wo=new go(new Me(innerWidth/2,innerHeight/2),.55,.55,.88),wo.enabled=js!=="basse",Gi.addPass(wo),Gi.addPass(new nl),El=new mo(uT),Gi.addPass(El),Ml()}function vl(s=0){Gi?(El.uniforms.temps.value=s%100,Gi.render()):wn.render(Xs,At)}function xm(){if(ot?.lumieresOmbre){for(let s of ot.lumieresOmbre.fortes)s.castShadow=js!=="basse";for(let s of ot.lumieresOmbre.legeres)s.shadow.mapSize.set(js==="basse"?512:1024,js==="basse"?512:1024)}}var gr={n:0,somme:0,fait:!1};function dT(s){gr.fait||js==="basse"||(gr.n++,gr.somme+=s,!(gr.n<90)&&(gr.fait=!0,gr.somme/gr.n>.04&&(js="basse",wo&&(wo.enabled=!1),xm(),Ml())))}function Ml(){if(!wn)return;let s=innerWidth,e=innerHeight;wn.setPixelRatio(Math.min(devicePixelRatio,am())),wn.setSize(s,e,!1),Gi&&(Gi.setPixelRatio(Math.min(devicePixelRatio,am())),Gi.setSize(s,e),wo?.resolution.set(s/2,e/2),El?.uniforms.resolution.value.set(s,e)),At.aspect=s/e,At.fov=s<e?78:64,At.updateProjectionMatrix()}wn&&(wn.toneMapping=ma,wn.toneMappingExposure=1.25,addEventListener("resize",Ml),Ml());var ot=null,cm=(s,e)=>{let t=Dn.salles.findIndex(n=>n.id===s);return t<0?null:Dn.salles[t+e]||null},qd=s=>s?.jours?.length?Math.min(...s.jours):25,pt={yaw:0,pitch:-.04,cible:null,glisse:null,parcours:null},bo=new Map,_r=!1,Xn=!1;function fT(s){s.traverse(e=>{e.geometry?.dispose();for(let t of[].concat(e.material||[])){for(let n of["map","normalMap"])t[n]&&!t[n].userData?.gif&&t[n].dispose();t.dispose()}})}function pT(){let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#120b06"),t.addColorStop(.45,"#5e4430"),t.addColorStop(.55,"#b08860"),t.addColorStop(1,"#1a120c"),e.fillStyle=t,e.fillRect(0,0,256,128);let n=new yn(s);n.mapping=Qo,n.colorSpace=Pt;let i=new ro(wn),r=i.fromEquirectangular(n).texture;return i.dispose(),n.dispose(),r}async function ym(s,e){let t=xr[s],n=await Pp(t.ressources,e);ot&&(Xs.remove(ot.groupe),fT(ot.groupe),bo.clear()),ot=t.construire({decor:Dn.decor||[],res:n,moteur:RT}),ot.id=s;let i=cm(s,1),r=cm(s,-1);ot.porte&&(ot.porte.versSalle=i?.id||"",ot.porte.jour=qd(i)),ot.porteRetour&&(ot.porteRetour.versSalle=r?.id||""),xm(),Xs.add(ot.groupe),Xs.background=new tt(ot.brouillard),Xs.fog=new Rc(ot.brouillard,14,34),At.position.set(ot.depart.x,qs,ot.depart.z),pt.yaw=ot.depart.yaw,pt.pitch=(ot.depart.pitch??0)+(innerWidth<innerHeight?.06:0),pt.cible=null,pt.glisse=null,pt.parcours=null,Je("#nomSalle").textContent=Dn.salles.find(o=>o.id===s)?.nom||"",Ra.clear();for(let o of Object.keys(ot.cases).map(Number)){mT(o);let a=ot.cases[o];a.ouverture=a.cible,_m(o)<3.2&&Ra.add(o)}}function _m(s){let e=ot.cases[s];return Math.hypot(At.position.x-e.position.x,At.position.z-e.position.z)}function zd(s,e){s.map&&s.map!==e&&!s.map.userData?.gif&&s.map.dispose(),s.map=e,s.color.setScalar(1),s.needsUpdate=!0}function Em(s,e,t){let n=s.cadreRatio;e>n?(t.repeat.set(n/e,1),t.offset.set((1-n/e)/2,0)):(t.repeat.set(1,e/n),t.offset.set(0,0))}function mT(s){let e=ot?.cases[s];if(!e)return;let t=ds(s),n=$d(s),i=Ia(s);for(let u of e.matsVolets)u.color.setScalar(t?1:.45);if(e.pulse=t&&!n,e.cible=n?1:0,e.lumiereCible=0,!n)return;let r=Zd(i),o=r.map(Wd),a=[...new Set(r.map(u=>u.personnage).filter(Boolean))];a.length===1&&o.push("\u2014 "+a[0]),zd(e.plaque.material,lr(o,{taille:40}));let c=()=>zd(e.ecran.material,lr(r.map(Wd),{W:512,H:376,taille:40,titre:i.episode||""})),l=r.map(u=>u.gif).filter(Boolean);l.length&&!bo.has(s)?(bo.set(s,null),Promise.all(l.map(Mp)).then(u=>{for(let h of u)h.texture.userData.gif=!0;bo.set(s,{liste:u,i:0,t:0,c:e}),Em(e,u[0].ratio,u[0].texture),zd(e.ecran.material,u[0].texture)}).catch(()=>{bo.delete(s),c()})):l.length||c()}function Tl(s,e){let t=ot.limites;for(let n=0;n<2;n++){s=Ro(s,t.minX,t.maxX),e=Ro(e,t.minZ,t.maxZ);for(let i of ot.obstacles){let r=s-i.x,o=e-i.z,a=Math.hypot(r,o);if(a<i.r){let c=i.r/(a||.001);s=i.x+r*c,e=i.z+o*c}}}return{x:s,z:e}}var lm=new qc;function vm(s,e){let t=new Me(s/innerWidth*2-1,-(e/innerHeight)*2+1);lm.setFromCamera(t,At);for(let n of lm.intersectObject(ot.groupe,!0))if(!n.object.isSprite&&(n.object.userData.action||n.object.userData.sol||n.object.userData.mur))return n;return null}function ki(s,e,t=.35){let n=Tl(s.x,s.z),i={x:At.position.x,z:At.position.z},r=null,o=n.x-i.x,a=n.z-i.z,c=o*o+a*a;if(c>1e-4)for(let u of ot.obstacles){let h=Ro(((u.x-i.x)*o+(u.z-i.z)*a)/c,0,1),d=i.x+o*h,f=i.z+a*h,g=Math.hypot(d-u.x,f-u.z);if(g<u.r&&h>.05&&h<.95){let x=d-u.x,m=f-u.z;g<.001&&(x=-a,m=o);let p=(u.r+.6)/Math.hypot(x,m),E={x:u.x+x*p,z:u.z+m*p};r={x:2*E.x-(i.x+n.x)/2,z:2*E.z-(i.z+n.z)/2};break}}let l=r?(Math.hypot(r.x-i.x,r.z-i.z)+Math.hypot(n.x-r.x,n.z-r.z))*.8:Math.sqrt(c);pt.cible=null,pt.glisse={de:{x:i.x,z:i.z,yaw:pt.yaw,pitch:pt.pitch},vers:{x:n.x,z:n.z,yaw:s.yaw,pitch:s.pitch??-.02},ctrl:r,t:0,dur:Ro(l/3.4,t,2.4),fin:e}}function Mm(s,e,t){let n=new la(s.map(i=>new H(i.x,i.y??qs,i.z)),!1,"centripetal");pt.cible=null,pt.glisse=null,pt.parcours={courbe:n,t:0,dur:e,fin:t,avance:Math.min(.15,2/n.getLength())}}function gT(s){let e=pt.parcours;e.t=Math.min(1,e.t+s/e.dur);let t=Sm(e.t);e.courbe.getPointAt(t,At.position);let n=e.courbe.getPointAt(Math.min(1,t+e.avance)).sub(At.position);n.lengthSq()<1e-6&&n.copy(e.courbe.getTangentAt(Math.min(.999,t)));let i=Math.atan2(-n.x,-n.z),r=Ro(Math.atan2(n.y,Math.hypot(n.x,n.z))*.2,-.15,.15),o=Math.min(1,s*4);pt.yaw=bm(pt.yaw,i,o),pt.pitch+=(r-pt.pitch)*o,At.rotation.set(pt.pitch,pt.yaw,0),e.t>=1&&(pt.parcours=null,e.fin?.())}function xT(s,e){if(Xn||pt.parcours)return;let t=vm(s,e);if(!t)return;let n=t.object.userData.action;n?.type==="case"?_T(n.jour):n?.type==="porte"?ET():n?.type==="retour"?Da(-1):n?.type==="livre"?CT():n?.type==="objet"?n.toucher?.(t):t.object.userData.sol&&(pt.glisse=null,pt.cible=Tl(t.point.x,t.point.z))}function yT(s){let e=s.coins().map(o=>o.project(At)),t=e.map(o=>(o.x+1)/2*innerWidth),n=e.map(o=>(1-o.y)/2*innerHeight),i=Math.min(...t),r=Math.min(...n);return{left:i,top:r,width:Math.max(...t)-i,height:Math.max(...n)-r}}function _T(s){if(!ds(s)){Ys(`Patience ! Cette case s'ouvre le ${s} d\xE9cembre.`);return}let e=ot.cases[s];mm(),Xn=!0;let t=innerWidth<innerHeight?2.7:1.8,n={x:e.position.x+e.normale.x*t,z:e.position.z+e.normale.z*t,yaw:e.arret.yaw,pitch:Math.atan2(e.position.y-qs,t)};ki(n,()=>{let i=e.ouverture>.9;e.cible=1,e.lumiereCible=1,setTimeout(()=>{Xn=!1,wm(s,yT(e))},_i||i?150:900)},.6)}function ET(){let s=ot.porte;if(!s.versSalle){ki(s.arret),Ys("Cette porte ne m\xE8ne nulle part\u2026 pour l'instant.");return}if(!ds(s.jour)){ki(s.arret),Ys(`Cette porte s'ouvrira le ${s.jour} d\xE9cembre.`);return}Da(1)}function Gd(s,e){let t=s.groupe,n=t.rotation.y;return{x:t.position.x+Math.sin(n)*e,z:t.position.z+Math.cos(n)*e,yaw:n+Math.PI,pitch:.02}}async function Tm(s,e){try{localStorage.setItem(fm+s,"1")}catch{}await ym(s);let t=e==="avant"?ot.porteRetour:e==="arriere"?ot.porte:null,n=e==="avant"?ot.entree||t&&Gd(t,2.2):t?Gd(t,2.2):null;if(n)if(t?.parcours&&!_i){let i=[...t.parcours.points].reverse();At.position.set(i[0].x,i[0].y??qs,i[0].z),pt.yaw=Math.atan2(-(i[1].x-i[0].x),-(i[1].z-i[0].z)),pt.pitch=0,t.ouverture=1,t.cible=1,Mm(i,t.parcours.duree*.85,()=>{t.cible=0})}else if(t&&!_i){let i=Gd(t,.9);At.position.set(i.x,qs,i.z),pt.yaw=n.yaw,pt.pitch=n.pitch??0,t.ouverture=1,t.cible=1,ki(n,()=>{t.cible=0},1.3)}else At.position.set(n.x,qs,n.z),pt.yaw=n.yaw,pt.pitch=n.pitch??0}function Da(s=1){let e=s>0?ot.porte:ot.porteRetour;if(!(!e||Xn)){if(!e.versSalle){ki(e.arret);return}Xn=!0,ki(e.arret,()=>{e.cible=1,setTimeout(()=>{if(!xr[e.versSalle]){Ys("La suite du ch\xE2teau se pr\xE9pare\u2026 Revenez bient\xF4t !"),setTimeout(()=>{e.cible=0,Xn=!1},2200);return}let t=Je("#fondu"),n=async()=>{await Tm(e.versSalle,s>0?"avant":"arriere"),t.classList.remove("actif"),Xn=!1};if(e.parcours&&!_i){let i=e.parcours.duree||5;Mm(e.parcours.points,i),setTimeout(()=>t.classList.add("actif"),(i-.9)*1e3),setTimeout(n,i*1e3+100);return}ki(e.traversee,null,1.6),setTimeout(()=>t.classList.add("actif"),700),setTimeout(n,1500)},_i?300:e.delaiOuverture??1700)},.8)}}async function vT(s){if(Xn||!xr[s]||!ot||s===ot.id)return;Xn=!0;let e=Je("#fondu");e.classList.add("actif"),await new Promise(n=>setTimeout(n,_i?50:800));let t=Dn.salles.findIndex(n=>n.id===s)>Dn.salles.findIndex(n=>n.id===ot.id);await Tm(s,t?"avant":"arriere"),e.classList.remove("actif"),Xn=!1}var Wn=null;yr.addEventListener("pointerdown",s=>{s.pointerType==="mouse"&&s.button!==0||(Wn={id:s.pointerId,x:s.clientX,y:s.clientY,t:performance.now(),bouge:0},yr.setPointerCapture?.(s.pointerId))});yr.addEventListener("pointermove",s=>{if(Wn&&s.pointerId===Wn.id){let e=s.clientX-Wn.x,t=s.clientY-Wn.y;if(Wn.x=s.clientX,Wn.y=s.clientY,Wn.bouge+=Math.abs(e)+Math.abs(t),Wn.bouge>8&&!Xn){let n=s.pointerType==="touch"?.006:.004;pt.yaw+=e*n,pt.pitch=Ro(pt.pitch+t*n,-.7,.6),pt.glisse=null}}else if(s.pointerType==="mouse"&&ot){let e=vm(s.clientX,s.clientY);yr.style.cursor=e?.object.userData.action?"pointer":"grab"}});yr.addEventListener("pointerup",s=>{if(!Wn||s.pointerId!==Wn.id)return;let e=Wn.bouge<=8&&performance.now()-Wn.t<500;Wn=null,e&&ot&&xT(s.clientX,s.clientY)});yr.addEventListener("pointercancel",()=>{Wn=null});var yi=new Set;addEventListener("keydown",s=>{if(s.key==="Escape"){_r?Rm():Er?Qd():Je("#grille").hidden=!0;return}_r||vr||Er||Xn||s.target.closest?.("input, textarea, select")||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d","z","q"].includes(s.key)&&(yi.add(s.key),pt.cible=null,pt.glisse=null,s.preventDefault())});addEventListener("keyup",s=>yi.delete(s.key));var Co=new fo,Sm=s=>s*s*(3-2*s);function bm(s,e,t){let n=((e-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return s+n*t}function um(){let s=Co.getDelta(),e=Math.min(s,.05),t=Co.elapsedTime;if(!ot||_r||vr){ot&&vr&&(ot.animer(t),vl(t));return}dT(s),wT(s);let n=(yi.has("ArrowUp")||yi.has("w")||yi.has("z"))-(yi.has("ArrowDown")||yi.has("s")),i=(yi.has("ArrowLeft")||yi.has("a")||yi.has("q"))-(yi.has("ArrowRight")||yi.has("d"));if(pt.yaw+=i*1.8*e,n){let o=Tl(At.position.x-Math.sin(pt.yaw)*n*2.6*e,At.position.z-Math.cos(pt.yaw)*n*2.6*e);At.position.x=o.x,At.position.z=o.z}if(pt.cible){let o=pt.cible.x-At.position.x,a=pt.cible.z-At.position.z,c=Math.hypot(o,a);if(c<.04)pt.cible=null;else{let l=Math.min(c,2.6*e),u=Tl(At.position.x+o/c*l,At.position.z+a/c*l);At.position.x=u.x,At.position.z=u.z}}if(pt.glisse){let o=pt.glisse;o.t=Math.min(1,o.t+e/o.dur);let a=Sm(o.t);if(o.ctrl){let c=1-a;At.position.x=c*c*o.de.x+2*c*a*o.ctrl.x+a*a*o.vers.x,At.position.z=c*c*o.de.z+2*c*a*o.ctrl.z+a*a*o.vers.z}else At.position.x=o.de.x+(o.vers.x-o.de.x)*a,At.position.z=o.de.z+(o.vers.z-o.de.z)*a;pt.yaw=bm(o.de.yaw,o.vers.yaw,a),pt.pitch=o.de.pitch+(o.vers.pitch-o.de.pitch)*a,o.t>=1&&(pt.glisse=null,o.fin?.())}pt.parcours?gT(e):(At.position.y=qs,At.rotation.set(pt.pitch,pt.yaw,0)),ot.animer(t),ot.porte?.animer(e),ot.porteRetour?.animer(e);let r=Ai();for(let o of Object.values(ot.cases)){let a=_i?1:Math.min(1,e*3.2);o.ouverture+=(o.cible-o.ouverture)*a;let c=o.ouverture*1.95;o.volets[0].rotation.y=-c,o.volets[1].rotation.y=c,o.lumiere+=(o.lumiereCible-o.lumiere)*Math.min(1,e*4),o.halo.material.opacity=o.lumiere*.9,o.halo.scale.setScalar(1.6+o.lumiere*1.6);let l=o.pulse&&o.jour===r?.18+.16*Math.sin(t*3):0;for(let u of o.matsVolets)u.emissiveIntensity=l}for(let o of bo.values())if(o&&(o.liste[o.i].avancer(e*1e3),o.t+=e,o.liste.length>1&&o.t>6)){o.t=0,o.i=(o.i+1)%o.liste.length;let a=o.liste[o.i];Em(o.c,a.ratio,a.texture),o.c.ecran.material.map=a.texture,o.c.ecran.material.needsUpdate=!0}for(let o of Object.keys(ot.cases).map(Number)){let a=pm(Ia(o));if(!$d(o)||!a.length)continue;let c=_m(o);c<2.8&&!Ra.has(o)?(Ra.add(o),_l(a)):c>4&&Ra.delete(o)}vl(t)}var Po=null,Io=null,wa=null;function MT(){return window.YT?.Player?Promise.resolve():wa||(wa=new Promise((s,e)=>{window.onYouTubeIframeAPIReady=()=>s();let t=document.createElement("script");t.src="https://www.youtube.com/iframe_api",t.onerror=()=>e(new Error("API YouTube indisponible")),document.head.appendChild(t),setTimeout(()=>e(new Error("d\xE9lai d\xE9pass\xE9")),8e3)}).catch(s=>{throw wa=null,s}),wa)}function kd(s,e){let t=Je("#mLecteur");t.innerHTML=s?`<div class="vide"><p>Le lecteur ne peut pas s'afficher ici.</p><a class="btn" href="https://www.youtube.com/watch?v=${Vd(s)}${e?"&t="+ +e+"s":""}" target="_blank" rel="noopener">Regarder l'\xE9pisode sur YouTube</a></div>`:`<div class="vide"><p>L'\xE9pisode de ce jour n'est pas encore renseign\xE9.</p></div>`,Je("#mFini").hidden=!1}function TT(s,e){let t=Je("#ouverture");if(!s||_i){e();return}t.style.transition="none",Object.assign(t.style,{left:s.left+"px",top:s.top+"px",width:s.width+"px",height:s.height+"px",opacity:"1"}),t.hidden=!1,t.offsetWidth,t.style.transition="",t.classList.add("plein");let n=!1,i=()=>{n||(n=!0,e(),t.classList.add("fondu"),setTimeout(()=>{t.hidden=!0,t.classList.remove("plein","fondu")},450))};t.addEventListener("transitionend",i,{once:!0}),setTimeout(i,900)}function wm(s,e){let t=Ia(s);Io=s,TT(e,()=>{_r=!0,Je("#mJour").textContent=`${s} d\xE9cembre`,Je("#mEpisode").textContent=t.episode||"\xC9pisode \xE0 renseigner",Je("#mRevel").hidden=!0,Je("#mFini").hidden=!0,Je("#mPasser").hidden=!1,Je("#mPasser").textContent=Ao.has(s)&&s<Ai()?"Voir les r\xE9pliques":"Passer directement \xE0 la r\xE9plique";let n=Je("#mLecteur");n.innerHTML='<div id="yt"></div>';let i=iT(t.youtube);i?MT().then(()=>{Io===s&&(Po=new YT.Player("yt",{videoId:i,width:"100%",height:"100%",playerVars:{autoplay:1,start:+t.debut||0,...+t.fin?{end:+t.fin}:{},rel:0,playsinline:1,fs:1},events:{onReady:r=>{try{r.target.playVideo()}catch{}},onStateChange:r=>{r.data===0&&Jd()},onError:()=>kd(i,t.debut)}}))}).catch(()=>kd(i,t.debut)):kd("",0),Je("#modale").hidden=!1,Je("#modale .fermer").focus({preventScroll:!0})})}function Jd(){let s=Io;if(s==null)return;let e=Ia(s),t=Zd(e);Je("#mSurTitre").textContent=t.length>1?"Les r\xE9pliques du jour":"La r\xE9plique du jour";let n=Je("#mListe");n.innerHTML="";let i=(r,o,a)=>{let c=document.createElement("a");return c.className="btn",c.href=r,c.setAttribute("download",o),c.textContent=a,c};t.forEach((r,o)=>{let a=document.createElement("div");a.className="replique";let c=document.createElement("blockquote");if(c.textContent=Wd(r),a.append(c),r.personnage){let h=document.createElement("p");h.className="perso",h.textContent="\u2014 "+r.personnage,a.append(h)}let l=document.createElement("div");l.className="actions";let u=`kaamelott-${String(s).padStart(2,"0")}${t.length>1?"-"+(o+1):""}`;if(r.mp3){let h=document.createElement("button");h.className="btn",h.textContent="\xC9couter",h.addEventListener("click",()=>{La(),_l(r.mp3)}),l.append(h)}r.gif&&l.append(i(r.gif,u+".gif","T\xE9l\xE9charger le GIF")),r.mp3&&l.append(i(r.mp3,u+".mp3","T\xE9l\xE9charger l'audio")),r.mp4&&l.append(i(r.mp4,u+".mp4","T\xE9l\xE9charger la vid\xE9o")),l.children.length&&a.append(l),n.append(a)}),Je("#mSansFichiers").hidden=t.some(r=>r.gif||r.mp3||r.mp4),Je("#mRevel").hidden=!1,Je("#mRevel").scrollTop=0,Je("#mPasser").hidden=!0,Je("#mFini").hidden=!0,Ao.has(s)||(sT(s),tf());try{Po?.pauseVideo()}catch{}_l(pm(e))}function ST(){let s=Ia(Io);Je("#mRevel").hidden=!0,Je("#mPasser").hidden=!1,Je("#mPasser").textContent="Voir les r\xE9pliques";try{Po?.seekTo(+s.debut||0,!0),Po?.playVideo()}catch{}}function Rm(){try{Po?.destroy()}catch{}let s=Io;Po=null,Io=null,Je("#mLecteur").innerHTML="",Je("#modale").hidden=!0,_r=!1,Kd(),oT(),Co.getDelta();let e=ot?.cases[s];e&&(e.lumiereCible=0,$d(s)||(e.cible=0))}Je("#modale .fermer").addEventListener("click",Rm);Je("#mPasser").addEventListener("click",()=>Jd());Je("#mFini").addEventListener("click",()=>Jd());Je("#mRevoir").addEventListener("click",ST);var Er=!1;function bT(s,{bouton:e="Reposer"}={}){Je("#lContenu").innerHTML=s,Je("#lFermer").textContent=e,Je("#lecture").hidden=!1,Er=!0,Je("#lFermer").focus({preventScroll:!0})}function Qd(){Je("#lecture").hidden=!0,Er=!1,Co.getDelta()}Je("#lFermer").addEventListener("click",Qd);Je("#lecture").addEventListener("click",s=>{s.target.id==="lecture"&&Qd()});var ef="kaamelott-avent-temps-jour-",zi={jour:-1,s:0,enregistre:0};function Am(){let s=Ai();if(zi.jour!==s){let e=0;try{e=+localStorage.getItem(ef+s)||0}catch{}zi={jour:s,s:e,enregistre:e}}return zi.s}function wT(s){if(Am(),!(Er||document.hidden)&&(zi.s+=Math.min(s,.25),zi.s-zi.enregistre>5)){zi.enregistre=zi.s;try{localStorage.setItem(ef+zi.jour,String(Math.round(zi.s)))}catch{}}}var RT={get jour(){return Ai()},estOuverte:ds,toast:Ys,allerA:(s,e)=>{Xn||ki(s,e)},passer:()=>Da(1),lire:bT,occupe:()=>vr||_r||Er,tempsDuJour:Am,visiteur:()=>({x:At.position.x,z:At.position.z,yaw:pt.yaw}),jouer:s=>_l(s)};function tf(){let s=Ai(),e=i=>{let r=ds(i),o=Ao.has(i)&&i<s,a=r?o?"vue":"ouverte":"fermee",c=r?o?"vue":"\xE0 ouvrir":`le ${i} d\xE9c.`;return`<button class="case ${a}${i===s?" aujourdhui":""}" data-jour="${i}"><span class="num">${i}</span><span class="etat">${c}</span></button>`},t=Dn.salles.filter(i=>ds(qd(i))),n=Dn.salles.filter(i=>!ds(qd(i))).flatMap(i=>i.jours);Je("#gContenu").innerHTML=t.map(i=>{let r=ot&&i.id===ot.id,o=wn&&ot&&!r&&xr[i.id],a=r?' <span class="ici">vous \xEAtes ici</span>':o?` <button class="lien aller" data-salle="${Vd(i.id)}">aller dans cette salle</button>`:"";return`
    <section>
      <h3>${Vd(i.nom)}${a}</h3>
      <div class="cases">${i.jours.map(e).join("")}</div>
    </section>`}).join("")+(n.length?`
    <section>
      <h3>La suite\u2026 surprise !</h3>
      <div class="cases">${n.map(e).join("")}</div>
    </section>`:"")}Je("#gContenu").addEventListener("click",s=>{let e=s.target.closest(".aller");if(e){Je("#grille").hidden=!0,vT(e.dataset.salle);return}let t=s.target.closest(".case");if(!t)return;let n=+t.dataset.jour;if(!ds(n)){Ys(`Patience ! Cette case s'ouvre le ${n} d\xE9cembre.`);return}La(),mm(),wm(n,t.getBoundingClientRect())});Je("#btnGrille").addEventListener("click",()=>{tf(),Je("#grille").hidden=!1});Je("#gFermer").addEventListener("click",()=>{wn&&(Je("#grille").hidden=!0)});(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&(Je("#btnPleinEcran").hidden=!1,Je("#btnPleinEcran").addEventListener("click",aT),document.addEventListener("fullscreenchange",om),document.addEventListener("webkitfullscreenchange",om));Je("#btnSon").addEventListener("click",()=>{So=!So,Je("#btnSon").setAttribute("aria-pressed",String(So)),Je("#btnSon .lib").textContent=So?"Son activ\xE9":"Son coup\xE9",So||Kd()});var vr=!0,Aa=!1,jd=!0;function AT(){let s=ot.vueLivre;At.position.set(s.x,qs,s.z),pt.yaw=s.yaw,pt.pitch=s.pitch,At.rotation.set(pt.pitch,pt.yaw,0)}function CT(){ot.vueLivre&&(Xn=!0,ki(ot.vueLivre,()=>{Xn=!1,vr=!0,Je("#hud").hidden=!0;let s=Je("#livre");s.classList.remove("ferme","parti"),s.hidden=!1}))}function PT(){La();let s=Je("#livre");s.classList.add("ferme"),setTimeout(()=>{s.classList.add("parti"),vr=!1,Co.getDelta(),Je("#hud").hidden=!1;let e=Aa&&ot.porte?.passageAuto;Aa=!1,e?Da():ki(ot.depart,null,1.4),jd&&(jd=!1,Je("#aide").hidden=!1,setTimeout(()=>Je("#aide").classList.add("estompe"),6e3))},_i?50:750),setTimeout(()=>{s.hidden=!0},_i?100:1300)}function hm(){let s=Ai();if(Sl)return`Aper\xE7u : on fait comme si on \xE9tait le ${s>=25?"25":s} d\xE9cembre.`;if(s===0){let e=Math.ceil((tT(1)-new Date)/864e5);return e<=1?"La premi\xE8re case s'ouvre demain !":`La premi\xE8re case s'ouvre dans ${e} jours.`}return s>=25?"Joyeux No\xEBl ! Toutes les cases sont ouvertes.":`Aujourd'hui, la case ${s} vous attend.`}function IT(){if(!Sl)return;let s=Je("#apJour");s.innerHTML=Array.from({length:25},(e,t)=>t+1).map(e=>`<option value="${e}"${e===Ca?" selected":""}>${e===25?"No\xEBl":e+" d\xE9c."}</option>`).join(""),s.addEventListener("change",()=>{try{localStorage.setItem(dm,s.value)}catch{}location.reload()}),Je("#apReset").addEventListener("click",()=>{try{localStorage.removeItem(Yd);for(let e of Object.keys(localStorage))(e.startsWith(fm)||e.startsWith(ef)||e.startsWith("kaamelott-avent-chambre-"))&&localStorage.removeItem(e)}catch{}location.reload()}),Je("#apercu").hidden=!1}async function LT(){Je("#statut").textContent=hm(),IT();let s=Je("#entrer"),e=Dn.salles.map(c=>c.id).filter(c=>xr[c]),t=e[0]||Object.keys(xr)[0],n=0;for(let c of Dn.salles)xr[c.id]&&ds(c.jours[0])&&(t=c.id,n=c.jours[0]);let i=e.indexOf(t);i>0&&Ai()===n&&(Aa=!0,t=e[i-1]);let r=!wn||t===e[0];r||(Je("#livre").hidden=!0,Je("#arrivee").hidden=!1);try{await Promise.race([Promise.all([document.fonts.load('64px "Uncial Antiqua"'),document.fonts.load('italic 40px "Cormorant Garamond"'),document.fonts.load('40px "Cormorant Garamond"')]),new Promise(c=>setTimeout(c,3e3))])}catch{}if(!wn){s.disabled=!1,s.textContent="Voir les cases",s.addEventListener("click",()=>{La(),Je("#livre").hidden=!0,tf(),Je("#grille").hidden=!1});return}if(hT(),Xs.environment=pT(),Xs.environmentIntensity=.3,await ym(t,c=>{let l=`Le ch\xE2teau se pr\xE9pare\u2026 ${Math.round(c*100)} %`;r?s.textContent=l:Je("#arriveeTexte").textContent=l}),s.addEventListener("click",PT),r){ot.vueLivre&&AT(),vl(),wn.setAnimationLoop(um),s.disabled=!1,s.textContent="Fermer le livre";return}vr=!1,jd=!1,s.disabled=!1,s.textContent="Fermer le livre",vl(),wn.setAnimationLoop(um),Co.getDelta(),Je("#hud").hidden=!1;let a=Je("#arrivee");a.classList.add("parti"),setTimeout(()=>{a.hidden=!0},_i?50:1300),setTimeout(()=>Ys(hm()),_i?100:900),Aa&&ot.porte?.passageAuto&&Da(),Aa=!1}for(let s of["pointerup","touchend","click","keydown"])addEventListener(s,La,{passive:!0});var DT=Ai();function bl(){Sl||document.hidden||Ai()!==DT&&!_r&&!Er&&location.reload()}document.addEventListener("visibilitychange",bl);addEventListener("pageshow",bl);addEventListener("focus",bl);setInterval(bl,3e4);LT();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
