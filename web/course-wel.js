// Welfare and externalities, by the sections of OpenStax Principles of Economics 3e on externalities and public
// goods (12.1, 12.3, 13.3), then the module's readings by their parts: Coase, "The Problem of Social Cost" (its
// sections I–X in three groups), Ostrom, Governing the Commons, chapter 1 (in two parts), and Sen, Development as
// Freedom, chapters 1 to 3. Each section has a quiz of 5 to 10 typed problems (numbers, or a word from the choices
// the question names); the final exam's problems appear in no quiz. Formats: see mod() in engine.js and answers.js.
{const SECS=[];
const N=s=>String(s).replace(/-(?=[\d$(])/g,'−'),P=a=>a[R(0,a.length-1)],F=x=>N(String(+(+x).toFixed(2)));
const YES=['yes','y'],NO=['no','n'];
// a market with demand P = a − bQ, private marginal cost P = c + dQ and a constant external cost e per unit
const ext=()=>{const b=R(1,3),d=R(1,3),qs=R(4,20),k=R(1,6),e=k*(b+d),c=R(2,10),a=c+e+(b+d)*qs;return{a,b,c,d,e,qs,qm:qs+k,k}};

// ---- OpenStax ----
SECS.push(
{id:'12.1',t:'The economics of pollution',
q:[
['externalities','A factory pollutes a river without paying for the damage. Compared with the efficient level, does it produce too much, too little or the right amount?',{w:['too much','more','too much output','more than efficient','overproduces']},'Its private cost is below the social cost, so it expands output past the point where the value of the last unit covers its full cost.','wel-1mul71g'],
['externalities','A cost that falls on people outside a transaction, who did not agree to it, is called a negative what? (One word.)',{w:['externality','negative externality','external cost','spillover']},'Pollution is the standard example: the price of the product leaves the harm out.'],
['social cost,externalities','The private cost of production plus the external cost is called the ___ cost. (One word.)',{w:['social','social cost','total social cost']},'Efficiency compares the value of output with its social cost, not just the private cost.']],
g:[
['social cost,externalities','Overproduction with a negative externality',()=>{const m=ext();
  return{q:`Demand for steel is P = ${m.a} − ${m.b}Q. Mills’ private marginal cost is P = ${m.c} + ${m.d}Q, and each unit also causes pollution damage of $${m.e} to people nearby. By how many units does the market output exceed the socially efficient output?`,a:m.k,
  ex:`Market: ${m.a} − ${m.b}Q = ${m.c} + ${m.d}Q gives Q = ${m.qm}. Efficient: ${m.a} − ${m.b}Q = ${m.c+m.e} + ${m.d}Q gives Q = ${m.qs}. The excess is ${m.k}.`}}],
['social cost,externalities','The efficient price with pollution',()=>{const m=ext();
  return{q:`Demand is P = ${m.a} − ${m.b}Q, private marginal cost is ${m.c} + ${m.d}Q, and each unit causes $${m.e} of external damage. At the socially efficient quantity, what price do buyers pay?`,a:m.a-m.b*m.qs,
  ex:`Social marginal cost is ${m.c+m.e} + ${m.d}Q. Setting ${m.a} − ${m.b}Q equal to it gives Q = ${m.qs}, so P = ${m.a} − ${m.b*m.qs} = ${m.a-m.b*m.qs}.`}}],
['deadweight loss,externalities,social surplus','Deadweight loss of a negative externality',()=>{const m=ext();
  return{q:`Demand is P = ${m.a} − ${m.b}Q, private marginal cost is ${m.c} + ${m.d}Q, and every unit causes $${m.e} of damage to others. What is the deadweight loss of the unregulated market outcome?`,a:m.e*m.k/2,
  ex:`The market makes ${m.qm} units; the efficient output is ${m.qs}. On each extra unit, social cost exceeds value, by ${m.e} on the last one and by 0 on the first. DWL = ½ × ${m.k} × ${m.e} = ${m.e*m.k/2}.`}}]]},

{id:'12.3',t:'Market-oriented environmental tools',
q:[
['pigouvian tax,externalities','A tax on a polluting activity equal to the marginal damage it causes is named after which economist? (Surname.)',{w:['pigou','arthur pigou','a c pigou','arthur cecil pigou']},'Arthur Pigou proposed it in <i>The Economics of Welfare</i> (1920); OpenStax calls such taxes pollution charges.'],
['tradable permits','Government-issued allowances to emit a set amount of pollution, which firms may buy and sell, are called what? (Two words.)',{w:['marketable permits','tradable permits','tradeable permits','pollution permits','emissions permits','emission permits','permits','allowances']},'With a cap on total permits, firms that can cut pollution cheaply sell permits to those for whom it is costly.']],
g:[
['pigouvian tax,social cost','An efficient tax when marginal damage rises',()=>{const b=R(1,3),d=R(1,3),k=R(1,3),q=R(3,12),c=R(2,10),a=c+(b+d+k)*q;
  return{q:`Demand is P = ${a} − ${b}Q, firms’ private marginal cost is ${c} + ${d}Q, and marginal external damage is ${k===1?'':k}Q. What per-unit tax makes the market produce the efficient quantity?`,a:k*q,
  ex:`Efficient: ${a} − ${b}Q = ${c} + ${d}Q + ${k}Q gives Q = ${q}. Marginal damage there is ${k*q}, so a tax of ${k*q} per unit makes firms face the full social cost at that output.`}}],
['tradable permits,abatement cost','Cutting pollution at least cost',()=>{const ca=R(10,40),cb=ca+R(10,60),cap=R(4,12)*10,need=R(1,cap/5)*10;
  return{q:`Two plants each emit 100 tons. Plant A can cut emissions at $${ca} a ton, up to ${cap} tons; plant B can cut at $${cb} a ton, by any amount. Total emissions must fall by ${need} tons. With tradable permits, the cuts are made where they are cheapest. What is the total cost of the cuts, in dollars?`,a:ca*Math.min(need,cap)+cb*Math.max(0,need-cap),
  ex:`A makes the cuts first, since its cost is lower: ${Math.min(need,cap)} tons at ${ca}${need>cap?`, then B makes ${need-cap} at ${cb}`:''}. Total = ${ca*Math.min(need,cap)+cb*Math.max(0,need-cap)}. Requiring each plant to cut ${need/2} would cost ${(ca+cb)*need/2}.`}}],
['pigouvian tax,abatement cost','Abatement under a pollution charge',()=>{const m=R(1,5),q=R(5,40),T=m*q;
  return{q:`A firm’s marginal cost of cutting its <i>q</i>-th ton of pollution is $${m}<i>q</i>. The government charges $${T} for each ton the firm emits. How many tons will it cut?`,a:q,ex:`It cuts each ton that costs less to abate than the charge saves: ${m}q ≤ ${T} up to q = ${q}.`}}]]},

{id:'13.3',t:'Public goods',
q:[
['public goods','A pure public good is non-rival and non-___. Fill in the blank. (One word.)',{w:['excludable','non-excludable','nonexcludable','non excludable']},'Non-rival: one person’s use does not reduce another’s. Non-excludable: people cannot be kept from benefiting. A good that is rival but non-excludable, like a fishery, is a common resource.','wel-b2fifq'],
['free rider,public goods','Someone who enjoys the benefits of a public good without paying toward it is called a what? (Two words.)',{w:['free rider','free-rider','freerider']},'Because people can free ride, private markets tend to supply too little of a public good.'],
['common resources,public goods','A good that is rival in use but non-excludable, such as an ocean fishery, is called a common what? (One word.)',{w:['resource','common resource','pool','common pool resource','common-pool resource','common property']},'Without rules, each user ignores the cost their catch imposes on others: the tragedy of the commons.']],
g:[
['public goods,efficiency','Efficient amount of a public good',()=>{const n=3,c=R(2,12),Q=R(2,10),v=[R(Q+1,Q+12),R(Q+1,Q+12)];v.push(c+n*Q-v[0]-v[1]);if(v[2]<=Q)return{q:`Three neighbors value streetlights with marginal benefits 20 − Q, 15 − Q and 10 − Q dollars, where Q is the number of lights. Each light costs $15. How many lights are efficient?`,a:10,ex:`Add the marginal benefits vertically: 45 − 3Q = 15 gives Q = 10.`};
  return{q:`Three neighbors value streetlights with marginal benefits ${v[0]} − Q, ${v[1]} − Q and ${v[2]} − Q dollars, where Q is the number of lights. Each light costs $${c}. How many lights are efficient?`,a:Q,
  ex:`For a public good, everyone uses the same lights, so add marginal benefits vertically: ${v[0]+v[1]+v[2]} − 3Q = ${c} gives Q = ${Q}. No neighbor alone would buy that many.`}}],
['free rider,public goods','A good that is worth providing but nobody buys',()=>{const n=R(20,200),v=R(5,50),C=R(Math.ceil(v*1.5),Math.floor(n*v*.8));
  return{q:`${n} households each value a flood barrier at $${v}. It costs $${C}. If it is built and paid for, what is its net benefit to the community, in dollars?`,a:n*v-C,
  ex:`Total benefit ${n} × ${v} = ${n*v} exceeds the cost ${C}, a net gain of ${n*v-C}. Yet no household alone would pay ${C} for a benefit of ${v}, and each can hope to free ride on the others.`}}],
['public goods,common resources','Classify the good',()=>{const L=[['national defense','public'],['a sandwich','private'],['fish in the open ocean','common'],['a lighthouse’s beam','public'],['a pair of shoes','private'],['groundwater pumped by many farms','common'],['a public fireworks display','public']],[s,w]=P(L);
  return{q:`Is ${s} best classed as a public good, a private good or a common resource?`,a:{w:w==='public'?['public good','public','a public good']:w==='private'?['private good','private','a private good']:['common resource','common','a common resource','common pool resource','common-pool resource']},
  ex:w==='public'?'Non-rival and non-excludable.':w==='private'?'Rival and excludable.':'Rival but hard to exclude people from.'}}]]});

// ---- Coase ----
const steers=()=>{const m=[],d=[];let a=R(6,10),b=R(1,2);for(let i=0;i<6;i++){m.push(a);d.push(b);a=Math.max(1,a-R(1,2));b+=R(1,2)}const n=m.filter((x,i)=>x>=d[i]).length;return{m,d,n}};
SECS.push(
{id:'1.1',t:'Coase I–V: the reciprocal nature of the problem, and the pricing system',
q:[
['coase,reciprocal harm','Coase argues that the problem of harmful effects is of a ___ nature: to avoid harm to B would be to inflict harm on A. (One word.)',{w:['reciprocal']},'The question is not how to stop A harming B, but whether A should be allowed to harm B or B to harm A, so as to avoid the more serious harm.'],
['coase theorem,coase','With no transaction costs, does the size of the cattle-raiser’s herd depend on whether the raiser is liable for the crop damage the cattle cause? Answer yes or no.',{w:NO},'If the raiser is liable, the raiser pays for damage; if not, the farmer pays the raiser to keep the herd smaller. Either way the herd stops where the value of an extra steer equals the extra damage.'],
['coase,legal cases','In <i>Sturges v. Bridgman</i>, which Coase discusses, a confectioner’s machinery disturbed a neighbor in what profession? (One word.)',{w:['doctor','physician','medical']},'The doctor won an injunction. Coase notes the two could have bargained to the same result either way the court ruled.']],
g:[
['coase theorem,marginal analysis','Herd size when the rancher is liable',()=>{const s=steers();
  return{q:`Each extra steer adds to a cattle-raiser’s profit (before any damages) ${s.m.join(', ')} dollars for steers 1 to 6. Each extra steer also adds crop damage to a neighboring farm of ${s.d.join(', ')} dollars. The cattle-raiser must pay for all damage. How many steers does the raiser keep?`,a:s.n,
  ex:`The raiser adds a steer while its profit at least covers the damage it adds: steers with ${s.m.map((x,i)=>`${x} vs ${s.d[i]}`).slice(0,s.n).join(', ')} are worth keeping, the next is not. So ${s.n}, the efficient herd.`}}],
['coase theorem,bargaining','What the farmer would pay',()=>{const s=steers(),k=R(s.n+1,6);
  return{q:`A cattle-raiser is not liable for crop damage. Each extra steer adds ${s.m.join(', ')} dollars to the raiser’s profit (steers 1 to 6), and adds ${s.d.join(', ')} dollars of crop damage to a neighbor’s farm. At most how much would the farmer pay the raiser each year to give up steer number ${k}?`,a:s.d[k-1],
  ex:`Steer ${k} costs the farmer ${s.d[k-1]} in crops, so the farmer would pay up to ${s.d[k-1]}. The raiser earns only ${s.m[k-1]} from it, so a deal is possible. The herd ends at ${s.n}, the same as with liability.`}}],
['coase,least-cost solution','Fence or damages?',()=>{const f=R(3,20),d=R(3,20),cs=Math.min(f,d);
  return{q:`Straying cattle do $${d} of crop damage a year. A fence that would stop them costs $${f} a year. Bargaining is costless. What is the annual cost of dealing with the problem in the efficient way, in dollars?`,a:cs,
  ex:`${f<d?`The fence (${f}) is cheaper than the damage (${d}), so it is built, by whichever party, depending on who holds the right.`:f>d?`Building the fence (${f}) costs more than the damage (${d}), so the damage is accepted, and paid for if the raiser is liable.`:'They cost the same.'} Cost ${cs}.`}}]]},

{id:'1.2',t:'Coase VI–VII: the cost of market transactions, and the legal delimitation of rights',
q:[
['transaction costs,coase theorem','According to Coase, clear property rights lead to an efficient outcome whoever holds them only if what kind of costs are low? (One word: ___ costs.)',{w:['transaction','transactions','bargaining','transaction costs','bargaining costs','transactions costs']},'High transaction costs are the normal case, which was much of Coase’s point: then the initial assignment of rights matters.','wel-1h27h7h'],
['transaction costs,coase','When market transactions are costly, can the initial legal delimitation of rights affect how resources are used? Answer yes or no.',{w:YES},'If rearranging rights costs more than it would gain, the original assignment sticks, so courts and laws shape the outcome.'],
['coase,transaction costs','Coase’s 1937 article, cited in section VI, explains why some transactions are organized inside firms rather than through markets. What is its title? (The ___ of the ___.)',{w:['the nature of the firm','nature of the firm']},'A firm can be a way to reduce the costs of using the price mechanism.'],
['coase','In what year was “The Problem of Social Cost” published?',{n:1960},'It appeared in the <i>Journal of Law and Economics</i> in 1960.']],
g:[
['transaction costs,bargaining','Does the deal happen?',()=>{const G=R(2,40)*100,T=R(1,40)*100;
  return{q:`The law gives a factory the right to make noise. Moving the noisy machine would cost the factory less than the harm it does to neighbors, so moving it would raise the joint value of their activities by $${G}. Arranging the deal (finding everyone, negotiating, enforcing) would cost $${T}. Will the machine be moved? Answer yes or no.`,a:{w:G>T?YES:NO},
  ex:G>T?`The gain of ${G} exceeds the transaction cost of ${T}, so a deal pays.`:`The transaction cost of ${T} is at least the gain of ${G}, so the right stays where the law put it, even though moving it would otherwise be efficient.`}}],
['coase,transaction costs,least-cost solution','Choosing among arrangements',()=>{const v=R(50,100)*10,c=[R(5,30)*10,R(5,30)*10,R(5,30)*10],dmg=[R(0,20)*10,R(0,20)*10,R(0,20)*10],net=c.map((x,i)=>v-x-dmg[i]),b=Math.max(...net);
  return{q:`An activity produces $${v} of value. It can be organized three ways: through market contracts (transaction costs $${c[0]}, remaining harm $${dmg[0]}), inside one firm (administrative costs $${c[1]}, remaining harm $${dmg[1]}), or under government regulation (administrative costs $${c[2]}, remaining harm $${dmg[2]}). Coase says to choose the arrangement with the largest net value. What is that net value, in dollars?`,a:b,
  ex:`Net values: market ${net[0]}, firm ${net[1]}, regulation ${net[2]}. The best is ${b}. No arrangement is costless, so each must be compared with the others, not with an ideal.`}}]]},

{id:'1.3',t:'Coase VIII–X: Pigou, the Pigovian tradition, and a change of approach',
q:[
['pigou,pigouvian tax','Coase criticizes the treatment of harmful effects in Pigou’s book <i>The Economics of ___</i>. (One word.)',{w:['welfare']},'Pigou’s <i>The Economics of Welfare</i> (1920) argued for making the harming party pay or taxing the activity.'],
['coase,least-cost solution','Instead of comparing an actual situation with an ideal one, Coase proposes comparing the total ___ of alternative social arrangements. (One word.)',{w:['product','value','output','social product','total product']},'He asks which arrangement yields the largest total product, counting the costs of operating each one.'],
['coase','In what year did Ronald Coase receive the Nobel Prize in economics?',{n:1991},'Coase was honored for clarifying the role of transaction costs and property rights.']],
g:[
['coase,reciprocal harm','Sparks from a railway',()=>{const V=R(2,30)*10,D=R(1,30)*10;
  return{q:`An extra train each day earns the railway $${V} more than it costs to run, but its sparks burn crops worth $${D} in nearby fields. Counting both, by how much does the extra train change the total value of production, in dollars? (Negative if it lowers it.)`,a:V-D,
  ex:`${V} − ${D} = ${N(V-D)}. ${V>D?'Running it is efficient even though it harms the farmers.':V<D?'Not running it is efficient.':'It makes no difference.'} The question, as Coase puts it, is whether the gain from preventing the harm exceeds the loss from stopping the activity.`}}],
['coase,pigouvian tax,least-cost solution','The cheapest way to avoid a harm',()=>{const opt=[['the factory installs a filter',R(5,40)*10],['the factory cuts output',R(5,40)*10],['the residents move away',R(5,40)*10],['nothing is done and the harm continues',R(5,40)*10]],m=Math.min(...opt.map(o=>o[1]));
  return{q:`Smoke from a factory harms nearby residents. The yearly cost of each option is: ${opt.map(o=>`${o[0]}, $${o[1]}`).join('; ')}. What is the lowest total cost to society of dealing with the smoke, in dollars?`,a:m,
  ex:`The efficient response is the cheapest one: $${m} (${opt.find(o=>o[1]===m)[0]}). Coase stresses that the answer may not involve the factory changing at all, while a tax on the factory with nothing paid to residents can lead too many people to stay near it.`}}],
['opportunity cost,coase','The cost of using a factor',()=>{const a=R(20,90)*10,b=R(20,90)*10,c=R(20,90)*10;
  return{q:`A plot of land could yield $${a} a year as a farm, $${b} as a car park, or $${c} as a cattle pasture. What is the cost, in Coase’s opportunity-cost sense, of using it as a farm?`,a:Math.max(b,c),
  ex:`The cost of using a factor is the value it would produce in its best alternative use: the larger of ${b} and ${c}, which is ${Math.max(b,c)}.`}}]]});

// ---- Ostrom ----
SECS.push(
{id:'2.1',t:'Ostrom ch. 1: three influential models and their metaphorical use',
q:[
['tragedy of the commons','In what year did Garrett Hardin publish “The Tragedy of the Commons” in <i>Science</i>?',{n:1968},'Hardin’s herders each add animals to a shared pasture, since each gets the gain from an extra animal while the cost of overgrazing is shared.'],
['collective action','Mancur Olson’s 1965 book argued that, without coercion or special incentives, rational individuals in large groups will not act to achieve their common interests. What is its title? (The Logic of ___ Action.)',{w:['collective']},'Olson’s argument, with the tragedy of the commons and the prisoner’s dilemma, is one of the three models Ostrom discusses.'],
['prisoners dilemma,pareto efficiency','In the one-shot prisoner’s dilemma, the outcome in which both players defect is Pareto efficient or Pareto inefficient?',{w:['inefficient','pareto inefficient','not efficient','inferior','pareto inferior','deficient','pareto deficient']},'Both would be better off if both cooperated, yet each player’s best strategy is to defect.'],
['ostrom','Ostrom warns that these models are often used not as special cases but as what, to describe many different situations? (One word, plural.)',{w:['metaphors','metaphor']},'The danger is applying a model built on strict assumptions to settings where people can communicate and make rules.']],
g:[
['tragedy of the commons,open access','Boats under open access',()=>{const b=R(1,4),c=R(5,40),n=R(3,15)*2,a=c+b*n;
  return{q:`A fishing ground’s total daily catch, worth $${a}<i>n</i> − ${b===1?'':b}<i>n</i><sup>2</sup>, depends on the number of boats <i>n</i>. Each boat costs $${c} a day to run. If anyone may fish, boats enter until a boat’s average catch just covers its cost. How many boats fish?`,a:n,
  ex:`Each boat gets the average catch ${a} − ${b}n. Entry stops when ${a} − ${b}n = ${c}: n = ${n}. Each new boat ignores how it lowers everyone else’s catch.`}}],
['tragedy of the commons,efficiency','The efficient number of boats',()=>{const b=R(1,4),c=R(5,40),n=R(2,10),a=c+2*b*n;
  return{q:`The total daily catch of a fishing ground is worth $${a}<i>n</i> − ${b===1?'':b}<i>n</i><sup>2</sup> with <i>n</i> boats, and each boat costs $${c} a day. How many boats maximize the total value of the catch minus the cost of the boats?`,a:n,
  ex:`Add boats while the marginal catch ${a} − ${2*b}n covers the cost ${c}: n = ${n}. Open access would bring in ${2*n}, twice as many.`}}],
['prisoners dilemma,game theory','Two herders’ dilemma',()=>{const cc=R(5,10),dc=cc+R(1,4),cd=-R(1,3),dd=R(0,cc-1);
  return{q:`Two herders share a meadow. If both limit their herds, each earns ${cc}. If both overgraze, each earns ${dd}. If one overgrazes while the other limits, the overgrazer earns ${dc} and the other earns ${N(cd)}. Each chooses alone and they cannot make binding agreements. What does each herder earn in equilibrium?`,a:dd,
  ex:`Overgrazing is better whatever the other does (${dc} > ${cc} and ${dd} > ${N(cd)}), so both overgraze and get ${dd} each, though both would get ${cc} by limiting.`}}]]},

{id:'2.2',t:'Ostrom ch. 1: current policy prescriptions, and an alternative solution',
q:[
['ostrom,central regulation','Ostrom’s first “only way” policy prescription is control of the commons by a central government. Ostrom names it after Hobbes’s book. What is the name? (One word.)',{w:['leviathan']},'“Leviathan as the ‘only’ way.” Its success depends on the central agency having accurate information, the ability to monitor and credible sanctions.'],
['ostrom,privatization','Ostrom’s second “only way” prescription is to divide the commons into what? Answer private property or state property.',{w:['private property','private','privatization','private ownership']},'“Privatization as the ‘only’ way.” Fugitive resources such as fish and water are hard to divide, and dividing can create new problems.'],
['ostrom,self-governance','In Ostrom’s alternative, the herders themselves negotiate and enforce a binding what? (One word.)',{w:['contract','agreement','binding contract','binding agreement']},'They choose the strategy, monitor each other, and share the cost of enforcement, without an outside authority imposing the rules.'],
['ostrom','In what year did Elinor Ostrom receive the Nobel Prize in economics, the first woman to do so?',{n:2009},'She shared it with Oliver Williamson, for her analysis of economic governance, especially of the commons.']],
g:[
['ostrom,self-governance,prisoners dilemma','What enforcement is worth',()=>{const cc=R(6,12),dd=R(0,cc-2);
  return{q:`Without an agreement, two herders end up overgrazing and each earns ${dd}. If they make a binding contract to share the meadow’s capacity equally and keep to it, each earns ${cc} before enforcement costs. They split the cost of monitoring and enforcement equally. What is the most each herder should be willing to pay toward enforcement?`,a:cc-dd,
  ex:`The contract is worth it as long as ${cc} − cost ≥ ${dd}, so each would pay up to ${cc-dd}. This self-financed enforcement is the alternative to Leviathan and privatization.`}}],
['ostrom,privatization','Dividing a pasture with uncertain rain',()=>{const K=R(5,20)*20;
  return{q:`Each year rain falls on exactly one half of a pasture, either half with equal chance, and the rainy half can feed ${K} animals while the dry half feeds none. Two herders each own ${K/2} animals. Sharing the whole pasture, they move all the animals to the rainy half every year. If the pasture is instead divided, each herder keeping to their own half, how many of a herder’s animals can be fed on average per year?`,a:K/4,
  ex:`Divided, a herder’s half is rainy half the time, feeding all ${K/2} of their animals, and dry the other half, feeding none: average ${K/4}. Shared, all ${K/2} are fed every year. Dividing a resource whose productive part moves around can make everyone worse off.`}}]]});

// ---- Sen ----
SECS.push(
{id:'3.1',t:'Sen ch. 1: the perspective of freedom',
q:[
['sen,development as freedom','Sen argues that development can be seen as a process of expanding the real ___ that people enjoy. (One word.)',{w:['freedoms','freedom','substantive freedoms','real freedoms']},'Income, technology and industrialization matter as means to these freedoms, not as the ends of development.'],
['sen','Sen opens chapter 1 with Maitreyee asking what she should do with wealth that would not make her what? (One word.)',{w:['immortal','immortality']},'The story, from the Brihadaranyaka Upanishad, separates wealth from what people can actually do and be.'],
['sen,development as freedom','Sen distinguishes two aspects of freedom: the process aspect and the ___ aspect. (One word.)',{w:['opportunity','opportunities']},'Processes are the procedures that allow free action and decisions; opportunities are what people can actually achieve.'],
['sen,democracy','Sen observes, and argues at length later in the book, that no substantial famine has ever occurred in a functioning ___ with a relatively free press. (One word.)',{w:['democracy','democracies']},'Elections and a free press give governments strong reasons to prevent famine.']],
g:[
['sen,income and capability','Income and survival rankings',()=>{const L=[['A',R(15,25)*1000,R(62,70)],['B',R(5,12)*1000,R(72,78)],['C',R(2,4)*1000,R(55,61)]].sort(()=>Math.random()-.5),hi=L.reduce((a,b)=>b[1]>a[1]?b:a),le=L.reduce((a,b)=>b[2]>a[2]?b:a);
  return{q:`Three regions have these incomes per head and life expectancies: ${L.map(x=>`${x[0]}, $${x[1]} and ${x[2]} years`).join('; ')}. Which region has the longest life expectancy? (Answer A, B or C.)`,a:{w:[le[0].toLowerCase()]},
  ex:`${le[0]}, with ${le[2]} years, though ${hi[0]} is richest. Sen uses comparisons like this, such as African Americans in the US against people in China or Kerala, to show that income alone is a poor guide to the freedom to live long.`}}]]},

{id:'3.2',t:'Sen ch. 2: the ends and the means of development',
q:[
['sen,constitutive and instrumental','Sen says freedom is the primary end of development. Sen calls this the ___ role of freedom. (One word.)',{w:['constitutive']},'Freedoms are part of what development is, whatever else they lead to.'],
['sen,constitutive and instrumental','Freedom is also the principal means of development. Sen calls this the ___ role of freedom. (One word.)',{w:['instrumental']},'Different freedoms help to advance one another and the overall capability to live as one would like.'],
['sen,instrumental freedoms','How many types of instrumental freedom does Sen list in chapter 2?',{n:5},'Political freedoms, economic facilities, social opportunities, transparency guarantees and protective security.'],
['sen,growth','Sen contrasts “growth-mediated” improvements in life expectancy with a second route, achieved through public provision of health care and education before high incomes. What does Sen call it? (One word: ___-led.)',{w:['support','support-led','support led']},'Sri Lanka, pre-reform China, Costa Rica and Kerala raised life expectancy fast despite low incomes.']],
g:[
['sen,instrumental freedoms','Which instrumental freedom?',()=>{const L=[['free elections and an uncensored press','political freedoms',['political freedoms','political freedom','political']],['access to credit and the freedom to trade in markets','economic facilities',['economic facilities','economic facility','economic']],['public schools and basic health care','social opportunities',['social opportunities','social opportunity','social']],['openness and disclosure that let people trust each other and check corruption','transparency guarantees',['transparency guarantees','transparency guarantee','transparency']],['unemployment benefits and emergency famine relief','protective security',['protective security','protective','security']]],[s,n,w]=P(L);
  return{q:`Which of Sen’s five instrumental freedoms is illustrated by ${s}? Answer political freedoms, economic facilities, social opportunities, transparency guarantees or protective security.`,a:{w,show:n},ex:`That is ${n}. Sen stresses that the five are interconnected: each strengthens the others.`}}]]},

{id:'3.3',t:'Sen ch. 3: freedom and the foundations of justice',
q:[
['pareto efficiency,justice','One person owns everything, and would be worse off by giving any of it away. Is this allocation Pareto efficient? Answer yes or no.',{w:YES},'No one can be made better off without making the owner worse off, so it is Pareto efficient, whatever its fairness. Efficiency says nothing about distribution; compare Rawls, whom Sen discusses here.','wel-1gsh1rl'],
['sen,informational basis','Sen argues that each approach to evaluating justice can be characterized by the information it uses and the information it excludes: its informational ___. (One word.)',{w:['basis','base','bases']},'Utilitarianism looks only at utilities; libertarianism at rights and procedures; Rawls at liberties and primary goods.'],
['sen,utilitarianism','Sen splits utilitarianism into three requirements: consequentialism, welfarism, and ___ ranking. (One word.)',{w:['sum','sum-ranking','sum ranking']},'Sum-ranking adds utilities without regard to how they are distributed.'],
['sen,capabilities','The various combinations of functionings, the things a person can do or be, that a person can achieve are called their what? (One word.)',{w:['capability','capabilities','capability set']},'Sen’s capability approach evaluates advantage by this freedom to achieve, not by income or utility.']],
g:[
['pareto efficiency','Is it a Pareto improvement?',()=>{const a1=R(2,9),b1=R(2,9),a2=a1+R(-2,4),b2=b1+R(-2,4);if(a2===a1&&b2===b1)return{q:`An allocation changes so that Ann’s utility goes from 5 to 7 and Bo’s from 4 to 4. Is the change a Pareto improvement? Answer yes or no.`,a:{w:YES},ex:'Ann gains and Bo loses nothing.'};
  const imp=a2>=a1&&b2>=b1;
  return{q:`An allocation changes so that Ann’s utility goes from ${a1} to ${a2} and Bo’s from ${b1} to ${b2}. Is the change a Pareto improvement? Answer yes or no.`,a:{w:imp?YES:NO},
  ex:imp?'Someone gains and nobody loses.':`${a2<a1?'Ann':'Bo'} is made worse off, so it is not a Pareto improvement, even if the total rises.`}}],
['utilitarianism,justice','Utilitarian sum or Rawls’s maximin?',()=>{for(;;){const X=[R(1,12),R(1,12)],Y=[R(1,12),R(1,12)],sx=X[0]+X[1],sy=Y[0]+Y[1],mx=Math.min(...X),my=Math.min(...Y);if(sx===sy||mx===my||(sx>sy)===(mx>my))continue;const r=R(0,1);
  return{q:`Two people’s well-being under policy X is (${X.join(', ')}) and under policy Y is (${Y.join(', ')}). Which policy does ${r?'a utilitarian sum of well-being':'Rawls’s difference principle (maximin: make the worst-off as well off as possible)'} choose? Answer X or Y.`,a:{w:[r?(sx>sy?'x':'y'):(mx>my?'x':'y')]},
  ex:`Sums: X ${sx}, Y ${sy}. Worst-off: X ${mx}, Y ${my}. The utilitarian picks ${sx>sy?'X':'Y'}; maximin picks ${mx>my?'X':'Y'}. Sen argues both look at too narrow an informational base.`}}}]]});

// ---- Final exam: problems that appear in no quiz ----
const FIN={q:[
['externalities,social cost','A beekeeper’s bees pollinate a neighbor’s orchard for free. Left to the market, will the beekeeper keep more bees or fewer than is efficient?',{w:['fewer','less','fewer bees','too few']},'This is a positive externality: the beekeeper ignores the benefit to the orchard, so keeps too few hives.'],
['public goods,free rider','A town radio station broadcasts free to everyone in range. Listening by one person does not stop others listening. Which two properties make it a public good? Give them separated by a comma.',{w:['non-rival, non-excludable','nonrival, nonexcludable','non-rival non-excludable','nonrival nonexcludable','non-excludable, non-rival','nonexcludable, nonrival','non rival, non excludable','non rival non excludable','non-rival and non-excludable','nonrival and nonexcludable','non-excludable and non-rival','nonexcludable and nonrival']},'Non-rival (one listener does not reduce another’s use) and non-excludable (no one in range can be kept out).'],
['coase theorem,transaction costs','A thousand households are harmed by an airport’s noise. Is the Coase bargaining solution likely to work well here? Answer yes or no.',{w:NO},'With so many parties, the costs of organizing, negotiating and enforcing a deal are high, so who holds the right matters.'],
['reciprocal harm,coase','A doctor moves next to a noisy confectioner. In Coase’s view, who is causing the harm? Answer the confectioner, the doctor, or both.',{w:['both','both of them','either','the doctor and the confectioner','the confectioner and the doctor']},'The harm is reciprocal: it arises from the two activities being side by side, and avoiding it means restricting one of them.'],
['tragedy of the commons,ostrom','Does Ostrom conclude that communities can never manage a commons without either a central authority or private property? Answer yes or no.',{w:NO},'Her study documents many long-lived self-governed commons, and argues that neither “only way” is the only way.'],
['sen,constitutive and instrumental','A free press both is part of what a good life involves and helps prevent famines. Which two roles of freedom does that illustrate? Give Sen’s two words, separated by a comma.',{w:['constitutive, instrumental','instrumental, constitutive','constitutive instrumental','instrumental constitutive','constitutive and instrumental','instrumental and constitutive']},'Constitutive: valuable in itself. Instrumental: it helps bring about other freedoms.'],
['sen,capabilities,income and capability','Two people have the same income, but one has a disability that makes getting around costly. In Sen’s terms, do they have the same capability? Answer yes or no.',{w:NO},'The same income converts into different functionings, which is why Sen evaluates capabilities rather than income.'],
['pareto efficiency,justice','Moving from allocation A to allocation B makes the rich better off and the poor worse off, and raises total income. Is the move a Pareto improvement? Answer yes or no.',{w:NO},'Someone loses, so it is not a Pareto improvement, whatever happens to the total.'],
['pigouvian tax,coase','A tax is placed on a smoky factory equal to the harm it does, and the revenue goes to the government, not to the nearby residents. Coase argues this can leave too many or too few people living near the factory?',{w:['too many','more','too many people','too many residents']},'Residents bear none of the cost of locating near the smoke once the factory pays, yet their being there is part of what makes the smoke harmful. Each side’s choices affect the total harm.'],
['prisoners dilemma,ostrom,tragedy of the commons','Of the three models Ostrom discusses, which one is a game between two players in which each player’s dominant strategy leaves both worse off? (Two words: the ___ dilemma.)',{w:['prisoners dilemma','prisoner s dilemma','the prisoners dilemma','the prisoner s dilemma','prisoners','prisoner s']},'The other two are Hardin’s tragedy of the commons and Olson’s logic of collective action.']],
g:[
['pigouvian tax,externalities,social cost','Output under a tax that is too small',()=>{let m=ext();while(m.k<2)m=ext();const k2=R(1,m.k-1),t=k2*(m.b+m.d);
  return{q:`Demand is P = ${m.a} − ${m.b}Q, private marginal cost is ${m.c} + ${m.d}Q, and each unit does $${m.e} of harm to others. A per-unit tax of $${t} is imposed. How many units are produced, and how many more is that than the efficient output? Give both, separated by a comma.`,a:{l:[m.qm-k2,m.k-k2]},
  ex:`With the tax, ${m.a} − ${m.b}Q = ${m.c+t} + ${m.d}Q gives Q = ${m.qm-k2}. The efficient output, with the full damage ${m.e} counted, is ${m.qs}, so the excess is ${m.k-k2}.`}}],
['free rider,public goods,efficiency','What one neighbor would buy alone',()=>{const A=R(2,10),a2=A+2*R(1,5),Q=(A+a2)/2,c=R(2,10),a1=A+c;
  return{q:`Two neighbors both benefit from the same Q streetlights. Their marginal benefits are ${a1} − Q and ${a2} − Q dollars per light, and each light costs $${c}. Give the number the first neighbor would pay for alone, then the efficient number, separated by a comma.`,a:{l:[A,Q]},
  ex:`Alone, the first buys until ${a1} − Q = ${c}: ${A}. Efficient: add the marginal benefits, ${a1+a2} − 2Q = ${c}, Q = ${Q} (both benefits are still positive there). The second neighbor free rides on the first, who stops too soon.`}}],
['pigouvian tax,externalities','The efficient tax and the revenue it raises',()=>{const m=ext();
  return{q:`Demand for a chemical is P = ${m.a} − ${m.b}Q, private marginal cost is ${m.c} + ${m.d}Q, and each unit causes $${m.e} of harm to others. The government imposes the efficient per-unit tax. Give the tax per unit and the total tax revenue, separated by a comma.`,a:{l:[m.e,m.e*m.qs]},
  ex:`The efficient tax equals the marginal damage, ${m.e}. Then the market produces Q = ${m.qs} (from ${m.a} − ${m.b}Q = ${m.c+m.e} + ${m.d}Q), and revenue is ${m.e} × ${m.qs} = ${m.e*m.qs}.`}}],
['social surplus,externalities,deadweight loss','Social surplus with and without a tax',()=>{const m=ext();
  return{q:`Demand is P = ${m.a} − ${m.b}Q, private marginal cost is ${m.c} + ${m.d}Q, and each unit causes $${m.e} of external harm. How much higher is social surplus (counting the harm) at the efficient output than at the unregulated market output?`,a:m.e*m.k/2,
  ex:`Unregulated output ${m.qm}, efficient ${m.qs}. The ${m.k} extra unit${m.k>1?'s':''} each cost society more than they are worth, by up to ${m.e}: the gain from cutting them is ½ × ${m.k} × ${m.e} = ${m.e*m.k/2}.`}}],
['tradable permits,abatement cost','Price of a pollution permit',()=>{const ma=R(1,4),mb=R(1,4),k=R(2,10),T=(ma+mb)*k,qa=mb*k,qb=ma*k,p=ma*qa;
  return{q:`Two firms must together cut ${T} tons of emissions, and trade permits freely. Firm A’s marginal cost of its <i>q</i>-th ton cut is ${ma===1?'':ma}<i>q</i>, and firm B’s is ${mb===1?'':mb}<i>q</i>. At the trading equilibrium, give the tons cut by A, then the permit price, separated by a comma.`,a:{l:[qa,p]},
  ex:`Trading equalizes marginal abatement costs: ${ma}q<sub>A</sub> = ${mb}q<sub>B</sub> with q<sub>A</sub> + q<sub>B</sub> = ${T}. So q<sub>A</sub> = ${qa}, q<sub>B</sub> = ${qb}, and the permit price equals the common marginal cost, ${p}.`}}],
['public goods,efficiency','Is one more unit of a public good worth it?',()=>{const n=R(3,6),v=[...Array(n)].map(()=>R(1,9)),c=R(5,30),s=v.reduce((a,b)=>a+b);
  return{q:`${n} roommates would each gain ${v.join(', ')} dollars respectively from one more month of a shared streaming service (everyone can watch it). The month costs $${c}. Is buying it efficient? Answer yes or no.`,a:{w:s>=c?YES:NO},
  ex:`A public good is worth providing if the sum of benefits covers the cost: ${s} ${s>=c?'≥':'<'} ${c}.${s>=c&&Math.max(...v)<c?' No single roommate would buy it alone, which is the free-rider problem.':''}`}}],
['coase theorem,bargaining,marginal analysis','Herd size when the farmer holds the right',()=>{const s=steers(),c=s.m.slice(0,s.n).reduce((a,b)=>a+b)-s.d.slice(0,s.n).reduce((a,b)=>a+b);
  return{q:`A cattle-raiser’s profit from steers 1 to 6 rises by ${s.m.join(', ')} dollars per extra steer, and the crop damage each extra steer adds to a farm is ${s.d.join(', ')} dollars. Bargaining is costless and the farmer holds the right to an undamaged crop. Give the number of steers kept and the joint gain (the raiser’s profit from them minus the damage), separated by a comma.`,a:{l:[s.n,c]},
  ex:`The raiser keeps steers while their profit covers the damage (which the raiser must pay for or buy permission for): ${s.n} steers. Joint gain = ${s.m.slice(0,s.n).join(' + ')} − (${s.d.slice(0,s.n).join(' + ')}) = ${c}. The same herd results if the raiser holds the right.`}}],
['transaction costs,least-cost solution','Value lost to transaction costs',()=>{const G=R(5,40)*100,T=G+R(1,20)*100;
  return{q:`The law gives a quarry the right to blast. Stopping the blasting would cost the quarry $${G} less than the damage it does to a nearby hotel. But because of the many owners and lawyers involved, arranging any deal would cost $${T}. Compared with a world of costless bargaining, how much value is lost because the blasting continues, in dollars?`,a:G,
  ex:`No deal is made, since ${T} ≥ ${G}. With costless bargaining the blasting would stop and the ${G} would be gained, so ${G} is lost. Here the legal assignment of rights matters for efficiency.`}}],
['tragedy of the commons,open access,efficiency','Rent lost under open access',()=>{const b=R(1,3),c=R(5,30),n=R(2,10),a=c+2*b*n,net=(a-c)*n-b*n*n;
  return{q:`With <i>n</i> boats, a fishing ground’s daily catch is worth ${a}<i>n</i> − ${b===1?'':b}<i>n</i><sup>2</sup> dollars, and each boat costs $${c} a day. What is the daily net value of the fishery (catch minus boat costs) under open access, and at the efficient number of boats? Give both, separated by a comma.`,a:{l:[0,net]},
  ex:`Open access: boats enter until average catch equals cost, n = ${2*n}, and net value is 0, all dissipated. Efficient: n = ${n}, net value ${a*n-b*n*n} − ${c*n} = ${net}.`}}],
['prisoners dilemma,ostrom,self-governance','Turning a dilemma with a fine',()=>{const cc=R(5,10),dc=cc+R(1,5),dd=R(0,cc-1),cd=-R(1,3);
  return{q:`Two herders’ payoffs: both limit ${cc} each, both overgraze ${dd} each, and if one overgrazes the overgrazer gets ${dc} and the other ${N(cd)}. Under a contract they enforce themselves, an overgrazer is caught for sure and pays a fine. What is the smallest whole-number fine that makes limiting the better choice for each herder whatever the other does?`,a:Math.max(dc-cc,dd-cd)+1,
  ex:`Limiting must beat overgrazing in both cases: ${cc} > ${dc} − f and ${N(cd)} > ${dd} − f, so f > ${dc-cc} and f > ${dd-cd}. The smallest whole number is ${Math.max(dc-cc,dd-cd)+1}.`}}],
['sen,instrumental freedoms','Name the instrumental freedom',()=>{const L=[['a law requiring governments to publish budgets and contracts','transparency guarantees',['transparency guarantees','transparency guarantee','transparency']],['a public works scheme that hires people when a drought destroys their crops','protective security',['protective security','protective','security']],['the right to vote and to criticize the government','political freedoms',['political freedoms','political freedom','political']],['a village literacy campaign','social opportunities',['social opportunities','social opportunity','social']],['being free to hire out one’s labor and sell one’s produce','economic facilities',['economic facilities','economic facility','economic']]],[s,n,w]=P(L);
  return{q:`In Sen’s list of five instrumental freedoms, which one does ${s} mainly expand?`,a:{w,show:n},ex:`${n[0].toUpperCase()+n.slice(1)}.`}}],
['utilitarianism,sen,justice','Sum-ranking and distribution',()=>{const a=R(2,8),b=R(2,8),t=R(1,4);
  return{q:`Policy X gives two people well-being (${a+b+t}, 0) and policy Y gives (${a}, ${b}). A utilitarian who ranks by the sum of well-being prefers which? Answer X or Y.`,a:{w:['x']},
  ex:`Sums: X ${a+b+t}, Y ${a+b}. Sum-ranking prefers X though it leaves one person with nothing: Sen’s point that utilitarianism is indifferent to distribution.`}}]]};
// Drop a coefficient of 1 (“1P” → “P”) in generated text.
const CL=s=>typeof s==='string'?s.replace(/(^|[ (])1(?=(?:<i>)?[PQWLrn](?![a-z]))/g,'$1'):s,wrap=L=>(L||[]).map(g=>[g[0],g[1],()=>{const r=g[2]();r.q=CL(r.q);r.ex=CL(r.ex);return r},...g.slice(3)]);
SECS.forEach(x=>x.g=wrap(x.g));FIN.g=wrap(FIN.g);
course('wel',{fresh:1,chs:{12:'OpenStax ch. 12: Environmental protection and negative externalities',13:'OpenStax ch. 13: Positive externalities and public goods',1:'Coase, “The Problem of Social Cost”',2:'Ostrom, Governing the Commons, ch. 1',3:'Sen, Development as Freedom, chs 1–3'},secs:SECS,fin:FIN});}
