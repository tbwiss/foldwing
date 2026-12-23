// Ancient Egypt: down the avenue into the tomb, through the pyramid, over the Nile, out to the temple of the sun
// Placement is (s along the course, x across, y up). Helpers such as box, put, roam and lineAt are in ../game.js
COURSES.push({theme:'time',id:'egypt',n:'Ancient Egypt',wind:'glide',save:'best6',len:1810,pace:1.03,chip:'#f2c879',build:buildEgypt,tubeColor:'#3d7fb8',
  tubes:[[256,346,4.2,3.4],[530,614,2.6,3.4],[1294,1390,1.8,3.4],[1582,1666,1.8,16.4]],
  bends:[[70,150,55],[170,250,-60],[350,430,60],[455,540,-65],[575,655,65],[715,795,-60],[825,905,65],[925,995,-60],[1040,1130,70],[1160,1250,-70],[1280,1360,65],[1440,1530,-70],[1555,1640,70],[1665,1750,-65]],
  rooms:[
   {n:'The avenue',a:-40,b:331,fog:'#a5e0ea',open:1,far:420},
   {n:'The tomb',a:331,b:700,fog:'#b9803f',wall:'#e0b266',floor:'#c99a4f',ceil:'#2c3f7a'},
   {n:'The pyramid',a:700,b:1000,fog:'#7d5a3c',wall:'#b98a4f',floor:'#a5783f',ceil:'#8a6236'},
   {n:'The Nile',a:1000,b:1420,fog:'#c4ecda',open:1,far:400},
   {n:'The temple of the sun',a:1420,b:1970,fog:'#fbb870',open:1,far:420}],
  hoops:[[40,0,8],[80,4,10],[120,5,6],[160,-4,8],[200,-5,12],[240,3,7],[280,4,10],[328,0,8],[370,-3,11],[410,4,6],[446,0,9],[486,-4,12],[526,4,8],[566,3,9],[606,-4,6],[646,-3,12],[694,0,8],[735,-4,6],[770,4,12],[805,3,6],[840,-4,11],[880,-4,6],[920,4,10],[960,2,14],[998,0,9],[1040,-5,8],[1080,-5,12],[1120,4,7],[1160,5,10],[1200,0,14],[1240,-5,8],[1280,-4,6],[1320,4,9],[1360,5,13],[1392,-2,9],[1424,0,8],[1464,5,8],[1504,5,12],[1544,-4,8],[1584,-5,13],[1624,2,7],[1664,5,10],[1704,-3,13],[1744,-5,8],[1776,0,10],[1800,0,9]]});

