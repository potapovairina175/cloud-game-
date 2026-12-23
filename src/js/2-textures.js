/* ---------- pixel textures ---------- */
const TS=128,LAY=19,texData=new Uint8Array(TS*TS*4*LAY);
{const H=(x,y,s)=>{x=Math.floor(x*2);y=Math.floor(y*2);let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)%4096/4096};
const vn=(x,y,f,s)=>{const X=x*f/64,Y=y*f/64,i=Math.floor(X),j=Math.floor(Y);let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const m=(p,q)=>H(((p%f)+f)%f,((q%f)+f)%f,s);return mix(mix(m(i,j),m(i+1,j),a),mix(m(i,j+1),m(i+1,j+1),a),b)};
/* stretched noise that still meets itself at the seam */
const vs=(x,y,f,g,s)=>{const X=x*f/64,Y=y*g/64,i=Math.floor(X),j=Math.floor(Y);let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const m=(p,q)=>H(((p%f)+f)%f,((q%g)+g)%g,s);return mix(mix(m(i,j),m(i+1,j),a),mix(m(i,j+1),m(i+1,j+1),a),b)};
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
put(12,(x,y)=>{const n=fb(x,y,151),k=.62+.6*n,u=x%21.33,v=y%16,c=Math.floor(x/21.33)+Math.floor(y/16)*3;if(u>7&&u<14.5&&v>3&&v<13&&(Math.abs(u-10.7)<.9&&H(c,1,9)>.2||H(Math.floor(u/2)+c*3,Math.floor(v/2),7)>.62))return[.86,.085,.030,.1];return[.150*k,.140*k,.146*k,.3+.5*n]});
// 13 forest earth 14 bark 15 hanging moss 16 bark with living sap
put(13,(x,y)=>{const n=fb(x,y,161),m=vn(x,y,4,163),q=x+y*.6,u=Math.floor(x/2.2),v=Math.floor(y/1.6),l=H(u,v,165);let k=.52+.75*n,r=.150,g=.128,b=.104,h=.30+.45*n;if(l>.62){const f=H(u,v,167);k*=.85+.7*f;r+=.055*f;g+=.020*f;b-=.012;h+=.16*f}{/* leaves lie over one another */const f=H(Math.floor((x+y*.5)/3.1),Math.floor((y-x*.4)/2.3),175),e=((x+y*.5)/3.1)%1;if(f>.70){k*=.72+.5*Math.abs(e);r+=.05*f-.02;h+=.14}}const st=Math.hypot(((x*1+7)%21.333)-10,((y*1+3)%21.333)-10),si=H(Math.floor((x+7)/21.333),Math.floor((y+3)/21.333),177);if(si>.55&&st<1.2+si*2){k*=1.15;r=g=b=.135;h+=.3}if(m>.56){const t=Math.min(1,(m-.56)*6);r=mix(r,.088,t);g=mix(g,.128,t);b=mix(b,.070,t);h+=.10*t}if(H(x,y,171)>.985)k*=1.5;return[r*k,g*k,b*k,h]});
{const bark=(x,y,s)=>{const w=vn(x,y,6,s)*5,a=vs(x+w,y,16,3,s+1),c=vs(x+w,y,32,10,s+2),n=fb(x,y,s+4),r=a*.62+c*.38;let k=.34+1.05*r*(.6+.6*n),h=.12+.95*r;if(r<.36){k*=.48;h*=.5}const kn=Math.hypot(((x-20+64)%64)-8,(((y-30+64)%64)-8)*.7);if(kn<7){const q=Math.sin(kn*2.1)*.5+.5;k*=.62+.5*q;h=.25+.5*q}return[k,h,vn(x,y,4,s+7),r]};
put(14,(x,y)=>{const[k,h,m]=bark(x,y,181);const t=m>.58?Math.min(1,(m-.58)*7):0;return[mix(.158,.082,t)*k,mix(.142,.118,t)*k,mix(.130,.070,t)*k,h]});
put(16,(x,y)=>{const[k,h,m,r]=bark(x,y,191),v=Math.abs(vs(x+vn(x,y,8,197)*6,y,7,4,195)-.5);if(v<.018&&r<.62)return[.86,.075,.028,.10];const g=v<.05?.55:1;return[.150*k*g+(v<.05?.03:0),.120*k*g,.112*k*g,h*g+.05]})}
// 17 the skin of a mushroom, its spots shine 18 bark with green sap: this one can be felled
put(17,(x,y)=>{const n=fb(x,y,201),a=((x%16)+16)%16-8+4*(H(x>>4,y>>4,203)-.5),b=((y%16)+16)%16-8+4*(H(x>>4,y>>4,205)-.5),d=Math.hypot(a,b)-3.4*H(x>>4,y>>4,207)-.6;if(d<0)return[.34,1,.56,.75];const k=(.55+.8*n)*(d<1.3?.6:1);return[.135*k,.105*k,.120*k,.3+.5*n]});
put(18,(x,y)=>{const n=fb(x,y,211),w=vn(x,y,6,213)*5,a=vs(x+w,y,16,3,215),c=vs(x+w,y,32,10,217),r=a*.62+c*.38;let k=(.34+1.05*r*(.6+.6*n))*(r<.36?.48:1);const v=Math.abs(vs(x+vn(x,y,8,219)*9+3*Math.sin(y*TAU/64),y,5,3,221)-.5);if(v<.024&&vn(x,y,5,223)>.36)return[.24,.95,.48,.10];const g=v<.07?.55:1;return[.140*k*g,(.120*g+(v<.07?.05:0))*k,.108*k*g,(.12+.95*r)*g+.05]});
put(15,(x,y)=>{const c=Math.floor(x/2.3),L=22+40*H(c,1,201),w=Math.abs((x/2.3-c)-.5+.22*Math.sin(y*.35+c));if(y>L||w>.42*(1-.7*y/L)||H(c,2,201)<.16)return null;const k=.55+.7*vn(x,y*.4,16,203);return[.105*k,.128*k,.086*k,.4+.3*k]})}
let tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,TS,TS,LAY,0,gl.RGBA,gl.UNSIGNED_BYTE,texData);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);

