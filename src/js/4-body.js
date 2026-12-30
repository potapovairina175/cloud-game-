/* ---------- bodies: bones, skin, cloth and falling ----------
   Everything here lives in a mirrored world: X = -x. It is right-handed, so the rig,
   the cloth and the falling bodies share one set of formulas; the shader flips X back. */
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),nrm=a=>{const l=len(a);return l>1e-7?[a[0]/l,a[1]/l,a[2]/l]:[0,1,0]},mx3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const tr=(m,v)=>[m[0][0]*v[0]+m[1][0]*v[1]+m[2][0]*v[2],m[0][1]*v[0]+m[1][1]*v[1]+m[2][1]*v[2],m[0][2]*v[0]+m[1][2]*v[1]+m[2][2]*v[2]],itr=(m,v)=>[dt3(m[0],v),dt3(m[1],v),dt3(m[2],v)],mm=(a,b)=>[tr(a,b[0]),tr(a,b[1]),tr(a,b[2])];
const fr=(y,z)=>{y=nrm(y);let x=crs(y,z);if(len(x)<1e-5)x=crs(y,[.3,.2,1]);x=nrm(x);return[x,y,crs(x,y)]};
const eul=(a,p,r)=>{const c=Math.cos(a),s=Math.sin(a),d=Math.cos(p),t=Math.sin(p),e=Math.cos(r),u=Math.sin(r);return mm([[c,0,-s],[0,1,0],[s,0,c]],mm([[1,0,0],[0,d,t],[0,-t,d]],[[e,-u,0],[u,e,0],[0,0,1]]))};
/* a wrist has its limits. An empty hand goes on from the forearm; a hand on the haft lies across it, but leans after the arm, as every hand does that holds a long thing */
function wristG(y,b0,free,C){const f=nrm(b0);if(free){/* the thumb looks ahead and a little inwards */const w=add(C[2],mul(C[0],.45)),q=sub(w,mul(f,dt3(w,f)));return fr(len(q)>.2?nrm(q):nrm(sub(C[1],mul(f,dt3(C[1],f)))),f)}
 const n=nrm(sub(f,mul(y,dt3(f,y)))),a=Math.acos(cl(dt3(n,f),-1,1)),t=cl(a-.55,0,.75);if(t<.001)return fr(y,n);const z=nrm(sub(f,mul(n,dt3(f,n)))),Z=add(mul(n,Math.cos(t)),mul(z,Math.sin(t))),Y=sub(y,mul(Z,dt3(y,Z)));return fr(nrm(Y),Z)}
/* a leg bone takes the frame of the foot, tipped the shortest way onto its own line: so it never turns round itself, however far it leans */
function shinF_(d,F){const y=nrm(d),u=F[1],c=dt3(u,y);if(c<-.94)return fr(d,F[2]);const w=[u[1]*y[2]-u[2]*y[1],u[2]*y[0]-u[0]*y[2],u[0]*y[1]-u[1]*y[0]],k=1/(1+c),R=v=>{const e=dt3(w,v)*k;return[v[0]*c+w[1]*v[2]-w[2]*v[1]+w[0]*e,v[1]*c+w[2]*v[0]-w[0]*v[2]+w[1]*e,v[2]*c+w[0]*v[1]-w[1]*v[0]+w[2]*e]};return[R(F[0]),y,R(F[2])]}
function ik(a,t,l1,l2,pole){let d=sub(t,a),L=len(d);const mxl=(l1+l2)*.997;if(L>mxl){d=mul(d,mxl/L);t[0]=a[0]+d[0];t[1]=a[1]+d[1];t[2]=a[2]+d[2];L=mxl}if(L<.08)L=.08;const n=mul(d,1/L),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(l1*l1-x*x,0)),p=nrm(sub(pole,mul(n,dt3(pole,n))));return[a[0]+n[0]*x+p[0]*h,a[1]+n[1]*x+p[1]*h,a[2]+n[2]*x+p[2]*h]}

const NB=33,BD={};
/* who is who. sc size, up/dn chest split, hd head pivot, ank ankle height, ep elbow poles, caps cloth radii */
const EL={up:.09,dn:.26,hd:[0,.268,.012],hc:[0,.100,.012],ank:.085,pr:.8,pl:.8,rz:[.150,.100,.118,.075],gs:.18};
const godly=t=>t==='h'||t==='dr8';
const KD={h:{open:1,sc:1.22,up:.10,dn:.27,hd:[0,.270,.030],hc:[0,.112,.014],ank:.095,pr:.75,pl:.75,rz:[.170,.165,.122,.088],gs:.18,cloth:[[.020,.0125,.0135],[.020,.0125,.0135],[.0135,.0118,.0130],[.020,.0125,.0135],[.0135,.0118,.0130]]},
 b:{...EL,sc:1,cloth:[[.095,.20,.17],[.095,.20,.17],[.74,.62,.40]]},a:{...EL,sc:1,cloth:[[.105,.21,.10],[.10,.17,.09],[.74,.62,.40]]},g:{...EL,sc:1.04,gs:.0,cloth:[[.10,.14,.30],[.09,.12,.26],[.42,.27,.15]]},
 m:{...EL,sc:1,cloth:[[.155,.085,.27],[.12,.085,.175],[.72,.74,.80]]},f:{...EL,sc:1.02,gs:.40,cloth:[[.50,.07,.07],[.42,.06,.06],[.62,.20,.09]]},s:{...EL,sc:.98,cloth:[[.075,.095,.085],[.070,.080,.078],[.13,.115,.11]]},
 k:{...EL,sc:1.16,gs:.17,cloth:[[.34,.07,.06],[.40,.07,.06],[.30,.20,.13]]},p:{...EL,sc:1.0,cloth:[[.105,.013,.013],[.080,.010,.010],[.020,.005,.005]]},w:{...EL,sc:1.24,cloth:[[.72,.70,.64],[.55,.44,.22],[.86,.84,.80]]},
 r:{open:1,sc:1.5,up:.10,dn:.27,hd:[0,.245,.110],hc:[0,.075,.090],ank:.095,pr:.8,pl:.8,rz:[.21,.18,.15,.12],gs:.24,cloth:[[.16,.10,.07],[.16,.10,.07]]},
 t:{sc:1.50,up:.10,dn:.27,hd:[0,.235,.105],hc:[0,.060,.060],ank:.095,pr:.8,pl:.8,rz:[.20,.17,.15,.12],gs:.0,cloth:[[.13,.16,.09],[.12,.15,.085]]},n:{sc:1.06,up:.10,dn:.27,hd:[0,.215,.100],hc:[0,.045,.060],ank:.085,pr:.8,pl:.8,rz:[.11,.09,.08,.06],gs:.0,cloth:[[.11,.13,.08],[.10,.12,.075]]},y:{sc:1.12,up:.10,dn:.27,hd:[0,.250,.020],hc:[0,.080,.012],ank:.085,pr:.8,pl:.8,rz:[.11,.10,.09,.07],gs:.0,cloth:[[.40,.36,.28],[.38,.34,.26],[.42,.38,.30]]}};
function calmFace(S,B,n){const T=[];let c=[0,0,0];for(let i=0;i<n;i++){const y=S[i*8+1]*SPAN;if(B[i*16+6]!==3||B[i*16+7]!==6||y<1.525||S[i*8+2]*SPAN<-.02)continue;T.push(i);for(let q=0;q<3;q++)c[q]+=B[i*16+12+q]}if(T.length<4)return;c=c.map(v=>v/T.length);const N=new Int8Array(B.buffer),gr=(c[0]+c[1]+c[2])/3;
 for(const i of T){const x=S[i*8]*SPAN,y=S[i*8+1]*SPAN,z=S[i*8+2]*SPAN,X=x/.068,Y=(y-1.628)/.100,Z=(z-.022)/.083,l=Math.hypot(X,Y,Z)||1,k=.55;S[i*8]=(x+(X/l*.068-x)*k)/SPAN;S[i*8+1]=(y+(1.628+Y/l*.100-y)*k*.5)/SPAN;S[i*8+2]=(z+(.022+Z/l*.083-z)*k*(z>.10?.7:1))/SPAN;
  let a=X/l/.068,b=Y/l/.100,d=Z/l/.083;const m=Math.hypot(a,b,d);a/=m;b/=m;d/=m;let e=[a,b,d].map((v,q)=>v*.80+N[i*16+8+q]/127*.20);const h=Math.hypot(...e)||1;for(let q=0;q<3;q++)N[i*16+8+q]=e[q]/h*127;
  /* two soft hollows where the eyes are, a little shade under the brow and the jaw, nothing else */const ey=Math.exp(-(((Math.abs(x)-.029)/.017)**2)-(((y-1.633)/.013)**2)),sh=(1-.66*ey)*(1-.30*cl((1.585-y)/.06,0,1))*1.85;for(let q=0;q<3;q++)B[i*16+12+q]=Math.min(255,(c[q]*.8+gr*.2)*sh)}}
/* ---------- the shape that only throws a shadow ----------
   A shadow is one dark outline; what lies inside of it nobody sees. The coarsest body is folded further, edge by edge, always the edge whose loss moves the surface least.
   A point folds into its neighbour and vanishes, so those that stay keep their bones and nothing new has to be stored but the list of corners */
