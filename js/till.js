// One minute at the till, like in the game: scan the plants, take the money, count out the change.
(()=>{const PR={Kale:6,Mint:7.5,Basil:8,Chili:11,Tomato:12.5,Lavender:18,Sunflower:21,Orchid:27.5,'Rare Bloom':42,Bonsai:55},FN={'Rare Bloom':'rarebloom',Bonsai:'bonsaitree'},CA=[2000,1000,500,100,50,25],$m=c=>'$'+(c/100).toFixed(2);
const root=$('.till'),work=$('.work'),intro=$('.intro');let g=null,c=null,last=0,day=0;
$('.cash').innerHTML=CA.map(v=>`<button class="${v>=100?'bill b'+v/100:'cn'}" data-v="${v}">${v>=100?'$'+v/100:v+'¢'}</button>`).join('');
const MO=['M34 62Q50 48 66 62','M36 58H64','M34 54Q50 64 66 54','M34 54Q50 72 66 54'];
function next(){const n=Object.keys(PR).filter((k,i)=>i<4+g.n*2),k=Math.random()<Math.min(.75,g.n*.2)?2:1;c={it:[...Array(k)].map(()=>n[Math.random()*n.length|0]),sc:0,tot:0,paid:0,back:[],mood:3,wait:0};
  $('.buy').innerHTML=c.it.map((n,i)=>`<button data-i="${i}" aria-label="Scan ${n}"><img src="../a/plant/${FN[n]||n.toLowerCase()}.webp" alt=""></button>`).join('');$$('.buy button').forEach(b=>{if(!calm)b.animate([{transform:'translateX(-140px)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:b.dataset.i*120,easing:'cubic-bezier(.2,1.4,.4,1)',fill:'backwards'});b.onclick=()=>scan(b)});
  $('#ls').innerHTML='';tell(k>1?'Two plants, please.':'Just this one, please.');show()}
function scan(b){if(b.disabled)return;b.disabled=true;const n=c.it[b.dataset.i];c.sc++;c.tot+=PR[n]*100;$('#ls').insertAdjacentHTML('beforeend',`<li>${n}<span>${$m(PR[n]*100)}</span></li>`);b.classList.add('done');
  if(c.sc===c.it.length){const o=[1000,2000,5000,10000,Math.ceil(c.tot/500)*500,Math.ceil(c.tot/1000)*1000].filter(v=>v>c.tot);o.sort((a,b)=>a-b);c.paid=o[Math.random()*Math.min(3,o.length)|0];tell('Here you go.');}show()}
const given=()=>c.back.reduce((a,b)=>a+b,0);
function show(){$('#tt').textContent=$m(c.tot);$('#pd').textContent=$m(c.paid);$('#cg').textContent=$m(c.paid?c.paid-c.tot:0);$('#gb').textContent=$m(given());const r=c.paid&&given()===c.paid-c.tot;$('#gb').classList.toggle('hit',!!r);$('#ok').disabled=!c.paid;$('#un').disabled=!c.back.length;$$('.cash button').forEach(b=>b.disabled=!c.paid);$('#mo').setAttribute('d',MO[c.mood]);$('.mood').setAttribute('aria-label','Customer mood: '+['angry','impatient','fine','happy'][c.mood]);$('#gm').textContent=$m(g.cash)}
const tell=t=>$('#tl').textContent=t;
$$('.cash button').forEach(b=>b.onclick=()=>{if(!c||!c.paid)return;c.back.push(+b.dataset.v);show()});
$('#un').onclick=()=>{c.back.pop();show()};
$('#ok').onclick=()=>{if(!c||!c.paid)return;const d=c.paid-c.tot,v=given();if(v===d){g.cash+=c.tot;g.n++;g.sold+=c.it.length;if(c.mood>1)g.happy++;const r=$('.mood').getBoundingClientRect();if(c.mood>1&&window.heart)heart(r.left+r.width/2,r.top+20);next()}else{c.mood=Math.max(0,c.mood-1);tell(v<d?'I think I get a bit more back.':'Oh, that is too much.');show()}};
function start(){$('#gd').textContent='Day '+(++day);g={t:60,cash:0,n:0,sold:0,happy:0};intro.hidden=true;work.hidden=false;root.classList.add('live');last=performance.now();scrollTo({top:root.getBoundingClientRect().top+scrollY,behavior:'instant'});next();requestAnimationFrame(tick)}
function tick(t){if(!g)return;const dt=Math.min(.1,Math.max(0,(t-last)/1000));last=t;const r=root.getBoundingClientRect();if(r.bottom>80&&r.top<innerHeight-80&&!document.hidden){g.t-=dt;c.wait+=dt;if(c.wait>11&&c.mood>0){c.wait=0;c.mood--;show();if(c.mood===1)tell('Is this going to take long?')}}
  const s=Math.max(0,Math.ceil(g.t));$('#gt').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');root.style.setProperty('--eve',clamp(1-g.t/60));if(g.t<=0)return end();requestAnimationFrame(tick)}
function end(){const s=g;g=null;root.classList.remove('live');work.hidden=true;intro.hidden=false;$('.intro h2').textContent='Day '+day+' summary';$('.intro p').innerHTML=`<span class="sum"><span>Money earned<b>${$m(s.cash)}</b></span><span>Plants sold<b>${s.sold}</b></span><span>Customers served<b>${s.n}</b></span><span>Happy customers<b>${s.happy}</b></span></span>`;$('#go').textContent='Next day';$('#go').focus({preventScroll:true});}
$('#go').onclick=start;window.tillTest=()=>({g,c});})();
