GAMES['2048']={name:'2048',icon:'🔢',sub:'Kaydır ve birleştir',bg:'linear-gradient(135deg,#f7971e,#c0392b)',how:'Parmağını kaydır. Aynı sayılar birleşir. Geri al ile son hamleni düzelt.',tune:[392,494,587,494,440,523,659,523],
opts:[{k:'mod',t:'Mod',c:[['serbest','Serbest'],['hedef','Hedefli']]},{k:'tema',t:'Renk teması',c:[[52,'Sıcak'],[210,'Okyanus'],[310,'Neon']]},{k:'n',t:'Tahta boyutu',c:[[4,'4×4'],[5,'5×5'],[6,'6×6']]}],
start(el){el.innerHTML='<div id="grid"></div><div class="row"><button id="un" class="alt">↶ Geri al</button><button id="new">Yeni oyun</button></div>';
const grid=$('#grid');let N,tiles,score,prev,busy,tm,left,gl=load('g2048lv',0);const goal=()=>[[64,45],[128,80],[256,150],[512,280],[1024,540],[2048,1050]][Math.min(5,gl)];
const hud=t=>{save('devam_2048',[N,score,tiles.map(q=>[q.v,q.r,q.c]),left]);$('#score').textContent=t||(cfg.mod=='hedef'?`Hedef ${goal()[0]}　Hamle ${left}`:`Skor: ${score}　Rekor: ${Math.max(score,load('rekor_2048',0))}`)};
const paint=t=>{const b=t.el.firstChild,l=Math.log2(t.v);b.textContent=t.v;b.style.background=`hsl(${(cfg.tema-l*24+720)%360} 85% ${l<3?72:56}%)`;b.style.color=l<3?'#4a3418':'#fff';b.style.fontSize=`${(String(t.v).length>3?28:40)/N}cqw`;t.el.style.transform=`translate(${t.c*100}%,${t.r*100}%)`};
const make=(v,r,c)=>{const e=document.createElement('div');e.className='t';e.style.width=e.style.height=100/N+'%';e.innerHTML='<b></b>';grid.append(e);const t={v,r,c,el:e};tiles.push(t);paint(t)};
const at=(r,c)=>tiles.find(t=>t.r==r&&t.c==c);
const add=()=>{const f=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!at(r,c))f.push([r,c]);if(f.length)make(((r,m)=>m>=128&&r<.08?8:r<.32?4:2)(Math.random(),Math.max(0,...tiles.map(q=>q.v))),...f[Math.random()*f.length|0])};
const set=a=>{grid.innerHTML='';tiles=[];a.forEach(x=>make(...x))};
const reset=()=>{clearTimeout(tm);busy=false;N=cfg.n;score=0;prev=null;left=goal()[1];set([]);add();add();hud()};
const stuck=()=>tiles.length==N*N&&tiles.every(t=>[at(t.r,t.c+1),at(t.r+1,t.c)].every(o=>!o||o.v!=t.v));
const move=d=>{if(busy)return;const snap=[tiles.map(t=>[t.v,t.r,t.c]),score,left],dead=[],merged=[];let moved=false;
for(let l=0;l<N;l++){const pos=i=>[[l,i],[l,N-1-i],[i,l],[N-1-i,l]][d],line=[];for(let i=0;i<N;i++){const t=at(...pos(i));if(t)line.push(t)}
let j=0,last;for(const t of line){if(last&&last.v==t.v){[t.r,t.c]=[last.r,last.c];dead.push(t);merged.push(last);last.v*=2;score+=last.v;last=null;moved=true}else{const[r,c]=pos(j++);if(r!=t.r||c!=t.c)moved=true;t.r=r;t.c=c;last=t}}}
if(!moved)return;prev=snap;busy=true;sfx(merged.length?'merge':'move');tiles.forEach(t=>t.el.style.transform=`translate(${t.c*100}%,${t.r*100}%)`);
tm=setTimeout(()=>{dead.forEach(t=>t.el.remove());tiles=tiles.filter(t=>!dead.includes(t));merged.forEach(t=>{paint(t);const b=t.el.firstChild;b.style.animation='none';b.offsetWidth;b.style.animation='';b.className='pop'});add();record(score);busy=false;
if(cfg.mod=='hedef'){left--;const won=tiles.some(q=>q.v>=goal()[0]);if(won||left<=0){busy=true;if(won){gl++;save('g2048lv',gl)}sfx(won?'goal':'miss');hud(won?`Hedef tamam! Sırada bölüm ${gl+1}`:'Hamle bitti, tekrar');tm=setTimeout(reset,1600);return}}if(stuck()){sfx('miss');hud('Oyun bitti: '+score)}else if(merged.some(t=>t.v==2048)){sfx('goal');hud('2048! Devam et')}else hud()},130)};
let s;grid.onpointerdown=e=>{s=[e.clientX,e.clientY];grid.setPointerCapture(e.pointerId)};
grid.onpointerup=e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];if(Math.max(Math.abs(x),Math.abs(y))>20)move(Math.abs(x)>Math.abs(y)?(x<0?0:1):(y<0?2:3))};
const key=e=>{const d=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);if(d>=0){e.preventDefault();move(d)}};addEventListener('keydown',key);
$('#un').onclick=()=>{if(prev&&!busy){set(prev[0]);score=prev[1];left=prev[2];prev=null;hud()}};$('#new').onclick=reset;GAMES['2048'].onOpt=q=>{if(q=='n'||q=='mod')reset();else tiles.forEach(paint)};const z=load('devam_2048');if(z&&z[0]==cfg.n){[N,score]=z;left=z[3]||goal()[1];prev=null;set(z[2]);hud()}else reset();
return()=>{clearTimeout(tm);removeEventListener('keydown',key)}}};
