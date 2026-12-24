// Typed answers. Math problems are answered by typing, and are checked here with no server:
// a small reader for expressions, and one check for each kind of answer.
//
// An answer key is an object:
//   {n:2.5, tol?}                  a number. The learner may type 5/2, 2.5, sqrt(2), 2pi or e^2.
//                                  Without tol, answers rounded to about 4 significant figures pass (below 1,
//                                  three decimals or 1%, whichever is tighter, so a tiny answer is not swallowed).
//   {e:'2x cos(x^2)', v?, d?, c?}  an expression in the variables v (default 'x', or 'x,y', or 'ε'), compared with
//                                  the learner's at random points of d (default [-3,3]), so any equivalent
//                                  form passes. c:1 also accepts a constant added on (antiderivatives).
//   {l:[1,-2], set?:1}             numbers separated by commas. set:1 ignores their order.
//   {w:['dne','does not exist']}   one of these words (case and punctuation ignored).
//   {iv:'(-inf,3]'}                an interval, or intervals joined with U.
// Any key may add show: the answer as it should be shown; otherwise it is drawn from the key.
// Proofs are not checked here: see the proof steps in app.js.
const MATH=(()=>{
const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,sec:x=>1/Math.cos(x),csc:x=>1/Math.sin(x),cot:x=>1/Math.tan(x),
  arcsin:Math.asin,arccos:Math.acos,arctan:Math.atan,asin:Math.asin,acos:Math.acos,atan:Math.atan,
  sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,exp:Math.exp,ln:Math.log,log:Math.log,log10:Math.log10,log2:Math.log2,
  sqrt:Math.sqrt,abs:Math.abs,cbrt:Math.cbrt,min:Math.min,max:Math.max};
const TWO={min:1,max:1};
const INV={sin:'arcsin',cos:'arccos',tan:'arctan'};
const CONST={pi:Math.PI,e:Math.E,inf:Infinity,infinity:Infinity};
const NAMES=[...Object.keys(FN),...Object.keys(CONST)].sort((a,b)=>b.length-a.length);
const SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
// Plain ASCII for the reader: unicode signs, superscripts, ** and brackets.
function clean(s){s=String(s).replace(/<sup>(.*?)<\/sup>/g,'^($1)').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')
  .replace(/[−–—]/g,'-').replace(/[×·⋅∙]/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/∞/g,'inf').replace(/√/g,'sqrt ')
  .replace(/\*\*/g,'^').replace(/[\[{]/g,'(').replace(/[\]}]/g,')').replace(/′/g,"'");
  s=s.replace(/\b(epsilon|eps)\b/gi,'ε').replace(/\bdelta\b/gi,'δ').replace(/\btheta\b/gi,'θ');
  s=s.replace(/[⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^('+(m[0]==='⁻'?'-':'')+[...m].filter(c=>c in SUP).map(c=>SUP[c]).join('')+')');
  return s.trim()}
// Drop a leading "y =", "f(x) =", "f'(x) =", "x =" or "dy/dx =".
const lhs=s=>s.replace(/^\s*(d[a-z]\/d[a-z]|[a-zA-Z]'*(\([a-z0-9.+\- ]+\))?)\s*=(?!=)/,'').trim();
function tokens(s){const t=[];let i=0;
  while(i<s.length){const c=s[i];
    if(/\s/.test(c)){i++;continue}
    const n=s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i);
    if(n&&!(n[2]&&/[a-z]/i.test(s[i+n[0].length]||''))){t.push({k:'n',v:+n[0]});i+=n[0].length;continue}
    if(/[α-ω]/.test(c)){t.push({k:'v',v:c});i++;continue}
    if(/[a-zA-Z]/.test(c)){const w=s.slice(i).match(/^[a-zA-Z]+/)[0].toLowerCase(),nm=NAMES.find(x=>w.startsWith(x));
      if(nm){t.push({k:nm in FN?'f':'c',v:nm});i+=nm.length}else{t.push({k:'v',v:s[i]});i++}continue}
    if('+-*/^()|!,'.includes(c)){t.push({k:c});i++;continue}
    throw Error(`The sign “${c}” is not one I can read.`)}
  return t}
// Grammar: sum = product (± product)*; product = unary ((*|/|nothing) unary)*; unary = -unary | power;
// power = atom (^ unary)?. A function takes a bracket, or else the product that follows it (sin 2x = sin(2x)).
function parse(src){const t=tokens(src);let i=0;const pk=()=>t[i],eat=k=>t[i]&&t[i].k===k?t[i++]:null;
  const need=k=>{if(!eat(k))throw Error(k===')'?'A bracket is not closed.':k==='|'?'An absolute value bar is not closed.':'Something is missing.');};
  const starts=x=>x&&(x.k==='n'||x.k==='v'||x.k==='c'||x.k==='f'||x.k==='(');
  function sum(){let a=eat('-')?{k:'neg',a:prod()}:(eat('+'),prod());for(;;){if(eat('+'))a={k:'+',a,b:prod()};else if(eat('-'))a={k:'-',a,b:prod()};else return a}}
  function prod(stopAtFn){let a=unary();for(;;){if(eat('*'))a={k:'*',a,b:unary()};else if(eat('/'))a={k:'/',a,b:unary()};
    else if(starts(pk())&&!(stopAtFn&&pk().k==='f'))a={k:'*',a,b:power()};else return a}}
  function unary(){if(eat('-'))return{k:'neg',a:unary()};if(eat('+'))return unary();return power()}
  function power(){let a=atom();if(eat('^'))return{k:'^',a,b:unary()};return a}
  function atom(){const x=t[i++];if(!x)throw Error('The answer ends too soon.');
    if(x.k==='n')return{k:'n',v:x.v};if(x.k==='v')return{k:'v',v:x.v};if(x.k==='c')return{k:'n',v:CONST[x.v],c:x.v};
    if(x.k==='(')
      {const a=sum();need(')');return{k:'()',a}}
    if(x.k==='|'){const a=sum();need('|');return{k:'f',f:'abs',a}}
    if(x.k==='f'){let f=x.v,p=null;
      if(eat('^')){const neg=eat('-'),e=t[i++];if(!e||e.k!=='n')throw Error('Write powers of functions like sin^2(x).');
        if(neg&&e.v===1&&INV[f])f=INV[f];else p={k:'n',v:neg?-e.v:e.v}}
      let a,b;if(TWO[f]){if(!eat('('))throw Error(`Write ${f} with brackets, such as ${f}(1, eps/7).`);a=sum();need(',');b=sum();need(')');return{k:'f',f,a,b}}
      if(pk()&&pk().k==='('){i++;a=sum();need(')')}else if(pk()&&pk().k==='|'){i++;a={k:'f',f:'abs',a:sum()};need('|')}else if(starts(pk()))a=prod(true);else throw Error(`${f} needs something to act on, such as ${f}(x).`);
      const n={k:'f',f,a};return p?{k:'^',a:n,b:p}:n}
    throw Error(x.k===')'?'There is a closing bracket with no opening one.':`There is a “${x.k}” where a number or letter should be.`)}
  if(!t.length)throw Error('Type an answer first.');
  const r=sum();if(i<t.length)throw Error(t[i].k===')'?'There is a closing bracket with no opening one.':`I could not read the part from “${t[i].k==='n'?t[i].v:t[i].v||t[i].k}”.`);return r}
function ev(n,env){switch(n.k){case'n':return n.v;case'v':return n.v in env?env[n.v]:NaN;case'()':return ev(n.a,env);
  case'+':return ev(n.a,env)+ev(n.b,env);case'-':return ev(n.a,env)-ev(n.b,env);case'*':return ev(n.a,env)*ev(n.b,env);
  case'/':return ev(n.a,env)/ev(n.b,env);case'neg':return-ev(n.a,env);
  case'^':{const a=ev(n.a,env),b=ev(n.b,env);if(a<0&&!Number.isInteger(b)){const q=Math.round(1/b);if(Math.abs(1/b-q)<1e-9&&q%2)return-Math.pow(-a,b)}return Math.pow(a,b)}
  case'f':return n.b?FN[n.f](ev(n.a,env),ev(n.b,env)):FN[n.f](ev(n.a,env))}}
const vars=(n,o=new Set())=>{if(n.k==='v')o.add(n.v);for(const k of['a','b'])if(n[k])vars(n[k],o);return o};
// The expression as it should be shown: superscripts, and multiplication left unwritten where that is usual.
const PR={'+':1,'-':1,'*':2,'/':2,neg:3,'^':4};
function show(n,p=0){const w=(s,q)=>q<p?'('+s+')':s;switch(n.k){
  case'n':return n.c==='pi'?'π':n.c==='inf'||n.c==='infinity'?'∞':n.c?n.c:String(+n.v.toPrecision(10));case'v':return`<i>${n.v}</i>`;
  case'()':return show(n.a,p);
  case'+':return n.b.k==='neg'?w(show(n.a,1)+' − '+show(n.b.a,1.5),1):w(show(n.a,1)+' + '+show(n.b,1.5),1);
  case'-':return w(show(n.a,1)+' − '+show(n.b,1.5),1);
  case'*':{const a=strip(n.a),b=strip(n.b),bare=(a.k==='n'||a.k==='^'&&a.a.k==='n'||a.k==='v'||a.k==='^'&&a.a.k==='v'||a.k==='*')&&(b.k==='v'||b.k==='f'||b.k==='()'||b.k==='^'&&b.a.k!=='n');
    return w(show(n.a,2)+(bare?(b.k==='f'?' ':''):' · ')+show(n.b,2.5),2)}
  case'/':return w(show(n.a,2)+'/'+show(n.b,2.5),2);
  case'neg':return w('−'+show(n.a,2),3);
  case'^':return w(show(n.a,4.5)+'<sup>'+show(n.b,0)+'</sup>',4);
  case'f':{const a=strip(n.a);return n.b?n.f+'('+show(n.a)+', '+show(n.b)+')':n.f==='abs'?'|'+show(n.a)+'|':a.k==='f'&&a.f==='abs'?n.f+show(a):n.f==='sqrt'?'√'+(a.k==='n'||a.k==='v'?show(a):'('+show(n.a)+')'):n.f+'('+show(n.a)+')'}}}
const strip=n=>n.k==='()'?strip(n.a):n;
function num(s){const n=parse(lhs(clean(s)));const v=[...vars(n)];if(v.length)throw Error(`Give a number, not an expression in ${v[0]}.`);return{n,v:ev(n,{})}}
// Without tol: about 4 significant figures, and never an absolute slack that would swallow a small answer.
const close=(u,k,tol)=>!isFinite(u)||!isFinite(k)?u===k:tol!=null?Math.abs(u-k)<=tol*(1+1e-9)+1e-15:
  u===k||Math.abs(u-k)<=(Math.abs(k)>=1?Math.max(.001,5e-4*Math.abs(k)):Math.max(1.5e-3*Math.abs(k),Math.min(.001,.01*Math.abs(k)),1e-12));
// A key's number may be written as text ('inf', '-inf', 'pi/4'), which survives being saved as JSON.
const kn=x=>typeof x==='string'?num(x).v:x;
const words=s=>String(s).toLowerCase().replace(/[−–]/g,'-').replace(/[^a-z0-9∞ \-]/g,' ').replace(/\s+/g,' ').trim();
const vlist=k=>(k.v||'x').split(',').map(s=>s.trim());
function pts(k){const V=vlist(k),[lo,hi]=k.d||[-3,3],o=[];for(let j=0;j<24;j++){const e={};for(const v of V)e[v]=lo+(hi-lo)*(.03+.94*Math.random());o.push(e)}return o}
// Intervals: "(-inf, 3] U [5, inf)" into [[lo,loClosed,hi,hiClosed],...], sorted.
function ivs(s){s=String(s).replace(/[−–]/g,'-').replace(/∞/g,'inf').replace(/∪/g,' U ').toLowerCase();if(/^(all real( number)?s|r|ℝ|\(-inf,\s*inf\))$/.test(s.replace(/\s+/g,' ').trim()))return[[-Infinity,0,Infinity,0]];
  if(/^(none|empty|\{\}|∅|no( such)? x)$/.test(s.trim()))return[];
  const parts=s.split(/\s*(?:\bu\b|∪|\bor\b)\s*/),o=[];
  for(const p of parts){const m=p.trim().match(/^([(\[])\s*([^,]+?)\s*,\s*([^,]+?)\s*([)\]])$/);
    if(!m)throw Error('Write it as an interval, such as (−∞, 3] or [0, 2) U (2, ∞).');
    o.push([num(m[2]).v,m[1]==='['?1:0,num(m[3]).v,m[4]===']'?1:0])}
  return o.sort((a,b)=>a[0]-b[0])}
function list(s){s=lhs(clean(s));if(/^(none|no solutions?|empty)$/i.test(s))return[];return s.split(/\s*(?:,|;|\band\b|\bor\b)\s*/).filter(Boolean).map(x=>num(x).v)}
// check(key, typed) -> {ok} or {err}. err means the answer could not be read; it is not marked.
function check(k,s){try{
  if(k.w){const w=words(s);return{ok:k.w.some(x=>words(x)===w)}}
  if(k.n!=null){if(k.alt&&k.alt.some(x=>words(x)===words(s)))return{ok:true};const{v}=num(s),K=kn(k.n);
    // A decimal typed to 3 or more places also passes when it is the key correctly rounded (as "give 3 decimals" asks).
    const d=(lhs(clean(s)).match(/^-?\d*\.(\d{3,})$/)||[])[1]?.length;
    if(k.tol==null&&d&&Math.abs(v-K)<=.5*10**-d*(1+1e-9))return{ok:true};
    return{ok:close(v,K,k.tol)}}
  if(k.l){const u=list(s),key=[...k.l];if(k.set){u.sort((a,b)=>a-b);key.sort((a,b)=>a-b)}
    return{ok:u.length===key.length&&u.every((x,j)=>close(x,key[j],k.tol))}}
  if(k.iv){const u=ivs(s),key=ivs(k.iv);return{ok:u.length===key.length&&u.every((x,j)=>x.every((y,h)=>h%2?y===key[j][h]:y===key[j][h]||close(y,key[j][h])))}}
  if(k.e){let t=lhs(clean(s));if(k.c)t=t.replace(/\+\s*c\s*$/i,'');const u=parse(t),key=parse(clean(k.e)),V=vlist(k);
    const bad=[...vars(u)].filter(v=>!V.includes(v));if(bad.length)throw Error(`Write it using only ${V.join(' and ')}${k.c?' (no need for + C)':''}. I see ${bad[0]}.`);
    let used=0,d0=null;for(const e of pts(k)){const a=ev(key,e);if(!isFinite(a))continue;const b=ev(u,e);if(!isFinite(b))return{ok:false};
      if(k.c){const d=b-a;if(d0===null)d0=d;else if(Math.abs(d-d0)>1e-6*Math.max(1,Math.abs(a),Math.abs(d0)))return{ok:false}}
      else if(Math.abs(b-a)>1e-6*Math.max(1,Math.abs(a)))return{ok:false};used++}
    return used>=4?{ok:true}:{ok:false}}
  return{err:'This problem has no answer key.'}}catch(e){return{err:e.message}}}
// What the typed answer was read as, for the line under the box. '' when there is nothing to say.
function read(k,s){if(!String(s).trim()||k.w||k.iv)return'';try{
  if(k.l){const t=lhs(clean(s));return t.split(/\s*(?:,|;|\band\b|\bor\b)\s*/).filter(Boolean).map(x=>show(parse(lhs(x)))).join(', ')}
  let t=lhs(clean(s));if(k.c)t=t.replace(/\+\s*c\s*$/i,'');const n=parse(t);
  return show(n)+(k.c&&/\+\s*c\s*$/i.test(lhs(clean(s)))?' + C':'')}catch(e){return'!'+e.message}}
// The answer as shown after marking.
function answer(k){if(k.show)return k.show;if(k.w)return k.w[0];if(k.iv)return k.iv.replace(/-?inf/g,m=>m[0]==='-'?'−∞':'∞');
  if(k.l)return k.l.map(fmtn).join(', ');if(k.n!=null)return fmtn(kn(k.n));if(k.e)return show(parse(clean(k.e)))+(k.c?' + C':'');return''}
const fmtn=x=>x===Infinity?'∞':x===-Infinity?'−∞':String(+(+x).toFixed(4)).replace('-','−');
// What to type, for the hint under the box.
const hint=k=>k.w?'Type the answer in words.':k.iv?'For example (−∞, 3] or [0, 2) U (2, ∞). Type inf for ∞.':k.l?`Numbers separated by commas${k.set?', in any order':''}.`:
  k.n!=null?'A number, such as 12, −3.5, 3/4, sqrt(2) or pi/6.':`An expression in ${vlist(k).join(' and ')}${vlist(k).includes('ε')?' (type eps for ε)':''}, such as ${vlist(k).includes('ε')?'eps/4 or min(1, eps/7)':'3x^2 − sin(2x) or e^(x)/x'}.${k.c?' The + C is optional.':''}`;
// Helpers for generated problems: a polynomial from its coefficients (highest power first), as
// {s: how it is shown, e: how the reader takes it}, and a fraction in lowest terms.
function poly(cs,v='x'){const d=cs.length-1,S=[],E=[];cs.forEach((c,j)=>{const p=d-j;if(!c)return;const a=Math.abs(c),sg=c<0?'−':'+';
  const co=a===1&&p?'':String(a),pw=p===0?'':p===1?v:`${v}<sup>${p}</sup>`;
  S.push((S.length?` ${sg} `:c<0?'−':'')+co+pw);E.push(`${c<0?'-':'+'}${a}${p?'*'+v+'^'+p:''}`)});
  return{s:S.join('')||'0',e:E.join('')||'0'}}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function frac(p,q){if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p).replace('-','−'):`${p<0?'−':''}${Math.abs(p)}/${q}`}
const typed=k=>k.w?k.w[0]:k.iv?k.iv:k.l?k.l.join(', '):k.n!=null?String(k.n):k.e;
return{typed,check,read,answer,hint,parse,ev,show,clean,poly,frac,fmtn}})();
