// The page itself: the Curriculum, Topics, module, Review, Weak spots and Sources views.
// It is shared by the web page and Android app (index.html) and the Obsidian plugin (obsidian/),
// so it touches nothing outside `host.root` and reaches storage, navigation and the clipboard
// only through `host`:
//   root          element to draw into (emptied)
//   load(k)       saved object for key k, or null
//   save(k,x)     store object x under key k; returns true when it was kept
//   saved(ok)     called after each save of progress, with save's answer
//   copy(text)    copy text to the clipboard (a promise)
//   here()        current place, such as 'table', 'review' or 'm-prf'
//   go(h)         move to place h; the host then calls app.route()
//   top()         scroll to the top
//   keys          where to listen for keyboard shortcuts
//   other         names the other versions, for the "move progress" text
//   status        first line in the footer
//   after(h,box)  optional: called after each page is drawn, with the updates box
function curriculumApp(host){
const root=host.root;
root.innerHTML='<nav aria-label="Main"><div class="w"><a href="#table">Curriculum</a><a href="#topics">Topics</a><a href="#review">Review</a><a href="#weak">Weak spots</a><a href="#sources">Sources</a></div></nav><div class="w ups" hidden aria-live="polite"></div><main></main><footer class="w dim"><span class="sync"></span></footer>';
const $=s=>root.querySelector(s),v=$('main'),KEY='curriculum-v1',col=s=>`--c:var(--${s})`,E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const cap=s=>s[0].toUpperCase()+s.slice(1),pl=(n,w)=>n+' '+w+(n===1?'':'s');
const rank=id=>Object.keys(SUBS).indexOf(id);
const where=()=>host.here()||'table';
let S=blank(),ses=null,cur=null;
S=merge(S,host.load(KEY));
const keep=()=>host.save(KEY+'-session',{ses,cur,t:now()});
const say=t=>$('.sync').textContent=t;
say(host.status||'');
function save(){host.saved(host.save(KEY,S))}
const setMod=(id,o)=>{S.mods[id]={on:isOn(S,id),...S.mods[id],...o,t:now()};save()};
const go=h=>host.go(h);
const start=sc=>{ses=newSession(sc,sc.m?MI[sc.m].qs.length:S.set.len);cur=null;go('review');};
// One module as a list row: its title, a line about it, and a bar that fills as you master it.
const row=(m,meta)=>{const on=isOn(S,m.id),d=S.mods[m.id]?.done,p=Math.round(mastery(S,m)*100);
  return`<a class="li ${on?'on':''}" style="${col(m.sub)}" href="#m-${m.id}"><span><strong>${m.t}</strong><small>${meta}${on?'<span class="tag">In reviews</span>':''}</small></span><span class="pc ${d?'d':''}">${d?'Finished ✓':p+'%'}</span><span class="mb" aria-hidden="true"><i style="width:${p}%"></i></span></a>`};
const hrs=L=>L.reduce((a,m)=>a+m.h,0),avg=L=>Math.round(L.reduce((a,m)=>a+mastery(S,m),0)/Math.max(1,L.length)*100);

function table(){const c=counts(S),n=c.due+c.neu;
  let h=`<div class="w"><div class="hd"><div><h1>Curriculum</h1><p class="dim" style="margin-top:8px">${MODS.length} modules, ${QS.length} problems, in study order. Highlighted modules are in your reviews, and each bar fills as you master it.</p></div><button class="p" data-a="start">${n?`Review ${pl(n,'problem')}`:'Review'}</button></div>`;
  for(const st in STAGES){const L=MODS.filter(m=>m.st==st).sort((a,b)=>rank(a.sub)-rank(b.sub));
    h+=`<section class="grp"><div class="gh"><h2>Stage ${st}: ${STAGES[st]}</h2><small>${pl(L.length,'module')}, about ${hrs(L)} hours</small></div>`+L.map(m=>row(m,`${SUBS[m.sub][0]}, ${m.h} hours`)).join('')+'</section>'}
  const left=MODS.filter(m=>!S.mods[m.id]?.done);
  h+=`</div><div class="alt"><div class="w sec two"><div><h2>Pace</h2><label for="hpw" style="margin-top:14px">Hours a week: <span id="hv"></span></label><input type="range" id="hpw" min="2" max="30" value="${S.set.hpw}"><p id="fin" style="margin-bottom:12px"></p><div id="pb"></div><small class="dim">Module hours are my rough estimates for reading plus exercises. Daily review comes on top, at about 10 to 15 minutes.</small></div>
  <div><h2>How to work through it</h2><ul style="margin-top:12px"><li>Run two modules at once: one for reading (philosophy, history) and one for problems (math, science, economics). They tire you differently.</li><li>Go down the table a stage at a time, and check “read first” inside each module. Physics and economics lean on the calculus column.</li><li>The AI column builds micrograd in Idyll from scratch, then moves to IdyllTorch tensors. It needs Calculus I first, then linear algebra and probability as it goes.</li><li>Start a module to add its problems to your reviews. Review a little every day, even when you read nothing.</li><li>Read <em>Naming and Necessity</em> after Logic, Kant and Frege to Quine. Metaphysics after Kripke then brings you back to Thomasson.</li></ul></div></div></div>
  <div class="w sec two"><div><h2>How problems come back</h2><ul style="margin-top:12px"><li>Every problem is tagged with concepts. Two problems count as similar when they share concepts, and rare concepts count for more.</li><li>When you miss one, its nearest relatives appear within the next few problems, then the same one returns.</li><li>Related problems you have already seen are also moved forward in the schedule, in proportion to how similar they are.</li><li>Missed concepts stay marked as weak, fading by half every two weeks or with each correct answer.</li></ul></div>
  <div><h2>Review settings</h2><label for="len" style="margin-top:14px">Problems in a session</label><select id="len">${[10,20,30,50].map(x=>`<option ${x===S.set.len?'selected':''}>${x}</option>`).join('')}</select><label for="nw" style="margin-top:14px">New problems a day</label><select id="nw">${[5,12,20,40].map(x=>`<option ${x===S.set.nw?'selected':''}>${x}</option>`).join('')}</select></div></div>`;
  v.innerHTML=h;
  const pace=()=>{const w=+$('#hpw').value,t=left.reduce((a,m)=>a+m.h,0),wk=t/w;$('#hv').textContent=w;
    $('#fin').textContent=left.length?`${t} hours left, so about ${wk<9?pl(Math.ceil(wk),'week'):wk<104?Math.round(wk/4.35)+' months':(wk/52).toFixed(1)+' years'} at this pace.`:'You have finished every module.';
    const mx=Math.max(1,...Object.keys(STAGES).map(s=>sum(s)));$('#pb').innerHTML=Object.keys(STAGES).map(s=>`<div class="bar"><span>${STAGES[s]}</span><div><div style="width:${sum(s)/mx*100}%"></div></div><span>${Math.ceil(sum(s)/w)} wk</span></div>`).join('')},sum=s=>left.filter(m=>m.st==s).reduce((a,m)=>a+m.h,0);
  pace();const set=(k,x)=>{S.set={...S.set,[k]:+x,t:now()};save()};
  $('#hpw').oninput=pace;$('#hpw').onchange=e=>set('hpw',e.target.value);$('#len').onchange=e=>set('len',e.target.value);$('#nw').onchange=e=>{set('nw',e.target.value);const c=counts(S);$('[data-a=start]').textContent=c.due+c.neu?`Review ${pl(c.due+c.neu,'problem')}`:'Review'}}

function topics(){
  let h=`<div class="w"><div class="hd"><div><h1>Topics</h1><p class="dim" style="margin-top:8px">The same ${MODS.length} modules, grouped by subject and in study order within each.</p></div></div><div class="jump">${Object.keys(SUBS).map(s=>`<button data-j="${s}" style="${col(s)}">${SUBS[s][0]}</button>`).join('')}</div>`;
  for(const s in SUBS){const L=MODS.filter(m=>m.sub===s),on=L.some(m=>isOn(S,m.id));
    h+=`<section class="grp" id="g-${s}" style="${col(s)}"><div class="gh"><h2><i aria-hidden="true"></i><a href="#s-${s}" style="text-decoration:none">${SUBS[s][0]}</a></h2><small>${pl(L.length,'module')}, about ${hrs(L)} hours, ${avg(L)}% mastered</small></div>`+L.map(m=>row(m,`Stage ${m.st}: ${STAGES[m.st]}, ${m.h} hours`)).join('')+(on?`<div style="padding-top:12px"><button data-a="start" data-s="${s}">Review ${SUBS[s][0].toLowerCase()} only</button></div>`:'')+'</section>'}
  v.innerHTML=h+'</div>';
  v.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>$('#g-'+b.dataset.j).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}))}

