// Main page: the head shows my games, its cable runs down the page and switches each one on.
$('#word').innerHTML=(()=>{const g=[];WORD.split(/(?=M)/).forEach(p=>{const x=p.match(/-?[\d.]+(?=[ ,L]|\s)/g).filter((_,i)=>i%2===0).map(Number),a=Math.min(...x),b=Math.max(...x),l=g.find(q=>a>=q.a-2&&b<=q.b+2);if(l)l.d+=p;else g.push({a,b,d:p})});return g.sort((p,q)=>p.a-q.a).map((q,i)=>`<path fill-rule="evenodd" style="--i:${i}" d="${q.d}"/>`).join('')})();
$('#ln').setAttribute('d',LINE);$('#hs').setAttribute('d',SHAPE);$('#plug').setAttribute('d',PLUG);$('#pad').innerHTML=padSVG();$('#pad2').innerHTML=padSVG();grain();
const once=sessionStorage.getItem('intro');if(once||calm||scrollY>80)document.documentElement.classList.add('done');sessionStorage.setItem('intro','1');
const t0=performance.now()+(once||calm?0:2100);

/* ---------- the head ---------- */
const hero=$('.hero'),COL=['#43DBE8','#2cc4ff','#ffc85a'];let ch=0,touched=0,sparks=[];
for(let i=0;i<46;i++){const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('r',3+Math.random()*5);e.setAttribute('fill',i%4?'#fff':'#43DBE8');e.setAttribute('opacity',.25+Math.random()*.7);$('#w0').append(e);sparks.push({e,x:90+Math.random()*1000,y:Math.random(),v:.02+Math.random()*.05,s:Math.random()*6})}
function arts(){const h={wi1:'a/lumen/hero.webp',wd1:'a/lumen/drone.webp',wd2:'a/lumen/drone2.webp',wi2:'a/plant/hero.webp',wd3:'a/plant/cat-tuxedo.webp'};for(const k in h)$('#'+k).setAttribute('href',h[k])}
addEventListener('load',()=>setTimeout(arts,300));
function channel(n,auto){ch=(n+3)%3;if(!auto)touched=1;$$('.hero .w').forEach((w,i)=>{w.classList.toggle('on',i===ch);w.classList.toggle('flick',i===ch)});$$('.c').forEach((w,i)=>w.classList.toggle('on',i===ch));$('#pad .padbody').setAttribute('fill',COL[ch]);if(!auto)tone(110,.4,'sawtooth',.06,330)}
wirePad($('#pad'),k=>channel(ch+(['left','up','l','u'].includes(k)?-1:1)));
$('#head').addEventListener('click',e=>{if(!e.target.closest('[data-b]')&&ch)$(ch===1?'#lumen':'#plant').scrollIntoView()});
let sw=null;hero.addEventListener('pointerdown',e=>sw={x:e.clientX,y:e.clientY});hero.addEventListener('pointerup',e=>{if(!sw)return;const d=e.clientX-sw.x;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-sw.y)*1.5)channel(ch+(d<0?1:-1));sw=null});
if(!calm)setInterval(()=>{if(!touched&&scrollY<innerHeight*.4&&performance.now()>t0+1500)channel(ch+1,1)},4200);

