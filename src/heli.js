// ================= MUMBAI POLICE AIR WING: helicopter mode =================
const BASE={x:-110,y:362,n:'Air Wing base, Shivaji Park',k:'base',col:'#1d4f9c'};
const PADS=[BASE,{x:-150,y:-330,n:'Fuel point · Marine Drive',k:'fuel'},{x:-150,y:700,n:'Fuel point · Bandra',k:'fuel'},{x:30,y:860,n:'Fuel point · Juhu',k:'fuel'},{x:60,y:230,n:'Fuel point · Worli',k:'fuel'},{x:12,y:100,n:'Colaba Hospital helipad',k:'hosp',col:'#d0302a'},{x:41,y:962,n:'Juhu relief camp',k:'camp',col:'#2f8a4c'}];
const HL={vx:0,vy:0,w:0,z:24,fuel:100,armor:100,mis:8,cargo:[],cap:4,score:0,done:0,saved:0,arrests:0,kills:0,gunCD:0,misCD:0,winch:0,winchT:null,dead:0,rot:0,padT:0,pitch:0,roll:0,shake:0,lowFuelT:0,t:0};
const JOBS=[],ENEM=[],CIVS=[],BUL=[],EBUL=[],MIS=[],FX=[],PICK=[],CARS=[],WRECK=[];
let jobT=3,pickT=8,jobN=0,HSND=null;
const CRIMES=['Armed robbery','Gang shoot-out','Jewellery heist','Smuggling deal','Hostage standoff'];
const RESC=[['Flooded street','🌊'],['Building collapse','🏚️'],['Bus accident','🚌'],['Fire on rooftop','🔥'],['Landslide','⛰️']];
const RANKS=[[0,'Constable'],[1200,'Head Constable'],[3000,'Sub-Inspector'],[6000,'Inspector'],[10000,'ACP']];
const rankOf=s=>{let r=RANKS[0][1];for(const[t,n]of RANKS)if(s>=t)r=n;return r};
const $=id=>document.getElementById(id);
CAMMODES.length=0;CAMMODES.push({n:'Chase',el:.9,K:3.4,ahead:16,rot:true},{n:'Close chase',el:.7,K:4.6,ahead:11,rot:true},{n:'Top-down',el:1.25,K:2.8,ahead:10,rot:false});
const HS=2.5;
const FLY=30;
// height grid: the helicopter climbs over whatever is under it (buildings, Taj dome, Gateway, bridge pylons)
const HGS=8,HG=new Map();const hput=(x,y,h)=>{const k=Math.floor(x/HGS)+','+Math.floor(y/HGS);if(!(HG.get(k)>=h))HG.set(k,h)};
for(const b of[...blds,TAJ]){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of b.pts){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}for(let x=x0;x<=x1+HGS;x+=HGS)for(let y=y0;y<=y1+HGS;y+=HGS)hput(Math.min(x,x1),Math.min(y,y1),b.h+(b.r==='hip'?4:1.5))}
for(const u of units){if(!u.faces)continue;for(const f of u.faces)for(const q of(f.line||f.p))if(q[2]>6)hput(q[0],q[1],q[2])}
function clearAt(x,y){let m=0;const cx=Math.floor(x/HGS),cy=Math.floor(y/HGS);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const h=HG.get((cx+i)+','+(cy+j));if(h>m)m=h}return m}
const MOUSE={x:0,y:0,on:false};
cv.addEventListener('pointermove',e=>{if(!state.play||e.pointerType!=='mouse')return;MOUSE.x=e.clientX;MOUSE.y=e.clientY;MOUSE.on=true});
cv.addEventListener('pointerdown',e=>{if(!state.play||e.pointerType!=='mouse')return;MOUSE.x=e.clientX;MOUSE.y=e.clientY;MOUSE.on=true;if(e.button===0)keys.mGun=true;if(e.button===2)keys.mMis=true});
addEventListener('pointerup',e=>{if(e.button===0)keys.mGun=false;if(e.button===2)keys.mMis=false});
function liveTargets(){return[...ENEM.filter(e=>e.hp>0),...CARS.filter(v=>v.hp>0&&!v.gone)]}
function aimUpdate(){const hx=Math.cos(PL.h),hy=Math.sin(PL.h);let ax,ay;
 if(MOUSE.on){const g=screenToGround(MOUSE.x,MOUSE.y);ax=g[0];ay=g[1]}else{const R=30+PL.v*.4;ax=PL.x+hx*R;ay=PL.y+hy*R}
 if(!isFinite(ax)){ax=PL.x+hx*30;ay=PL.y+hy*30}
 HL.rawX=ax;HL.rawY=ay;
 // aim assist: snap to the nearest live target near the cursor (wider without a mouse)
 const lim=MOUSE.on?11:18;let best=null,bd=1e9;for(const e of liveTargets()){const d=Math.hypot(e.x-ax,e.y-ay)*(e.kind==='thug'?1:.8);if(d<lim&&d<bd){bd=d;best=e}}
 if(best&&best!==HL.lock)HL.lockT=0;HL.lock=best;
 if(best){const d3=Math.hypot(best.x-PL.x,best.y-PL.y,HL.z)/150;const vx=best.hx!=null?best.hx*best.speed:0,vy=best.hy!=null?best.hy*best.speed:0;ax=best.x+vx*d3;ay=best.y+vy*d3}
 HL.ax=ax;HL.ay=ay}

function hspot(minD,maxD){for(let i=0;i<400;i++){const r=drive[Math.floor(rnd()*drive.length)];if(r.br||r.k==='service')continue;const d0=rnd()*r.len;const[x,y,tx,ty]=along(r.pts,d0);const d=Math.hypot(x-PL.x,y-PL.y);if(d<minD||d>maxD||inSea(x,y)||x<X0+18||x>X1-18||y<Y0+18||y>Y1-18)continue;if(PADS.some(p=>Math.hypot(p.x-x,p.y-y)<40))continue;return{x,y,r,d:d0,tx,ty}}return null}
function nearOK(x,y){return!inSea(x,y)&&x>X0+4&&x<X1-4&&y>Y0+4&&y<Y1-4}
function sfx(kind){if(!G.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;const len=kind==='boom'?.9:kind==='mis'?.4:.06;const b=AC.createBuffer(1,Math.ceil(AC.sampleRate*len),AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,kind==='boom'?2:1);const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=kind==='boom'?380:kind==='mis'?1400:2600;const g=AC.createGain();g.gain.value=kind==='boom'?.5:kind==='mis'?.18:.07;s.connect(f).connect(g).connect(AC.destination);s.start(t0)}catch(e){}}
function rotorSound(on,sp){try{if(!on||!G.sound){if(HSND)HSND.g.gain.value=0;return}AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(!HSND){const n=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=n;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=260;const g=AC.createGain(),am=AC.createGain(),l=AC.createOscillator();l.frequency.value=13;const lg=AC.createGain();lg.gain.value=.5;am.gain.value=.5;l.connect(lg).connect(am.gain);s.connect(f).connect(am).connect(g).connect(AC.destination);g.gain.value=0;s.start();l.start();HSND={g,l}}HSND.g.gain.value=.16;HSND.l.frequency.value=12+sp*.12}catch(e){}}

