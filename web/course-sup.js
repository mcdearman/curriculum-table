// Supply, demand, elasticity, by the sections of OpenStax Principles of Economics 3e, chapters 1 to 6.
// Each section has a quiz of 5 to 10 typed problems (numbers, or a word from the choices the question names);
// the final exam's problems appear in no quiz. Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const N=s=>String(s).replace(/-(?=[\d$(])/g,'−'),P=a=>a[R(0,a.length-1)],F=x=>N(String(+(+x).toFixed(2)));
const RISE=['rise','rises','increase','increases','up','goes up','go up','higher','rising'],FALL=['fall','falls','decrease','decreases','down','goes down','go down','lower','falling','drop','drops'];
const AMB=['ambiguous','indeterminate','uncertain','cannot tell','can not tell','unclear','it depends','depends'],SAME=['unchanged','no change','stays the same','same','does not change'];
const YES=['yes','y'],NO=['no','n'];
const SH=(c,d)=>({w:[`${c} ${d}`,`${c} shifts ${d}`,`${c} shifts to the ${d}`,`${c} to the ${d}`,`${c} ${d}ward`,`${c} shifts ${d}ward`,`${c} curve ${d}`,`${c} curve shifts ${d}`],show:`${c} ${d}`});
const SHQ=' Answer demand right, demand left, supply right or supply left.';
// a linear market Qd = a − bP, Qs = c + dP with a whole-number equilibrium
const mkt=()=>{const b=R(1,5),d=R(1,5),p=R(4,20),c=R(1,20),q=c+d*p,a=q+b*p;return{a,b,c,d,p,q}};

// ---- Chapter 1 ----
SECS.push(
{id:'1.1',t:'What is economics, and why is it important?',
q:[
['scarcity','The condition in which human wants are greater than the limited resources available to satisfy them has a one-word name. What is it?',{w:['scarcity']},'Scarcity is the starting point of economics: because not every want can be met, people and societies must choose.'],
['division of labor,specialization','Adam Smith’s pin factory, in which each worker performs one step of making a pin, illustrates what? (Three words: the ___ of ___.)',{w:['division of labor','division of labour','the division of labor','the division of labour']},'Splitting production into specialized tasks raised output per worker enormously in Smith’s example.'],
['economies of scale','When the average cost of producing each unit falls as a firm produces more, the firm has what? (Three words.)',{w:['economies of scale','economy of scale']},'Larger-scale production spreads costs over more units, which is one reason specialized factories can be cheaper.'],
['division of labor','In what year was Adam Smith’s <i>The Wealth of Nations</i> published?',{n:1776},'1776, the same year as the American Declaration of Independence.']],
g:[
['economies of scale','Average cost at two scales',()=>{const Fx=P([1000,2000,4000,6000,12000]),c=R(1,6),q1=P([100,200,400]),k=P([2,4,5,10]),q2=q1*k,lo=R(0,1);const q=lo?q1:q2,ac=c+Fx/q;
  return{q:`A bakery has fixed costs of $${Fx} a month and spends $${c} on ingredients and labor for each cake. What is its average cost per cake when it makes ${q} cakes a month? (In dollars, to two decimal places if needed.)`,a:{n:ac,tol:.01},
  ex:`Average cost = (${Fx} + ${c} × ${q})/${q} = ${c} + ${Fx}/${q} = ${F(ac)}. ${lo?`At ${q2} cakes it would be ${F(c+Fx/q2)}`:`At ${q1} cakes it would be ${F(c+Fx/q1)}`}: the fixed cost is spread over more units, which is an economy of scale.`}}],
['division of labor,specialization','Output per worker after dividing tasks',()=>{const n=R(3,10),k=R(2,8),m=P([2,3,4,5]),T=n*k*m;
  return{q:`${n} workers each make ${k} chairs a week when every worker does every task. After the workshop divides the tasks so that each worker specializes, the ${n} workers together make ${T} chairs a week. By what percent did output per worker rise?`,a:(m-1)*100,
  ex:`Output per worker went from ${k} to ${T}/${n} = ${k*m}, a rise of ${k*m-k}/${k} = ${(m-1)*100}%.`}}]]},

{id:'1.2',t:'Microeconomics and macroeconomics',
q:[
['macroeconomic policy','The two main kinds of macroeconomic policy are monetary policy and what other kind? (One word.)',{w:['fiscal','fiscal policy']},'Fiscal policy uses taxes and government spending; monetary policy works through money and interest rates.'],
['macroeconomic policy','Which institution conducts monetary policy in the United States? (Two words.)',{w:['federal reserve','the federal reserve','the fed','fed','federal reserve system','the federal reserve system']},'The Federal Reserve, the US central bank.'],
['macroeconomic policy','A government cuts income taxes to boost spending during a recession. Is this monetary or fiscal policy?',{w:['fiscal','fiscal policy']},'Taxes and government spending are the tools of fiscal policy.'],
['micro and macro','Is a study of why the national unemployment rate rose last year microeconomics or macroeconomics? Answer micro or macro.',{w:['macro','macroeconomics']},'It is about the whole economy, so it is macroeconomics.']],
g:[
['micro and macro','Micro or macro?',()=>{const L=[['how a rise in the price of coffee affects the number of cups one café sells','micro'],['why the country’s total output fell in a recession','macro'],['how a family decides how much to spend on housing','micro'],['what causes the overall price level to rise over time','macro'],['how one firm decides how many workers to hire','micro'],['how the central bank’s interest rate changes affect national employment','macro'],['why the wages of nurses rose relative to those of teachers','micro'],['why some countries’ economies grow faster than others','macro']],[s,w]=P(L);
  return{q:`Is a study of ${s} microeconomics or macroeconomics? Answer micro or macro.`,a:{w:w==='micro'?['micro','microeconomics']:['macro','macroeconomics']},
  ex:w==='micro'?'It is about individual decision makers (households, firms, one market), so it is microeconomics.':'It is about the economy as a whole (total output, unemployment, inflation, growth), so it is macroeconomics.'}}]]},

{id:'1.3',t:'How economists use theories and models to understand economic issues',
q:[
['economic models','A simplified representation of how two or more variables interact with each other is called what? (One word.)',{w:['model','models','an economic model','economic model','a model']},'Economists use models, often diagrams or equations, to isolate the forces they want to study.'],
['circular flow','In the circular flow diagram, households sell their labor to firms. In which of the two markets does this happen? Answer goods and services, or labor.',{w:['labor','labor market','labour','labour market','the labor market','the labour market']},'Households supply labor in the labor market and buy output in the goods-and-services market.'],
['circular flow','In the circular flow model, the two groups of decision makers are households and whom? (One word.)',{w:['firms','firm','businesses','business']},'Households and firms meet in two markets: goods and services, and labor.'],
['economic models','Economists use a Latin phrase meaning “other things being equal” when they change one variable in a model and hold the rest fixed. What is it? (Two words.)',{w:['ceteris paribus']},'Ceteris paribus lets a model show the effect of one change at a time.']],
g:[
['circular flow','Spending and income in the circular flow',()=>{const w=R(20,80)*10,p=R(5,30)*10;
  return{q:`In a simple circular flow economy with no government, no saving and no foreign trade, firms pay households $${w} billion in wages and $${p} billion in rent, interest and profit, and households spend all their income. What is total household spending on goods and services, in billions of dollars?`,a:w+p,
  ex:`Every dollar firms pay households comes back as spending: ${w} + ${p} = ${w+p}.`}}],
['economic models','Using a simple linear model',()=>{const a=R(50,200),b=R(2,8),p=R(2,Math.floor(a/b/2));
  return{q:`A model says that a cinema sells Q = ${a} − ${b}P tickets a night when the price is P dollars, other things being equal. How many tickets does the model predict at a price of $${p}?`,a:a-b*p,ex:`Q = ${a} − ${b} × ${p} = ${a-b*p}.`}}]]},

{id:'1.4',t:'How to organize economies: an overview of economic systems',
q:[
['economic systems','In which kind of economy does the government decide what is produced, how and for whom? Answer traditional, command or market.',{w:['command','command economy','a command economy']},'In a command economy, central planners make the main production decisions.'],
['economic systems','In which kind of economy is behavior based mostly on custom and on how things were done in the past? Answer traditional, command or market.',{w:['traditional','traditional economy','a traditional economy']},'Traditional economies are often agricultural, with occupations passed down in families.'],
['economic systems','In which kind of economy do decisions come from people and firms choosing freely, guided by prices? Answer traditional, command or market.',{w:['market','market economy','a market economy']},'In a market economy, buyers and sellers coordinate through prices.'],
['economic systems','Most real economies combine markets with substantial government regulation and spending. What one-word name is given to such economies?',{w:['mixed','mixed economy','mixed economies']},'Every actual economy mixes elements of market and command.']],
g:[
['globalization','Exports as a share of GDP',()=>{const g=R(10,50)*100,s=R(5,60),x=g*s/100;
  return{q:`A country’s GDP is $${g} billion and its exports are worth $${x} billion. What are its exports as a percentage of GDP?`,a:s,ex:`${x}/${g} × 100 = ${s}%. A rising ratio across countries is one sign of globalization.`}}],
['globalization','Change in trade openness',()=>{const s1=R(5,30),s2=s1+R(2,20),g1=R(10,40)*100,g2=g1+R(2,20)*100;
  return{q:`In 1990 a country’s exports were $${g1*s1/100} billion with GDP of $${g1} billion. In 2020 its exports were $${g2*s2/100} billion with GDP of $${g2} billion. By how many percentage points did exports as a share of GDP change?`,a:s2-s1,
  ex:`1990: ${g1*s1/100}/${g1} = ${s1}%. 2020: ${g2*s2/100}/${g2} = ${s2}%. The change is ${s2} − ${s1} = ${s2-s1} percentage points.`}}]]});

