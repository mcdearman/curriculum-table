// Nuclei, particles, cosmos, by the sections of OpenStax University Physics Volume 3, chapters 10 (Nuclear physics) and
// 11 (Particle physics and cosmology), with four sections on chapters of Weinberg's The First Three Minutes (ids W2 ...).
// Every answer is typed; the final exam's problems appear in no quiz. Physical answers pass within about 1%, so the
// constants given in each question (or any standard values) are fine.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−');
const pick=a=>a[R(0,a.length-1)];
const fr=(p,q)=>MATH.frac(p,q);
const F=(p,q)=>{const v=p/q;return{n:v,tol:Math.abs(v)*1.2e-3+1e-9,show:fr(p,q)}};
const D=(v,tol)=>({n:v,tol:tol??Math.abs(v)*1.2e-3+1e-9,show:M(+v.toFixed(4))});
// a physical value passing within rel (default 1%), shown to 3 significant figures (as a power of ten when large or small)
const sig=(v,k=3)=>{const a=Math.abs(v);if(a&&(a>=1e5||a<1e-3)){const e=Math.floor(Math.log10(a)),m=v/10**e;return`${M(+m.toFixed(k-1))} × 10<sup>${M(e)}</sup>`}return M(+v.toPrecision(k))};
const P=(v,rel=.01)=>({n:v,tol:Math.abs(v)*rel+1e-300,show:sig(v)});
const dec=(x,k=3)=>M(+(+x).toFixed(k));
// constants as OpenStax gives them
const U=931.5,MH=1.007825,MN=1.008665,ME=.000549,HC=1240,HBC=197.3,KB=8.617e-5;
const iso=(A,s)=>`<sup>${A}</sup>${s}`;
// nuclides: [symbol, name, Z, A, atomic mass in u]
const NUC=[['H','hydrogen',1,2,2.014102],['He','helium',2,4,4.002603],['Li','lithium',3,7,7.016003],['Be','beryllium',4,9,9.012183],['C','carbon',6,12,12],
  ['N','nitrogen',7,14,14.003074],['O','oxygen',8,16,15.994915],['Al','aluminium',13,27,26.981538],['Ca','calcium',20,40,39.962591],['Fe','iron',26,56,55.934936],
  ['Ni','nickel',28,62,61.928345],['Sn','tin',50,120,119.902202],['Au','gold',79,197,196.96657],['Pb','lead',82,208,207.976652],['U','uranium',92,235,235.04393],['U','uranium',92,238,238.050788]];
const BE=n=>(n[2]*MH+(n[3]-n[2])*MN-n[4])*U;

