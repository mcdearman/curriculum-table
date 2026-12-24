// Calculus II, by the sections of OpenStax Calculus Volume 2, chapters 1 to 6.
// Chapter 1 reviews integration (it repeats the end of Calculus I); chapters 2 to 6 are new.
// Each section has a quiz of typed problems; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// Helpers for the generators. mn shows a number with a real minus sign; fr is a fraction in lowest terms;
// pl a polynomial from its coefficients; piF(p,q) shows pπ/q; sgn(c) is " + c" or " − c".
const mn=x=>String(x).replace(/-/g,'−'),fr=(p,q)=>MATH.frac(p,q),pl=(c,v)=>MATH.poly(c,v).s,pk=a=>a[R(0,a.length-1)];
const sgn=c=>c<0?` − ${-c}`:` + ${c}`,cf=(c,v)=>c===1?v:c===-1?'−'+v:mn(c)+v;
const piF=(p,q)=>{const[a,b]=MATH.frac(p,q).split('/');return(a==='1'?'':a==='−1'?'−':a)+'π'+(b?'/'+b:'')};
const X='<i>x</i>',T='<i>t</i>',N='<i>n</i>',Y='<i>y</i>';
const int=(a,b,f,v='x')=>`∫<sub>${mn(a)}</sub><sup>${mn(b)}</sup> ${f} d<i>${v}</i>`,ind=(f,v='x')=>`∫ ${f} d<i>${v}</i>`;
const fact=n=>n<2?1:n*fact(n-1);
// ---- Chapter 1: Integration (review) ----
SECS.push(
{id:'1.1',t:'Approximating areas',
q:[
['sigma notation','Evaluate Σ<sub><i>i</i>=1</sub><sup>20</sup> (2<i>i</i> + 1).',{n:440},'Σ2i = 2 · (20 · 21/2) = 420 and Σ1 = 20, so the sum is 440.'],
['sigma notation','Evaluate Σ<sub><i>i</i>=1</sub><sup>6</sup> <i>i</i><sup>3</sup>.',{n:441},'Σi³ = (n(n + 1)/2)² = 21² = 441.'],
['riemann sums,definite integral','Find lim<sub><i>n</i>→∞</sub> Σ<sub><i>i</i>=1</sub><sup><i>n</i></sup> (3/<i>n</i>)(3<i>i</i>/<i>n</i>)<sup>2</sup>.',{n:9},'This is the right-endpoint sum for x² on [0, 3] with Δx = 3/n, so it tends to ∫₀³ x² dx = 9.']],
g:[
['riemann sums','Left Riemann sum',()=>{const n=R(3,6),k=R(1,9),s=(n-1)*n*(2*n-1)/6+n*k;
  return{q:`Approximate ${int(0,n,`(${X}<sup>2</sup> + ${k})`)} with ${n} rectangles of width 1, using the height at the left end of each.`,a:s,
  ex:`The left ends are 0, 1, …, ${n-1}. The sum is Σ(i² + ${k}) for i = 0 to ${n-1}, which is ${(n-1)*n*(2*n-1)/6} + ${n*k} = ${s}.`}}],
['riemann sums','Right Riemann sum for k/x',()=>{const n=R(2,4),k=pk([6,12,60]);let s=0;const ts=[];for(let j=2;j<=n+1;j++){s+=k/j;ts.push(fr(k,j))}
  return{q:`Approximate ${int(1,1+n,`${k}/${X}`)} with ${n} rectangles of width 1, using the height at the right end of each. Give the exact value or 4 significant figures.`,a:s,
  ex:`The right ends are 2, …, ${n+1}, with heights ${ts.join(', ')}. Their sum is ${+s.toFixed(4)}. It underestimates, since ${k}/x is decreasing.`}}],
['riemann sums,midpoint rule','Midpoint sum',()=>{const n=R(2,4),c=R(1,6);let s=0;const ms=[];for(let j=1;j<2*n;j+=2){s+=2*(j*j+c);ms.push(j)}
  return{q:`Approximate ${int(0,2*n,`(${X}<sup>2</sup> + ${c})`)} with ${n} rectangles of width 2, using the height at the midpoint of each.`,a:s,
  ex:`The midpoints are ${ms.join(', ')}. The heights are ${ms.map(m=>m*m+c).join(', ')}; their sum times 2 is ${s}.`}}],
['sigma notation','Sum of squares formula',()=>{const n=R(10,30),a=R(2,6),b=R(1,9),s=a*n*(n+1)*(2*n+1)/6+b*n;
  return{q:`Evaluate Σ<sub><i>i</i>=1</sub><sup>${n}</sup> (${a}<i>i</i><sup>2</sup> + ${b}).`,a:s,ex:`${a} · n(n + 1)(2n + 1)/6 + ${b}n with n = ${n}: ${a*n*(n+1)*(2*n+1)/6} + ${b*n} = ${s}.`}}]]},

{id:'1.2',t:'The definite integral',
q:[
['area by geometry,definite integral','Evaluate ∫<sub>−3</sub><sup>3</sup> √(9 − <i>x</i><sup>2</sup>) d<i>x</i> by reading it as an area. Give the exact value.',{n:9*Math.PI/2,show:'9π/2'},'The graph is the upper half of the circle of radius 3, whose area is π · 3²/2.'],
['area by geometry,definite integral','Evaluate ∫<sub>0</sub><sup>4</sup> |<i>x</i> − 1| d<i>x</i>.',{n:5},'Two triangles: on [0, 1] the area is 1/2, on [1, 4] it is 3 · 3/2 = 9/2. Total 5.'],
['integral properties','∫<sub>0</sub><sup>5</sup> <i>f</i>(<i>x</i>) d<i>x</i> = 7 and ∫<sub>0</sub><sup>2</sup> <i>f</i>(<i>x</i>) d<i>x</i> = 3. Find ∫<sub>5</sub><sup>2</sup> 2<i>f</i>(<i>x</i>) d<i>x</i>.',{n:-8},'∫₂⁵ f = 7 − 3 = 4. Reversing the limits changes the sign, and the 2 comes out: 2 · (−4) = −8.']],
g:[
['average value','Average value of a shifted square',()=>{const b=R(1,6),k=R(1,9);
  return{q:`Find the average value of <i>f</i>(<i>x</i>) = ${X}<sup>2</sup> + ${k} on [0, ${b}].`,a:{n:b*b/3+k,show:fr(b*b+3*k,3)},ex:`(1/${b})∫₀<sup>${b}</sup> (x² + ${k}) dx = (1/${b})(${b**3}/3 + ${k*b}) = ${b*b}/3 + ${k} = ${fr(b*b+3*k,3)}.`}}],
['area by geometry,definite integral','Integral of a line by geometry',()=>{let m=R(-3,3);while(!m)m=R(-3,3);const c=R(-4,6),a=R(-3,1),b=a+R(2,5),v=m*(b*b-a*a)/2+c*(b-a);
  return{q:`Evaluate ${int(a,b,`(${pl([m,c])})`)}.`,a:{n:v,show:fr(m*(b*b-a*a)+2*c*(b-a),2)},ex:`An antiderivative is ${m}x²/2 + ${c}x. ${m}(${b*b} − ${a*a})/2 + ${c}(${b-a}) = ${fr(m*(b*b-a*a)+2*c*(b-a),2)}. (Areas below the axis count as negative.)`.replace(/-/g,'−')}}],
['integral properties','Linearity of the integral',()=>{const p=R(-6,9),q=R(-6,9),al=R(2,5),be=R(1,4);
  return{q:`∫<sub>1</sub><sup>4</sup> <i>f</i>(<i>x</i>) d<i>x</i> = ${mn(p)} and ∫<sub>1</sub><sup>4</sup> <i>g</i>(<i>x</i>) d<i>x</i> = ${mn(q)}. Find ∫<sub>1</sub><sup>4</sup> (${al}<i>f</i>(<i>x</i>) − ${be}<i>g</i>(<i>x</i>)) d<i>x</i>.`,a:al*p-be*q,ex:mn(`The integral is linear: ${al} · ${p} − ${be} · ${q} = ${al*p-be*q}.`)}}]]},

{id:'1.3',t:'The fundamental theorem of calculus',
q:[
['ftc part 2,antiderivatives','Evaluate ∫<sub>1</sub><sup>4</sup> (√<i>x</i> − 1/<i>x</i><sup>2</sup>) d<i>x</i>.',{n:47/12,show:'47/12'},'An antiderivative is (2/3)x<sup>3/2</sup> + 1/x. At 4: 16/3 + 1/4. At 1: 2/3 + 1. The difference is 14/3 − 3/4 = 47/12.'],
['ftc part 1,local extrema','<i>F</i>(<i>x</i>) = ∫<sub>0</sub><sup><i>x</i></sup> (<i>t</i><sup>2</sup> − 4) d<i>t</i>. At which <i>x</i> > 0 does <i>F</i> have a local minimum?',{n:2},'F′(x) = x² − 4, which is 0 at x = 2 and changes from negative to positive there.'],
['ftc part 2,trigonometric integrals','Evaluate ∫<sub>π/6</sub><sup>π/2</sup> cos <i>x</i> d<i>x</i>.',{n:.5,show:'1/2'},'sin(π/2) − sin(π/6) = 1 − 1/2.']],
g:[
['ftc part 1,chain rule','Derivative of an accumulation function',()=>{const m=R(2,3),k=R(1,9);
  return{q:`<i>F</i>(<i>x</i>) = ∫<sub>0</sub><sup>${X}<sup>${m}</sup></sup> (<i>t</i><sup>2</sup> + ${k}) d<i>t</i>. Find <i>F</i>′(<i>x</i>).`,a:{e:`${m}x^${m-1}*(x^${2*m}+${k})`,show:`${m}${m===2?X:X+'<sup>2</sup>'}(${X}<sup>${2*m}</sup> + ${k})`},
  ex:`By the fundamental theorem and the chain rule: the integrand at the upper limit, ((x<sup>${m}</sup>)² + ${k}), times the derivative of the limit, ${m}x<sup>${m-1}</sup>.`.replace('<sup>1</sup>','')}}],
['ftc part 2','Evaluate a polynomial integral',()=>{const a=R(-2,1),b=a+R(1,3),c3=R(1,2)*4,c1=R(-3,3)*2,c0=R(-5,5),F=x=>c3/4*x**4+c1/2*x*x+c0*x,v=F(b)-F(a);
  return{q:`Evaluate ${int(a,b,`(${pl([c3,0,c1,c0])})`)}.`,a:v,ex:mn(`An antiderivative is F(x) = ${c3/4}x⁴ + ${c1/2}x² + ${c0}x. F(${b}) − F(${a}) = ${F(b)} − ${F(a)} = ${v}.`).replace(/\+ −/g,'− ')}}],
['ftc part 1','Variable lower limit',()=>{const k=R(2,9),m=R(1,9);
  return{q:`Find d/d${X} ∫<sub>${X}</sub><sup>${k}</sup> √(<i>t</i><sup>2</sup> + ${m}) d<i>t</i>.`,a:{e:`-sqrt(x^2+${m})`,show:`−√(${X}<sup>2</sup> + ${m})`},ex:`∫ₓ<sup>${k}</sup> = −∫<sub>${k}</sub><sup>x</sup>, and the derivative of ∫<sub>${k}</sub><sup>x</sup> f(t) dt is f(x).`}}]]},

{id:'1.4',t:'Integration formulas and the net change theorem',
q:[
['odd and even integrands','Evaluate ∫<sub>−2</sub><sup>2</sup> (<i>x</i><sup>3</sup> − 4<i>x</i> + 5) d<i>x</i>.',{n:20},'x³ − 4x is odd, so it integrates to 0 over [−2, 2]. That leaves ∫5 dx = 20.'],
['odd and even integrands','Evaluate ∫<sub>−π/2</sub><sup>π/2</sup> (<i>x</i><sup>5</sup> + cos <i>x</i>) d<i>x</i>.',{n:2},'x⁵ is odd and gives 0. cos x is even: 2∫₀<sup>π/2</sup> cos x dx = 2.'],
['net change','The marginal cost of making <i>x</i> units is <i>C</i>′(<i>x</i>) = 30 − 0.02<i>x</i> dollars per unit. By how many dollars does the cost rise when production goes from 100 to 200 units?',{n:2700},'∫₁₀₀²⁰⁰ (30 − 0.02x) dx = 30 · 100 − 0.01(200² − 100²) = 3000 − 300 = 2700.']],
g:[
['total distance,net change','Total distance with a sign change',()=>{const T=R(4,9),c=R(1,T-1),d=(c*c+(T-c)**2)/2;
  return{q:`A particle moves with velocity <i>v</i>(<i>t</i>) = <i>t</i> − ${c} m/s. How far does it travel in total, in metres, from <i>t</i> = 0 to <i>t</i> = ${T}?`,a:d,ex:`v < 0 before t = ${c}. Distance = ∫|v| = ${c}²/2 + ${T-c}²/2 = ${d}. (The net displacement is ${mn(T*T/2-c*T)}.)`}}],
['net change','Net change from a rate',()=>{const V=R(5,20)*10,a=R(2,9),b=R(1,4)*2,t=R(2,10),v=V+a*t+b*t*t/2;
  return{q:`A tank holds ${V} L. Water flows in at <i>r</i>(<i>t</i>) = ${a} + ${b}<i>t</i> L/min. How many litres does it hold after ${t} minutes?`,a:v,ex:`By the net change theorem, V(${t}) = ${V} + ∫₀<sup>${t}</sup> (${a} + ${b}t) dt = ${V} + ${a*t} + ${b*t*t/2} = ${v}.`}}],
['antiderivatives,power rule for integrals','Antiderivative of a sum of powers',()=>{const n=R(2,5),a=(n+1)*R(1,3),b=R(1,6),c=3*R(1,2);
  return{q:`Find ${ind(`(${a}${X}<sup>${n}</sup> + ${b}/${X}<sup>2</sup> + ${c}√${X})`)} for <i>x</i> > 0.`,a:{e:`${a/(n+1)}x^${n+1}-${b}/x+${2*c/3}x^1.5`,c:1,d:[.3,3],show:`${a/(n+1)===1?'':a/(n+1)}${X}<sup>${n+1}</sup> − ${b}/${X} + ${2*c/3===1?'':2*c/3}${X}<sup>3/2</sup>`},
  ex:`Power rule term by term: x<sup>${n}</sup> → x<sup>${n+1}</sup>/${n+1}, x<sup>−2</sup> → −x<sup>−1</sup>, x<sup>1/2</sup> → (2/3)x<sup>3/2</sup>.`}}]]},

{id:'1.5',t:'Substitution',
q:[
['substitution','Find ∫ cos(3<i>x</i> + 1) d<i>x</i>.',{e:'sin(3x+1)/3',c:1,show:'(1/3) sin(3<i>x</i> + 1)'},'u = 3x + 1, du = 3 dx, so the integral is (1/3)∫cos u du.'],
['substitution in definite integrals','Evaluate ∫<sub>0</sub><sup>π/4</sup> tan <i>x</i> sec<sup>2</sup> <i>x</i> d<i>x</i>.',{n:.5,show:'1/2'},'u = tan x, du = sec²x dx, u from 0 to 1: ∫₀¹ u du = 1/2.'],
['substitution','Find ∫ <i>x</i>/√(4 − <i>x</i><sup>2</sup>) d<i>x</i>.',{e:'-sqrt(4-x^2)',c:1,d:[-1.9,1.9],show:'−√(4 − <i>x</i><sup>2</sup>)'},'u = 4 − x², du = −2x dx: −(1/2)∫u<sup>−1/2</sup> du = −u<sup>1/2</sup>.']],
g:[
['substitution','Power of a quadratic',()=>{const k=R(1,9),n=R(2,5);
  return{q:`Find ${ind(`${X}(${X}<sup>2</sup> + ${k})<sup>${n}</sup>`)}.`,a:{e:`(x^2+${k})^${n+1}/${2*(n+1)}`,c:1,d:[-1.5,1.5],show:`(${X}<sup>2</sup> + ${k})<sup>${n+1}</sup>/${2*(n+1)}`},ex:`u = x² + ${k}, du = 2x dx: (1/2)∫u<sup>${n}</sup> du = u<sup>${n+1}</sup>/${2*(n+1)}.`}}],
['substitution in definite integrals','Definite integral by substitution',()=>{const a=R(1,3),k=R(1,4),v=((a*a+k)**3-k**3)/6;
  return{q:`Evaluate ${int(0,a,`${X}(${X}<sup>2</sup> + ${k})<sup>2</sup>`)}.`,a:{n:v,show:fr((a*a+k)**3-k**3,6)},ex:`u = x² + ${k} runs from ${k} to ${a*a+k}: (1/2)∫u² du = (${(a*a+k)**3} − ${k**3})/6 = ${fr((a*a+k)**3-k**3,6)}.`}}],
['substitution,trigonometric integrals','Powers of sine times cosine',()=>{const n=R(2,7);
  return{q:`Find ${ind(`sin<sup>${n}</sup> ${X} cos ${X}`)}.`,a:{e:`sin(x)^${n+1}/${n+1}`,c:1,show:`sin<sup>${n+1}</sup> ${X}/${n+1}`},ex:`u = sin x, du = cos x dx: ∫u<sup>${n}</sup> du = u<sup>${n+1}</sup>/${n+1}.`}}]]},

{id:'1.6',t:'Integrals involving exponential and logarithmic functions',
q:[
['logarithmic integrals','Find ∫ tan <i>x</i> d<i>x</i> for −π/2 < <i>x</i> < π/2.',{e:'-ln(cos(x))',c:1,d:[-1.4,1.4],show:'−ln|cos <i>x</i>| (= ln|sec <i>x</i>|)'},'tan x = sin x/cos x. With u = cos x, du = −sin x dx: −∫du/u = −ln|u|.'],
['logarithmic integrals,substitution','Evaluate ∫<sub>1</sub><sup><i>e</i></sup> (ln <i>x</i>)/<i>x</i> d<i>x</i>.',{n:.5,show:'1/2'},'u = ln x, du = dx/x, u from 0 to 1: ∫₀¹ u du = 1/2.'],
['exponential integrals','Find ∫ 3<sup><i>x</i></sup> d<i>x</i>.',{e:'3^x/ln(3)',c:1,show:'3<sup><i>x</i></sup>/ln 3'},'3<sup>x</sup> = e<sup>x ln 3</sup>, whose antiderivative is e<sup>x ln 3</sup>/ln 3.']],
g:[
['exponential integrals','Integral of an exponential',()=>{const k=R(1,3),b=R(1,2);
  return{q:`Evaluate ${int(0,b,`<i>e</i><sup>${k===1?'':k}${X}</sup>`)}. Give the exact value or 4 significant figures.`,a:{n:(Math.exp(k*b)-1)/k,show:`(e<sup>${k*b}</sup> − 1)${k===1?'':'/'+k}`},ex:`An antiderivative is e<sup>${k}x</sup>/${k}. At ${b} minus at 0: (e<sup>${k*b}</sup> − 1)/${k}.`}}],
['logarithmic integrals,substitution','Logarithm from a substitution',()=>{const a=R(1,3),b=R(-4,4),c=R(1,9);
  return{q:`Find ${ind(`(${pl([2*a,b])})/(${pl([a,b,c])})`)}.`,a:{e:`ln(abs(${a}x^2+${b}x+${c}))`,c:1,show:`ln|${pl([a,b,c])}|`},ex:'The top is the derivative of the bottom. With u the bottom, the integral is ∫du/u = ln|u|.'}}],
['exponential integrals,substitution','Exponential of a cube',()=>{const k=R(1,5);
  return{q:`Find ${ind(`${X}<sup>2</sup><i>e</i><sup>${X}<sup>3</sup> + ${k}</sup>`)}.`,a:{e:`e^(x^3+${k})/3`,c:1,d:[-1.5,1.5],show:`<i>e</i><sup>${X}<sup>3</sup> + ${k}</sup>/3`},ex:`u = x³ + ${k}, du = 3x² dx: (1/3)∫eᵘ du.`}}]]},

{id:'1.7',t:'Integrals resulting in inverse trigonometric functions',
q:[
['inverse trig integrals','Find ∫ 1/(<i>x</i>√(<i>x</i><sup>2</sup> − 1)) d<i>x</i> for <i>x</i> > 1.',{e:'arccos(1/x)',c:1,d:[1.2,4],show:'arcsec <i>x</i>'},'This is the derivative of arcsec x for x > 1. (Type arcsec x as arccos(1/x).)'],
['inverse trig integrals,substitution','Find ∫ 1/√(9 − 4<i>x</i><sup>2</sup>) d<i>x</i>.',{e:'arcsin(2x/3)/2',c:1,d:[-1.4,1.4],show:'(1/2) arcsin(2<i>x</i>/3)'},'u = 2x, du = 2 dx: (1/2)∫du/√(9 − u²) = (1/2) arcsin(u/3).'],
['logarithmic integrals,inverse trig integrals','Evaluate ∫<sub>0</sub><sup>√3</sup> <i>x</i>/(1 + <i>x</i><sup>2</sup>) d<i>x</i>. Give the exact value.',{n:Math.LN2,show:'ln 2'},'Not an arctangent: the x on top makes it u = 1 + x², giving (1/2) ln(1 + x²) from 0 to √3 = (1/2) ln 4 = ln 2.']],
g:[
['inverse trig integrals','Arcsine integral',()=>{const a=pk([2,4,6,8]),h=a/2,j=R(0,2),up=[`${h}`,`${h===1?'':h}√2`,`${h===1?'':h}√3`][j],v=[Math.PI/6,Math.PI/4,Math.PI/3][j];
  return{q:`Evaluate ∫<sub>0</sub><sup>${up}</sup> 1/√(${a*a} − ${X}<sup>2</sup>) d${X}. Give the exact value.`,a:{n:v,show:['π/6','π/4','π/3'][j]},ex:`The antiderivative is arcsin(x/${a}). At the upper limit x/${a} = ${['1/2','√2/2','√3/2'][j]}, and arcsin of that is ${['π/6','π/4','π/3'][j]}.`}}],
['inverse trig integrals','Arctangent integral',()=>{const a=R(1,5),j=R(0,1),up=j?`${a===1?'':a}√3`:`${a}`,v=j?Math.PI/(3*a):Math.PI/(4*a);
  return{q:`Evaluate ∫<sub>0</sub><sup>${up}</sup> 1/(${a*a} + ${X}<sup>2</sup>) d${X}. Give the exact value.`,a:{n:v,show:`π/${(j?3:4)*a}`},ex:`The antiderivative is (1/${a}) arctan(x/${a}). At the upper limit arctan(${j?'√3':'1'}) = π/${j?3:4}.`}}],
['inverse trig integrals,completing the square','Completing the square into an arctangent',()=>{let h=R(-4,4);while(!h)h=R(-4,4);const k=R(1,4);
  return{q:`Find ${ind(`1/(${pl([1,2*h,h*h+k*k])})`)}.`,a:{e:`arctan((x+${h})/${k})/${k}`,c:1,d:[-6,6],show:`${k===1?'':`(1/${k}) `}arctan((${X} ${h<0?'−':'+'} ${Math.abs(h)})${k===1?'':'/'+k})`},ex:`Complete the square: (x ${h<0?'−':'+'} ${Math.abs(h)})² + ${k*k}. With u = x ${h<0?'−':'+'} ${Math.abs(h)}, ∫du/(u² + ${k*k}) = (1/${k}) arctan(u/${k}).`}}]]}
);
// ---- Chapter 2: Applications of integration ----
SECS.push(
{id:'2.1',t:'Areas between curves',
q:[
['area between curves,trigonometric integrals','Find the area of the region between <i>y</i> = sin <i>x</i> and <i>y</i> = cos <i>x</i> for 0 ≤ <i>x</i> ≤ π/2. Give the exact value.',{n:2*Math.SQRT2-2,show:'2√2 − 2'},'The curves cross at π/4, so split there: ∫₀<sup>π/4</sup> (cos x − sin x) dx = √2 − 1 and ∫<sub>π/4</sub><sup>π/2</sup> (sin x − cos x) dx = √2 − 1.'],
['area between curves','Find the area of the region between <i>y</i> = <i>e</i><sup><i>x</i></sup> and <i>y</i> = <i>x</i> for 0 ≤ <i>x</i> ≤ 1. Give the exact value.',{n:Math.E-1.5,show:'<i>e</i> − 3/2'},'eˣ > x on [0, 1], so the area is ∫₀¹ (eˣ − x) dx = (e − 1) − 1/2.'],
['area between curves','Find the total area enclosed by <i>y</i> = <i>x</i><sup>3</sup> and <i>y</i> = <i>x</i>.',{n:.5,show:'1/2'},'They meet at −1, 0 and 1. By symmetry the area is 2∫₀¹ (x − x³) dx = 2(1/2 − 1/4) = 1/2.']],
g:[
['area between curves','Area between a parabola and a line',()=>{const p=R(-3,1),q=p+R(1,4),c=R(-3,3),A=(q-p)**3/6;
  return{q:`Find the area of the region enclosed by <i>y</i> = ${pl([1,0,c])} and <i>y</i> = ${pl([p+q,c-p*q])}.`,a:{n:A,show:fr((q-p)**3,6)},ex:`They meet where ${pl([1,-(p+q),p*q])} = 0, at x = ${mn(p)} and x = ${mn(q)}. The line is on top between them: ∫(line − parabola) dx = (${q-p})³/6 = ${fr((q-p)**3,6)}.`}}],
['area between curves','Area between two parabolas',()=>{const m=R(1,4),h=m*m;
  return{q:`Find the area of the region enclosed by <i>y</i> = ${h} − ${X}<sup>2</sup> and <i>y</i> = ${X}<sup>2</sup> − ${h}.`,a:{n:8*m**3/3,show:fr(8*m**3,3)},ex:`They meet at x = ±${m}. The area is ∫(2 · ${h} − 2x²) dx from −${m} to ${m} = ${4*h*m} − ${fr(4*m**3,3)} = ${fr(8*m**3,3)}.`}}],
['area between curves,integrating in y','Area with respect to y',()=>{const k=R(1,5);
  return{q:`Find the area of the region enclosed by <i>x</i> = <i>y</i><sup>2</sup> and <i>x</i> = ${k===1?'':k}<i>y</i>. (Integrate with respect to <i>y</i>.)`,a:{n:k**3/6,show:fr(k**3,6)},ex:`They meet at y = 0 and y = ${k}. The right curve is x = ${k}y: ∫₀<sup>${k}</sup> (${k}y − y²) dy = ${fr(k**3,2)} − ${fr(k**3,3)} = ${fr(k**3,6)}.`}}]]},

{id:'2.2',t:'Determining volumes by slicing',
q:[
['volumes by slicing','A pyramid has a square base of side 6 and height 9. Slicing parallel to the base, find its volume.',{n:108},'At height y the square has side 6(1 − y/9), so V = ∫₀⁹ 36(1 − y/9)² dy = 36 · 3 = 108.'],
['disk method','The region under <i>y</i> = 1/<i>x</i> for 1 ≤ <i>x</i> ≤ 3 is rotated about the <i>x</i>-axis. Find the volume. Give the exact value.',{n:2*Math.PI/3,show:'2π/3'},'V = π∫₁³ 1/x² dx = π(1 − 1/3).'],
['disk method,volumes by slicing','The region between <i>y</i> = <i>x</i><sup>2</sup> and <i>y</i> = 4 is rotated about the line <i>y</i> = 4. Find the volume. Give the exact value.',{n:512*Math.PI/15,show:'512π/15'},'The radius is 4 − x², for −2 ≤ x ≤ 2: π∫(4 − x²)² dx = π(64 − 128/3 + 64/5) = 512π/15.']],
g:[
['disk method','Disk method',()=>{const k=R(1,4),b=R(1,5);
  return{q:`The region under <i>y</i> = √(${k===1?'':k}${X}) for 0 ≤ <i>x</i> ≤ ${b} is rotated about the <i>x</i>-axis. Find the volume. Give the exact value.`,a:{n:Math.PI*k*b*b/2,show:piF(k*b*b,2)},ex:`V = π∫₀<sup>${b}</sup> ${k===1?'':k}x dx = π · ${k}${b}²/2 = ${piF(k*b*b,2)}.`.replace('π · 1','π · ')}}],
['washer method','Washer method',()=>{const k=R(1,3);
  return{q:`The region between <i>y</i> = ${k===1?'':k}${X} and <i>y</i> = ${X}<sup>2</sup> is rotated about the <i>x</i>-axis. Find the volume. Give the exact value.`,a:{n:2*Math.PI*k**5/15,show:piF(2*k**5,15)},ex:`They meet at 0 and ${k}, and the line is above. Washers: π∫₀<sup>${k}</sup> ((${k}x)² − x⁴) dx = π(${fr(k**5,3)} − ${fr(k**5,5)}) = ${piF(2*k**5,15)}.`}}],
['volumes by slicing','Square cross-sections',()=>{const m=R(1,3),h=m*m;
  return{q:`A solid has as its base the region between <i>y</i> = ${X}<sup>2</sup> and <i>y</i> = ${h}. Its cross-sections perpendicular to the <i>y</i>-axis are squares. Find its volume.`,a:2*h*h,ex:`At height y the base runs from −√y to √y, so the square has side 2√y and area 4y. V = ∫₀<sup>${h}</sup> 4y dy = ${2*h*h}.`}}]]},

{id:'2.3',t:'Volumes of revolution: cylindrical shells',
q:[
['shell method','The region under <i>y</i> = sin(<i>x</i><sup>2</sup>) for 0 ≤ <i>x</i> ≤ √π is rotated about the <i>y</i>-axis. Find the volume. Give the exact value.',{n:2*Math.PI,show:'2π'},'Shells: 2π∫₀<sup>√π</sup> x sin(x²) dx. With u = x²: π∫₀<sup>π</sup> sin u du = 2π.'],
['shell method,disk method','The region bounded by <i>y</i> = √<i>x</i>, <i>y</i> = 0 and <i>x</i> = 4 is rotated about the <i>x</i>-axis. Using shells (integrating in <i>y</i>), find the volume. Give the exact value.',{n:8*Math.PI,show:'8π'},'A shell at height y has radius y and length 4 − y², for 0 ≤ y ≤ 2: 2π∫₀² y(4 − y²) dy = 2π(8 − 4) = 8π. Disks give the same: π∫₀⁴ x dx.'],
['shell method','The region between <i>y</i> = <i>x</i> and <i>y</i> = <i>x</i><sup>2</sup> is rotated about the <i>y</i>-axis. Find the volume. Give the exact value.',{n:Math.PI/6,show:'π/6'},'Shells: 2π∫₀¹ x(x − x²) dx = 2π(1/3 − 1/4) = π/6.']],
g:[
['shell method','Shells about the y-axis',()=>{const k=R(1,4);
  return{q:`The region between <i>y</i> = ${pl([-1,k,0])} and the <i>x</i>-axis is rotated about the <i>y</i>-axis. Find the volume. Give the exact value.`,a:{n:Math.PI*k**4/6,show:piF(k**4,6)},ex:`The region spans 0 ≤ x ≤ ${k}. Shells: 2π∫₀<sup>${k}</sup> x(${k}x − x²) dx = 2π(${fr(k**4,3)} − ${fr(k**4,4)}) = ${piF(k**4,6)}.`}}],
['shell method','Shells about a vertical line',()=>{const b=R(1,3),c=R(1,4),v=(3*b**4+4*c*b**3);
  return{q:`The region under <i>y</i> = ${X}<sup>2</sup> for 0 ≤ <i>x</i> ≤ ${b} is rotated about the line <i>x</i> = −${c}. Find the volume. Give the exact value.`,a:{n:Math.PI*v/6,show:piF(v,6)},ex:`A shell at x has radius x + ${c} and height x²: 2π∫₀<sup>${b}</sup> (x + ${c})x² dx = 2π(${fr(b**4,4)} + ${fr(c*b**3,3)}) = ${piF(v,6)}.`}}],
['shell method,integrating in y','Shells about the x-axis',()=>{const m=R(1,3),h=m*m;
  return{q:`The region in the first quadrant bounded by <i>x</i> = ${h} − <i>y</i><sup>2</sup> and the two axes is rotated about the <i>x</i>-axis. Using shells, find the volume. Give the exact value.`,a:{n:Math.PI*m**4/2,show:piF(m**4,2)},ex:`A shell at height y (0 ≤ y ≤ ${m}) has radius y and length ${h} − y²: 2π∫₀<sup>${m}</sup> y(${h} − y²) dy = 2π(${fr(m**4,2)} − ${fr(m**4,4)}) = ${piF(m**4,2)}.`}}]]},

{id:'2.4',t:'Arc length of a curve and surface area',
q:[
['arc length','Find the arc length of <i>y</i> = (2/3)<i>x</i><sup>3/2</sup> from <i>x</i> = 0 to <i>x</i> = 3.',{n:14/3,show:'14/3'},'y′ = √x, so the length is ∫₀³ √(1 + x) dx = (2/3)(4<sup>3/2</sup> − 1) = 14/3.'],
['arc length,trigonometric integrals','Find the arc length of <i>y</i> = ln(cos <i>x</i>) from <i>x</i> = 0 to <i>x</i> = π/4. Give the exact value.',{n:Math.log(Math.SQRT2+1),show:'ln(√2 + 1)'},'y′ = −tan x, and 1 + tan²x = sec²x, so the length is ∫₀<sup>π/4</sup> sec x dx = ln|sec x + tan x| = ln(√2 + 1).'],
['surface area of revolution','Rotate <i>y</i> = √(4 − <i>x</i><sup>2</sup>), −2 ≤ <i>x</i> ≤ 2, about the <i>x</i>-axis and find the surface area by integration. Give the exact value.',{n:16*Math.PI,show:'16π'},'y√(1 + y′²) = √(4 − x²) · 2/√(4 − x²) = 2, so the area is 2π∫₋₂² 2 dx = 16π, the area of a sphere of radius 2.']],
g:[
['arc length','Arc length of x to the 3/2',()=>{const b=R(1,5),L=8/27*((1+9*b/4)**1.5-1);
  return{q:`Find the arc length of <i>y</i> = ${X}<sup>3/2</sup> from <i>x</i> = 0 to <i>x</i> = ${b}. Give 4 significant figures.`,a:L,ex:`y′ = (3/2)√x, so L = ∫₀<sup>${b}</sup> √(1 + 9x/4) dx = (8/27)[(1 + 9x/4)<sup>3/2</sup>]₀<sup>${b}</sup> ≈ ${L.toFixed(4)}.`}}],
['arc length','Arc length of a curve whose square completes',()=>{const b=R(2,4),num=b*(b**3-1)+3*(b-1);
  return{q:`Find the arc length of <i>y</i> = ${X}<sup>3</sup>/6 + 1/(2${X}) from <i>x</i> = 1 to <i>x</i> = ${b}.`,a:{n:num/(6*b),show:fr(num,6*b)},ex:`y′ = x²/2 − 1/(2x²), and 1 + y′² = (x²/2 + 1/(2x²))². So L = ∫₁<sup>${b}</sup> (x²/2 + 1/(2x²)) dx = ${fr(b**3-1,6)} + ${fr(b-1,2*b)} = ${fr(num,6*b)}.`}}],
['surface area of revolution','Surface area of a cone by integration',()=>{const k=R(1,3),b=R(1,4),v=Math.PI*k*Math.sqrt(1+k*k)*b*b;
  return{q:`The segment <i>y</i> = ${k===1?'':k}${X}, 0 ≤ <i>x</i> ≤ ${b}, is rotated about the <i>x</i>-axis. Find the area of the surface. Give the exact value or 4 significant figures.`,a:{n:v,show:`${k*b*b===1?'':k*b*b}√${1+k*k} π`},ex:`S = 2π∫₀<sup>${b}</sup> ${k}x √(1 + ${k*k}) dx = π · ${k}√${1+k*k} · ${b*b} ≈ ${v.toFixed(3)}.`}}]]},

{id:'2.5',t:'Physical applications',
q:[
['work,pumping liquids','A cylindrical tank of radius 2 m and height 5 m is full of water (weight density 9800 N/m³). How much work, in joules, does it take to pump all the water out over the top? Give the exact value or 4 significant figures.',{n:490000*Math.PI,show:'490000π ≈ 1.539 × 10⁶'},'A slice at height y has weight 9800 · 4π dy and is lifted 5 − y: W = 9800 · 4π∫₀⁵ (5 − y) dy = 9800 · 4π · 12.5 = 490000π J.'],
['hydrostatic force','A vertical rectangular plate 3 m wide and 2 m tall is submerged in water with its top edge at the surface. Find the force of the water on one side, in newtons (weight density 9800 N/m³).',{n:58800},'At depth h the pressure is 9800h. F = ∫₀² 9800h · 3 dh = 9800 · 3 · 2 = 58800 N.'],
['mass from density','A thin disk of radius 2 m has density ρ(<i>r</i>) = 1 + <i>r</i> kg/m², where <i>r</i> is the distance from the centre. Find its mass in kg. Give the exact value.',{n:28*Math.PI/3,show:'28π/3'},'A ring of radius r has area 2πr dr: m = ∫₀² 2πr(1 + r) dr = 2π(2 + 8/3) = 28π/3.']],
g:[
['work','Work by a variable force',()=>{const a=3*R(1,3),b=R(1,9),L=R(1,5);
  return{q:`A force <i>F</i>(<i>x</i>) = ${a}${X}<sup>2</sup> + ${b} N moves an object from <i>x</i> = 0 to <i>x</i> = ${L} m. Find the work in joules.`,a:a*L**3/3+b*L,ex:`W = ∫₀<sup>${L}</sup> (${a}x² + ${b}) dx = ${a/3*L**3} + ${b*L} = ${a*L**3/3+b*L}.`}}],
['work,hooke\'s law','Work to stretch a spring',()=>{const d0=pk([.1,.2,.25,.5]),F0=R(2,12)*(d0===.25?4:5),d=pk([.3,.4,.6,.8]),k=F0/d0,W=k*d*d/2;
  return{q:`A force of ${F0} N holds a spring stretched ${d0} m beyond its natural length. How much work, in joules, does it take to stretch it from its natural length to ${d} m beyond it?`,a:{n:W,tol:1e-6},ex:`Hooke's law: k = ${F0}/${d0} = ${+k.toFixed(4)} N/m. W = ∫₀<sup>${d}</sup> kx dx = k · ${d}²/2 = ${+W.toFixed(5)} J.`}}],
['mass from density','Mass of a rod from its density',()=>{const a=R(1,9),b=R(1,4)*2,L=R(1,6);
  return{q:`A rod lies along 0 ≤ <i>x</i> ≤ ${L} m with density ρ(<i>x</i>) = ${a} + ${b}${X} kg/m. Find its mass in kg.`,a:a*L+b*L*L/2,ex:`m = ∫₀<sup>${L}</sup> (${a} + ${b}x) dx = ${a*L} + ${b*L*L/2} = ${a*L+b*L*L/2}.`}}]]},

{id:'2.6',t:'Moments and centers of mass',
q:[
['center of mass','Masses of 2, 3 and 5 kg sit at <i>x</i> = −1, 2 and 4 on a line. Find the center of mass.',{n:2.4},'x̄ = (2(−1) + 3 · 2 + 5 · 4)/(2 + 3 + 5) = 24/10.'],
['theorem of pappus','A disk of radius 1 centred at (3, 0) is rotated about the <i>y</i>-axis, making a torus. Use the theorem of Pappus to find its volume. Give the exact value.',{n:6*Math.PI**2,show:'6π²'},'The centroid travels 2π · 3, and the area is π, so V = 6π · π.'],
['centroids','Find the centroid of the region under <i>y</i> = sin <i>x</i> for 0 ≤ <i>x</i> ≤ π. Give <i>x̄</i>, <i>ȳ</i> separated by a comma.',{l:[Math.PI/2,Math.PI/8],show:'π/2, π/8'},'The area is 2. x̄ = π/2 by symmetry. ȳ = (1/2)(1/2)∫₀<sup>π</sup> sin²x dx = (1/4)(π/2) = π/8.']],
g:[
['center of mass','Center of mass of point masses',()=>{const m=[R(1,6),R(1,6),R(1,6)],x=[R(-5,-1),R(0,3),R(4,8)],M=m[0]+m[1]+m[2],Mo=m[0]*x[0]+m[1]*x[1]+m[2]*x[2];
  return{q:`Masses of ${m[0]}, ${m[1]} and ${m[2]} kg sit at <i>x</i> = ${mn(x[0])}, ${x[1]} and ${x[2]}. Find the center of mass.`,a:{n:Mo/M,show:fr(Mo,M)},ex:mn(`x̄ = M₀/m = (${m[0]}·${x[0]} + ${m[1]}·${x[1]} + ${m[2]}·${x[2]})/${M} = ${Mo}/${M} = ${fr(Mo,M)}.`)}}],
['centroids','Centroid of the region under a power',()=>{const n=R(1,4),b=R(1,6);
  return{q:`Find the <i>x</i>-coordinate of the centroid of the region under <i>y</i> = ${X}<sup>${n}</sup> for 0 ≤ <i>x</i> ≤ ${b}.`.replace('<sup>1</sup>',''),a:{n:b*(n+1)/(n+2),show:fr(b*(n+1),n+2)},ex:`x̄ = ∫x · x<sup>${n}</sup> dx / ∫x<sup>${n}</sup> dx = (${b}<sup>${n+2}</sup>/${n+2})/(${b}<sup>${n+1}</sup>/${n+1}) = ${fr(b*(n+1),n+2)}.`}}],
['centroids','Centroid height of a triangle region',()=>{const k=R(1,4),b=R(1,6);
  return{q:`Find the <i>y</i>-coordinate of the centroid of the region under <i>y</i> = ${k===1?'':k}${X} for 0 ≤ <i>x</i> ≤ ${b}.`,a:{n:k*b/3,show:fr(k*b,3)},ex:`ȳ = (1/A)∫(1/2)(${k}x)² dx, with A = ${fr(k*b*b,2)}: (${fr(k*k*b**3,6)})/(${fr(k*b*b,2)}) = ${fr(k*b,3)}.`}}]]},

{id:'2.7',t:'Integrals, exponential functions, and logarithms',
q:[
['logarithm as an integral','Using ln <i>x</i> = ∫<sub>1</sub><sup><i>x</i></sup> d<i>t</i>/<i>t</i> and its properties, ln 8 − ln 2 = ln <i>k</i>. Find <i>k</i>.',{n:4},'ln a − ln b = ln(a/b), so k = 8/2.'],
['exponential functions','Write 5<sup><i>x</i></sup> as <i>e</i><sup><i>kx</i></sup>. Find <i>k</i> exactly.',{n:Math.log(5),show:'ln 5'},'5 = e<sup>ln 5</sup>, so 5<sup>x</sup> = e<sup>x ln 5</sup>.'],
['logarithm as an integral,proof','Prove that ln(<i>ab</i>) = ln <i>a</i> + ln <i>b</i> for <i>a</i>, <i>b</i> > 0, starting from ln <i>x</i> = ∫<sub>1</sub><sup><i>x</i></sup> d<i>t</i>/<i>t</i>.',{proof:[
  'ln(ab) = ∫₁<sup>ab</sup> dt/t = ∫₁<sup>a</sup> dt/t + ∫<sub>a</sub><sup>ab</sup> dt/t, and the first integral is ln a.',
  ['In the second integral substitute t = au, so dt = a du. When t = a, u = 1; when t = ab, u = b.',{n:1},'After the substitution t = au, what is the lower limit for u?'],
  ['Then ∫<sub>a</sub><sup>ab</sup> dt/t = ∫₁<sup>b</sup> (a du)/(au) = ∫₁<sup>b</sup> du/u.',{e:'1/u',v:'u',d:[.5,3],show:'1/<i>u</i>'},'What did the integrand become in terms of u?'],
  'That integral is ln b by the definition.',
  'So ln(ab) = ln a + ln b.']},
 'Split the interval at a, then rescale the second piece with t = au: the a cancels, which is the whole reason the law holds.']],
g:[
['logarithmic differentiation','Logarithmic differentiation',()=>{const a=R(2,5),b=R(1,4),c=R(1,4);
  return{q:`<i>y</i> = ${X}<sup>${a}</sup>(${X} + 1)<sup>${b}</sup>. Find <i>y</i>′/<i>y</i> at <i>x</i> = ${c}.`.replace('<sup>1</sup>',''),a:{n:a/c+b/(c+1),show:fr(a*(c+1)+b*c,c*(c+1))},ex:`ln y = ${a} ln x + ${b} ln(x + 1), so y′/y = ${a}/x + ${b}/(x + 1). At ${c}: ${fr(a,c)} + ${fr(b,c+1)} = ${fr(a*(c+1)+b*c,c*(c+1))}.`}}],
['exponential functions,derivatives of exponentials','Derivative of an exponential with any base',()=>{const k=R(2,9),n=R(1,3);
  return{q:`Find the derivative of ${k}<sup><i>x</i></sup> at <i>x</i> = ${n}. Give the exact value.`,a:{n:k**n*Math.log(k),show:`${k**n} ln ${k}`},ex:`${k}<sup>x</sup> = e<sup>x ln ${k}</sup>, whose derivative is ${k}<sup>x</sup> ln ${k}. At ${n}: ${k**n} ln ${k}.`}}],
['logarithm as an integral','The integral that defines ln',()=>{const c=R(2,9),k=R(2,9);
  return{q:`Evaluate ∫<sub>${c}</sub><sup>${c*k}</sup> d<i>t</i>/<i>t</i>. Give the exact value.`,a:{n:Math.log(k),show:`ln ${k}`},ex:`ln ${c*k} − ln ${c} = ln(${c*k}/${c}) = ln ${k}.`}}]]},

{id:'2.8',t:'Exponential growth and decay',
q:[
['exponential growth','A population grows exponentially from 1000 to 3000 in 5 years. How many years after the start does it reach 9000?',{n:10},'It triples every 5 years, and 9000 is two triplings of 1000.'],
['exponential decay,half-life','Carbon-14 has a half-life of 5730 years. A sample has 25% of its original carbon-14. How old is it, in years?',{n:11460},'25% is two halvings: 2 · 5730.'],
['exponential growth,compound interest','$1000 is invested at 5% a year, compounded continuously. How much is it worth after 10 years? Give dollars to the cent.',{n:1000*Math.exp(.5),tol:.01,show:'1648.72'},'A = 1000e<sup>0.05 · 10</sup> = 1000e<sup>0.5</sup> ≈ 1648.72.']],
g:[
['exponential growth,doubling time','Doubling time',()=>{const r=R(2,12);
  return{q:`A quantity grows continuously at ${r}% a year (<i>y</i>′ = ${r/100}<i>y</i>). How many years does it take to double? Give 4 significant figures.`,a:Math.LN2/(r/100),ex:`e<sup>${r/100}T</sup> = 2 gives T = ln 2/${r/100} ≈ ${(Math.LN2/(r/100)).toFixed(3)}.`}}],
['exponential decay,half-life','Radioactive decay',()=>{const h=R(2,12)*5,m=R(1,9)*10,t=R(1,4)*h+R(1,h-1);
  return{q:`A substance has a half-life of ${h} years. Starting with ${m} g, how many grams remain after ${t} years? Give 4 significant figures.`,a:m*2**(-t/h),ex:`m(t) = ${m} · (1/2)<sup>t/${h}</sup>, so m(${t}) = ${m} · 2<sup>−${fr(t,h)}</sup> ≈ ${(m*2**(-t/h)).toFixed(4)}.`}}],
['newton\'s law of cooling,exponential decay','Newton\'s law of cooling',()=>{const Ta=R(15,25),T0=Ta+R(50,70),T1=Ta+R(20,40),t1=R(5,15),t2=t1*R(2,3),r=(T1-Ta)/(T0-Ta),v=Ta+(T0-Ta)*r**(t2/t1);
  return{q:`A cup of coffee at ${T0}°C is left in a room at ${Ta}°C. After ${t1} minutes it is ${T1}°C. Assuming Newton's law of cooling, what is its temperature after ${t2} minutes? Give 4 significant figures.`,a:v,ex:`T − ${Ta} = ${T0-Ta}e<sup>−kt</sup>, and e<sup>−${t1}k</sup> = ${T1-Ta}/${T0-Ta}. So T(${t2}) = ${Ta} + ${T0-Ta}(${fr(T1-Ta,T0-Ta)})<sup>${t2/t1}</sup> ≈ ${v.toFixed(3)}.`}}]]},

{id:'2.9',t:'Calculus of the hyperbolic functions',
q:[
['hyperbolic functions,derivatives','Find the derivative of cosh(3<i>x</i>).',{e:'3sinh(3x)',show:'3 sinh(3<i>x</i>)'},'(cosh u)′ = sinh u · u′.'],
['hyperbolic functions,antiderivatives','Find ∫ tanh <i>x</i> d<i>x</i>.',{e:'ln(cosh(x))',c:1,show:'ln(cosh <i>x</i>)'},'tanh x = sinh x/cosh x, and sinh x is the derivative of cosh x, so the integral is ln(cosh x).'],
['hyperbolic functions,arc length','Find the arc length of <i>y</i> = cosh <i>x</i> from <i>x</i> = 0 to <i>x</i> = ln 2.',{n:.75,show:'3/4'},'1 + sinh²x = cosh²x, so L = ∫₀<sup>ln 2</sup> cosh x dx = sinh(ln 2) = (2 − 1/2)/2 = 3/4.']],
g:[
['hyperbolic functions','Hyperbolic functions of a logarithm',()=>{const k=R(2,7),j=R(0,2),nm=['sinh','cosh','tanh'][j],p=[k*k-1,k*k+1,k*k-1][j],q=[2*k,2*k,k*k+1][j];
  return{q:`Find ${nm}(ln ${k}) exactly.`,a:{n:p/q,show:fr(p,q)},ex:`e<sup>ln ${k}</sup> = ${k} and e<sup>−ln ${k}</sup> = 1/${k}. ${['sinh = (eˣ − e⁻ˣ)/2','cosh = (eˣ + e⁻ˣ)/2','tanh = (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ)'][j]}, giving ${fr(p,q)}.`}}],
['inverse hyperbolic functions,inverse trig integrals','Inverse hyperbolic sine as an integral',()=>{const a=R(1,5),v=Math.log(a+Math.sqrt(a*a+1));
  return{q:`Evaluate ${int(0,a,`1/√(1 + ${X}<sup>2</sup>)`)}. Give the exact value or 4 significant figures.`,a:{n:v,show:`ln(${a} + √${a*a+1})`},ex:`The antiderivative is sinh⁻¹x = ln(x + √(x² + 1)). At ${a}: ln(${a} + √${a*a+1}) ≈ ${v.toFixed(4)}.`}}],
['hyperbolic functions,hyperbolic identities','Hyperbolic identity',()=>{const[p,r,q]=pk([[5,3,4],[5,4,3],[13,5,12],[13,12,5],[17,8,15],[17,15,8],[25,7,24]]);
  return{q:`cosh <i>x</i> = ${p}/${q} and <i>x</i> > 0. Find tanh <i>x</i>.`,a:{n:r/p,show:`${r}/${p}`},ex:`cosh²x − sinh²x = 1, so sinh x = √(${p*p}/${q*q} − 1) = ${r}/${q} (positive since x > 0). tanh x = sinh x/cosh x = ${r}/${p}.`}}]]}
);
// ---- Chapter 3: Techniques of integration ----
SECS.push(
{id:'3.1',t:'Integration by parts',
q:[
['integration by parts,integral','Use integration by parts to find ∫ <i>x</i><i>e</i><sup><i>x</i></sup> d<i>x</i>.',{e:'(x-1)e^x',c:1,show:'(<i>x</i> − 1)<i>e</i><sup><i>x</i></sup>'},'u = x (it gets simpler when differentiated), dv = eˣ dx: xeˣ − ∫eˣ dx = (x − 1)eˣ. Compare ∫2x e<sup>x²</sup> dx, which is a substitution, u = x².','ca2-13q16gm'],
['integration by parts,logarithmic integrals','Find ∫ ln <i>x</i> d<i>x</i>.',{e:'x ln(x)-x',c:1,d:[.2,3],show:'<i>x</i> ln <i>x</i> − <i>x</i>'},'u = ln x, dv = dx: x ln x − ∫x · (1/x) dx.'],
['integration by parts','Find ∫ <i>e</i><sup><i>x</i></sup> sin <i>x</i> d<i>x</i>.',{e:'e^x(sin(x)-cos(x))/2',c:1,show:'<i>e</i><sup><i>x</i></sup>(sin <i>x</i> − cos <i>x</i>)/2'},'Integrate by parts twice. The original integral comes back: I = eˣ sin x − eˣ cos x − I, so 2I = eˣ(sin x − cos x).'],
['integration by parts,inverse trig integrals','Find ∫ arctan <i>x</i> d<i>x</i>.',{e:'x arctan(x)-ln(1+x^2)/2',c:1,show:'<i>x</i> arctan <i>x</i> − (1/2) ln(1 + <i>x</i><sup>2</sup>)'},'u = arctan x, dv = dx: x arctan x − ∫x/(1 + x²) dx, and the last integral is (1/2) ln(1 + x²).']],
g:[
['integration by parts','Parts with x times an exponential',()=>{const k=pk([2,3,-1,-2]),ks=k===-1?'−':mn(k);
  return{q:`Find ${ind(`${X}<i>e</i><sup>${ks}${X}</sup>`)}.`,a:{e:`e^(${k}x)*(x/${k}-1/${k*k})`,c:1,d:[-2,1],show:`<i>e</i><sup>${ks}${X}</sup>`+{2:'(<i>x</i>/2 − 1/4)',3:'(<i>x</i>/3 − 1/9)','-1':'(−<i>x</i> − 1)','-2':'(−<i>x</i>/2 − 1/4)'}[k]},
  ex:`u = x, dv = e<sup>${k}x</sup> dx, v = e<sup>${k}x</sup>/${k}: xe<sup>${k}x</sup>/${k} − ∫e<sup>${k}x</sup>/${k} dx = xe<sup>${k}x</sup>/${k} − e<sup>${k}x</sup>/${k*k}.`.replace(/-/g,'−')}}],
['integration by parts,logarithmic integrals','Parts with a logarithm',()=>{const n=R(1,3),b=R(2,4),v=b**(n+1)*Math.log(b)/(n+1)-(b**(n+1)-1)/(n+1)**2;
  return{q:`Evaluate ${int(1,b,`${X}<sup>${n}</sup> ln ${X}`).replace('<sup>1</sup>','')}. Give the exact value or 4 significant figures.`,a:{n:v,show:`${fr(b**(n+1),n+1)} ln ${b} − ${fr(b**(n+1)-1,(n+1)**2)} ≈ ${v.toFixed(4)}`},
  ex:`u = ln x, dv = x<sup>${n}</sup> dx: [x<sup>${n+1}</sup> ln x/${n+1}]₁<sup>${b}</sup> − ∫₁<sup>${b}</sup> x<sup>${n}</sup>/${n+1} dx = ${fr(b**(n+1),n+1)} ln ${b} − (${b**(n+1)} − 1)/${(n+1)**2}.`}}],
['integration by parts','Parts twice',()=>{const k=R(2,4);
  return{q:`Find ${ind(`${X}<sup>2</sup> cos(${k}${X})`)}.`,a:{e:`x^2 sin(${k}x)/${k}+2x cos(${k}x)/${k*k}-2sin(${k}x)/${k**3}`,c:1,show:`${X}<sup>2</sup> sin(${k}${X})/${k} + 2${X} cos(${k}${X})/${k*k} − 2 sin(${k}${X})/${k**3}`},
  ex:`First u = x², dv = cos(${k}x) dx. That leaves −∫(2x/${k}) sin(${k}x) dx, which needs parts again with u = 2x/${k}.`}}]]},

{id:'3.2',t:'Trigonometric integrals',
q:[
['trigonometric integrals','Find ∫ sin<sup>3</sup> <i>x</i> d<i>x</i>.',{e:'-cos(x)+cos(x)^3/3',c:1,show:'−cos <i>x</i> + cos<sup>3</sup> <i>x</i>/3'},'Save one sin x: sin³x = (1 − cos²x) sin x. With u = cos x: −∫(1 − u²) du.'],
['trigonometric integrals,half-angle formulas','Evaluate ∫<sub>0</sub><sup>π</sup> sin<sup>2</sup> <i>x</i> d<i>x</i>. Give the exact value.',{n:Math.PI/2,show:'π/2'},'sin²x = (1 − cos 2x)/2. The cosine part integrates to 0 over [0, π], leaving π/2.'],
['trigonometric integrals','Find ∫ sec<sup>4</sup> <i>x</i> d<i>x</i>.',{e:'tan(x)+tan(x)^3/3',c:1,d:[-1.2,1.2],show:'tan <i>x</i> + tan<sup>3</sup> <i>x</i>/3'},'Save sec²x: sec⁴x = (1 + tan²x) sec²x. With u = tan x: ∫(1 + u²) du.']],
g:[
['trigonometric integrals','Sine power times cosine cubed',()=>{const m=R(1,6);
  return{q:`Evaluate ${int(0,'π/2',`sin<sup>${m}</sup> ${X} cos<sup>3</sup> ${X}`).replace('<sup>1</sup>','')}.`,a:{n:2/((m+1)*(m+3)),show:fr(2,(m+1)*(m+3))},ex:`cos³x = (1 − sin²x) cos x. With u = sin x from 0 to 1: ∫₀¹ (u<sup>${m}</sup> − u<sup>${m+2}</sup>) du = 1/${m+1} − 1/${m+3} = ${fr(2,(m+1)*(m+3))}.`}}],
['trigonometric integrals,product-to-sum formulas','Orthogonality of sines',()=>{const m=R(1,5),n=R(0,1)?m:R(1,5);
  return{q:`Evaluate ${int(0,'π',`sin(${m===1?'':m}${X}) sin(${n===1?'':n}${X})`)}. Give the exact value.`,a:{n:m===n?Math.PI/2:0,show:m===n?'π/2':'0'},
  ex:m===n?`sin²(${m}x) = (1 − cos(${2*m}x))/2, which integrates to π/2 over [0, π].`:`sin A sin B = (cos(A − B) − cos(A + B))/2, and cos(${Math.abs(m-n)}x), cos(${m+n}x) each integrate to 0 over [0, π].`}}],
['trigonometric integrals,substitution','Tangent power times secant squared',()=>{const n=R(2,6);
  return{q:`Evaluate ${int(0,'π/4',`tan<sup>${n}</sup> ${X} sec<sup>2</sup> ${X}`)}.`,a:{n:1/(n+1),show:fr(1,n+1)},ex:`u = tan x, du = sec²x dx, u from 0 to 1: ∫₀¹ u<sup>${n}</sup> du = 1/${n+1}.`}}]]},

{id:'3.3',t:'Trigonometric substitution',
q:[
['trig substitution','Find ∫ 1/(<i>x</i><sup>2</sup> + 4)<sup>3/2</sup> d<i>x</i>.',{e:'x/(4sqrt(x^2+4))',c:1,show:'<i>x</i>/(4√(<i>x</i><sup>2</sup> + 4))'},'x = 2 tan θ: dx = 2 sec²θ dθ and (x² + 4)<sup>3/2</sup> = 8 sec³θ, so the integral is (1/4)∫cos θ dθ = (1/4) sin θ = x/(4√(x² + 4)).'],
['trig substitution','Find ∫ 1/√(<i>x</i><sup>2</sup> + 1) d<i>x</i>.',{e:'ln(x+sqrt(x^2+1))',c:1,show:'ln(<i>x</i> + √(<i>x</i><sup>2</sup> + 1))'},'x = tan θ turns it into ∫sec θ dθ = ln|sec θ + tan θ|, with sec θ = √(x² + 1).'],
['trig substitution','Evaluate ∫<sub>4</sub><sup>8</sup> √(<i>x</i><sup>2</sup> − 16)/<i>x</i> d<i>x</i>. Give the exact value.',{n:4*Math.sqrt(3)-4*Math.PI/3,show:'4√3 − 4π/3'},'x = 4 sec θ, θ from 0 to π/3: ∫4 tan²θ dθ = 4(tan θ − θ) = 4√3 − 4π/3.']],
g:[
['trig substitution,area','Area of an ellipse',()=>{const a=R(2,6);let b=R(1,6);while(b===a)b=R(1,6);
  return{q:`Find the area enclosed by the ellipse ${X}<sup>2</sup>/${a*a} + <i>y</i><sup>2</sup>/${b*b} = 1. Give the exact value.`,a:{n:Math.PI*a*b,show:`${a*b}π`},ex:`A = 4∫₀<sup>${a}</sup> (${b}/${a})√(${a*a} − x²) dx. With x = ${a} sin θ the integral is ${a*a}π/4, so A = 4 · (${b}/${a}) · ${a*a}π/4 = ${a*b}π.`}}],
['trig substitution','Sine substitution with a three-halves power',()=>{const a=R(1,4)*2;
  return{q:`Evaluate ${int(0,a/2,`1/(${a*a} − ${X}<sup>2</sup>)<sup>3/2</sup>`)}. Give the exact value or 4 significant figures.`,a:{n:1/(Math.sqrt(3)*a*a),show:`1/(${a*a}√3)`},ex:`x = ${a} sin θ: the integral becomes (1/${a*a})∫sec²θ dθ = tan θ/${a*a} = x/(${a*a}√(${a*a} − x²)). At x = ${a/2}: ${a/2}/(${a*a} · ${a/2}√3) = 1/(${a*a}√3).`}}],
['trig substitution','Tangent substitution for a square root',()=>{const a=R(1,4),v=a*a/2*(Math.SQRT2+Math.log(1+Math.SQRT2));
  return{q:`Evaluate ${int(0,a,`√(${a*a} + ${X}<sup>2</sup>)`)}. Give the exact value or 4 significant figures.`,a:{n:v,show:`(${a*a}/2)(√2 + ln(1 + √2)) ≈ ${v.toFixed(4)}`},ex:`x = ${a} tan θ, θ from 0 to π/4: ${a*a}∫sec³θ dθ = (${a*a}/2)[sec θ tan θ + ln|sec θ + tan θ|]₀<sup>π/4</sup> = (${a*a}/2)(√2 + ln(1 + √2)).`}}]]},

{id:'3.4',t:'Partial fractions',
q:[
['partial fractions,repeated factors','Find ∫ (<i>x</i> + 1)/(<i>x</i><sup>2</sup>(<i>x</i> − 1)) d<i>x</i>.',{e:'-2ln(abs(x))+1/x+2ln(abs(x-1))',c:1,show:'−2 ln|<i>x</i>| + 1/<i>x</i> + 2 ln|<i>x</i> − 1|'},'(x + 1)/(x²(x − 1)) = A/x + B/x² + C/(x − 1). x = 0 gives B = −1, x = 1 gives C = 2, and the x² terms give A + C = 0, so A = −2.'],
['partial fractions,irreducible quadratics','Find ∫ (2<i>x</i> + 3)/(<i>x</i><sup>2</sup> + 1) d<i>x</i>.',{e:'ln(x^2+1)+3arctan(x)',c:1,show:'ln(<i>x</i><sup>2</sup> + 1) + 3 arctan <i>x</i>'},'Split it: 2x/(x² + 1) gives ln(x² + 1), and 3/(x² + 1) gives 3 arctan x.'],
['partial fractions,long division','Evaluate ∫<sub>0</sub><sup>1</sup> <i>x</i><sup>3</sup>/(<i>x</i> + 1) d<i>x</i>. Give the exact value.',{n:5/6-Math.LN2,show:'5/6 − ln 2'},'Divide first: x³/(x + 1) = x² − x + 1 − 1/(x + 1). From 0 to 1: 1/3 − 1/2 + 1 − ln 2.']],
g:[
['partial fractions','Distinct linear factors',()=>{const p=R(-4,4);let q=R(-4,4);while(q===p)q=R(-4,4);const d=p-q,lin=r=>r?`(${X} ${r>0?'−':'+'} ${Math.abs(r)})`:X,ab=r=>r?`ln|${X} ${r>0?'−':'+'} ${Math.abs(r)}|`:`ln|${X}|`;
  return{q:`Find ${ind(`1/(${lin(p)}${lin(q)})`)}.`,a:{e:`(ln(abs(x-(${p})))-ln(abs(x-(${q}))))/(${d})`,c:1,d:[-6,6],show:`${d<0?'−':''}(1/${Math.abs(d)})(${ab(p)} − ${ab(q)})`.replace('(1/1)','')},
  ex:`1/(${lin(p).replace(/<\/?i>/g,'')}${lin(q).replace(/<\/?i>/g,'')}) = A/${lin(p).replace(/<\/?i>/g,'')} + B/${lin(q).replace(/<\/?i>/g,'')}. Cover-up: A = 1/(${mn(p)} − ${mn(q)}) = ${fr(1,d)} and B = ${fr(-1,d)}.`.replace(/− −/g,'+ ')}}],
['partial fractions,logarithmic integrals','Definite integral by partial fractions',()=>{const k=R(1,4),b=R(2,5),v=Math.log(b*(1+k)/(b+k))/k;
  return{q:`Evaluate ${int(1,b,`1/(${X}(${X} + ${k}))`)}. Give the exact value or 4 significant figures.`,a:{n:v,show:`${k===1?'':`(1/${k}) `}ln(${fr(b*(1+k),b+k)}) ≈ ${v.toFixed(4)}`},ex:`1/(x(x + ${k})) = (1/${k})(1/x − 1/(x + ${k})). The integral is (1/${k})[ln(x/(x + ${k}))]₁<sup>${b}</sup> = (1/${k})(ln(${b}/${b+k}) − ln(1/${1+k})).`}}],
['partial fractions','Partial fraction coefficients',()=>{const p=R(-4,4);let q=R(-4,4);while(q===p)q=R(-4,4);const a=R(1,5),b=R(-6,6),A=MATH.frac(a*p+b,p-q),B=MATH.frac(a*q+b,q-p),lin=r=>r?`(${X} ${r>0?'−':'+'} ${Math.abs(r)})`:X;
  return{q:`(${pl([a,b])})/(${lin(p)}${lin(q)}) = <i>A</i>/${lin(p)} + <i>B</i>/${lin(q)}. Find <i>A</i> and <i>B</i>, separated by a comma.`,a:{l:[(a*p+b)/(p-q),(a*q+b)/(q-p)],show:`${A}, ${B}`},
  ex:mn(`Multiply out: ${pl([a,b]).replace(/<\/?i>/g,'')} = A(x − ${q}) + B(x − ${p}). Put x = ${p}: A = ${a*p+b}/(${p-q}) = ${A}. Put x = ${q}: B = ${a*q+b}/(${q-p}) = ${B}.`).replace(/− −/g,'+ ')}}]]},

{id:'3.5',t:'Other strategies for integration',
q:[
['integration tables','A table gives ∫ d<i>u</i>/(<i>a</i><sup>2</sup> − <i>u</i><sup>2</sup>) = (1/(2<i>a</i>)) ln|(<i>a</i> + <i>u</i>)/(<i>a</i> − <i>u</i>)| + <i>C</i>. Use it to evaluate ∫<sub>0</sub><sup>1</sup> d<i>x</i>/(4 − <i>x</i><sup>2</sup>). Give the exact value.',{n:Math.log(3)/4,show:'(1/4) ln 3'},'a = 2: (1/4)[ln|(2 + x)/(2 − x)|]₀¹ = (1/4)(ln 3 − ln 1).'],
['substitution,inverse trig integrals','Find ∫ <i>e</i><sup><i>x</i></sup>/(1 + <i>e</i><sup>2<i>x</i></sup>) d<i>x</i>.',{e:'arctan(e^x)',c:1,show:'arctan(<i>e</i><sup><i>x</i></sup>)'},'u = eˣ, du = eˣ dx: ∫du/(1 + u²) = arctan u.'],
['substitution,integration by parts','Find ∫ <i>x</i><sup>3</sup><i>e</i><sup><i>x</i><sup>2</sup></sup> d<i>x</i>.',{e:'(x^2-1)e^(x^2)/2',c:1,d:[-1.5,1.5],show:'(<i>x</i><sup>2</sup> − 1)<i>e</i><sup><i>x</i><sup>2</sup></sup>/2'},'First u = x² (du = 2x dx): (1/2)∫u eᵘ du. Then parts: (1/2)(u − 1)eᵘ.']],
g:[
['reduction formulas,trigonometric integrals','Reduction formula for powers of sine',()=>{const n=R(2,7);let p=1,q=1;for(let j=n;j>=2;j-=2){p*=j-1;q*=j}const v=n%2?p/q:p/q*Math.PI/2,exact=n%2?fr(p,q):piF(p,2*q);
  return{q:`Use the reduction formula ∫ sin<sup><i>n</i></sup> <i>x</i> d<i>x</i> = −sin<sup><i>n</i>−1</sup> <i>x</i> cos <i>x</i>/<i>n</i> + ((<i>n</i> − 1)/<i>n</i>)∫ sin<sup><i>n</i>−2</sup> <i>x</i> d<i>x</i> to evaluate ${int(0,'π/2',`sin<sup>${n}</sup> ${X}`)}. Give the exact value.`,a:{n:v,show:exact},
  ex:`On [0, π/2] the first term vanishes at both ends, so I<sub>n</sub> = ((n − 1)/n) I<sub>n−2</sub>, down to ${n%2?'I₁ = 1':'I₀ = π/2'}. That gives ${exact}.`}}],
['rationalizing substitution','Rationalizing substitution',()=>{const k=R(1,4),v=2*(k-Math.log(1+k));
  return{q:`Evaluate ${int(0,k*k,`1/(1 + √${X})`)}. Give the exact value or 4 significant figures.`,a:{n:v,show:`${2*k} − 2 ln ${1+k}`},ex:`u = √x, x = u², dx = 2u du, u from 0 to ${k}: ∫2u/(1 + u) du = 2∫(1 − 1/(1 + u)) du = 2(${k} − ln ${1+k}).`}}],
['integration tables','Table formula for 1 over u(a + bu)',()=>{const a=R(1,5),b=R(1,4),v=Math.log(2*(a+b)/(a+2*b))/a;
  return{q:`A table gives ∫ d<i>u</i>/(<i>u</i>(<i>a</i> + <i>bu</i>)) = (1/<i>a</i>) ln|<i>u</i>/(<i>a</i> + <i>bu</i>)| + <i>C</i>. Use it to evaluate ${int(1,2,`1/(${X}(${a} + ${b===1?'':b}${X}))`)}. Give 4 significant figures.`,a:v,ex:`With a = ${a}, b = ${b}: (1/${a})[ln(2/${a+2*b}) − ln(1/${a+b})] = (1/${a}) ln(${fr(2*(a+b),a+2*b)}) ≈ ${v.toFixed(4)}.`}}]]},

{id:'3.6',t:'Numerical integration',
q:[
["simpson's rule",'Use Simpson\'s rule with <i>n</i> = 2 to approximate ∫<sub>0</sub><sup>2</sup> <i>x</i><sup>3</sup> d<i>x</i>.',{n:4},'Δx = 1: (1/3)(f(0) + 4f(1) + f(2)) = (1/3)(0 + 4 + 8) = 4, which is exact. Simpson\'s rule is exact for cubics.'],
['error bounds,trapezoidal rule','The trapezoidal error bound is |<i>E<sub>T</sub></i>| ≤ <i>M</i>(<i>b</i> − <i>a</i>)<sup>3</sup>/(12<i>n</i><sup>2</sup>), where |<i>f</i>″| ≤ <i>M</i>. Find this bound for <i>T</i><sub>4</sub> on ∫<sub>0</sub><sup>2</sup> <i>x</i><sup>3</sup> d<i>x</i>.',{n:.5},'f″(x) = 6x ≤ 12 on [0, 2]. So the bound is 12 · 8/(12 · 16) = 1/2.'],
['error bounds,midpoint rule','The midpoint error bound is |<i>E<sub>M</sub></i>| ≤ <i>M</i>(<i>b</i> − <i>a</i>)<sup>3</sup>/(24<i>n</i><sup>2</sup>). What is the smallest <i>n</i> that makes it at most 0.001 for ∫<sub>0</sub><sup>1</sup> <i>x</i><sup>2</sup> d<i>x</i>?',{n:10},'M = 2, so the bound is 1/(12n²). It is ≤ 0.001 when n² ≥ 83.3, so n = 10 (n = 9 gives 81).']],
g:[
['midpoint rule','Midpoint rule for a cubic',()=>{const n=R(2,4),k=R(1,9);let s=0;for(let j=0;j<n;j++)s+=(j+.5)**3+k;
  return{q:`Approximate ${int(0,n,`(${X}<sup>3</sup> + ${k})`)} by the midpoint rule with <i>n</i> = ${n}.`,a:s,ex:`Δx = 1 and the midpoints are ${Array.from({length:n},(_,j)=>j+.5).join(', ')}. Sum f there: ${s}. (The exact value is ${n**4/4+k*n}.)`}}],
['trapezoidal rule','Trapezoidal rule',()=>{const n=R(2,4),k=pk([6,12,60]);let s=k/2+k/(1+n)/2;for(let j=2;j<=n;j++)s+=k/j;
  return{q:`Approximate ${int(1,1+n,`${k}/${X}`)} by the trapezoidal rule with <i>n</i> = ${n}. Give the exact value or 4 significant figures.`,a:s,ex:`Δx = 1: T = (1/2)f(1) + f(2) + ⋯ + f(${n}) + (1/2)f(${n+1}) ≈ ${s.toFixed(4)}. The exact value is ${k} ln ${n+1} ≈ ${(k*Math.log(n+1)).toFixed(4)}.`.replace('f(2) + ⋯ + f(2)','f(2)')}}],
["simpson's rule",'Simpson\'s rule for a quartic',()=>{const m=R(1,2),k=R(1,9),f=x=>x**4+k,s=m/3*(f(0)+4*f(m)+f(2*m));
  return{q:`Approximate ${int(0,2*m,`(${X}<sup>4</sup> + ${k})`)} by Simpson's rule with <i>n</i> = 2.`,a:{n:s,show:fr(m*(f(0)+4*f(m)+f(2*m)),3)},ex:`Δx = ${m}: (${m}/3)(f(0) + 4f(${m}) + f(${2*m})) = (${m}/3)(${f(0)} + ${4*f(m)} + ${f(2*m)}) = ${fr(m*(f(0)+4*f(m)+f(2*m)),3)}.`}}]]},

{id:'3.7',t:'Improper integrals',
q:[
['improper integrals,convergence','For which values of <i>p</i> does ∫<sub>1</sub><sup>∞</sup> 1/<i>x</i><sup><i>p</i></sup> d<i>x</i> converge? Give the set of <i>p</i> as an interval.',{iv:'(1,inf)',show:'(1, ∞)'},'For p ≠ 1 the integral up to b is (b<sup>1−p</sup> − 1)/(1 − p), which has a limit exactly when 1 − p < 0. For p = 1 it is ln b, which grows without bound. The same threshold governs Σ1/n<sup>p</sup>.','ca2-13um740'],
['improper integrals,inverse trig integrals','Evaluate ∫<sub>−∞</sub><sup>∞</sup> 1/(1 + <i>x</i><sup>2</sup>) d<i>x</i>. Give the exact value.',{n:Math.PI,show:'π'},'Split at 0: each half is lim arctan b = π/2.'],
['improper integrals,integration by parts','Evaluate ∫<sub>0</sub><sup>1</sup> ln <i>x</i> d<i>x</i>.',{n:-1},'The integrand blows up at 0. [x ln x − x] from a to 1 is −1 − (a ln a − a), and a ln a → 0 as a → 0⁺.'],
['improper integrals,divergence','Does ∫<sub>1</sub><sup>∞</sup> 1/<i>x</i> d<i>x</i> converge? If it does, give its value; if not, type diverges.',{w:['diverges','diverge','divergent','it diverges','inf','infinity','∞'],show:'diverges'},'∫₁<sup>b</sup> dx/x = ln b, which grows without bound.']],
g:[
['improper integrals','Improper integral of a power',()=>{const k=R(1,9),p=R(2,5);
  return{q:`Evaluate ∫<sub>1</sub><sup>∞</sup> ${k}/${X}<sup>${p}</sup> d${X}.`,a:{n:k/(p-1),show:fr(k,p-1)},ex:`∫₁<sup>b</sup> ${k}x<sup>−${p}</sup> dx = ${k}(1 − b<sup>−${p-1}</sup>)/${p-1}, which tends to ${fr(k,p-1)}.`}}],
['improper integrals,integration by parts','Improper integral of x times an exponential',()=>{const k=R(1,5);
  return{q:`Evaluate ∫<sub>0</sub><sup>∞</sup> ${X}<i>e</i><sup>−${k===1?'':k}${X}</sup> d${X}.`,a:{n:1/(k*k),show:fr(1,k*k)},ex:`By parts, ∫₀<sup>b</sup> xe<sup>−${k}x</sup> dx = [−xe<sup>−${k}x</sup>/${k} − e<sup>−${k}x</sup>/${k*k}]₀<sup>b</sup>. As b → ∞ the terms at b vanish, leaving 1/${k*k}.`}}],
['improper integrals','Infinite discontinuity at zero',()=>{const m=R(1,4);
  return{q:`Evaluate ${int(0,m**3,`1/∛${X}`)}.`,a:{n:1.5*m*m,show:fr(3*m*m,2)},ex:`The integrand blows up at 0. ∫<sub>a</sub><sup>${m**3}</sup> x<sup>−1/3</sup> dx = (3/2)(${m*m} − a<sup>2/3</sup>), which tends to ${fr(3*m*m,2)} as a → 0⁺.`}}]]}
);
// ---- Chapter 4: Introduction to differential equations ----
SECS.push(
{id:'4.1',t:'Basics of differential equations',
q:[
['order of a differential equation','What is the order of the differential equation <i>y</i>‴ + 3(<i>y</i>′)<sup>4</sup> − <i>y</i> = 0?',{n:3},'The order is the highest derivative that appears, here y‴. The power on y′ does not matter.'],
['verifying solutions,differential equations','For which numbers <i>k</i> is <i>y</i> = <i>e</i><sup><i>kx</i></sup> a solution of <i>y</i>″ − <i>y</i>′ − 6<i>y</i> = 0? Give the values separated by commas.',{l:[3,-2],set:1},'Substituting gives (k² − k − 6)e<sup>kx</sup> = 0, and k² − k − 6 = (k − 3)(k + 2).'],
['initial value problems','A ball is thrown up with <i>s</i>″(<i>t</i>) = −9.8 m/s², <i>s</i>(0) = 0 and <i>s</i>′(0) = 19.6 m/s. What is its greatest height, in metres?',{n:19.6},'s′(t) = 19.6 − 9.8t is 0 at t = 2, and s(t) = 19.6t − 4.9t², so s(2) = 39.2 − 19.6 = 19.6.']],
g:[
['initial value problems,antiderivatives','Initial-value problem by integration',()=>{const a=3*R(-2,2)||3,b=R(-5,5),c=R(-6,6);
  return{q:`Solve <i>y</i>′ = ${pl([a,0,b])}, <i>y</i>(0) = ${mn(c)}. Give <i>y</i>(<i>x</i>).`,a:{e:`${a/3}x^3+${b}x+${c}`,show:pl([a/3,0,b,c])},ex:`Integrate: y = ${pl([a/3,0,b,0])} + C, and y(0) = C = ${mn(c)}.`.replace(' + 0','')}}],
['initial value problems,exponential growth','Exponential solution through a point',()=>{const k=pk([.1,.2,.3,-.1,-.2]),y0=R(2,9)*10,T=R(2,6),v=y0*Math.exp(k*T);
  return{q:`<i>y</i>′ = ${mn(k)}<i>y</i> and <i>y</i>(0) = ${y0}. Find <i>y</i>(${T}). Give 4 significant figures.`,a:v,ex:`The solutions of y′ = ky are Ce<sup>kt</sup>, and y(0) = ${y0} gives C = ${y0}. So y(${T}) = ${y0}e<sup>${mn(+(k*T).toFixed(2))}</sup> ≈ ${v.toFixed(3)}.`}}],
['verifying solutions','Verify a solution',()=>{const k=R(2,7);
  return{q:`<i>y</i> = cos(${k}<i>t</i>) is a solution of <i>y</i>″ + <i>c</i><i>y</i> = 0. Find <i>c</i>.`,a:k*k,ex:`y″ = −${k*k} cos(${k}t) = −${k*k}y, so y″ + ${k*k}y = 0.`}}]]},

{id:'4.2',t:'Direction fields and numerical methods',
q:[
['equilibrium solutions','Find the equilibrium solutions of <i>y</i>′ = <i>y</i>(<i>y</i> − 2)(<i>y</i> + 3). Give the values of <i>y</i> separated by commas.',{l:[0,2,-3],set:1},'An equilibrium is a constant solution, so y′ = 0: y = 0, 2 or −3.'],
['equilibrium solutions,stability','For <i>y</i>′ = <i>y</i>(2 − <i>y</i>), is the equilibrium <i>y</i> = 2 stable, unstable or semi-stable?',{w:['stable','asymptotically stable']},'Just below 2, y′ > 0 and y rises to 2. Just above, y′ < 0 and y falls to 2. Nearby solutions approach it.'],
['direction fields,isoclines','For <i>y</i>′ = <i>x</i> − <i>y</i>, the slopes in the direction field are 0 along a line. Give it as <i>y</i> in terms of <i>x</i>.',{e:'x',show:'<i>y</i> = <i>x</i>'},'The slope x − y is 0 exactly when y = x.']],
g:[
["euler's method",'Two Euler steps',()=>{const c=R(-3,4),h=pk([.1,.5]),y1=c+h*c,y2=y1+h*(h+y1);
  return{q:`Use Euler's method with step <i>h</i> = ${h} for <i>y</i>′ = <i>x</i> + <i>y</i>, <i>y</i>(0) = ${mn(c)}, to estimate <i>y</i>(${2*h}).`,a:{n:y2,tol:1e-6},ex:mn(`y₁ = ${c} + ${h}(0 + ${c}) = ${+y1.toFixed(6)}. y₂ = y₁ + ${h}(${h} + y₁) = ${+y2.toFixed(6)}.`)}}],
["euler's method,exponential growth",'Euler for exponential growth',()=>{const k=R(1,3),h=pk([.1,.25]),n=R(2,4),v=(1+k*h)**n;
  return{q:`Use Euler's method with ${n} steps of <i>h</i> = ${h} for <i>y</i>′ = ${k===1?'':k}<i>y</i>, <i>y</i>(0) = 1, to estimate <i>y</i>(${+(n*h).toFixed(2)}).`,a:{n:v,tol:1e-6},ex:`Each step multiplies y by 1 + ${k}·${h} = ${+(1+k*h).toFixed(3)}, so the estimate is ${+(1+k*h).toFixed(3)}<sup>${n}</sup> ≈ ${+v.toFixed(6)}. The true value is e<sup>${+(k*n*h).toFixed(2)}</sup>.`}}],
['direction fields','Slope in a direction field',()=>{const p=R(-3,3),q=R(-4,4);
  return{q:`In the direction field of <i>y</i>′ = <i>x</i><sup>2</sup> − <i>y</i>, what is the slope at the point (${mn(p)}, ${mn(q)})?`,a:p*p-q,ex:mn(`Substitute: ${p}² − (${q}) = ${p*p-q}.`)}}]]},

{id:'4.3',t:'Separable equations',
q:[
['separable equations','Solve <i>y</i>′ = <i>y</i><sup>2</sup>, <i>y</i>(0) = 1. Give <i>y</i>(<i>x</i>).',{e:'1/(1-x)',d:[-3,.9],show:'1/(1 − <i>x</i>)'},'dy/y² = dx gives −1/y = x + C. y(0) = 1 gives C = −1, so y = 1/(1 − x), valid for x < 1.'],
['separable equations','Solve <i>y</i>′ = <i>e</i><sup><i>x</i> − <i>y</i></sup>, <i>y</i>(0) = ln 2. Give <i>y</i>(<i>x</i>).',{e:'ln(e^x+1)',show:'ln(<i>e</i><sup><i>x</i></sup> + 1)'},'eʸ dy = eˣ dx gives eʸ = eˣ + C. At x = 0: 2 = 1 + C, so C = 1.'],
['separable equations,inverse trig integrals','Solve <i>y</i>′ = 1 + <i>y</i><sup>2</sup>, <i>y</i>(0) = 0. Give <i>y</i>(<i>x</i>).',{e:'tan(x)',d:[-1.3,1.3],show:'tan <i>x</i>'},'dy/(1 + y²) = dx gives arctan y = x + C, and C = 0.']],
g:[
['separable equations','Separable with y in the denominator',()=>{const a=R(1,5);
  return{q:`Solve <i>y</i>′ = <i>x</i>/<i>y</i>, <i>y</i>(0) = ${a}. Give <i>y</i>(<i>x</i>).`,a:{e:`sqrt(x^2+${a*a})`,show:`√(${X}<sup>2</sup> + ${a*a})`},ex:`y dy = x dx gives y² = x² + C. y(0) = ${a} gives C = ${a*a}, and y > 0.`}}],
['separable equations,exponential functions','Separable with a product',()=>{const k=R(1,4)*pk([1,-1]),c=R(1,6);
  return{q:`Solve <i>y</i>′ = ${k===1?'':k===-1?'−':mn(k)}<i>xy</i>, <i>y</i>(0) = ${c}. Give <i>y</i>(<i>x</i>).`,a:{e:`${c}e^(${k}x^2/2)`,d:[-1.5,1.5],show:`${c===1?'':c}<i>e</i><sup>${fr(k,2).replace(/^1$/,'').replace(/^−1$/,'−')}${X}<sup>2</sup></sup>`},ex:`dy/y = ${k}x dx gives ln|y| = ${fr(k,2)}x² + C, so y = Ae<sup>${fr(k,2)}x²</sup>, and A = y(0) = ${c}.`}}],
['separable equations,mixing problems','Mixing tank',()=>{const V=R(2,10)*100,S=R(5,30),r=R(2,10),t=R(10,60),v=S*Math.exp(-r*t/V);
  return{q:`A tank holds ${V} L of brine with ${S} kg of salt. Pure water flows in at ${r} L/min and the mixture flows out at the same rate. How many kg of salt are left after ${t} minutes? Give 4 significant figures.`,a:v,ex:`dS/dt = −(${r}/${V})S, so S = ${S}e<sup>−${r}t/${V}</sup>, and S(${t}) ≈ ${v.toFixed(4)}.`}}]]},

{id:'4.4',t:'The logistic equation',
q:[
['logistic equation,carrying capacity','What is the carrying capacity of <i>P</i>′ = 0.3<i>P</i> − 0.0006<i>P</i><sup>2</sup>?',{n:500},'Write it as 0.3P(1 − P/500). The carrying capacity is where the growth stops: P = 0.3/0.0006 = 500.'],
['logistic equation,equilibrium solutions','Find the equilibrium solutions of <i>P</i>′ = 0.5<i>P</i>(1 − <i>P</i>/100). Give the values separated by commas.',{l:[0,100],set:1},'P′ = 0 when P = 0 or P = 100.'],
['logistic equation','<i>P</i>(<i>t</i>) = 1000/(1 + 9<i>e</i><sup>−0.2<i>t</i></sup>). What is the initial population <i>P</i>(0)?',{n:100},'At t = 0, e⁰ = 1, so P(0) = 1000/10.']],
g:[
['logistic equation','Logistic solution value',()=>{const K=R(2,10)*100,P0=R(1,9)*10,r=pk([.1,.2,.3,.5]),t=R(2,15),v=K/(1+(K-P0)/P0*Math.exp(-r*t));
  return{q:`A population follows <i>P</i>′ = ${r}<i>P</i>(1 − <i>P</i>/${K}) with <i>P</i>(0) = ${P0}. Find <i>P</i>(${t}). Give 4 significant figures.`,a:v,ex:`P(t) = K/(1 + ((K − P₀)/P₀)e<sup>−rt</sup>) = ${K}/(1 + ${fr(K-P0,P0)}e<sup>−${+(r*t).toFixed(2)}</sup>) ≈ ${v.toFixed(3)}.`}}],
['logistic equation','Time of fastest growth',()=>{const K=R(2,10)*100,P0=R(1,9)*10,r=pk([.1,.2,.4,.5]),v=Math.log((K-P0)/P0)/r;
  return{q:`A population follows <i>P</i>′ = ${r}<i>P</i>(1 − <i>P</i>/${K}) with <i>P</i>(0) = ${P0}. At what time is it growing fastest? Give 4 significant figures.`,a:v,ex:`rP(1 − P/K) is largest at P = K/2 = ${K/2}. Setting the solution equal to ${K/2}: e<sup>${r}t</sup> = (K − P₀)/P₀ = ${fr(K-P0,P0)}, so t = ln(${fr(K-P0,P0)})/${r} ≈ ${v.toFixed(3)}.`}}],
['logistic equation','Logistic growth rate',()=>{const K=R(2,10)*100,r=pk([.1,.2,.4,.5]),P=R(1,K/10-1)*10,v=r*P*(1-P/K);
  return{q:`For <i>P</i>′ = ${r}<i>P</i>(1 − <i>P</i>/${K}), how fast is the population growing when <i>P</i> = ${P}?`,a:{n:v,tol:1e-6},ex:`${r} · ${P} · (1 − ${P}/${K}) = ${+v.toFixed(6)}.`}}]]},

{id:'4.5',t:'First-order linear equations',
q:[
['integrating factors,first-order linear equations','Find the integrating factor μ(<i>x</i>), with μ(0) = 1, for <i>y</i>′ + 2<i>xy</i> = <i>x</i>.',{e:'e^(x^2)',d:[-1.5,1.5],show:'<i>e</i><sup><i>x</i><sup>2</sup></sup>'},'μ = e<sup>∫2x dx</sup> = e<sup>x²</sup>. Then (μy)′ = μ(y′ + 2xy).'],
['first-order linear equations','Solve <i>y</i>′ − <i>y</i> = <i>e</i><sup>2<i>x</i></sup>, <i>y</i>(0) = 0. Give <i>y</i>(<i>x</i>).',{e:'e^(2x)-e^x',show:'<i>e</i><sup>2<i>x</i></sup> − <i>e</i><sup><i>x</i></sup>'},'μ = e<sup>−x</sup>: (e<sup>−x</sup>y)′ = eˣ, so e<sup>−x</sup>y = eˣ + C. y(0) = 0 gives C = −1.'],
['first-order linear equations','Solve <i>y</i>′ + <i>y</i> = <i>x</i>, <i>y</i>(0) = 1. Give <i>y</i>(<i>x</i>).',{e:'x-1+2e^(-x)',show:'<i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup>'},'μ = eˣ: (eˣy)′ = xeˣ, so eˣy = (x − 1)eˣ + C. y(0) = 1 gives C = 2.']],
g:[
['first-order linear equations','Constant coefficient linear equation',()=>{const k=R(1,4),b=R(1,9)*k,c=R(-5,5),s=b/k,A=c-s;
  return{q:`Solve <i>y</i>′ + ${k===1?'':k}<i>y</i> = ${b}, <i>y</i>(0) = ${mn(c)}. Give <i>y</i>(<i>x</i>).`,a:{e:`${s}+(${A})e^(-${k}x)`,show:A?`${s} ${A<0?'−':'+'} ${Math.abs(A)===1?'':Math.abs(A)}<i>e</i><sup>−${k===1?'':k}${X}</sup>`:`${s}`},ex:`μ = e<sup>${k}x</sup>: (e<sup>${k}x</sup>y)′ = ${b}e<sup>${k}x</sup>, so y = ${s} + Ce<sup>−${k}x</sup>. y(0) = ${mn(c)} gives C = ${mn(A)}.`}}],
['first-order linear equations,integrating factors','Linear equation with 1/x',()=>{const n=R(1,3),m=R(0,3),c=R(-3,4),s=m+n+1,C=fr(c*s-1,s);
  return{q:`Solve <i>y</i>′ + (${n}/<i>x</i>)<i>y</i> = ${m?X+(m>1?`<sup>${m}</sup>`:''):'1'} for <i>x</i> > 0, with <i>y</i>(1) = ${mn(c)}. Give <i>y</i>(<i>x</i>).`,a:{e:`x^${m+1}/${s}+(${c}-1/${s})x^(-${n})`,d:[.5,3],show:`${X}<sup>${m+1}</sup>/${s} ${c*s-1<0?'−':'+'} (${C.replace('−','')})${X}<sup>−${n}</sup>`.replace('<sup>1</sup>','')},
  ex:`μ = e<sup>∫${n}/x dx</sup> = x<sup>${n}</sup>: (x<sup>${n}</sup>y)′ = x<sup>${m+n}</sup>, so x<sup>${n}</sup>y = x<sup>${m+n+1}</sup>/${s} + C. y(1) = ${mn(c)} gives C = ${C}.`}}],
['first-order linear equations,circuits','RL circuit',()=>{const E=R(2,24)*5,Rr=R(2,20),L=R(1,8),t=pk([.1,.2,.5,1]),v=E/Rr*(1-Math.exp(-Rr*t/L));
  return{q:`An RL circuit has <i>L</i> d<i>i</i>/d<i>t</i> + <i>Ri</i> = <i>E</i> with <i>L</i> = ${L} H, <i>R</i> = ${Rr} Ω, <i>E</i> = ${E} V and <i>i</i>(0) = 0. Find the current <i>i</i>(${t}) in amperes. Give 4 significant figures.`,a:v,ex:`This is linear: i(t) = (E/R)(1 − e<sup>−Rt/L</sup>) = ${fr(E,Rr)}(1 − e<sup>−${+(Rr*t/L).toFixed(4)}</sup>) ≈ ${v.toFixed(4)}.`}}]]}
);
// ---- Chapter 5: Sequences and series ----
const cv=()=>({w:['converges','converge','convergent','it converges'],show:'converges'}),dv=()=>({w:['diverges','diverge','divergent','it diverges'],show:'diverges'});
SECS.push(
{id:'5.1',t:'Sequences',
q:[
['sequence limits','Find lim<sub><i>n</i>→∞</sub> <i>n</i><sup>1/<i>n</i></sup>.',{n:1},'ln(n<sup>1/n</sup>) = (ln n)/n → 0, so n<sup>1/n</sup> → e⁰ = 1.'],
['sequence limits,l\'hôpital\'s rule','Find lim<sub><i>n</i>→∞</sub> (ln <i>n</i>)/<i>n</i>.',{n:0},'By l\'Hôpital on (ln x)/x: (1/x)/1 → 0. A sequence limit can be read off the function\'s limit.'],
['sequence limits','Find lim<sub><i>n</i>→∞</sub> <i>n</i> sin(1/<i>n</i>).',{n:1},'With t = 1/n → 0⁺, n sin(1/n) = sin t/t → 1.'],
['sequence limits,proof','Prove from the definition that the sequence <i>a<sub>n</sub></i> = 1/<i>n</i> converges to 0.',{proof:[
  'Let ε > 0 be arbitrary.',
  ['Choose an integer N with N > 1/ε, which exists by the Archimedean property.',{e:'1/ε',v:'ε',d:[.01,2],show:'1/ε'},'Your proof chose N larger than some quantity in terms of ε. Which?'],
  'Let n ≥ N.',
  'Then |1/n − 0| = 1/n ≤ 1/N < ε.',
  'So for every ε there is an N past which every term is within ε of 0: the limit is 0.']},
 'The definition: for every ε > 0 there is N with |aₙ − L| < ε for all n ≥ N. Work backwards from 1/n < ε to see how big N must be.']],
g:[
['sequence limits','Limit of a rational sequence',()=>{const a=R(1,9),b=R(-5,5),c=R(1,9),d=R(1,6),c1=v=>v===1?'':v;
  return{q:`Find lim<sub><i>n</i>→∞</sub> (${c1(a)}<i>n</i><sup>2</sup>${b?sgn(b):''})/(${c1(c)}<i>n</i><sup>2</sup> + ${c1(d)}<i>n</i>).`,a:{n:a/c,show:fr(a,c)},ex:`Divide top and bottom by n²: the other terms tend to 0, leaving ${a}/${c}.`}}],
['sequence limits,the number e','Limit of a compound-interest sequence',()=>{const k=R(1,4),m=R(1,3);
  return{q:`Find lim<sub><i>n</i>→∞</sub> (1 + ${k}/<i>n</i>)<sup>${m===1?'':m}<i>n</i></sup>. Give the exact value.`,a:{n:Math.exp(k*m),show:`<i>e</i><sup>${k*m}</sup>`},ex:`(1 + ${k}/n)<sup>n</sup> → e<sup>${k}</sup>, so the ${m===1?'limit is':`${m}th power tends to`} e<sup>${k*m}</sup>.`}}],
['recursive sequences','Recursive sequence',()=>{const r=R(2,3),d=R(-3,3),a1=R(-2,4),a2=r*a1+d,a3=r*a2+d,a4=r*a3+d;
  return{q:`<i>a</i><sub>1</sub> = ${mn(a1)} and <i>a</i><sub><i>n</i>+1</sub> = ${r}<i>a<sub>n</sub></i>${sgn(d)}. Find <i>a</i><sub>4</sub>.`.replace(' + 0',''),a:a4,ex:mn(`a₂ = ${a2}, a₃ = ${a3}, a₄ = ${a4}.`)}}]]},

{id:'5.2',t:'Infinite series',
q:[
['geometric series,series','Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> (3/2<sup><i>n</i></sup> − 2/3<sup><i>n</i></sup>).',{n:2},'Split it: 3Σ(1/2)ⁿ = 3 · 1 = 3 and 2Σ(1/3)ⁿ = 2 · (1/2) = 1. Both converge, so the sum is 3 − 1.'],
['geometric series','Write the repeating decimal 0.272727… as a fraction in lowest terms.',{n:3/11,show:'3/11'},'0.27 + 0.0027 + ⋯ = 0.27/(1 − 0.01) = 27/99 = 3/11.'],
['geometric series','A ball dropped from 10 m rebounds to 3/4 of its height each time. What total vertical distance, in metres, does it travel?',{n:70},'Down 10, then up and down 7.5, 5.625, …: 10 + 2 · 7.5/(1 − 3/4) = 10 + 60.']],
g:[
['series,geometric series','Geometric series',()=>{let a=R(2,9),d=R(2,5);return{q:`Sum the infinite series ${a} + ${a}/${d} + ${a}/${d**2} + … (2 decimals is fine).`,a:a*d/(d-1),tol:.01,ex:`a/(1 − r) with r = 1/${d}: ${a}·${d}/${d-1} ≈ ${(a*d/(d-1)).toFixed(3)}.`}},'ca2-g12fszqj'],
['telescoping series','Telescoping series',()=>{const m=R(1,4),k=m*R(1,3);let h=0;for(let j=1;j<=m;j++)h+=1/j;const L=[0,1,3,11,25][m],D=[1,1,2,6,12][m],num=k*L,den=m*D;
  return{q:`Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> ${k}/(<i>n</i>(<i>n</i> + ${m})).`,a:{n:k*h/m,show:fr(num,den)},ex:`${k}/(n(n + ${m})) = ${fr(k,m)}(1/n − 1/(n + ${m})). The partial sums telescope to ${fr(k,m)}(1 + ⋯ + 1/${m} − (the last ${m} terms)), and the last terms tend to 0.`.replace('(1 + ⋯ + 1/1','(1').replace('the last 1 terms','the last term')}}],
['geometric series,partial sums','Partial sum of a geometric series',()=>{const a=R(1,5),r=R(2,3),N=R(4,8),S=a*(r**N-1)/(r-1);
  return{q:`Find the partial sum <i>S</i><sub>${N}</sub> = Σ<sub><i>n</i>=0</sub><sup>${N-1}</sup> ${a===1?'':a}·${r}<sup><i>n</i></sup>.`.replace('>·','>'),a:S,ex:`a(rᴺ − 1)/(r − 1) = ${a}(${r}<sup>${N}</sup> − 1)/${r-1} = ${S}.`}}],
['geometric series','Geometric series from a later index',()=>{const q=R(3,7),p=R(1,q-2),r=p/q;
  return{q:`Find Σ<sub><i>n</i>=2</sub><sup>∞</sup> (${p}/${q})<sup><i>n</i></sup>.`,a:{n:r*r/(1-r),show:fr(p*p,q*(q-p))},ex:`First term (${p}/${q})² = ${fr(p*p,q*q)}, ratio ${fr(p,q)}: ${fr(p*p,q*q)}/(1 − ${fr(p,q)}) = ${fr(p*p,q*(q-p))}.`}}]]},

{id:'5.3',t:'The divergence and integral tests',
q:[
['divergence test,series,convergence','The terms <i>a<sub>n</sub></i> of a series go to 0. Must Σ<i>a<sub>n</sub></i> converge? Answer yes or no.',{w:['no']},'No. Terms going to 0 is needed for convergence but not enough: Σ1/n diverges while Σ1/n² converges.','ca2-1qhg2x3'],
['divergence test','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>n</i>/(<i>n</i> + 1) converge or diverge?',dv(),'The terms tend to 1, not 0, so the series diverges by the divergence test.'],
['integral test','Does Σ<sub><i>n</i>=2</sub><sup>∞</sup> 1/(<i>n</i> ln <i>n</i>) converge or diverge?',dv(),'1/(x ln x) is positive and decreasing, and ∫₂<sup>b</sup> dx/(x ln x) = ln(ln b) − ln(ln 2) → ∞.'],
['integral test,harmonic series,proof','Prove that the harmonic series Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/<i>n</i> diverges, using the integral test idea.',{proof:[
  'f(x) = 1/x is positive, continuous and decreasing on [1, ∞).',
  'On each interval [k, k + 1], 1/k ≥ 1/x, so 1/k ≥ ∫<sub>k</sub><sup>k+1</sup> dx/x.',
  ['Adding these for k = 1, …, n: the partial sum Sₙ ≥ ∫₁<sup>n+1</sup> dx/x = ln(n + 1).',{e:'ln(n+1)',v:'n',d:[1,20],show:'ln(<i>n</i> + 1)'},'What lower bound for Sₙ did your proof get, in terms of n?'],
  'ln(n + 1) → ∞, so the partial sums are unbounded.',
  'A series whose partial sums are unbounded diverges, so Σ1/n diverges.']},
 'The sum of the rectangles of heights 1/k sits above the curve y = 1/x, and the area under that curve grows like ln n.']],
g:[
['p-series,convergence','p-series check',()=>{const b=R(2,5),a=R(1,3*b);
  return{q:`Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/<i>n</i><sup>${fr(a,b)}</sup> converge or diverge?`,a:a>b?cv():dv(),ex:`A p-series converges exactly when p > 1. Here p = ${fr(a,b)}${a>b?' > 1':' ≤ 1'}.`}}],
['integral test,remainder estimates','Integral test remainder bound',()=>{const p=R(2,4),N=R(5,20);
  return{q:`<i>S</i><sub>${N}</sub> is the sum of the first ${N} terms of Σ1/<i>n</i><sup>${p}</sup>. The integral test bounds the remainder by ∫<sub>${N}</sub><sup>∞</sup> d<i>x</i>/<i>x</i><sup>${p}</sup>. Find that bound.`,a:{n:N**(1-p)/(p-1),show:`1/${(p-1)*N**(p-1)}`},ex:`∫<sub>${N}</sub><sup>∞</sup> x<sup>−${p}</sup> dx = ${N}<sup>${1-p}</sup>/${p-1} = 1/${(p-1)*N**(p-1)}.`.replace('−','−')}}],
['divergence test','Divergence test limit',()=>{const a=R(1,9),b=R(1,9),c=R(1,9);
  return{q:`What do the terms of Σ ${a}<i>n</i>/(${b===1?'':b}<i>n</i> + ${c}) tend to? (Then decide what the divergence test says.)`,a:{n:a/b,show:fr(a,b)},ex:`${a}n/(${b}n + ${c}) → ${fr(a,b)} ≠ 0, so the series diverges.`}}]]},

{id:'5.4',t:'Comparison tests',
q:[
['comparison test','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/(<i>n</i><sup>2</sup> + 1) converge or diverge?',cv(),'0 < 1/(n² + 1) < 1/n², and Σ1/n² converges.'],
['limit comparison test','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/(2<i>n</i> − 1) converge or diverge?',dv(),'Compare with Σ1/n: the ratio (1/(2n − 1))/(1/n) → 1/2, a positive number, and Σ1/n diverges.'],
['comparison test','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> sin<sup>2</sup> <i>n</i>/<i>n</i><sup>2</sup> converge or diverge?',cv(),'0 ≤ sin²n/n² ≤ 1/n², and Σ1/n² converges.'],
['comparison test','Does Σ<sub><i>n</i>=2</sub><sup>∞</sup> 1/ln <i>n</i> converge or diverge?',dv(),'ln n < n, so 1/ln n > 1/n, and Σ1/n diverges.'],
['comparison test,proof','Prove that Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/(<i>n</i><sup>2</sup> + <i>n</i> + 1) converges.',{proof:[
  'Every term is positive.',
  ['For n ≥ 1, n² + n + 1 > n², so 0 < 1/(n² + n + 1) < 1/n².',{e:'1/n^2',v:'n',d:[1,10],show:'1/<i>n</i><sup>2</sup>'},'Your proof compared the terms with a simpler sequence. Which?'],
  ['Σ1/n² is a p-series with p = 2 > 1, so it converges.',{n:2},'What p did your p-series have?'],
  'By the comparison test, Σ1/(n² + n + 1) converges.']},
 'Drop the smaller terms of the denominator to get an upper bound you already know converges.']],
g:[
['limit comparison test','Limit comparison constant',()=>{const a=R(1,9),b=R(1,9),c=R(1,9),d=R(1,9),c1=v=>v===1?'':v;
  return{q:`To compare Σ(${c1(a)}<i>n</i> + ${b})/(${c1(c)}<i>n</i><sup>3</sup> + ${d}) with Σ1/<i>n</i><sup>2</sup>, find lim<sub><i>n</i>→∞</sub> <i>a<sub>n</sub></i>/<i>b<sub>n</sub></i>, where <i>b<sub>n</sub></i> = 1/<i>n</i><sup>2</sup>.`,a:{n:a/c,show:fr(a,c)},ex:`aₙ · n² = (${a}n³ + ${b}n²)/(${c}n³ + ${d}) → ${fr(a,c)}. It is positive and finite, so both series converge together; Σ1/n² converges.`}}],
['comparison test,limit comparison test','Comparison verdict for rational terms',()=>{const p=R(0,3),q=p+R(1,3),pw=k=>k>1?`<sup>${k}</sup>`:'',top=p?`(<i>n</i>${pw(p)} + 1)`:'2';
  return{q:`Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> ${top}/(<i>n</i>${pw(q)} + 2) converge or diverge?`,a:q-p>1?cv():dv(),
  ex:`For large n the terms behave like ${p?`n<sup>${p}</sup>/n<sup>${q}</sup> = `:'2/'}${p?'1/':''}n<sup>${q-p}</sup>. Limit comparison with the p-series Σ1/n<sup>${q-p}</sup>: ${q-p>1?`p = ${q-p} > 1, so it converges`:`p = 1, so it diverges`}.`}}]]},

{id:'5.5',t:'Alternating series',
q:[
['alternating series','Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i>+1</sup>/<i>n</i> exactly.',{n:Math.LN2,show:'ln 2'},'It is the Maclaurin series of ln(1 + x) at x = 1, which converges there by the alternating series test.'],
['absolute and conditional convergence','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i></sup>/√<i>n</i> converge absolutely, converge conditionally, or diverge?',{w:['conditionally','conditional','converges conditionally','conditionally convergent'],show:'conditionally'},'1/√n decreases to 0, so the alternating series test gives convergence. But Σ1/√n is a p-series with p = 1/2 and diverges.'],
['absolute and conditional convergence','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i></sup>/<i>n</i><sup>2</sup> converge absolutely, converge conditionally, or diverge?',{w:['absolutely','absolute','converges absolutely','absolutely convergent'],show:'absolutely'},'Σ1/n² converges, so the series converges absolutely.']],
g:[
['alternating series,remainder estimates','Alternating series error bound',()=>{const p=R(1,3),N=R(3,9);
  return{q:`<i>S</i><sub>${N}</sub> is the sum of the first ${N} terms of Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i>+1</sup>/<i>n</i><sup>${p}</sup>. What bound on |<i>S</i> − <i>S</i><sub>${N}</sub>| does the alternating series estimate give?`.replace('<sup>1</sup>',''),a:{n:1/(N+1)**p,show:`1/${(N+1)**p}`},ex:`The error is at most the first omitted term, 1/${N+1}${p>1?`<sup>${p}</sup>`:''} = 1/${(N+1)**p}.`}}],
['alternating series,remainder estimates','Terms needed for an alternating series',()=>{const p=R(1,3),k=R(2,4),L=10**k;let N=0;while((N+1)**p<=L)N++;
  return{q:`For Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i>+1</sup>/<i>n</i><sup>${p}</sup>, what is the smallest <i>N</i> for which the alternating series estimate guarantees |<i>S</i> − <i>S<sub>N</sub></i>| < 10<sup>−${k}</sup>?`.replace('<sup>1</sup>',''),a:N,ex:`The bound is 1/(N + 1)${p>1?`<sup>${p}</sup>`:''}. It is below 10<sup>−${k}</sup> when (N + 1)${p>1?`<sup>${p}</sup>`:''} > ${L}, first at N = ${N}.`}}],
['alternating series,partial sums','Partial sum of an alternating series',()=>{const p=R(1,3),N=R(3,5);let s=0;for(let n=1;n<=N;n++)s+=(-1)**(n+1)/n**p;
  return{q:`Find <i>S</i><sub>${N}</sub>, the sum of the first ${N} terms of Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i>+1</sup>/<i>n</i><sup>${p}</sup>. Give the exact value or 4 significant figures.`.replace('<sup>1</sup>',''),a:s,ex:`${Array.from({length:N},(_,j)=>`${j?(j%2?'− ':'+ '):''}1/${(j+1)**p}`).join(' ')} ≈ ${s.toFixed(5)}.`}}]]},

{id:'5.6',t:'Ratio and root tests',
q:[
['ratio test','For Σ 1/<i>n</i><sup>2</sup>, what does the ratio-test limit lim |<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>| equal?',{n:1},'(n/(n + 1))² → 1. The ratio test gives no verdict, though the series converges (p = 2).'],
['ratio test,factorials','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>n</i>!/<i>n</i><sup><i>n</i></sup> converge or diverge?',cv(),'The ratio is (n/(n + 1))ⁿ = 1/(1 + 1/n)ⁿ → 1/e < 1.'],
['ratio test','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> 2<sup><i>n</i></sup>/<i>n</i><sup>3</sup> converge or diverge?',dv(),'The ratio is 2(n/(n + 1))³ → 2 > 1. (The terms even grow without bound.)']],
g:[
['ratio test','Ratio test limit',()=>{const p=R(1,5),c=R(2,6);
  return{q:`For Σ <i>n</i><sup>${p}</sup>/${c}<sup><i>n</i></sup>, find ρ = lim |<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>|.`.replace('<sup>1</sup>',''),a:{n:1/c,show:`1/${c}`},ex:`The ratio is ((n + 1)/n)<sup>${p}</sup>/${c} → 1/${c} < 1, so the series converges.`}}],
['root test','Root test limit',()=>{const a=R(1,6),b=R(1,9),c=R(1,6),d=R(1,9);
  return{q:`For Σ ((${a===1?'':a}<i>n</i> + ${b})/(${c===1?'':c}<i>n</i> + ${d}))<sup><i>n</i></sup>, find ρ = lim |<i>a<sub>n</sub></i>|<sup>1/<i>n</i></sup>.`,a:{n:a/c,show:fr(a,c)},ex:`The nth root is (${a}n + ${b})/(${c}n + ${d}) → ${fr(a,c)}, so the series ${a<c?'converges':a>c?'diverges':'is not decided by the root test'}.`}}],
['ratio test,factorials','Ratio test with factorials',()=>{const c=R(1,5);
  return{q:`For Σ ${c===1?'':`${c}<sup><i>n</i></sup>`}<i>n</i>!/<i>n</i><sup><i>n</i></sup>, find ρ = lim |<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>|. Give the exact value.`,a:{n:c/Math.E,show:`${c}/<i>e</i>`},ex:`The ratio simplifies to ${c}(n/(n + 1))ⁿ = ${c}/(1 + 1/n)ⁿ → ${c}/e, so the series ${c<Math.E?'converges':'diverges'}.`}}]]}
);
// ---- Chapter 6: Power series ----
SECS.push(
{id:'6.1',t:'Power series and functions',
q:[
['interval of convergence','Find the interval of convergence of Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>x</i><sup><i>n</i></sup>/<i>n</i>.',{iv:'[-1,1)',show:'[−1, 1)'},'The ratio test gives |x| < 1. At x = 1 it is the harmonic series (diverges); at x = −1 the alternating harmonic series (converges).'],
['radius of convergence','What is the radius of convergence of Σ<sub><i>n</i>=0</sub><sup>∞</sup> <i>n</i>! <i>x</i><sup><i>n</i></sup>?',{n:0},'The ratio is (n + 1)|x|, which tends to ∞ for every x ≠ 0. The series converges only at x = 0.'],
['geometric power series','1/(1 + <i>x</i><sup>2</sup>) = Σ <i>c<sub>n</sub></i><i>x</i><sup><i>n</i></sup> for |<i>x</i>| < 1. Find <i>c</i><sub>6</sub>.',{n:-1},'Substitute −x² into 1/(1 − u) = Σuⁿ: 1 − x² + x⁴ − x⁶ + ⋯.']],
g:[
['radius of convergence,ratio test','Radius of convergence',()=>{const j=R(0,2),k=R(2,9);
  return{q:`What is the radius of convergence of ${['',`Σ<sub><i>n</i>=0</sub><sup>∞</sup> ${X}<sup><i>n</i></sup>/${k}<sup><i>n</i></sup>`,`Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>n</i>${X}<sup><i>n</i></sup>/${k}<sup><i>n</i></sup>`,`Σ<sub><i>n</i>=0</sub><sup>∞</sup> ${k}${X}<sup><i>n</i></sup>/<i>n</i>!`][j+1]}? Type inf if it is infinite.`,a:j===2?{n:Infinity,show:'∞'}:k,
  ex:j===2?'The ratio is |x|/(n + 1) → 0 < 1 for every x, so it converges everywhere.':`The ratio test gives ${j?'((n + 1)/n)':''}|x|/${k} → |x|/${k}, which is below 1 when |x| < ${k}.`}}],
['interval of convergence','Interval of convergence',()=>{const a=R(-4,4),k=R(1,4),lo=a-k,hi=a+k,c=a?`(${X} ${a>0?'−':'+'} ${Math.abs(a)})`:X;
  return{q:`Find the interval of convergence of Σ<sub><i>n</i>=1</sub><sup>∞</sup> ${c}<sup><i>n</i></sup>/(<i>n</i> · ${k}<sup><i>n</i></sup>).`.replace(' · 1<sup><i>n</i></sup>',''),a:{iv:`[${lo},${hi})`,show:`[${mn(lo)}, ${mn(hi)})`},ex:`The ratio test gives |x − ${mn(a)}| < ${k}. At x = ${mn(hi)} the series is Σ1/n (diverges); at x = ${mn(lo)} it is Σ(−1)ⁿ/n (converges).`}}],
['geometric power series','Coefficient of a geometric power series',()=>{const a=R(2,4),n=R(2,4);
  return{q:`1/(${a} − ${X}) = Σ <i>c<sub>n</sub></i>${X}<sup><i>n</i></sup> for |<i>x</i>| < ${a}. Find <i>c</i><sub>${n}</sub>.`,a:{n:1/a**(n+1),show:`1/${a**(n+1)}`},ex:`1/(${a} − x) = (1/${a}) · 1/(1 − x/${a}) = Σ xⁿ/${a}<sup>n+1</sup>, so c<sub>${n}</sub> = 1/${a}<sup>${n+1}</sup>.`}}]]},

{id:'6.2',t:'Properties of power series',
q:[
['power series,inverse trig integrals','Find Σ<sub><i>n</i>=0</sub><sup>∞</sup> (−1)<sup><i>n</i></sup>/(2<i>n</i> + 1) exactly.',{n:Math.PI/4,show:'π/4'},'Integrating 1/(1 + x²) = Σ(−1)ⁿx²ⁿ gives arctan x = Σ(−1)ⁿx<sup>2n+1</sup>/(2n + 1). At x = 1 (where it still converges) this is arctan 1.'],
['radius of convergence,differentiating series','What is the radius of convergence of the derivative of Σ<sub><i>n</i>=0</sub><sup>∞</sup> <i>x</i><sup><i>n</i></sup>/3<sup><i>n</i></sup>?',{n:3},'Differentiating or integrating a power series term by term keeps its radius of convergence. The original has radius 3.'],
['integrating series,logarithmic integrals','Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>x</i><sup><i>n</i></sup>/<i>n</i> = −ln(1 − <i>x</i>) for |<i>x</i>| < 1. Use it to find Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/(<i>n</i> · 2<sup><i>n</i></sup>) exactly.',{n:Math.LN2,show:'ln 2'},'Put x = 1/2: −ln(1/2) = ln 2.']],
g:[
['differentiating series','Differentiating a geometric series',()=>{const k=R(2,6);
  return{q:`Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>n</i>/${k}<sup><i>n</i></sup>.`,a:{n:k/(k-1)**2,show:fr(k,(k-1)**2)},ex:`Differentiate Σxⁿ = 1/(1 − x) and multiply by x: Σnxⁿ = x/(1 − x)². At x = 1/${k}: (1/${k})/(${fr(k-1,k)})² = ${fr(k,(k-1)**2)}.`}}],
['integrating series','Coefficient from integrating a series',()=>{const j=R(0,1),n=R(2,7);
  return j?{q:`Integrating 1/(1 + <i>x</i>) = Σ(−1)<sup><i>n</i></sup><i>x</i><sup><i>n</i></sup> gives ln(1 + <i>x</i>) = Σ <i>c<sub>n</sub></i><i>x</i><sup><i>n</i></sup>. Find <i>c</i><sub>${n}</sub>.`,a:{n:(-1)**(n+1)/n,show:fr((-1)**(n+1),n)},ex:`ln(1 + x) = x − x²/2 + x³/3 − ⋯, so c<sub>${n}</sub> = ${fr((-1)**(n+1),n)}.`}
   :{q:`Integrating 1/(1 + <i>x</i><sup>2</sup>) = Σ(−1)<sup><i>n</i></sup><i>x</i><sup>2<i>n</i></sup> gives arctan <i>x</i> = Σ <i>c<sub>k</sub></i><i>x</i><sup><i>k</i></sup>. Find <i>c</i><sub>${2*n+1}</sub>.`,a:{n:(-1)**n/(2*n+1),show:fr((-1)**n,2*n+1)},ex:`arctan x = x − x³/3 + x⁵/5 − ⋯, so the coefficient of x<sup>${2*n+1}</sup> is ${fr((-1)**n,2*n+1)}.`}}],
['multiplying series','Coefficient of a product of series',()=>{const n=R(2,5);let p=0;for(let k=0;k<=n;k++)p+=fact(n)/fact(k);
  return{q:`Find the coefficient of ${X}<sup>${n}</sup> in the Maclaurin series of <i>e</i><sup><i>x</i></sup>/(1 − ${X}).`,a:{n:p/fact(n),show:fr(p,fact(n))},ex:`Multiply Σxᵏ/k! by Σxʲ: the coefficient of x<sup>${n}</sup> collects 1/k! for k = 0, …, ${n}: ${Array.from({length:n+1},(_,k)=>`1/${fact(k)}`).join(' + ').replace(/^1\/1 \+ 1\/1/,'1 + 1')} = ${fr(p,fact(n))}.`}}]]},

{id:'6.3',t:'Taylor and Maclaurin series',
q:[
['Taylor series,linear approximation','Give the Taylor polynomial of degree 2 for <i>e</i><sup><i>x</i></sup> at <i>x</i> = 0.',{e:'1+x+x^2/2',show:'1 + <i>x</i> + <i>x</i><sup>2</sup>/2'},'Every derivative of eˣ at 0 is 1, so the terms are xⁿ/n!. Near 0, eˣ ≈ 1 + x + x²/2.','ca2-1kcdc0j'],
['Taylor series','Find the coefficient of <i>x</i><sup>4</sup> in the Maclaurin series of cos <i>x</i>.',{n:1/24,show:'1/24'},'cos x = 1 − x²/2! + x⁴/4! − ⋯, and 4! = 24.'],
['Taylor series','<i>f</i>(<i>x</i>) = 1/<i>x</i>. Find the coefficient of (<i>x</i> − 2)<sup>3</sup> in its Taylor series at 2.',{n:-1/16,show:'−1/16'},'f‴(x) = −6/x⁴, so f‴(2)/3! = (−6/16)/6 = −1/16.'],
['Taylor polynomials,approximation','Use the Maclaurin polynomial of degree 3 for sin <i>x</i> to estimate sin(0.5). Give 6 decimal places.',{n:.5-.125/6,tol:1e-6,show:'0.479167'},'sin x ≈ x − x³/6: 0.5 − 0.125/6 ≈ 0.479167. (The true value is 0.479426.)']],
g:[
['Taylor series','Maclaurin coefficient of an exponential',()=>{const k=pk([2,3,-1,-2]),n=R(2,5);
  return{q:`Find the coefficient of ${X}<sup>${n}</sup> in the Maclaurin series of <i>e</i><sup>${k===-1?'−':mn(k)}${X}</sup>.`,a:{n:k**n/fact(n),show:fr(k**n,fact(n))},ex:`e<sup>u</sup> = Σuⁿ/n! with u = ${k}x: the coefficient is (${k})<sup>${n}</sup>/${n}! = ${fr(k**n,fact(n))}.`.replace(/-/g,'−')}}],
['Taylor polynomials','Taylor polynomial of a square root',()=>{const m=R(1,4),a=m*m;
  return{q:`Find the Taylor polynomial of degree 2 for √${X} at <i>x</i> = ${a}.`,a:{e:`${m}+(x-${a})/${2*m}-(x-${a})^2/${8*m**3}`,d:[a/2,a*2],show:`${m} + (${X} − ${a})/${2*m} − (${X} − ${a})<sup>2</sup>/${8*m**3}`},ex:`f(${a}) = ${m}, f′(x) = 1/(2√x) gives 1/${2*m}, f″(x) = −1/(4x<sup>3/2</sup>) gives −1/${4*m**3}, and f″/2! = −1/${8*m**3}.`}}],
['taylor remainder','Lagrange error bound for sine',()=>{const x=pk([.1,.2,.5]),n=R(3,6),b=x**(n+1)/fact(n+1);
  return{q:`The Maclaurin polynomial of degree ${n} for sin <i>x</i> is used at <i>x</i> = ${x}. Every derivative of sin is at most 1 in size, so Taylor's theorem bounds the error by |<i>x</i>|<sup><i>n</i>+1</sup>/(<i>n</i> + 1)!. Find that bound. Give 4 significant figures.`,a:b,ex:`${x}<sup>${n+1}</sup>/${n+1}! = ${b.toExponential(4)}.`}}]]},

{id:'6.4',t:'Working with Taylor series',
q:[
['Taylor series,multiplying series','Find the coefficient of <i>x</i><sup>5</sup> in the Maclaurin series of <i>x</i><i>e</i><sup><i>x</i></sup>.',{n:1/24,show:'1/24'},'xeˣ = Σx<sup>n+1</sup>/n!, so x⁵ comes from n = 4: 1/4! = 1/24.'],
['limits by Taylor series','Find lim<sub><i>x</i>→0</sub> (sin <i>x</i> − <i>x</i>)/<i>x</i><sup>3</sup>.',{n:-1/6,show:'−1/6'},'sin x − x = −x³/6 + x⁵/120 − ⋯, so the quotient tends to −1/6.'],
['Taylor polynomials,approximation','For a pendulum one uses sin θ ≈ θ. At θ = 20° (in radians, π/9) the error θ − sin θ is less than the next term of the series, θ<sup>3</sup>/6. Find θ<sup>3</sup>/6. Give 4 significant figures.',{n:(Math.PI/9)**3/6,show:'0.007089'},'θ = π/9 ≈ 0.3491, and θ³/6 ≈ 0.00709, about 2% of sin θ ≈ 0.342. Since the series alternates, the error is less than this term.']],
g:[
['limits by Taylor series','Limit by Taylor series',()=>{const k=R(2,6);
  return{q:`Find lim<sub><i>x</i>→0</sub> (1 − cos(${k}${X}))/${X}<sup>2</sup>.`,a:{n:k*k/2,show:fr(k*k,2)},ex:`1 − cos(${k}x) = (${k}x)²/2 − (${k}x)⁴/24 + ⋯, so the quotient tends to ${k*k}/2.`}}],
['integrating series,approximation','Integrating a Taylor series',()=>{const a=pk([.1,.2,.3,.5]),v=a-a**3/3+a**5/10;
  return{q:`Use the first three nonzero terms of the Maclaurin series of <i>e</i><sup>−${X}<sup>2</sup></sup> to estimate ${int(0,a,`<i>e</i><sup>−${X}<sup>2</sup></sup>`)}. Give 6 decimal places.`,a:{n:v,tol:1e-6},ex:`e<sup>−x²</sup> ≈ 1 − x² + x⁴/2. Integrate: a − a³/3 + a⁵/10 with a = ${a}: ≈ ${v.toFixed(6)}.`}}],
['binomial series','Binomial series coefficient',()=>{const[p,q]=pk([[1,2],[1,3],[-1,2],[3,2],[2,3],[-1,3]]),r=p/q;
  return{q:`Find the coefficient of ${X}<sup>2</sup> in the binomial series of (1 + ${X})<sup>${mn(p)}/${q}</sup>.`,a:{n:r*(r-1)/2,show:fr(p*(p-q),2*q*q)},ex:`The coefficient is r(r − 1)/2! with r = ${fr(p,q)}: (${fr(p,q)})(${fr(p-q,q)})/2 = ${fr(p*(p-q),2*q*q)}.`}}]]}
);
// The final exam. None of these are in the section quizzes: the same ideas, in new forms.
const FIN={q:[
['riemann sums,definite integral','Write lim<sub><i>n</i>→∞</sub> Σ<sub><i>i</i>=1</sub><sup><i>n</i></sup> (2/<i>n</i>)(1 + 2<i>i</i>/<i>n</i>)<sup>3</sup> as a definite integral and evaluate it.',{n:20},'Δx = 2/n and xᵢ = 1 + 2i/n run over [1, 3], so the limit is ∫₁³ x³ dx = (81 − 1)/4 = 20.'],
['ftc part 1,chain rule','Find d/d<i>x</i> ∫<sub><i>x</i></sub><sup><i>x</i><sup>3</sup></sup> ln <i>t</i> d<i>t</i> for <i>x</i> > 0.',{e:'9x^2 ln(x)-ln(x)',d:[.3,3],show:'9<i>x</i><sup>2</sup> ln <i>x</i> − ln <i>x</i>'},'Upper limit: ln(x³) · 3x² = 9x² ln x. Lower limit: ln x · 1, subtracted.'],
['shell method','Find the volume of the solid made by rotating the region between <i>y</i> = 2<i>x</i> and <i>y</i> = <i>x</i><sup>2</sup> about the <i>y</i>-axis. Give the exact value.',{n:8*Math.PI/3,show:'8π/3'},'They meet at x = 0 and 2. Shells: 2π∫₀² x(2x − x²) dx = 2π(16/3 − 4) = 8π/3.'],
['washer method','Find the volume of the solid made by rotating the region between <i>y</i> = √<i>x</i> and <i>y</i> = <i>x</i><sup>2</sup> about the <i>x</i>-axis. Give the exact value.',{n:3*Math.PI/10,show:'3π/10'},'They meet at 0 and 1, and √x is on top. Washers: π∫₀¹ (x − x⁴) dx = π(1/2 − 1/5).'],
['arc length,hyperbolic functions','Find the length of the curve <i>y</i> = (<i>e</i><sup><i>x</i></sup> + <i>e</i><sup>−<i>x</i></sup>)/2 between <i>x</i> = −1 and <i>x</i> = 1. Give the exact value.',{n:Math.E-1/Math.E,show:'<i>e</i> − 1/<i>e</i>'},'This is y = cosh x, and √(1 + sinh²x) = cosh x. So L = ∫₋₁¹ cosh x dx = 2 sinh 1 = e − 1/e.'],
['work','A chain 10 m long with mass 2 kg per metre hangs straight down from a winch. How much work, in joules, does it take to wind it all up? Use <i>g</i> = 9.8 m/s².',{n:980},'The piece at depth x weighs 2 · 9.8 dx and is lifted x: W = ∫₀¹⁰ 19.6x dx = 19.6 · 50 = 980 J.'],
['hyperbolic functions,hyperbolic identities','Solve cosh <i>x</i> = 5/3 for <i>x</i> > 0. Give the exact value.',{n:Math.log(3),show:'ln 3'},'(eˣ + e⁻ˣ)/2 = 5/3. With u = eˣ: 3u² − 10u + 3 = 0, so u = 3 or 1/3. x > 0 needs u = 3.'],
['integration by parts,reduction formulas,proof','Prove the reduction formula ∫ <i>x</i><sup><i>n</i></sup><i>e</i><sup><i>x</i></sup> d<i>x</i> = <i>x</i><sup><i>n</i></sup><i>e</i><sup><i>x</i></sup> − <i>n</i>∫ <i>x</i><sup><i>n</i>−1</sup><i>e</i><sup><i>x</i></sup> d<i>x</i>, and use it to find ∫<sub>0</sub><sup>1</sup> <i>x</i><sup>2</sup><i>e</i><sup><i>x</i></sup> d<i>x</i>.',{proof:[
  'Integrate by parts with u = xⁿ and dv = eˣ dx.',
  ['Then du = nx<sup>n−1</sup> dx and v = eˣ.',{e:'e^x',show:'<i>e</i><sup><i>x</i></sup>'},'Which v did your proof take for dv = eˣ dx?'],
  'The parts formula ∫u dv = uv − ∫v du gives ∫xⁿeˣ dx = xⁿeˣ − n∫x<sup>n−1</sup>eˣ dx.',
  'With n = 2 on [0, 1]: ∫₀¹ x²eˣ dx = e − 2∫₀¹ xeˣ dx.',
  ['With n = 1: ∫₀¹ xeˣ dx = e − ∫₀¹ eˣ dx = e − (e − 1) = 1.',{n:1},'What is ∫₀¹ xeˣ dx?'],
  ['So ∫₀¹ x²eˣ dx = e − 2.',{n:Math.E-2,show:'<i>e</i> − 2'},'What value did you get for ∫₀¹ x²eˣ dx?']]},
 'Each use of parts lowers the power of x by one, so the formula can be applied until no x is left.'],
['trigonometric integrals,half-angle formulas','Evaluate ∫<sub>0</sub><sup>π/2</sup> sin<sup>2</sup> <i>x</i> cos<sup>2</sup> <i>x</i> d<i>x</i>. Give the exact value.',{n:Math.PI/16,show:'π/16'},'sin x cos x = (1/2) sin 2x, so the integrand is (1/4) sin²2x = (1/8)(1 − cos 4x). Over [0, π/2] that gives π/16.'],
['trig substitution,substitution','Evaluate ∫<sub>0</sub><sup>1</sup> <i>x</i><sup>3</sup>/√(1 + <i>x</i><sup>2</sup>) d<i>x</i>. Give the exact value.',{n:(2-Math.SQRT2)/3,show:'(2 − √2)/3'},'u = 1 + x² (or x = tan θ): (1/2)∫₁² (u − 1)u<sup>−1/2</sup> du = (1/2)[(2/3)u<sup>3/2</sup> − 2u<sup>1/2</sup>]₁² = (2 − √2)/3.'],
['partial fractions,repeated factors','Evaluate ∫<sub>1</sub><sup>2</sup> 1/(<i>x</i><sup>2</sup>(<i>x</i> + 1)) d<i>x</i>. Give the exact value.',{n:.5+Math.log(.75),show:'1/2 + ln(3/4)'},'1/(x²(x + 1)) = −1/x + 1/x² + 1/(x + 1). From 1 to 2: −ln 2 + 1/2 + ln 3 − ln 2.'],
["simpson's rule",'Approximate ∫<sub>0</sub><sup>1</sup> <i>e</i><sup><i>x</i><sup>2</sup></sup> d<i>x</i> by Simpson\'s rule with <i>n</i> = 4. Give 5 decimal places.',{n:.25/3*(1+4*Math.exp(.0625)+2*Math.exp(.25)+4*Math.exp(.5625)+Math.E),tol:1e-5,show:'1.46371'},'Δx = 1/4: (1/12)(f(0) + 4f(1/4) + 2f(1/2) + 4f(3/4) + f(1)) ≈ 1.46371. This integral has no elementary antiderivative.'],
['improper integrals,comparison test','Does ∫<sub>1</sub><sup>∞</sup> <i>e</i><sup>−<i>x</i><sup>2</sup></sup> d<i>x</i> converge or diverge?',cv(),'For x ≥ 1, x² ≥ x, so 0 < e<sup>−x²</sup> ≤ e<sup>−x</sup>, and ∫₁<sup>∞</sup> e<sup>−x</sup> dx = 1/e converges.'],
['logistic equation','A population follows <i>P</i>′ = 0.4<i>P</i>(1 − <i>P</i>/500) with <i>P</i>(0) = 50. When does it reach 250? Give 4 significant figures.',{n:Math.log(9)/.4,show:'(ln 9)/0.4 ≈ 5.493'},'P = 500/(1 + 9e<sup>−0.4t</sup>). P = 250 when 9e<sup>−0.4t</sup> = 1, so t = ln 9/0.4.'],
['first-order linear equations,integrating factors','Solve <i>y</i>′ + <i>y</i> tan <i>x</i> = cos <i>x</i> on (−π/2, π/2) with <i>y</i>(0) = 2. Give <i>y</i>(<i>x</i>).',{e:'(x+2)cos(x)',d:[-1.4,1.4],show:'(<i>x</i> + 2) cos <i>x</i>'},'μ = e<sup>∫tan x dx</sup> = sec x. Then (y sec x)′ = 1, so y sec x = x + C, and C = 2.'],
["euler's method",'Estimate <i>y</i>(1) for <i>y</i>′ = <i>y</i> − <i>x</i>, <i>y</i>(0) = 2, by Euler\'s method with two steps.',{n:4.25},'h = 0.5. y₁ = 2 + 0.5(2 − 0) = 3. y₂ = 3 + 0.5(3 − 0.5) = 4.25.'],
['equilibrium solutions,stability','For <i>y</i>′ = (<i>y</i> − 1)(<i>y</i> − 3), is the equilibrium <i>y</i> = 1 stable, unstable or semi-stable?',{w:['stable','asymptotically stable']},'Below 1 both factors are negative, so y′ > 0. Between 1 and 3, y′ < 0. Solutions on both sides move towards 1.'],
['sequence limits,the number e','Find lim<sub><i>n</i>→∞</sub> (1 − 2/<i>n</i>)<sup>3<i>n</i></sup>. Give the exact value.',{n:Math.exp(-6),show:'<i>e</i><sup>−6</sup>'},'(1 + a/n)ⁿ → eᵃ with a = −2, and the cube of the limit is e<sup>−6</sup>.'],
['telescoping series,partial fractions','Find Σ<sub><i>n</i>=2</sub><sup>∞</sup> 1/(<i>n</i><sup>2</sup> − 1).',{n:.75,show:'3/4'},'1/(n² − 1) = (1/2)(1/(n − 1) − 1/(n + 1)). The sum telescopes to (1/2)(1 + 1/2).'],
['ratio test,proof','Prove that Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>n</i>/2<sup><i>n</i></sup> converges.',{proof:[
  'The terms aₙ = n/2ⁿ are positive, so the ratio test applies.',
  ['a<sub>n+1</sub>/aₙ = ((n + 1)/2<sup>n+1</sup>) · (2ⁿ/n) = (n + 1)/(2n).',{e:'(n+1)/(2n)',v:'n',d:[1,9],show:'(<i>n</i> + 1)/(2<i>n</i>)'},'What did the ratio a<sub>n+1</sub>/aₙ simplify to?'],
  ['As n → ∞ the ratio tends to 1/2.',{n:.5},'What limit did the ratio have?'],
  '1/2 < 1, so the series converges by the ratio test.']},
 'Powers and factorials suggest the ratio test: the polynomial factor n contributes a ratio tending to 1, and 2ⁿ contributes 1/2.'],
['absolute and conditional convergence,alternating series','Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i></sup><i>n</i>/(<i>n</i><sup>2</sup> + 1) converge absolutely, converge conditionally, or diverge?',{w:['conditionally','conditional','converges conditionally','conditionally convergent'],show:'conditionally'},'n/(n² + 1) decreases to 0, so it converges by the alternating series test. The absolute values behave like 1/n, so Σn/(n² + 1) diverges by limit comparison.'],
['Taylor series','Find the coefficient of <i>x</i><sup>8</sup> in the Maclaurin series of cos(<i>x</i><sup>2</sup>).',{n:1/24,show:'1/24'},'Put x² into cos u = 1 − u²/2 + u⁴/24 − ⋯: the u⁴ term gives x⁸/24.'],
['limits by Taylor series','Find lim<sub><i>x</i>→0</sub> (<i>e</i><sup><i>x</i></sup> − 1 − <i>x</i>)/<i>x</i><sup>2</sup>.',{n:.5,show:'1/2'},'eˣ − 1 − x = x²/2 + x³/6 + ⋯.'],
['binomial series,approximation','Use the binomial series up to the <i>x</i><sup>2</sup> term to estimate ∛1.06. Give 4 decimal places.',{n:1.0196,tol:1e-5,show:'1.0196'},'(1 + x)<sup>1/3</sup> ≈ 1 + x/3 − x²/9. With x = 0.06: 1 + 0.02 − 0.0004.'],
['taylor remainder','Taylor\'s theorem bounds the error of the degree-<i>n</i> Maclaurin polynomial of <i>e</i><sup><i>x</i></sup> on [0, 1] by <i>e</i>/(<i>n</i> + 1)!. What is the smallest <i>n</i> that makes this bound less than 0.001?',{n:6},'(n + 1)! must exceed 1000e ≈ 2718. 6! = 720 is too small and 7! = 5040 is enough, so n + 1 = 7.']],
g:[
['substitution in definite integrals,logarithmic integrals','Powers of a logarithm over x',()=>{const k=R(1,3),n=R(2,4);
  return{q:`Evaluate ∫<sub>1</sub><sup><i>e</i><sup>${k}</sup></sup> (ln ${X})<sup>${n}</sup>/${X} d${X}.`,a:{n:k**(n+1)/(n+1),show:fr(k**(n+1),n+1)},ex:`u = ln x runs from 0 to ${k}: ∫₀<sup>${k}</sup> u<sup>${n}</sup> du = ${k}<sup>${n+1}</sup>/${n+1} = ${fr(k**(n+1),n+1)}.`}}],
['area between curves','Area between a parabola through the origin and a line',()=>{const a=R(1,4),b=R(1,4);
  return{q:`Two curves, <i>y</i> = ${X}<sup>2</sup> − ${a===1?'':a}${X} and <i>y</i> = ${b===1?'':b}${X}, enclose a region. What is its area?`,a:{n:(a+b)**3/6,show:fr((a+b)**3,6)},ex:`They meet where x² = ${a+b}x, at 0 and ${a+b}. The area is ∫₀<sup>${a+b}</sup> (${a+b}x − x²) dx = ${a+b}³/6 = ${fr((a+b)**3,6)}.`}}],
['center of mass,mass from density','Balance point of a rod with linear density',()=>{const k=R(1,4),L=R(1,4)*2,M=L+k*L*L/2,Mo=L*L/2+k*L**3/3;
  return{q:`A rod on 0 ≤ <i>x</i> ≤ ${L} has density ρ(<i>x</i>) = 1 + ${k===1?'':k}${X}. Where is its center of mass?`,a:{n:Mo/M,show:fr(3*L+2*k*L*L,6+3*k*L)},ex:`m = ∫ρ dx = ${M} and M₀ = ∫xρ dx = ${fr(3*L*L+2*k*L**3,6)}. x̄ = M₀/m = ${fr(3*L+2*k*L*L,6+3*k*L)}, right of the midpoint because the rod is heavier there.`}}],
['exponential decay,half-life','Half-life from two measurements',()=>{const A=R(5,20)*10,f=pk([.8,.6,.5,.3,.9]),t=R(2,12),B=A*f,h=t*Math.LN2/Math.log(A/B);
  return{q:`A sample decays exponentially from ${A} mg to ${+B.toFixed(2)} mg in ${t} days. What is its half-life in days? Give 4 significant figures.`,a:h,ex:`${+B.toFixed(2)}/${A} = e<sup>−${t}k</sup>, so k = ln(${A}/${+B.toFixed(2)})/${t}, and the half-life is ln 2/k ≈ ${h.toFixed(3)}.`}}],
['integration by parts,trigonometric integrals','Parts over an arch of a sine',()=>{const k=R(1,5);
  return{q:`Evaluate ${int(0,'π',`${X} sin(${k===1?'':k}${X})`)}. Give the exact value.`,a:{n:Math.PI*(-1)**(k+1)/k,show:piF((-1)**(k+1),k)},ex:`u = x, dv = sin(${k}x) dx: [−x cos(${k}x)/${k}]₀<sup>π</sup> + (1/${k})∫₀<sup>π</sup> cos(${k}x) dx = −π cos(${k}π)/${k} + 0 = ${piF((-1)**(k+1),k)}.`}}],
['improper integrals,integration by parts','A damped cosine integral',()=>{const k=R(1,5);
  return{q:`Evaluate ∫<sub>0</sub><sup>∞</sup> <i>e</i><sup>−${k===1?'':k}${X}</sup> cos ${X} d${X}.`,a:{n:k/(1+k*k),show:fr(k,1+k*k)},ex:`Integrate by parts twice: I = 1/${k} − (1/${k*k})I, so I(1 + 1/${k*k}) = 1/${k} and I = ${fr(k,1+k*k)}. (The boundary terms at b vanish as b → ∞.)`}}],
['separable equations','Separable equation with a cosine',()=>{const c=R(1,6);
  return{q:`Find the solution of <i>y</i>′ = <i>y</i> cos ${X} with <i>y</i>(0) = ${c}. Give <i>y</i>(<i>x</i>).`,a:{e:`${c}e^(sin(x))`,show:`${c===1?'':c}<i>e</i><sup>sin <i>x</i></sup>`},ex:`dy/y = cos x dx gives ln|y| = sin x + C, so y = Ae<sup>sin x</sup>, and A = ${c}.`}}],
['geometric series','Sum of two geometric series',()=>{const c=R(3,7),a=R(1,c-1);let b=R(1,c-1);while(b===a)b=R(1,c-1);const v=c/(c-a)+c/(c-b);
  return{q:`Find Σ<sub><i>n</i>=0</sub><sup>∞</sup> (${a}<sup><i>n</i></sup> + ${b}<sup><i>n</i></sup>)/${c}<sup><i>n</i></sup>.`.replace(/\(1<sup><i>n<\/i><\/sup>/,'(1').replace(/\+ 1<sup><i>n<\/i><\/sup>\)/,'+ 1)'),a:{n:v,show:fr(c*(c-b)+c*(c-a),(c-a)*(c-b))},ex:`Split into Σ(${a}/${c})ⁿ = ${fr(c,c-a)} and Σ(${b}/${c})ⁿ = ${fr(c,c-b)}; both ratios are below 1. The sum is ${fr(c*(c-b)+c*(c-a),(c-a)*(c-b))}.`}}],
['interval of convergence,radius of convergence','Interval of convergence with both ends excluded',()=>{const a=R(-4,4),k=R(2,5),c=a?`(${X} ${a>0?'−':'+'} ${Math.abs(a)})`:X;
  return{q:`On which interval does Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>n</i>${c}<sup><i>n</i></sup>/${k}<sup><i>n</i></sup> converge?`,a:{iv:`(${a-k},${a+k})`,show:`(${mn(a-k)}, ${mn(a+k)})`},ex:`The ratio test gives |x − ${mn(a)}| < ${k}. At both ends the terms are n or (−1)ⁿn in size, which do not tend to 0, so both ends diverge.`}}]]};
