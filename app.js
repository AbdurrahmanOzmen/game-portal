const GAMES={},$=s=>document.querySelector(s),app=$('#app');
const load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
let ac,cur,cfg,stop,timer,step=0;
const conf=id=>Object.assign({m:.4,s:.8},...(GAMES[id].opts||[]).map(o=>({[o.k]:o.c[o.d||0][0]})),load('ses_'+id,{}));
function tone(f,d,v,type='triangle',w=0){if(!ac||v<=0)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+w;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v*.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function cheer(v){if(!ac||!v)return;const n=ac.sampleRate*1.6,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;g.gain.value=v*.6;s.connect(f).connect(g).connect(ac.destination);s.start()}
function sfx(n){if(load('titresim',1)&&(n=='miss'||n=='goal'||n=='kick'))navigator.vibrate?.(n=='miss'?90:35);const v=cfg?.s;if(n=='goal')cheer(v);({move:[220],merge:[440,660],kick:[110,70],goal:[523,659,784,1047],miss:[300,200,130],whistle:[2100,2100]})[n].forEach((f,i)=>tone(f,.18,v,'triangle',i*.09))}
function music(){clearInterval(timer);timer=setInterval(()=>{if(!cur||document.hidden||$('#modal').dataset.p&&$('#modal').style.display=='grid')return;const a=GAMES[cur].tune,n=a[step%a.length];tone(n,.3,cfg.m*.6,'sine');if(step%2)tone(n*1.5,.12,cfg.m*.25);if(step%4==0)tone(n/4,.7,cfg.m);step++},260)}
function klasik(){const c=load('ses_blok',{});delete c.mode;save('ses_blok',c)}
klasik();
function quit(){if(cur=='blok')klasik();stop?.();stop=null;clearInterval(timer);cur=null;$('#modal').style.display='none'}
const btn=(t,f,c='alt')=>`<button class="${c}" onclick="${f}">${t}</button>`;
let ip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e});
function install(){if(ip){ip.prompt();ip=null}else modal('<h2>Uygulamayı Yükle</h2><p>Android: Chrome menüsü ⋮, Ana ekrana ekle.<br>iPhone: Safari Paylaş düğmesi, Ana Ekrana Ekle.</p>')}
function daily(){save('ses_blok',{...load('ses_blok',{}),mode:'gunluk'});play('blok')}
function share(){navigator.share?.({title:'Oyun Meydanı',url:location.href}).catch(()=>{})}
function home(){quit();view='home';const last=load('son',''),g=GAMES[last];
app.innerHTML=`<div style="text-align:center;margin:8vh 0 3vh"><img src="icon192.png" width="96" height="96" alt="" style="border-radius:26px;box-shadow:0 12px 30px #0008"><h1 style="margin:16px 0 4px">Oyun Meydanı</h1><p style="opacity:.7">${Object.keys(GAMES).length} oyun, tek meydan</p></div>
${g?`<button class="tile" style="background:${g.bg}" onclick="play('${last}')"><i>${g.icon}</i><span><small>Devam et</small>${g.name}</span></button>`:''}
${btn('▶ Oyna','list()','')}<div class="row">${btn('📅 Günün Görevi','daily()')}${btn('🎲 Sürpriz Oyun','lucky()')}</div>${btn('🏆 Başarımlar','awards()')}
<div class="row" style="margin-top:8px">${matchMedia('(display-mode: standalone)').matches?'':btn('Uygulamayı Yükle','install()','link')}${btn('Arkadaşınla Paylaş','share()','link')}${btn('Titreşim: '+(load('titresim',1)?'Açık':'Kapalı'),"save('titresim',load('titresim',1)?0:1);home()",'link')}</div>
<footer style="margin-top:auto;padding-top:24px;text-align:center;font-size:13px;opacity:.65">Copyright © ${new Date().getFullYear()} Oyun Meydanı<br>Powered By Abdurrahman Özmen</footer>`}
function list(cat=''){quit();view='list';guard();const C={aksiyon:['orman','kizil','penalti','kosu','balon','vapur','cay'],bulmaca:['lokum','2048','blok','kelime','golge','kilim']};
app.innerHTML=topbar('Oyunlar','home()')+`<div class="row">${[['','Tümü'],['aksiyon','Aksiyon'],['bulmaca','Bulmaca']].map(([k,t])=>btn(t,`list('${k}')`,cat==k?'':'alt')).join('')}</div><div class="grid2">${Object.keys(GAMES).filter(i=>!cat||C[cat].includes(i)).map(i=>`<button style="background:${GAMES[i].bg}" onclick="detail('${i}')"><i>${GAMES[i].icon}</i>${GAMES[i].name}<small>Rekor: ${load('rekor_'+i,0)}</small></button>`).join('')}</div>`}
function detail(id){quit();view='detail';cid=id;guard();const g=GAMES[id];app.innerHTML=topbar(g.name,'list()')+`<div class="hero" style="background:${g.bg}"><h1 style="font-size:72px">${g.icon}</h1><p>${g.sub}</p></div><p style="text-align:center">Rekor: ${load('rekor_'+id,0)}　Oynanma: ${load('oyn_'+id,0)}</p>${btn('▶ Oyna',`play('${id}')`,'')}${btn('Nasıl Oynanır?',`modal('<h2>Nasıl Oynanır?</h2><p>'+GAMES['${id}'].how+'</p>')`)}${btn('Ayarlar',`settings('${id}')`)}${btn('Rekoru Sıfırla',`save('rekor_${id}',0);detail('${id}')`)}`}
function play(id){quit();view='play';cid=id;guard();ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();cur=id;cfg=conf(id);save('son',id);save('oyn_'+id,load('oyn_'+id,0)+1);
app.innerHTML=`<div class="row hud">${btn('←',`detail('${id}')`)}<b id="score"></b>${btn('⏸','pause()')}${btn('⚙',`settings('${id}')`)}</div><div id="stage" class="col"></div>`;stop=GAMES[id].start($('#stage'));music();if(!load('ogr_'+id,0)){save('ogr_'+id,1);modal(`<h2>Nasıl Oynanır?</h2><p>${GAMES[id].how}</p>`,'▶ Başla')}}
function record(v){if(v>load('rekor_'+cur,0))save('rekor_'+cur,v)}
function pause(){if(cur)modal(`<h2>Duraklatıldı</h2>${btn('Ana menü','home()')}`,'▶ Devam et').dataset.p=1}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function modal(h,ok='Tamam'){const m=$('#modal');m.onclick=m.oninput=null;delete m.dataset.p;m.innerHTML=`<div class="card col">${h}<button onclick="$('#modal').style.display='none'">${ok}</button></div>`;m.style.display='grid';return m}
function settings(id){const q=GAMES[id],c=cur==id?cfg:conf(id),o=q.opts||[];
const row=(k,ic,t)=>`<div class="set"><button class="alt" data-mute="${k}">${c[k]?ic:'🔇'}</button><label>${t}<input type="range" min="0" max="1" step=".05" value="${c[k]}" data-k="${k}"></label></div>`;
const m=modal(`<h2>${q.name}</h2>${row('m','🎵','Müzik')}${row('s','🔊','Efekt')}${o.map((x,j)=>`<p class="sec">${x.t}</p><div class="chips${x.c[0][1]?'':' sw'}">${x.c.map(([v,l],i)=>`<button class="alt ${c[x.k]==v?'on':''}" data-o="${j}" data-i="${i}" ${l?'':`style="background:${v};height:44px"`}>${l||(c[x.k]==v?'✓':'')}</button>`).join('')}</div>`).join('')}`);
const put=(k,v)=>{c[k]=v;save('ses_'+id,c)};m.oninput=e=>put(e.target.dataset.k,+e.target.value);
m.onclick=e=>{const d=e.target.dataset;if(d.mute){put(d.mute,c[d.mute]?0:.6);settings(id)}else if(d.o){const x=o[d.o];put(x.k,x.c[d.i][0]);if(cur==id)q.onOpt?.(x.k);settings(id)}}}

