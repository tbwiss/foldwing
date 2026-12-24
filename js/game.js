/* ---------- Helpers ---------- */
const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, rr=(a,b)=>a+(b-a)*rnd(), pick=a=>a[Math.floor(rnd()*a.length)];
const store={get(k){try{return JSON.parse(localStorage.getItem('foldwing.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('foldwing.'+k,JSON.stringify(v))}catch(e){}}};
const fmt=t=>{const d=Math.round(t*10+1e-5);return Math.floor(d/600)+':'+String(Math.floor(d/10)%60).padStart(2,'0')+'.'+d%10};

// Courses come in themes. The front page has one tab per theme; each course names its theme
const THEMES=[{id:'play',n:'First flights'},{id:'time',n:'Time travel'},{id:'museum',n:'Museum night'}];
const COURSES=[];

/* ---------- Course: a curved line, everything is placed by (s along, x across, y up) ---------- */
const W=13, H=20;
// Everything below belongs to the course being flown; load() fills it from COURSES
let course,LEN,END,BENDS,ROOMS,HOOPS,PX,PZ,TH,AIR,LIGHTS,BOX,TUBES,GIFTS,chunks,root,parts,movers,hoopMeshes,airs,runs,best;
const curv=(s,bends=BENDS)=>{for(const[a,b,d]of bends)if(s>=a&&s<b){return d*Math.PI/180/(b-a)*(1-Math.cos((s-a)/(b-a)*2*Math.PI))}return 0};
function layLine(){PX=[];PZ=[];TH=[];let x=0,z=0,h=0;for(let i=-40;i<=END;i++){PX.push(x);PZ.push(z);TH.push(h);x+=Math.sin(h);z-=Math.cos(h);h+=curv(i)}}
const at=s=>{const u=clamp(s+40,0,PX.length-2),i=Math.floor(u),f=u-i;return[lerp(PX[i],PX[i+1],f),lerp(PZ[i],PZ[i+1],f),lerp(TH[i],TH[i+1],f)]};
const world=(s,x,y,v=new THREE.Vector3())=>{const[a,b,h]=at(s);return v.set(a+Math.cos(h)*x,y,b+Math.sin(h)*x)};

const roomAt=s=>ROOMS.find(r=>s<r.b)||ROOMS[ROOMS.length-1];

const HR=3.1;
// AIR holds warm air as s, x, y0, radius. BOX holds solids as s0,s1,x0,x1,y0,y1 and optional move(t),
// which gives [dx,dy] or, for things that travel along the course, [dx,dy,ds]. A ds of -999 means it is gone for now
const solid=(s0,s1,x0,x1,y0,y1,move)=>{const b={s0,s1,x0,x1,y0,y1,move,far:!!move&&move(0).length>2};BOX.push(b);return b};

/* ---------- Flight rules ---------- */
const FOLDS=[
 {id:'dart',n:'Dart',t:'Fastest in a straight line, but it needs early turns.',cruise:26,turn:14,agile:5,sink:2.1,wing:.78,len:1.25},
 {id:'glider',n:'Glider',t:'Floats, climbs easily and forgives mistakes.',cruise:24.2,turn:15,agile:5.5,sink:.7,wing:1.35,len:.92},
 {id:'stunt',n:'Stunt',t:'Snaps through corners, slower on the straights.',cruise:24.8,turn:19,agile:9,sink:1.7,wing:1.02,len:.88}];
const DT=1/60, TR=2.4; // TR: radius of a shortcut
const fresh=f=>({f,t:0,s:0,x:0,y:8,v:20,vx:0,vy:0,roll:0,pit:0,hoop:0,got:0,combo:0,best:0,hits:0,hitAt:-9,air:false,ev:null,tube:null,stun:0,shield:false,safe:0,item:null,draft:0,seenAt:-9});
// Hitting something. A paper clip takes the first knock
function bump(p){
  if(p.t-p.hitAt>1&&p.t>p.safe){if(p.shield){p.shield=false;p.safe=p.t+1;p.ev='saved'}else{p.hits++;p.combo=0;p.ev='hit'}}
  if(p.t<p.safe)return;
  p.hitAt=p.t;p.v=Math.max(4,p.v*.4)}
function step(p,ix,iy){
  const f=p.f; p.ev=null; p.t+=DT;
  if(p.stun>0){p.stun-=DT;ix=iy=0}
  p.roll+=(ix-p.roll)*Math.min(1,DT*(f.agile+3)); p.pit+=(iy-p.pit)*Math.min(1,DT*(f.agile+2));
  const k=curv(p.s);
  p.vx+=(p.roll*f.turn-p.vx)*DT*f.agile;
  const lift=p.pit>0?clamp(p.v/22,.35,1.1):1;
  p.vy+=(p.pit*12*lift-f.sink-p.vy)*DT*5;
  p.air=AIR.some(a=>(p.s-a[0])**2+(p.x-a[1])**2<a[3]**2&&p.y>a[2]);
  if(p.air){p.vy+=30*DT;p.v+=11*DT}
  // caught in a torch beam: the plane loses a quarter of its speed
  if(!p.tube&&p.t-p.seenAt>1.6&&LIGHTS.some(f=>f(p))){p.seenAt=p.t;p.v*=.75;p.ev='seen'}
  p.v+=((f.cruise-p.v)*(p.v<17?1.3:.42)-p.vy*.5)*DT;
  if(p.tube)p.v+=55*DT;
  p.v=clamp(p.v,5,p.tube?62:48);
  p.x+=(p.vx-(p.tube?0:k*p.v*p.v*.36))*DT; p.y+=p.vy*DT;
  const s0=p.s; p.s+=p.v*DT;
  if(p.y<.6){p.y=.6;p.vy=Math.max(0,p.vy);p.v-=p.v*.9*DT}
  if(p.y>H-.8){p.y=H-.8;p.vy=Math.min(0,p.vy)}
  if(Math.abs(p.x)>W-.9){p.x=Math.sign(p.x)*(W-.9);p.vx=0;p.v-=p.v*.6*DT}
  // shortcuts: a hit on the rim if you miss the opening, a strong draught if you don't
  if(p.tube){const q=p.tube,dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
    if(d>TR-.7){p.x=q.x+dx/d*(TR-.7);p.y=q.y+dy/d*(TR-.7);p.vx*=.8;p.vy*=.8}
    if(p.s>q.s1)p.tube=null}
  else for(const q of TUBES){if(p.s<q.s0||p.s>q.s1)continue;
    const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||.01;if(d>TR+.8)continue;
    if(s0<q.s0&&d<TR-.1){p.tube=q;p.dare--;p.v+=8;p.ev='tube';continue}
    if(s0<q.s0)bump(p);p.x=q.x+dx/d*(TR+.8);p.y=q.y+dy/d*(TR+.8)}
  if(!p.tube)for(const b of BOX){
    if(!b.far&&(p.s<b.s0-.8||p.s>b.s1+.5))continue;
    const m=b.move?b.move(p.t):[0,0];if(b.far&&(m[2]<-900||p.s<b.s0+m[2]-.8||p.s>b.s1+m[2]+.5))continue;
    const a0=b.x0+m[0]-.55,a1=b.x1+m[0]+.55,c0=b.y0+m[1]-.3,c1=b.y1+m[1]+.35;
    if(p.x<a0||p.x>a1||p.y<c0||p.y>c1)continue;
    bump(p);
    const ways=[];
    if(a0>-W+.9)ways.push([p.x-a0,-1,0]); if(a1<W-.9)ways.push([a1-p.x,1,0]);
    if(c0>.6)ways.push([p.y-c0,0,-1]); if(c1<H-.8)ways.push([c1-p.y,0,1]);
    if(ways.length){ways.sort((q,w)=>q[0]-w[0]);const w=ways[0];p.x+=w[1]*16*DT;p.y+=w[2]*16*DT;if(w[1]*p.vx<0)p.vx=0;if(w[2]*p.vy<0)p.vy=0}
    p.s=Math.max(s0,p.s-.02);
  }
  const h=HOOPS[p.hoop];
  if(h&&p.s>=h.s){p.hoop++;
    if((p.x-h.x)**2+(p.y-h.y)**2<HR*HR){p.got++;p.combo++;p.best=Math.max(p.best,p.combo);p.v+=4+Math.min(p.combo,8)*.55;p.ev='hoop'}else if(!p.tube)p.combo=0}
  return p.s>=LEN;
}
// The six rivals, fastest first. off is how far beside each hoop they aim, wob how unsteady they fly,
// dare how many shortcuts they take in a race,
// s and x where they start: slower planes get a head start
const RIVALS=[
 {n:'Mira',color:'#b78bff',fold:'stunt',dare:1,cruise:23.4,skill:.96,s:2,x:-3,off:.5,wob:0},
 {n:'Nils',color:'#5fe0a0',fold:'dart',cruise:23.4,skill:.88,s:4,x:3.2,off:-.8,wob:.04},
 {n:'Ida',color:'#ff9a3c',fold:'stunt',cruise:21,skill:.8,s:8,x:-5.5,off:1.3,wob:.08},
 {n:'Rosa',color:'#ff7aa2',fold:'glider',cruise:22,skill:.68,s:11,x:5.5,off:-1.6,wob:.06},
 {n:'Otto',color:'#e4483b',fold:'dart',cruise:20,skill:.68,s:15,x:-2.5,off:2.3,wob:.12},
 {n:'Bruno',color:'#3d6fd1',fold:'glider',cruise:19.8,skill:.66,s:18,x:2.8,off:-2.5,wob:.12}];
// Rival pilot: aims at the next hoop, looking a little ahead
function pilot(p,skill,off=0,wob=0){
  let h=HOOPS[p.hoop]||{s:LEN+40,x:0,y:9};
  if(p.dare>0){const q=TUBES.find(q=>q.s0>p.s&&q.s0-p.s<42);if(q){h={s:q.s0,x:q.x,y:q.y};off=wob=0}}
  const d=Math.max(7,h.s-p.s)/p.v, k=curv(p.s+4);
  const ix=clamp(((h.x+off-p.x)/(d*.75)+k*p.v*p.v*.36)/p.f.turn+Math.sin(p.t*1.7+off)*wob,-1,1), iy=clamp(((h.y-p.y)/(d*.75)+p.f.sink)/12,-1,1);
  return[ix*skill,iy*skill];
}

/* ---------- Building blocks for the courses ---------- */
const C=new THREE.Color(), CH=60;
let glow=false; // true: draw the next pieces as light sources
const glowing=f=>{glow=true;f();glow=false};
const buf=s=>chunks[(glow?'g':'n')+Math.floor(s/CH)]??={p:[],c:[],s:Math.floor(s/CH)*CH,glow};
const tint=(c,j=0)=>{C.set(c);if(j)C.offsetHSL(0,0,rr(-j,j));return[C.r,C.g,C.b]};
function quad(o,a,b,c,d,col){for(const v of[a,b,c,a,c,d]){o.p.push(v.x,v.y,v.z);o.c.push(...col)}}
// A box that bends with the course
function box(s0,s1,x0,x1,y0,y1,color,hard=false,j=0){
  const n=Math.max(1,Math.ceil((s1-s0)/8)), col=tint(color,j);
  for(let i=0;i<n;i++){const a=lerp(s0,s1,i/n),b=lerp(s0,s1,(i+1)/n),o=buf(a),P=(s,x,y)=>world(s,x,y);
    const A=P(a,x0,y0),B=P(a,x1,y0),D=P(a,x1,y1),E=P(a,x0,y1),F=P(b,x0,y0),G=P(b,x1,y0),I=P(b,x1,y1),J=P(b,x0,y1);
    quad(o,E,D,I,J,col);quad(o,A,F,G,B,col);quad(o,A,E,J,F,col);quad(o,B,G,I,D,col);
    if(i==0)quad(o,A,B,D,E,col); if(i==n-1)quad(o,G,F,J,I,col)}
  if(hard)solid(s0,s1,x0,x1,y0,y1);
}
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),EU=new THREE.Euler(),V=new THREE.Vector3(),S3=new THREE.Vector3();
function put(geo,color,s,x,y,rot=[0,0,0],sc=[1,1,1]){
  const g=geo.index?geo.toNonIndexed():geo.clone(), h=at(s)[2], o=buf(s), col=tint(color);
  EU.set(...rot);const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-h).multiply(Q.setFromEuler(EU));
  g.applyMatrix4(M.compose(world(s,x,y,V),q,S3.set(...sc)));
  const a=g.attributes.position;for(let i=0;i<a.count;i++){o.p.push(a.getX(i),a.getY(i),a.getZ(i));o.c.push(...col)}
}
const cyl=(r,h,r2=r,n=12)=>new THREE.CylinderGeometry(r2,r,h,n), ball=(r,n=10)=>new THREE.SphereGeometry(r,n,Math.round(n*.7)), tor=(r,t,arc=6.283)=>new THREE.TorusGeometry(r,t,6,20,arc), cone=(r,h,n=10)=>new THREE.ConeGeometry(r,h,n);
const X90=[Math.PI/2,0,0];
const BOOK=['#e4483b','#ffc93c','#3d6fd1','#f7efdc','#ef8a3c','#5aa86b','#8d4fa8','#23305e'];

// Open ground for outdoor stretches, reaching far enough to fade into the haze
const groundStrip=(a,b,lane,side,y=0,j=.012)=>{for(let s=a;s<b;s+=12){const e=Math.min(b,s+12);box(s,e,-W,W,y-1,y,lane,false,j);box(s,e,-48,-W,y-1,y+.1,side);box(s,e,W,48,y-1,y+.1,side)}};
// Floor, walls and ceiling for a room
const hall=r=>{for(let s=r.a;s<r.b;s+=10){const e=Math.min(r.b,s+10),q=Math.round(s/10)%2;box(s,e,-W-1,W+1,-1,0,r.floor,false,.025);box(s,e,-W-1,W+1,H,H+1,r.ceil,false,q?.02:0)}for(const d of[-1,1])box(r.a,r.b,Math.min(d*W,d*(W+1)),Math.max(d*W,d*(W+1)),0,H,r.wall)};
// A wall across the course with an opening: o is half its width, t its height
const wallGate=(s,o,t,c,trim,far=W+1,top=H,y0=0)=>{box(s-1.5,s+1.5,-far,-o-.3,y0,top,c);box(s-1.5,s+1.5,o+.3,far,y0,top,c);box(s-1.5,s+1.5,-o-.3,o+.3,t+.3,top,c);solid(s-1.5,s+1.5,-W,-o,0,H);solid(s-1.5,s+1.5,o,W,0,H);solid(s-1.5,s+1.5,-o,o,t,H);
  box(s-2,s+2,-o-.8,-o,y0,t+.8,trim);box(s-2,s+2,o,o+.8,y0,t+.8,trim);box(s-2,s+2,-o,o,t,t+.8,trim)};
// Pieces spread like the ribs of an umbrella: palm leaves, petals
const spokes=(n,len,tip,w,color,s,x,y,turn=0)=>{for(let i=0;i<n;i++){const a=i*6.283/n+turn;put(cone(w,len,4),Array.isArray(color)?color[i%color.length]:color,s-Math.sin(tip)*Math.sin(a)*len/2,x-Math.sin(tip)*Math.cos(a)*len/2,y+Math.cos(tip)*len/2,[0,a,tip],[1,1,.4])}};
// Anything swinging on a rope from the ceiling. make(g,L) adds the parts, hx and hy are half its size
const swing=(s,x,ph,amp,L,hx,hy,make,top=H)=>{const g=new THREE.Group(),rope=new THREE.Mesh(cyl(.1,L),mat('#5a3b2c'));rope.position.y=-L/2;g.add(rope);make(g,L);
  const ang=t=>amp*Math.sin(t*1.4+ph);mover(g,s,x,top,t=>{g.rotation.z=ang(t)});solid(s-hx,s+hx,-hx,hx,-hy,hy,t=>[x+Math.sin(ang(t))*L,top-Math.cos(ang(t))*L])};
// Part of a moving object
const part=(g,geo,c,x,y,z=0,rx=0,ry=0,rz=0,shine=false)=>{const m=new THREE.Mesh(geo,shine?new THREE.MeshBasicMaterial({color:c}):mat(c));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m};
const cube=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
// A shortcut: a cage of rings with bright green ends
function drawTube(q,c){for(let s=q.s0+3;s<q.s1-1;s+=3.2)put(tor(TR+.25,.13),c,s,q.x,q.y);
  for(let i=0;i<4;i++){const a=.785+i*1.571,x=q.x+Math.cos(a)*(TR+.25),y=q.y+Math.sin(a)*(TR+.25);box(q.s0,q.s1,x-.1,x+.1,y-.1,y+.1,c)}
  glowing(()=>{put(tor(TR+.35,.34),'#6dffb4',q.s0,q.x,q.y);put(tor(TR+.35,.22),'#6dffb4',q.s1,q.x,q.y);
    for(let s=q.s0+5;s<q.s1-3;s+=8)for(const d of[-1,1])put(cube(.14,1.5,.14),'#6dffb4',s,q.x+d*.5,q.y-TR+.2,[-Math.PI/2,d*.75,0])})}

// A bent, tapering tube through points [s, x, y]: necks, tails, branches, ropes
const limb=(pts,r0,r1,c)=>{const n=pts.length-1,up=new THREE.Vector3(0,1,0);for(let i=0;i<n;i++){const[a,x,y]=pts[i],[b,u,v]=pts[i+1],d=new THREE.Vector3(u-x,v-y,a-b),L=d.length(),e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up,d.normalize())),ra=lerp(r0,r1,i/n),rb=lerp(r0,r1,(i+1)/n);put(cyl(ra,L,rb,8),c,(a+b)/2,(x+u)/2,(y+v)/2,[e.x,e.y,e.z]);if(rb>.3)put(ball(rb,8),c,b,u,v)}};
// The straight line between the hoops at s, as [x, y]. Keep obstacles about 4 away from it
const lineAt=s=>{let i=0;while(i<HOOPS.length-2&&HOOPS[i+1].s<s)i++;const a=HOOPS[i],b=HOOPS[i+1],k=clamp((s-a.s)/(b.s-a.s),0,1);return[lerp(a.x,b.x,k),lerp(a.y,b.y,k)]};
// Join the parts of a moving object, so that it draws in one or two steps
function fuse(g){const o=[{p:[],c:[],m:flat},{p:[],c:[],m:lit}];for(const m of[...g.children]){m.updateMatrix();const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix),a=q.attributes.position,b=o[m.material.isMeshBasicMaterial?1:0],k=m.material.color;for(let i=0;i<a.count;i++){b.p.push(a.getX(i),a.getY(i),a.getZ(i));b.c.push(k.r,k.g,k.b)}g.remove(m);m.geometry.dispose();m.material.dispose()}
  for(const b of o)if(b.p.length){const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));q.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));q.computeVertexNormals();g.add(new THREE.Mesh(q,b.m))}return g}
