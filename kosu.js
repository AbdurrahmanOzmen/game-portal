GAMES.kosu={name:'Simitçi Kaçışı',icon:'🥯',sub:'Zabıtadan kaç, simit topla',bg:'linear-gradient(135deg,#ff7e5f,#6a3093)',how:'Sağa sola kaydır: şerit değiştir. Yukarı: zıpla. Aşağı: kay. Tramvaydan kaç, tezgâhın üstünden atla, tentenin altından kay. Mıknatıs simit çeker, mavi kalkan bir çarpmayı affeder. Uçarken aşağı kaydırırsan inersin. Turuncu rampadan tramvayın üstüne çık. Yandan hafif çarparsan sendelersin; 8 saniye içinde yine çarparsan yakalanırsın.',
tune:[294,311,370,392,440,392,370,311,294,370,440,466,440,392,370,294],
opts:[{k:'zor',t:'Hız',d:1,c:[[.85,'Rahat'],[1,'Normal'],[1.2,'Hızlı']]},{k:'golge',t:'Gölgeler (kapatınca akıcılaşır)',c:[[1,'Açık'],[0,'Kapalı']]},{k:'sky',t:'Vakit',d:1,c:[['#8fd3ff','Gündüz'],['#f2a477','Gün batımı'],['#141c3d','Gece']]}],
start(el){el.innerHTML='<div style="position:relative;height:68dvh;border-radius:18px;overflow:hidden;touch-action:none"><div id="ov" style="position:absolute;inset:0;display:grid;place-content:center;text-align:center;font:900 26px system-ui;text-shadow:0 3px 8px #000;pointer-events:none"></div></div>';
scrollTo(0,0);const box=el.firstChild,bs=document.body.style;box.style.height=Math.round(innerHeight*.64)+'px';bs.position='fixed';bs.top=bs.left=bs.right='0';bs.overflow='hidden';box.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
const ov=$('#ov'),T=THREE,R=Math.random,W=box.clientWidth,H=box.clientHeight;
const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(W,H);ren.shadowMap.enabled=true;box.prepend(ren.domElement);const pw=box.appendChild(document.createElement('div'));pw.style.cssText='position:absolute;top:8px;left:8px;right:8px;pointer-events:none';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(62,W/H,.1,200),amb=new T.HemisphereLight(0xffffff,0x554433,.75),sun=new T.DirectionalLight(0xfff0d0,.8);sun.position.set(8,18,6);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-14,right:14,top:30,bottom:-10});sun.shadow.mapSize.set(1024,1024);sc.add(amb,sun);
const sky=()=>{sun.castShadow=cfg.golge!==0;sc.background=new T.Color(cfg.sky);sc.fog=new T.Fog(cfg.sky,35,110);const n=cfg.sky=='#141c3d';amb.intensity=n?.4:.75;sun.intensity=n?.35:.8};sky();GAMES.kosu.onOpt=sky;
const M={},mat=c=>M[c]||=new T.MeshLambertMaterial({color:c});
const add=(g,c,x,y,z,p=sc)=>{const m=new T.Mesh(g,typeof c=='object'?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const B=(w,h,d,c,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,p),C=(a,b,h,c,x,y,z,p)=>add(new T.CylinderGeometry(a,b,h,12),c,x,y,z,p),S=(r,c,x,y,z,p)=>add(new T.SphereGeometry(r,14,10),c,x,y,z,p);
const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
const road=tex(128,128,g=>{g.fillStyle='#3d3a38';g.fillRect(0,0,128,128);for(let y=0;y<8;y++)for(let x=0;x<9;x++){g.fillStyle=`hsl(25 6% ${32+R()*18}%)`;g.beginPath();g.roundRect(x*16-(y%2)*8+1,y*16+1,14,14,4);g.fill()}},3,60);
B(7.6,.2,160,new T.MeshLambertMaterial({map:road}),0,-.1,-60);for(const s of[-1,1]){B(3,.35,160,'#b8a690',s*5.3,0,-60);for(const r of[-1,1])B(.08,.02,160,'#8d9299',s*2.4+r*.6,.02,-60)}
const fronts=['#c96f4a','#e3b96a','#7fa7a0','#b9849c','#d8d0bd'].map(col=>new T.MeshLambertMaterial({map:tex(64,128,g=>{g.fillStyle=col;g.fillRect(0,0,64,128);for(let y=8;y<100;y+=24)for(let x=8;x<60;x+=20){g.fillStyle='#f4ead8';g.fillRect(x-2,y-2,14,19);g.fillStyle=R()<.35?'#ffd977':'#2c3e55';g.fillRect(x,y,10,15)}g.fillStyle='#5a2e22';g.fillRect(0,106,64,22)})}));
const houses=[];for(let i=0;i<24;i++){const s=i%2?1:-1,h=5+R()*6;houses.push(B(4,h,7.6,fronts[i%5],s*8.8,h/2,-(i>>1)*8+6))}
for(let i=0;i<12;i++){const g=new T.Group();g.position.set(i%2?5.6:-5.6,0,-(i>>1)*16+2);C(.12,.16,1.6,'#6b4a2f',0,.9,0,g);S(.8,'#3f7d3a',0,2.2,0,g);sc.add(g);houses.push(g)}C(2,2.4,14,'#c9bda4',-14,7,-95);C(0,2.6,5,'#4a5a6a',-14,16.5,-95);S(5,'#c9bda4',16,4,-100);C(.35,.45,18,'#d8cfba',23,9,-100);
const person=(shirt,pants)=>{const g=new T.Group(),j={g,leg:[],knee:[],arm:[],elb:[]};sc.add(g);
const limb=(p,x,y,r,len,col)=>{const q=new T.Group();q.position.set(x,y,0);p.add(q);C(r,r*.8,len,col,0,-len/2,0,q);return q};
for(const s of[-1,1]){const l=limb(g,s*.17,.95,.13,.46,pants),k=limb(l,0,-.46,.1,.44,pants);B(.2,.12,.38,'#222',0,-.46,-.08,k);const a=limb(g,s*.37,1.55,.09,.36,shirt),e=limb(a,0,-.36,.075,.32,shirt);S(.08,'#e0ac7e',0,-.36,0,e);j.leg.push(l);j.knee.push(k);j.arm.push(a);j.elb.push(e)}
C(.3,.23,.7,shirt,0,1.3,0,g);S(.23,'#e0ac7e',0,1.9,0,g);S(.235,'#2b1a10',0,1.96,.04,g);return j};
const torus=(c,p,x,y,z,r=.28)=>add(new T.TorusGeometry(r,r*.36,8,18),c,x,y,z,p);
const me=person('#f2efe6','#2e3f66'),vest=C(.32,.27,.45,'#c0282d',0,1.3,0,me.g);const tray=new T.Group();me.g.add(tray);C(.62,.62,.06,'#a9713c',0,2.2,0,tray);for(let i=0;i<9;i++){const a=i*.7,r=i?.36:0;torus('#c9822f',tray,Math.cos(a)*r,2.28+(i%3)*.04,Math.sin(a)*r,.15).rotation.x=1.57}
const cop=person('#1d3b72','#14213d');C(.25,.25,.14,'#14213d',0,2.14,0,cop.g);
const run=(j,p)=>{for(let i=0;i<2;i++){const f=p+i*Math.PI;j.leg[i].rotation.x=Math.sin(f)*.95;j.knee[i].rotation.x=-.2-Math.max(0,Math.cos(f))*1.5;j.arm[i].rotation.x=-Math.sin(f)*.9;j.elb[i].rotation.x=1.2}};
const noise=(d,f,v,type='bandpass',to=f)=>{if(!ac||!v)return;const t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(R()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type=type;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.value=v*.6;s.connect(q).connect(g).connect(ac.destination);s.start()};
const whistle=()=>{for(let i=0;i<9;i++)tone(i%2?2250:2400,.06,cfg.s*.6,'square',i*.045)};
let prev,floor,stumble,shake,camY,items=[],state='ready',lane,x,y,vy,slide,dist,simit,speed,gap,magnet,shield,t,dead,beat,bi,foot;
const bubble=add(new T.SphereGeometry(1.3,16,12),new T.MeshBasicMaterial({color:'#4cc9f0',transparent:true,opacity:.25}),0,1,0);
const reset=()=>{items.forEach(o=>sc.remove(o.g));items=[];lane=prev=1;floor=stumble=shake=camY=shield=0;x=y=vy=slide=dist=simit=magnet=t=dead=beat=bi=foot=0;speed=18;gap=10;state='ready';paid=fm=fever=streak=fly=cart=spring=dj=0;rt=30;rev=0;gt=12;zone(0);bird.visible=false;ov.innerHTML='Başlamak için dokun'};
const item=(type,l,z,h=0)=>{const g=new T.Group();g.position.set((l-1)*2.4,h,z);sc.add(g);
if(type=='tram'||type=='ramp'){B(2,1.9,7,type=='ramp'?'#1f6f8b':'#b3202a',0,1.25,0,g);B(2.1,.22,7.2,'#f1e3c2',0,2.31,0,g);for(let i=-2;i<3;i++)B(2.04,.7,.9,'#22384f',0,1.6,i*1.3,g);for(const q of[-.6,.6])S(.14,new T.MeshBasicMaterial({color:'#fff3a0'}),q,.7,3.52,g);if(type=='ramp'){B(1.9,.16,5,'#e8821e',0,1.15,5.8,g).rotation.x=.503;for(let i=1;i<6;i++)B(1.9,.08,.14,'#ffd166',0,2.47-i*.4,3.6+i*.73,g)}}
else if(type=='stall'){B(2,.7,1,'#8a5a2b',0,.45,0,g);for(let i=0;i<10;i++)S(.17,i%2?'#f08c1e':'#d7263d',-.75+(i%5)*.37,.9,i<5?-.2:.2,g)}
else if(type=='tente'){for(const s of[-1.05,1.05])C(.06,.06,2.6,'#555',s,1.3,0,g);for(let i=0;i<6;i++)B(.36,.9,.3,i%2?'#f4f1ea':'#1b8a5a',-.9+i*.36,1.85,0,g)}
else if(type=='simit')torus('#d99434',g,0,1,0);
else if(type=='mag'){torus('#e63946',g,0,1.1,0,.45)}else if(type=='balon'){for(let i=0;i<3;i++)S(.28,['#ff4d6d','#ffd60a','#4cc9f0'][i],(i-1)*.3,1.2+(i%2)*.3,0,g)}else if(type=='araba'){B(.9,.15,.6,'#c98f3d',0,.9,0,g);for(const a of[-.4,.4])S(.14,'#555',a,.75,0,g)}else if(type=='yay'){torus('#4ef0b0',g,0,.8,0);torus('#4ef0b0',g,0,1.2,0)}else if(type=='dolmus'||type=='van'){const v=type=='van';B(2,1.5,3.6,v?'#1d3b72':'#ffb000',0,1.15,0,g);B(2.04,.55,2.6,'#22384f',0,1.6,0,g);B(2.06,.14,3.62,v?'#ffffff':'#c0282d',0,.95,0,g);for(const a of[-.7,.7]){S(.18,new T.MeshBasicMaterial({color:v?'#4cc9f0':'#fff3a0'}),a,v?2:.9,1.82,g);S(.3,'#111111',a,.35,1.2,g)}}else S(.45,'#4cc9f0',0,1.1,0,g);
items.push({type,g})};
const row=()=>{if(fly>0)return;
if(rt<0){rt=28+R()*10;const q=R()*3|0;for(let l=0;l<3;l++)item(l==q?'stall':'van',l,-95);whistle();say('🚨 Zabıta baskını! Açık şeride geç, zıpla');return}
if(R()<Math.min(.22,.07+dist/8000)){const ty=R()<.5?'stall':'tente';for(let l=0;l<3;l++)item(ty,l,-95);say(ty=='stall'?'⬆️ Üç şerit kapalı: zıpla':'⬇️ Üç şerit kapalı: kay');gap+=4;return}
if(dist>250&&R()<.14){const l=R()*3|0;item('dolmus',l,-95);for(let i=0;i<5;i++)item('simit',(l+1)%3,-90-i*2);tone(330,.5,cfg.s,'square');tone(415,.5,cfg.s,'square');say('📯 Karşıdan dolmuş!');gap+=10;return}
const safe=R()*3|0,tr=R()<.4?R()*3|0:-1;for(let l=0;l<3;l++)if(l!=safe&&l!=tr&&R()<.8)item(['tram','stall','tente'][R()*3|0],l,-95);
if(tr>=0){item('ramp',tr,-95);item('tram',tr,-102.2);for(let i=0;i<6;i++)item('simit',tr,-94-i*2,2.4);gap+=14}
if(tr!=safe){if(R()<.14)item(['mag','mag','kalkan','kalkan','balon','araba','yay'][R()*7|0],safe,-95);else for(let i=0;i<5;i++)item('simit',safe,-90-i*2)}};
const act=d=>{if(state=='ready'){state='run';ov.innerHTML='';whistle();if(ch==2&&!dist)shield=5;return}if(state=='over'){reset();return}if(state!='run')return;
if(d<2)prev=lane;if(d==0&&lane>0)lane--;if(d==1&&lane<2)lane++;if(d<2&&prev!=lane&&items.some(o=>{const z=o.g.position.z,tr=o.type=='tram'||o.type=='ramp';return(tr||o.type=='stall'||o.type=='tente')&&!o.near&&Math.abs(o.g.position.x-(prev-1)*2.4)<1&&z>(tr?-10:-6)&&z<(tr?-3.6:-.6)&&(o.near=1)})){streak=Math.min(5,streak+1);simit+=streak;say(`⚡ Kıl payı ×${streak}: +${streak} simit`);tone(1568,.2,cfg.s,'sine')}if(d==2&&cart<=0&&fly<=0&&(y<=floor+.05||spring>0&&!dj)){if(y>floor+.05)dj=1;vy=spring>0?11:ch==3?10.5:9.5;slide=0;noise(.3,500,cfg.s,'bandpass',2200)}if(d==3&&fly>0){fly=0;shield=Math.max(shield,2.5);vy=-14;sfx('move');return}if(d==3){if(y>floor+.05)vy=-16;slide=.7;noise(.4,1500,cfg.s,'lowpass',200)}};
let s0;box.onpointerdown=e=>{if(e.target.tagName=='BUTTON')return;s0=[e.clientX,e.clientY];box.setPointerCapture(e.pointerId)};
box.onpointermove=e=>{if(!s0)return;const a=e.clientX-s0[0],b=e.clientY-s0[1];if(Math.max(Math.abs(a),Math.abs(b))>24){s0=null;act(Math.abs(a)>Math.abs(b)?(a<0?0:1):(b<0?2:3))}};
box.onpointerup=()=>{if(s0){s0=null;if(state!='run')act()}};
const key=e=>{const d=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);if(d>=0){e.preventDefault();act(d)}};addEventListener('keydown',key);
const wallet=()=>load('cuzdan',0),bank=n=>save('cuzdan',wallet()+n);
let rev=0,sz=1,ch=load('kar',0),fly=0,cart=0,spring=0,dj=0,rt=30,fm=0,fever=0,streak=0,paid=0,gt=12,zn=0,note='',tm=0,sec=0,up=load('yuk',[0,0]),q=load('gorev',[[0,0],[0,0],[0,0]]);
const say=a=>{note=a;tm=2.5},Q=[['Tek koşuda metre',500],['Toplam simit',30],['Martıdan kaç',3]];
const task=(i,v,abs)=>{const a=q[i];a[1]=abs?v:a[1]+v;if(a[1]>=Q[i][1]*(a[0]+1)){const w=25*(a[0]+1);bank(w);say(`🎯 Görev tamam! +${w} simit`);a[0]++;a[1]=0;sfx('goal');save('gorev',q)}if(!abs)save('gorev',q)};
const water=add(new T.PlaneGeometry(200,240),'#2a6f97',0,-2,-80);water.rotation.x=-1.5708;
const piers=[];for(let i=0;i<12;i++){const g=new T.Group();g.position.set(i%2?7:-7,0,-(i>>1)*16+4);B(.5,9,.5,'#d1342f',0,3,0,g);B(.15,.15,16,'#d1342f',0,5,0,g);sc.add(g);piers.push(g);houses.push(g)}
const arches=[];const prop=(x0,z)=>{const g=new T.Group();g.position.set(x0,0,z);sc.add(g);houses.push(g);return g};
for(let i=0;i<8;i++){const d=i%2?1:-1,g=prop(d*4.2,-i*12-3);C(.07,.09,3.6,'#2b2f36',0,1.8,0,g);S(.22,new T.MeshBasicMaterial({color:'#ffe9a8'}),0,3.7,0,g)}
for(let i=0;i<6;i++){const g=prop(0,-i*16-8);for(let k=0;k<13;k++)B(.3,.42,.04,['#e63946','#ffd166','#06d6a0','#4ea8de'][(i+k)%4],-4.2+k*.7,7.6-Math.sin(k/12*3.14)*.7,0,g)}
for(let i=0;i<8;i++){const g=prop((i%2?1:-1)*(5+R()),-i*12-7),col=['#d1495b','#00798c','#edae49','#6a4c93'][i%4];C(.28,.18,.8,col,0,1.1,0,g);S(.22,'#e0ac7e',0,1.75,0,g);B(.3,.7,.2,'#2e3f66',0,.45,0,g);if(i%3==0){C(.9,.02,.5,col,.7,2.2,0,g);C(.04,.04,2,'#777',.7,1.2,0,g)}}
for(let i=0;i<8;i++){const g=prop(0,-i*12);for(const d of[-4.6,4.6])B(.6,8,.6,'#b5523b',d,4,0,g);for(let k=0;k<10;k++)B(.94,.7,.6,k%2?'#f1e3c2':'#b5523b',-4.2+k*.93,8.2,0,g);arches.push(g)}
const zone=n=>{zn=n;const i=n%4,br=i==2;houses.forEach(h=>h.visible=piers.includes(h)==br);arches.forEach(a=>a.visible=i==3);water.visible=br;fronts.forEach(f=>f.color.set(['#ffffff','#9fb4d8','#ffffff','#e8b07a'][i]));say('📍 '+['Eminönü','Galata','Boğaz Köprüsü','Kapalıçarşı'][i])};
const bird=new T.Group();sc.add(bird);S(.3,'#ffffff',0,0,0,bird).scale.z=1.6;S(.18,'#ffffff',0,.15,.45,bird);C(0,.08,.3,'#f4a020',0,.12,.7,bird).rotation.x=1.57;
const wings=[-1,1].map(d=>{const w=new T.Group();bird.add(w);B(.9,.05,.4,'#cfd6de',d*.55,0,0,w);return w});
const extra=(dt,m)=>{tm-=dt;task(0,Math.floor(dist),true);const n=dist/250|0;if(n!=zn)zone(n);
if((t|0)!=sec){sec=t|0;save('devam_kosu',[dist,simit,t,paid,rev])}
gt-=dt;if(gt<0&&!bird.visible){bird.visible=true;bird.done=0;bird.position.set((lane-1)*2.4,y+1.9,-40);say('🐦 Martı! Aşağı kaydır');tone(1400,.15,cfg.s,'sawtooth');tone(1100,.25,cfg.s,'sawtooth',.18)}
if(bird.visible){const p=bird.position;p.z+=m*.6+6*dt;wings[0].rotation.z=-(wings[1].rotation.z=Math.sin(t*14)*.6);
if(p.z>0&&!bird.done){bird.done=1;if(Math.abs(p.x-x)<1.1&&!slide){const k=Math.min(5,simit-paid);simit-=k;shake=.4;say(`Martı ${k} simit kaptı!`);noise(.3,2000,cfg.s)}else task(2,1)}
if(p.z>6){bird.visible=false;gt=10+R()*8}}};
vest.material=mat(load('giyili','#c0282d'));
const CH=[['Simitçi',0,'klasik'],['Teyze',150,'mıknatıs +3 sn'],['Balıkçı',300,'kalkanla başlar'],['Astronot',600,'yüksek zıplar']];
const gear=[0,1,2,3].map(()=>{const g=new T.Group();me.g.add(g);return g});S(.27,'#c2185b',0,1.97,.05,gear[1]);B(.3,.3,.16,'#6d4c41',.45,1.1,0,gear[1]);C(.2,.36,.22,'#ffd60a',0,2.15,0,gear[2]);C(.015,.015,1.6,'#5d4037',.45,1.8,.2,gear[2]);
S(.34,new T.MeshLambertMaterial({color:'#dff4ff',transparent:true,opacity:.45}),0,1.93,0,gear[3]);B(.42,.6,.22,'#eeeeee',0,1.35,.3,gear[3]);
const wear=()=>{tray.visible=ch==0;gear.forEach((g,i)=>g.visible=ch==i)};wear();
const shop=()=>{const own=load('yelek',['#c0282d']),V=[['#c0282d',0],['#1b8a5a',50],['#6a3093',80],['#d4a017',150]];
const md=modal(`<h2>🛒 Dükkân: ${wallet()} simit</h2>${['Mıknatıs süresi','Kalkan süresi'].map((n,i)=>`<button class="alt" data-b="u${i}">${up[i]<3?`${n} artır: ${40*(up[i]+1)} simit`:n+': en üst'}</button>`).join('')}<p>Yelek rengi</p>${V.map(([c,f],i)=>`<button data-b="c${i}" style="background:${c};color:#fff">${own.includes(c)?'Giy':f+' simit'}</button>`).join('')}<p>Karakter</p>${CH.map(([n,f,d],i)=>`<button class="alt" data-b="h${i}">${n} (${d}): ${load('kar_sahip',[0]).includes(i)?(ch==i?'✓':'Seç'):f+' simit'}</button>`).join('')}<h2>🎯 Görevler</h2>${q.map((a,i)=>`<p>${Q[i][0]}: ${a[1]}/${Q[i][1]*(a[0]+1)} (ödül ${25*(a[0]+1)})</p>`).join('')}`,'Kapat');
md.onclick=e=>{const k=e.target.dataset.b;if(!k)return;const i=+k[1];if(k[0]=='u'){const f=40*(up[i]+1);if(up[i]<3&&wallet()>=f){bank(-f);up[i]++;save('yuk',up)}}else if(k[0]=='h'){const o=load('kar_sahip',[0]);if(!o.includes(i)){if(wallet()<CH[i][1])return;bank(-CH[i][1]);save('kar_sahip',[...o,i])}ch=i;save('kar',i);wear()}else{const[c,f]=V[i];if(!own.includes(c)){if(wallet()<f)return;bank(-f);save('yelek',[...own,c])}save('giyili',c);vest.material=mat(c)}shop()}};
const sb=el.appendChild(document.createElement('button'));sb.textContent='🛒 Dükkân ve görevler';sb.onclick=shop;
GAMES.kosu.revive=()=>{const cost=30+rev*60;if(rev>=2||wallet()<cost)return;bank(-cost);rev++;items.forEach(o=>sc.remove(o.g));items=[];state='run';dead=stumble=y=vy=floor=0;shield=2;gap=20;bird.visible=false;ov.innerHTML=''};
const balls=new T.Group();sc.add(balls);for(let i=0;i<5;i++){S(.42,['#ff4d6d','#ffd60a','#4cc9f0','#06d6a0','#b5179e'][i],(i-2)*.55,3.7+(i%2)*.45,0,balls);C(.015,.015,1.5,'#eeeeee',(i-2)*.25,2.8,0,balls)}
const kart=new T.Group();sc.add(kart);B(1.1,.14,1.6,'#c98f3d',0,.1,0,kart);for(const a of[-.55,.55])for(const z of[-.6,.6])S(.14,'#444444',a,.1,z,kart);
let raf,last;const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.05,(now-(last||now))/1000);last=now;
if(state=='run'){t+=dt;speed=Math.min(34,18+t*.22);const m=speed*dt*(cart>0?1.35:1)*cfg.zor;dist+=m;extra(dt,m);gap-=m;magnet-=dt;if(fly>0&&fly<=dt)shield=Math.max(shield,2.5);fly=Math.max(0,fly-dt);cart=Math.max(0,cart-dt);spring=Math.max(0,spring-dt);rt-=dt;fever=Math.max(0,fever-dt);shield=Math.max(0,shield-dt);stumble=Math.max(0,stumble-dt);slide=Math.max(0,slide-dt);if(gap<0){gap=Math.max(13,18-dist/400)+speed*.3;row()}
road.offset.y+=m*60/160;houses.forEach(h=>{h.position.z+=m;if(h.position.z>10)h.position.z-=96});
if(fly>0){y+=(7-y)*Math.min(1,dt*3);vy=0}else{vy-=28*dt;y+=vy*dt;if(y<=floor){y=floor;vy=0;dj=0}}
foot+=dt*speed*.55;if(foot>Math.PI){foot-=Math.PI;if(y<=floor&&!slide)noise(.07,350,cfg.s*.7,'lowpass')}
beat+=dt;if(beat>.23){beat=0;const p=[1,0,2,0,1,1,2,0][bi++%8];if(p==1)tone(85,.2,cfg.m*2,'sine');if(p==2)noise(.06,3200,cfg.m)}
let f=0;for(const o of items){const p=o.g.position;p.z+=m;
if(['simit','mag','kalkan','balon','araba','yay'].includes(o.type)){o.g.rotation.y+=dt*4;if(magnet>0&&o.type=='simit'&&p.z>-12){p.x+=(x-p.x)*dt*10;p.y+=(y-p.y)*dt*10;p.z+=m}
if(Math.abs(p.z)<1&&Math.abs(p.x-x)<1&&Math.abs(y-p.y)<1.5){o.gone=1;if(o.type=='simit'){simit++;task(1,1);if(fever>0)simit++;else if(++fm>=70){fm=0;fever=6;say('🔥 Fırın Ateşi! Engelleri yık, simit 2 kat');sfx('goal')}tone(1319,.12,cfg.s,'sine');tone(1976,.3,cfg.s*.7,'sine',.05)}else{sfx('merge');if(o.type=='mag')magnet=8+2*up[0]+(ch==1?3:0);else if(o.type=='kalkan')shield=10+3*up[1];else if(o.type=='balon'){fly=7;say('🎈 Balon Demeti!');for(let i=0;i<30;i++)item('simit',(i/5|0)%3,-14-i*3.5,6)}else if(o.type=='araba'){cart=8;say('🛒 Tahta Araba! Tezgâhları devir')}else{spring=8;say('👟 Yaylı Çarık! Çift zıpla')}}}}
else{if(o.type=='tram'&&!o.bell&&p.z>-35){o.bell=1;tone(988,.5,cfg.s*.5,'sine');tone(988,.5,cfg.s*.5,'sine',.25)}
const near=Math.abs(p.x-x)<1.2,d=-p.z,train=o.type=='tram'||o.type=='ramp';let hit=false;
if(train){const h=!near?0:d>=-3.6&&d<=3.6?2.42:o.type=='ramp'&&d>3.6&&d<8?2.42*(8-d)/4.4:0;if(h){if(y<h-.7)hit=true;else f=Math.max(f,h)}}
else if(o.type=='dolmus'||o.type=='van'){if(o.type=='dolmus')p.z+=9*dt;hit=near&&Math.abs(d)<1.9&&y<2.1}else hit=near&&Math.abs(d)<.6&&(o.type=='stall'?y<.85:y<1.9&&(!slide||y>.4));
if(fly>0)hit=false;if(hit&&cart>0&&o.type=='stall'){o.gone=1;sfx('kick')}else if(hit&&fever>0){o.gone=1;shake=.15;sfx('kick')}else if(hit&&t>(o.safe||0)){const soft=prev!=lane&&Math.abs(p.x-x)>.45&&Math.abs(p.x-(lane-1)*2.4)<1||o.type=='stall'&&y>.35;o.safe=t+.7;noise(.5,1200,cfg.s*1.4,'lowpass',80);tone(65,.4,cfg.s*2,'sine');shake=.45;
if(shield){shield=0;if(soft&&train)lane=prev;else o.gone=1}else if(soft&&!stumble){stumble=8;streak=0;if(train)lane=prev;whistle()}else{state='dead';whistle();break}}}
if(p.z>9)o.gone=1}
floor=f;items=items.filter(o=>o.gone?(o.g.traverse(q=>q.geometry?.dispose()),sc.remove(o.g),false):true)}
if(state=='dead'){dead+=dt;if(dead>1.3){state='over';const p=Math.floor(dist)+simit*10;record(p);bank(simit-paid);paid=simit;save('devam_kosu',0);ov.innerHTML=`Zabıta yakaladı!<br>Skor ${p}<br><small>Tekrar için dokun</small>${rev>=2?'<br><small>Devam hakkın bitti</small>':wallet()>=30+rev*60?`<br><button style="pointer-events:auto" onclick="GAMES.kosu.revive()">${30+rev*60} simitle devam et (${2-rev} hak)</button>`:''}`}}
x+=((lane-1)*2.4-x)*Math.min(1,dt*14);
me.g.position.set(x,slide&&y<=floor+.05?y+.25:y,0);me.g.rotation.x=state=='dead'||state=='over'?-Math.min(1.4,dead*5):slide&&y<=floor+.05?1.25:-.12;me.g.rotation.z=((lane-1)*2.4-x)*-.12;
if(state=='run'){run(me,t*speed*.55);if(y>floor+.05)me.leg[0].rotation.x=1.1,me.knee[0].rotation.x=-1.6}
const cz=state=='dead'||state=='over'?Math.max(1.4,6-dead*5):stumble?2.2+Math.max(0,1-stumble)*6:2.2+t*2.5;cop.g.visible=cz<7;cop.g.position.set(x+1.15,0,cz);run(cop,state=='over'?0:now/85);
balls.visible=fly>0;balls.position.set(x,y,0);sz+=((fly>0?.65:1)-sz)*Math.min(1,dt*6);me.g.scale.set(sz,sz,sz);balls.scale.set(sz,sz,sz);kart.visible=cart>0;kart.position.set(x,y,0);bubble.visible=shield>0;bubble.position.set(x,y+1.1,0);
shake=Math.max(0,shake-dt);camY+=((fly>0?y-.5:floor)-camY)*Math.min(1,dt*3);cam.position.set(x*.55+(dt?Math.sin(now/22)*shake*.4:0),4.3+camY*.8,6.2);cam.lookAt(x*.75,1.3+camY*.7,-6);
$('#score').style.whiteSpace='nowrap';$('#score').textContent=`${Math.floor(dist)} m　🥯 ${simit}　🔥${fm}/70`;pw.innerHTML=[['🎈 Balon',fly,7,'#ff4d6d'],['🛒 Araba',cart,8,'#c98f3d'],['👟 Çarık',spring,8,'#4ef0b0'],['🔥 Fırın Ateşi',fever,6,'#ff7a00'],['🧲 Mıknatıs',magnet,8+2*up[0]+(ch==1?3:0),'#e63946'],['🛡️ Kalkan',shield,10+3*up[1],'#4cc9f0'],['⚠️ Zabıta yakında',stumble,8,'#ffb938']].map(([n,v,m,c])=>v>0?`<div style="background:#000a;border-radius:10px;padding:5px 9px;margin-bottom:6px;font:800 13px system-ui">${n}: ${Math.ceil(v)} sn<div style="height:6px;background:${c};width:${v/m*100}%"></div></div>`:'').join('')+(tm>0?`<div style="background:#000c;border-radius:10px;padding:8px;text-align:center;font:800 15px system-ui">${note}</div>`:'');ren.render(sc,cam)};
reset();const z=load('devam_kosu');if(z){[dist,simit,t,paid,rev=0]=z;ov.innerHTML='Kaldığın yerden devam<br><small>Dokun</small>'}raf=requestAnimationFrame(frame);
return()=>{bs.position=bs.top=bs.left=bs.right=bs.overflow='';if(state=='run')save('devam_kosu',[dist,simit,t,paid,rev]);else if(state=='dead')save('devam_kosu',0);cancelAnimationFrame(raf);removeEventListener('keydown',key);ren.dispose();ren.forceContextLoss()}}};
