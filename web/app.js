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
const start=sc=>{ses=newSession(sc,sc.m?inScope(S,sc).length:S.set.len);cur=null;go('review');};
// A section quiz, a refresher or a final: a fixed list of problems, marked at the end.
const quiz=(kind,id,c)=>{const m=MI[id],sec=c&&m.secs.find(x=>x.id===c),list=kind==='quiz'?quizList(S,m,sec):kind==='ref'?refList(S,m):finalList(S,m);
  if(!list.length)return;ses={...newSession({m:id},list.length),kind,m:id,sec:c||null,list};cur=null;go('review')};
const secName=(m,c)=>`${c.id} ${c.t}`;
// One module as a list row: its title, a line about it, and a bar that fills as you master it.
const row=(m,meta)=>{const on=isOn(S,m.id),d=S.mods[m.id]?.done,p=Math.round(mastery(S,m)*100);
  return`<a class="li ${on?'on':''}" style="${col(m.sub)}" href="#m-${m.id}"><span><strong>${m.t}</strong><small>${meta}${on?'<span class="tag">In reviews</span>':''}</small></span><span class="pc ${d?'d':''}">${d?'Finished ✓':p+'%'}</span><span class="mb" aria-hidden="true"><i style="width:${p}%"></i></span></a>`};
const hrs=L=>L.reduce((a,m)=>a+m.h,0),avg=L=>Math.round(L.reduce((a,m)=>a+mastery(S,m),0)/Math.max(1,L.length)*100);

