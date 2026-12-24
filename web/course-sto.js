// Reactions and the mole, by the sections of OpenStax Chemistry 2e, chapters 3, 4 and 9.
// Every answer is typed: numbers, coefficients, oxidation numbers, formulas with plain digits.
{const SECS=[];
// Helpers for chemistry answers. Formulas are typed with plain digits (H2O); a formula key accepts its
// elements in any order. Numbers in chemistry are rounded, so T() allows 0.6% (3 significant figures).
const SB=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const FD=f=>f.replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+SB(d));
const fx=(x,s=3)=>{if(!x)return'0';const ng=x<0;x=Math.abs(x);let e=Math.floor(Math.log10(x)),m=x/10**e;if(m<1){e--;m*=10}if(+m.toFixed(s-1)>=10){e++;m/=10}
  const r=e>=-3&&e<=5?(e>=s-1?String(Math.round(x/10**(e-s+1))*10**(e-s+1)):x.toFixed(s-1-e)):`${m.toFixed(s-1)} × 10<sup>${e<0?'−':''}${Math.abs(e)}</sup>`;return(ng?'−':'')+r};
const T=(x,s=3,r=.006)=>({n:x,tol:Math.abs(x)*r,show:fx(x,s)});
const AM={H:1.008,He:4.003,Li:6.94,Be:9.012,B:10.81,C:12.01,N:14.01,O:16.00,F:19.00,Ne:20.18,Na:22.99,Mg:24.31,Al:26.98,Si:28.09,P:30.97,S:32.06,Cl:35.45,Ar:39.95,K:39.10,Ca:40.08,
  Cr:52.00,Mn:54.94,Fe:55.85,Co:58.93,Ni:58.69,Cu:63.55,Zn:65.38,Br:79.90,Kr:83.80,Ag:107.87,Sn:118.71,I:126.90,Xe:131.29,Ba:137.33,Au:196.97,Hg:200.59,Pb:207.2,U:238.03};
function cnt(f){const o={};f.split(/[·*]/).forEach(p=>{let k=1;const m=p.match(/^(\d+)(.*)$/);if(m){k=+m[1];p=m[2]}const st=[{}];let i=0;
  while(i<p.length){const c=p[i];if(c==='('){st.push({});i++}
    else if(c===')'){i++;const d=p.slice(i).match(/^\d+/),n=d?+d[0]:1;if(d)i+=d[0].length;const t=st.pop(),u=st[st.length-1];for(const e in t)u[e]=(u[e]||0)+t[e]*n}
    else{const x=p.slice(i).match(/^([A-Z][a-z]?)(\d*)/);if(!x)throw Error('bad formula '+f);i+=x[0].length;const u=st[st.length-1];u[x[1]]=(u[x[1]]||0)+(x[2]?+x[2]:1)}}
  for(const e in st[0])o[e]=(o[e]||0)+st[0][e]*k});return o}
const MM=f=>Object.entries(cnt(f)).reduce((s,[e,n])=>s+AM[e]*n,0);
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
// A formula as an answer key: any order of its element symbols when it has no brackets, plus any names given.
const FK=(f,...names)=>({w:[...(/[()]/.test(f)?[f]:perms(f.match(/[A-Z][a-z]?\d*/g)).map(p=>p.join(''))).map(s=>s.toLowerCase()),...names],show:FD(f)});
const PL='Type the formula with plain digits, like H2O.';
const NA=6.022e23,RL=0.08206,RJ=8.314,HP=6.626e-34,CL=2.998e8;
const nm=x=>String(x).replace(/-/g,'−');
const ELN1={H:'hydrogen',C:'carbon',N:'nitrogen',O:'oxygen',Na:'sodium',Mg:'magnesium',Al:'aluminium',S:'sulfur',Cl:'chlorine',K:'potassium',Ca:'calcium',Cr:'chromium',Mn:'manganese',Fe:'iron',Cu:'copper',Ag:'silver',Au:'gold',Pb:'lead',P:'phosphorus',Ba:'barium'};
// [reactants, products, balanced coefficients]
const EQS=[[['H2','O2'],['H2O'],[2,1,2]],[['N2','H2'],['NH3'],[1,3,2]],[['CH4','O2'],['CO2','H2O'],[1,2,1,2]],[['Na','Cl2'],['NaCl'],[2,1,2]],[['Fe','O2'],['Fe2O3'],[4,3,2]],[['C4H10','O2'],['CO2','H2O'],[2,13,8,10]],
  [['KClO3'],['KCl','O2'],[2,2,3]],[['Mg','HCl'],['MgCl2','H2'],[1,2,1,1]],[['Al','HCl'],['AlCl3','H2'],[2,6,2,3]],[['C6H12O6','O2'],['CO2','H2O'],[1,6,6,6]],[['Na','H2O'],['NaOH','H2'],[2,2,2,1]],
  [['P4','O2'],['P4O10'],[1,5,1]],[['NH3','O2'],['NO','H2O'],[4,5,4,6]],[['Fe','Cl2'],['FeCl3'],[2,3,2]],[['CaCO3','HCl'],['CaCl2','H2O','CO2'],[1,2,1,1,1]],[['C2H5OH','O2'],['CO2','H2O'],[1,3,2,3]],[['Al','Fe2O3'],['Al2O3','Fe'],[2,1,1,2]]];
const eqs=(r,p,c)=>r.map((f,j)=>(c&&c[j]>1?c[j]:'')+FD(f)).join(' + ')+' → '+p.map((f,j)=>(c&&c[r.length+j]>1?c[r.length+j]:'')+FD(f)).join(' + ');
const M2=f=>MM(f).toFixed(2);
const W=(...a)=>({w:a,show:a[0]});
const K=t=>t+273.15;
// [equation as shown, reactant, its coefficient, product, its coefficient]
const RX=[['2H₂ + O₂ → 2H₂O','H2',2,'H2O',2],['N₂ + 3H₂ → 2NH₃','H2',3,'NH3',2],['CaCO₃ → CaO + CO₂','CaCO3',1,'CO2',1],['2Mg + O₂ → 2MgO','Mg',2,'MgO',2],['C₃H₈ + 5O₂ → 3CO₂ + 4H₂O','C3H8',1,'CO2',3],['2Al + 3Cl₂ → 2AlCl₃','Al',2,'AlCl3',2],['Fe₂O₃ + 3CO → 2Fe + 3CO₂','Fe2O3',1,'Fe',2],['2KClO₃ → 2KCl + 3O₂','KClO3',2,'O2',3],['C₃H₈ + 5O₂ → 3CO₂ + 4H₂O','O2',5,'H2O',4],['4NH₃ + 5O₂ → 4NO + 6H₂O','NH3',4,'H2O',6]];
// [equation, A, a, B, b, product C, c]
const RL2=[['2H₂ + O₂ → 2H₂O','H2',2,'O2',1,'H2O',2],['N₂ + 3H₂ → 2NH₃','N2',1,'H2',3,'NH3',2],['2Al + 3Cl₂ → 2AlCl₃','Al',2,'Cl2',3,'AlCl3',2],['2Na + Cl₂ → 2NaCl','Na',2,'Cl2',1,'NaCl',2],['CH₄ + 2O₂ → CO₂ + 2H₂O','CH4',1,'O2',2,'CO2',1],['4Fe + 3O₂ → 2Fe₂O₃','Fe',4,'O2',3,'Fe2O3',2],['2Mg + O₂ → 2MgO','Mg',2,'O2',1,'MgO',2]];
const GAS=[['H₂','hydrogen',2.016],['He','helium',4.003],['CH₄','methane',16.04],['NH₃','ammonia',17.03],['Ne','neon',20.18],['N₂','nitrogen',28.02],['O₂','oxygen',32.00],['Ar','argon',39.95],['CO₂','carbon dioxide',44.01],['SO₂','sulfur dioxide',64.07],['Cl₂','chlorine',70.90]];
const PU=[['atm',1],['mmHg',760],['torr',760],['kPa',101.325],['bar',1.01325],['psi',14.70]];
const AF=e=>AM[e].toFixed(Math.max(2,(String(AM[e]).split('.')[1]||'').length));

