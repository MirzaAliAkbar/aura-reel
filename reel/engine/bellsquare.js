// MY PLACE "Aurum": a dust square with a timber gantry and the great bell that holds the sky.
import{THREE,V3,mat,M,grp}from"./gl.js";import{merge}from"./chars.js";
const{sin,cos,PI,abs,min,max}=Math;
const T4=(p,r=[0,0,0],s=[1,1,1])=>new THREE.Matrix4().compose(V3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),V3(...s));
const R=(a,b)=>a+(b-a)*Math.random();
export function bellSquare(){
 const g=grp();
 // ---- stone / sand platform
 const stone=mat(21,{vc:1,code:`{vec3 c=vC.rgb;float n=fbm2(vP.xz*.42);float gr=vn2(vP.xz*3.1);s.a=c*(.58+.8*n)*(.86+.28*gr);s.r=.92;s.w=.4;on=bumpO(on,GRAD(rough3,o,.04),.03);}`});
 {const L=[];L.push([new THREE.CylinderGeometry(27,27.8,.5,72),T4([0,.18,0]),[.40,.31,.235,1]]);
  for(let i=0;i<34;i++){const a=i/34*PI*2,r=R(24.5,26.5);L.push([new THREE.BoxGeometry(R(1.4,2.6),R(.22,.34),R(1.2,2.2)),T4([sin(a)*r,.42,cos(a)*r],[0,a+R(-.2,.2),0]),[R(.46,.56),R(.36,.44),R(.27,.34),1]])}
  const rr=27.2;const c=new THREE.CylinderGeometry(rr,rr,.6,64,1,true);L.push([c,T4([0,.72,0]),[.44,.34,.25,1]]);
  M(merge(L),stone,null,g)}
 // ---- adobe huts ringing the square
 const adobe=mat(21,{vc:1,code:`{vec3 c=vC.rgb;float n=fbm(o*.7);float st=vn(vec3(o.x*9.,o.y*3.,o.z*9.));s.a=c*(.62+.7*n)*(.88+.24*st);s.r=.95;s.w=.5;on=bumpO(on,GRAD(rough3,o,.03),.025);}`});
 {const L=[];for(let i=0;i<11;i++){const a=i/11*PI*2+.28,r=R(46,74);if(abs(sin(a))<.22&&cos(a)>0)continue;
   const k=R(.8,1.35),w=R(9,14)*k,h=R(6,9.5)*k;
   L.push([new THREE.CylinderGeometry(w*.82,w, h,20),T4([sin(a)*r,h/2,cos(a)*r],[0,R(0,3),0]),[R(.52,.60),R(.40,.47),R(.29,.34),1]]);
   L.push([new THREE.SphereGeometry(w*.86,22,12,0,PI*2,0,PI*.5),T4([sin(a)*r,h,cos(a)*r],[0,0,0],[1,R(.42,.6),1]),[R(.50,.58),R(.38,.45),R(.27,.32),1]]);
   if(i%3===0)L.push([new THREE.BoxGeometry(1.0,1.6,.9),T4([sin(a)*(r-w*.9),2.2,cos(a)*(r-w*.9)],[0,a,0]),[.10,.07,.05,1]])}
  M(merge(L),adobe,null,g)}
 // ---- the gantry at z = +58
 const wood=mat(21,{vc:1,code:`{vec3 c=vC.rgb;float gr=fbm(vec3(o.x*2.2,o.y*.32,o.z*2.2))*.7+vn(vec3(o.x*13.,o.y*1.1,o.z*13.))*.4;s.a=c*(.55+.85*gr);s.r=.86;s.w=.3;on=bumpO(on,GRAD(rough3,o,.04),.03);}`});
 const GZ=58,BR=[.30,.19,.085,1];
 {const L=[];for(const sx of[-1,1])for(const sz of[-1,1])L.push([new THREE.CylinderGeometry(.9,1.15,33,14),T4([sx*8.5,16.5,GZ+sz*6.5],[0,0,sx*sz*.035]),BR]);
  L.push([new THREE.BoxGeometry(20.5,1.5,1.5),T4([0,29.2,GZ-6.5]),BR],[new THREE.BoxGeometry(20.5,1.5,1.5),T4([0,29.2,GZ+6.5]),BR]);
  L.push([new THREE.BoxGeometry(2.2,1.0,15),T4([0,30.1,GZ]),BR]);
  for(const sx of[-1,1])L.push([new THREE.CylinderGeometry(.35,.35,11.5,10),T4([sx*8.5,23.5,GZ+6.5],[.72,0,0]),BR]);
  L.push([new THREE.BoxGeometry(3.2,.9,3.2),T4([0,23.4,GZ]),[.24,.16,.09,1]]);
  M(merge(L),wood,null,g)}
 // ---- the bell
 const brass=(o)=>mat(21,{...o,code:`{float n=fbm(o*1.35+2.);vec3 b=mix(vec3(.26,.145,.048),vec3(.78,.55,.24),smoothstep(.32,.72,n));float pt=smoothstep(.58,.82,fbm(o*.55+7.));b=mix(b,vec3(.085,.135,.105),pt*.75);s.a=b*(.85+.25*vn(o*4.));s.m=.95;s.r=.26+.22*vn(o*2.2);on=bumpO(on,GRAD(rough3,o,.05),.02);}`});
 {const pr=[[0,11.9],[.55,11.82],[.60,11.4],[.78,11.1],[1.75,10.0],[2.9,8.7],[3.85,7.0],[4.38,5.2],[4.58,3.4],[4.66,1.9],[4.70,0],[4.56,-.10],[4.34,.02]].map(p=>new THREE.Vector2(p[0]*1.55,p[1]*1.55));
  const bl=new THREE.LatheGeometry(pr,72);const bm=brass({});
  M(bl,bm,[0,15.2,GZ],g);
  // crown loop, hanger and chain
  const L=[];L.push([new THREE.TorusGeometry(.95,.26,10,26),T4([0,15.2+18.4,GZ],[0,0,0]),[.6,.42,.16,1]]);
  for(let i=0;i<7;i++)L.push([new THREE.TorusGeometry(.34,.11,6,14),T4([0,33.9+i*.62,GZ],[PI/2,0,i%2?PI/2:0]),[.34,.26,.13,1]]);
  M(merge(L),brass({}),null,g);
  // clapper
  const cl=[];cl.push([new THREE.CylinderGeometry(.16,.16,7.2,10),T4([0,15.2+8.6,GZ]),[.28,.20,.10,1]]);cl.push([new THREE.SphereGeometry(1.05,24,18),T4([0,15.2+3.0,GZ],[0,0,0],[1,1.5,1]),[.34,.24,.13,1]]);
  M(merge(cl),brass({}),null,g)}
 // ---- rope from the rim down to the square
 {const L=[];L.push([new THREE.CylinderGeometry(.16,.16,14.6,8),T4([0,7.4,GZ-7.9],[.06,0,0]),[.36,.27,.14,1]]);
  L.push([new THREE.TorusGeometry(.55,.14,8,22),T4([0,.55,GZ-8.4]),[.40,.30,.16,1]]);
  M(merge(L),mat(21,{vc:1,code:`{s.a=vC.rgb*(.6+.6*vn(vec3(o.y*9.,o.x*20.,o.z*20.)));s.r=.95;s.w=.4;}`}),null,g)}
 // ---- lantern poles round the square
 const lampMat=mat(10,{cA:[2.6,1.35,.42],kA:1}),poleMat=wood;
 {const L=[];for(let i=0;i<7;i++){const a=PI*.5+i/6*PI*1.55,r=21.5,x=sin(a)*r,z=cos(a)*r;
   L.push([new THREE.CylinderGeometry(.16,.22,7.0,8),T4([x,3.5,z]),BR]);L.push([new THREE.BoxGeometry(1.6,.14,.14),T4([x-sin(a)*.6,6.7,z-cos(a)*.6]),BR]);
   const gl=M(new THREE.BoxGeometry(.72,1.0,.72),lampMat,[x-sin(a)*1.2,6.2,z-cos(a)*1.2],g,{noCast:1});
   L.push([new THREE.BoxGeometry(.95,.12,.95),T4([x-sin(a)*1.2,6.78,z-cos(a)*1.2]),[.14,.10,.07,1]])}
  M(merge(L),poleMat,null,g)}
 // ---- crates and sacks by the well
 {const L=[];for(let i=0;i<7;i++){const x=R(-13,13),z=R(6,20);L.push([new THREE.BoxGeometry(R(.9,1.5),R(.7,1.2),R(.9,1.4)),T4([x,.9,z],[0,R(0,3),0]),[R(.30,.42),R(.20,.28),R(.11,.16),1]])}
  M(merge(L),wood,null,g)}
 g.bellY=15.2;g.gantryZ=GZ;return g}
