// ================= tactical HUD (stealth style) =================
const NEON={crime:'#ff3b5c',rescue:'#29f3d0',chase:'#ffb020',drop:'#8dff5a',base:'#5ab4ff',fuel:'#ffd23f',ui:'#29f3d0'};
const HF='"Chakra Petch","Rajdhani",ui-monospace,sans-serif';
function beep(f1,f2){if(!G.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;[f1,f2].forEach((f,i)=>{if(!f)return;const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+i*.12);g.gain.exponentialRampToValueAtTime(.05,t0+i*.12+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+i*.12+.1);o.connect(g).connect(AC.destination);o.start(t0+i*.12);o.stop(t0+i*.12+.12)})}catch(e){}}
toast=function(s,sub){const e=$('toast');e.innerHTML='';const a=document.createElement('b');a.textContent=s;e.append(a);if(sub&&/[a-z]/i.test(sub)){const b=document.createElement('span');b.textContent=sub;e.append(b)}e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1600)};
function alertTask(kind,label,title,sub){const e=$('alert');e.style.setProperty('--c',NEON[kind]||NEON.ui);$('alK').textContent=label;$('alT').textContent=title;$('alS').textContent=sub||'';e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(alertTask.t);alertTask.t=setTimeout(()=>e.classList.remove('on'),3200);
 if(label.startsWith('NEW'))beep(880,1320);else if(label.includes('COMPLETE'))beep(660,990);else beep(330,220)}
const KLAB={crime:'CRIME',rescue:'RESCUE',chase:'PURSUIT'};
radio=function(){};
const _newJob=newJob;newJob=function(){const n=JOBS.length;_newJob();if(JOBS.length>n){const J=JOBS[JOBS.length-1];const sub=J.kind==='crime'?J.e.length+' armed suspects · neutralise them':J.kind==='rescue'?J.c.length+' survivors · slow down over them to rescue':'Red sedan · stop it before it escapes';alertTask(J.kind,'NEW TASK · '+KLAB[J.kind],J.kind==='chase'?'Getaway car near '+J.place:J.title+' · '+J.place,sub)}};
finishJob=(f=>function(J,ok,msg,mr){const was=J.state;f(J,ok,msg,mr);if(was!=='on')return;$('toast').classList.remove('on');alertTask(ok?'drop':J.kind==='crime'?'crime':'chase',ok?'TASK COMPLETE':'TASK FAILED',J.kind==='chase'?'Getaway car':J.title,(msg||'').replace(/^.*?(\+\d+)$/,'$1 points').replace(J.title+': ',''))})(finishJob);
const _crash=crash;crash=function(why){const d=HL.dead;_crash(why);if(!d)alertTask('crime','MAYDAY',why.toUpperCase(),'Helicopter going down')};
function jInfo(J){const d=Math.round(Math.hypot(...jobPos(J).map((v,i)=>v-(i?PL.y:PL.x))));const left=fmtT(Math.max(0,J.limit-J.t));
 if(J.kind==='crime')return{tag:'CRIME',col:NEON.crime,title:J.title,place:J.place,sub:`${J.e.filter(e=>e.hp>0).length} suspects · ${d} m · ${left}`,d,left};
 if(J.kind==='rescue')return{tag:'RESCUE',col:NEON.rescue,title:J.title,place:J.place,sub:`${J.c.filter(c=>c.st==='wait').length} survivors · ${d} m · ${left}`,d,left};
 return{tag:'PURSUIT',col:NEON.chase,title:'Getaway car',place:nearName(J.car.x,J.car.y),sub:`target ${Math.max(0,Math.round(J.car.hp/J.car.max*100))}% · ${d} m · ${left}`,d,left}}
