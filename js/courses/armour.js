// Armoury: the weapons come off the walls. Suits of armour, a samurai garden, a warship, the clock room and an arena
// Placement is (s along the course, x across, y up). Helpers are in ../game.js, museum pieces in museum-parts.js
COURSES.push({theme:'museum',id:'armour',n:'Armoury',wind:'glide',save:'best10',len:2000,pace:1.055,view:40,chip:'#8c3f4a',build:buildArmour,mid:s=>museum.mid(s),tubeColor:'#e0b040',
  tubes:[[238,330,2.6,16.4],[454,546,7.4,12.4],[846,938,-0.6,4.4],[1230,1322,3.4,16.4]],
  bends:[[58,144,-70],[159,245,65],[260,346,-67],[374,460,70],[517,603,-68],[660,746,73],[774,860,-70],[876,962,72],[978,1064,-65],[1080,1166,62],[1194,1280,-66],[1296,1382,71],[1398,1484,-66],[1500,1586,63],[1614,1700,-73],[1747,1833,67],[1880,1966,-68]],
  rooms:[
   {n:'The hall of armour',a:-40,b:360,fog:'#5f2f3c',wall:'#8a3f4a',floor:'#a5806a',ceil:'#4a2430'},
   {n:'The samurai garden',a:360,b:760,fog:'#3f3a6e',wall:'#4f4a88',floor:'#7f9a72',ceil:'#2a2650'},
   {n:'The warship',a:760,b:1180,fog:'#3f6480',wall:'#5486a5',floor:'#a8743f',ceil:'#2f4f6a'},
   {n:'The clock room',a:1180,b:1600,fog:'#6b4a2f',wall:'#8a6238',floor:'#6b4630',ceil:'#4f3524'},
   {n:'The arena',a:1600,b:2160,fog:'#a5683f',wall:'#d99a5f',floor:'#ecc98a',ceil:'#7a3f4a'}],
  hoops:[[40,0,8],[80,-4.5,12],[120,5,7],[160,-5,12],[200,-4.5,9],[240,5.5,12],[280,-4.5,6],[320,-5,12],[360,0,9],[400,5,12],[440,4.5,6],[480,-4.5,9],[520,-4,14],[560,5.5,9],[600,-5.5,13],[640,-5.5,10],[680,5,7],[720,4.5,11],[760,0,9],[802,-5.5,13],[844,-4.5,8],[886,4.5,14],[928,5,9],[970,-4.5,6],[1012,4.5,12],[1054,-4.5,8],[1096,-4,12],[1138,4.5,8],[1180,0,9],[1222,5.5,12],[1264,-5,7],[1306,-4.5,11],[1348,4,14],[1390,4,9],[1432,-4,12],[1474,-4,6],[1516,5,9],[1558,-5,12],[1600,0,9],[1640,4,13],[1680,5,7],[1720,-4,13],[1760,-5,7],[1800,5,13],[1840,5,9],[1880,-4,6],[1920,4,11],[1960,5,14],[1988,0,9]]});