function subject(s){const L=MODS.filter(m=>m.sub===s),on=L.some(m=>isOn(S,m.id));
  v.innerHTML=`<div class="ban" style="${col(s)}"><div class="w"><div><h1>${SUBS[s][0]}</h1><p>${L.length} modules, about ${L.reduce((a,m)=>a+m.h,0)} hours.</p>${on?`<button class="p" data-a="start" data-s="${s}">Review ${SUBS[s][0].toLowerCase()} only</button>`:''}</div></div></div><div class="w sec"><div class="grp">`+L.map(m=>row(m,`Stage ${m.st}: ${STAGES[m.st]}, ${m.h} hours`)).join('')+'</div></div>'}

function module(id){const m=MI[id],on=isOn(S,id),d=S.mods[id]?.done,rd=S.mods[id]?.rd||{},i=MODS.filter(x=>x.sub===m.sub),nx=i[i.indexOf(m)+1];
  v.innerHTML=`<div class="ban" style="${col(m.sub)}"><div class="w"><div><a class="k" href="#s-${m.sub}">${SUBS[m.sub][0]}, stage ${m.st}</a><h1>${m.t}</h1><p>${m.sum}</p><div class="row">${on?`<button class="p" data-a="start" data-m="${id}">Practise ${m.qs.length} problems</button><button data-a="off" data-m="${id}">Take out of reviews</button>`:`<button class="p" data-a="on" data-m="${id}">Start this module</button>`}<button data-a="done" data-m="${id}" aria-pressed="${!!d}">${d?'Finished ✓':'Mark finished'}</button></div></div></div></div>
  <div class="w sec two"><div><h2>Key ideas</h2><ul style="margin-top:12px">${m.ideas.map(x=>`<li>${x}</li>`).join('')}</ul><h2 style="margin-top:28px">Do this</h2><p style="margin-top:10px">${m.task}</p></div>
  <div><h2>Read</h2>${m.read.map((r,k)=>`<label class="rd"><input type="checkbox" id="rd${k}" data-r="${E(rkey(r))}" ${rd[rkey(r)]?'checked':''}><span><b>${r[1]?`<a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a>`:r[0]}</b>${r[2]?`<small>${r[2]}</small>`:''}</span></label>`).join('')}
  <p class="dim" style="margin-top:16px">Stage ${m.st}, about ${m.h} hours. ${m.pre.length?'Read first: '+m.pre.map(p=>`<a href="#m-${p}">${MI[p].t}</a>`).join(', ')+'.':'No prerequisites.'}${nx?` Next in ${SUBS[m.sub][0].toLowerCase()}: <a href="#m-${nx.id}">${nx.t}</a>.`:''}</p></div></div>
  <div class="w"><h2>Concepts tested</h2><p style="margin:10px 0">${[...new Set(m.qs.flatMap(q=>q.tags))].join(', ')}.</p></div>`;
  v.querySelectorAll('[data-r]').forEach(x=>x.onchange=()=>setMod(id,{rd:{...S.mods[id]?.rd,[x.dataset.r]:x.checked}}))}

