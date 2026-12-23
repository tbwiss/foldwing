// Dino valley: under long-necked dinosaurs, through a bone canyon and a crystal cave, past the great herd, up the lava slope
// Placement is (s along the course, x across, y up). Helpers such as box, put, roam and lineAt are in ../game.js
COURSES.push({theme:'time',id:'dino',n:'Dino valley',wind:'breeze',save:'best5',len:1680,pace:1.02,view:84,chip:'#a9c65a',build:buildDino,tubeColor:'#fff1d0',
  tubes:[[186,270,-4.6,5.4],[662,758,-3.8,3.4],[1334,1406,-2.2,3.4]],
  bends:[[62,112,35],[140,230,-60],[310,400,60],[475,550,-60],[570,640,60],[690,770,-60],[815,895,65],[920,1000,-65],[1080,1165,65],[1205,1290,-70],[1330,1410,60],[1440,1530,-65],[1555,1640,55]],
  rooms:[
   {n:'The fern valley',a:-40,b:480,fog:'#ffdca0',open:1,far:420},
   {n:'The bone canyon',a:480,b:800,fog:'#f5b98a',open:1},
   {n:'The crystal cave',a:800,b:1064,fog:'#4a3f80',wall:'#6a5a96',floor:'#574a82',ceil:'#4c4178'},
   {n:'The great herd',a:1064,b:1400,fog:'#c4ead6',open:1,far:400},
   {n:'The lava slope',a:1400,b:1840,fog:'#ee8560',open:1,far:420}],
  hoops:[[40,0,8],[82,4,10],[128,0,5.5],[168,-5,9],[208,-5,12],[250,2,9],[292,1,5.5],[332,5,10],[372,5,13],[412,-2,8],[454,0,5.5],[494,0,10],[534,-5,7],[574,5,8],[614,5,12],[654,0,7],[694,-5,10],[734,-4,13],[770,2,8],[800,0,8],[842,5,7],[882,5,12],[922,-4,9],[962,-5,6],[1000,1,11],[1034,4,9],[1064,0,8],[1106,-5,10],[1146,-4,6],[1188,2,6],[1230,5,10],[1270,5,13],[1312,-2,7],[1352,-5,10],[1390,0,11],[1430,5,8],[1470,5,12],[1510,-4,9],[1550,-5,13],[1590,3,8],[1630,5,11],[1668,0,9]]});

