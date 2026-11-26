import sys
s=open('index.html',encoding='utf-8').read()
hud=open('hud.js',encoding='utf-8').read()+'\n'+open('clean.js',encoding='utf-8').read()+'\n'+open('poster.js',encoding='utf-8').read()+'\n'+open('light.js',encoding='utf-8').read()+'\n'+open('slum.js',encoding='utf-8').read()
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit('COUNT %d: %s'%(s.count(a),a[:90]))
    s=s.replace(a,b)
rep('family=JetBrains+Mono:wght@400;500&display=swap','family=JetBrains+Mono:wght@400;500&family=Chakra+Petch:wght@400;500;600;700&family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@300;400;500;600&family=Poiret+One&family=Josefin+Sans:wght@300;400;600;700&display=swap')
a=s.index('<div id="hud">');b=s.index('<div id="results">')
s=s[:a]+'''<div id="hud">
  <div id="title"><div class="tt"><small>MUMBAI POLICE · AIR WING</small><b>SHIFT START</b><span>STAND BY FOR DISPATCH</span></div></div>
  <div id="topbtns"><button id="exitBtn" title="Exit"><kbd>ESC</kbd>EXIT</button><button id="muteBtn" title="Sound"><kbd>M</kbd>SOUND</button></div>
  <div id="obj"><small id="objTag">PATROL</small><b id="objT"></b><i id="objS"></i></div>
  <div id="score"><small>SCORE</small><b id="gScore">0</b></div>
  <div id="feed"></div>
  <div id="tasks"><div id="jobs"></div><div class="th"><span>TASKS</span><em id="tCount"></em></div></div>
  <div id="vitals">
    <div class="spd" id="vSpd"></div>
    <div class="vr">
      <span class="v" title="Fuel"><svg viewBox="0 0 16 16"><path d="M8 1.5C6 5 4 7.2 4 9.6A4 4 0 0 0 12 9.6C12 7.2 10 5 8 1.5Z"/></svg><b id="vFuel">100%</b></span>
      <span class="v" title="Armour"><svg viewBox="0 0 16 16"><path d="M8 1.5 13 3.5V8c0 3-2.2 5.2-5 6.5C5.2 13.2 3 11 3 8V3.5Z"/></svg><b id="vArm">100%</b></span>
      <span class="v" title="Missiles"><svg viewBox="0 0 16 16"><path d="M8 1 10 5V12L11.5 14H4.5L6 12V5Z"/></svg><b id="vMis">8/8</b></span>
      <span class="v" title="Cabin"><svg viewBox="0 0 16 16"><circle cx="8" cy="4.5" r="2.5"/><path d="M3.5 14.5C3.5 10.5 5.5 8.5 8 8.5S12.5 10.5 12.5 14.5Z"/></svg><b id="vCab">0/4</b></span>
    </div>
  </div>
  <div id="mapstrip"><div class="nums"><div><b id="nDone">000</b><small>TASKS</small></div><div><b id="nSaved">000</b><small>RESCUED</small></div><div><b id="nArr">000</b><small>STOPPED</small></div></div><div class="cs">CALLSIGN: <span id="csName">PILOT</span> · <span id="gRank">CONSTABLE</span></div></div>
  <div id="alert"><div class="al"><div id="alK"></div><div id="alT"></div><div id="alS"></div></div></div>
  <div id="prog"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" class="bg"/><circle cx="30" cy="30" r="26" id="progC"/></svg><span id="progI">+</span><div id="progT"></div></div>
  <div id="help"><span><kbd>WASD</kbd>FLY</span><span><kbd>MOUSE</kbd>AIM</span><span><kbd>LMB</kbd>GUN</span><span><kbd>RMB</kbd>MISSILE</span><span><kbd>C</kbd>CAMERA</span></div>
  <div id="joy"><div id="knob"></div></div><div id="tbtns"><button data-k="Space">GUN</button><button data-k="KeyF">MSL</button><button id="winchBtn" style="display:none">WINCH</button><button id="hornBtn" style="display:none">H</button><button id="camBtn">CAM</button></div>
  <div hidden><span id="dname"></span><div id="toast"></div><div id="mission"></div><div id="pax"><span id="paxE"></span><b id="paxN"></b><span id="paxQ"></span></div><div id="timer"><div id="timerBar"></div><span id="timerT"></span></div><div id="chal"></div><div id="meter"><div id="money"></div><div id="fares"></div></div><div id="numplate"></div><i id="speed"></i></div>
</div>
<div id="poster"><div class="pf">
  <div class="rays"></div><i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i>
  <header><small>MUMBAI POLICE · AIR WING</small><h1>CITY OF LIGHTS</h1><p>NIGHT PATROL &nbsp;·&nbsp; COLABA TO JUHU</p></header>
  <div id="pmap"></div>
  <form id="pForm" autocomplete="off"><label for="pName">CALL SIGN</label><input id="pName" maxlength="16" placeholder="PILOT"><button type="submit">TAKE OFF</button></form>
  <div class="pctl">WASD FLY &nbsp;·&nbsp; MOUSE AIM &nbsp;·&nbsp; LMB GUN &nbsp;·&nbsp; RMB MISSILE</div>
</div></div>
'''+s[b:]
css='''
/* ===== tactical stealth theme ===== */
:root{--neon:#29f3d0;--hud:"Chakra Petch","Rajdhani",ui-monospace,sans-serif;--glass:rgba(5,9,13,.72)}
.card{background:rgba(6,10,14,.82)!important;border:1px solid rgba(41,243,208,.32)!important;border-radius:4px!important;box-shadow:0 10px 30px rgba(0,0,0,.35)!important;color:#d6efeb!important;backdrop-filter:blur(6px)}
#panel h1{font-family:var(--hud)!important;font-weight:700!important;letter-spacing:.02em;color:#eafffb}
#panel h1 .mrs{font-family:var(--hud)!important;color:var(--neon)!important;font-size:12px!important;letter-spacing:.14em;text-transform:uppercase}
#panel .coord,#panel h2{color:rgba(41,243,208,.75)!important;font-family:var(--hud)!important;letter-spacing:.14em!important}
#panel .sub,#note,#toggles{color:#a9c9c4!important}
.btn{background:rgba(255,255,255,.03)!important;border:1px solid rgba(41,243,208,.25)!important;color:#cfe9e5!important;border-radius:3px!important;font-family:var(--hud)!important}
.btn:hover{border-color:var(--neon)!important}.btn.on{background:rgba(41,243,208,.12)!important;border-color:var(--neon)!important;color:#eafffb!important}
.btn small{color:#7fa8a2}
#playBtn{background:rgba(41,243,208,.12)!important;border:1px solid var(--neon)!important;color:#eafffb!important;box-shadow:0 0 18px rgba(41,243,208,.25)!important;font-family:var(--hud)!important;font-weight:600;letter-spacing:.12em;text-transform:uppercase;border-radius:3px!important}
#playBtn span{display:none}
#notes a,#note a{color:var(--neon)!important}
#namebox h3,#over h3,.rbox h3{font-family:var(--hud)!important;font-weight:700;color:#eafffb;letter-spacing:.04em}
#namebox h3 span{display:none}#namebox p,#namebox li,.rsub,.rnote{color:#a9c9c4!important}
#namebox input{background:rgba(255,255,255,.04)!important;color:#eafffb!important;-webkit-text-fill-color:#eafffb!important;border:1px solid var(--neon)!important;border-radius:3px!important;color-scheme:dark!important;font-family:var(--hud)!important}
#oStats{color:#d6efeb;font-family:var(--hud)}#oStats b{color:var(--neon)}
body.play #c{filter:contrast(1.05)}
#hud{font-family:"Barlow","Barlow Condensed",system-ui,sans-serif;color:#e8ecec;letter-spacing:.04em}
#hud kbd{display:inline-block;min-width:18px;padding:1px 5px;margin-right:6px;border:1px solid rgba(255,255,255,.55);border-radius:2px;background:rgba(255,255,255,.08);font:600 10.5px "Barlow",sans-serif;color:#fff;text-align:center;letter-spacing:.02em}
#hud .tsh,#obj,#feed,#tasks,#vitals,#mapstrip,#help,#alert{text-shadow:0 1px 2px rgba(0,0,0,.8),0 0 8px rgba(0,0,0,.45)}
body.play #hud::before{content:'';position:fixed;inset:0;pointer-events:none;background:linear-gradient(rgba(8,10,12,.42),rgba(8,10,12,0) 110px),linear-gradient(0deg,rgba(8,10,12,.42),rgba(8,10,12,0) 120px)}
@media (max-width:1180px){#help{display:none}}
#topbtns{position:absolute;left:16px;top:14px;display:flex;gap:14px;pointer-events:auto}
#topbtns button{position:static!important;background:none!important;border:0!important;color:rgba(232,236,236,.8)!important;font:600 11px "Barlow",sans-serif!important;letter-spacing:.1em;padding:0!important;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.8);box-shadow:none!important}
#topbtns button:hover{color:#fff!important}
#obj{position:absolute;left:50%;top:14px;transform:translateX(-50%);text-align:center;max-width:min(560px,calc(100% - 460px))}
#obj small{display:inline-block;font:600 10.5px "Barlow",sans-serif;letter-spacing:.22em;color:var(--c,#e8ecec);padding:0 10px;position:relative}
#obj small::before,#obj small::after{content:'';position:absolute;top:50%;width:34px;height:1px;background:var(--c,#e8ecec);opacity:.6}#obj small::before{right:100%}#obj small::after{left:100%}
#obj b{display:block;font:600 19px "Barlow Condensed","Barlow",sans-serif;letter-spacing:.04em;color:#fff;margin-top:2px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#obj i{display:block;font-style:normal;font-size:12.5px;color:rgba(232,236,236,.78);letter-spacing:.06em}
#score{position:absolute;right:16px;top:14px;display:flex;align-items:center;gap:0;background:rgba(20,24,27,.72);border:1px solid rgba(255,255,255,.08)}
#score small{font:600 10px "Barlow",sans-serif;letter-spacing:.16em;color:rgba(232,236,236,.6);padding:0 10px}
#score b{font:500 24px "Barlow Condensed",sans-serif;padding:3px 12px 3px 12px;background:rgba(255,255,255,.06);font-variant-numeric:tabular-nums;letter-spacing:.06em}
#feed{position:absolute;right:16px;top:62px;display:flex;flex-direction:column;align-items:flex-end;gap:3px}
.fl{font:500 13px "Barlow",sans-serif;letter-spacing:.08em;color:rgba(232,236,236,.82);transition:opacity .6s,transform .6s;animation:flin .25s ease}
.fl b{font-weight:600;color:#fff;margin-left:12px;font-variant-numeric:tabular-nums}.fl.out{opacity:0;transform:translateX(12px)}
@keyframes flin{from{opacity:0;transform:translateX(16px)}}
#tasks{position:absolute;right:16px;bottom:96px;width:250px;display:flex;flex-direction:column;align-items:stretch}
#jobs{display:flex;flex-direction:column;gap:4px;margin-bottom:6px}
.tr{display:flex;justify-content:flex-end;align-items:center;gap:10px;font:500 14px "Barlow",sans-serif;letter-spacing:.03em}
.tr span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:rgba(232,236,236,.88)}.tr.cur span{color:#fff;font-weight:600}
.tr b{flex:none;min-width:58px;text-align:center;padding:1px 6px;font:600 13px "Barlow",sans-serif;color:#fff;background:color-mix(in srgb,var(--c) 70%,#000 30%);border:1px solid var(--c);text-shadow:none;font-variant-numeric:tabular-nums}
.tr.none span{color:rgba(232,236,236,.5);font-size:12.5px}
.th{display:flex;justify-content:space-between;align-items:center;background:rgba(150,158,162,.38);padding:3px 10px;font:600 12px "Barlow",sans-serif;letter-spacing:.14em}
.th em{font-style:normal;color:#fff}
#vitals{position:absolute;right:16px;bottom:16px;text-align:right}
#vitals .spd{font:500 11px "Barlow",sans-serif;letter-spacing:.16em;color:rgba(232,236,236,.65);margin-bottom:6px;white-space:pre}
#vitals .vr{display:flex;gap:16px;justify-content:flex-end;align-items:center}
.v{display:flex;align-items:center;gap:5px}.v svg{width:15px;height:15px;fill:rgba(232,236,236,.75)}
.v b{font:500 19px "Barlow Condensed",sans-serif;letter-spacing:.06em;font-variant-numeric:tabular-nums;color:#fff}
.v.low svg{fill:#e5484d}.v.low b{color:#ff6b6f;animation:blink .6s infinite}
#mapstrip{position:absolute;left:16px;bottom:16px;width:min(200px,36vw);background:rgba(20,24,27,.82);border-top:3px solid #4ea1ff}
#mapstrip .nums{display:flex;justify-content:space-between;padding:4px 8px 0}
#mapstrip .nums div{text-align:center}#mapstrip .nums b{display:block;font:300 24px "Barlow Condensed",sans-serif;letter-spacing:.04em;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
#mapstrip .nums small{font:600 8.5px "Barlow",sans-serif;letter-spacing:.14em;color:rgba(232,236,236,.6)}
#mapstrip .cs{background:rgba(255,255,255,.05);margin-top:4px;padding:3px 8px;font:600 10px "Barlow",sans-serif;letter-spacing:.14em;color:#cfd8d8}
#alert{position:absolute;left:0;right:0;top:20%;display:flex;justify-content:center;pointer-events:none}
#alert .al{text-align:center;opacity:0}#alert.on .al{animation:alin 3.4s ease forwards}
@keyframes alin{0%{opacity:0;transform:translateY(-8px)}7%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}
#alK{display:inline-block;font:600 11px "Barlow",sans-serif;letter-spacing:.3em;color:var(--c);position:relative;padding:0 12px}
#alK::before,#alK::after{content:'';position:absolute;top:50%;width:60px;height:1px;background:var(--c)}#alK::before{right:100%}#alK::after{left:100%}
#alT{font:600 30px "Barlow Condensed",sans-serif;letter-spacing:.05em;color:#fff;text-transform:uppercase;margin-top:2px}#alS{font:500 13px "Barlow",sans-serif;letter-spacing:.08em;color:rgba(232,236,236,.8)}
#prog{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);width:62px;height:62px;opacity:0;transition:opacity .2s;pointer-events:none}
#prog.on{opacity:1}#prog svg{width:62px;height:62px;transform:rotate(-90deg)}
#prog circle{fill:rgba(16,20,22,.6);stroke-width:4}#prog .bg{stroke:rgba(255,255,255,.18)}#progC{fill:none!important;stroke:#3fb950;stroke-dasharray:163.4;stroke-dashoffset:163.4;stroke-linecap:butt;transition:stroke-dashoffset .1s}
#progI{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 22px "Barlow",sans-serif;color:#fff}
#progT{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:6px;white-space:pre;font:600 12px "Barlow",sans-serif;letter-spacing:.16em;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.8)}
#help{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:16px;font:600 11px "Barlow",sans-serif;letter-spacing:.1em;color:rgba(232,236,236,.85);white-space:nowrap;transition:opacity 1s;background:none!important;border:0!important;padding:0!important}
body.helpoff #help{opacity:0}
#title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .8s;pointer-events:none}
#title .tt{text-align:center;text-shadow:0 2px 6px rgba(0,0,0,.7)}
#title small{display:block;font:600 11px "Barlow",sans-serif;letter-spacing:.32em;color:#4ea1ff}#title b{display:block;font:500 46px "Barlow Condensed",sans-serif;letter-spacing:.1em;color:#fff}#title span{font:600 11px "Barlow",sans-serif;letter-spacing:.24em;color:rgba(232,236,236,.75)}
#joy{background:rgba(20,24,27,.45)!important;border:1px solid rgba(255,255,255,.5)!important}#knob{background:rgba(255,255,255,.18)!important;border:1px solid #fff!important;box-shadow:none!important}
#tbtns button{background:rgba(20,24,27,.6)!important;border:1px solid rgba(255,255,255,.4)!important;border-left:1px solid rgba(255,255,255,.4)!important;color:#fff!important;font:600 11px "Barlow",sans-serif!important;letter-spacing:.14em;border-radius:2px!important}
body.hurt #hud::after{box-shadow:inset 0 0 80px rgba(229,72,77,.32)!important}
#over{background:radial-gradient(ellipse at center,rgba(10,12,14,.55),rgba(10,12,14,.85))!important}
#over .rbox{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none;text-align:center;width:min(620px,calc(100% - 28px))!important}
#over h3{font:500 44px "Barlow Condensed",sans-serif!important;letter-spacing:.1em;color:#fff!important}
#over .rsub{font:600 11px "Barlow",sans-serif!important;letter-spacing:.3em;color:#e5484d!important;text-transform:uppercase}
#oStats{display:flex;justify-content:center;gap:28px;margin:18px 0 6px;font-family:"Barlow",sans-serif}
#oStats div{text-align:center}#oStats b{display:block;font:300 34px "Barlow Condensed",sans-serif;color:#fff!important;line-height:1}#oStats small{font:600 9.5px "Barlow",sans-serif;letter-spacing:.18em;color:rgba(232,236,236,.6)}
#oBest{font:600 11px "Barlow",sans-serif!important;letter-spacing:.2em;color:#4ea1ff!important}
#over .rbtns{justify-content:center;gap:12px}#over .btn{background:none!important;border:1px solid rgba(255,255,255,.45)!important;color:#fff!important;font:600 12px "Barlow",sans-serif!important;letter-spacing:.14em;padding:9px 18px}#over .btn.on{background:rgba(255,255,255,.12)!important}
@media (max-width:700px){#obj{top:auto;bottom:250px;max-width:calc(100% - 20px)}#obj b{font-size:16px}#tasks{display:none}#help{display:none}#feed{top:56px}#vitals{bottom:auto;top:96px;right:10px}#vitals .v b{font-size:16px}#alT{font-size:22px}#topbtns{top:10px;left:10px}#score{top:10px;right:10px}}

/* ===== City of Lights poster ===== */
#panel,#cams,#notesBtn,#notes,#hint,#tip,#namebox,#setBtn{display:none!important}
#credit{color:rgba(245,214,142,.55)!important;z-index:8}#credit a{color:inherit}
#poster{position:fixed;inset:0;z-index:7;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 45%,rgba(16,23,38,.25),rgba(8,11,20,.9) 72%)}
body.play #poster{display:none}
.pf{container-type:size;position:relative;height:min(96vh,1120px);aspect-ratio:.68;max-width:96vw;display:flex;flex-direction:column;padding:2.4vh 3.2vh 1.8vh;background:linear-gradient(#0d1322,#101726 30%,#101726 75%,#0c111d);border:1px solid #F5D68E;outline:1px solid rgba(245,214,142,.35);outline-offset:7px;box-shadow:0 40px 120px rgba(0,0,0,.7);overflow:hidden;color:#F5D68E;font-family:"Josefin Sans","Barlow",sans-serif}
.pf::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.16;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.rays{position:absolute;left:50%;top:-2%;width:160%;height:42%;transform:translateX(-50%);background:repeating-conic-gradient(from 180deg at 50% 0%,rgba(229,152,56,.11) 0deg 1.6deg,transparent 1.6deg 6deg);-webkit-mask:radial-gradient(ellipse at 50% 0%,#000 10%,transparent 70%);mask:radial-gradient(ellipse at 50% 0%,#000 10%,transparent 70%);pointer-events:none}
.cn{position:absolute;width:44px;height:44px;border:1px solid rgba(245,214,142,.7);pointer-events:none}
.cn::after{content:'';position:absolute;inset:6px;border:1px solid rgba(245,214,142,.35)}
.cn.tl{left:10px;top:10px;border-right:0;border-bottom:0}.cn.tr{right:10px;top:10px;border-left:0;border-bottom:0}.cn.bl{left:10px;bottom:10px;border-right:0;border-top:0}.cn.br{right:10px;bottom:10px;border-left:0;border-top:0}
.cn.tl::after{border-right:0;border-bottom:0}.cn.tr::after{border-left:0;border-bottom:0}.cn.bl::after{border-right:0;border-top:0}.cn.br::after{border-left:0;border-top:0}
.pf header{position:relative;text-align:center;padding-top:1.2vh}
.pf header small{display:block;font:600 clamp(9px,1.3vh,13px) "Josefin Sans",sans-serif;letter-spacing:.5em;color:#E59838;padding-left:.5em}
.pf h1{margin:.6vh 0 0;font:400 min(9.2cqw,7vh)/1 "Poiret One","Josefin Sans",sans-serif;letter-spacing:.12em;padding-left:.12em;color:#F5D68E;text-shadow:0 0 18px rgba(229,152,56,.55),0 0 2px rgba(245,214,142,.9);white-space:nowrap}
.pf header p{margin:.9vh 0 0;font:300 clamp(9px,1.35vh,14px) "Josefin Sans",sans-serif;letter-spacing:.42em;padding-left:.42em;color:rgba(245,214,142,.8)}
.pf header p::before,.pf header p::after{content:'';display:inline-block;width:5vh;height:1px;background:rgba(245,214,142,.6);vertical-align:middle;margin:0 1.4vh}
#pmap{flex:1;min-height:0;margin:1vh 0}#pmap svg{width:100%;height:100%;display:block}
#pmap .dist{font:600 40px "Josefin Sans",sans-serif;letter-spacing:.38em;fill:#F5D68E;opacity:.9;text-anchor:middle;paint-order:stroke;stroke:#101726;stroke-width:9px}
#pmap .sea{font:300 42px "Josefin Sans",sans-serif;letter-spacing:.7em;fill:#F5D68E;opacity:.38;text-anchor:middle}
#pmap .pin text{font:600 27px "Josefin Sans",sans-serif;letter-spacing:.2em;fill:#F5D68E}
#pmap .rose text{font:600 30px "Josefin Sans",sans-serif;fill:#F5D68E}
#pmap .pin circle:first-child{animation:pulse 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes pulse{50%{opacity:.45;transform:scale(1.5)}}
#pForm{display:flex;align-items:center;justify-content:center;gap:1.6vh;padding-top:.6vh;border-top:1px solid rgba(245,214,142,.35)}
#pForm label{font:600 11px "Josefin Sans",sans-serif;letter-spacing:.34em;color:#E59838}
#pName{width:min(200px,36vw);background:transparent;border:0;border-bottom:1px solid #F5D68E;color:#F5D68E;-webkit-text-fill-color:#F5D68E;font:400 17px "Josefin Sans",sans-serif;letter-spacing:.24em;padding:6px 4px;text-transform:uppercase;outline:none;color-scheme:dark}
#pName::placeholder{color:rgba(245,214,142,.35);-webkit-text-fill-color:rgba(245,214,142,.35)}
#pForm button{font:700 13px "Josefin Sans",sans-serif;letter-spacing:.34em;padding:12px 18px 10px 22px;background:rgba(229,152,56,.12);color:#F5D68E;border:1px solid #F5D68E;cursor:pointer;box-shadow:0 0 24px rgba(229,152,56,.25);transition:background .2s}
#pForm button:hover,#pForm button:focus-visible{background:#E59838;color:#101726;outline:none}
.pctl{text-align:center;margin-top:1.2vh;font:400 10.5px "Josefin Sans",sans-serif;letter-spacing:.26em;color:rgba(245,214,142,.55)}
@media (max-width:700px){.pf{container-type:normal;height:100%;width:100%;max-width:none;aspect-ratio:auto;outline:0;border:0;padding:16px 12px}.pf h1{font-size:9vw!important;letter-spacing:.1em}.pctl{display:none}#pForm{flex-wrap:wrap}}
'''
rep('</style>\n</head>',css+'</style>\n</head>')
rep('// ================= end helicopter mode =================',hud+"""
$('muteBtn').onclick=()=>{G.sound=!G.sound;$('muteBtn').innerHTML='<kbd>M</kbd>'+(G.sound?'SOUND':'MUTED');if(!G.sound)rotorSound(false,0)};addEventListener('keydown',e=>{if(state.play&&e.code==='KeyM'&&!e.repeat)$('muteBtn').onclick()});
$('exitBtn').onclick=()=>stopPlay();
startPlay=(f=>function(){f();document.body.classList.remove('helpoff');clearTimeout(startPlay.h);startPlay.h=setTimeout(()=>document.body.classList.add('helpoff'),12000)})(startPlay);
// ================= end helicopter mode =================""")
open('index.html','w',encoding='utf-8').write(s)
print('ok')
