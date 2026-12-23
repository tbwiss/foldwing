// The house: from the study out to the rooftops
// Placement is (s along the course, x across, y up). Helpers such as box, put and solid are in ../game.js
COURSES.push({id:'house',n:'The house',wind:'flutter',save:'best1',len:1400,sub:'Race six rivals from the study to the rooftops',chip:'#f2b04a',build:buildHouse,
  tubes:[[324,392,-.5,5.4],[918,1008,-1.5,8.7],[1122,1226,-.5,14.2]],
  bends:[[130,220,60],[260,330,-50],[350,430,55],[480,560,-70],[610,690,65],[710,765,-75],[775,840,80],[880,960,-60],[985,1050,50],[1130,1220,-65],[1250,1340,60]],
  rooms:[
 {n:'The study',a:-40,b:230,fog:'#f0b767',wall:'#f2b04a',low:'#c9772e',floor:'#8f4f2b',ceil:'#ffe3ad'},
 {n:'The library',a:230,b:450,fog:'#2f7f78',wall:'#2b8078',low:'#1f5f5a',floor:'#7a3b2a',ceil:'#8fc9b8'},
 {n:'The kitchen',a:450,b:700,fog:'#a9dcf0',wall:'#8fd0ea',low:'#ffffff',floor:'#f7f3e8',ceil:'#ffffff'},
 {n:'The hallway',a:700,b:850,fog:'#d9566a',wall:'#d84f63',low:'#a83249',floor:'#5a2b3c',ceil:'#ffb9b0'},
 {n:'The living room',a:850,b:1080,fog:'#7d6bc4',wall:'#7a68c6',low:'#5a49a3',floor:'#b9703f',ceil:'#c9bff2'},
 {n:'The rooftops',a:1080,b:1560,fog:'#ff9d6e',open:1,deep:-29}],
  hoops:[[45,0,8],[85,-4,9],[122,-6,6],[165,3,9],[205,0,8],[230,0,8],[272,-3,12],[310,3,6],[352,4,12],[395,-3,8],[450,0,8],[492,-5,9],[530,3,8],[570,5,12],[615,-3,9],[655,3,7],[700,0,8],[735,3,8],[770,-3,9],[808,3,7],[850,0,8],[895,-5,10],[935,4,8],[975,5,12],[1020,-4,8],[1080,0,9],[1125,5,12],[1165,-4,9],[1205,-6,13],[1250,3,10],[1292,6,7],[1335,-2,12],[1375,0,10]] });