// A solid thing that moves. path(t) gives [x, y] or [x, y, how far along the course]; half sizes hs, hx, hy. each(t,g) animates it
const roam=(make,s,hs,hx,hy,path,each)=>{const g=new THREE.Group();make(g);fuse(g);const q=path(0);mover(g,s,q[0],q[1],t=>{const p=path(t),z=clamp(s+(p[2]||0),-39,END-1);world(z,p[0],p[1],g.position);g.rotation.y=-at(z)[2];if(p.length>2)g.visible=p[2]>-900;each?.(t,g)});if(hs)solid(s-hs,s+hs,-hx,hx,-hy,hy,path);return g};
// Arms turning around a middle point, like sails or spokes. rs: distances from the middle that are solid, w: half their width
const rotor=(make,s,x,y,n,rs,w,speed,ph=0)=>{const a=t=>t*speed+ph;roam(make,s,0,0,0,()=>[x,y],(t,g)=>{g.rotation.z=a(t)});for(let i=0;i<n;i++)for(const r of rs)solid(s-.8,s+.8,-w,w,-w,w,t=>{const b=a(t)+i*6.2832/n;return[x+Math.cos(b)*r,y+Math.sin(b)*r]})};
// Two panels, 14 wide and 20 high, that open and close around cx. The gap to each side goes from lo to hi
const slideGate=(make,s,cx,lo,hi,speed,ph=0)=>{for(const d of[-1,1])roam(g=>make(g,d),s,1.2,7,10,t=>[cx+d*(7+lo+(hi-lo)*(.5+.5*Math.sin(t*speed+ph))),10])};
// A wall across the course with an opening anywhere: cx its middle, o half its width, from y0 to y1
const holeWall=(s0,s1,cx,o,y0,y1,c,trim,far=W+1,low=0,top=H)=>{const b=(x0,x1,a,e)=>{if(x1>x0&&e>a){box(s0,s1,x0,x1,a,e,c);solid(s0,s1,Math.max(x0,-W),Math.min(x1,W),a,e)}};b(-far,cx-o,low,top);b(cx+o,far,low,top);b(cx-o,cx+o,y1,top);b(cx-o,cx+o,low,y0);
  if(trim){o-=.06;y1-=.06;if(y0>low)y0+=.06;const T=(x0,x1,a,e)=>box(s0-.4,s1+.4,x0,x1,a,e,trim);T(cx-o-.8,cx-o,Math.max(low,y0-.8),y1+.8);T(cx+o,cx+o+.8,Math.max(low,y0-.8),y1+.8);T(cx-o,cx+o,y1,y1+.8);if(y0>low)T(cx-o,cx+o,y0-.8,y0)}};