// ---- Chapter 3: Composition of substances and solutions ----
SECS.push(
{id:'3.1',t:'Formula mass and the mole concept',
q:[
['molar mass','What is the molar mass of calcium hydroxide, Ca(OH)₂, in g/mol? Use Ca 40.08, O 16.00 and H 1.008, and give 4 significant figures.',T(MM('Ca(OH)2'),4,.0015),'40.08 + 2(16.00 + 1.008) = 74.10 g/mol. The subscript 2 doubles everything in the bracket.'],
["avogadro's number,moles",'How many molecules are in 0.250 mol of water? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol and give 3 significant figures, like 1.23e23.',T(.25*NA),'0.250 × 6.022 × 10²³ = 1.51 × 10²³ molecules.'],
["avogadro's number,moles",'How many hydrogen atoms are in 1.00 mol of methane, CH₄? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol; give 3 significant figures.',T(4*NA),'Each molecule has 4 H atoms, so 1.00 mol of CH₄ holds 4.00 mol of H: 2.41 × 10²⁴ atoms.'],
['molar mass','One molecule of a substance has a mass of 7.31 × 10<sup>−23</sup> g. What is its molar mass, in g/mol? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol; give 3 significant figures.',T(7.31e-23*NA),'A mole is 6.022 × 10²³ molecules: 7.31 × 10⁻²³ × 6.022 × 10²³ = 44.0 g/mol (it could be CO₂).']],
g:[
['moles,molar mass','Grams to moles',()=>{const[s,f]=[['water','H2O'],['carbon dioxide','CO2'],['methane','CH4'],['sodium hydroxide','NaOH'],['sodium chloride','NaCl'],['glucose','C6H12O6'],['ammonia','NH3']][R(0,6)],M=MM(f),m=R(20,500)/2*(f==='C6H12O6'?2:1),n=m/M;
  return{q:`How many moles are in ${m.toFixed(1)} g of ${s} (${FD(f)})? Its molar mass is ${M.toFixed(2)} g/mol. Give 3 significant figures.`,a:T(n),ex:`${m.toFixed(1)} g ÷ ${M.toFixed(2)} g/mol = ${fx(n)} mol.`}}],
['molar mass','Molar mass of a compound',()=>{const f=['Al2(SO4)3','Ca3(PO4)2','Mg(NO3)2','K2Cr2O7','(NH4)2SO4','CuSO4','C6H12O6','NaHCO3','Fe2O3','C2H5OH','KMnO4','Ba(OH)2'][R(0,11)],c=cnt(f),M=MM(f);
  return{q:`What is the molar mass of ${FD(f)}, in g/mol? Use ${Object.keys(c).map(e=>e+' '+AF(e)).join(', ')}, and give 4 significant figures.`,a:T(M,4,.002),ex:`${Object.entries(c).map(([e,n])=>`${n>1?n+' × ':''}${AF(e)}`).join(' + ')} = ${fx(M,4)} g/mol.`}}],
["avogadro's number,moles",'Atoms in a sample of an element',()=>{const e=['C','Fe','Cu','Al','Au','Ag','Na','Mg','S','Pb'][R(0,9)],m=R(10,200)/10,N=m/AM[e]*NA;
  return{q:`How many atoms are in ${m.toFixed(1)} g of ${ELN1[e]} (${AF(e)} g/mol)? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol and give 3 significant figures, like 1.23e23.`,a:T(N),ex:`${m.toFixed(1)}/${AF(e)} = ${fx(m/AM[e])} mol, times 6.022 × 10²³ = ${fx(N)} atoms.`}}]]},

{id:'3.2',t:'Determining empirical and molecular formulas',
q:[
['percent composition','What is the percent by mass of nitrogen in ammonium nitrate, NH₄NO₃? Use N 14.01, H 1.008 and O 16.00; give 3 significant figures.',T(100*2*14.01/MM('NH4NO3')),'Two N per formula unit: 28.02/80.05 = 35.0%.'],
['empirical formulas','A compound is 40.0% C, 6.71% H and 53.3% O by mass. What is its empirical formula? '+PL,FK('CH2O'),'In 100 g: 40.0/12.01 = 3.33 mol C, 6.71/1.008 = 6.66 mol H, 53.3/16.00 = 3.33 mol O. Divide by 3.33: 1 : 2 : 1.'],
['molecular formulas','A compound has the empirical formula CH and a molar mass of 78.1 g/mol. What is its molecular formula? '+PL,FK('C6H6'),'CH has mass 13.02, and 78.1/13.02 = 6, so the formula is C₆H₆ (benzene).'],
['percent composition','How many grams of iron are in 100.0 g of iron(III) oxide, Fe₂O₃? Use Fe 55.85 and O 16.00; give 3 significant figures.',T(100*2*55.85/MM('Fe2O3')),'Fe₂O₃ is 111.70/159.70 = 69.9% iron by mass, so 100.0 g holds 69.9 g of iron.']],
g:[
['percent composition','Mass percent of an element',()=>{const f=['H2O','CO2','NaCl','CaCO3','C6H12O6','NH3','H2SO4','Fe2O3','C2H5OH','KNO3','Al2O3','CH4'][R(0,11)],c=cnt(f),E=Object.keys(c),e=E[R(0,E.length-1)],p=100*AM[e]*c[e]/MM(f);
  return{q:`What is the percent by mass of ${ELN1[e]} in ${FD(f)}? Use ${E.map(x=>x+' '+AF(x)).join(', ')}, and give 3 significant figures.`,a:T(p),ex:`${c[e]>1?c[e]+' × ':''}${AF(e)} = ${(AM[e]*c[e]).toFixed(2)} g of ${e} in ${MM(f).toFixed(2)} g: ${fx(p)}%.`}}],
['empirical formulas','Empirical formula from percentages',()=>{const f=['CH2O','C2H5','NO2','Fe2O3','K2Cr2O7','C3H4O3','CH4N2O','KMnO4','Na2SO4','P2O5','N2O','C2H3Cl','CH2','MgCl2','C4H5N2O'][R(0,14)],c=cnt(f),E=Object.keys(c),M=MM(f),P=E.map(e=>(100*AM[e]*c[e]/M).toFixed(2));
  const mo=E.map((e,j)=>P[j]/AM[e]),mn=Math.min(...mo);
  return{q:`A compound is ${E.map((e,j)=>P[j]+'% '+ELN1[e]).join(', ').replace(/, ([^,]*)$/,' and $1')} by mass. What is its empirical formula? Use ${E.map(e=>e+' '+AF(e)).join(', ')}. ${PL} (The elements may be in any order.)`,a:FK(f),
  ex:`In 100 g: ${E.map((e,j)=>`${P[j]}/${AF(e)} = ${mo[j].toFixed(3)} mol ${e}`).join(', ')}. Divide by the smallest and scale to whole numbers: ${E.map(e=>c[e]).join(' : ')}, so ${FD(f)}.`}}],
['molecular formulas','Molecular formula from an empirical formula',()=>{const[e,n]=[['CH2O',6],['CH',2],['CH2',3],['NO2',2],['C2H5',2],['CH2O',2],['P2O5',2],['CH',6],['C2H4O',2],['BH3',2],['CH2',4],['C3H4',3]][R(0,11)],c=cnt(e),f=Object.keys(c).map(x=>x+(c[x]*n>1?c[x]*n:'')).join(''),M=MM(f);
  return{q:`A compound has the empirical formula ${FD(e)} and a molar mass of ${M.toFixed(1)} g/mol. What is its molecular formula? ${PL}`,a:FK(f),ex:`${FD(e)} has a mass of ${MM(e).toFixed(2)} g/mol, and ${M.toFixed(1)}/${MM(e).toFixed(2)} = ${n}, so the molecular formula is ${FD(f)}.`}}]]},

{id:'3.3',t:'Molarity',
q:[
['molarity','What is the molarity of a solution made by dissolving 5.85 g of NaCl (58.44 g/mol) in water to make 250. mL of solution? Give 3 significant figures.',T(5.85/58.44/.25),'5.85/58.44 = 0.100 mol in 0.250 L: 0.400 M.'],
['dilution','How many mL of 12.0 M HCl are needed to make 500. mL of 1.50 M HCl? Give 3 significant figures.',T(1.5*500/12),'The moles of HCl stay the same: C₁V₁ = C₂V₂, so V₁ = 1.50 × 500./12.0 = 62.5 mL.'],
['molarity,moles','How many moles of KOH are in 35.0 mL of 0.150 M KOH? Give 3 significant figures, like 1.23e-3.',T(.035*.15),'n = MV = 0.150 mol/L × 0.0350 L = 5.25 × 10⁻³ mol.'],
['ion concentrations,molarity','What is the molarity of chloride ions in 0.20 M CaCl₂?',{n:.4,tol:.002,show:'0.40'},'Each CaCl₂ gives one Ca²⁺ and two Cl⁻, so [Cl⁻] = 2 × 0.20 = 0.40 M.']],
g:[
['molarity','Molarity from mass and volume',()=>{const[s,f]=[['sodium chloride','NaCl'],['potassium chloride','KCl'],['glucose','C6H12O6'],['sodium hydroxide','NaOH'],['copper(II) sulfate','CuSO4'],['potassium nitrate','KNO3']][R(0,5)],M=MM(f),m=R(10,200)/10,V=R(10,100)*10,c=m/M/(V/1000);
  return{q:`${m.toFixed(1)} g of ${s} (${FD(f)}, ${M.toFixed(2)} g/mol) is dissolved to make ${V} mL of solution. What is its molarity? Give 3 significant figures.`,a:T(c),ex:`${m.toFixed(1)}/${M.toFixed(2)} = ${fx(m/M)} mol in ${fx(V/1000)} L: ${fx(c)} M.`}}],
['dilution','Dilution',()=>{const k=R(0,1),C1=R(10,60)/10,V2=R(5,50)*10;if(k){const C2=+(C1*R(5,40)/100).toFixed(3),V1=C2*V2/C1;return{q:`How many mL of ${C1.toFixed(1)} M stock solution are needed to make ${V2} mL of ${C2} M solution? Give 3 significant figures.`,a:T(V1),ex:`C₁V₁ = C₂V₂: V₁ = ${C2} × ${V2}/${C1.toFixed(1)} = ${fx(V1)} mL.`}}
  const V1=R(5,50),Vt=V1+R(5,40)*10,C2=C1*V1/Vt;return{q:`${V1} mL of ${C1.toFixed(1)} M solution is diluted with water to a total volume of ${Vt} mL. What is the new concentration, in M? Give 3 significant figures.`,a:T(C2),ex:`The moles stay the same: C₂ = ${C1.toFixed(1)} × ${V1}/${Vt} = ${fx(C2)} M.`}}],
['molarity,moles','Mass of solute needed',()=>{const[s,f]=[['sodium chloride','NaCl'],['potassium permanganate','KMnO4'],['glucose','C6H12O6'],['sodium hydroxide','NaOH'],['silver nitrate','AgNO3'],['calcium chloride','CaCl2']][R(0,5)],M=MM(f),V=R(5,100)*10,c=R(5,200)/100,m=c*V/1000*M;
  return{q:`How many grams of ${s} (${FD(f)}, ${M.toFixed(2)} g/mol) are needed to make ${V} mL of ${c.toFixed(2)} M solution? Give 3 significant figures.`,a:T(m),ex:`${c.toFixed(2)} mol/L × ${fx(V/1000)} L = ${fx(c*V/1000)} mol, times ${M.toFixed(2)} g/mol = ${fx(m)} g.`}}]]},

{id:'3.4',t:'Other units for solution concentrations',
q:[
['mass percent','A solution contains 15.0 g of sugar in 85.0 g of water. What is the mass percent of sugar?',{n:15,tol:.05,show:'15.0'},'15.0 g of solute in 15.0 + 85.0 = 100.0 g of solution: 15.0%.'],
['ppm','A 1.00 L sample of water (1.00 kg) contains 2.5 mg of fluoride. What is the fluoride concentration in ppm by mass?',{n:2.5,tol:.01},'ppm = (mass of solute/mass of solution) × 10⁶ = (0.0025 g/1000 g) × 10⁶ = 2.5 ppm. For dilute water solutions, 1 ppm is 1 mg per kg (about 1 mg/L).'],
['volume percent','How many mL of ethanol are in 750. mL of wine that is 12.5% ethanol by volume? Give 3 significant figures.',T(.125*750),'0.125 × 750. mL = 93.8 mL.'],
['mass-volume percent','Saline is 0.90% (m/v) NaCl, meaning 0.90 g per 100 mL. How many grams of NaCl are in 500. mL of it?',{n:4.5,tol:.03,show:'4.5'},'0.90 g/100 mL × 500. mL = 4.5 g.'],
['mass percent,molarity','Concentrated hydrochloric acid is 37.2% HCl by mass and has a density of 1.19 g/mL. What is its molarity? HCl is 36.46 g/mol; give 3 significant figures.',T(1000*1.19*.372/36.46),'One litre weighs 1190 g, of which 37.2% is HCl: 442.7 g, or 12.1 mol. So 12.1 M.']],
g:[
['mass percent','Mass of solute from mass percent',()=>{const[s,t]=[['sodium chloride','salt water'],['sucrose','a sugar solution'],['hydrogen peroxide','a peroxide solution'],['acetic acid','vinegar'],['potassium nitrate','a fertiliser solution']][R(0,4)],m=R(5,50)*10,p=R(10,250)/10,x=m*p/100;
  return{q:`How many grams of ${s} are in ${m} g of ${t} that is ${p.toFixed(1)}% ${s} by mass? Give 3 significant figures.`,a:T(x),ex:`${p.toFixed(1)}/100 × ${m} g = ${fx(x)} g.`}}],
['ppm','Parts per million or billion',()=>{const k=R(0,1),L=R(2,20)/2,m=k?R(5,90)/10:R(5,95),c=k?m/L:m/L;const sub=['lead','arsenic','nitrate','mercury','copper'][R(0,4)];
  return{q:`A ${L.toFixed(1)} L sample of water (${L.toFixed(1)} kg) contains ${k?m.toFixed(1)+' mg':m+' µg'} of ${sub}. What is its concentration in ${k?'ppm':'ppb'} by mass? Give 3 significant figures.`,a:T(c),ex:k?`1 ppm is 1 mg per kg of solution: ${m.toFixed(1)} mg/${L.toFixed(1)} kg = ${fx(c)} ppm.`:`1 ppb is 1 µg per kg of solution: ${m} µg/${L.toFixed(1)} kg = ${fx(c)} ppb.`}}]]});

