// Backprop by hand through a network, by the chapters of Karpathy's lecture "Building makemore Part 4: Becoming a Backprop Ninja".
// Each chapter has a quiz of typed problems (gradients, shapes, counts); the final exam's problems appear in no quiz.
// The model is the lecture's: embedding C, a linear layer W1, b1, batchnorm (gain, bias), tanh, a linear layer W2, b2, cross entropy.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−'),sf=(x,d=4)=>M(+(+x).toPrecision(d)),pick=a=>a[R(0,a.length-1)];
const D=v=>{if(Math.abs(v)<1e-12)v=0;return{n:v,tol:Math.abs(v)*2e-3+1e-12,show:sf(v)}};
const mat=A=>'['+A.map(r=>'['+r.map(M).join(', ')+']').join(', ')+']';
const sum=a=>a.reduce((s,x)=>s+x,0);
SECS.push(
{id:'1',t:'Why you should care: backprop is a leaky abstraction',
q:[
['dead neurons,leaky abstractions','A ReLU neuron\'s preactivation is negative for every one of the 32 examples in a batch, and ∂L/∂h averages 0.4 over the batch. What gradient reaches its incoming weights?',{n:0},'ReLU\'s local derivative is 0 wherever its input is negative, so nothing flows back: the neuron is dead, and gradient descent cannot revive it.'],
['loss clipping,gradient clipping','To tame outliers, someone clips the loss itself: <i>L</i> = min(<i>e</i><sup>2</sup>, 1), where <i>e</i> is the prediction error. For an example with <i>e</i> = 3, what is d<i>L</i>/d<i>e</i>?',{n:0},'Beyond |e| = 1 the clipped loss is flat at 1, so the outliers get no gradient at all. What was wanted was to clip the gradient, which is what the Huber loss does.'],
['loss scaling,leaky abstractions','A loss is written as the sum over a batch of 32 examples instead of the mean. By what factor are all of its gradients larger?',{n:32},'The sum is 32 times the mean, and differentiation is linear, so every gradient is 32 times larger: in effect a 32 times larger learning rate.']],
g:[
['saturated tanh,vanishing and exploding gradients','Gradient through a saturated tanh',()=>{const h=pick([0.5,0.8,0.9,0.95,0.99,0.999])*pick([1,-1]),a=1-h*h;
  return{q:`A tanh unit\'s output is <i>h</i> = ${M(h)}. What fraction of the gradient ∂<i>L</i>/∂<i>h</i> reaches its input <i>a</i>, that is, what is d<i>h</i>/d<i>a</i>? Give 4 significant figures.`,a:D(a),
  ex:`dh/da = 1 − h² = 1 − ${sf(h*h,6)} = ${sf(a)}. Near ±1 tanh is flat and the gradient all but vanishes.`}}],
['vanishing and exploding gradients','Gradient through a chain of sigmoids',()=>{const k=R(3,10),a=0.25**k;
  return{q:`The derivative σ′(<i>x</i>) = σ(<i>x</i>)(1 − σ(<i>x</i>)) of the sigmoid is at most 1/4. A gradient passes back through ${k} sigmoid units in a chain, ignoring the weights between them. At most, by what factor has it been multiplied? Give 4 significant figures (or an exact expression).`,a:D(a),
  ex:`Each unit multiplies by at most 0.25, so the factor is at most 0.25<sup>${k}</sup> = ${sf(a)}. This is the vanishing gradient.`}}],
['gradient clipping','Clipping a gradient by its norm',()=>{const T=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),s=R(1,3),g1=T[0]*s*pick([1,-1]),g2=T[1]*s*pick([1,-1]),nm=T[2]*s,c=R(1,4),a=g1*c/nm;
  return{q:`A gradient (${M(g1)}, ${M(g2)}) is clipped to a maximum norm of ${c}: if its length is over ${c}, it is scaled down to length ${c}, keeping its direction. What is its first component after clipping? Give 4 significant figures.`,a:D(a),
  ex:`Its length is √(${g1*g1} + ${g2*g2}) = ${nm}, over ${c}, so it is multiplied by ${c}/${nm}: ${M(g1)} × ${c}/${nm} = ${sf(a)}.`}}]]},

