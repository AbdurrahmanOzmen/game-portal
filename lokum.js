GAMES.lokum={name:'Lokum Şöleni',icon:'🍬',sub:'Kaydır, üçle, patlat',bg:'linear-gradient(135deg,#d6336c,#5f3dc4)',tune:[523,659,698,784,698,659,587,523],
opts:[{k:'tas',t:'Taş çeşidi',d:1,c:[[5,'5 (kolay)'],[6,'6 (normal)']]}],how:'Yan yana iki taşı kaydırarak yer değiştir; aynı üçü patlar. Dörtlü bir sıra veya sütun temizleyen taş, beşli gökkuşağı tepsisi yapar. Hamlen bitmeden hedef puana ulaş; çift bölümlerde istenen taştan yeterince topla. Buzlu taş eşleşince çözülür, sandık yanında patlatınca kırılır.',
start(el){el.innerHTML='<canvas width="400" height="520"></canvas><button id="hm"></button><button id="mp" class="alt">🗺 Bölüm haritası</button>';const c=el.firstChild,x=c.getContext('2d'),R=Math.random,hm=$('#hm');
let tar,lv=load('lokumlv',1),g,score,moves,state,sel,from,ham,hammers,chain,last,raf,parts=[],msg;
const spr=[0,1,2,3,4,5,6].map(i=>{const s=document.createElement('canvas');s.width=s.height=48;const y=s.getContext('2d');const o=(a,b,w,h,col)=>{y.fillStyle=col;y.beginPath();y.ellipse(a,b,w,h,0,0,7);y.fill()};
if(i==0){y.fillStyle='#e8739a';y.beginPath();y.roundRect(7,7,34,34,9);y.fill();for(let k=0;k<22;k++)o(11+k*13%27,11+k*7%26,1.4,1.4,'#fff')}
if(i==1){o(24,24,14,19,'#8ab661');o(24,24,8,13,'#b9d77e');y.fillStyle='#6b8f45';y.fillRect(23,9,2,30)}
if(i==2){o(24,24,19,19,'#1f4e9c');o(24,24,13,13,'#f4f7ff');o(24,24,8,8,'#62b6e8');o(24,24,4,4,'#14213d')}
if(i==3){o(24,27,17,17,'#b8283c');y.fillStyle='#8a1a2b';y.beginPath();y.moveTo(15,14);y.lineTo(18,4);y.lineTo(24,10);y.lineTo(30,4);y.lineTo(33,14);y.fill()}
if(i==4){o(24,24,19,19,'#e6b422');o(24,24,15,15,'#fbe58a');y.strokeStyle='#e6b422';y.lineWidth=2;for(let k=0;k<6;k++){y.beginPath();y.moveTo(24,24);y.lineTo(24+15*Math.cos(k*1.047),24+15*Math.sin(k*1.047));y.stroke()}}
if(i==5){y.fillStyle='#7a4b8f';y.beginPath();y.moveTo(24,4);y.bezierCurveTo(28,16,44,20,42,32);y.bezierCurveTo(38,48,10,48,6,32);y.bezierCurveTo(4,20,20,16,24,4);y.fill()}
if(i==6){o(24,24,20,20,'#c9973b');['#e8739a','#8ab661','#62b6e8','#b8283c','#fbe58a','#7a4b8f'].forEach((q,k)=>o(24+11*Math.cos(k*1.047),24+11*Math.sin(k*1.047),5,5,q));o(24,24,5,5,'#fff')}else o(17,15,5,3,'#fff8');return s});
const I=[...Array(8).keys()],mk=()=>({t:R()*cfg.tas|0,s:0,ox:0,oy:0}),goal=()=>1500+lv*700;
const runs=()=>{const out=[];for(const v of[0,1])for(const a of I){let run=[];for(let b=0;b<=8;b++){const p=b<8?(v?[b,a]:[a,b]):null,q=p&&g[p[0]][p[1]];if(run.length&&q&&q.t>=0&&q.t==g[run[0][0]][run[0][1]].t)run.push(p);else{if(run.length>2)out.push({run,v});run=q?[p]:[]}}}return out};
const swapG=([a,b],[d,e])=>{[g[a][b],g[d][e]]=[g[d][e],g[a][b]]};
const possible=()=>I.some(r=>I.some(k=>g[r][k].s==3||[[0,1],[1,0]].some(([dr,dc])=>{if(r+dr>7||k+dc>7||[g[r][k],g[r+dr][k+dc]].some(c=>c.t==-2||c.ice))return false;swapG([r,k],[r+dr,k+dc]);const n=runs().length;swapG([r,k],[r+dr,k+dc]);return n})));
const fresh=()=>{do g=I.map(()=>I.map(mk));while(runs().length||!possible())};
const reset=()=>{tar=lv%2?null:{t:R()*cfg.tas|0,n:12+lv};fresh();score=0;moves=Math.max(15,25-(lv/2|0));const put=(n,f)=>{for(let i=0;i<n;i++)f(g[R()*8|0][R()*8|0])};if(lv>2)put(Math.min(10,lv),p=>{p.t=-2});if(lv>4)put(Math.min(14,lv),p=>{if(p.t>=0)p.ice=1});hammers=3;state='play';sel=from=null;ham=false;msg='';chain=0};
const clear=(set,keep=[])=>{for(const k of set){const r=k/8|0,q=k%8,p=g[r][q];if(!p)continue;if(p.s==1)I.forEach(i=>set.add(r*8+i));if(p.s==2)I.forEach(i=>set.add(i*8+q))}
[...set].forEach(k=>{const r=k/8|0,q=k%8;for(const[a,b]of[[r-1,q],[r+1,q],[r,q-1],[r,q+1]])if(g[a]?.[b]?.t==-2)set.add(a*8+b)});set.forEach(k=>{const r=k/8|0,q=k%8,p=g[r][q];if(!p)return;if(p.ice){p.ice=0;return}if(tar&&p.t==tar.t)tar.n--;for(let i=0;i<5;i++)parts.push({x:32+q*48,y:134+r*48,vx:(R()-.5)*260,vy:-R()*220,l:.6,c:['#e8739a','#8ab661','#62b6e8','#b8283c','#fbe58a','#7a4b8f'][p.t]||'#fff'});g[r][q]=null});
score+=set.size*20*Math.max(1,chain);for(const[r,q,t,s]of keep)g[r][q]={t,s,ox:0,oy:0};
for(const q of I){const col=I.filter(r=>g[r][q]).map(r=>[g[r][q],r]),n=8-col.length;I.forEach(r=>{if(r<n){g[r][q]=mk();g[r][q].oy=-n*48}else{const[p,old]=col[r-n];p.oy+=(old-r)*48;g[r][q]=p}})}state='busy';sfx('merge')};
const settle=()=>{const m=runs();if(m.length){chain++;const set=new Set,keep=[];for(const{run,v}of m){run.forEach(([r,q])=>set.add(r*8+q));if(run.length>3){const[r,q]=run[1],t=g[r][q].t;keep.push([r,q,run.length>4?-1:t,run.length>4?3:v?2:1])}}if(chain>1)msg=`Zincir ×${chain}!`;clear(set,keep);return}
chain=0;msg='';record(score);if(tar?tar.n<=0:score>=goal()){state='win';const n=moves>7?3:moves>3?2:1,y=load('lokumy',{});y[lv]=Math.max(y[lv]||0,n);save('lokumy',y);msg='Bölüm tamam! '+'⭐'.repeat(n);save('lokumlv',++lv);save('lokummax',Math.max(load('lokummax',1),lv));sfx('goal')}else if(moves<=0){state='lose';msg='Hamle bitti';sfx('miss')}else{state='play';if(!possible()){fresh();msg='Karıştırıldı'}}};
const swap=(a,b)=>{const p=g[a[0]][a[1]],q=g[b[0]][b[1]];if(p.t==-2||q.t==-2||p.ice||q.ice)return sfx('miss');const bomb=p.s==3?[a,q]:q.s==3?[b,p]:null;
if(bomb){moves--;chain=1;const set=new Set([bomb[0][0]*8+bomb[0][1]]);g[bomb[0][0]][bomb[0][1]].s=0;I.forEach(r=>I.forEach(k=>{if(bomb[1].s==3||g[r][k].t==bomb[1].t)set.add(r*8+k)}));clear(set);return}
swapG(a,b);const ok=runs().length;if(!ok){swapG(a,b);p.ox=(b[1]-a[1])*24;p.oy=(b[0]-a[0])*24;sfx('miss');state='busy';return}
p.ox=(a[1]-b[1])*48;p.oy=(a[0]-b[0])*48;q.ox=-p.ox;q.oy=-p.oy;moves--;state='busy';sfx('move')};
const P=e=>{const r=c.getBoundingClientRect(),s=Math.min(r.width/400,r.height/520);return[(e.clientX-r.left-(r.width-400*s)/2)/s,(e.clientY-r.top-(r.height-520*s)/2)/s]};
const cell=([a,b])=>a<8||a>=392||b<110||b>=494?null:[(b-110)/48|0,(a-8)/48|0];
c.onpointerdown=e=>{if(state=='win'||state=='lose'){reset();return}if(state!='play')return;const p=P(e),k=cell(p);if(!k)return;
if(ham){ham=false;hammers--;chain=1;clear(new Set([k[0]*8+k[1]]));return}
if(sel&&Math.abs(sel[0]-k[0])+Math.abs(sel[1]-k[1])==1){swap(sel,k);sel=null;return}sel=k;from=p;c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(!from||!sel||state!='play')return;const p=P(e),dx=p[0]-from[0],dy=p[1]-from[1];if(Math.max(Math.abs(dx),Math.abs(dy))<22)return;const h=Math.abs(dx)>Math.abs(dy),r=sel[0]+(h?0:Math.sign(dy)),k=sel[1]+(h?Math.sign(dx):0);if(r>=0&&r<8&&k>=0&&k<8)swap(sel,[r,k]);sel=from=null};
c.onpointerup=()=>from=null;$('#mp').onclick=()=>{const y=load('lokumy',{}),m=modal(`<h2>Bölüm haritası</h2><div class="opt">${[...Array(Math.max(load('lokummax',1),load('lokumlv',1)))].map((_,i)=>`<button class="alt" data-l="${i+1}">${i+1}<br>${'★'.repeat(y[i+1]||0)||'·'}</button>`).join('')}</div>`,'Kapat');m.onclick=e=>{const l=e.target.dataset.l;if(l){lv=+l;reset();m.style.display='none'}}};hm.onclick=()=>{if(hammers&&state=='play')ham=!ham};
const txt=(t,a,b,s=18,col='#fff')=>{x.font=`800 ${s}px system-ui`;x.textAlign='center';x.fillStyle=col;x.fillText(t,a,b)},box=(a,b,w,h,r,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.04,(now-(last||now))/1000);last=now;
let moving=false;const step=520*dt;for(const r of g)for(const p of r){for(const k of['ox','oy'])p[k]-=Math.sign(p[k])*Math.min(Math.abs(p[k]),step);if(p.ox||p.oy)moving=true}
if(state=='busy'&&!moving&&dt)settle();
const bg=x.createLinearGradient(0,0,0,520);bg.addColorStop(0,'#4b2a5e');bg.addColorStop(1,'#1f1633');box(0,0,400,520,18,bg);
txt(`Bölüm ${lv}`,70,32);txt(`Hamle ${moves}`,330,32);if(tar){x.drawImage(spr[tar.t],122,44);txt(`${Math.max(0,tar.n)} tane topla`,240,76,20,'#ffd98a')}else{txt(`${score} / ${goal()}`,200,62,22,'#ffd98a');box(40,76,320,12,6,'#0007');box(40,76,320*Math.min(1,score/goal()),12,6,'#e8a33d')}
box(4,106,392,392,14,'#0006');x.save();x.beginPath();x.rect(8,110,384,384);x.clip();
g.forEach((r,i)=>r.forEach((p,j)=>{const a=8+j*48,b=110+i*48;box(a+2,b+2,44,44,10,(i+j)%2?'#ffffff12':'#ffffff1c');if(sel&&sel[0]==i&&sel[1]==j)box(a+1,b+1,46,46,10,'#ffd98a66');if(p.t==-2){box(a+p.ox+4,b+p.oy+4,40,40,6,'#a9713c');box(a+p.ox+9,b+p.oy+22,30,5,1,'#6b4226');box(a+p.ox+22,b+p.oy+9,5,30,1,'#6b4226')}else x.drawImage(spr[p.s==3?6:p.t],a+p.ox,b+p.oy);if(p.ice)box(a+p.ox+3,b+p.oy+3,42,42,9,'#bfe9ff99');if(p.s==1||p.s==2){for(const d of[-7,7])p.s==1?box(a+p.ox+6,b+p.oy+23+d,36,3,2,'#ffffffdd'):box(a+p.ox+23+d,b+p.oy+6,3,36,2,'#ffffffdd')}}));x.restore();
parts=parts.filter(p=>{p.l-=dt;p.vy+=600*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;box(p.x,p.y,6,6,3,p.c);return p.l>0});
if(msg){box(60,270,280,48,14,'#000c');txt(msg,200,302,22)}if(state=='win'||state=='lose')txt('Devam için dokun',200,345,17);
hm.textContent=ham?'Kırılacak taşa dokun':`🔨 Çekiç ${hammers}`;$('#score').textContent=`Rekor ${load('rekor_lokum',0)}`};
GAMES.lokum.onOpt=reset;reset();raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)}};