const finishArch=y0=>{
  for(const x of[-10,9.4])box(LEN,LEN+.6,x,x+.6,y0,17,'#fff4dc');
  for(let i=0;i<20;i++)for(let k=0;k<3;k++)box(LEN+.1,LEN+.5,-10+i,-9+i,14+k,15+k,(i+k)%2?'#23305e':'#ffffff')};

/* ---------- Scene ---------- */
const R=new THREE.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(70,1,.2,420);
scene.fog=new THREE.Fog('#f0b767',50,190); scene.background=new THREE.Color('#f0b767');
const hemi=new THREE.HemisphereLight('#ffffff','#f0d8d4',2.3);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff0cf',1.35);sun.position.set(-.5,1,.65);scene.add(sun);
const flat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide});
const lit=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
const place=(o,s,x,y)=>{world(s,x,y,o.position);o.rotation.set(0,-at(s)[2],0,'YXZ');return o};
const mat=c=>new THREE.MeshLambertMaterial({color:c,flatShading:true,side:THREE.DoubleSide});

// Moving things. Each also has a solid box that moves with it
const mover=(o,s,x,y,fn)=>{place(o,s,x,y);root.add(o);movers.push({o,s,x,y,fn});return o};
const swingLamp=(s,x,c,ph,amp,L=11,k=1)=>{const g=new THREE.Group();const rod=new THREE.Mesh(cyl(.09,L),mat('#23305e'));rod.position.y=-L/2;const sh=new THREE.Mesh(cone(2.2,2.4,14),mat(c));sh.position.y=-L;const bl=new THREE.Mesh(ball(.8),new THREE.MeshBasicMaterial({color:'#fff3b0'}));bl.position.y=-L-1.1*k;sh.scale.setScalar(k);bl.scale.setScalar(k);g.add(rod,sh,bl);
  const ang=t=>amp*Math.sin(t*1.5+ph);mover(g,s,x,H,t=>{g.rotation.z=ang(t)});
  solid(s-1.6*k,s+1.6*k,-1.7*k,1.7*k,-1.4*k,k,t=>[x+Math.sin(ang(t))*L,H-Math.cos(ang(t))*L])};
// A beam of light that sweeps across the course. aim(t) is its angle: 0 points right, 1.57 up. spread is how fast it widens
const torch=(s,x,y,aim,L=27,spread=.13,color='#ffeeb0')=>{const g=new THREE.Group();for(const[k,o]of[[1,.2],[.55,.24]]){const c=new THREE.ConeGeometry(L*spread*k,L,16,1,true);c.translate(0,-L/2,0);c.rotateZ(Math.PI/2);g.add(new THREE.Mesh(c,new THREE.MeshBasicMaterial({color,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})))}
  const b=part(g,cyl(.3,1.6,.5,8),'#3a3f52',-.5,0,0,0,0,-Math.PI/2);b.renderOrder=0;mover(g,s,x,y,t=>{g.rotation.z=aim(t)});
  LIGHTS.push(p=>{const ds=p.s-s;if(Math.abs(ds)>L*spread+1)return false;const a=aim(p.t),dx=p.x-x,dy=p.y-y,l=dx*Math.cos(a)+dy*Math.sin(a),w=dy*Math.cos(a)-dx*Math.sin(a);return l>1&&l<L&&w*w+ds*ds<(l*spread+.3)**2})};
// Hoops
const hoopGeo=tor(HR,.24), fleck=new THREE.PlaneGeometry(.28,.5), fm=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.75,side:THREE.DoubleSide,fog:false});
// Wind streaks
const streaks=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:0,fog:false}));
{const p=new Float32Array(40*6);streaks.geometry.setAttribute('position',new THREE.BufferAttribute(p,3));streaks.frustumCulled=false;cam.add(streaks);scene.add(cam)}
const SX=Array.from({length:40},()=>({a:Math.random()*6.28,r:3+Math.random()*5,z:-Math.random()*40}));

// Falling snow, wrapped around the camera
const FL=260, snow=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:'#ffffff',size:.2,transparent:true,opacity:.9,fog:false}));
{const p=new Float32Array(FL*3);for(let i=0;i<p.length;i++)p[i]=Math.random()*50;snow.geometry.setAttribute('position',new THREE.BufferAttribute(p,3));snow.frustumCulled=false;scene.add(snow)}
function snowfall(dt,on){snow.visible=on;if(!on)return;const a=snow.geometry.attributes.position,c=cam.position;for(let i=0;i<FL;i++){let x=a.getX(i)+dt*Math.sin(clock+i)*1.5,y=a.getY(i)-dt*(3+i%3),z=a.getZ(i);x-=Math.floor((x-c.x+25)/50)*50;y-=Math.floor((y-c.y+25)/50)*50;z-=Math.floor((z-c.z+25)/50)*50;if((x-c.x)**2+(y-c.y)**2+(z-c.z)**2<100)y+=22;a.setXYZ(i,x,y,z)}a.needsUpdate=true}

// Paper planes
const sheet=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fffdf4';g.fillRect(0,0,256,256);g.fillStyle='#9cc4ea';for(let y=20;y<256;y+=22)g.fillRect(0,y,256,3);g.fillStyle='#ee7d74';g.fillRect(52,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
function plane(f,color,ghost){
  const w=f.wing,l=f.len,N=[0,0,-1.55*l],TL=[-w*1.15,.26,1*l],TR=[w*1.15,.26,1*l],CL=[-.09,.05,1*l],CR=[.09,.05,1*l],K=[0,-.52,1*l],ML=[-w*.95,.18,-.05*l],MR=[w*.95,.18,-.05*l];
  const tri=f.id=='dart'?[N,TL,CL,N,CR,TR]:[N,ML,CL,ML,TL,CL,N,CR,MR,MR,CR,TR];
  if(f.id=='stunt'){tri.push(TL,[-w*1.2,.85,1.1*l],ML,TR,MR,[w*1.2,.85,1.1*l])}
  const keel=[N,CL,K,N,K,CR];
  const make=(t,m)=>{const g=new THREE.BufferGeometry(),p=[],u=[];for(const v of t){p.push(...v);u.push(v[0]*.35+.5,v[2]*.35+.5)}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();return new THREE.Mesh(g,m)};
  const o=ghost?{transparent:true,opacity:.5,depthWrite:false}:{};
  const g=new THREE.Group();
  g.add(make(tri,new THREE.MeshLambertMaterial({color,map:sheet,side:THREE.DoubleSide,flatShading:true,...o})),make(keel,new THREE.MeshLambertMaterial({color:ghost?color:'#c9d3e6',side:THREE.DoubleSide,flatShading:true,...o})));
  g.rotation.order='YXZ';return g}
let me=null; // A name that floats above a plane
function tag(text,color){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d'),write=()=>{g.clearRect(0,0,256,64);g.font='44px "Patrick Hand",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=10;g.strokeStyle='#23305e';g.strokeText(text,128,32);g.fillStyle=color;g.fillText(text,128,32)};write();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;document.fonts?.load('44px "Patrick Hand"').then(()=>{write();t.needsUpdate=true}).catch(()=>{});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false,depthWrite:false}));s.scale.set(4,1,1);scene.add(s);return s}
// Things you can pick up and use
const ITEMS={
 ball:{n:'Paper ball',svg:'<path d="M20 5l11 5 5 12-6 11-12 4-11-7-3-12 7-10z" fill="#fff"/><path d="M20 5l-3 11 12 3 7 3M17 16L4 18M17 16l1 21M29 19l1 14M29 19l2-9" fill="none"/>'},
 gust:{n:'Gust',svg:'<path d="M4 15h20a5 5 0 1 0-5-6M4 22h28a5 5 0 1 1-5 6M4 29h13a4 4 0 1 1-4 5" fill="none"/>'},
 clip:{n:'Paper clip',svg:'<path d="M13 12v15a7 7 0 0 0 14 0V10a5 5 0 0 0-10 0v15a2.500 2.500 0 0 0 5 0V13" fill="none"/>'}};
const giftSheet=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fffdf4';g.fillRect(0,0,128,128);g.lineWidth=12;g.strokeStyle='#e4483b';g.strokeRect(6,6,116,116);g.fillStyle='#e4483b';g.font='bold 92px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',64,70);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const giftGeo=cube(1.9,1.9,1.9), giftMat=new THREE.MeshBasicMaterial({map:giftSheet}), ballGeo=new THREE.IcosahedronGeometry(.75,0), ballMat=mat('#fffdf4');
const wakeGeo=new THREE.CylinderGeometry(.5,1.9,13,10,1,true);wakeGeo.rotateX(-Math.PI/2);wakeGeo.translate(0,0,8);
const haloGeo=tor(1.75,.13);
function outfit(o){ // slipstream behind a plane, and the paper clip around it
  const wake=new THREE.Mesh(wakeGeo,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.12,depthWrite:false,side:THREE.DoubleSide,fog:false})),halo=new THREE.Mesh(haloGeo,mat('#dfe7f5'));halo.visible=false;o.add(wake,halo);return{wake,halo}}
