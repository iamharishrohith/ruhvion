// Ruhvy's funny reactions: a face, a few props, and a short movement for each
import*as T from'three';
const pi=Math.PI,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),bell=x=>Math.sin(pi*Math.min(1,Math.max(0,x)));
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const heart=(g,x,y,s)=>{g.beginPath();for(let i=0;i<=60;i++){const t=i*pi/30;g.lineTo(x+s*16*Math.sin(t)**3/17,y-s*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17)}g.fill()};
const EYE='#a8fff0';
function eye(g,k,x,y,s,t){g.fillStyle=g.strokeStyle=EYE;g.lineWidth=11;g.lineCap=g.lineJoin='round';const L=(...p)=>{g.beginPath();p.forEach(([a,b])=>g.lineTo(x+a,y+b));g.stroke()};
 if(k==='heart'){g.fillStyle='#ff5b4d';heart(g,x,y+3,42+4*Math.sin(t*11))}
 else if(k==='happy'){g.beginPath();g.arc(x,y+16,32,1.14*pi,1.86*pi);g.stroke()}
 else if(k==='sleep'){g.beginPath();g.arc(x,y-14,30,.18*pi,.82*pi);g.stroke()}
 else if(k==='wide'){g.beginPath();g.arc(x,y,38,0,7);g.fill();g.fillStyle='#10201f';g.beginPath();g.arc(x+4*Math.sin(t*30),y,12,0,7);g.fill()}
 else if(k==='sad'){g.save();g.beginPath();g.moveTo(x-50,y-14+s*18);g.lineTo(x+50,y-14-s*18);g.lineTo(x+50,y+50);g.lineTo(x-50,y+50);g.clip();g.beginPath();g.ellipse(x,y,25,34,0,0,7);g.fill();g.restore()}
 else if(k==='spiral'){g.lineWidth=7;g.beginPath();for(let i=0;i<70;i++){const a=i*.24,r=i*.52;g.lineTo(x+r*Math.cos(a*s-t*9*s),y+r*Math.sin(a*s-t*9*s))}g.stroke()}
 else if(k==='shut')L([-24*s,-22],[22*s,0],[-24*s,22]);
 else if(k==='flat')L([-26,0],[26,0]);
 else{g.beginPath();g.ellipse(x,y,25,34,0,0,7);g.fill()}}