// ---- Chapter 10: Nuclear physics ----
SECS.push(
{id:'10.1',t:'Properties of nuclei',
q:[
['nuclear density,nuclear radius','Using <i>R</i> = <i>r</i><sub>0</sub><i>A</i><sup>1/3</sup> with <i>r</i><sub>0</sub> = 1.2 fm and a nucleon mass of 1.67 × 10<sup>−27</sup> kg, find the density of nuclear matter, in units of 10<sup>17</sup> kg/m<sup>3</sup>.',{n:2.3,tol:.05,show:'2.3'},'ρ = A m/((4/3)π r₀³A) = 1.67 × 10<sup>−27</sup>/((4/3)π(1.2 × 10<sup>−15</sup>)<sup>3</sup>) ≈ 2.3 × 10<sup>17</sup> kg/m<sup>3</sup>, the same for every nucleus, since the volume grows with A.'],
['isotopes,nuclear notation','Isotopes of an element have the same number of which particle in the nucleus? (one word)',{w:['protons','proton']},'Isotopes share Z, the number of protons (so the same chemistry), and differ in N, the number of neutrons.'],
['strong force','Which fundamental force holds protons and neutrons together in a nucleus, against the electric repulsion of the protons? (one word, as in "the ___ force")',{w:['strong','strong nuclear','nuclear','the strong']},'The strong nuclear force is attractive and much stronger than the Coulomb force at about 1 fm, but it has a very short range.']],
g:[
['nuclear notation','Neutrons in a nucleus',()=>{const n=pick(NUC),w=R(0,2);
  const [lab,a]=[['neutrons',n[3]-n[2]],['protons',n[2]],['nucleons',n[3]]][w];
  return{q:`How many ${lab} are in the nucleus ${iso(n[3],n[0])} (${n[1]}, <i>Z</i> = ${n[2]})?`,a,ex:`In <sup>A</sup>X, A = Z + N counts nucleons. Here Z = ${n[2]}, A = ${n[3]}, N = ${n[3]-n[2]}.`}}],
['nuclear radius','Radius of a nucleus',()=>{const n=pick(NUC),r=1.2*Math.cbrt(n[3]);
  return{q:`Find the radius of ${iso(n[3],n[0])}, in fm, using <i>R</i> = <i>r</i><sub>0</sub><i>A</i><sup>1/3</sup> with <i>r</i><sub>0</sub> = 1.2 fm.`,a:P(r),ex:`R = 1.2 × ${n[3]}<sup>1/3</sup> = 1.2 × ${dec(Math.cbrt(n[3]),3)} = ${dec(r,2)} fm.`}}],
['nuclear radius','Comparing nuclear sizes',()=>{const a=pick(NUC);let b=pick(NUC);while(b[3]===a[3])b=pick(NUC);const v=Math.cbrt(a[3]/b[3]),k=R(0,1);
  return k?{q:`What is the ratio of the radius of ${iso(a[3],a[0])} to that of ${iso(b[3],b[0])}? Give a decimal to 3 places.`,a:D(v,1.5e-3),ex:`R ∝ A<sup>1/3</sup>: (${a[3]}/${b[3]})<sup>1/3</sup> = ${dec(v,4)}.`}
   :{q:`What is the ratio of the volume of ${iso(a[3],a[0])} to that of ${iso(b[3],b[0])}? Give a fraction or a decimal.`,a:{n:a[3]/b[3],tol:a[3]/b[3]*1.2e-3,show:fr(a[3],b[3])},ex:`R ∝ A<sup>1/3</sup>, so the volume ∝ A: ${fr(a[3],b[3])}. Nucleons are packed at a constant density.`}}]]},

{id:'10.2',t:'Nuclear binding energy',
q:[
['nuclear binding energy,mass-energy','Two <sup>2</sup>H nuclei (binding energy 2.22 MeV each) fuse into <sup>4</sup>He (binding energy 28.30 MeV). How much energy is released, in MeV?',{n:23.86,tol:.1,show:'23.86'},'The product is more tightly bound: 28.30 − 2 × 2.22 = 23.86 MeV is released, and the helium has correspondingly less mass, by E = mc².','cos-1w7td0s'],
['nuclear binding energy','The binding energy per nucleon peaks near which element? (name or symbol)',{w:['iron','fe','nickel','ni','iron-56','fe-56','nickel-62','ni-62']},'The curve peaks near A ≈ 56–62 (iron and nickel). Lighter nuclei gain energy by fusing towards the peak and heavier ones by splitting towards it.'],
['mass-energy','What is the energy equivalent of 1 u (atomic mass unit), in MeV?',{n:931.5,tol:.3,show:'931.5'},'1 u = 1.6605 × 10<sup>−27</sup> kg, and mc<sup>2</sup> = 1.4924 × 10<sup>−10</sup> J = 931.5 MeV.']],
g:[
['nuclear binding energy,mass defect','Binding energy of a nucleus',()=>{let n=pick(NUC);while(n[3]<4)n=pick(NUC);const b=BE(n),per=R(0,1);
  return{q:`The atomic mass of ${iso(n[3],n[0])} (<i>Z</i> = ${n[2]}) is ${n[4]} u. Using <i>m</i>(<sup>1</sup>H) = ${MH} u, <i>m<sub>n</sub></i> = ${MN} u and 1 u = ${U} MeV/<i>c</i><sup>2</sup>, find the binding energy ${per?'per nucleon':'of the nucleus'}, in MeV.`,a:P(per?b/n[3]:b,.005),
  ex:`Δm = ${n[2]} × ${MH} + ${n[3]-n[2]} × ${MN} − ${n[4]} = ${dec(b/U,6)} u (hydrogen atoms carry the electrons' masses). BE = ${dec(b/U,6)} × ${U} = ${dec(b,2)} MeV${per?`, or ${dec(b/n[3],3)} MeV per nucleon`:''}.`}}],
['mass defect,mass-energy','Energy from a mass defect',()=>{const dm=R(5,400)/10000;
  return{q:`A nuclear process loses ${dm} u of mass. How much energy is released, in MeV? (1 u = ${U} MeV/<i>c</i><sup>2</sup>)`,a:P(dm*U,.005),ex:`E = Δm c<sup>2</sup> = ${dm} × ${U} = ${dec(dm*U,2)} MeV.`}}],
['nuclear binding energy','Which is more tightly bound?',()=>{const a=pick(NUC.filter(n=>n[3]>4));let b=pick(NUC.filter(n=>n[3]>4));while(b[0]===a[0])b=pick(NUC.filter(n=>n[3]>4));const x=BE(a)/a[3],y=BE(b)/b[3];
  return{q:`From the binding energies per nucleon, which is more tightly bound: ${iso(a[3],a[0])} (atomic mass ${a[4]} u) or ${iso(b[3],b[0])} (atomic mass ${b[4]} u)? Type the element's symbol. (<i>m</i>(<sup>1</sup>H) = ${MH} u, <i>m<sub>n</sub></i> = ${MN} u)`,a:{w:[x>y?a[0].toLowerCase():b[0].toLowerCase(),x>y?a[1]:b[1]]},
  ex:`BE/A is ${dec(x,3)} MeV for ${a[0]}-${a[3]} and ${dec(y,3)} MeV for ${b[0]}-${b[3]}, so ${x>y?a[0]:b[0]} is more tightly bound per nucleon.`}}]]},

{id:'10.3',t:'Radioactive decay',
q:[
['activity','How many becquerels are in one curie?',{n:3.7e10,tol:.01e10,show:'3.7 × 10¹⁰'},'1 Ci = 3.70 × 10<sup>10</sup> decays per second, roughly the activity of 1 g of radium-226. 1 Bq is one decay per second.'],
['half-life,exponential decay','An isotope has a half-life of 10 s. What is its mean lifetime τ = 1/λ, in s? Give a decimal to 2 places.',{n:10/Math.LN2,tol:.01,show:'14.43'},'λ = ln 2/T<sub>1/2</sub>, so τ = T<sub>1/2</sub>/ln 2 = 10/0.6931 = 14.43 s.']],
g:[
['half-life,exponential decay','Half-life',()=>{let k=R(2,5),h=R(3,30);return{q:`An isotope has a half-life of ${h} days. What percentage remains after ${h*k} days?`,a:100/2**k,tol:.1,ex:`${k} half-lives: 100/2<sup>${k}</sup> = ${100/2**k}%.`}}],
['exponential decay,half-life','Decay constant and decay time',()=>{const T=R(2,60),k=R(0,1);if(k)return{q:`An isotope has a half-life of ${T} hours. Find its decay constant λ, in h<sup>−1</sup>, to 4 decimal places.`,a:D(Math.LN2/T,Math.LN2/T*2e-3),ex:`λ = ln 2/T<sub>1/2</sub> = 0.6931/${T} = ${dec(Math.LN2/T,5)} h<sup>−1</sup>.`};
  const f=pick([[1,10],[1,3],[1,5],[3,10],[1,100],[2,3]]),t=T*Math.log2(f[1]/f[0]);
  return{q:`An isotope has a half-life of ${T} hours. How long, in hours, until only ${fr(f[0],f[1])} of a sample remains?`,a:P(t),ex:`N/N₀ = (1/2)<sup>t/T</sup>, so t = T log₂(N₀/N) = ${T} × log₂(${fr(f[1],f[0])}) = ${dec(t,2)} h.`}}],
['activity,exponential decay','Activity of a sample',()=>{const S=pick([['Ra',226,1600*3.156e7,'1600 years'],['Co',60,5.27*3.156e7,'5.27 years'],['I',131,8.02*86400,'8.02 days'],['C',14,5730*3.156e7,'5730 years'],['P',32,14.3*86400,'14.3 days']]),m=pick([1,2,5,10]),N=m*1e-6*6.022e23/S[1],A=Math.LN2/S[2]*N;
  return{q:`Find the activity, in Bq, of ${m} μg of ${iso(S[1],S[0])}, whose half-life is ${S[3]}. (Avogadro's number 6.022 × 10<sup>23</sup>; 1 year = 3.156 × 10<sup>7</sup> s; type a power of ten as, for example, 3.2e8.)`,a:P(A),
  ex:`N = ${m} × 10<sup>−6</sup> g × 6.022 × 10<sup>23</sup>/${S[1]} g = ${sig(N)} nuclei. λ = ln 2/T<sub>1/2</sub> = ${sig(Math.LN2/S[2])} s<sup>−1</sup>, so A = λN = ${sig(A)} Bq.`}}],
['carbon dating,exponential decay','Carbon dating',()=>{const r=pick([.9,.8,.75,.6,.5,.4,.3,.25,.1]),t=5730*Math.log2(1/r);
  return{q:`A piece of charcoal has a <sup>14</sup>C activity per gram ${r*100}% of that of living wood. How old is it, in years? (Half-life of <sup>14</sup>C: 5730 years.)`,a:P(t),ex:`A/A₀ = (1/2)<sup>t/5730</sup>, so t = 5730 log₂(1/${r}) = ${dec(t,0)} years.`}}]]},

{id:'10.4',t:'Nuclear reactions',
q:[
['conservation in reactions','In the reaction <sup>2</sup>H + <sup>3</sup>H → <sup>4</sup>He + X, what is the particle X? (one word)',{w:['neutron','a neutron','n']},'Nucleons: 2 + 3 = 4 + 1, and charge: 1 + 1 = 2 + 0. So X has A = 1, Z = 0: a neutron.'],
['conservation in reactions','Rutherford\'s reaction <sup>14</sup>N + <sup>4</sup>He → <sup>17</sup>O + X. What is X? (one word)',{w:['proton','a proton','p','hydrogen nucleus']},'A: 14 + 4 = 17 + 1, Z: 7 + 2 = 8 + 1. X has A = 1, Z = 1: a proton.']],
g:[
['radioactive decay','The daughter of a decay',()=>{const P0=pick([['U',92,238],['Ra',88,226],['Th',90,232],['Po',84,210],['C',6,14],['Co',27,60],['Na',11,22],['K',19,40],['Sr',38,90]]),t=pick(['alpha','beta-minus','beta-plus']);
  const d=t==='alpha'?[P0[1]-2,P0[2]-4]:t==='beta-minus'?[P0[1]+1,P0[2]]:[P0[1]-1,P0[2]];
  return{q:`${iso(P0[2],P0[0])} (<i>Z</i> = ${P0[1]}) undergoes ${t==='alpha'?'α':t==='beta-minus'?'β<sup>−</sup>':'β<sup>+</sup>'} decay. Give the daughter nucleus's <i>Z</i> and <i>A</i>, separated by a comma.`,a:{l:d},
  ex:t==='alpha'?'An α particle carries away 2 protons and 2 neutrons: Z − 2, A − 4.':t==='beta-minus'?'In β⁻ decay a neutron becomes a proton (n → p + e⁻ + ν̄): Z + 1, A unchanged.':'In β⁺ decay a proton becomes a neutron (p → n + e⁺ + ν): Z − 1, A unchanged.'}}],
['radioactive decay,conservation in reactions','Counting decays in a decay series',()=>{const S=pick([['U',92,238,'Pb',82,206],['Th',90,232,'Pb',82,208],['U',92,235,'Pb',82,207],['Ra',88,226,'Pb',82,206]]),a=(S[2]-S[5])/4,b=2*a-(S[1]-S[4]);
  return{q:`The decay series from ${iso(S[2],S[0])} (<i>Z</i> = ${S[1]}) ends at ${iso(S[5],S[3])} (<i>Z</i> = ${S[4]}) through α and β<sup>−</sup> decays only. How many α decays and how many β<sup>−</sup> decays occur? Give the two numbers, separated by a comma.`,a:{l:[a,b]},
  ex:`Only α changes A, by 4: (${S[2]} − ${S[5]})/4 = ${a} α decays. They lower Z by ${2*a}, but Z falls by only ${S[1]-S[4]}, so ${b} β<sup>−</sup> decays (each raising Z by 1) occur.`}}],
['q value,mass-energy','Energy released in a decay',()=>{const S=pick([['α','<sup>226</sup>Ra → <sup>222</sup>Rn + α',[226.02541],[222.017578,4.002603]],['α','<sup>210</sup>Po → <sup>206</sup>Pb + α',[209.982874],[205.974465,4.002603]],['α','<sup>238</sup>U → <sup>234</sup>Th + α',[238.050788],[234.043601,4.002603]],
  ['β','<sup>60</sup>Co → <sup>60</sup>Ni + e<sup>−</sup> + ν̄',[59.933817],[59.930786]],['β','<sup>14</sup>C → <sup>14</sup>N + e<sup>−</sup> + ν̄',[14.003242],[14.003074]],['β','<sup>3</sup>H → <sup>3</sup>He + e<sup>−</sup> + ν̄',[3.016049],[3.016029]]]),
  q=(S[2][0]-S[3].reduce((a,b)=>a+b,0))*U,kev=S[1].includes('<sup>3</sup>H');
  return{q:`Find the energy released (the <i>Q</i> value) in ${S[1]}, in ${kev?'keV':'MeV'}. Atomic masses: ${S[2][0]} u for the parent, ${S[3][0]} u for the daughter${S[3][1]?`, ${S[3][1]} u for <sup>4</sup>He`:''}; 1 u = ${U} MeV/<i>c</i><sup>2</sup>.`,a:P(kev?q*1000:q,.01),
  ex:`Q = (m<sub>parent</sub> − ${S[0]==='α'?'m<sub>daughter</sub> − m<sub>He</sub>':'m<sub>daughter</sub>'})c<sup>2</sup> with atomic masses${S[0]==='β'?' (the electron\'s mass is already counted in the daughter atom)':''}: ${dec(q/U,6)} u × ${U} = ${kev?dec(q*1000,1)+' keV':dec(q,3)+' MeV'}.`}}]]},

{id:'10.5',t:'Fission',
q:[
['fission,mass-energy','Find the energy released in <sup>235</sup>U + n → <sup>141</sup>Ba + <sup>92</sup>Kr + 3n, in MeV. Masses: <sup>235</sup>U 235.043930 u, <sup>141</sup>Ba 140.914411 u, <sup>92</sup>Kr 91.926156 u, n 1.008665 u; 1 u = 931.5 MeV/<i>c</i><sup>2</sup>.',{n:173.3,tol:1.5,show:'173'},'Δm = 235.043930 + 1.008665 − 140.914411 − 91.926156 − 3 × 1.008665 = 0.186033 u, and 0.186033 × 931.5 = 173 MeV.'],
['fission,mass-energy','A fission of <sup>235</sup>U releases about 200 MeV. What percentage of the mass of the uranium nucleus plus neutron (about 236 u, 1 u = 931.5 MeV/<i>c</i><sup>2</sup>) is converted to energy? Give a percentage to 2 significant figures.',{n:.091,tol:.003,show:'0.091'},'200/(236 × 931.5) = 9.1 × 10<sup>−4</sup>, about 0.09%. Small, but a million times more per kilogram than chemistry.'],
['fission','Which isotope of uranium undergoes fission with slow (thermal) neutrons? Give its mass number.',{n:235},'<sup>235</sup>U is fissile with slow neutrons; <sup>238</sup>U, 99.3% of natural uranium, needs fast neutrons, so reactor fuel is enriched in <sup>235</sup>U.']],
g:[
['fission,mass-energy','Energy from fissioning uranium',()=>{const g=pick([1,2,5,10,50]),E=g/235*6.022e23*200*1.602e-13/1e9;
  return{q:`If every nucleus in ${g} g of <sup>235</sup>U fissions, releasing 200 MeV each, how much energy is released, in GJ (10<sup>9</sup> J)? (1 MeV = 1.602 × 10<sup>−13</sup> J)`,a:P(E),
  ex:`N = ${g}/235 × 6.022 × 10<sup>23</sup> = ${sig(g/235*6.022e23)} nuclei; E = N × 200 MeV = ${sig(E*1e9)} J = ${dec(E,0)} GJ.`}}],
['chain reaction','Growth of a chain reaction',()=>{const k=pick([2,3]),g=R(3,10),n=R(1,5);
  return{q:`Each fission in a block of uranium causes on average ${k} more fissions. Starting from ${n} fission${n>1?'s':''}, how many fissions happen in generation ${g} (the starting one is generation 0)?`,a:n*k**g,ex:`Each generation multiplies by k = ${k}: ${n} × ${k}<sup>${g}</sup> = ${n*k**g}. A reactor keeps k = 1 exactly; a bomb needs k > 1.`}}],
['fission,chain reaction','Fissions in a power reactor',()=>{const Pw=pick([500,800,1000,1200]),eta=pick([.3,.33,.35]),r=Pw*1e6/eta/(200*1.602e-13);
  return{q:`A reactor delivers ${Pw} MW of electric power at an efficiency of ${eta*100}%. Each fission releases 200 MeV. How many fissions per second occur, in units of 10<sup>19</sup>?`,a:P(r/1e19),
  ex:`Thermal power ${Pw}/${eta} = ${dec(Pw/eta,0)} MW; one fission gives 3.204 × 10<sup>−11</sup> J, so ${sig(r)} fissions per second.`}}]]},

{id:'10.6',t:'Nuclear fusion',
q:[
['fusion,mass-energy','Find the energy released in <sup>2</sup>H + <sup>3</sup>H → <sup>4</sup>He + n, in MeV. Masses: <sup>2</sup>H 2.014102 u, <sup>3</sup>H 3.016049 u, <sup>4</sup>He 4.002603 u, n 1.008665 u; 1 u = 931.5 MeV/<i>c</i><sup>2</sup>.',{n:17.59,tol:.15,show:'17.6'},'Δm = 2.014102 + 3.016049 − 4.002603 − 1.008665 = 0.018883 u, so Q = 17.6 MeV, most of it carried by the neutron.'],
['fusion,mass-energy','The proton–proton chain in the Sun turns four <sup>1</sup>H atoms (1.007825 u each) into one <sup>4</sup>He atom (4.002603 u). How much energy is released in all, in MeV?',{n:26.73,tol:.2,show:'26.7'},'4 × 1.007825 − 4.002603 = 0.028697 u, and 0.028697 × 931.5 = 26.7 MeV, including the positron annihilations.'],
['coulomb barrier,fusion','Fusion needs very high temperatures because two nuclei must get over the ___ barrier before the strong force can act. Fill in the blank (one word).',{w:['coulomb','electrostatic','electric','coulombic']},'Both nuclei are positive. Only at temperatures of order 10<sup>7</sup>–10<sup>8</sup> K, with quantum tunnelling, do enough of them get close enough.']],
g:[
['coulomb barrier','Height of the Coulomb barrier',()=>{const S=pick([['two deuterons',1,1],['a proton and a deuteron',1,1],['two <sup>3</sup>He nuclei',2,2],['a deuteron and a <sup>12</sup>C nucleus',1,6],['two <sup>12</sup>C nuclei',6,6]]),r=pick([2,3,4,5,6]),E=1.44*S[1]*S[2]/r;
  return{q:`Find the electric potential energy of ${S[0]} with centres ${r} fm apart, in MeV. (<i>ke</i><sup>2</sup> = 1.44 MeV·fm)`,a:P(E,.01),ex:`U = kZ₁Z₂e<sup>2</sup>/r = 1.44 × ${S[1]} × ${S[2]}/${r} = ${dec(E,3)} MeV.`}}],
['fusion,coulomb barrier','Temperature for a thermal energy',()=>{const E=pick([1,2,5,10,15,20]),T=E*1000/KB/1e6;
  return{q:`At what temperature is <i>k</i><sub>B</sub><i>T</i> equal to ${E} keV? Give it in millions of kelvin. (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)`,a:P(T),ex:`T = E/k<sub>B</sub> = ${E*1000}/(8.617 × 10<sup>−5</sup>) = ${sig(T*1e6)} K.`}}],
['fusion,mass-energy','Mass lost by a star',()=>{const L=pick([1,2,5,10,.5]),dm=L*3.83e26/9e16/1e9;
  return{q:`A star shines with ${L===1?'the Sun\'s':L+' times the Sun\'s'} luminosity (the Sun: 3.83 × 10<sup>26</sup> W). How much mass does it turn into energy each second, in units of 10<sup>9</sup> kg? (<i>c</i> = 3.00 × 10<sup>8</sup> m/s)`,a:P(dm),ex:`dm/dt = L/c<sup>2</sup> = ${L} × 3.83 × 10<sup>26</sup>/(9.00 × 10<sup>16</sup>) = ${sig(dm*1e9)} kg/s.`}}]]},

{id:'10.7',t:'Medical applications and biological effects of nuclear radiation',
q:[
['annihilation','In PET scanning, a positron annihilates with an electron at rest, making two photons. What is the energy of each photon, in keV?',{n:511,tol:1},'Each photon carries one electron rest energy, m<sub>e</sub>c<sup>2</sup> = 511 keV, and they leave back to back.'],
['absorbed dose','How many grays is 1 rad?',{n:.01,tol:1e-5,show:'0.01'},'1 Gy = 1 J/kg = 100 rad. Likewise 1 Sv = 100 rem.']],
g:[
['absorbed dose','Absorbed dose',()=>{const m=pick([.5,2,5,60,70,80]),E=pick([.01,.05,.2,1,3,10]);
  return{q:`A ${m} kg ${m<10?'tissue sample':'person'} absorbs ${E} J of ionizing radiation. What is the absorbed dose, in mGy?`,a:P(E/m*1000),ex:`Dose = energy/mass = ${E}/${m} = ${sig(E/m)} Gy = ${dec(E/m*1000,2)} mGy.`}}],
['equivalent dose,absorbed dose','Equivalent dose',()=>{const S=pick([['α particles',20],['fast neutrons',10],['γ rays',1],['β particles',1],['slow neutrons',2]]),d=pick([.5,1,2,5,10,40]);
  return{q:`A tissue receives ${d} mGy from ${S[0]}, whose relative biological effectiveness (RBE) is ${S[1]}. What is the equivalent dose, in mSv?`,a:P(d*S[1]),ex:`Equivalent dose = dose × RBE = ${d} × ${S[1]} = ${d*S[1]} mSv.`}}],
['absorbed dose','Energy deposited by a dose',()=>{const D=pick([.1,.5,1,2,5]),m=pick([.2,1,10,70]),k=R(0,1),N=D*m/(5*1.602e-13);
  return k?{q:`A ${m} kg mass receives a dose of ${D} Gy. How much energy does it absorb, in J?`,a:P(D*m),ex:`E = dose × mass = ${D} × ${m} = ${dec(D*m,3)} J.`}
  :{q:`How many 5.0 MeV α particles must be absorbed by ${m} kg of tissue to give a dose of ${D} Gy? Give the number in units of 10<sup>12</sup>. (1 MeV = 1.602 × 10<sup>−13</sup> J)`,a:P(N/1e12),ex:`Energy = ${D} × ${m} = ${dec(D*m,3)} J; each α gives 8.01 × 10<sup>−13</sup> J, so N = ${sig(N)}.`}}],
['activity,exponential decay','A medical tracer decaying',()=>{const S=pick([['<sup>99m</sup>Tc',6.01,'h'],['<sup>18</sup>F',110,'min'],['<sup>131</sup>I',8.02,'days']]),A0=pick([100,250,400,800]),t=+(S[1]*pick([.5,1,1.5,2,3])).toFixed(2),A=A0*2**(-t/S[1]);
  return{q:`A patient receives ${A0} MBq of ${S[0]} (half-life ${S[1]} ${S[2]}). What is its activity after ${t} ${S[2]}, in MBq?`,a:P(A),ex:`A = A₀(1/2)<sup>t/T</sup> = ${A0} × (1/2)<sup>${dec(t/S[1],3)}</sup> = ${dec(A,1)} MBq. Short half-lives keep the patient's dose low.`}}]]});
