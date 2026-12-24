// Calculus I, by the sections of OpenStax Calculus Volume 1, chapters 1 to 5 (Calculus II starts at Volume 2).
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// ---- Chapters 1 and 2 ----
SECS.push(
{id:'1.1',t:'Review of functions',
q:[
['domain and range','Find the domain of <i>f</i>(<i>x</i>) = √(<i>x</i> − 2)/(<i>x</i> − 5). Give it as an interval or a union of intervals.',{iv:'[2,5) U (5,inf)',show:'[2, 5) ∪ (5, ∞)'},'The root needs x − 2 ≥ 0, so x ≥ 2, and the denominator needs x ≠ 5.'],
['zeros of functions','Find all zeros of <i>f</i>(<i>x</i>) = |<i>x</i> − 3| − 5. Give the x-values separated by commas.',{l:[-2,8],set:1},'|x − 3| = 5 means x − 3 = 5 or x − 3 = −5, so x = 8 or x = −2.']],
g:[
['domain and range','Range of a quadratic',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let h=R(-4,4);while(!h)h=R(-4,4);const k=R(-5,5),p=MATH.poly([1,-2*h,h*h+k]);
  return{q:`Find the range of <i>f</i>(<i>x</i>) = ${p.s}. Give it as an interval.`,a:{iv:`[${k},inf)`,show:`[${String(k).replace('-','−')}, ∞)`},ex:N(`Complete the square: f(x) = (x ${h>0?'−':'+'} ${Math.abs(h)})<sup>2</sup>${k?` ${k<0?'−':'+'} ${Math.abs(k)}`:''}. The square is at least 0 and takes every value ≥ 0, so f takes every value ≥ ${String(k).replace('-','−')}.`)}}],
['composition','Value of a composition',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let a=R(-4,5);while(!a||a===1)a=R(-4,5);const b=R(-6,6),c=R(1,5),t=R(-3,3),f=MATH.poly([a,b]),g=MATH.poly([1,0,-c]);
  const fg=R(0,1),gt=t*t-c,ft=a*t+b,ans=fg?a*gt+b:ft*ft-c;
  return{q:`Let <i>f</i>(<i>x</i>) = ${f.s} and <i>g</i>(<i>x</i>) = ${g.s}. Find ${fg?'(<i>f</i> ∘ <i>g</i>)':'(<i>g</i> ∘ <i>f</i>)'}(${String(t).replace('-','−')}).`,a:ans,
  ex:N(fg?`g(${t}) = ${gt}, then f(${gt}) = ${ans}.`:`f(${t}) = ${ft}, then g(${ft}) = ${ans}.`)}}],
['difference quotient','Difference quotient',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let a=R(-4,4);while(!a)a=R(-4,4);const b=R(-6,6),c=R(-6,6),p=MATH.poly([a,b,c]),k=MATH.poly([2*a,b]);
  return{q:`For <i>f</i>(<i>x</i>) = ${p.s}, simplify the difference quotient (<i>f</i>(<i>x</i> + <i>h</i>) − <i>f</i>(<i>x</i>))/<i>h</i> for <i>h</i> ≠ 0. Give an expression in <i>x</i> and <i>h</i>.`,
  a:{e:`${2*a}*x+${a}*h+${b}`,v:'x,h',show:`${k.s} ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}<i>h</i>`},
  ex:N(`f(x + h) − f(x) = ${2*a}xh + ${a}h<sup>2</sup> + ${b}h. Divide by h.`).replace(/ [+−] 0h/,'').replace(/([ −])1h</g,'$1h<')}}],
['even and odd functions','Even, odd or neither',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const t=R(0,2),n=()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let v=R(-5,5);while(!v)v=R(-5,5);return v};
  const cs=t===0?[n(),0,n(),0,n()]:t===1?[n(),0,n(),0]:[n(),n(),0,n()],p=MATH.poly(cs),w=['even','odd','neither'][t];
  return{q:`Is <i>f</i>(<i>x</i>) = ${p.s} even, odd or neither? Answer even, odd or neither.`,a:{w:[w]},
  ex:t===0?'Only even powers (a constant counts as x<sup>0</sup>), so f(−x) = f(x).':t===1?'Only odd powers, so f(−x) = −f(x).':'It mixes an even power with odd powers, so f(−x) is neither f(x) nor −f(x).'}}]]},

{id:'1.2',t:'Basic classes of functions',
q:[
['end behavior,polynomials','Let <i>f</i>(<i>x</i>) = −3<i>x</i><sup>5</sup> + 2<i>x</i><sup>2</sup> − 1. As <i>x</i> → −∞, what does <i>f</i>(<i>x</i>) approach? Type inf or −inf.',{n:Infinity,show:'∞'},'The leading term −3x<sup>5</sup> decides. For large negative x, x<sup>5</sup> is large negative, and −3 times it is large positive.'],
['piecewise functions','Let <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> for <i>x</i> < 1 and <i>f</i>(<i>x</i>) = 3<i>x</i> − 2 for <i>x</i> ≥ 1. Find <i>f</i>(−2) + <i>f</i>(3).',{n:11},'−2 < 1, so f(−2) = 4. 3 ≥ 1, so f(3) = 7. The sum is 11.'],
['transformations','The graph of <i>y</i> = √<i>x</i> is shifted 3 units left and 2 units down. Give the new function of <i>x</i>.',{e:'sqrt(x+3)-2',d:[-2.5,3],show:'√(<i>x</i> + 3) − 2'},'A shift left by 3 replaces x with x + 3. A shift down by 2 subtracts 2 from the output.']],
g:[
['linear functions','Line through two points',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let m=R(-4,4);while(!m)m=R(-4,4);const b=R(-6,6),x1=R(-3,2),x2=x1+R(1,3),y1=m*x1+b,y2=m*x2+b,p=MATH.poly([m,b]);
  return{q:`Find the line through (${x1}, ${y1}) and (${x2}, ${y2}). Give <i>y</i> in terms of <i>x</i>.`.replace(/-/g,'−'),a:{e:`${m}*x+${b}`,show:p.s},
  ex:N(`Slope = (${y2} − ${y1})/(${x2} − ${x1}) = ${m}. Then b = y₁ − m·x₁ = ${b}.`)}}],
['zeros of functions,polynomials','Zeros of a quadratic',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const r1=R(-6,6);let r2=R(-6,6);while(r2===r1)r2=R(-6,6);const a=[1,1,2,-1][R(0,3)],p=MATH.poly([a,-a*(r1+r2),a*r1*r2]);
  return{q:`Find all zeros of <i>f</i>(<i>x</i>) = ${p.s}. Give the x-values separated by commas.`,a:{l:[r1,r2],set:1},
  ex:N(`f(x) = ${a===1?'':a===-1?'−':a}${[r1,r2].map(r=>r?`(x ${r>0?'−':'+'} ${Math.abs(r)})`:'x').join('')}, which is 0 at x = ${r1} and x = ${r2}.`)}}],
['mathematical models,linear functions','Linear model',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const F=R(15,40),r=R(2,9),n=R(2,12),T=F+r*n;
  return{q:`A phone plan costs $${F} a month plus $${r} for each gigabyte of data. One month's bill was $${T}. How many gigabytes were used?`,a:n,
  ex:N(`Cost C(n) = ${F} + ${r}n. Solve ${F} + ${r}n = ${T}: n = ${T-F}/${r} = ${n}.`)}}]]},

{id:'1.3',t:'Trigonometric functions',
q:[
['trigonometric equations','Solve 2 sin <i>x</i> − 1 = 0 for 0 ≤ <i>x</i> < 2π. Give the exact solutions separated by commas.',{l:[Math.PI/6,5*Math.PI/6],set:1,show:'π/6, 5π/6'},'sin x = 1/2 at the reference angle π/6, in quadrants I and II: π/6 and π − π/6.'],
['trigonometric equations','Solve cos(2<i>x</i>) = 0 for 0 ≤ <i>x</i> < 2π. Give the exact solutions separated by commas.',{l:[1,3,5,7].map(k=>k*Math.PI/4),set:1,show:'π/4, 3π/4, 5π/4, 7π/4'},'2x runs over [0, 4π), and cos is 0 at 2x = π/2, 3π/2, 5π/2, 7π/2. Divide by 2.'],
['trigonometric identities','sin θ = 3/5 and π/2 < θ < π. Find tan θ exactly.',{n:-0.75,show:'−3/4'},'cos²θ = 1 − 9/25 = 16/25, and cos θ < 0 in quadrant II, so cos θ = −4/5 and tan θ = (3/5)/(−4/5).']],
g:[
['radians','Degrees to radians',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const d=[30,45,60,120,135,150,210,225,240,270,300,315,330,-45,-120][R(0,14)],f=MATH.frac(d,180),[p,q]=f.split('/'),s=(p==='1'?'':p==='−1'?'−':p)+'π'+(q?'/'+q:'');
  return{q:`Convert ${String(d).replace('-','−')}° to radians. Give the exact value.`,a:{n:d*Math.PI/180,show:s},ex:N(`Multiply by π/180: ${d}π/180 = ${s}.`)}}],
['trigonometric values','Exact value at a standard angle',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const d=[30,45,60,120,135,150,210,225,240,300,315,330][R(0,11)],fn=['sin','cos','tan'][R(0,2)];
  const r=d%180>90?180-d%180:d%180,S={30:'1/2',45:'√2/2',60:'√3/2'},C={30:'√3/2',45:'√2/2',60:'1/2'},T={30:'√3/3',45:'1',60:'√3'};
  const ss=d<180?1:-1,cs=d<90||d>270?1:-1,sg=fn==='sin'?ss:fn==='cos'?cs:ss*cs,v=(fn==='sin'?Math.sin:fn==='cos'?Math.cos:Math.tan)(d*Math.PI/180);
  const f=MATH.frac(d,180),[p,q]=f.split('/'),ang=(p==='1'?'':p)+'π/'+q,val=(sg<0?'−':'')+(fn==='sin'?S:fn==='cos'?C:T)[r];
  return{q:`Find the exact value of ${fn}(${ang}).`,a:{n:v,show:val},ex:N(`The reference angle is ${MATH.frac(r,180).replace('1/','π/')}, and ${fn} is ${sg>0?'positive':'negative'} in that quadrant, so ${fn}(${ang}) = ${val}.`)}}],
['amplitude and period','Amplitude and period',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let A=R(-5,5);while(Math.abs(A)<2)A=R(-5,5);let D=R(-3,3);while(!D)D=R(-3,3);const B=R(2,6),fn=['sin','cos'][R(0,1)],P=MATH.frac(2,B),[p,q]=P.split('/'),ps=(p==='1'?'':p)+'π'+(q?'/'+q:'');
  return{q:`For <i>y</i> = ${A===-1?'−':String(A).replace('-','−')} ${fn}(${B}<i>x</i>) ${D<0?'−':'+'} ${Math.abs(D)}, give the amplitude and the period, separated by commas.`,a:{l:[Math.abs(A),2*Math.PI/B],show:`${Math.abs(A)}, ${ps}`},
  ex:N(`Amplitude |A| = ${Math.abs(A)}; the vertical shift does not change it. Period 2π/B = 2π/${B}${ps===`2π/${B}`?'':` = ${ps}`}.`)}}]]},

{id:'1.4',t:'Inverse functions',
q:[
['inverse functions','Find the inverse of <i>f</i>(<i>x</i>) = (2<i>x</i> + 1)/(<i>x</i> − 3). Give <i>f</i><sup>−1</sup>(<i>x</i>).',{e:'(3x+1)/(x-2)',show:'(3<i>x</i> + 1)/(<i>x</i> − 2)'},'Swap: x = (2y + 1)/(y − 3), so xy − 3x = 2y + 1, so y(x − 2) = 3x + 1.'],
['one-to-one functions,inverse functions','<i>f</i>(<i>x</i>) = (<i>x</i> − 2)<sup>2</sup> restricted to <i>x</i> ≥ 2 is one-to-one. Give <i>f</i><sup>−1</sup>(<i>x</i>).',{e:'2+sqrt(x)',d:[0.1,3],show:'2 + √<i>x</i>'},'Solve x = (y − 2)<sup>2</sup> with y ≥ 2: y − 2 = +√x, the positive root, because y ≥ 2.'],
['inverse trigonometric functions','Find arcsin(sin(5π/6)) exactly.',{n:Math.PI/6,show:'π/6'},'sin(5π/6) = 1/2, and arcsin gives the angle in [−π/2, π/2] with that sine, which is π/6, not 5π/6.']],
g:[
['inverse functions','Inverse of a linear function',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let a=R(-6,6);while(Math.abs(a)<2)a=R(-6,6);let b=R(-9,9);while(!b)b=R(-9,9);const p=MATH.poly([a,b]);
  return{q:`Find the inverse of <i>f</i>(<i>x</i>) = ${p.s}. Give <i>f</i><sup>−1</sup>(<i>x</i>).`,a:{e:`(x-(${b}))/(${a})`,show:`(<i>x</i> ${b>0?'−':'+'} ${Math.abs(b)})/${a<0?'('+String(a).replace('-','−')+')':a}`},
  ex:N(`Swap x and y: x = ${a}y ${b>0?'+':'−'} ${Math.abs(b)}. Solve for y: y = (x ${b>0?'−':'+'} ${Math.abs(b)})/${a}.`)}}],
['inverse functions,one-to-one functions','Value of an inverse',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const p=R(1,4),q=R(-5,5),m=R(-2,3),k=m**3+p*m+q,f=MATH.poly([1,0,p,q]);
  return{q:`<i>f</i>(<i>x</i>) = ${f.s} is increasing, so it has an inverse. Find <i>f</i><sup>−1</sup>(${String(k).replace('-','−')}).`,a:m,
  ex:N(`f<sup>−1</sup>(${k}) is the x with f(x) = ${k}. Try small integers: f(${m}) = ${k}.`)}}],
['inverse trigonometric functions','Inverse trig value',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const L=[['arcsin','1/2',1,6],['arcsin','−√2/2',-1,4],['arcsin','√3/2',1,3],['arcsin','−1/2',-1,6],['arccos','−1/2',2,3],['arccos','√2/2',1,4],['arccos','−√3/2',5,6],['arccos','0',1,2],['arctan','1',1,4],['arctan','−√3',-1,3],['arctan','√3/3',1,6],['arcsin','−1',-1,2]][R(0,11)];
  const v=L[2]*Math.PI/L[3],s=(L[2]===1?'':L[2]===-1?'−':L[2])+'π/'+L[3];
  return{q:`Find ${L[0]}(${L[1]}) exactly.`,a:{n:v,show:s},ex:N(`${L[0]} returns an angle in ${L[0]==='arccos'?'[0, π]':L[0]==='arcsin'?'[−π/2, π/2]':'(−π/2, π/2)'}; the one with ${L[0].slice(3)} equal to ${L[1]} is ${s}.`)}}]]},

{id:'1.5',t:'Exponential and logarithmic functions',
q:[
['logarithms','Write 2 ln <i>x</i> + ln(<i>x</i> + 1) − ln 3 as a single logarithm.',{e:'ln(x^2*(x+1)/3)',d:[0.5,3],show:'ln(<i>x</i><sup>2</sup>(<i>x</i> + 1)/3)'},'2 ln x = ln x², a sum of logs is the log of the product, and a difference is the log of the quotient.'],
['logarithmic equations,logarithms','Solve log<sub>2</sub> <i>x</i> + log<sub>2</sub>(<i>x</i> − 2) = 3. Give all solutions separated by commas.',{l:[4],set:1},'log₂(x(x − 2)) = 3 gives x² − 2x − 8 = 0, so x = 4 or x = −2. x = −2 is rejected because log₂ of a negative number is undefined.'],
['hyperbolic functions','Find cosh(ln 2) exactly.',{n:1.25,show:'5/4'},'cosh t = (e<sup>t</sup> + e<sup>−t</sup>)/2 = (2 + 1/2)/2 = 5/4.']],
g:[
['exponential equations','Solve an exponential equation',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');if(R(0,1)){const a=R(2,5),b=R(2,4),n=R(1,3),s=R(1,4);
  return{q:`Solve ${a} · ${b}<sup><i>x</i> − ${s}</sup> = ${a*b**n}.`,a:n+s,ex:N(`Divide by ${a}: ${b}<sup>x − ${s}</sup> = ${b**n} = ${b}<sup>${n}</sup>, so x − ${s} = ${n}.`)}}
  const k=R(2,5),c=[2,3,5,6,7,10][R(0,5)];return{q:`Solve e<sup>${k}<i>x</i></sup> = ${c}. Give the exact value.`,a:{n:Math.log(c)/k,show:`ln(${c})/${k}`},ex:N(`Take ln of both sides: ${k}x = ln ${c}.`)}}],
['logarithms','Evaluate a logarithm',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const b=[2,3,5,10][R(0,3)],t=R(0,2);let n,arg;
  if(t===0){n=R(2,4);arg=String(b**n)}else if(t===1){n=-R(1,3);arg='1/'+b**(-n)}else{n=0.5;arg='√'+b}
  return{q:`Evaluate log<sub>${b}</sub>(${arg}).`,a:{n,show:n===0.5?'1/2':String(n).replace('-','−')},ex:N(`${arg} = ${b}<sup>${n===0.5?'1/2':n}</sup>, and log<sub>${b}</sub>(${b}<sup>y</sup>) = y.`)}}],
['exponential growth','Doubling and half-life',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const k=R(2,5);if(R(0,1)){const d=R(2,6),P=R(1,9)*100;
  return{q:`A culture of ${P} bacteria doubles every ${d} hours. How many bacteria are there after ${d*k} hours?`,a:P*2**k,ex:N(`P(t) = ${P} · 2<sup>t/${d}</sup>, and ${d*k}/${d} = ${k} doublings: ${P} · ${2**k} = ${P*2**k}.`)}}
  const h=R(3,12),m=2**k*R(1,5);return{q:`A ${m} g sample has a half-life of ${h} years. How many grams remain after ${h*k} years?`,a:m/2**k,ex:N(`m(t) = ${m} · (1/2)<sup>t/${h}</sup>, and ${h*k}/${h} = ${k} half-lives: ${m}/${2**k} = ${m/2**k}.`)}}]]},

{id:'2.1',t:'A preview of calculus',
q:[
['tangent lines,secant lines','For <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup>, the slope of the secant line from <i>x</i> = 1 to <i>x</i> = 1 + <i>h</i> is 3 + 3<i>h</i> + <i>h</i><sup>2</sup>. What is the slope of the tangent line at <i>x</i> = 1?',{n:3},'The tangent slope is what the secant slopes approach as h → 0: 3 + 0 + 0.'],
['area estimation','Estimate the area under <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> on [0, 2] with 4 rectangles of equal width, using left endpoints.',{n:1.75},'Width 0.5; heights f(0), f(0.5), f(1), f(1.5) = 0, 0.25, 1, 2.25. Sum 3.5 times 0.5.'],
['area estimation','<i>f</i> is increasing on [<i>a</i>, <i>b</i>]. Is the left-endpoint rectangle estimate of the area under <i>f</i> an overestimate or an underestimate? Answer overestimate or underestimate.',{w:['underestimate','under','an underestimate']},'On each piece an increasing f is smallest at the left end, so each rectangle lies under the curve.']],
g:[
['secant lines','Slope of a secant line',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const b=R(-5,5),a=R(-3,2),c=a+R(1,3),f=MATH.poly([1,b,0]),fa=a*a+b*a,fc=c*c+b*c;
  return{q:`Find the slope of the secant line to <i>f</i>(<i>x</i>) = ${f.s} through the points where <i>x</i> = ${String(a).replace('-','−')} and <i>x</i> = ${c}.`,a:a+c+b,
  ex:N(`(f(${c}) − f(${a}))/(${c} − ${a}) = (${fc} − ${fa})/${c-a} = ${a+c+b}.`)}}],
['average velocity,secant lines','Average velocity',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const v=R(3,8)*16,h=R(0,10)*10,t1=R(0,2),t2=t1+R(1,2),s=t=>-16*t*t+v*t+h,av=(s(t2)-s(t1))/(t2-t1);
  return{q:`A ball's height is <i>s</i>(<i>t</i>) = −16<i>t</i><sup>2</sup> + ${v}<i>t</i>${h?' + '+h:''} feet after <i>t</i> seconds. Find its average velocity, in feet per second, over [${t1}, ${t2}].`,a:av,
  ex:N(`(s(${t2}) − s(${t1}))/(${t2} − ${t1}) = (${s(t2)} − ${s(t1)})/${t2-t1} = ${av}.`)}}],
['tangent lines,secant lines','Secant slope in terms of h',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(-3,3),b=R(-5,5),f=MATH.poly([1,b,0]),k=2*a+b;
  return{q:`For <i>f</i>(<i>x</i>) = ${f.s}, simplify the secant slope (<i>f</i>(${String(a).replace('-','−')} + <i>h</i>) − <i>f</i>(${String(a).replace('-','−')}))/<i>h</i> for <i>h</i> ≠ 0. Give an expression in <i>h</i>.`,a:{e:`h+${k}`,v:'h',show:`<i>h</i>${k?(k>0?' + ':' − ')+Math.abs(k):''}`},
  ex:N(`f(${a} + h) − f(${a}) = h<sup>2</sup>${k?` + ${k}h`:''}. Dividing by h gives h${k?` + ${k}`:''}, which approaches ${k}, the tangent slope, as h → 0.`)}}],
