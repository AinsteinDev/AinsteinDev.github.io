// The powerup cards of a solo run, dealt like in the game: three different ones, better ones are rarer.
(()=>{
const box=$('.cards'),again=$('#again');if(!box)return;const R={C:['Common',60],R:['Rare',26],E:['Epic',11],L:['Legendary',3]};
const P=[["hot", "C", "HOT CELLS", "+15% damage"],
["rate", "C", "RAPID COILS", "+12% fire rate"],
["cell", "C", "BIG BATTERY", "+30% energy in every cell"],
["swap", "C", "QUICK HANDS", "Reload 15% faster"],
["calm", "C", "STEADY GRIP", "Less kick and tighter shots"],
["eye", "C", "SHARP EYE", "+25% damage on the glowing eye"],
["shell", "C", "TOUGH SHELL", "+25 health"],
["aid", "C", "FIELD MEDIC", "Heal 12% more after every wave"],
["soft", "C", "DAMPENER", "Drones hit 10% softer"],
["emp", "C", "EXTRA EMP", "+1 EMP in every wave"],
["coin", "C", "SCAVENGER", "+20% coins for this run"],
["xp", "C", "FAST LEARNER", "+20% XP for this run"],
["crit", "R", "LUCKY SHOT", "+10% chance to hit twice as hard"],
["fresh", "R", "FRESH CELL", "The first 5 shots after a reload hit 60% harder"],
["last", "R", "LAST STAND", "+40% damage while your health is low"],
["close", "R", "CLOSE CALL", "+35% damage to drones right in front of you"],
["giant", "R", "GIANT SLAYER", "+40% damage to bosses"],
["rip", "R", "WING RIPPER", "+60% damage to wings and guns"],
["leech", "R", "POWER LEECH", "+3 health for every drone you destroy"],
["dodge", "R", "GHOST STEP", "10% of all hits go right through you"],
["shield", "R", "ENERGY SHIELD", "Blocks one hit, then charges up again"],
["jam", "R", "SIGNAL JAMMER", "Drones shoot less often"],
["wide", "R", "WIDE PULSE", "Your EMP reaches 35% further"],
["feed", "R", "EMP FEEDER", "Destroy 8 drones to get an extra EMP"],
["clover", "R", "FOUR LEAF", "Better cards show up more often"],
["drop", "R", "SUPPLY DROP", "+1 supply crate in every wave"],
["chain", "E", "CHAIN LIGHTNING", "Hits can jump to another drone"],
["boom", "E", "CHAIN REACTION", "Drones blow up and hurt the ones next to them"],
["split", "E", "SPLIT BEAM", "Every hit also strikes a second drone"],
["pierce", "E", "PIERCING BEAM", "Your shots go through drones"],
["burn", "E", "AFTERBURN", "Hits set drones on fire"],
["cryo", "E", "CRYO BEAM", "Hits slow drones down"],
["field", "E", "EMERGENCY FIELD", "Once in every wave: 3 seconds without damage when your health is low"],
["back", "E", "PAYBACK", "When you are hit, lightning strikes the nearest drone"],
["cycle", "E", "RECYCLER", "+5 energy for every drone you destroy"],
["head", "E", "HEADHUNTER", "Hits on the glowing eye cost no energy"],
["over", "L", "OVERDRIVE", "Destroy 10 drones for 5 seconds of endless energy"],
["glass", "L", "GLASS CANNON", "Double damage, but 40% less health"],
["life", "L", "SECOND LIFE", "Get up again once with half of your health"],
["sky", "L", "SKY STRIKE", "A beam from above strikes the strongest drone every 8 seconds"]];
function deal(first){const pool=P.slice(),got=[];if(first)for(const id of['shield','chain','over'])got.push(pool.splice(pool.findIndex(p=>p[0]===id),1)[0]);
  while(got.length<3){let n=Math.random()*pool.reduce((s,p)=>s+R[p[1]][1],0);const i=pool.findIndex(p=>(n-=R[p[1]][1])<=0);got.push(pool.splice(Math.max(0,i),1)[0])}
  box.innerHTML='';got.forEach((p,i)=>{const c=document.createElement('article');c.className='card '+p[1];c.style.animationDelay=i*.08+'s';
    const r=document.createElement('p');r.className='rar';r.textContent=R[p[1]][0];const g=new Image(160,160);g.src=`a/lumen/pw/${p[0]}.webp`;g.alt='';
    const h=document.createElement('h3');h.textContent=p[2].toLowerCase().replace(/(^| )(\w)/g,(m,a,b)=>a+b.toUpperCase()).replace('Emp','EMP').replace('Xp','XP');const d=document.createElement('p');d.textContent=p[3];c.append(r,g,h,d);box.append(c)})}
again.onclick=()=>deal();new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();deal(true)}},{rootMargin:'300px'}).observe(box);
})();
