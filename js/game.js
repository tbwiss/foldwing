/* ---------- Helpers ---------- */
const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, rr=(a,b)=>a+(b-a)*rnd(), pick=a=>a[Math.floor(rnd()*a.length)];
const store={get(k){try{return JSON.parse(localStorage.getItem('foldwing.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('foldwing.'+k,JSON.stringify(v))}catch(e){}}};
const fmt=t=>{const d=Math.round(t*10);return Math.floor(d/600)+':'+String(Math.floor(d/10)%60).padStart(2,'0')+'.'+d%10};

const COURSES=[];

/* ---------- Course: a curved line, everything is placed by (s along, x across, y up) ---------- */
const W=13, H=20;
// Everything below belongs to the course being flown; load() fills it from COURSES
let course,LEN,END,BENDS,ROOMS,HOOPS,PX,PZ,TH,AIR,BOX,chunks,root,parts,movers,hoopMeshes,airs,runs,best;
const curv=s=>{for(const[a,b,d]of BENDS)if(s>=a&&s<b){return d*Math.PI/180/(b-a)*(1-Math.cos((s-a)/(b-a)*2*Math.PI))}return 0};
function layLine(){PX=[];PZ=[];TH=[];let x=0,z=0,h=0;for(let i=-40;i<=END;i++){PX.push(x);PZ.push(z);TH.push(h);x+=Math.sin(h);z-=Math.cos(h);h+=curv(i)}}
const at=s=>{const u=clamp(s+40,0,PX.length-2),i=Math.floor(u),f=u-i;return[lerp(PX[i],PX[i+1],f),lerp(PZ[i],PZ[i+1],f),lerp(TH[i],TH[i+1],f)]};
const world=(s,x,y,v=new THREE.Vector3())=>{const[a,b,h]=at(s);return v.set(a+Math.cos(h)*x,y,b+Math.sin(h)*x)};

const roomAt=s=>ROOMS.find(r=>s<r.b)||ROOMS[ROOMS.length-1];

const HR=3.1;
// AIR holds warm air as s, x, y0, radius. BOX holds solids as s0,s1,x0,x1,y0,y1 and optional move(t)
const solid=(s0,s1,x0,x1,y0,y1,move)=>{const b={s0,s1,x0,x1,y0,y1,move};BOX.push(b);return b};

/* ---------- Flight rules ---------- */
const FOLDS=[
 {id:'dart',n:'Dart',t:'Fastest in a straight line, but it needs early turns.',cruise:26,turn:14,agile:5,sink:2.1,wing:.78,len:1.25},
 {id:'glider',n:'Glider',t:'Floats, climbs easily and forgives mistakes.',cruise:24.2,turn:15,agile:5.5,sink:.7,wing:1.35,len:.92},
 {id:'stunt',n:'Stunt',t:'Snaps through corners, slower on the straights.',cruise:24.8,turn:19,agile:9,sink:1.7,wing:1.02,len:.88}];
const DT=1/60;
const fresh=f=>({f,t:0,s:0,x:0,y:8,v:20,vx:0,vy:0,roll:0,pit:0,hoop:0,got:0,combo:0,best:0,hits:0,hitAt:-9,air:false,ev:null});
function step(p,ix,iy){
  const f=p.f; p.ev=null; p.t+=DT;
  p.roll+=(ix-p.roll)*Math.min(1,DT*(f.agile+3)); p.pit+=(iy-p.pit)*Math.min(1,DT*(f.agile+2));
  const k=curv(p.s);
  p.vx+=(p.roll*f.turn-p.vx)*DT*f.agile;
  const lift=p.pit>0?clamp(p.v/22,.35,1.1):1;
  p.vy+=(p.pit*12*lift-f.sink-p.vy)*DT*5;
  p.air=AIR.some(a=>(p.s-a[0])**2+(p.x-a[1])**2<a[3]**2&&p.y>a[2]);
  if(p.air){p.vy+=30*DT;p.v+=11*DT}
  p.v+=((f.cruise-p.v)*(p.v<17?1.3:.42)-p.vy*.5)*DT;
  p.v=clamp(p.v,5,48);
  p.x+=(p.vx-k*p.v*p.v*.36)*DT; p.y+=p.vy*DT;
  const s0=p.s; p.s+=p.v*DT;
  if(p.y<.6){p.y=.6;p.vy=Math.max(0,p.vy);p.v-=p.v*.9*DT}
  if(p.y>H-.8){p.y=H-.8;p.vy=Math.min(0,p.vy)}
  if(Math.abs(p.x)>W-.9){p.x=Math.sign(p.x)*(W-.9);p.vx=0;p.v-=p.v*.6*DT}
  for(const b of BOX){
    if(p.s<b.s0-.8||p.s>b.s1+.5)continue;
    const m=b.move?b.move(p.t):[0,0],a0=b.x0+m[0]-.55,a1=b.x1+m[0]+.55,c0=b.y0+m[1]-.3,c1=b.y1+m[1]+.35;
    if(p.x<a0||p.x>a1||p.y<c0||p.y>c1)continue;
    if(p.t-p.hitAt>1){p.hits++;p.combo=0;p.ev='hit'} p.hitAt=p.t;
    p.v=Math.max(4,Math.min(p.v,p.v*.4));
    const ways=[];
    if(a0>-W+.9)ways.push([p.x-a0,-1,0]); if(a1<W-.9)ways.push([a1-p.x,1,0]);
    if(c0>.6)ways.push([p.y-c0,0,-1]); if(c1<H-.8)ways.push([c1-p.y,0,1]);
    if(ways.length){ways.sort((q,w)=>q[0]-w[0]);const w=ways[0];p.x+=w[1]*16*DT;p.y+=w[2]*16*DT;if(w[1]*p.vx<0)p.vx=0;if(w[2]*p.vy<0)p.vy=0}
    p.s=Math.max(s0,p.s-.02);
  }
  const h=HOOPS[p.hoop];
  if(h&&p.s>=h.s){p.hoop++;
    if((p.x-h.x)**2+(p.y-h.y)**2<HR*HR){p.got++;p.combo++;p.best=Math.max(p.best,p.combo);p.v+=4+Math.min(p.combo,8)*.55;p.ev='hoop'}else p.combo=0}
  return p.s>=LEN;
}
// The six rivals, fastest first. off is how far beside each hoop they aim, wob how unsteady they fly,
// s and x where they start: slower planes get a head start
const RIVALS=[
 {n:'Mira',color:'#b78bff',fold:'stunt',cruise:23.8,skill:.96,s:2,x:-3,off:.5,wob:0},
 {n:'Nils',color:'#5fe0a0',fold:'dart',cruise:23.4,skill:.88,s:4,x:3.2,off:-.8,wob:.04},
 {n:'Ida',color:'#ff9a3c',fold:'stunt',cruise:21,skill:.8,s:8,x:-5.5,off:1.3,wob:.08},
 {n:'Rosa',color:'#ff7aa2',fold:'glider',cruise:22,skill:.68,s:11,x:5.5,off:-1.6,wob:.06},
 {n:'Otto',color:'#e4483b',fold:'dart',cruise:20,skill:.68,s:15,x:-2.5,off:2.3,wob:.12},
 {n:'Bruno',color:'#3d6fd1',fold:'glider',cruise:19.8,skill:.66,s:18,x:2.8,off:-2.5,wob:.12}];
// Rival pilot: aims at the next hoop, looking a little ahead
function pilot(p,skill,off=0,wob=0){
  const h=HOOPS[p.hoop]||{s:LEN+40,x:0,y:9}, d=Math.max(7,h.s-p.s)/p.v, k=curv(p.s+4);
  const ix=clamp(((h.x+off-p.x)/(d*.75)+k*p.v*p.v*.36)/p.f.turn+Math.sin(p.t*1.7+off)*wob,-1,1), iy=clamp(((h.y-p.y)/(d*.75)+p.f.sink)/12,-1,1);
  return[ix*skill,iy*skill];
}

/* ---------- Building the house ---------- */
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
const windKind=()=>{const k=store.get('wind.'+course.id);return Wind.NAMES[k]?k:course.wind};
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
const wrap=d=>((d+540)%360)-180, curve=v=>{const a=Math.abs(v),z=.06;return a<z?0:Math.sign(v)*Math.min(1,((a-z)/(1-z))**1.15)};
function input(){
  let x=0,y=0;
  if(mode=='tilt'&&tilt.zero){x=curve(clamp((tilt.x-tilt.zero.x)/26,-1,1));y=curve(clamp(wrap(tilt.p-tilt.zero.p)/20,-1,1))}
  if(drag.on){x=drag.ix;y=drag.iy}
  const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowUp||keys.w?1:0)-(keys.ArrowDown||keys.s?1:0);
  if(kx)x=kx;if(ky)y=ky; return[x,flip?-y:y];
}
const level=()=>{tilt.zero={x:clamp(tilt.x,-15,15),p:tilt.p}};
const view=$('view'), stick=$('stick');
view.addEventListener('pointerdown',e=>{if(state!='fly'&&state!='count')return;drag.on=true;drag.id=e.pointerId;drag.x=e.clientX;drag.y=e.clientY;drag.ix=drag.iy=0;try{view.setPointerCapture(e.pointerId)}catch(_){}stick.hidden=false;stick.style.left=e.clientX+'px';stick.style.top=e.clientY+'px';knob()});
const knob=()=>stick.firstElementChild.style.transform=`translate(${drag.ix*46}px,${-drag.iy*46}px)`;
view.addEventListener('pointermove',e=>{if(!drag.on||e.pointerId!=drag.id)return;drag.ix=clamp((e.clientX-drag.x)/60,-1,1);drag.iy=clamp(-(e.clientY-drag.y)/60,-1,1);knob()});
const drop=()=>{drag.on=false;drag.ix=drag.iy=0;stick.hidden=true};
for(const n of['pointerup','pointercancel','lostpointercapture'])view.addEventListener(n,drop);
addEventListener('keydown',e=>{const k=e.key.length==1?e.key.toLowerCase():e.key;keys[k]=true;if(k.startsWith('Arrow'))e.preventDefault();if(k=='Escape'||k=='p'){if(state=='fly'||state=='count')pause();else if(state=='pause')resume()}});
addEventListener('keyup',e=>{keys[e.key.length==1?e.key.toLowerCase():e.key]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});

/* ---------- Permission for tilt ---------- */
const touch=matchMedia('(pointer:coarse)').matches;
const noTilt=(why)=>{$('goTilt').hidden=true;$('goDrag').className='go';$('goDrag').textContent=touch?'Fly by dragging':'Fly with arrow keys or mouse';$('goDrag').style.marginTop=0;extra=why||'';describe()};
let extra='';
if(!touch)setTimeout(()=>noTilt(''),0);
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
// A rival's flight is worked out from the course, so it always fits
function flyRival(v){const p=fresh({...FOLDS.find(f=>f.id==v.fold),cruise:v.cruise}),r=[];p.s=v.s;p.x=v.x;let i=0;while(i<60*200){const[a,b]=pilot(p,v.skill,v.off,v.wob);if(i%REC==0)r.push([p.s,p.x,p.y,p.roll]);i++;if(step(p,a,b))break}r.push([p.s,p.x,p.y,0]);return{t:p.t,r,p,v}}
function castRivals(){rivals=RIVALS.map(v=>{const o=plane(FOLDS.find(f=>f.id==v.fold),v.color),dot=document.createElement('i');dot.style.background=v.color;$('bar').prepend(dot);scene.add(o);return{o,dot,tag:tag(v.n,v.color)}})}
const readBest=c=>{const b=store.get(c.save);return b&&Array.isArray(b.r)&&b.t>0?b:null};
const sample=(run,t)=>{const u=t/(REC*DT),i=Math.min(run.r.length-1,Math.floor(u)),a=run.r[i],b=run.r[i+1]||a,f=clamp(u-i,0,1);return a.map((v,k)=>lerp(v,b[k],f))};
const timeAt=(run,s)=>{let a=0,b=run.r.length-1;while(b-a>1){const m=(a+b)>>1;run.r[m][0]<s?a=m:b=m}const p=run.r[a],q=run.r[b];return(a+clamp((s-p[0])/((q[0]-p[0])||1),0,1))*REC*DT};

/* ---------- Courses ----------
   Each file in js/courses adds itself to COURSES */
function load(c){
  if(root){scene.remove(root);root.traverse(o=>{if(o.geometry&&o.geometry!=hoopGeo&&o.geometry!=fleck)o.geometry.dispose();if(o.material&&![flat,lit,fm].includes(o.material))o.material.dispose()})}
  course=c;LEN=c.len;END=LEN+160;BENDS=c.bends;ROOMS=c.rooms;HOOPS=c.hoops.map(([s,x,y])=>({s,x,y}));
  AIR=[];BOX=[];chunks={};movers=[];parts=[];root=new THREE.Group();scene.add(root);seed=7;layLine();c.build();
  for(const k in chunks){const q=chunks[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(q.c,3));
    const m=new THREE.Mesh(g,q.glow?lit:flat);m.frustumCulled=false;m.userData.s=q.s;root.add(m);parts.push(m)}
  chunks={};
  hoopMeshes=HOOPS.map(h=>{const m=new THREE.Mesh(hoopGeo,new THREE.MeshBasicMaterial({color:'#ffe14d'}));place(m,h.s,h.x,h.y);root.add(m);return m});
  airs=AIR.map(a=>{const m=new THREE.InstancedMesh(fleck,fm,18);m.frustumCulled=false;m.userData={a,s:a[0]};root.add(m);return m});
  if(ghost)scene.remove(ghost);ghost=null;
  runs=c.runs??=RIVALS.map(flyRival);best=readBest(c);
  const f=ROOMS[0];scene.fog.color.set(f.fog);document.body.style.background=f.fog;$('sub').textContent=c.sub;camS=null;
}
function drawCourses(){$('courses').innerHTML=COURSES.map(c=>{const b=readBest(c);return`<button role="radio" id="course-${c.id}" aria-checked="${c==course}" style="--c:${c.chip}">${c.n}<small>${b?'Best '+fmt(b.t):'Not flown yet'}</small></button>`}).join('');
  for(const c of COURSES)$('course-'+c.id).onclick=()=>{if(c==course)return;store.set('course',c.id);load(c);drawCourses();$('course-'+c.id).focus()}}

const nth=n=>n+(['th','st','nd','rd'][n]||'th');
function dress(){if(me)scene.remove(me);me=plane(fold,'#ffffff');scene.add(me)}
function describe(){$('note').textContent=fold.t+(extra?' '+extra:'')}
function drawFolds(){
  const art={dart:'<path d="M22 2L36 42 24 38zM22 2L8 42l12-4z"/><path d="M22 2l2 36-2 5-2-5z" fill="#bcd6ee"/>',glider:'<path d="M22 6l21 24-19 8zM22 6L1 30l19 8z"/><path d="M22 6l2 32-2 4-2-4z" fill="#bcd6ee"/>',stunt:'<path d="M22 6l15 17 2 17-15-3zM22 6L7 23 5 40l15-3z"/><path d="M37 23l5-5 1 19-4 3zM7 23l-5-5-1 19 4 3z" fill="#bcd6ee"/>'};
  $('folds').innerHTML=FOLDS.map(f=>`<button role="radio" id="fold-${f.id}" aria-checked="${f==fold}"><svg viewBox="0 0 44 44" fill="#fff" stroke="#23305e" stroke-width="1.6" stroke-linejoin="round">${art[f.id]}</svg>${f.n}</button>`).join('');
  for(const f of FOLDS)$('fold-'+f.id).onclick=()=>{fold=f;store.set('fold',f.id);drawFolds();dress();describe();$('fold-'+f.id).focus()};
}
const show=(...ids)=>{for(const i of['menu','paused','done','hud'])$(i).hidden=!ids.includes(i)};
let sayT=0;function say(t,d=1.6,big=false){const e=$('say');e.textContent=t;e.className='on'+(big?' big':'');sayT=d}
async function awake(){try{lock=await navigator.wakeLock?.request('screen')}catch(e){}}
function begin(){
  P=fresh(fold);acc=0;trail=[];countT=3.2;state='count';show('hud');drop();
  hoopMeshes.forEach(m=>{m.material.color.set('#ffe14d');m.scale.setScalar(1);m.visible=true});
  if(ghost)scene.remove(ghost);ghost=null;if(!ghostTag)ghostTag=tag('Your best','#7fd0ff');
  if(best){ghost=plane(FOLDS.find(f=>f.id==best.f)||fold,'#7fd0ff',true);scene.add(ghost)}
  $('bGhost').hidden=!best;camS=null;awake();lastRoom=null;lastN=0;hints=[...HINTS];windStart();
}
$('goTilt').onclick=async()=>{audio();$('goTilt').disabled=true;const ok=await askTilt();wake();$('goTilt').disabled=false;
  if(ok){mode='tilt';begin()}else noTilt('No tilt signal came through, so use your thumb instead.')};
$('goDrag').onclick=()=>{audio();mode='drag';begin()};
$('again').onclick=$('restart').onclick=()=>{audio();begin()};
$('toMenu').onclick=$('quit').onclick=()=>{state='menu';windStop();show('menu');describe();drawCourses();camS=null};
function pause(){if(state!='fly'&&state!='count')return;state='pause';show('hud','paused');drop();windStop();trial=0;drawWind();$('invert').textContent=flip?'Climb: tip away from you':'Climb: tip towards you'}
function resume(){audio();windStart();show('hud');countT=3.2;lastN=0;state='count'}
const drawWind=()=>{$('wind').textContent='Wind: '+Wind.NAMES[windKind()]};
$('wind').onclick=()=>{const k=Object.keys(Wind.NAMES);store.set('wind.'+course.id,k[(k.indexOf(windKind())+1)%k.length]);drawWind();audio();windStart();trial=performance.now()}; // plays a short sample
$('pause').onclick=pause;$('resume').onclick=resume;
$('invert').onclick=()=>{flip=!flip;store.set('invert',flip);$('invert').textContent=flip?'Climb: tip away from you':'Climb: tip towards you'};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else wake()});
screen.orientation?.addEventListener?.('change',()=>{if(mode=='tilt')pause()});
let HINTS=[[2,()=>mode=='tilt'?'Lean the phone to steer':touch?'Drag to steer':'Steer with arrow keys or drag'],[38,()=>mode=='tilt'?(flip?'Tip it away to climb':'Tip it towards you to climb'):'Up climbs, down dives'],[88,()=>'Hoops in a row speed you up'],[130,()=>'Diving gains speed']],hints=[],lastRoom=null,lastN=0;

function finish(){
  state='done';endT=0;windStop();const t=P.t,old=best?.t;trail.push([P.s,P.x,P.y,0]);
  const record=!best||t<best.t; if(record){best={t,f:fold.id,r:trail.map(a=>a.map(v=>+v.toFixed(2)))};store.set(course.save,best)}
  const table=[...runs.map(r=>({n:r.v.n,t:r.t,c:r.v.color})),{n:'You',t,c:'#ffffff',me:true}].sort((a,b)=>a.t-b.t),place=table.findIndex(e=>e.me)+1;
  $('verdict').textContent=place==1?'You won!':nth(place)+' place';
  $('rows').innerHTML=table.map((e,i)=>`<span class="${e.me?'me':''}"><i style="background:${e.c}"></i>${i+1}. ${e.n}</span><b class="${e.me?'me':''}">${fmt(e.t)}</b>`).join('');
  $('total').textContent=(record?(old?'New best, '+(old-t).toFixed(1)+' s faster. ':'First time recorded. '):(t-old).toFixed(1)+' s off your best. ')+P.got+' of '+HOOPS.length+' hoops, '+P.hits+(P.hits==1?' bump.':' bumps.');
  const nx=COURSES[(COURSES.indexOf(course)+1)%COURSES.length];$('next').textContent='Fly '+nx.n[0].toLowerCase()+nx.n.slice(1);$('next').onclick=()=>{audio();store.set('course',nx.id);load(nx);begin()};
  show('done');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.3),i*110));try{lock?.release()}catch(e){}
}

