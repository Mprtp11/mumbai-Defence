import sys
s=open('base-pocket-city.html',encoding='utf-8').read()
heli=open('heli.js',encoding='utf-8').read()
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit('COUNT %d: %s'%(s.count(a),a[:90]))
    s=s.replace(a,b)
rep('<title>Pocket City — Colaba, Mumbai</title>','<title>Mumbai Police Air Wing</title>')
rep('<h1>Mumbai Island<span class="mrs">मुंबई · Colaba to Juhu</span></h1>','<h1>Mumbai Police Air Wing<span class="mrs">Special Force · मुंबई पोलीस</span></h1>')
rep('<div class="sub">Apollo Bunder: the Gateway of India, the Taj Mahal Palace and the harbour, from OpenStreetMap.</div>','<div class="sub">Fly a police helicopter over Mumbai, from Colaba to Juhu. Take down armed gangs, winch out stranded people and stop getaway cars. Watch your fuel, armour and missiles.</div>')
rep('<button id="playBtn"><span></span>Drive the kaali-peeli taxi</button>','<button id="playBtn"><span></span>Launch the helicopter</button>')
rep('background:linear-gradient(#ffcc1f 0 50%,#1b1b1b 50%)','background:linear-gradient(90deg,#d0302a 0 50%,#1d4f9c 50%)')
rep('<div id="title"><div class="plate"><span class="en">Colaba</span><span class="mr">कुलाबा</span><small>Apollo Bunder · Gateway of India</small></div></div>','<div id="title"><div class="plate"><span class="en">Mumbai Police Air Wing</span><span class="mr">मुंबई पोलीस हवाई दल</span><small>Special Force · Colaba to Juhu</small></div></div>')
rep('<span class="mr">Driver · चालक</span>','<span class="mr">Pilot · वैमानिक</span>')
rep('<div id="numplate">MH 01 T 1924</div>','<div id="numplate">VT-MPA</div>')
rep('<div id="meter"><div class="lab">FARE<b>भाडे</b></div><div id="money">₹0</div><div id="fares">0 rides</div></div>',
 '<div id="meter"><div id="money"></div><div id="fares"></div></div>'
 '<div id="gauges" class="card"><div class="r"><span>Fuel</span><div class="bar"><i id="gFuel"></i></div></div><div class="r"><span>Armour</span><div class="bar"><i id="gArm"></i></div></div><div class="r"><span>Missiles</span><b id="gMis"></b></div><div class="r"><span>Cabin</span><b id="gCargo"></b></div><div class="r sc"><span>Score</span><b id="gScore">0</b></div><div class="rk" id="gRank">Constable</div></div><div id="jobs"></div>')
rep('<div id="help">W/↑ go · S/↓ brake · A D steer · Space handbrake · H horn · C change camera · R reset · Esc exit</div>','<div id="help">W/↑ fly · S/↓ brake · A D turn · Mouse aims · Left-click/Space gun · Right-click/Shift missile · E winch (hover slow) · land on a pad to refuel or drop people off · C camera · Esc exit</div>')
rep('<div id="tbtns"><button data-k="down">Brake</button><button data-k="Space">Drift</button><button id="hornBtn">Horn</button><button id="camBtn">Camera</button></div>','<div id="tbtns"><button data-k="Space">Gun</button><button data-k="KeyF">Missile</button><button id="winchBtn">Winch</button><button id="hornBtn" style="display:none">H</button><button id="camBtn">Camera</button></div>')
rep('<div id="namebox"><form class="card"><h3>Your name, driver?<span>तुमचं नाव?</span></h3><p>It goes on the tag above your taxi.</p>','<div id="over"><div class="card rbox"><h3 id="oWhy">Helicopter down</h3><p class="rsub">Shift report · Mumbai Police Air Wing</p><div id="oStats"></div><p class="rnote" id="oBest"></p><div class="rbtns" style="margin-top:10px"><button class="btn on" id="oAgain">ENTER · FLY AGAIN</button><button class="btn" id="oExit">ESC · EXIT</button></div></div></div>\n<div id="namebox"><form class="card"><h3>Your call sign, pilot?<span>तुमचं नाव?</span></h3><p>It goes on your pilot badge.</p>')
rep('<ul><li><b>W / ↑</b> go · <b>S / ↓</b> brake &amp; reverse</li><li><b>A D / ← →</b> steer · <b>Space</b> handbrake</li><li><b>H</b> horn · <b>C</b> camera (chase, high, top-down) · <b>R</b> reset · <b>Esc</b> exit</li><li>Follow the glowing arrows on the road to your passenger</li><li>On a phone: joystick to drive, buttons to brake and honk</li></ul>',
 '<ul><li><b>W / ↑</b> thrust · <b>S / ↓</b> brake · <b>A D</b> turn. The chopper is heavy and drifts.</li><li><b>Mouse</b> aims (snaps onto nearby targets) · <b>Left-click / Space</b> machine gun · <b>Right-click / Shift / F</b> homing missile</li><li>Rescue: slow down over survivors and they climb the ladder by themselves</li><li>Fuel: fly over <b>yellow fuel points</b> or grab floating supply drops in mid-air. No landing needed.</li><li>Drop survivors by hovering over a <b>green pad</b> (hospital or relief camp)</li><li><span style="color:#c0392b">Red</span> = crime · <span style="color:#00a3ad">cyan</span> = rescue · <span style="color:#d89a00">amber</span> = car chase</li><li>On a phone: joystick to fly, buttons to fire and winch</li></ul>')
