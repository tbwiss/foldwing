// Big city: from the avenue through subway, store and building site to the skyline
// Placement is (s along the course, x across, y up). Helpers such as box, put and solid are in ../game.js
COURSES.push({id:'city',n:'Big city',wind:'sky',save:'best4',len:1650,sub:'Race six rivals from the avenue to the skyline',chip:'#ff9f8a',build:buildCity,tubeColor:'#5b6480',
  tubes:[[564,632,-.5,4.3],[1086,1164,4.5,7.6],[1350,1428,1.5,8.7]],
  bends:[[80,160,60],[190,270,-60],[310,400,65],[430,520,-70],[600,680,50],[700,780,-55],[830,920,60],[950,1040,-50],[1100,1190,-60],[1230,1320,65],[1370,1450,-55],[1500,1600,45]],
  rooms:[
   {n:'The avenue',a:-40,b:280,fog:'#ffdcae',open:1},
   {n:'The subway',a:280,b:560,fog:'#8fa7b8',wall:'#eef0e6',floor:'#5a6075',ceil:'#a9b7c4'},
   {n:'The department store',a:560,b:800,fog:'#f7a9b8',wall:'#f9b7c3',floor:'#fff1ea',ceil:'#ffe1e1'},
   {n:'The building site',a:800,b:1060,fog:'#a6dde2',open:1,deep:-29},
   {n:'The skyline',a:1060,b:1810,fog:'#f79a86',open:1,deep:-45,lux:.95}],
  hoops:[[40,0,8],[82,5,9],[122,5,6],[165,-4,8],[205,-6,12],[245,3,9],[280,0,8],[318,-5,8],[355,-6,10],[395,-1,13],[435,-5,7],[475,-6,11],[515,0,13],[560,0,8],[600,5,9],[640,-4,7],[680,-5,12],[720,4,8],[760,5,11],[800,0,8],[840,-5,10],[880,-3,14],[920,5,9],[960,4,7],[1000,-4,11],[1035,-5,7],[1080,0,10],[1125,5,13],[1170,5,8],[1215,-4,10],[1260,-6,13],[1300,2,8],[1345,6,11],[1390,3,14],[1430,-5,9],[1475,-5,12],[1520,3,8],[1560,5,11],[1600,-2,9],[1638,0,9]]});