function radio(en,mr){toast(en,mr)}
function newJob(){const n=jobN++;const kind=n===0?'crime':n===1?'rescue':n===2?'chase':['crime','rescue','chase','rescue','crime'][Math.floor(rnd()*5)];
 let s=kind==='crime'&&n>0?gangSpot():null;s=s||hspot(n<3?90:70,n<3?320:700);if(!s)return;const G_=s.gang;const place=G_?G_.n:nearName(s.x,s.y);const J={id:n,kind,x:s.x,y:s.y,place,t:0,state:'on',gang:G_};
 if(kind==='crime'){J.title=G_?(G_.fort?'Raid on gang HQ':'Gang hideout raid'):CRIMES[Math.floor(rnd()*CRIMES.length)];J.limit=G_&&G_.fort?200:160;J.e=[];const nt=G_&&G_.fort?6+Math.floor(rnd()*3):3+Math.floor(rnd()*3);
  const vn={kind:'van',x:s.x,y:s.y,h:Math.atan2(s.ty,s.tx),hp:55,max:55,cd:2,job:J};ENEM.push(vn);J.e.push(vn);
  for(let i=0;i<nt;i++){let x=s.x,y=s.y;for(let k=0;k<20;k++){const a=rnd()*6.28,r=4+rnd()*8;x=s.x+Math.cos(a)*r;y=s.y+Math.sin(a)*r;if(nearOK(x,y)&&!inObst(x,y))break}const t={kind:'thug',x,y,ax:x,ay:y,hp:10,max:10,cd:1.5+rnd()*2,job:J,k:rnd(),wx:0,wy:0};ENEM.push(t);J.e.push(t)}
  radio('Dispatch: '+J.title+' near '+place,'Armed suspects. Neutralise them.')}
 else if(kind==='rescue'){const[rt,ic]=RESC[Math.floor(rnd()*RESC.length)];J.title=rt;J.icon=ic;J.limit=200;J.c=[];const nc=2+Math.floor(rnd()*3);
  for(let i=0;i<nc;i++){let x=s.x,y=s.y;for(let k=0;k<20;k++){const a=rnd()*6.28,r=1.5+rnd()*5;x=s.x+Math.cos(a)*r;y=s.y+Math.sin(a)*r;if(nearOK(x,y)&&!inObst(x,y))break}const c={x,y,st:'wait',job:J,k:rnd(),col:['#e84393','#f1c40f','#16a085','#e67e22','#2980b9'][i%5]};CIVS.push(c);J.c.push(c)}
  radio('Dispatch: '+rt+' near '+place,nc+' people stranded. Winch them out.')}
 else{J.title='Getaway car';J.limit=150;const v={type:'car',col:'#c0392b',speed:15.5,r:s.r,d:s.d,dir:rnd()<.5?1:-1,lane:s.r.w*.26,hp:60,max:60,job:J,far:0};if(s.r.o)v.dir=1;CARS.push(v);J.car=v;vehMesh(v);
  radio('Dispatch: getaway car fleeing '+place,'Red sedan. Stop it before it escapes!')}
 JOBS.push(J)}
function finishJob(J,ok,msg,mr){if(J.state!=='on')return;J.state=ok?'done':'fail';J.endT=HL.t;if(ok){HL.done++;const pts=J.kind==='crime'?500:J.kind==='chase'?600:300;HL.score+=pts;toast(msg||'Job complete +'+pts,mr||'शाब्बास!');sfx('mis')}else{toast(msg||'Job failed',mr||'')}
 if(J.kind==='crime')for(const e of J.e)if(e.hp>0){e.hp=0;e.gone=1}
 if(J.kind==='rescue')for(const c of J.c)if(c.st==='wait')c.st='lost';
 if(J.kind==='chase'&&!ok)J.car.gone=1}

function boom(x,y,z,r,dmg){for(let i=0;i<12;i++)FX.push({k:'smoke',x:x+(rnd()-.5)*r,y:y+(rnd()-.5)*r,z:z+1+rnd()*2,t:-.35-rnd()*.4,life:2.8+rnd()*2,r:r*.25+rnd()*1.5,vz:4+rnd()*4,dark:1});FX.push({k:'flash',x,y,z:z+1,t:0,life:.22,r});FX.push({k:'ring',x,y,z:0,t:0,life:.7,r});FX.push({k:'boom',x,y,z:z+1,t:0,life:1,r});for(let i=0;i<9;i++){const a=rnd()*6.28,q=rnd()*r*.45;FX.push({k:'fire',x:x+Math.cos(a)*q,y:y+Math.sin(a)*q,z:z+1+rnd()*2,vz:5+rnd()*9,t:0,life:.7+rnd()*.6,r:r*(.25+rnd()*.25)})}for(let i=0;i<18;i++){const a=rnd()*6.28,v=12+rnd()*22;FX.push({k:'spk',x,y,z:z+1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:6+rnd()*16,t:0,life:.5+rnd()*.5})}for(let i=0;i<12;i++){const a=rnd()*6.28,s=6+rnd()*10;FX.push({k:'deb',x,y,z:z+.5,vx:Math.cos(a)*s,vy:Math.sin(a)*s,vz:6+rnd()*8,t:0,life:1.2})}
 sfx('boom');HL.shake=Math.max(HL.shake,Math.max(0,.5-Math.hypot(x-PL.x,y-PL.y)/120));
 if(dmg){for(const e of ENEM)if(e.hp>0&&Math.hypot(e.x-x,e.y-y)<r)hurt(e,dmg*(1-Math.hypot(e.x-x,e.y-y)/r*.5));for(const v of CARS)if(v.hp>0&&!v.gone&&Math.hypot(v.x-x,v.y-y)<r)hurtCar(v,dmg);
  for(const c of CIVS)if(c.st==='wait'&&Math.hypot(c.x-x,c.y-y)<r*.8){HL.score=Math.max(0,HL.score-150);c.hurt=(c.hurt||0)+1;toast('Civilian hurt! −150','Watch your fire!')}}
 if(Math.hypot(x-PL.x,y-PL.y)<140)HL.flashScr=.25;for(const p of [...walkers,...people])if(Math.hypot(p.x-x,p.y-y)<26)pedFlee(p,p.x-x,p.y-y,performance.now())}
function hurt(e,d){if(e.hp<=0)return;e.hp-=d;e.hit=.12;if(e.hp<=0){HL.kills++;HL.score+=e.kind==='van'?120:30;if(e.kind==='van'){boom(e.x,e.y,1,6,0);WRECK.push({x:e.x,y:e.y,h:e.h,t:0,kind:'van'})}else FX.push({k:'puff',x:e.x,y:e.y,z:.5,t:0,life:.5});const J=e.job;if(J.state==='on'&&J.e.every(q=>q.hp<=0)){HL.arrests+=J.e.length;finishJob(J,true,J.title+' cleared +500','Suspects neutralised')}}}
function hurtCar(v,d){if(v.hp<=0)return;v.hp-=d;v.hit=.12;if(v.hp<=0){boom(v.x,v.y,1,5,0);WRECK.push({x:v.x,y:v.y,h:Math.atan2(v.hy,v.hx),t:0,kind:'car',v});HL.arrests+=2;finishJob(v.job,true,'Getaway car stopped +600','Suspects arrested')}else if(v.hp<v.max*.5)v.speed=Math.max(9,v.speed)}

function resetHeli(){PL.x=BASE.x;PL.y=BASE.y;PL.h=Math.PI/2;PL.start=[PL.x,PL.y,PL.h];Object.assign(HL,{vx:0,vy:0,w:0,z:4,fuel:100,armor:100,mis:8,cargo:[],score:0,done:0,saved:0,arrests:0,kills:0,gunCD:0,misCD:0,winch:0,dead:0,padT:0,shake:0,t:0});
 for(const a of[JOBS,ENEM,CIVS,BUL,EBUL,MIS,FX,PICK,CARS,WRECK])a.length=0;jobT=4;pickT=6;jobN=0;$('over').classList.remove('open')}

