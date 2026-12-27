GAMES.kizil={name:'Roket Üssü',icon:'🚀',sub:'Fırlat, geri getir, yakala',bg:'linear-gradient(135deg,#0f2027,#c1440e)',tune:[196,294,392,440,392,294,330,247],
how:'Kalkışta gösterge yeşildeyken AYIR’a bas (ek yakıt). İnişte ◀ ▶ ile eğ, 🔥 ile ateşle. Yavaş, dik ve hedefin üstünde in. Her görevde yeni roket açılır.',
start(el){el.innerHTML='<canvas width="400" height="640"></canvas>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random;
const K=[['Zıpzıp','Yörünge altı: karadaki piste in',80,0,0],['Atmaca 9','Denizde sallanan gemiye in',70,1,10],['Atmaca Üçlü','Yan roketler aynalı hareket eder',70,0,6],['Ay Devi','Ay yüzeyine yumuşak iniş',70,0,0],['Gümüş Dev','Yatay gel, dikleş, kule kollarına yakalan',56,0,8]];
let open=load('usacik',1),m=0,S='menu',B,fuel,t,bar,parts=[],held={},btn=[],win,msg,stars,raf,last,snd=0;
const G=()=>m==3?22:42,padX=i=>m==2?(i?290:110):m==1?200+Math.sin(t*.9)*70:200,ground=m=>540;
const launch=()=>{S='up';t=0;bar=0;fuel=75;parts=[];tone(880,.2,cfg.s);sfx('kick')};
const separate=()=>{const good=Math.abs(bar-.7)<.09;if(good)fuel=100;msg=good?'Kusursuz ayrılma! Yakıt tam':'Ayrılma tamam';sfx(good?'goal':'merge');S='land';t=0;
B=(m==2?[0,1]:[0]).map(i=>({x:m==2?(i?330:70):60+R()*280,y:70,vx:(R()-.5)*50,vy:35,a:m==4?(R()<.5?1.55:-1.55):(R()-.5)*.5,done:0}));if(m==2){B[1].vx=-B[0].vx;B[1].a=-B[0].a}};
const boom=(a,b,n,col)=>{for(let i=0;i<n;i++)parts.push({x:a,y:b,vx:(R()-.5)*240,vy:-R()*220,l:.5+R(),r:2+R()*5,c:col||['#ffb000','#ff5400','#777'][i%3]})};
const end=(ok,why)=>{S='end';win=ok;msg=why;held={};if(ok){sfx('goal');stars=1+(fuel>25)+(fuel>45);record(m+1);if(open<m+2){open=Math.min(5,m+2);save('usacik',open)}}else sfx('miss')};
const hiss=dt=>{if((snd-=dt)>0||!ac||!cfg.s)return;snd=.08;const b=ac.createBuffer(1,ac.sampleRate*.12|0,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=420;g.gain.value=cfg.s*.35;s.connect(f).connect(g).connect(ac.destination);s.start()};
const step=dt=>{t+=dt;
if(S=='up'){bar=(1-Math.cos(t*2.6))/2;hiss(dt);if(t>9)separate()}
if(S=='land'){const L=held.L,Rr=held.R,T=held.T&&fuel>0;if(T){fuel=Math.max(0,fuel-dt*11);hiss(dt)}
B.forEach((b,i)=>{if(b.done)return;const s=i?-1:1;b.a+=s*((Rr?1:0)-(L?1:0))*1.7*dt;if(!L&&!Rr&&m!=4)b.a*=1-dt*.9;
const th=T?100:0;b.vx+=(Math.sin(b.a)*th+s*Math.sin(t*.7)*K[m][4])*dt;b.vy+=(G()-Math.cos(b.a)*th)*dt;b.x=Math.max(14,Math.min(386,b.x+b.vx*dt));b.y=Math.max(30,b.y+b.vy*dt);
if(T)parts.push({x:b.x-Math.sin(b.a)*40,y:b.y+Math.cos(b.a)*40,vx:-Math.sin(b.a)*160+(R()-.5)*50,vy:Math.cos(b.a)*160,l:.25,r:3+R()*4,c:R()<.6?'#ffb000':'#fff3b0'});
const tower=m==4,h=tower?340:ground()-34,px=padX(i);
if(b.y>=h&&(!tower||Math.abs(b.x-px)<60||b.y>=ground()-34)){const soft=b.vy<48&&Math.abs(b.vx)<28&&Math.abs(b.a)<.2,on=Math.abs(b.x-px)<K[m][2]/2&&(!tower||b.y<h+14);
if(soft&&on){b.done=1;b.y=h;boom(b.x,b.y+34,14,'#ddd');sfx('merge')}else{boom(b.x,b.y,60);return end(0,!on?'Hedefi ıskaladın!':b.vy>=48?'Çok hızlı indin!':Math.abs(b.a)>=.2?'Eğik indin!':'Yana kayarak indin!')}}});
if(S=='land'&&B.every(b=>b.done))end(1,m==4?'KULE YAKALADI!':'İniş başarılı!')}};
const box=(a,b,w,h,col,r=6)=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()},dot=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const txt=(s,a,b,z=15,col='#fff')=>{x.font=`800 ${z}px system-ui`;x.textAlign='center';x.fillStyle=col;x.fillText(s,a,b)};
const key=(k,s,a,b,w,h,col)=>{box(a,b,w,h,col,16);txt(s,a+w/2,b+h/2+7,18);btn.push([k,a,b,w,h])};
const ship=(a,b,ang,kind,legs)=>{x.save();x.translate(a,b);x.rotate(ang);const big=kind==4,w=big?26:kind==0?18:14,g=x.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,big?'#6d7580':'#aab2bd');g.addColorStop(.4,'#fff');g.addColorStop(1,big?'#8b929c':'#c9d0da');
box(-w/2,-36,w,70,g,3);x.fillStyle=big?'#aeb6c0':'#f4f6fa';x.beginPath();x.moveTo(-w/2,-35);x.quadraticCurveTo(0,-70,w/2,-35);x.fill();
if(big){for(const d of[-1,1]){box(d*13-(d<0?9:0),-38,9,18,'#3a3f47',2);box(d*13-(d<0?11:0),12,11,22,'#3a3f47',2)}}else{box(-w/2,-36,w,10,'#222',0);box(-w/2-6,-28,6,5,'#444',1);box(w/2,-28,6,5,'#444',1)}
box(-w/2,34,w,5,'#333',1);if(legs){x.strokeStyle='#333';x.lineWidth=3;for(const d of[-1,1]){x.beginPath();x.moveTo(d*w/2,20);x.lineTo(d*(w/2+14),39);x.stroke()}}x.restore()};
const draw=()=>{btn=[];const moon=m==3&&S!='menu',alt=S=='up'?Math.min(1,t/8):0,g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,moon||alt>.5?'#02030c':'#0b1d44');g.addColorStop(1,moon?'#1a1c2b':alt>.5?'#1d3f7a':'#f08a5d');x.fillStyle=g;x.fillRect(0,0,400,640);
for(let i=0;i<70;i++)dot(i*89%400,(i*157+alt*300)%520,i%9?.8:1.7,'#fff8');dot(330,90,moon?30:14,moon?'#2a7fd4':'#f4f1de');
if(S=='menu'){txt('🚀 Roket Üssü',200,46,28);K.forEach(([n,d],i)=>{const ok=i<open,y=78+i*104;box(16,y,368,92,ok?'#ffffff1c':'#0006',18);ship(52,y+56,0,i,0);txt(ok?n:'🔒 Kilitli',220,y+38,20,ok?'#ffd166':'#888');txt(ok?d:'Önceki görevi tamamla',220,y+64,12,ok?'#fff':'#888');if(ok)btn.push([i,16,y,368,92])})}
else if(S=='up'){const y=470-t*34;box(150,500+t*60,100,16,'#555');ship(200,y,0,m,0);if(m==2)for(const d of[-18,18])ship(200+d,y+4,0,1,0);for(let i=0;i<14;i++)dot(200+(R()-.5)*16,y+44+i*9,9-i*.5,i<4?'#ffb000':'#ddd5');
txt(`İrtifa ${Math.round(t*9)} km`,200,40,20);txt('Gösterge yeşildeyken ayır',200,74,13);box(60,88,280,16,'#0008');box(60+280*.61,88,280*.18,16,'#2ecc71',0);box(56+280*bar,82,8,28,'#fff',3);key('sep','AYIR',110,552,180,62,'#c1440e')}
else{if(!moon){box(0,548,400,92,m==1?'#0c4a6e':'#3b2f2a',0);if(m==1)for(let i=0;i<9;i++)box((i*53+t*20)%430-30,556+i%3*7,26,2,'#ffffff44',1)}else{box(0,548,400,92,'#8d9099',0);for(let i=0;i<8;i++)dot(i*57+10,560+i%3*8,6+i%4*3,'#0002')}
if(m==4){box(262,230,18,318,'#5b636e');for(let y=240;y<540;y+=26){box(262,y,18,3,'#222',0)}const a=B[0].done?180:232;box(a,344,262-a,7,'#d9dee8',3);box(a,362,262-a,7,'#d9dee8',3)}
else(m==2?[0,1]:[0]).forEach(i=>{const p=padX(i),w=K[m][2];box(p-w/2,540,w,10,'#30343b');box(p-w/2,538,w,3,'#ffd166',1);dot(p-w/2+4,536,3,'#ff5a5f');dot(p+w/2-4,536,3,'#ff5a5f')});
if(S=='land'||win)B.forEach(b=>ship(b.x,b.y,b.a,m,b.y>430&&m!=4));
const b=B[0];box(10,10,150,72,'#0008',12);txt(`Dikey ${Math.round(b.vy)}`,85,32,14,b.vy<48?'#4ef0b0':'#ff6b6b');txt(`Yatay ${Math.round(b.vx)}`,85,52,14,Math.abs(b.vx)<28?'#4ef0b0':'#ff6b6b');txt(`Eğim ${Math.round(b.a*57)}°`,85,72,14,Math.abs(b.a)<.2?'#4ef0b0':'#ff6b6b');
box(240,14,146,12,'#0008');box(240,14,146*fuel/100,12,fuel>25?'#ffb347':'#ff4d4d');txt('Yakıt',313,44,12);
if(S=='land'){if(t<2.5)txt(msg,200,120,18,'#ffd166');const on=k=>held[k]?'#e8862b':'#ffffff2e';key('L','◀',12,562,104,66,on('L'));key('T','🔥',130,562,140,66,on('T'));key('R','▶',284,562,104,66,on('R'))}
else{box(30,170,340,150,'#000d',20);txt(msg,200,218,24,win?'#ffd166':'#ff6b6b');if(win)txt('⭐'.repeat(stars),200,256,26);txt(K[m][0],200,296,14,'#aab');key('again',win&&m<4?'Sonraki görev ▶':'Tekrar dene',80,340,240,56,'#c1440e');key('menu','Roket seç',120,408,160,46,'#ffffff2e')}}
parts.forEach(p=>dot(p.x,p.y,p.r*Math.min(1,p.l*2),p.c))};
const P=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/640),a=(e.clientX-r.left-(r.width-400*s)/2)/s,b=(e.clientY-r.top-(r.height-640*s)/2)/s;return btn.find(q=>a>=q[1]&&a<=q[1]+q[3]&&b>=q[2]&&b<=q[2]+q[4])?.[0]};
const ids={};c.onpointerdown=e=>{const k=P(e);if(k==null)return;c.setPointerCapture(e.pointerId);if(S=='menu'){m=k;launch()}else if(k=='sep')separate();else if(k=='menu')S='menu';else if(k=='again'){if(win&&m<4)m++;launch()}else{ids[e.pointerId]=k;held[k]=1}};
c.onpointerup=c.onpointercancel=e=>{delete held[ids[e.pointerId]];delete ids[e.pointerId]};c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.033,(now-(last||now))/1000);last=now;if(dt){step(dt);parts=parts.filter(p=>{p.l-=dt;p.vy+=120*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.l>0})}draw();$('#score').textContent=`Görev ${Math.min(5,open)}/5`};
raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