let balls=[], rings=[];
let rivals=null, ghostTag=null; // rivals: one plane and name tag for each of RIVALS
let ghost=null;
const shade=new THREE.Mesh(new THREE.CircleGeometry(1,20),new THREE.MeshBasicMaterial({color:'#23102e',transparent:true,opacity:.35,depthWrite:false}));shade.rotation.order='YXZ';scene.add(shade);
const groundUnder=(s,x,y,t)=>{let g=roomAt(s).deep||0;for(const b of BOX)if(!b.move&&s>b.s0-.3&&s<b.s1+.3&&x>b.x0-.3&&x<b.x1+.3&&b.y1<=y+.3&&b.y1>g)g=b.y1;return g};

/* ---------- Sound ---------- */
let AC=null,muted=store.get('muted')===true;
// iPhones treat Web Audio like a ringtone and mute it in silent mode, unless the page asks for playback.
// Playback also pauses other music, so the game only asks for it while its own sound is on.
const session=()=>{try{if(navigator.audioSession)navigator.audioSession.type=muted?'ambient':'playback'}catch(e){}};
// iOS can pause sound at any time (a permission question, a call, another tab), so keep asking for it back
const wake=()=>{if(AC&&AC.state!='running')try{AC.resume()?.catch?.(()=>{})}catch(e){}};
function audio(){session();if(!AC)try{AC=new(window.AudioContext||webkitAudioContext)()}catch(e){AC=null}wake()}
for(const n of['touchend','pointerup','click'])addEventListener(n,wake,true);
setInterval(()=>{if(!document.hidden&&(state=='fly'||state=='count'))wake()},700);
function tone(f,d=.18,type='triangle',g=.16,to=f){if(!AC||muted)return;const o=AC.createOscillator(),a=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(AC.destination);o.start();o.stop(t+d)}
// Wind: each course has its own, unless the player chose another one for it
let gust=null,gustT=0,trial=0;
const windKind=()=>{if(store.get('noWind'))return'off';const k=store.get('wind.'+course.id);return Wind.NAMES[k]?k:course.wind};
const windStop=()=>{if(gust){gust.stop();gust=null}};
function windStart(){windStop();if(!AC||muted||windKind()=='off')return;gust=Wind.start(AC,AC.destination,windKind());gustT=AC.currentTime}
function windStep(speed,turn){if(!gust)return;const t=AC.currentTime,dt=t-gustT;if(dt<.05)return;gustT=t;gust.step(t,Math.min(dt,.2),speed,turn)}
const drawMute=()=>{$('sound').innerHTML='<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/>'+(muted?'<path d="M16 9l6 6M22 9l-6 6"/>':'<path d="M16 9q2 3 0 6M19 6q4 6 0 12"/>')+'</svg>'};drawMute();
$('sound').onclick=()=>{muted=!muted;store.set('muted',muted);session();drawMute();if(state=='fly'||state=='count')windStart()};

/* ---------- Steering ---------- */
let mode='drag', flip=store.get('invert')===true;
const tilt={on:false,x:0,p:0,zero:null,last:0}, keys={}, drag={on:false,x:0,y:0,ix:0,iy:0};
// Work from the direction of gravity, so it holds in any grip, portrait or landscape
function onTilt(e){
  if(e.beta==null||e.gamma==null)return;
  const r=Math.PI/180,b=e.beta*r,g=e.gamma*r,ux=-Math.cos(b)*Math.sin(g),uy=Math.sin(b),uz=Math.cos(b)*Math.cos(g);
  const a=(screen.orientation?.angle??window.orientation??0)*r, sx=ux*Math.cos(a)-uy*Math.sin(a), sy=ux*Math.sin(a)+uy*Math.cos(a);
  tilt.x=-Math.asin(clamp(sx,-1,1))/r; tilt.p=Math.atan2(sy,uz)/r; tilt.last=performance.now();
}
const wrap=d=>((d+540)%360)-180, curve=v=>{const a=Math.abs(v),z=.06;return a<z?0:Math.sign(v)*Math.min(1,((a-z)/(1-z))**feel.e)};
// How far to tilt (degrees across and up) or drag (pixels) for full steering
const FEEL=[{n:'Gentle',x:40,y:31,d:84,e:1.3},{n:'Normal',x:29,y:22.5,d:66,e:1.18},{n:'Quick',x:26,y:20,d:60,e:1.15}];
let feel=FEEL[store.get('feel')]||FEEL[1];
function setFeel(f){feel=f;store.set('feel',FEEL.indexOf(f));drawFeel()}
function drawFeel(){$('feelNow').textContent=tr('Steering: {0}',tr(feel.n));drawSettings()}
$('feelNow').onclick=()=>setFeel(FEEL[(FEEL.indexOf(feel)+1)%FEEL.length]);
// The settings page: every row is a label, its options, which one is on, and what choosing does
let control=store.get('control')=='drag'?'drag':'tilt';
function drawSettings(){
  const rows=[
    touch&&!tiltGone&&['Control',['Tilt phone','Drag finger'],control=='tilt'?0:1,i=>{control=i?'drag':'tilt';store.set('control',control)}],
    ['Reaction',FEEL.map(f=>f.n),FEEL.indexOf(feel),i=>setFeel(FEEL[i])],
    touch&&!tiltGone&&['Climb',['Tip towards you','Tip away'],flip?1:0,i=>{flip=!!i;store.set('invert',flip)}],
    ['Wind sound',['Per course','Off'],store.get('noWind')?1:0,i=>store.set('noWind',!!i)]].filter(Boolean);
  $('options').innerHTML=rows.map(([n,o,on],k)=>`<div role="radiogroup" aria-label="${tr(n)}"><p>${tr(n)}</p><div>${o.map((t,i)=>`<button role="radio" id="set-${k}-${i}" aria-checked="${i==on}">${tr(t)}</button>`).join('')}</div></div>`).join('');
  rows.forEach(([,o,,go],k)=>o.forEach((t,i)=>$(`set-${k}-${i}`).onclick=()=>{go(i);drawSettings();$(`set-${k}-${i}`)?.focus()}))}
$('gear').onclick=()=>{drawSettings();show('settings')};$('settled').onclick=()=>{show('menu');drawAll()};
function input(){
  let x=0,y=0;
  if(mode=='tilt'&&tilt.zero){x=curve(clamp((tilt.x-tilt.zero.x)/feel.x,-1,1));y=curve(clamp(wrap(tilt.p-tilt.zero.p)/feel.y,-1,1))}
  if(drag.on){x=drag.ix;y=drag.iy}
  const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowUp||keys.w?1:0)-(keys.ArrowDown||keys.s?1:0);
  if(kx)x=kx;if(ky)y=ky; return[x,flip?-y:y];
}
const level=()=>{tilt.zero={x:clamp(tilt.x,-15,15),p:tilt.p}};
const view=$('view'), stick=$('stick');
view.addEventListener('pointerdown',e=>{if(state!='fly'&&state!='count')return;if(mode=='tilt'){use(P);return} // tilting leaves the thumbs free, so a tap anywhere uses the item
  drag.on=true;drag.id=e.pointerId;drag.x=e.clientX;drag.y=e.clientY;drag.ix=drag.iy=0;try{view.setPointerCapture(e.pointerId)}catch(_){}stick.hidden=false;stick.style.left=e.clientX+'px';stick.style.top=e.clientY+'px';knob()});
const knob=()=>stick.firstElementChild.style.transform=`translate(${drag.ix*46}px,${-drag.iy*46}px)`;
view.addEventListener('pointermove',e=>{if(!drag.on||e.pointerId!=drag.id)return;drag.ix=clamp((e.clientX-drag.x)/feel.d,-1,1);drag.iy=clamp(-(e.clientY-drag.y)/feel.d,-1,1);knob()});
const drop=()=>{drag.on=false;drag.ix=drag.iy=0;stick.hidden=true};
for(const n of['pointerup','pointercancel','lostpointercapture'])view.addEventListener(n,drop);
addEventListener('keydown',e=>{if(e.target.matches?.('input,textarea'))return;const k=e.key.length==1?e.key.toLowerCase():e.key;keys[k]=true;if(k.startsWith('Arrow'))e.preventDefault();if(k==' '&&state=='fly'){e.preventDefault();if(!e.repeat)use(P)}if(k=='Escape'||k=='p'){if(state=='fly'||state=='count')pause();else if(state=='pause')resume()}});
addEventListener('keyup',e=>{keys[e.key.length==1?e.key.toLowerCase():e.key]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});

/* ---------- Permission for tilt ---------- */
const touch=matchMedia('(pointer:coarse)').matches;
let extra='', tiltGone=!touch; // extra: a message on the front page. tiltGone: no tilt on this device
const noTilt=why=>{tiltGone=true;extra=why||'';drawAll()};
const DO=window.DeviceOrientationEvent, DM=window.DeviceMotionEvent;
async function askTilt(){
  try{
    if(!DO)return false;
    const asks=[];for(const T of[DO,DM])if(T?.requestPermission)asks.push(T.requestPermission());
    // Chrome may answer 'prompt'; only a refusal stops us, then silence decides
    const res=await Promise.allSettled(asks);if(res[0]&&(res[0].reason||res[0].value=='denied'))return false;
    if(!tilt.on){tilt.on=true;addEventListener('deviceorientation',onTilt)}
    tilt.last=0;for(let i=0;i<12&&!tilt.last;i++)await new Promise(r=>setTimeout(r,100));
    return tilt.last>0;
  }catch(e){return false}
}

/* ---------- Race ---------- */
let camS=null, state='menu', fold=FOLDS.find(f=>f.id==store.get('fold'))||FOLDS[0], P=fresh(fold), acc=0, clock=0, countT=0, trail=[], endT=0, lock=null;
const REC=6;
// Rivals fly live, by the same rules as the player. r is their trail, t their finishing time
const newRival=v=>{const p=fresh({...FOLDS.find(f=>f.id==v.fold),cruise:v.cruise*(course.pace||1)});p.s=v.s;p.x=v.x;p.dare=v.dare;return{v,p,r:[],t:null,wait:0}};
function flyRival(q){const p=q.p;if(q.t!=null)return;const n=Math.round(p.t/DT);if(n%REC==0)q.r.push([p.s,p.x,p.y,p.roll]);const[a,b]=pilot(p,q.v.skill,q.v.off,q.v.wob);if(step(p,a,b)){q.t=p.t;q.r.push([p.s,p.x,p.y,0])}}
// When would this rival finish from here, if nobody interferes?
function finishTime(q){if(q.t!=null)return q.t;const c={v:q.v,p:{...q.p},r:[],t:null};for(let i=0;i<60*120&&c.t==null;i++)flyRival(c);return c.t??c.p.t}

