// Dinosaur hall: old bones wake up at night. Entrance hall, skeletons, butterflies, the deep sea and the ice age
// Placement is (s along the course, x across, y up). Helpers are in ../game.js, museum pieces in museum-parts.js
COURSES.push({theme:'museum',id:'bones',n:'Dinosaur hall',wind:'flutter',save:'best9',len:1750,pace:1.04,view:30,chip:'#3f7d8c',build:buildBones,mid:s=>museum.mid(s),tubeColor:'#fff1d8',
  tubes:[[234,326,4.2,8.4],[862,954,1.8,15.4],[1226,1318,3.4,4.4]],
  bends:[[58,144,62],[230,316,-70],[344,430,64],[487,573,-59],[630,716,70],[744,830,-58],[862,948,67],[980,1066,-68],[1094,1180,69],[1237,1323,-60],[1380,1466,62],[1494,1580,-66],[1630,1716,61]],
  rooms:[
   {n:'The entrance hall',a:-40,b:330,fog:'#31596e',wall:'#3f7585',floor:'#cfd8d2',ceil:'#2b4d60'},
   {n:'The skeleton hall',a:330,b:730,fog:'#5a4256',wall:'#7d5a6a',floor:'#b99a86',ceil:'#4a3650'},
   {n:'The butterfly room',a:730,b:1080,fog:'#2f5f55',wall:'#3f7d68',floor:'#5f9a6a',ceil:'#24463f'},
   {n:'The deep sea',a:1080,b:1480,fog:'#1f4f86',wall:'#2a63a0',floor:'#d9c794',ceil:'#173f73'},
   {n:'The ice age',a:1480,b:1910,fog:'#7fa6cc',wall:'#9cc0de',floor:'#eef6fc',ceil:'#6a90bc',snow:1}],
  hoops:[[40,0,8],[81,-4.5,11],[123,-4.5,7],[164,4.5,13],[206,-4,8],[247,4,14],[289,-3.5,8],[330,0,9],[370,-4.5,6],[410,5,10],[450,5,13],[490,-5.5,8],[530,-3.5,13],[570,4,10],[610,-5,14],[650,-4.5,11],[690,5,6],[730,0,9],[769,5.5,14],[808,-5.5,9],[847,-5.5,13],[886,5,7],[924,-3.5,10],[963,4.5,7],[1002,-4.5,12],[1041,-4,9],[1080,0,9],[1120,5.5,6],[1160,-4.5,9],[1200,-4,6],[1240,5.5,11],[1280,-5.5,14],[1320,5,10],[1360,-5,14],[1400,4,11],[1440,-4.5,8],[1480,0,9],[1519,5,13],[1557,-5.5,10],[1596,-3.5,6],[1634,5.5,11],[1673,-4.5,8],[1711,4,11],[1738,0,9]]});

