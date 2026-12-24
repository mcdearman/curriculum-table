// Derivatives and backprop by hand, by the parts of Karpathy's micrograd lecture (Neural Networks: Zero to Hero, lecture 1)
// that come before the engine is written: derivatives by nudging, several inputs, backprop by hand on an expression and on a
// neuron, plus what the module adds from its readings (a value used twice, reverse against forward mode).
// Every answer is typed; the final exam's problems appear in no quiz. Formats: see mod() in engine.js and answers.js.
{const SECS=[];
const F=x=>{const r=+(+x).toFixed(4);return String(r===0?0:r).replace('-','−')};
const S4=x=>{const r=+(+x).toPrecision(4);return String(r===0?0:r).replace('-','−')};
const NZ=(a,b)=>{let v=R(a,b);while(!v)v=R(a,b);return v};
SECS.push(
{id:'1',t:'Derivative of a function with one input',
q:[
['derivative,finite differences','For <i>f</i>(<i>x</i>) = 3<i>x</i><sup>2</sup> − 4<i>x</i> + 5, compute the forward-difference estimate (<i>f</i>(3 + <i>h</i>) − <i>f</i>(3))/<i>h</i> with <i>h</i> = 0.001. Give the exact decimal.',{n:14.003,tol:1e-7},'f(3 + h) − f(3) = 3(6h + h<sup>2</sup>) − 4h = 14h + 3h<sup>2</sup>, so the quotient is 14 + 3h = 14.003. As h shrinks it tends to the slope f′(3) = 14.'],
['derivative','For <i>f</i>(<i>x</i>) = 3<i>x</i><sup>2</sup> − 4<i>x</i> + 5, at what <i>x</i> is the slope zero? Give the exact value.',{n:2/3,show:'2/3'},'f′(x) = 6x − 4, which is 0 at x = 2/3. A small nudge of x there barely moves f.'],
['finite differences,derivative','You estimate <i>f</i>′(<i>x</i>) as (<i>f</i>(<i>x</i> + <i>h</i>) − <i>f</i>(<i>x</i>))/<i>h</i> in 64-bit floating point. Is the estimate with <i>h</i> = 1e−15 better or worse than with <i>h</i> = 0.0001? Answer better or worse.',{w:['worse']},'With h that tiny, f(x + h) − f(x) loses almost all its digits to rounding. Use h around 1e−4 to 1e−6, or a centred difference.','bpr-bf88le'],
['finite differences,derivative','For <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup>, compute the centred difference (<i>f</i>(2 + <i>h</i>) − <i>f</i>(2 − <i>h</i>))/(2<i>h</i>) with <i>h</i> = 0.1. Give the exact decimal.',{n:12.01,tol:1e-7},'(2.1<sup>3</sup> − 1.9<sup>3</sup>)/0.2 = (9.261 − 6.859)/0.2 = 12.01. In general it is 3x<sup>2</sup> + h<sup>2</sup>: the error shrinks like h<sup>2</sup>, against 3xh for the forward difference.']],
g:[
['derivative','Slope of a quadratic',()=>{const a=NZ(-4,4),b=R(-6,6),c=R(-5,5),x=R(-4,4),p=MATH.poly([a,b,c]);
  return{q:`For <i>f</i>(<i>x</i>) = ${p.s}, the estimate (<i>f</i>(${F(x)} + <i>h</i>) − <i>f</i>(${F(x)}))/<i>h</i> settles on one number as <i>h</i> shrinks. What is it?`,a:2*a*x+b,
  ex:`That number is f′(${F(x)}). f′(x) = ${F(2*a)}x ${b<0?'−':'+'} ${Math.abs(b)}, so f′(${F(x)}) = ${F(2*a*x+b)}.`}}],
['finite differences','Forward difference with a given step',()=>{const a=NZ(-3,3),b=R(-6,6),c=R(-5,5),x=R(-3,3),h=[0.1,0.01,0.001][R(0,2)],p=MATH.poly([a,b,c]),v=2*a*x+b+a*h;
  return{q:`For <i>f</i>(<i>x</i>) = ${p.s}, compute (<i>f</i>(${F(x)} + <i>h</i>) − <i>f</i>(${F(x)}))/<i>h</i> with <i>h</i> = ${h}. Give the exact decimal.`,a:{n:v,tol:1e-7,show:F(v)},
  ex:`For a quadratic, f(x + h) − f(x) = (2ax + b)h + ah<sup>2</sup>, so the quotient is f′(x) + ah = ${F(2*a*x+b)} ${a<0?'−':'+'} ${F(Math.abs(a)*h)} = ${F(v)}.`}}]]},

{id:'2',t:'Derivatives of a function with several inputs',
q:[
['partial derivatives','<i>d</i> = <i>a</i>·<i>b</i> + <i>c</i> with <i>a</i> = 2, <i>b</i> = −3 and <i>c</i> = 10. Give ∂<i>d</i>/∂<i>a</i>, ∂<i>d</i>/∂<i>b</i> and ∂<i>d</i>/∂<i>c</i>, separated by commas.',{l:[-3,2,1]},'Holding the others fixed: ∂d/∂a = b = −3, ∂d/∂b = a = 2 and ∂d/∂c = 1.'],
['partial derivatives,finite differences','<i>d</i> = <i>a</i>·<i>b</i> + <i>c</i> with <i>a</i> = 2, <i>b</i> = −3 and <i>c</i> = 10. Nudge <i>a</i> up by <i>h</i> = 0.0001 and leave <i>b</i> and <i>c</i> alone. By how much does <i>d</i> change? Give the exact decimal with its sign.',{n:-0.0003,tol:1e-10},'d is linear in a with slope b = −3, so it changes by −3 × 0.0001 = −0.0003 exactly: d goes from 4 to 3.9997.'],
['gradient,partial derivatives','<i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>2</sup><i>y</i> + 3<i>y</i>. Give the gradient (∂<i>f</i>/∂<i>x</i>, ∂<i>f</i>/∂<i>y</i>) at (2, 1), separated by commas.',{l:[4,7]},'∂f/∂x = 2xy = 4 and ∂f/∂y = x<sup>2</sup> + 3 = 7.'],
['gradient','<i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>x</i>·<i>y</i>·<i>z</i> at (1, 2, 3). Nudging which single input by a small amount raises <i>f</i> the most? Answer x, y or z.',{w:['x']},'∂f/∂x = yz = 6, ∂f/∂y = xz = 3 and ∂f/∂z = xy = 2. The gradient\'s largest entry is x\'s.']],
g:[
['partial derivatives','Partial derivatives of a product plus a sum',()=>{const a=NZ(-6,6),b=NZ(-6,6),c=R(-9,9);
  return{q:`<i>d</i> = <i>a</i>·<i>b</i> + <i>c</i> with <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)} and <i>c</i> = ${F(c)}. Give ∂<i>d</i>/∂<i>a</i>, ∂<i>d</i>/∂<i>b</i> and ∂<i>d</i>/∂<i>c</i>, separated by commas.`,a:{l:[b,a,1]},
  ex:`∂d/∂a = b = ${F(b)}, ∂d/∂b = a = ${F(a)}, and ∂d/∂c = 1.`}}],
['gradient,partial derivatives','Gradient of a two-input polynomial',()=>{const p=NZ(-4,4),q=NZ(-3,3),r=NZ(-5,5),x=R(-3,3),y=R(-3,3);
  return{q:`<i>f</i>(<i>x</i>, <i>y</i>) = ${F(p)}<i>xy</i> ${q<0?'−':'+'} ${Math.abs(q)}<i>x</i><sup>2</sup> ${r<0?'−':'+'} ${Math.abs(r)}<i>y</i>. Give the gradient (∂<i>f</i>/∂<i>x</i>, ∂<i>f</i>/∂<i>y</i>) at (${F(x)}, ${F(y)}), separated by commas.`.replace(/ 1<i>/g,' <i>').replace(/^(.*?= )1<i>/,'$1<i>').replace(/= −1<i>/,'= −<i>'),a:{l:[p*y+2*q*x,p*x+r]},
  ex:`∂f/∂x = ${F(p)}y ${q<0?'−':'+'} ${Math.abs(2*q)}x = ${F(p*y+2*q*x)} and ∂f/∂y = ${F(p)}x ${r<0?'−':'+'} ${Math.abs(r)} = ${F(p*x+r)}.`}}]]},

{id:'3',t:'Backpropagation by hand: a simple expression',
q:[
['chain rule,backpropagation','L = (a·b + c)·f with a = 2, b = −3, c = 10 and f = −2. What is dL/da?',{n:6},'dL/d(ab + c) = f = −2, and d(ab)/da = b = −3, so dL/da = −2 × −3 = 6.','bpr-1f5usbk'],
['backpropagation','<i>L</i> = (<i>a</i>·<i>b</i> + <i>c</i>)·<i>f</i> with <i>a</i> = 2, <i>b</i> = −3, <i>c</i> = 10 and <i>f</i> = −2. What is d<i>L</i>/d<i>f</i>?',{n:4},'L = d·f with d = ab + c = 4, so dL/df = d = 4.'],
['backpropagation,computational graph','In a graph, an addition node <i>d</i> = <i>e</i> + <i>c</i> receives the gradient d<i>L</i>/d<i>d</i> = −2 from above. What gradient does it pass to each of its two inputs? Give one number.',{n:-2},'A + node has local derivative 1 to each input, so it routes the gradient it receives unchanged to both.'],
['backpropagation,computational graph','A multiplication node <i>c</i> = <i>a</i>·<i>b</i> with <i>a</i> = 5 and <i>b</i> = −2 receives the gradient d<i>L</i>/d<i>c</i> = 3. Give d<i>L</i>/d<i>a</i> and d<i>L</i>/d<i>b</i>, separated by commas.',{l:[-6,15]},'dL/da = 3 · b = −6 and dL/db = 3 · a = 15. A × node sends each input the incoming gradient times the other input.']],
g:[
['chain rule,backpropagation','Gradient through a product',()=>{let a=R(2,6),b=-R(1,5),c=R(1,9),f=-R(1,4);const n=x=>String(x).replace('-','−');return{q:`L = (a·b + c)·f with a = ${a}, b = ${n(b)}, c = ${c} and f = ${n(f)}. What is dL/db?`,a:f*a,ex:`dL/d(ab + c) = f = ${n(f)}, and d(ab)/db = a = ${a}, so dL/db = ${n(f*a)}.`}},'bpr-gcngmy4'],
['backpropagation,chain rule','Backprop through a sum times a value',()=>{const a=NZ(-6,6),b=NZ(-6,6),c=NZ(-5,5);
  return{q:`<i>L</i> = (<i>a</i> + <i>b</i>)·<i>c</i> with <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)} and <i>c</i> = ${F(c)}. Give d<i>L</i>/d<i>a</i>, d<i>L</i>/d<i>b</i> and d<i>L</i>/d<i>c</i>, separated by commas.`,a:{l:[c,c,a+b]},
  ex:`Let s = a + b = ${F(a+b)}. The × node sends c = ${F(c)} to s and s = ${F(a+b)} to c; the + node passes ${F(c)} on to both a and b.`}}]]},

{id:'4',t:'A single optimization step',
q:[
['optimization step,gradient','<i>L</i> = (<i>a</i>·<i>b</i> + <i>c</i>)·<i>f</i> with <i>a</i> = 2, <i>b</i> = −3, <i>c</i> = 10 and <i>f</i> = −2, so <i>L</i> = −8, and the gradients of <i>a</i>, <i>b</i>, <i>c</i>, <i>f</i> are 6, −4, −2, 4. Add 0.01 times its gradient to each of the four leaves and recompute. What is the new <i>L</i>? Give 4 decimal places.',{n:-7.286496,tol:1e-4,show:'−7.2865'},'a = 2.06, b = −3.04, c = 9.98, f = −1.96. Then ab = −6.2624, ab + c = 3.7176, and L = 3.7176 × −1.96 = −7.2865. Stepping along the gradient raised L.'],
['linear approximation,gradient','<i>L</i> = −8 and its leaves have gradients 6, −4, −2 and 4. Each leaf moves by 0.01 times its own gradient. To first order, using Δ<i>L</i> ≈ Σ (∂<i>L</i>/∂<i>x</i>)·Δ<i>x</i>, by how much does <i>L</i> rise?',{n:0.72},'ΔL ≈ 0.01 × (36 + 16 + 4 + 16) = 0.72. Recomputing gives −7.2865, a rise of 0.7135: the first-order estimate is close because the step is small.'],
['optimization step,gradient','To make a loss <i>L</i> smaller, should a parameter <i>p</i> with ∂<i>L</i>/∂<i>p</i> = −3 be nudged up or down? Answer up or down.',{w:['up']},'A negative gradient means L falls as p rises, so step against the gradient: up.'],
['optimization step','A parameter <i>p</i> = 0.8 has ∂<i>L</i>/∂<i>p</i> = 2.5. With step size 0.1, what is <i>p</i> after one step that lowers <i>L</i>?',{n:0.55},'p − 0.1 × 2.5 = 0.8 − 0.25 = 0.55.']],
g:[
['linear approximation,optimization step','Predicted change from a step against the gradient',()=>{const gs=[NZ(-5,5),NZ(-5,5),NZ(-5,5)],s=[0.01,0.02,0.05][R(0,2)],sq=gs.reduce((t,g)=>t+g*g,0),v=-s*sq;
  return{q:`A loss has gradients ${gs.map(F).join(', ')} with respect to its three parameters. Each parameter moves by −${s} times its own gradient. To first order, what is the change in the loss? Give it with its sign.`,a:{n:v,tol:1e-6,show:F(v)},
  ex:`ΔL ≈ Σ g·(−${s}g) = −${s} × (${gs.map(g=>g*g).join(' + ')}) = ${F(v)}. A step against the gradient lowers the loss, to first order.`}}],
['optimization step','One step on a squared distance',()=>{const t=R(-5,5);let w=R(-5,5);while(w===t)w=R(-5,5);const lr=[0.1,0.25,0.05][R(0,2)],g=2*(w-t),w1=w-lr*g;
  return{q:`<i>L</i>(<i>w</i>) = (<i>w</i> ${t<0?'+':'−'} ${Math.abs(t)})<sup>2</sup> and <i>w</i> = ${F(w)}. Take one step <i>w</i> ← <i>w</i> − ${lr} · d<i>L</i>/d<i>w</i>. What is the new <i>w</i>?`.replace('(<i>w</i> − 0)','<i>w</i>').replace('(<i>w</i> + 0)','<i>w</i>'),a:w1,
  ex:`dL/dw = 2(w − ${F(t)}) = ${F(g)}, so w becomes ${F(w)} − ${lr} × ${F(g)} = ${F(w1)}, closer to the minimum at ${F(t)}.`}}]]},

{id:'5',t:'Backpropagation by hand: a neuron',
q:[
['tanh,chain rule','Write the local derivative of tanh in terms of its output <i>o</i> (so <i>o</i> = tanh <i>n</i>, and you want d<i>o</i>/d<i>n</i>).',{e:'1-o^2',v:'o',d:[-0.9,0.9],show:'1 − <i>o</i><sup>2</sup>'},'d/dn tanh n = 1 − tanh<sup>2</sup> n = 1 − o<sup>2</sup>. Writing it with the output lets a node pass gradient back without recomputing anything.','bpr-3zazhg'],
['tanh,neurons','A neuron has inputs <i>x</i><sub>1</sub> = 2, <i>x</i><sub>2</sub> = 0, weights <i>w</i><sub>1</sub> = −3, <i>w</i><sub>2</sub> = 1 and bias <i>b</i> = 6.8814, so <i>n</i> = <i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + <i>b</i> = 0.8814 and <i>o</i> = tanh <i>n</i> ≈ 0.7071. What is d<i>o</i>/d<i>n</i>? Give 2 decimal places.',{n:0.5,tol:0.005},'do/dn = 1 − o<sup>2</sup> = 1 − 0.7071<sup>2</sup> ≈ 0.5. The bias was chosen so that o = √2/2 and the numbers come out clean.'],
['backpropagation,neurons','A neuron computes <i>o</i> = tanh(<i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + <i>b</i>) with <i>x</i><sub>1</sub> = 2, <i>x</i><sub>2</sub> = 0, <i>w</i><sub>1</sub> = −3, <i>w</i><sub>2</sub> = 1, and its output is <i>o</i> = √2/2, so 1 − <i>o</i><sup>2</sup> = 1/2. Give d<i>o</i>/d<i>w</i><sub>1</sub> and d<i>o</i>/d<i>x</i><sub>1</sub>, separated by commas.',{l:[1,-1.5]},'do/dn = 1/2 flows unchanged through the + nodes to x₁w₁. The × node then sends x₁ · 1/2 = 1 to w₁ and w₁ · 1/2 = −1.5 to x₁.'],
['backpropagation,neurons','A neuron computes <i>o</i> = tanh(<i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + <i>b</i>) with input <i>x</i><sub>2</sub> = 0 and weight <i>w</i><sub>2</sub> = 1, and 1 − <i>o</i><sup>2</sup> = 1/2. What is d<i>o</i>/d<i>w</i><sub>2</sub>?',{n:0},'do/dw₂ = x₂ · (1 − o<sup>2</sup>) = 0 · 1/2 = 0. A weight whose input is 0 gets no gradient: changing it cannot change the output.']],
g:[
['backpropagation,neurons','Weight gradient of a tanh neuron',()=>{const x1=NZ(-3,3),x2=NZ(-3,3),w1=NZ(-5,5)/10,w2=NZ(-5,5)/10,b=R(-5,5)/10,n=x1*w1+x2*w2+b,o=Math.tanh(n),v=x1*(1-o*o);
  return{q:`A neuron computes <i>o</i> = tanh(<i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + <i>b</i>) with <i>x</i><sub>1</sub> = ${F(x1)}, <i>x</i><sub>2</sub> = ${F(x2)}, <i>w</i><sub>1</sub> = ${F(w1)}, <i>w</i><sub>2</sub> = ${F(w2)} and <i>b</i> = ${F(b)}. Find d<i>o</i>/d<i>w</i><sub>1</sub>. Give 4 significant figures.`,a:{n:v,show:S4(v)},
  ex:`n = ${F(n)} and o = tanh n = ${S4(o)}. do/dn = 1 − o<sup>2</sup> = ${S4(1-o*o)}, and the × node x₁w₁ multiplies it by x₁ = ${F(x1)}: ${S4(v)}.`}}],
['tanh,chain rule','Gradient into the pre-activation',()=>{const o=[0.6,-0.6,0.8,-0.8,0.5,-0.5,0.9,0.2][R(0,7)],g=NZ(-6,6)/2,v=g*(1-o*o);
  return{q:`A tanh node outputs <i>o</i> = ${F(o)} and receives d<i>L</i>/d<i>o</i> = ${F(g)} from above. What is d<i>L</i>/d<i>n</i> for its input <i>n</i>?`,a:{n:v,tol:1e-6,show:F(v)},
  ex:`dL/dn = dL/do · (1 − o<sup>2</sup>) = ${F(g)} × ${F(1-o*o)} = ${F(v)}.`}}]]},

{id:'6',t:'Branching graphs and reverse mode',
q:[
['gradient accumulation,backpropagation','A value <i>x</i> feeds two later operations. During backprop, how are the gradients flowing back from the two uses combined? Answer sum, product, larger or last.',{w:['sum','the sum','add','added','summed','addition']},'The multivariable chain rule sums over paths. Overwriting instead of adding is the classic micrograd bug.','bpr-dgh81b'],
['reverse mode,automatic differentiation','A loss is one number computed from a million parameters. How many reverse-mode (backward) passes give its gradient with respect to every parameter?',{n:1},'One backward pass gives every parameter\'s gradient, for about the cost of the forward pass. Forward mode would need a pass per parameter: a million.','bpr-agp8c9'],
['gradient accumulation,chain rule','<i>f</i> = <i>x</i>·<i>y</i> + <i>x</i> with <i>x</i> = 3 and <i>y</i> = 4. What is d<i>f</i>/d<i>x</i>?',{n:5},'x is used twice: the path through x·y gives y = 4 and the path through + x gives 1. They add to 5.'],
['forward mode,automatic differentiation','A function has 3 inputs and 1000 outputs, and you want its full Jacobian. How many forward-mode passes does that take?',{n:3},'Forward mode carries the derivative with respect to one input per pass, so 3 passes. Reverse mode would need one per output: 1000.']],
g:[
['gradient accumulation,chain rule','A value used along two paths',()=>{const x=NZ(-4,4),a=NZ(-5,5),b=NZ(-4,4),v=b*(2*x+a);
  return{q:`<i>L</i> = (<i>x</i> ${a<0?'−':'+'} ${Math.abs(a)})·(${F(b)}·<i>x</i>) with <i>x</i> = ${F(x)}. Backpropagate along both paths: what is d<i>L</i>/d<i>x</i>?`,a:v,
  ex:`Let u = x ${a<0?'−':'+'} ${Math.abs(a)} = ${F(x+a)} and w = ${F(b)}x = ${F(b*x)}. The path through u gives w · 1 = ${F(b*x)}; the path through w gives u · (${F(b)}) = ${F(b*(x+a))}. Summed: ${F(v)}.`}}],
['gradient accumulation,backpropagation','A reused intermediate value',()=>{const a=NZ(-3,3),b=NZ(-3,3),c=R(-5,5),e=a*b,ge=2*e+c,v=ge*b;
  return{q:`<i>e</i> = <i>a</i>·<i>b</i> and <i>L</i> = <i>e</i>·<i>e</i> ${c<0?'−':'+'} ${Math.abs(c)}·<i>e</i>, with <i>a</i> = ${F(a)} and <i>b</i> = ${F(b)}. What is d<i>L</i>/d<i>a</i>?`,a:v,
  ex:`e = ${F(e)} is used three times. dL/de = e + e ${c<0?'−':'+'} ${Math.abs(c)} = ${F(ge)}, then the × node sends dL/da = ${F(ge)} · b = ${F(v)}.`}}]]});

const FIN={q:[
['finite differences,derivative','For <i>g</i>(<i>x</i>) = <i>x</i><sup>4</sup> − 2<i>x</i>, estimate <i>g</i>′(1) with the centred difference (<i>g</i>(1 + <i>h</i>) − <i>g</i>(1 − <i>h</i>))/(2<i>h</i>) and <i>h</i> = 0.1. Give the exact decimal.',{n:2.04,tol:1e-7},'g(1.1) = 1.4641 − 2.2 = −0.7359 and g(0.9) = 0.6561 − 1.8 = −1.1439, so the estimate is 0.408/0.2 = 2.04. The true g′(1) = 4 − 2 = 2; the error 0.04 is h<sup>2</sup> times g‴(1)/6 = 4.'],
['finite differences','For <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup>, which step <i>h</i> makes the forward difference (<i>f</i>(1 + <i>h</i>) − <i>f</i>(1))/<i>h</i> equal exactly 2.5?',{n:0.5},'((1 + h)<sup>2</sup> − 1)/h = 2 + h, so h = 0.5. The forward difference overshoots the slope 2 by h.'],
['partial derivatives,gradient','<i>f</i>(<i>a</i>, <i>b</i>, <i>c</i>) = <i>a</i>·<i>b</i>·<i>c</i> + <i>b</i>. At (1, −2, 3), give ∂<i>f</i>/∂<i>a</i>, ∂<i>f</i>/∂<i>b</i> and ∂<i>f</i>/∂<i>c</i>, separated by commas.',{l:[-6,4,-2]},'∂f/∂a = bc = −6, ∂f/∂b = ac + 1 = 4 and ∂f/∂c = ab = −2.'],
['gradient accumulation,backpropagation','<i>L</i> = (<i>a</i> + <i>b</i>)·(<i>b</i> + <i>c</i>) with <i>a</i> = 1, <i>b</i> = 2 and <i>c</i> = 3. What is d<i>L</i>/d<i>b</i>?',{n:8},'b feeds both factors. Through a + b the gradient is (b + c) = 5, through b + c it is (a + b) = 3, and they add to 8.'],
['neurons,backpropagation,tanh','A tanh neuron has weights (0.5, 0.5), bias 0 and input (1, −1). Give d<i>o</i>/d<i>w</i><sub>1</sub> and d<i>o</i>/d<i>x</i><sub>2</sub>, separated by commas.',{l:[1,0.5]},'n = 0.5 − 0.5 = 0, so o = 0 and 1 − o<sup>2</sup> = 1. Then do/dw₁ = x₁ = 1 and do/dx₂ = w₂ = 0.5.'],
['tanh,chain rule','Let <i>y</i> = tanh(2<i>x</i>). Write d<i>y</i>/d<i>x</i> in terms of <i>y</i>.',{e:'2(1-y^2)',v:'y',d:[-0.9,0.9],show:'2(1 − <i>y</i><sup>2</sup>)'},'The tanh node contributes 1 − y<sup>2</sup> and the inner 2x contributes 2.'],
['optimization step','<i>L</i>(<i>w</i>) = <i>w</i><sup>2</sup> − 4<i>w</i>. Starting from <i>w</i> = 0 with step size 0.25, take two steps that lower <i>L</i>. What is <i>w</i> then?',{n:1.5},'dL/dw = 2w − 4. Step 1: w = 0 − 0.25 × (−4) = 1. Step 2: w = 1 − 0.25 × (−2) = 1.5, on the way to the minimum at 2.'],
['linear approximation,gradient','A function has gradient (3, −1, 2) at a point. Its inputs move by (0.01, 0.02, −0.01). To first order, by how much does it change? Give it with its sign.',{n:-0.01,tol:1e-7},'Δf ≈ 3(0.01) − 1(0.02) + 2(−0.01) = 0.03 − 0.02 − 0.02 = −0.01.'],
['reverse mode,forward mode,automatic differentiation','A function maps 100 inputs to 2 outputs. Choosing the cheaper of forward and reverse mode, how many passes give its whole Jacobian?',{n:2},'Forward mode needs one pass per input (100), reverse mode one per output (2). Reverse mode wins, as it does for a loss with many parameters.'],
['tanh,neurons','A tanh neuron\'s output is <i>o</i> = 0.99. By what factor does its tanh shrink the gradient passing through it? Give the exact decimal.',{n:0.0199,tol:1e-7},'1 − o<sup>2</sup> = 1 − 0.9801 = 0.0199. A saturated neuron passes back only about 2% of its gradient, so its weights barely learn.'],
['gradient accumulation,chain rule','<i>e</i> = <i>a</i>·<i>b</i> feeds both <i>d</i> = <i>e</i> + <i>c</i> and <i>L</i> = <i>d</i>·<i>e</i>. With <i>a</i> = 1, <i>b</i> = 2 and <i>c</i> = 3, what is d<i>L</i>/d<i>a</i>?',{n:14},'e = 2 and d = 5. dL/de collects d = 5 directly and e = 2 through d, so 7. Then dL/da = 7 · b = 14.'],
['computational graph,backpropagation','A × node has inputs 4 and −0.5 and receives the gradient −2. What gradient goes to the input holding 4?',{n:1},'It gets the incoming gradient times the other input: −2 × −0.5 = 1.'],
['chain rule,backpropagation','<i>y</i> = 3<i>x</i> + 1, <i>z</i> = <i>y</i><sup>2</sup> and <i>L</i> = −<i>z</i>. At <i>x</i> = 1, what is d<i>L</i>/d<i>x</i>?',{n:-24},'y = 4. dL/dz = −1, dz/dy = 2y = 8 and dy/dx = 3, so dL/dx = −1 × 8 × 3 = −24.']],
g:[
['derivative','Where the slope of a cubic vanishes',()=>{const k=R(1,5),c=R(-9,9);
  return{q:`<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − ${3*k*k}<i>x</i> ${c<0?'−':'+'} ${Math.abs(c)}. At which <i>x</i> does nudging the input leave <i>f</i> unchanged to first order? Give the values separated by commas.`,a:{l:[-k,k],set:1},
  ex:`f′(x) = 3x<sup>2</sup> − ${3*k*k} = 0 at x = ±${k}.`}}],
['gradient','Gradient of a sum of pairwise products',()=>{const a=R(-5,5),b=R(-5,5),c=R(-5,5);
  return{q:`<i>f</i> = <i>a</i><i>b</i> + <i>b</i><i>c</i> + <i>c</i><i>a</i>. Give ∂<i>f</i>/∂<i>a</i>, ∂<i>f</i>/∂<i>b</i> and ∂<i>f</i>/∂<i>c</i> at <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)}, <i>c</i> = ${F(c)}, separated by commas.`,a:{l:[b+c,a+c,a+b]},
  ex:`Each input appears in two products: ∂f/∂a = b + c = ${F(b+c)}, ∂f/∂b = a + c = ${F(a+c)}, ∂f/∂c = a + b = ${F(a+b)}.`}}],
['backpropagation,chain rule','Backprop through a difference and a product',()=>{const a=NZ(-5,5),b=NZ(-5,5),c=R(-9,9),d=NZ(-4,4);
  return{q:`<i>L</i> = (<i>a</i>·<i>b</i> − <i>c</i>)·<i>d</i> with <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)}, <i>c</i> = ${F(c)} and <i>d</i> = ${F(d)}. Give d<i>L</i>/d<i>a</i> and d<i>L</i>/d<i>c</i>, separated by commas.`,a:{l:[d*b,-d]},
  ex:`dL/d(ab − c) = d = ${F(d)}. The subtraction sends ${F(-d)} to c and ${F(d)} to ab, and the × node sends ${F(d)} · b = ${F(d*b)} to a.`}}],
['tanh,chain rule','Squared error through a tanh unit',()=>{const w=NZ(-8,8)/10,x=NZ(-3,3),b=R(-5,5)/10,t=[1,-1][R(0,1)],o=Math.tanh(w*x+b),v=2*(o-t)*(1-o*o)*x;
  return{q:`<i>o</i> = tanh(<i>w</i><i>x</i> + <i>b</i>) and <i>L</i> = (<i>o</i> − <i>t</i>)<sup>2</sup>, with <i>w</i> = ${F(w)}, <i>x</i> = ${F(x)}, <i>b</i> = ${F(b)} and target <i>t</i> = ${F(t)}. Find d<i>L</i>/d<i>w</i>. Give 4 significant figures.`,a:{n:v,show:S4(v)},
  ex:`n = ${F(w*x+b)}, o = ${S4(o)}. dL/do = 2(o − t) = ${S4(2*(o-t))}, times 1 − o<sup>2</sup> = ${S4(1-o*o)}, times x = ${F(x)}: ${S4(v)}.`}}],
['optimization step,gradient','Raising a product by one gradient step',()=>{const a=NZ(-5,5),b=NZ(-5,5),s=[0.1,0.01,0.05][R(0,2)],a1=a+s*b,b1=b+s*a,v=a1*b1;
  return{q:`<i>L</i> = <i>a</i>·<i>b</i> with <i>a</i> = ${F(a)} and <i>b</i> = ${F(b)}. Move each of <i>a</i> and <i>b</i> by ${s} times its own gradient, then recompute. What is <i>L</i> now? Give 4 decimal places.`,a:{n:v,tol:1e-4,show:F(v)},
  ex:`∂L/∂a = b = ${F(b)} and ∂L/∂b = a = ${F(a)}. So a becomes ${F(a1)} and b becomes ${F(b1)}, and L = ${F(v)}, up from ${F(a*b)}.`}}],
['gradient accumulation','A square and a product of one input',()=>{const x=NZ(-5,5),y=NZ(-5,5),v=2*x*y+y;
  return{q:`<i>f</i> = <i>x</i>·<i>x</i>·<i>y</i> + <i>x</i>·<i>y</i> with <i>x</i> = ${F(x)} and <i>y</i> = ${F(y)}. Summing over every use of <i>x</i>, what is ∂<i>f</i>/∂<i>x</i>?`,a:v,
  ex:`x appears three times: twice in x·x·y, giving xy + xy = ${F(2*x*y)}, and once in x·y, giving y = ${F(y)}. Total ${F(v)}.`}}],
['tanh,chain rule,neurons','Two tanh units in a row',()=>{const w1=NZ(-9,9)/10,w2=NZ(-9,9)/10,x=NZ(-2,2),h=Math.tanh(w1*x),o=Math.tanh(w2*h),v=(1-o*o)*w2*(1-h*h)*x;
  return{q:`<i>h</i> = tanh(<i>w</i><sub>1</sub><i>x</i>) and <i>o</i> = tanh(<i>w</i><sub>2</sub><i>h</i>), with <i>w</i><sub>1</sub> = ${F(w1)}, <i>w</i><sub>2</sub> = ${F(w2)} and <i>x</i> = ${F(x)}. Find d<i>o</i>/d<i>w</i><sub>1</sub>. Give 4 significant figures.`,a:{n:v,show:S4(v)},
  ex:`h = ${S4(h)} and o = ${S4(o)}. do/dw₁ = (1 − o<sup>2</sup>) · w₂ · (1 − h<sup>2</sup>) · x = ${S4(1-o*o)} × ${F(w2)} × ${S4(1-h*h)} × ${F(x)} = ${S4(v)}.`}}]]};

course('bpr',{fresh:1,secs:SECS,fin:FIN});}