function table(){const c=counts(S),n=c.due+c.neu;
  const due=MODS.filter(m=>refDue(S,m));
  let h=`<div class="w">${due.map(m=>`<div class="up" style="${col(m.sub)};margin-top:10px;background:color-mix(in srgb,var(--c) 18%,var(--s1))"><div><b>Refresher quiz due: ${m.t}</b><small>${pl(Math.min(REF_LEN,passedSecs(S,m).flatMap(c=>c.qs).length),'problem')} from the sections you have passed.</small></div><button data-a="ref" data-m="${m.id}">Take it</button></div>`).join('')}<div class="hd"><div><h1>Curriculum</h1><p class="dim" style="margin-top:8px">${MODS.length} modules, ${QS.length} problems, in study order. Highlighted modules are in your reviews, and each bar fills as you master it.</p></div><button class="p" data-a="start">${n?`Review ${pl(n,'problem')}`:'Review'}</button></div>`;
  for(const st in STAGES){const L=MODS.filter(m=>m.st==st).sort((a,b)=>rank(a.sub)-rank(b.sub));
    h+=`<section class="grp"><div class="gh"><h2>Stage ${st}: ${STAGES[st]}</h2><small>${pl(L.length,'module')}, about ${hrs(L)} hours</small></div>`+L.map(m=>row(m,`${SUBS[m.sub][0]}, ${m.h} hours`)).join('')+'</section>'}
  const left=MODS.filter(m=>!S.mods[m.id]?.done);
  h+=`</div><div class="alt"><div class="w sec two"><div><h2>Pace</h2><label for="hpw" style="margin-top:14px">Hours a week: <span id="hv"></span></label><input type="range" id="hpw" min="2" max="30" value="${S.set.hpw}"><p id="fin" style="margin-bottom:12px"></p><div id="pb"></div><small class="dim">Module hours are my rough estimates for reading plus exercises. Daily review comes on top, at about 10 to 15 minutes.</small></div>
  <div><h2>How to work through it</h2><ul style="margin-top:12px"><li>Run two modules at once: one for reading (philosophy, history) and one for problems (math, science, economics). They tire you differently.</li><li>Go down the table a stage at a time, and check “read first” inside each module. Physics and economics lean on the calculus column.</li><li>The AI column builds micrograd in Idyll from scratch, then moves to IdyllTorch tensors. It needs Calculus I first, then linear algebra and probability as it goes.</li><li>Start a module to add its problems to your reviews. Review a little every day, even when you read nothing.</li><li>Art is practice: each module's task is the real work, and its quizzes only keep the ideas fresh. Run one drawing module and one 3D module (Blender, then Mira) side by side, and warm up with lines and boxes every session.</li><li>Read <em>Naming and Necessity</em> after Logic, Kant and Frege to Quine. Metaphysics after Kripke then brings you back to Thomasson.</li></ul></div></div></div>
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
  v.innerHTML=`<div class="ban" style="${col(m.sub)}"><div class="w"><div><a class="k" href="#s-${m.sub}">${SUBS[m.sub][0]}, stage ${m.st}</a><h1>${m.t}</h1><p>${m.sum}</p><div class="row">${m.secs?secBtns(m):on?`<button class="p" data-a="start" data-m="${id}">Practise ${m.qs.length} problems</button><button data-a="off" data-m="${id}">Take out of reviews</button>`:`<button class="p" data-a="on" data-m="${id}">Start this module</button>`}<button data-a="done" data-m="${id}" aria-pressed="${!!d}">${d?'Finished ✓':'Mark finished'}</button></div></div></div></div>
  <div class="w sec two"><div><h2>Key ideas</h2><ul style="margin-top:12px">${m.ideas.map(x=>`<li>${x}</li>`).join('')}</ul><h2 style="margin-top:28px">Do this</h2><p style="margin-top:10px">${m.task}</p></div>
  <div><h2>Read</h2>${m.read.map((r,k)=>`<label class="rd"><input type="checkbox" id="rd${k}" data-r="${E(rkey(r))}" ${rd[rkey(r)]?'checked':''}><span><b>${r[1]?`<a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a>`:r[0]}</b>${r[2]?`<small>${r[2]}</small>`:''}</span></label>`).join('')}
  <p class="dim" style="margin-top:16px">Stage ${m.st}, about ${m.h} hours. ${m.pre.length?'Read first: '+m.pre.map(p=>`<a href="#m-${p}">${MI[p].t}</a>`).join(', ')+'.':'No prerequisites.'}${nx?` Next in ${SUBS[m.sub][0].toLowerCase()}: <a href="#m-${nx.id}">${nx.t}</a>.`:''}</p></div></div>
  ${m.secs?sections(m):''}
  <div class="w"><h2>Concepts tested</h2><p style="margin:10px 0">${[...new Set(m.qs.flatMap(q=>q.tags))].join(', ')}.</p></div>`;
  v.querySelectorAll('[data-r]').forEach(x=>x.onchange=()=>setMod(id,{rd:{...S.mods[id]?.rd,[x.dataset.r]:x.checked}}))}

// The buttons in a sectioned course's banner: the next quiz to take, and reviews of what has been taken.
function secBtns(m){const nx=m.secs.find(c=>!secOf(S,m,c)?.p),n=inScope(S,{m:m.id}).length,on=isOn(S,m.id);
  return(nx?`<button class="p" data-a="quiz" data-m="${m.id}" data-c="${E(nx.id)}">${secOf(S,m,nx)?'Retake':'Take'} the ${nx.id} quiz</button>`:finalOpen(S,m)&&!exOf(S,m).p?`<button class="p" data-a="final" data-m="${m.id}">Take the final exam</button>`:'')+
    (n?`<button data-a="start" data-m="${m.id}">Practise ${pl(n,'problem')}</button>`:'')+(on?`<button data-a="off" data-m="${m.id}">Take out of reviews</button>`:n?`<button data-a="on" data-m="${m.id}">Put back in reviews</button>`:'')}
const score=(x,L)=>`${Math.round(x*L)} of ${L}`;
// The chapter a section id belongs to: '2.3' -> '2', '5A' -> '5', 'D1' -> 'D', 'S8.1' -> 'S8'.
const chap=id=>id.includes('.')?id.split('.')[0]:(id.match(/^\d+/)||id.match(/^[A-Za-z]+/)||[id])[0];
function sections(m){const P=passedSecs(S,m).length,e=exOf(S,m),cv=refCover(S,m),ch=m.chs||{};let last=null;
  let h=`<div class="w sec"><div class="gh" style="position:static"><h2>Sections</h2><small>${P} of ${m.secs.length} passed. Each quiz has 5 to 10 problems, and the pass mark is ${Math.round(PASS*100)}%.</small></div><div class="grp" style="${col(m.sub)}">`;
  for(const c of m.secs){const k=chap(c.id),r=secOf(S,m,c),L=quizList(S,m,c).length;
    if(ch[k]&&k!==last){h+=`<h3 style="margin:14px 4px 2px">${k}. ${ch[k]}</h3>`;last=k}
    h+=`<div class="li sx ${r?.p?'on':''}"><span><strong>${secName(m,c)}</strong><small>${pl(L,'problem')}${r?`, best ${score(r.b,L)}${r.p?'':`, last ${score(r.l,L)}`}`:''}</small></span><span class="row" style="gap:8px">${r?.p?'<span class="pc d">Passed ✓</span>':''}<button data-a="quiz" data-m="${m.id}" data-c="${E(c.id)}" ${r?.p?'':'class="p"'}>${r?'Retake':'Take quiz'}</button></span></div>`}
  h+='</div><div class="two" style="margin-top:8px">';
  h+=`<div class="li" style="${col(m.sub)};display:block"><h3>Refresher quizzes</h3><p style="margin:8px 0 12px">${REF_LEN} problems from sections you have passed. Each one starts with the skills that have gone longest without a refresher, the final's skills first, so together they go over everything the final needs.</p>${P?`<p class="dim" style="margin-bottom:12px">So far they have covered ${cv.done} of the ${cv.of} final-exam skills from your passed sections (${cv.all} in all).</p><div class="row"><button data-a="ref" data-m="${m.id}" ${refDue(S,m)?'class="p"':''}>${refDue(S,m)?'Take the refresher that is due':'Take a refresher'}</button></div>`:'<p class="dim">They start once you pass a section.</p>'}</div>`;
  h+=`<div class="li" style="${col(m.sub)};display:block"><h3>Final exam</h3><p style="margin:8px 0 12px">${pl(finLen(m),'problem')}${m.fresh?', none of them from the quizzes: the same ideas, with new numbers or a new shape':''}. Passing it marks ${m.t} finished.</p>${e.n?`<p class="dim" style="margin-bottom:12px">Best ${score(e.b,finLen(m))}${e.p?', passed ✓':`, last ${score(e.l,finLen(m))}`}.</p>`:''}${finalOpen(S,m)?`<div class="row"><button data-a="final" data-m="${m.id}" ${e.p?'':'class="p"'}>${e.n?'Retake the final':'Take the final exam'}</button></div>`:`<p class="dim">It opens when every section is passed (${P} of ${m.secs.length} so far).</p>`}</div>`;
  return h+'</div></div>'}

