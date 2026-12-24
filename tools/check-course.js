// Checks course files while they are being written, before index.html loads them:
//   node tools/check-course.js web/course-li1.js [web/course-li2.js ...] [--before ids.json]
// Loads the page's scripts plus these files, runs the course checks on each module they define, and,
// with --before (a JSON map of module id -> problem ids, from tools/ids.js --json), checks that every
// problem that had an id before still has it, so progress on it is kept.
const path=require('path'),fs=require('fs'),W=path.join(__dirname,'..','web');
const args=process.argv.slice(2),bi=args.indexOf('--before'),before=bi>=0?JSON.parse(fs.readFileSync(args.splice(bi,2)[1],'utf8')):null;
const files=args.map(f=>path.basename(f));
const c=require('./load.js')(W,'',files);
const ids=files.flatMap(f=>[...fs.readFileSync(path.join(W,f),'utf8').matchAll(/course\('([^']+)'/g)].map(m=>m[1]));
let bad=0;
for(const id of ids){const M=c.MI[id];
  try{if(!M)throw Error('no module has the id '+id);if(!M.secs)throw Error(id+' has no sections');
    require('./courses.js').check(c,M,console.log);
    if(before&&before[id]){const now=new Set([...M.qs,...M.fin].map(q=>q.id)),gone=before[id].filter(x=>!now.has(x));
      if(gone.length)throw Error(`${id}: ${gone.length} problems lost their ids, so their progress would be lost: ${gone.join(', ')}`)}
    console.log(`ok: ${id}, ${M.secs.length} sections, ${M.qs.length} quiz problems, final of ${c.finLen(M)}`)}
  catch(e){bad++;console.log('PROBLEM:',e.message)}}
process.exitCode=bad?1:0;
