/* ---------- the living air ----------
   Shafts of light between the walls, mist over the stones and a colour for every place.
   All of it is painted into the smallest picture of the glow (one point for sixty-four of the screen) and travels to the eye
   with the glow itself, so the last look asks for nothing more than it did. The shadows are the ones already drawn for the sun. */
const pAir_=prog(`#version 300 es
in vec2 a0;uniform vec3 uR,uU,uF;uniform vec2 uK;out vec3 d;void main(){d=uF+uR*a0.x*uK.x+uU*a0.y*uK.y;gl_Position=vec4(a0,0,1);}`,LIB+`in vec3 d;uniform vec2 uGa;out vec4 o;
/* two directions across the sun: what stands there is the same all along a beam */
const vec3 XA=vec3(.8048,0.,-.5935),XB=vec3(-.4053,-.7305,-.5496);
void main(){vec3 v=normalize(d);float L=v.y<-.001?min(uEye.y/-v.y,24.):24.,h=(L-1.)/12.,s=0.;
 for(int i=0;i<12;i++){vec3 p=uEye+v*(1.+h*(float(i)+.5));vec2 q=vec2(dot(p,XA),dot(p,XB));float g=vn(q*.62+vec2(uT*.045,0.))*.65+vn(q*1.55-vec2(uT*.07,3.))*.35;s+=smoothstep(.46,.78,g)*sunlit(p,vec3(0))*exp(-max(p.y-3.,0.)*.12);}
 float fw_=max(dot(v,SUN)*.5+.5,0.);s*=h*(.35+.65*fw_*fw_);
 /* mist: how much of it the look crosses is counted at once, its clouds are two slow noises */
 float m=0.;if(v.y<-.001){vec2 w=(uEye+v*L).xz-v.xz/v.y*-.35;float n=vn(w*.23+vec2(uT*.10,uT*.04))*.6+vn(w*.61-vec2(uT*.07,-uT*.09))*.4;m=smoothstep(.34,.80,n)*min(.42/-v.y,2.2)*smoothstep(2.5,11.,L)*smoothstep(30.,15.,uEye.y/-v.y);}
 /* the glow is tinted on its way to the eye: here that is taken back */
 o=vec4((uAm[2]*s*uGa.x+mix(uAm[3],uAm[4],.45)*m*uGa.y)*vec3(1.25,1.667,1.85),0.);}`);
/* by place: shafts, mist, then the colour of the shadows and how far the lights lean the other way */
const AIRY={0:[.115,.21,.80,.95,1.20,.12],2:[.050,.17,.84,.97,1.14,.50],4:[.085,.20,.84,.97,1.15,.05],6:[.032,.24,.88,1.01,1.09,.40]},airy=()=>AIRY[tm?0:bio]||AIRY[2];
function airLight(f){if(!OPT.air)return;const a=airy(),u=use(pAir_);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform3fv(u.uF,fw);gl.uniform2f(u.uK,W/H/f,1/f);gl.uniform2f(u.uGa,a[0],a[1]);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.BLEND)}
function grade(u){const a=airy();gl.uniform4f(u.uGd,a[2],a[3],a[4],OPT.air?1+a[5]:0)}
