// Attention and a small GPT, by the chapters of Karpathy's lecture "Let's build GPT: from scratch, in code, spelled out",
// with sections 3.1 to 3.5 of Vaswani et al. (2017), "Attention Is All You Need".
// The lecture's 30 chapters are grouped into its natural parts: data, the bigram baseline, the averaging trick, self-attention,
// the notes on attention, the transformer block, scaling up, and the closing survey.
// Each section has a quiz of typed problems (shapes, parameter counts, attention arithmetic); the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−'),sf=(x,d=4)=>M(+(+x).toPrecision(d)),pick=a=>a[R(0,a.length-1)];
const D=v=>{if(Math.abs(v)<1e-12)v=0;return{n:v,tol:Math.abs(v)*2e-3+1e-12,show:sf(v)}};
const sum=a=>a.reduce((s,x)=>s+x,0),cm=n=>n.toLocaleString('en'),vec=v=>'('+v.map(M).join(', ')+')';
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i])),soft=z=>{const m=Math.max(...z),e=z.map(x=>Math.exp(x-m)),s=sum(e);return e.map(x=>x/s)};
// parameters of the lecture's GPT: vocabulary V, width C, block size T, L blocks
const gptN=(V,C,T,L)=>V*C+T*C+L*(3*C*C+C*C+C+8*C*C+5*C+4*C)+2*C+C*V+V;
SECS.push(
{id:'1',t:'Reading the data, tokenization and the train/val split',
q:[
['tokenization','The lecture\'s tiny Shakespeare text has how many distinct characters, which become its vocabulary?',{n:65},'65: the 52 upper- and lower-case letters, plus newline, space, the digit 3 and the punctuation ! $ & \' , - . : ; ?. Each character is one token.'],
['tokenization','GPT-2\'s byte-pair-encoding tokenizer, which the lecture mentions as the alternative to characters, has a vocabulary of how many tokens?',{n:50257},'50,257 subword tokens. Bigger vocabularies give shorter sequences; characters give 65 tokens and long sequences.'],
['tokenization','How many distinct characters, counting the space, are in the string "to be or not to be"?',{n:7},'t, o, space, b, e, r and n: 7.']],
g:[
['tokenization','Encoding characters',()=>{const al=pick(['adeht','aeilmnst','abcdeor']).split(''),L=R(3,5),w=Array.from({length:L},()=>pick(al)).join('');
  return{q:`A character tokenizer sorts the characters it has seen, ${al.join(', ')}, and numbers them from 0. Encode the string "${w}". Give the integers separated by commas.`,a:{l:[...w].map(c=>al.indexOf(c))},
  ex:`${al.map((c,i)=>c+' → '+i).join(', ')}. So "${w}" becomes ${[...w].map(c=>al.indexOf(c)).join(', ')}.`}}],
['tokenization','Decoding integers',()=>{const al=pick(['aeilmnst','abdeor','ehlnot']).split(''),L=R(3,5),idx=Array.from({length:L},()=>R(0,al.length-1)),w=idx.map(i=>al[i]).join('');
  return{q:`A character tokenizer numbers its sorted characters ${al.join(', ')} from 0. Decode ${idx.join(', ')} into a string.`,a:{w:[w]},
  ex:`${idx.map(i=>i+' → '+al[i]).join(', ')}: "${w}".`}}],
['train/val split','Size of the validation split',()=>{const N=pick([1115394,1000000,500000,2400000]),w=R(0,1),n=Math.floor(0.9*N);
  return{q:`The encoded text has ${cm(N)} tokens. The first int(0.9 × ${cm(N)}) go to training and the rest to validation. How many tokens are in the ${w?'validation':'training'} split?`,a:w?N-n:n,
  ex:`int(0.9 × ${cm(N)}) = ${cm(n)}${w?`, so validation has ${cm(N)} − ${cm(n)} = ${cm(N-n)}`:''}. Validation is the end of the text, not a random sample, so it really is unseen.`}}]]},

{id:'2',t:'The data loader: batches of chunks',
q:[
['data loader','Chunks start at ix = randint(0, len(data) − block_size), where the upper end is excluded, and each takes x = data[ix : ix + block_size] and y = data[ix + 1 : ix + block_size + 1]. With 1000 tokens and block size 8, what is the largest start that can be drawn?',{n:991},'The largest drawn value is 1000 − 8 − 1 = 991, and then y ends at index 999, the last token.']],
g:[
['data loader','Examples in a chunk',()=>{const b=pick([4,8,16,32,256]);
  return{q:`A chunk of block_size + 1 = ${b+1} consecutive tokens is taken from the text. How many next-token examples does it hold, with contexts of every length from 1 up?`,a:b,
  ex:`Each of the first ${b} tokens is a context end, with the following token as its target: ${b} examples, with contexts 1 to ${b} long. The model sees short contexts too, which it needs for generating from little.`}}],
['data loader','Examples in a batch',()=>{const B=pick([4,32,64]),T=pick([8,32,256]);
  return{q:`A batch holds ${B} chunks with block size ${T}. How many next-token predictions does one batch train on?`,a:B*T,
  ex:`Every position of every chunk is a prediction: ${B} × ${T} = ${B*T}.`}}],
['data loader','Targets of a chunk',()=>{const d=Array.from({length:10},()=>R(0,64)),i=R(0,4),T=4;
  return{q:`data = (${d.join(', ')}), indexed from 0. With block size ${T} and start ${i}, x = data[${i} : ${i+T}] and y = data[${i+1} : ${i+T+1}]. What is y? Give the integers separated by commas.`,a:{l:d.slice(i+1,i+T+1)},
  ex:`y is x shifted one place: (${d.slice(i+1,i+T+1).join(', ')}). The target at each position is the token after it.`}}],
['data loader','Context of a target',()=>{const T=pick([8,16]),t=R(0,T-1);
  return{q:`In a chunk with block size ${T}, the target y[${t}] (counting from 0) is predicted from x[0] up to x[${t}]. How many tokens of context is that?`,a:t+1,
  ex:`x[0] to x[${t}] is ${t+1} tokens.`}}]]},

{id:'3',t:'The bigram baseline: model, loss, generation and training',
q:[
['initial loss,cross entropy','Before training, if the bigram model spread its probability evenly over the 65 characters, what would its loss be? Give 4 significant figures.',{n:Math.log(65),tol:2e-3,show:'ln 65 ≈ 4.174'},'−ln(1/65) = ln 65 ≈ 4.174. The lecture\'s untrained model starts somewhat higher, near 4.8, because its random logits are not quite uniform.'],
['bigram model','In the bigram model, the logits for the next token depend on how many of the preceding tokens?',{n:1},'Only the current token: its row of the embedding table is the logits. Everything later in the lecture is about letting tokens see further back.'],
['generation,tensor shapes','When generating, the model computes logits of shape (1, <i>T</i>, 65) and keeps logits[:, −1, :]. What shape is that? Give the sizes separated by commas.',{l:[1,65]},'The last time step\'s logits for each of the B = 1 sequences: (1, 65), turned into probabilities and sampled.']],
g:[
['bigram model,parameter count','Size of the bigram table',()=>{const V=pick([27,65,100,256]);
  return{q:`The bigram model is one embedding table, nn.Embedding(${V}, ${V}): each token's row is read directly as the logits for the next token. How many parameters does it have?`,a:V*V,
  ex:`${V} × ${V} = ${V*V}.`}}],
['tensor shapes,cross entropy','Reshaping logits for cross entropy',()=>{const B=pick([4,32,64]),T=pick([8,32,256]),C=65,w=R(0,1);
  return{q:`Logits have shape (${B}, ${T}, ${C}) and targets (${B}, ${T}). PyTorch's cross_entropy wants the classes in the second dimension, so the lecture views ${w?'the targets as one dimension':'the logits as two dimensions'}. What shape ${w?'do the targets':'does it'} become? Give the sizes separated by commas.`,a:{l:w?[B*T]:[B*T,C]},
  ex:w?`(${B*T}): one target per prediction.`:`(${B} × ${T}, ${C}) = (${B*T}, ${C}): one row of logits per prediction.`}}],
['evaluation','Averaging the evaluation loss',()=>{const s=pick([0.05,0.1,0.2]),n=pick([100,200,400]),a=s/Math.sqrt(n);
  return{q:`estimate_loss averages the loss over ${n} random batches. If single-batch losses have standard deviation ${s} and are independent, what is the standard deviation of the average? Give 4 significant figures.`,a:D(a),
  ex:`${s}/√${n} = ${sf(a)}. A single batch's loss is too noisy to compare training and validation.`}}],
['generation,softmax','Sampling from logits',()=>{const z=[R(-1,2),R(-1,2),R(-1,2)],k=R(0,2),p=soft(z);
  return{q:`At one step the model gives logits ${vec(z)} for a vocabulary of three tokens, and generation samples from their softmax. What is the probability that token ${k+1} is sampled? Give 4 significant figures.`,a:D(p[k]),
  ex:`Softmax: (${p.map(x=>sf(x)).join(', ')}). Token ${k+1} has probability ${sf(p[k])}.`}}]]},

{id:'4',t:'The mathematical trick: weighted aggregation by matrix multiply',
q:[
['causal mask,language models','With a causal mask, how many positions, counting itself, can the token at position 5 attend to? Count positions from 1.',{n:5},'Positions 1 to 5. Masking the future lets each position predict its next token without seeing it, so one sequence of length T trains T predictions at once.','gpt-1cesouk'],
['weighted aggregation,softmax','Row 4 of the score matrix is (0, 0, 0, 0, −∞, −∞, −∞, −∞): zero for the allowed positions and −∞ for the future. After the softmax, what weight does each of the 4 allowed positions get?',{n:0.25},'e<sup>0</sup> = 1 four times and e<sup>−∞</sup> = 0, so each gets 1/4: a plain average of the past. Learned scores will make the weights unequal.']],
g:[
['weighted aggregation','Running average of the past',()=>{const x=Array.from({length:5},()=>R(-5,9)),t=R(1,4),a=sum(x.slice(0,t+1))/(t+1);
  return{q:`A sequence has one number per position: ${vec(x)}. Version 1 replaces each position with the average of itself and everything before it. What value does position ${t+1} get? Give 4 significant figures.`,a:{n:a,tol:Math.abs(a)*2e-3+1e-9,show:sf(a)},
  ex:`(${x.slice(0,t+1).map(M).join(' + ')})/${t+1} = ${sf(a)}.`}}],
['weighted aggregation,causal mask','Entry of the averaging matrix',()=>{const T=pick([4,8]),i=R(1,T),j=R(1,T),a=j<=i?1/i:0;
  return{q:`wei = tril(ones(${T}, ${T})), then each row is divided by its sum, so that wei @ x averages the past. Counting from 1, what is the entry in row ${i}, column ${j}?`,a:{n:a,show:a?MATH.frac(1,i):'0'},
  ex:j<=i?`Row ${i} has ones in its first ${i} columns, so each becomes 1/${i}.`:`Column ${j} is after row ${i}, in the future, so it is 0.`}}],
['causal mask,softmax','Softmax with a mask',()=>{const s=[R(-2,2),R(-2,2),R(-2,2)],j=R(0,2),p=soft(s);
  return{q:`Row 3 of the score matrix is (${s.map(M).join(', ')}, −∞, −∞, …), the future masked to −∞. After the softmax, what weight does position ${j+1} get? Give 4 significant figures.`,a:D(p[j]),
  ex:`Only the first three take part: softmax(${s.map(M).join(', ')}) = (${p.map(x=>sf(x)).join(', ')}).`}}],
['weighted aggregation','Matrix multiply as aggregation',()=>{const W=[[1,0,0],[R(1,3)/4,0,0],[R(0,2)/4,R(0,2)/4,0]];W[1][1]=1-W[1][0];W[2][2]=1-W[2][0]-W[2][1];const x=[R(-5,9),R(-5,9),R(-5,9)],i=R(1,2),a=dot(W[i],x);
  return{q:`wei = [[${W[0].join(', ')}], [${W[1].join(', ')}], [${W[2].join(', ')}]] and x = (${x.map(M).join(', ')}), one number per position. What is entry ${i+1} of wei @ x?`,a:{n:a,tol:1e-6,show:sf(a)},
  ex:`Row ${i+1} of wei weights the positions: ${W[i].map((w,k)=>w+'·'+M(x[k])).join(' + ')} = ${sf(a)}.`}}],
['causal mask','Masked entries',()=>{const T=pick([4,8,16,32,256]);
  return{q:`A causal mask on a ${T} × ${T} score matrix sets every entry above the diagonal to −∞. How many entries is that?`,a:T*(T-1)/2,
  ex:`T(T − 1)/2 = ${T}·${T-1}/2 = ${T*(T-1)/2}. The rest, ${T*(T+1)/2} including the diagonal, are allowed.`}}]]},

{id:'5',t:'Positional encoding and self-attention',
q:[
['attention,inner product','A position may attend to positions 1 and 2 only. Its query is (1, 0); the keys of positions 1 and 2 are (2, 0) and (0, 1). With head size 2, scores are divided by √2. What weight does it give position 1? Give 4 significant figures.',{n:1/(1+Math.exp(-Math.SQRT2)),tol:2e-3,show:'0.8044'},'Scores q·k are 2 and 0, scaled to 1.414 and 0. Softmax gives e<sup>1.414</sup>/(e<sup>1.414</sup> + 1) ≈ 0.804. Queries ask, keys advertise, and the softmax turns matches into weights.','gpt-1j4tj1h'],
['position embeddings,broadcasting','x = tok_emb + pos_emb, where tok_emb has shape (4, 8, 32) and pos_emb, from the position table, has shape (8, 32). What is the shape of x? Give the sizes separated by commas.',{l:[4,8,32]},'The position embeddings broadcast across the batch: every sequence gets the same vector added at position t.']],
g:[
['attention,softmax','Attention weights from queries and keys',()=>{const r=()=>R(-2,2),q=[r(),r()],K=[[r(),r()],[r(),r()],[r(),r()]],j=R(0,2),s=K.map(k=>dot(q,k)/Math.SQRT2),p=soft(s);
  return{q:`The last of three positions has query ${vec(q)}. The keys of positions 1, 2 and 3 are ${K.map(vec).join(', ')}. Head size is 2, so scores are divided by √2. What attention weight goes to position ${j+1}? Give 4 significant figures.`,a:D(p[j]),
  ex:`q·k = (${K.map(k=>M(dot(q,k))).join(', ')}), divided by √2 = (${s.map(x=>sf(x,3)).join(', ')}); softmax gives (${p.map(x=>sf(x)).join(', ')}).`}}],
['attention','Attention output',()=>{const w=pick([[0.5,0.25,0.25],[0.2,0.3,0.5],[0.1,0.6,0.3],[0.7,0.2,0.1]]),v=[[R(-4,4),R(-4,4)],[R(-4,4),R(-4,4)],[R(-4,4),R(-4,4)]],c=R(0,1),a=w[0]*v[0][c]+w[1]*v[1][c]+w[2]*v[2][c];
  return{q:`A position's attention weights over three positions are (${w.join(', ')}), and their values are ${v.map(vec).join(', ')}. What is component ${c+1} of its output?`,a:{n:a,tol:1e-6,show:sf(a)},
  ex:`The output is the weighted sum of the values: ${w.map((x,i)=>x+'·'+M(v[i][c])).join(' + ')} = ${sf(a)}.`}}],
['attention,tensor shapes','Shapes in a head',()=>{const B=pick([4,32]),T=pick([8,64,256]),C=pick([32,64,384]),h=pick([8,16,64]),k=R(0,2),S=[[B,T,h],[B,T,T],[B,T,h]][k];
  return{q:`One head of self-attention with head size ${h} acts on x of shape (${B}, ${T}, ${C}). ${['k = key(x). What is the shape of k?','wei = q @ k.transpose(−2, −1). What is the shape of wei?','out = softmax(masked wei) @ v. What is the shape of out?'][k]} Give the sizes separated by commas.`,a:{l:S},
  ex:[`key is Linear(${C}, ${h}) applied to each position: (${B}, ${T}, ${h}).`,`(${B}, ${T}, ${h}) @ (${B}, ${h}, ${T}) = (${B}, ${T}, ${T}): a score for every pair of positions.`,`(${B}, ${T}, ${T}) @ (${B}, ${T}, ${h}) = (${B}, ${T}, ${h}).`][k]}}],
['attention,parameter count','Parameters of one head',()=>{const C=pick([32,64,384,768]),h=pick([8,16,64]);
  return{q:`A head has key, query and value projections, each Linear(${C}, ${h}) without bias. How many parameters?`,a:3*C*h,
  ex:`3 × ${C} × ${h} = ${3*C*h}.`}}],
['position embeddings,parameter count','Position embedding table',()=>{const T=pick([8,32,256,1024]),C=pick([32,64,384,768]);
  return{q:`The model learns one vector of size ${C} for each of the ${T} positions in its block. How many parameters does the position embedding table hold?`,a:T*C,
  ex:`${T} × ${C} = ${T*C}. Positions beyond ${T} have no vector, which is why the context must be cropped to the block size.`}}]]},

{id:'6',t:'Notes on attention: communication, sets, batches, encoders, cross-attention and scaling',
q:[
['position embeddings,attention','With no position embeddings and no causal mask, attention ignores order: permuting the input tokens permutes the outputs the same way. If the tokens at positions 1 and 3 are swapped, the new output at position 1 equals the old output at which position?',{n:3},'Attention is a weighted sum over a set. Whatever was computed for the token now at position 1 is what was computed for it at position 3. Order has to be added, as position vectors or rotations such as RoPE.','gpt-a860kv'],
['attention,variance','The entries of q and k are independent with mean 0 and variance 1, and the head size is 64. What is the variance of the score q·k?',{n:64},'A sum of 64 products, each of variance 1. Unscaled scores of that size saturate the softmax into a near one-hot, and its gradients vanish; dividing by √64 = 8 brings the variance back to 1.','gpt-cwmveu'],
['batch independence,attention','A batch holds 4 sequences of 8 tokens. In a decoder, from how many of the batch\'s 32 tokens can the last token of sequence 2 gather information?',{n:8},'The 8 tokens of its own sequence, itself included. There is no communication across the batch dimension.'],
['encoder and decoder','An encoder block simply drops the causal mask. Over 8 tokens, how many positions does position 1 attend to in an encoder?',{n:8},'All 8, future included. Encoders, such as one reading a sentence to translate or classify, may look both ways; decoders that generate may not.'],
['cross-attention,tensor shapes','In cross-attention, 10 decoder tokens supply the queries and 20 encoder tokens supply the keys and values. For one head and one example, what is the shape of the attention weight matrix? Give the sizes separated by commas.',{l:[10,20]},'One row per query, one column per key: (10, 20). In self-attention all three come from the same tokens.'],
['causal mask,attention','Attention as communication: each position is a node that receives from the nodes it attends to. With a causal mask over 8 positions, how many directed edges are there, counting each node\'s edge from itself?',{n:36},'Position t receives from t nodes: 1 + 2 + … + 8 = 36.']],
g:[
['attention,variance','Variance of scaled scores',()=>{const d=pick([16,64,128]),k=R(0,2),a=[d,1,1/d][k];
  return{q:`The entries of q and k are independent with mean 0 and variance 1, and the head size is ${d}. What is the variance of the score ${['q·k, unscaled','q·k/√' + d,'q·k/' + d][k]}? Give 4 significant figures.`,a:D(a),
  ex:`Var(q·k) = ${d}. Dividing by c divides the variance by c²: ${['no scaling, so '+d,'÷'+d+', so 1','÷'+d*d+', so 1/'+d+' = '+sf(1/d)][k]}. Only √d keeps it at 1.`}}],
['attention,softmax','Softmax saturation',()=>{const d=pick([16,64,100]),s=Math.sqrt(d),z=pick([1,1.5,2])*s,sc=R(0,1),a=1/(1+Math.exp(-(sc?z/s:z)));
  return{q:`Two keys get scores ${sf(z)} and 0 from a query, and the head size is ${d}. ${sc?`After dividing by √${d}`:'Without the scaling'}, what weight does the softmax give the first key? Give 4 significant figures.`,a:D(a),
  ex:sc?`The scores become ${sf(z/s)} and 0, and the softmax gives ${sf(a)}: both keys still matter.`:`e<sup>${sf(z)}</sup>/(e<sup>${sf(z)}</sup> + 1) = ${sf(a)}: nearly one-hot, so the head attends to one key and gradients through the softmax vanish.`}}]]},

{id:'7',t:'The transformer block: one head, multi-head attention and feed-forward',
q:[
['multi-head attention,tensor shapes','The model has n_embd = 32 and uses 4 heads of size 8 whose outputs are concatenated. For a batch of 4 sequences of 8 tokens, what is the shape after concatenation? Give the sizes separated by commas.',{l:[4,8,32]},'Each head gives (4, 8, 8); joining 4 of them along the last dimension gives (4, 8, 32), the model\'s width again.'],
['feed-forward','Attention gathers information between tokens. The feed-forward layer then computes on each token: across how many positions does it mix information?',{n:1},'It is applied to each position on its own, the same weights everywhere. Attention is the communication; the feed-forward layer is the computation.'],
['feed-forward','In Attention Is All You Need, the model width is 512. What is the inner width of its feed-forward layers?',{n:2048},'2048, four times 512. The lecture copies the factor of 4.']],
g:[
['multi-head attention','Head size for multi-head attention',()=>{const h=pick([4,6,8,12]),hs=pick([8,16,32,64]),C=h*hs;
  return{q:`A model of width n_embd = ${C} uses ${h} heads whose outputs are concatenated back to width ${C}. What is each head's size?`,a:hs,
  ex:`${C}/${h} = ${hs}. Several small heads cost the same as one big one but can look for different things.`}}],
['attention,parameters','Attention parameters',()=>{let d=[64,128,256,384,512,768][R(0,5)];return{q:`A self-attention layer of model width ${d} has query, key, value and output projections, each ${d}×${d}, without biases. How many parameters?`,a:4*d*d,ex:`4 × ${d}² = ${4*d*d}. The number of heads does not change it: heads split the width.`}}],
['feed-forward,parameter count','Feed-forward parameters',()=>{const C=pick([32,64,384,768]);
  return{q:`The feed-forward layer is Linear(${C}, ${4*C}), ReLU, Linear(${4*C}, ${C}), both with biases. How many parameters?`,a:8*C*C+5*C,
  ex:`${C}·${4*C} + ${4*C} + ${4*C}·${C} + ${C} = ${8*C*C+5*C}. It holds two thirds of a block's parameters.`}}],
['position embeddings,generation','Cropping the context',()=>{const b=pick([8,32,256]),L=b+R(-5,40);
  return{q:`The position table has ${b} rows, so generate crops idx to its last ${b} tokens before each forward pass. The sequence is now ${L} tokens long. How many tokens go into the model?`,a:Math.min(L,b),
  ex:L>b?`${L} is over ${b}, so only the last ${b} are kept.`:`${L} tokens fit in the block, so all ${L} go in.`}}]]},

{id:'8',t:'Residual connections and layer norm',
q:[
['residual connections,depth','<i>y</i> = <i>x</i> + <i>f</i>(<i>x</i>). At a point where the block contributes nothing to the gradient, ∂<i>f</i>/∂<i>x</i> = 0, what is ∂<i>y</i>/∂<i>x</i>?',{n:1},'The addition passes its gradient to x unchanged, a highway past every block. Early in training the blocks barely contribute, and gradient still reaches the bottom.','gpt-u8rsqm'],
['layer norm','Batchnorm normalises each feature over the batch. Layer norm on x of shape (<i>B</i>, <i>T</i>, <i>C</i>) normalises each token over which dimension? Give its index, counting from 0.',{n:2,alt:['-1','last','the last','the last dimension','c']},'Over the C features of each token, dimension 2 (or −1). It needs no batch statistics, so training and evaluation behave the same.'],
['layer norm,residual connections','The lecture writes each block as x = x + self.sa(self.ln1(x)), then x = x + self.ffwd(self.ln2(x)). Is layer norm applied before or after each sublayer? Answer before or after.',{w:['before']},'Before: the pre-norm form, now usual. The 2017 paper applied it after the residual addition.']],
g:[
['residual connections','Gradient through residual blocks',()=>{const a=pick([0.1,0.2,0.5,-0.1]),L=pick([4,6,12]),w=R(0,1),v=w?(1+a)**L:a**L;
  return{q:`A stack of ${L} blocks, each of which multiplies the gradient by ${M(a)} on its own path. ${w?'With residual connections, y = x + f(x)':'Without residual connections, y = f(x)'}, by what factor does the gradient change from the top to the bottom? Give 4 significant figures.`,a:D(v),
  ex:w?`Each block passes 1 + ${M(a)} = ${sf(1+a)}, so (${sf(1+a)})<sup>${L}</sup> = ${sf(v)}.`:`(${M(a)})<sup>${L}</sup> = ${sf(v)}: the gradient all but vanishes.`}}],
['layer norm','Layer norm of a vector',()=>{let x;do{x=[R(-3,5),R(-3,5),R(-3,5),R(-3,5)]}while(new Set(x).size<2);const m=sum(x)/4,v=sum(x.map(t=>(t-m)**2))/4,i=R(0,3),a=(x[i]-m)/Math.sqrt(v);
  return{q:`Layer norm, with γ = 1, β = 0 and ε = 0, acts on one token's features ${vec(x)}, using the biased variance (dividing by the number of features). What is the normalised value of feature ${i+1}? Give 4 significant figures.`,a:D(a),
  ex:`Mean ${sf(m)}, variance ${sf(v)}: (${M(x[i])} − ${sf(m)})/√${sf(v)} = ${sf(a)}.`}}],
['layer norm,parameter count','Parameters of a layer norm',()=>{const C=pick([32,64,384,768,1024]);
  return{q:`How many parameters does LayerNorm(${C}) have?`,a:2*C,
  ex:`A gain γ and a bias β for each of the ${C} features: ${2*C}.`}}],
['residual connections,parameter count','Projection back into the residual stream',()=>{const C=pick([32,64,384,768]);
  return{q:`After the heads are concatenated, a projection Linear(${C}, ${C}) with a bias maps them back into the residual stream. How many parameters does it have?`,a:C*C+C,
  ex:`${C}² + ${C} = ${C*C+C}.`}}]]},

{id:'9',t:'Scaling up the model, with dropout',
q:[
['multi-head attention','The scaled-up model has n_embd = 384 and n_head = 6. What is the head size?',{n:64},'384/6 = 64, the same head size as the 2017 paper.'],
['dropout,training and evaluation modes','In evaluation mode, what fraction of the units does dropout set to zero?',{n:0},'None. Dropout acts only in training; evaluation uses the whole network, which is why model.eval() matters before measuring the validation loss.']],
g:[
['parameter count','Parameters of a small GPT',()=>{const cfg=pick([[65,384,256,6],[65,64,32,4],[65,128,64,4],[65,32,8,1]]),[V,C,T,L]=cfg,a=gptN(V,C,T,L);
  return{q:`A GPT has a vocabulary of ${V}, width ${C}, block size ${T} and ${L} block${L>1?'s':''}. It has token and position embeddings; each block has key, query and value projections without bias, a projection Linear(${C}, ${C}) with bias, a feed-forward Linear(${C}, ${4*C}) and Linear(${4*C}, ${C}) with biases, and two layer norms; then a final layer norm and Linear(${C}, ${V}) with bias. How many parameters?`,a,
  ex:`Embeddings ${V*C} + ${T*C}. Each block: 3·${C}² + (${C}² + ${C}) + (8·${C}² + 5·${C}) + 4·${C} = ${12*C*C+10*C}, times ${L}. Final layer norm ${2*C} and head ${C*V+V}. Total ${cm(a)}.`}}],
['dropout','Dropout scaling',()=>{const p=pick([0.1,0.2,0.5]),x=pick([1,2,0.6,3]),a=x/(1-p);
  return{q:`Dropout with p = ${p} zeroes each unit with probability ${p} during training and scales the kept ones so the expected value is unchanged. A unit with value ${x} is kept. What does it become? Give 4 significant figures.`,a:D(a),
  ex:`Kept units are divided by 1 − p: ${x}/${1-p} = ${sf(a)}. Then the expected value is ${1-p} × ${sf(a)} = ${x}.`}}],
['dropout','Units dropped',()=>{const n=pick([384,1536,1000]),p=pick([0.1,0.2,0.5]);
  return{q:`Dropout with p = ${p} acts on a layer of ${n} units. On average, how many units are zeroed in a training step?`,a:{n:n*p,tol:1e-6},
  ex:`${n} × ${p} = ${sf(n*p)}. A different random subset each step trains an ensemble of thinned networks.`}}],
['attention,context length','Growth of the attention matrix',()=>{const T=pick([8,64,256,1024]),k=pick([2,4]);
  return{q:`A head computes a weight for every pair of positions. The block size grows from ${T} to ${k*T}. By what factor does the number of attention weights per head grow?`,a:k*k,
  ex:`(${k*T})²/${T}² = ${k*k}. Attention's cost is quadratic in the context.`}}]]},

{id:'10',t:'Encoders and decoders, nanoGPT, and from GPT to ChatGPT',
q:[
['encoder and decoder','The 2017 transformer for translation has an encoder and a decoder joined by cross-attention. A GPT keeps only one of them. Which?',{w:['decoder','the decoder','decoder only','decoder-only']},'The decoder: masked self-attention and feed-forward blocks, no encoder and no cross-attention, as the lecture builds.'],
['pretraining','How many parameters does the largest GPT-3 model have, in billions?',{n:175},'175 billion, against about 10 million for the lecture\'s model. The architecture is nearly the same.'],
['fine-tuning','OpenAI described turning the pretrained model into ChatGPT in stages after pretraining: supervised fine-tuning on demonstrations, training a reward model, and optimising against it with PPO. How many stages is that?',{n:3},'Three. Pretraining makes a document completer; the fine-tuning stages make an assistant.'],
['pretraining','Tiny Shakespeare comes to roughly 300,000 subword tokens, while GPT-3 was pretrained on about 300 billion tokens. About how many times more data is that?',{n:1e6,show:'1,000,000'},'300 × 10<sup>9</sup> / (3 × 10<sup>5</sup>) = 10<sup>6</sup>: a million times more.']],
g:[
['multi-head attention,tensor shapes','Batched heads in nanoGPT',()=>{const B=pick([4,8,12]),T=pick([64,256,1024]),h=pick([6,12,16]),hs=64;
  return{q:`nanoGPT computes q for all heads at once, shape (${B}, ${T}, ${h*hs}), then views and transposes it so the heads become a batch dimension, with ${h} heads. What shape does q get? Give the sizes separated by commas.`,a:{l:[B,h,T,hs]},
  ex:`(${B}, ${T}, ${h}, ${hs}) transposed to (${B}, ${h}, ${T}, ${hs}): each head is now attention over its own (${T}, ${hs}) matrix, all in one batched matmul.`}}],
['multi-head attention,parameter count','One projection for q, k and v',()=>{const C=pick([384,768,1024,1280]);
  return{q:`nanoGPT makes queries, keys and values for all heads with one Linear(${C}, ${3*C}) with a bias. How many parameters does it have?`,a:3*C*C+3*C,
  ex:`${C} × ${3*C} + ${3*C} = ${cm(3*C*C+3*C)}.`}}]]});