let view='home',cid;
const guard=()=>{if(!history.state)history.pushState(1,'')},lucky=()=>{let a=load('torba',[]).filter(i=>GAMES[i]);if(!a.length)a=Object.keys(GAMES);const p=a.filter(i=>i!=load('sans','')),id=p[Math.random()*p.length|0];save('torba',a.filter(i=>i!=id));save('sans',id);play(id)};
const topbar=(t,back)=>`<div class="row top"><button class="alt" style="flex:0 0 58px" onclick="${back}">←</button><h2>${t}</h2><span style="flex:0 0 58px"></span></div>`;
addEventListener('popstate',()=>{const m=$('#modal');if(m.style.display=='grid'){m.style.display='none';return guard()}if(view=='play')detail(cid);else if(view=='detail')list();else if(view=='list')home();else history.back()});
document.head.insertAdjacentHTML('beforeend',`<style>.top{position:sticky;top:env(safe-area-inset-top);z-index:3;background:#0d1b3df2;border-radius:18px;padding:8px}
.chip{flex:0 0 auto!important;background:#ffffff1f;border-radius:20px;padding:7px 12px;font-weight:800}
.hero{position:relative;overflow:hidden;flex-shrink:0;border-radius:24px;padding:24px 12px;text-align:center;background:linear-gradient(135deg,#6a11cb,#2575fc);box-shadow:0 8px 24px #0006}.hero h1{margin:0}.hero i{position:absolute;bottom:-4px;font-style:normal;font-size:26px;opacity:.45;animation:fl 4s ease-in-out infinite alternate}@keyframes fl{to{transform:translateY(-90px) rotate(20deg)}}
.link{background:none!important;box-shadow:none!important;color:#cfdaf5;font:700 14px system-ui;text-decoration:underline}
.strip{display:flex;gap:10px;overflow-x:auto;padding-bottom:8px;flex-shrink:0}.strip button{flex:0 0 96px;height:96px;padding:6px;font-size:32px;color:#fff}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.grid2 button{color:#fff;min-height:126px}.grid2 i{display:block;font-style:normal;font-size:42px}
.strip small,.grid2 small{display:block;font-size:12px;text-shadow:0 1px 3px #000a}</style>`);