/* ---------- Items ---------- */
const everyone=()=>[P,...runs.filter(q=>q.t==null).map(q=>q.p)], nameOf=p=>runs.find(q=>q.p==p)?.v.n;
const ahead=(p,far)=>everyone().filter(o=>o!=p&&o.s>p.s+1&&o.s<p.s+far).sort((a,b)=>a.s-b.s)[0];
let lastAttack=-9;
function whack(p,by){
  if(p.t<p.safe)return;
  if(p.shield){p.shield=false;p.safe=p.t+1;if(p==P){say(tr('Paper clip saved you'),1.2);tone(900,.2,'triangle',.14,500)}return}
  p.stun=.8;p.hitAt=p.t;p.v=Math.max(6,p.v*.45);p.combo=0;p.safe=p.t+1.6;
  if(p==P){shake=.5;tone(200,.3,'square',.1,70);try{navigator.vibrate?.(80)}catch(e){}say(by?tr('{0} got you',nameOf(by)):tr('Hit'),1.1)}
  else if(by==P){say(tr('You got {0}',nameOf(p)),1.2);tone(660,.12);setTimeout(()=>tone(990,.2),90)}
}
function use(p){
  const it=p.item;if(!it||state!='fly'||p.stun>0)return;p.item=null;const mine=p==P;
  if(it=='clip'){p.shield=true;if(mine)tone(700,.18,'triangle',.14,1050)}
  if(it=='ball'){const to=ahead(p,mine?95:60),m=new THREE.Mesh(ballGeo,ballMat);root.add(m);balls.push({s:p.s+2,x:p.x,y:p.y,v:Math.max(20,p.v)+34,to,by:p,m,age:0});
    if(mine)tone(420,.16,'triangle',.14,820);if(to==P){lastAttack=P.t;say(tr('{0} throws! Dodge',nameOf(p)),1);tone(1200,.1,'square',.06);setTimeout(()=>tone(1200,.1,'square',.06),160)}}
  if(it=='gust'){const m=new THREE.Mesh(tor(1,.12),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,fog:false}));place(m,p.s,p.x,p.y);root.add(m);rings.push({m,age:0,p});if(mine||Math.abs(p.s-P.s)<30)tone(260,.4,'triangle',.12,90);
    for(const o of everyone())if(o!=p&&o.s>p.s-7&&o.s<p.s+(mine?30:12)&&o.t>o.safe){if(o.shield){o.shield=false;o.safe=o.t+1;continue}o.vx+=(o.x>=p.x?1:-1)*24;o.v=Math.max(7,o.v*.6);o.safe=o.t+.8;if(o==P){say(tr('{0} blew you aside',nameOf(p)),1.1);shake=.3;lastAttack=P.t}}}
  if(mine)drawItem();
}
function drawItem(){const b=$('item'),i=ITEMS[P.item];b.hidden=!i;if(i){b.innerHTML='<svg viewBox="0 0 40 40" stroke="#23305e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+i.svg+'</svg>';b.setAttribute('aria-label',tr('Use {0}',tr(i.n)))}}
$('item').addEventListener('pointerdown',e=>{e.stopPropagation();use(P)});
$('item').onclick=e=>{if(e.detail==0)use(P)}; // from a keyboard
let shown=store.get('itemsSeen')||0;
function items(){
  // gifts
  for(const g of GIFTS){
    if(!g.gone&&P.s>=g.s&&P.s-P.v*DT*1.5<g.s&&Math.hypot(P.x-g.x,P.y-g.y)<2.7&&!P.item){
      const place=1+runs.filter(q=>q.p.s>P.s).length,q=Math.random();P.item=place==1?(q<.6?'clip':'gust'):place<4?(q<.5?'ball':q<.78?'gust':'clip'):(q<.5?'ball':q<.9?'gust':'clip');
      g.gone=true;drawItem();tone(780,.1);setTimeout(()=>tone(1170,.16),80);
      say(tr(shown<4?(mode=='tilt'?'{0}. Tap to use':touch?'{0}. Tap the button':'{0}. Press space'):'{0}',tr(ITEMS[P.item].n)),1.4);if(shown<4)store.set('itemsSeen',++shown)}
    for(const q of runs)if(q.t==null&&q.p.s>=g.s&&q.p.s-q.p.v*DT<g.s&&!q.p.item&&Math.random()<.42){q.p.item=pick3(Math.random());q.wait=q.p.t+1.5+Math.random()*4}}
  // rivals use what they have
  for(const q of runs){const p=q.p;if(q.t!=null||!p.item||p.t<q.wait)continue;
    const quiet=P.t-lastAttack>7&&P.t>9;
    if(p.item=='clip')use(p);
    else if(p.item=='ball'){const o=ahead(p,45);if(o&&(o!=P||quiet))use(p)}
    else if(everyone().some(o=>o!=p&&(o!=P||quiet)&&o.s>p.s&&o.s<p.s+10)&&(quiet||Math.abs(P.s-p.s)>14))use(p)}
  // paper balls in flight
  balls=balls.filter(b=>{b.age+=DT;const to=b.to;b.s+=b.v*DT;
    if(to){const dx=to.x-b.x,dy=to.y-b.y,d=Math.hypot(dx,dy)||.01,m=Math.min(d,(b.by==P?17:8.5)*DT);b.x+=dx/d*m;b.y+=dy/d*m;
      if(b.s>to.s-.8){if(!b.over&&d<2.1&&!to.tube){whack(to,b.by);root.remove(b.m);return false}b.over=true}}
    if(b.age>3.5||b.s>LEN+20||(to&&b.s>to.s+12)){root.remove(b.m);return false}
    place(b.m,b.s,b.x,b.y);b.m.rotation.x=b.age*9;b.m.rotation.z=b.age*7;return true});
  rings=rings.filter(r=>{r.age+=DT;place(r.m,r.p.s+r.age*22,r.p.x,r.p.y);r.m.scale.setScalar(1+r.age*16);r.m.material.opacity=Math.max(0,1-r.age*1.6);if(r.age>.65){root.remove(r.m);r.m.material.dispose();return false}return true});
  // slipstream: tuck in behind another plane, then shoot past. Off for the first seconds, while everyone is bunched up
  const was=P.draft,all=everyone();
  if(P.t>3.5)for(const p of all){const lead=all.some(o=>{const d=o.s-p.s;return d>1.5&&d<15&&Math.abs(o.x-p.x)<1.9&&Math.abs(o.y-p.y)<2});
    p.draft=clamp(p.draft+(lead?2.2:-2.6)*DT,0,1);if(p.draft&&p.v<48)p.v=Math.min(48,p.v+p.draft*(p==P?9:6)*DT)}
  if(was<.5&&P.draft>=.5){tone(330,.35,'triangle',.08,520);$('draft').hidden=false}
  if(P.draft<.05)$('draft').hidden=true;
}
const pick3=q=>q<.45?'ball':q<.75?'gust':'clip';
function castRivals(){rivals=RIVALS.map(v=>{const o=plane(FOLDS.find(f=>f.id==v.fold),v.color),dot=document.createElement('i');dot.style.background=v.color;$('bar').prepend(dot);scene.add(o);return{o,dot,tag:tag(v.n,v.color),...outfit(o)}})}
const readBest=c=>{const b=store.get(c.save);return b&&Array.isArray(b.r)&&b.t>0?b:null};
const sample=(run,t)=>{const u=t/(REC*DT),i=Math.min(run.r.length-1,Math.floor(u)),a=run.r[i],b=run.r[i+1]||a,f=clamp(u-i,0,1);return a.map((v,k)=>lerp(v,b[k],f))};
const timeAt=(run,s)=>{if(!run.r.length)return 0;let a=0,b=run.r.length-1;while(b-a>1){const m=(a+b)>>1;run.r[m][0]<s?a=m:b=m}const p=run.r[a],q=run.r[b];return(a+clamp((s-p[0])/((q[0]-p[0])||1),0,1))*REC*DT};

/* ---------- Challenge link ----------
   A finished flight packed into the link itself: #c2.course.fold.name.data (fold: its first letter)
   data: base64 letters, read as a row of bits. A check letter, the time in race ticks of 1/60 s (16 bits), then
   distance flown, across and up, each as a list of points NODE seconds apart. The first links, #c1, still open too */
const SITE=location.origin+location.pathname; // where challenge links lead
const isLink=()=>/^#c[12]\./.test(location.hash);
const cleanName=n=>[...String(n).replace(/[.\p{C}]/gu,'').trim()].slice(0,14).join('');
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',NODE=.6,FINE=[.8,.5,.5]; // FINE: smallest step along, across, up
const checkLetter=(id,data)=>{let h=7;for(const c of id+data)h=(h*31+c.charCodeAt(0))%65521;return B64[h%64]};
// Points change little from one to the next, so only the change is kept (order 1), or the change of the change (order 2).
// Small numbers take few bits: n>>k ones, a zero, then the k lowest bits
const changes=(v,o)=>{for(;o;o--)v=v.map((q,i)=>i?q-v[i-1]:q);return v},sums=(v,o)=>{for(;o;o--){let s=0;v=v.map(q=>s+=q)}return v};
function packRun(run,name){
  const T=Math.round(run.t/DT),n=Math.ceil(T*DT/NODE),num=(v,l)=>v.toString(2).padStart(l,'0');let bits=num(T,16);
  FINE.forEach((fine,j)=>{const v=[];for(let i=0;i<=n;i++)v.push(Math.round((i==n&&!j?course.len:sample(run,run.t*i/n)[j])/fine));let least=null;
    for(const o of[1,2])for(let k=0;k<8;k++){let w=num(o-1,1)+num(k,3);for(const q of changes(v,o)){const z=q<0?-2*q-1:2*q;w+='1'.repeat(z>>k)+'0'+(k?num(z&((1<<k)-1),k):'')}if(!least||w.length<least.length)least=w}bits+=least});
  let data='';for(let i=0;i<bits.length;i+=6)data+=B64[parseInt(bits.slice(i,i+6).padEnd(6,'0'),2)];
  return'c2.'+course.id+'.'+run.f[0]+'.'+encodeURIComponent(cleanName(name)||'A friend')+'.'+checkLetter(course.id,data)+data}
// Smooth curve through points that are gap trail points apart, back to one trail point every 0.1 s
function smoothRun(p,gap,t){const r=[],at=i=>p[clamp(i,0,p.length-1)];for(let k=0;k*REC*DT<t;k++){const u=k/gap,i=Math.floor(u),w=u-i,A=at(i-1),B=at(i),C=at(i+1),D=at(i+2);
    r.push(B.map((o,j)=>j?.5*(2*o+(C[j]-A[j])*w+(2*A[j]-5*o+4*C[j]-D[j])*w*w+(3*o-A[j]-3*C[j]+D[j])*w*w*w):lerp(o,C[j],w)))}return r}
// Links can come from anyone, so everything is checked. Returns null if it isn't a valid flight
function unpackRun(text){try{
  if(text.length>6000)return null;const[v,id,f,name,data]=text.split('.'),c=COURSES.find(c=>c.id==id),fold=FOLDS.find(o=>v=='c1'?o.id==f:o.id[0]==f);
  if(!c||!fold||!data)return null;const run=v=='c1'?unpack1(data,c):v=='c2'?unpack2(data,c,fold):null;
  return run&&{...run,f:fold.id,id,n:cleanName(decodeURIComponent(name))||'A friend'}
}catch(e){return null}}
function unpack2(data,c,fold){
  if(checkLetter(c.id,data.slice(1))!=data[0])return null;
  let i=6;const size=data.length*6,bit=()=>{if(i>=size)throw 0;const b=B64.indexOf(data[i/6|0]);if(b<0)throw 0;return b>>5-i++%6&1},num=l=>{let q=0;while(l--)q=q*2+bit();return q};
  const t=num(16)*DT,n=Math.ceil(t/NODE);if(!(t>15&&t<400))return null;
  const axes=FINE.map(fine=>{const o=num(1)+1,k=num(3),v=[];for(let i=0;i<=n;i++){let z=0;while(bit())z++;z=z*(1<<k)+num(k);v.push(z&1?-(z+1)/2:z/2)}return sums(v,o).map(q=>q*fine)});
  if(size-i>5||Math.abs(axes[0][n]-c.len)>2)return null;axes[0][n]=c.len;
  const p=axes[0].map((s,i)=>[i?s:0,clamp(axes[1][i],-W,W),clamp(axes[2][i],0,H),0]);for(let i=1;i<=n;i++)if(p[i][0]<p[i-1][0])return null;
  // the plane leans to move sideways, and to hold its line in a bend
  const r=smoothRun(p,t/n/(REC*DT),t);r.push([...p[n]]);r.forEach((q,i)=>{const a=r[Math.max(0,i-2)],b=r[Math.min(r.length-1,i+2)];const v=(b[0]-a[0])/.4;q[3]=clamp(((b[1]-a[1])/.4+curv(q[0],c.bends)*v*v*.36)/fold.turn,-1,1)});
  return{t,r}}
// The first format: time (2 bytes), then every 0.4 s: distance flown, across, up, roll (1 byte each)
function unpack1(data,c){
  const GAP=4,b=[...atob(data.replace(/-/g,'+').replace(/_/g,'/'))].map(o=>o.charCodeAt(0)),t=(b[0]*256+b[1])*DT,step=GAP*REC*DT,n=Math.floor(t/step+1e-6);
  if(!(t>15&&t<400)||(b.length-2)%4||Math.abs((b.length-2)/4-n)>1)return null;
  const p=[[0,0,8,0]];let s=0;for(let i=2;i<b.length;i+=4){s+=b[i]/9;p.push([s,(b[i+1]-128)/9,b[i+2]/12,(b[i+3]-128)/100])}
  if(s>c.len+30||s<c.len-40)return null;
  const end=p[p.length-1],rest=t-(p.length-1)*step;p.push([Math.max(end[0],c.len+(c.len-end[0])*(step/Math.max(rest,.02)-1)),end[1],end[2],0]);
  const r=smoothRun(p,GAP,t);r.push([c.len,end[1],end[2],0]);
  return{t,r}}
let challenge=null, duel=null; // challenge: from the link. duel: the same, while its course is loaded
let duelPlane=null, duelTag=null;
addEventListener('hashchange',()=>{if(isLink())location.reload()});
const esc=t=>String(t).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const shareText=()=>tr('I flew {0} in {1}. Can you beat me?',tr(course.n),fmt(best.t));
function openSend(){$('who').value=store.get('name')||'';$('sent').textContent='';$('share').hidden=!navigator.share;$('copy').className=navigator.share?'alt':'go';show('send')}
function link(){const n=cleanName($('who').value);store.set('name',n);return SITE+'#'+packRun(best,n)}
$('dare').onclick=openSend;$('unsend').onclick=()=>show('done');
$('share').onclick=async()=>{try{await navigator.share({title:'Foldwing',text:shareText(),url:link()});$('sent').textContent=tr('Sent. Good luck to them!')}catch(e){if(e.name!='AbortError')$('sent').textContent=tr('Sharing did not work here. Copy the link instead.')}};
$('copy').onclick=async()=>{const t=shareText()+' '+link();try{await navigator.clipboard.writeText(t);$('sent').textContent=tr('Copied. Paste it into any message.')}
  catch(e){const a=$('raw');a.hidden=false;a.value=t;a.focus();a.select();$('sent').textContent=tr('Copy the text above.')}};

/* ---------- Courses ----------
   Each file in js/courses adds itself to COURSES */
function load(c){
  if(root){scene.remove(root);root.traverse(o=>{if(o.geometry&&![hoopGeo,fleck,giftGeo].includes(o.geometry))o.geometry.dispose();if(o.material&&![flat,lit,fm,giftMat].includes(o.material))o.material.dispose()})}
  course=c;LEN=c.len;END=LEN+160;BENDS=c.bends;ROOMS=c.rooms;HOOPS=c.hoops.map(([s,x,y])=>({s,x,y}));
  AIR=[];LIGHTS=[];BOX=[];TUBES=(c.tubes||[]).map(([s0,s1,x,y])=>({s0,s1,x,y}));balls=[];rings=[];chunks={};movers=[];parts=[];root=new THREE.Group();scene.add(root);seed=7;layLine();c.build();TUBES.forEach(q=>drawTube(q,c.tubeColor||'#23305e'));
  for(const k in chunks){const q=chunks[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(q.c,3));
    const m=new THREE.Mesh(g,q.glow?lit:flat);m.frustumCulled=false;m.userData.s=q.s;root.add(m);parts.push(m)}
  chunks={};
  hoopMeshes=HOOPS.map(h=>{const m=new THREE.Mesh(hoopGeo,new THREE.MeshBasicMaterial({color:'#ffe14d'}));place(m,h.s,h.x,h.y);root.add(m);return m});
  airs=AIR.map(a=>{const m=new THREE.InstancedMesh(fleck,fm,18);m.frustumCulled=false;m.userData={a,s:a[0]};root.add(m);return m});
  // gifts float halfway between two hoops, or where the course's mid(s) puts them
  GIFTS=[];for(let i=4;i<HOOPS.length-3;i+=5){const a=HOOPS[i],b=HOOPS[i+1],s=(a.s+b.s)/2,m=new THREE.Mesh(giftGeo,giftMat),[x,y]=c.mid?c.mid(s):[(a.x+b.x)/2,(a.y+b.y)/2],g={s,x,y,m};place(m,s,g.x,g.y);root.add(m);GIFTS.push(g)}
  if(ghost)scene.remove(ghost);ghost=null;
  runs=RIVALS.map(newRival);best=readBest(c);duel=challenge&&challenge.id==c.id?challenge:null;
  const f=ROOMS[0];scene.fog.color.set(f.fog);document.body.style.background=f.fog;describe();camS=null;
}
function pickCourse(c,button){if(c!=course){store.set('last.'+course.theme,course.id);store.set('course',c.id);store.set('last.'+c.theme,c.id);load(c)}drawCourses();frameMenu();$(button).focus()}
function drawCourses(){const mine=COURSES.filter(c=>c.theme==course.theme);
  $('themes').innerHTML=THEMES.map(v=>`<button role="radio" id="theme-${v.id}" aria-checked="${v.id==course.theme}">${tr(v.n)}</button>`).join('');
  // a theme opens on the course last chosen in it
  for(const v of THEMES)$('theme-'+v.id).onclick=()=>{const c=COURSES.filter(c=>c.theme==v.id);pickCourse(v.id==course.theme?course:c.find(c=>c.id==store.get('last.'+v.id))||c[0],'theme-'+v.id)};
  $('courses').innerHTML=mine.map(c=>{const b=readBest(c);return`<button role="radio" id="course-${c.id}" aria-checked="${c==course}" style="background:${c.chip}"><img src="img/${c.id}.jpg" alt=""><span><b>${tr(c.n)}</b>${b?fmt(b.t):tr('New')}</span></button>`}).join('');
  for(const c of mine)$('course-'+c.id).onclick=()=>pickCourse(c,'course-'+c.id)}

const nth=n=>lang=='de'?n+'.':n+(['th','st','nd','rd'][n]||'th');
function dress(){if(me)scene.remove(me);me=plane(fold,'#ffffff');Object.assign(me.userData,outfit(me));me.userData.wake.visible=false;scene.add(me)}
function setLang(l){lang=l;store.set('lang',l);drawAll()}
function drawAll(){drawFixed();drawCourses();drawFolds();drawFeel();describe();if(ghostTag){scene.remove(ghostTag);ghostTag=null}
  $('langs').innerHTML=Object.keys(LANGS).map(l=>`<button role="radio" id="lang-${l}" lang="${l}" aria-label="${LANGS[l]}" aria-checked="${l==lang}">${l.toUpperCase()}</button>`).join('');for(const l in LANGS)$('lang-'+l).onclick=()=>{setLang(l);$('lang-'+l).focus()};if(ready&&framed)frameMenu()}
// One line above the button: a message or challenge if there is one, else what the chosen plane is like
function describe(){const n=$('note');n.textContent=extra?tr(extra):duel?tr('{0} challenges you: beat {1} on {2}',duel.n,fmt(duel.t),tr(course.n)):tr(fold.t);n.className=extra||duel?'loud':''}
function drawFolds(){
  const art={dart:'<path d="M22 2L36 42 24 38zM22 2L8 42l12-4z"/><path d="M22 2l2 36-2 5-2-5z" fill="#bcd6ee"/>',glider:'<path d="M22 6l21 24-19 8zM22 6L1 30l19 8z"/><path d="M22 6l2 32-2 4-2-4z" fill="#bcd6ee"/>',stunt:'<path d="M22 6l15 17 2 17-15-3zM22 6L7 23 5 40l15-3z"/><path d="M37 23l5-5 1 19-4 3zM7 23l-5-5-1 19 4 3z" fill="#bcd6ee"/>'};
  $('folds').innerHTML=FOLDS.map(f=>`<button role="radio" id="fold-${f.id}" aria-checked="${f==fold}"><svg viewBox="0 0 44 44" fill="#fff" stroke="#23305e" stroke-width="1.6" stroke-linejoin="round">${art[f.id]}</svg>${tr(f.n)}</button>`).join('');
  for(const f of FOLDS)$('fold-'+f.id).onclick=()=>{fold=f;store.set('fold',f.id);drawFolds();dress();describe();frameMenu();$('fold-'+f.id).focus()};
}
const show=(...ids)=>{for(const i of['menu','settings','paused','done','send','hud'])$(i).hidden=!ids.includes(i)};
let sayT=0;function say(t,d=1.6,big=false){const e=$('say');e.textContent=t;e.className='on'+(big?' big':'');sayT=d}
async function awake(){try{lock=await navigator.wakeLock?.request('screen')}catch(e){}}
function begin(){
  P=fresh(fold);runs=RIVALS.map(newRival);for(const b of[...balls,...rings])root.remove(b.m);balls=[];rings=[];GIFTS.forEach(g=>g.gone=false);lastAttack=-9;drawItem();$('draft').hidden=true;acc=0;trail=[];countT=3.2;state='count';show('hud');drop();
  hoopMeshes.forEach(m=>{m.material.color.set('#ffe14d');m.scale.setScalar(1);m.visible=true});
  if(ghost)scene.remove(ghost);ghost=null;if(!ghostTag)ghostTag=tag(tr('Your best'),'#7fd0ff');
  if(duelPlane){scene.remove(duelPlane);duelPlane=null}
  if(duel){duelPlane=plane(FOLDS.find(f=>f.id==duel.f),'#ffd23c');scene.add(duelPlane);duelTag??=tag(duel.n,'#ffd23c')}
  $('bDuel').hidden=!duel;
  if(best&&!duel){ghost=plane(FOLDS.find(f=>f.id==best.f)||fold,'#7fd0ff',true);scene.add(ghost)}
  $('bGhost').hidden=!best||!!duel;camS=null;awake();lastRoom=null;lastN=0;hints=[...HINTS];if(LIGHTS.length)hints.splice(3,0,[106,()=>'Stay out of the torchlight']);windStart();
}
$('go').onclick=async()=>{audio();
  if(control=='drag'||tiltGone){mode='drag';extra='';begin();return}
  $('go').disabled=true;const ok=await askTilt();wake();$('go').disabled=false;
  if(ok){mode='tilt';extra='';begin()}else noTilt('No tilt signal came through, so use your thumb instead.')};
$('again').onclick=$('restart').onclick=()=>{audio();begin()};
$('toMenu').onclick=$('quit').onclick=()=>{state='menu';windStop();show('menu');describe();drawCourses();camS=null;framed=null};
function pause(){if(state!='fly'&&state!='count')return;state='pause';show('hud','paused');drop();windStop();trial=0;drawWind();$('invert').textContent=tr(flip?'Climb: tip away from you':'Climb: tip towards you')}
function resume(){audio();windStart();show('hud');countT=3.2;lastN=0;state='count'}
const drawWind=()=>{$('wind').textContent=tr('Wind: {0}',tr(Wind.NAMES[windKind()]))};
$('wind').onclick=()=>{const k=Object.keys(Wind.NAMES);if(store.get('noWind')){store.set('noWind',false);drawWind();audio();windStart();trial=performance.now();return}store.set('wind.'+course.id,k[(k.indexOf(windKind())+1)%k.length]);drawWind();audio();windStart();trial=performance.now()}; // plays a short sample
$('pause').onclick=pause;$('resume').onclick=resume;
$('invert').onclick=()=>{flip=!flip;store.set('invert',flip);$('invert').textContent=tr(flip?'Climb: tip away from you':'Climb: tip towards you')};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else wake()});
screen.orientation?.addEventListener?.('change',()=>{if(mode=='tilt')pause()});
let HINTS=[[2,()=>mode=='tilt'?'Lean the phone to steer':touch?'Drag to steer':'Steer with arrow keys or drag'],[38,()=>mode=='tilt'?(flip?'Tip it away to climb':'Tip it towards you to climb'):'Up climbs, down dives'],[88,()=>'Hoops in a row speed you up'],[128,()=>'Diving gains speed'],[165,()=>'Fly close behind a rival to catch their slipstream']],hints=[],lastRoom=null,lastN=0;

