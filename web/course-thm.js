// Thermal physics, by the sections of Schroeder, An Introduction to Thermal Physics: chapters 1 to 3,
// chapter 4 (engines and refrigerators, for the Carnot limit) and chapter 6 to section 6.4 (6.5 on needs
// the free energy of chapter 5). Cross-checked with OpenStax University Physics Volume 2, chapters 1 to 4.
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Numerical answers pass within 1%, so 3 significant figures are enough.
// Signs as in Schroeder: ΔU = Q + W, with W the work done ON the system.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−');
const sg=(v,d=3)=>M(+(Math.abs(v)<1e-10?0:+v).toPrecision(d));
const K=(v,d=3)=>(v=Math.abs(v)<1e-10?0:v,{n:v,tol:Math.abs(v)*.01+1e-9,show:sg(v,d)});
// an exact whole-number answer (a count)
const Z=v=>({n:v,tol:Math.max(.5,Math.abs(v)*1e-9),show:String(v)});
const sci=(v,d=3)=>{const e=Math.floor(Math.log10(Math.abs(v)));return`${M(+(v/10**e).toPrecision(d))} × 10<sup>${M(e)}</sup>`};
const pk=a=>a[R(0,a.length-1)];
const sq=Math.sqrt,ln=Math.log,ex=Math.exp,PI=Math.PI;
const kB=1.381e-23,kE=8.617e-5,Rg=8.31;
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const lnC=(n,k)=>{let r=0;for(let i=1;i<=k;i++)r+=ln(n-k+i)-ln(i);return r};
// ---- Chapter 1: Energy in thermal physics ----
SECS.push(
{id:'1.1',t:'Thermal equilibrium',
q:[
['temperature scales','Liquid nitrogen boils at 77 K. What is that in degrees Fahrenheit?',K((77-273.15)*9/5+32),'77 K − 273.15 = −196.15 °C, and °F = (9/5)°C + 32 ≈ −321 °F.'],
['temperature scales','At what temperature do the Celsius and Fahrenheit scales give the same number?',K(-40),'Solve T = (9/5)T + 32: −(4/5)T = 32, so T = −40.'],
['thermal expansion','A steel bridge 1.00 km long (α = 1.1 × 10<sup>−5</sup> K<sup>−1</sup>) warms by 30 K. By how many cm does it lengthen?',K(1000*1.1e-5*30*100),'ΔL = αLΔT = 1.1 × 10<sup>−5</sup> × 1000 m × 30 = 0.33 m = 33 cm, which is why bridges have expansion joints.']],
g:[
['temperature scales','Fahrenheit to kelvin',()=>{const F=R(-40,212),T=(F-32)*5/9+273.15;
  return{q:`What is ${M(F)} °F in kelvin?`,a:K(T,4),ex:`°C = (5/9)(${M(F)} − 32) = ${sg((F-32)*5/9,4)} °C, and T = °C + 273.15 = ${sg(T,4)} K.`}}],
['thermal expansion','Linear expansion',()=>{const L=R(1,50)/10,a=pk([[12,'steel'],[17,'copper'],[23,'aluminium'],[9,'glass']]),dT=R(10,90),d=a[0]*1e-6*L*dT*1000;
  return{q:`A ${a[1]} rod ${L} m long (α = ${a[0]} × 10<sup>−6</sup> K<sup>−1</sup>) is warmed by ${dT} K. By how many mm does it lengthen?`,a:K(d),ex:`ΔL = αLΔT = ${a[0]} × 10<sup>−6</sup> × ${L} × ${dT} m = ${sg(d)} mm.`}}],
['thermal expansion','Volume expansion of a liquid',()=>{const V=R(5,100)*10,b=pk([[210,'water (near room temperature)'],[1100,'ethanol'],[180,'mercury'],[950,'gasoline']]),dT=R(5,40),d=b[0]*1e-6*V*dT;
  return{q:`${V} mL of ${b[1]} (β = ${b[0]} × 10<sup>−6</sup> K<sup>−1</sup>) warms by ${dT} K. By how many mL does its volume grow?`,a:K(d),ex:`ΔV = βVΔT = ${b[0]} × 10<sup>−6</sup> × ${V} × ${dT} = ${sg(d)} mL.`}}]]},

{id:'1.2',t:'The ideal gas',
q:[
['ideal gas law','What volume, in litres, does one mole of an ideal gas fill at 0 °C and 1 atm (1.013 × 10<sup>5</sup> Pa)? Use <i>R</i> = 8.31 J/(mol·K).',K(8.31*273.15/1.013e5*1000),'V = nRT/P = 8.31 × 273.15/(1.013 × 10<sup>5</sup>) m³ = 0.0224 m³ = 22.4 L.'],
['kinetic theory,ideal gas law','What is the rms speed, in m/s, of nitrogen molecules (molar mass 28.0 g/mol) at 300 K? Use <i>R</i> = 8.31 J/(mol·K).',K(sq(3*8.31*300/.028)),'½mv̄² = (3/2)kT gives v<sub>rms</sub> = √(3RT/M) = √(3 × 8.31 × 300/0.0280) ≈ 517 m/s, faster than sound.'],
['ideal gas law','How many molecules per cubic metre are there in an ideal gas at 1 atm (1.013 × 10<sup>5</sup> Pa) and 300 K? Give the answer in units of 10<sup>25</sup>. Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(1.013e5/(1.381e-23*300)/1e25),'N/V = P/(kT) = 1.013 × 10<sup>5</sup>/(1.381 × 10<sup>−23</sup> × 300) ≈ 2.45 × 10<sup>25</sup> m<sup>−3</sup>.'],
['kinetic theory','What is the average translational kinetic energy of a gas molecule at 300 K, in units of 10<sup>−21</sup> J? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(1.5*1.381e-23*300/1e-21),'K̄ = (3/2)kT = 1.5 × 1.381 × 10<sup>−23</sup> × 300 ≈ 6.21 × 10<sup>−21</sup> J, whatever the molecule.']],
g:[
['ideal gas law','Pressure of a gas',()=>{const n=R(1,30)/10,V=R(5,50),T=R(250,500),P=n*8.31*T/(V/1000)/1000;
  return{q:`${n} mol of an ideal gas fills ${V} L at ${T} K. What is its pressure, in kPa? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(P),ex:`P = nRT/V = ${n} × 8.31 × ${T}/${V/1000} Pa = ${sg(P)} kPa.`}}],
['kinetic theory','RMS speed of a gas',()=>{const g=pk([['helium',4],['nitrogen',28],['oxygen',32],['argon',40],['carbon dioxide',44],['hydrogen',2]]),T=R(200,600),v=sq(3*8.31*T/(g[1]/1000));
  return{q:`What is the rms speed, in m/s, of ${g[0]} molecules (molar mass ${g[1]} g/mol) at ${T} K? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(v),ex:`v<sub>rms</sub> = √(3RT/M) = √(3 × 8.31 × ${T}/${g[1]/1000}) = ${sg(v)} m/s.`}}],
['ideal gas law','Moles in a container',()=>{const P=R(50,500),V=R(1,100),T=R(-20,80),n=P*1000*V/1000/(8.31*(T+273.15));
  return{q:`A ${V} L tank holds an ideal gas at ${P} kPa and ${M(T)} °C. How many moles does it hold? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(n),ex:`n = PV/(RT) = ${P*1000} × ${V/1000}/(8.31 × ${sg(T+273.15,5)}) = ${sg(n)} mol. Temperatures must be in kelvin.`}}]]},

{id:'1.3',t:'Equipartition of energy',
q:[
['equipartition,thermal energy','What is the thermal energy, in joules, of 1.00 mol of a monatomic ideal gas at 300 K? Use <i>R</i> = 8.31 J/(mol·K).',K(1.5*8.31*300),'Each atom has 3 quadratic degrees of freedom (translation), each with ½kT: U = (3/2)nRT ≈ 3740 J.'],
['equipartition,thermal energy','At room temperature a diatomic molecule such as N₂ has 5 active degrees of freedom (3 translational, 2 rotational). What is the thermal energy of 2.00 mol of N₂ at 300 K, in joules? Use <i>R</i> = 8.31 J/(mol·K).',K(2.5*2*8.31*300),'U = (5/2)nRT = 2.5 × 2.00 × 8.31 × 300 ≈ 12 500 J. Vibration is frozen out at room temperature.'],
['equipartition','In a solid each atom has 6 quadratic degrees of freedom (3 kinetic, 3 potential). What is the thermal energy of 1.00 mol of a solid at 300 K, in joules, by equipartition? Use <i>R</i> = 8.31 J/(mol·K).',K(3*8.31*300),'U = (6/2)nRT = 3RT ≈ 7480 J per mole, the rule of Dulong and Petit.']],
g:[
['equipartition,thermal energy','Thermal energy by equipartition',()=>{const s=pk([['a monatomic gas',3],['a diatomic gas at room temperature',5],['an elemental solid',6]]),n=R(1,50)/10,T=R(200,500),U=s[1]/2*n*8.31*T;
  return{q:`By equipartition, what is the thermal energy, in joules, of ${n} mol of ${s[0]} at ${T} K? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(U),ex:`${s[0][0].toUpperCase()+s[0].slice(1)} has f = ${s[1]} quadratic degrees of freedom per particle, so U = (f/2)nRT = ${s[1]/2} × ${n} × 8.31 × ${T} = ${sg(U)} J.`}}],
['equipartition','Energy per molecule in meV',()=>{const f=R(3,7),T=R(100,1000),E=f/2*8.617e-5*T*1000;
  return{q:`A molecule has ${f} active quadratic degrees of freedom. What is its average thermal energy at ${T} K, in meV? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(E),ex:`Each degree of freedom holds ½kT: (${f}/2) × 8.617 × 10<sup>−5</sup> × ${T} eV = ${sg(E)} meV.`}}]]},

{id:'1.4',t:'Heat and work',
q:[
['first law,heat and work','A gas absorbs 500 J of heat while doing 200 J of work on its surroundings. By how many joules does its energy change?',K(300),'ΔU = Q + W, with W the work done on the gas: W = −200 J. ΔU = 500 − 200 = 300 J.'],
['first law,heat and work','You stir a cup of water, doing 1200 J of work on it, while it loses 300 J of heat to the air. By how many joules does its energy change?',K(900),'ΔU = Q + W = −300 + 1200 = 900 J. Stirring is work, not heat, though it warms the water just the same.'],
['heat and work','How much heat, in kJ, raises 1.0 kg of water by 10 °C? Use <i>c</i> = 4186 J/(kg·K).',K(41.86),'Q = mcΔT = 1.0 × 4186 × 10 = 41 860 J ≈ 41.9 kJ.']],
g:[
['first law','First law with signs',()=>{const nz=()=>{let v=0;while(!v)v=R(-50,50)*20;return v},Q=nz(),W=nz(),by=R(0,1),dU=Q+(by?-W:W);
  return{q:`A system ${Q>=0?'absorbs':'gives off'} ${Math.abs(Q)} J of heat while ${by?(W>=0?`doing ${Math.abs(W)} J of work on its surroundings`:`its surroundings do ${Math.abs(W)} J of work on it`):(W>=0?`its surroundings do ${Math.abs(W)} J of work on it`:`doing ${Math.abs(W)} J of work on its surroundings`)}. What is the change in its energy, in joules?`,a:K(dU),ex:`ΔU = Q + W, with W the work done on the system: Q = ${Q} J and W = ${by?-W:W} J, so ΔU = ${dU} J.`.replace(/-/g,'−')}}],
['heat and work,first law','Burning off a snack',()=>{const c=R(10,60)*10,m=R(50,100),h=c*4186/(m*9.8);
  return{q:`A ${c} Calorie snack (1 Cal = 4186 J) holds energy equal to how many metres of climbing for a ${m} kg person, if all of it went into lifting? Use <i>g</i> = 9.8 m/s².`,a:K(h),ex:`E = ${c} × 4186 = ${sg(c*4186,4)} J, and h = E/(mg) = ${sg(h)} m. Bodies are only about 25% efficient, so far less in practice.`}}]]},

{id:'1.5',t:'Compression work',
q:[
['adiabatic processes,compression work','Air (γ = 1.40) at 300 K is compressed quickly, with no time for heat to flow, to one tenth of its volume. What is its final temperature, in kelvin?',K(300*10**.4),'No heat flows (Q = 0) and work is done on the gas (W > 0), so ΔU = Q + W > 0 and it warms. For an adiabat TV<sup>γ−1</sup> is constant: T = 300 × 10<sup>0.40</sup> ≈ 754 K, the principle of the diesel engine.','thm-1a8zb4o'],
['isothermal processes,compression work','1.00 mol of an ideal gas at 300 K is compressed slowly at constant temperature from 20 L to 10 L. How much work, in joules, is done on it? Use <i>R</i> = 8.31 J/(mol·K).',K(8.31*300*ln(2)),'W = −∫P dV = nRT ln(V<sub>i</sub>/V<sub>f</sub>) = 8.31 × 300 × ln 2 ≈ 1730 J, all leaving again as heat.'],
['compression work','A gas at a constant pressure of 2.0 × 10<sup>5</sup> Pa is compressed from 3.0 L to 1.0 L. How much work, in joules, is done on it?',K(400),'W = −PΔV = −2.0 × 10<sup>5</sup> × (−2.0 × 10<sup>−3</sup>) = 400 J.']],
g:[
['isothermal processes,compression work','Isothermal work',()=>{const n=R(1,30)/10,T=R(250,450),V1=R(2,30);let Vb=R(2,30);while(Vb===V1)Vb=R(2,30);const W=n*8.31*T*ln(V1/Vb);
  return{q:`${n} mol of ideal gas at ${T} K changes volume slowly at constant temperature from ${V1} L to ${Vb} L. How much work, in joules, is done on the gas? (Negative if the gas does work.)`,a:K(W),ex:`W = nRT ln(V<sub>i</sub>/V<sub>f</sub>) = ${n} × 8.31 × ${T} × ln(${V1}/${Vb}) = ${sg(W)} J.`}}],
['adiabatic processes','Adiabatic temperature change',()=>{const g=pk([['a monatomic gas','5/3',5/3],['air','1.40',1.4]]),T=R(250,400),r=R(2,20),c=R(0,1),T2=c?T*r**(g[2]-1):T*r**(1-g[2]);
  return{q:`${g[0][0].toUpperCase()+g[0].slice(1)} (γ = ${g[1]}) at ${T} K is ${c?'compressed':'expanded'} adiabatically to ${c?`1/${r} of`:`${r} times`} its volume. What is its final temperature, in kelvin?`,a:K(T2),ex:`TV<sup>γ−1</sup> stays constant, so T<sub>f</sub> = ${T} × ${c?r:'(1/'+r+')'}<sup>${sg(g[2]-1)}</sup> = ${sg(T2)} K.`}}],
['adiabatic processes,compression work','Adiabatic pressure change',()=>{const g=pk([['a monatomic gas','5/3',5/3],['air','1.40',1.4]]),P=R(50,200),r=R(2,12),P2=P*r**g[2];
  return{q:`${g[0][0].toUpperCase()+g[0].slice(1)} (γ = ${g[1]}) at ${P} kPa is compressed adiabatically to 1/${r} of its volume. What is its final pressure, in kPa?`,a:K(P2),ex:`PV<sup>γ</sup> stays constant: P<sub>f</sub> = ${P} × ${r}<sup>${g[1]}</sup> = ${sg(P2)} kPa, more than the ${P*r} kPa an isothermal squeeze would give.`}}]]},

{id:'1.6',t:'Heat capacities',
q:[
['heat capacity,equipartition','What is the heat capacity at constant volume, in J/K, of 1.00 mol of a diatomic gas at room temperature? Use <i>R</i> = 8.31 J/(mol·K).',K(2.5*8.31),'C<sub>V</sub> = ∂U/∂T = (f/2)nR with f = 5: 2.5 × 8.31 ≈ 20.8 J/K.'],
['latent heat,heat capacity','How much heat, in kJ, melts 0.50 kg of ice at 0 °C and then warms the water to 20 °C? Use <i>L</i> = 333 kJ/kg and <i>c</i> = 4186 J/(kg·K).',K(.5*333+.5*4.186*20),'Melting takes mL = 166.5 kJ, warming mcΔT = 0.50 × 4.186 × 20 = 41.9 kJ: about 208 kJ in all.'],
['heat capacity','What is <i>C<sub>P</sub></i> − <i>C<sub>V</sub></i>, in J/K, for 2.00 mol of an ideal gas? Use <i>R</i> = 8.31 J/(mol·K).',K(2*8.31),'At constant pressure some heat goes into the work of expanding: C<sub>P</sub> − C<sub>V</sub> = nR = 16.6 J/K.'],
['enthalpy,latent heat','Boiling 1.00 mol of water at 1 atm (1.013 × 10<sup>5</sup> Pa) takes Δ<i>H</i> = 40.7 kJ, and the vapour fills 30.6 L (ignore the liquid\'s volume). By how much, in kJ, does the energy <i>U</i> rise?',K(40.7-1.013e5*.0306/1000),'H = U + PV, so ΔU = ΔH − PΔV = 40.7 kJ − 1.013 × 10<sup>5</sup> × 0.0306 J ≈ 40.7 − 3.1 = 37.6 kJ. The rest pushes back the atmosphere.']],
g:[
['heat capacity,enthalpy','Heat at constant pressure',()=>{const n=R(1,30)/10,dT=R(5,100),Q=2.5*n*8.31*dT;
  return{q:`How much heat, in joules, warms ${n} mol of a monatomic ideal gas by ${dT} K at constant pressure? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(Q),ex:`C<sub>P</sub> = C<sub>V</sub> + nR = (5/2)nR, so Q = (5/2) × ${n} × 8.31 × ${dT} = ${sg(Q)} J. At constant volume it would be only (3/2)nRΔT.`}}],
['heat capacity','Mixing water',()=>{const m1=R(1,20)/10,m2=R(1,20)/10,T1=R(5,30),T2=R(50,95),T=(m1*T1+m2*T2)/(m1+m2);
  return{q:`${m1} kg of water at ${T1} °C is mixed with ${m2} kg of water at ${T2} °C in an insulated container. What is the final temperature, in °C?`,a:K(T),ex:`Heat lost equals heat gained: ${m1}c(T − ${T1}) = ${m2}c(${T2} − T), so T = (${m1} × ${T1} + ${m2} × ${T2})/${sg(m1+m2)} = ${sg(T)} °C.`}}]]},

{id:'1.7',t:'Rates of processes',
q:[
['thermal conductivity,heat conduction','Steel has thermal conductivity 50 W/(m·K) and wood about 0.10 W/(m·K). Through slabs of the same size with the same temperature difference, how many times faster does heat flow through the steel?',K(500),'Q/Δt = k<sub>t</sub>AΔT/Δx, so the rate goes as k<sub>t</sub>: 50/0.10 = 500. That is why metal at room temperature feels colder than wood: skin senses how fast heat leaves it, not the object\'s temperature.','thm-1udzsz7'],
['heat conduction','A window pane 1.0 m² in area and 3.0 mm thick (<i>k</i><sub>t</sub> = 0.80 W/(m·K)) has 20 K between its faces. How much heat flows through it, in watts?',K(.8*1*20/.003),'Q/Δt = k<sub>t</sub>AΔT/Δx = 0.80 × 1.0 × 20/0.0030 ≈ 5300 W. (Air films on the glass cut this a lot in practice.)'],
['thermal conductivity','A layer of insulation 0.10 m thick has <i>k</i><sub>t</sub> = 0.040 W/(m·K). What is its thermal resistance per unit area, Δ<i>x</i>/<i>k</i><sub>t</sub>, in m²·K/W?',K(2.5),'R = Δx/k<sub>t</sub> = 0.10/0.040 = 2.5 m²·K/W.']],
g:[
['heat conduction','Conduction through a slab',()=>{const A=R(1,20),x=R(1,30),k=pk([.04,.1,.6,.8,1.7,50,400]),dT=R(5,40),P=k*A*dT/(x/100);
  return{q:`A slab of area ${A} m² and thickness ${x} cm has thermal conductivity ${k} W/(m·K), and its faces differ in temperature by ${dT} K. How much heat flows through it, in watts?`,a:K(P),ex:`Q/Δt = k<sub>t</sub>AΔT/Δx = ${k} × ${A} × ${dT}/${x/100} = ${sg(P)} W.`}}],
['heat conduction,thermal conductivity','Two layers in series',()=>{const x1=R(5,30),k1=pk([.6,.8,1.0]),x2=R(2,15),k2=pk([.03,.04,.05]),dT=R(10,40),q=dT/(x1/100/k1+x2/100/k2);
  return{q:`A wall has ${x1} cm of brick (<i>k</i><sub>t</sub> = ${k1} W/(m·K)) and ${x2} cm of foam (<i>k</i><sub>t</sub> = ${k2} W/(m·K)). Its faces differ by ${dT} K. How much heat flows through each square metre, in watts?`,a:K(q),ex:`Resistances add like resistors in series: ${sg(x1/100/k1,4)} + ${sg(x2/100/k2,4)} = ${sg(x1/100/k1+x2/100/k2,4)} m²·K/W. q = ΔT/R = ${sg(q)} W/m².`}}]]});
// ---- Chapter 2: The second law ----
SECS.push(
{id:'2.1',t:'Two-state systems',
q:[
['multiplicity,two-state systems','Ten fair coins are flipped. How many microstates have exactly 4 heads?',Z(210),'Ω(10, 4) = 10!/(4! 6!) = 210, the number of ways to choose which 4 coins are heads.'],
['multiplicity,probability','A hundred fair coins are flipped. What is the probability of exactly 50 heads?',K(C(100,50)/2**100),'Ω(100, 50)/2<sup>100</sup> ≈ 1.009 × 10<sup>29</sup>/1.268 × 10<sup>30</sup> ≈ 0.0796. Even the most likely macrostate is not very likely.'],
['two-state systems,multiplicity','A two-state paramagnet of 100 dipoles has 60 pointing up. What is ln Ω for this macrostate?',K(lnC(100,60)),'Ω = 100!/(60! 40!) ≈ 1.37 × 10<sup>28</sup>, so ln Ω ≈ 64.8.']],
g:[
['multiplicity,two-state systems','Multiplicity of coin flips',()=>{const N=R(4,20),n=R(1,N-1),W=C(N,n);
  return{q:`${N} fair coins are flipped. How many microstates have exactly ${n} heads?`,a:Z(W),ex:`Ω(${N}, ${n}) = ${N}!/(${n}! ${N-n}!) = ${W}.`}}],
['multiplicity,probability','Probability of a macrostate',()=>{const N=R(4,12),n=R(1,N-1),p=C(N,n)/2**N;
  return{q:`${N} fair coins are flipped. What is the probability of exactly ${n} head${n>1?'s':''}?`,a:K(p),ex:`All 2<sup>${N}</sup> = ${2**N} microstates are equally likely, and ${C(N,n)} of them have ${n} head${n>1?'s':''}: ${C(N,n)}/${2**N} = ${sg(p)}.`}}]]},

{id:'2.2',t:'The Einstein model of a solid',
q:[
['einstein solid,multiplicity','An Einstein solid has 3 oscillators sharing 4 units of energy. How many microstates does it have?',Z(15),'Ω(N, q) = (q + N − 1)!/(q!(N − 1)!): arrange 4 dots and 2 dividing lines, (6 choose 4) = 15.'],
['einstein solid,multiplicity','An Einstein solid has 4 oscillators sharing 2 units of energy. How many microstates does it have?',Z(10),'Ω(4, 2) = 5!/(2! 3!) = 10: either both units in one oscillator (4 ways) or in two different ones (6 ways).'],
['einstein solid','A crystal of 10 atoms is modelled as an Einstein solid. How many oscillators does the model have?',Z(30),'Each atom can vibrate in three independent directions, so N = 3 × 10 = 30.']],
g:[
['einstein solid,multiplicity','Einstein solid multiplicity',()=>{const N=R(2,8),q=R(1,10),W=C(q+N-1,q);
  return{q:`An Einstein solid has ${N} oscillators sharing ${q} units of energy. How many microstates does it have?`,a:Z(W),ex:`Ω(N, q) = (q + N − 1)!/(q!(N − 1)!) = ${q+N-1}!/(${q}! ${N-1}!) = ${W}.`}}],
['einstein solid,multiplicity','One more unit of energy',()=>{const N=R(2,50),q=R(1,50),r=(q+N)/(q+1);
  return{q:`An Einstein solid of ${N} oscillators holds ${q} units of energy. By what factor does its multiplicity grow when one more unit is added?`,a:K(r),ex:`Ω(N, q + 1)/Ω(N, q) = [(q + N)!/((q + 1)!(N − 1)!)]·[q!(N − 1)!/(q + N − 1)!] = (q + N)/(q + 1) = ${q+N}/${q+1} = ${sg(r)}.`}}]]},

{id:'2.3',t:'Interacting systems',
q:[
['interacting systems,einstein solid','Two Einstein solids, each of 3 oscillators, share 6 units of energy between them. How many microstates does the combined system have in all?',Z(462),'Together they are one solid of 6 oscillators with q = 6: Ω = 11!/(6! 5!) = 462.'],
['interacting systems,multiplicity','For those two solids (3 oscillators each, 6 units in all), how many microstates have exactly 3 units in each solid?',Z(100),'Ω<sub>A</sub>Ω<sub>B</sub> = Ω(3, 3)² = 10 × 10 = 100.'],
['interacting systems,probability','For the same two solids, what is the probability of finding exactly 3 units in each, if every microstate is equally likely?',K(100/462),'100/462 ≈ 0.216, the most likely macrostate. With large solids the most likely split becomes overwhelmingly likely.']],
g:[
['interacting systems,einstein solid','Multiplicity of a macrostate',()=>{const A=R(2,5),B=R(2,5),q=R(4,10),a=R(0,q),W=C(a+A-1,a)*C(q-a+B-1,q-a);
  return{q:`Einstein solid A (${A} oscillators) and solid B (${B} oscillators) share ${q} units of energy. How many microstates have exactly ${a} units in A?`,a:Z(W),ex:`Ω<sub>A</sub> = Ω(${A}, ${a}) = ${C(a+A-1,a)} and Ω<sub>B</sub> = Ω(${B}, ${q-a}) = ${C(q-a+B-1,q-a)}, so the macrostate has ${W} microstates.`}}],
['interacting systems,probability','Chance of an even split',()=>{const N=R(2,5),q=R(1,5)*2,h=C(q/2+N-1,q/2)**2,T=C(2*N+q-1,q),p=h/T;
  return{q:`Two identical Einstein solids of ${N} oscillators each share ${q} units of energy. If every microstate of the pair is equally likely, what is the probability that each has exactly ${q/2} units?`,a:K(p),ex:`Even split: Ω(${N}, ${q/2})² = ${h}. All microstates: Ω(${2*N}, ${q}) = ${T}. The probability is ${h}/${T} = ${sg(p)}.`}}]]},

{id:'2.4',t:'Large systems',
q:[
['stirling approximation,large numbers','Using Stirling\'s rough form ln <i>N</i>! ≈ <i>N</i> ln <i>N</i> − <i>N</i>, estimate ln(100!).',K(100*ln(100)-100),'100 ln 100 − 100 ≈ 360.5. The exact value is 363.7; the missing ½ln(2πN) ≈ 3.2 matters less and less as N grows.'],
['large numbers,probability','A million fair coins are flipped. What is the standard deviation of the number of heads?',K(500),'For N coins σ = √N/2 = 1000/2 = 500. Relative to the 500 000 expected, the spread is only 0.1%.'],
['large numbers','The number of microstates of 10<sup>23</sup> coins is 2<sup>10<sup>23</sup></sup>. How many digits does that number have, in units of 10<sup>22</sup>?',K(1e23*Math.log10(2)/1e22),'The digits of Ω number about log₁₀ Ω = 10<sup>23</sup> log₁₀ 2 ≈ 3.01 × 10<sup>22</sup>: a very large number, beyond anything we can write out.']],
g:[
['stirling approximation','Stirling\'s estimate',()=>{const N=R(10,500),s=N*ln(N)-N+.5*ln(2*PI*N);
  return{q:`Use Stirling's approximation <i>N</i>! ≈ <i>N<sup>N</sup>e</i><sup>−<i>N</i></sup>√(2π<i>N</i>) to find ln(${N}!).`,a:K(s,5),ex:`ln N! ≈ N ln N − N + ½ ln(2πN) = ${sg(N*ln(N),6)} − ${N} + ${sg(.5*ln(2*PI*N),4)} = ${sg(s,5)}.`}}],
['large numbers,probability','Spread of a large number of flips',()=>{const m=R(1,9),e=R(4,10),N=m*10**e,s=sq(N)/2;
  return{q:`${m} × 10<sup>${e}</sup> fair coins are flipped. What is the standard deviation of the number of heads, as a fraction of the expected number of heads, in parts per million?`,a:K(s/(N/2)*1e6),ex:`σ = √N/2 = ${sci(s)} and the mean is N/2, so σ/(N/2) = 1/√N = ${sg(1e6/sq(N))} ppm. Large systems sit very close to their most likely macrostate.`}}]]},

{id:'2.5',t:'The ideal gas',
q:[
['ideal gas multiplicity','A gas of 100 atoms has its volume doubled at fixed energy. Its multiplicity is multiplied by 2<sup><i>x</i></sup>. What is <i>x</i>?',K(100),'Ω ∝ V<sup>N</sup>, since each atom\'s position can be anywhere in the box, so doubling V multiplies Ω by 2<sup>100</sup>.'],
['ideal gas multiplicity','A monatomic gas of 10 atoms has its energy doubled at fixed volume. Its multiplicity is multiplied by 2<sup><i>x</i></sup>. What is <i>x</i>?',K(15),'Ω ∝ U<sup>3N/2</sup> (the area of a 3N-dimensional sphere in momentum space), so the factor is 2<sup>15</sup>.'],
['ideal gas multiplicity,probability','A box holds 10 gas molecules moving at random. The probability that all of them are in the left half at once is 1/<i>n</i>. What is <i>n</i>?',Z(1024),'Each molecule is in the left half with probability 1/2, independently: (1/2)<sup>10</sup> = 1/1024.']],
g:[
['ideal gas multiplicity,probability','All the molecules on one side',()=>{const N=R(5,30),n=2**N;
  return{q:`A box holds ${N} gas molecules moving at random. The probability that all of them are in the left half at once is 1/<i>n</i>. What is <i>n</i>?`,a:K(n),ex:`(1/2)<sup>${N}</sup>, so n = 2<sup>${N}</sup> = ${n}. For a mole it is 2<sup>6 × 10<sup>23</sup></sup>: never.`}}],
['ideal gas multiplicity','Multiplicity and energy',()=>{const N=R(2,30),r=R(11,40)/10,L=1.5*N*ln(r);
  return{q:`A monatomic ideal gas of ${N} atoms has its energy multiplied by ${r} at fixed volume. What is ln(Ω<sub>new</sub>/Ω<sub>old</sub>)?`,a:K(L),ex:`Ω ∝ U<sup>3N/2</sup>, so ln(Ω<sub>new</sub>/Ω<sub>old</sub>) = (3N/2) ln ${r} = ${1.5*N} × ${sg(ln(r),4)} = ${sg(L)}.`}}]]},

{id:'2.6',t:'Entropy',
q:[
['second law,entropy','An isolated system can be in macrostate A, with 10<sup>20</sup> microstates, or macrostate B, with 10<sup>23</sup>. If every microstate is equally likely, how many times more likely is B than A?',K(1000),'Probability goes with the number of microstates: 10<sup>23</sup>/10<sup>20</sup> = 1000. Entropy, k ln Ω, tends to rise for this reason alone: high-entropy macrostates have vastly more microstates. It is statistics, not a force.','thm-ab5cj1'],
['entropy','1.00 mol of an ideal gas expands freely into a vacuum, doubling its volume at constant energy. By how much, in J/K, does its entropy rise? Use <i>R</i> = 8.31 J/(mol·K).',K(8.31*ln(2)),'Ω ∝ V<sup>N</sup>, so ΔS = Nk ln 2 = nR ln 2 ≈ 5.76 J/K, with no heat flowing at all.'],
['entropy of mixing,entropy','1.00 mol of helium and 1.00 mol of argon, in equal volumes at the same temperature and pressure, are allowed to mix. By how much, in J/K, does the entropy rise? Use <i>R</i> = 8.31 J/(mol·K).',K(2*8.31*ln(2)),'Each gas doubles its volume: ΔS = 2 × nR ln 2 ≈ 11.5 J/K. Mixing a gas with more of itself would change nothing.'],
['entropy','A system has entropy 1.0 J/K. What is ln Ω, in units of 10<sup>22</sup>? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(1/1.381e-23/1e22),'ln Ω = S/k = 1.0/(1.381 × 10<sup>−23</sup>) ≈ 7.24 × 10<sup>22</sup>, so Ω is about e<sup>7 × 10<sup>22</sup></sup>.']],
g:[
['entropy','Entropy of a free expansion',()=>{const n=R(1,30)/10,V1=R(1,20),V2=V1+R(1,40),S=n*8.31*ln(V2/V1);
  return{q:`${n} mol of an ideal gas in ${V1} L expands freely into a vacuum until it fills ${V2} L. By how much, in J/K, does its entropy rise? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(S),ex:`U and T stay the same and Ω ∝ V<sup>N</sup>, so ΔS = nR ln(V₂/V₁) = ${n} × 8.31 × ln(${V2}/${V1}) = ${sg(S)} J/K.`}}],
['entropy of mixing','Entropy of mixing',()=>{const a=R(1,30)/10,b=R(1,30)/10,t=a+b,S=-8.31*(a*ln(a/t)+b*ln(b/t));
  return{q:`${a} mol of one ideal gas and ${b} mol of another, at the same temperature and pressure, are allowed to mix. By how much, in J/K, does the entropy rise? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(S),ex:`Each gas spreads into the total volume, which is in proportion to the total moles ${sg(t)}: ΔS = R[${a} ln(${sg(t)}/${a}) + ${b} ln(${sg(t)}/${b})] = ${sg(S)} J/K.`}}]]});
// ---- Chapter 3: Interactions and implications ----
SECS.push(
{id:'3.1',t:'Temperature',
q:[
['temperature from entropy','A system\'s entropy rises by 0.020 J/K when 6.0 J of energy flow into it as heat, with its volume fixed. What is its temperature, in kelvin?',K(300),'1/T = ∂S/∂U, so T ≈ ΔU/ΔS = 6.0/0.020 = 300 K.'],
['temperature from entropy,einstein solid','At high temperature an Einstein solid has <i>S</i> = <i>Nk</i> ln(<i>U</i>/<i>Nε</i>) + <i>Nk</i>. From 1/<i>T</i> = ∂<i>S</i>/∂<i>U</i>, what is the energy, in joules, of a solid of 6.02 × 10<sup>23</sup> oscillators at 300 K? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(6.02e23*1.381e-23*300),'∂S/∂U = Nk/U = 1/T gives U = NkT, equipartition again (two quadratic terms per oscillator): 6.02 × 10<sup>23</sup> × 1.381 × 10<sup>−23</sup> × 300 ≈ 2490 J.'],
['temperature from entropy','Two systems touch. For A, ∂<i>S</i>/∂<i>U</i> = 0.0040 K<sup>−1</sup>; for B, 0.0050 K<sup>−1</sup>. Energy flows out of one of them. What is its temperature, in kelvin?',K(250),'Energy flows the way that raises total entropy: out of the system whose entropy falls less per joule, the one with smaller ∂S/∂U. That is A, at T = 1/0.0040 = 250 K (B is at 200 K).']],
g:[
['temperature from entropy','Temperature from an entropy change',()=>{const Q=R(1,50),T0=R(100,600),dS=+(Q/T0).toPrecision(3),T=Q/dS;
  return{q:`${Q} J of heat flows slowly into a system at fixed volume, and its entropy rises by ${dS} J/K. What is its temperature, in kelvin? (Assume the temperature barely changes.)`,a:K(T),ex:`1/T = ∂S/∂U ≈ ΔS/ΔU, so T = ${Q}/${dS} = ${sg(T)} K.`}}],
['temperature from entropy,entropy and heat','Entropy made by a heat flow',()=>{const Q=R(1,50)*100,Tc=R(250,350),Th=Tc+R(10,300),S=Q*(1/Tc-1/Th);
  return{q:`${Q} J of heat flows from a large body at ${Th} K to a large body at ${Tc} K. By how much, in J/K, does the total entropy rise?`,a:K(S),ex:`The hot body loses ${Q}/${Th} J/K and the cold gains ${Q}/${Tc} J/K: ΔS = ${sg(Q/Tc,4)} − ${sg(Q/Th,4)} = ${sg(S)} J/K, positive as the second law needs.`}}]]},

{id:'3.2',t:'Entropy and heat',
q:[
['entropy and heat,second law','A freezer turns 1.0 kg of water at 0 °C (273 K) into ice, removing 334 kJ from it, and gives off 400 kJ of heat into a kitchen at 300 K. What is the total entropy change of the water and the kitchen, in J/K?',K(-334000/273+400000/300),'The water loses 334 000/273 ≈ 1223 J/K, but the kitchen gains 400 000/300 ≈ 1333 J/K. Total ≈ +110 J/K: the second law holds, because it concerns total entropy, and the freezer\'s work makes the extra heat.','thm-1x0pfzs'],
['entropy and heat,heat capacity','1.0 kg of water is heated from 293 K to 353 K. By how much, in J/K, does its entropy rise? Use <i>c</i> = 4186 J/(kg·K).',K(4186*ln(353/293)),'dS = dQ/T = mc dT/T, so ΔS = mc ln(T<sub>f</sub>/T<sub>i</sub>) = 4186 ln(353/293) ≈ 780 J/K.'],
['entropy and heat,latent heat','1.0 kg of ice melts at 273 K. By how much, in J/K, does its entropy rise? Use <i>L</i> = 334 kJ/kg.',K(334000/273),'At constant temperature ΔS = Q/T = 334 000/273 ≈ 1220 J/K.']],
g:[
['entropy and heat,heat capacity','Entropy of heating water',()=>{const m=R(1,30)/10,T1=R(273,320),T2=T1+R(10,60),S=m*4186*ln(T2/T1);
  return{q:`${m} kg of water is heated from ${T1} K to ${T2} K. By how much, in J/K, does its entropy rise? Use <i>c</i> = 4186 J/(kg·K).`,a:K(S),ex:`ΔS = ∫mc dT/T = mc ln(T₂/T₁) = ${m} × 4186 × ln(${T2}/${T1}) = ${sg(S)} J/K.`}}],
['entropy and heat,latent heat','Entropy of a phase change',()=>{const p=pk([['melts','ice',334,273],['boils','water',2260,373]]),m=R(1,30)/10,S=m*p[2]*1000/p[3];
  return{q:`${m} kg of ${p[1]} ${p[0]} at ${p[3]} K, taking in ${p[2]} kJ per kg. By how much, in J/K, does its entropy rise?`,a:K(S),ex:`At constant temperature ΔS = Q/T = ${m} × ${p[2]*1000}/${p[3]} = ${sg(S)} J/K.`}}],
['entropy and heat,second law','Entropy made by mixing water',()=>{const m=R(1,20)/10,T1=R(280,300),T2=R(320,370),Tf=(T1+T2)/2,S=m*4186*ln(Tf*Tf/(T1*T2));
  return{q:`${m} kg of water at ${T1} K is mixed with ${m} kg of water at ${T2} K in an insulated container. By how much, in J/K, does the total entropy rise? Use <i>c</i> = 4186 J/(kg·K).`,a:K(S),ex:`The final temperature is ${Tf} K. ΔS = mc[ln(${Tf}/${T1}) + ln(${Tf}/${T2})] = ${m} × 4186 × ${sg(ln(Tf*Tf/(T1*T2)),4)} = ${sg(S)} J/K. The cold water gains more than the hot loses.`}}]]},

{id:'3.3',t:'Paramagnetism',
q:[
['paramagnetism','An electron\'s magnetic moment is μ = 5.79 × 10<sup>−5</sup> eV/T. In a 1.0 T field at 300 K, what is μ<i>B</i>/<i>kT</i>, in units of 10<sup>−3</sup>? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',K(5.79e-5/(8.617e-5*300)*1000),'μB/kT = 5.79 × 10<sup>−5</sup>/(8.617 × 10<sup>−5</sup> × 300) ≈ 2.24 × 10<sup>−3</sup>: at room temperature thermal jostling wins easily.'],
['paramagnetism,two-state systems','In a two-state paramagnet with μ<i>B</i>/<i>kT</i> = 1.0, what fraction of the dipoles point along the field?',K(1/(1+ex(-2))),'N<sub>↑</sub>/N = e<sup>x</sup>/(e<sup>x</sup> + e<sup>−x</sup>) with x = μB/kT, which is 1/(1 + e<sup>−2</sup>) ≈ 0.881.'],
['paramagnetism','For a two-state paramagnet, <i>M</i> = <i>N</i>μ tanh(μ<i>B</i>/<i>kT</i>). What is <i>M</i>/(<i>N</i>μ) when μ<i>B</i>/<i>kT</i> = 0.50?',K(Math.tanh(.5)),'tanh 0.50 ≈ 0.462.'],
['paramagnetism,curie\'s law','At high temperature a paramagnet obeys Curie\'s law, <i>M</i> ≈ <i>N</i>μ²<i>B</i>/<i>kT</i>. By what factor does its magnetization change when its temperature is halved in the same field?',K(2),'M ∝ 1/T, so halving T doubles M (as long as μB ≪ kT still holds).']],
g:[
['paramagnetism,two-state systems','Fraction of dipoles aligned',()=>{const B=R(1,10),T=R(1,20)/2,x=5.79e-5*B/(8.617e-5*T),f=1/(1+ex(-2*x));
  return{q:`Electron dipoles (μ = 5.79 × 10<sup>−5</sup> eV/T) sit in a ${B} T field at ${T} K. What fraction of them point along the field? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(f),ex:`x = μB/kT = ${sg(x,4)}, and N<sub>↑</sub>/N = 1/(1 + e<sup>−2x</sup>) = ${sg(f)}.`}}],
['paramagnetism','Magnetization of a paramagnet',()=>{const B=R(1,10),T=R(1,20)/2,x=5.79e-5*B/(8.617e-5*T),m=Math.tanh(x);
  return{q:`A two-state paramagnet of electron dipoles (μ = 5.79 × 10<sup>−5</sup> eV/T) sits in a ${B} T field at ${T} K. What is <i>M</i>/(<i>N</i>μ), the magnetization as a fraction of its maximum? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(m),ex:`M/(Nμ) = tanh(μB/kT) = tanh(${sg(x,4)}) = ${sg(m)}.`}}]]},

{id:'3.4',t:'Mechanical equilibrium and pressure',
q:[
['pressure from entropy,ideal gas law','An ideal gas has <i>S</i> = <i>Nk</i> ln <i>V</i> + (terms without <i>V</i>). Using <i>P</i> = <i>T</i>(∂<i>S</i>/∂<i>V</i>), what is the pressure, in kPa, of 1.0 × 10<sup>22</sup> molecules at 300 K in 1.0 L? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(1e22*1.381e-23*300/1e-3/1000),'∂S/∂V = Nk/V, so P = NkT/V, the ideal gas law: 10<sup>22</sup> × 1.381 × 10<sup>−23</sup> × 300/10<sup>−3</sup> Pa ≈ 41.4 kPa.'],
['thermodynamic identity','A system at 300 K and 1.0 × 10<sup>5</sup> Pa changes slowly: its entropy rises by 2.0 J/K and its volume grows by 1.0 L. By how much, in joules, does its energy change?',K(500),'dU = T dS − P dV = 300 × 2.0 − 1.0 × 10<sup>5</sup> × 1.0 × 10<sup>−3</sup> = 600 − 100 = 500 J.'],
['thermodynamic identity,isothermal processes','An ideal gas at 300 K expands slowly at constant energy, and its entropy rises by 3.0 J/K. How much work, in joules, does it do on its surroundings?',K(900),'With dU = 0, the identity gives P dV = T dS = 300 × 3.0 = 900 J: the heat in, T dS, all leaves as work.']],
g:[
['pressure from entropy','Pressure from an entropy formula',()=>{const a=R(1,50)/100,T=R(200,500),V=R(1,20),P=a*T/(V/1000)/1000;
  return{q:`A gas has entropy <i>S</i> = (${a} J/K) ln <i>V</i> + (terms without <i>V</i>). Using <i>P</i> = <i>T</i>(∂<i>S</i>/∂<i>V</i>), what is its pressure, in kPa, at ${T} K and ${V} L?`,a:K(P),ex:`∂S/∂V = ${a}/V, so P = ${a} × ${T}/${V/1000} Pa = ${sg(P)} kPa.`}}],
['thermodynamic identity','The thermodynamic identity',()=>{const T=R(250,500),dS=R(1,40)/10,P=R(50,300),dV=R(-20,20)/2,dU=T*dS-P*1000*dV/1000;
  return{q:`A system at ${T} K and ${P} kPa changes slowly: its entropy rises by ${dS} J/K and its volume changes by ${M(dV)} L. By how much, in joules, does its energy change?`,a:K(dU),ex:`dU = T dS − P dV = ${T} × ${dS} − ${P*1000} × ${M(dV/1000)} = ${sg(dU)} J.`}}]]},

{id:'3.5',t:'Diffusive equilibrium and chemical potential',
q:[
['chemical potential','For an ideal gas, μ = −<i>kT</i> ln[(<i>V</i>/<i>N</i>)/<i>v<sub>Q</sub></i>], with <i>v<sub>Q</sub></i> = (<i>h</i>²/(2π<i>mkT</i>))<sup>3/2</sup>. What is μ, in eV, for helium (<i>m</i> = 6.65 × 10<sup>−27</sup> kg) at 300 K and 1.013 × 10<sup>5</sup> Pa? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J·s, <i>k</i> = 1.381 × 10<sup>−23</sup> J/K and 1 eV = 1.602 × 10<sup>−19</sup> J.',(()=>{const k=1.381e-23,T=300,vq=(6.626e-34**2/(2*PI*6.65e-27*k*T))**1.5,vn=k*T/1.013e5;return K(-k*T*ln(vn/vq)/1.602e-19)})(),'v<sub>Q</sub> ≈ 1.28 × 10<sup>−31</sup> m³ and V/N = kT/P ≈ 4.09 × 10<sup>−26</sup> m³, a ratio of about 3.2 × 10<sup>5</sup>. μ = −kT ln(3.2 × 10<sup>5</sup>) ≈ −0.0259 eV × 12.7 ≈ −0.33 eV.'],
['chemical potential','At 300 K, the density of an ideal gas is doubled at fixed temperature. By how much, in meV, does its chemical potential rise? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',K(8.617e-5*300*ln(2)*1000),'μ = −kT ln(V/(N v<sub>Q</sub>)), so Δμ = kT ln 2 ≈ 25.9 meV × 0.693 ≈ 17.9 meV. Particles drift from high μ to low μ, here from dense to thin.'],
['chemical potential,thermodynamic identity','With <i>S</i> and <i>V</i> fixed, 1.0 × 10<sup>20</sup> particles are added to a system whose chemical potential is −0.30 eV. By how much, in joules, does its energy change? Use 1 eV = 1.602 × 10<sup>−19</sup> J.',K(1e20*-.3*1.602e-19),'dU = T dS − P dV + μ dN = μ ΔN = −0.30 × 1.602 × 10<sup>−19</sup> × 10<sup>20</sup> ≈ −4.81 J.']],
g:[
['chemical potential','Chemical potential and density',()=>{const r=R(11,100)/10,T=R(100,600),d=8.617e-5*T*ln(r)*1000;
  return{q:`The density of an ideal gas is multiplied by ${r} at a fixed temperature of ${T} K. By how much, in meV, does its chemical potential rise? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(d),ex:`μ = −kT ln(V/(N v<sub>Q</sub>)), so Δμ = kT ln ${r} = ${sg(8.617e-5*T*1000,4)} meV × ${sg(ln(r),4)} = ${sg(d)} meV.`}}],
['chemical potential,thermodynamic identity','Energy brought by particles',()=>{const m=R(1,9),e=R(18,22),mu=-R(1,60)/100,U=m*10**e*mu*1.602e-19;
  return{q:`With entropy and volume fixed, ${m} × 10<sup>${e}</sup> particles are added to a system whose chemical potential is ${M(mu)} eV. By how much, in joules, does its energy change? Use 1 eV = 1.602 × 10<sup>−19</sup> J.`,a:K(U),ex:`dU = μ dN = ${M(mu)} × 1.602 × 10<sup>−19</sup> × ${m} × 10<sup>${e}</sup> = ${sg(U)} J.`}}]]});
// ---- Chapter 4: Engines and refrigerators ----
SECS.push(
{id:'4.1',t:'Heat engines',
q:[
['heat engines','An engine absorbs 1000 J of heat and gives off 600 J of waste heat each cycle. What is its efficiency, in percent?',K(40),'W = Q<sub>h</sub> − Q<sub>c</sub> = 400 J, and e = W/Q<sub>h</sub> = 40%.'],
['carnot efficiency,heat engines','A Carnot engine runs between 500 K and 300 K and does 200 J of work per cycle. How much heat, in joules, does it absorb per cycle?',K(500),'e = 1 − 300/500 = 0.40, so Q<sub>h</sub> = W/e = 500 J (and 300 J goes to the cold reservoir).'],
['carnot efficiency,heat engines','A power plant runs between 600 K and 300 K at 70% of the Carnot efficiency, and delivers 1000 MW of work. At what rate, in MW, does it give off waste heat?',K(1000/(.7*.5)-1000),'e = 0.70 × (1 − 300/600) = 0.35, so it takes in 1000/0.35 ≈ 2860 MW and gives off 2860 − 1000 ≈ 1860 MW, almost twice what it delivers.']],
g:[
['carnot efficiency,entropy','Carnot limit',()=>{let c=R(2,4)*100,h=c+R(1,6)*100;return{q:`What is the maximum efficiency, in percent, of an engine running between ${h} K and ${c} K?`,a:{n:(1-c/h)*100,tol:.6,show:((1-c/h)*100).toFixed(1)},ex:`1 − ${c}/${h} = ${((1-c/h)*100).toFixed(1)}%.`}}],
['heat engines','Waste heat of an engine',()=>{const Q=R(5,100)*100,e=R(10,60),Qc=Q*(1-e/100);
  return{q:`An engine of efficiency ${e}% absorbs ${Q} J of heat per cycle. How much heat, in joules, does it give off per cycle?`,a:K(Qc),ex:`W = eQ<sub>h</sub> = ${sg(e/100*Q)} J, and energy conservation gives Q<sub>c</sub> = Q<sub>h</sub> − W = ${sg(Qc)} J.`}}],
['carnot efficiency','Cold reservoir for an efficiency',()=>{const T=R(4,12)*100,e=R(10,70),Tc=T*(1-e/100);
  return{q:`A Carnot engine takes heat from a reservoir at ${T} K and has efficiency ${e}%. What is the temperature of its cold reservoir, in kelvin?`,a:K(Tc),ex:`e = 1 − T<sub>c</sub>/T<sub>h</sub>, so T<sub>c</sub> = ${T} × (1 − ${e/100}) = ${sg(Tc)} K.`}}]]},

{id:'4.2',t:'Refrigerators',
q:[
['coefficient of performance,refrigerators','What is the coefficient of performance of a Carnot refrigerator keeping its inside at 255 K in a 300 K kitchen?',K(255/45),'COP = Q<sub>c</sub>/W = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>) = 255/45 ≈ 5.67.'],
['refrigerators','A refrigerator removes 300 J of heat from its inside per cycle, using 100 J of work. How much heat, in joules, does it give off into the kitchen per cycle?',K(400),'Q<sub>h</sub> = Q<sub>c</sub> + W = 400 J. A refrigerator always heats the room by more than it cools its inside.'],
['coefficient of performance','A Carnot heat pump warms a house at 295 K from outdoor air at 270 K. How many joules of heat does it deliver per joule of work?',K(295/25),'Q<sub>h</sub>/W = T<sub>h</sub>/(T<sub>h</sub> − T<sub>c</sub>) = 295/25 = 11.8, far better than an electric heater\'s 1.']],
g:[
['coefficient of performance,refrigerators','Carnot coefficient of performance',()=>{const c=R(230,280),h=c+R(10,60),p=c/(h-c);
  return{q:`What is the coefficient of performance of a Carnot refrigerator working between ${c} K and ${h} K?`,a:K(p),ex:`COP = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>) = ${c}/${h-c} = ${sg(p)}.`}}],
['refrigerators,latent heat','Work to freeze water',()=>{const m=R(1,30)/10,h=R(290,320),W=m*334*(h-273)/273;
  return{q:`A Carnot refrigerator freezes ${m} kg of water already at 273 K, giving its heat to a room at ${h} K. How much work, in kJ, does it need? Use <i>L</i> = 334 kJ/kg.`,a:K(W),ex:`Q<sub>c</sub> = mL = ${sg(m*334)} kJ and COP = 273/${h-273}, so W = Q<sub>c</sub>/COP = ${sg(W)} kJ.`}}]]},

{id:'4.3',t:'Real heat engines',
q:[
['otto cycle,heat engines','What is the efficiency, in percent, of an ideal Otto cycle with compression ratio 8 and γ = 1.40?',K(100*(1-8**-.4)),'e = 1 − (V₂/V₁)<sup>γ−1</sup> = 1 − 8<sup>−0.40</sup> ≈ 56.5%. Real car engines manage about half that.'],
['otto cycle','What compression ratio gives an ideal Otto cycle (γ = 1.40) an efficiency of 60%?',K(2.5**2.5),'1 − r<sup>−0.40</sup> = 0.60 gives r<sup>0.40</sup> = 2.5, so r = 2.5<sup>2.5</sup> ≈ 9.9.'],
['heat engines','In a steam power plant each kilogram of water takes in 2800 kJ of heat in the boiler and gives off 1810 kJ in the condenser; the pump\'s work is negligible. What is the plant\'s efficiency, in percent?',K(100*(1-1810/2800)),'e = 1 − Q<sub>c</sub>/Q<sub>h</sub> = 1 − 1810/2800 ≈ 35.4%. In terms of enthalpies, e = 1 − (H₄ − H₁)/(H₃ − H₂).']],
g:[
['otto cycle,heat engines','Otto efficiency',()=>{const r=R(4,12),g=pk([1.4,1.35,1.3]),e=100*(1-r**(1-g));
  return{q:`What is the efficiency, in percent, of an ideal Otto cycle with compression ratio ${r} and γ = ${g}?`,a:K(e),ex:`e = 1 − r<sup>1−γ</sup> = 1 − ${r}<sup>−${sg(g-1)}</sup> = ${sg(e)}%.`}}],
['otto cycle,adiabatic processes','End of the compression stroke',()=>{const T=R(280,350),r=R(5,12),T2=T*r**.4;
  return{q:`In an ideal Otto engine (γ = 1.40), the air-fuel mixture enters at ${T} K and is compressed adiabatically by a ratio of ${r}. What is its temperature, in kelvin, just before ignition?`,a:K(T2),ex:`TV<sup>γ−1</sup> stays constant: T₂ = ${T} × ${r}<sup>0.40</sup> = ${sg(T2)} K.`}}]]},

{id:'4.4',t:'Real refrigerators',
q:[
['throttling,enthalpy','A refrigerant enters a throttling valve as liquid with enthalpy 100 kJ/kg. It leaves as a mix in which the liquid has 50 kJ/kg and the vapour 250 kJ/kg. What fraction of it has turned to vapour?',K(.25),'Enthalpy is the same on both sides of the throttle: 100 = (1 − x)50 + x·250, so x = 50/200 = 0.25.'],
['coefficient of performance,refrigerators','In a refrigerator\'s cycle each kilogram of refrigerant absorbs 150 kJ in the evaporator and the compressor does 40 kJ of work on it. What is the coefficient of performance?',K(3.75),'COP = Q<sub>c</sub>/W = 150/40 = 3.75.'],
['throttling,enthalpy','When a fluid is pushed slowly through a throttling valve (a porous plug) with no heat flow, which of its properties is the same after the valve as before? Give its name in one word.',{w:['enthalpy','h','its enthalpy']},'ΔU = Q + W with Q = 0 and W = P<sub>i</sub>V<sub>i</sub> − P<sub>f</sub>V<sub>f</sub>, so U<sub>i</sub> + P<sub>i</sub>V<sub>i</sub> = U<sub>f</sub> + P<sub>f</sub>V<sub>f</sub>: the enthalpy H is conserved.']],
g:[
['throttling,enthalpy','Vapour fraction after throttling',()=>{const l=R(20,80),g=R(200,280),h=R(l+10,g-10),x=(h-l)/(g-l);
  return{q:`Liquid refrigerant with enthalpy ${h} kJ/kg passes through a throttling valve. Afterwards the liquid part has ${l} kJ/kg and the vapour part ${g} kJ/kg. What fraction has turned to vapour?`,a:K(x),ex:`H is conserved: ${h} = (1 − x)${l} + x·${g}, so x = (${h} − ${l})/(${g} − ${l}) = ${sg(x)}.`}}],
['coefficient of performance,enthalpy','Refrigerator COP from enthalpies',()=>{const H3=R(50,110),H1=R(220,260),H2=H1+R(20,60),p=(H1-H3)/(H2-H1);
  return{q:`In a refrigerator, the refrigerant has enthalpy ${H1} kJ/kg leaving the evaporator, ${H2} kJ/kg leaving the compressor and ${H3} kJ/kg leaving the condenser (and the same entering the evaporator, since throttling keeps H). What is the coefficient of performance?`,a:K(p),ex:`The evaporator absorbs Q<sub>c</sub> = H₁ − H₄ = ${H1} − ${H3} = ${H1-H3} kJ/kg, and the compressor does W = H₂ − H₁ = ${H2-H1} kJ/kg. COP = ${sg(p)}.`}}]]});

// ---- Chapter 6: Boltzmann statistics (to 6.4) ----
SECS.push(
{id:'6.1',t:'The Boltzmann factor',
q:[
['boltzmann factor','Two states of an atom differ in energy by 0.10 eV. At 300 K, what is the probability of the higher state divided by that of the lower? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',K(ex(-.1/(8.617e-5*300))),'P(s₂)/P(s₁) = e<sup>−ΔE/kT</sup> = e<sup>−0.10/0.02585</sup> = e<sup>−3.87</sup> ≈ 0.0209.'],
['boltzmann factor,degeneracy','In hydrogen, the first excited level (4 states, ignoring spin) is 10.2 eV above the ground state (1 state). At the Sun\'s surface, 5800 K, how many atoms are in the excited level per ground-state atom, in units of 10<sup>−9</sup>? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',K(4*ex(-10.2/(8.617e-5*5800))*1e9),'4 × e<sup>−10.2/(8.617 × 10<sup>−5</sup> × 5800)</sup> = 4 × e<sup>−20.4</sup> ≈ 5.5 × 10<sup>−9</sup>. Each state gets its own Boltzmann factor, so the 4 states count four times.'],
['boltzmann factor','At what temperature, in kelvin, is the ratio of populations of two states 0.10 eV apart equal to 1/<i>e</i>? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',K(.1/8.617e-5),'e<sup>−ΔE/kT</sup> = e<sup>−1</sup> when kT = ΔE: T = 0.10/8.617 × 10<sup>−5</sup> ≈ 1160 K.'],
['boltzmann factor,ideal gas law','Treat the atmosphere as isothermal at 280 K. Using the Boltzmann factor e<sup>−<i>mgh</i>/<i>kT</i></sup>, what is the density of N₂ (molecular mass 4.65 × 10<sup>−26</sup> kg) at 8.0 km, as a fraction of its density at sea level? Use <i>g</i> = 9.8 m/s² and <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(ex(-4.65e-26*9.8*8000/(1.381e-23*280))),'mgh = 4.65 × 10<sup>−26</sup> × 9.8 × 8000 ≈ 3.65 × 10<sup>−21</sup> J and kT ≈ 3.87 × 10<sup>−21</sup> J, so the fraction is e<sup>−0.943</sup> ≈ 0.39.']],
g:[
['boltzmann factor','Ratio of Boltzmann factors',()=>{const E=R(5,200);let T=R(100,1000);while(E/1000/(8.617e-5*T)>6)T=R(100,1000);const r=ex(-E/1000/(8.617e-5*T));
  return{q:`Two states differ in energy by ${E} meV. At ${T} K, what is the probability of the higher state divided by that of the lower? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(r),ex:`kT = ${sg(8.617e-5*T*1000,4)} meV, and e<sup>−ΔE/kT</sup> = e<sup>−${sg(E/1000/(8.617e-5*T),4)}</sup> = ${sg(r)}.`}}],
['boltzmann factor,partition function','Upper level of a two-level system',()=>{const E=R(5,100);let T=R(50,600);while(E/1000/(8.617e-5*T)>6)T=R(50,600);const p=1/(1+ex(E/1000/(8.617e-5*T)));
  return{q:`A system has just two states, ${E} meV apart. At ${T} K, what is the probability that it is in the upper one? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(p),ex:`Z = 1 + e<sup>−ΔE/kT</sup>, so P(upper) = e<sup>−ΔE/kT</sup>/Z = 1/(1 + e<sup>ΔE/kT</sup>) = 1/(1 + e<sup>${sg(E/1000/(8.617e-5*T),4)}</sup>) = ${sg(p)}.`}}],
['boltzmann factor','Temperature for a population ratio',()=>{const E=R(5,200),r=pk([.5,.25,.2,.1,.05,.01]),T=E/1000/(8.617e-5*ln(1/r));
  return{q:`At what temperature, in kelvin, is a state ${E} meV above another ${r} times as probable as it? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(T),ex:`e<sup>−ΔE/kT</sup> = ${r} gives kT = ΔE/ln(1/${r}), so T = ${E/1000}/(8.617 × 10<sup>−5</sup> × ${sg(ln(1/r),4)}) = ${sg(T)} K.`}}]]},

{id:'6.2',t:'Average values',
q:[
['average energy,partition function','A system has two states, of energy 0 and ε. When ε/<i>kT</i> = 1, what is its average energy, in units of ε?',K(ex(-1)/(1+ex(-1))),'Ē = Σ E e<sup>−E/kT</sup>/Z = εe<sup>−1</sup>/(1 + e<sup>−1</sup>) ≈ 0.269ε.'],
['partition function','An atom has states of energy 0, 0.020 eV and 0.040 eV. What is its partition function at 300 K? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',(()=>{const t=8.617e-5*300;return K(1+ex(-.02/t)+ex(-.04/t))})(),'kT = 0.02585 eV, so Z = 1 + e<sup>−0.774</sup> + e<sup>−1.547</sup> ≈ 1 + 0.461 + 0.213 = 1.67.'],
['average energy','A quantum harmonic oscillator has on average <i>n̄</i> = 1/(<i>e</i><sup>ε/<i>kT</i></sup> − 1) units of energy ε. What is <i>n̄</i> when ε/<i>kT</i> = 2?',K(1/(ex(2)-1)),'1/(e² − 1) ≈ 0.157. When kT ≫ ε it tends to kT/ε, the equipartition value.']],
g:[
['average energy,partition function','Average energy of a two-level system',()=>{const e=R(5,100);let T=R(50,600);while(e/1000/(8.617e-5*T)>5)T=R(50,600);const x=e/1000/(8.617e-5*T),E=e/(ex(x)+1);
  return{q:`A system has two states, of energy 0 and ${e} meV. What is its average energy, in meV, at ${T} K? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(E),ex:`Ē = εe<sup>−ε/kT</sup>/(1 + e<sup>−ε/kT</sup>) = ε/(e<sup>ε/kT</sup> + 1) with ε/kT = ${sg(x,4)}: ${sg(E)} meV.`}}],
['partition function','Partition function of three states',()=>{const a=R(5,50),b=a+R(5,50),T=R(50,600),t=8.617e-5*T*1000,Z=1+ex(-a/t)+ex(-b/t);
  return{q:`A system has three states, of energy 0, ${a} meV and ${b} meV. What is its partition function at ${T} K? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.`,a:K(Z),ex:`kT = ${sg(t,4)} meV. Z = 1 + e<sup>−${sg(a/t,4)}</sup> + e<sup>−${sg(b/t,4)}</sup> = ${sg(Z)}.`}}]]},

{id:'6.3',t:'The equipartition theorem',
q:[
['equipartition','A dust grain of mass 1.0 × 10<sup>−15</sup> kg floats in air at 300 K. By equipartition, what is the rms of its velocity along one axis, in mm/s? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(sq(1.381e-23*300/1e-15)*1000),'½m⟨v<sub>x</sub>²⟩ = ½kT, so v<sub>x,rms</sub> = √(kT/m) = √(4.14 × 10<sup>−21</sup>/10<sup>−15</sup>) ≈ 2.0 × 10<sup>−3</sup> m/s: Brownian motion.'],
['equipartition,heat capacity','At high temperature a diatomic molecule also vibrates, adding two quadratic degrees of freedom to the five it has at room temperature. What is the molar heat capacity at constant volume, in J/(mol·K)? Use <i>R</i> = 8.31 J/(mol·K).',K(3.5*8.31),'f = 7, so C<sub>V</sub> = (7/2)R ≈ 29.1 J/(mol·K).'],
['equipartition','A tiny mirror hangs from a fibre with torsion constant 1.0 × 10<sup>−13</sup> N·m/rad at 300 K. By equipartition, what is the rms angle through which it jiggles, in milliradians? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(sq(1.381e-23*300/1e-13)*1000),'½κ⟨θ²⟩ = ½kT, so θ<sub>rms</sub> = √(kT/κ) = √(4.14 × 10<sup>−21</sup>/10<sup>−13</sup>) ≈ 0.20 mrad.']],
g:[
['equipartition','Thermal motion of a small particle',()=>{const m=R(1,9),e=R(14,18),T=R(250,350),v=sq(1.381e-23*T/(m*10**-e))*1000;
  return{q:`A particle of mass ${m} × 10<sup>−${e}</sup> kg is in a fluid at ${T} K. By equipartition, what is the rms of its velocity along one axis, in mm/s? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.`,a:K(v),ex:`½m⟨v<sub>x</sub>²⟩ = ½kT, so v<sub>x,rms</sub> = √(kT/m) = √(${sci(1.381e-23*T)} J/${m} × 10<sup>−${e}</sup> kg) = ${sg(v)} mm/s.`}}],
['equipartition,heat capacity','Heat capacity from degrees of freedom',()=>{const f=R(3,12),c=f/2*8.31;
  return{q:`Each molecule of a gas has ${f} active quadratic degrees of freedom. What is its molar heat capacity at constant volume, in J/(mol·K)? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(c),ex:`Each degree of freedom holds ½kT per molecule, ½RT per mole, so C<sub>V</sub> = (${f}/2)R = ${sg(c)} J/(mol·K).`}}]]},

{id:'6.4',t:'The Maxwell speed distribution',
q:[
['maxwell distribution','What is the most probable speed, in m/s, of nitrogen molecules (28.0 g/mol) at 300 K? Use <i>R</i> = 8.31 J/(mol·K).',K(sq(2*8.31*300/.028)),'The peak of the Maxwell distribution is at v<sub>max</sub> = √(2kT/m) = √(2RT/M) ≈ 422 m/s.'],
['maxwell distribution','For any gas, what is the ratio of the rms speed to the most probable speed?',K(sq(1.5)),'√(3kT/m)/√(2kT/m) = √1.5 ≈ 1.22. The long tail of fast molecules pulls the rms (and the mean, 1.13 times) above the peak.'],
['maxwell distribution,kinetic theory','What is the average speed, in m/s, of helium atoms (4.0 g/mol) at 300 K? Use <i>R</i> = 8.31 J/(mol·K).',K(sq(8*8.31*300/(PI*.004))),'v̄ = √(8kT/(πm)) = √(8RT/(πM)) ≈ 1260 m/s.']],
g:[
['maxwell distribution,kinetic theory','Speeds of a gas',()=>{const g=pk([['helium',4],['nitrogen',28],['oxygen',32],['argon',40],['hydrogen',2],['xenon',131]]),T=R(100,1000),k=R(0,2),f=[2,8/PI,3][k],v=sq(f*8.31*T/(g[1]/1000)),nm=['most probable speed','average speed','rms speed'][k];
  return{q:`What is the ${nm}, in m/s, of ${g[0]} (${g[1]} g/mol) at ${T} K? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(v),ex:`${['v<sub>max</sub> = √(2RT/M)','v̄ = √(8RT/(πM))','v<sub>rms</sub> = √(3RT/M)'][k]} = ${sg(v)} m/s.`}}],
['maxwell distribution,kinetic theory','Temperature for an rms speed',()=>{const g=pk([['helium',4],['nitrogen',28],['oxygen',32],['hydrogen',2]]),v=R(2,30)*100,T=g[1]/1000*v*v/(3*8.31);
  return{q:`At what temperature, in kelvin, is the rms speed of ${g[0]} (${g[1]} g/mol) ${v} m/s? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(T),ex:`v<sub>rms</sub> = √(3RT/M), so T = Mv²/(3R) = ${g[1]/1000} × ${v}²/(3 × 8.31) = ${sg(T)} K.`}}]]});
// ---- Final exam: none of these appears in a quiz ----
const FIN={q:[
['thermal expansion','A mercury thermometer has a bulb of 0.20 cm³ feeding a capillary 0.10 mm across. Mercury\'s volume expansion coefficient is 1.8 × 10<sup>−4</sup> K<sup>−1</sup> (ignore the glass). How far, in mm, does the thread move for each kelvin?',K(.2e3*1.8e-4/(PI*.05**2)),'ΔV = βVΔT = 1.8 × 10<sup>−4</sup> × 200 mm³ = 0.036 mm³ per kelvin, spread along a tube of cross-section π(0.050 mm)² = 0.00785 mm²: about 4.6 mm per kelvin.'],
['kinetic theory','At what temperature, in kelvin, would the rms speed of hydrogen molecules (2.0 g/mol) equal Earth\'s escape speed, 11.2 km/s? Use <i>R</i> = 8.31 J/(mol·K).',K(.002*11200**2/(3*8.31)),'T = Mv²/(3R) = 0.0020 × 11 200²/(3 × 8.31) ≈ 10 100 K. Far below that, the fast tail of the distribution still lets hydrogen leak away over billions of years.'],
['equipartition,heat capacity','How much heat, in joules, warms 1.00 mol of a diatomic gas at room temperature by 10 K in a rigid container? Use <i>R</i> = 8.31 J/(mol·K).',K(2.5*8.31*10),'No work is done at fixed volume, so Q = ΔU = (5/2)nRΔT ≈ 208 J.'],
['first law,heat capacity','1.00 mol of a monatomic ideal gas at 1 atm is heated from 300 K to 400 K at constant pressure. How much work, in joules, does the gas do on its surroundings? Use <i>R</i> = 8.31 J/(mol·K).',K(8.31*100),'W<sub>by</sub> = PΔV = nRΔT = 831 J. Of the 2080 J of heat, (3/2)nRΔT = 1250 J stays as energy.'],
['heat conduction,thermal conductivity','A wall is 10 cm of brick (<i>k</i><sub>t</sub> = 0.60 W/(m·K)) inside and 5.0 cm of foam (<i>k</i><sub>t</sub> = 0.040 W/(m·K)) outside. The inside face is at 20 °C and the outside face at 0 °C. What is the temperature, in °C, where the brick meets the foam?',(()=>{const q=20/(.1/.6+.05/.04);return K(20-q*.1/.6)})(),'The same heat flux crosses both layers: q = 20/(0.167 + 1.25) ≈ 14.1 W/m². The brick drops q × 0.167 ≈ 2.4 K, so the joint is at about 17.6 °C. Most of the drop is across the insulation.'],
['interacting systems,einstein solid','Two Einstein solids of 2 oscillators each share 4 units of energy. What is the probability of the most likely macrostate, if every microstate is equally likely?',K(9/35),'Ω(2, q) = q + 1, so the splits qA = 0…4 have 1·5, 2·4, 3·3, 4·2, 5·1 = 5, 8, 9, 8, 5 microstates, 35 in all. The most likely, qA = 2, has probability 9/35 ≈ 0.257.'],
['stirling approximation,large numbers','How many digits does 1000! have?',Z(2568),'log₁₀ 1000! ≈ (1000 ln 1000 − 1000 + ½ ln(2000π))/ln 10 ≈ (5907.76 − 1000 + 4.37)/2.3026 ≈ 2567.6, so 1000! has 2568 digits.'],
['entropy,ideal gas multiplicity','The temperature of 1.00 mol of a monatomic ideal gas is doubled at constant volume. By how much, in J/K, does its entropy rise? Use <i>R</i> = 8.31 J/(mol·K).',K(1.5*8.31*ln(2)),'Ω ∝ U<sup>3N/2</sup> and U ∝ T, so ΔS = (3/2)Nk ln 2 = (3/2)R ln 2 ≈ 8.64 J/K. Integrating C<sub>V</sub> dT/T gives the same.'],
['entropy and heat,second law','A 1.0 kg copper block (<i>c</i> = 385 J/(kg·K)) at 373 K is dropped into a large lake at 283 K. By how much, in J/K, does the entropy of the block and the lake rise once they reach equilibrium?',K(385*ln(283/373)+385*90/283),'Block: mc ln(283/373) ≈ −106.3 J/K. Lake: it takes in Q = 385 × 90 J at 283 K, +122.4 J/K. Total ≈ +16.1 J/K.'],
['paramagnetism,two-state systems','Electron dipoles (μ = 5.79 × 10<sup>−5</sup> eV/T) sit in a 2.0 T field. At what temperature, in kelvin, do 75% of them point along the field? Use <i>k</i> = 8.617 × 10<sup>−5</sup> eV/K.',K(5.79e-5*2/(8.617e-5*ln(3)/2)),'N<sub>↑</sub>/N = 1/(1 + e<sup>−2x</sup>) = 0.75 gives e<sup>−2x</sup> = 1/3, x = μB/kT = ½ ln 3 ≈ 0.549. So T = μB/(0.549k) ≈ 2.45 K: cold indeed.'],
['chemical potential,boltzmann factor','In an isothermal atmosphere at 300 K, diffusive equilibrium needs the total chemical potential, −<i>kT</i> ln(<i>V</i>/(<i>N v<sub>Q</sub></i>)) + <i>mgh</i>, to be the same at every height. What is the density of N₂ (molecular mass 4.65 × 10<sup>−26</sup> kg) at 2000 m, as a fraction of its density at sea level? Use <i>g</i> = 9.8 m/s² and <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(ex(-4.65e-26*9.8*2000/(1.381e-23*300))),'Equal μ means kT ln n(h) + mgh is constant, so n(h)/n(0) = e<sup>−mgh/kT</sup> = e<sup>−0.220</sup> ≈ 0.80, the same answer the Boltzmann factor gives.'],
['coefficient of performance,refrigerators','A freezer holds 250 K in a 300 K room, and heat leaks in at 50 W. What is the least electrical power, in watts, that can keep it cold?',K(50*50/250),'The best COP is 250/50 = 5, so it must do work at 50/5 = 10 W at least.'],
['otto cycle,adiabatic processes','In an ideal Otto engine (compression ratio 9, γ = 1.40), burning heats the compressed gas to 2000 K. What is its temperature, in kelvin, at the end of the power stroke?',K(2000/9**.4),'The expansion is adiabatic by the same ratio: T = 2000/9<sup>0.40</sup> ≈ 831 K. The exhaust leaves hot, which is where the waste heat goes.'],
['average energy,partition function','A system has three states, of energy 0, ε and 2ε. When <i>kT</i> = ε, what is its average energy, in units of ε?',K((ex(-1)+2*ex(-2))/(1+ex(-1)+ex(-2))),'Z = 1 + e<sup>−1</sup> + e<sup>−2</sup> ≈ 1.503, and Ē = (εe<sup>−1</sup> + 2εe<sup>−2</sup>)/Z ≈ 0.639ε/1.503 ≈ 0.425ε.'],
['equipartition','A simple pendulum 1.0 m long with a 1.0 g bob hangs in air at 300 K. Its potential energy for small angles is ½<i>mgL</i>θ². By equipartition, what is its rms angle, in units of 10<sup>−10</sup> rad? Use <i>g</i> = 9.8 m/s² and <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.',K(sq(1.381e-23*300/(.001*9.8*1))/1e-10),'½mgL⟨θ²⟩ = ½kT gives θ<sub>rms</sub> = √(kT/(mgL)) = √(4.14 × 10<sup>−21</sup>/0.0098) ≈ 6.5 × 10<sup>−10</sup> rad: thermal motion is invisible at this scale.']],
g:[
['ideal gas law','Mass of the air in a room',()=>{const L=R(3,8),W=R(3,6),H=R(25,35)/10,T=R(-5,30),V=L*W*H,m=1.013e5*V*.029/(8.31*(T+273.15));
  return{q:`A room is ${L} m × ${W} m × ${H} m, full of air (0.029 kg/mol) at 1.013 × 10<sup>5</sup> Pa and ${M(T)} °C. What is the mass of the air, in kg? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(m),ex:`n = PV/(RT) = 1.013 × 10<sup>5</sup> × ${sg(V,4)}/(8.31 × ${sg(T+273.15,5)}) = ${sg(m/.029,4)} mol, so m = 0.029n = ${sg(m)} kg.`}}],
['compression work,adiabatic processes','Work in an adiabatic compression',()=>{const n=R(1,20)/10,T=R(250,350),r=R(2,10),T2=T*r**(2/3),W=1.5*n*8.31*(T2-T);
  return{q:`${n} mol of a monatomic ideal gas (γ = 5/3) at ${T} K is compressed adiabatically and slowly to 1/${r} of its volume. How much work, in joules, is done on it? Use <i>R</i> = 8.31 J/(mol·K).`,a:K(W),ex:`Q = 0, so W = ΔU = (3/2)nR(T<sub>f</sub> − T<sub>i</sub>). T<sub>f</sub> = ${T} × ${r}<sup>2/3</sup> = ${sg(T2,4)} K, so W = 1.5 × ${n} × 8.31 × ${sg(T2-T,4)} = ${sg(W)} J.`}}],
['latent heat,heat capacity','Ice into warm water',()=>{let mi,mw,T,f=-1;while(f<=1){mi=R(5,30)/100;mw=R(5,20)/10;T=R(40,90);f=(mw*4186*T-mi*334000)/((mi+mw)*4186)}
  return{q:`${mi} kg of ice at 0 °C is dropped into ${mw} kg of water at ${T} °C in an insulated container. What is the final temperature, in °C, once all the ice has melted? Use <i>L</i> = 334 kJ/kg and <i>c</i> = 4186 J/(kg·K).`,a:K(f),ex:`Heat lost by the warm water melts the ice and then warms the melt: ${mw}c(${T} − T) = ${mi}L + ${mi}cT, so T = (${mw} × 4186 × ${T} − ${mi} × 334 000)/(${sg(mi+mw)} × 4186) = ${sg(f)} °C.`}}],
['multiplicity,two-state systems','Flipping one more dipole',()=>{const N=R(10,200),n=R(1,N-2),r=(N-n)/(n+1);
  return{q:`A two-state paramagnet has ${N} dipoles, ${n} of them pointing up. One more dipole flips up. By what factor does the multiplicity change?`,a:K(r),ex:`Ω(N, n + 1)/Ω(N, n) = [N!/((n + 1)!(N − n − 1)!)]·[n!(N − n)!/N!] = (N − n)/(n + 1) = ${N-n}/${n+1} = ${sg(r)}.`}}],
['entropy','Multiplicity from an entropy change',()=>{const dS=R(1,100)/100,L=dS/1.381e-23/1e21;
  return{q:`A system's entropy rises by ${dS} J/K. By how much does ln Ω rise, in units of 10<sup>21</sup>? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.`,a:K(L),ex:`S = k ln Ω, so Δ(ln Ω) = ΔS/k = ${dS}/(1.381 × 10<sup>−23</sup>) = ${sg(L)} × 10<sup>21</sup>: Ω is multiplied by e to that power.`}}],
['temperature from entropy,einstein solid','Temperature of a hot Einstein solid',()=>{const N=R(1,9),e=R(22,23),U=+(N*10**e*1.381e-23*R(200,800)).toPrecision(3),T=U/(N*10**e*1.381e-23);
  return{q:`At high temperature an Einstein solid of ${N} × 10<sup>${e}</sup> oscillators has <i>S</i> = <i>Nk</i> ln <i>U</i> + (terms without <i>U</i>). Using 1/<i>T</i> = ∂<i>S</i>/∂<i>U</i>, what is its temperature, in kelvin, when it holds ${U} J? Use <i>k</i> = 1.381 × 10<sup>−23</sup> J/K.`,a:K(T),ex:`∂S/∂U = Nk/U = 1/T, so T = U/(Nk) = ${U}/(${N} × 10<sup>${e}</sup> × 1.381 × 10<sup>−23</sup>) = ${sg(T)} K.`}}],
['heat engines,entropy and heat','Entropy made by a real engine',()=>{const Th=R(5,9)*100,Tc=R(28,32)*10,Q=R(1,10)*1000,e=R(10,Math.floor(90*(1-Tc/Th)))/100,S=Q*(1-e)/Tc-Q/Th;
  return{q:`An engine takes ${Q} J of heat per cycle from a reservoir at ${Th} K, works at ${Math.round(e*100)}% efficiency and gives its waste heat to a reservoir at ${Tc} K. How much entropy, in J/K, does it create per cycle?`,a:K(S),ex:`Q<sub>c</sub> = ${sg(Q*(1-e),4)} J. The cold reservoir gains ${sg(Q*(1-e)/Tc,4)} J/K and the hot loses ${sg(Q/Th,4)} J/K, so ${sg(S)} J/K is created. A Carnot engine (${sg(100*(1-Tc/Th))}%) would create none.`}}],
['refrigerators,enthalpy','Refrigerant flow for a cooling power',()=>{const P=R(1,20)*50,H1=R(220,260),H4=R(50,110),m=P/(H1-H4);
  return{q:`A refrigerator must remove heat from its inside at ${P} W. The refrigerant enters the evaporator with enthalpy ${H4} kJ/kg and leaves it with ${H1} kJ/kg. How many grams of refrigerant per second must flow?`,a:K(m),ex:`Each kilogram absorbs H₁ − H₄ = ${H1-H4} kJ, so the flow is ${P} W/(${H1-H4} kJ/kg) = ${sg(m)} g/s.`}}],
['boltzmann factor,kinetic theory','Height at which the air thins by half',()=>{const g=pk([['nitrogen',28],['oxygen',32],['carbon dioxide',44],['helium',4]]),T=R(220,300),h=8.31*T*ln(2)/(g[1]/1000*9.8);
  return{q:`In an isothermal atmosphere at ${T} K, at what height, in km, has the density of ${g[0]} (${g[1]} g/mol) fallen to half its sea-level value? Use <i>R</i> = 8.31 J/(mol·K) and <i>g</i> = 9.8 m/s².`,a:K(h/1000),ex:`n ∝ e<sup>−mgh/kT</sup> = e<sup>−Mgh/RT</sup> = 1/2 gives h = RT ln 2/(Mg) = ${sg(h/1000)} km. Lighter gases thin out more slowly.`}}],
['maxwell distribution,kinetic theory','Speeds of two gases compared',()=>{const a=pk([['helium',4],['hydrogen',2],['nitrogen',28]]),b=pk([['oxygen',32],['argon',40],['carbon dioxide',44],['xenon',131]]),r=sq(b[1]/a[1]);
  return{q:`${a[0][0].toUpperCase()+a[0].slice(1)} (${a[1]} g/mol) and ${b[0]} (${b[1]} g/mol) are mixed at the same temperature. How many times the average speed of the ${b[0]} molecules is the average speed of the ${a[0]} molecules?`,a:K(r),ex:`Every Maxwell speed goes as √(T/M), so at equal T the ratio is √(${b[1]}/${a[1]}) = ${sg(r)}.`}}]]};
course('thm',{fresh:1,chs:{1:'Energy in thermal physics',2:'The second law',3:'Interactions and implications',4:'Engines and refrigerators',6:'Boltzmann statistics'},secs:SECS,fin:FIN});}
