GAMES.kizil={name:'Roket Üssü',icon:'🚀',sub:'Fırlat, geri getir, yakala',bg:'linear-gradient(135deg,#0f2027,#c1440e)',tune:[196,294,392,440,392,294,330,247],
opts:[{k:'zor',t:'Zorluk',c:[[1,'Normal'],[.75,'Kolay'],[1.2,'Zor']]}],how:'Kalkışta gösterge yeşildeyken AYIR’a bas (ek yakıt). İnişte ◀ ▶ ile eğ, 🔥 ile ateşle. Yavaş, dik ve hedefin üstünde in. Her görevde yeni roket açılır.',
start(el){el.innerHTML='<canvas width="400" height="640"></canvas>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random;
const K=[['Zıpzıp','Yörünge altı: karadaki piste in',80,0,0],['Atmaca 9','Denizde sallanan gemiye in',70,1,10],['Atmaca Üçlü','Yan roketler aynalı hareket eder',70,0,6],['Ay Devi','Ay yüzeyine yumuşak iniş',70,0,0],['Gümüş Dev','Yatay gel, dikleş, kule kollarına yakalan',56,0,8]];
let open=load('usacik',1),m=0,S='menu',B,fuel,t,bar,parts=[],held={},btn=[],win,msg,stars,raf,last,snd=0;
const G=()=>(m==3?22:42)*cfg.zor,padX=i=>m==2?(i?290:110):m==1?200+Math.sin(t*.9)*70:200,ground=m=>540;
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
const poly=(q,col)=>{x.fillStyle=col;x.beginPath();q.forEach((v,i)=>x[i?'lineTo':'moveTo'](v[0],v[1]));x.closePath();x.fill()},ln=(a,b,c,d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
const metal=(w,a,b,c)=>{const g=x.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,a);g.addColorStop(.35,b);g.addColorStop(1,c);return g};
const nose=(w,base,tip,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(-w,base);x.bezierCurveTo(-w,(base+tip)/2,-w*.4,tip+4,0,tip);x.bezierCurveTo(w*.4,tip+4,w,(base+tip)/2,w,base);x.fill()};
const bell=(c,w)=>poly([[c-w*.5,34],[c+w*.5,34],[c+w,43],[c-w,43]],'#4a4f57');
const ship=(a,b,ang,kind,legs,fire)=>{x.save();x.translate(a,b);x.rotate(ang);
if(fire){const L=36+R()*18,w=kind==4?13:8,g=x.createLinearGradient(0,42,0,42+L);g.addColorStop(0,'#ffffff');g.addColorStop(.25,'#ffd166');g.addColorStop(1,'rgba(255,84,0,0)');poly([[-w,42],[w,42],[0,42+L]],g);for(let i=0;i<3;i++)poly([[0,47+i*9],[w*.35,50+i*9],[0,53+i*9],[-w*.35,50+i*9]],'#ffffffbb')}
if(kind==3){for(const d of[-1,1]){ln(d*16,12,d*30,38,'#c9d0da',3);ln(d*18,30,d*28,33,'#8d949e',2);box(d*30-7,37,14,4,'#8d949e',2)}
poly([[-20,4],[-13,-4],[13,-4],[20,4],[20,26],[13,34],[-13,34],[-20,26]],metal(40,'#8a6416','#ffe08a','#9c701a'));for(let i=0;i<6;i++)ln(-17+i*6,0,-13+i*5,31,'#ffffff44',1);
poly([[-13,-4],[-17,-18],[-9,-31],[9,-31],[17,-18],[13,-4]],metal(34,'#8b929c','#ffffff','#a2abb7'));for(const d of[-6,6]){dot(d,-18,4.5,'#1d4e89');dot(d-1,-20,1.5,'#fff')}ln(8,-31,13,-42,'#cccccc',1.5);dot(14,-44,5,'#e5e7eb');bell(0,9)}
else if(kind==4){const g=metal(28,'#535b66','#f4f7fa','#747c87');box(-14,-34,28,68,g,2);nose(14,-33,-72,g);poly([[3,-33],[14,-33],[14,34],[3,34]],'#23272f');poly([[3,-33],[14,-33],[12,-48],[5,-64],[0,-72],[3,-55]],'#23272f');
for(let q=-28;q<32;q+=6)ln(3,q,14,q,'#ffffff1c',1);for(let q=-22;q<30;q+=11)ln(-14,q,3,q,'#00000033',1);for(const d of[-1,1]){poly([[d*11,-48],[d*22,-38],[d*22,-25],[d*13,-24]],'#2b3039');poly([[d*14,4],[d*27,18],[d*27,36],[d*14,33]],'#2b3039');ln(d*14,6,d*14,32,'#8b929c',1.5)}dot(-5,-46,3,'#1d4e89');bell(-8,3.5);bell(0,3.5);bell(8,3.5)}
else if(kind==0){const g=metal(20,'#98a1ad','#ffffff','#b0b9c5');box(-10,-24,20,58,g,3);poly([[-15,-27],[15,-27],[11,-18],[-11,-18]],'#59616d');nose(13,-28,-55,g);for(const d of[-6,0,6]){box(d-2,-43,4,8,'#14305c',2)}box(-10,-2,20,5,'#2563eb',0);box(-10,5,20,2,'#60a5fa',0);for(const d of[-1,1])poly([[d*10,16],[d*18,37],[d*10,34]],'#59616d');bell(0,7)}
else{const g=metal(14,'#98a1ad','#ffffff','#a9b2be');box(-7,-36,14,70,g,2);const so=x.createLinearGradient(0,0,0,34);so.addColorStop(0,'rgba(40,40,40,0)');so.addColorStop(1,'rgba(40,40,40,.45)');box(-7,0,14,34,so,0);box(-7,-38,14,12,'#1f2329',1);
for(const d of[-1,1]){const q=d>0?7:-16;box(q,-35,9,8,'#7a828e',1);for(let i=2;i<9;i+=3)ln(q+i,-35,q+i,-27,'#1f2329',1)}box(-7,-8,14,4,'#c1121f',0);box(-7,-2,14,2,'#c1121f',0);
if(kind==1){poly([[-7,-38],[-10,-45],[10,-45],[7,-38]],'#e8ecf2');nose(10,-45,-72,metal(20,'#98a1ad','#ffffff','#a9b2be'))}else nose(7,-36,-62,g);
for(const d of[-1,1]){if(legs){poly([[d*6,12],[d*9,14],[d*24,40],[d*19,41]],'#1f2329');ln(d*7,30,d*19,39,'#7a828e',2)}else box(d>0?4:-7,6,3,28,'#2b3039',1)}bell(-4.5,2.5);bell(0,2.5);bell(4.5,2.5)}x.restore()};
const stack=(a,b,q,fl)=>{if(q==2){for(const d of[-16,16])ship(a+d,b+3,0,2,0,fl);ship(a,b,0,1,0,fl)}else ship(a,b,0,q,q==3,fl)};
const draw=()=>{btn=[];const moon=m==3&&S!='menu',alt=S=='up'?Math.min(1,t/8):0,g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,moon||alt>.5?'#02030c':'#0b1d44');g.addColorStop(1,moon?'#1a1c2b':alt>.5?'#1d3f7a':'#f08a5d');x.fillStyle=g;x.fillRect(0,0,400,640);
for(let i=0;i<70;i++)dot(i*89%400,(i*157+alt*300)%520,i%9?.8:1.7,'#fff8');dot(330,90,moon?30:14,moon?'#2a7fd4':'#f4f1de');
if(S=='menu'){txt('🚀 Roket Üssü',200,46,28);K.forEach(([n,d],i)=>{const ok=i<open,y=78+i*104;box(16,y,368,92,ok?'#ffffff1c':'#0006',18);x.save();x.translate(52,y+55);x.scale(.68,.68);stack(0,0,i,0);x.restore();txt(ok?n:'🔒 Kilitli',220,y+38,20,ok?'#ffd166':'#888');txt(ok?d:'Önceki görevi tamamla',220,y+64,12,ok?'#fff':'#888');if(ok)btn.push([i,16,y,368,92])})}
else if(S=='up'){const y=470-t*34;box(150,500+t*60,100,16,'#555');stack(200,y,m,1);for(let i=4;i<14;i++)dot(200+(R()-.5)*22,y+60+i*12,4+i*.6,'#dddddd44');
txt(`İrtifa ${Math.round(t*9)} km`,200,40,20);txt('Gösterge yeşildeyken ayır',200,74,13);box(60,88,280,16,'#0008');box(60+280*.61,88,280*.18,16,'#2ecc71',0);box(56+280*bar,82,8,28,'#fff',3);key('sep','AYIR',110,552,180,62,'#c1440e')}
else{if(!moon){box(0,548,400,92,m==1?'#0c4a6e':'#3b2f2a',0);if(m==1)for(let i=0;i<9;i++)box((i*53+t*20)%430-30,556+i%3*7,26,2,'#ffffff44',1)}else{box(0,548,400,92,'#8d9099',0);for(let i=0;i<8;i++)dot(i*57+10,560+i%3*8,6+i%4*3,'#0002')}
if(m==4){box(262,230,18,318,'#5b636e');for(let y=240;y<540;y+=26){box(262,y,18,3,'#222',0)}const a=B[0].done?180:232;box(a,344,262-a,7,'#d9dee8',3);box(a,362,262-a,7,'#d9dee8',3)}
else(m==2?[0,1]:[0]).forEach(i=>{const p=padX(i),w=K[m][2];box(p-w/2,540,w,10,'#30343b');box(p-w/2,538,w,3,'#ffd166',1);dot(p-w/2+4,536,3,'#ff5a5f');dot(p+w/2-4,536,3,'#ff5a5f')});
if(S=='land'||win)B.forEach(b=>ship(b.x,b.y,b.a,m,b.y>430&&m!=4,S=='land'&&held.T&&fuel>0&&!b.done));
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