function buildEgypt(){
  const ST='#e6b768',BL='#3d7fb8',GO='#ffc93c',RD='#e4483b',GR='#4b9a63',NV='#3a3358';
  const pyr=(s,x,r,h)=>{for(let i=0;i<9;i++)put(new THREE.CylinderGeometry(r*(1-(i+1)/9.6),r*(1-i/9.6),h/9,4,1),i%2?'#e8b45c':'#dfa64f',s,x,h/9*(i+.5),[0,.785,0]);put(cone(r*.1,h*.12,4),'#fff0a0',s,x,h*1.02,[0,.785,0])};
  const jackal=(s,d,x=d*11.5)=>{const c=NV,g=GO;box(s-3.4,s+3.4,x-2.4,x+2.4,0,2.6,'#e2b566');box(s-3.5,s+3.5,x-2.5,x+2.5,2.2,2.7,BL);put(ball(1.7,10),c,s+.8,x,4.6,[-.5,0,0],[.95,1,1.7]);for(const e of[-.8,.8])limb([[s-1.2,x+e,6],[s-2,x+e,2.9]],.55,.45,c);limb([[s-.6,x,5.6],[s-1.2,x,8.8]],1.3,.9,c);put(tor(1.05,.28),g,s-1,x,7.4,[1.4,0,0]);put(ball(1.1,9),c,s-1.4,x,9.6);put(cone(.62,2.4,6),c,s-3,x,9.4,[-Math.PI/2-.1,0,0]);for(const e of[-1,1]){put(cone(.42,2.1,4),c,s-1,x+e*.6,11.2);put(cone(.22,1.3,4),g,s-1.12,x+e*.6,11.1);glowing(()=>put(ball(.17,6),'#ffd84f',s-2.2,x+e*.55,9.9))}solid(s-3,s+3,x-2.3,x+2.3,0,11.5)};
  const palmy=(s,x,h)=>{limb([[s,x,0],[s,x+.6,h*.5],[s,x+1.6,h]],.6,.4,'#a8743f');spokes(8,6,1.95,.9,['#3f9a5b','#57b06a'],s,x+1.6,h,rnd()*3)};
  const obelisk=(s,x,h=24,c='#e9a77c')=>{put(new THREE.CylinderGeometry(1.1,1.7,h,4,1),c,s,x,h/2,[0,.785,0]);put(cone(1.15,2.6,4),'#ffd84f',s,x,h+1.2,[0,.785,0]);for(let y=3;y<h-2;y+=2.4)box(s-1.35,s-1.1,x-.5,x+.5,y,y+1.1,'#a85f43');solid(s-1.2,s+1.2,x-1.3,x+1.3,0,Math.min(H,h+1.5))};
  // a whirl of sand that wanders beside the line
  const whirl=(s,d,ph)=>{const lx=lineAt(s)[0];roam(g=>{for(let i=0;i<9;i++){const r=.7+i*.42;part(g,cyl(r,1.7,r+.5,9),i%2?'#fff0c4':'#f3d596',Math.sin(i*1.1)*.5,-9+i*2.3,Math.cos(i*1.1)*.5)}},s,1.7,1.9,10,t=>[clamp(lx+d*(8.2+3.4*Math.sin(t*1.1+ph)),-12,12),10],(t,g)=>{g.rotation.y=-t*5})};

  // The avenue
  groundStrip(-40,331,'#f6d48b','#efc472',0,.015);for(let s=-40;s<326;s+=8)box(s,s+7.6,-5,5,0,.12,'#e2b566',false,.02);
  pyr(250,-95,46,58);pyr(330,105,56,72);pyr(90,90,40,50);
  for(let s=40;s<310;s+=30)for(const d of[-1,1])jackal(s,d);for(let s=20;s<300;s+=16)for(const d of[-1,1])palmy(s+rr(-3,3),d*rr(19,34),rr(9,14));
  for(const[s,o]of[[96,-6],[140,-5.5],[182,6],[222,5.5],[262,-6]])obelisk(s,lineAt(s)[0]+o,rr(15,22));
  whirl(112,-1,0);whirl(172,1,2);whirl(206,1,1);whirl(250,-1,3);whirl(292,-1,0);AIR.push([188,-5,0,4]);
  // painted temple front
  const paint=(s,d)=>{const x=d*13.6;box(s-.8,s-.3,x-1.4,x+1.4,6,13,'#ffffff');box(s-.8,s-.3,x-1.8,x+1.8,13,18,'#b5653f');put(ball(1.5,10),'#b5653f',s-.4,x,20,[0,0,0],[1,1,.2]);box(s-.9,s-.4,x-1.9,x+1.9,20.4,22,BL);box(s-1,s-.5,x-1.8,x+1.8,16.6,17.6,GO);box(s-.9,s-.4,x-d*4.2-.3,x-d*4.2+.3,6,21,GO)};
  const front=s=>{for(const d of[-1,1]){box(s,s+10,Math.min(d*7.5,d*34),Math.max(d*7.5,d*34),0,30,ST);box(s-.6,s+10.4,Math.min(d*7,d*35),Math.max(d*7,d*35),30,32.4,BL);box(s-.4,s,Math.min(d*9.4,d*18),Math.max(d*9.4,d*18),4,25,'#f3d08c');solid(s,s+10,d>0?7.5:-W,d>0?W:-7.5,0,H);paint(s,d)}
    box(s,s+10,-7.5,7.5,17,26,ST);solid(s,s+10,-7.5,7.5,17,H);box(s-.6,s+10,-8,8,26,28,BL);put(ball(2.2,14),GO,s-.6,0,22,[0,0,0],[1,1,.2]);for(const d of[-1,1])for(let i=0;i<4;i++)box(s-.9,s-.4,d>0?2.4+i*.2:-7.2+i*.6,d>0?7.2-i*.6:-2.4-i*.2,23-i*.9,23.7-i*.9,[RD,BL,GO,GR][i])};
  front(326);

  // The tomb
  hall({...ROOMS[1],a:336});glowing(()=>{for(let i=0;i<130;i++)put(cone(.22,.1,5),'#ffe27a',rr(338,698),rr(-12,12),19.85)});
  const wl=(d,a,b,y,Y,c)=>box(a,b,d>0?W-.18:-W,d>0?W:-W+.18,y,Y,c);
  for(const d of[-1,1]){wl(d,338,698,2,3,BL);wl(d,338,698,16.4,17.6,BL);wl(d,338,698,17.6,18.2,RD);
    for(let s=342;s<696;s+=3.6)for(let y=4.4;y<15.6;y+=2.8){const c=pick(['#b5653f',BL,NV,GR,'#d9a03c']),k=rnd();if(k<.3)wl(d,s,s+1.6,y,y+.5,c),wl(d,s+.5,s+1,y,y+1.8,c);else if(k<.55)put(ball(.75,7),c,s+.8,d*(W-.12),y+.9,[0,0,0],[.12,1,1]);else if(k<.8)wl(d,s,s+1.8,y+.2,y+1.6,c),wl(d,s+.4,s+1.3,y+.6,y+1.2,'#f1cf8c');else for(let i=0;i<3;i++)wl(d,s,s+1.8,y+i*.65,y+i*.65+.32,c)}}
  const column=(s,x)=>{put(cyl(1.5,.9,1.5,12),'#e2b566',s,x,.45);put(cyl(1.25,14,1.1,12),'#efc983',s,x,7.5);for(const[y,c]of[[3,BL],[4,RD],[11.6,GR],[12.6,GO]])put(cyl(1.32,.55,1.32,12),c,s,x,y);put(cyl(1.1,3.6,2.5,10),GR,s,x,16);put(cyl(2.55,.5,2.55,10),GO,s,x,18);box(s-2,s+2,x-2,x+2,18.2,H,'#e2b566');solid(s-1.3,s+1.3,x-1.4,x+1.4,0,H)};
  for(let s=352;s<690;s+=24)for(const d of[-1,1]){if([446,566,646].some(q=>Math.abs(q-s)<7))continue;column(s,d*9.8);glowing(()=>put(cone(.62,2,6),'#ffb13c',s-1.9,d*8,9.4));put(cyl(.9,.8,.5),'#8a5a34',s-1.9,d*8,8)}
  for(const[s,o]of[[390,6],[428,7.4],[468,5.6],[506,5.6],[546,-5.4],[588,-5.6],[626,8]])column(s,lineAt(s)[0]+o);
  // stone doors that close, but never quite
  const door=(g,d)=>{part(g,cube(14,20,3),'#cf9e55',0,0);part(g,cube(11.6,16,3.3),'#b98842',d*.4,0);part(g,tor(1.9,.35),GO,-d*3.4,0,-1.8);for(const y of[-5,5])part(g,ball(1,8),BL,-d*3.4,y,-1.6).scale.set(1,1,.4);part(g,cube(.7,20,3.4),GO,-d*6.7,0)};
  for(const[s,ph]of[[446,0],[566,2],[646,4]]){slideGate(door,s,lineAt(s)[0],4.2,9,1.5,ph);glowing(()=>box(s-2.2,s-1.9,-12,12,19.2,19.7,'#ffb13c'))}
  const coffin=(s,x)=>{box(s-3.4,s+3.4,x-1.8,x+1.8,0,1.6,'#2c3f7a');put(ball(1.7,12),GO,s,x,2.2,[0,0,0],[1,.7,2]);put(ball(1.1,10),'#ffd97a',s-2.6,x,3);for(const e of[-1.2,0,1.2])put(tor(1.6,.2),BL,s+e,x,2.2,[0,0,0],[1.05,.75,1]);solid(s-3.4,s+3.4,x-1.8,x+1.8,0,3.6)};
  for(const[s,x]of[[402,-4],[500,4.5],[536,-6],[676,-6],[676,6]])coffin(s,x);
  // sand pouring from the ceiling, on and off
  const pour=(s,o,ph)=>{const x=lineAt(s)[0]+o,on=t=>Math.sin(t*1.7+ph)>-.35;roam(g=>{part(g,cyl(1.1,20,.7,9),'#ffe0a0',0,0,0,0,0,0,true);part(g,cone(2.6,2.4,10),'#f3cf86',0,-9,0)},s,1,1.1,10,t=>[x,10,on(t)?0:-999]);box(s-1.6,s+1.6,x-1.6,x+1.6,19.7,20,NV)};
  pour(380,6,0);pour(420,-5,2);pour(478,5.6,1);pour(518,-6,3);pour(600,-7,0);pour(618,-6,2);pour(666,5.4,1);

  // The pyramid: narrow stone passages, rolling stones, blocks that rise and fall
  const BR=['#c4935a','#b98a4f','#ae7f46'];
  hall(ROOMS[2]);holeWall(698,702,0,7.5,0,17,ST,BL);holeWall(998,1002,0,7.5,0,17,ST,GO,60,0,40);
  for(let s=704;s<996;s+=6)for(const d of[-1,1])for(let y=0;y<H;y+=4)if(rnd()<.7){const t=rr(.2,1.1);box(s,s+5.7,d>0?W-t:-W,d>0?W:-W+t,y,y+3.7,pick(BR),false,.03)}
  for(let s=708;s<996;s+=22)for(const d of[-1,1]){put(cyl(.9,.8,.5),'#6d4530',s,d*11.4,9);glowing(()=>put(cone(.7,2.2,6),'#ffb13c',s,d*11.4,10.5));}
  for(const[i,h]of[[735,-4,6],[770,4,12],[840,-4,11],[920,4,10],[960,2,14]].entries()){const[s,x,y]=h;holeWall(s-1.6,s+1.6,x,s==920?5.4:4.6,Math.max(0,y-4.6),Math.min(H,y+4.6),BR[i%3],GO);glowing(()=>{for(const d of[-1,1])put(ball(.45,7),'#6dfff0',s-2.1,x+d*(s==920?5.8:5),y)})}
  const block=(s,o,ph)=>{const x=lineAt(s)[0]+o;roam(g=>{part(g,cube(5.4,12,5),'#d9a65c',0,0);part(g,cube(5.6,.8,5.2),BL,0,-5);part(g,ball(1.6,10),RD,0,0,-2.5).scale.set(1,1,.2);for(const d of[-1,1])part(g,cyl(.2,20),'#6d4530',d*2,14)},s,2.6,2.7,6,t=>[x,14+5.6*Math.sin(t*1.6+ph)])};
  block(752,-6.8,0);block(788,-6.8,2);block(822,6.8,1);block(860,7,3);block(900,-6.6,0);block(940,-6.8,2);block(980,7,1);
  const roller=(s,x,ph)=>roam(g=>{part(g,new THREE.IcosahedronGeometry(3.3,1),'#a59a8c',0,0);for(let i=0;i<4;i++)part(g,tor(3.2,.12),'#7d7468',0,0,0,i*.8,i)},s,2.9,2.9,2.9,t=>[x,3.4,34-((t*13+ph)%68)],(t,g)=>{g.rotation.x=t*4});
  roller(790,-7,0);roller(880,5.6,30);roller(900,8.6,55);AIR.push([942,3,0,3.6]);

  // The Nile
  for(let s=1000;s<1420;s+=12){box(s,s+12,-46,46,-1,0,'#4fb8c4',false,.012);for(const d of[-1,1])box(s,s+12,d>0?30:-60,d>0?60:-30,-1,1.2,'#f0cd84')}
  for(let s=1006;s<1416;s+=9)for(const d of[-1,1]){for(let i=0;i<5;i++){const x=d*rr(14,19),h=rr(4,8),q=s+rr(-4,4);put(cyl(.13,h,.1,4),'#4b9a63',q,x,h/2);spokes(5,1.6,1.1,.16,'#7fc47a',q,x,h)}if(rnd()<.6)palmy(s,d*rr(31,42),rr(9,15))}
  const boat=(s,x,ph,c,amp=0)=>roam(g=>{part(g,ball(2.2,10),'#a8643a',0,.4).scale.set(1,.55,3);part(g,cube(3.6,.3,9),'#d99a5a',0,1.2);for(const z of[-1,1])part(g,cone(.7,3.4,6),'#a8643a',0,2,z*6.4,z*.8);part(g,cyl(.18,15),'#6d4530',0,8,-.5);const m=part(g,new THREE.BufferGeometry(),c,0,0,-.6);m.geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,16,0,-1,2.6,0,6.4,4,0],3));part(g,cube(1.2,1.2,2),'#fff4dc',0,2,3)},s,4,3,8,t=>[x+Math.sin(t*.6+ph)*amp,8],(t,g)=>{g.position.y=Math.sin(t*1.7+ph)*.2;g.rotation.z=Math.sin(t*1.1+ph)*.05});
  for(const[s,o,c,a]of[[1056,8,'#fff4dc',1.5],[1092,7.5,'#ff9a6a',1.5],[1140,-7.8,'#fff4dc',1.6],[1222,8,'#8fd0ff',1.5],[1256,8,'#fff4dc',1.8],[1340,-13,'#ff9a6a',1.6],[1378,-8.5,'#fff4dc',1.4]])boat(s,lineAt(s)[0]+o,s,c,a);
  // crocodiles that leap out of the water
  const croc=(s,o,ph)=>{const x=lineAt(s)[0]+o;roam(g=>{const c='#5a8a4a';part(g,cyl(1.3,8,1,7),c,0,-5);for(const[z,r]of[[-1.1,-.35],[1.1,.35]]){part(g,cube(2,5,.8),c,0,1.4,z,r);for(let i=0;i<4;i++)for(const d of[-1,1])part(g,cone(.18,.7,4),'#ffffff',d*.7,.4+i*1.1,z*.55+z*i*.32,z>0?-1.57:1.57)}for(const d of[-1,1])part(g,ball(.45,7),'#ffc93c',d*.8,-1.2,-1.4,0,0,0,true)},s,1.4,1.3,5,t=>[x,-6+11*Math.max(0,Math.sin(t*1.7+ph))],(t,g)=>{g.position.y+=1});for(let i=0;i<2;i++)put(tor(2+i*1.2,.12),'#dff6f7',s,x,.1,X90)};
  croc(1072,5,0);croc(1108,-5,1.6);croc(1176,5.4,3);croc(1250,5.4,1);croc(1290,-5.4,2);croc(1306,6,4);croc(1398,5.4,0);
  for(const[s,x]of[[1024,8.5],[1130,-9],[1268,3.5],[1346,-10]]){put(ball(3,9),'#8d7f8f',s,x,.4,[0,0,0],[1,.6,1.5]);put(ball(1.8,8),'#9d8f9f',s-4.6,x,1,[0,0,0],[1,.8,1.2]);for(const d of[-1,1])put(ball(.35,6),NV,s-5.4,x+d*.8,2.2)}
  // the great sphinx on the bank, looking up the river
  roam(g=>{const c='#dfa64f',c2='#e8b45c';part(g,cube(28,2,56),'#f0cd84',0,1,-8);part(g,cube(15,12,32),c,0,8,-14);part(g,ball(9,10),c,0,8,-27).scale.set(.85,1,.8);
    for(const d of[-1,1]){part(g,cube(4.4,4,20),c,d*6.2,4,9);part(g,ball(2.5,9),c2,d*6.2,4.2,18);part(g,ball(.95,8),'#fff4dc',d*2,24.6,7.6).scale.set(1.3,.8,.5);part(g,ball(.5,7),NV,d*2,24.6,8.1)}
    part(g,cyl(7,13,5.4,8),c,0,14,1);part(g,ball(5.4,12),c2,0,23.4,3).scale.set(.95,1.1,1);for(let i=0;i<9;i++)part(g,cube(17.4-Math.abs(i-2)*1.5,1.75,6),i%2?GO:BL,0,16+i*1.75,-.4);
    part(g,cube(1.3,2.4,1.4),c,0,22.6,8.4);part(g,cube(3,.6,.8),'#a85f43',0,20.4,7.9);part(g,cube(1.3,4,1.3),BL,0,16.6,7.6)},1222,0,0,0,()=>[31,0]);
  AIR.push([1184,3,0,4]);AIR.push([1344,4.6,0,3.8]);
  const ibis=(s,ph)=>{const[lx,ly]=lineAt(s);const w=[],g=roam(g=>{part(g,ball(.7,7),'#ffffff',0,0).scale.set(.8,.8,1.6);part(g,cyl(.16,1.6,.14,5),NV,0,.4,-1.5,-1);part(g,ball(.4,6),NV,0,.8,-2.1);part(g,cone(.12,1.6,5),NV,0,.4,-2.9,-2)},s,1,2.6,.7,t=>[lx+Math.sin(t*.9+ph)*8.5,ly+4.8+Math.sin(t*1.8)*.6],(t,g)=>{w.forEach((m,i)=>m.rotation.z=(i?1:-1)*Math.sin(t*7+ph)*.5)});for(const d of[-1,1]){const m=new THREE.Mesh(new THREE.BufferGeometry(),mat('#fff4dc'));m.geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,.1,-.7,d*3.6,.5,.2,0,.1,.8],3));m.geometry.computeVertexNormals();g.add(m);w.push(m)}};
  ibis(1100,0);ibis(1150,2);ibis(1280,1);ibis(1370,3);

  // The temple of the sun
  groundStrip(1420,1970,'#f3b96a','#e8a457',0,.015);for(let s=1420;s<1960;s+=8)box(s,s+7.6,-6,6,0,.12,'#d99a55',false,.02);front(1420);
  pyr(1560,100,50,64);pyr(1700,-100,56,70);
  for(let s=1448;s<1800;s+=18)for(const d of[-1,1])if(rnd()<.8)palmy(s,d*rr(26,40),rr(9,14));
  // seated kings
  const king=(s,d)=>{const x=d*17.5,k='#d98f52';box(s-3,s+5,x-4,x+4,0,7,'#c97f45');box(s-3,s+1,x-3.4,x+3.4,7,9,k);for(const e of[-1,1]){box(s-4.6,s-2.4,x+e*1.9-1.2,x+e*1.9+1.2,0,8.6,k);box(s-3.4,s,x+e*3.4-.8,x+e*3.4+.8,9,15,k)}box(s-1,s+3,x-3.2,x+3.2,9,17,k);put(ball(2.3,10),k,s,x,19.4);box(s-1.4,s+2.4,x-3,x+3,17.4,21.6,BL);box(s-2.2,s-1.2,x-1.5,x+1.5,17.8,21,k);box(s-1.8,s+2.6,x-2.4,x+2.4,21.4,23.4,GO);box(s-2.6,s-2,x-.4,x+.4,15.6,18,GO)};
  for(let s=1450;s<1800;s+=52){king(s,1);king(s+20,-1)}
  for(const[s,o]of[[1444,-6],[1484,-6],[1524,-7],[1564,6],[1610,7],[1644,-6],[1684,6.4],[1724,6],[1760,6]])obelisk(s,lineAt(s)[0]+o,rr(16,24),pick(['#e9a77c','#d98f72']));
  holeWall(1541,1546,-4,4.6,0,13,ST,BL,34,0,17);holeWall(1702,1707,-3,4.6,8.2,17.8,ST,RD,34,0,24);
  for(const s of[1541,1702])for(let x=-30;x<30;x+=6)box(s-.3,s,x,x+3,14.2,15.8,pick([BL,RD,GR,GO]));
  // stone blocks on ropes
  const crane=(s,o,ph)=>{const x=lineAt(s)[0]+o,L=14;swing(s,x,ph,.32,L,2.5,1.9,(g,l)=>{part(g,cube(5,3.6,5),'#dfa64f',0,-l);part(g,cube(5.2,.6,5.2),'#6d4530',0,-l)},25);for(const d of[-1,1])box(s-.4,s+.4,d*16-.4,d*16+.4,0,26,'#8a5a34');box(s-.4,s+.4,-16,16,25,26,'#8a5a34')};
  crane(1476,-8.6,0);crane(1516,8.6,2);crane(1596,8.4,1);crane(1652,-8.8,3);crane(1734,8.6,0);
  whirl(1494,-1,0);whirl(1560,1,1);whirl(1676,-1,0);whirl(1716,1,3);whirl(1768,1,1);
  for(const s of[1576,1690]){const x=lineAt(s)[0];AIR.push([s,x,0,3.8]);put(cyl(2.4,.8,2.8),'#8a5a34',s,x,.4);glowing(()=>put(cone(1.4,2.4,7),'#ffb13c',s,x,2))}
  {const s=LEN+110;put(ball(26,24),'#ffe27a',s,0,34,[0,0,0],[1,1,.2]);glowing(()=>put(ball(24,24),'#fff0a8',s-3,0,34,[0,0,0],[1,1,.2]));for(let i=0;i<7;i++)box(s-20+i*4,s+30-i*3,-40+i*5,40-i*5,i*1.2,i*1.2+1.2,i%2?ST:'#dfa64f')}
  finishArch(0);
}
