GAMES.orman={name:'Mango Firarı',icon:'🥭',sub:'Zıpla, süzül, sarmaşıkta uç',bg:'linear-gradient(135deg,#134e5e,#71b280)',tune:[392,494,587,494,659,587,494,440],
opts:[{k:'zor',t:'Hız',d:1,c:[[.85,'Rahat'],[1,'Normal'],[1.2,'Hızlı']]},{k:'vakit',t:'Vakit',c:[[-1,'Değişen'],[0,'Gündüz'],[1,'Gün batımı'],[2,'Gece']]}],how:'Dokun: zıpla, havada tekrar dokun: çift zıpla. Basılı tut: yaprakla süzül ve sarmaşığa tutun. Kütükten ve nehirden sakın; arılar peşinde. Altın mango seni dev yapar. Havada aşağı kaydır: dalışla kütüğü kır. Timsahın sırtından sek. Papağan mangoları toplar.',
start(el){el.innerHTML='<canvas width="400" height="600"></canvas>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random;
let S,y,vy,jumps,hold,dist,mango,items,next,speed,giant,hurt,vine,raf,last,t,dive,pet,sy,smash,mb,zn,note,nt,gn=load('mgorev',0);const mis=()=>{const q=gn%3,l=gn/3|0;return q==0?['mango topla',mango,15+l*10]:q==1?['metre koş',Math.floor(dist),250+l*150]:['engeli dalışla kır',smash,2+l]};
const reset=()=>{S='ready';y=450;vy=jumps=dist=mango=giant=hurt=t=0;hold=false;items=[];next=300;speed=240;vine=null;dive=false;pet=0;smash=mb=zn=nt=0;note=''};
const spawn=()=>{const k=R();if(k<.3)items.push({k:'log',x:460});else if(k<.52){const w=100+R()*90;items.push({k:'river',x:460,w});if(R()<.55)items.push({k:'croc',x:460+w/2})}else if(k<.7){items.push({k:'river',x:520,w:190});items.push({k:'vine',x:600})}else items.push({k:'hive',x:460});
if(R()<.07)items.push({k:'parrot',x:600,y:330});const by=300+R()*100;for(let i=0;i<5;i++)items.push({k:R()<.005?'gold':'mango',x:520+i*30,y:by-Math.sin(i/4*3.14)*50})};
const die=()=>{S='end';record(Math.floor(dist));sfx('miss')};
const stumble=()=>{if(hurt>0)return die();hurt=9;sfx('kick')};
const step=dt=>{t+=dt;speed=Math.min(560,280+t*6);const mv=speed*dt*cfg.zor;pet=Math.max(0,pet-dt);nt-=dt;const wz=Math.floor(dist/350)%3;if(wz!=zn){zn=wz;note='📍 '+['Orman','Şelale','Mağara'][wz];nt=2}{const[,v,g]=mis();if(v-mb>=g){gn++;save('mgorev',gn);save('cuzdan',load('cuzdan',0)+30);mb=mis()[1];note='🎯 Görev tamam! +30 🪙';nt=2;sfx('goal')}}dist+=mv/30;next-=mv;hurt=Math.max(0,hurt-dt);giant=Math.max(0,giant-dt);if(next<0){spawn();next=290+R()*130;if(dist>120&&R()<Math.min(.5,dist/1500))items.push({k:'eagle',x:640,y:300+R()*110})}
items.forEach(o=>o.x-=mv*(o.k=='eagle'?1.5:1));
if(vine){vine.p+=dt*2.6;y=300+Math.cos(vine.p-1.3)*90;if(vine.p>2.4||!hold){vy=-560;jumps=1;vine=null;sfx('merge')}}
else{vy+=1500*dt;if(hold&&vy>90)vy=90;y+=vy*dt;const water=items.some(o=>o.k=='river'&&90>o.x&&90<o.x+o.w);
if(y>=450&&(!water||giant)){y=450;vy=0;jumps=0;dive=false}else if(y>540)die()}
for(const o of items){const dx=Math.abs(o.x-90);
if(o.k=='croc'&&dx<38&&vy>=0&&y>=440&&y<500){y=440;vy=-680;jumps=1;dive=false;sfx('merge')}
if(o.k=='parrot'&&dx<30&&Math.abs(o.y-(y-22))<60){o.gone=1;pet=8;sfx('goal')}
if(pet>0&&o.k=='mango'&&dx<180){o.x+=(90-o.x)*dt*8;o.y+=(y-22-o.y)*dt*8}
if(o.k=='vine'&&!vine&&hold&&dx<40&&y<420&&!o.used){o.used=1;vine={p:0};vy=0}
if((o.k=='mango'||o.k=='gold')&&dx<26&&Math.abs(o.y-(y-22))<34){o.gone=1;if(o.k=='gold'){giant=6;sfx('goal')}else{mango++;tone(1319,.1,cfg.s,'sine')}}
if((o.k=='log'&&dx<30&&y>420)||(o.k=='hive'&&dx<28&&Math.abs(y-22-350)<40)||(o.k=='eagle'&&dx<26&&Math.abs(y-22-o.y)<30)){if(!o.hit){o.hit=1;if(giant||dive){o.gone=1;sfx('kick');if(dive){smash++;mango+=3;vy=-480;jumps=1;dive=false}}else stumble()}}}
items=items.filter(o=>!o.gone&&o.x+(o.w||0)>-60)};
const dot=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()},oval=(a,b,w,h,col,r=0)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,w,h,r,0,7);x.fill()},line=(p,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.stroke()};
const lemur=(a,b,s)=>{x.save();x.translate(a,b);x.scale(s,s);const f=y>=450?Math.sin(t*18)*10:6;
for(let i=0;i<9;i++){const q=i/8;dot(-14-q*30,-22-Math.sin(q*2.6+t*6)*14-q*16,6-q*2,i%2?'#222':'#eee')}
line([-6,-12,-8+f,-2,-12+f,0],'#777',6);line([8,-12,10-f,-2,14-f,0],'#888',6);oval(0,-22,17,13,'#8d8f98',-.2);oval(3,-18,10,7,'#eee');line([8,-24,18,-18,22,-28+f/2],'#8d8f98',5);
dot(14,-40,12,'#eee');dot(7,-50,5,'#555');dot(21,-50,5,'#555');for(const d of[10,19]){dot(d,-41,4.5,'#222');dot(d,-41,2.6,'#ffb000');dot(d+1,-41,1.2,'#000')}dot(20,-34,2.5,'#222');
if(hold&&vy>0&&y<445){const w=Math.sin(t*3)*3,X=i=>w-45+i*15;x.strokeStyle='#e8e8e8';x.lineWidth=.9;for(let i=0;i<=6;i++){x.beginPath();x.moveTo(X(i),-88);x.lineTo(i<3?-4:16,-34);x.stroke()}for(let i=0;i<6;i++){x.fillStyle=i%2?'#f4f1ea':i<3?'#d7263d':'#b81e32';x.beginPath();x.moveTo(w,-130);x.quadraticCurveTo(w+(X(i)-w)*1.12,-126,X(i),-88);x.quadraticCurveTo(X(i)+7.5,-99,X(i+1),-88);x.quadraticCurveTo(w+(X(i+1)-w)*1.12,-126,w,-130);x.fill();x.strokeStyle='#0003';x.stroke()}dot(w,-130,3,'#555')}x.restore()};
const draw=()=>{const dusk=cfg.vakit>=0?cfg.vakit:Math.floor(dist/300)%3,g=x.createLinearGradient(0,0,0,600);g.addColorStop(0,['#7fd3ff','#ff9a8b','#0d1b3d'][dusk]);g.addColorStop(1,['#d8f7d0','#ffd3a5','#24505a'][dusk]);x.fillStyle=g;x.fillRect(0,0,400,600);dot(320,90,30,['#fff6a9','#ffcf70','#f4f1de'][dusk]);
[[.08,'#5a9a8a55',330,70],[.25,'#2f7a5f',390,55],[.55,'#1f5a3f',440,40]].forEach(([p,col,base,r],j)=>{for(let i=0;i<9;i++){const a=((i*75-dist*30*p)%675+675)%675-80;x.fillStyle=col;x.fillRect(a-6,base-90,12,170);dot(a,base-100-i%3*14,r,col);dot(a+30,base-80,r*.7,col)}});
if(zn==1)for(const q of[0,1]){const a=((q*260-dist*9)%520+520)%520-90;x.fillStyle='#5b6e63';x.fillRect(a-14,120,118,350);x.fillStyle='#cdeeff';x.fillRect(a,130,90,335);for(let i=0;i<26;i++){x.fillStyle='#ffffffcc';x.fillRect(a+i*37%86,130+(i*97+t*420)%320,3,22)}for(let i=0;i<6;i++)dot(a+i*18,462,13+Math.sin(t*8+i)*4,'#ffffffaa')}
if(zn==2){x.fillStyle='#151022';x.fillRect(0,0,400,465);for(let i=0;i<10;i++){const a=((i*53-dist*14)%530+530)%530-60,h=50+i%4*28;x.fillStyle='#2e2545';x.beginPath();x.moveTo(a-22,0);x.lineTo(a,h);x.lineTo(a+22,0);x.fill();dot(a+20,400-i%3*60,3+Math.sin(t*3+i),['#4ef0b0','#4cc9f0','#c77dff'][i%3])}}
x.fillStyle='#1e6fa8';x.fillRect(0,462,400,138);for(let i=0;i<8;i++)line([((i*67-t*90)%480+480)%480-40,490+i%4*24,((i*67-t*90)%480+480)%480-25,484+i%4*24,((i*67-t*90)%480+480)%480-10,490+i%4*24],'#ffffff55',2);
let from=-10;const ground=(a,b)=>{if(b<=a)return;x.fillStyle='#6b4226';x.fillRect(a,450,b-a,150);x.fillStyle='#48a23f';x.beginPath();x.roundRect(a,444,b-a,18,8);x.fill()};
items.filter(o=>o.k=='river').sort((a,b)=>a.x-b.x).forEach(o=>{ground(from,o.x);from=o.x+o.w});ground(from,410);
for(const o of items){if(o.k=='log'){x.fillStyle='#8a5a2b';x.beginPath();x.roundRect(o.x-24,418,48,32,12);x.fill();oval(o.x-22,434,8,15,'#d9a86c');oval(o.x-22,434,4,8,'#8a5a2b')}
if(o.k=='hive'){line([o.x,0,o.x+Math.sin(t*3)*8,180,o.x,330],'#3b6b2a',5);oval(o.x,350,20,26,'#d99a2b');for(let i=-1;i<2;i++)line([o.x-18,350+i*12,o.x,356+i*12,o.x+18,350+i*12],'#8a5a12',3)}
if(o.k=='croc'){oval(o.x,456,40,11,'#3f7d3a');oval(o.x+34,452,19,8,'#4f9a45');for(let i=-2;i<3;i++)oval(o.x+i*11,446,4,5,'#2f5f2c');dot(o.x+40,445,3.5,'#ffd600')}
if(o.k=='parrot'){oval(o.x,o.y,10,14,'#e63946');oval(o.x-7,o.y+2,6,13,'#1d7fd4',.5+Math.sin(t*12)*.4);dot(o.x+4,o.y-13,8,'#e63946');dot(o.x+6,o.y-15,2,'#111');oval(o.x+12,o.y-11,4,3,'#ffd600')}
if(o.k=='eagle'){const f=Math.sin(t*11)*14;oval(o.x,o.y,17,8,'#5a3a22');line([o.x-2,o.y,o.x+12,o.y-22+f,o.x+34,o.y-8+f],'#3d2716',7);dot(o.x-17,o.y-3,7,'#f4efe2');oval(o.x-25,o.y-1,6,3,'#f2a900');dot(o.x-19,o.y-5,1.8,'#111')}
if(o.k=='vine')line([o.x,0,o.x+Math.sin(t*2)*26,200,o.x+Math.sin(t*2)*34,370],'#4e8f33',7);
if(o.k=='mango'||o.k=='gold'){if(o.k=='gold')dot(o.x,o.y,17+Math.sin(t*10)*3,'#fff59d66');oval(o.x,o.y,9,12,o.k=='gold'?'#ffd600':'#ff9f1c',.5);oval(o.x+4,o.y-11,6,3,'#2e7d32',-.5)}}
const bx=hurt>0?30:-20;for(let i=0;i<14;i++){const a=bx+Math.sin(t*9+i*2)*18+i%4*6,b=y-30+Math.cos(t*11+i)*26;oval(a,b,5,4,'#ffca28');x.fillStyle='#222';x.fillRect(a-1,b-4,2,8);oval(a-1,b-6,4,2,'#fffb')}
lemur(90,y,giant?1.7:1.05);if(pet>0){const a=48,b=y-86+Math.sin(t*6)*8;oval(a,b,9,12,'#e63946');oval(a-6,b+2,5,12,'#1d7fd4',.5+Math.sin(t*14)*.6);dot(a+4,b-11,7,'#e63946');oval(a+11,b-10,4,3,'#ffd600')}x.fillStyle='#fff';x.textAlign='center';x.font='800 18px system-ui';x.fillText(`${Math.floor(dist)} m　🥭 ${mango}${giant?'　💪 '+Math.ceil(giant):''}`,200,34);{const[n,v,g]=mis();x.font='700 13px system-ui';x.fillText(`🎯 ${g} ${n}: ${Math.min(g,v-mb)}/${g}`,200,56);if(nt>0){x.font='900 20px system-ui';x.fillText(note,200,96)}}
if(S!='play'){x.fillStyle='#000a';x.fillRect(0,220,400,120);x.fillStyle='#ffd166';x.font='900 28px system-ui';x.fillText(S=='ready'?'Mango Firarı':'Yakalandın!',200,268);x.fillStyle='#fff';x.font='700 17px system-ui';x.fillText('Dokun ve koş',200,312)}};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);if(S=='end')return reset();if(S=='ready'){S='play';return}hold=true;sy=e.clientY;if(!vine&&jumps<2){vy=jumps?-480:-560;jumps++;sfx('move')}};c.onpointerup=c.onpointercancel=()=>hold=false;c.onpointermove=e=>{if(hold&&S=='play'&&y<440&&!dive&&e.clientY-sy>45){dive=true;hold=false;vine=null;vy=950;sfx('move')}};c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.033,(now-(last||now))/1000);last=now;if(S=='play'&&dt)step(dt);draw();$('#score').textContent=`Rekor ${load('rekor_orman',0)} m`};
reset();raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
