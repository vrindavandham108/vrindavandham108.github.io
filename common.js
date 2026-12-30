(()=>{const $=q=>document.querySelector(q),st=document.createElement('style');
st.textContent=`body{animation:hin .7s ease-out}@keyframes hin{from{opacity:0}}button{transition:transform .15s,box-shadow .15s}button:not(:disabled):hover{filter:brightness(1.12)}button:not(:disabled):active{transform:scale(.92)}
.ludo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;justify-items:center;width:min(96vw,620px,max(320px,calc(100dvh - 190px)));margin:auto}.ludo>.lmid{grid-column:1/-1;width:100%!important;margin:0!important}@media(max-width:899px){main{grid-template-columns:minmax(0,1fr)!important}}
.dice{display:flex;align-items:center;gap:8px;justify-self:start;padding:5px 12px 5px 6px;border-radius:18px;border:2px solid #ffffff33;background:#1d1240;color:#fdf0d5;font:600 24px sans-serif;cursor:pointer;opacity:.55}.dice.rt{justify-self:end;flex-direction:row-reverse}
.dice b{display:grid;place-items:center;width:52px;height:52px;border-radius:12px;background:linear-gradient(135deg,#fff,#d9cdb0);color:#5a1038;font-size:26px;box-shadow:0 4px 0 #8a7a55}
.dice.on{opacity:1;border-color:#ffd36a;animation:glow 1s infinite alternate}@keyframes glow{to{box-shadow:0 0 22px #ffc95c}}.dice.roll b{animation:roll .6s}@keyframes roll{50%{transform:rotate(360deg) scale(1.3)}}
.cf{position:fixed;top:-20px;z-index:99;width:10px;height:16px;animation:cf 2.8s linear forwards;pointer-events:none}@keyframes cf{to{transform:translateY(110vh) rotate(900deg)}}#go.hide{display:none}`;
document.head.append(st);
const msg=$('#msg');let last='';
msg&&new MutationObserver(()=>{const t=msg.textContent;if(t!==last&&t.includes('🏆'))for(let i=0;i<70;i++){const p=document.createElement('i');p.className='cf';p.style.cssText=`left:${Math.random()*98}vw;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()}s`;document.body.append(p);setTimeout(()=>p.remove(),4200)}last=t}).observe(msg,{childList:true,subtree:true,characterData:true});
const go=$('#go'),board=$('#board')?$('.frame'):($('#b')||$('#v'));
if(!go||!board||!document.body.dataset.ludo)return;
const PIC=['🦚','🐘','🐅','🐒'],chaupar=!!$('#board'),wrap=document.createElement('div'),dice=[],face=['–','–','–','–'];wrap.className='ludo';
if(chaupar){wrap.style.cssText='flex:1 1 340px';board.style.maxWidth='100%'}
board.before(wrap);
const make=s=>{const d=document.createElement('button');d.className=s==1||s==2?'dice rt':'dice';d.setAttribute('aria-label','पासा '+PIC[s]);d.innerHTML=`<b>–</b>${PIC[s]}`;d.onclick=()=>{if(d.classList.contains('on')&&!go.disabled)go.click()};dice[s]=d;return d};
// कोने: नीचे बाएँ 0, नीचे दाएँ 1, ऊपर दाएँ 2, ऊपर बाएँ 3
board.classList.add('lmid');wrap.append(make(3),make(2),board,make(0),make(1));go.classList.add('hide');
const seat=()=>chaupar?turn:P[turn].seat;
const set=(s,v)=>{face[s]=v;const d=dice[s];d.querySelector('b').textContent=v;d.classList.remove('roll');void d.offsetWidth;d.classList.add('roll')};
const src=$('#kaudi')||$('#k');new MutationObserver(()=>{if(!src.childNodes.length)return dice.forEach(d=>d.querySelector('b').textContent='–');set(seat(),chaupar?(src.querySelectorAll('.o').length||6):val)}).observe(src,{childList:true});
setInterval(()=>{const seats=chaupar?[...Array(count).keys()]:P.map(p=>p.seat);dice.forEach((d,s)=>{d.style.visibility=seats.includes(s)?'visible':'hidden';d.classList.toggle('on',!over&&s==seat())})},150)})();