function shadeOf(S,B,I,goal){const n=S.length>>3,at=new Map,W=new Int32Array(n);for(let i=0;i<n;i++){const k=(S[i*8]+32768)*4294967296+(S[i*8+1]+32768)*65536+S[i*8+2]+32768,h=at.get(k);if(h===undefined)at.set(k,i);W[i]=h===undefined?i:h}
 const T=[],V=new Map,vert=i=>{let v=V.get(i);if(!v)V.set(i,v={i,x:S[i*8]*SPAN,y:S[i*8+1]*SPAN,z:S[i*8+2]*SPAN,q:new Float64Array(10),t:new Set,s:0});return v};
 for(let i=0;i<I.length;i+=3){const a=W[I[i]],b=W[I[i+1]],c=W[I[i+2]];if(a===b||b===c||a===c)continue;const A=vert(a),D=vert(b),C=vert(c),t={v:[A,D,C],on:1,a:0};T.push(t);const ux=D.x-A.x,uy=D.y-A.y,uz=D.z-A.z,vx=C.x-A.x,vy=C.y-A.y,vz=C.z-A.z;let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1e-12;t.a=l;x/=l;y/=l;z/=l;const d=-(x*A.x+y*A.y+z*A.z),w=l,Q=[x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d];for(const p of t.v){p.t.add(t);for(let j=0;j<10;j++)p.q[j]+=Q[j]*w}}
 /* a thin blade loses its outline first of all: a small weapon is kept whole */const arm={},area={},thin={};let wide=0;for(const t of T){const b=B[t.v[0].i*16+6];arm[b]=(arm[b]||0)+1;area[b]=(area[b]||0)+t.a}for(const b in area)wide=Math.max(wide,area[b]);/* a hand is small, yet everyone looks at it */for(const b in area)thin[b]=goal>500?Math.min(12,wide/(area[b]+1e-9)):1;
 /* open ends of a sleeve or a wrist stay where they are, or the arm shrinks to its middle */const rim=new Map;for(const t of T)for(let i=0;i<3;i++){const a=t.v[i],b=t.v[(i+1)%3],k=a.i<b.i?a.i*65536+b.i:b.i*65536+a.i;rim.set(k,rim.has(k)?0:[a,b])}for(const e of rim.values())if(e){e[0].rim=e[1].rim=1}
 let left=T.length;const err=(q,p)=>q[0]*p.x*p.x+2*q[1]*p.x*p.y+2*q[2]*p.x*p.z+2*q[3]*p.x+q[4]*p.y*p.y+2*q[5]*p.y*p.z+2*q[6]*p.y+q[7]*p.z*p.z+2*q[8]*p.z+q[9],
 H=[],less=(a,b)=>a[0]<b[0],push=e=>{let i=H.length;H.push(e);while(i){const p=i-1>>1;if(!less(e,H[p]))break;H[i]=H[p];i=p}H[i]=e},pop=()=>{const r=H[0],e=H.pop(),n=H.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&less(H[c+1],H[c]))c++;if(!less(H[c],e))break;H[i]=H[c];i=c}H[i]=e}return r},
 bone=v=>B[v.i*16+6], /* would a face turn over? then the limb is being squashed flat */flips=(u,v)=>{for(const t of u.t){const[a,b,c]=t.v;if(a===v||b===v||c===v)continue;const p=a===u?b:b===u?c:a,q=a===u?c:b===u?a:b,ex=q.x-p.x,ey=q.y-p.y,ez=q.z-p.z,ax=u.x-p.x,ay=u.y-p.y,az=u.z-p.z,bx=v.x-p.x,by=v.y-p.y,bz=v.z-p.z,x=ey*az-ez*ay,y=ez*ax-ex*az,z=ex*ay-ey*ax,X=ey*bz-ez*by,Y=ez*bx-ex*bz,Z=ex*by-ey*bx;if(x*X+y*Y+z*Z<.15*Math.hypot(x,y,z)*Math.hypot(X,Y,Z))return 1}return 0},
 best=u=>{const ub=bone(u),iron=ub>17&&ub<21;if(iron&&arm[ub]<=60)return;let m=1e9,w=null;for(const t of u.t)for(const v of t.v){if(v===u||u.rim&&!v.rim)continue;const d=(u.x-v.x)**2+(u.y-v.y)**2+(u.z-v.z)**2;let e=Math.max(0,err(u.q,v))+Math.max(0,err(v.q,v))*.5+d*1e-6+(bone(u)!==bone(v)?4e-6+d*4e-3:0);e*=thin[ub];if(u.rim)e+=d*(goal>500?2e-3:2e-4);if(iron&&goal<500)e=e*14+d*4e-5;if(e<m&&!flips(u,v)){m=e;w=v}}if(w)push([m,u,w,++u.s])};
 for(const v of V.values())best(v);
 while(left>goal&&H.length){const[,u,v,s]=pop();if(u.s!==s||!u.t||!v.t)continue;const near=new Set;for(const t of u.t){if(t.v.includes(v)){t.on=0;left--;for(const p of t.v)if(p!==u)p.t.delete(t)}else{t.v[t.v.indexOf(u)]=v;v.t.add(t)}for(const p of t.v)near.add(p)}for(let j=0;j<10;j++)v.q[j]+=u.q[j];u.t=null;u.s++;near.delete(u);near.add(v);for(const p of near)if(p.t&&p.t.size)best(p)}
 const J=[];for(const t of T)if(t.on)J.push(t.v[0].i,t.v[1].i,t.v[2].i);return J}
const SPAN=2.6/32767,CON=[2,3,0,1,2,6,0,12,2,7,0,13];
function mkBody(k,entry,D){
 // Loading a body replaces raw with geometry and adds GPU state to skin.
 // Never write these back into the shared catalog, even on a retry.
 const A={...entry,skin:entry.skin&&entry.skin.slice()};
 let p=0;const lod=[];let blade=[0,1];
 for(const L of A.lod){const n=L.nv,q=new ArrayBuffer(n*16),S=new Int16Array(q),B=new Uint8Array(q);
  for(let c=0;c<3;c++){let v=0;for(let i=0;i<n;i++){v=(v+D[p+i]+(D[p+n+i]<<8))&65535;S[i*8+c]=v}p+=2*n}
  for(let c=0;c<3;c++){for(let i=0;i<n;i++)B[i*16+8+c]=D[p+i];p+=n}for(let c=0;c<3;c++){for(let i=0;i<n;i++)B[i*16+12+c]=D[p+i];p+=n}for(const c of[7,6,11,15]){for(let i=0;i<n;i++)B[i*16+c]=D[p+i];p+=n}
  let UV_=null;if(A.skin){UV_=new Uint16Array(n*4);const ax=new Int8Array(UV_.buffer);for(let c=0;c<2;c++){let v=0;for(let i=0;i<n;i++){v=(v+D[p+i]+(D[p+n+i]<<8))&65535;UV_[i*4+c]=v}p+=2*n}for(let c=0;c<3;c++){for(let i=0;i<n;i++)ax[i*8+4+c]=D[p+i];p+=n}}
  if(!godly(k)&&k!=='h')calmFace(S,B,n);
  const m=L.ni,big=n>65535,I=new(big?Uint32Array:Uint16Array)(m);{let v=0;for(let i=0;i<m;i++){v=(v+D[p+i]+(D[p+m+i]<<8)+(D[p+2*m+i]<<16))&0xffffff;I[i]=v}p+=3*m}
  for(const b in L.r){const[s,e]=L.r[b];if(b==='18'&&!lod.length){let a=9,z=-9;for(let i=s;i<s+e;i++){const q=I[i]*8,g=A.bind[18],y=((S[q]*SPAN-g[9])*g[3]+(S[q+1]*SPAN-g[10])*g[4]+(S[q+2]*SPAN-g[11])*g[5]);a=Math.min(a,y);z=Math.max(z,y)}blade=[Math.max(a,0),z]}}
  const coarse=lod.length===(A.skin&&A.lod.length>3?3:2);const v=gl.createVertexArray();const vb_=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,vb_);gl.bufferData(gl.ARRAY_BUFFER,q,gl.STATIC_DRAW);for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);
  gl.vertexAttribPointer(0,3,gl.SHORT,true,16,0);gl.vertexAttribPointer(1,4,gl.BYTE,true,16,8);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,16,12);gl.vertexAttribIPointer(3,2,gl.UNSIGNED_BYTE,16,6);if(UV_){gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,UV_,gl.STATIC_DRAW);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,2,gl.UNSIGNED_SHORT,true,8,0);gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,3,gl.BYTE,true,8,4)}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.bindVertexArray(null);lod.push({v,n:m,t:big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,has:new Set(Object.keys(L.r).map(Number))});
  if(coarse){const J=shadeOf(S,B,I,k==='dr8'?1900:godly(k)?1100:340),w=gl.createVertexArray();gl.bindVertexArray(w);gl.bindBuffer(gl.ARRAY_BUFFER,vb_);for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,3,gl.SHORT,true,16,0);gl.vertexAttribPointer(1,4,gl.BYTE,true,16,8);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,16,12);gl.vertexAttribIPointer(3,2,gl.UNSIGNED_BYTE,16,6);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,big?new Uint32Array(J):new Uint16Array(J),gl.STATIC_DRAW);gl.bindVertexArray(null);lod.sh={v:w,n:J.length,t:big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,has:lod[lod.length-1].has}}
  if(A.skin&&lod.length===4)A.raw={S,B,J:I};
  /* the fourth shape, for those who lie or stand far away: neighbours of one bone are melted into one point */if(lod.length===3&&k!=='h'&&!A.skin){const at=new Map,R=new Uint32Array(n),q_=(A.big_||.115)/SPAN;for(let i=0;i<n;i++){const j=B[i*16+6]*32+B[i*16+7]+'_'+Math.round(S[i*8]/q_)+'_'+Math.round(S[i*8+1]/q_)+'_'+Math.round(S[i*8+2]/q_);let h=at.get(j);if(h===undefined)at.set(j,h=i);R[i]=h}const J=[];for(let i=0;i<m;i+=3){const a=R[I[i]],b=R[I[i+1]],c=R[I[i+2]];if(a!==b&&b!==c&&a!==c)J.push(a,b,c)}const v3=gl.createVertexArray(),e3=gl.createBuffer();gl.bindVertexArray(v3);gl.bindBuffer(gl.ARRAY_BUFFER,vb_);for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,3,gl.SHORT,true,16,0);gl.vertexAttribPointer(1,4,gl.BYTE,true,16,8);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,16,12);gl.vertexAttribIPointer(3,2,gl.UNSIGNED_BYTE,16,6);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e3);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,big?new Uint32Array(J):new Uint16Array(J),gl.STATIC_DRAW);gl.bindVertexArray(null);A.raw={S,B,J};lod.push({v:v3,n:J.length,t:big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,has:lod[2].has});break}}
 const bind=[...A.bind];if(A.bind.length<=20)bind[20]=bind[18];for(let i=A.bind.length>20?4:0;i<12;i++)bind[21+i]=bind[CON[i]];
 BD[k]={...KD[k],sk:A.skin,raw:A.raw,bind,k,lod,blade,cl:A.cloth.map((c,i,L)=>({...c,rag:k==='h'||k==='p'||k[0]==='d'&&k[2]>'5'||c.bone===3?c.rag:k==='giant'?.24:['w','king','lord'].includes(k)?.17:.19,col:(k==='h'||k[2]>'7'?KD[k].cloth[i]:/* hair, a cloak, or the coloured strip that hangs before the belt */KD[k].cloth[c.bone===3?2:c.bone===2&&['c','x','v','i','l','e','d','o','u','z','β','king','inq'].includes(k)&&KD[k].cloth[2]?2:i]).map((v,_,a)=>k==='h'||k[2]>'7'?v:!i?mix(v,(a[0]+a[1]+a[2])/3,.10)*.92:mix(v,(a[0]+a[1]+a[2])/3,.25)*(c.bone===3?.52:.46)),hair:c.bone===3})),hip:A.hip,sh:A.sh,L:A.len}}