// particles: name -> [charge, baryon number, electron lepton number, muon lepton number, strangeness]
const PT={'p':[1,1,0,0,0],'p̄':[-1,-1,0,0,0],'n':[0,1,0,0,0],'n̄':[0,-1,0,0,0],'e<sup>−</sup>':[-1,0,1,0,0],'e<sup>+</sup>':[1,0,-1,0,0],'ν<sub>e</sub>':[0,0,1,0,0],'ν̄<sub>e</sub>':[0,0,-1,0,0],
  'μ<sup>−</sup>':[-1,0,0,1,0],'μ<sup>+</sup>':[1,0,0,-1,0],'ν<sub>μ</sub>':[0,0,0,1,0],'ν̄<sub>μ</sub>':[0,0,0,-1,0],'π<sup>+</sup>':[1,0,0,0,0],'π<sup>−</sup>':[-1,0,0,0,0],'π<sup>0</sup>':[0,0,0,0,0],
  'K<sup>+</sup>':[1,0,0,0,1],'K<sup>−</sup>':[-1,0,0,0,-1],'K<sup>0</sup>':[0,0,0,0,1],'Λ<sup>0</sup>':[0,1,0,0,-1],'Σ<sup>+</sup>':[1,1,0,0,-1],'Σ<sup>−</sup>':[-1,1,0,0,-1],'Ξ<sup>0</sup>':[0,1,0,0,-2],'Ξ<sup>−</sup>':[-1,1,0,0,-2],'Ω<sup>−</sup>':[-1,1,0,0,-3],'γ':[0,0,0,0,0]};
// quarks: name -> [charge in thirds, strangeness]
const QK={u:[2,0],d:[-1,0],s:[-1,-1],c:[2,0],b:[-1,0]};
const H0=70,MPC=3.086e19,GYR=3.156e16,G=6.674e-11,MSUN=1.989e30,KPC=3.086e19;

