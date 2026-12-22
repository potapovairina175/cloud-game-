/* ---------- pixel textures ---------- */
const TS=128,LAY=13,texData=new Uint8Array(TS*TS*4*LAY);
{const H=(x,y,s)=>{x=Math.floor(x*2);y=Math.floor(y*2);let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)%4096/4096};
const vn=(x,y,f,s)=>{const X=x*f/64,Y=y*f/64,i=Math.floor(X),j=Math.floor(Y);let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const m=(p,q)=>H(((p%f)+f)%f,((q%f)+f)%f,s);return mix(mix(m(i,j),m(i+1,j),a),mix(m(i,j+1),m(i+1,j+1),a),b)};
const fb=(x,y,s)=>vn(x,y,8,s)*.5+vn(x,y,16,s+1)*.3+vn(x,y,32,s+2)*.2;
const put=(l,f)=>{for(let y=0;y<TS;y++)for(let x=0;x<TS;x++){const r=f(x/2,y/2),i=(l*TS*TS+y*TS+x)*4;if(!r)continue;for(let k=0;k<3;k++)texData[i+k]=cl(r[k]*255,0,255);texData[i+3]=cl(r[3]*255,8,255)}};
const stone=(x,y,edge,id,base,s)=>{const n=fb(x,y,s),v=.72+.42*H(id,3,s),cr=Math.abs(vn(x,y,7,s+9)-.5)<.022&&H(id,5,s)>.45;let k=v*(.66+.6*n),h=.45+.35*n+.12*v;if(edge<1){k*=.34;h=.12}else if(edge<2){k*=.86;h-=.1}if(cr){k*=.5;h-=.22}if(H(x,y,s)>.965)k*=1.3;const mo=vn(x,y,5,s+20)>.64?.14:0;return[base[0]*k-mo*.10,base[1]*k,base[2]*k-mo*.12,h]};
const conc=(x,y,s,b,o={})=>{const n=fb(x,y,s),bw=o.board||0;let k=.86+.22*n,h=.5+.06*n;if(bw){const i=Math.floor(y/bw),f=y/bw-i;k*=.90+.17*H(i,3,s);if(f<.10){k*=.74;h-=.10}h+=.03*H(i,7,s)}
 const st=vn(x,y*.12,32,s+5);if(st>.70)k*=1-(st-.70)*.85;const big=vn(x,y,5,s+8);k*=.80+.32*big;if(H(x,y,s)>.985)k*=.72;let r=b[0]*k,g=b[1]*k,l=b[2]*k;const ru=vn(x+20,y*.10,32,s+15);if(o.rust&&ru>.88){r=mix(r,.30*k,.55);g=mix(g,.15*k,.55);l=mix(l,.08*k,.55)}
 if(o.tie){const u=((x%o.tie)+o.tie)%o.tie-o.tie/2,v=((y%o.tie)+o.tie)%o.tie-o.tie/2,d=Math.hypot(u,v);if(d<1.3){r*=.22;g*=.22;l*=.22;h-=.35}else if(d<1.9)h+=.08}return[r,g,l,h]};
// 0 flagstones 1 black brick 2 carved trim 3 gate light 4 chain 5 rust 6 far spires 7 bone 8 ember crust 9 lava 10 white bark 11 leaves 12 rune stone
put(0,(x,y)=>{const R=[0,20,44,64],r=y<20?0:y<44?1:2,C=[[0,26,46,64],[0,18,40,64],[0,30,52,64]][r];let c=0;while(x>=C[c+1])c++;const e=Math.min(x-C[c],C[c+1]-.5-x,y-R[r],R[r+1]-.5-y);return stone(x,y,e,r*3+c,[.245,.235,.232],11)});
put(1,(x,y)=>{const r=y>>4,o=(r&1)*16,c=((x+o)%64)>>5,e=Math.min((x+o)%32,31.5-(x+o)%32,y%16,15.5-y%16);return stone(x,y,e,r*2+c,[.185,.176,.178],31)});
put(2,(x,y)=>{const e=Math.min(y%32,31.5-y%32),v=y%32;const s=stone(x,y,e+.6,y>>5,[.285,.270,.258],51),k=v>10&&v<22?(Math.abs(((x+v)%12)-6)<1.4||Math.abs(((x-v+64)%12)-6)<1.4?.55:1.05):1;return[s[0]*k,s[1]*k,s[2]*k,s[3]*(k<1?.6:1)]});
put(3,(x,y)=>[.2,.6,.6,.5]);
put(4,(x,y)=>{const l=y%16,k=l<9?1:.45;return[.20*k,.18*k,.19*k,.3+.5*k]});
put(5,(x,y)=>{const n=fb(x,y,91),k=.6+.8*n;return n>.5?[.26*k,.13*k,.07*k,.4+.4*n]:[.13*k,.125*k,.14*k,.5+.3*n]});
put(6,(x,y)=>{const u=x%16,v=y%32,c=stone(x,y,Math.min(u,y%16)+.7,(x>>4)+(y>>4)*4,[.13,.095,.14],101);if(u>6&&u<10&&v>10&&v<24&&H(x>>4,y>>5,9)>.72)return[.95,.36,.10,.4];return c});
put(7,(x,y)=>{const n=fb(x,y,111),c=Math.abs(vn(x,y*.35,9,113)-.5)<.02,k=(.62+.55*n)*(c?.5:1),m=vn(x,y,4,117)>.58?.72:1;return[.66*k*m,.59*k*m,.47*k,.3+.5*n-(c?.25:0)]});
put(8,(x,y)=>{const v=Math.abs(vn(x,y,7,121)-.5),n=fb(x,y,123);if(v<.022)return[1,.45,.10,.15];const k=.55+.7*n+(v<.05?.35:0);return[(.17+(v<.06?.16:0))*k,.12*k,.12*k,.4+.5*n]});
put(9,(x,y)=>[1,.4,.1,.5]);
put(10,(x,y)=>{const n=fb(x,y,131),st=vn(x*3,y*.4,16,133),k=(.62+.4*n)*(st>.62?.72:1),h=Math.abs(vn(x,y,5,135)-.5)<.016;return h?[.22,.13,.10,.1]:[.36*k,.34*k,.31*k,.3+.5*st]});
put(11,(x,y)=>{const n=H(x>>1,y>>1,141),g=vn(x,y,8,143);if(n<.34)return null;const k=.6+.7*H(x>>1,y>>1,145);return g>.5?[.30*k,.045*k,.035*k,.4]:[.19*k,.028*k,.030*k,.35]});
put(12,(x,y)=>{const n=fb(x,y,151),k=.62+.6*n,u=x%21.33,v=y%16,c=Math.floor(x/21.33)+Math.floor(y/16)*3;if(u>7&&u<14.5&&v>3&&v<13&&(Math.abs(u-10.7)<.9&&H(c,1,9)>.2||H(Math.floor(u/2)+c*3,Math.floor(v/2),7)>.62))return[.86,.085,.030,.1];return[.150*k,.140*k,.146*k,.3+.5*n]})}
const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,TS,TS,LAY,0,gl.RGBA,gl.UNSIGNED_BYTE,texData);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);

