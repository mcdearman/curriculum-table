// Growth, output, unemployment, by the sections of OpenStax, Principles of Economics 3e, chapters 19 to 26.
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Conceptual questions are typed too (a word such as rise, fall, yes, no), so the course needs no multiple choice.
// Amounts are typed as plain numbers, without $, % or thousands separators.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const fx=(x,d=1)=>M(+x.toFixed(d));
// a percent (or other number) to be rounded to d decimals
const P=(v,d=1)=>({n:v,tol:.51*10**-d+1e-9,show:fx(v,d)});
const YN=b=>b?{w:['yes','y'],show:'yes'}:{w:['no','n'],show:'no'};
const W=(...w)=>({w,show:w[0]});
const RISE=W('rise','rises','increase','increases','up','higher','raise'),FALL=W('fall','falls','decrease','decreases','down','lower','drop');
const RIGHT=W('right','to the right','rightward','out','outward'),LEFT=W('left','to the left','leftward','in','inward');
const PC='Give the percent as a number, rounded to one decimal place.';

// ---- Chapter 19: The macroeconomic perspective ----
SECS.push(
{id:'19.1',t:'Measuring the size of the economy: gross domestic product',
q:[
['gdp','Does this year’s resale of a used car built in 2015 count in this year’s GDP? Answer yes or no.',YN(0),'GDP counts new final production. The car was counted in 2015; only the dealer’s fee for the resale service counts now.','mac-pxds84'],
['gdp,value added','A bakery buys flour for $200 and sells the bread it bakes for $500. What is the bakery’s value added, in dollars?',{n:300},'Value added is sales minus purchased inputs: 500 − 200 = 300. Summing value added at every stage gives the value of the final good.'],
['gdp,expenditure components','Is a Social Security payment counted in government spending (G) in GDP? Answer yes or no.',YN(0),'It is a transfer payment, not a purchase of goods or services. It counts only when the recipient spends it, as consumption.'],
['gdp','A parent’s unpaid childcare at home: does it count in GDP? Answer yes or no.',YN(0),'GDP counts production that is bought and sold in markets. The same care bought from a nanny would count.']],
g:[
['expenditure components,gdp','GDP from its components',()=>{const C=R(80,140)*100,I=R(15,35)*100,G=R(20,40)*100,X=R(10,30)*100,Mm=R(12,36)*100;
  return{q:`An economy’s consumption is ${C}, investment ${I}, government purchases ${G}, exports ${X} and imports ${Mm} (billions of dollars). What is GDP, in billions?`,a:C+I+G+X-Mm,ex:`GDP = C + I + G + (X − M) = ${C} + ${I} + ${G} + (${X} − ${Mm}) = ${C+I+G+X-Mm}.`}}],
['value added,gdp','Value added along a chain',()=>{const a=R(1,4)*100,b=a+R(1,4)*100,c=b+R(1,5)*100;
  return{q:`A farmer grows wheat with no purchased inputs and sells it to a miller for $${a}. The miller sells flour to a baker for $${b}, and the baker sells bread to consumers for $${c}. How much does this chain add to GDP, in dollars?`,a:c,ex:`Adding values added: ${a} + (${b} − ${a}) + (${c} − ${b}) = ${c}, the value of the final good. Counting every sale (${a+b+c}) would double count.`}}],
['expenditure components,gdp','The missing component',()=>{const C=R(80,140)*100,I=R(15,35)*100,G=R(20,40)*100,nx=R(-10,5)*100,Y=C+I+G+nx;
  return{q:`GDP is ${Y}, consumption ${C}, investment ${I} and government purchases ${G} (billions). What are net exports, in billions? Use a minus sign for a deficit.`,a:nx,ex:`X − M = GDP − C − I − G = ${Y} − ${C} − ${I} − ${G} = ${M(nx)}.`}}]]},

{id:'19.2',t:'Adjusting nominal values to real values',
q:[
['gdp deflator','What is the value of the GDP deflator in its base year?',{n:100},'In the base year, real and nominal GDP are measured at the same prices, so the index is 100.'],
['nominal vs real','If nominal GDP rises 5% and real GDP is unchanged, what has happened to the price level? Answer rose, fell or unchanged.',W('rose','rise','risen','up','increased'),'All of the nominal growth came from higher prices: about 5% inflation.']],
g:[
['real gdp,inflation','Real GDP growth',()=>{let n=R(4,10),i=R(1,3);return{q:`Nominal GDP grows ${n}% and prices rise ${i}%. Roughly what is real growth, in percent? Give a number.`,a:n-i,tol:.25,ex:`About ${n} − ${i} = ${n-i}%.`}}],
['real gdp,gdp deflator','Real GDP from nominal',()=>{const d=R(105,140),r=R(50,200)*100,n=r*d/100;
  return{q:`Nominal GDP is ${n} billion and the GDP deflator is ${d} (base year = 100). What is real GDP, in billions of base-year dollars?`,a:r,ex:`Real GDP = nominal GDP / (deflator/100) = ${n} / ${d/100} = ${r}.`}}],
['gdp deflator,real gdp','The deflator',()=>{const r=R(50,200)*100,d=R(102,150),n=r*d/100;
  return{q:`Nominal GDP is ${n} billion and real GDP (in base-year prices) is ${r} billion. What is the GDP deflator? (Base year = 100.)`,a:d,ex:`Deflator = 100 × nominal/real = 100 × ${n}/${r} = ${d}.`}}],
['real gdp,nominal vs real','Real growth between two years',()=>{const n1=R(150,250)*100,g=R(2,9),d1=R(100,120),dd=R(1,5),n2=Math.round(n1*(1+g/100)),d2=d1+dd,v=100*((n2/d2)/(n1/d1)-1);
  return{q:`Nominal GDP was ${n1} in year 1 and ${n2} in year 2 (billions). The GDP deflator was ${d1} in year 1 and ${d2} in year 2. By what percent did real GDP grow? ${PC}`,a:P(v),
  ex:`Real GDP: ${n1}/${d1/100} = ${(n1*100/d1).toFixed(1)} and ${n2}/${d2/100} = ${(n2*100/d2).toFixed(1)}. Growth = ${v.toFixed(1)}%.`}}]]},

{id:'19.3',t:'Tracking real GDP over time',
q:[
['business cycles','What is the lowest point of a recession, before output starts to recover, called?',W('trough','the trough'),'A business cycle runs from peak to trough (the recession) and from trough to the next peak (the expansion).'],
['business cycles','In the United States, which private organisation officially dates the start and end of recessions? Give its initials.',W('nber','national bureau of economic research','the nber'),'The National Bureau of Economic Research’s Business Cycle Dating Committee.'],
['business cycles,real gdp','Over the long run since 1900, has US real GDP mostly grown, interrupted by recessions, or mostly stayed flat? Answer grown or flat.',W('grown','grew','grow','growth'),'Real GDP has grown many times over; recessions are dips in a rising trend.']],
g:[
['business cycles,real gdp','Depth of a recession',()=>{const pk=R(150,200)*100,v=R(10,60)/10,tr=Math.round(pk*(1-v/100));const x=100*(pk-tr)/pk;
  return{q:`Real GDP was ${pk} billion at the peak and ${tr} billion at the trough. By what percent did it fall? ${PC}`,a:P(x),ex:`(${pk} − ${tr})/${pk} = ${x.toFixed(1)}%.`}}],
['real gdp,compound growth','Average annual growth',()=>{const a=R(100,200)*10,n=R(5,30),g=R(10,40)/10,b=Math.round(a*(1+g/100)**n),v=100*((b/a)**(1/n)-1);
  return{q:`Real GDP grew from ${a} to ${b} (billions) over ${n} years. What was the average annual growth rate, compounded? ${PC}`,a:P(v),ex:`(${b}/${a})^(1/${n}) − 1 = ${v.toFixed(1)}%.`}}],
['real gdp,compound growth','Growing for years',()=>{const a=R(10,30)*100,g=R(1,5),n=R(5,25),b=a*(1+g/100)**n;
  return{q:`Real GDP is ${a} billion and grows ${g}% a year. What will it be after ${n} years, in billions? Round to the nearest whole number.`,a:{n:b,tol:.51,show:String(Math.round(b))},ex:`${a} × 1.0${g}^${n} ≈ ${Math.round(b)}.`}}]]},

{id:'19.4',t:'Comparing GDP among countries',
q:[
['ppp,exchange rates','A haircut costs ¥2000 in Japan and $20 in the United States. What exchange rate, in yen per dollar, would make the haircut cost the same in both (its purchasing power parity rate)?',{n:100},'2000 yen buys what 20 dollars buys, so 100 yen per dollar.'],
['gdp per capita','To compare living standards across countries, should you use total GDP or GDP per capita? Answer total or per capita.',W('per capita','gdp per capita','per person'),'A large country can have a large GDP but low income per person; dividing by population fixes that.']],
g:[
['exchange rates,gdp','Converting GDP',()=>{const e=pick([5,8,10,20,50,100]),g=R(20,200)*e*10;
  return{q:`A country’s GDP is ${g} billion pesos and the exchange rate is ${e} pesos per US dollar. What is its GDP in billions of dollars?`,a:g/e,ex:`${g} / ${e} = ${g/e}.`}}],
['gdp per capita','GDP per person',()=>{const pop=R(5,300),y=R(2,70)*1000,g=pop*y/1000;
  return{q:`A country has GDP of ${g} billion dollars and a population of ${pop} million. What is its GDP per capita, in dollars?`,a:y,ex:`${g} billion dollars / ${pop} million people = ${y} dollars per person.`}}],
['ppp,gdp per capita','PPP and market exchange rates',()=>{const m=pick([10,20,40,50]),p=m/pick([2,4,5]),y=R(10,80)*1000;
  return{q:`Income per person in a country is ${y*m} rupees. The market exchange rate is ${m} rupees per dollar, but the purchasing power parity rate is ${p} rupees per dollar. What is income per person in PPP dollars?`,a:y*m/p,
  ex:`${y*m}/${p} = ${y*m/p}. At market rates it is only ${y}; prices of local goods are lower, so PPP shows more buying power.`}}]]},

{id:'19.5',t:'How well GDP measures the well-being of society',
q:[
['well-being,gdp','Does GDP count the value of leisure time? Answer yes or no.',YN(0),'A country where people work fewer hours for the same output is better off, but GDP does not show it.'],
['well-being,gdp','After an oil spill, $1 billion is spent on the cleanup. Does measured GDP rise because of the spending? Answer yes or no.',YN(1),'The cleanup is production that is paid for, so it counts, though the spill itself made people worse off.'],
['well-being,gdp','Does GDP subtract damage to the environment, such as pollution? Answer yes or no.',YN(0),'GDP measures market output, not the costs to health or nature that come with it.']],
g:[
['gdp per capita,well-being','GDP per capita growth',()=>{const g=R(10,50)/10,n=R(0,25)/10,v=100*((1+g/100)/(1+n/100)-1);
  return{q:`Real GDP rises ${fx(g)}% while population rises ${fx(n)}%. By what percent does real GDP per capita change? ${PC}`,a:P(v),ex:`Exactly: (1 + ${g/100})/(1 + ${n/100}) − 1 = ${v.toFixed(1)}%, close to ${fx(g)} − ${fx(n)}.`}}],
['gdp per capita,well-being','When GDP growth is not enough',()=>{let n,g;do{n=R(15,35)/10;g=R(5,30)/10}while(n===g);const v=100*((1+g/100)/(1+n/100)-1);
  return{q:`In a country, real GDP grows ${fx(g)}% a year and the population ${fx(n)}% a year. Does real GDP per capita rise or fall?`,a:g>n?RISE:FALL,ex:`Per capita growth ≈ ${fx(g)} − ${fx(n)} = ${fx(v)}%, so it ${g>n?'rises':'falls'}.`}}]]},

// ---- Chapter 20: Economic growth ----
{id:'20.1',t:'The relatively recent arrival of economic growth',
q:[
['economic growth','In which country did the Industrial Revolution begin?',W('britain','great britain','england','uk','united kingdom','the united kingdom'),'In Great Britain, from the late 1700s, before spreading to Europe and the United States.'],
['economic growth','For most of history before the Industrial Revolution, did average income per person grow by more or less than 1% a year? Answer more or less.',W('less','less than 1%'),'Growth was close to zero for centuries. Sustained growth of 1–2% a year is a modern phenomenon.']],
g:[
['economic growth,exponential growth','Doubling time',()=>{let g=[1,2,3.5,5,7,10][R(0,5)];return{q:`Using the rule of 70, how many years does it take for income growing at ${g}% a year to double?`,a:70/g,tol:.6,ex:`70 ÷ ${g} = ${70/g}. It comes from ln 2 ≈ 0.69.`}}],
['compound growth,economic growth','A century of growth',()=>{const g=pick([1,1.5,2,2.5,3]),n=pick([50,100]),f=(1+g/100)**n;
  return{q:`Income per person grows ${g}% a year for ${n} years. By what factor does it multiply? Round to one decimal place.`,a:P(f),ex:`(1 + ${g/100})^${n} ≈ ${f.toFixed(1)}. Small rates compound to large changes.`}}],
['compound growth,economic growth','Long-run average growth',()=>{const n=pick([100,150,200]),f=pick([3,5,10,20]),v=100*(f**(1/n)-1);
  return{q:`Income per person rose ${f}-fold over ${n} years. What average annual growth rate does that imply? Give the percent, rounded to two decimal places.`,a:P(v,2),ex:`${f}^(1/${n}) − 1 = ${v.toFixed(2)}%.`}}]]},

{id:'20.2',t:'Labor productivity and economic growth',
q:[
['labor productivity','Labor productivity is output per what? Answer in one or two words.',W('hour','hour worked','hour of work','worker','labor hour','labour hour','hours worked'),'Output divided by hours worked (or by workers): the value each hour of work produces.']],
g:[
['labor productivity','Output per hour',()=>{const h=R(100,400),p=R(30,90),y=h*p;
  return{q:`An economy produces ${y} billion dollars of real output with ${h} billion hours of work. What is labor productivity, in dollars per hour?`,a:p,ex:`${y}/${h} = ${p}.`}}],
['labor productivity,economic growth','Sources of output growth',()=>{const a=R(5,30)/10,b=R(0,20)/10;
  return{q:`Labor productivity grows ${fx(a)}% a year and hours worked grow ${fx(b)}% a year. Roughly how fast does real output grow, in percent a year? Give a number.`,a:P(a+b),ex:`Output = productivity × hours, so growth rates add: ${fx(a)} + ${fx(b)} = ${fx(a+b)}%.`}}],
['labor productivity,compound growth','Productivity growth adds up',()=>{const g1=R(10,30)/10,g2=g1+R(5,15)/10,n=pick([20,25,30,40]),v=100*(((1+g2/100)/(1+g1/100))**n-1);
  return{q:`Two countries start with equal productivity. One’s grows ${fx(g1)}% a year and the other’s ${fx(g2)}% a year. After ${n} years, how much higher is the faster country’s productivity, in percent? Round to the nearest whole percent.`,a:{n:v,tol:.51,show:String(Math.round(v))},
  ex:`Ratio = (1 + ${g2/100})^${n}/(1 + ${g1/100})^${n} = ${(1+v/100).toFixed(3)}, so about ${Math.round(v)}% higher.`}}],
['compound growth,labor productivity','Years to double productivity',()=>{const g=pick([1,1.4,2,2.5,3.5]),v=Math.log(2)/Math.log(1+g/100);
  return{q:`If labor productivity grows ${g}% a year, how many years does it take to double? Use the exact compound-growth calculation and round to one decimal place.`,a:P(v),ex:`ln 2 / ln(1 + ${g/100}) = ${v.toFixed(1)} years; the rule of 70 gives ${(70/g).toFixed(1)}.`}}]]},

{id:'20.3',t:'Components of economic growth',
q:[
['solow model,economic growth','In the Solow model, a permanently higher saving rate raises what in the long run: the level of income per person, its growth rate, or both? Answer level, growth rate or both.',W('level','the level','level of income'),'Diminishing returns to capital eventually stop the extra growth, leaving a higher level but the same long-run growth rate.','mac-1nyh27d'],
['aggregate production function,economic growth','Of physical capital, human capital and technology, which can by itself keep raising output per worker without limit?',W('technology','technological change','technology change','tech'),'Adding capital per worker runs into diminishing returns; improvements in technology do not.'],
['aggregate production function','With technology and the number of workers fixed, does each extra machine add more or less output than the one before? Answer more or less.',W('less'),'Diminishing marginal returns to capital.']],
g:[
['growth accounting,aggregate production function','Growth accounting',()=>{const a=pick([.3,1/3,.4]),gy=R(15,40)/10,gk=R(10,50)/10,ga=gy-a*gk;
  return{q:`Output per worker grows ${fx(gy)}% a year and capital per worker ${fx(gk)}% a year. Capital’s share of income is ${a===1/3?'1/3':a}. With <i>y</i> = <i>A k</i><sup>α</sup>, how much of the growth, in percentage points, comes from technology? Round to two decimal places.`,a:P(ga,2),
  ex:`g_y = g_A + α g_k, so g_A = ${fx(gy)} − ${a===1/3?'(1/3)':a} × ${fx(gk)} = ${ga.toFixed(2)}.`}}],
['aggregate production function','Output from a production function',()=>{const A=R(1,5),k=pick([8,27,64,125]),L=pick([1,8,27,64]),y=A*Math.cbrt(k)*Math.cbrt(L)**2;
  return{q:`Output is <i>Y</i> = <i>A K</i><sup>1/3</sup><i>L</i><sup>2/3</sup> with <i>A</i> = ${A}, <i>K</i> = ${k} and <i>L</i> = ${L}. What is <i>Y</i>?`,a:Math.round(y),ex:`${A} × ${k}^(1/3) × ${L}^(2/3) = ${A} × ${Math.cbrt(k)} × ${Math.round(Math.cbrt(L)**2)} = ${Math.round(y)}.`}}],
['aggregate production function,growth accounting','Diminishing returns in numbers',()=>{const A=R(2,6),k=pick([1,4,9,16,25]),r=Math.sqrt(k),d=A*(Math.sqrt(4*k)-r);
  return{q:`Output per worker is <i>y</i> = ${A}√<i>k</i>. If capital per worker rises from ${k} to ${4*k} (four times as much), by how much does output per worker rise?`,a:d,ex:`${A}√${4*k} − ${A}√${k} = ${2*A*r} − ${A*r} = ${d}. Quadrupling capital only doubles output.`}}]]},

{id:'20.4',t:'Economic convergence',
q:[
['convergence','Do diminishing returns to capital favour faster growth in capital-poor or capital-rich countries? Answer poor or rich.',W('poor','capital-poor','capital poor','poor countries'),'Where capital is scarce, each addition adds more output, so the same investment yields more growth.'],
['convergence,technology','Can a low-income country raise productivity by adopting technologies already invented elsewhere, without inventing them? Answer yes or no.',YN(1),'Catch-up through borrowed technology is one of the main arguments for convergence.']],
g:[
['convergence,compound growth','Years to catch up',()=>{const r=pick([2,4,8]),g1=R(5,8),g2=R(1,3),v=Math.log(r)/Math.log((1+g1/100)/(1+g2/100));
  return{q:`A rich country’s income per person is ${r} times a poorer country’s. The poorer country grows ${g1}% a year and the rich one ${g2}%. How many years until the poorer country catches up? Round to one decimal place.`,a:P(v),ex:`Solve (${1+g1/100}/${1+g2/100})^t = ${r}: t = ln ${r}/ln(${(1+g1/100)/(1+g2/100)}) ≈ ${v.toFixed(1)}.`}}],
['convergence','The absolute gap can widen',()=>{const yp=R(1,5)*1000,yr=R(20,60)*1000,gp=R(4,8),gr=R(1,3),d=yr*gr/100-yp*gp/100;
  return{q:`A poor country has income per person $${yp} and grows ${gp}% a year; a rich country has $${yr} and grows ${gr}%. After one year, by how many dollars has the gap between them changed? (Positive if it widened.)`,a:d,
  ex:`The rich country gains ${yr*gr/100}, the poor ${yp*gp/100}: the gap changes by ${M(d)}. Faster percentage growth can still mean a widening dollar gap at first.`}}],
['convergence,compound growth','Relative income after years',()=>{const r=pick([10,20,25]),g1=R(4,7),g2=R(1,2),n=pick([20,30,40]),v=100/r*((1+g1/100)/(1+g2/100))**n;
  return{q:`A poor country’s income per person is ${100/r}% of a rich country’s. It grows ${g1}% a year and the rich country ${g2}%. After ${n} years, what percent of the rich country’s income does it have? ${PC}`,a:P(v),
  ex:`${fx(100/r,2)} × (${1+g1/100}/${1+g2/100})^${n} = ${v.toFixed(1)}%.`}}]]},

// ---- Chapter 21: Unemployment ----
{id:'21.1',t:'How economists define and compute the unemployment rate',
q:[
['unemployment,labor force','Someone who wants a job but has stopped looking for one is counted as employed, unemployed, or not in the labor force?',W('not in the labor force','not in the labour force','not in labor force','not in labour force','out of the labor force','out of the labour force'),'Only people actively looking count as unemployed. So the unemployment rate can fall for bad reasons, when discouraged workers give up.','mac-7orta3'],
['unemployment rate,labor force','If discouraged workers start looking for jobs again but have not found any yet, does the unemployment rate rise or fall?',RISE,'They join the labor force as unemployed, raising both the number unemployed and the labor force, and the rate rises.'],
['unemployment,labor force','A person works 10 hours a week but wants a full-time job. Is she counted as employed or unemployed?',W('employed'),'Anyone who did paid work counts as employed. She is underemployed, which the headline rate does not show.']],
g:[
['unemployment rate','The unemployment rate',()=>{const E=R(100,160)*1000,U=R(3,15)*1000,v=100*U/(E+U);
  return{q:`${E} thousand people are employed and ${U} thousand are unemployed. What is the unemployment rate? ${PC}`,a:P(v),ex:`U/(E + U) = ${U}/${E+U} = ${v.toFixed(1)}%.`}}],
['labor force participation','The participation rate',()=>{const pop=R(200,260)*1000,LF=Math.round(pop*R(58,68)/100),v=100*LF/pop;
  return{q:`The adult population (16 and over, not in institutions) is ${pop} thousand and the labor force is ${LF} thousand. What is the labor force participation rate? ${PC}`,a:P(v),ex:`${LF}/${pop} = ${v.toFixed(1)}%.`}}],
['unemployment rate,labor force','Unemployment from the rate',()=>{const LF=R(50,170)*1000,u=R(30,100)/10;
  return{q:`The labor force is ${LF} thousand and the unemployment rate is ${fx(u)}%. How many thousand people are unemployed?`,a:{n:LF*u/100,tol:.51,show:String(Math.round(LF*u/100))},ex:`${fx(u)}% of ${LF} thousand = ${(LF*u/100).toFixed(0)} thousand.`}}]]},

{id:'21.2',t:'Patterns of unemployment',
q:[
['unemployment history','In the worst years of the Great Depression, roughly what was the US unemployment rate? Give a percent.',{n:25,tol:1.5,show:'about 25'},'It reached about 25% in 1933.'],
['unemployment history','In the 2008–2009 Great Recession, US unemployment peaked near what percent? Give a whole number.',{n:10,tol:.6,show:'about 10'},'It reached 10% in October 2009.'],
['unemployment patterns','Are unemployment rates for teenagers typically higher or lower than for older workers?',W('higher','more','greater'),'Young workers have less experience and change jobs more, so their rates are typically several times higher.'],
['unemployment patterns','Historically, the US unemployment rate for Black workers has been about how many times the rate for white workers? Give a whole number.',{n:2,tol:.3,show:'about 2'},'Roughly double, in both good and bad years.']],
g:[
['unemployment rate,unemployment patterns','Rates by group',()=>{const e1=R(50,90),u1=R(3,8),e2=R(5,15),u2=R(1,4),v=100*u2/(e2+u2);
  return{q:`Among adults, ${e1} million are employed and ${u1} million unemployed. Among teenagers in the labor force, ${e2} million are employed and ${u2} million unemployed. What is the teenage unemployment rate? ${PC}`,a:P(v),ex:`${u2}/(${e2} + ${u2}) = ${v.toFixed(1)}%. (Adults: ${(100*u1/(e1+u1)).toFixed(1)}%.)`}}]]},

{id:'21.3',t:'What causes changes in unemployment over the short run',
q:[
['cyclical unemployment','Which kind of unemployment rises in recessions and falls in expansions?',W('cyclical','cyclical unemployment'),'Cyclical unemployment follows the business cycle.'],
['sticky wages,cyclical unemployment','When demand for labor falls in a recession, wages often do not fall to clear the market. What word does OpenStax use for wages that adjust slowly?',W('sticky','sticky wages','sticky downward'),'Wages are sticky downward, so a fall in labor demand shows up as unemployment rather than lower pay.'],
['sticky wages','The theory that firms pay above the market wage because it makes workers more productive is called the ___ wage theory. Fill in the word.',W('efficiency'),'Efficiency wage theory: higher pay raises effort and loyalty and cuts turnover.']],
g:[
['sticky wages,cyclical unemployment','Unemployment at a sticky wage',()=>{const b=R(2,5),d=R(2,5),w0=R(10,30),q0=R(100,200),a=q0-b*w0,c=q0+d*w0,ws=w0+R(2,8),u=(a+b*ws)-(c-d*ws);
  return{q:`Labor supply is <i>L</i><sup>S</sup> = ${a} + ${b}<i>w</i> and labor demand is <i>L</i><sup>D</sup> = ${c} − ${d}<i>w</i> (thousands of workers, wage <i>w</i> in dollars). If the wage is stuck at ${ws}, how many thousand workers are unemployed?`,a:u,
  ex:`At w = ${ws}: supply ${a+b*ws}, demand ${c-d*ws}, a surplus of ${u}. (The market-clearing wage is ${w0}.)`}}],
['sticky wages,labor market equilibrium','The market-clearing wage',()=>{const b=R(2,5),d=R(2,5),w0=R(10,30),q0=R(100,200),a=q0-b*w0,c=q0+d*w0;
  return{q:`Labor supply is <i>L</i><sup>S</sup> = ${a} + ${b}<i>w</i> and labor demand is <i>L</i><sup>D</sup> = ${c} − ${d}<i>w</i>. What wage clears the market?`,a:w0,ex:`${a} + ${b}w = ${c} − ${d}w gives w = ${c-a}/${b+d} = ${w0}.`}}],
['cyclical unemployment,labor market equilibrium','A fall in labor demand',()=>{const b=R(2,5),d=R(2,5),w0=R(10,30),q0=R(100,200),a=q0-b*w0,c=q0+d*w0,s=R(2,8)*(b+d),u=s;
  return{q:`Labor supply is <i>L</i><sup>S</sup> = ${a} + ${b}<i>w</i> and labor demand is <i>L</i><sup>D</sup> = ${c} − ${d}<i>w</i>, and the wage is at its market-clearing level ${w0}. In a recession labor demand falls by ${s} thousand at every wage, but the wage stays at ${w0}. How many thousand become unemployed?`,a:u,
  ex:`At w = ${w0}, demand falls from ${q0} to ${q0-s} while supply stays ${q0}: ${u} thousand. A flexible wage would have fallen to ${w0-s/(b+d)} instead.`}}]]},

{id:'21.4',t:'What causes changes in unemployment over the long run',
q:[
['frictional unemployment','A software engineer has quit and is spending a few weeks choosing between job offers. Which kind of unemployment is this: frictional, structural or cyclical?',W('frictional'),'Time spent matching workers and jobs is frictional unemployment.'],
['structural unemployment','A coal miner’s mine has closed and the available jobs need skills he does not have. Which kind of unemployment is this: frictional, structural or cyclical?',W('structural'),'A mismatch between workers’ skills or places and the jobs on offer is structural.'],
['natural rate','Does more generous unemployment insurance tend to raise or lower the natural rate of unemployment?',RISE,'It lets the unemployed search longer, which raises frictional unemployment (though it may improve matches).']],
g:[
['natural rate,frictional unemployment,structural unemployment','The natural rate',()=>{const f=R(10,30)/10,s=R(10,30)/10;
  return{q:`Frictional unemployment is ${fx(f)}% and structural unemployment is ${fx(s)}% of the labor force. What is the natural rate of unemployment, in percent? Give a number.`,a:P(f+s),ex:`Natural rate = frictional + structural = ${fx(f+s)}%.`}}],
['cyclical unemployment,natural rate','Cyclical unemployment',()=>{const n=R(35,60)/10,c=R(-15,50)/10,u=n+c;
  return{q:`The unemployment rate is ${fx(u)}% and the natural rate is ${fx(n)}%. What is the cyclical unemployment rate, in percent? (Negative if unemployment is below the natural rate.)`,a:P(c),ex:`${fx(u)} − ${fx(n)} = ${fx(c)}.`}}],
['natural rate,unemployment rate','Unemployed at the natural rate',()=>{const LF=R(80,170)*1000,n=R(40,60)/10;
  return{q:`The labor force is ${LF} thousand and the economy is at its natural rate of unemployment, ${fx(n)}%. How many thousand people are unemployed even though output is at potential?`,a:{n:LF*n/100,tol:.51,show:String(Math.round(LF*n/100))},ex:`${fx(n)}% of ${LF} = ${(LF*n/100).toFixed(0)} thousand: frictional and structural unemployment never vanish.`}}]]},

// ---- Chapter 22: Inflation ----
{id:'22.1',t:'Tracking inflation',
q:[
['price index','A price index is set to what value in its base year?',{n:100},'Each year’s basket cost is divided by the base-year cost and multiplied by 100.']],
g:[
['price index,inflation','A basket’s price index',()=>{const a=R(2,6),b=R(3,8),qa=R(5,20),qb=R(5,20),a2=a+R(0,3),b2=b+R(0,3),c1=a*qa+b*qb,c2=a2*qa+b2*qb,v=100*c2/c1;
  return{q:`A basket holds ${qa} units of food and ${qb} units of clothing. In the base year, food costs $${a} and clothing $${b}; this year food costs $${a2} and clothing $${b2}. What is this year’s price index? Round to one decimal place.`,a:P(v),
  ex:`Base cost ${qa}·${a} + ${qb}·${b} = ${c1}; this year ${qa}·${a2} + ${qb}·${b2} = ${c2}. Index = 100 × ${c2}/${c1} = ${v.toFixed(1)}.`}}],
['inflation,price index','Inflation from an index',()=>{const i1=R(1000,3000)/10,g=R(5,90)/10,i2=+(i1*(1+g/100)).toFixed(1),v=100*(i2/i1-1);
  return{q:`A price index was ${fx(i1)} last year and is ${fx(i2)} this year. What was the inflation rate? ${PC}`,a:P(v),ex:`(${fx(i2)} − ${fx(i1)})/${fx(i1)} = ${v.toFixed(1)}%.`}}],
['inflation,price index','Basket cost and inflation',()=>{const c1=R(200,600),g=R(1,9),c2=Math.round(c1*(1+g/100));const v=100*(c2/c1-1);
  return{q:`A fixed basket of goods cost $${c1} last year and costs $${c2} this year. By what percent did prices rise? ${PC}`,a:P(v),ex:`(${c2} − ${c1})/${c1} = ${v.toFixed(1)}%.`}}],
['price index','Changing the base year',()=>{const a=R(80,120),b=a+R(10,60),v=100*b/a;
  return{q:`On an index with base year 2000, the price level is ${a} in 2010 and ${b} in 2020. Rebased so that 2010 = 100, what is the 2020 value? Round to one decimal place.`,a:P(v),ex:`100 × ${b}/${a} = ${v.toFixed(1)}.`}}]]},

{id:'22.2',t:'How to measure changes in the cost of living',
q:[
['cost of living biases,cpi','Does the CPI tend to overstate or understate the true rise in the cost of living?',W('overstate','overstates','over'),'Substitution, quality improvements and new goods all make the fixed basket overstate it, by about 1.1 percentage points a year in the Boskin Commission’s 1996 estimate; later estimates are smaller.'],
['cost of living biases','Consumers switch toward goods whose prices have risen less, but a fixed basket ignores this. What is this bias called?',W('substitution','substitution bias'),'Substitution bias.'],
['cpi,gdp deflator','Which index covers only goods and services bought by households: the CPI or the GDP deflator?',W('cpi','consumer price index','the cpi'),'The GDP deflator covers all domestic production, including investment and government purchases.']],
g:[
['cpi,real wages','Old dollars in today’s',()=>{const c1=R(30,150),c2=c1+R(20,150),s=R(10,60)*1000,v=s*c2/c1;
  return{q:`A salary was $${s} when the CPI was ${c1}. The CPI is now ${c2}. What salary today has the same purchasing power? Round to the nearest dollar.`,a:{n:v,tol:.51,show:String(Math.round(v))},ex:`${s} × ${c2}/${c1} ≈ ${Math.round(v)}.`}}],
['real wages,inflation','Real wage growth',()=>{const w=R(10,60)/10,p=R(10,60)/10,v=100*((1+w/100)/(1+p/100)-1);
  return{q:`Nominal wages rise ${fx(w)}% while the CPI rises ${fx(p)}%. By what percent do real wages change? Give the exact figure, rounded to one decimal place (negative for a fall).`,a:P(v),ex:`(1 + ${w/100})/(1 + ${p/100}) − 1 = ${v.toFixed(1)}%.`}}],
['cost of living biases,inflation','Correcting for bias',()=>{const m=R(20,50)/10,b=R(5,10)/10;
  return{q:`Measured CPI inflation is ${fx(m)}%, and the CPI is estimated to overstate the true rise in the cost of living by ${fx(b)} percentage point${b===1?'':'s'}. What is the true rate, in percent? Give a number.`,a:P(m-b),ex:`${fx(m)} − ${fx(b)} = ${fx(m-b)}%.`}}]]},

{id:'22.3',t:'How the U.S. and other countries experience inflation',
q:[
['inflation history','In which decade did the United States have its highest inflation since the Second World War? Give it like 1950s.',W('1970s','the 1970s','70s','seventies'),'Inflation rose through the 1970s, reaching about 13.5% in 1980, before falling in the early 1980s.'],
['hyperinflation','In which year did the German hyperinflation reach its peak?',{n:1923},'In 1923 prices rose so fast that wages were paid twice a day.'],
['inflation history,deflation','When the price level falls, what is it called?',W('deflation'),'Deflation: negative inflation, as in the early years of the Great Depression.']],
g:[
['inflation,compound growth','Prices doubling',()=>{const p=pick([2,3.5,5,7,10,14]);
  return{q:`At a steady inflation rate of ${p}% a year, roughly how many years does it take the price level to double? Use the rule of 70.`,a:70/p,tol:.6,ex:`70/${p} = ${+(70/p).toFixed(1)} years.`}}],
['hyperinflation,compound growth','Monthly inflation, yearly',()=>{const m=pick([10,20,30,50,100]),f=(1+m/100)**12;
  return{q:`Prices rise ${m}% every month for a year. By what factor does the price level multiply over the year? Round to the nearest whole number.`,a:{n:f,tol:.51,show:String(Math.round(f))},ex:`(1 + ${m/100})^12 ≈ ${Math.round(f)}.`}}]]},

{id:'22.4',t:'The confusion over inflation',
q:[
['redistribution,inflation','Does unexpectedly high inflation help borrowers or lenders with fixed-rate loans?',W('borrowers','borrower','debtors'),'Borrowers repay in dollars that buy less than expected.'],
['inflation','When inflation is high and variable, do price signals about relative scarcity become clearer or blurrier?',W('blurrier','blurred','less clear','blurry','murkier'),'It is hard to tell whether a price rose because the good is scarce or because all prices are rising.']],
g:[
['real interest rate,inflation','The real interest rate',()=>{const i=R(20,90)/10,p=R(0,80)/10;
  return{q:`A loan charges ${fx(i)}% nominal interest and inflation turns out to be ${fx(p)}%. Approximately what real interest rate did the lender earn, in percent? (Negative if below zero.)`,a:P(i-p),ex:`Real ≈ nominal − inflation = ${fx(i)} − ${fx(p)} = ${fx(i-p)}%.`}}],
['redistribution,real interest rate','A fixed repayment in real terms',()=>{const L=R(10,100)*1000,p=R(2,15),v=L/(1+p/100);
  return{q:`A borrower owes $${L}, due in one year, with no interest. If prices rise ${p}% over the year, what is the repayment worth in today’s dollars? Round to the nearest dollar.`,a:{n:v,tol:.51,show:String(Math.round(v))},ex:`${L}/(1 + ${p/100}) ≈ ${Math.round(v)}. The lender loses ${Math.round(L-v)} in purchasing power.`}}],
['redistribution,inflation','Savings eroded',()=>{const s=R(5,50)*1000,i=R(0,3),p=R(3,9),n=R(2,10),v=s*((1+i/100)/(1+p/100))**n;
  return{q:`Savings of $${s} earn ${i}% a year while inflation runs at ${p}% a year. After ${n} years, what are the savings worth in today’s dollars? Round to the nearest dollar.`,a:{n:v,tol:1.01,show:String(Math.round(v))},ex:`${s} × (${1+i/100}/${1+p/100})^${n} ≈ ${Math.round(v)}.`}}]]},

{id:'22.5',t:'Indexing and its limitations',
q:[
['indexing,cost of living biases','A pension is indexed to the CPI, and the CPI overstates the true rise in the cost of living. Does the pensioner gain or lose in real terms?',W('gain','gains','gain in real terms'),'The payment rises faster than the true cost of living.'],
['indexing','Are US federal income tax brackets now indexed to inflation? Answer yes or no.',YN(1),'Since the 1980s, so inflation alone no longer pushes people into higher brackets.']],
g:[
['indexing','A cost-of-living adjustment',()=>{const w=R(30,90)*1000,p=R(10,60)/10,v=w*(1+p/100);
  return{q:`A worker’s $${w} salary has a cost-of-living adjustment that matches CPI inflation, which was ${fx(p)}%. What is the new salary, in dollars?`,a:{n:v,tol:.51,show:String(Math.round(v))},ex:`${w} × ${1+p/100} = ${v.toFixed(0)}.`}}],
['indexing,real interest rate','An inflation-indexed bond',()=>{const F=R(1,10)*1000,p=R(1,8),r=R(1,4),v=F*(1+p/100)*r/100;
  return{q:`An inflation-indexed bond has face value $${F} and pays a real coupon of ${r}%. Over the year the CPI rises ${p}%, so the principal is adjusted up by that much before the coupon is paid. What is the coupon payment, in dollars? Round to the nearest cent.`,a:{n:v,tol:.006,show:v.toFixed(2)},ex:`Adjusted principal ${F} × ${1+p/100} = ${F*(1+p/100)}; coupon ${r}% of that = ${v.toFixed(2)}.`}}],
['indexing,inflation','An indexed wage and a real fall',()=>{const p=R(4,10),f=R(50,90),w=100,v=100*((1+f/100*p/100)/(1+p/100)-1);
  return{q:`A union contract raises wages by ${f}% of the CPI inflation rate. Inflation is ${p}%. By what percent do real wages change? Round to two decimal places.`,a:P(v,2),ex:`Wages rise ${fx(f*p/100,2)}%, prices ${p}%: (1 + ${f*p/10000})/(1 + ${p/100}) − 1 = ${v.toFixed(2)}%. Partial indexing still loses ground.`}}]]},

// ---- Chapter 23: The international trade and capital flows ----
{id:'23.1',t:'Measuring trade balances',
q:[
['current account','A US firm earns $50 million of profit from its factory in Mexico and brings it home. Does this enter the US current account? Answer yes or no.',YN(1),'Investment income received from abroad is part of the current account, along with trade in goods and services and transfers.'],
['trade balance','When a country’s exports exceed its imports, does it have a trade surplus or a trade deficit?',W('surplus','trade surplus','a surplus'),'X − M > 0 is a surplus.']],
g:[
['trade balance','Goods and services',()=>{const gx=R(80,200)*10,gm=R(100,300)*10,sx=R(40,120)*10,sm=R(30,90)*10,b=gx+sx-gm-sm;
  return{q:`A country exports ${gx} billion of goods and ${sx} billion of services, and imports ${gm} billion of goods and ${sm} billion of services. What is its trade balance, in billions? Use a minus sign for a deficit.`,a:b,ex:`(${gx} + ${sx}) − (${gm} + ${sm}) = ${M(b)}.`}}],
['current account,trade balance','The current account',()=>{const tb=R(-80,40)*10,inc=R(-20,30)*10,tr=R(-15,5)*10,ca=tb+inc+tr;
  return{q:`A country’s trade balance is ${M(tb)} billion, its net income from abroad ${M(inc)} billion and its net unilateral transfers ${M(tr)} billion. What is its current account balance, in billions?`,a:ca,ex:`Current account = trade balance + net income + net transfers = ${M(ca)}.`}}],
['trade balance,gdp','The balance as a share of GDP',()=>{const Y=R(50,250)*100,b=R(-60,30)*10,v=100*b/Y;
  return{q:`GDP is ${Y} billion and the trade balance is ${M(b)} billion. What is the trade balance as a percent of GDP? ${PC} (Negative for a deficit.)`,a:P(v),ex:`${M(b)}/${Y} = ${fx(v)}%.`}}]]},

{id:'23.2',t:'Trade balances in historical and international context',
q:[
['trade deficits','Since the early 1980s, has the United States mostly run trade deficits or trade surpluses?',W('deficits','deficit','trade deficits'),'Mostly deficits, which grew large in the 2000s.'],
['level of trade','Do large economies such as the United States tend to have higher or lower exports as a share of GDP than small economies?',W('lower','smaller','less'),'A large economy can trade more within its own borders; small economies such as Belgium export a large share of their output.']],
g:[
['level of trade,gdp','Exports as a share of GDP',()=>{const Y=R(20,300)*100,x=R(5,60),X=Y*x/100;
  return{q:`A country’s GDP is ${Y} billion and its exports are ${X} billion. What percent of GDP are its exports? ${PC}`,a:P(x),ex:`${X}/${Y} = ${x}%.`}}],
['trade balance,gdp','Comparing two deficits',()=>{let Y1,Y2,d1,d2,v1,v2;do{Y1=R(100,250)*100;Y2=R(5,30)*100;d1=R(20,80)*10;d2=R(5,40)*10;v1=100*d1/Y1;v2=100*d2/Y2}while(Math.abs(v1-v2)<.05);
  return{q:`Country A has a trade deficit of ${d1} billion and GDP ${Y1} billion; country B a deficit of ${d2} billion and GDP ${Y2} billion. Which deficit is larger relative to its economy? Answer A or B.`,a:W(v1>v2?'A':'B'),ex:`A: ${v1.toFixed(1)}% of GDP; B: ${v2.toFixed(1)}%.`}}],
['trade balance','A swing in the balance',()=>{const b1=R(-80,20)*10,b2=R(-80,20)*10;
  return{q:`A country’s trade balance went from ${M(b1)} billion to ${M(b2)} billion. By how much did it change, in billions? (Negative if it moved toward deficit.)`,a:b2-b1,ex:`${M(b2)} − (${M(b1)}) = ${M(b2-b1)}.`}}]]},

{id:'23.3',t:'Trade balances and flows of financial capital',
q:[
['capital flows,trade deficits','A country with a trade deficit has a net inflow or a net outflow of financial capital?',W('inflow','net inflow','an inflow'),'Paying for more imports than it sells requires borrowing from, or selling assets to, the rest of the world.'],
['capital flows,trade balance','If the United States runs a trade surplus, are Americans on net lending to or borrowing from the rest of the world?',W('lending','lend','lending to'),'A surplus means foreigners pay with funds borrowed from, or assets sold to, Americans: a net financial outflow.']],
g:[
['capital flows,trade balance','Capital flows mirror trade',()=>{const X=R(100,300)*10,Mm=R(100,300)*10;
  return{q:`A country exports ${X} billion and imports ${Mm} billion of goods and services (and has no other international income or transfers). What is its net inflow of financial capital, in billions? (Negative for a net outflow.)`,a:Mm-X,ex:`Net capital inflow = M − X = ${M(Mm-X)}.`}}],
['capital flows,trade balance','Who finances the deficit',()=>{const d=R(10,80)*10,a=R(1,d/10-1)*10;
  return{q:`A country’s trade deficit is ${d} billion. Foreigners buy ${a} billion of its government bonds this year. How many billions of other net financial inflows (such as purchases of firms, shares or property) are needed for the accounts to balance?`,a:d-a,ex:`Total net inflow must equal the deficit, ${d}: ${d} − ${a} = ${d-a}.`}}],
['capital flows,trade deficits','A rise in foreign investment',()=>{const s=R(1,9)*10;
  return{q:`Foreign investors decide to put ${s} billion more into a country’s assets each year, and nothing else changes in its saving, investment or budget. By how much does its trade deficit change, in billions? (Positive for a larger deficit.)`,a:s,ex:`Net capital inflow and the trade deficit are two sides of one account, so the deficit rises by ${s}.`}}]]},

{id:'23.4',t:'The national saving and investment identity',
q:[
['saving investment identity,trade deficits','The government’s budget deficit rises while private saving and investment stay the same. Does the trade deficit rise or fall?',RISE,'From S + (M − X) = I + (G − T): a larger G − T with S and I fixed needs a larger M − X. The “twin deficits”.'],
['saving investment identity','In the identity <i>S</i> + (<i>M</i> − <i>X</i>) = <i>I</i> + (<i>G</i> − <i>T</i>), what does the term <i>M</i> − <i>X</i> represent? Answer in two or three words.',W('trade deficit','the trade deficit','foreign capital inflow','capital inflow','net capital inflow','foreign capital','inflow of foreign capital'),'The trade deficit, which equals the inflow of foreign financial capital: supply of funds from abroad.']],
g:[
['saving investment identity','Solving for investment',()=>{const S=R(15,25)*100,td=R(0,8)*100,bd=R(0,10)*100,I=S+td-bd;
  return{q:`Private saving is ${S} billion, the trade deficit is ${td} billion and the government budget deficit is ${bd} billion. What is domestic investment, in billions?`,a:I,ex:`I = S + (M − X) − (G − T) = ${S} + ${td} − ${bd} = ${I}.`}}],
['saving investment identity,trade deficits','Solving for the trade deficit',()=>{const S=R(15,25)*100,I=R(15,25)*100,bd=R(0,10)*100,td=I+bd-S;
  return{q:`Private saving is ${S} billion, domestic investment is ${I} billion and the government budget deficit is ${bd} billion. What is the trade deficit, M − X, in billions? (Negative for a surplus.)`,a:td,ex:`M − X = I + (G − T) − S = ${I} + ${bd} − ${S} = ${M(td)}.`}}],
['saving investment identity,fiscal policy','Solving for the budget',()=>{const S=R(15,25)*100,I=R(15,25)*100,td=R(-3,8)*100,bd=S+td-I;
  return{q:`Private saving is ${S} billion, domestic investment is ${I} billion and the trade deficit is ${M(td)} billion. What is the government budget deficit, G − T, in billions? (Negative for a surplus.)`,a:bd,ex:`G − T = S + (M − X) − I = ${S} + (${M(td)}) − ${I} = ${M(bd)}.`}}],
['saving investment identity','Higher private saving',()=>{const s=R(1,9)*50;
  return{q:`Households save ${s} billion more a year. Investment and the government budget are unchanged. By how much does the trade deficit change, in billions? (Negative for a fall.)`,a:-s,ex:`With I and G − T fixed, S + (M − X) is fixed, so M − X falls by ${s}.`}}]]},

{id:'23.5',t:'The pros and cons of trade deficits and surpluses',
q:[
['trade deficits','Is a trade deficit that finances productive investment more or less worrying than one that finances consumption? Answer more or less.',W('less','less worrying'),'Investment can raise future output and the means to repay; borrowing for consumption does not.'],
['trade deficits,economic growth','Can a country run a trade deficit and grow strongly at the same time? Answer yes or no.',YN(1),'The United States in the late 1990s did both, as foreign capital funded an investment boom.'],
['capital flows,exchange rates','When foreign investors suddenly pull their money out of a country, does its currency usually rise or fall?',FALL,'Selling the currency to move funds abroad pushes its value down; such sudden stops have set off crises.']],
g:[
['saving investment identity,trade deficits','An investment boom',()=>{const d=R(2,9)*50;
  return{q:`An investment boom raises domestic investment by ${d} billion. Private saving and the budget balance do not change. By how much does the trade deficit change, in billions?`,a:d,ex:`S + (M − X) = I + (G − T): with S and G − T fixed, M − X rises one for one with I: ${d}.`}}],
['trade deficits,gdp','Debt from repeated deficits',()=>{const d=R(2,6),n=R(5,15);
  return{q:`A country runs a trade deficit of ${d}% of GDP every year for ${n} years, financed by borrowing from abroad, and GDP does not grow. Ignoring interest, how much has it borrowed in total, as a percent of GDP?`,a:d*n,ex:`${d} × ${n} = ${d*n}% of GDP.`}}]]},

{id:'23.6',t:'The difference between level of trade and the trade balance',
q:[
['level of trade,trade balance','Can a country trade a lot, with exports and imports both large relative to GDP, and still have a balanced trade? Answer yes or no.',YN(1),'The level of trade and the trade balance are different things: exports of 60% and imports of 60% of GDP balance.'],
['level of trade,trade balance','Does a high share of trade in GDP mean the trade balance is large? Answer yes or no.',YN(0),'The level depends on how much a country trades; the balance only on the gap between exports and imports.']],
g:[
['level of trade,trade balance','Level and balance',()=>{const Y=R(10,100)*100,x=R(10,60),m=R(10,60),X=Y*x/100,Mm=Y*m/100;
  return{q:`GDP is ${Y} billion, exports ${X} billion and imports ${Mm} billion. Find the level of trade, (X + M)/GDP, and the trade balance, (X − M)/GDP, both in percent. Give them separated by a comma.`,a:{l:[x+m,x-m]},ex:`Level: (${X} + ${Mm})/${Y} = ${x+m}%. Balance: (${X} − ${Mm})/${Y} = ${M(x-m)}%.`}}],
['level of trade','Which trades more?',()=>{const a=[R(10,50),R(10,50)],b=[R(30,90),R(30,90)];const A=a[0]+a[1],B=b[0]+b[1];if(A===B)b[0]++;
  return{q:`Country A’s exports and imports are ${a[0]}% and ${a[1]}% of GDP; country B’s are ${b[0]}% and ${b[1]}%. Which has the higher level of trade? Answer A or B.`,a:W(a[0]+a[1]>b[0]+b[1]?'A':'B'),ex:`A: ${a[0]+a[1]}% of GDP; B: ${b[0]+b[1]}%.`}}],
['trade balance,level of trade','Imports from the level and balance',()=>{const l=R(20,100),b=R(-10,10)*2,l2=l%2?l+1:l,m=(l2-b)/2;
  return{q:`A country’s exports plus imports equal ${l2}% of GDP, and its trade balance is ${M(b)}% of GDP. What are its imports, as a percent of GDP?`,a:m,ex:`X + M = ${l2} and X − M = ${M(b)}, so M = (${l2} − (${M(b)}))/2 = ${m}.`}}]]},

// ---- Chapter 24: The aggregate demand/aggregate supply model ----
{id:'24.1',t:'Macroeconomic perspectives on demand and supply',
q:[
['say law','Whose law is summed up as “supply creates its own demand”? Give the economist’s surname.',W('say','says','jean-baptiste say','j b say','jb say'),'Jean-Baptiste Say. Producing goods generates the income to buy them.'],
['keynes law','Whose law, in OpenStax’s phrase, says “demand creates its own supply”? Give the economist’s surname.',W('keynes','john maynard keynes'),'Keynes’ law: when demand rises, firms with spare capacity produce more.'],
['say law,keynes law','Which law better describes the economy in the long run, when output is near potential: Say’s law or Keynes’ law? Give the surname.',W('say','says','say s law','says law'),'In the long run output is set by supply (labor, capital, technology), as Say’s law emphasises. Keynes’ law fits short-run slumps with idle resources.'],
['keynes law','In a recession with many idle workers and machines, would a rise in demand mainly raise output or mainly raise prices? Answer output or prices.',W('output','production','real gdp'),'With spare capacity, firms can meet more demand without bidding up costs much: Keynes’ law.'],
['say law','In Say’s view, can there be a lasting general glut, too little demand for everything at once? Answer yes or no.',YN(0),'Income from production is spent, so demand matches supply overall; any glut is in particular goods.']]},

{id:'24.2',t:'Building a model of aggregate demand and aggregate supply',
q:[
['potential gdp','What is the output an economy can produce when its labor and capital are fully employed (unemployment at its natural rate) called?',W('potential gdp','potential output','full employment gdp','full-employment gdp','potential'),'Potential GDP: where the long-run aggregate supply curve stands.'],
['aggregate supply','Is the long-run aggregate supply curve vertical, horizontal, or upward sloping?',W('vertical'),'In the long run prices and wages adjust, and output returns to potential GDP whatever the price level.'],
['aggregate demand','Does the aggregate demand curve slope up or down?',W('down','downward','downwards','slope down','slopes down'),'A lower price level raises real wealth, lowers interest rates and makes exports cheaper, so more is demanded.']],
g:[
['ad as equilibrium','Equilibrium in a linear AD/AS model',()=>{const b=R(1,4),d=R(1,4),Y=R(5,30)*10,Pp=R(80,130),a=Pp+b*Y/10,c=Pp-d*Y/10;
  return{q:`Aggregate demand is <i>P</i> = ${a} − ${b/10}<i>Y</i> and short-run aggregate supply is <i>P</i> = ${M(c)} + ${d/10}<i>Y</i>, where <i>Y</i> is real GDP in billions. What is equilibrium real GDP?`,a:Y,ex:`${a} − ${b/10}Y = ${M(c)} + ${d/10}Y gives Y = (${a} − ${M(c)})/${(b+d)/10} = ${Y}, and P = ${Pp}.`}}],
['ad as equilibrium','The equilibrium price level',()=>{const b=R(1,4),d=R(1,4),Y=R(5,30)*10,Pp=R(80,130),a=Pp+b*Y/10,c=Pp-d*Y/10;
  return{q:`Aggregate demand is <i>P</i> = ${a} − ${b/10}<i>Y</i> and short-run aggregate supply is <i>P</i> = ${M(c)} + ${d/10}<i>Y</i>. What is the equilibrium price level?`,a:Pp,ex:`Equilibrium Y = ${Y}; then P = ${a} − ${b/10} × ${Y} = ${Pp}.`}}],
['recessionary gap,potential gdp','Gap from potential',()=>{const Yp=R(150,250)*100,g=R(-50,50)/10,Y=Math.round(Yp*(1+g/100)),v=100*(Y-Yp)/Yp;
  return{q:`Equilibrium real GDP is ${Y} billion and potential GDP is ${Yp} billion. What is the output gap, as a percent of potential? ${PC} (Negative for a recessionary gap.)`,a:P(v),ex:`(${Y} − ${Yp})/${Yp} = ${fx(v)}%.`}}]]},

{id:'24.3',t:'Shifts in aggregate supply',
q:[
['supply shocks','A sharp rise in the price of oil shifts short-run aggregate supply to the right or to the left?',LEFT,'Higher input prices raise costs at every price level, so firms supply less.'],
['supply shocks','When output falls and the price level rises at the same time, what is the combination called?',W('stagflation'),'Stagflation, as after the oil shocks of the 1970s.'],
['supply shocks,labor productivity','A rise in productivity shifts aggregate supply to the right or to the left?',RIGHT,'More output from the same inputs lowers costs: AS shifts right, raising output and lowering prices.']],
g:[
['supply shocks,ad as equilibrium','A supply shock in numbers',()=>{const b=R(1,4),d=R(1,4),Y=R(10,30)*10,Pp=R(80,130),a=Pp+b*Y/10,c=Pp-d*Y/10,s=R(1,6)*(b+d),Y2=Y-10*s/(b+d),P2=a-b*Y2/10;
  return{q:`Aggregate demand is <i>P</i> = ${a} − ${b/10}<i>Y</i> and short-run aggregate supply is <i>P</i> = ${M(c)} + ${d/10}<i>Y</i>. A rise in oil prices shifts the SRAS curve up by ${s} at every <i>Y</i>. What are the new equilibrium real GDP and price level? Give <i>Y</i>, <i>P</i> separated by a comma.`,a:{l:[Y2,P2]},
  ex:`New SRAS: P = ${M(c+s)} + ${d/10}Y. Equating with AD: Y = (${a} − ${M(c+s)})/${(b+d)/10} = ${Y2}, P = ${P2}: output falls, prices rise.`}}],
['supply shocks,ad as equilibrium','A favourable supply shock',()=>{const b=R(1,4),d=R(1,4),Y=R(10,30)*10,Pp=R(80,130),a=Pp+b*Y/10,c=Pp-d*Y/10,s=R(1,6)*(b+d),Y2=Y+10*s/(b+d);
  return{q:`Aggregate demand is <i>P</i> = ${a} − ${b/10}<i>Y</i> and short-run aggregate supply is <i>P</i> = ${M(c)} + ${d/10}<i>Y</i>. A productivity gain shifts SRAS down by ${s} at every <i>Y</i>. By how much does equilibrium real GDP rise?`,a:Y2-Y,ex:`New equilibrium Y = (${a} − ${M(c-s)})/${(b+d)/10} = ${Y2}, up ${Y2-Y} from ${Y}.`}}]]},

{id:'24.4',t:'Shifts in aggregate demand',
q:[
['demand shocks','A rise in consumer confidence shifts aggregate demand to the right or to the left?',RIGHT,'Households spend more at every price level.'],
['demand shocks,fiscal policy','A rise in income taxes shifts aggregate demand to the right or to the left?',LEFT,'Less disposable income means less consumption at every price level.'],
['demand shocks,trade balance','A recession among a country’s trading partners shifts its aggregate demand to the right or to the left?',LEFT,'Foreigners buy fewer of its exports.']],
g:[
['demand shocks,ad as equilibrium','A demand shift in numbers',()=>{const b=R(1,4),d=R(1,4),Y=R(10,30)*10,Pp=R(80,130),a=Pp+b*Y/10,c=Pp-d*Y/10,s=R(-6,6)*(b+d)||(b+d),Y2=Y+10*s/(b+d),P2=c+d*Y2/10;
  return{q:`Aggregate demand is <i>P</i> = ${a} − ${b/10}<i>Y</i> and short-run aggregate supply is <i>P</i> = ${M(c)} + ${d/10}<i>Y</i>. A change in spending shifts AD ${s>0?'up':'down'} by ${Math.abs(s)} at every <i>Y</i>. What are the new equilibrium real GDP and price level? Give <i>Y</i>, <i>P</i> separated by a comma.`,a:{l:[Y2,P2]},
  ex:`New AD: P = ${a+s} − ${b/10}Y. Then Y = (${a+s} − ${M(c)})/${(b+d)/10} = ${Y2}, and P = ${P2}. Output and prices move together.`}}],
['demand shocks','Classifying a shift',()=>{const e=pick([['the government buys more military equipment','right'],['businesses grow pessimistic and cut investment','left'],['the central bank lowers interest rates and borrowing rises','right'],['a stock market crash cuts household wealth','left'],['exports boom as foreign economies grow','right']]);
  return{q:`Suppose ${e[0]}. Does aggregate demand shift right or left?`,a:e[1]==='right'?RIGHT:LEFT,ex:`It ${e[1]==='right'?'raises':'lowers'} one of C, I, G or X − M at every price level, shifting AD ${e[1]}.`}}]]},

{id:'24.5',t:'How the AD/AS model incorporates growth, unemployment, and inflation',
q:[
['economic growth,aggregate supply','Over time, economic growth shifts the long-run aggregate supply curve to the right or to the left?',RIGHT,'More workers, capital and better technology raise potential GDP.'],
['recessionary gap,unemployment rate','If equilibrium real GDP is well below potential GDP, is unemployment above or below its natural rate?',W('above','higher'),'Less output needs fewer workers: cyclical unemployment.'],
['inflationary gap,inflation','If equilibrium output is above potential GDP, does inflation tend to rise or fall?',RISE,'Firms produce beyond normal capacity and bid up wages and input prices.']],
g:[
['potential gdp,economic growth','Potential GDP over time',()=>{const Y=R(100,250)*100,g=R(15,35)/10,n=R(3,12),v=Y*(1+g/100)**n;
  return{q:`Potential GDP is ${Y} billion and grows ${fx(g)}% a year. What will it be in ${n} years, in billions? Round to the nearest whole number.`,a:{n:v,tol:.51,show:String(Math.round(v))},ex:`${Y} × (1 + ${g/100})^${n} ≈ ${Math.round(v)}.`}}],
['recessionary gap,inflationary gap','Which gap?',()=>{const Yp=R(150,250)*100,Y=Yp+(R(-30,30)||5)*100;
  return{q:`Equilibrium real GDP is ${Y} billion and potential GDP is ${Yp} billion. Is there a recessionary gap or an inflationary gap? Answer recessionary or inflationary.`,a:W(Y<Yp?'recessionary':'inflationary'),ex:`Output is ${Y<Yp?'below':'above'} potential by ${Math.abs(Y-Yp)} billion.`}}]]},

{id:'24.6',t:'Keynes’ law and Say’s law in the AD/AS model',
q:[
['keynes law,aggregate supply','On the flat (Keynesian) zone of the SRAS curve, does a rise in aggregate demand mainly raise output or mainly raise prices?',W('output','production','real gdp'),'Where SRAS is nearly flat, firms expand output with little rise in costs.'],
['say law,aggregate supply','On the steep (neoclassical) zone of the SRAS curve, near potential GDP, does a rise in aggregate demand mainly raise output or mainly raise prices?',W('prices','price','the price level','price level','inflation'),'Near capacity, more demand mostly bids up prices.'],
['keynes law,say law','In OpenStax’s picture, the intermediate zone of SRAS between the flat and steep parts shows what: a rise in demand raises both output and prices, or neither? Answer both or neither.',W('both'),'In the middle zone, an AD shift raises output and the price level together.']],
g:[
['keynes law,ad as equilibrium','A shift on the flat zone',()=>{const b=R(1,5),s=R(1,8)*b,P0=R(90,110);
  return{q:`SRAS is horizontal at <i>P</i> = ${P0} over the relevant range, and aggregate demand is <i>P</i> = ${P0+b*R(10,30)} − ${b/10}<i>Y</i>. Spending rises, shifting AD up by ${s} at every <i>Y</i>. By how much does equilibrium real GDP rise?`,a:10*s/b,ex:`With P fixed at ${P0}, Y rises by ${s}/${b/10} = ${10*s/b}. All of the shift goes into output.`}}],
['say law,ad as equilibrium','A shift on the vertical zone',()=>{const b=R(1,5),s=R(1,8)*b,Yp=R(10,30)*10,P0=R(90,110);
  return{q:`Output is at potential, ${Yp} billion, where SRAS is vertical. Aggregate demand is <i>P</i> = ${P0+b*Yp/10} − ${b/10}<i>Y</i> and shifts up by ${s} at every <i>Y</i>. By how much does the price level rise?`,a:s,ex:`Y cannot rise above ${Yp}, so P rises from ${P0} to ${P0+s}: by ${s}.`}}]]},

// ---- Chapter 25: The Keynesian perspective ----
{id:'25.1',t:'Aggregate demand in Keynesian analysis',
q:[
['paradox of thrift,aggregate demand,gdp','If every household suddenly saves more in a slump, may total income rise or fall?',FALL,'One person’s spending is another’s income, so total income may fall: the paradox of thrift. In the long run, saving can fund investment.','mac-1aly30s'],
['aggregate demand,recessionary gap','In the Keynesian view, what is the main cause of recessions: too little aggregate demand or too little aggregate supply? Answer demand or supply.',W('demand','aggregate demand','too little demand'),'Keynesian economics focuses on shortfalls in total spending.']],
g:[
['consumption function','A consumption function',()=>{const a=R(1,8)*100,m=pick([.6,.7,.75,.8,.9]),Y=R(20,60)*100,T=R(2,10)*100,C=a+m*(Y-T);
  return{q:`Consumption is <i>C</i> = ${a} + ${m}(<i>Y</i> − <i>T</i>). With income <i>Y</i> = ${Y} and taxes <i>T</i> = ${T}, what is consumption?`,a:{n:C,tol:.51,show:String(+C.toFixed(1))},ex:`${a} + ${m} × (${Y} − ${T}) = ${+C.toFixed(1)}.`}}],
['aggregate demand,expenditure components','Total planned spending',()=>{const C=R(40,80)*100,I=R(5,15)*100,G=R(10,20)*100,X=R(5,15)*100,Mm=R(5,18)*100;
  return{q:`At the current income, households plan to consume ${C}, firms to invest ${I}, the government to buy ${G}, foreigners to buy ${X} of exports, and residents to import ${Mm}. What is aggregate expenditure?`,a:C+I+G+X-Mm,ex:`C + I + G + X − M = ${C+I+G+X-Mm}.`}}],
['marginal propensity to consume,consumption function','The marginal propensity to consume',()=>{const m=pick([.5,.6,.7,.75,.8,.9]),d=R(1,10)*100;
  return{q:`When disposable income rises by ${d}, consumption rises by ${m*d}. What is the marginal propensity to consume?`,a:m,ex:`MPC = ΔC/ΔY = ${m*d}/${d} = ${m}.`}}]]},

{id:'25.2',t:'The building blocks of Keynesian analysis',
q:[
['sticky prices','The costs firms face in changing their prices, such as reprinting price lists, are called ___ costs. Fill in the word.',W('menu'),'Menu costs, one reason prices are sticky.'],
['multiplier','Does a higher marginal propensity to consume make the expenditure multiplier larger or smaller?',W('larger','bigger','greater','higher'),'Each round of spending passes more on, so the total effect is larger: 1/(1 − MPC).']],
g:[
['multiplier','The simple multiplier',()=>{const m=pick([.5,.6,.75,.8,.9]);
  return{q:`The marginal propensity to consume is ${m}, with no taxes or imports that vary with income. What is the expenditure multiplier?`,a:1/(1-m),ex:`1/(1 − ${m}) = ${+(1/(1-m)).toFixed(3)}.`}}],
['multiplier','A multiplier with leakages',()=>{const m=pick([.8,.9]),t=pick([.1,.2,.25,.3]),im=pick([.05,.1,.15]),k=1/(1-m*(1-t)+im);
  return{q:`The MPC out of disposable income is ${m}, the tax rate is ${t}, and the marginal propensity to import is ${im}. What is the expenditure multiplier, 1/(1 − MPC(1 − <i>t</i>) + MPI)? Round to two decimal places.`,a:P(k,2),ex:`1/(1 − ${m} × ${1-t} + ${im}) = 1/${+(1-m*(1-t)+im).toFixed(3)} = ${k.toFixed(2)}.`}}],
['multiplier,demand shocks','Spending and GDP',()=>{const m=pick([.5,.6,.75,.8]),d=R(1,10)*20;
  return{q:`The MPC is ${m} and there are no other leakages. Investment falls by ${d} billion. By how much does equilibrium GDP change, in billions? (Negative for a fall.)`,a:-d/(1-m),ex:`ΔY = multiplier × ΔI = ${1/(1-m)} × (−${d}) = ${M(-d/(1-m))}.`}}],
['multiplier','Rounds of spending',()=>{const m=pick([.5,.6,.8]),d=R(1,10)*100,n=R(2,4);let s=0;for(let i=0;i<n;i++)s+=d*m**i;
  return{q:`The government spends ${d} more; the recipients spend a fraction ${m} of what they receive, and so on. What is the total extra spending after the first ${n} rounds (the original spending counts as the first)? Round to one decimal place.`,a:P(s),ex:`${d}(1 + ${m}${n>2?' + '+m+'²':''}${n>3?' + '+m+'³':''}) = ${s.toFixed(1)}. All rounds together give ${d/(1-m)}.`}}]]},

{id:'25.3',t:'The Phillips curve',
q:[
['phillips curve','The Phillips curve shows a trade-off between which two variables? Give them separated by a comma.',{w:['inflation unemployment','unemployment inflation','inflation and unemployment','unemployment and inflation'],show:'inflation, unemployment'},'Lower unemployment came with higher inflation, in A. W. Phillips’s British data and the US data of the 1960s.'],
['phillips curve,supply shocks','Did the Phillips curve trade-off hold steady through the 1970s? Answer yes or no.',YN(0),'Supply shocks and rising expectations of inflation brought high inflation and high unemployment together.']],
g:[
['phillips curve','Reading a Phillips curve',()=>{const a=R(8,12),b=pick([.5,1,1.5,2]),u=R(30,90)/10,v=a-b*u;
  return{q:`An economy’s Phillips curve is π = ${a} − ${b}<i>u</i>, with inflation π and unemployment <i>u</i> in percent. What inflation goes with unemployment of ${fx(u)}%? Round to two decimal places.`,a:P(v,2),ex:`${a} − ${b} × ${fx(u)} = ${v.toFixed(2)}%.`}}],
['phillips curve','The price of lower unemployment',()=>{const a=R(8,12),b=pick([.5,1,1.5,2]),pi=R(10,40)/10,u=(a-pi)/b;
  return{q:`An economy’s Phillips curve is π = ${a} − ${b}<i>u</i> (both in percent). What unemployment rate goes with inflation of ${fx(pi)}%? Round to two decimal places.`,a:P(u,2),ex:`u = (${a} − ${fx(pi)})/${b} = ${u.toFixed(2)}%.`}}],
['phillips curve','Moving along the curve',()=>{const b=pick([.5,1,1.5,2]),du=R(5,20)/10;
  return{q:`On a Phillips curve π = constant − ${b}<i>u</i>, policy pushes unemployment down by ${fx(du)} percentage points. By how many percentage points does inflation change? Round to two decimal places.`,a:P(b*du,2),ex:`Δπ = −${b} × (−${fx(du)}) = ${(b*du).toFixed(2)}.`}}]]},

{id:'25.4',t:'The Keynesian perspective on market forces',
q:[
['fiscal policy,recessionary gap','To close a recessionary gap, the Keynesian prescription is to raise or cut government spending?',W('raise','raise it','increase','increase it','raise spending'),'Expansionary policy: more G (or lower taxes) shifts AD right.'],
['fiscal policy,inflationary gap','To close an inflationary gap, should fiscal policy be expansionary or contractionary?',W('contractionary'),'Lower spending or higher taxes shift AD left.'],
['keynes law','Complete Keynes’s remark: “In the long run we are all ___.”',W('dead'),'From A Tract on Monetary Reform (1923): waiting for the long run is no help in a slump.']],
g:[
['fiscal policy,multiplier','Closing a gap',()=>{const m=pick([.5,.6,.75,.8]),k=1/(1-m),g=Math.round(R(1,10)*k*10);
  return{q:`Real GDP is ${g} billion below potential. The multiplier is 1/(1 − MPC) with MPC = ${m}. How much extra government spending, in billions, would close the gap?`,a:g/k,ex:`ΔG = gap/multiplier = ${g}/${k} = ${g/k}.`}}],
['fiscal policy,multiplier','A tax cut',()=>{const m=pick([.5,.6,.75,.8]),t=R(1,10)*10;
  return{q:`The MPC is ${m}. Taxes are cut by ${t} billion, and households spend the MPC share of it in the first round. By how much does equilibrium GDP rise, in billions?`,a:m*t/(1-m),ex:`The first-round spending is ${m} × ${t} = ${m*t}; times the multiplier 1/(1 − ${m}): ${m*t/(1-m)}. A tax cut moves GDP less than the same rise in G.`}}]]},

// ---- Chapter 26: The neoclassical perspective ----
{id:'26.1',t:'The building blocks of neoclassical analysis',
q:[
['neoclassical,potential gdp','In the neoclassical long run, does a rise in aggregate demand change real GDP? Answer yes or no.',YN(0),'With flexible prices and wages, output returns to potential GDP; only the price level is higher.'],
['rational expectations','Expectations formed from all available information, including how policy will affect the future, are called what kind of expectations?',W('rational','rational expectations'),'Rational expectations.'],
['adaptive expectations','Expectations formed by looking at past experience, such as last year’s inflation, are called what kind of expectations?',W('adaptive','adaptive expectations'),'Adaptive expectations, which adjust gradually.']],
g:[
['potential gdp,economic growth','Growth of potential',()=>{const g=R(20,35)/10,n=R(5,30),v=100*((1+g/100)**n-1);
  return{q:`Potential GDP grows ${fx(g)}% a year. By what percent is it higher after ${n} years? Round to the nearest whole percent.`,a:{n:v,tol:.51,show:String(Math.round(v))},ex:`(1 + ${g/100})^${n} − 1 ≈ ${Math.round(v)}%.`}}],
['neoclassical,ad as equilibrium','Demand in the long run',()=>{const Yp=R(10,30)*10,P0=R(90,110),b=R(1,5),s=R(1,10)*b;
  return{q:`Long-run aggregate supply is vertical at potential GDP ${Yp} billion. Aggregate demand is <i>P</i> = ${P0+b*Yp/10} − ${b/10}<i>Y</i>, and a rise in spending shifts it up by ${s}. In the long run, what is the new price level?`,a:P0+s,ex:`Y stays at ${Yp}, so P = ${P0+b*Yp/10+s} − ${b/10} × ${Yp} = ${P0+s}.`}}],
['adaptive expectations,inflation','Adaptive expectations in action',()=>{const p=[R(1,9),R(1,9),R(1,9)],w=pick([.5,1]);
  return{q:`People expect next year’s inflation to equal ${w===1?'this year’s':'the average of the last two years’'}. Inflation was ${p[0]}% two years ago and ${p[1]}% this year. What inflation, in percent, do they expect next year?`,a:w===1?p[1]:(p[0]+p[1])/2,ex:w===1?`This year’s rate: ${p[1]}%.`:`(${p[0]} + ${p[1]})/2 = ${(p[0]+p[1])/2}%.`}}]]},

{id:'26.2',t:'The policy implications of the neoclassical perspective',
q:[
['neoclassical,phillips curve','In the neoclassical view, is the long-run Phillips curve vertical at the natural rate of unemployment? Answer yes or no.',YN(1),'Once expectations adjust, inflation does not buy lower unemployment.'],
['rational expectations,fiscal policy','Under rational expectations, can a fully predictable expansionary policy keep unemployment below its natural rate? Answer yes or no.',YN(0),'People anticipate the higher prices and wages adjust at once, so output stays at potential.']],
g:[
['phillips curve,adaptive expectations','An expectations-augmented Phillips curve',()=>{const pe=R(1,6),b=pick([.5,1,1.5]),un=R(40,60)/10,u=R(30,70)/10,v=pe-b*(u-un);
  return{q:`Inflation is π = π<sup>e</sup> − ${b}(<i>u</i> − ${fx(un)}), all in percent. Expected inflation is ${pe}% and unemployment is ${fx(u)}%. What is inflation? Round to two decimal places.`,a:P(v,2),ex:`${pe} − ${b} × (${fx(u)} − ${fx(un)}) = ${v.toFixed(2)}%.`}}],
['adaptive expectations,phillips curve','Accelerating inflation',()=>{const p0=R(2,4),b=pick([.5,1]),gap=R(1,2),n=R(2,5);
  return{q:`Inflation follows π<sub><i>t</i></sub> = π<sub><i>t</i>−1</sub> − ${b}(<i>u</i> − <i>u</i><sub>n</sub>): people expect last year’s inflation. Inflation was ${p0}% last year. If policy holds unemployment ${gap} point${gap>1?'s':''} below the natural rate every year, what is inflation after ${n} years, in percent?`,a:p0+n*b*gap,
  ex:`Each year inflation rises by ${b} × ${gap} = ${b*gap}: after ${n} years, ${p0} + ${n*b*gap} = ${p0+n*b*gap}%. Holding unemployment below its natural rate needs ever-rising inflation.`}}],
['neoclassical,natural rate','Back to the natural rate',()=>{const un=R(40,60)/10,pe=R(2,8);
  return{q:`On the curve π = π<sup>e</sup> − 1.5(<i>u</i> − ${fx(un)}), inflation equals expected inflation (${pe}%). What is unemployment, in percent?`,a:P(un),ex:`π = π^e only when u = ${fx(un)}, the natural rate.`}}]]},

{id:'26.3',t:'Balancing Keynesian and neoclassical models',
q:[
['keynesian vs neoclassical','Is the Keynesian model more useful for the short run or the long run?',W('short run','short','the short run','short term'),'Sticky wages and prices matter over months and a few years; over decades output is set by potential.'],
['keynesian vs neoclassical','Which perspective emphasises shifts in aggregate demand as the main cause of recessions: Keynesian or neoclassical?',W('keynesian','keynes'),'Neoclassical economists stress potential GDP and supply-side growth.'],
['keynesian vs neoclassical,economic growth','For understanding why income per person is much higher today than a century ago, which perspective is more useful: Keynesian or neoclassical?',W('neoclassical'),'Long-run growth comes from the supply side: workers, capital, technology.']],
g:[
['keynesian vs neoclassical,recessionary gap','Self-correction',()=>{const g0=R(3,6),s=pick([.2,.25,.3,.4,.5]);let n=0,g=g0;while(g>=1){g*=1-s;n++}
  return{q:`Output is ${g0}% below potential. With no policy, the gap shrinks by ${100*s}% of its remaining size each year as wages and prices adjust. After how many whole years is the gap first below 1%?`,a:n,ex:`${g0} × ${1-s}^n < 1 first holds at n = ${n}. Keynesians argue this can take too long; neoclassicals that policy may act too late.`}}],
['keynesian vs neoclassical,fiscal policy','Policy lags',()=>{const g0=R(2,5),l=R(1,3),s=pick([.25,.5]);let g=g0;for(let i=0;i<l;i++)g*=1-s;
  return{q:`A recessionary gap of ${g0}% of potential shrinks by ${100*s}% of its remaining size each year on its own. A stimulus is designed to close the full ${g0}% gap but takes effect only after ${l} year${l>1?'s':''}. By the time it acts, what is the gap, in percent? Round to two decimal places. (The stimulus would then overshoot by that difference.)`,a:P(g,2),ex:`${g0} × ${1-s}^${l} = ${g.toFixed(2)}%. Lags can make well-meant policy push output above potential.`}}]]});