// ---- Chapter 11: Particle physics and cosmology ----
SECS.push(
{id:'11.1',t:'Introduction to particle physics',
q:[
['particle classification','Which particle carries the electromagnetic force? (one word)',{w:['photon','photons','the photon','γ']},'Forces act by the exchange of bosons: the photon for electromagnetism, gluons for the strong force, W and Z for the weak force.'],
['antimatter','What is the antiparticle of the electron called? (one word)',{w:['positron','positrons','antielectron','anti-electron']},'The positron has the electron\'s mass and the opposite charge and lepton number. They annihilate into photons.'],
['particle classification','What is the spin of an electron, in units of ħ? Give a fraction.',F(1,2),'Electrons, quarks and nucleons are fermions with half-integer spin; force carriers such as the photon are bosons with integer spin.'],
['particle classification','How many of these are leptons: electron, muon, proton, electron neutrino, pion?',{n:3},'Leptons feel no strong force: electron, muon and neutrino. The proton (a baryon) and the pion (a meson) are hadrons, made of quarks.']],
g:[
['pair production,mass-energy','Threshold for pair production',()=>{const S=pick([['an electron–positron pair',.511,'MeV'],['a muon–antimuon pair',105.7,'MeV'],['a proton–antiproton pair',938.3,'MeV']]);
  return{q:`What is the least energy a photon needs to create ${S[0]} (ignoring the recoil of the nucleus nearby), in MeV? (Rest energies: e 0.511 MeV, μ 105.7 MeV, p 938.3 MeV.)`,a:P(2*S[1],.005),ex:`It must supply both rest energies: 2 × ${S[1]} = ${dec(2*S[1],3)} MeV. A nucleus nearby takes up momentum but almost no energy.`}}],
['annihilation','Photons from annihilation',()=>{const S=pick([['an electron and a positron',.511,'pm',1240/.511e6*1000],['a proton and an antiproton',938.3,'fm',1240/938.3e6*1e6]]);
  return{q:`${S[0][0].toUpperCase()+S[0].slice(1)} annihilate at rest into two photons. Find the wavelength of each photon, in ${S[2]}. (Rest energy ${S[1]} MeV; <i>hc</i> = 1240 eV·nm)`,a:P(S[3]),ex:`Each photon carries one rest energy, ${S[1]} MeV, so λ = hc/E = 1240 eV·nm/${S[1]} × 10<sup>6</sup> eV = ${dec(S[3],3)} ${S[2]}.`}}]]},

{id:'11.2',t:'Particle conservation laws',
q:[
['conservation laws,baryon number','The decay p → e<sup>+</sup> + γ has never been seen, although it conserves charge and energy. Name a conservation law it would break. (two words, such as "baryon number")',{w:['baryon number','lepton number','baryon','lepton','electron lepton number','baryon number conservation','lepton number conservation']},'Baryon number goes from 1 to 0, and the electron lepton number from 0 to −1. Searches put the proton\'s lifetime above 10<sup>34</sup> years.'],
['lepton number,conservation laws','In neutron decay, n → p + e<sup>−</sup> + X. What is X? (two words)',{w:['electron antineutrino','antineutrino','an electron antineutrino','electron anti-neutrino','anti-neutrino','an antineutrino']},'Charge and baryon number already balance. The electron has L<sub>e</sub> = 1, so X must have L<sub>e</sub> = −1 and no charge: an electron antineutrino.'],
['strangeness,conservation laws','In the strong reaction π<sup>−</sup> + p → Λ<sup>0</sup> + X, strangeness is conserved. What is X? (type K0, K+, pi0 ...)',{w:['k0','k 0','k zero','neutral kaon','k-zero','k'],show:'K⁰'},'Charge: −1 + 1 = 0 + Q, so Q = 0. Strangeness: 0 = −1 + S, so S = +1. A neutral meson with S = +1 is the K⁰ (d s̄).'],
['strangeness','What is the strangeness of the Λ<sup>0</sup> (quarks <i>uds</i>)?',{n:-1},'Each s quark has strangeness −1 (and each s̄ +1).'],
['lepton number,conservation laws','Is the decay μ<sup>−</sup> → e<sup>−</sup> + ν̄<sub>e</sub> + ν<sub>μ</sub> allowed by the conservation laws? Answer yes or no.',{w:['yes']},'Charge −1 = −1 + 0 + 0. L<sub>μ</sub>: 1 = 0 + 0 + 1. L<sub>e</sub>: 0 = 1 − 1 + 0. It is the muon\'s actual decay.']],
g:[
['conservation laws,baryon number,lepton number','Totals of conserved quantities',()=>{const K=Object.keys(PT),n=R(2,4),S=[...Array(n)].map(()=>pick(K)),w=R(0,4),lab=['the total charge (in units of e)','the total baryon number','the total electron lepton number','the total muon lepton number','the total strangeness'][w],t=S.reduce((a,x)=>a+PT[x][w],0);
  return{q:`Find ${lab} of this set of particles: ${S.join(', ')}.`,a:t,ex:`Adding particle by particle: ${S.map(x=>M(PT[x][w])).join(' + ')} = ${M(t)}. (Antiparticles carry the opposite values.)`}}],
['conservation laws,strangeness','Is the reaction allowed?',()=>{const T=pick([['p + p → p + p + π<sup>0</sup>','yes','charge, baryon number and strangeness all balance'],['p + p → p + π<sup>+</sup>','no','baryon number goes from 2 to 1'],
  ['n → p + e<sup>−</sup>','no','the electron lepton number goes from 0 to 1 (the antineutrino is missing)'],['π<sup>+</sup> → μ<sup>+</sup> + ν<sub>μ</sub>','yes','charge and muon lepton number (0 = −1 + 1) balance'],
  ['π<sup>−</sup> + p → K<sup>+</sup> + Σ<sup>−</sup>','yes','charge (0 = 0), baryon number (1 = 1) and strangeness (0 = 1 − 1) balance'],['π<sup>−</sup> + p → K<sup>−</sup> + Σ<sup>+</sup>','no','strangeness goes from 0 to −2, which the strong interaction forbids'],
  ['p + p̄ → π<sup>+</sup> + π<sup>−</sup> + π<sup>0</sup>','yes','baryon number 1 − 1 = 0 and charge 0 balance'],['e<sup>−</sup> + p → n + ν<sub>μ</sub>','no','the electron lepton number goes from 1 to 0 and the muon number from 0 to 1']]);
  return{q:`Is the reaction ${T[0]} allowed by conservation of charge, baryon number, lepton numbers and (for a strong reaction) strangeness? Answer yes or no.`,a:{w:[T[1]]},ex:`${T[1]==='yes'?'Allowed':'Forbidden'}: ${T[2]}.`}}]]},

{id:'11.3',t:'Quarks',
q:[
['quarks,hadrons','What are the quarks of the proton? (three letters, such as udd)',{w:['uud','udu','duu']},'uud: charge 2/3 + 2/3 − 1/3 = +1. The neutron is udd, with charge 0.'],
['quarks,strangeness','The Ω<sup>−</sup> baryon has charge −1 and strangeness −3. What are its quarks? (three letters)',{w:['sss']},'Strangeness −3 needs three s quarks, and 3 × (−1/3) = −1 gives the charge.'],
['quarks','What is the baryon number of a single quark? Give a fraction.',F(1,3),'Three quarks make a baryon with B = 1, so each has B = 1/3; antiquarks have −1/3, so mesons (quark + antiquark) have B = 0.'],
['quarks','How many quark flavours are there in the Standard Model?',{n:6},'Up, down, strange, charm, bottom and top, in three generations.'],
['quarks,hadrons','How many different colour charges can a quark carry?',{n:3},'Red, green or blue (and anticolours for antiquarks). Hadrons are colourless combinations, which is why free quarks are never seen.']],
g:[
['quark charges,quarks','Charge of a hadron from its quarks',()=>{const K=Object.keys(QK),bar=R(0,1);let qs,ch;
  if(bar){qs=[pick(K),pick(K),pick(K)];ch=qs.reduce((a,x)=>a+QK[x][0],0)}else{const a=pick(K),b=pick(K);qs=[a,b+'̄'];ch=QK[a][0]-QK[b][0]}
  return{q:`A hadron is made of the quarks ${qs.join(' ')}. What is its charge, in units of <i>e</i>?`,a:{n:ch/3,tol:1e-3,show:fr(ch,3)},
  ex:`u and c have +2/3, d, s and b have −1/3, and an antiquark (with a bar) the opposite. ${bar?'A baryon of three quarks':'A meson, quark and antiquark'}: total ${fr(ch,3)}.`}}],
['strangeness,quarks','Strangeness from quark content',()=>{const K=['u','d','s'],bar=R(0,1);let qs,S;
  if(bar){qs=[pick(K),pick(K),pick(K)];S=-qs.filter(x=>x==='s').length}else{const a=pick(K),b=pick(K);qs=[a,b+'̄'];S=(a==='s'?-1:0)+(b==='s'?1:0)}
  return{q:`What is the strangeness of a hadron with the quarks ${qs.join(' ')}?`,a:S,ex:`Each s quark counts −1 and each s̄ +1: ${M(S)}.`}}]]},

{id:'11.4',t:'Particle accelerators and detectors',
q:[
['detectors','In a particle detector, what does a calorimeter measure? (one word)',{w:['energy','energies','the energy','particle energy']},'Particles are stopped in dense material and their energy is measured from the shower they make. Tracking chambers in a magnetic field measure momentum instead.']],
g:[
['cyclotron','Cyclotron frequency',()=>{const B=pick([.5,1,1.2,1.5,2]),f=1.602e-19*B/(2*Math.PI*1.673e-27)/1e6;
  return{q:`A cyclotron accelerates protons in a magnetic field of ${B} T. At what frequency must the electric field alternate, in MHz? (<i>e</i> = 1.602 × 10<sup>−19</sup> C, <i>m<sub>p</sub></i> = 1.673 × 10<sup>−27</sup> kg)`,a:P(f),ex:`f = qB/(2πm) = 1.602 × 10<sup>−19</sup> × ${B}/(2π × 1.673 × 10<sup>−27</sup>) = ${dec(f,2)} MHz, independent of the speed (until relativity sets in).`}}],
['cyclotron,particle momentum','Radius of a proton\'s orbit',()=>{const B=pick([.5,1,1.5,2]),K=pick([1,2,5,10,20]),v=Math.sqrt(2*K*1.602e-13/1.673e-27),r=1.673e-27*v/(1.602e-19*B);
  return{q:`A proton with kinetic energy ${K} MeV moves perpendicular to a ${B} T magnetic field. Find the radius of its orbit, in metres (non-relativistically). (<i>m<sub>p</sub></i> = 1.673 × 10<sup>−27</sup> kg, 1 MeV = 1.602 × 10<sup>−13</sup> J)`,a:P(r),
  ex:`v = √(2K/m) = ${sig(v)} m/s, and r = mv/(qB) = ${dec(r,4)} m.`}}],
['particle momentum,detectors','Momentum from a curved track',()=>{const B=pick([.5,1,2,3.8,4]),r=pick([.1,.5,1,2,5]),p=.2998*B*r;
  return{q:`A singly charged particle's track in a ${B} T field has radius ${r} m. Find its momentum, in GeV/<i>c</i>. (<i>p</i> = <i>qBr</i>; <i>c</i> = 2.998 × 10<sup>8</sup> m/s)`,a:P(p),ex:`p = qBr = 1.602 × 10<sup>−19</sup> × ${B} × ${r} kg·m/s; times c and divided by 1.602 × 10<sup>−10</sup> J/GeV: p = 0.2998 × ${B} × ${r} = ${dec(p,3)} GeV/c.`}}],
['collider energy','Colliding beams against a fixed target',()=>{const E=pick([10,100,400,1000,7000]),k=R(0,1),m=.938,fixed=Math.sqrt(2*m*E+2*m*m);
  return k?{q:`Two proton beams of ${E} GeV each collide head on. What total energy is available in the centre-of-mass frame, in GeV?`,a:2*E,ex:`Equal and opposite momenta: the total momentum is zero, so all 2 × ${E} = ${2*E} GeV is available to make particles.`}
  :{q:`A ${E} GeV proton beam (total energy) hits protons at rest. The energy available in the centre-of-mass frame is √(2<i>mc</i><sup>2</sup><i>E</i> + 2(<i>mc</i><sup>2</sup>)<sup>2</sup>) with <i>mc</i><sup>2</sup> = 0.938 GeV. Find it, in GeV.`,a:P(fixed),ex:`√(2 × 0.938 × ${E} + 2 × 0.938<sup>2</sup>) = ${dec(fixed,2)} GeV: most of the beam's energy goes into moving the products forward.`}}]]},

{id:'11.5',t:'The Standard Model',
q:[
['standard model','How many types of gluon (colour combinations) carry the strong force?',{n:8},'Gluons carry colour themselves; of the 9 colour–anticolour combinations, one is colourless, leaving 8.'],
['exchange particles,standard model','Which boson carries the charged weak interaction that turns a neutron into a proton in β decay? (one letter)',{w:['w','w boson','w-','w minus','w−','w bosons']},'n → p + W<sup>−</sup>, then W<sup>−</sup> → e<sup>−</sup> + ν̄<sub>e</sub>. The neutral Z carries the other weak interaction.'],
['standard model','Which of the four fundamental forces does the Standard Model leave out? (one word)',{w:['gravity','gravitation','gravitational']},'The Standard Model covers the strong, weak and electromagnetic forces; there is no tested quantum theory of gravity.'],
['standard model','The Higgs boson found at the LHC in 2012 has a mass of about how many GeV/<i>c</i><sup>2</sup>? (to the nearest 5)',{n:125,tol:3},'About 125 GeV/c<sup>2</sup>. Its field gives the W, Z and the fermions their masses.']],
g:[
['range of forces,exchange particles','Range of a force from its carrier',()=>{const S=pick([['the pion',139.6],['the kaon',493.7],['the W boson',80400],['the Z boson',91200]]),r=HBC/S[1];
  return{q:`Estimate the range of the force carried by ${S[0]} (rest energy ${S[1]>=1000?S[1]/1000+' GeV':S[1]+' MeV'}), using <i>R</i> ≈ ħ<i>c</i>/(<i>mc</i><sup>2</sup>) with ħ<i>c</i> = 197.3 MeV·fm. Give it in fm.`,a:P(r),ex:`A virtual particle of energy mc² can exist for about ħ/mc² and travel at most c times that: R ≈ 197.3/${S[1]} = ${sig(r)} fm.`}}],
['exchange particles,range of forces','Lifetime of a virtual particle',()=>{const S=pick([['pion',139.6],['W boson',80400],['Z boson',91200],['kaon',493.7]]),t=6.582e-22/S[1]/1e-24;
  return{q:`By the energy–time uncertainty principle, a virtual ${S[0]} (rest energy ${S[1]>=1000?S[1]/1000+' GeV':S[1]+' MeV'}) can exist for about Δ<i>t</i> ≈ ħ/(<i>mc</i><sup>2</sup>). Find Δ<i>t</i> in units of 10<sup>−24</sup> s. (ħ = 6.582 × 10<sup>−22</sup> MeV·s)`,a:P(t),ex:`Δt ≈ 6.582 × 10<sup>−22</sup>/${S[1]} = ${sig(t*1e-24)} s.`}}]]},

{id:'11.6',t:'The Big Bang',
q:[
['redshift,expansion,cosmology','Light emitted at 656.3 nm by hydrogen in a distant galaxy arrives with wavelength 721.9 nm. By what factor has the universe expanded while the light travelled? Give a decimal to 3 places.',{n:721.9/656.3,tol:1.5e-3,show:'1.1'},'Galaxies are redshifted mainly because space expanded while their light travelled: wavelengths stretch with the scale factor, 1 + z = 721.9/656.3 = 1.10.','cos-ekmd20'],
['hubble law,hubble time','Express <i>H</i><sub>0</sub> = 70 km/s/Mpc in s<sup>−1</sup>. (1 Mpc = 3.086 × 10<sup>19</sup> km; type a power of ten as 2e-18)',{n:70/3.086e19,tol:.03e-18,show:'2.27 × 10⁻¹⁸'},'70/(3.086 × 10<sup>19</sup>) = 2.27 × 10<sup>−18</sup> s<sup>−1</sup>.']],
g:[
['hubble law,cosmology','Hubble\'s law',()=>{const k=R(0,1);if(k){const d=pick([10,50,100,250,500,1000]);return{q:`A galaxy is ${d} Mpc away. With <i>H</i><sub>0</sub> = ${H0} km/s/Mpc, how fast is it receding, in km/s?`,a:P(H0*d),ex:`v = H₀d = ${H0} × ${d} = ${H0*d} km/s.`}}
  const v=pick([700,3500,7000,14000,21000]);return{q:`A galaxy recedes at ${v} km/s. With <i>H</i><sub>0</sub> = ${H0} km/s/Mpc, how far away is it, in Mpc?`,a:P(v/H0),ex:`d = v/H₀ = ${v}/${H0} = ${dec(v/H0,1)} Mpc.`}}],
['hubble time,cosmology','The Hubble time',()=>{const h=pick([50,60,67,70,73,80]),t=MPC/h/GYR;
  return{q:`Estimate the age of the universe as the Hubble time 1/<i>H</i><sub>0</sub>, for <i>H</i><sub>0</sub> = ${h} km/s/Mpc. Give it in billions of years. (1 Mpc = 3.086 × 10<sup>19</sup> km, 1 Gyr = 3.156 × 10<sup>16</sup> s)`,a:P(t),ex:`1/H₀ = 3.086 × 10<sup>19</sup>/${h} s = ${sig(MPC/h)} s = ${dec(t,2)} Gyr: the time to reach today's separations at today's speeds.`}}],
['redshift,hubble law','Redshift and speed',()=>{const l=pick([[656.3,'Hα'],[486.1,'Hβ'],[393.4,'Ca K']]),z=pick([.01,.02,.03,.05]),lo=+(l[0]*(1+z)).toFixed(1),zz=lo/l[0]-1,k=R(0,1);
  return k?{q:`A line emitted at ${l[0]} nm (${l[1]}) is observed at ${lo} nm. Find the redshift <i>z</i>, to 4 decimal places.`,a:D(zz,2e-4),ex:`z = (λ<sub>obs</sub> − λ<sub>emit</sub>)/λ<sub>emit</sub> = ${dec(lo-l[0],1)}/${l[0]} = ${dec(zz,4)}.`}
  :{q:`A line emitted at ${l[0]} nm (${l[1]}) is observed at ${lo} nm. For this small redshift, find the galaxy's recession speed, in km/s (<i>v</i> ≈ <i>cz</i>, <i>c</i> = 3.00 × 10<sup>5</sup> km/s).`,a:P(3e5*zz,.01),ex:`z = ${dec(zz,4)}, so v ≈ cz = ${dec(3e5*zz,0)} km/s.`}}]]},

{id:'11.7',t:'Evolution of the early universe',
q:[
['cosmic microwave background,cosmology','The cosmic microwave background dates from when the universe cooled, to about 3000 K, enough for neutral atoms to form. It is now at 2.725 K. By about what factor has the universe expanded since then?',{n:1100,tol:20,show:'about 1100'},'Radiation temperature falls as 1/scale factor: 3000/2.725 ≈ 1100. That was about 380,000 years after the Big Bang, when light could first travel freely.','cos-1stytxu'],
['dark matter,cosmology','Stars orbit a galaxy at the same speed, 220 km/s, at 10 kpc and at 20 kpc from its centre (a flat rotation curve). How many times larger is the mass inside 20 kpc than the mass inside 10 kpc?',{n:2},'For a circular orbit v<sup>2</sup> = GM/r, so M = v<sup>2</sup>r/G grows in proportion to r: twice the radius, twice the mass. The visible matter does not grow like that, which suggests mass we do not see.','cos-158yw5b'],
['cosmology','Which light, neutral particles decoupled from matter about one second after the Big Bang and should fill the universe as a background of their own? (one word)',{w:['neutrinos','neutrino']},'Neutrinos stopped interacting when the universe was about 10<sup>10</sup> K. The cosmic neutrino background should be at about 1.95 K, but it has not been detected directly.']],
g:[
['wien law,cosmic microwave background','Peak wavelength of thermal radiation',()=>{const S=pick([['the cosmic microwave background today',2.725,'mm',1e3],['a 10 K cloud of gas',10,'mm',1e3],['the surface of the Sun',5800,'nm',1e9],['a star at 10,000 K',1e4,'nm',1e9]]),l=2.898e-3/S[1]*S[3];
  return{q:`Using Wien's law λ<sub>max</sub><i>T</i> = 2.898 × 10<sup>−3</sup> m·K, find the peak wavelength of ${S[0]} (<i>T</i> = ${S[1]} K), in ${S[2]}.`,a:P(l),ex:`λ<sub>max</sub> = 2.898 × 10<sup>−3</sup>/${S[1]} m = ${dec(l,3)} ${S[2]}.`}}],
['cosmic microwave background,expansion','Temperature of the background in the past',()=>{const z=pick([1,2,9,99,999,1099]);
  return{q:`The CMB is at 2.725 K today. What was its temperature when the universe was at redshift <i>z</i> = ${z}, in K?`,a:P(2.725*(1+z)),ex:`T ∝ 1/(scale factor) = 1 + z, so T = 2.725 × ${1+z} = ${dec(2.725*(1+z),1)} K.`}}],
['dark matter','Mass from a rotation curve',()=>{const v=pick([150,200,220,250,300]),r=pick([5,8,10,20,30]),Mm=(v*1e3)**2*r*KPC/G/MSUN/1e10;
  return{q:`Stars orbit a galaxy at ${v} km/s at ${r} kpc from its centre. Find the mass inside that orbit, in units of 10<sup>10</sup> solar masses. (<i>G</i> = 6.674 × 10<sup>−11</sup> N·m<sup>2</sup>/kg<sup>2</sup>, 1 kpc = 3.086 × 10<sup>19</sup> m, <i>M</i><sub>Sun</sub> = 1.989 × 10<sup>30</sup> kg)`,a:P(Mm),
  ex:`M = v<sup>2</sup>r/G = (${v} × 10<sup>3</sup>)<sup>2</sup> × ${r} × 3.086 × 10<sup>19</sup>/(6.674 × 10<sup>−11</sup>) = ${sig(Mm*1e10*MSUN)} kg = ${dec(Mm,2)} × 10<sup>10</sup> M<sub>Sun</sub>.`}}]]});