// ---- Chapter 2 ----
SECS.push(
{id:'2.1',t:'How individuals make choices based on their budget constraint',
q:[
['opportunity cost','Kim is given a free ticket to a three-hour concert. Kim’s best alternative use of those three hours is a shift at work that pays $16 an hour. What is the opportunity cost, in dollars, of going to the concert?',{n:48},'The ticket costs nothing, but the time does: the best alternative given up is 3 × 16 = $48 of wages.','sup-194yjtm'],
['sunk cost','A cost that has already been paid and cannot be recovered, and so should not affect a decision about the future, is called what kind of cost? (One word.)',{w:['sunk','sunk cost','a sunk cost']},'Only the costs and benefits that still depend on the choice are relevant.'],
['utility','Economists use one word for the satisfaction or usefulness that a person gets from consuming a good. What is it?',{w:['utility']},'Utility is the benefit that consumers weigh against the opportunity cost of their choices.']],
g:[
['budget constraint','Points on a budget constraint',()=>{const pb=P([2,3,4,5]),pt=P([1,2,3,4]),x=R(1,6),y=R(1,8),M=pb*x+pt*y,x2=R(0,Math.floor(M/pb));const left=M-pb*x2,y2=Math.floor(left/pt);
  return{q:`Alphonso has $${M} a week to spend on burgers at $${pb} each and bus tickets at $${pt} each. If Alphonso buys ${x2} burgers, what is the largest whole number of bus tickets Alphonso can buy?`,a:y2,
  ex:`${x2} burgers cost ${pb*x2}, leaving ${left}. ${left}/${pt} = ${F(left/pt)}, so at most ${y2} tickets.`}}],
['opportunity cost,budget constraint','Opportunity cost from prices',()=>{const pt=P([1,2,4,5]),k=P([2,3,4,5,6]),pb=pt*k;
  return{q:`Burgers cost $${pb} and bus tickets cost $${pt}. With a fixed budget, what is the opportunity cost of one more burger, measured in bus tickets?`,a:k,ex:`One burger uses ${pb} dollars, which would buy ${pb}/${pt} = ${k} tickets.`}}],
['budget constraint','Slope of a budget line',()=>{const px=P([2,3,4,6,8]),py=P([1,2,4]);
  return{q:`A student’s budget line shows books (price $${px}) on the horizontal axis and coffees (price $${py}) on the vertical axis. What is the slope of the budget line? (A negative number, as a fraction or a decimal.)`,a:{n:-px/py,show:N(MATH.frac(-px,py))},
  ex:`Each extra book costs ${px}/${py} coffees, so the slope is −(price of books)/(price of coffees) = ${N(MATH.frac(-px,py))}.`}}]]},

{id:'2.2',t:'The production possibilities frontier and social choices',
q:[
['ppf,productive efficiency','An economy produces at a point inside its production possibilities frontier. Is this productively efficient or inefficient?',{w:['inefficient','productively inefficient','inefficiency']},'Inside the frontier, more of one good could be made without less of the other.'],
['ppf,allocative efficiency','A point on the frontier that is also the mix of goods society most wants is called allocatively what? (One word.)',{w:['efficient','allocatively efficient']},'Productive efficiency means being on the frontier; allocative efficiency means being at the best point on it.'],
['ppf,diminishing returns','A production possibilities frontier bowed outward from the origin reflects the law of what? (Two words: the law of ___ ___.)',{w:['diminishing returns','law of diminishing returns','diminishing marginal returns','the law of diminishing returns']},'Resources moved into a good are less and less suited to it, so each extra unit costs more of the other good.']],
g:[
['ppf,opportunity cost','Opportunity cost on a straight-line frontier',()=>{const x=P([10,20,25,40,50,100]),k=P([2,3,4,5]),y=x*k,s=R(0,1);
  return{q:`An economy can produce at most ${x} tractors (and no wheat) or at most ${y} tonnes of wheat (and no tractors), with a straight-line frontier. What is the opportunity cost of ${s?'one tractor, in tonnes of wheat':'one tonne of wheat, in tractors'}?`,a:s?k:{n:1/k,show:'1/'+k},
  ex:s?`Giving up all ${y} tonnes yields ${x} tractors, so one tractor costs ${y}/${x} = ${k} tonnes.`:`Giving up all ${x} tractors yields ${y} tonnes, so one tonne costs ${x}/${y} = 1/${k} of a tractor.`}}],
['ppf,opportunity cost,diminishing returns','Opportunity cost on a bowed frontier',()=>{const st=P([10,20,25]),d=[];let c=R(1,3);for(let i=0;i<4;i++){d.push(c*st);c+=R(1,3)}
  const ys=[0];d.forEach(v=>ys.push(ys.at(-1)+v));const Y=ys[4],pts=ys.map((v,i)=>[i*st,Y-v]),k=R(0,3);const L='ABCDE'[k],L2='ABCDE'[k+1];
  return{q:`A country’s production possibilities for health care (H) and education (E) are: ${pts.map((p,i)=>`${'ABCDE'[i]} (H ${p[0]}, E ${p[1]})`).join(', ')}. Moving from ${L} to ${L2}, what is the opportunity cost of each extra unit of health care, in units of education?`,a:d[k]/st,
  ex:`From ${L} to ${L2}, H rises by ${st} and E falls by ${d[k]}, so each unit of H costs ${d[k]}/${st} = ${F(d[k]/st)} units of E. The cost rises along the frontier, which is why it bows outward.`}}],
['comparative advantage,opportunity cost','Who has the comparative advantage?',()=>{let a,b,c,d;do{a=R(2,10);b=R(2,10);c=R(2,10);d=R(2,10)}while(a*d===b*c);const g=P(['shoes','refrigerators']),h=g==='shoes'?'refrigerators':'shoes',u=x=>x==='shoes'?'a pair of shoes':'a refrigerator';
  const oa=a/b,ob=c/d,w=oa<ob?'Atlantis':'Bentonia';
  return{q:`In Atlantis it takes ${a} hours of labor to make ${u(g)} and ${b} hours to make ${u(h)}. In Bentonia it takes ${c} hours to make ${u(g)} and ${d} hours to make ${u(h)}. Which country has the comparative advantage in ${g}? Answer Atlantis or Bentonia.`,
  a:{w:[w.toLowerCase()]},ex:`Making ${u(g)} uses hours that could make ${u(h)}: in Atlantis the opportunity cost is ${a}/${b} = ${F(oa)} units of ${h}, in Bentonia ${c}/${d} = ${F(ob)}. The lower opportunity cost, ${w}’s, is the comparative advantage.`}}]]},

{id:'2.3',t:'Confronting objections to the economic approach',
q:[
['positive and normative','A statement about what ought to be, which rests on a value judgment and cannot be settled by evidence alone, is called what kind of statement? Answer positive or normative.',{w:['normative']},'Normative statements say what should be; positive statements describe what is and can in principle be tested.'],
['positive and normative','A statement that describes the world as it is and could be tested against evidence is called what kind of statement? Answer positive or normative.',{w:['positive']},'Economists can argue about positive claims with data; normative claims also need values.']],
g:[
['positive and normative','Positive or normative?',()=>{const L=[['Raising the minimum wage will reduce employment of teenagers.','positive'],['The government should spend more on public schools.','normative'],['Unemployment was higher last year than the year before.','positive'],['Taxes on the rich are too low.','normative'],['A tax on sugary drinks reduces how many people buy them.','positive'],['It is unfair for landlords to raise rents during a housing shortage.','normative'],['Free trade raises average incomes in both trading countries.','positive'],['Society ought to protect farmers from foreign competition.','normative']],[s,w]=P(L);
  return{q:`Is this statement positive or normative? “${s}”`,a:{w:[w]},ex:w==='positive'?'It makes a claim about what is or will happen, which evidence could check, even if the claim turns out false.':'It says what should be, which depends on values.'}}],
['marginal analysis','Studying at the margin',()=>{const mb=[];let v=R(36,45);for(let i=0;i<6;i++){mb.push(v);v-=R(3,7)}const c=R(mb[5]+1,mb[1]-1);const h=mb.filter(x=>x>=c).length;
  return{q:`Each extra hour of studying for an exam raises Gita’s expected benefit by these amounts (in points of value): ${mb.join(', ')} for hours 1 to 6. Each hour costs Gita ${c} points of value in forgone work. How many hours should Gita study?`,a:h,
  ex:`Keep adding hours while the marginal benefit is at least the marginal cost of ${c}: hours with benefit ${mb.filter(x=>x>=c).join(', ')}. That is ${h} hours. Nobody need compute this literally; the model describes the comparison people make.`}}],
['opportunity cost','Choosing the best alternative',()=>{let jobs;do{jobs=[['a café shift',R(40,90)],['tutoring',R(40,90)],['delivery work',R(40,90)]]}while(new Set(jobs.map(j=>j[1])).size<3);const best=Math.max(...jobs.map(j=>j[1]));
  return{q:`Sam takes a free afternoon class. The alternatives Sam could have done that afternoon instead were: ${jobs.map(j=>`${j[0]} paying $${j[1]}`).join(', ')} (only one is possible). What is the opportunity cost of the class, in dollars?`,a:best,ex:`Only the best alternative forgone counts: $${best}, not the sum of all of them.`}}]]});

