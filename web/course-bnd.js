// Bonding and structure, by the sections of OpenStax Chemistry 2e, chapters 7, 8 and 10.
// Every answer is typed: numbers, counts, formulas with plain digits, shapes and names in words.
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
// [name, structure, edge length in pm, molar mass in g/mol]
const MET=[['Copper','fcc',361.5,63.55],['Aluminium','fcc',404.9,26.98],['Nickel','fcc',352.4,58.69],['Silver','fcc',408.6,107.87],['Gold','fcc',407.8,196.97],['Iron','bcc',286.7,55.85],['Sodium','bcc',429.1,22.99],['Chromium','bcc',288.5,52.00],['Tungsten','bcc',316.5,183.84],['Potassium','bcc',532.8,39.10],['Polonium','sc',335.9,209.0]];
const SN={sc:'simple cubic',bcc:'body-centred cubic',fcc:'face-centred cubic'};
const ENG={H:2.1,Li:1.0,Be:1.5,B:2.0,C:2.5,N:3.0,O:3.5,F:4.0,Na:0.9,Mg:1.2,Al:1.5,Si:1.8,P:2.1,S:2.5,Cl:3.0,K:0.8,Ca:1.0,Br:2.8,I:2.5,Cs:0.7,Ba:0.9};
const VE={H:1,Be:2,B:3,C:4,N:5,O:6,F:7,Si:4,P:5,S:6,Cl:7,Br:7,I:7,Xe:8,Se:6};
const W=(...a)=>({w:a,show:a[0]});
const SHP={linear:W('linear'),'trigonal planar':W('trigonal planar','triangular planar'),bent:W('bent','angular','v-shaped','v shaped'),'trigonal pyramidal':W('trigonal pyramidal','trigonal pyramid','pyramidal'),
  tetrahedral:W('tetrahedral','tetrahedron'),'trigonal bipyramidal':W('trigonal bipyramidal','trigonal bipyramid'),seesaw:W('seesaw','see-saw','see saw'),octahedral:W('octahedral','octahedron'),
  'square planar':W('square planar'),'square pyramidal':W('square pyramidal','square pyramid'),'T-shaped':W('T-shaped','t shaped','t-shape','t shape')};
const HYB={sp:W('sp'),sp2:W('sp2','sp^2'),sp3:W('sp3','sp^3'),sp3d:W('sp3d','sp^3d','dsp3'),sp3d2:W('sp3d2','sp^3d^2','d2sp3')};
const HS=h=>h.replace(/(\d)/g,'<sup>$1</sup>');
const IMF={d:W('dispersion forces only','dispersion only','dispersion','dispersion forces','london dispersion','london forces','london dispersion forces'),p:W('dipole-dipole attractions','dipole-dipole','dipole dipole','dipole-dipole forces','dipole'),h:W('hydrogen bonding','hydrogen bonds','hydrogen bond','h bonding','h-bonding','h bonds')};
const SOL={i:W('ionic'),m:W('metallic','metal'),n:W('covalent network','network covalent','covalent','network','network solid','covalent network solid'),o:W('molecular','molecular solid')};
const ES=s=>s.replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+SB(d)).replace(/\^(\d*)([+-])/g,(m,d,g)=>'<sup>'+d+(g==='-'?'−':'+')+'</sup>');