function tracked(){if(HL.cargo.length)return null;let best=null,bd=1e9;for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);const d=Math.hypot(x-PL.x,y-PL.y);if(d<bd){bd=d;best=J}}return best}
function line(id,v){const e=$(id);e.style.width=clamp(v,0,100)+'%';e.style.background=v<22?'#ff3b5c':v<45?'#ffb020':NEON.ui;e.style.boxShadow='0 0 6px '+e.style.background}
heliDOM=function(sp){line('gFuel',HL.fuel);line('gArm',HL.armor);$('vFuel').textContent=Math.round(HL.fuel);$('vArm').textContent=Math.round(HL.armor);
 $('gMis').innerHTML='<i></i>'.repeat(HL.mis)+'<u></u>'.repeat(8-HL.mis);$('gCargo').innerHTML='<i></i>'.repeat(HL.cargo.length)+'<u></u>'.repeat(HL.cap-HL.cargo.length);
 $('speed').textContent=String(Math.round(sp*3.6)).padStart(3,'0')+' KM/H · ALT '+String(Math.round(Math.max(0,HL.z))).padStart(2,'0')+' M';
 $('gScore').textContent=HL.score.toLocaleString('en-IN');$('gRank').textContent=rankOf(HL.score).toUpperCase();
 const o=$('obj');let tag,col,t,s;const J=tracked();
 if(HL.cargo.length){const p=nearestPad();tag='DROP-OFF';col=NEON.drop;t=p.n;s=`${HL.cargo.length} on board · ${Math.round(Math.hypot(p.x-PL.x,p.y-PL.y))} m · hover slowly over the pad`}
 else if(J){const i=jInfo(J);tag=i.tag;col=i.col;t=i.title+' · '+i.place;s=i.sub}
 else{tag='PATROL';col=NEON.ui;t='Awaiting dispatch';s=HL.fuel<40?'Low fuel · fly over a yellow fuel point':'Fly the city'}
 const key=tag+t+s;if(o.dataset.k!==key){o.dataset.k=key;o.style.setProperty('--c',col);$('objTag').textContent=tag;$('objT').textContent=t;$('objS').textContent=s}
 const on=JOBS.filter(j=>j.state==='on'&&j!==J);const html=on.map(j=>{const i=jInfo(j);return`<div class="jr" style="--c:${i.col}"><b>${i.tag}</b><span>${esc(i.title)}</span><i>${i.d} m · ${i.left}</i></div>`}).join('');const jl=$('jobs');if(jl.dataset.h!==html){jl.dataset.h=html;jl.innerHTML=html}
 document.body.classList.toggle('hurt',HL.hitT>0);document.body.classList.toggle('lowfuel',HL.fuel<20);document.body.classList.toggle('lowarm',HL.armor<25)};
// ---------- in-world mission frames ----------
function hudLabel(x,y,lines,col,big){ctx.save();ctx.textBaseline='alphabetic';ctx.textAlign='left';const fs=[big?10:9.5,big?13.5:11.5,10.5];let w=0;lines.forEach((l,i)=>{ctx.font=`${i===1?600:500} ${fs[i]}px ${HF}`;w=Math.max(w,ctx.measureText(l).width+(i===0?l.length*1.2:0))});const pad=8,YS=lines.length===1?[14]:[13,29,43],h=lines.length===1?20:50;let bx=Math.round(x+14),by=Math.round(y-h);bx=clamp(bx,8,W-w-pad*2-8);by=clamp(by,86,H-h-8);
 ctx.strokeStyle=col;ctx.lineWidth=1;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(bx,by+h);ctx.stroke();ctx.globalAlpha=1;
 ctx.fillStyle='rgba(5,9,13,.74)';ctx.fillRect(bx,by,w+pad*2,h);ctx.fillStyle=col;ctx.fillRect(bx,by,2,h);ctx.fillRect(bx,by+h-1,w+pad*2,1);
 lines.forEach((l,i)=>{ctx.font=`${i===1?600:500} ${fs[i]}px ${HF}`;ctx.fillStyle=i===0?col:i===1?'#eafffb':'rgba(200,230,226,.8)';if(i===0)ctx.letterSpacing='1.2px';ctx.fillText(l,bx+pad,by+YS[i]);if(i===0)ctx.letterSpacing='0px'});ctx.restore()}
