// ================= CITY OF LIGHTS: night-only world + Art Deco poster title screen =================
const NP={sea:'#101726',slate:'#212936',umber:'#3B342E',ochre:'#7A6348',amber:'#E59838',gold:'#F5D68E'};
// ---- road bloom in flight: soft sodium glow along the main roads ----
const GLOWR=drive.filter(r=>['primary','secondary','tertiary'].includes(r.k)||r.md);
function roadGlow(){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
 for(const pass of[[2.6,.05],[1.3,.08]]){ctx.strokeStyle=`rgba(229,152,56,${pass[1]})`;for(const r of GLOWR){ctx.lineWidth=Math.max(2,r.w*KZ*pass[0]*(r.md?1.3:1));ctx.beginPath();let ok=true;r.pts.forEach((q,i)=>{const s=P(q[0],q[1],.2);if(s.b)ok=false;i?ctx.lineTo(s[0],s[1]):ctx.moveTo(s[0],s[1])});if(ok)ctx.stroke()}}
 ctx.restore()}
drawBeam=(f=>function(now){if(!state.play)return;roadGlow();f(now)})(drawBeam);
// slow orbit behind the poster
pedsDraw=(f=>function(list){if(!state.play&&!tween){cam.th+=.00035}f(list)})(pedsDraw);
// ---- poster SVG built from the same map data ----
function buildPoster(){const sx=x=>(x-X0).toFixed(1),sy=y=>(Y1-y).toFixed(1);const Wm=X1-X0,Hm=Y1-Y0;
 const pathOf=pts=>'M'+pts.map(q=>sx(q[0])+' '+sy(q[1])).join('L')+'Z';const lineOf=pts=>'M'+pts.map(q=>sx(q[0])+' '+sy(q[1])).join('L');
 const land=landPolys.map(pathOf).join(''),sea=seaPolys.map(pathOf).join('');
 const blk=blds.map(b=>pathOf(b.pts)).join('');
 const parks=DATA.areas.filter(a=>['park','maidan','beach','plaza'].includes(a[0])).map(a=>`<path d="${pathOf(pairs(a[2]))}" fill="${a[0]==='beach'?'#4a3f33':a[0]==='maidan'?'#4b3a2c':'#1f2a2a'}" opacity=".9"/>`).join('');
 const minor=roads.filter(r=>!GLOWR.includes(r)&&r.k!=='footway'&&r.k!=='steps').map(r=>lineOf(r.pts)).join('');
 const major=GLOWR.filter(r=>!r.md&&!r.br).map(r=>lineOf(r.pts)).join('');const md=GLOWR.filter(r=>r.md).map(r=>lineOf(r.pts)).join('');const br=roads.filter(r=>r.br).map(r=>lineOf(r.pts)).join('');
 // queen's necklace: lamp dots along Marine Drive's sea side
 let neck='';for(const r of roads.filter(r=>r.md)){for(let d=0;d<r.len;d+=7){const[x,y]=along(r.pts,d);neck+=`<circle cx="${sx(x)}" cy="${sy(y)}" r="2.6"/>`}}
 const pins=[['Gateway of India',90,-15,'r'],['Taj Mahal Palace',-51,-50,'l'],["Queen's Necklace",-150,-330,'r'],['Shivaji Park',-110,362,'l'],['Kala Qila · gang HQ',51,362,'r'],['Sea Link',-262,560,'l'],['Juhu Circle',-110,860,'r'],['Juhu Beach',-278,930,'l']];
 const pinSvg=pins.map(([n,x,y,s])=>{const X=+sx(x),Y=+sy(y),tx=s==='r'?Wm+28:-28;return`<g class="pin"><circle cx="${X}" cy="${Y}" r="20" fill="url(#pg)"/><circle cx="${X}" cy="${Y}" r="5.5" fill="${NP.gold}"/><path d="M${X} ${Y}H${(X+tx)/2}L${tx} ${Y}" stroke="${NP.gold}" stroke-width="1.4" fill="none" opacity=".6"/><text x="${tx+(s==='r'?10:-10)}" y="${Y+9}" text-anchor="${s==='r'?'start':'end'}">${n.toUpperCase()}</text></g>`}).join('');
 const dist=[['COLABA',-60,-130],['NARIMAN POINT',-170,-420],['WORLI',40,250],['DADAR',-60,420],['MAHIM BAY',0,560],['BANDRA',-40,720],['JUHU',-120,1000]].map(([n,x,y])=>`<text class="dist" x="${sx(x)}" y="${sy(y)}">${n}</text>`).join('');
 return`<svg viewBox="-450 -20 ${Wm+900} ${Hm+40}" preserveAspectRatio="xMidYMid meet" aria-label="Map of Mumbai at night">
 <defs><radialGradient id="sg" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#18213a"/><stop offset=".8" stop-color="${NP.sea}"/><stop offset="1" stop-color="${NP.sea}"/></radialGradient>
 <radialGradient id="pg"><stop offset="0" stop-color="${NP.gold}" stop-opacity=".9"/><stop offset=".35" stop-color="${NP.amber}" stop-opacity=".45"/><stop offset="1" stop-color="${NP.amber}" stop-opacity="0"/></radialGradient>
 <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NP.slate}"/><stop offset=".55" stop-color="#2b2a2f"/><stop offset="1" stop-color="${NP.slate}"/></linearGradient>
 <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>
 <clipPath id="seaclip"><path d="${sea}"/></clipPath></defs>
 <rect x="-450" y="-20" width="${Wm+900}" height="${Hm+40}" fill="url(#sg)"/>
 <g clip-path="url(#seaclip)" fill="none" stroke-linecap="round">
  <path d="${land}" stroke="${NP.amber}" stroke-width="34" opacity=".05" filter="url(#soft)"/>
  <path d="${land}" stroke="${NP.amber}" stroke-width="22" stroke-dasharray="2 9" opacity=".18"/>
  <path d="${land}" stroke="${NP.gold}" stroke-width="12" stroke-dasharray="6 7" opacity=".22"/>
  <path d="${land}" stroke="${NP.gold}" stroke-width="4" stroke-dasharray="12 5" opacity=".35"/>
 </g>
 <path d="${land}" fill="url(#lg)"/>
 ${parks}
 <path d="${blk}" fill="${NP.umber}" stroke="#4a4038" stroke-width=".4"/>
 <path d="${minor}" fill="none" stroke="${NP.ochre}" stroke-width="2.2" opacity=".45" stroke-linecap="round"/>
 <g filter="url(#glow)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${major}" stroke="${NP.amber}" stroke-width="3"/><path d="${br}" stroke="${NP.amber}" stroke-width="3.4"/><path d="${md}" stroke="${NP.amber}" stroke-width="4"/></g>
 <g fill="${NP.gold}" filter="url(#glow)">${neck}</g>
 <path d="${land}" fill="none" stroke="${NP.gold}" stroke-width=".9" opacity=".55"/>
 <g class="dists">${dist}</g>
 <text class="sea" transform="translate(-415 ${Hm*.5}) rotate(-90)">ARABIAN SEA</text><text class="sea" transform="translate(${Wm+415} ${Hm*.5}) rotate(90)">MUMBAI HARBOUR</text>
 <g class="pins">${pinSvg}</g>
 <g transform="translate(${Wm+150} 90)" class="rose"><circle r="34" fill="none" stroke="${NP.gold}" stroke-width=".8" opacity=".6"/><path d="M0 -46L8 0L0 46L-8 0Z" fill="${NP.gold}" opacity=".85"/><path d="M-46 0L0 6L46 0L0 -6Z" fill="${NP.gold}" opacity=".45"/><text y="-56" text-anchor="middle">N</text></g>
 </svg>`}
{const host=$('pmap');host.innerHTML=buildPoster()}
function launchFromPoster(){const v=$('pName').value.trim().slice(0,16)||'Pilot';PL.name=v;try{localStorage.setItem('pc-colaba-name',v)}catch(e){}$('dname').textContent=v;$('pName').blur();startPlay()}
$('pForm').addEventListener('submit',e=>{e.preventDefault();launchFromPoster()});
try{$('pName').value=localStorage.getItem('pc-colaba-name')||''}catch(e){}
// night only: lock state, keep the old controls out of the way
state.t='night';state.s='none';
