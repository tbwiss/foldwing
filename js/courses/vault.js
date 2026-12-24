// The vault: past the night watch, through paintings, lasers, gems and steel doors, and away over the roofs
// Placement is (s along the course, x across, y up). Helpers are in ../game.js, museum pieces in museum-parts.js
COURSES.push({theme:'museum',id:'vault',n:'The vault',wind:'whoosh',save:'best12',len:2310,pace:1.085,view:34,chip:'#4a4f66',build:buildVault,mid:s=>museum.mid(s),tubeColor:'#ffd84f',
  tubes:[[162,254,-7,14.4],[734,814,1,3.4],[1226,1318,8.2,13.4],[1478,1570,-9.4,8.4]],
  bends:[[58,144,75],[240,326,-80],[354,440,68],[456,542,-80],[558,644,71],[660,746,-74],[774,860,76],[876,962,-79],[978,1064,80],[1080,1166,-80],[1194,1280,74],[1337,1423,-76],[1480,1566,78],[1594,1680,-75],[1737,1823,78],[1880,1966,-68],[1994,2080,69],[2092,2178,-76],[2190,2276,77]],
  rooms:[
   {n:'The night watch',a:-40,b:340,fog:'#2a3350',wall:'#44507a',floor:'#6b7699',ceil:'#1f2742'},
   {n:'The picture gallery',a:340,b:760,fog:'#5a2f44',wall:'#8a4560',floor:'#b08a6a',ceil:'#3f2033'},
   {n:'The laser hall',a:760,b:1180,fog:'#26263f',wall:'#3d3d5e',floor:'#4a4a6b',ceil:'#1f1f36'},
   {n:'The gem chamber',a:1180,b:1580,fog:'#2f4a5f',wall:'#3f6478',floor:'#d9b45a',ceil:'#22384a'},
   {n:'The great vault',a:1580,b:1980,fog:'#565e70',wall:'#7f889c',floor:'#6a7286',ceil:'#454c5e'},
   {n:'Over the roofs',a:1980,b:2470,fog:'#54407f',open:1,deep:-34,far:400}],
  hoops:[[40,0,8],[78,5,14],[115,4.5,11],[152,-5,14],[190,5.5,11],[228,-6,6],[265,-5,11],[302,5.5,7],[340,0,9],[378,-4.5,14],[416,6,8],[455,6,14],[493,-4.5,8],[531,-4.5,12],[569,5.5,6],[607,4.5,9],[645,-6,12],[684,-4.5,9],[722,5,14],[760,0,9],[798,5.5,6],[836,-5,12],[875,4.5,6],[913,-5.5,9],[951,5.5,6],[989,-5,11],[1027,5,8],[1065,5.5,11],[1104,-5,6],[1142,-5,11],[1180,0,9],[1216,6,14],[1253,-6,10],[1289,-5,14],[1325,5.5,11],[1362,-6,8],[1398,5.5,11],[1435,5.5,14],[1471,-5,8],[1507,-5,12],[1544,5,6],[1580,0,9],[1616,5.5,6],[1653,-5,12],[1689,-5.5,8],[1725,4.5,12],[1762,5.5,7],[1798,-5.5,10],[1835,5.5,14],[1871,5.5,9],[1907,-5.5,12],[1944,-4.5,7],[1980,0,9],[2017,5.5,12],[2053,-4.5,8],[2090,5.5,13],[2127,-5,9],[2163,5,12],[2200,-5.5,8],[2237,-5.5,14],[2273,5,9],[2298,0,9]]});

