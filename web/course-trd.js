// Trade and exchange rates, by the sections of Krugman, Obstfeld & Melitz, International Economics, chapters 3 to 5
// (the book's sections are unnumbered, so ids 3.1 ... number them in order within each chapter), with OpenStax
// Principles of Economics 3e sections 29.1–29.4, 33.3 and 34.1–34.5, and Autor, Dorn & Hanson (2013), id ADH.
// Computations are typed; multiple choice is kept to conceptual questions. The final's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const fr=(p,q)=>MATH.frac(p,q).replace('-','−');
const F=(p,q)=>({n:p/q,show:fr(p,q)});
// a decimal answer to d places
const DP=(v,d)=>({n:v,tol:.5*10**-d+1e-9,show:M((+v).toFixed(d))});
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a*b/gcd(a,b);
const $=x=>'$'+(+x).toLocaleString('en-US');
// Ricardian unit labour requirements: Home has the comparative advantage in cheese (aC/aW < fC/fW)
const ric=()=>{for(;;){const aC=R(1,6),aW=R(1,6),fC=R(1,12),fW=R(1,12);if(aC*fW<fC*aW&&aC!==aW&&fC!==fW)return{aC,aW,fC,fW}}};
// Specific factors with linear marginal products: MPL_C = A − L_C, MPL_F = B − L_F
const sf=()=>{const Pc=R(1,5),Pf=R(1,5),Lc=R(10,60),Lf=R(10,60),w=lcm(Pc,Pf)*R(2,12);return{Pc,Pf,Lc,Lf,L:Lc+Lf,w,A:Lc+w/Pc,B:Lf+w/Pf}};
const sfq=s=>`In the specific factors model the marginal product of labour in cloth is MPL<sub>C</sub> = ${s.A} − <i>L</i><sub>C</sub> and in food MPL<sub>F</sub> = ${s.B} − <i>L</i><sub>F</sub>. There are ${s.L} workers, who move freely between the two. The price of cloth is $${s.Pc} and of food $${s.Pf}.`;
// Two-factor fixed coefficients: cloth labour-intensive (lc/tc > lf/tf)
const ho=()=>{for(;;){const lc=R(2,6),tc=R(1,3),lf=R(1,3),tf=R(2,6);if(lc*tf>lf*tc)return{lc,tc,lf,tf,det:lc*tf-lf*tc}}};
const pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const hoq=h=>`A yard of cloth needs ${pl(h.lc,'hour')} of labour and ${pl(h.tc,'acre')} of land; a unit of food needs ${pl(h.lf,'hour')} of labour and ${pl(h.tf,'acre')} of land`;

// ---- Krugman, Obstfeld & Melitz, chapter 3 ----
SECS.push(
{id:'3.1',t:'The concept of comparative advantage and a one-factor economy',
q:[
['comparative advantage,opportunity cost','A lawyer types faster than her assistant, but every hour she spends typing is an hour of legal work given up, worth far more than what the assistant could produce in that hour. Which of the two has the comparative advantage in typing? Answer lawyer or assistant.',{w:['assistant','the assistant','her assistant']},'She has the absolute advantage in typing, but his opportunity cost of an hour of typing is far lower, so he has the comparative advantage and she should hire him.','trd-ar8gau'],
['specialization,one-factor economy,relative prices','In the one-factor economy, Home needs <i>a</i><sub>LC</sub> hours for a pound of cheese and <i>a</i><sub>LW</sub> hours for a gallon of wine. If the price ratio <i>P</i><sub>C</sub>/<i>P</i><sub>W</sub> is above <i>a</i><sub>LC</sub>/<i>a</i><sub>LW</sub>, which good will Home produce? Answer cheese or wine.',{w:['cheese','only cheese']},'Wages in cheese are P<sub>C</sub>/a<sub>LC</sub> and in wine P<sub>W</sub>/a<sub>LW</sub>. If P<sub>C</sub>/P<sub>W</sub> > a<sub>LC</sub>/a<sub>LW</sub>, cheese pays more, so all workers move to cheese.'],
['comparative advantage','Fill in the word: a country has a comparative advantage in a good when its ___ cost of producing it, measured in other goods given up, is lower than in other countries.',{w:['opportunity','opportunity cost']},'Producing more per hour is absolute advantage. Comparative advantage compares opportunity costs.']],
g:[
['comparative advantage,opportunity cost','Opportunity cost of output',()=>{let w=R(2,6),k=R(2,5);return{q:`In one day a country can make ${w} cars or ${w*k} tonnes of wheat. What is the opportunity cost of one car, in tonnes of wheat?`,a:k,ex:`${w*k} ÷ ${w} = ${k} tonnes.`}}],
['production possibilities,one-factor economy','Wine left on the frontier',()=>{const aC=R(1,6),aW=R(1,4),Qc=R(5,40),W=R(5,60),L=aC*Qc+aW*W;
  return{q:`Home has ${L} hours of labour. A pound of cheese takes ${aC} hour${aC>1?'s':''} and a gallon of wine ${aW} hour${aW>1?'s':''}. If Home makes ${Qc} pounds of cheese, how many gallons of wine can it make at most?`,a:W,
  ex:`The frontier is ${aC}Q<sub>C</sub> + ${aW}Q<sub>W</sub> = ${L}. With Q<sub>C</sub> = ${Qc}, the cheese uses ${aC*Qc} hours, leaving ${L-aC*Qc} hours, enough for ${L-aC*Qc}/${aW} = ${W} gallons.`}}],
['relative prices,one-factor economy,opportunity cost','Relative price without trade',()=>{let aC=R(1,9),aW=R(1,9);while(aC===aW)aW=R(1,9);
  return{q:`Without trade, Home produces both cheese and wine. A pound of cheese takes ${aC} hours of labour and a gallon of wine ${aW}. What is the price of cheese relative to wine, <i>P</i><sub>C</sub>/<i>P</i><sub>W</sub>? Give a number or a fraction.`,a:F(aC,aW),
  ex:`If both goods are made, workers must earn the same in each: P<sub>C</sub>/${aC} = P<sub>W</sub>/${aW}, so P<sub>C</sub>/P<sub>W</sub> = ${aC}/${aW}${gcd(aC,aW)>1?' = '+fr(aC,aW):''}, the opportunity cost of cheese in wine.`}}],
['comparative advantage,unit labor requirements','Who has the comparative advantage',()=>{const r=ric(),g=pick(['cheese','wine']),sw=R(0,1),H=sw?{C:r.fC,W:r.fW}:{C:r.aC,W:r.aW},Fo=sw?{C:r.aC,W:r.aW}:{C:r.fC,W:r.fW};
  const ans=(g==='cheese')===!sw?'home':'foreign';
  return{q:`Home needs ${H.C} hours of labour for a pound of cheese and ${H.W} for a gallon of wine. Foreign needs ${Fo.C} hours for cheese and ${Fo.W} for wine. Which country has the comparative advantage in ${g}? Answer home or foreign.`,a:{w:[ans]},
  ex:`Opportunity cost of cheese in wine: Home ${fr(H.C,H.W)}, Foreign ${fr(Fo.C,Fo.W)}. ${H.C*Fo.W<Fo.C*H.W?'Home':'Foreign'} gives up less wine per pound of cheese, so it has the comparative advantage in cheese, and the other country in wine. So the answer for ${g} is ${ans}.`}}],
['one-factor economy,wages','The wage in a one-factor economy',()=>{for(;;){const aC=R(1,5),aW=R(1,5),pc=aC*R(2,9),pw=aW*R(2,9),wc=pc/aC,ww=pw/aW;if(wc===ww)continue;
  return{q:`In a one-factor economy a pound of cheese takes ${aC} hour${aC>1?'s':''} of labour and sells for $${pc}; a gallon of wine takes ${aW} hour${aW>1?'s':''} and sells for $${pw}. What hourly wage, in dollars, do workers earn?`,a:Math.max(wc,ww),
  ex:`An hour in cheese earns ${pc}/${aC} = $${wc}; an hour in wine earns ${pw}/${aW} = $${ww}. Workers all go where pay is higher, so the economy makes only ${wc>ww?'cheese':'wine'} and the wage is $${Math.max(wc,ww)}.`}}}]]},

{id:'3.2',t:'Trade in a one-factor world',
q:[
['gains from trade,relative prices','Home and Foreign trade, and the world relative price of cheese settles exactly at Home\'s autarky relative price. Which country gets all the gains from trade? Answer home or foreign.',{w:['foreign']},'At its own autarky price Home can do no better by trading than by producing for itself, so its gains are zero. Foreign trades at a price different from its own autarky price and gains.'],
['relative wages,comparative advantage','After trade, Home\'s wage is three times Foreign\'s. Home workers are six times as productive as Foreign workers in cheese. The labour cost of a pound of cheese in Foreign is how many times the labour cost in Home?',{n:2},'Home pays 3 times the wage but needs 1/6 of the hours, so its cost is 3/6 = 1/2 of Foreign\'s: Foreign\'s cost is 2 times Home\'s. Each country\'s productivity edge or wage gap gives it a cheaper good to export.']],
g:[
['relative prices,gains from trade','Range of the world relative price',()=>{const r=ric();
  return{q:`Home needs ${r.aC} hours of labour per pound of cheese and ${r.aW} per gallon of wine; Foreign needs ${r.fC} and ${r.fW}. After trade both countries specialize completely. Between which two values must the world relative price of cheese, <i>P</i><sub>C</sub>/<i>P</i><sub>W</sub>, lie? Give the lower and the upper bound, separated by a comma.`,a:{l:[r.aC/r.aW,r.fC/r.fW],set:1,show:`${fr(r.aC,r.aW)}, ${fr(r.fC,r.fW)}`},
  ex:`Home's autarky price is ${r.aC}/${r.aW} and Foreign's is ${r.fC}/${r.fW}. Home specializes in cheese only if the price is at least its own opportunity cost, and Foreign in wine only if the price is at most its own, so the price lies between ${fr(r.aC,r.aW)} and ${fr(r.fC,r.fW)}.`}}],
['gains from trade,indirect production','Wine by way of cheese',()=>{for(;;){const aC=R(1,4),aW=R(2,8),q=R(2,6),p=R(1,4*q)/q;if(p<=aC/aW)continue;
  return{q:`Home needs ${aC} hour${aC>1?'s':''} of labour for a pound of cheese and ${aW} hours for a gallon of wine. The world price of cheese is ${fr(Math.round(p*q),q)} gallons of wine per pound. How many gallons of wine does Home get for one hour of labour if it makes cheese and trades it for wine? Give a number or a fraction.`,a:F(Math.round(p*q),q*aC),
  ex:`One hour makes 1/${aC} pound of cheese, which buys ${fr(Math.round(p*q),q)} × 1/${aC} = ${fr(Math.round(p*q),q*aC)} gallons, more than the 1/${aW} gallon it could make directly. That is the gain from trade.`}}}],
['relative wages,specialization','Relative wage after trade',()=>{for(;;){const r=ric(),q=R(2,4),pn=R(1,40);const p=pn/q;if(!(p>r.aC/r.aW&&p<r.fC/r.fW))continue;
  return{q:`Home needs ${r.aC} hour${r.aC>1?'s':''} of labour per pound of cheese and ${r.aW} per gallon of wine; Foreign needs ${r.fC} and ${r.fW}. With trade, Home makes only cheese, Foreign makes only wine, and <i>P</i><sub>C</sub>/<i>P</i><sub>W</sub> = ${fr(pn,q)}. Find Home's wage relative to Foreign's, <i>w</i>/<i>w</i>*. Give a number or a fraction.`,a:F(pn*r.fW,q*r.aC),
  ex:`w = P<sub>C</sub>/${r.aC} and w* = P<sub>W</sub>/${r.fW}, so w/w* = (P<sub>C</sub>/P<sub>W</sub>) × ${r.fW}/${r.aC} = ${fr(pn,q)} × ${r.fW}/${r.aC} = ${fr(pn*r.fW,q*r.aC)}.`}}}],
['relative wages,productivity','Bounds on the relative wage',()=>{const r=ric();
  return{q:`Home needs ${r.aC} hours of labour per pound of cheese and ${r.aW} per gallon of wine; Foreign needs ${r.fC} and ${r.fW}. Home exports cheese and Foreign exports wine. Between which two values must Home's relative wage <i>w</i>/<i>w</i>* lie? Give the lower and the upper bound, separated by a comma.`,a:{l:[r.fW/r.aW,r.fC/r.aC],set:1,show:`${fr(r.fW,r.aW)}, ${fr(r.fC,r.aC)}`},
  ex:`Home makes cheese more cheaply only if w × ${r.aC} < w* × ${r.fC}, so w/w* < ${fr(r.fC,r.aC)}. Foreign makes wine more cheaply only if w* × ${r.fW} < w × ${r.aW}, so w/w* > ${fr(r.fW,r.aW)}. The relative wage lies between the two productivity ratios.`}}],
['gains from trade,consumption possibilities','Wider consumption possibilities',()=>{for(;;){const aC=R(1,3),aW=R(2,6),pn=R(1,6),q=R(1,3);if(pn/q<=aC/aW)continue;const L=aC*aW*q*R(10,40),aut=L/aW,tr=L*pn/(q*aC);
  return{q:`Home has ${L} hours of labour; a pound of cheese takes ${aC} hour${aC>1?'s':''} and a gallon of wine ${aW}. The world price of cheese is ${fr(pn,q)} gallons of wine. By how many gallons does trade raise the most wine Home could consume, compared with autarky?`,a:tr-aut,
  ex:`Alone, all ${L} hours in wine give ${aut} gallons. With trade, all ${L} hours in cheese give ${L/aC} pounds, worth ${L/aC} × ${fr(pn,q)} = ${tr} gallons. The gain is ${tr-aut}.`}}}]]},

{id:'3.3',t:'Misconceptions, many goods, transport costs and the evidence',
q:[
['pauper labor argument,comparative advantage','Foreign\'s wage is one fifth of Home\'s, and Foreign workers need ten times as many hours as Home workers to make a shirt. The labour cost of a shirt in Foreign is how many times the cost in Home?',{n:2},'Foreign cost: (w/5) × 10a = 2wa, against wa in Home. Low wages reflect low productivity; they do not by themselves make a country\'s goods cheaper, and Home gains from trade whatever the wages.'],
['productivity and competitiveness,gains from trade','Foreign is less productive than Home in every industry. Can Foreign still gain from trade with Home? Answer yes or no.',{w:['yes']},'Gains depend on comparative, not absolute, advantage. Foreign specializes where its disadvantage is smallest.'],
['ricardian evidence','Cross-industry tests of the Ricardian model, such as Balassa\'s comparison of US and UK exports, asked whether industries with higher relative labour productivity had higher or lower relative exports. What did they find? Answer higher or lower.',{w:['higher']},'The prediction holds roughly, although the model\'s assumption of complete specialization does not.']],
g:[
['many goods,relative wages','Goods produced in a many-good world',()=>{for(;;){const n=5,rs=[],as=[];for(let i=0;i<n;i++){const a=R(1,12),b=R(1,12);as.push([a,b]);rs.push(b/a)}
  if(new Set(rs).size<n)continue;const w=R(1,8)/2;if(rs.includes(w))continue;const k=rs.filter(x=>x>w).length;if(k===0||k===n)continue;
  const G=['apples','bananas','caviar','dates','enchiladas'];
  return{q:`Five goods: Home needs ${as.map((x,i)=>`${x[0]} hour${x[0]>1?'s':''} for a unit of ${G[i]}`).join(', ')}. Foreign needs ${as.map((x,i)=>`${x[1]} for ${G[i]}`).join(', ')}. Home's wage is ${M(w)} times Foreign's. How many of the five goods does Home produce?`,a:k,
  ex:`Home makes a good when w·a<sub>L</sub> < w*·a*<sub>L</sub>, that is when a*<sub>L</sub>/a<sub>L</sub> > w/w* = ${w}. The ratios are ${rs.map((x,i)=>`${G[i]} ${+x.toFixed(3)}`).join(', ')}, and ${k} of them exceed ${w}.`}}}],
['many goods,unit labor requirements','The wage that loses an industry',()=>{const a=R(1,9),b=R(1,30),g=pick(['shoes','toys','steel','radios','bicycles']);
  return{q:`Home needs ${a} hour${a>1?'s':''} of labour to make a unit of ${g} and Foreign needs ${b}. Above what relative wage <i>w</i>/<i>w</i>* would Home stop producing ${g} more cheaply than Foreign? Give a number or a fraction.`,a:F(b,a),
  ex:`Home's unit cost is ${a}w and Foreign's is ${b}w*. Home is cheaper while ${a}w < ${b}w*, that is while w/w* < ${fr(b,a)}.`}}],
['transport costs,nontraded goods','Traded or not, with transport costs',()=>{for(;;){const w=pick([2,3,4]),t=pick([.5,1]),g=pick(['haircuts','bricks','cement','furniture','vegetables','machine parts']);const a=R(1,10),b=R(1,40),r=b/a,hi=w*(1+t),lo=w/(1+t);if(Math.abs(r-hi)<.05||Math.abs(r-lo)<.05)continue;
  const ans=r>hi?['home','exported by home','home exports it']:r<lo?['foreign','exported by foreign','foreign exports it']:['nontraded','non-traded','non traded','not traded','neither'];
  return{q:`Home's wage is ${w} times Foreign's. Shipping any good between the countries raises its cost by ${t*100}%. Home needs ${a} hour${a>1?'s':''} of labour to make a unit of ${g}, Foreign ${b}. Is ${g} exported by Home, exported by Foreign, or nontraded? Answer home, foreign or nontraded.`,a:{w:ans},
  ex:`The productivity ratio is ${b}/${a} = ${+r.toFixed(3)}. Home can sell in Foreign only if ${w} × ${1+t} = ${hi} < ${+r.toFixed(3)}; Foreign can sell in Home only if ${+r.toFixed(3)} < ${w}/${1+t} = ${+lo.toFixed(3)}. ${r>hi?'The first holds, so Home exports it.':r<lo?'The second holds, so Foreign exports it.':'Neither holds, so each country makes its own: the good is nontraded.'}`}}}]]}
);

