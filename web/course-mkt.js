// Firms and market power, by the sections of OpenStax Principles of Economics 3e, chapters 7 to 11,
// with one section from Varian's Intermediate Microeconomics (chapter 5, Choice) for consumer optimization.
// Each section has a quiz of 5 to 10 typed problems (numbers, or a word from the choices the question names);
// the final exam's problems appear in no quiz. Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const N=s=>String(s).replace(/-(?=[\d$(])/g,'−'),P=a=>a[R(0,a.length-1)],F=x=>N(String(+(+x).toFixed(2)));
const YES=['yes','y'],NO=['no','n'];
const cum=v=>v.reduce((o,x)=>(o.push(o.at(-1)+x),o),[0]);
const sh=(...a)=>a.map(x=>x===1?'':x);

// ---- Varian ----
SECS.push(
{id:'V.5',t:'Choice: maximizing utility on a budget (Varian ch. 5)',
q:[
['consumer choice,lagrange multipliers,optimization','Utility is U = <i>xy</i>, income is $120, and the prices are <i>p<sub>x</sub></i> = 2 and <i>p<sub>y</sub></i> = 3. How many units of <i>x</i> maximize utility?',{n:30},'At the best bundle MU<sub>x</sub>/p<sub>x</sub> = MU<sub>y</sub>/p<sub>y</sub>, so y/2 = x/3, and 2x + 3y = 120. That gives 2x + 2x = 120, x = 30 (and y = 20): half of income goes to each good. If marginal utility per dollar differed, moving a dollar between the goods would raise utility.','mkt-5zfzd7'],
['consumer choice,mrs','At an interior optimum of a consumer with smooth preferences, the marginal rate of substitution equals the ratio of what? (One word.)',{w:['prices','price','the prices','relative prices','price ratio','the price ratio']},'The indifference curve is tangent to the budget line, whose slope is −p<sub>x</sub>/p<sub>y</sub>.']],
g:[
['consumer choice,optimization','Cobb–Douglas demand',()=>{const a=R(1,4),b=R(1,4),px=P([1,2,4,5]),M=(a+b)*px*R(2,10);
  return{q:`Utility is U = <i>x</i>${a>1?`<sup>${a}</sup>`:''}<i>y</i>${b>1?`<sup>${b}</sup>`:''}, income is $${M} and the price of <i>x</i> is $${px}. How many units of <i>x</i> does the consumer buy?`,a:a*M/((a+b)*px),
  ex:`With Cobb–Douglas utility x<sup>a</sup>y<sup>b</sup>, the share a/(a + b) = ${a}/${a+b} of income goes to x: x = ${a}/${a+b} × ${M}/${px} = ${a*M/((a+b)*px)}. The price of y does not matter.`}}],
['mrs','Marginal rate of substitution',()=>{const x=R(2,12),y=R(2,12);
  return{q:`For U = <i>xy</i>, what is the marginal rate of substitution MU<sub>x</sub>/MU<sub>y</sub> at the bundle (<i>x</i>, <i>y</i>) = (${x}, ${y})? (A positive number.)`,a:{n:y/x,show:MATH.frac(y,x)},ex:`MU<sub>x</sub> = y = ${y} and MU<sub>y</sub> = x = ${x}, so the MRS is ${y}/${x} = ${MATH.frac(y,x)}.`}}],
['lagrange multipliers,consumer choice','The Lagrange multiplier',()=>{const px=P([1,2,3,4]),py=P([1,2,3,4]),M=2*px*py*R(2,8);
  return{q:`A consumer maximizes U = <i>xy</i> subject to ${px===1?'':px}<i>x</i> + ${py===1?'':py}<i>y</i> = ${M}. What is the value of the Lagrange multiplier λ at the optimum (the marginal utility of income)?`,a:M/(2*px*py),
  ex:`The conditions y = λ·${px}, x = λ·${py} with the budget give x = ${M/(2*px)}, y = ${M/(2*py)}, so λ = y/${px} = ${M/(2*px*py)}.`}}],
['consumer choice,demand functions','A demand function from utility',()=>{const a=R(1,3),b=R(1,3);
  return{q:`Utility is U = <i>x</i>${a>1?`<sup>${a}</sup>`:''}<i>y</i>${b>1?`<sup>${b}</sup>`:''}. Give the demand for <i>x</i> as a function of income <i>M</i> and its price <i>p</i>.`,a:{e:`${a}/${a+b}*M/p`,v:'M,p',d:[1,5],show:`${a===a+b?'':`${MATH.frac(a,a+b)}·`}<i>M</i>/<i>p</i>`},
  ex:`Setting MU<sub>x</sub>/p = MU<sub>y</sub>/p<sub>y</sub> gives ${a}y/(x p) = ${b}/p<sub>y</sub>, so p<sub>y</sub>y = (${b}/${a}) p x. Putting this in the budget: x = ${MATH.frac(a,a+b)} M/p. The demand curve slopes down in p and rises with M.`}}]]});