rep('<button class="btn on" type="submit">Start driving</button>','<button class="btn on" type="submit">Take off</button>')
rep('#setBtn{display:none}','''#setBtn{display:none}
#meter,#pax,#timer,#chal,#results{display:none!important}
#gauges{position:absolute;right:16px;top:16px;width:232px;padding:9px 12px 8px;font-size:12.5px;color:#2a221c;pointer-events:none}
#gauges .r{display:flex;align-items:center;gap:8px;margin:3px 0;min-height:16px}
#gauges .r>span{width:64px;font-weight:600;flex:none}
#gauges .bar{flex:1;height:10px;border-radius:6px;background:rgba(0,0,0,.14);overflow:hidden}
#gauges .bar i{display:block;height:100%;width:100%;background:#2fae60;transition:width .2s}
#gMis,#gCargo{letter-spacing:1px;font-size:14px;color:#1d4f9c}
#gauges .sc{border-top:1px dashed #cdbfa8;padding-top:5px;margin-top:6px}
#gScore{font:600 19px var(--body);font-variant-numeric:tabular-nums}
#gauges .rk{font:400 13px var(--hand);color:#b8462f}
#jobs{position:absolute;right:16px;top:206px;width:232px;display:flex;flex-direction:column;gap:6px}
.job{background:rgba(251,248,241,.95);border:1px solid #d9cfbf;border-left:6px solid #c0392b;border-radius:10px;padding:6px 10px;font-size:12px;line-height:1.3;box-shadow:0 3px 8px rgba(0,0,0,.12)}
.job.rescue{border-left-color:#00a3ad}.job.chase{border-left-color:#f0a800}
.job b{display:block;font:400 14px var(--hand);font-weight:400}.job span{display:block;color:#5a4d42}.job i{font-style:normal;font-weight:600}
.job.done{opacity:.7}.job.done i{color:#2f8a4c}.job.fail{opacity:.55}.job.fail i{color:#c0392b}
#muteBtn{right:262px!important;top:16px!important}
#speed{left:24px;top:146px;bottom:auto}
body.hurt #hud::after{content:'';position:fixed;inset:0;box-shadow:inset 0 0 110px rgba(220,30,20,.6);pointer-events:none}
body.lowfuel #gFuel{animation:blink .6s infinite}@keyframes blink{50%{opacity:.25}}
#over{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(30,25,20,.5);z-index:6}
#over.open{display:flex}#oStats{font-size:15px;line-height:1.6}#oStats b{font-size:20px}
@media (max-width:700px){#gauges{top:64px!important;right:10px!important;width:176px;font-size:11px;padding:6px 9px}#gauges .r>span{width:52px}#jobs{display:none}#mission{top:auto!important;bottom:330px!important}#muteBtn{right:196px!important;top:10px!important}}''')
# squash building heights below flying level
rep('const seaPolys=DATA.sea.map(pairs)','const SQC=18;const squash=z=>z<=SQC?z:SQC+(z-SQC)*.12;for(const b of DATA.blds){if(b.h>50){b.h=50+(b.h-50)*.45;b.lv=Math.max(1,Math.round(b.h/3.4))}}\nconst seaPolys=DATA.sea.map(pairs)')
rep('#setBtn{display:none}','#setBtn{display:none}\nbody.play canvas{cursor:crosshair}')
# roof variety: more pitched tile roofs on low/mid-rise blocks, more flat-roof colours
rep("if(b.pts.length===4&&b.lv<=4&&b.ar<700&&b.r==='flat'&&hsh(b.cen[0],3)>.55){b.r='hip';b.hip=hipRoof(b.pts,b.h)}",
 "if(b.pts.length===4&&b.lv<=7&&b.ar<1000&&b.r==='flat'&&!b.st&&hsh(b.cen[0],3)>.42){b.r='hip';b.hip=hipRoof(b.pts,b.h)}else if(b.pts.length>=4&&b.lv<=10&&b.r==='flat'&&!b.st&&hsh(b.cen[1],5)>.72){b.r='tile'}")