{id:'2',t:'Starter code',
q:[
['gradient check,autograd','Your hand-written gradient for W matches autograd\'s with a maximum difference of 1e−3. Correct formulas in float32 agree to about 1e−7 or better. Is the gap more likely a bug or rounding? Answer bug or rounding.',{w:['bug','a bug','a real bug']},'Exact formulas agree to float precision. A gap of 1e−3 usually means a missing term, often a forgotten sum over a broadcast dimension.','bpn-mamk56'],
['initialisation,gradient check','A hand-written gradient formula is wrong only in a term that is multiplied by b2. If b2 were initialised to exactly 0, by how much would a gradient check show your result differing from autograd\'s?',{n:0},'Times zero the wrong term vanishes and the bug is invisible. That is why the starter code initialises biases and batchnorm parameters to small random numbers instead of 0 and 1.']],
g:[
['parameter count','Parameters of the starter network',()=>{const e=R(5,15),h=pick([32,64,100,128,200]),b=R(3,8),a=27*e+b*e*h+h+h*27+27+2*h;
  return{q:`A character model has a vocabulary of 27, an embedding table of dimension ${e}, a context of ${b} characters, a hidden linear layer of ${h} units with a bias, a batchnorm gain and bias on those ${h} units, and an output linear layer to 27 logits with a bias. How many parameters does it have?`,a,
  ex:`C: 27 × ${e} = ${27*e}. W1: ${b*e} × ${h} = ${b*e*h}, b1: ${h}. Gain and bias: ${2*h}. W2: ${h} × 27 = ${27*h}, b2: 27. Total ${a}.`}}],
['tensor shapes','Shape of the embedded batch',()=>{const B=pick([16,32,64]),b=R(3,8),e=R(2,12),cat=R(0,1);
  return{q:`emb = C[Xb], where Xb holds ${B} examples of ${b} character indices, shape (${B}, ${b}), and C has shape (27, ${e}). ${cat?'embcat views emb with one row per example. What is the shape of embcat?':'What is the shape of emb?'} Give the sizes separated by commas.`,a:{l:cat?[B,b*e]:[B,b,e]},
  ex:cat?`emb is (${B}, ${b}, ${e}); laying each example's ${b} embeddings side by side gives (${B}, ${b*e}).`:`Indexing replaces each of the ${B} × ${b} indices with its row of ${e} numbers: (${B}, ${b}, ${e}).`}}],
['initialisation,cross entropy','Loss of a uniform guess',()=>{const V=pick([27,50,65,100,256,1000]),a=Math.log(V);
  return{q:`At initialisation every logit is 0, and the vocabulary has ${V} tokens. What is the cross-entropy loss? Give 4 significant figures.`,a:D(a),
  ex:`All logits equal means every token gets probability 1/${V}, so the loss is −ln(1/${V}) = ln ${V} ≈ ${sf(a)}. A much higher starting loss means the model is confidently wrong.`}}],
['gradient check','Tolerance of allclose',()=>{const b=pick([0.001,0.5,2,10,100,1000]),a=1e-8+1e-5*b;
  return{q:`allclose(<i>a</i>, <i>b</i>) passes when |<i>a</i> − <i>b</i>| ≤ atol + rtol·|<i>b</i>|. With rtol = 1e−5 and atol = 1e−8, what is the largest |<i>a</i> − <i>b</i>| that passes for <i>b</i> = ${b}? Give 4 significant figures.`,a:D(a),
  ex:`1e−8 + 1e−5 × ${b} = ${sf(a)}. The relative part dominates for all but tiny values.`}}]]},