// ---- Chapter 4: Stoichiometry of chemical reactions ----
SECS.push(
{id:'4.1',t:'Writing and balancing chemical equations',
q:[
['balancing equations,conservation laws','Balance C₃H₈ + O₂ → CO₂ + H₂O. Give the four coefficients in order, in smallest whole numbers, separated by commas.',{l:[1,5,3,4]},'A balanced equation must conserve the number of each kind of atom (not of molecules): 3 C gives 3CO₂, 8 H gives 4H₂O, and then 10 O on the right needs 5O₂.','sto-16minzo'],
['balancing equations','Balance Al + O₂ → Al₂O₃. Give the three coefficients in order, in smallest whole numbers.',{l:[4,3,2]},'Oxygen needs a multiple of 6 on both sides: 3O₂ and 2Al₂O₃, then 4Al.'],
['net ionic equations','Solutions of AgNO₃ and NaCl are mixed. In the net ionic equation Ag<sup>+</sup>(aq) + Cl<sup>−</sup>(aq) → ?, what solid forms? '+PL,FK('AgCl'),'Silver chloride precipitates; Na⁺ and NO₃⁻ are spectator ions and are left out of the net ionic equation.'],
['balancing equations','Balance Fe₂O₃ + CO → Fe + CO₂. Give the four coefficients in order, in smallest whole numbers.',{l:[1,3,2,3]},'Two Fe need 2Fe. Fe₂O₃ gives 3 O to the CO, so 3CO becomes 3CO₂.'],
['balancing equations','Balance C₂H₆ + O₂ → CO₂ + H₂O. Give the four coefficients in order, in smallest whole numbers.',{l:[2,7,4,6]},'1 C₂H₆ gives 2CO₂ and 3H₂O, which need 7/2 O₂; double everything to clear the fraction.']],
g:[
['balancing equations','Balance an equation',()=>{const[r,p,c]=EQS[R(0,EQS.length-1)];
  return{q:`Balance ${eqs(r,p)}. Give the coefficients in order, in smallest whole numbers, separated by commas (write 1 where there is no coefficient).`,a:{l:c},ex:`${eqs(r,p,c)}: each kind of atom now appears the same number of times on both sides.`}}],
['balancing equations,conservation laws','Atoms in the reactants',()=>{const[f,nmz]=[['Ca(OH)2','calcium hydroxide'],['Al2(SO4)3','aluminium sulfate'],['C6H12O6','glucose'],['Fe2O3','iron(III) oxide'],['(NH4)2SO4','ammonium sulfate'],['Mg(NO3)2','magnesium nitrate']][R(0,5)],k=R(2,6),c=cnt(f),E=Object.keys(c),e=E[R(0,E.length-1)];
  return{q:`An equation has ${k}${FD(f)} (${nmz}) among its reactants. How many ${ELN1[e]} atoms does this term represent?`,a:k*c[e],ex:`Each ${FD(f)} has ${c[e]} ${e}, and the coefficient ${k} multiplies the whole formula: ${k} × ${c[e]} = ${k*c[e]}.`}}]]},

{id:'4.2',t:'Classifying chemical reactions',
q:[
['oxidation and reduction','In 2Na + Cl₂ → 2NaCl, sodium is oxidised: it loses electrons. What is the oxidation number of sodium in NaCl? Give a signed number.',{n:1,show:'+1'},'It goes from 0 in the metal to +1. Oxidation is loss and reduction is gain; chlorine goes from 0 to −1, so the two always happen together.','sto-kho7pw'],
['oxidation numbers','What is the oxidation number of manganese in KMnO₄? Give a signed number.',{n:7,show:'+7'},'K is +1 and each O is −2: +1 + x + 4(−2) = 0, so x = +7.'],
['oxidation numbers','What is the oxidation number of sulfur in H₂SO₄? Give a signed number.',{n:6,show:'+6'},'2(+1) + x + 4(−2) = 0, so x = +6.'],
['solubility rules,precipitation','Solutions of BaCl₂ and Na₂SO₄ are mixed and a precipitate forms. What is it? '+PL,FK('BaSO4'),'Sulfates are mostly soluble, but barium sulfate is an exception; NaCl stays dissolved.'],
['acid-base reactions','Hydrochloric acid is neutralised by sodium hydroxide. Besides water, what salt forms? '+PL,FK('NaCl'),'HCl + NaOH → NaCl + H₂O: the acid\'s H⁺ and the base\'s OH⁻ make water, leaving the salt.'],
['oxidation and reduction','In Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, which element is reduced? Give its symbol.',{w:['cu','copper'],show:'Cu'},'Cu²⁺ gains two electrons to become Cu metal (reduction); zinc loses them (oxidation).']],
g:[
['oxidation numbers','Oxidation number of an atom',()=>{const[f,e,o]=[['K2Cr2O7','Cr',6],['NH3','N',-3],['NO3^-','N',5],['CO2','C',4],['CH4','C',-4],['SO2','S',4],['ClO4^-','Cl',7],['PO4^3-','P',5],['H2O2','O',-1],['MnO2','Mn',4],['NO2','N',4],['HClO','Cl',1],['CO','C',2],['CrO4^2-','Cr',6],['NaH','H',-1],['Fe2O3','Fe',3],['SO3^2-','S',4],['N2O','N',1]][R(0,17)];
  const sp=FD(f.replace(/\^.*/,''))+(f.includes('^')?'<sup>'+f.split('^')[1].replace('-','−')+'</sup>':'');
  return{q:`What is the oxidation number of ${e} in ${sp}? Give a signed number.`,a:{n:o,show:nm(o>0?'+'+o:o)},ex:`The oxidation numbers must add up to the ${f.includes('^')?'charge on the ion':'charge, 0'}. Using H = +1 (−1 with a metal) and O = −2 (−1 in a peroxide), ${e} is ${nm(o>0?'+'+o:o)}.`}}],
['solubility rules','Soluble or insoluble',()=>{const[f,s,why]=[['AgCl',0,'chlorides are soluble except those of Ag⁺, Pb²⁺ and Hg₂²⁺'],['PbI2',0,'iodides are soluble except those of Ag⁺, Pb²⁺ and Hg₂²⁺'],['BaSO4',0,'sulfates are soluble except those of Ba²⁺, Sr²⁺, Pb²⁺ and a few others'],['CaCO3',0,'carbonates are insoluble except those of group 1 and ammonium'],['NaNO3',1,'all nitrates are soluble'],['KCl',1,'group 1 compounds are soluble'],['(NH4)2SO4',1,'ammonium compounds are soluble'],['Mg(OH)2',0,'hydroxides are insoluble except those of group 1 and a few heavy group 2 ions'],['Pb(NO3)2',1,'all nitrates are soluble'],['Na2CO3',1,'group 1 compounds are soluble'],['CuS',0,'sulfides are insoluble except those of groups 1 and 2 and ammonium'],['Fe(OH)3',0,'hydroxides are insoluble except those of group 1 and a few heavy group 2 ions'],['K3PO4',1,'group 1 compounds are soluble'],['Ca3(PO4)2',0,'phosphates are insoluble except those of group 1 and ammonium'],['BaCl2',1,'chlorides are soluble except those of Ag⁺, Pb²⁺ and Hg₂²⁺'],['AgNO3',1,'all nitrates are soluble']][R(0,15)];
  return{q:`Is ${FD(f)} soluble or insoluble in water? Answer soluble or insoluble.`,a:s?W('soluble'):W('insoluble'),ex:`${s?'Soluble':'Insoluble'}: ${why}.`}}]]},

{id:'4.3',t:'Reaction stoichiometry',
q:[
['mole ratios,stoichiometry','In N₂ + 3H₂ → 2NH₃, how many moles of H₂ are needed to make 5.0 mol of NH₃?',{n:7.5,tol:.05},'The ratio is 3 mol H₂ to 2 mol NH₃: 5.0 × 3/2 = 7.5 mol.'],
['mass-to-mass stoichiometry','What mass of O₂, in grams, is needed to burn 10.0 g of methane completely, CH₄ + 2O₂ → CO₂ + 2H₂O? CH₄ is 16.04 g/mol and O₂ 32.00 g/mol; give 3 significant figures.',T(10/16.04*2*32),'10.0/16.04 = 0.623 mol CH₄ needs 1.247 mol O₂, which is 39.9 g. Convert grams to moles, use the mole ratio, then convert back.'],
['mass-to-mass stoichiometry','Heating calcium carbonate gives CaCO₃ → CaO + CO₂. What mass of CO₂, in grams, comes from 25.0 g of CaCO₃ (100.09 g/mol)? CO₂ is 44.01 g/mol; give 3 significant figures.',T(25/100.09*44.01),'25.0/100.09 = 0.250 mol CaCO₃ gives 0.250 mol CO₂: 11.0 g.'],
["avogadro's number,mole ratios",'2KClO₃ → 2KCl + 3O₂. How many O₂ molecules come from 2.00 mol of KClO₃? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol; give 3 significant figures.',T(3*NA),'2 mol KClO₃ gives 3 mol O₂, which is 3.00 × 6.022 × 10²³ = 1.81 × 10²⁴ molecules.']],
g:[
['mole ratios,stoichiometry','Mole ratios',()=>{let n=R(1,8);return{q:`CH₄ + 2O₂ → CO₂ + 2H₂O. How many grams of water come from burning ${n} mol of CH₄? (H₂O is 18 g/mol.)`,a:36*n,ex:`${n} mol CH₄ gives ${2*n} mol water: ${2*n} × 18 = ${36*n} g.`}}],
['mass-to-mass stoichiometry','Grams of product from grams of reactant',()=>{const[e,A,a,B,b]=RX[R(0,RX.length-1)],m=R(10,200)/2,x=m/MM(A)*b/a*MM(B);
  return{q:`${e}. What mass of ${FD(B)}, in grams, forms from ${m.toFixed(1)} g of ${FD(A)}? Use ${FD(A)} ${M2(A)} g/mol and ${FD(B)} ${M2(B)} g/mol; give 3 significant figures.`,a:T(x),
  ex:`${m.toFixed(1)}/${M2(A)} = ${fx(m/MM(A))} mol ${FD(A)}, times ${b}/${a} = ${fx(m/MM(A)*b/a)} mol ${FD(B)}, times ${M2(B)} = ${fx(x)} g.`}}],
['mole ratios','Moles of one substance from another',()=>{const[e,A,a,B,b]=RX[R(0,RX.length-1)],n=R(2,40)/4,x=n*b/a;
  return{q:`${e}. How many moles of ${FD(B)} form from ${n} mol of ${FD(A)}? Give 3 significant figures.`,a:T(x),ex:`The equation gives ${b} mol ${FD(B)} per ${a} mol ${FD(A)}: ${n} × ${b}/${a} = ${fx(x)} mol.`}}]]},

{id:'4.4',t:'Reaction yields',
q:[
['limiting reactant,stoichiometry','3 mol of H₂ and 1 mol of O₂ react to form water, 2H₂ + O₂ → 2H₂O. How many moles of H₂ are left over?',{n:1},'1 mol O₂ uses up only 2 mol H₂ and runs out first, so O₂ is the limiting reactant and 1 mol H₂ is left.','sto-19p8tgs'],
['percent yield','A reaction has a theoretical yield of 25.0 g, and 21.3 g of product is collected. What is the percent yield? Give 3 significant figures.',T(100*21.3/25),'21.3/25.0 × 100% = 85.2%.'],
['limiting reactant,theoretical yield','5.00 g of H₂ and 5.00 g of N₂ react: N₂ + 3H₂ → 2NH₃. What is the theoretical yield of NH₃, in grams? Use H₂ 2.016, N₂ 28.02 and NH₃ 17.03 g/mol; give 3 significant figures.',T(5/28.02*2*17.03),'5.00 g N₂ is 0.178 mol and needs 0.535 mol H₂, but 2.48 mol H₂ is there, so N₂ limits. 0.178 mol N₂ gives 0.357 mol NH₃ = 6.08 g.'],
['limiting reactant','2.0 mol of Al and 2.0 mol of Cl₂ react: 2Al + 3Cl₂ → 2AlCl₃. Which reactant is limiting? '+PL,{w:['cl2','chlorine'],show:'Cl₂'},'2.0 mol Al would need 3.0 mol Cl₂, but only 2.0 mol is there, so Cl₂ runs out first.']],
g:[
['limiting reactant,theoretical yield','Limiting reactant and yield in moles',()=>{const[e,A,a,B,b,C,c]=RL2[R(0,RL2.length-1)];let nA,nB;do{nA=R(1,10)/2;nB=R(1,10)/2}while(Math.abs(nA/a-nB/b)<1e-9);const y=Math.min(nA/a,nB/b)*c,lim=nA/a<nB/b?A:B;
  return{q:`${e}. ${nA} mol of ${FD(A)} and ${nB} mol of ${FD(B)} react. How many moles of ${FD(C)} can form at most? Give 3 significant figures.`,a:T(y),
  ex:`${FD(A)} could make ${fx(nA/a*c)} mol and ${FD(B)} could make ${fx(nB/b*c)} mol of ${FD(C)}. ${FD(lim)} gives less, so it is limiting: ${fx(y)} mol.`}}],
['percent yield','Percent yield from masses',()=>{const[e,A,a,B,b]=RX[R(0,RX.length-1)],m=R(20,200)/2,th=m/MM(A)*b/a*MM(B),p=R(600,980)/10,act=+(th*p/100).toPrecision(3),pc=100*act/th;
  return{q:`${e}. ${m.toFixed(1)} g of ${FD(A)} reacts completely and ${act} g of ${FD(B)} is collected. What is the percent yield? Use ${FD(A)} ${M2(A)} g/mol and ${FD(B)} ${M2(B)} g/mol; give 3 significant figures.`,a:T(pc),
  ex:`Theoretical yield: ${m.toFixed(1)}/${M2(A)} × ${b}/${a} × ${M2(B)} = ${fx(th)} g. Percent yield = ${act}/${fx(th)} × 100% = ${fx(pc)}%.`}}],
['limiting reactant','Excess reactant left over',()=>{const[e,A,a,B,b]=RL2[R(0,RL2.length-1)];let nA,nB;do{nA=R(1,10)/2;nB=R(1,10)/2}while(Math.abs(nA/a-nB/b)<1e-9);const r=Math.min(nA/a,nB/b),ex=nA/a>r?A:B,left=ex===A?nA-r*a:nB-r*b;
  return{q:`${e}. ${nA} mol of ${FD(A)} and ${nB} mol of ${FD(B)} react until one runs out. How many moles of the other are left over? Give 3 significant figures.`,a:T(left),
  ex:`${FD(ex===A?B:A)} runs out first. It uses ${fx(ex===A?r*a:r*b)} mol of ${FD(ex)}, leaving ${ex===A?nA:nB} − ${fx(ex===A?r*a:r*b)} = ${fx(left)} mol.`}}]]},

{id:'4.5',t:'Quantitative chemical analysis',
q:[
['titration','25.00 mL of HCl solution is neutralised by 31.20 mL of 0.1000 M NaOH. What is the molarity of the HCl? Give 4 significant figures.',T(.0312*.1/.025,4,.0015),'mol NaOH = 0.03120 × 0.1000 = 3.120 × 10⁻³ = mol HCl (1 : 1). 3.120 × 10⁻³/0.02500 L = 0.1248 M.'],
['titration','How many mL of 0.200 M NaOH are needed to neutralise 20.0 mL of 0.150 M H₂SO₄? Give 3 significant figures.',T(2*.02*.15/.2*1000),'H₂SO₄ gives two H⁺: 2 × 0.0200 × 0.150 = 6.00 × 10⁻³ mol NaOH, which is 30.0 mL of 0.200 M.'],
['gravimetric analysis','All the chloride in a 0.500 g sample is precipitated as AgCl, giving 1.000 g of AgCl (143.32 g/mol). What is the mass percent of chlorine (35.45 g/mol) in the sample? Give 3 significant figures.',T(100*35.45/143.32/.5),'1.000 g AgCl holds 1.000 × 35.45/143.32 = 0.2473 g Cl, which is 49.5% of 0.500 g.'],
['combustion analysis','Burning a hydrocarbon in excess oxygen gives 8.80 g of CO₂ and 4.50 g of H₂O. What is its empirical formula? Use CO₂ 44.01 and H₂O 18.02 g/mol. '+PL,FK('C2H5'),'8.80/44.01 = 0.200 mol C; 4.50/18.02 = 0.250 mol H₂O, so 0.499 mol H. C : H = 0.200 : 0.500 = 2 : 5.']],
g:[
['titration','Concentration from a titration',()=>{const[a,nH]=[['HCl',1],['HNO₃',1],['H₂SO₄',2]][R(0,2)],Va=R(10,50),Mb=R(50,200)/1000,Vb=R(100,450)/10,Ma=Mb*Vb/1000/nH/(Va/1000);
  return{q:`${Va}.00 mL of ${a} solution is neutralised by ${Vb.toFixed(2)} mL of ${Mb.toFixed(4)} M NaOH. What is the molarity of the ${a}? Give 3 significant figures.`,a:T(Ma),
  ex:`mol NaOH = ${fx(Vb/1000,4)} L × ${Mb.toFixed(4)} = ${fx(Mb*Vb/1000)} mol${nH>1?`; ${a} gives 2 H⁺, so mol acid is half that`:', equal to mol acid'}. Molarity = ${fx(Mb*Vb/1000/nH)}/${fx(Va/1000)} L = ${fx(Ma)} M.`}}],
['gravimetric analysis','Mass percent from a precipitate',()=>{const k=R(0,1),s=R(200,900)/1000,p=k?['AgCl',143.32,'Cl',35.45,'chloride','chlorine']:['BaSO4',233.39,'S',32.06,'sulfate','sulfur'],frac=R(5,50)/100,pm=+(s*frac*p[1]/p[3]).toFixed(4),pc=100*pm*p[3]/p[1]/s;
  return{q:`All the ${p[4]} in a ${s.toFixed(3)} g sample is precipitated as ${FD(p[0])} (${p[1]} g/mol), giving ${pm.toFixed(4)} g of precipitate. What is the mass percent of ${p[5]} (${p[3]} g/mol) in the sample? Give 3 significant figures.`,a:T(pc),
  ex:`The precipitate holds ${pm.toFixed(4)} × ${p[3]}/${p[1]} = ${fx(pm*p[3]/p[1])} g of ${p[2]}, which is ${fx(pc)}% of ${s.toFixed(3)} g.`}}]]});