/* pose layout: every number of a stance in one array */
const PX={pel:0,py:3,pp:4,pr:5,cy:6,cp:7,cr:8,hy:9,hp:10,fl:11,fr:14,tl:17,tR:18,yl:19,yr:20,gr:21,bd:24,lh:27,lw:30,bl:31,rp:34,hr:35,hl:38},NF=41;/* hr, hl: the wrists of the hind pair, seen from the ribs */
const CAP={waist:[2,3],neck:[0,1],aL:[4,5],lL:[6,7],aR:[8,9],lR:[10,11]};
const G1=new Float32Array(12);
/* the closed hand was carved on a hilt: turn it so that the wrist follows the forearm. KU: the forearm as the hilt saw it */
let KU=null;function knuckles(f,h){const a=KU||(KU=(()=>{const K=BD.h,g=[.12,1.05,.42],by=nrm([.1,.5,.86]),w=ss(.35,.8,by[1]),bx=nrm(crs(by,nrm([0,1-w,w]))),B=[bx,by,crs(bx,by)],R=IDLE.h,C=eul(R[6],R[7],R[8]),ch=add([R[0],R[1],R[2]],add(tr(eul(R[3],R[4],R[5]),[0,K.up,0]),tr(C,[0,K.dn,0]))),S=add(ch,tr(C,[-K.sh[0],K.sh[1],K.sh[2]])),W=add(g,mul(by,-K.gs)),E=ik(S,W,K.L[0],K.L[1],tr(C,[-K.pl,-.65,-.43]));return itr(B,nrm(sub(W,E)))})()),
 y=[0,1,0],n=nrm(sub(y,mul(a,a[1]))),m=crs(a,n),N=nrm(sub(h,mul(f,dt3(h,f)))),Q=crs(f,N);return[0,1,2].map(i=>add(add(mul(f,a[i]),mul(N,n[i])),mul(Q,m[i])))}
/* four arms: the palm always looks into the plane where the elbow bends */
const shady=t=>t==='dr8',flexz=(S,E,W,e)=>{const dn=nrm(sub(W,E)),d=sub(S,E),f=nrm(sub(d,mul(dn,dt3(d,dn))));return e>0?crs(f,dn):crs(dn,f)};
/* the axe has two edges: whichever way it flies, one of them goes first. At rest the blades lie flat, so that he does not cut himself */
/* the enemy is quicker than the swing: he gets the spike of the shaft, and the swing goes on */
const JABT=.21;function jabPose(o,p,dt){const q=o.jb;if(!q)return;q.t+=dt;if(q.t>=JABT){o.jb=null;return}const u=q.t,w=ss(0,.028,u)*(1-ss(.10,JABT,u)),a=angd(o.yaw,q.a),dx=-Math.sin(a),dz=Math.cos(a),k=.14+.30*ss(.0,.040,u)-.10*ss(.075,.15,u),/* into the face; or behind him without a look, past his own hip */L=q.bk?[.40,1.02,.34-k*1.05]:[dx*k+.10,q.fc?1.24:1.10,dz*k+.02],b=q.bk?nrm([.10-dx*.25,.02,1]):nrm([-dx,q.fc?-.12:.10,-dz]);
 for(let i=0;i<3;i++){p[21+i]=mix(p[21+i],L[i],w);p[24+i]=mix(p[24+i],b[i],w)}p[30]=1;{const A_=q.bk?-Math.sign(a)*.45:a;p[6]=mix(p[6],.30-A_*.5,w);p[3]=mix(p[3],-A_*.4,w)}p[7]=mix(p[7],.26,w);p[2]+=.08*w;const d=nrm([p[24],p[25],p[26]]);p[24]=d[0];p[25]=d[1];p[26]=d[2];q.w=w}
function scyEdge(o,B,by,g,C,dt){const S=o.sy||(o.sy={}),pr=a=>sub(a,mul(by,dt3(a,by))),tip=add(g,mul(by,1.0));let V=o.act==='whirl'?[-tip[2],0,tip[0]]:o.ecl>.5?[0,.9,.3]:[.95,-.05,.30],x=pr(V);x=len(x)>.05?nrm(x):nrm(pr([1,0,.1]));
 if(S.t&&dt>0&&o.act!=='whirl'){const v=pr(sub(tip,S.t)),sp=len(v)/dt,k=cl((sp-1.8)/4,0,1);if(k>0){const u=mul(v,1/(sp*dt));x=nrm(add(mul(x,(1-k)*(dt3(x,u)<0?-1:1)),mul(u,k)))}}
 if(S.x){if(dt3(x,S.x)<0)x=mul(x,-1);let d=pr(add(mul(S.x,1-Math.min(1,dt*20)),mul(x,Math.min(1,dt*20))));if(len(d)<.2)d=pr(x);x=nrm(d)}S.t=tip;S.x=x;B[0]=x;B[1]=by;B[2]=crs(x,by);
 /* the hands slide along the shaft */const A=o.act,w_=BLOW[A]?BLOW[A].win[0]-.045:A==='exec'||A==='leap'?.40:A==='behead'?.26:0,t=!A?(o.sp>3.2?-.22:-.20*(1-(o.gw||0))-.04):w_?(o.at<w_?-.14:.18+(o.xt||0)):-.14;o.sl=(o.sl||0)+(t-(o.sl||0))*Math.min(1,(dt||0)*(w_?o.at<w_?16:24:13));if(o.jb)o.sl=mix(o.sl,-.10,o.jb.w||0);
 /* in the backswing the upper palm runs up to the blade, in the blow it slides down to the other */o.gs_=o.jb?mix(.62,.34,o.jb.w||0):.40+.62*cl(.18-o.sl,0,.36)}
function hind(o,p,e,i,S,E,W,CH,C,put,dt){const zf=flexz(S,E,W,e);put(6+i,S,fr(sub(S,E),zf));put(8+i,E,fr(sub(E,W),zf));
 const j=e<0?38:35,K=o.hs||(o.hs=[]),g=K[i]||(K[i]=[p[j],p[j+1],p[j+2],0,0,0]),n=dt>.012?2:1,w=o.act?40:e>0?13:11,z=o.act?.68:.58,bl_=BLOW[o.act]&&!o.vic;/* in a blow they open to the sides and keep his balance; the one behind the swing goes farther */
 if(bl_){const y=cl(p[6]*e,-1,1);p[j]=mix(p[j],e*(.54+.05*y),.72);p[j+1]=mix(p[j+1],.10+.14*y,.72);p[j+2]=mix(p[j+2],.10-.16*y,.72)}
 {const f=o.fg||(o.fg=[.3,.4]),hT=o.hT&&o.hT[i],t=hT?hT.fg:o.vic||o.chn||o.st==='eat'?.05:bl_?-.18:o.act?.10:e>0?.42:.55;f[i]+=(t-f[i])*(1-Math.exp(-dt*(hT?34:o.act?14:4)))}for(let q=0;q<n;q++)for(let a=0;a<3;a++){const h=Math.min(dt,.04)/n;g[a+3]+=(w*w*(p[j+a]-g[a])-2*z*w*g[a+3])*h;g[a]+=g[a+3]*h}
 /* a hand that has found its man goes to him and to nothing else */{const hT=o.hT&&o.hT[i];if(hT&&hT.w>0){const v=itr(C,sub(gk_inBody(o,hT.T),CH(0,0,0)));for(let a=0;a<3;a++){g[a]=mix(g[a],v[a],hT.w);g[a+3]*=1-hT.w}}}
 /* the upper pair has its own shoulders; the elbow hangs when the hand is low and opens out when it goes up */const u_=ss(-.15,.60,g[1]),T=CH(e*(.182-.012*u_),.176+.030*u_,-.052),w2=CH(g[0],g[1],g[2]),E2=ik(T,w2,.350,.365,tr(C,[e*.95,mix(-.42,.05,u_),mix(-.42,-.30,u_)])),z2=flexz(T,E2,w2,e);put(21+i,T,fr(sub(T,E2),z2));/* the joint only swings out of the sculpted pose, it never turns about the arm */const Q=K_=>{const c=K_[2],b=K_[4+i];return[0,3,6].map(a=>[0,3,6].map(k=>b[a]*c[k]+b[a+1]*c[k+1]+b[a+2]*c[k+2]))},q_=Q(BD[o.ty].bind),y0=nrm(tr(C,q_[1])),y1=nrm(sub(T,E2)),z0=tr(C,q_[2]),ax=crs(y0,y1),c_=dt3(y0,y1);put(4+i,T,fr(y1,add(add(mul(z0,c_),crs(ax,z0)),mul(ax,dt3(ax,z0)/(1+c_+1e-4)))));put(23+i,E2,fr(sub(E2,w2),z2))}
