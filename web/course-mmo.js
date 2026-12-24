// Multimodal and unified models, one section per reading: ViT (Dosovitskiy et al., in two parts), CLIP
// (Radford et al., in two parts), Chameleon, Transfusion and Mixture-of-Transformers. Computations are typed;
// multiple choice is kept for conceptual questions (at most a third of a quiz). The final exam's problems
// appear in no quiz.
{const SECS=[];
const D=(x,d=3)=>{let s=String(+(+x).toFixed(d));if(s==='-0')s='0';return s.replace('-','−')};
const P=a=>a[R(0,a.length-1)],sq=Math.sqrt,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),nrm=a=>sq(dot(a,a)),cos=(a,b)=>dot(a,b)/(nrm(a)*nrm(b));
const V=n=>{let v;do{v=Array.from({length:n},()=>R(-3,3))}while(v.every(x=>!x));return v},VS=v=>`(${v.join(', ').replace(/-/g,'−')})`;
SECS.push(
{id:'1',t:'ViT: patches, embeddings and the transformer (Dosovitskiy et al., section 3.1)',
q:[
['vision transformers,tokenization','A ViT with 16 × 16 patches on a 224 × 224 image works on a sequence of...','196 patch tokens, plus any class token','224 tokens','50,176 tokens','16 tokens','(224/16)² = 14² = 196.'],
['position embeddings,vision transformers','What position embeddings does ViT add to its patch embeddings? Type 1d, 2d or relative.',{w:['1d','1-d','1 d','learned 1d','learnable 1d','one-dimensional','one dimensional']},'Standard learnable 1D embeddings; the paper found no significant gain from 2D-aware or relative ones.'],
['class token,vision transformers','ViT prepends one learnable embedding to the patch sequence, and its state at the transformer\'s output serves as the image representation. What is this token called? Type its one-word name.',{w:['class','[class]','cls','class token','[cls]']},'As BERT\'s [class] token: a classification head reads z<sub>L</sub><sup>0</sup>.']],
g:[
['vision transformers,tokenization','Patch count',()=>{const p=[8,14,16,32][R(0,3)],n=p*R(4,16);return{q:`An image of ${n}×${n} pixels is cut into ${p}×${p} patches. How many patch tokens is that?`,a:(n/p)**2,ex:`(${n}/${p})² = ${n/p}² = ${(n/p)**2}.`}}],
['patch embedding','Length of a flattened patch',()=>{const p=P([8,14,16,32]),c=P([1,3,4]),v=p*p*c;
  return{q:`ViT flattens each P × P patch of a ${c}-channel image into a vector before the linear projection. For P = ${p}, how long is that vector?`,a:v,
  ex:`P<sup>2</sup>·C = ${p}<sup>2</sup>·${c} = ${v}.`}}],
['patch embedding,parameters','Parameters of the patch projection',()=>{const p=P([14,16,32]),Wd=P([384,768,1024]),v=p*p*3*Wd+Wd;
  return{q:`ViT's patch embedding E maps a flattened ${p} × ${p} × 3 patch to D = ${Wd} dimensions, with a bias. How many parameters does it have?`,a:v,
  ex:`Weights ${p*p*3} × ${Wd} = ${p*p*3*Wd}, plus ${Wd} biases: ${v}.`}}],
['vision transformers,parameters','Parameters of the transformer layers',()=>{const L=P([12,24,32]),Wd=P([768,1024,1280]),v=12*L*Wd*Wd;
  return{q:`Estimate the parameters of a ViT encoder with L = ${L} layers of width D = ${Wd} and MLP size 4D: count 4D<sup>2</sup> for the attention projections and 8D<sup>2</sup> for the MLP in each layer, ignoring biases, norms and embeddings.`,a:v,
  ex:`12D<sup>2</sup> per layer × ${L} = 12·${Wd}<sup>2</sup>·${L} = ${v} (about ${Math.round(v/1e6)}M). ViT-Base (12, 768) comes to 86M in the paper.`}}],
['attention,vision transformers','Size of an attention matrix',()=>{const n=P([224,384,512]),p=P([16,32]),N=(n/p)**2+1,v=N*N;
  return{q:`A ViT with ${p} × ${p} patches on a ${n} × ${n} image prepends a class token. How many entries does one head's attention matrix have in one layer?`,a:v,
  ex:`N = (${n}/${p})<sup>2</sup> + 1 = ${N} tokens, so ${N}<sup>2</sup> = ${v} entries.`}}]]},

{id:'2',t:'ViT: inductive bias, data scale and fine-tuning (Dosovitskiy et al., sections 3.2 and 4)',
q:[
['inductive bias,vision transformers','Why does a ViT trained on ImageNet alone fall behind comparable ResNets?','it lacks CNNs\' built-in locality and translation equivariance, so it needs more data to learn them','it has too few parameters','cutting images into patches loses their colour','its attention is causal','Only the MLPs are local; spatial relations must be learned. Pretrained on 14M to 300M images, ViT overtakes the CNNs.'],
['pretraining scale','On which private dataset were the best ViT models pretrained? Give its name with its size in millions, as the paper writes it.',{w:['jft-300m','jft300m','jft 300m','jft-300 m']},'JFT-300M: 303M high-resolution images in 18k classes. ImageNet-21k (14M images) was the public alternative.'],
['fine-tuning,position embeddings','When fine-tuning at a higher resolution with the same patch size, the sequence gets longer. How does ViT adapt its pretrained position embeddings? Type one or two words.',{w:['2d interpolation','interpolation','interpolate','interpolating','bilinear interpolation','2-d interpolation']},'It 2D-interpolates them by their place in the image: one of the few points where the 2D structure is put in by hand.'],
['vision transformers','How many layers does ViT-Large have?',{n:24},'ViT-Base: 12 layers, width 768. ViT-Large: 24 layers, width 1024. ViT-Huge: 32 layers, width 1280.']],
g:[
['fine-tuning,tokenization','Sequence length at a higher resolution',()=>{const p=P([16,32,14]),a=p*P([14,16]),b=p*P([24,32]),v=(b/p)**2;
  return{q:`A ViT with ${p} × ${p} patches pretrained at ${a} × ${a} is fine-tuned at ${b} × ${b}. How many patch tokens does each image give now?`,a:v,
  ex:`(${b}/${p})<sup>2</sup> = ${b/p}<sup>2</sup> = ${v}, against ${(a/p)**2} in pretraining.`}}],
['attention,compute','Attention cost growth with resolution',()=>{const r=P([1.5,2,3]),v=r**4;
  return{q:`A ViT keeps its patch size but the image side grows by a factor of ${r}. Ignoring the class token, by what factor does the number of query–key pairs per attention layer grow?`,a:v,
  ex:`Tokens grow by ${r}<sup>2</sup> = ${r*r}, and pairs by (${r*r})<sup>2</sup> = ${v}.`}}],
['hybrid architecture,tokenization','Tokens of a hybrid ViT',()=>{const n=P([224,384]),s=P([16,32]),v=(n/s)**2;
  return{q:`A hybrid ViT feeds the transformer a CNN feature map instead of raw patches, using 1 × 1 patches. If the CNN reduces a ${n} × ${n} image by a stride of ${s} in each direction, how many tokens is that?`,a:v,
  ex:`The map is ${n/s} × ${n/s}, so ${v} tokens.`}}]]},

{id:'3',t:'CLIP: contrastive pre-training (Radford et al., section 2)',
q:[
['contrastive learning,cross entropy','In a CLIP batch of N image–caption pairs, the training signal is...','a cross entropy pushing each image towards its own caption among the N','a regression from images to caption lengths','a reconstruction of each image from its caption','a classifier over a fixed list of labels','The N × N similarity matrix should be diagonal. Each row and column is a classification over the batch.'],
['contrastive learning','How many image–text pairs were in each CLIP training batch?',{n:32768},'A very large minibatch of 32,768 gives each image 32,767 negatives.'],
['temperature,contrastive learning','CLIP learns the temperature τ that divides its logits. To what value was τ initialised?',{n:.07},'τ = 0.07 (a logit scale of about 14.3), clipped so that the logits are never scaled by more than 100.'],
['contrastive learning,data','How many image–text pairs, in millions, were in CLIP\'s training set (WIT)?',{n:400},'400 million pairs gathered from the internet with 500,000 search queries.']],
g:[
['contrastive learning,similarity matrix','Positives and negatives in a batch',()=>{const N=P([8,16,256,1024,32768]),w=R(0,1),v=w?N:N*N-N;
  return{q:`A CLIP batch has N = ${N} image–caption pairs. How many ${w?'matching (positive)':'non-matching (negative)'} image–caption pairs does its similarity matrix contain?`,a:v,
  ex:w?`One per row, on the diagonal: ${N}.`:`All N<sup>2</sup> pairs except the diagonal: ${N}<sup>2</sup> − ${N} = ${v}.`}}],
['cosine similarity,contrastive learning','Cosine similarity of two embeddings',()=>{const a=V(3),b=V(3),v=cos(a,b);
  return{q:`An image embedding is ${VS(a)} and a text embedding is ${VS(b)}. What is their cosine similarity, the quantity CLIP compares after L2-normalising both? Give 3 decimals.`,a:v,
  ex:`a·b = ${dot(a,b)}, |a| = ${D(nrm(a))}, |b| = ${D(nrm(b))}: ${dot(a,b)}/(${D(nrm(a))}·${D(nrm(b))}) = ${D(v)}.`}}],
['contrastive learning,cross entropy','Loss for one image in a batch',()=>{const s=[P([.3,.25,.35]),P([.1,.05,.2]),P([0,.15,-.05])],t=P([.07,.1,.05]),i=R(0,2),z=s.map(x=>x/t),L=-(z[i]-Math.log(z.reduce((a,x)=>a+Math.exp(x),0)));
  return{q:`In a batch of 3, image 1's cosine similarities with captions 1, 2, 3 are ${s.map(x=>D(x)).join(', ')}. With temperature τ = ${t}, what is its image-to-text loss −ln(softmax(s/τ)) if its true caption is caption ${i+1}? Give 3 decimals.`,a:L,
  ex:`Logits s/τ = (${z.map(x=>D(x)).join(', ')}); the log-sum-exp is ${D(Math.log(z.reduce((a,x)=>a+Math.exp(x),0)))}, so the loss is ${D(L)}.`}}],
['temperature,contrastive learning','Logit from a similarity',()=>{const s=P([.2,.25,.3,-.1]),t=P([.07,.05,.01,.02]),sc=Math.min(1/t,100),v=s*sc;
  return{q:`CLIP multiplies cosine similarities by the logit scale e<sup>t</sup> = 1/τ, clipped at 100. With τ = ${t}, what logit does a similarity of ${D(s)} become? Give 3 decimals.`,a:v,
  ex:`1/τ = ${D(1/t)}${1/t>100?', clipped to 100':''}, so ${D(s)}·${D(sc)} = ${D(v)}.`}}]]},

{id:'4',t:'CLIP: zero-shot transfer and prompts (Radford et al.)',
q:[
['zero-shot classification,contrastive learning','CLIP sorts an image into classes it was never trained on by...','comparing its embedding with those of captions such as "a photo of a dog"','fine-tuning a new output layer for each class','generating a caption and matching the words','finding the nearest neighbour in pixel space','Any class you can describe in words becomes a caption to compare against.'],
['prompt engineering,zero-shot classification','Why does a template such as "A photo of a {label}." beat the bare label as CLIP\'s caption?','captions in the training data are sentences, and the template also settles ambiguous words like "crane" or "boxer"','the template is shorter','it removes the need for a text encoder','it fixes the number of classes','The template alone gained 1.3% on ImageNet, and ensembling 80 prompts another 3.5%.'],
['zero-shot classification','CLIP\'s best zero-shot model matched the accuracy of the original ResNet-50 on ImageNet without using any of ImageNet\'s 1.28M training images. To one decimal, what top-1 accuracy, in percent, did it reach?',{n:76.2,tol:.05},'76.2% top-1 (ViT-L/14 at 336 pixels), with no ImageNet labels used in training.']],
g:[
['zero-shot classification,cosine similarity','Zero-shot prediction',()=>{for(;;){const im=V(3),T=[V(3),V(3),V(3)],s=T.map(t=>cos(im,t)),srt=[...s].sort((a,b)=>b-a);if(srt[0]-srt[1]<.02)continue;const b=s.indexOf(srt[0])+1;
  return{q:`An image embeds as ${VS(im)}. The captions for classes 1, 2 and 3 embed as ${T.map(VS).join(', ')}. Which class does CLIP's zero-shot classifier pick? Type its number.`,a:b,
  ex:`Cosine similarities: ${s.map(x=>D(x)).join(', ')}. The largest is class ${b}.`}}}],
['zero-shot classification,softmax','Zero-shot class probability',()=>{const s=[P([.3,.28,.25]),P([.2,.22,.26]),P([.1,.15,.24])],i=R(0,2),z=s.map(x=>100*x),Z=z.reduce((a,x)=>a+Math.exp(x-z[0]),0),v=Math.exp(z[i]-z[0])/Z;
  return{q:`An image has cosine similarities ${s.join(', ')} with the captions of three classes. With logit scale 100, what probability does the softmax give class ${i+1}? Give 3 decimals.`,a:v,
  ex:`Logits ${z.map(x=>D(x)).join(', ')}; softmax gives ${D(v)} for class ${i+1}. A large scale makes small gaps in similarity decisive.`}}],
['prompt ensembling,cosine similarity','Similarity with an ensembled class embedding',()=>{const im=V(3);let a,b,m;do{a=V(3);b=V(3);m=a.map((x,i)=>(x+b[i])/2)}while(m.every(x=>!x));const v=cos(im,m);
  return{q:`Two prompts for one class embed as ${VS(a)} and ${VS(b)}. Averaging them gives the class embedding. What is the cosine similarity of an image embedding ${VS(im)} with it? Give 3 decimals.`,a:v,
  ex:`The average is ${VS(m.map(x=>D(x)))}; cosine with the image is ${D(v)}. Ensembling happens in embedding space, so it costs nothing at test time.`}}],
['zero-shot classification,prompt ensembling','Text encodings for a zero-shot classifier',()=>{const K=P([10,100,1000]),p=P([1,8,80]),v=K*p;
  return{q:`A zero-shot classifier for ${K} classes ensembles ${p} prompt template${p>1?'s':''} per class. How many captions must the text encoder embed (once, before classifying any images)?`,a:v,
  ex:`${K} × ${p} = ${v}. The class embeddings are cached and reused for every image.`}}]]},

{id:'5',t:'Chameleon: early fusion with image tokens',
q:[
['early fusion,vision–language models','Chameleon is called early-fusion because...','images become discrete tokens in one sequence with the text from the start, handled by one transformer','image features are joined to a language model at its last layer','its image encoder is trained first and frozen','it predicts images before text','Many vision–language models instead plug a separate image encoder\'s outputs into a pretrained language model; Chameleon has no separate encoder or decoder per modality.'],
['image tokenizer','Chameleon\'s image tokenizer encodes a 512 × 512 image into how many discrete tokens?',{n:1024},'1024 tokens from a codebook of 8192 codes: a 32 × 32 grid, one token per 16 × 16 pixels.'],
['image tokenizer,vocabulary','Its 8192 image codes sit inside one BPE vocabulary. What is the vocabulary\'s total size?',{n:65536},'65,536 entries including the 8192 image codes, so text and images share one output softmax.'],
['training stability','To keep attention logits from growing without bound, Chameleon applies layer norm to the queries and keys. What is this technique called? Type it.',{w:['qk-norm','qk norm','qknorm','query-key normalization','query-key normalisation','query key normalization','query key normalisation']},'QK-Norm was essential at both sizes; the 7B model also used dropout and z-loss, the 34B model z-loss and reordered norms.']],
g:[
['image tokenizer,compression','Bits of a tokenised image',()=>{const k=P([4096,8192,16384]),n=P([256,1024]),b=Math.log2(k),v=n*b;
  return{q:`An image tokenizer turns an image into ${n} tokens from a codebook of ${k} codes. How many bits does the token sequence carry at most?`,a:v,
  ex:`Each token is one of ${k} = 2<sup>${b}</sup> codes, so ${b} bits: ${n} × ${b} = ${v} bits.`}}],
['early fusion,tokenization','Length of an interleaved document',()=>{const t=R(50,800),m=R(1,4),v=t+1024*m;
  return{q:`A document has ${t} text tokens and ${m} image${m>1?'s':''} at 512 × 512, each tokenised as in Chameleon. Ignoring special tokens, how long is its token sequence?`,a:v,
  ex:`${t} + ${m} × 1024 = ${v}. Images dominate the length.`}}],
['z-loss,training stability','Value of the z-loss',()=>{const z=P([5,10,20,50,100]),v=1e-5*z*z;
  return{q:`Chameleon adds a z-loss of 10<sup>−5</sup>·(log Z)<sup>2</sup>, where Z is the softmax normaliser of the output logits. If log Z = ${z}, what is the z-loss?`,a:v,tol:v*5e-4,
  ex:`10<sup>−5</sup> × ${z}<sup>2</sup> = ${+v.toPrecision(4)}. It pushes log Z towards 0, keeping the logits from drifting.`}}]]},

{id:'6',t:'Transfusion: next-token prediction and diffusion in one transformer',
q:[
['unified models,diffusion','Transfusion trains one transformer with...','next-token loss on text and a diffusion loss on images','a diffusion loss on both text and images','next-token loss on discrete image tokens only','separate models joined at the output','Text stays discrete, images stay continuous, and one set of attention layers sees both.'],
['attention masks,transfusion','How does Transfusion\'s attention mask treat the patches of one image?','bidirectional within the image, and causal everywhere else','causal like the text','bidirectional over the whole sequence','they attend only to the text','Patches of an image see each other and everything before them, but nothing after the image.'],
['loss weighting,transfusion','Transfusion\'s loss is L<sub>LM</sub> + λ·L<sub>DDPM</sub>. What value of λ did the paper use?',{n:5},'λ = 5, chosen in preliminary experiments.'],
['sampling,transfusion','At inference, which special token, once the model samples it, switches Transfusion from language modelling to diffusion? Type its abbreviation.',{w:['boi','<boi>','beginning of image','begin of image']},'Sampling BOI starts a block of noise patches that is denoised (250 steps in the paper); EOI is appended after it, and text decoding resumes.']],
g:[
['vae latents,tokenization','Image patches in Transfusion',()=>{const H=P([256,512]),k=P([1,2,4,8]),L=H/8,v=(L/k)**2;
  return{q:`Transfusion's VAE maps each 8 × 8 pixel area to one latent position. For a ${H} × ${H} image and latent patches of ${k} × ${k}, how many patch vectors enter the transformer?`,a:v,
  ex:`The latent grid is ${L} × ${L}; (${L}/${k})<sup>2</sup> = ${v} patches. The paper's default, 2 × 2 at 256 × 256, gives 256.`}}],
['loss weighting,transfusion','Combined loss',()=>{const a=R(15,40)/10,b=R(2,30)/100,l=5,v=a+l*b;
  return{q:`On a batch, Transfusion's text next-token loss is ${D(a)} and its image diffusion loss is ${D(b)}. With λ = 5, what is the total loss?`,a:v,
  ex:`${D(a)} + 5·${D(b)} = ${D(v)}.`}}],
['vae latents,patch embedding','Length of a latent patch vector',()=>{const k=P([1,2,4]),c=P([4,8,16]),v=k*k*c;
  return{q:`A ${k} × ${k} patch of a latent with ${c} channels is flattened before the linear layer that maps it into the transformer. How long is the flattened vector?`,a:v,
  ex:`${k}·${k}·${c} = ${v}. Transfusion's VAE has 8 latent channels.`}}]]},

{id:'7',t:'Mixture-of-Transformers (Liang et al.)',
q:[
['mixture of transformers,attention','Mixture-of-Transformers shares across modalities...','one self-attention over all tokens, with feed-forward and norm weights per modality','the feed-forward layers, with attention per modality','nothing, as each modality has its own model','only the embeddings','Tokens still attend across modalities, but each modality\'s dense compute uses its own weights.'],
['mixture of transformers,compute','In the Chameleon setting with text and images at 7B scale, MoT matched the dense model\'s quality with about what percentage of its FLOPs?',{n:55.8,tol:.05},'55.8%. With speech added it needed 37.2%, and in the Transfusion setting about a third of the FLOPs for image quality.'],
['mixture of transformers,routing','Unlike a mixture-of-experts layer, does MoT need a learned router to send each token to its weights? Type yes or no.',{w:['no']},'Tokens are routed by their modality, which is known, so there is nothing to learn and no load balancing.']],
g:[
['mixture of transformers,parameters','Parameters of a mixture of transformers',()=>{const p=P([1,1.4,7]),m=P([2,3]),v=p*m;
  return{q:`A dense transformer has ${p}B non-embedding parameters. A Mixture-of-Transformers version unties all of them (attention projections, feed-forward and norms) across ${m} modalities. About how many billion non-embedding parameters does it have?`,a:v,
  ex:`${m} copies: ${p} × ${m} = ${D(v)}B. Each token still uses only one copy, so the compute per token matches the dense model.`}}],
['mixture of transformers,parameters','Parameters of modality-specific feed-forward layers',()=>{const d=P([1024,2048,4096]),f=4*d,m=P([2,3]),v=2*d*f*m;
  return{q:`Each modality gets its own feed-forward block with two matrices, d × 4d and 4d × d, with d = ${d}. With ${m} modalities and no biases, how many feed-forward parameters does one layer have?`,a:v,
  ex:`2·${d}·${f} = ${2*d*f} per modality, × ${m} = ${v}.`}}],
['attention,mixture of transformers','Attention pairs that cross modalities',()=>{const a=R(50,500),b=P([256,512,1024]),N=a+b,v=2*a*b/(N*N);
  return{q:`A sequence has ${a} text tokens and ${b} image tokens, and attention is computed over all pairs (ignore masking). What fraction of query–key pairs join a text token with an image token? Give 3 decimals.`,a:v,
  ex:`2·${a}·${b}/(${N})<sup>2</sup> = ${D(v)}. MoT keeps all these cross-modal pairs while splitting the weights.`}}],
['mixture of transformers,compute','Speed-up from fewer FLOPs',()=>{const f=P([55.8,37.2,33.3,47.2]),v=100/f;
  return{q:`If a model reaches a target loss using ${f}% of a baseline's training FLOPs, by what factor is it more compute-efficient? Give 3 decimals.`,a:v,
  ex:`100/${f} = ${D(v)}.`}}]]});

