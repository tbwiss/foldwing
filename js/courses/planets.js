// Planetarium: moons, orbits, telescopes, lightning and old flying machines, then out under the star dome
// Placement is (s along the course, x across, y up). Helpers are in ../game.js, museum pieces in museum-parts.js
COURSES.push({theme:'museum',id:'planets',n:'Planetarium',wind:'sky',save:'best11',len:2160,pace:1.07,view:46,chip:'#4a3f9a',build:buildPlanets,mid:s=>museum.mid(s),tubeColor:'#e0b040',
  tubes:[[170,262,-5.4,12.4],[830,922,4.2,15.4],[1146,1238,-2.2,5.4],[1310,1402,-8.6,11.4]],
  bends:[[58,144,74],[240,326,-78],[354,440,70],[456,542,-71],[558,644,76],[660,746,-70],[774,860,73],[907,993,-70],[1040,1126,74],[1154,1240,-76],[1297,1383,76],[1440,1526,-78],[1554,1640,71],[1687,1773,-71],[1820,1906,70],[1934,2020,-76],[2040,2126,71]],
  rooms:[
   {n:'The hall of moons',a:-40,b:340,fog:'#2f3570',wall:'#454d94',floor:'#8f97c9',ceil:'#20254f'},
   {n:'The orbits',a:340,b:760,fog:'#3f2a6e',wall:'#5a4094',floor:'#4a3580',ceil:'#231848'},
   {n:'The telescopes',a:760,b:1140,fog:'#2a4a66',wall:'#3f6a8a',floor:'#a88f6f',ceil:'#1f3650'},
   {n:'The lightning lab',a:1140,b:1540,fog:'#24405a',wall:'#4a6378',floor:'#6f8596',ceil:'#2a3d50'},
   {n:'The flying machines',a:1540,b:1920,fog:'#8a5a4a',wall:'#c98a68',floor:'#d9b890',ceil:'#6b4048'},
   {n:'The star dome',a:1920,b:2320,fog:'#1c1648',open:1,deep:-60,far:420}],
  hoops:[[40,0,8],[78,5.5,14],[115,-5,9],[152,-6,13],[190,5.5,7],[228,4,12],[265,-4.5,8],[302,-4,13],[340,0,9],[378,4.5,6],[416,4,9],[455,-6,14],[493,-5.5,8],[531,6,12],[569,-4.5,8],[607,-4.5,11],[645,4.5,6],[684,5.5,10],[722,-4.5,13],[760,0,9],[798,-4.5,13],[836,5.5,10],[874,4,6],[912,-5,12],[950,5,6],[988,5.5,9],[1026,-4,13],[1064,4.5,10],[1102,4,6],[1140,0,9],[1180,-5,14],[1220,-6,11],[1260,4.5,14],[1300,-5.5,10],[1340,4,13],[1380,-4,9],[1420,-4.5,13],[1460,5.5,8],[1500,-6,13],[1540,0,9],[1578,4.5,12],[1616,-5,8],[1654,5,13],[1692,5,8],[1730,-6,13],[1768,-5.5,10],[1806,4.5,7],[1844,-6,13],[1882,-4.5,10],[1920,0,9],[1960,5,14],[2000,4.5,11],[2040,-5.5,6],[2080,-4.5,10],[2120,5.5,6],[2148,0,9]]});

