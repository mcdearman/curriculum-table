// The checks for a course split into sections, used by tools/test.js and tools/check-course.js.
// check(c, M, log) throws an AssertionError naming the first problem it finds.
const assert=require('assert');
const J=x=>JSON.parse(JSON.stringify(x));
exports.check=function(c,M,log=()=>{}){
const strip=t=>String(t).replace(/<[^>]+>/g,'').replace(/[−-]?\d+(\.\d+)?/g,'#').replace(/\s+/g,' ').trim();
const sample=q=>q.gen?Array.from({length:40},()=>strip(q.gen().q)):[strip(q.q)];
const keyOf=r=>typeof r.a==='object'?r.a:{n:r.a,tol:r.tol};
const selfOk=(k,what)=>{const r=c.MATH.check(k,c.MATH.typed(k));assert.ok(r.ok,what+': its answer key fails its own check '+JSON.stringify(k)+' '+(r.err||''))};
  assert.ok(M.qs.every(q=>q.sec),M.id+': every quiz problem belongs to a section');
  assert.strictEqual(new Set(M.secs.map(x=>x.id)).size,M.secs.length,M.id+' has two sections with one id');
  for(const sc of M.secs){
    if(M.fresh)assert.ok(sc.qs.filter(q=>q.opts).length*3<=sc.qs.length+1e-9,`${M.id} ${sc.id}: at most a third of a quiz may be multiple choice`);
    assert.ok(sc.qs.length>=5&&sc.qs.length<=10,`${M.id} ${sc.id} has ${sc.qs.length} problems; a quiz needs 5 to 10`)}
  const fixed=[...M.qs,...M.fin];
  for(const q of fixed){const w=M.id+' '+(q.sec||'final')+' '+(q.q||q.title).slice(0,50);
    if(M.fresh&&!['econ','ai'].includes(M.sub))assert.ok(!q.opts,w+': maths, physics and chemistry problems are typed, not multiple choice');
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
  assert.strictEqual(cv.of,cv.all);log(`${M.id}: refreshers covered all ${cv.of} final skills in ${k} refreshers of ${c.REF_LEN} problems`);
  c.quizDone(S,M,'final',null,.9,c.finalList(S,M),t+=1);assert.ok(S.exams[M.id].p&&S.mods[M.id].done,'passing the final marks the course finished');
  // section and exam progress merges, and a save from before sections still loads
  const other=c.merge(c.blank(),{...J(S),secs:{[M.id+':'+M.secs[0].id]:{n:9,l:.2,b:1,p:true,t:t+5}}});
  assert.strictEqual(c.merge(J(S),other).secs[M.id+':'+M.secs[0].id].n,9,'newer section results win a merge');
  const pre={v:1,ids:2,r:0,items:{},weak:{},mods:{},set:{len:20,nw:12,hpw:8,t:0}};
  assert.ok(c.merge(pre,J(S)).secs&&c.merge(J(S),pre).exams,'saves without sections merge');
  if(M.fresh)assert.strictEqual(M.finPick,0,M.id+': a maths course\'s final draws no problems from the quizzes');
  assert.ok(c.finLen(M)>=10,M.id+': the final has only '+c.finLen(M)+' problems');
};
