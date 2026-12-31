GAMES.golge={name:'Gölge Ustası',icon:'🏮',sub:'Küpleri çevir, sureti bul',bg:'linear-gradient(135deg,#b3541e,#3b1f4a)',tune:[294,311,370,392,370,311,294,262],
opts:[{k:'zor',t:'Hassasiyet',d:1,c:[[.8,'Kolay'],[.85,'Normal'],[.91,'Zor']]},{k:'kup',t:'Küp rengi',c:[[24,'Ahşap'],[190,'Turkuaz'],[345,'Nar']]}],how:'Alttaki küpleri parmağınla çevir. Perdedeki gölge altın renkli surete oturunca bölüm biter. ↺ ↻ yan yatırır, ipucu doğru açıya yaklaştırır.',
start(el){el.innerHTML='<canvas width="400" height="640"></canvas><div class="row"><button class="alt" id="rl">↺</button><button id="ip">💡 İpucu</button><button class="alt" id="rr">↻</button></div>';
const F=[['Lale','#.#.#|#####|#####|.###.|..#..|#.#.#|.###.'],['Balık','..##..#|.####.#|#######|.####.#|..##..#'],['Kedi','#...#..|#####..|#####..|.###..#|.######|..####.'],['Vapur','...#...|..##...|.####..|#######|.#####.'],['Deve','##.....|.#..##.|.#.####|.######|...####|...#..#'],['Cami','...#...|.#.#.#.|.#####.|#######|##.#.##'],['Çaydanlık','...#...|..###..|#.####.|#######|.####.#|.###...'],['Kuş','.....##|#...###|##.###.|.#####.|..###..|...#...'],['Kalp','.##.##.|#######|#######|.#####.|..###..|...#...'],['Yıldız','...#...|..###..|#######|.#####.|.##.##.|.#...#.'],['Ağaç','...#...|..###..|.#####.|#######|...#...|..###..'],['Anahtar','.###...|#...#..|#...###|#...#.#|.###...'],['Şemsiye','..###..|.#####.|#######|...#...|...#...|.#.#...|..#....'],['Roket','...#...|..###..|..#.#..|..###..|.#####.|##.#.##'],['Fincan','..#.#..|.#.#...|#####..|######.|#####.#|.###.#.'],['Elma','....#..|..##...|.##.##.|#######|#######|.#####.|..#.#..'],['Mantar','..###..|.#.###.|###.###|#######|..###..|..###..'],['Uçak','...#...|...#...|..###..|#######|...#...|..###..'],['Kelebek','##...##|###.###|.#####.|..###..|.#####.|###.###|##...##'],['Çapa','...#...|..#.#..|...#...|.#####.|#..#..#|##.#.##|.#####.'],['Nota','...####|...#..#|...#..#|...#..#|.###.##|####.##|.##....'],['Hilal','..####.|.###...|###....|###....|.###...|..####.'],['Kule','..###..|..#.#..|..###..|.#####.|.#.#.#.|.#####.|##...##'],['Yelkenli','...#...|..##...|.###...|####.#.|...#...|#######|.#####.'],['Tavşan','.#...#.|.#...#.|.##.##.|.#####.|##.#.##|.#####.|..###..'],['Çan','...#...|..###..|.#####.|.#####.|.#####.|#######|...#...'],['Lamba','.#####.|#######|...#...|...#...|...#...|.#####.'],['Taç','#..#..#|##.#.##|#######|#.#.#.#|#######'],['Robot','..#.#..|.#####.|.#.#.#.|.#####.|#.###.#|..#.#..|.##.##.'],['Ev','...#...|..###..|.#####.|#######|.#.#.#.|.#.###.']];
const c=el.querySelector('canvas'),x=c.getContext('2d');let lv=load('golgelv',0),q,V,target,score,match,hints,win,t=0,drag,raf,last,name,dirty;
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const ax=(i,a)=>{const r=[Math.cos(a/2),0,0,0];r[i+1]=Math.sin(a/2);return r};
const toward=k=>{const s=q[0]<0?-1:1,r=q.map((v,i)=>v*(1-k)+(i?0:s*k)),n=Math.hypot(...r);q=r.map(v=>v/n);dirty=true};
const rot=([px,py,pz],m)=>{const[w,a,b,d]=m,tx=2*(b*pz-d*py),ty=2*(d*px-a*pz),tz=2*(a*py-b*px);return[px+w*tx+b*tz-d*ty,py+w*ty+d*tx-a*tz,pz+w*tz+a*ty-b*tx]};
const faces=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],corner=[...Array(8)].map((_,i)=>[i&4?.5:-.5,i&2?.5:-.5,i&1?.5:-.5]);
const cubes=m=>V.map(v=>corner.map(k=>rot([v[0]+k[0],v[1]+k[1],v[2]+k[2]],m)));
const poly=(g,p,cx,cy,s)=>{g.beginPath();p.forEach((v,i)=>g[i?'lineTo':'moveTo'](cx+v[0]*s,cy+v[1]*s));g.closePath()};
const shade=(cv,m,col)=>{const g=cv.getContext('2d'),k=cv.width/400;g.clearRect(0,0,cv.width,cv.height);g.fillStyle=g.strokeStyle=col;g.lineWidth=k;for(const cu of cubes(m))for(const f of faces){poly(g,f.map(i=>cu[i]),200*k,180*k,34*k);g.fill();g.stroke()}};
const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e},big=mk(400,360),gold=mk(400,360),A=mk(100,90),B=mk(100,90);
const measure=()=>{shade(B,q,'#000');const a=A.getContext('2d').getImageData(0,0,100,90).data,b=B.getContext('2d').getImageData(0,0,100,90).data;let n=0,u=0;for(let i=3;i<a.length;i+=4){const p=a[i]>100,r=b[i]>100;if(p&&r)n++;if(p||r)u++}match=n/u;dirty=false};
const level=()=>{let s=lv*97+13;const R=()=>(s=s*16807%2147483647)/2147483647;const[n,art]=F[lv%F.length],rows=art.split('|'),w=rows[0].length,h=rows.length,d=1.2+Math.min(2,lv*.25);name=n;V=[];rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch=='#')V.push([i-(w-1)/2,j-(h-1)/2,(R()-.5)*2*d])}));
q=[1,0,0,0];shade(A,q,'#000');shade(gold,q,'#ffcc33');q=mul(ax(0,.5+R()*.6),ax(1,(R()<.5?-1:1)*(.9+R()*.8)));if(lv>2)q=mul(ax(2,R()-.5),q);
const z=load('devam_golge');if(z&&z.lv==lv)q=z.q;win=0;hints=0;t=0;dirty=true};
const keep=()=>save('devam_golge',{lv,q});
const turn=(i,a)=>{if(win)return;q=mul(ax(i,a),q);dirty=true};
c.onpointerdown=e=>{if(win>1.2){lv++;save('golgelv',lv);level();return}drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(!drag)return;turn(1,(e.clientX-drag[0])*.012);turn(0,-(e.clientY-drag[1])*.012);drag=[e.clientX,e.clientY]};
c.onpointerup=c.onpointercancel=()=>{drag=null;if(!win)keep()};
el.querySelector('#rl').onclick=()=>{turn(2,-.17);sfx('move');keep()};el.querySelector('#rr').onclick=()=>{turn(2,.17);sfx('move');keep()};
el.querySelector('#ip').onclick=()=>{if(win)return;hints++;toward(.35);sfx('merge');keep()};
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.05,(now-(last||now))/1000);last=now;
if(dirty)measure();
if(!win){t+=dt;if(match>cfg.zor){win=.01;score=Math.max(1,3-hints-(t>60?1:0));record(lv+1);save('devam_golge',0);sfx('goal')}}else{win+=dt;toward(Math.min(1,dt*5))}
const fl=1+Math.sin(now/130)*.02+Math.sin(now/370)*.02;
x.fillStyle='#24140c';x.fillRect(0,0,400,640);
const g=x.createRadialGradient(200,190,20,200,190,270*fl);g.addColorStop(0,'#fff3cf');g.addColorStop(.6,'#f2c879');g.addColorStop(1,'#8a4b23');x.fillStyle=g;x.fillRect(14,14,372,348);
x.strokeStyle='#a9662f';x.lineWidth=14;x.strokeRect(9,9,382,358);x.fillStyle='#e8b04b';for(let i=20;i<390;i+=30){for(const y of[9,367]){x.beginPath();x.arc(i,y,4,0,7);x.fill()}}
x.globalAlpha=.55;x.drawImage(gold,0,0);
shade(big,q,'#1c0d05');x.globalAlpha=.78;x.shadowColor='#1c0d05';x.shadowBlur=8;x.drawImage(big,0,0);x.shadowBlur=0;x.globalAlpha=1;
const l=x.createRadialGradient(200,520,10,200,520,190);l.addColorStop(0,'#ffb34755');l.addColorStop(1,'#0000');x.fillStyle=l;x.fillRect(0,376,400,264);
const list=[];for(const cu of cubes(q))for(const f of faces){const p=f.map(i=>cu[i]),m=[0,1,2].map(k=>(p[0][k]+p[2][k])/2),cen=[0,1,2].map(k=>cu.reduce((a,v)=>a+v[k],0)/8),nz=m[2]-cen[2];if(nz>0)list.push({p,z:m[2],l:28+nz*70+(cen[1]-m[1])*30})}
list.sort((a,b)=>a.z-b.z);for(const f of list){poly(x,f.p,200,510,23);x.fillStyle=`hsl(${cfg.kup} 65% ${f.l}%)`;x.fill();x.strokeStyle='#3a1a08';x.lineWidth=1.5;x.stroke()}
x.fillStyle='#0008';x.fillRect(60,378,280,14);x.fillStyle=match>.7?'#4ef0b0':'#ffb347';x.fillRect(60,378,280*Math.min(1,match/cfg.zor),14);
if(win>.6){x.fillStyle='#000c';x.fillRect(0,250,400,110);x.fillStyle='#ffe08a';x.textAlign='center';x.font='900 34px system-ui';x.fillText(`${name}! ${'⭐'.repeat(score)}`,200,300);x.font='700 17px system-ui';x.fillStyle='#fff';x.fillText('Sonraki suret için dokun',200,338)}
$('#score').textContent=`Bölüm ${lv+1}　Uyum %${Math.min(100,Math.round(match/cfg.zor*100))}`};
level();raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);if(!win)keep()}}};