// ---- Chapter 7 ----
SECS.push(
{id:'7.1',t:'Explicit and implicit costs, and accounting and economic profit',
q:[
['sunk cost,marginal analysis','A half-built plant has already cost $5 million and needs $2 million more to finish. Finished, it would earn $3 million. By how many millions of dollars is the firm better off finishing than stopping? (Negative if stopping is better.)',{n:1},'The $5 million is spent either way. Going forward, finishing costs 2 and earns 3, a gain of 1 million; the total cost of 7 is irrelevant.','mkt-t8grnh'],
['implicit cost','An owner gives up a $60,000 salary to run their own shop. Is that forgone salary an explicit or an implicit cost of the shop?',{w:['implicit','an implicit cost','implicit cost']},'It is an opportunity cost with no payment made: an implicit cost.'],
['explicit cost','The rent a shop pays its landlord each month is an explicit or an implicit cost?',{w:['explicit','an explicit cost','explicit cost']},'It is an out-of-pocket payment: an explicit cost.']],
g:[
['accounting profit','Accounting profit',()=>{const rev=R(20,90)*1000,ex=R(10,rev/1000-5)*1000;
  return{q:`A bakery takes in $${rev} in a year and pays $${ex} for ingredients, wages and rent. What is its accounting profit, in dollars?`,a:rev-ex,ex:`Accounting profit = revenue − explicit costs = ${rev} − ${ex} = ${rev-ex}.`}}],
['economic profit,implicit cost','Economic profit',()=>{const rev=R(80,200)*1000,ex=R(30,70)*1000,sal=R(30,70)*1000,cap=R(1,10)*1000;
  return{q:`A consultant earns revenue of $${rev} and pays $${ex} in explicit costs. The consultant left a job paying $${sal}, and the money invested in the business would have earned $${cap} in interest elsewhere. What is the consultant’s economic profit, in dollars? (Negative for a loss.)`,a:rev-ex-sal-cap,
  ex:`Economic profit = ${rev} − ${ex} − ${sal} − ${cap} = ${N(rev-ex-sal-cap)}. Accounting profit would be ${rev-ex}.`}}],
['economic profit','Revenue needed to break even economically',()=>{const ex=R(20,80)*1000,im=R(20,60)*1000;
  return{q:`A firm’s explicit costs are $${ex} a year and its implicit costs are $${im}. What revenue gives it zero economic profit, in dollars?`,a:ex+im,ex:`Zero economic profit needs revenue to cover all costs: ${ex} + ${im} = ${ex+im}. At that revenue the owners just earn what their resources would get elsewhere.`}}]]},

{id:'7.2',t:'Production in the short run',
q:[
['short run','In the short run, at least one input cannot be changed. Which input is usually treated as fixed: labor or capital?',{w:['capital','physical capital']},'Workers can be hired quickly; a factory or machines take time to change.'],
['diminishing marginal returns','As more workers are added to a fixed amount of capital, the extra output from each additional worker eventually falls. This is the law of diminishing marginal what? (One word.)',{w:['returns','product','productivity']},'It is called diminishing marginal returns (or diminishing marginal productivity).']],
g:[
['marginal product','Marginal product of labor',()=>{const mp=[];let v=R(6,12);for(let i=0;i<6;i++){mp.push(v);v=Math.max(1,v+(i<1?R(1,4):-R(1,4)))}const tp=cum(mp),k=R(1,6);
  return{q:`A farm’s total output with 0 to 6 workers is ${tp.join(', ')} bushels. What is the marginal product of the ${['','first','second','third','fourth','fifth','sixth'][k]} worker?`,a:mp[k-1],ex:`MP = TP(${k}) − TP(${k-1}) = ${tp[k]} − ${tp[k-1]} = ${mp[k-1]}.`}}],
['average product','Average product of labor',()=>{const L=R(2,8),ap=R(4,20),tp=L*ap;
  return{q:`A café produces ${tp} coffees an hour with ${L} baristas. What is the average product of labor?`,a:ap,ex:`AP = TP/L = ${tp}/${L} = ${ap}.`}}],
['diminishing marginal returns,marginal product','Where diminishing marginal returns begin',()=>{const mp=[];let v=R(4,8);const top=R(2,3);for(let i=0;i<6;i++){mp.push(v);v=i+1<top?v+R(1,4):Math.max(1,v-R(1,3))}const tp=cum(mp);const k=mp.findIndex((x,i)=>i>0&&x<mp[i-1])+1;
  return{q:`Total output with 0 to 6 workers is ${tp.join(', ')}. Which worker is the first whose marginal product is smaller than the previous worker’s? (Give the number of the worker.)`,a:k,
  ex:`Marginal products: ${mp.join(', ')}. They first fall at worker ${k} (${mp[k-1]} after ${mp[k-2]}): diminishing marginal returns begin there.`}}],
['marginal product,optimization','Marginal product from a production function',()=>{const a=R(10,40),b=R(1,3),L=R(1,Math.floor(a/(2*b))-1);
  return{q:`Output is Q = ${a}<i>L</i> − ${b===1?'':b}<i>L</i><sup>2</sup>, where L is labor. What is the marginal product of labor, dQ/dL, at L = ${L}?`,a:a-2*b*L,ex:`dQ/dL = ${a} − ${2*b}L = ${a} − ${2*b*L} = ${a-2*b*L}. It falls as L rises: diminishing marginal returns.`}}]]},

{id:'7.3',t:'Costs in the short run',
q:[
['fixed cost','Costs that do not change with the quantity produced, such as the rent on a factory, are called what kind of costs? (One word.)',{w:['fixed','fixed costs','fixed cost']},'Fixed costs must be paid even at zero output in the short run.'],
['marginal cost,average total cost','The marginal cost curve crosses the average total cost curve at which point of the ATC curve? Answer minimum or maximum.',{w:['minimum','its minimum','the minimum','lowest point','the lowest point']},'When MC is below ATC it pulls the average down, and when above it pulls it up, so they cross at the bottom of ATC.']],
g:[
['average total cost,fixed cost','Average costs from a cost table',()=>{const Fc=R(2,10)*10,v=[];let c=R(8,15);for(let i=0;i<5;i++){v.push(c);c+=R(0,4)+(i>1?i:0)}const vc=cum(v),q=R(1,5),w=R(0,1);
  return{q:`A firm’s fixed cost is $${Fc}. Its variable costs for 1 to 5 units are ${vc.slice(1).join(', ')}. What is its ${w?'average total cost':'average fixed cost'} at ${q} unit${q>1?'s':''}? (To two decimal places if needed.)`,a:{n:w?(Fc+vc[q])/q:Fc/q,tol:.01},
  ex:w?`ATC = (FC + VC)/Q = (${Fc} + ${vc[q]})/${q} = ${F((Fc+vc[q])/q)}.`:`AFC = ${Fc}/${q} = ${F(Fc/q)}.`}}],
['marginal cost','Marginal cost from total cost',()=>{const Fc=R(2,10)*10,v=[];let c=R(5,12);for(let i=0;i<6;i++){v.push(c);c+=R(0,5)}const tc=cum(v).map(x=>x+Fc),k=R(1,6);
  return{q:`A firm’s total cost of producing 0 to 6 units is ${tc.join(', ')}. What is the marginal cost of the ${['','first','second','third','fourth','fifth','sixth'][k]} unit?`,a:v[k-1],ex:`MC = TC(${k}) − TC(${k-1}) = ${tc[k]} − ${tc[k-1]} = ${v[k-1]}. Fixed cost does not affect it.`}}],
['marginal cost,average total cost','Marginal and average cost from a cost function',()=>{const Fc=R(2,20)*10,a=R(1,10),b=R(1,4),q=R(2,10),w=R(0,1);
  return{q:`A firm’s total cost is TC = ${Fc} + ${a}<i>Q</i> + ${b===1?'':b}<i>Q</i><sup>2</sup>. What is its ${w?'marginal cost':'average total cost'} at Q = ${q}? (To two decimal places if needed.)`,a:{n:w?a+2*b*q:Fc/q+a+b*q,tol:.01},
  ex:w?`MC = dTC/dQ = ${a} + ${2*b}Q = ${a+2*b*q}.`:`ATC = ${Fc}/Q + ${a} + ${b}Q = ${F(Fc/q)} + ${a} + ${b*q} = ${F(Fc/q+a+b*q)}.`}}],
['average total cost,marginal cost,optimization','Output at minimum average total cost',()=>{const b=R(1,5),q=R(2,12),Fc=b*q*q,c=R(0,10);
  return{q:`A firm’s total cost is TC = ${Fc} + ${c?`${c}<i>Q</i> + `:''}${b===1?'':b}<i>Q</i><sup>2</sup>. At what output is average total cost lowest?`,a:q,
  ex:`ATC = ${Fc}/Q + ${c?c+' + ':''}${b}Q. Setting its derivative −${Fc}/Q<sup>2</sup> + ${b} to zero gives Q<sup>2</sup> = ${q*q}, Q = ${q}. There MC = ${c+2*b*q} equals ATC = ${Fc/q+c+b*q}.`}}]]},

{id:'7.4',t:'Production in the long run',
q:[
['long run','In the long run, are any of a firm’s inputs fixed? Answer yes or no.',{w:NO},'In the long run every input, including the size of the plant, can be changed.'],
['cost minimization','Labor becomes more expensive relative to machinery. Toward which input will cost-minimizing firms substitute: labor or capital?',{w:['capital','machinery','machines','physical capital']},'Firms choose the technology that is cheapest at current input prices, so they use more of the input that became relatively cheaper.']],
g:[
['cost minimization','The cheapest production technology',()=>{for(;;){const w=R(5,20)*10,r=R(5,20)*10,T=[[R(2,10),R(1,4)],[R(4,8),R(4,8)],[R(1,4),R(2,10)]],c=T.map(([l,k])=>l*w+k*r),m=Math.min(...c);if(c.filter(x=>x===m).length>1)continue;
  return{q:`A firm can make a batch of output with any of three technologies: 1 uses ${T[0][0]} workers and ${T[0][1]} machines, 2 uses ${T[1][0]} workers and ${T[1][1]} machines, 3 uses ${T[2][0]} workers and ${T[2][1]} machines. A worker costs $${w} and a machine $${r}. What is the lowest possible cost of a batch, in dollars?`,a:m,
  ex:`Costs: 1 → ${c[0]}, 2 → ${c[1]}, 3 → ${c[2]}. Technology ${c.indexOf(m)+1} is cheapest, at ${m}.`}}}],
['cost minimization','Switching technology when a wage rises',()=>{for(;;){const T=[[R(6,10),R(1,3)],[R(4,6),R(4,6)],[R(1,3),R(7,10)]],r=R(5,15)*10,w1=R(3,8)*10,w2=w1+R(3,15)*10,cost=w=>T.map(([l,k])=>l*w+k*r),c1=cost(w1),c2=cost(w2),i1=c1.indexOf(Math.min(...c1)),i2=c2.indexOf(Math.min(...c2));
  if(i1===i2||c1.filter(x=>x===c1[i1]).length>1||c2.filter(x=>x===c2[i2]).length>1)continue;
  return{q:`Technology 1 uses ${T[0][0]} workers and ${T[0][1]} machine${T[0][1]>1?'s':''}; technology 2 uses ${T[1][0]} and ${T[1][1]}; technology 3 uses ${T[2][0]} and ${T[2][1]}. Machines cost $${r} each. The wage rises from $${w1} to $${w2}. Which technology (1, 2 or 3) is cheapest after the rise?`,a:i2+1,
  ex:`At $${w1}: costs ${c1.join(', ')}, so ${i1+1} was cheapest. At $${w2}: costs ${c2.join(', ')}, so ${i2+1} is cheapest. The firm moves toward a more capital-intensive method.`}}}],
['cost minimization,marginal product','The cost-minimizing input condition',()=>{const w=R(2,10)*5,r=R(2,10)*5,k=R(1,6),mpl=w*k/5,mpk=r*k/5;
  return{q:`At a cost-minimizing input mix, the marginal product per dollar is the same for labor and capital. The wage is $${w}, the rental rate of capital is $${r}, and the marginal product of labor is ${mpl}. What must the marginal product of capital be?`,a:mpk,
  ex:`MP<sub>L</sub>/w = MP<sub>K</sub>/r, so MP<sub>K</sub> = ${mpl} × ${r}/${w} = ${mpk}.`}}]]},

{id:'7.5',t:'Costs in the long run',
q:[
['economies of scale','Over a range of output where long-run average cost falls as output rises, the firm has economies of scale or diseconomies of scale?',{w:['economies of scale','economies','economy of scale']},'Larger plants are cheaper per unit over that range.'],
['economies of scale','Over a range where long-run average cost rises with output, the firm faces what? (Three words.)',{w:['diseconomies of scale','diseconomy of scale','diseconomies']},'Very large organizations can become harder to manage and coordinate.'],
['economies of scale,natural monopoly','If one firm’s minimum efficient scale is larger than the quantity the whole market demands, the industry tends toward what? (Two words.)',{w:['natural monopoly','a natural monopoly','monopoly']},'A single firm can supply the whole market at lower average cost than two could.']],
g:[
['economies of scale','The plant size with the lowest average cost',()=>{for(;;){const qs=[100,200,400,800,1600],ac=[];let a=R(20,30);const lo=R(1,3);for(let i=0;i<5;i++){ac.push(a);a+=i<lo?-R(2,6):R(1,5)}if(Math.min(...ac)<=0)continue;const tc=qs.map((q,i)=>q*ac[i]),b=ac.indexOf(Math.min(...ac));
  return{q:`Plants of different sizes have these long-run total costs: ${qs.map((q,i)=>`${q} units for $${tc[i]}`).join(', ')}. Which output (in units) has the lowest long-run average cost?`,a:qs[b],
  ex:`Average costs: ${ac.join(', ')}. The lowest is ${ac[b]} at ${qs[b]} units. Below that, economies of scale; above it, diseconomies.`}}}],
['economies of scale,market structure','How many efficient firms fit in a market',()=>{const mes=R(2,20)*1000,n=R(1,12);
  return{q:`In an industry, long-run average cost is lowest at an output of ${mes} units a year (minimum efficient scale). At that cost, the market demands ${mes*n} units a year. How many firms of minimum efficient scale can the market support?`,a:n,
  ex:`${mes*n}/${mes} = ${n}. ${n===1?'Only one firm fits: a natural monopoly.':n<=4?'Only a few firms fit, so the industry tends toward oligopoly.':'Many firms fit, so competition is possible.'}`}}],
['returns to scale','Returns to scale',()=>{const k=P([2,3]),x=P([50,80,100,150,200,300]),out=k*(100+x)/100,t=x>100*(k-1)?'increasing':x<100*(k-1)?'decreasing':'constant';
  return{q:`A firm multiplies all its inputs by ${k}, and output rises by ${x}%. Are returns to scale increasing, constant or decreasing?`,a:{w:[t]},ex:`Output is multiplied by ${F(1+x/100)}, which is ${t==='increasing'?'more than':t==='decreasing'?'less than':'equal to'} ${k}, so returns to scale are ${t}.`}}]]});