function buildBones(){
  museum.scout();
  const BONE='#fff1d8',BD='#e2cda6',GOLD='#e0b040',M=museum;
  // The entrance hall
  M.room(ROOMS[0],'#e8dcc0','#ffd98a','#aebfbe');for(let s=-20;s<320;s+=40)for(const d of[-1,1])M.window(s,d);M.rope(20,326);
  const pillar=(s,x,c='#f2ead8')=>{put(cyl(1.7,1.4,1.7,12),'#d8cbb0',s,x,.7);put(cyl(1.25,16,1.1,12),c,s,x,9);for(const y of[16.4,17.4])put(cyl(1.3,.7,1.8,12),'#d8cbb0',s,x,y);box(s-2,s+2,x-2,x+2,17.8,H,'#d8cbb0');solid(s-1.2,s+1.2,x-1.35,x+1.35,0,H)};
  const banner=(s,x,ph,c)=>swing(s,x,ph,.22,4,.4,1,(g,L)=>{part(g,cube(5,.35,.35),GOLD,0,-L);part(g,cube(4.4,6,.15),c,0,-L-3.1);part(g,tor(1.1,.3,5),BONE,0,-L-3,-.15);part(g,ball(.4,7),BONE,0,-L-3,-.15)});
  M.each(40,330,e=>{pillar(e.s(.4),e.x(.4,6.4));if(e.n%2)banner(e.s(.7),e.lx(.7),e.n,e.n%4==1?'#c23a4a':'#2f4378');
    if(e.n%3==1){const s=e.s(.75),x=e.x(.75,6.6);M.plinth(s,x,1.9,2.6);put(tor(1.7,.62,5.4),'#c98a5a',s,x,5,[0,.4,0]);put(tor(.75,.5,5),'#e0a878',s,x,5,[0,.4,1]);solid(s-1.2,s+1.2,x-2.2,x+2.2,2.6,7.2)}});
  M.guard(144,1,0);M.guard(228,-1,2);M.guard(310,1,1);
  {const s=20;for(const d of[-1,1]){box(s-6,s+6,d*8.4-1.2,d*8.4+1.2,0,3.4,'#8a5a3c');box(s-6.3,s+6.3,d*8.4-1.5,d*8.4+1.5,3.4,3.8,GOLD);solid(s-6,s+6,d*8.4-1.5,d*8.4+1.5,0,4)}}
  // a globe that rolls across the hall
  const globe=(s,ph)=>roam(g=>{part(g,ball(2.6,12),'#4f9ac9',0,0);for(const[x,y,z,r]of[[1.5,1,1.6,1.2],[-1.6,.6,1.4,1],[0,-1.4,-1.9,1.1],[.6,1.9,-1.2,.9]])part(g,ball(r,7),'#6fb867',x,y,z).scale.setScalar(.9);part(g,tor(2.75,.14),GOLD,0,0)},s,2.2,2.3,2.4,t=>[Math.sin(t*.7+ph)*9,2.7],(t,g)=>{g.rotation.z=-Math.sin(t*.7+ph)*3.4});
  globe(184,0);globe(268,2);
  M.gate(330,'#7d5a6a','#e8dcc0');

  // The skeleton hall
  M.room(ROOMS[1],'#4f3a4c','#ffc98a','#a5846f');for(let s=346;s<720;s+=40)for(const d of[-1,1])M.window(s,d,'#3d3f86');
  const ribs=(s0,n,r=7,hard=true)=>{for(let i=0;i<n;i++){const s=s0+i*5.4,[x]=M.mid(s),y=3,k=r+Math.sin(i/(n-1)*3.14)*1.4;put(tor(k,.48,Math.PI),BONE,s,x,y,[0,0,0],[1,1.12,1]);for(const d of[-1,1]){put(cyl(.5,3,.5,7),BONE,s,x+d*k,1.4);solid(s-.5,s+.5,x+d*k-.6,x+d*k+.6,0,7)}put(ball(1.1,7),BONE,s,x,y+k*1.13);put(cone(.6,1.8,5),BD,s,x,y+k*1.13+1.2);solid(s-.6,s+.6,x-2,x+2,y+k*1.13-.7,H)}};
  // a skull whose jaws snap out of the dark
  const skull=(s,d,ph)=>roam(g=>{part(g,cube(5.6,2.4,3.4),BONE,-d*.6,1.2);part(g,ball(2,8),BONE,d*2.4,1.6).scale.set(1,.9,1);part(g,cube(5,.9,3),BD,-d*.6,-2,0,0,0,d*.24);for(let i=0;i<5;i++)for(const z of[-1.4,1.4]){part(g,cone(.28,1,4),'#ffffff',-d*(3-i),-.4,z,Math.PI);part(g,cone(.24,.9,4),'#ffffff',-d*(2.4-i),-1.1,z)}for(const z of[-1.75,1.75]){part(g,ball(.7,7),'#3a2a3c',d*1.2,1.7,z);part(g,ball(.3,6),'#6dfff0',d*1.1,1.7,z*1.22,0,0,0,true)}for(let i=0;i<4;i++)part(g,ball(1.2,7),BONE,d*(4.4+i*1.9),1-i*.2)},s,1.9,3.2,2.6,t=>[lerp(d*13.5,clamp(M.edge(s,d)+d*4.8,-13,13),Math.max(0,Math.sin(t*1.5+ph))),M.mid(s)[1]+Math.sin(t*1.5+ph)*.6]);
  // skeleton legs that march on the spot
  const legs=(s,ph)=>{const[l]=M.mid(s);for(const[ds,x,p]of[[-9,-6.8,0],[-9,6.8,3.14],[9,-6.8,3.14],[9,6.8,0]]){const q=lineAt(s+ds)[0];roam(g=>{part(g,cyl(.9,11,.7,7),BONE,0,5);part(g,ball(1.4,8),BONE,0,-.8);part(g,cyl(.7,8,.9,7),BONE,0,-5);part(g,cyl(2,1.2,1.1,7),BD,0,-10);for(let i=-1;i<2;i++)part(g,cone(.5,2.2,5),BONE,i*1.1,-10.4,-1.8,-Math.PI/2)},s+ds,1.5,1.7,10.6,t=>[clamp(q+x,-11.6,11.6),11+5.6*Math.max(0,Math.sin(t*1.9+p+ph))])}
    for(let i=-2;i<3;i++)put(ball(1.5,8),BONE,s+i*4,l,18.8)};
  const flyer=(s,x,ph)=>swing(s,x,ph,.5,6,2.6,1.2,(g,L)=>{part(g,ball(.8,7),BONE,0,-L).scale.set(.8,.8,2);part(g,cone(.35,2.8,5),BD,0,-L+.3,-2.4,-Math.PI/2);for(const d of[-1,1]){part(g,cyl(.18,3.4),BONE,d*1.7,-L+.5,0,0,0,-d*1.2);part(g,cyl(.14,3.6),BONE,d*4.4,-L+.6,.4,0,0,-d*1.8);for(let i=0;i<3;i++)part(g,cyl(.08,2.2),BD,d*(1+i*1.4),-L-.3,1,1.2)}});
  M.each(330,730,e=>{if(e.n%3==0)skull(e.s(.5),e.dir,e.n);if(e.n%3==1)pillar(e.s(.45),e.x(.45,6.2),'#a5846f');if(e.up&&e.ly(.5)<11)flyer(e.s(.62),e.lx(.62),e.n)});
  ribs(356,5);ribs(692,5);legs(446,0);legs(602,1);M.guard(392,-1,1);M.guard(566,1,0);M.spot(654,0,2);
  // the king of the hall, watching from its stand
  {const s=476,x=9.8;roam(g=>{const B=(x0,y0,z0,x1,y1,z1,r,q=r,c=BONE)=>{const d=new THREE.Vector3(x1-x0,y1-y0,z1-z0),m=part(g,cyl(r,d.length(),q,7),c,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());part(g,ball(q*1.25,7),c,x1,y1,z1)};
      part(g,cube(6,1.2,15),'#6b4a3c',0,.6,0);part(g,cube(6.3,.3,15.3),GOLD,0,1.25,0);
      for(const e of[-1,1]){B(e*1.3,8,-1,e*1.8,5.4,1.6,.6,.45);B(e*1.8,5.4,1.6,e*1.7,3,-1.2,.45,.35);B(e*1.7,3,-1.2,e*1.7,1.7,.4,.35,.3);for(const f of[-.7,0,.7])B(e*1.7,1.7,.4,e*1.7+f,1.6,2.4,.24,.12);B(e*1.1,8.6,4,e*1.4,7.2,4.8,.18,.15);B(e*1.4,7.2,4.8,e*1.2,7.4,5.6,.13,.1)}
      const back=[[8.6,-7.6],[8.4,-5.4],[8.3,-3.2],[8.7,-1],[9.4,1],[10.2,2.8],[11.4,4.2],[12.8,5]];for(let i=0;i<back.length;i++){const[y,z]=back[i];part(g,ball(i<2?.45:.7,8),BONE,0,y,z);part(g,cone(.26,1.3,4),BD,0,y+.9,z,-.3);if(i)B(0,back[i-1][0],back[i-1][1],0,y,z,.3)}
      for(let i=0;i<5;i++)for(const e of[-1,1]){const y=8.8+i*.42,z=-.6+i*.95;B(0,y,z,e*1.7,y-.8,z+.2,.17);B(e*1.7,y-.8,z+.2,e*1.4,y-2.5,z+.5,.17);B(e*1.4,y-2.5,z+.5,e*.3,y-3.1,z+.8,.15)}
      part(g,cube(2.2,1.9,2.2),BONE,0,13.8,5.8);part(g,cube(1.7,1.3,2.8),BONE,0,13.5,7.9);part(g,cube(1.8,.5,4),BD,0,11.9,7,.22);
      for(const e of[-1,1]){part(g,ball(.52,8),'#3a2a3c',e*1,14,6.2);part(g,ball(.26,7),'#6dfff0',e*1.18,14,6.5,0,0,0,true);for(let i=0;i<5;i++){part(g,cone(.16,.8,4),'#ffffff',e*.75,12.6,6.8+i*.55,Math.PI);part(g,cone(.13,.6,4),'#ffffff',e*.75,12.4-i*.09,6.4+i*.55)}}},s,0,0,0,()=>[x,0],(t,g)=>{g.rotation.y+=.3+Math.sin(t*.7)*.06});
    solid(s-7,s+7,x-2.6,x+3.2,0,13)}
  M.gate(730,'#3f7d68','#fff1d8');

  // The butterfly room
  M.room(ROOMS[2],'#2f5f4f','#b8ffcf','#6aa878');const LEAF=['#4fb878','#6fd08f','#3a9a68'];
  for(let s=738;s<1074;s+=8)for(const d of[-1,1]){for(let i=0;i<2;i++)put(ball(rr(1.2,2),8),pick(LEAF),s+rr(-2,2),d*rr(11,12.6),rr(.6,2));if(rnd()<.35)spokes(7,rr(3,5),1.1,.8,LEAF,s,d*11.6,rr(5,14),rnd()*3)}
  const bell=(s,x,h,c)=>{limb([[s,x,0],[s+.4,x+.4,h*.5],[s,x,h]],.5,.4,'#4fb878');put(cone(2.6,3.2,8),c,s,x,h+.6,[Math.PI,0,0]);glowing(()=>{put(ball(.9,8),'#fff0a8',s,x,h+1.8);for(let i=0;i<3;i++)put(ball(.2,5),'#fff0a8',s+rr(-1.4,1.4),x+rr(-1.4,1.4),h+3+i*.6)});spokes(4,3,1.2,.8,LEAF,s,x,1);solid(s-.8,s+.8,x-.8,x+.8,0,h);solid(s-2,s+2,x-2.2,x+2.2,h-.8,h+2.4)};
  const WG=[[0,0,-.2],[2,.1,-2.6],[4.4,.1,-1.6],[0,0,-.2],[4.4,.1,-1.6],[3.4,.1,.4],[0,0,.1],[3,.1,.5],[2.4,.1,2.6],[0,0,.1],[2.4,.1,2.6],[.6,.1,1.8]];
  const fly=(s,ph,c,k=4.8)=>{const[lx,ly]=M.mid(s);let beat;const y=M.over(s,k*.55),g=roam(g=>{part(g,ball(.45,7),'#3a2a3c',0,0).scale.set(1,1,3.4);part(g,ball(.5,7),'#3a2a3c',0,.1,-1.7);for(const d of[-1,1]){part(g,cyl(.05,1.4),'#3a2a3c',d*.4,.7,-2.2,-.6,0,-d*.4);part(g,ball(.14,5),'#ffe14d',d*.7,1.3,-2.6,0,0,0,true)}},s,1.4,2.8,.7,t=>[lx+Math.sin(t*.8+ph)*7,clamp(y+Math.sin(t*2+ph)*.8,1.4,18.4)],t=>beat?.(t));beat=M.wings(g,WG,c,t=>.25+.8*Math.sin(t*5+ph))};
  // a spider that lets itself down on its thread
  const spider=(s,x,ph)=>roam(g=>{part(g,cyl(.06,20),'#ffffff',0,10);part(g,ball(1.4,9),'#3a2a3c',0,0).scale.set(1,1.15,1);part(g,ball(.8,8),'#4a364c',0,-1.5);for(const d of[-1,1]){part(g,ball(.2,5),'#ff9fd0',d*.3,-1.7,-.7,0,0,0,true);for(let i=0;i<4;i++){part(g,cyl(.1,2),'#3a2a3c',d*1.5,.6-i*.3,(i-1.5)*.5,0,0,d*(-1.1-i*.1));part(g,cyl(.08,2),'#3a2a3c',d*2.5,-.2-i*.3,(i-1.5)*.7,0,0,d*.3)}}},s,1.2,2.2,1.9,t=>[x,12+5.6*Math.sin(t*1.1+ph)]);
  M.each(730,1080,e=>{bell(e.s(.32),e.x(.32,6.6),e.n%2?6:12,pick(['#ff8fc0','#b78bff','#ff9a5a']));fly(e.s(.55),e.n*1.7,pick(['#ff9a3c','#5fb8ff','#ff7aa2','#ffd84f']),e.up?4.8:-4.8);if(e.n%2)spider(e.s(.78),e.x(.78,6.6),e.n)});
  // a caterpillar arching over the way
  for(const s0 of[828,1022]){const[x]=lineAt(s0);for(let i=0;i<11;i++){const a=i/10*3.14,c=i%2?'#a8d84f':'#6fb83f';put(ball(1.5,9),c,s0+Math.sin(i)*.4,x-Math.cos(a)*8,Math.sin(a)*15.5+1);solid(s0-1.2,s0+1.2,x-Math.cos(a)*8-1.2,x-Math.cos(a)*8+1.2,Math.sin(a)*15.5-.2,Math.sin(a)*15.5+2.2)}put(ball(.4,6),'#23305e',s0-1.4,x-8.4,1.6);put(ball(.4,6),'#23305e',s0-1.4,x-7.6,1.6)}
  M.guard(906,1,0);AIR.push([990,-4.5,0,3.8]);
  M.gate(1080,'#2a63a0','#b8f0ff');

  // The deep sea
  hall(ROOMS[3]);glowing(()=>{for(let s=1084;s<1476;s+=16)for(let i=0;i<3;i++)box(s+i*4,s+i*4+2.4,-10+i*6,-6+i*6,19.8,19.95,'#8fd8ff')});
  const COR=['#ff8a7a','#ffb04f','#d97ac0','#7fd8b4'],coral=(s,x,h,c,hard)=>{limb([[s,x,0],[s+.4,x+.3,h*.5],[s,x,h]],.9,.5,c);for(let i=0;i<5;i++){const a=i*1.3,y=h*(.35+i*.13);limb([[s,x,y],[s+Math.sin(a)*1.6,x+Math.cos(a)*1.8,y+1.4]],.45,.32,c);put(ball(.55,7),c,s+Math.sin(a)*1.6,x+Math.cos(a)*1.8,y+1.6)}if(hard){solid(s-.9,s+.9,x-1,x+1,0,h);solid(s-1.6,s+1.6,x-2,x+2,h*.4,h+.6)}};
  for(let s=1086;s<1476;s+=7)for(const d of[-1,1]){if(rnd()<.6)coral(s,d*rr(11,12.3),rr(2,6),pick(COR));for(let i=0;i<2;i++){const x=d*rr(11,12.6),h=rr(5,13);limb([[s+i*3,x,0],[s+i*3+.6,x-.5,h*.35],[s+i*3-.4,x+.4,h*.7],[s+i*3,x,h]],.32,.12,'#3fae8a')}}
  const jelly=(s,x,ph,c,y0)=>roam(g=>{const m=part(g,new THREE.SphereGeometry(2.2,12,7,0,6.283,0,1.6),c,0,0,0,0,0,0,true);m.scale.y=1.1;part(g,ball(1.1,8),'#ffffff',0,.6,0,0,0,0,true);for(let i=0;i<7;i++)part(g,cyl(.1,4.6,.16,5),c,Math.cos(i*.9)*1.4,-2.2,Math.sin(i*.9)*1.4,Math.sin(i*.9)*.12,0,Math.cos(i*.9)*.12,true)},s,1.7,2,2.6,t=>[x,clamp(y0+Math.sin(t*1.1+ph)*3.4,3.6,17.6)],(t,g)=>{const k=1+.1*Math.sin(t*4+ph);g.scale.set(k,2-k,k)});
  const shark=(s,ph,dy)=>{const[lx,ly]=M.mid(s),y=M.over(s,dy*.62);roam(g=>{part(g,ball(1.5,10),'#8fa6bd',0,0).scale.set(2.7,1,.95);part(g,ball(1.3,9),'#dfe8f0',.4,-.4).scale.set(2.5,.8,.85);part(g,cone(.8,2,4),'#7a90a8',-.3,1.8).scale.z=.3;part(g,cone(.9,2.6,4),'#7a90a8',-4.4,.7,0,0,0,.8).scale.z=.3;part(g,cone(.7,2,4),'#7a90a8',-4.3,-.7,0,0,0,2.2).scale.z=.3;for(const z of[-1.1,1.1])part(g,ball(.24,6),'#23305e',2.7,.4,z);for(let i=0;i<4;i++)part(g,cone(.18,.5,4),'#ffffff',2.4+i*.35,-.7,-.7,Math.PI)},s,1.5,3.4,1.4,t=>[lx+Math.sin(t*.75+ph)*8.5,y+Math.sin(t*1.7)*.5],(t,g)=>{g.scale.x=Math.cos(t*.75+ph)<0?-1:1})};
  M.each(1080,1480,e=>{coral(e.s(.4),e.x(.4,6.6),e.n%2?9:14,COR[e.n%4],true);jelly(e.s(.7),e.x(.7,7),e.n,['#ff9fd8','#8fe8ff','#c9a6ff'][e.n%3],e.ly(.7));if(e.n%2==0)shark(e.s(.55),e.n,e.up?4.8:-4.8)});
  // the blue whale on its wires, with room to pass below
  {const s=1290,c='#4f7fb8';put(ball(5,14),c,s,-1,19.5,[0,0,0],[1.3,.62,4.4]);put(ball(4.7,12),'#cfe2f2',s,-1,18.7,[0,0,0],[1.2,.55,4.2]);for(let i=0;i<9;i++)box(s-20,s+2,-5.4+i*1.1,-5.2+i*1.1,16.2,16.5,'#9fbcd8');for(const d of[-1,1]){put(cone(1.6,8,5),c,s-6,-1+d*8,17.4,[0,0,d*2],[1,1,.35]);put(cone(2,6,5),c,s+23,-1+d*3,19,[0,0,d*1.4],[1,1,.4])}solid(s-18,s+16,-6.4,4.4,16.2,H)}
  // the octopus stretches its arms out of the sand
  const tent=(s,x,ph)=>{roam(g=>{for(let i=0;i<8;i++){part(g,ball(1.5-i*.14,8),'#e0705a',Math.sin(i*.6)*.8,-6+i*1.7);part(g,ball(.4,6),'#ffd0c0',Math.sin(i*.6)*.8,-6+i*1.7,-1.3+i*.12)}},s,1.3,1.4,6.8,t=>[x,-4+8.6*Math.max(0,Math.sin(t*1.2+ph))],(t,g)=>{g.rotation.z=Math.sin(t*1.6+ph)*.08});put(tor(1.9,.5),'#c9b37a',s,x,.1,X90)};
  M.each(1160,1480,e=>{if(e.n%2)tent(e.s(.25),clamp(e.lx(.25)-e.dir*-6.4,-11,11),e.n)});
  for(const s of[1136,1262,1386]){const x=M.mid(s)[0];AIR.push([s,x,0,3.6]);for(let i=0;i<14;i++)glowing(()=>put(ball(rr(.12,.4),6),'#cfF0ff',s+rr(-2,2),x+rr(-2.4,2.4),rr(1,18)))}
  M.gate(1480,'#9cc0de','#ffffff');

  // The ice age
  hall(ROOMS[4]);M.end(ROOMS[4],'#c4dcf0');const ICE=['#dff2ff','#c4e4fa','#b0d8f5'];
  for(let s=1486;s<1900;s+=8)for(const d of[-1,1]){put(ball(rr(2,3.6),7),'#f4faff',s,d*rr(12,14),0,[0,0,0],[1,.8,1]);put(cone(rr(.6,1.3),rr(3,7),6),pick(ICE),s+rr(-3,3),d*rr(10.6,12.6),18,[Math.PI,0,0]);if(rnd()<.35)put(cone(rr(1.4,2.2),rr(5,11),6),pick(ICE),s,d*12.4,4)}
  const berg=(s,x,h)=>{put(cyl(2.3,h,1.3,6),ICE[0],s,x,h/2);put(cyl(1.4,h*.7,.7,5),ICE[1],s-1.4,x+1.3,h*.35);put(cyl(1.3,h*.55,.6,5),ICE[2],s+1.3,x-1.4,h*.27);solid(s-1.6,s+1.6,x-1.9,x+1.9,0,h*.6);solid(s-1.2,s+1.2,x-1.4,x+1.4,0,h)};
  // icicles that drop and grow again
  const drip=(s,x,ph)=>roam(g=>{part(g,cone(1.2,6,7),'#c4ecff',0,0,0,Math.PI);part(g,cone(.6,3.4,6),'#eef9ff',.9,.8,-.3,Math.PI)},s,1,1.1,2.8,t=>{const u=(t/3+ph)%1;return[x,u<.55?17.6-Math.max(0,u-.4)*6*Math.abs(Math.sin(u*60)):Math.max(-3,17-((u-.55)*9)**2*1.6)]});
  // a mammoth that lifts its tusks
  const mammoth=(s,d,ph)=>{const c='#8a5a40',X=v=>d*v;put(ball(5,11),c,s+1,X(17),8.4,[0,0,0],[1.5,1.05,1.1]);put(ball(4,10),'#7a4c36',s+1,X(16),12,[0,0,0],[1.1,.8,1]);for(const e of[13.6,20])for(const z of[-2.4,2.8])put(cyl(1.5,7,1.4,8),'#7a4c36',s+z,X(e),3.5);
    M.arm(g=>{part(g,ball(3.2,10),c,1,0).scale.set(1,1.05,1);part(g,ball(2,8),'#a8714f',.2,2.6);for(let i=0;i<5;i++)part(g,cyl(1-i*.14,2.2,1.1-i*.14,7),c,3.8+i*1.3,-.6-i*.9+i*i*.12,0,0,0,1.0);for(const z of[-1.5,1.5]){part(g,cyl(.42,4.4,.6,7),'#fff6e0',5,-1.4,z,0,0,-1.25);part(g,cone(.42,3.4,7),'#fff6e0',8.2,-1.2,z,0,0,-1.9);part(g,ball(.35,6),'#23305e',3,1,z*1.5)}},s,X(12.6),10,t=>{const a=-.28+.42*Math.sin(t*1.2+ph);return d>0?Math.PI-a:a},[2.2,5.4,8.4],1.5)};
  const cat=(s,d,ph)=>{const y=M.mid(s)[1];roam(g=>{part(g,ball(1.3,9),'#d9a05f',0,0).scale.set(2.1,1,1);part(g,ball(1.1,9),'#e0ad70',2.9,.8);for(const e of[-.6,.6]){part(g,cone(.18,1.5,5),'#ffffff',3.6,-.5,e*.7,Math.PI);part(g,cone(.35,.7,4),'#c98a4a',2.6,1.9,e);part(g,ball(.17,5),'#23305e',3.7,1.1,e*.8)}for(const x of[-1.8,1.6])for(const z of[-.7,.7])part(g,cyl(.3,2,.4,6),'#c98a4a',x+(x>0?.8:-.8),-1.2,z,0,0,x>0?.9:-.9);part(g,cyl(.16,2),'#c98a4a',-3.4,.7,0,0,0,1)},s,1.2,3,1.4,t=>{const u=(t/3.3+ph)%1;return[d*(-17+34*u),clamp(y+5.4-Math.abs(u-.5)**2*52,1.4,18)]},(t,g)=>{g.scale.x=d})};
  M.each(1480,1750,e=>{berg(e.s(.42),e.x(.42,6.4),e.n%2?16:9);if(e.n%2)drip(e.s(.68),e.x(.68,6),e.n*.3);if(e.n%3==1)mammoth(e.s(.62),e.dir,e.n);if(e.n%3==2)cat(e.s(.6),e.dir,e.n*.4)});
  M.spot(1700,0,0);AIR.push([1652,-1,0,3.8]);
  finishArch(0);
}
