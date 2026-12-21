// Scheduler. All times are in days. State is plain JSON so it can be merged across devices.
const SUBS={phil:['Philosophy','Phil'],math:['Mathematics','Math'],phys:['Physics','Phys'],chem:['Chemistry','Chem'],hist:['History','Hist'],econ:['Economics','Econ'],ai:['Artificial intelligence','AI']};
const STAGES={1:'Foundations',2:'Core',3:'Depth',4:'Synthesis'};
const MODS=[],QS=[],QI={},MI={};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// Progress is keyed by stable ids, never by position, so adding, removing or reordering
// problems and readings in an update keeps the progress on everything that is still there.
// A problem's id comes from its text (or q[7] / g[3] if given), a reading's from its title (or r[3]).
// To edit a problem's or reading's wording without losing its progress, give it its old id explicitly.
const hid=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.codePointAt(0),16777619);return(h>>>0).toString(36)};
const rkey=r=>r[3]||'r'+hid(r[0]);
function mod(m){MODS.push(m);MI[m.id]=m;m.qs=[];
  m.q.forEach(q=>add(m,q[7]||m.id+'-'+hid(q[1]),q[0],{q:q[1],opts:q.slice(2,6),ex:q[6]}));
  (m.g||[]).forEach(g=>add(m,g[3]||m.id+'-g'+hid(g[1]),g[0],{title:g[1],gen:g[2]}))}
function add(m,id,tags,o){while(QI[id])id+='~';const x={id,m:m.id,sub:m.sub,tags:tags.split(','),...o};QS.push(x);QI[id]=x;m.qs.push(x)}
const IDF={};
function ready(){const n={};QS.forEach(q=>q.tags.forEach(t=>n[t]=(n[t]||0)+1));for(const t in n)IDF[t]=Math.log(1+QS.length/n[t]);
  QS.forEach(q=>q.norm=Math.sqrt(q.tags.reduce((s,t)=>s+IDF[t]**2,0)))}
// 0..1: shared concepts weighted by rarity (cosine), plus a little for sharing a module
function sim(a,b){if(a===b)return 1;let d=0;for(const t of a.tags)if(b.tags.includes(t))d+=IDF[t]**2;
  return Math.min(1,d/(a.norm*b.norm)+(a.m===b.m?.1:0))}
const now=()=>Date.now()/864e5;
const blank=()=>({v:1,ids:2,r:0,items:{},weak:{},mods:{},set:{len:20,nw:12,hpw:8,t:0}});
const weakT=(S,t,n=now())=>{const w=S.weak[t];return w?w.v*Math.pow(.5,Math.max(0,n-w.t)/14):0};
const weakQ=(S,q,n=now())=>Math.min(1,q.tags.reduce((s,t)=>s+IDF[t]*weakT(S,t,n),0)/q.tags.reduce((s,t)=>s+IDF[t],0));
const isOn=(S,id)=>S.mods[id]?!!S.mods[id].on:id==='easy';
const active=S=>QS.filter(q=>isOn(S,q.m));
// grade: 0 missed, 1 right but unsure, 2 knew it. Returns how many related questions were pulled forward.
function grade(S,q,g,n=now()){
  const it=S.items[q.id]||{s:0,n:0,x:0,f:n},el=it.n?Math.min(1,(n-it.l)/Math.max(it.s,.01)):1;let moved=0;
  if(g===0){it.s=Math.max(.3,it.s*.25);it.x++;it.d=n+.007}
  else{const f=g===2?2.5:1.4,first=g===2?2.5:.8;
    it.s=it.n?Math.max(g===2?1:.6,it.s*(1+(f-1)*el)):first;it.s=Math.min(it.s,365)}
  it.n++;it.l=n;S.items[q.id]=it;
  for(const t of q.tags){const v=weakT(S,t,n),w=g===0?Math.min(3,v+1):g===1?Math.min(3,v*.85+.25):v*.5;
    if(w>.04)S.weak[t]={v:w,t:n};else if(S.weak[t])S.weak[t]={v:0,t:n}}
  if(g)it.d=n+it.s*(1-.6*weakQ(S,q,n));
  else for(const o of active(S)){const i=S.items[o.id];if(o===q||!i||i.d<=n)continue;const k=sim(q,o);
    if(k>.15){const d=Math.max(n+(i.d-n)*(1-.85*k),Math.min(i.d,i.l+i.s*.3));if(d<i.d-.01){i.d=d;i.u=n;moved++}}}
  it.u=n;return moved}
const counts=(S,n=now())=>{const A=active(S),d=new Date(n*864e5).setHours(0,0,0,0)/864e5;
  const newToday=Object.values(S.items).filter(i=>i.f>=d).length;
  const due=A.filter(q=>S.items[q.id]&&S.items[q.id].d<=n).length,fresh=A.filter(q=>!S.items[q.id]).length;
  return{due,fresh,neu:Math.min(fresh,Math.max(0,S.set.nw-newToday))}};