// ---- Chapter 4 ----
SECS.push(
{id:'4.1',t:'The specific factors model',
q:[
['specific factors','Fill in the word: in the specific factors model, capital is specific to cloth and land to food, and the one factor that moves between the industries is ___.',{w:['labour','labor']},'A specific factor can be used only in producing one good.'],
['income distribution,specific factors','In the specific factors model the price of cloth rises by 10% and the price of food is unchanged. Does the real income of capital owners (the factor specific to cloth) rise or fall in terms of both goods? Answer rise or fall.',{w:['rise','rises','it rises']},'The wage rises by less than 10%, so the rent to capital rises by more than 10%: capital owners gain in terms of both goods.'],
['real wages,specific factors','The price of cloth rises by 10% and the price of food is unchanged. The wage rises, but by less than 10%. In terms of cloth, does the real wage rise or fall? Answer rise or fall.',{w:['fall','falls','it falls']},'w/P<sub>C</sub> falls because w rose by less than P<sub>C</sub>. In terms of food, w/P<sub>F</sub> rises. So the effect on workers is ambiguous.']],
g:[
['labor allocation,specific factors','Labour allocation in the specific factors model',()=>{const s=sf();
  return{q:`${sfq(s)} How many workers are employed in cloth?`,a:s.Lc,
  ex:`Workers move until the value of their marginal products is equal: ${s.Pc}(${s.A} − L<sub>C</sub>) = ${s.Pf}(${s.B} − (${s.L} − L<sub>C</sub>)). This gives L<sub>C</sub> = ${s.Lc}.`}}],
['wages,specific factors','The wage in the specific factors model',()=>{const s=sf();
  return{q:`${sfq(s)} What is the wage, in dollars per worker?`,a:s.w,
  ex:`Equate the values of marginal products: ${s.Pc}(${s.A} − L<sub>C</sub>) = ${s.Pf}(${s.B} − ${s.L} + L<sub>C</sub>) gives L<sub>C</sub> = ${s.Lc}, and the wage is ${s.Pc} × (${s.A} − ${s.Lc}) = $${s.w}.`}}],
['specific factor income,specific factors','Income of the specific factor',()=>{const s=sf(),cap=R(0,1);const inc=cap?s.Pc*s.Lc*s.Lc/2:s.Pf*s.Lf*s.Lf/2;
  return{q:`${sfq(s)} With ${s.Lc} workers in cloth and ${s.Lf} in food, the wage is $${s.w}. Output is the area under the marginal product curve. What is the total income of the ${cap?'capital owners (cloth)':'landowners (food)'}, in dollars?`,a:inc,
  ex:cap?`Cloth output is ${s.A}·${s.Lc} − ${s.Lc}²/2, worth $${s.Pc*(s.A*s.Lc-s.Lc*s.Lc/2)}. Wages take ${s.w} × ${s.Lc} = $${s.w*s.Lc}. Capital gets the rest: $${inc}, the triangle ${s.Pc} × ${s.Lc}²/2.`:`Food output is ${s.B}·${s.Lf} − ${s.Lf}²/2, worth $${s.Pf*(s.B*s.Lf-s.Lf*s.Lf/2)}. Wages take ${s.w} × ${s.Lf} = $${s.w*s.Lf}. Land gets the rest: $${inc}, the triangle ${s.Pf} × ${s.Lf}²/2.`}}],
['wages,relative prices,specific factors','A price rise and the wage',()=>{for(;;){const s=sf(),P2=s.Pc+R(1,3),Lc2=(P2*s.A-s.Pf*s.B+s.Pf*s.L)/(P2+s.Pf),w2=P2*(s.A-Lc2);if(Lc2>=s.L-1)continue;const pw=(w2/s.w-1)*100,pp=(P2/s.Pc-1)*100;
  return{q:`${sfq(s)} The price of cloth now rises to $${P2} while food stays at $${s.Pf}. By what percentage does the wage rise? Give it to 1 decimal place (type 12.5 for 12.5%).`,a:DP(pw,1),
  ex:`Before: L<sub>C</sub> = ${s.Lc} and w = $${s.w}. After: ${P2}(${s.A} − L<sub>C</sub>) = ${s.Pf}(${s.B} − ${s.L} + L<sub>C</sub>) gives L<sub>C</sub> = ${+Lc2.toFixed(3)} and w = $${+w2.toFixed(3)}, a rise of ${pw.toFixed(1)}%, less than the ${pp.toFixed(1)}% rise in the price of cloth.`}}}]]},

{id:'4.2',t:'International trade and income distribution in the specific factors model',
q:[
['gains from trade,compensation','In the specific factors model, trade makes owners of one specific factor better off and owners of the other worse off. Could the winners compensate the losers and still be better off themselves? Answer yes or no.',{w:['yes']},'Trade enlarges the economy\'s budget constraint, so total gains exceed total losses: everyone could in principle be made better off.'],
['relative prices,trade pattern,specific factors','Home has more capital relative to land than Foreign, and tastes and technology are the same. Before trade, is the relative price of cloth lower or higher in Home than in Foreign? Answer lower or higher.',{w:['lower']},'Home\'s relative supply of cloth is higher, so its autarky price of cloth is lower, and trade raises it toward the world price.'],
['real wages,gains from trade','In the specific factors model, is the effect of trade on workers\' welfare clear-cut? Answer yes or no.',{w:['no']},'The real wage rises in terms of the import good and falls in terms of the export good, so whether workers gain depends on what they consume.']],
g:[
['budget constraint,gains from trade','Consumption at world prices',()=>{const p=R(1,4),Qc=R(20,80),Qf=R(20,80),Dc=R(5,Qc-5);
  return{q:`At world prices, a yard of cloth trades for ${p} unit${p>1?'s':''} of food. Home produces ${Qc} yards of cloth and ${Qf} units of food, and chooses to consume ${Dc} yards of cloth. How many units of food can it consume?`,a:Qf+p*(Qc-Dc),
  ex:`The value of consumption equals the value of production: D<sub>F</sub> + ${p}·${Dc} = ${Qf} + ${p}·${Qc}. It exports ${Qc-Dc} yards of cloth for ${p*(Qc-Dc)} units of food, so D<sub>F</sub> = ${Qf+p*(Qc-Dc)}.`}}],
['real wages,specific factors','Real wage in terms of cloth',()=>{const x=R(8,30),y=R(2,x-2),v=((1+y/100)/(1+x/100)-1)*100;
  return{q:`Trade raises the price of cloth by ${x}% and leaves the price of food unchanged. The nominal wage rises by ${y}%. By what percentage does the real wage in terms of cloth change? Give it to 1 decimal place, with a minus sign for a fall.`,a:DP(v,1),
  ex:`w/P<sub>C</sub> changes by a factor ${1+y/100}/${1+x/100} = ${(1+v/100).toFixed(4)}, a change of ${M(v.toFixed(1))}%. In terms of food the real wage rises by ${y}%.`}}],
['income distribution,trade pattern','Who gains from trade',()=>{const ex=pick(['cloth','food']),f=R(0,1);const gain=ex==='cloth'?'capital':'land',lose=ex==='cloth'?'land':'capital';
  return{q:`In the specific factors model, capital is specific to cloth and land to food. Home opens to trade and exports ${ex}. Owners of which factor ${f?'gain':'lose'} for certain? Answer capital or land.`,a:{w:[f?gain:lose]},
  ex:`Trade raises the relative price of the export good, ${ex}. The factor specific to the export sector (${gain}) gains in terms of both goods, the factor specific to the import-competing sector (${lose}) loses, and labour's welfare is ambiguous.`}}]]},

{id:'4.3',t:'The political economy of trade and international labour mobility',
q:[
['political economy,collective action','Each consumer loses a few dollars a year from a sugar quota, too little to be worth organizing against, while growers lobby hard. What is this problem called? Answer in two words.',{w:['collective action','collective action problem','the collective action problem','free rider','free rider problem','free-rider problem','the free rider problem']},'Gains are concentrated on a few who organize, and costs are spread thinly over many who do not.'],
['trade and unemployment','In KOM\'s view, does more trade raise a country\'s overall rate of unemployment in the long run? Answer yes or no.',{w:['no']},'Trade shifts jobs between industries and regions, but the overall rate is set by macroeconomic factors such as demand and monetary policy.']],
g:[
['political economy,collective action','Concentrated gains, diffuse costs',()=>{const C=R(2,4),N=pick([300,320,330]),G=R(1,C-1)*500,Fm=pick([5000,10000,20000]),per=R(0,1);
  return{q:`An import quota on sugar costs ${N} million consumers $${C} billion a year in higher prices and raises the income of ${Fm.toLocaleString('en-US')} sugar growers by $${G} million a year. ${per?'How much does the quota cost each consumer per year, in dollars? Give it to 2 decimal places.':'How much does it gain each grower per year, in dollars?'}`,a:per?DP(C*1000/N,2):G*1e6/Fm,
  ex:`Per consumer: $${C} billion / ${N} million = $${(C*1000/N).toFixed(2)}. Per grower: $${G} million / ${Fm.toLocaleString('en-US')} = $${(G*1e6/Fm).toLocaleString('en-US')}. Few consumers find a few dollars worth fighting over.`}}],
['labor mobility,wages','Migration until wages are equal',()=>{for(;;){const Lh=R(20,60),Lf=R(40,100),gap=2*R(2,20),B=Lf+R(5,30),A=B-Lf+Lh+gap;
  return{q:`One good is made in two countries, each with a fixed amount of land. In Home the marginal product of labour is ${A} − <i>L</i><sub>H</sub> and in Foreign it is ${B} − <i>L</i><sub>F</sub>, where these are the numbers of workers. Home has ${Lh} workers and Foreign ${Lf}. If workers may move freely, how many move from Foreign to Home?`,a:gap/2,
  ex:`Real wages are ${A-Lh} in Home and ${B-Lf} in Foreign. If m workers move, ${A} − (${Lh} + m) = ${B} − (${Lf} − m), so 2m = ${gap} and m = ${gap/2}.`}}}],
['labor mobility,world output','World output gain from migration',()=>{const Lh=R(20,60),Lf=R(40,100),gap=2*R(2,20),B=Lf+R(5,30),A=B-Lf+Lh+gap;
  return{q:`In Home the marginal product of labour is ${A} − <i>L</i><sub>H</sub> and in Foreign ${B} − <i>L</i><sub>F</sub>. Home has ${Lh} workers and Foreign ${Lf}. Workers become free to move until real wages are equal. By how much does world output rise?`,a:gap*gap/4,
  ex:`The wage gap is ${A-Lh} − ${B-Lf} = ${gap}, so ${gap/2} workers move. Each move adds the gap between the two marginal products, which shrinks from ${gap} to 0, so the gain is the triangle ½ × ${gap/2} × ${gap} = ${gap*gap/4}.`}}],
['labor mobility,income distribution','Winners and losers from migration',()=>{const c=pick([['workers in the country they leave','gain'],['workers in the country they move to','lose'],['landowners in the country they move to','gain'],['landowners in the country they leave','lose']]);
  return{q:`In KOM's one-good model of international labour mobility, workers move from the low-wage country to the high-wage country. Do ${c[0]} gain or lose? Answer gain or lose.`,a:{w:[c[1],c[1]+'s']},
  ex:`Migration raises the real wage where workers leave and lowers it where they arrive. Landowners gain where labour becomes more plentiful and lose where it becomes scarcer. So ${c[0]} ${c[1]}.`}}]]}
);

