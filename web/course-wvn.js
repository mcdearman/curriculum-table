// WaveNet: deeper, hierarchical models, by the chapters of Karpathy's lecture "Building makemore Part 5: Building a WaveNet",
// with sections 2.1 and 2.2 of van den Oord et al. (2016) for the dilated causal convolutions.
// Each chapter has a quiz of typed problems (shapes, parameter counts, receptive fields); the final exam's problems appear in no quiz.
// The model is the lecture's: Embedding, FlattenConsecutive, Linear without bias, BatchNorm1d, Tanh, and a Linear to 27 logits.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−'),sf=(x,d=4)=>M(+(+x).toPrecision(d)),pick=a=>a[R(0,a.length-1)];
const D=v=>{if(Math.abs(v)<1e-12)v=0;return{n:v,tol:Math.abs(v)*2e-3+1e-12,show:sf(v)}};
const sum=a=>a.reduce((s,x)=>s+x,0),cm=n=>n.toLocaleString('en');
// parameters of the lecture's hierarchical model: embedding e, hidden h, L levels each fusing f positions
const hier=(e,h,L,f)=>{let p=27*e+f*e*h+2*h;for(let i=1;i<L;i++)p+=f*h*h+2*h;return p+h*27+27};
SECS.push(
{id:'1',t:'Starter code and the learning-rate plot',
q:[
['initialisation,cross entropy','Before training, the last layer\'s weights are scaled down so the 27 logits start close to equal. What loss should the network start near? Give 4 significant figures.',{n:Math.log(27),tol:2e-3,show:'ln 27 ≈ 3.296'},'Equal logits give every character probability 1/27, and −ln(1/27) = ln 27 ≈ 3.296. A much higher first loss means confident wrong guesses, wasted steps at the start.']],
g:[
['loss curves','Smoothing the loss curve',()=>{const N=pick([50000,100000,200000]),k=pick([100,500,1000,2000]);
  return{q:`The training loop records the loss of each of ${cm(N)} steps. To see the trend, the list is reshaped into rows of ${k} consecutive losses and each row is averaged. How many points does the smoothed plot have?`,a:N/k,
  ex:`${cm(N)}/${k} = ${N/k} rows, one point each. Averaging is what the lecture does with view(−1, ${k}).mean(1).`}}],
['loss curves','Averaging away the noise',()=>{const s=pick([0.2,0.3,0.4,0.5]),k=pick([4,16,25,100,400]),a=s/Math.sqrt(k);
  return{q:`The loss of a single minibatch fluctuates around the trend with standard deviation ${s}. Assuming the fluctuations are independent, what is the standard deviation of an average of ${k} consecutive minibatch losses? Give 4 significant figures.`,a:D(a),
  ex:`Averaging k independent values divides the standard deviation by √k: ${s}/√${k} = ${sf(a)}. That is why the smoothed plot is readable and the raw one is a hockey-stick blur.`}}],
['parameter count','Parameters of the flat model',()=>{const e=pick([10,12,16,24]),b=R(3,8),h=pick([100,128,200,300]),a=27*e+b*e*h+2*h+h*27+27;
  return{q:`The flat model: an embedding of size ${e} for 27 characters, a context of ${b}, Linear(${b*e}, ${h}) with no bias, BatchNorm1d(${h}) with a gain and a bias, Tanh, and Linear(${h}, 27) with a bias. How many parameters does it have?`,a,
  ex:`27·${e} = ${27*e}; ${b*e}·${h} = ${b*e*h}; batchnorm 2·${h} = ${2*h}; ${h}·27 + 27 = ${h*27+27}. Total ${a}.`}}],
['dataset','Examples from one word',()=>{const L=R(3,9),b=R(3,8);
  return{q:`The dataset is built by sliding a window of ${b} characters along each name padded with the start token, and predicting every next character, including the end token. How many training examples does a name of ${L} letters give?`,a:L+1,
  ex:`One example per character to predict: the ${L} letters and then the end token, ${L+1}. The window size does not change the count.`}}],
['dataset','Splitting the words',()=>{const N=pick([32033,30000,25000,40000]),w=R(0,1),n1=Math.floor(0.8*N),n2=Math.floor(0.9*N);
  return{q:`The ${cm(N)} names are shuffled and split with n1 = int(0.8 × ${cm(N)}) and n2 = int(0.9 × ${cm(N)}): training words[:n1], validation words[n1:n2], test words[n2:]. How many names are in the ${w?'validation':'training'} split?`,a:w?n2-n1:n1,
  ex:`n1 = ${n1} and n2 = ${n2}. ${w?`Validation holds n2 − n1 = ${n2-n1}.`:`Training holds the first ${n1}.`}`}}]]},

{id:'2',t:'PyTorchifying the code: layers, containers and fun bugs',
q:[
['training and evaluation modes,batch normalization','Name the layer in the lecture\'s model whose forward pass differs between training and evaluation.',{w:['batchnorm','batch norm','batchnorm1d','batch normalization','batch normalisation','batch normalization layer','batchnorm layer']},'Training uses the batch\'s own mean and variance and updates running estimates. Evaluation uses the running estimates. Models with dropout also switch it off in evaluation.','wvn-wsshoo'],
['training and evaluation modes,batch normalization','You forget to switch to evaluation mode before sampling, so batchnorm sees a batch of 1 and computes its unbiased variance, dividing by <i>n</i> − 1. What number does it divide by?',{n:0},'n − 1 = 0, so the variance is 0/0 and the outputs are NaN. Even with the biased variance, a batch of one normalises every input to 0. The fix is to set training to False.'],
['layers,parameter count','model = Sequential([Embedding(27, 10), Flatten(), Linear(30, 200, bias=False), BatchNorm1d(200), Tanh(), Linear(200, 27)]). How many parameter tensors does model.parameters() return? The running mean and variance are buffers, not parameters.',{n:6},'Embedding 1, Flatten 0, Linear 1, BatchNorm1d 2 (γ and β), Tanh 0, Linear 2 (weight and bias).']],
g:[
['running statistics,batch normalization','Running mean update',()=>{const m=pick([0.1,0.01,0.001]),r=R(-20,20)/10,b=R(-20,20)/10,a=(1-m)*r+m*b;
  return{q:`A batchnorm layer keeps running_mean = (1 − momentum)·running_mean + momentum·batch_mean, with momentum ${m}. The running mean is ${M(r)} and this batch's mean is ${M(b)}. What is the running mean after the update? Give 4 significant figures.`,a:{n:a,tol:Math.abs(a)*2e-3+1e-9,show:sf(a,6)},
  ex:`${1-m} × ${M(r)} + ${m} × ${M(b)} = ${sf(a,6)}.`}}],
['running statistics,batch normalization','Running mean after many steps',()=>{const m=pick([0.1,0.01]),k=pick([10,50,100,500]),mu=pick([1,2,5,-3]),a=mu*(1-(1-m)**k);
  return{q:`A running mean starts at 0 and is updated with momentum ${m} every step. Every batch has mean ${M(mu)}. What is the running mean after ${k} steps? Give 4 significant figures.`,a:D(a),
  ex:`After k steps it is ${M(mu)}·(1 − ${1-m}<sup>${k}</sup>) = ${sf(a)}. With a small momentum it lags far behind, so evaluating too early uses poor estimates.`}}],
['tensor shapes,layers','Embedding and Flatten shapes',()=>{const B=pick([4,32,64]),T=R(3,8),e=pick([10,16,24]),w=R(0,1);
  return{q:`Embedding(27, ${e}) takes a batch of character indices of shape (${B}, ${T}), and Flatten() follows it. What is the shape of ${w?'the output of Flatten':'the output of the embedding'}? Give the sizes separated by commas.`,a:{l:w?[B,T*e]:[B,T,e]},
  ex:w?`The embedding gives (${B}, ${T}, ${e}); Flatten joins the last two: (${B}, ${T*e}).`:`Each index becomes a vector of ${e}: (${B}, ${T}, ${e}).`}}],
['initialisation,layers','Initial weight scale',()=>{const f=pick([30,80,100,136,200,256]),a=1/Math.sqrt(f);
  return{q:`The lecture's Linear layer draws its weights from a standard normal and divides them by √fan_in. For Linear(${f}, 68), what standard deviation do the weights have? Give 4 significant figures.`,a:D(a),
  ex:`1/√${f} = ${sf(a)}. With unit-variance inputs, each output then has variance about 1.`}}]]},

{id:'3',t:'WaveNet overview and a context of 8',
q:[
['receptive field,depth','Each layer fuses 2 neighbouring positions. To see a context of 16 characters, how many such layers do you need?',{n:4},'2<sup>4</sup> = 16. The receptive field doubles with each layer.','wvn-1357s0b'],
['context length','The flat model takes a context of 8 characters, each embedded in 10 dimensions, and crushes them all into its first layer at once. What is that first Linear layer\'s fan-in?',{n:80},'8 × 10 = 80 inputs in one step. WaveNet\'s idea is to fuse them gradually instead.'],
['wavenet','WaveNet (van den Oord et al., 2016) was built to generate what kind of data? Answer in a word or two.',{w:['audio','raw audio','speech','sound','waveforms','audio waveforms','raw audio waveforms']},'It models raw audio one sample at a time, each conditioned on all earlier samples. The lecture applies its structure to characters.'],
['wavenet','WaveNet quantises each audio sample with μ-law companding to 8 bits and predicts it with a softmax. How many classes does that softmax have?',{n:256},'2<sup>8</sup> = 256 values. A softmax over 65,536 classes for raw 16-bit audio would be far harder to learn.']],
g:[
['receptive field,depth','Receptive field',()=>{let k=R(2,4),L=R(2,5);return{q:`Each layer fuses ${k} neighbouring positions, and there are ${L} such layers. How many input characters does one output see?`,a:k**L,ex:`${k}<sup>${L}</sup> = ${k**L}.`}}],
['parameter count,context length','Lengthening the flat context',()=>{const e=pick([10,16,24]),h=pick([100,200,300]),b1=3,b2=pick([6,8,10,16]),a=(b2-b1)*e*h;
  return{q:`In the flat model, the context grows from ${b1} to ${b2} characters, with embeddings of size ${e} and a first layer of ${h} hidden units. How many parameters does this add?`,a,
  ex:`Only the first layer's weight grows, from ${b1*e} × ${h} to ${b2*e} × ${h}: (${b2} − ${b1}) × ${e} × ${h} = ${a}.`}}]]},

{id:'4',t:'Implementing WaveNet',
q:[
['hierarchical model,depth','With a context of 8 characters, each level fuses 2 neighbouring positions. How many FlattenConsecutive(2) levels does it take until one position remains?',{n:3},'8 → 4 → 2 → 1: three levels, log₂ 8.'],
['receptive field,hierarchical model','In the hierarchical model with a context of 8 and pairs fused at each level, how many characters does a unit of the first hidden level see?',{n:2},'The first level fuses two neighbouring embeddings, so it sees 2. The second sees 4, the third all 8.'],
['weight sharing,tensor shapes','In the matmul of a (32, 4, 20) tensor with a (20, 68) weight, the same weight is applied at each of the 4 positions. How many distinct weight matrices are used across the positions?',{n:1},'One. The matmul broadcasts over the batch and position dimensions, so every pair of characters is fused by the same weights, just as a convolution reuses its filter.']],
g:[
['flatten consecutive,tensor shapes','FlattenConsecutive shapes',()=>{const B=pick([4,32]),T=pick([4,8,16]),C=pick([10,24,68,128]),n=pick([2,2,4]).valueOf(),t=T/n,out=t===1?[B,n*C]:[B,t,n*C];
  return{q:`FlattenConsecutive(${n}) takes a tensor of shape (${B}, ${T}, ${C}) and joins each ${n} consecutive positions into one, then squeezes out the middle dimension if it has become 1. What shape comes out? Give the sizes separated by commas.`,a:{l:out},
  ex:`(${B}, ${T}/${n}, ${n}·${C}) = (${B}, ${t}, ${n*C})${t===1?', and the middle 1 is squeezed out':''}.`}}],
['tensor shapes,broadcasting','Matmul on three dimensions',()=>{const B=pick([4,32]),T=pick([2,4,8]),C=pick([20,136,256]),H=pick([68,128,200]);
  return{q:`A tensor of shape (${B}, ${T}, ${C}) is multiplied by a weight of shape (${C}, ${H}). What is the shape of the result? Give the sizes separated by commas.`,a:{l:[B,T,H]},
  ex:`Matrix multiplication acts on the last dimension and treats the leading ones as batch dimensions: (${B}, ${T}, ${H}).`}}],
['parameter count,hierarchical model','Parameters of the hierarchical model',()=>{const e=pick([10,16,24]),h=pick([68,100,128]),a=hier(e,h,3,2);
  return{q:`The hierarchical model: Embedding(27, ${e}), then three levels of FlattenConsecutive(2), Linear without bias, BatchNorm1d(${h}) with a gain and a bias, and Tanh, and finally Linear(${h}, 27) with a bias. The first level's Linear is (${2*e}, ${h}); the others are (${2*h}, ${h}). How many parameters?`,a,
  ex:`27·${e} = ${27*e}; ${2*e}·${h} + 2·${h} = ${2*e*h+2*h}; twice ${2*h}·${h} + 2·${h} = ${2*h*h+2*h}; ${h}·27 + 27 = ${27*h+27}. Total ${a}.`}}],
['tensor shapes,hierarchical model','Shape after the first fuse',()=>{const B=pick([4,32]),e=pick([10,24]),h=pick([68,128]),k=R(1,2);
  const s=k===1?[B,4,2*e]:[B,4,h];
  return{q:`A batch of ${B} contexts of 8 characters goes into Embedding(27, ${e}), then FlattenConsecutive(2)${k===2?`, then Linear(${2*e}, ${h}, bias=False)`:''}. What shape comes out? Give the sizes separated by commas.`,a:{l:s},
  ex:k===1?`(${B}, 8, ${e}) becomes (${B}, 4, ${2*e}).`:`(${B}, 8, ${e}) becomes (${B}, 4, ${2*e}), and the Linear maps the last dimension to ${h}: (${B}, 4, ${h}).`}}]]},

{id:'5',t:'Training WaveNet and the BatchNorm1d bug',
q:[
['batch normalization,tensors','Batchnorm on activations of shape (32, 4, 68) should treat each of the 68 channels as one feature and every batch element and position as a sample of it. How many means does it compute?',{n:68},'Mean over dimensions 0 and 1 gives 68 means, each over 32 × 4 = 128 numbers.','wvn-dti0hy'],
['tensor shapes,batch normalization','x has shape (32, 4, 68). What is the shape of x.mean((0, 1), keepdim=True)? Give the sizes separated by commas.',{l:[1,1,68]},'Reducing over dimensions 0 and 1 with keepdim leaves them as 1s: (1, 1, 68), which broadcasts against x.']],
g:[
['batch normalization','Samples per batchnorm statistic',()=>{const B=pick([32,64]),T=pick([2,4,8]),C=pick([68,128]);
  return{q:`After the fix, batchnorm on activations of shape (${B}, ${T}, ${C}) averages over the batch and position dimensions. How many numbers go into each mean?`,a:B*T,
  ex:`Each channel's mean is over ${B} × ${T} = ${B*T} values.`}}],
['batch normalization,broadcasting','Shape of the buggy running mean',()=>{const B=pick([32,64]),T=pick([2,4,8]),C=pick([68,128]);
  return{q:`The buggy BatchNorm1d took the mean over dimension 0 only, with keepdim, on activations of shape (${B}, ${T}, ${C}). Broadcasting hid the mistake. How many running means did it keep?`,a:T*C,
  ex:`The mean has shape (1, ${T}, ${C}): ${T*C} means, one per position and channel, each from only ${B} numbers, instead of ${C}.`}}],
['batch normalization','Mean over two dimensions',()=>{const x=[[R(-5,5),R(-5,5)],[R(-5,5),R(-5,5)]],w=R(0,1),p=R(0,1),a=w?(x[0][p]+x[1][p])/2:sum(x.flat())/4;
  return{q:`Activations of shape (2, 2, 1) (batch, position, channel) hold, for example 1, the values ${M(x[0][0])}, ${M(x[0][1])} at positions 1 and 2, and for example 2 the values ${M(x[1][0])}, ${M(x[1][1])}. ${w?`The buggy batchnorm averages over dimension 0 only. What mean does it use at position ${p+1}?`:'The fixed batchnorm averages over dimensions 0 and 1. What is the channel\'s mean?'}`,a:{n:a,tol:1e-9},
  ex:w?`Over the batch at position ${p+1}: (${M(x[0][p])} + ${M(x[1][p])})/2 = ${M(a)}.`:`All four values: (${x.flat().map(M).join(' + ')})/4 = ${M(a)}.`}}],
['running statistics,batch normalization','Running variance update',()=>{const m=pick([0.1,0.01]),r=pick([0.5,1,2,4]),b=pick([0.25,1.5,3,6]),a=(1-m)*r+m*b;
  return{q:`A batchnorm layer's running variance is ${r}. A training batch has variance ${b}, and the momentum is ${m}. What is the running variance after the update? Give 4 significant figures.`,a:D(a),
  ex:`(1 − ${m}) × ${r} + ${m} × ${b} = ${sf(a)}.`}}]]},

{id:'6',t:'Scaling up WaveNet and the experimental harness',
q:[
['experiments,validation','Two changes each lower the validation loss by 0.003 on one run, and runs with different seeds differ by about 0.01. Should you treat the gain as noise or as an improvement? Answer noise or improvement.',{w:['noise','as noise','treat it as noise']},'Variation from run to run is larger than the gain. Repeat with other seeds before believing a small improvement.','wvn-181v553'],
['parameter count,hierarchical model','The lecture scales the hierarchical model up to embeddings of 24 and 128 hidden units, with three fuse-by-2 levels as before. How many parameters does it have?',{n:76579},'27·24 = 648; 48·128 + 256 = 6400; twice 256·128 + 256 = 33,024; 128·27 + 27 = 3483. Total 76,579.'],
['validation,experiments','You choose hyperparameters on the validation split and keep the test split to report the final result. How many times should the test split be evaluated?',{n:1,alt:['once']},'Once, at the end. Every extra look lets your choices fit the test set, and it stops being an honest estimate.']],
g:[
['experiments','Size of a grid search',()=>{const k=pick([3,4,5]),m=pick([2,3,4]),t=pick([5,10,20]),a=k**m*t;
  return{q:`You try ${k} values for each of ${m} hyperparameters, every combination, and a run takes ${t} minutes. How many minutes does the whole grid take?`,a,
  ex:`${k}<sup>${m}</sup> = ${k**m} runs × ${t} minutes = ${a}. Grids grow fast, which is why a harness and a log of runs matter.`}}],
['experiments','Seeds needed for a small difference',()=>{const s=pick([0.01,0.02]),k=pick([4,16,25,100]),a=s/Math.sqrt(k);
  return{q:`Validation losses from runs with different seeds have standard deviation ${s}. If you average ${k} seeds, what is the standard deviation of that average? Give 4 significant figures.`,a:D(a),
  ex:`${s}/√${k} = ${sf(a)}. To trust a gain of a few thousandths, you need either more seeds or a bigger gain.`}}],
['training budget','Examples seen in training',()=>{const s=pick([100000,200000,300000]),B=pick([32,64,128]);
  return{q:`Training runs for ${cm(s)} steps with minibatches of ${B}. How many examples, counting repeats, does the model see?`,a:s*B,
  ex:`${cm(s)} × ${B} = ${cm(s*B)}.`}}]]},

{id:'7',t:'WaveNet with dilated causal convolutions',
q:[
['dilated convolution,receptive field','WaveNet stacks causal convolutions of kernel size 2 with dilations 1, 2, 4 and 8. How many input samples does one output see?',{n:16},'1 + (2 − 1)(1 + 2 + 4 + 8) = 16. Doubling the dilation each layer grows the receptive field exponentially with depth, and no output depends on a later input.','wvn-fcyrhf'],
['causal convolution','In a causal convolution, the output at time step <i>t</i> = 10 may depend on inputs up to which time step at the latest?',{n:10},'Causal means no peeking: the output at t depends only on inputs at t and earlier, so a model can be trained on every position at once and still generate one sample at a time.'],
['dilated convolution,receptive field','Without dilation, how many stacked causal convolutions of kernel size 2 would it take to see 1024 samples?',{n:1023},'Each undilated layer adds one sample: 1 + L = 1024 gives L = 1023. Dilations 1, 2, …, 512 do it in 10 layers.'],
['dilated convolution','A causal convolution with kernel size 2 and dilation 4 computes its output at time <i>t</i> from the inputs at <i>t</i> and at <i>t</i> − <i>d</i>. What is <i>d</i>?',{n:4},'A dilation of 4 skips 3 samples between the two taps: t and t − 4.']],
g:[
['dilated convolution,receptive field','Receptive field of a dilated stack',()=>{const k=pick([2,2,3]),L=R(3,10),a=1+(k-1)*(2**L-1);
  return{q:`A stack of ${L} causal convolutions with kernel size ${k} has dilations 1, 2, 4, …, ${2**(L-1)}. How many input samples does one output see?`,a,
  ex:`Each layer adds (kernel − 1) × dilation: 1 + ${k-1} × (1 + 2 + … + ${2**(L-1)}) = 1 + ${k-1} × ${2**L-1} = ${a}.`}}],
['dilated convolution,receptive field','Repeated dilation blocks',()=>{const L=pick([8,9,10]),b=R(2,5),a=1+b*(2**L-1);
  return{q:`As in WaveNet, a block of kernel-size-2 causal convolutions with dilations 1, 2, …, ${2**(L-1)} is repeated ${b} times. How many input samples does one output see?`,a,
  ex:`Each block adds 1 + 2 + … + ${2**(L-1)} = ${2**L-1}, so 1 + ${b} × ${2**L-1} = ${a}.`}}]]},

{id:'8',t:'torch.nn and the development process',
q:[
['torch.nn,batch normalization','torch.nn.BatchNorm1d takes 3-dimensional inputs as (N, C, L), with the channels in dimension 1, and averages over the other two. Counting from 0, which dimension does it not average over?',{n:1},'It keeps one statistic per channel, dimension 1, and averages over N and L. The lecture\'s own layer puts channels last, which is why it averages over dimensions 0 and 1.'],
['dilated convolution,torch.nn','FlattenConsecutive(2) followed by a Linear on the joined pairs equals a 1-dimensional convolution with kernel size 2 applied with what stride?',{n:2},'Each output position uses two new inputs and the windows do not overlap: kernel 2, stride 2. At the next level the same holds on the coarser sequence.'],
['validation,experiments','To choose between two runs, do you compare their training loss or their validation loss? Answer training or validation.',{w:['validation','validation loss','val','val loss','dev','dev loss']},'The training loss rewards memorising. The validation loss estimates how the model does on names it has not seen.']],
g:[
['torch.nn,tensor shapes','Shape of an nn.Linear weight',()=>{const i=pick([20,48,136,256]),o=pick([27,68,128,200]);
  return{q:`torch.nn.Linear(${i}, ${o}) stores its weight as (out_features, in_features) and computes x·Wᵀ + b. What is the shape of its weight? Give the sizes separated by commas.`,a:{l:[o,i]},
  ex:`(${o}, ${i}). The lecture's own Linear stores (fan_in, fan_out) = (${i}, ${o}) and computes x·W; both hold ${i*o} weights.`}}],
['torch.nn,parameter count','Parameters of a convolution',()=>{const C=pick([10,24,68]),H=pick([68,128]),k=pick([2,3]),b=R(0,1),a=H*C*k+(b?H:0);
  return{q:`torch.nn.Conv1d(${C}, ${H}, kernel_size=${k}${b?'':', bias=False'}): how many parameters does it have?`,a,
  ex:`Each of the ${H} output channels has a ${C} × ${k} filter${b?' and a bias':''}: ${H}·${C}·${k}${b?` + ${H}`:''} = ${a}.`}}],
['validation','Picking a checkpoint',()=>{const v=Array.from({length:5},()=>2+R(0,40)/1000);const i=v.indexOf(Math.min(...v));
  return{q:`Validation losses at checkpoints 1 to 5 were ${v.map(x=>x.toFixed(3)).join(', ')}. Which checkpoint should you keep?`,a:i+1,
  ex:`The lowest validation loss is ${v[i].toFixed(3)}, at checkpoint ${i+1}.`}}]]});