function make(p){const q=p.q,o={id:q.id,why:p.why,x:p.x};
  if(q.gen)Object.assign(o,q.gen());else{o.q=q.q;o.ex=q.ex;o.ord=[0,1,2,3].sort(()=>Math.random()-.5)}return o}
function review(){if(!ses)ses=newSession({},S.set.len);
  if(!cur){const p=next(S,ses);if(!p)return finish();cur=make(p);keep()}draw()}
function draw(){const q=QI[cur.id],m=MI[q.m],A=cur.done;
  let h=`<div class="w" style="${col(q.sub)}"><div class="q"><div class="pg"><div style="width:${ses.i/ses.len*100}%"></div></div><div class="why">${cap(cur.why)}</div><p class="dim" style="font-size:15px;margin-bottom:6px">${SUBS[q.sub][0]}: ${m.t}</p><p class="qt" tabindex="-1">${cur.q}</p>`;
  if(q.gen)h+=`<form class="row"><label for="num" style="flex:1 1 100%">Your answer</label><input type="text" id="num" inputmode="text" autocomplete="off" value="${E(cur.val||'')}" ${A?'disabled':''} style="flex:1 1 140px">${A?'':'<button class="p">Check</button>'}<span id="ne" class="dim" style="flex:1 1 100%"></span></form>`;
  else h+=cur.ord.map(k=>`<button class="op ${A?(k===0?'y':k===cur.pick?'n':''):''}" data-k="${k}" ${A?'disabled':''}><span>${q.opts[k]}</span>${A&&k===0?'<em>Correct</em>':A&&k===cur.pick?'<em>Your answer</em>':''}</button>`).join('');
  if(!A)h+=`<button data-k="-1" style="background:none;padding-left:4px;font-weight:500;text-decoration:underline">I don't know</button>`;
  else{h+=`<div class="fb" role="status"><h3 style="margin-bottom:8px">${cur.ok?'Right':q.gen?`The answer is ${+(+cur.a).toFixed(3)}`:'Not this time'}</h3><p>${cur.ex}</p>`;
    h+=cur.ok?`</div><div class="row act"><button data-g="1">I was unsure</button><button class="p" data-g="2">I knew it</button></div>`
     :`<p class="dim">More on ${q.tags.join(', ')} coming up.${cur.moved?` ${pl(cur.moved,'related problem')} moved forward in your schedule.`:''} <a href="#m-${m.id}">Reread the module</a></p></div><div class="row act"><button class="p" data-g="0">Next</button></div>`}
  v.innerHTML=h+'</div></div>';
  v.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>answer(+b.dataset.k===0,+b.dataset.k));
  v.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>adv(+b.dataset.g));
  const f=v.querySelector('form');if(f&&!A){$('#num').oninput=e=>cur.val=e.target.value;f.onsubmit=e=>{e.preventDefault();const x=parseNum($('#num').value);
    if(isNaN(x)){$('#ne').textContent='Enter a number, such as 12, −3.5 or 3/4.';return}answer(Math.abs(x-cur.a)<=(cur.tol||.001)+1e-9)}}
  if(A)v.querySelector('.act .p').focus({preventScroll:true});else if(ses.i)v.querySelector('.qt').focus({preventScroll:true})}