['area estimation','Right-endpoint estimate',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const m=R(1,4),c=R(0,5),b=[4,8][R(0,1)],w=b/4,f=MATH.poly([m,c]);let s=0;const hs=[];for(let i=1;i<=4;i++){hs.push(m*w*i+c);s+=(m*w*i+c)*w}
  return{q:`Estimate the area under <i>f</i>(<i>x</i>) = ${f.s} on [0, ${b}] with 4 rectangles of equal width, using right endpoints.`,a:s,
  ex:N(`Width ${w}; heights ${hs.join(', ')}. Sum ${hs.reduce((x,y)=>x+y)} times ${w} = ${s}.`)}}]]},

{id:'2.2',t:'The limit of a function',
q:[
['limits that do not exist','Find lim<sub><i>x</i>→0</sub> sin(1/<i>x</i>). Give the value, or type dne if it does not exist.',{w:['dne','does not exist','no limit']},'As x → 0, 1/x runs through infinitely many periods, so sin(1/x) keeps taking every value in [−1, 1] and settles on none.'],
['infinite limits,one-sided limits','Find lim<sub><i>x</i>→3<sup>−</sup></sub> 1/(<i>x</i> − 3). Type inf or −inf if it is infinite.',{n:-Infinity,show:'−∞'},'For x a little below 3, x − 3 is a small negative number, so 1/(x − 3) is large and negative.'],
['infinite limits','Find lim<sub><i>x</i>→−1</sub> 2/(<i>x</i> + 1)<sup>2</sup>. Type inf or −inf if it is infinite.',{n:Infinity,show:'∞'},'(x + 1)<sup>2</sup> is small and positive on both sides of −1, so the quotient grows without bound on both sides.'],
['vertical asymptotes,infinite limits','Find all vertical asymptotes of <i>f</i>(<i>x</i>) = (<i>x</i> + 1)/(<i>x</i><sup>2</sup> − 4<i>x</i> + 3). Give the x-values separated by commas.',{l:[1,3],set:1},'The denominator is (x − 1)(x − 3), and the numerator is not 0 at x = 1 or x = 3, so f is unbounded near both.'],
['limit of a function','<i>f</i>(2) is undefined. Can lim<sub><i>x</i>→2</sub> <i>f</i>(<i>x</i>) still exist? Answer yes or no.',{w:['yes']},'The limit depends only on values of f near 2, not at 2. For example (x² − 4)/(x − 2) → 4.']],
g:[
['one-sided limits','One-sided limits of a piecewise function',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(-2,3),p=R(-4,4),m=R(-3,3)||2,q=R(-5,5),r=R(-9,9),L=a*a+p,Rr=m*a+q;
  return{q:`Let <i>f</i>(<i>x</i>) = ${MATH.poly([1,0,p]).s} for <i>x</i> < ${a}, <i>f</i>(${a}) = ${r}, and <i>f</i>(<i>x</i>) = ${MATH.poly([m,q]).s} for <i>x</i> > ${a}. Give lim<sub><i>x</i>→${a}<sup>−</sup></sub> <i>f</i>(<i>x</i>) and lim<sub><i>x</i>→${a}<sup>+</sup></sub> <i>f</i>(<i>x</i>), in that order, separated by commas.`.replace(/(\(|→|= |< |> )-/g,'$1−'),
  a:{l:[L,Rr]},ex:N(`From the left use ${MATH.poly([1,0,p]).s}: ${L}. From the right use ${MATH.poly([m,q]).s}: ${Rr}. The value f(${a}) = ${r} plays no part.`)}}],
['limits that do not exist,one-sided limits','Does the limit exist?',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(1,4),c1=R(1,3),d1=R(1,6),L=c1*a+d1,same=R(0,1);const c2=R(1,4);let d2=L-c2*a;if(!same)d2+=[-2,-1,1,2,3][R(0,4)];const Rr=c2*a+d2;
  return{q:`Let <i>f</i>(<i>x</i>) = ${MATH.poly([c1,d1]).s} for <i>x</i> < ${a} and <i>f</i>(<i>x</i>) = ${MATH.poly([c2,d2]).s} for <i>x</i> ≥ ${a}. Find lim<sub><i>x</i>→${a}</sub> <i>f</i>(<i>x</i>). Give a whole number, or type dne if it does not exist.`,
  a:{w:same?[String(L)]:['dne','does not exist','no limit']},ex:N(`Left limit ${L}, right limit ${Rr}. ${same?'They agree, so the limit is '+L+'.':'They differ, so the two-sided limit does not exist.'}`)}}],
['limit estimation','Estimate a limit numerically',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const k=R(2,6),v=x=>(Math.exp(k*x)-1)/x;
  return{q:`Evaluate <i>f</i>(<i>x</i>) = (e<sup>${k}<i>x</i></sup> − 1)/<i>x</i> at <i>x</i> = ±0.01 and ±0.001 and estimate lim<sub><i>x</i>→0</sub> <i>f</i>(<i>x</i>). Give the whole number the values approach.`,a:k,
  ex:N(`f(0.001) ≈ ${v(.001).toFixed(4)} and f(−0.001) ≈ ${v(-.001).toFixed(4)}; both approach ${k}.`)}}]]},

{id:'2.3',t:'The limit laws',
q:[
['squeeze theorem','For all <i>x</i> ≥ 0, 4<i>x</i> − 9 ≤ <i>f</i>(<i>x</i>) ≤ <i>x</i><sup>2</sup> − 4<i>x</i> + 7. Find lim<sub><i>x</i>→4</sub> <i>f</i>(<i>x</i>).',{n:7},'Both bounds tend to 7 as x → 4 (16 − 9 and 16 − 16 + 7), so f is squeezed to 7.'],
['squeeze theorem,proof','Prove that lim<sub><i>x</i>→0</sub> <i>x</i><sup>2</sup> sin(1/<i>x</i>) = 0.',{proof:[
  'For x ≠ 0, −1 ≤ sin(1/x) ≤ 1.',
  ['Multiply by x<sup>2</sup> ≥ 0: −x<sup>2</sup> ≤ x<sup>2</sup> sin(1/x) ≤ x<sup>2</sup>.',{e:'x^2',show:'<i>x</i><sup>2</sup>'},'Your proof bounded x² sin(1/x) above by a simple function. Which one?'],
  ['lim<sub>x→0</sub> (−x<sup>2</sup>) = 0 and lim<sub>x→0</sub> x<sup>2</sup> = 0.',{n:0},'What do both bounding functions tend to as x → 0?'],
  'The inequalities hold for all x ≠ 0 near 0, so the squeeze theorem applies.',
  'Therefore lim<sub>x→0</sub> x<sup>2</sup> sin(1/x) = 0.']},
 'sin(1/x) has no limit at 0, so the product law cannot be used. Trap the function between two that have the same limit.'],
['limits by simplifying','Find lim<sub><i>x</i>→2</sub> (1/<i>x</i> − 1/2)/(<i>x</i> − 2).',{n:-0.25,show:'−1/4'},'1/x − 1/2 = (2 − x)/(2x), so the quotient is −1/(2x) for x ≠ 2, which tends to −1/4.']],
g:[
['limit laws','Limit laws',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(-3,4),A=R(-5,5),B=R(-5,5),p=R(2,6);
  return{q:`lim<sub><i>x</i>→${a}</sub> <i>f</i>(<i>x</i>) = ${A} and lim<sub><i>x</i>→${a}</sub> <i>g</i>(<i>x</i>) = ${B}. Find lim<sub><i>x</i>→${a}</sub> [${p}<i>f</i>(<i>x</i>) + <i>f</i>(<i>x</i>)<i>g</i>(<i>x</i>)].`.replace(/(→|= )-/g,'$1−'),a:p*A+A*B,
  ex:N(`Sum, constant multiple and product laws: ${p}(${A}) + (${A})(${B}) = ${p*A+A*B}.`)}}],
['limits by simplifying,limit laws','Factor and cancel',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let a=R(-4,4);while(!a)a=R(-4,4);let b=R(-5,5);while(!b||b===-a)b=R(-5,5);const n=MATH.poly([1,b-a,-a*b]);
  return{q:`Find lim<sub><i>x</i>→${String(a).replace('-','−')}</sub> (${n.s})/(<i>x</i> ${a>0?'−':'+'} ${Math.abs(a)}).`,a:a+b,
  ex:N(`The numerator is (x ${a>0?'−':'+'} ${Math.abs(a)})(x ${b<0?'−':'+'} ${Math.abs(b)}). Cancel, then substitute: ${a} + ${b} = ${a+b}.`)}}],
['limits by rationalizing','Rationalize',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const k=R(1,6);
  return{q:`Find lim<sub><i>x</i>→0</sub> (√(<i>x</i> + ${k*k}) − ${k})/<i>x</i>. Give the exact value.`,a:{n:1/(2*k),show:MATH.frac(1,2*k)},
  ex:N(`Multiply top and bottom by √(x + ${k*k}) + ${k}: the quotient becomes 1/(√(x + ${k*k}) + ${k}), which tends to 1/${2*k}.`)}}],
['trigonometric limits','A trigonometric limit',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(2,9);let b=R(2,9);while(b===a)b=R(2,9);
  return{q:`Find lim<sub><i>x</i>→0</sub> sin(${a}<i>x</i>)/(${b}<i>x</i>). Give the exact value.`,a:{n:a/b,show:MATH.frac(a,b)},
  ex:N(`Write it as (${a}/${b}) · sin(${a}x)/(${a}x), and sin(u)/u → 1 as u → 0.`)}}]]},

{id:'2.4',t:'Continuity',
q:[
['types of discontinuity','What kind of discontinuity does <i>f</i>(<i>x</i>) = sin(<i>x</i>)/<i>x</i> have at <i>x</i> = 0? Answer removable, jump or infinite.',{w:['removable','removable discontinuity']},'f(0) is undefined, but sin(x)/x → 1, so defining f(0) = 1 makes f continuous.'],
['types of discontinuity','What kind of discontinuity does <i>f</i>(<i>x</i>) = (<i>x</i> − 1)/|<i>x</i> − 1| have at <i>x</i> = 1? Answer removable, jump or infinite.',{w:['jump','jump discontinuity']},'f = −1 for x < 1 and f = 1 for x > 1. Both one-sided limits exist but differ.'],
['continuity,domain and range','On what set is <i>f</i>(<i>x</i>) = √(4 − <i>x</i>)/(<i>x</i> + 1) continuous? Give an interval or a union of intervals.',{iv:'(-inf,-1) U (-1,4]',show:'(−∞, −1) ∪ (−1, 4]'},'Roots and quotients of continuous functions are continuous where defined: need 4 − x ≥ 0 and x ≠ −1.'],
['intermediate value theorem','<i>f</i> is continuous on [1, 5], <i>f</i>(1) = −2 and <i>f</i>(5) = 6. Must there be a <i>c</i> in (1, 5) with <i>f</i>(<i>c</i>) = 3? Answer yes or no.',{w:['yes']},'3 lies between −2 and 6, so the intermediate value theorem guarantees such a c.']],
g:[
['types of discontinuity,continuity','Classify a discontinuity',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const t=R(0,2),a=R(-3,4)||2,A=String(a).replace('-','−'),xa=`<i>x</i> ${a>0?'−':'+'} ${Math.abs(a)}`;let q,ex;
  if(t===0){let b=R(-5,5);while(!b||b===-a)b=R(-5,5);q=`<i>f</i>(<i>x</i>) = (${MATH.poly([1,b-a,-a*b]).s})/(${xa})`;ex=`The factor ${xa} cancels, so the limit at ${A} exists (it is ${a+b}) while f(${A}) is undefined.`.replace(/is -/,'is −')}
  else if(t===1){const p=R(-4,4);let r=R(-4,4);while(r===p)r=R(-4,4);q=`<i>f</i>(<i>x</i>) = ${MATH.poly([1,p]).s} for <i>x</i> < ${A} and <i>f</i>(<i>x</i>) = ${MATH.poly([1,r]).s} for <i>x</i> ≥ ${A}`;ex=N(`The one-sided limits ${a+p} and ${a+r} both exist but differ.`)}
  else{const c=R(1,5);q=`<i>f</i>(<i>x</i>) = ${c}/(${xa})${R(0,1)?'<sup>2</sup>':''}`;ex=`The denominator tends to 0 and the numerator does not, so f is unbounded near ${A}.`}
  return{q:`What kind of discontinuity does ${q} have at <i>x</i> = ${A}? Answer removable, jump or infinite.`,a:{w:[['removable','removable discontinuity'],['jump','jump discontinuity'],['infinite','infinite discontinuity']][t]},ex}}],
['continuity','Make a piecewise function continuous',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(2,4);let k=R(-4,5);while(!k)k=R(-4,5);const b=a*a-k*(a-1);
  return{q:`Find <i>k</i> so that <i>f</i> is continuous everywhere, where <i>f</i>(<i>x</i>) = <i>kx</i>${b?(b>0?' + ':' − ')+Math.abs(b):''} for <i>x</i> < ${a} and <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> + <i>k</i> for <i>x</i> ≥ ${a}.`,a:k,
  ex:N(`The pieces must meet at x = ${a}: ${a}k${b?` ${b<0?'−':'+'} ${Math.abs(b)}`:''} = ${a*a} + k, so ${a===2?'':`${a-1}k = ${a*a-b}, so `}k = ${k}.`)}}],
['intermediate value theorem','Locate a zero',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');let p,q,r;do{p=R(1,5);q=R(3,60);let lo=0,hi=10;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(m*m*m+p*m-q<0)lo=m;else hi=m}r=lo}while(Math.abs(r-Math.round(r))<.05);
  const n=Math.floor(r),f=x=>x**3+p*x-q;
  return{q:`<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> + ${p===1?'':p}<i>x</i> − ${q} is increasing and has one zero. Use the intermediate value theorem to find the integer <i>n</i> with the zero between <i>n</i> and <i>n</i> + 1.`,a:n,
  ex:N(`f(${n}) = ${f(n)} < 0 and f(${n+1}) = ${f(n+1)} > 0, and f is continuous, so it crosses 0 in (${n}, ${n+1}).`)}}]]},

{id:'2.5',t:'The precise definition of a limit',
q:[
['epsilon-delta,limit definition','For lim<sub><i>x</i>→4</sub> (5<i>x</i> − 3) = 17, the largest δ that works for every ε is a multiple of ε. Give δ in terms of ε.',{e:'ε/5',v:'ε',d:[.01,2],show:'ε/5'},'|(5x − 3) − 17| = 5|x − 4|, which is below ε exactly when |x − 4| < ε/5.'],
['epsilon-delta,limit definition,proof','Prove from the definition that lim<sub><i>x</i>→2</sub> (3<i>x</i> − 1) = 5.',{proof:[
  'Let ε > 0 be arbitrary.',
  ['Choose δ = ε/3.',{e:'ε/3',v:'ε',d:[.01,2],show:'ε/3'},'What δ did your proof choose? Give it in terms of ε.'],
  'Suppose 0 < |x − 2| < δ.',
  ['Then |(3x − 1) − 5| = |3x − 6| = 3|x − 2|.',{n:3},'Your proof rewrote |(3x − 1) − 5| as a number times |x − 2|. What number?'],
  'So |(3x − 1) − 5| = 3|x − 2| < 3δ = ε.',
  'Since ε was arbitrary, the limit is 5 by the definition.']},
 'Work backwards from |f(x) − L| < ε to find δ, then write the proof forwards: take ε, choose δ, assume |x − a| < δ, and reach |f(x) − L| < ε.'],
['limit definition','Some δ works for a given ε. Does every smaller positive δ also work for that ε? Answer yes or no.',{w:['yes']},'A smaller δ allows fewer x, all of which were already allowed, so |f(x) − L| < ε still holds for them.'],
['epsilon-delta,limit definition','For lim<sub><i>x</i>→1</sub> 2<i>x</i> = 2 and ε = 0.1, someone takes δ = 0.08. Does this δ work? Answer yes or no.',{w:['no']},'|2x − 2| = 2|x − 1| can be as large as 0.16 when |x − 1| < 0.08, which is not below 0.1. δ must be at most 0.05.']],
g:[
['epsilon-delta,limit definition','Delta for a given epsilon',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const m=R(2,9),eps=[.1,.05,.01,.2][R(0,3)];
  return{q:`For lim<sub><i>x</i>→1</sub> ${m}<i>x</i> = ${m}, find the largest δ that guarantees |${m}<i>x</i> − ${m}| < ${eps} whenever |<i>x</i> − 1| < δ.`,a:{n:eps/m,tol:1e-6},ex:N(`|${m}x − ${m}| = ${m}|x − 1| < ${eps} exactly when |x − 1| < ${eps}/${m} = ${+(eps/m).toFixed(5)}.`)}}],
['epsilon-delta,limit definition','Delta for a linear function',()=>{let m=R(-9,9);while(Math.abs(m)<2)m=R(-9,9);let a=R(-3,4);while(!a)a=R(-3,4);let b=R(-6,6);while(!b||m*a+b===0)b=R(-6,6);
  const L=m*a+b,f=MATH.poly([m,b]).s,M=Math.abs(m),A=String(a).replace('-','−'),Ls=String(L).replace('-','−'),xa=`<i>x</i> ${a>0?'−':'+'} ${Math.abs(a)}`,fL=L?`${f} ${L<0?'+':'−'} ${Math.abs(L)}`:f;
  return{q:`For lim<sub><i>x</i>→${A}</sub> (${f}) = ${Ls}, give the largest δ, in terms of ε, such that 0 < |${xa}| < δ implies |(${f}) − ${L<0?'('+Ls+')':Ls}| < ε.`,
  a:{e:`ε/${M}`,v:'ε',d:[.01,2],show:`ε/${M}`},ex:`|(${f}) − ${L<0?'('+Ls+')':Ls}| = |${fL}| = ${M}|${xa}|, which is below ε exactly when |${xa}| < ε/${M}.`}}],
['epsilon-delta,limit definition','Delta for a quadratic',()=>{const N=s=>s.replace(/\+ -/g,'− ').replace(/− -/g,'+ ').replace(/-(?=[\d(])/g,'−');const a=R(2,6),k=2*a+1;
  return{q:`To prove lim<sub><i>x</i>→${a}</sub> <i>x</i><sup>2</sup> = ${a*a}, write |<i>x</i><sup>2</sup> − ${a*a}| = |<i>x</i> − ${a}| · |<i>x</i> + ${a}|. First require |<i>x</i> − ${a}| < 1; this bounds |<i>x</i> + ${a}| by a constant <i>k</i>, and δ = min(1, ε/<i>k</i>) works. What is the smallest such <i>k</i>?`,a:k,
  ex:N(`|x − ${a}| < 1 means ${a-1} < x < ${a+1}, so ${2*a-1} < x + ${a} < ${k}. Then |x² − ${a*a}| < ${k}|x − ${a}| < ${k} · ε/${k} = ε.`)}}]]}
);

