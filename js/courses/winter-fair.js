// Winter fair: from the pine forest to the bell square
// Placement is (s along the course, x across, y up). Helpers such as box, put and solid are in ../game.js
COURSES.push({id:'snow',n:'Winter fair',save:'best2',len:1600,sub:'Race Nils’s green dart from the pine forest to the bell square',chip:'#9fd4f2',build:buildSnow,
  rival:{n:'Nils',color:'#5fe0a0',fold:'dart',cruise:21.5,skill:.72},
  bends:[[70,160,55],[190,290,-65],[330,410,60],[430,530,-70],[590,680,50],[720,810,-45],[835,940,60],[985,1060,-50],[1110,1180,45],[1215,1270,-55],[1310,1400,65],[1450,1520,-50],[1535,1590,25]],
  rooms:[
   {n:'The pine forest',a:-40,b:300,fog:'#b9d3f5',open:1,snow:1},
   {n:'The ice cave',a:300,b:560,fog:'#3f8fd0',wall:'#4a9bd8',floor:'#bfe6f7',ceil:'#4a93cf'},
   {n:'The frozen lake',a:560,b:820,fog:'#ffbcae',open:1,snow:1},
   {n:'The covered bridge',a:820,b:960,fog:'#a35a3c',wall:'#c4784a',floor:'#96532f',ceil:'#8a4a2c'},
   {n:'The winter fair',a:960,b:1420,fog:'#6b4fae',open:1,snow:1,lux:.8},
   {n:'The bell square',a:1420,b:1760,fog:'#7d4fa3',open:1,snow:1,lux:.8}],
  hoops:[[40,0,9],[80,4,8],[118,6,7],[155,-2,9],[195,-6,11],[235,-4,8],[270,2,10],[300,0,9],[335,4,11],[372,6,7],[410,0,6],[448,-5,9],[490,-5,13],[528,2,8],[560,0,8],[600,5,10],[640,4,8],[705,-4,6],[745,-5,10],[785,2,12],[820,0,8],[858,4,8],[895,-3,7],[930,4,11],[960,0,8],[1000,-4,9],[1040,-5,12],[1085,4,9],[1125,4,7],[1160,5,11],[1190,6,9],[1230,-2,12],[1262,0,8],[1290,5,8],[1335,5,11],[1372,2,13],[1440,0,9],[1476,-3,11],[1520,4,7],[1560,-2,10],[1590,0,9]]});