rep("const rc=b.roof||(rv<.3?[196,186,170]:rv<.6?[176,172,166]:rv<.8?[186,160,140]:[160,164,160]);",
 "const rc=b.roof||(rv<.16?[196,186,170]:rv<.3?[176,172,166]:rv<.44?[186,160,140]:rv<.56?[160,164,160]:rv<.68?[214,210,200]:rv<.8?[150,104,84]:rv<.9?[128,140,150]:[120,138,112]);")
# night-only world: sodium-vapour nocturne
rep(" post:{mul:[1,1,1]"," noct:{mul:[1,1,1],sat:1,sea:'#2a4054',green:'#4f6a48',sky:['#060a14','#121a2b'],land:'#8a8174',note:'',src:['',''],},\n post:{mul:[1,1,1]")
rep("if(night){mul=[mul[0]*.3,mul[1]*.34,mul[2]*.52];add=[4,6,16];sky=['#121a33','#2b2c48'];sat*=.8}","if(night){mul=[mul[0]*.42,mul[1]*.4,mul[2]*.46];add=[3,4,10];sky=['#060a14','#141c2e'];sat*=.95}")
rep("rgba(255,205,140,.14)');gg.addColorStop(1,'rgba(255,200,120,0)')","rgba(229,152,56,.24)');gg.addColorStop(.45,'rgba(229,152,56,.08)');gg.addColorStop(1,'rgba(229,152,56,0)')")
rep("const r=Math.min(PERSP?38:90,(PERSP?CP.F/dd:cam.K)*5);","const r=Math.min(PERSP?38:120,(PERSP?CP.F/dd:cam.K)*8);")
# floodlit landmarks: warm, shaded, high contrast instead of flat orange
rep("if(lit&&ENV.night){r=r*.95+40;g=g*.78+22;b=b*.45}","if(lit&&ENV.night){const k=.5+.62*Math.pow(Math.min(f,1.15),2.2);r=r*.66*k+34*k;g=g*.52*k+20*k;b=b*.34*k+12*k}")
# basti + gang chawls
rep('/* ---------- static scene ---------- */',open('slumgen.js',encoding='utf-8').read()+'\n/* ---------- static scene ---------- */')
rep("function windows(b,w){","function windows(b,w){if(b.style==='slum')return slumWall(b,w);if(b.style==='chawl')return chawlWall(b,w);if(b.style==='wall')return;")
rep("function facade(b,w){const K=KZ,h=b.h;","function facade(b,w){if(b.style==='slum'||b.style==='wall'||b.style==='chawl')return;const K=KZ,h=b.h;")
rep("face(roof,C(rc,1.08,1,lit&&!b.band));","face(roof,C(rc,1.08,1,lit&&!b.band));if(b.style==='slum')slumRoof(b,roof);")
rep("if(b.r!=='flat')b.rgb=[214,196,164];b.inset=insetPoly(b.pts,.7);","if(b.r!=='flat')b.rgb=[214,196,164];b.inset=insetPoly(b.pts,.7);if(b.cc)b.rgb=b.cc.slice();if(b.st==='slum'||b.st==='wall')b.inset=null;")
# engine patches
rep('PERSP=state.play&&PL.cm===0;','PERSP=false;')
rep('if(state.play&&v.x!==undefined){const dx=PL.x-v.x','if(false&&v.x!==undefined){const dx=PL.x-v.x')
rep('PEDS_NEAR=state.play?[','PEDS_NEAR=false?[')
rep("\nresize();state.w='post';setCrowd();", '\n'+heli+"\nresize();state.w='noct';state.t='night';state.s='none';setCrowd();")
open('index.html','w',encoding='utf-8').write(s)
print('ok',len(s))
