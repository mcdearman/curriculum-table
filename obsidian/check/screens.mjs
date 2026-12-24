// Drives a real Obsidian (started with --remote-debugging-port=9222 on a virtual screen, see
// .github/workflows/obsidian.yml): enables the plugin, adds progress copied from the app, takes
// screenshots on desktop and in Obsidian's phone layout, and checks progress survives a reload.
// Run: node obsidian/check/screens.mjs OUT_DIR VAULT_DIR
import {chromium} from 'playwright-core';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
const [out,vault]=process.argv.slice(2),require=createRequire(import.meta.url),here=path.dirname(new URL(import.meta.url).pathname);
fs.mkdirSync(out,{recursive:true});
const fail=m=>{console.error('FAIL:',m);process.exitCode=1};
// Progress as the Android app's or the web page's "Copy my progress" gives it: a few modules started,
// some answers right and some missed, so Weak spots has something to show.
const c=require(path.join(here,'../../tools/load.js'))(path.join(here,'../../web'));
const S=c.blank(),t=Date.now()/864e5;for(const id of ['easy','logic','prf','ca1'].filter(id=>c.MI[id]))S.mods[id]={on:true,t};
S.mods.easy.done=true;let k=0;for(const id of Object.keys(S.mods))for(const q of c.MI[id].qs.slice(0,8))c.grade(S,q,(k++%3===0)?0:2,t-3+k*.05);
const copied=JSON.stringify(S),seen=Object.keys(S.items).length;console.log('sample progress:',seen,'problems');

let b;for(let i=0;i<60&&!b;i++)try{b=await chromium.connectOverCDP('http://127.0.0.1:9222')}catch{await new Promise(f=>setTimeout(f,1000))}
if(!b)throw Error('Obsidian did not open its debugging port');
const find=()=>b.contexts().flatMap(x=>x.pages()).find(p=>/obsidian\.md|index\.html/.test(p.url()));
let p;for(let i=0;i<60&&!(p=find());i++)await new Promise(f=>setTimeout(f,1000));
p.on('pageerror',e=>fail('page error: '+e.message));p.on('console',m=>{if(m.type()==='error'&&/curriculum/i.test(m.text()))fail('console: '+m.text())});
await p.waitForFunction(()=>window.app?.workspace?.layoutReady,null,{timeout:60000});
console.log('Obsidian',await p.evaluate(()=>window.require?.('electron')?.ipcRenderer?.sendSync?.('version')||navigator.userAgent));
await p.setViewportSize({width:1280,height:860});
// Close whatever Obsidian puts up on a fresh vault (the "trust this vault's plugins" question, what's new).
const closeModals=async()=>{for(let i=0;i<5;i++){const t=await p.evaluate(()=>{const m=document.querySelector('.modal-container');if(!m)return null;
  const text=m.innerText.slice(0,160).replace(/\s+/g,' '),b=m.querySelector('button.mod-cta')||m.querySelector('.modal-close-button');if(b)b.click();else m.remove();return text});
  if(t===null)return;console.log('closed dialog:',t);await p.waitForTimeout(700)}};
await p.waitForTimeout(1500);await closeModals();await p.screenshot({path:path.join(out,'0-start.png')});
const ok=await p.evaluate(async()=>{const P=app.plugins;if(P.isEnabled&&!P.isEnabled())await P.setEnable(true);
  await P.loadManifests?.();await P.enablePluginAndSave('curriculum-table');return !!P.plugins['curriculum-table']});
if(!ok)throw Error('plugin did not load');
await p.waitForTimeout(1000);await closeModals();
await p.evaluate(()=>{app.workspace.rightSplit?.collapse();app.workspace.leftSplit?.collapse()});
const shot=async(name,place)=>{if(place)await p.evaluate(h=>app.workspace.getLeavesOfType('curriculum-table')[0].view.go(h),place);
  await p.waitForTimeout(500);await p.screenshot({path:path.join(out,name+'.png')});console.log('shot',name)};