function buildSnow(){
  const SNOW='#f3f6ff', PINE=['#1f7a68','#2a8c74','#1b6a63'];
  // Open ground, wide enough to reach the haze
  const ground=(a,b,lane,side,j=.012)=>{for(let s=a;s<b;s+=12){const e=Math.min(b,s+12);box(s,e,-W,W,-1,0,lane,false,j);box(s,e,-48,-W,-1,.1,side);box(s,e,W,48,-1,.1,side)}};
  const bank=(a,b,c)=>{for(let s=a;s<b;s+=9)for(const d of[-1,1])put(ball(rr(4,6),8),c,s,d*rr(17,19),-1,[0,0,0],[1.1,.75,1.2])};
  const pine=(s,x,h,hard)=>{const r=h*.24;put(cyl(h*.045,h*.3),'#6d3a2a',s,x,h*.12);const g=pick(PINE);
    for(const[y,k]of[[.36,1],[.58,.78],[.8,.54]]){put(cone(r*k,h*.36,8),g,s,x,h*y,[0,y*4,0]);put(cone(r*k*.72,h*.26,8),SNOW,s,x,h*(y+.055),[0,y*4,0])}
    if(hard){solid(s-r*.6,s+r*.6,x-r*.75,x+r*.75,0,h*.5);solid(s-r*.35,s+r*.35,x-r*.45,x+r*.45,h*.5,h*.95)}};
  // A wall across the course with an opening in it
  const gate=(s,o,t,c,trim,far=W+1,top=H)=>{box(s-1.5,s+1.5,-far,-o-.3,0,top,c);box(s-1.5,s+1.5,o+.3,far,0,top,c);box(s-1.5,s+1.5,-o-.3,o+.3,t+.3,top,c);solid(s-1.5,s+1.5,-W,-o,0,H);solid(s-1.5,s+1.5,o,W,0,H);solid(s-1.5,s+1.5,-o,o,t,H);
    box(s-2,s+2,-o-.8,-o,0,t+.8,trim);box(s-2,s+2,o,o+.8,0,t+.8,trim);box(s-2,s+2,-o,o,t,t+.8,trim)};
  const shell=(r)=>{for(let s=r.a;s<r.b;s+=10){const e=Math.min(r.b,s+10),q=Math.round(s/10)%2;box(s,e,-W-1,W+1,-1,0,r.floor,false,.025);box(s,e,-W-1,W+1,H,H+1,r.ceil,false,q?.02:0)}for(const d of[-1,1])box(r.a,r.b,Math.min(d*W,d*(W+1)),Math.max(d*W,d*(W+1)),0,H,r.wall)};
  const fire=(s,x,r)=>{for(let i=0;i<5;i++)put(cyl(.4,3.4,.4,6),'#6d3a2a',s,x,.5,[Math.PI/2,i*1.25,0]);glowing(()=>{for(let i=0;i<5;i++)put(cone(.9-i*.1,rr(2,3.6),6),i%2?'#ffd34d':'#ff8a3c',s+rr(-.7,.7),x+rr(-.7,.7),1.6)});AIR.push([s,x,1,r])};

  // The pine forest
  ground(-40,298,'#c3d3f3','#d3dff8');bank(-30,295,'#ffffff');
  for(let s=-20;s<296;s+=7)for(const d of[-1,1]){pine(s+rr(-2,2),d*rr(20,24),rr(15,24));pine(s+rr(-3,3),d*rr(29,40),rr(20,32))}
  for(const[s,x,h]of[[66,-7,15],[95,-3,17],[104,11,15],[135,-6,18],[140,10.5,14],[166,6,17],[178,-10.5,14],[210,3,18],[252,8.5,15],[256,-11,16],[284,-7.5,17]])pine(s,x,h,true);
  fire(226,-5,4);for(const[s,x]of[[220,-9],[232,-9.5]])put(cyl(.9,4.5,.9,8),'#8a4a2c',s,x,.9,X90);
  box(184.9,185.1,-40,40,18.6,18.8,'#23305e');
  {const g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(5,3.6,4),mat('#e4483b')),w=new THREE.Mesh(new THREE.BoxGeometry(5.1,1.5,3.2),new THREE.MeshBasicMaterial({color:'#ffe9a8'})),r=new THREE.Mesh(cyl(.12,3),mat('#23305e'));w.position.y=.5;r.position.y=2.8;g.add(b,w,r);
   const px=t=>Math.sin(t*.55)*13;mover(g,185,0,14.8,t=>world(185,px(t),14.8,g.position));solid(182.8,187.2,-2.5,2.5,13,16.6,t=>[px(t),0])}
  // two snowmen watching
  for(const[s,x]of[[30,9],[118,-10]]){put(ball(2.3),'#ffffff',s,x,2);put(ball(1.6),'#ffffff',s,x,5);put(ball(1.1),'#ffffff',s,x,7.2);put(cone(.25,1.5,6),'#ef8a3c',s-1.4,x,7.2,X90);put(cyl(1.3,.25),'#23305e',s,x,8.1);put(cyl(.85,1.4),'#23305e',s,x,8.8);put(tor(1.15,.35),'#e4483b',s,x,6.1,X90);solid(s-2,s+2,x-2,x+2,0,9)}

  // The ice cave
  shell(ROOMS[1]);gate(300,8,16.5,'#7f93bd','#ffffff',52,40);gate(560,8,16.5,'#7f93bd','#ffffff',52,40);
  box(297,303,-52,52,40,43,'#ffffff');box(557,563,-52,52,40,43,'#ffffff');
  for(let s=306;s<556;s+=5)for(const d of[-1,1]){put(cone(rr(2.4,4),rr(9,17),5),pick(['#5cb2e6','#4a9bd8','#79c6ee','#3f8bcb']),s,d*(W+1.2),rr(1,18),[rr(-.5,.5),rr(0,3),d*rr(.1,.5)]);}
  for(let s=304;s<556;s+=6)put(cone(rr(.6,1.2),rr(2,4.5),5),pick(['#8fd4f4','#c6ecfb']),s,rr(-11,11),H-1.4,[Math.PI,0,0]);
  const spike=(s,x,h,up)=>{const r=h*.2+.5;put(cone(r,h,6),pick(['#8fd4f4','#a9e0f8','#c6ecfb']),s,x,up?h/2:H-h/2,[up?0:Math.PI,rnd()*3,0]);const y=k=>up?k*h:H-k*h;solid(s-r*.8,s+r*.8,x-r*.8,x+r*.8,Math.min(y(0),y(.45)),Math.max(y(0),y(.45)));solid(s-r*.45,s+r*.45,x-r*.45,x+r*.45,Math.min(y(.45),y(.92)),Math.max(y(.45),y(.92)))};
  for(const[s,x,h]of[[320,-4,9],[350,0,8],[356,-8.5,10],[391,-3,11],[396,9,9],[430,5,10],[470,1,9],[478,6.5,10],[512,-4.5,7]])spike(s,x,h,false);
  for(const[s,x,h]of[[345,-6,8],[388,-6,7],[426,-8,7],[460,3.5,9],[516,-7,8],[534,8.5,7]])spike(s,x,h,true);
  glowing(()=>{for(const[s,x]of[[330,9.5],[378,-10],[418,10],[455,-10],[498,9.5],[540,-10]])for(let i=0;i<4;i++)put(new THREE.OctahedronGeometry(1.1),pick(['#ff9ad5','#a8fff0','#ffe27a']),s+rr(-2,2),x+rr(-1.3,1.3),rr(.8,1.6),[rr(-.4,.4),0,rr(-.4,.4)],[.7,rr(1.6,2.9),.7])});
  for(const[s,x,ph]of[[362,3,0],[442,-2,2],[502,0,4]]){const m=new THREE.Mesh(cone(1.7,8,6),mat('#e4f7ff'));m.geometry.rotateX(Math.PI);const dy=t=>-Math.max(0,Math.sin(t*1.7+ph))*6;mover(m,s,x,16.5,t=>{m.position.y=16.5+dy(t)});solid(s-1,s+1,x-1,x+1,13.3,20.5,t=>[0,dy(t)])}

  // The frozen lake
  ground(562,820,'#a9dcf0','#f6f1ff',.02);bank(570,815,'#ffffff');
  for(let i=0;i<46;i++){const s=rr(566,814),x=rr(-11,9);box(s,s+rr(.12,3),x,x+rr(.12,2.6),0,.04,'#e4f6ff')}
  for(let s=572;s<816;s+=9)for(const d of[-1,1])pine(s,d*rr(27,40),rr(13,22));
  const skater=(s,c,ph,sp)=>{const g=new THREE.Group(),A=(geo,col,x,y,z=0)=>{const m=new THREE.Mesh(geo,mat(col));m.position.set(x,y,z);g.add(m);return m};A(cone(1.5,4,10),c,0,3.6);A(cyl(.3,2),'#23305e',-.5,1);A(cyl(.3,2),'#23305e',.5,1);A(ball(.95),'#f3c09a',0,6.2);A(cone(.95,1.5,10),'#ffc93c',0,7.4);A(tor(.75,.3),'#ffffff',0,5.35).rotation.x=Math.PI/2;for(const d of[-1,1])A(cyl(.27,2.6),c,d*1.6,4.5).rotation.z=d*1.1;
    const px=t=>Math.sin(t*sp+ph)*9.5;mover(g,s,0,0,t=>{world(s,px(t),0,g.position);g.rotation.z=-Math.cos(t*sp+ph)*.22});solid(s-1.2,s+1.2,-1.6,1.6,0,8,t=>[px(t),0])};
  skater(585,'#e4483b',0,.9);skater(622,'#8d4fa8',2,1.05);skater(668,'#3d6fd1',4,.8);skater(765,'#e4483b',1,1.1);skater(800,'#5aa86b',3,.95);
  box(702,708,-W-6,W+6,10,11,'#b5693d');solid(702,708,-W,W,10,13.4);for(let x=-18;x<=18;x+=3)for(const s of[702.3,707.3])box(s,s+.4,x,x+.4,11,13,'#8a4a2c');for(const s of[702.2,707.2])box(s,s+.6,-W-6,W+6,13,13.5,'#ffffff');for(const x of[-W-1,W-1,3])box(703,707,x,x+2,0,10,'#8a4a2c',true);
  box(735,743,5,11.5,0,6,'#e4483b',true);box(734,744,4.4,12.1,6,7,'#ffffff',true);box(739,741,7,9,7,9.4,'#7a4a52',true);glowing(()=>box(734.8,735,6.6,9.6,1.6,4.4,'#ffe27a'));AIR.push([740,8,9.4,4]);

  // The covered bridge
  shell(ROOMS[3]);gate(820,8,16.5,'#b5693d','#ffffff',W+6,26);gate(960,8,16.5,'#b5693d','#ffffff',W+6,26);
  for(const s of[820,960])box(s-3,s+3,-W-8,W+8,26,28,'#ffffff');
  for(let s=830;s<956;s+=12){for(const d of[-1,1]){box(s,s+1,Math.min(d*11.6,d*W),Math.max(d*11.6,d*W),0,H,'#6e3724');put(cyl(.5,8,.5,4),'#6e3724',s+.5,d*9.4,16.8,[0,0,d*.85]);}box(s,s+1,-W,W,18.4,H,'#6e3724')}
  glowing(()=>{for(let s=833;s<952;s+=12)for(const d of[-1,1])box(s,s+7,d>0?W-.15:-W,d>0?W:-W+.15,7,12,'#ffcf8a')});
  box(872,874,-2,.4,0,H,'#6e3724',true);box(912,914,.5,3,0,H,'#6e3724',true);
  swingLamp(846,-3,'#e4483b',0,.5);swingLamp(886,3,'#ffc93c',2,.55);swingLamp(944,-2,'#5aa86b',1,.55);
  for(const[s,x]of[[855,-9],[900,9.4],[926,-9]]){put(cyl(1.9,3.6),'#8a4a2c',s,x,1.8);put(tor(1.9,.15),'#23305e',s,x,2.8,X90);solid(s-1.8,s+1.8,x-1.8,x+1.8,0,3.6)}

  // The winter fair
  const HOUSE=['#c85a7c','#8a5bc0','#e08a5a','#5d74c9'];
  const houses=(a,b)=>{for(let s=a;s<b;s+=24)for(const d of[-1,1]){const x=d*26,w=6.5,h=rr(13,23);box(s-10,s+10,x-w,x+w,0,h,pick(HOUSE));put(new THREE.CylinderGeometry(w*1.2,w*1.2,21,3,1),'#ffffff',s,x,h+w*.55,[Math.PI/2,0,Math.PI]);
    for(let q=-6.5;q<8;q+=6.2)for(let y=4;y<h-1;y+=5){const on=rnd()<.65;if(on)glow=true;box(s+q-1.2,s+q+1.2,x-w-.12,x+w+.12,y-1.4,y+1.4,on?'#ffdf80':'#43357d');glow=false}}};
  ground(960,LEN+160,'#d9cdf5','#c9bcec',.015);houses(975,LEN+150);
  const stall=(s,d,c)=>{const X=(a,b)=>[Math.min(d*a,d*b),Math.max(d*a,d*b)];box(s,s+15,...X(9.2,12.6),0,4.4,'#a55a3a');box(s-.3,s+15.3,...X(9,12.8),4.4,4.9,'#ffffff');box(s,s+15,...X(15.2,15.8),0,11,'#8a4a2c');glowing(()=>box(s+.5,s+14.5,...X(15,15.2),5,10,'#ffc766'));
    for(const q of[s,s+14.4])box(q,q+.6,...X(9.2,9.8),4.4,10.5,'#8a4a2c');for(let i=0;i<6;i++)box(s+i*2.5-.2,s+i*2.5+2.3,...X(8.2,16),10.5,11.3,i%2?'#ffffff':c);
    for(let i=0;i<7;i++)put(ball(rr(.5,.8),8),pick(['#e4483b','#ffc93c','#ef8a3c','#5aa86b','#8fd0ea']),s+1.5+i*2,d*rr(9.8,11.6),5.5);solid(s,s+15,...X(9.2,W),0,4.9);solid(s,s+15,...X(8.3,W),10.5,11.3)};
  [970,992,1014,1052,1100,1122,1144,1212,1234,1256,1310,1332,1354,1376].forEach((s,i)=>{stall(s,1,pick(['#e4483b','#3d6fd1']));if(s!=1256)stall(s+(i%3),-1,pick(['#5aa86b','#e4483b']))});
  glowing(()=>{for(const s of[982,1008,1034,1060,1112,1138,1164,1220,1246,1300,1326,1352,1378])for(let i=0;i<=18;i++){const u=i/9-1;put(ball(.3,6),['#ffe27a','#ff8fa8','#a8fff0'][i%3],s,u*18,15.2+u*u*3.4)}});
  for(const[s,x]of[[1026,-4],[1345,5]]){put(cyl(1.9,3.2),'#43357d',s,x,1.6);glowing(()=>put(cyl(1.6,.3),'#ff8a3c',s,x,3.2));solid(s-1.8,s+1.8,x-1.8,x+1.8,0,3.2);AIR.push([s,x,3.2,4.2])}
  // Big wheel: fly through the middle, the cabins stay on the rim
  {const cy=13,rad=12,g=new THREE.Group(),rim=new THREE.Mesh(new THREE.TorusGeometry(rad,.35,6,40),mat('#ffffff')),hub=new THREE.Mesh(cyl(1.1,1.6),mat('#ffc93c'));hub.rotation.x=Math.PI/2;g.add(rim,hub);
   const cabs=[];for(let i=0;i<8;i++){const a=i*Math.PI/4,sp=new THREE.Mesh(cyl(.13,rad,.13,5),mat('#ffffff'));sp.position.set(Math.cos(a)*rad/2,Math.sin(a)*rad/2,0);sp.rotation.z=a-Math.PI/2;g.add(sp);const c=new THREE.Mesh(new THREE.BoxGeometry(2.8,2.6,2.6),mat(['#e4483b','#ffc93c','#3d6fd1','#5aa86b'][i%4]));c.position.set(Math.cos(a)*rad,Math.sin(a)*rad,0);g.add(c);cabs.push(c);
     const L=new THREE.Mesh(ball(.45,6),new THREE.MeshBasicMaterial({color:'#ffe27a'}));L.position.set(Math.cos(a+.39)*rad,Math.sin(a+.39)*rad,.5);g.add(L);
     solid(1083.7,1086.3,-1.4,1.4,-1.3,1.3,t=>[Math.cos(a+t*.35)*rad,cy+Math.sin(a+t*.35)*rad])}
   mover(g,1085,0,cy,t=>{g.rotation.z=t*.35;for(const c of cabs)c.rotation.z=-t*.35});solid(1084,1086,-1.1,1.1,cy-1.1,cy+1.1);
   for(const d of[-1,1])put(cyl(.35,16,.35,6),'#8a5bc0',1087,d*3.6,6.4,[0,0,d*.55])}
  // The great tree
  pine(1190,-1,19.5,false);solid(1187.5,1192.5,-4.2,2.2,0,9.5);solid(1188.7,1191.3,-2.6,.6,9.5,19.5);
  glowing(()=>{for(let i=0;i<46;i++){const k=i/46,a=i*2.4,r=lerp(4.3,.5,k);put(ball(.33,6),['#ff6f8a','#ffe27a','#a8fff0'][i%3],1190+Math.sin(a)*r,-1+Math.cos(a)*r,3.5+k*14.5)}put(new THREE.OctahedronGeometry(1.2),'#ffe27a',1190,-1,19.4)});
  for(let i=0;i<6;i++){const a=rr(-4,4);box(1184+i*.6,1185.6+i*.6,-7+i*1.7,-5.6+i*1.7,0,rr(1,2),pick(BOOK))}
  // Carousel
  {const g=new THREE.Group(),A=(geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);g.add(m);return m};A(cyl(5.4,1,5.4,16),'#e4483b',0,.5,0);A(cyl(.9,9),'#ffc93c',0,5,0);A(cone(6.2,3.4,16),'#e4483b',0,11.6,0);A(cyl(6.2,.9,6.2,16),'#ffffff',0,9.7,0);
   const hs=[];for(let i=0;i<6;i++){const h=new THREE.Group(),a=i*Math.PI/3,B=(geo,c,x,y,z,r=0)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);m.rotation.x=r;h.add(m)},c=['#ffffff','#ffc93c','#8fd0ea'][i%3];B(new THREE.BoxGeometry(.9,1.1,2.4),c,0,0,0);B(new THREE.BoxGeometry(.6,1.7,.7),c,0,1,-1.2,.4);B(new THREE.BoxGeometry(.6,.6,1.2),c,0,1.7,-1.7);for(const q of[-.8,.8])B(new THREE.BoxGeometry(.6,1.4,.3),c,0,-1.1,q);B(cyl(.1,8),'#ffc93c',0,1.5,0);h.position.set(Math.cos(a)*4,3.6,Math.sin(a)*4);h.rotation.y=-a;g.add(h);hs.push(h)}
   mover(g,1284,-6.5,0,t=>{g.rotation.y=t*.7;hs.forEach((h,i)=>h.position.y=3.6+Math.sin(t*2+i*2)*.7)});solid(1279,1289,-11.5,-1.5,0,6);solid(1278,1290,-12.7,-.4,9.2,12)}

  // The bell square
  gate(1440,7.5,16,'#8a5bc0','#ffffff',W+7,25);for(let x=-20;x<20;x+=4)box(1438.5,1441.5,x,x+2.2,25,27.5,'#ffffff');
  glowing(()=>{for(const d of[-1,1])box(1438.2,1438.4,d*13-1.3,d*13+1.3,8,13,'#ffdf80')});
  const arch=(s)=>{for(const d of[-1,1])box(s-1,s+1,d*12-1,d*12+1,0,H+4,'#c85a7c',true);box(s-1,s+1,-W-1,W+1,H,H+4,'#c85a7c');box(s-1.4,s+1.4,-W-1.4,W+1.4,H+4,H+5,'#ffffff')};
  arch(1500);swingLamp(1500,0,'#ffc93c',0,.62,10,1.45);arch(1545);swingLamp(1545,2,'#ffc93c',1.6,.62,9,1.25);
  pine(1470,7,14,true);pine(1475,-10.5,13,true);pine(1522,-6,14,true);pine(1572,7.5,13,true);
  {const c='#8a5bc0',s=LEN+75;box(s,s+18,-9,9,0,44,c);put(cone(14,22,4),'#ffffff',s+9,0,55,[0,.785,0]);glowing(()=>put(cyl(6,.5,6,24),'#fff3c4',s-.3,0,33,X90));put(new THREE.BoxGeometry(.7,4.6,.3),'#43357d',s-.8,0,35);put(new THREE.BoxGeometry(3.4,.7,.3),'#43357d',s-.8,1.5,33)}
  finishArch(0);
}
