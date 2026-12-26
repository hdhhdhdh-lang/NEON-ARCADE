(()=>{
const $=id=>document.getElementById(id),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const G=[['ludo.html','Neon Ludo','puzzle','ludo','🎲'],['snake','Neon Snake','action','saap'],['memory','Memory Match','puzzle','card'],['dodger','Space Dodger','action','asteroid'],['pong','Pong','action','paddle'],['breakout','Breakout','action','brick'],['flap','Neon Flap','action','pipe'],['tictactoe','Tic Tac Toe','puzzle','xo'],['whack','Whack-a-Mole','action','mole'],['catch','Color Catch','action','colour'],['simon','Simon Says','puzzle','pattern'],
['mini.html?g=race','Neon Racer','racing','car','🏎️'],['mini.html?g=react','Reaction Test','action','speed','⚡'],['mini.html?g=aim','Aim Trainer','action','target','🎯'],['mini.html?g=math','Math Sprint','puzzle','maths','➗'],['mini.html?g=lights','Lights Out','puzzle','bulb','💡'],['mini.html?g=guess','Number Guess','puzzle','number','🔢'],['mini.html?g=rps','Rock Paper Scissors','puzzle','stone','✂️'],['mini.html?g=type','Speed Typing','puzzle','keyboard','⌨️']];
const url=g=>g[0].includes('.')?g[0]:g[0]+'.html';
document.head.append(el('style','',`.na-tools{position:fixed;left:10px;bottom:10px;z-index:99;display:flex;gap:8px}.na-tools button,.na-cat button{background:#0d0f1f;color:#00f0ff;border:1px solid #00f0ff;border-radius:20px;padding:8px 14px;cursor:pointer}.na-cat{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;padding:0 5% 16px}.na-cat input{width:min(420px,100%);padding:10px;border-radius:20px;border:1px solid #8b5cf6;background:#0d0f1f;color:#e6e9ff}.na-cat .on{background:#00f0ff;color:#05060d}`));
let ac,muted=false;try{muted=localStorage.naMute==='1'}catch(e){}
function beep(f,d=.07){if(muted)return;try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),v=ac.createGain();o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.05,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
window.naBeep=beep;
const bar=el('div','na-tools'),m=el('button'),s=el('button','','🔗 Share');
const label=()=>m.textContent=muted?'🔇':'🔊';label();
m.onclick=()=>{muted=!muted;try{localStorage.naMute=muted?'1':'0'}catch(e){}label()};
s.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);s.textContent='✅ Link copied'}catch(e){s.textContent='Copy link from address bar'}setTimeout(()=>s.textContent='🔗 Share',2000)};
bar.append(m,s);document.body.append(bar);
addEventListener('pointerdown',()=>beep(330,.04));
addEventListener('keydown',e=>{if(!e.repeat&&e.target.tagName!=='INPUT')beep(330,.04)});
['score','w','l'].forEach(id=>{const n=$(id);if(n)new MutationObserver(()=>{if(n.textContent!=='0')beep(id==='l'?150:880,.12)}).observe(n,{childList:true,characterData:true,subtree:true})});
const grid=document.querySelector('section.games');
if(grid){
 const fb=[...grid.querySelectorAll('.card')].pop();
 G.filter(g=>g[4]).forEach(g=>{const c=el('div','card',`<div class="thumb">${g[4]}</div><div class="card-body"><h3>${g[1]}</h3><p>${g[2]} game</p><span class="tag">New</span><br><a class="play-btn" href="${url(g)}">Play</a></div>`);grid.insertBefore(c,fb&&!fb.querySelector('a[href$=".html"]')?fb:null)});
 const box=el('div','na-cat'),q=el('input');q.placeholder='🔍 Search games...';box.append(q);let cat='all';
 const run=()=>grid.querySelectorAll('.card').forEach(c=>{const a=c.querySelector('a.play-btn'),g=a&&G.find(g=>url(g)===a.getAttribute('href'));const ok=g?(cat==='all'||g[2]===cat)&&(g[1]+' '+g[3]).toLowerCase().includes(q.value.toLowerCase().trim()):cat==='all'&&!q.value;c.style.display=ok?'':'none'});
 ['all','action','puzzle','racing'].forEach(k=>{const b=el('button',k==='all'?'on':'',k);b.onclick=()=>{cat=k;box.querySelectorAll('button').forEach(x=>x.className=x===b?'on':'');run()};box.append(b)});
 q.oninput=run;grid.before(box);
}
const inp=$('naIn'),msgs=$('naMsgs');
if(inp&&msgs){
 const say=(t,w,link)=>{const d=el('div','na-m '+w);d.textContent=t;if(link){const a=el('a');a.href=url(link);a.textContent=' ▶ Play '+link[1];a.style.color='#00f0ff';d.append(a)}msgs.append(d);msgs.scrollTop=1e6};
 const old=$('naSend').onclick;
 const send=()=>{const t=inp.value.trim(),l=t.toLowerCase();if(!t)return;
  const g=G.find(g=>l.includes(g[1].toLowerCase())||l.includes(g[0].split('=').pop())||l.includes(g[3]));
  const c=['action','puzzle','racing'].find(k=>l.includes(k));
  const r=/random|suggest|konsa|kaunsa|recommend|bore|khel/.test(l);
  if(!g&&!c&&!r)return old();
  say(t,'me');inp.value='';
  if(g)say(g[1]+' ek '+g[2]+' game hai.','bot',g);
  else{const list=G.filter(x=>!c||x[2]===c),p=list[Math.random()*list.length|0];say(c?c+' games: '+list.map(x=>x[1]).join(', ')+'.':'Ye try karo!','bot',p)}
 };
 $('naSend').onclick=send;
 addEventListener('keydown',e=>{if(e.target===inp&&e.key==='Enter'){e.stopPropagation();send()}},true);
}
})();
