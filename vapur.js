GAMES.vapur={name:'Vapur Kaptanı',icon:'⛴️',sub:'Boğazda yolcu taşı',bg:'linear-gradient(135deg,#2193b0,#0b3866)',tune:[392,494,587,494,523,440,392,330],
opts:[{k:'hiz',t:'Vapur hızı',d:1,c:[[55,'Sakin'],[70,'Normal'],[95,'Hızlı']]}],how:'Vapurdan başlayıp parmağınla rota çiz. Yolcunun rengi gideceği iskeledir. Tankerlere çarpma, iskelede 8 kişiden fazla biriktirme. 3. günden sonra sis çöker.',
start(el){el.innerHTML='<canvas width="400" height="640"></canvas>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random,fog=document.createElement('canvas');fog.width=400;fog.height=640;const fx=fog.getContext('2d');
const P=[['Beşiktaş',52,170,'#ff4d6d'],['Eminönü',52,480,'#ffd60a'],['Üsküdar',348,240,'#4ef0b0'],['Kadıköy',348,520,'#c77dff']];
let lv=load('vapurlv',0),F,T,wait,lives,got,total=0,spawn,ts,t,state,sel,raf,last;
const reset=()=>{F=[{x:95,y:480,a:0,path:[],load:[]}];if(lv>1)F.push({x:305,y:240,a:3.14,path:[],load:[]});T=[];wait=P.map((_,i)=>[(i+1)%4]);lives=3;got=0;spawn=2;ts=5;t=0;state='play'};
const goal=()=>8+lv*4,horn=()=>{tone(116,.9,cfg.s,'sawtooth');tone(146,.9,cfg.s*.6,'sawtooth')};
const pt=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/640);return[(e.clientX-r.left-(r.width-400*s)/2)/s,(e.clientY-r.top-(r.height-640*s)/2)/s]};
const near=(a,b,d)=>Math.hypot(a[0]-b[0],a[1]-b[1])<d,dock=p=>[p[1]<200?p[1]+38:p[1]-38,p[2]];
c.onpointerdown=e=>{if(state!='play'){if(state=='win')save('vapurlv',++lv);else total=0;reset();return}const p=pt(e);sel=F.find(f=>near(p,[f.x,f.y],45));if(sel){sel.path=[];c.setPointerCapture(e.pointerId);horn()}};
c.onpointermove=e=>{if(!sel)return;const p=pt(e),l=sel.path[sel.path.length-1]||[sel.x,sel.y];if(!near(p,l,12))sel.path.push(p)};
c.onpointerup=c.onpointercancel=()=>{if(!sel)return;const end=sel.path[sel.path.length-1],q=end&&P.find(p=>near(end,dock(p),50)||near(end,[p[1],p[2]],50));if(q)sel.path.push(dock(q));sel=null};
const hurt=()=>{lives--;sfx('miss');sfx('kick');if(lives<=0)state='lose'};
const update=dt=>{t+=dt;spawn-=dt;ts-=dt;
if(spawn<0){spawn=Math.max(1.6,4-lv*.3);const i=R()*4|0;wait[i].push((i+1+(R()*3|0))%4);if(wait[i].length>8){wait[i].length=4;hurt()}}
if(ts<0){ts=Math.max(4.5,10-lv);const d=R()<.5?1:-1;T.push({x:135+R()*130,y:d>0?-70:710,d})}
T.forEach(k=>k.y+=k.d*(32+lv*3)*dt);T=T.filter(k=>k.y>-90&&k.y<730&&!k.hit);
for(const f of F){const g=f.path[0];if(g){const dx=g[0]-f.x,dy=g[1]-f.y,d=Math.hypot(dx,dy),m=cfg.hiz*dt;f.a=Math.atan2(dy,dx);if(d<=m){f.x=g[0];f.y=g[1];f.path.shift()}else{f.x+=dx/d*m;f.y+=dy/d*m}}
const i=P.findIndex(p=>near([f.x,f.y],dock(p),26));
if(i<0)f.y=Math.min(610,f.y+5*dt);else{const n=f.load.filter(v=>v==i).length;if(n){f.load=f.load.filter(v=>v!=i);got+=n;total+=n;record(total);sfx('merge')}while(f.load.length<6&&wait[i].length){f.load.push(wait[i].shift());sfx('move')}}
for(const k of T)if(Math.abs(f.x-k.x)<25&&Math.abs(f.y-k.y)<62){k.hit=1;f.path=[];f.x=f.x<200?95:305;hurt()}}
if(got>=goal()&&state=='play'){state='win';sfx('goal')}};
const oval=(a,b,w,h,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()},box=(a,b,w,h,r,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const draw=now=>{const s=x.createLinearGradient(0,0,400,640);s.addColorStop(0,'#1b7fa8');s.addColorStop(1,'#0a2f5c');x.fillStyle=s;x.fillRect(0,0,400,640);
x.strokeStyle='#ffffff22';x.lineWidth=2;for(let i=0;i<60;i++){const a=(i*67)%400,b=(i*113+now/60)%640;x.beginPath();x.arc(a,b,8+Math.sin(now/500+i)*3,.3,2.8);x.stroke()}
for(const d of[0,1]){x.save();if(d){x.translate(400,0);x.scale(-1,1)}x.fillStyle='#d8c49a';x.beginPath();x.moveTo(0,0);for(let y=0;y<=640;y+=40)x.lineTo(34+Math.sin(y/55+d*2)*9,y);x.lineTo(0,640);x.fill();
for(let y=16;y<640;y+=34){oval(12,y,9,9,'#3f7d3a');if(y%68<34){box(2,y+10,22,16,2,'#e9d8c0');x.fillStyle='#b5452f';x.beginPath();x.moveTo(0,y+11);x.lineTo(13,y+2);x.lineTo(26,y+11);x.fill()}}x.restore()}
x.textAlign='center';P.forEach(([n,a,b,col],i)=>{box(a-22,b-16,44,32,5,'#8a5a2b');box(a-22,b-16,44,7,3,col);x.font='800 13px system-ui';x.lineWidth=4;x.strokeStyle='#000a';x.strokeText(n,a,b+32);x.fillStyle=col;x.fillText(n,a,b+32);wait[i].forEach((v,j)=>oval(a-18+(j%4)*12,b-28-(j/4|0)*12,5,5,P[v][3]))});
for(const f of F){if(f.path.length){x.setLineDash([8,8]);x.strokeStyle='#fffc';x.lineWidth=3;x.beginPath();x.moveTo(f.x,f.y);f.path.forEach(p=>x.lineTo(...p));x.stroke();x.setLineDash([])}
x.save();x.translate(f.x,f.y);x.rotate(f.a);if(f.path.length)for(let i=1;i<6;i++)oval(-24-i*9,Math.sin(now/90+i)*2,7-i,3+i*2,`rgba(255,255,255,${.35-i*.05})`);
oval(2,4,30,14,'#0005');box(-28,-13,56,26,13,'#fff');box(-24,-10,48,20,8,'#f2a900');box(-18,-8,32,16,4,'#f7f3e8');oval(-4,0,6,6,'#c62828');oval(-4,0,3,3,'#222');f.load.forEach((v,i)=>oval(-18+(i%3)*14+9,i<3?-5:5,3.5,3.5,P[v][3]));x.restore()}
for(const k of T){oval(k.x+5,k.y+6,17,48,'#0005');box(k.x-15,k.y-46,30,92,14,'#7a1f1f');box(k.x-10,k.y-34,20,54,4,'#b8b8b8');box(k.x-12,k.y+k.d*-36-9,24,18,3,'#eee')}
for(let i=0;i<3;i++){const a=(now/30+i*170)%460-30,b=80+i*190+Math.sin(now/400+i)*20,w=Math.sin(now/120+i)*5;x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.moveTo(a-9,b-w);x.quadraticCurveTo(a-3,b-6,a,b);x.quadraticCurveTo(a+3,b-6,a+9,b-w);x.stroke()}
const fa=lv>1?Math.max(0,Math.sin(t/8))*.85:0;if(fa){fx.globalCompositeOperation='source-over';fx.clearRect(0,0,400,640);fx.fillStyle=`rgba(215,225,232,${fa})`;fx.fillRect(0,0,400,640);fx.globalCompositeOperation='destination-out';for(const f of F){const g=fx.createRadialGradient(f.x,f.y,30,f.x,f.y,115);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');fx.fillStyle=g;fx.fillRect(f.x-115,f.y-115,230,230)}x.drawImage(fog,0,0)}
box(70,8,260,34,12,'#000a');x.fillStyle='#fff';x.font='800 16px system-ui';x.fillText(`Gün ${lv+1}　👥 ${got}/${goal()}　${'❤️'.repeat(Math.max(0,lives))}`,200,31);
if(state!='play'){box(30,260,340,110,16,'#000c');x.fillStyle='#ffe08a';x.font='900 28px system-ui';x.fillText(state=='win'?'Gün tamamlandı!':'Sefer iptal!',200,305);x.fillStyle='#fff';x.font='700 17px system-ui';x.fillText('Devam için dokun',200,345)}};
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.05,(now-(last||now))/1000);last=now;if(state=='play'&&dt)update(dt);draw(now);$('#score').textContent=`Toplam ${total}`};
reset();raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
