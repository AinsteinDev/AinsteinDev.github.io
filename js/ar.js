// A 360 degree photo of a real room, a phone that shows what is hidden in it, and a playable wave.
const ar=(()=>{
const track=$('#play'),stage=$('.astage',track),phone=$('.phone'),cv=$('#ar'),x=cv.getContext('2d'),rc=$('#room'),fp=$('.fp'),panel=$('.panel');
const gl=rc.getContext('webgl',{antialias:false,powerPreference:'low-power'});let U={},ready=false,W,H,small;
const v={yaw:0,pitch:-.06,ty:0,tp:-.06,fov:1.15};const im=['drone','drone2'].map(n=>{const i=new Image;i.src=`a/lumen/${n}.webp`;return i});
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 u;uniform sampler2D t;uniform vec4 c;uniform vec2 k;void main(){vec3 r=vec3(u.x*k.x,u.y*k.y,-1.);r=vec3(r.x,r.y*c.w-r.z*c.z,r.y*c.z+r.z*c.w);r=vec3(r.x*c.y-r.z*c.x,r.y,r.x*c.x+r.z*c.y);r=normalize(r);gl_FragColor=texture2D(t,vec2(atan(r.x,-r.z)/6.2831853+.5,.5-asin(r.y)/3.1415927));}'));
  gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  U={c:gl.getUniformLocation(p,'c'),k:gl.getUniformLocation(p,'k')};gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
let asked='';function room(n){if(!gl||asked===n)return;asked=n;const i=new Image;i.onload=()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);ready=true;stage.classList.add('rdy')};i.src=`a/lumen/${n}${innerWidth<760||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096?'-s':''}.jpg`}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();room('room-lounge')}},{rootMargin:'600px'}).observe(track);
$$('.rooms2 button').forEach(b=>b.onclick=()=>{room(b.dataset.r);$$('.rooms2 button').forEach(q=>q.setAttribute('aria-pressed',q===b))});
function size(){W=stage.clientWidth;H=stage.clientHeight;small=W<760;const r=Math.min(devicePixelRatio||1,small?1.25:1.5);rc.width=W*r;rc.height=H*r;gl&&gl.viewport(0,0,rc.width,rc.height);fit(cv,W,H,small?1.25:2);v.fov=small?1.05:.72}
addEventListener('resize',size);size();
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),K=()=>v.fov*(small?1:1);
function proj(ya,pi){const X=Math.sin(ya)*Math.cos(pi),Y=Math.sin(pi),Z=-Math.cos(ya)*Math.cos(pi),s=Math.sin(v.yaw),c=Math.cos(v.yaw),sp=Math.sin(v.pitch),cp=Math.cos(v.pitch),a=X*c+Z*s,z1=-X*s+Z*c,b=Y*cp+z1*sp,z=-Y*sp+z1*cp;if(z>-.08)return null;const f=H/2/K();return{x:W/2+a/-z*f,y:H/2-b/-z*f}}
const S={on:false,col:'#25c8ff',list:[],shots:[],bolts:[],bits:[],pop:[],p:0};let aim={x:0,y:0},ph={x:0,y:0},g=null,gyro=null,lt=0,kick=0;
const mk=(ya,pi,t)=>({ya,pi,t:t||0,s:Math.random()*9,hp:2,ch:-1.5-Math.random()*2.5,born:performance.now(),dead:0});
function idle(){S.list=[mk(-.28,.02),mk(.42,.08,1),mk(1.1,.02),mk(-.95,.1,1)];S.bolts=[]}idle();
const say=(t,X,Y,c)=>S.pop.push({t,x:X,y:Y,l:1,c:c||'#fff'});
function boom(p,n=26){for(let i=0;i<n;i++)S.bits.push({x:p.x,y:p.y,a:Math.random()*6.3,v:3+Math.random()*10,l:1,c:['#ff8a1f',S.col,'#fff'][i%3]})}
function fire(X,Y){if(g&&(g.over||g.re>0))return;kick=1;const f=fp.getBoundingClientRect(),st=stage.getBoundingClientRect();S.shots.push({x:X,y:Y,l:1,fx:f.left-st.left+f.width*.03,fy:f.top-st.top+f.height*.2});
  if(g){g.am--;if(g.am<=0){g.re=1.1;msg('Recharging');}}
  let best=null,bd=1e9;for(const d of S.list){if(d.dead||!d.at)continue;const q=Math.hypot(d.at.x-X,d.at.y-Y);if(q<Math.max(small?46:40,d.w*.5)&&q<bd){best=d;bd=q}}
  if(!best)return;best.hp--;if(!g)best.hp=0;boom(best.at,best.hp?10:28);if(best.hp>0){best.wob=1;add(25,'Wing off',best.at);}else{best.dead=performance.now();best.vx=(Math.random()-.5)*6;best.vy=-6;best.r=0;best.px=best.at.x;best.py=best.at.y;add(100,'Target down',best.at);}}
