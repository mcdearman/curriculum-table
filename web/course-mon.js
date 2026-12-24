// Money, banking, crises, by the sections of OpenStax, Principles of Economics 3e, chapters 27 and 28, with one
// section for each of the module's readings: the Bank of England's "Money creation in the modern economy" (2014,
// id BOE), Kindleberger's Manias, Panics, and Crashes (id KIN) and Bagehot's Lombard Street (1873, id BAG).
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Conceptual questions are typed too (a word such as rise, fall, yes, no), so the course needs no multiple choice.
// Amounts are typed as plain numbers, without $, % or thousands separators.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const fx=(x,d=1)=>M(+x.toFixed(d));
const P=(v,d=1)=>({n:v,tol:.51*10**-d+1e-9,show:fx(v,d)});
const YN=b=>b?{w:['yes','y'],show:'yes'}:{w:['no','n'],show:'no'};
const W=(...w)=>({w,show:w[0]});
const RISE=W('rise','rises','increase','increases','up','higher','raise'),FALL=W('fall','falls','decrease','decreases','down','lower','drop');
const PC='Give the percent as a number, rounded to one decimal place.';
const FN={moe:W('medium of exchange','medium','exchange','a medium of exchange'),uoa:W('unit of account','unit','account','a unit of account'),sov:W('store of value','store','value','a store of value'),sdp:W('standard of deferred payment','deferred payment','standard of deferred payment','a standard of deferred payment','deferred')};
const FNAME={moe:'medium of exchange',uoa:'unit of account',sov:'store of value',sdp:'standard of deferred payment'};
const DEFS='Use OpenStax’s definitions: M1 is currency, checkable (demand) deposits and traveler’s checks; M2 is M1 plus savings deposits, small time deposits and money market funds.';

