// Pieces shared by the four courses of the Museum night theme
const museum={
  // Six planes fly the empty course before anything is built. PATH keeps where they passed at every s,
  // so that obstacles can stand just outside the way that is really flown
  scout(){const P=this.path=[],keep=TUBES;TUBES=[];for(const f of FOLDS)for(const skill of[1,.87]){const p=fresh(f);let n=0;while(n++<9000){const[a,b]=pilot(p,skill);const end=step(p,a,b),q=P[Math.round(p.s)]??=[99,-99,99,-99];q[0]=Math.min(q[0],p.x);q[1]=Math.max(q[1],p.x);q[2]=Math.min(q[2],p.y);q[3]=Math.max(q[3],p.y);if(end)break}}
    for(let i=1;i<=LEN+4;i++)P[i]??=P[i-1]||[-1,1,7,9];TUBES=keep},
  // left and right edge, bottom and top of the flown way around s
  way(s,r=3){const o=[99,-99,99,-99];for(let i=Math.max(1,Math.round(s-r));i<=s+r;i++){const q=this.path[i]||[0,0,9,9];o[0]=Math.min(o[0],q[0]);o[1]=Math.max(o[1],q[1]);o[2]=Math.min(o[2],q[2]);o[3]=Math.max(o[3],q[3])}return o},
  mid(s){const w=this.way(s,1);return[(w[0]+w[1])/2,(w[2]+w[3])/2]},
  edge(s,d){return this.way(s)[d>0?1:0]},
  // The place beside the way, k from its edge, on the side d or else on the one nearer the middle of the course
  beside(s,k,d){const w=this.way(s),l=w[0]-k,r=w[1]+k;return clamp(d?(d>0?r:l):Math.abs(l)<Math.abs(r)?l:r,-11.7,11.7)},
  // A height above (k over 0) or below the way, whichever has room
  over(s,k){const w=this.way(s),u=w[3]+Math.abs(k),l=w[2]-Math.abs(k);return k>0?(u<18.8?u:l>1.2?l:19):(l>1.2?l:u<18.8?u:1)},
  // Calls fn for every stretch between two hoops from a to b, with places that are fair for obstacles. u runs from 0 to 1 between the hoops
  each(from,to,fn){let n=0;for(let i=0;i<HOOPS.length-1;i++){const a=HOOPS[i],b=HOOPS[i+1];if(a.s<from-1||b.s>to+1)continue;const s=u=>lerp(a.s,b.s,u),up=b.y>=a.y,d=u=>Math.sign(this.beside(s(u),4)-this.mid(s(u))[0])||1;
    fn({n:n++,a,b,dir:d(.5),d,up,s,lx:u=>this.mid(s(u))[0],ly:u=>this.mid(s(u))[1],x:(u,k)=>this.beside(s(u),k-1.9),y:(u,k)=>this.over(s(u),(up?1:-1)*(k-2))})}},
  // Where to put an opening around a hoop: [middle, half its width]
  hole(h){const w=this.way(h.s,2);return[(w[0]+w[1])/2,Math.max(4.3,(w[1]-w[0])/2+1.7)]},
  // A room with pilasters, a cornice, wall lamps and a polished floor
  room(r,trim,lamp='#ffd98a',tile){hall(r);for(const d of[-1,1]){const w=(a,b,y,Y,c,t)=>box(a,b,d>0?W-t:-W,d>0?W:-W+t,y,Y,c);w(r.a,r.b,0,1.1,trim,.3);w(r.a,r.b,17.6,18.4,trim,.4);w(r.a,r.b,5.2,5.5,trim,.12)}
    for(let s=r.a+8;s<r.b-4;s+=20){box(s,s+1.4,-W,W,19.2,H,trim);for(const d of[-1,1]){box(s,s+1.6,d>0?W-.7:-W,d>0?W:-W+.7,0,H,trim);put(cyl(.14,1),'#8a7440',s+.8,d*12,9.2);glowing(()=>put(ball(.5,8),lamp,s+.8,d*12,10))}}
    if(tile)for(let s=Math.max(r.a,-38);s<r.b;s+=10)for(let i=-3;i<3;i++)if((i+Math.round(s/10))%2==0)box(s,Math.min(r.b,s+10),i*4.33,i*4.33+4.33,0,.05,tile)},
  gate(s,c,trim,far=46,low=0,top=30){holeWall(s-2,s+2,0,7.5,0,17,c,trim,far,low,top)},
  // A tall window with the moon behind it
  window(s,d,c='#2f4a8f'){const x=d>0?W-.12:-W,X=d>0?W:-W+.12;glowing(()=>{box(s,s+7,x,X,6.6,16,c);put(ball(1.3,10),'#fff6d0',s+4.6,d*(W-.15),13.6,[0,0,0],[.12,1,1])});for(const q of[s,s+3.35,s+6.7])box(q,q+.3,d>0?W-.3:-W,d>0?W:-W+.3,6.4,16.2,'#23305e');for(const y of[6.4,11,15.9])box(s,s+7,d>0?W-.3:-W,d>0?W:-W+.3,y,y+.3,'#23305e')},
  // A framed abstract picture on the wall
  picture(s,d,w=6,h=5,y=7){const f=(a,b,p,q,c,t)=>box(a,b,d>0?W-t:-W,d>0?W:-W+t,p,q,c);f(s-.4,s+w+.4,y-.4,y+h+.4,'#e0b040',.3);f(s,s+w,y,y+h,pick(['#f7efdc','#23305e','#e4483b','#5aa86b','#8d4fa8','#ef8a3c']),.36);for(let i=0;i<4;i++){const a=s+rr(.3,w-2),p=y+rr(.3,h-2);if(rnd()<.5)f(a,a+rr(.8,2),p,p+rr(.8,2),pick(BOOK),.4+i*.03);else put(ball(rr(.5,1),9),pick(BOOK),a+1,d*(W-.42-i*.03),p+1,[0,0,0],[.08,1,1])}},
  // A stand for something on show
  plinth(s,x,w,h,c='#f2ead8'){box(s-w,s+w,x-w,x+w,0,h,c);box(s-w-.25,s+w+.25,x-w-.25,x+w+.25,h-.4,h,'#d8cbb0');solid(s-w,s+w,x-w,x+w,0,h)},
  // Rope barriers on both sides of the way
  rope(a,b,x=10.2){for(let s=a;s<b;s+=9)for(const d of[-1,1]){put(cyl(.13,2,.13,6),'#e0b040',s,d*x,1);put(ball(.26,6),'#ffd76a',s,d*x,2.1);if(s+9<b){limb([[s,d*x,1.9],[s+4.5,d*x,1.2],[s+9,d*x,1.9]],.12,.12,'#c23a4a')}}},
  // A night guard at the wall whose torch sweeps up and down across the way
  guard(s,d,ph=0,speed=.9){const k=curv(s);if(Math.abs(k)>.006)d=Math.sign(k); // on the inside of a bend
    const x=d*11.4,c='#2f4378';put(cyl(1,3.6,.9,8),c,s,x,3.4);for(const e of[-.45,.45])put(cyl(.42,1.8),'#23305e',s,x+e,.9);put(ball(.85,9),'#f0c49a',s,x,6);put(cyl(1,.5,.95,10),c,s,x,6.7);put(cyl(1.15,.15,1.15,10),'#23305e',s-.4,x,6.45);put(ball(.2,6),'#ffd76a',s-.95,x,6.8);limb([[s,x-d*.6,4.7],[s-.2,x-d*1.6,4.6]],.35,.3,c);solid(s-1,s+1,x-1.1,x+1.1,0,7);
    const a=t=>.62+.55*Math.sin(t*speed+ph);torch(s,x-d*1.9,4.7,t=>d>0?Math.PI-a(t):a(t))},
  // A lamp on the ceiling that swings its beam from side to side
  spot(s,x,ph=0,amp=.55,speed=1.1){torch(s,x,19.4,t=>-Math.PI/2+amp*Math.sin(t*speed+ph),21,.15)},
  // An arm that swings to and fro around a point. ang(t) as for torch; rs: distances along it that are solid, w: half their size
  arm(make,s,x,y,ang,rs,w){roam(make,s,0,0,0,()=>[x,y],(t,g)=>{g.rotation.z=ang(t)});for(const r of rs)solid(s-.9,s+.9,-w,w,-w,w,t=>[x+Math.cos(ang(t))*r,y+Math.sin(ang(t))*r])},
  // Level laser beams between two posts: on ones stay, blink ones come and go
  lasers(s,on,blink=[],ph=0,c='#ff3d6e'){for(const d of[-1,1]){box(s-.7,s+.7,d*12-.9,d*12+.9,0,H,'#3a4058');for(const y of[...on,...blink])put(cyl(.5,.8,.3,8),'#e0b040',s,d*10.8,y,[0,0,d*1.57])}
    glowing(()=>{for(const y of on)box(s-.13,s+.13,-10.8,10.8,y-.14,y+.14,c)});for(const y of on)solid(s-.3,s+.3,-W,W,y-.2,y+.2);
    blink.forEach((y,i)=>roam(g=>part(g,cube(21.6,.28,.28),'#ffb03c',0,0,0,0,0,0,true),s,.3,W,.2,t=>[0,y,Math.sin(t*2.2+ph+i*2)>0?0:-999]))},
  // Upright laser beams at the given places across
  uprights(s,xs,c='#ff3d6e'){for(const x of xs){for(const y of[.4,19.6])put(cyl(.5,.8,.5,8),'#3a4058',s,x,y);glowing(()=>box(s-.13,s+.13,x-.14,x+.14,.8,19.2,c));solid(s-.3,s+.3,x-.2,x+.2,0,H)}},
  // Flapping wings: shape is one wing as [x, y, z] corners of triangles, for the right side
  wings(g,shape,c,beat){const w=[];for(const d of[-1,1]){const m=new THREE.Mesh(new THREE.BufferGeometry(),mat(c));m.geometry.setAttribute('position',new THREE.Float32BufferAttribute(shape.flatMap(([x,y,z])=>[d*x,y,z]),3));m.geometry.computeVertexNormals();g.add(m);w.push(m)}return t=>{w[0].rotation.z=-beat(t);w[1].rotation.z=beat(t)}},
  end(r,c){box(r.b-3,r.b,-W,W,0,H,c)}
};