/* ---------- Drawing each frame ---------- */
let shake=0;const look=new THREE.Vector3(),fogA=new THREE.Color(),D=new THREE.Object3D();
function pose(o,s,x,y,roll,pit,yaw=0){place(o,s,x,y);o.rotation.y-=roll*.35+yaw;o.rotation.x=pit*.5;o.rotation.z=-roll*.95}
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
function draw(dt){
  const t=state=='menu'?clock:P.t, menu=state=='menu';
  let s=P.s,x=P.x,y=P.y;
  if(menu){s=52+Math.sin(clock*.3)*2;x=Math.sin(clock*.8)*.7;y=9.4+Math.sin(clock*1.3)*.35;pose(me,s,x,y,Math.cos(clock*.8)*.4,.15,0)}
  else pose(me,s,x,y,P.roll,P.vy/12+(P.air?.2:0));
  if(P.t-P.hitAt<.5&&!menu)me.rotation.z+=Math.sin(P.t*50)*.35;
  // shadow on whatever is below
  const g=groundUnder(s,x,y,t);place(shade,s,x,g+.07);shade.rotation.x=-Math.PI/2;const hgt=y-g;shade.scale.setScalar(clamp(1.5-hgt*.04,.6,1.5));shade.material.opacity=clamp(.5-hgt*.022,.08,.5);
  for(const[i,v]of rivals.entries()){v.o.visible=v.tag.visible=false;if(menu)continue;
    const q=sample(runs[i],P.t+(state=='done'?endT:0)),d=q[0]-s;if(d<-3||d>200||q[0]>LEN+1)continue;
    // step aside a little instead of flying through the player
    const near=clamp(1-Math.abs(d)/5,0,1),dx=q[1]-x,gap=Math.hypot(dx,q[2]-y),X=q[1]+(gap<2.4?(2.4-gap)*near*(dx<0?-1:1):0);
    pose(v.o,q[0],X,q[2],q[3],0);v.o.visible=true;v.tag.visible=d<75;if(v.tag.visible){world(q[0],X,q[2]+1.5,v.tag.position);const k=clamp(.45+Math.max(0,d+7)*.035,.5,2);v.tag.scale.set(4*k,k,1)}}
  if(ghostTag)ghostTag.visible=false;
  if(ghost){ghost.visible=false;if(!menu&&state!='done'){const q=sample(best,P.t),d=q[0]-s;pose(ghost,q[0],q[1],q[2],q[3],0);ghost.visible=d>-3;ghostTag.visible=d>1&&d<75;world(q[0],q[1],q[2]+1.5,ghostTag.position)}}
  // camera
  const tall=cam.aspect<1, back=menu?(tall?7.5:5.5):tall?8.6:7;
  const tx=x*.82,ty=clamp(y+1.9,1.6,H-1);
  if(!camS)camS={x:tx,y:ty};const k=1-Math.exp(-dt*7);camS.x+=(tx-camS.x)*k;camS.y+=(ty-camS.y)*k;
  if(menu){const a=Math.sin(clock*.25)*.6;world(s+Math.cos(a+.7)*back*.5+2.5,x+Math.sin(a+.7)*back,y+1.6,cam.position);cam.position.y+=.4;world(s,x,y-(tall?1.3:.2),look);cam.up.set(0,1,0)}
  else{world(s-back,clamp(camS.x,-W+1.2,W-1.2),camS.y,cam.position);world(s+11,lerp(camS.x,x,.5),lerp(camS.y,y,.6)-.5,look);
    if(shake>0&&!calm){shake-=dt;cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake}
    const h=at(s)[2],b=calm?0:P.roll*.16;cam.up.set(Math.cos(h)*b,1,Math.sin(h)*b)}
  cam.lookAt(look);
  const fov=(tall?72:60)+(menu||calm?0:clamp((P.v-20)*.8,0,20));if(Math.abs(cam.fov-fov)>.05){cam.fov+=(fov-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}
  // light and fog for the room
  const rm=roomAt(s),out=!!rm.open;hemi.intensity=lerp(hemi.intensity,2.3*(rm.lux||1),dt*2);snowfall(dt,!!rm.snow&&!calm);fogA.set(rm.fog);scene.fog.color.lerp(fogA,Math.min(1,dt*3));scene.background.copy(scene.fog.color);scene.fog.near=lerp(scene.fog.near,out?90:50,dt*2);scene.fog.far=lerp(scene.fog.far,out?330:190,dt*2);
  for(const m of parts)m.visible=m.userData.s>s-CH*1.6&&m.userData.s<s+(out?330:210);
  for(const m of movers){m.o.visible=Math.abs(m.s-s)<190;if(m.o.visible)m.fn(t)}
  hoopMeshes.forEach((m,i)=>{const h=HOOPS[i];m.visible=h.s>s-(i<P.hoop?1.5:4)&&h.s<s+150&&!menu;if(m.visible&&i==P.hoop)m.scale.setScalar(calm?1:1+Math.sin(clock*7)*.04)});
  for(const m of airs){const a=m.userData.a;m.visible=Math.abs(a[0]-s)<140;if(!m.visible)continue;for(let i=0;i<18;i++){const u=(clock*.35+i/18)%1,q=i*2.4+clock*1.5,r=a[3]*.75*((i*.37)%1*.7+.3);world(a[0]+Math.cos(q)*r,a[1]+Math.sin(q)*r,a[2]+.5+u*(H-a[2]-3),D.position);D.rotation.set(q,q*1.3,0);D.scale.setScalar(Math.sin(u*Math.PI));D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.instanceMatrix.needsUpdate=true}
  const so=menu||calm?0:clamp((P.v-26)/18,0,.7);streaks.material.opacity=so;streaks.visible=so>.01;
  if(streaks.visible){const p=streaks.geometry.attributes.position;SX.forEach((q,i)=>{q.z+=P.v*1.6*dt;if(q.z>-3)q.z=-40;const X=Math.cos(q.a)*q.r,Y=Math.sin(q.a)*q.r;p.setXYZ(i*2,X,Y,q.z);p.setXYZ(i*2+1,X,Y,q.z-P.v*.07)});p.needsUpdate=true}
  R.render(scene,cam);
}
function hud(){
  $('time').textContent=fmt(P.t);const s=clamp(P.s,0,LEN);
  $('bMe').style.left=s/LEN*100+'%';const at=runs.map(r=>sample(r,P.t)[0]);at.forEach((v,i)=>rivals[i].dot.style.left=clamp(v,0,LEN)/LEN*100+'%');if(best)$('bGhost').style.left=clamp(sample(best,P.t)[0],0,LEN)/LEN*100+'%';
  // place, and the time to the plane in front (or behind, when leading)
  const gaps=runs.map((r,i)=>({n:r.v.n,d:P.t-timeAt(r,s),ahead:at[i]>P.s})),front=gaps.filter(g=>g.ahead).sort((a,b)=>a.d-b.d),back=gaps.filter(g=>!g.ahead).sort((a,b)=>b.d-a.d),g=front[0]||back[0];
  if(P.s>20){$('pos').innerHTML=nth(front.length+1)+' <small>of '+(runs.length+1)+'</small>';$('gap').textContent=g.n+' '+Math.abs(g.d).toFixed(1)+' s '+(front.length?'ahead':'behind')}else{$('pos').textContent='';$('gap').textContent=''}
  $('speed').innerHTML=Math.round(P.v)+' <small>km/h</small>';$('combo').innerHTML=P.combo>1?P.combo+' <small>in a row</small>':'';
}
function tick(){ // one fixed step of the race
  const[a,b]=input(),n=Math.round(P.t/DT);if(n%REC==0)trail.push([P.s,P.x,P.y,P.roll]);
  const hp=P.hoop,end=step(P,a,b);
  if(P.hoop>hp){const m=hoopMeshes[hp];m.material.color.set(P.ev=='hoop'?'#ffffff':'#c96a5a')}
  if(P.ev=='hoop')tone(440*2**([0,2,4,7,9,12,14,16][Math.min(7,P.combo-1)]/12),.22);
  if(P.ev=='hit'){tone(140,.2,'square',.12,60);shake=.45;try{navigator.vibrate?.(60)}catch(e){}}
  const r=roomAt(P.s);if(r!=lastRoom){if(lastRoom)say(r.n,1.5);lastRoom=r}
  if(hints[0]&&P.s>hints[0][0]&&!best)say(hints.shift()[1](),2);
  if(end)finish();
}
let prev=0;
function frame(now){
  requestAnimationFrame(frame);const dt=Math.min(.05,(now-prev)/1000||.016);prev=now;if(state!='pause')clock+=dt;
  if(state=='count'){countT-=dt;const n=Math.ceil(countT-.2);if(n!=lastN&&n>0){lastN=n;say(String(n),.8,true);tone(440,.12)}
    if(countT<=.2){if(mode=='tilt')level();state='fly';say('Fly!',.7,true);tone(880,.35)}}
  if(state=='fly'){acc+=dt;while(acc>=DT&&state=='fly'){acc-=DT;tick()}}
  if(state=='done'){endT+=dt;P.s=Math.min(LEN+70,P.s+P.v*dt*Math.max(0,1-endT/5));P.y+=(11-P.y)*dt;P.roll*=.97;P.vy*=.96}
  if(state=='fly'||state=='count')windStep(clamp((P.v-10)/34,0,1),P.roll);
  if(state=='pause'&&gust){const u=(now-trial)/3500;if(u>1)windStop();else windStep(.3+.6*Math.sin(Math.max(0,u)*Math.PI),0)}
  if(sayT>0&&(sayT-=dt)<=0)$('say').className=$('say').className.replace('on','');
  if(state!='menu'&&state!='done')hud();
  draw(dt);
}
function start(){castRivals();load(COURSES.find(c=>c.id==store.get('course'))||COURSES[0]);drawCourses();drawFolds();dress();describe();requestAnimationFrame(frame)}
window.foldwing={step,pilot,fresh,FOLDS,COURSES,load,get boxes(){return BOX.length},get runs(){return runs},get gust(){return gust&&gust.id},get audio(){return AC},get P(){return P},set auto(v){input=()=>pilot(P,v)},draw,begin,tick,go(){state='fly'},tilt,onTilt,level,info:()=>({calls:R.info.render.calls,tris:R.info.render.triangles,state,mode})};