// ---- Final exam: the same ideas in other forms ----
const FIN={q:[
['gdp,expenditure components','A family buys a newly built house. Does this count in GDP as consumption or as investment?',W('investment','residential investment','i'),'New housing counts as (residential) investment.'],
['unemployment,labor force','A full-time student who is not looking for work: employed, unemployed, or not in the labor force?',W('not in the labor force','not in the labour force','not in labor force','not in labour force','out of the labor force','out of the labour force'),'Neither working nor looking, so outside the labor force.'],
['solow model,economic growth','Two countries have the same technology and growth rate of technology, but one saves twice as much. In the long run, does the high saver have a higher growth rate of income per person, a higher level, or both? Answer level, growth rate or both.',W('level','higher level','the level'),'Saving raises capital per worker until diminishing returns bite; the long-run growth rate is set by technology.'],
['paradox of thrift,aggregate demand','In a deep recession, a government urges every household to save more. According to the Keynesian argument, could total saving end up no higher, because income falls? Answer yes or no.',YN(1),'If everyone spends less, incomes fall, and saving out of the lower income may not rise: the paradox of thrift.'],
['cost of living biases,cpi','A new smartphone gives far more for the same price as last year’s model, but the CPI records only the unchanged price. Does this make measured inflation too high or too low?',W('too high','high','higher','overstated','overstates'),'Quality bias: the true price per unit of quality fell.'],
['keynes law,say law','A country has high unemployment and lots of idle factories. Which law, Say’s or Keynes’, better describes how output responds to more demand there? Give the surname.',W('keynes'),'With idle resources, demand creates its own supply.'],
['saving investment identity,capital flows','A country invests more than it saves privately and its government runs a balanced budget. Must it have a trade deficit? Answer yes or no.',YN(1),'From S + (M − X) = I + (G − T) with G = T: M − X = I − S > 0.']],
g:[
['real gdp,nominal vs real','Real GDP at base-year prices',()=>{const p=[R(2,6),R(10,30)],q1=[R(50,100),R(10,30)],q2=[q1[0]+R(-5,15),q1[1]+R(-3,8)],p2=[p[0]+R(0,3),p[1]+R(0,8)];const r1=p[0]*q1[0]+p[1]*q1[1],r2=p[0]*q2[0]+p[1]*q2[1],v=100*(r2/r1-1);
  return{q:`An economy makes apples and bikes. Year 1 (the base year): ${q1[0]} apples at $${p[0]} and ${q1[1]} bikes at $${p[1]}. Year 2: ${q2[0]} apples at $${p2[0]} and ${q2[1]} bikes at $${p2[1]}. By what percent did real GDP, valued at base-year prices, grow? ${PC}`,a:P(v),
  ex:`Real GDP: year 1 ${r1}; year 2 at year-1 prices ${p[0]}·${q2[0]} + ${p[1]}·${q2[1]} = ${r2}. Growth ${v.toFixed(1)}%. (Nominal year-2 GDP, ${p2[0]*q2[0]+p2[1]*q2[1]}, mixes in the price rises.)`}}],
['gdp deflator,inflation','Inflation from two deflators',()=>{const d1=R(100,130),d2=d1+R(1,8),v=100*(d2/d1-1);
  return{q:`The GDP deflator was ${d1} last year and is ${d2} this year. What is the inflation rate it implies? ${PC}`,a:P(v),ex:`${d2}/${d1} − 1 = ${v.toFixed(1)}%.`}}],
['compound growth,economic growth','Growth rate from a doubling time',()=>{const t=pick([10,14,20,25,35,50,70]);
  return{q:`A country’s income per person doubled in ${t} years. Using the rule of 70, about what was its annual growth rate, in percent?`,a:70/t,tol:.051,ex:`70/${t} = ${70/t}%.`}}],
['convergence,labor productivity','A productivity race',()=>{const a=R(20,40),b=R(50,90),ga=R(4,7),gb=R(1,2),v=Math.log(b/a)/Math.log((1+ga/100)/(1+gb/100));
  return{q:`Workers in country A produce $${a} an hour and in country B $${b}. Productivity grows ${ga}% a year in A and ${gb}% in B. In how many years will A’s productivity equal B’s? Round to one decimal place.`,a:P(v),ex:`(${1+ga/100}/${1+gb/100})^t = ${b}/${a}: t = ${v.toFixed(1)}.`}}],
['unemployment rate,labor force participation','Discouraged workers and the rate',()=>{const E=R(140,160)*1000,U=R(6,10)*1000,d=R(1,3)*500,u1=100*U/(E+U),u2=100*(U-d)/(E+U-d);
  return{q:`${E} thousand people are employed and ${U} thousand are unemployed. Then ${d} thousand of the unemployed give up looking. What is the new unemployment rate? ${PC}`,a:P(u2),
  ex:`They leave the labor force: (${U} − ${d})/(${E+U} − ${d}) = ${u2.toFixed(1)}%, down from ${u1.toFixed(1)}%, though nobody found work.`}}],
['cyclical unemployment,natural rate,frictional unemployment','Breaking down unemployment',()=>{const LF=R(100,160)*1000,f=R(15,25)/10,s=R(15,25)/10,u=f+s+R(5,40)/10,c=u-f-s;
  return{q:`The labor force is ${LF} thousand and the unemployment rate is ${fx(u)}%. Frictional unemployment is ${fx(f)}% and structural ${fx(s)}%. How many thousand people are cyclically unemployed? Round to the nearest thousand.`,a:{n:LF*c/100,tol:.51,show:String(Math.round(LF*c/100))},
  ex:`Cyclical rate = ${fx(u)} − ${fx(f)} − ${fx(s)} = ${fx(c)}%; ${fx(c)}% of ${LF} ≈ ${Math.round(LF*c/100)} thousand.`}}],
['cpi,price index','A two-good CPI',()=>{const qa=R(5,15),qb=R(2,8),a=R(2,6),b=R(10,30),a2=a+R(1,3),b2=b+R(-2,6),a3=a2+R(0,2),b3=b2+R(0,4);const c=[qa*a+qb*b,qa*a2+qb*b2,qa*a3+qb*b3],v=100*(c[2]/c[1]-1);
  return{q:`The CPI basket is ${qa} meals and ${qb} shirts. Meal prices in years 1, 2, 3 are $${a}, $${a2}, $${a3}; shirt prices are $${b}, $${b2}, $${b3}. With year 1 as the base, what was inflation from year 2 to year 3? ${PC}`,a:P(v),
  ex:`Basket costs: ${c.join(', ')}. Index: 100, ${(100*c[1]/c[0]).toFixed(1)}, ${(100*c[2]/c[0]).toFixed(1)}. Inflation = ${c[2]}/${c[1]} − 1 = ${v.toFixed(1)}%.`}}],
['real wages,cpi','Comparing pay across decades',()=>{const w1=R(5,15)*1000,c1=R(30,80),w2=R(30,80)*1000,c2=c1+R(100,200),r1=w1/c1,r2=w2/c2;
  return{q:`A job paid $${w1} a year when the CPI was ${c1}, and pays $${w2} now that the CPI is ${c2}. In real terms, is the pay now higher or lower?`,a:r2>r1?W('higher','more','greater'):W('lower','less','smaller'),ex:`Then: ${w1}/${c1} = ${r1.toFixed(1)}; now: ${w2}/${c2} = ${r2.toFixed(1)} (CPI units). Pay is ${r2>r1?'higher':'lower'} in real terms.`}}],
['real interest rate,redistribution','Expected and actual inflation',()=>{const r=R(1,4),pe=R(1,4),pa=pe+R(-2,6),L=R(10,50)*1000;const i=r+pe,ra=i-pa;
  return{q:`A lender wanted a ${r}% real return and expected ${pe}% inflation, so set the nominal rate at ${i}%. Inflation turned out to be ${pa}%. What real return did the lender actually get, in percent (approximately)?`,a:ra,ex:`Real ≈ ${i} − ${pa} = ${M(ra)}%. ${pa>pe?'Unexpected inflation moved wealth to the borrower.':pa<pe?'Lower inflation than expected favoured the lender.':'Inflation was as expected.'}`}}],
['current account,trade balance','The trade balance from the current account',()=>{const ca=R(-60,20)*10,inc=R(-10,20)*10,tr=R(-10,0)*10;
  return{q:`A country’s current account balance is ${M(ca)} billion. Its net income from abroad is ${M(inc)} billion and its net transfers ${M(tr)} billion. What is its trade balance in goods and services, in billions?`,a:ca-inc-tr,ex:`Trade balance = current account − income − transfers = ${M(ca)} − (${M(inc)}) − (${M(tr)}) = ${M(ca-inc-tr)}.`}}],
['saving investment identity,trade deficits','The identity in shares of GDP',()=>{const s=R(14,22),i=R(16,24),g=R(18,24),t=g-R(-2,6);const td=i+(g-t)-s;
  return{q:`As shares of GDP: private saving is ${s}%, investment ${i}%, government spending ${g}% and taxes ${t}%. What is the trade deficit as a share of GDP, in percent? (Negative for a surplus.)`,a:td,ex:`M − X = I + (G − T) − S = ${i} + ${g-t} − ${s} = ${M(td)}%.`}}],
['level of trade,trade balance','Exports from the level and balance',()=>{const l=2*R(10,50),b=2*R(-5,5),x=(l+b)/2;
  return{q:`A country’s exports plus imports are ${l}% of GDP and exports minus imports are ${M(b)}% of GDP. What are its exports, as a percent of GDP?`,a:x,ex:`X = (${l} + (${M(b)}))/2 = ${x}%.`}}],
['ad as equilibrium,supply shocks,demand shocks','Two shocks at once',()=>{const b=R(1,4),d=R(1,4),Y=R(10,30)*10,Pp=R(80,130),a=Pp+b*Y/10,c=Pp-d*Y/10,sa=R(1,4)*(b+d),ss=R(1,4)*(b+d),Y2=Y+10*(sa-ss)/(b+d),P2=a+sa-b*Y2/10;
  return{q:`Aggregate demand is <i>P</i> = ${a} − ${b/10}<i>Y</i> and short-run aggregate supply is <i>P</i> = ${M(c)} + ${d/10}<i>Y</i>. Government spending shifts AD up by ${sa}, and at the same time an oil shock shifts SRAS up by ${ss}. What is the new price level?`,a:P2,
  ex:`AD: P = ${a+sa} − ${b/10}Y; SRAS: P = ${M(c+ss)} + ${d/10}Y. Then Y = ${Y2} and P = ${P2}.`}}],
['multiplier,fiscal policy','Tax change to close a gap',()=>{const m=pick([.5,.75,.8]),tm=m/(1-m),g=R(1,8)*10*m/(1-m);
  return{q:`Real GDP is ${+g.toFixed(2)} billion below potential and the MPC is ${m}. If the government closes the gap with a tax cut alone (households spend the MPC share of it, then the multiplier works), how large must the tax cut be, in billions?`,a:{n:g/tm,tol:.011,show:fx(g/tm,2)},
  ex:`The tax multiplier is MPC/(1 − MPC) = ${tm}, so ΔT = ${+g.toFixed(2)}/${tm} = ${+(g/tm).toFixed(2)}.`}}],
['multiplier,demand shocks','An export boom with leakages',()=>{const m=pick([.8,.9]),t=pick([.2,.25]),im=pick([.1,.2]),dx=R(1,10)*10,k=1/(1-m*(1-t)+im);
  return{q:`Exports rise by ${dx} billion. The MPC out of disposable income is ${m}, the tax rate ${t}, and the marginal propensity to import ${im}. By how much does equilibrium GDP rise, in billions? Round to one decimal place.`,a:P(dx*k),ex:`Multiplier 1/(1 − ${m}(1 − ${t}) + ${im}) = ${k.toFixed(3)}; ΔY = ${dx} × ${k.toFixed(3)} = ${(dx*k).toFixed(1)}.`}}],
['phillips curve,natural rate','Inflation expectations and the trade-off',()=>{const pe=R(2,6),b=pick([.5,1,2]),un=R(4,6),pi=pe+b*R(1,3);
  return{q:`The Phillips curve is π = π<sup>e</sup> − ${b}(<i>u</i> − ${un}), in percent. Expected inflation is ${pe}%. What unemployment rate would make inflation ${pi}%?`,a:un-(pi-pe)/b,ex:`${pi} = ${pe} − ${b}(u − ${un}) gives u = ${un} − ${(pi-pe)/b} = ${un-(pi-pe)/b}%.`}}],
['rational expectations,neoclassical','An announced policy',()=>{const Yp=R(150,250)*10,s=R(1,9)*2;
  return{q:`A central bank announces, and everyone believes, that it will raise aggregate demand so that prices end up ${s}% higher. Potential GDP is ${Yp} billion. Under rational expectations with flexible wages, what is real GDP after the policy, in billions?`,a:Yp,ex:`With the policy fully anticipated, wages and prices rise ${s}% together and output stays at potential, ${Yp}.`}}],
['keynesian vs neoclassical,recessionary gap','How long self-correction takes',()=>{const g0=R(3,8),y=R(2,5),s=1-Math.pow(1/g0,1/y);
  return{q:`A recessionary gap of ${g0}% shrinks by the same fraction of its remaining size every year and is down to 1% after exactly ${y} years. What fraction of the remaining gap closes each year? Give a decimal rounded to three places.`,a:{n:s,tol:.0011,show:s.toFixed(3)},ex:`${g0}(1 − s)^${y} = 1, so s = 1 − (1/${g0})^(1/${y}) = ${s.toFixed(3)}.`}}],
['ppp,exchange rates','An overvalued currency',()=>{const p=R(4,20),m=p+(R(-3,6)||1),price=R(2,8)*p;
  return{q:`A burger costs ${price} kroner abroad and $${price/p} in the US, so the PPP rate is ${p} kroner per dollar. The market rate is ${m} kroner per dollar. At the market rate, how many dollars does the foreign burger cost? Round to two decimal places.`,a:{n:price/m,tol:.006,show:(price/m).toFixed(2)},ex:`${price}/${m} = ${(price/m).toFixed(2)} dollars, against ${price/p} in the US.`}}],
['hyperinflation,inflation','Yearly inflation to monthly',()=>{const f=pick([2,4,10,100,1000]),v=100*(f**(1/12)-1);
  return{q:`Prices multiply ${f}-fold in a year. What constant monthly inflation rate does that imply? ${PC}`,a:P(v),ex:`${f}^(1/12) − 1 = ${v.toFixed(1)}% a month.`}}],
['indexing,inflation','A partly indexed pension',()=>{const b=R(10,30)*100,p=R(2,8),n=R(3,8),v=100*(Math.pow(1+p/200,n)/Math.pow(1+p/100,n)-1);
  return{q:`A $${b} monthly pension rises each year by half the inflation rate, which is ${p}% a year. After ${n} years, by what percent has its real value changed? ${PC}`,a:P(v),ex:`Real value factor (1 + ${p/200})^${n}/(1 + ${p/100})^${n} → ${v.toFixed(1)}%.`}}],
['labor productivity,aggregate production function','Hours, output and productivity',()=>{const y1=R(100,200)*10,h1=R(20,40)*10,gy=R(2,6),gh=R(0,2),v=100*((1+gy/100)/(1+gh/100)-1);
  return{q:`Real output rises from ${y1} to ${+(y1*(1+gy/100)).toFixed(1)} and hours worked from ${h1} to ${+(h1*(1+gh/100)).toFixed(1)}. By what percent did labor productivity grow? Round to two decimal places.`,a:P(v,2),ex:`Productivity ${y1}/${h1} → ${(y1*(1+gy/100)/(h1*(1+gh/100))).toFixed(3)}: growth ${v.toFixed(2)}%.`}}],
['business cycles,compound growth','Recovering the lost ground',()=>{const d=R(2,8),g=R(2,4),v=Math.log(1/(1-d/100))/Math.log(1+g/100);
  return{q:`Real GDP falls ${d}% in a recession and then grows ${g}% a year. How many years until it is back to its previous peak? Round to one decimal place.`,a:P(v),ex:`(1 − ${d/100})(1 + ${g/100})^t = 1: t = ${v.toFixed(1)}.`}}],
['aggregate demand,consumption function','Equilibrium in the income–expenditure model',()=>{const a=R(1,5)*100,m=pick([.5,.6,.75,.8]),I=R(1,5)*100,G=R(1,5)*100,Y=(a+I+G)/(1-m);
  return{q:`Consumption is <i>C</i> = ${a} + ${m}<i>Y</i>, investment is ${I} and government purchases ${G}, with no taxes or trade. At what income <i>Y</i> does output equal planned spending? Round to one decimal place.`,a:P(Y),ex:`Y = ${a} + ${m}Y + ${I} + ${G}, so Y = ${a+I+G}/${1-m} = ${Y.toFixed(1)}.`}}]]};

course('mac',{fresh:1,chs:{19:'The macroeconomic perspective',20:'Economic growth',21:'Unemployment',22:'Inflation',23:'International trade and capital flows',24:'The AD/AS model',25:'The Keynesian perspective',26:'The neoclassical perspective'},secs:SECS,fin:FIN});}
