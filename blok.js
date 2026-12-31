GAMES.blok={name:'Blok Atölyesi',icon:'🧊',sub:'3D küp bulmacası',bg:'linear-gradient(135deg,#4776e6,#8e54e9)',tune:[523,659,587,494,523,440,494,392],
how:'Parçaları tahtaya sürükle; dolan satır ve sütun patlar. Sağdaki yedek kutusuna parça saklayabilirsin. 💣 çevresini, ⭐ aynı rengi temizler. Bölüm ve Günlük modunda hamlen bitmeden tüm elmasları topla. Görevler joker kazandırır.',
opts:[{k:'mode',t:'Mod',c:[['klasik','Klasik'],['bolum','Bölüm'],['gunluk','Günlük'],['sureli','Süreli']]},{k:'n',t:'Tahta',c:[[8,'8×8'],[10,'10×10']]},{k:'th',t:'Tema',c:[['ahsap','Ahşap'],['cam','Cam'],['seker','Şeker']]}],
start(el){el.innerHTML='<div style="position:relative;touch-action:none"><div id="msg" style="position:absolute;top:32%;width:100%;text-align:center;font:900 28px system-ui;text-shadow:0 3px 8px #000;pointer-events:none"></div></div><div class="row">'+[0,1,2,3].map(i=>`<button class="alt" data-j="${i}">📊</button>`).join('')+'</div><button id="nw">Yeni oyun</button>';
const box=el.firstChild,msg=$('#msg'),T=THREE,W=box.clientWidth,H=Math.min(W*1.4,innerHeight*.64)|0,day=new Date().toLocaleDateString('sv').replace(/-/g,'');
const ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(W,H);ren.shadowMap.enabled=true;box.prepend(ren.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,100),grp=new T.Group(),fx=new T.Group(),sun=new T.DirectionalLight(0xffffff,.5);sun.position.set(-5,12,4);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-9,right:9,top:11,bottom:-11});sc.add(grp,fx,sun,new T.HemisphereLight(0xffffff,0x334466,.7));
const sq=new T.Shape();sq.moveTo(-.37,-.37);sq.lineTo(.37,-.37);sq.lineTo(.37,.37);sq.lineTo(-.37,.37);
const cube=new T.ExtrudeGeometry(sq,{depth:.35,bevelSize:.08,bevelThickness:.1,bevelSegments:3});cube.rotateX(-Math.PI/2);
const unit=new T.BoxGeometry(1,1,1),ball=new T.SphereGeometry(.22,12,10),gem=new T.OctahedronGeometry(.3);
const wc=document.createElement('canvas');wc.width=wc.height=64;{const c=wc.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,64,64);c.strokeStyle='#0003';for(let i=4;i<64;i+=9){c.beginPath();c.moveTo(0,i);c.bezierCurveTo(20,i+7,40,i-7,64,i);c.stroke()}}const wood=new T.CanvasTexture(wc);
const M={},mat=(c,o=1,k=cfg.th)=>M[c+o+k]||=k=='ahsap'?new T.MeshLambertMaterial({color:c,map:wood,transparent:o<1,opacity:o}):new T.MeshPhongMaterial({color:c,shininess:k=='cam'?40:12,specular:k=='cam'?0x333333:0x111111,transparent:o<1||k=='cam',opacity:k=='cam'?o*.92:o});
const col=c=>(cfg.th=='ahsap'?['#c47b3a','#e3b47a','#8b5a2b','#d99a55','#a4643c','#f0cb94']:cfg.th=='cam'?['#6f93b8','#6fa89a','#9787b5','#b9a27c','#b07f8c','#8aa574']:['#cf7f8b','#d9b36c','#74ab90','#729bc0','#9d87bd','#cf9068'])[c];
const SH='00|00 10|00 01|00 10 20|00 01 02|00 10 01|00 10 11|10 01 11|00 01 11|00 10 01 11|00 10 20 30|00 01 02 03|00 10 20 11|00 10 11 21|10 20 01 11|00 01 02 12|00 10 20 30 40|00 01 02 03 04|00 10 20 01 11 21 02 12 22'.split('|');
let N,g,tray,hold,score,combo,moves,left,prev,drag,ham,over,shake=0,mt=0,raf,last;const R=Math.random;
let jk=load('joker',[3,3,3]),q=load('blokq',[[0,0],[0,0],[0,0]]),st=load('blokst',{lines:0,combo:0,games:0,gems:0}),lvl=load('bloklvl',1);
const goalMode=()=>cfg.mode=='bolum'||cfg.mode=='gunluk',key=()=>'devam_blok_'+cfg.mode+cfg.n+(cfg.mode=='gunluk'?day:'');
const piece=()=>{const k=SH[R()*SH.length|0].split(' ').map(p=>[+p[0],+p[1],0]),r=R();if(r<.13)k[R()*k.length|0][2]=r<.08?1:2;return{k,c:R()*6|0}};
const snap=()=>JSON.parse(JSON.stringify({g,tray,hold,score,combo,moves,left})),set=o=>({g,tray,hold,score,combo,moves,left}=JSON.parse(JSON.stringify(o)));
const say=s=>{msg.innerHTML=s;mt=1.4},gems=()=>g.flat().filter(c=>c&&c.s==3).length;
const fits=(p,x,y)=>p.k.every(([a,b])=>x+a>=0&&y+b>=0&&x+a<N&&y+b<N&&!g[y+b][x+a]);
const any=p=>g.some((r,y)=>r.some((_,x)=>fits(p,x,y)));
const end=(win,s)=>{over=true;msg.innerHTML=s+'<br>Skor '+score;record(score);st.games++;save('blokst',st);save(key(),0);sfx(win?'goal':'miss');if(win&&cfg.mode=='bolum'){const y=load('blokyildiz',{});y[lvl]=Math.max(y[lvl]||0,1+(moves>=4)+(moves>=8));save('blokyildiz',y);lvl++;save('bloklvl',Math.max(load('bloklvl',1),lvl))}};
const addMap=()=>{const y=load('blokyildiz',{});$('#modal .card').insertAdjacentHTML('afterbegin',`<h2>Bölüm haritası</h2><div class="opt">${[...Array(load('bloklvl',1))].map((_,i)=>`<button class="alt" data-l="${i+1}">${i+1}<br>${'★'.repeat(y[i+1]||0)||'·'}</button>`).join('')}</div>`);$('#modal').onclick=e=>{const l=e.target.dataset.l;if(!l)return;lvl=+l;cfg.mode='bolum';reset();save(key(),snap());draw();$('#modal').style.display='none'}};
const task=(i,v)=>{const a=q[i];a[1]+=v;if(a[1]>=[10,1,3][i]*(a[0]+1)){jk[i]++;a[0]++;a[1]=0;save('joker',jk);say('🎯 Görev tamam! +1 joker')}save('blokq',q)};
const check=()=>{if(tray.every(p=>!p))tray=[piece(),piece(),piece()];
if(goalMode()&&!gems())return end(true,'Kazandın!');if(goalMode()&&moves<=0)return end(false,'Hamle bitti');
if(![...tray,hold].some(p=>p&&any(p))){if(jk[0]||jk[1])say('Yer yok! Joker kullan');else return end(false,'Yer kalmadı')}save(key(),snap())};
const burst=(x,z,c)=>{for(let i=0;i<5;i++){const m=new T.Mesh(unit,mat(c));m.scale.setScalar(.22);m.position.set(x,.3,z);m.v=new T.Vector3((R()-.5)*6,3+R()*5,(R()-.5)*6);fx.add(m)}};
const place=(p,x,y)=>{p.k.forEach(([a,b,s])=>g[y+b][x+a]={c:p.c,s});score+=p.k.length;moves--;
const hit=new Set,I=[...Array(N).keys()];let lines=0,bombs=0;
I.forEach(r=>{if(g[r].every(Boolean)){lines++;I.forEach(i=>hit.add(r*N+i))}if(g.every(w=>w[r])){lines++;I.forEach(i=>hit.add(i*N+r))}});
if(!lines){combo=0;sfx('move');return}
for(const i of hit){const a=i/N|0,b=i%N,o=g[a][b];if(o.s==1){bombs++;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++)if(g[a+dy]?.[b+dx])hit.add((a+dy)*N+b+dx)}if(o.s==2)g.forEach((w,yy)=>w.forEach((c,xx)=>c&&c.c==o.c&&hit.add(yy*N+xx)))}
hit.forEach(i=>{const a=i/N|0,b=i%N,o=g[a][b];if(o.s==3)st.gems++;burst(b-N/2+.5,a-N/2+.5,col(o.c));g[a][b]=null});
combo++;score+=(hit.size*2+lines*10)*combo;left+=8*lines;shake=.2*lines;st.lines+=lines;st.combo=Math.max(st.combo,combo);save('blokst',st);sfx('merge');say(combo>1?`KOMBO ×${combo}!`:'Harika!');task(0,lines);if(combo>=3)task(1,1);if(bombs)task(2,bombs)};
const put=(geo,m,x,y,z,s=[1,1,1])=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(...s);o.castShadow=o.receiveShadow=true;grp.add(o)};
const block=(c,s,x,y,z,k=1,a=1)=>{put(cube,mat(col(c),a),x,y,z,[k,k,k]);const t=y+.55*k;if(s==1)put(ball,mat('#151515',1,'seker'),x,t,z,[k,k,k]);if(s==2)put(gem,mat('#ffffff',1,'seker'),x,t,z,[k,.5*k,k]);if(s==3)put(gem,mat('#35f0ff',1,'cam'),x,t,z,[k,k,k])};
const dims=p=>[Math.max(...p.k.map(c=>c[0]))+1,Math.max(...p.k.map(c=>c[1]))+1];
const target=()=>{const[w,h]=dims(drag.p);return[Math.round(drag.x-w/2+N/2),Math.round(drag.z-2.2-h/2+N/2)]};
const show=(p,cx,y,cz,k,a)=>{const[w,h]=dims(p);p.k.forEach(([i,j,s])=>block(p.c,s,cx+(i-(w-1)/2)*k,y,cz+(j-(h-1)/2)*k,k,a))};
const draw=()=>{grp.clear();put(unit,mat(cfg.th=='ahsap'?'#5c3a1e':'#1b2a55'),0,-.3,0,[N+.4,.4,N+.4]);
g.forEach((r,y)=>r.forEach((c,x)=>{const X=x-N/2+.5,Z=y-N/2+.5;put(unit,mat(cfg.th=='ahsap'?'#3d2614':'#0e1838'),X,-.08,Z,[.92,.1,.92]);if(c)block(c.c,c.s,X,0,Z)}));
put(unit,mat('#ffd166',.3),N*.375,-.3,N/2+2.4,[N/4-.1,.1,2.4]);
[...tray,hold].forEach((p,i)=>{if(p&&drag?.i!=i)show(p,(i-1.5)*N/4,0,N/2+2.4,N/21)});
if(drag){const[x,y]=target();if(fits(drag.p,x,y))drag.p.k.forEach(([a,b])=>block(drag.p.c,0,x+a-N/2+.5,-.2,y+b-N/2+.5,1,.4));show(drag.p,drag.x,1.3,drag.z-2.2,1,1)}};
const reset=()=>{N=cfg.n;const t=Math.tan(.349),D=Math.max((N+.8)/2/(t*W/H),(N+4.8)/2/t);cam.up.set(0,0,-1);cam.position.set(0,D,1.9);cam.lookAt(0,0,1.9);
g=[...Array(N)].map(()=>Array(N).fill(null));tray=[piece(),piece(),piece()];hold=prev=drag=null;score=combo=0;left=90;over=ham=false;msg.innerHTML='';
if(goalMode()){let s=+day;const r=cfg.mode=='gunluk'?()=>(s=s*16807%2147483647)/2147483647:R,K=cfg.mode=='gunluk'?6:Math.min(12,2+lvl);moves=14+K*2;
for(let n=0;n<K*3;){const x=r()*N|0,y=r()*N|0;if(!g[y][x]){g[y][x]={c:r()*6|0,s:n<K?3:0};n++}}say(cfg.mode=='gunluk'?'Günün Görevi':'Bölüm '+lvl)}else moves=0};
const begin=()=>{reset();const z=load(key());if(z)set(z);draw()};
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),dom=ren.domElement;
const at=e=>{const r=dom.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);return ray.ray.intersectPlane(plane,new T.Vector3())};
dom.onpointerdown=e=>{if(over)return;const p=at(e);if(ham){const x=Math.floor(p.x+N/2),y=Math.floor(p.z+N/2);if(g[y]?.[x]){prev=snap();burst(p.x,p.z,col(g[y][x].c));g[y][x]=null;ham=false;jk[0]--;save('joker',jk);sfx('kick');check();draw()}return}
if(p.z<N/2+.4)return;const i=Math.max(0,Math.min(3,Math.floor((p.x+N/2)/(N/4)))),pc=i==3?hold:tray[i];if(pc){drag={i,p:pc,x:p.x,z:p.z};dom.setPointerCapture(e.pointerId);draw()}};
dom.onpointermove=e=>{if(drag){const p=at(e);drag.x=p.x;drag.z=p.z;draw()}};
dom.onpointerup=dom.onpointercancel=()=>{if(!drag)return;const{i,p,z}=drag,[x,y]=target(),before=snap();
if(i<3&&drag.x>N/4&&z>N/2+1.9){tray[i]=hold;hold=p;prev=before;check()}else if(fits(p,x,y)){prev=before;if(i==3)hold=null;else tray[i]=null;place(p,x,y);check()}drag=null;draw()};
el.onclick=e=>{const j=e.target.dataset.j;if(e.target.id=='nw'){reset();save(key(),snap());draw()}if(j==null)return;
if(j==3)return setTimeout(addMap),modal(`<h2>İstatistik</h2><p>Oyun: ${st.games}<br>Patlatılan satır: ${st.lines}<br>En uzun kombo: ${st.combo}<br>Toplanan elmas: ${st.gems}</p><h2>Görevler</h2>${['Satır patlat','3 kombo yap','Bomba patlat'].map((n,i)=>`<p>${n}: ${q[i][1]}/${[10,1,3][i]*(q[i][0]+1)}</p>`).join('')}`);
if(!jk[j]||(over&&j!=2))return;if(j==0){ham=!ham;say(ham?'Kırılacak küpe dokun':'')}else if(j==1){prev=snap();tray=[piece(),piece(),piece()];jk[1]--;check()}else if(prev){set(prev);prev=null;jk[2]--;over=false;msg.innerHTML='';save(key(),snap())}save('joker',jk);draw()};
const btns=el.querySelectorAll('[data-j]');
const frame=now=>{raf=requestAnimationFrame(frame);const dt=$('#modal').style.display=='grid'?0:Math.min(.05,(now-(last||now))/1000);last=now;
if(cfg.mode=='sureli'&&!over){left-=dt;if(left<=0)end(false,'Süre bitti')}
if(!over&&mt>0&&(mt-=dt)<=0)msg.innerHTML='';
[...fx.children].forEach(m=>{m.v.y-=18*dt;m.position.addScaledVector(m.v,dt);m.rotation.x+=dt*6;if(m.position.y<-3)fx.remove(m)});
shake=Math.max(0,shake-dt);grp.position.x=fx.position.x=(R()-.5)*shake*.6;
['🔨','🔄','↶'].forEach((s,i)=>{const t=`${s} ${jk[i]}`;if(btns[i].textContent!=t)btns[i].textContent=t});
$('#score').textContent=goalMode()?`💎 ${gems()}　Hamle ${moves}`:cfg.mode=='sureli'?`⏱ ${Math.max(0,Math.ceil(left))}　Skor ${score}`:`Skor ${score}　Rekor ${Math.max(score,load('rekor_blok',0))}`;ren.render(sc,cam)};
GAMES.blok.onOpt=begin;begin();raf=requestAnimationFrame(frame);
return()=>{cancelAnimationFrame(raf);if(!over)save(key(),snap());el.onclick=null;ren.dispose();ren.forceContextLoss()}}};