function finish(){
  state='done';endT=0;windStop();for(const b of[...balls,...rings])root.remove(b.m);balls=[];rings=[];const t=P.t,old=best?.t;trail.push([P.s,P.x,P.y,0]);
  const record=!best||t<best.t; if(record){best={t,f:fold.id,r:trail.map(a=>a.map(v=>+v.toFixed(2)))};store.set(course.save,best)}
  const table=[...runs.map(q=>({n:q.v.n,t:finishTime(q),c:q.v.color})),...(duel?[{n:duel.n,t:duel.t,c:'#ffd23c'}]:[]),{n:tr('You'),t,c:'#ffffff',me:true}].sort((a,b)=>a.t-b.t),place=table.findIndex(e=>e.me)+1;
  $('verdict').textContent=duel?tr(t<duel.t?'You beat {0}!':'{0} stays ahead',duel.n):place==1?tr('You won!'):tr('{0} place',nth(place));
  $('rows').innerHTML=table.map((e,i)=>`<span class="${e.me?'me':''}"><i style="background:${e.c}"></i>${i+1}. ${esc(e.n)}</span><b class="${e.me?'me':''}">${fmt(e.t)}</b>`).join('');
  $('dare').textContent=tr(duel?'Send your time back':'Challenge a friend');
  $('total').textContent=[duel?tr(t<duel.t?'{0} s faster than {1}.':'{0} s slower than {1}.',Math.abs(t-duel.t).toFixed(1),duel.n):'',record?(old?tr('New best, {0} s faster.',(old-t).toFixed(1)):tr('First time recorded.')):tr('{0} s off your best.',(t-old).toFixed(1)),tr(P.hits==1?'{0} of {1} hoops, {2} bump.':'{0} of {1} hoops, {2} bumps.',P.got,HOOPS.length,P.hits)].join(' ').trim();
  const nx=COURSES[(COURSES.indexOf(course)+1)%COURSES.length];$('next').textContent=tr('Next: {0}',tr(nx.n));$('next').onclick=()=>{audio();store.set('course',nx.id);store.set('last.'+nx.theme,nx.id);load(nx);begin()};
  show('done');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.3),i*110));try{lock?.release()}catch(e){}
}

