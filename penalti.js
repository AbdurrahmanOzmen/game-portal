GAMES.penalti={name:'Penaltı',icon:'⚽',sub:'Şut at, kurtarış yap',bg:'linear-gradient(135deg,#11998e,#1b5e20)',tune:[330,392,440,392,523,440,392,294],
how:'Şut: kaleye basılı tutup nişangâhı gezdir, güç imleci yeşildeyken bırak. Alttan Düz, Falso veya Aşırtma seç. Kalecilik: rakip vurunca atlayacağın noktaya hemen dokun.',
opts:[{k:'lvl',t:'Zorluk',d:1,c:[[.25,'Kolay'],[.45,'Orta'],[.65,'Zor']]},
{k:'grass',t:'Saha rengi',c:[['#238b45',''],['#14746f',''],['#8a6d2f',''],['#4a4e8c','']]},{k:'ball',t:'Top rengi',c:[['#ffffff',''],['#ffd60a',''],['#ff6b35',''],['#4cc9f0','']]}],
start(el){el.innerHTML='<div class="col" id="pm"></div><canvas width="400" height="600"></canvas><button class="alt">☰ Mod seç</button>';
const c=el.querySelector('canvas'),x=c.getContext('2d'),R=Math.random;
const LG=['BOĞAZ','TOROS','KAÇKAR','EGE','FIRAT','PERİ'],LC=['#1d4e89','#c1121f','#2e7d32','#00a6a6','#7b2cbf','#e07a00'];let lg=load('plig',{r:0,p:[0,0,0,0,0,0]}),riv,tab;const rv=()=>[0,1,2,3,4,5].filter(i=>i!=cfg.team)[lg.r%5];
const TM=['TOROS','KAÇKAR','BOĞAZ'],RN=['Çeyrek final','Yarı final','Final'];let rd=load('pkupa',0),me,cpu,turn,state,t,sw,shot,dive,k,msg,parts,raf,last,wind,gold,aim,ch,kind=0;
const lvq=()=>cfg.lvl+(cfg.flow=='kupa'?rd*.08:0),sum=a=>a.filter(Boolean).length,rnd=()=>({x:80+R()*240,y:170+R()*115});
const reset=()=>{tab=null;riv=rv();me=[];cpu=[];turn=cfg.flow=='gk'?'gk':'sh';next()};
const next=()=>{riv??=rv();wind=R()*2-1;gold={x:R()<.5?92:308,y:R()<.5?184:262};save('devam_penalti',[me,cpu,turn,cfg.flow]);t=0;sw=shot=dive=aim=null;parts=[];k={x:200,y:262,a:0,r:0};state=turn=='sh'?'ready':'wait';msg=turn=='sh'?'Tut ve yeşilde bırak':'Kalecisin, hazır ol';sfx('whistle')};
const over=()=>{const f=cfg.flow,a=me.length,b=cpu.length;if(f=='sh')return a>=5;if(f=='gk')return b>=5;const p=sum(me),q=sum(cpu);return a<=5&&b<=5?p>q+5-b||q>p+5-a:a==b&&p!=q};
const finish=()=>{save('devam_penalti',0);state='end';const f=cfg.flow,p=sum(me),q=sum(cpu);msg=f=='sh'?`${p}/5 gol`:f=='gk'?`${5-q}/5 kurtarış`:p>q?'KAZANDIN!':'Rakip kazandı';if(f=='lig'){const u=cfg.team,rest=[0,1,2,3,4,5].filter(i=>i!=u&&i!=riv).sort(()=>R()-.5);lg.p[p>q?u:riv]+=3;for(let i=0;i<4;i+=2)lg.p[rest[i+(R()<.5?1:0)]]+=3;lg.r++;const n=1+lg.p.filter(v=>v>lg.p[u]).length;tab=lg.p.map((v,i)=>[LG[i],v,i==u]).sort((a,b)=>b[1]-a[1]);if(lg.r>=5){msg=n==1?'🏆 ŞAMPİYON!':`Sezon bitti: ${n}. sıra`;lg={r:0,p:[0,0,0,0,0,0]}}else msg=`${p>q?'+3 puan':'Yenildin'} · ${n}. sıradasın`;save('plig',lg)}if(f=='kupa'){if(p>q&&rd==2){msg='🏆 ŞAMPİYON!';save('pkupa_say',load('pkupa_say',0)+1);rd=0}else if(p>q){rd++;msg=RN[rd]+' seni bekliyor!'}else{msg='Elendin!';rd=0}save('pkupa',rd)}record(f=='gk'?5-q:p)};
const P=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/600);return{x:(e.clientX-r.left-(r.width-400*s)/2)/s,y:(e.clientY-r.top-(r.height-600*s)/2)/s,t:e.timeStamp}};
const launch=(to,power,curve)=>{const inside=to.x>62&&to.x<338&&to.y>158;const post=Math.abs(to.y-150)<8&&to.x>48&&to.x<352||Math.abs(Math.abs(to.x-200)-145)<8&&to.y>150;shot={to,power,curve,inside,post,T:turn=='sh'?.8-power*.35:1-lvq()*.6};state='fly';t=0;msg='';sfx('kick')};
const tg=p=>({x:p.x,y:Math.max(110,Math.min(300,p.y-60))}),pow=()=>(1-Math.cos((t-ch)*3.2))/2;
c.onpointerdown=e=>{if(state=='end')return reset();const p=P(e);if(state=='ready'){if(p.y>540){kind=Math.min(2,p.x/133.4|0);sfx('move');return}aim=tg(p);ch=t;c.setPointerCapture(e.pointerId)}else if(turn=='gk'&&state=='fly'&&!dive)dive=p};
c.onpointermove=e=>{if(aim&&state=='ready')aim=tg(P(e))};
c.onpointercancel=()=>aim=null;
c.onpointerup=()=>{if(!aim||state!='ready')return;const power=pow(),err=Math.max(0,Math.abs(power-.7)-.1)*120,chip=kind==2,to={x:aim.x+(R()-.5)*err+wind*28,y:aim.y+(R()-.5)*err*.7-(power>.93&&!chip?75:0)};
dive=R()<lvq()*(chip?.5:kind==1?.9:1.4-power*.5)?{x:to.x+(R()-.5)*50,y:to.y+(R()-.5)*40}:chip?{x:R()<.5?85:315,y:235}:rnd();launch(to,chip?.4:power,kind==1?(to.x<200?75:-75):0);shot.chip=chip;if(chip)shot.T=1.15;aim=null};
const result=()=>{const{to,power,inside,post}=shot,saved=inside&&!post&&dive&&Math.hypot(dive.x-to.x,dive.y-to.y)<(turn=='sh'?32+(1-power)*24:55),goal=inside&&!post&&!saved;
shot.goal=goal;(turn=='sh'?me:cpu).push(goal);state='after';t=0;msg=post?'DİREK!':saved?'KURTARIŞ!':goal?'GOOOL!':'AUT!';if(turn=='sh'&&goal&&Math.hypot(to.x-gold.x,to.y-gold.y)<30){msg='TAM 90’DAN! ⭐';save('pyildiz',load('pyildiz',0)+1)}
const good=turn=='sh'?goal:!goal;sfx(good?'goal':'miss');if(good)for(let i=0;i<90;i++)parts.push({x:200,y:220,u:(R()-.5)*420,v:-R()*330,h:R()*360})};
const dot=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const line=(p,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()};
const man=(px,py,a,up,shirt,back,s=1)=>{x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);
for(const d of[-1,1]){line([[d*7,8],[d*11,28]],'#f1c27d',9);line([[d*11,28],[d*13,46]],shirt,9);line([[d*13,47],[d*19,49]],'#111',8);
const h=[d*(36-24*up),-12-58*up];line([[d*13,-26],[d*(28-10*up),-20-25*up]],shirt,11);line([[d*(28-10*up),-20-25*up],h],'#f1c27d',7);dot(...h,back?4:8,back?'#f1c27d':'#fff')}
x.fillStyle='#14213d';x.fillRect(-13,0,26,15);const g=x.createLinearGradient(-15,0,15,0);g.addColorStop(0,shirt);g.addColorStop(.5,'#fff6');g.addColorStop(1,shirt);x.fillStyle=shirt;x.beginPath();x.roundRect(-15,-33,30,36,9);x.fill();x.fillStyle=g;x.fill();
x.fillStyle='#fff';x.font='900 14px system-ui';x.textAlign='center';x.fillText(back?'10':'1',0,-12);
dot(0,-46,11,'#f1c27d');dot(0,back?-47:-52,back?11:8,'#3b2414');if(!back){dot(-4,-45,1.6,'#111');dot(4,-45,1.6,'#111')}x.restore()};
const bg=document.createElement('canvas');bg.width=400;bg.height=290;{const y=bg.getContext('2d'),g=y.createLinearGradient(0,0,0,120);g.addColorStop(0,'#030a22');g.addColorStop(1,'#2a4a8a');y.fillStyle=g;y.fillRect(0,0,400,290);
y.fillStyle='#18223f';y.fillRect(0,80,400,175);for(let r=0;r<17;r++)for(let i=0;i<58;i++){y.fillStyle=`hsl(${R()*360} 55% ${35+R()*30}%)`;y.beginPath();y.arc(i*7+(r%2)*3,88+r*10,2.6,0,7);y.fill()}
for(const a of[50,350]){const l=y.createRadialGradient(a,45,2,a,45,75);l.addColorStop(0,'#fff');l.addColorStop(.15,'#fffa');l.addColorStop(1,'#fff0');y.fillStyle=l;y.fillRect(a-75,0,150,120)}
y.fillStyle='#e63946';y.fillRect(0,255,400,35);y.fillStyle='#fff';y.font='900 17px system-ui';y.textAlign='center';y.fillText('OYUN MEYDANI    ★    OYUN MEYDANI',200,279)}
const frame=now=>{if(state=='menu'){raf=requestAnimationFrame(frame);return}const dt=$('#modal').style.display=='grid'?0:Math.min(.05,(now-(last||now))/1000);last=now;t+=dt;
if(state=='wait'&&t>1.4){state='run';t=0;msg=''}
if(state=='run'&&t>.8){const to=rnd();if(R()<.12)to.y=120;launch(to,.6,(R()-.5)*90)}
if(state=='fly'&&t>=shot.T)result();
if(state=='after'&&t>2){if(over())finish();else{if(cfg.flow=='alt'||cfg.flow=='kupa'||cfg.flow=='lig')turn=turn=='sh'?'gk':'sh';next()}}
x.drawImage(bg,0,0);x.fillStyle=cfg.grass;x.fillRect(0,290,400,310);x.fillStyle='#ffffff12';for(let i=0;i<5;i++)x.fillRect(0,300+i*i*9+i*30,400,15+i*7);
line([[0,300],[400,300]],'#fffc',3);line([[55,300],[25,360],[375,360],[345,300]],'#fffa',3);dot(200,505,5,'#fff');
const hit=shot&&state=='after'&&shot.goal?shot.to:null,w=(a,b)=>{if(!hit)return[a,b];const q=Math.exp(-((a-hit.x)**2+(b-hit.y)**2)/1800)*Math.max(0,1-t);return[a+(a-hit.x)*q*.3,b-q*18]};
for(let i=55;i<=345;i+=14.5)line(Array.from({length:11},(_,j)=>w(i,150+j*15)),'#fff4',1);for(let j=150;j<=300;j+=15)line(Array.from({length:30},(_,i)=>w(55+i*10,j)),'#fff4',1);
line([[55,300],[55,150],[345,150],[345,300]],'#fff',8);
if(dive&&(state=='fly'||state=='after')){const a=Math.max(-1.35,Math.min(1.35,(dive.x-200)/80)),q=Math.min(1,dt*(turn=='sh'?8:10));
k.x+=(dive.x-58*Math.sin(a)-k.x)*q;k.y+=(Math.min(262,dive.y+58*Math.cos(a))-k.y)*q;k.a+=(a-k.a)*q;k.r+=(1-k.r)*q}
else k.x=200+Math.sin(now/260)*7;
man(k.x,k.y,k.a,k.r,cfg.flow=='lig'?LC[cfg.team]:'#ff8c1a',false);
if(turn=='sh'&&state=='ready'){x.strokeStyle='#ffd60a';x.lineWidth=3;for(const q of[22,9]){x.beginPath();x.arc(gold.x,gold.y,q+Math.sin(now/200)*2,0,7);x.stroke()}x.fillStyle='#fff';x.font='800 15px system-ui';x.textAlign='center';x.fillText(`💨 Rüzgâr ${wind<0?'←':'→'} ${Math.round(Math.abs(wind)*5)}　⭐ ${load('pyildiz',0)}`,200,94)}
let bx=200,by=505,br=19,spin=0;
if(shot){const u=Math.min(1,state=='fly'?t/shot.T:1),{to,curve}=shot;bx=200+(to.x-200)*u+curve*Math.sin(Math.PI*u);by=505+(to.y-505)*u-(shot.chip?330:70)*u*(1-u);br=19-9*u;spin=u*14;
if(state=='after'){if(shot.goal)by=Math.min(292,to.y+260*t*t);else{const d=to.x<200?-1:1;bx=to.x+d*170*t;by=Math.min(560,to.y-90*t+420*t*t);br=10+t*4}}}
x.fillStyle='#0004';x.beginPath();x.ellipse(bx,shot?505-205*Math.min(1,state=='fly'?t/shot.T:1)+8:522,br,br*.3,0,0,7);x.fill();
dot(bx,by,br,cfg.ball);dot(bx,by,br*.32,'#1b1b1b');for(let i=0;i<5;i++)dot(bx+Math.cos(i*1.257+spin)*br*.7,by+Math.sin(i*1.257+spin)*br*.7,br*.2,'#1b1b1b');dot(bx-br*.3,by-br*.35,br*.25,'#fff8');
if(turn=='gk'){const u=state=='run'?t/.8:state=='wait'?0:1;man(120+55*u,540-30*u,0,0,cfg.flow=='lig'?LC[riv]:'#d62839',true,1.35)}
if(turn=='sh'&&state=='ready'){if(aim){x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(aim.x,aim.y,14,0,7);x.stroke();line([[aim.x-21,aim.y],[aim.x+21,aim.y]],'#fff',2);line([[aim.x,aim.y-21],[aim.x,aim.y+21]],'#fff',2);x.fillStyle='#000a';x.fillRect(50,526,300,14);x.fillStyle='#2ecc71';x.fillRect(230,526,60,14);x.fillStyle=pow()>.93?'#ef476f':'#ffd60a';x.fillRect(50+pow()*294,522,6,22)}
['Düz','Falso','Aşırtma'].forEach((n,i)=>{x.fillStyle=kind==i?'#ffd60a':'#000a';x.beginPath();x.roundRect(8+i*132,550,120,44,12);x.fill();x.fillStyle=kind==i?'#14213d':'#fff';x.font='800 16px system-ui';x.textAlign='center';x.fillText(n,68+i*132,578)})}
if(dive&&turn=='gk'&&state=='fly'){x.strokeStyle='#ffd60a';x.lineWidth=3;x.beginPath();x.arc(dive.x,dive.y,13,0,7);x.stroke()}
parts.forEach(p=>{p.v+=500*dt;p.x+=p.u*dt;p.y+=p.v*dt;x.fillStyle=`hsl(${p.h} 90% 60%)`;x.fillRect(p.x,p.y,6,9)});
x.fillStyle='#000a';x.beginPath();x.roundRect(10,8,380,62,14);x.fill();x.textAlign='left';x.font='800 16px system-ui';
[[cfg.flow=='lig'?LG[cfg.team]:'SEN',me,32],[cfg.flow=='lig'?LG[riv]:cfg.flow=='kupa'?TM[rd]:'RAKİP',cpu,56]].forEach(([n,a,y])=>{x.fillStyle='#fff';x.fillText(n,24,y+1);x.fillText(sum(a),345,y+1);const s=Math.max(0,a.length-5);for(let i=0;i<5;i++)dot(110+i*44,y-5,8,a[i+s]==null?'#fff3':a[i+s]?'#4ef0b0':'#ef476f')});
x.textAlign='center';if(cfg.flow=='kupa'){x.fillStyle='#ffd60a';x.fillText(`${RN[rd]} · Kupa ${load('pkupa_say',0)}`,200,118)}x.font='900 30px system-ui';x.lineWidth=6;x.strokeStyle='#000a';x.strokeText(msg,200,398);x.fillStyle='#fff';x.fillText(msg,200,398);if(state=='end'){x.font='800 16px system-ui';x.fillText('Yeni maç için dokun',200,575)}if(state=='end'&&tab&&cfg.flow=='lig'){x.fillStyle='#000c';x.fillRect(90,414,220,132);x.font='800 15px system-ui';tab.forEach(([n,v,my],i)=>{x.fillStyle=my?'#ffd60a':'#fff';x.fillText(`${i+1}. ${n}   ${v}`,200,434+i*20)})}
$('#score').textContent=turn=='sh'?'Şut sende':'Kaledesin';raf=requestAnimationFrame(frame)};
const pm=$('#pm'),bk=el.querySelector('button'),show=g_=>{pm.style.display=g_?'none':'';c.style.display=bk.style.display=g_?'':'none'};
const MD=[['alt','⚽','Hızlı Maç','5 şut, 5 kurtarış'],['lig','🏆','Lig','5 maçlık sezon'],['kupa','🥇','Kupa','3 turlu eleme'],['sh','🎯','Şut Antrenmanı','Sadece vur'],['gk','🧤','Kaleci Antrenmanı','Sadece kurtar']];
const menu=()=>{state='menu';cfg.team??=0;show(0);$('#score').textContent='Mod seç';pm.innerHTML=MD.map(([f,i,n,d])=>`<button class="tile" data-f="${f}" style="background:linear-gradient(135deg,#11998e,#14532d);padding:12px"><i>${i}</i><span>${n}<small>${d}</small></span></button>`).join('')+`<p class="sec">Lig takımın</p><div class="chips" style="grid-template-columns:repeat(3,1fr)">${LG.map((n,i)=>`<button data-t="${i}" style="background:${LC[i]};color:#fff;${cfg.team==i?'outline:4px solid #ffd60a':''}">${n}</button>`).join('')}</div>`};
pm.onclick=e=>{const b=e.target.closest('button');if(!b)return;const{f,t:tk}=b.dataset;if(tk!=null){cfg.team=+tk;save('ses_penalti',cfg);return menu()}cfg.flow=f;save('ses_penalti',cfg);show(1);const z=load('devam_penalti');if(z&&z[3]==f){tab=null;riv=rv();[me,cpu,turn]=z;next()}else reset()};
bk.onclick=menu;GAMES.penalti.onOpt=()=>{};menu();raf=requestAnimationFrame(frame);
return()=>cancelAnimationFrame(raf)}};