// ---- Chapter 7: Chemical bonding and molecular geometry ----
SECS.push(
{id:'7.1',t:'Ionic bonding',
q:[
['ion configurations,ionic bonding','How many electrons does a calcium atom lose to form its usual ion?',{n:2},'Calcium is [Ar] 4s². Losing both 4s electrons leaves the argon configuration, as Ca²⁺.'],
['ionic bonding','The ions in sodium fluoride, NaF, both have the electron configuration of which noble gas? Give its symbol.',{w:['ne','neon'],show:'Ne'},'Na⁺ has lost its 3s electron and F⁻ has gained one 2p electron: both are 1s² 2s² 2p⁶, like neon.'],
['ion configurations','Give the electron configuration of the chloride ion, Cl<sup>−</sup>. '+ECQ,EC(ionc(17,-1)),'Chlorine is [Ne] 3s² 3p⁵; one more electron fills the 3p subshell: [Ne] 3s² 3p⁶, the same as [Ar].'],
['ionic bonding,ionic formulas','Give the formula of the ionic compound of lithium and nitrogen. '+PL,FK('Li3N'),'Li⁺ and N³⁻: three lithium ions balance one nitride.'],
['transition metal ions','How many 3d electrons does the Cu<sup>2+</sup> ion have?',{n:9},'Copper is [Ar] 4s¹ 3d¹⁰. It loses the 4s electron and then one 3d electron: [Ar] 3d⁹.']],
g:[
['ion configurations','Electrons in an ion',()=>{const[s,Z,q]=[['Na',11,1],['Mg',12,2],['Al',13,3],['O',8,-2],['N',7,-3],['F',9,-1],['S',16,-2],['Cl',17,-1],['K',19,1],['Ca',20,2],['Br',35,-1],['Se',34,-2],['Fe',26,3],['Zn',30,2],['Ba',56,2],['I',53,-1]][R(0,15)];
  return{q:`How many electrons does the ${ES(s+'^'+Math.abs(q)+(q>0?'+':'-')).replace(/>1([+−])/,'>$1')} ion have in total?`,a:Z-q,ex:`${s} has ${Z} electrons as a neutral atom; a charge of ${nm(q>0?'+'+q:q)} means ${q>0?'losing '+q:'gaining '+(-q)}: ${Z-q}.`}}],
['ionic formulas,ionic bonding','Formula from two elements',()=>{const M=[['Na',1,'sodium'],['K',1,'potassium'],['Li',1,'lithium'],['Mg',2,'magnesium'],['Ca',2,'calcium'],['Ba',2,'barium'],['Al',3,'aluminium']][R(0,6)],X=[['F',-1,'fluorine'],['Cl',-1,'chlorine'],['Br',-1,'bromine'],['O',-2,'oxygen'],['S',-2,'sulfur'],['N',-3,'nitrogen']][R(0,5)];
  const g=(x,y)=>y?g(y,x%y):x,L=M[1]*-X[1]/g(M[1],-X[1]),a=L/M[1],b=L/-X[1],f=M[0]+(a>1?a:'')+X[0]+(b>1?b:'');
  return{q:`Give the formula of the ionic compound formed by ${M[2]} and ${X[2]}. ${PL}`,a:FK(f),ex:`${M[0]} forms ${ES(M[0]+'^'+M[1]+'+')} and ${X[0]} forms ${ES(X[0]+'^'+(-X[1])+'-')}. ${a} × ${M[1]} = ${b} × ${-X[1]}, so the formula is ${FD(f)}.`.replace(/\^?<sup>1([+−])/g,'<sup>$1')}}]]},

{id:'7.2',t:'Covalent bonding',
q:[
['electronegativity,bond polarity','The electronegativities of H and Cl are 2.1 and 3.0. Which atom carries the partial negative charge in H–Cl? Give its symbol.',{w:['cl','chlorine'],show:'Cl'},'The more electronegative atom pulls the shared pair towards itself and gains a partial negative charge.'],
['bond polarity','Classify the bond between Na (electronegativity 0.9) and Cl (3.0) as nonpolar covalent, polar covalent or ionic, using the guide: a difference below 0.4 is nonpolar covalent, 0.4 to 1.8 polar covalent, above 1.8 ionic.',{w:['ionic','ionic bond'],show:'ionic'},'The difference is 3.0 − 0.9 = 2.1, above 1.8: ionic.'],
['electronegativity','Which element has the highest electronegativity? Give its symbol.',{w:['f','fluorine'],show:'F'},'Fluorine, 4.0. Electronegativity rises across a period and falls down a group.'],
['bond polarity,electronegativity','Which of the bonds C–H, N–H, O–H and F–H is most polar? Type the two symbols, like C–H. (Electronegativities: H 2.1, C 2.5, N 3.0, O 3.5, F 4.0.)',{w:['f-h','h-f','fh','hf','f h','h f'],show:'F–H'},'The difference is largest for F–H: 4.0 − 2.1 = 1.9.'],
['covalent bonding','How many electrons are shared in a triple bond?',{n:6},'Three shared pairs, as in N≡N.']],
g:[
['electronegativity,bond polarity','Electronegativity difference',()=>{const E=Object.keys(ENG);let a=E[R(0,E.length-1)],b=E[R(0,E.length-1)];while(a===b)b=E[R(0,E.length-1)];const d=Math.abs(ENG[a]-ENG[b]);
  return{q:`The electronegativity of ${a} is ${ENG[a].toFixed(1)} and of ${b} is ${ENG[b].toFixed(1)}. What is the electronegativity difference for a bond between them?`,a:{n:d,tol:.01,show:d.toFixed(1)},ex:`|${ENG[a].toFixed(1)} − ${ENG[b].toFixed(1)}| = ${d.toFixed(1)}.`}}],
['bond polarity','Classify a bond',()=>{const E=Object.keys(ENG);let a,b,d;do{a=E[R(0,E.length-1)];b=E[R(0,E.length-1)];d=+Math.abs(ENG[a]-ENG[b]).toFixed(1)}while(a===b||[.3,.4,.5,1.7,1.8,1.9].includes(d));
  const k=d<.4?W('nonpolar covalent','nonpolar','non-polar covalent','non-polar','non polar covalent','non polar'):d<=1.8?W('polar covalent','polar','polar covalent bond'):W('ionic','ionic bond');
  return{q:`Classify a bond between ${a} (electronegativity ${ENG[a].toFixed(1)}) and ${b} (${ENG[b].toFixed(1)}) as nonpolar covalent, polar covalent or ionic, using the guide: a difference below 0.4 is nonpolar covalent, 0.4 to 1.8 polar covalent, above 1.8 ionic.`,a:k,ex:`The difference is ${d.toFixed(1)}, so the bond is ${k.show}.`}}]]},

{id:'7.3',t:'Lewis symbols and structures',
q:[
['lewis structures','How many valence electrons in total does a molecule of CO₂ have?',{n:16},'C brings 4 and each O brings 6: 4 + 12 = 16.'],
['lewis structures','In the Lewis structure of NH₃, how many lone pairs are on nitrogen?',{n:1},'N has 5 valence electrons: 3 go into N–H bonds and 2 form one lone pair.'],
['lewis structures,multiple bonds','In the Lewis structure of N₂, how many bonds join the two atoms: 1, 2 or 3?',{n:3},'10 valence electrons: a triple bond and one lone pair on each N gives both atoms an octet.'],
['octet exceptions','In SF₆, how many electrons surround the sulfur atom in the Lewis structure?',{n:12},'Six S–F bonds put 12 electrons around sulfur, an expanded octet, possible for elements in period 3 and below.'],
['octet exceptions','In BF₃, how many valence electrons surround the boron atom in the Lewis structure?',{n:6},'Three B–F single bonds give boron only 6 electrons, an electron-deficient exception to the octet rule.'],
['lewis structures','How many lone pairs are there in total, on all atoms, in the Lewis structure of CO₂ (O=C=O)?',{n:4},'16 electrons: two double bonds use 8, and the other 8 form two lone pairs on each oxygen.']],
g:[
['lewis structures','Valence electrons in a molecule or ion',()=>{const[f,q]=[['CH4',0],['NH4',1],['H2O',0],['SO4',-2],['NO3',-1],['CO3',-2],['PCl3',0],['SO2',0],['HCN',0],['CH2O',0],['OH',-1],['CN',-1],['ClO4',-1],['SF4',0],['XeF4',0],['C2H4',0],['NO2',-1],['H3O',1],['BF4',-1],['CCl4',0]][R(0,19)],c=cnt(f),v=Object.entries(c).reduce((s,[e,n])=>s+VE[e]*n,0)-q;
  const sp=ES(f+(q?'^'+(Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'-'):''));
  return{q:`How many valence electrons in total does ${sp} have?`,a:v,ex:`${Object.entries(c).map(([e,n])=>`${n>1?n+' × ':''}${VE[e]} (${e})`).join(' + ')}${q?` ${q<0?'+ '+(-q):'− '+q} for the charge`:''} = ${v}.`}}],
['lewis structures','Lone pairs on the central atom',()=>{const[f,c,l]=[['H2O','O',2],['NH3','N',1],['CH4','C',0],['XeF2','Xe',3],['XeF4','Xe',2],['SF4','S',1],['BrF5','Br',1],['PCl3','P',1],['H2S','S',2],['SO2','S',1],['O3','O',1],['PCl5','P',0],['BF3','B',0],['NF3','N',1]][R(0,13)];
  return{q:`In the Lewis structure of ${FD(f)}, how many lone pairs are on the central ${c} atom?`,a:l,ex:`Count valence electrons, make a bond to each outer atom, complete the outer atoms' octets, and put what is left on ${c}: ${l} lone pair${l===1?'':'s'}.`}}]]},

{id:'7.4',t:'Formal charges and resonance',
q:[
['formal charge','What is the formal charge on nitrogen in the ammonium ion, NH₄<sup>+</sup>?',{n:1,show:'+1'},'5 valence electrons − 0 lone-pair electrons − 4 bonds = +1.'],
['formal charge','In carbon monoxide drawn as :C≡O:, what is the formal charge on carbon?',{n:-1},'4 valence electrons − 2 lone-pair electrons − 3 bonds = −1 (and oxygen is +1).'],
['resonance','How many equivalent resonance structures does the nitrate ion, NO₃<sup>−</sup>, have?',{n:3},'The N=O double bond can be drawn to any of the three oxygens.'],
['resonance,bond order','What is the average C–O bond order in the carbonate ion, CO₃<sup>2−</sup>? Give a fraction or a decimal.',{n:4/3,show:'4/3'},'Four bonds (one double, two single) are shared over three C–O links, so each is 4/3 in the resonance hybrid.'],
['formal charge','In the cyanide ion drawn as [:C≡N:]<sup>−</sup>, what is the formal charge on nitrogen?',{n:0},'5 − 2 − 3 = 0. The −1 charge sits on carbon: 4 − 2 − 3 = −1.']],
g:[
['formal charge','Formal charge from a count',()=>{const[e,v,L,B]=[['N',5,0,4],['N',5,1,3],['N',5,2,2],['O',6,1,3],['O',6,2,2],['O',6,3,1],['C',4,0,4],['C',4,1,3],['C',4,0,3],['S',6,2,2],['S',6,0,4],['S',6,0,6],['B',3,0,4],['Cl',7,3,1],['P',5,0,4]][R(0,14)],fc=v-2*L-B;
  return{q:`In a Lewis structure, a${'NOSF'.includes(e)?'n':''} ${e} atom (${v} valence electrons) has ${L} lone pair${L===1?'':'s'} and ${B} bond${B===1?'':'s'}. What is its formal charge? Give a signed number.`,a:{n:fc,show:nm(fc>0?'+'+fc:fc)},ex:`Formal charge = valence electrons − lone-pair electrons − bonds = ${v} − ${2*L} − ${B} = ${nm(fc>0?'+'+fc:fc)}.`}}],
['resonance,bond order','Average bond order across resonance',()=>{const[s,b,nb,ex]=[['the nitrate ion, NO₃<sup>−</sup>','N–O',4/3,'one double and two single N–O bonds over three links'],['the carbonate ion, CO₃<sup>2−</sup>','C–O',4/3,'one double and two single C–O bonds over three links'],['ozone, O₃','O–O',3/2,'one double and one single O–O bond over two links'],['the nitrite ion, NO₂<sup>−</sup>','N–O',3/2,'one double and one single N–O bond over two links'],['benzene, C₆H₆','C–C',3/2,'three double and three single C–C bonds around the ring'],['the formate ion, HCO₂<sup>−</sup>','C–O',3/2,'one double and one single C–O bond over two links']][R(0,5)];
  return{q:`What is the average ${b} bond order in ${s}, taking all its resonance structures together? Give a fraction or a decimal.`,a:{n:nb,show:MATH.frac(nb*6,6)},ex:`Each resonance structure has ${ex}, so each link is ${MATH.frac(nb*6,6)} in the hybrid.`}}]]},

{id:'7.5',t:'Strengths of ionic and covalent bonds',
q:[
['bond energies,enthalpy estimates','Estimate ΔH, in kJ, for H₂ + Cl₂ → 2HCl, using the bond energies H–H 436, Cl–Cl 243 and H–Cl 432 kJ/mol.',{n:-185},'ΔH ≈ bonds broken − bonds formed = (436 + 243) − 2 × 432 = −185 kJ.'],
['lattice energy','Which has the larger lattice energy, NaCl or MgO? '+PL,FK('MgO'),'Lattice energy grows with the product of the ion charges: 2 × 2 for MgO against 1 × 1 for NaCl, and the ions are also smaller.'],
['lattice energy','Which has the larger lattice energy, NaF or NaI? '+PL,FK('NaF'),'Same charges, but F⁻ is much smaller than I⁻, so the ions sit closer together.'],
['bond strength,bond order','Which is strongest: a C–C single bond, a C=C double bond or a C≡C triple bond? Answer single, double or triple.',{w:['triple','triple bond','c≡c'],show:'triple'},'More shared pairs make a stronger and shorter bond: about 345, 611 and 837 kJ/mol.'],
['born-haber cycle,lattice energy','Find the lattice energy of NaCl, in kJ/mol (as a positive number), from: sublimation of Na 108, first ionisation of Na 496, half the bond energy of Cl₂ 122, electron affinity of Cl −349 and ΔH<sub>f</sub> of NaCl(s) −411, all in kJ/mol.',{n:788},'Na(s) + ½Cl₂ → NaCl(s) by the steps: −411 = 108 + 496 + 122 − 349 − U, so U = 788 kJ/mol.']],
g:[
['bond energies,enthalpy estimates','Enthalpy from bond energies',()=>{const[r,br,fo,bs]=[['C₂H₄ + H₂ → C₂H₆',611+436,345+2*415,'C=C 611, H–H 436, C–C 345, C–H 415'],['N₂ + 3H₂ → 2NH₃',946+3*436,6*390,'N≡N 946, H–H 436, N–H 390'],['H₂ + Br₂ → 2HBr',436+193,2*366,'H–H 436, Br–Br 193, H–Br 366'],['CH₄ + 2O₂ → CO₂ + 2H₂O',4*415+2*498,2*799+4*464,'C–H 415, O=O 498, C=O 799, O–H 464'],['2H₂ + O₂ → 2H₂O',2*436+498,4*464,'H–H 436, O=O 498, O–H 464'],['CH₄ + Cl₂ → CH₃Cl + HCl',415+243,330+431,'C–H 415, Cl–Cl 243, C–Cl 330, H–Cl 431']][R(0,5)];
  return{q:`Estimate ΔH, in kJ, for ${r}, using these bond energies in kJ/mol: ${bs}.`,a:br-fo,ex:`Bonds broken take in ${br} kJ and bonds formed give out ${fo} kJ, so ΔH ≈ ${br} − ${fo} = ${nm(br-fo)} kJ.`}}],
['lattice energy','Larger lattice energy',()=>{const[a,b,why]=[['MgO','NaCl','charges 2+ and 2− against 1+ and 1−'],['LiF','LiCl','F⁻ is smaller than Cl⁻'],['NaCl','KCl','Na⁺ is smaller than K⁺'],['KCl','KBr','Cl⁻ is smaller than Br⁻'],['CaO','KCl','charges 2+ and 2− against 1+ and 1−'],['MgO','CaO','Mg²⁺ is smaller than Ca²⁺'],['CaO','BaO','Ca²⁺ is smaller than Ba²⁺'],['MgF2','NaF','Mg²⁺ has twice the charge of Na⁺ and is smaller'],['Al2O3','MgO','Al³⁺ has a higher charge than Mg²⁺'],['BaO','BaS','O²⁻ is smaller than S²⁻'],['LiF','CsI','both ions of LiF are far smaller'],['MgO','MgS','O²⁻ is smaller than S²⁻']][R(0,11)],o=R(0,1)?[a,b]:[b,a];
  return{q:`Which has the larger lattice energy, ${FD(o[0])} or ${FD(o[1])}? ${PL}`,a:FK(a),ex:`${FD(a)}: ${why}. Lattice energy grows with the ion charges and falls as the ions get larger and further apart.`}}]]},

{id:'7.6',t:'Molecular structure and polarity',
q:[
['molecular shape,polarity','CO₂ has polar C=O bonds but is a nonpolar molecule. What is its O–C–O bond angle, in degrees?',{n:180},'It is linear, so the two equal bond dipoles point in opposite directions and cancel. Water is bent, so its bond dipoles add up.','bnd-1ipu53n'],
['molecular shape','Methane, CH₄, is tetrahedral. What is its H–C–H bond angle, in degrees, to one decimal place?',{n:109.5,tol:.06},'Four electron pairs spread as far apart as possible point to the corners of a tetrahedron, 109.5° apart.','bnd-dfs3lp'],
['molecular shape,vsepr','Name the molecular structure of NH₃ (two words).',SHP['trigonal pyramidal'],'Four electron groups (three bonds and a lone pair) are arranged tetrahedrally; the atoms alone form a trigonal pyramid.'],
['vsepr','What is the electron-pair geometry around sulfur in SF₄ (two words)?',SHP['trigonal bipyramidal'],'Five electron groups (four bonds and a lone pair) take a trigonal bipyramidal arrangement. The molecular structure is a seesaw.'],
['molecular shape','Name the molecular structure of XeF₄ (two words).',SHP['square planar'],'Six electron groups are octahedral; the two lone pairs sit opposite each other, leaving the four F atoms in a square.'],
['polarity','How many of these molecules are polar: CH₄, NH₃, BF₃, H₂O, CCl₄, CH₂Cl₂?',{n:3},'NH₃, H₂O and CH₂Cl₂. In CH₄, BF₃ and CCl₄ the bond dipoles cancel by symmetry.']],
g:[
['molecular shape,vsepr','Shape from VSEPR',()=>{const[f,c,b,l,s]=[['CO2','C',2,0,'linear'],['BeCl2','Be',2,0,'linear'],['BF3','B',3,0,'trigonal planar'],['SO2','S',2,1,'bent'],['NH3','N',3,1,'trigonal pyramidal'],['H2O','O',2,2,'bent'],['CH4','C',4,0,'tetrahedral'],['PCl5','P',5,0,'trigonal bipyramidal'],['SF4','S',4,1,'seesaw'],['XeF2','Xe',2,3,'linear'],['SF6','S',6,0,'octahedral'],['XeF4','Xe',4,2,'square planar'],['H2S','S',2,2,'bent'],['PCl3','P',3,1,'trigonal pyramidal'],['SO3','S',3,0,'trigonal planar'],['BrF5','Br',5,1,'square pyramidal']][R(0,15)];
  return{q:`What is the molecular structure of ${FD(f)}? (For example: linear, bent, trigonal planar, trigonal pyramidal, tetrahedral, seesaw, square planar, octahedral.)`,a:SHP[s],ex:`${c} has ${b} bonded atom${b>1?'s':''} and ${l} lone pair${l===1?'':'s'}: ${b+l} electron groups. With ${l?'the lone pairs placed first, ':''}the atoms form a${/^[aeiou]/.test(s)?'n':''} ${s} shape.`}}],
['vsepr','Electron groups around the central atom',()=>{const[f,c,n,ex]=[['H2O','O',4,'two bonds and two lone pairs'],['CO2','C',2,'two double bonds, each one group'],['SO2','S',3,'two bonds and one lone pair'],['PCl5','P',5,'five bonds'],['SF6','S',6,'six bonds'],['NH3','N',4,'three bonds and one lone pair'],['BF3','B',3,'three bonds'],['XeF2','Xe',5,'two bonds and three lone pairs'],['CH2O','C',3,'two single bonds and a double bond'],['HCN','C',2,'a single and a triple bond'],['SF4','S',5,'four bonds and one lone pair'],['BrF5','Br',6,'five bonds and one lone pair']][R(0,11)];
  return{q:`How many electron groups (regions of electron density) surround the central ${c} atom in ${FD(f)}?`,a:n,ex:`${c} has ${ex}: ${n} groups. A multiple bond counts as one group.`}}]]});