function heliUpdate(dt){HL.t+=dt;const sp0=Math.hypot(HL.vx,HL.vy);
 let thr=((keys.ArrowUp||keys.KeyW)?1:0)-((keys.ArrowDown||keys.KeyS)?1:0),yaw=((keys.ArrowLeft||keys.KeyA)?1:0)-((keys.ArrowRight||keys.KeyD)?1:0);
 if(JOY.on){thr=-JOY.y;yaw=-JOY.x*.9}
 if(HL.dead||$('over').classList.contains('open')||$('namebox').classList.contains('open')){thr=0;yaw=0}
 // --- flight: inertia, drag, banking ---
 if(!HL.dead){HL.w+=yaw*3.4*dt;HL.w*=Math.pow(.06,dt);PL.h+=HL.w*dt;
  const acc=thr>0?16:9.5;const hx=Math.cos(PL.h),hy=Math.sin(PL.h);HL.vx+=hx*thr*acc*dt;HL.vy+=hy*thr*acc*dt;const dr=Math.pow(.6,dt);HL.vx*=dr;HL.vy*=dr;
  // slight lateral grip so it doesn't slide forever
  const lat=-HL.vx*hy+HL.vy*hx;HL.vx+=hy*lat*(1-Math.pow(.5,dt));HL.vy-=hx*lat*(1-Math.pow(.5,dt));
  HL.pitch=lerp(HL.pitch,thr*.18,1-Math.pow(.02,dt));HL.roll=lerp(HL.roll,-HL.w*.12,1-Math.pow(.02,dt))}
 {let tgt=null;if(HL.cargo.length<HL.cap){let bd=20;for(const c of CIVS){if(c.st!=='wait')continue;const d=Math.hypot(c.x-PL.x,c.y-PL.y);if(d<bd){bd=d;tgt=c}}}
  if(!tgt&&HL.cargo.length){const p=PADS.find(p=>(p.k==='hosp'||p.k==='camp'||p.k==='base')&&Math.hypot(p.x-PL.x,p.y-PL.y)<20);if(p)tgt=p}
  HL.escT=thr>0?(HL.escT||0)+dt:0;if(!tgt)HL.escT=0;
  if(tgt&&HL.escT<1.3){const k=1-Math.pow(.03,dt);HL.vx-=HL.vx*k;HL.vy-=HL.vy*k;HL.vx+=(tgt.x-PL.x)*dt*1.6;HL.vy+=(tgt.y-PL.y)*dt*1.6;if(!HL.autoT||HL.t-HL.autoT>4){HL.autoT=HL.t;feed(HL.cargo.length&&tgt.k?'Auto-hover · dropping off':'Auto-hover · ladder down')}}}
 PL.x+=HL.vx*dt;PL.y+=HL.vy*dt;if(PL.x<X0+10){PL.x=X0+10;HL.vx=Math.abs(HL.vx)*.3}if(PL.x>X1-10){PL.x=X1-10;HL.vx=-Math.abs(HL.vx)*.3}if(PL.y<Y0+10){PL.y=Y0+10;HL.vy=Math.abs(HL.vy)*.3}if(PL.y>Y1-10){PL.y=Y1-10;HL.vy=-Math.abs(HL.vy)*.3}
 const sp=Math.hypot(HL.vx,HL.vy);PL.v=sp;HL.rot+=dt*(HL.dead?8:38);
 // --- altitude: cruise, winch hover, landing on pads ---
 const pad=PADS.find(p=>Math.hypot(p.x-PL.x,p.y-PL.y)<16);const near=CIVS.find(c=>c.st==='wait'&&Math.hypot(c.x-PL.x,c.y-PL.y)<13);
 const wantWinch=sp<11;const clr=clearAt(PL.x+HL.vx*.6,PL.y+HL.vy*.6);let tz=Math.max(FLY,clr+10);HL.clr=clr;if(HL.dead)tz=-1;
 HL.z=lerp(HL.z,tz,1-Math.pow(HL.dead?.4:tz>HL.z?.02:.3,dt));if(HL.dead&&HL.z<.3&&!HL.crashed){HL.crashed=1;boom(PL.x,PL.y,.5,8,0);setTimeout(gameOver,1400)}
 if(HL.dead)return heliCam(dt,sp);
 // --- fuel ---
 HL.fuel-=dt*(.55+.35*Math.abs(thr));if(HL.fuel<20&&HL.t-HL.lowFuelT>8){HL.lowFuelT=HL.t;toast('Low fuel!','Head to base or grab a fuel drum')}
 if(HL.fuel<=0){HL.fuel=0;crash('Out of fuel')}
 // --- pads: refuel / repair / rearm / unload ---
 if(pad&&(pad.k==='fuel'||pad.k==='base')){const f0=HL.fuel;HL.fuel=Math.min(100,HL.fuel+30*dt);if(f0<99&&HL.fuel>=99.9)toast('Tank full','')}
 if(pad&&sp<11){HL.padT+=dt;if(pad.k==='base'){HL.armor=Math.min(100,HL.armor+14*dt);if(HL.padT>.5&&HL.mis<8){HL.mis++;HL.padT=0}}
  if(HL.cargo.length&&(pad.k==='hosp'||pad.k==='camp'||pad.k==='base')&&HL.padT>.45){HL.padT=0;const c=HL.cargo.shift();c.st='safe';c.x=pad.x+(rnd()-.5)*8;c.y=pad.y-6+(rnd()-.5)*4;c.safeT=HL.t;HL.saved++;HL.score+=150;toast('Delivered to '+pad.n+' +150','सुरक्षित');const J=c.job;if(J.state==='on'&&J.c.every(q=>q.st==='safe'||q.st==='up'&&false))finishJob(J,true,J.title+': everyone safe +300')}}
 else HL.padT=0;
 // --- winch ---
 if(wantWinch&&near&&HL.cargo.length<HL.cap){if(HL.winchT!==near){HL.winchT=near;HL.winch=0}HL.winch+=dt;if(HL.winch>1){near.st='up';HL.cargo.push(near);HL.winch=0;HL.winchT=null;toast('Survivor on board '+HL.cargo.length+'/'+HL.cap,'Fly to a green drop-off pad');sfx('mis')}}
 else{HL.winch=Math.max(0,HL.winch-dt*2);if(!wantWinch)HL.winchT=null}
 if(near&&HL.cargo.length>=HL.cap&&!HL.fullT){HL.fullT=1;toast('Cabin full','Drop survivors at a green pad')}if(!near)HL.fullT=0;if(near&&!wantWinch&&HL.t-(HL.slowT||0)>3){HL.slowT=HL.t;toast('Slow down over the survivors','The ladder drops automatically')}
 // --- weapons ---
 aimUpdate();HL.lockT=(HL.lockT||0)+dt;const hx=Math.cos(PL.h),hy=Math.sin(PL.h);HL.gunCD-=dt;HL.misCD-=dt;
 if((keys.Space||keys.mGun)&&HL.gunCD<=0){HL.gunCD=.09;const sprd=HL.lock?.5:1.4,tx=HL.ax+(rnd()-.5)*sprd,ty=HL.ay+(rnd()-.5)*sprd;const sx=PL.x+hx*2.6*HS,sy=PL.y+hy*2.6*HS,sz=HL.z+.4*HS;const L=Math.hypot(tx-sx,ty-sy,sz),S=150;BUL.push({x:sx,y:sy,z:sz,vx:(tx-sx)/L*S,vy:(ty-sy)/L*S,vz:-sz/L*S,t:0});HL.flash=.05;if(rnd()<.5)sfx('gun')}
 if((keys.ShiftLeft||keys.ShiftRight||keys.KeyF||keys.mMis)&&HL.misCD<=0){if(HL.mis>0){HL.misCD=.5;HL.mis--;let tg=HL.lock,bd=1e9;if(!tg)for(const e of liveTargets()){const d=Math.hypot(e.x-HL.ax,e.y-HL.ay)*(e.kind==='thug'?1.3:1);if(d<28&&d<bd){bd=d;tg=e}}
   const side=(HL.misSide=-(HL.misSide||1));MIS.push({x:PL.x-hy*side*1.2*HS,y:PL.y+hx*side*1.2*HS,z:HL.z+.3*HS,vx:hx*24+HL.vx,vy:hy*24+HL.vy,vz:-3,tg,gx:HL.ax,gy:HL.ay,t:0});sfx('mis')}else if(!HL.noMisT||HL.t-HL.noMisT>2){HL.noMisT=HL.t;toast('No missiles','Rearm at base or grab an ammo crate')}}
 // bullets
 for(let i=BUL.length-1;i>=0;i--){const b=BUL[i];b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.z<=0||b.t>1){let hit=false;for(const e of ENEM){if(e.hp>0&&Math.hypot(e.x-b.x,e.y-b.y)<(e.kind==='van'?3.4:2.6)){hurt(e,e.kind==='van'?3.5:5);hit=true;break}}if(!hit)for(const v of CARS){if(v.hp>0&&!v.gone&&Math.hypot(v.x-b.x,v.y-b.y)<3.2){hurtCar(v,2.6);hit=true;break}}
   if(hit){FX.push({k:'pop',x:b.x,y:b.y,z:Math.max(.6,b.z),t:0,life:.28,r:1.1});for(let j=0;j<3;j++){const a=rnd()*6.28;FX.push({k:'spk',x:b.x,y:b.y,z:1,vx:Math.cos(a)*14,vy:Math.sin(a)*14,vz:4+rnd()*8,t:0,life:.35})}}else FX.push({k:'dust',x:b.x,y:b.y,z:.2,t:0,life:.45});BUL.splice(i,1)}}
 // missiles
 for(let i=MIS.length-1;i>=0;i--){const m=MIS[i];m.t+=dt;let tx=m.gx,ty=m.gy,tz=0;if(m.tg&&(m.tg.hp>0)){tx=m.tg.x;ty=m.tg.y;tz=.8}const dx=tx-m.x,dy=ty-m.y,dz=tz-m.z,d=Math.hypot(dx,dy,dz)||1;const S=Math.min(100,30+m.t*120),k=1-Math.pow(m.tg?1e-6:.002,dt);m.vx=lerp(m.vx,dx/d*S,k);m.vy=lerp(m.vy,dy/d*S,k);m.vz=lerp(m.vz,dz/d*S,k);m.x+=m.vx*dt;m.y+=m.vy*dt;m.z+=m.vz*dt;
  if(rnd()<.8)FX.push({k:'trail',x:m.x,y:m.y,z:m.z,t:0,life:.8,r:.5});if(d<3||m.z<=0||m.t>3.5){boom(m.x,m.y,Math.max(0,m.z),8,65);MIS.splice(i,1)}}
 // enemies
 for(const e of ENEM){if(e.hp<=0)continue;e.hit=Math.max(0,(e.hit||0)-dt);const dx=PL.x-e.x,dy=PL.y-e.y,d=Math.hypot(dx,dy);
  if(e.kind==='thug'){e.face=Math.atan2(dy,dx);if(d<70){e.cd-=dt;if(e.cd<=0){e.cd=1.3+rnd()*1.6;e.mf=.08;shoot(e.x,e.y,1.4,4,3.5)}}
   e.wt=(e.wt||0)-dt;if(e.wt<=0){e.wt=1+rnd()*2;const a=rnd()*6.28;e.wx=Math.cos(a)*1.4;e.wy=Math.sin(a)*1.4}const nx=e.x+e.wx*dt,ny=e.y+e.wy*dt;if(Math.hypot(nx-e.ax,ny-e.ay)<9&&nearOK(nx,ny)&&!inObst(nx,ny)){e.x=nx;e.y=ny}}
  else{if(d<85){e.cd-=dt;if(e.cd<=0){e.burst=(e.burst||0)+1;e.cd=e.burst%4?.16:1.6;e.mf=.06;shoot(e.x,e.y,2.2,5,3)}}}}
 for(let i=EBUL.length-1;i>=0;i--){const b=EBUL[i];b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(Math.hypot(b.x-PL.x,b.y-PL.y,b.z-(HL.z+HS))<4){HL.armor-=b.dmg;HL.shake=Math.max(HL.shake,.18);HL.hitT=.15;FX.push({k:'spark',x:b.x,y:b.y,z:b.z,t:0,life:.2});EBUL.splice(i,1);if(HL.armor<=0){HL.armor=0;crash('Shot down')}continue}if(b.t>2||b.z<0)EBUL.splice(i,1)}
 // getaway cars
 for(const v of CARS){if(v.gone)continue;v.hit=Math.max(0,(v.hit||0)-dt);if(v.hp>0){v.d+=v.speed*dt*v.dir;if(v.d>v.r.len||v.d<0)nextRoad(v);vehMesh(v);const d=Math.hypot(v.x-PL.x,v.y-PL.y);v.far=d>230?v.far+dt:0;if(v.far>9&&v.job.state==='on'){finishJob(v.job,false,'Getaway car escaped','They got away…');v.gone=1}
   if(rnd()<dt*2)FX.push({k:'trail',x:v.x,y:v.y,z:.3,t:0,life:.6,r:.6,grey:1})}}
 // pickups
 pickT-=dt;if(pickT<=0&&PICK.length<7){pickT=7+rnd()*6;const s=hspot(50,420);if(s){const k=['fuel','fuel','fuel','ammo','repair'][Math.floor(rnd()*5)];PICK.push({k,x:s.x,y:s.y,t:0,z:75})}}
 for(const p of PICK){p.hov=p.hov||Math.max(FLY,clearAt(p.x,p.y)+8);p.z=Math.max(p.hov-1+Math.sin(p.t*2)*.8,p.z-dt*9)}
 for(let i=PICK.length-1;i>=0;i--){const p=PICK[i];p.t+=dt;if(Math.hypot(p.x-PL.x,p.y-PL.y)<11){if(p.k==='fuel'){HL.fuel=Math.min(100,HL.fuel+40);toast('Fuel +40','mid-air pickup')}else if(p.k==='ammo'){HL.mis=Math.min(8,HL.mis+4);toast('Missiles +4','mid-air pickup')}else{HL.armor=Math.min(100,HL.armor+30);toast('Armour +30','mid-air pickup')}HL.score+=20;sfx('mis');PICK.splice(i,1)}}
 // jobs
 jobT-=dt;const active=JOBS.filter(j=>j.state==='on').length;if(jobT<=0&&active<3){newJob();jobT=active===0?6:22+rnd()*10}
 for(const J of JOBS){if(J.state!=='on')continue;J.t+=dt;if(J.t>J.limit){if(J.kind==='crime')finishJob(J,false,J.title+': suspects fled','Too late');else if(J.kind==='rescue'){const anyUp=J.c.some(c=>c.st==='up');finishJob(J,false,J.title+': rescue window closed',anyUp?'Deliver those on board':'');}else finishJob(J,false,'Getaway car escaped','Too slow')}
  if(J.kind==='rescue'&&J.state==='on'&&J.c.every(c=>c.st==='safe'))finishJob(J,true,J.title+': everyone safe +300')}
 // rescue job done when remaining are safe and none waiting/up
 for(const J of JOBS)if(J.kind==='rescue'&&J.state==='fail'&&!J.c.some(c=>c.st==='up'))J.clean=1;
 for(let i=JOBS.length-1;i>=0;i--){const J=JOBS[i];if(J.state!=='on'&&HL.t-J.endT>6&&!(J.kind==='rescue'&&J.c.some(c=>c.st==='up')))JOBS.splice(i,1)}
 for(let i=CIVS.length-1;i>=0;i--){const c=CIVS[i];if((c.st==='safe'&&HL.t-c.safeT>8)||c.st==='lost')CIVS.splice(i,1)}
 for(let i=ENEM.length-1;i>=0;i--){if(ENEM[i].gone)ENEM.splice(i,1)}
 // wrecks smoke
 for(const w of WRECK){w.t+=dt;if(w.t<40&&rnd()<dt*9)FX.push({k:'smoke',x:w.x+(rnd()-.5)*1.5,y:w.y+(rnd()-.5)*1.5,z:1.2,t:0,life:3+rnd()*2,r:1.2,vz:4+rnd()*2,dark:1})}
 if(WRECK.length>14)WRECK.shift();
 // fx
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;if(f.k==='smoke'||f.k==='trail'){f.z+=(f.vz||1)*dt;f.x+=dt*1.2;f.r+=dt*(f.k==='trail'?1.2:1.6)}if(f.k==='fire'){f.z+=f.vz*dt;f.vz*=Math.pow(.3,dt)}if(f.k==='spk'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=25*dt;if(f.z<0)f.z=0}if(f.k==='deb'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vz-=22*dt;if(f.z<0){f.z=0;f.vx*=.5;f.vy*=.5;f.vz*=-.3}}if(f.t>f.life)FX.splice(i,1)}
 if(FX.length>700)FX.splice(0,FX.length-700);
 HL.flash=Math.max(0,(HL.flash||0)-dt);HL.flashScr=Math.max(0,(HL.flashScr||0)-dt);HL.hitT=Math.max(0,(HL.hitT||0)-dt);for(const e of ENEM)e.mf=Math.max(0,(e.mf||0)-dt);
 rotorSound(true,sp);heliCam(dt,sp);heliDOM(sp)}