{id:'3',t:'Exercise 1: backpropagating the atomic compute graph',
q:[
['broadcasting,backpropagation','A bias <i>b</i> of shape (27) was added to every row of a (32, 27) tensor <i>Y</i>. Every entry of ∂<i>L</i>/∂<i>Y</i> is 0.25. What is each entry of ∂<i>L</i>/∂<i>b</i>?',{n:8},'b was used 32 times, once per row, and the uses add up: 32 × 0.25 = 8. Broadcasting forwards is summing backwards.','bpn-tx65sa'],
['matrix gradients,tensor shapes','For <i>Y</i> = <i>XW</i> with <i>X</i> of shape (32, 64) and <i>W</i> of shape (64, 27), what is the shape of ∂<i>L</i>/∂<i>W</i>? Give the sizes separated by commas.',{l:[64,27]},'A gradient has the shape of its tensor. Xᵀ (64, 32) times dY (32, 27) is the product that gives (64, 27), so dW = Xᵀ · dY.','bpn-136lual'],
['tanh backward,chain rule','<i>h</i> = tanh(<i>a</i>). At one element <i>h</i> = 0.6 and ∂<i>L</i>/∂<i>h</i> = 2. What is ∂<i>L</i>/∂<i>a</i> there?',{n:1.28},'The local derivative written with the output: 1 − h² = 0.64, multiplied elementwise by 2.','bpn-13nxm2j'],
['softmax steps','norm_logits = logits − logit_maxes, where logit_maxes holds each row\'s maximum. Shifting a row does not change its softmax. So, up to float rounding, what should ∂loss/∂logit_maxes be?',{n:0},'The loss does not depend on the shift, so its gradient is zero. Computing it and seeing about 1e−9 is a check on the steps before it.']],
g:[
['loss indexing','Gradient of the indexed mean',()=>{const n=pick([8,16,32,64,128]);
  return{q:`loss = −(1/<i>n</i>) Σ<sub><i>i</i></sub> logprobs[<i>i</i>, Yb[<i>i</i>]] over a batch of <i>n</i> = ${n}. What is ∂loss/∂logprobs at a target position (<i>i</i>, Yb[<i>i</i>])?`,a:{n:-1/n,show:`−1/${n}`},
  ex:`Each target entry appears once in the mean with weight −1/${n}. Every other entry of logprobs does not appear, so its gradient is 0.`}}],
['softmax steps,chain rule','Gradient through the log',()=>{const p=pick([0.1,0.2,0.25,0.4,0.5,0.8]),n=pick([4,8,16,32]),a=-1/(n*p);
  return{q:`logprobs = log(probs). At a target position probs = ${p} and ∂loss/∂logprobs = −1/${n}. What is ∂loss/∂probs there? Give 4 significant figures.`,a:D(a),
  ex:`d log p/dp = 1/p, so ∂loss/∂probs = (1/${p}) × (−1/${n}) = ${sf(a)}. Low probabilities on the right answer get large gradients.`}}],
['matrix gradients','An entry of a matrix gradient',()=>{const r=()=>R(-3,3),X=[[r(),r(),r()],[r(),r(),r()]],W=[[r(),r()],[r(),r()],[r(),r()]],G=[[r(),r()],[r(),r()]],w=R(0,1);
  if(w){const i=R(0,2),j=R(0,1),a=X[0][i]*G[0][j]+X[1][i]*G[1][j];
    return{q:`<i>Y</i> = <i>XW</i> with <i>X</i> = ${mat(X)} (2 × 3) and <i>W</i> of shape 3 × 2. The upstream gradient is ∂<i>L</i>/∂<i>Y</i> = ${mat(G)}. What is the entry of ∂<i>L</i>/∂<i>W</i> in row ${i+1}, column ${j+1}?`,a,
    ex:`dW = Xᵀ · dY, so entry (${i+1}, ${j+1}) is column ${i+1} of X dotted with column ${j+1} of dY: ${M(X[0][i])}·${M(G[0][j])} + ${M(X[1][i])}·${M(G[1][j])} = ${M(a)}.`}}
  const i=R(0,1),j=R(0,2),a=G[i][0]*W[j][0]+G[i][1]*W[j][1];
  return{q:`<i>Y</i> = <i>XW</i> with <i>X</i> of shape 2 × 3 and <i>W</i> = ${mat(W)} (3 × 2). The upstream gradient is ∂<i>L</i>/∂<i>Y</i> = ${mat(G)}. What is the entry of ∂<i>L</i>/∂<i>X</i> in row ${i+1}, column ${j+1}?`,a,
  ex:`dX = dY · Wᵀ, so entry (${i+1}, ${j+1}) is row ${i+1} of dY dotted with row ${j+1} of W: ${M(G[i][0])}·${M(W[j][0])} + ${M(G[i][1])}·${M(W[j][1])} = ${M(a)}.`}}],
['embedding gradients,gradient accumulation','Gradient of an embedding row',()=>{const X=[[R(0,4),R(0,4),R(0,4)],[R(0,4),R(0,4),R(0,4)]],k=pick(X.flat()),c=X.flat().filter(x=>x===k).length,g=pick([0.5,1,1.5,2,-1,-0.5]),e=R(2,10);
  return{q:`emb = C[Xb] with Xb = ${mat(X)} (2 examples of 3 characters) and C of shape (27, ${e}). Every entry of ∂loss/∂emb is ${M(g)}. What is each entry of ∂loss/∂C in row ${k}?`,a:c*g,
  ex:`Row ${k} of C was copied into emb ${c} time${c>1?'s':''}, and each copy sends its gradient back to the same row, where they add: ${c} × ${M(g)} = ${M(c*g)}.`}}],
['softmax steps,chain rule','Gradient of a reciprocal',()=>{const s=pick([2,4,5,8,10]),d=pick([0.5,1,2,-1,-0.4,3]),a=-d/(s*s);
  return{q:`counts_sum_inv = counts_sum<sup>−1</sup>. In one row counts_sum = ${s} and ∂loss/∂counts_sum_inv = ${M(d)}. What is ∂loss/∂counts_sum? Give 4 significant figures.`,a:D(a),
  ex:`d(1/s)/ds = −1/s², so ∂loss/∂counts_sum = −1/${s*s} × ${M(d)} = ${sf(a)}.`}}],
['broadcasting,batchnorm steps','Gradient of a broadcast factor',()=>{const r=()=>R(-3,3),x=[r(),r(),r()],g=[r(),r(),r()],a=x[0]*g[0]+x[1]*g[1]+x[2]*g[2];
  return{q:`bnraw = bndiff · bnvar_inv, where bndiff has one row per example and bnvar_inv, of shape (1, 64), is broadcast down the rows. In one column, over a batch of 3, bndiff = (${x.map(M).join(', ')}) and ∂loss/∂bnraw = (${g.map(M).join(', ')}). What is ∂loss/∂bnvar_inv for that column?`,a,
  ex:`bnvar_inv multiplied every row, so its gradient is the sum over rows of bndiff × ∂loss/∂bnraw: ${x.map((v,i)=>M(v)+'·'+M(g[i])).join(' + ')} = ${M(a)}.`}}]]},

{id:'4',t:'Brief digression: Bessel\'s correction in batchnorm',
q:[
['bessel correction','The lecture\'s bnvar, like torch.var by default, divides the sum of squared deviations over a batch of <i>n</i> by what? Give an expression in <i>n</i>.',{e:'n-1',v:'n',d:[2,50],show:'<i>n</i> − 1'},'Dividing by n − 1 (Bessel\'s correction) makes the estimate unbiased. Batchnorm\'s paper normalises with ÷n in training but keeps an unbiased running variance, a train-test mismatch the lecture avoids by using n − 1 throughout.'],
['batchnorm steps,broadcasting','bnmeani is the mean of one column of hprebn over a batch of 32, and ∂loss/∂bnmeani = 0.64 for that column. What does this path add to ∂loss/∂hprebn for each example in the column?',{n:0.02},'The mean is (1/32) Σ x<sub>i</sub>, so each x<sub>i</sub> gets 1/32 of the gradient: 0.64/32 = 0.02. A sum backwards is a broadcast.']],
g:[
['bessel correction,variance','Unbiased variance',()=>{const n=R(3,5),x=Array.from({length:n},()=>R(0,9));if(new Set(x).size===1)x[0]=(x[0]+3)%10;const m=sum(x)/n,ss=sum(x.map(v=>(v-m)**2)),a=ss/(n-1);
  return{q:`A batch of ${n} values: ${x.join(', ')}. What is their unbiased variance (dividing by <i>n</i> − 1)? Give 4 significant figures.`,a:D(a),
  ex:`The mean is ${sf(m)}. The squared deviations sum to ${sf(ss)}, and ${sf(ss)}/${n-1} = ${sf(a)}.`}}],
['bessel correction','Expected biased variance',()=>{const n=pick([2,3,4,5,8,10]),s=pick([1,2,4,9]),a=s*(n-1)/n;
  return{q:`Batches of ${n} values are drawn from a distribution with variance ${s}. On average, what does the biased variance (dividing by <i>n</i>) of a batch come to? Give 4 significant figures.`,a:D(a),
  ex:`The biased estimate averages (n − 1)/n of the true variance: ${s} × ${n-1}/${n} = ${sf(a)}. That shortfall is what Bessel's correction removes.`}}],
['batchnorm steps,bessel correction','Gradient of a batch variance',()=>{const n=pick([8,16,32,64]),d=pick([0.5,1,2,-0.3,3]),a=d/(n-1);
  return{q:`bnvar = 1/(<i>n</i> − 1) Σ<sub><i>i</i></sub> bndiff2<sub><i>i</i></sub> over a batch of <i>n</i> = ${n}. For one column ∂loss/∂bnvar = ${M(d)}. What is ∂loss/∂bndiff2 at each element of that column? Give 4 significant figures.`,a:D(a),
  ex:`Each element enters the sum with weight 1/${n-1}: ${M(d)}/${n-1} = ${sf(a)}, the same for every example.`}}],
['batchnorm steps,chain rule','Gradient through the inverse square root',()=>{const v=pick([0.25,1,4,16,0.04,2.25]),d=pick([1,2,-1,0.5]),a=-0.5*v**-1.5*d;
  return{q:`bnvar_inv = (bnvar + ε)<sup>−1/2</sup>; take ε = 0. For one column bnvar = ${v} and ∂loss/∂bnvar_inv = ${M(d)}. What is ∂loss/∂bnvar? Give 4 significant figures.`,a:D(a),
  ex:`d v<sup>−1/2</sup>/dv = −½ v<sup>−3/2</sup> = −½ × ${v}<sup>−3/2</sup> = ${sf(-0.5*v**-1.5)}. Times ${M(d)}: ${sf(a)}.`}}]]},

