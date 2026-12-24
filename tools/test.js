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
const LQ=c.LEGACY_Q;
for(const k in LQ)assert.ok(c.QI[LQ[k]],`a problem from version 1 (${k}, now ${LQ[k]}) no longer exists, so its progress would be lost`);
// 1. an old (version 1) save migrates
const m=c.MODS.find(x=>x.read.length>=2&&LQ[x.id+'-0']&&LQ[x.id+'-2']);
const it={s:5,n:2,x:0,f:1,l:2,d:9,u:3};
const old={v:1,r:0,items:{[m.id+'-0']:it,[m.id+'-2']:{...it,s:9}},weak:{},mods:{[m.id]:{on:true,rd:{0:true,1:false},t:4}},set:{len:20,nw:12,hpw:8,t:0}};
let S=c.merge(c.blank(),old);
assert.strictEqual(S.ids,2);
assert.deepStrictEqual(J(S.items[LQ[m.id+'-0']]),it);assert.strictEqual(S.items[LQ[m.id+'-2']].s,9);
assert.strictEqual(S.mods[m.id].rd[c.rkey(m.read[0])],true);assert.strictEqual(S.mods[m.id].rd[c.rkey(m.read[1])],false);
// merging an old save into a new one twice changes nothing
assert.deepStrictEqual(J(c.merge(S,old)),J(S));
// 2. an update removes the first reading and the first problem and reorders the rest
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ct-'));
for(const f of fs.readdirSync(W))fs.copyFileSync(path.join(W,f),path.join(tmp,f));
const c2=load(tmp,`;{const M=MI['${m.id}'];M.read.shift();M.read.reverse();QS.splice(QS.indexOf(M.qs[0]),1);delete QI[M.qs[0].id];M.qs.shift();M.qs.reverse()}`);
const M2=c2.MI[m.id],S2=c2.merge(c2.blank(),JSON.parse(JSON.stringify(S)));
const q2=M2.qs.find(q=>q.id===LQ[m.id+'-2']);assert.ok(q2);assert.strictEqual(S2.items[q2.id].s,9,'problem progress kept after removal and reordering');
const r1=M2.read.find(r=>c2.rkey(r)===c.rkey(m.read[1]));assert.ok(r1);
assert.ok(c2.rkey(m.read[0]) in S2.mods[m.id].rd,'mark on the removed reading stays dormant');
assert.ok(c2.mastery(S2,M2)>0);
// 3. courses split into sections: quiz sizes, answer keys, the final, refreshers and their progress (tools/courses.js)
let secN=0,finN=0;
for(const M of c.MODS.filter(x=>x.secs)){require('./courses.js').check(c,M,console.log);secN+=M.secs.length;finN+=c.finLen(M)}
console.log('ok:',c.QS.length,'problems,',secN,'section quizzes,',finN,'final exam problems,',c.MODS.reduce((a,m)=>a+m.read.length,0),'readings; migration and update checks pass');
