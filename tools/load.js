// Loads engine.js and the banks into one context, as the page does, for tests and tools.
const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=function load(dir,extra=''){
  const files=['legacy-ids.js','engine.js','bank-philosophy.js','bank-math.js','bank-science.js','bank-social.js','bank-ai.js'].filter(f=>fs.existsSync(path.join(dir,f)));
  const src=files.map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n;\n')+'\n;ready();\n'+extra+
    '\n;({MODS,QS,QI,MI,merge,norm,blank,rkey,grade,mastery,typeof_LEGACY:typeof LEGACY_Q})';
  return vm.runInNewContext(src,{Math,Date,JSON,console,Object,Array,String,Set});
}