// ---- Final exam: same ideas, new forms ----
const FIN={q:[
['early fusion,unified models','Chameleon and Transfusion both put text and images through one transformer. What is the main difference in how they represent images?','Chameleon quantises images into discrete codebook tokens; Transfusion keeps continuous latent patches and denoises them','Chameleon uses diffusion and Transfusion uses discrete tokens','only Transfusion can generate images','only Chameleon can read images','Discrete tokens let one softmax cover everything but lose detail; continuous patches keep detail but need a diffusion loss.'],
['image tokenizer','A known weakness of Chameleon\'s image tokenizer is that it...','struggles to reconstruct images with a lot of text in them','cannot encode faces at all','produces more tokens than pixels','needs captions to encode an image','Fine glyphs do not survive quantisation into 1024 codes; the paper names this as a limitation.'],
['temperature','CLIP caps its logit scale 1/τ at 100. Below what temperature τ does the cap take effect?',{n:.01},'1/τ > 100 exactly when τ < 0.01; from τ = 0.07 at the start, training can push the scale up to the cap but not past it.']],
g:[
['vision transformers,tokenization','Patch size for a given length',()=>{const[n,T]=P([[224,196],[224,49],[224,784],[256,256],[256,64],[384,576],[384,144],[512,1024],[512,256]]),p=n/sq(T);
  return{q:`An image is ${n} × ${n}. ViT should see exactly ${T} patch tokens. What patch size P does that need?`,a:p,
  ex:`(${n}/P)<sup>2</sup> = ${T} gives ${n}/P = ${sq(T)}, so P = ${p}.`}}],
['fine-tuning,position embeddings','Position embeddings after interpolation',()=>{const p=P([16,32]),b=p*P([24,32]),v=(b/p)**2+1;
  return{q:`A ViT with ${p} × ${p} patches and a class token is fine-tuned at ${b} × ${b}. How many position embeddings does it need after the 2D interpolation?`,a:v,
  ex:`(${b}/${p})<sup>2</sup> = ${(b/p)**2} patch positions plus one for the class token: ${v}.`}}],
['vision transformers,parameters','Estimate for ViT-Huge',()=>{const w=R(0,1),L=w?32:24,Wd=w?1280:1024,v=12*L*Wd*Wd;
  return{q:`ViT-${w?'Huge':'Large'} has ${L} layers of width ${Wd} and MLP size 4D. With 12D<sup>2</sup> parameters per layer, what is the estimate for its encoder, in millions? Give 1 decimal.`,a:v/1e6,tol:.06,
  ex:`12·${Wd}<sup>2</sup>·${L} = ${v}, about ${D(v/1e6,1)}M; the paper lists ${w?632:307}M, with embeddings, biases and norms.`}}],
['attention,compute','Attention scores against MLP work',()=>{const N=P([197,577,1025]),Dm=P([768,1024]),v=N/(8*Dm);
  return{q:`In one ViT layer with N = ${N} tokens and width D = ${Dm}, computing QK<sup>⊤</sup> takes about N<sup>2</sup>D multiply-adds and the MLP about 8ND<sup>2</sup>. What is the ratio of the first to the second? Give 4 decimals.`,a:v,tol:.0002,
  ex:`N<sup>2</sup>D/(8ND<sup>2</sup>) = N/(8D) = ${N}/${8*Dm} = ${D(v,4)}. Attention scores only dominate once N exceeds 8D.`}}],
['contrastive learning,cross entropy','Symmetric CLIP loss on a batch of two',()=>{const s=[[P([.3,.4]),P([.1,0])],[P([.05,.15]),P([.35,.25])]],t=.1,z=s.map(r=>r.map(x=>x/t)),lse=a=>Math.log(a.reduce((u,x)=>u+Math.exp(x),0)),
  li=(-(z[0][0]-lse(z[0]))-(z[1][1]-lse(z[1])))/2,lt=(-(z[0][0]-lse([z[0][0],z[1][0]]))-(z[1][1]-lse([z[0][1],z[1][1]])))/2,v=(li+lt)/2;
  return{q:`A batch of 2 pairs has cosine similarities image 1–caption 1 = ${s[0][0]}, image 1–caption 2 = ${s[0][1]}, image 2–caption 1 = ${s[1][0]}, image 2–caption 2 = ${s[1][1]}. With τ = 0.1, CLIP's loss is the mean of the image-to-text and text-to-image cross entropies, each averaged over the batch. What is it? Give 3 decimals.`,a:v,
  ex:`Rows (images to captions) average ${D(li)}; columns (captions to images) average ${D(lt)}; their mean is ${D(v)}.`}}],
['temperature,softmax','Effect of the temperature on a softmax',()=>{const s=[.3,.2],t=P([.01,.05,.1,.5,1]),v=1/(1+Math.exp(-(s[0]-s[1])/t));
  return{q:`An image has cosine similarity 0.3 with caption A and 0.2 with caption B, and no other captions compete. With temperature τ = ${t}, what probability does the softmax give caption A? Give 3 decimals.`,a:v,
  ex:`σ((0.3 − 0.2)/τ) = σ(${D(.1/t)}) = ${D(v)}. A small τ makes the 0.1 gap decisive; τ = 1 leaves it nearly a coin toss.`}}],
['zero-shot classification','Accuracy of a zero-shot run',()=>{const n=P([8,10,12]),y=Array.from({length:n},()=>R(1,4)),p=y.map(x=>R(0,3)?x:(x%4)+1),k=p.filter((x,i)=>x===y[i]).length,v=100*k/n;
  return{q:`On ${n} images with true classes ${y.join(', ')}, a zero-shot classifier predicts ${p.join(', ')}. What is its accuracy in percent? Give 1 decimal.`,a:v,tol:.06,
  ex:`${k} of ${n} match: ${D(v,1)}%.`}}],
['image tokenizer,compression','Codebook size for a bit budget',()=>{const b=P([10,12,13,14,16]),v=2**b;
  return{q:`An image tokenizer should carry exactly ${b} bits per token. How many codes must its codebook have?`,a:v,
  ex:`2<sup>${b}</sup> = ${v}. Chameleon's 8192 codes are 13 bits a token.`}}],
['contrastive learning,similarity matrix','Similarity scores per batch',()=>{const N=P([256,1024,4096,32768]),v=N*N;
  return{q:`How many image–caption similarity scores does CLIP compute for one batch of ${N} pairs?`,a:v,
  ex:`Every image against every caption: ${N}<sup>2</sup> = ${v}. That is what makes very large batches costly.`}}],
['image tokenizer,tokenization','Tokens for a larger image',()=>{const H=P([256,768,1024]),v=(H/16)**2;
  return{q:`Chameleon's tokenizer gives 1024 tokens for a 512 × 512 image, one per 16 × 16 pixels. Keeping that ratio, how many tokens would a ${H} × ${H} image take?`,a:v,
  ex:`(${H}/16)<sup>2</sup> = ${H/16}<sup>2</sup> = ${v}.`}}],
['image tokenizer,compression','Compression of a tokenised image',()=>{const H=512,n=1024,b=13,v=H*H*3*8/(n*b);
  return{q:`A 512 × 512 RGB image at 8 bits per channel becomes 1024 tokens from an 8192-code book. By what factor does that shrink the number of bits? Give 1 decimal.`,a:v,tol:.06,
  ex:`Raw: 512·512·3·8 = ${H*H*24} bits. Tokens: 1024 × log<sub>2</sub> 8192 = 1024 × 13 = ${n*b} bits. Ratio ${D(v,1)}.`}}],
['transfusion,tokenization','Length of a captioned image in Transfusion',()=>{const t=R(10,80),k=P([1,2,4]),v=t+2+(32/k)**2;
  return{q:`A Transfusion training example is a caption of ${t} text tokens followed by one 256 × 256 image (a 32 × 32 latent cut into ${k} × ${k} patches), wrapped in BOI and EOI tokens. How long is the sequence?`,a:v,
  ex:`${t} + BOI + ${(32/k)**2} patches + EOI = ${v}.`}}],
['vae latents,tokenization','Patches at a higher resolution',()=>{const H=P([512,1024]),k=2,v=(H/8/k)**2;
  return{q:`With Transfusion's VAE (one latent position per 8 × 8 pixels) and 2 × 2 latent patches, how many patches does a ${H} × ${H} image give?`,a:v,
  ex:`(${H}/8/2)<sup>2</sup> = ${v}: four times as many each time the side doubles.`}}],
['attention masks,transfusion','Allowed attention pairs with one image',()=>{const t=R(2,10),m=P([4,9,16]),N=t+m,causal=N*(N+1)/2,v=causal+m*(m-1)/2;
  return{q:`A sequence is ${t} text tokens followed by one image of ${m} patches (ignore BOI and EOI). Counting each token attending to itself, how many (query, key) pairs does Transfusion's mask allow?`,a:v,
  ex:`A causal mask allows N(N + 1)/2 = ${causal} pairs for N = ${N}. Bidirectional attention inside the image adds the ${m}(${m} − 1)/2 = ${m*(m-1)/2} pairs where a patch looks ahead to a later patch: ${v}.`}}],
['loss weighting,transfusion','Weight that balances two losses',()=>{const a=R(20,30)/10,b=P([.05,.1,.2,.25]),r=P([1,2]),v=r*a/b;
  return{q:`A model's text loss is about ${D(a)} and its image diffusion loss about ${b}. Which λ in L<sub>LM</sub> + λL<sub>DDPM</sub> would make the image term ${r===1?'equal to':'twice'} the text term? Give 3 decimals.`,a:v,
  ex:`λ·${b} = ${r===1?'':'2·'}${D(a)} gives λ = ${D(v)}. (Transfusion used λ = 5.)`}}],
['mixture of transformers,parameters','Active parameters per token',()=>{const p=P([7,14,21]),m=P([2,3]),v=p/m;
  return{q:`A Mixture-of-Transformers model has ${p}B non-embedding parameters, split evenly over ${m} modalities. How many billion of them does each token use? Give 3 decimals.`,a:v,
  ex:`One modality's copy: ${p}/${m} = ${D(v)}B, the size of the dense model it was untied from.`}}],
['attention,mixture of transformers','Attention pairs within one modality',()=>{const a=R(10,200),b=P([64,256,1024]),v=a*a+b*b;
  return{q:`A sequence has ${a} text tokens and ${b} image tokens. Over all query–key pairs (ignore masking), how many pair two tokens of the same modality?`,a:v,
  ex:`${a}<sup>2</sup> + ${b}<sup>2</sup> = ${v}. The other ${2*a*b} cross the modalities, and MoT's shared attention keeps them.`}}],
['mixture of transformers,compute','FLOPs needed for the same quality',()=>{const F=P([1e21,5e21,2e22]),f=P([.558,.372]),v=F*f;
  return{q:`A dense model needs ${F.toExponential().replace(/e\+(\d+)/,' × 10<sup>$1</sup>').replace(/^1 × /,'')} training FLOPs to reach a loss. If MoT reaches it with ${D(f*100,1)}% of the FLOPs, how many FLOPs is that? Type it in e-notation to 3 significant figures, such as 3.2e21.`,a:v,tol:v*.005,
  ex:`${F.toExponential()} × ${f} = ${v.toExponential(3)}.`}}]]};
course('mmo',{fresh:1,secs:SECS,fin:FIN});}