// ---- Chapter 3 ----
SECS.push(
{id:'3.1',t:'Defining the derivative',
q:[
['derivative definition,proof','Prove from the limit definition that the derivative of <i>x</i><sup>2</sup> is 2<i>x</i>.',{proof:[
  'For f(<i>x</i>) = <i>x</i><sup>2</sup>, the definition gives f′(<i>x</i>) = lim<sub><i>h</i>→0</sub> ((<i>x</i> + <i>h</i>)<sup>2</sup> − <i>x</i><sup>2</sup>)/<i>h</i>.',
  ['Expanding, (<i>x</i> + <i>h</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>x</i><sup>2</sup> + 2<i>xh</i> + <i>h</i><sup>2</sup> − <i>x</i><sup>2</sup> = 2<i>xh</i> + <i>h</i><sup>2</sup>.',{e:'2*x*h+h^2',v:'x,h',show:'2<i>xh</i> + <i>h</i><sup>2</sup>'},'Your proof expanded (x + h)² − x². What did it simplify to? Give an expression in x and h.'],
  ['For <i>h</i> ≠ 0, (2<i>xh</i> + <i>h</i><sup>2</sup>)/<i>h</i> = 2<i>x</i> + <i>h</i>.',{e:'2x+h',v:'x,h',show:'2<i>x</i> + <i>h</i>'},'What is the difference quotient after cancelling h? Give an expression in x and h.'],
  'Cancelling <i>h</i> is allowed because the limit as <i>h</i> → 0 only uses values <i>h</i> ≠ 0.',
  ['So f′(<i>x</i>) = lim<sub><i>h</i>→0</sub> (2<i>x</i> + <i>h</i>) = 2<i>x</i>.',{e:'2x'},'What does the limit as h → 0 give?']]},
 'Write the difference quotient, expand and simplify the top, cancel h (allowed since h ≠ 0 inside the limit), then let h → 0.'],
['difference quotient,derivative definition','For f(<i>x</i>) = <i>x</i><sup>2</sup> − 3<i>x</i>, simplify the difference quotient (f(<i>x</i> + <i>h</i>) − f(<i>x</i>))/<i>h</i> for <i>h</i> ≠ 0. Give an expression in <i>x</i> and <i>h</i>.',{e:'2x+h-3',v:'x,h'},'The top is (x + h)² − 3(x + h) − x² + 3x = 2xh + h² − 3h; dividing by h leaves 2x + h − 3.'],
['tangent line,derivative definition','Find the equation of the tangent line to <i>y</i> = <i>x</i><sup>2</sup> at <i>x</i> = 2.',{e:'4x-4',show:'<i>y</i> = 4<i>x</i> − 4'},'The slope is f′(2) = 2·2 = 4 and the point is (2, 4), so y − 4 = 4(x − 2), that is y = 4x − 4.'],
['derivative definition,difference quotient','The limit lim<sub><i>h</i>→0</sub> ((3 + <i>h</i>)<sup>2</sup> − 9)/<i>h</i> is f′(<i>a</i>) for f(<i>x</i>) = <i>x</i><sup>2</sup>. What is <i>a</i>?',{n:3},'It has the form (f(a + h) − f(a))/h with f(x) = x² and f(a) = 9, so a = 3 (and the limit is f′(3) = 6).']],
g:[
['average rate of change,secant slope','Secant slope',()=>{const a=R(1,3),b=R(-4,4),c=R(-5,5),x1=R(-2,2),x2=x1+R(1,4),p=MATH.poly([a,b,c]),f=x=>a*x*x+b*x+c;
  return{q:`f(<i>x</i>) = ${p.s}. Find the slope of the secant line through the points of the graph at <i>x</i> = ${x1} and <i>x</i> = ${x2}.`,a:a*(x1+x2)+b,
  ex:`(f(${x2}) − f(${x1}))/(${x2} − (${x1})) = (${f(x2)} − (${f(x1)}))/${x2-x1} = ${a*(x1+x2)+b}.`}}],
['derivative definition,difference quotient','Derivative at a point from the definition',()=>{const a=R(1,4)*(R(0,1)?1:-1),b=R(-6,6),c=R(-5,5),k=R(-3,3),p=MATH.poly([a,b,c]);
  return{q:`Use the limit definition to find f′(${k}) for f(<i>x</i>) = ${p.s}.`,a:2*a*k+b,
  ex:`(f(${k} + h) − f(${k}))/h simplifies to ${2*a*k+b} ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}h, which tends to ${2*a*k+b} as h → 0.`}}],
['tangent line,derivative definition','Tangent line to a parabola',()=>{const a=R(1,3)*(R(0,1)?1:-1),b=R(-5,5),c=R(-5,5),k=R(-3,3),p=MATH.poly([a,b,c]),m=2*a*k+b,fk=a*k*k+b*k+c,ln=MATH.poly([m,fk-m*k]);
  return{q:`Find the equation of the tangent line to <i>y</i> = ${p.s} at <i>x</i> = ${k}.`,a:{e:ln.e,show:'<i>y</i> = '+ln.s},
  ex:`The slope is f′(${k}) = ${m} and the point is (${k}, ${fk}), so y = ${m}(x − (${k})) + ${fk} = ${ln.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}.`}}]]},

{id:'3.2',t:'The derivative as a function',
q:[
['derivative function,derivative definition','Use the limit definition to find f′(<i>x</i>) for f(<i>x</i>) = √<i>x</i>.',{e:'1/(2*sqrt(x))',d:[.2,3],show:'1/(2√<i>x</i>)'},'Multiply (√(x + h) − √x)/h by (√(x + h) + √x)/(√(x + h) + √x) to get 1/(√(x + h) + √x), which tends to 1/(2√x).'],
['derivative function,derivative definition','Use the limit definition to find f′(<i>x</i>) for f(<i>x</i>) = 1/<i>x</i>.',{e:'-1/x^2',d:[.3,3]},'(1/(x + h) − 1/x)/h = −h/(x(x + h)h) = −1/(x(x + h)), which tends to −1/x².'],
['differentiability','At which <i>x</i>-value is f(<i>x</i>) = |<i>x</i> − 2| continuous but not differentiable?',{n:2},'The graph has a corner at x = 2: the slope is −1 just to the left and 1 just to the right, so the two one-sided limits of the difference quotient differ.'],
['differentiability','If f is differentiable at <i>a</i>, must f be continuous at <i>a</i>? Answer yes or no.',{w:['yes']},'Differentiable implies continuous: f(a + h) − f(a) = h · (f(a + h) − f(a))/h → 0 · f′(a) = 0. The converse fails (|x| at 0).']],
g:[
['derivative function,derivative definition','Derivative function of a quadratic',()=>{const a=R(1,5)*(R(0,1)?1:-1),b=R(-7,7),c=R(-9,9),p=MATH.poly([a,b,c]),d=MATH.poly([2*a,b]);
  return{q:`Use the limit definition to find f′(<i>x</i>) for f(<i>x</i>) = ${p.s}.`,a:{e:d.e,show:d.s},
  ex:`The difference quotient simplifies to ${d.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')} ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}h, so f′(x) = ${d.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}.`}}],
['second derivative,derivative function','Second derivative of a cubic',()=>{const a=R(1,4)*(R(0,1)?1:-1),b=R(-6,6),c=R(-6,6),d0=R(-9,9),p=MATH.poly([a,b,c,d0]),f1=MATH.poly([3*a,2*b,c]),f2=MATH.poly([6*a,2*b]);
  return{q:`f(<i>x</i>) = ${p.s}. Find f″(<i>x</i>).`,a:{e:f2.e,show:f2.s},ex:`f′(x) = ${f1.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}, and differentiating again gives f″(x) = ${f2.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}.`}}],
['differentiability,derivative function','Making a piecewise function differentiable',()=>{const c=R(1,3),k=R(1,3)*(R(0,1)?1:-1),a=2*c*k,b=-c*k*k,cx=c===1?'':c;
  return{q:`f(<i>x</i>) = ${cx}<i>x</i><sup>2</sup> for <i>x</i> ≤ ${k}, and f(<i>x</i>) = <i>ax</i> + <i>b</i> for <i>x</i> > ${k}. Find the <i>a</i> and <i>b</i> that make f differentiable at <i>x</i> = ${k}. Give <i>a</i> and <i>b</i> separated by a comma, in that order.`,
  a:{l:[a,b]},ex:`The slopes must match: a = ${2*c}·(${k}) = ${a}. The values must match too (continuity): ${a}·(${k}) + b = ${c*k*k}, so b = ${b}.`}}]]},

{id:'3.3',t:'Differentiation rules',
q:[
['product rule','Differentiate f(<i>x</i>) = (<i>x</i><sup>2</sup> + 1)(<i>x</i><sup>3</sup> − 2<i>x</i>).',{e:'5x^4-3x^2-2'},'Product rule: 2x(x³ − 2x) + (x² + 1)(3x² − 2) = 5x⁴ − 3x² − 2 (or expand first: x⁵ − x³ − 2x).'],
['quotient rule','Differentiate f(<i>x</i>) = (2<i>x</i> + 1)/(<i>x</i> − 3).',{e:'-7/(x-3)^2'},'Quotient rule: (2(x − 3) − (2x + 1)·1)/(x − 3)² = −7/(x − 3)².'],
['power rule','Differentiate f(<i>x</i>) = 4/<i>x</i><sup>3</sup> + √<i>x</i>.',{e:'-12/x^4+1/(2*sqrt(x))',d:[.2,3],show:'−12/<i>x</i><sup>4</sup> + 1/(2√<i>x</i>)'},'Write f(x) = 4x⁻³ + x^(1/2); the power rule gives −12x⁻⁴ + (1/2)x^(−1/2).'],
['tangent line,power rule','Find the equation of the tangent line to <i>y</i> = <i>x</i><sup>3</sup> − 2<i>x</i> + 1 at <i>x</i> = 1.',{e:'x-1',show:'<i>y</i> = <i>x</i> − 1'},'y′ = 3x² − 2 is 1 at x = 1, and y(1) = 0, so y = 1·(x − 1) = x − 1.'],
['horizontal tangent,power rule','At which <i>x</i>-values does <i>y</i> = <i>x</i><sup>3</sup> − 3<i>x</i><sup>2</sup> − 9<i>x</i> + 2 have a horizontal tangent line? Give the <i>x</i>-values separated by commas.',{l:[-1,3],set:1},'Horizontal tangent means y′ = 0: 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0, so x = −1 or x = 3.']],
g:[
['derivative,power rule','Derivative at a point',()=>{let a=R(2,6),n=R(2,4),x=R(1,3);return{q:`f(x) = ${a}x<sup>${n}</sup>. Find f′(${x}).`,a:a*n*x**(n-1),ex:`f′(x) = ${a*n}x<sup>${n-1}</sup>, so f′(${x}) = ${a*n*x**(n-1)}.`}},'ca1-g3ewc4g'],
['power rule','Derivative of a polynomial',()=>{const n=R(3,4),cs=[R(1,5)*(R(0,1)?1:-1)];for(let i=0;i<n;i++)cs.push(R(-8,8));const p=MATH.poly(cs),d=MATH.poly(cs.slice(0,-1).map((c,i)=>c*(n-i)));
  return{q:`Differentiate f(<i>x</i>) = ${p.s}.`,a:{e:d.e,show:d.s},ex:`Differentiate term by term with the power rule (the constant term drops out): f′(x) = ${d.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}.`}}],
['product rule,quotient rule','Product or quotient from values',()=>{const a=R(1,4),p=R(-5,5),p1=R(-5,5),q=[1,2,-2,3,4,-1][R(0,5)],q1=R(-5,5),prod=R(0,1);
  const tbl=`f(${a}) = ${p}, f′(${a}) = ${p1}, g(${a}) = ${q}, g′(${a}) = ${q1}.`;
  if(prod)return{q:`${tbl} Find (fg)′(${a}).`,a:p1*q+p*q1,ex:`(fg)′ = f′g + fg′ = (${p1})(${q}) + (${p})(${q1}) = ${p1*q+p*q1}.`};
  const N=p1*q-p*q1,D=q*q;return{q:`${tbl} Find (f/g)′(${a}). Give the exact value.`,a:{n:N/D,show:MATH.frac(N,D)},ex:`(f/g)′ = (f′g − fg′)/g² = ((${p1})(${q}) − (${p})(${q1}))/${D} = ${MATH.frac(N,D)}.`}}]]},

{id:'3.4',t:'Derivatives as rates of change',
q:[
['velocity,rates of change','A ball’s height is <i>s</i>(<i>t</i>) = −16<i>t</i><sup>2</sup> + 64<i>t</i> + 5 feet after <i>t</i> seconds. At what time is it highest? Give <i>t</i> in seconds.',{n:2},'At the top the velocity is 0: s′(t) = −32t + 64 = 0 gives t = 2.'],
['velocity,rates of change','A particle’s position is <i>s</i>(<i>t</i>) = <i>t</i><sup>3</sup> − 6<i>t</i><sup>2</sup> + 9<i>t</i> meters. At which times is it at rest? Give the <i>t</i>-values separated by commas.',{l:[1,3],set:1},'At rest means v(t) = 0: 3t² − 12t + 9 = 3(t − 1)(t − 3) = 0, so t = 1 and t = 3.'],
['velocity,rates of change','For the particle with <i>s</i>(<i>t</i>) = <i>t</i><sup>3</sup> − 6<i>t</i><sup>2</sup> + 9<i>t</i>, <i>t</i> ≥ 0, on what interval of time does it move in the negative direction? Give the answer as an interval.',{iv:'(1,3)'},'It moves in the negative direction where v(t) = 3(t − 1)(t − 3) < 0, which is between the roots: 1 < t < 3.'],
['marginal cost,rates of change','Making <i>x</i> items costs <i>C</i>(<i>x</i>) = 0.01<i>x</i><sup>2</sup> + 5<i>x</i> + 200 dollars. Find the marginal cost <i>C</i>′(100), which estimates the cost of the 101st item.',{n:7},'C′(x) = 0.02x + 5, so C′(100) = 7 dollars per item. (The exact cost C(101) − C(100) is 7.01.)']],
g:[
['velocity,rates of change','Velocity at a time',()=>{const a=R(1,3),b=R(-6,6),c=R(-9,9),d=R(0,10),t0=R(1,4),p=MATH.poly([a,b,c,d],'t'),v=MATH.poly([3*a,2*b,c],'t');
  return{q:`A particle’s position is <i>s</i>(<i>t</i>) = ${p.s} meters at time <i>t</i> seconds. Find its velocity at <i>t</i> = ${t0}.`,a:3*a*t0*t0+2*b*t0+c,
  ex:`v(t) = s′(t) = ${v.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}, so v(${t0}) = ${3*a*t0*t0+2*b*t0+c} m/s.`}}],
['acceleration,second derivative','Acceleration at a time',()=>{const a=R(1,3)*(R(0,1)?1:-1),b=R(-6,6),c=R(-9,9),t0=R(0,4),p=MATH.poly([a,b,c,0],'t'),acc=MATH.poly([6*a,2*b],'t');
  return{q:`A particle’s position is <i>s</i>(<i>t</i>) = ${p.s} meters at time <i>t</i> seconds. Find its acceleration at <i>t</i> = ${t0}.`,a:6*a*t0+2*b,
  ex:`Acceleration is the second derivative: a(t) = s″(t) = ${acc.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}, so a(${t0}) = ${6*a*t0+2*b} m/s².`}}],
['average rate of change,velocity','Average velocity over a time interval',()=>{const a=R(1,5)*(R(0,1)?1:-1),b=R(-8,8),c=R(0,20),t1=R(0,3),t2=t1+R(1,3),p=MATH.poly([a,b,c],'t'),s=t=>a*t*t+b*t+c;
  return{q:`An object’s position is <i>s</i>(<i>t</i>) = ${p.s} meters at time <i>t</i> seconds. Find its average velocity from <i>t</i> = ${t1} to <i>t</i> = ${t2}.`,a:a*(t1+t2)+b,
  ex:`Average velocity = (s(${t2}) − s(${t1}))/(${t2} − ${t1}) = (${s(t2)} − (${s(t1)}))/${t2-t1} = ${a*(t1+t2)+b} m/s.`}}]]},

{id:'3.5',t:'Derivatives of trigonometric functions',
q:[
['trig derivatives,product rule','Differentiate <i>y</i> = <i>x</i><sup>2</sup> sin <i>x</i>.',{e:'2x sin(x)+x^2 cos(x)'},'Product rule with (sin x)′ = cos x: y′ = 2x sin x + x² cos x.'],
['trig derivatives,quotient rule','Differentiate <i>y</i> = sin <i>x</i>/(1 + cos <i>x</i>) and simplify.',{e:'1/(1+cos(x))'},'The top of the quotient rule is cos x(1 + cos x) + sin²x = cos x + 1, so y′ = (1 + cos x)/(1 + cos x)² = 1/(1 + cos x).'],
['tangent line,trig derivatives','Find the equation of the tangent line to <i>y</i> = tan <i>x</i> at <i>x</i> = π/4.',{e:'2x+1-pi/2',show:'<i>y</i> = 2<i>x</i> + 1 − π/2'},'y′ = sec²x = 2 at π/4, and tan(π/4) = 1, so y = 2(x − π/4) + 1.'],
['higher derivatives,trig derivatives','Find the 99th derivative of sin <i>x</i>.',{e:'-cos(x)'},'The derivatives of sin x repeat every 4: cos x, −sin x, −cos x, sin x. Since 99 = 4·24 + 3, the 99th is the 3rd: −cos x.'],
['horizontal tangent,trig derivatives','At which <i>x</i> in [0, 2π] does <i>y</i> = <i>x</i> + 2 sin <i>x</i> have a horizontal tangent line? Give the exact values separated by commas.',{l:[2*Math.PI/3,4*Math.PI/3],set:1,show:'2π/3, 4π/3'},'y′ = 1 + 2 cos x = 0 when cos x = −1/2, that is x = 2π/3 or 4π/3.']],
g:[
['trig derivatives','Derivative of a trig combination',()=>{const a=R(2,7),b=R(2,7),c=R(2,7);
  if(R(0,1))return{q:`Differentiate <i>y</i> = ${a} sin <i>x</i> − ${b} cos <i>x</i> + ${c} sec <i>x</i>.`,a:{e:`${a}cos(x)+${b}sin(x)+${c}sec(x)tan(x)`},ex:`(sin x)′ = cos x, (cos x)′ = −sin x, (sec x)′ = sec x tan x, so y′ = ${a} cos x + ${b} sin x + ${c} sec x tan x.`};
  return{q:`Differentiate <i>y</i> = ${a} cot <i>x</i> + ${b} csc <i>x</i>.`,a:{e:`-${a}csc(x)^2-${b}csc(x)cot(x)`,show:`−${a} csc<sup>2</sup><i>x</i> − ${b} csc <i>x</i> cot <i>x</i>`},ex:`(cot x)′ = −csc²x and (csc x)′ = −csc x cot x, so y′ = −${a} csc²x − ${b} csc x cot x.`}}],
['trig derivatives','Trig derivative at a point',()=>{const a=R(-5,5),b=R(1,6),c=R(1,6),j=R(0,3),X=['0','π/2','π','3π/2'][j],cs=[1,0,-1,0][j],sn=[0,1,0,-1][j],v=a+b*cs-c*sn;
  return{q:`f(<i>x</i>) = ${a?a+'<i>x</i> + ':''}${b} sin <i>x</i> + ${c} cos <i>x</i>. Find f′(${X}).`,a:v,ex:`f′(x) = ${a?a+' + ':''}${b} cos x − ${c} sin x; at x = ${X}, cos x = ${cs} and sin x = ${sn}, so f′(${X}) = ${v}.`}}],
['second derivative,trig derivatives','Second derivative with trig',()=>{const a=R(1,6),b=R(1,4);
  return{q:`f(<i>x</i>) = ${a} sin <i>x</i> + ${b===1?'':b}<i>x</i> cos <i>x</i>. Find f″(<i>x</i>).`,a:{e:`-${a+2*b}sin(x)-${b}x cos(x)`,show:`−${a+2*b} sin <i>x</i> − ${b===1?'':b}<i>x</i> cos <i>x</i>`},
  ex:`f′(x) = ${a+b} cos x − ${b}x sin x, and f″(x) = −${a+b} sin x − ${b} sin x − ${b}x cos x = −${a+2*b} sin x − ${b}x cos x.`}}]]},

{id:'3.6',t:'The chain rule',
q:[
['chain rule,trig derivatives','Differentiate sin(<i>x</i><sup>2</sup>).',{e:'2x cos(x^2)'},'Chain rule: the outer derivative cos(x²) times the inner derivative 2x gives 2x cos(x²).','ca1-1faht97'],
['chain rule','Differentiate <i>y</i> = √(<i>x</i><sup>2</sup> + 9).',{e:'x/sqrt(x^2+9)',show:'<i>x</i>/√(<i>x</i><sup>2</sup> + 9)'},'y = (x² + 9)^(1/2), so y′ = (1/2)(x² + 9)^(−1/2) · 2x = x/√(x² + 9).'],
['chain rule,trig derivatives','Differentiate <i>y</i> = cos<sup>3</sup>(2<i>x</i>).',{e:'-6cos(2x)^2 sin(2x)',show:'−6 cos<sup>2</sup>(2<i>x</i>) sin(2<i>x</i>)'},'Three layers: 3cos²(2x) · (−sin(2x)) · 2 = −6 cos²(2x) sin(2x).'],
['tangent line,chain rule','Find the equation of the tangent line to <i>y</i> = (<i>x</i><sup>2</sup> − 3)<sup>4</sup> at <i>x</i> = 2.',{e:'16x-31',show:'<i>y</i> = 16<i>x</i> − 31'},'y′ = 4(x² − 3)³ · 2x is 4·1·4 = 16 at x = 2, and y(2) = 1, so y = 16(x − 2) + 1 = 16x − 31.']],
g:[
['chain rule','Power of a polynomial',()=>{const a=R(1,3),b=R(1,6)*(R(0,1)?1:-1),n=R(3,5),ins=MATH.poly([a,0,b]);
  return{q:`Differentiate <i>y</i> = (${ins.s})<sup>${n}</sup>.`,a:{e:`${2*a*n}*x*(${ins.e})^${n-1}`,show:`${2*a*n}<i>x</i>(${ins.s})<sup>${n-1}</sup>`},
  ex:`Outer: ${n}(${ins.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')})^${n-1}; inner derivative: ${2*a}x. Multiply: ${2*a*n}x(${ins.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')})^${n-1}.`}}],
['chain rule','Chain rule from values',()=>{const a=R(0,3),b=R(-3,3),m=R(-4,5)||2,k=R(-4,5)||3,fa=R(-3,3)||1,n=R(2,3);
  if(R(0,1))return{q:`g(${a}) = ${b}, g′(${a}) = ${m}, and f′(${b}) = ${k}. Find h′(${a}) for h(<i>x</i>) = f(g(<i>x</i>)).`,a:k*m,ex:`h′(${a}) = f′(g(${a})) · g′(${a}) = f′(${b}) · ${m} = ${k}·${m} = ${k*m}.`};
  return{q:`f(${a}) = ${fa} and f′(${a}) = ${k}. Find h′(${a}) for h(<i>x</i>) = (f(<i>x</i>))<sup>${n}</sup>.`,a:n*fa**(n-1)*k,ex:`h′(x) = ${n}(f(x))^${n-1} · f′(x), so h′(${a}) = ${n}·(${fa})^${n-1}·${k} = ${n*fa**(n-1)*k}.`}}],
['chain rule,trig derivatives','Trig of a power',()=>{const A=R(1,5),B=R(2,4),n=R(2,3),C=A*B*n,sin=R(0,1),xn=n-1===1?'<i>x</i>':`<i>x</i><sup>${n-1}</sup>`;
  if(sin)return{q:`Differentiate <i>y</i> = ${A===1?'':A} sin(${B}<i>x</i><sup>${n}</sup>).`,a:{e:`${C}x^${n-1}cos(${B}x^${n})`,show:`${C}${xn} cos(${B}<i>x</i><sup>${n}</sup>)`},ex:`The outer derivative ${A} cos(${B}x^${n}) times the inner derivative ${B*n}x^${n-1} gives ${C}x^${n-1} cos(${B}x^${n}).`};
  return{q:`Differentiate <i>y</i> = ${A===1?'':A} cos(${B}<i>x</i><sup>${n}</sup>).`,a:{e:`-${C}x^${n-1}sin(${B}x^${n})`,show:`−${C}${xn} sin(${B}<i>x</i><sup>${n}</sup>)`},ex:`The outer derivative −${A} sin(${B}x^${n}) times the inner derivative ${B*n}x^${n-1} gives −${C}x^${n-1} sin(${B}x^${n}).`}}]]},

{id:'3.7',t:'Derivatives of inverse functions',
q:[
['inverse trig derivatives,chain rule','Differentiate <i>y</i> = arcsin(<i>x</i><sup>2</sup>).',{e:'2x/sqrt(1-x^4)',d:[-.9,.9],show:'2<i>x</i>/√(1 − <i>x</i><sup>4</sup>)'},'(arcsin u)′ = u′/√(1 − u²) with u = x², so y′ = 2x/√(1 − x⁴).'],
['inverse trig derivatives','Differentiate <i>y</i> = arcsin <i>x</i> + arccos <i>x</i> on (−1, 1).',{e:'0',d:[-.9,.9]},'The derivatives are 1/√(1 − x²) and −1/√(1 − x²), which cancel: the sum is the constant π/2.'],
['inverse function derivative','f(<i>x</i>) = <i>x</i><sup>3</sup> + <i>x</i> and g = f<sup>−1</sup>. Find g′(2).',{n:.25,show:'1/4'},'f(1) = 2, so g(2) = 1 and g′(2) = 1/f′(1) = 1/(3·1² + 1) = 1/4.'],
['tangent line,inverse trig derivatives','Find the equation of the tangent line to <i>y</i> = arctan <i>x</i> at <i>x</i> = 1.',{e:'x/2-1/2+pi/4',show:'<i>y</i> = <i>x</i>/2 − 1/2 + π/4'},'y′ = 1/(1 + x²) = 1/2 at x = 1, and arctan 1 = π/4, so y = (1/2)(x − 1) + π/4.']],
g:[
['inverse function derivative','Inverse derivative from values',()=>{const a=R(-3,4),b=R(-5,9),m=[1,2,3,4,5,-2,-3,6][R(0,7)];
  return{q:`f is differentiable and invertible, f(${a}) = ${b} and f′(${a}) = ${m}. Find (f<sup>−1</sup>)′(${b}).`,a:{n:1/m,show:MATH.frac(1,m)},
  ex:`f⁻¹(${b}) = ${a}, so (f⁻¹)′(${b}) = 1/f′(${a}) = ${MATH.frac(1,m)}.`}}],
['inverse function derivative','Inverse of a cubic',()=>{const k=R(1,5),c=R(-4,4),a=R(-2,2),b=a**3+k*a+c,p=MATH.poly([1,0,k,c]),d=3*a*a+k;
  return{q:`f(<i>x</i>) = ${p.s} is invertible; let g = f<sup>−1</sup>. Find g′(${b}).`,a:{n:1/d,show:MATH.frac(1,d)},
  ex:`f(${a}) = ${b}, so g(${b}) = ${a} and g′(${b}) = 1/f′(${a}) = 1/(3·(${a})² + ${k}) = ${MATH.frac(1,d)}.`}}],
['inverse trig derivatives,chain rule','Inverse trig with a chain',()=>{const a=R(2,5),j=R(0,2);
  if(j===0)return{q:`Differentiate <i>y</i> = arctan(${a}<i>x</i>).`,a:{e:`${a}/(1+${a*a}x^2)`},ex:`(arctan u)′ = u′/(1 + u²) with u = ${a}x: y′ = ${a}/(1 + ${a*a}x²).`};
  if(j===1)return{q:`Differentiate <i>y</i> = arcsin(<i>x</i>/${a}) on (−${a}, ${a}).`,a:{e:`1/sqrt(${a*a}-x^2)`,d:[-.9*a,.9*a],show:`1/√(${a*a} − <i>x</i><sup>2</sup>)`},ex:`(arcsin u)′ = u′/√(1 − u²) with u = x/${a}: (1/${a})/√(1 − x²/${a*a}) = 1/√(${a*a} − x²).`};
  return{q:`Differentiate <i>y</i> = arccos(${a}<i>x</i>) on (−1/${a}, 1/${a}).`,a:{e:`-${a}/sqrt(1-${a*a}x^2)`,d:[-.9/a,.9/a],show:`−${a}/√(1 − ${a*a}<i>x</i><sup>2</sup>)`},ex:`(arccos u)′ = −u′/√(1 − u²) with u = ${a}x: y′ = −${a}/√(1 − ${a*a}x²).`}}]]},

{id:'3.8',t:'Implicit differentiation',
q:[
['implicit differentiation','Find d<i>y</i>/d<i>x</i> for <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 25. Give an expression in <i>x</i> and <i>y</i>.',{e:'-x/y',v:'x,y'},'Differentiate both sides, treating y as a function of x: 2x + 2y y′ = 0, so y′ = −x/y.'],
['implicit differentiation','Find d<i>y</i>/d<i>x</i> for <i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = 6<i>xy</i>. Give an expression in <i>x</i> and <i>y</i>.',{e:'(2y-x^2)/(y^2-2x)',v:'x,y'},'3x² + 3y² y′ = 6y + 6x y′ (product rule on the right), so y′(3y² − 6x) = 6y − 3x² and y′ = (2y − x²)/(y² − 2x).'],
['implicit differentiation','The point (1, 2) is on <i>x</i><sup>2</sup> + <i>xy</i> + <i>y</i><sup>2</sup> = 7. Find d<i>y</i>/d<i>x</i> there.',{n:-.8,show:'−4/5'},'2x + y + x y′ + 2y y′ = 0, so y′ = −(2x + y)/(x + 2y) = −4/5 at (1, 2).'],
['implicit differentiation,second derivative','Find d<sup>2</sup><i>y</i>/d<i>x</i><sup>2</sup> for <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 25. Use the equation to simplify until the answer involves only <i>y</i>.',{e:'-25/y^3',v:'y',show:'−25/<i>y</i><sup>3</sup>'},'y′ = −x/y, so y″ = −(y − x y′)/y² = −(y + x²/y)/y² = −(x² + y²)/y³ = −25/y³.']],
g:[
['implicit differentiation','Slope on an ellipse',()=>{const A=R(1,4),B=R(1,4),p=R(1,3)*(R(0,1)?1:-1),q=R(1,3)*(R(0,1)?1:-1),C=A*p*p+B*q*q,N=-A*p,D=B*q;
  return{q:`The point (${p}, ${q}) is on ${A===1?'':A}<i>x</i><sup>2</sup> + ${B===1?'':B}<i>y</i><sup>2</sup> = ${C}. Find the slope d<i>y</i>/d<i>x</i> there. Give the exact value.`,a:{n:N/D,show:MATH.frac(N,D)},
  ex:`${2*A}x + ${2*B}y y′ = 0, so y′ = −${2*A}x/(${2*B}y) = −${2*A}(${p})/(${2*B}·(${q})) = ${MATH.frac(N,D)}.`}}],
['implicit differentiation','Implicit derivative of a quadratic curve',()=>{const a=R(1,4),b=R(1,5)*(R(0,1)?1:-1),c=R(1,4),k=R(5,30),sg=b<0?'−':'+',bb=Math.abs(b)===1?'':Math.abs(b);
  return{q:`Find d<i>y</i>/d<i>x</i> for ${a===1?'':a}<i>x</i><sup>2</sup> ${sg} ${bb}<i>xy</i> + ${c===1?'':c}<i>y</i><sup>2</sup> = ${k}. Give an expression in <i>x</i> and <i>y</i>.`,
  a:{e:`-(${2*a}x${b<0?'-':'+'}${bb}y)/(${b===1?'':b===-1?'-':b}x+${2*c}y)`,v:'x,y'},ex:`${2*a}x + (${b})(y + x y′) + ${2*c}y y′ = 0, so y′ = −(${2*a}x ${sg} ${bb}y)/(${b===1?'':b===-1?'−':String(b).replace('-','−')}x + ${2*c}y).`}}],
['tangent line,implicit differentiation','Tangent line to a circle',()=>{const T=[[3,4,5],[5,12,13],[6,8,10],[8,15,17]][R(0,3)];let [a,b,r]=T;if(R(0,1))[a,b]=[b,a];a*=R(0,1)?1:-1;b*=R(0,1)?1:-1;
  const m=MATH.frac(-a,b),k=MATH.frac(r*r,b),kk=(r*r/b<0?' − ':' + ')+MATH.frac(Math.abs(r*r),Math.abs(b));
  return{q:`Find the equation of the tangent line to <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = ${r*r} at the point (${a}, ${b}).`,a:{e:`(${-a}/${b})*x+${r*r}/(${b})`,show:`<i>y</i> = (${m})<i>x</i>${kk}`},
  ex:`y′ = −x/y = ${m} at (${a}, ${b}), so y = (${m})(x − (${a})) + (${b}) = (${m})x${kk}.`}}]]},

{id:'3.9',t:'Derivatives of exponential and logarithmic functions',
q:[
['exponential derivatives,differential equation','f′ = f for all <i>x</i> and f(0) = 3. Find f(<i>x</i>).',{e:'3e^x',show:'3<i>e</i><sup><i>x</i></sup>'},'f′ = f says the growth rate is proportional to the size (here equal to it); the functions with this property are Ce^x, and f(0) = 3 gives C = 3.','ca1-ykrl9s'],
['exponential derivatives','Differentiate <i>y</i> = 2<sup><i>x</i></sup>.',{e:'2^x ln(2)',show:'2<sup><i>x</i></sup> ln 2'},'2^x = e^(x ln 2), so its derivative is ln 2 · e^(x ln 2) = 2^x ln 2.'],
['logarithmic derivatives','Differentiate <i>y</i> = log<sub>2</sub>(<i>x</i><sup>3</sup>) for <i>x</i> > 0.',{e:'3/(x ln(2))',d:[.2,3],show:'3/(<i>x</i> ln 2)'},'log₂(x³) = 3 ln x/ln 2, so y′ = 3/(x ln 2).'],
['logarithmic differentiation','Differentiate <i>y</i> = <i>x</i><sup><i>x</i></sup> for <i>x</i> > 0.',{e:'x^x (ln(x)+1)',d:[.2,3],show:'<i>x</i><sup><i>x</i></sup>(ln <i>x</i> + 1)'},'Take logs: ln y = x ln x. Differentiate: y′/y = ln x + 1, so y′ = x^x(ln x + 1).'],
['tangent line,exponential derivatives','Find the equation of the tangent line to <i>y</i> = <i>e</i><sup>2<i>x</i></sup> at <i>x</i> = 0.',{e:'2x+1',show:'<i>y</i> = 2<i>x</i> + 1'},'y′ = 2e^(2x) is 2 at x = 0 and y(0) = 1, so y = 2x + 1.']],
g:[
['exponential derivatives,product rule','Power times exponential',()=>{const n=R(1,4),k=R(1,4)*(R(0,1)?1:-1),xn=n===1?'<i>x</i>':`<i>x</i><sup>${n}</sup>`,ek=`<i>e</i><sup>${k===1?'':k===-1?'−':String(k).replace('-','−')}<i>x</i></sup>`;
  const kx=(k===1?'':k===-1?'−':String(k).replace('-','−'))+'x',xm=n===1?'':n===2?'x':'x^'+(n-1),kt=Math.abs(k)===1?'':Math.abs(k);
  return{q:`Differentiate <i>y</i> = ${xn}${ek}.`,a:{e:`${n}x^${n-1}e^(${k}x)+(${k})x^${n}e^(${k}x)`,show:`${xm.replace(/\^(\d+)/,'<sup>$1</sup>')}<i>e</i><sup>${kx}</sup>(${n} ${k<0?'−':'+'} ${kt}<i>x</i>)`},
  ex:`Product rule with (e^(${kx}))′ = ${k===1?'':k===-1?'−':String(k).replace('-','−')}e^(${kx}): y′ = ${n===1?'':n}${n===1?'':n===2?'x':'x^'+(n-1)}e^(${kx}) ${k<0?'−':'+'} ${kt}${n===1?'x':'x^'+n}e^(${kx}) = ${xm}e^(${kx})(${n} ${k<0?'−':'+'} ${kt}x).`}}],
['logarithmic derivatives,chain rule','Log of a quadratic',()=>{const a=R(1,5),b=R(1,9),ins=MATH.poly([a,0,b]);
  return{q:`Differentiate <i>y</i> = ln(${ins.s}).`,a:{e:`${2*a}x/(${ins.e})`,show:`${2*a}<i>x</i>/(${ins.s})`},ex:`(ln u)′ = u′/u with u = ${ins.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}: y′ = ${2*a}x/(${ins.s.replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<\/?[a-z]+>/g,'')}).`}}],
['second derivative,exponential derivatives','Second derivative with e and ln',()=>{const a=R(2,5),b=R(1,3)*(R(0,1)?1:-1),c=R(1,4)*(R(0,1)?1:-1);
  if(R(0,1))return{q:`f(<i>x</i>) = ${a}<i>e</i><sup>${b===1?'':b===-1?'−':String(b).replace('-','−')}<i>x</i></sup> ${c<0?'−':'+'} ${Math.abs(c)===1?'':Math.abs(c)}<i>x</i><sup>2</sup>. Find f″(0).`,a:a*b*b+2*c,ex:`f′(x) = ${a*b}e^(${b}x) + (${2*c})x and f″(x) = ${a*b*b}e^(${b}x) + (${2*c}), so f″(0) = ${a*b*b} + (${2*c}) = ${a*b*b+2*c}.`};
  const x0=R(1,3);return{q:`f(<i>x</i>) = ${a} ln <i>x</i> ${c<0?'−':'+'} ${Math.abs(c)===1?'':Math.abs(c)}<i>x</i><sup>2</sup> for <i>x</i> > 0. Find f″(${x0}). Give the exact value.`,a:{n:-a/(x0*x0)+2*c,show:MATH.frac(-a+2*c*x0*x0,x0*x0)},ex:`f′(x) = ${a}/x + (${2*c})x and f″(x) = −${a}/x² + (${2*c}), so f″(${x0}) = ${MATH.frac(-a+2*c*x0*x0,x0*x0)}.`}}]]}
);

