// Builds the Obsidian plugin from web/ (the curriculum, the scheduler and the page) and obsidian/plugin.js.
// Run: node obsidian/build.mjs [version]   Output: obsidian/dist/{main.js,styles.css,manifest.json}
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),top=path.join(here,'..'),web=path.join(top,'web'),out=path.join(here,'dist');
const read=f=>fs.readFileSync(f,'utf8');
const manifest=JSON.parse(read(path.join(top,'manifest.json')));
if(process.argv[2])manifest.version=process.argv[2].replace(/^v/,'');
// The same files, in the same order, as index.html loads them.
const order=['legacy-ids.js','answers.js','engine.js','course-ca1.js','bank-philosophy.js','bank-math.js','bank-science.js','bank-social.js','bank-ai.js'];
const html=read(path.join(web,'index.html')),tags=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const missing=tags.filter(t=>t!=='app.js'&&!order.includes(t));
if(missing.length)throw Error('index.html loads files the plugin does not: '+missing.join(', ')+'. Add them to obsidian/build.mjs.');
const part=f=>`\n// ---- ${f} ----\n`+read(f)+'\n;';
const js=`/* Curriculum table ${manifest.version}. Built by obsidian/build.mjs from web/ and obsidian/plugin.js: edit those, not this file. */\n(function(){`+
  order.map(f=>part(path.join(web,f))).join('')+'\nready();\n'+part(path.join(web,'app.js'))+part(path.join(here,'plugin.js'))+'\n})();\n';

// The page's stylesheet, made to apply only inside the plugin's view (.ct-root) and to follow the
// view's width rather than the window's, so it looks the same in a narrow pane or on a phone.
const R='.ct-root';
function scope(sel){return sel.split(',').map(s=>s.trim()).flatMap(s=>
  s===':root'||s==='body'||s==='html'?[R]:s==='*'?[R,R+' *']:[R+' '+s]).join(',')}
function blocks(css){const o=[];let i=0;while(i<css.length){const a=css.indexOf('{',i);if(a<0)break;let d=1,j=a+1;
  while(d&&j<css.length){if(css[j]==='{')d++;else if(css[j]==='}')d--;j++}o.push([css.slice(i,a).trim(),css.slice(a+1,j-1)]);i=j}return o}
function convert(css){return blocks(css).map(([sel,body])=>{
  if(sel.startsWith('@media')){const q=sel.slice(6).trim(),inner=convert(body);
    return /width/.test(q)?`@container ${q.replace(/^\((.*)\)$/,'($1)')}{${inner}}`:`@media ${q}{${inner}}`}
  return `${scope(sel)}{${body}}`}).join('\n')}
const page=convert(read(path.join(web,'app.css'))).replace(/(\d*\.?\d+)vw\b/g,'$1cqw');
const fontDir=path.join(here,'fonts'),fonts=fs.existsSync(fontDir)?fs.readdirSync(fontDir).filter(f=>f.endsWith('.woff2')).sort():[];
const faces=fonts.map(f=>`@font-face{font-family:Barlow;font-style:normal;font-display:swap;font-weight:${f.match(/(\d00)/)[1]};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fontDir,f)).toString('base64')}) format('woff2')}`).join('\n');
const css=`/* Curriculum table ${manifest.version}. Built by obsidian/build.mjs from web/app.css and obsidian/extra.css. */\n`+
  (faces?'/* Barlow, copyright 2017 The Barlow Project Authors, SIL Open Font License 1.1 (obsidian/fonts/OFL.txt). */\n'+faces+'\n':'')+page+'\n'+read(path.join(here,'extra.css'));
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'main.js'),js);fs.writeFileSync(path.join(out,'styles.css'),css);
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('built',manifest.id,manifest.version,'into',path.relative(top,out),`(main.js ${Math.round(js.length/1024)} KB, styles.css ${Math.round(css.length/1024)} KB)`);
