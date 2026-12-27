// Lumen AR Shooter: drones fly over the whole page and can be shot anywhere.
const sky=new Arena($('#sky'),{fixed:true,...(innerWidth<760?{n:2,top:.1,band:.1}:{n:3,top:.13,band:.3,cx:.74,rx:.2}),from:[.82,1.02],onhit:n=>{$('#n').textContent=n;const h=$('.hud');h.classList.remove('p');void h.offsetWidth;h.classList.add('p')}});
addEventListener('resize',()=>sky.resize());
let dn=null;addEventListener('pointerdown',e=>{if(e.target.closest('a,button,video,.strip,iframe,.astage'))return;if(e.pointerType==='touch'){dn={x:e.clientX,y:e.clientY,t:e.timeStamp};return}if(e.button===0)sky.shoot(e.clientX,e.clientY)});
addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<12&&e.timeStamp-dn.t<350)sky.shoot(e.clientX,e.clientY);dn=null});
const S=[['event-horizon','Event Horizon','A caged black hole. Every knock-out feeds it.','#c07bff'],['emberjaw','Emberjaw','The dragon snaps with every shot and eats the new cell.','#ff7a2e'],['deep-diver','Deep Diver','Shoots the sea. The water in the tank is your energy.','#35e0e8'],['zero-hour','Zero Hour','A clock that turns back time to reload.','#ffc94d'],['wildbloom','Wildbloom','Opens its flower the more you shoot.','#ff8fd0'],['thunderdrum','Thunderdrum','A storm on a crank. Listen to it spin up.','#8f9bff']];
const gun=$('.gun');S.forEach(([f,n,d,c],i)=>{const m=new Image;m.loading='lazy';m.alt='';m.src=`a/lumen/skin-${f}.webp`;gun.append(m);const b=document.createElement('button');b.textContent=n;b.style.setProperty('--k',c);b.onclick=()=>skin(i);$('.pick').append(b)});
const RA={'event-horizon':'Legendary',emberjaw:'Epic','deep-diver':'Rare','zero-hour':'Epic',wildbloom:'Rare',thunderdrum:'Epic'};let cur=0,worn=-1;
$('#eq').onclick=()=>{worn=cur;document.documentElement.style.setProperty('--beam',S[cur][3]);sky.col=ar.col=S[cur][3];eq();};
function eq(){$('#eq').textContent=worn===cur?'Equipped':'Equip'}
function skin(i,first){cur=i;eq();$('#sr').textContent=RA[S[i][0]]+' reactive skin, fits all blasters';$('.plate').style.setProperty('--ra',{Legendary:'#ffb62e',Epic:'#b066ff',Rare:'#3aa0ff'}[RA[S[i][0]]]);$$('.gun img').forEach((m,j)=>m.classList.toggle('on',i===j));$$('.pick button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#sn').textContent=S[i][1];$('#sd').textContent=S[i][2];$('.skins').style.setProperty('--sk',S[i][3]);if(!first){gun.classList.remove('f');void gun.offsetWidth;gun.classList.add('f');}}
skin(0,1);
$('.yt').onclick=function(){const f=document.createElement('iframe');f.className='yt';f.src='https://www.youtube-nocookie.com/embed/inNZIjhHWyU?autoplay=1';f.allow='autoplay; fullscreen; encrypted-media';f.allowFullscreen=true;f.title='Lumen AR Shooter trailer';this.replaceWith(f);f.focus()};
const bg=$('.hero .bg'),beam=$('.beam'),li=$$('.how li');
(function loop(t){requestAnimationFrame(loop);easeLook();const sk=$('#skins').getBoundingClientRect(),inRoom=ar.frame(t)||(sk.top<innerHeight*.5&&sk.bottom>innerHeight*.5);$('#sky').style.visibility=$('.hud').style.visibility=inRoom?'hidden':'';if(!inRoom)sky.draw(t);if(calm)return;
  if(scrollY<innerHeight)bg.style.transform=`translate(${-look.x*30}px,${-look.y*20+scrollY*.18}px)`;
  gun.style.transform=`perspective(1100px) rotateY(${look.x*16}deg) rotateX(${-look.y*10}deg)`;
  const r=beam.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>-200){const b=clamp((innerHeight*.62-r.top)/r.height);beam.style.setProperty('--b',b.toFixed(3));li.forEach(l=>{const q=l.getBoundingClientRect();l.classList.toggle('lit2',q.top<innerHeight*.62)})}})(0);