function buildHouse(){
// Floors, walls, ceilings
for(const r of ROOMS.slice(0,5)){
  for(let s=r.a;s<r.b;s+=10){const e=Math.min(r.b,s+10),alt=Math.round(s/10)%2;
    if(r.n=='The kitchen')for(let i=0;i<4;i++)box(s,e,-W+i*W/2,-W+(i+1)*W/2,-1,0,(i+alt)%2?'#e4694f':r.floor);
    else for(let i=0;i<5;i++)box(s,e,-W+i*5.2,-W+(i+1)*5.2,-1,0,r.floor,false,.035);
    box(s,e,-W-1,W+1,H,H+1,r.ceil,false,alt?.012:0)}
  for(const d of[-1,1]){const a=d*W,b=d*(W+1),x0=Math.min(a,b),x1=Math.max(a,b);
    box(r.a,r.b,x0,x1,6,H,r.wall);box(r.a,r.b,x0,x1,0,6,r.low);box(r.a,r.b,Math.min(d*(W-.3),b),Math.max(d*(W-.3),b),5.7,6.2,'#fff4dc')}
}
// Doorways between rooms
for(const s of[230,450,700,850,1080]){const o=7.5,t=17,c=s==1080?'#fff4dc':'#fff0d0';
  box(s-1,s+1,-W-1,-o,0,H,roomAt(s-3).wall,true);box(s-1,s+1,o,W+1,0,H,roomAt(s-3).wall,true);box(s-1,s+1,-o,o,t,H,roomAt(s-3).wall,true);
  box(s-1.5,s+1.5,-o-.9,-o,0,t+.9,c);box(s-1.5,s+1.5,o,o+.9,0,t+.9,c);box(s-1.5,s+1.5,-o,o,t,t+.9,c);
  if(s==1080)box(s-2,s+2,-o-1,o+1,0,2.6,c,true)}
const picture=(s,d,y,w,h,a,b)=>{box(s-w/2,s+w/2,d>0?W-.4:-W,d>0?W:-W+.4,y-h/2,y+h/2,'#5a2b1c');box(s-w/2+.5,s+w/2-.5,d>0?W-.5:-W,d>0?W:-W+.5,y-h/2+.5,y+h/2-.5,a);box(s-w/4,s+w/4,d>0?W-.6:-W,d>0?W:-W+.6,y-h/2+.5,y,b)};
const windowPane=(s,d)=>{box(s-6,s+6,d>0?W-.3:-W,d>0?W:-W+.3,7.5,17.5,'#fff4dc');for(const[a,b]of[[-5.4,-.3],[.3,5.4]])for(const[c,e]of[[8.1,12.2],[12.8,16.9]])box(s+a,s+b,d>0?W-.42:-W,d>0?W:-W+.42,c,e,'#ffe98f')};
const stack=(s,x,n,w=5)=>{let y=0;for(let i=0;i<n;i++){const h=rr(.9,1.6),q=rr(-.6,.6);box(s-w/2+q,s+w/2+q,x-w*.36+q,x+w*.36+q,y,y+h,pick(BOOK));box(s-w/2+q-.05,s+w/2+q-.3,x-w*.36+q-.05,x+w*.36+q-.25,y+.18,y+h-.18,'#fff8e6');y+=h}solid(s-w/2,s+w/2,x-w*.4,x+w*.4,0,y)};
const lamp=(s,x,y,c,r=2)=>{put(cyl(.09,H-y),'#23305e',s,x,(H+y)/2);put(cone(r,r*1.1,14),c,s,x,y);put(ball(r*.38),'#fff3b0',s,x,y-r*.5)};

// The study
for(const s of[20,90,160])windowPane(s,-1);
for(const s of[50,120,190])picture(s,1,12,9,7,pick(['#fff4dc','#f7c6b0']),'#3d6fd1');
stack(62,5.5,5);stack(100,7,7);stack(104,-1.5,3);stack(146,-7,8,6);stack(185,7.5,6);stack(188,-7.5,4);
put(cyl(2.1,5),'#3d6fd1',75,-9,2.5);for(let i=0;i<5;i++){const a=i*1.3;put(cyl(.28,6,.28,6),pick(['#ffc93c','#e4483b','#5aa86b']),75+Math.cos(a),-9+Math.sin(a),6.5,[rr(-.15,.15),0,rr(-.15,.15)])}solid(73,77,-11,-7,0,9);
put(cyl(2.2,4.2),'#e4483b',125,-6,2.1);put(cyl(1.9,.2),'#5a2b1c',125,-6,4.25);put(tor(1.2,.32),'#e4483b',125,-8.4,2.1);solid(122.8,127.2,-8.2,-3.8,0,4);AIR.push([125,-6,4,4]);
box(148,151,3,4,0,14,'#23305e',true);box(148,151,-2,4,13.2,14,'#23305e',true);put(cone(2.6,3),'#ffc93c',149.5,-2.4,13);solid(147,152,-4.6,0,11.8,14.2);
put(ball(3.2,14),'#4aa3d8',210,-9,5);put(tor(3.7,.22),'#ffc93c',210,-9,5);put(cyl(2,1.2,.7),'#5a2b1c',210,-9,.6);solid(207,213,-12,-6,0,8);

// The library
for(let s=236;s<446;s+=1.5){const e=s+rr(1.1,1.45);for(const d of[-1,1])for(let k=0;k<4;k++){const h=rr(2.7,4),y=k*4.8+.4,q=rr(0,.7),a=d*(9.6+q);box(s,e,Math.min(a,d*W),Math.max(a,d*W),y,y+h,pick(BOOK),false,.04)}}
for(const d of[-1,1]){const a=Math.min(d*9.4,d*W),b=Math.max(d*9.4,d*W);for(let k=0;k<5;k++)box(234,447,a,b,k*4.8-.1,k*4.8+.35,'#5a2b1c');for(let s=234;s<450;s+=24)box(s,s+.7,a,b,0,H,'#6d3622');solid(234,447,a,b,0,H)}
box(290,294,-9.5,9.5,7.2,8.2,'#6d3622',true);for(let x=-8;x<8;x+=1.4)if(Math.abs(x)>2)box(290.5,293.5,x,x+1.2,8.2,8.2+rr(2,3),pick(BOOK));solid(290,294,-9.5,-1.5,8,11);solid(290,294,2,9.5,8,11);
box(330,334,-9.5,9.5,8.8,9.8,'#6d3622',true);
for(let i=0;i<11;i++)box(371+i*.12,371.3+i*.12,-9.4,-4.4,i*1.7+.6,i*1.7+.9,'#ffc93c');for(const x of[-9.4,-4.7])box(371,373,x,x+.4,0,H,'#e9a72c');solid(370.5,373.5,-9.4,-4.2,0,H);
stack(255,4,4);stack(305,-6,3);stack(412,5.5,8);
lamp(255,0,16,'#e4483b');lamp(312,0,16.5,'#ffc93c');lamp(385,1,16.5,'#e4483b');lamp(425,0,16,'#ffc93c');
// a sleeping cat on the low bridge
put(ball(1.7,12),'#ef8a3c',332,4.5,11,[0,0,0],[1.2,.8,1.6]);put(ball(1),'#ef8a3c',333,2.7,11.3);for(const x of[2.2,3.2])put(cone(.4,.8,4),'#ef8a3c',333,x,12.3);put(tor(1.4,.3,3.4),'#d9702a',331,6,10.4,X90);solid(330,334,1.6,7,9.8,12.6);
AIR.push([400,-4,0,4]);put(cyl(3.2,.5),'#e4483b',400,-4,.25);for(let i=0;i<4;i++)put(tor(.7+i*.7,.12),'#ffc93c',400,-4,.55,X90);

// The kitchen
for(const d of[-1,1]){const a=d*8.8,x0=Math.min(a,d*W),x1=Math.max(a,d*W);
  box(454,696,x0,x1,0,5,'#fff8ea');box(454,696,Math.min(d*8.5,d*W),Math.max(d*8.5,d*W),5,5.6,'#c9772e');solid(454,696,x0,x1,0,5.6);
  for(let s=458;s<694;s+=9){box(s,s+8,Math.min(d*8.6,a),Math.max(d*8.6,a),.6,4.6,d>0?'#ffd45e':'#ffffff');put(ball(.3,6),'#23305e',s+4,d*8.5,3.8)}
  for(let s=462;s<690;s+=36){box(s,s+24,Math.min(d*10.4,d*W),Math.max(d*10.4,d*W),13,19,'#fff8ea');box(s+.6,s+11.6,Math.min(d*10.25,d*W),Math.max(d*10.25,d*W),13.6,18.4,'#ffd45e');box(s+12.4,s+23.4,Math.min(d*10.25,d*W),Math.max(d*10.25,d*W),13.6,18.4,'#ffd45e');solid(s,s+24,x0+(d>0?1.6:0),x1-(d<0?1.6:0),13,19)}}
const pot=(s,x,c)=>{put(cyl(1.9,2.6),c,s,x,6.9);put(cyl(2.05,.3),'#fff',s,x,8.3);put(cyl(.2,1,.2,6),'#23305e',s,x-2.3,7.6,[0,0,1.57])};
pot(505,-10.4,'#e4483b');pot(585,10.4,'#3d6fd1');pot(630,-10.4,'#5aa86b');
for(let i=0;i<4;i++)put(cyl(1.1,rr(2.4,4),1.1),pick(['#ffe08a','#d9702a','#f7c6b0']),540+i*2.8,-10.8,7.2);
put(cyl(2.4,4),'#e4483b',548,0,2);put(cyl(2.5,.4),'#fff',548,0,4.2);AIR.push([548,1,4,4.5]);solid(545.6,550.4,-2.4,2.4,0,4.2);
put(cyl(2.4,4),'#3d6fd1',640,1,2);put(cyl(2.5,.4),'#fff',640,1,4.2);AIR.push([640,1,4,4]);solid(637.6,642.4,-1.4,3.4,0,4.2);
box(470,476,2,6,0,5,'#ffc93c',true);for(let i=0;i<7;i++)put(ball(rr(.3,.6),8),'#e3a51e',470+rr(0,.2),rr(2.5,5.5),rr(.8,4.4));
box(594,600,-4,4,0,4.2,'#d84f63',true);box(595,596.4,-3,3,4.2,4.5,'#23305e');box(597.6,599,-3,3,4.2,4.5,'#23305e');
stack(675,-4.5,4,4);
for(let s=520;s<=528;s+=4)for(const x of[-1,3,7])if(s==524)lamp(s,x,16,'#e4483b',1.3);

// The hallway
for(const s of[715,745,790,830])for(const d of[-1,1])picture(s,d,12,8,8,pick(['#ffc93c','#fff4dc','#8fd0ea']),pick(['#23305e','#5aa86b']));
box(720,728,-W,-8,0,9,'#6d3622',true);for(let i=0;i<4;i++)put(cyl(.8,rr(3,5),.5),pick(BOOK),721.5+i*1.8,-9.6,10.5);
put(cyl(1.7,6),'#23305e',752,10.8,3);for(let i=0;i<3;i++){put(cyl(.2,9,.2,6),'#ffc93c',752+i*.7-.7,10.8+(i-1)*.7,7,[.1*(i-1),0,.12]);put(tor(.6,.2,3.2),'#ffc93c',752+i*.7-.7,10+(i-1)*.7,11.4)}solid(750,754,9.1,12.5,0,11);
box(788,792,-W,-8.6,0,18,'#6d3622',true);put(cyl(2,.4),'#fff8ea',787.8,-10.8,15,X90);
for(let i=0;i<5;i++){put(cyl(.15,1,.15,6),'#ffc93c',812+i*4,-12,13,[0,0,1.2]);box(811+i*4,813.4+i*4,-12.6,-10.6,5.5,12.8,pick(BOOK))}solid(810,831,-W,-10.4,5.5,13);
stack(822,7.5,5);

// The living room
windowPane(880,1);windowPane(1000,-1);picture(930,1,12,12,8,'#ffc93c','#e4483b');picture(960,-1,12,9,8,'#fff4dc','#5aa86b');
box(868,888,3.5,W,0,3.4,'#e4483b',true);box(868,888,10,W,3.4,8,'#c73a30',true);for(const s of[868,885])box(s,s+3,3.5,W,3.4,5.4,'#c73a30',true);box(873,879,6,10,3.4,4.8,'#ffc93c');
box(908,914,-6,6,0,.6,'#6d3622');box(906,916,-5,5,3,3.7,'#8f4f2b');for(const s of[907,915])for(const x of[-4.6,4.2])box(s-.3,s+.3,x,x+.5,0,3,'#6d3622');solid(906,916,-5,5,2.9,3.7);
put(cyl(1,1.8),'#fff8ea',911,2.5,4.6);AIR.push([911,2,3.7,3.6]);
put(cyl(2.3,4,2.8),'#fff4dc',948,-7.5,2);put(cyl(.4,6),'#6d3622',948,-7.5,6);for(let i=0;i<9;i++){const a=i*.7;put(ball(1,8),i%2?'#3f9a63':'#5aba7a',948+Math.cos(a)*2.4,-7.5+Math.sin(a)*2.4,9+(i%3)*1.7,[rr(-.5,.5),a,rr(-.6,.6)],[2,.35,1.2])}solid(945,951,-10,-5,0,13);
box(992,1004,8,W,0,9,'#a8543c',true);box(994,1002,7.8,8.4,.5,6,'#33203f');box(991,1005,7.4,W,9,9.9,'#fff4dc',true);for(let i=0;i<4;i++)put(cone(.8,rr(2,4),6),i%2?'#ffc93c':'#ef8a3c',995+i*2,7.7,2);AIR.push([998,5.5,0,4]);
box(1034,1050,4,W,0,3,'#23305e',true);box(1035,1049,8.6,9.6,3.4,11.5,'#23305e',true);box(1036,1048,8.4,8.7,4.2,10.8,'#8fd0ea');
stack(1055,-8,5);stack(1030,1,2);
put(cyl(.2,3),'#23305e',985,0,18.6);

// The rooftops: streets far below, roofs, washing, chimneys
const ROOF=['#c2453a','#8a3b5c','#d9702a','#5b3b7a'], HOUSE=['#ffd9a0','#f7b7a3','#e9a0b4','#c79be0'];
for(let s=1088;s<END-4;s+=26)for(const d of[-1,1])for(const far of[0,1]){const x=d*(far?34:17.5)+rr(-1,1),w=far?8:4.6,h=far?rr(8,17):rr(2,8),L=11,c=pick(HOUSE),rc=pick(ROOF);
  box(s-L,s+L,x-w,x+w,-30,h,c);const m=new THREE.CylinderGeometry(w*1.2,w*1.2,L*2+1,3,1);put(m,rc,s,x,h+w*.55,[Math.PI/2,0,Math.PI],[1,1,1]);
  for(let q=-8;q<=8;q+=5.3)for(let y=h-3.5;y>-10;y-=5)box(s+q-1,s+q+1,x-w-.1,x+w+.1,y-1.3,y+1.3,rnd()<.45?'#fff0a0':'#6b4a86');
  if(!far&&rnd()<.6){const cx=x-d*2;box(s-1,s+1,cx-1,cx+1,h,h+w+3,'#a8443a');}}
for(let s=1086;s<END;s+=14)box(s,s+14,-W,W,-30,-29,'#7a4a78',false,.03);
const washing=(s,y,gap)=>{box(s,s+.15,-W-4,W+4,y,y+.15,'#23305e');let x=-W;while(x<W-2){const w=rr(2.4,4);if(x+w<gap-4||x>gap+4){const h=rr(3,5);box(s-.05,s+.2,x,x+w,y-h,y,pick(['#fff','#ffc93c','#8fd0ea','#e4483b']));solid(s-.3,s+.5,x,x+w,y-h,y)}x+=w+.5}};
washing(1146,14,1);washing(1186,13,-5);washing(1272,12.5,5);washing(1315,17,1);
for(const[s,x]of[[1106,-2],[1228,-1]]){box(s-1.6,s+1.6,x-1.6,x+1.6,-30,3,'#a8443a',true);box(s-1.9,s+1.9,x-1.9,x+1.9,2.4,3,'#7e2f2c');put(cyl(.9,1.4),'#d9702a',s,x,3.6);AIR.push([s,x,3,4])}
for(let i=0;i<14;i++){const s=rr(1130,END+60);for(let k=0;k<4;k++)put(ball(rr(4,7),8),'#fff1e4',s+k*6,rr(-60,60),rr(36,60),[0,0,0],[1.5,.6,1])}
finishArch(-30);
swingLamp(512,1,'#e4483b',0,.6);swingLamp(630,1,'#ffc93c',1.5,.6);swingLamp(760,0,'#8fd0ea',.6,.65);
{ // toast that pops
  const up=t=>{const u=(t*.55)%1;return u<.45?Math.sin(u/.45*Math.PI)*7:0};
  for(const s of[595.7,598.3]){const g=new THREE.Mesh(new THREE.BoxGeometry(4.6,3.6,.7),mat('#e0a052'));mover(g,s,0,2,t=>{g.position.y=2.2+up(t)});}
  solid(595,599,-2.4,2.4,.4,4,t=>[0,up(t)]);
  const f=new THREE.Group();for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(9,.2,1.8),mat(i%2?'#fff4dc':'#ffc93c'));b.position.set(Math.cos(i*Math.PI/2)*5,0,-Math.sin(i*Math.PI/2)*5);b.rotation.y=i*Math.PI/2;f.add(b)}
  mover(f,985,0,17.2,t=>{f.rotation.y=t*3});solid(976,994,-9,9,16.9,17.6);
}
}