/* one skin over a joint must not be wrung: the next bone follows the one before it as it did when it was carved, and only leans, never twists. A frame is asked as three axes */
const axs=b=>[[b[0],b[1],b[2]],[b[3],b[4],b[5]],[b[6],b[7],b[8]]],lean=(P,A,B,y)=>{const m=B.map(v=>tr(P,A.map(a=>dt3(v,a)))),x=crs(m[1],y),l=len(x),c=dt3(m[1],y);if(l<1e-4)return m;const n=mul(x,1/l);return m.map(v=>add(add(mul(v,c),mul(crs(n,v),l)),mul(n,dt3(n,v)*(1-c))))};
/* joint positions and bone frames from a stance; p.fl and p.fr are ankles in body space */
function skel(o,p,dt){const K=BD[o.ty],M=o.M,s=o.sc,c=Math.cos(o.yaw),sn=Math.sin(o.yaw),X0=-o.x,Y0=(o.hy||0)+(o.lift||0),Z0=o.z,rp=p[34],cr=Math.cos(rp),sr2=Math.sin(rp),pel=[p[0],p[1],p[2]];
 const rot=v=>{let y=v[1],z=v[2];if(rp){const a=y*cr-z*sr2;z=y*sr2+z*cr;y=a}return[c*v[0]-sn*z,y,sn*v[0]+c*z]};
 const pos=v=>{let w=v;if(rp)w=[v[0],v[1]-pel[1],v[2]-pel[2]];const r=rot(w);if(rp){r[1]+=pel[1];r[0]-=sn*pel[2];r[2]+=c*pel[2]}return[X0+r[0]*s,Y0+r[1]*s,Z0+r[2]*s]};
 const put=(i,O,m)=>{const j=i*12,x=rot(m[0]),y=rot(m[1]),z=rot(m[2]),q=pos(O);for(let a=0;a<3;a++){M[j+a]=x[a]*s;M[j+3+a]=y[a]*s;M[j+6+a]=z[a]*s;M[j+9+a]=q[a]}};
 const P0=eul(p[3],p[4],p[5]),C=eul(p[6],p[7],p[8]),H=eul(p[9],p[10],0),ch=add(pel,add(tr(P0,[0,K.up,0]),tr(C,[0,K.dn,0]))),CH=(a,b,d)=>add(ch,tr(C,[a,b,d]));
 put(0,pel,P0);if(o.hero){const b=1+.016*(1+(o.exr||0))*Math.sin(o.br||0);put(2,ch,[mul(C[0],1+(b-1)*.6),C[1],mul(C[2],b)])}else put(2,ch,C);put(1,mx3(pel,ch,.5),eul((p[3]+p[6])*.5,(p[4]+p[7])*.5,(p[5]+p[8])*.5));put(3,add(CH(...K.hd),tr(H,K.hc)),H);
 for(const e of[-1,1]){const h=add(pel,tr(P0,[e*K.hip[0],K.hip[1],K.hip[2]])),a=e<0?[p[11],p[12],p[13]]:[p[14],p[15],p[16]],t=e<0?p[17]:p[18],y=e<0?p[19]:p[20],F=eul(y,t,0),Ff=eul(y,0,0),kn=ik(h,a,K.L[2],K.L[3],tr(Ff,[e*.12,0,1])),i=e<0?0:1;put(12+i,h,shinF_(sub(h,kn),Ff));put(14+i,kn,shinF_(sub(kn,a),Ff));put(16+i,a,F)}
 /* two hands on a long shaft: neither of them ever goes behind the ribs. The whole weapon is carried forward as much as it takes, except high over the head */
 if(!o.hero&&p[30]>.5&&K.gs>.1){const b=nrm([p[24],p[25],p[26]]);let k=0;for(const t of[0,K.gs]){const l=itr(C,sub([p[21]-b[0]*t,p[22]-b[1]*t,p[23]-b[2]*t],ch));k=Math.max(k,((K.k==='giant'?mix(.34,.20,ss(.22,.46,Math.abs(l[0]))):mix(.15,.03,ss(.17,.34,Math.abs(l[0]))))-l[2])*(1-ss(.26,.46,l[1])))}if(k>0){const f=tr(C,[0,0,k*p[30]]);p[21]+=f[0];p[22]+=f[1];p[23]+=f[2]}}
 const g=[p[21],p[22],p[23]],clv=e=>{const S=[e*K.sh[0],K.sh[1],K.sh[2]];if('rtny'.includes(K.k))return CH(...S);const t=itr(C,sub(e<0&&p[30]>.5?g:e<0?[p[27],p[28],p[29]]:g,CH(...S))),k=K.k==='h'?1:.7,u=ss(-.35,.45,t[1]);return CH(S[0]-e*k*(.030*u+.022*ss(.1,-.35,e*t[0])),S[1]+k*(.060*u-.010),S[2]+k*(.055*ss(.05,.60,t[2])-.045*ss(-.02,-.40,t[2])))},rs=clv(1),ls=clv(-1),by=nrm([p[24],p[25],p[26]]),lw=p[30],/* the elbow goes where the wrist lets it: away from the thumb */ea=(q,k)=>o.hero&&k?sub(q,mul(by,k*.9)):q,gp_=K.k==='giant'&&lw>.5?ss(.10,.45,itr(C,sub(g,ch))[1]-K.sh[1]):0,re=ik(rs,g,K.L[0],K.L[1],ea(tr(C,K.k==='giant'?lw>.5?mx3([.55,-1,-.10],[.85,-.25,.55],gp_):mx3([.62,-.80,-.10],[.80,-.35,-.50],ss(.40,.58,len(sub(g,rs)))):K.po?[K.po[0],K.po[1],K.po[2]]:[K.pr,-.65,-.58]),lw>.5?1:cl(1+by[1]*2.5,0,1)));
 // the edge of the blade follows its own flight
 const w=ss(.35,.8,Math.abs(by[1]));let bx=nrm(crs(by,nrm([0,1-w,w])));if(o.by&&dt>0){const v=sub(by,o.by),q=sub(v,mul(by,dt3(v,by))),sp=len(q)/dt;if(sp>3)bx=nrm(mx3(bx,mul(q,1/(sp*dt)),cl((sp-3)/7,0,1)));const u=o.bx;let d=mx3(u,bx,Math.min(1,dt*24));if(len(d)<.2)d=add(d,mul(crs(by,u),.4));bx=d}o.by=by;bx=nrm(sub(bx,mul(by,dt3(bx,by))));o.bx=bx;const B=[bx,by,crs(bx,by)];
 if(shady(o.ty)&&o.hero)scyEdge(o,B,by,g,C,dt);
 /* the second hand slides along the haft rather than let go of it when it cannot reach */let gsl=shady(o.ty)&&o.hero&&o.gs_||K.gs;if(!o.hero&&lw>.5&&gsl>.1){const q=sub(g,ls),R=(K.L[0]+K.L[1])*.97,b=dt3(q,by),c=dt3(q,q)-R*R;if(c-2*gsl*b+gsl*gsl>0){const D=b*b-c;gsl=cl(D>0?(b>0?Math.max(b-Math.sqrt(D),b+Math.sqrt(D)>gsl?0:b+Math.sqrt(D)):b+Math.sqrt(D)):b,.09,gsl)}}
 const gl2=add(g,mul(by,-gsl)),lt=mx3([p[27],p[28],p[29]],gl2,lw),rk=o.hero?o.rk||0:0,/* when the left arm crosses the breast its elbow goes before the body, never through it */lq=!o.hero&&lw>.5&&!K.po?ss(-.12,.10,dt3(C[0],sub(lt,ch))):0,le=ik(ls,lt,K.L[0],K.L[1],ea(tr(C,K.k==='giant'?lw>.5?mx3([-.55,-1,.35],[-.85,-.25,.55],gp_):[-.62,-.20,-.80]:K.po?[-K.po[0],K.po[1],K.po[2]]:[mix(mix(-K.pl,-.30,rk),-.62,lq),mix(mix(-.65,-.45,rk),-.45,lq),mix(mix(-.43,-1,rk),.62,lq)]),lw)),bl=nrm([p[31],p[32],p[33]]);
 for(const e of[-1,1]){const S=e<0?ls:rs,E=e<0?le:re,W=e<0?lt:g,z=tr(C,[e*.3,0,1]),i=e<0?0:1,Um=K.k==='giant'?lean(C,axs(K.bind[2]),axs(K.bind[6+i]),nrm(sub(S,E))):fr(sub(S,E),z),Fm=K.k==='giant'?lean(Um,axs(K.bind[6+i]),axs(K.bind[8+i]),nrm(sub(E,W))):fr(sub(E,W),z);put(6+i,S,Um);put(8+i,E,Fm);if(shady(o.ty))hind(o,p,e,i,S,E,W,CH,C,put,dt);const y=e>0||lw>.5?by:bl,b0=sub(W,E),bk=sub(b0,mul(y,dt3(b0,y)));if(shady(o.ty)){/* the forearm ends at the wrist, the hand goes on from it: a palm's length off the shaft when it is closed */const FA=.290,cl_=e>0||lw>.85;let n=nrm(bk),P_;
   if(cl_){/* he carries the axe head down: the thumb looks away from the blades, as with a staff. Before a blow the hand turns over */let Y=y;if(e>0&&o.hero){const t=lw<=.5&&by[1]<(o.rvt?-.12:-.30)?1:0;o.rvt=t;o.rv=(o.rv??t)+cl(t-(o.rv??t),-dt*9,dt*9);const a=Math.PI*ss(0,1,o.rv);Y=add(mul(y,Math.cos(a)),mul(crs(n,y),Math.sin(a)))}const F=fr(Y,n);put(10+i,W,F);if(e<0)put(20,W,F);P_=sub(W,mul(n,.100))}
   else P_=sub(W,mul(nrm(sub(W,S)),.100*lw));
   const pc=[...P_],E1=ik(S,pc,K.L[0],FA,sub(E,S)),zf=flexz(S,E1,P_,e),A=fr(sub(E1,P_),zf),l=len(sub(E1,P_))/FA;put(6+i,S,fr(sub(S,E1),zf));if(!cl_)put(10,P_,A);if(l>1.001)A[1]=mul(A[1],l);put(8+i,E1,A)}else if(e<0&&K.open&&lw<=.5)put(10,W,Fm);else if(K.k==='giant')put(10+i,W,wristG(y,b0,e<0&&lw<=.5,C));else put(10+i,W,fr(y,nrm(bk)));if(K.po)/* wings: up, and folded along the back */put(4+i,CH(e*.095,.02,-.150),mm(C,eul(e*(o.wu||0),0,e*(o.wf||0))));else if(!shady(o.ty)){let m=mm(C,eul(0,0,e*(K.k==='h'?.34+.22*cl((E[1]-S[1]+.25)*-1.2,-.6,.2):K.k==='r'?.5:.55)));if(!o.hero){/* the plate rides on the arm: it turns as the arm has turned since it was fitted, only less, or it would strike the neck */const u=K.u0||(K.u0=[0,1].map(q=>{const c=K.bind[2],b=K.bind[6+q],y=[b[3],b[4],b[5]];return nrm([0,3,6].map(a=>-(y[0]*c[a]+y[1]*c[a+1]+y[2]*c[a+2])))})),a=tr(C,u[i]),b=nrm(sub(E,S)),x=crs(a,b),l=len(x);if(l>.02){const t=Math.atan2(l,dt3(a,b)),w=1.45*(1-Math.exp(-t*1.2/1.45)),n=mul(x,1/l),c=Math.cos(w),s_=Math.sin(w);m=m.map(v=>add(add(mul(v,c),mul(crs(n,v),s_)),mul(n,dt3(n,v)*(1-c))))}}put(4+i,S,m)}}
 if(shady(o.ty)&&o.hero){const q=o.sl||0,k=P&&P.rc||1;put(18,add(g,mul(by,q)),[mul(B[0],k),mul(B[1],k),mul(B[2],k)])}else if(o.hero&&o.egS){/* on the edge the whole sword is greater */const k=1+.26*o.egS;put(18,g,[mul(B[0],k),mul(B[1],k),mul(B[2],k)])}else put(18,K.k==='giant'?add(g,mul(by,.31)):g,B);const clench=rk>.45&&lw<=.5&&K.open&&!o.wkg&&!shady(o.ty);if(K.open&&!shady(o.ty)){/* the closed hand was modelled on the hilt, a span below the other one */const F_=clench?knuckles(nrm(sub(lt,le)),tr(C,[.25,1,.35])):B;put(20,add(lt,mul(F_[1],K.gs)),F_)}
 if(o.ty==='a'){let f=nrm(sub(sub(lt,o.draw?g:lt),[0,0,-.05]));put(19,lt,fr(bl,sub(f,mul(bl,dt3(f,bl)))))}else if('gvuo'.includes(o.ty))put(19,lt,fr(sub([0,1,0],mul(bl,bl[1])),bl));else{const v=ss(.35,.8,Math.abs(bl[1]));put(19,lt,fr(bl,[0,1-v,v]))}
 if(godly(o.ty))M.copyWithin(228,36,48);
 if(!shady(o.ty))for(const n in CAP){const[a,b]=CAP[n],_=0;for(const q of[a,b])M.copyWithin((21+q)*12,CON[q]*12,CON[q]*12+12)}
 o.fist=lw>(shady(o.ty)?.85:.5)||clench}