{id:'5',t:'Exercise 2: the cross-entropy backward pass',
q:[
['cross entropy,softmax','Mean cross entropy over a batch of 4. For example 1 the softmax gives probability 0.7 to its correct class. What is ∂loss/∂logit for that example\'s correct class?',{n:-0.075},'(softmax − one_hot)/batch size: (0.7 − 1)/4 = −0.075. The correct class is pulled up and the rest pushed down.','bpn-12u7vxj'],
['cross entropy,softmax','For any one example, what do the entries of its row of ∂loss/∂logits add up to?',{n:0},'The probabilities sum to 1 and the one-hot sums to 1, so softmax − one_hot sums to 0: the pull up on the correct class balances the push down on the rest.']],
g:[
['cross entropy,softmax','Gradient of one logit',()=>{const z=[R(0,3),R(0,3),R(0,3)],e=z.map(x=>Math.exp(x)),s=e[0]+e[1]+e[2],p=e.map(x=>x/s),t=R(0,2),k=R(0,2),a=p[k]-(k===t?1:0);return{q:`Logits (${z.join(', ')}), the correct class is number ${t+1}, and the batch has one example. What is the gradient of the cross-entropy loss with respect to logit ${k+1}? Give 3 decimals.`,a,tol:.002,ex:`Softmax gives (${p.map(x=>x.toFixed(3)).join(', ')}). The gradient is p<sub>${k+1}</sub>${k===t?' − 1':''} = ${a.toFixed(3)}.`}}],
['cross entropy,softmax','Gradient on a wrong class',()=>{const n=pick([4,8,16,32]),p=pick([0.05,0.1,0.2,0.3,0.6]),a=p/n;
  return{q:`Mean cross entropy over a batch of ${n}. In one example a wrong class gets probability ${p}. What is ∂loss/∂logit for that class? Give 4 significant figures.`,a:D(a),
  ex:`A wrong class has no 1 subtracted: ${p}/${n} = ${sf(a)}.`}}],
['cross entropy','Cross entropy of one example',()=>{const z=[R(0,3),R(0,3),R(0,3)],t=R(0,2),s=sum(z.map(Math.exp)),a=Math.log(s)-z[t];
  return{q:`An example has logits (${z.join(', ')}) and its correct class is number ${t+1}. What is its cross-entropy loss, −log softmax(logits)<sub>${t+1}</sub>? Give 4 significant figures.`,a:D(a),
  ex:`log Σ e<sup>z</sup> − z<sub>${t+1}</sub> = ln(${sf(s)}) − ${z[t]} = ${sf(a)}.`}}],
['cross entropy,softmax','Total push and pull in a row',()=>{const n=pick([1,2,4,8,32]),p=pick([0.1,0.25,0.4,0.6,0.9]),a=2*(1-p)/n;
  return{q:`Mean cross entropy over a batch of ${n}. In one example the correct class gets probability ${p}. What is the sum of the absolute values of that example's row of ∂loss/∂logits? Give 4 significant figures.`,a:D(a),
  ex:`The correct class gets (${p} − 1)/${n}, and the wrong classes together get (1 − ${p})/${n}. In absolute value that is 2(1 − ${p})/${n} = ${sf(a)}.`}}],
['cross entropy,initialisation','Gradient at initialisation',()=>{const V=pick([27,65,100]),n=pick([8,32,64]),a=(1/V-1)/n;
  return{q:`At initialisation every logit is 0. The vocabulary has ${V} tokens and the batch has ${n} examples, with the mean loss. What is ∂loss/∂logit at an example's correct class? Give 4 significant figures.`,a:D(a),
  ex:`Each probability is 1/${V}, so the gradient is (1/${V} − 1)/${n} = ${sf(a)}.`}}]]},