// ---- Chapter 5 ----
SECS.push(
{id:'5.1',t:'A model of a two-factor economy',
q:[
['stolper-samuelson,factor prices','In the Heckscher–Ohlin model cloth is labour-intensive. The relative price of cloth rises. In terms of both goods, does the rent on land rise or fall? Answer rise or fall.',{w:['fall','falls','it falls']},'Stolper–Samuelson: a rise in the relative price of cloth raises the wage by more than the price and lowers the rent, so landowners lose in terms of both goods.'],
['factor intensity,factor prices','When the wage–rental ratio <i>w</i>/<i>r</i> rises, do both industries use more or less land per worker? Answer more or less.',{w:['more']},'Labour has become relatively dearer, so firms in both industries substitute land for labour.']],
g:[
['resources and output,factor intensity','Outputs at full employment',()=>{const h=ho(),Qc=R(5,30),Qf=R(5,30),L=h.lc*Qc+h.lf*Qf,T=h.tc*Qc+h.tf*Qf;
  return{q:`${hoq(h)}. The economy has ${L} hours of labour and ${T} acres of land, all employed. How much cloth and food does it make? Give cloth, then food, separated by a comma.`,a:{l:[Qc,Qf]},
  ex:`Solve ${h.lc}Q<sub>C</sub> + ${h.lf}Q<sub>F</sub> = ${L} and ${h.tc}Q<sub>C</sub> + ${h.tf}Q<sub>F</sub> = ${T}: Q<sub>C</sub> = ${Qc}, Q<sub>F</sub> = ${Qf}.`}}],
['rybczynski,resources and output','The Rybczynski effect',()=>{const h=ho(),k=R(1,3),Qc=R(10,30),Qf=R(h.tc*k+3,40),L=h.lc*Qc+h.lf*Qf,T=h.tc*Qc+h.tf*Qf,dL=h.det*k;
  return{q:`${hoq(h)}. With ${L} hours of labour and ${T} acres of land, all employed, the economy makes ${Qc} yards of cloth and ${Qf} units of food. The labour force grows by ${dL} hours and land is unchanged. By how much does food output change? Give a negative number for a fall.`,a:-h.tc*k,
  ex:`Changes must satisfy ${h.lc}ΔQ<sub>C</sub> + ${h.lf}ΔQ<sub>F</sub> = ${dL} and ${h.tc}ΔQ<sub>C</sub> + ${h.tf}ΔQ<sub>F</sub> = 0. So ΔQ<sub>C</sub> = ${h.tf*k} and ΔQ<sub>F</sub> = ${M(-h.tc*k)}: more labour expands the labour-intensive good and shrinks the other.`}}],
['factor prices,goods prices','Factor prices from goods prices',()=>{const h=ho(),w=R(2,12),r=R(2,12),Pc=h.lc*w+h.tc*r,Pf=h.lf*w+h.tf*r;
  return{q:`${hoq(h)}. Both goods are produced, competition drives profits to zero, and the prices are $${Pc} for cloth and $${Pf} for food. Find the wage per hour and the rent per acre. Give the wage, then the rent, separated by a comma.`,a:{l:[w,r]},
  ex:`Zero profit: ${h.lc}w + ${h.tc}r = ${Pc} and ${h.lf}w + ${h.tf}r = ${Pf}. Solving, w = ${w} and r = ${r}.`}}],
['magnification effect,stolper-samuelson','The magnification effect',()=>{for(;;){const h=ho(),w=R(2,12),r=R(4,12),Pc=h.lc*w+h.tc*r,Pf=h.lf*w+h.tf*r,P2=Pc+R(1,Math.max(1,Math.round(Pc/5)));
  const w2=(P2*h.tf-Pf*h.tc)/h.det,r2=(h.lc*Pf-h.lf*P2)/h.det;if(r2<=0)continue;const pw=(w2/w-1)*100,pp=(P2/Pc-1)*100;
  return{q:`${hoq(h)}. Both goods are produced with zero profits. Cloth sells for $${Pc} and food for $${Pf}, so the wage is $${w} and the rent $${r}. The price of cloth rises to $${P2}. By what percentage does the wage rise? Give it to 1 decimal place.`,a:DP(pw,1),
  ex:`Solve ${h.lc}w + ${h.tc}r = ${P2} and ${h.lf}w + ${h.tf}r = ${Pf}: w = ${+w2.toFixed(4)}, r = ${+r2.toFixed(4)}. The wage rises ${pw.toFixed(1)}%, more than the ${pp.toFixed(1)}% rise in the price of cloth, and the rent falls.`}}}],
['factor intensity','Which good is labour-intensive',()=>{const h=ho(),sw=R(0,1),g=pick([['cloth','food'],['shirts','wheat'],['toys','soybeans']]);const c=sw?{l:h.lf,t:h.tf}:{l:h.lc,t:h.tc},f=sw?{l:h.lc,t:h.tc}:{l:h.lf,t:h.tf};
  const ans=sw?g[1]:g[0];
  return{q:`A unit of ${g[0]} needs ${pl(c.l,'hour')} of labour and ${pl(c.t,'acre')} of land; a unit of ${g[1]} needs ${pl(f.l,'hour')} and ${pl(f.t,'acre')}. Which good is labour-intensive? Answer ${g[0]} or ${g[1]}.`,a:{w:[ans]},
  ex:`Compare labour per acre: ${g[0]} ${fr(c.l,c.t)}, ${g[1]} ${fr(f.l,f.t)}. ${ans} uses more labour per unit of land.`}}]]},

{id:'5.2',t:'Effects of international trade between two-factor economies',
q:[
['factor-price equalization','Factor-price equalization needs both countries to produce both goods. If Home specializes completely in cloth, must its wage still equal Foreign\'s? Answer yes or no.',{w:['no']},'Without both goods produced, the zero-profit conditions no longer pin down the same factor prices. Technology differences and trade costs also break equalization.'],
['skill-biased technological change,income inequality','Most studies discussed by KOM attribute more of the rise in the US skill premium since the 1980s to which: trade with low-wage countries, or technology? Answer trade or technology.',{w:['technology','technological change','skill-biased technological change','technical change','skill biased technological change']},'Trade played some part, but most estimates give skill-biased technological change the larger role.'],
['income distribution,north-south trade','In the Heckscher–Ohlin model, does trade between a skill-abundant country and a country abundant in low-skilled labour raise or lower the skill premium in the skill-abundant country? Answer raise or lower.',{w:['raise','raises','it raises']},'The skill-abundant country exports skill-intensive goods, whose relative price rises with trade, raising the relative wage of skilled workers.']],
g:[
['heckscher-ohlin,trade pattern','The pattern of trade',()=>{for(;;){const L=R(20,90),T=R(20,90),Ls=R(20,90),Ts=R(20,90);if(L*Ts===Ls*T)continue;const ab=L*Ts>Ls*T;
  return{q:`Cloth is labour-intensive and food land-intensive. Home has ${L} million workers and ${T} million acres; Foreign has ${Ls} million workers and ${Ts} million acres. Tastes and technology are the same. Which good does Home export? Answer cloth or food.`,a:{w:[ab?'cloth':'food']},
  ex:`Labour per acre: Home ${fr(L,T)}, Foreign ${fr(Ls,Ts)}. Home is ${ab?'labour':'land'}-abundant, so it exports the ${ab?'labour':'land'}-intensive good, ${ab?'cloth':'food'}.`}}}],
['income distribution,heckscher-ohlin','Who loses from trade',()=>{for(;;){const L=R(20,90),T=R(20,90),Ls=R(20,90),Ts=R(20,90);if(L*Ts===Ls*T)continue;const ab=L*Ts>Ls*T;
  return{q:`Home has ${L} million workers and ${T} million acres of land; Foreign has ${Ls} million workers and ${Ts} million acres. In the Heckscher–Ohlin model, owners of which factor in Home lose from trade? Answer labour or land.`,a:{w:ab?['land']:['labour','labor']},
  ex:`Home is ${ab?'labour':'land'}-abundant. Trade raises the price of the good intensive in its abundant factor and lowers the other, so owners of the scarce factor, ${ab?'land':'labour'}, lose.`}}}],
['factor-price equalization,factor prices','Factor prices after trade',()=>{const h=ho(),w=R(2,12),r=R(2,12),Pc=h.lc*w+h.tc*r,Pf=h.lf*w+h.tf*r,ask=R(0,1);
  return{q:`Home and Foreign have the same technology: ${hoq(h)}. After trade both face prices of $${Pc} for cloth and $${Pf} for food, and both still produce both goods with zero profits. What ${ask?'rent per acre':'wage per hour'} is paid in Foreign?`,a:ask?r:w,
  ex:`Zero profit in both goods gives ${h.lc}w + ${h.tc}r = ${Pc} and ${h.lf}w + ${h.tf}r = ${Pf}, so w = ${w} and r = ${r}. These depend only on goods prices and technology, so they are the same in both countries.`}}]]},

{id:'5.3',t:'Empirical evidence on the Heckscher–Ohlin model',
q:[
['leontief paradox','In Leontief\'s 1947 data, were US exports more or less capital-intensive than US import-competing goods? Answer more or less.',{w:['less']},'This is the Leontief paradox: the capital-rich United States seemed to export labour-intensive goods.'],
['factor content of trade,missing trade','Trefler found that the measured factor content of trade is much smaller than the Heckscher–Ohlin model predicts from countries\' endowments. Is it smaller or larger? Answer smaller or larger.',{w:['smaller']},'This "missing trade" is one of the main failures of the simple model.'],
['factor content of trade,technology differences','Davis and Weinstein (among others) re-tested the factor content predictions. Allowing for differences in technology across countries made the fit better or worse? Answer better or worse.',{w:['better']},'With technology differences and trade costs allowed for, the predictions match the data far better.'],
['heckscher-ohlin,trade pattern','Does the Heckscher–Ohlin model fit trade between rich and poor countries better or worse than trade among rich countries? Answer better or worse.',{w:['better']},'Skill-abundant countries do export skill-intensive goods to countries abundant in low-skilled labour; trade among similar rich countries is less well explained.']],
g:[
['factor content of trade','Factor content of trade',()=>{const h=ho(),X=R(5,40),Mm=R(5,40),lab=R(0,1);const v=lab?h.lc*X-h.lf*Mm:h.tf*Mm-h.tc*X;
  return{q:`${hoq(h)}. Home exports ${X} yards of cloth and imports ${Mm} units of food. ${lab?'How many hours of labour does Home export, net, embodied in its trade? Give a negative number if it imports labour on net.':'How many acres of land does Home import, net, embodied in its trade? Give a negative number if it exports land on net.'}`,a:v,
  ex:lab?`Labour in exports: ${h.lc} × ${X} = ${h.lc*X}. Labour in imports: ${h.lf} × ${Mm} = ${h.lf*Mm}. Net export of labour services: ${M(v)}.`:`Land in imports: ${h.tf} × ${Mm} = ${h.tf*Mm}. Land in exports: ${h.tc} × ${X} = ${h.tc*X}. Net import of land services: ${M(v)}.`}}],
['leontief paradox,factor intensity','Capital per worker in trade',()=>{const Kx=R(15,25)*100,Lx=R(100,200),Km=R(18,30)*100,Lm=R(100,200),v=(Km/Lm)/(Kx/Lx);
  return{q:`Producing $1 million of a country's exports takes $${Kx.toLocaleString('en-US')} thousand of capital and ${Lx} person-years of labour; producing $1 million of its import substitutes takes $${Km.toLocaleString('en-US')} thousand of capital and ${Lm} person-years. Find the capital per worker in import substitutes divided by that in exports, to 2 decimal places.`,a:DP(v,2),
  ex:`K/L in imports: ${Km}/${Lm} = ${(Km/Lm).toFixed(3)}; in exports: ${Kx}/${Lx} = ${(Kx/Lx).toFixed(3)}. The ratio is ${v.toFixed(2)}. Leontief found a ratio above 1 for the United States.`}}]]}
);