const bpos=(M,b)=>[M[b*12+9],M[b*12+10],M[b*12+11]],bpt=(M,b,x,y,z)=>{const j=b*12;return[M[j]*x+M[j+3]*y+M[j+6]*z+M[j+9],M[j+1]*x+M[j+4]*y+M[j+7]*z+M[j+10],M[j+2]*x+M[j+5]*y+M[j+8]*z+M[j+11]]};

/* ---------- cloth: capes, tabards and hair ---------- */
function mkCloth(o){o.cl=BD[o.ty].cl.map(d=>{const n=d.nc*d.nr,p=new Float32Array(n*3);return{d,p,q:p,on:0,so:0}});for(const c of o.cl)c.q=new Float32Array(c.p.length)}
const capS=new Float32Array(12*9);let nCap=0;
function capsules(o){const M=o.M,K=BD[o.ty],s=o.sc,r=K.rz;nCap=0;const put=(a,b,q)=>{const j=nCap++*9;capS[j]=a[0];capS[j+1]=a[1];capS[j+2]=a[2];capS[j+3]=b[0]-a[0];capS[j+4]=b[1]-a[1];capS[j+5]=b[2]-a[2];capS[j+6]=q*s;/* between which heights it can touch at all */const e=q*s+.03;capS[j+7]=Math.min(a[1],b[1])-e;capS[j+8]=Math.max(a[1],b[1])+e};
 put(bpos(M,0),bpt(M,2,0,-.02,-.03),r[0]);const sl=bpos(M,6),sr1=bpos(M,7);put(mx3(sl,sr1,.18),mx3(sl,sr1,.82),r[1]);for(const i of[0,1]){put(bpos(M,12+i),bpos(M,14+i),r[2]);put(bpos(M,14+i),bpos(M,16+i),r[3]);if(o.ty==='h')put(bpt(M,14+i,0,.03,.035),bpt(M,14+i,0,-.05,.035),.118);else if(shady(o.ty))/* the calf stands out behind the bone */put(bpt(M,14+i,0,.02,-.030),bpt(M,14+i,0,-.24,-.030),.092)}put(bpos(M,3),bpt(M,3,0,.03,-.01),.092);if(godly(o.ty))put(bpt(M,0,-.074,-.080,-.040),bpt(M,0,.074,-.080,-.040),.112);if(shady(o.ty))for(const i of[0,1])/* and the heel and the sole push the cloth too */put(bpt(M,16+i,0,.0,-.045),bpt(M,16+i,0,-.055,.10),.058)}