// ---- Chapter 8 ----
SECS.push(
{id:'8.1',t:'Perfect competition and why it matters',
q:[
['perfect competition','A perfectly competitive firm cannot affect the market price. It is called a price what? (One word.)',{w:['taker','price taker','price-taker']},'Each firm is too small relative to the market to change the price.'],
['perfect competition','What is the shape of the demand curve facing a single perfectly competitive firm? Answer horizontal or downward-sloping.',{w:['horizontal','flat','perfectly elastic','horizontal line']},'It can sell any quantity at the market price, so its demand is perfectly elastic.'],
['perfect competition','In perfect competition, are the products of different firms identical or differentiated?',{w:['identical','homogeneous','homogenous','the same','standardized','undifferentiated']},'Buyers do not care whose wheat they buy.'],
['perfect competition,barriers to entry','Are there significant barriers to entry in a perfectly competitive market? Answer yes or no.',{w:NO},'Free entry and exit is one of the defining assumptions.']],
g:[
['perfect competition,marginal revenue','Revenue for a price taker',()=>{const p=R(2,30),q=R(10,500),w=R(0,1);
  return{q:`A perfectly competitive wheat farmer faces a market price of $${p} a bushel and sells ${q} bushels. What is ${w?'its total revenue':'its marginal revenue from one more bushel'}, in dollars?`,a:w?p*q:p,ex:w?`TR = P × Q = ${p} × ${q} = ${p*q}.`:`A price taker gets the market price for every extra unit: MR = P = ${p}.`}}]]},

{id:'8.2',t:'How perfectly competitive firms make output decisions',
q:[
['shutdown point','In the short run, a competitive firm should shut down when the price falls below its minimum average variable cost or its minimum average total cost? Answer variable or total.',{w:['variable','average variable cost','avc','minimum average variable cost','variable cost']},'Below minimum AVC, producing loses more than the fixed costs it would lose anyway by shutting down.'],
['short-run supply','A competitive firm’s short-run supply curve is the part of which curve that lies above minimum average variable cost? (Two words.)',{w:['marginal cost','mc','the marginal cost curve','marginal cost curve']},'At each price it produces where P = MC, as long as P covers AVC.']],
g:[
['profit maximization,marginal cost','Profit-maximizing output from a cost table',()=>{for(;;){const Fc=R(2,8)*10,a=R(2,10),b=R(1,3),tc=[...Array(9)].map((_,q)=>Fc+a*q+b*q*q),p=R(a+3,a+15);const pr=tc.map((c,q)=>p*q-c),m=Math.max(...pr);if(pr.filter(x=>x===m).length>1)continue;const q=pr.indexOf(m);
  return{q:`A perfectly competitive firm sells at $${p}. Its total cost of producing 0 to 8 units is ${tc.join(', ')}. What output maximizes its profit?`,a:q,
  ex:q?`Marginal costs: ${tc.slice(1).map((c,i)=>c-tc[i]).join(', ')}. Produce while MC ≤ P = ${p}: that is ${q} units, with profit ${p*q} − ${tc[q]} = ${N(m)}${m<0?`, a smaller loss than the fixed cost ${Fc} lost by shutting down`:''}.`:`Producing any amount loses more than the fixed cost of ${Fc}, so the best choice is to produce 0 (profit −${Fc}).`}}}],
['profit maximization,optimization','Output and profit with a smooth cost function',()=>{const b=R(1,4),q=R(3,15),p=2*b*q,Fc=R(1,10)*10,w=R(0,1);
  return{q:`A competitive firm’s total cost is TC = ${Fc} + ${b===1?'':b}<i>Q</i><sup>2</sup>, and the market price is $${p}. What is its ${w?'profit at the best output':'profit-maximizing output'}? ${w?'(Negative for a loss.)':''}`,a:w?p*q-Fc-b*q*q:q,
  ex:`Set P = MC: ${p} = ${2*b}Q gives Q = ${q}. Profit = ${p} × ${q} − ${Fc} − ${b*q*q} = ${N(p*q-Fc-b*q*q)}.`}}],
['shutdown point,average variable cost','Shutdown price from a cost table',()=>{for(;;){const v=[];let c=R(10,20);const d=[];for(let i=0;i<5;i++){d.push(c);c+=i<1?-R(1,4):R(1,6)}if(Math.min(...d)<=0)continue;const vc=cum(d).slice(1),avc=vc.map((x,i)=>x/(i+1)),m=Math.min(...avc);
  return{q:`A firm’s variable costs of producing 1 to 5 units are ${vc.join(', ')}. Below what price should it shut down in the short run? (The minimum of average variable cost; to two decimal places if needed.)`,a:{n:m,tol:.01},
  ex:`AVC = ${avc.map(F).join(', ')}. The minimum is ${F(m)}; below that price the firm cannot cover its variable costs.`}}}],
['break-even point,average total cost','Break-even price from a cost table',()=>{for(;;){const Fc=R(2,6)*10,d=[];let c=R(10,20);for(let i=0;i<5;i++){d.push(c);c+=i<1?-R(1,4):R(2,7)}if(Math.min(...d)<=0)continue;const tc=cum(d).slice(1).map(x=>x+Fc),atc=tc.map((x,i)=>x/(i+1)),m=Math.min(...atc);
  return{q:`A firm’s total costs of producing 1 to 5 units are ${tc.join(', ')}. At what price would it just break even (zero economic profit) at its best output? (To two decimal places if needed.)`,a:{n:m,tol:.01},
  ex:`ATC = ${atc.map(F).join(', ')}. Break-even is at the minimum ATC, ${F(m)}.`}}}]]},

{id:'8.3',t:'Entry and exit decisions in the long run',
q:[
['long-run equilibrium,perfect competition','With free entry in perfect competition, what is long-run economic profit? Give a number.',{n:0},'Positive profit attracts entry and losses cause exit until profit is zero. Zero economic profit still means normal returns, since economic cost includes the opportunity cost of owners’ capital and time.','mkt-125tm5d'],
['entry and exit','Firms in a competitive industry are earning positive economic profits. In the long run, will firms enter or exit?',{w:['enter','entry','firms enter','they enter']},'Profits attract new firms, which shifts market supply right and lowers the price.'],
['entry and exit','Entry of new firms shifts the market supply curve left or right?',{w:['right','to the right','rightward','shifts right']},'More firms supply more at every price.']],
g:[
['long-run equilibrium,average total cost','Long-run competitive price',()=>{const b=R(1,4),q=R(2,10),Fc=b*q*q;
  return{q:`Every firm in a competitive industry has total cost TC = ${Fc} + ${b===1?'':b}<i>Q</i><sup>2</sup>, and entry is free. What is the long-run equilibrium price?`,a:2*b*q,
  ex:`In the long run the price falls to minimum ATC. ATC = ${Fc}/Q + ${b}Q is lowest at Q = √(${Fc}/${b}) = ${q}, where ATC = ${Fc/q} + ${b*q} = ${2*b*q}.`}}],
['long-run equilibrium,entry and exit','Number of firms in the long run',()=>{const p=R(5,20),q=R(5,20),n=R(5,40),b=R(1,4),a=n*q+b*p;
  return{q:`In long-run equilibrium each competitive firm produces ${q} units at the minimum average cost of $${p}. Market demand is Q = ${a} − ${b}P. How many firms are in the industry?`,a:n,ex:`At P = ${p}, the market buys ${a} − ${b*p} = ${n*q} units, so there are ${n*q}/${q} = ${n} firms.`}}]]},

{id:'8.4',t:'Efficiency in perfectly competitive markets',
q:[
['marginal analysis,optimization','A firm’s marginal revenue is $12 and its marginal cost is $9 at its current output. Should it raise its output? Answer yes or no.',{w:YES},'As long as an extra unit adds more to revenue than to cost, profit rises. Profit is largest where MR = MC: a derivative set to zero.','mkt-1r3whag'],
['allocative efficiency','In long-run competitive equilibrium P = MC. This makes the outcome efficient in which sense? Answer allocative or productive.',{w:['allocative','allocatively efficient','allocative efficiency','allocatively']},'The value buyers put on the last unit equals the cost of making it.'],
['productive efficiency','In long-run competitive equilibrium firms produce at the minimum of average cost. Which kind of efficiency is that? Answer allocative or productive.',{w:['productive','productively efficient','productive efficiency','productively']},'Goods are made at the lowest possible average cost.']],
g:[
['social surplus,allocative efficiency','Total surplus in a competitive market',()=>{const b=R(1,4),d=R(1,4),q=R(2,12)*2,c=R(1,10),p=c+d*q,a=p+b*q;
  return{q:`A competitive market has inverse demand P = ${a} − ${b}Q and inverse supply P = ${c} + ${d}Q. What is total (social) surplus at the equilibrium?`,a:(a-c)*q/2,
  ex:`Equilibrium Q = ${q}, P = ${p}. Total surplus is the triangle between demand and supply: ½ × ${q} × (${a} − ${c}) = ${(a-c)*q/2}.`}}],
['deadweight loss,allocative efficiency','Surplus lost when output is too low',()=>{const b=R(1,4),d=R(1,4),q=R(3,12)*2,c=R(1,10),p=c+d*q,a=p+b*q,k=R(1,q/2)*2,g=(b+d)*k;
  return{q:`Inverse demand is P = ${a} − ${b}Q and inverse supply (marginal cost) is P = ${c} + ${d}Q. If output is held at ${q-k} instead of the efficient level, how much total surplus is lost?`,a:g*k/2,
  ex:`The efficient output is ${q}. At ${q-k}, value to buyers is ${a-b*(q-k)} and marginal cost is ${c+d*(q-k)}: a gap of ${g}. Lost surplus = ½ × ${k} × ${g} = ${g*k/2}.`}}]]});

