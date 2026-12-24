// Diffusion models, by the sections of Weng's "What are Diffusion Models?", then Ho et al. (DDPM),
// Ho and Salimans (classifier-free guidance), Rombach et al. (latent diffusion), Peebles and Xie (DiT)
// and Lipman et al. (flow matching). Computations are typed; multiple choice is kept for conceptual
// questions (at most a third of a quiz). The final exam's problems appear in no quiz.
{const SECS=[];
const D=(x,d=3)=>{let s=String(+(+x).toFixed(d));if(s==='-0')s='0';return s.replace('-','−')};
const P=a=>a[R(0,a.length-1)],M=s=>String(s).replace(/-(?=\d)/g,'−'),sq=Math.sqrt;
// ᾱ values whose square roots and complements' square roots are both tidy
const AB=[.64,.36,.81,.19,.96,.75,.5,.25,.9,.1];
SECS.push(
{id:'1',t:'The forward diffusion process (Weng)',
q:[
['forward process,gaussian noise','Why can x<sub>t</sub> be sampled for any t in one step, without running the chain from x<sub>0</sub>?','sums of independent Gaussians are Gaussian, so q(x<sub>t</sub>|x<sub>0</sub>) = N(√ᾱ<sub>t</sub>x<sub>0</sub>, (1 − ᾱ<sub>t</sub>)I) in closed form','the network predicts x<sub>t</sub> directly','β<sub>t</sub> is the same at every step','the forward process is deterministic','With α<sub>t</sub> = 1 − β<sub>t</sub> and ᾱ<sub>t</sub> = Π<sub>s≤t</sub> α<sub>s</sub>, the reparameterisation merges all the noise added so far into one Gaussian.'],
['forward process','As t → T, ᾱ<sub>T</sub> approaches 0 and x<sub>T</sub> becomes an isotropic Gaussian. What is its mean?',{n:0},'The mean √ᾱ<sub>T</sub>x<sub>0</sub> shrinks to 0 and the variance 1 − ᾱ<sub>T</sub> grows to 1: x<sub>T</sub> ≈ N(0, I), whatever the image was.'],
['langevin dynamics,score function','Langevin dynamics, x<sub>t</sub> = x<sub>t−1</sub> + (δ/2)∇<sub>x</sub> log p(x<sub>t−1</sub>) + √δ ε<sub>t</sub>, samples from p using only the gradient of its log-density. What is that gradient called? Type the one-word name.',{w:['score','the score','score function']},'∇<sub>x</sub> log p(x) is the score. Weng connects it to diffusion: predicting the noise is, up to a scale, estimating the score.']],
g:[
['signal and noise,forward process','Noise level',()=>{const a=[.9,.75,.5,.25,.1,.04][R(0,5)];return{q:`The forward process gives x<sub>t</sub> = √ᾱ·x<sub>0</sub> + √(1 − ᾱ)·ε with ᾱ = ${a}. For data of unit variance, what share of x<sub>t</sub>\'s variance comes from the noise? Give 2 decimals.`,a:1-a,tol:.01,ex:`The signal\'s variance is ᾱ = ${a} and the noise\'s is 1 − ᾱ = ${(1-a).toFixed(2)}. They sum to 1.`}}],
['forward process','Cumulative product of the alphas',()=>{const b=[P([.1,.2,.05]),P([.1,.2,.3]),P([.2,.4,.5])],n=R(2,3),a=b.slice(0,n).map(x=>1-x),v=a.reduce((s,x)=>s*x,1);
  return{q:`A forward process has β<sub>1</sub>, …, β<sub>${n}</sub> = ${b.slice(0,n).join(', ')}. With α<sub>t</sub> = 1 − β<sub>t</sub>, what is ᾱ<sub>${n}</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`ᾱ<sub>${n}</sub> = ${a.map(x=>D(x)).join(' × ')} = ${D(v,4)}.`}}],
['forward process,signal and noise','Sampling x_t in one step',()=>{const a=P(AB.slice(0,6)),x=R(-10,10)/10,e=R(-20,20)/10,v=sq(a)*x+sq(1-a)*e;
  return{q:`One pixel has x<sub>0</sub> = ${D(x)}. With ᾱ<sub>t</sub> = ${a} and noise draw ε = ${D(e)}, what is x<sub>t</sub> = √ᾱ<sub>t</sub>x<sub>0</sub> + √(1 − ᾱ<sub>t</sub>)ε? Give 3 decimals.`,a:v,
  ex:`√${a} = ${D(sq(a))} and √${D(1-a)} = ${D(sq(1-a))}: ${D(sq(a))}·${D(x)} + ${D(sq(1-a))}·${D(e)} = ${D(v)}.`}}],
['signal and noise','Signal-to-noise ratio',()=>{const a=P([.99,.9,.8,.5,.2,.1,.01]),v=a/(1-a);
  return{q:`At step t, ᾱ<sub>t</sub> = ${a}. What is the signal-to-noise ratio SNR(t) = ᾱ<sub>t</sub>/(1 − ᾱ<sub>t</sub>)? Give 3 decimals.`,a:v,
  ex:`${a}/${D(1-a)} = ${D(v)}. It falls from very large at t = 0 towards 0 at t = T.`}}],
['langevin dynamics,score function','One Langevin step',()=>{const mu=R(-4,4),s2=P([1,2,4]),x=R(-6,6),d=P([.1,.2,.5]),e=R(-10,10)/10,sc=-(x-mu)/s2,v=x+d/2*sc+sq(d)*e;
  return{q:`The target density is N(${M(mu)}, ${s2}), whose score is −(x − μ)/σ<sup>2</sup>. From x = ${M(x)}, take one Langevin step with δ = ${d} and noise draw ε = ${D(e)}. What is the new x? Give 3 decimals.`,a:v,
  ex:`Score at x: −(${x} − ${mu})/${s2} = ${D(sc)}. x + (δ/2)·score + √δ·ε = ${x} + ${d/2}·${D(sc)} + ${D(sq(d))}·${D(e)} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}]]},

{id:'2',t:'The reverse diffusion process (Weng)',
q:[
['reverse process,variational bound','Why is q(x<sub>t−1</sub>|x<sub>t</sub>, x<sub>0</sub>) used in the bound, rather than q(x<sub>t−1</sub>|x<sub>t</sub>)?','q(x<sub>t−1</sub>|x<sub>t</sub>) needs the whole data distribution, but conditioning on x<sub>0</sub> gives a Gaussian with closed-form mean and variance','both are intractable','q(x<sub>t−1</sub>|x<sub>t</sub>) is deterministic','x<sub>0</sub> is known at sampling time','The model p<sub>θ</sub>(x<sub>t−1</sub>|x<sub>t</sub>) is trained to match the tractable posterior q(x<sub>t−1</sub>|x<sub>t</sub>, x<sub>0</sub>) = N(μ̃<sub>t</sub>, β̃<sub>t</sub>I).'],
['reverse process','When the steps β<sub>t</sub> are small, the true reverse step q(x<sub>t−1</sub>|x<sub>t</sub>) is close to what kind of distribution? Type one word.',{w:['gaussian','normal','a gaussian','a normal distribution']},'That is why p<sub>θ</sub>(x<sub>t−1</sub>|x<sub>t</sub>) = N(μ<sub>θ</sub>(x<sub>t</sub>, t), Σ<sub>θ</sub>(x<sub>t</sub>, t)) is a sensible model.'],
['variational bound,kl divergence','The middle terms L<sub>t</sub> of the variational bound compare q(x<sub>t</sub>|x<sub>t+1</sub>, x<sub>0</sub>) with p<sub>θ</sub>(x<sub>t</sub>|x<sub>t+1</sub>). What kind of divergence is each? Type its abbreviation.',{w:['kl','kl divergence','kullback-leibler','kullback leibler']},'Each L<sub>t</sub> is a KL divergence between two Gaussians, which has a closed form. L<sub>T</sub> has no parameters and L<sub>0</sub> is a decoder term.']],
g:[
['posterior variance,reverse process','Posterior variance',()=>{const ap=P([.9,.8,.6,.5]),b=P([.02,.05,.1,.2]),at=ap*(1-b),v=(1-ap)/(1-at)*b;
  return{q:`At step t, β<sub>t</sub> = ${b}, ᾱ<sub>t−1</sub> = ${ap} and so ᾱ<sub>t</sub> = ${D(at,4)}. What is the posterior variance β̃<sub>t</sub> = (1 − ᾱ<sub>t−1</sub>)/(1 − ᾱ<sub>t</sub>)·β<sub>t</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`${D(1-ap)}/${D(1-at,4)}·${b} = ${D(v,4)}, a little below β<sub>t</sub>.`}}],
['posterior mean,reverse process','Posterior mean from x_0 and x_t',()=>{const ap=P([.81,.64,.36]),b=P([.1,.2]),a=1-b,at=ap*a,x0=R(-10,10)/10,xt=R(-20,20)/10,c0=sq(ap)*b/(1-at),ct=sq(a)*(1-ap)/(1-at),v=c0*x0+ct*xt;
  return{q:`For one pixel, x<sub>0</sub> = ${D(x0)} and x<sub>t</sub> = ${D(xt)}, with β<sub>t</sub> = ${b} (α<sub>t</sub> = ${D(a)}), ᾱ<sub>t−1</sub> = ${ap} and ᾱ<sub>t</sub> = ${D(at,4)}. What is μ̃<sub>t</sub> = (√ᾱ<sub>t−1</sub>β<sub>t</sub>/(1 − ᾱ<sub>t</sub>))x<sub>0</sub> + (√α<sub>t</sub>(1 − ᾱ<sub>t−1</sub>)/(1 − ᾱ<sub>t</sub>))x<sub>t</sub>? Give 3 decimals.`,a:v,
  ex:`The coefficients are ${D(c0,4)} and ${D(ct,4)}: ${D(c0,4)}·${D(x0)} + ${D(ct,4)}·${D(xt)} = ${D(v)}.`}}],
['kl divergence,variational bound','KL between Gaussians of equal variance',()=>{const m1=R(-10,10)/10,m2=R(-10,10)/10,s2=P([.01,.04,.1,.25]),v=(m1-m2)**2/(2*s2);
  return{q:`Two one-dimensional Gaussians share variance σ<sup>2</sup> = ${s2} and have means ${D(m1)} and ${D(m2)}. What is the KL divergence between them, (μ<sub>1</sub> − μ<sub>2</sub>)<sup>2</sup>/(2σ<sup>2</sup>)? Give 3 decimals.`,a:v,
  ex:`(${D(m1-m2)})<sup>2</sup>/(2·${s2}) = ${D(v)}. With fixed variances, each L<sub>t</sub> reduces to a squared distance between means.`}}],
['posterior mean,noise prediction','Posterior mean from the noise',()=>{const a=P([.9,.8,.95]),at=P([.64,.36,.5,.25]),xt=R(-20,20)/10,e=R(-15,15)/10,v=(xt-(1-a)/sq(1-at)*e)/sq(a);
  return{q:`Written with the noise, μ̃<sub>t</sub> = (1/√α<sub>t</sub>)(x<sub>t</sub> − ((1 − α<sub>t</sub>)/√(1 − ᾱ<sub>t</sub>))ε). For a pixel with x<sub>t</sub> = ${D(xt)}, ε = ${D(e)}, α<sub>t</sub> = ${a} and ᾱ<sub>t</sub> = ${at}, what is μ̃<sub>t</sub>? Give 3 decimals.`,a:v,
  ex:`(1 − α)/√(1 − ᾱ) = ${D(1-a)}/${D(sq(1-at),4)} = ${D((1-a)/sq(1-at),4)}; (${D(xt)} − ${D((1-a)/sq(1-at),4)}·${D(e)})/√${a} = ${D(v)}.`}}]]},

{id:'3',t:'The training loss: predicting the noise (Weng)',
q:[
['noise prediction,training loss','A diffusion model is most often trained to predict...','the noise that was added to the image','the next pixel from the previous ones','whether an image is real or fake','the class of the image','Predicting the noise with a squared error is simple and stable, and the clean image follows from it.'],
['simplified loss,loss weighting','Ho et al.\'s simplified loss L<sub>simple</sub> = E[‖ε − ε<sub>θ</sub>(x<sub>t</sub>, t)‖<sup>2</sup>] leaves out what from the true bound\'s L<sub>t</sub>?','the weighting factor in front of the squared error','the squared error itself','the random choice of t','the noise ε','Dropping the weight stresses the harder, noisier steps, and gave better samples.'],
['ncsn,langevin dynamics','Noise-conditioned score networks (Song and Ermon) estimate the score at many noise levels and generate by running which dynamics, from high noise to low? Type its name.',{w:['langevin','langevin dynamics','annealed langevin dynamics','annealed langevin']},'Annealed Langevin dynamics. Weng shows that a noise predictor gives the same score: s<sub>θ</sub> = −ε<sub>θ</sub>/√(1 − ᾱ<sub>t</sub>).']],
g:[
['noise prediction,signal and noise','Clean image from predicted noise',()=>{const a=P(AB.slice(0,6)),xt=R(-20,20)/10,e=R(-15,15)/10,v=(xt-sq(1-a)*e)/sq(a);
  return{q:`At a step with ᾱ<sub>t</sub> = ${a}, a pixel has x<sub>t</sub> = ${D(xt)} and the network predicts noise ε<sub>θ</sub> = ${D(e)}. What estimate of x<sub>0</sub> does this give? Give 3 decimals.`,a:v,
  ex:`Invert x<sub>t</sub> = √ᾱx<sub>0</sub> + √(1 − ᾱ)ε: x̂<sub>0</sub> = (${D(xt)} − ${D(sq(1-a))}·${D(e)})/${D(sq(a))} = ${D(v)}.`}}],
['training loss,noise prediction','Simple loss for one sample',()=>{const e=[R(-15,15)/10,R(-15,15)/10,R(-15,15)/10],h=e.map(x=>x+R(-6,6)/10),v=e.reduce((s,x,i)=>s+(x-h[i])**2,0);
  return{q:`A 3-pixel image was noised with ε = (${e.map(x=>D(x)).join(', ')}), and the network predicts ε<sub>θ</sub> = (${h.map(x=>D(x)).join(', ')}). What is ‖ε − ε<sub>θ</sub>‖<sup>2</sup>, the simple loss for this sample (a sum over pixels)?`,a:v,
  ex:`Differences ${e.map((x,i)=>D(x-h[i])).join(', ')}; their squares sum to ${D(v,4)}.`}}],
['score function,noise prediction','Score from predicted noise',()=>{const a=P(AB.slice(0,6)),e=R(-15,15)/10||.5,v=-e/sq(1-a);
  return{q:`At a step with ᾱ<sub>t</sub> = ${a}, the network predicts noise ε<sub>θ</sub> = ${D(e)} for a pixel. What score estimate s<sub>θ</sub> = −ε<sub>θ</sub>/√(1 − ᾱ<sub>t</sub>) does that give? Give 3 decimals.`,a:v,
  ex:`−${D(e)}/${D(sq(1-a))} = ${D(v)}. Removing noise and climbing the log-density point the same way.`.replace('−−','')}}],
['loss weighting,training loss','Weight in front of the true loss term',()=>{const b=P([.0001,.001,.01,.02]),ab=P([.99,.9,.5,.1,.01]),a=1-b,v=b/(2*a*(1-ab));
  return{q:`With σ<sub>t</sub><sup>2</sup> = β<sub>t</sub>, the bound's term L<sub>t</sub> weights ‖ε − ε<sub>θ</sub>‖<sup>2</sup> by β<sub>t</sub><sup>2</sup>/(2σ<sub>t</sub><sup>2</sup>α<sub>t</sub>(1 − ᾱ<sub>t</sub>)). For β<sub>t</sub> = ${b} and ᾱ<sub>t</sub> = ${ab}, what is that weight? Give 4 significant figures.`,a:v,
  ex:`It simplifies to β<sub>t</sub>/(2α<sub>t</sub>(1 − ᾱ<sub>t</sub>)) = ${b}/(2·${D(a,4)}·${D(1-ab)}) = ${+v.toPrecision(4)}. L<sub>simple</sub> sets it to 1.`}}]]},

{id:'4',t:'Noise schedules and the reverse-process variance (Weng)',
q:[
['noise schedule','DDPM\'s linear schedule increases β<sub>t</sub> from 10<sup>−4</sup> at t = 1 to what value at t = T?',{n:.02},'β runs linearly from 0.0001 to 0.02 over T = 1000 steps, small compared with the data range [−1, 1].'],
['cosine schedule,noise schedule','Why did Nichol and Dhariwal propose a cosine schedule?','with the linear schedule, images are nearly pure noise well before the end, so the last steps add little','the cosine is cheaper to compute','the linear schedule never reaches pure noise','it removes the need for many steps','The cosine schedule makes ᾱ<sub>t</sub> fall more gently in the middle and near both ends, which helps especially at low resolution.'],
['learned variance','Improved DDPM learns Σ<sub>θ</sub> as exp(v log β<sub>t</sub> + (1 − v) log β̃<sub>t</sub>). When v = 1, the variance equals which quantity? Type beta or beta tilde.',{w:['beta','beta t']},'v = 1 gives exp(log β<sub>t</sub>) = β<sub>t</sub>; v = 0 gives β̃<sub>t</sub>. Ho et al. fixed it at one of the two; learning the mix improves log-likelihood.']],
g:[
['noise schedule','Linear schedule value',()=>{const t=R(2,999),v=1e-4+(t-1)*(.02-1e-4)/999;
  return{q:`DDPM's linear schedule has T = 1000, β<sub>1</sub> = 0.0001 and β<sub>1000</sub> = 0.02. What is β<sub>${t}</sub>? Give 4 significant figures.`,a:v,tol:Math.max(5e-5*v,1e-7),
  ex:`β<sub>t</sub> = β<sub>1</sub> + (t − 1)(β<sub>T</sub> − β<sub>1</sub>)/(T − 1) = 0.0001 + ${t-1}·0.0199/999 = ${+v.toPrecision(4)}.`}}],
['cosine schedule,noise schedule','Cosine schedule value',()=>{const T=1000,t=P([100,250,500,750,900]),s=.008,f=u=>Math.cos((u/T+s)/(1+s)*Math.PI/2)**2,v=f(t)/f(0);
  return{q:`The cosine schedule sets ᾱ<sub>t</sub> = f(t)/f(0) with f(t) = cos<sup>2</sup>(((t/T) + s)/(1 + s)·π/2) and s = 0.008. For T = 1000, what is ᾱ<sub>${t}</sub>? Give 3 decimals.`,a:v,
  ex:`f(${t}) = ${D(f(t),4)} and f(0) = ${D(f(0),4)}, so ᾱ = ${D(v)}.`}}],
['learned variance','Interpolated variance',()=>{const b=P([.02,.01,.05]),bt=+(b*P([.5,.8,.9])).toFixed(4),v=P([.2,.5,.8]),s=Math.exp(v*Math.log(b)+(1-v)*Math.log(bt));
  return{q:`At step t, β<sub>t</sub> = ${b} and β̃<sub>t</sub> = ${bt}. The network outputs v = ${v}. What is Σ<sub>θ</sub> = exp(v log β<sub>t</sub> + (1 − v) log β̃<sub>t</sub>)? Give 4 significant figures.`,a:s,tol:5e-4*s,
  ex:`It is the geometric interpolation β<sub>t</sub><sup>v</sup>β̃<sub>t</sub><sup>1−v</sup> = ${b}<sup>${v}</sup>·${bt}<sup>${D(1-v)}</sup> = ${+s.toPrecision(4)}.`}}],
['noise schedule,forward process','Beta from consecutive alpha-bars',()=>{const a1=P([.9,.8,.6,.5]),b=P([.05,.1,.2]),a2=+(a1*(1-b)).toFixed(4),v=1-a2/a1;
  return{q:`A schedule has ᾱ<sub>t−1</sub> = ${a1} and ᾱ<sub>t</sub> = ${a2}. What is β<sub>t</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`ᾱ<sub>t</sub> = ᾱ<sub>t−1</sub>(1 − β<sub>t</sub>), so β<sub>t</sub> = 1 − ${a2}/${a1} = ${D(v,4)}.`}}]]},

{id:'5',t:'Denoising diffusion probabilistic models: training and sampling (Ho et al.)',
q:[
['ddpm sampling,ddpm','Generating an image with DDPM starts from...','pure Gaussian noise, denoised step by step','a blank image, painted in step by step','a random training image','the average image of the dataset','The reverse process turns noise into data, removing a little predicted noise at each step.'],
['ddpm training','In Algorithm 1 (training), how is the step t chosen for each example?','uniformly at random from 1 to T','always t = T','in order from 1 to T','with probability proportional to β<sub>t</sub>','Each gradient step takes x<sub>0</sub>, a uniform t, and ε ~ N(0, I), and descends ‖ε − ε<sub>θ</sub>(√ᾱ<sub>t</sub>x<sub>0</sub> + √(1 − ᾱ<sub>t</sub>)ε, t)‖<sup>2</sup>.'],
['ddpm','How many diffusion steps T did Ho et al. use in their experiments?',{n:1000},'T = 1000, with β<sub>t</sub> rising linearly from 10<sup>−4</sup> to 0.02.'],
['ddpm sampling','In Algorithm 2 (sampling), z ~ N(0, I) is added at each step except the last. What is z set to at t = 1?',{n:0},'The final step returns the mean, so no fresh noise is added to the image that is output.'],
['ddpm,sample quality','What FID did DDPM report for unconditional CIFAR-10 samples?',{n:3.17},'FID 3.17, with an Inception score of 9.46: state of the art for unconditional CIFAR-10 at the time.']],
g:[
['ddpm sampling','One sampling step',()=>{const a=P([.98,.95,.9]),at=P([.64,.36,.5,.25]),xt=R(-20,20)/10,e=R(-15,15)/10,s=P([.1,.2,.3]),z=R(-10,10)/10,v=(xt-(1-a)/sq(1-at)*e)/sq(a)+s*z;
  return{q:`One step of Algorithm 2 for a pixel: x<sub>t</sub> = ${D(xt)}, ε<sub>θ</sub>(x<sub>t</sub>, t) = ${D(e)}, α<sub>t</sub> = ${a}, ᾱ<sub>t</sub> = ${at}, σ<sub>t</sub> = ${s} and z = ${D(z)}. What is x<sub>t−1</sub> = (1/√α<sub>t</sub>)(x<sub>t</sub> − ((1 − α<sub>t</sub>)/√(1 − ᾱ<sub>t</sub>))ε<sub>θ</sub>) + σ<sub>t</sub>z? Give 3 decimals.`,a:v,
  ex:`The mean is (${D(xt)} − ${D((1-a)/sq(1-at),4)}·${D(e)})/${D(sq(a),4)} = ${D(v-s*z)}; add σz = ${D(s*z)} to get ${D(v)}.`}}],
['ddpm training,noise prediction','Training input from Algorithm 1',()=>{const a=P(AB.slice(0,6)),x=[R(-10,10)/10,R(-10,10)/10],e=[R(-20,20)/10,R(-20,20)/10],v=x.map((u,i)=>sq(a)*u+sq(1-a)*e[i]);
  return{q:`Algorithm 1 draws, for a 2-pixel image x<sub>0</sub> = (${x.map(u=>D(u)).join(', ')}), the step t with ᾱ<sub>t</sub> = ${a} and noise ε = (${e.map(u=>D(u)).join(', ')}). What input does it feed the network? Give the two pixels separated by commas, to 3 decimals.`,a:{l:v},
  ex:`x<sub>t</sub> = √ᾱx<sub>0</sub> + √(1 − ᾱ)ε = (${v.map(u=>D(u)).join(', ')}), and the target for the network's output is ε itself.`}}]]},

{id:'6',t:'Classifier-guided diffusion (Weng)',
q:[
['classifier guidance','Classifier guidance (Dhariwal and Nichol) needs...','a classifier trained on noisy images x<sub>t</sub>, whose gradient steers each sampling step','no network besides the diffusion model','a classifier trained only on clean images','a caption for every image','The classifier f<sub>φ</sub>(y|x<sub>t</sub>, t) must work at every noise level, since its gradient is taken at x<sub>t</sub>.'],
['classifier guidance,bayes rule','By Bayes\' rule, ∇<sub>x</sub> log q(x<sub>t</sub>|y) = ∇<sub>x</sub> log q(x<sub>t</sub>) + ∇<sub>x</sub> log q(y|x<sub>t</sub>) − ∇<sub>x</sub> log q(y). What is the last gradient, ∇<sub>x</sub> log q(y)?',{n:0},'q(y) does not depend on x<sub>t</sub>, so its gradient vanishes: the conditional score is the unconditional score plus the classifier\'s gradient.']],
g:[
['classifier guidance,score function','Guided noise prediction',()=>{const a=P(AB.slice(0,6)),e=R(-15,15)/10,g=R(-20,20)/10,w=P([1,2,3,5]),v=e-sq(1-a)*w*g;
  return{q:`With classifier guidance, ε̄ = ε<sub>θ</sub>(x<sub>t</sub>, t) − √(1 − ᾱ<sub>t</sub>)·w·∇<sub>x</sub> log f<sub>φ</sub>(y|x<sub>t</sub>). For a pixel, ε<sub>θ</sub> = ${D(e)}, the classifier gradient is ${D(g)}, ᾱ<sub>t</sub> = ${a} and w = ${w}. What is ε̄? Give 3 decimals.`,a:v,
  ex:`${D(e)} − ${D(sq(1-a))}·${w}·${D(g)} = ${D(v)}.`}}],
['classifier guidance,bayes rule','Guided score',()=>{const s=R(-20,20)/10,g=R(-20,20)/10,w=P([1,2,4,10]),v=s+w*g;
  return{q:`At a pixel the unconditional score is ${D(s)} and ∇<sub>x</sub> log p(y|x<sub>t</sub>) = ${D(g)}. With guidance scale w = ${w}, the sampler uses ∇ log p(x<sub>t</sub>) + w∇ log p(y|x<sub>t</sub>). What value is that?`,a:v,
  ex:`${D(s)} + ${w}·${D(g)} = ${D(v)}. Scaling by w amounts to sampling from p(x)p(y|x)<sup>w</sup>.`}}],
['classifier guidance','Sharpened class probability',()=>{const p=P([.6,.7,.55,.8]),w=P([2,3,5]),v=p**w/(p**w+(1-p)**w);
  return{q:`A classifier gives class y probability ${p} at x (two classes). Guidance with scale w = ${w} effectively uses p(y|x)<sup>w</sup>, renormalised over the classes. What probability does class y then get? Give 3 decimals.`,a:v,
  ex:`${p}<sup>${w}</sup>/(${p}<sup>${w}</sup> + ${D(1-p)}<sup>${w}</sup>) = ${D(v)}: the classifier's preference is sharpened.`}}]]},

{id:'7',t:'Classifier-free guidance (Ho and Salimans)',
q:[
['classifier-free guidance,conditional probability','Classifier-free guidance with a scale w > 1 uses...','the unconditional prediction plus w times (conditional − unconditional)','the conditional prediction divided by w','the average of w conditional predictions','the unconditional prediction only','It extrapolates past the conditional prediction, trading variety for faithfulness to the prompt.'],
['classifier-free guidance,conditioning dropout','How does classifier-free guidance obtain its unconditional model?','by replacing the condition with a null token on a random fraction of training examples, so one network learns both','by training a second network from scratch','by averaging conditional predictions over all classes','by using a pretrained classifier','With probability p<sub>uncond</sub> (0.1 or 0.2 worked well) the label is dropped, so ε<sub>θ</sub>(z, ∅) is the unconditional prediction.'],
['classifier-free guidance,sample quality','As the guidance strength w grows, does the diversity of the samples rise or fall? Type rise or fall.',{w:['fall','falls','decrease','decreases','drop','drops']},'Larger w raises the Inception score and faithfulness but lowers diversity; FID is best at a small w.']],
g:[
['classifier-free guidance','Guided prediction in the paper\'s convention',()=>{const c=R(-15,15)/10,u=R(-15,15)/10,w=P([.3,1,2,4]),v=(1+w)*c-w*u;
  return{q:`Ho and Salimans combine predictions as ε̃ = (1 + w)ε<sub>θ</sub>(z, c) − w·ε<sub>θ</sub>(z). For a pixel the conditional prediction is ${D(c)} and the unconditional ${D(u)}. With w = ${w}, what is ε̃?`,a:v,
  ex:`(1 + ${w})·${D(c)} − ${w}·${D(u)} = ${D(v)}.`}}],
['classifier-free guidance','Guided prediction with a guidance scale',()=>{const c=R(-15,15)/10,u=R(-15,15)/10,s=P([1.5,3,5,7.5]),v=u+s*(c-u);
  return{q:`Many implementations use ε̃ = ε<sub>u</sub> + s(ε<sub>c</sub> − ε<sub>u</sub>). For a pixel, ε<sub>c</sub> = ${D(c)} and ε<sub>u</sub> = ${D(u)}. With s = ${s}, what is ε̃?`,a:v,
  ex:`${D(u)} + ${s}·(${D(c)} − (${D(u)})) = ${D(v)}.`}}],
['classifier-free guidance','Converting guidance conventions',()=>{const w=P([.5,1,2,3,4,6.5]),s=1+w;
  return{q:`A guidance weight w = ${w} in Ho and Salimans' form (1 + w)ε<sub>c</sub> − wε<sub>u</sub> equals which scale s in the form ε<sub>u</sub> + s(ε<sub>c</sub> − ε<sub>u</sub>)?`,a:s,
  ex:`ε<sub>u</sub> + s(ε<sub>c</sub> − ε<sub>u</sub>) = sε<sub>c</sub> − (s − 1)ε<sub>u</sub>, so s = 1 + w = ${s}. w = 0 (s = 1) is the plain conditional model.`}}],
['implicit classifier,classifier-free guidance','Implicit classifier gradient',()=>{const a=P(AB.slice(0,6)),c=R(-15,15)/10,u=R(-15,15)/10,v=-(c-u)/sq(1-a);
  return{q:`Classifier-free guidance follows the gradient of an implicit classifier, ∇ log p<sup>i</sup>(c|z) = −(ε(z, c) − ε(z))/σ, with σ = √(1 − ᾱ<sub>t</sub>). For a pixel, ε(z, c) = ${D(c)}, ε(z) = ${D(u)} and ᾱ<sub>t</sub> = ${a}. What is this gradient? Give 3 decimals.`,a:v,
  ex:`−(${D(c)} − (${D(u)}))/${D(sq(1-a))} = ${D(v)}.`}}],
['classifier-free guidance,compute','Network evaluations with guidance',()=>{const N=P([20,50,100,250,1000]),v=2*N;
  return{q:`A sampler takes ${N} denoising steps with classifier-free guidance, evaluating the conditional and unconditional predictions separately. How many network evaluations does one image cost?`,a:v,
  ex:`Two per step: 2·${N} = ${v}. (Batching the two together saves time, not compute.)`}}]]},

{id:'8',t:'Faster sampling: DDIM and distillation (Weng)',
q:[
['ddim','DDIM with η = 0...','is deterministic: the same x<sub>T</sub> always gives the same image','adds more noise than DDPM at every step','requires a newly trained model','only works with exactly 10 steps','σ<sub>t</sub><sup>2</sup> = η·β̃<sub>t</sub>, so η = 0 removes all fresh noise; η = 1 recovers DDPM.'],
['ddim','Can DDIM sampling be used with a model trained with the ordinary DDPM objective, without retraining? Type yes or no.',{w:['yes']},'DDIM keeps the same marginals q(x<sub>t</sub>|x<sub>0</sub>), so the same ε<sub>θ</sub> works; only the sampler changes.'],
['progressive distillation','Progressive distillation trains a student to do in one step what the teacher does in two. By what factor does each round cut the number of sampling steps?',{n:2},'Each round halves the steps; the student becomes the next teacher.'],
['consistency models','A consistency model maps any point on a sampling trajectory directly to the trajectory\'s origin. Is that origin at the data end or the noise end? Type data or noise.',{w:['data','the data','data end','the data end']},'f(x<sub>t</sub>, t) = x<sub>ε</sub> for every t on one trajectory, so one evaluation can turn noise into a sample.']],
g:[
['ddim','Deterministic DDIM step',()=>{const at=P([.36,.25,.5,.64]),ap=P([.81,.9,.96]),xt=R(-20,20)/10,e=R(-15,15)/10,x0=(xt-sq(1-at)*e)/sq(at),v=sq(ap)*x0+sq(1-ap)*e;
  return{q:`DDIM with η = 0 steps from ᾱ<sub>t</sub> = ${at} to ᾱ<sub>t−1</sub> = ${ap}. A pixel has x<sub>t</sub> = ${D(xt)} and ε<sub>θ</sub> = ${D(e)}. What is x<sub>t−1</sub> = √ᾱ<sub>t−1</sub>x̂<sub>0</sub> + √(1 − ᾱ<sub>t−1</sub>)ε<sub>θ</sub>, with x̂<sub>0</sub> the predicted clean pixel? Give 3 decimals.`,a:v,
  ex:`x̂<sub>0</sub> = (${D(xt)} − ${D(sq(1-at))}·${D(e)})/${D(sq(at))} = ${D(x0)}; then ${D(sq(ap),4)}·${D(x0)} + ${D(sq(1-ap),4)}·${D(e)} = ${D(v)}.`}}],
['ddim,sampling','Steps on a DDIM subsequence',()=>{const k=P([10,20,25,50,100]),v=1000/k;
  return{q:`A model trained with T = 1000 is sampled by DDIM on the subsequence of steps 1000, ${1000-k}, ${1000-2*k}, …, ${k}. How many sampling steps is that?`,a:v,
  ex:`Every ${k}th step: 1000/${k} = ${v}.`}}],
['progressive distillation','Rounds of progressive distillation',()=>{const a=P([1024,512,256,8192]),b=P([4,8,1,2]),v=Math.log2(a/b);
  return{q:`Progressive distillation starts from a ${a}-step sampler. How many rounds of halving does it take to reach ${b} step${b>1?'s':''}?`,a:v,
  ex:`${a}/2<sup>n</sup> = ${b} gives n = log<sub>2</sub>(${a}/${b}) = ${v}.`}}],
['ddim,posterior variance','DDIM noise level',()=>{const eta=P([0,.5,1]),bt=P([.01,.04,.09,.16]),v=sq(eta*bt);
  return{q:`DDIM sets σ<sub>t</sub><sup>2</sup> = η·β̃<sub>t</sub>. With β̃<sub>t</sub> = ${bt} and η = ${eta}, what is σ<sub>t</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`σ<sub>t</sub> = √(${eta}·${bt}) = ${D(v,4)}.${eta===0?' η = 0 is the deterministic sampler.':eta===1?' η = 1 is DDPM.':''}`}}]]},

{id:'9',t:'Latent diffusion (Rombach et al.)',
q:[
['latent diffusion,compression','Latent diffusion is cheaper than diffusion on pixels because it...','denoises a small compressed representation, not the full image','uses fewer noise steps by definition','skips the decoder','needs no training data','A 512 × 512 × 3 image might become 64 × 64 × 4 latents, about 48 times fewer numbers.'],
['cross-attention,latent diffusion','How does latent diffusion condition on text?','through cross-attention layers in the U-Net: queries from the latent, keys and values from a text encoder τ<sub>θ</sub>(y)','by concatenating the caption to the image pixels','with a classifier\'s gradient','by changing the noise schedule','Attention(Q, K, V) with Q = W<sub>Q</sub>φ(z<sub>t</sub>), K = W<sub>K</sub>τ<sub>θ</sub>(y), V = W<sub>V</sub>τ<sub>θ</sub>(y) lets any modality that τ<sub>θ</sub> can encode steer the image.'],
['latent diffusion,compression','Rombach et al. compare downsampling factors f from 1 to 32. Which range of f gave the best balance of quality and cost? Give its smallest and largest value, separated by commas.',{l:[4,16]},'f = 1 or 2 trains slowly in pixel-like space; f = 32 loses too much detail. LDM-4 to LDM-16 strike the balance.'],
['autoencoders,latent diffusion','The autoencoder is trained with one of two light regularisers: a small KL penalty towards a standard normal, or vector ___. Type the missing word.',{w:['quantization','quantisation']},'KL-reg or VQ-reg keeps the latent space from having arbitrarily high variance; in the VQ case the quantisation is folded into the decoder.']],
g:[
['compression,latent diffusion','Latent size',()=>{const H=P([256,512,1024]),f=P([4,8,16]),c=P([3,4,8]),v=(H/f)**2*c;
  return{q:`An autoencoder with downsampling factor f = ${f} and ${c} latent channels encodes an ${H} × ${H} RGB image. How many numbers does the latent have?`,a:v,
  ex:`(${H}/${f})<sup>2</sup> × ${c} = ${H/f}<sup>2</sup> × ${c} = ${v}.`}}],
['compression,latent diffusion','Compression factor of the latent',()=>{const H=P([256,512,1024]),f=P([4,8,16]),c=P([3,4,8]),v=H*H*3/((H/f)**2*c);
  return{q:`An ${H} × ${H} × 3 image is encoded with f = ${f} into ${c} channels. By what factor does the latent shrink the number of values? Give 3 decimals if it is not whole.`,a:v,
  ex:`3f<sup>2</sup>/c = 3·${f*f}/${c} = ${D(v)}.`}}],
['cross-attention','Size of a cross-attention map',()=>{const n=P([16,32,64]),m=P([77,64,128]),v=n*n*m;
  return{q:`A U-Net layer works on a ${n} × ${n} latent feature map and cross-attends to ${m} text-encoder tokens. How many entries does one head's attention matrix have?`,a:v,
  ex:`Each of the ${n*n} spatial positions is a query, each of the ${m} tokens a key: ${n*n} × ${m} = ${v}.`}}]]},

{id:'10',t:'Diffusion transformers (Peebles and Xie)',
q:[
['adaptive layer norm,diffusion transformers','DiT\'s best conditioning block regresses layer-norm scale and shift from the timestep and class, and initialises each block\'s residual scale to zero so the block starts as the identity. It is called adaLN-___. Type the missing word.',{w:['zero']},'adaLN-Zero beat in-context conditioning, cross-attention and plain adaLN, and costs the least compute.'],
['diffusion transformers,scaling','What did Peebles and Xie find best predicts DiT\'s sample quality?','its forward-pass Gflops: more compute, from depth, width or more tokens, gives lower FID','the parameter count alone','the patch size alone, whatever the model size','the depth of an added U-Net','Models with similar Gflops reach similar FID even with different parameter counts; small patches raise Gflops by adding tokens.'],
['diffusion transformers,sample quality','What FID did DiT-XL/2 reach on class-conditional ImageNet 256 × 256 with classifier-free guidance?',{n:2.27},'FID 2.27, the best at the time, beating the earlier U-Net diffusion models.']],
g:[
['patchify,diffusion transformers','Token count of a DiT',()=>{const I=P([32,64]),p=P([2,4,8]),v=(I/p)**2;
  return{q:`DiT patchifies an I × I × C latent with patch size p. For I = ${I} and p = ${p}, how many tokens does the transformer see?`,a:v,
  ex:`T = (I/p)<sup>2</sup> = ${I/p}<sup>2</sup> = ${v}. (A 256 × 256 image gives a 32 × 32 × 4 latent.)`}}],
['patchify,compute','Tokens when the patch size halves',()=>{const I=P([32,64]),p=P([4,8]),a=(I/p)**2,b=(I/(p/2))**2;
  return{q:`Going from DiT-XL/${p} to DiT-XL/${p/2} on an ${I} × ${I} latent, the number of tokens goes from ${a} to how many?`,a:b,
  ex:`(${I}/${p/2})<sup>2</sup> = ${b}: halving p quadruples the tokens, and so at least quadruples Gflops, with the same parameters.`}}],
['adaptive layer norm,diffusion transformers','adaLN-Zero residual',()=>{const x=R(-20,20)/10,y=R(-20,20)/10,a=P([0,.1,.5,1]),v=x+a*y;
  return{q:`In an adaLN-Zero block the output is x + α·y, where y is the block's attention or MLP output and α is regressed from the conditioning. For x = ${D(x)}, y = ${D(y)} and α = ${a}, what is the output?`,a:v,
  ex:`${D(x)} + ${a}·${D(y)} = ${D(v)}.${a===0?' At initialisation α = 0, so the block is the identity.':''}`}}],
['patchify','Outputs per token of the final layer',()=>{const p=P([2,4,8]),C=P([4,8]),v=p*p*2*C;
  return{q:`DiT's final layer decodes each token into a p × p × 2C tensor: predicted noise and a diagonal covariance. For p = ${p} and C = ${C} latent channels, how many numbers is that per token?`,a:v,
  ex:`${p}·${p}·2·${C} = ${v}.`}}]]},

{id:'11',t:'Flow matching (Lipman et al.)',
q:[
['flow matching,differential equations','Sampling from a flow-matching model amounts to...','solving an ODE along the learned velocity field, from noise to data','running a Markov chain for 1000 steps','inverting a discriminator','sampling tokens one at a time','Straight paths make the ODE easy, so a handful of Euler steps can be enough.'],
['conditional flow matching','Why train on the conditional loss E‖v<sub>t</sub>(x) − u<sub>t</sub>(x|x<sub>1</sub>)‖<sup>2</sup> instead of regressing on u<sub>t</sub>(x)?','u<sub>t</sub>(x) is intractable, while u<sub>t</sub>(x|x<sub>1</sub>) has a closed form, and the two losses have the same gradient','the conditional loss is a lower bound on the likelihood','u<sub>t</sub>(x|x<sub>1</sub>) needs no data','the two losses have different optima, and the conditional one is better','The marginal field mixes the conditional ones over all data points; Lipman et al. prove the two objectives differ by a constant.'],
['optimal transport path','In Lipman et al.\'s optimal-transport path, σ<sub>t</sub> = 1 − (1 − σ<sub>min</sub>)t and μ<sub>t</sub> = t·x<sub>1</sub>. What is σ<sub>t</sub> at t = 0, where the path starts from noise?',{n:1},'At t = 0, p<sub>0</sub> = N(0, I); at t = 1 the path is a narrow Gaussian of width σ<sub>min</sub> around the data point x<sub>1</sub>.']],
g:[
['flow matching,optimal transport path','Point on the straight path',()=>{const t=P([.25,.5,.75,.1,.9]),x0=R(-20,20)/10,x1=R(-20,20)/10,v=(1-t)*x0+t*x1;
  return{q:`With σ<sub>min</sub> = 0 the optimal-transport path is x<sub>t</sub> = (1 − t)x<sub>0</sub> + t·x<sub>1</sub>, from noise x<sub>0</sub> to data x<sub>1</sub>. For x<sub>0</sub> = ${D(x0)}, x<sub>1</sub> = ${D(x1)} and t = ${t}, what is x<sub>t</sub>?`,a:v,
  ex:`${D(1-t)}·${D(x0)} + ${t}·${D(x1)} = ${D(v)}.`}}],
['conditional flow matching,optimal transport path','Target velocity on the straight path',()=>{const x0=[R(-20,20)/10,R(-20,20)/10],x1=[R(-20,20)/10,R(-20,20)/10],v=x1.map((u,i)=>u-x0[i]);
  return{q:`With σ<sub>min</sub> = 0, the conditional target velocity along x<sub>t</sub> = (1 − t)x<sub>0</sub> + t·x<sub>1</sub> is the same at every t. For x<sub>0</sub> = (${x0.map(u=>D(u)).join(', ')}) and x<sub>1</sub> = (${x1.map(u=>D(u)).join(', ')}), what is it? Give the two components separated by commas.`,a:{l:v},
  ex:`d x<sub>t</sub>/dt = x<sub>1</sub> − x<sub>0</sub> = (${v.map(u=>D(u)).join(', ')}).`}}],
['euler method,flow matching','Euler steps along a velocity field',()=>{const c=R(-5,5),x=R(-5,5),h=P([.25,.5]),n=2;let y=x;for(let i=0;i<n;i++)y=y+h*(c-y);
  return{q:`A learned velocity field is v(x) = ${M(c)} − x. Starting from x = ${M(x)}, take ${n} Euler steps of size h = ${h}, each x ← x + h·v(x). Where do you end up? Give 4 decimals.`,a:y,tol:.0002,
  ex:`Step 1: ${M(x)} + ${h}·(${M(c)} − ${M(x)}) = ${D(x+h*(c-x),4)}. Step 2 gives ${D(y,4)}.`}}],
['optimal transport path,conditional flow matching','Conditional velocity at a point',()=>{const s=P([.01,.05,.1]),t=P([.25,.5,.75]),x=R(-20,20)/10,x1=R(-20,20)/10,v=(x1-(1-s)*x)/(1-(1-s)*t);
  return{q:`For the optimal-transport path with σ<sub>min</sub> = ${s}, u<sub>t</sub>(x|x<sub>1</sub>) = (x<sub>1</sub> − (1 − σ<sub>min</sub>)x)/(1 − (1 − σ<sub>min</sub>)t). What is it at x = ${D(x)}, x<sub>1</sub> = ${D(x1)}, t = ${t}? Give 3 decimals.`,a:v,
  ex:`(${D(x1)} − ${D(1-s)}·${D(x)})/(1 − ${D(1-s)}·${t}) = ${D(x1-(1-s)*x,4)}/${D(1-(1-s)*t,4)} = ${D(v)}.`}}]]});

// ---- Final exam: same ideas, new forms ----
const FIN={q:[
['latent diffusion,patchify','Stable-Diffusion-style models run the denoiser on a latent, and DiT runs a transformer on latent patches. What do the two share?','both denoise in an autoencoder\'s latent space and decode only at the end','both denoise RGB pixels directly','both need a classifier for guidance','both avoid any noise schedule','DiT is trained on the latents of a pretrained VAE; only the denoising network differs (U-Net or transformer).'],
['flow matching,ddim','A deterministic DDIM sampler and a flow-matching sampler are alike in that both...','integrate a deterministic path from noise to data, so fewer, larger steps are possible','add fresh Gaussian noise at every step','require 1000 network evaluations','are trained with a discriminator','DDIM with η = 0 follows an ODE implied by the diffusion model; flow matching learns the ODE\'s velocity directly.'],
['posterior variance','With the convention ᾱ<sub>0</sub> = 1, what is the posterior variance β̃<sub>1</sub> = (1 − ᾱ<sub>0</sub>)/(1 − ᾱ<sub>1</sub>)·β<sub>1</sub>?',{n:0},'The first reverse step is deterministic given x<sub>0</sub>: knowing x<sub>0</sub> leaves no uncertainty about x<sub>0</sub>.']],
g:[
['forward process,noise schedule','Steps until the signal fades',()=>{const b=P([.01,.02,.05]),th=P([.5,.1,.01]),t=Math.ceil(Math.log(th)/Math.log(1-b));
  return{q:`A forward process uses the same β = ${b} at every step. After how many steps does ᾱ<sub>t</sub> first fall below ${th}?`,a:t,
  ex:`ᾱ<sub>t</sub> = (1 − β)<sup>t</sup> < ${th} when t > ln ${th}/ln ${D(1-b)} = ${D(Math.log(th)/Math.log(1-b))}, so t = ${t}.`}}],
['signal and noise','Noise share from the signal-to-noise ratio',()=>{const s=P([.25,1,3,4,9,19,99]),v=1/(1+s);
  return{q:`A noise level has signal-to-noise ratio ᾱ/(1 − ᾱ) = ${s}. What is 1 − ᾱ, the share of the variance that is noise? Give 3 decimals.`,a:v,
  ex:`ᾱ = SNR/(1 + SNR), so 1 − ᾱ = 1/(1 + ${s}) = ${D(v)}.`}}],
['noise prediction,forward process','Recovering the noise that was added',()=>{const a=P(AB.slice(0,6)),x0=R(-10,10)/10,e=R(-20,20)/10,xt=+(sq(a)*x0+sq(1-a)*e).toFixed(4),v=(xt-sq(a)*x0)/sq(1-a);
  return{q:`A pixel with clean value ${D(x0)} was noised to x<sub>t</sub> = ${xt} at a step with ᾱ<sub>t</sub> = ${a}. What noise value ε was drawn? Give 3 decimals.`,a:v,
  ex:`ε = (x<sub>t</sub> − √ᾱx<sub>0</sub>)/√(1 − ᾱ) = (${xt} − ${D(sq(a))}·${D(x0)})/${D(sq(1-a))} = ${D(v)}. This is the target the network is trained to output.`}}],
['kl divergence','KL between Gaussians of different widths',()=>{const m1=R(-5,5)/5,m2=R(-5,5)/5,s1=P([.5,1]),s2=P([1,2]),v=Math.log(s2/s1)+(s1*s1+(m1-m2)**2)/(2*s2*s2)-.5;
  return{q:`What is KL(N(${D(m1)}, ${s1}<sup>2</sup>) ‖ N(${D(m2)}, ${s2}<sup>2</sup>)) = ln(σ<sub>2</sub>/σ<sub>1</sub>) + (σ<sub>1</sub><sup>2</sup> + (μ<sub>1</sub> − μ<sub>2</sub>)<sup>2</sup>)/(2σ<sub>2</sub><sup>2</sup>) − 1/2? Give 4 decimals.`,a:v,tol:.0002,
  ex:`ln(${s2}/${s1}) + (${s1*s1} + ${D((m1-m2)**2,4)})/${2*s2*s2} − 0.5 = ${D(v,4)}.`}}],
['training loss,loss weighting','Noise error as a clean-image error',()=>{const a=P([.9,.8,.5,.2,.1]),v=(1-a)/a;
  return{q:`At a step with ᾱ<sub>t</sub> = ${a}, an error in the predicted noise turns into an error in x̂<sub>0</sub> = (x<sub>t</sub> − √(1 − ᾱ)ε̂)/√ᾱ. By what factor is ‖x<sub>0</sub> − x̂<sub>0</sub>‖<sup>2</sup> larger than ‖ε − ε̂‖<sup>2</sup>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`x<sub>0</sub> − x̂<sub>0</sub> = (√(1 − ᾱ)/√ᾱ)(ε̂ − ε), so the squared error scales by (1 − ᾱ)/ᾱ = ${D(v,4)}. Noisy steps magnify errors, which is why the weighting matters.`}}],
['cosine schedule,noise schedule','Beta of the cosine schedule',()=>{const T=1000,t=P([200,400,600,800]),s=.008,f=u=>Math.cos((u/T+s)/(1+s)*Math.PI/2)**2,v=1-f(t)/f(t-1);
  return{q:`For the cosine schedule (ᾱ<sub>t</sub> = f(t)/f(0), f(t) = cos<sup>2</sup>(((t/T) + s)/(1 + s)·π/2), s = 0.008, T = 1000), what is β<sub>${t}</sub> = 1 − ᾱ<sub>${t}</sub>/ᾱ<sub>${t-1}</sub>? Give 3 significant figures.`,a:v,tol:6e-3*v,
  ex:`β<sub>t</sub> = 1 − f(${t})/f(${t-1}) = 1 − ${D(f(t),6)}/${D(f(t-1),6)} = ${+v.toPrecision(3)}.`}}],
['ddpm sampling,posterior variance','A sampling step with the posterior variance',()=>{const ap=P([.81,.64]),b=P([.1,.2]),a=1-b,at=ap*a,xt=R(-20,20)/10,e=R(-15,15)/10,z=R(-10,10)/10,bt=(1-ap)/(1-at)*b,mu=(xt-b/sq(1-at)*e)/sq(a),v=mu+sq(bt)*z;
  return{q:`Sample one reverse step with σ<sub>t</sub><sup>2</sup> = β̃<sub>t</sub>. A pixel has x<sub>t</sub> = ${D(xt)} and ε<sub>θ</sub> = ${D(e)}; β<sub>t</sub> = ${b}, ᾱ<sub>t−1</sub> = ${ap}, ᾱ<sub>t</sub> = ${D(at,4)}; the fresh noise is z = ${D(z)}. What is x<sub>t−1</sub>? Give 3 decimals.`,a:v,
  ex:`β̃<sub>t</sub> = ${D(1-ap)}/${D(1-at,4)}·${b} = ${D(bt,4)}, so σ<sub>t</sub> = ${D(sq(bt),4)}. Mean (${D(xt)} − (${b}/${D(sq(1-at),4)})·${D(e)})/${D(sq(a),4)} = ${D(mu,4)}. x<sub>t−1</sub> = ${D(mu,4)} + ${D(sq(bt),4)}·${D(z)} = ${D(v)}.`}}],
['classifier-free guidance','Guided prediction for three pixels',()=>{const c=[R(-10,10)/10,R(-10,10)/10,R(-10,10)/10],u=[R(-10,10)/10,R(-10,10)/10,R(-10,10)/10],w=P([1,2,3]),v=c.map((x,i)=>(1+w)*x-w*u[i]);
  return{q:`With Ho and Salimans' weight w = ${w}, combine the conditional prediction (${c.map(x=>D(x)).join(', ')}) and the unconditional one (${u.map(x=>D(x)).join(', ')}). Give the three guided values separated by commas.`,a:{l:v},
  ex:`Pixel by pixel, (1 + w)ε<sub>c</sub> − wε<sub>u</sub> = (${v.map(x=>D(x)).join(', ')}).`}}],
['conditioning dropout,classifier-free guidance','Unconditional examples in a batch',()=>{const p=P([.1,.2]),B=P([64,128,256,512]),v=p*B;
  return{q:`Training for classifier-free guidance drops the condition with probability p<sub>uncond</sub> = ${p}. In a batch of ${B} examples, how many are unconditional on average?`,a:v,
  ex:`${p}·${B} = ${D(v)}. Those examples teach the same network ε<sub>θ</sub>(z, ∅).`}}],
['classifier guidance,score function','Score of a guided Gaussian',()=>{const mu=R(-3,3),x=R(-4,4),g=R(-10,10)/10,w=P([2,3]),s=-(x-mu),v=s+w*g;
  return{q:`An unconditional model's density at the current noise level is N(${M(mu)}, 1). A classifier's gradient ∇<sub>x</sub> log p(y|x) at x = ${M(x)} is ${D(g)}. With guidance scale w = ${w}, what guided score does the sampler follow at x?`,a:v,
  ex:`The Gaussian's score is −(x − μ) = ${D(s)}; adding w times the classifier gradient: ${D(s)} + ${w}·${D(g)} = ${D(v)}.`}}],
['ddim,compute','Network calls of a guided few-step sampler',()=>{const N=P([64,128,256]),r=P([2,3,4]),v=2*N/2**r;
  return{q:`A ${N}-step DDIM sampler with classifier-free guidance is shortened by ${r} rounds of progressive distillation, each halving the steps, but guidance still needs two evaluations per step. How many network evaluations does one image take after distillation?`,a:v,
  ex:`${N}/2<sup>${r}</sup> = ${N/2**r} steps, times 2 = ${D(v)}.`}}],
['patchify,latent diffusion','Tokens for a DiT on an image',()=>{const H=P([256,512]),f=8,p=P([2,4,8]),v=(H/f/p)**2;
  return{q:`A ${H} × ${H} image is encoded by a VAE with downsampling factor 8, and a DiT patchifies the latent with p = ${p}. How many tokens does the transformer see?`,a:v,
  ex:`The latent is ${H/f} × ${H/f}; (${H/f}/${p})<sup>2</sup> = ${v} tokens.`}}],
['patchify,compute','Attention cost when the patch size halves',()=>{const p=P([8,4]),v=16;
  return{q:`DiT goes from patch size ${p} to ${p/2} on the same latent. By what factor does the number of query–key pairs in each self-attention layer grow?`,a:v,
  ex:`Tokens grow by 4, and query–key pairs by 4<sup>2</sup> = 16. (The MLPs grow by 4.)`}}],
['flow matching,conditional flow matching','Flow-matching loss for one sample',()=>{const x0=[R(-10,10)/10,R(-10,10)/10],x1=[R(-10,10)/10,R(-10,10)/10],vp=[R(-15,15)/10,R(-15,15)/10],u=x1.map((x,i)=>x-x0[i]),v=u.reduce((s,x,i)=>s+(vp[i]-x)**2,0);
  return{q:`For one pair of noise x<sub>0</sub> = (${x0.map(x=>D(x)).join(', ')}) and data x<sub>1</sub> = (${x1.map(x=>D(x)).join(', ')}) on the straight path (σ<sub>min</sub> = 0), the network predicts velocity (${vp.map(x=>D(x)).join(', ')}) at some t. What is the squared-error loss ‖v<sub>θ</sub> − u<sub>t</sub>‖<sup>2</sup>? Give 3 decimals.`,a:v,
  ex:`u<sub>t</sub> = x<sub>1</sub> − x<sub>0</sub> = (${u.map(x=>D(x)).join(', ')}); the squared distance is ${D(v)}.`}}],
['euler method,differential equations','Euler on a curved field',()=>{const n=P([2,4,5]),x=R(1,5),h=1/n,v=x*(1-h)**n;
  return{q:`The ODE dx/dt = −x is integrated from t = 0 to t = 1 with ${n} Euler steps, starting at x = ${x}. What value do you reach? Give 4 decimals.`,a:v,tol:.0002,
  ex:`Each step multiplies x by (1 − ${D(h,4)}): ${x}·${D(1-h,4)}<sup>${n}</sup> = ${D(v,4)}, against the exact ${D(x*Math.exp(-1),4)}. Curved paths need more steps, which is why straight flows sample faster.`}}],
['compression,latent diffusion','Latent memory for a large image',()=>{const H=P([1024,2048]),f=P([8,16]),c=4,bytes=P([2,4]),v=(H/f)**2*c*bytes/1024;
  return{q:`A ${H} × ${H} image is encoded with f = ${f} into 4 channels, stored at ${bytes} bytes per number. How many kibibytes (1 KiB = 1024 bytes) does the latent take?`,a:v,
  ex:`(${H}/${f})<sup>2</sup>·4 = ${(H/f)**2*4} numbers × ${bytes} bytes = ${(H/f)**2*4*bytes} bytes = ${D(v)} KiB.`}}],
['signal and noise,forward process','Variance of x_t for data of any variance',()=>{const a=P([.9,.5,.2]),s=P([.25,.5,2,4]),v=a*s+1-a;
  return{q:`Data with variance ${s} (not 1) goes through x<sub>t</sub> = √ᾱx<sub>0</sub> + √(1 − ᾱ)ε with ᾱ = ${a}. What is the variance of x<sub>t</sub>? Give 3 decimals.`,a:v,
  ex:`ᾱ·${s} + (1 − ᾱ) = ${D(a*s)} + ${D(1-a)} = ${D(v)}. Only unit-variance data keeps the variance at 1, which is why images are scaled to [−1, 1].`}}],
['score function,posterior mean','Best guess of x_0 for Gaussian data',()=>{const a=P([.9,.5,.2]),s=P([.25,1,4]),xt=R(-20,20)/10,v=sq(a)*s*xt/(a*s+1-a);
  return{q:`If the data were Gaussian, x<sub>0</sub> ~ N(0, ${s}), then E[x<sub>0</sub>|x<sub>t</sub>] = √ᾱ·${s}·x<sub>t</sub>/(ᾱ·${s} + 1 − ᾱ). With ᾱ = ${a} and x<sub>t</sub> = ${D(xt)}, what is it? Give 3 decimals.`,a:v,
  ex:`${D(sq(a),4)}·${s}·${D(xt)}/${D(a*s+1-a)} = ${D(v)}. A perfect noise predictor gives exactly this posterior mean (Tweedie's formula).`}}],
['cross-attention,latent diffusion','Parameters of a cross-attention layer',()=>{const d=P([320,640,1280]),e=P([768,1024]),v=d*d+2*e*d;
  return{q:`A cross-attention layer has W<sub>Q</sub> mapping the U-Net's ${d}-dimensional features to ${d}, and W<sub>K</sub>, W<sub>V</sub> mapping ${e}-dimensional text embeddings to ${d}. Without biases or the output projection, how many parameters do the three matrices have?`,a:v,
  ex:`${d}·${d} + 2·${e}·${d} = ${v}.`}}],
['posterior variance,noise schedule','How much smaller the posterior variance is',()=>{const ap=P([.99,.9,.5,.1]),b=P([.01,.02,.1]),at=ap*(1-b),v=(1-ap)/(1-at);
  return{q:`At a step with ᾱ<sub>t−1</sub> = ${ap} and β<sub>t</sub> = ${b}, what is the ratio β̃<sub>t</sub>/β<sub>t</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`ᾱ<sub>t</sub> = ${ap}·${D(1-b)} = ${D(at,4)}. β̃<sub>t</sub>/β<sub>t</sub> = (1 − ᾱ<sub>t−1</sub>)/(1 − ᾱ<sub>t</sub>) = ${D(1-ap)}/${D(1-at,4)} = ${D(v,4)}. Late in the chain the two are almost equal, which is why either choice of σ<sub>t</sub><sup>2</sup> works.`}}],
['langevin dynamics','Langevin step with no noise',()=>{const mu=R(-4,4),x=R(-6,6),d=P([.2,.5,1]),n=2;let y=x;for(let i=0;i<n;i++)y=y+d/2*(mu-y);
  return{q:`Run ${n} Langevin steps on N(${M(mu)}, 1) (score μ − x), starting from x = ${M(x)}, with δ = ${d} and the noise draws both 0. Where does x end? Give 4 decimals.`,a:y,tol:.0002,
  ex:`Each step x ← x + (δ/2)(μ − x) moves ${D(d/2)} of the way to the mean: ${D(y,4)}. With the noise it would sample the distribution instead of settling at its mode.`}}]]};
course('dif',{fresh:1,secs:SECS,fin:FIN});}