function buildPlanets(){
  museum.scout();
  const GOLD='#e0b040',BR='#b8863c',NV='#1f2450',CY='#7fe8ff',OR='#ff9a5a',PK='#ff8fc8',ST='#aab4c8',DK='#3a4058',M=museum;
  const stars=(r,n)=>glowing(()=>{for(let i=0;i<n;i++)put(ball(rr(.07,.2),4),pick(['#ffffff','#ffe9b0','#bfe3ff']),rr(r.a+2,r.b-2),rr(-12.6,12.6),19.85)});
  const crater=(g,r,c,c2)=>{part(g,ball(r,13),c,0,0);for(const[x,y,z,k]of[[.5,.4,-.72,.26],[-.55,.2,-.76,.18],[.1,-.5,-.82,.3],[-.3,.75,-.5,.2],[.8,-.3,-.4,.2],[-.8,-.35,.2,.24],[.3,.3,.85,.28]])part(g,ball(r*k,7),c2,x*r*.9,y*r*.9,z*r*.9)};
  const moonAt=(s,x,y,r,c='#dfe3f0',c2='#b8bdd4')=>{put(ball(r,13),c,s,x,y);for(let i=0;i<8;i++){const a=rr(0,6.28),b=rr(-1,1),q=Math.sqrt(1-b*b);put(ball(r*rr(.14,.3),7),c2,s+Math.sin(a)*q*r*.9,x+Math.cos(a)*q*r*.9,y+b*r*.9)}solid(s-r*.7,s+r*.7,x-r*.72,x+r*.72,y-r*.9,y+r*.9);solid(s-r*.5,s+r*.5,x-r*.95,x+r*.95,y-r*.6,y+r*.6)};
  // The hall of moons
  M.room(ROOMS[0],'#2c3270','#cfe0ff','#7b84bd');stars(ROOMS[0],70);M.rope(14,330,10.6);
  for(let s=-18;s<330;s+=20)for(const d of[-1,1]){const k=(s/20|0)%5;glowing(()=>{put(ball(2.3,16),'#fff6d0',s,d*12.75,12.6,[0,0,0],[.08,1,1])});put(ball(2.35,16),'#454d94',s,d*12.68,12.6+(k-2)*.02,[0,0,0],[.09,1,1.02]);put(ball(2.3,16),'#fff6d0',s+(k-2)*.9,d*12.66,12.6,[0,0,0],[.09,1,Math.abs(k-2)*.25+.2])}
  const roll=(s,ph,r=2.8)=>roam(g=>crater(g,r,'#dfe3f0','#aeb4cf'),s,r*.8,r*.85,r*.9,t=>[Math.sin(t*.75+ph)*(12-r),r+.1],(t,g)=>{g.rotation.z=-Math.sin(t*.75+ph)*(12-r)/r});
  // moons that bob up and down on a brass rod
  const bob=(s,x,ph,r,c,c2,mid=10)=>roam(g=>{crater(g,r,c,c2);part(g,cyl(.14,24),GOLD,0,12)},s,r*.8,r*.85,r*.85,t=>[x,clamp(mid+4.4*Math.sin(t*1.15+ph),r,H-r)]);
  M.each(40,340,e=>{if(e.n%2){const x=e.x(.4,6.8);M.plinth(e.s(.4),x,1.7,3);moonAt(e.s(.4),x,5.8,2.9)}else bob(e.s(.42),e.x(.42,6.8),e.n,2.5,'#f0d8a8','#cfb07a');if(e.n%3==1)roll(e.s(.75),e.n);if(e.n%3==2)bob(e.s(.74),e.x(.74,6.8),e.n+2,2.1,'#c9d6f5','#98a8d8')});
  M.guard(122,1,0,1.1);M.guard(196,-1,1,1.1);M.guard(284,1,2,1.1);
  M.gate(340,'#5a4094',GOLD);

  // The orbits
  hall(ROOMS[1]);stars(ROOMS[1],110);for(const d of[-1,1])for(let s=346;s<756;s+=18){glowing(()=>{for(let i=0;i<6;i++){const a=rr(0,16),y=rr(4,18);put(ball(rr(.1,.26),5),'#ffffff',s+a,d*12.85,y)}});box(s,s+.8,d*12.6-.4,d*12.6+.4,0,H,BR);put(tor(3.4,.12),GOLD,s+9,d*12.8,11,[0,1.571,0]);put(tor(1.8,.1),GOLD,s+9,d*12.8,11,[0,1.571,.4]);put(ball(.9,9),pick([OR,CY,PK]),s+9,d*12.6,11)}
  const PL=[['#ff9e6d','#ffc39a'],['#7fc8ff','#bfe6ff'],['#ffd97a','#fff0b8'],['#c9a6ff','#e6d4ff'],['#8fe0a8','#c9f5d4']];
  const globe=(g,x,y,r,k,ring,z=0)=>{const[c,b]=PL[k%5];part(g,ball(r,13),c,x,y,z);for(const h of[-.35,.2])part(g,cyl(r*Math.sqrt(1-h*h)*1.02,r*.16,r*Math.sqrt(1-h*h)*1.02,18),b,x,y+h*r,z);if(ring)part(g,new THREE.RingGeometry(r*1.3,r*1.85,26),'#ffe9c0',x,y,z,1.2,.2,0)};
  // planets on brass arms that circle around the line
  const orbit=(h,n,R,sp,ph)=>{const rs=[R*.62,R];rotor(g=>{part(g,tor(R,.14),GOLD,0,0);part(g,tor(R*.62,.1),GOLD,0,0);for(let i=0;i<n;i++){const a=i*6.2832/n,u=Math.cos(a),v=Math.sin(a);part(g,cyl(.16,R*.4),GOLD,u*R*.8,v*R*.8,0,0,0,a-1.571);globe(g,u*R,v*R,1.7,i+h.s,i%2,0);part(g,ball(.6,7),GOLD,u*R*.62,v*R*.62)}},h.s,h.x,h.y,n,rs,1.25,sp,ph)};
  M.each(340,760,e=>{if(e.n%2==0)orbit({s:e.b.s,x:(e.lx(1)+e.b.x)/2,y:(e.ly(1)+e.b.y)/2},e.n%4?3:4,9.7,e.n%4?.8:-.7,e.n);
    if(e.n%2)roam(g=>globe(g,0,0,2.6,e.n,1),e.s(.4),2.1,2.3,2.3,t=>[clamp(e.lx(.4)+e.dir*(7.4+1.4*Math.sin(t+e.n)),-11,11),clamp(e.ly(.4)+2.6*Math.cos(t+e.n),2.6,17.4)]);
    const s=e.s(.68);roam(g=>{part(g,ball(1.1,9),'#ffffff',0,0,0,0,0,0,true);for(let i=1;i<7;i++)part(g,ball(1-i*.12,7),i<3?'#d4f6ff':CY,-i*1.2,Math.sin(i)*.12,0,0,0,0,true)},s,1,1.1,1.1,t=>{const u=(t/3+e.n*.31)%1;return[-20+40*u,clamp(e.ly(.68)+(e.up?4.8:-4.8)+(u-.5)*3,1.4,18.6)]})});
  for(const s of[436,588,704]){const x=clamp(M.mid(s)[0]*-1.3,-9,9);put(cyl(1.6,1,2,12),BR,s,x,.5);solid(s-1.6,s+1.6,x-1.8,x+1.8,0,1.2)}AIR.push([626,-4.5,0,3.6]);
  M.gate(760,'#3f6a8a',GOLD);

  // The telescopes
  M.room(ROOMS[2],'#2f526e','#ffe0a0','#947c5e');stars(ROOMS[2],60);for(let s=772;s<1130;s+=40)for(const d of[-1,1])M.window(s,d,'#27407a');
  const scope=(s,d,ph,sp=1)=>{const y=clamp(M.mid(s)[1]-d*0,6,14);put(cyl(1.6,y-1,.8,9),DK,s,d*11.8,(y-1)/2);put(ball(1.5,9),BR,s,d*11.8,y);M.arm(g=>{part(g,cyl(1.1,5,1.3,12),GOLD,1.6,0,0,0,0,-1.571);part(g,cyl(1.3,4,1.5,12),'#3f6fb0',6,0,0,0,0,-1.571);part(g,cyl(1.75,.7,1.75,12),GOLD,8.3,0,0,0,0,-1.571);part(g,cyl(1.4,.1,1.4,12),CY,8.72,0,0,0,0,-1.571,true);part(g,cyl(.5,2,.5,8),DK,-1.6,0,0,0,0,-1.571)},s,d*11.8,y,t=>{const a=.62*Math.sin(t*sp+ph);return d>0?Math.PI-a:a},[3,5.4,7.6],1.4)};
  // glass lenses: fly through the middle, the brass rim is hard
  const lens=(h0)=>{const m=M.mid(h0.s),w=M.hole(h0)[1],h={s:h0.s,x:m[0],y:m[1]},r=Math.max(5.2,w+.8);put(tor(r,.55),GOLD,h.s,h.x,h.y);put(tor(r+.7,.2),BR,h.s,h.x,h.y);glowing(()=>{for(let i=0;i<10;i++){const a=i*.628;put(cube(.3,1,.3),CY,h.s-.5,h.x+Math.cos(a)*(r-.6),h.y+Math.sin(a)*(r-.6),[0,0,a-1.571])}});for(let i=0;i<14;i++){const a=i*.4488;solid(h.s-.5,h.s+.5,h.x+Math.cos(a)*r-.8,h.x+Math.cos(a)*r+.8,h.y+Math.sin(a)*r-.8,h.y+Math.sin(a)*r+.8)}box(h.s-.4,h.s+.4,h.x-.4,h.x+.4,0,Math.max(0,h.y-r),BR)};
  const stairs=(s,x)=>{put(cyl(.8,H,.8,10),DK,s,x,H/2);for(let i=0;i<26;i++){const a=i*.42;put(cube(3,.25,1.1),BR,s+Math.sin(a)*1.5,x+Math.cos(a)*1.5,.6+i*.75,[0,a,0])}solid(s-.8,s+.8,x-2.4,x+2.4,0,H);solid(s-2.2,s+2.2,x-1,x+1,0,H)};
  M.each(760,1140,e=>{if(e.n%2==0)scope(e.s(.5),e.dir,e.n,1.2);else stairs(e.s(.42),e.x(.42,6.8));if(e.n%3!=2)M.spot(e.s(.75),e.lx(.75)+e.dir*2,e.n,.6,1.3);if(e.n%3==1)scope(e.s(.8),-e.dir,e.n,1)});
  for(const h of HOOPS)if(h.s>780&&h.s<1130&&Math.round(h.s/38)%3==0)lens(h);
  M.gate(1140,'#4a6378',CY);

  // The lightning lab
  hall(ROOMS[3]);for(const d of[-1,1])for(let s=1146;s<1536;s+=14){const w=(a,b,y,Y,c,t)=>box(a,b,d>0?W-t:-W,d>0?W:-W+t,y,Y,c);w(s,s+12,1,7.4,'#5f7a90',.4);w(s+1,s+5,4,6.4,'#24405a',.5);glowing(()=>{w(s+1.4,s+4.6,4.8,5,'#7dffb0',.56);for(let i=0;i<3;i++)w(s+6.4+i*1.8,s+7.4+i*1.8,5,5.9,[OR,CY,'#ffe14d'][i],.5)});w(s,s+12,9,9.4,BR,.5);w(s,s+12,12,12.4,BR,.5);put(cyl(.5,3,.5,8),'#e8edf6',s+6,d*12.4,15);for(let i=0;i<3;i++)put(tor(.7,.18),ST,s+6,d*12.4,14+i,X90)}
  const coil=(s,x,h=13)=>{put(cyl(1.8,1.2,1.8,12),DK,s,x,.6);put(cyl(.8,h-2,.8,12),'#c9683c',s,x,h/2);for(let y=2;y<h-1;y+=1.1)put(tor(.86,.12),'#e08a50',s,x,y,X90);put(tor(1.7,.62),'#dfe6f2',s,x,h,X90);put(ball(.9,9),'#ffffff',s,x,h+.9);solid(s-1,s+1,x-1,x+1,0,h);solid(s-2,s+2,x-2.2,x+2.2,h-.8,h+1.6)};
  // lightning between two points that strikes and rests
  const bolt=(s,x0,x1,y,ph,sp=1.9)=>{const on=t=>Math.sin(t*sp+ph)>.1,w=(x1-x0)/2,g0=new THREE.Group();const g=roam(g=>{for(let k=0;k<2;k++){let px=-w,py=0;for(let i=1;i<=7;i++){const nx=-w+2*w*i/7,ny=i==7?0:rr(-1,1),L=Math.hypot(nx-px,ny-py);part(g,cube(L+.1,k?.14:.3,.2),k?'#ffffff':CY,(px+nx)/2,(py+ny)/2,k*.3,0,0,Math.atan2(ny-py,nx-px),true);px=nx;py=ny}}},s,.5,w,.7,t=>[(x0+x1)/2,y,on(t)?0:-999],(t,g)=>{g.scale.y=Math.sin(t*41)>0?1:-1});
    glowing(()=>{for(const x of[x0,x1])put(ball(.5,8),CY,s,x,y)})};
  const plasma=(s,x,y0,ph)=>roam(g=>{part(g,ball(.9,9),'#ffffff',0,0,0,0,0,0,true);for(let i=0;i<9;i++){const a=i*.7,b=Math.sin(i*2.1);part(g,cyl(.07,1.6),i%2?PK:'#b78bff',Math.cos(a)*1.3,b*1.3,Math.sin(a)*1.2,Math.sin(a),0,-Math.cos(a)*1.4,true)}part(g,tor(2.2,.1),CY,0,0,0,0,0,0,true);part(g,tor(2.2,.1),CY,0,0,0,1.571,0,0,true)},s,1.7,2,2,t=>[x,clamp(y0+3.4*Math.sin(t*1.3+ph),2.4,17.6)],(t,g)=>{g.rotation.z=t*2});
  M.each(1140,1540,e=>{const x=e.x(.4,6.2),w=e.d(.4)*13;if(e.n%2==0){coil(e.s(.4),x,e.n%4?15:10);bolt(e.s(.4),Math.min(x,w),Math.max(x,w),e.n%4?15.9:10.9,e.n);const y=e.y(.72,4.8);bolt(e.s(.72),-12.4,12.4,y,e.n*1.3)}
    else{plasma(e.s(.45),e.x(.45,6.8),e.ly(.45),e.n);const y=e.y(.72,4.6);bolt(e.s(.72),-12.4,12.4,y,e.n);bolt(e.s(.76),-12.4,12.4,clamp(e.ly(.76)+(y>e.ly(.72)?-5.2:5.2),1.2,18.6),e.n+2)}});
  for(const s of[1240,1480]){const h=HOOPS.find(h=>h.s>s);M.uprights(h.s-19,[clamp(M.edge(h.s-19,-1)-2.5,-12,12),clamp(M.edge(h.s-19,1)+2.5,-12,12)],CY)}
  M.guard(1360,1,1,1.2);AIR.push([1398,-4,0,3.6]);
  M.gate(1540,'#c98a68','#fff1d8');

  // The flying machines
  M.room(ROOMS[4],'#e8c49a','#ffe0a0','#c4a07a');for(let s=1556;s<1910;s+=40)for(const d of[-1,1])M.window(s,d,'#5a4a94');
  const prop=(s,x,y,n,R,sp,ph)=>{rotor(g=>{part(g,ball(1,9),RED,0,0,-.4).scale.z=1.5;for(let i=0;i<n;i++){const a=i*6.2832/n,u=Math.cos(a),v=Math.sin(a);part(g,cube(R,1.2,.3),'#a8643a',u*R/2,v*R/2,0,.3,0,a);part(g,cube(1,1.2,.32),'#ffd84f',u*R,v*R,0,.3,0,a)}},s,x,y,n,[2.2,R*.55,R*.92],.8,sp,ph);put(cyl(.8,3,.8,9),ST,s+1.8,x,y,X90);solid(s-.6,s+3,x-.9,x+.9,y-.9,y+.9)},RED='#d2403a';
  const biplane=(g,c)=>{part(g,cyl(.8,6,.45,9),c,0,0,.6,1.571);for(const y of[-.7,1.3])part(g,cube(9,.2,1.8),'#fff1d8',0,y,-.8);for(const x of[-3,-1,1,3])part(g,cyl(.08,2),BR,x,.3,-.8);part(g,cube(3,.15,1),c,0,.2,3.3);part(g,cube(.15,1.6,1),c,0,.9,3.3);part(g,ball(.5,8),'#f0c49a',0,1,.4);part(g,cube(3.4,.35,.12),BR,0,0,-2.6,0,0,.5);for(const x of[-.8,.8])part(g,cyl(.5,.2,.5,9),DK,x,-1.4,-1.2,0,0,1.571)};
  const bip=(s,ph,c,k)=>{const[lx,ly]=M.mid(s),y=M.over(s,k*.6);roam(g=>biplane(g,c),s,1.8,4,1.5,t=>[lx+Math.sin(t*.85+ph)*8,clamp(y+Math.sin(t*1.7+ph)*.5,2.2,17.4)],(t,g)=>{g.rotation.z=-Math.cos(t*.85+ph)*.4})};
  const airship=(s,x,ph,c,y0)=>roam(g=>{part(g,ball(2.5,14),c,0,1.2);for(let i=0;i<4;i++)part(g,tor(2.52,.1),'#fff1d8',0,1.2,0,0,i*.785,0);part(g,cube(1.5,1.2,1.5),BR,0,-3.4);for(const a of[-1,1])for(const b of[-1,1])part(g,cyl(.06,2.8),DK,a*.8,-1.8,b*.8)},s,2,2.2,3.4,t=>[x,clamp(y0+3*Math.sin(t*.95+ph),4,15.8)]);
  M.each(1540,1920,e=>{if(e.n%3==0)prop(e.s(.42),clamp(e.lx(.42)+e.dir*9,-10.5,10.5),e.ly(.42),3,5.6,2.4,e.n);if(e.n%3==1)airship(e.s(.42),e.x(.42,7),e.n,[RED,'#3d6fd1','#5aa86b'][e.n%3],e.ly(.42));if(e.n%3==2)prop(e.s(.45),clamp(e.lx(.45)+e.dir*9,-10.5,10.5),e.ly(.45),4,5.4,-2,e.n);bip(e.s(.72),e.n*1.9,[RED,'#3d6fd1','#e0b040'][e.n%3],e.up?5:-5)});
  M.spot(1636,0,0,.7,1.4);M.spot(1788,0,2,.7,1.4);AIR.push([1712,5,0,3.6]);
  M.gate(1920,'#c98a68',GOLD,46,-30,40);

  // The star dome
  glowing(()=>{for(let i=0;i<420;i++){const s=rr(1900,2320),q=rr(0,6.283),r=rr(60,115);put(ball(rr(.15,.55),4),pick(['#ffffff','#ffe9b8','#bfe3ff','#ffc8e8']),s,Math.cos(q)*r,9+Math.sin(q)*r)}
    for(let i=0;i<116;i++){const s=1930+i*3.3;put(ball(rr(.4,1.3),5),pick(['#8a7ad9','#a894f0','#c9b8ff']),s,rr(-14,14)+40,44+rr(-7,7))}});
  // constellations: stars joined by lines
  const sign=(s0,x0,y0,k,pts,ln)=>glowing(()=>{for(const[a,b]of pts)put(ball(.7*k/8,7),'#fff6d0',s0,x0+a*k,y0+b*k);for(const[i,j]of ln){const[a,b]=pts[i],[c,d]=pts[j];const L=Math.hypot(c-a,d-b)*k;put(cube(L,.16,.16),'#9fb8ff',s0,x0+(a+c)/2*k,y0+(b+d)/2*k,[0,0,Math.atan2(d-b,c-a)])}});
  sign(2100,-46,30,9,[[0,0],[1,.6],[2,.4],[3,.9],[3.2,2],[4.4,2.2],[4.5,1]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]);sign(2240,24,34,9,[[0,0],[1,1.4],[2,.2],[3,1.6],[4,.4]],[[0,1],[1,2],[2,3],[3,4]]);sign(2300,-34,26,11,[[0,1],[1,2],[2,1],[1,0],[3,1.4],[4,2.2],[4,.6]],[[0,1],[1,2],[2,3],[3,0],[2,4],[4,5],[4,6]]);
  const big=(s,x,y,r,k,ring)=>{const[c,b]=PL[k];put(ball(r,24),c,s,x,y);for(const h of[-.4,0,.35]){const q=r*Math.sqrt(1-h*h)*1.012;put(cyl(q,r*.12,q,26),b,s,x,y+h*r)}if(ring)put(new THREE.RingGeometry(r*1.3,r*1.9,40),'#ffe9c0',s,x,y,[1.25,.25,0])};
  big(2130,112,24,30,0);big(2230,-92,36,26,1);big(2310,70,46,22,3,1);
  for(let s=1922;s<2190;s+=9)glowing(()=>{for(const d of[-1,1])box(s,s+5,d*7-.18,d*7+.18,-2.4,-2.1,s%18?CY:PK)});
  M.each(1920,2160,e=>{if(e.n%2==0)orbit({s:e.b.s,x:(e.lx(1)+e.b.x)/2,y:(e.ly(1)+e.b.y)/2},4,9.6,e.n%4?1:-1,e.n);
    roam(g=>globe(g,0,0,e.n%2?2.9:2.4,e.n+1,e.n%2),e.s(.4),2.2,2.4,2.4,t=>[e.lx(.4)+e.dir*(7.4+1.4*Math.sin(t+e.n)),clamp(e.ly(.4)+2.6*Math.cos(t+e.n),2,18)]);
    roam(g=>{part(g,ball(1.2,9),'#fff6d0',0,0,0,0,0,0,true);for(let i=1;i<8;i++)part(g,ball(1.1-i*.12,7),i<4?'#ffe9a0':OR,-i*1.3,i*.35,0,0,0,0,true)},e.s(.7),1.1,1.2,1.2,t=>{const u=(t/2.8+e.n*.37)%1;return[-24+48*u,clamp(e.ly(.7)+(e.up?4.7:-4.7)-(u-.5)*6,1.2,18.8)]});
    if(e.n%3==1){const x=e.x(.56,8.6);roam(g=>{for(let i=0;i<5;i++){const a=i*1.2566+1.571;part(g,cone(.75,2.4,4),'#ffe14d',Math.cos(a)*1.4,Math.sin(a)*1.4,0,0,0,a-1.571,true)}part(g,ball(1.1,8),'#fff6d0',0,0,0,0,0,0,true)},e.s(.56),1,1.6,1.6,t=>[x,e.ly(.56)+Math.sin(t*1.4+e.n)*3],(t,g)=>{g.rotation.z=t})}});
  AIR.push([2056,-5,-20,3.8]);
  finishArch(-20);
}
