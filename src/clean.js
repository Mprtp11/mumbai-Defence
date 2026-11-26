// ================= clean HUD (reference: modern military sim) =================
Object.assign(NEON,{crime:'#e5484d',rescue:'#3fb950',chase:'#e8a317',drop:'#4ea1ff',base:'#4ea1ff',fuel:'#f2c94c',ui:'#e8ecec'});
const CF='"Barlow","Barlow Condensed","Segoe UI",system-ui,sans-serif',CFC='"Barlow Condensed","Barlow",system-ui,sans-serif';
const pad3=n=>String(Math.max(0,Math.round(n))).padStart(3,'0');
// ---- event feed (top right), replaces toasts ----
function feed(label,val,col){const f=$('feed');const d=document.createElement('div');d.className='fl';const a=document.createElement('span');a.textContent=label.toUpperCase();d.append(a);if(val){const b=document.createElement('b');b.textContent=val;if(col)b.style.color=col;d.append(b)}f.prepend(d);while(f.children.length>5)f.lastChild.remove();setTimeout(()=>d.classList.add('out'),3600);setTimeout(()=>d.remove(),4200)}
toast=function(s,sub){const m=String(s).match(/^(.*?)\s*([+−-]\s?\d+)\s*!?$/);if(m)feed(m[1],m[2].replace(/\s/g,'')+(/fuel|armour|armor|missile/i.test(m[1])?'':' PTS'));else feed(s)};
const _hurt=hurt;hurt=function(e,d){const was=e.hp>0;_hurt(e,d);if(was&&e.hp<=0)feed(e.kind==='van'?'Vehicle destroyed':'Suspect neutralised',e.kind==='van'?'+120':'+30')};
alertTask=function(kind,label,title,sub){const e=$('alert');e.style.setProperty('--c',NEON[kind]||'#e8ecec');$('alK').textContent=label;$('alT').textContent=title;$('alS').textContent=sub||'';e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(alertTask.t);alertTask.t=setTimeout(()=>e.classList.remove('on'),3400);
 if(label.startsWith('NEW'))beep(880,1320);else if(label.includes('COMPLETE'))beep(660,990);else beep(330,220)};
// ---- DOM HUD ----
heliDOM=function(sp){
 const fv=$('vFuel'),av=$('vArm');fv.textContent=pad3(HL.fuel)+'%';av.textContent=pad3(HL.armor)+'%';fv.parentNode.classList.toggle('low',HL.fuel<22);av.parentNode.classList.toggle('low',HL.armor<25);
 $('vMis').textContent=HL.mis+'/8';$('vCab').textContent=HL.cargo.length+'/'+HL.cap;$('vSpd').textContent=pad3(sp*3.6)+' KM/H  ·  ALT '+pad3(HL.z)+' M';
 $('gScore').textContent=HL.score.toLocaleString('en-IN');$('nDone').textContent=pad3(HL.done);$('nSaved').textContent=pad3(HL.saved);$('nArr').textContent=pad3(HL.arrests);$('gRank').textContent=rankOf(HL.score).toUpperCase();
 const J=tracked();let tag,col,t,s;
 if(HL.cargo.length){const p=nearestPad();tag='DROP-OFF';col=NEON.drop;t=p.n;s=`${HL.cargo.length} on board · hover over the pad`}
 else if(J){const i=jInfo(J);tag=i.tag;col=NEON[J.kind];t=i.title+' · '+i.place;s=i.sub}
 else if(HL.fuel<40){const f=nearestFuel();tag='REFUEL';col=NEON.fuel;t=f.n;s='Fly over the fuel point'}
 else{tag='PATROL';col='#9aa5a6';t='Awaiting dispatch';s=''}
 const o=$('obj'),key=tag+t+s;if(o.dataset.k!==key){o.dataset.k=key;o.style.setProperty('--c',col);$('objTag').textContent=tag;$('objT').textContent=t;$('objS').textContent=s}
 const on=JOBS.filter(j=>j.state==='on');$('tCount').textContent=on.length?String(on.length):'';
 const html=on.map(j=>{const i=jInfo(j);return`<div class="tr${j===J?' cur':''}"><span>${esc(j.kind==='chase'?'Getaway car':j.title)}</span><b style="--c:${NEON[j.kind]}">${i.d} m</b></div>`}).join('')||'<div class="tr none"><span>No active tasks</span></div>';const jl=$('jobs');if(jl.dataset.h!==html){jl.dataset.h=html;jl.innerHTML=html}
 // progress ring: rescue / refuel / drop-off
 let pk=null,pv=0,pl='',pc='#fff';const pad=PADS.find(p=>Math.hypot(p.x-PL.x,p.y-PL.y)<16);
 if(HL.winch>0&&HL.winchT){pk='+';pv=HL.winch/1;pl=`RESCUING  ${HL.cargo.length+1}/${HL.winchT.job.c.length}`;pc=NEON.rescue}
 else if(pad&&HL.cargo.length&&pad.k!=='fuel'&&sp<11){pk='H';pv=Math.min(1,HL.padT/.45);pl='DROPPING OFF';pc=NEON.drop}
 else if(pad&&(pad.k==='fuel'||pad.k==='base')&&HL.fuel<99.5){pk='F';pv=HL.fuel/100;pl='REFUELLING  '+pad3(HL.fuel)+'%';pc=NEON.fuel}
 const pr=$('prog');pr.classList.toggle('on',!!pk);if(pk){$('progI').textContent=pk;$('progT').textContent=pl;const c=$('progC');c.style.strokeDashoffset=String(163.4*(1-clamp(pv,0,1)));c.style.stroke=pc}
 document.body.classList.toggle('hurt',HL.hitT>0);document.body.classList.toggle('lowfuel',HL.fuel<20);document.body.classList.toggle('lowarm',HL.armor<25)};