function add(n,t,p){if(!g)return;g.pt+=n;$('#pt').textContent=g.pt.toLocaleString('en');say('+'+n,p.x,p.y-30,'#ffe14d');msg(t+' +'+n)}
let mt=0;function msg(t){$('#msg').textContent=t;clearTimeout(mt);mt=setTimeout(()=>$('#msg').textContent='',1100)}
function wave(n){g.wave=n;$('#wv').textContent='Wave '+n;for(let i=0;i<1+n&&i<6;i++){const s=i%2?1:-1;S.list.push(mk(v.yaw+s*(.25+Math.random()*(.4+n*.28)),-.02+Math.random()*.42,Math.random()<.4?1:0))}}
function start(){try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(()=>{})}catch(e){}
  scrollTo({top:track.getBoundingClientRect().top+scrollY+track.offsetHeight-H,behavior:'instant'});g={pt:0,hp:100,t:45,am:12,re:0,wave:0};gyro=null;S.list=[];S.bolts=[];S.pop=[];stage.classList.add('live');v.ty=v.yaw;v.tp=v.pitch;$('#pt').textContent='0';wave(1);$('.quit').focus({preventScroll:true})}
function stop(why){if(!g)return;const s=g;g=null;stage.classList.remove('live');$('#ph').textContent=why||'Wave '+s.wave;$('#pp').textContent=s.pt?`You scored ${s.pt.toLocaleString('en')} points. In the real game the room is yours, and so is the couch you hide behind.`:'No hits this time. Turn around, they come from the sides too.';$('#start').textContent='Again';$('#real').hidden=false;idle();S.list.forEach(d=>d.ya+=v.yaw);$('#start').focus({preventScroll:true})}
$('#start').onclick=start;$('.quit').onclick=()=>stop('Stopped');addEventListener('keydown',e=>{if(!g)return;if(e.key==='Escape')stop('Stopped');const k=KEYS[e.key];if(k){e.preventDefault();if(k==='left')v.ty-=.16;if(k==='right')v.ty+=.16;if(k==='up')v.tp+=.09;if(k==='down')v.tp-=.09;aim={x:W/2,y:H/2}}if(e.key===' '){e.preventDefault();fire(aim.x,aim.y)}});
$('.fire').addEventListener('pointerdown',e=>{e.stopPropagation();aim={x:W/2,y:H/2};fire(W/2,H/2)});
let dg=null;const at=e=>{const r=stage.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
stage.addEventListener('pointermove',e=>{const p=at(e);if(dg&&e.pointerType==='touch'){if(g){v.ty-=(e.clientX-dg.lx)*.0052;v.tp=clamp(v.tp+(e.clientY-dg.ly)*.003,-.5,.7)}dg.lx=e.clientX;dg.ly=e.clientY}if(e.pointerType!=='touch'||!g)aim=p});
stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,.panel'))return;const p=at(e);if(e.pointerType==='touch'){dg={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:e.timeStamp};if(!g)aim=p}else if(g||inside(p))fire(p.x,p.y)});
addEventListener('pointerup',e=>{if(dg&&Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<14&&e.timeStamp-dg.t<350){const p=at(e);if(g||inside(p))fire(p.x,p.y)}dg=null});
const inside=p=>p.x>R.l&&p.x<R.l+R.w&&p.y>R.t&&p.y<R.t+R.h;let R={l:0,t:0,w:1,h:1};
// a real phone turns the view: work out where its back camera points
addEventListener('deviceorientation',e=>{if(e.alpha===null||!g)return;const d=Math.PI/180,a=e.alpha*d,b=e.beta*d,c=e.gamma*d,fx=-(Math.cos(a)*Math.sin(c)+Math.sin(a)*Math.sin(b)*Math.cos(c)),fy=-(Math.sin(a)*Math.sin(c)-Math.cos(a)*Math.sin(b)*Math.cos(c)),fz=-Math.cos(b)*Math.cos(c),y=Math.atan2(fx,fy),p=Math.asin(clamp(fz,-1,1));if(gyro){v.ty+=wrap(y-gyro.y);v.tp=clamp(v.tp+(p-gyro.p),-.6,.8)}gyro={y,p}});
S.frame=t=>{const dt=Math.min(.05,(t-lt)/1000);lt=t;const r=track.getBoundingClientRect(),over=r.top<innerHeight*.5&&r.bottom>innerHeight*.5;if(r.top>innerHeight||r.bottom<0){if(g)stop('Stopped');return over}
  const q=t/1000,p=S.p=calm?1:clamp(-r.top/(r.height-H)),e=(z=>z*z*(3-2*z))(clamp((p-.32)/.4));
  // where the phone is
  const pw=small?W*.62:Math.min(W*.44,680),phh=small?pw*1.55:pw*.5;const auto=small||aim.x===0,tx=auto?W*(.5+.2*Math.sin(q*.6)):aim.x,ty=auto?H*(.56+.05*Math.sin(q*.9)):aim.y;ph.x+=(clamp(tx,pw/2+12,W-pw/2-12)-ph.x)*.1;ph.y+=(clamp(ty,phh/2+60,H-phh/2-14)-ph.y)*.1;
  const w=mix(pw,W,e),h=mix(phh,H,e);R={w,h,l:mix(ph.x-pw/2,0,e),t:mix(ph.y-phh/2,0,e)};phone.style.transform=`translate(${R.l}px,${R.t}px)`;phone.style.width=w+'px';phone.style.height=h+'px';phone.style.borderRadius=26*(1-e)+'px';phone.style.setProperty('--bz',12*(1-e)+'px');cv.style.transform=`translate(${-R.l}px,${-R.t}px)`;
  stage.classList.toggle('full',e>.97);stage.style.setProperty('--said',1-clamp((p-.16)/.16));
  // view
  if(g){if(!small&&aim.x&&!dg){const n=(aim.x/W-.5)*2,m=(aim.y/H-.5)*2;if(Math.abs(n)>.42)v.ty+=Math.sign(n)*(Math.abs(n)-.42)*dt*3.4;if(Math.abs(m)>.6)v.tp=clamp(v.tp-Math.sign(m)*(Math.abs(m)-.6)*dt*1.6,-.45,.6)}v.yaw+=(v.ty-v.yaw)*.2;v.pitch+=(v.tp-v.pitch)*.2}else if(!calm){v.ty=v.yaw;const base=S.b||(S.b={y:0});v.yaw+=wrap((Math.sin(q*.16)*.22+look.x*.3)-v.yaw)*.04;v.pitch+=(-.05-look.y*.12-v.pitch)*.05}
  if(ready){gl.uniform4f(U.c,Math.sin(v.yaw),Math.cos(v.yaw),Math.sin(v.pitch),Math.cos(v.pitch));gl.uniform2f(U.k,K()*W/H,K());gl.drawArrays(gl.TRIANGLES,0,3)}
  // drones
  x.clearRect(0,0,W,H);const now=performance.now();if(!ready)return over;
  for(const d of S.list){if(d.dead){d.px+=d.vx;d.py+=d.vy;d.vy+=.6;d.r+=.14;sprite(d,d.px,d.py,d.r,.9);continue}
    const ya=d.ya+(calm?0:Math.sin(q*.7+d.s)*.13),pi=d.pi+(calm?0:Math.sin(q*1.3+d.s)*.045),a=d.at=proj(ya,pi),k=clamp((now-d.born)/600);if(!a){edge(ya);continue}
    d.w=(small?.2:.17)*H*(d.t?.72:1)*k;let rot=Math.sin(q*1.1+d.s)*.12;if(d.wob)rot+=Math.sin(q*14)*.3;
    if(g){d.ch+=dt*(1+g.wave*.12);if(d.ch>0){const c=clamp(d.ch/1.1);x.globalAlpha=c*.75;const G=x.createRadialGradient(a.x,a.y,0,a.x,a.y,d.w*.75);G.addColorStop(0,'#ff3a3a');G.addColorStop(1,'#ff3a3a00');x.fillStyle=G;x.fillRect(a.x-d.w,a.y-d.w,d.w*2,d.w*2);x.globalAlpha=1;if(d.ch>1.1){d.ch=-2.4-Math.random()*2;S.bolts.push({x:a.x,y:a.y,l:0});}}
      if(a.x<0||a.x>W)edge(ya)}
    sprite(d,a.x,a.y,rot,1);if(!g&&e<.9&&inside(a)){x.strokeStyle=S.col;x.lineWidth=2.5;const b=d.w*.62;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){x.beginPath();x.moveTo(a.x+i*b,a.y+j*b*.55);x.lineTo(a.x+i*b,a.y+j*b*.8);x.lineTo(a.x+i*b*.75,a.y+j*b*.8);x.stroke()}}}
  S.list=S.list.filter(d=>!d.dead||now-d.dead<1400);if(!g)while(S.list.filter(d=>!d.dead).length<4)S.list.push(mk(v.yaw+(Math.random()-.5)*2.4,Math.random()*.3,Math.random()<.5?1:0));
  // drone fire comes at you
  S.bolts=S.bolts.filter(b=>{b.l+=dt/.75;const X=mix(b.x,W/2,b.l*.6),Y=mix(b.y,H*.62,b.l*.8),s=4+b.l*b.l*70;const G=x.createRadialGradient(X,Y,0,X,Y,s);G.addColorStop(0,'#fff');G.addColorStop(.35,'#ff4a4a');G.addColorStop(1,'#ff000000');x.fillStyle=G;x.beginPath();x.arc(X,Y,s,0,7);x.fill();if(b.l>=1){if(g){g.hp=Math.max(0,g.hp-9);stage.classList.remove('hurt');void stage.offsetWidth;stage.classList.add('hurt');if(navigator.vibrate)navigator.vibrate(40)}return false}return true});
  x.lineCap='round';S.shots=S.shots.filter(s=>(s.l-=.08)>0);for(const s of S.shots){x.globalAlpha=s.l;for(const[k,c]of[[26,S.col+'44'],[10,S.col],[4,'#fff']]){x.strokeStyle=c;x.lineWidth=k*s.l;x.beginPath();x.moveTo(s.fx,s.fy);x.lineTo(s.x,s.y);x.stroke()}}
  S.bits=S.bits.filter(b=>(b.l-=.03)>0);for(const b of S.bits){b.x+=Math.cos(b.a)*b.v;b.y+=Math.sin(b.a)*b.v+1;b.v*=.94;x.globalAlpha=b.l;x.fillStyle=b.c;x.fillRect(b.x,b.y,6,6)}
  S.pop=S.pop.filter(b=>(b.l-=.018)>0);x.textAlign='center';x.font='italic 700 34px Oswald';for(const b of S.pop){b.y-=1.1;x.globalAlpha=b.l;x.lineWidth=6;x.strokeStyle='#07102e';x.strokeText(b.t,b.x,b.y);x.fillStyle=b.c;x.fillText(b.t,b.x,b.y)}x.globalAlpha=1;
  if(small&&g){x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(W/2,H/2,15,0,7);x.moveTo(W/2-3,H/2);x.lineTo(W/2+3,H/2);x.stroke()}
  kick*=.82;const ax=(aim.x||W/2)/W-.5,ay=(aim.y||H/2)/H-.5;fp.style.transform=`translate(${ax*(small?20:70)+kick*16}px,${Math.max(0,ay)*40+kick*14+(g?0:H*.5*(1-0))}px) rotate(${kick*3}deg)`;
  if(g){g.t-=dt;if(g.re>0){g.re-=dt;if(g.re<=0)g.am=12}$('#am').textContent=Math.max(0,g.am);$('#hp').textContent=g.hp;stage.style.setProperty('--hp',g.hp/100);$('#tm').textContent='0:'+String(Math.max(0,Math.ceil(g.t))).padStart(2,'0');if(!S.list.some(d=>!d.dead))wave(g.wave+1);if(g.hp<=0)stop('You are out');else if(g.t<=0)stop('Time is up')}
  return over;
  function edge(ya){if(!g)return;const s=Math.sign(wrap(ya-v.yaw)),X=s>0?W-(small?22:34):(small?22:34),Y=H*.5;x.fillStyle='#ff4a4a';x.globalAlpha=.6+.4*Math.sin(q*8);x.beginPath();x.moveTo(X+s*13,Y);x.lineTo(X-s*9,Y-19);x.lineTo(X-s*9,Y+19);x.fill();x.globalAlpha=1}
  function sprite(d,X,Y,rot,al){const i=im[d.t];if(!i.width||!d.w)return;const w=d.w*(d.t?1:1),h=w*i.height/i.width;x.save();x.globalAlpha=al;x.translate(X,Y);x.rotate(rot);if(d.wob){x.beginPath();x.rect(-w*.27,-h,w,h*2);x.clip()}x.drawImage(i,-w/2,-h/2,w,h);x.restore();x.globalAlpha=1}
};
S.test=()=>({g,list:S.list,W,H});return S})();