function buildArmour(){
  museum.scout();
  const IRON='#dfe6f2',ST='#aab4c8',DK='#4a4f66',GOLD='#e0b040',WOOD='#8a5a34',RED='#d2403a',NV='#23305e',M=museum;
  // The hall of armour
  M.room(ROOMS[0],'#e0b98a','#ffcf8a','#b8937a');M.rope(16,350,10.4);
  const suit=(s,x,d,c=RED)=>{box(s-1.3,s+1.3,x-1.3,x+1.3,0,1.2,'#6b4a3c');for(const e of[-.55,.55])put(cyl(.42,3,.5,8),ST,s,x+e,2.7);put(cyl(1.1,3,1.3,9),IRON,s,x,5.6);for(const e of[-1,1]){put(ball(.75,8),ST,s,x+e*1.5,6.7);put(cyl(.35,2.6),IRON,s,x+e*1.6,5.3)}put(cyl(.8,1.6,.75,9),IRON,s,x,8);box(s-.85,s-.6,x-.6,x+.6,8,8.3,NV);glowing(()=>{for(const e of[-.3,.3])put(ball(.13,5),'#ff6a5a',s-.9,x+e,8.15)});put(cone(.4,1.8,6),c,s,x,9.6);solid(s-1.2,s+1.2,x-1.6,x+1.6,0,9.8)};
  for(let s=8;s<350;s+=24)for(const d of[-1,1]){const y=12,q=s+12;put(cyl(2,.35,2,14),(s/24|0)%2?RED:'#2f4378',q,d*12.6,y,[0,0,1.57]);put(ball(.6,8),GOLD,q,d*12.4,y);for(const a of[.785,-.785])put(cyl(.13,7),ST,q,d*12.75,y,[a,0,0])}
  // a halberd that chops down from the side
  const chop=(s,d,ph,sp=1.5)=>{const y=2.2;M.arm(g=>{part(g,cyl(.24,12),WOOD,6,0,0,0,0,Math.PI/2);part(g,new THREE.CylinderGeometry(2.6,2.6,.25,12,1,false,-.9,1.8),IRON,11.2,-.4,0,Math.PI/2,0,0).rotation.set(Math.PI/2,Math.PI,0);part(g,cone(.4,2.4,5),IRON,13.2,0,0,0,0,-Math.PI/2);part(g,ball(.5,7),GOLD,9.8,0)},s,d*12,y,t=>{const a=.86+.62*Math.sin(t*sp+ph);return d>0?Math.PI-a:a},[5,8,11],1.1);suit(s+2.6,d*11,d)};
  // shields that fly about like discs
  const disc=(s,ph,c,k)=>{const[lx,ly]=M.mid(s),y=M.over(s,k*.5);roam(g=>{part(g,cyl(2.2,.35,2.2,16),c,0,0);part(g,tor(2.2,.2),GOLD,0,0,0,Math.PI/2);part(g,ball(.7,8),GOLD,0,.2);for(let i=0;i<4;i++)part(g,cube(.4,.1,1.6),IRON,Math.cos(i*1.57)*1.3,.24,Math.sin(i*1.57)*1.3,0,-i*1.57+1.57)},s,1.9,2.1,.7,t=>[lx+Math.sin(t*1.05+ph)*8,y],(t,g)=>{g.rotation.y+=t*5;g.rotation.z=Math.cos(t*1.05+ph)*.4})};
  M.each(40,360,e=>{suit(e.s(.35),e.x(.35,6.8),e.dir,e.n%2?RED:'#2f6fc0');if(e.n%2)chop(e.s(.62),e.dir,e.n);if(e.n%2==0)disc(e.s(.66),e.n,e.n%4?RED:'#2f4378',e.up?4.8:-4.8)});
  M.guard(108,-1,0);M.guard(262,1,1);M.spot(186,0,0);
  M.gate(360,'#4f4a88','#e0b040');

  // The samurai garden
  hall(ROOMS[1]);glowing(()=>{for(let i=0;i<90;i++)put(ball(rr(.08,.2),4),'#ffffff',rr(364,756),rr(-12.6,12.6),19.8);put(ball(2,12),'#fff3c4',560,-6,19.4,[0,0,0],[1,.3,1])});
  for(let s=366;s<756;s+=9)for(const d of[-1,1]){for(let i=0;i<2;i++){const x=d*rr(11.4,12.7);put(cyl(.32,20,.28,7),pick(['#7fb86a','#93c97a','#6aa35a']),s+i*3,x,10)}put(ball(rr(1,1.8),7),pick(['#5f9a5a','#77ad66']),s+4,d*12,.6);if(rnd()<.4){const x=d*11.4;limb([[s,x,0],[s+.5,x-d*.6,4],[s,x-d*1.2,7]],.6,.35,'#6b4a3c');for(let i=0;i<5;i++)put(ball(rr(1.2,1.9),8),pick(['#ffb0cc','#ff9abf','#ffc9dc']),s+rr(-1.8,1.8),x-d*rr(-.4,1.6),rr(7,9.4))}}
  // gates of red beams, one around some of the hoops
  const torii=h=>{const o=h.o;for(const d of[-1,1]){put(cyl(.75,H,.65,10),'#e0483a',h.s,h.x+d*o,H/2);put(cyl(1,1.4,1,10),NV,h.s,h.x+d*o,.7);solid(h.s-.7,h.s+.7,h.x+d*o-.75,h.x+d*o+.75,0,H)}const y=Math.min(17.4,h.y+4.4);box(h.s-.7,h.s+.7,h.x-8,h.x+8,y,y+1.1,'#e0483a');box(h.s-1,h.s+1,h.x-8.8,h.x+8.8,y+1.5,y+2.2,NV);solid(h.s-.7,h.s+.7,h.x-8,h.x+8,y,y+2.2)};
  for(const h of HOOPS)if(h.s>370&&h.s<750&&Math.round(h.s/40)%2==0){const[x,o]=M.hole(h);torii({s:h.s,x,y:M.way(h.s)[3]-.6,o:o+.7})};
  const katana=(s,d,ph,sp=1.7)=>{const y=M.mid(s)[1];M.arm(g=>{part(g,cyl(.35,2.6),NV,1.3,0,0,0,0,Math.PI/2);part(g,cyl(1,.25,1,10),GOLD,2.7,0,0,0,0,Math.PI/2);part(g,cube(8,.9,.18),IRON,6.8,0);part(g,cube(8,.25,.22),'#ffffff',6.8,-.4,0,0,0,0,true);part(g,cone(.55,1.8,4),IRON,11.6,.05,0,0,0,-1.45).scale.z=.3},s,d*12.4,clamp(y+7,9,17),t=>{const a=-.55+.6*Math.sin(t*sp+ph);return d>0?Math.PI-a:a},[4.4,7.2,10],.8)};
  const lamp=(s,x,ph,c,L)=>swing(s,x,ph,.2,L,1.6,1.7,(g,L)=>{part(g,ball(1.7,12),c,0,-L,0,0,0,0,true).scale.y=1.05;for(const y of[-1.6,1.6])part(g,cyl(.8,.35,.8,10),NV,0,-L+y);part(g,cyl(.12,1.4),RED,0,-L-2.3)});
  const stick=(s,x,ph)=>roam(g=>{part(g,cyl(.9,13,.9,9),'#8fc472',0,0);for(let i=0;i<5;i++)part(g,cyl(1.02,.3,1.02,9),'#6aa35a',0,-5+i*2.5);part(g,cyl(.7,.1),'#f0f0c0',0,6.55)},s,.9,1,6.5,t=>[x,1.5+5.6*Math.sin(t*1.9+ph)]);
  M.each(360,760,e=>{if(e.n%2==0)katana(e.s(.52),e.dir,e.n);else{stick(e.s(.4),e.x(.4,6),e.n);stick(e.s(.5),e.x(.5,8),e.n+1.5)}lamp(e.s(.72),e.x(.72,8.5),e.n,e.n%2?'#ff8a5a':'#ffd07a',clamp(H-e.ly(.72),5,14))});
  {const s=500,x=-10.6;put(cyl(2.4,2.6,2.4,14),'#a8382f',s,x,4,[0,0,1.57]);for(const d of[-1.3,1.3])put(cyl(2.2,.1,2.2,14),'#fff1d8',s,x+d,4,[0,0,1.57]);box(s-2,s+2,x-1.6,x+1.6,0,1.6,WOOD);solid(s-2.4,s+2.4,x-1.6,x+1.6,0,6.4)}
  M.guard(620,1,2);AIR.push([578,0,0,3.8]);
  M.gate(760,'#5486a5','#fff1dc');

  // The warship
  hall(ROOMS[2]);for(let s=762;s<1178;s+=5)for(let i=0;i<6;i++)if((s+i*7)%3==0)box(s,s+4.9,i*4.33-13,i*4.33-8.8,0,.06,pick(['#b98348','#96642f']));
  for(const d of[-1,1])for(let s=766;s<1176;s+=22){box(s,s+20,d*12.4-.6,d*12.4+.6,0,3,'#7a4f2c');box(s,s+20,d*12.4-.8,d*12.4+.8,3,3.4,GOLD);limb([[s,d*12,3],[s+10,d*12.6,18]],.12,.12,'#e8d8b0');limb([[s+20,d*12,3],[s+10,d*12.6,18]],.12,.12,'#e8d8b0');for(let y=6;y<17;y+=3)box(s+2+(y-3)*.55,s+18-(y-3)*.55,d*12.4-.05,d*12.4+.05,y,y+.15,'#e8d8b0')}
  const mast=(s,x)=>{put(cyl(1.1,H,.9,10),WOOD,s,x,H/2);for(const y of[5,12])put(cyl(1.2,.7,1.2,10),DK,s,x,y);solid(s-1,s+1,x-1.1,x+1.1,0,H);put(cyl(.3,9),WOOD,s,x,15.5,[0,0,1.57]);solid(s-.4,s+.4,x-4.4,x+4.4,15.1,15.9);const m=new THREE.CylinderGeometry(5,5,8,8,1,true,-.85,1.7);put(m,pick(['#fff4dc','#ffe0b8']),s+3.4,x,11.4,[0,Math.PI,0],[1,1,1])};
  // cannons that fire straight across
  const gun=(s,d,ph,sp=2.6)=>{const y=M.mid(s)[1],h=Math.max(1.4,y-1.2);box(s-1.3,s+1.3,Math.min(d*9.8,d*W),Math.max(d*9.8,d*W),0,h-.8,'#7a4f2c');put(cyl(1.1,4.4,.85,10),DK,s,d*10.4,h+.3,[0,0,d*1.57]);put(tor(.85,.2),'#23283a',s,d*8.2,h+.3,[0,1.57,0]);solid(s-1.3,s+1.3,d>0?8.4:-W,d>0?W:-8.4,0,h+1.3);
    roam(g=>{part(g,ball(1.1,9),'#2a2f42',0,0);part(g,ball(.4,6),'#ffb03c',d*1,0,0,0,0,0,true);part(g,ball(.28,6),'#ffe14d',d*1.6,0,0,0,0,0,true)},s,.9,1,1,t=>{const u=(t/sp+ph)%1;return[d*(9-u*46),h+.3,u<.5?0:-999]});
    roam(g=>{for(let i=0;i<5;i++)part(g,ball(1-i*.1,7),'#dfe4ee',-d*i*.7,Math.sin(i*2)*.5,Math.cos(i*2)*.5)},s,0,0,0,()=>[d*8,h+.3],(t,g)=>{const u=(t/sp+ph)%1;g.scale.setScalar(u<.22?.3+u*5:.001)})};
  const anchor=(s,x,ph,L)=>swing(s,x,ph,.26,L,2,2,(g,L)=>{part(g,cyl(.35,4),DK,0,-L+.6);part(g,tor(.7,.2),ST,0,-L+3);part(g,cube(2.6,.4,.4),DK,0,-L+1.8);part(g,tor(2,.4,3.14),DK,0,-L+.7,0,0,0,Math.PI);for(const d of[-1,1])part(g,cone(.6,1.3,4),ST,d*2,-L+1)});
  M.each(760,1180,e=>{if(e.n%2==0)mast(e.s(.45),e.x(.45,7.8));else gun(e.s(.5),e.dir,e.n*.37);if(e.n%2)anchor(e.s(.76),e.x(.76,8.4),e.n,clamp(H-e.ly(.76),5,14));else gun(e.s(.8),-e.dir,e.n*.21,3)});
  // the ship's wheel turns around the line
  for(const h of[HOOPS.find(h=>h.s>1000),HOOPS.find(h=>h.s>1130)])rotor(g=>{part(g,tor(8.4,.5),WOOD,0,0);part(g,tor(4.6,.25),GOLD,0,0);for(let i=0;i<5;i++){const a=i*1.2566,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.45,6.4,.35,8),'#a8743f',u*7.9,v*7.9,0,0,0,a-1.571);part(g,ball(.7,7),GOLD,u*10.6,v*10.6)}},h.s,h.x,h.y,5,[5.6,7.4,9.2],.7,.7);
  const barrel=(s,ph)=>roam(g=>{part(g,cyl(1.3,3.4,1.3,10),WOOD,0,0,0,Math.PI/2);part(g,cyl(1.5,1.6,1.5,10),'#a8743f',0,0,0,Math.PI/2);for(const z of[-1.2,1.2])part(g,cyl(1.42,.3,1.42,10),DK,0,0,z,Math.PI/2)},s,1.6,1.4,1.4,t=>[Math.sin(t*.8+ph)*9.4,1.5],(t,g)=>{g.rotation.z=-Math.sin(t*.8+ph)*6});
  barrel(826,0);barrel(950,2);barrel(1078,1);M.spot(908,0,1);M.guard(1160,-1,0);
  M.gate(1180,'#8a6238','#e0b040');

  // The clock room
  M.room(ROOMS[3],'#6b4630','#ffd08a','#7f5638');
  const gear=(g,r,c,n,z=0)=>{part(g,cyl(r,.8,r,20),c,0,0,z,Math.PI/2);part(g,cyl(r*.72,.9,r*.72,18),'#5a3b2c',0,0,z,Math.PI/2);for(let i=0;i<n;i++){const a=i*6.283/n;part(g,cube(1.1,.9,.8),c,Math.cos(a)*(r+.4),Math.sin(a)*(r+.4),z,0,0,a)}for(let i=0;i<3;i++)part(g,cube(r*1.5,.7,1),c,0,0,z,0,0,i*1.047);part(g,cyl(r*.2,1.3,r*.2,10),GOLD,0,0,z,Math.PI/2)};
  const cog=(s,x,y,r,sp,c)=>{roam(g=>gear(g,r,c,Math.round(r*3)),s,0,0,0,()=>[x,y],(t,g)=>{g.rotation.z=t*sp});solid(s-.6,s+.6,x-r*.72,x+r*.72,y-r-.4,y+r+.4);solid(s-.6,s+.6,x-r-.4,x+r+.4,y-r*.72,y+r*.72)};
  for(let s=1190;s<1596;s+=26)for(const d of[-1,1]){const r=rr(1.4,2.6),y=rr(8,14);put(cyl(r,.3,r,16),'#fff1d8',s+6,d*12.7,y,[0,0,1.57]);put(tor(r,.2),GOLD,s+6,d*12.5,y,[0,1.57,0]);box(s+5.9,s+6.1,d*12.4-.05,d*12.4+.05,y,y+r*.8,NV);box(s+6,s+6+r*.6,d*12.4-.05,d*12.4+.05,y-.1,y+.1,NV)}
  const pend=(s,x,ph,L=13)=>swing(s,x,ph,.42,L,1.4,1.9,(g,L)=>{part(g,cyl(.25,L),GOLD,0,-L/2);part(g,cyl(2,.7,2,18),GOLD,0,-L,0,Math.PI/2);part(g,cyl(1.4,.8,1.4,16),'#fff0b8',0,-L,0,Math.PI/2)});
  // clock faces with an opening in the middle and hands that sweep around it
  const face=(h0,ph)=>{const m=M.mid(h0.s),h={s:h0.s,x:m[0],y:m[1]};const s=h.s;for(let i=0;i<12;i++){const a=i*.5236;put(cube(i%3?.7:1.3,2,.5),i%3?'#fff1d8':RED,s,h.x+Math.cos(a)*9.4,h.y+Math.sin(a)*9.4,[0,0,a-1.571])}put(tor(10.8,.5),GOLD,s,h.x,h.y);put(tor(4.3,.3),GOLD,s,h.x,h.y);
    rotor(g=>{part(g,cube(5.4,1,.4),NV,7,0);part(g,cone(1,1.6,4),NV,10,0,0,0,0,-1.571)},s-.6,h.x,h.y,1,[5.2,7,8.8],.8,-1.2,ph);rotor(g=>part(g,cube(3.6,1.3,.4),RED,6.1,0),s+.6,h.x,h.y,1,[5.2,7],.9,-.4,ph+2)};
  const cuckoo=(s,d,ph)=>{const y=M.mid(s)[1];box(s-2.4,s+2.4,d>0?11.4:-W,d>0?W:-11.4,y-2.6,y+2.6,WOOD);put(cone(4,2.6,4),RED,s,d*12.4,y+3.9,[0,.785,0]);roam(g=>{part(g,ball(1.5,10),'#4f9ac9',-d*1,0).scale.set(1.3,1,1);part(g,ball(1.1,9),'#5fb0dd',-d*2.8,.9);part(g,cone(.45,1.5,5),'#ffb03c',-d*4.3,.8,0,0,0,d*1.571);for(const z of[-.8,.8])part(g,ball(.22,6),NV,-d*3.3,1.3,z);for(let i=0;i<8;i++)part(g,tor(.7,.16),ST,d*(1+i*.9),-.2,0,0,1.571)},s,1.2,3.6,1.4,t=>[lerp(d*14.4,clamp(M.edge(s,d)+d*5,-13.5,13.5),Math.max(0,Math.sin(t*1.7+ph))**.5),y])};
  M.each(1180,1600,e=>{const c=['#d99a3c','#c97a3c','#e0b85a'][e.n%3];if(e.n%3==0)cog(e.s(.45),e.dir*11,e.ly(.45),4.4,e.dir*.8,c);if(e.n%3==1)pend(e.s(.45),e.x(.45,10),e.n);if(e.n%3==2)cuckoo(e.s(.5),e.dir,e.n);if(e.n%2)pend(e.s(.75),e.x(.75,10),e.n+1,clamp(H-e.ly(.75),7,14));cog(e.s(.6),e.lx(.6),e.up?Math.min(20.5,e.ly(.6)+8.4):Math.max(-.5,e.ly(.6)-8.4),3.4,.9,'#b8863c')});
  for(const h of HOOPS)if(h.s==1348||h.s==1474||h.s==1558)face(h,h.s);
  M.guard(1246,1,0);M.guard(1450,-1,2);AIR.push([1412,0,0,3.6]);
  M.gate(1600,'#d99a5f','#d2403a');

  // The arena
  hall(ROOMS[4]);M.end(ROOMS[4],'#d99a5f');
  for(const d of[-1,1])for(let s=1606;s<2150;s+=12){for(let i=0;i<3;i++)box(s,s+12,Math.min(d*(11.8+i*.5),d*W),Math.max(d*(11.8+i*.5),d*W),0,8+i*1.4,i%2?'#e8b478':'#c9854f');for(let k=0;k<4;k++)if(rnd()<.7){const x=d*(12.3+(k%2)*.4),y=9.6+(k%2)*1.4;put(cone(.6,1.5,6),pick([RED,'#3d6fd1',GOLD,'#5aa86b','#fff4dc']),s+k*3,x,y);put(ball(.4,6),'#f3c9a0',s+k*3,x,y+1)}box(s+5,s+7,d*12.6-.4,d*12.6+.4,12,H,'#e8b478');put(tor(4.6,.4,3.14),'#e8b478',s+12,d*12.6,14.8,[0,1.571,0])}
  // spears that shoot out of the walls
  const spears=(s,d,ph,ys)=>{for(const[i,y]of ys.entries())roam(g=>{part(g,cyl(.24,12),WOOD,d*6,0,0,0,0,1.571);part(g,cone(.7,2.4,5),IRON,-d*.9,0,0,0,0,d*1.571);part(g,cone(.6,1.2,6),RED,d*1.2,0,0,0,0,-d*1.571);},s+i*2,.4,1.8,.6,t=>[lerp(d*13,clamp(M.edge(s,d)+d*3.2,-12.6,12.6),Math.max(0,Math.sin(t*1.8+ph+i*.5))),y])};
  // wheels of blades
  const wheel=(s,x,y,sp,ph)=>rotor(g=>{part(g,cyl(1,.8,1,12),GOLD,0,0,0,Math.PI/2);for(let i=0;i<3;i++){const a=i*2.0944,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.3,4),WOOD,u*2,v*2,0,0,0,a-1.571);const m=part(g,new THREE.CylinderGeometry(1.8,1.8,.25,10,1,false,-1,2),IRON,u*3.4,v*3.4);m.rotation.set(Math.PI/2,0,0);m.rotation.order='ZXY';m.rotation.z=a}},s,x,y,3,[1,3.6],1.2,sp,ph);
  const spike=(g,d)=>{part(g,cube(14,20,1.4),'#8a5a34',0,0);for(let y=-9;y<10;y+=3)part(g,cube(13.6,.5,1.7),DK,0,y);for(let y=-8;y<10;y+=4)part(g,cone(.6,1.6,5),IRON,-d*7.5,y,0,0,0,d*1.571);part(g,cyl(2,.4,2,14),GOLD,-d*3.6,1,-.8,Math.PI/2)};
  const lion=(s,x)=>{M.plinth(s,x,1.9,2.6,'#e8b478');put(ball(1.8,9),'#e0a040',s+.6,x,4.4,[0,0,0],[.9,1.1,1.5]);put(ball(1.9,9),'#a8602f',s-1.2,x,6.4);put(ball(1.3,9),'#e8b45a',s-2.2,x,6.4);put(cube(.9,.7,.9),'#f3cf8a',s-3.2,x,6);for(const e of[-.5,.5]){put(ball(.2,5),NV,s-3.3,x+e,6.9);put(cyl(.4,2),'#e0a040',s-1.8,x+e*1.6,3.6)}solid(s-3,s+3,x-1.9,x+1.9,2.6,8.4)};
  M.each(1600,2000,e=>{if(e.n%3==0)spears(e.s(.4),e.dir,e.n,[e.ly(.4)-1.5,e.ly(.45)+1.5]);if(e.n%3==1)wheel(e.s(.45),e.x(.45,7.6),e.ly(.45),2.2,e.n);if(e.n%3==2)lion(e.s(.4),e.x(.4,6.4));if(e.n%2)wheel(e.s(.72),e.x(.72,8.5),e.y(.72,3),-2.4,e.n);else spears(e.s(.75),e.dir,e.n+2,[e.ly(.75)])});
  for(const[s,ph]of[[1760,0],[1880,2]]){const h=HOOPS.find(h=>Math.abs(h.s-s)<4);const[x,o]=M.hole(h);slideGate(spike,h.s,x,o,o+4.6,1.5,ph)}
  for(const s of[1700,1820,1940]){const x=M.mid(s)[0];AIR.push([s,x,0,3.6]);put(cyl(1.4,1.6,2.2,10),DK,s,x,.8);glowing(()=>put(cone(1.6,2.6,7),'#ff9a3c',s,x,2.8))}
  M.spot(1782,0,0);M.spot(1902,0,2);
  finishArch(0);
}
