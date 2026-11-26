// ================= night lighting & ground texture =================
// 1) baked into the ground texture: sodium light pools under every lamp, floodlight pools at landmarks, mottled grain
function mkTex(n,fn){const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');const id=g.createImageData(n,n);for(let i=0;i<n*n;i++){const v=fn(i);id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=v;id.data[i*4+3]=255}g.putImageData(id,0,0);return c}
const GRAIN=mkTex(128,()=>110+Math.random()*40),MOTTLE=mkTex(48,()=>95+Math.random()*70);
const FLOOD=[[90,-15,34,'245,214,142',.30],[-51,-50,46,'229,152,56',.16],[-110,362,60,'229,152,56',.10],[-110,860,22,'245,214,142',.2],[-150,-330,40,'229,152,56',.08]];
bakeGround=(f=>function(now){f(now);if(!GT||GT._lit===GTkey)return;GT._lit=GTkey;const g=GT.getContext('2d');if(!g)return;
 g.save();g.setTransform(GS,0,0,-GS,-X0*GS,Y1*GS);
 // texture: large soft mottling + fine grain
 g.globalCompositeOperation='soft-light';g.imageSmoothingEnabled=true;g.globalAlpha=.55;for(let x=X0;x<X1;x+=96)for(let y=Y0;y<Y1;y+=96)g.drawImage(MOTTLE,x,y,96,96);
 g.globalAlpha=.35;for(let x=X0;x<X1;x+=24)for(let y=Y0;y<Y1;y+=24)g.drawImage(GRAIN,x,y,24,24);
 if(ENV.night){g.globalCompositeOperation='lighter';g.globalAlpha=1;
  for(const L of lamps){const r=11;const gr=g.createRadialGradient(L[0],L[1],0,L[0],L[1],r);gr.addColorStop(0,'rgba(229,152,56,.30)');gr.addColorStop(.35,'rgba(229,152,56,.13)');gr.addColorStop(1,'rgba(229,152,56,0)');g.fillStyle=gr;g.fillRect(L[0]-r,L[1]-r,2*r,2*r)}
  for(const[x,y,r,c,a]of FLOOD){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${c},${a})`);gr.addColorStop(.5,`rgba(${c},${a*.4})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}}
 g.restore()})(bakeGround);
// 2) live: water glints / light reflections off the coast, vignette and film grain
const GLINTS=[];{for(const L of lamps){let best=null;for(let a=0;a<6.28;a+=.52){for(let d=4;d<26;d+=3){const x=L[0]+Math.cos(a)*d,y=L[1]+Math.sin(a)*d;if(inSea(x,y)){best=[Math.cos(a),Math.sin(a)];break}}if(best)break}if(!best)continue;for(let i=0;i<5;i++){const d=6+rnd()*26,s=(rnd()-.5)*10;const x=L[0]+best[0]*d-best[1]*s,y=L[1]+best[1]*d+best[0]*s;if(inSea(x,y))GLINTS.push([x,y,rnd()*6.28,.6+rnd()*1.6,2+rnd()*5])}}
 for(const[x,y,r]of FLOOD.slice(0,2))for(let i=0;i<40;i++){const a=rnd()*6.28,d=r*.6+rnd()*r;const gx=x+Math.cos(a)*d,gy=y+Math.sin(a)*d;if(inSea(gx,gy))GLINTS.push([gx,gy,rnd()*6.28,.5+rnd()*1.4,3+rnd()*6,1])}}
const GRAINP=ctx.createPattern(mkTex(96,()=>Math.random()<.5?0:255),'repeat');
function nightPost(now){if(!ENV.night)return;const t=now/1000;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(const[x,y,ph,sp,len,gold]of GLINTS){const s=P(x,y,0);if(s[0]<-20||s[0]>W+20||s[1]<-20||s[1]>H+20)continue;const a=Math.pow(Math.max(0,Math.sin(t*sp+ph)),2);if(a<.05)continue;const L=len*Math.max(.6,KZ/4);ctx.strokeStyle=gold?`rgba(245,214,142,${.55*a})`:`rgba(229,152,56,${.5*a})`;ctx.lineWidth=Math.max(1,KZ*.25);ctx.beginPath();ctx.moveTo(s[0]-L/2+Math.sin(t*2+ph)*2,s[1]);ctx.lineTo(s[0]+L/2+Math.sin(t*2+ph)*2,s[1]);ctx.stroke()}
 ctx.restore();
 // vignette + gentle warm/cool grade
 const vg=ctx.createRadialGradient(W/2,H*.48,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.78);vg.addColorStop(0,'rgba(6,9,18,0)');vg.addColorStop(1,'rgba(6,9,18,.6)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 // grain
 if(GRAINP){ctx.save();ctx.globalAlpha=.045;ctx.globalCompositeOperation='overlay';ctx.translate((Math.random()*96)|0,(Math.random()*96)|0);ctx.fillStyle=GRAINP;ctx.fillRect(-96,-96,W+192,H+192);ctx.restore()}}
drawBeam=(f=>function(now){if(!state.play)return;f(now)})(drawBeam);
// glints + grade run before the helicopter overlay (inside roadGlow, which drawBeam calls first)
roadGlow=(f=>function(){nightPost(performance.now());f()})(roadGlow);
