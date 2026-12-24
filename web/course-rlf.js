// Reinforcement learning from feedback, by the sections of Sutton and Barto, Reinforcement Learning: An Introduction
// (2nd ed., chapters 2, 3 and 13), then one section for each paper: InstructGPT, PPO, DPO, GRPO and DeepSeek-R1.
// Computations are typed; multiple choice is kept for conceptual questions (at most a third of a quiz).
// The final exam's problems appear in no quiz. Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const D=(x,d=3)=>{let s=String(+(+x).toFixed(d));if(s==='-0')s='0';return s.replace('-','−')};
const P=a=>a[R(0,a.length-1)],sig=x=>1/(1+Math.exp(-x)),nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
// ---- Chapter 2: Multi-armed bandits ----
SECS.push(
{id:'2.1',t:'The k-armed bandit and action-value methods',
q:[
['greedy action selection','Selecting, at every step, the action whose estimated value is currently highest is called ___ action selection. Type the missing word.',{w:['greedy']},'Greedy selection exploits current knowledge: A<sub>t</sub> = argmax<sub>a</sub> Q<sub>t</sub>(a).'],
['exploration','Choosing a non-greedy action so as to improve its value estimate is called ___. Type the missing word.',{w:['exploration','exploring']},'Exploration gives up some reward now to learn which actions are really better; exploitation takes the best-looking action.'],
['10-armed testbed','In the 10-armed testbed, each true value q<sub>*</sub>(a) is drawn from a normal distribution with mean 0 and variance 1, and each reward from a normal distribution with mean q<sub>*</sub>(A<sub>t</sub>). What is the variance of a reward around its q<sub>*</sub>(A<sub>t</sub>)?',{n:1},'Rewards are drawn from N(q<sub>*</sub>(A<sub>t</sub>), 1), so the noise has unit variance.'],
['10-armed testbed,exploration','On the 10-armed testbed, ε = 0.1 finds the optimal action sooner than ε = 0.01, yet in the long run ε = 0.01 does better. Why?','ε = 0.1 keeps taking a random action 10% of the time, so it can take the optimal action only about 91% of the time','ε = 0.01 uses a larger step size','ε = 0.1 stops exploring once it has found the best action','the true values drift over time, which favours a small ε','Once both have found the optimal action, the exploratory picks cap how often each takes it: 1 − ε + ε/k is 0.91 for ε = 0.1 and 0.991 for ε = 0.01.']],
g:[
['action-value estimates','Sample-average estimate',()=>{const n=R(3,6),r=Array.from({length:n},()=>R(-3,9)),m=r.reduce((a,b)=>a+b,0)/n;
  return{q:`An action has been taken ${n} times, with rewards ${r.join(', ').replace(/-/g,'−')}. What is its sample-average estimate Q? Give 3 decimals if it is not whole.`,a:m,ex:`Q = (sum of rewards)/(number of times) = ${D(r.reduce((a,b)=>a+b,0))}/${n} = ${D(m)}.`}}],
['epsilon-greedy,action selection','Chance of the greedy action',()=>{const k=P([2,3,4,5,10]),e=P([.05,.1,.2,.25,.4]),g=R(0,1),v=g?1-e+e/k:e/k;
  return{q:`An ε-greedy agent with ε = ${e} has ${k} actions and one greedy action (no ties). What is the probability that it selects ${g?'the greedy action':'one particular non-greedy action'} on a step? Give 4 decimals.`,a:v,tol:.0002,
  ex:g?`It exploits with probability 1 − ε and also lands on the greedy action in 1/${k} of its random picks: 1 − ${e} + ${e}/${k} = ${D(v,4)}.`:`Only a random pick can choose it, and the random pick is uniform over all ${k} actions: ${e}/${k} = ${D(v,4)}.`}}],
['epsilon-greedy,expected reward','Long-run reward of ε-greedy',()=>{const k=P([3,4]),q=Array.from({length:k},()=>R(-2,6));while(new Set(q).size<k)q[R(0,k-1)]=R(-2,6);const e=P([.1,.2,.05]),mx=Math.max(...q),mean=q.reduce((a,b)=>a+b,0)/k,v=(1-e)*mx+e*mean;
  return{q:`A bandit has ${k} actions with true values ${q.join(', ').replace(/-/g,'−')}. An ε-greedy agent with ε = ${e} has run so long that its estimates are exact. What is its expected reward per step? Give 3 decimals.`,a:v,
  ex:`With probability 1 − ε it takes the best action (${mx}); with probability ε it picks uniformly, worth the mean ${D(mean)}. So (1 − ${e})·${mx} + ${e}·${D(mean)} = ${D(v)}.`.replace(/(\d) − (\d)/g,'$1 − $2')}}],
['greedy action selection,action-value estimates','Greedy choice from a history',()=>{for(;;){const h=[];for(let i=0;i<7;i++)h.push([R(1,3),R(0,8)]);const Q=[1,2,3].map(a=>{const r=h.filter(x=>x[0]===a).map(x=>x[1]);return r.length?r.reduce((s,x)=>s+x,0)/r.length:null});
  if(Q.some(x=>x===null))continue;const mx=Math.max(...Q);if(Q.filter(x=>Math.abs(x-mx)<.2).length>1)continue;const b=Q.indexOf(mx)+1;
  return{q:`An agent with three actions and sample-average estimates has seen: ${h.map(x=>`action ${x[0]} → ${x[1]}`).join('; ')}. Which action does greedy selection take next? Type its number.`,a:b,
  ex:`The estimates are Q(1) = ${D(Q[0])}, Q(2) = ${D(Q[1])}, Q(3) = ${D(Q[2])}. The largest is Q(${b}).`}}}]]},

{id:'2.4',t:'Incremental implementation and nonstationary problems',
q:[
['incremental update','In the update NewEstimate ← OldEstimate + StepSize·[Target − OldEstimate], which step size, as a function of n, makes the estimate after n rewards exactly their sample average? Give an expression in <i>n</i>.',{e:'1/n',v:'n',d:[1,10],show:'1/<i>n</i>'},'Q<sub>n+1</sub> = Q<sub>n</sub> + (1/n)[R<sub>n</sub> − Q<sub>n</sub>] is the sample average of R<sub>1</sub>, …, R<sub>n</sub>, computed with constant memory.'],
['step-size conditions,nonstationary problems','A constant step size α in (0, 1] fails which of the two conditions that guarantee the estimates converge?','Σα<sub>n</sub><sup>2</sup> < ∞','Σα<sub>n</sub> = ∞','both of them','neither of them','With α constant, Σα<sub>n</sub> = ∞ holds but Σα<sub>n</sub><sup>2</sup> = ∞ too, so the estimates keep moving with the latest rewards, which is what you want when the target drifts.'],
['step-size conditions','The sample-average step sizes α<sub>n</sub> = 1/<i>n</i> satisfy the condition Σα<sub>n</sub><sup>2</sup> < ∞. What is Σ<sub><i>n</i> ≥ 1</sub> 1/<i>n</i><sup>2</sup> exactly?',{n:Math.PI**2/6,show:'π<sup>2</sup>/6'},'This is the Basel problem. The other condition holds too: Σ1/n diverges, so the steps are large enough to overcome any start.']],
g:[
['incremental update','Incremental sample average',()=>{const n=R(2,9),Q=R(-2,8),r=R(-4,12),v=Q+(r-Q)/(n+1);
  return{q:`An action's sample-average estimate after ${n} rewards is ${String(Q).replace('-','−')}. Its next reward is ${String(r).replace('-','−')}. What is the new estimate? Give 3 decimals if it is not whole.`,a:v,
  ex:`Q ← Q + (R − Q)/(n + 1) = ${Q} + (${r} − ${Q})/${n+1} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['exponential recency-weighted average,incremental update','Constant step-size update',()=>{const a=P([.1,.2,.25,.5]),Q=R(-3,8),r=R(-5,12),v=Q+a*(r-Q);
  return{q:`With constant step size α = ${a}, the estimate is Q = ${String(Q).replace('-','−')} and the next reward is ${String(r).replace('-','−')}. What is the new estimate?`,a:v,
  ex:`Q + α(R − Q) = ${Q} + ${a}·(${r} − ${Q}) = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['exponential recency-weighted average','Weight on an old reward',()=>{const a=P([.1,.2,.3,.5]),n=R(3,8),w=R(0,1),v=w?a*(1-a)**(n-1):(1-a)**n;
  return{q:`With constant step size α = ${a}, Q<sub>${n+1}</sub> is a weighted average of Q<sub>1</sub> and the rewards R<sub>1</sub>, …, R<sub>${n}</sub>. What weight does it give ${w?'R<sub>1</sub>':'the initial estimate Q<sub>1</sub>'}? Give 4 decimals.`,a:v,tol:.0002,
  ex:w?`R<sub>i</sub> gets weight α(1 − α)<sup>n−i</sup>; here ${a}·${D(1-a)}<sup>${n-1}</sup> = ${D(v,4)}.`:`Q<sub>1</sub> gets weight (1 − α)<sup>n</sup> = ${D(1-a)}<sup>${n}</sup> = ${D(v,4)}.`}}],
['exponential recency-weighted average,nonstationary problems','Total weight on the rewards',()=>{const a=P([.1,.2,.3,.4]),n=R(2,10),v=1-(1-a)**n;
  return{q:`With constant step size α = ${a}, what is the total weight that Q<sub>${n+1}</sub> gives to all ${n} rewards together? Give 4 decimals.`,a:v,tol:.0002,
  ex:`The weights on Q<sub>1</sub> and the rewards sum to 1, and Q<sub>1</sub> has weight (1 − α)<sup>n</sup>, so the rewards share 1 − ${D(1-a)}<sup>${n}</sup> = ${D(v,4)}.`}}]]},

{id:'2.6',t:'Optimistic initial values and upper-confidence-bound action selection',
q:[
['optimistic initial values,incremental update','With sample averages (step size 1/n), after how many rewards for an action does its initial estimate Q<sub>1</sub> stop affecting the estimate?',{n:1},'Q<sub>2</sub> = Q<sub>1</sub> + (1/1)(R<sub>1</sub> − Q<sub>1</sub>) = R<sub>1</sub>: the bias disappears after the first reward. With a constant α it only fades.'],
['optimistic initial values,nonstationary problems','Why do optimistic initial values do little for nonstationary problems?','their push to explore is temporary, at the start, and a change later needs fresh exploration','they make the estimates diverge','they require knowing the true values in advance','they work only together with UCB','Disappointment with every action drives early exploration, but once the estimates settle nothing makes the agent explore again.'],
['upper confidence bound','In UCB action selection, an action with N<sub>t</sub>(a) = 0...','is treated as maximizing, so every action is tried once before the bonus is used','is never selected','is selected with probability ε','gets a bonus of exactly c','√(ln t/0) is taken as infinite, so untried actions come first.'],
['upper confidence bound','In UCB, A<sub>t</sub> = argmax<sub>a</sub>[Q<sub>t</sub>(a) + c√(ln t / N<sub>t</sub>(a))]. While an action is not chosen and t grows, does its bonus grow or shrink? Type grow or shrink.',{w:['grow','grows']},'ln t rises while N<sub>t</sub>(a) stays fixed, so its uncertainty term grows until the action is tried again.']],
g:[
['upper confidence bound','UCB score',()=>{const Q=R(-2,6),c=P([1,2,.5]),t=R(10,200),N=R(1,40),v=Q+c*Math.sqrt(Math.log(t)/N);
  return{q:`At step t = ${t}, an action has Q<sub>t</sub>(a) = ${String(Q).replace('-','−')} and has been chosen N<sub>t</sub>(a) = ${N} times. With c = ${c}, what is its UCB score Q + c√(ln t/N)? Give 3 decimals.`,a:v,
  ex:`√(ln ${t}/${N}) = √(${D(Math.log(t))}/${N}) = ${D(Math.sqrt(Math.log(t)/N))}, so ${Q} + ${c}·${D(Math.sqrt(Math.log(t)/N))} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['upper confidence bound,action selection','UCB choice',()=>{for(;;){const t=R(20,300),c=P([1,2]),A=[[R(0,6),R(1,60)],[R(0,6),R(1,60)]],s=A.map(([q,n])=>q+c*Math.sqrt(Math.log(t)/n));
  if(Math.abs(s[0]-s[1])<.1||A[0][0]===A[1][0])continue;const b=s[0]>s[1]?1:2;
  return{q:`At step t = ${t} with c = ${c}, action 1 has Q = ${A[0][0]} and N = ${A[0][1]}; action 2 has Q = ${A[1][0]} and N = ${A[1][1]}. Which action does UCB select? Type 1 or 2.`,a:b,
  ex:`Scores: action 1 ${D(s[0])}, action 2 ${D(s[1])}. UCB takes the larger, action ${b}${(A[b-1][0]<A[2-b][0])?', even though its estimate is lower, because it has been tried less':''}.`}}}],
['optimistic initial values,exponential recency-weighted average','Optimistic estimate after two rewards',()=>{const Q1=5,a=.1,r1=R(-2,3),r2=R(-2,3),q2=Q1+a*(r1-Q1),q3=q2+a*(r2-q2);
  return{q:`As in the book's optimistic experiment, an action starts at Q<sub>1</sub> = +5 and is updated with α = 0.1. Its first two rewards are ${String(r1).replace('-','−')} and ${String(r2).replace('-','−')}. What is Q<sub>3</sub>? Give 3 decimals.`,a:q3,
  ex:`Q<sub>2</sub> = 5 + 0.1(${r1} − 5) = ${D(q2)}; Q<sub>3</sub> = ${D(q2)} + 0.1(${r2} − ${D(q2)}) = ${D(q3)}. Still well above the rewards, so the agent will try other actions.`.replace(/-(\d)/g,'−$1')}}]]},

{id:'2.8',t:'Gradient bandit algorithms and associative search',
q:[
['softmax,gradient bandit','With two actions and preferences H(1) and H(2), the softmax probability π(1) depends only on d = H(1) − H(2). Write π(1) as a function of <i>d</i>.',{e:'1/(1+exp(-d))',v:'d',show:'1/(1 + e<sup>−<i>d</i></sup>)'},'π(1) = e<sup>H(1)</sup>/(e<sup>H(1)</sup> + e<sup>H(2)</sup>); divide top and bottom by e<sup>H(1)</sup>. With two actions the softmax is the logistic sigmoid of the gap.'],
['contextual bandits','Associative search tasks, where the best action depends on a situation the agent observes, are now usually called ___ bandits. Type the missing word.',{w:['contextual']},'Each situation is like its own bandit, and the agent learns a policy from situations to actions.'],
['contextual bandits,markov decision processes','What separates an associative search task from the full reinforcement learning problem?','in associative search an action affects only its immediate reward, not the next situation','associative search has no rewards','in associative search the policy is fixed in advance','associative search has a single situation','If actions also changed the next situation, credit would have to flow back through time: the full problem of chapter 3.'],
['softmax','Adding the same constant to every action preference H(a)...','leaves every action probability unchanged','raises the probability of the best action','makes the policy uniform','doubles every probability','The softmax depends only on differences of preferences: e<sup>H+c</sup> = e<sup>c</sup>e<sup>H</sup>, and e<sup>c</sup> cancels.']],
g:[
['softmax','Softmax probabilities from preferences',()=>{const H=[R(-4,4)/2,R(-4,4)/2,R(-4,4)/2],i=R(0,2),Z=H.reduce((s,h)=>s+Math.exp(h),0),v=Math.exp(H[i])/Z;
  return{q:`Three actions have preferences H = (${H.map(x=>D(x)).join(', ')}). What is the softmax probability of action ${i+1}? Give 3 decimals.`,a:v,
  ex:`π(${i+1}) = e<sup>${D(H[i])}</sup>/(${H.map(h=>`e<sup>${D(h)}</sup>`).join(' + ')}) = ${D(Math.exp(H[i]))}/${D(Z)} = ${D(v)}.`}}],
['gradient bandit','Gradient bandit update of the chosen action',()=>{const H=R(-4,4)/2,a=P([.1,.2,.4]),r=R(0,10),b=R(0,10)/2,p=P([.2,.25,.4,.5,.6]),v=H+a*(r-b)*(1-p);
  return{q:`A gradient bandit takes action A<sub>t</sub>, whose preference is ${D(H)} and probability π<sub>t</sub>(A<sub>t</sub>) = ${p}. The reward is ${r}, the average-reward baseline R̄<sub>t</sub> is ${D(b)}, and α = ${a}. What is the new preference of A<sub>t</sub>? Give 3 decimals.`,a:v,
  ex:`H(A<sub>t</sub>) + α(R − R̄)(1 − π(A<sub>t</sub>)) = ${D(H)} + ${a}·${D(r-b)}·${D(1-p)} = ${D(v)}.`}}],
['gradient bandit','Gradient bandit update of an action not taken',()=>{const H=R(-4,4)/2,a=P([.1,.2,.4]),r=R(0,10),b=R(0,10)/2,p=P([.1,.2,.3,.25]),v=H-a*(r-b)*p;
  return{q:`A gradient bandit took some other action and got reward ${r}, with baseline R̄<sub>t</sub> = ${D(b)} and α = ${a}. Action a was not taken; its preference is ${D(H)} and π<sub>t</sub>(a) = ${p}. What is its new preference? Give 3 decimals.`,a:v,
  ex:`H(a) − α(R − R̄)π(a) = ${D(H)} − ${a}·${D(r-b)}·${p} = ${D(v)}. A reward above the baseline pushes the actions not taken down.`}}]]});

// ---- Chapter 3: Finite Markov decision processes ----
const dyn=()=>{const P10=[[3,2,4,1],[2,3,1,4],[4,1,2,3],[1,4,3,2],[5,1,2,2],[2,2,5,1]][R(0,5)],rw=[R(-2,2),R(3,8),R(-3,0),R(1,6)];
  return{p:P10.map(x=>x/10),r:rw,s:["s′ = x","s′ = x","s′ = y","s′ = y"]}};
const dynS=d=>d.p.map((p,i)=>`(${i<2?'x':'y'}, ${String(d.r[i]).replace('-','−')}) with probability ${p}`).join('; ');
SECS.push(
{id:'3.1',t:'The agent–environment interface',
q:[
['trajectories','In the trajectory S<sub>0</sub>, A<sub>0</sub>, R<sub>1</sub>, S<sub>1</sub>, A<sub>1</sub>, R<sub>2</sub>, …, which reward follows action A<sub>5</sub>? Give its subscript.',{n:6},'The reward that results from A<sub>t</sub> is written R<sub>t+1</sub>, arriving together with S<sub>t+1</sub>.'],
['markov property','A state that includes all information about the past agent–environment interaction that makes a difference for the future is said to have the ___ property. Type the missing word.',{w:['markov','markovian']},'Then p(s′, r | s, a) fully describes the dynamics: earlier states and actions add nothing.'],
['agent–environment boundary','Where do Sutton and Barto draw the boundary between agent and environment?','anything that cannot be changed arbitrarily by the agent belongs to the environment','at the physical body of a robot','rewards are computed inside the agent','the agent includes its sensors, motors and reward source','The boundary marks the limit of the agent\'s absolute control, not of its knowledge; rewards count as outside it, even if computed on the same machine.']],
g:[
['dynamics function','State-transition probability',()=>{const d=dyn(),x=R(0,1),v=x?d.p[0]+d.p[1]:d.p[2]+d.p[3];
  return{q:`For one state–action pair (s, a), the dynamics p(s′, r | s, a) give the outcomes (s′, r): ${dynS(d)}. What is p(s′ = ${x?'x':'y'} | s, a)?`,a:v,
  ex:`Sum over rewards: p(s′|s, a) = Σ<sub>r</sub> p(s′, r|s, a) = ${x?`${d.p[0]} + ${d.p[1]}`:`${d.p[2]} + ${d.p[3]}`} = ${D(v)}.`}}],
['dynamics function,expected reward','Expected reward of a state–action pair',()=>{const d=dyn(),v=d.p.reduce((s,p,i)=>s+p*d.r[i],0);
  return{q:`For one state–action pair (s, a), the outcomes (s′, r) are: ${dynS(d)}. What is the expected reward r(s, a)?`,a:v,
  ex:`r(s, a) = Σ r·p(s′, r|s, a) = ${d.p.map((p,i)=>`${p}·${d.r[i]}`).join(' + ')} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['dynamics function,expected reward','Expected reward given the next state',()=>{const d=dyn(),x=R(0,1),i=x?0:2,pp=d.p[i]+d.p[i+1],v=(d.p[i]*d.r[i]+d.p[i+1]*d.r[i+1])/pp;
  return{q:`For one state–action pair (s, a), the outcomes (s′, r) are: ${dynS(d)}. What is the expected reward given that the next state is ${x?'x':'y'}, r(s, a, ${x?'x':'y'})? Give 3 decimals.`,a:v,
  ex:`r(s, a, s′) = Σ<sub>r</sub> r·p(s′, r|s, a)/p(s′|s, a) = (${d.p[i]}·${d.r[i]} + ${d.p[i+1]}·${d.r[i+1]})/${D(pp)} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['dynamics function','Missing transition probability',()=>{const d=dyn(),m=R(0,3),v=d.p[m];
  return{q:`For one state–action pair (s, a), four outcomes are possible. Three have p(s′, r | s, a) = ${d.p.filter((_,i)=>i!==m).join(', ')}. What is the probability of the fourth?`,a:v,
  ex:`The probabilities of all outcomes of (s, a) sum to 1: 1 − (${d.p.filter((_,i)=>i!==m).join(' + ')}) = ${D(v)}.`}}]]},

{id:'3.2',t:'Goals, rewards, returns and episodes',
q:[
['reward hypothesis,rewards','A chess-playing agent is rewarded for capturing pieces. What can go wrong?','it may learn to take pieces even at the cost of losing the game','nothing, since captures are a sound subgoal','its returns become infinite','it cannot learn without a discount','The reward signal should say what you want achieved (winning), not how; rewarding subgoals lets the agent satisfy them instead of the real goal.'],
['episodic tasks,returns','In the unified notation, an episode\'s end is treated as entering an absorbing state that transitions only to itself and gives a reward of what?',{n:0},'Then the sum of rewards is the same whether you stop at T or sum to infinity, so one formula covers episodic and continuing tasks.']],
g:[
['returns,discounting','Discounted return of an episode',()=>{const r=[R(-2,5),R(-2,5),R(-2,5),R(-1,10)],g=P([.5,.8,.9]),v=r.reduce((s,x,k)=>s+x*g**k,0);
  return{q:`An episode gives rewards R<sub>1</sub>, …, R<sub>4</sub> = ${r.join(', ').replace(/-/g,'−')} and then ends. With γ = ${g}, what is G<sub>0</sub>? Give 3 decimals.`,a:v,
  ex:`G<sub>0</sub> = ${r.map((x,k)=>k?`${x}·${g}<sup>${k}</sup>`:x).join(' + ')} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['returns,discounting','Constant reward forever',()=>{const c=nz(-3,5),g=P([.5,.75,.8,.9,.95,.99]),v=c/(1-g);
  return{q:`A continuing task gives reward ${String(c).replace('-','−')} on every step. With γ = ${g}, what is the return G<sub>t</sub>?`,a:v,
  ex:`G = c(1 + γ + γ<sup>2</sup> + …) = c/(1 − γ) = ${c}/${D(1-g)} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['returns,recursion','Returns computed backwards',()=>{const r=[R(-2,4),R(-2,4),R(-2,4),R(-2,4),R(0,9)],g=P([.5,.9]),t=R(1,3);let G=0;const Gs=[];for(let k=4;k>=0;k--){G=r[k]+g*G;Gs[k]=G}
  return{q:`An episode has T = 5 and rewards R<sub>1</sub>, …, R<sub>5</sub> = ${r.join(', ').replace(/-/g,'−')}. With γ = ${g}, what is G<sub>${t}</sub>? Give 3 decimals.`,a:Gs[t],
  ex:`Work back with G<sub>t</sub> = R<sub>t+1</sub> + γG<sub>t+1</sub>, from G<sub>5</sub> = 0: ${[4,3,2,1].filter(k=>k>=t).map(k=>`G<sub>${k}</sub> = ${D(Gs[k])}`).join(', ')}.`}}],
['returns,episodic tasks','Pole-balancing return',()=>{const K=R(3,30),g=P([.9,.95,.99]),v=-(g**(K-1));
  return{q:`Pole balancing as a continuing task: reward −1 when the pole falls, 0 on every other step, γ = ${g}. The pole will next fall on the ${K}th reward after time t. Ignoring later failures, what is G<sub>t</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`Only R<sub>t+${K}</sub> = −1 counts, discounted by γ<sup>${K}−1</sup>: G<sub>t</sub> = −${g}<sup>${K-1}</sup> = ${D(v,4)}. The later the failure, the closer to 0.`}}],
['returns,discounting','Return of one reward then a constant stream',()=>{const a=R(-5,10),c=nz(-2,4),g=P([.5,.8,.9]),v=a+g*c/(1-g);
  return{q:`From time t the rewards are R<sub>t+1</sub> = ${String(a).replace('-','−')} and then ${String(c).replace('-','−')} on every later step, forever. With γ = ${g}, what is G<sub>t</sub>?`,a:v,
  ex:`G<sub>t</sub> = R<sub>t+1</sub> + γG<sub>t+1</sub>, and G<sub>t+1</sub> = ${c}/(1 − ${g}) = ${D(c/(1-g))}. So ${a} + ${g}·${D(c/(1-g))} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}]]},

{id:'3.5',t:'Policies and value functions',
q:[
['value functions,discounting','In the book\'s gridworld (γ = 0.9, random policy), every action in state A earns +10 and moves to A′, yet v<sub>π</sub>(A) is below 10. Why?','from A′, at the edge of the grid, the agent often runs into the edge and earns −1','the +10 is discounted at once','values cannot exceed the largest single reward','the random policy averages the +10 with 0','v<sub>π</sub>(A) = 10 + γv<sub>π</sub>(A′), and v<sub>π</sub>(A′) is negative because A′ sits on the bottom edge.'],
['value functions,episodic tasks','In an episodic task (such as maze running), does adding a constant c to every reward shift every state\'s value by the same amount? Type yes or no.',{w:['no']},'The added total is c times the discounted number of steps still to go, which differs from state to state, so values shift unevenly and the best policy can change. (In a continuing task every value shifts by c/(1 − γ).)']],
g:[
['bellman expectation equation','State value from action values',()=>{const q=[R(-5,8),R(-5,8),R(-5,8)],p=P([[.5,.25,.25],[.2,.3,.5],[.6,.2,.2],[.1,.8,.1]]),v=q.reduce((s,x,i)=>s+x*p[i],0);
  return{q:`A state has three actions with q<sub>π</sub>(s, a) = ${q.join(', ').replace(/-/g,'−')}, and π chooses them with probabilities ${p.join(', ')}. What is v<sub>π</sub>(s)?`,a:v,
  ex:`v<sub>π</sub>(s) = Σ<sub>a</sub> π(a|s)q<sub>π</sub>(s, a) = ${q.map((x,i)=>`${p[i]}·${x}`).join(' + ')} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['bellman expectation equation,dynamics function','Action value from next-state values',()=>{const p=P([.5,.6,.7,.8,.9]),r1=R(-2,5),r2=R(-2,5),v1=R(-4,10),v2=R(-4,10),g=P([.9,.8,.5]),v=p*(r1+g*v1)+(1-p)*(r2+g*v2);
  return{q:`Taking action a in state s leads with probability ${p} to state x with reward ${String(r1).replace('-','−')}, and otherwise to state y with reward ${String(r2).replace('-','−')}. With v<sub>π</sub>(x) = ${String(v1).replace('-','−')}, v<sub>π</sub>(y) = ${String(v2).replace('-','−')} and γ = ${g}, what is q<sub>π</sub>(s, a)?`,a:v,
  ex:`q<sub>π</sub>(s, a) = Σ p(s′, r|s, a)[r + γv<sub>π</sub>(s′)] = ${p}·(${r1} + ${g}·${v1}) + ${D(1-p)}·(${r2} + ${g}·${v2}) = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['bellman expectation equation,returns','Two-state cycle',()=>{const a=R(-3,6),b=R(-3,6),g=P([.5,.8,.9]),v1=(a+g*b)/(1-g*g),v2=(b+g*a)/(1-g*g),w=R(0,1);
  return{q:`Under a policy π, state 1 always moves to state 2 with reward ${String(a).replace('-','−')}, and state 2 always moves to state 1 with reward ${String(b).replace('-','−')}. With γ = ${g}, what is v<sub>π</sub>(${w?1:2})? Give 3 decimals.`,a:w?v1:v2,
  ex:`v<sub>1</sub> = ${a} + ${g}v<sub>2</sub> and v<sub>2</sub> = ${b} + ${g}v<sub>1</sub>. Substituting, v<sub>1</sub> = (${a} + ${g}·${b})/(1 − ${g}<sup>2</sup>) = ${D(v1)} and v<sub>2</sub> = ${D(v2)}.`.replace(/-(\d)/g,'−$1')}}],
['value functions,discounting','Shifting every reward in a continuing task',()=>{const c=nz(-3,5),g=P([.5,.8,.9,.95]),v=R(-10,20),n=v+c/(1-g);
  return{q:`In a continuing task with γ = ${g}, a state has v<sub>π</sub>(s) = ${String(v).replace('-','−')}. If ${c>0?c:'−'+(-c)} is added to every reward, what is the new v<sub>π</sub>(s)?`,a:n,
  ex:`Every future reward rises by c, which adds c(1 + γ + γ<sup>2</sup> + …) = c/(1 − γ) = ${D(c/(1-g))} to every value: ${v} + ${D(c/(1-g))} = ${D(n)}.`.replace(/-(\d)/g,'−$1')}}],
['bellman expectation equation','One Bellman backup under a random policy',()=>{const r=[R(-2,4),R(-2,4)],vn=[R(-5,10),R(-5,10)],g=P([.9,.5]),v=.5*(r[0]+g*vn[0])+.5*(r[1]+g*vn[1]);
  return{q:`A state has two actions, each chosen with probability 0.5. The first moves surely to a state with value ${String(vn[0]).replace('-','−')} with reward ${String(r[0]).replace('-','−')}; the second to a state with value ${String(vn[1]).replace('-','−')} with reward ${String(r[1]).replace('-','−')}. With γ = ${g}, what value does the Bellman equation for v<sub>π</sub> give this state?`,a:v,
  ex:`v = 0.5(${r[0]} + ${g}·${vn[0]}) + 0.5(${r[1]} + ${g}·${vn[1]}) = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}]]},

{id:'3.6',t:'Optimal policies, optimal value functions and approximation',
q:[
['optimality and approximation','Why must most practical agents settle for approximate optimal values and policies?','computing and storing a value for every state is far beyond the memory and computation available','optimal policies do not exist in general','the Bellman optimality equation has no solution when γ < 1','approximations are more accurate than exact values','Even with a complete model, solving the optimality equation is too costly for large state spaces; approximations can focus effort on the states met often.'],
['optimal policies','In a finite MDP there may be several optimal policies. How many distinct optimal state-value functions v<sub>*</sub> are there?',{n:1},'All optimal policies share the same v<sub>*</sub>(s) = max<sub>π</sub> v<sub>π</sub>(s), and the same q<sub>*</sub>.']],
g:[
['bellman optimality equation','Optimal backup',()=>{const A=[[R(-2,5),R(-3,10)],[R(-2,5),R(-3,10)],[R(-2,5),R(-3,10)]],g=P([.9,.8,.5]),s=A.map(([r,v])=>r+g*v),v=Math.max(...s);
  return{q:`From state s, three actions lead surely to next states: action 1 gives reward ${A[0][0]} and a state with v<sub>*</sub> = ${A[0][1]}; action 2 gives ${A[1][0]} and v<sub>*</sub> = ${A[1][1]}; action 3 gives ${A[2][0]} and v<sub>*</sub> = ${A[2][1]}. With γ = ${g}, what is v<sub>*</sub>(s)?`.replace(/-(\d)/g,'−$1'),a:v,
  ex:`v<sub>*</sub>(s) = max<sub>a</sub>[r + γv<sub>*</sub>(s′)] = max(${s.map(x=>D(x)).join(', ')}) = ${D(v)}.`}}],
['optimal policies,action values','Greedy action from optimal action values',()=>{let q;do{q=[R(-5,9),R(-5,9),R(-5,9),R(-5,9)]}while(new Set(q).size<4);const b=q.indexOf(Math.max(...q))+1;
  return{q:`In state s, q<sub>*</sub>(s, a) for actions 1 to 4 is ${q.join(', ').replace(/-/g,'−')}. Which action does an optimal policy take? Type its number.`,a:b,
  ex:`Being greedy with respect to q<sub>*</sub> is optimal, and needs no model of the environment: the largest is q<sub>*</sub>(s, ${b}) = ${q[b-1]}.`.replace(/-(\d)/g,'−$1')}}],
['bellman optimality equation,discounting','Loop or exit',()=>{const r=R(1,4),X=R(5,40),g=P([.5,.8,.9,.95]),loop=r/(1-g),v=Math.max(loop,X);
  return{q:`In state s an agent can stay, earning ${r} and remaining in s, or exit, earning ${X} once and ending the episode. With γ = ${g}, what is v<sub>*</sub>(s)?`,a:v,
  ex:`Staying forever is worth ${r}/(1 − ${g}) = ${D(loop)}; exiting is worth ${X}. v<sub>*</sub>(s) = max(${D(loop)}, ${X}) = ${D(v)}.`}}],
['optimal policies,discounting','Left or right',()=>{const g=P([0,.1,.3,.5,.7,.9]),L=1/(1-g*g),Rt=2*g/(1-g*g),w=Math.abs(L-Rt)<1e-9?'both':L>Rt?'left':'right';
  return{q:`In the top state, left gives rewards 1, 0, 1, 0, … and right gives 0, 2, 0, 2, … (the continuing MDP of Exercise 3.22). With γ = ${g}, which is optimal? Type left, right or both.`,a:{w:w==='both'?['both','either']:[w]},
  ex:`Left is worth 1/(1 − γ<sup>2</sup>) = ${D(L)} and right 2γ/(1 − γ<sup>2</sup>) = ${D(Rt)}; left wins when γ < 0.5.`}}],
['optimal policies,bellman optimality equation','Optimal action value from optimal state values',()=>{const p=P([.2,.5,.7,.9]),r=R(-2,4),v1=R(0,12),v2=R(-6,4),g=P([.9,.5]),q=r+g*(p*v1+(1-p)*v2);
  return{q:`Action a in state s gives reward ${String(r).replace('-','−')} and then lands in x with probability ${p}, otherwise in y. With v<sub>*</sub>(x) = ${v1}, v<sub>*</sub>(y) = ${String(v2).replace('-','−')} and γ = ${g}, what is q<sub>*</sub>(s, a)?`,a:q,
  ex:`q<sub>*</sub>(s, a) = r + γ Σ p(s′|s, a)v<sub>*</sub>(s′) = ${r} + ${g}·(${p}·${v1} + ${D(1-p)}·${v2}) = ${D(q)}.`.replace(/-(\d)/g,'−$1')}}]]});

// ---- Chapter 13: Policy gradient methods ----
SECS.push(
{id:'13.1',t:'Policy approximation and its advantages',
q:[
['short corridor,stochastic policies','In the short-corridor gridworld (Example 13.1), reward −1 per step, the agent cannot tell the states apart, so it chooses right with the same probability p everywhere. What p is best? Give it to 2 decimal places.',{n:2-Math.SQRT2,tol:.006,show:'0.59 (exactly 2 − √2)'},'Solving the three Bellman equations gives v(start) = −2(2 − p)/(p(1 − p)), which is largest at p = 2 − √2 ≈ 0.59, worth about −11.66. ε-greedy can only get near p = ε/2 or 1 − ε/2, which is far worse.'],
['stochastic policies,policy parameterization','Why can a softmax over action preferences do better than ε-greedy over action values in the short corridor?','it can settle on any action probabilities, including the stochastic optimum, while ε-greedy is stuck near deterministic choices','it has no parameters to learn','it always picks the best action','it explores more at the start','With state aliasing the optimal policy is stochastic. Action-value methods have no natural way to find a stochastic optimum.'],
['epsilon-greedy,stochastic policies','Under ε-greedy over k actions, what is the smallest probability any action can have? Give an expression in ε and <i>k</i>.',{e:'ε/k',v:'ε,k',d:[.5,4],show:'ε/<i>k</i>'},'A non-greedy action is chosen only by the uniform random pick. So ε-greedy can never be deterministic, while softmax preferences can drive probabilities towards 0 or 1.'],
['policy parameterization','To ensure exploration, Sutton and Barto require that π(a|s, θ) stay strictly between which two numbers? Give them separated by commas.',{l:[0,1],set:1},'A policy that never becomes deterministic keeps trying every action, and a differentiable parameterization lets θ be learned by gradient ascent.']],
g:[
['softmax,policy parameterization','Linear action preferences',()=>{const th=[R(-3,3)/2,R(-3,3)/2],X=[[R(0,2),R(-1,1)],[R(-1,1),R(0,2)],[R(0,1),R(0,1)]],h=X.map(x=>th[0]*x[0]+th[1]*x[1]),i=R(0,2),Z=h.reduce((s,v)=>s+Math.exp(v),0),v=Math.exp(h[i])/Z;
  return{q:`Preferences are linear, h(s, a, θ) = θ<sup>⊤</sup>x(s, a), with θ = (${th.map(x=>D(x)).join(', ')}). The feature vectors of actions 1, 2 and 3 are ${X.map(x=>`(${x.join(', ').replace(/-/g,'−')})`).join(', ')}. What is π(${i+1}|s, θ)? Give 3 decimals.`,a:v,
  ex:`h = (${h.map(x=>D(x)).join(', ')}). π(${i+1}) = e<sup>${D(h[i])}</sup>/(${h.map(x=>`e<sup>${D(x)}</sup>`).join(' + ')}) = ${D(v)}.`}}],
['softmax,deterministic policies','Preference gap for a near-deterministic policy',()=>{const p=P([.9,.95,.99,.999,.8,.75]),v=Math.log(p/(1-p));
  return{q:`With two actions and softmax preferences, how large must H(1) − H(2) be for π(1) = ${p}? Give 3 decimals.`,a:v,
  ex:`π(1) = 1/(1 + e<sup>−d</sup>) = ${p} gives d = ln(p/(1 − p)) = ln(${p}/${D(1-p)}) = ${D(v)}. Any probability short of 1 is reachable with a finite gap.`}}]]},

{id:'13.2',t:'The policy gradient theorem and REINFORCE',
q:[
['log-derivative trick','∇π(a|s, θ)/π(a|s, θ) is the gradient of which function of π? Write it as a function of p, where p = π(a|s, θ).',{e:'ln(p)',v:'p',d:[.1,1],show:'ln <i>p</i>'},'∇ ln π = ∇π/π. REINFORCE uses this to turn Σ<sub>a</sub> q(s, a)∇π(a|s) into an expectation it can sample: E[G<sub>t</sub>∇ln π(A<sub>t</sub>|S<sub>t</sub>)].'],
['policy gradient theorem','What makes the policy gradient theorem useful?','the gradient it gives does not involve the derivative of the state distribution, which depends on the unknown environment','it shows that J(θ) is concave','it removes the need for sampling','it holds only for deterministic policies','∇J(θ) ∝ Σ<sub>s</sub> μ(s) Σ<sub>a</sub> q<sub>π</sub>(s, a)∇π(a|s, θ): changing θ changes which states are visited, but that effect does not have to be differentiated.'],
['reinforce,monte carlo','REINFORCE updates the policy only once an episode has ended because...','each update uses the complete return G<sub>t</sub>, known only at the end','its value function needs the terminal state','the policy may not change during an episode','its step size is chosen at the end','It is a Monte Carlo method: G<sub>t</sub> includes every future reward to the end of the episode.']],
g:[
['log-softmax gradient','Gradient of a tabular softmax',()=>{const p=P([[.5,.3,.2],[.6,.1,.3],[.25,.25,.5],[.7,.2,.1]]),a=R(0,2),b=R(0,2),v=(a===b?1:0)-p[b];
  return{q:`A softmax policy has one preference θ<sub>b</sub> per action, and in state s its probabilities for actions 1, 2, 3 are ${p.join(', ')}. Action ${a+1} was taken. What is the component of ∇<sub>θ</sub> ln π(${a+1}|s, θ) for θ<sub>${b+1}</sub>?`,a:v,
  ex:a===b?`For the action taken, ∂ ln π(a)/∂θ<sub>a</sub> = 1 − π(a) = 1 − ${p[a]} = ${D(v)}.`:`For another action b, ∂ ln π(a)/∂θ<sub>b</sub> = −π(b) = −${p[b]}.`}}],
['reinforce,returns','Return for a REINFORCE update',()=>{const r=[R(-2,3),R(-2,3),R(-2,3),R(0,10)],g=P([1,.9,.5]),t=R(0,2),v=r.slice(t).reduce((s,x,k)=>s+x*g**k,0);
  return{q:`An episode gives rewards R<sub>1</sub>, …, R<sub>4</sub> = ${r.join(', ').replace(/-/g,'−')}. With γ = ${g}, what return G<sub>${t}</sub> does REINFORCE use in its update for time step ${t}?`,a:v,
  ex:`G<sub>${t}</sub> = ${r.slice(t).map((x,k)=>k?`${x}·${g}<sup>${k}</sup>`:x).join(' + ')} = ${D(v)}: only rewards after the action count.`.replace(/-(\d)/g,'−$1')}}],
['reinforce','REINFORCE step',()=>{const th=R(-4,4)/2,a=P([.1,.05,.2]),g=P([1,.9]),t=R(0,3),G=R(-5,10),e=P([.5,.75,-.25,-.5,.8,-.2]),v=th+a*g**t*G*e;
  return{q:`At time step t = ${t} of an episode, REINFORCE has θ<sub>1</sub> = ${D(th)}, step size α = ${a}, γ = ${g}, return G<sub>t</sub> = ${String(G).replace('-','−')}, and the θ<sub>1</sub>-component of ∇ ln π(A<sub>t</sub>|S<sub>t</sub>, θ) is ${D(e)}. What is θ<sub>1</sub> after the update θ ← θ + αγ<sup>t</sup>G<sub>t</sub>∇ ln π? Give 4 decimals.`,a:v,tol:.0002,
  ex:`${D(th)} + ${a}·${g}<sup>${t}</sup>·${G}·${D(e)} = ${D(v,4)}.`.replace(/-(\d)/g,'−$1')}}],
['log-softmax gradient,policy parameterization','Eligibility vector with linear features',()=>{const x1=R(-2,3),x2=R(-2,3),th=R(-2,2)/2,a=R(1,2),h1=th*x1,h2=th*x2,p1=Math.exp(h1)/(Math.exp(h1)+Math.exp(h2)),p2=1-p1,mean=p1*x1+p2*x2,v=(a===1?x1:x2)-mean;
  return{q:`Two actions have scalar features x(s, 1) = ${String(x1).replace('-','−')} and x(s, 2) = ${String(x2).replace('-','−')}, with linear softmax preferences h = θx and θ = ${D(th)}. Action ${a} was taken. What is ∇<sub>θ</sub> ln π(${a}|s, θ) = x(s, ${a}) − Σ<sub>b</sub> π(b|s, θ)x(s, b)? Give 3 decimals.`,a:v,
  ex:`π(1) = ${D(p1)}, π(2) = ${D(p2)}; the mean feature is ${D(mean)}, so ${a===1?x1:x2} − ${D(mean)} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}]]},

{id:'13.4',t:'REINFORCE with baseline',
q:[
['baseline,policy gradient','Subtracting a baseline b from the reward in REINFORCE...','reduces the variance of the gradient estimate without biasing it','biases the gradient towards safe actions','makes the gradient exact','is only needed for continuous actions','E[b ∇log π] = 0 because the probabilities sum to 1, so any b that does not depend on the action costs nothing.'],
['baseline','A baseline adds no bias because Σ<sub>a</sub> b(s)∇π(a|s, θ) = b(s)∇Σ<sub>a</sub> π(a|s, θ). What is Σ<sub>a</sub> ∇π(a|s, θ)?',{n:0},'The probabilities always sum to 1, a constant, so their gradient is 0.'],
['baseline,value functions','The natural baseline in REINFORCE with baseline is...','a learned estimate v̂(S<sub>t</sub>, w) of the state value','the largest reward seen so far','the previous episode\'s return, the same in every state','zero','In some states all actions are good, in others all are bad; subtracting v̂(S<sub>t</sub>) measures each action against what that state usually brings.']],
g:[
['baseline,reinforce','Update with a baseline',()=>{const th=R(-4,4)/2,a=P([.1,.2]),G=R(-2,12),b=R(-2,12)/2,e=P([.5,-.5,.25,-.75,.6]),v=th+a*(G-b)*e;
  return{q:`At t = 0, REINFORCE with baseline has θ<sub>1</sub> = ${D(th)}, α<sup>θ</sup> = ${a}, return G<sub>0</sub> = ${G}, baseline v̂(S<sub>0</sub>, w) = ${D(b)}, and the θ<sub>1</sub>-component of ∇ ln π(A<sub>0</sub>|S<sub>0</sub>, θ) is ${D(e)}. What is the new θ<sub>1</sub>? Give 3 decimals.`.replace(/-(\d)/g,'−$1'),a:v,
  ex:`δ = G − v̂ = ${D(G-b)}; θ<sub>1</sub> + αδ·(∇ ln π)<sub>1</sub> = ${D(th)} + ${a}·${D(G-b)}·${D(e)} = ${D(v)}.`}}],
['baseline,value functions','Learning the baseline',()=>{const v=R(-4,8),a=P([.1,.2,.5]),G=R(-4,12),n=v+a*(G-v);
  return{q:`The baseline is a table of state values. For state S<sub>t</sub>, v̂ = ${String(v).replace('-','−')}, the return was G<sub>t</sub> = ${String(G).replace('-','−')}, and α<sup>w</sup> = ${a}. What is v̂(S<sub>t</sub>) after the update w ← w + α<sup>w</sup>(G<sub>t</sub> − v̂)∇v̂? (With a table, ∇v̂ is 1 for that state's entry.)`,a:n,
  ex:`${v} + ${a}·(${G} − ${v}) = ${D(n)}.`.replace(/-(\d)/g,'−$1')}}],
['baseline,variance','Second moment with and without a baseline',()=>{const lo=R(5,12),d=R(1,4),hi=lo+2*d,m=(lo+hi)/2,w=R(0,1),v=w?(lo*lo+hi*hi)/2:d*d;
  return{q:`A one-step episode's return is ${lo} or ${hi}, each with probability 1/2. REINFORCE's update is scaled by ${w?'G':'G − b with b the mean return'}. What is the expected square of that scale, E[(${w?'G':'G − b'})<sup>2</sup>]?`,a:v,
  ex:w?`(${lo}<sup>2</sup> + ${hi}<sup>2</sup>)/2 = ${D(v)}. With b = ${m} it would be only ${d*d}: the baseline removes the large common part that adds variance.`:`b = ${m}, so G − b = ±${d} and E[(G − b)<sup>2</sup>] = ${d*d}, against ${D((lo*lo+hi*hi)/2)} without a baseline.`}}]]},

{id:'13.5',t:'Actor–critic methods',
q:[
['actor–critic,bootstrapping','Compared with REINFORCE with baseline, one-step actor–critic...','bootstraps from v̂(S′), adding some bias but cutting variance and allowing an update on every step','is unbiased','needs no value function','waits for the end of each episode','It replaces G<sub>t</sub> with R<sub>t+1</sub> + γv̂(S<sub>t+1</sub>): the critic\'s estimate stands in for the rest of the return.'],
['average reward','For continuing problems, the actor–critic of section 13.6 measures returns against which quantity, the performance J(θ) itself? Type its two-word name.',{w:['average reward','the average reward','average reward rate','reward rate']},'J(θ) = r(π), the average reward per step, and the differential return sums R<sub>t+1</sub> − r(π), R<sub>t+2</sub> − r(π), ….']],
g:[
['td error','TD error',()=>{const r=R(-3,5),g=P([.9,.99,1]),vs=R(-4,8),term=R(0,3)===0,vn=term?0:R(-4,8),d=r+g*vn-vs;
  return{q:`An actor–critic step: v̂(S) = ${String(vs).replace('-','−')}, reward R = ${String(r).replace('-','−')}, γ = ${g}, and ${term?'S′ is terminal':`v̂(S′) = ${String(vn).replace('-','−')}`}. What is the TD error δ?`,a:d,
  ex:`δ = R + γv̂(S′) − v̂(S) = ${r} + ${g}·${vn} − ${vs} = ${D(d)}${term?' (a terminal state has value 0)':''}.`.replace(/-(\d)/g,'−$1')}}],
['actor–critic,td error','Critic step',()=>{const v=R(-4,8),a=P([.1,.2,.5]),d=R(-8,8)/2,n=v+a*d;
  return{q:`A tabular critic has v̂(S) = ${String(v).replace('-','−')}, step size α<sup>w</sup> = ${a}, and the TD error is δ = ${D(d)}. What is v̂(S) after the update w ← w + α<sup>w</sup>δ∇v̂(S, w)?`,a:n,
  ex:`For a table the gradient is 1 at S, so v̂(S) + αδ = ${v} + ${a}·${D(d)} = ${D(n)}.`.replace(/-(\d)/g,'−$1')}}],
['actor–critic,log-softmax gradient','Actor step',()=>{const th=R(-4,4)/2,a=P([.1,.2]),g=P([.9,.5]),t=R(0,3),d=R(-8,8)/2||1,e=P([.5,-.5,.3,-.7]),I=g**t,v=th+a*I*d*e;
  return{q:`One-step actor–critic at step t = ${t} of an episode (so I = γ<sup>t</sup>, γ = ${g}): θ<sub>1</sub> = ${D(th)}, α<sup>θ</sup> = ${a}, δ = ${D(d)}, and the θ<sub>1</sub>-component of ∇ ln π(A|S, θ) is ${D(e)}. What is the new θ<sub>1</sub>? Give 4 decimals.`,a:v,tol:.0002,
  ex:`I = ${g}<sup>${t}</sup> = ${D(I,4)}; θ<sub>1</sub> + α<sup>θ</sup>Iδ(∇ ln π)<sub>1</sub> = ${D(th)} + ${a}·${D(I,4)}·${D(d)}·${D(e)} = ${D(v,4)}.`}}],
['average reward,td error','Differential TD error',()=>{const r=R(-2,6),rb=R(0,8)/2,vs=R(-4,4),vn=R(-4,4),d=r-rb+vn-vs;
  return{q:`In the average-reward actor–critic, R = ${String(r).replace('-','−')}, the average-reward estimate is R̄ = ${D(rb)}, v̂(S) = ${String(vs).replace('-','−')} and v̂(S′) = ${String(vn).replace('-','−')}. What is δ = R − R̄ + v̂(S′) − v̂(S)?`,a:d,
  ex:`${r} − ${D(rb)} + ${vn} − ${vs} = ${D(d)}. No discount: rewards are measured against the average instead.`.replace(/-(\d)/g,'−$1')}}],
['average reward','Average-reward estimate update',()=>{const rb=R(0,8)/2,a=P([.01,.05,.1]),d=R(-8,8)/2||.5,n=rb+a*d;
  return{q:`In the average-reward actor–critic, R̄ = ${D(rb)}, its step size is α<sup>R̄</sup> = ${a} and the TD error is δ = ${D(d)}. What is R̄ after R̄ ← R̄ + α<sup>R̄</sup>δ? Give 3 decimals.`,a:n,
  ex:`${D(rb)} + ${a}·${D(d)} = ${D(n)}.`}}]]},

{id:'13.7',t:'Policy parameterization for continuous actions',
q:[
['gaussian policies','Why is the standard deviation of a Gaussian policy written σ(s, θ) = exp(θ<sub>σ</sub><sup>⊤</sup>x<sub>σ</sub>(s)) rather than as a linear function?','the standard deviation must stay positive','the exponential is cheaper to compute','so that the mean and σ share parameters','a linear σ could not be differentiated','exp maps any real number to a positive one, so every θ<sub>σ</sub> gives a valid policy.'],
['gaussian policies,deterministic policies','A Gaussian policy has mean μ(s, θ) = θ<sub>μ</sub><sup>⊤</sup>x<sub>μ</sub>(s). As its σ(s) shrinks towards 0, it approaches what kind of policy? Type one word.',{w:['deterministic','a deterministic policy','deterministic policy']},'All the probability piles up at a = μ(s): the policy becomes deterministic, and exploration stops.']],
g:[
['gaussian policies','Gaussian policy density',()=>{const mu=R(-4,4)/2,s=P([.5,1,2]),a=mu+P([-1,-.5,0,.5,1,1.5]),v=Math.exp(-((a-mu)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI));
  return{q:`In state s a Gaussian policy has μ(s) = ${D(mu)} and σ(s) = ${s}. What is the density π(a|s, θ) at a = ${D(a)}? Give 4 decimals.`,a:v,tol:.0002,
  ex:`π = exp(−(a − μ)<sup>2</sup>/(2σ<sup>2</sup>))/(σ√(2π)) = exp(−${D((a-mu)**2,4)}/${D(2*s*s)})/${D(s*Math.sqrt(2*Math.PI),4)} = ${D(v,4)}. A density, so it can exceed 1 when σ is small.`}}],
['gaussian policies,log-likelihood gradient','Mean gradient of a Gaussian policy',()=>{const mu=R(-4,4)/2,s=P([.5,1,2]),a=mu+P([-1,-.5,.5,1,1.5]),x=nz(-2,3),v=(a-mu)/(s*s)*x;
  return{q:`A Gaussian policy has μ(s) = θ<sub>μ</sub>x<sub>μ</sub>(s) with scalar feature x<sub>μ</sub>(s) = ${String(x).replace('-','−')}, currently μ = ${D(mu)}, and σ = ${s}. The action taken was a = ${D(a)}. What is ∂ ln π(a|s, θ)/∂θ<sub>μ</sub>?`,a:v,
  ex:`∇<sub>θμ</sub> ln π = (a − μ)x<sub>μ</sub>(s)/σ<sup>2</sup> = ${D(a-mu)}·${x}/${D(s*s)} = ${D(v)}. Positive moves the mean towards the action taken.`.replace(/-(\d)/g,'−$1')}}],
['gaussian policies,log-likelihood gradient','Spread gradient of a Gaussian policy',()=>{const mu=R(-4,4)/2,s=P([.5,1,2]),a=mu+P([-2,-1,-.5,.5,1,2,3]),x=P([1,2]),v=((a-mu)**2/(s*s)-1)*x;
  return{q:`A Gaussian policy has σ(s) = exp(θ<sub>σ</sub>x<sub>σ</sub>(s)) with x<sub>σ</sub>(s) = ${x}, currently σ = ${s}, and mean μ = ${D(mu)}. The action taken was a = ${D(a)}. What is ∂ ln π(a|s, θ)/∂θ<sub>σ</sub>? Give 3 decimals.`,a:v,
  ex:`∇<sub>θσ</sub> ln π = ((a − μ)<sup>2</sup>/σ<sup>2</sup> − 1)x<sub>σ</sub>(s) = (${D((a-mu)**2)}/${D(s*s)} − 1)·${x} = ${D(v)}. Actions far from the mean widen σ; actions near it narrow it.`}}],
['gaussian policies,policy parameterization','Mean and spread from features',()=>{const tm=[R(-2,2),R(-2,2)],ts=R(-2,2)/2,x=[R(-1,2),R(-1,2)],xs=R(-1,2),w=R(0,1),mu=tm[0]*x[0]+tm[1]*x[1],s=Math.exp(ts*xs);
  return{q:`A Gaussian policy has μ(s) = θ<sub>μ</sub><sup>⊤</sup>x<sub>μ</sub>(s) with θ<sub>μ</sub> = (${tm.join(', ').replace(/-/g,'−')}) and x<sub>μ</sub>(s) = (${x.join(', ').replace(/-/g,'−')}), and σ(s) = exp(θ<sub>σ</sub>x<sub>σ</sub>(s)) with θ<sub>σ</sub> = ${D(ts)} and x<sub>σ</sub>(s) = ${String(xs).replace('-','−')}. What is ${w?'μ(s)':'σ(s)'}? ${w?'':'Give 3 decimals.'}`,a:w?mu:s,
  ex:w?`μ = ${tm[0]}·${x[0]} + ${tm[1]}·${x[1]} = ${D(mu)}.`.replace(/-(\d)/g,'−$1'):`σ = exp(${D(ts)}·${xs}) = exp(${D(ts*xs)}) = ${D(s)}.`.replace(/-(\d)/g,'−$1')}}]]});

// ---- The papers ----
SECS.push(
{id:'P1',t:'InstructGPT: reward models and RLHF (Ouyang et al.)',
q:[
['kl penalty,rlhf','In RLHF, the KL penalty to the starting model guards against...','the policy drifting into text that exploits the reward model','the reward model overfitting to the labellers','the learning rate decaying too fast','the policy forgetting its tokenizer','The reward model is only reliable near the kind of text it was trained on. The penalty keeps the policy there.'],
['reward hacking,rlhf','A summariser trained against a reward model starts writing long, flattering summaries that people rate poorly. This is...','reward hacking','catastrophic forgetting','a vanishing gradient','a tokenization bug','The policy optimised what the reward model scores, which drifted away from what people wanted.'],
['rlhf','InstructGPT\'s three steps are supervised fine-tuning on demonstrations, training a reward model on labellers\' comparisons, and then optimising the policy against that reward model with which algorithm? Type its abbreviation.',{w:['ppo','proximal policy optimization','proximal policy optimisation','ppo-ptx']},'Step 3 uses PPO, with a per-token KL penalty to the SFT model; the PPO-ptx variant also mixes in pretraining gradients.'],
['alignment tax,rlhf','Mixing pretraining gradients into PPO (PPO-ptx) is meant to reduce the drop in performance on public NLP benchmarks that the paper calls an alignment ___. Type the missing word.',{w:['tax']},'RLHF made the models better at following instructions but worse on some benchmarks; the pretraining term (coefficient γ) recovers most of that.']],
g:[
['reward models,comparisons','Comparisons from one ranking',()=>{const K=R(4,9),v=K*(K-1)/2;
  return{q:`A labeller ranks K = ${K} responses to one prompt, as in InstructGPT. How many pairwise comparisons does the ranking give the reward model?`,a:v,
  ex:`Every pair of responses is one comparison: C(${K}, 2) = ${K}·${K-1}/2 = ${v}. InstructGPT trains on all of a prompt\'s comparisons as one batch element, to avoid overfitting.`}}],
['reward models,cross entropy','Reward model loss for one pair',()=>{const rw=R(-4,8)/2,rl=R(-4,8)/2,v=-Math.log(sig(rw-rl));
  return{q:`The reward model gives the preferred response r(x, y<sub>w</sub>) = ${D(rw)} and the other r(x, y<sub>l</sub>) = ${D(rl)}. What is the loss −ln σ(r(x, y<sub>w</sub>) − r(x, y<sub>l</sub>)) on this comparison? Give 3 decimals.`,a:v,
  ex:`The gap is ${D(rw-rl)}; σ(${D(rw-rl)}) = ${D(sig(rw-rl))}, and −ln of it is ${D(v)}. The loss falls as the preferred response scores higher.`}}],
['kl penalty,rlhf','KL-penalised reward',()=>{const r=R(-4,10)/2,b=P([.01,.02,.05,.1]),lp=-R(20,60)/2,ls=lp-R(2,30)/2,v=r-b*(lp-ls);
  return{q:`During PPO, the reward model scores a response ${D(r)}. Its log-probability is ${D(lp)} under the policy and ${D(ls)} under the SFT model. With KL coefficient β = ${b}, what is the reward r(x, y) − β·ln(π<sup>RL</sup>(y|x)/π<sup>SFT</sup>(y|x)) that the policy is trained on? Give 3 decimals.`,a:v,
  ex:`ln(π<sup>RL</sup>/π<sup>SFT</sup>) = ${D(lp)} − (${D(ls)}) = ${D(lp-ls)}; ${D(r)} − ${b}·${D(lp-ls)} = ${D(v)}.`}}]]},

{id:'P2',t:'Proximal policy optimization (Schulman et al.)',
q:[
['ppo,clipping','PPO\'s clipped objective limits...','how far one update can change the probability of each action','the size of the reward','the number of samples per prompt','the length of each episode','The ratio π<sub>new</sub>/π<sub>old</sub> is clipped to about [0.8, 1.2], so one batch cannot push the policy too far.'],
['ppo,clipping','Why does L<sup>CLIP</sup> take the minimum of the clipped and unclipped terms?','so the objective is a pessimistic bound: a change that helps beyond the clip earns nothing more, but a change that hurts still counts in full','to make it differentiable','to double the effective step size','to ignore negative advantages','min(r<sub>t</sub>Â<sub>t</sub>, clip(r<sub>t</sub>, 1 − ε, 1 + ε)Â<sub>t</sub>) ignores ratio changes only when they would make the objective better.'],
['ppo,clipping','In the PPO paper\'s comparison of surrogate objectives, which clipping parameter ε scored best? Give the number.',{n:.2},'Table 1 compares ε = 0.1, 0.2 and 0.3; ε = 0.2 scored highest, and it became the usual default.']],
g:[
['probability ratio,ppo','Probability ratio from log-probabilities',()=>{const lo=-R(5,40)/10,d=P([-.3,-.2,-.1,.05,.1,.2,.4]),v=Math.exp(d);
  return{q:`An action's log-probability was ${D(lo)} under the old policy and is ${D(lo+d)} under the new one. What is the probability ratio r<sub>t</sub>(θ) = π<sub>θ</sub>(a|s)/π<sub>θold</sub>(a|s)? Give 3 decimals.`,a:v,
  ex:`r = exp(new − old) = exp(${D(d)}) = ${D(v)}.`}}],
['clipping,ppo','Clipped surrogate for one sample',()=>{const r=P([.5,.7,.85,.95,1.1,1.25,1.4,1.6]),A=nz(-6,6)/2,e=.2,c=Math.min(Math.max(r,1-e),1+e),v=Math.min(r*A,c*A);
  return{q:`A sample has probability ratio r<sub>t</sub> = ${r} and advantage Â<sub>t</sub> = ${D(A)}. With ε = 0.2, what is min(r<sub>t</sub>Â<sub>t</sub>, clip(r<sub>t</sub>, 1 − ε, 1 + ε)Â<sub>t</sub>)?`,a:v,
  ex:`Unclipped: ${D(r*A)}. Clipped ratio ${D(c)}, giving ${D(c*A)}. The minimum is ${D(v)}.`}}],
['generalized advantage estimation,td error','Generalized advantage estimate',()=>{const d=[R(-4,4)/2,R(-4,4)/2,R(-4,4)/2],g=.99,l=P([.95,.9,.5,0,1]),gl=g*l,v=d[0]+gl*d[1]+gl*gl*d[2];
  return{q:`An episode lasts three steps, with TD errors δ<sub>0</sub>, δ<sub>1</sub>, δ<sub>2</sub> = ${d.map(x=>D(x)).join(', ')}. With γ = 0.99 and λ = ${l}, what is the advantage estimate Â<sub>0</sub> = δ<sub>0</sub> + (γλ)δ<sub>1</sub> + (γλ)<sup>2</sup>δ<sub>2</sub>? Give 3 decimals.`,a:v,
  ex:`γλ = ${D(gl,4)}: ${D(d[0])} + ${D(gl,4)}·${D(d[1])} + ${D(gl*gl,4)}·${D(d[2])} = ${D(v)}.`}}],
['kl penalty,ppo','Adaptive KL coefficient',()=>{const dt=P([.01,.02]),b=P([1,2,.5,3]),f=P([.3,.5,1,1.2,2,3]),d=+(dt*f).toFixed(4),v=d<dt/1.5?b/2:d>dt*1.5?b*2:b;
  return{q:`In PPO's adaptive KL penalty variant, the target is d<sub>targ</sub> = ${dt} and the current β = ${b}. After an update the measured KL is d = ${d}. What is β for the next update?`,a:v,
  ex:`If d < d<sub>targ</sub>/1.5 = ${D(dt/1.5,4)}, β is halved; if d > 1.5·d<sub>targ</sub> = ${D(dt*1.5,4)}, it is doubled; otherwise it stays. Here β becomes ${v}.`}}]]},

{id:'P3',t:'Direct preference optimization (Rafailov et al.)',
q:[
['dpo,preferences','DPO differs from RLHF with PPO in that it...','trains directly on preference pairs, with no separate reward model or sampling loop','needs no human preference data','works only with rewards that can be checked','updates the reward model instead of the policy','The optimal policy of the KL-penalised objective defines an implicit reward, so a logistic loss on the pairs is enough.'],
['dpo,partition function','Why can DPO train without ever computing the partition function Z(x)?','Z(x) depends only on the prompt, so it cancels when the two responses\' implicit rewards are subtracted','Z(x) is always 1','it is estimated by sampling','the reference model absorbs it','r(x, y) = β ln(π(y|x)/π<sub>ref</sub>(y|x)) + β ln Z(x), and the Bradley–Terry model uses only r(x, y<sub>w</sub>) − r(x, y<sub>l</sub>).'],
['kl-regularised objective,dpo','The KL-penalised objective, maximise E[r(x, y)] − β·KL[π‖π<sub>ref</sub>], has the optimal policy π*(y|x) ∝ π<sub>ref</sub>(y|x)·exp(?). Write the exponent in terms of <i>r</i> and β, typing b for β.',{e:'r/b',v:'r,b',d:[.5,3],show:'<i>r</i>(<i>x</i>, <i>y</i>)/β'},'π*(y|x) = π<sub>ref</sub>(y|x)exp(r(x, y)/β)/Z(x). Inverting it expresses the reward through the policy: the step at the heart of DPO.']],
g:[
['implicit reward,dpo','Implicit reward of a response',()=>{const b=P([.1,.2,.5]),lp=-R(20,80)/2,lr=lp+R(-12,12)/2,v=b*(lp-lr);
  return{q:`A response has log-probability ${D(lp)} under the policy and ${D(lr)} under the reference model. With β = ${b}, what is its DPO implicit reward β·ln(π<sub>θ</sub>(y|x)/π<sub>ref</sub>(y|x))?`,a:v,
  ex:`β(${D(lp)} − (${D(lr)})) = ${b}·${D(lp-lr)} = ${D(v)}.`}}],
['dpo,cross entropy','DPO loss on one pair',()=>{const b=P([.1,.2,.5]),dw=R(-10,10)/2,dl=R(-10,10)/2,m=b*(dw-dl),v=-Math.log(sig(m));
  return{q:`For a preference pair, ln(π<sub>θ</sub>/π<sub>ref</sub>) is ${D(dw)} for the preferred response y<sub>w</sub> and ${D(dl)} for the other, y<sub>l</sub>. With β = ${b}, what is the DPO loss −ln σ(β[${'ln(π<sub>θ</sub>/π<sub>ref</sub>)(y<sub>w</sub>) − ln(π<sub>θ</sub>/π<sub>ref</sub>)(y<sub>l</sub>)'}])? Give 3 decimals.`,a:v,
  ex:`The margin is ${b}·(${D(dw)} − (${D(dl)})) = ${D(m)}; σ(${D(m)}) = ${D(sig(m))}; −ln of it is ${D(v)}.`}}],
['bradley–terry model,preferences','Bradley–Terry probability',()=>{const r1=R(-6,8)/2,r2=R(-6,8)/2,v=sig(r1-r2);
  return{q:`Under the Bradley–Terry model, two responses have rewards ${D(r1)} and ${D(r2)}. What is the probability that the first is preferred? Give 3 decimals.`,a:v,
  ex:`p(y<sub>1</sub> ≻ y<sub>2</sub>) = exp(r<sub>1</sub>)/(exp(r<sub>1</sub>) + exp(r<sub>2</sub>)) = σ(r<sub>1</sub> − r<sub>2</sub>) = σ(${D(r1-r2)}) = ${D(v)}.`}}],
['kl-regularised objective','Optimal policy over two responses',()=>{const p=P([.5,.3,.7,.2,.8]),r1=R(-4,6)/2,r2=R(-4,6)/2,b=P([.5,1,2]),a1=p*Math.exp(r1/b),a2=(1-p)*Math.exp(r2/b),v=a1/(a1+a2);
  return{q:`A prompt has only two possible responses. The reference model gives the first probability ${p}. Their rewards are ${D(r1)} and ${D(r2)}, and β = ${b}. What probability does the optimal policy of the KL-penalised objective give the first response? Give 3 decimals.`,a:v,
  ex:`π*(y) ∝ π<sub>ref</sub>(y)e<sup>r/β</sup>: ${p}·e<sup>${D(r1/b)}</sup> = ${D(a1)} and ${D(1-p)}·e<sup>${D(r2/b)}</sup> = ${D(a2)}. Normalised: ${D(v)}.`}}],
['dpo,implicit reward','Weight of a pair in the DPO gradient',()=>{const rw=R(-6,6)/4,rl=R(-6,6)/4,v=sig(rl-rw);
  return{q:`In DPO's gradient, each pair is weighted by σ(r̂(x, y<sub>l</sub>) − r̂(x, y<sub>w</sub>)), with r̂ the implicit rewards. If r̂(y<sub>w</sub>) = ${D(rw)} and r̂(y<sub>l</sub>) = ${D(rl)}, what is the weight? Give 3 decimals.`,a:v,
  ex:`σ(${D(rl)} − (${D(rw)})) = σ(${D(rl-rw)}) = ${D(v)}. Pairs the model already orders wrongly get the most weight.`}}]]},

{id:'P4',t:'Group relative policy optimization (Shao et al., DeepSeekMath)',
q:[
['grpo,baseline','In GRPO, each sampled answer\'s advantage is measured against...','the other answers sampled for the same prompt','a learned value network','the reward of the reference model','a fixed constant','The group\'s mean and spread are the baseline, which removes the value network PPO needs.'],
['grpo,value functions','Why does GRPO drop PPO\'s value network?','it is about as large as the policy, costly to train, and hard to learn when only the last token is rewarded','it biases the gradient','it cannot handle rewards that are checked by rule','PPO never used one','A value model adds memory and compute, and per-token values are hard to learn when the reward comes at the end. The group average does the baseline\'s job.'],
['grpo','In GRPO with outcome rewards, if every answer in a group gets the same reward, what is each answer\'s normalised advantage?',{n:0},'Each reward equals the group mean, so r − mean = 0: the group gives no learning signal (and the standard deviation is 0, so implementations add a small constant).'],
['grpo','How many outputs per question did DeepSeekMath sample for GRPO?',{n:64},'Section 4.2: 64 samples per question, β = 0.04 for the KL term, and a policy learning rate of 1e-6.']],
g:[
['grpo,expectation','Group advantage',()=>{const r=[R(0,1),R(0,1),R(0,1),R(0,1)];if(r.every(x=>x===r[0]))r[0]=1-r[0];const m=(r[0]+r[1]+r[2]+r[3])/4;return{q:`GRPO samples 4 answers to a prompt, with rewards (${r.join(', ')}). Using the group mean as the baseline, without dividing by the spread, what is the first answer\'s advantage?`,a:r[0]-m,ex:`The mean is ${m}, so ${r[0]} − ${m} = ${r[0]-m}.`}}],
['grpo,standardisation','Normalised group advantage',()=>{let r;do{r=[R(0,10),R(0,10),R(0,10),R(0,10)]}while(new Set(r).size<2);const m=r.reduce((a,b)=>a+b,0)/4,s=Math.sqrt(r.reduce((a,b)=>a+(b-m)**2,0)/4),i=R(0,3),v=(r[i]-m)/s;
  return{q:`GRPO samples 4 answers with rewards (${r.join(', ')}). Taking the standard deviation over the group as (Σ(r − mean)<sup>2</sup>/4)<sup>1/2</sup>, what is answer ${i+1}'s advantage (r − mean)/std? Give 3 decimals.`,a:v,
  ex:`mean = ${D(m)}, std = ${D(s)}, so (${r[i]} − ${D(m)})/${D(s)} = ${D(v)}.`}}],
['grpo,binary rewards','Advantage of a correct answer in a group',()=>{const G=P([4,8,16,64]),k=R(1,G-1),p=k/G,w=R(0,1),v=w?Math.sqrt((1-p)/p):-Math.sqrt(p/(1-p));
  return{q:`GRPO samples G = ${G} answers; ${k} are right (reward 1) and the rest wrong (reward 0). With advantages (r − mean)/std (std over the group, dividing by G), what is the advantage of ${w?'a right':'a wrong'} answer? Give 3 decimals.`,a:v,
  ex:`mean = p = ${D(p)}, std = √(p(1 − p)) = ${D(Math.sqrt(p*(1-p)))}. ${w?`(1 − p)/std = √((1 − p)/p)`:`(0 − p)/std = −√(p/(1 − p))`} = ${D(v)}. Rare right answers get large advantages.`}}],
['kl estimator,grpo','KL estimator in GRPO',()=>{const q=P([.5,.8,.9,1.1,1.25,1.5,2,.6]),v=q-Math.log(q)-1;
  return{q:`GRPO estimates the KL divergence per token by π<sub>ref</sub>/π<sub>θ</sub> − ln(π<sub>ref</sub>/π<sub>θ</sub>) − 1. If π<sub>ref</sub>(o<sub>t</sub>)/π<sub>θ</sub>(o<sub>t</sub>) = ${q} for a token, what is the estimate? Give 4 decimals.`,a:v,tol:.0002,
  ex:`${q} − ln ${q} − 1 = ${q} − ${D(Math.log(q),4)} − 1 = ${D(v,4)}. It is never negative and is 0 only when the ratio is 1.`}}]]},

{id:'P5',t:'DeepSeek-R1: reasoning from reinforcement learning',
q:[
['rule-based rewards,reward hacking','Why did DeepSeek-R1-Zero use rule-based rewards instead of a neural reward model?','a neural reward model may be hacked during large-scale RL, and retraining it adds cost and complexity','rule-based rewards give a reward at every token','neural reward models cannot judge maths','to make training run faster on GPUs','The accuracy reward checks the final answer (or runs the code); nothing learned can be exploited.'],
['rule-based rewards','DeepSeek-R1-Zero had two kinds of rule-based reward: an accuracy reward, and a ___ reward for putting its reasoning between think tags. Type the missing word.',{w:['format']},'The template asks for the reasoning in &lt;think&gt; tags and the answer in &lt;answer&gt; tags.'],
['reasoning from rl','On AIME 2024, DeepSeek-R1-Zero\'s pass@1 rose during RL from 15.6% to what percentage?',{n:71,show:'71.0'},'With majority voting over 64 samples it reached 86.7%, from RL on the base model with no supervised fine-tuning first.'],
['distillation','DeepSeek-R1 was distilled into smaller Qwen and Llama models by supervised fine-tuning alone, on about how many thousand samples? Type the number of thousands.',{n:800},'About 600k reasoning and 200k non-reasoning samples curated with DeepSeek-R1; no RL stage for the small models.']],
g:[
['language consistency reward','Language consistency reward',()=>{const n=R(40,400),k=R(Math.floor(n/3),n),v=k/n;
  return{q:`DeepSeek-R1 adds a language consistency reward: the proportion of words in the chain of thought that are in the target language. A chain of thought has ${n} words, ${k} of them in the target language. What is the reward? Give 3 decimals.`,a:v,
  ex:`${k}/${n} = ${D(v)}. It curbs language mixing, at a slight cost in benchmark accuracy.`}}],
['majority voting','Majority vote over samples',()=>{for(;;){const c=[R(2,9),R(2,9),R(2,9)],a=[R(10,99),R(10,99),R(10,99)];if(new Set(a).size<3||new Set(c).size<3)continue;const L=[];a.forEach((x,i)=>{for(let j=0;j<c[i];j++)L.push(x)});L.sort(()=>Math.random()-.5);const b=a[c.indexOf(Math.max(...c))];
  return{q:`A model's sampled final answers to one problem are: ${L.join(', ')}. What answer does majority voting (as in cons@64) return?`,a:b,
  ex:`Counts: ${a.map((x,i)=>`${x} × ${c[i]}`).join(', ')}. The most frequent answer is ${b}.`}}}],
['grpo,rule-based rewards','Group mean of rule-based rewards',()=>{const n=P([4,8]),acc=Array.from({length:n},()=>R(0,1)),fmt=Array.from({length:n},()=>R(0,3)?1:0),v=acc.reduce((s,x,i)=>s+x+fmt[i],0)/n;
  return{q:`Each of ${n} sampled answers earns 1 for a correct answer and 1 for the right format, summed. Correctness: (${acc.join(', ')}); format: (${fmt.join(', ')}). What is the group's mean reward, GRPO's baseline? Give 3 decimals.`,a:v,
  ex:`Rewards are (${acc.map((x,i)=>x+fmt[i]).join(', ')}), whose mean is ${D(v)}.`}}]]});

// ---- Final exam: same ideas, new forms ----
const FIN={q:[
['reward hacking,rule-based rewards','A coding agent is rewarded by the share of unit tests that pass, and it learns to edit the tests. Which fix goes to the root of it?','score it only on tests it cannot read or change, kept outside its reach','set the KL penalty to zero','train for longer','add a format reward','A reward the policy can tamper with will be tampered with; the check has to be outside what the agent controls.'],
['rlhf,dpo','Which of these trains an explicit reward model and then samples from the policy during training?','RLHF with PPO, as in InstructGPT','DPO','both of them','neither of them','DPO\'s reward is implicit in the policy and it trains on fixed pairs; InstructGPT trains a 6B reward model and runs PPO against it.'],
['step-size conditions','The step sizes α<sub>n</sub> = 1/<i>n</i><sup><i>p</i></sup> satisfy both Σα<sub>n</sub> = ∞ and Σα<sub>n</sub><sup>2</sup> < ∞ exactly for which p? Give an interval.',{iv:'(0.5,1]',show:'(1/2, 1]'},'Σ1/n<sup>p</sup> diverges iff p ≤ 1, and Σ1/n<sup>2p</sup> converges iff 2p > 1.'],
['policy gradient theorem,log-derivative trick','For a one-step problem with two actions and π(1) = p, the objective is J = p·q<sub>1</sub> + (1 − p)·q<sub>2</sub>. Writing p = σ(θ), dJ/dθ = (q<sub>1</sub> − q<sub>2</sub>)·p(1 − p). With q<sub>1</sub> = 3, q<sub>2</sub> = 1 and θ = 0, what is dJ/dθ?',{n:.5},'p = σ(0) = 0.5, so (3 − 1)·0.5·0.5 = 0.5. The same value comes from Σ<sub>a</sub> q(a)π(a)∇ln π(a) = 3·0.5·0.5 + 1·0.5·(−0.5).']],
g:[
['exponential recency-weighted average','Recency-weighted estimate after three rewards',()=>{const a=P([.1,.2,.5]),Q=R(0,6),r=[R(-2,10),R(-2,10),R(-2,10)];let q=Q;r.forEach(x=>q+=a*(x-q));
  return{q:`An estimate starts at Q<sub>1</sub> = ${Q} and is updated with constant α = ${a} after each of the rewards ${r.join(', ').replace(/-/g,'−')}. What is Q<sub>4</sub>? Give 3 decimals.`,a:q,
  ex:`Q<sub>4</sub> = (1 − α)<sup>3</sup>Q<sub>1</sub> + Σα(1 − α)<sup>3−i</sup>R<sub>i</sub> = ${D(q)}: apply Q ← Q + α(R − Q) three times.`}}],
['epsilon-greedy','Exploration rate for a target',()=>{const k=P([3,4,5,10]),p=P([.9,.95,.8,.85]),v=(1-p)*k/(k-1);
  return{q:`With ${k} actions, what ε makes an ε-greedy agent take its greedy action with probability ${p}? Give 4 decimals.`,a:v,tol:.0002,
  ex:`1 − ε + ε/${k} = ${p} gives ε(1 − 1/${k}) = ${D(1-p)}, so ε = ${D(v,4)}.`}}],
['upper confidence bound','Pulls needed to shrink a UCB bonus',()=>{for(;;){const c=P([1,2]),t=P([100,500,1000,5000]),b=P([.5,.25,.4,.3]),x=c*c*Math.log(t)/(b*b);if(Math.abs(x-Math.round(x))<.02)continue;const v=Math.ceil(x);
  return{q:`At step t = ${t} with c = ${c}, what is the smallest number of selections N<sub>t</sub>(a) for which an action's UCB bonus c√(ln t/N) is at most ${b}?`,a:v,
  ex:`c√(ln t/N) ≤ ${b} means N ≥ c<sup>2</sup> ln t/${b}<sup>2</sup> = ${D(x)}, so N = ${v}.`}}}],
['gradient bandit,softmax','Probability after one gradient-bandit step',()=>{const a=P([.1,.2,.5]),r=R(0,10),b=R(0,10),d=a*(r-b),p=sig(d);
  return{q:`A two-action gradient bandit starts with H(1) = H(2) = 0. It takes action 1 and gets reward ${r}; the baseline is R̄ = ${b} and α = ${a}. After the update of both preferences, what is π(1)? Give 3 decimals.`,a:p,
  ex:`π(1) = 0.5, so H(1) rises by α(R − R̄)(1 − 0.5) = ${D(d/2)} and H(2) falls by α(R − R̄)·0.5 = ${D(d/2)}. The gap is ${D(d)}, and σ(${D(d)}) = ${D(p)}.`}}],
['contextual bandits,action-value estimates','Value of seeing the context',()=>{const q=[[R(0,9),R(0,9)],[R(0,9),R(0,9)]],w=(q[0][0]+q[1][0])/2,x=(q[0][1]+q[1][1])/2,blind=Math.max(w,x),see=(Math.max(...q[0])+Math.max(...q[1]))/2,v=see-blind;
  return{q:`Each step is one of two situations, equally likely. In situation 1 actions A and B are worth ${q[0][0]} and ${q[0][1]}; in situation 2, ${q[1][0]} and ${q[1][1]}. How much more expected reward per step does the best policy that sees the situation earn than the best policy that cannot?`,a:v,
  ex:`Seeing it: (${Math.max(...q[0])} + ${Math.max(...q[1])})/2 = ${D(see)}. Blind, A is worth ${D(w)} and B ${D(x)}, best ${D(blind)}. Difference ${D(v)}.`}}],
['returns,discounting','Return of an alternating reward stream',()=>{const a=R(-3,6),b=R(-3,6),g=P([.5,.8,.9]),v=(a+g*b)/(1-g*g);
  return{q:`From time t the rewards alternate forever: ${String(a).replace('-','−')}, ${String(b).replace('-','−')}, ${String(a).replace('-','−')}, ${String(b).replace('-','−')}, …. With γ = ${g}, what is G<sub>t</sub>? Give 3 decimals.`,a:v,
  ex:`Each pair is worth ${a} + ${g}·${b}, and pairs are discounted by γ<sup>2</sup>: G = (${a} + ${g}·${b})/(1 − ${g}<sup>2</sup>) = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['discounting,returns','Discount for a half-life',()=>{const k=P([5,10,20,50,100]),v=Math.pow(.5,1/k);
  return{q:`What discount rate γ makes a reward received ${k} steps later count half as much as one received now? Give 4 decimals.`,a:v,tol:.0002,
  ex:`γ<sup>${k}</sup> = 0.5, so γ = 0.5<sup>1/${k}</sup> = ${D(v,4)}.`}}],
['bellman expectation equation,episodic tasks','Value of a state that may repeat',()=>{const p=P([.2,.5,.6,.8]),r1=R(-2,4),r2=R(0,10),g=P([.9,1,.5]),v=(p*r1+(1-p)*r2)/(1-g*p);
  return{q:`Under policy π, from state s the agent returns to s with probability ${p}, earning ${String(r1).replace('-','−')}; otherwise the episode ends with reward ${r2}. With γ = ${g}, what is v<sub>π</sub>(s)? Give 3 decimals.`,a:v,
  ex:`v = ${p}(${r1} + ${g}v) + ${D(1-p)}·${r2}, so v(1 − ${D(g*p)}) = ${D(p*r1+(1-p)*r2)} and v = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['bellman optimality equation,optimal policies','Safe exit or risky gamble',()=>{const a=R(2,8),b=R(8,20),q=P([.3,.5,.7]),g=P([.9,.8]),risky=q*b/(1-g*(1-q)),v=Math.max(a,risky);
  return{q:`In state s, "safe" ends the episode with reward ${a}. "Risky" ends it with reward ${b} with probability ${q}; otherwise it earns 0 and stays in s. With γ = ${g}, what is v<sub>*</sub>(s)? Give 3 decimals.`,a:v,
  ex:`Always risky: v = ${q}·${b} + ${g}·${D(1-q)}·v, so v = ${D(risky)}. Safe: ${a}. v<sub>*</sub>(s) = max = ${D(v)}.`}}],
['value functions,episodic tasks','Adding a constant in an episodic task',()=>{const T=R(2,9),v=R(-10,10),c=nz(-2,3),n=v+c*T;
  return{q:`In an undiscounted episodic task, from state s every episode under π lasts exactly ${T} more steps, and v<sub>π</sub>(s) = ${String(v).replace('-','−')}. If ${c>0?c:'−'+(-c)} is added to every reward, what is the new v<sub>π</sub>(s)?`,a:n,
  ex:`Each of the ${T} remaining rewards rises by ${c}: ${v} + ${T}·${c} = ${n}. States with other numbers of steps left shift by other amounts.`.replace(/-(\d)/g,'−$1')}}],
['optimal policies,discounting','Discount at which two policies tie',()=>{const a=R(1,5),b=a+R(1,6),v=a/b;
  return{q:`Policy A earns ${a}, 0, ${a}, 0, … and policy B earns 0, ${b}, 0, ${b}, … forever. For which γ are they equally good? Give 4 decimals.`,a:v,tol:.0002,
  ex:`A is worth ${a}/(1 − γ<sup>2</sup>) and B ${b}γ/(1 − γ<sup>2</sup>); equal when γ = ${a}/${b} = ${D(v,4)}. Above it B is better.`}}],
['dynamics function,markov property','Probability of a two-step path',()=>{const a=P([.6,.7,.8]),b=P([.3,.5,.9]),c=P([.2,.4]),v=a*b+(1-a)*c;
  return{q:`Under a fixed policy, from state x the next state is y with probability ${a}, otherwise z. From y the next state is goal with probability ${b}; from z, with probability ${c}. What is the probability of being at goal exactly two steps after x?`,a:v,
  ex:`By the Markov property, sum over the middle state: ${a}·${b} + ${D(1-a)}·${c} = ${D(v)}.`}}],
['log-softmax gradient,policy parameterization','Eligibility vector component with two features',()=>{const X=[[1,0],[0,1],[1,1]],th=[R(-2,2)/2,R(-2,2)/2],h=X.map(x=>th[0]*x[0]+th[1]*x[1]),Z=h.reduce((s,x)=>s+Math.exp(x),0),p=h.map(x=>Math.exp(x)/Z),a=R(0,2),j=R(0,1),v=X[a][j]-p.reduce((s,q,i)=>s+q*X[i][j],0);
  return{q:`Three actions have features x(s, 1) = (1, 0), x(s, 2) = (0, 1), x(s, 3) = (1, 1), and linear softmax preferences with θ = (${th.map(x=>D(x)).join(', ')}). Action ${a+1} was taken. What is component ${j+1} of ∇<sub>θ</sub> ln π(${a+1}|s, θ)? Give 3 decimals.`,a:v,
  ex:`π = (${p.map(x=>D(x)).join(', ')}). Component ${j+1} is x<sub>${j+1}</sub>(s, ${a+1}) − Σπ(b)x<sub>${j+1}</sub>(s, b) = ${X[a][j]} − ${D(X[a][j]-v)} = ${D(v)}.`}}],
['reinforce,returns','A whole REINFORCE episode',()=>{const r1=R(-3,6),r2=R(-3,6),a=P([.1,.2,.5]),t1=a*.5*r1;
  return{q:`One state, two actions, tabular softmax with θ = (0, 0), so each action has probability 0.5. An episode takes action 1 (reward ${String(r1).replace('-','−')}), then action 2 (reward ${String(r2).replace('-','−')}), then ends. With γ = 1, α = ${a}, and both REINFORCE updates computed with the policy from the start of the episode, what are θ<sub>1</sub> and θ<sub>2</sub> afterwards? Give them separated by commas.`,a:{l:[t1,-t1]},
  ex:`G<sub>0</sub> = ${r1+r2}, G<sub>1</sub> = ${r2}. ∇ln π(1) = (0.5, −0.5) and ∇ln π(2) = (−0.5, 0.5). θ = α[${r1+r2}·(0.5, −0.5) + ${r2}·(−0.5, 0.5)] = (${D(t1)}, ${D(-t1)}).`.replace(/-(\d)/g,'−$1')}}],
['baseline,variance','Variance left after the best constant baseline',()=>{const v=[R(0,10),R(0,10),R(0,10)],p=P([[.5,.25,.25],[.2,.3,.5],[.6,.2,.2]]),m=v.reduce((s,x,i)=>s+x*p[i],0),va=v.reduce((s,x,i)=>s+p[i]*(x-m)**2,0);
  return{q:`A return G takes the values ${v.join(', ')} with probabilities ${p.join(', ')}. The constant baseline b that minimises E[(G − b)<sup>2</sup>] is b = E[G]. What is that minimum value?`,a:va,
  ex:`E[G] = ${D(m)}; E[(G − E[G])<sup>2</sup>] is the variance, ${D(va)}.`}}],
['td error,actor–critic','Two critic updates',()=>{const v1=R(0,6),v2=R(0,6),a=P([.5,.1]),r1=R(-2,4),r2=R(-2,6),g=P([1,.9]);const d1=r1+g*v2-v1,n1=v1+a*d1,d2=r2-v2,n2=v2+a*d2;
  return{q:`A tabular critic has v̂(s<sub>1</sub>) = ${v1}, v̂(s<sub>2</sub>) = ${v2}, α<sup>w</sup> = ${a}, γ = ${g}. An episode goes s<sub>1</sub> → s<sub>2</sub> with reward ${String(r1).replace('-','−')}, then s<sub>2</sub> → terminal with reward ${String(r2).replace('-','−')}. After both one-step updates, made in order, what are v̂(s<sub>1</sub>) and v̂(s<sub>2</sub>)? Give them separated by commas.`,a:{l:[n1,n2]},
  ex:`δ<sub>1</sub> = ${r1} + ${g}·${v2} − ${v1} = ${D(d1)}, so v̂(s<sub>1</sub>) = ${D(n1)}. δ<sub>2</sub> = ${r2} + 0 − ${v2} = ${D(d2)}, so v̂(s<sub>2</sub>) = ${D(n2)}.`.replace(/-(\d)/g,'−$1')}}],
['average reward','Average reward of a two-state chain',()=>{const p=P([.1,.2,.3,.5]),q=P([.2,.4,.5,.6]),r1=R(-2,5),r2=R(0,8),m1=q/(p+q),v=m1*r1+(1-m1)*r2;
  return{q:`Under π, a continuing chain moves from state 1 to state 2 with probability ${p} (else stays) and from state 2 to state 1 with probability ${q} (else stays). The reward is ${String(r1).replace('-','−')} on each step from state 1 and ${r2} from state 2. What is the average reward r(π)? Give 3 decimals.`,a:v,
  ex:`The steady state has μ(1)·${p} = μ(2)·${q}, so μ(1) = ${q}/(${p} + ${q}) = ${D(m1)}. r(π) = ${D(m1)}·${r1} + ${D(1-m1)}·${r2} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['gaussian policies,reinforce','A REINFORCE step for a Gaussian mean',()=>{const th=R(-4,4)/2,s=P([.5,1]),a=th+P([-1,-.5,.5,1]),G=R(-3,8),al=P([.1,.01,.05]),v=th+al*G*(a-th)/(s*s);
  return{q:`A Gaussian policy has μ = θ (feature 1) and fixed σ = ${s}, with θ = ${D(th)}. It took action a = ${D(a)} and the return was G = ${String(G).replace('-','−')}. With α = ${al} and γ<sup>t</sup> = 1, what is θ after the REINFORCE update? Give 4 decimals.`,a:v,tol:.0002,
  ex:`∇ ln π = (a − μ)/σ<sup>2</sup> = ${D((a-th)/(s*s))}; θ + αG·${D((a-th)/(s*s))} = ${D(v,4)}.`}}],
['clipping,probability ratio','Mean clipped objective over a batch',()=>{const S=[[P([.7,.9,1.3]),nz(-4,4)/2],[P([.75,1.1,1.5]),nz(-4,4)/2],[P([.6,1,1.25]),nz(-4,4)/2]],f=([r,A])=>Math.min(r*A,Math.min(Math.max(r,.8),1.2)*A),v=S.reduce((s,x)=>s+f(x),0)/3;
  return{q:`Three samples have (ratio, advantage) = ${S.map(([r,A])=>`(${r}, ${D(A)})`).join(', ')}. With ε = 0.2, what is the batch mean of PPO's clipped surrogate? Give 3 decimals.`,a:v,
  ex:`Per sample: ${S.map(x=>D(f(x))).join(', ')}. Their mean is ${D(v)}.`}}],
['generalized advantage estimation,value functions','Advantage estimate with λ = 1',()=>{const r=[R(-2,4),R(-2,4),R(0,8)],V0=R(-2,6),g=P([1,.9]),G=r[0]+g*r[1]+g*g*r[2],v=G-V0;
  return{q:`An episode from s<sub>0</sub> gives rewards ${r.join(', ').replace(/-/g,'−')} and ends. The critic says V(s<sub>0</sub>) = ${String(V0).replace('-','−')}. With γ = ${g} and λ = 1, the generalised advantage estimate Â<sub>0</sub> needs none of the other values. What is it?`,a:v,
  ex:`With λ = 1 the TD errors telescope: Â<sub>0</sub> = G<sub>0</sub> − V(s<sub>0</sub>) = ${D(G)} − ${V0} = ${D(v)}.`.replace(/-(\d)/g,'−$1')}}],
['reward models,cross entropy','Reward model loss over a ranking',()=>{const r=[R(2,8)/2,R(-2,4)/2,R(-6,2)/2].sort((a,b)=>b-a),pr=[[0,1],[0,2],[1,2]],v=pr.reduce((s,[i,j])=>s-Math.log(sig(r[i]-r[j])),0)/3;
  return{q:`A labeller ranks three responses A ≻ B ≻ C. The reward model scores them ${r.map(x=>D(x)).join(', ')}. What is the InstructGPT reward-model loss, the mean of −ln σ(r<sub>w</sub> − r<sub>l</sub>) over all pairs from this ranking? Give 3 decimals.`,a:v,
  ex:`Three pairs: A≻B, A≻C, B≻C, with losses ${pr.map(([i,j])=>D(-Math.log(sig(r[i]-r[j])))).join(', ')}. Mean ${D(v)}.`}}],
['kl penalty,rlhf','Per-token KL penalty totals',()=>{const t=[R(-4,8)/10,R(-4,8)/10,R(-4,8)/10,R(-4,8)/10],rm=R(-2,8)/2,b=P([.02,.05,.1,.2]),s=t.reduce((a,x)=>a+x,0),v=rm-b*s;
  return{q:`A 4-token response gets reward-model score ${D(rm)}. Its per-token log-ratios ln(π<sup>RL</sup>/π<sup>SFT</sup>) are ${t.map(x=>D(x)).join(', ')}. With β = ${b}, what is the total KL-penalised reward for the response? Give 3 decimals.`,a:v,
  ex:`The log-ratios sum to ${D(s)}, the sequence's log-ratio. ${D(rm)} − ${b}·${D(s)} = ${D(v)}.`}}],
['dpo,cross entropy','Margin needed for a DPO loss',()=>{const L=P([.1,.2,.3,.5]),v=-Math.log(Math.exp(L)-1);
  return{q:`What implicit-reward margin m = r̂(y<sub>w</sub>) − r̂(y<sub>l</sub>) brings the DPO loss on a pair, −ln σ(m), down to ${L}? Give 3 decimals.`,a:v,
  ex:`σ(m) = e<sup>−${L}</sup>, so e<sup>−m</sup> = e<sup>${L}</sup> − 1 and m = −ln(e<sup>${L}</sup> − 1) = ${D(v)}.`}}],
['bradley–terry model','Reward gap for a preference rate',()=>{const p=P([.6,.75,.8,.9,.95]),v=Math.log(p/(1-p));
  return{q:`Under the Bradley–Terry model, by how much must one response's reward exceed another's for it to be preferred ${Math.round(p*100)}% of the time? Give 3 decimals.`,a:v,
  ex:`σ(Δ) = ${p} gives Δ = ln(${p}/${D(1-p)}) = ${D(v)}.`}}],
['kl-regularised objective','KL coefficient for a probability ratio',()=>{const r1=R(2,8),r2=R(-2,1),k=P([2,3,4,10]),v=(r1-r2)/Math.log(k);
  return{q:`The reference model gives two responses equal probability; their rewards are ${r1} and ${String(r2).replace('-','−')}. For which β does the optimal KL-penalised policy prefer the first exactly ${k} times as much as the second? Give 3 decimals.`,a:v,
  ex:`π*(y<sub>1</sub>)/π*(y<sub>2</sub>) = exp((r<sub>1</sub> − r<sub>2</sub>)/β) = ${k}, so β = ${r1-r2}/ln ${k} = ${D(v)}. A larger β keeps the policy closer to the reference.`}}],
['grpo,standardisation','Advantages for a whole group',()=>{let r;do{r=[R(0,4),R(0,4),R(0,4),R(0,4)]}while(new Set(r).size<2);const m=r.reduce((a,b)=>a+b,0)/4,s=Math.sqrt(r.reduce((a,b)=>a+(b-m)**2,0)/4),A=r.map(x=>(x-m)/s);
  return{q:`Four sampled answers get rewards ${r.join(', ')}. List all four GRPO advantages (r − mean)/std, with the std taken over the group (dividing by 4), in order and separated by commas. Give 3 decimals.`,a:{l:A},
  ex:`mean ${D(m)}, std ${D(s)}: ${A.map(x=>D(x)).join(', ')}. They always sum to 0.`}}],
['kl estimator','Exact KL that the estimator targets',()=>{const p=P([.5,.6,.7,.8]);let q;do{q=P([.3,.4,.5,.6,.7])}while(q===p);const v=p*Math.log(p/q)+(1-p)*Math.log((1-p)/(1-q));
  return{q:`A token has two possible values. π<sub>θ</sub> gives the first probability ${p} and π<sub>ref</sub> gives it ${q}. What is KL(π<sub>θ</sub>‖π<sub>ref</sub>) = Σ π<sub>θ</sub> ln(π<sub>θ</sub>/π<sub>ref</sub>)? Give 4 decimals.`,a:v,tol:.0002,
  ex:`${p}·ln(${p}/${q}) + ${D(1-p)}·ln(${D(1-p)}/${D(1-q)}) = ${D(v,4)}. GRPO's estimator ρ − ln ρ − 1 (ρ = π<sub>ref</sub>/π<sub>θ</sub>), averaged over samples from π<sub>θ</sub>, has exactly this mean, since E[ρ] = 1.`}}],
['majority voting,reasoning from rl','Pass@1 from samples',()=>{const G=P([16,32,64]),k=R(1,G),v=100*k/G;
  return{q:`Of ${G} sampled answers to one problem, ${k} are correct. What pass@1 does this estimate, in percent? Give 2 decimals.`,a:v,tol:.006,
  ex:`pass@1 is estimated as the mean correctness of the samples: ${k}/${G} = ${D(v,2)}%. Majority voting is a different score: it is right only if the most common answer is.`}}]]};
course('rlf',{fresh:1,chs:{2:'Multi-armed bandits',3:'Finite Markov decision processes',13:'Policy gradient methods',P:'Learning from feedback: the papers'},secs:SECS,fin:FIN});}