// ---- Chapter 27: Money and banking ----
SECS.push(
{id:'27.1',t:'Defining money by its functions',
q:[
['barter','Barter works only when each trader wants what the other offers. What is this requirement called: a ___ coincidence of wants? Fill in the word.',W('double'),'A double coincidence of wants. Money removes the need for it.'],
['commodity money,fiat money','US dollar bills today have no value apart from their use as money and are not backed by gold. Are they commodity money or fiat money?',W('fiat','fiat money'),'Fiat money has value because the government declares it legal tender and people accept it.']],
g:[
['functions of money','Which function of money?',()=>{const s=pick([['A shop labels a jacket $80.','uoa'],['A shopper pays for groceries with a $20 bill.','moe'],['A worker keeps $300 in a drawer to spend next month.','sov'],['A student loan is to be repaid in dollars over ten years.','sdp'],['A restaurant’s menu lists every dish in euros.','uoa'],['A babysitter is paid in cash for an evening’s work.','moe'],['A family puts money aside for a holiday next summer.','sov'],['A contract says the rent rises to $1500 a month in two years.','sdp']]);
  return{q:`${s[0]} Which function of money does this show: medium of exchange, unit of account, store of value, or standard of deferred payment?`,a:FN[s[1]],ex:`It is money used as a ${FNAME[s[1]]}.`}}],
['commodity money,fiat money','Commodity or fiat?',()=>{const s=pick([['Gold coins','commodity'],['Cigarettes used as money in a prisoner-of-war camp','commodity'],['Euro banknotes','fiat'],['Silver coins whose metal is worth their face value','commodity'],['Japanese yen notes','fiat']]);
  return{q:`${s[0]}: commodity money or fiat money?`,a:W(s[1],s[1]+' money'),ex:s[1]==='commodity'?'It has value as a good in its own right.':'It has value only because it is accepted as money.'}}],
['barter,unit of account','Prices in a barter economy',()=>{const n=R(5,40);
  return{q:`An economy trades ${n} goods. Without money, every pair of goods needs its own exchange rate. How many exchange rates are there? (With money as the unit of account, ${n} prices would do.)`,a:n*(n-1)/2,ex:`Each pair once: ${n} × ${n-1}/2 = ${n*(n-1)/2}.`}}]]},

{id:'27.2',t:'Measuring money: currency, M1, and M2',
q:[
['m1,m2','Is a $5000 certificate of deposit (a small time deposit) part of M1, or only of M2? Answer M1 or M2.',W('m2','only m2'),'Time deposits are in M2 but not M1: they cannot be spent directly.'],
['m1,credit','Is the unused credit limit on a credit card part of the money supply? Answer yes or no.',YN(0),'A credit card is a way to borrow; the money comes from the card issuer when you use it.'],
['m1','In May 2020 the Federal Reserve changed its definition of M1. Which kind of deposit did it move into M1?',W('savings','savings deposits','savings deposit','savings accounts'),'Savings deposits, once limited to six withdrawals a month, became as spendable as checking. This course follows OpenStax’s older definitions.']],
g:[
['m1','Computing M1',()=>{const c=R(10,30)*100,d=R(10,40)*100,t=R(1,9),s=R(40,100)*100,td=R(5,20)*100;
  return{q:`${DEFS} Currency is ${c}, checkable deposits ${d}, traveler’s checks ${t}, savings deposits ${s} and small time deposits ${td} (billions). What is M1, in billions?`,a:c+d+t,ex:`M1 = ${c} + ${d} + ${t} = ${c+d+t}.`}}],
['m2,m1','Computing M2',()=>{const c=R(10,30)*100,d=R(10,40)*100,t=R(1,9),s=R(40,100)*100,td=R(5,20)*100,mm=R(5,15)*100;
  return{q:`${DEFS} Currency is ${c}, checkable deposits ${d}, traveler’s checks ${t}, savings deposits ${s}, small time deposits ${td} and money market funds ${mm} (billions). What is M2, in billions?`,a:c+d+t+s+td+mm,ex:`M1 = ${c+d+t}; M2 = M1 + ${s} + ${td} + ${mm} = ${c+d+t+s+td+mm}.`}}],
['m1,m2','A transfer between accounts',()=>{const x=R(1,20)*100,a=pick(['checking account to a savings account','savings account to a checking account']),down=a.startsWith('checking');
  return{q:`${DEFS} A household moves $${x} from a ${a}. By how much does M1 change, in dollars? (Negative for a fall.)`,a:down?-x:x,ex:`Checkable deposits are in M1 and savings deposits are not, so M1 ${down?'falls':'rises'} by ${x}. M2 is unchanged, since both are in M2.`}}]]},

{id:'27.3',t:'The role of banks',
q:[
['bank balance sheets','On a bank’s balance sheet, are customers’ deposits an asset or a liability?',W('liability','a liability','liabilities'),'The bank owes them to the depositors.'],
['bank balance sheets','On a bank’s balance sheet, are the loans it has made assets or liabilities?',W('asset','an asset','assets'),'Borrowers owe the bank, so loans are assets.'],
['financial intermediaries','Banks channel funds from savers to borrowers. What does OpenStax call institutions that do this?',W('financial intermediaries','financial intermediary','intermediaries','intermediary'),'Financial intermediaries.'],
['interest rate risk,bank balance sheets','A bank holds long-term fixed-rate loans funded by short-term deposits. If interest rates rise, does the bank gain or lose?',W('lose','loses','loss'),'It must pay more on deposits while earning the old fixed rates on its loans: an asset–liability time mismatch.']],
g:[
['bank balance sheets','Net worth',()=>{const r=R(1,9)*10,l=R(30,90)*10,b=R(5,30)*10,d=r+l+b-R(1,9)*10;
  return{q:`A bank has reserves of ${r}, loans of ${l} and government bonds of ${b} (millions), and deposits of ${d}. What is its net worth, in millions?`,a:r+l+b-d,ex:`Assets ${r+l+b} − liabilities ${d} = ${r+l+b-d}.`}}],
['loan defaults,bank balance sheets','Loan losses',()=>{const A=R(50,150)*10,nw=R(3,10)*10,loss=R(1,15)*10;
  return{q:`A bank has assets of ${A} million and net worth of ${nw} million. Borrowers default on ${loss} million of its loans, which become worthless. What is its net worth now, in millions? (Negative means it is insolvent.)`,a:nw-loss,ex:`Assets fall by ${loss}; deposits are still owed, so net worth falls to ${nw} − ${loss} = ${M(nw-loss)}.`}}],
['bank balance sheets','Reserves held',()=>{const d=R(10,90)*10,rr=pick([5,8,10,12,15,20]);
  return{q:`A bank has deposits of ${d} million and keeps ${rr}% of them as reserves. How many millions does it hold as reserves?`,a:d*rr/100,ex:`${rr}% of ${d} = ${d*rr/100}.`}}]]},

{id:'27.4',t:'How banks create money',
q:[
['money multiplier','If households hold more of their money as cash instead of depositing it, does the money multiplier get larger or smaller?',W('smaller','lower','less'),'Cash held outside banks is not lent again, so each round of lending is smaller.']],
g:[
['money multiplier','The money multiplier',()=>{const r=pick([2,4,5,8,10,20,25]);
  return{q:`Banks keep ${r}% of deposits as reserves and lend the rest, and all loans are redeposited. What is the money multiplier?`,a:100/r,ex:`1/reserve ratio = 1/${r/100} = ${100/r}.`}}],
['money multiplier,money creation','Deposits from new reserves',()=>{const r=pick([5,10,20,25]),x=R(1,20)*100;
  return{q:`A bank receives a new deposit of $${x} in cash. The reserve ratio is ${r}%, banks lend everything else, and all loans are redeposited. By how much can total deposits in the banking system rise, in dollars?`,a:x*100/r,ex:`${x} × 1/${r/100} = ${x*100/r}.`}}],
['money creation','The first round of lending',()=>{const r=pick([5,10,20,25]),x=R(1,20)*100;
  return{q:`A bank receives a new deposit of $${x} and keeps ${r}% as reserves. How much can it lend, in dollars?`,a:x*(100-r)/100,ex:`${100-r}% of ${x} = ${x*(100-r)/100}.`}}],
['money multiplier,excess reserves','A multiplier with excess reserves',()=>{const r=pick([5,10]),e=pick([5,10,15]);
  return{q:`The required reserve ratio is ${r}%, but banks choose to hold another ${e}% of deposits as excess reserves. With all loans redeposited, what is the money multiplier? Round to two decimal places.`,a:P(100/(r+e),2),ex:`1/(${r/100} + ${e/100}) = ${(100/(r+e)).toFixed(2)}. Excess reserves shrink the multiplier.`}}],
['money creation','Deposits after a few rounds',()=>{const r=pick([10,20,25,50]),x=R(1,10)*100,k=R(2,4);let s=0;for(let i=0;i<k;i++)s+=x*(1-r/100)**i;
  return{q:`A new deposit of $${x} enters a bank. Each bank keeps ${r}% of each deposit and lends the rest, which is deposited at the next bank. What are total deposits after the first ${k} banks (counting the first deposit)? Round to one decimal place.`,a:P(s),ex:`${x}(1 + ${1-r/100}${k>2?' + '+(1-r/100)+'²':''}${k>3?' + '+(1-r/100)+'³':''}) = ${s.toFixed(1)}. All rounds together reach ${x*100/r}.`}}]]},

// ---- Chapter 28: Monetary policy and bank regulation ----
{id:'28.1',t:'The Federal Reserve banking system and central banks',
q:[
['federal reserve','In what year was the US Federal Reserve created?',{n:1913},'By the Federal Reserve Act of December 1913, after the panic of 1907.'],
['federal reserve','How many members sit on the Federal Reserve’s Board of Governors?',{n:7},'Seven governors, appointed by the President and confirmed by the Senate.'],
['federal reserve','How many regional Federal Reserve Banks are there?',{n:12},'Twelve, from Boston to San Francisco.'],
['federal reserve','How long is a full term for a member of the Fed’s Board of Governors, in years?',{n:14},'Fourteen years, staggered so that one term ends every two years; this protects the Fed’s independence.'],
['central banks','What is the central bank of the countries that use the euro? Give its initials.',W('ecb','european central bank','the ecb'),'The European Central Bank, in Frankfurt.'],
['central banks,monetary policy','According to OpenStax, what is a central bank’s most important job: monetary policy, printing banknotes, or collecting taxes?',W('monetary policy','monetary'),'Steering interest rates and credit conditions. It also regulates banks and acts as banker to banks and the government.']]},

{id:'28.2',t:'Bank regulation',
q:[
['bank runs,equilibrium,game theory','If other depositors are withdrawing from a healthy bank, is your best reply to withdraw too or to stay? Answer withdraw or stay.',W('withdraw','withdrawing','run'),'A bank cannot pay everyone at once, so you want to be early. Not running is an equilibrium as well; deposit insurance removes the bad one.','mon-1r4fnq6'],
['deposit insurance','Up to how many dollars per depositor per insured bank does the FDIC insure deposits?',{n:250000},'$250,000 per depositor, per insured bank, per ownership category.'],
['deposit insurance','In what year was the FDIC created?',{n:1933},'By the Banking Act of 1933, after thousands of bank failures in the early 1930s.'],
['lender of last resort','A central bank that makes short-term loans to banks when they cannot borrow elsewhere in a crisis is acting as what? Answer in a few words.',W('lender of last resort','the lender of last resort','a lender of last resort'),'The lender of last resort.']],
g:[
['deposit insurance','The uninsured part',()=>{const x=R(5,80)*10000+250000;
  return{q:`A business has a single account at one bank with $${x} in it. If the bank fails, how many dollars of the deposit are not covered by FDIC insurance (the limit being $250000)?`,a:x-250000,ex:`${x} − 250000 = ${x-250000}.`}}],
['bank runs,bank balance sheets','How much can a bank pay in a run?',()=>{const D=R(80,120)*10,Rr=R(5,15)*10,L=D-Rr+R(2,10)*10,f=pick([50,60,70,80]),cash=Rr+L*f/100,v=Math.min(100,100*cash/D);
  return{q:`A bank owes depositors ${D} million. It holds ${Rr} million of reserves and loans worth ${L} million if held to maturity, but in a hurry it can sell the loans for only ${f}% of that. In a run where every depositor asks for their money now, what percent of deposits can it pay? ${PC}`,a:P(v),
  ex:`Cash available: ${Rr} + ${f}% × ${L} = ${cash.toFixed(1)}. That is ${v.toFixed(1)}% of ${D}. Held to maturity the bank is solvent (${Rr+L} > ${D}); the run makes it fail.`}}],
['bank runs','A solvent bank in a run',()=>{const D=R(80,120)*10,Rr=R(5,15)*10,L=D-Rr+R(2,10)*10,f=pick([60,70,80,90]),cash=Rr+L*f/100;
  return{q:`A bank owes depositors ${D} million. It has reserves of ${Rr} million and loans worth ${L} million at maturity, which sell for ${f}% of that in a fire sale. Can it pay all depositors in a run? Answer yes or no.`,a:YN(cash>=D),ex:`Fire-sale cash: ${Rr} + ${f/100} × ${L} = ${cash.toFixed(1)}, ${cash>=D?'enough':'short of'} ${D}.`}}]]},

{id:'28.3',t:'How a central bank executes monetary policy',
q:[
['open market operations','When the central bank buys government bonds from banks, do bank reserves rise or fall?',RISE,'The central bank pays by crediting the banks’ reserve accounts.'],
['open market operations,interest rates','To push interest rates down, does a central bank buy or sell bonds in the open market?',W('buy','buys','buying'),'Buying adds reserves and lowers the rate at which banks lend to each other.'],
['discount rate','What is the interest rate the Fed charges on loans it makes to commercial banks called?',W('discount rate','the discount rate'),'The discount rate.'],
['interest on reserves','Since the 2008 crisis the US banking system has had ample reserves. What is the Fed’s main tool now? Give its initials.',W('iorb','interest on reserve balances','interest on reserves','ioer'),'Interest on reserve balances: what banks earn on reserves held at the Fed sets a floor under market rates.'],
['reserve requirements','To what percent did the Fed cut reserve requirements in March 2020?',{n:0},'To zero. In the ample-reserves system, required reserves no longer bind.']],
g:[
['open market operations,money multiplier','An open market purchase',()=>{const r=pick([5,10,20,25]),x=R(1,20)*10;
  return{q:`The central bank buys ${x} billion of bonds from banks. The reserve ratio is ${r}%, banks lend all excess reserves and loans are redeposited. By how much can deposits rise, at most, in billions?`,a:x*100/r,ex:`New reserves ${x} × multiplier ${100/r} = ${x*100/r}.`}}],
['reserve requirements,money multiplier','Raising the reserve requirement',()=>{const Rv=R(5,20)*10,r1=pick([5,10]),r2=r1+pick([5,10]);
  return{q:`Banks hold ${Rv} billion of reserves and are fully loaned up. The reserve requirement rises from ${r1}% to ${r2}%. By how much can total deposits fall, at most, in billions?`,a:Rv*100/r1-Rv*100/r2,ex:`Maximum deposits: ${Rv}/${r1/100} = ${Rv*100/r1} before, ${Rv}/${r2/100} = ${+(Rv*100/r2).toFixed(2)} after: a fall of ${+(Rv*100/r1-Rv*100/r2).toFixed(2)}.`}}]]},

{id:'28.4',t:'Monetary policy and economic outcomes',
q:[
['interest rates,inflation','The nominal rate is 5% and expected inflation is 3%. Approximately what is the expected real rate, in percent?',{n:2},'The Fisher relation: real ≈ nominal − expected inflation.','mon-1mtm8et'],
['expansionary policy','Does expansionary monetary policy shift aggregate demand to the right or to the left?',W('right','to the right','rightward'),'Lower rates encourage borrowing for investment and consumption.'],
['contractionary policy,inflation','To bring down high inflation, should a central bank tighten or loosen monetary policy?',W('tighten','tight','contractionary','tighten it'),'Contractionary (tight) policy raises interest rates and slows spending.'],
['quantitative easing','During and after the 2008–2009 recession, central banks bought large amounts of long-term bonds and mortgage-backed securities to expand credit. What is this policy called?',W('quantitative easing','qe'),'Quantitative easing.']],
g:[
['real interest rate,interest rates','The exact real rate',()=>{const i=R(20,120)/10,p=R(0,80)/10,v=100*((1+i/100)/(1+p/100)-1);
  return{q:`The nominal interest rate is ${fx(i)}% and expected inflation ${fx(p)}%. Using (1 + <i>i</i>)/(1 + π) − 1, what is the expected real rate? Round to two decimal places.`,a:P(v,2),ex:`(1 + ${i/100})/(1 + ${p/100}) − 1 = ${v.toFixed(2)}%, close to ${fx(i)} − ${fx(p)}.`}}],
['interest rates,expansionary policy','Projects worth borrowing for',()=>{const rs=[...Array(6)].map(()=>R(1,15)),i=R(2,10);
  return{q:`A firm can borrow at ${i}% to fund six projects with expected returns of ${rs.join(', ')} percent. It undertakes every project whose return exceeds the interest rate. If the central bank cuts the rate to ${i-1}%, how many projects does it now undertake?`,a:rs.filter(x=>x>i-1).length,ex:`Returns above ${i-1}: ${rs.filter(x=>x>i-1).join(', ')||'none'}. Before the cut, ${rs.filter(x=>x>i).length} qualified. Lower rates raise investment.`}}],
['real interest rate,inflation','Nominal rate for a real target',()=>{const r=R(0,4),p=R(1,6);
  return{q:`A lender wants an expected real return of ${r}% and expects ${p}% inflation. Approximately what nominal rate should it charge, in percent?`,a:r+p,ex:`nominal ≈ real + expected inflation = ${r} + ${p} = ${r+p}%.`}}]]},

{id:'28.5',t:'Pitfalls for monetary policy',
q:[
['inflation,quantity theory','In MV = PY, if V and Y are steady, does faster money growth show up as higher inflation or higher real output? Answer inflation or output.',W('inflation','higher inflation','prices'),'V has not been steady since the 1980s, so this works better for high inflations and long periods.','mon-13fxx1f'],
['inflation targeting','According to OpenStax, which central bank has inflation targeting as its sole goal: the European Central Bank or the Federal Reserve? Give its initials.',W('ecb','european central bank','the ecb'),'The Fed has a dual mandate: low inflation and maximum employment.'],
['excess reserves,expansionary policy','If banks hold extra reserves instead of lending them, does expansionary policy have more or less effect on the money supply?',W('less','smaller'),'The money multiplier shrinks, as after 2008.'],
['policy lags','Monetary policy affects the economy only after delays that are hard to predict. What does OpenStax call these delays: long and variable ___? Fill in the word.',W('lags','lag'),'Long and variable lags: a policy aimed at today’s problem may hit after the problem is gone.']],
g:[
['velocity,quantity theory','Velocity of money',()=>{const m=R(10,40)*100,v=R(10,40)/10,pq=Math.round(m*v);
  return{q:`Nominal GDP (<i>PQ</i>) is ${pq} billion and the money supply is ${m} billion. What is the velocity of money? Round to two decimal places.`,a:P(pq/m,2),ex:`V = PQ/M = ${pq}/${m} = ${(pq/m).toFixed(2)}.`}}],
['quantity theory,inflation','Inflation from money growth',()=>{const gm=R(2,15),gv=R(-2,2),gy=R(1,4);
  return{q:`The money supply grows ${gm}% a year, velocity changes ${M(gv)}% a year and real output grows ${gy}% a year. Using the growth form of <i>MV</i> = <i>PQ</i>, about what is inflation, in percent?`,a:gm+gv-gy,ex:`π ≈ g_M + g_V − g_Q = ${gm} + (${M(gv)}) − ${gy} = ${M(gm+gv-gy)}%.`}}],
['quantity theory','The price level',()=>{const m=R(10,40)*100,v=R(10,30)/10,q=R(50,200)*100,p=m*v/q;
  return{q:`The money supply is ${m}, velocity is ${fx(v)} and real output is ${q}. Using <i>MV</i> = <i>PQ</i>, what is the price level? Round to three decimal places.`,a:{n:p,tol:.0006,show:p.toFixed(3)},ex:`P = MV/Q = ${m} × ${fx(v)}/${q} = ${p.toFixed(3)}.`}}]]},

// ---- The readings ----
{id:'BOE',t:'Bank of England, “Money creation in the modern economy” (2014)',
q:[
['money creation','When a commercial bank makes a loan, does it lend out deposits that savers placed earlier, or create a new deposit in the borrower’s account? Answer existing or new.',W('new','a new deposit','new deposit','create'),'It credits the borrower’s account, creating a new deposit: this is how most money is made. Repaying the loan destroys the deposit again.','mon-zewdki'],
['money creation','When a borrower repays a bank loan, is money created or destroyed?',W('destroyed','destroy','destroys'),'The deposit used for repayment disappears along with the loan.'],
['money creation,broad money','According to the Bank of England, roughly what percent of broad money in the UK consists of bank deposits (the rest being currency)?',{n:97,tol:2,show:'about 97'},'About 97%: most money is deposits created by banks, not notes and coins.'],
['money multiplier,interest rates','In the Bank of England’s account, what does the central bank mainly set: the quantity of reserves (as in the money multiplier story) or the interest rate on reserves? Answer quantity or interest rate.',W('interest rate','the interest rate','rate','bank rate','price'),'It sets Bank Rate, and the quantity of reserves follows banks’ needs. The multiplier story gets the causation backwards.'],
['quantitative easing,money creation','In quantitative easing, does the Bank of England buy assets mainly from banks or from non-bank financial companies such as pension funds? Answer banks or non-banks.',W('non-banks','non banks','nonbanks','non-bank financial companies','non-bank','nonbank'),'Mainly from non-banks, which creates both central bank reserves and deposits at commercial banks.']],
g:[
['money creation,bank balance sheets','Loans make deposits',()=>{const D=R(50,200)*10,x=R(5,40)*10,y=R(1,30)*10;
  return{q:`The deposits at a bank total ${D} million. This month it makes ${x} million of new loans, credited to borrowers’ accounts, and borrowers repay ${y} million of old loans from their accounts. Nothing else changes. What do its deposits total now, in millions?`,a:D+x-y,ex:`New loans add deposits and repayments remove them: ${D} + ${x} − ${y} = ${D+x-y}.`}}]]},

{id:'KIN',t:'Kindleberger, Manias, Panics, and Crashes',
q:[
['minsky model','In the Minsky model that Kindleberger uses, what is the outside shock that changes profit opportunities and starts a mania called?',W('displacement','a displacement'),'A displacement: a war, an invention, a policy change. Credit-fuelled boom, euphoria, distress, revulsion and panic follow.'],
['minsky model,speculative bubbles','In which country did the tulip mania of the 1630s take place?',W('netherlands','the netherlands','holland','dutch republic','the dutch republic'),'In the Dutch Republic; prices peaked early in 1637.'],
['speculative bubbles','In what year did the South Sea Bubble burst in Britain?',{n:1720},'1720, the same year as John Law’s Mississippi Bubble in France.'],
['minsky model,leverage','A borrower’s income covers the interest on its debts but not the principal, so it must keep rolling the debt over. In Minsky’s terms, is this hedge, speculative or Ponzi finance?',W('speculative','speculative finance'),'Hedge finance covers both interest and principal; Ponzi finance covers neither and needs rising asset prices.'],
['minsky model,leverage','A borrower’s income does not even cover the interest, so it relies on the asset’s price rising. In Minsky’s terms, is this hedge, speculative or Ponzi finance?',W('ponzi','ponzi finance'),'Ponzi finance, the most fragile kind, which grows late in a boom.']],
g:[
['leverage,speculative bubbles','Leverage in a falling market',()=>{const e=pick([5,10,20,25,50]),x=R(1,Math.min(15,e-1));
  return{q:`An investor buys property with ${e}% of the price paid from her own funds and the rest borrowed. The property’s price falls ${x}%. What percent of her own funds has she lost? ${PC}`,a:P(100*x/e),ex:`Her equity was ${e}% of the price; a fall of ${x}% of the price takes ${x}/${e} = ${(100*x/e).toFixed(1)}% of it. ${x>=e?'Her equity is gone.':''}`}}],
['speculative bubbles,compound growth','How fast a bubble grows',()=>{const f=pick([2,3,4,5,10]),n=R(6,24),v=100*(f**(1/n)-1);
  return{q:`During a mania, an asset’s price multiplies ${f}-fold in ${n} months. What steady monthly growth rate would produce that? ${PC}`,a:P(v),ex:`${f}^(1/${n}) − 1 = ${v.toFixed(1)}% a month.`}}]]},

{id:'BAG',t:'Bagehot, Lombard Street (1873)',
q:[
['lender of last resort','In what year was Bagehot’s Lombard Street published?',{n:1873},'1873, after the panic of 1866.'],
['lender of last resort','Bagehot’s rule: in a panic the central bank should lend freely, against good collateral, at a high or a low rate of interest?',W('high','a high rate','high rate','penalty'),'A high (penalty) rate keeps borrowing to those who really need it and draws money back once the panic passes.'],
['lender of last resort','Which bank did Bagehot urge to act as lender of last resort?',W('bank of england','the bank of england'),'The Bank of England, which held the country’s ultimate reserve.'],
['lender of last resort,bank runs','The failure of which London discount house set off the panic of 1866 that Bagehot discusses?',W('overend gurney','overend, gurney','overend gurney and co','overend gurney & co','overend'),'Overend, Gurney and Company, which failed in May 1866.']],
g:[
['lender of last resort,bank runs','Borrow or sell?',()=>{const B=R(10,100),d=R(2,15),r=R(4,12),t=pick([30,60,90]),cost=B*r/100*t/365,loss=B*d/100;
  return{q:`In a panic a bank needs ${B} million of cash for ${t} days. It can borrow from the central bank at a penalty rate of ${r}% a year (simple interest, 365-day year), or sell good assets now at a ${d}% fire-sale discount. How many millions does the cheaper option cost? Round to two decimal places.`,a:P(Math.min(cost,loss),2),
  ex:`Borrowing: ${B} × ${r/100} × ${t}/365 = ${cost.toFixed(2)}. Selling: ${d}% × ${B} = ${loss.toFixed(2)}. The cheaper is ${(cost<loss?'borrowing':'selling')}, ${Math.min(cost,loss).toFixed(2)}. Even a penalty rate is usually cheaper than a fire sale, which is why lending freely stops the panic.`}}],
['lender of last resort,interest rates','A penalty rate',()=>{const m=R(20,60)/10,s=R(5,30)/10;
  return{q:`Banks normally lend to each other at ${fx(m)}%. Following Bagehot, the central bank sets its crisis lending rate ${fx(s)} percentage points above that. What is its lending rate, in percent?`,a:P(m+s),ex:`${fx(m)} + ${fx(s)} = ${fx(m+s)}%.`}}]]});

