// Prints each module's problems and readings with their stable ids: node tools/ids.js [module-id]
const c=require('./load.js')(require('path').join(__dirname,'..','web')),only=process.argv[2];
// --json prints {module id: [problem ids]} for tools/check-course.js --before
if(only==='--json'){const o={};for(const m of c.MODS)o[m.id]=m.qs.map(q=>q.id);console.log(JSON.stringify(o));return}
for(const m of c.MODS){if(only&&m.id!==only)continue;console.log(`\n${m.id}  ${m.t}`);
  for(const r of m.read)console.log(`  reading  ${c.rkey(r)}  ${r[0]}`);
  for(const q of m.qs)console.log(`  problem  ${q.id}  ${(q.q||q.title).replace(/<[^>]+>/g,'').slice(0,70)}`)}