{id:'6',t:'Exercise 3: the batchnorm backward pass',
q:[
['batchnorm backward','In one column of a batchnorm layer, ∂<i>L</i>/∂<i>y</i> is the same constant for every example in the batch. What is ∂<i>L</i>/∂<i>x</i> for the inputs of that column?',{n:0},'Adding a constant to every output can be undone by β, and the normalisation removes any shift of the inputs, so the inputs feel nothing: the n·dy and Σ dy terms cancel and Σ dy·x̂ = c Σ x̂ = 0.'],
['batchnorm backward','What do the gradients ∂<i>L</i>/∂<i>x<sub>i</sub></i> of one batchnorm column add up to, over the batch?',{n:0},'Summing the formula over i: nΣdy − nΣdy − n/(n − 1) · Σx̂ · Σ(dy·x̂), and Σx̂ = 0. Moving every input up together changes nothing after normalising.']],
g:[
['batchnorm backward','Gradient of the batchnorm shift',()=>{const g=[R(-9,9),R(-9,9),R(-9,9),R(-9,9)].map(x=>x/10),a=sum(g);
  return{q:`<i>y</i> = γ x̂ + β, applied to a batch of 4. In one column ∂<i>L</i>/∂<i>y</i> = (${g.map(M).join(', ')}). What is ∂<i>L</i>/∂β for that column?`,a:{n:a,tol:1e-6,show:sf(a)},
  ex:`β was added to every example, so its gradient is the sum: ${sf(a)}.`}}],
['batchnorm backward','Gradient of the batchnorm gain',()=>{const x=[R(-15,15),R(-15,15),R(-15,15)].map(v=>v/10),g=[R(-5,5),R(-5,5),R(-5,5)],a=x[0]*g[0]+x[1]*g[1]+x[2]*g[2];
  return{q:`<i>y</i> = γ x̂ + β, applied to a batch of 3. In one column x̂ = (${x.map(M).join(', ')}) and ∂<i>L</i>/∂<i>y</i> = (${g.map(M).join(', ')}). What is ∂<i>L</i>/∂γ for that column?`,a:{n:a,tol:1e-6,show:sf(a)},
  ex:`γ multiplied each x̂, so its gradient is Σ x̂ · ∂L/∂y = ${x.map((v,i)=>M(v)+'·'+M(g[i])).join(' + ')} = ${sf(a)}.`}}],
['batchnorm backward,bessel correction','Sum of squared normalised values',()=>{const n=pick([4,8,16,32,64]);
  return{q:`x̂ is batchnorm's normalised input, computed with the unbiased variance (dividing by <i>n</i> − 1) and ε = 0. Over a batch of ${n}, what is Σ x̂<sup>2</sup> in one column?`,a:n-1,
  ex:`x̂ = (x − mean)/σ with σ² = Σ(x − mean)²/(n − 1), so Σx̂² = Σ(x − mean)²/σ² = n − 1 = ${n-1}. The derivation of the one-line formula uses this.`}}],
['batchnorm backward','Batchnorm backward for one input',()=>{let x;do{x=[R(-4,4),R(-4,4),R(-4,4)]}while(new Set(x).size<2);const n=3,G=pick([0.5,1,2]),g=[R(-3,3),R(-3,3),R(-3,3)],m=sum(x)/n,v=sum(x.map(t=>(t-m)**2))/(n-1),iv=1/Math.sqrt(v),xh=x.map(t=>(t-m)*iv),
    S1=sum(g),S2=sum(g.map((t,i)=>t*xh[i])),a=G*iv/n*(n*g[0]-S1-n/(n-1)*xh[0]*S2);
  return{q:`A batchnorm column takes a batch of 3 inputs <i>x</i> = (${x.map(M).join(', ')}), normalises them with the unbiased variance and ε = 0, and outputs <i>y</i> = ${G}·x̂ + β. The upstream gradient is ∂<i>L</i>/∂<i>y</i> = (${g.map(M).join(', ')}). What is ∂<i>L</i>/∂<i>x</i><sub>1</sub>? Give 4 significant figures.`,a:D(a),
  ex:`Mean ${sf(m)}, variance ${sf(v)}, x̂ = (${xh.map(t=>sf(t,3)).join(', ')}). With dx = γσ<sup>−1</sup>/n · (n·dy − Σdy − n/(n − 1)·x̂·Σ(dy·x̂)): Σdy = ${M(S1)}, Σ(dy·x̂) = ${sf(S2)}, so dx<sub>1</sub> = ${sf(a)}.`}}]]},