// ---- in-world markers ----
function mark(x,y,kind,dist,title,big,edge){const col=NEON[kind]||'#e8ecec';let s=P(x,y,0);let off=false;const m=34;
 if(s.b||s[0]<m||s[0]>W-m||s[1]<m+60||s[1]>H-m){off=true;const c=P(PL.x,PL.y,HL.z);let ang=Math.atan2(s[1]-c[1],s[0]-c[0]);if(s.b){const dx=x-PL.x,dy=y-PL.y;ang=Math.atan2(-(dx*Math.sin(cam.th)+dy*Math.cos(cam.th)),dx*Math.cos(cam.th)-dy*Math.sin(cam.th))}s=[clamp(c[0]+Math.cos(ang)*4000,m,W-m),clamp(c[1]+Math.sin(ang)*4000,m+60,H-m)];
  const MS=Math.min(200,W*(W<700?.36:.17));if(s[0]<16+MS+24&&s[1]>H-16-MS-80)s[1]=H-16-MS-96}
 const X=s[0],Y=off?s[1]:s[1]-30;ctx.save();ctx.shadowColor='rgba(0,0,0,.65)';ctx.shadowBlur=4;ctx.lineWidth=big?2:1.5;ctx.strokeStyle=col;ctx.fillStyle=col;
 const r=big?8:6.5;ctx.beginPath();if(kind==='crime'||kind==='chase'){ctx.moveTo(X,Y-r);ctx.lineTo(X+r,Y);ctx.lineTo(X,Y+r);ctx.lineTo(X-r,Y);ctx.closePath()}else{ctx.arc(X,Y,r,0,7)}ctx.stroke();
 ctx.globalAlpha=.22;ctx.fill();ctx.globalAlpha=1;ctx.font=`700 ${big?9:8}px ${CF}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(kind==='crime'?'!':kind==='chase'?'»':kind==='rescue'?'+':kind==='fuel'?'F':kind==='drop'?'H':'B',X,Y+.5);
 ctx.textBaseline='top';ctx.font=`600 ${big?12:11}px ${CF}`;ctx.fillStyle='#f1f4f4';ctx.fillText(dist+' m',clamp(X,24,W-24),Y+r+4);
 if(title&&big){ctx.textBaseline='bottom';ctx.font=`600 11px ${CF}`;ctx.letterSpacing='1px';ctx.fillStyle='#f1f4f4';const T=title.toUpperCase(),tw=ctx.measureText(T).width;ctx.fillText(T,clamp(X,tw/2+10,W-tw/2-10),Y-r-5);ctx.letterSpacing='0px'}
 if(!off){ctx.globalAlpha=.55;ctx.setLineDash([2,4]);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X,Y+r+18);ctx.lineTo(s[0],s[1]);ctx.stroke();ctx.setLineDash([])}
 ctx.restore()}
function zoneRing(x,y,R,col,now){ctx.save();ctx.strokeStyle=col;ctx.globalAlpha=.55;ctx.lineWidth=1.2;ctx.setLineDash([4,6]);ctx.lineDashOffset=-now/60;ctx.beginPath();for(let i=0;i<=48;i++){const a=i/48*6.283;const s=P(x+Math.cos(a)*R,y+Math.sin(a)*R,.12);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])}ctx.stroke();ctx.setLineDash([]);ctx.restore()}
function headMark(x,y,col,dia){const s=P(x,y,0);if(s.b)return;const Y=s[1]-Math.max(18,KZ*3.6),r=4;ctx.save();ctx.fillStyle=col;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1;ctx.beginPath();if(dia){ctx.moveTo(s[0],Y-r);ctx.lineTo(s[0]+r,Y);ctx.lineTo(s[0],Y+r);ctx.lineTo(s[0]-r,Y);ctx.closePath()}else ctx.arc(s[0],Y,r-.5,0,7);ctx.fill();ctx.stroke();ctx.restore()}
drawPad=function(p){const K=KZ;const col=p.k==='base'?NEON.base:p.k==='fuel'?NEON.fuel:NEON.drop;poly(gcircle(p.x,p.y,11),'rgba(12,16,18,.45)',col,1.2);poly(gcircle(p.x,p.y,9.2),null,'rgba(255,255,255,.5)',1);
 const t=(u,n)=>P(p.x+u*1.6,p.y+n*1.6,.12);ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=Math.max(1.5,K*.35);ctx.beginPath();const L=(a,b)=>{const s=t(...a),e=t(...b);ctx.moveTo(s[0],s[1]);ctx.lineTo(e[0],e[1])};
 if(p.k==='fuel'){L([-1.5,-3],[-1.5,3]);L([-1.5,3],[2,3]);L([-1.5,0],[1.4,0])}else if(p.k==='hosp'){L([-3,0],[3,0]);L([0,-3],[0,3])}else{L([-2,-3],[-2,3]);L([2,-3],[2,3]);L([-2,0],[2,0])}ctx.stroke()};
drawBeam=function(now){if(!state.play)return;drawFX(now);drawShots(now);
 const T=tracked();
 for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);if(J.kind!=='chase')zoneRing(x,y,J.kind==='rescue'?9:13,NEON[J.kind],now)}
 for(const e of ENEM)if(e.hp>0)headMark(e.x,e.y,NEON.crime,true);for(const v of CARS)if(v.hp>0&&!v.gone)headMark(v.x,v.y,NEON.chase,true);for(const c of CIVS)if(c.st==='wait')headMark(c.x,c.y,NEON.rescue,false);
 for(const p of PICK)drawAirDrop(p,now);
 drawHeli(now);drawAim(now);
 for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);const i=jInfo(J);mark(x,y,J.kind,i.d,J.kind==='chase'?'Getaway car':J.title,J===T)}
 if(HL.cargo.length){const p=nearestPad();mark(p.x,p.y,'drop',Math.round(Math.hypot(p.x-PL.x,p.y-PL.y)),'Drop-off',true)}
 if(HL.fuel<45){const f=nearestFuel();mark(f.x,f.y,'fuel',Math.round(Math.hypot(f.x-PL.x,f.y-PL.y)),'Refuel',HL.fuel<25)}
 if(HL.flashScr>0){ctx.fillStyle=`rgba(255,235,200,${HL.flashScr*.7})`;ctx.fillRect(0,0,W,H)}};
drawAirDrop=(f=>function(p,now){f(p,now)})(drawAirDrop);
// ---- minimap (square, desaturated, with stat strip under it in the DOM) ----
drawHUD=function(){const S=Math.min(200,W*(W<700?.36:.17)),x0=16,y0=H-16-64-S,cx=x0+S/2,cy=y0+S/2,m=S/300;const rot=PL.cm===2?0:(-Math.PI/2+PL.h);
 ctx.save();ctx.beginPath();ctx.rect(x0,y0,S,S);ctx.fillStyle='rgba(28,34,38,.82)';ctx.fill();ctx.clip();ctx.translate(cx,cy);ctx.rotate(rot);
 const M=(x,y)=>[(x-PL.x)*m,-(y-PL.y)*m];
 ctx.fillStyle='rgba(70,96,110,.55)';for(const p of seaPolys){ctx.beginPath();p.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.fill()}
 for(const b of blds){if(Math.abs(b.cen[0]-PL.x)>200||Math.abs(b.cen[1]-PL.y)>200)continue;ctx.fillStyle=b.style==='chawl'?'rgba(200,64,60,.7)':b.style==='slum'?'rgba(150,126,104,.32)':'rgba(120,130,134,.35)';ctx.beginPath();b.pts.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.fill()}
 ctx.strokeStyle='rgba(205,214,216,.55)';ctx.lineCap='round';for(const r of drive){ctx.lineWidth=Math.max(1,r.w*m*.9);ctx.beginPath();r.pts.forEach((q,i)=>{const s=M(q[0],q[1]);i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});ctx.stroke()}
 const R=S*.68,t=performance.now();
 const icon=(x,y,col,kind,r)=>{const p=M(x,y);const d=Math.hypot(p[0],p[1]);const q=d>R?[p[0]/d*R,p[1]/d*R]:p;ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(-rot);ctx.fillStyle=col;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1;ctx.beginPath();if(kind==='dia'){ctx.moveTo(0,-r);ctx.lineTo(r,0);ctx.lineTo(0,r);ctx.lineTo(-r,0);ctx.closePath()}else if(kind==='tri'){ctx.moveTo(0,-r);ctx.lineTo(r,r*.8);ctx.lineTo(-r,r*.8);ctx.closePath()}else if(kind==='sq')ctx.rect(-r,-r,2*r,2*r);else ctx.arc(0,0,r,0,7);ctx.fill();ctx.stroke();ctx.restore()};
 for(const p of PADS)icon(p.x,p.y,p.k==='fuel'?NEON.fuel:p.k==='base'?NEON.base:NEON.drop,'sq',3);
 for(const p of PICK)icon(p.x,p.y,p.k==='fuel'?NEON.fuel:'#cfd6d6','c',2);
 for(const e of ENEM)if(e.hp>0)icon(e.x,e.y,NEON.crime,'tri',3);
 for(const J of JOBS){if(J.state!=='on')continue;const[x,y]=jobPos(J);icon(x,y,NEON[J.kind],J.kind==='rescue'?'c':'dia',4.5)}
 ctx.restore();
 ctx.save();ctx.translate(cx,cy);if(PL.cm===2)ctx.rotate(Math.PI/2-PL.h);ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(5,6);ctx.lineTo(0,3);ctx.lineTo(-5,6);ctx.closePath();ctx.fillStyle='#4ea1ff';ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.fill();ctx.stroke();ctx.restore();
 ctx.font=`500 10px ${CF}`;ctx.fillStyle='rgba(230,235,235,.55)';ctx.textAlign='right';ctx.textBaseline='bottom';ctx.fillText('NAV '+Math.round(PL.x+1000).toString(16).toUpperCase()+Math.round(PL.y+1000).toString(16).toUpperCase(),x0+S-6,y0+S-5)};
gameOver=function(){rotorSound(false,0);let best=0;try{best=+localStorage.getItem('mpaw-best')||0;if(HL.score>best)localStorage.setItem('mpaw-best',HL.score)}catch(e){}
 $('oWhy').textContent=(HL.dead||'Mission over').toUpperCase();
 $('oStats').innerHTML=[[HL.score.toLocaleString('en-IN'),'SCORE'],[pad3(HL.done),'TASKS'],[pad3(HL.saved),'RESCUED'],[pad3(HL.arrests),'STOPPED'],[fmtT(HL.t),'FLIGHT']].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('');
 $('oBest').textContent=rankOf(HL.score).toUpperCase()+(HL.score>best?'  ·  NEW PERSONAL BEST':best?'  ·  BEST '+best.toLocaleString('en-IN'):'');$('over').classList.add('open')};
addEventListener('keydown',e=>{if(!$('over').classList.contains('open'))return;if(e.code==='Enter'){e.preventDefault();$('oAgain').click()}});
startPlay=(f=>function(){f();$('csName').textContent=(PL.name||'PILOT').toUpperCase()})(startPlay);