// ---- OpenStax chapter 29 ----
SECS.push(
{id:'29.1',t:'How the foreign exchange market works',
q:[
['exchange rates,appreciation','A dollar used to buy 0.9 euros and now buys 0.95 euros. Has the dollar appreciated or depreciated? Answer appreciated or depreciated.',{w:['appreciated','appreciate','it appreciated']},'A currency appreciates when it buys more of other currencies; the euro has depreciated against the dollar.'],
['exchange rates','One dollar buys 0.8 euros. How many dollars does one euro buy?',{n:1.25},'The rate in the other direction is the reciprocal: 1/0.8 = 1.25 dollars per euro.']],
g:[
['exchange rates,currency conversion','Converting a price',()=>{const e=pick([80,100,120,125,150,160]),d=R(2,60)*5;
  return{q:`One dollar buys ${e} yen. A camera costs ${(e*d).toLocaleString('en-US')} yen in Tokyo. What does it cost in dollars?`,a:d,ex:`${(e*d).toLocaleString('en-US')} ÷ ${e} = $${d}.`}}],
['appreciation,exchange rates','Appreciation in percent',()=>{const e1=pick([80,100,120,125,150,160,200]),e2=e1+pick([-20,-10,10,20,25,40]),d=R(0,1);const v=d?(e2/e1-1)*100:(e1/e2-1)*100;
  return{q:`The exchange rate moves from ${e1} to ${e2} yen per dollar. By what percentage does the value of the ${d?'dollar (in yen)':'yen (in dollars)'} change? Give it to 1 decimal place, with a minus sign for a fall.`,a:DP(v,1),
  ex:d?`A dollar buys ${e2} yen instead of ${e1}: ${e2}/${e1} − 1 = ${M(v.toFixed(1))}%.`:`A yen was worth 1/${e1} dollar and is now worth 1/${e2}: ${e1}/${e2} − 1 = ${M(v.toFixed(1))}%.`}}],
['demand for currency,exchange rates','Demand or supply of dollars',()=>{const c=pick([['a US firm that exports wheat to Japan and is paid in yen','demand'],['a German tourist visiting New York','demand'],['a Japanese investor buying US Treasury bonds','demand'],['a US company importing cars from Japan','supply'],['an American tourist visiting Paris','supply'],['a US pension fund buying shares of German firms','supply']]);
  return{q:`In the foreign exchange market for dollars, does ${c[0]} add to the demand for dollars or to the supply of dollars? Answer demand or supply.`,a:{w:[c[1]]},
  ex:c[1]==='demand'?'They hold foreign currency and need dollars, so they demand dollars.':'They hold dollars and need foreign currency, so they supply dollars in exchange for it.'}}],
['appreciation,winners and losers','Who a stronger dollar helps',()=>{const c=pick([['US firms that export to Europe','hurt'],['European tourists visiting the US','hurt'],['American tourists in Europe','help'],['US firms that import from Europe','help'],['European firms that export to the US','help'],['European investors buying US assets','hurt']]);
  return{q:`The dollar appreciates against the euro. Does this help or hurt ${c[0]}? Answer help or hurt.`,a:{w:[c[1],c[1]+'s']},
  ex:'A stronger dollar helps those who buy with dollars (importers, Americans abroad, European sellers to the US) and hurts those who need to buy dollars or sell for them (US exporters, visitors to the US, foreign buyers of US assets).'}}]]},

{id:'29.2',t:'Demand and supply shifts in foreign exchange markets',
q:[
['purchasing power parity','Over many years, OpenStax says, exchange rates tend to move toward the rate at which tradable goods cost the same in both countries. What is that rate called?',{w:['purchasing power parity','ppp','the purchasing power parity','purchasing power parity rate','the ppp rate']},'Purchasing power parity is a long-run tendency; in the short run interest rates and speculation dominate.'],
['speculation,exchange rates','Traders come to expect that a currency will rise next week, and they buy it today. Does the currency rise or fall today? Answer rise or fall.',{w:['rise','rises','it rises']},'Buying it now raises it now, so the expectation fulfils itself.']],
g:[
['purchasing power parity','The purchasing power parity rate',()=>{const X=R(5,40)*10,e=pick([12,15,18,20,25]),Y=X*e;
  return{q:`A basket of tradable goods costs $${X} in the United States and ${Y.toLocaleString('en-US')} pesos in Mexico. What is the purchasing power parity exchange rate, in pesos per dollar?`,a:e,ex:`The PPP rate makes the basket cost the same: ${Y} pesos ÷ $${X} = ${e} pesos per dollar.`}}],
['purchasing power parity,overvaluation','Over- or undervalued',()=>{const ppp=R(10,25),mk=ppp+pick([-4,-3,-2,2,3,4]);
  return{q:`The purchasing power parity rate is ${ppp} pesos per dollar, but the market rate is ${mk} pesos per dollar. By the PPP benchmark, is the dollar overvalued or undervalued? Answer overvalued or undervalued.`,a:{w:[mk>ppp?'overvalued':'undervalued']},
  ex:`At the market rate a dollar buys ${mk>ppp?'more':'fewer'} pesos than PPP says it should, so it is ${mk>ppp?'overvalued':'undervalued'}, and PPP predicts it will tend to ${mk>ppp?'depreciate':'appreciate'} in the long run.`}}],
['inflation,purchasing power parity','Inflation and the PPP rate',()=>{const e=pick([10,12,15,18,20]),pu=R(1,4),pm=R(5,15),v=e*(1+pm/100)/(1+pu/100);
  return{q:`The exchange rate is at purchasing power parity at ${e} pesos per dollar. Over the next year prices rise ${pm}% in Mexico and ${pu}% in the United States. What is the new PPP rate, in pesos per dollar, to 2 decimal places?`,a:DP(v,2),
  ex:`Peso prices are multiplied by ${1+pm/100} and dollar prices by ${1+pu/100}, so the PPP rate becomes ${e} × ${1+pm/100}/${1+pu/100} = ${v.toFixed(2)}. Higher inflation weakens a currency.`}}],
['interest rates,exchange rates','Which way the dollar moves',()=>{const c=pick([['US interest rates rise relative to those abroad','appreciate'],['US inflation rises relative to inflation abroad','depreciate'],['investors come to expect the dollar to strengthen next month','appreciate'],['interest rates in Europe rise while US rates stay the same','depreciate']]);
  return{q:`Other things equal, ${c[0]}. Does the dollar tend to appreciate or depreciate? Answer appreciate or depreciate.`,a:{w:[c[1],c[1]+'s']},
  ex:c[1]==='appreciate'?'This raises the demand for dollar assets (or for dollars now), shifting demand for dollars right.':'This makes dollar assets or dollar goods less attractive, so demand for dollars falls and supply rises.'}}]]},

{id:'29.3',t:'Macroeconomic effects of exchange rates',
q:[
['exchange rates,aggregate demand','The home currency depreciates. Exports rise and imports fall. Does aggregate demand shift right or left? Answer right or left.',{w:['right','to the right']},'Net exports are part of aggregate demand, so a weaker currency shifts AD right.'],
['exchange rates,financial crises','A bank borrowed in dollars and lent in its own currency. Its currency then depreciates sharply. Does the bank\'s net worth rise or fall? Answer rise or fall.',{w:['fall','falls','it falls']},'Its debts grow in local currency while its loans do not. Such balance-sheet damage is one reason central banks watch large swings.']],
g:[
['exchange rates,export prices','Foreign price of an export',()=>{const P=R(2,20)*1000,e1=pick([0.8,0.9,1]),e2=e1+pick([-0.1,0.1,0.2]);
  return{q:`A US machine sells for $${P.toLocaleString('en-US')}. The exchange rate moves from ${e1} to ${+e2.toFixed(2)} euros per dollar. What does the machine now cost a European buyer, in euros?`,a:+(P*e2).toFixed(6),
  ex:`$${P} × ${+e2.toFixed(2)} = €${+(P*e2).toFixed(2)}, up from €${+(P*e1).toFixed(2)}. A stronger dollar makes US exports dearer abroad.`}}],
['exchange rates,balance sheets','Debt after a depreciation',()=>{const D=R(2,50)*10,e1=pick([10,20,50,100]),e2=e1*pick([1.25,1.5,2]);
  return{q:`A bank in Thailand owes $${D} million, borrowed in dollars, while its loans are in baht. The baht falls from ${e1} to ${e2} baht per dollar. By how many million baht does the value of the debt rise?`,a:D*(e2-e1),
  ex:`The debt was ${D} × ${e1} = ${D*e1} million baht and is now ${D} × ${e2} = ${D*e2} million: a rise of ${D*(e2-e1)} million, with no change in its loans.`}}],
['depreciation,trade flows','Depreciation and trade',()=>{const c=pick([['exports','rise'],['imports','fall']]),cur=pick(['dollar','peso','pound']);
  return{q:`The ${cur} depreciates. Other things equal, do the country's ${c[0]} tend to rise or fall? Answer rise or fall.`,a:{w:[c[1],c[1]+'s']},
  ex:`A weaker ${cur} makes home goods cheaper for foreigners (exports rise) and foreign goods dearer at home (imports fall).`}}],
['exchange rates,import prices','Import price after a change in the rate',()=>{const Y=R(5,40)*1000,e1=pick([100,120,125,150,160]),e2=e1+pick([-25,-20,20,25,40]),v=(e1/e2-1)*100;
  return{q:`A Japanese camera costs ¥${Y.toLocaleString('en-US')}. The exchange rate goes from ${e1} to ${e2} yen per dollar, and the yen price does not change. By what percentage does the camera's dollar price change? Give it to 1 decimal place, with a minus sign for a fall.`,a:DP(v,1),
  ex:`Dollar price: ${Y}/${e1} = $${(Y/e1).toFixed(2)} before, ${Y}/${e2} = $${(Y/e2).toFixed(2)} after. Change: ${e1}/${e2} − 1 = ${M(v.toFixed(1))}%.`}}]]},

{id:'29.4',t:'Exchange rate policies',
q:[
['monetary trilemma,exchange rates,interest rates','A country with a fixed exchange rate and free movement of capital gives up which policy, according to the "impossible trinity"? Answer in a few words.',{w:['independent monetary policy','monetary policy','monetary independence','monetary autonomy','an independent monetary policy','independent monetary policy control','its monetary policy','control of monetary policy','interest rate control']},'If its interest rate differed from the anchor country\'s, capital would flow in or out until the peg broke, so monetary policy must serve the peg.','trd-16ba9tf'],
['exchange rate policy,interest rates','A central bank wants to stop its currency from depreciating. Should it raise or lower interest rates? Answer raise or lower.',{w:['raise','raise them','raise interest rates']},'Higher interest rates make assets in the currency more attractive, raising demand for it.'],
['exchange rate policy,tradeoffs','Under a hard peg, can the central bank aim its monetary policy at domestic unemployment? Answer yes or no.',{w:['no']},'A hard peg removes exchange rate swings but ties monetary policy to the peg; a float frees monetary policy but allows abrupt swings.']],
g:[
['exchange rate regimes','Name the exchange rate regime',()=>{const c=pick([['The currency\'s value is set entirely by the market, and the central bank does not intervene.',['floating','floating exchange rate','floating rate','float','flexible','flexible exchange rate','a floating exchange rate']],
  ['The market mostly sets the rate, but the central bank sometimes intervenes to limit large swings.',['soft peg','a soft peg']],
  ['The central bank sets a fixed rate and stands ready to buy and sell currency to hold it there.',['hard peg','a hard peg','fixed exchange rate','fixed','fixed rate','a fixed exchange rate']],
  ['Several countries give up their own currencies and use a single shared one, like the euro.',['merged currency','a merged currency','common currency','currency union','monetary union','single currency','a common currency']]]);
  return{q:`${c[0]} What is this exchange rate policy called? Answer floating, soft peg, hard peg or merged currency.`,a:{w:c[1]},ex:`OpenStax ranges policies from floating, through a soft peg, to a hard peg and finally a merged currency. This one is ${c[1][0]}.`}}],
['exchange rate policy,currency intervention','Defending a peg',()=>{for(;;){const b=R(20,60),d=R(20,60),pe=R(2,9)/10,a=R(100,200),c=a-(b+d)*pe;if(c<=0)continue;const peg=+(pe+R(1,3)/10).toFixed(1),ex=(c+d*peg)-(a-b*peg);
  return{q:`In the market for pesos, the quantity demanded is ${a} − ${b}<i>e</i> and the quantity supplied is ${+c.toFixed(2)} + ${d}<i>e</i> (millions of pesos a day), where <i>e</i> is the dollar price of a peso. The central bank pegs <i>e</i> at ${peg}. How many million pesos a day must it buy to hold the peg?`,a:+ex.toFixed(6),
  ex:`The market rate would be ${pe}. At ${peg}, supply is ${+(c+d*peg).toFixed(2)} and demand is ${+(a-b*peg).toFixed(2)}. The central bank must buy the excess, ${+ex.toFixed(2)} million pesos a day, paying with its dollar reserves.`}}}]]}
);