// ---- Chapter 9: Gases ----
SECS.push(
{id:'9.1',t:'Gas pressure',
q:[
['pressure units','Convert 745 torr to atm. Give 3 significant figures.',T(745/760),'1 atm = 760 torr: 745/760 = 0.980 atm.'],
['pressure units','Convert 1.50 atm to kPa. Give 3 significant figures.',T(1.5*101.325),'1 atm = 101.325 kPa: 1.50 × 101.325 = 152 kPa.'],
['manometers','In an open-ended mercury manometer, the mercury stands 25.0 mm higher on the side open to the air than on the side joined to the gas. The atmospheric pressure is 760.0 mmHg. What is the gas pressure, in mmHg?',{n:785,tol:.5,show:'785.0'},'The gas pushes the mercury further than the air does, so its pressure is higher: 760.0 + 25.0 = 785.0 mmHg.'],
['barometers,pressure units','Mercury is 13.6 times denser than water, and 1.00 atm holds up a 760. mm column of mercury. How tall a column of water, in metres, does 1.00 atm hold up? Give 3 significant figures.',T(.76*13.6),'The column must weigh the same per unit area, so it is 13.6 times taller: 0.760 m × 13.6 = 10.3 m.'],
['pressure units','A force of 100. N presses evenly on an area of 0.0250 m². What is the pressure, in Pa?',T(4000),'P = F/A = 100./0.0250 = 4.00 × 10³ Pa (1 Pa = 1 N/m²).']],
g:[
['pressure units','Convert a pressure',()=>{let i=R(0,5),j=R(0,5);while(i===j||PU[i][1]===PU[j][1])j=R(0,5);const v=+(PU[i][1]*R(50,250)/100).toPrecision(3),x=v/PU[i][1]*PU[j][1];
  return{q:`Convert ${v} ${PU[i][0]} to ${PU[j][0]}. Use 1 atm = 760 mmHg = 760 torr = 101.325 kPa = 1.01325 bar = 14.70 psi, and give 3 significant figures.`,a:T(x),ex:`${v} ${PU[i][0]} × (${PU[j][1]} ${PU[j][0]}/${PU[i][1]} ${PU[i][0]}) = ${fx(x)} ${PU[j][0]}.`}}],
['manometers','Gas pressure from a manometer',()=>{const k=R(0,2),h=R(5,150),Pa=R(740,775);
  if(k===2)return{q:`In a closed-end mercury manometer (vacuum above the mercury on the closed side), the mercury on the closed side stands ${h} mm higher than on the gas side. What is the gas pressure, in mmHg?`,a:h,ex:`With a vacuum on the closed side, the gas alone holds up the ${h} mm difference: ${h} mmHg.`};
  const P=k?Pa+h:Pa-h;return{q:`In an open-ended mercury manometer, the mercury stands ${h} mm higher on the ${k?'open':'gas'} side than on the ${k?'gas':'open'} side. The atmospheric pressure is ${Pa} mmHg. What is the gas pressure, in mmHg?`,a:P,
  ex:k?`The gas pushes the mercury up the open side, so it is above atmospheric pressure: ${Pa} + ${h} = ${P} mmHg.`:`The air pushes the mercury up the gas side, so the gas is below atmospheric pressure: ${Pa} − ${h} = ${P} mmHg.`}}]]},

{id:'9.2',t:'Relating pressure, volume, amount, and temperature: the ideal gas law',
q:[
["boyle's law,gas laws",'At constant temperature and amount, a gas at 1.20 atm is squeezed to half its volume. What is its new pressure, in atm?',{n:2.4,tol:.01},'PV = nRT with n and T fixed means PV stays constant (Boyle\'s law): halving V doubles P.','sto-rtwjj'],
["charles's law",'A balloon holds 2.00 L at 25 °C. What is its volume at 100. °C and the same pressure? Give 3 significant figures.',T(2*373.15/298.15),'V/T stays constant, with T in kelvin: 2.00 × 373.15/298.15 = 2.50 L.'],
['ideal gas law','How many moles of gas occupy 10.0 L at 2.00 atm and 300. K? Use <i>R</i> = 0.08206 L atm/(mol K) and give 3 significant figures.',T(20/(RL*300)),'n = PV/RT = (2.00)(10.0)/(0.08206 × 300.) = 0.812 mol.'],
['standard molar volume','What volume, in L, does 1.00 mol of an ideal gas occupy at STP, 273.15 K and 1 atm? Use <i>R</i> = 0.08206 L atm/(mol K); give 3 significant figures.',T(RL*273.15),'V = nRT/P = 0.08206 × 273.15 = 22.4 L, the standard molar volume.'],
['combined gas law','A gas at 1.00 atm, 300. K and 5.00 L is heated to 400. K and compressed to 2.50 L. What is its new pressure, in atm? Give 3 significant figures.',T(5/300*400/2.5),'P₁V₁/T₁ = P₂V₂/T₂: P₂ = 1.00 × (5.00/2.50) × (400./300.) = 2.67 atm.']],
g:[
['ideal gas law','Solve PV = nRT',()=>{const k=R(0,3),n=R(5,50)/10,T0=R(250,450),V=R(10,100)/2,P=n*RL*T0/V;const L='Use <i>R</i> = 0.08206 L atm/(mol K) and give 3 significant figures.';
  const Pr=+P.toPrecision(3);
  const[q,a,e]=k===0?[`What is the pressure, in atm, of ${n.toFixed(1)} mol of gas in ${V.toFixed(1)} L at ${T0} K? ${L}`,P,`P = nRT/V = ${n.toFixed(1)} × 0.08206 × ${T0}/${V.toFixed(1)} = ${fx(P)} atm.`]
   :k===1?[`What volume, in L, do ${n.toFixed(1)} mol of gas occupy at ${Pr} atm and ${T0} K? ${L}`,n*RL*T0/Pr,`V = nRT/P = ${n.toFixed(1)} × 0.08206 × ${T0}/${Pr} = ${fx(n*RL*T0/Pr)} L.`]
   :k===2?[`How many moles of gas are in a ${V.toFixed(1)} L container at ${Pr} atm and ${T0} K? ${L}`,Pr*V/(RL*T0),`n = PV/RT = ${Pr} × ${V.toFixed(1)}/(0.08206 × ${T0}) = ${fx(Pr*V/(RL*T0))} mol.`]
   :[`At what temperature, in K, do ${n.toFixed(1)} mol of gas in ${V.toFixed(1)} L have a pressure of ${Pr} atm? ${L}`,Pr*V/(n*RL),`T = PV/nR = ${Pr} × ${V.toFixed(1)}/(${n.toFixed(1)} × 0.08206) = ${fx(Pr*V/(n*RL))} K.`];
  return{q,a:T(a),ex:e}}],
['gas laws','Two-state gas law',()=>{const k=R(0,3);if(k===0){const P1=R(50,300)/100,V1=R(10,100)/10,V2=R(10,100)/10,P2=P1*V1/V2;return{q:`A gas at ${P1.toFixed(2)} atm occupies ${V1.toFixed(1)} L. At the same temperature, what is its pressure, in atm, when its volume is ${V2.toFixed(1)} L? Give 3 significant figures.`,a:T(P2),ex:`Boyle's law, P₁V₁ = P₂V₂: P₂ = ${P1.toFixed(2)} × ${V1.toFixed(1)}/${V2.toFixed(1)} = ${fx(P2)} atm.`}}
  const t1=R(-20,40),t2=R(-20,150);if(k===1){const V1=R(10,100)/10,V2=V1*K(t2)/K(t1);return{q:`A gas occupies ${V1.toFixed(1)} L at ${nm(t1)} °C. At the same pressure, what volume, in L, does it occupy at ${nm(t2)} °C? Give 3 significant figures.`,a:T(V2),ex:`Charles's law, V/T constant with T in kelvin: V₂ = ${V1.toFixed(1)} × ${K(t2).toFixed(2)}/${K(t1).toFixed(2)} = ${fx(V2)} L.`}}
  if(k===2){const P1=R(50,300)/100,P2=P1*K(t2)/K(t1);return{q:`A sealed rigid tank holds gas at ${P1.toFixed(2)} atm and ${nm(t1)} °C. What is its pressure, in atm, at ${nm(t2)} °C? Give 3 significant figures.`,a:T(P2),ex:`At constant volume P/T is constant (Amontons's law), with T in kelvin: P₂ = ${P1.toFixed(2)} × ${K(t2).toFixed(2)}/${K(t1).toFixed(2)} = ${fx(P2)} atm.`}}
  const n1=R(2,20)/10,V1=R(10,100)/10,n2=n1+R(1,10)/10,V2=V1*n2/n1;return{q:`A balloon holds ${n1.toFixed(1)} mol of gas in ${V1.toFixed(1)} L. At the same temperature and pressure, what is its volume, in L, after more gas is added to make ${n2.toFixed(1)} mol? Give 3 significant figures.`,a:T(V2),ex:`Avogadro's law, V/n constant: V₂ = ${V1.toFixed(1)} × ${n2.toFixed(1)}/${n1.toFixed(1)} = ${fx(V2)} L.`}}],
['ideal gas law,molar mass','Molar mass from gas density',()=>{const g=GAS[R(0,GAS.length-1)],t=R(0,100),P=R(50,200)/100,d=+(P*g[2]/(RL*K(t))).toPrecision(3),M=d*RL*K(t)/P;
  return{q:`A gas has a density of ${d} g/L at ${t} °C and ${P.toFixed(2)} atm. What is its molar mass, in g/mol? Use <i>R</i> = 0.08206 L atm/(mol K) and give 3 significant figures.`,a:T(M),ex:`From PV = nRT with n = m/M: M = dRT/P = ${d} × 0.08206 × ${K(t).toFixed(2)}/${P.toFixed(2)} = ${fx(M)} g/mol (it could be ${g[1]}, ${g[0]}).`}}]]},

{id:'9.3',t:'Stoichiometry of gaseous substances, mixtures, and reactions',
q:[
['partial pressures','A gas mixture holds 0.200 mol of N₂ and 0.300 mol of O₂ at a total pressure of 1.50 atm. What is the partial pressure of O₂, in atm? Give 3 significant figures.',T(.9),'The mole fraction of O₂ is 0.300/0.500 = 0.600, and P(O₂) = 0.600 × 1.50 = 0.900 atm.'],
['gas collected over water','Hydrogen is collected over water at 25 °C and a total pressure of 755 torr. The vapor pressure of water at 25 °C is 23.8 torr. What is the pressure of the dry hydrogen, in torr? Give 3 significant figures.',T(755-23.8),'Dalton\'s law: the total is the sum of the partial pressures, so P(H₂) = 755 − 23.8 = 731 torr.'],
['gas stoichiometry','C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. What volume of O₂, in L at STP (22.4 L/mol), is needed to burn 2.00 mol of propane? Give 3 significant figures.',T(224),'2.00 mol C₃H₈ needs 10.0 mol O₂, which at STP is 10.0 × 22.4 = 224 L.'],
['mole fractions,partial pressures','Air is about 78% N₂ by number of molecules. At a total pressure of 1.00 atm, what is the partial pressure of N₂, in atm?',{n:.78,tol:.005,show:'0.78'},'Partial pressure = mole fraction × total pressure = 0.78 × 1.00 = 0.78 atm.'],
['gas stoichiometry,volume ratios','N₂ + 3H₂ → 2NH₃, with all gases at the same temperature and pressure. How many litres of NH₃ can form from 6.0 L of H₂ with excess N₂?',{n:4,tol:.05,show:'4.0'},'At the same T and P, volumes are in the ratio of moles: 6.0 L × 2/3 = 4.0 L.']],
g:[
['partial pressures','Partial pressure in a mixture',()=>{const G=['N₂','O₂','Ar','CO₂','He','H₂'].sort(()=>Math.random()-.5).slice(0,R(2,3)),n=G.map(()=>R(1,20)/10),P=R(50,400)/100,i=R(0,G.length-1),t=n.reduce((a,b)=>a+b,0),p=n[i]/t*P;
  return{q:`A mixture holds ${G.map((g,j)=>n[j].toFixed(1)+' mol of '+g).join(', ').replace(/, ([^,]*)$/,' and $1')} at a total pressure of ${P.toFixed(2)} atm. What is the partial pressure of ${G[i]}, in atm? Give 3 significant figures.`,a:T(p),ex:`Mole fraction of ${G[i]} = ${n[i].toFixed(1)}/${fx(t)} = ${fx(n[i]/t)}; times ${P.toFixed(2)} atm = ${fx(p)} atm.`}}],
['gas stoichiometry','Volume of gas from a reaction',()=>{const[e,A,a,G,b]=[['Zn + 2HCl → ZnCl₂ + H₂','Zn',1,'H₂',1],['Mg + 2HCl → MgCl₂ + H₂','Mg',1,'H₂',1],['2KClO₃ → 2KCl + 3O₂','KClO3',2,'O₂',3],['CaCO₃ → CaO + CO₂','CaCO3',1,'CO₂',1],['2H₂O₂ → 2H₂O + O₂','H2O2',2,'O₂',1]][R(0,4)],m=R(10,100)/10,t=R(15,40),P=R(90,110)/100,n=m/MM(A)*b/a,V=n*RL*K(t)/P;
  return{q:`${e}. What volume of ${G}, in L, forms from ${m.toFixed(1)} g of ${FD(A)} (${M2(A)} g/mol) at ${t} °C and ${P.toFixed(2)} atm? Use <i>R</i> = 0.08206 L atm/(mol K) and give 3 significant figures.`,a:T(V),
  ex:`${m.toFixed(1)}/${M2(A)} = ${fx(m/MM(A))} mol ${FD(A)} gives ${fx(n)} mol ${G}. V = nRT/P = ${fx(n)} × 0.08206 × ${K(t).toFixed(2)}/${P.toFixed(2)} = ${fx(V)} L.`}}]]},

{id:'9.4',t:'Effusion and diffusion of gases',
q:[
['grahams law','How many times faster does H₂ (2.016 g/mol) effuse than O₂ (32.00 g/mol)? Give 3 significant figures.',T(Math.sqrt(32/2.016)),'Graham\'s law: rate ratio = √(M(O₂)/M(H₂)) = √(15.87) = 3.98.'],
['grahams law','An unknown gas effuses 0.500 times as fast as helium (4.003 g/mol). What is its molar mass, in g/mol? Give 3 significant figures.',T(4.003/.25),'rate/rate(He) = √(4.003/M) = 0.500, so M = 4.003/0.250 = 16.0 g/mol (perhaps methane).'],
['grahams law,effusion time','1.00 L of O₂ (32.00 g/mol) effuses through a pinhole in 30.0 s. How long, in seconds, would 1.00 L of CO₂ (44.01 g/mol) take under the same conditions? Give 3 significant figures.',T(30*Math.sqrt(44.01/32)),'Time is inversely proportional to rate, so t ∝ √M: 30.0 × √(44.01/32.00) = 35.2 s.'],
['grahams law','Uranium hexafluoride made from uranium-235 and from uranium-238 is separated by effusion. Which effuses faster? Give the mass number.',{n:235},'²³⁵UF₆ is lighter, so it effuses slightly faster; repeating the step many times enriches the uranium.'],
['grahams law','Find the ratio of the effusion rates of ²³⁵UF₆ (349.03 g/mol) and ²³⁸UF₆ (352.04 g/mol), lighter over heavier, to 4 significant figures.',{n:Math.sqrt(352.04/349.03),tol:.0006,show:'1.004'},'√(352.04/349.03) = 1.0043: only a 0.43% difference per pass.']],
g:[
['grahams law','Ratio of effusion rates',()=>{let i=R(0,GAS.length-1),j=R(0,GAS.length-1);while(i===j)j=R(0,GAS.length-1);const[a,b]=GAS[i][2]<GAS[j][2]?[GAS[i],GAS[j]]:[GAS[j],GAS[i]],r=Math.sqrt(b[2]/a[2]);
  return{q:`How many times faster does ${a[1]} (${a[0]}, ${a[2]} g/mol) effuse than ${b[1]} (${b[0]}, ${b[2]} g/mol) under the same conditions? Give 3 significant figures.`,a:T(r),ex:`Graham's law: rate(${a[0]})/rate(${b[0]}) = √(${b[2]}/${a[2]}) = ${fx(r)}.`}}],
['grahams law','Molar mass from effusion',()=>{let i=R(0,GAS.length-1),j=R(0,GAS.length-1);while(i===j)j=R(0,GAS.length-1);const g=GAS[i],rr=+Math.sqrt(g[2]/GAS[j][2]).toPrecision(3),M=g[2]/rr**2;
  return{q:`An unknown gas effuses ${rr} times as fast as ${g[1]} (${g[0]}, ${g[2]} g/mol) under the same conditions. What is the molar mass of the unknown, in g/mol? Give 3 significant figures.`,a:T(M),ex:`rate ratio = √(M(${g[0]})/M), so M = ${g[2]}/${rr}² = ${fx(M)} g/mol (it could be ${GAS[j][1]}).`}}]]},

{id:'9.5',t:'The kinetic-molecular theory',
q:[
['rms speed','What is the root-mean-square speed of N₂ molecules (0.02802 kg/mol) at 298 K, in m/s? Use <i>u</i><sub>rms</sub> = √(3<i>RT</i>/<i>M</i>) with <i>R</i> = 8.314 J/(mol K); give 3 significant figures.',T(Math.sqrt(3*RJ*298/.02802)),'√(3 × 8.314 × 298/0.02802) = 515 m/s. M must be in kg/mol for the units to give m/s.'],
['kinetic energy of gases','What is the average kinetic energy of one mole of any gas at 300. K, in J? Use KE = (3/2)<i>RT</i> with <i>R</i> = 8.314 J/(mol K); give 3 significant figures.',T(1.5*RJ*300),'(3/2)(8.314)(300.) = 3.74 × 10³ J. It depends only on the temperature, not on the gas.'],
['kinetic molecular theory,rms speed','If the absolute temperature of a gas is multiplied by 4, by what factor does its rms speed change?',{n:2},'u<sub>rms</sub> is proportional to √T, and √4 = 2.'],
['kinetic molecular theory','At the same temperature, what is the ratio of the average kinetic energy of a helium atom to that of a xenon atom?',{n:1},'Average kinetic energy depends only on temperature, so the ratio is 1; the lighter helium atoms simply move faster.'],
['rms speed','At what temperature, in K, do helium atoms (0.004003 kg/mol) have an rms speed of 1000. m/s? Use <i>u</i><sub>rms</sub> = √(3<i>RT</i>/<i>M</i>) with <i>R</i> = 8.314 J/(mol K); give 3 significant figures.',T(1e6*.004003/(3*RJ)),'T = u²M/(3R) = (1000.)² × 0.004003/(3 × 8.314) = 160. K.']],
g:[
['rms speed','Root-mean-square speed',()=>{const g=GAS[R(0,GAS.length-1)],t=R(-50,500),u=Math.sqrt(3*RJ*K(t)/(g[2]/1000));
  return{q:`What is the rms speed, in m/s, of ${g[1]} molecules (${g[0]}, ${g[2]} g/mol) at ${nm(t)} °C? Use <i>u</i><sub>rms</sub> = √(3<i>RT</i>/<i>M</i>) with <i>R</i> = 8.314 J/(mol K) and M in kg/mol; give 3 significant figures.`.replace('helium molecules','helium atoms').replace('neon molecules','neon atoms').replace('argon molecules','argon atoms'),a:T(u),
  ex:`√(3 × 8.314 × ${K(t).toFixed(2)}/${+(g[2]/1000).toPrecision(4)}) = ${fx(u)} m/s.`}}],
['kinetic energy of gases','Kinetic energy of a sample of gas',()=>{const n=R(5,50)/10,t=R(-50,300),E=1.5*n*RJ*K(t)/1000;
  return{q:`What is the total kinetic energy, in kJ, of the molecules in ${n.toFixed(1)} mol of an ideal gas at ${nm(t)} °C? Use KE = (3/2)<i>nRT</i> with <i>R</i> = 8.314 J/(mol K); give 3 significant figures.`,a:T(E),ex:`(3/2) × ${n.toFixed(1)} × 8.314 × ${K(t).toFixed(2)} = ${fx(E*1000)} J = ${fx(E)} kJ.`}}]]},

{id:'9.6',t:'Non-ideal gas behavior',
q:[
['compressibility factor','1.00 mol of a gas occupies 0.200 L at 300. K and 100. atm. What is its compressibility factor, <i>Z</i> = <i>PV</i>/<i>nRT</i>? Use <i>R</i> = 0.08206 L atm/(mol K); give 3 significant figures.',T(100*.2/(RL*300)),'Z = (100.)(0.200)/(1.00 × 0.08206 × 300.) = 0.812. Z < 1 means attractions pull the molecules closer than an ideal gas.'],
['van der waals equation','Use the van der Waals equation, (<i>P</i> + <i>an</i><sup>2</sup>/<i>V</i><sup>2</sup>)(<i>V</i> − <i>nb</i>) = <i>nRT</i>, to find the pressure, in atm, of 1.00 mol of CO₂ in 1.00 L at 300. K. For CO₂, <i>a</i> = 3.59 L² atm/mol² and <i>b</i> = 0.0427 L/mol; <i>R</i> = 0.08206 L atm/(mol K). Give 3 significant figures.',T(RL*300/(1-.0427)-3.59),'P = nRT/(V − nb) − an²/V² = 24.62/0.9573 − 3.59 = 22.1 atm, against 24.6 atm for an ideal gas.'],
['non-ideal gases','Do real gases deviate most from ideal behaviour at high or at low pressure? Answer high or low.',{w:['high','high pressure','high pressures'],show:'high'},'At high pressure the molecules are close together, so their own volume and their attractions matter.'],
['non-ideal gases','Do real gases deviate most from ideal behaviour at high or at low temperature? Answer high or low.',{w:['low','low temperature','low temperatures'],show:'low'},'At low temperature the molecules move slowly, so attractions between them have more effect.'],
['van der waals equation','In the van der Waals equation, which constant corrects for the volume taken up by the molecules themselves: a or b?',{w:['b'],show:'b'},'b is subtracted from the volume (V − nb); a corrects the pressure for attractions between molecules.'],
['compressibility factor','What is the compressibility factor <i>Z</i> of an ideal gas?',{n:1},'For an ideal gas PV = nRT exactly, so Z = PV/nRT = 1 under all conditions.']],
g:[
['van der waals equation','Van der Waals pressure',()=>{const[g,a,b]=[['He',.0342,.02370],['H₂',.244,.0266],['N₂',1.39,.0391],['O₂',1.36,.0318],['CO₂',3.59,.0427],['CH₄',2.25,.0428],['NH₃',4.17,.0371]][R(0,6)],n=R(5,30)/10,V=R(5,40)/10,t=R(250,450),P=n*RL*t/(V-n*b)-a*n*n/(V*V),Pi=n*RL*t/V;
  return{q:`Use the van der Waals equation, (<i>P</i> + <i>an</i><sup>2</sup>/<i>V</i><sup>2</sup>)(<i>V</i> − <i>nb</i>) = <i>nRT</i>, to find the pressure, in atm, of ${n.toFixed(1)} mol of ${g} in ${V.toFixed(1)} L at ${t} K. For ${g}, <i>a</i> = ${a} L² atm/mol² and <i>b</i> = ${b} L/mol; <i>R</i> = 0.08206 L atm/(mol K). Give 3 significant figures.`,a:T(P),
  ex:`P = nRT/(V − nb) − an²/V² = ${fx(n*RL*t)}/${fx(V-n*b,4)} − ${fx(a*n*n/(V*V))} = ${fx(P)} atm (the ideal gas law gives ${fx(Pi)} atm).`}}]]});