// ---- Chapter 8: Advanced theories of covalent bonding ----
SECS.push(
{id:'8.1',t:'Valence bond theory',
q:[
['sigma and pi bonds','How many σ bonds and how many π bonds are there in N₂? Give two numbers separated by a comma: σ, then π.',{l:[1,2]},'A triple bond is one σ bond and two π bonds.'],
['valence bond theory','In H₂, the bond forms from the overlap of which orbital on each atom? Type it like 2p.',{w:['1s','1s orbital','1s orbitals']},'Each hydrogen brings one electron in a 1s orbital; the two orbitals overlap end to end to make a σ bond.'],
['sigma and pi bonds','How many σ bonds are there in ethane, C₂H₆?',{n:7},'Six C–H bonds and one C–C bond, all single, and every single bond is a σ bond.'],
['valence bond theory','The H–S–H angle in H₂S is about 92°. If sulfur used two of its pure 3p orbitals to bond, what angle would you expect, in degrees?',{n:90},'The three p orbitals are at right angles to each other, so bonds made from them would be 90° apart.'],
['sigma and pi bonds','How many π bonds are there in CO₂?',{n:2},'O=C=O has two double bonds, each one σ and one π.']],
g:[
['sigma and pi bonds','Count σ and π bonds',()=>{const[f,nmz,s,p]=[['C2H4','ethene',5,1],['C2H2','ethyne',3,2],['HCN','hydrogen cyanide',2,2],['CH2O','formaldehyde',3,1],['CH3CN','acetonitrile',5,2],['C3H6','propene, CH₂=CH–CH₃,',8,1],['C6H6','benzene',12,3],['CH3COOH','acetic acid',7,1],['N2H4','hydrazine',5,0],['CO','carbon monoxide',1,2],['HCOOH','formic acid',4,1]][R(0,10)];
  return{q:`How many σ bonds and how many π bonds are there in ${nmz}${/,$/.test(nmz)?'':', '+FD(f)+','} in its usual Lewis structure? Give two numbers separated by a comma: σ, then π.`.replace(',, ',', '),a:{l:[s,p]},ex:`Every bond has one σ bond; each double bond adds one π bond and each triple bond two. ${FD(f)} has ${s} σ and ${p} π.`}}]]},

{id:'8.2',t:'Hybrid atomic orbitals',
q:[
['hybridization','What is the hybridisation of carbon in methane, CH₄? Type it like sp2.',HYB.sp3,'Four electron groups need four hybrid orbitals: sp³, pointing to the corners of a tetrahedron.'],
['hybridization','What is the hybridisation of boron in BF₃? Type it like sp2.',HYB.sp2,'Three electron groups use three sp² orbitals in a plane, 120° apart.'],
['hybridization','What is the hybridisation of phosphorus in PCl₅? Type it like sp3.',HYB.sp3d,'Five electron groups need five hybrid orbitals: one s, three p and one d, sp³d.'],
['hybridization','How many sp³d² hybrid orbitals does sulfur use in SF₆?',{n:6},'One s, three p and two d orbitals mix to give six hybrids, pointing to the corners of an octahedron.'],
['hybridization','What is the hybridisation of oxygen in water? Type it like sp2.',HYB.sp3,'Oxygen has four electron groups (two bonds and two lone pairs), so it is sp³.']],
g:[
['hybridization','Hybridisation from electron groups',()=>{const[f,c,h]=[['CO2','C','sp'],['BeCl2','Be','sp'],['SO2','S','sp2'],['SO3','S','sp2'],['NH3','N','sp3'],['CH4','C','sp3'],['PCl5','P','sp3d'],['SF4','S','sp3d'],['XeF2','Xe','sp3d'],['SF6','S','sp3d2'],['XeF4','Xe','sp3d2'],['BrF5','Br','sp3d2'],['BF3','B','sp2'],['NH4','N','sp3'],['H2S','S','sp3'],['PCl3','P','sp3']][R(0,15)],g={sp:2,sp2:3,sp3:4,sp3d:5,sp3d2:6}[h];
  return{q:`What is the hybridisation of ${c} in ${f==='NH4'?'NH₄<sup>+</sup>':FD(f)}? Type it like sp2.`,a:HYB[h],ex:`${c} has ${g} electron groups, which need ${g} hybrid orbitals: ${HS(h)}.`}}],
['hybridization,vsepr','Hybrid orbitals and electron groups',()=>{const h=['sp','sp2','sp3','sp3d','sp3d2'][R(0,4)],g={sp:2,sp2:3,sp3:4,sp3d:5,sp3d2:6}[h],geo={sp:'linear',sp2:'trigonal planar',sp3:'tetrahedral',sp3d:'trigonal bipyramidal',sp3d2:'octahedral'}[h];
  return{q:`How many hybrid orbitals does an ${HS(h)}-hybridised atom have?`,a:g,ex:`Count the atomic orbitals mixed: ${h==='sp'?'one s and one p':h==='sp2'?'one s and two p':h==='sp3'?'one s and three p':h==='sp3d'?'one s, three p and one d':'one s, three p and two d'}, giving ${g} hybrids in a ${geo} arrangement.`}}]]},

{id:'8.3',t:'Multiple bonds',
q:[
['hybridization,multiple bonds','What is the hybridisation of each carbon in ethyne (acetylene), HC≡CH? Type it like sp2.',HYB.sp,'Each carbon has two electron groups (a single bond and a triple bond), so it is sp; the two unhybridised p orbitals form the two π bonds.'],
['multiple bonds,sigma and pi bonds','A double bond is made of how many σ bonds and how many π bonds? Give two numbers separated by a comma: σ, then π.',{l:[1,1]},'One σ bond from end-on overlap of hybrid orbitals and one π bond from side-on overlap of p orbitals.'],
['multiple bonds','The carbons in ethene, C₂H₄, are sp² hybridised. What H–C–H bond angle, in degrees, does this predict?',{n:120},'Three sp² orbitals lie in a plane 120° apart.'],
['delocalized bonding,resonance','How many electrons are in the delocalised π system of benzene, C₆H₆?',{n:6},'Each of the six sp² carbons has one electron in an unhybridised p orbital; together they form a π system spread over the whole ring.'],
['multiple bonds,hybridization','What is the hybridisation of carbon in formaldehyde, H₂C=O? Type it like sp2.',HYB.sp2,'Three electron groups (two C–H bonds and the C=O bond) make carbon sp².'],
['multiple bonds','Rotation about which kind of bond is blocked because it would break a π bond: single or double?',{w:['double','double bond','double bonds']},'Twisting a double bond would pull the side-by-side p orbitals out of line and break the π bond. A single σ bond is symmetric about the bond axis.']],
g:[
['hybridization,multiple bonds','Hybridisation of an atom in a molecule',()=>{const[s,h]=[['the carbon in HCN','sp'],['the nitrogen in HCN','sp'],['the carbon in CO₂','sp'],['each carbon in C₂H₄','sp2'],['the oxygen in H₂C=O','sp2'],['each nitrogen in N₂','sp'],['each carbon in C₂H₆','sp3'],['the oxygen in CH₃OH','sp3'],['each carbon in benzene, C₆H₆','sp2'],['the carbon in HCOOH','sp2'],['the nitrogen in CH₃NH₂','sp3']][R(0,10)],g={sp:2,sp2:3,sp3:4}[h];
  return{q:`What is the hybridisation of ${s}? Type it like sp2.`,a:HYB[h],ex:`Count the electron groups (a multiple bond counts once, a lone pair counts): ${g}, so the atom is ${HS(h)}.`}}]]},

{id:'8.4',t:'Molecular orbital theory',
q:[
['bond order,molecular orbitals','What is the bond order of O₂ in molecular orbital theory?',{n:2},'O₂ has 12 valence electrons: 8 in bonding and 4 in antibonding orbitals, so (8 − 4)/2 = 2.'],
['magnetism,molecular orbitals','How many unpaired electrons does an O₂ molecule have?',{n:2},'Its last two electrons go one each into the two π*2p orbitals, with parallel spins, which is why liquid oxygen is drawn to a magnet.'],
['bond order','What is the bond order of He₂<sup>+</sup>? Give a decimal or a fraction.',{n:.5,show:'1/2'},'Three electrons: two in σ1s and one in σ*1s, so (2 − 1)/2 = 1/2.'],
['molecular orbitals','Counting every electron, including the 1s electrons, how many electrons occupy antibonding orbitals in N₂?',{n:4},'(σ1s)² (σ*1s)² (σ2s)² (σ*2s)² (π2p)⁴ (σ2p)²: σ*1s and σ*2s hold 4 electrons. The bond order is (10 − 4)/2 = 3.'],
['bond order,molecular orbitals','Of O₂<sup>2−</sup>, O₂<sup>−</sup>, O₂ and O₂<sup>+</sup>, give the bond order of the one with the shortest bond.',{n:2.5,show:'5/2'},'The bond orders are 1, 3/2, 2 and 5/2: removing an electron from π*2p strengthens the bond, and a higher bond order means a shorter bond, so O₂⁺.']],
g:[
['bond order,molecular orbitals','Bond order of a diatomic',()=>{const[s,b]=[['H₂',1],['H₂<sup>+</sup>',.5],['He₂',0],['Li₂',1],['Be₂',0],['B₂',1],['C₂',2],['N₂',3],['F₂',1],['Ne₂',0],['O₂<sup>+</sup>',2.5],['O₂<sup>−</sup>',1.5],['O₂<sup>2−</sup>',1],['N₂<sup>+</sup>',2.5],['N₂<sup>−</sup>',2.5],['F₂<sup>+</sup>',1.5],['H₂<sup>−</sup>',.5]][R(0,16)];
  return{q:`What is the bond order of ${s} in molecular orbital theory? Give a whole number, a decimal or a fraction.`,a:{n:b,show:MATH.frac(2*b,2)},ex:`Bond order = (bonding electrons − antibonding electrons)/2 = ${MATH.frac(2*b,2)}.${b===0?' It is not expected to exist as a stable molecule.':''}`}}],
['magnetism,molecular orbitals','Unpaired electrons in a diatomic',()=>{const[s,u,why]=[['H₂',0,'σ1s holds both electrons'],['H₂<sup>+</sup>',1,'one electron in σ1s'],['Li₂',0,'σ2s holds both valence electrons'],['B₂',2,'the two π2p orbitals each hold one electron'],['C₂',0,'the two π2p orbitals are full'],['N₂',0,'all its orbitals are full'],['O₂',2,'the two π*2p orbitals each hold one electron'],['F₂',0,'the π*2p orbitals are full'],['O₂<sup>+</sup>',1,'one electron is left in π*2p'],['O₂<sup>−</sup>',1,'π*2p holds three electrons'],['O₂<sup>2−</sup>',0,'π*2p is full'],['N₂<sup>+</sup>',1,'σ2p holds one electron']][R(0,11)];
  return{q:`How many unpaired electrons does ${s} have in molecular orbital theory?`,a:u,ex:`${u}: ${why}. ${u?'It is paramagnetic.':'It is diamagnetic.'}`}}]]});