// Open it the way a person would: the ribbon icon.
await p.click('.side-dock-ribbon-action[aria-label="Open curriculum"]');await p.waitForSelector('.ct-root nav');
await shot('1-curriculum');
// Add the copied progress through the Weak spots box, as a person would paste it.
await p.evaluate(()=>app.workspace.getLeavesOfType('curriculum-table')[0].view.go('weak'));
await p.fill('.ct-root #bi',copied);await p.click('.ct-root #ba');await p.waitForTimeout(300);
const msg=await p.textContent('.ct-root #bm');console.log('add:',msg);if(!/Added progress on \d+ problems/.test(msg))fail('import said: '+msg);
await p.evaluate(()=>document.querySelector('.ct-root').scrollTop=0);await shot('5-weak-spots');
await shot('2-topics','topics');await shot('3-module','m-prf');await shot('1-curriculum-with-progress','table');
await shot('4-review','review');
await p.locator('.ct-root .op').first().click().catch(()=>p.fill('.ct-root #num','1').then(()=>p.click('.ct-root form .p')));
await shot('4-review-answered');
// A course split into sections: the section list, a typed answer, and a proof checked step by step.
const R=s=>'.ct-root '+s;
await shot('7-calculus-sections','m-ca1');
if(!(await p.textContent(R('main'))).includes('Final exam'))fail('Calculus I shows no sections');
await p.click(R('[data-a=quiz][data-c="3.6"]'));await p.waitForSelector(R('#num'));
await p.fill(R('#num'),'cos(x^2)*2x');await p.waitForTimeout(200);await shot('8-typed-answer');
await p.click(R('form .p'));await p.waitForSelector(R('.fb'));await shot('8-typed-answer-marked');
if(!(await p.textContent(R('.fb h3'))).startsWith('Right'))fail('a correct typed answer in another form was marked wrong');
await p.evaluate(()=>app.workspace.getLeavesOfType('curriculum-table')[0].view.go('m-ca1'));await p.waitForTimeout(300);
await p.click(R('[data-a=quiz][data-c="2.5"]'));await p.waitForTimeout(300);
for(let i=0;i<8&&!(await p.$(R('#pf')));i++){await p.click(R('[data-k="-1"]'));await p.waitForTimeout(150);await p.click(R('.act .p'));await p.waitForTimeout(250)}
await p.fill(R('#pf'),'Let ε > 0 and choose δ = ε/3. If 0 < |x − 2| < δ then |(3x − 1) − 5| = 3|x − 2| < 3δ = ε.');await shot('9-proof-write');
await p.click(R('#pfc'));await p.waitForTimeout(300);await p.fill(R('form[data-j="1"] input'),'eps/3');await p.click(R('form[data-j="1"] button'));await p.waitForTimeout(300);
await shot('9-proof-steps');
// Progress must be on disk, and still there after Obsidian reloads the plugin.
await p.waitForTimeout(1000);
const file=path.join(vault,'.obsidian/plugins/curriculum-table/data.json'),disk=JSON.parse(fs.readFileSync(file,'utf8'));
const onDisk=Object.keys(disk['curriculum-v1']?.items||{}).length;console.log('data.json problems:',onDisk);if(onDisk<seen)fail('progress not saved to data.json');
const after=await p.evaluate(async()=>{await app.plugins.disablePlugin('curriculum-table');await app.plugins.enablePlugin('curriculum-table');
  const P=app.plugins.plugins['curriculum-table'];const v=await P.open('weak');return Object.keys(v.ui.state().items).length});
console.log('after reload:',after);if(after<seen)fail('progress lost on reload');
// Phone layout.
await p.evaluate(()=>app.emulateMobile(true));await p.waitForTimeout(1500);await closeModals();
await p.setViewportSize({width:390,height:844});
await p.evaluate(async()=>{await app.plugins.plugins['curriculum-table'].open('table')});
await shot('6-phone-curriculum','table');await shot('6-phone-calculus','m-ca1');await shot('6-phone-topics','topics');await shot('6-phone-review','review');await shot('6-phone-weak-spots','weak');
await p.evaluate(()=>app.emulateMobile(false));
await b.close();