// Tidy the generated text: drop coefficients and powers of 1, terms with coefficient 0, and doubled signs.
{const one=s=>s.replace(/([a-zα-ω])(<\/i>)?<sup>1<\/sup>/g,'$1$2').replace(/(^|[^\d.\w>])1(<i>[a-zα-ω]<\/i>)/g,'$1$2');
 const tq=s=>one(s);
 const tx=s=>one(s.replace(/(^|[ (=])-(\d)/g,'$1−$2')).replace(/\+ −/g,'− ').replace(/− −/g,'+ ').replace(/\(1\/1\) ?/g,'').replace(/\/1(?![\d.])/g,'')
   .replace(/(^|[^\d.\w])1([a-zα-ω])(?![a-z(])/g,'$1$2').replace(/>1([a-z])/g,'>$1').replace(/−1([a-z])(?![a-z(])/g,'−$1')
   .replace(/ [+−] 0[a-zα-ω][₀-₉]*(?![a-z(])/g,'').replace(/ [+−] 0\([^)]*\)/g,'')
   .replace(/(<i>)?e(<\/i>)?<sup>0(<i>)?t(<\/i>)?<\/sup>/g,'').replace(/(^|[ (=])0[a-zα-ω][₀-₉]* \+ /g,'$1').replace(/(^|[ (=])0[a-zα-ω][₀-₉]* − /g,'$1−').replace(/= 0[a-zα-ω][₀-₉]*\./g,'= 0.');
 for(const L of[...SECS,FIN])(L.g||[]).forEach(g=>{const f=g[2];g[2]=()=>{const r=f();r.q=tq(r.q);r.ex=tx(r.ex);if(r.a&&typeof r.a==='object'&&r.a.show)r.a.show=tq(r.a.show);return r}})}
course('ca2',{fresh:1,chs:{1:'Integration',2:'Applications of integration',3:'Techniques of integration',4:'Introduction to differential equations',5:'Sequences and series',6:'Power series'},secs:SECS,fin:FIN});}
