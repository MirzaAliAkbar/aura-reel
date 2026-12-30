// MY HERO "Keeper" — the lamplighter of Aurum. Straw hat, long teal wool coat, rust scarf, brass taper.
import{THREE,V3,mat,M,grp}from"./gl.js";import{nz}from"./rig.js";import{merge}from"./chars.js";import{Drape,Swing}from"./nphys.js";import{body,ring,outw,cloth,legCaps}from"./cast.js";
const{sin,cos,PI,abs,min,max,pow,hypot}=Math;
const T4=(p,r=[0,0,0],s=[1,1,1])=>new THREE.Matrix4().compose(V3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),V3(...s));
export function hero(){
 const skin=[.60,.375,.255],H=body({},{skin,sx:2.30,up:"nUpper",fo:"nFore",hs:1.06,pants:[.052,.058,.066],boot:"nBoot"});H.name="keeper";H.soft=[];
 // long teal wool coat
 const wool=mat(1,{vc:1,cA:[.072,.100,.140],uF:[2.1,1.15,4.8,5.4]});
 M("nBody",wool,null,H.torso);
 // face with the drawn style, dark hair under the hat
 H.face=mat(2,{vc:1,cA:skin,kA:1,kB:-1,uF:[0,0,0,0],uE:[0,0,1,-1]});M("head",H.face,null,H.head);
 M("nHair",mat(3,{vc:1,cA:[.036,.030,.026],kA:1}),null,H.head);H.hair=H.head.children.at(-1);H.hair.scale.set(.90,.50,.90);
 // straw hat: crown + band + wide brim
 {const g=H.hat=grp([0,1.30,0],H.head);
  const straw=mat(21,{cA:[.62,.47,.20],code:`{float r=length(o.xz);float a=atan(o.x,o.z);float w=vn2(vec2(a*34.,r*3.0))*.45+vn2(vec2(a*92.,r*8.))*.55;float fl=vn2(vec2(a*11.,r*1.4))*.5+.5;vec3 c=cA*(.46+.98*w)*(.82+.34*fl);s.a=c;s.r=.90;s.w=.4;s.sss=vec3(1.2,1.0,.65);on=bumpO(on,GRAD(rough3,o,.028),.035);}`});
  const band=mat(9,{cA:[.30,.055,.030],kA:.82,kB:.2});
  M(new THREE.CylinderGeometry(.92,.99,.66,40,1,false),straw,[0,.30,0],g);
  M(new THREE.SphereGeometry(.93,32,16,0,PI*2,0,PI*.5),straw,[0,.63,0],g,{s:[1,.34,1]});
  M(new THREE.CylinderGeometry(1.01,1.01,.17,44,1),band,[0,.05,0],g);
  M(new THREE.CylinderGeometry(2.02,2.10,.07,56,1,false),straw,[0,-.04,0],g);
  M(new THREE.TorusGeometry(2.05,.055,8,56),straw,[0,-.04,0],g,{r:[PI/2,0,0]});
  M(new THREE.TorusGeometry(1.02,.045,8,44),straw,[0,.14,0],g,{r:[PI/2,0,0]})}
 // rust scarf around the neck + a tail that swings
 {const sc=mat(1,{vc:1,cA:[.36,.075,.030],uF:[1.8,1.0,5.2,6.0]});M(new THREE.TorusGeometry(.92,.30,12,30),sc,[0,4.86,.02],H.torso,{r:[PI/2+.10,0,0],s:[1.06,1.0,.92]});
  const t=H.scarf=grp([-.55,4.7,-1.12],H.torso);M(new THREE.BoxGeometry(.78,2.6,.10),sc,[0,-1.2,0],t);H.soft.push(new Swing(t,{rest:[0,-1,.06],f:1.5,z:.10,grav:.7,L:2.2,wind:.5,lim:d=>{if(d.z<.05)d.z=.05}}))}
 // rope belt + brass match case
 {const rope=mat(9,{cA:[.44,.34,.19],kA:.92,kB:.2});M(new THREE.TorusGeometry(1.92,.115,8,40),rope,[0,.62,0],H.torso,{r:[PI/2,0,0],s:[1.0,1.0,.62]});
  const g=H.case=grp([-1.86,.52,1.05],H.torso),br=mat(5,{cA:[.62,.40,.13],kA:.28});M(new THREE.BoxGeometry(.44,.60,.26),br,[0,-.30,0],g,{r:[0,0,.1]});M(new THREE.TorusGeometry(.11,.035,6,14),br,[0,-.02,0],g,{r:[0,0,PI/2]});
  H.soft.push(new Swing(g,{rest:[0,-1,.1],f:2.1,z:.08,grav:.9,L:.8,wind:.4}))}
 // coat tails: teal outside, warm copper lining
 const top=ring(2.40,1.44,4.2,.74,21,-.02);H.coat=new Drape({anchor:H.torso,top,out:outw(top),len:4.4,flare:.16,nv:10,g:60,drag:1.0,sg:-1,th:.10,lenU:u=>1+.03*cos(u*6.28*2),caps:()=>[...legCaps(H),[H.hips,[-1,-.3,0],H.hips,[1,-.3,0],1.26]],
  m:cloth({paint:`vec3 out_=vec3(.035,.052,.078),li=vec3(.34,.16,.045);s.a=(in_?li*(.78+.32*vn(vec3(q.x*60.,q.y*44.,1.))):out_)*(.72+.5*n)*(.93+.14*vn(o*55.));float hm=min(min(q.x,1.-q.x)*16.,(1.-q.y)*4.6);float st=smoothstep(.02,.0,abs(hm-.17)-.012);if(!in_)s.a=mix(s.a,vec3(.012,.018,.026),st*.7);`})});H.soft.push(H.coat);
 // brass taper, grip at its foot, flame at the top
 {const g=H.taper=grp(null,H.root),L=[],br=[.66,.44,.15,2],dk=[.10,.09,.08,3];
  L.push([new THREE.CylinderGeometry(.055,.075,3.3,12),T4([0,1.65,0]),br]);
  L.push([new THREE.TorusGeometry(.10,.03,6,16),T4([0,.30,0],[PI/2,0,0]),br]);
  L.push([new THREE.CylinderGeometry(.22,.10,.22,16),T4([0,3.42,0]),br]);
  L.push([new THREE.CylinderGeometry(.07,.07,.34,10),T4([0,3.62,0]),dk]);
  M(merge(L),mat(21,{vc:1,code:`{vec3 c=vC.rgb;float f=vC.a;s.a=c*(.8+.35*vn(o*25.));s.m=f>1.5&&f<2.5?.92:0.;s.r=f>1.5&&f<2.5?.26:.8;on=bumpO(on,GRAD(rough3,o,.03),.01);}`}),null,g);
  H.flame=M(new THREE.SphereGeometry(.13,16,12),mat(10,{cA:[3.4,1.55,.42],kA:1}),[0,3.88,0],g,{noCast:1,order:4});
  H.glove=M(new THREE.SphereGeometry(.16,12,10),mat(10,{cA:[2.2,.85,.20],kA:1}),[0,3.88,0],g,{noCast:1,order:3});H.glove.scale.set(2.1,2.1,2.1)}
 H.idle=(ts,o={})=>{H.stand(ts,o.k??1,o);H.headPose((o.hx??.06)+.02*sin(ts*1.4),(o.hy??0)+.03*nz(ts*.5,2),(o.hz??0)+.02*nz(ts*.4,3));
  H.arm[0].ik([1.45,.55,.30],{pole:[.9,-.1,-.4],f:[-.1,-1,.12],p:[-1,0,.05]});H.arm[0].setHand("relax");
  H.flame.scale.setScalar(.85+.25*sin(ts*17)+.15*sin(ts*29));};
 H.idle(0);H.expr({eye:.34,smile:0});return H}