function answer(ok,k){if(cur.done)return;cur.done=1;cur.ok=ok;cur.pick=k;if(!ok){cur.moved=record(S,ses,QI[cur.id],0,cur.x);save()}keep();draw();v.querySelector('.fb').scrollIntoView({block:'nearest'})}
function adv(g){if(g){record(S,ses,QI[cur.id],g,cur.x);save()}cur=null;host.top();review()}
host.keys.addEventListener('keydown',e=>{if(where()!=='review'||!cur||e.metaKey||e.ctrlKey||e.target.matches('input,select'))return;
  if(!cur.done&&cur.ord&&'1234'.includes(e.key))v.querySelectorAll('.op')[e.key-1].click();else if(cur.done&&cur.ok&&(e.key==='1'||e.key==='2'))adv(+e.key)});
function finish(){const L=ses.log,miss={};L.filter(l=>!l.g).forEach(l=>QI[l.id].tags.forEach(t=>miss[t]=(miss[t]||0)+1));const t=Object.entries(miss).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const nxt=active(S).map(q=>S.items[q.id]?.d).filter(d=>d>now()).sort((a,b)=>a-b)[0],sug=MODS.filter(m=>!isOn(S,m.id)&&!S.mods[m.id]?.done&&m.pre.every(p=>S.mods[p]?.done||isOn(S,p))).sort((a,b)=>a.st-b.st||rank(a.sub)-rank(b.sub)).filter((m,i,A)=>A.findIndex(x=>x.sub===m.sub)===i).slice(0,6);
  v.innerHTML=`<div class="w sec" style="max-width:800px"><h1>${L.length?`${ses.right} of ${L.length} right`:'Nothing due right now'}</h1><p style="margin:14px 0">${t.length?'You missed problems on '+t.map(x=>x[0]).join(', ')+'. Related problems will come up more often.':L.length?'No misses this time.':'You are up to date.'}${nxt?` Your next review is due ${when(nxt)}.`:''}</p><div class="row" style="margin-bottom:34px">${L.length?'<button class="p" data-a="start">Another session</button>':''}<a class="b" href="#table">Back to the curriculum</a></div>${sug.length?'<h2 style="margin-bottom:12px">Modules you could start next</h2><div class="grp">'+sug.map(m=>row(m,`${SUBS[m.sub][0]}, ${m.h} hours`)).join('')+'</div>':''}</div>`;ses=null;keep()}
