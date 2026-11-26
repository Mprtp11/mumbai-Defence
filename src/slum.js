// ================= Basti + gang chawl rendering, props and gameplay hooks =================
// wall painter for shacks: patchwork panels, a door and a small window
function slumWall(b,w){const K=KZ;if(K<1.3)return;const night=ENV.night;const O=P(w.a[0],w.a[1],0),E=P(w.c[0],w.c[1],0),Z=P(w.a[0],w.a[1],1);const ux=E[0]-O[0],uy=E[1]-O[1],zx=Z[0]-O[0],zy=Z[1]-O[1];const pt=(t,z)=>[O[0]+ux*t+zx*z,O[1]+uy*t+zy*z];
 const sh=shadeN(w.nx,w.ny,0),hs=hsh(b.cen[0]*3+w.i,b.cen[1]);
 // tin / plywood patch
 if(hs<.55){const t0=.1+hs*.4,t1=Math.min(.95,t0+.35),z1=Math.min(b.h-.3,2.6+hs*2);const pc=hs<.25?[150,150,146]:hs<.4?[150,96,64]:[176,150,110];ctx.fillStyle=C(pc,sh*.95);ctx.beginPath();const q=[pt(t0,.3),pt(t1,.3),pt(t1,z1),pt(t0,z1)];ctx.moveTo(q[0][0],q[0][1]);for(const s of q.slice(1))ctx.lineTo(s[0],s[1]);ctx.fill();
  if(K>3.2){ctx.strokeStyle=C(pc,sh*.7);ctx.lineWidth=.6;ctx.beginPath();const n=Math.floor((t1-t0)*w.L/.45);for(let k=1;k<n;k++){const tt=t0+(t1-t0)*k/n,a=pt(tt,.3),c=pt(tt,z1);ctx.moveTo(a[0],a[1]);ctx.lineTo(c[0],c[1])}ctx.stroke()}}
 // door (lit at night on some homes) + window per floor
 if(w.L>2.4){const dc=hsh(w.i,b.h*7);const t0=.18+dc*.4,t1=t0+Math.min(.3,.9/w.L);const lit=night&&dc<.55;ctx.fillStyle=lit?'rgba(236,160,70,.92)':night?'rgba(20,22,30,.95)':C(dc<.3?[46,110,150]:dc<.6?[96,64,44]:[40,40,44],sh);const q=[pt(t0,0),pt(t1,0),pt(t1,2),pt(t0,2)];ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(const s of q.slice(1))ctx.lineTo(s[0],s[1]);ctx.fill();
  for(let f=0;f<b.lv;f++){const wt=f===0?Math.min(.9,t1+.12):.35+hsh(f,w.i)*.3,ww=Math.min(.22,.8/w.L);const z0=f*3.1+1.1,zz=z0+.8;if(f===0&&wt+ww>.95)continue;const on=night&&hsh(f*3,b.cen[0]+w.i)<.45;ctx.fillStyle=on?'rgba(226,176,96,.85)':night?'rgba(18,20,28,.9)':C([40,46,52],sh);const q2=[pt(wt,z0),pt(wt+ww,z0),pt(wt+ww,zz),pt(wt,zz)];ctx.beginPath();ctx.moveTo(q2[0][0],q2[0][1]);for(const s of q2.slice(1))ctx.lineTo(s[0],s[1]);ctx.fill()}}}
// corrugated roof lines + stones holding the sheets down
function slumRoof(b,roof){if(KZ<1.8)return;const p=b.pts;const a=p[0],c=p[1],d=p[3];const n=Math.max(3,Math.floor(Math.hypot(c[0]-a[0],c[1]-a[1])/(KZ>4?.55:.9)));ctx.strokeStyle=C(b.roof,.72);ctx.lineWidth=Math.max(.5,KZ*.09);ctx.beginPath();
 for(let k=1;k<n;k++){const t=k/n;const s0=P(lerp(a[0],c[0],t),lerp(a[1],c[1],t),b.h),s1=P(lerp(a[0],c[0],t)+d[0]-a[0],lerp(a[1],c[1],t)+d[1]-a[1],b.h);ctx.moveTo(s0[0],s0[1]);ctx.lineTo(s1[0],s1[1])}ctx.stroke();
 if(b.rock){ctx.fillStyle=C([70,66,60],1);for(let k=0;k<4;k++){const s=P(b.cen[0]+(hsh(k,b.h)-.5)*2.4,b.cen[1]+(hsh(b.h,k)-.5)*2.4,b.h+.1);ctx.fillRect(s[0]-KZ*.2,s[1]-KZ*.2,KZ*.4,KZ*.4)}}}
