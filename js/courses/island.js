// Lost island: from the beach through jungle, temple and volcano to the bay
// Placement is (s along the course, x across, y up). Helpers such as box, put and solid are in ../game.js
COURSES.push({id:'island',n:'Lost island',wind:'breeze',save:'best3',len:1500,sub:'Race six rivals from the beach to the pirate bay',chip:'#7fd8b4',build:buildIsland,tubeColor:'#8a5a34',
  tubes:[[504,594,-1.5,12],[1074,1130,-3.5,6.5],[1314,1392,1.5,13.1]],
  bends:[[60,150,-50],[175,265,60],[300,380,-65],[400,470,55],[520,600,-45],[620,700,60],[745,840,-55],[860,940,50],[975,1050,-60],[1075,1150,55],[1210,1310,-50],[1350,1450,45]],
  rooms:[
   {n:'The beach',a:-40,b:250,fog:'#a9e4ee',open:1},
   {n:'The jungle',a:250,b:480,fog:'#7cc49a',open:1},
   {n:'The temple',a:480,b:720,fog:'#c99f5c',wall:'#d2b77c',floor:'#a98d58',ceil:'#c4a86c'},
   {n:'The gorge',a:720,b:900,fog:'#c3ecee',open:1,deep:-20},
   {n:'The volcano',a:900,b:1180,fog:'#b8442f',wall:'#8a3a38',floor:'#5c2a30',ceil:'#74323a'},
   {n:'The pirate bay',a:1180,b:1660,fog:'#ffc38d',open:1}],
  hoops:[[40,0,8],[82,-4,7],[124,-6,10],[165,3,9],[205,5,6],[245,0,10],[288,-4,8],[326,-5,12],[365,3,9],[402,5,8],[440,-3,8],[480,0,8],[520,4,9],[560,-4,7],[598,-2,12],[640,4,8],[680,0,6],[720,0,8],[762,-4,10],[805,3,13],[850,4,8],[900,0,8],[940,-5,8],[985,3,12],[1025,5,8],[1070,-3,9],[1110,-5,13],[1145,2,8],[1180,0,8],[1225,5,11],[1270,-3,8],[1315,-4,12],[1360,4,8],[1400,2,13],[1440,-4,8],[1485,0,9]]});