// ---- Chapter 4 ----
SECS.push(
{id:'4.1',t:'Related rates',
q:[
['related rates','The radius of a spherical balloon grows at 2 cm/s. How fast is its volume growing, in cm<sup>3</sup>/s, when the radius is 3 cm? Give the exact value.',{n:72*Math.PI,show:'72π'},'V = (4/3)πr<sup>3</sup>, so dV/dt = 4πr<sup>2</sup> dr/dt = 4π · 9 · 2 = 72π.'],
['related rates','Water flows at 2 m<sup>3</sup>/min into a tank shaped like an upside-down cone, 12 m tall with top radius 4 m. How fast, in m/min, is the water level rising when the water is 6 m deep? Give the exact value.',{n:1/(2*Math.PI),show:'1/(2π)'},'By similar triangles r = h/3, so V = πh<sup>3</sup>/27 and dV/dt = (πh<sup>2</sup>/9) dh/dt. With h = 6: 2 = 4π dh/dt, so dh/dt = 1/(2π).'],
['related rates','A plane flies level at 600 km/h at a height of 4 km and passes straight over a radar station. How fast, in km/h, is its distance from the station growing when that distance is 5 km?',{n:360},'With horizontal distance x and distance s, x<sup>2</sup> + 16 = s<sup>2</sup>, so x dx/dt = s ds/dt. When s = 5, x = 3, so ds/dt = 3 · 600/5 = 360.'],
['related rates','In a related-rates problem, do you put in the values that hold only at the given instant (such as "when <i>r</i> = 3") before or after you differentiate? Answer before or after.',{w:['after','after differentiating','after you differentiate']},'Those values hold at one instant only. Put them in too early and the varying quantity becomes a constant, whose derivative is 0.']],
g:[
['related rates','Area of a growing circle',()=>{const k=R(1,5),r=R(2,10);
  return{q:`The radius of a circle grows at ${k} cm/s. How fast is the area growing, in cm<sup>2</sup>/s, when the radius is ${r} cm? Give the exact value.`,a:{n:2*Math.PI*r*k,show:`${2*r*k}π`},ex:`A = πr<sup>2</sup>, so dA/dt = 2πr dr/dt = 2π · ${r} · ${k} = ${2*r*k}π.`}}],
['related rates','Sliding ladder',()=>{const T=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]][R(0,6)],sw=R(0,1),x=T[sw],y=T[1-sw],L=T[2],v=R(1,4);
  return{q:`A ${L} ft ladder leans against a wall. Its foot is pulled away from the wall at ${v} ft/s. How fast, in ft/s, is the top sliding down the wall when the foot is ${x} ft from the wall?`,a:{n:x*v/y,show:MATH.frac(x*v,y)},ex:`x<sup>2</sup> + y<sup>2</sup> = ${L*L} gives x dx/dt + y dy/dt = 0. When x = ${x}, y = ${y}, so dy/dt = −${x} · ${v}/${y} = −${MATH.frac(x*v,y)}; the top slides down at ${MATH.frac(x*v,y)} ft/s.`}}],
['related rates','Growing cube',()=>{const k=R(1,4),s=R(2,9);
  return{q:`Each edge of a cube grows at ${k} cm/s. How fast is the volume growing, in cm<sup>3</sup>/s, when the edge is ${s} cm long?`,a:3*s*s*k,ex:`V = s<sup>3</sup>, so dV/dt = 3s<sup>2</sup> ds/dt = 3 · ${s*s} · ${k} = ${3*s*s*k}.`}}]]},

{id:'4.2',t:'Linear approximations and differentials',
q:[
['linear approximation','<i>f</i>(3) = 5 and <i>f</i>′(3) = 2. Use the linear approximation at 3 to estimate <i>f</i>(3.1).',{n:5.2},'f(a + h) ≈ f(a) + f′(a)h = 5 + 2 · 0.1 = 5.2.','ca1-zufwrv'],
['linear approximation','Find the linear approximation <i>L</i>(<i>x</i>) of <i>f</i>(<i>x</i>) = √<i>x</i> at <i>a</i> = 9.',{e:'3+(x-9)/6',show:'3 + (<i>x</i> − 9)/6'},'f(9) = 3 and f′(x) = 1/(2√x), so f′(9) = 1/6. L(x) = f(9) + f′(9)(x − 9).'],
['linear approximation','Use the linear approximation of √<i>x</i> at 9 to estimate √9.3.',{n:3.05},'L(9.3) = 3 + 0.3/6 = 3.05.'],
['linear approximation,concavity','Is the linear approximation of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> at <i>a</i> = 1 an overestimate or an underestimate of <i>f</i>(1.1)? Answer overestimate or underestimate.',{w:['underestimate','an underestimate','under']},'The graph of x<sup>2</sup> is concave up, so it lies above its tangent lines: L(1.1) = 1.2 is less than 1.21.'],
['differentials','The radius of a sphere is measured as 5 cm, with a possible error of 0.1 cm. Use differentials to estimate the largest possible error in the computed volume, in cm<sup>3</sup>. Give the exact value.',{n:10*Math.PI,show:'10π'},'dV = 4πr<sup>2</sup> dr = 4π · 25 · 0.1 = 10π.']],
g:[
['linear approximation','Tangent line approximation',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let a,b,c;do{a=R(-3,3);b=R(-6,6);c=R(-5,5)}while(!a||!b);const p=R(-3,3),fa=a*p*p+b*p+c,fp=2*a*p+b,f=MATH.poly([a,b,c]),L=fp===0?S(fa):`${fa?S(fa)+(fp<0?' − ':' + '):(fp<0?'−':'')}${Math.abs(fp)===1?'':Math.abs(fp)}${lin(p)}`;
  return{q:`Find the linear approximation <i>L</i>(<i>x</i>) of <i>f</i>(<i>x</i>) = ${f.s} at <i>a</i> = ${S(p)}.`,a:{e:`${fa}+(${fp})*(x-(${p}))`,show:L},ex:`f(${S(p)}) = ${S(fa)} and f′(${S(p)}) = ${S(fp)}. L(x) = f(a) + f′(a)(x − a) = ${L}.`}}],
['differentials','Computing a differential',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let a,b;do{a=R(-4,4);b=R(-6,6)}while(!a);const x=R(1,5),dx=[0.1,0.2,0.05,0.01][R(0,3)],f=MATH.poly([a,b,0]),fp=MATH.poly([2*a,b]),dy=+((2*a*x+b)*dx).toFixed(6);
  return{q:`For <i>y</i> = ${f.s}, find the differential <i>dy</i> when <i>x</i> = ${x} and <i>dx</i> = ${dx}.`,a:dy,ex:`dy = f′(x) dx = (${fp.s}) dx = ${S(2*a*x+b)} · ${dx} = ${S(dy)}.`}}],
['linear approximation','Estimating a square root',()=>{const a=R(3,10),h=[-2,-1,1,2,3][R(0,4)],n=a*a+h;
  return{q:`Use the linear approximation of √<i>x</i> at ${a*a} to estimate √${n}. Give the exact value of the estimate.`,a:{n:a+h/(2*a),show:MATH.frac(2*a*a+h,2*a)},ex:`L(x) = ${a} + (x − ${a*a})/${2*a}, so L(${n}) = ${a} ${h<0?'−':'+'} ${Math.abs(h)}/${2*a} = ${MATH.frac(2*a*a+h,2*a)}.`}}]]},

