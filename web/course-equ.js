// Energy and equilibrium, by the sections of OpenStax Chemistry 2e, chapters 5 (thermochemistry),
// 13 (fundamental equilibrium concepts) and 16 (thermodynamics).
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Generated problems show every value they use, so the key is computed from the numbers on the screen.
{const SECS=[];
const MN=x=>String(x).replace(/-/g,'−');
// x to d significant figures, with powers of ten for very small or large numbers
const sf=(x,d=3)=>{if(!x)return'0';const a=Math.abs(x);if(a<1e-3||a>=1e5){let e=Math.floor(Math.log10(a)),m=+(x/10**e).toFixed(d-1);if(Math.abs(m)>=10){m/=10;e++}return MN(m.toFixed(d-1))+' × 10<sup>'+MN(e)+'</sup>'}return MN(+x.toPrecision(d))};
const rd=(x,d=3)=>+(+x).toPrecision(d);
const K=(x,p=.01,d=3)=>({n:x,tol:Math.abs(x)*p,show:sf(x,d)});
const A=(x,t,dp=1)=>({n:x,tol:t,show:MN(x.toFixed(dp))});
const SM=' Powers of ten can be typed like 2.5e-4.';
const pick=a=>a[R(0,a.length-1)];
const RX=s=>s.map(([c,f])=>(c===1?'':c)+f).join(' + ');
const FWD={w:['forward','forwards','right','to the right','toward products','towards products','products']},
      REV={w:['reverse','backward','backwards','left','to the left','toward reactants','towards reactants','reactants']};
const Rg=8.314,Ra=0.08206;
// gas-phase equilibria: reactants, products, change in moles of gas
const EQS=[
 {r:[[1,'H₂'],[1,'I₂']],p:[[2,'HI']]},
 {r:[[1,'N₂'],[3,'H₂']],p:[[2,'NH₃']]},
 {r:[[2,'SO₂'],[1,'O₂']],p:[[2,'SO₃']]},
 {r:[[1,'PCl₅']],p:[[1,'PCl₃'],[1,'Cl₂']]},
 {r:[[2,'NO₂']],p:[[1,'N₂O₄']]},
 {r:[[1,'CO'],[1,'Cl₂']],p:[[1,'COCl₂']]}];
const eqs=e=>RX(e.r)+' ⇌ '+RX(e.p);
const dn=e=>e.p.reduce((a,[n])=>a+n,0)-e.r.reduce((a,[n])=>a+n,0);
const Qof=(e,cr,cp)=>e.p.reduce((a,[n],i)=>a*cp[i]**n,1)/e.r.reduce((a,[n],i)=>a*cr[i]**n,1);
const kexp=e=>{const t=s=>s.map(([n,f])=>`[${f}]${n>1?'<sup>'+n+'</sup>':''}`).join('');return`${t(e.p)}/(${t(e.r)})`};
const conc=()=>R(10,90)/100;
const listc=(e,cr,cp)=>[...e.r.map(([,f],i)=>`[${f}] = ${cr[i].toFixed(2)} M`),...e.p.map(([,f],i)=>`[${f}] = ${cp[i].toFixed(2)} M`)].join(', ');
// specific heats, J/(g·°C)
const MET=[['iron',0.449],['copper',0.385],['aluminum',0.897],['lead',0.129],['silver',0.235],['gold',0.129]];
// reactions with standard enthalpies (kJ/mol), entropies (J/(mol·K)) and free energies (kJ/mol) of formation,
// as in OpenStax Chemistry 2e Appendix G
const TD={'CH₄(g)':[-74.6,186.3,-50.5],'O₂(g)':[0,205.2,0],'CO₂(g)':[-393.5,213.8,-394.4],'H₂O(l)':[-285.8,70.0,-237.1],'H₂O(g)':[-241.8,188.8,-228.6],
 'N₂(g)':[0,191.6,0],'H₂(g)':[0,130.7,0],'NH₃(g)':[-45.9,192.8,-16.4],'NO(g)':[90.3,210.8,86.6],'C₃H₈(g)':[-103.8,270.3,-23.4],
 'C₂H₅OH(l)':[-277.6,160.7,-174.8],'CaCO₃(s)':[-1206.9,92.9,-1128.8],'CaO(s)':[-634.9,38.1,-603.3],'CO(g)':[-110.5,197.7,-137.2],
 'Fe₂O₃(s)':[-824.2,87.4,-742.2],'Fe(s)':[0,27.3,0],'NO₂(g)':[33.2,240.1,51.3],'N₂O₄(g)':[9.2,304.3,97.8]};
const RXS=[
 [[[1,'CH₄(g)'],[2,'O₂(g)']],[[1,'CO₂(g)'],[2,'H₂O(l)']]],
 [[[1,'C₃H₈(g)'],[5,'O₂(g)']],[[3,'CO₂(g)'],[4,'H₂O(l)']]],
 [[[1,'C₂H₅OH(l)'],[3,'O₂(g)']],[[2,'CO₂(g)'],[3,'H₂O(l)']]],
 [[[4,'NH₃(g)'],[5,'O₂(g)']],[[4,'NO(g)'],[6,'H₂O(g)']]],
 [[[1,'Fe₂O₃(s)'],[3,'CO(g)']],[[2,'Fe(s)'],[3,'CO₂(g)']]],
 [[[1,'CaCO₃(s)']],[[1,'CaO(s)'],[1,'CO₂(g)']]],
 [[[1,'N₂(g)'],[3,'H₂(g)']],[[2,'NH₃(g)']]],
 [[[2,'NO₂(g)']],[[1,'N₂O₄(g)']]]];
const rxs=x=>RX(x[0])+' → '+RX(x[1]);
const sumP=(x,j)=>x[1].reduce((a,[n,f])=>a+n*TD[f][j],0)-x[0].reduce((a,[n,f])=>a+n*TD[f][j],0);
const tdlist=(x,j,u)=>[...new Set([...x[0],...x[1]].map(([,f])=>f))].map(f=>`${f} ${MN(TD[f][j].toFixed(1))}`).join(', ')+' '+u;
const sumex=(x,j)=>`Σn(products) − Σn(reactants) = [${x[1].map(([n,f])=>`${n}(${MN(TD[f][j].toFixed(1))})`).join(' + ')}] − [${x[0].map(([n,f])=>`${n}(${MN(TD[f][j].toFixed(1))})`).join(' + ')}]`;
// fuels: name, molar mass g/mol, enthalpy of combustion kJ/mol
const FUEL=[['methane, CH₄',16.04,-890.4],['propane, C₃H₈',44.10,-2219.2],['ethanol, C₂H₅OH',46.07,-1366.8],['octane, C₈H₁₈',114.23,-5471]];
// phase changes: substance, kind, kJ/mol, K
const PHS=[['water','vaporization',40.7,373.2],['ethanol','vaporization',38.6,351.4],['benzene','vaporization',30.7,353.3],['water','fusion',6.01,273.2],['ammonia','vaporization',23.3,239.8]];

// ---- Chapter 5: Thermochemistry ----
SECS.push(
{id:'5.1',t:'Energy basics',
q:[
['endothermic and exothermic','A reaction takes in heat from its surroundings, so the beaker feels cold. Is the reaction endothermic or exothermic?',{w:['endothermic']},'Heat flows into the system, so q > 0 for the reaction: endothermic.'],
['heat capacity,specific heat','The specific heat of water is 4.184 J/(g·°C). What is the heat capacity of 250. g of water, in J/°C?',{n:1046,tol:1},'Heat capacity C = mc = 250 g × 4.184 J/(g·°C) = 1046 J/°C.'],
['endothermic and exothermic,heat and temperature','A system gives off 500 J of heat to its surroundings. What is q for the system, in J, with its sign?',{n:-500},'Heat leaving the system is negative by convention: q = −500 J.']],
g:[
['specific heat,heat and temperature','Heat from specific heat',()=>{const[m0,c]=pick([['water',4.184],...MET]),m=R(20,500),T1=R(15,30),T2=T1+R(5,60),q=m*c*(T2-T1);
  return{q:`How much heat, in J, raises ${m} g of ${m0} (specific heat ${c} J/(g·°C)) from ${T1} °C to ${T2} °C?`,a:K(q),ex:`q = mcΔT = ${m} × ${c} × ${T2-T1} = ${sf(q,4)} J.`}}],
['heat and temperature,specific heat','Final temperature after heating',()=>{const[m0,c]=pick(MET),m=R(20,200),T1=R(15,30),q=Math.round(m*c*R(10,80)/10)*10,T2=T1+q/(m*c);
  return{q:`${q} J of heat is added to ${m} g of ${m0} (specific heat ${c} J/(g·°C)) at ${T1} °C. What is its final temperature, in °C?`,a:A(T2,.2),ex:`ΔT = q/(mc) = ${q}/(${m} × ${c}) = ${sf(T2-T1,4)} °C, so T = ${T1} + ${sf(T2-T1,4)} = ${sf(T2,4)} °C.`}}],
['specific heat','Specific heat from data',()=>{const[m0,c]=pick(MET),m=R(20,200),dT=R(5,40),q=Math.round(m*c*dT);
  return{q:`It takes ${q} J to warm ${m} g of a metal by ${dT} °C. What is its specific heat, in J/(g·°C)?`,a:K(q/(m*dT)),ex:`c = q/(mΔT) = ${q}/(${m} × ${dT}) = ${sf(q/(m*dT))} J/(g·°C)${Math.abs(q/(m*dT)-c)<.01?`, close to ${m0}`:''}.`}}],
['energy units','Food Calories to joules',()=>{const C=R(10,90)*10;
  return{q:`A snack contains ${C} Calories (food Calories, kcal). How many kilojoules is that? (1 cal = 4.184 J.)`,a:K(C*4.184),ex:`${C} kcal × 4.184 kJ/kcal = ${sf(C*4.184,4)} kJ.`}}]]},

{id:'5.2',t:'Calorimetry',
q:[
['calorimetry,endothermic and exothermic','A reaction runs in a coffee-cup calorimeter and the water gets warmer. Is q for the reaction positive or negative?',{w:['negative']},'The heat the water gains came from the reaction: q<sub>reaction</sub> = −q<sub>water</sub> < 0.']],
g:[
['calorimetry,heat and temperature','Final temperature of mixed water',()=>{const m1=R(5,30)*10,m2=R(5,30)*10,T1=R(10,30),T2=R(50,90),Tf=(m1*T1+m2*T2)/(m1+m2);
  return{q:`${m1} g of water at ${T1} °C is mixed with ${m2} g of water at ${T2} °C in an insulated cup. What is the final temperature, in °C?`,a:A(Tf,.2),
  ex:`Heat lost = heat gained: ${m2}(${T2} − T) = ${m1}(T − ${T1}), so T = (${m1}·${T1} + ${m2}·${T2})/${m1+m2} = ${sf(Tf,4)} °C.`}}],
['calorimetry,specific heat','Hot metal in water',()=>{const[m0,c]=pick(MET),mm=R(20,100),Tm=R(80,100),mw=R(50,200),Tw=R(18,25),Tf=(mm*c*Tm+mw*4.184*Tw)/(mm*c+mw*4.184);
  return{q:`A ${mm} g piece of ${m0} (specific heat ${c} J/(g·°C)) at ${Tm} °C is dropped into ${mw} g of water (4.184 J/(g·°C)) at ${Tw} °C. Assuming no heat is lost, what is the final temperature, in °C?`,a:A(Tf,.2),
  ex:`${mm}(${c})(${Tm} − T) = ${mw}(4.184)(T − ${Tw}), so T = (${mm}·${c}·${Tm} + ${mw}·4.184·${Tw})/(${mm}·${c} + ${mw}·4.184) = ${sf(Tf,4)} °C.`}}],
['specific heat,calorimetry','Specific heat by calorimetry',()=>{const[,c]=pick(MET),mm=R(50,150),Tm=R(90,100),mw=R(50,100),Tw=R(18,24);let Tf=(mm*c*Tm+mw*4.184*Tw)/(mm*c+mw*4.184);Tf=+Tf.toFixed(1);const cc=mw*4.184*(Tf-Tw)/(mm*(Tm-Tf));
  return{q:`A ${mm} g metal sample at ${Tm} °C is placed in ${mw} g of water at ${Tw} °C, and both end at ${Tf} °C. What is the metal's specific heat, in J/(g·°C)?`,a:K(cc,.02),
  ex:`The water gains ${mw} × 4.184 × ${sf(Tf-Tw,3)} = ${sf(mw*4.184*(Tf-Tw),4)} J, which the metal lost over ${sf(Tm-Tf,3)} °C: c = ${sf(mw*4.184*(Tf-Tw),4)}/(${mm} × ${sf(Tm-Tf,3)}) = ${sf(cc)} J/(g·°C).`}}],
['calorimetry,enthalpy','Enthalpy of reaction in a coffee cup',()=>{if(R(0,1)){const V=R(5,10)*10,c=pick([0.50,1.00,1.50]),n=c*V/1000,dT=+(56200*n/(2*V*4.184)).toFixed(1),H=-(2*V*4.184*dT)/n/1000;
  return{q:`${V}.0 mL of ${c.toFixed(2)} M HCl and ${V}.0 mL of ${c.toFixed(2)} M NaOH are mixed in a coffee-cup calorimeter, and the temperature rises by ${dT} °C. Taking the solution as ${2*V}.0 g with specific heat 4.184 J/(g·°C), find ΔH per mole of water formed, in kJ/mol.`,a:K(H,.02),
  ex:`q<sub>solution</sub> = ${2*V} × 4.184 × ${dT} = ${sf(2*V*4.184*dT,4)} J. Water formed: ${c} × ${V/1000} = ${sf(n)} mol. ΔH = −${sf(2*V*4.184*dT,4)} J/${sf(n)} mol = ${sf(H)} kJ/mol.`}}
  const g=R(2,8),mw=R(5,10)*10,n=g/80.04,dT=+(25700*n/((mw+g)*4.184)).toFixed(1),H=(mw+g)*4.184*dT/n/1000;
  return{q:`Dissolving ${g}.00 g of NH₄NO₃ (80.04 g/mol) in ${mw}.0 g of water in a coffee-cup calorimeter lowers the temperature by ${dT} °C. Taking the solution as ${mw+g}.0 g with specific heat 4.184 J/(g·°C), find ΔH of solution, in kJ/mol.`,a:K(H,.02),
  ex:`The solution lost ${mw+g} × 4.184 × ${dT} = ${sf((mw+g)*4.184*dT,4)} J, which the dissolving absorbed. n = ${g}/80.04 = ${sf(n)} mol, so ΔH = +${sf((mw+g)*4.184*dT,4)} J/${sf(n)} mol = ${sf(H)} kJ/mol.`}}],
['calorimetry,heat capacity','Bomb calorimeter',()=>{const C=R(80,120)/10,m=R(50,150)/100,dT=R(20,60)/10,q=C*dT/m;
  return{q:`Burning ${m.toFixed(2)} g of a fuel in a bomb calorimeter of heat capacity ${C.toFixed(1)} kJ/°C raises its temperature by ${dT.toFixed(1)} °C. How much heat does the fuel release per gram, in kJ/g?`,a:K(q),ex:`q = CΔT = ${C} × ${dT} = ${sf(C*dT,4)} kJ, and ${sf(C*dT,4)}/${m} = ${sf(q)} kJ/g.`}}]]},

{id:'5.3',t:'Enthalpy',
q:[
['hess\'s law,enthalpy','For 2H₂(g) + O₂(g) → 2H₂O(l), ΔH = −571.6 kJ. What is ΔH for H₂O(l) → H₂(g) + ½O₂(g), in kJ?',{n:285.8,tol:.1},'Reversing changes the sign, and halving the equation halves ΔH: +571.6/2 = +285.8 kJ.'],
['enthalpy of formation','What is the standard enthalpy of formation of O₂(g), in kJ/mol?',{n:0},'An element in its standard state is formed from itself, so ΔH°<sub>f</sub> = 0.'],
['enthalpy','Which state function has a change equal to the heat absorbed at constant pressure? Give one word.',{w:['enthalpy']},'ΔH = q<sub>p</sub>.']],
g:[
['enthalpy of formation,enthalpy','Enthalpy from formation enthalpies',()=>{const x=pick(RXS),H=sumP(x,0);
  return{q:`Find ΔH° for ${rxs(x)}, in kJ, from these standard enthalpies of formation: ${tdlist(x,0,'kJ/mol')}.`,a:A(H,.5),ex:`ΔH° = ${sumex(x,0)} = ${MN(H.toFixed(1))} kJ.`}}],
['hess\'s law','Hess\'s law',()=>{const T=pick([
  {g:['C(s) + O₂(g) → CO₂(g)',-393.5,'CO(g) + ½O₂(g) → CO₂(g)',-283.0],v:[['C(s) + ½O₂(g) → CO(g)',-110.5,'(1) − (2)'],['2C(s) + O₂(g) → 2CO(g)',-221.0,'2 × [(1) − (2)]'],['CO(g) → C(s) + ½O₂(g)',110.5,'(2) − (1)']]},
  {g:['S(s) + O₂(g) → SO₂(g)',-296.8,'2SO₂(g) + O₂(g) → 2SO₃(g)',-197.8],v:[['S(s) + <sup>3</sup>/<sub>2</sub>O₂(g) → SO₃(g)',-395.7,'(1) + ½(2)'],['2S(s) + 3O₂(g) → 2SO₃(g)',-791.4,'2(1) + (2)'],['SO₃(g) → S(s) + <sup>3</sup>/<sub>2</sub>O₂(g)',395.7,'−(1) − ½(2)']]},
  {g:['N₂(g) + O₂(g) → 2NO(g)',180.5,'2NO(g) + O₂(g) → 2NO₂(g)',-114.1],v:[['N₂(g) + 2O₂(g) → 2NO₂(g)',66.4,'(1) + (2)'],['½N₂(g) + O₂(g) → NO₂(g)',33.2,'½[(1) + (2)]'],['2NO₂(g) → N₂(g) + 2O₂(g)',-66.4,'−(1) − (2)']]}]),v=pick(T.v);
  return{q:`Given (1) ${T.g[0]}, ΔH = ${MN(T.g[1])} kJ and (2) ${T.g[2]}, ΔH = ${MN(T.g[3])} kJ, find ΔH for ${v[0]}, in kJ.`,a:A(v[1],.2),ex:`The target is ${v[2]}, so ΔH = ${MN(v[1].toFixed(1))} kJ.`}}],
['enthalpy,stoichiometry','Heat from a mass of fuel',()=>{const[f,M,H]=pick(FUEL),m=R(5,100),q=m/M*-H;
  return{q:`The enthalpy of combustion of ${f} is ${MN(H)} kJ/mol (molar mass ${M} g/mol). How much heat is released by burning ${m} g, in kJ? Give a positive number.`,a:K(q),ex:`${m}/${M} = ${sf(m/M,4)} mol, and ${sf(m/M,4)} × ${-H} = ${sf(q,4)} kJ.`}}]]});

// ---- Chapter 13: Fundamental equilibrium concepts ----
SECS.push(
{id:'13.1',t:'Chemical equilibria',
q:[
['chemical equilibrium,equilibrium','At chemical equilibrium, what is the rate of the forward reaction divided by the rate of the reverse reaction? Give a number.',{n:1},'Equilibrium is dynamic: both reactions go on at equal rates, so the amounts stay constant. The amounts themselves need not be equal.','equ-70ee8i'],
['chemical equilibrium','At equilibrium, are the forward and reverse reactions still taking place? Answer yes or no.',{w:['yes']},'Nothing stops: each reaction undoes the other at the same rate.'],
['chemical equilibrium,stoichiometry','N₂ + 3H₂ ⇌ 2NH₃ starts with 1.00 M N₂, 3.00 M H₂ and no NH₃. At equilibrium [NH₃] = 0.40 M. What is [H₂] at equilibrium, in M?',{n:2.4,tol:.005},'Forming 0.40 M NH₃ uses 3/2 × 0.40 = 0.60 M H₂: 3.00 − 0.60 = 2.40 M.']],
g:[
['chemical equilibrium','Equal rates at equilibrium',()=>{const kf=R(2,40)/100,kr=R(2,40)/100,a=R(10,90)/100;
  return{q:`For A ⇌ B, both directions are first order, with forward rate constant ${kf.toFixed(2)} s<sup>−1</sup> and reverse rate constant ${kr.toFixed(2)} s<sup>−1</sup>. At equilibrium [A] = ${a.toFixed(2)} M. What is [B], in M?`,a:K(a*kf/kr),
  ex:`At equilibrium k<sub>f</sub>[A] = k<sub>r</sub>[B], so [B] = ${kf} × ${a}/${kr} = ${sf(a*kf/kr)} M.`}}],
['chemical equilibrium,stoichiometry','Concentration from a reaction table',()=>{const c=R(5,20)/100,y=R(2,2*c*100-2)/100;
  return{q:`N₂O₄ ⇌ 2NO₂ starts with ${c.toFixed(2)} M N₂O₄ and no NO₂. At equilibrium [NO₂] = ${y.toFixed(2)} M. What is [N₂O₄] at equilibrium, in M?`,a:{n:c-y/2,tol:.0005,show:sf(c-y/2)},ex:`Each NO₂ comes from half an N₂O₄, so ${y.toFixed(2)}/2 = ${sf(y/2)} M N₂O₄ reacted: ${c.toFixed(2)} − ${sf(y/2)} = ${sf(c-y/2)} M.`}}]]},

{id:'13.2',t:'Equilibrium constants',
q:[
['manipulating k,equilibrium constants','For a reaction, K<sub>c</sub> = 4.0 × 10<sup>3</sup>. What is K<sub>c</sub> for the reverse reaction?'+SM,K(2.5e-4),'Reversing a reaction inverts K: 1/(4.0 × 10<sup>3</sup>) = 2.5 × 10<sup>−4</sup>.'],
['manipulating k,equilibrium constants','For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), K<sub>c</sub> = 400 at some temperature. What is K<sub>c</sub> for SO₂(g) + ½O₂(g) ⇌ SO₃(g) at that temperature?',{n:20},'Halving every coefficient takes the square root of K: √400 = 20.'],
['heterogeneous equilibria,equilibrium constants','For CaCO₃(s) ⇌ CaO(s) + CO₂(g), [CO₂] = 0.012 M at equilibrium at some temperature. What is K<sub>c</sub>?',{n:.012,tol:1e-4},'Pure solids are left out of K, so K<sub>c</sub> = [CO₂] = 0.012.']],
g:[
['equilibrium constants','K from equilibrium concentrations',()=>{const e=pick(EQS),cr=e.r.map(conc),cp=e.p.map(conc),k=Qof(e,cr,cp);
  return{q:`For ${eqs(e)} (all gases), the equilibrium concentrations are ${listc(e,cr,cp)}. What is K<sub>c</sub>? Give 3 significant figures.${SM}`,a:K(k),ex:`K<sub>c</sub> = ${kexp(e)} = ${sf(k)}.`}}],
['reaction quotient,equilibrium constants','Reaction quotient and direction',()=>{const e=pick(EQS),cr=e.r.map(conc),cp=e.p.map(conc),Q=Qof(e,cr,cp),up=R(0,1),k=rd(Q*(up?R(3,20):1/R(3,20)),2);
  return{q:`For ${eqs(e)} (all gases), K<sub>c</sub> = ${sf(k,2)}. A mixture has ${listc(e,cr,cp)}. Does the reaction proceed forward or in reverse to reach equilibrium? Answer forward or reverse.`,a:up?FWD:REV,
  ex:`Q = ${kexp(e)} = ${sf(Q)}, which is ${up?'less':'greater'} than K, so the reaction runs ${up?'forward, making products':'in reverse, making reactants'}.`}}],
['kp and kc,equilibrium constants','Kp from Kc',()=>{let e=pick(EQS);while(!dn(e))e=pick(EQS);const kc=rd(R(10,99)/10*10**R(-2,3),2),T=R(40,90)*10,kp=kc*(Ra*T)**dn(e);
  return{q:`For ${eqs(e)} (all gases), K<sub>c</sub> = ${sf(kc,2)} at ${T} K. What is K<sub>p</sub> (pressures in atm)? Use R = 0.08206 L·atm/(mol·K).${SM}`,a:K(kp),
  ex:`Δn = ${MN(dn(e))} mol of gas, so K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> = ${sf(kc,2)} × (0.08206 × ${T})<sup>${MN(dn(e))}</sup> = ${sf(kp)}.`}}]]},

{id:'13.3',t:'Shifting equilibria: Le Châtelier\'s principle',
q:[
['Le Chatelier,equilibrium','For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), the mixture is compressed to raise the pressure. Which way does the equilibrium shift? Answer forward or reverse.',FWD,'Four moles of gas become two, so shifting forward lowers the pressure, opposing the change.','equ-1obnxy4'],
['catalysis,equilibrium','A catalyst is added to a system at equilibrium with K = 4.0, at constant temperature. What is K afterwards?',{n:4},'A catalyst speeds both directions equally. Equilibrium is reached sooner, but K and the equilibrium amounts do not change.','equ-1whchlg'],
['Le Chatelier,equilibrium constants','N₂(g) + 3H₂(g) ⇌ 2NH₃(g) is exothermic. Does raising the temperature make K larger or smaller?',{w:['smaller','decrease','decreases','lower','it decreases']},'Treat heat as a product of an exothermic reaction: adding it shifts the equilibrium back, and K falls. Only temperature changes K.'],
['Le Chatelier','For H₂(g) + I₂(g) ⇌ 2HI(g), the volume is halved at constant temperature. Which way does the equilibrium shift? Answer forward, reverse or neither.',{w:['neither','none','no shift','no change','it does not shift']},'Both sides have two moles of gas, so a pressure change favors neither.']],
g:[
['Le Chatelier','Shift after adding or removing a substance',()=>{const e=pick(EQS),side=R(0,1),sp=pick(side?e.p:e.r)[1],add=R(0,1),fw=add?!side:!!side;
  return{q:`${eqs(e)} (all gases) is at equilibrium. Some ${sp} is ${add?'added':'removed'} at constant volume and temperature. Which way does the equilibrium shift? Answer forward or reverse.`,a:fw?FWD:REV,
  ex:`${sp} is a ${side?'product':'reactant'}. ${add?'Adding':'Removing'} it shifts the equilibrium to ${add?'use it up':'replace it'}, which is the ${fw?'forward':'reverse'} direction.`}}],
['reaction quotient,Le Chatelier','Q after a disturbance',()=>{const e=pick(EQS.filter(e=>dn(e))),cr=e.r.map(conc),cp=e.p.map(conc),k=Qof(e,cr,cp),f=pick([2,0.5]),q2=k*f**dn(e);
  return{q:`${eqs(e)} (all gases) is at equilibrium with ${listc(e,cr,cp)}. The volume is suddenly ${f===2?'halved':'doubled'}. Just after the change, what is Q<sub>c</sub>?${SM}`,a:K(q2),
  ex:`Every concentration is multiplied by ${f}, so Q = ${kexp(e)} = ${sf(q2)} (K × ${f}<sup>${MN(dn(e))}</sup>; K was ${sf(k)}). The system then shifts ${q2<k?'forward':'in reverse'}.`}}]]},

{id:'13.4',t:'Equilibrium calculations',
q:[
['equilibrium calculations,ice tables','For A ⇌ B, K<sub>c</sub> = 4.0. Starting with 1.00 M A and no B, what is [B] at equilibrium, in M?',{n:.8,tol:.002},'x/(1.00 − x) = 4.0 gives x = 4.0 − 4.0x, so x = 0.80 M.']],
g:[
['ice tables,equilibrium calculations','Equilibrium with a perfect square',()=>{const k=R(20,80),c=R(2,10)*5/100,s=Math.sqrt(k),x=s*c/(2+s);
  return{q:`For H₂(g) + I₂(g) ⇌ 2HI(g), K<sub>c</sub> = ${k}. A flask starts with ${c.toFixed(3)} M H₂, ${c.toFixed(3)} M I₂ and no HI. What is [HI] at equilibrium, in M?`,a:K(2*x),
  ex:`(2x)<sup>2</sup>/(${c} − x)<sup>2</sup> = ${k}. Take square roots: 2x/(${c} − x) = ${sf(s,4)}, so x = ${sf(x,4)} and [HI] = 2x = ${sf(2*x)} M.`}}],
['ice tables,equilibrium calculations','Small equilibrium constant',()=>{const k=rd(R(10,99)/10*10**-R(6,9),2),c=R(10,100)/100,x=(-k+Math.sqrt(k*k+4*k*c))/2;
  return{q:`For XY(g) ⇌ X(g) + Y(g), K<sub>c</sub> = ${sf(k,2)}. A flask starts with ${c.toFixed(2)} M XY. What is [X] at equilibrium, in M?${SM}`,a:K(x,.02),
  ex:`x<sup>2</sup>/(${c} − x) = ${sf(k,2)}. K is tiny, so ${c} − x ≈ ${c}: x ≈ √(${sf(k,2)} × ${c}) = ${sf(x)} M, which is far less than 5% of ${c}, so the approximation holds.`}}],
['equilibrium calculations,equilibrium constants','Missing equilibrium concentration',()=>{const k=R(5,50)*10,a=R(5,50)/100,b=R(5,50)/100,c=Math.sqrt(k*a*a*b);
  return{q:`For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), K<sub>c</sub> = ${k}. At equilibrium [SO₂] = ${a.toFixed(2)} M and [O₂] = ${b.toFixed(2)} M. What is [SO₃], in M?`,a:K(c),
  ex:`[SO₃]<sup>2</sup> = K[SO₂]<sup>2</sup>[O₂] = ${k} × ${a}<sup>2</sup> × ${b}, so [SO₃] = ${sf(c)} M.`}}],
['ice tables,equilibrium calculations','Solving a quadratic',()=>{const k=R(15,60)/10,c1=R(10,50)/100,c2=R(10,50)/100,a=k-1,b=-k*(c1+c2),cc=k*c1*c2,r=[(-b-Math.sqrt(b*b-4*a*cc))/(2*a),(-b+Math.sqrt(b*b-4*a*cc))/(2*a)],x=r.find(v=>v>0&&v<Math.min(c1,c2));
  return{q:`For CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g), K<sub>c</sub> = ${k.toFixed(1)}. A flask starts with ${c1.toFixed(2)} M CO, ${c2.toFixed(2)} M H₂O and no products. What is [CO₂] at equilibrium, in M?`,a:K(x),
  ex:`x<sup>2</sup>/((${c1} − x)(${c2} − x)) = ${k}, which is ${sf(a,2)}x<sup>2</sup> ${MN(sf(b,4)).replace('−','− ')}x + ${sf(cc,4)} = 0. The root between 0 and ${Math.min(c1,c2)} is x = ${sf(x)} M.`.replace('+ −','− ')}}]]});

// ---- Chapter 16: Thermodynamics ----
SECS.push(
{id:'16.1',t:'Spontaneity',
q:[
['spontaneity','Iron rusts spontaneously, but slowly. Must a spontaneous process be fast? Answer yes or no.',{w:['no']},'Spontaneity says whether a process goes on its own, not how fast. Speed is kinetics.'],
['spontaneity','A process is spontaneous in one direction. Is its reverse spontaneous under the same conditions? Answer yes or no.',{w:['no']},'If one direction goes by itself, the reverse needs a continual input of energy.'],
['spontaneity,heat and temperature','Two identical copper blocks, at 80 °C and 20 °C, are pressed together and insulated. What temperature do they both reach, in °C?',{n:50,tol:.1},'Heat spreads spontaneously from hot to cold until the energy is evenly dispersed: equal masses and specific heats meet halfway.']],
g:[
['microstates,spontaneity','Chance of all molecules on one side',()=>{const N=R(3,12);
  return{q:`${N} gas molecules move at random in a box. What is the probability that at a given moment all ${N} are in the left half? Give a fraction or a decimal.`,a:{n:.5**N,tol:.5**N*.01,show:`1/${2**N}`},
  ex:`Each molecule is in the left half with probability ½, independently: (½)<sup>${N}</sup> = 1/${2**N}. With a mole of molecules this is never seen, which is why gases spread out.`}}],
['microstates','Arrangements of particles in two boxes',()=>{const N=2*R(2,6),C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
  return{q:`${N} distinguishable particles are placed in two boxes. In how many ways can they be arranged with exactly ${N/2} in each box?`,a:C(N,N/2),
  ex:`Choose which ${N/2} go in the first box: C(${N}, ${N/2}) = ${C(N,N/2)}, the most of any split (all in one box is 1 way). The even split is the most probable distribution.`}}]]},

{id:'16.2',t:'Entropy',
q:[
['entropy,phase changes','When water vapor condenses to liquid, does the entropy of the water increase or decrease?',{w:['decrease','decreases','it decreases']},'Liquid molecules have fewer positions and motions open to them than gas molecules: fewer microstates.'],
['entropy','For 2H₂(g) + O₂(g) → 2H₂O(l), is ΔS positive or negative?',{w:['negative']},'Three moles of gas become liquid. Entropy falls.'],
['entropy','At 25 °C, which has the higher molar entropy: Br₂(l) or Br₂(g)? Answer liquid or gas.',{w:['gas','br2 g','br2(g)','gaseous','the gas']},'A gas has far more accessible microstates than its liquid.']],
g:[
['phase changes,entropy','Entropy of a phase change',()=>{const[s,kind,H,T]=pick(PHS),rev=R(0,1),dS=(rev?-1:1)*H*1000/T,w=kind==='fusion'?(rev?'freezing':'melting'):(rev?'condensation':'vaporization');
  return{q:`The enthalpy of ${kind} of ${s} is ${H} kJ/mol at ${T} K. What is ΔS for the ${w} of 1 mol of ${s} at that temperature, in J/K, with its sign?`,a:K(dS),
  ex:`At the transition temperature the change is reversible, so ΔS = q<sub>rev</sub>/T = ${rev?'−':''}${H*1000} J/${T} K = ${sf(dS)} J/K.`}}],
['microstates,entropy','Entropy from microstates',()=>{const m=R(10,40),dS=1.381e-23*m*Math.LN10;
  return{q:`A process multiplies the number of microstates of a system by 10<sup>${m}</sup>. Using S = k ln W with k = 1.381 × 10<sup>−23</sup> J/K, what is ΔS, in J/K?${SM}`,a:K(dS),
  ex:`ΔS = k ln(W<sub>f</sub>/W<sub>i</sub>) = 1.381 × 10<sup>−23</sup> × ${m} ln 10 = ${sf(dS)} J/K.`}}]]},

{id:'16.3',t:'The second and third laws of thermodynamics',
q:[
['third law,entropy','What is the entropy of a perfect crystal at 0 K, in J/(mol·K)?',{n:0},'The third law: a perfect crystal at absolute zero has only one microstate, and k ln 1 = 0.'],
['second law','For a spontaneous process, is ΔS<sub>univ</sub> positive, negative or zero?',{w:['positive']},'The second law: every spontaneous change increases the entropy of the universe.'],
['second law','For a process at equilibrium, what is ΔS<sub>univ</sub>, in J/K?',{n:0},'At equilibrium neither direction is spontaneous: ΔS<sub>univ</sub> = 0.']],
g:[
['standard entropy,entropy','Standard entropy change from tables',()=>{const x=pick(RXS),S=sumP(x,1);
  return{q:`Find ΔS° for ${rxs(x)}, in J/K, from these standard molar entropies: ${tdlist(x,1,'J/(mol·K)')}.`,a:A(S,.5),ex:`ΔS° = ${sumex(x,1)} = ${MN(S.toFixed(1))} J/K.`}}],
['second law','Entropy change of the surroundings',()=>{let H=R(-150,150);while(Math.abs(H)<5)H=R(-150,150);const T=R(25,50)*10,s=-H*1000/T;
  return{q:`A reaction has ΔH = ${MN(H)} kJ at ${T} K and constant pressure. What is ΔS<sub>surr</sub>, in J/K?`,a:K(s),ex:`The surroundings receive −ΔH as heat: ΔS<sub>surr</sub> = −ΔH/T = ${MN(-H*1000)} J/${T} K = ${sf(s)} J/K.`}}],
['second law,spontaneity','Entropy of the universe',()=>{let H=R(-120,120);while(Math.abs(H)<5)H=R(-120,120);let S=R(-200,200);while(Math.abs(S)<10)S=R(-200,200);const T=R(25,50)*10,u=S-H*1000/T;
  return{q:`A reaction has ΔH = ${MN(H)} kJ and ΔS<sub>sys</sub> = ${MN(S)} J/K at ${T} K. What is ΔS<sub>univ</sub>, in J/K?`,a:{n:u,tol:Math.max(.5,Math.abs(u)*.01),show:sf(u,4)},
  ex:`ΔS<sub>univ</sub> = ΔS<sub>sys</sub> − ΔH/T = ${MN(S)} − (${MN(H*1000)}/${T}) = ${sf(u,4)} J/K, so it is ${u>0?'spontaneous':'not spontaneous'}.`}}]]},

{id:'16.4',t:'Free energy',
q:[
['Gibbs energy,entropy','Melting ice has ΔH = +6.01 kJ/mol and ΔS = +22.0 J/(mol·K). Above what temperature, in K, is melting spontaneous?',{n:273.2,tol:1},'ΔG = ΔH − TΔS < 0 once T > ΔH/ΔS = 6010/22.0 = 273 K. Melting absorbs heat, but above 0 °C the gain in entropy wins.','equ-1f4fjy0'],
['Gibbs energy','ΔH < 0 and ΔS > 0. At which temperatures is the reaction spontaneous? Answer all, high, low or none.',{w:['all','all temperatures','always','any','any temperature']},'ΔG = ΔH − TΔS: both terms are negative at every temperature.']],
g:[
['Gibbs energy,entropy','Gibbs energy',()=>{let h=R(-12,12)*10;while(!h)h=R(-12,12)*10;let s=R(-20,20)*10;while(!s)s=R(-20,20)*10;const t=R(25,45)*10,g=h-t*s/1000;
  return{q:`ΔH = ${MN(h)} kJ/mol, ΔS = ${MN(s)} J/(mol·K), T = ${t} K. Find ΔG in kJ/mol.`,a:A(g,.1),ex:`ΔG = ΔH − TΔS = ${MN(h)} − ${t}(${MN(s/1000)}) = ${MN(g.toFixed(1))} kJ/mol, so it is ${g<0?'spontaneous':g>0?'not spontaneous':'at equilibrium'}.`}}],
['Gibbs energy','Free energy from formation free energies',()=>{const x=pick(RXS),G=sumP(x,2);
  return{q:`Find ΔG° for ${rxs(x)}, in kJ, from these standard free energies of formation: ${tdlist(x,2,'kJ/mol')}.`,a:A(G,.5),ex:`ΔG° = ${sumex(x,2)} = ${MN(G.toFixed(1))} kJ.`}}],
['free energy and k','K from ΔG°',()=>{let G=R(-200,200)/10;while(Math.abs(G)<1)G=R(-200,200)/10;const k=Math.exp(-G*1000/(Rg*298));
  return{q:`A reaction has ΔG° = ${MN(G.toFixed(1))} kJ/mol at 298 K. What is its equilibrium constant? Use R = 8.314 J/(mol·K).${SM}`,a:K(k,.03),ex:`K = e<sup>−ΔG°/RT</sup> = e<sup>${MN(sf(-G*1000/(Rg*298),4))}</sup> = ${sf(k)}.`}}],
['free energy and k,reaction quotient','ΔG from Q',()=>{let G=R(-40,40);while(!G)G=R(-40,40);const Q=rd(R(10,99)/10*10**R(-4,3),2),g=G+Rg*298*Math.log(Q)/1000;
  return{q:`A reaction has ΔG° = ${MN(G)} kJ/mol at 298 K. What is ΔG, in kJ/mol, when Q = ${sf(Q,2)}? Use R = 8.314 J/(mol·K).`,a:A(g,.15,2),ex:`ΔG = ΔG° + RT ln Q = ${MN(G)} + (8.314 × 298/1000) ln(${sf(Q,2)}) = ${MN(g.toFixed(2))} kJ/mol.`}}],
['Gibbs energy,entropy','Temperature where spontaneity changes',()=>{const up=R(0,1),H=R(20,180)*(up?1:-1),S=R(40,250)*(up?1:-1),T=H*1000/S;
  return{q:`A reaction has ΔH = ${MN(H)} kJ/mol and ΔS = ${MN(S)} J/(mol·K). ${up?'Above':'Below'} what temperature, in K, is it spontaneous?`,a:K(T,.005,4),
  ex:`ΔG = 0 at T = ΔH/ΔS = ${MN(H*1000)}/${MN(S)} = ${sf(T,4)} K. ${up?'With ΔS > 0, higher T makes −TΔS win.':'With ΔH < 0 and ΔS < 0, the enthalpy term wins at low T.'}`}}]]});

// ---- Final exam: new problems on the same principles ----
const FIN={q:[
['Le Chatelier,equilibrium constants','N₂O₄(g) ⇌ 2NO₂(g) is endothermic. If the mixture is cooled, does K get larger or smaller?',{w:['smaller','decrease','decreases','lower','it decreases']},'Heat is a reactant of an endothermic reaction. Cooling removes it, the equilibrium moves back, and K falls.'],
['Le Chatelier','Argon is pumped into a rigid flask holding 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) at equilibrium, so the total pressure rises at constant volume. Which way does the equilibrium shift? Answer forward, reverse or neither.',{w:['neither','none','no shift','no change','it does not shift']},'The concentrations (partial pressures) of the reacting gases are unchanged, so Q still equals K.'],
['second law','Which law of thermodynamics says that the entropy of the universe increases in every spontaneous process? Give its number.',{n:2},'The second law. The third fixes the zero of entropy, the first conserves energy.'],
['microstates,spontaneity','A box is divided into three equal parts, and 5 gas molecules move in it at random. What is the probability that all 5 are in one particular third? Give a fraction or a decimal.',{n:1/243,tol:1e-5,show:'1/243'},'Each molecule is in that third with probability 1/3, independently: (1/3)<sup>5</sup> = 1/243.'],
['chemical equilibrium,stoichiometry','2SO₂ + O₂ ⇌ 2SO₃ starts with 0.20 M SO₂, 0.10 M O₂ and no SO₃. At equilibrium [SO₃] = 0.12 M. What is [O₂] at equilibrium, in M?',{n:.04,tol:5e-4},'Making 0.12 M SO₃ uses half as much O₂, 0.06 M: 0.10 − 0.06 = 0.04 M.'],
['hess\'s law,enthalpy of formation','Using (1) C(s) + O₂(g) → CO₂(g), ΔH = −393.5 kJ; (2) H₂(g) + ½O₂(g) → H₂O(l), ΔH = −285.8 kJ; (3) CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = −890.4 kJ, find ΔH for C(s) + 2H₂(g) → CH₄(g), in kJ.',{n:-74.7,tol:.2},'Take (1) + 2 × (2) − (3): −393.5 − 571.6 + 890.4 = −74.7 kJ.'],
['manipulating k,equilibrium constants','At some temperature, N₂(g) + O₂(g) ⇌ 2NO(g) has K<sub>c</sub> = 4.1 × 10<sup>−4</sup>, and 2NO(g) + O₂(g) ⇌ 2NO₂(g) has K<sub>c</sub> = 2.0 × 10<sup>3</sup>. What is K<sub>c</sub> for N₂(g) + 2O₂(g) ⇌ 2NO₂(g)?',{n:.82,tol:.005},'Adding two reactions multiplies their constants: 4.1 × 10<sup>−4</sup> × 2.0 × 10<sup>3</sup> = 0.82.'],
['calorimetry,phase changes','A 20.0 g ice cube at 0 °C is dropped into 200. g of water at 25.0 °C in an insulated cup. The ice melts (ΔH<sub>fus</sub> = 6.01 kJ/mol, 18.02 g/mol) and everything ends as liquid. What is the final temperature, in °C? (Water: 4.184 J/(g·°C).)',{n:15.48,tol:.1},'Melting takes 20.0/18.02 × 6010 = 6670 J. Then 200(4.184)(25.0 − T) = 6670 + 20.0(4.184)(T − 0), so 20 920 − 836.8T = 6670 + 83.7T and T = 15.5 °C.'],
['ice tables,manipulating k','For H₂(g) + I₂(g) ⇌ 2HI(g), K<sub>c</sub> = 50.0. A flask starts with 0.500 M HI and nothing else. What is [H₂] at equilibrium, in M?',{n:.05512,tol:4e-4},'The reverse reaction has K = 1/50.0. With [H₂] = [I₂] = x and [HI] = 0.500 − 2x: x<sup>2</sup>/(0.500 − 2x)<sup>2</sup> = 0.0200, so x/(0.500 − 2x) = 0.1414 and x = 0.0707/1.283 = 0.0551 M.'],
['energy units','A 60.0 W light bulb (60.0 J each second) is left on for 1.00 hour. How many kilocalories of energy does it use? (1 cal = 4.184 J.)',{n:51.63,tol:.1},'60.0 J/s × 3600 s = 216 000 J, and 216 000/4184 = 51.6 kcal.']],
g:[
['heat capacity,specific heat','Warming a pan of water',()=>{const mp=R(3,15)*100,[m0,c]=pick(MET.slice(0,3)),mw=R(5,30)*100,T1=R(15,25),T2=R(60,99),q=(mp*c+mw*4.184)*(T2-T1)/1000;
  return{q:`A ${mp} g ${m0} pan (${c} J/(g·°C)) holds ${mw} g of water (4.184 J/(g·°C)). How much heat, in kJ, takes pan and water together from ${T1} °C to ${T2} °C?`,a:K(q),
  ex:`The heat capacities add: ${mp}(${c}) + ${mw}(4.184) = ${sf(mp*c+mw*4.184,4)} J/°C. Times ${T2-T1} °C: ${sf(q,4)} kJ.`}}],
['enthalpy,stoichiometry','Fuel needed to heat water',()=>{const[f,M,H]=pick(FUEL),mw=R(5,40)*100,dT=R(20,70),g=mw*4.184*dT/1000/-H*M;
  return{q:`How many grams of ${f} (molar mass ${M} g/mol, ΔH<sub>comb</sub> = ${MN(H)} kJ/mol) must burn to warm ${mw} g of water (4.184 J/(g·°C)) by ${dT} °C, if all the heat goes into the water?`,a:K(g),
  ex:`The water needs ${mw} × 4.184 × ${dT} = ${sf(mw*4.184*dT/1000,4)} kJ, which is ${sf(mw*4.184*dT/1000/-H,4)} mol of fuel, or ${sf(g)} g.`}}],
['calorimetry,heat capacity','Calibrating a bomb calorimeter',()=>{const m=R(80,150)/100,dT=R(20,40)/10,C=m*26.43/dT;
  return{q:`Benzoic acid releases 26.43 kJ/g when it burns. Burning ${m.toFixed(2)} g of it in a bomb calorimeter raises the temperature by ${dT.toFixed(1)} °C. What is the calorimeter's heat capacity, in kJ/°C?`,a:K(C),
  ex:`q = ${m} × 26.43 = ${sf(m*26.43,4)} kJ, and C = q/ΔT = ${sf(m*26.43,4)}/${dT} = ${sf(C)} kJ/°C.`}}],
['enthalpy of formation,hess\'s law','Formation enthalpy from a combustion enthalpy',()=>{const F=pick([['propane','C₃H₈(g)',3,4,5,-2219.2],['ethanol','C₂H₅OH(l)',2,3,3,-1366.8],['butane','C₄H₁₀(g)',4,5,6.5,-2877.6]]),[nm,fm,nc,nh,no,H]=F,x=nc*-393.5+nh*-285.8-H;
  return{q:`The combustion of ${nm}, ${fm} + ${no}O₂(g) → ${nc}CO₂(g) + ${nh}H₂O(l), has ΔH° = ${MN(H)} kJ. Given ΔH°<sub>f</sub> = −393.5 kJ/mol for CO₂(g) and −285.8 kJ/mol for H₂O(l), find ΔH°<sub>f</sub> of ${fm}, in kJ/mol.`,a:A(x,.5),
  ex:`${MN(H)} = ${nc}(−393.5) + ${nh}(−285.8) − ΔH°<sub>f</sub>, so ΔH°<sub>f</sub> = ${MN((nc*-393.5+nh*-285.8).toFixed(1))} + ${-H} = ${MN(x.toFixed(1))} kJ/mol.`}}],
['ice tables,equilibrium constants','K from one equilibrium amount',()=>{const n0=R(2,8)/10,V=pick([1,2,5]),y=R(10,Math.round(n0*100)-5)/100,c0=n0/V,c=y/V,k=(c)*(c)/(c0-c);
  return{q:`${n0.toFixed(1)} mol of PCl₅ is placed in an empty ${V}.0 L flask. At equilibrium for PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), the flask holds ${y.toFixed(2)} mol of Cl₂. What is K<sub>c</sub>?${SM}`,a:K(k),
  ex:`Concentrations: [Cl₂] = [PCl₃] = ${y}/${V} = ${sf(c)} M, [PCl₅] = (${n0} − ${y})/${V} = ${sf(c0-c)} M. K<sub>c</sub> = ${sf(c)}<sup>2</sup>/${sf(c0-c)} = ${sf(k)}.`}}],
['ice tables,equilibrium calculations','Percent dissociation',()=>{const k=R(10,60)/1000,c=R(5,50)/100,x=(-k+Math.sqrt(k*k+4*k*c))/2;
  return{q:`For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), K<sub>c</sub> = ${k.toFixed(3)}. Starting from ${c.toFixed(2)} M PCl₅ alone, what percentage of the PCl₅ has dissociated at equilibrium?`,a:K(100*x/c),
  ex:`x<sup>2</sup>/(${c} − x) = ${k} is a true quadratic (x is not small): x = (−K + √(K<sup>2</sup> + 4K·${c}))/2 = ${sf(x)} M, which is ${sf(100*x/c)}% of ${c} M.`}}],
['kp and kc','Kc from Kp',()=>{const e=pick(EQS.filter(e=>dn(e))),kp=rd(R(10,99)/10*10**R(-3,2),2),T=R(40,90)*10,kc=kp/(Ra*T)**dn(e);
  return{q:`At ${T} K, the equilibrium ${eqs(e)} (all gases) has K<sub>p</sub> = ${sf(kp,2)} with pressures in atm. Find K<sub>c</sub>. (R = 0.08206 L·atm/(mol·K).)${SM}`,a:K(kc),
  ex:`K<sub>c</sub> = K<sub>p</sub>/(RT)<sup>Δn</sup> with Δn = ${MN(dn(e))}: ${sf(kp,2)}/(${sf(Ra*T,4)})<sup>${MN(dn(e))}</sup> = ${sf(kc)}.`}}],
['phase changes,entropy','Boiling point from enthalpy and entropy',()=>{const[s,,H,T]=pick(PHS.filter(p=>p[1]==='vaporization')),S=rd(H*1000/T,3);
  return{q:`For ${s}, ΔH<sub>vap</sub> = ${H} kJ/mol and ΔS<sub>vap</sub> = ${S} J/(mol·K). Estimate its normal boiling point, in K.`,a:K(H*1000/S,.005,4),
  ex:`Liquid and vapor are at equilibrium at the boiling point, so ΔG = 0 and T = ΔH/ΔS = ${H*1000}/${S} = ${sf(H*1000/S,4)} K.`}}],
['second law,standard entropy','Is it spontaneous? The universe decides',()=>{const x=pick(RXS),H=sumP(x,0),S=sumP(x,1),u=S-H*1000/298;
  return{q:`For ${rxs(x)} at 298 K: standard enthalpies of formation ${tdlist(x,0,'kJ/mol')}; standard entropies ${tdlist(x,1,'J/(mol·K)')}. Find ΔS°<sub>univ</sub>, in J/K.`,a:{n:u,tol:Math.max(2,Math.abs(u)*.005),show:sf(u,4)},
  ex:`ΔH° = ${MN(H.toFixed(1))} kJ and ΔS°<sub>sys</sub> = ${MN(S.toFixed(1))} J/K. ΔS°<sub>univ</sub> = ΔS°<sub>sys</sub> − ΔH°/T = ${MN(S.toFixed(1))} − (${MN((H*1000).toFixed(0))}/298) = ${sf(u,4)} J/K: ${u>0?'spontaneous':'not spontaneous'} under standard conditions.`}}],
['free energy and k','ΔG° from K',()=>{const k=rd(R(10,99)/10*10**R(-8,8),2),T=R(25,50)*10,G=-Rg*T*Math.log(k)/1000;
  return{q:`At ${T} K a reaction's equilibrium constant is ${sf(k,2)}. What is its ΔG°, in kJ/mol? (R = 8.314 J/(mol·K).)`,a:A(G,Math.max(.1,Math.abs(G)*.005),2),
  ex:`ΔG° = −RT ln K = −8.314 × ${T} × ln(${sf(k,2)})/1000 = ${MN(G.toFixed(2))} kJ/mol.`}}],
['free energy and k,Gibbs energy','K at another temperature',()=>{const H=-R(20,120),S=-R(40,200),T=R(30,60)*10,G=H-T*S/1000,k=Math.exp(-G*1000/(Rg*T));
  return{q:`A reaction has ΔH° = ${MN(H)} kJ/mol and ΔS° = ${MN(S)} J/(mol·K), both taken as constant. What is K at ${T} K? (R = 8.314 J/(mol·K).)${SM}`,a:K(k,.04),
  ex:`ΔG° = ${MN(H)} − ${T}(${MN(S/1000)}) = ${MN(G.toFixed(2))} kJ/mol, and K = e<sup>−ΔG°/RT</sup> = e<sup>${MN(sf(-G*1000/(Rg*T),4))}</sup> = ${sf(k)}.`}}],
['reaction quotient,free energy and k','ΔG from partial pressures',()=>{const pN=R(1,9)/10,pH=R(1,9)/10,pA=R(1,30)/100,Q=pA*pA/(pN*pH**3),G=-32.8+Rg*298*Math.log(Q)/1000;
  return{q:`For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 298 K, ΔG° = −32.8 kJ. Find ΔG, in kJ, for a mixture with partial pressures P<sub>N₂</sub> = ${pN} atm, P<sub>H₂</sub> = ${pH} atm and P<sub>NH₃</sub> = ${pA} atm. (R = 8.314 J/(mol·K).)`,a:A(G,.15,2),
  ex:`Q = P<sub>NH₃</sub><sup>2</sup>/(P<sub>N₂</sub>P<sub>H₂</sub><sup>3</sup>) = ${sf(Q)}. ΔG = −32.8 + (8.314 × 298/1000) ln(${sf(Q)}) = ${MN(G.toFixed(2))} kJ, so the mixture ${G<0?'makes more ammonia':'decomposes ammonia'}.`}}]]};

course('equ',{fresh:1,chs:{5:'Thermochemistry',13:'Fundamental equilibrium concepts',16:'Thermodynamics'},secs:SECS,fin:FIN});}