const newSession=(scope={},len=20)=>({scope,len,i:0,log:[],echo:[],right:0});
function inScope(S,sc){return sc.m?MI[sc.m].qs:sc.t?QS.filter(q=>q.tags.includes(sc.t)):sc.s?active(S).filter(q=>q.sub===sc.s):active(S)}
// Choose the next question and say why
function next(S,ses,n=now()){
  if(ses.i>=ses.len)return null;
  const asked=new Set(ses.log.map(l=>l.id)),recent=ses.log.slice(-2).map(l=>l.id);
  const e=ses.echo.findIndex(e=>e.at<=ses.i&&!recent.includes(e.id));
  if(e>=0){const[x]=ses.echo.splice(e,1);return{q:QI[x.id],why:x.why}}
  const free=ses.scope.m||ses.scope.t,c=counts(S,n);let best=null,bs=-1;
  const extra=ses.log.filter(l=>l.x).length>=ses.i*.3; // practice ahead of schedule stays under a third of a session
  for(const q of inScope(S,ses.scope)){if(asked.has(q.id))continue;
    const i=S.items[q.id],w=weakQ(S,q,n);let s,why;
    if(i&&i.d<=n){s=2+Math.min(1,(n-i.d)/Math.max(i.s,.3))+1.5*w;why=w>.25?rel(S,q,n):'Due for review'}
    else if(!i){if(!free&&c.neu<=0)continue;s=1.2+1.5*w+(free?1:0);why=w>.25?rel(S,q,n):'New question'}
    else if(w>.3&&!extra&&n-i.l>.5||free){s=.5+1.5*w;why=w>.3?rel(S,q,n):'Extra practice'}
    else continue;
    s+=Math.random()*.5;const last=ses.log.at(-1);if(last&&QI[last.id].m===q.m&&!free)s-=.4; // interleave
    if(s>bs){bs=s;best={q,why,x:!!i&&i.d>n}}}
  if(!best&&ses.echo.length){const x=ses.echo.shift();return{q:QI[x.id],why:x.why}}
  return best}
const rel=(S,q,n)=>'You have been missing '+q.tags.slice().sort((a,b)=>weakT(S,b,n)-weakT(S,a,n))[0];
// After an answer: log it and, on a miss, line up the two nearest relatives and then the same question
function record(S,ses,q,g,x){
  const moved=grade(S,q,g);ses.i++;ses.log.push({id:q.id,g,x:x?1:0});if(g)ses.right++;
  if(g===0&&ses.log.filter(l=>l.id===q.id&&!l.g).length<2){
    const seen=new Set([...ses.log.map(l=>l.id),...ses.echo.map(e=>e.id)]);
    const pool=(ses.scope.m||ses.scope.t?[...new Set([...active(S),...inScope(S,ses.scope)])]:active(S));
    const near=pool.filter(o=>!seen.has(o.id)).map(o=>[sim(q,o),o]).filter(x=>x[0]>.2).sort((a,b)=>b[0]-a[0]).slice(0,2);
    near.forEach(([k,o],j)=>{const t=q.tags.find(t=>o.tags.includes(t));ses.echo.push({id:o.id,at:ses.i+1+j*2,why:t?'Related to one you just missed: '+t:'Related to one you just missed'})});
    ses.echo.push({id:q.id,at:ses.i+5,why:'You missed this a moment ago'});ses.echo.sort((a,b)=>a.at-b.at);
    ses.len=Math.max(ses.len,Math.min(ses.i+6,ses.base||(ses.base=ses.len+8)))}
  return moved}
const mastery=(S,m)=>m.qs.reduce((a,q)=>a+(S.items[q.id]?Math.min(1,Math.log1p(S.items[q.id].s)/Math.log(31)):0),0)/m.qs.length;
// Progress saved before stable ids (ids < 2) used positions: translate it with the frozen map in legacy-ids.js.
function norm(S){if(!S||typeof S!=='object'||!S.items||S.ids>=2)return S;S=JSON.parse(JSON.stringify(S));
  const LQ=typeof LEGACY_Q==='object'?LEGACY_Q:{},LR=typeof LEGACY_R==='object'?LEGACY_R:{},it={};
  for(const k in S.items){const n=LQ[k]||k;if(!it[n]||(S.items[k].u||0)>(it[n].u||0))it[n]=S.items[k]}S.items=it;
  for(const m in S.mods||{}){const rd=S.mods[m]?.rd,L=LR[m];if(!rd)continue;const o={};for(const k in rd)o[L&&/^\d+$/.test(k)&&L[k]?L[k]:k]=rd[k];S.mods[m].rd=o}
  S.ids=2;return S}
function merge(a,b){a=norm(a);b=norm(b);if(!b||!b.items)return a;if((a.r||0)!==(b.r||0))return(a.r||0)>(b.r||0)?a:JSON.parse(JSON.stringify(b));
  const o=JSON.parse(JSON.stringify(a));
  const m=(k,f)=>{for(const i in b[k]||{})if(!o[k][i]||(b[k][i][f]||0)>(o[k][i][f]||0))o[k][i]={...b[k][i]}};
  m('items','u');m('weak','t');m('mods','t');if((b.set?.t||0)>(o.set.t||0))o.set={...b.set};return o}
function parseNum(s){s=String(s).trim().replace(/[−–]/g,'-').replace(/[,$%\s]/g,'');const f=s.match(/^(-?[\d.]+)\/([\d.]+)$/);
  const v=f?f[1]/f[2]:s===''?NaN:+s;return isFinite(v)?v:NaN}