{id:'7',t:'Exercise 4: putting it all together',
q:[
['batchnorm backward,broadcasting','In the lecture\'s network b1 is added just before batchnorm, which subtracts each column\'s batch mean straight away. Up to float rounding, what is ∂loss/∂b1?',{n:0},'Adding b1 shifts every example of a column equally, and the mean subtraction removes the shift, so the loss does not depend on b1. Its gradient is about 1e−9, and the bias can be dropped.'],
['backward cost','The forward matmul <i>Y</i> = <i>XW</i> costs <i>B</i>·<i>I</i>·<i>O</i> multiply-adds. Computing both ∂<i>L</i>/∂<i>X</i> and ∂<i>L</i>/∂<i>W</i> costs how many times that?',{n:2},'dX = dY·Wᵀ and dW = Xᵀ·dY are each a matmul of the same size as the forward one, so the backward pass costs about twice the forward.']],
g:[
['gradient descent,training loop','One step of gradient descent',()=>{const p=R(-20,20)/10,g=R(-20,20)/10||0.5,lr=pick([0.1,0.01,0.5,0.05]),a=p-lr*g;
  return{q:`A parameter is ${M(p)} and its gradient is ${M(g)}. After one gradient-descent step with learning rate ${lr}, what is the parameter? Give 4 significant figures.`,a:{n:a,tol:1e-6,show:sf(a,6)},
  ex:`p − lr·grad = ${M(p)} − ${lr} × ${M(g)} = ${sf(a,6)}.`}}],
['learning rate decay,gradient descent','Learning-rate decay',()=>{const s=pick([5000,50000,99999,100000,150000,180000]),g=pick([0.2,0.5,-0.3,1.5]),lr=s<100000?0.1:0.01,a=-lr*g;
  return{q:`The training loop uses learning rate 0.1 for steps 0 to 99,999 and 0.01 from step 100,000 on. At step ${s.toLocaleString('en')} a parameter's gradient is ${M(g)}. By how much does the update change the parameter? Give the signed change.`,a:{n:a,tol:1e-9,show:sf(a)},
  ex:`At step ${s.toLocaleString('en')} the rate is ${lr}, so the change is −${lr} × ${M(g)} = ${sf(a)}.`}}],
['tensor shapes,embedding gradients','Reshaping the embedding gradient',()=>{const B=pick([16,32,64]),b=R(3,8),e=R(2,12);
  return{q:`embcat = emb.view(${B}, ${b*e}), where emb has shape (${B}, ${b}, ${e}). In the backward pass, the gradient of embcat is viewed back into the gradient of emb. What shape is it? Give the sizes separated by commas.`,a:{l:[B,b,e]},
  ex:`A view moves no numbers, so its backward pass is the reverse view: (${B}, ${b}, ${e}), emb's own shape.`}}],
['gradient check','Finite-difference check',()=>{const L0=2+R(0,99)/100,dl=pick([3,6,-4,12,-9,15]),h=0.001,a=dl*1e-4/h;
  return{q:`To check one weight's gradient you nudge it by <i>h</i> = 0.001. The loss goes from ${L0.toFixed(4)} to ${(L0+dl*1e-4).toFixed(4)}. What is the estimated gradient?`,a:{n:a,tol:1e-6,show:sf(a)},
  ex:`(L(w + h) − L(w))/h = ${M((dl*1e-4).toFixed(4))}/0.001 = ${sf(a)}.`}}]]});