export function Ruhvy(drone,eyes){
 const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const face=new T.Mesh(new T.PlaneGeometry(.124,.062),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false}));face.position.set(0,.010,.1035);face.rotation.x=-.05;face.visible=false;drone.add(face);
 const std=(c,r=.5,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:T.DoubleSide}),P={},prop=(n,...o)=>{const q=new T.Group;o.forEach(x=>q.add(x));q.visible=false;drone.add(q);P[n]=q};
 const at=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o};
 {const s=new T.Shape([[-.010,0],[.010,0],[.007,-.013],[.017,-.080],[0,-.098],[-.017,-.080],[-.007,-.013]].map(p=>new T.Vector2(...p)));prop('tie',at(new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false}),std('#c8552f'),0,-.024,.094,-.10))}
 prop('hat',at(new T.ConeGeometry(.036,.092,40),std('#c8552f'),0,.092,0),at(new T.TorusGeometry(.026,.003,10,40),std('#e0a52e'),0,.070,0,pi/2),at(new T.TorusGeometry(.015,.003,10,40),std('#e0a52e'),0,.098,0,pi/2),at(new T.SphereGeometry(.010,20,14),std('#e0a52e'),0,.140,0));P.hat.rotation.z=-.16;
 {const d=at(new T.SphereGeometry(.052,40,24),std('#1f7a73',.7),0,.040,-.004);d.scale.set(1.25,.62,1.4);const b=at(new T.CylinderGeometry(.050,.050,.004,40),std('#0c1517',.25),0,.043,.056,.16);b.scale.z=1.05;prop('cap',d,b,at(new T.CylinderGeometry(.011,.011,.004,24),std('#e0a52e',.3,.8),0,.062,.062,1.25))}
 prop('lamp',at(new T.SphereGeometry(.011,20,14),new T.MeshBasicMaterial({color:'#ff4030'}),-.03,.066,.02),at(new T.SphereGeometry(.011,20,14),new T.MeshBasicMaterial({color:'#3f8cff'}),.03,.066,.02));
 {const w=[-.027,.027].map(x=>[at(new T.BoxGeometry(.049,.034,.004),std('#d0693c',.35),x,.010,.108),at(new T.BoxGeometry(.040,.026,.005),std('#0b1011',.08),x,.010,.109)]).flat();prop('glasses',...w,at(new T.BoxGeometry(.012,.004,.004),std('#d0693c'),0,.018,.108),...[-1,1].map(s=>at(new T.BoxGeometry(.034,.004,.003),std('#d0693c'),s*.064,.018,.096,0,s*.75)))}
 // small things that fly around: hearts, notes, Zs, paper
 const TEX={heart:cv(128,128,(g)=>{g.fillStyle='#e2493b';heart(g,64,70,52)}),z:cv(128,128,g=>{g.fillStyle='#fbf8f1';g.strokeStyle='#15262a';g.lineWidth=12;g.lineJoin='round';g.font='800 104px RHD';g.textAlign='center';g.strokeText('Z',64,100);g.fillText('Z',64,100)}),note:cv(128,128,g=>{g.fillStyle=g.strokeStyle='#1f6f69';g.beginPath();g.ellipse(46,96,20,15,-.3,0,7);g.fill();g.lineWidth=9;g.beginPath();g.moveTo(62,92);g.lineTo(62,22);g.lineTo(98,42);g.stroke()}),tear:cv(64,64,g=>{g.fillStyle='#59b4ee';g.beginPath();g.moveTo(32,4);g.quadraticCurveTo(58,40,32,58);g.quadraticCurveTo(6,40,32,4);g.fill()}),...Object.fromEntries(['#c8552f','#e0a52e','#1f8f86','#fbf8f1'].map((c,i)=>['p'+i,cv(16,24,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h)})]))};
 const bits=[],fx=new T.Group;let last=0;
 const spit=(k,x,y,vx,vy,s,life,gr=0,spin=0)=>{if(bits.length>90)return;const o=new T.Sprite(new T.SpriteMaterial({map:TEX[k],transparent:true,depthTest:k[0]!=='p',depthWrite:false,toneMapped:false}));o.scale.set(s,s*(k[0]==='p'?1.5:1),1);o.position.set(x,y,.05);fx.add(o);bits.push({o,vx,vy,s,life,t:0,gr,spin})};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 // face, props, seconds, movement(p, t) -> {x,y: shift, rx,ry,rz: turn}, and what flies around
 const A={
  loop:{f:'heart',d:3.2,m:p=>({rz:4*pi*sm((p-.12)/.5),y:.10*bell((p-.1)/.55)}),e:['heart',9]},
  glasses:{f:'none',p:['glasses'],d:3.4,m:p=>({rx:.22*Math.sin(p*22)*bell((p-.35)/.6),ry:.35*sm(p*3)*(1-sm((p-.8)*5))}),prop:p=>P.glasses.position.y=.16*(1-sm(p/.28))},
  flash:{f:'wink',d:2.8,m:p=>({rz:-.22*sm(p*4)*(1-sm((p-.8)*5)),y:-.02}),flash:[.34,.52]},
  bow:{f:'happy',p:['tie'],d:3.2,m:p=>({rx:.85*bell((p-.3)/.45),y:-.03*bell((p-.3)/.45)})},
  guard:{f:'flat',p:['cap','lamp'],d:3.4,m:p=>({ry:.7*Math.sin(p*13)*(p<.75?1:0),y:0}),prop:(p,t)=>{P.lamp.children[0].visible=Math.sin(t*16)>0;P.lamp.children[1].visible=!P.lamp.children[0].visible;P.lamp.position.y=.020}},
  sad:{f:'sad',d:2.8,m:p=>({rx:.32*sm(p*4)*(1-sm((p-.85)*7)),y:-.10*sm(p*2)*(1-sm((p-.85)*7)),rz:.05*Math.sin(p*20)}),e:['tear',2.2]},
  ding:{f:'wide',d:2.6,m:(p,t)=>({y:.16*bell(p/.22)+.05*bell((p-.24)/.14),rz:.10*Math.sin(t*42)*(1-sm(p*1.6))})},
  sent:{f:'happy',p:['hat'],d:4.6,m:p=>({ry:4*pi*sm((p-.08)/.45),y:.08*Math.abs(Math.sin(p*14)),rz:.16*Math.sin(p*24)}),e:['paper',34]},
  no:{f:'shut',d:1.5,m:p=>({ry:.42*Math.sin(p*20)*(1-p)})},
  tickle:{f:'shut',d:2,m:(p,t)=>({rz:.24*Math.sin(t*26)*(1-p),x:.03*Math.sin(t*31)*(1-p),y:.03*Math.sin(t*23)})},
  dizzy:{f:'spiral',d:3.2,m:(p,t)=>({rz:.42*Math.sin(t*3.4)*(1-p*.6),x:.07*Math.sin(t*2.1),y:.04*Math.cos(t*2.7),ry:.4*Math.sin(t*1.8)})},
  sing:{f:'happy',d:3.8,m:(p,t)=>({rz:.22*Math.sin(t*6),y:.04*Math.abs(Math.sin(t*6))}),e:['note',4]},
  coffee:{f:'wide',d:2.8,m:(p,t)=>({x:.012*Math.sin(t*61),y:.012*Math.sin(t*53)+.05*sm(p*2),rz:.05*Math.sin(t*57),ry:2*pi*3*sm((p-.45)/.4)})},
  flip:{f:'happy',d:2.4,m:p=>({rx:-2*pi*sm((p-.15)/.5),y:.14*bell((p-.1)/.6)})},
  wave:{f:'happy',d:2.4,m:(p,t)=>({rz:.30*Math.sin(t*9)*bell(p)})},
  tower:{f:'happy',d:4.4,m:(p,t)=>({ry:2*pi*sm((p-.3)/.4),y:.01*Math.sin(t*3)})},
  sleep:{f:'sleep',d:1e9,m:(p,t)=>({rx:.30,rz:.10*Math.sin(t*.9),y:-.05+.012*Math.sin(t*1.6)}),e:['z',.8]}};
 let cur=null;
 return{fx,A,get kind(){return cur?.k},get act(){return cur},
  play(k,o={}){for(const n in P)P[n].visible=false;cur={k,a:A[k],t:0,wait:o.wait||0,flashed:0,...o};last=0},
  stop(){cur=null;for(const n in P)P[n].visible=false},
  // returns the extra movement for this moment
  step(dt,t,calm,flash){for(let i=bits.length;i--;){const b=bits[i];b.t+=dt;b.vy-=b.gr*dt;b.o.position.x+=b.vx*dt;b.o.position.y+=b.vy*dt;b.o.material.rotation+=b.spin*dt;b.o.material.opacity=Math.min(1,(b.life-b.t)*3);if(b.t>b.life){fx.remove(b.o);b.o.material.dispose();bits.splice(i,1)}}
   if(!cur){if(face.visible){face.visible=false;eyes.forEach(e=>e.visible=true)}return null}
   cur.t+=dt;const u=cur.t-cur.wait;if(u<0)return null;const a=cur.a,p=Math.min(1,u/a.d);
   if(p>=1){const d=cur.done;this.stop();d?.();return null}
   eyes.forEach(e=>e.visible=false);face.visible=a.f!=='none';if(face.visible){g.clearRect(0,0,512,256);const w=a.f==='wink';eye(g,w?'oval':a.f,166,128,1,t);eye(g,w?'shut':a.f,346,128,-1,t);tx.needsUpdate=true}
   for(const n of a.p||[])P[n].visible=true;a.prop?.(p,t);
   if(calm)return{};
   if(a.e){last+=dt*a.e[1];while(last>1&&p<.8){last--;const k=a.e[0];if(k==='heart')spit('heart',rnd(-.16,.16),.05,rnd(-.08,.08),rnd(.18,.34),rnd(.035,.07),1.4,-.05,rnd(-.6,.6));if(k==='tear')spit('tear',rnd(-.03,.03),-.02,rnd(-.03,.03),-.02,.022,.9,.7);if(k==='note')spit('note',rnd(-.13,.13),.06,rnd(-.1,.1),rnd(.12,.2),.06,1.5,0,rnd(-.5,.5));if(k==='z')spit('z',.06,.07,.05,.07,.045,2.6,0,-.1);if(k==='paper'){const s=Math.random()<.5?-1:1;spit('p'+(Math.random()*4|0),s*.05,.05,s*rnd(.02,.5),rnd(.35,.8),rnd(.010,.017),2,.75,rnd(-9,9))}}}
   a.flash?.forEach((x,i)=>{if(p>x&&cur.flashed<=i){cur.flashed=i+1;flash?.()}});
   return a.m(p,t)}}}
