/* quiz.js: प्रश्नोत्तरी (questions.js ke saath chalti hai) */
(function(){
const R=document.getElementById('qzRoot');
if(!R)return;
if(typeof QUESTIONS==='undefined'){R.textContent='प्रश्न-फ़ाइल questions.js लोड नहीं हुई। उसे index.html के साथ अपलोड कीजिए।';return}
R.innerHTML='<p class="qz-welc" id="qzWelc"></p><section class="qz-tools"><label><span id="qzL1"></span><select id="qzLang"></select></label><label><span id="qzL2"></span><select id="qzSize"></select></label><label><span id="qzL3"></span><select id="qzTopic"></select></label></section>'
+'<div class="qz-panel"><div id="qzPlay"><div class="qz-meta"><b id="qzCount"></b><span id="qzPts"></span></div><div class="qz-bar"><i id="qzFill"></i></div><div class="qz-q" id="qzQ"></div><div class="qz-opts" id="qzOpts"></div><div class="qz-fb" id="qzFb" aria-live="polite"></div><button type="button" class="qz-btn" id="qzNext" hidden></button></div>'
+'<div class="qz-res" id="qzEnd" hidden><div class="qz-score" id="qzBig"></div><div class="qz-stars" id="qzStars"></div><div class="qz-msg" id="qzMsg"></div><button type="button" class="qz-btn" id="qzMore"></button></div></div>';
const g=id=>document.getElementById(id);
const KEY="vedicQuizNext",SEEN="vedicQuizSeen";
const T={
 en:{w:"Choose a topic and number of questions, then tap your answer. On a computer, keys 1–4 and Enter also work.",l1:"Language",l2:"Questions per round",l3:"Topic",q:"Question",s:"Score",ok:"✓ Correct!",no:"✗ The right answer is ",n:"Next question",see:"See my score",more:"Next set →",m:["Keep learning, you will do better!","Good effort!","Very good!","Excellent, a true scholar!"]},
 hi:{w:"विषय और प्रश्नों की संख्या चुनिए, फिर सही उत्तर पर टैप कीजिए। कंप्यूटर पर 1–4 और Enter भी काम करते हैं।",l1:"भाषा",l2:"प्रश्नों की संख्या",l3:"विषय",q:"प्रश्न",s:"अंक",ok:"✓ सही उत्तर!",no:"✗ सही उत्तर है: ",n:"अगला प्रश्न",see:"परिणाम देखें",more:"अगला सेट →",m:["अभ्यास करते रहिए, अगली बार बेहतर होगा!","अच्छा प्रयास!","बहुत बढ़िया!","उत्कृष्ट, आप सच्चे विद्वान हैं!"]}};
const TOPICS=[["all","All topics","सभी विषय"],["veda","Vedas","वेद"],["upanishad","Upanishads","उपनिषद्"],["purana","Puranas","पुराण"],["ramayana","Ramayana","रामायण"],["mahabharata","Mahabharata","महाभारत"],["gita","Bhagavad Gita","भगवद्गीता"],["krishna","Krishna Leela","कृष्ण लीला"],["shiva","Shiva","शिव"],["ganesha","Ganesha & Kartikeya","गणेश कार्तिकेय"],["rishi","Rishis & Maharishis","ऋषि महर्षि"],["tirtha","Tirthas & Dhamas","तीर्थ धाम"],["festival","Festivals & Vrata","पर्व व्रत"],["avatar","Dashavatara","दशावतार"],["devi","Devi & Shakti","देवी शक्ति"],["hanuman","Hanuman","हनुमान"],["bhakta","Bhakta Charitra","भक्त चरित्र"]];
let lang="hi",size=10,topic="all",pool,round,i,score,order,picked,next=0;
const key=()=>KEY+"-"+topic;
const shuffle=a=>{for(let n=a.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}return a};
function fill(sel,items,val){sel.innerHTML="";items.forEach(([v,text])=>{const o=document.createElement("option");o.value=v;o.textContent=text;sel.appendChild(o)});sel.value=val}
function controls(){const t=T[lang];g("qzWelc").textContent=t.w;g("qzL1").textContent=t.l1;g("qzL2").textContent=t.l2;g("qzL3").textContent=t.l3;
 fill(g("qzLang"),[["en","English"],["hi","हिन्दी"]],lang);
 fill(g("qzSize"),[10,20,50].map(n=>[n,n+(lang==="hi"?" प्रश्न":" questions")]),size);
 fill(g("qzTopic"),TOPICS.map(([k,e,h])=>[k,lang==="hi"?h:e]),topic)}
g("qzLang").onchange=e=>{lang=e.target.value;controls();render()};
g("qzSize").onchange=e=>{size=Number(e.target.value);start()};
g("qzTopic").onchange=e=>{topic=e.target.value;start()};
function pickRandom(len){let seen=[];try{seen=JSON.parse(localStorage.getItem(SEEN)||"[]")}catch(e){}
 let used=new Set(seen);const out=[];
 for(let k=0;k<len;k++){const by={};
  pool.forEach(n=>{if(!used.has(n)&&!out.includes(n))(by[QUESTIONS[n][4]]=by[QUESTIONS[n][4]]||[]).push(n)});
  const tops=Object.keys(by);
  if(!tops.length){used=new Set();try{localStorage.setItem(SEEN,"[]")}catch(e){}k--;continue}
  const list=by[tops[Math.floor(Math.random()*tops.length)]];out.push(list[Math.floor(Math.random()*list.length)])}
 return out}
function start(){pool=QUESTIONS.map((q,n)=>n).filter(n=>topic==="all"||QUESTIONS[n][4]===topic);
 try{next=Number(localStorage.getItem(key()))||0}catch(e){next=0}
 const len=Math.min(size,pool.length);
 round=topic==="all"?pickRandom(len):Array.from({length:len},(_,k)=>pool[(next+k)%pool.length]);
 i=score=0;load()}
function load(){order=shuffle([0,1,2,3]);picked=null;render()}
function render(){const t=T[lang];
 g("qzPlay").hidden=i>=round.length;g("qzEnd").hidden=i<round.length;
 if(i>=round.length){const p=score/round.length,lvl=p>=.9?3:p>=.7?2:p>=.4?1:0;
  g("qzBig").textContent=score+"/"+round.length;g("qzStars").textContent="★".repeat(lvl+1)+"☆".repeat(3-lvl);
  g("qzMsg").textContent=t.m[lvl];g("qzMore").textContent=t.more;return}
 const q=QUESTIONS[round[i]],at=lang==="hi"?2:0,ans=q[at+1].split("|");
 g("qzCount").textContent=t.q+" "+(i+1)+"/"+round.length;g("qzPts").textContent=t.s+": "+score;
 g("qzFill").style.width=(i/round.length*100)+"%";g("qzQ").textContent=q[at];g("qzOpts").innerHTML="";
 order.forEach((n,pos)=>{const b=document.createElement("button");b.type="button";b.className="qz-opt";
  b.innerHTML='<span class="qz-k">'+"ABCD"[pos]+'</span><span></span>';b.lastChild.textContent=ans[n];
  if(picked!==null){b.disabled=true;if(n===0)b.classList.add("ok");else if(n===picked)b.classList.add("no");else b.classList.add("dim")}
  b.onclick=()=>{picked=n;if(n===0)score++;
   try{if(topic==="all"){const s=JSON.parse(localStorage.getItem(SEEN)||"[]");s.push(round[i]);localStorage.setItem(SEEN,JSON.stringify(s))}
   else{next=(pool.indexOf(round[i])+1)%pool.length;localStorage.setItem(key(),next)}}catch(e){}
   render()};
  g("qzOpts").appendChild(b)});
 const fb=g("qzFb");fb.className="qz-fb"+(picked===null?"":picked===0?" ok":" no");
 fb.textContent=picked===null?"":picked===0?t.ok:t.no+ans[0];
 g("qzNext").hidden=picked===null;g("qzNext").textContent=i===round.length-1?t.see:t.n;
 if(picked!==null)g("qzPts").textContent=t.s+": "+score}
g("qzNext").onclick=()=>{i++;i<round.length?load():(g("qzFill").style.width="100%",render())};
g("qzMore").onclick=start;
document.addEventListener("keydown",e=>{if(location.hash!=="#quiz")return;
 const n="1234".indexOf(e.key);
 if(n>=0&&picked===null&&i<round.length)g("qzOpts").children[n]?.click();
 else if(e.key==="Enter"&&!g("qzNext").hidden&&!["SELECT","BUTTON"].includes(document.activeElement.tagName))g("qzNext").click()});
controls();start();
})();
