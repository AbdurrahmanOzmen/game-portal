GAMES['2048']={name:'2048',icon:'🔢',how:'Parmağını kaydır. Aynı sayılar birleşir. Hedef 2048!',tune:[392,494,587,494,440,523,659,523],
start(el){let b,score,over;el.innerHTML='<div id="grid"></div><button>Yeni oyun</button>';const grid=$('#grid');
const add=()=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);b[e[Math.random()*e.length|0]]=Math.random()<.9?2:4};
const draw=()=>{grid.innerHTML=b.map(v=>`<div style="${v?`background:hsl(${50-Math.log2(v)*23} 85% 60%);box-shadow:inset 0 -4px #0004`:''}">${v||''}</div>`).join('');$('#score').textContent=over?'Oyun bitti: '+score:'Skor: '+score};
const reset=()=>{b=Array(16).fill(0);score=0;over=false;add();add();draw()};
const idx=(d,l,i)=>[l*4+i,l*4+3-i,i*4+l,(3-i)*4+l][d];
const slide=(d,src)=>{const n=[...src];let pts=0;for(let l=0;l<4;l++){const a=[0,1,2,3].map(i=>src[idx(d,l,i)]).filter(Boolean),r=[];for(let i=0;i<a.length;i++){if(a[i]==a[i+1]){r.push(a[i]*2);pts+=a[i]*2;i++}else r.push(a[i])}for(let i=0;i<4;i++)n[idx(d,l,i)]=r[i]||0}return{n,pts,moved:n.join()!=src.join()}};
const move=d=>{const r=slide(d,b);if(!r.moved)return;b=r.n;score+=r.pts;sfx(r.pts?'merge':'move');add();record(score);over=[0,1,2,3].every(k=>!slide(k,b).moved);if(over)sfx('miss');draw()};
let s;grid.onpointerdown=e=>{s=[e.clientX,e.clientY];grid.setPointerCapture(e.pointerId)};
grid.onpointerup=e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];if(Math.max(Math.abs(x),Math.abs(y))>25)move(Math.abs(x)>Math.abs(y)?(x<0?0:1):(y<0?2:3))};
const key=e=>{const d=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);if(d>=0){e.preventDefault();move(d)}};addEventListener('keydown',key);
el.querySelector('button').onclick=reset;reset();return()=>removeEventListener('keydown',key)}};
