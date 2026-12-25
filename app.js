const GAMES={},$=s=>document.querySelector(s),app=$('#app');
const load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
let ac,cur,cfg,stop,timer,step=0;
const conf=id=>Object.assign({m:.4,s:.8},...(GAMES[id].opts||[]).map(o=>({[o.k]:o.c[o.d||0][0]})),load('ses_'+id,{}));
function tone(f,d,v,type='triangle',w=0){if(!ac||v<=0)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+w;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v*.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function cheer(v){if(!ac||!v)return;const n=ac.sampleRate*1.6,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;g.gain.value=v*.6;s.connect(f).connect(g).connect(ac.destination);s.start()}
function sfx(n){const v=cfg?.s;if(n=='goal')cheer(v);({move:[220],merge:[440,660],kick:[110,70],goal:[523,659,784,1047],miss:[300,200,130],whistle:[2100,2100]})[n].forEach((f,i)=>tone(f,.18,v,'triangle',i*.09))}
function music(){clearInterval(timer);timer=setInterval(()=>{if(!cur||document.hidden||$('#modal').dataset.p&&$('#modal').style.display=='grid')return;const a=GAMES[cur].tune,n=a[step%a.length];tone(n,.3,cfg.m*.6,'sine');if(step%2)tone(n*1.5,.12,cfg.m*.25);if(step%4==0)tone(n/4,.7,cfg.m);step++},260)}
function klasik(){const c=load('ses_blok',{});delete c.mode;save('ses_blok',c)}
klasik();
function quit(){if(cur=='blok')klasik();stop?.();stop=null;clearInterval(timer);cur=null;$('#modal').style.display='none'}
const btn=(t,f,c='alt')=>`<button class="${c}" onclick="${f}">${t}</button>`;
let ip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e});
function install(){if(ip){ip.prompt();ip=null}else modal('<h2>Uygulamayı ekle</h2><p>Android: Chrome menüsü ⋮, Ana ekrana ekle.<br>iPhone: Safari Paylaş düğmesi, Ana Ekrana Ekle.</p>')}
function daily(){save('ses_blok',{...load('ses_blok',{}),mode:'gunluk'});play('blok')}
function share(){navigator.share?.({title:'Oyun Meydanı',url:location.href}).catch(()=>{})}
function home(){quit();app.innerHTML=`<h1 style="margin-top:8vh"><span style="font-size:80px">🏆</span><br>Oyun Meydanı</h1>${btn('▶ Oyna','list()','')}${btn('📅 Günün görevi','daily()')}${matchMedia('(display-mode: standalone)').matches?'':btn('📲 Uygulamayı ekle','install()')}${btn('🔗 Arkadaşınla paylaş','share()')}<footer style="margin-top:6vh;text-align:center;font-size:13px;opacity:.75">Copyright © ${new Date().getFullYear()} Oyun Meydanı<br>Powered By Abdurrahman Özmen</footer>`}
function list(){quit();app.innerHTML=`<h1>Oyunlar</h1>${Object.entries(GAMES).map(([id,g])=>`<button class="tile" style="background:${g.bg}" onclick="detail('${id}')"><i>${g.icon}</i><span>${g.name}<small>${g.sub}. Rekor: ${load('rekor_'+id,0)}</small></span></button>`).join('')}<p style="text-align:center;opacity:.7">Yakında: balon</p>${btn('Ana menü','home()')}`}
function detail(id){quit();const g=GAMES[id];app.innerHTML=`<h1><span style="font-size:72px">${g.icon}</span><br>${g.name}</h1><p style="text-align:center">Rekor: ${load('rekor_'+id,0)}　Oynanma: ${load('oyn_'+id,0)}</p>${btn('▶ Oyna',`play('${id}')`,'')}${btn('Nasıl oynanır?',`modal('<h2>Nasıl oynanır?</h2><p>'+GAMES['${id}'].how+'</p>')`)}${btn('Ayarlar',`settings('${id}')`)}${btn('Rekoru sıfırla',`save('rekor_${id}',0);detail('${id}')`)}${btn('Geri','list()')}`}
function play(id){quit();ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();cur=id;cfg=conf(id);save('son',id);save('oyn_'+id,load('oyn_'+id,0)+1);
app.innerHTML=`<div class="row">${btn('←',`detail('${id}')`)}<b id="score"></b>${btn('⏸','pause()')}${btn('⚙',`settings('${id}')`)}</div><div id="stage" class="col"></div>`;stop=GAMES[id].start($('#stage'));music()}
function record(v){if(v>load('rekor_'+cur,0))save('rekor_'+cur,v)}
function pause(){if(cur)modal(`<h2>Duraklatıldı</h2>${btn('Ana menü','home()')}`,'▶ Devam et').dataset.p=1}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function modal(h,ok='Tamam'){const m=$('#modal');m.onclick=m.oninput=null;delete m.dataset.p;m.innerHTML=`<div class="card col">${h}<button onclick="$('#modal').style.display='none'">${ok}</button></div>`;m.style.display='grid';return m}
function settings(id){const g=GAMES[id],c=cur==id?cfg:conf(id),o=g.opts||[];
const range=(k,t)=>`<label>${t}<input type="range" min="0" max="1" step=".05" value="${c[k]}" data-k="${k}"></label><div class="opt"><button class="alt" data-mute="${k}">${t}: ${c[k]?'kapat':'aç'}</button></div>`;
const m=modal(`<h2>${g.name} ayarları</h2>${range('m','Müzik')}${range('s','Efekt')}${o.map((x,j)=>`<p>${x.t}</p><div class="opt">${x.c.map(([v,l],i)=>`<button class="alt ${c[x.k]==v?'on':''}" data-o="${j}" data-i="${i}" ${l?'':`style="background:${v};height:40px"`}>${l}</button>`).join('')}</div>`).join('')}`);
const put=(k,v)=>{c[k]=v;save('ses_'+id,c)};m.oninput=e=>put(e.target.dataset.k,+e.target.value);
m.onclick=e=>{const d=e.target.dataset;if(d.mute){put(d.mute,c[d.mute]?0:.6);settings(id)}else if(d.o){const x=o[d.o];put(x.k,x.c[d.i][0]);if(cur==id)g.onOpt?.(x.k);settings(id)}}}
