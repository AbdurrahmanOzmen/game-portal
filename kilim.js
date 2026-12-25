GAMES.kilim={name:'Kilim Dokuyucu',icon:'🧶',sub:'Deseni tamamla',bg:'linear-gradient(135deg,#a4161a,#e09f3e)',tune:[330,370,440,494,440,370,330,294],
how:'Bir parçaya dokunup başka parçaya dokunursan yer değiştirir. Seçili parçaya tekrar dokunursan döner. Örnek düğmesi deseni kısaca gösterir. Biten kilimler koleksiyona eklenir.',
start(el){el.innerHTML='<canvas width="360" height="360"></canvas><div class="row"><button class="alt" id="or">👁 Örnek</button><button class="alt" id="ko">🖼 Koleksiyon</button></div><button id="nx" style="display:none">Sonraki kilim ▶</button>';
const c=el.firstChild,x=c.getContext('2d'),nx=$('#nx'),PAL=[['#7a1f1f','#f1e3c2','#1d3557','#e09f3e'],['#14453d','#f4ead5','#9b2226','#ee9b00'],['#3c1642','#fbe8c8','#086375','#dd614a'],['#1b263b','#e8dab2','#8d0801','#708d81']];
let lv=load('kilimlv',0),K,n,s,tiles,sel,moves,peek=0,done,tm;
const make=l=>{const q=[];for(let y=0;y<24;y++){q[y]=[];for(let i=0;i<24;i++){const a=Math.min(i,23-i),b=Math.min(y,23-y),d=(11-a)+(11-b),m=2+l%3;let v;if(a<1||b<1)v=2;else if(a<3||b<3)v=(i+y+l)%4<2?1:3;else if(d<3+l%2)v=3;else v=[0,1,2,0,3][(d/m|0)%5];if(a>2&&b>2&&(a*(3+l%4)+y)%11==0)v=1;q[y][i]=v}}return q};
const art=(g,q,l,ox,oy,u)=>q.forEach((r,y)=>r.forEach((v,i)=>{g.fillStyle=PAL[l%4][v];g.fillRect(ox+i*u,oy+y*u,u+.5,u+.5);g.fillStyle='#ffffff26';g.fillRect(ox+i*u+u*.15,oy+y*u+u*.1,u*.3,u*.8);g.fillStyle='#0002';g.fillRect(ox+i*u,oy+y*u+u*.8,u,u*.2)}));
const turn=q=>q[0].map((_,i)=>q.map(r=>r[i]).reverse()),cut=i=>[...Array(s)].map((_,y)=>K[(i/n|0)*s+y].slice(i%n*s,i%n*s+s));
const right=(q,i)=>q+''==cut(i)+'';
const level=()=>{K=make(lv);n=lv<2?3:lv<6?4:6;s=24/n;tiles=[...Array(n*n)].map((_,i)=>{let q=cut(i);for(let r=Math.random()*4|0;r--;)q=turn(q);return q});for(let i=tiles.length;i--;){const j=Math.random()*(i+1)|0;[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}sel=null;moves=0;done=false;nx.style.display='none';draw()};
const draw=()=>{const w=360/n;if(peek||done)art(x,K,lv,0,0,15);else tiles.forEach((q,i)=>{const a=i%n*w,b=(i/n|0)*w;art(x,q,lv,a,b,15);x.strokeStyle=i==sel?'#fff':right(q,i)?'#4ef0b0':'#000a';x.lineWidth=i==sel?6:2;x.strokeRect(a+2,b+2,w-4,w-4)});$('#score').textContent=`Kilim ${lv+1}　Hamle ${moves}`};
c.onpointerdown=e=>{if(done||peek)return;const r=c.getBoundingClientRect(),i=Math.min(n-1,(e.clientY-r.top)/r.height*n|0)*n+Math.min(n-1,(e.clientX-r.left)/r.width*n|0);
if(sel==null){sel=i;sfx('move')}else{if(sel==i)tiles[i]=turn(tiles[i]);else{[tiles[i],tiles[sel]]=[tiles[sel],tiles[i]];sel=null}moves++;sfx('merge')}
if(tiles.every(right)){done=true;sel=null;sfx('goal');record(lv+1);save('kilimler',[...new Set([...load('kilimler',[]),lv])]);nx.style.display=''}draw()};
$('#or').onclick=()=>{peek=1;draw();clearTimeout(tm);tm=setTimeout(()=>{peek=0;draw()},2500)};
$('#ko').onclick=()=>{const a=load('kilimler',[]),m=modal(`<h2>Koleksiyon (${a.length})</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${a.map(()=>'<canvas width="120" height="140"></canvas>').join('')||'<p>Henüz kilim dokumadın.</p>'}</div>`);
m.querySelectorAll('canvas').forEach((k,i)=>{const g=k.getContext('2d');art(g,make(a[i]),a[i],0,10,5);g.strokeStyle=PAL[a[i]%4][1];for(let j=3;j<120;j+=6){g.beginPath();g.moveTo(j,0);g.lineTo(j,10);g.moveTo(j,130);g.lineTo(j,140);g.stroke()}k.style.boxShadow='none'})};
nx.onclick=()=>{save('kilimlv',++lv);level()};level();return()=>clearTimeout(tm)}};
