GAMES.cay={name:'Çay Ocağı',icon:'🫖',sub:'Demle, dökmeden yetiştir',bg:'linear-gradient(135deg,#8d0801,#d4811f)',tune:[440,466,554,587,554,466,440,392],
opts:[{k:'zor',t:'Dökülme',d:1,c:[[1.3,'Az dökülür'],[1,'Normal'],[.75,'Hassas']]}],how:'DEM ve SU düğmelerini basılı tutarak bardağı doldur; müşterinin istediği rengi tuttur. Bardağa dokununca tepsiye geçer. 🥯 isteyen için simit al, oralet için Oralet düğmesine bas. 📒 veresiye ertesi gün fazlasıyla ödenir. Tepsiyi sürükleyip masaya götür. Hızlı ya da ani hareket edersen çay dökülür.',
start(el){el.innerHTML='<canvas width="400" height="640"></canvas>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random,T=[[95,150],[305,150],[95,310],[305,310]],NAMES={'-1':'Oralet',.25:'Açık',.5:'Tavşan kanı',.75:'Demli'};
let simit=0,up=load('cayup',[0,0,0]),st,lv=load('caylv',0),off,cust,tray,pos,vel,sl,sv,cup,hold,drag,money,hearts,time,spawn,state,parts,note,nt=0,snd=0,raf,last;
const goal=()=>90+lv*35,say=s=>{note=s;nt=1.6},empty=()=>({d:0,w:0}),lvl=g=>g.d+g.w,str=g=>g.d/(lvl(g)||1),color=s=>`hsl(${34-s*26} 92% ${64-s*40}%)`;
const reset=()=>{cust=[null,null,null,null];tray=[];pos=[310,495];vel=[0,0];sl=sv=0;cup=empty();hold=drag=null;money=load('caydefter',0);save('caydefter',0);simit=0;hearts=3;time=90;spawn=.5;state='play';parts=[]};
const noise=(d,f,v)=>{if(!ac||!v)return;const b=ac.createBuffer(1,ac.sampleRate*d|0,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(R()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v*.4;s.connect(q).connect(g).connect(ac.destination);s.start()};
const clink=()=>{tone(2093,.12,cfg.s*.6,'sine');tone(2637,.18,cfg.s*.4,'sine',.06)};
const P=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/640);return[(e.clientX-r.left-(r.width-400*s)/2)/s,(e.clientY-r.top-(r.height-640*s)/2)/s]};
c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
c.onpointerdown=e=>{const[a,b]=P(e);if(state!='play'){if(state=='win'){if(b<390||b>450)return;up[a<140?0:a<262?1:2]++;save('cayup',up);save('caylv',++lv)}reset();return}st=[a,b];if(b>416&&b<456){if(a<112){simit=Math.min(4,simit+1);sfx('move');return}if(a<215){if(lvl(cup)<.05){cup={d:0,w:.85,o:1};noise(.3,1200,cfg.s)}else say('Önce bardağı dök');return}}if(a>248&&b>420&&b<456){tray=[];noise(.3,500,cfg.s);return}c.setPointerCapture(e.pointerId);
if(b>562){if(a<138)hold='d';else if(a<268)hold='w';else{cup=empty();noise(.3,500,cfg.s)}}
else if(Math.hypot(a-135,b-515)<42){if(lvl(cup)>.25&&tray.length<4){tray.push(cup);cup=empty();clink()}else say(tray.length>3?'Tepsi dolu':'Bardak boş')}
else if(Math.hypot(a-pos[0],b-pos[1])<85){if(tray.length){off=[pos[0]-a,pos[1]-b];drag=[...pos]}else say('Önce bardak koy')}};
c.onpointermove=e=>{if(drag){const[a,b]=P(e);drag=[a+off[0],b+off[1]]}};
c.onpointerup=c.onpointercancel=e=>{if(drag&&e.type=='pointerup'){const[a,b]=P(e);if(Math.hypot(a-st[0],b-st[1])<8&&tray.length){tray.splice(Math.max(0,Math.min(tray.length-1,Math.round((a-pos[0]+48)/32))),1);noise(.2,600,cfg.s);say('Bardak boşaltıldı')}}hold=drag=null};
const update=dt=>{time-=dt;spawn-=dt;nt-=dt;
if(hold&&lvl(cup)<1){cup[hold]+=Math.min(1-lvl(cup),dt*(hold=='d'?.45:.6)*(1+up[0]*.25));if((snd-=dt)<0){snd=.09;noise(.12,900+lvl(cup)*1800,cfg.s)}}
if(spawn<0){const f=[0,1,2,3].filter(i=>!cust[i]);if(f.length){const i=f[R()*f.length|0],p=Math.max(17,32-lv*2)+up[2]*4;cust[i]={want:R()<.18?-1:[.25,.5,.75][R()*3|0],s:R()<.35,v:R()<.12,p,max:p,look:R()*360,no:0};tone(880,.15,cfg.s*.4,'sine')}spawn=Math.max(3,6-lv*.4)}
cust.forEach((k,i)=>{if(k){k.p-=dt;k.no-=dt;if(k.p<0){cust[i]=null;hearts--;sfx('miss');say('Müşteri kalktı!')}}});
const to=drag||[310,495],old=[...vel];for(let i=0;i<2;i++){const v=(to[i]-pos[i])*(drag?9:6);vel[i]+=(v-vel[i])*Math.min(1,dt*10);pos[i]+=vel[i]*dt}
const acc=drag?(vel[0]-old[0]+(vel[1]-old[1])*.6)/dt:0;sv+=(-70*sl-7*sv-acc*.022)*dt;sl+=sv*dt;sl=Math.max(-1.8,Math.min(1.8,sl));
if(drag&&Math.abs(sl)>cfg.zor+up[1]*.15&&tray.length){for(const g of tray){const k=Math.max(0,1-Math.max(0,Math.abs(sl)-cfg.zor)*dt*1.4/(lvl(g)||1));g.d*=k;g.w*=k}parts.push({x:pos[0]+Math.sign(sl)*50+(R()-.5)*60,y:pos[1]-30,vx:sl*90,vy:-80*R(),l:.7});if((snd-=dt)<0){snd=.15;noise(.15,1400,cfg.s)}}
if(drag)cust.forEach((k,i)=>{if(!k||!tray.length||Math.hypot(pos[0]-T[i][0],pos[1]-T[i][1]-35)>62)return;const dd=g=>k.want<0?(g.o?0:1):g.o?1:Math.abs(str(g)-k.want);let b=0;tray.forEach((g,j)=>{if(dd(g)<dd(tray[b]))b=j});const g=tray[b],d=dd(g);
if(d<.13&&lvl(g)>.35){const m=Math.round(10+(1-d/.13)*10+Math.min(1,lvl(g)/.85)*8+k.p/k.max*7);let tot=m;if(k.s&&simit>0){simit--;tot+=12}const later=Math.round(tot*1.25);if(k.v)save('caydefter',load('caydefter',0)+later);else money+=tot;tray.splice(b,1);cust[i]=null;clink();sfx('merge');say(k.v?`Deftere yazıldı: yarın +${later}₺`:`Eline sağlık! +${tot}₺`)}else if(k.no<=0){k.no=2;sfx('move');say(lvl(g)<=.35?'Bardak yarım kalmış!':'Bu benim çayım değil!')}});
if(money>=goal()){state='win';sfx('goal')}else if(hearts<=0||time<=0){state='lose';sfx('miss')}if(state!='play'){record(money);hold=drag=null}};
const box=(a,b,w,h,r,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()},oval=(a,b,w,h,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()},text=(t,a,b,s=15,col='#fff')=>{x.font=`800 ${s}px system-ui`;x.textAlign='center';x.fillStyle=col;x.fillText(t,a,b)};
const glass=(a,b,g,tilt=0,k=1)=>{x.save();x.translate(a,b);x.scale(k,k);oval(0,1,19,6,'#d9d4c7');oval(0,0,13,4,'#fff');
const path=()=>{x.beginPath();x.moveTo(-9,0);x.bezierCurveTo(-18,-10,-6,-22,-8,-28);x.bezierCurveTo(-9,-34,-13,-40,-14,-44);x.lineTo(14,-44);x.bezierCurveTo(13,-40,9,-34,8,-28);x.bezierCurveTo(6,-22,18,-10,9,0);x.closePath()};
path();x.fillStyle='#ffffff2e';x.fill();if(lvl(g)>.01){x.save();x.clip();const h=-40*lvl(g);x.fillStyle=g.o?'#ff9f1c':color(str(g));x.beginPath();x.moveTo(-20,h+tilt*9);x.lineTo(20,h-tilt*9);x.lineTo(20,4);x.lineTo(-20,4);x.fill();x.restore()}
path();x.strokeStyle='#fffc';x.lineWidth=1.6;x.stroke();box(-10,-38,3,28,2,'#fff6');oval(0,-44,14,2.5,'#d4a017aa');x.restore()};
const draw=now=>{box(0,0,400,640,0,'#7b4a2d');for(let i=0;i<10;i++)for(let j=0;j<10;j++)box(i*40+1,j*40+1,38,38,3,(i+j)%2?'#c9a176':'#b88a5f');box(0,0,400,56,0,'#3b1f14');
T.forEach(([a,b],i)=>{oval(a+5,b+42,62,24,'#0003');const k=cust[i];if(k){box(a-22,b-30,44,44,16,`hsl(${k.look} 40% 40%)`);oval(a,b-44,18,19,'#e8b48a');oval(a,b-58,20,10,k.look>180?'#2b1a10':'#555');for(const d of[-7,7])oval(a+d,b-46,2.2,2.6,'#222');box(a-10,b-38,20,4,2,'#3a2416')}
oval(a,b+22,56,30,'#8a4b23');oval(a,b+17,52,26,'#c1121f');x.save();x.beginPath();x.ellipse(a,b+17,52,26,0,0,7);x.clip();for(let q=-60;q<60;q+=16){box(a+q,b-10,6,56,0,'#fff4');box(a-60,b+q/2+17,120,4,0,'#fff3')}x.restore();
if(k){const l=a<200?a+44:a-44;box(l-42,b-98,84,48,12,'#fff');glass(l-24,b-58,k.want<0?{o:1,d:0,w:.85}:{d:k.want*.85,w:(1-k.want)*.85},0,.65);text((k.s?'🥯':'')+(k.v?'📒':''),l+13,b-54,13);text(NAMES[k.want].split(' ')[0],l+13,b-70,12,'#3b1f14');box(a-30,b+52,60,7,4,'#0007');box(a-30,b+52,60*Math.max(0,k.p/k.max),7,4,k.p/k.max>.35?'#4ef0b0':'#ff4d6d')}});
box(0,412,400,228,0,'#5c3317');box(0,412,400,10,0,'#a9662f');
box(22,488,66,46,16,'#b8c0c8');box(34,458,42,32,12,'#c1121f');oval(55,458,18,6,'#8d0801');oval(55,449,5,5,'#222');x.strokeStyle='#b8c0c8';x.lineWidth=8;x.beginPath();x.moveTo(84,505);x.quadraticCurveTo(104,495,106,476);x.stroke();
for(let i=0;i<5;i++){const u=(now/900+i/5)%1;oval(55+Math.sin(u*7+i)*8,444-u*45,4+u*7,4+u*7,`rgba(255,255,255,${.3*(1-u)})`)}
if(hold){x.strokeStyle=hold=='d'?color(.85):'#bde0fe';x.lineWidth=4;x.beginPath();x.moveTo(108,470);x.quadraticCurveTo(132,458,135,500-lvl(cup)*30);x.stroke()}
glass(135,540,cup,hold?Math.sin(now/60)*.12:0,1.35);text(lvl(cup)?`Dem %${Math.round(str(cup)*100)}`:'Boş bardak',135,558,12);
const[a,b]=pos;oval(a+4,b+14,86,32,'#0005');oval(a,b+6,86,32,'#8c6a1c');oval(a,b+2,80,28,'#e0b84a');oval(a,b+2,66,21,'#c99a2e');tray.forEach((g,i)=>glass(a-48+i*32,b+6+(i%2)*9,g,sl,.82));
box(a-45,b+42,90,8,4,'#0007');box(a-45,b+42,90*Math.min(1,Math.abs(sl)),8,4,Math.abs(sl)>.75?'#ff4d6d':'#4ef0b0');
[['DEM',15,120,'#8d0801'],['SU',145,116,'#1d6fa5'],['DÖK',275,110,'#555']].forEach(([t,q,w,col],i)=>{const on=hold==['d','w'][i];box(q,572,w,58,16,'#0006');box(q,on?570:566,w,56,16,col);text(t,q+w/2,602,22)});
box(20,420,88,32,12,'#000a');text(`🥯 Simit ${simit}`,64,441,13);box(118,420,92,32,12,'#000a');text('🍊 Oralet',164,441,13);if(tray.length){box(250,422,136,32,12,'#000a');text('🗑 Tepsiyi boşalt',318,443,13)}parts.forEach(p=>oval(p.x,p.y,4,5,color(.6)));
text(`Gün ${lv+1}`,48,35);text(`${money}/${goal()}₺`,160,35,17,'#ffe08a');text(`⏱ ${Math.max(0,Math.ceil(time))}`,265,35);text('❤️'.repeat(Math.max(0,hearts)),350,35,13);
if(nt>0){box(60,378,280,30,12,'#000c');text(note,200,399)}
if(state!='play'){box(30,230,340,140,18,'#000d');text(state=='win'?'Günü kurtardın!':'Ocak kapandı',200,280,28,'#ffe08a');text(`Kazanç: ${money}₺`,200,315,18);if(state=='win'){text('Bir geliştirme seç',200,348);[['⚡ Hızlı','demlik'],['⚖️ Dengeli','tepsi'],['😊 Sabırlı','müşteri']].forEach(([m,n],i)=>{box(20+i*124,390,112,60,14,'#1d6fa5');text(m,76+i*124,416,14);text(n,76+i*124,438,14)})}else text('Devam için dokun',200,348)}};
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.033,(now-(last||now))/1000);last=now;
if(state=='play'&&dt)update(dt);parts=parts.filter(p=>{p.l-=dt;p.vy+=600*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.l>0});draw(now);$('#score').textContent=`Rekor ${load('rekor_cay',0)}₺`};
reset();raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
