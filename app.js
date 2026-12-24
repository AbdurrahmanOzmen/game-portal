const GAMES={},$=s=>document.querySelector(s),app=$('#app');
const load=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
let ac,cur,cfg,stop,timer,step=0;
const conf=id=>load('ses_'+id,{m:.4,s:.8,mOn:true,sOn:true});
function tone(f,d,v,type='triangle',when=0){if(!ac||v<=0)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v*.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function sfx(n){if(!cfg?.sOn)return;const S={move:[220],merge:[440,660],kick:[110,70],goal:[523,659,784,1047],miss:[300,200,130]};S[n].forEach((f,i)=>tone(f,.18,cfg.s,n=='kick'?'square':'triangle',i*.08))}
function music(){clearInterval(timer);if(!cur)return;const notes=GAMES[cur].tune;timer=setInterval(()=>{if(!cfg.mOn||document.hidden)return;const n=notes[step%notes.length];tone(n,.3,cfg.m*.6,'sine');if(step%4==0)tone(n/4,.6,cfg.m,'triangle');step++},260)}
function quit(){stop?.();stop=null;clearInterval(timer);cur=null}
const screen=h=>{app.innerHTML=h};
function home(){quit();screen(`<h1>🎮 Oyun Meydanı</h1><button onclick="play(load('son','penalti'))">▶ Oyna</button><button class="alt" onclick="list()">Oyunlar</button>`)}
function list(){quit();screen(`<h1>Oyunlar</h1>${Object.entries(GAMES).map(([id,g])=>`<button onclick="detail('${id}')">${g.icon} ${g.name}</button>`).join('')}${['🏃 Ray Koşusu','🧱 Blok Yerleştir','🔤 Kelime Diyarı','🫧 Balon Patlat'].map(n=>`<button class="alt" disabled>${n} (yakında)</button>`).join('')}<button class="alt" onclick="home()">Ana menü</button>`)}
function detail(id){quit();const g=GAMES[id];screen(`<h1>${g.icon}<br>${g.name}</h1><p style="text-align:center">Rekor: ${load('rekor_'+id,0)}</p><button onclick="play('${id}')">▶ Oyna</button><button class="alt" onclick="alert(GAMES['${id}'].how)">Nasıl oynanır?</button><button class="alt" onclick="settings('${id}')">Ses ayarları</button><button class="alt" onclick="save('rekor_${id}',0);detail('${id}')">Rekoru sıfırla</button><button class="alt" onclick="list()">Geri</button>`)}
function play(id){quit();ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();cur=id;cfg=conf(id);save('son',id);
screen(`<div class="row"><button class="alt" onclick="detail('${id}')">←</button><b id="score"></b><button class="alt" onclick="settings('${id}')">⚙</button></div><div id="stage" style="display:flex;flex-direction:column;gap:12px"></div>`);stop=GAMES[id].start($('#stage'));music()}
function record(v){if(v>load('rekor_'+cur,0))save('rekor_'+cur,v)}
function settings(id){const c=cur==id?cfg:conf(id),m=$('#modal');const line=(t,v,on)=>`<label>${t}<input type="range" min="0" max="1" step=".05" value="${c[v]}" data-k="${v}"></label><label><input type="checkbox" ${c[on]?'checked':''} data-k="${on}"> ${t} açık</label>`;
m.innerHTML=`<div class="card"><h2>${GAMES[id].name} sesleri</h2>${line('Müzik','m','mOn')}${line('Efekt','s','sOn')}<button>Tamam</button></div>`;m.style.display='grid';
m.oninput=e=>{const k=e.target.dataset.k;c[k]=e.target.type=='checkbox'?e.target.checked:+e.target.value;save('ses_'+id,c)};m.querySelector('button').onclick=()=>m.style.display='none'}
