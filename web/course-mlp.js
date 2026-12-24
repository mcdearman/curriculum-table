// Neurons, layers and training, by the second half of Karpathy's micrograd lecture (Neural Networks: Zero to Hero, lecture 1):
// a neuron, a layer, an MLP, a tiny dataset and its loss, collecting the parameters, and gradient descent, then what the
// module adds from its readings: judging a trained network on data it has not seen.
// The network is built in Idyll, but no problem depends on Idyll syntax: they ask for values, shapes, counts and losses.
// Every answer is typed; the final exam's problems appear in no quiz. Formats: see mod() in engine.js and answers.js.
{const SECS=[];
const F=x=>{const r=+(+x).toFixed(4);return String(r===0?0:r).replace('-','−')};
const S4=x=>{const r=+(+x).toPrecision(4);return String(r===0?0:r).replace('-','−')};
const NZ=(a,b)=>{let v=R(a,b);while(!v)v=R(a,b);return v};
const V=a=>'('+a.map(F).join(', ')+')';
SECS.push(
{id:'1',t:'A neuron',
q:[
['neurons,forward pass','A neuron with weights (0.5, −1), bias 0.2 and tanh reads the input (2, 1). What does it output? Give 4 significant figures.',{n:Math.tanh(0.2),show:'0.1974'},'n = 0.5·2 − 1·1 + 0.2 = 0.2, and tanh 0.2 ≈ 0.1974.'],
['neurons,parameters','How many parameters does one neuron with 5 inputs have?',{n:6},'5 weights, one per input, and 1 bias.'],
['neurons,tanh','A tanh neuron\'s output always lies in which open interval? Give it as an interval.',{iv:'(-1,1)',show:'(−1, 1)'},'tanh squashes every real number into (−1, 1), reaching neither end.'],
['neurons,tanh','A tanh neuron with weights (1, 1) and bias 0 reads the input (2, −2). What does it output?',{n:0},'n = 2 − 2 + 0 = 0, and tanh 0 = 0.'],
['neurons,nonlinearity','Without its tanh, a neuron with weights (2, −1) and bias 3 computes what function of its inputs? Write <i>x</i> for the first input and <i>y</i> for the second.',{e:'2x-y+3',v:'x,y',show:'2<i>x</i> − <i>y</i> + 3'},'It is just w·x + b = 2x − y + 3, an affine function. The tanh is what bends it.']],
g:[
['neurons,forward pass','Output of a tanh neuron',()=>{const x=[NZ(-3,3),NZ(-3,3)],w=[NZ(-6,6)/10,NZ(-6,6)/10],b=R(-5,5)/10,n=x[0]*w[0]+x[1]*w[1]+b,o=Math.tanh(n);
  return{q:`A neuron with weights ${V(w)}, bias ${F(b)} and tanh reads the input ${V(x)}. What does it output? Give 4 significant figures.`,a:{n:o,show:S4(o)},
  ex:`n = ${F(w[0])}·${F(x[0])} + ${F(w[1])}·${F(x[1])} + ${F(b)} = ${F(n)}, and tanh ${F(n)} = ${S4(o)}.`}}],
['neurons','Pre-activation of a neuron',()=>{const x=[NZ(-4,4),NZ(-4,4),NZ(-4,4)],w=[NZ(-4,4),NZ(-4,4),NZ(-4,4)],b=R(-6,6),n=x[0]*w[0]+x[1]*w[1]+x[2]*w[2]+b;
  return{q:`A neuron has weights ${V(w)} and bias ${F(b)}. For the input ${V(x)}, what is its pre-activation <i>n</i> = <i>w</i>·<i>x</i> + <i>b</i>, before the tanh?`,a:n,
  ex:`${x.map((v,i)=>F(w[i]*v)).join(' + ')} + ${F(b)} = ${F(n)}.`}}]]},

{id:'2',t:'A layer of neurons',
q:[
['parameters,neurons','How many parameters does a layer of 16 neurons with 2 inputs each have?',{n:48},'Each neuron has 2 weights and a bias: 16 × 3 = 48.','mlp-r7kr3m'],
['layers,forward pass','A layer of 2 tanh neurons reads the input (1, −1). Neuron 1 has weights (1, 1) and bias 0; neuron 2 has weights (1, −1) and bias −1. Give the layer\'s two outputs, separated by commas, to 4 significant figures.',{l:[0,Math.tanh(1)],show:'0, 0.7616'},'Neuron 1: n = 1 − 1 + 0 = 0, so 0. Neuron 2: n = 1 + 1 − 1 = 1, so tanh 1 ≈ 0.7616. Every neuron of a layer reads the same input.'],
['layers,parameters','A layer has 30 parameters and 5 neurons. How many inputs does each neuron read?',{n:5},'Each neuron has 30/5 = 6 parameters: 5 weights and a bias.'],
['layers,linear maps','A layer\'s weights form a matrix <i>W</i> with one row per neuron. For a layer of 4 neurons reading 3 inputs, what is the shape of <i>W</i>? Give rows, columns.',{l:[4,3]},'4 rows (neurons) of 3 weights (one per input). The layer computes tanh(Wx + b), with b a vector of 4 biases.']],
g:[
['layers,parameters','Parameters of a layer',()=>{const a=R(2,12),b=R(2,32);
  return{q:`A layer has ${b} neurons, each reading ${a} inputs. How many parameters does it have, counting weights and biases?`,a:b*(a+1),
  ex:`Each neuron has ${a} weights and a bias: ${b} × ${a+1} = ${b*(a+1)}.`}}],
['layers,forward pass','Pre-activations of a small layer',()=>{const W=[[NZ(-3,3),NZ(-3,3)],[NZ(-3,3),NZ(-3,3)]],b=[R(-4,4),R(-4,4)],x=[NZ(-3,3),NZ(-3,3)],n=W.map((r,i)=>r[0]*x[0]+r[1]*x[1]+b[i]);
  return{q:`A layer of 2 neurons has weights [[${W[0].map(F).join(', ')}], [${W[1].map(F).join(', ')}]] (one row per neuron) and biases ${V(b)}. For the input ${V(x)}, give the two pre-activations <i>W</i><i>x</i> + <i>b</i>, separated by commas.`,a:{l:n},
  ex:`Row 1: ${F(W[0][0])}·${F(x[0])} + ${F(W[0][1])}·${F(x[1])} + ${F(b[0])} = ${F(n[0])}. Row 2: ${F(W[1][0])}·${F(x[0])} + ${F(W[1][1])}·${F(x[1])} + ${F(b[1])} = ${F(n[1])}.`}}]]},

{id:'3',t:'A multilayer perceptron',
q:[
['nonlinearity,linear maps','Remove every tanh from a 3-layer MLP with one input and one neuron per layer. Layer by layer it now computes <i>h</i> = 2<i>x</i> + 1, then <i>k</i> = 3<i>h</i> − 4, then <i>y</i> = −<i>k</i> + 2. Write <i>y</i> as a function of <i>x</i>.',{e:'-6x+3',show:'−6<i>x</i> + 3'},'k = 3(2x + 1) − 4 = 6x − 1, and y = −(6x − 1) + 2 = −6x + 3. A composition of affine maps is affine: without nonlinearities depth adds nothing.','mlp-1ulal3h'],
['mlp,forward pass','An MLP 1 → 2 → 1 has two tanh hidden neurons with weights 1 and −1 and biases 0, and a linear output neuron with weights (1, 1) and bias 0. What does it output for <i>x</i> = 0.5?',{n:0},'h₁ = tanh 0.5 and h₂ = tanh(−0.5) = −tanh 0.5, because tanh is odd. The output is h₁ + h₂ = 0.'],
['mlp,layers','micrograd\'s MLP(3, [4, 4, 1]) reads 3 inputs. How many layers of neurons does it have?',{n:3},'One layer per entry of the list: 4 neurons, 4 neurons, then 1 output neuron. The inputs are not a layer of neurons.'],
['mlp,parameters','How many parameters does MLP(3, [4, 4, 1]) have, counting weights and biases?',{n:41},'(3 + 1)·4 + (4 + 1)·4 + (4 + 1)·1 = 16 + 20 + 5 = 41.'],
['nonlinearity,linear maps','With no nonlinearities anywhere, how many layers does an MLP need to represent everything that any deeper such MLP can? Give a number.',{n:1},'Any stack of affine layers equals one affine layer, so one layer already represents all of them.']],
g:[
['mlp,forward pass','Forward pass of a 2 → 2 → 1 network',()=>{const x=[NZ(-2,2),NZ(-2,2)],W=[[NZ(-5,5)/10,NZ(-5,5)/10],[NZ(-5,5)/10,NZ(-5,5)/10]],v=[NZ(-10,10)/10,NZ(-10,10)/10],c=R(-5,5)/10;
  const h=W.map(r=>Math.tanh(r[0]*x[0]+r[1]*x[1])),y=v[0]*h[0]+v[1]*h[1]+c;
  return{q:`A 2 → 2 → 1 network has two tanh hidden neurons with weights ${V(W[0])} and ${V(W[1])} and no biases, and a linear output with weights ${V(v)} and bias ${F(c)}. What does it output for the input ${V(x)}? Give 4 significant figures.`,a:{n:y,show:S4(y)},
  ex:`h₁ = tanh(${F(W[0][0]*x[0]+W[0][1]*x[1])}) = ${S4(h[0])} and h₂ = tanh(${F(W[1][0]*x[0]+W[1][1]*x[1])}) = ${S4(h[1])}. Output ${F(v[0])}·${S4(h[0])} + ${F(v[1])}·${S4(h[1])} + ${F(c)} = ${S4(y)}.`}}]]},

{id:'4',t:'A tiny dataset and a loss',
q:[
['loss,squared error','The targets are 1, −1, −1, 1 and the network predicts 0.8, −0.5, −0.9, 0.6. What is the summed squared-error loss?',{n:0.46},'(−0.2)<sup>2</sup> + 0.5<sup>2</sup> + 0.1<sup>2</sup> + (−0.4)<sup>2</sup> = 0.04 + 0.25 + 0.01 + 0.16 = 0.46.'],
['loss,squared error','One example has prediction <i>p</i> and target <i>t</i>, and its loss is (<i>p</i> − <i>t</i>)<sup>2</sup>. What is ∂loss/∂<i>p</i>? Give an expression in <i>p</i> and <i>t</i>.',{e:'2(p-t)',v:'p,t',show:'2(<i>p</i> − <i>t</i>)'},'The chain rule gives 2(p − t) · 1. This is the gradient that starts the backward pass into the network.'],
['squared error','A prediction of 0.9 for a target of 1 and a prediction of 0.9 for a target of −1: give the two squared errors, separated by commas.',{l:[0.01,3.61]},'(0.9 − 1)<sup>2</sup> = 0.01 and (0.9 + 1)<sup>2</sup> = 3.61. Squaring punishes the confident wrong answer far more.'],
['hinge loss,loss','The hinge loss for a label <i>y</i> ∈ {−1, 1} and a score <i>s</i> is max(0, 1 − <i>y</i>·<i>s</i>). Find it for <i>y</i> = −1 and <i>s</i> = 0.3.',{n:1.3},'1 − (−1)(0.3) = 1.3. The score has the wrong sign, so the loss is above 1.'],
['loss,squared error','The summed squared error over 4 examples is 0.8. What is the mean squared error?',{n:0.2},'0.8/4 = 0.2. The mean keeps the loss\'s scale, and the learning rate\'s, the same whatever the batch size.']],
g:[
['loss,squared error','Summed squared error',()=>{const t=[1,-1,1,-1].map(v=>R(0,1)?v:-v),p=t.map(()=>NZ(-9,9)/10),L=t.reduce((s,v,i)=>s+(p[i]-v)**2,0);
  return{q:`The targets are ${t.map(F).join(', ')} and the network predicts ${p.map(F).join(', ')}. What is the summed squared-error loss?`,a:{n:L,tol:1e-6,show:F(L)},
  ex:`${p.map((v,i)=>F((v-t[i])**2)).join(' + ')} = ${F(L)}.`}}],
['hinge loss','Hinge loss of a batch',()=>{const y=[1,-1,1].map(v=>R(0,1)?v:-v),s=y.map(()=>NZ(-15,15)/10),l=y.map((v,i)=>Math.max(0,1-v*s[i])),L=l.reduce((a,b)=>a+b,0);
  return{q:`Three examples have labels ${y.map(F).join(', ')} and scores ${s.map(F).join(', ')}. What is their total hinge loss, Σ max(0, 1 − <i>y</i>·<i>s</i>)?`,a:{n:L,tol:1e-6,show:F(L)},
  ex:`${l.map(F).join(' + ')} = ${F(L)}. A score on the right side by at least 1 costs nothing.`}}]]},

{id:'5',t:'Collecting the parameters',
q:[
['parameters,mlp','How many parameters does MLP(2, [16, 16, 1]) have, counting weights and biases?',{n:337},'(2 + 1)·16 + (16 + 1)·16 + (16 + 1)·1 = 48 + 272 + 17 = 337.'],
['parameters,layers','In MLP(3, [4, 4, 1]), how many of the parameters are biases?',{n:9},'One per neuron: 4 + 4 + 1 = 9.'],
['parameters,mlp','An MLP has 2 inputs, one hidden layer of <i>h</i> neurons and 1 output neuron. Give its number of parameters as an expression in <i>h</i>.',{e:'4h+1',v:'h',d:[1,10]},'Hidden layer: 3h (2 weights and a bias each). Output: h weights and a bias. Total 4h + 1.'],
['parameters,layers','An MLP reads 4 inputs and has layers of 8, 8 and 8 neurons. How many weights does it have, not counting biases?',{n:160},'4·8 + 8·8 + 8·8 = 32 + 64 + 64 = 160.']],
g:[
['parameters,neurons','Counting parameters',()=>{let a=R(2,6),b=R(4,32),c=R(4,32);return{q:`An MLP has ${a} inputs, hidden layers of ${b} and ${c} neurons, and 1 output. How many parameters, counting weights and biases?`,a:(a+1)*b+(b+1)*c+(c+1),ex:`(${a} + 1)·${b} + (${b} + 1)·${c} + (${c} + 1)·1 = ${(a+1)*b+(b+1)*c+(c+1)}.`}},'mlp-ggt7xmo'],
['parameters,mlp','Hidden width from a parameter count',()=>{const a=R(2,8),h=R(3,40),P=(a+2)*h+1;
  return{q:`An MLP reads ${a} inputs, has one hidden layer and 1 output neuron, and has ${P} parameters. How many neurons are in the hidden layer?`,a:h,
  ex:`With h hidden neurons the count is (${a} + 1)h + (h + 1) = ${a+2}h + 1. So ${a+2}h = ${P-1} and h = ${h}.`}}]]},

{id:'6',t:'Gradient descent: training the network',
q:[
['gradient descent,optimization','A gradient-descent step with learning rate 0.1 meets a parameter <i>p</i> = 0.5 whose gradient ∂<i>L</i>/∂<i>p</i> is 2. What is <i>p</i> after the step?',{n:0.3},'p ← p − lr · ∂L/∂p = 0.5 − 0.1 × 2 = 0.3. The gradient points uphill, so step against it.','mlp-cxyfj6'],
['gradient descent,learning rate','The loss rises and swings wildly from step to step. Is the learning rate most likely too large or too small? Answer too large or too small.',{w:['too large','large','too big','big','too high','high']},'The steps overshoot the minimum. Halve the rate until the loss falls steadily.','mlp-1ws4no2'],
['gradient descent,learning rate','<i>L</i>(<i>w</i>) = <i>w</i><sup>2</sup> and <i>w</i> starts at 1. With learning rate 1.5, what is <i>w</i> after one step?',{n:-2},'dL/dw = 2w = 2, so w becomes 1 − 1.5 × 2 = −2: further from the minimum at 0 than it started. Each step multiplies w by −2, so it diverges.'],
['learning rate,gradient descent','<i>L</i>(<i>w</i>) = <i>w</i><sup>2</sup>. Which learning rate makes one gradient step land exactly on the minimum, from any starting <i>w</i>?',{n:0.5},'w − lr · 2w = (1 − 2lr)w, which is 0 for every w when lr = 0.5.']],
g:[
['gradient descent,training loop','Two steps of gradient descent',()=>{const t=R(-4,4);let w=R(-5,5);while(w===t)w=R(-5,5);const lr=[0.1,0.25,0.05,0.2][R(0,3)];let u=w;const st=[];for(let i=0;i<2;i++){u=u-lr*2*(u-t);st.push(u)}
  return{q:`<i>L</i>(<i>w</i>) = (<i>w</i> ${t<0?'+':'−'} ${Math.abs(t)})<sup>2</sup>. Starting from <i>w</i> = ${F(w)}, take two gradient-descent steps with learning rate ${lr}. What is <i>w</i> then?`.replace('(<i>w</i> − 0)','<i>w</i>'),a:{n:st[1],tol:1e-6,show:F(st[1])},
  ex:`dL/dw = 2(w ${t<0?'+':'−'} ${Math.abs(t)}), so each step moves w to w − ${F(2*lr)}(w ${t<0?'+':'−'} ${Math.abs(t)}): ${F(w)} → ${F(st[0])} → ${F(st[1])}.`}}],
['gradient descent','One update of several parameters',()=>{const p=[NZ(-9,9)/10,NZ(-9,9)/10,NZ(-9,9)/10],g=[NZ(-6,6)/2,NZ(-6,6)/2,NZ(-6,6)/2],lr=[0.1,0.05,0.01][R(0,2)],n=p.map((v,i)=>v-lr*g[i]);
  return{q:`Three parameters ${V(p)} have gradients ${V(g)}. After one gradient-descent step with learning rate ${lr}, give the new parameters, separated by commas.`,a:{l:n,tol:1e-6},
  ex:`Each p becomes p − ${lr}·g: ${n.map(F).join(', ')}.`}}]]},

{id:'7',t:'Judging a trained network',
q:[
['overfitting,generalization','Training loss is near zero, but accuracy on new points is poor. What is this called? Answer in one word.',{w:['overfitting','overfit','overfitted','over fitting']},'The network has memorised the training set. More data, a smaller network or regularisation helps.','mlp-qnyivg'],
['accuracy,generalization','A classifier predicts the sign of its output. On 5 test points with labels 1, −1, 1, 1, −1 it outputs 0.7, 0.2, −0.1, 0.9, −0.8. What fraction does it get right? Give a decimal.',{n:0.6},'Predicted signs: +, +, −, +, −. Points 1, 4 and 5 match their labels: 3/5 = 0.6.'],
['generalization','You have 1000 labelled points and hold out 20% of them for testing. How many points do you train on?',{n:800},'The 200 held-out points are never trained on, so they measure how the network does on data it has not seen.'],
['overfitting,generalization','Training accuracy is 99% and test accuracy is 60%. Should you first try a bigger or a smaller network? Answer bigger or smaller.',{w:['smaller','a smaller network','smaller network']},'The gap says the network is memorising. A smaller one has less room to, so it is pushed to learn the general pattern.'],
['underfitting,generalization','On a two-class problem with balanced classes, training and test accuracy are both 55%. Is the network overfitting or underfitting? Answer in one word.',{w:['underfitting','underfit','under fitting']},'It does barely better than a coin even on its own training data, so it has not learnt the pattern at all. Train longer, raise the learning rate or use a bigger network.']],
g:[
['accuracy','Accuracy from scores',()=>{const y=Array.from({length:8},()=>R(0,1)?1:-1),s=y.map(()=>NZ(-9,9)/10),right=y.filter((v,i)=>Math.sign(s[i])===v).length;
  return{q:`A classifier predicts the sign of its output. Eight test points have labels ${y.map(F).join(', ')} and outputs ${s.map(F).join(', ')}. What fraction does it get right? Give a decimal.`,a:right/8,
  ex:`The signs match on ${right} of the 8 points: ${right}/8 = ${F(right/8)}.`}}]]});

const FIN={q:[
['neurons,forward pass','A tanh neuron with weights (−0.5, 0.25, 1) and bias 0 reads the input (2, 4, 0.5). What does it output? Give 4 significant figures.',{n:Math.tanh(0.5),show:'0.4621'},'n = −1 + 1 + 0.5 = 0.5, and tanh 0.5 ≈ 0.4621.'],
['neurons,tanh','A tanh neuron outputs 0.5. What was its pre-activation <i>n</i>? Give 4 significant figures.',{n:Math.atanh(0.5),show:'0.5493'},'n = artanh 0.5 = ½ ln((1 + 0.5)/(1 − 0.5)) = ½ ln 3 ≈ 0.5493.'],
['layers,forward pass','A layer of 3 neurons with no tanh has weights [[1, 0], [0, 1], [1, 1]] (one row per neuron) and biases (0, 0, −1). It reads the input (2, 3). Give its three outputs, separated by commas.',{l:[2,3,4]},'Row by row: 2, 3, and 2 + 3 − 1 = 4.'],
['mlp,parameters','How many parameters does MLP(4, [3, 2]) have?',{n:23},'(4 + 1)·3 + (3 + 1)·2 = 15 + 8 = 23.'],
['nonlinearity,linear maps','Two layers with no tanh and no biases: the first has weights [[1, 2], [0, 1]], the second [[1, −1]]. Together they equal one layer with which two weights? Give them separated by commas.',{l:[1,1]},'The product [[1, −1]]·[[1, 2], [0, 1]] = [[1 − 0, 2 − 1]] = [[1, 1]]: y = x₁ + x₂.'],
['nonlinearity','Every tanh in an MLP is replaced by <i>f</i>(<i>z</i>) = 2<i>z</i>. Can it now separate the two moons any better than a single linear layer? Answer yes or no.',{w:['no']},'f is linear, so the whole network is again one affine map, and its decision boundary is a straight line, as for a single layer.'],
['hinge loss','The hinge loss is max(0, 1 − <i>y</i>·<i>s</i>). For a label <i>y</i> = 1, which scores <i>s</i> give zero loss? Give an interval.',{iv:'[1,inf)',show:'[1, ∞)'},'1 − s ≤ 0 exactly when s ≥ 1: the right sign with a margin of at least 1.'],
['loss,squared error','With squared error, one example has prediction 0.2 for target 1. If the prediction rises to 0.3, by how much does that example\'s loss fall? Give the exact decimal.',{n:0.15,tol:1e-9},'0.8<sup>2</sup> − 0.7<sup>2</sup> = 0.64 − 0.49 = 0.15.'],
['parameters,mlp','A 2 → 16 → 16 → 1 MLP has 337 parameters. A third hidden layer of 16 neurons is added after the second. How many parameters does it have now?',{n:609},'The new layer reads 16 inputs: 16 × 17 = 272 more, and the output layer is unchanged. 337 + 272 = 609.'],
['gradient descent,learning rate','<i>L</i>(<i>w</i>) = <i>w</i><sup>2</sup>, and gradient descent with learning rate 0.75 starts from <i>w</i> = 1. What is |<i>w</i>| after 10 steps? Give 4 significant figures.',{n:0.5**10,tol:1e-7,show:'0.0009766'},'Each step multiplies w by 1 − 2 × 0.75 = −0.5, so |w| = 0.5<sup>10</sup> ≈ 0.0009766. It converges while flipping sign each step.'],
['learning rate,gradient descent','<i>L</i>(<i>w</i>) = 3<i>w</i><sup>2</sup>. Gradient descent diverges for every learning rate above what value?',{n:1/3,show:'1/3'},'A step multiplies w by 1 − 6·lr. Its size exceeds 1 when lr > 1/3, so w grows without bound.'],
['training loop,gradient descent','A training loop runs the forward pass, zeroes the gradients and runs the backward pass, but forgets the update step. By how much has the loss changed after 100 iterations?',{n:0},'Nothing ever changes the parameters, so the loss stays exactly where it started.'],
['overfitting,generalization','A network trains for 300 steps. The test loss falls until step 120 and rises after it, while the training loss keeps falling. At which step should you stop to keep the best test loss?',{n:120},'After step 120 the network fits its training data better and new data worse: it starts to overfit. Stopping there is early stopping.'],
['accuracy,generalization','A model gets 170 of 200 test points right. What is its error rate, as a decimal?',{n:0.15},'30 wrong out of 200: 0.15.'],
['neurons,parameters','A single neuron reads a 28 × 28 image flattened into one vector. How many parameters does it have?',{n:785},'784 weights, one per pixel, and a bias.'],
['underfitting,generalization','A single linear layer on the two-moons data reaches 85% training and 84% test accuracy, and no setting does better. Is it overfitting or underfitting? Answer in one word.',{w:['underfitting','underfit','under fitting']},'Train and test agree, so it is not memorising. A straight line cannot follow the moons: the model is too simple.'],
['mlp,forward pass','MLP(2, [16, 16, 1]) runs on a batch of 50 points. How many tanh evaluations happen in its two hidden layers in one forward pass?',{n:1600},'Each point passes through 16 + 16 = 32 hidden neurons: 50 × 32 = 1600.']],
g:[
['layers,parameters','Neurons in a layer from its parameter count',()=>{const a=R(2,12),b=R(2,24);
  return{q:`Every neuron of a layer reads ${a} inputs, and the layer has ${b*(a+1)} parameters in all. How many neurons does it have?`,a:b,
  ex:`Each neuron holds ${a} weights and a bias, ${a+1} parameters, so there are ${b*(a+1)}/${a+1} = ${b}.`}}],
['mlp,forward pass','A 1 → 1 → 1 network by hand',()=>{const w1=NZ(-15,15)/10,b1=NZ(-5,5)/10,w2=NZ(-20,20)/10,b2=NZ(-5,5)/10,x=NZ(-3,3),h=Math.tanh(w1*x+b1),y=w2*h+b2;
  return{q:`A network computes <i>h</i> = tanh(${F(w1)}<i>x</i> + ${F(b1)}) and then <i>y</i> = ${F(w2)}<i>h</i> + ${F(b2)}. What is <i>y</i> for <i>x</i> = ${F(x)}? Give 4 significant figures.`.replace(/\+ −/g,'− '),a:{n:y,show:S4(y)},
  ex:`h = tanh(${F(w1*x+b1)}) = ${S4(h)}, so y = ${F(w2)} × ${S4(h)} + ${F(b2)} = ${S4(y)}.`}}],
['loss,squared error','Loss gradients for a batch',()=>{const t=[1,-1,1].map(v=>R(0,1)?v:-v),p=t.map(()=>NZ(-9,9)/10),g=p.map((v,i)=>2*(v-t[i]));
  return{q:`With summed squared error, three examples have predictions ${p.map(F).join(', ')} and targets ${t.map(F).join(', ')}. Give ∂<i>L</i>/∂<i>p</i> for each prediction, separated by commas.`,a:{l:g,tol:1e-6},
  ex:`∂L/∂pᵢ = 2(pᵢ − tᵢ): ${g.map(F).join(', ')}. Only its own term of the sum depends on each prediction.`}}],
['parameters,layers','Weights alone',()=>{const a=R(2,8),b=R(4,32),c=R(4,32),W=a*b+b*c+c;
  return{q:`A network reads ${a} inputs and has hidden layers of ${b} and ${c} neurons and one output neuron. How many weights connect its layers, leaving the biases out?`,a:W,
  ex:`${a}·${b} + ${b}·${c} + ${c}·1 = ${W}. With the ${b+c+1} biases, the total would be ${W+b+c+1}.`}}],
['gradient descent,training loop','A step on a two-parameter bowl',()=>{const a=NZ(-5,5),b=NZ(-5,5),lr=[0.1,0.05,0.2][R(0,2)],a1=a-lr*2*a,b1=b-lr*4*b;
  return{q:`<i>L</i>(<i>a</i>, <i>b</i>) = <i>a</i><sup>2</sup> + 2<i>b</i><sup>2</sup>, starting at <i>a</i> = ${F(a)} and <i>b</i> = ${F(b)}. After one gradient-descent step with learning rate ${lr}, give <i>a</i> and <i>b</i>, separated by commas.`,a:{l:[a1,b1],tol:1e-6},
  ex:`∂L/∂a = 2a = ${F(2*a)} and ∂L/∂b = 4b = ${F(4*b)}. So a = ${F(a)} − ${lr} × ${F(2*a)} = ${F(a1)} and b = ${F(b)} − ${lr} × ${F(4*b)} = ${F(b1)}.`}}],
['hinge loss,accuracy','Points clear of the margin',()=>{const y=Array.from({length:6},()=>R(0,1)?1:-1),s=y.map(()=>NZ(-25,25)/10),k=y.filter((v,i)=>v*s[i]>=1).length;
  return{q:`Six points have labels ${y.map(F).join(', ')} and scores ${s.map(F).join(', ')}. How many of them have zero hinge loss, max(0, 1 − <i>y</i>·<i>s</i>) = 0?`,a:k,
  ex:`Zero loss needs y·s ≥ 1. The products y·s are ${y.map((v,i)=>F(v*s[i])).join(', ')}, and ${k} of them are at least 1.`}}]]};

course('mlp',{fresh:1,secs:SECS,fin:FIN});}
