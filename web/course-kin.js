// Kinetics and electrochemistry, by the sections of OpenStax Chemistry 2e, chapters 12 (kinetics)
// and 17 (electrochemistry). Standard reduction potentials as in its Appendix L.
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Generated problems show every value they use, so the key is computed from the numbers on the screen.
{const SECS=[];
const MN=x=>String(x).replace(/-/g,'−');
const sf=(x,d=3)=>{if(!x)return'0';const a=Math.abs(x);if(a<1e-3||a>=1e5){let e=Math.floor(Math.log10(a)),m=+(x/10**e).toFixed(d-1);if(Math.abs(m)>=10){m/=10;e++}return MN(m.toFixed(d-1))+' × 10<sup>'+MN(e)+'</sup>'}return MN(+x.toPrecision(d))};
const rd=(x,d=3)=>+(+x).toPrecision(d);
const K=(x,p=.01,d=3)=>({n:x,tol:Math.abs(x)*p,show:sf(x,d)});
const V3=x=>({n:x,tol:.003,show:MN(x.toFixed(3))+' V'});
const SM=' Powers of ten can be typed like 2.5e-4.';
const pick=a=>a[R(0,a.length-1)];
const small=(lo,hi)=>rd(R(10,99)/10*10**-R(lo,hi),2);
const Rg=8.314,F=96485,lg=Math.log10;
const ev=x=>MN(x>=0?'+'+x:x)+' V';
// half-cells: metal, name, ion, electrons, E° (V)
const HC=[['Mg','magnesium','Mg²⁺',2,-2.372],['Al','aluminum','Al³⁺',3,-1.662],['Zn','zinc','Zn²⁺',2,-0.7618],['Cr','chromium','Cr³⁺',3,-0.744],['Fe','iron','Fe²⁺',2,-0.447],
 ['Cd','cadmium','Cd²⁺',2,-0.403],['Ni','nickel','Ni²⁺',2,-0.257],['Sn','tin','Sn²⁺',2,-0.1375],['Pb','lead','Pb²⁺',2,-0.1262],['Cu','copper','Cu²⁺',2,0.337],['Ag','silver','Ag⁺',1,0.7996],['Au','gold','Au³⁺',3,1.498]];
const half=h=>`${h[2]} + ${h[3]>1?h[3]:''}e⁻ → ${h[0]}, E° = ${ev(h[4])}`;
const two=()=>{let a=pick(HC),b=pick(HC);while(Math.abs(a[4]-b[4])<.05)b=pick(HC);return a[4]<b[4]?[a,b]:[b,a]};  // [anode, cathode]
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
// metals for electrolysis: metal, ion, electrons, molar mass
const EL=[['copper','Cu²⁺',2,63.55],['silver','Ag⁺',1,107.87],['zinc','Zn²⁺',2,65.38],['nickel','Ni²⁺',2,58.69],['chromium','Cr³⁺',3,52.00],['gold','Au³⁺',3,196.97],['aluminum','Al³⁺',3,26.98]];
// reactions for relating rates: reactants, products
const RR=[[[[1,'N₂'],[3,'H₂']],[[2,'NH₃']]],[[[2,'N₂O₅']],[[4,'NO₂'],[1,'O₂']]],[[[2,'H₂O₂']],[[2,'H₂O'],[1,'O₂']]],[[[4,'NH₃'],[5,'O₂']],[[4,'NO'],[6,'H₂O']]],[[[2,'NO'],[1,'O₂']],[[2,'NO₂']]]];
const RX=s=>s.map(([c,f])=>(c===1?'':c)+f).join(' + ');

// ---- Chapter 12: Kinetics ----
SECS.push(
{id:'12.1',t:'Chemical reaction rates',
q:[
['relative rates,reaction rates','For 2H₂O₂ → 2H₂O + O₂, O₂ forms at 0.012 M/s. At what rate is H₂O₂ used up, in M/s?',{n:.024,tol:2e-4},'Two H₂O₂ are used for each O₂ formed: 2 × 0.012 = 0.024 M/s.'],
['reaction rates','As a reaction proceeds, is the instantaneous rate at which a reactant is used up usually largest at the start or later on? Answer start or later.',{w:['start','the start','at the start','beginning','the beginning','early']},'The rate usually depends on reactant concentrations, which are highest at the start. The concentration curve is steepest there.']],
g:[
['reaction rates','Average rate from concentrations',()=>{const c1=R(50,100)/100,c2=+(c1*R(30,90)/100).toFixed(3),t1=R(0,5)*10,t2=t1+R(2,12)*10,r=(c1-c2)/(t2-t1);
  return{q:`[A] falls from ${c1.toFixed(2)} M at ${t1} s to ${c2} M at ${t2} s. What is the average rate at which A is used up over this interval, in M/s?${SM}`,a:K(r),ex:`Rate = −Δ[A]/Δt = (${c1.toFixed(2)} − ${c2})/(${t2} − ${t1}) = ${sf(r)} M/s.`}}],
['relative rates,reaction rates','Relating rates by stoichiometry',()=>{const x=pick(RR),all=[...x[0].map(s=>[...s,0]),...x[1].map(s=>[...s,1])],a=pick(all);let b=pick(all);while(b===a)b=pick(all);const r=R(10,90)/1000,rb=r*b[0]/a[0];
  return{q:`For ${RX(x[0])} → ${RX(x[1])}, ${a[1]} is ${a[2]?'formed':'used up'} at ${r} M/s. At what rate is ${b[1]} ${b[2]?'formed':'used up'}, in M/s?`,a:K(rb),
  ex:`Rates are in the ratio of the coefficients: ${r} × ${b[0]}/${a[0]} = ${sf(rb)} M/s.`}}],
['reaction rates,relative rates','Rate of reaction from one species',()=>{const x=pick(RR),all=[...x[0].map(s=>[...s,0]),...x[1].map(s=>[...s,1])],a=pick(all.filter(s=>s[0]>1)),d=R(10,90)/1000,r=d/a[0];
  return{q:`For ${RX(x[0])} → ${RX(x[1])}, [${a[1]}] ${a[2]?'rises':'falls'} at ${d} M/s. What is the rate of reaction, defined as the rate of change of a species' concentration divided by its coefficient, in M/s?`,a:K(r),
  ex:`Rate = (1/${a[0]}) × ${d} = ${sf(r)} M/s. Defined this way, the rate is the same whichever species you use.`}}]]},

{id:'12.2',t:'Factors affecting reaction rates',
q:[
['factors affecting rates','Grinding a solid reactant into a fine powder speeds the reaction by increasing what? Two words.',{w:['surface area','the surface area','its surface area']},'Only particles at the surface can collide with the other reactant, so more surface means more collisions each second.'],
['factors affecting rates,temperature and rate','A reaction\'s rate halves for every 10 °C drop in temperature. What fraction of its rate at 37 °C does it keep at 17 °C?',{n:.25,tol:.002},'Two 10-degree drops: (½)<sup>2</sup> = 0.25. This is why cooling slows spoilage.'],
['factors affecting rates,catalysis','What do we call a substance that speeds a reaction without being used up? One word.',{w:['catalyst','a catalyst']},'A catalyst takes part in the mechanism and is regenerated.'],
['factors affecting rates','Does raising the concentration of a reactant in solution usually increase or decrease the rate?',{w:['increase','increases','it increases','faster']},'More molecules in the same volume collide more often.']],
g:[
['temperature and rate,factors affecting rates','Rate change from a rule of thumb',()=>{const f=pick([2,3]),T1=R(1,4)*10,dT=R(1,4)*10,T2=T1+dT,x=f**(dT/10);
  return{q:`Suppose a reaction goes ${f===2?'twice':'three times'} as fast for every 10 °C rise in temperature. By what factor does the rate increase from ${T1} °C to ${T2} °C?`,a:x,ex:`${dT/10} ten-degree steps: ${f}<sup>${dT/10}</sup> = ${x}.`}}]]},

{id:'12.3',t:'Rate laws',
q:[
['reaction order,rate laws','Rate = k[NO]<sup>2</sup>[O₂]. If [NO] is tripled and [O₂] kept the same, by what factor does the rate change?',{n:9},'Second order in NO: 3<sup>2</sup> = 9.'],
['reaction order,rate laws','A reaction is zero order in A. If [A] is halved, by what factor does the rate change?',{n:1},'Rate = k[A]<sup>0</sup> = k, whatever [A] is (while some A remains).']],
g:[
['reaction order,rate laws','Order from initial rates',()=>{const f=pick([2,3]),n=R(0,2),c=R(10,50)/100,r0=small(3,5);
  return{q:`In two experiments, [A] is ${c.toFixed(2)} M and then ${(f*c).toFixed(2)} M with every other concentration the same. The initial rate goes from ${sf(r0,2)} M/s to ${sf(r0*f**n,2)} M/s. What is the order of the reaction in A?`,a:n,
  ex:`Multiplying [A] by ${f} multiplies the rate by ${f**n} = ${f}<sup>${n}</sup>, so the order is ${n}.`}}],
['rate constants,rate laws','Rate constant from a rate law',()=>{const m=R(1,2),n=R(0,2),a=R(10,50)/100,b=R(10,50)/100,r=small(3,6),k=r/(a**m*b**n),ex=m+n;
  return{q:`The rate law is rate = k[A]${m>1?'<sup>'+m+'</sup>':''}${n?`[B]${n>1?'<sup>'+n+'</sup>':''}`:''}. When [A] = ${a.toFixed(2)} M${n?` and [B] = ${b.toFixed(2)} M`:''}, the rate is ${sf(r,2)} M/s. What is k, in M<sup>${MN(1-ex)}</sup> s<sup>−1</sup>?${SM}`,a:K(k),
  ex:`k = rate/([A]${m>1?'<sup>'+m+'</sup>':''}${n?`[B]${n>1?'<sup>'+n+'</sup>':''}`:''}) = ${sf(r,2)}/(${a.toFixed(2)}${m>1?'<sup>'+m+'</sup>':''}${n?` × ${b.toFixed(2)}${n>1?'<sup>'+n+'</sup>':''}`:''}) = ${sf(k)}.`}}],
['rate laws','Rate from a rate law',()=>{const m=R(1,2),n=R(1,2),a=R(5,50)/100,b=R(5,50)/100,k=rd(R(10,99)/10*10**R(-3,1),2),r=k*a**m*b**n;
  return{q:`Rate = k[A]${m>1?'<sup>'+m+'</sup>':''}[B]${n>1?'<sup>'+n+'</sup>':''} with k = ${sf(k,2)} (in units of M and s). What is the rate, in M/s, when [A] = ${a.toFixed(2)} M and [B] = ${b.toFixed(2)} M?${SM}`,a:K(r),
  ex:`${sf(k,2)} × ${a.toFixed(2)}${m>1?'<sup>'+m+'</sup>':''} × ${b.toFixed(2)}${n>1?'<sup>'+n+'</sup>':''} = ${sf(r)} M/s.`}}],
['rate constants,reaction order','Units of a rate constant',()=>{const n=R(0,3);
  return{q:`A reaction is order ${n} overall. Its rate constant has units M<sup><i>p</i></sup> s<sup>−1</sup>. What is <i>p</i>?`,a:1-n,ex:`Rate (M/s) = k × M<sup>${n}</sup>, so k has units M<sup>1 − ${n}</sup> s<sup>−1</sup> = M<sup>${MN(1-n)}</sup> s<sup>−1</sup>.`}}]]},

{id:'12.4',t:'Integrated rate laws',
q:[
['half-life,exponential decay','A first-order reaction has a half-life of 20 min. Starting at 0.80 M, it takes 20 min to reach 0.40 M. Starting at 0.40 M, how many minutes does it take to reach 0.20 M?',{n:20},'A first-order half-life, t½ = ln 2/k, does not depend on the starting concentration. Rate = k[A] is the same equation as radioactive decay.','kin-1ombs1g']],
g:[
['integrated rate laws,exponential decay','First-order concentration after a time',()=>{const k=rd(R(10,99)/10*10**-R(2,3),2),c0=R(20,100)/100,t=R(1,20)*10,c=c0*Math.exp(-k*t);
  return{q:`A first-order reaction has k = ${sf(k,2)} s<sup>−1</sup>. If [A]₀ = ${c0.toFixed(2)} M, what is [A] after ${t} s, in M?${SM}`,a:K(c),ex:`[A] = [A]₀e<sup>−kt</sup> = ${c0.toFixed(2)} × e<sup>−${sf(k*t,4)}</sup> = ${sf(c)} M.`}}],
['half-life,integrated rate laws','Half-life from a first-order rate constant',()=>{const k=rd(R(10,99)/10*10**-R(1,4),2),h=Math.LN2/k;
  return{q:`A first-order reaction has k = ${sf(k,2)} s<sup>−1</sup>. What is its half-life, in s?`,a:K(h),ex:`t½ = ln 2/k = 0.693/${sf(k,2)} = ${sf(h)} s.`}}],
['integrated rate laws','Second-order concentration after a time',()=>{const k=rd(R(10,99)/100*10**-R(0,2),2),c0=R(20,100)/100,t=R(1,30)*10,c=1/(1/c0+k*t);
  return{q:`A reaction 2A → products is second order in A, with rate = k[A]<sup>2</sup> and k = ${sf(k,2)} M<sup>−1</sup> s<sup>−1</sup>. If [A]₀ = ${c0.toFixed(2)} M, what is [A] after ${t} s, in M?`,a:K(c),ex:`1/[A] = 1/[A]₀ + kt = ${sf(1/c0,4)} + ${sf(k*t,4)} = ${sf(1/c,4)} M<sup>−1</sup>, so [A] = ${sf(c)} M.`}}],
['integrated rate laws','Zero-order time to use up a reactant',()=>{const k=rd(R(10,99)/10*10**-R(3,4),2),c0=R(10,100)/100,t=c0/k;
  return{q:`A zero-order reaction has k = ${sf(k,2)} M/s. Starting from ${c0.toFixed(2)} M, how long until the reactant is used up, in s?`,a:K(t),ex:`[A] = [A]₀ − kt falls in a straight line and reaches 0 at t = [A]₀/k = ${c0.toFixed(2)}/${sf(k,2)} = ${sf(t)} s.`}}],
['integrated rate laws,half-life','Time to reach a fraction (first order)',()=>{const k=rd(R(10,99)/10*10**-R(2,4),2),p=pick([10,20,25,40,60,75,90]),t=Math.log(100/p)/k;
  return{q:`A first-order reaction has k = ${sf(k,2)} s<sup>−1</sup>. How long, in s, until ${p}% of the reactant remains?`,a:K(t),ex:`ln([A]₀/[A]) = kt, so t = ln(100/${p})/${sf(k,2)} = ${sf(t)} s.`}}],
['half-life,integrated rate laws','Second-order half-life',()=>{const k=rd(R(10,99)/100*10**-R(0,2),2),c0=R(10,100)/100,h=1/(k*c0);
  return{q:`A second-order reaction has k = ${sf(k,2)} M<sup>−1</sup> s<sup>−1</sup>. What is its first half-life, in s, when [A]₀ = ${c0.toFixed(2)} M?`,a:K(h),ex:`For second order, t½ = 1/(k[A]₀) = 1/(${sf(k,2)} × ${c0.toFixed(2)}) = ${sf(h)} s. Unlike first order, it grows as [A] falls.`}}]]},

{id:'12.5',t:'Collision theory',
q:[
['activation energy,reaction rates','Burning paper has ΔG < 0, yet paper in air does not burst into flame at room temperature. Which quantity is too high? Two words.',{w:['activation energy','the activation energy','ea','energy of activation']},'Thermodynamically favorable, kinetically slow: too few collisions have the energy to get over the barrier.','kin-3dlu35'],
['collision theory','Besides colliding with enough energy, reacting molecules must collide with the proper what? One word.',{w:['orientation','orientations']},'Only collisions in which the right atoms meet can form the new bonds.'],
['collision theory,activation energy','The fraction of collisions with at least the activation energy is about e<sup>−E<sub>a</sub>/RT</sup>. What is it for E<sub>a</sub> = 50.0 kJ/mol at 298 K? (R = 8.314 J/(mol·K).)'+SM,K(Math.exp(-50000/(Rg*298)),.03),'E<sub>a</sub>/RT = 50 000/(8.314 × 298) = 20.18, and e<sup>−20.18</sup> = 1.72 × 10<sup>−9</sup>: about two collisions in a billion.']],
g:[
['arrhenius equation,activation energy','Rate constant at a new temperature',()=>{const Ea=R(40,120),T1=R(290,310),T2=T1+R(1,4)*10,k1=small(2,5),k2=k1*Math.exp(Ea*1000/Rg*(1/T1-1/T2));
  return{q:`A reaction has E<sub>a</sub> = ${Ea} kJ/mol and k = ${sf(k1,2)} s<sup>−1</sup> at ${T1} K. What is k at ${T2} K, in s<sup>−1</sup>? (R = 8.314 J/(mol·K).)${SM}`,a:K(k2,.03),
  ex:`ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂) = (${Ea*1000}/8.314)(1/${T1} − 1/${T2}) = ${sf(Math.log(k2/k1),4)}, so k₂ = ${sf(k1,2)} × e<sup>${sf(Math.log(k2/k1),4)}</sup> = ${sf(k2)} s<sup>−1</sup>.`}}],
['activation energy,arrhenius equation','Activation energy from two rate constants',()=>{const Ea0=R(40,120),T1=R(290,310),T2=T1+R(2,6)*10,k1=rd(small(2,5),3),k2=rd(k1*Math.exp(Ea0*1000/Rg*(1/T1-1/T2)),3),Ea=Rg*Math.log(k2/k1)/(1/T1-1/T2)/1000;
  return{q:`A rate constant is ${sf(k1)} s<sup>−1</sup> at ${T1} K and ${sf(k2)} s<sup>−1</sup> at ${T2} K. What is the activation energy, in kJ/mol? (R = 8.314 J/(mol·K).)`,a:K(Ea,.02),
  ex:`E<sub>a</sub> = R ln(k₂/k₁)/(1/T₁ − 1/T₂) = 8.314 × ${sf(Math.log(k2/k1),4)}/${sf(1/T1-1/T2,4)} = ${sf(Ea)} kJ/mol.`}}],
['activation energy','Activation energy of the reverse reaction',()=>{const Ea=R(30,150);let H=R(-80,80);while(Math.abs(H)<5||Ea-H<=0)H=R(-80,80);
  return{q:`A reaction has E<sub>a</sub> = ${Ea} kJ/mol in the forward direction and ΔH = ${MN(H)} kJ/mol. What is the activation energy of the reverse reaction, in kJ/mol?`,a:Ea-H,
  ex:`On the energy diagram the reverse barrier is measured from the products: E<sub>a,rev</sub> = E<sub>a,fwd</sub> − ΔH = ${Ea} − (${MN(H)}) = ${Ea-H} kJ/mol.`}}]]},

{id:'12.6',t:'Reaction mechanisms',
q:[
['reaction mechanisms,rate laws','The elementary step 2NO₂ → NO₃ + NO has what overall order in its rate law?',{n:2},'For an elementary step the rate law follows the step itself: rate = k[NO₂]<sup>2</sup>.'],
['reaction mechanisms','What is the molecularity of the elementary step O₃ → O₂ + O? One word.',{w:['unimolecular']},'One molecule falls apart. Two colliding is bimolecular; three is termolecular, and rare.'],
['reaction mechanisms,rate laws','NO₂ + CO → NO + CO₂ goes by step 1: NO₂ + NO₂ → NO₃ + NO (slow), then step 2: NO₃ + CO → NO₂ + CO₂ (fast). What is the order of the rate law in CO?',{n:0},'The slow step sets the rate: rate = k[NO₂]<sup>2</sup>. CO enters only after the bottleneck.'],
['reaction mechanisms','In that mechanism, NO₃ is made in step 1 and used up in step 2. What is such a species called? One word.',{w:['intermediate','an intermediate','reaction intermediate','intermediates']},'An intermediate appears in the steps but not in the overall equation. A catalyst is the reverse: used up first, regenerated later.'],
['reaction mechanisms,rate laws','2NO + H₂ → N₂O + H₂O goes by a fast equilibrium 2NO ⇌ N₂O₂, then a slow step N₂O₂ + H₂ → N₂O + H₂O. What is the overall order of the rate law?',{n:3},'Rate = k₂[N₂O₂][H₂], and the fast equilibrium gives [N₂O₂] = K[NO]<sup>2</sup>, so rate = k[NO]<sup>2</sup>[H₂]: third order.']],
g:[
['reaction mechanisms,rate laws','Rate of an elementary step',()=>{const[s,f]=pick([['A + B → C',(a,b)=>a*b],['2A → D',(a)=>a*a],['A + 2B → E',(a,b)=>a*b*b],['A → F + G',(a)=>a]]),a=R(5,50)/100,b=R(5,50)/100,k=rd(R(10,99)/10*10**R(-3,1),2),r=k*f(a,b),hasB=/B/.test(s);
  return{q:`The elementary step ${s} has rate constant ${sf(k,2)} (in units of M and s). What is its rate, in M/s, when [A] = ${a.toFixed(2)} M${hasB?` and [B] = ${b.toFixed(2)} M`:''}?${SM}`,a:K(r),
  ex:`An elementary step's rate law comes straight from its reactants: rate = k${s==='2A → D'?'[A]<sup>2</sup>':s==='A + 2B → E'?'[A][B]<sup>2</sup>':hasB?'[A][B]':'[A]'} = ${sf(r)} M/s.`}}]]},

{id:'12.7',t:'Catalysis',
q:[
['catalysis,activation energy','A catalyst lowers E<sub>a</sub> from 75 kJ/mol to 50 kJ/mol at 298 K, with no other change. By what factor does the rate constant increase? (R = 8.314 J/(mol·K).)',K(Math.exp(25000/(Rg*298)),.03),'It provides a pathway with a lower barrier: k ∝ e<sup>−E<sub>a</sub>/RT</sup>, so the factor is e<sup>25 000/(8.314 × 298)</sup> = e<sup>10.09</sup> = 2.4 × 10<sup>4</sup>. The catalyst is regenerated, and ΔG is unchanged.','kin-14yla3w'],
['catalysis','A reaction has ΔH = −92 kJ. A catalyst is added. What is ΔH of the catalyzed reaction, in kJ?',{n:-92},'A catalyst changes the path, not the start and end points. ΔH, ΔG and K are all unchanged.'],
['catalysis','A solid platinum surface speeds a reaction between gases. Is this homogeneous or heterogeneous catalysis?',{w:['heterogeneous']},'The catalyst is in a different phase from the reactants.'],
['catalysis','In an enzyme, the substrate binds at a region called the ___ site. One word.',{w:['active','active site','the active site']},'The active site holds the substrate in a shape that lowers the barrier.'],
['catalysis,activation energy','A catalyst lowers the forward activation energy of a reaction by 20 kJ/mol. By how much, in kJ/mol, does it lower the reverse activation energy?',{n:20},'ΔH = E<sub>a,fwd</sub> − E<sub>a,rev</sub> is unchanged, so both barriers drop by the same amount. A catalyst speeds both directions.']],
g:[
['catalysis,arrhenius equation','Lowering of Ea needed for a speed-up',()=>{const f=pick([10,100,1000,1e4,1e5,1e6]),T=R(29,40)*10,d=Rg*T*Math.log(f)/1000;
  return{q:`By how much, in kJ/mol, must a catalyst lower the activation energy to make a reaction ${sf(f)} times faster at ${T} K, with no other change? (R = 8.314 J/(mol·K).)`,a:K(d),ex:`k₂/k₁ = e<sup>ΔE<sub>a</sub>/RT</sup>, so ΔE<sub>a</sub> = RT ln ${sf(f)} = 8.314 × ${T} × ${sf(Math.log(f),4)}/1000 = ${sf(d)} kJ/mol.`}}]]});

// ---- Chapter 17: Electrochemistry ----
SECS.push(
{id:'17.1',t:'Review of redox chemistry',
q:[
['oxidation and reduction','In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is the oxidizing agent? Type its formula, such as Cu2+.',{w:['cu2+','cu2','cu 2+','cu','copper','copper ion','copper(ii)','copper ii','copper(ii) ion','copper ii ion']},'Cu²⁺ takes electrons from zinc: it is reduced, so it is the oxidizing agent.'],
['balancing redox','Balance MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in acidic solution with the smallest whole-number coefficients. What is the coefficient of H⁺?',{n:8},'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O, and 5Fe²⁺ → 5Fe³⁺ + 5e⁻. Sum: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.'],
['balancing redox','Balance Cu + NO₃⁻ → Cu²⁺ + NO in acidic solution with the smallest whole-number coefficients. What is the coefficient of H₂O?',{n:4},'Cu → Cu²⁺ + 2e⁻ (× 3) and NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O (× 2): 3Cu + 2NO₃⁻ + 8H⁺ → 3Cu²⁺ + 2NO + 4H₂O.']],
g:[
['oxidation numbers','Oxidation number',()=>{const[s,e,v]=pick([['MnO₄⁻','Mn',7],['Cr₂O₇²⁻','Cr',6],['SO₄²⁻','S',6],['NO₃⁻','N',5],['ClO₃⁻','Cl',5],['S₂O₃²⁻','S',2],['NH₄⁺','N',-3],['H₂O₂','O',-1],['CO₂','C',4],['ClO⁻','Cl',1],['PO₄³⁻','P',5],['N₂H₄','N',-2],['CrO₄²⁻','Cr',6],['HNO₂','N',3],['SO₃²⁻','S',4],['IO₃⁻','I',5]]);
  return{q:`What is the oxidation number of ${e} in ${s}? Include the sign.`,a:v,ex:`O is −2 (except in peroxides, where it is −1) and H is +1; the oxidation numbers add up to the charge of ${s}. That leaves ${MN(v>0?'+'+v:v)} for ${e}.`}}],
['balancing redox,oxidation and reduction','Electrons transferred',()=>{const[s,a,b]=pick([['MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ (in acid)',5,1],['Cr₂O₇²⁻ + Fe²⁺ → Cr³⁺ + Fe³⁺ (in acid)',6,1],['MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ + CO₂ (in acid)',5,2],['Cr₂O₇²⁻ + I⁻ → Cr³⁺ + I₂ (in acid)',6,2],['Ag⁺ + Cu → Ag + Cu²⁺',1,2],['Cu²⁺ + Al → Cu + Al³⁺',2,3],['Fe³⁺ + Sn²⁺ → Fe²⁺ + Sn⁴⁺',1,2],['MnO₄⁻ + H₂O₂ → Mn²⁺ + O₂ (in acid)',5,2]]),n=lcm(a,b);
  return{q:`When ${s} is balanced with the smallest whole-number coefficients, how many electrons are transferred in total?`,a:n,ex:`One oxidizing unit takes ${a} electron${a>1?'s':''}, one reducing unit gives ${b}. The smallest number both divide is ${n}.`}}]]},

{id:'17.2',t:'Galvanic cells',
q:[
['electrochemistry,galvanic cells','In a working galvanic cell, electrons leave through which electrode? Answer anode or cathode.',{w:['anode','the anode']},'Oxidation happens at the anode, releasing the electrons that travel through the circuit to the cathode. Anode and oxidation both begin with vowels.','kin-1k3ymwa'],
['galvanic cells','In the cell Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), which metal is the cathode? Type its name.',{w:['copper','cu']},'Shorthand puts the anode on the left and the cathode on the right: Cu²⁺ is reduced on the copper.'],
['galvanic cells','A salt bridge keeps each half-cell electrically neutral by letting what move between them? One word.',{w:['ions','ion']},'As the anode makes cations and the cathode uses them up, ions from the bridge flow to balance the charge.'],
['galvanic cells,oxidation and reduction','In the cell Zn | Zn²⁺ || Ag⁺ | Ag, how many moles of silver are deposited for each mole of zinc that dissolves?',{n:2},'Each Zn gives 2 electrons and each Ag⁺ takes 1: Zn + 2Ag⁺ → Zn²⁺ + 2Ag.'],
['galvanic cells','In cell shorthand notation, is the anode written on the left or the right?',{w:['left','the left','on the left']},'Anode | anode solution || cathode solution | cathode.']],
g:[
['galvanic cells,oxidation and reduction','Mass deposited for a mass dissolved',()=>{const[an,am,ana]=pick([['zinc',65.38,2],['magnesium',24.31,2],['aluminum',26.98,3]]),[cn,cm,cna]=pick([['copper',63.55,2],['silver',107.87,1]]),m=R(10,100)/10,out=m/am*ana/cna*cm;
  return{q:`In a galvanic cell with ${/^[aeiou]/.test(an)?'an':'a'} ${an} anode (${am} g/mol, forming ions of charge +${ana}) and a ${cn} cathode (${cm} g/mol, from ions of charge +${cna}), ${m.toFixed(1)} g of ${an} dissolves. How many grams of ${cn} are deposited?`,a:K(out),
  ex:`${m}/${am} = ${sf(m/am,4)} mol ${an} gives ${sf(m/am*ana,4)} mol e⁻, which deposit ${sf(m/am*ana/cna,4)} mol ${cn}: ${sf(out)} g.`}}]]},

{id:'17.3',t:'Electrode and cell potentials',
q:[
['standard reduction potentials','What is the standard reduction potential of the standard hydrogen electrode, in V?',{n:0},'It is the reference: all other E° values are measured against 2H⁺ + 2e⁻ → H₂ at 0 V.'],
['standard reduction potentials','A half-reaction is multiplied by 2 to balance electrons. Does its E° change? Answer yes or no.',{w:['no']},'E° is an intensive property, energy per charge, so it does not scale with the amount.'],
['cell potential','A cell reaction has E°<sub>cell</sub> = −0.46 V. Is it spontaneous under standard conditions? Answer yes or no.',{w:['no']},'Spontaneous redox reactions have E°<sub>cell</sub> > 0. This one runs spontaneously in reverse.']],
g:[
['cell potential,standard reduction potentials','Standard cell potential',()=>{const[a,c]=two(),E=c[4]-a[4];
  return{q:`A galvanic cell is built from these half-cells: ${half(a)}; ${half(c)}. What is E°<sub>cell</sub> for the spontaneous reaction, in V?`,a:V3(E),
  ex:`The higher E° (${c[2]}/${c[0]}) is the cathode: E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = ${ev(c[4])} − (${ev(a[4])}) = ${MN(+E.toFixed(4))} V.`}}],
['standard reduction potentials,galvanic cells','Which electrode is the anode',()=>{const[a,c]=two(),o=R(0,1)?[a,c]:[c,a];
  return{q:`A galvanic cell is built from a ${o[0][1]} electrode in ${o[0][2]} and a ${o[1][1]} electrode in ${o[1][2]}, with E° = ${ev(o[0][4])} for ${o[0][2]}/${o[0][0]} and ${ev(o[1][4])} for ${o[1][2]}/${o[1][0]}. Which metal is the anode? Type its name.`,a:{w:[a[1],a[0].toLowerCase()]},
  ex:`The couple with the lower reduction potential runs as an oxidation, so ${a[1]} (E° = ${ev(a[4])}) dissolves at the anode and ${c[2]} is reduced at the ${c[1]} cathode.`}}],
['standard reduction potentials,cell potential','Unknown reduction potential from a cell',()=>{const[a,c]=two(),E=c[4]-a[4],kn=R(0,1);
  return{q:`In a standard cell, ${a[1]} is the anode and ${c[1]} the cathode, and E°<sub>cell</sub> = ${E.toFixed(3)} V. E° for ${(kn?c:a)[2]}/${(kn?c:a)[0]} is ${ev((kn?c:a)[4])}. What is E° for ${(kn?a:c)[2]}/${(kn?a:c)[0]}, in V?`,a:V3(kn?c[4]-+E.toFixed(3):a[4]+ +E.toFixed(3)),
  ex:`E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>, so ${kn?`E°<sub>anode</sub> = ${ev(c[4])} − ${E.toFixed(3)}`:`E°<sub>cathode</sub> = ${E.toFixed(3)} + (${ev(a[4])})`} = ${MN((kn?c[4]-+E.toFixed(3):a[4]+ +E.toFixed(3)).toFixed(4))} V.`}}]]},

{id:'17.4',t:'Potential, free energy, and equilibrium',
q:[
['free energy and cell potential','A cell has E°<sub>cell</sub> > 0. Is ΔG° for its reaction positive or negative?',{w:['negative']},'ΔG° = −nFE°: a positive potential means a negative free energy change, a spontaneous reaction.'],
['nernst equation,free energy and cell potential','What is the cell potential, in V, once the cell reaction has reached equilibrium?',{n:0},'At equilibrium ΔG = 0, so E = 0: the battery is dead. Then Q = K.']],
g:[
['free energy and cell potential','ΔG° from E°cell',()=>{const n=R(1,6),E=R(5,200)/100,G=-n*F*E/1000;
  return{q:`A cell reaction transfers ${n} mol of electrons per mole of reaction and has E°<sub>cell</sub> = ${E.toFixed(2)} V. What is ΔG°, in kJ/mol? (F = 96 485 C/mol.)`,a:K(G,.005,4),ex:`ΔG° = −nFE° = −${n} × 96 485 × ${E.toFixed(2)} J = ${sf(G,4)} kJ/mol.`}}],
['free energy and cell potential','K from E°cell',()=>{const n=R(1,2),E=R(5,30)/100,k=10**(n*E/0.0592);
  return{q:`At 25 °C a cell reaction with n = ${n} has E°<sub>cell</sub> = ${E.toFixed(2)} V. What is its equilibrium constant? Use log K = nE°/(0.0592 V).${SM}`,a:K(k,.03),ex:`log K = ${n} × ${E.toFixed(2)}/0.0592 = ${sf(n*E/0.0592,4)}, so K = 10<sup>${sf(n*E/0.0592,4)}</sup> = ${sf(k)}.`}}],
['nernst equation','Nernst equation',()=>{const n=R(1,3),E0=R(20,120)/100,Q=small(-3,4),E=E0-0.0592/n*lg(Q);
  return{q:`A cell has E°<sub>cell</sub> = ${E0.toFixed(2)} V and n = ${n}. At 25 °C, what is E<sub>cell</sub> when Q = ${sf(Q,2)}? Use E = E° − (0.0592 V/n) log Q. Give 3 decimal places.`,a:V3(E),
  ex:`E = ${E0.toFixed(2)} − (0.0592/${n}) log(${sf(Q,2)}) = ${E0.toFixed(2)} ${lg(Q)<0?'+':'−'} ${Math.abs(0.0592/n*lg(Q)).toFixed(4)} = ${E.toFixed(3)} V.`}}],
['concentration cells,nernst equation','Concentration cell',()=>{const[m,ion,n]=pick([['Cu','Cu²⁺',2],['Ag','Ag⁺',1],['Zn','Zn²⁺',2],['Ni','Ni²⁺',2]]),hi=R(10,100)/100,lo=small(2,4),E=0.0592/n*lg(hi/lo);
  return{q:`A concentration cell has two ${m} electrodes, one in ${hi.toFixed(2)} M ${ion} and one in ${sf(lo,2)} M ${ion}. What is its potential at 25 °C, in V? Use E = E° − (0.0592 V/n) log Q. Give 3 decimal places.`,a:V3(E),
  ex:`E° = 0, since both half-cells are the same. The dilute side is the anode, so Q = [${ion}]<sub>dilute</sub>/[${ion}]<sub>concentrated</sub> and E = (0.0592/${n}) log(${hi.toFixed(2)}/${sf(lo,2)}) = ${E.toFixed(3)} V.`}}]]},

{id:'17.5',t:'Batteries and fuel cells',
q:[
['batteries','Each cell of a lead-acid car battery gives about 2.0 V. How many cells in series make a 12 V battery?',{n:6},'Voltages of cells in series add: 6 × 2.0 V = 12 V.'],
['fuel cells,oxidation and reduction','In a hydrogen–oxygen fuel cell, which gas is oxidized at the anode? Type its formula.',{w:['h2','hydrogen','hydrogen gas']},'H₂ → 2H⁺ + 2e⁻ at the anode; O₂ is reduced to water at the cathode.'],
['batteries','An ordinary alkaline dry cell is a primary battery. Is it designed to be recharged? Answer yes or no.',{w:['no']},'Primary batteries are used once; secondary batteries, such as lead-acid and lithium-ion, are recharged by running the reaction backwards.']],
g:[
['fuel cells,free energy and cell potential','Fuel cell potential from ΔG°',()=>{const[f,eq,G,n]=pick([['hydrogen','H₂(g) + ½O₂(g) → H₂O(l)',-237.1,2],['methanol','CH₃OH(l) + <sup>3</sup>/<sub>2</sub>O₂(g) → CO₂(g) + 2H₂O(l)',-702.0,6],['methane','CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)',-818.0,8]]),E=-G*1000/(n*F);
  return{q:`A ${f} fuel cell runs ${eq}, with ΔG° = ${MN(G)} kJ and ${n} electrons transferred. What is its standard cell potential, in V? (F = 96 485 C/mol.) Give 3 decimal places.`,a:V3(E),
  ex:`E° = −ΔG°/(nF) = ${-G*1000}/(${n} × 96 485) = ${E.toFixed(3)} V.`}}],
['batteries,faraday\'s law','Charge stored in a battery',()=>{const m=R(10,60)*100,q=m*3.6;
  return{q:`A phone battery is rated at ${m} mAh. How much charge can it deliver, in coulombs?`,a:K(q,.005),ex:`1 mAh = 0.001 A × 3600 s = 3.6 C, so ${m} mAh = ${sf(q,4)} C.`}}],
['batteries','Energy stored in a battery',()=>{const V=pick([1.5,3.7,3.85,12]),m=R(5,50)*100,Wh=V*m/1000;
  return{q:`A ${V} V battery is rated at ${m} mAh. How much energy does it store, in watt-hours?`,a:K(Wh,.005),ex:`Energy = voltage × charge = ${V} V × ${m/1000} Ah = ${sf(Wh,4)} Wh (that is ${sf(Wh*3600,4)} J).`}}]]},

{id:'17.6',t:'Corrosion',
q:[
['corrosion','Galvanized iron is coated with which metal? Type its name.',{w:['zinc','zn']},'Zinc protects iron twice: as a barrier, and by corroding first wherever the iron is exposed.'],
['corrosion,standard reduction potentials','To protect an iron hull, a sacrificial anode must have a reduction potential that is more negative or more positive than iron\'s?',{w:['more negative','negative','lower','more negative than iron','a more negative one']},'The metal with the lower E° is oxidized preferentially, so it corrodes instead of the iron.'],
['corrosion,oxidation numbers','Rust is largely Fe₂O₃. What is the oxidation number of iron in it?',{n:3},'Three oxygens at −2 make −6, shared by two irons: +3 each.'],
['corrosion,cell potential','Iron corrodes in acid by Fe → Fe²⁺ (E° = −0.447 V for Fe²⁺/Fe) and O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = +1.229 V). What is E°<sub>cell</sub>, in V?',V3(1.676),'E°<sub>cell</sub> = 1.229 − (−0.447) = 1.676 V: strongly spontaneous, which is why iron rusts where water and oxygen meet.']],
g:[
['corrosion','Can this metal protect iron?',()=>{const h=pick(HC.filter(h=>h[0]!=='Fe'&&h[0]!=='Au')),y=h[4]<-0.447;
  return{q:`E° for Fe²⁺/Fe is −0.447 V and for ${h[2]}/${h[0]} is ${ev(h[4])}. Could ${h[1]} serve as a sacrificial anode to protect iron? Answer yes or no.`,a:{w:[y?'yes':'no']},
  ex:y?`${h[1][0].toUpperCase()+h[1].slice(1)} has the lower reduction potential, so it is oxidized in place of the iron.`:`${h[1][0].toUpperCase()+h[1].slice(1)} has the higher reduction potential, so in contact with iron it would make the iron corrode faster.`}}]]},

{id:'17.7',t:'Electrolysis',
q:[
['electrolysis','In an electrolytic cell, is the cathode connected to the positive or the negative terminal of the power supply?',{w:['negative','the negative','negative terminal','the negative terminal']},'The supply pushes electrons into the cathode, where reduction happens. Oxidation is still at the anode.'],
['electrolysis','Molten NaCl is electrolyzed. What element forms at the cathode? Type its name.',{w:['sodium','na','sodium metal']},'Na⁺ + e⁻ → Na at the cathode; Cl⁻ is oxidized to Cl₂ at the anode.'],
['electrolysis,cell potential','What is the minimum voltage, in V, needed to electrolyze water under standard conditions, given that E°<sub>cell</sub> for 2H₂O → 2H₂ + O₂ is −1.229 V?',{n:1.229,tol:.003},'The supply must overcome the −1.229 V of the nonspontaneous reaction; real cells need more, called overpotential.']],
g:[
['faraday\'s law,electrolysis','Mass deposited by a current',()=>{const[m,ion,n,M]=pick(EL),I=R(5,50)/10,t=R(5,120),g=I*t*60/(n*F)*M;
  return{q:`A current of ${I.toFixed(1)} A passes through a solution of ${ion} for ${t} min. How many grams of ${m} (${M} g/mol) are deposited? (F = 96 485 C/mol.)`,a:K(g),
  ex:`Charge = ${I} × ${t*60} s = ${sf(I*t*60,4)} C = ${sf(I*t*60/F,4)} mol e⁻. Each ${ion} takes ${n}, so ${sf(I*t*60/F/n,4)} mol × ${M} = ${sf(g)} g.`}}],
['faraday\'s law,electrolysis','Time to plate a mass',()=>{const[m,ion,n,M]=pick(EL),g=R(5,100)/10,I=R(5,50)/10,t=g/M*n*F/I/60;
  return{q:`How many minutes does it take to deposit ${g.toFixed(1)} g of ${m} (${M} g/mol) from a ${ion} solution with a current of ${I.toFixed(1)} A? (F = 96 485 C/mol.)`,a:K(t),
  ex:`${g}/${M} = ${sf(g/M,4)} mol needs ${sf(g/M*n,4)} mol e⁻ = ${sf(g/M*n*F,4)} C. t = ${sf(g/M*n*F,4)}/${I} = ${sf(g/M*n*F/I,4)} s = ${sf(t)} min.`}}],
['faraday\'s law,electrolysis','Current needed',()=>{const[m,ion,n,M]=pick(EL),g=R(5,100)/10,h=R(1,10),I=g/M*n*F/(h*3600);
  return{q:`What steady current, in A, deposits ${g.toFixed(1)} g of ${m} (${M} g/mol) from ${ion} in ${h} hour${h>1?'s':''}? (F = 96 485 C/mol.)`,a:K(I),
  ex:`${sf(g/M*n,4)} mol e⁻ × 96 485 = ${sf(g/M*n*F,4)} C, spread over ${h*3600} s: I = ${sf(I)} A.`}}],
['faraday\'s law,electrolysis','Oxygen from the electrolysis of water',()=>{const I=R(5,50)/10,t=R(10,120),n=I*t*60/(4*F);
  return{q:`Water is electrolyzed with a current of ${I.toFixed(1)} A for ${t} min. How many moles of O₂ form at the anode (2H₂O → O₂ + 4H⁺ + 4e⁻)? (F = 96 485 C/mol.)${SM}`,a:K(n),
  ex:`${sf(I*t*60,4)} C = ${sf(I*t*60/F,4)} mol e⁻, and 4 e⁻ make each O₂: ${sf(n)} mol. Twice as many moles of H₂ form at the cathode.`}}]]});

// ---- Final exam: new problems on the same principles ----
const FIN={q:[
['reaction mechanisms,rate laws','CHCl₃ + Cl₂ → CCl₄ + HCl goes by a fast equilibrium Cl₂ ⇌ 2Cl, then a slow step Cl + CHCl₃ → HCl + CCl₃, then a fast step CCl₃ + Cl → CCl₄. What is the order of the rate law in Cl₂?',{n:.5,tol:.001},'Rate = k₂[Cl][CHCl₃], and the equilibrium gives [Cl] = (K[Cl₂])<sup>½</sup>, so rate = k[CHCl₃][Cl₂]<sup>½</sup>: order ½ in Cl₂.'],
['catalysis,reaction mechanisms','Ozone is destroyed by step 1: O₃ + Cl → O₂ + ClO, then step 2: ClO + O → Cl + O₂. Which species is the catalyst? Type its formula.',{w:['cl','chlorine','chlorine atom','cl atom','a chlorine atom','atomic chlorine']},'Cl is used in step 1 and given back in step 2. ClO, made then used, is the intermediate.'],
['integrated rate laws,half-life','A zero-order reaction has k = 0.010 M/s. Starting from 0.50 M, what is its first half-life, in s?',{n:25},'Half of 0.50 M is 0.25 M, used at a constant 0.010 M/s: 25 s. (t½ = [A]₀/2k for zero order.)'],
['balancing redox','Balance MnO₄⁻ + I⁻ → MnO₂ + I₂ in basic solution with the smallest whole-number coefficients. What is the coefficient of OH⁻?',{n:8},'2MnO₄⁻ + 6I⁻ + 4H₂O → 2MnO₂ + 3I₂ + 8OH⁻: Mn gains 3 e⁻ each (6 in all) and 6 I⁻ lose 6.'],
['standard reduction potentials','Using E° values Mg²⁺/Mg −2.372 V, Zn²⁺/Zn −0.762 V, Cu²⁺/Cu +0.337 V and Ag⁺/Ag +0.800 V, which metal is the strongest reducing agent? Type its name.',{w:['magnesium','mg']},'The most negative reduction potential belongs to the metal most easily oxidized, the best electron donor.'],
['fuel cells,free energy and cell potential','For H₂ + ½O₂ → H₂O(l), ΔG° = −237.1 kJ and ΔH° = −285.8 kJ. The most a fuel cell can turn into work is ΔG°. What is this maximum efficiency, ΔG°/ΔH°, as a percentage?',{n:82.96,tol:.2},'237.1/285.8 = 0.830, or 83.0%, far above a heat engine at ordinary temperatures.'],
['temperature and rate,factors affecting rates','For a certain reaction, each 10 °C of warming triples the rate constant. Warming from 25 °C to 45 °C multiplies the rate by what factor?',{n:9},'Two 10-degree steps, each a factor of 3: 3<sup>2</sup> = 9.'],
['corrosion','An iron pipe is connected by a wire to a buried block of magnesium. Which metal is oxidized? Type its name.',{w:['magnesium','mg']},'Mg (E° = −2.37 V) is far more easily oxidized than Fe (−0.45 V), so it corrodes and the pipe is the cathode.'],
['arrhenius equation,activation energy','A plot of ln k against 1/T is a straight line with slope −1.20 × 10<sup>4</sup> K. What is the activation energy, in kJ/mol? (R = 8.314 J/(mol·K).)',{n:99.77,tol:.5},'ln k = ln A − E<sub>a</sub>/(RT), so the slope is −E<sub>a</sub>/R: E<sub>a</sub> = 1.20 × 10<sup>4</sup> × 8.314 = 9.98 × 10<sup>4</sup> J/mol.'],
['batteries,faraday\'s law','A zinc anode is oxidized, Zn → Zn²⁺ + 2e⁻, while a battery delivers 1.00 A·h of charge. How many grams of zinc (65.38 g/mol) are used? (F = 96 485 C/mol.)',{n:3600/(2*F)*65.38,tol:.005},'1.00 A·h = 3600 C = 0.0373 mol e⁻, which is 0.0187 mol Zn, or 1.22 g.']],
g:[
['rate constants,rate laws','Rate law from initial rates',()=>{const m=R(1,2),n=R(0,2),k=rd(R(10,99)/10*10**-R(1,3),2),a=R(10,30)/100,b=R(10,30)/100,r=(x,y)=>rd(k*x**m*y**n,3),r1=r(a,b),r2=r(2*a,b),r3=r(a,2*b),kk=r1/(a**m*b**n);
  return{q:`Initial rates for A + B → products: [A] = ${a.toFixed(2)} M, [B] = ${b.toFixed(2)} M, rate ${sf(r1)} M/s; [A] = ${(2*a).toFixed(2)} M, [B] = ${b.toFixed(2)} M, rate ${sf(r2)} M/s; [A] = ${a.toFixed(2)} M, [B] = ${(2*b).toFixed(2)} M, rate ${sf(r3)} M/s. What is the rate constant k, in units of M and s?${SM}`,a:K(kk,.02),
  ex:`Doubling [A] multiplies the rate by ${2**m}, so the order in A is ${m}; doubling [B] multiplies it by ${2**n}, so the order in B is ${n}. k = ${sf(r1)}/(${a.toFixed(2)}${m>1?'<sup>2</sup>':''}${n?` × ${b.toFixed(2)}${n>1?'<sup>2</sup>':''}`:''}) = ${sf(kk)}.`}}],
['half-life,exponential decay','Percent left after some half-lives',()=>{const h=R(2,30),k=R(1,6),t=h*k+R(0,1)*Math.round(h/2),p=100*.5**(t/h);
  return{q:`A drug is eliminated by first-order kinetics with a half-life of ${h} hours. What percentage of a dose is still in the body ${t} hours after it is taken?`,a:K(p,.01),
  ex:`${t}/${h} = ${sf(t/h,4)} half-lives: 100% × (½)<sup>${sf(t/h,4)}</sup> = ${sf(p)}%.`}}],
['integrated rate laws','First-order rate constant from two concentrations',()=>{const c0=R(50,100)/100,c=+(c0*R(10,80)/100).toFixed(3),t=R(2,30)*10,k=Math.log(c0/c)/t;
  return{q:`In a first-order reaction, [A] falls from ${c0.toFixed(2)} M to ${c} M in ${t} s. What is the rate constant, in s<sup>−1</sup>?${SM}`,a:K(k),ex:`k = ln([A]₀/[A])/t = ln(${c0.toFixed(2)}/${c})/${t} = ${sf(k)} s<sup>−1</sup>.`}}],
['integrated rate laws','Second-order rate constant from two concentrations',()=>{const c0=R(50,100)/100,c=+(c0*R(10,80)/100).toFixed(3),t=R(2,30)*10,k=(1/c-1/c0)/t;
  return{q:`In a reaction that is second order in A, [A] falls from ${c0.toFixed(2)} M to ${c} M in ${t} s. What is the rate constant, in M<sup>−1</sup> s<sup>−1</sup>?${SM}`,a:K(k),ex:`k = (1/[A] − 1/[A]₀)/t = (${sf(1/c,4)} − ${sf(1/c0,4)})/${t} = ${sf(k)} M<sup>−1</sup> s<sup>−1</sup>.`}}],
['arrhenius equation','Temperature for a target rate constant',()=>{const Ea=R(40,120),T1=R(290,310),f=pick([2,3,5,10]),T2=1/(1/T1-Rg*Math.log(f)/(Ea*1000));
  return{q:`A reaction has E<sub>a</sub> = ${Ea} kJ/mol. At what temperature, in K, is its rate constant ${f} times its value at ${T1} K? (R = 8.314 J/(mol·K).)`,a:K(T2,.002,4),
  ex:`1/T₂ = 1/T₁ − R ln ${f}/E<sub>a</sub> = 1/${T1} − 8.314 × ${sf(Math.log(f),4)}/${Ea*1000} = ${sf(1/T2,4)} K<sup>−1</sup>, so T₂ = ${sf(T2,4)} K.`}}],
['arrhenius equation,collision theory','Frequency factor',()=>{const Ea=R(40,120),T=R(290,350),k=small(1,5),A=k*Math.exp(Ea*1000/(Rg*T));
  return{q:`A first-order reaction has k = ${sf(k,2)} s<sup>−1</sup> at ${T} K and E<sub>a</sub> = ${Ea} kJ/mol. What is its frequency factor A, in s<sup>−1</sup>? (R = 8.314 J/(mol·K).)${SM}`,a:K(A,.03),
  ex:`k = Ae<sup>−E<sub>a</sub>/RT</sup>, so A = k e<sup>E<sub>a</sub>/RT</sup> = ${sf(k,2)} × e<sup>${sf(Ea*1000/(Rg*T),4)}</sup> = ${sf(A)} s<sup>−1</sup>.`}}],
['relative rates,reaction rates','Amount used from a rate of formation',()=>{const r=R(10,90)/1000,t=R(5,60);
  return{q:`In N₂ + 3H₂ → 2NH₃, ammonia forms at an average rate of ${r} M/s. By how much does [H₂] fall in ${t} s, in M?`,a:K(1.5*r*t),ex:`H₂ is used 3/2 as fast as NH₃ forms: ${sf(1.5*r,4)} M/s × ${t} s = ${sf(1.5*r*t)} M.`}}],
['nernst equation,concentration cells','pH from a hydrogen electrode',()=>{const p=R(100,1200)/100,E=+(0.0592*p).toFixed(3);
  return{q:`A cell joins a standard hydrogen electrode (cathode, 1 M H⁺) to a hydrogen electrode (anode, 1 atm H₂) dipped in a solution of unknown pH. At 25 °C the cell gives ${E.toFixed(3)} V. What is the pH? Use E = E° − (0.0592 V/n) log Q. Give 2 decimal places.`,a:{n:E/0.0592,tol:.02,show:(E/0.0592).toFixed(2)},
  ex:`E° = 0 and the reaction H₂ + 2H⁺(1 M) → 2H⁺(unknown) + H₂ has Q = [H⁺]<sup>2</sup>, n = 2: E = −0.0592 log[H⁺] = 0.0592 pH, so pH = ${E.toFixed(3)}/0.0592 = ${(E/0.0592).toFixed(2)}.`}}],
['free energy and cell potential','E°cell from K',()=>{const n=R(1,4),k=small(-12,-1),E=0.0592/n*lg(k);
  return{q:`At 25 °C, a redox reaction with n = ${n} has K = ${sf(k,2)}. What is E°<sub>cell</sub>, in V? Use E° = (0.0592 V/n) log K. Give 3 decimal places.`,a:V3(E),ex:`E° = (0.0592/${n}) log(${sf(k,2)}) = (0.0592/${n}) × ${sf(lg(k),4)} = ${E.toFixed(3)} V.`}}],
['nernst equation,cell potential','Cell potential from ion concentrations',()=>{const[a,c]=two(),n=lcm(a[3],c[3]),xa=n/a[3],xc=n/c[3],ca=small(1,3),cc=small(1,3),E0=c[4]-a[4],Q=ca**xa/cc**xc,E=E0-0.0592/n*lg(Q);
  return{q:`For the cell ${a[0]}(s) | ${a[2]}(${sf(ca,2)} M) || ${c[2]}(${sf(cc,2)} M) | ${c[0]}(s), E° = ${ev(+E0.toFixed(4))}. What is E<sub>cell</sub> at 25 °C, in V? Use E = E° − (0.0592 V/n) log Q. Give 3 decimal places.`,a:V3(E),
  ex:`The balanced reaction is ${xc>1?xc:''}${c[2]} + ${xa>1?xa:''}${a[0]} → ${xc>1?xc:''}${c[0]} + ${xa>1?xa:''}${a[2]}, with n = ${n} and Q = [${a[2]}]${xa>1?'<sup>'+xa+'</sup>':''}/[${c[2]}]${xc>1?'<sup>'+xc+'</sup>':''} = ${sf(Q)}. E = ${E0.toFixed(4)} − (0.0592/${n}) log(${sf(Q)}) = ${E.toFixed(3)} V.`}}],
['nernst equation,free energy and cell potential','ΔG from a measured cell potential',()=>{const n=R(1,4),E=R(10,150)/100,G=-n*F*E/1000;
  return{q:`A cell with n = ${n} is measured at E<sub>cell</sub> = ${E.toFixed(2)} V under nonstandard conditions. What is ΔG for the cell reaction under these conditions, in kJ/mol? (F = 96 485 C/mol.)`,a:K(G,.005,4),ex:`The same relation holds away from standard conditions: ΔG = −nFE = −${n} × 96 485 × ${E.toFixed(2)} J = ${sf(G,4)} kJ/mol.`}}],
['faraday\'s law,electrolysis','Two electrolytic cells in series',()=>{const[a,b]=(()=>{let a=pick(EL),b=pick(EL);while(a===b)b=pick(EL);return[a,b]})(),g=R(10,100)/10,out=g/a[3]*a[2]/b[2]*b[3];
  return{q:`Two electrolytic cells are connected in series, so the same charge passes through both. One deposits ${g.toFixed(1)} g of ${a[0]} (${a[3]} g/mol) from ${a[1]}. How many grams of ${b[0]} (${b[3]} g/mol) does the other deposit from ${b[1]}?`,a:K(out),
  ex:`${g}/${a[3]} × ${a[2]} = ${sf(g/a[3]*a[2],4)} mol e⁻ passed. That deposits ${sf(g/a[3]*a[2],4)}/${b[2]} = ${sf(g/a[3]*a[2]/b[2],4)} mol ${b[0]}, or ${sf(out)} g.`}}],
['electrolysis,faraday\'s law','Chlorine from brine',()=>{const I=R(10,200)/10,h=R(1,24),g=I*h*3600/(2*F)*70.90;
  return{q:`Electrolysis of brine makes chlorine at the anode: 2Cl⁻ → Cl₂ + 2e⁻. How many grams of Cl₂ (70.90 g/mol) does a current of ${I.toFixed(1)} A make in ${h} hour${h>1?'s':''}? (F = 96 485 C/mol.)`,a:K(g),
  ex:`${I} A × ${h*3600} s = ${sf(I*h*3600,4)} C = ${sf(I*h*3600/F,4)} mol e⁻ → ${sf(I*h*3600/F/2,4)} mol Cl₂ = ${sf(g)} g.`}}]]};

course('kin',{fresh:1,chs:{12:'Kinetics',17:'Electrochemistry'},secs:SECS,fin:FIN});}