/* ---------- the plant pots ---------- */
['sunflower','lavender','tomato','orchid','rarebloom'].forEach((p,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Water the plant');b.innerHTML=`<img src="a/plant/${p}.webp" alt="" loading="lazy">`;b.g=.4;b.onclick=()=>{b.g=Math.min(1.25,b.g+.22);b.firstChild.style.setProperty('--g',b.g);tone(480+i*70,.28,'sine',.14,900)};$('.pots').append(b)});

/* ---------- cable and scenes ---------- */
const cv=$('#wire'),line=new Path2D(LINE),holes=Object.values(BTN).map(([x,y])=>`M${x-35} ${y}a35 35 0 1 0 70 0a35 35 0 1 0 -70 0Z`).join(''),pad=new Path2D(PAD+'M310 475V440a35 35 0 0 1 70 0V475H413a35 35 0 0 1 0 70H380V577a35 35 0 0 1 -70 0V545H276a35 35 0 0 1 0 -70Z'+holes),nums=SHAPE.match(/[A-Z]|-?[\d.]+/g);
const tracks=$$('.track').map(el=>({el,sc:$('.scene',el),w:$('.world',el),bg:$('.bg',el),col:getComputedStyle(el).getPropertyValue('--c').trim(),p:0}));
let cx,W,H,segs=[],small;
const box=e=>{const b=e.getBoundingClientRect();return{x:b.left,y:b.top+scrollY,w:b.width,h:b.height}};
// own sampling (M, C and L only): the browser's getPointAtLength is slow on phones
function sample(d){const n=d.match(/[MCL]|-?[\d.]+(?:e-?\d+)?/g),q=[];let c,x=0,y=0,i=0;while(i<n.length){if(/[MCL]/.test(n[i]))c=n[i++];const v=k=>+n[i+k];if(c==='C'){const a=[x,y,v(0),v(1),v(2),v(3),v(4),v(5)],N=Math.max(24,Math.ceil((Math.hypot(a[2]-x,a[3]-y)+Math.hypot(a[4]-a[2],a[5]-a[3])+Math.hypot(a[6]-a[4],a[7]-a[5]))/9));
    for(let k=1;k<=N;k++){const t=k/N,u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];q.push({x:b[0]*a[0]+b[1]*a[2]+b[2]*a[4]+b[3]*a[6],y:b[0]*a[1]+b[1]*a[3]+b[2]*a[5]+b[3]*a[7]})}x=a[6];y=a[7];i+=6}else{x=v(0);y=v(1);q.push({x,y});i+=2}}
  const P=[q[0]],M=[q[0].y];let need=7;for(let k=1;k<q.length;k++){let A=q[k-1];const B=q[k];let l=Math.hypot(B.x-A.x,B.y-A.y);while(l>=need){const f=need/l;A={x:A.x+(B.x-A.x)*f,y:A.y+(B.y-A.y)*f};P.push(A);M.push(Math.max(M[M.length-1],A.y));l-=need;need=7}need-=l}
  const e=q[q.length-1];P.push(e);M.push(Math.max(M[M.length-1],e.y));return{P,M,D:new Float32Array(P.length),V:new Float32Array(P.length),h:0}}
// a knot that runs down through the gap, starting at x0,y0 and ending pointing down at x1,y1
function knot(x0,y0,g,x1,y1,s){const R=small?W*.19:Math.min(W*.1,165),cy=g.y+g.h*.52,m=W/2+s*W*(small?.08:.17),K=R*.5523,X=v=>(m+s*v).toFixed(1),arc=`C${X(R)} ${cy+K} ${X(K)} ${cy+R} ${X(0)} ${cy+R}C${X(-K)} ${cy+R} ${X(-R)} ${cy+K} ${X(-R)} ${cy}C${X(-R)} ${cy-K} ${X(-K)} ${cy-R} ${X(0)} ${cy-R}`;
  return`M${x0} ${y0}C${x0} ${y0+g.h*.2} ${m+s*R} ${cy-R*2.6} ${m+s*R} ${cy}${arc}C${m+s*R*2.2} ${cy-R} ${x1} ${cy+R*.6} ${x1} ${y1}`}
let lastW=0,lastH=0;
function build(){W=innerWidth;H=innerHeight;small=W<760;cx=fit(cv,W,H);const keep=segs.map(s=>s.h/s.P.length);
  tracks.forEach(t=>{const s=Math.min(H*(small?.5:.64)/1420,W*.84/1220);t.s0=s;t.x0=W/2-610*s;t.y0=H*.27-82*s;t.b=box(t.el);t.sock={x:t.x0+600*s,y:t.y0+82*s-(small?20:26)}});
  $('#head').style.transform='none';const hd=box($('#head')),k=hd.h/1420,g=$$('.gap').map(box),f=box($('.outlet')),lo=box($('.loose')),me=box($('.me'));
  const px=hd.x+hd.w/2+(739-590)*k,py=hd.y+(1398-20)*k,ex=small?20:W*.065,T=tracks;
  segs=[sample(knot(px,py,g[0],T[0].sock.x,T[0].b.y+T[0].sock.y,1)),sample(knot(W/2,T[0].b.y+T[0].b.h,g[1],T[1].sock.x,T[1].b.y+T[1].sock.y,-1)),
    sample(`M${W/2} ${T[1].b.y+T[1].b.h}`+knot(W/2,T[1].b.y+T[1].b.h,g[2],ex,lo.y+40,1).replace(/^M[^C]*/,'')+`L${ex} ${me.y+me.h*.8}C${ex} ${me.y+me.h+H*.3} ${f.x+f.w/2} ${f.y-H*.42} ${f.x+f.w/2} ${f.y+f.h/2-12}`)];
  segs.forEach((s,i)=>{if(keep[i])s.h=keep[i]*s.P.length});arena.resize()}
const ar=$('.arena'),arena=new Arena(ar,{n:4,top:.1,band:.34,from:[.72,.8],onhit:n=>$('.tag').textContent=n+(n>1?' drones':' drone')+' down'});
$('#lumen .world').addEventListener('pointerdown',e=>{if(e.target.closest('a')||tracks[0].p<.55&&!calm)return;const r=ar.getBoundingClientRect();arena.shoot(e.clientX-r.left,e.clientY-r.top)});
let mx=-99,my=-99,lx=-99,twang=0;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
function shapePath(s,x,y){let o='',n=0;for(const q of nums){if(/[A-Z]/.test(q)){o+=q==='V'?'L':q;if(q==='V'){o+=(265*s+x).toFixed(1)+' '+(1256*s+y).toFixed(1);n=-1}else n=0}else if(n>=0){o+=(n%2?+q*s+y:+q*s+x).toFixed(1)+' ';n++}else n=0}return o}
function plugAt(x,y,a,z){cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(z,z);cx.fillStyle='#fff';cx.fillRect(-40,-70,80,122);cx.fillRect(-30,58,60,47);cx.fillStyle='#000';cx.fillRect(-20,66,40,8);cx.restore()}
function socket(x,y,c,on){const w=small?58:76,h=small?38:50;cx.save();cx.lineWidth=3;cx.fillStyle='#07090c';cx.strokeStyle=on?c:'#76848a';if(on){cx.shadowColor=c;cx.shadowBlur=36}cx.beginPath();cx.roundRect(x-w/2,y-h/2,w,h,9);cx.fill();cx.stroke();cx.restore();if(!on){cx.fillStyle='#76848a';cx.fillRect(x-13,y-9,6,18);cx.fillRect(x+7,y-9,6,18)}}

function frame(t){requestAnimationFrame(frame);if(document.hidden)return;const S=scrollY;easeLook();cx.clearRect(0,0,W,H);
  if(S<H){if(!calm)$('#head').style.transform=`perspective(1300px) rotateY(${look.x*13}deg) rotateX(${-look.y*9}deg)`;const q=calm?1:t/1000;if(ch===0)for(const s of sparks){s.e.setAttribute('cx',s.x+Math.sin(q+s.s)*24);s.e.setAttribute('cy',1260-((s.y+q*s.v)%1)*1200)}
    $('#wi1').setAttribute('transform',`translate(${-look.x*90} ${-look.y*60})`);$('#wi2').setAttribute('transform',`translate(${-look.x*90} ${-look.y*60})`)}
  if(calm)return arena.draw(t);
  // scenes
  tracks.forEach((T,i)=>{const top=T.b.y-S,rng=T.b.h-H;T.p=clamp(-top/rng);T.hold=clamp(S-T.b.y,0,rng);if(top>H||top<-T.b.h)return;
    const sg=segs[i],on=sg.h>=sg.P.length-4;if(on!==T.on){T.on=on;T.el.classList.toggle('on',on);if(on){tone(80,.12,'square',.16);tone(70,.8,'sawtooth',.09,440,.08)}}
    const e=clamp((T.p-.1)/.46),z=e*e*(3-2*e),s1=Math.max(W/560,H/400),s=T.s0*Math.pow(s1/T.s0,z),fx=mix(T.x0+600*T.s0,W/2,z),fy=mix(T.y0+780*T.s0,H/2,z),x=fx-600*s,y=fy-780*s+Math.max(0,0);
    T.el.classList.toggle('full',e>.86);T.w.style.clipPath=e>=1?'none':`path("${shapePath(s,x,y)}")`;T.bg.style.transform=`translate(${-look.x*26}px,${-look.y*18}px) scale(${mix(small?1:.9,1,z)<1?1:1})`;
    const oy=top>0?top:top+T.hold;
    if(e<1){cx.save();cx.beginPath();cx.rect(0,Math.max(0,oy),W,H);cx.clip();cx.globalAlpha=1-clamp((e-.55)/.4);cx.translate(x,y+oy);cx.scale(s,s);cx.lineWidth=25;cx.miterLimit=6;cx.strokeStyle=on?'#fff':'#56636a';cx.stroke(line);cx.fillStyle=on?T.col:'#2a3338';cx.fill(pad,'evenodd');cx.restore();
      cx.globalAlpha=1-clamp(e/.35);T.k=cx.globalAlpha;socket(T.sock.x,T.sock.y+oy-(1-T.k)*160,T.col,on);cx.globalAlpha=1}else T.k=0});
  if(tracks[0].p>.4&&tracks[0].b.y-S>-tracks[0].b.h)arena.draw(t);
  const dusk=clamp((tracks[1].p-.6)/.4);$('#plant').style.setProperty('--dusk',(dusk*.62).toFixed(2));if(tracks[1].p>.55)$$('.pots button').forEach((b,i)=>{const g=.4+dusk*(.45+i*.05);if(g>b.g+.03){b.g=g;b.firstChild.style.setProperty('--g',g)}});
  // cable
  const w=small?6:9;cx.lineCap=cx.lineJoin='round';
  segs.forEach((s,i)=>{const P=s.P,T=tracks[i],hold=T?T.hold:0,al=T&&T.k!==undefined&&T.p>0?T.k:1,lift=T&&T.p>0?(1-al)*160:0;let a=0,b=P.length-1,lim=S+H*(i===2&&S+H>document.documentElement.scrollHeight-40?1:.66);if(!i)lim=Math.min(lim,P[0].y+S*1.5);
    if(t<t0&&S<40)return;while(a<b){const c=(a+b+1)>>1;s.M[c]<=lim?a=c:b=c-1}s.h+=(a-s.h)*.13;if(Math.abs(a-s.h)<.6||T&&T.p>.02||P[P.length-1].y<S-H)s.h=a;const h=Math.round(s.h);if(P[0].y>S+H+300||P[P.length-1].y+hold<S-60||al<=0)return;
    const oy=hold-S-lift;let A=-1,B=-1;for(let j=0;j<=h;j++){const y=P[j].y+oy;if(y>-160&&y<H+160){if(A<0)A=j;B=j}}if(A<0)return;
    for(let j=A+1;j<B;j++){const p=P[j],y=p.y+oy;if(Math.abs(y-my)<26&&(p.x-lx)*(p.x-mx)<0&&Math.abs(mx-lx)<260){s.V[j]+=(mx-lx)*.3;if(t-twang>150){twang=t;tone(150+(j%40)*7,.6,'triangle',.07)}}}
    for(let r=0;r<3;r++)for(let j=A+1;j<B;j++)s.V[j]=(s.V[j]+.24*(s.D[j-1]-2*s.D[j]+s.D[j+1])-.012*s.D[j])*.985;for(let j=A+1;j<B;j++)s.D[j]=clamp(s.D[j]+s.V[j],-44,44);
    const p2=new Path2D;p2.moveTo(P[A].x+s.D[A],P[A].y+oy);for(let j=A+1;j<=B;j++)p2.lineTo(P[j].x+s.D[j],P[j].y+oy);
    cx.globalAlpha=al;cx.strokeStyle='#43dbe824';cx.lineWidth=w*3.6;cx.stroke(p2);cx.strokeStyle='#fff';cx.lineWidth=w;cx.stroke(p2);
    cx.fillStyle='#43dbe8';for(let j=Math.floor(t/13)%64;j<h;j+=64)if(j>=A&&j<=B){cx.beginPath();cx.arc(P[j].x+s.D[j],P[j].y+oy,w*.36,0,7);cx.fill()}
    const e=P[h],f=P[Math.max(0,h-3)];if(h>2)plugAt(e.x+s.D[h],e.y+oy,Math.atan2(e.y-f.y,e.x-f.x)-Math.PI/2,w/25*(i===2?1.6:1.35));cx.globalAlpha=1;
    if(i===2){const on=h>=P.length-4;if(on!==s.on){s.on=on;$('.outlet').classList.toggle('on',on);if(on)[262,392,523].forEach((f,i)=>tone(f,.9,'triangle',.09,0,i*.12))}}});
  lx=mx}

/* ---------- the loose cable: a small game ---------- */
const sn=$('#snake'),g=sn.getContext('2d'),C=20,GW=32,GH=20;let body,dir,q2,food,alive=false,best=0,acc=0,lt=0;
const free=()=>{let f;do f={x:1+Math.random()*(GW-2)|0,y:1+Math.random()*(GH-2)|0};while(body.some(b=>b.x===f.x&&b.y===f.y));return f};
function reset(){body=[...Array(7)].map((_,i)=>({x:11-i,y:10}));dir='right';q2=[];food=free();$('#sc').textContent=0}
const V2={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},OPP={up:'down',down:'up',left:'right',right:'left'};
function turn(d){if(!alive)return start();const l=q2[q2.length-1]||dir;if(d!==l&&d!==OPP[l]&&q2.length<3)q2.push(d)}
function start(){reset();alive=true;acc=0;$('#play').hidden=true;sn.focus({preventScroll:true});tone(262,.3,'triangle',.1,523)}
function over(){alive=false;best=Math.max(best,body.length-7);$('#best').textContent='best '+best;$('#play').hidden=false;$('#play').textContent='Again';tone(200,.6,'sawtooth',.09,50)}
function step(){dir=q2.shift()||dir;const h={x:(body[0].x+V2[dir][0]+GW)%GW,y:(body[0].y+V2[dir][1]+GH)%GH};if(body.slice(0,-1).some(b=>b.x===h.x&&b.y===h.y))return over();body.unshift(h);if(h.x===food.x&&h.y===food.y){food=free();$('#sc').textContent=body.length-7;tone(660+body.length*18,.16,'square',.06)}else body.pop()}
function drawSnake(t){g.fillStyle='#05080b';g.fillRect(0,0,640,400);g.fillStyle='#14212677';for(let x=0;x<GW;x++)for(let y=0;y<GH;y++)g.fillRect(x*C+9,y*C+9,2,2);
  const r=5+(calm?0:Math.sin(t/160)*2);g.fillStyle='#43dbe8';g.shadowColor='#43dbe8';g.shadowBlur=22;g.beginPath();g.arc(food.x*C+10,food.y*C+10,r+2,0,7);g.fill();g.shadowBlur=0;
  g.strokeStyle='#fff';g.lineWidth=8;g.lineCap=g.lineJoin='round';g.beginPath();body.forEach((b,i)=>{const p=body[i-1],X=b.x*C+10,Y=b.y*C+10;!i||Math.abs(p.x-b.x)+Math.abs(p.y-b.y)>1?g.moveTo(X,Y):g.lineTo(X,Y)});g.stroke();
  const h=body[0];g.save();g.translate(h.x*C+10,h.y*C+10);g.rotate({right:0,down:1,left:2,up:3}[dir]*Math.PI/2);g.fillStyle='#fff';g.fillRect(-9,-9,17,18);g.fillRect(9,-6,7,12);g.restore()}
reset();drawSnake(0);let snOn=false;new IntersectionObserver(e=>snOn=e[0].isIntersecting).observe(sn);
(function loop(t){requestAnimationFrame(loop);const d=Math.min(60,t-lt);lt=t;if(!snOn)return;if(alive){acc+=d;const sp=Math.max(62,118-body.length*1.6);while(acc>sp&&alive){acc-=sp;step()}}drawSnake(t)})(0);
$('#play').onclick=start;
$$('[data-b]',$('#pad2')).forEach(e=>{const go=()=>{const k=e.dataset.b;press($('#pad2'),k);V2[k]?turn(k):alive||start()};e.addEventListener('pointerdown',go);e.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();go()}})});
let ss=null;sn.addEventListener('pointerdown',e=>ss={x:e.clientX,y:e.clientY});sn.addEventListener('pointermove',e=>{if(!ss)return;const a=e.clientX-ss.x,b=e.clientY-ss.y;if(Math.max(Math.abs(a),Math.abs(b))>22){turn(Math.abs(a)>Math.abs(b)?a>0?'right':'left':b>0?'down':'up');ss={x:e.clientX,y:e.clientY}}});addEventListener('pointerup',()=>ss=null);
addEventListener('keydown',e=>{const k=KEYS[e.key];if(!k)return;if(alive&&snOn){e.preventDefault();press($('#pad2'),k);turn(k)}else if(scrollY<innerHeight*.5&&(k==='left'||k==='right')){press($('#pad'),k);channel(ch+(k==='right'?1:-1))}else if(scrollY<innerHeight*.5){seen.push(k);if(seen.length>8)seen.shift()}});

build();addEventListener('resize',()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>120)build()});addEventListener('load',build);document.fonts.ready.then(build);requestAnimationFrame(frame);