// Keys are kept with the session as JSON, which has no Infinity: write it as text, which answers.js reads.
const safe=k=>k.n!=null&&typeof k.n==='number'&&!isFinite(k.n)?{...k,n:k.n>0?'inf':'-inf'}:k;
function make(p){const q=p.q,o={id:q.id,why:p.why,x:p.x};
  if(q.gen){const r=q.gen();o.q=r.q;o.ex=r.ex;o.key=safe(typeof r.a==='object'?r.a:{n:r.a,tol:r.tol})}
  else if(q.key){o.q=q.q;o.ex=q.ex;o.key=safe(q.key)}else if(q.proof){o.q=q.q;o.ex=q.ex;o.st=q.proof.map(()=>null);o.vals=q.proof.map(()=>'')}
  else{o.q=q.q;o.ex=q.ex;o.ord=[0,1,2,3].sort(()=>Math.random()-.5)}return o}
const label=(k,m,c)=>k==='quiz'?`Section ${c} quiz`:k==='ref'?`${m.t} refresher`:`${m.t} final exam`;
function review(){if(!ses)ses=newSession({},S.set.len);
  if(!cur){const p=ses.list?ses.i<ses.len&&{q:QI[ses.list[ses.i]],why:label(ses.kind,MI[ses.m],ses.sec)+`, problem ${ses.i+1} of ${ses.len}`}:next(S,ses);if(!p)return finish();cur=make(p);keep()}draw()}