function frameZone(x,y,R,col,now,lines,big){ctx.save();ctx.lineCap='square';ctx.shadowColor=col;ctx.shadowBlur=10;ctx.strokeStyle=col;ctx.lineWidth=big?2.4:1.6;const c=[[x-R,y-R],[x+R,y-R],[x+R,y+R],[x-R,y+R]];const pul=1+.06*Math.sin(now/260);
 for(let i=0;i<4;i++){const p=c[i],a=c[(i+3)%4],b=c[(i+1)%4];const q=(u,v)=>P(x+(lerp(p[0],u[0],v)-x)*pul,y+(lerp(p[1],u[1],v)-y)*pul,.15);const p0=q(p,0),pa=q(a,.28),pb=q(b,.28);ctx.beginPath();ctx.moveTo(pa[0],pa[1]);ctx.lineTo(p0[0],p0[1]);ctx.lineTo(pb[0],pb[1]);ctx.stroke()}
 ctx.shadowBlur=0;ctx.lineWidth=1;ctx.globalAlpha=.55;ctx.setLineDash([5,7]);ctx.lineDashOffset=-now/45;ctx.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283;const s=P(x+Math.cos(a)*R*.72,y+Math.sin(a)*R*.72,.12);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])}ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
 // soft fill
 ctx.fillStyle=col;ctx.globalAlpha=.06;ctx.beginPath();c.forEach((p,i)=>{const s=P(p[0],p[1],.1);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.closePath();ctx.fill();ctx.globalAlpha=1;ctx.restore();
 if(lines){const top=P(x,y,0);hudLabel(top[0]+R*KZ*.5,top[1]-R*KZ*.55-18,lines,col,big)}}
drawPad=function(p){const K=KZ;const col=p.k==='base'?NEON.base:p.k==='fuel'?NEON.fuel:NEON.drop;poly(gcircle(p.x,p.y,12),'rgba(10,16,22,.55)',null);ctx.save();ctx.shadowColor=col;ctx.shadowBlur=8;poly(gcircle(p.x,p.y,10.5),null,col,1.6);ctx.restore();
 const t=(u,n)=>P(p.x+u*1.7,p.y+n*1.7,.12);ctx.strokeStyle=col;ctx.lineWidth=Math.max(1.5,K*.4);ctx.beginPath();if(p.k==='fuel'){const a=t(0,3.2),b=t(2.2,-.6),c=t(0,-3),d=t(-2.2,-.6);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}else if(p.k==='hosp'){const a=t(-3,0),b=t(3,0),c=t(0,-3),d=t(0,3);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.moveTo(c[0],c[1]);ctx.lineTo(d[0],d[1])}else{for(const[a,b]of[[[-2,-3],[-2,3]],[[2,-3],[2,3]],[[-2,0],[2,0]]]){const s=t(...a),e=t(...b);ctx.moveTo(s[0],s[1]);ctx.lineTo(e[0],e[1])}}ctx.stroke()};
drawBeam=function(now){if(!state.play)return;
 // fx under the overlays
 drawFX(now);
 // tracers, missiles, rope
 drawShots(now);
 // mission frames
 const T=tracked();
 for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);const i=jInfo(J);const big=J===T;frameZone(x,y,J.kind==='chase'?5.5:J.kind==='rescue'?9:13,i.col,now,big?[i.tag,i.title+' · '+i.place,i.sub]:[i.tag+' · '+i.d+' m'],big)}
 if(HL.cargo.length){const p=nearestPad();frameZone(p.x,p.y,13,NEON.drop,now,['DROP-OFF',p.n,`${HL.cargo.length} on board · hover over the pad`],true)}
 if(HL.fuel<45){const f=nearestFuel();frameZone(f.x,f.y,13,NEON.fuel,now,['REFUEL',f.n,'fly over it, no landing needed'],HL.fuel<25)}else if(HL.armor<40||HL.mis<3)frameZone(BASE.x,BASE.y,13,NEON.base,now,['BASE','Air Wing · Shivaji Park','repair · rearm · refuel'],false);
 for(const p of PICK)drawAirDrop(p,now);
 for(const c of CIVS)if(c.st==='wait')groundRing(c.x,c.y,1.4,'rgba(41,243,208,.95)',1.5);
 drawHeli(now);drawAim(now);
 for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);offArrow(x,y,jInfo(J).col,J===T)}
 if(HL.cargo.length){const p=nearestPad();offArrow(p.x,p.y,NEON.drop,true)}if(HL.fuel<35){const f=nearestFuel();offArrow(f.x,f.y,NEON.fuel,true)}
 if(HL.flashScr>0){ctx.fillStyle=`rgba(255,235,200,${HL.flashScr*.8})`;ctx.fillRect(0,0,W,H)}};