/* cloth lives by its own steady clock: long frames are cut in halves, or it would stretch and tremble */
/* those far off live by a slower clock: one long step instead of several short ones. Between the steps their cloth is only carried along with the hips */
function clothSlow(o,dt,wx,wz){back_(o);cloth1(o,dt,wx,wz);o.ckip=0;o.chx=o.M[9];o.chy=o.M[10];o.chz=o.M[11]}
function carry_(o){if(o.chx===undefined)return;const x=o.M[9]-o.chx,y=o.M[10]-o.chy,z=o.M[11]-o.chz;if(x*x+y*y+z*z>12)return;const a=o.acc||(o.acc=[0,0,0]),dx=x-a[0],dy=y-a[1],dz=z-a[2];o.ckip=1;a[0]=x;a[1]=y;a[2]=z;shift_(o,dx,dy,dz)}
/* before a true step all is put back where it was, so the cloth still trails behind a runner */
function back_(o){const a=o.acc;if(a&&(a[0]||a[1]||a[2])){shift_(o,-a[0],-a[1],-a[2]);a[0]=a[1]=a[2]=0}}
function shift_(o,x,y,z){for(const c of o.cl){if(!c.on)continue;const p=c.p,q=c.q;for(let k=0;k<p.length;k+=3){p[k]+=x;p[k+1]+=y;p[k+2]+=z;q[k]+=x;q[k+1]+=y;q[k+2]+=z}}}
function cloth(o,dt,wx,wz){if(o.acc)back_(o);o.ckip=0;o.chx=undefined;if(dt>.0215){const n=Math.min(3,Math.ceil(dt/.0175));for(let i=0;i<n;i++)cloth1(o,Math.min(.0175,dt/n),wx,wz);return}cloth1(o,dt,wx,wz)}
// Shared scratch: cloth1 runs synchronously. All cap inputs come from the same
// rounded Float32 coordinates as the solver, so precomputation is lossless.
const WSI=new Float64Array(40),WCI=new Float64Array(40);
const windRows=[],windSin=[],windCos=[],seamPoints=[],legAxis=new Float64Array(12*3);
let windAt=NaN,windCols=0,windCount=0;
function windTable(t,nc,nr){
 if(t!==windAt){windAt=t;windCols=windCount=0}
 while(windCols<nc){
  const i=windCols++;WSI[i]=Math.sin(t*2.1+i);WCI[i]=Math.cos(t*2.1+i);
 }
 while(windCount<nr){
  const j=windCount++;windRows[j]=.35*Math.sin(t*2.7+j*.5);
  if(windSin[j]===undefined){windSin[j]=Math.sin(j*.4)*.35;windCos[j]=Math.cos(j*.4)*.35}
 }
}
const LOINK=[1,1,1,.9,.45,.22,.12];
function legDirections(F){
 for(let m=2;m<Math.min(nCap,8);m++){
  const j=m*9,bx=capS[j+3],by=capS[j+4],bz=capS[j+5];
  const L=1/Math.sqrt(bx*bx+by*by+bz*bz),ax=bx*L,ay=by*L,az=bz*L;
  let nx=F[0],ny=.45,nz=F[2];
  const dn=nx*ax+ny*ay+nz*az;nx-=dn*ax;ny-=dn*ay;nz-=dn*az;
  const nl=1/(Math.hypot(nx,ny,nz)+1e-6);
  legAxis[m*3]=nx*nl;legAxis[m*3+1]=ny*nl;legAxis[m*3+2]=nz*nl;
 }
}
function cloth1(o,dt,wx,wz){if(!o.cl||!o.cl.length||dt<=0)return;capsules(o);const s=o.sc,M=o.M,g=9.8*dt*dt,rs=o.clDt_&&(dt>o.clDt_*1.3||dt<o.clDt_*.77)?dt/o.clDt_:1,dr=Math.max(0,1-2.6*dt)*rs,vm=.13*Math.max(1,dt/.0175),T=time;o.clDt_=dt;
 for(const c of o.cl){const d=c.d,nc=d.nc,nr=d.nr,p=c.p,q=c.q,rl=d.L*s/(nr-1),B=d.bone*12,cw=j=>(d.w0+(d.w1-d.w0)*j/(nr-1))*2/(nc-1)*s;
  const at=seamPoints;
  for(let i=0;i<nc;i++){
   const a=d.a[i],x=a[0],y=a[1],z=a[2],pt=at[i]||(at[i]=[0,0,0]);
   pt[0]=M[B]*x+M[B+3]*y+M[B+6]*z+M[B+9];
   pt[1]=M[B+1]*x+M[B+4]*y+M[B+7]*z+M[B+10];
   pt[2]=M[B+2]*x+M[B+5]*y+M[B+8]*z+M[B+11];
  }
  const jump=c.on&&Math.hypot(p[0]-at[0][0],p[1]-at[0][1],p[2]-at[0][2])>2;
  if(!c.on||jump){c.on=1;const rx=nrm([M[B],0,M[B+2]]),bk=d.a[0][2]>0?.16:-.16;for(let j=0;j<nr;j++)for(let i=0;i<nc;i++){const k=(j*nc+i)*3;if((godly(o.ty)||o.ty==='p')&&d.bone===0){const u=at[i][0]-M[9],w=at[i][2]-M[11],e=1+1.15*j/(nr-1);p[k]=q[k]=M[9]+u*e;p[k+1]=q[k+1]=at[i][1]-d.L*s*j/(nr-1);p[k+2]=q[k+2]=M[11]+w*e;continue}const e=(i-(nc-1)/2)*(cw(j)-cw(0)),f=bk*Math.min(1,j/3)*s;p[k]=at[i][0]+rx[0]*e+M[B+6]/s*f;p[k+1]=at[i][1]-d.L*s*j/(nr-1);p[k+2]=at[i][2]+rx[2]*e+M[B+8]/s*f;q[k]=p[k];q[k+1]=p[k+1];q[k+2]=p[k+2]}}
  for(let i=0;i<nc;i++){
   const a=at[i],j=i*3;
   p[j]=q[j]=a[0];p[j+1]=q[j+1]=a[1];p[j+2]=q[j+2]=a[2];
  }
  /* the heavy war skirt goes along with the hips, only its hem lags behind */
  const hv=godly(o.ty)&&o.hero;if(hv){const y=Math.atan2(M[6],M[8]),L=c.lp;if(L&&!jump){const dx=M[9]-L[0],dy=M[10]-L[1],dz=M[11]-L[2];let w=y-L[3];w-=TAU*Math.round(w/TAU);const L0=L[0],L2=L[2];for(let j=1;j<nr;j++){const t=j/(nr-1),f=d.hair?.55-.25*t:.90-.22*t,g=w*(d.hair?.25:.62-.30*t),cs=Math.cos(g),sn=Math.sin(g),ox=L0+dx*f,oy=dy*f,oz=L2+dz*f;for(let e=j*nc*3,E_=e+nc*3;e<E_;e+=3){let X=p[e]-L0,Z=p[e+2]-L2;p[e]=ox+X*cs+Z*sn;p[e+1]+=oy;p[e+2]=oz-X*sn+Z*cs;X=q[e]-L0;Z=q[e+2]-L2;q[e]=ox+X*cs+Z*sn;q[e+1]+=oy;q[e+2]=oz-X*sn+Z*cs}}}if(L){L[0]=M[9];L[1]=M[10];L[2]=M[11];L[3]=y}else c.lp=[M[9],M[10],M[11],y]}
  /* the wind is a wave along the rows and across them: its sines are taken once for a thread, not for every knot */const w2=1.9*dt*dt,hk=d.hair&&godly(o.ty)?.90:1,gy_=hv&&!d.hair?-g*1.7:-g;windTable(T,nc,nr);for(let j=1;j<nr;j++){const sj=windSin[j],cj=windCos[j],az=(wz+windRows[j])*w2;for(let i=0,a=j*nc*3;i<nc;i++,a+=3){const x=p[a],y=p[a+1],z=p[a+2];let u=(x-q[a])*dr,v=(y-q[a+1])*dr,w=(z-q[a+2])*dr;u=u>vm?vm:u<-vm?-vm:u;v=v>vm?vm:v<-vm?-vm:v;w=w>vm?vm:w<-vm?-vm:w;q[a]=x;q[a+1]=y;q[a+2]=z;p[a]=x+u*hk+(wx+WSI[i]*cj+WCI[i]*sj)*w2;p[a+1]=y+v*hk+gy_;p[a+2]=z+w*hk+az}}
  // hair keeps behind the shoulders
  const X=[M[B]/s,M[B+1]/s,M[B+2]/s],F=[M[B+6]/s,M[B+7]/s,M[B+8]/s],up=!o.rag;
  let loin_=null;if(hv&&nc===4&&!o.rag){const k1=bpos(M,14),k2=bpos(M,15),m=nrm([(k1[0]+k2[0])/2-M[9],(k1[1]+k2[1])/2-M[10],(k1[2]+k2[2])/2-M[11]]);loin_=nrm([-M[3]/s*.5+m[0]*.5,-M[4]/s*.5+m[1]*.5,-M[5]/s*.5+m[2]*.5])}const fr_=hv&&!d.hair&&(o.ty==='h'||nc===4)&&d.a[nc>>1][2]>0,IT=o.hero?4:load>0&&!o.rag&&(o.x-cam.x)**2+(o.z-cam.z)**2>25?2:3;
  const hipInv=fr_?1/Math.hypot(M[0],M[2]):0,rx=M[0]*hipInv,rz=M[2]*hipInv;
  if(fr_)legDirections(F);
  for(let it=0;it<IT;it++){for(let j=0;j<nr;j++){const w=cw(j)*.94;for(let i=0;i<nc;i++){const a=(j*nc+i)*3;
     /* thread down, then thread across; the upper edge is sewn on and never yields */
     if(j+1<nr){const b=a+nc*3,x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],l=Math.sqrt(x*x+y*y+z*z)+1e-6;if(j){const k=(l-rl)/l*.5,X=x*k,Y=y*k,Z=z*k;p[a]+=X;p[a+1]+=Y;p[a+2]+=Z;p[b]-=X;p[b+1]-=Y;p[b+2]-=Z}else{const k=(l-rl)/l;p[b]-=x*k;p[b+1]-=y*k;p[b+2]-=z*k}}
     if(j&&i+1<nc){const b=a+3,x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],l=Math.sqrt(x*x+y*y+z*z)+1e-6,k=(l-w)/l*.4,X=x*k,Y=y*k,Z=z*k;p[a]+=X;p[a+1]+=Y;p[a+2]+=Z;p[b]-=X;p[b+1]-=Y;p[b+2]-=Z}}}
   /* the inner cloth of the lords: its upper half lies on the body and goes with it, down the middle between the two knees; the lower half is heavy and only sways */if(loin_)for(let j=1;j<nr;j++){const w=LOINK[j],e=(cw(j)-cw(0));for(let i=0;i<nc;i++){const a=(j*nc+i)*3,u=(i-(nc-1)/2)*e;for(let c=0;c<3;c++){const t=at[i][c]+loin_[c]*rl*j-M[6+c]*.020*Math.min(j,3)+(c===0?rx:c===2?rz:0)*u,g=(t-p[a+c])*w;p[a+c]+=g;q[a+c]+=g*(w>.5?1:.7)}}}
   if(it===IT-1||o.hero&&it===1)for(let k=nc;k<nc*nr;k++){const a=k*3;if(fr_){/* the front of the skirt hangs between the thighs: a knee may lift it, but never throws it over the hip */const j=k/nc|0,i=k%nc,A=at[i],m=A[1]+.01*s-rl*j*.30;if(p[a+1]>m){const e=p[a+1]-m;p[a+1]=m;q[a+1]=Math.max(q[a+1]-e,m-.004)}const x=p[a]-at[nc>>1][0],z=p[a+2]-at[nc>>1][2],l=x*rx+z*rz,w=(i-(nc-1)/2)*cw(j)*.75,lm_=(.055+.012*j)*s,e=l-w,t=e>lm_?e-lm_:e<-lm_?e+lm_:0;p[a]-=rx*t;p[a+2]-=rz*t}for(let m=0;m<nCap;m++){const J=m*9,Y_=p[a+1];if(Y_<capS[J+7]||Y_>capS[J+8])continue;const x=p[a]-capS[J],y=p[a+1]-capS[J+1],z=p[a+2]-capS[J+2],bx=capS[J+3],by=capS[J+4],bz=capS[J+5],r=capS[J+6]+.022,h=cl((x*bx+y*by+z*bz)/(bx*bx+by*by+bz*bz+1e-6),0,1),u=x-bx*h,v=y-by*h,w=z-bz*h,l2=u*u+v*v+w*w;if(fr_&&m>1&&m<8&&h>0&&h<1){/* over a leg the front cloth always lies on top: it is lifted to the front of the thigh, never left behind it */const nx=legAxis[m*3],ny=legAxis[m*3+1],nz=legAxis[m*3+2];const t=u*nx+v*ny+w*nz,lt2=l2-t*t;if(lt2<r*r*.92){const e=Math.sqrt(r*r-lt2)-t;if(e>0&&e<r*2.6){const f=Math.min(e,.075);p[a]+=nx*f;p[a+1]+=ny*f;p[a+2]+=nz*f;q[a]+=nx*f*.8;q[a+1]+=ny*f*.8;q[a+2]+=nz*f*.8}continue}}
      if(l2<r*r){const l=Math.sqrt(l2)+1e-6,f=(r-l)/l*.8;p[a]+=u*f;p[a+1]+=v*f;p[a+2]+=w*f}}
     if(up&&d.a[0][2]<0){const i=k%nc,j=k/nc|0,x=p[a]-at[nc>>1][0],y=p[a+1]-at[nc>>1][1],z=p[a+2]-at[nc>>1][2],f=x*F[0]+y*F[1]+z*F[2],lim=(d.hair?.02:.05)*s-.004*j;if(f>lim){p[a]-=F[0]*(f-lim);p[a+1]-=F[1]*(f-lim);p[a+2]-=F[2]*(f-lim)}if(d.hair){const e=x*X[0]+y*X[1]+z*X[2]-(i-(nc-1)/2)*cw(j),q2=(.03+.012*j)*s,t=e>q2?e-q2:e<-q2?e+q2:0;p[a]-=X[0]*t;p[a+1]-=X[1]*t;p[a+2]-=X[2]*t}else if(!o.hero){/* wool is heavy: it streams behind a runner, but never lies flat on the wind */const m=at[i][1]+.03*s-rl*j*(o.ty==='giant'?.90:.44);if(p[a+1]>m){const e=p[a+1]-m;p[a+1]=m;q[a+1]=Math.max(q[a+1]-e,m-.004)}}}
     /* the strip before the belt hangs between the thighs: a knee lifts it, it does not fly off sideways nor stick out like a tongue */
     if(up&&!o.hero&&!d.hair&&d.a[0][2]>0&&M[4]>.5*s){const i=k%nc,j=k/nc|0,mi=at[nc>>1],m=at[i][1]+.01*s-rl*j*.60;if(p[a+1]>m){const e=p[a+1]-m;p[a+1]=m;q[a+1]=Math.max(q[a+1]-e,m-.004)}const x=p[a]-mi[0],y=p[a+1]-mi[1],z=p[a+2]-mi[2],l=x*X[0]+y*X[1]+z*X[2]-(i-(nc>>1))*cw(j),q2=(.03+.014*j)*s,t=l>q2?l-q2:l<-q2?l+q2:0,f=x*F[0]+y*F[1]+z*F[2],b=f<-.02*s?f+.02*s:0;p[a]-=X[0]*t+F[0]*b;p[a+1]-=X[1]*t+F[1]*b;p[a+2]-=X[2]*t+F[2]*b}
     if(d.hair&&godly(o.ty)){/* long hair is heavy: it streams, but never stands on end */const j=k/nc|0,m=at[k%nc][1]+.03*s-rl*j*.38;if(p[a+1]>m){const e=p[a+1]-m;p[a+1]=m;q[a+1]=Math.max(q[a+1]-e,m-.004)}}/* floorY is never above zero */if(p[a+1]>=.022)continue;const gy=floorY(-p[a],p[a+2])+.022;if(p[a+1]<gy&&p[a+1]>gy-.6){p[a+1]=gy;q[a]=mix(q[a],p[a],.35);q[a+2]=mix(q[a+2],p[a+2],.35)}}}
  /* a thread never grows longer than it was woven, whatever the frame */
  const lm=rl*1.10,l2=lm*lm;for(let k=nc;k<nc*nr;k++){const a=k*3,b=a-nc*3,x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2],l=x*x+y*y+z*z;if(l>l2){const f=lm/Math.sqrt(l);p[a]=p[b]+x*f;p[a+1]=p[b+1]+y*f;p[a+2]=p[b+2]+z*f}}}}