// ---- Chapter 3 ----
SECS.push(
{id:'3.1',t:'Demand, supply, and equilibrium in markets for goods and services',
q:[
['law of demand','By the law of demand, when the price of a good rises, other things being equal, what happens to the quantity demanded? Answer rise or fall.',{w:FALL},'Higher price, lower quantity demanded, which is why demand curves slope down.'],
['surplus and shortage','At a price above the equilibrium price, is there a surplus or a shortage?',{w:['surplus','a surplus','excess supply']},'Above equilibrium, quantity supplied exceeds quantity demanded, which pushes the price down.'],
['demand vs quantity demanded','A fall in the price of tea causes people to buy more tea. Is this a change in demand or a change in quantity demanded?',{w:['quantity demanded','a change in quantity demanded','change in quantity demanded']},'A price change moves along the demand curve; it does not shift it.']],
g:[
['equilibrium','Market equilibrium',()=>{let p=R(3,12),b=R(1,4),d=R(1,4),c=R(2,10),q=c+d*p;return{q:`Demand: Q = ${q+b*p} − ${b}P. Supply: Q = ${c} + ${d}P. Find the equilibrium price.`,a:p,ex:`${q+b*p} − ${b}P = ${c} + ${d}P gives P = ${q+b*p-c}/${b+d} = ${p}.`}}],
['equilibrium','Equilibrium quantity',()=>{const m=mkt();
  return{q:`In the market for pizzas, Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. What is the equilibrium quantity?`,a:m.q,ex:`Set ${m.a} − ${m.b}P = ${m.c} + ${m.d}P: P = ${m.a-m.c}/${m.b+m.d} = ${m.p}. Then Q = ${m.c} + ${m.d} × ${m.p} = ${m.q}.`}}],
['surplus and shortage,equilibrium','Size of a surplus or shortage',()=>{const m=mkt(),hi=R(0,1),p=hi?m.p+R(1,4):m.p-R(1,Math.min(4,m.p-1)),qd=m.a-m.b*p,qs=m.c+m.d*p;
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. At a price of ${p}, how large is the ${hi?'surplus (quantity supplied minus quantity demanded)':'shortage (quantity demanded minus quantity supplied)'}?`,a:Math.abs(qs-qd),
  ex:`At P = ${p}: Q<sub>d</sub> = ${qd}, Q<sub>s</sub> = ${qs}. ${hi?`Surplus = ${qs} − ${qd}`:`Shortage = ${qd} − ${qs}`} = ${Math.abs(qs-qd)}. The price is ${hi?'above':'below'} the equilibrium of ${m.p}.`}}]]},

{id:'3.2',t:'Shifts in demand and supply for goods and services',
q:[
['normal and inferior goods,shifts in demand and supply','Incomes rise. For an inferior good, does the demand curve shift right or left?',{w:['left','to the left','leftward','shifts left','demand left']},'For an inferior good, people buy less as their incomes rise, at every price.'],
['substitutes and complements','Goods that are consumed together, such as printers and ink, are called what? Answer substitutes or complements.',{w:['complements','complement','complementary goods']},'A rise in the price of one lowers demand for the other.'],
['substitutes and complements,shifts in demand and supply','The price of gasoline rises sharply. What happens to the demand curve for large gas-guzzling cars?'+SHQ,SH('demand','left'),'Gasoline and cars are complements, so the higher fuel price shifts car demand left.']],
g:[
['shifts in demand and supply','Which curve shifts?',()=>{const L=[['Consumers’ incomes rise, and restaurant meals are a normal good. What happens in the market for restaurant meals?','demand','right'],['The price of coffee, a substitute for tea, rises. What happens in the market for tea?','demand','right'],['The price of hamburger buns rises. What happens in the market for hamburger meat?','demand','left'],['Wages paid to workers in the shoe industry rise. What happens in the market for shoes?','supply','left'],['A new machine halves the cost of making solar panels. What happens in the market for solar panels?','supply','right'],['The government gives farmers a subsidy for each bushel of corn. What happens in the market for corn?','supply','right'],['A popular study reports that eggs are unhealthy. What happens in the market for eggs?','demand','left'],['A drought cuts the harvest of oranges. What happens in the market for oranges?','supply','left'],['The population of a city grows rapidly. What happens in the city’s market for housing rentals?','demand','right'],['A new tax is charged to producers on each pack of cigarettes they sell. What happens in the market for cigarettes?','supply','left']],[s,c,d]=P(L);
  return{q:s+SHQ,a:SH(c,d),ex:`This changes ${c==='demand'?'how much buyers want at each price':'the cost of producing, so how much sellers offer at each price'}, so the ${c} curve shifts ${d}.`}}],
['shifts in demand and supply','A shifted demand equation',()=>{const a=R(60,200),b=R(1,6),k=R(5,40),p=R(1,Math.floor(a/b/2)),up=R(0,1);
  return{q:`Demand for bicycles is Q = ${a} − ${b}P. A change in tastes ${up?'raises':'lowers'} the quantity demanded by ${k} at every price. How many bicycles are demanded at a price of ${p} after the change?`,a:a-b*p+(up?k:-k),
  ex:`The new demand is Q = ${up?a+k:a-k} − ${b}P. At P = ${p}: ${up?a+k:a-k} − ${b*p} = ${a-b*p+(up?k:-k)}.`}}],
['substitutes and complements','Substitutes or complements?',()=>{const L=[['butter and margarine','substitutes'],['tennis rackets and tennis balls','complements'],['trains and buses','substitutes'],['phones and phone cases','complements'],['coffee and tea','substitutes'],['cars and petrol','complements']],[s,w]=P(L);
  return{q:`Are ${s} substitutes or complements?`,a:{w:[w,w.slice(0,-1)]},ex:w==='substitutes'?'One can be used in place of the other, so a higher price for one raises demand for the other.':'They are used together, so a higher price for one lowers demand for the other.'}}]]},

{id:'3.3',t:'Changes in equilibrium price and quantity: the four-step process',
q:[
['changes in equilibrium,shifts in demand and supply','A frost destroys half the coffee crop. In the market for coffee, which curve shifts, and which way?'+SHQ,SH('supply','left'),'The frost reduces what sellers can offer at every price. Price rises and quantity falls, with buyers moving along an unchanged demand curve.','sup-1as1aj1'],
['changes in equilibrium','Demand and supply for a good both shift right at the same time. What happens to the equilibrium price? Answer rise, fall or ambiguous.',{w:AMB},'Higher demand pushes price up and higher supply pushes it down, so the result depends on which shift is larger. Quantity certainly rises.'],
['changes in equilibrium','Demand for a good shifts left while its supply shifts right. What happens to the equilibrium price? Answer rise, fall or ambiguous.',{w:FALL},'Both shifts push the price down; it is the quantity that is ambiguous here.']],
g:[
['changes in equilibrium','New equilibrium after a demand shift',()=>{const m=mkt(),dp=R(1,4),k=dp*(m.b+m.d),up=dp>=m.p-1?1:R(0,1);
  const a2=up?m.a+k:m.a-k,p2=up?m.p+dp:m.p-dp;
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. Then demand ${up?'rises':'falls'} by ${k} at every price. What is the new equilibrium price?`,a:p2,ex:`New demand ${a2} − ${m.b}P = ${m.c} + ${m.d}P gives P = ${a2-m.c}/${m.b+m.d} = ${p2} (it was ${m.p}).`}}],
['changes in equilibrium','New equilibrium after a supply shift',()=>{const m=mkt(),dp=R(1,3),k=dp*(m.b+m.d),c2=m.c-k,p2=m.p+dp,q2=m.a-m.b*p2;
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. Higher input costs reduce supply by ${k} units at every price. What is the new equilibrium quantity?`,a:q2,
  ex:`New supply: Q = ${N(c2)} + ${m.d}P. ${m.a} − ${m.b}P = ${N(c2)} + ${m.d}P gives P = ${p2}, so Q = ${m.a} − ${m.b*p2} = ${q2} (it was ${m.q}).`}}],
['changes in equilibrium','Direction of the change in price',()=>{const L=[['A new study shows that blueberries improve memory.','blueberries',1],['A machine that sorts blueberries cuts the cost of growing them.','blueberries',0],['Workers who pick strawberries win a large wage increase.','strawberries',1],['Incomes fall in a recession, and holidays abroad are a normal good.','holidays abroad',0]],[s,g,u]=P(L);
  return{q:`${s} What happens to the equilibrium price of ${g}? Answer rise or fall.`,a:{w:u?RISE:FALL},ex:u?'Demand shifts right or supply shifts left, and either one raises the price.':'Demand shifts left or supply shifts right, and either one lowers the price.'}}]]},

{id:'3.4',t:'Price ceilings and price floors',
q:[
['price controls','Demand for flats is Q<sub>d</sub> = 1000 − 2P and supply is Q<sub>s</sub> = 200 + 2P, with P the monthly rent in dollars. A rent ceiling of $150 is imposed. How many flats short is the market (quantity demanded minus quantity supplied)?',{n:200},'The equilibrium rent is 200, so the ceiling binds. At 150, Q<sub>d</sub> = 700 and Q<sub>s</sub> = 500: a shortage of 200, rationed by queues, waiting lists or connections. Sitting tenants can gain; the cost falls on those who cannot find a flat.','sup-ogg6ap'],
['price controls','A price ceiling is set above the equilibrium price. Is it binding or nonbinding?',{w:['nonbinding','non-binding','not binding','non binding']},'A ceiling only matters when it is below the price the market would reach.'],
['price controls','A legal minimum price, such as a minimum wage or a farm price support, is called a price what? (One word.)',{w:['floor','price floor','a price floor']},'A floor binds when set above equilibrium, and then causes a surplus.']],
g:[
['price controls,surplus and shortage','Shortage under a price ceiling',()=>{const m=mkt(),c=m.p-R(1,Math.min(5,m.p-1)),qd=m.a-m.b*c,qs=m.c+m.d*c;
  return{q:`The market for apartments has Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. The city sets a price ceiling of ${c}. How large is the shortage?`,a:qd-qs,
  ex:`Equilibrium P = ${m.p}, so the ceiling binds. At ${c}: Q<sub>d</sub> = ${qd}, Q<sub>s</sub> = ${qs}, shortage ${qd-qs}.`}}],
['price controls,surplus and shortage','Surplus under a price floor',()=>{const m=mkt(),f=m.p+R(1,5),qd=m.a-m.b*f,qs=m.c+m.d*f;
  return{q:`The market for milk has Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. The government guarantees farmers a price floor of ${f}. How large is the surplus?`,a:qs-qd,
  ex:`Equilibrium P = ${m.p}, so the floor binds. At ${f}: Q<sub>s</sub> = ${qs}, Q<sub>d</sub> = ${qd}, surplus ${qs-qd}.`}}],
['price controls','Quantity traded under a binding ceiling',()=>{const m=mkt(),c=m.p-R(1,Math.min(5,m.p-1)),qs=m.c+m.d*c;
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. A price ceiling of ${c} is imposed. How many units are actually bought and sold?`,a:qs,
  ex:`Below equilibrium (${m.p}), sellers decide how much changes hands: Q<sub>s</sub> = ${m.c} + ${m.d} × ${c} = ${qs}, less than the ${m.q} traded before.`}}]]},