/* ---------- Drawing each frame ---------- */
let shake=0,ready=false;const look=new THREE.Vector3(),fogA=new THREE.Color(),D=new THREE.Object3D();
function pose(o,s,x,y,roll,pit,yaw=0){place(o,s,x,y);o.rotation.y-=roll*.35+yaw;o.rotation.x=pit*.5;o.rotation.z=-roll*.95}
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;if(ready)frameMenu();cam.updateProjectionMatrix()}addEventListener('resize',size);size();
function draw(dt){
  const t=state=='menu'?clock:P.t, menu=state=='menu';
  let s=P.s,x=P.x,y=P.y;
  if(menu){const m=calm?0:1;s=course.view||30;x=Math.sin(clock*.7)*.22*m;y=9.5+Math.sin(clock*1.1)*.18*m;pose(me,s,x,y,.42+Math.sin(clock*.7+1)*.12*m,.25,0)}
  else pose(me,s,x,y,P.roll,P.vy/12+(P.air?.2:0));
  if(P.t-P.hitAt<.5&&!menu)me.rotation.z+=P.stun>0?P.stun*14:Math.sin(P.t*50)*.35;
  me.userData.halo.visible=P.shield&&!menu;
  // shadow on whatever is below
  const g=groundUnder(s,x,y,t);place(shade,s,x,g+.07);shade.rotation.x=-Math.PI/2;const hgt=y-g;shade.scale.setScalar(clamp(1.5-hgt*.04,.6,1.5));shade.material.opacity=clamp(.5-hgt*.022,.08,.5);
  for(const[i,v]of rivals.entries()){v.o.visible=v.tag.visible=false;if(menu)continue;
    const p=runs[i].p,q=[p.s,p.x,p.y,p.roll],d=q[0]-s;if(d<-3||d>200||runs[i].t!=null)continue;
    // step aside a little instead of flying through the player
    const near=clamp(1-Math.abs(d)/5,0,1),dx=q[1]-x,gap=Math.hypot(dx,q[2]-y),X=q[1]+(gap<2.4?(2.4-gap)*near*(dx<0?-1:1):0);
    pose(v.o,q[0],X,q[2],q[3],p.vy/14);if(p.stun>0)v.o.rotation.z+=p.stun*14;v.halo.visible=p.shield;v.wake.visible=P.t>3.5&&d>2&&d<45;v.wake.material.opacity=d<16?.09+P.draft*.12:.09;v.o.visible=true;v.tag.visible=d<75;if(v.tag.visible){world(q[0],X,q[2]+1.5,v.tag.position);const k=clamp(.45+Math.max(0,d+7)*.035,.5,2);v.tag.scale.set(4*k,k,1)}}
  for(const g of GIFTS){g.m.visible=!g.gone&&!menu&&g.s>s-3&&g.s<s+130;if(g.m.visible){g.m.rotation.y=clock*1.6;g.m.rotation.x=.4;g.m.position.y=g.y+Math.sin(clock*2.4+g.s)*.25}}
  if(ghostTag)ghostTag.visible=false;
  if(ghost){ghost.visible=false;if(!menu&&state!='done'){const q=sample(best,P.t),d=q[0]-s;pose(ghost,q[0],q[1],q[2],q[3],0);ghost.visible=d>-3;ghostTag.visible=d>1&&d<75;world(q[0],q[1],q[2]+1.5,ghostTag.position)}}
  if(duelPlane){const q=sample(duel,P.t+(state=='done'?endT:0)),d=q[0]-s,on=!!duel&&!menu&&d>-3&&d<200&&q[0]<LEN;duelPlane.visible=on;duelTag.visible=on&&d<110;if(on){pose(duelPlane,q[0],q[1],q[2],q[3],0);world(q[0],q[1],q[2]+1.6,duelTag.position);const k=clamp(.5+Math.max(0,d+7)*.035,.6,3);duelTag.scale.set(4*k,k,1)}}
  // camera
  const tall=cam.aspect<1, back=menu?(tall?7.5:5.5):tall?8.6:7;
  const tx=x*.82,ty=clamp(y+1.9,1.6,H-1);
  if(!camS)camS={x:tx,y:ty};const k=1-Math.exp(-dt*7);camS.x+=(tx-camS.x)*k;camS.y+=(ty-camS.y)*k;
  if(menu){const S=course.view||30;world(S-4.6,-2.4,11.8,cam.position);world(S+6,3.1,6.1,look);cam.up.set(0,1,0)}
  else{world(s-back,clamp(camS.x,-W+1.2,W-1.2),camS.y,cam.position);world(s+11,lerp(camS.x,x,.5),lerp(camS.y,y,.6)-.5,look);
    if(shake>0&&!calm){shake-=dt;cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake}
    const h=at(s)[2],b=calm?0:P.roll*.16;cam.up.set(Math.cos(h)*b,1,Math.sin(h)*b)}
  cam.lookAt(look);
  const fov=menu?66:(tall?72:60)+(calm?0:clamp((P.v-20)*.8,0,26));if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}
  // light and fog for the room
  const rm=roomAt(s),out=!!rm.open,far=rm.far||(out?330:190);hemi.intensity=lerp(hemi.intensity,2.3*(rm.lux||1),dt*2);snowfall(dt,!!rm.snow&&!calm);fogA.set(rm.fog);scene.fog.color.lerp(fogA,Math.min(1,dt*3));scene.background.copy(scene.fog.color);scene.fog.near=lerp(scene.fog.near,out?90:50,dt*2);scene.fog.far=lerp(scene.fog.far,far,dt*2);
  for(const m of parts)m.visible=m.userData.s>s-CH*1.6&&m.userData.s<s+far+20;
  for(const m of movers){m.o.visible=Math.abs(m.s-s)<190;if(m.o.visible)m.fn(t)}
  hoopMeshes.forEach((m,i)=>{const h=HOOPS[i];m.visible=h.s>s-(i<P.hoop?1.5:4)&&h.s<s+150&&!menu;if(m.visible&&i==P.hoop)m.scale.setScalar(calm?1:1+Math.sin(clock*7)*.04)});
  for(const m of airs){const a=m.userData.a;m.visible=Math.abs(a[0]-s)<140;if(!m.visible)continue;for(let i=0;i<18;i++){const u=(clock*.35+i/18)%1,q=i*2.4+clock*1.5,r=a[3]*.75*((i*.37)%1*.7+.3);world(a[0]+Math.cos(q)*r,a[1]+Math.sin(q)*r,a[2]+.5+u*(H-a[2]-3),D.position);D.rotation.set(q,q*1.3,0);D.scale.setScalar(Math.sin(u*Math.PI));D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.instanceMatrix.needsUpdate=true}
  const so=menu||calm?0:clamp((P.v-26)/18+P.draft*.4,0,.75);streaks.material.opacity=so;streaks.visible=so>.01;
  if(streaks.visible){const p=streaks.geometry.attributes.position;SX.forEach((q,i)=>{q.z+=P.v*1.6*dt;if(q.z>-3)q.z=-40;const X=Math.cos(q.a)*q.r,Y=Math.sin(q.a)*q.r;p.setXYZ(i*2,X,Y,q.z);p.setXYZ(i*2+1,X,Y,q.z-P.v*.07)});p.needsUpdate=true}
  if(menu!=framed){framed=menu;frameMenu()}
  R.render(scene,cam);
}
// Slide the picture so that the plane sits in the free area beside or above the sheet
let framed=null;
function frameMenu(){const w=innerWidth,h=innerHeight,b=$('sheet').getBoundingClientRect();
  if(!framed){cam.clearViewOffset();return}
  if(!b.width)return;
  if(w>h)cam.setViewOffset(w,h,b.width/2,h*.02,w,h);else cam.setViewOffset(w,h,0,Math.max(0,h*.52-b.top*.7),w,h)}