function draw(){const q=QI[cur.id],m=MI[q.m],A=cur.done;
  let h=`<div class="w" style="${col(q.sub)}"><div class="q"><div class="pg"><div style="width:${ses.i/ses.len*100}%"></div></div><div class="why">${cap(cur.why)}</div><p class="dim" style="font-size:15px;margin-bottom:6px">${SUBS[q.sub][0]}: ${m.t}</p><p class="qt" tabindex="-1">${cur.q}</p>`;
  if(cur.key)h+=`<form class="row"><label for="num" style="flex:1 1 100%">Your answer</label><input type="text" id="num" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${E(cur.val||'')}" ${A?'disabled':''} style="flex:1 1 200px">${A?'':'<button class="p">Check</button>'}<span id="rd" class="rdas" style="flex:1 1 100%" aria-live="polite"></span>${A?'':`<small id="ne" class="dim" style="flex:1 1 100%">${MATH.hint(cur.key)}</small>`}</form>`;
  else if(cur.st)h+=proofHtml(q,A);
  else h+=cur.ord.map(k=>`<button class="op ${A?(k===0?'y':k===cur.pick?'n':''):''}" data-k="${k}" ${A?'disabled':''}><span>${q.opts[k]}</span>${A&&k===0?'<em>Correct</em>':A&&k===cur.pick?'<em>Your answer</em>':''}</button>`).join('');
  if(!A){if(!(cur.st&&cur.text!=null))h+=`<button data-k="-1" style="background:none;padding-left:4px;font-weight:500;text-decoration:underline">I don't know</button>`}
  else{h+=`<div class="fb" role="status"><h3 style="margin-bottom:8px">${cur.ok?'Right':cur.key?`The answer is ${MATH.answer(cur.key)}`:cur.st?'Not every step was there':'Not this time'}</h3><p>${cur.ex}</p>`;
    h+=ses.kind==='final'?`</div><div class="row act"><button class="p" data-g="${cur.ok?2:0}">Next</button></div>`:cur.ok?`</div><div class="row act"><button data-g="1">I was unsure</button><button class="p" data-g="2">I knew it</button></div>`
     :`<p class="dim">More on ${q.tags.join(', ')} coming up.${cur.moved?` ${pl(cur.moved,'related problem')} moved forward in your schedule.`:''} <a href="#m-${m.id}">Reread the module</a></p></div><div class="row act"><button class="p" data-g="0">Next</button></div>`}
  v.innerHTML=h+'</div></div>';
  v.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>answer(+b.dataset.k===0,+b.dataset.k));
  v.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>adv(+b.dataset.g));
  const f=cur.key&&v.querySelector('form');if(f){const pv=()=>{const r=MATH.read(cur.key,$('#num').value);$('#rd').innerHTML=!r||r[0]==='!'?'':'Read as: '+r};pv();
    if(!A){$('#num').oninput=e=>{cur.val=e.target.value;pv();$('#ne').textContent=MATH.hint(cur.key)};f.onsubmit=e=>{e.preventDefault();const r=MATH.check(cur.key,$('#num').value);
      if(r.err){$('#ne').textContent=r.err;return}answer(r.ok)}}}
  if(cur.st)proofWire(q,A);
  if(A)v.querySelector('.act .p').focus({preventScroll:true});else if(ses.i)v.querySelector('.qt').focus({preventScroll:true})}
// A proof: written in full first, then held against the model proof one step at a time. A step with a key
// value is typed and checked; the others are marked as in the proof or missing. Right only if every step is there.
function proofHtml(q,A){const W=cur.text==null&&!A;
  if(W)return`<p class="dim" style="margin-bottom:10px">Write the whole proof, every step. Then you will compare it with the model proof one step at a time.</p><label for="pf">Your proof</label><textarea id="pf" rows="9" spellcheck="false">${E(cur.draft||'')}</textarea><div class="row" style="margin:12px 0"><button class="p" id="pfc">Compare with the steps</button><span id="pfe" class="dim"></span></div>`;
  let h=cur.text?`<details class="yp" open><summary>Your proof</summary><div>${E(cur.text)}</div></details>`:'';
  h+=`<p style="margin:14px 0 8px">${A?'The model proof:':'Go through the model proof. Type the values asked for, and say for each other step whether your proof has it (or an equivalent).'}</p><ol class="stp">`;
  q.proof.forEach((p,j)=>{const t=Array.isArray(p)?p[0]:p,ck=Array.isArray(p),r=cur.st[j];
    h+=`<li class="${r===true?'ok':r===false?'no':''}">`;
    if(ck&&r===null&&!A)h+=`<form class="row" data-j="${j}"><label for="sv${j}" style="flex:1 1 100%;font-weight:500">${p[2]}</label><input type="text" id="sv${j}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${E(cur.vals[j])}" style="flex:1 1 160px"><button>Check</button><small class="dim" style="flex:1 1 100%" id="se${j}">${MATH.hint(p[1])}</small></form>`;
    else h+=`<span>${t}</span>${ck&&r!==null?`<small>${r?'You had this.':`Not matched: you had ${E(cur.vals[j]||'nothing')}, the step needs ${MATH.answer(p[1])}.`}</small>`:''}${!ck&&r===null&&!A?`<span class="row" style="margin-top:8px"><button data-s="${j}" data-v="1">In my proof</button><button data-s="${j}" data-v="0">Missing</button></span>`:!ck&&r!==null?`<small>${r?'In your proof.':'Missing from your proof.'}</small>`:''}`;
    h+='</li>'});return h+'</ol>'}
function proofWire(q,A){if(A)return;const t=$('#pf');
  if(t){t.oninput=()=>cur.draft=t.value;$('#pfc').onclick=()=>{if(t.value.trim().length<20){$('#pfe').textContent='Write the proof out first.';return}cur.text=t.value;keep();draw()};return}
  const fin=()=>{if(cur.st.every(x=>x!==null))answer(cur.st.every(x=>x));else{keep();draw()}};
  v.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{cur.st[+b.dataset.s]=b.dataset.v==='1';fin()});
  v.querySelectorAll('form[data-j]').forEach(f=>{const j=+f.dataset.j,i=f.querySelector('input');i.oninput=()=>cur.vals[j]=i.value;
    f.onsubmit=e=>{e.preventDefault();const r=MATH.check(q.proof[j][1],i.value);if(r.err){f.querySelector('small').textContent=r.err;return}cur.st[j]=r.ok;fin()}})}
