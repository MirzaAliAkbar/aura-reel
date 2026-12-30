// LOOK PREVIEW: the hero in the dust square. Four views to check facing + framing (stills).
import{library}from"./library.js";import{mood,THREE,V3,mix,ss,eo,io,key,sin,cos,PI}from"./setup.js";import{hero}from"./hero.js";import{bellSquare}from"./bellsquare.js";import{make,w,g,it,hr}from"./captions.js";
export async function build(F){const X=await library(F),{add,camAt}=X;const HE=X.own("hero",hero()),BS=X.own("bellsquare",bellSquare());
 const GOLD=mood(X.GB,{sun:[-.62,.40,.68],sc:[2.45,1.55,.76],hor:[.31,.21,.16],zen:[.12,.13,.21],fog:[.46,.33,.26],fd:.0011,
  sky:{kTop:[.06,.08,.20],kMid:[.22,.17,.27],kHor:[.74,.50,.34],kCl:[.64,.44,.40],kSun:[.55,.45,1,.55]},
  look:{con:.52,exp:1.14,bloom:.5,vig:.72,sat:1.06}});
 const dust=(ts)=>X.E.fk2.set({Kind:2,T:ts,S:-99,E:999,C:[0,16,34],Box:[30,18,34],V:[.3,-.25,-.2],Vr:[.5,.4,.5],Life:7,Sz:.05,Drag:.02,Turb:.5,G:[0,0,0],Col:[1.0,.82,.55],Col2:[.7,.8,1.05],Fade:.4,I:1});
 const YAW=[0,PI,PI/2,-PI/2];
 const stage=(ts,yaw)=>{X.base(GOLD,"none",HE,BS);HE.root.position.set(0,0,30);HE.root.rotation.y=yaw;BS.position.set(0,0,0);
  X.rod(HE,HE.taper,1,[2.05,1.62,1.72],[.12,1,.42],[-1,0,.25]);HE.idle(ts,{hx:.05,hz:-.03});HE.expr({eye:.34,smile:0,brow:.04});dust(ts);};
 YAW.forEach((yaw,i)=>{const c=camAt([0,7.4,30],[.5,.52],34,yaw+PI,-.02,34,.06);
  add(i,i+1,{cast:[HE],N:24,R:46,skyR:46,mood:GOLD,wind:[2,0,3],pose:(s,ts,q)=>{stage(ts,yaw);return{...c,focus:V3(0,8,30)}}})});
 X.S.sort((a,b)=>a.t0-b.t0);
 return{shots:X.S,enter(){},overlay:null}}