offArrow=function(x,y,col,big){const a=P(x,y,0),m=40;if(!(a.b||a[0]<m||a[0]>W-m||a[1]<m+50||a[1]>H-m))return;const c=P(PL.x,PL.y,HL.z);const ang=Math.atan2(a[1]-c[1],a[0]-c[0]);let ex=clamp(c[0]+Math.cos(ang)*3000,m,W-m),ey=clamp(c[1]+Math.sin(ang)*3000,m+60,H-m);const MS=Math.min(176,W*(W<700?.34:.16));if(ex<16+MS+30&&ey>H-16-MS-30)ey=H-16-MS-34;
 ctx.save();ctx.translate(ex,ey);ctx.rotate(ang);ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=8;ctx.lineWidth=big?2.4:1.6;ctx.beginPath();ctx.moveTo(-6,-9);ctx.lineTo(6,0);ctx.lineTo(-6,9);ctx.moveTo(-14,-9);ctx.lineTo(-2,0);ctx.lineTo(-14,9);ctx.stroke();ctx.restore();
 const d=Math.round(Math.hypot(x-PL.x,y-PL.y))+' m';ctx.font=`600 11px ${HF}`;const w=ctx.measureText(d).width+10;const tx=ex-Math.cos(ang)*30,ty=ey-Math.sin(ang)*22;ctx.fillStyle='rgba(5,9,13,.74)';ctx.fillRect(tx-w/2,ty-8,w,16);ctx.fillStyle=col;ctx.fillRect(tx-w/2,ty+7,w,1);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(d,tx,ty)};