const FIN={q:[
['initial loss,cross entropy','A model with GPT-2\'s vocabulary of 50,257 tokens starts out spreading its probability evenly. What is its loss? Give 4 significant figures.',{n:Math.log(50257),tol:2e-3,show:'ln 50257 ≈ 10.82'},'ln 50,257 ≈ 10.82, much higher than ln 65 ≈ 4.17 for characters, though each token now carries more text.'],
['multi-head attention','Attention Is All You Need uses a model width of 512 split over 8 heads. What is each head\'s size?',{n:64},'512/8 = 64, which the paper calls d<sub>k</sub> = d<sub>v</sub> = 64.'],
['fine-tuning,pretraining','A GPT pretrained on internet text completes documents rather than answering questions. Which kind of stage, after pretraining, turns it into an assistant? Answer in a word or two.',{w:['fine-tuning','finetuning','fine tuning','fine-tuning stage','alignment','rlhf']},'Fine-tuning: supervised on example conversations, then with a reward model and reinforcement learning from human feedback.']],
g:[
['attention,causal mask','Masked attention output',()=>{const r=()=>R(-2,2),q=[r(),r()],K=[[r(),r()],[r(),r()],[r(),r()],[r(),r()]],v=[R(-4,4),R(-4,4),R(-4,4),R(-4,4)],t=R(1,2),s=K.slice(0,t+1).map(k=>dot(q,k)/Math.SQRT2),p=soft(s),a=dot(p,v.slice(0,t+1));
  return{q:`Four positions have keys ${K.map(vec).join(', ')} and one-dimensional values ${vec(v)}. Position ${t+1}, under a causal mask, has query ${vec(q)}; the head size is 2, so scores are divided by √2. What is its output? Give 4 significant figures.`,a:D(a),
  ex:`Only positions 1 to ${t+1} count. Scaled scores (${s.map(x=>sf(x,3)).join(', ')}), weights (${p.map(x=>sf(x,3)).join(', ')}), output Σ weight × value = ${sf(a)}.`}}],
['multi-head attention,tensor shapes','Shape of batched attention weights',()=>{const B=pick([4,8]),h=pick([6,12]),T=pick([64,256]);
  return{q:`With the heads as a batch dimension, q and k have shape (${B}, ${h}, ${T}, 64). What is the shape of q @ k.transpose(−2, −1)? Give the sizes separated by commas.`,a:{l:[B,h,T,T]},
  ex:`(${B}, ${h}, ${T}, 64) @ (${B}, ${h}, 64, ${T}) = (${B}, ${h}, ${T}, ${T}): one ${T} × ${T} weight matrix per head per sequence.`}}],
['parameter count,residual connections','Parameters in the blocks alone',()=>{const C=pick([64,128,384,768]),L=pick([4,6,12]),a=L*(12*C*C+10*C);
  return{q:`Leaving out the embeddings, the final layer norm and the output head, count the parameters in ${L} transformer blocks of width ${C}. Each has q, k, v projections without bias, an output projection with bias, a 4× feed-forward layer with biases, and two layer norms.`,a,
  ex:`Per block: 3${C}² + ${C}² + ${C} + 8·${C}² + 5·${C} + 4·${C} = 12·${C}² + 10·${C} = ${12*C*C+10*C}. Times ${L}: ${cm(a)}.`}}],
['attention,variance','Variance of scores with wider entries',()=>{const d=pick([16,64]),s2=pick([2,4,0.5]),sc=R(0,1),a=sc?s2*s2:d*s2*s2;
  return{q:`The entries of q and k are independent with mean 0 and variance ${s2}, and the head size is ${d}. What is the variance of ${sc?`q·k/√${d}`:'the unscaled q·k'}? Give 4 significant figures.`,a:D(a),
  ex:`Each product q<sub>i</sub>k<sub>i</sub> has variance ${s2} × ${s2} = ${sf(s2*s2)}; ${d} of them sum to ${sf(d*s2*s2)}${sc?`, and dividing by √${d} divides the variance by ${d}: ${sf(a)}`:''}. The √d scaling assumes unit-variance entries, which layer norm helps provide.`}}],
['layer norm','Layer norm with a gain and a bias',()=>{let x;do{x=[R(-3,5),R(-3,5),R(-3,5),R(-3,5)]}while(new Set(x).size<2);const g=pick([2,0.5,3]),b=pick([1,-1,0.5]),m=sum(x)/4,v=sum(x.map(t=>(t-m)**2))/4,i=R(0,3),a=g*(x[i]-m)/Math.sqrt(v)+b;
  return{q:`One token's features are ${vec(x)}. Layer norm (biased variance, ε = 0) with γ = ${g} and β = ${M(b)} in every feature: what is output feature ${i+1}? Give 4 significant figures.`,a:D(a),
  ex:`x̂ = (${M(x[i])} − ${sf(m)})/√${sf(v)} = ${sf((x[i]-m)/Math.sqrt(v))}, then ${g}·x̂ + ${M(b)} = ${sf(a)}.`}}],
['dropout','All units kept',()=>{const p=pick([0.1,0.2]),n=pick([5,10,20]),a=(1-p)**n;
  return{q:`Dropout with p = ${p} acts independently on ${n} units. What is the probability that none of them is dropped in a training step? Give 4 significant figures.`,a:D(a),
  ex:`(1 − ${p})<sup>${n}</sup> = ${sf(a)}.`}}],
['causal mask','Fraction of the scores masked',()=>{const T=pick([4,8,16,256]),a=(T-1)/(2*T);
  return{q:`With a causal mask on a block of ${T} positions, what fraction of the ${T} × ${T} attention scores are set to −∞? Give 4 significant figures.`,a:D(a),
  ex:`${T*(T-1)/2} of ${T*T}: (T − 1)/(2T) = ${sf(a)}. Close to half for long blocks, which fused kernels skip.`}}],
['data loader','Possible chunk starts',()=>{const N=pick([1000,5000,1003854]),b=pick([8,32,256]);
  return{q:`The training split has ${cm(N)} tokens. A chunk needs block_size + 1 = ${b+1} consecutive tokens. How many different starting indices are there?`,a:N-b,
  ex:`A start i needs index i + ${b} to exist: i runs from 0 to ${cm(N-b-1)}, which is ${cm(N-b)} starts.`}}],
['train/val split','Training tokens',()=>{const N=pick([1115394,2000000,800000]),f=pick([0.9,0.8,0.95]),a=Math.floor(f*N+1e-9);
  return{q:`${cm(N)} tokens are split with the first int(${f} × ${cm(N)}) for training. How many training tokens is that?`,a,
  ex:`${f} × ${cm(N)} = ${f*N}, rounded down: ${cm(a)}.`}}],
['tokenization','Index of a character',()=>{const w=pick(['banana bandana','mississippi river','abracadabra','hello world','the cat sat']),V=[...new Set(w)].sort(),c=pick(V.filter(x=>x!==' '));
  return{q:`A character tokenizer is built from the text "${w}": its distinct characters are sorted, with the space first if there is one, and numbered from 0. What integer does "${c}" get?`,a:V.indexOf(c),
  ex:`Sorted: ${V.map((x,i)=>(x===' '?'space':x)+' → '+i).join(', ')}. So "${c}" is ${V.indexOf(c)}.`}}],
['cross entropy,bigram model','Loss from the probability of the answer',()=>{const p=pick([0.05,0.1,0.25,0.5,0.8]);
  return{q:`On every example the model gives the correct next character probability ${p}. What is its cross-entropy loss? Give 4 significant figures.`,a:D(-Math.log(p)),
  ex:`−ln ${p} = ${sf(-Math.log(p))}. The lecture's final validation loss near 1.48 means about e<sup>−1.48</sup> ≈ 0.23 on average, in the geometric sense.`}}],
['position embeddings,generation','Tokens cropped away',()=>{const b=pick([8,32,256]),L=b+R(1,60);
  return{q:`The block size is ${b} and generation has produced a sequence of ${L} tokens. How many of the earliest tokens does the crop to the block size leave out of the next forward pass?`,a:L-b,
  ex:`${L} − ${b} = ${L-b}. The model never sees further back than its block.`}}],
['weighted aggregation,softmax','Aggregation with learned weights',()=>{const s=[R(-2,2),R(-2,2),R(-2,2)],x=[R(-5,5),R(-5,5),R(-5,5)],p=soft(s),a=dot(p,x);
  return{q:`Row 3 of an attention score matrix is (${s.map(M).join(', ')}, −∞, …), and the values at positions 1 to 3 are ${vec(x)}. What does position 3 receive? Give 4 significant figures.`,a:D(a),
  ex:`Softmax over the allowed scores gives (${p.map(t=>sf(t,3)).join(', ')}); the weighted sum of the values is ${sf(a)}.`}}],
['residual connections,depth','How much a residual stack helps',()=>{const a=pick([0.2,0.5]),L=pick([4,6,8]),r=((1+a)/a)**L;
  return{q:`In each of ${L} blocks, the block's own path multiplies the gradient by ${a}. How many times larger is the gradient that reaches the bottom with residual connections (each block passes 1 + ${a}) than without? Give 4 significant figures.`,a:D(r),
  ex:`(${1+a})<sup>${L}</sup>/(${a})<sup>${L}</sup> = (${sf((1+a)/a)})<sup>${L}</sup> = ${sf(r)}.`}}],
['multi-head attention','Width from heads',()=>{const h=pick([6,8,12,16,25]),hs=pick([64,80,128]);
  return{q:`A model concatenates ${h} heads of size ${hs} back into its residual stream. What is its width n_embd?`,a:h*hs,
  ex:`${h} × ${hs} = ${h*hs}.`}}],
['feed-forward','Feed-forward neurons in a model',()=>{const C=pick([384,768,1024]),L=pick([6,12,24]);
  return{q:`Each of ${L} blocks has a feed-forward layer whose hidden layer is 4 times the width ${C}. How many hidden feed-forward units does the model have in all?`,a:4*C*L,
  ex:`4 × ${C} × ${L} = ${cm(4*C*L)}.`}}],
['cross-attention,encoder and decoder','Weights in cross-attention',()=>{const B=pick([2,4,8]),h=pick([4,8]),Tq=pick([10,20,32]),Tk=pick([12,30,50]);
  return{q:`In a decoder's cross-attention, ${Tq} target tokens attend over ${Tk} source tokens from the encoder, with ${h} heads, for a batch of ${B}. How many attention weights are computed?`,a:B*h*Tq*Tk,
  ex:`${B} × ${h} × ${Tq} × ${Tk} = ${cm(B*h*Tq*Tk)}: a ${Tq} × ${Tk} matrix per head per example, with no causal mask over the source.`}}],
['position embeddings','Sinusoidal position encoding',()=>{const pos=R(1,5),i=R(0,1),a=i?Math.cos(pos):Math.sin(pos);
  return{q:`Attention Is All You Need encodes positions as PE(pos, 2<i>i</i>) = sin(pos/10000<sup>2<i>i</i>/<i>d</i></sup>) and PE(pos, 2<i>i</i> + 1) = cos(pos/10000<sup>2<i>i</i>/<i>d</i></sup>). What is PE(${pos}, ${i})? Give 4 significant figures.`,a:D(a),
  ex:`Dimension ${i} has i = 0, so the frequency is 1: ${i?'cos':'sin'}(${pos}) = ${sf(a)}. The lecture learns its position vectors instead.`}}],
['layer norm,tensor shapes','How many means layer norm takes',()=>{const B=pick([4,32,64]),T=pick([8,64,256]),C=pick([32,384]);
  return{q:`Layer norm acts on activations of shape (${B}, ${T}, ${C}). How many separate means does it compute?`,a:B*T,
  ex:`One per token, over its ${C} features: ${B} × ${T} = ${B*T}. Batchnorm would compute ${C}, one per feature.`}}]]};

course('gpt',{fresh:1,secs:SECS,fin:FIN});}