const FIN={q:[
['loss indexing','loss = −(1/<i>n</i>) Σ<sub><i>i</i></sub> logprobs[<i>i</i>, Yb[<i>i</i>]]. Whatever the batch size, what is the sum of all the entries of ∂loss/∂logprobs?',{n:-1},'n target entries each get −1/n, and every other entry gets 0.'],
['softmax steps','<i>m</i> = max(<i>a</i>, <i>b</i>, <i>c</i>) at <i>a</i> = 2, <i>b</i> = 7, <i>c</i> = 3. Give ∂<i>m</i>/∂<i>a</i>, ∂<i>m</i>/∂<i>b</i> and ∂<i>m</i>/∂<i>c</i>, separated by commas.',{l:[0,1,0]},'The max passes its gradient to the element that won and nothing to the others: a one-hot at the position of the maximum.'],
['gradient accumulation,softmax steps','counts feeds two operations: probs = counts · counts_sum_inv, and counts_sum = Σ counts along the row. At one element counts_sum_inv = 0.25 and ∂loss/∂probs = −2, and for its row ∂loss/∂counts_sum = 0.1. What is ∂loss/∂counts at that element?',{n:-0.4},'Add the two paths: 0.25 × (−2) from probs, plus 0.1 broadcast back from the row sum, gives −0.4.'],
['batchnorm backward','A column of batchnorm outputs has ∂<i>L</i>/∂<i>y<sub>i</sub></i> = 3x̂<sub><i>i</i></sub> for every example <i>i</i>, where x̂ is the normalised input (unbiased variance, ε = 0). What is ∂<i>L</i>/∂<i>x<sub>i</sub></i>?',{n:0},'Σdy = 3Σx̂ = 0 and Σ dy·x̂ = 3Σx̂² = 3(n − 1), so dx<sub>i</sub> ∝ 3n x̂<sub>i</sub> − n/(n − 1) · x̂<sub>i</sub> · 3(n − 1) = 0. A gradient that only rescales the column cannot reach the inputs, because normalising removes their scale.'],
['bessel correction,batchnorm backward','If batchnorm normalised with the biased variance (dividing by <i>n</i>) and ε = 0, what would Σ x̂<sup>2</sup> be over a batch of <i>n</i>? Give an expression in <i>n</i>.',{e:'n',v:'n',d:[2,50],show:'<i>n</i>'},'Σ(x − mean)²/σ² with σ² = Σ(x − mean)²/n gives n.'],
['dead neurons','In a batch of 32, a ReLU unit\'s preactivation is positive for 8 of the examples. For how many of the 32 examples does any gradient reach its incoming weights?',{n:8},'Only where the ReLU is active is its local derivative 1. The other 24 examples contribute nothing.'],
['gradient check,autograd','Your hand gradient for b2 differs from autograd\'s by at most 3e−10, though they are not bit-for-bit equal. Answer bug or rounding.',{w:['rounding','rounding error','float rounding']},'3e−10 is at the level of float rounding: the formula is right, just evaluated in a different order.'],
['tensor shapes,broadcasting','In probs = counts · counts_sum_inv, counts has shape (32, 27) and counts_sum_inv has shape (32, 1), broadcast across the columns. What is the shape of ∂loss/∂counts_sum_inv? Give the sizes separated by commas.',{l:[32,1]},'A gradient has its tensor\'s shape. Sum counts · ∂loss/∂probs along dimension 1, keeping the dimension.'],
['loss scaling,cross entropy','A loss is the mean over a batch of 32 examples. One example\'s row of ∂loss/∂logits is its softmax minus its one-hot target, times what factor?',{n:1/32,show:'1/32'},'The mean divides each example\'s loss by 32, and so its gradient too.'],
['loss clipping,gradient clipping','The Huber loss is <i>e</i><sup>2</sup>/2 for |<i>e</i>| ≤ 1 and |<i>e</i>| − 1/2 beyond. What is d<i>L</i>/d<i>e</i> at <i>e</i> = 3?',{n:1},'Beyond 1 it is linear with slope 1: large errors still get a gradient, clipped to size 1. Clipping the loss instead would give them none.'],
['backward cost','A network\'s forward pass costs 3 GFLOP, nearly all in matmuls. About how many GFLOP does its backward pass cost?',{n:6},'Each forward matmul needs two of the same size backwards, one for the input\'s gradient and one for the weight\'s.']],
g:[
['parameter count,initialisation','Parameters without the redundant bias',()=>{const e=R(5,15),h=pick([64,100,128,200]),b=R(3,8),a=27*e+b*e*h+h*27+27+2*h;
  return{q:`Because batchnorm follows it, the hidden layer drops its bias. The model has a 27-character vocabulary, embeddings of size ${e}, a context of ${b}, a hidden layer of ${h} with no bias, a batchnorm gain and bias, and an output layer to 27 logits with a bias. Count its parameters.`,a,
  ex:`27·${e} + ${b*e}·${h} + 2·${h} + ${h}·27 + 27 = ${a}.`}}],
['matrix gradients','Gradient of a summed product',()=>{const X=[[R(-3,3),R(-3,3)],[R(-3,3),R(-3,3)],[R(-3,3),R(-3,3)]],k=R(2,4),i=R(0,1),j=R(0,k-1),a=X[0][i]+X[1][i]+X[2][i];
  return{q:`<i>L</i> is the sum of all entries of <i>XW</i>, where <i>X</i> = ${mat(X)} (3 × 2) and <i>W</i> is 2 × ${k}. What is ∂<i>L</i>/∂<i>W</i> in row ${i+1}, column ${j+1}?`,a,
  ex:`∂L/∂(XW) is all ones, so dW = Xᵀ · ones: every entry of row ${i+1} is the sum of column ${i+1} of X, ${M(a)}.`}}],
['embedding gradients,gradient accumulation','Embedding gradient with varied upstream',()=>{const X=[[R(0,3),R(0,3),R(0,3)],[R(0,3),R(0,3),R(0,3)]],G=[[R(-4,4),R(-4,4),R(-4,4)],[R(-4,4),R(-4,4),R(-4,4)]],k=pick(X.flat()),a=sum(X.flat().map((v,i)=>v===k?G.flat()[i]:0));
  return{q:`An embedding table C has one number per character, so emb = C[Xb] has the shape of Xb = ${mat(X)}. The gradient arriving at emb is ${mat(G)}. What is ∂loss/∂C for character ${k}?`,a,
  ex:`Add the gradient at every position that holds ${k}: ${X.flat().map((v,i)=>v===k?M(G.flat()[i]):null).filter(x=>x!==null).join(' + ')} = ${M(a)}.`}}],
['tanh backward','Tanh backward from the preactivation',()=>{const z=pick([0.2,0.5,1,1.5,2,-0.5,-1]),d=pick([1,1.5,2,-1]),a=(1-Math.tanh(z)**2)*d;
  return{q:`<i>h</i> = tanh(<i>a</i>) at <i>a</i> = ${M(z)}, and ∂<i>L</i>/∂<i>h</i> = ${M(d)}. What is ∂<i>L</i>/∂<i>a</i>? Give 4 significant figures.`,a:D(a),
  ex:`h = tanh(${M(z)}) = ${sf(Math.tanh(z))}, so (1 − h²) × ${M(d)} = ${sf(a)}.`}}],
['vanishing and exploding gradients','Gradient through many layers',()=>{const f=pick([1.2,1.5,2,0.5,0.8]),k=pick([10,20,30]),a=f**k;
  return{q:`Going backwards through ${k} layers, each one multiplies the gradient by ${f}. By what factor has the gradient changed when it reaches the first layer? Give 4 significant figures.`,a:D(a),
  ex:`${f}<sup>${k}</sup> = ${sf(a)}. Factors a little off 1 compound into exploding or vanishing gradients.`}}],
['gradient clipping','Clipping a three-dimensional gradient',()=>{const T=pick([[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9]]),s=R(1,3),g=[T[0],T[1],T[2]].map(v=>v*s*pick([1,-1])),nm=T[3]*s,c=pick([1,2,3.5,5]),a=g[2]*c/nm;
  return{q:`A gradient (${g.map(M).join(', ')}) has its norm clipped to at most ${c}. What is its third component afterwards? Give 4 significant figures.`,a:D(a),
  ex:`Its norm is ${nm}, so it is scaled by ${c}/${nm}: ${M(g[2])} × ${c}/${nm} = ${sf(a)}.`}}],
['cross entropy,softmax','Two examples, two classes',()=>{const z=[[R(-2,2),R(-2,2)],[R(-2,2),R(-2,2)]],t=[R(0,1),R(0,1)],k=R(0,1),p=1/(1+Math.exp(z[1][1-k]-z[1][k])),a=(p-(t[1]===k?1:0))/2;
  return{q:`A batch of two examples, each with two classes and the mean cross-entropy loss. Example 1 has logits (${z[0].map(M).join(', ')}) and target class ${t[0]+1}; example 2 has logits (${z[1].map(M).join(', ')}) and target class ${t[1]+1}. What is ∂loss/∂(example 2's logit ${k+1})? Give 4 significant figures.`,a:D(a),
  ex:`Example 2 gives class ${k+1} probability ${sf(p)}. The gradient is (${sf(p)}${t[1]===k?' − 1':''})/2 = ${sf(a)}. Example 1 plays no part.`}}],
['batchnorm steps,bessel correction','Normalising a small batch',()=>{let x;do{x=[R(0,9),R(0,9),R(0,9),R(0,9)]}while(new Set(x).size<2);const m=sum(x)/4,v=sum(x.map(t=>(t-m)**2))/3,i=R(0,3),a=(x[i]-m)/Math.sqrt(v);
  return{q:`A batchnorm column sees the batch ${x.join(', ')}. With the unbiased variance and ε = 0, what is the normalised value x̂ of the input ${x[i]} (number ${i+1})? Give 4 significant figures.`,a:D(a),
  ex:`Mean ${sf(m)}, unbiased variance ${sf(v)}, so x̂ = (${x[i]} − ${sf(m)})/√${sf(v)} = ${sf(a)}.`}}],
['batchnorm backward','Batchnorm backward from the normalised values',()=>{const P=pick([[-1.5,-0.5,0.5,1.5],[-1,-1,1,1],[1.5,-0.5,-0.5,-0.5],[-2,0,1,1]]),xh=P.map(v=>v*Math.sqrt(3/sum(P.map(t=>t*t)))),n=4,
    s=pick([0.5,1,2]),G=pick([1,2]),g=[R(-3,3),R(-3,3),R(-3,3),R(-3,3)],i=R(0,3),S1=sum(g),S2=sum(g.map((t,j)=>t*xh[j])),a=G/s/n*(n*g[i]-S1-n/(n-1)*xh[i]*S2);
  return{q:`In a batchnorm column over a batch of 4 (unbiased variance, ε = 0) the inputs have standard deviation σ = ${s}, the normalised values are x̂ = (${xh.map(t=>sf(t)).join(', ')}), γ = ${G}, and ∂<i>L</i>/∂<i>y</i> = (${g.map(M).join(', ')}). What is ∂<i>L</i>/∂<i>x</i><sub>${i+1}</sub>? Give 3 significant figures.`,a:{n:a,tol:Math.abs(a)*6e-3+2e-3,show:sf(a,3)},
  ex:`dx<sub>i</sub> = γ/(nσ) · (n·dy<sub>i</sub> − Σdy − n/(n − 1)·x̂<sub>i</sub>·Σ dy·x̂). Here Σdy = ${M(S1)} and Σ dy·x̂ = ${sf(S2)}, giving ${sf(a,3)}.`}}],
['gradient descent,training loop','Two steps of gradient descent',()=>{const t=R(-5,5),w0=t+pick([-4,-2,2,4]),lr=pick([0.1,0.25]),w1=w0-lr*2*(w0-t),w2=w1-lr*2*(w1-t);
  return{q:`<i>L</i>(<i>w</i>) = (<i>w</i> − ${M(t)})<sup>2</sup>, starting from <i>w</i> = ${M(w0)}, with learning rate ${lr}. What is <i>w</i> after two gradient-descent steps? Give 4 significant figures.`,a:{n:w2,tol:1e-6,show:sf(w2)},
  ex:`dL/dw = 2(w − ${M(t)}). Step 1: ${M(w0)} − ${lr}·${sf(2*(w0-t))} = ${sf(w1)}. Step 2: ${sf(w1)} − ${lr}·${sf(2*(w1-t))} = ${sf(w2)}.`}}],
['bessel correction,variance','Biased variance of a batch',()=>{const n=R(3,5),x=Array.from({length:n},()=>R(0,9));if(new Set(x).size===1)x[0]=(x[0]+4)%10;const m=sum(x)/n,a=sum(x.map(v=>(v-m)**2))/n;
  return{q:`The batchnorm paper normalises in training with the biased variance, dividing by <i>n</i>. What is that variance for the batch ${x.join(', ')}? Give 4 significant figures.`,a:D(a),
  ex:`Mean ${sf(m)}; the squared deviations sum to ${sf(a*n)}, divided by ${n}: ${sf(a)}.`}}],
['softmax steps,chain rule','Gradient through exp',()=>{const z=pick([0,-0.5,-1,-2,-3]),d=pick([0.2,-0.5,1,2]),a=Math.exp(z)*d;
  return{q:`counts = exp(norm_logits). At one element norm_logits = ${M(z)} and ∂loss/∂counts = ${M(d)}. What is ∂loss/∂norm_logits there? Give 4 significant figures.`,a:D(a),
  ex:`The derivative of exp is exp, which is counts itself: e<sup>${M(z)}</sup> × ${M(d)} = ${sf(a)}.`}}],
['gradient check','Centred difference',()=>{const w=pick([1,2,3]),h=0.01,f=x=>x**3,a=(f(w+h)-f(w-h))/(2*h);
  return{q:`<i>L</i>(<i>w</i>) = <i>w</i><sup>3</sup>. Estimate d<i>L</i>/d<i>w</i> at <i>w</i> = ${w} with the centred difference (<i>L</i>(<i>w</i> + <i>h</i>) − <i>L</i>(<i>w</i> − <i>h</i>))/(2<i>h</i>), <i>h</i> = 0.01. Give 6 significant figures.`,a:{n:a,tol:5e-6,show:sf(a,6)},
  ex:`(${w+h}³ − ${w-h}³)/0.02 = ${sf(a,6)}, against the exact ${3*w*w}: the error is h² = 0.0001.`}}]]};

course('bpn',{fresh:1,secs:SECS,fin:FIN});}
