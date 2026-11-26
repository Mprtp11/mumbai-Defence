// ===== Basti (slum) + gang chawls: generated into DATA.blds before the scene is built =====
const GANG=[],STRINGS=[],GATES=[];
{
 let seed=20261126;const rn=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};const R=(a,b)=>a+(b-a)*rn();
 const pairs_=f=>{const o=[];for(let i=0;i<f.length;i+=2)o.push([f[i],f[i+1]]);return o};
 const pip_=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
 const seas=DATA.sea.map(pairs_);const wet=(x,y)=>seas.some(p=>pip_(x,y,p));
 const segD=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1;const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)};
 const roadNear=(x,y,m)=>DATA.roads.some(r=>{const p=pairs_(r.p);for(let i=1;i<p.length;i++)if(segD(x,y,p[i-1],p[i])<r.w/2+m)return true;return false});
 // blocks (road centre-lines) that become basti / gang territory
 const BLK=[[-8,110,265,460],[-8,110,655,760],[-8,110,760,860],[-110,-8,960,1060],[-110,-8,860,960]];
 const inR=(x,y,r)=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3];
 DATA.blds=DATA.blds.filter(b=>{const p=b.p;let cx=0,cy=0;for(let i=0;i<p.length;i+=2){cx+=p[i];cy+=p[i+1]}cx/=p.length/2;cy/=p.length/2;return!BLK.some(r=>inR(cx,cy,r))});
 const out=[],keep=[];const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
 const add=(n,pts,lv,cc,o)=>{const h=(o&&o.h)||1.4+lv*3.4+.8;out.push(Object.assign({n,p:pts.flat(),h,lv,mapped:false,c:'#999999',r:'flat',st:'chawl',i:'illustrative · '+((o&&o.i)||'chawl, gang territory'),cc,noSign:true},o||{}))};
 const keepOut=(x0,y0,x1,y1)=>keep.push([x0-3.5,y0-3.5,x1+3.5,y1+3.5]);
 // --- the fortress chawl: a walled quadrangle with corner towers ---
 function fortress(cx,cy,name){const A=40,B=34,T=11,TW=14,col=[124,110,100],tw=[104,94,88];const g={n:name,x:cx,y:cy,fort:true,cx,cy,A,B};
  add(name,rect(cx-A+TW,cy+B-T,cx+A-TW,cy+B),5,col);add(name,rect(cx-A+TW,cy-B,cx-5,cy-B+T),5,col);add(name,rect(cx+5,cy-B,cx+A-TW,cy-B+T),5,col);
  add(name,rect(cx-A,cy-B+TW,cx-A+T,cy+B-TW),5,col);add(name,rect(cx+A-T,cy-B+TW,cx+A,cy+B-TW),5,col);
  for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const x0=sx<0?cx-A:cx+A-TW,y0=sy<0?cy-B:cy+B-TW;add(name+' tower',rect(x0,y0,x0+TW,y0+TW),7,tw,{tower:1})}
  const W2=A+7,B2=B+7,th=.8,wh=4.4,wc=[92,84,78];const wl=(pts)=>add('Compound wall',pts,1,wc,{st:'wall',h:wh,i:'illustrative · fortress wall'});
  wl(rect(cx-W2,cy+B2-th,cx+W2,cy+B2));wl(rect(cx-W2,cy-B2,cx-6,cy-B2+th));wl(rect(cx+6,cy-B2,cx+W2,cy-B2+th));wl(rect(cx-W2,cy-B2+th,cx-W2+th,cy+B2-th));wl(rect(cx+W2-th,cy-B2+th,cx+W2,cy+B2-th));
  GATES.push([cx,cy-B2,cx,cy-B]);keepOut(cx-W2,cy-B2,cx+W2,cy+B2);
  // festoon lights criss-crossing the courtyard
  for(let i=0;i<4;i++){const u=-A+T+4+i*(2*(A-T)-8)/3;STRINGS.push([[cx+u,cy-B+T,15.5],[cx-u,cy+B-T,15.5]])}
  g.court=[cx,cy];g.gate=[cx,cy-B2-6];GANG.push(g)}
 // --- U-shaped gang chawl, open side to the street ---
 function uChawl(cx,cy,w,d,open,name,col,lv){const T=10,s=open==='S'?1:-1;const yb0=cy+s*(d/2-T),yb1=cy+s*d/2;
  add(name,rect(cx-w/2,Math.min(yb0,yb1),cx+w/2,Math.max(yb0,yb1)),lv,col);
  const ya=cy-s*d/2,yc=yb0;add(name,rect(cx-w/2,Math.min(ya,yc),cx-w/2+T,Math.max(ya,yc)),lv,col);add(name,rect(cx+w/2-T,Math.min(ya,yc),cx+w/2,Math.max(ya,yc)),lv,col);
  keepOut(cx-w/2,cy-d/2,cx+w/2,cy+d/2);
  for(let i=0;i<3;i++){const u=-w/2+T+3+i*(w-2*T-6)/2;STRINGS.push([[cx+u,yb0,lv*3.4-1],[cx-u+(i-1)*4,ya,lv*3.4-1]])}
  GANG.push({n:name,x:cx,y:cy,court:[cx,cy-s*3],gate:[cx,cy-s*(d/2+7)]})}
 fortress(51,362,'Kala Qila Chawl');
 uChawl(51,808,62,52,'S','Machhi Chawl',[150,184,190],4);
 uChawl(-59,1010,56,50,'S','Sonar Chawl',[214,184,120],4);
 uChawl(-59,910,58,48,'N','Lal Batti Chawl',[206,150,140],5);
 // --- shacks: jittered grid with lanes, tin and tarp roofs ---
 const WALLS=[[86,132,182],[214,148,160],[78,170,160],[206,170,90],[170,86,70],[150,150,146],[226,220,206],[120,150,90],[190,120,70],[104,96,150],[230,196,120]];
 const ROOFS=[[150,150,146],[132,134,132],[150,96,64],[128,80,58],[38,92,170],[46,110,190],[40,120,90],[60,60,64],[176,170,160]];
 const SLUM=[[-8,110,265,460],[-8,110,655,760],[-8,110,760,860],[-110,-8,960,1060],[-110,-8,860,960]];
 let nS=0;for(const r of SLUM){const x0=r[0]+7.6,x1=r[1]-7.6,y0=r[2]+7.6,y1=r[3]-7.6;let i=0;
  for(let x=x0;x<x1-2;x+=6.1,i++){if(i%5===4&&rn()<.85)continue;let j=0;for(let y=y0;y<y1-2;y+=5.7,j++){if(j%6===5&&rn()<.7)continue;if(rn()<.06)continue;
   const w=R(3.4,5.4),d=R(3.2,5),cx=x+w/2+R(-.4,.4),cy=y+d/2+R(-.4,.4);if(cx+w/2>x1||cy+d/2>y1)continue;
   if(keep.some(k=>cx>k[0]&&cx<k[2]&&cy>k[1]&&cy<k[3]))continue;if(wet(cx,cy)||roadNear(cx,cy,2.2))continue;
   const a=R(-.12,.12),ca=Math.cos(a),sa=Math.sin(a);const pts=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[+(cx+u*ca-v*sa).toFixed(2),+(cy+u*sa+v*ca).toFixed(2)]);
   const q=rn(),lv=q<.55?1:q<.93?2:3;const h=lv===1?R(3,3.8):lv===2?R(5.8,6.8):R(8.6,9.4);
   out.push({n:'',p:pts.flat(),h:+h.toFixed(2),lv,mapped:false,c:'#999999',r:'flat',st:'slum',i:'illustrative · basti home',cc:WALLS[Math.floor(rn()*WALLS.length)].slice(),roof:ROOFS[Math.floor(rn()*ROOFS.length)].slice(),noSign:true,tank1:rn()<.2,rock:rn()<.35});nS++}}}
 DATA.blds.push(...out);
}