const when=d=>{const h=(d-now())*24;return h<1?`in ${Math.max(1,Math.round(h*60))} minutes`:h<24?`in ${pl(Math.round(h),'hour')}`:`in ${pl(Math.round(h/24),'day')}`};

// Merge progress copied from another version. Returns how many problems it had, or throws.
function addCopied(text){const b=norm(JSON.parse(text));if(!b||typeof b.items!=='object'||typeof b.weak!=='object'||typeof b.mods!=='object')throw Error('not progress');
  for(const k in b.items){const i=b.items[k];if(!QI[k]||!['s','n','x','l','d'].every(f=>isFinite(i[f])))delete b.items[k]}b.r=S.r;S=merge(S,b);save();return Object.keys(b.items).length}
function weak(){const W=Object.keys(S.weak).filter(t=>IDF[t]).map(t=>[t,weakT(S,t)]).filter(x=>x[1]>.12).sort((a,b)=>b[1]-a[1]).slice(0,15),it=Object.values(S.items),n=now(),A=active(S);
  const day=Array(7).fill(0);A.forEach(q=>{const i=S.items[q.id];if(i){const k=Math.max(0,Math.floor(i.d-n));if(k<7)day[k]++}});const mx=Math.max(1,...day);
  v.innerHTML=`<div class="w sec"><h1>Weak spots</h1>${W.length?`<p style="margin:12px 0 20px">Longer bars mean more recent misses. Drilling a concept pulls in problems from every subject that uses it.</p>${W.map(([t,x])=>`<div class="bar" style="grid-template-columns:minmax(0,40%) minmax(0,1fr) auto"><span><strong>${cap(t)}</strong></span><div><div style="width:${Math.min(100,x/3*100)}%;background:var(--bad)"></div></div><button data-a="start" data-t="${E(t)}">Drill</button></div>`).join('')}`:`<p style="margin:12px 0 20px">Nothing here yet. Concepts you miss in review will appear here, ranked, with a button to drill each one.</p><button class="p" data-a="start">Start a review</button>`}</div>
  <div class="alt"><div class="w sec two"><div><h2>Due in the next week</h2><div style="margin-top:12px">${day.map((d,k)=>`<div class="bar"><span>${k?new Date(Date.now()+k*864e5).toLocaleDateString('en',{weekday:'long'}):'Today'}</span><div><div style="width:${d/mx*100}%"></div></div><span>${d}</span></div>`).join('')}</div></div>
  <div><h2>Mastery by subject</h2><div style="margin-top:12px">${Object.keys(SUBS).map(s=>{const L=MODS.filter(m=>m.sub===s),p=Math.round(L.reduce((a,m)=>a+mastery(S,m),0)/L.length*100);return`<div class="bar" style="${col(s)}"><span>${SUBS[s][0]}</span><div><div style="width:${p}%"></div></div><span>${p}%</span></div>`}).join('')}</div><p class="dim" style="margin-top:10px">${pl(it.length,'problem')} seen, ${pl(it.reduce((a,i)=>a+i.n,0),'answer')} given.</p></div></div></div>
  <div class="w sec"><h2>Move or back up progress</h2><p style="margin:10px 0 14px">Copy your progress here, then paste it into the box in the other version (${host.other}) and press Add. Nothing you already have there is lost.</p><div class="row"><button id="bc">Copy my progress</button><label for="bi" style="flex:1 1 100%">Paste progress</label><input type="text" id="bi" autocomplete="off" style="flex:1 1 180px"><button id="ba">Add</button></div><p id="bm" role="status" style="margin:10px 0 34px"></p><button id="rs">Erase all progress</button><span id="rc" hidden class="row"><strong>Erase every answer and module mark? This cannot be undone.</strong><button id="ry">Erase</button><button id="rn" class="p">Keep</button></span></div>`;
  $('#bc').onclick=async()=>{const j=JSON.stringify(S);try{await host.copy(j);$('#bm').textContent='Copied. Keep it in a note if you want a backup.'}catch{$('#bi').value=j;$('#bi').select();$('#bm').textContent='Copying was blocked, so select the text in the box and copy it.'}};
  $('#ba').onclick=()=>{try{const n=addCopied($('#bi').value);weak();$('#bm').textContent=`Added progress on ${pl(n,'problem')}.`}catch{$('#bm').textContent='That does not look like copied progress. Paste the whole text.'}};
  const tg=x=>{$('#rs').hidden=x;$('#rc').hidden=!x};$('#rs').onclick=()=>tg(true);$('#rn').onclick=()=>tg(false);$('#ry').onclick=()=>{S=blank();S.r=now();ses=cur=null;save();keep();weak()}}