// ---- Chapter 9 ----
SECS.push(
{id:'9.1',t:'How monopolies form: barriers to entry',
q:[
['barriers to entry,natural monopoly','When economies of scale are so large that one firm can supply the whole market at lower average cost than two or more firms, the result is called what? (Two words.)',{w:['natural monopoly','a natural monopoly']},'Water pipes and electricity grids are the usual examples.'],
['barriers to entry,intellectual property','A government grant of the exclusive right to make and sell an invention for a limited period is called what? (One word.)',{w:['patent','a patent','patents']},'Patents are one legal barrier to entry; copyrights and trademarks are others.'],
['barriers to entry,intellectual property','How many years from the filing date does a standard US patent last?',{n:20},'Twenty years: long enough to reward invention, then the knowledge becomes free to use.'],
['barriers to entry,predatory pricing','Setting prices below cost to drive rivals out of a market, intending to raise them later, is called what? (Two words.)',{w:['predatory pricing','predation','predatory prices']},'It is a deterrence barrier: the threat makes entry look unprofitable.']],
g:[
['natural monopoly,average total cost','Why one firm is cheaper than two',()=>{const Fc=R(2,20)*1e5,c=R(1,10),q=R(2,10)*1e5,n=R(2,3);
  return{q:`Supplying water to a town costs $${Fc} a year for the pipe network plus $${c} per thousand litres. The town uses ${q} thousand litres a year. If instead ${n} firms each built their own network and split the market equally, by how much would the average cost per thousand litres rise? (To two decimal places if needed.)`,a:{n:(n-1)*Fc/q,tol:.01},
  ex:`One firm: ${c} + ${Fc}/${q} = ${F(c+Fc/q)}. Each of ${n} firms: ${c} + ${Fc}/${q/n} = ${F(c+n*Fc/q)}. The rise is ${F((n-1)*Fc/q)}: duplicating the fixed cost is wasteful.`}}]]},

{id:'9.2',t:'How a profit-maximizing monopoly chooses output and price',
q:[
['monopoly,marginal revenue','Demand is P = 20 − Q. A monopolist selling 6 units charges $14. What is the marginal revenue of the sixth unit (revenue from 6 units minus revenue from 5)?',{n:9},'Revenue at 6 is 6 × 14 = 84; at 5 it is 5 × 15 = 75. MR = 9, below the price of 14, because selling more means lowering the price on the earlier units too.','mkt-15rq4x9'],
['monopoly,elasticity,marginal revenue','Where demand is inelastic, is a monopolist’s marginal revenue positive or negative?',{w:['negative','negative mr','below zero','less than zero']},'MR = P(1 − 1/ε), which is negative when ε < 1: cutting output would raise revenue and lower cost. So a profit-maximizing monopolist always produces on the elastic part of demand.'],
['monopoly,marginal revenue','For a straight-line demand curve P = a − bQ, marginal revenue has the same intercept and a slope how many times as steep?',{n:2},'TR = aQ − bQ<sup>2</sup>, so MR = a − 2bQ.']],
g:[
['monopoly,optimization,marginal analysis','Monopoly output',()=>{let c=R(2,8),q=R(3,12);return{q:`Demand is P = ${c+2*q} − Q and marginal cost is constant at ${c}. What quantity does a monopolist choose?`,a:q,ex:`MR = ${c+2*q} − 2Q = ${c} gives Q = ${q}. Competition would give ${2*q}.`}}],
['monopoly,optimization','Monopoly price',()=>{const b=R(1,4),c=R(2,20),q=R(2,15),a=c+2*b*q;
  return{q:`A monopolist faces demand P = ${a} − ${b===1?'':b}Q and has constant marginal cost ${c}. What price does it charge?`,a:a-b*q,ex:`MR = ${a} − ${2*b}Q = ${c} gives Q = ${q}. The price comes from the demand curve: P = ${a} − ${b*q} = ${a-b*q}.`}}],
['monopoly,economic profit','Monopoly profit',()=>{const b=R(1,3),c=R(2,10),q=R(3,15),a=c+2*b*q,p=a-b*q,Fc=R(0,Math.floor((p-c)*q/10))*10;
  return{q:`Demand is P = ${a} − ${b===1?'':b}Q. The monopolist’s cost is TC = ${Fc?Fc+' + ':''}${c}Q. What is its maximum profit?`,a:(p-c)*q-Fc,
  ex:`MR = MC: ${a} − ${2*b}Q = ${c}, Q = ${q}, P = ${p}. Profit = (${p} − ${c}) × ${q}${Fc?` − ${Fc}`:''} = ${(p-c)*q-Fc}.`}}],
['monopoly,deadweight loss','Deadweight loss of monopoly',()=>{const b=R(1,3),c=R(2,10),q=R(2,12),a=c+2*b*q;
  return{q:`Demand is P = ${a} − ${b===1?'':b}Q and marginal cost is constant at ${c}. What is the deadweight loss of a single-price monopoly compared with competition?`,a:b*q*q/2,
  ex:`Monopoly: Q = ${q}, P = ${a-b*q}. Competition: P = MC = ${c}, Q = ${2*q}. DWL = ½ × (${a-b*q} − ${c}) × (${2*q} − ${q}) = ${b*q*q/2}.`}}]]});