{id:'3.5',t:'Demand, supply, and efficiency',
q:[
['social surplus','The sum of consumer surplus and producer surplus has a two-word name. What is it?',{w:['social surplus','total surplus','economic surplus']},'OpenStax calls it social surplus; it is largest at the competitive equilibrium when there are no externalities.'],
['consumer surplus','Ana would pay up to $40 for a concert ticket. Ana buys one for $25. What is Ana’s consumer surplus, in dollars?',{n:15},'Consumer surplus is willingness to pay minus price: 40 − 25.'],
['allocative efficiency,social surplus','In a competitive market with no externalities, is the equilibrium quantity allocatively efficient? Answer yes or no.',{w:YES},'At equilibrium the value to the marginal buyer equals the cost to the marginal seller, so social surplus is as large as it can be.']],
g:[
['consumer surplus','Consumer surplus at equilibrium',()=>{let b,d,q,a,c,p;do{b=R(1,4);d=R(1,4);q=R(2,15)*2;c=R(1,10);p=c+d*q;a=p+b*q}while(a>200);
  return{q:`Inverse demand is P = ${a} − ${b}Q and inverse supply is P = ${c} + ${d}Q. What is consumer surplus at the equilibrium?`,a:b*q*q/2,
  ex:`Equilibrium: ${a} − ${b}Q = ${c} + ${d}Q gives Q = ${q}, P = ${p}. Consumer surplus is the triangle ½ × ${q} × (${a} − ${p}) = ${b*q*q/2}.`}}],
['producer surplus','Producer surplus at equilibrium',()=>{let b,d,q,a,c,p;do{b=R(1,4);d=R(1,4);q=R(2,15)*2;c=R(1,10);p=c+d*q;a=p+b*q}while(a>200);
  return{q:`In a market with demand P = ${a} − ${b}Q and supply P = ${c} + ${d}Q, what is producer surplus at the equilibrium?`,a:d*q*q/2,
  ex:`Equilibrium Q = ${q}, P = ${p}. Producer surplus is the triangle between the price and the supply curve: ½ × ${q} × (${p} − ${c}) = ${d*q*q/2}.`}}],
['deadweight loss,social surplus','Deadweight loss of a quantity limit',()=>{let b,d,q,a,c,p,k;do{b=R(1,4);d=R(1,4);q=R(4,15)*2;c=R(1,10);p=c+d*q;a=p+b*q;k=R(1,q/2)*2}while(a>200);const q1=q-k,gap=(a-b*q1)-(c+d*q1);
  return{q:`Demand is P = ${a} − ${b}Q and supply is P = ${c} + ${d}Q. A quota limits sales to ${q1} units. What is the deadweight loss?`,a:k*gap/2,
  ex:`The equilibrium is Q = ${q}. At Q = ${q1}, buyers value the last unit at ${a-b*q1} and it costs ${c+d*q1} to make, a gap of ${gap}. The lost surplus is the triangle ½ × ${k} × ${gap} = ${k*gap/2}.`}}]]});

