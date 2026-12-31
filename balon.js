GAMES.balon={name:'Balon Bahçesi',icon:'🫧',sub:'Nişan al, patlat',bg:'linear-gradient(135deg,#43cea2,#185a9d)',tune:[523,587,659,784,659,587,523,440],
how:'Parmağınla nişan al, bırakınca atış yapılır. Aynı renkten 3 balon patlar, bağlantısı kopanlar düşer. Alttaki küçük balona dokunarak sıradakiyle değiştir. 5 boş atışta tavan iner. Gri taş balon eşleşmez, koparınca düşer. Buz balonu yanında patlatma yapınca çözülür.',
opts:[{k:'mode',t:'Mod',c:[['bolum','Bölüm'],['sonsuz','Sonsuz']]},{k:'nisan',t:'Nişan çizgisi',c:[[90,'Uzun'],[25,'Kısa']]}],
start(el){el.innerHTML='<canvas width="400" height="640"></canvas><div class="row"><button class="alt" id="bm"></button><button class="alt" id="rb"></button><button id="yn">Yeni oyun</button></div>';
const c=el.querySelector('canvas'),x=c.getContext('2d'),R=Math.random,COL=['#ff4d6d','#ffd60a','#2ec4b6','#4895ef','#b5179e','#ff8c1a'],BOMB=6,RAIN=7;
let g,par,top,now_,nxt,score,miss,shots,shot,ang,aim,state,parts,falls,texts,shake,raf,last,msg,lv=load('balonlv',1),pw=load('balonguc',[2,2]);
const spr=[...COL,'#222','#fff','#6b737d','#bfe9ff'].map((col,i)=>{const s=document.createElement('canvas');s.width=s.height=40;const y=s.getContext('2d');let f=y.createRadialGradient(14,12,2,20,20,20);f.addColorStop(0,'#fff');f.addColorStop(.25,col);f.addColorStop(1,'#0008');y.beginPath();y.arc(20,20,19,0,7);y.fillStyle=col;y.fill();
if(i==RAIN){const r=y.createLinearGradient(0,0,40,40);COL.forEach((q,j)=>r.addColorStop(j/5,q));y.fillStyle=r;y.fill()}y.globalAlpha=.7;y.fillStyle=f;y.fill();y.globalAlpha=1;y.fillStyle='#fff';y.beginPath();y.ellipse(13,11,6,4,-.6,0,7);y.fill();if(i==BOMB){y.font='20px system-ui';y.fillText('💣',9,28)}return s});
const odd=r=>(r+par)&1,cols=r=>odd(r)?9:10,pos=(r,c)=>[20+c*40+odd(r)*20,top+20+r*35];
const nb=(r,c)=>{const o=odd(r);return[[r,c-1],[r,c+1],[r-1,c-1+o],[r-1,c+o],[r+1,c-1+o],[r+1,c+o]].filter(([a,b])=>a>=0&&b>=0&&b<cols(a))};
const get=(r,c)=>g[r]?.[c]??null,all=()=>g.flatMap((w,r)=>w.map((v,c)=>[r,c,v])).filter(a=>a[2]!=null);
const colors=()=>Math.min(6,3+(lv/3|0)),pick=()=>{const u=[...new Set(all().map(a=>a[2]).filter(v=>v<6))];return u.length?u[R()*u.length|0]:R()*colors()|0};
const row=r=>{const n=cfg.mode=='sonsuz'?5:colors(),w=[];for(let c=0;c<cols(r);c++)w[c]=R()<(lv>2?Math.min(.1,(lv-2)*.02):0)?8:R()<(lv>1?.08:0)?9:c&&R()<.4&&w[c-1]<6?w[c-1]:R()*n|0;return w};
const key=()=>'devam_balon_'+cfg.mode,keep=()=>save(key(),{g,par,top,now_,nxt,score,miss,shots});
const reset=()=>{par=0;top=50;g=[];const n=cfg.mode=='sonsuz'?5:Math.min(9,3+Math.ceil(lv/2));for(let r=0;r<n;r++)g[r]=row(r);score=miss=shots=0;now_=pick();nxt=pick();begin()};
const begin=()=>{shot=null;parts=[];falls=[];texts=[];shake=0;state='play';msg=''};
const load_=()=>{const z=load(key());if(z){({g,par,top,now_,nxt,score,miss,shots}=z);begin()}else reset()};
const floatText=(t,a,b)=>texts.push({t,x:a,y:b,l:1});
const pop=(r,c,drop)=>{const v=g[r][c],[a,b]=pos(r,c);g[r][c]=null;if(drop)falls.push({x:a,y:b,v,vx:(R()-.5)*120,vy:-80});else for(let i=0;i<8;i++)parts.push({x:a,y:b,vx:Math.cos(i*.785)*(90+R()*120),vy:Math.sin(i*.785)*(90+R()*120),l:.6,c:COL[v]||'#fff'})};
const group=(r,c,col)=>{const seen=new Set([r+','+c]),list=[[r,c]];for(const[a,b]of list)for(const[i,j]of nb(a,b))if(get(i,j)==col&&!seen.has(i+','+j)){seen.add(i+','+j);list.push([i,j])}return list};
const land=()=>{let best,d=1e9;for(let r=0;r<=g.length;r++)for(let c=0;c<cols(r);c++){if(get(r,c)!=null||r&&!nb(r,c).some(n=>get(...n)!=null))continue;const[a,b]=pos(r,c),q=Math.hypot(a-shot.x,b-shot.y);if(q<d){d=q;best=[r,c]}}
const[r,c]=best,v=shot.v;(g[r]||=[])[c]=v;shot=null;let hit=[];
if(v==BOMB){const[a,b]=pos(r,c);hit=all().filter(([i,j])=>{const[p,q]=pos(i,j);return Math.hypot(p-a,q-b)<90})}
else if(v==RAIN){const s=new Map,cs=nb(r,c).map(n=>get(...n)).filter(k=>k!=null&&k<6);for(const col of new Set(cs)){g[r][c]=col;const l=group(r,c,col);if(l.length>2)l.forEach(q=>s.set(q+'',q))}g[r][c]=cs[0]??pick();hit=[...s.values()]}
else{const l=group(r,c,v);if(l.length>2)hit=l}
if(hit.length){hit.forEach(([i,j])=>nb(i,j).forEach(([a,b])=>{if(get(a,b)==9)g[a][b]=pick()}));hit.forEach(([i,j])=>pop(i,j));const seen=new Set,list=[];(g[0]||[]).forEach((k,j)=>{if(k!=null){seen.add('0,'+j);list.push([0,j])}});for(const[a,b]of list)for(const[i,j]of nb(a,b))if(get(i,j)!=null&&!seen.has(i+','+j)){seen.add(i+','+j);list.push([i,j])}
const fl=all().filter(([i,j])=>!seen.has(i+','+j));fl.forEach(([i,j])=>pop(i,j,1));const p=hit.length*10+fl.length*25;score+=p;floatText('+'+p,...pos(r,c));shake=Math.min(.35,(hit.length+fl.length)*.03);sfx(fl.length>3?'goal':'merge')}
else{sfx('move');if(++miss>=5){miss=0;if(cfg.mode=='sonsuz'){par^=1;g.unshift(row(0))}else top+=35;shake=.3;sfx('kick')}}
while(g.length&&g[g.length-1].every(k=>k==null))g.pop();
now_=nxt;nxt=pick();record(score);
if(!all().some(a=>a[2]!=8)){if(cfg.mode=='bolum'){const s=shots<=lv+14?3:shots<=lv+24?2:1;msg='Bölüm tamam! '+'⭐'.repeat(s);state='win';pw[lv%2]++;save('balonguc',pw);save('balonlv',++lv);sfx('goal')}else{g=[row(0),row(1),row(2)]}}
else if(all().some(([i,j])=>pos(i,j)[1]>515)){state='lose';msg='Balonlar indi!';sfx('miss')}
if(state=='play')keep();else save(key(),0)};
const P=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/640);return[(e.clientX-r.left-(r.width-400*s)/2)/s,(e.clientY-r.top-(r.height-640*s)/2)/s]};
const turn=([a,b])=>ang=Math.max(-2.96,Math.min(-.18,Math.atan2(b-590,a-200)));
c.onpointerdown=e=>{const p=P(e);if(state!='play'){reset();keep();return}if(Math.hypot(p[0]-110,p[1]-608)<32){if(now_<6)[now_,nxt]=[nxt,now_];return}aim=true;turn(p);c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(aim)turn(P(e))};
c.onpointerup=()=>{if(!aim)return;aim=false;if(shot||state!='play')return;shot={x:200,y:590,vx:Math.cos(ang)*900,vy:Math.sin(ang)*900,v:now_};shots++;sfx('kick')};
const step=(s,dt)=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.x<20||s.x>380){s.vx*=-1;s.x=Math.max(20,Math.min(380,s.x))}return s.y<=top+20||all().some(([r,c])=>{const[a,b]=pos(r,c);return Math.hypot(a-s.x,b-s.y)<34})};
const power=i=>{const v=BOMB+i;if(shot||state!='play'||!pw[i]||now_>5)return;pw[i]--;save('balonguc',pw);now_=v};
el.querySelector('#bm').onclick=()=>power(0);el.querySelector('#rb').onclick=()=>power(1);el.querySelector('#yn').onclick=()=>{reset();keep()};
const bm=$('#bm'),rb=$('#rb');
const ball=(v,a,b,k=1)=>x.drawImage(spr[v],a-20*k,b-20*k,40*k,40*k);
const frame=t=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.033,(t-(last||t))/1000);last=t;
if(shot)for(let i=0;i<3&&shot;i++)if(step(shot,dt/3))land();
const sky=[['#0f2027','#2c5364'],['#41295a','#2f0743'],['#134e5e','#71b280'],['#1a2980','#26d0ce']][lv%4],f=x.createLinearGradient(0,0,0,640);f.addColorStop(0,sky[0]);f.addColorStop(1,sky[1]);x.fillStyle=f;x.fillRect(0,0,400,640);
for(let i=0;i<18;i++){x.fillStyle='#ffffff14';x.beginPath();x.arc((i*97)%400,640-((t/40*(1+i%3)+i*71)%640),4+i%5*3,0,7);x.fill()}
shake=Math.max(0,shake-dt);x.save();x.translate((R()-.5)*shake*20,(R()-.5)*shake*20);
x.fillStyle='#0006';x.fillRect(0,0,400,top);x.fillStyle='#fff6';x.fillRect(0,top-4,400,4);x.fillRect(0,535,400,2);
all().forEach(([r,c,v])=>ball(v,...pos(r,c)));
if(aim&&!shot){const s={x:200,y:590,vx:Math.cos(ang)*900,vy:Math.sin(ang)*900};for(let i=0;i<cfg.nisan;i++){if(step(s,.012))break;if(i%3==0){x.fillStyle=COL[now_]||'#fff';x.beginPath();x.arc(s.x,s.y,4,0,7);x.fill()}}}
if(shot)ball(shot.v,shot.x,shot.y);else ball(now_,200,590,1.15);ball(nxt,110,608,.8);
falls=falls.filter(p=>{p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;ball(p.v,p.x,p.y);return p.y<660});
parts=parts.filter(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.globalAlpha=Math.max(0,p.l/.6);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,5,0,7);x.fill();x.globalAlpha=1;return p.l>0});
x.textAlign='center';x.fillStyle='#fff';x.font='900 24px system-ui';texts=texts.filter(p=>{p.l-=dt;p.y-=40*dt;x.fillText(p.t,p.x,p.y);return p.l>0});
x.restore();x.textAlign='center';x.font='800 17px system-ui';x.fillText(`Skor ${score}`,70,30);x.fillText(cfg.mode=='bolum'?`Bölüm ${lv}`:'Sonsuz',200,30);x.fillText('⚪'.repeat(5-miss),325,30);
if(state!='play'){x.fillStyle='#000b';x.fillRect(0,250,400,130);x.fillStyle='#fff';x.font='900 30px system-ui';x.fillText(msg,200,305);x.font='700 18px system-ui';x.fillText('Devam için dokun',200,350)}
bm.textContent='💣 '+pw[0];rb.textContent='🌈 '+pw[1];$('#score').textContent=`Rekor ${load('rekor_balon',0)}`};
GAMES.balon.onOpt=q=>{if(q=='mode')load_()};load_();raf=requestAnimationFrame(frame);
return()=>{cancelAnimationFrame(raf);if(state=='play')keep()}}};