// ---- Chapter 10: Liquids and solids ----
SECS.push(
{id:'10.1',t:'Intermolecular forces',
q:[
['hydrogen bonding,intermolecular forces','Water boils far higher than H₂S mainly because of the hydrogen bonds between water molecules. At most, how many hydrogen bonds can one water molecule take part in at once, as donor and acceptor together?',{n:4},'It can donate through its two O–H hydrogens and accept at the two lone pairs on oxygen. Boiling separates molecules from each other; it does not break the O–H bonds inside them.','bnd-tpwiaq'],
['ion-dipole forces,polarity','Salt dissolves in water because polar water molecules surround and stabilise the ions. Around a Na<sup>+</sup> ion, which atom of each water molecule points towards the ion? Give its symbol.',{w:['o','oxygen'],show:'O'},'The oxygen end carries the partial negative charge, so it faces the cation; around Cl⁻ the hydrogens face the ion.','bnd-g3zptj'],
['dispersion forces,intermolecular forces','Of F₂, Cl₂, Br₂ and I₂, which has the highest boiling point? '+PL,FK('I2'),'All are nonpolar, so only dispersion forces act, and these grow with the number of electrons. I₂ is a solid at room temperature.'],
['hydrogen bonding','How many of these can form hydrogen bonds between their own molecules: CH₄, NH₃, HF, CH₃OH, CH₃OCH₃, H₂S?',{n:3},'NH₃, HF and CH₃OH have H bonded to N, F or O. In CH₃OCH₃ every H is on carbon; S is not electronegative enough.'],
['dipole-dipole forces,intermolecular forces','Propane (C₃H₈, nonpolar) and acetaldehyde (CH₃CHO, polar) both have molar masses of 44 g/mol. Which boils higher? Name it.',{w:['acetaldehyde','ethanal','ch3cho'],show:'acetaldehyde'},'With similar dispersion forces, the polar molecule adds dipole–dipole attractions (acetaldehyde boils at 20 °C, propane at −42 °C).']],
g:[
['intermolecular forces','Kind of intermolecular attraction',()=>{const[f,k,why]=[['CH4','d','nonpolar'],['CO2','d','nonpolar, as its bond dipoles cancel'],['Cl2','d','nonpolar'],['N2','d','nonpolar'],['C8H18','d','a nonpolar hydrocarbon'],['CCl4','d','nonpolar, as its bond dipoles cancel'],['HCl','p','polar, with no H on N, O or F'],['CH3Cl','p','polar, with no H on N, O or F'],['SO2','p','polar (bent), with no H at all'],['H2S','p','polar, with H on S, which is not electronegative enough for hydrogen bonds'],['CH2O','p','polar, with its H atoms on carbon'],['H2O','h','built with H on O'],['NH3','h','built with H on N'],['HF','h','built with H on F'],['CH3OH','h','built with H on O']][R(0,14)];
  return{q:`All molecules attract each other by dispersion forces. For ${FD(f)}, which is the strongest kind of attraction between its molecules: dispersion forces only, dipole-dipole attractions, or hydrogen bonding?`,a:IMF[k],ex:`${FD(f)} is ${why}, so: ${IMF[k].show}.`}}],
['dispersion forces','Higher boiling point by size',()=>{const G=[[['He','helium'],['Ne','neon'],['Ar','argon'],['Kr','krypton'],['Xe','xenon']],[['F2','fluorine'],['Cl2','chlorine'],['Br2','bromine'],['I2','iodine']],[['CH4','methane'],['C2H6','ethane'],['C3H8','propane'],['C4H10','butane'],['C5H12','pentane'],['C6H14','hexane'],['C8H18','octane']]][R(0,2)];
  let i=R(0,G.length-1),j=R(0,G.length-1);while(i===j)j=R(0,G.length-1);const b=G[Math.max(i,j)],o=R(0,1)?[G[i],G[j]]:[G[j],G[i]];
  return{q:`Which has the higher boiling point, ${o[0][1]} (${FD(o[0][0])}) or ${o[1][1]} (${FD(o[1][0])})? Give its formula or name.`,a:{w:[b[0].toLowerCase(),b[1],'n-'+b[1]],show:b[1]},ex:`Both are nonpolar, so dispersion forces decide, and they grow with the number of electrons and the size of the molecule: ${b[1]}.`}}]]},

{id:'10.2',t:'Properties of liquids',
q:[
['capillary action','Water (surface tension 0.0728 N/m, density 1000 kg/m³, contact angle 0°) rises in a glass tube of radius 0.25 mm. Using <i>h</i> = 2<i>T</i> cos θ/(<i>rρg</i>) with <i>g</i> = 9.81 m/s², how high does it rise, in cm? Give 3 significant figures.',T(2*.0728/(.25e-3*1000*9.81)*100),'h = 2(0.0728)(1)/(0.00025 × 1000 × 9.81) = 0.0594 m = 5.94 cm.'],
['viscosity','Of water, glycerol (three O–H groups per molecule) and hexane, which is the most viscous? Name it.',{w:['glycerol','glycerin','glycerine'],show:'glycerol'},'Its three O–H groups let each molecule hydrogen-bond to many neighbours, so the molecules slide past each other with difficulty.'],
['surface tension','As the temperature of a liquid rises, does its surface tension rise or fall? Answer rises or falls.',{w:['falls','fall','decreases','it falls','lower'],show:'falls'},'Faster molecules overcome the attractions that pull the surface inward more easily.'],
['capillary action','Mercury in a glass tube forms a curved surface. Is the meniscus convex (bulging up) or concave? Answer convex or concave.',{w:['convex'],show:'convex'},'Mercury atoms attract each other more strongly than they attract glass, so the surface bulges up and the level is pulled down in a narrow tube.'],
['capillary action','By what factor does the height of a capillary rise change if the tube\'s radius is halved?',{n:2},'h = 2T cos θ/(rρg) is inversely proportional to r: half the radius, twice the rise.']],
g:[
['capillary action','Height of a capillary rise',()=>{const r=R(5,50)/100,h=2*.0728/(r*1e-3*1000*9.81)*100;return{q:`How high, in cm, does water rise in a clean glass tube of radius ${r.toFixed(2)} mm? Use <i>h</i> = 2<i>T</i> cos θ/(<i>rρg</i>) with <i>T</i> = 0.0728 N/m, θ = 0°, ρ = 1000 kg/m³ and <i>g</i> = 9.81 m/s²; give 3 significant figures.`,a:T(h),
  ex:`h = 2(0.0728)/(${fx(r*1e-3)} × 1000 × 9.81) m = ${fx(h)} cm.`}}]]},

{id:'10.3',t:'Phase transitions',
q:[
['enthalpy of fusion,heating curves','How much heat, in kJ, melts 36.0 g of ice at 0 °C? ΔH<sub>fus</sub> = 6.01 kJ/mol and H₂O is 18.0 g/mol. Give 3 significant figures.',T(36/18*6.01),'36.0/18.0 = 2.00 mol, and 2.00 × 6.01 = 12.0 kJ.'],
['clausius-clapeyron,vapor pressure','Water\'s vapor pressure is 1.00 atm at 100.0 °C, and ΔH<sub>vap</sub> = 40.7 kJ/mol. Use the Clausius-Clapeyron equation, ln(<i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>) = −(ΔH<sub>vap</sub>/<i>R</i>)(1/<i>T</i><sub>2</sub> − 1/<i>T</i><sub>1</sub>), with <i>R</i> = 8.314 J/(mol K), to estimate its vapor pressure at 80.0 °C, in atm. Give 3 significant figures.',T(Math.exp(-40700/8.314*(1/353.15-1/373.15)),3,.01),'ln P₂ = −(40 700/8.314)(1/353.15 − 1/373.15) = −0.743, so P₂ = 0.476 atm.'],
['normal boiling point,vapor pressure','What is the vapor pressure, in atm, of any liquid at its normal boiling point?',{n:1},'The normal boiling point is the temperature at which the vapor pressure equals 1 atm.'],
['heating curves','On a heating curve, what does the temperature do while a solid is melting? Answer rises, falls or stays constant.',{w:['stays constant','constant','stays the same','unchanged','it stays constant','remains constant'],show:'stays constant'},'The heat goes into separating the particles, not into speeding them up, until all of the solid has melted.'],
['heating curves,specific heat','How much heat, in kJ, warms 50.0 g of liquid water from 20.0 °C to 100.0 °C and then boils it all away? Use <i>c</i> = 4.184 J/(g °C), ΔH<sub>vap</sub> = 40.7 kJ/mol and 18.02 g/mol. Give 3 significant figures.',T(50*4.184*80/1000+50/18.02*40.7),'Warming: 50.0 × 4.184 × 80.0 = 16.7 kJ. Boiling: (50.0/18.02) × 40.7 = 112.9 kJ. Total ≈ 130. kJ; most of the heat goes into boiling.']],
g:[
['clausius-clapeyron','Vapor pressure at another temperature',()=>{const[n,H,tb]=[['water',40.7,100.0],['ethanol',38.6,78.4],['benzene',30.8,80.1],['acetone',29.1,56.1],['diethyl ether',26.5,34.6]][R(0,4)],t=Math.round(tb-R(10,40)),P=Math.exp(-H*1000/8.314*(1/(t+273.15)-1/(tb+273.15)));
  return{q:`The normal boiling point of ${n} is ${tb.toFixed(1)} °C and its ΔH<sub>vap</sub> is ${H} kJ/mol. Use the Clausius-Clapeyron equation, with <i>R</i> = 8.314 J/(mol K), to estimate its vapor pressure at ${nm(t)} °C, in atm. Give 3 significant figures.`,a:T(P,3,.01),
  ex:`At the normal boiling point P = 1.00 atm. ln P₂ = −(${H*1000}/8.314)(1/${(t+273.15).toFixed(2)} − 1/${(tb+273.15).toFixed(2)}) = ${nm(Math.log(P).toFixed(3))}, so P₂ = ${fx(P)} atm.`}}],
['enthalpy of fusion,heating curves','Heat to melt or boil a sample',()=>{const[n,M,F,V]=[['water',18.02,6.01,40.7],['ethanol',46.07,4.95,38.6],['benzene',78.11,9.87,30.8]][R(0,2)],k=R(0,1),m=R(10,100),q=m/M*(k?V:F);
  return{q:`How much heat, in kJ, is needed to ${k?'boil':'melt'} ${m} g of ${n} at its ${k?'boiling':'melting'} point? ΔH<sub>${k?'vap':'fus'}</sub> = ${k?V:F} kJ/mol and the molar mass is ${M} g/mol. Give 3 significant figures.`,a:T(q),
  ex:`${m}/${M} = ${fx(m/M)} mol, times ${k?V:F} kJ/mol = ${fx(q)} kJ. The temperature stays constant meanwhile.`}}]]},

{id:'10.4',t:'Phase diagrams',
q:[
['phase diagrams','The triple point of CO₂ is at 5.11 atm and −56.6 °C. Can liquid CO₂ exist at 1 atm? Answer yes or no.',{w:['no'],show:'no'},'Below the triple-point pressure the liquid region does not exist: at 1 atm, solid CO₂ (dry ice) turns straight into gas.'],
['phase diagrams','On the phase diagram of water, does the solid–liquid line have a negative or a positive slope? Answer negative or positive.',{w:['negative','negative slope'],show:'negative'},'Ice is less dense than water, so raising the pressure favours the liquid and lowers the melting point: the line leans to the left.'],
['phase diagrams,critical point','The critical temperature of CO₂ is 31 °C. Can CO₂ gas at 40 °C be liquefied by pressure alone? Answer yes or no.',{w:['no'],show:'no'},'Above the critical temperature no pressure produces a separate liquid phase; the gas becomes a supercritical fluid.'],
['phase diagrams','How many phases are in equilibrium at a triple point?',{n:3},'Solid, liquid and gas all coexist there.'],
['phase diagrams,critical point','What is the state of a substance above both its critical temperature and critical pressure called? Two words.',{w:['supercritical fluid','a supercritical fluid','supercritical'],show:'supercritical fluid'},'A supercritical fluid, with properties between those of a gas and a liquid.'],
['phase diagrams','Dry ice at 1 atm turns directly from solid to gas. What is this change called? One word.',{w:['sublimation','subliming','sublimes'],show:'sublimation'},'Sublimation: at pressures below the triple point, heating crosses the solid–gas line.']]},

{id:'10.5',t:'The solid state of matter',
q:[
['types of solids','What type of crystalline solid is diamond: ionic, metallic, covalent network or molecular?',SOL.n,'Every carbon is covalently bonded to four others in one giant network, which makes diamond very hard and very high-melting.'],
['types of solids','What type of crystalline solid is ice: ionic, metallic, covalent network or molecular?',SOL.o,'Ice is made of separate H₂O molecules held by hydrogen bonds.'],
['types of solids','How many of these are molecular solids: CO₂ (dry ice), SiO₂ (quartz), NaCl, I₂, Cu and C₁₂H₂₂O₁₁ (sugar)?',{n:3},'Dry ice, iodine and sugar. Quartz is a covalent network, NaCl is ionic and copper is metallic.'],
['types of solids','Which type of crystalline solid conducts electricity well as a solid? One word.',SOL.m,'Metallic solids have electrons free to move through the lattice. Ionic solids conduct only when melted or dissolved.'],
['types of solids','Of NaCl, SiO₂ and CO₂, which has the lowest melting point? '+PL,FK('CO2'),'CO₂ is a molecular solid held by weak dispersion forces; NaCl (ionic) and SiO₂ (covalent network) need strong bonds broken.']],
g:[
['types of solids','Classify a solid',()=>{const[s,k]=[['NaCl','i'],['KBr','i'],['MgO','i'],['CaF₂','i'],['iron, Fe','m'],['copper, Cu','m'],['aluminium, Al','m'],['tungsten, W','m'],['quartz, SiO₂','n'],['silicon carbide, SiC','n'],['graphite, C','n'],['boron nitride, BN','n'],['iodine, I₂','o'],['sucrose, C₁₂H₂₂O₁₁','o'],['solid CO₂','o'],['sulfur, S₈','o'],['white phosphorus, P₄','o']][R(0,16)],why={i:'it is made of cations and anions held by ionic bonds',m:'it is a metal, with atoms held by metallic bonding',n:'its atoms are joined by covalent bonds throughout the whole crystal',o:'it is made of separate molecules held by intermolecular forces'};
  return{q:`What type of crystalline solid is ${s}: ionic, metallic, covalent network or molecular?`,a:SOL[k],ex:`${SOL[k].show[0].toUpperCase()+SOL[k].show.slice(1)}: ${why[k]}.`}}]]},

{id:'10.6',t:'Lattice structures in crystalline solids',
q:[
['unit cells','How many atoms belong to one face-centred cubic unit cell?',{n:4},'8 corners × 1/8 + 6 faces × 1/2 = 1 + 3 = 4.'],
['unit cells,coordination number','What is the coordination number of an atom in a body-centred cubic structure?',{n:8},'The atom at the centre touches the 8 atoms at the corners.'],
['unit cells','In a face-centred cubic metal, the edge length <i>a</i> is how many times the atomic radius <i>r</i>? Give the exact factor, like 2sqrt(3).',{n:2*Math.SQRT2,show:'2√2'},'Atoms touch along a face diagonal: a√2 = 4r, so a = 2√2 r ≈ 2.83r.'],
['unit cells,ionic crystals','How many Na<sup>+</sup> ions are in one unit cell of the sodium chloride (rock salt) structure?',{n:4},'The Cl⁻ ions form a face-centred cubic lattice (4 per cell), and the Na⁺ ions fill the octahedral holes: 12 edges × 1/4 + 1 centre = 4.'],
['x-ray diffraction','X-rays of wavelength 0.154 nm give a first-order reflection at θ = 22.5°. Using <i>n</i>λ = 2<i>d</i> sin θ, find the spacing <i>d</i> between the planes, in nm. Give 3 significant figures.',T(.154/(2*Math.sin(22.5*Math.PI/180))),'d = λ/(2 sin θ) = 0.154/(2 × 0.383) = 0.201 nm.']],
g:[
['unit cells,density of solids','Density of a cubic metal',()=>{const[n,s,a,M]=MET[R(0,MET.length-1)],Z={sc:1,bcc:2,fcc:4}[s],d=Z*M/(NA*(a*1e-10)**3);
  return{q:`${n} crystallises in a ${SN[s]} structure with an edge length of ${a} pm, and its molar mass is ${M} g/mol. What is its density, in g/cm³? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol and give 3 significant figures.`,a:T(d),
  ex:`A ${SN[s]} cell holds ${Z} atom${Z>1?'s':''}, of mass ${Z} × ${M}/(6.022 × 10²³) g. The cell's volume is (${a} × 10⁻¹⁰ cm)³ = ${fx((a*1e-10)**3)} cm³. Density = ${fx(d)} g/cm³.`}}],
['unit cells','Atomic radius from edge length',()=>{const[n,s,a]=MET[R(0,MET.length-1)],r=s==='sc'?a/2:s==='bcc'?a*Math.sqrt(3)/4:a*Math.SQRT2/4;
  return{q:`${n} has a ${SN[s]} structure with an edge length of ${a} pm. Assuming the atoms touch, what is the atomic radius, in pm? Give 3 significant figures.`,a:T(r),
  ex:s==='sc'?`In a simple cubic cell the atoms touch along an edge: a = 2r, so r = ${fx(r)} pm.`:s==='bcc'?`In a body-centred cell the atoms touch along the body diagonal: a√3 = 4r, so r = ${fx(r)} pm.`:`In a face-centred cell the atoms touch along a face diagonal: a√2 = 4r, so r = ${fx(r)} pm.`}}]]});