// ---- OpenStax chapters 33 and 34 ----
SECS.push(
{id:'33.3',t:'Intra-industry trade between similar economies',
q:[
['intra-industry trade','What is the name for trade in which a country both exports and imports goods of the same industry, such as cars for cars?',{w:['intra-industry trade','intra industry trade','intraindustry trade','intra-industry','intra industry']},'Most trade among high-income economies is of this kind.'],
['intra-industry trade,trade partners','Is most US trade with other high-income economies or with low-income economies? Answer high-income or low-income.',{w:['high-income','high income','high-income economies','high income economies','high-income countries','high income countries']},'Trade among similar high-income economies makes up a large share of world trade.'],
['value chain,specialization','When the stages of making one product are done in different countries, OpenStax calls it splitting up the ___ chain. Fill in the word.',{w:['value','value chain','the value chain']},'Each country specializes in the stage at which it is best.'],
['economies of scale,intra-industry trade','Besides the variety that consumers like, what source of lower costs does OpenStax give for trade between similar economies? Answer in a few words.',{w:['economies of scale','scale economies','learning by doing','specialization','specialisation','economies of scale and learning']},'Specializing in particular varieties lets firms produce at larger scale and learn by doing. These gains do not need differences in resources.']],
g:[
['economies of scale,average cost','Economies of scale from specializing',()=>{const Fx=R(2,20)*1000,c=R(2,20),Q=R(1,10)*100;const v=Fx/Q-Fx/(2*Q);
  return{q:`Making a model of car costs a fixed $${Fx.toLocaleString('en-US')} thousand plus $${c} thousand per car. Each of two countries makes ${Q} cars of each of two models. If instead each country makes ${2*Q} cars of one model and they trade, by how much does the average cost per car fall, in thousands of dollars?`,a:v,
  ex:`Average cost is ${Fx}/Q + ${c}. At ${Q} cars: ${Fx/Q+c}; at ${2*Q}: ${Fx/(2*Q)+c}. It falls by ${v} thousand dollars.`}}],
['economies of scale,average cost','Average cost at higher output',()=>{const Fx=R(1,10)*600,c=R(1,20),Q=pick([50,100,150,200,300]),k=pick([2,3,4]);const v=Fx/(k*Q)+c;
  return{q:`A firm's total cost is $${Fx.toLocaleString('en-US')} plus $${c} per unit. Its home market buys ${Q} units; with trade it can sell ${k*Q}. What is its average cost per unit, in dollars, when it sells ${k*Q}? Give it to 2 decimal places.`,a:DP(v,2),
  ex:`(${Fx} + ${c} × ${k*Q})/${k*Q} = ${v.toFixed(2)}, compared with ${(Fx/Q+c).toFixed(2)} at ${Q} units.`}}]]},

{id:'34.1',t:'Protectionism: an indirect subsidy from consumers to producers',
q:[
['tariffs,tax incidence','A tariff on imported steel raises the domestic price of steel. Does it help or hurt domestic firms, such as carmakers, that buy steel? Answer help or hurt.',{w:['hurt','hurts','it hurts them','hurt them']},'Steel makers gain, but steel users pay more. Studies of recent US tariffs found that much of the cost fell on US buyers.','trd-4lcmwp'],
['import quotas,quota rents','Under an import quota, does the gap between the home price and the world price on each imported unit go to the government as revenue? Answer yes or no.',{w:['no']},'It goes to whoever holds the right to import, often foreign exporters. That is why a quota usually costs the importing country more than an equivalent tariff.']],
g:[
['imports,supply and demand','Imports at the world price',()=>{for(;;){const b=R(2,6),d=R(2,6),Pw=R(5,15),a=R(150,300),c=R(0,30);if(Pw>=(a-c)/(b+d))continue;
  return{q:`Domestic demand for wheat is ${a} − ${b}<i>P</i> and domestic supply is ${c} + ${d}<i>P</i>. With free trade at a world price of $${Pw}, how many units are imported?`,a:(a-b*Pw)-(c+d*Pw),
  ex:`At $${Pw}, demand is ${a-b*Pw} and domestic supply ${c+d*Pw}; imports fill the gap: ${(a-b*Pw)-(c+d*Pw)}.`}}}],
['tariffs,tariff revenue','Tariff revenue',()=>{const b=R(2,6),d=R(2,6),Pw=R(5,12),t=R(1,4),a=(b+d)*(Pw+t+R(3,10))+R(0,20),c=R(0,10);const Mm=(a-b*(Pw+t))-(c+d*(Pw+t));
  return{q:`Domestic demand is ${a} − ${b}<i>P</i> and domestic supply is ${c} + ${d}<i>P</i>. The world price is $${Pw}, and the country, too small to affect it, puts a $${t} tariff on each imported unit. How much tariff revenue does it collect?`,a:t*Mm,
  ex:`The domestic price becomes $${Pw+t}. Demand ${a-b*(Pw+t)}, domestic supply ${c+d*(Pw+t)}, imports ${Mm}. Revenue: ${t} × ${Mm} = $${t*Mm}.`}}],
['tariffs,deadweight loss','Deadweight loss of a tariff',()=>{const b=R(2,6),d=R(2,6),t=R(1,6);
  return{q:`A small country's demand is <i>Q</i><sub>D</sub> = 200 − ${b}<i>P</i> and supply is <i>Q</i><sub>S</sub> = 10 + ${d}<i>P</i>. A $${t} tariff raises the domestic price by $${t} above the world price, and imports remain positive. What is the deadweight loss, in dollars?`,a:t*t*(b+d)/2,
  ex:`Domestic output rises by ${d} × ${t} = ${d*t} (production loss ½ × ${t} × ${d*t}) and consumption falls by ${b} × ${t} = ${b*t} (consumption loss ½ × ${t} × ${b*t}). Total: ${t*t*(b+d)/2}.`}}],
['import quotas,supply and demand','The price under a quota',()=>{const b=R(2,6),d=R(2,6),P=R(10,30),Q=R(5,40),a2=(b+d)*P+Q;
  return{q:`Domestic demand for sugar is ${a2} − ${b}<i>P</i> and domestic supply is ${d}<i>P</i> (tons, with <i>P</i> in cents a pound). The world price is well below the price the quota will produce. An import quota allows ${Q} tons in. What is the domestic price, in cents?`,a:P,
  ex:`With imports fixed at ${Q}, the price must make demand exceed domestic supply by ${Q}: ${a2} − ${b}P − ${d}P = ${Q}, so P = ${a2-Q}/${b+d} = ${P}.`}}],
['consumer surplus,tariffs','Consumer surplus lost to a tariff',()=>{const b=R(1,4),t=R(1,5),Pw=R(5,15),a=b*(Pw+t)+R(20,80);const q0=a-b*Pw,q1=a-b*(Pw+t),v=t*(q0+q1)/2;
  return{q:`Demand is <i>Q</i> = ${a} − ${b}<i>P</i>. A tariff raises the price consumers pay from $${Pw} to $${Pw+t}. How much consumer surplus is lost, in dollars?`,a:v,
  ex:`Quantity falls from ${q0} to ${q1}. The loss is the trapezoid ${t} × (${q0} + ${q1})/2 = ${v}.`}}]]},

{id:'34.2',t:'International trade and its effects on jobs, wages and working conditions',
q:[
['trade and jobs','According to OpenStax, does international trade mainly change the total number of jobs in a country, or which industries the jobs are in? Answer total or industries.',{w:['industries','which industries','which industries the jobs are in','industry']},'Over time the total number of jobs is set by the labour force and macroeconomic conditions.'],
['trade and jobs,comparative advantage','Fill in the word: trade shifts jobs toward industries in which a country has a ___ advantage.',{w:['comparative']},'And away from industries without one.'],
['wages,trade and jobs','Does trade with low-wage countries necessarily lower average wages in a high-income country? Answer yes or no.',{w:['no']},'Trade can raise average wages by raising productivity, though gains and losses are spread unevenly.'],
['working conditions,child labor','Which does OpenStax call morally objectionable: low wages and long hours in poor countries, or child and forced labour? Answer low wages or child labour.',{w:['child labour','child labor','child and forced labour','child and forced labor','forced labour','forced labor']},'Low wages may be the best option workers have; refusing to trade may leave them worse off.']],
g:[
['cost per job saved,protectionism','Cost per job saved',()=>{const N=R(2,20)*1000,per=R(10,90)*5000,C=N*per/1e6;
  return{q:`A tariff costs consumers $${C.toLocaleString('en-US')} million a year and is estimated to save ${N.toLocaleString('en-US')} jobs. What is the cost to consumers per job saved per year, in dollars?`,a:per,
  ex:`$${C} million ÷ ${N} = $${per.toLocaleString('en-US')} a year, often far more than the job pays.`}}],
['wages and productivity,wages','Wages that track productivity',()=>{const qa=R(4,12),qb=R(1,qa-1),w=R(10,40);
  return{q:`Workers in country A produce ${pl(qa,'unit')} an hour and in country B ${pl(qb,'unit')} an hour. If wages are proportional to productivity and A's wage is $${w} an hour, what is B's hourly wage, in dollars? Give it to 2 decimal places.`,a:DP(w*qb/qa,2),
  ex:`${w} × ${qb}/${qa} = $${(w*qb/qa).toFixed(2)}. Low wages go with low productivity, so B's labour is not cheaper per unit produced.`}}]]},

{id:'34.3',t:'Arguments in support of restricting imports',
q:[
['infant industry','What is the argument called that a young domestic industry needs temporary protection until it is efficient enough to compete? Answer in two words.',{w:['infant industry','infant-industry','infant industry argument','the infant industry argument','infant-industry argument']},'OpenStax notes it has sometimes worked, but often the protected industry never grows up.'],
['dumping,protectionism','According to OpenStax, are anti-dumping complaints often a convenient excuse for protectionism? Answer yes or no.',{w:['yes']},'It is hard to show that a price is below cost, and the complaints usually come from rival producers.'],
['national security,stockpiling','Instead of restricting imports to avoid depending on a foreign supplier of a key resource, OpenStax suggests it is often wiser to ___ it. Fill in one word.',{w:['stockpile','stockpiling','stockpile it']},'A stockpile guards against a cutoff without the yearly cost of protection.'],
['environmental protection,trade','Does closing a country to trade usually make its environment cleaner? Answer yes or no.',{w:['no']},'Only in a few extreme cases. Richer countries tend to demand cleaner environments, and trade raises incomes.'],
['safety standards,protectionism','For a safety standard not to be a disguised trade barrier, must it apply to domestic goods as well as to imports? Answer yes or no.',{w:['yes']},'Standards should apply equally and rest on science.']],
g:[
['dumping','Is it dumping',()=>{const c=R(200,900),p=c+pick([-150,-80,-40,40,90]),g=pick(['steel','shrimp','solar panels','tyres']);
  return{q:`A foreign firm sells ${g} in the United States at $${p} a ton. It costs the firm $${c} a ton to make. Using OpenStax's definition of dumping as selling goods below their cost of production, is this dumping? Answer yes or no.`,a:{w:[p<c?'yes':'no']},
  ex:`The price $${p} is ${p<c?'below':'above'} the cost $${c}, so ${p<c?'it is':'it is not'} dumping by that definition.`}}]]},

{id:'34.4',t:'How governments enact trade policy, and its tradeoffs (34.4 and 34.5)',
q:[
['wto,trade policy','In what year was the World Trade Organization founded?',{n:1995},'The WTO replaced the GATT secretariat on 1 January 1995.'],
['wto,gatt','The WTO grew out of an agreement signed in 1947. What was it called? Answer with its name or initials.',{w:['gatt','the gatt','general agreement on tariffs and trade','the general agreement on tariffs and trade']},'Under the GATT, rounds of negotiation cut tariffs steadily after the Second World War.'],
['trade agreements,political economy','Do treaty commitments make it easier or harder for a government to refuse a lobby\'s demand for protection? Answer easier or harder.',{w:['easier']},'Governments can point to their promises to other countries, which are harder to break than a domestic decision.'],
['trade adjustment assistance,tradeoffs','What is the US program that gives retraining and income support to workers who lose their jobs because of imports?',{w:['trade adjustment assistance','taa','trade adjustment assistance program']},'Cushioning the losers is the OpenStax answer to trade\'s effects on income distribution, rather than restricting trade.'],
['trade agreements,regional trade','Which agreement among the United States, Canada and Mexico replaced NAFTA in 2020? Answer with its initials.',{w:['usmca','the usmca','united states mexico canada agreement','cusma','t-mec']},'The United States–Mexico–Canada Agreement took effect on 1 July 2020.']]},

// ---- Autor, Dorn & Hanson ----
{id:'ADH',t:'Autor, Dorn and Hanson, "The China Syndrome"',
q:[
['trade adjustment,trade networks','Autor, Dorn and Hanson found that manufacturing job losses in US local labour markets exposed to Chinese imports were concentrated and long-lasting. Did the affected populations largely move away to other regions? Answer yes or no.',{w:['no']},'They found little population response: workers did not move easily, which standard models had assumed.','trd-3tk8jn'],
['instrumental variables,import exposure','Autor, Dorn and Hanson use the growth of Chinese imports into other high-income countries as a stand-in for China\'s supply-driven growth when they estimate the effect of US imports from China. What is this estimation method called? Answer in a few words.',{w:['instrumental variables','instrumental variable','iv','instrumental variables estimation','instrumental variable estimation','two-stage least squares','2sls','two stage least squares']},'If US imports rose because US demand was strong, a simple regression would understate the harm; the instrument isolates China\'s own growth.'],
['trade adjustment,government transfers','In the most exposed regions, did government transfer payments (disability, unemployment and other benefits) rise or fall? Answer rise or fall.',{w:['rise','rose','rises']},'Transfers rose substantially but did not make up for the lost earnings.'],
['import exposure,trade adjustment','Their main analysis covers the growth of Chinese imports over which period? Give the first and last years, separated by a comma.',{l:[1990,2007]},'1990–2007, in two periods, 1990–2000 and 2000–2007.']],
g:[
['import exposure','Import exposure of a commuting zone',()=>{const n=3,inds=['furniture','toys','electronics','textiles','footwear'].sort(()=>Math.random()-.5).slice(0,n),s=[R(2,10),R(2,10),R(2,10)],d=[R(5,40),R(5,40),R(5,40)];const v=s.reduce((a,x,i)=>a+x*d[i],0)/100;
  return{q:`In a commuting zone, ${inds.map((g,i)=>`${g} employs ${s[i]}%`).join(', ')} of all workers. Over a decade, US imports from China per US worker in each industry grew by ${inds.map((g,i)=>`$${d[i]} thousand in ${g}`).join(', ')}. Using the Autor–Dorn–Hanson exposure measure (each industry's import growth per worker, weighted by its share of local employment), find the zone's exposure, in thousands of dollars per worker.`,a:+v.toFixed(6),
  ex:`Σ share × import growth = ${s.map((x,i)=>`${x/100} × ${d[i]}`).join(' + ')} = ${+v.toFixed(4)} thousand dollars per worker.`}}],
['import exposure,trade adjustment','Predicted employment effect',()=>{const x=R(5,40)/10,v=0.6*x;
  return{q:`Autor, Dorn and Hanson estimate that each $1,000 per worker of import exposure over a decade lowers manufacturing employment as a share of the working-age population by about 0.6 percentage points. A commuting zone's exposure grows by $${(x*1000).toLocaleString('en-US')} per worker. By how many percentage points does the estimate predict its manufacturing employment share falls?`,a:DP(v,2),
  ex:`${x} × 0.6 = ${v.toFixed(2)} percentage points.`}}]]}
);

