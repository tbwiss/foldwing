// Space station: along the docking bridge into the station, through its garden, out among asteroids, past the reactor to a comet
// Placement is (s along the course, x across, y up). Helpers such as box, put, roam and lineAt are in ../game.js
COURSES.push({theme:'time',id:'space',n:'Space station',wind:'howl',save:'best8',len:2120,pace:1.05,chip:'#5a4a9c',build:buildSpace,tubeColor:'#dfe8ff',
  tubes:[[230,326,.2,3.4],[502,574,-3,14.4],[986,1082,.2,3.4],[1562,1658,-8.6,13.4]],
  bends:[[120,205,-60],[228,290,45],[320,400,70],[420,500,-70],[520,600,70],[612,682,-55],[715,800,75],[820,900,-70],[915,985,60],[1015,1100,-75],[1120,1210,75],[1230,1320,-75],[1335,1405,60],[1440,1520,-75],[1540,1620,75],[1640,1725,-70],[1750,1840,75],[1860,1950,-80],[1970,2050,70]],
  rooms:[
   {n:'The docking bridge',a:-40,b:303,fog:'#241a52',open:1,deep:-5,far:420},
   {n:'The laser deck',a:303,b:700,fog:'#9fb0d0',wall:'#eef2f9',floor:'#b9c3d8',ceil:'#dfe5f1'},
   {n:'The star garden',a:700,b:1000,fog:'#7fc9b0',wall:'#d6efe4',floor:'#6fbf8a',ceil:'#241a52'},
   {n:'The asteroid belt',a:1000,b:1420,fog:'#2a1c58',open:1,deep:-60,far:420},
   {n:'The reactor',a:1420,b:1742,fog:'#4a2f7a',wall:'#5f4a96',floor:'#4a3a7c',ceil:'#4a3a7c'},
   {n:'The comet trail',a:1742,b:2280,fog:'#331a5e',open:1,deep:-60,far:420}],
  hoops:[[40,0,8],[80,4,9],[112,0,9],[152,-5,11],[190,-4,7],[222,0,9],[262,4,11],[302,0,9],[338,-4,6],[376,-4,12],[416,4,9],[456,4,6],[494,-4,10],[532,-4,9],[570,4,13],[608,4,7],[646,-3,8],[694,0,9],[730,5,11],[768,5,6],[806,-4,9],[844,-5,13],[882,3,8],[920,5,11],[958,-3,6],[998,0,9],[1036,-5,12],[1074,-5,7],[1112,4,10],[1150,5,14],[1188,-3,8],[1226,-5,11],[1264,3,6],[1302,5,10],[1340,-2,13],[1378,-5,8],[1420,0,9],[1456,5,6],[1494,4,12],[1532,-4,9],[1570,-5,6],[1608,4,10],[1646,5,14],[1684,-4,8],[1738,0,9],[1776,5,12],[1814,5,7],[1852,-4,10],[1890,-5,14],[1928,3,8],[1966,5,11],[2004,-4,7],[2042,-5,12],[2080,2,9],[2108,0,9]]});

