// Checks that BRAT picks the plugin's newest release in this repository.
// BRAT lists every release (pre-releases too, when it first looks for a beta), turns each tag into a
// version with semver.coerce, and takes the highest. A tag such as test-6212a14 becomes 6212.0.0 and
// wins, and since it has no manifest.json BRAT reports "no manifest.json". This mirrors that choice.
// Run: gh api "repos/OWNER/REPO/releases?per_page=100" | node obsidian/check/brat-pick.mjs VERSION
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{coerce,compare}=require('semver');
const want=process.argv[2],rel=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
const v=t=>coerce(t,{includePrerelease:true,loose:true});
const pick=pre=>rel.filter(r=>!r.draft).sort((a,b)=>{const x=v(a.tag_name),y=v(b.tag_name);
  if(x&&y)return compare(y.version,x.version);if(x)return -1;if(y)return 1;return new Date(b.published_at)-new Date(a.published_at)})
  .filter(r=>pre||!r.prerelease)[0];
let bad=0;
for(const pre of [true,false]){const r=pick(pre),names=(r?.assets||[]).map(a=>a.name);
  const ok=r&&r.tag_name===want&&['main.js','manifest.json','styles.css'].every(n=>names.includes(n));
  console.log(`${pre?'with':'without'} pre-releases, BRAT picks ${r?.tag_name??'nothing'} (${v(r?.tag_name||'')?.version??'?'}): ${ok?'ok':'WRONG, expected '+want}`);
  if(!ok)bad=1}
const hi=rel.filter(r=>r.tag_name!==want&&v(r.tag_name)&&compare(v(r.tag_name).version,v(want).version)>0).map(r=>r.tag_name);
if(hi.length)console.log('Releases whose tags BRAT ranks above',want+':',hi.join(', '));
process.exit(bad);