// ---- Final exam: its own problems, none from the quizzes ----
const FIN={q:[
['comparative advantage,pauper labor argument','A country pays its workers one tenth of what Home pays, and is less productive than Home in every good. Is Home necessarily better off refusing to trade with it? Answer yes or no.',{w:['no']},'Comparative advantage, not wages or absolute productivity, decides the gains, and both countries gain.'],
['specific factors,income distribution','In the specific factors model, food is made with labour and land. The price of food falls by 5% and the price of cloth is unchanged. In terms of both goods, does the real income of landowners rise or fall? Answer rise or fall.',{w:['fall','falls','it falls']},'The wage falls by less than 5%, so the return to land falls by more than 5%: landowners lose in terms of both goods.'],
['stolper-samuelson,heckscher-ohlin','In the Heckscher–Ohlin model a labour-abundant country opens to trade. Do workers there gain or lose in terms of both goods? Answer gain or lose.',{w:['gain','gains','they gain']},'The country exports the labour-intensive good, whose relative price rises, so the wage rises more than either price.'],
['leontief paradox,factor content of trade','By the Heckscher–Ohlin model, should the capital-abundant United States export capital-intensive or labour-intensive goods? Answer capital-intensive or labour-intensive.',{w:['capital-intensive','capital intensive','capital-intensive goods','capital intensive goods']},'That is why Leontief\'s finding that US exports were less capital-intensive than import substitutes was called a paradox.'],
['monetary trilemma,exchange rate policy','A country wants to keep a fixed exchange rate and also run its own monetary policy. Which of the three must it then restrict? Answer in a few words.',{w:['capital mobility','capital flows','free capital movement','free capital mobility','capital movements','movement of capital','free movement of capital','capital controls']},'Of the three — a fixed rate, free capital movement and independent monetary policy — it can keep only two, so it must limit capital flows.'],
['import quotas,quota rents','A tariff and an import quota raise the domestic price by the same amount. Which one usually costs the importing country more? Answer tariff or quota.',{w:['quota','the quota','an import quota','import quota']},'The quota\'s rents go to licence holders, often foreigners, while the tariff\'s revenue goes to the home government.'],
['trade adjustment,import exposure','Autor, Dorn and Hanson found that in local labour markets more exposed to Chinese imports, manufacturing employment fell. Did wages outside manufacturing there rise or fall? Answer rise or fall.',{w:['fall','fell','falls']},'Unemployment, non-participation and transfers rose and non-manufacturing wages fell: the adjustment was slow and the costs concentrated.'],
['intra-industry trade,economies of scale','Two identical countries, with the same resources and technology, trade with each other. Can they gain? Answer yes or no.',{w:['yes']},'Gains from economies of scale and variety do not need differences between the countries.']],
g:[
['comparative advantage,gains from trade','Hours saved by trading',()=>{for(;;){const aC=R(1,4),aW=R(2,8),pn=R(1,8),q=R(1,3);if(pn/q<=aC/aW)continue;const v=aW-aC*q/pn;
  return{q:`Home needs ${aC} hour${aC>1?'s':''} of labour for a pound of cheese and ${aW} hours for a gallon of wine; the world price of a pound of cheese is ${fr(pn,q)} gallons of wine. How many hours of labour does Home save on each gallon of wine it obtains by making cheese and trading, rather than making the wine itself? Give a number or a fraction.`,a:F(aW*pn-aC*q,pn),
  ex:`A gallon of wine costs ${fr(q,pn)} pound of cheese, which takes ${aC} × ${fr(q,pn)} = ${fr(aC*q,pn)} hours. Made directly it takes ${aW} hours, so trade saves ${fr(aW*pn-aC*q,pn)} hours.`}}}],
['relative wages,many goods','Which good sets the wage limit',()=>{for(;;){const a=[R(1,6),R(1,6),R(1,6)],b=[R(2,30),R(2,30),R(2,30)],r=a.map((x,i)=>b[i]/x);if(new Set(r).size<3)continue;const s=r.slice().sort((x,y)=>y-x);
  return{q:`Home makes and exports three goods. Home needs ${a[0]}, ${a[1]} and ${a[2]} hours for a unit of goods 1, 2 and 3; Foreign needs ${b[0]}, ${b[1]} and ${b[2]}. What is the highest relative wage <i>w</i>/<i>w</i>* at which Home can still undersell Foreign in all three? Give a number or a fraction.`,a:F(b[r.indexOf(s[2])],a[r.indexOf(s[2])]),
  ex:`Home undersells Foreign in good i while w/w* < a*/a. The ratios are ${r.map(x=>+x.toFixed(3)).join(', ')}, so the binding one is the smallest, ${fr(b[r.indexOf(s[2])],a[r.indexOf(s[2])])}.`}}}],
['specific factors,labor allocation','Workers move after a food price rise',()=>{for(;;){const s=sf(),P2=s.Pf+R(1,3),Lc2=(s.Pc*s.A-P2*s.B+P2*s.L)/(s.Pc+P2);if(Lc2<=1)continue;
  return{q:`Cloth's marginal product of labour is ${s.A} − <i>L</i><sub>C</sub> and food's is ${s.B} − <i>L</i><sub>F</sub>, with ${s.L} mobile workers in total. Cloth sells for $${s.Pc}. The price of food rises from $${s.Pf} to $${P2}. How many workers leave cloth for food? Give it to 2 decimal places.`,a:DP(s.Lc-Lc2,2),
  ex:`At $${s.Pf}: ${s.Pc}(${s.A} − L<sub>C</sub>) = ${s.Pf}(${s.B} − ${s.L} + L<sub>C</sub>) gives L<sub>C</sub> = ${s.Lc}. At $${P2}: L<sub>C</sub> = (${s.Pc}·${s.A} − ${P2}·${s.B} + ${P2}·${s.L})/(${s.Pc} + ${P2}) = ${Lc2.toFixed(3)}. So ${(s.Lc-Lc2).toFixed(2)} workers move to food.`}}}],
['labor mobility,wages','The wage after migration',()=>{const Lh=R(20,60),Lf=R(40,100),gap=2*R(2,20),B=Lf+R(5,30),A=B-Lf+Lh+gap;const w=A-Lh-gap/2;
  return{q:`Two countries make one good with labour and fixed land. The real wage equals the marginal product of labour: ${A} − <i>L</i> in the first and ${B} − <i>L</i>* in the second. They have ${Lh} and ${Lf} workers. After workers move freely, what is the common real wage?`,a:w,
  ex:`Total labour ${Lh+Lf} must split so that ${A} − L = ${B} − L*: L − L* = ${A-B}, so L = ${(Lh+Lf+A-B)/2} and the wage is ${A} − ${(Lh+Lf+A-B)/2} = ${w}.`}}],
['rybczynski,resources and output','More land, more of which good',()=>{const h=ho(),k=R(1,3),Qc=R(h.lf*k+3,40),Qf=R(10,30),L=h.lc*Qc+h.lf*Qf,T=h.tc*Qc+h.tf*Qf,dT=h.det*k;
  return{q:`${hoq(h)}. The economy fully employs ${L} hours of labour and ${T} acres of land. Land grows by ${dT} acres and labour does not change. By how much does cloth output change? Give a negative number for a fall.`,a:-h.lf*k,
  ex:`Changes satisfy ${h.lc}ΔQ<sub>C</sub> + ${h.lf}ΔQ<sub>F</sub> = 0 and ${h.tc}ΔQ<sub>C</sub> + ${h.tf}ΔQ<sub>F</sub> = ${dT}. So ΔQ<sub>F</sub> = ${h.lc*k} and ΔQ<sub>C</sub> = ${M(-h.lf*k)}: more land expands the land-intensive good, food, and shrinks cloth.`}}],
['factor prices,stolper-samuelson','Rent after a price change',()=>{for(;;){const h=ho(),w=R(2,10),r=R(4,12),Pc=h.lc*w+h.tc*r,Pf=h.lf*w+h.tf*r,P2=Pf+R(1,4);const w2=(Pc*h.tf-P2*h.tc)/h.det,r2=(h.lc*P2-h.lf*Pc)/h.det;if(w2<=0)continue;
  return{q:`${hoq(h)}. Both goods are produced with zero profits; cloth sells for $${Pc}. The price of food rises from $${Pf} to $${P2}. What is the new rent per acre? Give it to 2 decimal places.`,a:DP(r2,2),
  ex:`Solve ${h.lc}w + ${h.tc}r = ${Pc} and ${h.lf}w + ${h.tf}r = ${P2}: r = (${h.lc}·${P2} − ${h.lf}·${Pc})/${h.det} = ${r2.toFixed(4)} (it was ${r}), and w = ${w2.toFixed(4)} (it was ${w}). The rent rises by more than the price of food.`}}}],
['factor content of trade','Net factor services in trade',()=>{const h=ho(),X=R(5,40),Mm=R(5,40);const v=h.tc*X-h.tf*Mm;
  return{q:`${hoq(h)}. A country exports ${X} yards of cloth and imports ${Mm} units of food. How many acres of land services does it export, net? Give a negative number if it imports land services on net.`,a:v,
  ex:`Land in exports ${h.tc} × ${X} = ${h.tc*X}; in imports ${h.tf} × ${Mm} = ${h.tf*Mm}. Net exports of land services: ${M(v)}.`}}],
['exchange rates,currency conversion','A cross rate',()=>{const e1=pick([0.8,0.9,1.1,1.25]),e2=pick([100,120,140,150,160]);
  return{q:`One euro buys ${e1} dollars and one dollar buys ${e2} yen. How many yen does one euro buy? Give it to 2 decimal places.`,a:DP(e2*e1,2),
  ex:`A euro buys ${e1} dollars, each worth ${e2} yen: ${e1} × ${e2} = ${(e1*e2).toFixed(2)} yen.`}}],
['purchasing power parity,inflation','Expected depreciation from inflation',()=>{const pu=R(1,4),pm=R(6,20),v=((1+pm/100)/(1+pu/100)-1)*100;
  return{q:`Inflation is ${pm}% a year in Turkey and ${pu}% in the United States. If the exchange rate follows purchasing power parity, by what percentage does the number of lira per dollar rise over the year? Give it to 1 decimal place.`,a:DP(v,1),
  ex:`The rate is multiplied by ${1+pm/100}/${1+pu/100} = ${(1+v/100).toFixed(4)}, a rise of ${M(v.toFixed(1))}%, close to the inflation gap of ${pm-pu} points.`}}],
['appreciation,winners and losers','A weaker currency and a tourist',()=>{const e1=pick([100,120,125]),e2=e1+pick([20,25,40]),c=R(5,40)*1000;
  return{q:`An American plans to spend ¥${c.toLocaleString('en-US')} in Japan. Before the trip the rate moves from ${e1} to ${e2} yen per dollar. How many dollars does the change save the tourist? Give it to 2 decimal places.`,a:DP(c/e1-c/e2,2),
  ex:`Before: ${c}/${e1} = $${(c/e1).toFixed(2)}; after: ${c}/${e2} = $${(c/e2).toFixed(2)}. Saving: $${(c/e1-c/e2).toFixed(2)}. A stronger dollar helps Americans abroad.`}}],
['exchange rates,balance sheets','Earnings needed to repay a foreign loan',()=>{const D=R(1,20),e1=pick([4,5,8,10]),k=pick([1.2,1.5,2]),e2=e1*k;
  return{q:`A firm earns its revenue in pesos and must repay a loan of $${D} million, borrowed in dollars. The peso depreciates from ${e1} to ${+e2.toFixed(2)} pesos per dollar. By what percentage does the peso cost of repaying the loan rise?`,a:+((k-1)*100).toFixed(6),
  ex:`The peso cost goes from ${D*e1} to ${+(D*e2).toFixed(2)} million pesos, a rise of ${+((k-1)*100).toFixed(2)}%: the debt grows with the dollar's price.`}}],
['exchange rate policy,currency intervention','Reserves spent defending a peg',()=>{const ex=R(2,20),days=R(5,30),peg=pick([0.05,0.1,0.2,0.25]);
  return{q:`At its pegged rate of $${peg} per peso, the supply of pesos exceeds demand by ${ex} million pesos a day. How many million dollars of reserves does the central bank spend holding the peg for ${days} days?`,a:+(ex*days*peg).toFixed(6),
  ex:`It buys ${ex} × ${days} = ${ex*days} million pesos at $${peg} each: ${+(ex*days*peg).toFixed(4)} million dollars.`}}],
['tariffs,consumer surplus','Who pays for a tariff',()=>{const b=R(2,5),d=R(2,5),t=R(1,4),Pw=R(5,12),a=(b+d)*(Pw+t)+R(20,60),c=R(0,15);const q0=a-b*Pw,q1=a-b*(Pw+t),s0=c+d*Pw,s1=c+d*(Pw+t),cs=t*(q0+q1)/2,ps=t*(s0+s1)/2,rev=t*(q1-s1);
  return{q:`Demand is ${a} − ${b}<i>P</i>, domestic supply is ${c} + ${d}<i>P</i>, and the world price is $${Pw}. A $${t} tariff is imposed by a country too small to affect the world price. Find the net loss to the country: the consumers' loss minus the producers' gain and the tariff revenue.`,a:cs-ps-rev,
  ex:`Consumers lose ${t}(${q0} + ${q1})/2 = ${cs}. Producers gain ${t}(${s0} + ${s1})/2 = ${ps}. Revenue is ${t} × ${q1-s1} = ${rev}. Net loss: ${cs-ps-rev}, the two deadweight triangles.`}}],
['import quotas,quota rents','Size of the quota rents',()=>{const b=R(2,6),d=R(2,6),P=R(14,30),Pw=R(5,P-4),Q=R(5,40);const a2=(b+d)*P+Q;
  return{q:`Domestic demand for sugar is ${a2} − ${b}<i>P</i> and domestic supply is ${d}<i>P</i> (tons, <i>P</i> in cents a pound). The world price is ${Pw} cents and an import quota lets in ${Q} tons. How large are the quota rents, in ton-cents (the price gap times the quota)?`,a:(P-Pw)*Q,
  ex:`With imports of ${Q}, the domestic price solves ${a2} − ${b+d}P = ${Q}: P = ${P}. Each imported ton earns ${P} − ${Pw} = ${P-Pw}, so the rents are ${P-Pw} × ${Q} = ${(P-Pw)*Q}.`}}],
['economies of scale,average cost','Output needed to cut average cost',()=>{const Fx=R(2,10)*1200,c=R(5,30),Q=pick([100,200,300]),drop=Fx/Q/2;
  return{q:`A firm's cost is a fixed $${Fx.toLocaleString('en-US')} plus $${c} per unit, and it sells ${Q} units at home. How many units must it sell, with exports, for its average cost to fall by $${+drop.toFixed(4)}?`,a:2*Q,
  ex:`Average cost is ${Fx}/Q + ${c}. At ${Q} it is ${(Fx/Q+c).toFixed(2)}. Falling by ${+drop.toFixed(2)} means ${Fx}/Q = ${(Fx/Q/2).toFixed(2)}, so Q = ${2*Q}.`}}],
['cost per job saved,protectionism','Jobs saved for a given cost',()=>{const per=R(10,60)*10000,N=R(2,20)*500,C=per*N/1e6;
  return{q:`Each job saved by a quota costs consumers $${per.toLocaleString('en-US')} a year. The quota costs consumers $${C.toLocaleString('en-US')} million a year in all. How many jobs does it save?`,a:N,
  ex:`$${C} million ÷ $${per.toLocaleString('en-US')} = ${N} jobs.`}}],
['import exposure','Exposure from two industries',()=>{const s1=R(2,12),s2=R(2,12),d1=R(5,40),d2=R(5,40),x=R(2,8)*5,v=(s1*d1+s2*d2)/100;
  return{q:`A region's workforce is ${s1}% in furniture and ${s2}% in electronics, with no other import-competing industry. Over a decade, US imports from China grew by $${d1} thousand per US worker in furniture and $${d2} thousand per worker in electronics. A second region has exposure of $${x/10} thousand per worker. By how many thousand dollars per worker is the first region's exposure higher? Give a negative number if it is lower.`,a:+(v-x/10).toFixed(6),
  ex:`First region: ${s1/100} × ${d1} + ${s2/100} × ${d2} = ${+v.toFixed(4)}. Difference: ${+v.toFixed(4)} − ${x/10} = ${+(v-x/10).toFixed(4)}.`}}],
['dumping,protectionism','An anti-dumping duty',()=>{const c=R(300,900),p=c-R(20,150),q=R(2,20)*1000;
  return{q:`A foreign firm sells ${q.toLocaleString('en-US')} tons a year in the US at $${p} a ton while its cost is $${c} a ton. A duty equal to the gap between cost and price is imposed. How much would it raise a year, in dollars, if sales stayed the same?`,a:(c-p)*q,
  ex:`The gap is ${c} − ${p} = $${c-p} a ton, times ${q} tons: $${((c-p)*q).toLocaleString('en-US')}.`}}]]};

course('trd',{fresh:1,chs:{3:'The Ricardian model (Krugman, Obstfeld & Melitz)',4:'Specific factors and income distribution',5:'The Heckscher–Ohlin model',29:'Exchange rates and international capital flows (OpenStax)',33:'International trade (OpenStax)',34:'Globalization and protectionism (OpenStax)',ADH:'Evidence on import competition'},secs:SECS,fin:FIN});}