function shoot(x,y,z,dmg,spread){const lead=.45;const tx=PL.x+HL.vx*lead+(rnd()-.5)*spread*2,ty=PL.y+HL.vy*lead+(rnd()-.5)*spread*2,tz=HL.z+HS;const L=Math.hypot(tx-x,ty-y,tz-z)||1,S=55;EBUL.push({x,y,z,vx:(tx-x)/L*S,vy:(ty-y)/L*S,vz:(tz-z)/L*S,t:0,dmg});if(Math.hypot(x-PL.x,y-PL.y)<60&&rnd()<.4)sfx('gun')}
function crash(why){if(HL.dead)return;HL.dead=why;HL.crashed=0;toast(why+'!','मेडे! मेडे!');HL.w=3}
function heliCam(dt,sp){const CM=CAMMODES[PL.cm]||CAMMODES[0];const k=1-Math.pow(.004,dt);const ahead=CM.ahead+sp*.35;
 cam.tx=lerp(cam.tx,PL.x+Math.cos(PL.h)*ahead+HL.vx*.3,k);cam.ty=lerp(cam.ty,PL.y+Math.sin(PL.h)*ahead+HL.vy*.3,k);
 if(CM.rot){let th=Math.PI/4-PL.h;while(th-cam.th>Math.PI)th-=Math.PI*2;while(cam.th-th>Math.PI)th+=Math.PI*2;cam.th=lerp(cam.th,th,1-Math.pow(.03,dt))}
 cam.el=lerp(cam.el,CM.el,1-Math.pow(.02,dt));if(!PL.userZoom)cam.K=lerp(cam.K,fitK()*CM.K,1-Math.pow(.05,dt));
 if(HL.shake>0){cam.tx+=(Math.random()-.5)*HL.shake*4;cam.ty+=(Math.random()-.5)*HL.shake*4;HL.shake=Math.max(0,HL.shake-dt)}}
