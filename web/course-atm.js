// Atoms and the periodic table, by the sections of OpenStax Chemistry 2e, chapters 2 and 6.
// Every answer is typed: numbers, counts, signed charges, formulas with plain digits, electron configurations.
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
// Electron configurations: filling order, the two exceptions in period 4, and an answer key that accepts
// full or noble-gas form, filling or shell order, with or without ^ (1s2 2s2 or 1s^2 2s^2).
const ORD=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p'],CAP={s:2,p:6,d:10,f:14};
const conf=Z=>{const o=[];let r=Z;for(const s of ORD){if(r<=0)break;const k=Math.min(r,CAP[s[1]]);o.push([s,k]);r-=k}
  if(Z===24||Z===29){o.find(x=>x[0]==='4s')[1]=1;o.find(x=>x[0]==='3d')[1]+=1}return o};
const so=o=>[...o].sort((a,b)=>a[0][0]-b[0][0]||'spdf'.indexOf(a[0][1])-'spdf'.indexOf(b[0][1]));
const NGS=[[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']];
function EC(o){const F=new Set(),tot=o.reduce((s,x)=>s+x[1],0),cores=NGS.filter(([z])=>z<=tot&&conf(z).every(([s,n])=>o.some(([t,m])=>t===s&&m===n))).map(([z,g])=>[g,conf(z).map(x=>x[0])]);
  const add=(L,pre)=>{F.add(pre+L.map(([s,n])=>s+n).join(' '));F.add(pre+L.map(([s,n])=>s+'^'+n).join(' '));F.add(pre+L.map(([s,n])=>s+n).join(''))};
  for(const L of [o,so(o)]){add(L,'');for(const[g,c] of cores)add(L.filter(([s])=>!c.includes(s)),'['+g+'] ')}
  const sh=L=>L.map(([s,n])=>s+'<sup>'+n+'</sup>').join(' '),c=cores[0];
  return{w:[...F],show:sh(o)+(c?' or ['+c[0]+'] '+sh(o.filter(([s])=>!c[1].includes(s))):'')}}
const unp=o=>o.reduce((s,[t,n])=>{const m=CAP[t[1]]/2;return s+(n<=m?n:2*m-n)},0);
// an ion's configuration: electrons leave the highest n first (4s before 3d), and are added in filling order
function ionc(Z,q){if(q<=0)return conf(Z-q);const o=conf(Z).map(x=>[...x]);let r=q;
  while(r>0){const t=so(o).filter(x=>x[1]>0).sort((a,b)=>b[0][0]-a[0][0]||'spdf'.indexOf(b[0][1])-'spdf'.indexOf(a[0][1]))[0];t[1]--;r--}
  return o.filter(x=>x[1]>0)}
const EL=['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'];
const ELN=['','hydrogen','helium','lithium','beryllium','boron','carbon','nitrogen','oxygen','fluorine','neon','sodium','magnesium','aluminium','silicon','phosphorus','sulfur','chlorine','argon','potassium','calcium','scandium','titanium','vanadium','chromium','manganese','iron','cobalt','nickel','copper','zinc','gallium','germanium','arsenic','selenium','bromine','krypton'];
const ECQ='Type it with plain digits and spaces, like 1s2 2s2 2p3, or in noble-gas form, like [He] 2s2 2p3.';
const EX={Rb:'rubidium',Sr:'strontium',In:'indium',Sn:'tin',Sb:'antimony',Te:'tellurium',I:'iodine',Xe:'xenon',Cs:'caesium',Ba:'barium',Pb:'lead',Ag:'silver',Au:'gold',Hg:'mercury',U:'uranium'};
const ELN0=s=>{const i=EL.indexOf(s);return i>0?ELN[i]:EX[s]};
const NW=s=>[s.toLowerCase(),ELN0(s),{aluminium:'aluminum',caesium:'cesium',sulfur:'sulphur'}[ELN0(s)]].filter(Boolean);
// [symbol, period, group]
const PG=[['Mg',3,2],['S',3,16],['K',4,1],['Ca',4,2],['Ga',4,13],['As',4,15],['Se',4,16],['Kr',4,18],['Sr',5,2],['Sn',5,14],['I',5,17],['Xe',5,18],['Cs',6,1],['Ba',6,2],['Pb',6,14],['Al',3,13],['P',3,15],['N',2,15],['F',2,17],['Fe',4,8],['Zn',4,12],['Ag',5,11],['Cu',4,11],['Ti',4,4],['Si',3,14],['B',2,13],['Li',2,1],['Ne',2,18],['Cl',3,17],['Rb',5,1],['Sb',5,15],['Te',5,16],['In',5,13],['Ge',4,14],['Br',4,17],['Ar',3,18],['Na',3,1],['O',2,16],['C',2,14],['Be',2,2],['Hg',6,12],['Au',6,11]];
const CAT=[['Na',1,'sodium'],['K',1,'potassium'],['Mg',2,'magnesium'],['Ca',2,'calcium'],['Al',3,'aluminium'],['Ba',2,'barium'],['Li',1,'lithium'],['Zn',2,'zinc'],['NH4',1,'ammonium'],['Fe',3,'iron(III)'],['Cu',2,'copper(II)']];
const ANI=[['Cl',-1,'chloride'],['O',-2,'oxide'],['S',-2,'sulfide'],['N',-3,'nitride'],['F',-1,'fluoride'],['OH',-1,'hydroxide'],['NO3',-1,'nitrate'],['SO4',-2,'sulfate'],['PO4',-3,'phosphate'],['CO3',-2,'carbonate'],['Br',-1,'bromide']];
const chg=q=>q>0?(q>1?q:'')+'+':(q<-1?-q:'')+'−';
const ionf=(c,cq,a,aq)=>{const g=(x,y)=>y?g(y,x%y):x,L=cq*-aq/g(cq,-aq),n1=L/cq,n2=L/-aq,poly=x=>/[A-Z].*[A-Z]|\d/.test(x),part=(x,n)=>n>1?(poly(x)?'('+x+')'+n:x+n):x;return{f:part(c,n1)+part(a,n2),n1,n2}};
// ---- Chapter 2: Atoms, molecules and ions ----
SECS.push(
{id:'2.1',t:'Early ideas in atomic theory',
q:[
['conservation of mass','12.0 g of carbon burns in oxygen to give 44.0 g of carbon dioxide and nothing else. What mass of oxygen, in grams, was used?',{n:32,tol:.05,show:'32.0'},'Mass is conserved in a reaction: 44.0 − 12.0 = 32.0 g of oxygen.'],
['law of multiple proportions','Carbon forms two oxides. In the first, 1.000 g of carbon is combined with 1.333 g of oxygen; in the second, 1.000 g of carbon is combined with 2.666 g of oxygen. Divide the second mass of oxygen by the first. What small whole number do you get?',{n:2},'2.666/1.333 = 2. Masses of one element that combine with a fixed mass of another stand in small whole-number ratios: these are CO and CO₂.'],
['law of definite proportions','A 20.00 g sample of pure water contains 2.24 g of hydrogen. A second sample of pure water contains 5.00 g of hydrogen. How many grams of oxygen does the second sample contain? Give 3 significant figures.',T(5*17.76/2.24),'A compound always has the same composition. The first sample has 17.76 g of oxygen per 2.24 g of hydrogen, so 5.00 × 17.76/2.24 = 39.6 g.'],
['dalton atomic theory','Dalton held that a reaction only rearranges atoms, never creating or destroying them. In 2H₂ + O₂ → 2H₂O, how many hydrogen atoms are on each side?',{n:4},'Two H₂ molecules hold 4 H atoms, and two H₂O molecules hold 4 H atoms: the same atoms, rearranged.']],
g:[
['law of definite proportions','Mass of an element in a sample',()=>{const[f,e,nm]=[['NaCl','Na','sodium chloride'],['H2O','O','water'],['CO2','C','carbon dioxide'],['Fe2O3','Fe','iron(III) oxide'],['CaCO3','Ca','calcium carbonate'],['NH3','N','ammonia'],['MgO','Mg','magnesium oxide']][R(0,6)];
  const p=+(100*AM[e]*cnt(f)[e]/MM(f)).toFixed(2),m=R(20,150)/2,a=m*p/100;
  return{q:`Every sample of pure ${nm} (${FD(f)}) is ${p}% ${ELN0(e)} by mass. How many grams of ${ELN0(e)} are in ${m.toFixed(1)} g of it? Give 3 significant figures.`,a:T(a),ex:`A compound has a fixed composition (the law of definite proportions): ${m.toFixed(1)} × ${p}/100 = ${fx(a)} g.`}}],
['law of multiple proportions','Ratio of oxygen masses',()=>{const P=[['C','CO','CO2'],['N','N2O','NO'],['N','NO','NO2'],['N','N2O','NO2'],['N','N2O3','N2O5'],['S','SO2','SO3'],['Fe','FeO','Fe2O3'],['Cu','Cu2O','CuO'],['N','NO2','N2O5']][R(0,8)],[X,a,b]=P;
  const r=f=>cnt(f).O/cnt(f)[X],ma=16*r(a)/AM[X],mb=16*r(b)/AM[X],num=r(b)*cnt(a)[X]*cnt(b)[X],den=r(a)*cnt(a)[X]*cnt(b)[X];
  return{q:`Two compounds contain only ${ELN0(X)} and oxygen. Per 1.000 g of ${ELN0(X)}, the first contains ${ma.toFixed(3)} g of oxygen and the second ${mb.toFixed(3)} g. Give the ratio of the second mass of oxygen to the first as a fraction of small whole numbers, like 3/2 or 2.`,a:{n:mb/ma,tol:.01,show:MATH.frac(num,den)},
  ex:`${mb.toFixed(3)}/${ma.toFixed(3)} = ${MATH.frac(num,den)}. These are ${FD(a)} and ${FD(b)}: the oxygen per ${ELN0(X)} atom goes from ${MATH.frac(cnt(a).O,cnt(a)[X])} to ${MATH.frac(cnt(b).O,cnt(b)[X])}.`}}],
['conservation of mass','Mass of a gas given off',()=>{const k=R(0,1),m=R(40,180)/4,s=k?m*MM('CaO')/MM('CaCO3'):m*2*MM('KCl')/(2*MM('KClO3')),ss=+s.toFixed(2),g=m-ss;
  return{q:k?`Heating ${m.toFixed(2)} g of calcium carbonate breaks it down completely into ${ss.toFixed(2)} g of calcium oxide and carbon dioxide gas. What mass of carbon dioxide, in grams, is given off?`:`Heating ${m.toFixed(2)} g of potassium chlorate breaks it down completely into ${ss.toFixed(2)} g of potassium chloride and oxygen gas. What mass of oxygen, in grams, is given off?`,
  a:{n:g,tol:.011,show:g.toFixed(2)},ex:`Mass is conserved, so the gas is the difference: ${m.toFixed(2)} − ${ss.toFixed(2)} = ${g.toFixed(2)} g.`}}]]},

{id:'2.2',t:'Evolution of atomic theory',
q:[
['millikan oil drop','Charges measured on three oil drops were 3.20 × 10⁻¹⁹ C, 4.80 × 10⁻¹⁹ C and 8.00 × 10⁻¹⁹ C. What is the largest charge, in coulombs, that all three are whole-number multiples of?',{n:1.6e-19,tol:.02e-19,show:'1.60 × 10<sup>−19</sup> C'},'The charges stand in the ratio 2 : 3 : 5, so each is a whole number of units of 1.60 × 10⁻¹⁹ C, the size of the charge on one electron.'],
['nuclear atom','An atom is about 10⁻¹⁰ m across and its nucleus about 10⁻¹⁵ m across. How many times wider is the atom than its nucleus?',{n:1e5,show:'10<sup>5</sup>'},'10⁻¹⁰/10⁻¹⁵ = 10⁵. The atom is mostly empty space, which is why most alpha particles went straight through Rutherford\'s gold foil.'],
['subatomic particles','A proton has a mass of 1.0073 amu and an electron 0.00054858 amu. How many electrons together have the mass of one proton? Round to the nearest whole number.',{n:1836,tol:1},'1.0073/0.00054858 ≈ 1836. Nearly all of an atom\'s mass is in its nucleus.'],
['subatomic particles,ions','A particle has 9 protons, 10 neutrons and 10 electrons. What is its charge, in units of the fundamental charge <i>e</i>? Give a signed number.',{n:-1},'Each proton counts +1 and each electron −1; neutrons have no charge. 9 − 10 = −1 (this is a fluoride ion).'],
['nuclear atom','In Rutherford\'s experiment, a beam of what kind of particle was fired at a thin gold foil? One word.',{w:['alpha','alpha particles','alpha particle','helium nuclei']},'Alpha particles, which are helium nuclei with a 2+ charge. The few that bounced back showed that the positive charge and mass are packed into a tiny nucleus.']],
g:[
['millikan oil drop','Electrons on an oil drop',()=>{const k=R(2,15),q=k*1.602e-19;return{q:`An oil drop carries a negative charge of ${fx(q,4)} C. How many extra electrons does it carry? (The charge on an electron is −1.602 × 10<sup>−19</sup> C.)`,a:k,ex:`${fx(q,4)}/1.602 × 10<sup>−19</sup> = ${k}.`}}],
['subatomic particles','Net charge in coulombs',()=>{const p=R(6,30);let d=R(-3,3);while(!d)d=R(-3,3);const e=p-d,c=d*1.602e-19;
  return{q:`A particle has ${p} protons and ${e} electrons. What is its total charge in coulombs? (<i>e</i> = 1.602 × 10<sup>−19</sup> C; give a signed number to 3 significant figures.)`,a:T(c),ex:`The charge is (${p} − ${e})e = ${nm(d)}e = ${fx(c)} C.`}}]]},

{id:'2.3',t:'Atomic structure and symbolism',
q:[
['isotopes,atomic structure','Carbon-12 and carbon-14 are both carbon. How many more neutrons does a carbon-14 atom have than a carbon-12 atom?',{n:2},'Same element means the same number of protons (6). The mass numbers differ by 2, so the neutron counts do too: 6 and 8. The chemistry is nearly the same; the mass and stability differ.','atm-l7pdhj'],
['ions,atomic structure','How many protons, neutrons and electrons are in the ion <sup>56</sup>Fe<sup>3+</sup>? Give three numbers separated by commas, in that order.',{l:[26,30,23]},'Iron has Z = 26, so 26 protons; 56 − 26 = 30 neutrons; a 3+ charge means 3 fewer electrons than protons, 23.'],
['average atomic mass','Chlorine is 75.76% chlorine-35 (34.969 amu) and 24.24% chlorine-37 (36.966 amu). Find the average atomic mass of chlorine, in amu, to 4 significant figures.',T(.7576*34.969+.2424*36.966,4,.0005),'Weight each isotope\'s mass by its fraction: 0.7576 × 34.969 + 0.2424 × 36.966 = 35.45 amu.'],
['average atomic mass,isotopes','Boron has two isotopes, boron-10 (10.0129 amu) and boron-11 (11.0093 amu), and an average atomic mass of 10.81 amu. What percentage of boron atoms are boron-11? Give 3 significant figures.',T(100*(10.81-10.0129)/(11.0093-10.0129)),'If x is the fraction of boron-11, 10.0129(1 − x) + 11.0093x = 10.81, so x = 0.7971/0.9964 = 0.800, that is 80.0%.']],
g:[
['atomic structure,isotopes','Count neutrons',()=>{const e=[['Iron',26,56],['Uranium',92,238],['Copper',29,63],['Gold',79,197],['Iodine',53,127],['Uranium',92,235],['Chlorine',17,37],['Lead',82,208],['Cobalt',27,60],['Strontium',38,90],['Silver',47,107],['Potassium',19,40]][R(0,11)];
  return{q:`${e[0]}-${e[2]} has atomic number ${e[1]}. How many neutrons does it have?`,a:e[2]-e[1],ex:`Neutrons = mass number − atomic number = ${e[2]} − ${e[1]} = ${e[2]-e[1]}.`}}],
['ions,atomic structure','Particles in an ion',()=>{const[s,Z,A,q]=[['O',8,16,-2],['Na',11,23,1],['Mg',12,24,2],['Al',13,27,3],['S',16,32,-2],['Cl',17,35,-1],['K',19,39,1],['Ca',20,40,2],['Fe',26,56,2],['Cu',29,63,2],['Zn',30,65,2],['Br',35,79,-1],['N',7,14,-3],['Se',34,80,-2],['Sr',38,88,2],['I',53,127,-1]][R(0,15)];
  const ch=(Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'−');
  return{q:`How many protons, neutrons and electrons are in <sup>${A}</sup>${s}<sup>${ch}</sup>? Give three numbers separated by commas, in that order.`,a:{l:[Z,A-Z,Z-q]},ex:`${s} has Z = ${Z}, so ${Z} protons and ${A} − ${Z} = ${A-Z} neutrons. A charge of ${nm(q>0?'+'+q:q)} means ${q>0?q+' fewer':-q+' more'} electrons than protons: ${Z-q}.`}}],
['average atomic mass','Average of two isotopes',()=>{const A=R(20,80),m1=A-R(5,95)/1000,m2=A+2-R(5,95)/1000,p=R(100,900)/10,v=p/100*m1+(1-p/100)*m2;
  return{q:`An element has two isotopes: ${(p).toFixed(1)}% have mass ${m1.toFixed(3)} amu and the rest have mass ${m2.toFixed(3)} amu. What is its average atomic mass, in amu, to two decimal places?`,a:{n:v,tol:.006,show:v.toFixed(2)},
  ex:`${(p/100).toFixed(3)} × ${m1.toFixed(3)} + ${(1-p/100).toFixed(3)} × ${m2.toFixed(3)} = ${v.toFixed(2)} amu.`}}]]},

{id:'2.4',t:'Chemical formulas',
q:[
['empirical formulas','Glucose has the molecular formula C₆H₁₂O₆. What is its empirical formula? '+PL,FK('CH2O'),'Divide every subscript by 6, their greatest common factor: CH₂O.'],
['counting atoms','How many atoms in total are in one formula unit of Ca₃(PO₄)₂?',{n:13},'3 Ca + 2 P + 8 O = 13. A subscript after a bracket multiplies everything inside it.'],
['counting atoms','How many oxygen atoms are in one formula unit of Al₂(SO₄)₃?',{n:12},'3 sulfate groups with 4 oxygens each.'],
['empirical formulas','Hydrogen peroxide is H₂O₂. What is its empirical formula? '+PL+' (Leave out subscripts of 1.)',FK('HO'),'Divide both subscripts by 2: HO. Very different compounds can share an empirical formula; water is H₂O.']],
g:[
['empirical formulas','Empirical formula from a molecular formula',()=>{const[m,e]=[['C2H6','CH3'],['C6H6','CH'],['C4H10','C2H5'],['N2O4','NO2'],['C2H4O2','CH2O'],['P4O10','P2O5'],['C8H18','C4H9'],['B2H6','BH3'],['C6H12','CH2'],['C3H6O3','CH2O'],['C2H2','CH'],['S8','S'],['C12H22O11','C12H22O11'],['Hg2Cl2','HgCl'],['C4H8O2','C2H4O']][R(0,14)];
  return{q:`What is the empirical formula of ${FD(m)}? ${PL} (Leave out subscripts of 1.)`,a:FK(e),ex:e===m?`The subscripts have no common factor, so the empirical formula is the molecular formula, ${FD(e)}.`:`Divide the subscripts by their greatest common factor: ${FD(e)}.`}}],
['counting atoms','Atoms of one element in a formula',()=>{const f=['Ca(NO3)2','Al2(SO4)3','(NH4)3PO4','Mg(OH)2','Fe2(CO3)3','Ba3(PO4)2','(NH4)2Cr2O7','Ca(H2PO4)2','Al(C2H3O2)3','C6H12O6','K4Fe(CN)6'][R(0,10)],c=cnt(f),E=Object.keys(c),e=E[R(0,E.length-1)];
  return{q:`How many ${ELN0(e)} atoms are in one formula unit of ${FD(f)}?`,a:c[e],ex:`Count each ${e}, multiplying by any subscript outside a bracket: ${c[e]}.`}}],
['counting atoms,chemical formulas','Atoms in several molecules',()=>{const[f,nmz]=[['H2O','water'],['CH4','methane'],['C2H6O','ethanol'],['C3H8','propane'],['NH3','ammonia'],['CO2','carbon dioxide'],['C6H12O6','glucose']][R(0,6)],n=R(2,9),a=Object.values(cnt(f)).reduce((s,x)=>s+x,0);
  return{q:`How many atoms in total are in ${n} molecules of ${nmz}, ${FD(f)}?`,a:n*a,ex:`One molecule has ${a} atoms, so ${n} have ${n*a}.`}}]]},

{id:'2.5',t:'The periodic table',
q:[
['periodic table','Which element is in period 4 and group 17? Give its symbol.',{w:['br','bromine'],show:'Br'},'Period 4 runs from K to Kr, and group 17 holds the halogens: bromine.'],
['periodic table','What is the group number (1 to 18) of the alkaline earth metals?',{n:2},'Be, Mg, Ca, Sr, Ba and Ra are in group 2. The alkali metals are group 1.'],
['metals and nonmetals,periodic table','How many of the period 2 elements, lithium to neon, are metals?',{n:2},'Li and Be are metals. B is a metalloid, and C to Ne are nonmetals.'],
['periodic table','What family name is given to the elements of group 18? Two words.',{w:['noble gases','noble gas','the noble gases','inert gases']},'The noble gases: He, Ne, Ar, Kr, Xe and Rn.'],
['metals and nonmetals','Which metal is a liquid at room temperature? Give its symbol.',{w:['hg','mercury'],show:'Hg'},'Mercury, Hg. (Bromine, the other liquid element, is a nonmetal.)']],
g:[
['periodic table','Period and group of an element',()=>{const[s,p,g]=PG[R(0,PG.length-1)];return{q:`In which period and which group (1 to 18) is ${ELN0(s)} (${s})? Give the two numbers separated by commas, period first.`,a:{l:[p,g]},ex:`${s} is in period ${p}, group ${g}.`}}],
['periodic table','Element from its period and group',()=>{const[s,p,g]=PG[R(0,PG.length-1)];return{q:`Which element is in period ${p}, group ${g}? Give its symbol.`,a:{w:NW(s),show:s},ex:`Period ${p}, group ${g} is ${ELN0(s)}, ${s}.`}}]]},

{id:'2.6',t:'Ionic and molecular compounds',
q:[
['ion charges','What charge does sulfur usually have as a monatomic ion? Give a signed number, like −1.',{n:-2},'Sulfur is in group 16, two electrons short of the noble gas argon, so it gains two electrons: S²⁻.'],
['polyatomic ions','What is the charge of the phosphate ion, PO₄? Give a signed number.',{n:-3},'Phosphate is PO₄³⁻.'],
['ionic formulas,polyatomic ions','Give the formula of calcium phosphate. Type it with plain digits and brackets, like Mg(OH)2.',FK('Ca3(PO4)2'),'Ca²⁺ and PO₄³⁻: three calcium ions (+6) balance two phosphates (−6).'],
['ionic and molecular compounds','How many of these are ionic compounds: NaCl, CO₂, MgO, NH₃, KBr, CH₄?',{n:3},'A metal with a nonmetal (NaCl, MgO, KBr) gives an ionic compound; nonmetals together (CO₂, NH₃, CH₄) give molecular ones.']],
g:[
['ionic formulas','Formula of an ionic compound',()=>{let[c,cq,cn]=CAT[R(0,CAT.length-1)],[a,aq,an]=ANI[R(0,ANI.length-1)];while(c==='NH4'&&(a==='O'||a==='N')||'Zn,Fe,Cu'.includes(c)&&a==='N'||'Al,Fe'.includes(c)&&a==='CO3'){[a,aq,an]=ANI[R(0,ANI.length-1)]}const f=ionf(c,cq,a,aq);
  return{q:`Give the formula of ${cn} ${an}, made of ${FD(c)}<sup>${chg(cq)}</sup> and ${FD(a)}<sup>${chg(aq)}</sup> ions. Type it with plain digits, and brackets around a polyatomic ion that appears more than once, like Mg(OH)2.`,a:FK(f.f),
  ex:`The charges must cancel: ${f.n1} × (${nm('+'+cq)}) + ${f.n2} × (${nm(aq)}) = 0, giving ${FD(f.f)}.`.replace('+-','−')}}],
['ion charges','Charge of a monatomic ion',()=>{const[s,q]=[['Na',1],['K',1],['Li',1],['Mg',2],['Ca',2],['Ba',2],['Al',3],['N',-3],['P',-3],['O',-2],['S',-2],['Se',-2],['F',-1],['Cl',-1],['Br',-1],['I',-1],['Sr',2],['Cs',1]][R(0,17)];
  return{q:`What charge does ${ELN0(s)} (${s}) usually have as a monatomic ion? Give a signed number, like −1.`,a:{n:q,show:nm(q>0?'+'+q:q)},ex:q>0?`${s} is a metal in group ${q===3?13:q}; it loses ${q} electron${q>1?'s':''} to reach a noble-gas configuration.`:`${s} is a nonmetal in group ${18+q}; it gains ${-q} electron${q<-1?'s':''} to reach a noble-gas configuration.`}}],
['ionic formulas,polyatomic ions','Ions in a formula unit',()=>{const[f,n,d]=[['Al2(SO4)3',5,'2 Al³⁺ and 3 SO₄²⁻'],['(NH4)2SO4',3,'2 NH₄⁺ and 1 SO₄²⁻'],['Ca3(PO4)2',5,'3 Ca²⁺ and 2 PO₄³⁻'],['NaNO3',2,'1 Na⁺ and 1 NO₃⁻'],['MgCl2',3,'1 Mg²⁺ and 2 Cl⁻'],['K3PO4',4,'3 K⁺ and 1 PO₄³⁻'],['Fe2O3',5,'2 Fe³⁺ and 3 O²⁻'],['Ba(OH)2',3,'1 Ba²⁺ and 2 OH⁻'],['Na2CO3',3,'2 Na⁺ and 1 CO₃²⁻'],['AlCl3',4,'1 Al³⁺ and 3 Cl⁻']][R(0,9)];
  return{q:`How many ions (cations and anions together) are in one formula unit of ${FD(f)}?`,a:n,ex:`${FD(f)} is ${d}: ${n} ions. A polyatomic ion counts as one ion.`}}]]},

{id:'2.7',t:'Chemical nomenclature',
q:[
['naming ionic compounds','Name CuSO₄, using a Roman numeral for the charge on copper.',{w:['copper(ii) sulfate','copper(ii) sulphate']},'Sulfate is SO₄²⁻, so copper is Cu²⁺: copper(II) sulfate.'],
['naming molecular compounds','Name N₂O₄ using Greek prefixes.',{w:['dinitrogen tetroxide','dinitrogen tetraoxide']},'Di- for 2 nitrogens, tetra- for 4 oxygens (the a is often dropped before oxide).'],
['naming acids','What is the name of HNO₃ dissolved in water?',{w:['nitric acid']},'An oxyacid from an -ate anion (nitrate) takes -ic: nitric acid.'],
['naming ionic compounds','Give the formula of iron(III) oxide. '+PL,FK('Fe2O3'),'Fe³⁺ and O²⁻: two irons (+6) balance three oxides (−6).'],
['naming molecular compounds','Give the formula of diphosphorus pentoxide. '+PL,FK('P2O5','p4o10'),'Di- means 2 P and penta- means 5 O: P₂O₅. (Its molecules are actually P₄O₁₀, which is also accepted.)']],
g:[
['naming ionic compounds','Charge from a Roman numeral',()=>{const[f,n,nmz]=[['FeCl3',3,'iron(III) chloride'],['FeO',2,'iron(II) oxide'],['CuCl',1,'copper(I) chloride'],['CuO',2,'copper(II) oxide'],['Cu2O',1,'copper(I) oxide'],['MnO2',4,'manganese(IV) oxide'],['CrCl3',3,'chromium(III) chloride'],['PbO2',4,'lead(IV) oxide'],['SnCl2',2,'tin(II) chloride'],['SnCl4',4,'tin(IV) chloride'],['CoCl2',2,'cobalt(II) chloride'],['Fe2(SO4)3',3,'iron(III) sulfate']][R(0,11)];
  return{q:`The name of ${FD(f)} has a Roman numeral for the charge on the metal. What is that charge? Give it as a number.`,a:n,ex:`The anions' total charge fixes the metal's: ${FD(f)} is ${nmz}.`}}],
['naming molecular compounds','Name a binary molecular compound',()=>{const[f,...w]=[['CO','carbon monoxide'],['SO3','sulfur trioxide','sulphur trioxide'],['PCl5','phosphorus pentachloride'],['PCl3','phosphorus trichloride'],['SF6','sulfur hexafluoride','sulphur hexafluoride'],['NO2','nitrogen dioxide'],['CCl4','carbon tetrachloride'],['N2O5','dinitrogen pentoxide','dinitrogen pentaoxide'],['SiCl4','silicon tetrachloride'],['XeF4','xenon tetrafluoride'],['Cl2O7','dichlorine heptoxide','dichlorine heptaoxide'],['IF7','iodine heptafluoride'],['N2O','dinitrogen monoxide','dinitrogen oxide','nitrous oxide']][R(0,12)];
  return{q:`Name ${FD(f)} using Greek prefixes.`,a:{w},ex:`${w[0][0].toUpperCase()+w[0].slice(1)}. Mono- is left off the first element, and a final a or o of a prefix is dropped before oxide.`}}]]});

// ---- Chapter 6: Electronic structure and periodic properties of elements ----
SECS.push(
{id:'6.1',t:'Electromagnetic energy',
q:[
['wavelength and frequency','An FM radio station broadcasts at 101.1 MHz. What is the wavelength of its waves, in metres? Use <i>c</i> = 2.998 × 10<sup>8</sup> m/s and give 3 significant figures.',T(CL/101.1e6),'λ = c/ν = 2.998 × 10⁸/1.011 × 10⁸ = 2.97 m.'],
['photon energy','Find the energy, in joules, of one photon of light of wavelength 500. nm. Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and <i>c</i> = 2.998 × 10<sup>8</sup> m/s, and give 3 significant figures.',T(HP*CL/500e-9),'E = hc/λ = (6.626 × 10⁻³⁴)(2.998 × 10⁸)/(5.00 × 10⁻⁷ m) = 3.97 × 10⁻¹⁹ J.'],
['photoelectric effect,photon energy','It takes at least 3.20 × 10<sup>−19</sup> J to eject an electron from a certain metal. What is the longest wavelength of light, in nm, that can do it? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and <i>c</i> = 2.998 × 10<sup>8</sup> m/s, and give 3 significant figures.',T(HP*CL/3.2e-19*1e9),'The photon needs E = hc/λ ≥ 3.20 × 10⁻¹⁹ J, so λ ≤ hc/E = 6.21 × 10⁻⁷ m = 621 nm. Longer waves eject nothing, however bright.'],
['electromagnetic spectrum','Which has the higher frequency, red light or blue light? Answer red or blue.',{w:['blue','blue light']},'Blue light has the shorter wavelength (about 450 nm against 700 nm), and ν = c/λ.'],
['photon energy,wavelength and frequency','How many times more energy does a photon of 300 nm ultraviolet light carry than a photon of 600 nm red light?',{n:2},'E = hc/λ: halving the wavelength doubles the energy.']],
g:[
['wavelength and frequency','Frequency from wavelength',()=>{const l=R(380,750),v=CL/(l*1e-9);return{q:`What is the frequency, in Hz, of light of wavelength ${l} nm? Use <i>c</i> = 2.998 × 10<sup>8</sup> m/s and give 3 significant figures.`,a:T(v),ex:`ν = c/λ = 2.998 × 10⁸/(${l} × 10⁻⁹ m) = ${fx(v)} Hz.`}}],
['photon energy','Energy of a mole of photons',()=>{const l=R(20,90)*10,E=HP*CL/(l*1e-9)*NA/1000;return{q:`What is the energy, in kJ, of one mole of photons of wavelength ${l} nm? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s, <i>c</i> = 2.998 × 10<sup>8</sup> m/s and <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol; give 3 significant figures.`,a:T(E),
  ex:`One photon: hc/λ = ${fx(HP*CL/(l*1e-9))} J. Times 6.022 × 10²³, divided by 1000: ${fx(E)} kJ.`}}],
['photon energy','Photons in a pulse',()=>{const l=R(40,70)*10,E=R(10,90)/10,n=E*1e-3/(HP*CL/(l*1e-9));return{q:`A laser pulse of wavelength ${l} nm carries ${E.toFixed(1)} mJ of energy. How many photons does it contain? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and <i>c</i> = 2.998 × 10<sup>8</sup> m/s; give 3 significant figures, like 1.23e15.`,a:T(n),
  ex:`Each photon carries hc/λ = ${fx(HP*CL/(l*1e-9))} J, so the pulse holds ${E.toFixed(1)} × 10⁻³/${fx(HP*CL/(l*1e-9))} = ${fx(n)} photons.`}}]]},

{id:'6.2',t:'The Bohr model',
q:[
['bohr model,ionization energy','In the Bohr model of hydrogen, <i>E<sub>n</sub></i> = −2.179 × 10<sup>−18</sup> J/<i>n</i><sup>2</sup>. How much energy, in J, does it take to remove the electron from a hydrogen atom in its ground state? Give a positive number.',{n:2.179e-18,tol:.006e-18,show:'2.179 × 10<sup>−18</sup> J'},'Ionisation takes the electron from n = 1 (E = −2.179 × 10⁻¹⁸ J) to n = ∞ (E = 0).'],
['hydrogen spectrum','The visible lines of the hydrogen spectrum, the Balmer series, come from electrons falling to which level <i>n</i>?',{n:2},'Falls to n = 2 from n = 3, 4, 5 and 6 give the four visible lines. Falls to n = 1 (the Lyman series) give ultraviolet light.'],
['bohr model','The radius of the n = 1 Bohr orbit of hydrogen is 52.9 pm, and <i>r<sub>n</sub></i> = <i>n</i><sup>2</sup><i>r</i><sub>1</sub>. What is the radius of the n = 3 orbit, in pm? Give 3 significant figures.',T(9*52.9),'r₃ = 3² × 52.9 pm = 476 pm.'],
['hydrogen spectrum,bohr model','A hydrogen electron falls from n = 4 to n = 1, in one jump or several. How many different photon energies could be emitted along the way?',{n:6},'Any pair of the levels 1 to 4 can give a line: 4→3, 4→2, 4→1, 3→2, 3→1, 2→1, six in all.']],
g:[
['hydrogen spectrum,photon energy','Wavelength of a hydrogen line',()=>{const lo=R(1,2),hi=lo+R(1,lo===1?3:4),dE=2.179e-18*(1/lo**2-1/hi**2),l=HP*CL/dE*1e9;
  return{q:`An electron in a hydrogen atom falls from n = ${hi} to n = ${lo}. What is the wavelength of the emitted photon, in nm? Use <i>E<sub>n</sub></i> = −2.179 × 10<sup>−18</sup> J/<i>n</i><sup>2</sup>, <i>h</i> = 6.626 × 10<sup>−34</sup> J s and <i>c</i> = 2.998 × 10<sup>8</sup> m/s; give 3 significant figures.`,a:T(l),
  ex:`ΔE = 2.179 × 10⁻¹⁸(1/${lo*lo} − 1/${hi*hi}) = ${fx(dE)} J, and λ = hc/ΔE = ${fx(l)} nm.`}}],
['bohr model','Energy of a Bohr level',()=>{const n=R(2,6),E=-2.179e-18/n**2;return{q:`Using <i>E<sub>n</sub></i> = −2.179 × 10<sup>−18</sup> J/<i>n</i><sup>2</sup>, what is the energy, in J, of the n = ${n} level of hydrogen? Give a signed number to 3 significant figures.`,a:T(E),ex:`−2.179 × 10⁻¹⁸/${n*n} = ${fx(E)} J. The energies are negative because the bound electron has less energy than a free one.`}}],
['bohr model,ionization energy','Ionising a one-electron ion',()=>{const[Z,s]=[[2,'He<sup>+</sup>'],[3,'Li<sup>2+</sup>'],[4,'Be<sup>3+</sup>']][R(0,2)],n=R(1,3),E=Z*Z*2.179e-18/n**2;
  return{q:`For a one-electron ion, <i>E<sub>n</sub></i> = −<i>Z</i><sup>2</sup>(2.179 × 10<sup>−18</sup> J)/<i>n</i><sup>2</sup>. How much energy, in J, does it take to remove the electron from ${s} when it is in the n = ${n} level? Give 3 significant figures.`,a:T(E),
  ex:`Z = ${Z}: the energy needed is ${Z*Z} × 2.179 × 10⁻¹⁸/${n*n} = ${fx(E)} J.`}}]]},

{id:'6.3',t:'Development of quantum theory',
q:[
['quantum numbers','What values can the quantum number <i>l</i> take when <i>n</i> = 3? Give them separated by commas.',{l:[0,1,2],set:1},'l runs from 0 to n − 1: 0, 1 and 2 (the 3s, 3p and 3d subshells).'],
['quantum numbers','How many electrons in one atom can have <i>n</i> = 4 and <i>l</i> = 2?',{n:10},'l = 2 is a d subshell: m<sub>l</sub> = −2 to 2 gives 5 orbitals, each holding 2 electrons.'],
['de broglie wavelength','Find the de Broglie wavelength, in pm, of an electron (mass 9.109 × 10<sup>−31</sup> kg) moving at 1.00 × 10<sup>7</sup> m/s. Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and give 3 significant figures.',T(HP/(9.109e-31*1e7)*1e12),'λ = h/(mv) = 6.626 × 10⁻³⁴/(9.109 × 10⁻³¹ × 1.00 × 10⁷) = 7.27 × 10⁻¹¹ m = 72.7 pm.'],
['quantum numbers,orbitals','Which subshell has <i>n</i> = 4 and <i>l</i> = 1? Type it like 3d.',{w:['4p']},'l = 0, 1, 2, 3 are s, p, d, f, so this is 4p.'],
['uncertainty principle','An electron\'s position is known to within 1.0 × 10<sup>−10</sup> m. Using Δ<i>x</i> Δ<i>p</i> ≥ <i>h</i>/(4π), what is the smallest possible uncertainty in its momentum, in kg m/s? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and give 2 significant figures.',T(HP/(4*Math.PI*1e-10),2,.012),'Δp ≥ h/(4πΔx) = 6.626 × 10⁻³⁴/(4π × 1.0 × 10⁻¹⁰) = 5.3 × 10⁻²⁵ kg m/s.']],
g:[
['quantum numbers,orbitals','Orbitals and electrons in a shell or subshell',()=>{const t=R(0,3),n=R(2,5),l=R(0,Math.min(3,n-1)),L='spdf'[l];
  const[q,a,e]=t===0?[`How many orbitals are in the n = ${n} shell?`,n*n,`n² = ${n*n}: the subshells ${[...Array(n)].map((_,j)=>n+'spdfg'[j]).join(', ')} hold ${[...Array(n)].map((_,j)=>2*j+1).join(' + ')} orbitals.`]
   :t===1?[`At most how many electrons can occupy the n = ${n} shell?`,2*n*n,`2n² = ${2*n*n}: n² = ${n*n} orbitals with 2 electrons each.`]
   :t===2?[`How many orbitals are in the ${n}${L} subshell?`,2*l+1,l?`l = ${l}, and m<sub>l</sub> runs from −${l} to ${l}: 2l + 1 = ${2*l+1} orbitals.`:'l = 0, so m<sub>l</sub> can only be 0: one orbital.']
   :[`At most how many electrons can occupy the ${n}${L} subshell?`,2*(2*l+1),`l = ${l} gives ${2*l+1} orbitals, each holding 2 electrons.`];
  return{q,a,ex:e}}],
['de broglie wavelength','Wavelength of a moving particle',()=>{const k=R(0,1),m=k?1.673e-27:9.109e-31,v=k?R(1,9)*1e4:R(1,9)*1e6,l=HP/(m*v)*1e12;
  return{q:`What is the de Broglie wavelength, in pm, of ${k?'a proton (mass 1.673 × 10<sup>−27</sup> kg)':'an electron (mass 9.109 × 10<sup>−31</sup> kg)'} moving at ${fx(v,1)} m/s? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and give 3 significant figures.`,a:T(l),
  ex:`λ = h/(mv) = 6.626 × 10⁻³⁴/(${fx(m,4)} × ${fx(v,1)}) m = ${fx(l)} pm.`}}],
['quantum numbers','Possible values of m<sub>l</sub>',()=>{const l=R(0,3),n=l+R(1,2),L=[];for(let j=-l;j<=l;j++)L.push(j);
  return{q:`What values can <i>m<sub>l</sub></i> take for an electron in a ${n}${'spdf'[l]} orbital? Give them separated by commas.`,a:{l:L,set:1},ex:`A${l?'':'n'} ${'spdf'[l]} orbital has l = ${l}, and m<sub>l</sub> runs from −l to l: ${nm(L.join(', '))}.`}}]]},

{id:'6.4',t:'Electronic structure of atoms (electron configurations)',
q:[
['valence electrons,electron configuration','Sodium and potassium react alike. How many valence electrons does each have?',{n:1},'Both end in a single s electron (3s¹ and 4s¹), which each loses readily to form a 1+ ion. Elements in one column share outer configurations, so they share chemistry.','atm-j9sht8'],
['electron configuration','Chromium (Z = 24) does not follow the usual filling order. Give its ground-state electron configuration. '+ECQ,EC(conf(24)),'A half-filled 3d subshell is especially stable, so one 4s electron moves to 3d: [Ar] 4s¹ 3d⁵, not [Ar] 4s² 3d⁴.'],
['ion configurations','Give the electron configuration of the Fe<sup>3+</sup> ion. '+ECQ,EC(ionc(26,3)),'Iron is [Ar] 4s² 3d⁶. A transition metal loses its 4s electrons first, then one 3d electron: [Ar] 3d⁵.'],
["hund's rule",'How many unpaired electrons does a ground-state nitrogen atom have?',{n:3},'Nitrogen is 1s² 2s² 2p³. By Hund\'s rule the three 2p electrons go one to each 2p orbital, with parallel spins.'],
['electron configuration','How many electrons does a ground-state bromine atom (Z = 35) have in p orbitals?',{n:17},'Br is 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁵: 6 + 6 + 5 = 17 p electrons.']],
g:[
['electron configuration','Electron configuration of an element',()=>{let Z=R(3,36);while([10,18,24,29,36].includes(Z))Z=R(3,36);return{q:`Give the ground-state electron configuration of ${ELN[Z]} (Z = ${Z}). ${ECQ}`,a:EC(conf(Z)),ex:`Fill 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p in order until ${Z} electrons are placed: ${EC(conf(Z)).show}.`}}],
["hund's rule",'Unpaired electrons',()=>{let Z=R(5,36);while([10,18,36].includes(Z))Z=R(5,36);const o=conf(Z),u=unp(o),last=o.filter(([s,n])=>n<CAP[s[1]]);
  return{q:`How many unpaired electrons does a ground-state ${ELN[Z]} atom (Z = ${Z}) have?`,a:u,ex:`${ELN[Z][0].toUpperCase()+ELN[Z].slice(1)} is ${EC(o).show.split(' or ').pop()}. ${last.length?`By Hund's rule, electrons in ${last.map(([s,n])=>s+'<sup>'+n+'</sup>').join(' and ')} spread over the orbitals before pairing, leaving ${u} unpaired.`:'Every subshell is full, so none are unpaired.'}`}}],
['valence electrons','Valence electrons of a main-group atom',()=>{const[s,g]=PG.filter(x=>x[2]<3||x[2]>12)[R(0,PG.filter(x=>x[2]<3||x[2]>12).length-1)].filter((_,j)=>j!==1),v=g<3?g:g-10;
  return{q:`How many valence electrons does an atom of ${ELN0(s)} (${s}) have?`,a:v,ex:`${s} is in group ${g}, so it has ${v} valence electrons (the outer s and p electrons).`}}]]},

{id:'6.5',t:'Periodic variations in element properties',
q:[
['atomic radius,periodic trends','Of sodium, potassium, chlorine and bromine, which atom is largest? Give its symbol.',{w:['k','potassium'],show:'K'},'Size increases down a group and decreases across a period, so the largest is the one lowest and furthest left: potassium.','atm-ushyf6'],
['ionization energy,periodic trends','Sodium\'s successive ionisation energies are IE<sub>1</sub>, IE<sub>2</sub>, IE<sub>3</sub>, and so on. For which <i>n</i> is IE<sub><i>n</i></sub> the first that is far larger than the one before it?',{n:2},'The second electron must come from the filled inner shell (2p⁶), which is closer to the nucleus and less shielded. Jumps like this are evidence for shells.','atm-1gwfurp'],
['ionization energy','Which has the larger first ionisation energy, nitrogen or oxygen? Give the symbol.',{w:['n','nitrogen'],show:'N'},'An exception to the trend across a period: oxygen\'s fourth 2p electron shares an orbital, and the repulsion makes it easier to remove than an electron from nitrogen\'s half-filled 2p.'],
['isoelectronic species,atomic radius','O<sup>2−</sup>, F<sup>−</sup>, Na<sup>+</sup> and Mg<sup>2+</sup> all have 10 electrons. Which ion is largest? Give its element symbol.',{w:['o','oxygen'],show:'O'},'With the same number of electrons, the ion with the fewest protons holds them least tightly: O²⁻, with 8 protons.'],
['electron affinity','Which halogen gives off the most energy when a gaseous atom gains an electron: F, Cl, Br or I? Give the symbol.',{w:['cl','chlorine'],show:'Cl'},'Chlorine (about −349 kJ/mol). Fluorine is smaller, and repulsion among its crowded 2p electrons makes its electron affinity a little less negative.']],
g:[
['atomic radius,periodic trends','Largest or smallest atom',()=>{const k=R(0,1),G=[['Li','Na','K','Rb','Cs'],['Be','Mg','Ca','Sr','Ba'],['C','Si','Ge','Sn'],['N','P','As','Sb'],['O','S','Se','Te'],['F','Cl','Br','I']],P=[['Li','Be','B','C','N','O','F'],['Na','Mg','Al','Si','P','S','Cl']];
  const L=k?G[R(0,5)]:P[R(0,1)],idx=[...Array(L.length).keys()].sort(()=>Math.random()-.5).slice(0,3).sort((a,b)=>a-b),big=R(0,1),ans=L[k?(big?idx[2]:idx[0]):(big?idx[0]:idx[2])],sh=[...idx].sort(()=>Math.random()-.5).map(j=>L[j]);
  return{q:`Of ${sh.join(', ')}, which atom is ${big?'largest':'smallest'}? Give its symbol.`,a:{w:NW(ans),show:ans},ex:k?`They are in one group, and atoms grow down a group as shells are added: the ${big?'largest is the lowest':'smallest is the highest'}, ${ans}.`:`They are in one period, and atoms shrink across a period as the nuclear charge grows: the ${big?'largest is furthest left':'smallest is furthest right'}, ${ans}.`}}],
['ionization energy,periodic trends','Where the ionisation energies jump',()=>{const[s,v]=[['Li',1],['Be',2],['B',3],['C',4],['Na',1],['Mg',2],['Al',3],['Si',4],['K',1],['Ca',2]][R(0,9)];
  return{q:`For ${ELN0(s)} (${s}), for which <i>n</i> is the ionisation energy IE<sub><i>n</i></sub> the first that is far larger than IE<sub><i>n</i>−1</sub>?`,a:v+1,ex:`${s} has ${v} valence electron${v>1?'s':''}. Once ${v>1?'they are':'it is'} gone, IE<sub>${v+1}</sub> must take an electron from the filled inner shell, which costs far more.`}}],
['ionization energy,periodic trends','Higher first ionisation energy',()=>{const P=[['Li','Na'],['Na','K'],['K','Rb'],['Mg','Ca'],['Ca','Ba'],['F','Cl'],['Cl','Br'],['Br','I'],['O','S'],['N','P'],['He','Ne'],['Ne','Ar'],['F','Li'],['Cl','Na'],['Br','K'],['Ne','Na'],['Ar','K'],['C','Li'],['S','Mg']][R(0,18)],o=R(0,1)?P:[P[1],P[0]];
  return{q:`Which has the higher first ionisation energy, ${ELN0(o[0])} or ${ELN0(o[1])}? Give the symbol.`,a:{w:NW(P[0]),show:P[0]},ex:`${P[0]} holds its outer electrons more tightly: ionisation energy falls down a group and generally rises across a period.`}}]]});

// ---- The final exam: new problems on every chapter ----
const FIN={q:[
['law of multiple proportions','Two compounds of nitrogen and oxygen contain 0.571 g and 2.285 g of oxygen per 1.000 g of nitrogen. The first is N₂O. How many oxygen atoms per two nitrogen atoms does the second have?',{n:4},'2.285/0.571 = 4.00, so the second has four times as much oxygen per nitrogen: 4 O per 2 N (N₂O₄, or NO₂).'],
['law of definite proportions,conservation of mass','Magnesium oxide is always 60.3% magnesium by mass. How many grams of oxygen combine with 4.82 g of magnesium to form it? Give 3 significant figures.',T(4.82*39.7/60.3),'In every sample, oxygen is 39.7% and magnesium 60.3%, so oxygen = 4.82 × 39.7/60.3 = 3.17 g.'],
['millikan oil drop','An oil drop carries 11 extra electrons. What is its charge, in coulombs? Give a signed number to 3 significant figures (<i>e</i> = 1.602 × 10<sup>−19</sup> C).',T(-11*1.602e-19),'11 × (−1.602 × 10⁻¹⁹ C) = −1.76 × 10⁻¹⁸ C.'],
['ions,atomic structure','An ion has 34 protons, 45 neutrons and 36 electrons. Give its mass number and its charge, separated by commas.',{l:[79,-2]},'Mass number = 34 + 45 = 79; charge = 34 − 36 = −2. It is selenium-79 as Se²⁻.'],
['average atomic mass','Magnesium is 78.99% magnesium-24 (23.985 amu), 10.00% magnesium-25 (24.986 amu) and 11.01% magnesium-26 (25.983 amu). What is its average atomic mass, in amu, to 4 significant figures?',T(.7899*23.985+.1*24.986+.1101*25.983,4,.0005),'0.7899 × 23.985 + 0.1000 × 24.986 + 0.1101 × 25.983 = 24.31 amu.'],
['empirical formulas,chemical formulas','A compound has the empirical formula CH₂ and a molecular mass of 56 amu (C = 12, H = 1). What is its molecular formula? '+PL,FK('C4H8'),'CH₂ has mass 14, and 56/14 = 4, so the molecular formula is C₄H₈.'],
['counting atoms','Ammonium hydrogen phosphate is (NH₄)₂HPO₄. How many hydrogen atoms are in three formula units of it?',{n:27},'One formula unit has 2 × 4 + 1 = 9 hydrogen atoms, so three have 27.'],
['electron configuration,periodic table','Atoms of which group (1 to 18) have the valence configuration <i>n</i>s<sup>2</sup> <i>n</i>p<sup>4</sup>?',{n:16},'Two s and four p valence electrons make six, the chalcogens of group 16: O, S, Se and Te.'],
['ionic formulas,ion charges','Magnesium and nitrogen form an ionic compound. How many ions are in one formula unit?',{n:5},'Mg²⁺ and N³⁻ give Mg₃N₂: three cations and two anions.'],
['naming ionic compounds','Name Fe₂(SO₄)₃, using a Roman numeral for the charge on iron.',{w:['iron(iii) sulfate','iron(iii) sulphate']},'Three sulfates make −6, shared by two irons, so each is Fe³⁺: iron(III) sulfate.'],
['naming acids','What is the name of H₂SO₄ dissolved in water?',{w:['sulfuric acid','sulphuric acid']},'The anion is sulfate, and -ate anions give -ic acids: sulfuric acid.'],
['naming ionic compounds,polyatomic ions','Give the formula of ammonium carbonate, with plain digits and brackets, like Mg(OH)2.',FK('(NH4)2CO3'),'NH₄⁺ and CO₃²⁻: two ammonium ions balance one carbonate.'],
['naming molecular compounds','Give the formula of dinitrogen trioxide. '+PL,FK('N2O3'),'Di- is 2 and tri- is 3.'],
['photon energy,wavelength and frequency','A photon has energy 4.00 × 10<sup>−19</sup> J. What is its frequency, in Hz? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s; give 3 significant figures.',T(4e-19/HP),'E = hν, so ν = 4.00 × 10⁻¹⁹/6.626 × 10⁻³⁴ = 6.04 × 10¹⁴ Hz.'],
['photoelectric effect','Light of wavelength 250. nm falls on a metal that needs 3.20 × 10<sup>−19</sup> J to release an electron. What is the largest kinetic energy, in J, of the electrons released? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s and <i>c</i> = 2.998 × 10<sup>8</sup> m/s; give 3 significant figures.',T(HP*CL/250e-9-3.2e-19),'The photon brings hc/λ = 7.95 × 10⁻¹⁹ J. After the 3.20 × 10⁻¹⁹ J needed to free it, the electron keeps 4.75 × 10⁻¹⁹ J as kinetic energy.'],
['hydrogen spectrum,bohr model','A hydrogen atom emits a 486 nm photon as its electron falls to n = 2. From which level <i>n</i> did it fall? Use <i>E<sub>n</sub></i> = −2.179 × 10<sup>−18</sup> J/<i>n</i><sup>2</sup>, <i>h</i> = 6.626 × 10<sup>−34</sup> J s and <i>c</i> = 2.998 × 10<sup>8</sup> m/s.',{n:4},'ΔE = hc/λ = 4.09 × 10⁻¹⁹ J = 2.179 × 10⁻¹⁸(1/4 − 1/n²), so 1/n² = 0.25 − 0.1876 = 0.0624 and n = 4.'],
['bohr model','For a one-electron ion, <i>E<sub>n</sub></i> = −<i>Z</i><sup>2</sup>(2.179 × 10<sup>−18</sup> J)/<i>n</i><sup>2</sup>. Which level <i>n</i> of Li<sup>2+</sup> (Z = 3) has the same energy as the ground state of hydrogen?',{n:3},'Z²/n² must equal 1/1², so n = Z = 3.'],
['quantum numbers','How many electrons in one atom can have both <i>n</i> = 3 and <i>m<sub>l</sub></i> = −1?',{n:4},'With n = 3, m<sub>l</sub> = −1 needs l = 1 or l = 2: one 3p orbital and one 3d orbital, each holding 2 electrons.'],
['quantum numbers,orbitals','Give the quantum numbers <i>n</i> and <i>l</i> of a 5f orbital, separated by commas.',{l:[5,3]},'The number is n = 5, and f means l = 3.'],
['de broglie wavelength','How fast, in m/s, must an electron (9.109 × 10<sup>−31</sup> kg) move to have a de Broglie wavelength of 100. pm? Use <i>h</i> = 6.626 × 10<sup>−34</sup> J s; give 3 significant figures.',T(HP/(9.109e-31*1e-10)),'v = h/(mλ) = 6.626 × 10⁻³⁴/(9.109 × 10⁻³¹ × 1.00 × 10⁻¹⁰) = 7.27 × 10⁶ m/s.'],
['uncertainty principle','The speed of a proton (1.673 × 10<sup>−27</sup> kg) is uncertain by 1.0 × 10<sup>3</sup> m/s. What is the smallest uncertainty in its position, in m? Use Δ<i>x</i> Δ<i>p</i> ≥ <i>h</i>/(4π) with <i>h</i> = 6.626 × 10<sup>−34</sup> J s; give 2 significant figures.',T(HP/(4*Math.PI*1.673e-27*1e3),2,.012),'Δp = mΔv = 1.673 × 10⁻²⁴ kg m/s, so Δx ≥ h/(4πΔp) = 3.2 × 10⁻¹¹ m.'],
['electron configuration,periodic table','An element\'s ground-state configuration is [Kr] 5s<sup>2</sup> 4d<sup>10</sup> 5p<sup>3</sup>. Give its symbol.',{w:['sb','antimony'],show:'Sb'},'Five valence electrons in period 5 put it in group 15, below arsenic: antimony, Sb.'],
['ion configurations','How many 3d electrons does the Co<sup>2+</sup> ion have?',{n:7},'Cobalt is [Ar] 4s² 3d⁷. It loses the two 4s electrons first, leaving [Ar] 3d⁷.'],
["hund's rule,ion configurations",'How many unpaired electrons does the Mn<sup>2+</sup> ion have?',{n:5},'Mn is [Ar] 4s² 3d⁵, so Mn²⁺ is [Ar] 3d⁵: five d electrons, one in each d orbital.'],
['valence electrons,polyatomic ions','How many valence electrons are there in total in one PO<sub>4</sub><sup>3−</sup> ion?',{n:32},'P brings 5, four O bring 24, and the 3− charge adds 3: 32.'],
['subatomic particles,polyatomic ions','How many electrons in total are in one nitrate ion, NO<sub>3</sub><sup>−</sup>?',{n:32},'N has 7 electrons, three O have 24, and the 1− charge adds 1: 32.'],
['atomic radius,periodic trends','Which of magnesium, sodium, silicon and sulfur has the smallest atoms? Give the symbol.',{w:['s','sulfur','sulphur'],show:'S'},'All four are in period 3; across a period atoms shrink as the nuclear charge rises, so sulfur, furthest right, is smallest.'],
['isoelectronic species','Which neutral atom has the same number of electrons as the S<sup>2−</sup> ion? Give its symbol.',{w:['ar','argon'],show:'Ar'},'S²⁻ has 16 + 2 = 18 electrons, like argon.'],
['ionization energy','A period 3 element has successive ionisation energies 578, 1817, 2745 and 11 577 kJ/mol. Which element is it? Give its symbol.',{w:['al','aluminium','aluminum'],show:'Al'},'The big jump comes after the third electron, so it has 3 valence electrons: aluminium, in group 13.'],
['electron affinity','Which gives off more energy on gaining an electron, a sodium atom or a chlorine atom? Give the symbol.',{w:['cl','chlorine'],show:'Cl'},'Chlorine is one electron short of a noble-gas configuration, and its electron affinity is about −349 kJ/mol; sodium\'s is only about −53 kJ/mol.'],
['electromagnetic spectrum','Which has the longest wavelength: X-rays, ultraviolet light, infrared light or microwaves?',{w:['microwaves','microwave']},'In order of increasing wavelength: X-rays, ultraviolet, visible, infrared, microwaves, radio waves.'],
['metals and nonmetals,ion charges','A group 2 metal M forms a compound with chlorine. Give the subscript on chlorine in its formula, MCl<sub><i>x</i></sub>.',{n:2},'Group 2 metals form M²⁺ ions, and each chloride is Cl⁻, so two are needed: MCl₂.']]};

course('atm',{fresh:1,chs:{2:'Atoms, molecules, and ions',6:'Electronic structure and periodic properties of elements'},secs:SECS,fin:FIN});}
