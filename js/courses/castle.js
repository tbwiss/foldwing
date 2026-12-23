// Knights' castle: across the tournament field into the great hall, down to the dungeon, along the battlements, up the wizard's tower
// Placement is (s along the course, x across, y up). Helpers such as box, put, roam and lineAt are in ../game.js
COURSES.push({theme:'time',id:'castle',n:'Knights’ castle',wind:'sky',save:'best7',len:2020,pace:1.04,view:50,chip:'#aaa3b8',build:buildCastle,tubeColor:'#6d4530',
  tubes:[[242,314,-2.2,3.4],[410,506,-2.2,3.4],[870,954,2.6,3.4],[1370,1466,8.2,8.4]],
  bends:[[75,155,-60],[165,232,50],[300,380,65],[400,480,-65],[505,580,60],[610,690,-70],[712,790,70],[800,870,-55],[900,990,70],[1010,1100,-70],[1175,1265,65],[1310,1390,70],[1410,1490,-70],[1570,1660,75],[1700,1790,-75],[1800,1880,60],[1900,1985,-65]],
  rooms:[
   {n:'The tournament',a:-40,b:266,fog:'#b5dcf0',open:1,far:420},
   {n:'The great hall',a:266,b:590,fog:'#8a7f98',wall:'#a59db3',floor:'#8d8499',ceil:'#6b4a3a'},
   {n:'The dungeon',a:590,b:880,fog:'#454a66',wall:'#6f6a85',floor:'#5a566e',ceil:'#5f5b75'},
   {n:'The battlements',a:880,b:1290,fog:'#bfe0ee',open:1,deep:-26,far:400},
   {n:'The wizard’s tower',a:1290,b:1562,fog:'#5a4590',wall:'#7a63ad',floor:'#5f4a86',ceil:'#3f3170'},
   {n:'The dragon’s sky',a:1562,b:2180,fog:'#f7a47f',open:1,deep:-26,far:420}],
  hoops:[[40,0,8],[80,-4,11],[120,-5,7],[160,4,9],[200,5,12],[240,0,8],[284,0,9],[325,-5,7],[365,4,10],[405,4,6],[445,-4,9],[485,-5,12],[525,4,7],[560,3,11],[592,0,8],[630,-4,6],[668,-3,5.5],[705,5,9],[745,5,6],[785,-4,8],[822,-5,12],[855,0,6],[886,0,8],[925,5,10],[965,5,7],[1005,-4,12],[1045,-5,8],[1085,3,13],[1125,4,9],[1165,0,8],[1205,-5,11],[1245,-4,7],[1288,0,9],[1328,5,7],[1366,5,12],[1404,-4,9],[1442,-5,6],[1480,3,11],[1520,5,8],[1560,0,9],[1600,-5,11],[1640,-5,7],[1682,3,10],[1724,5,13],[1766,-3,8],[1806,-5,12],[1848,0,10],[1888,5,11],[1928,-5,8],[1968,4,12],[2008,0,9]]});

