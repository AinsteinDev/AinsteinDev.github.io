// Grandma's Plant Shop: water the plants, watch a day pass, pet the cats.
let grown=0;const pots=$$('.shelf button');
function grow(b,to){const o=b.g||.42;b.g=Math.min(1,to);b.firstChild.style.setProperty('--g',b.g);if(o<1&&b.g>=1){grown++;$('#gn').textContent=grown;if(grown===13){for(let i=0;i<14;i++)setTimeout(()=>heart(innerWidth*Math.random(),innerHeight*.8),i*90)}}}
pots.forEach((b,i)=>{b.setAttribute('aria-label','Water the '+b.dataset.n);b.onclick=()=>{grow(b,(b.g||.42)+.2);if(calm)return;for(let k=0;k<7;k++){const d=document.createElement('i');d.className='drop';d.style.left=30+Math.random()*40+'%';b.append(d);d.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(${b.clientHeight*.75}px)`,opacity:.7}],{duration:380+Math.random()*200,delay:k*45,easing:'ease-in',fill:'backwards'}).onfinish=()=>d.remove()}}});
function heart(x,y){if(calm)return;const h=document.createElement('span');h.className='heart';h.textContent='\u2665';h.style.left=x-14+'px';h.style.top=y-30+'px';document.body.append(h);h.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${(Math.random()-.5)*70}px,-150px) scale(1.3)`,opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>h.remove()}
function pet(b){const r=b.getBoundingClientRect();heart(r.left+r.width/2,r.top+20);heart(r.left+r.width*.7,r.top+30);if(!calm)b.firstElementChild.animate([{transform:'none'},{transform:'scale(1.07,.92)'},{transform:'scale(.96,1.05)'},{transform:'none'}],420)}
$$('.pair button,.walker').forEach(b=>b.onclick=()=>pet(b));
const day=$('.day'),stage=$('.stage'),says=$$('.says h2'),wk=$('.walker'),rc=$('#rain');let rx=fit(rc,stage.clientWidth,stage.clientHeight),drops=[...Array(150)].map(()=>({x:Math.random(),y:Math.random(),v:.012+Math.random()*.014})),cx=-80,dir=1,rest=0,lt=0;let till=$('.till');
addEventListener('resize',()=>rx=fit(rc,stage.clientWidth,stage.clientHeight));
// walk through the door: the picture grows around the doorway until the inside takes over
const wt=$('.walk'),fr=$('.fr'),in1=$('.in1'),bl=$('.bell'),cd=$('.walk .card');
function walk(H){if(calm||scrollY>wt.offsetHeight)return;const W=innerWidth,p=clamp(scrollY/(wt.offsetHeight-H)),e=clamp((p-.06)/.62),z=e*e*(3-2*e),k=Math.max(W/1774,H/887),ox=W<820?.7:.5,dx=1132*k-(1774*k-W)*ox,dy=590*k-(887*k-H)*.5,s=Math.pow(9,z),mx=mix(dx,W/2,z),my=mix(dy,H/2,z);
  fr.style.transform=`translate(${mx-dx*s-look.x*18*(1-z)}px,${my-dy*s-look.y*10*(1-z)}px) scale(${s})`;fr.style.opacity=1-clamp((z-.62)/.26);in1.style.transform=`scale(${mix(1.02,1.12,p)}) translate(${-look.x*14}px,${-look.y*8}px)`;
  const c=1-clamp(p/.09);cd.style.opacity=c;cd.style.visibility=c>.02?'visible':'hidden';cd.style.transform=`translateY(${(1-c)*40}px)`;bl.classList.toggle('on',p>.72);}
(function loop(t){requestAnimationFrame(loop);const dt=Math.min(50,t-lt);lt=t;easeLook();const H=innerHeight;
  walk(H);
  const d=day.getBoundingClientRect();if(d.top<H&&d.bottom>0){const p=clamp(-d.top/(d.height-H)),r=clamp((p-.24)/.12),s=clamp((p-.62)/.14);stage.style.setProperty('--r',r);stage.style.setProperty('--s',s);const k=p<.3?0:p<.68?1:2;says.forEach((h,i)=>h.classList.toggle('on',i===k));
    const w=rc.clientWidth,h=rc.clientHeight,a=r*(1-s);rx.clearRect(0,0,w,h);if(a>0&&!calm){rx.strokeStyle=`rgba(225,240,255,${a*.6})`;rx.lineWidth=1.6;rx.beginPath();for(const q of drops){q.y+=q.v*dt/16;if(q.y>1){q.y=-.05;q.x=Math.random()}rx.moveTo(q.x*w,q.y*h);rx.lineTo(q.x*w-4,q.y*h+26)}rx.stroke()}}
  if(calm)return;{const b=till.getBoundingClientRect();wk.style.visibility=b.top<H*.75&&b.bottom>H*.3?'hidden':''}const g=$('.grow').getBoundingClientRect();if(g.top<H*.7&&g.bottom>0){const q=clamp((H*.7-g.top)/(g.height*1.1));pots.forEach((b,i)=>{const z=.42+.3*clamp(q*1.8-i*.05);if(z>(b.g||.42)+.02)grow(b,z)})}
  // the cat hops along the bottom and sits down now and then
  if(rest>0)rest-=dt;else{cx+=dir*dt*.055;if(cx>innerWidth+30||cx<-110)dir*=-1;if(Math.random()<dt/9000)rest=2500+Math.random()*3500}
  const hop=rest>0?0:Math.abs(Math.sin(t/170))*9;wk.style.transform=`translate(${cx}px,${-hop}px) rotate(${rest>0?0:Math.sin(t/170)*4}deg) scaleX(${dir})`})(0);