// ---- Chapter 4 ----
SECS.push(
{id:'4.1',t:'Demand and supply at work in labor markets',
q:[
['derived demand,labor markets','The demand for labor is called a derived demand. From the demand for what is it derived? (One word, or a short phrase.)',{w:['output','product','products','goods','goods and services','the product','the output','the goods','final product','the firm s output','what the workers make','what workers produce']},'Firms hire workers because people want what the workers make.'],
['labor markets,shifts in demand and supply','A new training program qualifies many more people to work as nurses. In the market for nurses, which curve shifts, and which way?'+SHQ,SH('supply','right'),'More qualified people are willing to work at each wage, so labor supply shifts right and the wage tends to fall.'],
['labor markets,shifts in demand and supply','Self-checkout machines replace many cashiers. In the market for cashiers, which curve shifts, and which way?'+SHQ,SH('demand','left'),'Technology that substitutes for a kind of labor reduces the demand for it.']],
g:[
['labor markets,equilibrium','Equilibrium wage',()=>{const m=mkt();
  return{q:`In a local labor market for baristas, labor demanded is L = ${m.a} − ${m.b}W and labor supplied is L = ${m.c} + ${m.d}W, with W the hourly wage in dollars. What is the equilibrium wage?`,a:m.p,ex:`${m.a} − ${m.b}W = ${m.c} + ${m.d}W gives W = ${m.a-m.c}/${m.b+m.d} = ${m.p}, with ${m.q} workers employed.`}}],
['minimum wage,price controls','Unemployment at a minimum wage',()=>{const m=mkt(),w=m.p+R(1,5),ld=m.a-m.b*w,ls=m.c+m.d*w;
  return{q:`Labor demand is L = ${m.a} − ${m.b}W and labor supply is L = ${m.c} + ${m.d}W. A minimum wage of ${w} is set. How many workers who want jobs at that wage cannot find one?`,a:ls-ld,
  ex:`The equilibrium wage is ${m.p}, so the floor binds. At ${w}: ${ls} want to work, firms hire ${ld}, leaving ${ls-ld} unemployed.`}}],
['labor markets,changes in equilibrium','Wage after a rise in labor demand',()=>{const m=mkt(),dw=R(1,4),k=dw*(m.b+m.d);
  return{q:`Labor demand is L = ${m.a} − ${m.b}W and supply is L = ${m.c} + ${m.d}W. Demand for the product rises, so firms want ${k} more workers at every wage. What is the new equilibrium wage?`,a:m.p+dw,
  ex:`New demand ${m.a+k} − ${m.b}W = ${m.c} + ${m.d}W gives W = ${m.a+k-m.c}/${m.b+m.d} = ${m.p+dw}.`}}]]},

{id:'4.2',t:'Demand and supply in financial markets',
q:[
['interest rates,financial markets','In the market for financial capital, what is the “price”? (Two words: the ___ rate.)',{w:['interest rate','the interest rate','interest','rate of interest']},'Borrowers pay the interest rate to use savers’ funds.'],
['financial markets','In the market for financial capital, are households who save on the demand side or the supply side?',{w:['supply','supply side','the supply side','suppliers']},'Savers supply funds; borrowers demand them.'],
['financial markets,changes in equilibrium','Firms become much more eager to borrow to build new factories. What happens to the equilibrium interest rate? Answer rise or fall.',{w:RISE},'Demand for financial capital shifts right, which raises the interest rate.']],
g:[
['financial markets,equilibrium','Equilibrium interest rate',()=>{const m=mkt();
  return{q:`In a market for loans, the quantity of funds demanded is Q = ${m.a} − ${m.b}r and the quantity supplied is Q = ${m.c} + ${m.d}r, with r the interest rate in percent. What is the equilibrium interest rate, in percent?`,a:m.p,ex:`${m.a} − ${m.b}r = ${m.c} + ${m.d}r gives r = ${m.a-m.c}/${m.b+m.d} = ${m.p}%.`}}],
['financial markets,price controls','Credit shortage under a usury law',()=>{const m=mkt(),c=m.p-R(1,Math.min(4,m.p-1)),qd=m.a-m.b*c,qs=m.c+m.d*c;
  return{q:`Loans demanded: Q = ${m.a} − ${m.b}r. Loans supplied: Q = ${m.c} + ${m.d}r (r in percent). A usury law caps the interest rate at ${c}%. How large is the excess demand for loans?`,a:qd-qs,
  ex:`The equilibrium rate is ${m.p}%, so the cap binds. At ${c}%: demanded ${qd}, supplied ${qs}, excess demand ${qd-qs}. Some would-be borrowers get no credit at all.`}}],
['interest rates','Interest on a credit card balance',()=>{const B=R(5,40)*100,r=P([12,15,18,20,24]);
  return{q:`A credit card carries ${r}% simple annual interest. If a balance of $${B} is left unpaid for one year, how much interest is owed, in dollars?`,a:B*r/100,ex:`${B} × ${r}/100 = ${B*r/100}.`}}]]},

{id:'4.3',t:'The market system as an efficient mechanism for information',
q:[
['prices as information','Prices in a market economy carry what, about scarcity and costs, to buyers and sellers? (One word.)',{w:['information']},'A rising price signals scarcity and encourages both conservation by buyers and extra production by sellers.'],
['prices as information,price controls','In planned economies with prices set below equilibrium, were goods more often in shortage or in surplus? Answer shortage or surplus.',{w:['shortage','shortages','a shortage']},'Prices held below equilibrium removed the signal that would have called forth more supply, so queues were common.'],
['price controls','A binding price ceiling often leads to illegal trading at higher prices. What colour is the name usually given to such a market? (One word.)',{w:['black','black market','a black market']},'Buyers who cannot get the good at the legal price may pay more on a black (or underground) market.']],
g:[
['prices as information','Supply response to a price signal',()=>{const c=R(0,30),d=R(2,8),p1=R(3,10),p2=p1+R(1,6);
  return{q:`Supply of corn is Q = ${c} + ${d}P. A shortage elsewhere raises the price from ${p1} to ${p2}. By how many units does the quantity supplied rise?`,a:d*(p2-p1),ex:`${d} × (${p2} − ${p1}) = ${d*(p2-p1)}. The higher price is the signal that calls forth the extra output.`}}],
['price controls,prices as information','The price a marginal buyer would pay',()=>{const m=mkt(),c=m.p-R(1,Math.min(4,m.p-1)),qs=m.c+m.d*c,pd=(m.a-qs)/m.b;
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. A price ceiling of ${c} is enforced. Only the quantity supplied at the ceiling is available. What is the highest price at which buyers would still demand all of that quantity (the price a black market could reach)? (To two decimal places if needed.)`,a:{n:pd,tol:.01},
  ex:`At the ceiling, Q<sub>s</sub> = ${qs}. Buyers demand ${qs} units when ${m.a} − ${m.b}P = ${qs}, so P = ${F(pd)}, well above the ceiling.`}}]]});

// ---- Chapter 5 ----
SECS.push(
{id:'5.1',t:'Price elasticity of demand and price elasticity of supply',
q:[
['elasticity','The price elasticity of demand for a good is 2.5 (as a positive number). Is demand elastic, inelastic or unit elastic?',{w:['elastic']},'An elasticity above 1 means quantity responds more than proportionally to price.'],
['elasticity','When the price elasticity of demand equals exactly 1, demand is called what? (Two words.)',{w:['unit elastic','unitary elastic','unit elasticity','unitary elasticity','unit','unitary']},'The percentage change in quantity equals the percentage change in price.']],
g:[
['elasticity','Elasticity',()=>{let p=R(1,5)*4,e=[.25,.5,1.5,2,.75][R(0,4)];return{q:`Price rises ${p}% and quantity demanded falls ${p*e}%. Give the price elasticity as a positive number.`,a:e,tol:.01,ex:`${p*e} ÷ ${p} = ${e}, so demand is ${e<1?'inelastic':'elastic'}.`}}],
['elasticity,midpoint method','Midpoint elasticity of demand',()=>{let p1,p2,q1,q2,e;do{p1=R(2,20);p2=p1+R(1,6);q1=R(20,200);q2=q1-R(2,Math.floor(q1*.8));e=((q1-q2)/((q1+q2)/2))/((p2-p1)/((p1+p2)/2))}while(e<.1||e>6);
  return{q:`When the price of a sandwich rises from $${p1} to $${p2}, the quantity demanded falls from ${q1} to ${q2} a day. Using the midpoint method, what is the price elasticity of demand (as a positive number, to two decimal places)?`,a:{n:e,tol:.011},
  ex:`%ΔQ = ${q1-q2}/${F((q1+q2)/2)} = ${F(100*(q1-q2)/((q1+q2)/2))}%. %ΔP = ${p2-p1}/${F((p1+p2)/2)} = ${F(100*(p2-p1)/((p1+p2)/2))}%. Elasticity = ${F(e)}, so demand is ${e>1?'elastic':'inelastic'}.`}}],
['elasticity of supply,midpoint method','Midpoint elasticity of supply',()=>{let p1,p2,q1,q2,e;do{p1=R(2,20);p2=p1+R(1,6);q1=R(20,200);q2=q1+R(2,150);e=((q2-q1)/((q1+q2)/2))/((p2-p1)/((p1+p2)/2))}while(e<.1||e>6);
  return{q:`When the price of strawberries rises from $${p1} to $${p2} a box, the quantity supplied rises from ${q1} to ${q2} boxes. Using the midpoint method, what is the price elasticity of supply (to two decimal places)?`,a:{n:e,tol:.011},
  ex:`%ΔQ = ${q2-q1}/${F((q1+q2)/2)}, %ΔP = ${p2-p1}/${F((p1+p2)/2)}. Elasticity = ${F(e)}, so supply is ${e>1?'elastic':'inelastic'}.`}}],
['elasticity','Quantity change from an elasticity',()=>{const e=P([.2,.4,.5,.8,1.2,1.5,2,2.5]),x=P([2,4,5,10]);
  return{q:`The price elasticity of demand for bus rides is ${e}. If the fare rises by ${x}%, by about what percent does the number of rides fall?`,a:{n:e*x,tol:.01},ex:`%ΔQ ≈ elasticity × %ΔP = ${e} × ${x} = ${F(e*x)}%.`}}]]},

{id:'5.2',t:'Polar cases of elasticity and constant elasticity',
q:[
['polar elasticities','A vertical demand curve, where quantity demanded does not change at all with price, is called perfectly what? Answer elastic or inelastic.',{w:['inelastic','perfectly inelastic']},'Its elasticity is 0.'],
['polar elasticities','A horizontal supply curve, where any rise in price would make quantity jump without limit, is called perfectly what? Answer elastic or inelastic.',{w:['elastic','perfectly elastic']},'Its elasticity is infinite.'],
['polar elasticities','What is the price elasticity of a perfectly inelastic demand curve? Give a number.',{n:0},'Quantity does not respond, so %ΔQ is 0 whatever the price change.'],
['polar elasticities','Along a certain demand curve, price times quantity is the same at every point. What is its price elasticity, as a positive number?',{n:1},'Constant total spending means each percent rise in price cuts quantity by the same percent: constant unitary elasticity.']],
g:[
['elasticity,linear demand','Elasticity at a point on a straight-line demand curve',()=>{let a,b,p,q;do{b=R(1,5);p=R(2,20);q=R(5,100);a=q+b*p}while(a>300);
  return{q:`Demand is Q = ${a} − ${b}P. What is the point price elasticity of demand at P = ${p} (as a positive number, to two decimal places)?`,a:{n:b*p/q,tol:.011},
  ex:`Elasticity = (ΔQ/ΔP) × P/Q = ${b} × ${p}/${q} = ${F(b*p/q)}. On a straight line the slope is constant but P/Q changes, so elasticity changes along the curve.`}}],
['elasticity,linear demand','Where a straight-line demand curve is unit elastic',()=>{const b=R(1,6),p=R(3,30),a=2*b*p;
  return{q:`Demand is Q = ${a} − ${b}P. At what price is demand unit elastic?`,a:p,ex:`Elasticity b·P/Q = ${b}P/(${a} − ${b}P) = 1 when ${b}P = ${a} − ${b}P, so P = ${a}/${2*b} = ${p}, the midpoint of the line.`}}]]},

{id:'5.3',t:'Elasticity and pricing',
q:[
['elasticity and revenue','Demand for a medicine has price elasticity 0.4. If its price rises by 10%, does total revenue from selling it rise, fall or stay unchanged?',{w:RISE},'Demand is inelastic: quantity falls by about 4%, less than the 10% rise in price, so revenue rises.','sup-m5uqb0'],
['tax incidence,elasticity','The price elasticity of demand for a good is 0.2 and its price elasticity of supply is 1.8. What share of a small per-unit tax is borne by buyers? (A decimal.)',{n:.9},'Buyers’ share is E<sub>s</sub>/(E<sub>s</sub> + E<sub>d</sub>) = 1.8/2 = 0.9. The less elastic side bears more, whoever legally pays the tax.','sup-1ht8kmo'],
['elasticity and revenue','A theater faces elastic demand and wants more revenue. Should it raise or lower its ticket price? Answer raise or lower.',{w:['lower','lower it','lower the price','cut','cut it','decrease','reduce']},'With elastic demand, a price cut raises quantity by a larger percentage, so revenue rises.'],
['tax incidence,elasticity','Producers can pass most of a cost increase on to consumers when demand is elastic or inelastic?',{w:['inelastic']},'If buyers barely respond, sellers can raise the price without losing many sales.']],
g:[
['elasticity and revenue','Change in total revenue',()=>{const p1=R(2,20),p2=p1+R(1,8),q1=R(20,200),q2=q1-R(1,Math.floor(q1/2));
  return{q:`A shop raises the price of a phone case from $${p1} to $${p2}, and sales fall from ${q1} to ${q2} a week. By how much does weekly total revenue change, in dollars? (Negative if it falls.)`,a:p2*q2-p1*q1,
  ex:`Revenue goes from ${p1} × ${q1} = ${p1*q1} to ${p2} × ${q2} = ${p2*q2}, a change of ${N(p2*q2-p1*q1)}. ${p2*q2>p1*q1?'Revenue rose, so demand was inelastic over this range.':p2*q2<p1*q1?'Revenue fell, so demand was elastic over this range.':'Revenue did not change: unit elastic.'}`}}],
['tax incidence','Tax burden from elasticities',()=>{const es=P([.5,1,1.5,2,3]),ed=P([.5,1,1.5,2,3]),t=P([1,2,4,5,10]),b=t*es/(es+ed),seller=R(0,1);
  return{q:`A tax of $${t} per unit is placed on a good with price elasticity of demand ${ed} and price elasticity of supply ${es}. About how much of the tax per unit is borne by ${seller?'sellers':'buyers'}, in dollars? (To two decimal places.)`,a:{n:seller?t-b:b,tol:.011},
  ex:`Buyers bear E<sub>s</sub>/(E<sub>s</sub> + E<sub>d</sub>) = ${es}/${es+ed} of it: ${F(b)}. Sellers bear the rest: ${F(t-b)}.`}}]]},

{id:'5.4',t:'Elasticity in areas other than price',
q:[
['income elasticity,normal and inferior goods','A good’s income elasticity of demand is negative. Is it a normal good or an inferior good?',{w:['inferior','inferior good','an inferior good']},'People buy less of it as their incomes rise.'],
['cross-price elasticity,substitutes and complements','The cross-price elasticity of demand between two goods is positive. Are they substitutes or complements?',{w:['substitutes','substitute']},'A rise in the price of one raises demand for the other.']],
g:[
['income elasticity','Income elasticity of demand',()=>{const x=P([2,4,5,10,20]),e=P([-1.5,-.5,.25,.5,1,1.5,2]),y=e*x;
  return{q:`Incomes rise by ${x}% and the quantity of ${e<0?'instant noodles':'restaurant meals'} demanded ${y<0?'falls':'rises'} by ${F(Math.abs(y))}%. What is the income elasticity of demand?`,a:{n:e,tol:.01},
  ex:`${N(F(y))}/${x} = ${N(F(e))}. It is ${e<0?'negative, so the good is inferior':'positive, so the good is normal'}.`}}],
['cross-price elasticity','Cross-price elasticity of demand',()=>{const x=P([5,10,20]),e=P([-1,-.6,-.4,.3,.5,.8,1.2]),y=e*x,c=e>0;
  return{q:`The price of ${c?'butter':'printers'} rises ${x}%, and the quantity of ${c?'margarine':'ink cartridges'} demanded ${y<0?'falls':'rises'} by ${F(Math.abs(y))}%. What is the cross-price elasticity of demand for ${c?'margarine':'ink'} with respect to the price of ${c?'butter':'printers'}?`,a:{n:e,tol:.01},
  ex:`${N(F(y))}/${x} = ${N(F(e))}. ${c?'Positive: the goods are substitutes.':'Negative: the goods are complements.'}`}}],
['labor supply elasticity','Elasticity of labor supply',()=>{const x=P([4,5,8,10,20]),e=P([.1,.2,.25,.5,.75,1.5]),y=e*x;
  return{q:`Wages rise by ${x}% and the hours that workers are willing to supply rise by ${F(y)}%. What is the wage elasticity of labor supply?`,a:{n:e,tol:.01},ex:`${F(y)}/${x} = ${F(e)}.`}}]]});

// ---- Chapter 6 ----
const tu=v=>v.reduce((o,x)=>(o.push(o.at(-1)+x),o),[0]);
SECS.push(
{id:'6.1',t:'Consumption choices',
q:[
['marginal utility','The extra utility from consuming one more unit of a good has a two-word name. What is it?',{w:['marginal utility']},'Choices at the margin compare the marginal utility of a unit with what it costs.'],
['marginal utility','By the law of diminishing marginal utility, as a person consumes more units of a good, what happens to the marginal utility of each extra unit? Answer rise or fall.',{w:FALL},'The first slice of pizza is worth more to you than the fifth.'],
['utility maximization','At a utility-maximizing choice, how does marginal utility per dollar compare across the goods bought? Answer equal or unequal.',{w:['equal','the same','same','equal across goods','they are equal']},'If one good gave more utility per dollar, moving a dollar to it would raise total utility.']],
g:[
['marginal utility','Marginal utility from total utility',()=>{const mu=[];let v=R(18,30);for(let i=0;i<5;i++){mu.push(v);v-=R(1,5)}const T=tu(mu).slice(1),k=R(2,5);
  return{q:`José’s total utility from 1, 2, 3, 4 and 5 movies a month is ${T.join(', ')}. What is the marginal utility of the ${['','first','second','third','fourth','fifth'][k]} movie?`,a:mu[k-1],ex:`MU = TU(${k}) − TU(${k-1}) = ${T[k-1]} − ${k>1?T[k-2]:0} = ${mu[k-1]}.`}}],
['marginal utility,utility maximization','Marginal utility per dollar',()=>{const p=P([2,4,5,8]),m=R(2,12)*p;
  return{q:`The fourth T-shirt adds ${m} units of utility and costs $${p}. What is its marginal utility per dollar?`,a:m/p,ex:`${m}/${p} = ${m/p}.`}}],
['utility maximization,marginal utility','The utility-maximizing bundle',()=>{for(;;){const px=P([1,2,3]),py=P([1,2,3]),mk=(p)=>{const o=[];let v=R(6,12)*p;for(let i=0;i<6;i++){o.push(v);v-=R(1,3)*p;if(v<=0)v=p}return o};
  const mx=mk(px),my=mk(py),Tx=tu(mx),Ty=tu(my),B=R(6,14);let best=-1,bx=[],by=0;
  for(let x=0;x<=6;x++)for(let y=0;y<=6;y++){if(px*x+py*y>B)continue;const u=Tx[x]+Ty[y];if(u>best){best=u;bx=[[x,y]]}else if(u===best)bx.push([x,y])}
  if(bx.length!==1||px*bx[0][0]+py*bx[0][1]<B-Math.min(px,py)+1)continue;const[x,y]=bx[0];
  return{q:`Lee has $${B} for snacks: apples at $${px} each and bananas at $${py} each. The marginal utilities of the 1st to 6th apple are ${mx.join(', ')}, and of the 1st to 6th banana are ${my.join(', ')}. How many apples should Lee buy to maximize total utility?`,a:x,
  ex:`Compare marginal utility per dollar and check the affordable bundles. Apples give ${mx.map(v=>F(v/px)).join(', ')} per dollar; bananas ${my.map(v=>F(v/py)).join(', ')}. The best affordable bundle is ${x} apples and ${y} bananas, with total utility ${best}.`}}}]]},

{id:'6.2',t:'How changes in income and prices affect consumption choices',
q:[
['income and substitution effects','The price of a good falls. Does the substitution effect lead the consumer to buy more or less of it? Answer more or less.',{w:['more']},'The good is now cheaper relative to others, so the consumer substitutes toward it.'],
['income and substitution effects,normal and inferior goods','The price of a normal good falls, which raises the consumer’s buying power. Does this income effect lead them to buy more or less of it? Answer more or less.',{w:['more']},'For a normal good both effects point the same way, so the demand curve slopes down.'],
['normal and inferior goods','A student’s income rises and the student buys fewer packets of instant noodles. Is instant noodles a normal or an inferior good for this student?',{w:['inferior','inferior good','an inferior good']},'Quantity bought falls as income rises.']],
g:[
['budget constraint','A budget line after an income change',()=>{const p=P([2,4,5,10]),M=R(5,30)*p,k=R(1,10)*p;
  return{q:`Maya spends the whole budget on books and films. A book costs $${p}. Maya’s budget rises from $${M} to $${M+k}. What is the most books Maya can now buy, buying no films?`,a:(M+k)/p,ex:`The budget line shifts out in parallel: (${M} + ${k})/${p} = ${(M+k)/p}.`}}],
['budget constraint,income and substitution effects','Buying power after a price fall',()=>{const M=P([60,120,240]),p1=P([10,12,15,20,30]),p2=P([4,5,6,8]),q1=M/p1,q2=M/p2;
  return{q:`A consumer has $${M} and spends it all on concerts. The price of a concert falls from $${p1} to $${F(p2)}. How many more concerts can the same budget now buy? (To two decimal places if needed.)`,a:{n:q2-q1,tol:.01},
  ex:`${M}/${F(p2)} − ${M}/${p1} = ${F(q2)} − ${F(q1)} = ${F(q2-q1)}. The fall in price raises buying power: this is the source of the income effect.`}}],
['income and substitution effects','Deriving a point of the demand curve',()=>{const s=P([.2,.25,.4,.5]),M=R(2,10)*100,p=P([5,10,20,25]);
  return{q:`Ravi always spends ${s*100}% of a $${M} budget on coffee. How many cups does Ravi buy when a cup costs $${p}? (To two decimal places if needed.)`,a:{n:s*M/p,tol:.01},ex:`Spending ${s*M}/${p} = ${F(s*M/p)} cups. Repeating this at other prices traces out Ravi’s demand curve.`}}]]},

{id:'6.3',t:'Behavioral economics: an alternative framework for consumer choice',
q:[
['behavioral economics','People tend to feel a loss more strongly than a gain of the same size. What is this tendency called? (Two words.)',{w:['loss aversion']},'Kahneman and Tversky found losses weigh roughly twice as much as equal gains.'],
['behavioral economics','Treating money differently depending on where it came from or what it is earmarked for (a tax refund as “fun money”, say) is called what? (Two words.)',{w:['mental accounting']},'Standard theory says a dollar is a dollar; people often behave otherwise.'],
['behavioral economics','Judgments pulled toward an initial number that was offered first, even an irrelevant one, show what effect? (One word.)',{w:['anchoring','anchor','anchoring effect','the anchoring effect']},'An opening price in a negotiation is a common anchor.'],
['behavioral economics','Valuing an item more highly simply because you already own it is called the what effect? (One word.)',{w:['endowment','endowment effect','the endowment effect']},'In experiments, owners demand more to give up a mug than non-owners would pay for it.'],
['behavioral economics','Which economist won the 2017 Nobel Prize for contributions to behavioral economics? (Full name.)',{w:['richard thaler','thaler','richard h thaler']},'Richard Thaler, whose work includes mental accounting and “nudges”.']],
g:[
['behavioral economics,interest rates','Implied impatience',()=>{const x=R(5,20)*10,r=P([5,10,20,25,50]),y=x*(1+r/100);
  return{q:`A person is just indifferent between $${x} today and $${y} one week from now. What weekly rate of return, in percent, does this imply?`,a:r,
  ex:`(${y} − ${x})/${x} = ${r}% a week, an enormous annual rate. Such strong preference for the present, often reversed when both dates are far off, is what behavioral economists call present bias.`}}]]});

// ---- Final exam: problems that appear in no quiz ----
const FIN={q:[
['tax incidence','A tax of $2 per unit is put on a good. The price buyers pay rises from $10 to $11.50. What fraction of the tax do sellers bear? (A decimal.)',{n:.25},'Buyers bear 1.50 of the 2; sellers receive 10 − 0.50 = 9.50 after tax, so they bear 0.50/2 = 0.25.'],
['elasticity,changes in equilibrium','Supply of a good shifts left by the same amount in two markets. The price rises more in the market where demand is more elastic or less elastic?',{w:['less elastic','less','inelastic','the less elastic one','more inelastic']},'With less elastic demand, buyers keep buying, so the price must rise further to clear the market.'],
['positive and normative','An economist says: “A ten percent tax on sugary drinks would cut their sales by about five percent.” Is that claim positive or normative?',{w:['positive']},'It predicts an effect that evidence could check; it makes no judgment about whether the tax is good.'],
['micro and macro','Which branch of economics studies why the price of avocados rose while the price of bananas fell? Answer micro or macro.',{w:['micro','microeconomics']},'Relative prices in particular markets are microeconomics.'],
['economic systems','Before 1991 the Soviet Union set output targets for factories through a central plan. Which of the three kinds of economy was it closest to? Answer traditional, command or market.',{w:['command','command economy']},'Central planning is the defining feature of a command economy.'],
['behavioral economics','A shopper will drive 15 minutes to save $5 on a $15 calculator but not to save $5 on a $125 jacket. Which behavioral idea explains treating the same $5 differently? (Two words.)',{w:['mental accounting']},'Each purchase is judged in its own mental account, relative to its price, though the $5 saved is the same.'],
['circular flow,labor markets','In the circular flow diagram, wages flow from firms to households in exchange for what? (One word.)',{w:['labor','labour','work']},'Households supply labor in the labor market and are paid wages.'],
['derived demand,labor markets','Demand for new houses collapses. What happens to the demand curve for carpenters?'+SHQ,SH('demand','left'),'Labor demand is derived from demand for output, so the demand for carpenters shifts left.'],
['economies of scale','A plant costs $1,000,000 a year to run however much it makes, plus $2 for each unit. What is its average cost per unit at 500,000 units a year, in dollars?',{n:4},'1,000,000/500,000 + 2 = 4. At 250,000 units it would be 6: larger output lowers average cost.'],
['income and substitution effects,normal and inferior goods','The price of an inferior good falls. Does the income effect alone lead the consumer to buy more or less of it?',{w:['less']},'The price fall raises real income, and with more income people buy less of an inferior good. The substitution effect still pushes the other way.']],
g:[
['tax incidence,equilibrium','Price buyers pay after a per-unit tax',()=>{const b=R(1,4),d=R(1,4),t=R(1,6),ps=R(3,15),pb=ps+t,q=R(10,60),A=q+b*pb,c=q-d*ps;
  return{q:`Demand is Q = ${A} − ${b}P and, before any tax, supply is Q = ${N(c)} + ${d}P. A tax of $${t} per unit is then charged to sellers, so in terms of the price P that buyers pay, supply becomes Q = ${N(c)} + ${d===1?'':d}(P − ${t}). What price do buyers pay?`,a:pb,
  ex:`${A} − ${b}P = ${N(c)} + ${d===1?'':d}(P − ${t}) gives ${b+d}P = ${A-c+d*t}, so P = ${pb}. Sellers keep ${ps}, and ${q} units are sold.`}}],
['elasticity,equilibrium','Elasticity of demand at the equilibrium',()=>{const m=mkt();
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. What is the price elasticity of demand at the market equilibrium (as a positive number, to two decimal places)?`,a:{n:m.b*m.p/m.q,tol:.011},
  ex:`Equilibrium P = ${m.p}, Q = ${m.q}. Elasticity = ${m.b} × ${m.p}/${m.q} = ${F(m.b*m.p/m.q)}.`}}],
['changes in equilibrium,shifts in demand and supply','Both curves shift',()=>{const m=mkt(),kd=R(1,6)*(m.b+m.d),ks=R(1,6)*(m.b+m.d),p2=(m.a+kd-m.c-ks)/(m.b+m.d),q2=m.c+ks+m.d*p2;if(p2<1)return{q:`Q<sub>d</sub> = 50 − P, Q<sub>s</sub> = 10 + P. Demand rises by 6 and supply by 2 at every price. Give the new equilibrium price and quantity, separated by a comma.`,a:{l:[22,34]},ex:`56 − P = 12 + P gives P = 22, Q = 34.`};
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. Then demand rises by ${kd} and supply rises by ${ks} at every price. Give the new equilibrium price and quantity, separated by a comma.`,a:{l:[p2,q2]},
  ex:`${m.a+kd} − ${m.b}P = ${m.c+ks} + ${m.d}P gives P = ${p2}, and Q = ${q2}. (Before: P = ${m.p}, Q = ${m.q}.) With both curves shifting right, quantity rises; the price rises if the demand shift is larger, falls if the supply shift is larger, and stays put if they are equal.`}}],
['comparative advantage,ppf','Gains from specializing',()=>{let a,b,c,d;do{a=R(2,8)*5;b=R(2,8)*5;c=R(2,8)*5;d=R(2,8)*5}while(a*d===b*c||Math.abs(a/b-c/d)<.2);const xa=a/b>c/d;
  // country A can make a units of X or b units of Y in a day (per worker); likewise B. Each has 1 worker-day.
  return{q:`In one day, a worker in Arland can make ${a} kg of cheese or ${b} litres of wine; a worker in Borland can make ${c} kg of cheese or ${d} litres of wine. Each country has one worker. If each country specializes completely in the good in which it has a comparative advantage, how many kg of cheese are made in total?`,a:xa?a:c,
  ex:`Opportunity cost of 1 kg of cheese: Arland ${b}/${a} = ${F(b/a)} litres, Borland ${d}/${c} = ${F(d/c)} litres. ${xa?'Arland':'Borland'} gives up less wine per kg, so it makes all the cheese: ${xa?a:c} kg (and the other makes ${xa?d:b} litres of wine).`}}],
['budget constraint,opportunity cost','Affordable bundles after a price rise',()=>{const px=P([2,3,4]),py=P([1,2,5]),x=R(2,6),y=R(2,8),M=px*x+py*y,px2=px+R(1,3),y2=Math.floor((M-px2*x)/py);if(M-px2*x<0)return{q:`A student has $40 for lunches ($4) and coffees ($2). Lunches go up to $6. If the student still buys 5 lunches, how many coffees can they buy?`,a:5,ex:`40 − 30 = 10, and 10/2 = 5.`};
  return{q:`Dana had just enough to buy ${x} lunches at $${px} and ${y} coffees at $${py}, spending the whole budget. The lunch price rises to $${px2}. If Dana still buys ${x} lunches, what is the largest whole number of coffees Dana can buy?`,a:y2,
  ex:`Budget = ${px*x} + ${py*y} = ${M}. After ${x} lunches at ${px2}: ${M-px2*x} left, which buys ${y2} coffees.`}}],
['price controls,prices as information','Rent control: quantity and black-market price',()=>{const m=mkt(),c=m.p-R(1,Math.min(4,m.p-1)),qs=m.c+m.d*c,pd=(m.a-qs)/m.b;if(Math.abs(pd*4-Math.round(pd*4))>1e-9)return{q:`Q<sub>d</sub> = 120 − 2P and Q<sub>s</sub> = 20 + 3P. A ceiling of 16 is imposed. Give the quantity traded and the highest price buyers would pay for that quantity, separated by a comma.`,a:{l:[68,26]},ex:`Q<sub>s</sub>(16) = 68. 120 − 2P = 68 gives P = 26.`};
  return{q:`Q<sub>d</sub> = ${m.a} − ${m.b}P and Q<sub>s</sub> = ${m.c} + ${m.d}P. A ceiling of ${c} is imposed. Give the quantity traded, then the highest price buyers would pay for that quantity, separated by a comma.`,a:{l:[qs,pd]},
  ex:`Q<sub>s</sub>(${c}) = ${qs}. Buyers would pay up to P where ${m.a} − ${m.b}P = ${qs}: P = ${F(pd)}.`}}],
['deadweight loss,price controls','Surplus lost to a price floor',()=>{let b,d,q,a,c,p,k;do{b=R(1,4);d=R(1,4);q=R(4,15)*2;c=R(1,10);p=c+d*q;a=p+b*q;k=R(1,q/2)*2}while(a>200);const f=a-b*(q-k),gap=f-(c+d*(q-k));
  return{q:`Inverse demand is P = ${a} − ${b}Q and inverse supply is P = ${c} + ${d}Q. A price floor of ${f} is set, and only what buyers want at that price is sold. What is the deadweight loss?`,a:k*gap/2,
  ex:`At ${f}, buyers want ${q-k} units (from ${a} − ${b}Q = ${f}), against ${q} at equilibrium. At Q = ${q-k}, the supply price is ${c+d*(q-k)}, so the gap is ${gap}. DWL = ½ × ${k} × ${gap} = ${k*gap/2}.`}}],
['minimum wage,labor markets','Jobs lost to a minimum wage',()=>{const m=mkt(),w=m.p+R(1,5),ld=m.a-m.b*w;
  return{q:`Labor demand is L = ${m.a} − ${m.b}W and labor supply is L = ${m.c} + ${m.d}W. Compared with the market equilibrium, how many fewer workers are employed when a minimum wage of ${w} is enforced?`,a:m.q-ld,
  ex:`Equilibrium employment is ${m.q} at W = ${m.p}. At ${w}, firms hire ${ld}, so ${m.q-ld} fewer jobs. (Unemployment is larger, since more people also want to work at ${w}.)`}}],
['elasticity and revenue,linear demand','Revenue-maximizing price',()=>{const b=R(1,5),p=R(4,25),a=2*b*p;
  return{q:`A museum faces demand Q = ${a} − ${b}P for tickets. Which ticket price maximizes total revenue, and what is that revenue? Give both, separated by a comma.`,a:{l:[p,p*b*p]},
  ex:`Revenue P(${a} − ${b}P) is largest where demand is unit elastic, at P = ${a}/${2*b} = ${p}. Q = ${a-b*p}, so revenue = ${p*(a-b*p)}.`}}],
['cross-price elasticity,midpoint method','Cross-price elasticity by the midpoint method',()=>{let p1,p2,q1,q2,e;do{p1=R(2,12);p2=p1+R(1,5);q1=R(20,120);q2=q1+R(-15,30);e=((q2-q1)/((q1+q2)/2))/((p2-p1)/((p1+p2)/2))}while(Math.abs(e)<.1||q2===q1);
  return{q:`When the price of good A rises from ${p1} to ${p2}, the quantity of good B bought changes from ${q1} to ${q2}. Using the midpoint method, what is the cross-price elasticity of demand for B with respect to A’s price (to two decimal places, with its sign)?`,a:{n:e,tol:.011},
  ex:`%ΔQ<sub>B</sub> = ${q2-q1}/${F((q1+q2)/2)}, %ΔP<sub>A</sub> = ${p2-p1}/${F((p1+p2)/2)}, giving ${N(F(e))}: ${e>0?'substitutes':'complements'}.`}}],
['financial markets,price controls','Loans made under an interest-rate cap',()=>{const m=mkt(),c=m.p-R(1,Math.min(4,m.p-1)),qs=m.c+m.d*c;
  return{q:`Funds demanded: Q = ${m.a} − ${m.b}r. Funds supplied: Q = ${m.c} + ${m.d}r (r in percent). A cap holds the interest rate at ${c}%. How many fewer funds are lent than at the market equilibrium?`,a:m.q-qs,
  ex:`Equilibrium lending: ${m.q} at ${m.p}%. At ${c}%, savers supply ${qs}, so lending falls by ${m.q-qs}.`}}],
['ppf,opportunity cost','Total cost of a move along a frontier',()=>{const st=P([5,10]),d=[];let c=R(1,3);for(let i=0;i<4;i++){d.push(c*st);c+=R(1,2)}const ys=[0];d.forEach(v=>ys.push(ys.at(-1)+v));const Y=ys[4],i=R(0,1),j=i+R(2,3);
  return{q:`A society can produce these combinations of rockets (R) and food (F): ${ys.map((v,k)=>`(R ${k*st}, F ${Y-v})`).join(', ')}. Starting at ${i*st} rockets, how many units of food in all must be given up to produce ${j*st} rockets?`,a:ys[j]-ys[i],
  ex:`Food falls from ${Y-ys[i]} to ${Y-ys[j]}: ${ys[j]-ys[i]} units. Each successive batch of rockets costs more food.`}}],
['utility maximization,marginal utility','Total utility at the best bundle',()=>{for(;;){const px=P([1,2]),py=P([2,3]),mk=(p)=>{const o=[];let v=R(5,10)*p;for(let i=0;i<5;i++){o.push(v);v-=R(1,3)*p;if(v<=0)v=p}return o};
  const mx=mk(px),my=mk(py),Tx=tu(mx),Ty=tu(my),B=R(6,12);let best=-1,n=0,bb;for(let x=0;x<=5;x++)for(let y=0;y<=5;y++){if(px*x+py*y>B)continue;const u=Tx[x]+Ty[y];if(u>best){best=u;n=1;bb=[x,y]}else if(u===best)n++}
  if(n!==1)continue;
  return{q:`With $${B}, Omar buys pens ($${px} each) and notebooks ($${py} each). Marginal utilities of the 1st to 5th pen: ${mx.join(', ')}. Of the 1st to 5th notebook: ${my.join(', ')}. What is the highest total utility Omar can reach?`,a:best,
  ex:`The best affordable bundle is ${bb[0]} pens and ${bb[1]} notebooks: ${Tx[bb[0]]} + ${Ty[bb[1]]} = ${best}. Check the bundles that use the budget: at the best one, no swap of a pen for notebooks (or back) that stays within budget raises utility.`}}}],
['income elasticity,normal and inferior goods','Normal or inferior, from the data',()=>{const i1=R(30,60)*1000,di=R(2,8)*1000,q1=R(10,40),up=R(0,1),q2=up?q1+R(1,8):q1-R(1,8);
  return{q:`When a family’s income rises from $${i1} to $${i1+di}, the number of times it eats out a year goes from ${q1} to ${q2}. Is eating out a normal or an inferior good for this family?`,a:{w:up?['normal','normal good','a normal good']:['inferior','inferior good','an inferior good']},
  ex:`Quantity ${up?'rises':'falls'} as income rises, so the income elasticity is ${up?'positive: a normal good':'negative: an inferior good'}.`}}],
['consumer surplus','Consumer surplus gained from a price cut',()=>{const b=P([1,2]),p1=R(10,20),p2=p1-R(2,6),a=p1+R(5,20);const q1=(a-p1)/b,q2=(a-p2)/b,g=(p1-p2)*(q1+q2)/2;
  return{q:`Inverse demand for a ferry crossing is P = ${a} − ${b}Q. The fare falls from ${p1} to ${p2}. By how much does consumer surplus rise?`,a:g,
  ex:`Quantity rises from ${F(q1)} to ${F(q2)}. The gain is the trapezoid (${p1} − ${p2}) × (${F(q1)} + ${F(q2)})/2 = ${F(g)}: existing riders pay less, and new riders gain a small triangle.`}}]]};
// Drop a coefficient of 1 (“1P” → “P”) in generated text.
const CL=s=>typeof s==='string'?s.replace(/(^|[ (])1(?=(?:<i>)?[PQWLrn](?![a-z]))/g,'$1'):s,wrap=L=>(L||[]).map(g=>[g[0],g[1],()=>{const r=g[2]();r.q=CL(r.q);r.ex=CL(r.ex);return r},...g.slice(3)]);
SECS.forEach(x=>x.g=wrap(x.g));FIN.g=wrap(FIN.g);
course('sup',{fresh:1,chs:{1:'Welcome to economics',2:'Choice in a world of scarcity',3:'Demand and supply',4:'Labor and financial markets',5:'Elasticity',6:'Consumer choices'},secs:SECS,fin:FIN});}
