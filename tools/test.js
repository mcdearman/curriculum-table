// Checks that progress survives updates: old position-based saves migrate, and removing
// or reordering problems and readings keeps progress on the ones that remain.
// Run: node tools/test.js
const fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert'),load=require('./load.js');
const J=x=>JSON.parse(JSON.stringify(x)),W=path.join(__dirname,'..','web'),c=load(W);
// ids are unique and stable
assert.strictEqual(new Set(c.QS.map(q=>q.id)).size,c.QS.length,'duplicate problem ids');
assert.ok(c.QS.every(q=>!q.id.includes('~')),'two problems in one module share their text: give one an explicit id');
for(const m of c.MODS)assert.strictEqual(new Set(m.read.map(c.rkey)).size,m.read.length,'two readings share a title in '+m.id);
assert.strictEqual(c.typeof_LEGACY,'object');
// every prerequisite names a module that exists
for(const m of c.MODS)for(const p of m.pre)assert.ok(c.MI[p],m.id+' needs '+p+', which does not exist');
// every legacy id points at a problem that exists, unless it was removed on purpose
// 1. an old (version 1) save migrates
const m=c.MODS.find(x=>x.read.length>=2&&x.q.length>=3);
const it={s:5,n:2,x:0,f:1,l:2,d:9,u:3};
const old={v:1,r:0,items:{[m.id+'-0']:it,[m.id+'-2']:{...it,s:9}},weak:{},mods:{[m.id]:{on:true,rd:{0:true,1:false},t:4}},set:{len:20,nw:12,hpw:8,t:0}};
let S=c.merge(c.blank(),old);
assert.strictEqual(S.ids,2);
assert.deepStrictEqual(J(S.items[m.qs[0].id]),it);assert.strictEqual(S.items[m.qs[2].id].s,9);
assert.strictEqual(S.mods[m.id].rd[c.rkey(m.read[0])],true);assert.strictEqual(S.mods[m.id].rd[c.rkey(m.read[1])],false);
// merging an old save into a new one twice changes nothing
assert.deepStrictEqual(J(c.merge(S,old)),J(S));
// 2. an update removes the first reading and the first problem and reorders the rest
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ct-'));
for(const f of fs.readdirSync(W))fs.copyFileSync(path.join(W,f),path.join(tmp,f));
const c2=load(tmp,`;{const M=MI['${m.id}'];M.read.shift();M.read.reverse();QS.splice(QS.indexOf(M.qs[0]),1);delete QI[M.qs[0].id];M.qs.shift();M.qs.reverse()}`);
const M2=c2.MI[m.id],S2=c2.merge(c2.blank(),JSON.parse(JSON.stringify(S)));
const q2=M2.qs.find(q=>q.id===m.qs[2].id);assert.ok(q2);assert.strictEqual(S2.items[q2.id].s,9,'problem progress kept after removal and reordering');
const r1=M2.read.find(r=>c2.rkey(r)===c.rkey(m.read[1]));assert.ok(r1);
assert.ok(c2.rkey(m.read[0]) in S2.mods[m.id].rd,'mark on the removed reading stays dormant');
assert.ok(c2.mastery(S2,M2)>0);
// 3. courses split into sections: quiz sizes, answer keys, the final, refreshers and their progress
const strip=t=>String(t).replace(/<[^>]+>/g,'').replace(/[−-]?\d+(\.\d+)?/g,'#').replace(/\s+/g,' ').trim();
const sample=q=>q.gen?Array.from({length:40},()=>strip(q.gen().q)):[strip(q.q)];
const keyOf=r=>typeof r.a==='object'?r.a:{n:r.a,tol:r.tol};
const selfOk=(k,what)=>{const r=c.MATH.check(k,c.MATH.typed(k));assert.ok(r.ok,what+': its answer key fails its own check '+JSON.stringify(k)+' '+(r.err||''))};
let secN=0,finN=0;
for(const M of c.MODS.filter(x=>x.secs)){
  assert.strictEqual(new Set(M.secs.map(x=>x.id)).size,M.secs.length,M.id+' has two sections with one id');
  for(const sc of M.secs){const L=c.quizList(c.blank(),M,sc);secN++;
    assert.ok(sc.qs.length>=5&&sc.qs.length<=10,`${M.id} ${sc.id} has ${sc.qs.length} problems; a quiz needs 5 to 10`)}
  const fixed=[...M.qs,...M.fin];finN+=M.fin.length;
  for(const q of fixed){const w=M.id+' '+(q.sec||'final')+' '+(q.q||q.title).slice(0,50);
    if(M.fresh)assert.ok(!q.opts,w+': maths problems are typed, not multiple choice');
    if(q.key)selfOk(q.key,w);
    if(q.proof){assert.ok(q.proof.length>=3,w+': a proof needs its steps');q.proof.filter(Array.isArray).forEach(p=>selfOk(p[1],w+' (proof step)'))}
    if(q.gen)for(let i=0;i<150;i++){const r=q.gen();assert.ok(r.q&&r.ex,w+': no question or explanation');selfOk(keyOf(r),w+': '+strip(r.q).slice(0,60))}}
  // every skill on the final is taught in some section quiz, so refreshers can reach it
  const taught=new Set(M.qs.flatMap(q=>q.tags));
  for(const q of M.fin)for(const t of q.tags)assert.ok(taught.has(t),`${M.id} final tests "${t}", which no section quiz has`);
  // in maths-heavy courses the final repeats no quiz problem, not even its wording with other numbers
  if(M.fresh){const seen=new Set(M.qs.flatMap(sample));
    for(const q of M.fin)for(const t of sample(q))assert.ok(!seen.has(t),`${M.id} final repeats a quiz problem: ${t.slice(0,80)}`)}
  // a walk through the course: quizzes, refreshers, the final
  let S=c.blank(),t=100;const n0=c.active(S).length;
  c.quizDone(S,M,'quiz',M.secs[0].id,.5,c.quizList(S,M,M.secs[0]),t);
  assert.ok(!S.secs[M.id+':'+M.secs[0].id].p,'a half-right quiz does not pass');assert.ok(S.mods[M.id].on,'taking a quiz puts the course in reviews');
  assert.ok(c.active(S).some(q=>q.sec===M.secs[0].id)&&!c.active(S).some(q=>q.sec===M.secs[1].id),'only taken sections come into reviews');
  for(const sc of M.secs)c.quizDone(S,M,'quiz',sc.id,1,c.quizList(S,M,sc),t+=.01);
  assert.strictEqual(c.passedSecs(S,M).length,M.secs.length);assert.ok(c.finalOpen(S,M),'the final opens when every section is passed');
  assert.ok(c.refDue(S,M),'a refresher is due');
  let k=0;for(;k<200&&c.refCover(S,M).done<c.refCover(S,M).of;k++)c.quizDone(S,M,'ref',null,1,c.refList(S,M,t+=1),t);
  const cv=c.refCover(S,M);assert.strictEqual(cv.done,cv.of,'refreshers come round to every skill on the final');
  assert.strictEqual(cv.of,cv.all);console.log(`${M.id}: refreshers covered all ${cv.of} final skills in ${k} refreshers of ${c.REF_LEN} problems`);
  c.quizDone(S,M,'final',null,.9,M.fin.map(q=>q.id),t+=1);assert.ok(S.exams[M.id].p&&S.mods[M.id].done,'passing the final marks the course finished');
  // section and exam progress merges, and a save from before sections still loads
  const other=c.merge(c.blank(),{...J(S),secs:{[M.id+':'+M.secs[0].id]:{n:9,l:.2,b:1,p:true,t:t+5}}});
  assert.strictEqual(c.merge(J(S),other).secs[M.id+':'+M.secs[0].id].n,9,'newer section results win a merge');
  const pre={v:1,ids:2,r:0,items:{},weak:{},mods:{},set:{len:20,nw:12,hpw:8,t:0}};
  assert.ok(c.merge(pre,J(S)).secs&&c.merge(J(S),pre).exams,'saves without sections merge');}
console.log('ok:',c.QS.length,'problems,',secN,'section quizzes,',finN,'final exam problems,',c.MODS.reduce((a,m)=>a+m.read.length,0),'readings; migration and update checks pass');
