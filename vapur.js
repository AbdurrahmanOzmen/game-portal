GAMES.vapur={name:'Boğaz Kaptanı',icon:'⛴️',sub:'Vapuru sür, iskeleye yanaş',bg:'linear-gradient(135deg,#f7971e,#0b3866)',tune:[392,440,494,587,523,494,440,370],
how:'◀ ▶ dümen. ▲ ▼ makine telgrafı: tornistan, stop, ağır, yarım, tam yol. Sarı iskeleye yavaşla yanaş ve bekle. Kıyıya paralel yanaşmak ve sarsmamak bahşişi artırır. Tanker ve balıkçılardan sakın.',
start(el){el.innerHTML='<canvas width="400" height="640"></canvas>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random;
const P=['Eminönü','Üsküdar','Beşiktaş','Kadıköy','Karaköy','Kuzguncuk','Ortaköy','Beylerbeyi','Bebek','Kanlıca','Sarıyer','Beykoz'];
const COND=['Açık hava','Gün batımı','Sis','Lodos','Gece'],UP=[['Motor'],['Dümen'],['Gövde'],['Yolcu']];
const V=[['Şehir Hattı',0,1,0,1,'#c0392b'],['Deniz Otobüsü',1500,1.3,-25,.8,'#1d4e89'],['Arabalı Vapur',2500,.85,60,1.6,'#2e7d32']];
const visit=n=>{const g=load('bogiskele',[]);if(!g.includes(n))save('bogiskele',[...g,n])};let vs=load('boggemi',0),own=load('boggemiler',[0]),lv=load('boglv',0),up=load('bogup',[0,0,0,0]),cash=load('bogpara',0),S='menu',f,stops,si,H,T,Bt,D,t,wait,comfort,hull,tips,msg,nt,held={},btn=[],raf,last,cond,stars,wake,cool,cam=0;
const say=s=>{msg=s;nt=2.5},horn=()=>{tone(110,1,cfg.s,'sawtooth');tone(138,1,cfg.s*.6,'sawtooth')};
const go=()=>{let q=lv*131+7;const r=()=>(q=q*16807%2147483647)/2147483647;cond=lv%5;const n=Math.min(6,2+(lv/2|0));H=520+n*330;let prev=-1;
stops=[...Array(n)].map((_,i)=>{let k;do k=r()*12|0;while(k==prev);prev=k;const side=(i+lv)%2;return{n:P[k],x:side?340:60,y:H-520-i*330,side}});
f={x:200,y:H-200,a:-1.571,v:0,g:0,load:0};T=[...Array(1+Math.min(5,lv/2|0))].map((_,i)=>({x:i%2?236:164,y:r()*(H-500),d:i%2?-1:1,s:24+r()*20+lv}));
Bt=[...Array(2+Math.min(6,lv/2|0))].map(()=>({x:110+r()*180,y:r()*(H-400),p:r()*7}));D=[0,1].map(()=>({x:100+r()*200,y:r()*(H-300),seen:0}));
si=0;t=0;wait=0;comfort=100;hull=100+up[2]*25+V[vs][3];tips=0;wake=[];cool=0;held={};S='play';say(`Sefer ${lv+1}: ${COND[cond]}. İlk durak ${stops[0].n}`);horn()};
const done=ok=>{S=ok?'win':'lose';held={};if(ok){stars=1+(comfort>60)+(hull>=100+V[vs][3]&&t<n_()*32);tips+=stars*40;cash+=Math.round(tips);save('bogpara',cash);record(lv+1);save('boglv',++lv);sfx('goal')}else sfx('miss')},n_=()=>stops.length;
const hit=(d,why)=>{if(cool>0)return;cool=1.5;hull-=d;comfort=Math.max(0,comfort-20);f.v*=-.4;sfx('kick');say(why);if(hull<=0){msg='Vapur ağır hasar aldı';done(0)}};
const step=dt=>{t+=dt;nt-=dt;cool-=dt;const st=stops[si],rud=(held.R?1:0)-(held.L?1:0),max=(44+up[0]*9)*V[vs][2],tar=f.g<0?-20:f.g*max/3;
f.v+=(tar-f.v)*Math.min(1,dt*(.55+up[0]*.15));f.a+=rud*(.7+up[1]*.18)*Math.min(1,Math.abs(f.v)/30+.3)*dt*(f.v<-2?-1:1);
const cur=cond==3?Math.sin(t*.45)*13:4;f.x+=Math.cos(f.a)*f.v*dt+(cond==3?cur*.6*dt:0);f.y+=Math.sin(f.a)*f.v*dt+(cond==3?0:cur*dt*.6);
if(Math.abs(rud*f.v)>48)comfort=Math.max(0,comfort-dt*7);
if(f.x<46||f.x>354){f.x=Math.max(46,Math.min(354,f.x));if(Math.abs(f.v)>16)hit(12,'Kıyıya sürttün!');else f.v*=.9}f.y=Math.max(60,Math.min(H-60,f.y));
if(Math.abs(f.v)>6)wake.push({x:f.x-Math.cos(f.a)*40,y:f.y-Math.sin(f.a)*40,l:1.6});wake.forEach(w=>w.l-=dt);wake=wake.filter(w=>w.l>0);
for(const k of T){k.y+=k.d*k.s*dt;if(k.y<-120)k.y=H+100;if(k.y>H+120)k.y=-100;if(Math.abs(f.x-k.x)<30&&Math.abs(f.y-k.y)<72)hit(34,'Tankere çarptın!')}
for(const b of Bt){b.x+=Math.sin(t*.5+b.p)*9*dt;if(Math.hypot(f.x-b.x,f.y-b.y)<28)hit(15,'Balıkçı teknesine çarptın!')}
for(const d of D)if(!d.seen&&Math.hypot(f.x-d.x,f.y-d.y)<80){d.seen=1;tips+=25;sfx('merge');say('🐬 Yunuslar! Yolcular bayıldı +25₺')}
const near=Math.hypot(f.x-st.x,f.y-st.y)<46;
if(near&&Math.abs(f.v)<12){wait+=dt;if(wait>1.6){const align=Math.abs(Math.sin(f.a)),pay=Math.round((f.load*6+30)*(.5+comfort/200)+(align>.9?30:align>.7?12:0));tips+=pay;f.load=Math.round((18+(R()*20|0)+up[3]*10)*V[vs][4]);wait=0;si++;clink();visit(st.n);say(`${align>.9?'Kusursuz yanaşma! ':''}+${pay}₺`);if(si>=stops.length)done(1);else{horn();msg+=` · Sıradaki ${stops[si].n}`}}}else wait=0};
const clink=()=>{tone(1047,.15,cfg.s,'sine');tone(1568,.3,cfg.s*.7,'sine',.1)};
const box=(a,b,w,h,col,r=6)=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()},dot=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const txt=(s,a,b,z=15,col='#fff')=>{x.font=`800 ${z}px system-ui`;x.textAlign='center';x.fillStyle=col;x.fillText(s,a,b)};
const key=(k,s,a,b,w,h,col)=>{box(a,b,w,h,col,14);x.font='800 17px system-ui';x.textAlign='center';x.fillStyle='#fff';x.fillText(s,a+w/2,b+h/2+6,w-10);btn.push([k,a,b,w,h])};
const hullShape=(L,W,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(L,0);x.bezierCurveTo(L*.75,W,L*.3,W,0,W);x.lineTo(-L*.7,W);x.quadraticCurveTo(-L,W*.8,-L,0);x.quadraticCurveTo(-L,-W*.8,-L*.7,-W);x.lineTo(0,-W);x.bezierCurveTo(L*.3,-W,L*.75,-W,L,0);x.fill()};
const ferry=(a,b,ang,n)=>{x.save();x.translate(a+5,b+7);x.rotate(ang);hullShape(46,18,'#0005');x.restore();x.save();x.translate(a,b);x.rotate(ang);hullShape(46,18,'#1c2b3a');hullShape(43,16,V[vs][5]);hullShape(41,14,'#f7f5ee');box(-30,-11,56,22,'#e9e4d4',8);
for(let i=-24;i<22;i+=7){box(i,-10.5,4,3,'#1d4e89',1);box(i,7.5,4,3,'#1d4e89',1)}box(-22,-8,38,16,'#fffdf6',6);box(14,-7,9,14,'#2b4b6f',3);for(const q of[-8]){dot(q,0,7.5,'#f2a900');dot(q,0,5,'#1c1c1c');dot(q,0,2.5,'#555')}
for(let i=0;i<Math.min(14,n/3);i++)dot(-37+(i%3)*3.5,-8+(i*5)%17,1.8,['#e63946','#457b9d','#2a9d8f','#ffb703'][i%4]);dot(34,-7,2.2,'#2ecc71');dot(34,7,2.2,'#ff4d4d');box(-34,-1,12,2,'#c0392b',0);x.restore()};
const draw=()=>{btn=[];const sky=[['#1f8fb8','#0b3c6e'],['#d9786a','#3b2a63'],['#8fa9b5','#46606e'],['#3f6675','#17323f'],['#0c2038','#050b18']][S=='menu'||S=='map'?lv%5:cond],g=x.createLinearGradient(0,0,0,640);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);x.fillStyle=g;x.fillRect(0,0,400,640);
if(S=='map'){const g=load('bogiskele',[]);txt(`🗺 İskele Defteri ${g.length}/12`,200,44,22);x.fillStyle='#c9b48a';x.fillRect(0,70,70,520);x.fillRect(330,70,70,520);P.forEach((n,i)=>{const a=i%2?318:82,b=100+i*40,on=g.includes(n);x.fillStyle='#7a5230';x.fillRect(i%2?318:66,b-4,16,8);dot(a,b,8,on?'#ffd60a':'#556');txt(on?n:'?',i%2?262:138,b+5,15,on?'#fff':'#89a')});key('menu','Limana dön',100,590,200,42,'#e8862b');return}
if(S=='menu'){txt('⛴️ Boğaz Kaptanı',200,54,28);txt(`Kasa: ${cash}₺`,200,84,17,'#ffd166');x.save();x.translate(200,165);x.scale(1.7,1.7);ferry(0,0,0,30);x.restore();txt(`Sefer ${lv+1} · ${COND[lv%5]}`,200,240,20);txt(`${Math.min(6,2+(lv/2|0))} iskele`,200,264,14);
UP.forEach(([n],i)=>{const cost=150*(up[i]+1);key(i,up[i]<4?`${n} ${'●'.repeat(up[i])}${'○'.repeat(4-up[i])}  ${cost}₺`:`${n}: en üst`,50,290+i*58,300,48,cash>=cost&&up[i]<4?'#2e7d57':'#ffffff22')});const q=(vs+1)%3;key('vs',`${V[vs][0]} ▸ ${V[q][0]}${own.includes(q)?'':' '+V[q][1]+'₺'}`,20,198,360,30,'#ffffff30');key('go','Sefere çık ▶',20,548,230,60,'#e8862b');key('map','🗺 İskeleler',262,548,118,60,'#1d4e89');return}
const want=Math.max(0,Math.min(H-640,f.y-390));cam+=(want-cam)*.1;x.save();x.translate(0,-cam);
x.strokeStyle='#ffffff1e';x.lineWidth=2;for(let i=0;i<H/22;i++){const a=(i*97)%340+30,b=i*22+Math.sin(t*1.5+i)*5;x.beginPath();x.arc(a,b,7+i%4*3,.4,2.7);x.stroke()}
for(const d of[0,1]){x.save();if(d){x.translate(400,0);x.scale(-1,1)}x.fillStyle=cond==4?'#2b2f2a':'#c9b48a';x.beginPath();x.moveTo(0,0);for(let y=0;y<=H;y+=50)x.lineTo(26+Math.sin(y/70+d*3)*7,y);x.lineTo(0,H);x.fill();
for(let y=30,i=0;y<H;y+=46,i++){if(i%3){box(1,y,20,26,['#e9d8c0','#d98c6a','#9ab5c9'][i%3],2);box(0,y-3,23,7,'#a5432f',2);if(cond==4){box(5,y+9,4,5,'#ffd977',0);box(13,y+9,4,5,'#ffd977',0)}}else{dot(11,y+10,11,'#35673a');dot(17,y+20,8,'#447a45')}}
if(!d){box(6,H*.45,12,70,'#e8e2d0');x.fillStyle='#7a8a96';x.beginPath();x.arc(12,H*.45,14,3.14,0);x.fill();box(2,H*.45-40,4,44,'#e8e2d0')}x.restore()}
stops.forEach((s,i)=>{const on=i==si,px=s.side?356:14;box(Math.min(px,s.x-18*(s.side?-1:1)),s.y-30,44,60,'#7a5230',4);for(let q=-24;q<30;q+=12)box(s.side?362:20,s.y+q,18,3,'#0003',0);box(s.side?362:6,s.y-22,32,20,'#f4efe2',3);box(s.side?360:4,s.y-28,36,8,'#b5452f',3);
if(on){x.strokeStyle='#ffd60a';x.lineWidth=3;x.setLineDash([9,7]);x.beginPath();x.arc(s.x,s.y,44+Math.sin(t*4)*3,0,7);x.stroke();x.setLineDash([]);for(let q=0;q<9;q++)dot(s.side?350+q%3*7:30+q%3*7,s.y+6+(q/3|0)*8,3,['#e63946','#ffd60a','#4cc9f0'][q%3]);if(wait){x.strokeStyle='#4ef0b0';x.lineWidth=6;x.beginPath();x.arc(s.x,s.y,52,-1.57,-1.57+wait/1.6*6.283);x.stroke()}}
txt(s.n,s.side?318:82,s.y-52,14,on?'#ffd60a':'#fff')});
wake.forEach(w=>dot(w.x,w.y,4+(1.6-w.l)*9,`rgba(255,255,255,${w.l*.16})`));
for(const d of D){const u=(t*1.3)%3;if(u<1)for(let i=0;i<3;i++){const a=d.x+i*16+u*30,b=d.y+i*9-Math.sin(u*3.14)*22;x.fillStyle='#9fc3d6';x.beginPath();x.ellipse(a,b,11,4,(u-.5)*1.4,0,7);x.fill();box(a-2,b-8,4,6,'#7ea6bd',1)}else dot(d.x+20,d.y+8,3,'#fff5')}
for(const b of Bt){box(b.x-7,b.y-17,14,34,'#8a5a2b',7);box(b.x-5,b.y-11,10,22,'#c98f4d',5);dot(b.x,b.y+3,4,'#e63946');x.strokeStyle='#eee';x.lineWidth=1;x.beginPath();x.moveTo(b.x,b.y-4);x.lineTo(b.x+22,b.y-20);x.stroke()}
for(const k of T){box(k.x-13,k.y-55,31,118,'#0005',14);box(k.x-18,k.y-62,36,124,'#5e1f1c',16);box(k.x-13,k.y-50,26,88,'#8d3b30',5);for(let q=-44;q<30;q+=18)box(k.x-9,k.y+q,18,12,'#b9b4aa',4);box(k.x-14,k.y+(k.d>0?-54:36),28,18,'#f0ede4',3)}
ferry(f.x,f.y,f.a,f.load);x.restore();
if(cond==2||cond==4){const r=x.createRadialGradient(f.x,f.y-cam,60,f.x,f.y-cam,230),col=cond==2?'205,216,224':'0,5,18';r.addColorStop(0,`rgba(${col},0)`);r.addColorStop(1,`rgba(${col},.82)`);x.fillStyle=r;x.fillRect(0,0,400,640)}
if(cond==3){x.strokeStyle='#cfe8ff55';x.lineWidth=1;for(let i=0;i<70;i++){const a=(i*59+t*260)%430-30,b=(i*131+t*620)%660;x.beginPath();x.moveTo(a,b);x.lineTo(a+6,b+16);x.stroke()}}
const s=stops[Math.min(si,stops.length-1)],dy=s.y-f.y;box(8,8,384,58,'#000a',12);txt(`➜ ${s.n}  ${Math.round(Math.hypot(s.x-f.x,dy)/2)} m ${dy<-250?'⬆️':''}`,200,30,16,'#ffd60a');
txt(`Konfor ${Math.round(comfort)}　Gövde ${Math.max(0,Math.round(hull))}　${Math.round(tips)}₺　${si}/${stops.length}`,200,54,13);
if(nt>0){box(20,74,360,30,'#000b',10);txt(msg,200,94,13)}
if(S=='play'){const knots=Math.abs(f.v/4).toFixed(1);box(130,540,140,22,'#000a');txt(`${['TORNİSTAN','STOP','AĞIR','YARIM','TAM YOL'][f.g+1]} · ${knots} kt`,200,556,12,Math.abs(f.v)<12?'#4ef0b0':'#fff');
key('L','◀',8,572,88,60,held.L?'#e8862b':'#ffffff30');key('dn','▼',104,572,92,60,'#1d4e89');key('up','▲',204,572,92,60,'#1d4e89');key('R','▶',304,572,88,60,held.R?'#e8862b':'#ffffff30')}
else{box(30,220,340,190,'#000e',20);txt(S=='win'?'Sefer tamamlandı!':'Sefer yarıda kaldı',200,262,24,S=='win'?'#ffd166':'#ff6b6b');txt(S=='win'?'⭐'.repeat(stars):msg,200,300,S=='win'?26:14);txt(`Kazanç ${S=='win'?Math.round(tips):0}₺`,200,336,16);key('menu','Limana dön',90,356,220,44,'#e8862b')}};
const pos=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/640),a=(e.clientX-r.left-(r.width-400*s)/2)/s,b=(e.clientY-r.top-(r.height-640*s)/2)/s;return btn.find(q=>a>=q[1]&&a<=q[1]+q[3]&&b>=q[2]&&b<=q[2]+q[4])?.[0]};
const ids={};c.onpointerdown=e=>{const k=pos(e);if(k==null)return;c.setPointerCapture(e.pointerId);if(k=='go'){go();cam=H-640}else if(k=='menu')S='menu';else if(k=='map')S='map';else if(k=='vs'){const q=(vs+1)%3;if(!own.includes(q)){if(cash<V[q][1])return;cash-=V[q][1];own.push(q);save('bogpara',cash);save('boggemiler',own)}vs=q;save('boggemi',q);clink()}else if(k=='up'||k=='dn'){f.g=Math.max(-1,Math.min(3,f.g+(k=='up'?1:-1)));sfx('move')}else if(k=='L'||k=='R'){held[k]=1;ids[e.pointerId]=k}else{const cost=150*(up[k]+1);if(up[k]<4&&cash>=cost){cash-=cost;up[k]++;save('bogpara',cash);save('bogup',up);clink()}}};
c.onpointerup=c.onpointercancel=e=>{delete held[ids[e.pointerId]]};c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.033,(now-(last||now))/1000);last=now;if(S=='play'&&dt)step(dt);draw();$('#score').textContent=`Sefer ${lv+1}`};
raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