// ---- Chapter 10 ----
SECS.push(
{id:'10.1',t:'Monopolistic competition',
q:[
['monopolistic competition','Monopolistic competition has many firms, free entry, and products that are identical or differentiated?',{w:['differentiated','differentiated products','different']},'Each restaurant or clothing brand is a little different, which gives it a downward-sloping demand curve.'],
['monopolistic competition,long-run equilibrium','In long-run equilibrium, a monopolistically competitive firm’s price equals which of its costs? (Three words.)',{w:['average total cost','atc','average cost','its average total cost']},'Entry continues until profit is zero, so price equals average total cost, where the demand curve touches the ATC curve.'],
['monopolistic competition','Because it produces less than the output at which its average cost is lowest, a monopolistically competitive firm in the long run is said to have excess what? (One word.)',{w:['capacity','excess capacity']},'Demand slopes down, so the tangency with ATC is to the left of ATC’s minimum.']],
g:[
['monopolistic competition,optimization','Price for a differentiated product',()=>{const b=P([.5,1,2]),c=R(2,10),q=R(4,20)*2,a=c+2*b*q;
  return{q:`A pizza restaurant with a distinctive menu faces demand P = ${a} − ${b}Q (Q pizzas a night) and has constant marginal cost $${c}. What price maximizes its profit?`,a:a-b*q,ex:`MR = ${a} − ${2*b}Q = ${c} gives Q = ${q}. P = ${a} − ${b*q} = ${a-b*q}, above marginal cost.`}}],
['monopolistic competition,marginal analysis','Is the advertising worth it?',()=>{const m=R(2,10),s=R(50,500),A=R(100,3000);
  return{q:`A bakery earns $${m} above marginal cost on each extra loaf it sells. An advertising campaign costing $${A} would raise sales by ${s} loaves at the same price. By how much would the campaign change its profit? (Negative if it lowers profit.)`,a:m*s-A,
  ex:`Extra margin ${m} × ${s} = ${m*s}, minus ${A}: ${N(m*s-A)}. ${m*s>A?'Worth doing.':m*s<A?'Not worth it.':'It just breaks even.'}`}}]]},

{id:'10.2',t:'Oligopoly',
q:[
['oligopoly,collusion','A group of firms that formally agrees to restrict output and raise prices is called what? (One word.)',{w:['cartel','a cartel']},'OPEC is the best-known example.'],
['prisoners dilemma,game theory','In a prisoner’s dilemma, does each player have a dominant strategy? Answer yes or no.',{w:YES},'Each does better by not cooperating whatever the other does, yet both would gain if both cooperated.'],
['oligopoly','The kinked demand curve model explains why prices in oligopoly tend to be what? (One word.)',{w:['sticky','rigid','stable','stuck','inflexible']},'Rivals match price cuts but not price rises, so neither move pays.']],
g:[
['prisoners dilemma,game theory,oligopoly','Payoff in a duopoly game',()=>{const lh=R(4,9),hl=lh+R(1,5),ll=R(1,lh-1),s=R(0,ll-1);
  return{q:`Two firms each choose low output (L) or high output (H). Profits, in millions, are: both L: ${lh} each; both H: ${ll} each; one H and one L: ${hl} for the H firm and ${s} for the L firm. Each firm chooses on its own, without an enforceable agreement. What profit does each firm earn in the Nash equilibrium?`,a:ll,
  ex:`Whatever the rival does, H pays more (${hl} > ${lh}, and ${ll} > ${s}). So both choose H and get ${ll} each, though both L would give ${lh} each.`}}],
['collusion,monopoly','A cartel’s output quota',()=>{const b=R(1,3),c=R(2,10),q=R(2,10)*2,a=c+2*b*q,p=a-b*q;
  return{q:`Two firms with constant marginal cost ${c} form a cartel to act as a monopolist facing demand P = ${a} − ${b===1?'':b}Q, and split output equally. What profit does each firm earn, if both keep to the quota?`,a:(p-c)*q/2,
  ex:`Joint monopoly: MR = ${a} − ${2*b}Q = ${c}, Q = ${q}, P = ${p}. Each produces ${q/2} and earns (${p} − ${c}) × ${q/2} = ${(p-c)*q/2}. Each could gain by secretly producing more, which is why cartels are unstable.`}}]]});