function awards(){quit();view='list';guard();const G={penalti:5,'2048':5000,kosu:3000,blok:1000,kelime:30,balon:2000,golge:20,vapur:10,kilim:10,cay:200,lokum:5000,kizil:14,orman:1000};let total=0;
const rows=Object.keys(GAMES).map(i=>{const r=load('rekor_'+i,0),n=Math.min(3,Math.floor(3*r/G[i]||0));total+=n;return`<button class="tile" style="background:${GAMES[i].bg};font-size:17px;padding:12px" onclick="detail('${i}')"><i>${GAMES[i].icon}</i><span>${GAMES[i].name} ${'★'.repeat(n)}${'☆'.repeat(3-n)}<small>Rekor ${r} · hedef ${G[i]}</small></span></button>`}).join('');
app.innerHTML=topbar('Başarımlar','home()')+`<p style="text-align:center;font-size:22px;font-weight:900">★ ${total} / ${Object.keys(GAMES).length*3}</p>`+rows}

if(typeof CanvasRenderingContext2D!='undefined')for(const k of['fillText','strokeText']){const P=CanvasRenderingContext2D.prototype,f=P[k];P[k]=function(s,x,y,m){if(!m){const t=this.getTransform(),z=Math.hypot(t.a,t.b)||1,W=this.canvas.width,X=t.a*x+t.c*y+t.e,a=this.textAlign,room=a=='center'?Math.min(2*Math.min(X,W-X),W*.84):a=='right'?X:W-X;m=Math.max(24,(room-8*z)/z)}f.call(this,s,x,y,m)}}
document.head.insertAdjacentHTML('beforeend',`<style>.hud>button{flex:0 0 52px;padding:12px 0}.hud>b{flex:1 1 0;min-width:0;white-space:normal!important;font-size:clamp(12px,3.6vw,16px);line-height:1.25}main,#stage,.tile span{min-width:0}button,p,h1,h2{overflow-wrap:break-word}</style>`);
document.head.insertAdjacentHTML('beforeend',`<style>.set{display:flex;gap:12px;align-items:center}.set button{flex:0 0 52px;padding:10px 0;font-size:22px}.set label{flex:1;font-weight:800}.sec{font-weight:800;margin-top:6px}.chips{display:grid;grid-template-columns:1fr 1fr;gap:12px}.chips button{padding:11px 6px;font-size:14px;min-width:0}.chips.sw{grid-template-columns:repeat(4,1fr)}.chips .on{background:linear-gradient(#6ff5c0,#2bbf86);box-shadow:0 5px 0 #17825a}.chips.sw .on{outline:4px solid #6ff5c0}#stage>canvas{max-width:min(100%,calc((100dvh - 130px)*.625));height:auto;max-height:none;margin:0 auto;display:block}</style>`);