function sources(){const all=MODS.flatMap(m=>m.read).length;
  v.innerHTML=`<div class="w sec"><h1>Sources</h1><p style="margin:12px 0 8px">All ${pl(all,'reading')} in the curriculum, by subject and module. Tick them off inside each module.</p>`+Object.keys(SUBS).map(s=>`<div class="sub" style="${col(s)}"><h2><i aria-hidden="true"></i>${SUBS[s][0]}</h2>`+MODS.filter(m=>m.sub===s).map(m=>`<h3 style="margin:18px 0 4px"><a href="#m-${m.id}">${m.t}</a></h3><ul>${m.read.map(r=>`<li><b>${r[1]?`<a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a>`:r[0]}</b>${r[2]?` <span class="dim">${r[2]}</span>`:''}</li>`).join('')}</ul>`).join('')+'</div>').join('')+'</div>'}
v.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,m,s,t}=b.dataset;
  if(a==='start')start(m?{m}:t?{t}:s?{s}:{});else{setMod(m,a==='done'?{done:!S.mods[m]?.done}:{on:a==='on'});module(m)}});
// Links to places in the page (#m-prf, #topics…) go through the host; links out open as usual.
root.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();go(a.getAttribute('href').slice(1))});
let was='';
function route(){let h=where();if(h.startsWith('m-')&&!MI[h.slice(2)]||h.startsWith('s-')&&!SUBS[h.slice(2)])h='table';
  root.querySelectorAll('nav a').forEach(a=>{const k=a.getAttribute('href').slice(1);if(k===h||k==='table'&&/^m-/.test(h)||k==='topics'&&/^s-/.test(h))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  h.startsWith('m-')?module(h.slice(2)):h.startsWith('s-')?subject(h.slice(2)):h==='review'?review():h==='topics'?topics():h==='weak'?weak():h==='sources'?sources():table();
  host.after?.(h,$('.ups'));if(was!==h)host.top();was=h}
// Pick up a review session that was under way (from d, or from storage if recent), then draw.
function boot(d){if(!d?.ses){const k=host.load(KEY+'-session');if(k&&now()-k.t<.5)d=k}if(d?.ses&&(!d.cur||QI[d.cur.id])&&[...d.ses.log,...d.ses.echo].every(l=>QI[l.id])){ses=d.ses;cur=d.cur}route()}
return{
  route,boot,say,addCopied,
  state:()=>S,
  flush:()=>host.save(KEY,S),
  // Merge progress saved elsewhere (another device or account). Redraws unless a question is showing.
  adopt(x){const old=JSON.stringify(S);S=merge(S,x);if(JSON.stringify(S)===old)return false;host.save(KEY,S);if(!cur&&where()!=='review')route();return true},
  snapshot:()=>({ses,cur})}
}
