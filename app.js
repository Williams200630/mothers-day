const heart='<path d="M0 8C-18-10-30 10 0 30C30 10 18-10 0 8Z"/>';
document.querySelector('.garland').innerHTML=`<svg viewBox="0 0 1000 240" preserveAspectRatio="none"><g fill="none" stroke="#ffe9e1" stroke-width="2"><path d="M0 0 Q230 410 490 0M240 0 Q580 380 860 0M520 0 Q800 290 1000 0"/></g>${[[40,63],[120,157],[240,200],[350,160],[440,75],[300,50],[480,153],[600,181],[720,148],[820,45],[610,70],[760,125],[920,90]].map(([x,y],i)=>`<g transform="translate(${x} ${y})" fill="${i%2?'#fff0e9':'#b91634'}">${heart}</g>`).join('')}</svg>`;
document.querySelector('.mother').innerHTML='<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M45 290C15 241 26 181 62 160C32 104 70 40 123 36C181 23 208 71 208 104C214 135 259 161 271 202L280 300M63 159C81 118 65 70 113 57C132 100 171 84 190 111C188 142 162 169 143 175C116 173 103 159 99 139M69 164C32 174 29 226 61 243C80 251 100 238 103 215C109 180 86 163 69 164ZM101 221C143 199 154 175 147 167M106 225C155 252 186 251 223 216M44 238C31 278 64 289 92 274C124 252 141 239 166 240M93 274C137 291 189 298 230 264M112 182C137 196 155 197 175 184M208 138C236 183 216 209 196 222"/><path d="M20 112C-5 85-15 113 20 137C55 113 45 85 20 112" fill="currentColor" stroke="none"/></svg>';
function bouquet(){let roses=[[85,120,31,'#e85d78'],[140,83,40,'#ef7185'],[195,111,32,'#ed8098'],[55,168,31,'#ef7792'],[113,159,34,'#ad1935'],[170,164,33,'#ee647f'],[220,164,31,'#bb1836']];return `<svg viewBox="0 0 280 380"><g fill="#639848" stroke="#3c7739" stroke-width="2"><path d="M130 185Q30 80 23 116Q51 165 130 185M150 175Q219 58 240 87Q221 143 150 175M150 210Q240 122 257 145Q232 190 150 210"/></g><path d="M35 181L140 353L244 182L139 210Z" fill="#f4b9bd"/><path d="M35 181L140 353L139 210Z" fill="#f7ced0"/><path d="M68 219L140 353L109 251" fill="#e9a5ae"/>${roses.map(([x,y,r,c],i)=>`<g class="rose" data-i="${i}"><g transform="translate(${x} ${y})"><path d="M0 ${-r}C${r*.5} ${-r*1.3} ${r} ${-r*.6} ${r*.9} ${-r*.2}C${r*1.4} ${r*.3} ${r*.8} ${r} ${r*.3} ${r*.9}C${-r*.2} ${r*1.4} ${-r*.9} ${r*.9} ${-r*.9} ${r*.4}C${-r*1.4} 0 ${-r} ${-r*.8} ${-r*.5} ${-r*.8}Z" fill="${c}"/><g fill="none" stroke="#8f1f39" stroke-width="2" stroke-linecap="round"><path d="M-4 4C-17-12 13-18 14-1C17 14-4 19-14 9M-20-3C-24-24 9-30 22-11M-20 14C-8 32 26 23 25 3M-3-4C4-10 11 1 3 5"/></g></g></g>`).join('')}<g fill="none" stroke="#a82746" stroke-width="3"><path d="M140 286C77 249 86 300 140 286C193 245 207 303 140 286M140 286Q120 305 120 334M140 286Q149 321 168 328"/></g></svg>`}
document.querySelectorAll('.bouquet').forEach(e=>e.innerHTML=bouquet());
const home=document.querySelector('#home'),flowers=document.querySelector('#flowers'),theatre=document.querySelector('#theatre'),movie=document.querySelector('#movie'),curtains=document.querySelector('#curtains'),end=document.querySelector('.end-card');
function show(el){run++;leader.hidden=true;movie.pause();[home,flowers,theatre].forEach(e=>e.hidden=e!==el);window.scrollTo({top:0,behavior:"instant"});el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}
document.querySelector('#give').onclick=()=>show(flowers);document.querySelector('#back-home').onclick=()=>{show(home);document.querySelector('.letter-section').scrollIntoView()};document.querySelector('#to-theatre').onclick=()=>{curtains.classList.remove('opened');curtains.hidden=false;end.hidden=true;movie.currentTime=0;show(theatre)};document.querySelector('#back-flowers').onclick=()=>show(flowers);
curtains.onclick=()=>{curtains.classList.add('opened');movie.play().then(()=>{if(!leader.hidden){movie.pause();movie.currentTime=0}}).catch(()=>{});setTimeout(()=>curtains.hidden=true,2400);countdown()};movie.onended=()=>{end.hidden=false;confetti()};document.querySelector('#replay').onclick=()=>{end.hidden=true;movie.currentTime=0;movie.play().catch(()=>{})};