// what Ruhvy does and says for a like, in every section
export const LIKE={
 hall:['loop','You like it here? I live here.'],board:['loop','I drew these myself. Almost.'],about:['coffee','Now you know what my name means too.'],updates:['flash','Smile. You are the news today.'],enquire:['ding','The front desk says thank you.'],products:['flip','Early fan. I will remember you.'],people:['bow','I will tell them. They will blush.'],
 tech:['glasses','Now I look like a programmer.'],tech1:['glasses','Good plan. I checked it twice.'],tech2:['flip','It works on my machine.'],tech3:['dizzy','I tested it by falling on it.'],tech4:['glasses','That button moved by one pixel. Perfect.'],tech5:['bow','Task done. Moving myself to Done.'],tech6:['glasses','The numbers say you have good taste.'],tech7:['loop','You found us. So it works.'],
 media:['flash','That is my good side.'],media1:['sing','Now everybody will hear about it.'],media2:['flash','More teal. Always more teal.'],media3:['flash','And cut. Beautiful.'],media4:['sing','I have one follower. It is you.'],media5:['bow','The script says: bow now.'],
 holdings:['bow','I wore a tie for this.'],holdings1:['tower','Best view in the city.'],holdings2:['bow','The board agrees. I am the board.'],holdings3:['bow','Deal. Shall we shake propellers?'],holdings4:['glasses','I keep all my savings in batteries.'],
 security:['guard','Halt. Oh, it is you. Welcome.'],security1:['guard','Your secrets are safe. I forget everything.'],security2:['guard','You read the terms? You are the first.'],security3:['guard','Nothing gets past me.']};
// one small thing to play with, in some sections
export const PLAY={enquire:['Ring the bell','ding','Coming, coming. I was in the kitchen.'],about:['Give Ruhvy coffee','coffee','One more cup? I feel fine. I feel fast.'],media4:['Try the microphone','sing','Test, test. La la la.'],media3:['Say "Action"','flash','Was that the take? I blinked.'],holdings1:['Fly to the tower','tower','I am the king of this very small city.'],tech3:['Test Ruhvy','dizzy','Result: I am fine. Who are you?'],tech5:['Finish a task','flip','Done. That felt good.'],security1:['Guess the password','guard','No. And please do not try "1234".'],products:['Peek behind the screen','no','Not yet. It is a surprise.']};
export const TRICKS=[['flip','Ta-da.'],['sing','La la la. I take requests.'],['dizzy','I meant to do that.'],['loop','Again? Again.'],['coffee','Too much coffee.'],['flash','Cheese.']];