function buildCastle(){
  const ST=['#aaa3b8','#b8b1c4','#9c95ac'],RED='#d2403a',GOLD='#ffc93c',BLUE='#3b62b5',GRN='#4b9a63',WOOD='#8a5a34',DK='#4a4458',IRON='#dfe6f2';
  const flag=(s,x,y,c,c2,L=3.6)=>{put(cyl(.13,6),'#5a3b2c',s,x,y+3);box(s,s+.1,x,x+L,y+3.2,y+4.5,c);box(s,s+.1,x,x+L*.8,y+4.5,y+5.8,c2)};
  const oak=(s,x,k,y=0)=>{put(cyl(.9*k,5*k,.7*k,7),'#7a5232',s,x,y+2.5*k);for(let i=0;i<4;i++)put(ball(3*k,8),pick(['#4f9a55','#5eac60','#438a4c']),s+rr(-2,2)*k,x+rr(-2,2)*k,y+rr(6,9)*k)};
  const cren=(s0,s1,x0,x1,y,c)=>{for(let x=x0;x<x1-1;x+=3)box(s0,s1,x,x+1.8,y,y+2.2,c)};
  const tower=(s,x,r,h,c=RED,y0=0)=>{put(cyl(r,h-y0,r*.94,12),pick(ST),s,x,(h+y0)/2);put(cyl(r*1.18,2.6,r*1.18,12),ST[1],s,x,h+1.2);for(let i=0;i<12;i+=2){const a=i*.524;put(cube(r*.42,1.8,r*.42),ST[2],s+Math.cos(a)*r*1.05,x+Math.sin(a)*r*1.05,h+3.2)}put(cone(r*1.12,r*2.3,12),c,s,x,h+3+r*1.1);flag(s,x,h+3+r*2.1,GOLD,c,3);for(let y=Math.max(y0+5,-20);y<h-2;y+=8)glowing(()=>box(s-r-.08,s-r+.3,x-.5,x+.5,y,y+2.6,'#ffdf8a'));if(Math.abs(x)-r<W)for(const[k,w]of[[.95,.5],[.6,.95]])solid(s-r*k,s+r*k,x-r*w,x+r*w,Math.max(0,y0),Math.min(H,h+3))};
  const knight=(s,x,d)=>{box(s-1.4,s+1.4,x-1.4,x+1.4,0,1.4,ST[2]);for(const e of[-1,1])put(cyl(.42,3,.5,8),'#c3ccdc',s,x+e*.55,2.9);put(cyl(1.15,3.2,1.3,9),IRON,s,x,5.8);for(const e of[-1,1]){put(ball(.75,8),'#c3ccdc',s,x+e*1.55,7);put(cyl(.35,2.8),IRON,s,x+e*1.65,5.5)}put(cyl(.8,1.6,.8,9),IRON,s,x,8.4);box(s-.85,s-.6,x-.6,x+.6,8.4,8.7,NAVY);put(cone(.4,1.6,6),RED,s,x,10);put(cyl(.12,11),'#6d4530',s-.6,x-d*2.1,5.5);put(cone(.4,1.4,5),IRON,s-.6,x-d*2.1,11.6);solid(s-1.3,s+1.3,x-1.7,x+1.7,0,10)},NAVY='#3a3358';
  // Stones from a catapult, flying across in an arc
  const stone=(s,d,ph,far=16)=>{const y=lineAt(s)[1];roam(g=>{part(g,new THREE.IcosahedronGeometry(1.5,0),'#8c859a',0,0)},s,1.2,1.3,1.3,t=>{const u=(t/3.4+ph)%1;return[d*(-far+2*far*u),y+6-Math.abs(u-.5)**2*60]},(t,g)=>{g.rotation.x=t*4})};
  const catapult=(s,x)=>{box(s-5,s+5,x-2.2,x+2.2,1,2,WOOD);for(const z of[-3.6,3.6])for(const e of[-2.4,2.4])put(cyl(1.3,.5,1.3,12),'#6d4530',s+z,x+e,1.3,[0,0,1.57]);limb([[s+3,x,2],[s-2,x,9]],.4,.3,WOOD);put(ball(1.5,8),'#8c859a',s-2.6,x,9.6);box(s-1,s,x-2.4,x+2.4,2,6.4,'#6d4530')};

  // The tournament
  groundStrip(-40,240,'#7fbf62','#6fb158',0,.02);for(let s=-40;s<240;s+=9)box(s,s+8.8,-4.5,4.5,0,.1,'#d8b98a',false,.03);
  for(let s=-30;s<226;s+=12)for(const d of[-1,1])oak(s+rr(-4,4),d*rr(20,40),rr(.9,1.5));
  const tent=(s,x,c)=>{put(cyl(4,6,4,10),'#fff4dc',s,x,3);for(let i=0;i<10;i+=2)put(new THREE.CylinderGeometry(4.06,4.06,6,2,1,true,i*.628,.628),c,s,x,3);put(cone(5.2,5,10),c,s,x,8.4);flag(s,x,10.4,GOLD,c,2.6);solid(s-3.6,s+3.6,x-3.7,x+3.7,0,8);solid(s-1.8,s+1.8,x-1.9,x+1.9,8,14)};
  tent(66,5.5,RED);tent(98,4,BLUE);tent(144,-9,GRN);tent(182,-4,RED);tent(212,-6,BLUE);tent(30,-11,GRN);
  for(const d of[-1,1])for(let s=60;s<220;s+=26){for(let i=0;i<4;i++)box(s,s+20,Math.min(d*(14+i*1.4),d*(15.4+i*1.4)),Math.max(d*(14+i*1.4),d*(15.4+i*1.4)),i,i+1,i%2?'#a8743f':WOOD);for(let q=s+1;q<s+19;q+=2.6)if(rnd()<.8){const i=rnd()*4|0,x=d*(14.7+i*1.4);put(cone(.7,1.8,6),pick([RED,BLUE,GOLD,GRN,'#fff4dc']),q,x,i+1.9);put(ball(.45,7),'#f3c9a0',q,x,i+3)}}
  catapult(176,-18);catapult(116,18);stone(108,-1,0);stone(172,1,.4);stone(214,-1,.7);
  // two knights ride at you with lances
  const rider=(s,x,ph,c)=>roam(g=>{part(g,ball(1.4,9),'#7a5232',0,2.8).scale.set(.9,.9,1.9);for(const a of[-.7,.7])for(const b of[-1.7,1.7])part(g,cyl(.28,2.4),'#5a3b2c',a,1.2,b);part(g,cyl(.5,2.4),'#7a5232',0,4.3,2.6,.6);part(g,ball(.7,7),'#7a5232',0,5.2,3.5).scale.set(.8,.8,1.6);part(g,cyl(1.3,1.6,1.2,8),c,0,3.6,0);part(g,cyl(.7,2,.8,8),IRON,0,5.2,0);part(g,ball(.6,8),IRON,0,6.7);part(g,cone(.3,1.2,5),c,0,7.7);part(g,cyl(.14,8,.28,6),GOLD,.9,5.2,4,Math.PI/2)},s,4,1.5,3.6,t=>[x,3.6,46-((t*15+ph)%92)],(t,g)=>{g.position.y=Math.abs(Math.sin(t*7+ph))*.5});
  rider(110,1,0,RED);rider(180,1,40,BLUE);
  // walls, moat and drawbridge
  for(const d of[-1,1]){box(262,268,Math.min(d*8,d*60),Math.max(d*8,d*60),-3,21,ST[0]);cren(262,264,d>0?14:-60,d>0?60:-14,21,ST[1]);for(let i=0;i<34;i++){const x=d*rr(15,58),y=rr(1,19);box(261.8,262,x,x+rr(1.4,2.8),y,y+.9,pick([ST[1],ST[2]]))}}
  solid(262,270,-W,-7.6,0,H);solid(262,270,7.6,W,0,H);solid(262,270,-7.6,7.6,17,H);
  tower(262,-12.4,5.2,28);tower(262,12.4,5.2,28);tower(290,-38,7,38,BLUE);tower(310,40,8,46);tower(262,58,6,30,BLUE);tower(262,-58,6,30);
  box(262,270,-8,8,17,25,ST[1]);cren(262,264,-7.6,8,25,ST[2]);box(261.7,262,-3.4,3.4,18.4,24,RED);box(261.6,261.8,-2.4,2.4,20.4,21.8,GOLD);box(261.6,261.8,-.7,.7,18.9,23.4,GOLD);
  for(let x=-7;x<8;x+=2.3)box(264,264.4,x,x+.45,14.6,17,DK);box(264,264.4,-7.6,7.6,15.4,15.8,DK);
  box(240,262,-60,60,-1,.16,'#3f9fc4');for(let s=240;s<262;s+=2.2)box(s,s+1.9,-5.4,5.4,.5,.9,'#a8743f');for(const d of[-1,1])limb([[241,d*5.4,1],[262,d*6.8,15.5]],.18,.18,DK);

  // The great hall
  hall({...ROOMS[1],a:270});box(270,588,-3.4,3.4,0,.08,RED);for(const d of[-1,1])box(270,588,Math.min(d*3.4,d*3.9),Math.max(d*3.4,d*3.9),0,.1,GOLD);
  for(let s=282,k=0;s<584;s+=20,k++)for(const d of[-1,1]){const c=k%2?RED:BLUE;box(s,s+2,Math.min(d*11.6,d*W),Math.max(d*11.6,d*W),0,H,ST[1]);limb([[s+1,d*11.6,14],[s+1,d*7,18],[s+1,0,19.6]],.6,.5,'#5a3b2c');
      glowing(()=>{const x=d>0?W-.16:-W,X=d>0?W:-W+.16,p=[RED,'#3b82d9',GOLD,'#4bb06a','#b06ad9'];for(let i=0;i<4;i++)for(let j=0;j<5;j++)box(s+6+i*2.2,s+8+i*2.2,x,X,5+j*2.2,7+j*2.2,p[(i*2+j*3)%5]);put(cyl(4.3,.2,4.3,14),'#ffdf8a',s+10.2,d*(W-.1),16.2,[0,0,1.57],[.55,1,1])});
      box(s-.1,s+.1,d*10.6-1.3,d*10.6+1.3,8.6,16,c);put(cone(1.3,2,4),c,s,d*10.6,7.8,[Math.PI,.785,0],[1,1,.1]);box(s-.2,s-.1,d*10.6-.4,d*10.6+.4,10,14,GOLD);box(s-.2,s-.1,d*10.6-1,d*10.6+1,11.8,12.7,GOLD)}
  const table=(a,x)=>{box(a,a+18,x-1.6,x+1.6,2.6,3.1,WOOD);solid(a,a+18,x-1.6,x+1.6,0,3.8);for(const z of[a+1,a+16])box(z,z+1,x-1.2,x+1.2,0,2.6,'#6d4530');for(let q=a+2;q<a+17;q+=3.2){put(cyl(.35,1,.5),GOLD,q,x+rr(-.8,.8),3.6);if(rnd()<.5)put(ball(.7,7),pick(['#c9772e',RED,'#4bb06a']),q+1.4,x+rr(-.6,.6),3.6)}};
  table(306,6);table(336,-7);table(388,-7);table(424,7);table(500,7);table(540,-7);
  const lustre=(s,o,ph,L=7)=>{const x=lineAt(s)[0]+o;swing(s,x,ph,.3,L,3,1.2,(g,l)=>{part(g,tor(2.8,.22),DK,0,-l,0,Math.PI/2);for(let i=0;i<8;i++){const a=i*.785;part(g,cyl(.2,.9),'#fff4dc',Math.cos(a)*2.8,-l+.6,Math.sin(a)*2.8);part(g,cone(.24,.8,5),'#ffc23c',Math.cos(a)*2.8,-l+1.4,Math.sin(a)*2.8,0,0,0,true)}for(let i=0;i<4;i++){const a=i*1.571;part(g,cyl(.08,3.6),DK,Math.cos(a)*1.4,-l+1.5,Math.sin(a)*1.4,Math.sin(a)*-.85,0,Math.cos(a)*.85)}})};
  lustre(306,3,0);lustre(346,-1,1.5);lustre(424,0,2);lustre(504,8,1);lustre(544,-1,3,6);
  const axe=(g,L)=>{part(g,cyl(.24,5),'#6d4530',0,-L+2);for(const d of[-1,1]){const m=part(g,new THREE.CylinderGeometry(2.9,2.9,.28,14,1,false,-.95,1.9),IRON,d*.3,-L,0);m.rotation.set(Math.PI/2,d>0?-Math.PI/2:Math.PI/2,0)}part(g,ball(.6,8),GOLD,0,-L)};
  const blade=(s,d,ph,o=9)=>{const[lx,ly]=lineAt(s);swing(s,lx+d*o,ph,.52,Math.min(12,H-ly+1),1.5,2.2,axe)};
  blade(328,1,0);blade(382,-1,2,9.6);blade(402,-1,.6);blade(464,1,1.4,9.8);blade(484,1,3);blade(526,-1,0);blade(566,-1,2);
  knight(292,-9.4,-1);knight(364,9.4,1);knight(446,5.8,1);knight(478,2.5,-1);knight(514,-6,-1);knight(560,9.4,1);

  // The dungeon
  hall(ROOMS[2]);holeWall(588,592,0,7.4,0,16.4,ST[1],DK);holeWall(878,882,0,7.4,0,16.4,ST[1],'#c9c2d6',60,-26,30);
  for(let s=594;s<876;s+=5)for(const d of[-1,1])for(let y=0;y<H;y+=2.5)if(rnd()<.5){const o=rr(.1,.6);box(s+(y%5?0:2.4),s+(y%5?0:2.4)+4.6,d>0?W-o:-W,d>0?W:-W+o,y,y+2.3,pick(['#7a7590','#645f7a','#847f9a']))}
  for(let s=602;s<874;s+=24)for(const d of[-1,1]){put(cyl(.2,1.6),'#6d4530',s,d*11.9,8.6);glowing(()=>put(cone(.75,2.2,6),'#ff9a3c',s,d*11.9,10.2));box(s+7,s+17,Math.min(d*12.6,d*W),Math.max(d*12.6,d*W),0,8,'#2f2a42');for(let q=s+7.4;q<s+17;q+=1.6)box(q,q+.35,d*12.4-.15,d*12.4+.15,0,8,'#a7adc0');box(s+7,s+17,d*12.4-.2,d*12.4+.2,7.6,8.1,'#a7adc0');if(rnd()<.6)glowing(()=>{for(const e of[-.35,.35])put(ball(.2,6),'#ffe14d',s+12+e,d*12.5,3)})}
  // gates of iron bars that rise and fall
  const portcullis=(s,ph)=>{const[lx,ly]=lineAt(s);for(const d of[-1,1]){const a=lx+d*5.6;box(s-1.2,s+1.2,d>0?a:-W-1,d>0?W+1:a,0,H,ST[2]);solid(s-1.2,s+1.2,d>0?a:-W,d>0?W:a,0,H)}box(s-1.3,s+1.3,lx-5.6,lx+5.6,18.4,H,ST[1]);
    roam(g=>{for(let i=-2;i<3;i++){part(g,cube(.5,16,.5),'#c3ccdc',i*2.4,0);part(g,cone(.45,1.4,4),IRON,i*2.4,-8.6,0,Math.PI)}for(let y=-6;y<8;y+=3)part(g,cube(11,.5,.4),'#a7adc0',0,y)},s,.6,5.6,8.8,t=>[lx,ly+3.9+8.8+2.6*(1+Math.sin(t*1.6+ph))])};
  portcullis(668,0);portcullis(745,2);portcullis(855,4);
  const mace=(s,d,ph,o=8.6)=>{const[lx,ly]=lineAt(s);swing(s,lx+d*o,ph,.42,Math.min(13,H-ly),1.7,1.7,(g,L)=>{part(g,ball(1.5,10),'#8f95ab',0,-L);for(const[x,y,z]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,.7,0],[.7,-.7,0],[-.7,-.7,0]]){const m=part(g,cone(.4,1.3,5),IRON,x*1.8,-L+y*1.8,z*1.8);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(x,y,z).normalize())}})};
  mace(612,1,0);mace(632,1,2);mace(650,1,1);mace(690,-1,0);mace(708,-1,3);mace(728,-1,1);mace(768,-1,2);mace(788,1,0);mace(806,1,1);mace(824,1,3);mace(840,1,2);
  const pil=(s,x,w=1.5)=>{box(s-w,s+w,x-w,x+w,0,H,ST[2],true);box(s-w-.3,s+w+.3,x-w-.3,x+w+.3,0,1.6,ST[1]);box(s-w-.3,s+w+.3,x-w-.3,x+w+.3,17.6,H,ST[1])};
  pil(620,3.4);pil(688,-5);pil(722,-1);pil(766,6);pil(798,3);pil(834,3.5);
  for(const[s,x]of[[640,6],[704,-6],[782,6.5],[866,-8]]){put(cyl(1.5,3.6,1.5,10),WOOD,s,x,1.8);for(const y of[.8,2.8])put(cyl(1.6,.3,1.6,10),DK,s,x,y);solid(s-1.4,s+1.4,x-1.5,x+1.5,0,3.8)}AIR.push([812,-5,0,3.6]);

  // The battlements: along the top of the wall, with the town far below
  const land=(a,b,c)=>{for(let s=a;s<b;s+=14)box(s,s+14,-60,60,-27,-26,c,false,.02)};
  const house=(s,x)=>{const w=rr(2.6,4),h=rr(5,8),c=pick(['#fff1dc','#f3dcc0','#e8c9a8']);box(s-w,s+w,x-w,x+w,-26,-26+h,c);put(cone(w*1.55,w*1.5,4),pick([RED,'#b5543f','#c9772e']),s,x,-26+h+w*.75,[0,.785,0]);box(s-w-.1,s-w,x-.6,x+.6,-26,-24,WOOD)};
  land(882,1290,'#86c069');for(let s=890;s<1286;s+=9)for(const d of[-1,1])for(let i=0;i<2;i++)rnd()<.75?house(s+rr(-2,2),d*(20+i*12+rr(-3,3))):oak(s,d*(20+i*12),1,-26);
  for(let s=882;s<1288;s+=8){box(s,s+8,-7,7,-26,-1,ST[0],false,.02);for(const d of[-1,1])box(s+1,s+5,d*7-.6,d*7+.6,-1,.9,ST[1])}
  for(const[s,x,r,h,c]of[[906,-4,2.8,9,BLUE],[944,-3,2.8,14,RED],[984,-5,2.8,12,GRN],[1026,3.4,2.8,16,RED],[1066,5.4,2.8,10,BLUE],[1106,-5,2.8,15,GRN],[1144,9.4,2.8,12,RED],[1186,5,2.8,14,BLUE],[1226,3,2.8,17,RED],[1266,6,2.8,10,GRN]])tower(s,x,r,h,c,-26);
  for(let s=900;s<1290;s+=46){tower(s,-30,5,8,RED,-26);tower(s+20,32,5,14,BLUE,-26)}
  // gate towers across the wall
  for(const s of[1085,1165]){const[x,y]=lineAt(s);holeWall(s-3,s+3,x,4.8,Math.max(0,y-5),Math.min(18.5,y+5),ST[1],GOLD,14,-26,24);cren(s-3,s-1.4,-14,14,24,ST[2]);flag(s,-8,25,RED,GOLD);flag(s,8,25,BLUE,GOLD);for(const d of[-1,1])box(s-3.2,s-3,x+d*8-1.2,x+d*8+1.2,8,16,d>0?RED:BLUE)}
  stone(975,-1,.5);stone(1015,1,.8);stone(1056,-1,.2);stone(1130,1,.6);stone(1212,-1,0);stone(1252,1,.4);catapult(1052,-18);
  // a windmill whose sails sweep past the wall
  {const s=1136,x=-14;put(cyl(5,36,3.6,10),'#fff1dc',s+5,x,-8);put(cone(4.4,5,10),RED,s+5,x,12.4);rotor(g=>{part(g,cyl(1,3),WOOD,0,0,1,Math.PI/2);for(let i=0;i<4;i++){const a=i*1.571,A=new THREE.Group();const u=Math.cos(a),v=Math.sin(a);part(g,cube(14,.5,.5),WOOD,u*7,v*7,0,0,0,a);part(g,cube(10,3,.15),'#fff4dc',u*8.6-v*1.4,v*8.6+u*1.4,.1,0,0,a);for(let k=0;k<4;k++)part(g,cube(.25,3,.25),WOOD,u*(5+k*2.6)-v*1.4,v*(5+k*2.6)+u*1.4,0,0,0,a)}},s,x,8,4,[5,8,11],1.4,.8)}
  AIR.push([1020,-4.5,-1,4]);AIR.push([1236,-4.5,-1,4]);

  // The wizard's tower
  hall(ROOMS[4]);holeWall(1288,1292,0,7.4,0,17,ST[1],GOLD,60,-26,30);holeWall(1560,1564,0,7.4,0,17,'#7a63ad',GOLD,46,-26,30);
  glowing(()=>{for(let i=0;i<110;i++)put(ball(rr(.08,.2),4),pick(['#ffffff','#ffe9a0','#bfe3ff']),rr(1294,1558),rr(-12.6,12.6),19.8);put(ball(1.6,10),'#fff0b0',1340,-8,18.6)});
  for(let s=1296;s<1552;s+=14)for(const d of[-1,1]){const a=d>0?W-1.7:-W,b=d>0?W:-W+1.7;for(const y of[0,4.2,8.4,12.6])box(s,s+12.4,a,b,y,y+.35,'#6d4530');for(const z of[s,s+12.2])box(z,z+.3,a,b,0,14.6,'#6d4530');for(const y of[.4,4.6,8.8])for(let q=s+.5;q<s+11.6;q+=.95){if(rnd()<.12){glowing(()=>put(ball(.55,8),pick(['#7dffb0','#ff9fd0','#5fe6ff']),q+.5,d*(W-.8),y+.7));q+=.6;continue}const h=rr(2,3.3);box(q,q+.8,d>0?W-1.5:-W+.2,d>0?W-.2:-W+1.5,y,y+h,pick(BOOK))}solid(s,s+12.4,a,b,0,14.6)}
  // books that flap about
  const tome=(s,ph,c,dy=4.8)=>{const[lx,ly]=lineAt(s),y=ly+dy;const w=[],g=roam(g=>part(g,cube(.4,.3,2.6),GOLD,0,0),s,1.3,1.8,.7,t=>[lx+Math.sin(t*1.1+ph)*7.5,clamp(y+Math.sin(t*2.3+ph)*.8,1.6,18)],(t,g)=>{w.forEach((m,i)=>m.rotation.z=(i?1:-1)*(.35+.5*Math.sin(t*6+ph)));g.rotation.y+=0});for(const d of[-1,1]){const h=new THREE.Group();part(h,cube(2.2,.18,3),c,d*1.1,0);part(h,cube(1.9,.34,2.7),'#fff4dc',d*1,.24);g.add(h);w.push(h)}};
  tome(1312,0,RED);tome(1348,2,BLUE,-4.8);tome(1386,1,GRN);tome(1422,3,RED,5.4);tome(1462,0,'#8d4fa8');tome(1500,2,BLUE,-4.8);tome(1540,1,GRN);
  // a model of the heavens: planets circle the middle, the line runs through it
  const orrery=(s,ph)=>{const[x,y]=lineAt(s);rotor(g=>{part(g,tor(8.2,.18),GOLD,0,0);part(g,tor(5,.12),GOLD,0,0);for(let i=0;i<3;i++){const a=i*2.0944,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.14,3.4),GOLD,u*6.6,v*6.6,0,0,0,a-1.571);part(g,ball(1.5,12),['#ff9e6d','#5fe6ff','#ffd97a'][i],u*8.2,v*8.2,0,0,0,0,true);if(i==2)part(g,tor(2.2,.2),'#c9a6e0',u*8.2,v*8.2,0,1.2)}},s,x,y,3,[5.6,8.2],1,.75,ph)};
  orrery(1404,0);orrery(1480,1);
  const stack=(s,x,n)=>{let y=0;for(let i=0;i<n;i++){const h=rr(.9,1.5),w=rr(1.5,2.1);box(s-w,s+w,x-w*.8,x+w*.8,y,y+h,pick(BOOK));box(s-w-.05,s-w+.2,x-w*.6,x+w*.6,y+.2,y+h-.2,'#fff4dc');y+=h}solid(s-1.9,s+1.9,x-1.6,x+1.6,0,y)};
  stack(1326,-1,9);stack(1352,-3,13);stack(1378,-1,7);stack(1440,1.5,12);stack(1452,3.5,8);stack(1516,-1,13);stack(1530,-4,8);
  for(const[s,x]of[[1366,-6],[1498,-6.5]]){put(ball(2.6,10),NAVY,s,x,2.2);put(tor(2.2,.4),DK,s,x,4,X90);glowing(()=>{put(cyl(2,.3),'#7dffb0',s,x,4);for(let i=0;i<5;i++)put(ball(rr(.3,.6),7),'#b0ffd0',s+rr(-1.2,1.2),x+rr(-1.2,1.2),rr(4.4,8))});solid(s-2.4,s+2.4,x-2.6,x+2.6,0,4.6);AIR.push([s,x,4.4,3.6])}
  AIR.push([1446,-5,0,3.6]);
  lustre(1544,7.5,0,6);

  // The dragon's sky
  land(1562,2170,'#c98f5f');for(let s=1572;s<2160;s+=9)for(const d of[-1,1])for(let i=0;i<3;i++)rnd()<.7?house(s+rr(-2,2),d*(10+i*13+rr(-3,3))):oak(s,d*(12+i*13),1,-26);
  for(let s=1570;s<2170;s+=30)for(const d of[-1,1])put(cone(rr(18,26),rr(34,52),7),pick(['#b5705f','#a5627a','#c07a5a']),s,d*rr(75,95),-8);
  for(const[s,x,r,h,c]of[[1582,4,2.8,14,RED],[1620,3,2.8,17,BLUE],[1660,6.5,2.8,10,GRN],[1704,-3.5,2.8,16,RED],[1744,-6,2.8,12,BLUE],[1788,4.6,2.8,17,GRN],[1826,4,2.8,13,RED],[1868,-5,2.8,16,BLUE],[1908,-6.5,2.8,14,RED],[1950,-7,2.8,16,GRN],[1988,-4.5,2.8,12,BLUE]])tower(s,x,r,h,c,-26);
  // the dragon winds around the line, so the safe way leads through its coils
  const dragon=(s0,c,belly,ph,R=8.2)=>{const N=15,l0=lineAt(s0);for(let i=N-1;i>=0;i--){const s=s0+i*3,l=lineAt(s),k=i<3?1.5:1.75*(1-(i-3)/16);const a=t=>t*.95+ph-i*.42;const p=t=>[l[0]+Math.cos(a(t))*R,clamp(l[1]+Math.sin(a(t))*R*.92,1.4,19.6)];
      roam(g=>{if(i){part(g,ball(k*1.25,9),c,0,0).scale.set(1,1,1.5);part(g,ball(k*1.05,8),belly,0,-k*.45).scale.set(.9,.8,1.4);part(g,cone(k*.5,k*1.5,4),GOLD,0,k*1.5,0)}
        else{part(g,ball(1.9,10),c,0,0).scale.set(1,.85,1.2);part(g,cube(2,1.1,3),c,0,-.2,-2.4);part(g,cube(1.7,.5,2.5),belly,0,-1.2,-2);for(const d of[-1,1]){part(g,cone(.4,2.6,6),GOLD,d*1.1,1.8,1,.7);part(g,ball(.5,8),'#ffe14d',d*1,.7,-1.2,0,0,0,true);part(g,ball(.24,6),NAVY,d*1.1,.75,-1.62);part(g,cone(.18,.7,4),'#ffffff',d*.7,-.9,-3.4,Math.PI)}part(g,cone(.9,4,7),'#ff9a3c',0,-.6,-6,Math.PI/2,0,0,true);part(g,cone(.5,2.6,6),'#ffe14d',0,-.6,-5.2,Math.PI/2,0,0,true)}
        if(i==4)for(const d of[-1,1]){const m=part(g,new THREE.BufferGeometry(),'#ffb08a',0,.8);m.geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-1.5,d*4,3.4,-1,d*7,1.6,1,0,0,-1.5,d*7,1.6,1,d*4,.4,2,0,0,-1.5,d*4,.4,2,0,0,2],3))}},
        s,i%2?0:1.5,k,k,p,(t,g)=>{g.rotation.z=i==4?0:Math.cos(a(t))*.4})}};
  dragon(1662,RED,'#ffc98a',0);dragon(1748,GRN,'#e6f0a8',2);dragon(1838,'#8d4fa8','#f0c0e0',4);
  stone(1606,1,0);stone(1732,-1,.5);stone(1888,1,.2);stone(1910,-1,.7);stone(1946,1,.1);stone(1976,-1,.6);
  AIR.push([1640,-5,-26,4]);AIR.push([1766,-3.5,-26,4]);AIR.push([1900,4,-26,4]);
  // the king's castle at the end
  {const s=LEN+90;for(const[x,r,h,c]of[[0,9,30,RED],[-16,6,20,BLUE],[16,6,22,BLUE],[-28,7,12,RED],[28,7,14,RED]])tower(s+(x?-4:6),x,r,h,c,-26);box(s-6,s+4,-30,30,-26,6,ST[1]);cren(s-6,s-4,-30,30,6,ST[2])}
  finishArch(-26);
}