const FIN={q:[
['batch normalization,broadcasting','Activations have shape (32, 8, 68). The buggy batchnorm (mean over dimension 0 only) and the fixed one (dimensions 0 and 1) each average some numbers into each mean. How many times more numbers does the fixed one use per mean?',{n:8},'The fixed one uses 32 × 8 = 256 numbers per mean, the buggy one 32: eight times as many, for a much steadier estimate.'],
['training and evaluation modes,batch normalization','A batchnorm layer left in training mode gets a batch of one example and uses the biased variance with ε = 10<sup>−5</sup>, γ = 2 and β = 0.3. Whatever the input, what does it output?',{n:0.3},'The batch mean is the input itself, so x − mean = 0 and x̂ = 0, and the output is β = 0.3 for every input: sampling would ignore the context.'],
['torch.nn,dilated convolution','How many more parameters does torch.nn.Conv1d(C, H, kernel_size=2, bias=False) have than a Linear(2C, H) without bias applied to joined pairs?',{n:0},'Both hold 2·C·H weights. The convolution is the same layer slid along the sequence.'],
['validation,experiments','You try 50 configurations and keep the one with the lowest validation loss. As an estimate of how it will do on new data, is that best validation loss optimistic or pessimistic? Answer optimistic or pessimistic.',{w:['optimistic','too optimistic','optimistically biased']},'Picking the minimum of 50 noisy numbers favours a lucky one. That is why a test split, used once, reports the final number.'],
['torch.nn,tensor shapes','torch.nn.Embedding(27, 24) stores one row per character. What is the shape of its weight? Give the sizes separated by commas.',{l:[27,24]},'One 24-dimensional vector for each of the 27 characters.'],
['wavenet','Without μ-law companding, predicting raw 16-bit audio samples with a softmax would need how many classes?',{n:65536},'2<sup>16</sup> = 65,536. Companding to 8 bits brings it down to 256.'],
['causal convolution,receptive field','A stack of kernel-size-2 causal convolutions with dilations 1, 2 and 4. The output at time step 20 depends on inputs from which earliest time step?',{n:13},'The receptive field is 1 + 1 + 2 + 4 = 8 samples, ending at 20: steps 13 to 20.']],
g:[
['receptive field,hierarchical model','Mixed fuse factors',()=>{const f=[pick([2,3,4]),pick([2,3]),pick([2,4])],a=f[0]*f[1]*f[2];
  return{q:`A hierarchical model has three levels: the first fuses ${f[0]} neighbouring positions, the second ${f[1]}, the third ${f[2]}. How long a context does one output cover?`,a,
  ex:`The fusing multiplies: ${f.join(' × ')} = ${a}.`}}],
['dilated convolution,receptive field','Dilations growing by the kernel size',()=>{const k=pick([3,4]),L=R(2,4),ds=Array.from({length:L},(_,i)=>k**i),a=1+(k-1)*sum(ds);
  return{q:`Causal convolutions with kernel size ${k} are stacked with dilations ${ds.join(', ')}. How many input samples does one output see?`,a,
  ex:`1 + (${k} − 1)(${ds.join(' + ')}) = ${a}, which is ${k}<sup>${L}</sup>: the windows tile the input exactly.`}}],
['parameter count,hierarchical model','A hierarchy that fuses fours',()=>{const e=pick([10,16]),h=pick([64,100,128]),a=hier(e,h,2,4);
  return{q:`A context of 16 is fused 4 at a time in two levels: Embedding(27, ${e}), FlattenConsecutive(4), Linear(${4*e}, ${h}, bias=False), BatchNorm1d(${h}), Tanh, FlattenConsecutive(4), Linear(${4*h}, ${h}, bias=False), BatchNorm1d(${h}), Tanh, Linear(${h}, 27). Count the parameters, with a gain and a bias in each batchnorm and a bias in the last Linear.`,a,
  ex:`27·${e} + ${4*e}·${h} + ${2*h} + ${4*h}·${h} + ${2*h} + ${h}·27 + 27 = ${a}.`}}],
['tensor shapes,flatten consecutive','Shape inside the hierarchy',()=>{const B=pick([4,32]),e=pick([10,24]),h=pick([68,128]),st=R(1,2);
  return{q:`A batch of ${B} contexts of 8 characters goes through Embedding(27, ${e}) and two full levels of FlattenConsecutive(2), Linear (to ${h}), BatchNorm1d and Tanh, and then the third FlattenConsecutive(2)${st===2?' and its Linear(' + 2*h + ', ' + h + ')':''}. What is the shape at that point? Give the sizes separated by commas.`,a:{l:st===2?[B,h]:[B,2*h]},
  ex:`After two levels: (${B}, 2, ${h}). Joining the last pair gives (${B}, 1, ${2*h}), squeezed to (${B}, ${2*h})${st===2?`, and the Linear gives (${B}, ${h})`:''}.`}}],
['running statistics,batch normalization','Running mean after two updates',()=>{const m=pick([0.1,0.2]),r=pick([0,1,2]),b1=pick([1,3,5]),b2=pick([-1,2,4]),a=(1-m)*((1-m)*r+m*b1)+m*b2;
  return{q:`A running mean is ${r}, the momentum is ${m}, and two training batches have means ${b1} and then ${M(b2)}. What is the running mean after both? Give 4 significant figures.`,a:D(a),
  ex:`After the first: ${sf((1-m)*r+m*b1)}. After the second: ${1-m} × ${sf((1-m)*r+m*b1)} + ${m} × ${M(b2)} = ${sf(a)}.`}}],
['training and evaluation modes,running statistics','Batchnorm in evaluation mode',()=>{const mu=pick([0,0.5,-1,2]),v=pick([1,4,0.25]),g=pick([1,2,0.5]),b=pick([0,1,-0.5]),x=pick([1,2.5,-2,3]),a=g*(x-mu)/Math.sqrt(v)+b;
  return{q:`In evaluation mode, a batchnorm unit has running mean ${M(mu)} and running variance ${v} (take ε = 0), with γ = ${g} and β = ${M(b)}. What does it output for the input ${M(x)}?`,a:{n:a,tol:1e-6,show:sf(a)},
  ex:`γ(x − mean)/√var + β = ${g} × (${M(x)} − ${M(mu)})/${Math.sqrt(v)} + ${M(b)} = ${sf(a)}. The batch plays no part.`}}],
['dataset','Splitting a dataset',()=>{const N=pick([10000,25000,32033,50000]),p=pick([[0.9,0.95],[0.7,0.85],[0.6,0.8]]),n1=Math.floor(p[0]*N),n2=Math.floor(p[1]*N);
  return{q:`${cm(N)} shuffled names are cut at int(${p[0]} × ${cm(N)}) and int(${p[1]} × ${cm(N)}) into training, validation and test. How many names are in the test split?`,a:N-n2,
  ex:`The second cut is at ${n2}, so the test split has ${N} − ${n2} = ${N-n2}.`}}],
['loss curves','Which steps a smoothed point covers',()=>{const k=pick([100,500,1000]),j=R(2,150);
  return{q:`Per-step losses are numbered from step 0 and averaged in consecutive groups of ${k}, and the points are numbered from 0. Which step is the first in point number ${j}?`,a:j*k,
  ex:`Point j covers steps j·${k} to j·${k} + ${k-1}: point ${j} starts at step ${j*k}.`}}],
['initialisation','Kaiming scale for tanh',()=>{const f=pick([30,80,136,200,256]),a=(5/3)/Math.sqrt(f);
  return{q:`With tanh after it, Kaiming initialisation scales a layer's standard-normal weights by the gain 5/3 divided by √fan_in. What standard deviation does it give a layer with fan_in ${f}? Give 4 significant figures.`,a:D(a),
  ex:`(5/3)/√${f} = ${sf(a)}. The gain makes up for tanh squashing its inputs.`}}],
['experiments','Seeds needed to resolve a difference',()=>{const s=pick([0.01,0.02,0.03]),t=pick([0.002,0.005]),a=Math.ceil((s/t)**2-1e-9);
  return{q:`Runs with different seeds have validation losses with standard deviation ${s}. How many seeds must you average so that the standard deviation of the average is at most ${t}?`,a,
  ex:`${s}/√k ≤ ${t} needs k ≥ (${s}/${t})² = ${sf((s/t)**2)}, so ${a} seeds.`}}],
['training budget','Steps for a number of epochs',()=>{const N=pick([160000,182000,200000,256000]),B=pick([32,64,100,128]),E=pick([2,5,10]),a=Math.ceil(N/B)*E;
  return{q:`The training split has ${cm(N)} examples. An epoch goes once through all of them in minibatches of ${B}, the last one smaller if needed. How many steps do ${E} epochs take?`,a,
  ex:`⌈${cm(N)}/${B}⌉ = ${Math.ceil(N/B)} steps per epoch, times ${E}: ${a}.`}}],
['weight sharing,tensor shapes','Vector-matrix products in a shared layer',()=>{const B=pick([32,64]),T=pick([2,4]),C=pick([136,256]),H=pick([68,128]);
  return{q:`A (${B}, ${T}, ${C}) tensor is multiplied by one (${C}, ${H}) weight. How many vector-matrix products, one ${C}-vector times the weight, does that make?`,a:B*T,
  ex:`One for each batch element and position: ${B} × ${T} = ${B*T}, all with the same weight.`}}],
['receptive field,depth','Levels for a given context',()=>{const k=pick([2,3,4]),L=R(2,5),c=k**L;
  return{q:`Every level of a hierarchical model fuses ${k} neighbouring positions. How many levels does it take for one output to cover a context of ${c}?`,a:L,
  ex:`${k}<sup>${L}</sup> = ${c}, so log<sub>${k}</sub> ${c} = ${L} levels.`}}],
['batch normalization','Batchnorm statistics over two dimensions',()=>{const x=[[R(0,9),R(0,9),R(0,9)],[R(0,9),R(0,9),R(0,9)]],a=sum(x.flat())/6;
  return{q:`A channel of activations of shape (2, 3, 1) holds ${mat2(x)} (one row per batch element, one entry per position). The batchnorm mean is taken over the batch and position dimensions together. What is it? Give 4 significant figures.`,a:D(a),
  ex:`Six values summing to ${sum(x.flat())}: ${sum(x.flat())}/6 = ${sf(a)}.`}}]]};
function mat2(A){return'['+A.map(r=>'['+r.join(', ')+']').join(', ')+']'}

course('wvn',{fresh:1,secs:SECS,fin:FIN});}