function buildDino(){
  const FERN=['#2f8f5b','#4bb06a','#1f7a5c'];
  const fern=(s,x,k)=>{spokes(8,5*k,1.15,.8*k,FERN,s,x,.2,rnd()*3);spokes(5,4*k,.6,.6*k,'#6cc97c',s,x,.3,rnd()*3)};
  const cycad=(s,x,h)=>{put(cyl(1.1,h,.8,7),'#8a5a3c',s,x,h/2);for(let y=1.4;y<h;y+=2.2)put(cyl(1.15,.4,1.2,7),'#6d4530',s,x,y);spokes(9,6,1.5,.9,FERN,s,x,h,rnd()*3);spokes(6,4.5,.85,.7,'#6cc97c',s,x,h,rnd()*3)};
  const greens=(a,b,gap)=>{for(let s=a;s<b;s+=gap)for(const d of[-1,1]){fern(s+rr(-3,3),d*rr(13.5,18),rr(.8,1.5));if(rnd()<.7)cycad(s+rr(-3,3),d*rr(18,34),rr(9,20))}};
  // A long-necked dinosaur across the course: fly under its belly
  const longneck=(s,cx,d,c,belly,spot)=>{const X=v=>cx+d*v;
    put(ball(5.2,14),c,s,cx,15,[0,0,0],[1.75,.92,.95]);put(ball(5,12),belly,s,cx,13.7,[0,0,0],[1.55,.75,.85]);
    for(const x of[-5.6,5.6])for(const z of[-2.6,2.6]){limb([[s+z,X(x),13],[s+z,X(x*1.04),6],[s+z,X(x),0]],1.75,1.25,c);for(let t=-1;t<2;t++)put(ball(.45,6),'#fff1d0',s+z-1.2,X(x)+t*.75,.4)}
    limb([[s,X(7),16.5],[s-.5,X(11),19.5],[s-1.2,X(14),24],[s-2.2,X(15.6),29],[s-3.4,X(17),33]],3,1.15,c);
    put(ball(1.9,10),c,s-3.8,X(18.6),33.6,[0,0,0],[1.5,.85,.95]);for(const z of[-1,1])put(ball(.42,7),'#23305e',s-3.8+z*1.45,X(18.6),34.4);
    limb([[s,X(-7),15.5],[s+.6,X(-12),13],[s+1.6,X(-17),9],[s+3,X(-22),5.5],[s+4,X(-27),4.6]],2.9,.35,c);
    for(let i=0;i<11;i++){const a=rr(-6.5,6.5);put(ball(rr(.6,1.3),7),spot,s-4.4*Math.sqrt(1-(a/9)**2),X(a),rr(15.5,18),[0,0,0],[1,.8,.3])}
    for(const x of[-5.6,5.6])solid(s-4,s+4,cx+x-1.5,cx+x+1.5,0,12);solid(s-4,s+4,cx-8.5,cx+8.5,10.7,H);if(cx+d*11<W)solid(s-3,s+3,Math.min(X(8),X(12)),Math.max(X(8),X(12)),14.5,H)};
  // One that stands beside the course and swings its neck in and out
  const grazer=(s,d,c,belly,ph)=>{const px=d*17,py=13;put(ball(6,12),c,s,d*24,11.5,[0,0,0],[1.6,.95,1]);put(ball(5.6,10),belly,s,d*24,10,[0,0,0],[1.5,.8,.9]);for(const x of[19,28])for(const z of[-3,3])limb([[s+z,d*x,10],[s+z,d*x,0]],1.8,1.4,c);limb([[s,d*32,12],[s+2,d*40,8],[s+4,d*48,5]],3,.5,c);
    const a=t=>.1+.62*Math.sin(t*1.1+ph),L=17;roam(g=>{for(let i=0;i<6;i++)part(g,cyl(2.6-i*.24,3.4,2.4-i*.24,8),c,-d*(1+i*2.7),0,0,0,0,d*Math.PI/2);part(g,ball(2,9),c,-d*L,0).scale.set(1.5,.85,1);for(const z of[-1.5,1.5])part(g,ball(.42,6),'#23305e',-d*(L-.4),.9,z);part(g,cube(1.6,.2,2),'#23305e',-d*(L+2),-.5)},s,0,0,0,()=>[px,py],(t,g)=>{g.rotation.z=-d*a(t)});
    for(const[r,w]of[[L,1.9],[L-4.5,1.5],[L-9,1.7]])solid(s-1.6,s+1.6,-w,w,-1.4,1.4,t=>[px-d*Math.cos(a(t))*r,py+Math.sin(a(t))*r])};
  const ptero=(s,ph,c,dy=4.6,sp=.9)=>{const[lx,ly]=lineAt(s),y=Math.min(17.4,ly+dy);const w=[];const g=roam(g=>{part(g,ball(.9,8),c,0,0).scale.set(.7,.7,1.7);part(g,cone(.4,2.6,5),'#ffd97a',0,.3,-2.2,-Math.PI/2);part(g,cone(.35,1.8,4),'#e4483b',0,1.1,-.4,.9)},s,1.6,3.6,.7,t=>[lx+Math.sin(t*sp+ph)*8,y+Math.sin(t*2+ph)*.7],(t,g)=>{g.rotation.z=-Math.cos(t*sp+ph)*.35;w.forEach((m,i)=>m.rotation.z=(i?1:-1)*Math.sin(t*6+ph)*.5)});
    for(const d of[-1,1]){const m=new THREE.Mesh(new THREE.BufferGeometry(),mat(c));m.geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-1.1,d*3,.7,-.9,0,0,1.2,d*3,.7,-.9,d*5.6,0,.7,d*2.6,0,.5],3));m.geometry.computeVertexNormals();g.add(m);w.push(m)}};
  const nest=(s,x)=>{put(tor(2.6,.8),'#a97a4a',s,x,.7,X90);for(let i=0;i<4;i++)put(ball(1.05,9),['#fff1d0','#cfe6f0'][i%2],s+Math.cos(i*1.6)*1.1,x+Math.sin(i*1.6)*1.1,1.6,[0,0,0],[.85,1.2,.85]);solid(s-2.6,s+2.6,x-2.6,x+2.6,0,2.4)};
  const volcano=(vs,vx,k=1)=>{put(cyl(62*k,70*k,12*k,9),'#8a4a4a',vs,vx,30*k);put(cyl(30*k,22*k,12.6*k,9),'#a35a4f',vs,vx,55*k);glowing(()=>{put(cyl(10*k,3*k),'#ffb03c',vs,vx,66*k);for(const a of[1.2,1.75,2.4])limb([[vs-Math.sin(a)*11*k,vx+Math.cos(a)*11*k,65*k],[vs-Math.sin(a)*24*k,vx+Math.cos(a)*24*k,46*k],[vs-Math.sin(a+.1)*36*k,vx+Math.cos(a+.1)*36*k,30*k]],1.6*k,2.2*k,'#ff7a2a')});for(let i=0;i<9;i++)put(ball((6+i*1.7)*k,8),i%2?'#d9a59a':'#c48f8a',vs+i*3,vx-i*4,(72+i*7)*k)};

  // The fern valley
  groundStrip(-40,480,'#a9c65a','#8fb64f',0,.02);for(let s=-40;s<480;s+=12)box(s,s+12,-34,-22,-1,.25,'#4fc3cf');
  greens(-30,470,10);volcano(400,95);nest(92,8.5);nest(190,3);nest(352,-3);nest(420,6);
  longneck(128,0,1,'#5aa7a0','#cfe6c4','#3f857f');longneck(292,1,-1,'#e08a5a','#ffe0b0','#b9653d');longneck(454,0,1,'#8f7ac0','#e3d6f3','#6b57a0');
  grazer(208,1,'#7fb35a','#dff0bd',0);grazer(372,-1,'#d9a441','#ffeec0',2);
  ptero(100,0,'#c9553f');ptero(178,2,'#c9553f',-4.6);ptero(246,1,'#7a4a8a');ptero(334,3,'#c9553f',4.6,1.1);ptero(414,0,'#7a4a8a',5);

  // The bone canyon
  const ROCK=['#d98a5a','#e39a66','#c97a50','#efae78'];
  groundStrip(480,800,'#eec08a','#d98a5a',0,.02);
  for(let s=482;s<800;s+=11)for(const d of[-1,1]){const h=rr(15,34);for(let y=0,i=0;y<h;y+=6,i++)box(s,s+11.2,Math.min(d*(13.6+i*.9+rr(0,1.4)),d*34),Math.max(d*(13.6+i*.9+rr(0,1.4)),d*34),y,Math.min(h,y+6),ROCK[(i+(d>0?1:0))%4],false,.02)}
  const pillar=(s,x,h,r=1.9)=>{for(let y=0,i=0;y<h;y+=3.4,i++)put(cyl(r*rr(.8,1.15),3.5,r*rr(.8,1.1),7),ROCK[i%4],s,x,y+1.7);if(h<H-1)put(cyl(r*1.6,1.6,r*1.3,7),ROCK[3],s,x,h+.6);solid(s-r*.9,s+r*.9,x-r,x+r,0,h+1.2)};
  pillar(516,6,16);pillar(552,6.5,20);pillar(556,-6.5,9);pillar(594,-1,18);pillar(612,-3.5,12);pillar(714,1.5,18);pillar(742,4,20);pillar(772,-6,14);
  const BONE='#fff1d8';
  for(let i=0;i<7;i++){const s=642+i*5.6,x=lineAt(s)[0],r=7.2+Math.sin(i*.42)*1.3;put(tor(r,.5,Math.PI),BONE,s,x,2.6,[0,0,0],[1,1.05,1]);for(const d of[-1,1]){put(cyl(.5,3,.5,7),BONE,s,x+d*r,1.3);solid(s-.5,s+.5,x+d*r-.6,x+d*r+.6,0,6)}put(ball(1.1,7),BONE,s,x,3+r*1.05);solid(s-.6,s+.6,x-2,x+2,2+r*1.05,5+r*1.05)}
  {const s=618,x=-9.5;put(ball(3,10),BONE,s,x,3,[0,0,0],[1,.9,1.5]);box(s-6,s-2,x-1.6,x+1.6,.6,1.6,BONE);for(const d of[-1,1])put(ball(.8,8),'#6d4530',s-2.4,x+d*1.6,3.8);solid(s-6,s+3.5,x-2.6,x+2.6,0,5.4)}
  // a T. rex behind the rocks that snaps at passing planes
  const trex=(s,d,ph)=>{const x=t=>d*(12.6-4.6*Math.max(0,Math.sin(t*1.5+ph)));const c='#7d9a4a';put(ball(5,10),c,s+3,d*18.5,8,[0,0,0],[1.1,1.3,1]);
    roam(g=>{for(let i=0;i<3;i++)part(g,ball(2.4,8),c,d*(3.4+i*2.4),-.6-i*.7);part(g,cube(5.4,2.2,3.6),c,-d*.6,1.1);part(g,cube(3.4,1.3,3.2),'#91ad5a',-d*2,2.4).rotation.z=d*.18;part(g,cube(4.8,.9,3.2),c,-d*.4,-2,0,0,0,d*.22);part(g,cube(4.4,.4,2.8),'#e4483b',-d*.4,-1.2,0,0,0,d*.12);for(let i=0;i<5;i++)for(const z of[-1.5,1.5]){part(g,cone(.28,.9,4),'#ffffff',-d*(3-i*1),-.3,z,Math.PI);part(g,cone(.24,.8,4),'#ffffff',-d*(2.4-i*1),-1.1,z)}for(const z of[-1.9,1.9])part(g,ball(.5,7),'#ffc93c',d*.6,2.1,z,0,0,0,true)},s,2,3.2,2.6,t=>[x(t),7+Math.sin(t*1.5+ph)*.6])};
  trex(576,-1,0);trex(690,1,2);trex(734,1,4);
  ptero(536,1,'#7a4a8a',5.2);ptero(700,0,'#c9553f',5);ptero(766,2,'#c9553f',-4.8);AIR.push([590,5,0,4]);

  // The crystal cave
  hall(ROOMS[2]);wallGate(800,8,16.5,'#8a6a80','#ffd9a0',46,30);wallGate(1064,8,16.5,'#7d8f7a','#a9e0b0',46,30);
  const GEM=['#7ff0e0','#ff9fd0','#ffe08a','#9fb8ff'],spike=(s,x,h,r,up,hard)=>{const c=pick(['#7a69a8','#8474b4','#6f5f9c']);put(cone(r,h,7),c,s,x,up?h/2:H-h/2,up?[0,0,0]:[Math.PI,0,0]);if(hard)for(const[k,w]of[[0,.75],[.45,.42]])solid(s-r*w,s+r*w,x-r*w,x+r*w,up?h*k:H-h*(k+.5),up?h*(k+.5):H-h*k)};
  const gems=(s,x,y0,k,c)=>{glowing(()=>{for(let i=0;i<5;i++)put(new THREE.CylinderGeometry(.08*k,.55*k,rr(2,4)*k,5),c,s+rr(-.8,.8)*k,x+rr(-.8,.8)*k,y0+1.2*k,[rr(-.5,.5),0,rr(-.5,.5)])})};
  for(let s=806;s<1060;s+=7)for(const d of[-1,1]){spike(s+rr(-2,2),d*rr(9.5,12.8),rr(2.5,7),rr(1.2,2.2),rnd()<.5,false);if(rnd()<.45)gems(s,d*rr(10.5,12.4),0,rr(.8,1.4),pick(GEM));put(ball(rr(2,3.6),7),'#5f5190',s,d*13.6,rr(2,18))}
  for(const[s,x,h,up]of[[826,-3,13,1],[862,0,14,0],[884,-2,12,1],[900,6,9,0],[940,5.8,15,1],[958,4,13,0],[978,-8,12,0],[986,5,10,1],[1016,-4,14,1],[1036,-3,13,0]]){spike(s,x,h,2.2,up,true);gems(s-2,x+1.8,up?0:0,.8,pick(GEM))}
  const bat=(s,ph)=>{const[lx,ly]=lineAt(s);const w=[],g=roam(g=>{part(g,ball(.8,7),'#2f2752',0,0);for(const d of[-1,1]){part(g,cone(.25,.7,4),'#2f2752',d*.4,.8);part(g,ball(.16,5),'#ffe14d',d*.3,.15,-.75,0,0,0,true)}},s,1,1.7,.8,t=>[lx+Math.sin(t*1.3+ph)*7.5,clamp(ly+4.4+Math.sin(t*2.6+ph)*1.4,2,17.5)],t=>w.forEach((m,i)=>m.rotation.z=(i?1:-1)*Math.sin(t*14+ph)*.6));for(const d of[-1,1]){const m=new THREE.Mesh(new THREE.BufferGeometry(),mat('#4a3f80'));m.geometry.setAttribute('position',new THREE.Float32BufferAttribute([0,.3,-.4,d*2.3,.8,0,0,-.4,.4],3));m.geometry.computeVertexNormals();g.add(m);w.push(m)}};
  bat(846,0);bat(906,2);bat(930,4);bat(990,1);bat(1022,3);
  AIR.push([868,5,0,3.6]);gems(868,5,0,.8,'#ffe08a');

  // The great herd
  groundStrip(1064,1400,'#8fcf7a','#79bd6c',0,.02);for(let s=1066;s<1400;s+=12)box(s,s+12,22,40,-1,.25,'#4fc3cf');greens(1070,1396,12);
  // a giant walking past: only its legs reach down to the course
  const giant=(s,cx,c,belly)=>{put(ball(12,14),c,s,cx,30,[0,0,0],[1,.75,2.2]);put(ball(11,12),belly,s,cx,28,[0,0,0],[.9,.7,2]);limb([[s-22,cx,33],[s-34,cx+4,40],[s-42,cx+9,52]],6,3,c);put(ball(4.4,10),c,s-45,cx+10,54,[0,0,0],[1,.8,1.6]);limb([[s+22,cx,30],[s+36,cx-5,24],[s+50,cx-12,20]],6,.8,c);
    for(const[ds,x,ph]of[[-18,-6.8,0],[-18,6.8,3.14],[16,-6.8,3.14],[16,6.8,0]]){const l=lineAt(s+ds)[0];roam(g=>{part(g,cyl(2.3,24,3,9),c,0,1.5);part(g,cyl(2.7,1.8,2.4,9),c,0,-10.6);for(let i=-1;i<2;i++)part(g,ball(.8,6),'#fff1d0',i*1.5,-11,-2.2)},s+ds,2.4,2.4,11.6,t=>[l+x,11.5+6*Math.max(0,Math.sin(t*1.8+ph))])}};
  giant(1188,2,'#6f93b8','#c4d9ea');giant(1312,-2,'#b87a8f','#f0ccd6');
  const trike=(s,x,ph,c)=>roam(g=>{part(g,ball(2.4,9),c,0,3).scale.set(1,.9,1.6);for(const a of[-1,1])for(const b of[-1,1])part(g,cyl(.7,2.4,.7,7),c,a*1.4,1.2,b*2);part(g,cyl(2.4,.5,2.4,10),'#ff9a6a',0,4.4,3.6,1.2);part(g,ball(1.5,8),c,0,3.4,4.8).scale.set(1,.9,1.4);for(const a of[-1,1]){part(g,cone(.3,2.6,6),'#fff1d0',a*.9,5,5.8,1.1);part(g,ball(.25,6),'#23305e',a*1.2,4,5.6)}part(g,cone(.3,1.2,6),'#fff1d0',0,3.8,7,1.1)},s,5,2.4,3,t=>[x,0+3,44-((t*9+ph)%88)],(t,g)=>{g.position.y=Math.abs(Math.sin(t*6+ph))*.4});
  trike(1110,5,0,'#c98a4a');trike(1146,-9,40,'#a9744a');trike(1240,-5.5,20,'#c98a4a');trike(1354,5.5,60,'#a9744a');
  grazer(1230,-1,'#5aa7a0','#cfe6c4',1);grazer(1270,-1,'#e08a5a','#ffe0b0',3);grazer(1108,1,'#8f7ac0','#e3d6f3',0);
  ptero(1150,0,'#c9553f',5);ptero(1250,2,'#7a4a8a',-5);ptero(1356,1,'#c9553f',5);AIR.push([1256,5,0,4]);nest(1166,8);nest(1334,-9);

  // The lava slope
  const BAS=['#5a3f52','#6b4a5a','#4d3648'];
  groundStrip(1400,1840,'#7a5060','#5a3f52',0,.02);
  glowing(()=>{for(let s=1402;s<1836;s+=8){const m=Math.sin(s*.03)*4;box(s,s+8.2,m-2.4,m+2.4,0,.12,'#ff8a2a');box(s,s+8.2,m-1.2,m+1.2,.1,.2,'#ffd23c')}for(let s=1410;s<1830;s+=26)for(const d of[-1,1])box(s,s+20,d*20-1.6,d*20+1.6,.1,.3,'#ff7a2a')});
  for(let s=1402;s<1830;s+=8)for(const d of[-1,1])for(let i=0;i<2;i++){const h=rr(3,12)*(1+i);put(cyl(2.3,h,2.1,6),pick(BAS),s+rr(-2,2),d*(15.6+i*4.4),h/2)}
  const col=(s,x,h)=>{for(const[a,b,k]of[[0,0,1],[1.6,1.2,.8],[-1.4,1.3,.65],[.3,-1.8,.72]])put(cyl(1.25,h*k,1.2,6),pick(BAS),s+a,x+b,h*k/2);solid(s-2,s+2,x-2.4,x+2.4,0,h*.8);solid(s-1.1,s+1.1,x-1.2,x+1.2,0,h)};
  col(1414,-4,14);col(1452,-2,17);col(1490,-7,12);col(1490,11,18);col(1530,4,16);col(1566,4.5,20);col(1572,-7,10);col(1612,-4,18);col(1648,-4,13);
  // jets of lava that rise and sink
  const jet=(s,x,ph)=>{roam(g=>{part(g,cyl(1.1,16,1.5,9),'#ff7a2a',0,-8,0,0,0,0,true);part(g,ball(1.9,9),'#ffd23c',0,0,0,0,0,0,true);for(let i=0;i<5;i++)part(g,ball(.6,6),'#ffb03c',Math.cos(i*1.3)*2,-.4-i%2,Math.sin(i*1.3)*2,0,0,0,true)},s,1.4,1.5,8,t=>[x,-8+15*Math.max(0,Math.sin(t*1.25+ph))],(t,g)=>{g.position.y+=8});put(tor(2,.7),'#4d3648',s,x,.3,X90)};
  for(const[s,o,ph]of[[1436,-6,0],[1474,-6,2],[1508,6,1],[1546,6.5,3],[1586,-6,0],[1600,6,2],[1628,-6,4]]){jet(s,clamp(lineAt(s)[0]+o,-11,11),ph)}
  // glowing rocks thrown across
  for(const[s,d,ph]of[[1460,1,0],[1520,-1,1.4],[1580,1,.6],[1640,-1,2]]){const y=lineAt(s)[1];roam(g=>{part(g,new THREE.IcosahedronGeometry(1.5,0),'#5a3f52',0,0);part(g,new THREE.IcosahedronGeometry(1.25,0),'#ff7a2a',.35,.35,.35,0,0,0,true)},s,1.2,1.3,1.3,t=>{const u=((t/3.6+ph)%1);return[d*(-15+30*u),y+5.5-Math.abs(u-.5)*(y+5)*1.6]},(t,g)=>{g.rotation.z=t*3;g.rotation.x=t*2})}
  ptero(1550,0,'#3f2f45',5);AIR.push([1500,-4,0,3.8]);AIR.push([1616,4.5,0,3.8]);
  volcano(LEN+158,-6,.9);
  finishArch(0);
}
