/* खेल: क्विज़ पेज के दो टैब (क्विज़ · खेल) और games/ के खेल */
(()=>{
const G='gyan-chaupar|🐍|ज्ञान चौपड़|1-4 खिलाड़ी;chowka-bara|🐚|चौका बारा|कंप्यूटर या 2-4;pachisi|➕|पच्चीसी|कंप्यूटर या 2-4;dayakattam|🎲|दायकट्टम|कंप्यूटर या 2-4;ashtapada|🏵️|अष्टापद|कंप्यूटर या 2-4;bagh-bakri|🐅|बाघ-बकरी|कंप्यूटर या 2;chaturanga|🏰|चतुरंग|कंप्यूटर या 2;navakankari|⭕|नवकंकरी|कंप्यूटर या 2;solah-goti|🔶|सोलह गोटी|कंप्यूटर या 2;barah-goti|🔷|बारह गोटी|कंप्यूटर या 2;pallanguzhi|🫘|पल्लांकुழி|कंप्यूटर या 2;ganjifa|🎴|दशावतार गंजीफा|1-2 खिलाड़ी;lagori|🪨|लगोरी|निशानेबाज़ी;kanche|🔮|कंचे|1-2 खिलाड़ी;gilli-danda|🏏|गिल्ली-डंडा|1 खिलाड़ी;gutte|✋|गुट्टे|1 खिलाड़ी;bhanwara|🌀|भँवरा|1 खिलाड़ी;rakshak|🛕|धरोहर रक्षक|चित्र पहेली'.split(';').map(x=>x.split('|'));
const YATRA=['gyan-yatra','🗺️','ज्ञान यात्रा','नक्शे पर सवाल-जवाब'];
const path=id=>'games/'+(id==='rakshak'?'rakshak/index':id)+'.html';
const sec=document.getElementById('quiz'),wrap=sec.querySelector('.wrap'),h2=wrap.querySelector('h2'),lead=wrap.querySelector('.lead');
const make=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
h2.textContent='🎯 खेल';lead.textContent='ज्ञान परखिए और भारत के पुराने खेल खेलिए।';
const bar=make('div','kh-tabs'),quiz=make('div'),games=make('div','kh-grid');
const tabs=[['#quiz','🧠 क्विज़'],['#khel','🎮 खेल']].map(([u,t])=>{const a=make('a','',t);a.href=u;bar.append(a);return a});
const card=g=>{const a=make('a','kh-card');a.href='#khel-'+g[0];a.append(make('span','',g[1]),make('b','',g[2]),make('small','',g[3]));return a};
const yatra=card(YATRA);yatra.classList.add('wide');
quiz.append(yatra,document.getElementById('qzRoot'));G.forEach(g=>games.append(card(g)));
wrap.append(bar,quiz,games);
let ov=null,open='';
function close(){if(ov){ov.remove();ov=null;open='';document.body.style.overflow=''}}
function sync(){
 const h=location.hash.slice(1),id=h.startsWith('khel-')?h.slice(5):'',g=[...G,YATRA].find(x=>x[0]===id);
 const isGames=h==='khel'||(g&&id!=='gyan-yatra');
 quiz.hidden=!!isGames;games.hidden=!isGames;
 tabs.forEach((a,i)=>a.setAttribute('aria-current',i===(isGames?1:0)?'page':'false'));
 if(!g){close();return}
 if(open===id)return;close();open=id;
 ov=make('div','kh-play');const top=make('div','kh-top'),back=make('a','',id==='gyan-yatra'?'← क्विज़':'← सभी खेल'),fs=make('button','','⛶ फुल स्क्रीन'),fr=make('iframe');
 back.href=id==='gyan-yatra'?'#quiz':'#khel';fs.type='button';fs.onclick=()=>ov.requestFullscreen&&ov.requestFullscreen();
 fr.title=g[2];fr.allow='fullscreen';fr.src=path(id);top.append(back,make('b','',g[1]+' '+g[2]),fs);ov.append(top,fr);
 document.body.append(ov);document.body.style.overflow='hidden';
}
addEventListener('hashchange',sync);sync();
})();