// chawl walls: open galleries on every floor, rows of doors, railings and washing
function chawlWall(b,w){const K=KZ;if(K<1.05)return;const night=ENV.night;const O=P(w.a[0],w.a[1],0),E=P(w.c[0],w.c[1],0),Z=P(w.a[0],w.a[1],1);const ux=E[0]-O[0],uy=E[1]-O[1],zx=Z[0]-O[0],zy=Z[1]-O[1];const pt=(t,z)=>[O[0]+ux*t+zx*z,O[1]+uy*t+zy*z];
 const sh=shadeN(w.nx,w.ny,0);const quad=(p,t0,t1,z0,z1)=>{const q=[pt(t0,z0),pt(t1,z0),pt(t1,z1),pt(t0,z1)];p.moveTo(q[0][0],q[0][1]);p.lineTo(q[1][0],q[1][1]);p.lineTo(q[2][0],q[2][1]);p.lineTo(q[3][0],q[3][1]);p.closePath()};
 const gal=new Path2D(),doorsD=new Path2D(),doorsL=new Path2D(),slab=new Path2D(),rail=new Path2D(),wash=[new Path2D(),new Path2D(),new Path2D(),new Path2D()];
 const m=.6/w.L,nd=Math.max(1,Math.floor(w.L/3.2));
 for(let f=0;f<b.lv;f++){const zs=1.4+f*3.4-.1;
  if(f===0){for(let k=0;k<nd;k++){const t0=(k+.25)/nd,t1=(k+.75)/nd;const on=night&&hsh(k+b.h,w.i*5)<.5;quad(on?doorsL:doorsD,t0,t1,0,2.3)}continue}
  quad(gal,m,1-m,zs+.25,zs+3.05);quad(slab,0,1,zs-.12,zs+.25);
  for(let k=0;k<nd;k++){const t0=(k+.3)/nd,t1=(k+.62)/nd;const on=night&&hsh(k*1.7+f,w.i+b.cen[0])<.42;quad(on?doorsL:doorsD,t0,t1,zs+.3,zs+2.4)}
  if(K>1.6){const r0=pt(m,zs+1.25),r1=pt(1-m,zs+1.25);rail.moveTo(r0[0],r0[1]);rail.lineTo(r1[0],r1[1]);if(K>2.3){const np=Math.floor(w.L/1.1);for(let k=0;k<=np;k++){const t=m+(1-2*m)*k/np,a=pt(t,zs+.25),c=pt(t,zs+1.25);rail.moveTo(a[0],a[1]);rail.lineTo(c[0],c[1])}}}
  if(K>1.8){const nw=Math.floor(w.L/2.2);for(let k=0;k<nw;k++){const hv=hsh(k*2.3+f,b.cen[1]+w.i);if(hv>.45)continue;const t0=m+(1-2*m)*(k/nw)+.01,t1=t0+Math.min(.08,1.1/w.L);quad(wash[Math.floor(hv*8.9)%4],t0,t1,zs+.55,zs+1.2)}}}
 ctx.fillStyle=night?'rgba(16,16,22,.94)':C([58,48,44],sh*.9);ctx.fill(gal);
 ctx.fillStyle=C(b.rgb,sh*.82);ctx.fill(slab);
 ctx.fillStyle=night?'rgba(26,24,30,.95)':C([84,64,48],sh);ctx.fill(doorsD);
 ctx.fillStyle=night?'rgba(232,160,74,.88)':C([170,120,70],sh);ctx.fill(doorsL);
 ctx.strokeStyle=night?'rgba(120,110,100,.7)':C([40,40,42],sh);ctx.lineWidth=Math.max(.6,K*.12);ctx.stroke(rail);
 const WC=[[200,40,50],[240,200,60],[40,120,200],[240,240,236]];for(let i=0;i<4;i++){ctx.fillStyle=C(WC[i],sh);ctx.fill(wash[i])}
 // parapet cornice
 const c=new Path2D();quad(c,0,1,b.h-.7,b.h);ctx.fillStyle=C(b.rgb,sh*.75);ctx.fill(c)}
