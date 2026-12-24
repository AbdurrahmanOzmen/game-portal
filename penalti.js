GAMES.penalti={name:'Penaltı',icon:'⚽',how:'Şutör: kalede hedefe dokun, falsoyu seç, güç çubuğunu durdur. Çok sert şut üstten gidebilir. Kaleci: rakip vurunca atlayacağın yere hızlıca dokun. 5 atış.',tune:[330,392,440,392,523,440,392,294],
start(el){el.innerHTML='<div class="row"><button id="sh">Şutör</button><button id="gk" class="alt">Kaleci</button></div><canvas width="400" height="520"></canvas><label>Falso<input id="falso" type="range" min="-50" max="50" value="0"></label>';
const c=el.querySelector('canvas'),x=c.getContext('2d');let mode,n,g,opp,state,aim,power,t,keep,from,to,msg,raf,last;
const reset=m=>{mode=m;n=g=opp=0;next()};
const next=()=>{state=n>=5?'end':mode=='sh'?'aim':'wait';t=0;keep={x:200,y:220};from=null;aim=null;msg=state=='end'?`Maç bitti: ${g}/5 ${mode=='sh'?'gol':'kurtarış'}`:mode=='sh'?'Kalede hedefe dokun':'Hazır ol…';if(state=='end')record(g);$('#score').textContent=`${mode=='sh'?'Gol':'Kurtarış'}: ${g}  Atış: ${n}/5`};
const rand=()=>({x:75+Math.random()*250,y:130+Math.random()*120});
const shoot=()=>{state='fly';t=0;from={x:200,y:440};sfx('kick')};
c.onpointerdown=e=>{const r=c.getBoundingClientRect(),p={x:(e.clientX-r.left)*400/r.width,y:(e.clientY-r.top)*520/r.height};
if(state=='end')return reset(mode);
if(mode=='sh'){if(state=='aim'){aim=p;state='power';t=0;msg='Gücü durdurmak için dokun'}else if(state=='power'){
const err=Math.max(0,power-.75)*220;to={x:aim.x+(Math.random()-.5)*err,y:aim.y-err*(.4+Math.random()*.6)};
opp=Math.random()<.45?{x:to.x,y:to.y}:rand();shoot()}}
else if(state=='fly')opp={x:p.x,y:p.y}};
const end=()=>{n++;state='show';t=0;const inside=to.x>52&&to.x<348&&to.y>108&&to.y<280;
const saved=opp&&Math.hypot(opp.x-to.x,opp.y-to.y)<(mode=='sh'?35+(1-power)*55:65);
const ok=mode=='sh'?inside&&!saved:!inside||saved;if(ok)g++;msg=!inside?'Aut!':saved?'Kurtardı!':'GOOOL!';sfx(ok?'goal':'miss');$('#score').textContent=`${mode=='sh'?'Gol':'Kurtarış'}: ${g}  Atış: ${n}/5`};
const circle=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const line=(pts,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke()};
const frame=now=>{const dt=Math.min(.05,(now-(last||now))/1000);last=now;t+=dt;
if(state=='wait'&&t>1.3){to=rand();if(Math.random()<.1)to.y=80;opp=null;msg='Atla! Dokun';power=.7;shoot()}
if(state=='show'&&t>1.6)next();
const sky=x.createLinearGradient(0,0,0,200);sky.addColorStop(0,'#071230');sky.addColorStop(1,'#31528f');x.fillStyle=sky;x.fillRect(0,0,400,520);
for(let i=0;i<260;i++)circle(i*47%400,55+i*29%110,3,`hsl(${i*67%360} 50% 60%)`);
for(const a of[40,360]){circle(a,30,22,'#fff3');circle(a,30,8,'#fff')}
for(let i=0;i<8;i++){x.fillStyle=i%2?'#238b45':'#2a9d50';x.fillRect(0,175+i*i*6+i*8,400,200)}
for(let i=50;i<=350;i+=20)line([[i,105],[i,280]],'#fff3',1);for(let j=105;j<=280;j+=20)line([[50,j],[350,j]],'#fff3',1);
line([[50,282],[50,105],[350,105],[350,282]],'#fff',7);line([[0,282],[400,282]],'#fff9',3);circle(200,440,5,'#fff');
const k=state=='fly'||state=='show'?Math.min(1,state=='show'?1:t/.65):0;
const target=mode=='sh'?opp:(opp||{x:200,y:220});const h=state=='fly'||state=='show'?target:{x:200,y:220};
keep.x+=(h.x-keep.x)*dt*9;keep.y+=(h.y-keep.y)*dt*9;
const kx=keep.x,ky=keep.y,lean=(kx-200)*.25;
line([[kx-lean,ky+15],[kx-lean-18,ky+55]],'#111',11);line([[kx-lean,ky+15],[kx-lean+18,ky+55]],'#111',11);
line([[kx,ky-22],[kx-lean,ky+15]],'#ff8c1a',26);line([[kx-35,ky-35],[kx,ky-15],[kx+35,ky-35]],'#ff8c1a',10);
circle(kx-36,ky-37,8,'#fff');circle(kx+36,ky-37,8,'#fff');circle(kx+lean*.3,ky-42,13,'#f1c27d');
let bx=200,by=440,br=18;if(k){const f=+$('#falso').value*(mode=='sh'?1:0);bx=from.x+(to.x-from.x)*k+f*Math.sin(k*Math.PI)*1.5;by=from.y+(to.y-from.y)*k;br=18-7*k}
circle(bx,by+br*.8,br*.8,'#0003');circle(bx,by,br,'#fff');for(let i=0;i<5;i++){const a=i*1.257+k*12;circle(bx+Math.cos(a)*br*.65,by+Math.sin(a)*br*.65,br*.2,'#222')}circle(bx,by,br*.3,'#222');
if(aim&&(state=='power'||state=='aim')){circle(aim.x,aim.y,11,'#ffd166aa')}
if(state=='power'){power=(1-Math.cos(t*3.5))/2;x.fillStyle='#0008';x.fillRect(50,480,300,18);x.fillStyle=power>.75?'#ef476f':'#06d6a0';x.fillRect(50,480,300*power,18)}
x.fillStyle='#fff';x.font='bold 22px system-ui';x.textAlign='center';x.fillText(msg,200,330);
raf=requestAnimationFrame(frame)};
el.querySelector('#sh').onclick=()=>reset('sh');el.querySelector('#gk').onclick=()=>reset('gk');reset('sh');raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