{id:'4.3',t:'Maxima and minima',
q:[
['critical points,local extrema','<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> has <i>f</i>′(0) = 0. Is <i>x</i> = 0 a local maximum, a local minimum, or neither?',{w:['neither','neither one']},'A zero derivative does not guarantee an extremum: x<sup>3</sup> is negative just left of 0 and positive just right of it.','ca1-1lvwsv8'],
['critical points','Find all critical points of <i>f</i>(<i>x</i>) = <i>x</i><sup>2/3</sup>(<i>x</i> − 5). Give the x-values separated by commas.',{l:[0,2],set:1},'f′(x) = (5/3)x<sup>2/3</sup> − (10/3)x<sup>−1/3</sup> = 5(x − 2)/(3x<sup>1/3</sup>). It is 0 at x = 2 and undefined at x = 0, which is in the domain.'],
['absolute extrema','Find the absolute minimum value of <i>f</i>(<i>x</i>) = 2<i>x</i><sup>3</sup> − 3<i>x</i><sup>2</sup> − 12<i>x</i> + 1 on [−2, 3].',{n:-19},'f′(x) = 6(x − 2)(x + 1). Compare f(−2) = −3, f(−1) = 8, f(2) = −19, f(3) = −8.'],
['absolute extrema','Find the absolute maximum value of <i>f</i>(<i>x</i>) = sin <i>x</i> + cos <i>x</i> on [0, 2π]. Give the exact value.',{n:Math.SQRT2,show:'√2'},'f′(x) = cos x − sin x = 0 at x = π/4 and 5π/4. f(π/4) = √2, f(5π/4) = −√2, and f(0) = f(2π) = 1.'],
['extreme value theorem,absolute extrema','Does <i>f</i>(<i>x</i>) = 1/<i>x</i> have an absolute maximum on (0, 1]? Answer yes or no.',{w:['no']},'1/x grows without bound as x → 0<sup>+</sup>. The extreme value theorem needs a closed interval, and (0, 1] is not closed.']],
g:[
['critical points','Critical points of a cubic',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let p,q;do{p=R(-4,4);q=R(-4,4)}while(p>=q);const d=R(-9,9),f=MATH.poly([2,-3*(p+q),6*p*q,d]),fp=MATH.poly([6,-6*(p+q),6*p*q]);
  return{q:`Find all critical points of <i>f</i>(<i>x</i>) = ${f.s}. Give the x-values separated by commas.`,a:{l:[p,q],set:1},ex:`f′(x) = ${fp.s} = 6${lin(p)}${lin(q)}, which is 0 at x = ${S(p)} and x = ${S(q)}.`}}],
['absolute extrema','Extrema of a quadratic on an interval',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let u,w;do{u=R(1,4);w=R(1,4)}while(u===w);const k=R(-3,3),c=R(-6,6),lo=k-u,hi=k+w,f=MATH.poly([1,-2*k,c]),mn=c-k*k,mx=mn+Math.max(u,w)**2;
  return{q:`Find the absolute maximum and absolute minimum values of <i>f</i>(<i>x</i>) = ${f.s} on [${S(lo)}, ${S(hi)}]. Give the maximum value, then the minimum value, separated by a comma.`,a:{l:[mx,mn]},ex:`f′(x) = ${MATH.poly([2,-2*k]).s} = 0 at x = ${S(k)}. Compare f(${S(lo)}) = ${S(mn+u*u)}, f(${S(k)}) = ${S(mn)}, f(${S(hi)}) = ${S(mn+w*w)}.`}}],
['absolute extrema','Absolute maximum of a cubic',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let p,q;do{p=R(-3,2);q=R(-2,3)}while(q-p<1||q-p>3);const d=R(-5,5),F=x=>2*x**3-3*(p+q)*x*x+6*p*q*x+d,f=MATH.poly([2,-3*(p+q),6*p*q,d]),xs=[p-1,p,q,q+1],vs=xs.map(F),mx=Math.max(...vs);
  return{q:`Find the absolute maximum value of <i>f</i>(<i>x</i>) = ${f.s} on [${S(p-1)}, ${S(q+1)}].`,a:mx,ex:`f′(x) = 6${lin(p)}${lin(q)}, so the critical points are ${S(p)} and ${S(q)}. Compare ${xs.map((x,j)=>`f(${S(x)}) = ${S(vs[j])}`).join(', ')}.`}}]]},

{id:'4.4',t:'The mean value theorem',
q:[
["proof,rolle's theorem,intermediate value theorem",'Prove that <i>x</i><sup>3</sup> + 2<i>x</i> − 5 = 0 has exactly one real solution.',{proof:[
  'Let f(x) = x³ + 2x − 5. It is a polynomial, so it is continuous and differentiable everywhere.',
  ['f(1) = −2 < 0 and f(2) = 7 > 0.',{n:7},'Your proof used f(2). What is f(2)?'],
  'By the intermediate value theorem there is a root in (1, 2), so there is at least one real solution.',
  "Suppose there were two roots a < b. Then f(a) = f(b) = 0, so Rolle's theorem gives c in (a, b) with f′(c) = 0.",
  ['But f′(x) = 3x² + 2 > 0 for every x.',{e:'3x^2+2'},'What is f′(x)?'],
  'This contradicts f′(c) = 0, so there is exactly one real solution.']},
 "Existence comes from the intermediate value theorem. Uniqueness comes from Rolle's theorem: two roots would force a zero of f′, and f′ is never 0."],
['mean value theorem','Find the number <i>c</i> that the mean value theorem gives for <i>f</i>(<i>x</i>) = √<i>x</i> on [0, 9].',{n:9/4,show:'9/4'},'The average slope is (3 − 0)/9 = 1/3. f′(c) = 1/(2√c) = 1/3 gives √c = 3/2, so c = 9/4.'],
['mean value theorem','A car travels 120 miles in 2 hours. By the mean value theorem, at some moment its speed was exactly how many miles per hour?',{n:60},'The average speed is 120/2 = 60, and the mean value theorem says the instantaneous speed equals the average at some time.'],
['mean value theorem','<i>f</i>′(<i>x</i>) = 0 for every <i>x</i> in an interval. What kind of function is <i>f</i> on that interval?',{w:['constant','a constant','constant function','a constant function']},'For any two points a < b, the mean value theorem gives f(b) − f(a) = f′(c)(b − a) = 0, so f takes one value.'],
['mean value theorem','<i>f</i>′(<i>x</i>) = <i>g</i>′(<i>x</i>) for all <i>x</i>, <i>f</i>(0) = 3 and <i>g</i>(0) = 1. Find <i>f</i>(5) − <i>g</i>(5).',{n:2},'f − g has derivative 0, so it is constant: f(x) − g(x) = f(0) − g(0) = 2 for all x.']],
g:[
['mean value theorem','MVT for a quadratic',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let a,b,p,q;do{a=R(-4,4);b=R(-6,6);p=R(-4,3);q=R(-3,6)}while(!a||q<=p);const c=R(-5,5),f=MATH.poly([a,b,c]),m=a*(p+q)+b;
  return{q:`Find the number <i>c</i> that the mean value theorem gives for <i>f</i>(<i>x</i>) = ${f.s} on [${S(p)}, ${S(q)}].`,a:{n:(p+q)/2,show:MATH.frac(p+q,2)},ex:`The average slope is (f(${S(q)}) − f(${S(p)}))/(${S(q)} − ${S(p)}) = ${S(m)}. f′(c) = ${MATH.poly([2*a,b],'c').s} = ${S(m)} gives c = ${MATH.frac(p+q,2)}.`}}],
['mean value theorem','MVT for k/x',()=>{const m=R(2,6),k=R(1,9);
  return{q:`Find the number <i>c</i> that the mean value theorem gives for <i>f</i>(<i>x</i>) = ${k}/<i>x</i> on [1, ${m*m}].`,a:m,ex:`The average slope is (${k}/${m*m} − ${k})/(${m*m} − 1) = −${k}/${m*m}. f′(c) = −${k}/c<sup>2</sup> = −${k}/${m*m} gives c = ${m}.`}}],
['mean value theorem','MVT for a cube',()=>{const k=R(1,6);
  return{q:`Find the number <i>c</i> that the mean value theorem gives for <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> on [0, ${k}]. Give the exact value.`,a:{n:k/Math.sqrt(3),show:`${k}/√3`},ex:`The average slope is ${k**3}/${k} = ${k*k}. 3c<sup>2</sup> = ${k*k} gives c = ${k}/√3, which lies in (0, ${k}).`}}]]},

{id:'4.5',t:'Derivatives and the shape of a graph',
q:[
['increasing and decreasing','Give the largest open interval on which <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − 3<i>x</i> is decreasing.',{iv:'(-1,1)'},'f′(x) = 3x<sup>2</sup> − 3 = 3(x − 1)(x + 1), which is negative between −1 and 1.'],
['increasing and decreasing','Give the largest open interval on which <i>f</i>(<i>x</i>) = <i>x</i>e<sup>−<i>x</i></sup> is increasing.',{iv:'(-inf,1)'},'f′(x) = (1 − x)e<sup>−x</sup>, and e<sup>−x</sup> > 0, so f′(x) > 0 exactly when x < 1.'],
['concavity','Is <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − 6<i>x</i><sup>2</sup> + 1 concave up or concave down at <i>x</i> = 0? Answer concave up or concave down.',{w:['concave down','down']},'f″(x) = 6x − 12, and f″(0) = −12 < 0.'],
['second derivative test','<i>f</i>′(2) = 0 and <i>f</i>″(2) = −3. Does <i>f</i> have a local maximum, a local minimum, or neither at <i>x</i> = 2?',{w:['local maximum','local max','maximum','max','a local maximum']},'The tangent is flat and the graph is concave down there, so x = 2 is a local maximum.'],
['second derivative test','<i>f</i>′(1) = 0 and <i>f</i>″(1) = 0. Does the second derivative test tell you what happens at <i>x</i> = 1? Answer yes or no.',{w:['no']},'When f″ is 0 the test is inconclusive: x<sup>4</sup>, −x<sup>4</sup> and x<sup>3</sup> all have f′(0) = f″(0) = 0, with a minimum, a maximum and neither.']],
g:[
['increasing and decreasing,first derivative test','Where a cubic increases',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let p,q;do{p=R(-4,4);q=R(-4,4)}while(p>=q);const s=R(0,1)?1:-1,d=R(-9,9),f=MATH.poly([2*s,-3*(p+q)*s,6*p*q*s,d]),k=s>0?`(-inf,${p}) U (${q},inf)`:`(${p},${q})`;
  return{q:`On which open intervals is <i>f</i>(<i>x</i>) = ${f.s} increasing? Give an interval, or intervals joined with U.`,a:{iv:k},ex:`f′(x) = ${s<0?'−':''}6${lin(p)}${lin(q)}. It is positive ${s>0?`for x < ${S(p)} and for x > ${S(q)}`:`between ${S(p)} and ${S(q)}`}.`}}],
['inflection points,concavity','Inflection point of a cubic',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let k;do{k=R(-4,4)}while(!k);const m=R(-9,9),d=R(-9,9),f=MATH.poly([1,-3*k,m,d]);
  return{q:`Find the x-coordinate of the inflection point of <i>f</i>(<i>x</i>) = ${f.s}.`,a:k,ex:`f″(x) = ${MATH.poly([6,-6*k]).s} = 6${lin(k)}, which changes sign at x = ${S(k)}.`}}],
['first derivative test,second derivative test,local extrema','Locating a local minimum',()=>{const S=x=>String(x).replace('-','−'),lin=p=>p===0?'x':p<0?`(x + ${-p})`:`(x − ${p})`,sg=k=>k<0?` − ${-k}`:` + ${k}`;let p,q;do{p=R(-4,4);q=R(-4,4)}while(p>=q);const s=R(0,1)?1:-1,d=R(-9,9),f=MATH.poly([2*s,-3*(p+q)*s,6*p*q*s,d]),mn=s>0?q:p;
  return{q:`At which x does <i>f</i>(<i>x</i>) = ${f.s} have a local minimum?`,a:mn,ex:`f′(x) = ${s<0?'−':''}6${lin(p)}${lin(q)}, so the critical points are ${S(p)} and ${S(q)}. f″(x) = ${MATH.poly([12*s,-6*(p+q)*s]).s} is positive at x = ${S(mn)}, so that is the local minimum.`}}]]},

{id:'4.6',t:'Limits at infinity and asymptotes',
q:[
['limits at infinity','Find lim<sub><i>x</i>→−∞</sub> (2<i>x</i> + 1)/√(<i>x</i><sup>2</sup> + 1).',{n:-2},'For x < 0, √(x<sup>2</sup> + 1) = |x|√(1 + 1/x<sup>2</sup>) = −x√(1 + 1/x<sup>2</sup>). Dividing top and bottom by −x gives (−2 − 1/x)/√(1 + 1/x<sup>2</sup>) → −2.'],
['limits at infinity','Find lim<sub><i>x</i>→∞</sub> (sin <i>x</i>)/<i>x</i>.',{n:0},'−1/x ≤ (sin x)/x ≤ 1/x for x > 0, and both bounds go to 0, so the squeeze theorem gives 0.'],
['limits at infinity,infinite limits','Find lim<sub><i>x</i>→∞</sub> <i>x</i><sup>3</sup>/(<i>x</i><sup>2</sup> + 1). If the limit is infinite, answer in words: infinity or negative infinity.',{w:['infinity','positive infinity','plus infinity'],show:'∞ (infinity)'},'The numerator has the higher degree: x<sup>3</sup>/(x<sup>2</sup> + 1) = x/(1 + 1/x<sup>2</sup>), which grows without bound.'],
['horizontal asymptotes','Find all horizontal asymptotes of <i>f</i>(<i>x</i>) = 4e<sup><i>x</i></sup>/(e<sup><i>x</i></sup> + 1). Give their y-values separated by commas.',{l:[0,4],set:1},'As x → ∞, f(x) = 4/(1 + e<sup>−x</sup>) → 4. As x → −∞, e<sup>x</sup> → 0, so f(x) → 0.'],
['oblique asymptotes','Find the oblique asymptote of <i>f</i>(<i>x</i>) = (<i>x</i><sup>2</sup> + 3<i>x</i> + 1)/(<i>x</i> + 1). Give the line as <i>y</i> = ...',{e:'x+2',show:'<i>y</i> = <i>x</i> + 2'},'Long division gives x<sup>2</sup> + 3x + 1 = (x + 1)(x + 2) − 1, so f(x) = x + 2 − 1/(x + 1), and the last term goes to 0.']],
g:[
['limits at infinity,horizontal asymptotes','Limit of a rational function',()=>{let a,d;do{a=R(-9,9);d=R(1,9)}while(!a);const same=R(0,1),b=R(-9,9),c=R(-9,9),e=R(-9,9),h=R(1,9);
  const N=same?MATH.poly([a,b,c]):MATH.poly([a,b]),D=same?MATH.poly([d,e,h]):MATH.poly([d,e,h]);const lim=same?a/d:0;
  return{q:`Find lim<sub><i>x</i>→∞</sub> (${N.s})/(${D.s}).`,a:{n:lim,show:same?MATH.frac(a,d):'0'},ex:same?`Both have degree 2. Divide top and bottom by x<sup>2</sup>: the limit is the ratio of leading coefficients, ${MATH.frac(a,d)}.`:`The denominator has the higher degree. Divide top and bottom by x<sup>2</sup>: the top goes to 0 and the bottom to ${d}, so the limit is 0.`}}],
['oblique asymptotes','Oblique asymptote',()=>{let b,c,r;do{b=R(-6,6);c=R(-9,9);r=R(-5,5)}while(!r||r*r+b*r+c===0);const N=MATH.poly([1,b,c]),D=MATH.poly([1,-r]),m=b+r,rem=r*r+b*r+c;
  return{q:`Find the oblique asymptote of <i>f</i>(<i>x</i>) = (${N.s})/(${D.s}). Give the line as <i>y</i> = ...`,a:{e:`x+(${m})`,show:`<i>y</i> = ${MATH.poly([1,m]).s}`},ex:`Long division gives ${N.s} = (${D.s})(${MATH.poly([1,m]).s}) ${rem<0?'−':'+'} ${Math.abs(rem)}, so f(x) = ${MATH.poly([1,m]).s} plus a remainder over ${D.s}, which goes to 0.`}}],
['limits at infinity','A limit with a square root',()=>{let d;do{d=R(-5,5)}while(!d);const a=R(1,5),b=R(1,6),c=R(1,9),neg=R(0,1),D=MATH.poly([b,d]);
  return{q:`Find lim<sub><i>x</i>→${neg?'−':''}∞</sub> √(${a*a}<i>x</i><sup>2</sup> + ${c})/(${D.s}).`,a:{n:(neg?-a:a)/b,show:(neg?'−':'')+MATH.frac(a,b)},ex:`√(${a*a}x<sup>2</sup> + ${c}) behaves like ${a}|x|, and |x| = ${neg?'−x for x < 0':'x for x > 0'}. So the quotient behaves like ${neg?'−':''}${a}x/(${b}x) → ${neg?'−':''}${MATH.frac(a,b)}.`}}]]},

{id:'4.7',t:'Applied optimization problems',
q:[
['optimization','A farmer has 400 ft of fence to make a rectangular pen along a straight river, with no fence on the river side. What is the largest area, in ft<sup>2</sup>, the pen can have?',{n:20000},'With the two sides perpendicular to the river of length y, A = y(400 − 2y). A′ = 400 − 4y = 0 gives y = 100, so A = 100 · 200 = 20000.'],
['optimization','A closed cylindrical can must hold 16π cm<sup>3</sup>. What radius, in cm, uses the least material (smallest surface area)?',{n:2},'h = 16/r<sup>2</sup>, so S = 2πr<sup>2</sup> + 2πrh = 2πr<sup>2</sup> + 32π/r. S′ = 4πr − 32π/r<sup>2</sup> = 0 gives r<sup>3</sup> = 8, r = 2.'],
['optimization','Find the x-coordinate of the point on the curve <i>y</i> = √<i>x</i> closest to the point (3, 0).',{n:2.5,show:'5/2'},'Minimise the squared distance D = (x − 3)<sup>2</sup> + x. D′ = 2(x − 3) + 1 = 0 gives x = 5/2.'],
['optimization','Find the positive number <i>x</i> that makes <i>x</i> + 1/<i>x</i> as small as possible.',{n:1},'f′(x) = 1 − 1/x<sup>2</sup> = 0 at x = 1, and f″(x) = 2/x<sup>3</sup> > 0 there, so it is a minimum (the value is 2).']],
g:[
['optimization,derivative','Maximum of a quadratic',()=>{let k=R(2,9),h=R(1,12);return{q:`For which x is f(x) = −x² + ${2*k}x + ${h} largest?`,a:k,ex:`f′(x) = −2x + ${2*k} = 0 gives x = ${k}. The second derivative is −2, so it is a maximum.`}},'ca1-g6702hf'],
['optimization','Open box from a square sheet',()=>{const m=R(1,6),s=6*m;
  return{q:`An open box is made from a ${s} cm by ${s} cm square of card by cutting equal squares from the corners and folding up the sides. What is the largest possible volume, in cm<sup>3</sup>?`,a:16*m**3,ex:`With cut x, V = x(${s} − 2x)<sup>2</sup>, and V′ = (${s} − 2x)(${s} − 6x) = 0 gives x = ${m} (x = ${3*m} gives no box). V = ${m} · ${4*m}<sup>2</sup> = ${16*m**3}.`}}],
['optimization','Smallest sum for a fixed product',()=>{const k=R(2,15),P=k*k;
  return{q:`Two positive numbers have product ${P}. What is the smallest their sum can be?`,a:2*k,ex:`The sum is S = x + ${P}/x. S′ = 1 − ${P}/x<sup>2</sup> = 0 gives x = ${k}, so both numbers are ${k} and S = ${2*k}.`}}]]},