// ---- Final exam: the same ideas in other forms ----
const FIN={q:[
['functions of money','A café lets regulars run a tab in dollars and pay it at the end of the month. When the tab is settled with dollars, which function does money serve at that moment: medium of exchange or store of value?',W('medium of exchange','medium','exchange'),'Paying off the tab is money changing hands for goods: a medium of exchange (the dollar figure on the tab is the unit of account).'],
['bank runs,deposit insurance','With deposit insurance in place, does a depositor in a healthy bank still have a reason to join a run? Answer yes or no.',YN(0),'Insured deposits are safe whatever others do, so the bad equilibrium disappears (for deposits under the limit).'],
['money creation,money multiplier','Which comes first in the Bank of England’s account of money creation: banks’ lending decisions or the central bank’s supply of reserves? Answer lending or reserves.',W('lending','loans','lending decisions'),'Loans create deposits, and the central bank then supplies the reserves the system needs at its chosen interest rate.'],
['lender of last resort,minsky model','In the panic stage of a mania, why can lending freely by a lender of last resort stop a crash? Because it stops forced sales of assets that drive prices down. Is this the same reasoning as Bagehot’s? Answer yes or no.',YN(1),'Both Bagehot and Kindleberger argue that a lender of last resort halts the scramble for cash that turns distress into panic.'],
['federal reserve,inflation targeting','The Fed’s dual mandate pairs low inflation with what other goal? Answer in two words.',W('maximum employment','full employment','employment','low unemployment'),'Maximum employment (with stable prices), unlike the ECB’s single goal.'],
['deposit insurance','Someone has $200000 at bank A and $200000 at bank B, each a single account in their own name. If both banks fail, how many dollars are uninsured?',{n:0},'The $250,000 limit applies per bank, so both deposits are fully covered.'],
['speculative bubbles,minsky model','In Kindleberger’s sequence, after the euphoria peaks and insiders start selling, investors rush from assets into cash. What does he call this stage (the word means a sudden turning away)?',W('revulsion','discredit'),'Revulsion (he also uses “discredit”): the turn from assets to money that can end in panic and crash.']],
g:[
['m2,m1','Savings deposits from the aggregates',()=>{const m1=R(30,60)*100,td=R(5,20)*100,mm=R(5,15)*100,s=R(40,100)*100;
  return{q:`${DEFS} M1 is ${m1} billion and M2 is ${m1+s+td+mm} billion. Small time deposits are ${td} billion and money market funds ${mm} billion. How many billions are in savings deposits?`,a:s,ex:`M2 − M1 = ${s+td+mm} = savings + time deposits + money market funds, so savings = ${s+td+mm} − ${td} − ${mm} = ${s}.`}}],
['bank balance sheets,loan defaults','The loss that wipes out capital',()=>{const A=R(50,200)*10,k=pick([4,5,8,10,12]);
  return{q:`A bank has assets of ${A} million and its net worth is ${k}% of its assets. What percent of its assets would have to become worthless for it to become insolvent?`,a:k,ex:`Net worth is ${A*k/100} million, ${k}% of assets; losses beyond that leave liabilities above assets.`}}],
['bank balance sheets,interest rate risk','A bank squeezed by rising rates',()=>{const L=R(50,150)*10,d=L-R(2,10)*10,i=R(3,6),r1=R(1,2),r2=r1+R(2,5);
  return{q:`A bank earns a fixed ${i}% a year on ${L} million of long-term loans and funds them with ${d} million of short-term deposits, on which it paid ${r1}%. Deposit rates rise to ${r2}%. What is its annual interest income minus interest paid now, in millions? (Negative for a loss.)`,a:L*i/100-d*r2/100,
  ex:`Income ${L} × ${i/100} = ${L*i/100}; payments ${d} × ${r2/100} = ${+(d*r2/100).toFixed(2)}; net ${M(+(L*i/100-d*r2/100).toFixed(2))} (it was ${+(L*i/100-d*r1/100).toFixed(2)}).`}}],
['money multiplier,reserve requirements','The reserve ratio from the multiplier',()=>{const r=pick([2,4,5,8,10,20,25]);
  return{q:`In a simple banking system with no cash leakage and no excess reserves, $1 of new reserves supports $${100/r} of deposits. What is the reserve ratio, in percent?`,a:r,ex:`multiplier = 1/r, so r = 1/${100/r} = ${r}%.`}}],
['money creation,money multiplier','Money creation with a cash leak',()=>{const r=pick([10,20]),c=pick([10,20,25]),x=R(1,10)*1000,k=1/(1-(1-c/100)*(1-r/100));
  return{q:`$${x} of new cash is deposited. Each bank keeps ${r}% of every deposit as reserves and lends the rest; each borrower keeps ${c}% of what they borrow as cash and deposits the rest. Over all rounds, how much do total deposits rise, in dollars? Round to the nearest dollar.`,a:{n:x*k,tol:.51,show:String(Math.round(x*k))},
  ex:`Each round, deposits are ${(1-r/100)} × ${(1-c/100)} = ${((1-r/100)*(1-c/100)).toFixed(2)} of the last: ${x}/(1 − ${((1-r/100)*(1-c/100)).toFixed(2)}) ≈ ${Math.round(x*k)}. Without the leak it would be ${x*100/r}.`}}],
['open market operations,money multiplier','An open market sale',()=>{const r=pick([5,10,20]),x=R(1,10)*10;
  return{q:`The central bank sells ${x} billion of bonds to banks, which pay from their reserves. The reserve ratio is ${r}% and banks were fully loaned up. By how much must deposits fall, at most, in billions? Give a positive number.`,a:x*100/r,ex:`Reserves fall by ${x}; with multiplier ${100/r}, deposits can fall by ${x*100/r}.`}}],
['real interest rate,interest rates','Inflation that wipes out interest',()=>{const i=R(2,9),r=R(-3,1);
  return{q:`Savers earn ${i}% nominal interest, and the expected real rate is ${M(r)}%. Approximately what inflation do they expect, in percent?`,a:i-r,ex:`π ≈ i − r = ${i} − (${M(r)}) = ${i-r}%.`}}],
['quantity theory,velocity','Money growth for a target',()=>{const t=R(1,4),gy=R(1,4),gv=R(-2,1);
  return{q:`A central bank wants ${t}% inflation. Real output grows ${gy}% a year and velocity changes ${M(gv)}% a year. Using the growth form of the quantity equation, how fast should the money supply grow, in percent?`,a:t+gy-gv,ex:`g_M ≈ π + g_Q − g_V = ${t} + ${gy} − (${M(gv)}) = ${t+gy-gv}%.`}}],
['velocity,quantity theory','A fall in velocity',()=>{const m=R(10,30)*100,v1=R(15,25)/10,v2=+(v1-R(1,5)/10).toFixed(1),v=100*(v2/v1-1);
  return{q:`The money supply stays at ${m} billion while velocity falls from ${fx(v1)} to ${fx(v2)}, as banks and households hoard money in a crisis. By what percent does nominal GDP change? ${PC}`,a:P(v),ex:`PQ = MV, so nominal GDP changes by ${fx(v2)}/${fx(v1)} − 1 = ${v.toFixed(1)}%. Holding M fixed is not enough to keep spending steady.`}}],
['bank runs,bank balance sheets','The fire-sale price that breaks a bank',()=>{const D=R(80,120)*10,Rr=R(5,20)*10,L=D-Rr+R(5,20)*10,f=100*(D-Rr)/L;
  return{q:`A bank owes depositors ${D} million and holds ${Rr} million in reserves plus loans worth ${L} million at maturity. Below what percent of their value must the loans sell in a fire sale for the bank to be unable to pay every depositor in a run? ${PC}`,a:P(f),ex:`It needs ${D} − ${Rr} = ${D-Rr} from the loans: ${D-Rr}/${L} = ${f.toFixed(1)}% of their value.`}}],
['leverage,minsky model','The price fall that wipes out equity',()=>{const L=pick([2,4,5,10,20,25,40]);
  return{q:`An investor holds assets worth ${L} times her own capital (the rest borrowed). By what percent must the assets’ price fall to wipe out her capital entirely?`,a:100/L,ex:`Capital is 1/${L} of the assets: a fall of ${100/L}% erases it.`}}],
['lender of last resort,interest rates','When a penalty rate beats a fire sale',()=>{const d=R(2,10),t=pick([30,60,90]);const r=d*365/t;
  return{q:`A bank needs cash for ${t} days. Selling assets now would cost a ${d}% discount. Above what annual penalty rate (simple interest, 365-day year) would borrowing from the central bank cost more than selling? Round to one decimal place.`,a:P(r),ex:`Borrowing costs r × ${t}/365 of the amount; that equals ${d}% when r = ${d} × 365/${t} = ${r.toFixed(1)}%.`}}],
['money creation,bank balance sheets','Spending a new loan',()=>{const x=R(5,50)*10;
  return{q:`Bank A lends ${x} million to a firm, creating a deposit. The firm pays all of it to a supplier who banks at Bank B. By how much do total deposits in the banking system rise, in millions?`,a:x,ex:`The deposit moves from A to B (with reserves moving between them), but the total stays ${x} higher until the loan is repaid.`}}],
['functions of money,barter','Prices when money arrives',()=>{const n=R(10,60);
  return{q:`A village of traders deals in ${n} goods. After it adopts a money, every good has one price in that money. How many fewer exchange rates must traders keep track of than under barter?`,a:n*(n-1)/2-n,ex:`Barter needs ${n*(n-1)/2} rates; money needs ${n}: ${n*(n-1)/2-n} fewer. This is the unit-of-account function.`}}],
['m1,m2','Cash into a savings account',()=>{const x=R(1,20)*100;
  return{q:`${DEFS} Someone deposits $${x} of currency into a savings account. By how much do M1 and M2 change, in dollars? Give the change in M1, then in M2, separated by a comma.`,a:{l:[-x,0]},ex:`Currency (in M1 and M2) falls ${x}; savings (in M2 only) rises ${x}. M1 changes by −${x}, M2 by 0.`}}],
['excess reserves,money multiplier','Excess reserves in a slump',()=>{const r=pick([5,10]),e1=pick([0,5]),e2=e1+pick([5,10,15]),Rv=R(5,20)*10;
  return{q:`Banks hold ${Rv} billion of reserves. The required ratio is ${r}%, and banks raise the excess reserves they choose to hold from ${e1}% to ${e2}% of deposits. By how much do total deposits fall, in billions? Round to one decimal place.`,a:P(Rv*100/(r+e1)-Rv*100/(r+e2)),ex:`Deposits: ${Rv}/${(r+e1)/100} = ${(Rv*100/(r+e1)).toFixed(1)} before, ${Rv}/${(r+e2)/100} = ${(Rv*100/(r+e2)).toFixed(1)} after.`}}]]};

course('mon',{fresh:1,chs:{27:'Money and banking',28:'Monetary policy and bank regulation'},secs:SECS,fin:FIN});}