function buildVault(){
  museum.scout();
  const GOLD='#e0b040',ST='#aab4c8',DK='#3a4058',HI='#dfe6f2',RED='#ff3d6e',NV='#23305e',M=museum;
  // The night watch
  M.room(ROOMS[0],'#2f3a60','#ffd98a','#5c6789');for(let s=-22;s<330;s+=40)for(const d of[-1,1]){M.window(s,d,'#2f4a8f');M.picture(s+19.5,d,6,5,7)}M.rope(14,330,10.6);
  const bust=(s,x,h)=>{M.plinth(s,x,1.6,h);put(cyl(1.3,1.8,.9,9),'#f2ead8',s,x,h+.9);put(ball(1.2,10),'#f2ead8',s,x,h+2.9,[0,0,0],[.9,1.15,1]);put(cone(.3,.7,5),'#f2ead8',s-1.2,x,h+2.9,[-1.571,0,0]);solid(s-1.2,s+1.2,x-1.3,x+1.3,h,h+4.2)};
  const vase=(s,x,h,c)=>{M.plinth(s,x,1.6,h);put(cyl(.8,1.6,1.7,12),c,s,x,h+.8);put(cyl(1.7,1.8,.7,12),c,s,x,h+2.5);put(cyl(.7,.8,1.1,12),c,s,x,h+3.8);put(cyl(1.72,.3,1.72,12),GOLD,s,x,h+1.6);solid(s-1.4,s+1.4,x-1.6,x+1.6,h,h+4.2)};
  M.each(40,340,e=>{const x=e.x(.4,6.8);e.n%2?bust(e.s(.4),x,rr(4,8)):vase(e.s(.4),x,rr(5,9),pick(['#4f9ac9','#d2603a','#5aa86b']));if(e.n%3!=2)M.guard(e.s(.64),e.n%2?1:-1,e.n*1.3,1.3);else M.spot(e.s(.7),e.lx(.7),e.n,.6,1.4)});
  M.gate(340,'#8a4560',GOLD);

  // The picture gallery
  M.room(ROOMS[1],'#e0c090','#ffd98a','#9c775a');for(let s=350;s<750;s+=20)for(const d of[-1,1])M.picture(s+4,d,rr(6,10),rr(4,8),rr(6,8));
  // giant frames with torn canvas: the hole is the way through
  const canvas=(h,c,k)=>{const[hx,o0]=M.hole(h),o=o0+.7,w=M.way(h.s),y0=Math.max(0,w[2]-3),y1=Math.min(H,w[3]+3),s=h.s;holeWall(s-.4,s+.4,hx,o,y0,y1,c,null);for(let i=0;i<16;i++){const x=rr(-12,12),y=rr(1,19);if(Math.abs(x-hx)<o+1.6&&y>y0-1.6&&y<y1+1.6)continue;const q=pick(BOOK);rnd()<.5?box(s-.6-i*.02,s-.4,x-1,x+rr(.6,2),y-1,y+rr(.4,1.6),q):put(ball(rr(.8,1.8),10),q,s-.5-i*.02,x,y,[0,0,0],[1,1,.1])}
    for(const[a,b,p,q]of[[-1,0,y0,y1],[1,0,y0,y1]])for(let y=p;y<q;y+=1.5)put(cone(.75,1.6,3),'#fff4dc',s-.3,hx+a*o,y+.75,[0,0,a*1.571],[1,1,.2]);
    for(const d of[-1,1])box(s-.8,s+.8,d*12.5-.5,d*12.5+.5,0,H,GOLD);box(s-.8,s+.8,-W,W,0,.8,GOLD);box(s-.8,s+.8,-W,W,19.2,H,GOLD)};
  let ci=0;for(const h of HOOPS)if(h.s>370&&h.s<740&&ci++%2==0)canvas(h,['#3d6fd1','#e8d8b0','#2f7a6a','#d98a5a','#5a4094'][ci%5],ci);
  // pictures that swing on their wires
  const frame=(s,x,ph,c,L)=>swing(s,x,ph,.26,L,2.6,2.2,(g,L)=>{part(g,cube(5.4,4.4,.4),GOLD,0,-L);part(g,cube(4.6,3.6,.5),c,0,-L);part(g,ball(1,9),pick(BOOK),-.8,-L+.4,-.2).scale.z=.15;part(g,cube(1.6,1,.6),pick(BOOK),1,-L-.7);part(g,cube(3.6,.3,.58),'#ffffff',0,-L-1.4)});
  // a mobile that turns overhead or underfoot
  const mobile=(s,x,y,ph)=>rotor(g=>{for(let i=0;i<3;i++){const a=i*2.0944,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.14,6),DK,u*3,v*3,0,0,0,a-1.571);const c=['#e4483b','#ffc93c','#3d6fd1'][i];part(g,i==1?cyl(1.4,.3,1.4,14):i?cube(2.4,2.4,.3):cone(1.5,2.6,3),c,u*6,v*6,0,i==1?1.571:0,0,0)}part(g,ball(.6,8),GOLD,0,0)},s,x,y,3,[2.6,5.8],1.1,1.1,ph);
  M.each(340,760,e=>{if(e.n%2)frame(e.s(.5),e.x(.5,8.2),e.n,pick(['#f7efdc','#8d4fa8','#5aa86b','#ef8a3c']),clamp(H-e.ly(.5),4,14));else mobile(e.s(.48),e.x(.48,11),e.ly(.48),e.n);if(e.n%3==0)bust(e.s(.74),e.x(.74,6.8),rr(4,9));if(e.n%3==2)M.guard(e.s(.8),e.dir,e.n,1.4)});
  M.gate(760,'#3d3d5e',RED);

  // The laser hall
  hall(ROOMS[2]);for(const d of[-1,1])for(let s=766;s<1176;s+=16){const w=(a,b,y,Y,c,t)=>box(a,b,d>0?W-t:-W,d>0?W:-W+t,y,Y,c);w(s,s+1.4,0,H,'#55557c',.8);w(s+3,s+13,3,16,'#33334f',.3);glowing(()=>{w(s+3,s+13,2.4,2.6,'#5fe6ff',.4);w(s+3,s+13,16.4,16.6,'#5fe6ff',.4);w(s+7.6,s+8.4,17.4,18.2,rnd()<.5?RED:'#7dffb0',.5)})}
  for(let s=764;s<1178;s+=8)glowing(()=>{for(const x of[-8.66,-4.33,4.33,8.66])box(s,s+.12,x-2,x+2,0,.06,'#4fb8d8')});
  // beams that turn like the hands of a clock
  const sweep=(s,x,y,n,sp,ph,r=9)=>{rotor(g=>{part(g,ball(1,10),DK,0,0);part(g,ball(.5,8),RED,0,0,-.8,0,0,0,true);for(let i=0;i<n;i++){const a=i*6.2832/n;part(g,cube(r,.26,.26),RED,Math.cos(a)*r/2,Math.sin(a)*r/2,0,0,0,a,true)}},s,x,y,n,[2,4,6,r-1],.5,sp,ph);put(cyl(.5,3,.5,8),ST,s+1.6,x,y,X90);solid(s-.6,s+2.4,x-1,x+1,y-1,y+1)};
  const cover=(y,a=4.4)=>{const l=[];for(const q of[2,4.2,6.4,8.6,10.8,13,15.2,17.4])if(Math.abs(q-y)>a)l.push(q);return l};
  M.each(760,1180,e=>{const l=cover(e.ly(.35),5);M.lasers(e.s(.35),l.filter((q,i)=>i%2==0),l.filter((q,i)=>i%2).slice(0,2),e.n);
    if(e.n%3==0)sweep(e.s(.62),clamp(e.lx(.62)+e.dir*11,-11.6,11.6),e.ly(.62),3,1.4,e.n,7.4);
    if(e.n%3==1){const x=e.lx(.62);M.uprights(e.s(.62),[M.edge(e.s(.62),1)+2.6,M.edge(e.s(.62),1)+5,M.edge(e.s(.62),-1)-2.6].filter(q=>Math.abs(q)<11.6))}
    if(e.n%3==2){const s=e.s(.62),x=e.lx(.62);for(const d of[-1,1])roam(g=>{part(g,cube(.3,19,.3),RED,0,0,0,0,0,0,true);for(const y of[-9.4,9.4])part(g,cyl(.7,1,.7,8),DK,0,y)},s,.3,.25,9.6,t=>[clamp(M.edge(s,d)+d*(3.6+1.6*Math.sin(t*1.6+e.n)),-12,12),10])}
    const k=cover(e.ly(.86),4.8);M.lasers(e.s(.86),k.slice(0,1),k.slice(-1),e.n+1)});
  M.spot(912,0,0,.6,1.5);M.spot(1104,0,2,.6,1.5);AIR.push([1008,0,0,3.4]);
  M.gate(1180,'#3f6478',GOLD);

  // The gem chamber
  hall(ROOMS[3]);const GEM=['#5fe6c8','#ff7ab0','#7fb0ff','#ffd84f','#b78bff'];
  const gem=(r,c,g)=>{part(g,new THREE.CylinderGeometry(r*.6,r,r*.5,8),c,0,r*.45);part(g,new THREE.ConeGeometry(r,r*1.3,8),c,0,-r*.45,0,Math.PI);part(g,new THREE.CylinderGeometry(r*.5,r*.5,.06,8),'#ffffff',0,r*.72,0,0,0,0,true)};
  for(let s=1184;s<1576;s+=7)for(const d of[-1,1]){put(cone(rr(2,3.4),rr(1.4,3.4),9),pick(['#e8bc50','#d9a93f','#f3cf6a']),s+rr(-2,2),d*rr(11.2,12.8),1);glowing(()=>put(new THREE.OctahedronGeometry(rr(.4,.8)),pick(GEM),s,d*rr(10.8,12),rr(1.6,3)));if((s-1184)%21==0){box(s,s+6,d>0?W-.8:-W,d>0?W:-W+.8,6,14,'#2f4a5a');glowing(()=>{put(new THREE.OctahedronGeometry(1.5),pick(GEM),s+3,d*12.2,10,[0,.4,0],[1,1.4,1]);box(s+.4,s+5.6,d>0?W-.85:-W,d>0?W:-W+.85,6.4,6.7,'#fff0b0')})}}
  const jewel=(s,x,ph,c,r,y0)=>roam(g=>gem(r,c,g),s,r*.75,r*.85,r*.75,t=>[x,clamp(y0+3.2*Math.sin(t*1.2+ph),r,H-r)],(t,g)=>{g.rotation.y+=t*1.4});
  const crystal=(s,x,h,c)=>{put(cyl(2.6,1,2.6,8),'#2f4a5a',s,x,.5);for(const[a,b,k,t]of[[0,0,1,0],[.9,1.2,.62,-.25],[-.9,-1.2,.72,.22],[.6,-1,.5,.35]]){put(cyl(1.1*k+.2,h*k,.9*k+.1,6),c,s+a,x+b,h*k/2,[0,0,t]);glowing(()=>put(cone(.9*k+.1,1.6*k,6),'#ffffff',s+a,x+b-Math.sin(t)*h*k*.5,h*k+.5,[0,0,t]))}solid(s-1.6,s+1.6,x-2,x+2,0,h*.6);solid(s-1.1,s+1.1,x-1.2,x+1.2,0,h+1)};
  // coins that roll across, and stamps that come down
  const coin=(s,ph)=>roam(g=>{part(g,cyl(2.7,.7,2.7,20),GOLD,0,0,0,1.571);part(g,cyl(2.1,.8,2.1,18),'#f3cf6a',0,0,0,1.571);part(g,cube(.7,2.4,.9),GOLD,0,0)},s,.6,2.2,2.5,t=>[Math.sin(t*.95+ph)*10,2.8],(t,g)=>{g.rotation.z=-Math.sin(t*.95+ph)*3.8});
  const stamp=(s,x,ph)=>roam(g=>{part(g,cyl(1,20,1,10),HI,0,10);part(g,cyl(2.6,2,2.6,14),DK,0,0);part(g,cyl(2.7,.5,2.7,14),GOLD,0,-1.1)},s,2.2,2.5,1.6,t=>{const u=((t*.55+ph)%1);return[x,u<.7?16.8:u<.8?16.8-(u-.7)*150:1.8+(u-.8)*75]});
  M.each(1180,1580,e=>{const c=GEM[e.n%5];if(e.n%3==0)crystal(e.s(.4),e.x(.4,6),e.n%2?16:11,c);if(e.n%3==1)jewel(e.s(.42),e.x(.42,6.4),e.n,c,2.7,e.ly(.42));if(e.n%3==2)stamp(e.s(.42),e.x(.42,6.6),e.n*.3);if(e.n%2)jewel(e.s(.74),e.x(.74,6.4),e.n+2,GEM[(e.n+2)%5],2.3,e.ly(.74));else stamp(e.s(.76),e.x(.76,6.8),e.n*.23);if(e.n%4==1)coin(e.s(.58),e.n);
    if(e.n%3==1)M.lasers(e.s(.9),cover(e.ly(.9),5.4).slice(0,2),[],0)});
  M.guard(1344,1,0,1.5);M.guard(1524,-1,2,1.5);
  M.gate(1580,'#7f889c',GOLD);

  // The great vault
  hall(ROOMS[4]);for(const d of[-1,1])for(let s=1584;s<1978;s+=10){box(s,s+.7,d*12.6-.4,d*12.6+.4,0,H,'#5f677c');for(let y=2;y<19;y+=4){box(s+1.4,s+9.2,d>0?W-.35:-W,d>0?W:-W+.35,y-1.4,y+1.4,pick(['#98a1b5','#8b94a8','#a5adc0']));put(cyl(.35,.3,.35,8),GOLD,s+5.3,d*12.5,y,[0,0,1.571])}}
  // round steel doors with an opening that the bolts slide across
  const door=(h0,ph)=>{const m=M.mid(h0.s),h={x:m[0],y:m[1]},s=h0.s,r=Math.max(4.7,M.hole(h0)[1]);put(tor(r+1.6,1.5),HI,s,h.x,h.y);put(tor(r+3.2,.5),GOLD,s-.6,h.x,h.y);for(let i=0;i<12;i++){const a=i*.5236;put(cyl(.4,.5,.4,8),DK,s-1.5,h.x+Math.cos(a)*(r+1.6),h.y+Math.sin(a)*(r+1.6),X90)}
    for(let i=0;i<16;i++){const a=i*.3927;solid(s-1.2,s+1.2,h.x+Math.cos(a)*(r+1.2)-1,h.x+Math.cos(a)*(r+1.2)+1,h.y+Math.sin(a)*(r+1.2)-1,h.y+Math.sin(a)*(r+1.2)+1)}
    rotor(g=>{part(g,tor(10.4,.45),ST,0,0);for(let i=0;i<4;i++){const a=i*1.571,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.6,3.4,.6,9),GOLD,u*8.8,v*8.8,0,0,0,a-1.571);part(g,ball(.9,9),'#ff5a5a',u*10.4,v*10.4)}},s-1.8,h.x,h.y,4,[8.8],1,.8,ph)};
  const bolts=(s,d,y,ph,c=HI)=>roam(g=>{part(g,cyl(1.3,13,1.3,12),c,d*6.5,0,0,0,0,1.571);part(g,cyl(1.45,.8,1.45,12),GOLD,d*1.4,0,0,0,0,1.571);part(g,ball(1.3,10),c,0,0)},s,1.2,1.4,1.3,t=>[lerp(d*13,clamp(M.edge(s,d)+d*2.8,-13,13),Math.max(0,Math.sin(t*1.9+ph))),y],null);
  const steel=(g,d)=>{part(g,cube(14,20,2.4),ST,0,0);for(const y of[-6,0,6])part(g,cube(10,4.4,2.7),'#8b94a8',d*1,y);for(let y=-9;y<10;y+=2)part(g,cube(1.2,1,2.8),(y+9)/2%2?'#23283a':'#ffd84f',-d*6.3,y);part(g,cube(.3,20,3),RED,-d*6.95,0,0,0,0,0,true)};
  // the big lock wheels
  const lock=(s,x,y,sp,ph)=>rotor(g=>{part(g,tor(4.6,.5),HI,0,0);part(g,cyl(1.3,1.6,1.3,14),GOLD,0,0,0,1.571);for(let i=0;i<5;i++){const a=i*1.2566,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.36,5),ST,u*2.6,v*2.6,0,0,0,a-1.571);part(g,ball(.8,9),RED,u*5.6,v*5.6)}},s,x,y,5,[2,4.6],1.2,sp,ph);
  let di=0;M.each(1580,1980,e=>{const k=e.n%3;if(k==0){bolts(e.s(.4),e.dir,e.ly(.4)+1.2,e.n);bolts(e.s(.47),e.dir,e.ly(.47)-1.8,e.n+1)}if(k==1)lock(e.s(.44),clamp(e.lx(.44)+e.dir*9.4,-11,11),e.ly(.44),1.5,e.n);if(k==2){M.lasers(e.s(.4),cover(e.ly(.4),5).filter((q,i)=>i%2),[],e.n);bolts(e.s(.52),e.dir,e.ly(.52),e.n)}
    if(e.n%2)M.guard(e.s(.76),e.n%4==1?1:-1,e.n,1.5);else bolts(e.s(.76),e.dir,e.ly(.76),e.n+2,'#c9a04a')});
  for(const h of HOOPS)if(h.s>1610&&h.s<1960){const k=di++%4;if(k==1)door(h,di);if(k==3){const[x,o]=M.hole(h);slideGate(steel,h.s,x,o,o+4.4,1.7,di)}}
  AIR.push([1744,5,0,3.6]);
  M.gate(1980,'#7f889c',GOLD,46,-34,34);

  // Over the roofs
  const lights=(s,x,w,y0,y1,d)=>glowing(()=>{for(let y=y0+2;y<y1-1.6;y+=3)for(let q=-w+1;q<w-1;q+=2.4)if(rnd()<.45)box(s-w-.06,s-w,x+q,x+q+1.2,y,y+1.6,pick(['#ffe29a','#ffd070','#bfe3ff']))});
  const block=(s,x,w,top,c)=>{box(s-w,s+w,x-w,x+w,-34,top,c,false,.02);box(s-w-.3,s+w+.3,x-w-.3,x+w+.3,top,top+.6,'#8a7ab0');lights(s,x,w,-24,top)};
  const CC=['#5f5288','#6b5c96','#54497c','#77669f'];
  for(let s=1990;s<2460;s+=15)for(const d of[-1,1])for(let i=0;i<3;i++)block(s+rr(-2,2),d*(21+i*15+rr(-2,2)),rr(5,6.6),rr(-14,i?24:6),pick(CC));
  for(let s=1986;s<2320;s+=17)block(s,rr(-3,3),7.4,rr(-9,-4),pick(CC));
  glowing(()=>{put(ball(11,20),'#fff3cf',2440,64,70);for(let i=0;i<170;i++)put(ball(rr(.15,.4),4),'#ffffff',rr(1980,2470),rr(-110,110),rr(48,100))});
  // chimneys, water towers and masts that stand up into the way
  const stack=(s,x,h)=>{box(s-1.3,s+1.3,x-1.4,x+1.4,-10,h,'#b5664f',false,.02);box(s-1.6,s+1.6,x-1.7,x+1.7,h-.6,h+.2,'#e0a088');for(const e of[-.6,.6])put(cyl(.4,1.4,.5,8),'#e8b49a',s,x+e,h+.8);solid(s-1.4,s+1.4,x-1.5,x+1.5,0,h+1.2)};
  const tank=(s,x,h)=>{for(const a of[-1.5,1.5])for(const b of[-1.5,1.5])put(cyl(.2,h+8),DK,s+a,x+b,(h-8)/2);put(cyl(2.6,4.4,2.6,12),'#a8743f',s,x,h+2.2);put(cone(3,2.2,12),'#d2603a',s,x,h+5.4);for(const y of[1,3.4])put(cyl(2.7,.25,2.7,12),DK,s,x,h+y);solid(s-2.2,s+2.2,x-2.4,x+2.4,h,h+6);solid(s-1.6,s+1.6,x-1.6,x+1.6,0,h)};
  const aerial=(s,x)=>{put(cyl(.5,30,.2,6),ST,s,x,4);for(let y=4;y<18;y+=3.4)put(cyl(.12,5-y*.12),ST,s,x,y,[0,0,1.571]);glowing(()=>put(ball(.6,8),RED,s,x,19.2));solid(s-.5,s+.5,x-.6,x+.6,0,19.4);solid(s-.4,s+.4,x-2,x+2,3.8,13)};
  // helicopters with searchlights
  const heli=(s,ph,k)=>{const[lx,ly]=M.mid(s),y=M.over(s,k*.66),px=t=>lx+Math.sin(t*.9+ph)*8;const blades=[];const g=roam(g=>{part(g,ball(1.6,11),'#3d6fd1',0,0).scale.set(1,.95,1.4);part(g,ball(1.2,9),'#bfe6ff',0,.2,-1.2);part(g,cyl(.35,4.6,.2,8),'#3d6fd1',0,.4,3.6,1.571);part(g,cube(.2,1.8,.8),'#ffd84f',0,1,5.6);part(g,cyl(.16,1.2),DK,0,1.7);for(const d of[-1,1]){part(g,cyl(.14,3.4),DK,d*1,-1.9,0,1.571)}part(g,ball(.5,7),'#fff6c0',0,-1.3,-1.2,0,0,0,true)},s,2,2,1.8,t=>[px(t),y],(t,g)=>{g.rotation.z=-Math.cos(t*.9+ph)*.35;blades.forEach(b=>b.rotation.y=t*22)});
    const b=new THREE.Mesh(cube(8,.1,.5),mat(DK)),b2=b.clone();b2.geometry=cube(.5,.1,8);b.position.y=b2.position.y=2.3;g.add(b,b2);blades.push(b,b2)};
  const search=(s,x,ph,sp=1.2)=>{put(cyl(1.5,1.4,1.5,10),DK,s,x,-3.4);torch(s,x,-2.6,t=>1.571+.62*Math.sin(t*sp+ph),32,.11,'#e8f0ff')};
  M.each(1980,2310,e=>{const k=e.n%4;if(k==0)stack(e.s(.4),e.x(.4,6.8),e.ly(.4)+5);if(k==1)tank(e.s(.42),e.x(.42,7.6),clamp(e.ly(.42)-3,2,12));if(k==2)aerial(e.s(.42),e.x(.42,6.6));if(k==3)stack(e.s(.42),e.x(.42,6.8),18);
    heli(e.s(.68),e.n*1.6,e.up?5:-5);if(e.n%2)search(e.s(.82),e.lx(.82)+e.dir*3,e.n);if(e.n%3==1){const y=e.y(.24,4.8);for(const d of[-1,1])put(cyl(.4,y+8),DK,e.s(.24),d*12,(y-8)/2);limb([[e.s(.24),-12,y+.6],[e.s(.24),0,y],[e.s(.24),12,y+.6]],.14,.14,DK);solid(e.s(.24)-.3,e.s(.24)+.3,-W,W,y-.3,y+.5);for(let i=-3;i<4;i++)put(cube(1.6,1.8,.1),pick(BOOK),e.s(.24),i*3,y-.8)}});
  // the last hoops lead through a sign frame
  for(const h of HOOPS)if(h.s>2140&&h.s<2290&&Math.round(h.s/38)%2){const[hx,o]=M.hole(h);holeWall(h.s-.8,h.s+.8,hx,o+.9,Math.max(0,M.way(h.s)[2]-3),Math.min(H,M.way(h.s)[3]+3),'#6b5c96','#ff8fc8',13,0,H);glowing(()=>{for(let x=-12;x<13;x+=3)for(const y of[.5,19.5])put(ball(.4,6),'#ffe14d',h.s-1.2,x,y)})}
  AIR.push([2150,5,-34,3.8]);
  // fireworks behind the finish
  glowing(()=>{for(const[x,y,c,r]of[[-26,30,'#ff8fc8',9],[6,40,'#ffe14d',11],[34,28,'#7fe8ff',8],[-8,22,'#b0ff9a',6]])for(let i=0;i<22;i++){const a=i*.2856*4,k=r*(i%2?1:.62);limb([[LEN+120,x+Math.cos(a)*k*.45,y+Math.sin(a)*k*.45],[LEN+120,x+Math.cos(a)*k,y+Math.sin(a)*k]],.16,.3,c)}});
  finishArch(-34);
}