{id:'4.8',t:"L'Hôpital's rule",
q:[
["l'hôpital's rule,indeterminate forms",'Find lim<sub><i>x</i>→∞</sub> (ln <i>x</i>)/<i>x</i>.',{n:0},'The form is ∞/∞. Differentiating top and bottom gives (1/x)/1 → 0.'],
["l'hôpital's rule,indeterminate forms",'Find lim<sub><i>x</i>→∞</sub> <i>x</i><sup>2</sup>/e<sup><i>x</i></sup>.',{n:0},'∞/∞ twice: x<sup>2</sup>/e<sup>x</sup> → 2x/e<sup>x</sup> → 2/e<sup>x</sup> → 0.'],
["l'hôpital's rule,indeterminate forms",'Find lim<sub><i>x</i>→0<sup>+</sup></sub> <i>x</i> ln <i>x</i>.',{n:0},'The form is 0 · (−∞). Write it as (ln x)/(1/x), an ∞/∞ form: (1/x)/(−1/x<sup>2</sup>) = −x → 0.'],
["l'hôpital's rule",'Find lim<sub><i>x</i>→0</sub> (e<sup><i>x</i></sup> − 1 − <i>x</i>)/<i>x</i><sup>2</sup>.',{n:0.5,show:'1/2'},'0/0 twice: (e<sup>x</sup> − 1)/(2x), then e<sup>x</sup>/2 → 1/2.'],
["l'hôpital's rule,indeterminate forms",'Find lim<sub><i>x</i>→0</sub> (<i>x</i> + 1)/(<i>x</i> + 2).',{n:0.5,show:'1/2'},"This is not an indeterminate form, so L'Hôpital's rule does not apply (it would wrongly give 1). Substitute: 1/2."]],
g:[
["l'hôpital's rule",'sin(ax)/(bx)',()=>{const a=R(1,9),b=R(1,9);
  return{q:`Find lim<sub><i>x</i>→0</sub> sin(${a}<i>x</i>)/(${b}<i>x</i>).`.replace('(1<i>','(<i>'),a:{n:a/b,show:MATH.frac(a,b)},ex:`The form is 0/0. Differentiating gives ${a}cos(${a}x)/${b} → ${MATH.frac(a,b)}.`}}],
["l'hôpital's rule",'(1 − cos ax)/x²',()=>{const a=R(1,6);
  return{q:`Find lim<sub><i>x</i>→0</sub> (1 − cos ${a===1?'':a}<i>x</i>)/<i>x</i><sup>2</sup>.`,a:{n:a*a/2,show:MATH.frac(a*a,2)},ex:`0/0 twice: ${a}sin(${a}x)/(2x), then ${a*a}cos(${a}x)/2 → ${MATH.frac(a*a,2)}.`}}],
["l'hôpital's rule,indeterminate forms",'A 1^∞ limit',()=>{let a,b;do{a=R(1,4);b=R(1,3)}while(a*b>6);const A=a===1?'':a,B=b===1?'':b+' ';
  return{q:`Find lim<sub><i>x</i>→0<sup>+</sup></sub> (1 + ${A}<i>x</i>)<sup>${b}/<i>x</i></sup>. Give the exact value.`,a:{n:Math.exp(a*b),show:`e<sup>${a*b}</sup>`},ex:`The form is 1<sup>∞</sup>. Its logarithm is ${B}ln(1 + ${A}x)/x, a 0/0 form; L'Hôpital gives ${B?b+' · ':''}${a}/(1 + ${A}x) → ${a*b}. So the limit is e<sup>${a*b}</sup>.`}}]]},

{id:'4.9',t:"Newton's method",
q:[
["newton's method",'Apply Newton\'s method to <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 2 with <i>x</i><sub>0</sub> = 1. Find <i>x</i><sub>2</sub>. Give the exact value.',{n:17/12,show:'17/12'},'x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>). x<sub>1</sub> = 1 − (−1)/2 = 3/2, then x<sub>2</sub> = 3/2 − (1/4)/3 = 17/12.'],
["newton's method",'Write the Newton\'s method step for <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − 5: give <i>x</i><sub><i>n</i>+1</sub> as an expression in <i>x</i>, where <i>x</i> stands for <i>x<sub>n</sub></i>.',{e:'x-(x^3-5)/(3x^2)',d:[0.5,3],show:'<i>x</i> − (<i>x</i><sup>3</sup> − 5)/(3<i>x</i><sup>2</sup>)'},'x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>) with f′(x) = 3x<sup>2</sup>.'],
["newton's method",'Use Newton\'s method on <i>f</i>(<i>x</i>) = cos <i>x</i> − <i>x</i> with <i>x</i><sub>0</sub> = 0 to find <i>x</i><sub>2</sub>. Give it to 4 decimal places.',{n:1-(Math.cos(1)-1)/(-Math.sin(1)-1)},'f′(x) = −sin x − 1. x<sub>1</sub> = 0 − 1/(−1) = 1, then x<sub>2</sub> = 1 − (cos 1 − 1)/(−sin 1 − 1) ≈ 0.7504.'],
["newton's method",'For Newton\'s method, <i>x</i><sub>0</sub> is a critical point of <i>f</i> (<i>f</i>′(<i>x</i><sub>0</sub>) = 0) and <i>f</i>(<i>x</i><sub>0</sub>) ≠ 0. Can <i>x</i><sub>1</sub> be computed? Answer yes or no.',{w:['no']},'x<sub>1</sub> = x<sub>0</sub> − f(x<sub>0</sub>)/f′(x<sub>0</sub>) divides by 0: the tangent line is horizontal and never meets the x-axis.']],
g:[
["newton's method",'One step for a square root',()=>{let N,k;do{N=R(3,90);k=Math.round(Math.sqrt(N))}while(k*k===N);
  return{q:`Apply one step of Newton's method to <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − ${N} with <i>x</i><sub>0</sub> = ${k}. Find <i>x</i><sub>1</sub>.`,a:{n:(k*k+N)/(2*k),show:MATH.frac(k*k+N,2*k)},ex:`x<sub>1</sub> = ${k} − (${k*k} − ${N})/(2 · ${k}) = ${MATH.frac(k*k+N,2*k)}.`}}],
["newton's method",'One step for a cube root',()=>{let N,k;do{N=R(3,120);k=Math.round(Math.cbrt(N))}while(k**3===N);
  return{q:`Apply one step of Newton's method to <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − ${N} with <i>x</i><sub>0</sub> = ${k}. Find <i>x</i><sub>1</sub>.`,a:{n:k-(k**3-N)/(3*k*k),show:MATH.frac(3*k**3-(k**3-N),3*k*k)},ex:`f′(x) = 3x<sup>2</sup>, so x<sub>1</sub> = ${k} − (${k**3} − ${N})/${3*k*k} = ${MATH.frac(3*k**3-(k**3-N),3*k*k)}.`}}],
["newton's method",'One step for a cubic',()=>{let c;do{c=R(-9,9)}while(!c);const b=R(1,5),k=R(-2,2),f=MATH.poly([1,0,b,c]),fk=k**3+b*k+c,dk=3*k*k+b,fs=x=>String(x).replace('-','−');
  return{q:`Apply one step of Newton's method to <i>f</i>(<i>x</i>) = ${f.s} with <i>x</i><sub>0</sub> = ${fs(k)}. Find <i>x</i><sub>1</sub>.`,a:{n:k-fk/dk,show:MATH.frac(k*dk-fk,dk)},ex:`f(${fs(k)}) = ${fs(fk)} and f′(x) = 3x<sup>2</sup> + ${b} gives f′(${fs(k)}) = ${dk}. x<sub>1</sub> = ${fs(k)} − (${fs(fk)})/${dk} = ${MATH.frac(k*dk-fk,dk)}.`}}]]},

{id:'4.10',t:'Antiderivatives',
q:[
['antiderivatives','Find the general antiderivative of <i>f</i>(<i>x</i>) = 1/<i>x</i>, valid for all <i>x</i> ≠ 0.',{e:'ln(abs(x))',c:1,show:'ln|<i>x</i>|'},'d/dx ln|x| = 1/x for x > 0 and for x < 0, so the absolute value is needed to cover negative x.'],
['antiderivatives','Find the general antiderivative of <i>f</i>(<i>x</i>) = sec<sup>2</sup> <i>x</i> + e<sup><i>x</i></sup>.',{e:'tan(x)+e^x',c:1,d:[-1.4,1.4]},'d/dx tan x = sec<sup>2</sup> x and d/dx e<sup>x</sup> = e<sup>x</sup>.'],
['antiderivatives','Find the general antiderivative of <i>f</i>(<i>x</i>) = √<i>x</i> + 1/<i>x</i><sup>2</sup>.',{e:'(2/3)x^(3/2)-1/x',c:1,d:[0.2,3]},'Use the power rule backwards: x<sup>1/2</sup> → (2/3)x<sup>3/2</sup> and x<sup>−2</sup> → −x<sup>−1</sup>.'],
['initial value problems,antiderivatives','Solve <i>f</i>′(<i>x</i>) = 6<i>x</i><sup>2</sup> − 2 with <i>f</i>(1) = 3. Give <i>f</i>(<i>x</i>).',{e:'2x^3-2x+3'},'f(x) = 2x<sup>3</sup> − 2x + C, and f(1) = 2 − 2 + C = 3 gives C = 3.'],
['initial value problems,antiderivatives','A particle has acceleration <i>a</i>(<i>t</i>) = 6<i>t</i>, with <i>v</i>(0) = 2 and <i>s</i>(0) = 1. Find its position <i>s</i>(2).',{n:13},'v(t) = 3t<sup>2</sup> + 2 and s(t) = t<sup>3</sup> + 2t + 1, so s(2) = 8 + 4 + 1 = 13.']],
g:[
['antiderivatives','Antiderivative of a polynomial',()=>{let a,b,c;do{a=R(-4,4);b=R(-5,5);c=R(-9,9)}while(!a||!b||!c);const f=MATH.poly([3*a,2*b,c]),F=MATH.poly([a,b,c,0]);
  return{q:`Find the general antiderivative of <i>f</i>(<i>x</i>) = ${f.s}.`,a:{e:F.e,c:1,show:F.s+' + C'},ex:`Raise each power by one and divide by the new power: F(x) = ${F.s} + C.`}}],
['initial value problems,antiderivatives','An initial value problem',()=>{const S=x=>String(x).replace('-','−');let a,b;do{a=R(-4,4);b=R(-5,5)}while(!a||!b);const m=R(-9,9),C=m-a-b,fp=MATH.poly([3*a,2*b,0]),F=MATH.poly([a,b,0,C]);
  return{q:`Solve <i>f</i>′(<i>x</i>) = ${fp.s} with <i>f</i>(1) = ${S(m)}. Give <i>f</i>(<i>x</i>).`,a:{e:F.e,show:F.s},ex:`f(x) = ${MATH.poly([a,b,0,0]).s} + C, and f(1) = ${S(a+b)} + C = ${S(m)} gives C = ${S(C)}.`}}],
['antiderivatives','Antiderivative with sine and cosine',()=>{let a,b;do{a=R(-6,6);b=R(-6,6)}while(!a||!b);const t=(k,f,first)=>(k<0?(first?'−':' − '):(first?'':' + '))+(Math.abs(k)===1?'':Math.abs(k)+' ')+f+' <i>x</i>',F=t(a,'sin',1)+t(-b,'cos',0);
  return{q:`Find the general antiderivative of <i>f</i>(<i>x</i>) = ${t(a,'cos',1)}${t(b,'sin',0)}.`,a:{e:`${a}*sin(x)-(${b})*cos(x)`,c:1,show:F+' + C'},ex:`d/dx sin x = cos x and d/dx (−cos x) = sin x, so F(x) = ${F} + C.`}}]]}
);