// ---- The final exam: new problems on every chapter ----
const FIN={q:[
['molar mass,avogadro\'s number','What is the mass, in grams, of one molecule of glucose, C₆H₁₂O₆ (180.16 g/mol)? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol; give 3 significant figures.',T(180.16/NA),'One mole weighs 180.16 g and holds 6.022 × 10²³ molecules: 180.16/6.022 × 10²³ = 2.99 × 10⁻²² g.'],
['moles,molar mass','How many moles of oxygen atoms are in 50.0 g of calcium nitrate, Ca(NO₃)₂ (164.10 g/mol)? Give 3 significant figures.',T(50/164.1*6),'50.0/164.10 = 0.305 mol Ca(NO₃)₂, with 6 O each: 1.83 mol O.'],
['empirical formulas,percent composition','A 2.00 g sample of a compound of iron and oxygen contains 1.40 g of iron. What is its empirical formula? Use Fe 55.85 and O 16.00. '+PL,FK('Fe2O3'),'1.40/55.85 = 0.0251 mol Fe and 0.60/16.00 = 0.0375 mol O: a ratio of 1 : 1.5, or 2 : 3.'],
['molecular formulas,empirical formulas','A hydrocarbon is 85.6% C and 14.4% H by mass, and its molar mass is 56.1 g/mol. What is its molecular formula? Use C 12.01 and H 1.008. '+PL,FK('C4H8'),'85.6/12.01 = 7.13 mol C and 14.4/1.008 = 14.3 mol H: CH₂ (14.03 g/mol). 56.1/14.03 = 4, so C₄H₈.'],
['molarity,dilution','100. mL of 0.100 M NaCl is mixed with 50.0 mL of 0.400 M NaCl. What is the concentration of the mixture, in M? Give 3 significant figures.',T(.2),'Moles add: 0.0100 + 0.0200 = 0.0300 mol in 0.150 L, which is 0.200 M.'],
['ion concentrations,molarity','How many grams of Na₂SO₄ (142.04 g/mol) must be dissolved to make 250. mL of solution in which [Na<sup>+</sup>] = 0.300 M? Give 3 significant figures.',T(.15*.25*142.04),'Each Na₂SO₄ gives two Na⁺, so the salt is 0.150 M: 0.150 × 0.250 = 0.0375 mol, which is 5.33 g.'],
['mass percent,molarity','6.00 M NaOH (40.00 g/mol) has a density of 1.22 g/mL. What is its mass percent of NaOH? Give 3 significant figures.',T(100*6*40/1220),'One litre holds 6.00 × 40.00 = 240. g NaOH in 1220 g of solution: 19.7%.'],
['ppm','The limit for lead in drinking water is 15 ppb by mass. How many micrograms of lead may 2.00 L (2.00 kg) of water hold at that limit?',{n:30,tol:.1,show:'30'},'15 ppb is 15 µg per kg, so 2.00 kg may hold 30 µg.'],
['balancing equations','Balance Ca(OH)₂ + H₃PO₄ → Ca₃(PO₄)₂ + H₂O. Give the four coefficients in order, in smallest whole numbers.',{l:[3,2,1,6]},'Three Ca need 3Ca(OH)₂ and two P need 2H₃PO₄. Then 6 + 6 = 12 H on the left make 6H₂O.'],
['net ionic equations,solubility rules','Solutions of Pb(NO₃)₂ and KI are mixed. What precipitate forms? '+PL,FK('PbI2'),'Pb²⁺ + 2I⁻ → PbI₂(s), a yellow solid; K⁺ and NO₃⁻ stay in solution.'],
['oxidation numbers','In 2MnO₄<sup>−</sup> + 5SO₃<sup>2−</sup> + 6H<sup>+</sup> → 2Mn<sup>2+</sup> + 5SO₄<sup>2−</sup> + 3H₂O, by how much does the oxidation number of each manganese change? Give a signed number.',{n:-5},'Mn goes from +7 in MnO₄⁻ to +2: a change of −5, so manganese is reduced.'],
['oxidation and reduction','In the same reaction, 2MnO₄<sup>−</sup> + 5SO₃<sup>2−</sup> + 6H<sup>+</sup> → 2Mn<sup>2+</sup> + 5SO₄<sup>2−</sup> + 3H₂O, which element is oxidised? Give its symbol.',{w:['s','sulfur','sulphur'],show:'S'},'Sulfur goes from +4 in SO₃²⁻ to +6 in SO₄²⁻. Five sulfurs each lose 2 electrons, matching two manganese atoms that each gain 5.'],
['mass-to-mass stoichiometry','Treat petrol as octane: 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O. How many kilograms of CO₂ come from burning 1.00 kg of octane (114.23 g/mol)? CO₂ is 44.01 g/mol; give 3 significant figures.',T(1000/114.23*8*44.01/1000),'1000/114.23 = 8.75 mol octane gives 8 × 8.75 = 70.0 mol CO₂, which is 3.08 kg: the CO₂ weighs three times the fuel, because it gains oxygen from the air.'],
['limiting reactant,theoretical yield','10.0 g of Al (26.98 g/mol) and 10.0 g of Cl₂ (70.90 g/mol) react: 2Al + 3Cl₂ → 2AlCl₃. What mass of AlCl₃ (133.33 g/mol) can form? Give 3 significant figures.',T(10/70.9*2/3*133.33),'0.371 mol Al would need 0.556 mol Cl₂, but there is only 0.141 mol, so Cl₂ limits: 0.141 × 2/3 = 0.0940 mol AlCl₃ = 12.5 g.'],
['percent yield','CaCO₃ → CaO + CO₂ goes in 85.0% yield. What mass of CaCO₃ (100.09 g/mol) must be heated to obtain 28.0 g of CaO (56.08 g/mol)? Give 3 significant figures.',T(28/56.08/.85*100.09),'28.0/56.08 = 0.499 mol CaO is 85.0% of the theoretical amount, so 0.587 mol CaCO₃ is needed: 58.8 g.'],
['titration','0.4000 g of potassium hydrogen phthalate (KHP, 204.22 g/mol, one acidic H) needs 19.60 mL of NaOH solution to neutralise it. What is the molarity of the NaOH? Give 3 significant figures.',T(.4/204.22/.0196),'0.4000/204.22 = 1.959 × 10⁻³ mol KHP reacts 1 : 1 with NaOH, in 0.01960 L: 0.0999 M.'],
['combustion analysis','Burning 1.000 g of a compound of C, H and O gives 1.467 g of CO₂ and 0.6003 g of H₂O. What is its empirical formula? Use C 12.01, H 1.008, O 16.00. '+PL,FK('CH2O'),'C: 1.467/44.01 = 0.03333 mol (0.4004 g). H: 2 × 0.6003/18.02 = 0.06663 mol (0.0672 g). O: 1.000 − 0.4004 − 0.0672 = 0.5324 g = 0.03328 mol. Ratio 1 : 2 : 1.'],
['manometers,pressure units','In a closed-end mercury manometer the mercury levels differ by 125 mm. What is the gas pressure, in kPa? (760 mmHg = 101.325 kPa; give 3 significant figures.)',T(125/760*101.325),'With a vacuum on the closed side the gas pressure is 125 mmHg, which is 125 × 101.325/760 = 16.7 kPa.'],
['ideal gas law,molar mass','What is the density, in g/L, of CO₂ (44.01 g/mol) at 25 °C and 1.00 atm? Use <i>R</i> = 0.08206 L atm/(mol K); give 3 significant figures.',T(44.01/(RL*298.15)),'d = PM/RT = (1.00)(44.01)/(0.08206 × 298.15) = 1.80 g/L.'],
['combined gas law','A weather balloon holds 5.00 L at 1.00 atm and 20 °C. It rises to where the pressure is 0.300 atm and the temperature −40 °C. What is its volume, in L? Give 3 significant figures.',T(5*(1/.3)*(233.15/293.15)),'V₂ = V₁ × (P₁/P₂) × (T₂/T₁) = 5.00 × (1.00/0.300) × (233.15/293.15) = 13.3 L.'],
['gas collected over water,gas stoichiometry','0.245 L of hydrogen is collected over water at 25 °C and a total pressure of 760. torr; the vapor pressure of water is 23.8 torr. How many moles of H₂ were collected? Use <i>R</i> = 0.08206 L atm/(mol K); give 3 significant figures.',T((760-23.8)/760*.245/(RL*298.15)),'P(H₂) = 760. − 23.8 = 736.2 torr = 0.9687 atm. n = PV/RT = 0.9687 × 0.245/(0.08206 × 298.15) = 9.70 × 10⁻³ mol.'],
['partial pressures','A 10.0 L tank at 25 °C holds 4.00 g of He (4.003 g/mol) and 32.0 g of O₂ (32.00 g/mol). What is the total pressure, in atm? Use <i>R</i> = 0.08206 L atm/(mol K); give 3 significant figures.',T((4/4.003+1)*RL*298.15/10),'n = 0.999 + 1.000 = 2.00 mol of gas in all, and P = nRT/V = 2.00 × 0.08206 × 298.15/10.0 = 4.89 atm. Each gas contributes by its moles, whatever its mass.'],
['grahams law','NH₃ (17.03 g/mol) and HCl (36.46 g/mol) are released at the same moment from opposite ends of a 1.00 m tube. A white ring of NH₄Cl forms where they meet. How far from the NH₃ end, in cm, is the ring? Give 3 significant figures.',T(100*Math.sqrt(36.46/17.03)/(1+Math.sqrt(36.46/17.03))),'NH₃ moves √(36.46/17.03) = 1.463 times as fast, so it covers 1.463/(1 + 1.463) of the tube: 59.4 cm.'],
['rms speed','At what temperature, in K, do O₂ molecules (32.00 g/mol) have the same rms speed as H₂ molecules (2.016 g/mol) at 298 K? Give 3 significant figures.',T(298*32/2.016),'u<sub>rms</sub> = √(3RT/M) is the same when T/M is the same: T = 298 × 32.00/2.016 = 4.73 × 10³ K.'],
['van der waals equation,compressibility factor','For 1.00 mol of NH₃ in 0.500 L at 300. K, the van der Waals equation (<i>a</i> = 4.17 L² atm/mol², <i>b</i> = 0.0371 L/mol) gives a pressure lower than the ideal gas law. What is the ratio of the van der Waals pressure to the ideal pressure? Use <i>R</i> = 0.08206 L atm/(mol K); give 3 significant figures.',T((RL*300/(.5-.0371)-4.17/.25)/(RL*300/.5)),'Ideal: nRT/V = 49.2 atm. Van der Waals: 24.62/0.4629 − 4.17/0.250 = 53.2 − 16.7 = 36.5 atm. The ratio is 0.741; ammonia\'s strong attractions lower the pressure.'],
['non-ideal gases','Under the same conditions, which deviates more from ideal-gas behaviour, He or NH₃? '+PL,FK('NH3'),'NH₃ molecules are larger and attract each other strongly (they are polar and hydrogen-bond), while helium atoms barely attract at all.'],
['standard molar volume,gas stoichiometry','An air bag inflates by 2NaN₃ → 2Na + 3N₂. What mass of NaN₃ (65.01 g/mol) gives 60.0 L of N₂ at STP (22.4 L/mol)? Give 3 significant figures.',T(60/22.4*2/3*65.01),'60.0/22.4 = 2.68 mol N₂ needs 2.68 × 2/3 = 1.79 mol NaN₃, which is 116 g.'],
['acid-base reactions,mole ratios','How many moles of NaOH are needed to neutralise 1.00 mol of phosphoric acid, H₃PO₄, completely?',{n:3},'H₃PO₄ has three acidic hydrogens: H₃PO₄ + 3NaOH → Na₃PO₄ + 3H₂O.'],
['kinetic energy of gases,kinetic molecular theory','By what factor does the average kinetic energy of gas molecules change when the gas is heated from 27 °C to 327 °C?',{n:2},'Average kinetic energy is proportional to the kelvin temperature: 600.15/300.15 ≈ 2.00. (In degrees Celsius it looks like a factor of 12, which is wrong.)']]};

course('sto',{fresh:1,chs:{3:'Composition of substances and solutions',4:'Stoichiometry of chemical reactions',9:'Gases'},secs:SECS,fin:FIN});}