// ---- props: gang flags on the roofs, gate posts ----
function flagUnit(x,y,z,col,trim){const f=[...prismF(x,y,.12,6,z,z+5,'#2a2a2a'),...boxF([x,y],[1,0],[0,1],.12,2.9,-.04,.04,z+3.3,z+4.9,col),...boxF([x,y],[1,0],[0,1],.12,2.9,-.05,.05,z+3.15,z+3.3,trim)];return meshUnit(f,x,y,z,{thin:true})}
for(const b of blds){if(b.style!=='chawl')continue;if(b.tower||hsh(b.cen[0],b.cen[1])<.35){const fort=/Kala Qila/.test(b.n);units.push(flagUnit(b.cen[0],b.cen[1],b.h,fort?'#141414':(hsh(b.cen[1],2)<.5?'#c0392b':'#e67e22'),fort?'#b81d24':'#f5d68e'))}}
for(const[x,y0]of GATES.map(g=>[g[0],g[1]]))for(const s of[-1,1])units.push(meshUnit([...boxF([x+s*6.6,y0],[1,0],[0,1],-.9,.9,-.9,.9,0,6.2,'#5d5550',{top:'#3a3532'}),...boxF([x+s*6.6,y0],[1,0],[0,1],-1.1,1.1,-1.1,1.1,6.2,6.8,'#3a3532')],x+s*6.6,y0,0,{thin:true}));
for(const b of blds)if(b.style==='slum'&&b.tank1&&b.r==='flat'&&b.tanks&&!b.tanks.length)b.tanks.push([b.cen[0],b.cen[1]]);
// ---- night overlays: festoon lights in courtyards, fortress searchlights, gang labels ----
function gangOverlay(now){const t=now/1000;
 if(ENV.night){ctx.save();ctx.globalCompositeOperation='lighter';for(const[a,b]of STRINGS){const n=18;ctx.strokeStyle='rgba(40,30,20,.5)';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<=n;k++){const u=k/n;const s=P(lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)-Math.sin(u*Math.PI)*1.6);k?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])}ctx.stroke();
  for(let k=1;k<n;k++){const u=k/n;const s=P(lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)-Math.sin(u*Math.PI)*1.6);const tw=.6+.4*Math.sin(t*3+k*1.3);const c=k%3===0?'255,90,70':k%3===1?'255,214,110':'120,220,255';ctx.fillStyle=`rgba(${c},${.75*tw})`;ctx.beginPath();ctx.arc(s[0],s[1],Math.max(1.4,KZ*.3),0,7);ctx.fill()}}ctx.restore()}
 // searchlights sweeping from the fortress towers
 for(const g of GANG){if(!g.fort)continue;for(const[i,sx,sy]of[[0,-1,-1],[1,1,1]]){const tx=g.cx+sx*(g.A-7),ty=g.cy+sy*(g.B-7);const ang=t*.55+i*Math.PI+Math.sin(t*.3+i)*.6;const L=70,sp=.18;const gx=tx+Math.cos(ang)*L,gy=ty+Math.sin(ang)*L;
  const top=P(tx,ty,30.5),l=P(tx+Math.cos(ang-sp)*L,ty+Math.sin(ang-sp)*L,0),r=P(tx+Math.cos(ang+sp)*L,ty+Math.sin(ang+sp)*L,0),c=P(gx,gy,0);
  ctx.save();ctx.globalCompositeOperation='lighter';const gr=ctx.createLinearGradient(top[0],top[1],c[0],c[1]);gr.addColorStop(0,'rgba(255,246,220,.28)');gr.addColorStop(1,'rgba(255,246,220,.05)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(top[0],top[1]);ctx.lineTo(l[0],l[1]);ctx.lineTo(r[0],r[1]);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,246,220,.16)';ctx.beginPath();for(let k=0;k<=20;k++){const a=k/20*6.283;const s=P(gx+Math.cos(a)*L*sp*1.05,gy+Math.sin(a)*L*sp*1.05,0);k?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])}ctx.fill();ctx.restore();
  // helicopter caught in the beam: guards are alerted (enemy fire is more accurate)
  if(state.play&&Math.hypot(PL.x-gx,PL.y-gy)<L*sp*1.2){HL.spotted=Math.max(HL.spotted||0,1.5)}}}
 // gang territory labels near the player
 if(state.play){ctx.save();ctx.textAlign='center';ctx.textBaseline='bottom';for(const g of GANG){const d=Math.hypot(g.x-PL.x,g.y-PL.y);if(d>190)continue;const s=P(g.x,g.y,g.fort?34:20);const a=clamp((190-d)/60,0,1)*.9;ctx.font=`600 ${g.fort?12:11}px "Barlow","Barlow Condensed",sans-serif`;ctx.letterSpacing='2px';ctx.lineWidth=3;ctx.strokeStyle=`rgba(0,0,0,${a*.7})`;const T=g.n.toUpperCase();ctx.strokeText(T,s[0],s[1]);ctx.fillStyle=`rgba(255,${g.fort?96:150},${g.fort?84:110},${a})`;ctx.fillText(T,s[0],s[1]);ctx.font=`500 9.5px "Barlow",sans-serif`;ctx.letterSpacing='3px';ctx.fillStyle=`rgba(232,236,236,${a*.7})`;ctx.fillText(g.fort?'GANG HQ · FORTRESS':'GANG TERRITORY',s[0],s[1]+13);ctx.letterSpacing='0px'}ctx.restore()}}
roadGlow=(f=>function(){f();gangOverlay(performance.now())})(roadGlow);
// crime jobs: half of them are raids on a gang chawl
function gangSpot(){if(rnd()>.5||!GANG.length)return null;const g=GANG[Math.floor(rnd()*GANG.length)];if(Math.hypot(g.x-PL.x,g.y-PL.y)<70)return null;const c=g.court;return{x:c[0],y:c[1],r:drive[0],d:0,tx:1,ty:0,gang:g}}
// spotted by a searchlight: enemies shoot straighter for a moment
shoot=(f=>function(x,y,z,dmg,spread){f(x,y,z,dmg,HL.spotted>0?spread*.45:spread)})(shoot);
heliUpdate=(f=>function(dt){HL.spotted=Math.max(0,(HL.spotted||0)-dt);f(dt)})(heliUpdate);updPlayer=heliUpdate;
