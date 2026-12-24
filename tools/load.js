// Loads engine.js and the banks into one context, as the page does, for tests and tools.
const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=function load(dir,extra='',courses=[]){
  // The page's own scripts, in the order index.html loads them (app.js is the page, not data).
  // extra files (course files being written) are loaded just before the banks.
  const tags=[...fs.readFileSync(path.join(dir,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>f!=='app.js');
  const at=tags.findIndex(f=>f.startsWith('bank-')),files=[...tags.slice(0,at),...courses.filter(f=>!tags.includes(f)),...tags.slice(at)].filter(f=>fs.existsSync(path.join(dir,f)));
  const src=files.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n;\n')+'\n;ready();\n'+extra+
    '\n;({MODS,QS,QI,MI,MATH,merge,norm,blank,rkey,grade,mastery,quizList,refList,refCover,refDue,quizDone,finalList,finLen,passedSecs,finalOpen,active,isOn,PASS,REF_LEN,LEGACY_Q:typeof LEGACY_Q==\'object\'?LEGACY_Q:{},typeof_LEGACY:typeof LEGACY_Q})';
  return vm.runInNewContext(src,{Math,Date,JSON,console,Object,Array,String,Set});
}