/* ---------- falling bodies ----------
   27 points held by sticks. A cut only removes the sticks between two halves. */
const RP={pel:0,hL:1,hR:2,wl:3,ch:4,sL:5,sR:6,nk:7,wu:8,hd:9,nh:10,eL:11,wL:12,eR:13,wR:14,kL:15,aL:16,kR:17,aR:18,sL2:19,sR2:20,hL2:21,hR2:22,gr:23,tip:24,gl:25,tl:26},RN=27;
const WELD={waist:[3,8],neck:[7,10],aL:[5,19],aR:[6,20],lL:[1,21],lR:[2,22]};
const SEG=[null,null,[10,9],[19,11],[20,13],[11,12],[13,14],[21,15],[22,17],[15,16],[17,18],[23,24],[25,26]];
const DRV=[0,1,1,2,1,1,3,4,5,6,5,6,7,8,9,10,9,10,11,12,6];
const GRP=[[0,1,2,3],[4,5,6,7,8],[9,10],[19,11,12],[20,13,14],[21,15,16],[22,17,18],[23,24],[25,26]];
let rags=[];
/* those whose legs are hidden by a long robe */
const ROBED=new Set(['m','p','κ','queen','druid','e','z']);
/* cuts: joints already open; only: groups that exist (for a lone arm); vel in world space */
function mkRag(o,vx,vy,vz,opt={}){/* he who dies before his first step has no pose yet */if(!o.M[0]&&!o.M[1]&&!o.M[2]&&!o.M[4]&&o.out)skel(o,o.out,.016);const M=o.M,s=o.sc,K=BD[o.ty],g={rag:1,ty:o.ty,sc:s,M:new Float32Array(M),p:new Float32Array(RN*3),q:new Float32Array(RN*3),on:new Uint8Array(RN),hid:new Uint8Array(o.hid),wet:new Float32Array(o.wet),ti:o.ti,el:o.el,fl:0,dis:0,age:0,st:0,rest:0,cut:{},drip:opt.drip||0,x:o.x,z:o.z,yaw:o.yaw,fist:o.fist,cl:opt.cl||(opt.noCloth?null:o.cl),hero:o.hero,hits:new Set};
 const S=(i,v)=>{g.p.set(v,i*3)},b=(i)=>bpos(M,i);S(0,b(0));S(1,b(12));S(2,b(13));const w=bpt(M,1,0,0,0);S(3,w);S(8,w);S(4,b(2));S(5,b(6));S(19,b(6));S(6,b(7));S(20,b(7));const nk=bpt(M,2,0,.24,0);S(7,nk);S(10,nk);S(9,bpt(M,3,0,.05,0));S(11,b(8));S(12,b(10));S(13,b(9));S(14,b(11));S(21,b(12));S(22,b(13));S(15,b(14));S(17,b(15));S(16,b(16));S(18,b(17));S(23,b(18));S(24,bpt(M,18,0,o.ty==='a'?.3:K.blade[1]*.95,0));S(25,b(19));S(26,bpt(M,19,0,.42,0));
 const has=K.lod[0].has,want=opt.only||GRP.map((_,i)=>i);for(const i of want){if(i===7&&(!has.has(18)||o.hid[18])||i===8&&(!has.has(19)||o.hid[19]))continue;for(const j of GRP[i])g.on[j]=1}
 g.c=[];const D=(i,j)=>Math.hypot(g.p[i*3]-g.p[j*3],g.p[i*3+1]-g.p[j*3+1],g.p[i*3+2]-g.p[j*3+2]),con=(i,j,st,mn,l)=>{if(g.on[i]&&g.on[j])g.c.push([i,j,l??D(i,j),st,mn||0,''])};
 for(const G of[[0,1,2,3],[4,5,6,7,8]])for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)con(G[i],G[j],1);
 const L=K.L.map(v=>v*s);con(10,9,1);con(19,11,1,0,L[0]);con(11,12,1,0,L[1]);con(20,13,1,0,L[0]);con(13,14,1,0,L[1]);con(21,15,1,0,L[2]);con(15,16,1,0,L[3]);con(22,17,1,0,L[2]);con(17,18,1,0,L[3]);con(23,24,1);con(25,26,1);
 con(19,12,.7,1,L[0]*.75);con(20,14,.7,1,L[0]*.75);con(21,16,.7,1,L[2]*.9);con(22,18,.7,1,L[2]*.9);
 const tie=(n,i,j,l,st)=>{if(g.on[i]&&g.on[j])g.c.push([i,j,l,st,1,n])};tie('waist',0,4,(K.up+K.dn)*s*.86,.6);tie('waist',1,5,.42*s,.35);tie('waist',2,6,.42*s,.35);tie('neck',9,4,.312*s,.8);tie('aL',11,4,.20*s,.7);tie('aR',13,4,.20*s,.7);tie('lL',15,17,.12*s,.6);tie('lR',16,18,.12*s,.6);tie('lL',15,4,.36*s,.6);tie('lR',17,4,.36*s,.6);tie('aL',12,0,.22*s,.5);tie('aR',14,0,.22*s,.5);