function bar(id,v,warn){const e=$(id);e.style.width=clamp(v,0,100)+'%';e.style.background=v<warn?'#d0402a':v<warn*2?'#e8b528':'#2fae60'}
function heliDOM(sp){$('speed').innerHTML=Math.round(sp*3.6)+'<small>km/h</small> · '+Math.round(Math.max(0,HL.z))+'<small>m</small>';bar('gFuel',HL.fuel,20);bar('gArm',HL.armor,25);
 $('gMis').textContent='▮'.repeat(HL.mis)+'▯'.repeat(8-HL.mis);$('gCargo').textContent='●'.repeat(HL.cargo.length)+'○'.repeat(HL.cap-HL.cargo.length);$('gScore').textContent=HL.score.toLocaleString('en-IN');$('gRank').textContent=rankOf(HL.score);
 const on=JOBS.filter(j=>j.state==='on');let best=null,bd=1e9;for(const J of on){const d=Math.hypot(J.x-PL.x,J.y-PL.y);if(d<bd){bd=d;best=J}}
 const m=$('mission');let en,mr;if(HL.cargo.length){const p=nearestPad();en='Survivors on board: fly to '+p.n+' · '+Math.round(Math.hypot(p.x-PL.x,p.y-PL.y))+' m';mr='सुरक्षित ठिकाणी न्या'}else if(best){en=jobTitle(best)+' · '+Math.round(bd)+' m';mr=best.kind==='rescue'?'बचाव':best.kind==='chase'?'पाठलाग':'गुन्हा'}else{en='Patrolling. Waiting for dispatch…';mr='गस्त'}
 if(m.dataset.t!==en){m.dataset.t=en;m.innerHTML='';const a=document.createElement('span');a.className='en';a.textContent=en;const b=document.createElement('span');b.className='mr';b.textContent=mr;m.append(a,b)}
 const jl=$('jobs');const html=JOBS.slice(-4).map(J=>{const left=Math.max(0,Math.ceil(J.limit-J.t));const cls=J.kind+(J.state!=='on'?' '+J.state:'');const sub=J.state==='done'?'Complete':J.state==='fail'?'Failed':J.kind==='crime'?`${J.e.filter(e=>e.hp>0).length} suspects · ${fmtT(left)}`:J.kind==='rescue'?`${J.c.filter(c=>c.st==='wait').length} waiting · ${fmtT(left)}`:`Car ${Math.max(0,Math.round(J.car.hp/J.car.max*100))}% · ${fmtT(left)}`;return`<div class="job ${cls}"><b>${esc(J.title)}</b><span>${esc(J.place||'')}</span><i>${sub}</i></div>`}).join('');if(jl.dataset.h!==html){jl.dataset.h=html;jl.innerHTML=html}
 document.body.classList.toggle('hurt',HL.hitT>0);document.body.classList.toggle('lowfuel',HL.fuel<20)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function jobTitle(J){return J.kind==='crime'?J.title+' near '+J.place:J.kind==='rescue'?J.title+' near '+J.place:'Chase the red getaway car'}
function nearestPad(){let b=PADS[0],d=1e9;for(const p of PADS){const e=Math.hypot(p.x-PL.x,p.y-PL.y);if(e<d){d=e;b=p}}return b}
function jobPos(J){return J.kind==='chase'?[J.car.x,J.car.y]:[J.x,J.y]}
function gameOver(){rotorSound(false,0);const o=$('over');$('oWhy').textContent=HL.dead||'Mission over';$('oStats').innerHTML=[`Score <b>${HL.score.toLocaleString('en-IN')}</b> · ${rankOf(HL.score)}`,`Jobs completed: ${HL.done}`,`People rescued: ${HL.saved}`,`Suspects stopped: ${HL.arrests}`,`Flight time: ${fmtT(HL.t)}`].map(s=>`<div>${s}</div>`).join('');let best=0;try{best=+localStorage.getItem('mpaw-best')||0;if(HL.score>best)localStorage.setItem('mpaw-best',HL.score)}catch(e){}$('oBest').textContent=HL.score>best?'New personal best!':best?'Best: '+best.toLocaleString('en-IN'):'';o.classList.add('open')}

// ---------- world drawing ----------
function heliFaces(x,y,z,h){const U=[Math.cos(h),Math.sin(h)],N=[-U[1],U[0]],o=[x,y];const B=(u0,u1,n0,n1,z0,z1,c,op)=>boxF(o,U,N,u0*HS,u1*HS,n0*HS,n1*HS,z+z0*HS,z+z1*HS,c,op);const p=HL.pitch,r=HL.roll;
 const f=[...B(-1.7,1.5,-.85,.85,.35,1.75,'#f4f3ee',{top:'#1d4f9c'}),...B(-1.7,1.5,-.87,.87,.75,1.0,'#1d4f9c'),...B(1.5,2.5,-.62,.62,.45,1.45,'#20354f'),...B(-5.4,-1.7,-.2,.2,1.05,1.45,'#f4f3ee'),...B(-5.6,-4.9,-.08,.08,1.05,2.6,'#1d4f9c'),...B(-.4,.4,-.3,.3,1.75,2.05,'#3a3f46')];
 if(HL.z>1.6||true)for(const s of[-1,1]){f.push(...B(-1.5,1.7,s*.95,s*1.08,0,.12,'#2a2d31'));f.push(...B(-.9,-.75,s*.8,s*1.0,.1,.4,'#2a2d31'),...B(.9,1.05,s*.8,s*1.0,.1,.4,'#2a2d31'))}
 return f}
function poly(pts,fill,stroke,lw){ctx.beginPath();pts.forEach((s,i)=>i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke()}}
function gcircle(x,y,r,z){const a=[];for(let i=0;i<24;i++){const t=i/24*6.283;a.push(P(x+Math.cos(t)*r,y+Math.sin(t)*r,z||.1))}return a}
function drawPad(p){const K=KZ;poly(gcircle(p.x,p.y,12),C([70,74,80]),'#fff',Math.max(1,K*.3));poly(gcircle(p.x,p.y,10),null,p.col,Math.max(1.5,K*.45));
 const t=(u,n)=>P(p.x+u*1.7,p.y+n*1.7,.12);ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1.5,K*.6);ctx.lineCap='butt';ctx.beginPath();if(p.k==='hosp'){ctx.strokeStyle='#e33';const a=t(-3,0),b=t(3,0),c=t(0,-3),d=t(0,3);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.moveTo(c[0],c[1]);ctx.lineTo(d[0],d[1])}else{for(const[a,b]of[[[-2,-3],[-2,3]],[[2,-3],[2,3]],[[-2,0],[2,0]]]){const s=t(...a),e=t(...b);ctx.moveTo(s[0],s[1]);ctx.lineTo(e[0],e[1])}}ctx.stroke();
 if(K>1.5){const s=P(p.x,p.y,16);metroSign(s[0],s[1],p.k==='base'?'Air Wing base':p.k==='hosp'?'Hospital':'Relief camp',p.k==='base'?'refuel · repair · rearm':'drop survivors here',p.col)}}