// ---- The final exam: new problems on every chapter ----
const FIN={q:[
['ion configurations,ionic bonding','Which 2+ ion of a period 4 element has the electron configuration [Ar] 3d<sup>6</sup>? Give the element\'s symbol.',{w:['fe','iron'],show:'Fe'},'The neutral atom had two more electrons, in 4s: [Ar] 4s² 3d⁶, which is iron.'],
['ionic formulas','Aluminium and sulfur form an ionic compound. How many ions are in one formula unit?',{n:5},'Al³⁺ and S²⁻ give Al₂S₃: 2 + 3 = 5 ions.'],
['bond polarity,electronegativity','Using electronegativities C 2.5, N 3.0, O 3.5 and F 4.0, what is the electronegativity difference of the most polar of the bonds C–O, N–F and C–F?',{n:1.5,tol:.01},'C–O is 1.0, N–F is 1.0 and C–F is 1.5.'],
['lewis structures','How many lone pairs are there in total in the Lewis structure of HCN?',{n:1},'10 valence electrons: H–C≡N uses 8, and the last pair sits on nitrogen.'],
['octet exceptions,lewis structures','In the Lewis structure of XeF₂, how many electrons surround the xenon atom?',{n:10},'Two bonds and three lone pairs on Xe: 4 + 6 = 10, an expanded octet.'],
['formal charge','Draw SO₄<sup>2−</sup> with only single bonds, giving every atom an octet. What is the formal charge on sulfur? Give a signed number.',{n:2,show:'+2'},'Sulfur has four bonds and no lone pairs: 6 − 0 − 4 = +2 (and each O is −1).'],
['formal charge,resonance','In either resonance structure of ozone, O=O–O, what is the formal charge on the central oxygen? Give a signed number.',{n:1,show:'+1'},'The central O has one lone pair and three bonds: 6 − 2 − 3 = +1.'],
['bond energies,enthalpy estimates','For H₂ + F₂ → 2HF, ΔH = −546 kJ. The bond energies of H–H and F–F are 436 and 158 kJ/mol. Estimate the H–F bond energy, in kJ/mol.',{n:570,tol:1},'−546 = (436 + 158) − 2x, so 2x = 1140 and x = 570 kJ/mol.'],
['born-haber cycle,lattice energy','Find ΔH<sub>f</sub> of KCl(s), in kJ/mol, from: sublimation of K 89, ionisation of K 419, half the bond energy of Cl₂ 122, electron affinity of Cl −349 and lattice energy of KCl 717, all in kJ/mol.',{n:-436},'ΔH<sub>f</sub> = 89 + 419 + 122 − 349 − 717 = −436 kJ/mol: forming the lattice releases its lattice energy.'],
['molecular shape,vsepr','ClF₃ has three bonding pairs and two lone pairs around chlorine. What shape do its atoms make? (two words or a letter shape)',SHP['T-shaped'],'Five electron groups are trigonal bipyramidal; the two lone pairs take equatorial positions, and the three F atoms form a T.'],
['polarity,molecular shape','Is SF₄ polar or nonpolar? Answer polar or nonpolar.',{w:['polar'],show:'polar'},'Its seesaw shape has no symmetry to cancel the bond dipoles; compare SF₆, whose octahedral shape cancels them.'],
['molecular shape','What is the ideal F–B–F bond angle in BF₃, in degrees?',{n:120},'Three electron groups in a plane point 120° apart.'],
['sigma and pi bonds','Acrylonitrile is CH₂=CH–C≡N. How many σ bonds and how many π bonds does it have? Give two numbers separated by a comma: σ, then π.',{l:[6,3]},'σ: three C–H, C=C, C–C and C≡N each give one, 6. π: one in C=C and two in C≡N, 3.'],
['hybridization,multiple bonds','In acrylonitrile, CH₂=CH–C≡N, what is the hybridisation of the carbon bonded to nitrogen? Type it like sp2.',HYB.sp,'It has two electron groups, a single bond and a triple bond, so it is sp.'],
['hybridization','What is the hybridisation of the central iodine in the triiodide ion, I₃<sup>−</sup>? Type it like sp3.',HYB.sp3d,'The central I has two bonds and three lone pairs, five groups: sp³d (and the ion is linear).'],
['bond order,molecular orbitals','What is the bond order of the acetylide ion, C₂<sup>2−</sup>?',{n:3},'It has 10 valence electrons, like N₂: (8 − 2)/2 = 3.'],
['magnetism,molecular orbitals','Which of B₂, C₂, N₂ and F₂ is paramagnetic? '+PL,FK('B2'),'B₂ has 6 valence electrons, and the last two go one each into the two π2p orbitals.'],
['hydrogen bonding,intermolecular forces','Dimethyl ether (CH₃OCH₃), ethanol (CH₃CH₂OH) and propane (CH₃CH₂CH₃) have similar molar masses. Which has the highest boiling point? Name it.',{w:['ethanol','ch3ch2oh','c2h5oh','ethyl alcohol'],show:'ethanol'},'Only ethanol has an O–H group, so only it forms hydrogen bonds between its molecules.'],
['dispersion forces','Pentane and neopentane are both C₅H₁₂. Pentane is a chain; neopentane is nearly spherical. Which boils higher?',{w:['pentane','n-pentane','normal pentane'],show:'pentane'},'The long chain has more surface for contact between molecules, so its dispersion forces are larger (36 °C against 9.5 °C).'],
['clausius-clapeyron','A liquid has a vapor pressure of 100. torr at 20.0 °C and 400. torr at 50.0 °C. Estimate its ΔH<sub>vap</sub>, in kJ/mol, with the Clausius-Clapeyron equation and <i>R</i> = 8.314 J/(mol K). Give 3 significant figures.',T(8.314*Math.log(4)/(1/293.15-1/323.15)/1000,3,.01),'ln 4 = (ΔH/8.314)(1/293.15 − 1/323.15), so ΔH = 8.314 × 1.386/3.167 × 10⁻⁴ = 36.4 kJ/mol.'],
['heating curves,specific heat','How much heat, in kJ, turns 10.0 g of ice at −10.0 °C into liquid water at 0 °C? Use <i>c</i>(ice) = 2.09 J/(g °C), ΔH<sub>fus</sub> = 6.01 kJ/mol and 18.02 g/mol. Give 3 significant figures.',T((10*2.09*10+10/18.02*6010)/1000),'Warming the ice: 10.0 × 2.09 × 10.0 = 209 J. Melting it: (10.0/18.02) × 6010 = 3335 J. Total 3.54 kJ.'],
['phase diagrams','Water\'s triple point is at 0.01 °C and 0.00604 atm. What happens to ice warmed at a constant pressure of 0.00100 atm: does it melt or sublime? Answer melt or sublime.',{w:['sublime','sublimes','it sublimes','sublimation'],show:'sublime'},'Below the triple-point pressure there is no liquid region, so heating crosses straight from solid to gas.'],
['types of solids','A solid melts at 1713 °C, is very hard, and does not conduct electricity either as a solid or when melted. What type of solid is it: ionic, metallic, covalent network or molecular?',SOL.n,'A very high melting point with no conduction even as a liquid fits a covalent network (this is quartz). An ionic solid would conduct when melted.'],
['unit cells,density of solids','Copper is face-centred cubic, with density 8.92 g/cm³ and molar mass 63.55 g/mol. What is the edge length of its unit cell, in pm? Use <i>N</i><sub>A</sub> = 6.022 × 10<sup>23</sup>/mol; give 3 significant figures.',T(Math.cbrt(4*63.55/(NA*8.92))*1e10),'a³ = 4 × 63.55/(6.022 × 10²³ × 8.92) = 4.73 × 10⁻²³ cm³, so a = 3.62 × 10⁻⁸ cm = 362 pm.'],
['unit cells,coordination number','What is the coordination number of an atom in a simple cubic structure?',{n:6},'Each atom touches one neighbour along each of the six directions ±x, ±y and ±z.'],
['x-ray diffraction','A crystal has planes 0.282 nm apart and gives a first-order X-ray reflection at θ = 15.8°. What is the X-ray wavelength, in nm? Give 3 significant figures.',T(2*.282*Math.sin(15.8*Math.PI/180)),'λ = 2d sin θ = 2 × 0.282 × sin 15.8° = 0.154 nm.'],
['capillary action','In a glass tube of what radius, in mm, would water rise 10.0 cm? Use <i>h</i> = 2<i>T</i> cos θ/(<i>rρg</i>) with <i>T</i> = 0.0728 N/m, θ = 0°, ρ = 1000 kg/m³ and <i>g</i> = 9.81 m/s²; give 3 significant figures.',T(2*.0728/(1000*9.81*.1)*1000),'r = 2T/(ρgh) = 0.1456/(1000 × 9.81 × 0.100) = 1.48 × 10⁻⁴ m = 0.148 mm.'],
['lattice energy','Which of KCl, CaO, NaF and MgO has the largest lattice energy? '+PL,FK('MgO'),'CaO and MgO have 2+ and 2− ions, and Mg²⁺ is the smaller cation.'],
['viscosity,intermolecular forces','Which is more viscous at room temperature, octane (C₈H₁₈) or ethanol (C₂H₅OH)? Name it.',{w:['ethanol','c2h5oh','ethyl alcohol'],show:'ethanol'},'Ethanol is more viscous (about 1.1 mPa s against 0.5) because hydrogen bonds hold its molecules together, even though octane molecules are larger.']]};

course('bnd',{fresh:1,chs:{7:'Chemical bonding and molecular geometry',8:'Advanced theories of covalent bonding',10:'Liquids and solids'},secs:SECS,fin:FIN});}