/* a robe keeps the legs together: they never spread so far as to stretch it */if(ROBED.has(o.ty))for(const[i,j,l]of[[15,17,.26],[16,18,.34]])if(g.on[i]&&g.on[j])g.c.push([i,j,Math.max(l*s,0),.8,2,'hem']);
 for(const n in WELD){const[i,j]=WELD[n];if(g.on[i]&&g.on[j])g.c.push([i,j,0,1,0,n])}
 for(let i=0;i<RN;i++){const y=(g.p[i*3+1]-(o.hy||0))/(1.7*s),k=.45+.75*y;g.q[i*3]=g.p[i*3]+vx*k/60;g.q[i*3+1]=g.p[i*3+1]-vy*k/60;g.q[i*3+2]=g.p[i*3+2]-vz*k/60}
 // remember how each bone sits on its driver
 g.zz=SEG.map((e,i)=>null);for(let d=2;d<13;d++){const b0={2:3,3:6,4:7,5:8,6:9,7:12,8:13,9:14,10:15,11:18,12:19}[d]*12;g.zz[d]=[M[b0+6]/s,M[b0+7]/s,M[b0+8]/s]}
 g.rel=[];for(let i=0;i<NB;i++){const d=i<21?DRV[i]:shady(o.ty)&&i<25?1:drvCap(i-21);if(d<0||!drvOn(g,d)){g.rel.push(null);g.hid[i]=1;continue}const[O,R]=drv(g,d,1),j=i*12;g.rel.push([d,itr(R,sub([M[j+9],M[j+10],M[j+11]],O)),[0,3,6].map(e=>itr(R,[M[j+e],M[j+e+1],M[j+e+2]]))])}
 rags.push(g);return g}
const drvCap=q=>[1,2,0,1,1,3,0,7,1,4,0,8][q],drvOn=(g,d)=>g.on[d===0?0:d===1?4:SEG[d][0]];
function drv(g,d,now){const p=g.p,Q=g.q,k=now||g.rest?1:RA,V=i=>k===1?[p[i*3],p[i*3+1],p[i*3+2]]:[Q[i*3]+(p[i*3]-Q[i*3])*k,Q[i*3+1]+(p[i*3+1]-Q[i*3+1])*k,Q[i*3+2]+(p[i*3+2]-Q[i*3+2])*k];if(d<2){const[a,b,lo,hi]=d?[5,6,4,7]:[1,2,0,3],x=nrm(sub(V(b),V(a))),y0=sub(V(hi),V(lo)),y=nrm(sub(y0,mul(x,dt3(y0,x))));return[V(lo),[x,y,crs(x,y)]]}
 const[a,b]=SEG[d],y=nrm(d===2||d>10?sub(V(b),V(a)):sub(V(a),V(b)));/* a head that still sits on its neck nods, but never turns round it: the skin would be wrung */if(d===2&&g.on[4]&&!(g.cut&&g.cut.neck)){const C=drv(g,1,now)[1];if(!g.nk_)g.nk_=[itr(C,y),itr(C,g.zz[2])];const u=tr(C,g.nk_[0]),c=dt3(u,y);if(c>-.9){const w=crs(u,y),z=tr(C,g.nk_[1]),k=dt3(w,z)/(1+c),q=crs(w,z);g.zz[2]=[z[0]*c+q[0]+w[0]*k,z[1]*c+q[1]+w[1]*k,z[2]*c+q[2]+w[2]*k]}}const z0=g.zz[d],z=sub(z0,mul(y,dt3(z0,y))),m=fr(y,len(z)>.05?z:[.1,.3,1]);g.zz[d]=m[2];return[V(a),m]}
function cutRag(g,n){if(g.cut[n]||g.hero)return;const c0=g.c.length;g.c=g.c.filter(c=>c[5]!==n&&!(c[5]==='hem'&&n[0]==='l'));if(g.c.length===c0)return;g.cut[n]=1;for(const q of CAP[n])if(g.rel[21+q])g.hid[21+q]=0;g.drip=2.4;g.rest=0;g.still=0;return 1}
const ragPush=(g,i,x,y,z)=>{g.q[i*3]-=x/60;g.q[i*3+1]-=y/60;g.q[i*3+2]-=z/60;g.rest=0;g.still=0};
function ragStep(g){const p=g.p,q=g.q,n=RN,sc=g.sc;let mv=0;
 for(let i=0;i<n;i++){if(!g.on[i])continue;const a=i*3;for(let m=0;m<3;m++){const x=p[a+m],v=(x-q[a+m])*.994;q[a+m]=x;p[a+m]=x+cl(v,-.4,.4)}p[a+1]-=13.5/3600}
 for(let it=0;it<7;it++){if(g.pin)for(const[i,f]of g.pin){const t=f();if(t)p.set(t,i*3)}
  for(const c of g.c){const a=c[0]*3,b=c[1]*3,x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],l=Math.sqrt(x*x+y*y+z*z),r=c[2];if(c[4]&&(c[4]>1?l<=r:l>=r))continue;if(r===0){const mxx=(p[a]+p[b])/2,my=(p[a+1]+p[b+1])/2,mz=(p[a+2]+p[b+2])/2;p[a]=p[b]=mxx;p[a+1]=p[b+1]=my;p[a+2]=p[b+2]=mz;continue}const k=(l-r)/(l+1e-6)*.5*c[3];p[a]+=x*k;p[a+1]+=y*k;p[a+2]+=z*k;p[b]-=x*k;p[b+1]-=y*k;p[b+2]-=z*k}
  if(!g.sunk)for(let i=0;i<n;i++){if(!g.on[i])continue;const a=i*3,r=(i<9?.10:i===9?.095:i>22?(g.ty==='giant'?(i===24?.15:.07):.03):.055)*sc,wx=-p[a],f=floorY(wx,p[a+2]);if(p[a+1]<f+r&&p[a+1]>f-.5){if(it===0){const v=(q[a+1]-p[a+1])*60;if(v>2.2&&!g.pin)ragHit(g,i,v)}p[a+1]=f+r;const k=i>22?.25:.42;q[a]=mix(q[a],p[a],k);q[a+2]=mix(q[a+2],p[a+2],k);if(q[a+1]<p[a+1]-.02)q[a+1]=p[a+1]}if(it===3)ragWall(p,a,r)}}
 for(let i=0;i<n;i++)if(g.on[i]){const a=i*3;mv=Math.max(mv,Math.abs(p[a]-q[a])+Math.abs(p[a+1]-q[a+1])+Math.abs(p[a+2]-q[a+2]))}
 g.mv=mv;if(mv<.0065&&!g.pin)g.still=(g.still||0)+1;else g.still=0;/* long lying is no reason to stop in the air: time is counted from the last push, and only what lies on something may fall asleep */g.wk=(g.wk||0)+1;if((g.still>40||g.wk>420)&&!g.pin){if(lies_(g))g.rest=1;else{g.still=0;if(g.wk>900)g.dis=Math.max(g.dis,(g.wk-900)/60)}}if(g.rest)g.wk=0}
const GA_=new Int8Array(RN),GB_=new Float32Array(RN);function lies_(g){const f=i=>{while(GA_[i]!==i)i=GA_[i];return i};for(let i=0;i<RN;i++){GA_[i]=i;GB_[i]=9}for(const c of g.c)GA_[f(c[0])]=f(c[1]);for(let i=0;i<RN;i++)if(g.on[i]){const k=f(i),h=g.p[i*3+1]-floorY(-g.p[i*3],g.p[i*3+2]);if(h<GB_[k])GB_[k]=h}for(let i=0;i<RN;i++)if(g.on[i]&&GA_[i]===i&&GB_[i]>.20*g.sc)return 0;return 1}
function ragPose(g){const M=g.M,D=[];for(let i=0;i<NB;i++){const r=g.rel[i];if(!r)continue;const[O,R]=D[r[0]]||(D[r[0]]=drv(g,r[0])),j=i*12,q=tr(R,r[1]);for(let e=0;e<3;e++){const v=tr(R,r[2][e]);M[j+e*3]=v[0];M[j+e*3+1]=v[1];M[j+e*3+2]=v[2]}M[j+9]=O[0]+q[0];M[j+10]=O[1]+q[1];M[j+11]=O[2]+q[2]}if(g.ty==='h')M.copyWithin(228,36,48);const k=g.on[4]?4:g.on[0]?0:g.on[9]?9:g.on[11]?11:g.on[13]?13:23;g.x=-g.p[k*3];g.y=g.p[k*3+1];g.z=g.p[k*3+2]}