function drawShadow(){const sx=PL.x+HL.z*.35,sy=PL.y+HL.z*.45;const a=clamp(.42-HL.z*.008,.12,.42);poly(gcircle(sx,sy,5.2*HS,.08),`rgba(20,20,30,${a*.4})`);const U=[Math.cos(PL.h),Math.sin(PL.h)],N=[-U[1],U[0]];const q=(u,n)=>P(sx+(U[0]*u+N[0]*n)*HS,sy+(U[1]*u+N[1]*n)*HS,.09);poly([q(2.4,-.7),q(2.4,.7),q(-1.7,.85),q(-5.5,.2),q(-5.5,-.2),q(-1.7,-.85)],`rgba(20,20,30,${a})`)}
function drawThug(e){const s=P(e.x,e.y,0);if(s.b)return;groundRing(e.x,e.y,1.6,'rgba(230,40,30,.85)',2);const k0=KZ;KZ*=1.8;drawPerson(e.x,e.y,e.hit>0?'#ffffff':'#2b2b2b',e.k,'#333',false);const K=KZ;ctx.fillStyle='#c0392b';ctx.fillRect(s[0]-K*.35,s[1]-K*1.55*ce,K*.7,K*.18);
 if(e.mf>0){const m=P(e.x+Math.cos(e.face)*1,e.y+Math.sin(e.face)*1,2.2);ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.arc(m[0],m[1],Math.max(2,K*.4),0,7);ctx.fill()}KZ=k0}