function buildIsland(){
  const LEAF=['#2f9e5b','#3fb56a','#258a52'], STONE=['#c9ad72','#bd9f63','#d6bd86'];
  const palm=(s,x,h,hard)=>{const lean=rr(-.5,.5);for(let i=0;i<4;i++)put(cyl(.62-i*.07,h/4+.3,.56-i*.07,7),i%2?'#a8743f':'#96652f',s,x+lean*i*.5,h*(i+.5)/4);const X=x+lean*1.8;spokes(7,h*.36+1,1.95,.95,LEAF,s,X,h,rnd()*3);spokes(5,h*.24+1,1.35,.8,'#58c97b',s,X,h,rnd()*3);for(let i=0;i<3;i++)put(ball(.5,7),'#6d4526',s+Math.cos(i*2)*.7,X+Math.sin(i*2)*.7,h-.6);
    if(hard){solid(s-.7,s+.7,x-.9,x+.9,0,h-1.5);solid(s-2.4,s+2.4,X-2.4,X+2.4,h-1.5,h+1.2)}};

  // The beach
  groundStrip(-40,250,'#ffe3a4','#ffd98f');
  for(let s=-40;s<250;s+=12)box(s,s+12,20,48,-1,.35,'#35bfd0'),box(s,s+12,18.6,20.4,-1,.42,'#ffffff');
  for(let s=-24;s<248;s+=13){palm(s+rr(-3,3),-rr(17,22),rr(13,19));palm(s+rr(-3,3),-rr(27,40),rr(16,24))}
  for(const[s,x,h]of[[62,6,14],[100,3,13.5],[106,-12,15],[148,9.5,15],[186,-5,14.5],[226,9.5,15],[232,-7,13.5]])palm(s,x,h,true);
  const shadeUp=(s,x,a,b)=>{put(cyl(.13,5.6),'#ffffff',s,x,2.8);for(let i=0;i<8;i++)put(new THREE.CylinderGeometry(.05,3,1.5,3,1,false,i*.785,.785),i%2?a:b,s,x,5.6);box(s-2.4,s+1,x-3.8,x-2.2,.1,.5,a);solid(s-2,s+2,x-2.2,x+2.2,4.6,6.2)};
  shadeUp(24,9,'#e4483b','#ffffff');shadeUp(76,10,'#3d6fd1','#ffffff');shadeUp(170,-9,'#ffc93c','#ffffff');shadeUp(210,-10,'#e4483b','#ffffff');
  // sandcastle
  box(137,145,-1,7,0,2.4,'#eec77e',true);for(const[a,b]of[[138,0],[138,6],[144,0],[144,6]]){put(cyl(1.1,4.6),'#f5d394',a,b,2.3);put(cone(1.3,1.6),'#e4483b',a,b,5.3)}box(140,142,2,4,2.4,5.4,'#f5d394');put(cyl(.06,2.4),'#5a3b2c',141,3,6.4);box(140.9,141.1,3,4.6,6.6,7.6,'#3d6fd1');solid(137,145,-1.2,7.2,2.4,5.2);
  for(const[s,x,c]of[[50,-10,'#e4483b'],[118,8,'#ffc93c']]){put(ball(1.5,12),c,s,x,1.5);put(ball(1.52,12),'#ffffff',s,x,1.5,[0,0,0],[.5,1,1.01]);solid(s-1.4,s+1.4,x-1.4,x+1.4,0,3)}
  { // a crab in a hurry
    const g=new THREE.Group();part(g,ball(1.5,9),'#e4483b',0,1.6).scale.set(1.35,.7,1);for(const d of[-1,1]){part(g,cyl(.09,.8),'#e4483b',d*.6,2.9);part(g,ball(.27,6),'#ffffff',d*.6,3.3);part(g,ball(.7,7),'#c93328',d*2.7,2.4,-.6);for(let i=0;i<3;i++)part(g,cyl(.13,1.7,.13,5),'#c93328',d*(1.9),.7,-.7+i*.7,0,0,d*.8)}
    const px=t=>Math.sin(t*1.1)*8;mover(g,196,0,0,t=>{world(196,px(t),Math.abs(Math.sin(t*9))*.25,g.position)});solid(194.8,197.2,-2.8,2.8,0,3,t=>[px(t),0])}

  // The jungle
  groundStrip(250,480,'#5da558','#3f8f4f',0,.03);
  const tree=(s,x,hard)=>{const r=rr(1.3,1.8);put(cyl(r*1.5,30,r,8),pick(['#7a5232','#6b472b']),s,x,14);for(let i=0;i<4;i++)put(cone(r*.9,3.4,4),'#6b472b',s+Math.cos(i*1.57)*r*1.3,x+Math.sin(i*1.57)*r*1.3,1);if(hard)solid(s-r,s+r,x-r-.1,x+r+.1,0,H)};
  for(let s=254;s<478;s+=8)for(const d of[-1,1]){if(rnd()<.6)tree(s,d*rr(16,19));tree(s+rr(-3,3),d*rr(23,38));put(ball(rr(5,8),7),pick(LEAF),s,d*rr(15,30),rr(23,29),[rnd(),rnd(),0],[1,.6,1]);spokes(6,rr(4,6),rr(.9,1.3),1.1,LEAF,s+rr(-3,3),d*rr(13.5,16),0,rnd()*3)}
  for(let s=258;s<478;s+=15)put(ball(rr(6,9),7),pick(LEAF),s,rr(-6,6),rr(26,29),[0,rnd(),0],[1,.45,1]);
  for(const[s,x]of[[272,6],[301,3],[313,-11.5],[340,7.5],[353,-7],[384,-3.5],[391,11.5],[421,-5.5],[428,9],[461,6],[467,-9]])tree(s,x,true);
  for(const[s,x,c]of[[262,-9,'#ff7aa2'],[330,10,'#ffc93c'],[372,-10,'#e4483b'],[448,10,'#b78bff']]){put(cyl(.2,2.4),'#258a52',s,x,1.2);spokes(7,2.4,1.1,.9,c,s,x,2.4);put(ball(.6,8),'#ffe27a',s,x,2.7)}
  box(411,414,-W,W,1.6,4,'#7a5232',true,.02);for(let x=-12;x<13;x+=3.4)put(ball(rr(.8,1.4),7),'#58c97b',412.5,x,4,[0,0,0],[1,.4,1]);
  const bunch=(g,L)=>{for(let i=0;i<5;i++)part(g,cone(.42,2.6,6),i%2?'#ffd23c':'#f2bd1d',Math.cos(i*1.26)*.7,-L,Math.sin(i*1.26)*.7,Math.sin(i*1.26)*.45,0,Math.PI-Math.cos(i*1.26)*.45)};
  swing(292,2,0,.55,12,1.3,1.4,bunch,24);swing(376,0,1.6,.6,13,1.3,1.4,bunch,24);swing(450,2,.8,.6,13,1.3,1.4,bunch,24);
  AIR.push([345,0,0,4]);

  // The temple
  hall(ROOMS[2]);wallGate(480,8,16.5,'#b89a5e','#d6bd86',26,30);wallGate(720,8,16.5,'#b89a5e','#d6bd86',50,30);
  for(const s of[480,720]){box(s-3,s+3,-12,12,30,33,'#c9ad72');box(s-3.4,s+3.4,-7,7,33,36,'#d6bd86')}
  // a stone face above the entrance
  for(const d of[-1,1]){box(478,478.6,d*4-1.6,d*4+1.6,22,25,'#4a3a26');glowing(()=>box(477.8,478,d*4-.7,d*4+.7,22.8,24.2,'#ff9a3c'))}box(477.4,478.6,-1,1,19.4,23,'#d6bd86');
  for(let s=486;s<718;s+=5)for(const d of[-1,1])for(let k=0;k<4;k++)if(rnd()<.45)box(s,s+4.7,d>0?W-.25:-W,d>0?W:-W+.25,k*5+.2,k*5+4.8,pick(STONE));
  for(let s=500;s<712;s+=22)for(const d of[-1,1]){box(s-1.5,s+1.5,d*11-1.5,d*11+1.5,0,1.6,'#b89a5e');put(cyl(1.15,17,1.15,9),'#d6bd86',s,d*11,9.5);box(s-1.6,s+1.6,d*11-1.6,d*11+1.6,18,H,'#b89a5e');solid(s-1.3,s+1.3,d*11-1.3,d*11+1.3,0,H);
    put(cyl(.2,1.6),'#5a3b2c',s+1.7,d*9.3,8.4,[-.4,0,0]);glowing(()=>put(cone(.6,1.8,6),'#ffb13c',s+2,d*9.3,9.9))}
  // stone blocks that rise and fall
  const crusher=(s,x,w,ph,sp=1.1)=>{const h=10,g=new THREE.Group();part(g,cube(w,h,4),'#a98d58',0,h/2);part(g,cube(w+.4,1.2,4.4),'#8c7345',0,.6);for(const d of[-1,1]){part(g,cube(.9,.9,.2),'#ff8a3c',d*w*.22,4.6,2.05,0,0,0,true)}part(g,cube(w*.5,.7,.2),'#5c4a2c',0,2.6,2.05);
    const dy=t=>{const u=(Math.sin(t*sp+ph)+1)/2;return 1+13*u*u*(3-2*u)};mover(g,s,x,1,t=>{g.position.y=dy(t)});solid(s-2,s+2,x-w/2,x+w/2,0,h,t=>[0,dy(t)])};
  crusher(541,6.5,5,0);crusher(580,4.5,5,2);crusher(618,-5,5,1);crusher(662,-3.5,5,3);crusher(698,5,5,.5);
  box(604,609,5,9,0,5,'#b89a5e',true);put(cyl(1.8,1.2),'#ffc93c',606.5,7,5.6);put(ball(1.5,10),'#ffd84f',606.5,7,7.4);put(cone(1.1,1.8,5),'#ffd84f',606.5,7,9.2);solid(605,608,5.4,8.6,5,9.4);
  box(552,556,3,8,0,4,'#b89a5e',true);box(642,647,-9,-4,0,3.4,'#b89a5e',true);
  AIR.push([500,-4,0,3.6]);put(cyl(2.6,.7),'#8c7345',500,-4,.35);glowing(()=>put(cyl(2.1,.2),'#ff8a3c',500,-4,.75));

  // The gorge: a river far below, waterfalls on both sides
  for(let s=722;s<900;s+=12)box(s,s+12,-24,24,-21,-20,'#2fb4c9',false,.03);
  for(let s=722;s<900;s+=10)for(const d of[-1,1]){const h=rr(16,30),a=d*rr(14.3,16),q=[Math.min(a,d*46),Math.max(a,d*46)];box(s,s+10,...q,-21,h,pick(['#a3714a','#94643f','#b07d54']));box(s-.3,s+10.3,q[0]-(d>0?.6:0),q[1]+(d<0?.6:0),h,h+1.2,pick(LEAF));if(rnd()<.6)palm(s+5,d*rr(18,24),h+rr(9,12))}
  glowing(()=>{for(const[s,d]of[[748,1],[790,-1],[838,1],[880,-1]]){const x=d*14;box(s,s+7,Math.min(x,x+d*.4),Math.max(x,x+d*.4),-20,24,'#d9f7fb');for(let i=0;i<5;i++)box(s+i*1.4,s+i*1.4+.5,Math.min(x-d*.15,x),Math.max(x-d*.15,x),-20,24,'#ffffff')}});
  for(const[s,d]of[[751,1],[793,-1],[841,1],[883,-1]])for(let i=0;i<5;i++)put(ball(rr(1.6,3),7),'#ffffff',s+rr(-3,3),d*rr(10,13),-19.6);
  const pillar=(s,x,h,r)=>{put(cyl(r*1.5,h+21,r,7),'#94643f',s,x,(h-21)/2);put(cyl(r*1.12,.9,r*1.12,7),'#3fb56a',s,x,h);solid(s-r,s+r,x-r,x+r,0,h+.5)};
  pillar(744,5,13,2);pillar(786,-8,12,2.2);pillar(824,-5,9,2.4);pillar(869,-6,14,2);
  for(const y of[5.2,8])for(const s of[828,831])box(s,s+.15,-16,16,y,y+.15,'#6b472b');for(let x=-15;x<16;x+=1.5)box(828,831,x,x+1.1,4.7,5.1,'#b5813f');for(let x=-15;x<16;x+=3)for(const s of[828,831])box(s,s+.12,x,x+.12,5,8,'#6b472b');solid(828,831,-W,W,4.6,5.6);
  for(const s of[720,900])box(s-1.4,s+1.4,-50,50,-21,-.1,s==720?'#b89a5e':'#74323a');
  { // falling rocks
    for(const[s,x,ph]of[[776,5,0],[880,-1,1.6]]){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(2),mat('#8a5c3a')),y=t=>28-((t*13+ph*20)%50);mover(m,s,x,20,t=>{m.position.y=y(t);m.rotation.x=t*2});solid(s-1.7,s+1.7,x-1.7,x+1.7,-1.7,1.7,t=>[0,y(t)])}}

  // The volcano
  hall(ROOMS[4]);wallGate(900,8,16.5,'#74323a','#a8504a',50,34);wallGate(1180,8,16.5,'#74323a','#a8504a',50,34);
  for(let s=906;s<1176;s+=5.5)for(const d of[-1,1])put(new THREE.DodecahedronGeometry(rr(2,3.6)),pick(['#8a3a38','#7a3036','#9c4640']),s,d*(W+1),rr(0,19),[rnd()*3,rnd()*3,0]);
  glowing(()=>{for(let s=903;s<1177;s+=6)box(s,s+6,-3+Math.sin(s*.05)*4,3+Math.sin(s*.05)*4,0,.15,(s/6|0)%2?'#ff7a2a':'#ff9a3c');for(let i=0;i<46;i++){const s=rr(904,1176),d=pick([-1,1]);box(s,s+rr(1,5),d>0?W-.12:-W,d>0?W:-W+.12,0,rr(2,15),'#ff6a2a')}});
  const rock=(s,x,h,up)=>{const r=h*.2+.6;put(cone(r,h,6),pick(['#6a2b33','#7a3036']),s,x,up?h/2:H-h/2,[up?0:Math.PI,rnd()*3,0]);const y=k=>up?k*h:H-k*h;for(const[a,b,q]of[[0,.45,.8],[.45,.92,.45]])solid(s-r*q,s+r*q,x-r*q,x+r*q,Math.min(y(a),y(b)),Math.max(y(a),y(b)))};
  for(const[s,x,h]of[[918,5,10],[956,2,8],[1000,-5,10],[1048,6,10],[1090,3,9],[1132,-7,11],[1163,6,9]])rock(s,x,h,false);
  for(const[s,x,h]of[[925,-9,8],[968,-8,9],[1012,-3,8],[1060,8,9],[1096,-10,8],[1125,8,10],[1168,-7,8]])rock(s,x,h,true);
  // lava spouts
  for(const[s,x,ph]of[[960,4.5,0],[1040,-3,2],[1086,-9,4],[1128,2,1]]){const g=new THREE.Group();part(g,cyl(1.5,14,1.1,9),'#ff8a3c',0,-7,0,0,0,0,true);part(g,ball(1.9,8),'#ffc23c',0,0,0,0,0,0,true);const y=t=>Math.max(-3,Math.sin(t*1.5+ph)*11);
    mover(g,s,x,0,t=>{g.position.y=y(t)});solid(s-1.4,s+1.4,x-1.5,x+1.5,-14,1.6,t=>[0,y(t)]);put(tor(2.2,.6),'#7a3036',s,x,.3,X90)}
  AIR.push([990,3,0,4.2],[1105,-4.5,0,4.2]);
  for(const[s,x]of[[990,3],[1105,-4.5]]){put(cyl(4,1.4,3),'#6a2b33',s,x,.7);glowing(()=>put(cyl(2.6,.2),'#ffb13c',s,x,1.4))}

  // The pirate bay
  for(let s=1182;s<1660;s+=12){box(s,s+12,-W,W,-1,0,'#2fa9c6',false,.02);box(s,s+12,-52,-W,-1,-.02,'#2aa0bd');box(s,s+12,W,52,-1,-.02,'#2aa0bd')}
  for(let i=0;i<90;i++){const s=rr(1184,1640),x=rr(-44,40);box(s,s+.25,x,x+rr(1.5,5),0,.08,'#c9f1f5')}
  const islet=(s,x,h,hard)=>{put(ball(4,9),'#ffe3a4',s,x,-1.8,[0,0,0],[1.2,.7,1.2]);palm(s,x,h,hard)};
  for(const[s,x,h]of[[1205,-21,15],[1240,24,17],[1330,-26,16],[1395,22,15],[1430,-20,18],[1475,24,16],[1530,-24,17]])islet(s,x,h);
  islet(1240,-6,13.5,true);islet(1346,-7,14,true);islet(1386,9.5,14.5,true);
  { // the ship lies along the course: fly past the masts
    for(let i=0;i<5;i++){const w=[2.6,4.2,4.8,4.6,3.8][i];box(1272+i*10,1282+i*10,6-w,6+w,-1,4.6,'#7a4a2c');box(1272+i*10,1282+i*10,6-w-.25,6+w+.25,4.6,5.2,'#e9b04a')}
    box(1312,1322,2.4,9.6,5.2,9,'#8a5a34',true);box(1311.5,1322.5,2,10,9,9.6,'#e9b04a');solid(1272,1322,1.4,10.6,0,5.2);glowing(()=>{for(const x of[3.8,6,8.2])box(1322.1,1322.3,x-.6,x+.6,6.2,8,'#ffd97a')});
    for(let i=0;i<4;i++)for(const d of[-1,1])box(1284+i*8,1286+i*8,6+d*4.95-.1,6+d*4.95+.1,1.6,3.2,'#3a2418');
    put(cyl(.3,9,.15),'#8a5a34',1267,6,7,[-1.15,0,0]);
    for(const[s,h,w]of[[1284,19,4.4],[1301,22,5]]){put(cyl(.4,h,.3),'#8a5a34',s,6,h/2+4);solid(s-.4,s+.4,5.5,6.5,5,H);for(const[y,k]of[[9.5,1],[15,.8]]){box(s-.5,s-.3,6-w*k,6+w*k,y,y+4.6,'#fff4dc');box(s-.55,s-.25,6-w*k-.4,6+w*k+.4,y+4.5,y+4.9,'#8a5a34');solid(s-.7,s,6-w*k,6+w*k,y,Math.min(H,y+4.9))}
      box(s-.1,s+.1,6,9,h+2.4,h+4.2,'#2b2233')}
    put(ball(1,9),'#fff4dc',1300.4,6,12.2,[0,0,0],[1,1,.3]);for(const d of[-1,1])put(ball(.3,6),'#2b2233',1300.7,6+d*.4,12.4)}
  for(const[s,x]of[[1212,-3],[1375,-6],[1425,6],[1462,3]]){put(cyl(1.4,1.2),'#e4483b',s,x,.3);put(cone(1.1,3),'#ffffff',s,x,2.2);glowing(()=>put(ball(.45,7),'#ffd97a',s,x,4));solid(s-1.2,s+1.2,x-1.2,x+1.2,0,4.4)}
  // leaping dolphins
  for(const[s,x,ph]of[[1255,1,0],[1335,1,2],[1418,-5,1],[1466,-1,3]]){const g=new THREE.Group();part(g,ball(1.2,9),'#5d8fc4',0,0).scale.set(.8,.85,2.3);part(g,ball(.9,8),'#dcebf7',0,-.35).scale.set(.75,.7,2.3);part(g,cone(.6,1.4,4),'#4b7db3',0,1.2,.2,.5);part(g,cone(1.1,1.6,3),'#4b7db3',0,0,3.1,1.5).scale.z=.3;part(g,cone(.4,1.3,6),'#5d8fc4',0,-.1,-3,-1.57);
    const u=t=>((t*.42+ph*.25)%1),y=t=>Math.sin(Math.min(1,u(t)*1.7)*Math.PI)*8-2.5;mover(g,s,x,0,t=>{g.position.y=y(t);g.rotation.x=Math.cos(Math.min(1,u(t)*1.7)*Math.PI)*.9});solid(s-2.2,s+2.2,x-1.1,x+1.1,-1.2,1.2,t=>[0,y(t)])}
  // rock arch
  for(const d of[-1,1])box(1407,1412,d*11.5-1.5,d*11.5+1.5,-1,17,'#a3714a',true,.02);box(1407,1412,-13,13,17,22,'#94643f',true);box(1406.6,1412.4,-13.4,13.4,22,23,'#3fb56a');
  {const s=LEN+70;put(cyl(7,6,6),'#a3714a',s,-6,2);for(let i=0;i<5;i++)put(cyl(3.6-i*.35,7,3.3-i*.35),i%2?'#e4483b':'#ffffff',s,-6,8.5+i*7);put(cyl(2.8,1),'#2b2233',s,-6,41);glowing(()=>put(cyl(1.6,3),'#fff0a0',s,-6,43));put(cone(2.6,3),'#e4483b',s,-6,46)}
  finishArch(-1);
}