// ---- Chapter 5 ----
SECS.push(
{id:'5.1',t:'Approximating areas',
q:[
['sigma notation','Evaluate Σ<sub><i>i</i>=1</sub><sup>10</sup> (2<i>i</i> + 3).',{n:140},'Split the sum: 2·Σ<i>i</i> + Σ3 = 2·55 + 10·3 = 140.'],
['sigma notation','Evaluate Σ<sub><i>i</i>=1</sub><sup>20</sup> <i>i</i><sup>2</sup>.',{n:2870},'Use Σ<i>i</i><sup>2</sup> = <i>n</i>(<i>n</i> + 1)(2<i>n</i> + 1)/6 = 20·21·41/6 = 2870.'],
['riemann sums','Estimate the area under <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> on [0, 2] with a right-endpoint sum and <i>n</i> = 4.',{n:3.75},'Δ<i>x</i> = 0.5 and the right endpoints are 0.5, 1, 1.5, 2: 0.5(0.25 + 1 + 2.25 + 4) = 3.75.'],
['riemann sums,concept','<i>f</i> is positive and increasing on [<i>a</i>, <i>b</i>]. Is the left-endpoint sum an overestimate or an underestimate of the area under <i>f</i>? Answer overestimate or underestimate.',{w:['underestimate','under','an underestimate']},'For an increasing function the left endpoint gives the lowest value on each subinterval, so every rectangle lies under the curve.'],
['sigma notation,proof','Prove that 1 + 2 + ⋯ + <i>n</i> = <i>n</i>(<i>n</i> + 1)/2.',{proof:[
  'Write S = 1 + 2 + ⋯ + n, and also backwards: S = n + (n − 1) + ⋯ + 1.',
  ['Add the two lines column by column: every column sums to n + 1.',{e:'n+1',v:'n',d:[1,20],show:'<i>n</i> + 1'},'When you add the two lines column by column, what does each column sum to? Give it in terms of <i>n</i>.'],
  ['There are n columns, so 2S = n(n + 1).',{n:110},'In your proof, what is 2S when <i>n</i> = 10?'],
  'Divide by 2: S = n(n + 1)/2.']},
 'Pairing the first term with the last, the second with the second to last, and so on, gives n pairs that each add to n + 1.']],
g:[
['riemann sums','Left or right endpoint sum',()=>{const h=[1,.5][R(0,1)],n=R(3,6),a=R(1,3),c=R(0,5),right=R(0,1);
  const f=x=>a*x*x+c,P=MATH.poly([a,0,c],'<i>x</i>'),b=n*h,xs=[];for(let i=0;i<n;i++)xs.push((i+right)*h);
  const s=h*xs.reduce((t,x)=>t+f(x),0);
  return{q:`Estimate the area under <i>f</i>(<i>x</i>) = ${P.s} on [0, ${b}] with a ${right?'right':'left'}-endpoint sum and <i>n</i> = ${n}.`,a:s,
   ex:`Δ<i>x</i> = ${h}. ${right?'Right':'Left'} endpoints: ${xs.join(', ')}. Sum = ${h}·(${xs.map(x=>+f(x).toFixed(4)).join(' + ')}) = ${+s.toFixed(4)}.`}}],
['riemann sums','Midpoint sum',()=>{const n=R(3,5),p=R(-2,3),c=R(1,6),f=x=>x*x+p*x+c,P=MATH.poly([1,p,c],'<i>x</i>'),xs=[];for(let i=0;i<n;i++)xs.push(i+.5);
  const s=xs.reduce((t,x)=>t+f(x),0);
  return{q:`Estimate ∫<sub>0</sub><sup>${n}</sup> (${P.s}) d<i>x</i> with a midpoint sum and <i>n</i> = ${n}.`,a:s,
   ex:`Δ<i>x</i> = 1 and the midpoints are ${xs.join(', ')}. Sum = ${xs.map(x=>+f(x).toFixed(4)).join(' + ')} = ${+s.toFixed(4)}.`}}],
['sigma notation','Sum with the sum formulas',()=>{const M=v=>String(v).replace('-','−');const N=R(5,15),a=R(1,3),b=R(-4,6)||1,sq=R(0,1);
  const S1=N*(N+1)/2,S2=N*(N+1)*(2*N+1)/6,s=a*(sq?S2:S1)+b*N;
  const term=`${a===1?'':a}<i>i</i>${sq?'<sup>2</sup>':''} ${b<0?'−':'+'} ${Math.abs(b)}`;
  return{q:`Evaluate Σ<sub><i>i</i>=1</sub><sup>${N}</sup> (${term}).`,a:s,
   ex:`${a}·Σ<i>i</i>${sq?'<sup>2</sup>':''} + ${b}·${N} = ${a}·${sq?S2:S1} ${b<0?'−':'+'} ${Math.abs(b*N)} = ${M(s)}, using Σ<i>i</i>${sq?'<sup>2</sup> = <i>n</i>(<i>n</i> + 1)(2<i>n</i> + 1)/6':' = <i>n</i>(<i>n</i> + 1)/2'}.`}}]]},

{id:'5.2',t:'The definite integral',
q:[
['definite integral,net signed area','Evaluate ∫<sub>−3</sub><sup>3</sup> √(9 − <i>x</i><sup>2</sup>) d<i>x</i> by thinking of it as an area. Give the exact value.',{n:9*Math.PI/2,show:'9π/2'},'The graph is the upper half of a circle of radius 3, so the area is π·3<sup>2</sup>/2 = 9π/2.'],
['properties of integrals','∫<sub>0</sub><sup>5</sup> <i>f</i>(<i>x</i>) d<i>x</i> = 8 and ∫<sub>0</sub><sup>2</sup> <i>f</i>(<i>x</i>) d<i>x</i> = 3. Find ∫<sub>2</sub><sup>5</sup> <i>f</i>(<i>x</i>) d<i>x</i>.',{n:5},'∫<sub>0</sub><sup>5</sup> = ∫<sub>0</sub><sup>2</sup> + ∫<sub>2</sub><sup>5</sup>, so the answer is 8 − 3 = 5.'],
['properties of integrals','∫<sub>1</sub><sup>4</sup> <i>f</i>(<i>x</i>) d<i>x</i> = 6. Find ∫<sub>4</sub><sup>1</sup> <i>f</i>(<i>x</i>) d<i>x</i>.',{n:-6},'Swapping the limits changes the sign of the integral.'],
['net signed area,concept','Evaluate ∫<sub>−2</sub><sup>2</sup> <i>x</i><sup>3</sup> d<i>x</i> without finding an antiderivative.',{n:0},'<i>x</i><sup>3</sup> is odd: the area below the axis on [−2, 0] cancels the area above it on [0, 2].'],
['average value','Find the average value of <i>f</i>(<i>x</i>) = √(4 − <i>x</i><sup>2</sup>) on [−2, 2]. Give the exact value.',{n:Math.PI/2,show:'π/2'},'The integral is a half disk of radius 2, area 2π. Divide by the length 4: 2π/4 = π/2.']],
g:[
['net signed area,definite integral','Net signed area from a graph',()=>{const M=v=>String(v).replace('-','−');const p=R(1,4),b=p+R(1,4),up=p*p/2,dn=(b-p)*(b-p)/2;
  return{q:`Evaluate ∫<sub>0</sub><sup>${b}</sup> (${p} − <i>x</i>) d<i>x</i> using areas of triangles.`,a:up-dn,
   ex:`The line is above the axis on [0, ${p}] (triangle of area ${up}) and below it on [${p}, ${b}] (area ${dn}). Net signed area: ${up} − ${dn} = ${M(up-dn)}.`}}],
['properties of integrals','Linear combination of integrals',()=>{const M=v=>String(v).replace('-','−');const A=R(-6,9)||4,B=R(-6,9)||-3,p=R(1,5),q=R(-4,4)||2,a=R(0,2),b=a+R(1,4),rev=R(0,1);
  const v=(p*A+q*B)*(rev?-1:1),lo=rev?b:a,hi=rev?a:b;
  return{q:`∫<sub>${a}</sub><sup>${b}</sup> <i>f</i>(<i>x</i>) d<i>x</i> = ${M(A)} and ∫<sub>${a}</sub><sup>${b}</sup> <i>g</i>(<i>x</i>) d<i>x</i> = ${M(B)}. Find ∫<sub>${lo}</sub><sup>${hi}</sup> (${p===1?'':p}<i>f</i>(<i>x</i>) ${q<0?'−':'+'} ${Math.abs(q)}<i>g</i>(<i>x</i>)) d<i>x</i>.`,a:v,
   ex:`${p}·(${M(A)}) ${q<0?'−':'+'} ${Math.abs(q)}·(${M(B)}) = ${M(p*A+q*B)}${rev?`, and the limits are reversed, so the answer is ${M(v)}`:''}.`}}],
['average value','Average value of a line',()=>{const M=v=>String(v).replace('-','−');const m=R(1,4)*2*(R(0,1)?1:-1),c=R(1,9),b=R(1,6),avg=m*b/2+c,P=MATH.poly([m,c],'<i>x</i>');
  return{q:`Find the average value of <i>f</i>(<i>x</i>) = ${P.s} on [0, ${b}].`,a:avg,
   ex:`∫<sub>0</sub><sup>${b}</sup> (${P.s}) d<i>x</i> is a signed trapezoid area ${b}·(${c} ${m*b+c<0?'−':'+'} ${Math.abs(m*b+c)})/2 = ${M(avg*b)}. Divide by ${b}: ${M(avg)}.`}}]]},

{id:'5.3',t:'The fundamental theorem of calculus',
q:[
['ftc part 1,fundamental theorem of calculus','Find <i>d</i>/<i>dx</i> ∫<sub>1</sub><sup><i>x</i></sup> √(<i>t</i><sup>2</sup> + 1) d<i>t</i>.',{e:'sqrt(x^2+1)'},'Part 1 of the theorem: the derivative of ∫<sub><i>a</i></sub><sup><i>x</i></sup> <i>f</i>(<i>t</i>) d<i>t</i> is <i>f</i>(<i>x</i>).'],
['ftc part 1,fundamental theorem of calculus','Find <i>d</i>/<i>dx</i> ∫<sub><i>x</i></sub><sup>5</sup> <i>e</i><sup><i>t</i><sup>2</sup></sup> d<i>t</i>.',{e:'-e^(x^2)'},'∫<sub><i>x</i></sub><sup>5</sup> = −∫<sub>5</sub><sup><i>x</i></sup>, so the derivative is −<i>e</i><sup><i>x</i><sup>2</sup></sup>.'],
['ftc part 2,fundamental theorem of calculus','Evaluate ∫<sub>0</sub><sup>π</sup> sin <i>x</i> d<i>x</i>.',{n:2},'−cos <i>x</i> from 0 to π: −cos π + cos 0 = 1 + 1 = 2.'],
['mean value theorem for integrals','Find the <i>c</i> in [0, 3] with <i>f</i>(<i>c</i>) equal to the average value of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> on [0, 3]. Give the exact value.',{n:Math.sqrt(3),show:'√3'},'The average value is (1/3)∫<sub>0</sub><sup>3</sup> <i>x</i><sup>2</sup> d<i>x</i> = (1/3)(9) = 3, and <i>c</i><sup>2</sup> = 3 gives <i>c</i> = √3.'],
['ftc part 1,concept','<i>F</i>(<i>x</i>) = ∫<sub>0</sub><sup><i>x</i></sup> (<i>t</i> − 3) d<i>t</i>. At which <i>x</i> in [0, 6] does <i>F</i> have its minimum value?',{n:3},'<i>F</i>′(<i>x</i>) = <i>x</i> − 3 is negative before 3 and positive after, so <i>F</i> falls until <i>x</i> = 3 and then rises.']],
g:[
['integral,fundamental theorem of calculus','Definite integral',()=>{let a=R(1,5)*2,b=R(2,5),c=R(1,6);return{q:`Evaluate ∫ from 0 to ${b} of (${a}x + ${c}) dx.`,a:a/2*b*b+c*b,ex:`Antiderivative: ${a/2}x² + ${c}x. At ${b}: ${a/2*b*b} + ${c*b} = ${a/2*b*b+c*b}.`}},'ca1-gjhllhb'],
['ftc part 1,chain rule','Derivative of an integral with a variable limit',()=>{const k=R(2,4),m=R(2,3),p=R(1,5),j=R(0,2);
  const F=[{s:`(<i>t</i><sup>${m}</sup> + ${p})`,e:u=>`((${u})^${m}+${p})`,show:`(<i>x</i><sup>${k*m}</sup> + ${p})`},
    {s:'cos <i>t</i>',e:u=>`cos(${u})`,show:`cos(<i>x</i><sup>${k}</sup>)`},
    {s:'√(1 + <i>t</i><sup>2</sup>)',e:u=>`sqrt(1+(${u})^2)`,show:`√(1 + <i>x</i><sup>${2*k}</sup>)`}][j];
  return{q:`Find <i>d</i>/<i>dx</i> ∫<sub>0</sub><sup><i>x</i><sup>${k}</sup></sup> ${F.s} d<i>t</i>.`,a:{e:`${F.e('x^'+k)}*${k}*x^${k-1}`},
   ex:`Put the upper limit into the integrand and multiply by its derivative ${k}<i>x</i>${k>2?`<sup>${k-1}</sup>`:''}: ${F.show}·${k}<i>x</i>${k>2?`<sup>${k-1}</sup>`:''}.`}}],
['ftc part 2,fundamental theorem of calculus','Evaluate with an antiderivative',()=>{const M=v=>String(v).replace('-','−');const p=R(1,3)*(R(0,1)?1:-1),q=R(-3,3)||1,c=R(0,4),b=R(2,4);
  const P=MATH.poly([3*p,2*q,c],'<i>x</i>'),F=x=>p*x*x*x+q*x*x+c*x,v=F(b)-F(1);
  return{q:`Evaluate ∫<sub>1</sub><sup>${b}</sup> (${P.s}) d<i>x</i>.`,a:v,
   ex:`An antiderivative is ${MATH.poly([p,q,c,0],'<i>x</i>').s}. It equals ${M(F(b))} at ${b} and ${M(F(1))} at 1, so the integral is ${M(v)}.`}}],
['average value,ftc part 2','Average value with an antiderivative',()=>{const a=R(1,4)*3,b=R(1,4),avg=a*b*b/3;
  return{q:`Find the average value of <i>f</i>(<i>x</i>) = ${a}<i>x</i><sup>2</sup> on [0, ${b}].`,a:avg,
   ex:`(1/${b})∫<sub>0</sub><sup>${b}</sup> ${a}<i>x</i><sup>2</sup> d<i>x</i> = (1/${b})·${a/3}·${b**3} = ${avg}.`}}]]},

{id:'5.4',t:'Integration formulas and the net change theorem',
q:[
['net change,displacement','A particle has velocity <i>v</i>(<i>t</i>) = <i>t</i> − 2 m/s for 0 ≤ <i>t</i> ≤ 4. What is its net displacement over those 4 seconds, in meters?',{n:0},'The integral of velocity gives net displacement: ∫<sub>0</sub><sup>4</sup> (<i>t</i> − 2) d<i>t</i> = 0, because the backwards motion on [0, 2] cancels the forwards motion on [2, 4]. Total distance would need |<i>v</i>| (it is 4 m).','ca1-lu4ocx'],
['total distance,net change','A particle has velocity <i>v</i>(<i>t</i>) = <i>t</i> − 2 m/s for 0 ≤ <i>t</i> ≤ 4. What total distance does it travel, in meters?',{n:4},'Total distance is ∫<sub>0</sub><sup>4</sup> |<i>t</i> − 2| d<i>t</i>: 2 m backwards on [0, 2] plus 2 m forwards on [2, 4].'],
['integration formulas','Find ∫ (3<i>x</i><sup>2</sup> − 4<i>x</i> + 5) d<i>x</i>.',{e:'x^3-2x^2+5x',c:1},'Integrate term by term with the power rule: <i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> + 5<i>x</i> + <i>C</i>.'],
['integration formulas,ftc part 2','Evaluate ∫<sub>1</sub><sup>2</sup> (<i>x</i><sup>3</sup> − 1/<i>x</i><sup>2</sup>) d<i>x</i>.',{n:3.25},'An antiderivative is <i>x</i><sup>4</sup>/4 + 1/<i>x</i>: (4 + 1/2) − (1/4 + 1) = 13/4.'],
['net change','A tank holds 50 L at <i>t</i> = 0. Water flows in at <i>r</i>(<i>t</i>) = 4 − <i>t</i> L/min (negative means flowing out). How many liters are in the tank at <i>t</i> = 6?',{n:56},'Net change theorem: 50 + ∫<sub>0</sub><sup>6</sup> (4 − <i>t</i>) d<i>t</i> = 50 + (24 − 18) = 56.'],
['even and odd functions','Evaluate ∫<sub>−π/2</sub><sup>π/2</sup> (<i>x</i><sup>5</sup> + cos <i>x</i>) d<i>x</i>.',{n:2},'<i>x</i><sup>5</sup> is odd, so its part is 0. cos <i>x</i> is even: 2∫<sub>0</sub><sup>π/2</sup> cos <i>x</i> d<i>x</i> = 2.']],
g:[
['net change,displacement','Displacement or distance',()=>{const M=v=>String(v).replace('-','−');const p=R(1,4),T=p+R(1,4),dist=R(0,1),disp=T*T/2-p*T,tot=p*p/2+(T-p)*(T-p)/2;
  return{q:`A particle has velocity <i>v</i>(<i>t</i>) = <i>t</i> − ${p} m/s for 0 ≤ <i>t</i> ≤ ${T}. What ${dist?'total distance does it travel':'is its net displacement'}, in meters?`,a:dist?tot:disp,
   ex:dist?`Integrate |<i>v</i>|: ${p*p/2} m backwards on [0, ${p}] plus ${(T-p)*(T-p)/2} m forwards on [${p}, ${T}] = ${tot} m.`
    :`∫<sub>0</sub><sup>${T}</sup> (<i>t</i> − ${p}) d<i>t</i> = ${T*T/2} − ${p*T} = ${M(disp)} m. Backwards motion counts as negative.`}}],
['integration formulas,ftc part 2','Integral of a root',()=>{const b=[4,9,16][R(0,2)],a=R(1,6),r=Math.sqrt(b),num=2*a*(b*r-1);
  return{q:`Evaluate ∫<sub>1</sub><sup>${b}</sup> ${a===1?'':a}√<i>x</i> d<i>x</i>.`,a:num/3,
   ex:`An antiderivative is (${MATH.frac(2*a,3)})<i>x</i><sup>3/2</sup>. ${b}<sup>3/2</sup> = ${b*r}, so the value is (${MATH.frac(2*a,3)})(${b*r} − 1) = ${MATH.frac(num,3)}.`}}],
['net change','Net change from a rate',()=>{const A=R(2,20)*10,m=R(1,4)*2,c=R(-3,10)||3,T=R(2,6),v=A+m*T*T/2+c*T;
  return{q:`A population is ${A} at <i>t</i> = 0 and changes at the rate <i>P</i>′(<i>t</i>) = ${MATH.poly([m,c],'<i>t</i>').s} per year. Find <i>P</i>(${T}).`,a:v,
   ex:`<i>P</i>(${T}) = ${A} + ∫<sub>0</sub><sup>${T}</sup> <i>P</i>′(<i>t</i>) d<i>t</i> = ${A} + ${m*T*T/2} ${c<0?'−':'+'} ${Math.abs(c*T)} = ${v}.`}}]]},

{id:'5.5',t:'Substitution',
q:[
['substitution','Find ∫ 2<i>x</i>(<i>x</i><sup>2</sup> + 1)<sup>5</sup> d<i>x</i>.',{e:'(x^2+1)^6/6',c:1},'With <i>u</i> = <i>x</i><sup>2</sup> + 1, <i>du</i> = 2<i>x dx</i>, so it is ∫<i>u</i><sup>5</sup> <i>du</i> = <i>u</i><sup>6</sup>/6 + <i>C</i>.'],
['substitution','Find ∫ <i>x</i> sin(<i>x</i><sup>2</sup>) d<i>x</i>.',{e:'-cos(x^2)/2',c:1},'With <i>u</i> = <i>x</i><sup>2</sup>, <i>x dx</i> = <i>du</i>/2, so it is (1/2)∫ sin <i>u du</i> = −cos(<i>x</i><sup>2</sup>)/2 + <i>C</i>.'],
['substitution','Find ∫ <i>x</i>√(<i>x</i> − 1) d<i>x</i>.',{e:'(2/5)(x-1)^(5/2)+(2/3)(x-1)^(3/2)',c:1,d:[1.1,4]},'With <i>u</i> = <i>x</i> − 1, <i>x</i> = <i>u</i> + 1: ∫ (<i>u</i><sup>3/2</sup> + <i>u</i><sup>1/2</sup>) <i>du</i> = (2/5)<i>u</i><sup>5/2</sup> + (2/3)<i>u</i><sup>3/2</sup> + <i>C</i>.'],
['substitution in definite integrals','Evaluate ∫<sub>0</sub><sup>1</sup> <i>x</i>(1 − <i>x</i><sup>2</sup>)<sup>4</sup> d<i>x</i>.',{n:.1},'With <i>u</i> = 1 − <i>x</i><sup>2</sup>, <i>x dx</i> = −<i>du</i>/2 and the limits become 1 and 0: (1/2)∫<sub>0</sub><sup>1</sup> <i>u</i><sup>4</sup> <i>du</i> = 1/10.'],
['substitution in definite integrals,concept','With <i>u</i> = 2<i>x</i> + 1, the integral ∫<sub>0</sub><sup>4</sup> √(2<i>x</i> + 1) d<i>x</i> becomes (1/2)∫<sub>1</sub><sup><i>b</i></sup> √<i>u</i> d<i>u</i>. What is <i>b</i>?',{n:9},'The limits change with the variable: when <i>x</i> = 4, <i>u</i> = 2·4 + 1 = 9.'],
['substitution in definite integrals','Evaluate ∫<sub>0</sub><sup>4</sup> √(2<i>x</i> + 1) d<i>x</i>.',{n:26/3},'(1/2)∫<sub>1</sub><sup>9</sup> <i>u</i><sup>1/2</sup> <i>du</i> = (1/3)(9<sup>3/2</sup> − 1) = (27 − 1)/3 = 26/3.']],
g:[
['substitution','Power of an inner function',()=>{const n=R(2,3),m=R(2,5),c=(R(1,6))*(R(0,1)?1:-1),P=MATH.poly([1,...Array(n-1).fill(0),c],'<i>x</i>');
  return{q:`Find ∫ <i>x</i>${n>2?`<sup>${n-1}</sup>`:''}(${P.s})<sup>${m}</sup> d<i>x</i>.`,a:{e:`(x^${n}+(${c}))^${m+1}/${n*(m+1)}`,c:1,show:`(${P.s})<sup>${m+1}</sup>/${n*(m+1)} + <i>C</i>`},
   ex:`<i>u</i> = ${P.s}, <i>du</i> = ${n}<i>x</i>${n>2?`<sup>${n-1}</sup>`:''} <i>dx</i>: (1/${n})∫<i>u</i><sup>${m}</sup> <i>du</i> = (${P.s})<sup>${m+1}</sup>/${n*(m+1)} + <i>C</i>.`}}],
['substitution in definite integrals','Definite integral with a root',()=>{const[b,c]=[[3,16],[4,9],[8,36],[12,25],[6,64],[15,64],[5,144]][R(0,6)],a=R(1,4),v=a*(Math.sqrt(b*b+c)-Math.sqrt(c));
  return{q:`Evaluate ∫<sub>0</sub><sup>${b}</sup> ${a===1?'':a}<i>x</i>/√(<i>x</i><sup>2</sup> + ${c}) d<i>x</i>.`,a:v,
   ex:`<i>u</i> = <i>x</i><sup>2</sup> + ${c} runs from ${c} to ${b*b+c}, and <i>x dx</i> = <i>du</i>/2: ${a}·[√<i>u</i>] = ${a}(${Math.sqrt(b*b+c)} − ${Math.sqrt(c)}) = ${v}.`}}],
['substitution','Trig function of a multiple of x',()=>{const M=v=>String(v).replace('-','−');const k=R(2,6),a=R(1,5)*k*(R(0,1)?1:-1),j=R(0,2),s=a/k;
  const T=[['cos','sin',s],['sin','cos',-s],['sec<sup>2</sup>','tan',s]][j],co=T[2]===1?'':T[2]===-1?'−':M(T[2]),ans=`${co}${co&&co!=='−'?' ':''}${T[1]}(${k}<i>x</i>) + <i>C</i>`;
  return{q:`Find ∫ ${M(a)} ${T[0]}(${k}<i>x</i>) d<i>x</i>.`,a:{e:`${T[2]}*${T[1]}(${k}*x)`,c:1,show:ans},
   ex:`With <i>u</i> = ${k}<i>x</i>, <i>dx</i> = <i>du</i>/${k}, and ∫ ${T[0]} <i>u du</i> = ${j===1?'−cos':T[1]} <i>u</i> + <i>C</i>: the answer is ${ans}.`}}]]},

{id:'5.6',t:'Integrals involving exponential and logarithmic functions',
q:[
['logarithmic integrals','Find ∫ 4/(2<i>x</i> − 1) d<i>x</i>. Use |…| where it is needed.',{e:'2ln(abs(2x-1))',c:1,show:'2 ln|2<i>x</i> − 1| + <i>C</i>'},'With <i>u</i> = 2<i>x</i> − 1, <i>du</i> = 2 <i>dx</i>: 2∫<i>du</i>/<i>u</i> = 2 ln|<i>u</i>| + <i>C</i>.'],
['logarithmic integrals','Find ∫ tan <i>x</i> d<i>x</i>. Use |…| where it is needed.',{e:'-ln(abs(cos(x)))',c:1,show:'−ln|cos <i>x</i>| + <i>C</i>'},'tan <i>x</i> = sin <i>x</i>/cos <i>x</i>; with <i>u</i> = cos <i>x</i>, <i>du</i> = −sin <i>x dx</i>, giving −ln|cos <i>x</i>| + <i>C</i> (= ln|sec <i>x</i>| + <i>C</i>).'],
['logarithmic integrals,substitution in definite integrals','Evaluate ∫<sub>1</sub><sup><i>e</i></sup> (ln <i>x</i>)/<i>x</i> d<i>x</i>.',{n:.5},'With <i>u</i> = ln <i>x</i>, <i>du</i> = <i>dx</i>/<i>x</i> and <i>u</i> runs from 0 to 1: ∫<sub>0</sub><sup>1</sup> <i>u du</i> = 1/2.'],
['exponential integrals','Find ∫ 2<sup><i>x</i></sup> d<i>x</i>.',{e:'2^x/ln(2)',c:1},'∫ <i>a</i><sup><i>x</i></sup> <i>dx</i> = <i>a</i><sup><i>x</i></sup>/ln <i>a</i> + <i>C</i>, since the derivative of <i>a</i><sup><i>x</i></sup> is <i>a</i><sup><i>x</i></sup> ln <i>a</i>.'],
['exponential integrals,logarithmic integrals','Find ∫ <i>e</i><sup><i>x</i></sup>/(<i>e</i><sup><i>x</i></sup> + 1) d<i>x</i>.',{e:'ln(e^x+1)',c:1},'With <i>u</i> = <i>e</i><sup><i>x</i></sup> + 1, <i>du</i> = <i>e</i><sup><i>x</i></sup> <i>dx</i>: ln(<i>e</i><sup><i>x</i></sup> + 1) + <i>C</i> (no bars needed, it is always positive).'],
['logarithmic integrals,concept','Is ∫<sub>−1</sub><sup>1</sup> (1/<i>x</i>) d<i>x</i> a defined definite integral (could you get it as ln|1| − ln|−1| = 0)? Answer yes or no.',{w:['no','n']},'No. 1/<i>x</i> is unbounded at 0, which lies inside [−1, 1], so the fundamental theorem does not apply there.']],
g:[
['exponential integrals','Integral of an exponential',()=>{const k=(R(2,5))*(R(0,1)?1:-1),a=R(1,4)*(R(0,1)?1:Math.abs(k));
  return{q:`Find ∫ ${a===1?'':a}<i>e</i><sup>${k}<i>x</i></sup> d<i>x</i>.`.replace(/<sup>-/g,'<sup>−'),a:{e:`${a}/(${k})*e^(${k}*x)`,c:1,show:`(${MATH.frac(a,k)})<i>e</i><sup>${String(k).replace('-','−')}<i>x</i></sup> + <i>C</i>`},
   ex:`∫ <i>e</i><sup><i>kx</i></sup> <i>dx</i> = <i>e</i><sup><i>kx</i></sup>/<i>k</i> + <i>C</i>, so the answer is (${MATH.frac(a,k)})<i>e</i><sup>${k}<i>x</i></sup> + <i>C</i>.`.replace(/<sup>-/g,'<sup>−')}}],
['logarithmic integrals','Definite integral of k/x',()=>{const k=R(2,9),p=R(1,4);
  return{q:`Evaluate ∫<sub>1</sub><sup><i>e</i><sup>${p}</sup></sup> ${k}/<i>x</i> d<i>x</i>.`,a:k*p,
   ex:`${k} ln <i>x</i> from 1 to <i>e</i><sup>${p}</sup>: ${k}(${p} − 0) = ${k*p}.`}}],
['logarithmic integrals,substitution','Logarithm from a substitution',()=>{const n=R(2,4),c=R(1,9),P=MATH.poly([1,...Array(n-1).fill(0),c],'<i>x</i>');
  return{q:`Find ∫ <i>x</i>${n>2?`<sup>${n-1}</sup>`:''}/(${P.s}) d<i>x</i>. Use |…| where it is needed.`,a:{e:`ln(abs(x^${n}+${c}))/${n}`,c:1,show:`(1/${n}) ln|${P.s}| + <i>C</i>`},
   ex:`<i>u</i> = ${P.s}, <i>du</i> = ${n}<i>x</i>${n>2?`<sup>${n-1}</sup>`:''} <i>dx</i>: (1/${n})∫<i>du</i>/<i>u</i> = (1/${n}) ln|${P.s}| + <i>C</i>.`}}]]},

{id:'5.7',t:'Integrals resulting in inverse trigonometric functions',
q:[
['inverse trig integrals','Find ∫ 1/√(9 − <i>x</i><sup>2</sup>) d<i>x</i>.',{e:'arcsin(x/3)',c:1,d:[-2.9,2.9]},'∫ <i>du</i>/√(<i>a</i><sup>2</sup> − <i>u</i><sup>2</sup>) = arcsin(<i>u</i>/<i>a</i>) + <i>C</i> with <i>a</i> = 3.'],
['inverse trig integrals','Evaluate ∫<sub>0</sub><sup>1</sup> 1/(1 + <i>x</i><sup>2</sup>) d<i>x</i>. Give the exact value.',{n:Math.PI/4,show:'π/4'},'arctan 1 − arctan 0 = π/4.'],
['inverse trig integrals','Evaluate ∫<sub>2</sub><sup>4</sup> 1/(<i>x</i>√(<i>x</i><sup>2</sup> − 4)) d<i>x</i>. Give the exact value.',{n:Math.PI/6,show:'π/6'},'∫ <i>du</i>/(<i>u</i>√(<i>u</i><sup>2</sup> − <i>a</i><sup>2</sup>)) = (1/<i>a</i>) arcsec(|<i>u</i>|/<i>a</i>): (1/2)(arcsec 2 − arcsec 1) = (1/2)(π/3) = π/6.'],
['inverse trig integrals,completing the square','Find ∫ 1/(<i>x</i><sup>2</sup> + 2<i>x</i> + 5) d<i>x</i>.',{e:'(1/2)arctan((x+1)/2)',c:1},'Complete the square: (<i>x</i> + 1)<sup>2</sup> + 4. With <i>u</i> = <i>x</i> + 1 and <i>a</i> = 2 the answer is (1/2) arctan((<i>x</i> + 1)/2) + <i>C</i>.'],
['inverse trig integrals,substitution','Find ∫ <i>e</i><sup><i>x</i></sup>/(1 + <i>e</i><sup>2<i>x</i></sup>) d<i>x</i>.',{e:'arctan(e^x)',c:1},'With <i>u</i> = <i>e</i><sup><i>x</i></sup>, <i>du</i> = <i>e</i><sup><i>x</i></sup> <i>dx</i> and <i>e</i><sup>2<i>x</i></sup> = <i>u</i><sup>2</sup>: ∫<i>du</i>/(1 + <i>u</i><sup>2</sup>) = arctan(<i>e</i><sup><i>x</i></sup>) + <i>C</i>.']],
g:[
['inverse trig integrals','Definite arctan integral',()=>{const PI=(p,q)=>{const f=MATH.frac(p,q).split('/');return (f[0]==='1'?'':f[0])+'π'+(f[1]?'/'+f[1]:'')};const a=R(1,5),k=a*R(1,4),r3=R(0,1),v=k*Math.PI/(a*(r3?3:4));
  return{q:`Evaluate ∫<sub>0</sub><sup>${r3?(a===1?'':a)+'√3':a}</sup> ${k}/(${a*a} + <i>x</i><sup>2</sup>) d<i>x</i>. Give the exact value.`,a:{n:v,show:PI(k,a*(r3?3:4))},
   ex:`(${k}/${a}) arctan(<i>x</i>/${a}) from 0 to the top: ${k/a}·arctan(${r3?'√3':'1'}) = ${k/a}·π/${r3?3:4} = ${PI(k,a*(r3?3:4))}.`}}],
['inverse trig integrals','Definite arcsin integral',()=>{const PI=(p,q)=>{const f=MATH.frac(p,q).split('/');return (f[0]==='1'?'':f[0])+'π'+(f[1]?'/'+f[1]:'')};const a=R(1,5)*2,k=R(1,6),r3=R(0,1),v=k*Math.PI/(r3?3:6),top=r3?(a/2===1?'':a/2)+'√3':a/2;
  return{q:`Evaluate ∫<sub>0</sub><sup>${top}</sup> ${k}/√(${a*a} − <i>x</i><sup>2</sup>) d<i>x</i>. Give the exact value.`,a:{n:v,show:PI(k,r3?3:6)},
   ex:`${k} arcsin(<i>x</i>/${a}) from 0 to ${top}: ${k}·arcsin(${r3?'√3/2':'1/2'}) = ${k}·π/${r3?3:6} = ${PI(k,r3?3:6)}.`}}],
['inverse trig integrals','Indefinite arcsin or arctan',()=>{const a=R(2,6),k=R(1,5)*a,j=R(0,1);
  return j?{q:`Find ∫ ${k}/(${a*a} + <i>x</i><sup>2</sup>) d<i>x</i>.`,a:{e:`${k/a}*arctan(x/${a})`,c:1},ex:`∫ <i>du</i>/(<i>a</i><sup>2</sup> + <i>u</i><sup>2</sup>) = (1/<i>a</i>) arctan(<i>u</i>/<i>a</i>) + <i>C</i>, so the answer is ${k/a} arctan(<i>x</i>/${a}) + <i>C</i>.`}
   :{q:`Find ∫ ${k}/√(${a*a} − <i>x</i><sup>2</sup>) d<i>x</i>.`,a:{e:`${k}*arcsin(x/${a})`,c:1,d:[-.9*a,.9*a]},ex:`∫ <i>du</i>/√(<i>a</i><sup>2</sup> − <i>u</i><sup>2</sup>) = arcsin(<i>u</i>/<i>a</i>) + <i>C</i>, so the answer is ${k} arcsin(<i>x</i>/${a}) + <i>C</i>.`}}]]}
);

