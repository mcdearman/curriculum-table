// Micrograd: an autograd engine, by the parts of Karpathy's micrograd lecture (Neural Networks: Zero to Hero, lecture 1)
// that build the engine: the Value object, a backward function per operation, the whole-graph backward pass by topological
// sort, the bug when a node is used twice, more operations (breaking up tanh), and checking against a reference.
// The engine is written in Idyll, but no problem depends on Idyll syntax: they ask for values, gradients and counts.
// Every answer is typed; the final exam's problems appear in no quiz. Formats: see mod() in engine.js and answers.js.
{const SECS=[];
const F=x=>{const r=+(+x).toFixed(4);return String(r===0?0:r).replace('-','−')};
const S4=x=>{const r=+(+x).toPrecision(4);return String(r===0?0:r).replace('-','−')};
const NZ=(a,b)=>{let v=R(a,b);while(!v)v=R(a,b);return v};
SECS.push(
{id:'1',t:'The Value object and its graph',
q:[
['effects,autograd','In Idyll a micrograd value keeps its gradient in a <code>Ref Float</code>. Which effect does that put in the type of <code>add</code>? Give its name.',{w:['mut','the effect mut','mut effect','effect mut']},'Making, reading and writing a Ref is the effect Mut. The pure Add trait cannot carry it, which is why micrograd in Idyll writes add a b rather than a + b.','mgr-1nf3x5l'],
['value object,computational graph','You build <i>a</i> = 2, <i>b</i> = −3, <i>c</i> = 10, then <i>e</i> = <i>a</i>·<i>b</i>, <i>d</i> = <i>e</i> + <i>c</i>, <i>f</i> = −2 and <i>L</i> = <i>d</i>·<i>f</i>, each as a Value. How many Value nodes does the graph of <i>L</i> hold, leaves included?',{n:7},'a, b, c and f are leaves, and e, d and L are made by operations: 7 nodes.'],
['forward pass,value object','In that graph (<i>a</i> = 2, <i>b</i> = −3, <i>c</i> = 10, <i>e</i> = <i>a</i>·<i>b</i>, <i>d</i> = <i>e</i> + <i>c</i>, <i>f</i> = −2, <i>L</i> = <i>d</i>·<i>f</i>), what data does <i>L</i> hold?',{n:-8},'e = −6, d = 4 and L = 4 × −2 = −8. Each Value computes its data as soon as it is made: that is the forward pass.'],
['computational graph,value object','In the graph of <i>L</i> = (<i>a</i>·<i>b</i> + <i>c</i>)·<i>f</i>, how many nodes are leaves, made directly from numbers rather than from other Values?',{n:4},'a, b, c and f. Leaves have no parents and no local derivatives to store.'],
['value object','A freshly made Value, before any backward pass, holds what grad?',{n:0},'Gradients start at 0 and are added into. The backward pass sets the output\'s own grad to 1 before it starts.']],
g:[
['forward pass,value object','Forward pass through a small graph',()=>{const a=NZ(-5,5),b=NZ(-5,5),c=R(-9,9),f=NZ(-4,4),L=(a*b+c)*f;
  return{q:`Values <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)}, <i>c</i> = ${F(c)} and <i>f</i> = ${F(f)} build <i>e</i> = <i>a</i>·<i>b</i>, <i>d</i> = <i>e</i> + <i>c</i> and <i>L</i> = <i>d</i>·<i>f</i>. What data does <i>L</i> hold?`,a:L,
  ex:`e = ${F(a*b)}, d = ${F(a*b+c)}, L = ${F(a*b+c)} × ${F(f)} = ${F(L)}.`}}],
['computational graph','Counting the nodes of a weighted sum',()=>{const k=R(2,6);
  return{q:`You build <i>n</i> = <i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + … + <i>x</i><sub>${k}</sub><i>w</i><sub>${k}</sub> + <i>b</i> from Values, one product or one addition at a time. How many Value nodes does the graph hold, leaves included?`,a:4*k+1,
  ex:`Leaves: ${k} x's, ${k} w's and b, so ${2*k+1}. Products: ${k}. Adding ${k+1} terms takes ${k} additions. Total ${2*k+1} + ${k} + ${k} = ${4*k+1}.`}}]]},

{id:'2',t:'A backward function for each operation',
q:[
['local derivatives,chain rule','<i>c</i> = <i>a</i>·<i>b</i> with <i>a</i> = 3 and <i>b</i> = −4. What local derivative ∂<i>c</i>/∂<i>a</i> does the × node use for <i>a</i>?',{n:-4},'Each factor\'s local derivative is the other factor, at its forward-pass value: ∂c/∂a = b = −4.','mgr-dtssp6'],
['local derivatives,backward function','<i>c</i> = <i>a</i> + <i>b</i> has <i>c</i>.grad = 2.5. After <i>c</i>\'s backward step, what is <i>a</i>.grad, if it started at 0?',{n:2.5},'The local derivative of a sum is 1 to each input, so a.grad += 1 × 2.5.'],
['backward function,chain rule','<i>c</i> = <i>a</i>·<i>b</i> with <i>a</i> = 3, <i>b</i> = −4 and <i>c</i>.grad = 0.5. After <i>c</i>\'s backward step, give <i>a</i>.grad and <i>b</i>.grad, separated by commas. Both started at 0.',{l:[-2,1.5]},'a.grad += b × c.grad = −4 × 0.5 = −2, and b.grad += a × c.grad = 3 × 0.5 = 1.5.'],
['backward function,tanh','<i>o</i> = tanh(<i>n</i>) has data 0.6 and <i>o</i>.grad = 1. After <i>o</i>\'s backward step, what is <i>n</i>.grad, if it started at 0?',{n:0.64},'n.grad += (1 − o<sup>2</sup>) × o.grad = (1 − 0.36) × 1 = 0.64.'],
['backward function','<i>c</i> = <i>a</i>·<i>b</i> with <i>a</i> = 3 and <i>b</i> = 7. You call <i>c</i>\'s backward step while <i>c</i>.grad is still 0. What does <i>a</i>.grad become?',{n:0},'The step adds b × c.grad = 7 × 0 = 0. That is why the output\'s grad must be set to 1 first, and why each node must be complete before its step runs.']],
g:[
['backward function,chain rule','Backward step of a product node',()=>{const a=NZ(-6,6),b=NZ(-6,6),g=NZ(-6,6)/2;
  return{q:`<i>c</i> = <i>a</i>·<i>b</i> with <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)} and <i>c</i>.grad = ${F(g)}. After <i>c</i>\'s backward step, give <i>a</i>.grad and <i>b</i>.grad, separated by commas. Both started at 0.`,a:{l:[g*b,g*a]},
  ex:`a.grad += b × c.grad = ${F(b)} × ${F(g)} = ${F(g*b)}; b.grad += a × c.grad = ${F(a)} × ${F(g)} = ${F(g*a)}.`}}],
['backward function,tanh','Backward step of a tanh node',()=>{const o=[0.2,-0.2,0.5,-0.5,0.6,-0.6,0.8,-0.8,0.9][R(0,8)],g=NZ(-8,8)/4,v=g*(1-o*o);
  return{q:`<i>o</i> = tanh(<i>n</i>) has data ${F(o)} and <i>o</i>.grad = ${F(g)}. After <i>o</i>\'s backward step, what is <i>n</i>.grad, if it started at 0?`,a:{n:v,tol:1e-6,show:F(v)},
  ex:`n.grad += (1 − o<sup>2</sup>) × o.grad = ${F(1-o*o)} × ${F(g)} = ${F(v)}.`}}]]},

{id:'3',t:'Backward for a whole graph: topological sort',
q:[
['topological sort,backpropagation','In micrograd\'s backward pass, is each node\'s backward step run before or after the backward steps of every node that uses it? Answer before or after.',{w:['after']},'A node must collect gradient from every use before it passes its own on, so it runs after all of its users. Reversing a topological order guarantees that.','mgr-1cghqpi'],
['topological sort','A graph has the edges <i>a</i> → <i>e</i>, <i>b</i> → <i>e</i>, <i>e</i> → <i>d</i>, <i>c</i> → <i>d</i>, <i>d</i> → <i>L</i> and <i>f</i> → <i>L</i>, each from an input to the node it feeds. The backward pass visits the nodes in reverse topological order. Which node does it visit first?',{w:['l']},'In any topological order L comes last, because everything feeds into it. Reversed, it comes first.'],
['topological sort','In that graph (<i>a</i>, <i>b</i> → <i>e</i>; <i>e</i>, <i>c</i> → <i>d</i>; <i>d</i>, <i>f</i> → <i>L</i>), how many nodes must come before <i>d</i> in every topological order?',{n:4},'a, b and e feed d through e, and c feeds it directly: 4 nodes. f only has to come before L, so it may fall either side of d.'],
['backpropagation,topological sort','Before walking the reversed topological order, the backward pass sets one node\'s grad to 1. Which one? Answer input, leaf or output.',{w:['output','the output']},'dL/dL = 1. Every other gradient is built from it by the chain rule.'],
['backpropagation,chain rule','<i>L</i> = (<i>a</i>·<i>b</i> + <i>c</i>)·<i>f</i> with <i>a</i> = 2, <i>b</i> = −3, <i>c</i> = 10 and <i>f</i> = −2. After the full backward pass from <i>L</i>, give the grads of <i>a</i>, <i>b</i>, <i>c</i> and <i>f</i>, separated by commas.',{l:[6,-4,-2,4]},'L.grad = 1. d = ab + c = 4 gets f = −2 and f gets d = 4. The + passes −2 to c and to e = ab, which sends −2 × b = 6 to a and −2 × a = −4 to b.']],
g:[
['backpropagation,chain rule','Grads after a full backward pass',()=>{const a=NZ(-5,5),b=NZ(-5,5),c=R(-9,9),f=NZ(-4,4);
  return{q:`<i>L</i> = (<i>a</i>·<i>b</i> + <i>c</i>)·<i>f</i> with <i>a</i> = ${F(a)}, <i>b</i> = ${F(b)}, <i>c</i> = ${F(c)} and <i>f</i> = ${F(f)}. After the full backward pass from <i>L</i>, give the grads of <i>a</i>, <i>b</i>, <i>c</i> and <i>f</i>, separated by commas.`,a:{l:[f*b,f*a,f,a*b+c]},
  ex:`d = ab + c = ${F(a*b+c)}. f.grad = d = ${F(a*b+c)} and d.grad = f = ${F(f)}, which the + passes to c and to ab. Then a.grad = ${F(f)} × b = ${F(f*b)} and b.grad = ${F(f)} × a = ${F(f*a)}.`}}]]},

{id:'4',t:'A node used more than once',
q:[
['gradient accumulation,autograd','<i>b</i> = <i>a</i> + <i>a</i> with <i>a</i> = 3. If the + node\'s backward step wrote <i>a</i>.grad = … instead of <i>a</i>.grad += …, what would <i>a</i>.grad be after the backward pass? (The right value is 2.)',{n:1},'Both inputs are a, so the second write of 1 erases the first. With += the two uses add to 2.','mgr-1iahjpa'],
['gradient accumulation,training loop','A parameter\'s true gradient is 0.2 at each of three training steps, but you never reset the gradients to zero. What gradient does the third step\'s update use?',{n:0.6},'Each backward pass adds 0.2 to what is left, so by the third step it holds 0.2 + 0.2 + 0.2 = 0.6. Zero the gradients before every backward pass.','mgr-39w2js'],
['gradient accumulation,backpropagation','<i>d</i> = <i>a</i>·<i>b</i> and <i>e</i> = <i>a</i> + <i>b</i>, then <i>f</i> = <i>d</i>·<i>e</i>, with <i>a</i> = −2 and <i>b</i> = 3. After the backward pass from <i>f</i>, give <i>a</i>.grad and <i>b</i>.grad, separated by commas.',{l:[-3,-8]},'d = −6 and e = 1, so d.grad = e = 1 and e.grad = d = −6. a collects 1 × b = 3 from d and −6 from e: −3. b collects 1 × a = −2 and −6: −8.'],
['gradient accumulation,backpropagation','<i>b</i> = <i>a</i>·<i>a</i> with <i>a</i> = 5. After the backward pass, with gradients accumulated correctly, what is <i>a</i>.grad?',{n:10},'The × node adds a × 1 = 5 for each of its two inputs, both of which are a: 10, which is d(a<sup>2</sup>)/da = 2a.']],
g:[
['gradient accumulation,chain rule','A value used three times',()=>{let a=R(2,7),k=R(2,5);return{q:`b = a·a + ${k}·a with a = ${a}. What gradient should backward leave on a?`,a:2*a+k,ex:`a is used three times. a·a contributes 2a = ${2*a} and ${k}·a contributes ${k}, which sum to ${2*a+k}.`}},'mgr-gzxt8gs'],
['gradient accumulation,backpropagation','Two uses of two values',()=>{const a=NZ(-5,5),b=NZ(-5,5),d=a*b,e=a+b;
  return{q:`<i>d</i> = <i>a</i>·<i>b</i> and <i>e</i> = <i>a</i> + <i>b</i>, then <i>f</i> = <i>d</i>·<i>e</i>, with <i>a</i> = ${F(a)} and <i>b</i> = ${F(b)}. After the backward pass from <i>f</i>, give <i>a</i>.grad and <i>b</i>.grad, separated by commas.`,a:{l:[e*b+d,e*a+d]},
  ex:`d = ${F(d)} and e = ${F(e)}, so d.grad = e = ${F(e)} and e.grad = d = ${F(d)}. a.grad = ${F(e)} × ${F(b)} + (${F(d)}) = ${F(e*b+d)}; b.grad = ${F(e)} × ${F(a)} + (${F(d)}) = ${F(e*a+d)}.`}}]]},

{id:'5',t:'Breaking up tanh: more operations',
q:[
['exp,local derivatives','<i>o</i> = exp(<i>n</i>) has data 2 and <i>o</i>.grad = 3. After <i>o</i>\'s backward step, what is <i>n</i>.grad, if it started at 0?',{n:6},'The derivative of exp is exp itself, which is o\'s own data: n.grad += 2 × 3 = 6.'],
['power rule,local derivatives','<i>y</i> = <i>x</i><sup>3</sup> is made by a power node with <i>x</i> = 2. What local derivative d<i>y</i>/d<i>x</i> does the node use?',{n:12},'k·x<sup>k−1</sup> = 3 × 2<sup>2</sup> = 12.'],
['division,power rule','micrograd computes <i>a</i>/<i>b</i> as <i>a</i>·<i>b</i><sup>−1</sup>. With <i>a</i> = 6, <i>b</i> = 2 and the result\'s grad equal to 1, what is <i>b</i>.grad after the backward pass?',{n:-1.5},'c = b<sup>−1</sup> = 0.5. The × node sends a = 6 to c, and the power node multiplies by −b<sup>−2</sup> = −0.25: b.grad = −1.5, which is −a/b<sup>2</sup>.'],
['subtraction','micrograd computes <i>a</i> − <i>b</i> as <i>a</i> + (−1)·<i>b</i>. The result receives a grad of 2. Give <i>a</i>.grad and <i>b</i>.grad after the backward pass, separated by commas.',{l:[2,-2]},'The + passes 2 to a and to (−1)·b, and the × by −1 sends −2 to b.'],
['tanh,exp','Write tanh <i>x</i> using only exp, as micrograd does when it breaks tanh into smaller operations. Give an expression in <i>x</i>.',{e:'(exp(2x)-1)/(exp(2x)+1)',show:'(<i>e</i><sup>2<i>x</i></sup> − 1)/(<i>e</i><sup>2<i>x</i></sup> + 1)'},'tanh x = (e<sup>x</sup> − e<sup>−x</sup>)/(e<sup>x</sup> + e<sup>−x</sup>); multiplying top and bottom by e<sup>x</sup> gives (e<sup>2x</sup> − 1)/(e<sup>2x</sup> + 1). Built from exp, +, − and /, its backward pass gives the same gradient as one tanh node.']],
g:[
['power rule,local derivatives','Gradient through a power node',()=>{const k=R(2,4),x=NZ(-3,3),g=NZ(-4,4)/2,v=g*k*x**(k-1);
  return{q:`<i>y</i> = <i>x</i><sup>${k}</sup> with <i>x</i> = ${F(x)}, and <i>y</i>.grad = ${F(g)}. After the power node\'s backward step, what is <i>x</i>.grad, if it started at 0?`,a:v,
  ex:`x.grad += ${k}x${k>2?'<sup>'+(k-1)+'</sup>':''} × y.grad = ${k} × ${F(x**(k-1))} × ${F(g)} = ${F(v)}.`}}],
['division,power rule','Gradients of a quotient',()=>{const b=[2,4,5,-2,-4,-5,0.5][R(0,6)],a=NZ(-6,6);
  return{q:`<i>q</i> = <i>a</i>/<i>b</i> is computed as <i>a</i>·<i>b</i><sup>−1</sup>, with <i>a</i> = ${F(a)} and <i>b</i> = ${F(b)}, and <i>q</i>.grad = 1. After the backward pass, give <i>a</i>.grad and <i>b</i>.grad, separated by commas.`,a:{l:[1/b,-a/(b*b)]},
  ex:`a.grad = b<sup>−1</sup> = ${F(1/b)}. b<sup>−1</sup> gets a = ${F(a)}, and the power node multiplies by −b<sup>−2</sup> = ${F(-1/(b*b))}: b.grad = ${F(-a/(b*b))}.`}}]]},

{id:'6',t:'Checking gradients against a reference',
q:[
['gradient checking,finite differences','To check <i>a</i>.grad you nudge <i>a</i> up by <i>h</i> = 0.001 and see <i>L</i> go from −8 to −7.994. What gradient does that estimate?',{n:6},'(−7.994 − (−8))/0.001 = 0.006/0.001 = 6.'],
['gradient checking','Your engine says <i>x</i>.grad = 2 and a centred finite difference says 2.0003. What is the relative error |<i>a</i> − <i>b</i>|/max(|<i>a</i>|, |<i>b</i>|)? Give 2 significant figures.',{n:0.0003/2.0003,tol:1e-6,show:'0.00015'},'0.0003/2.0003 ≈ 0.00015, about 1.5e−4. With h around 1e−4 that is the size of the finite difference\'s own error, so the gradient passes.'],
['gradient checking,autograd','A model has <i>n</i> parameters. A forward-difference gradient check nudges each one in turn. How many evaluations of the loss does it need, counting the un-nudged one? Give an expression in <i>n</i>.',{e:'n+1',v:'n',d:[1,10]},'One at the original point and one per nudged parameter: n + 1. Backprop gets all n gradients for about one extra pass, which is why the check is only a test.'],
['gradient checking,finite differences','The centred difference (<i>f</i>(<i>x</i> + <i>h</i>) − <i>f</i>(<i>x</i> − <i>h</i>))/(2<i>h</i>) has an error that shrinks in proportion to which power of <i>h</i>? Give the exponent.',{n:2},'The h<sup>2</sup> terms of the two Taylor series cancel, leaving an error of about f‴(x)h<sup>2</sup>/6. The forward difference\'s error is of order h.'],
['autograd,gradient checking','In PyTorch, leaf tensors do not track gradients unless you ask them to. Which attribute must be set to True on them? Give its name.',{w:['requires_grad','requires grad','requiresgrad']},'requires_grad=True. Leaves made from data default to False, which saves work for inputs that need no gradient.']],
g:[
['gradient checking,finite differences','Finite-difference estimate from two losses',()=>{const g=NZ(-40,40)/4,h=[0.001,0.0001,0.01][R(0,2)],L0=R(-20,20)/2,L1=+(L0+g*h).toFixed(8);
  return{q:`To check <i>w</i>.grad you nudge <i>w</i> up by <i>h</i> = ${h}. The loss goes from ${F(L0)} to ${String(L1).replace('-','−')}. What gradient does that estimate?`,a:{n:g,tol:1e-6,show:F(g)},
  ex:`(${String(L1).replace('-','−')} − ${L0<0?'('+F(L0)+')':F(L0)})/${h} = ${F(g)}.`}}]]});

const FIN={q:[
['computational graph,subtraction','(<i>a</i> + <i>b</i>)·(<i>a</i> − <i>b</i>) is built from Values, with <i>a</i> − <i>b</i> made as <i>a</i> + (−1)·<i>b</i> and the constant −1 wrapped as a Value of its own. How many Value nodes does the graph hold, leaves and that constant included?',{n:7},'a, b, a + b, the constant −1, (−1)·b, a + (−1)·b and the product: 7.'],
['effects','A function only reads a Value\'s grad, which lives in a <code>Ref Float</code>, and builds nothing new. Does its type still carry the effect Mut? Answer yes or no.',{w:['yes']},'Reading a Ref is Mut, just as making or writing one is, because the value read can change.'],
['backward function,chain rule','<i>c</i> = <i>a</i> + <i>b</i>, then <i>d</i> = <i>c</i>·<i>k</i> with <i>k</i> = 0.5, and <i>d</i>.grad = 4. After both backward steps, what is <i>a</i>.grad?',{n:2},'The × node sends k × 4 = 2 to c, and the + node passes it on unchanged to a.'],
['topological sort','<i>c</i> = <i>a</i>·<i>b</i>, <i>d</i> = <i>c</i> + <i>a</i> and <i>e</i> = tanh <i>d</i>. Of <i>a</i> and <i>c</i>, which does the backward pass reach last? Answer a or c.',{w:['a']},'a feeds c, so a comes before c in every topological order, and after it in the reversed order the backward pass walks. a must wait for the gradient from c as well as from d.'],
['topological sort,backpropagation','You run every node\'s backward step in forward (topological) order instead of reversed. For <i>L</i> = (<i>a</i>·<i>b</i>)·<i>c</i> with <i>a</i> = 2, <i>b</i> = 3 and <i>c</i> = 4, all grads at 0 and <i>L</i>.grad set to 1 first, what is <i>a</i>.grad at the end?',{n:0},'The node a·b runs its step before L has given it any gradient, so it passes 0 to a. L\'s step comes later and fills in a·b\'s grad, but nothing runs a·b\'s step again.'],
['gradient accumulation,training loop','A training loop zeroes the gradients right after each update instead of right before each backward pass, and every grad starts at 0. Are the gradients each update uses still correct? Answer yes or no.',{w:['yes']},'Each backward pass still starts from zeros, since the first one starts from fresh Values and every later one follows a reset.'],
['gradient accumulation,backward function','With the bug that writes = instead of +=, <i>b</i> = <i>a</i>·<i>a</i> with <i>a</i> = 5: what is <i>a</i>.grad after the backward pass? (The right value is 10.)',{n:5},'The × node sets a.grad = 5 × 1 for its first input and again 5 × 1 for its second, both a. The second write replaces the first.'],
['gradient accumulation,training loop','<i>L</i> = <i>a</i>·<i>b</i> with <i>a</i> = 3 and <i>b</i> = 4. You run the backward pass from <i>L</i> twice without zeroing anything in between. What is <i>a</i>.grad?',{n:8},'Each pass sets L.grad = 1 and adds b × 1 = 4 into a.grad: 4 + 4 = 8.'],
['division,power rule','<i>q</i> = <i>a</i>/<i>b</i> computed as <i>a</i>·<i>b</i><sup>−1</sup>, with <i>a</i> = 3, <i>b</i> = −1.5 and <i>q</i>.grad = 1. Give <i>a</i>.grad and <i>b</i>.grad, separated by commas.',{l:[-2/3,-4/3],show:'−2/3, −4/3'},'a.grad = 1/b = −2/3. b.grad = −a/b<sup>2</sup> = −3/2.25 = −4/3.'],
['tanh,exp','tanh is broken up as <i>e</i> = exp(2<i>n</i>), then <i>o</i> = (<i>e</i> − 1)/(<i>e</i> + 1). With <i>n</i> = ½ ln 3, give <i>e</i> and <i>o</i>, separated by commas.',{l:[3,0.5]},'e = exp(ln 3) = 3, and o = (3 − 1)/(3 + 1) = 0.5, which is tanh(½ ln 3).'],
['subtraction,chain rule','<i>L</i> = (<i>a</i> − <i>b</i>)<sup>2</sup> with <i>a</i> = 5 and <i>b</i> = 2. Give <i>a</i>.grad and <i>b</i>.grad after the backward pass, separated by commas.',{l:[6,-6]},'The power node sends 2(a − b) = 6 to a − b. The + passes 6 to a, and the × by −1 sends −6 to b.'],
['gradient checking,finite differences','A gradient check uses the centred difference on <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> at <i>x</i> = 1 with <i>h</i> = 0.01. What does it give? Give the exact decimal.',{n:3.0001,tol:1e-8},'(1.01<sup>3</sup> − 0.99<sup>3</sup>)/0.02 = 3x<sup>2</sup> + h<sup>2</sup> = 3.0001, against the exact 3.'],
['autograd,gradient checking','A model has 10,000 parameters. A gradient check by centred differences nudges each parameter both ways. How many evaluations of the loss does it need?',{n:20000},'Two per parameter: 20,000. Backprop gets every gradient for about one forward and one backward pass.'],
['exp,gradient accumulation','<i>y</i> = exp(<i>x</i>)·exp(−<i>x</i>) is built from two exp nodes, with −<i>x</i> made as (−1)·<i>x</i> and <i>x</i> = 0.7. What is <i>x</i>.grad after the backward pass?',{n:0},'The path through exp(x) gives exp(−x)·exp(x) = 1, and the path through exp(−x) gives exp(x)·exp(−x)·(−1) = −1. They sum to 0, as they must, since y = 1 for every x.'],
['power rule,gradient accumulation','With <i>x</i> = −3, compare <i>y</i> = <i>x</i><sup>2</sup> made by one power node and <i>y</i> = <i>x</i>·<i>x</i> made by one × node. Give <i>x</i>.grad for each, separated by commas.',{l:[-6,-6]},'The power node uses 2x = −6. The × node adds x = −3 for each of its two inputs, both x, also −6.']],
g:[
['forward pass,value object','Forward value of a neuron\'s sum',()=>{const x1=NZ(-4,4),w1=NZ(-4,4),x2=NZ(-4,4),w2=NZ(-4,4),b=R(-6,6),n=x1*w1+x2*w2+b;
  return{q:`A neuron\'s graph holds the leaves <i>x</i><sub>1</sub> = ${F(x1)}, <i>w</i><sub>1</sub> = ${F(w1)}, <i>x</i><sub>2</sub> = ${F(x2)}, <i>w</i><sub>2</sub> = ${F(w2)} and <i>b</i> = ${F(b)}, and the node <i>n</i> = <i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + <i>b</i>. What data does <i>n</i> hold?`,a:n,
  ex:`${F(x1*w1)} + ${F(x2*w2)} + ${F(b)} = ${F(n)}.`}}],
['exp,backward function','Backward through exp and a weight',()=>{const k=R(2,5),w=NZ(-5,5);
  return{q:`<i>y</i> = exp(<i>x</i>)·<i>w</i> with <i>x</i> = ln ${k} and <i>w</i> = ${F(w)}, and <i>y</i>.grad = 1. After the backward pass, what is <i>x</i>.grad?`,a:k*w,
  ex:`The × node sends w = ${F(w)} to exp(x). exp(x) = ${k}, so its step multiplies by ${k}: x.grad = ${F(k*w)}.`}}],
['gradient accumulation','A sum times one of its terms',()=>{const a=NZ(-5,5),b=NZ(-5,5);
  return{q:`<i>f</i> = (<i>a</i> + <i>b</i>)·<i>a</i> with <i>a</i> = ${F(a)} and <i>b</i> = ${F(b)}. After the backward pass from <i>f</i>, give <i>a</i>.grad and <i>b</i>.grad, separated by commas.`,a:{l:[2*a+b,a]},
  ex:`The × node sends a = ${F(a)} to a + b and a + b = ${F(a+b)} to a. The + passes ${F(a)} on to a and to b. So a.grad = ${F(a+b)} + ${F(a)} = ${F(2*a+b)} and b.grad = ${F(a)}.`}}],
['power rule','Gradient of a reciprocal',()=>{const x=[2,4,5,-2,-4,0.5,-0.5][R(0,6)],g=NZ(-4,4),v=-g/(x*x);
  return{q:`<i>y</i> = <i>x</i><sup>−1</sup> is made by a power node with <i>x</i> = ${F(x)}, and <i>y</i>.grad = ${F(g)}. What is <i>x</i>.grad after the node\'s backward step?`,a:{n:v,tol:1e-6,show:F(v)},
  ex:`The local derivative is −x<sup>−2</sup> = ${F(-1/(x*x))}, so x.grad = ${F(-1/(x*x))} × ${F(g)} = ${F(v)}.`}}],
['tanh,backpropagation','One tanh node or many',()=>{const n=NZ(-15,15)/10,o=Math.tanh(n),v=1-o*o;
  return{q:`<i>o</i> = tanh <i>n</i> with <i>n</i> = ${F(n)} is built either as one tanh node or from exp, +, − and /. With <i>o</i>.grad = 1, what is <i>n</i>.grad in either case? Give 4 significant figures.`,a:{n:v,show:S4(v)},
  ex:`Both graphs compute the same function, so they give the same derivative: 1 − tanh<sup>2</sup> n = 1 − ${S4(o*o)} = ${S4(v)}.`}}],
['gradient checking','Which gradient fails the check',()=>{const bad=R(1,3),rows=[1,2,3].map(i=>{const a=NZ(-30,30)/10;const b=i===bad?+(a*(1+[0.05,-0.08,0.1,-0.2][R(0,3)])).toFixed(4):+(a*(1+[1e-5,-2e-5,3e-6][R(0,2)])).toFixed(6);return[a,b]});
  return{q:`A gradient check compares engine and numerical gradients for three parameters: ${rows.map((r,i)=>`(${i+1}) ${F(r[0])} against ${String(r[1]).replace('-','−')}`).join(', ')}. Which parameter has a relative error above 0.001? Give its number.`,a:bad,
  ex:`Relative errors |a − b|/max(|a|, |b|): ${rows.map((r,i)=>`(${i+1}) ${(Math.abs(r[0]-r[1])/Math.max(Math.abs(r[0]),Math.abs(r[1]))).toExponential(1)}`).join(', ')}. Only (${bad}) is above 1e−3.`}}],
['backpropagation,chain rule','Full backward pass of a neuron graph',()=>{const x1=NZ(-3,3),x2=NZ(-3,3),w1=NZ(-5,5)/10,w2=NZ(-5,5)/10,b=R(-5,5)/10,n=x1*w1+x2*w2+b,o=Math.tanh(n),g=1-o*o;
  return{q:`The graph <i>n</i> = <i>x</i><sub>1</sub><i>w</i><sub>1</sub> + <i>x</i><sub>2</sub><i>w</i><sub>2</sub> + <i>b</i>, <i>o</i> = tanh <i>n</i> has <i>x</i><sub>1</sub> = ${F(x1)}, <i>x</i><sub>2</sub> = ${F(x2)}, <i>w</i><sub>1</sub> = ${F(w1)}, <i>w</i><sub>2</sub> = ${F(w2)} and <i>b</i> = ${F(b)}. After the backward pass from <i>o</i>, give <i>w</i><sub>1</sub>.grad and <i>x</i><sub>2</sub>.grad, separated by commas, to 4 significant figures.`,a:{l:[x1*g,w2*g]},
  ex:`n = ${F(n)}, o = ${S4(o)} and n.grad = 1 − o<sup>2</sup> = ${S4(g)}. Then w₁.grad = x₁ × ${S4(g)} = ${S4(x1*g)} and x₂.grad = w₂ × ${S4(g)} = ${S4(w2*g)}.`}}]]};

course('mgr',{fresh:1,secs:SECS,fin:FIN});}