// ---- Chapter 11 ----
SECS.push(
{id:'11.1',t:'Corporate mergers',
q:[
['mergers,antitrust','A merger between two firms that sell the same product in the same market is called what kind of merger? Answer horizontal or vertical.',{w:['horizontal','horizontal merger','a horizontal merger']},'Horizontal mergers reduce the number of competitors directly.'],
['mergers,antitrust','A merger between a firm and one of its suppliers is called what kind of merger? Answer horizontal or vertical.',{w:['vertical','vertical merger','a vertical merger']},'It joins different stages of the same supply chain.'],
['antitrust','Which 1890 US law forbids monopolization and agreements in restraint of trade? (Two words.)',{w:['sherman act','the sherman act','sherman antitrust act','the sherman antitrust act']},'The Sherman Act was followed in 1914 by the Clayton Act and the Federal Trade Commission Act.']],
g:[
['market concentration','Four-firm concentration ratio',()=>{let s;do{s=[...Array(6)].map(()=>R(3,25))}while(s.reduce((a,b)=>a+b)>100);s.sort((a,b)=>b-a);const rest=100-s.reduce((a,b)=>a+b);
  return{q:`The six largest firms in an industry have market shares of ${s.join(', ')} percent; ${rest} percent is shared by many tiny firms. What is the four-firm concentration ratio, in percent?`,a:s[0]+s[1]+s[2]+s[3],ex:`Add the four largest shares: ${s.slice(0,4).join(' + ')} = ${s[0]+s[1]+s[2]+s[3]}.`}}],
['market concentration,hhi','Herfindahl–Hirschman Index',()=>{const n=R(3,5);let s;do{s=[...Array(n-1)].map(()=>R(5,40));}while(s.reduce((a,b)=>a+b)>=95);s.push(100-s.reduce((a,b)=>a+b));
  return{q:`An industry has ${n} firms with market shares of ${s.join(', ')} percent. What is its Herfindahl–Hirschman Index?`,a:s.reduce((a,x)=>a+x*x,0),ex:`Square each share and add: ${s.map(x=>x+'²').join(' + ')} = ${s.reduce((a,x)=>a+x*x,0)}.`}}],
['market concentration,hhi,mergers','Change in the HHI from a merger',()=>{const a=R(5,30),b=R(5,30);
  return{q:`Two firms with market shares of ${a}% and ${b}% propose to merge, and nothing else in the market changes. By how much would the Herfindahl–Hirschman Index rise?`,a:2*a*b,ex:`(${a} + ${b})² − ${a}² − ${b}² = 2 × ${a} × ${b} = ${2*a*b}.`}}]]},

{id:'11.2',t:'Regulating anticompetitive behavior',
q:[
['anticompetitive practices','A manufacturer requires retailers not to sell its product below a set price. What is this practice called? (Three or four words: minimum resale price ___.)',{w:['resale price maintenance','minimum resale price maintenance','price maintenance','maintenance']},'It stops retailers competing on price for that brand.'],
['anticompetitive practices','A supplier insists that a retailer sell only its products and none from competitors. What is this called? (Two words.)',{w:['exclusive dealing','exclusive dealing agreement','exclusive dealings']},'It can shut rivals out of shops.'],
['anticompetitive practices','A firm will sell you its printer only if you also buy its paper. What is this called? Answer tying or bundling.',{w:['tying','tying sale','tying sales','a tying sale','tie-in','tie in sale']},'In a tying sale, buying one product requires buying another. Bundling offers products together, often at a discount.'],
['anticompetitive practices,predatory pricing','Antitrust authorities sometimes accuse a large firm of cutting its prices below cost to drive a new rival out, then raising them. What is the accusation called? (Two words.)',{w:['predatory pricing','predation']},'It is hard to prove, since low prices are also what competition looks like.']],
g:[
['bundling,anticompetitive practices','Revenue from bundling',()=>{for(;;){const a1=R(4,12)*10,a2=R(4,12)*10,b1=R(4,12)*10,b2=R(4,12)*10;if((a1-b1)*(a2-b2)>=0)continue;
  const sep=[a1,b1].map(p=>p*[a1,b1].filter(v=>v>=p).length),sep2=[a2,b2].map(p=>p*[a2,b2].filter(v=>v>=p).length),S=Math.max(...sep)+Math.max(...sep2),bu=[a1+a2,b1+b2],B=Math.max(...bu.map(p=>p*bu.filter(v=>v>=p).length));
  return{q:`A software firm sells a word processor and a spreadsheet. Ana values them at $${a1} and $${a2}; Ben values them at $${b1} and $${b2}. Marginal cost is zero. How much more revenue does the firm earn by selling only the bundle at its best single price than by pricing each product separately at its best price? (Negative if bundling earns less.)`,a:B-S,
  ex:`Separately, the best word-processor revenue is ${Math.max(...sep)} and the best spreadsheet revenue ${Math.max(...sep2)}, total ${S}. Bundle values are ${bu[0]} and ${bu[1]}; the best bundle price earns ${B}. The difference is ${N(B-S)}.`}}}]]},

{id:'11.3',t:'Regulating natural monopolies',
q:[
['regulation','Under cost-plus regulation, a regulated firm is allowed a price that covers its costs plus a normal profit. What does this weaken the firm’s incentive to do? Answer cut costs or raise prices.',{w:['cut costs','reduce costs','cut cost','lower costs','cutting costs','reducing costs']},'If any cost can be passed on, there is little reward for being efficient.'],
['regulation','A regulator sets a maximum price for several years ahead, and the firm keeps any profit from cutting costs. What is this kind of regulation called? (Two words.)',{w:['price cap','price cap regulation','price-cap','price-cap regulation','price caps']},'Price caps keep the incentive to cut costs that cost-plus regulation removes.']],
g:[
['natural monopoly,monopoly','An unregulated natural monopoly',()=>{const b=R(1,3),c=R(1,6),q=R(4,20),a=c+2*b*q,Fc=R(1,Math.floor(b*q*q/10))*10;
  return{q:`A natural monopoly has TC = ${Fc} + ${c}Q and faces demand P = ${a} − ${b===1?'':b}Q. What price does it charge if unregulated?`,a:a-b*q,ex:`MR = ${a} − ${2*b}Q = ${c} gives Q = ${q}, P = ${a-b*q}.`}}],
['natural monopoly,regulation','Marginal-cost pricing and its loss',()=>{const b=R(1,3),c=R(1,6),q=R(4,20),a=c+2*b*q,Fc=R(1,30)*100;
  return{q:`A natural monopoly has TC = ${Fc} + ${c}Q and faces demand P = ${a} − ${b===1?'':b}Q. A regulator forces price down to marginal cost. What is the firm’s profit then? (Negative for a loss.)`,a:-Fc,
  ex:`At P = MC = ${c}, it sells ${2*q} units, and revenue just covers variable cost, so profit = −${Fc}, the fixed cost. A subsidy would be needed to keep it in business.`}}],
['natural monopoly,regulation,average total cost','Average-cost pricing',()=>{const b=R(1,3),c=R(1,6),q=R(5,20),k=R(1,q-1),a=c+b*q+k*b,Fc=q*k*b;
  return{q:`A natural monopoly has TC = ${Fc} + ${c}Q and faces demand P = ${a} − ${b===1?'':b}Q. A regulator requires price to equal average cost, at the larger quantity where that is possible. What quantity is sold?`,a:q,
  ex:`Set ${a} − ${b}Q = ${Fc}/Q + ${c}: ${b}Q² − ${a-c}Q + ${Fc} = 0, whose larger root is Q = ${q} (price ${a-b*q}, which equals ATC = ${Fc/q} + ${c}).`}}]]},

{id:'11.4',t:'The great deregulation experiment',
q:[
['deregulation','In what year did the US Congress pass the Airline Deregulation Act?',{n:1978},'It phased out federal control of fares and routes.'],
['deregulation,regulation','The tendency of regulators to end up serving the interests of the industry they regulate rather than the public is called regulatory what? (One word.)',{w:['capture','regulatory capture']},'Capture was one argument for the deregulation of the 1970s and 1980s.'],
['deregulation','After airline deregulation, did inflation-adjusted airfares on average rise or fall?',{w:['fall','fell','falls','decrease','decreased','lower','down','went down']},'Competition, new entrants and hub networks lowered average real fares.'],
['deregulation','The Motor Carrier Act of 1980 deregulated which industry? (One word.)',{w:['trucking','truck','trucks','road freight','haulage']},'Trucking rates and routes had been set by the Interstate Commerce Commission.']],
g:[
['deregulation','Change in a real price',()=>{const f1=R(150,400),c1=R(30,80),c2=c1*P([2,3,4]),f2=R(150,500);const r1=f1/c1*100,r2=f2/c2*100,ch=(r2-r1)/r1*100;
  return{q:`A route’s fare was $${f1} when the price index was ${c1}, and $${f2} when the index was ${c2}. By what percent did the real (inflation-adjusted) fare change? (Negative for a fall, to one decimal place.)`,a:{n:ch,tol:.06},
  ex:`Real fares in index-100 dollars: ${F(r1)} and ${F(r2)}. Change: (${F(r2)} − ${F(r1)})/${F(r1)} = ${N((+ch.toFixed(1)))}%.`}}]]});