// The final exam. None of these are in the section quizzes: the same ideas, with new numbers or a new shape.
const FIN={q:[
['domain and range,logarithms','Find the domain of <i>f</i>(<i>x</i>) = ln(9 − <i>x</i><sup>2</sup>). Give it as an interval.',{iv:'(-3,3)'},'ln needs a positive input: 9 − x² > 0 exactly when −3 < x < 3.'],
['inverse functions,logarithms','Find the inverse of <i>f</i>(<i>x</i>) = ln(2<i>x</i> − 1), for <i>x</i> > 1/2. Give <i>f</i><sup>−1</sup>(<i>x</i>).',{e:'(e^x+1)/2',show:'(<i>e</i><sup><i>x</i></sup> + 1)/2'},'Solve y = ln(2x − 1) for x: 2x − 1 = eʸ, so x = (eʸ + 1)/2. Then swap the names.'],
['trigonometric equations','Solve tan <i>x</i> = √3 for 0 ≤ <i>x</i> < 2π. Give the exact solutions separated by commas.',{l:[Math.PI/3,4*Math.PI/3],set:1,show:'π/3, 4π/3'},'tan is √3 at π/3, and tan repeats every π, so the other solution is 4π/3.'],
['infinite limits,one-sided limits','Find lim<sub><i>x</i>→2<sup>+</sup></sub> (<i>x</i> + 1)/(<i>x</i> − 2). Type inf or −inf if it is infinite.',{n:Infinity,show:'∞'},'Near 2 the top is about 3 and the bottom is small and positive from the right, so the quotient grows without bound.'],
['limits that do not exist,one-sided limits','Find lim<sub><i>x</i>→0</sub> |<i>x</i>|/(3<i>x</i>). Give the value, or type dne if it does not exist.',{w:['dne','does not exist']},'From the right it is 1/3 and from the left −1/3. The one-sided limits differ, so the limit does not exist.'],
['limits by rationalizing','Find lim<sub><i>x</i>→4</sub> (<i>x</i> − 4)/(√<i>x</i> − 2).',{n:4},'x − 4 = (√x − 2)(√x + 2), so the quotient is √x + 2, which tends to 4.'],
['epsilon-delta,limit definition,proof','Prove from the definition that lim<sub><i>x</i>→3</sub> <i>x</i><sup>2</sup> = 9.',{proof:[
  'Let ε > 0 be arbitrary.',
  ['Choose δ = min(1, ε/7).',{e:'min(1,ε/7)',v:'ε',d:[.01,20],show:'min(1, ε/7)'},'What δ did your proof choose? Give it in terms of ε.'],
  'Suppose 0 < |x − 3| < δ.',
  'Factor: |x<sup>2</sup> − 9| = |x − 3| · |x + 3|.',
  ['Since |x − 3| < 1, x is between 2 and 4, so |x + 3| < 7.',{n:7},'Your proof bounded |x + 3| by a constant while |x − 3| < 1. What constant?'],
  'So |x<sup>2</sup> − 9| < 7|x − 3| < 7 · ε/7 = ε.',
  'Since ε was arbitrary, the limit is 9 by the definition.']},
 'Unlike a linear function, |x + 3| is not constant, so first keep x near 3 (δ ≤ 1) to bound it, then shrink δ further.'],
['derivative definition,difference quotient,proof','Prove from the limit definition that the derivative of 1/<i>x</i> is −1/<i>x</i><sup>2</sup>, for <i>x</i> ≠ 0.',{proof:[
  'Write f′(x) = lim<sub>h→0</sub> (1/(x + h) − 1/x)/h.',
  ['Combine the fractions: 1/(x + h) − 1/x = −h/(x(x + h)).',{e:'-h/(x(x+h))',v:'x,h',d:[.5,3],show:'−<i>h</i>/(<i>x</i>(<i>x</i> + <i>h</i>))'},'What did 1/(x + h) − 1/x become over a common denominator? Use x and h.'],
  ['Divide by h (h ≠ 0): the quotient is −1/(x(x + h)).',{e:'-1/(x(x+h))',v:'x,h',d:[.5,3],show:'−1/(<i>x</i>(<i>x</i> + <i>h</i>))'},'What is the difference quotient after cancelling h?'],
  ['Let h → 0. The limit is −1/x<sup>2</sup>, since x + h → x ≠ 0.',{e:'-1/x^2',d:[.5,3],show:'−1/<i>x</i><sup>2</sup>'},'What limit did you reach as h → 0?'],
  'Say why the limit can be taken: −1/(x(x + h)) is continuous in h at h = 0 when x ≠ 0.']},
 'The work is the algebra of the common denominator. After that the h cancels and the limit is a substitution.'],
['implicit differentiation','The point (3, 1) is on the curve <i>x</i><sup>2</sup><i>y</i> + <i>y</i><sup>3</sup> = 10. Find d<i>y</i>/d<i>x</i> there.',{n:-.5},'2xy + x²y′ + 3y²y′ = 0, so y′ = −2xy/(x² + 3y²) = −6/12 = −1/2.'],
['logarithmic differentiation','<i>y</i> = <i>x</i><sup>sin <i>x</i></sup> for <i>x</i> > 0. Find d<i>y</i>/d<i>x</i> at <i>x</i> = π/2.',{n:1},'ln y = sin x · ln x, so y′/y = cos x · ln x + (sin x)/x. At π/2 that is 0 + 2/π, and y = π/2, so y′ = 1.'],
['mean value theorem,proof','Prove that |sin <i>a</i> − sin <i>b</i>| ≤ |<i>a</i> − <i>b</i>| for all real <i>a</i> and <i>b</i>.',{proof:[
  'If a = b, both sides are 0. Otherwise suppose a < b (the other case is the same with them swapped).',
  'sin is continuous on [a, b] and differentiable on (a, b), so the mean value theorem applies.',
  ['There is c in (a, b) with sin b − sin a = f′(c)(b − a), where f′(x) = cos x.',{e:'cos(x)',show:'cos <i>x</i>'},'Which derivative did your proof use? Give f′(x) for f(x) = sin x.'],
  ['|cos c| ≤ 1 for every c.',{n:1},'What bound on |cos c| did your proof use?'],
  'So |sin b − sin a| = |cos c| · |b − a| ≤ |b − a|.']},
 'The mean value theorem turns a difference of values into a derivative times a difference of inputs. A bound on the derivative then bounds the difference.'],
["l'hôpital's rule,indeterminate forms",'Find lim<sub><i>x</i>→0</sub> (tan <i>x</i> − <i>x</i>)/<i>x</i><sup>3</sup>.',{n:1/3},'0/0 three times over: (sec²x − 1)/(3x²) = tan²x/(3x²), and tan x/x → 1, so the limit is 1/3.'],
['total distance,net change','A particle has velocity <i>v</i>(<i>t</i>) = <i>t</i><sup>2</sup> − 4<i>t</i> + 3 m/s. How far does it travel in total, in metres, from <i>t</i> = 0 to <i>t</i> = 3?',{n:8/3},'v changes sign at t = 1. ∫₀¹ v dt = 4/3 and ∫₁³ v dt = −4/3, so the distance is 4/3 + 4/3 = 8/3 m (while the net displacement is 0).'],
['logarithmic integrals,substitution','Evaluate ∫<sub>1</sub><sup><i>e</i><sup>2</sup></sup> (ln <i>x</i>)<sup>2</sup>/<i>x</i> d<i>x</i>.',{n:8/3},'With u = ln x, du = dx/x and u runs from 0 to 2: ∫₀² u² du = 8/3.'],
['linear approximation','Use the linear approximation of ∛<i>x</i> at 8 to estimate ∛8.3.',{n:2.025,tol:1e-6},'f(8) = 2 and f′(x) = 1/(3x<sup>2/3</sup>), so f′(8) = 1/12. Then ∛8.3 ≈ 2 + 0.3/12 = 2.025.']],
g:[
['limits by simplifying','Cubes over squares',()=>{const a=R(2,6);return{q:`Find lim<sub><i>x</i>→${a}</sub> (<i>x</i><sup>3</sup> − ${a**3})/(<i>x</i><sup>2</sup> − ${a*a}).`,a:{n:3*a/2,show:MATH.frac(3*a,2)},ex:`Factor: (x − ${a})(x² + ${a}x + ${a*a}) over (x − ${a})(x + ${a}). Cancel and substitute: ${3*a*a}/${2*a} = ${MATH.frac(3*a,2)}.`}}],
['trigonometric limits','Sine over tangent',()=>{let a=R(2,7),b=R(2,7);if(a===b)b++;return{q:`Find lim<sub><i>x</i>→0</sub> sin(${a}<i>x</i>)/tan(${b}<i>x</i>).`,a:{n:a/b,show:MATH.frac(a,b)},ex:`sin(${a}x)/tan(${b}x) = [sin(${a}x)/(${a}x)] · [${b}x/tan(${b}x)] · ${a}/${b}, and the two brackets tend to 1.`}}],
['continuity,types of discontinuity','Fill a removable discontinuity',()=>{const a=R(2,9);return{q:`<i>f</i>(<i>x</i>) = (<i>x</i><sup>2</sup> − ${a*a})/(<i>x</i> − ${a}) for <i>x</i> ≠ ${a}. What value of <i>f</i>(${a}) makes <i>f</i> continuous everywhere?`,a:2*a,ex:`For x ≠ ${a}, f(x) = x + ${a}, which tends to ${2*a}. Defining f(${a}) = ${2*a} removes the hole.`}}],
['product rule,exponential derivatives','Product with an exponential at 0',()=>{const a=R(2,9),k=R(2,5),b=R(1,4);return{q:`<i>f</i>(<i>x</i>) = (<i>x</i><sup>2</sup> + ${b}<i>x</i> + ${a})<i>e</i><sup>${k}<i>x</i></sup>. Find <i>f</i>′(0).`,a:b+k*a,ex:`f′(x) = (2x + ${b})e<sup>${k}x</sup> + ${k}(x² + ${b}x + ${a})e<sup>${k}x</sup>. At 0: ${b} + ${k*a} = ${b+k*a}.`}}],
['quotient rule','Quotient at a point',()=>{const a=R(1,5),b=R(1,6),c=R(1,3),d=c*c+1,num=a*d-2*c*(a*c+b);return{q:`<i>f</i>(<i>x</i>) = (${a===1?'':a}<i>x</i> + ${b})/(<i>x</i><sup>2</sup> + 1). Find <i>f</i>′(${c}).`,a:{n:num/(d*d),show:MATH.frac(num,d*d)},ex:`f′(x) = [${a}(x² + 1) − 2x(${a}x + ${b})]/(x² + 1)². At ${c}: (${a*d} − ${2*c*(a*c+b)})/${d*d} = ${MATH.frac(num,d*d)}.`}}],
['inverse function derivative','Slope of an inverse',()=>{const k=R(1,5),c=R(1,2),m=c**3+k*c+1;return{q:`<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> + ${k===1?'':k}<i>x</i> + 1 is one-to-one. Find (<i>f</i><sup>−1</sup>)′(${m}).`,a:{n:1/(3*c*c+k),show:MATH.frac(1,3*c*c+k)},ex:`f(${c}) = ${m}, so (f⁻¹)′(${m}) = 1/f′(${c}) = 1/(3·${c*c} + ${k}) = ${MATH.frac(1,3*c*c+k)}.`}}],
['related rates','Shadow from a lamppost',()=>{const H=R(4,9),p=R(1,2),v=R(1,3);return{q:`A person ${p} m tall walks straight away from a ${H} m lamppost at ${v} m/s. How fast, in m/s, is the tip of their shadow moving away from the post?`,a:{n:v*H/(H-p),show:MATH.frac(v*H,H-p)},ex:`If the person is x m from the post and the shadow is s m long, similar triangles give s/${p} = (x + s)/${H}, so s = ${MATH.frac(p,H-p)}x and the tip is at x + s = ${MATH.frac(H,H-p)}x. Its speed is ${MATH.frac(H,H-p)} · ${v} = ${MATH.frac(v*H,H-p)}.`}}],
['absolute extrema,critical points','Absolute maximum on an interval',()=>{const a=R(1,3),lo=-a-1,hi=a+R(1,2),f=x=>x**3-3*a*a*x,c=[lo,-a,a,hi],M=Math.max(...c.map(f));return{q:`Find the absolute maximum value of <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − ${3*a*a}<i>x</i> on [${String(lo).replace('-','−')}, ${hi}].`,a:M,ex:`f′(x) = 3x² − ${3*a*a} = 0 at x = ±${a}. Compare f at the critical points and the ends: ${c.map(x=>`f(${String(x).replace('-','−')}) = ${String(f(x)).replace('-','−')}`).join(', ')}. The largest is ${M}.`}}],
['mean value theorem','Mean value point for ln x',()=>{const b=R(2,6);return{q:`Find the number <i>c</i> that the mean value theorem gives for <i>f</i>(<i>x</i>) = ln <i>x</i> on [1, ${b}]. Give it exactly or to 4 significant figures.`,a:{n:(b-1)/Math.log(b),show:`${b-1}/ln ${b} ≈ ${((b-1)/Math.log(b)).toFixed(4)}`},ex:`f′(c) = 1/c must equal (ln ${b} − ln 1)/(${b} − 1), so c = ${b-1}/ln ${b}.`}}],
['inflection points,concavity','Inflection points of a quartic',()=>{const k=R(1,4);return{q:`Find all inflection points of <i>f</i>(<i>x</i>) = <i>x</i><sup>4</sup> − ${6*k*k}<i>x</i><sup>2</sup> + <i>x</i>. Give the <i>x</i>-values separated by commas.`,a:{l:[-k,k],set:1},ex:`f″(x) = 12x² − ${12*k*k}, which is 0 at x = ±${k} and changes sign at both.`}}],
['limits at infinity','A root minus a line',()=>{const a=R(1,4),b=R(1,9)*2;return{q:`Find lim<sub><i>x</i>→∞</sub> (√(${a*a}<i>x</i><sup>2</sup> + ${b}<i>x</i>) − ${a===1?'':a}<i>x</i>).`,a:{n:b/(2*a),show:MATH.frac(b,2*a)},ex:`Multiply by the conjugate: ${b}x/(√(${a*a}x² + ${b}x) + ${a}x). Divide top and bottom by x: ${b}/(${a} + ${a}) = ${MATH.frac(b,2*a)}.`}}],
['optimization','Rectangle under a parabola',()=>{const m=R(1,3),k=3*m*m;return{q:`A rectangle has its base on the <i>x</i>-axis and its top corners on <i>y</i> = ${k} − <i>x</i><sup>2</sup>. What is the largest area it can have?`,a:4*m**3,ex:`With corners at ±x, A = 2x(${k} − x²). A′ = ${2*k} − 6x² = 0 gives x = ${m}, so A = ${2*m} · ${k-m*m} = ${4*m**3}.`}}],
["newton's method",'A cube root by Newton',()=>{const a=R(9,20),x1=2-(8-a)/12;return{q:`Use one step of Newton's method on <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − ${a}, starting from <i>x</i><sub>0</sub> = 2, to estimate ∛${a}.`,a:{n:x1,tol:1e-6,show:MATH.frac(24-(8-a),12)},ex:`x₁ = 2 − f(2)/f′(2) = 2 − (8 − ${a})/12 = ${MATH.frac(24-(8-a),12)}.`}}],
['initial value problems,antiderivatives','Two antiderivatives from conditions',()=>{const k=R(1,4),p=R(-3,3),q=R(1,6);return{q:`<i>f</i>″(<i>x</i>) = 6<i>x</i> + ${2*k}, <i>f</i>′(0) = ${String(p).replace('-','−')} and <i>f</i>(0) = ${q}. Find <i>f</i>(1).`,a:1+k+p+q,ex:`f′(x) = 3x² + ${2*k}x + ${p}, then f(x) = x³ + ${k}x² + ${p}x + ${q}, so f(1) = ${1+k+p+q}.`}}],
['riemann sums','Right sum with half steps',()=>{const k=R(1,5),xs=[1.5,2,2.5,3],s=xs.reduce((a,x)=>a+(x*x+k)*.5,0);return{q:`Approximate ∫<sub>1</sub><sup>3</sup> (<i>x</i><sup>2</sup> + ${k}) d<i>x</i> with rectangles of width 1/2, using the height at each right end.`,a:s,ex:`Heights at 1.5, 2, 2.5 and 3 are ${xs.map(x=>x*x+k).join(', ')}. Their sum times 1/2 is ${s}.`}}],
['ftc part 1,chain rule','Both limits move',()=>{const k=R(2,4);return{q:`Find d/d<i>x</i> ∫<sub>${k}<i>x</i></sub><sup><i>x</i><sup>2</sup></sup> <i>t</i><sup>3</sup> d<i>t</i>.`,a:{e:`2x^7-${k**4}x^3`},ex:`Upper limit: (x²)³ · 2x = 2x⁷. Lower limit: (${k}x)³ · ${k} = ${k**4}x³. The derivative is 2x⁷ − ${k**4}x³.`}}],
['substitution in definite integrals,exponential integrals','x times e to the x squared',()=>{const a=R(1,2),b=a*a;return{q:`Evaluate ∫<sub>0</sub><sup>${a}</sup> <i>x</i><i>e</i><sup><i>x</i><sup>2</sup></sup> d<i>x</i>. Give the exact value or 4 significant figures.`,a:{n:(Math.exp(b)-1)/2,show:`(e<sup>${b}</sup> − 1)/2`},ex:`u = x², du = 2x dx, and u runs from 0 to ${b}: ½∫₀<sup>${b}</sup> eᵘ du = (e<sup>${b}</sup> − 1)/2.`}}],
['inverse trig integrals,substitution','Arctangent after a substitution',()=>{const a=R(1,3);return{q:`Evaluate ∫<sub>0</sub><sup>${a}</sup> <i>x</i>/(${a**4} + <i>x</i><sup>4</sup>) d<i>x</i>. Give the exact value.`,a:{n:Math.PI/(8*a*a),show:`π/${8*a*a}`},ex:`u = x², du = 2x dx, u from 0 to ${a*a}: ½∫₀<sup>${a*a}</sup> du/(${a**4} + u²) = ½ · (1/${a*a}) arctan(1) = π/${8*a*a}.`}}],
['average value','Average of a cube',()=>{const b=R(1,4)*2;return{q:`Find the average value of <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> on [0, ${b}].`,a:b**3/4,ex:`(1/${b})∫₀<sup>${b}</sup> x³ dx = (1/${b}) · ${b**4}/4 = ${b**3/4}.`}}]]};

course('ca1',{fresh:1,chs:{1:'Functions and graphs',2:'Limits',3:'Derivatives',4:'Applications of derivatives',5:'Integration'},secs:SECS,fin:FIN});}