// ---- Weinberg, The First Three Minutes ----
SECS.push(
{id:'W2',t:'Weinberg ch. 2: The expansion of the universe',
q:[
['cosmological principle','The assumption that the universe looks the same from every galaxy and in every direction (on large scales) is called the cosmological ___. Fill in the blank (one word).',{w:['principle']},'With the cosmological principle, Hubble\'s law v = Hd is the only pattern of motion that looks the same from every galaxy.'],
['expansion,redshift','While a ray of light travels, the distances between galaxies double. By what factor has its wavelength grown when it arrives?',{n:2},'Wavelengths stretch with the universe: 1 + z equals the ratio of scale factors, here 2 (z = 1).']],
g:[
['critical density,hubble law','The critical density',()=>{const h=pick([50,60,67,70,75]),H=h/MPC,rho=3*H*H/(8*Math.PI*G);
  return{q:`The critical density is ρ<sub>c</sub> = 3<i>H</i><sup>2</sup>/(8π<i>G</i>). For <i>H</i> = ${h} km/s/Mpc, find it in proton masses per cubic metre. (1 Mpc = 3.086 × 10<sup>19</sup> km, <i>G</i> = 6.674 × 10<sup>−11</sup> N·m<sup>2</sup>/kg<sup>2</sup>, <i>m<sub>p</sub></i> = 1.673 × 10<sup>−27</sup> kg)`,a:P(rho/1.673e-27),
  ex:`H = ${h}/(3.086 × 10<sup>19</sup>) = ${sig(H)} s<sup>−1</sup>; ρ<sub>c</sub> = ${sig(rho)} kg/m<sup>3</sup> = ${dec(rho/1.673e-27,2)} protons per m<sup>3</sup>. Above it, the expansion would eventually stop (without dark energy).`}}],
['redshift','Doppler shift of a nearby galaxy',()=>{const v=pick([300,600,1200,1500,3000]),l=pick([656.3,500.7,393.4]),d=l*v/3e5;
  return{q:`A galaxy recedes at ${v} km/s. By how many nm is a line emitted at ${l} nm shifted? (<i>c</i> = 3.00 × 10<sup>5</sup> km/s)`,a:P(d),ex:`For v ≪ c, Δλ/λ = v/c: Δλ = ${l} × ${v}/(3.00 × 10<sup>5</sup>) = ${dec(d,3)} nm, towards the red.`}}],
['hubble law,hubble time','Hubble\'s constant per million light-years',()=>{const h=pick([15,20,21.5,30]),k=R(0,1);
  if(k){const d=pick([10,100,500,1000]);return{q:`Weinberg quotes Hubble's constant in km/s per million light-years. Take <i>H</i> = ${h} km/s per million light-years. How fast does a galaxy ${d} million light-years away recede, in km/s?`,a:P(h*d),ex:`v = Hd = ${h} × ${d} = ${h*d} km/s.`}}
  const t=9.461e18/h/3.156e7/1e9;return{q:`With <i>H</i> = ${h} km/s per million light-years, find the Hubble time 1/<i>H</i>, in billions of years. (1 million light-years = 9.461 × 10<sup>18</sup> km, 1 year = 3.156 × 10<sup>7</sup> s)`,a:P(t),ex:`1/H = 9.461 × 10<sup>18</sup>/${h} s = ${sig(9.461e18/h)} s = ${dec(t,2)} billion years. Gravity slowed the expansion, so the true age is somewhat less.`}}]]},

{id:'W3',t:'Weinberg ch. 3: The cosmic microwave radiation background',
q:[
['cosmic microwave background','In what year did Penzias and Wilson report the cosmic microwave background?',{n:1965,tol:0},'Arno Penzias and Robert Wilson found an excess antenna noise at 7.35 cm in 1965; Dicke and Peebles at Princeton explained it as radiation left from the hot early universe.'],
['cosmic microwave background','The CMB has a thermal spectrum: the spectrum of a black ___. Fill in the blank (one word).',{w:['body','bodies']},'Its intensity at each wavelength fits Planck\'s blackbody formula at 2.725 K, which only radiation in equilibrium with matter would have.'],
['cosmic microwave background,photon number density','The mean energy of a photon in blackbody radiation is about 2.70<i>k</i><sub>B</sub><i>T</i>. Find it for the CMB at 2.725 K, in meV (10<sup>−3</sup> eV). (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)',{n:2.7*KB*2.725*1000,tol:.01,show:'0.634'},'2.70 × 8.617 × 10<sup>−5</sup> × 2.725 = 6.34 × 10<sup>−4</sup> eV = 0.634 meV.']],
g:[
['photon number density,cosmic microwave background','Photons per cubic centimetre',()=>{const T=pick([2.725,3,5,10,27.25]),n=20.29*T**3;
  return{q:`Blackbody radiation at temperature <i>T</i> holds about 20.3<i>T</i><sup>3</sup> photons per cm<sup>3</sup> (<i>T</i> in K). How many photons per cm<sup>3</sup> are there at <i>T</i> = ${T} K?`,a:P(n),ex:`20.3 × ${T}<sup>3</sup> = ${dec(n,0)} photons per cm<sup>3</sup>${T===2.725?', about 411 today':''}.`}}],
['radiation energy density','Energy density of the background',()=>{const T=pick([2.725,3,5,10]),u=7.566e-16*T**4/1.602e-19/1e6;
  return{q:`The energy density of blackbody radiation is <i>aT</i><sup>4</sup> with <i>a</i> = 7.566 × 10<sup>−16</sup> J/(m<sup>3</sup>·K<sup>4</sup>). Find it at ${T} K, in eV per cm<sup>3</sup>. (1 eV = 1.602 × 10<sup>−19</sup> J)`,a:P(u),ex:`aT<sup>4</sup> = ${sig(7.566e-16*T**4)} J/m<sup>3</sup> = ${dec(u,4)} eV/cm<sup>3</sup>.`}}],
['photon number density','Photons per nuclear particle',()=>{const nb=pick([.1,.2,.25,.5]);const r=411e6/nb/1e9;
  return{q:`The CMB holds about 411 photons per cm<sup>3</sup>. If ordinary matter averages ${nb} nuclear particles (protons and neutrons) per m<sup>3</sup>, how many photons are there per nuclear particle, in units of 10<sup>9</sup>?`,a:P(r),ex:`411 per cm<sup>3</sup> = 4.11 × 10<sup>8</sup> per m<sup>3</sup>; divided by ${nb}: ${sig(r*1e9)} photons per nuclear particle. Weinberg's "about a thousand million".`}}]]},

{id:'W4',t:'Weinberg ch. 4: Recipe for a hot universe',
q:[
['radiation era','Under expansion by a scale factor <i>a</i>, the energy density of radiation scales as <i>a</i><sup>−<i>m</i></sup> and that of matter as <i>a</i><sup>−<i>n</i></sup>. Give <i>m</i> and <i>n</i>, separated by a comma.',{l:[4,3]},'Matter only dilutes, a<sup>−3</sup>. Radiation dilutes and each photon is redshifted, a<sup>−4</sup>. So going back in time radiation wins: the early universe was radiation dominated.'],
['threshold temperature','Find <i>k</i><sub>B</sub><i>T</i> at <i>T</i> = 10<sup>10</sup> K, in MeV. (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)',{n:.8617,tol:.005,show:'0.862'},'8.617 × 10<sup>−5</sup> × 10<sup>10</sup> eV = 0.862 MeV, above the electron\'s 0.511 MeV, so electron–positron pairs were still plentiful.']],
g:[
['threshold temperature','Threshold temperature for making a particle',()=>{const S=pick([['electrons',.511],['muons',105.7],['pions',139.6],['protons',938.3]]),T=S[1]*1e6/KB/1e9;
  return{q:`Above a threshold temperature with <i>k</i><sub>B</sub><i>T</i> = <i>mc</i><sup>2</sup>, collisions of photons make ${S[0]} (rest energy ${S[1]} MeV) and their antiparticles freely. Find that temperature, in units of 10<sup>9</sup> K. (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)`,a:P(T),ex:`T = mc<sup>2</sup>/k<sub>B</sub> = ${S[1]} × 10<sup>6</sup>/(8.617 × 10<sup>−5</sup>) = ${sig(T*1e9)} K.`}}],
['radiation era,expansion','Radiation against matter in the past',()=>{const x=pick([[1,3400],[1,5000],[1,10000]]),z=pick([9,99,999,3399,9999]),v=(1+z)*x[0]/x[1];
  return{q:`Today the energy density of radiation is 1/${x[1]} of that of matter. What was the ratio of radiation to matter energy density at redshift <i>z</i> = ${z}? Give a decimal to 3 significant figures.`,a:P(v,.005),ex:`Radiation ∝ (1 + z)<sup>4</sup> and matter ∝ (1 + z)<sup>3</sup>, so the ratio grows as 1 + z: ${1+z}/${x[1]} = ${sig(v)}.`}}],
['neutron-proton ratio','Neutron–proton balance in equilibrium',()=>{const T=pick([[3e10,'3 × 10<sup>10</sup>'],[1e10,'10<sup>10</sup>'],[3e9,'3 × 10<sup>9</sup>'],[2e10,'2 × 10<sup>10</sup>']]),kT=KB*T[0]/1e6,r=Math.exp(-1.293/kT);
  return{q:`In thermal equilibrium the neutron-to-proton ratio is e<sup>−Δ<i>mc</i><sup>2</sup>/<i>k</i><sub>B</sub><i>T</i></sup> with Δ<i>mc</i><sup>2</sup> = 1.293 MeV. Find it at <i>T</i> = ${T[1]} K, to 3 decimal places. (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)`,a:D(r,2e-3),ex:`k<sub>B</sub>T = ${dec(kT,4)} MeV, so the ratio is e<sup>−${dec(1.293/kT,3)}</sup> = ${dec(r,4)}. As it cools, neutrons become scarcer.`}}],
['radiation era','Time and temperature',()=>{const T2=pick([[3e9,'3 × 10<sup>9</sup>',9],[1e9,'10<sup>9</sup>',1],[3e10,'3 × 10<sup>10</sup>',9],[1e11,'10<sup>11</sup>',1]]),t=1.09*(1e10/T2[0])**2;
  return{q:`In the radiation era the time since the Big Bang goes as 1/<i>T</i><sup>2</sup>. Taking <i>t</i> = 1.09 s at 10<sup>10</sup> K, find the time when <i>T</i> = ${T2[1]} K, in seconds.`,a:P(t),ex:`t = 1.09 s × (10<sup>10</sup>/T)<sup>2</sup> = ${sig(t)} s. (The real history departs a little from this when electron–positron pairs annihilate.)`}}]]},

{id:'W5',t:'Weinberg ch. 5: The first three minutes',
q:[
['deuterium,nucleosynthesis','Which nucleus must form first, and is so weakly bound that its formation held up the making of helium (the "deuterium bottleneck")? (one word)',{w:['deuterium','deuteron','heavy hydrogen','hydrogen-2','h-2','2h','deuterium nucleus']},'A neutron and a proton must first stick as a deuteron, but at high temperature photons break it up as fast as it forms.'],
['deuterium,nuclear binding energy','Find the binding energy of the deuteron, in MeV. Masses: <sup>1</sup>H 1.007825 u, n 1.008665 u, <sup>2</sup>H 2.014102 u; 1 u = 931.5 MeV/<i>c</i><sup>2</sup>.',{n:2.224,tol:.015,show:'2.22'},'1.007825 + 1.008665 − 2.014102 = 0.002388 u = 2.22 MeV, small compared with 28.3 MeV for helium-4.'],
['helium abundance,nucleosynthesis','By mass, about what fraction of the ordinary matter left the first few minutes as helium-4? Give a decimal.',{n:.25,tol:.03,show:'about 0.25'},'Nearly all surviving neutrons end up in helium, giving about 24–25% by mass. This agrees with what is seen in the oldest stars and gas.']],
g:[
['helium abundance,neutron-proton ratio','Helium from the neutron–proton ratio',()=>{const r=pick([[1,6],[1,7],[1,8],[1,5],[2,13]]),Y=2*r[0]/(r[0]+r[1]);
  return{q:`When nucleosynthesis begins there ${r[0]>1?'are':'is'} ${r[0]} neutron${r[0]>1?'s':''} for every ${r[1]} protons, and every neutron ends up in <sup>4</sup>He. What fraction of the mass is then helium? Give a fraction.`,a:F(2*r[0],r[0]+r[1]),ex:`Each ⁴He takes 2 neutrons and 2 protons, so the helium mass fraction is twice the neutron fraction: 2 × ${r[0]}/${r[0]+r[1]} = ${fr(2*r[0],r[0]+r[1])}.`}}],
['neutron-proton ratio,half-life','Neutrons decaying while the universe waits',()=>{const f0=pick([[1,6],[1,5],[1,7]]),t=pick([1,2,3,3.5,4,5]),f=f0[0]/f0[1]*2**(-t/10.2),r=f/(1-f);
  return{q:`Free neutrons decay with a half-life of 10.2 minutes. At first, ${fr(f0[0],f0[1])} of the nuclear particles are neutrons. If nucleosynthesis starts ${t} minutes later, what is the neutron-to-proton ratio then? Give a decimal to 3 places.`,a:D(r,1.5e-3),
  ex:`The neutron fraction falls to ${fr(f0[0],f0[1])} × (1/2)<sup>${t}/10.2</sup> = ${dec(f,4)}; each decayed neutron became a proton, so n/p = ${dec(f,4)}/${dec(1-f,4)} = ${dec(r,4)}.`}}],
['deuterium,nucleosynthesis','Photons that break up deuterons',()=>{const E=2.224,lam=1240/(E*1e6)*1000;
  const k=R(0,1);return k?{q:`What is the longest wavelength of a photon that can break up a deuteron (binding energy 2.224 MeV), in pm? (<i>hc</i> = 1240 eV·nm)`,a:P(lam),ex:`λ = hc/E = 1240 eV·nm/(2.224 × 10<sup>6</sup> eV) = ${dec(lam,3)} pm.`}
  :{q:`At what temperature is <i>k</i><sub>B</sub><i>T</i> equal to the deuteron's binding energy, 2.224 MeV? Give it in units of 10<sup>9</sup> K. (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)`,a:P(E*1e6/KB/1e9),ex:`T = 2.224 × 10<sup>6</sup>/(8.617 × 10<sup>−5</sup>) = ${sig(E*1e6/KB)} K. Deuterium survives only well below this, near 10<sup>9</sup> K, because photons outnumber nuclear particles by about 10<sup>9</sup> to one.`}}]]});