function buildCity(){
  const WALLS=['#f2a07b','#e98a8f','#f6c177','#8fb7c9','#d9789a','#b9c98f'];
  // A building with rows of windows on the side that faces the course
  const block=(s,L,x,w,y0,h,c,lit=.35,glass='#5f7fa0')=>{box(s,s+L,x-w,x+w,y0,h,c);box(s-.4,s+L+.4,x-w-.4,x+w+.4,h,h+.9,'#fff1dc');const d=x>0?-1:1,f=x+d*w;for(let q=s+1.8;q<s+L-2;q+=4.2)for(let y=Math.max(y0+3,-26);y<h-3;y+=4.6){const on=rnd()<lit;if(on)glow=true;box(q,q+2.4,Math.min(f,f+d*.14),Math.max(f,f+d*.14),y,y+2.8,on?'#ffe9a0':glass);glow=false}};
  const car=(g,c)=>{part(g,cube(3.2,1.3,6.4),c,0,1.3);part(g,cube(2.7,1.2,3.4),'#dff1f7',0,2.5,.2);part(g,cube(2.8,.25,3.2),c,0,3.2,.2);for(const a of[-1,1])for(const b of[-1,1]){part(g,cyl(.65,.5),'#2b2f42',a*1.5,.65,b*2,0,0,Math.PI/2);part(g,cube(.6,.4,.1),b<0?'#fff6c9':'#ff5a4a',a*1.05,1.4,b*3.22,0,0,0,true)}};
  const parked=(s,x,c)=>{box(s-3.2,s+3.2,x-1.6,x+1.6,.65,1.95,c);box(s-1.7,s+1.8,x-1.35,x+1.35,1.95,3.1,'#dff1f7');box(s-1.6,s+1.7,x-1.4,x+1.4,3.1,3.35,c);for(const a of[-1,1])for(const b of[-1,1])put(cyl(.65,.5),'#2b2f42',s+b*2,x+a*1.5,.65,[0,0,Math.PI/2]);solid(s-3.2,s+3.2,x-1.6,x+1.6,0,3.3)};

  // The avenue
  groundStrip(-40,280,'#7f8699','#c9bfae',0,.01);
  for(let s=-38;s<278;s+=9)box(s,s+5,-.25,.25,0,.06,'#fff4dc');for(const d of[-1,1])box(-40,280,Math.min(d*11.6,d*W),Math.max(d*11.6,d*W),0,.5,'#e6dccb');
  for(let s=-40;s<278;s+=20)for(const d of[-1,1]){block(s,19.6,d*22,6,0,rr(26,46),pick(WALLS));const c=pick(['#e4483b','#3d6fd1','#2f9e5b','#ffc93c']),x=d*15.2;for(let i=0;i<8;i++)put(cube(2.45,.25,3.4),i%2?'#ffffff':c,s+1.4+i*2.4,x,5.4,[0,Math.PI/2,0].map((v,k)=>k==1?v:v));glowing(()=>box(s+2,s+17,Math.min(d*16-d*.2,d*16),Math.max(d*16-d*.2,d*16),.6,4.6,'#ffe9b8'))}
  for(let s=0;s<275;s+=34)for(const d of[-1,1]){put(cyl(.18,9),'#3f465e',s,d*12.3,4.5);put(ball(.7,8),'#fff6c9',s,d*12.3,9.2)}
  parked(58,-9.6,'#e4483b');parked(70,-9.6,'#5fbf9a');parked(100,9.6,'#ffc93c');parked(150,9.6,'#3d6fd1');parked(215,9.6,'#ff9a3c');parked(236,-9.6,'#b78bff');
  const bus=(s,x,c)=>{box(s,s+18,x-2.4,x+2.4,.8,7.4,c);box(s+.6,s+17.4,x-2.5,x+2.5,3.6,6,'#dff1f7');for(let q=s+2.8;q<s+17;q+=3)box(q,q+.3,x-2.55,x+2.55,3.6,6,c);box(s-.1,s+.3,x-2,x+2,3,6.2,'#dff1f7');box(s-.2,s,x-1.6,x+1.6,6.4,7.1,'#ffffff');for(const q of[s+3.4,s+14.6])for(const d of[-1,1])put(cyl(.95,.5),'#2b2f42',q,x+d*2.2,.95,[0,0,Math.PI/2]);solid(s,s+18,x-2.4,x+2.4,0,7.4)};
  bus(112,-5.4,'#e4483b');bus(186,2.6,'#ffc93c');
  for(const[s,d]of[[92,-1],[176,1],[258,-1]]){put(cyl(.25,15),'#3f465e',s,d*12.4,7.5);box(s-.2,s+.2,Math.min(d*12.4,d*3),Math.max(d*12.4,d*3),14.6,15,'#3f465e');for(const x of[d*4,d*8]){box(s-.6,s+.6,x-.8,x+.8,10.9,14.6,'#3f465e');['#ff5a4a','#ffc93c','#5fe08a'].forEach((c,i)=>glowing(()=>put(ball(.5,8),c,s-.6,x,13.9-i*1.15)));solid(s-.6,s+.6,x-.8,x+.8,10.9,15)}}
  {const c=['#e4483b','#ffc93c','#3d6fd1','#ff7aa2','#5fe0a0'];for(let i=0;i<9;i++){const s=136+rr(-1.6,1.6),x=-3.6+rr(-1.6,1.6),y=11.5+rr(-1.8,1.8);put(ball(1.1,9),c[i%5],s,x,y,[0,0,0],[1,1.2,1]);box(s,s+.06,x,x+.06,y-7,y-1,'#fff4dc')}solid(134,138,-5.8,-1.4,9.2,14.6)}
  for(const[s0,ph,c]of[[60,0,'#5fbf9a'],[230,3,'#ff7aa2']]){const g=new THREE.Group();car(g,c);g.rotation.y=Math.PI;const ds=t=>50-((t*16+ph*20)%110);mover(g,s0,-1.6,0,t=>{const s=s0+ds(t);world(s,-1.6,0,g.position);g.rotation.y=Math.PI-at(s)[2]});solid(s0-3.3,s0+3.3,-3.2,0,0,3.3,t=>[0,0,ds(t)])}

  // The subway
  hall(ROOMS[1]);wallGate(280,8,16.5,'#5b6480','#ffc93c',50,26);wallGate(560,8,16.5,'#5b6480','#ffc93c');
  glowing(()=>{box(277.9,278.1,-5,5,20,24,'#ffc93c')});box(277.6,277.9,-3.8,3.8,20.8,23.2,'#3f465e');
  for(const d of[-1,1])for(const[y,c]of[[5.2,'#2f7f9e'],[12,'#2f7f9e']])box(282,558,d>0?W-.15:-W,d>0?W:-W+.15,y,y+.8,c);
  for(let s=290;s<552;s+=26){box(s,s+11,-W,-W+.2,6.6,11.2,pick(['#e4483b','#ffc93c','#5fbf9a','#ff7aa2']));put(ball(1.4,8),'#ffffff',s+4+rr(-1,1),-W+.3,8.8,[0,0,0],[1.4,1.2,.12].map((v,i)=>[.15,1.2,1.4][i]))}
  box(283,557,3.6,W,0,.12,'#3b4054');for(const x of[5.6,10.2])box(283,557,x-.18,x+.18,.1,.55,'#c9d3e0');for(let s=284;s<556;s+=3.4)box(s,s+1,4.4,11.4,.05,.3,'#7a5a44');
  box(283,557,2.9,3.6,0,.9,'#ffc93c');
  for(let s=300;s<552;s+=36){box(s,s+1.4,2.9,4.1,0,H,'#2f7f9e');solid(s,s+1.4,2.9,4.1,0,H)}
  for(let s=288;s<552;s+=14)glowing(()=>box(s,s+8,-4.5,-3.7,19.6,19.9,'#ffffff'));
  for(const s of[338,452]){box(s,s+.6,-9,0,15.2,17.8,'#3f465e',true);glowing(()=>box(s-.1,s,-8.4,-.6,15.8,17.2,'#ffc93c'));for(const x of[-8,-1])box(s+.2,s+.4,x,x+.2,17.8,H,'#3f465e')}
  for(const[s,x]of[[330,-10.5],[376,-10.5],[460,-10.5],[530,-10.5]]){box(s,s+7,x-1,x+1,1.3,1.9,'#c9772e');for(const q of[s+.6,s+5.8])box(q,q+.6,x-.9,x+.9,0,1.3,'#3f465e');solid(s,s+7,x-1,x+1,0,2)}
  box(408,416,-W,-8.4,0,8,'#e4483b',true);box(409,415,-8.4,-8.2,3,6.6,'#fff4dc');box(407.6,416.4,-W,-8,8,8.7,'#ffffff');
  { // trains keep coming the other way
    for(let k=0;k<3;k++){const g=new THREE.Group();part(g,cube(6.4,7.4,17),k?'#c9d3e0':'#d9dfe8',0,4.7);part(g,cube(6.6,2,17.1),'#e4483b',0,2.6);part(g,cube(6.7,2.2,13.6),'#ffe9a0',0,5.8,0,0,0,0,true);part(g,cube(5.6,.6,16),'#8e98ab',0,8.7);if(!k){part(g,cube(5,2.4,.2),'#31405c',0,6,8.6);for(const d of[-1,1])part(g,cube(.9,.7,.2),'#fff6c9',d*2,3,8.6,0,0,0,true)}
      const run=t=>548-((t*34+20)%400)+k*17.6,inside=s=>s>291&&s<549;
      mover(g,420,7.9,0,t=>{const s=run(t),on=inside(s);g.scale.setScalar(on?1:.001);world(clamp(s,291,549),7.9,0,g.position);g.rotation.y=-at(clamp(s,291,549))[2]});
      solid(-8.5,8.5,4.6,11.2,0,8.8,t=>{const s=run(t);return inside(s)?[0,0,s]:[0,0,-999]})}}
  AIR.push([425,-4.5,0,4]);box(421,429,-8.5,-.5,0,.15,'#3b4054');for(let x=-8;x<-.6;x+=1)box(421.3,428.7,x,x+.45,.15,.3,'#9aa6b8');

  // The department store
  hall(ROOMS[2]);wallGate(800,8,16.5,'#f9b7c3','#ffffff',50,30);
  for(let s=562;s<798;s+=10)for(let x=-W;x<W;x+=6.5)if((Math.round(s/10)+Math.round((x+W)/6.5))%2)box(s,s+10,x,x+6.5,0,.05,'#f7cdd0');
  for(let s=566;s<796;s+=19)for(const d of[-1,1]){const a=d>0?W-1.6:-W,b=d>0?W:-W+1.6;for(const y of[2.6,6.4,10.2])box(s,s+14,a,b,y,y+.35,'#ffffff');for(const y of[.2,3,6.8])for(let q=s+.6;q<s+13;q+=2.4)if(rnd()<.8){const c=pick(['#e4483b','#5fbf9a','#ffc93c','#3d6fd1','#ff7aa2','#b78bff']),w=rr(1.1,1.8);box(q,q+w,d>0?W-1.4:-W+.2,d>0?W-.2:-W+1.4,y,y+rr(1.2,2.8),c)}solid(s,s+14,a,b,0,10.6);glowing(()=>box(s+2,s+12,d>0?W-.3:-W,d>0?W:-W+.3,13,16.4,pick(['#ffe9a0','#ffffff'])))}
  const rack=(s,x)=>{for(const q of[s,s+8])box(q,q+.25,x-.12,x+.12,0,6.4,'#8e98ab');box(s,s+8.2,x-.12,x+.12,6.2,6.45,'#8e98ab');for(let q=s+.6;q<s+7.8;q+=.9){const c=pick(['#e4483b','#5fbf9a','#ffc93c','#3d6fd1','#ff7aa2','#b78bff','#fff4dc']);put(new THREE.CylinderGeometry(.5,1.5,3.6,4,1),c,q,x,4.2,[0,.785,0],[1,1,.35])}solid(s,s+8.2,x-1.3,x+1.3,0,6.5)};
  rack(577,-5);rack(618,5);rack(690,2.5);rack(748,-4);
  const doll=(s,x,c)=>{put(cyl(1.6,.5),'#8e98ab',s,x,.25);for(const d of[-1,1])put(cyl(.35,3.6,.45),'#f5e2d3',s,x+d*.5,2.3);put(cone(1.8,3.4,10),c,s,x,4.9);put(cyl(.8,2.4,1),c,s,x,6.6);for(const d of[-1,1])put(cyl(.28,3),'#f5e2d3',s,x+d*1.5,6.7,[0,0,d*.5]);put(ball(.9,10),'#f5e2d3',s,x,9);put(cyl(1.5,.2),'#3f465e',s,x,9.7);put(cyl(.8,.9),'#3f465e',s,x,10.2);solid(s-1.4,s+1.4,x-1.6,x+1.6,0,10.6)};
  doll(658,3.5,'#e4483b');doll(702,-6.5,'#ffc93c');doll(778,-5,'#5fbf9a');
  for(let i=0;i<14;i++)box(664+i*1.6,667+i*1.6,7,11,i*.9,i*.9+.9,'#c9d3e0');for(const x of[6.7,11])box(664,688,x,x+.3,0,.1,'#3f465e');solid(664,674,6.8,W,0,6);solid(674,688,6.8,W,0,12.6);
  swingLamp(612,-3,'#ff7aa2',0,.5);swingLamp(738,-1,'#ffc93c',2,.5);swingLamp(784,2.5,'#5fbf9a',1,.45,8);
  for(const[s,x]of[[646,9],[730,-9.5]]){let y=0;for(const[w,h,c]of[[3.4,2.8,'#e4483b'],[2.6,2.2,'#ffc93c'],[1.8,1.6,'#5fbf9a']]){box(s-w/2,s+w/2,x-w/2,x+w/2,y,y+h,c);box(s-w/2-.05,s+w/2+.05,x-.25,x+.25,y,y+h+.05,'#ffffff');y+=h}solid(s-1.7,s+1.7,x-1.7,x+1.7,0,6.6)}
  AIR.push([668,-4,0,3.8]);put(cyl(3,.6),'#ffffff',668,-4,.3);for(let i=0;i<4;i++)put(tor(.6+i*.6,.12),'#8e98ab',668,-4,.65,X90);

  // The building site
  box(798.6,801.4,-50,50,-30,-.1,'#f9b7c3');
  for(let s=802;s<1060;s+=14)box(s,s+14,-40,40,-30,-29,'#d8b98a',false,.03);
  const G='#e8743b',beam=(s,x0,x1,y,hard=true)=>{box(s-.7,s+.7,x0,x1,y,y+.3,G);box(s-.7,s+.7,x0,x1,y+1,y+1.3,G);box(s-.15,s+.15,x0,x1,y+.3,y+1,'#d2622c');if(hard)solid(s-.7,s+.7,x0,x1,y,y+1.3)};
  for(let s=818;s<1050;s+=20){for(const x of[-11.8,11.8]){box(s-.6,s+.6,x-.6,x+.6,-29,22,G);solid(s-.6,s+.6,x-.6,x+.6,0,H)}for(const x of[-24,24])box(s-.6,s+.6,x-.6,x+.6,-29,14,G);beam(s,-24,24,18.8,false);beam(s,-24,24,-2.4,false);if(s<1038)for(const x of[-11.8,11.8])box(s,s+20,x-.4,x+.4,18.8,19.8,G)}
  for(const[s,x0,x1]of[[818,-24,-3],[878,2,24],[938,-24,-4],[998,3,24]])box(s,s+20,Math.max(x0,-24),Math.min(x1,24),-1.6,-1,'#cfd4da');
  beam(858,-11.8,11.8,5.4);beam(898,-11.8,2,14.8);beam(938,-11.8,11.8,12.6);beam(978,-11.8,11.8,3.8);beam(1018,-11.8,11.8,14);
  box(866,872,5,10,0,4.4,'#c9772e',true,.02);box(1022,1027,3,8,0,5,'#c9772e',true);
  swing(910,-3,0,.5,13,1.9,1.5,(g,L)=>{part(g,cube(3.6,2.6,3.6),'#cfd4da',0,-L);part(g,cube(3.7,.4,3.7),'#e4483b',0,-L+.4)},26);
  swing(986,4.5,1.5,.4,15,2.1,1.5,(g,L)=>{part(g,cube(4,2.6,8),'#3d6fd1',0,-L);for(let i=-3;i<4;i++)part(g,cube(4.1,2.3,.25),'#345fb5',0,-L,i)},26);
  {const g=new THREE.Group();part(g,cube(5,5,5),'#ffc93c',0,0);part(g,cube(3.8,3,5.1),'#3f465e',0,.2);part(g,cube(5.4,.5,5.4),'#3f465e',0,2.6);const y=t=>8.5+Math.sin(t*.9)*6.5;mover(g,1012,3,8,t=>{g.position.y=y(t)});solid(1009.5,1014.5,.5,5.5,-2.5,2.8,t=>[0,y(t)]);for(const x of[.3,5.7])box(1011.8,1012.2,x-.15,x+.15,-29,22,'#8e98ab')}
  // cranes at the back
  for(const[s,x,d]of[[850,-34,1],[960,36,-1],[1040,-32,1]]){for(let y=-29;y<40;y+=5)box(s-1,s+1,x-1,x+1,y,y+4,'#ffc93c');box(s-1,s+1,x-10,x+26*d+(d<0?0:0),40,42,'#ffc93c');box(s-1.6,s+1.6,x-1.6,x+1.6,37,40,'#3f465e')}
  AIR.push([946,3,-29,4]);

  // The skyline: rooftops below, towers on both sides, evening light
  const NIGHT=['#8a4a78','#6f4a86','#a5566f','#5e5590','#bf6a6a'];
  for(let s=1062;s<1800;s+=22)for(const d of[-1,1]){block(s,20,d*rr(22,25),7,-45,rr(6,26),pick(NIGHT),.5,'#4d3a6b');block(s+rr(-4,4),18,d*rr(42,46),8,-45,rr(24,52),pick(NIGHT),.4,'#4d3a6b')}
  for(let s=1064;s<1790;s+=30){const w=rr(9,12),h=-rr(1.5,6);block(s,24,0,w,-45,h,pick(NIGHT),.5,'#4d3a6b');for(let i=0;i<3;i++){const q=s+rr(3,20),x=rr(-w+2,w-2);box(q,q+rr(1.5,3),x,x+rr(1.5,3),h,h+rr(1,2),'#c9b3bd')}}
  const tank=(s,x)=>{for(const a of[-1,1])for(const b of[-1,1])box(s+a*1.5-.2,s+a*1.5+.2,x+b*1.5-.2,x+b*1.5+.2,-6,5,'#5a3b2c');put(cyl(2.6,6,2.6,14),'#b5693d',s,x,8);for(const y of[6,8,10])put(tor(2.65,.12),'#5a3b2c',s,x,y,X90);put(cone(3,2.6,14),'#8a4a2c',s,x,12.3);solid(s-2.3,s+2.3,x-2.4,x+2.4,5,12.6);solid(s-1.8,s+1.8,x-1.8,x+1.8,0,5)};
  tank(1104,-5);tank(1197,7);tank(1322,-5);tank(1412,8.5);tank(1546,-5.5);
  const mast=(s,x)=>{for(let i=0;i<9;i++)box(s-.4,s+.4,x-.4,x+.4,-6+i*3,-3+i*3,i%2?'#ffffff':'#e4483b');glowing(()=>put(ball(.7,8),'#ff5a4a',s,x,21.6));solid(s-.5,s+.5,x-.5,x+.5,0,H)};
  mast(1148,-2);mast(1240,3);mast(1372,-2.5);mast(1452,3.5);mast(1500,-8);mast(1582,9);
  const sign=(s,x0,x1,y0,y1,c,draw)=>{box(s,s+.8,x0,x1,y0,y1,'#3f2f55',true);for(const x of[x0+1,x1-1.4])box(s+.2,s+.6,x,x+.4,-6,y0,'#3f2f55');glowing(()=>{box(s-.15,s,x0+.4,x1-.4,y0+.4,y1-.4,c);draw(s-.3)})};
  sign(1284,-W,-7.4,6,14,'#ffd97a',s=>{put(cone(1.3,5,3),'#ffffff',s,-10.2,10,[0,0,-1.2],[1,1,.05]);});
  sign(1354,-10,-2,8,16,'#ff8fa8',s=>{put(ball(1.5,12),'#fff4dc',s,-6,12.4,[0,0,0],[1.4,1,.05]);box(s-.05,s,-8,-4,10.2,10.8,'#ffffff')});
  sign(1498,4,12.6,9,17,'#8fe0d0',s=>{put(cone(1.8,3.6,3),'#ffffff',s,8.3,13,[0,0,1.57],[1,1,.05])});
  for(const[s,x,ph]of[[1222,3,0],[1336,-1,2],[1466,2,1],[1532,-4,3]]){const g=new THREE.Group();part(g,cube(1.6,.7,1.6),'#fff4dc',0,0);part(g,ball(.4,7),'#ff5a4a',0,-.4,-.6,0,0,0,true);const fans=[];for(const a of[-1,1])for(const b of[-1,1]){part(g,cube(.2,.2,1.6),'#3f465e',a*.9,.2,b*.9,0,a*b*.785);fans.push(part(g,cube(1.8,.06,.25),'#c9d3e0',a*1.4,.5,b*1.4))}
    const px=t=>x+Math.sin(t*.9+ph)*4,py=t=>10+Math.cos(t*1.3+ph)*3.5;mover(g,s,x,10,t=>{world(s,px(t),py(t),g.position);g.rotation.z=-Math.cos(t*.9+ph)*.25;fans.forEach(f=>f.rotation.y=t*30)});solid(s-1.4,s+1.4,-1.9,1.9,-.5,.7,t=>[px(t),py(t)])}
  for(const[s,x]of[[1160,5],[1425,-3],[1520,1]]){box(s-3,s+3,x-3,x+3,-6,1.4,'#c9b3bd',true);put(cyl(2.3,.4),'#3f2f55',s,x,1.6);AIR.push([s,x,1.4,4])}
  // an airship over the rooftops
  {const s=1430,x=-26,y=33;put(ball(6,14),'#fff4dc',s,x,y,[0,0,0],[1,1,2.6]);put(ball(6.05,14),'#e4483b',s,x,y,[0,0,0],[1.005,.3,2.61]);box(s-4,s+3,x-1.5,x+1.5,y-8,y-5.6,'#8a4a2c');for(const d of[-1,1]){put(cube(.4,5,4),'#e4483b',s-14,x,y+d*4);put(cube(5,.4,4),'#e4483b',s-14,x+d*4,y)}}
  {const s=LEN+80;box(s,s+14,-8,8,-45,30,'#6f4a86');for(let i=0;i<4;i++)box(s+i,s+14-i,-7+i*1.4,7-i*1.4,30+i*5,35+i*5,NIGHT[i]);put(cone(1.4,18,8),'#fff4dc',s+7,0,59);glowing(()=>{for(let y=-6;y<30;y+=4)for(let x=-6.4;x<6;x+=3)if(rnd()<.6)box(s-.2,s,x,x+1.8,y,y+2.4,'#ffe9a0')})}
  finishArch(-45);
}