/* ---- отсчёт 3-2-1 перед видео ---- */
const leader=document.querySelector('.leader'),num=document.querySelector('#num');let run=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function countdown(){const id=++run;leader.hidden=false;num.textContent=3;await wait(1300);
 for(let c=3;c>0;c--){if(id!==run)return;num.textContent=c;num.style.animation='none';void num.offsetWidth;num.style.animation='';await wait(950)}
 if(id!==run)return;leader.hidden=true;movie.play().catch(()=>{})}

/* ---- семь роз: тексты можно менять на свои ---- */
const REASONS=[
'Ты выслушаешь, даже когда я говорю глупости.',
'С тобой даже обычный вечер становится уютным.',
'Быть с тобой – счастье',
'Ты умеешь поддержать так, что сразу становится легче.',
'Ты – самая красивая женщина в мире.',
'Ты переживаешь за меня, хотя я говорю, что всё нормально.',
'Потому что ты моя мама, и другой мне не нужно.'];
const rs=document.querySelector('#reason'),cnt=document.querySelector('#count'),found=new Set();
document.querySelectorAll('.bouquet-frame .rose').forEach(g=>{
 g.setAttribute('tabindex',0);g.setAttribute('role','button');g.setAttribute('aria-label','Роза '+(+g.dataset.i+1));
 const open=()=>{const i=+g.dataset.i;found.add(i);g.classList.add('seen');rs.textContent=REASONS[i];rs.classList.remove('pop');void rs.offsetWidth;rs.classList.add('pop');
  cnt.textContent='Открыто: '+found.size+' из 7';
  if(found.size===7){cnt.textContent='Все семь причин открыты ♥';document.querySelector('#to-theatre').classList.add('ready');confetti()}};
 g.onclick=open;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});

/* ---- конфетти ---- */
function confetti(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';document.body.appendChild(c);
 const x=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight,col=['#ef5364','#fff1e7','#a51b35','#f5a7b8','#ffd27a'];
 const p=Array.from({length:150},(_,i)=>({x:w/2+(Math.random()-.5)*w*.3,y:h*.6,vx:(Math.random()-.5)*16,vy:-Math.random()*17-6,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:col[i%5],h:i%4===0}));
 let t=0;(function f(){x.clearRect(0,0,w,h);let a=0;
  p.forEach(q=>{q.vy+=.35;q.vx*=.99;q.x+=q.vx;q.y+=q.vy;q.r+=q.vr;if(q.y<h+40)a++;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;
   if(q.h){x.font=q.s*3+'px serif';x.fillText('♥',0,0)}else x.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);x.restore()});
  if(a&&++t<420)requestAnimationFrame(f);else c.remove()})()}

/* ---- работа без интернета ---- */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