// ---- Final exam: problems that appear in no quiz ----
const FIN={q:[
['sunk cost,marginal analysis','A studio has spent $40 million on a film. Releasing it would cost $10 million more in marketing and is expected to bring in $25 million. Should the studio release it? Answer yes or no.',{w:YES},'The $40 million is sunk. Releasing gains 25 − 10 = $15 million compared with not releasing.'],
['economic profit,implicit cost','A shop has accounting profit of $50,000. Its owner could earn $45,000 working elsewhere, and the owner’s savings in the business could earn $8,000 a year. What is its economic profit, in dollars?',{n:-3000},'50,000 − 45,000 − 8,000 = −3,000: an accounting profit but an economic loss.'],
['monopoly,marginal revenue','A monopolist’s marginal revenue is $8 and its marginal cost is $11 at its current output. To raise profit should it produce more or less?',{w:['less','produce less','fewer']},'The last unit costs more than it brings in, so cutting output raises profit.'],
['perfect competition,shutdown point','A competitive firm’s price is $10. At its best output its average total cost is $12 and its average variable cost is $9. Should it produce in the short run or shut down? Answer produce or shut down.',{w:['produce','keep producing','stay open','continue','operate']},'Price covers AVC, so producing contributes to fixed costs and loses less than shutting down.'],
['allocative efficiency,monopoly','Is a single-price monopoly allocatively efficient? Answer yes or no.',{w:NO},'It charges a price above marginal cost, so some units worth more to buyers than they cost are not produced.'],
['prisoners dilemma,collusion','Cartel members each have an incentive to produce more than their quota. In game-theory terms, a cartel is an example of which game? (Two words: the ___ dilemma.)',{w:['prisoners dilemma','prisoner s dilemma','the prisoners dilemma','the prisoner s dilemma','prisoners','prisoner s']},'Cheating is each firm’s dominant strategy, yet all do worse when all cheat.'],
['mergers,market concentration','A merger joins a car maker with the steel firm that supplies it. Does this merger raise the HHI of the car market directly? Answer yes or no.',{w:NO},'It is a vertical merger: the number and shares of car makers do not change.'],
['returns to scale,economies of scale','Doubling every input exactly doubles output and input prices do not change. Does long-run average cost rise, fall or stay the same as the firm grows?',{w:['stay the same','same','constant','unchanged','stays the same','flat']},'Constant returns to scale with fixed input prices mean constant long-run average cost.'],
['long run,cost minimization','A firm can change its plant size only in the long run or in the short run as well?',{w:['long run','only in the long run','the long run','long']},'The short run is defined as the period in which some input, usually plant and equipment, is fixed.']],
g:[
['consumer choice,lagrange multipliers,optimization','Best bundle with Cobb–Douglas utility',()=>{const a=R(1,3),b=R(1,3),px=P([1,2,4]),py=P([1,2,5]),k=R(1,6),M=(a+b)*px*py*k;
  return{q:`Maximize U = <i>x</i>${a>1?`<sup>${a}</sup>`:''}<i>y</i>${b>1?`<sup>${b}</sup>`:''} subject to ${px===1?'':px}<i>x</i> + ${py===1?'':py}<i>y</i> = ${M}. Give the optimal <i>x</i> and <i>y</i>, separated by a comma.`,a:{l:[a*py*k,b*px*k]},
  ex:`The Lagrange conditions give ${a===1?'':a}y/(${b===1?'':b}x) = ${px}/${py}, so ${px}x/${a} = ${py}y/${b}: spending is split ${a}:${b}. x = ${a}/${a+b} × ${M}/${px} = ${a*py*k}, y = ${b}/${a+b} × ${M}/${py} = ${b*px*k}.`}}],
['mrs,consumer choice','Is this bundle the best?',()=>{const px=R(1,5),py=R(1,5),x=R(1,10),y=R(1,10),m=y/x,r=px/py;
  return{q:`For U = <i>xy</i> with prices <i>p<sub>x</sub></i> = ${px} and <i>p<sub>y</sub></i> = ${py}, a consumer is at the bundle (${x}, ${y}) on the budget line. To raise utility, should the consumer buy more x or more y? Answer x, y or neither.`,a:{w:m>r?['x','more x']:m<r?['y','more y']:['neither','none','stay']},
  ex:`MRS = y/x = ${F(m)}, price ratio p<sub>x</sub>/p<sub>y</sub> = ${F(r)}. ${m>r?'The consumer values x more than its relative price, so buy more x.':m<r?'x is worth less than its relative price, so buy more y.':'They are equal: the bundle is already best.'}`}}],
['marginal product,average product','Average product from marginal products',()=>{const mp=[...Array(5)].map(()=>R(3,15)),L=R(2,5),tp=mp.slice(0,L).reduce((a,b)=>a+b);
  return{q:`The marginal products of the first five workers in a workshop are ${mp.join(', ')}. What is the average product of labor when ${L} workers are employed? (To two decimal places if needed.)`,a:{n:tp/L,tol:.01},ex:`Total product with ${L} workers is ${mp.slice(0,L).join(' + ')} = ${tp}, so AP = ${tp}/${L} = ${F(tp/L)}.`}}],
['marginal cost,average total cost,fixed cost','Average variable cost from a cost function',()=>{const Fc=R(2,20)*10,a=R(1,10),b=R(1,4),q=R(2,10);
  return{q:`Total cost is TC = ${Fc} + ${a}<i>Q</i> + ${b===1?'':b}<i>Q</i><sup>2</sup>. Give the average variable cost and the marginal cost at Q = ${q}, separated by a comma.`,a:{l:[a+b*q,a+2*b*q]},
  ex:`AVC = VC/Q = ${a} + ${b}Q = ${a+b*q}. MC = ${a} + ${2*b}Q = ${a+2*b*q}.`}}],
['profit maximization,shutdown point','Competitive output from a cubic cost',()=>{const qq=[[8,0],[10,0],[20,4],[35,5],[56,6],[83,7]];const [pp,QQ]=P(qq);
  return{q:`A competitive firm has variable cost VC = <i>Q</i><sup>3</sup> − 6<i>Q</i><sup>2</sup> + 20<i>Q</i>, so MC = 3<i>Q</i><sup>2</sup> − 12<i>Q</i> + 20 and AVC = <i>Q</i><sup>2</sup> − 6<i>Q</i> + 20. How many units does it produce at a price of $${pp}? (0 if it shuts down.)`,a:QQ,
  ex:QQ?`P = MC: 3Q² − 12Q + 20 = ${pp} on the rising part of MC gives Q = ${QQ}. AVC there is ${QQ*QQ-6*QQ+20} ≤ ${pp}, so it produces.`:`Minimum AVC is 11 (at Q = 3). At $${pp} the firm cannot cover variable cost, so it shuts down.`}}],
['long-run equilibrium,entry and exit','Firms that exit after a fall in demand',()=>{const p=R(5,20),q=R(5,20),n=R(10,40),b=R(1,4),a=n*q+b*p,k=R(1,n-5)*q;
  return{q:`In long-run equilibrium each competitive firm produces ${q} units at minimum average cost $${p}, and market demand is Q = ${a} − ${b}P. Demand then falls by ${k} units at every price, and costs are unchanged. How many firms leave the industry in the long run?`,a:k/q,
  ex:`The long-run price stays at ${p}. Quantity falls from ${n*q} to ${n*q-k}, so the number of firms falls from ${n} to ${n-k/q}: ${k/q} leave.`}}],
['monopoly,deadweight loss,social surplus','Consumer surplus under monopoly',()=>{const b=R(1,3),c=R(2,10),q=R(2,12),a=c+2*b*q,p=a-b*q;
  return{q:`Demand is P = ${a} − ${b===1?'':b}Q and marginal cost is constant at ${c}. What is consumer surplus under a profit-maximizing single-price monopoly?`,a:b*q*q/2,
  ex:`Monopoly Q = ${q}, P = ${p}. Consumer surplus = ½ × ${q} × (${a} − ${p}) = ${b*q*q/2}. Under competition it would be ${2*b*q*q}.`}}],
['monopoly,elasticity','A monopolist’s markup from elasticity',()=>{const e=P([1.25,1.5,2,2.5,3,4,5]),c=P([4,6,10,12,20,30]),p=c*e/(e-1);
  return{q:`A monopolist with constant marginal cost $${c} faces a constant price elasticity of demand of ${e}. Using MR = P(1 − 1/ε), what price does it set? (To two decimal places if needed.)`,a:{n:p,tol:.01},ex:`MR = MC gives P(1 − 1/${e}) = ${c}, so P = ${c}/(1 − ${F(1/e)}) = ${F(p)}. The less elastic the demand, the higher the markup.`}}],
['game theory,oligopoly','Nash equilibrium of a pricing game',()=>{for(;;){const v=[...Array(8)].map(()=>R(1,9));const[aHH,bHH,aHL,bHL,aLH,bLH,aLL,bLL]=v;const ne=[];
  const A=[[aHH,aHL],[aLH,aLL]],B=[[bHH,bHL],[bLH,bLL]];for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(A[i][j]>=A[1-i][j]&&B[i][j]>=B[i][1-j])ne.push([i,j]);if(ne.length!==1)continue;{const[i,j]=ne[0];if(A[i][j]===A[1-i][j]||B[i][j]===B[i][1-j])continue}const[i,j]=ne[0],nm=['high','low'];
  return{q:`Firms A and B each set a high or a low price. Profits (A’s, B’s): both high (${aHH}, ${bHH}); A high, B low (${aHL}, ${bHL}); A low, B high (${aLH}, ${bLH}); both low (${aLL}, ${bLL}). There is exactly one Nash equilibrium. What is firm A’s profit in it?`,a:A[i][j],
  ex:`At A ${nm[i]}, B ${nm[j]}: A gets ${A[i][j]} against ${A[1-i][j]} by switching, and B gets ${B[i][j]} against ${B[i][1-j]} by switching, so neither wants to move. A’s profit is ${A[i][j]}.`}}}],
['market concentration,hhi,mergers','HHI after a merger',()=>{let s;do{s=[...Array(4)].map(()=>R(5,35))}while(s.reduce((a,b)=>a+b)>95);s.push(100-s.reduce((a,b)=>a+b));const h=s.reduce((a,x)=>a+x*x,0)+2*s[0]*s[1];
  return{q:`Five firms have market shares of ${s.join(', ')} percent. The first two merge. What is the HHI after the merger?`,a:h,ex:`Shares become ${s[0]+s[1]}, ${s.slice(2).join(', ')}. HHI = ${s[0]+s[1]}² + ${s.slice(2).map(x=>x+'²').join(' + ')} = ${h}.`}}],
['natural monopoly,regulation','Subsidy needed under marginal-cost pricing',()=>{const b=R(1,3),c=R(1,6),Fc=R(5,50)*100,n=R(2,5);
  return{q:`A city’s gas network costs $${Fc} a year in fixed costs plus $${c} per unit delivered. To get the efficient quantity, the regulator sets the price at $${c} per unit. To keep the firm from losing money, how large an annual subsidy is needed, in dollars?`,a:Fc,ex:`At P = MC the firm covers only its variable costs, so it loses exactly its fixed cost of ${Fc}, which the subsidy must cover.`}}],
['bundling,anticompetitive practices','Separate prices versus a bundle',()=>{const a1=R(5,9)*10,b1=a1-R(2,4)*10,b2=R(5,9)*10,a2=b2-R(2,4)*10;const bu=[a1+a2,b1+b2],B=Math.max(...bu.map(p=>p*bu.filter(v=>v>=p).length));
  return{q:`Two customers value a streaming service and a music service as follows: customer 1, $${a1} and $${a2}; customer 2, $${b1} and $${b2}. Marginal cost is zero, and the firm sells only a bundle of both. What is the most revenue it can earn from the two customers?`,a:B,
  ex:bu[0]===bu[1]?`Both value the bundle at ${bu[0]}, so a price of ${bu[0]} sells to both: ${B}.`:`Bundle values: ${bu[0]} and ${bu[1]}. Price ${Math.min(...bu)} sells to both (${2*Math.min(...bu)}); price ${Math.max(...bu)} sells to one (${Math.max(...bu)}). The best is ${B}.`}}],
['monopolistic competition,long-run equilibrium','Long-run tangency',()=>{const b=R(1,3),q=R(3,12),Fc=b*q*q,c=R(1,8),a=c+2*b*q;
  return{q:`In long-run equilibrium a monopolistically competitive firm has TC = ${Fc} + ${c}Q and faces demand P = ${a} − ${b===1?'':b}Q, chosen by entry so that its best price just covers average cost. What price does it charge?`,a:a-b*q,
  ex:`MR = ${a} − ${2*b}Q = ${c} gives Q = ${q}, P = ${a-b*q}. ATC = ${Fc}/${q} + ${c} = ${Fc/q+c}, the same, so profit is zero.`}}],
['deregulation','Real fare in an earlier year’s dollars',()=>{const f=R(200,500),c1=P([50,60,80]),c2=c1*P([2,3]);
  return{q:`An airfare is $${f} today, when the price index is ${c2}. What is it in the dollars of a past year when the index was ${c1}? (To two decimal places if needed.)`,a:{n:f*c1/c2,tol:.01},ex:`${f} × ${c1}/${c2} = ${F(f*c1/c2)}.`}}],
['diminishing marginal returns,marginal product','Hiring to the point where diminishing returns bite',()=>{const b=R(1,3),p=R(1,3),w=p*R(2,10),L2=R(3,15),a2=w/p+2*b*L2;
  return{q:`Output is Q = ${a2}<i>L</i> − ${b===1?'':b}<i>L</i><sup>2</sup>. Output sells for $${p} a unit and labor costs $${w} a unit. How much labor maximizes profit? (Hire while the value of the marginal product covers the wage.)`,a:L2,
  ex:`p × MP<sub>L</sub> = w: ${p}(${a2} − ${2*b}L) = ${w}, so L = (${a2} − ${w/p})/${2*b} = ${L2}.`}}]]};
// Drop a coefficient of 1 (“1P” → “P”) in generated text.
const CL=s=>typeof s==='string'?s.replace(/(^|[ (])1(?=(?:<i>)?[PQWLrn](?![a-z]))/g,'$1'):s,wrap=L=>(L||[]).map(g=>[g[0],g[1],()=>{const r=g[2]();r.q=CL(r.q);r.ex=CL(r.ex);return r},...g.slice(3)]);
SECS.forEach(x=>x.g=wrap(x.g));FIN.g=wrap(FIN.g);
course('mkt',{fresh:1,chs:{V:'Varian, Intermediate Microeconomics',7:'Production, costs, and industry structure',8:'Perfect competition',9:'Monopoly',10:'Monopolistic competition and oligopoly',11:'Monopoly and antitrust policy'},secs:SECS,fin:FIN});}