function hud(){
  $('time').textContent=fmt(P.t);const s=clamp(P.s,0,LEN);
  $('bMe').style.left=s/LEN*100+'%';const at=runs.map(q=>q.t!=null?LEN+1:q.p.s);at.forEach((v,i)=>rivals[i].dot.style.left=clamp(v,0,LEN)/LEN*100+'%');if(best)$('bGhost').style.left=clamp(sample(best,P.t)[0],0,LEN)/LEN*100+'%';
  // place, and the time to the plane in front (or behind, when leading)
  const gaps=runs.map((r,i)=>({n:r.v.n,d:at[i]>P.s?P.t-timeAt(r,s):timeAt({r:trail},at[i])-P.t,ahead:at[i]>P.s}));
  if(duel){const o=P.t<duel.t?sample(duel,P.t)[0]:LEN+1;$('bDuel').style.left=clamp(o,0,LEN)/LEN*100+'%';gaps.push({n:duel.n,d:o>P.s?P.t-timeAt(duel,s):timeAt({r:trail},o)-P.t,ahead:o>P.s})}
  const front=gaps.filter(g=>g.ahead).sort((a,b)=>a.d-b.d),back=gaps.filter(g=>!g.ahead).sort((a,b)=>b.d-a.d),g=front[0]||back[0];
  if(P.s>20){$('pos').innerHTML=tr('{0} of {1}',nth(front.length+1)+' <small>',(gaps.length+1)+'</small>');$('gap').textContent=tr(front.length?'{0} {1} s ahead':'{0} {1} s behind',g.n,Math.abs(g.d).toFixed(1))}else{$('pos').textContent='';$('gap').textContent=''}
  $('speed').innerHTML=Math.round(P.v)+' <small>km/h</small>';$('combo').innerHTML=P.combo>1?P.combo+' <small>'+tr('in a row')+'</small>':'';
}
function tick(){ // one fixed step of the race
  for(const q of runs)flyRival(q);items();
  const[a,b]=input(),n=Math.round(P.t/DT);if(n%REC==0)trail.push([P.s,P.x,P.y,P.roll]);
  const hp=P.hoop,end=step(P,a,b);
  if(P.hoop>hp){const m=hoopMeshes[hp];m.material.color.set(P.ev=='hoop'?'#ffffff':'#c96a5a')}
  if(P.ev=='hoop')tone(440*2**([0,2,4,7,9,12,14,16][Math.min(7,P.combo-1)]/12),.22);
  if(P.ev=='tube'){say(tr('Shortcut!'),1);tone(300,.5,'triangle',.14,1200)}
  if(P.ev=='saved'){say(tr('Paper clip saved you'),1.2);tone(900,.2,'triangle',.14,500)}
  if(P.ev=='seen'){say(tr('Caught in the light!'),1.1);tone(760,.3,'triangle',.13,420)}
  if(P.ev=='hit'){tone(140,.2,'square',.12,60);shake=.45;try{navigator.vibrate?.(60)}catch(e){}}
  const q=tubeHints<3&&TUBES.find(q=>q.s0-P.s>40&&q.s0-P.s<75);if(q&&q!=hinted){hinted=q;store.set('tubesSeen',++tubeHints);say(tr('Green ring ahead: a shortcut'),1.6)}
  const r=roomAt(P.s);if(r!=lastRoom){if(lastRoom)say(tr(r.n),1.5);lastRoom=r}
  if(hints[0]&&P.s>hints[0][0]&&!best)say(tr(hints.shift()[1]()),2);
  if(end)finish();
}
let tubeHints=store.get('tubesSeen')||0,hinted=null;
let prev=0;
function frame(now){
  requestAnimationFrame(frame);const dt=Math.min(.05,(now-prev)/1000||.016);prev=now;if(state!='pause')clock+=dt;
  if(state=='count'){countT-=dt;const n=Math.ceil(countT-.2);if(n!=lastN&&n>0){lastN=n;say(String(n),.8,true);tone(440,.12)}
    if(countT<=.2){if(mode=='tilt')level();state='fly';say(tr('Fly!'),.7,true);tone(880,.35)}}
  if(state=='fly'){acc+=dt;while(acc>=DT&&state=='fly'){acc-=DT;tick()}}
  if(state=='done'){acc+=dt;while(acc>=DT){acc-=DT;for(const q of runs)flyRival(q)}endT+=dt;P.s=Math.min(LEN+70,P.s+P.v*dt*Math.max(0,1-endT/5));P.y+=(11-P.y)*dt;P.roll*=.97;P.vy*=.96}
  if(state=='fly'||state=='count')windStep(clamp((P.v-10)/34,0,1),P.roll);
  if(state=='pause'&&gust){const u=(now-trial)/3500;if(u>1)windStop();else windStep(.3+.6*Math.sin(Math.max(0,u)*Math.PI),0)}
  if(sayT>0&&(sayT-=dt)<=0)$('say').className=$('say').className.replace('on','');
  if(state!='menu'&&state!='done')hud();
  draw(dt);
}
function start(){castRivals();if(isLink()){challenge=unpackRun(location.hash.slice(1));if(!challenge)extra='That challenge link is incomplete. Ask for it again.'}
  load(COURSES.find(c=>c.id==(challenge?.id||store.get('course')))||COURSES[0]);dress();drawAll();ready=true;requestAnimationFrame(frame)}
window.foldwing={step,pilot,fresh,FOLDS,COURSES,load,get boxes(){return BOX},get lights(){return LIGHTS},get tubes(){return TUBES},get gifts(){return GIFTS},get rooms(){return ROOMS},RIVALS,newRival,flyRival,finishTime,use,whack,setFeel,FEEL,input,W,H,get balls(){return balls},packRun,unpackRun,sample,get best(){return best},get duel(){return duel},get control(){return control},setLang,get runs(){return runs},get gust(){return gust&&gust.id},get audio(){return AC},get P(){return P},set auto(v){input=()=>pilot(P,v)},draw,begin,tick,go(){state='fly'},tilt,onTilt,level,info:()=>({calls:R.info.render.calls,tris:R.info.render.triangles,state,mode})};