drawHUD=function(){const S=Math.min(176,W*(W<700?.34:.16)),x0=16,y0=H-16-S,cx=x0+S/2,cy=y0+S/2,m=S/320;const rot=PL.cm===2?0:(-Math.PI/2+PL.h);
 ctx.save();ctx.beginPath();ctx.rect(x0,y0,S,S);ctx.fillStyle='rgba(5,9,13,.72)';ctx.fill();ctx.clip();ctx.translate(cx,cy);ctx.rotate(rot);
 const M=(x,y)=>[(x-PL.x)*m,-(y-PL.y)*m];
 ctx.fillStyle='rgba(30,110,120,.35)';for(const p of seaPolys){ctx.beginPath();p.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.fill()}
 ctx.strokeStyle='rgba(41,243,208,.28)';ctx.lineCap='round';ctx.lineWidth=1;ctx.beginPath();for(const r of drive){r.pts.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])})}ctx.stroke();
 const t=performance.now();const R=S*.7;
 const dot=(x,y,col,r,sq,pulse)=>{const p=M(x,y);const d=Math.hypot(p[0],p[1]);const tt=d>R?[p[0]/d*R,p[1]/d*R]:p;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=6;ctx.beginPath();sq?ctx.rect(tt[0]-r,tt[1]-r,2*r,2*r):ctx.arc(tt[0],tt[1],r,0,7);ctx.fill();ctx.shadowBlur=0;if(pulse){ctx.strokeStyle=col;ctx.globalAlpha=1-(t/900%1);ctx.beginPath();ctx.arc(tt[0],tt[1],r+(t/900%1)*10,0,7);ctx.stroke();ctx.globalAlpha=1}};
 for(const p of PADS)dot(p.x,p.y,p.k==='base'?NEON.base:p.k==='fuel'?NEON.fuel:NEON.drop,3.2,true);for(const p of PICK)dot(p.x,p.y,p.k==='fuel'?NEON.fuel:'rgba(220,240,240,.85)',2);
 const T=tracked();for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);dot(x,y,jInfo(J).col,J===T?4.5:3.5,false,J===T)}
 // sweep
 ctx.rotate(-rot);const sw=(t/1600)%(Math.PI*2);const g=ctx.createConicGradient?ctx.createConicGradient(sw,0,0):null;if(g){g.addColorStop(0,'rgba(41,243,208,.18)');g.addColorStop(.12,'rgba(41,243,208,0)');g.addColorStop(1,'rgba(41,243,208,0)');ctx.fillStyle=g;ctx.fillRect(-S,-S,2*S,2*S)}
 ctx.restore();
 ctx.save();ctx.translate(cx,cy);if(PL.cm===2)ctx.rotate(Math.PI/2-PL.h);ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(5.5,6);ctx.lineTo(0,3);ctx.lineTo(-5.5,6);ctx.closePath();ctx.fillStyle='#eafffb';ctx.shadowColor=NEON.ui;ctx.shadowBlur=8;ctx.fill();ctx.restore();
 ctx.strokeStyle='rgba(41,243,208,.55)';ctx.lineWidth=1;ctx.strokeRect(x0+.5,y0+.5,S-1,S-1);ctx.fillStyle=NEON.ui;for(const[a,b]of[[x0,y0],[x0+S,y0],[x0,y0+S],[x0+S,y0+S]]){ctx.fillRect(a-1.5,b-1.5,3,3)}
 ctx.font=`500 9.5px ${HF}`;ctx.fillStyle='rgba(41,243,208,.85)';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('TAC MAP',x0+6,y0+5)};
function nearestFuel(){let b=BASE,d=1e9;for(const p of PADS){if(p.k!=='fuel'&&p.k!=='base')continue;const e=Math.hypot(p.x-PL.x,p.y-PL.y);if(e<d){d=e;b=p}}return b}
function drawAirDrop(p,now){const col=p.k==='fuel'?NEON.fuel:p.k==='ammo'?'#c8ff5a':'#7fd6ff';const z=p.z;const sh=P(p.x,p.y,.1);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(sh[0],sh[1],KZ*1.2,KZ*.6,0,0,7);ctx.fill();
 const U=[1,0],N=[0,1];const u=meshUnit(boxF([p.x,p.y],U,N,-.9,.9,-.9,.9,z,z+1.8,p.k==='fuel'?'#c0392b':p.k==='ammo'?'#5d6b33':'#e8e8e8',{top:p.k==='repair'?'#d0302a':undefined}),p.x,p.y,z,{thin:true});drawMesh(u);
 const c=P(p.x,p.y,z+.9);if(z>FLY+1){const top=P(p.x,p.y,z+6);const R=Math.max(10,KZ*2.6);ctx.fillStyle='rgba(235,240,240,.85)';ctx.beginPath();ctx.ellipse(top[0],top[1],R,R*.45,0,Math.PI,0);ctx.fill();ctx.strokeStyle='rgba(30,40,45,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(top[0]-R,top[1]);ctx.lineTo(c[0],c[1]);ctx.moveTo(top[0]+R,top[1]);ctx.lineTo(c[0],c[1]);ctx.stroke()}
 ctx.save();ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.lineWidth=1.5;const r=Math.max(12,KZ*2.4)*(1+.08*Math.sin(now/200));ctx.beginPath();ctx.arc(c[0],c[1],r,0,7);ctx.stroke();ctx.restore();
 if(KZ>2){ctx.font=`600 10px ${HF}`;ctx.textAlign='center';ctx.fillStyle=col;ctx.fillText(p.k==='fuel'?'FUEL':p.k==='ammo'?'MISSILES':'ARMOUR',c[0],c[1]-r-5)}}
// split old drawBeam pieces into helpers (reuse the earlier drawing code via the previous function)