// ---- Final exam: new problems on the same principles ----
const FIN={q:[
['nuclear radius','A nucleus has twice the radius of <sup>27</sup>Al. What is its mass number?',{n:216},'R ∝ A<sup>1/3</sup>, so doubling R multiplies A by 2<sup>3</sup> = 8: 27 × 8 = 216.'],
['nuclear binding energy,fission','<sup>235</sup>U has a binding energy of about 7.6 MeV per nucleon, and its two fission fragments (235 nucleons in all) about 8.5 MeV per nucleon. Estimate the energy released per fission, in MeV.',{n:211.5,tol:3,show:'about 211'},'The total binding energy rises by 235 × (8.5 − 7.6) ≈ 211 MeV, which is released: the familiar figure of about 200 MeV per fission.'],
['fusion,fission,mass-energy','D–T fusion releases 17.6 MeV per reaction of 5 u of fuel, and fission of <sup>235</sup>U about 200 MeV per 236 u. How many times more energy per kilogram of fuel does D–T fusion give? Give a decimal to 2 significant figures.',{n:17.6/5/(200/236),tol:.1,show:'about 4.2'},'Per u of fuel: 17.6/5 = 3.52 MeV against 200/236 = 0.85 MeV, a factor of about 4.2.'],
['q value,radioactive decay','Find the kinetic energy released in the β<sup>+</sup> decay <sup>22</sup>Na → <sup>22</sup>Ne + e<sup>+</sup> + ν, in MeV. Atomic masses: <sup>22</sup>Na 21.994437 u, <sup>22</sup>Ne 21.991385 u; electron rest energy 0.511 MeV; 1 u = 931.5 MeV/<i>c</i><sup>2</sup>.',{n:(21.994437-21.991385)*931.5-1.022,tol:.02,show:'1.82'},'With atomic masses, the parent atom has one more electron than the daughter atom, and a positron is also made: Q = (M<sub>Na</sub> − M<sub>Ne</sub>)c<sup>2</sup> − 2m<sub>e</sub>c<sup>2</sup> = 2.843 − 1.022 = 1.82 MeV.'],
['conservation laws,lepton number','Which conservation law forbids μ<sup>−</sup> → e<sup>−</sup> + γ? (two words, such as "baryon number")',{w:['lepton number','muon lepton number','lepton family number','lepton','muon number','electron lepton number']},'Charge and energy are fine, but L<sub>μ</sub> goes from 1 to 0 and L<sub>e</sub> from 0 to 1. Lepton family numbers forbid it; it has never been observed.'],
['quarks,strangeness','A baryon has charge 0 and strangeness −2, made only of u, d and s quarks. What are its quarks? (three letters)',{w:['uss','sus','ssu']},'Strangeness −2 needs two s quarks (charge −2/3); a u (+2/3) makes the charge 0. It is the Ξ⁰.'],
['collider energy','The LHC collides protons with 13 TeV in the centre-of-mass frame. What beam energy would a fixed-target machine need for the same, using <i>E</i><sub>cm</sub><sup>2</sup> ≈ 2<i>mc</i><sup>2</sup><i>E</i> with <i>mc</i><sup>2</sup> = 0.938 GeV? Give it in units of 10<sup>7</sup> GeV.',{n:13000**2/(2*.938)/1e7,tol:.1,show:'9.0'},'E = E<sub>cm</sub><sup>2</sup>/(2mc<sup>2</sup>) = (13 000 GeV)<sup>2</sup>/1.876 GeV ≈ 9.0 × 10<sup>7</sup> GeV: why colliders are built.'],
['critical density,cosmology','Ordinary (baryonic) matter makes up about 4.9% of the critical density, which is 5.2 proton masses per cubic metre for <i>H</i><sub>0</sub> = 68 km/s/Mpc. About how many protons per cubic metre is that?',{n:.049*5.2,tol:.01,show:'0.25'},'0.049 × 5.2 ≈ 0.25 protons per m<sup>3</sup>: about one proton in every 4 cubic metres.'],
['wien law,cosmic microwave background','When the CMB was released, the universe was at about 3000 K. At what wavelength did its radiation peak then, in nm? (λ<sub>max</sub><i>T</i> = 2.898 × 10<sup>−3</sup> m·K)',{n:2.898e-3/3000*1e9,tol:10,show:'966'},'2.898 × 10<sup>−3</sup>/3000 m = 966 nm, in the near infrared, with a glow visible to the eye. Stretched by about 1100 since, it peaks near 1 mm.'],
['neutron-proton ratio','Neutrons and protons stop converting into each other when <i>k</i><sub>B</sub><i>T</i> ≈ 0.8 MeV. What is the equilibrium neutron-to-proton ratio then (Δ<i>mc</i><sup>2</sup> = 1.293 MeV)? Give a decimal to 3 places.',{n:Math.exp(-1.293/.8),tol:2e-3,show:'0.199'},'e<sup>−1.293/0.8</sup> = e<sup>−1.616</sup> = 0.199, about one neutron for every five protons.'],
['mass-energy,annihilation','One gram of matter annihilates with one gram of antimatter. How much energy is released, in units of 10<sup>14</sup> J? (<i>c</i> = 3.00 × 10<sup>8</sup> m/s)',{n:1.8,tol:.02,show:'1.8'},'All 2 g becomes energy: E = 0.002 × (3.00 × 10<sup>8</sup>)<sup>2</sup> = 1.8 × 10<sup>14</sup> J, about 40 kilotonnes of TNT.'],
['exchange particles,range of forces','A force has a range of about 0.0025 fm. Using <i>R</i> ≈ ħ<i>c</i>/(<i>mc</i><sup>2</sup>) with ħ<i>c</i> = 197.3 MeV·fm, estimate the rest energy of its carrier, in GeV.',{n:197.3/.0025/1000,tol:1,show:'about 79'},'mc<sup>2</sup> ≈ 197.3/0.0025 MeV = 7.9 × 10<sup>4</sup> MeV ≈ 79 GeV: the W boson of the weak force.'],
['cosmological principle,hubble law','Galaxy A sees galaxy B recede at 7000 km/s. By the cosmological principle and Hubble\'s law, at what speed does B see A recede, in km/s?',{n:7000},'Hubble\'s law v = Hd looks the same from every galaxy: B sees A at the same distance, receding at the same 7000 km/s.']],
g:[
['half-life,activity','Half-life from two measurements',()=>{const T=pick([2,3,5,8,12,20]),t=pick([1,2,3,5,10]),A1=pick([800,1000,1200,5000]),A2=+(A1*2**(-t/T)).toFixed(1),Tc=t*Math.LN2/Math.log(A1/A2);
  return{q:`A sample's activity falls from ${A1} Bq to ${A2} Bq in ${t} hours. Find the half-life, in hours.`,a:P(Tc),ex:`A₂/A₁ = (1/2)<sup>t/T</sup>, so T = t ln 2/ln(A₁/A₂) = ${t} × 0.6931/ln(${dec(A1/A2,4)}) = ${dec(Tc,2)} h.`}}],
['activity,exponential decay','Nuclei behind an activity',()=>{const T=pick([[8.02,'days',86400],[6.01,'hours',3600],[5.27,'years',3.156e7]]),A=pick([1e6,5e6,3.7e10,1e9]),N=A*T[0]*T[2]/Math.LN2;
  return{q:`A sample with a half-life of ${T[0]} ${T[1]} has an activity of ${sig(A)} Bq. How many radioactive nuclei does it contain? (Type a power of ten as 2.5e12; 1 year = 3.156 × 10<sup>7</sup> s.)`,a:P(N),ex:`A = λN with λ = ln 2/T<sub>1/2</sub> = ${sig(Math.LN2/(T[0]*T[2]))} s<sup>−1</sup>, so N = A/λ = ${sig(N)}.`}}],
['radioactive decay','A short decay chain',()=>{const P0=pick([['U',92,238],['Th',90,232],['Ra',88,226],['Rn',86,222]]),a=R(1,3),b=R(1,2);
  return{q:`${iso(P0[2],P0[0])} (<i>Z</i> = ${P0[1]}) undergoes ${a} α decay${a>1?'s':''} and ${b} β<sup>−</sup> decay${b>1?'s':''}. Give the final nucleus's <i>Z</i> and <i>A</i>, separated by a comma.`,a:{l:[P0[1]-2*a+b,P0[2]-4*a]},ex:`Each α: Z − 2, A − 4. Each β⁻: Z + 1. Z = ${P0[1]} − ${2*a} + ${b} = ${P0[1]-2*a+b}, A = ${P0[2]} − ${4*a} = ${P0[2]-4*a}.`}}],
['equivalent dose,absorbed dose','Dose from absorbed alpha particles',()=>{const n=pick([1,2,5,10]),E=pick([4,5,6]),m=pick([.01,.1,1]),D=n*1e10*E*1.602e-13/m,H=D*20;
  return{q:`A ${m} kg piece of tissue absorbs ${n} × 10<sup>10</sup> α particles of ${E} MeV each. With an RBE of 20 for α particles, find the equivalent dose, in Sv. (1 MeV = 1.602 × 10<sup>−13</sup> J)`,a:P(H),ex:`Energy = ${n} × 10<sup>10</sup> × ${E} × 1.602 × 10<sup>−13</sup> J = ${sig(D*m)} J; dose = ${sig(D)} Gy; equivalent dose = 20 × that = ${sig(H)} Sv.`}}],
['cyclotron,particle momentum','Energy from a cyclotron',()=>{const B=pick([1,1.5,2]),r=pick([.5,.8,1]),K=(1.602e-19*B*r)**2/(2*1.673e-27)/1.602e-13;
  return{q:`Protons leave a cyclotron with a ${B} T field at an orbit radius of ${r} m. Find their kinetic energy, in MeV (non-relativistic). (<i>e</i> = 1.602 × 10<sup>−19</sup> C, <i>m<sub>p</sub></i> = 1.673 × 10<sup>−27</sup> kg, 1 MeV = 1.602 × 10<sup>−13</sup> J)`,a:P(K),ex:`r = mv/(qB) gives v = qBr/m and K = (qBr)<sup>2</sup>/(2m) = ${sig(K*1.602e-13)} J = ${dec(K,2)} MeV.`}}],
['hubble law,redshift','Distance from a small redshift',()=>{const z=pick([.005,.01,.02,.04,.05]),d=3e5*z/H0;
  return{q:`A galaxy's lines are redshifted by <i>z</i> = ${z}. With <i>H</i><sub>0</sub> = ${H0} km/s/Mpc and <i>c</i> = 3.00 × 10<sup>5</sup> km/s, how far away is it, in Mpc?`,a:P(d),ex:`v ≈ cz = ${dec(3e5*z,0)} km/s, and d = v/H₀ = ${dec(d,1)} Mpc.`}}],
['hubble time,cosmology','Age of a matter-dominated universe',()=>{const h=pick([50,60,70,75]),t=2/3*MPC/h/GYR;
  return{q:`A flat universe containing only matter has age (2/3)(1/<i>H</i><sub>0</sub>). Find it for <i>H</i><sub>0</sub> = ${h} km/s/Mpc, in billions of years. (1 Mpc = 3.086 × 10<sup>19</sup> km, 1 Gyr = 3.156 × 10<sup>16</sup> s)`,a:P(t),ex:`1/H₀ = ${dec(MPC/h/GYR,2)} Gyr, and two thirds of that is ${dec(t,2)} Gyr. Gravity slowed the expansion, so the age is less than the Hubble time; dark energy later sped it up again.`}}],
['cosmic microwave background,expansion','Temperature when the universe was smaller',()=>{const k=pick([10,100,1000,500]);
  return{q:`When distances in the universe were 1/${k} of today's, what was the temperature of the cosmic background radiation, in K? (Today: 2.725 K.)`,a:P(2.725*k),ex:`T ∝ 1/(scale factor): 2.725 × ${k} = ${dec(2.725*k,1)} K.`}}],
['dark matter','Mass between two orbits',()=>{const v=pick([200,220,250]),r1=pick([5,10]),r2=r1*pick([2,3]),dM=(v*1e3)**2*(r2-r1)*KPC/G/MSUN/1e10;
  return{q:`A galaxy's rotation curve is flat at ${v} km/s from ${r1} kpc to ${r2} kpc. How much mass lies between those radii, in units of 10<sup>10</sup> solar masses? (<i>G</i> = 6.674 × 10<sup>−11</sup> N·m<sup>2</sup>/kg<sup>2</sup>, 1 kpc = 3.086 × 10<sup>19</sup> m, <i>M</i><sub>Sun</sub> = 1.989 × 10<sup>30</sup> kg)`,a:P(dM),
  ex:`M(r) = v<sup>2</sup>r/G, so the mass between is v<sup>2</sup>(r₂ − r₁)/G = ${sig(dM*1e10*MSUN)} kg = ${dec(dM,2)} × 10<sup>10</sup> M<sub>Sun</sub>, where little light is seen.`}}],
['photon number density,expansion','Photon density in the past',()=>{const z=pick([1,9,99,999]),n=411*(1+z)**3;
  return{q:`The CMB holds 411 photons per cm<sup>3</sup> today. How many were there per cm<sup>3</sup> at redshift <i>z</i> = ${z}?`,a:P(n),ex:`Photons are neither made nor destroyed, so their density grows as (1 + z)<sup>3</sup>: 411 × ${1+z}<sup>3</sup> = ${sig(n)} per cm<sup>3</sup>.`}}],
['helium abundance,neutron-proton ratio,half-life','Helium after the neutrons have waited',()=>{const t=pick([2,3,3.75,4]),f=1/6*2**(-t/10.2);
  return{q:`After the neutron–proton conversions stop, neutrons are 1/6 of the nuclear particles. They decay with a half-life of 10.2 minutes until nucleosynthesis, ${t} minutes later, puts every remaining neutron into <sup>4</sup>He. What is the helium mass fraction? Give a decimal to 3 places.`,a:D(2*f,1.5e-3),ex:`The neutron fraction becomes (1/6)(1/2)<sup>${t}/10.2</sup> = ${dec(f,4)}, and helium takes twice that by mass: ${dec(2*f,4)}.`}}],
['threshold temperature','Thermal energy at an early temperature',()=>{const T=pick([[1e12,'10<sup>12</sup>'],[1e11,'10<sup>11</sup>'],[3e10,'3 × 10<sup>10</sup>'],[1e9,'10<sup>9</sup>']]),E=KB*T[0]/1e6;
  return{q:`When the universe was at ${T[1]} K, what was the typical thermal energy <i>k</i><sub>B</sub><i>T</i> of its particles, in MeV? (<i>k</i><sub>B</sub> = 8.617 × 10<sup>−5</sup> eV/K)`,a:P(E),ex:`8.617 × 10<sup>−5</sup> × ${sig(T[0])} eV = ${sig(E)} MeV. Particles with rest energy well below this were made freely in pairs.`}}],
['radiation era','Temperature at a given time',()=>{const t=pick([[13.8,'13.8 s'],[100,'100 s'],[180,'3 minutes'],[0.01,'0.01 s']]),T=1e10*Math.sqrt(1.09/t[0]);
  return{q:`Taking <i>t</i> ∝ 1/<i>T</i><sup>2</sup> in the radiation era, with <i>t</i> = 1.09 s at 10<sup>10</sup> K, what was the temperature at <i>t</i> = ${t[1]}? Give it in units of 10<sup>9</sup> K.`,a:P(T/1e9),ex:`T = 10<sup>10</sup> K × √(1.09/${t[0]}) = ${sig(T)} K.`}}]]};
course('cos',{fresh:1,chs:{10:'Nuclear physics (OpenStax ch. 10)',11:'Particle physics and cosmology (OpenStax ch. 11)',W:'Weinberg, The First Three Minutes'},secs:SECS,fin:FIN});}