function drawCiv(c){const s=P(c.x,c.y,0);if(s.b)return;const k0=KZ;KZ*=1.8;drawPerson(c.x,c.y,c.col,c.k,'#2f6fa8',false);const K=KZ,h=1.7*K*ce;const wv=Math.sin(performance.now()/150+c.k*9);if(c.st==='wait'){ctx.strokeStyle=C([150,104,72]);ctx.lineWidth=Math.max(1,K*.18);ctx.beginPath();ctx.moveTo(s[0]+K*.2,s[1]-h*.75);ctx.lineTo(s[0]+K*(.5+wv*.25),s[1]-h*1.25);ctx.stroke()}KZ=k0}
function drawPick(p){const z=.6+Math.sin(p.t*3)*.25,K=KZ;const U=[1,0],N=[0,1];const col=p.k==='fuel'?'#c0392b':p.k==='ammo'?'#6b7a3a':'#e8e8e8';const u=meshUnit(boxF([p.x,p.y],U,N,-.6,.6,-.6,.6,z,z+1.1,col,{top:p.k==='repair'?'#d0302a':undefined}),p.x,p.y,0,{thin:true});drawMesh(u);
 ctx.globalCompositeOperation='lighter';groundRing(p.x,p.y,2.2+Math.sin(p.t*4)*.3,p.k==='fuel'?'rgba(255,90,60,.9)':p.k==='ammo'?'rgba(200,230,90,.9)':'rgba(120,220,255,.9)',2);ctx.globalCompositeOperation='source-over';
 if(K>2.2){const s=P(p.x,p.y,3);ctx.font='600 11px Mukta,sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=3;const l=p.k==='fuel'?'FUEL':p.k==='ammo'?'MISSILES':'REPAIR';ctx.strokeText(l,s[0],s[1]);ctx.fillText(l,s[0],s[1])}}
const _pedsDraw=pedsDraw;
pedsDraw=function(list){_pedsDraw(list);if(!state.play)return;
 for(const p of PADS)list.push([depth(p.x,p.y,0)+40,{x:p.x,y:p.y,draw(){drawPad(p)}}]);
 list.push([depth(PL.x+HL.z*.35,PL.y+HL.z*.45,0)+2,{draw:drawShadow}]);
 for(const w of WRECK){const U=[Math.cos(w.h),Math.sin(w.h)],N=[-U[1],U[0]];const f=w.kind==='van'?[...boxF([w.x,w.y],U,N,-2.3,2.3,-1,1,0,1.9,'#2a2522')]:carF([w.x,w.y],U,N,'#2a2522','#1e1a18',false);list.push([depth(w.x,w.y,0),meshUnit(f,w.x,w.y,0,{thin:true})])}
 for(const e of ENEM){if(e.hp<=0)continue;if(e.kind==='van'){const U=[Math.cos(e.h),Math.sin(e.h)],N=[-U[1],U[0]];const col=e.hit>0?'#ffffff':'#4a4f57';const f=[...boxF([e.x,e.y],U,N,-2.3,2.3,-1,1,.3,2.1,col,{top:'#2d3138'}),...boxF([e.x,e.y],U,N,1.4,2.4,-.95,.95,.3,1.5,'#22262b')];list.push([depth(e.x,e.y,0),meshUnit(f,e.x,e.y,0,{thin:true})])}else list.push([depth(e.x,e.y,0),{x:e.x,y:e.y,draw(){drawThug(e)}}])}
 for(const c of CIVS){if(c.st!=='wait'&&c.st!=='safe')continue;list.push([depth(c.x,c.y,0),{x:c.x,y:c.y,draw(){drawCiv(c)}}])}
 for(const v of CARS){if(v.gone||v.hp<=0)continue;const f=vehMesh(v);if(v.hit>0)for(const q of f){q.base=[255,255,255]}list.push([depth(v.x,v.y,0),meshUnit(f,v.x,v.y,0,{thin:true})])}
 };
playerMesh=function(){return[]};
const JCOL={crime:'255,70,60',rescue:'0,190,210',chase:'255,180,20'};
function drawFX(now){
 // fx under heli
 for(const f of FX){if(f.t<0)continue;const s=P(f.x,f.y,f.z);if(s.b)continue;const k=f.t/f.life,K=KZ;
  if(f.k==='smoke'||f.k==='trail'){const r=f.r*K;ctx.fillStyle=f.dark?`rgba(${40-20*k|0},${38-20*k|0},${36-20*k|0},${.55*(1-k)})`:f.grey?`rgba(120,120,120,${.35*(1-k)})`:`rgba(235,235,230,${.6*(1-k)})`;ctx.beginPath();ctx.arc(s[0],s[1],r,0,7);ctx.fill()}
  else if(f.k==='boom'){const r=f.r*K*(.6+k*1.1),a=Math.min(1,(1-k)*1.8);const g=ctx.createRadialGradient(s[0],s[1],0,s[0],s[1],r);g.addColorStop(0,`rgba(255,255,230,${a})`);g.addColorStop(.35,`rgba(255,205,80,${a})`);g.addColorStop(.75,`rgba(235,90,20,${a*.85})`);g.addColorStop(1,'rgba(140,25,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s[0],s[1],r,0,7);ctx.fill()}
  else if(f.k==='flash'){const R=f.r*K*2.6;ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(s[0],s[1],0,s[0],s[1],R);g.addColorStop(0,`rgba(255,255,240,${1-k})`);g.addColorStop(.35,`rgba(255,230,160,${.7*(1-k)})`);g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s[0],s[1],R,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
  else if(f.k==='ring'){groundRing(f.x,f.y,f.r*(.3+k*2.2),`rgba(255,225,170,${.9*(1-k)})`,Math.max(2,K*.6*(1-k)))}
  else if(f.k==='fire'||f.k==='pop'){const R=f.r*K*(.9+k*.9),a=Math.min(1,(1-k)*1.6);const g=ctx.createRadialGradient(s[0],s[1],0,s[0],s[1],R);g.addColorStop(0,`rgba(255,252,215,${a})`);g.addColorStop(.3,`rgba(255,200,70,${a})`);g.addColorStop(.7,`rgba(238,95,25,${a*.9})`);g.addColorStop(1,'rgba(150,30,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s[0],s[1],R,0,7);ctx.fill()}
  else if(f.k==='spk'){const e=P(f.x-f.vx*.03,f.y-f.vy*.03,f.z-f.vz*.03);ctx.strokeStyle=`rgba(255,${200+55*(1-k)|0},120,${1-k})`;ctx.lineWidth=Math.max(1.5,K*.22);ctx.beginPath();ctx.moveTo(s[0],s[1]);ctx.lineTo(e[0],e[1]);ctx.stroke()}
  else if(f.k==='deb'){ctx.fillStyle='#2a2522';const q=Math.max(3,K*.5);ctx.fillRect(s[0]-q/2,s[1]-q/2,q,q)}
  else if(f.k==='spark'){ctx.fillStyle=`rgba(255,230,120,${1-k})`;ctx.beginPath();ctx.arc(s[0],s[1],Math.max(1.5,KZ*.35),0,7);ctx.fill()}
  else if(f.k==='dust'||f.k==='puff'){ctx.fillStyle=`rgba(200,185,160,${.6*(1-k)})`;ctx.beginPath();ctx.arc(s[0],s[1],KZ*(.5+k*1.2),0,7);ctx.fill()}}
 for(const w of WRECK)if(w.t<40){const s=P(w.x,w.y,1.4);const fl=.6+.4*Math.sin(now/70+w.x);ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,${120+60*fl|0},30,${.7*fl})`;ctx.beginPath();ctx.ellipse(s[0],s[1],KZ*.9,KZ*1.4*fl,0,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}
}
function drawShots(now){
 // tracers
 ctx.lineCap='round';{const pth=new Path2D();for(const b of BUL){const a=P(b.x,b.y,b.z),c=P(b.x-b.vx*.05,b.y-b.vy*.05,b.z-b.vz*.05);pth.moveTo(a[0],a[1]);pth.lineTo(c[0],c[1])}ctx.globalCompositeOperation='lighter';ctx.lineWidth=Math.max(6,KZ*1.1);ctx.strokeStyle='rgba(255,150,40,.45)';ctx.stroke(pth);ctx.globalCompositeOperation='source-over';ctx.lineWidth=Math.max(3,KZ*.45);ctx.strokeStyle='rgba(255,245,190,1)';ctx.stroke(pth)}
 ctx.lineWidth=Math.max(2.5,KZ*.35);ctx.strokeStyle='rgba(255,60,40,.95)';ctx.beginPath();for(const b of EBUL){const a=P(b.x,b.y,b.z),c=P(b.x-b.vx*.04,b.y-b.vy*.04,b.z-b.vz*.04);ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1])}ctx.stroke();
 for(const m of MIS){const a=P(m.x,m.y,m.z),c=P(m.x-m.vx*.03,m.y-m.vy*.03,m.z-m.vz*.03);ctx.strokeStyle='#f4f4f4';ctx.lineWidth=Math.max(2,KZ*.3);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1]);ctx.stroke();ctx.fillStyle='#ffb040';ctx.beginPath();ctx.arc(c[0],c[1],Math.max(1.5,KZ*.3),0,7);ctx.fill()}
 // winch rope
 if(HL.winch>0&&HL.winchT){const c=HL.winchT,k=Math.min(1,HL.winch/1);const top=P(PL.x,PL.y,HL.z+.2*HS),bot=P(c.x,c.y,0);ctx.strokeStyle='rgba(41,243,208,.9)';ctx.lineWidth=1.2;const off=Math.max(2,KZ*.35);ctx.beginPath();ctx.moveTo(top[0]-off,top[1]);ctx.lineTo(bot[0]-off,bot[1]);ctx.moveTo(top[0]+off,top[1]);ctx.lineTo(bot[0]+off,bot[1]);for(let i=1;i<14;i++){const t=i/14;ctx.moveTo(lerp(top[0],bot[0],t)-off,lerp(top[1],bot[1],t));ctx.lineTo(lerp(top[0],bot[0],t)+off,lerp(top[1],bot[1],t))}ctx.stroke();const pp=P(lerp(c.x,PL.x,k),lerp(c.y,PL.y,k),lerp(0,HL.z,k));ctx.fillStyle=c.col||'#ffcc1f';ctx.beginPath();ctx.arc(pp[0],pp[1]-off,Math.max(2.5,KZ*.45),0,7);ctx.fill();ctx.strokeStyle='#0b1014';ctx.lineWidth=1;ctx.stroke()}
}
function drawHeli(now){
 // the helicopter
 const hz=Math.max(0,HL.z);const u=meshUnit(heliFaces(PL.x,PL.y,hz,PL.h),PL.x,PL.y,hz,{thin:true});if(HL.hitT>0)for(const f of u.faces)f.base=[255,120,100];drawMesh(u);
 const RZ=hz+2.1*HS,RR=5.4*HS;ctx.strokeStyle='rgba(30,32,36,.85)';ctx.lineWidth=Math.max(1.5,KZ*.28);ctx.beginPath();for(let i=0;i<2;i++){const a=HL.rot+i*Math.PI;const e1=P(PL.x+Math.cos(a)*RR,PL.y+Math.sin(a)*RR,RZ),e2=P(PL.x-Math.cos(a)*RR,PL.y-Math.sin(a)*RR,RZ);ctx.moveTo(e1[0],e1[1]);ctx.lineTo(e2[0],e2[1])}ctx.stroke();
 poly(gcircle(PL.x,PL.y,RR,RZ),'rgba(40,44,50,.16)','rgba(40,44,50,.35)',1.2);
 {const tx=PL.x-Math.cos(PL.h)*5.4*HS,ty=PL.y-Math.sin(PL.h)*5.4*HS;const N=[-Math.sin(PL.h),Math.cos(PL.h)];const a=HL.rot*2.3;const p1=P(tx+N[0]*.25*HS,ty+N[1]*.25*HS,hz+(1.9+Math.cos(a)*.9)*HS),p2=P(tx+N[0]*.25*HS,ty+N[1]*.25*HS,hz+(1.9-Math.cos(a)*.9)*HS);ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke()}
 if(HL.flash>0){const m=P(PL.x+Math.cos(PL.h)*2.7*HS,PL.y+Math.sin(PL.h)*2.7*HS,hz+.4*HS);ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(m[0],m[1],Math.max(3,KZ*.55),0,7);ctx.fill()}
 // nav lights + call sign
 if(Math.floor(now/500)%2){const l=P(PL.x-Math.sin(PL.h)*.9*HS,PL.y+Math.cos(PL.h)*.9*HS,hz+HS),r=P(PL.x+Math.sin(PL.h)*.9*HS,PL.y-Math.cos(PL.h)*.9*HS,hz+HS);ctx.fillStyle='#ff3b30';ctx.fillRect(l[0]-2.5,l[1]-2.5,5,5);ctx.fillStyle='#34c759';ctx.fillRect(r[0]-2.5,r[1]-2.5,5,5)}
}
function drawAim(now){
 // aim reticle
 {const lk=HL.lock,ax=HL.rawX??PL.x,ay=HL.rawY??PL.y;const s=P(ax,ay,0);if(!s.b){ctx.strokeStyle=lk?'rgba(255,59,92,.95)':'rgba(41,243,208,.95)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(s[0],s[1],13,0,7);ctx.moveTo(s[0]-20,s[1]);ctx.lineTo(s[0]-7,s[1]);ctx.moveTo(s[0]+7,s[1]);ctx.lineTo(s[0]+20,s[1]);ctx.moveTo(s[0],s[1]-20);ctx.lineTo(s[0],s[1]-7);ctx.moveTo(s[0],s[1]+7);ctx.lineTo(s[0],s[1]+20);ctx.stroke()}
  if(lk){const t=P(lk.x,lk.y,1.2);const q=Math.max(16,KZ*2.4)*(1+.4*Math.max(0,1-HL.lockT*4));ctx.save();ctx.translate(t[0],t[1]);ctx.rotate(now/600);ctx.strokeStyle='#ff3b5c';ctx.shadowColor='#ff3b5c';ctx.shadowBlur=8;ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(q,q*.45);ctx.lineTo(q,q);ctx.lineTo(q*.45,q);ctx.stroke()}ctx.restore();ctx.font='600 10px "Chakra Petch",sans-serif';ctx.textAlign='center';ctx.fillStyle='#ff3b5c';ctx.fillText('LOCK',t[0],t[1]-q-6)}
  }
}
drawBeam=function(){};
function offArrow(x,y,col){const a=P(x,y,0),m=46;if(!(a.b||a[0]<m||a[0]>W-m||a[1]<m+40||a[1]>H-m))return;const c=P(PL.x,PL.y,HL.z);const ang=Math.atan2(a[1]-c[1],a[0]-c[0]);const ex=clamp(c[0]+Math.cos(ang)*3000,m,W-m),ey=clamp(c[1]+Math.sin(ang)*3000,m+80,H-m);
 ctx.save();ctx.translate(ex,ey);ctx.rotate(ang);ctx.fillStyle=col;ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(-9,-13);ctx.lineTo(-3,0);ctx.lineTo(-9,13);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 const d=Math.round(Math.hypot(x-PL.x,y-PL.y));ctx.font='600 11px Mukta,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.strokeText(d+' m',ex-Math.cos(ang)*26,ey-Math.sin(ang)*26+4);ctx.fillStyle='#fff';ctx.fillText(d+' m',ex-Math.cos(ang)*26,ey-Math.sin(ang)*26+4)}
drawHUD=function(){const R=Math.min(92,W*(W<700?.16:.18)),cx=24+R,cy=H-24-R,m=R/170;const rot=PL.cm===2?0:(-Math.PI/2+PL.h);ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle='#e9dfca';ctx.fill();ctx.clip();ctx.translate(cx,cy);ctx.rotate(rot);
 const M=(x,y)=>[(x-PL.x)*m,-(y-PL.y)*m];ctx.fillStyle='#e4d7b6';{const a=M(X0,Y1),b=M(X1,Y0);ctx.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1])}
 ctx.fillStyle='#7fb6c9';for(const p of seaPolys){ctx.beginPath();p.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.fill()}
 ctx.strokeStyle='#a39a8e';ctx.lineCap='round';for(const r of drive){ctx.lineWidth=Math.max(1.2,r.w*m);ctx.beginPath();r.pts.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.stroke()}
 const dot=(x,y,col,r,sq)=>{const t=M(x,y);const d=Math.hypot(t[0],t[1]);const tt=d>R-7?[t[0]/d*(R-7),t[1]/d*(R-7)]:t;ctx.fillStyle=col;ctx.beginPath();sq?ctx.rect(tt[0]-r,tt[1]-r,2*r,2*r):ctx.arc(tt[0],tt[1],r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=1.2;ctx.stroke()};
 for(const p of PADS)dot(p.x,p.y,p.col,5,true);for(const p of PICK)dot(p.x,p.y,p.k==='fuel'?'#ff6a4a':p.k==='ammo'?'#b8d060':'#9adcff',3);
 for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);dot(x,y,'rgb('+JCOL[J.kind]+')',6)}
 ctx.restore();ctx.save();ctx.translate(cx,cy);if(PL.cm===2)ctx.rotate(Math.PI/2-PL.h);ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(7,7);ctx.lineTo(0,3);ctx.lineTo(-7,7);ctx.closePath();ctx.fillStyle='#1d4f9c';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
 ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.strokeStyle='#23272c';ctx.lineWidth=3;ctx.stroke()};
updPlayer=heliUpdate;
honk=function(){};
startPlay=function(){MOUSE.on=false;state.play=true;document.body.classList.add('play');tween=null;PL.userZoom=false;resetHeli();PL.cm=0;HL.z=1.2;
 cam.tx=PL.x;cam.ty=PL.y;cam.th=Math.PI/4-PL.h;cam.el=.92;cam.K=fitK()*2.5;
 const ti=$('title');ti.style.opacity=1;setTimeout(()=>ti.style.opacity=0,2600);setTimeout(()=>toast('Lift off and wait for dispatch','W fly · A D turn · Space gun · Shift missile · E winch'),2700)};
stopPlay=function(){state.play=false;rotorSound(false,0);document.body.classList.remove('play','hurt','lowfuel');Object.keys(keys).forEach(k=>keys[k]=false);JOY.on=false;$('over').classList.remove('open');setCam(CAMS[0][1])};
$('exitBtn').onclick=()=>stopPlay();$('oAgain').onclick=()=>{$('over').classList.remove('open');startPlay()};$('oExit').onclick=()=>stopPlay();
{const wb=$('winchBtn');wb.addEventListener('pointerdown',e=>{e.preventDefault();keys.winch=true});for(const ev of['pointerup','pointerleave','pointercancel'])wb.addEventListener(ev,()=>keys.winch=false)}
// ================= end helicopter mode =================
