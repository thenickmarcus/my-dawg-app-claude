// DAWG preview. Sample lines only: nothing here is AI, and nothing is sent anywhere.
(()=>{
const dir=new URL('.',document.currentScript.src).href,src=n=>dir+n+'.webp',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LINES={
 hello:{f:'confidence',l:'What’s good, champ? We’ve got work to do today. You ready?'},
 brief:{f:'confidence',t:'Morning briefing',l:'Morning, champ. Check in first, so I know how you slept and how your body feels. Then we handle your top three. School counts too.',a:[['Open my planner','planner']]},
 train:{f:'concentration',t:'What should I train?',l:'Let’s keep it simple. Pick one skill, set up a drill and write down your makes. If anything hurts, we stop and you tell your trainer.',a:[['Build a drill','drill-architect'],['Pressure Lab','pressure-lab']]},
 rough:{f:'encouragement',t:'I played badly',l:'Shake it off. One bad night doesn’t define you. Tell me one thing you did well and one thing to fix. We work on that tomorrow.',a:[['See my progress','my-progress']]},
 win:{f:'excitement',t:'I hit my goal!',l:'That’s what I’m talking about! You put in the work and it showed. Enjoy it, get some rest, then we aim higher.',a:[['See my scorecard','my-scorecard']]}};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const body=alt=>`<div class="body"><img src="${src('dawg')}" alt="${alt}"><img class="shut" src="${src('dawg-blink')}" alt=""></div>`;
const icon='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/><path d="M9 12h.01M13 12h.01M17 12h.01"/></svg>';
const box=el('dialog','dawg-box');box.setAttribute('aria-labelledby','dawg-h');
box.innerHTML=`<div class="dawg-top"><div class="body"></div><button class="dawg-x" aria-label="Close">×</button></div><div class="dawg-in"><span class="dawg-note">Preview: sample lines, not live AI</span><h2 id="dawg-h">DAWG</h2><p class="dawg-line" aria-live="polite"></p><div class="dawg-act"></div><div class="dawg-pick">${Object.entries(LINES).filter(([,v])=>v.t).map(([k,v])=>`<button data-k="${k}" aria-pressed="false">${v.t}</button>`).join('')}</div></div>`;
const hush=()=>{try{speechSynthesis.cancel()}catch{}box.querySelector('.dawg-top').classList.remove('talk')};
// One picture per mood, fetched the first time it is needed, faded in over the last one.
function face(f){const b=box.querySelector('.dawg-top .body');let i=b.querySelector(`[data-f="${f}"]`);if(!i){i=el('img');i.alt='';i.dataset.f=f;i.src=src('face-'+f);b.append(i)}b.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===i))}
function say(k){hush();const v=LINES[k];box.querySelector('.dawg-line').textContent=v.l;face(v.f);box.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));const a=box.querySelector('.dawg-act');a.replaceChildren(...(v.a||[]).map(([t,h])=>{const b=el('button');b.textContent=t;b.onclick=()=>{box.close();location.hash=h};return b}));
 if('speechSynthesis'in window){const b=el('button');b.textContent='Hear it';b.onclick=()=>{hush();const u=new SpeechSynthesisUtterance(v.l),top=box.querySelector('.dawg-top');u.rate=.98;u.pitch=.75;u.onstart=()=>top.classList.add('talk');u.onend=u.onerror=()=>top.classList.remove('talk');speechSynthesis.speak(u)};a.append(b)}}
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.dawg-x'))return box.close();const b=e.target.closest('[data-k]');if(b)say(b.dataset.k)});box.addEventListener('close',hush);
function place(){const s=document.querySelector('.scene');if(!s||s.querySelector('.dawg-fig'))return;s.classList.add('has-dawg');
 const f=el('div','dawg-fig',body('DAWG, a muscular white American Bully in a navy MY DAWG hoodie')),t=el('div','dawg-talk',`<p class="dawg-say">${LINES.hello.l}</p><button class="dawg-go">${icon}Talk to DAWG</button>`);t.lastChild.onclick=()=>{say('hello');box.showModal()};s.append(el('div','dawg-floor'),f,t)}
new MutationObserver(place).observe(document.body,{childList:true,subtree:true});document.body.append(box);place();
// React rewrites the hero's class as the light changes, so keep ours on it.
setInterval(()=>document.querySelector('.scene:not(.has-dawg)')?.classList.add('has-dawg'),1000);
if(!calm)(function blink(){setTimeout(()=>{const l=document.querySelectorAll('.dawg-fig');l.forEach(x=>x.classList.add('blink'));setTimeout(()=>{l.forEach(x=>x.classList.remove('blink'));blink()},130)},2600+Math.random()*3600)})();
})();