function answer(ok,k){if(cur.done)return;cur.done=1;cur.ok=ok;cur.pick=k;if(cur.st)cur.st=cur.st.map(x=>x===null?false:x);
  if(!ok&&ses.kind!=='final'){cur.moved=record(S,ses,QI[cur.id],0,cur.x);save()}keep();draw();v.querySelector('.fb').scrollIntoView({block:'nearest'})}
function adv(g){const q=QI[cur.id];if(ses.kind==='final'){ses.i++;ses.log.push({id:q.id,g});if(g)ses.right++;weaken(S,q.tags,g);save()}
  else if(g){record(S,ses,q,g,cur.x);save()}cur=null;host.top();review()}
host.keys.addEventListener('keydown',e=>{if(where()!=='review'||!cur||e.metaKey||e.ctrlKey||e.target.matches('input,select,textarea'))return;
  if(!cur.done&&cur.ord&&'1234'.includes(e.key))v.querySelectorAll('.op')[e.key-1].click();else if(cur.done&&cur.ok&&(e.key==='1'||e.key==='2'))adv(+e.key)});
// The end of a section quiz, refresher or final: the score, what it means, and where to go next.
function done(){const L=ses.log,m=MI[ses.m],sc=ses.right/Math.max(1,L.length),c=ses.sec&&m.secs.find(x=>x.id===ses.sec);
  quizDone(S,m,ses.kind,ses.sec,sc,L.map(l=>l.id));save();
  const miss={};L.filter(l=>!l.g).forEach(l=>QI[l.id].tags.forEach(t=>miss[t]=(miss[t]||0)+1));const t=Object.keys(miss).slice(0,6),pass=sc>=PASS-1e-9,need=Math.ceil(PASS*L.length-1e-9);
  const nx=m.secs.find(x=>!secOf(S,m,x)?.p),cv=refCover(S,m),e=exOf(S,m);let head,line,btn='';
  if(ses.kind==='quiz'){head=`${secName(m,c)}: ${ses.right} of ${L.length} right`;line=pass?`Passed. Its problems now come back in your daily reviews.`:`The pass mark is ${need} of ${L.length}. Its problems still come back in your reviews, and you can retake the quiz whenever you like.`;
    btn=(pass&&nx?`<button class="p" data-a="quiz" data-m="${m.id}" data-c="${E(nx.id)}">Next: ${secName(m,nx)}</button>`:pass&&finalOpen(S,m)&&!e.p?`<button class="p" data-a="final" data-m="${m.id}">Take the final exam</button>`:'')+`<button ${pass?'':'class="p"'} data-a="quiz" data-m="${m.id}" data-c="${E(c.id)}">Retake this quiz</button>`}
  else if(ses.kind==='ref'){head=`Refresher: ${ses.right} of ${L.length} right`;line=`Refreshers have now covered ${cv.done} of the ${cv.of} final-exam skills from your passed sections.`}
  else{head=`Final exam: ${ses.right} of ${L.length} right`;line=pass?`Passed, with ${Math.round(sc*100)}%. ${m.t} is marked finished.`:`The pass mark is ${need} of ${L.length}. Generated problems get new numbers each time, so you can retake it when you are ready.`;
    if(!pass)btn=`<button class="p" data-a="final" data-m="${m.id}">Retake the final</button>`}
  v.innerHTML=`<div class="w sec" style="max-width:800px;${col(m.sub)}"><h1>${head}</h1><p style="margin:14px 0">${line}${t.length?` You missed problems on ${t.join(', ')}, and they are marked as weak spots.`:''}</p><div class="row" style="margin-bottom:34px">${btn}<a class="b" href="#m-${m.id}">Back to ${m.t}</a></div></div>`;ses=null;cur=null;keep()}
function finish(){if(ses.list)return done();const L=ses.log,miss={};L.filter(l=>!l.g).forEach(l=>QI[l.id].tags.forEach(t=>miss[t]=(miss[t]||0)+1));const t=Object.entries(miss).sort((a,b)=>b[1]-a[1]).slice(0,6);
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
  if(a==='start')start(m?{m}:t?{t}:s?{s}:{});else if(a==='quiz'||a==='ref'||a==='final')quiz(a,m,b.dataset.c);else{setMod(m,a==='done'?{done:!S.mods[m]?.done}:{on:a==='on'});module(m)}});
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