function buildSpace(){
  const HULL='#e8edf6',DK='#8d99b5',CY='#5fe6ff',OR='#ff8a4a',BL='#3558b8',GN='#7dffb0',PK='#ff3d6e',NV='#2b3354';
  const stars=(a,b,n)=>glowing(()=>{for(let i=0;i<n;i++){const s=rr(a,b),q=rr(0,6.283),r=rr(75,120);put(ball(rr(.16,.5),4),pick(['#ffffff','#ffe9b8','#bfe3ff']),s,Math.cos(q)*r,9+Math.sin(q)*r)}});
  const planet=(s,x,y,r,c,bands,ring)=>{put(ball(r,24),c,s,x,y);for(const[k,b]of bands){const q=r*Math.sqrt(1-k*k)*1.012;put(cyl(q,r*.1,q,28),b,s,x,y+k*r)}if(ring)put(new THREE.RingGeometry(r*1.25,r*1.8,44),ring,s,x,y,[1.25,.25,0])};
  const panel=(s,d,y=6.4)=>{box(s,s+.9,Math.min(d*8,d*14),Math.max(d*8,d*14),y,y+.6,DK);for(let i=0;i<4;i++)for(let k=0;k<3;k++){const x=d*(15+i*6.2);box(s-7+k*5.2,s-2.2+k*5.2,Math.min(x,x+d*5.8),Math.max(x,x+d*5.8),y+.1,y+.4,(i+k)%2?BL:'#2a479c')}};
  // Rings with three turning spokes: the middle is free
  const ring=(s,sp,ph=0,n=3)=>{const[x,y]=lineAt(s);rotor(g=>{part(g,new THREE.TorusGeometry(15,2.1,8,30),HULL,0,0);for(let i=0;i<10;i++){const a=i*.628;part(g,cube(3,1.3,.4),i%3?CY:OR,Math.cos(a)*15,Math.sin(a)*15,2,0,0,a+1.57,true)}for(let i=0;i<n;i++){const a=i*6.2832/n,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.7,9,.7,7),DK,u*9.4,v*9.4,0,0,0,a-1.571);part(g,ball(1.1,8),OR,u*4.9,v*4.9,0,0,0,0,true)}},s,x,y,n,[5.2,7.2,9.2,11.2],1,sp,ph)};
  const gateIn=(s,c)=>{for(const d of[-1,1]){box(s-3,s+3,Math.min(d*8,d*32),Math.max(d*8,d*32),-18,36,HULL);solid(s-3,s+3,d>0?7.6:-W,d>0?W:-7.6,0,H);for(const y of[2,20])box(s-3.4,s+3.4,Math.min(d*10,d*28),Math.max(d*10,d*28),y,y+1,y>9?BL:OR);for(let y=-12;y<34;y+=7)box(s-3.2,s+3.2,Math.min(d*8,d*32),Math.max(d*8,d*32),y,y+.25,DK);glowing(()=>{for(let i=0;i<5;i++)for(const y of[6,12,26]){const x=d*(12.8+i*3.4);box(s-3.3,s-3,x-.8,x+.8,y,y+1.7,rnd()<.7?'#ffe9a8':'#bfefff')}})}
    box(s-3,s+3,-8,8,17,36,HULL);box(s-3,s+3,-8,8,-18,0,HULL);solid(s-3,s+3,-7.6,7.6,17,H);glowing(()=>{for(const q of[s-3.4,s+3.1])for(const v of[[-8.6,-8,0,17.6],[8,8.6,0,17.6],[-8.6,8.6,17,17.6]])box(q,q+.3,...v,c);for(let i=0;i<3;i++)put(cone(1,1.8,3),'#ffffff',s-3.6,-2.6+i*2.6,23,[0,0,-1.57],[1,1,.1])});box(s-3.2,s-3,-5.4,5.4,20,26,BL)};

  // The docking bridge
  stars(-60,360,300);planet(300,96,30,44,'#ff9e6d',[[-.35,'#ffb98a'],[0,'#f0805a'],[.25,'#ffc9a0'],[-.6,'#e8704f']],'#c9a6e0');planet(190,-80,46,11,'#9fb6d9',[]);
  const truss=(a,b)=>{for(let s=a;s<b;s+=12){for(const x of[-7,7]){box(s,s+12,x-.35,x+.35,-5.4,-4.7,DK);box(s,s+12,x-.35,x+.35,-8.4,-7.7,DK)}box(s,s+.6,-7,7,-5.4,-4.8,DK);limb([[s,-7,-5],[s+12,7,-5]],.22,.22,'#6b7794');box(s+1,s+11,-5.6,5.6,-5,-4.8,(s/12|0)%2?'#cfd7e6':'#bcc6da');glowing(()=>{for(const x of[-7,7])box(s+5,s+6.4,x-.45,x+.45,-4.7,-4.45,CY)})}};
  truss(-40,300);for(const s of[60,165,250])for(const d of[-1,1])panel(s,d);
  ring(112,.5);ring(222,-.6,1);
  const mastS=(s,o)=>{const x=lineAt(s)[0]+o;box(s-.8,s+.8,x-.8,x+.8,-5,15,DK,true);for(let y=0;y<15;y+=4)box(s-.95,s+.95,x-.95,x+.95,y,y+1.4,OR);put(ball(2.2,10),HULL,s,x,16.4,[.9,0,0],[1,.4,1]);glowing(()=>put(ball(.5,7),PK,s,x,18));solid(s-1.6,s+1.6,x-2,x+2,15,18)};
  mastS(68,-6);mastS(92,6);mastS(140,6);mastS(172,6);mastS(202,-7);mastS(246,-6);mastS(276,-6);
  const pod=(s,d,ph,c=OR,dy=4.8)=>{const[lx,ly]=lineAt(s);roam(g=>{part(g,ball(1.4,10),HULL,0,0).scale.set(1,1,1.5);part(g,ball(.95,9),NV,0,.35,-1.2);for(const a of[-1,1]){part(g,cyl(.45,2),c,a*1.6,-.3,.4,Math.PI/2);part(g,cone(.4,1.4,6),'#ffe14d',a*1.6,-.3,2,Math.PI/2,0,0,true)}},s,1.8,2.1,1.4,t=>[lx+Math.sin(t*.95+ph)*8.5*d,clamp(ly+dy+Math.sin(t*2+ph)*.6,1.6,18.4)],(t,g)=>{g.rotation.z=-Math.cos(t*.95+ph)*.35*d})};
  pod(128,1,0);pod(180,-1,2,BL);pod(262,1,1,GN);

  // The laser deck
  gateIn(303,CY);hall({...ROOMS[1],a:306});
  const ribs=(a,b,win)=>{for(let s=a,n=0;s<b-6;s+=16,n++){const e=Math.min(16,b-s);box(s,s+1.6,-W,W,18.6,H,DK);for(const d of[-1,1]){const w=(p,q,y,Y,c,t=.35)=>box(p,q,d>0?W-t:-W,d>0?W:-W+t,y,Y,c);w(s,s+1.6,0,H,DK,1.1);if(e<16)continue;w(s+2.4,s+15,.6,5,'#cfd8e8');w(s+3.4,s+8,1.6,4,'#aab6cf',.5);glowing(()=>{w(s+9,s+10,2,2.8,OR,.55);w(s+10.6,s+11.6,2,2.8,CY,.55);w(s+12.2,s+13.2,2,2.8,GN,.55)});
      if(n%2){w(s+2.6,s+14.8,7,15.6,DK,.5);glowing(()=>{w(s+3.4,s+14,7.8,14.8,'#241a52',.56);for(let i=0;i<12;i++){const q=s+rr(3.8,13.4),y=rr(8.2,14.4);w(q,q+.16,y,y+.16,'#ffffff',.6)}if(n%4==1)put(cyl(2.6,.1,2.6,18),'#ff9e6d',s+9.4,d*(W-.62),10.4,[0,0,1.57])})}else{w(s+2.6,s+14.8,7,15.6,'#dbe2ef',.4);w(s+3,s+14.4,10.6,11.6,n%4?OR:BL,.5)}}
    glowing(()=>{for(const d of[-1,1]){box(s+1.6,s+e,d*4.6-.35,d*4.6+.35,19.7,19.95,'#ffffff');box(s,s+e,d*6-.14,d*6+.14,0,.08,CY)}})}};
  ribs(308,696);
  // laser gates: some beams stay on, others blink. The beams keep clear of the height in ys
  const laser=(s,on,blink,ph=0)=>{for(const d of[-1,1]){box(s-.8,s+.8,d*11.8-1,d*11.8+1,0,H,'#4b5678');for(const y of[...on,...blink])put(cyl(.6,.9,.4),OR,s,d*10.6,y,[0,0,d*1.57])}
    glowing(()=>{for(const y of on)box(s-.13,s+.13,-10.4,10.4,y-.14,y+.14,PK)});for(const y of on)solid(s-.3,s+.3,-W,W,y-.2,y+.2);
    for(const[i,y]of blink.entries())roam(g=>part(g,cube(20.8,.28,.28),'#ff9a3c',0,0,0,0,0,0,true),s,.3,W,.2,t=>[0,y,Math.sin(t*2.2+ph+i*2)>0?0:-999])};
  laser(326,[13,15.5],[11.2],0);laser(376,[5,7.2],[16.6],1);laser(396,[2.6,4.6],[15.4],2);laser(456,[11.4,13.8,16.2],[10],0);laser(494,[3,5],[15.4],1);laser(551,[3,5,6.6],[],2);laser(570,[5,7.4],[17.6],0);laser(608,[12.4,14.8,17.2],[],1);laser(664,[2,14.6,17],[3.6],2);
  const lock=(g,d)=>{part(g,cube(14,20,2),'#cfd8e8',0,0);part(g,cube(10,6,2.3),BL,d*1,2);for(let y=-9;y<10;y+=3)part(g,cube(1.8,1.5,2.4),(y+9)/3%2?NV:'#ffc93c',-d*6,y);part(g,cube(.4,20,2.6),CY,-d*6.9,0,0,0,0,0,true)};
  for(const[s,ph]of[[416,0],[532,2],[646,4]])slideGate(lock,s,lineAt(s)[0],4,8.4,1.7,ph);
  const bot=(s,o,ph)=>{const x=lineAt(s)[0]+o;roam(g=>{part(g,cyl(2,2.4,1.5,12),HULL,0,1.4);part(g,ball(1.5,12),HULL,0,3.1);part(g,cube(1.9,.7,.4),CY,0,3.3,-1.35,0,0,0,true);part(g,cyl(.08,1.6),DK,0,5);part(g,ball(.28,6),OR,0,5.9,0,0,0,0,true)},s,2,2,3,t=>[clamp(x+Math.sin(t*1.1+ph)*3,-10.4,10.4),3],(t,g)=>{g.position.y=0})};
  bot(350,6,0);bot(436,-6.5,1);bot(478,6,2);bot(590,-6.5,3);bot(626,-7,0);
  const strut=(s,o)=>{const x=lineAt(s)[0]+o;put(cyl(1.3,20,1.3,10),DK,s,x,10);for(const y of[4,10,16])put(cyl(1.5,1,1.5,10),OR,s,x,y);glowing(()=>put(cyl(1.36,1.4,1.36,10),CY,s,x,7));solid(s-1.2,s+1.2,x-1.3,x+1.3,0,H)};
  strut(344,5.6);strut(364,5.6);strut(434,-5.6);strut(472,-5.8);strut(512,5.6);strut(586,-7);strut(622,-5.8);strut(676,5.8);

  // The star garden
  hall(ROOMS[2]);gateIn(700,GN);glowing(()=>{for(let i=0;i<170;i++)put(ball(rr(.08,.22),4),pick(['#ffffff','#ffe9b8','#bfe3ff']),rr(706,996),rr(-12.6,12.6),19.8)});
  for(let s=704;s<996;s+=20){for(const d of[-1,1])limb([[s,d*12.7,0],[s,d*12.5,14],[s,d*7,18.6],[s,0,19.7]],.45,.45,HULL);for(const d of[-1,1])glowing(()=>{box(s+3,s+17,d>0?W-.15:-W,d>0?W:-W+.15,7,16,'#2a1c58');for(let i=0;i<9;i++){const q=s+rr(3.6,16),y=rr(7.6,15.4);box(q,q+.18,d>0?W-.2:-W,d>0?W:-W+.2,y,y+.18,'#ffffff')}})}
  const LEAF=['#3fae72','#5fd08a','#2f8f5f'],bush=(s,x,k)=>{for(let i=0;i<3;i++)put(ball(1.6*k,8),pick(LEAF),s+rr(-1,1)*k,x+rr(-1,1)*k,rr(1,2)*k);glowing(()=>put(ball(.4*k,6),pick(['#ff9fd0','#ffe14d',CY]),s-1.2*k,x,2.4*k))};
  for(let s=706;s<996;s+=8)for(const d of[-1,1])bush(s+rr(-2,2),d*rr(10,12),rr(.7,1.3));
  const bloom=(s,x,h,c)=>{limb([[s,x,0],[s+.5,x+.5,h*.5],[s,x,h]],.55,.45,'#3fae72');spokes(8,4,1.35,1.1,c,s,x,h,.3);glowing(()=>put(ball(1.1,9),'#ffe14d',s-.2,x,h+.5));spokes(4,3,1.2,.8,LEAF,s,x,1);solid(s-.9,s+.9,x-.9,x+.9,0,h-1);solid(s-2.4,s+2.4,x-2.6,x+2.6,h-1,h+1.8)};
  for(const[s,o,h,c]of[[718,-6,11,'#ff8fc0'],[744,-6,15,'#b78bff'],[760,-6.4,8,OR],[790,-6.8,13,'#ff8fc0'],[820,6.4,14,OR],[838,6.4,9,'#b78bff'],[862,6.5,16,'#ff8fc0'],[894,-6.4,12,OR],[912,-6.4,16,'#b78bff'],[940,-7,9,'#ff8fc0'],[950,6.6,15,OR],[978,6.6,11,'#b78bff']])bloom(s,clamp(lineAt(s)[0]+o,-10.5,10.5),h,c);
  // drops of water that float about
  const drop1=(s,ph,o,r=1.7)=>{const[lx,ly]=lineAt(s);roam(g=>{part(g,new THREE.IcosahedronGeometry(r,2),'#7fdcff',0,0);part(g,ball(r*.3,7),'#ffffff',-r*.4,r*.5,-r*.62,0,0,0,true)},s,r*.8,r*.8,r*.8,t=>[lx+o+Math.sin(t*.8+ph)*1.6,clamp(ly+Math.cos(t*1.1+ph)*4,2,18)],(t,g)=>{const k=Math.sin(t*3+ph)*.08;g.scale.set(1+k,1-k,1)})};
  drop1(724,0,7);drop1(752,1,6.6,2.2);drop1(778,2,-7);drop1(796,3,7,2);drop1(828,0,-6.6);drop1(856,1,-6.6,2.2);drop1(872,2,-7);drop1(900,3,6.6,2);drop1(930,0,6.8);drop1(966,1,-6.6,2.2);drop1(986,2,-7);
  pod(738,1,0,GN);pod(814,-1,1,'#ff9fd0',-5);pod(868,1,2,GN);pod(908,-1,3,'#ff9fd0',-5);pod(946,1,0,GN);
  for(const s of[768,848,958]){const x=lineAt(s)[0];if(s!=848)AIR.push([s+14,x,0,3.6]);put(cyl(2.6,.5),HULL,s+14,x,.25)}

  // The asteroid belt
  gateIn(1000,OR);stars(990,1430,260);planet(1250,-104,40,38,'#5fa8d9',[[0,'#8fd0ee'],[.3,'#4a8fc4'],[-.4,'#a8e0f0']]);planet(1400,110,60,24,'#d98fc0',[[.1,'#f0b0d8'],[-.3,'#b8709f']],'#ffe0a0');
  const ROCK=['#8a7a9f','#9c8bb0','#776891','#a894a8'];
  for(let i=0;i<110;i++){const d=i%2?1:-1,x=d*rr(17,60),r=rr(1,4.5);put(new THREE.IcosahedronGeometry(r,0),pick(ROCK),rr(1010,1412),x,rr(-22,40),[rr(0,3),rr(0,3),0],[1,rr(.6,1),1])}
  const rock=(s,ox,oy,r,ph,amp=1.4)=>{const[lx,ly]=lineAt(s);const c=pick(ROCK),c2=pick(ROCK);roam(g=>{part(g,new THREE.IcosahedronGeometry(r,1),c,0,0).scale.set(1,.85,1.1);part(g,new THREE.IcosahedronGeometry(r*.6,0),c2,r*.5,r*.35,-r*.3);part(g,cyl(r*.34,.3,r*.4,8),'#5f5078',-r*.3,r*.1,-r*.92,Math.PI/2)},s,r*.75,r*.78,r*.72,t=>[lx+ox+Math.sin(t*.7+ph)*amp,ly+oy+Math.cos(t*.9+ph)*amp],(t,g)=>{g.rotation.z=t*.3+ph;g.rotation.x=t*.2})};
  for(const[s,x,y,r]of[[1022,7,1,2.6],[1040,-1,-8,2.4],[1056,7,2,3],[1070,-6,6,2],[1090,7,-2,2.6],[1098,-7,4,2.6],[1118,-7,0,3],[1130,2,-7.4,2.2],[1146,-7.4,-3,3],[1164,6,-6,2.4],[1176,-8,3,2.8],[1194,7,3,3],[1208,-6.5,5,2.2],[1222,7.2,-3,3],[1244,6.8,5,2.6],[1252,-7.4,0,2.8],[1270,-7.2,5,3],[1284,5.4,7,2.2],[1300,-7.4,-2,3],[1316,-6.6,6,2.4],[1332,7.2,0,2.6],[1350,6.6,-5,2.8],[1362,-6.8,-6,2.2],[1380,7.4,3,3],[1396,-6.6,6.5,2.2]])rock(s,x,y,r,s);
  const sat=(s,o,ph)=>{const[lx,ly]=lineAt(s);rotor(g=>{part(g,cube(2.4,2.4,4),'#ffd97a',0,0);part(g,ball(1.4,9),HULL,0,0,-2.4).scale.set(1,1,.5);for(const d of[-1,1]){part(g,cube(1.6,.3,.3),DK,d*2,0);for(let i=0;i<3;i++)part(g,cube(1.6,2.6,.2),i%2?'#2a479c':BL,d*(3.2+i*1.7),0)}},s,lx+o,ly,2,[0,3.4,5.6],1.1,.9,ph)};
  sat(1108,-10.5,0);sat(1184,10.5,1);sat(1260,-10.5,2);sat(1340,10.5,0);
  AIR.push([1082,-4.5,-20,3.8]);AIR.push([1282,4,-20,3.8]);

  // The reactor
  gateIn(1420,PK);hall(ROOMS[4]);gateIn(1742,PK);
  for(let s=1426;s<1736;s+=12){for(const d of[-1,1]){put(cyl(.9,12,.9,8),'#7a63b5',s+6,d*12.6,H/2,X90);put(cyl(.6,12,.6,8),OR,s+6,d*12.5,4,X90);put(cyl(1.2,1,1.2,8),DK,s,d*12.6,H/2,X90);box(s,s+1.2,Math.min(d*12,d*W),Math.max(d*12,d*W),0,H,'#7a63b5');glowing(()=>{box(s+3,s+9,d>0?W-.2:-W,d>0?W:-W+.2,14,15,PK);box(s,s+6,d*7-.2,d*7+.2,0,.1,PK)})}glowing(()=>box(s+2,s+8,-3,3,19.7,19.9,'#ff9fd0'))}
  // glowing cores from floor to ceiling
  const core=(s,o)=>{const x=lineAt(s)[0]+o;glowing(()=>put(cyl(1.3,20,1.3,12),'#ff8fd0',s,x,10));for(const y of[1,7,13,19])put(tor(1.9,.4),DK,s,x,y,X90);for(let i=0;i<4;i++){const a=i*1.571+.785;box(s+Math.sin(a)*1.9-.15,s+Math.sin(a)*1.9+.15,x+Math.cos(a)*1.9-.15,x+Math.cos(a)*1.9+.15,0,H,HULL)}solid(s-1.8,s+1.8,x-1.9,x+1.9,0,H)};
  core(1440,-6);core(1474,-6);core(1510,-7.4);core(1552,6);core(1588,6.4);core(1628,-6.4);core(1664,6);core(1704,6.6);
  const wheel=(s,sp,ph)=>{const[x,y]=lineAt(s);rotor(g=>{part(g,tor(10,.5),DK,0,0);for(let i=0;i<4;i++){const a=i*1.571,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.5,5.4),HULL,u*7.4,v*7.4,0,0,0,a-1.571);part(g,ball(1,9),PK,u*4.8,v*4.8,0,0,0,0,true)}},s,x,y,4,[5,7,9],.9,sp,ph)};
  wheel(1494,.8,0);wheel(1532,-.9,1);wheel(1608,.9,0);wheel(1684,-1,2);
  const piston=(s,o,ph,up)=>{const x=lineAt(s)[0]+o;roam(g=>{part(g,cyl(1.9,12,1.9,12),'#c3ccdc',0,0);part(g,cyl(2.3,1.6,2.3,12),OR,0,up?5.6:-5.6);part(g,cyl(2.05,.5,2.05,12),CY,0,up?3.8:-3.8,0,0,0,0,true)},s,2,2.1,6,t=>[x,up?-1+5*Math.sin(t*2+ph):21-5*Math.sin(t*2+ph)])};
  piston(1456,-6.6,0,1);piston(1520,6.8,1,0);piston(1570,6.4,2,1);piston(1646,-6.8,0,0);piston(1656,-6.8,2,1);piston(1712,-7,1,0);
  const plasma=(s,o,ph)=>{const[lx,ly]=lineAt(s);roam(g=>{part(g,ball(1.3,10),'#ffffff',0,0,0,0,0,0,true);for(const r of[0,1,2])part(g,tor(1.9,.14),PK,0,0,0,r,r,0,true)},s,1.4,1.5,1.5,t=>[clamp(lx+o,-10.5,10.5),clamp(ly,4,15),32-((t*16+ph)%64)],(t,g)=>{g.rotation.z=t*5})};
  plasma(1470,-7,0);plasma(1560,7,30);plasma(1640,-7.4,10);laser(1546,[2.4,15.4,17.4],[],0);laser(1626,[4,6],[],1);laser(1722,[2.6,16.4],[4],2);AIR.push([1622,4.5,0,3.8]);

  // The comet trail
  stars(1735,2280,330);planet(1960,108,24,42,'#7a5fc9',[[0,'#9a80e6'],[.3,'#5f48ab'],[-.35,'#b8a0f5']],'#5fe6ff');planet(1800,-96,52,16,'#ffd97a',[[.1,'#fff0b0']]);planet(2250,-50,40,30,'#ff8a6a',[[.2,'#ffb090'],[-.2,'#e06a50']],'#ffe0a0');
  ring(1852,.8,0);ring(1966,-.9,1,4);ring(2080,1,0,4);
  for(const[s,x,y,r]of[[1764,-7,0,2.8],[1796,-7.4,3,2.6],[1810,2,8,2],[1832,7,-2,2.8],[1872,7.4,-2,3],[1884,-3,-8,2.4],[1908,7.2,3,2.8],[1922,-7.4,2,2.6],[1940,-7,-3,2.4],[1988,7.2,2,2.8],[2002,-3,8,2],[2016,7.4,0,2.8],[2034,7,-5,2.4],[2048,2,-8,2.2],[2060,-8,3,2.6],[2098,-7,2,2.8]])rock(s,x,y,r,s,1.6);
  // comets that cross with a glowing tail
  const comet=(s,d,ph,dy)=>{const[lx,ly]=lineAt(s);roam(g=>{part(g,ball(1.3,10),'#ffffff',0,0,0,0,0,0,true);for(let i=1;i<8;i++)part(g,ball(1.3-i*.13,8),i<4?'#bff4ff':CY,-d*i*1.5,i*.25,0,0,0,0,true)},s,1.2,1.4,1.3,t=>{const u=(t/3.2+ph)%1;return[d*(-24+48*u),clamp(ly+dy-(u-.5)*5,1.5,18.5)]})};
  comet(1786,1,0,4.4);comet(1826,-1,.4,4.6);comet(1898,1,.7,-4.6);comet(1948,-1,.2,4.6);comet(1984,1,.5,-4.4);comet(2026,-1,0,4.8);comet(2056,1,.6,-4.8);comet(2096,-1,.3,4.8);
  sat(1814,-10.8,0);sat(1928,10.6,1);sat(2042,10.8,2);
  AIR.push([1870,-4.5,-20,3.8]);AIR.push([2020,-4.5,-20,3.8]);
  finishArch(-20);
}
