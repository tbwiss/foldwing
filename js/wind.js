// Wind that follows the flight. Call step(now, dt, speed 0..1, turn -1..1) about 20 times a second.
const Wind=(()=>{
  let noise;
  function pink(ac){ // soft noise, weaker towards the top, different left and right
    if(noise&&noise.sampleRate==ac.sampleRate)return noise;
    const n=ac.sampleRate*7,x=ac.sampleRate*.5|0,b=ac.createBuffer(2,n,ac.sampleRate);
    for(let c=0;c<2;c++){const d=new Float32Array(n+x);let p=0,q=0,r=0;for(let i=0;i<n+x;i++){const w=Math.random()*2-1;p=.99765*p+w*.099046;q=.963*q+w*.2965164;r=.57*r+w*1.0526913;d[i]=(p+q+r+w*.1848)*.12}
      const o=b.getChannelData(c);for(let i=0;i<n;i++)o[i]=d[i];for(let i=0;i<x;i++){const k=i/x;o[i]=d[i]*Math.sqrt(k)+d[n+i]*Math.sqrt(1-k)}} // no seam
    return noise=b}
  // A value that wanders slowly between 0 and 1, like gusts do
  const drift=(rate)=>{let v=.5,to=.5,left=0;return dt=>{if((left-=dt)<=0){to=Math.random();left=(.5+Math.random())/rate}v+=(to-v)*Math.min(1,dt*rate*2);return v}};
  const KINDS={
    glide:{g:1.43,make(k){const a=k.band('lowpass',400,.2),b=k.band('bandpass',700,.5),d=drift(.5);return(t,dt,v,turn)=>{const u=d(dt);a.f(220+v*330+u*90);a.g(.1+v*.55+u*.12*v);b.f(480+v*500+u*200);b.g(.02+v*v*.3*(.5+u))}}},
    flutter:{g:2.55,make(k){const a=k.band('lowpass',420,.2),b=k.band('bandpass',900,.9),w=k.wobble(b),d=drift(.7),e=drift(1.4);return(t,dt,v,turn)=>{const u=d(dt),z=e(dt);a.f(240+v*260);a.g(.08+v*.35);b.f(700+v*700+z*250);b.g((.04+v*v*.5)*(.35+z*.9)+Math.abs(turn)*.12*v);w.rate(13+v*15+z*4);w.depth(.75)}}},
    whoosh:{g:1.03,make(k){const a=k.band('bandpass',500,.7),b=k.band('bandpass',1100,.9);let last=null,e=0,s=0;return(t,dt,v,turn)=>{if(last==null)last=v;const up=Math.max(0,(v-last)/dt);last=v;e+=(Math.min(1,up*2.6)-e)*Math.min(1,dt*(up*2.6>e?7:1.8));s+=(Math.min(1,Math.abs(turn)*1.1*v)-s)*Math.min(1,dt*4);const m=Math.min(1,e+s*.55);a.f(260+m*600);a.g(m*.85);b.f(600+m*1000);b.g(m*m*.4);k.pan(turn*.5)}}},
    breeze:{g:2.04,make(k){const a=k.band('lowpass',380,.2),b=k.band('bandpass',620,9),c=k.band('bandpass',930,12),d=drift(.45),e=drift(.6),h=drift(.9);return(t,dt,v,turn)=>{const u=d(dt),z=e(dt),y=h(dt);a.f(220+v*200);a.g(.06+v*.28);b.f(430+v*260+u*170);b.g((.1+v*1.5)*(.25+z));c.f(700+v*420+z*230);c.g(v*v*1.5*y)}}},
    sky:{g:0.862,make(k){const a=k.band('bandpass',300,.4),b=k.band('bandpass',800,.6),d=drift(.3),e=drift(.4),p=drift(.25);return(t,dt,v,turn)=>{const u=d(dt),z=e(dt);a.f(200+v*220+u*140);a.g((.12+v*.75)*(.45+u*.8));b.f(550+v*650+z*380);b.g((.03+v*.45)*z*z*1.6);k.pan((p(dt)-.5)*1.3+turn*.3)}}},
    howl:{g:1.91,make(k){const a=k.band('lowpass',320,.3),b=k.band('bandpass',340,16),c=k.band('bandpass',510,20),f=k.band('bandpass',850,22),d=drift(.4),e=drift(.5),h=drift(.35),y=drift(.7);return(t,dt,v,turn)=>{const u=d(dt),z=e(dt),x=h(dt),w=y(dt),base=270+v*170+u*130;a.f(210+v*160);a.g(.06+v*.26);b.f(base);b.g((.3+v*1.6)*(.3+z));c.f(base*1.5+x*25);c.g((.1+v*1.5)*x);f.f(base*2.4+w*60);f.g(v*1.1*w*w);k.pan((x-.5)*.6)}}}};
  function start(ac,dest,id){
    const K=KINDS[id],src=ac.createBufferSource(),out=ac.createGain(),pan=ac.createStereoPanner?ac.createStereoPanner():null;src.buffer=pink(ac);src.loop=true;out.gain.value=0;
    const hp=ac.createBiquadFilter(),h2=ac.createBiquadFilter();hp.type=h2.type='highpass';hp.frequency.value=h2.frequency.value=170;hp.Q.value=h2.Q.value=.6;src.connect(hp);hp.connect(h2); // no rumble
    if(pan){out.connect(pan);pan.connect(dest)}else out.connect(dest);
    let now=0;const lfo=[];
    const k={band(type,f,q){const b=ac.createBiquadFilter(),g=ac.createGain();b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;h2.connect(b);b.connect(g);g.connect(out);
        return{g:v=>g.gain.setTargetAtTime(v,now,.09),f:v=>b.frequency.setTargetAtTime(v,now,.12),node:g}},
      wobble(b){const o=ac.createOscillator(),d=ac.createGain(),v=ac.createGain();o.type='triangle';o.frequency.value=16;v.gain.value=.6;d.gain.value=0;b.node.disconnect();b.node.connect(v);v.connect(out);o.connect(d);d.connect(v.gain);o.start();lfo.push(o);return{rate:h=>o.frequency.setTargetAtTime(h,now,.1),depth:x=>d.gain.setTargetAtTime(x*.6,now,.1)}},
      pan(p){if(pan)pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,p)),now,.15)}};
    const run=K.make(k);src.start(0,ac.length?0:Math.random()*5);
    return{id,step(t,dt,speed,turn){now=t;out.gain.setTargetAtTime(K.g,t,.2);run(t,dt,Math.max(0,Math.min(1,speed)),turn)},
      stop(){const t=ac.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(0,t,.12);src.stop(t+.8);lfo.forEach(o=>o.stop(t+.8))}}}
  const NAMES={glide:'Soft glide',flutter:'Paper flutter',whoosh:'Only whooshes',breeze:'Whistling breeze',sky:'Open sky',howl:'Winter howl',off:'Off'};
  return{NAMES,start}
})();
