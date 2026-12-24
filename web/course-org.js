// Organic chemistry, by the chapters and sections of Klein, Organic Chemistry as a Second Language: First Semester Topics (4th ed.), chapters 1 to 11.
// Where Klein has several short sections on one skill, one quiz covers them and its title names the range.
// Every answer is typed: a count, a number or a short word (sn2, markovnikov, r, axial). The final's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pk=a=>a[R(0,a.length-1)],M=x=>String(x).replace(/-/g,'−');
// Words a learner may type for a name: with hyphens, with spaces, run together.
const NM=(...a)=>({w:[...new Set(a.flatMap(x=>[x,x.replace(/-/g,' '),x.replace(/[-, ]/g,'')]))],show:a[0]});
// ---- Chapter 1: Bond-line drawings ----
SECS.push(
{id:'1.1',t:'Reading and drawing bond-line drawings (1.1–1.4)',
q:[
['bond-line drawings','A bond-line drawing shows a plain hexagon and nothing else. How many hydrogen atoms does the molecule have?',{n:12},'Each corner is a CH₂: six carbons, each with two lines, so 4 − 2 = 2 hydrogens on each. It is cyclohexane, C₆H₁₂.'],
['bond-line drawings,molecular formulas','A bond-line drawing shows a zigzag of three segments with one more segment branching off the second corner. How many hydrogen atoms does the molecule have?',{n:12},'The carbons are the four ends and corners of the zigzag plus the end of the branch: five carbons. It is 2-methylbutane, C₅H₁₂.'],
['bond-line drawings','In a bond-line drawing, which hydrogens must still be drawn: those on carbon, or those on heteroatoms such as O and N? Type carbon or heteroatoms.',{w:['heteroatoms','heteroatom','those on heteroatoms']},'Hydrogens on carbon are implied by the four-bond rule. An OH or NH₂ is always written out.'],
['bond-line drawings,molecular shape','In a bond-line drawing, are the two bonds on either side of a triple bond drawn bent at the carbon, or in a straight line? Type bent or straight.',{w:['straight','straight line','in a straight line','linear']},'An sp carbon is linear (180°), so the line through a C≡C carries straight on. Drawing it bent is one of the mistakes Klein warns about.'],
['bond-line drawings,molecular formulas','A bond-line drawing shows a hexagon with one double bond inside it and nothing else. How many hydrogen atoms does the molecule have?',{n:10},'The two carbons of the double bond have three bonds to carbon, so one H each. The other four have two H each: 2 + 8 = 10. Cyclohexene is C₆H₁₀.']],
g:[
['implied hydrogens,bond-line drawings','Hydrogens on a drawn carbon',()=>{const c=pk([[1,0,0],[2,0,0],[3,0,0],[4,0,0],[0,1,0],[1,1,0],[2,1,0],[0,0,1],[1,0,1],[0,2,0]]),[s,d,t]=c,b=s+2*d+3*t;
  const parts=[s&&`${s} single bond${s>1?'s':''}`,d&&`${d} double bond${d>1?'s':''}`,t&&'1 triple bond'].filter(Boolean).join(' and ');
  return{q:`In a bond-line drawing, a neutral carbon has ${parts} drawn to it (to other carbons). How many hydrogens does it carry?`,a:4-b,ex:`A neutral carbon makes four bonds. The drawn lines account for ${b}, so it carries 4 − ${b} = ${4-b} hydrogen${4-b===1?'':'s'}.`}}],
['molecular formulas,bond-line drawings','Hydrogens of an unbranched zigzag',()=>{const k=R(2,9),n=k+1;
  return{q:`A bond-line drawing is an unbranched zigzag of ${k} segments, all single bonds, with nothing else drawn. How many hydrogen atoms does the molecule have?`,a:2*n+2,ex:`${k} segments join ${n} carbons. The two ends are CH₃ and the ${n-2} inside carbons are CH₂: 6 + ${2*(n-2)} = ${2*n+2}. It is C<sub>${n}</sub>H<sub>${2*n+2}</sub>.`}}]]},

{id:'1.5',t:'Identifying formal charges',
q:[
['formal charge','What is the formal charge on nitrogen in the ammonium ion, NH₄⁺? Give a signed number such as −1, 0 or +1.',{n:1,show:'+1'},'Nitrogen brings 5 valence electrons and here owns 4 (one from each bond, no lone pair): 5 − 4 = +1.'],
['formal charge','In nitromethane, CH₃NO₂, nitrogen has a single bond to carbon, a double bond to one oxygen and a single bond to the other oxygen, and no lone pair. What is its formal charge?',{n:1,show:'+1'},'Four bonds and no lone pair: nitrogen owns 4 electrons against its 5, so +1. The singly bonded oxygen carries −1, and the molecule is neutral overall.'],
['formal charge','In ozone, O₃, drawn as O=O⁺–O⁻, the central oxygen has one double bond, one single bond and one lone pair. What is its formal charge?',{n:1,show:'+1'},'It owns 2 (lone pair) + 3 (one per bond) = 5 electrons against oxygen\'s 6: +1.'],
['formal charge,lone pairs','In the hydroxide ion, oxygen has one bond and three lone pairs. What is its formal charge?',{n:-1,show:'−1'},'It owns 6 + 1 = 7 electrons against 6: −1.']],
g:[
['formal charge','Formal charge from bonds and lone pairs',()=>{const c=pk([['C',3,0],['C',3,1],['C',4,0],['N',4,0],['N',3,1],['N',2,2],['O',3,1],['O',2,2],['O',1,3],['B',3,0],['B',4,0]]),[el,b,lp]=c,V={C:4,N:5,O:6,B:3}[el],f=V-2*lp-b;
  return{q:`A ${{C:'carbon',N:'nitrogen',O:'oxygen',B:'boron'}[el]} atom in a structure has ${b} bonds and ${lp} lone pair${lp===1?'':'s'}. What is its formal charge? Give a signed number such as −1, 0 or +1.`,a:{n:f,show:f>0?'+'+f:M(f)},
  ex:`Valence electrons ${V}; it owns ${2*lp} (lone pairs) + ${b} (one per bond) = ${2*lp+b}. ${V} − ${2*lp+b} = ${M(f)}.`}}],
['formal charge,ions','Sum of formal charges',()=>{const c=pk([['the carbonate ion, CO₃²⁻',-2],['the nitrate ion, NO₃⁻',-1],['the acetate ion, CH₃COO⁻',-1],['nitromethane, CH₃NO₂',0],['the hydronium ion, H₃O⁺',1],['the sulfate ion, SO₄²⁻',-2],['the ammonium ion, NH₄⁺',1]]);
  return{q:`What do the formal charges on all the atoms of ${c[0]} add up to? Give a signed number.`,a:{n:c[1],show:c[1]>0?'+'+c[1]:M(c[1])},ex:`The formal charges always add up to the overall charge of the species, here ${M(c[1])}.`}}]]},

{id:'1.6',t:'Finding lone pairs that are not drawn',
q:[
['lone pairs','How many lone pairs does the oxygen of acetone, (CH₃)₂C=O, have?',{n:2},'A neutral oxygen with two bonds (here one double bond) has two lone pairs.'],
['lone pairs','How many lone pairs are there in total on the two oxygens of acetic acid, CH₃COOH?',{n:4},'Both oxygens are neutral with two bonds each (C=O, and C–O–H), so two lone pairs each.'],
['lone pairs,formal charge','How many lone pairs are there in total on the two oxygens of the acetate ion, CH₃COO⁻, drawn with one C=O and one C–O⁻?',{n:5},'The neutral C=O oxygen has two; the O⁻ with one bond has three.'],
['lone pairs','How many lone pairs does the nitrogen of acetonitrile, CH₃C≡N, have?',{n:1},'A neutral nitrogen with three bonds (a triple bond) has one lone pair.']],
g:[
['lone pairs,formal charge','Lone pairs from charge and bonds',()=>{const c=pk([['O',-1,1],['O',0,2],['O',1,3],['N',-1,2],['N',0,3],['N',1,4],['C',-1,3],['C',1,3],['Cl',0,1],['Br',0,1]]),[el,ch,b]=c,V={O:6,N:5,C:4,Cl:7,Br:7}[el],lp=(V-ch-b)/2;
  const name={O:'oxygen',N:'nitrogen',C:'carbon',Cl:'chlorine',Br:'bromine'}[el],cs=ch>0?'a positive charge':ch<0?'a negative charge':'no charge';
  return{q:`In a bond-line drawing, a${/^[aeiou]/.test(name)?'n':''} ${name} atom has ${b} bond${b===1?'':'s'} and ${cs}. How many lone pairs does it have that are not drawn?`,a:lp,ex:`It must own ${V} − (${M(ch)}) = ${V-ch} electrons. Its bonds give it ${b}, so ${V-ch-b} are in lone pairs: ${lp} pair${lp===1?'':'s'}.`}}]]});

// ---- Chapter 2: Resonance ----
SECS.push(
{id:'2.1',t:'What resonance is, and curved arrows (2.1–2.2)',
q:[
['resonance','How many equivalent resonance structures does the acetate ion, CH₃COO⁻, have?',{n:2},'The double bond and the negative charge can be on either oxygen.'],
['resonance,bond order','In the resonance hybrid of acetate, what is the bond order of each C–O bond? Give a number.',{n:1.5},'One double and one single bond shared equally between two positions: (2 + 1)/2 = 1.5.'],
['curved arrows','How many electrons does a double-barbed curved arrow show moving?',{n:2},'The full arrowhead means an electron pair. A single-barbed (fishhook) arrow moves one electron.'],
['resonance','Resonance structures of one species differ in where the electrons are, or where the atoms are? Type electrons or atoms.',{w:['electrons','the electrons','electron']},'The atoms stay put; only π electrons and lone pairs are drawn in new places. Moving an atom gives a different compound.'],
['delocalization,resonance','How many π electrons are delocalised around the ring of benzene?',{n:6},'Three π bonds of two electrons each, spread evenly over all six carbons, which is why all six C–C bonds are the same length and the ring is so stable.','org-a4pdeg']],
g:[
['bond order,resonance','Bond order in a resonance hybrid',()=>{const c=pk([['the carbonate ion, CO₃²⁻','C–O',3,4/3,'4/3'],['the nitrate ion, NO₃⁻','N–O',3,4/3,'4/3'],['the acetate ion, CH₃COO⁻','C–O',2,1.5,'1.5'],['benzene','C–C',2,1.5,'1.5'],['the nitrite ion, NO₂⁻','N–O',2,1.5,'1.5']]);
  return{q:`In ${c[0]}, what is the bond order of each ${c[1]} bond in the resonance hybrid? Give a number or a fraction.`,a:{n:c[3],show:c[4]},ex:`There are ${c[2]} equivalent resonance structures; the π bond is shared among ${c[2]} positions, so each bond is 1 + 1/${c[2]} = ${c[4]}.`}}]]},

{id:'2.3',t:'The two commandments, and drawing good arrows (2.3–2.4)',
q:[
['resonance rules','Klein\'s first commandment for resonance arrows: never break which kind of bond? Type single, double or triple.',{w:['single','a single bond','single bond','single bonds']},'Breaking a single (σ) bond would separate atoms, which resonance never does.'],
['resonance rules,octet rule','The second commandment: never give a second-row element (C, N, O, F) more than how many valence electrons?',{n:8},'Second-row atoms have only the 2s and 2p orbitals: room for eight electrons.'],
['resonance rules,octet rule','An arrow pushes a lone pair from O⁻ onto a neighbouring carbon that already has four bonds, and no other arrow is drawn. How many electrons would that carbon then have around it?',{n:10},'It would have five bonds, ten electrons: the second commandment is broken. A second arrow must move a π bond away from that carbon.'],
['curved arrows','The tail of a curved arrow must start on electrons: a lone pair or a bond. In resonance, which bond is it? Type sigma or pi.',{w:['pi','pi bond','a pi bond']},'Resonance arrows start only at lone pairs or π bonds, since σ bonds are never broken.'],
['octet rule,formal charge','A carbon with three bonds, no lone pair and a positive charge has how many electrons around it (in its bonds)?',{n:6},'Three bonds, six electrons: an open octet, which is why a lone pair or π bond next to it can be pushed toward it.']],
g:[]},

{id:'2.5',t:'Formal charges in resonance structures',
q:[
['formal charge,resonance','The allyl cation is CH₂=CH–C⁺H₂. Number its carbons 1 to 3 from the CH₂= end. After pushing the π bond toward the cation, which carbon carries the positive charge? Type its number.',{n:1},'The π bond moves to C2–C3, so C3 gains an octet and C1 loses its share of the π bond: C1 is now the cation.'],
['formal charge,resonance','In the enolate ion, ⁻O–C(CH₃)=CH₂ ↔ O=C(CH₃)–C⁻H₂: what is the formal charge on oxygen in the second structure?',{n:0,show:'0'},'Oxygen has a double bond and two lone pairs there: neutral. The negative charge has moved to carbon.'],
['formal charge,resonance','Resonance structures of one ion keep the same overall charge. What is the overall charge of each resonance structure of the carbonate ion? Give a signed number.',{n:-2,show:'−2'},'Arrows move electrons, not add them, so every structure has the same net charge as the ion.'],
['formal charge,resonance','In nitromethane, the two resonance structures swap which oxygen has the double bond. What is the formal charge on nitrogen in each of them? Give a signed number.',{n:1,show:'+1'},'In both, nitrogen has four bonds and no lone pair: +1.'],
['formal charge,resonance','A lone pair on an oxygen with a negative charge is pushed into a C=C bond next to it, and that C=C π bond moves onto the far carbon. What is the formal charge on that far carbon now? Give a signed number.',{n:-1,show:'−1'},'It gained the π electrons as a lone pair: three bonds plus a lone pair is a carbanion, −1. The oxygen becomes neutral.']],
g:[]},

{id:'2.6',t:'Drawing resonance structures: step by step and by patterns (2.6–2.7)',
q:[
['resonance patterns,curved arrows','Pattern: a lone pair next to a π bond (allylic lone pair). How many curved arrows does the new resonance structure need?',{n:2},'One from the lone pair to make a π bond, and one from the π bond onto the far atom.'],
['resonance patterns,curved arrows','Pattern: a lone pair next to a positive charge. How many curved arrows?',{n:1},'The lone pair forms a π bond to the cation; one arrow.'],
['resonance patterns,curved arrows','Pattern: a π bond next to a positive charge (an allylic cation). How many curved arrows?',{n:1},'The π bond swings over to the cation; one arrow.'],
['resonance patterns,curved arrows','Pattern: π bonds all the way around a ring, as in benzene. How many curved arrows turn one Kekulé structure into the other?',{n:3},'Each of the three π bonds moves over by one position.'],
['resonance patterns,delocalization','The pentadienyl cation is CH₂=CH–CH=CH–C⁺H₂. On how many different carbons can the positive charge sit, over all its resonance structures?',{n:3},'Each push of a π bond toward the cation moves the charge two carbons along: C5, C3 and C1.'],
['resonance patterns,delocalization','In the benzyl cation, C₆H₅CH₂⁺, on how many different ring carbons can the positive charge be placed by resonance?',{n:3},'The two ortho carbons and the para carbon. With the CH₂ carbon itself the charge is spread over four carbons.']],
g:[]},

{id:'2.8',t:'Assessing the relative importance of resonance structures',
q:[
['major resonance contributor','For the enolate ion, the more important resonance structure has the negative charge on which element? Type its name or symbol.',{w:['oxygen','o']},'A negative charge is most stable on the more electronegative atom.'],
['major resonance contributor','For acetone, compare the neutral structure with C=O and the charge-separated one with C⁺–O⁻. Which contributes more? Type neutral or charged.',{w:['neutral','the neutral one','neutral structure']},'The neutral structure has every atom with an octet and no separated charges.'],
['major resonance contributor,octet rule','For [CH₂NH₂]⁺, the two structures are H₂C=N⁺H₂ and H₂C⁺–NH₂. In the major contributor, which atom carries the positive charge? Type its name or symbol.',{w:['nitrogen','n']},'With the C=N bond every atom has an octet. Full octets beat putting the positive charge on the less electronegative atom.'],
['resonance','How many equivalent resonance structures does the nitrate ion, NO₃⁻, have?',{n:3},'The N=O double bond can be to any of the three oxygens.'],
['major resonance contributor','For the amide CH₃CONH₂, compare the neutral structure with the structure ⁻O–C(CH₃)=N⁺H₂. Which is the major contributor? Type neutral or charged.',{w:['neutral','the neutral one','neutral structure']},'Both have full octets, but the neutral one has no separated charges. The charged one still matters: it makes the C–N bond partly double.']],
g:[]});

// ---- Chapter 3: Acid-base reactions ----
const HYD=[['CH4',50,'methane'],['NH3',38,'ammonia'],['H2O',15.7,'water'],['HF',3.2,'hydrogen fluoride'],['H2S',7,'hydrogen sulfide'],['HCl',-7,'hydrogen chloride'],['HBr',-9,'hydrogen bromide'],['HI',-10,'hydrogen iodide']];
// pairs in one row (CH4 NH3 H2O HF) or one column (H2O H2S; HF HCl HBr HI), where factor 1 alone decides
const HYDP=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3],[2,4],[3,5],[3,6],[3,7],[5,6],[5,7],[6,7]];
const sub=s=>s.replace(/(\d)/g,'<sub>$1</sub>');
SECS.push(
{id:'3.1',t:'Factor 1: what atom is the charge on?',
q:[
['acidity trends','Of HF, H₂O, NH₃ and CH₄, which is the strongest acid? Type its formula.',{w:['hf']},'Across a row, electronegativity wins: F⁻ holds a negative charge best.'],
['acidity trends','Of HF, HCl, HBr and HI, which is the strongest acid? Type its formula.',{w:['hi']},'Down a column, size wins: the charge on large I⁻ is spread over the most volume.'],
['acidity trends','Which is the stronger acid, CH₃OH or CH₃SH? Type its formula.',{w:['ch3sh']},'Sulfur is below oxygen, so CH₃S⁻ is the more stable base. Size beats electronegativity down a column.'],
['acidity trends,conjugate bases','Going down a column of the periodic table, does the acidity of H–A increase or decrease? Type increases or decreases.',{w:['increases','increase']},'The larger atom spreads the negative charge of A⁻ over more volume.']],
g:[
['acidity trends','The stronger of two acids',()=>{let [a,b]=pk(HYDP).map(i=>HYD[i]);if(R(0,1))[a,b]=[b,a];const w=a[1]<b[1]?a:b,col=HYDP.findIndex(x=>x.includes(HYD.indexOf(a))&&x.includes(HYD.indexOf(b)))>=6;
  return{q:`Which is the stronger acid, ${sub(a[0])} or ${sub(b[0])}? Type its formula.`,a:{w:[w[0].toLowerCase(),w[2]],show:sub(w[0])},ex:`Compare the conjugate bases. ${col?'In one column, size wins: the larger atom spreads the negative charge best.':'In one row, electronegativity wins: the more electronegative atom holds the negative charge best.'} So ${sub(w[0])} is stronger (pKa ${M(w[1])} against ${M((w===a?b:a)[1])}).`}}]]},

{id:'3.2',t:'Factor 2: resonance',
q:[
['acidity and resonance','Which is the stronger acid, ethanol (CH₃CH₂OH) or acetic acid (CH₃COOH)? Type its name or formula.',{w:['acetic acid','ch3cooh','ethanoic acid']},'In acetate the negative charge is spread over two oxygens by resonance; in ethoxide it sits on one.'],
['acidity and resonance','In the acetate ion, the negative charge is spread over how many oxygen atoms?',{n:2},'Two equivalent resonance structures put it on each oxygen in turn.'],
['acidity and resonance,delocalization','In the phenoxide ion, C₆H₅O⁻, on how many ring carbons can the negative charge be placed by resonance?',{n:3},'The two ortho carbons and the para carbon, besides the oxygen itself.'],
['acidity and resonance,conjugate bases','Removing a proton from the CH₃ of acetone gives an anion stabilised by resonance onto oxygen. What is this kind of anion called? Type one word.',{w:['enolate','an enolate','enolate ion']},'An enolate: its resonance structure has the charge on oxygen next to a C=C.'],
['acidity and resonance,pka','Phenol has pKa 10 and cyclohexanol pKa 16. How many times larger is the Ka of phenol?',{n:1e6,show:'10<sup>6</sup>'},'Each pKa unit is a factor of ten: 10<sup>16 − 10</sup> = 10<sup>6</sup>.']],
g:[]},

{id:'3.3',t:'Factor 3: induction',
q:[
['induction','Which is the stronger acid, CH₃COOH or CF₃COOH? Type its formula.',{w:['cf3cooh']},'Three fluorines pull electron density away from the carboxylate and stabilise its charge.'],
['induction','Electron-withdrawing groups near the acidic site make an acid stronger or weaker? Type stronger or weaker.',{w:['stronger']},'They stabilise the conjugate base.'],
['induction','Which is the stronger acid, 2-chlorobutanoic acid or 4-chlorobutanoic acid? Type 2 or 4.',{n:2},'Induction falls off quickly with distance: the chlorine on C2 is next to the carboxyl group.'],
['induction','Which is the stronger acid, ClCH₂COOH or Cl₃CCOOH? Type its formula.',{w:['cl3ccooh','ccl3cooh']},'More withdrawing groups add up.']],
g:[
['induction,pka','How much stronger, from pKa values',()=>{const T=[['acetic acid',4.76],['chloroacetic acid',2.87],['dichloroacetic acid',1.35],['trichloroacetic acid',0.66]];let i=R(0,3),j=R(0,3);while(j===i)j=R(0,3);if(T[i][1]<T[j][1])[i,j]=[j,i];
  const d=+(T[i][1]-T[j][1]).toFixed(2),r=10**d;
  return{q:`${T[i][0][0].toUpperCase()+T[i][0].slice(1)} has pKa ${T[i][1]} and ${T[j][0]} has pKa ${T[j][1]}. How many times larger is the Ka of ${T[j][0]}? Give 3 significant figures.`,a:{n:r,tol:r*.006},ex:`Ka ratio = 10<sup>${T[i][1]} − ${T[j][1]}</sup> = 10<sup>${d}</sup> ≈ ${+r.toPrecision(3)}. The extra chlorines stabilise the carboxylate by induction.`}}]]},

{id:'3.4',t:'Factor 4: orbitals',
q:[
['orbitals and acidity','Which is the most acidic: ethane, ethylene or acetylene? Type its name.',{w:['acetylene','ethyne']},'The conjugate base of acetylene holds its lone pair in an sp orbital, 50% s character, close to the nucleus.'],
['orbitals and acidity,hybridization','A lone pair in an sp orbital is held closer to or further from the nucleus than one in an sp³ orbital? Type closer or further.',{w:['closer','closer to the nucleus']},'More s character, closer to the nucleus, more stable charge.'],
['orbitals and acidity','A carbanion is most stable with its lone pair in which kind of orbital? Type sp, sp2 or sp3.',{w:['sp']},'More s character holds the pair closer to the nucleus. That is why HC≡C⁻ (sp) is far more stable than CH₃CH₂⁻ (sp³).'],
['orbitals and acidity,acid-base equilibrium','Acetylene has pKa 25 and ammonia pKa 38. Can the amide ion NH₂⁻ deprotonate acetylene to a large extent? Type yes or no.',{w:['yes']},'The products would be the weaker acid (NH₃, pKa 38) and the weaker base, so the equilibrium lies far to the right.']],
g:[
['hybridization,orbitals and acidity','Percent s character',()=>{const n=R(1,3),s=100/(n+1),nm=['sp','sp<sup>2</sup>','sp<sup>3</sup>'][n-1];
  return{q:`What percent s character does an ${nm} hybrid orbital have? Give a number to one decimal place where needed.`,a:{n:s,tol:.06},ex:`An ${nm} orbital is made of one s and ${n} p orbital${n>1?'s':''}: 1/${n+1} s, which is ${+s.toFixed(1)}%.`}}]]},

{id:'3.5',t:'Ranking the four factors, and other factors (3.5–3.6)',
q:[
['ario','In Klein\'s order of the four factors (ARIO), which factor usually decides first? Type atom, resonance, induction or orbitals.',{w:['atom','the atom']},'First look at which atom carries the charge, then resonance, then induction, then orbitals.'],
['ario','Which factor comes second in that order? Type its name.',{w:['resonance']},'Atom, Resonance, Induction, Orbitals.'],
['ario,orbitals and acidity','Ammonia (pKa 38) and acetylene (pKa 25): the atom factor would favour N⁻ over C⁻, yet acetylene is the stronger acid. Which factor wins here? Type its name.',{w:['orbitals','orbital']},'The acetylide lone pair is in an sp orbital, the amide lone pair in an sp³ orbital. This is the classic exception to the order.'],
['solvation,acidity trends','In water, which is the stronger acid, ethanol or tert-butanol? Type its name.',{w:['ethanol']},'Tert-butoxide is bulky, so water cannot crowd round and solvate its charge as well: a solvation effect, one of the other factors.'],
['ario,acidity and resonance','Which is the stronger acid, CH₃CH₂OH or CH₃COOH, and which factor decides it? Type the factor.',{w:['resonance']},'Both conjugate bases have the charge on oxygen, so the atom factor ties; resonance in acetate decides.']],
g:[]},

{id:'3.7',t:'Quantitative measurement (pKa values)',
q:[
['pka','A lower pKa means a stronger or a weaker acid? Type stronger or weaker.',{w:['stronger']},'pKa = −log Ka: a larger Ka gives a smaller pKa.'],
['pka','One pKa unit corresponds to a factor of how many in Ka?',{n:10},'pKa is a base-ten logarithm.'],
['pka,henderson-hasselbalch','At a pH equal to an acid\'s pKa, what percent of the acid is deprotonated?',{n:50},'pH = pKa + log([A⁻]/[HA]), so the log is 0 and the two are equal.']],
g:[
['pka','pKa from Ka',()=>{const m=R(11,99)/10,e=R(2,12),ka=m*10**-e,p=-Math.log10(ka);
  return{q:`An acid has Ka = ${m} × 10<sup>−${e}</sup>. What is its pKa? Give 2 decimal places.`,a:{n:p,tol:.006},ex:`pKa = −log(${m} × 10<sup>−${e}</sup>) = ${e} − log ${m} = ${p.toFixed(2)}.`}}],
['henderson-hasselbalch,pka','Percent deprotonated at a given pH',()=>{const pKa=R(30,110)/10,d=R(-20,20)/10,pH=+(pKa+d).toFixed(1),f=100/(1+10**(pKa-pH));
  return{q:`An acid with pKa ${pKa} is in a solution buffered at pH ${pH}. What percent of it is in the deprotonated form? Give one decimal place.`,a:{n:f,tol:.06},ex:`[A⁻]/[HA] = 10<sup>pH − pKa</sup> = 10<sup>${M(+(pH-pKa).toFixed(1))}</sup>, so the fraction deprotonated is 1/(1 + 10<sup>pKa − pH</sup>) = ${f.toFixed(1)}%.`}}]]},

{id:'3.8',t:'Predicting the position of equilibrium, and showing a mechanism (3.8–3.9)',
q:[
['acid-base equilibrium','An acid-base equilibrium favours the side with the weaker acid or the stronger acid? Type weaker or stronger.',{w:['weaker','the weaker acid']},'The stronger acid gives up its proton to the stronger base, leaving the weaker pair.'],
['proton transfer mechanism,curved arrows','How many curved arrows does the mechanism of a simple proton transfer need?',{n:2},'One from the base\'s lone pair to the proton, one from the H–A bond onto A.'],
['proton transfer mechanism,curved arrows','In a proton transfer, the first arrow starts at the base\'s lone pair. At which atom does its head point? Type the atom.',{w:['h','hydrogen','the proton','proton','the hydrogen','h atom']},'The arrow goes to the proton being taken, not to the atom it is attached to.']],
g:[
['acid-base equilibrium,pka','Equilibrium constant of a proton transfer',()=>{const A=[['HCl','Cl⁻',-7],['CH3COOH','CH3COO⁻',4.75],['H2O','HO⁻',15.7],['CH3CH2OH','CH3CH2O⁻',16],['HC≡CH','HC≡C⁻',25],['NH3','NH2⁻',38],['H3O+','H2O',-1.7]];let i=R(0,6),j=R(0,6);while(j===i)j=R(0,6);
  const a=A[i],b=A[j],L=+(b[2]-a[2]).toFixed(2),s=x=>sub(x).replace('+','<sup>+</sup>');
  return{q:`For ${s(a[0])} + ${s(b[1])} ⇌ ${s(a[1])} + ${s(b[0])}, with pKa ${M(a[2])} for ${s(a[0])} and ${M(b[2])} for ${s(b[0])}, what is log<sub>10</sub> K for the reaction as written? Give a signed number.`,a:{n:L,tol:.011},ex:`K = Ka(${s(a[0])})/Ka(${s(b[0])}) = 10<sup>${M(b[2])} − (${M(a[2])})</sup>, so log K = ${M(L)}. ${L>0?'Products':'Reactants'} are favoured: that side has the weaker acid.`}}],
['acid-base equilibrium','Which side is favoured',()=>{const A=[['HCl','Cl⁻',-7],['CH3COOH','CH3COO⁻',4.75],['H2O','HO⁻',15.7],['HC≡CH','HC≡C⁻',25],['NH3','NH2⁻',38],['CH4','CH3⁻',50]];let i=R(0,5),j=R(0,5);while(j===i)j=R(0,5);
  const a=A[i],b=A[j],s=sub,w=b[2]>a[2]?'products':'reactants';
  return{q:`For ${s(a[0])} + ${s(b[1])} ⇌ ${s(a[1])} + ${s(b[0])} (pKa of ${s(a[0])} is ${M(a[2])}, of ${s(b[0])} is ${M(b[2])}), are the reactants or the products favoured? Type reactants or products.`,a:{w:[w]},ex:`The favoured side has the weaker acid, the one with the higher pKa: ${s(b[2]>a[2]?b[0]:a[0])}, on the ${w} side.`}}]]});

// ---- Chapter 4: Geometry ----
const HYB=[['the carbon of methane, CH₄','sp3'],['either carbon of ethylene, H₂C=CH₂','sp2'],['either carbon of acetylene, HC≡CH','sp'],['the carbon of carbon dioxide, CO₂','sp'],['the carbon of formaldehyde, H₂C=O','sp2'],['the nitrogen of ammonia, NH₃','sp3'],['the oxygen of water','sp3'],['the nitrogen of HC≡N','sp'],['the boron of BF₃','sp2'],['the positively charged carbon of CH₃⁺','sp2'],['the central carbon of allene, H₂C=C=CH₂','sp'],['the carbonyl carbon of acetone','sp2']];
SECS.push(
{id:'4.1',t:'Orbitals and hybridization states',
q:[
['sigma and pi bonds','How many σ bonds and how many π bonds does ethylene, H₂C=CH₂, have? Give σ, π.',{l:[5,1]},'Four C–H σ bonds and the σ part of C=C make five; the C=C has one π bond.'],
['sigma and pi bonds,orbitals','A π bond comes from side-by-side overlap of which orbitals? Type s, p, sp, sp2 or sp3.',{w:['p','p orbitals','2p']},'Unhybridised p orbitals on neighbouring atoms overlap above and below the bond axis.'],
['hybridization','How many unhybridised p orbitals does an sp carbon have?',{n:2},'One s and one p are mixed into two sp orbitals; the other two p orbitals make the two π bonds of a triple bond.']],
g:[
['hybridization','Hybridization of an atom',()=>{const c=pk(HYB);return{q:`What is the hybridization of ${c[0]}? Type sp, sp2 or sp3.`,a:{w:[c[1]],show:c[1].replace(/\d/,'<sup>$&</sup>')},ex:`Count σ bonds plus lone pairs (the steric number): 4 gives sp³, 3 gives sp², 2 gives sp. Here it is ${c[1].replace(/\d/,'<sup>$&</sup>')}.`}}],
['sigma and pi bonds','Counting σ and π bonds',()=>{const c=pk([['ethane, CH₃CH₃',7,0],['acetylene, HC≡CH',3,2],['carbon dioxide, O=C=O',2,2],['hydrogen cyanide, HC≡N',2,2],['formaldehyde, H₂C=O',3,1],['acetone, CH₃COCH₃',9,1],['acetic acid, CH₃COOH',7,1],['acetonitrile, CH₃C≡N',5,2],['benzene, C₆H₆ (one Kekulé structure)',12,3],['propene, CH₂=CHCH₃',8,1],['1,3-butadiene, CH₂=CH–CH=CH₂',9,2]]);
  return{q:`How many σ bonds and how many π bonds does ${c[0]} have? Give σ, π.`,a:{l:[c[1],c[2]]},ex:`Every single bond is one σ; a double bond is one σ and one π; a triple is one σ and two π. That gives ${c[1]} σ and ${c[2]} π.`}}]]},

{id:'4.2',t:'Geometry and lone pairs (4.2–4.3)',
q:[
['molecular shape,lone pairs','What is the shape of ammonia, NH₃? Type its name.',{w:['trigonal pyramidal','pyramidal','trigonal pyramid']},'Four electron groups (three bonds and a lone pair) point to the corners of a tetrahedron; the atoms alone make a pyramid.'],
['molecular shape,lone pairs','What is the shape of a water molecule? Type its name.',{w:['bent','angular','v shaped','v-shaped']},'Two bonds and two lone pairs: tetrahedral electron groups, bent atoms.'],
['molecular shape','What is the shape around the carbon of the methyl cation, CH₃⁺? Type its name.',{w:['trigonal planar','planar','flat']},'Three σ bonds and no lone pair: sp², flat, 120°.'],
['hybridization,lone pairs','In an amide, CH₃CONH₂, the nitrogen lone pair takes part in resonance with C=O. What is the hybridization of that nitrogen? Type sp, sp2 or sp3.',{w:['sp2'],show:'sp<sup>2</sup>'},'A lone pair in resonance must sit in a p orbital, so the nitrogen is sp² and the amide is flat, though N looks like it has four groups.'],
['molecular shape,bond angles','The H–N–H angle in ammonia is a little less than the tetrahedral 109.5°. Roughly what is it, in degrees? Give a whole number.',{n:107,tol:1},'The lone pair takes up more room than a bond and squeezes the bonds together, to about 107°.']],
g:[
['bond angles,hybridization','Bond angle from hybridization',()=>{const c=pk([['around the carbon of methane','sp³',109.5],['around a carbon of ethylene','sp²',120],['around a carbon of acetylene','sp',180],['O=C=O in carbon dioxide','sp',180],['around the carbon of formaldehyde','sp²',120],['around the boron of BF₃','sp²',120],['around a carbon of cyclohexane, ideally','sp³',109.5]]);
  return{q:`What is the ideal bond angle ${c[0]}, in degrees?`,a:{n:c[2],tol:.5},ex:`The atom is ${c[1]}: sp³ is 109.5°, sp² is 120°, sp is 180°.`}}]]});

// ---- Chapter 5: Nomenclature ----
const FG=[['CH₃CH₂OH','alcohol'],['CH₃CHO','aldehyde'],['CH₃COCH₃','ketone'],['CH₃OCH₃','ether'],['CH₃NH₂','amine'],['CH₃COOCH₃','ester'],['CH₃CONH₂','amide'],['CH₃C≡N','nitrile'],['CH₂=CH₂','alkene'],['HC≡CH','alkyne'],['CH₃COCl','acid chloride','acyl chloride','acid halide','acyl halide'],['CH₃CH₂SH','thiol'],['CH₃CH₂Br','alkyl halide','haloalkane','halide']];
const ALK=['meth','eth','prop','but','pent','hex','hept','oct','non','dec'];
SECS.push(
{id:'5.1',t:'Functional groups and unsaturation (5.1–5.2)',
q:[
['functional groups','Acetic acid, CH₃COOH, has a −COOH group. What is that functional group called? Type its name.',{w:['carboxylic acid','carboxylic acids','carboxyl','carboxyl group','carboxylic acid group']},'−OH alone is an alcohol, −NH₂ an amine and −CHO an aldehyde. C=O and OH on one carbon make a carboxylic acid.','org-12klauq'],
['isomers,functional groups','Ethanol, CH₃CH₂OH, and dimethyl ether, CH₃OCH₃, are both C₂H₆O. What kind of isomers are they? Type the term.',{w:['constitutional isomers','structural isomers','constitutional','structural','constitutional isomer','structural isomer']},'Same formula, different connections. Only ethanol can hydrogen-bond to itself, so it boils 100 °C higher.','org-1ehghz4'],
['degree of unsaturation','What is the degree of unsaturation of benzene, C₆H₆?',{n:4},'(2·6 + 2 − 6)/2 = 4: one ring and three π bonds.'],
['nomenclature,functional groups','What suffix does IUPAC use in the name of an alcohol? Type it.',{w:['-ol','ol']},'Ethanol, propan-2-ol, cyclohexanol.']],
g:[
['functional groups','Name the functional group',()=>{const c=pk(FG);return{q:`What functional group does ${c[0]} contain? Type its name.`,a:{w:c.slice(1),show:c[1]},ex:`${c[0]} is the simplest kind of ${c[1]}.`}}],
['degree of unsaturation,molecular formulas','Degree of unsaturation from a formula',()=>{let C,U,N,X,O,H;do{C=R(3,10);U=R(0,Math.min(5,C-1));N=R(0,1)*R(0,2);X=R(0,1)*R(0,2);O=R(0,2);H=2*C+2+N-X-2*U}while(H<2);
  const f=`C<sub>${C}</sub>H<sub>${H}</sub>${N?'N'+(N>1?`<sub>${N}</sub>`:''):''}${O?'O'+(O>1?`<sub>${O}</sub>`:''):''}${X?'Cl'+(X>1?`<sub>${X}</sub>`:''):''}`;
  return{q:`What is the degree of unsaturation (rings plus π bonds) of ${f}?`,a:U,ex:`(2C + 2 + N − H − X)/2 = (${2*C} + 2 + ${N} − ${H} − ${X})/2 = ${U}. Oxygen does not count.`}}]]},

{id:'5.3',t:'Naming the parent chain and substituents (5.3–5.4)',
q:[
['nomenclature,substituents','What is the name of the substituent (CH₃)₂CH−? Type its common name.',{...NM('isopropyl','1-methylethyl'),show:'isopropyl'},'Three carbons attached through the middle one. Its systematic name is 1-methylethyl.'],
['nomenclature,substituents','What is the name of the substituent (CH₃)₃C−? Type its common name.',{...NM('tert-butyl','t-butyl','1,1-dimethylethyl'),show:'tert-butyl'},'Four carbons attached through the central, tertiary one.'],
['nomenclature,parent chain','Name CH₃CH₂CH(CH₃)CH₂CH₃.',NM('3-methylpentane'),'The longest chain has five carbons; the methyl is on C3 from either end.'],
['nomenclature,parent chain','Name CH₃CH₂CH(CH₂CH₃)CH₂CH₂CH₃.',NM('3-ethylhexane'),'The longest chain runs from the end of the ethyl group or from the left CH₃ through to the propyl end: six carbons. Numbered from the nearer end, the ethyl is on C3.'],
['parent chain','In CH₃CH₂CH(CH₃)CH₂CH₂CH(CH₂CH₃)CH₃, how many carbons are in the parent chain?',{n:8},'Start at the left CH₃: C1 to C6 is CH₃CH₂CH(CH₃)CH₂CH₂CH, then turn into the CH₂CH₃ branch for C7 and C8. It is 3,6-dimethyloctane.']],
g:[
['nomenclature,parent chain','Name of an unbranched alkane',()=>{const n=R(1,10);return{q:`What is the IUPAC name of the unbranched alkane with ${n} carbon${n>1?'s':''}, C<sub>${n}</sub>H<sub>${2*n+2}</sub>?`,a:{w:[ALK[n-1]+'ane']},ex:`The stem for ${n} carbon${n>1?'s':''} is ${ALK[n-1]}-, and alkanes end in -ane: ${ALK[n-1]}ane.`}}]]},

{id:'5.5',t:'Stereoisomerism in names',
q:[
['cis and trans','In cis-2-butene, are the two CH₃ groups on the same side of the double bond or on opposite sides? Type same or opposite.',{w:['same','same side','the same side']},'Cis means the same side; trans means opposite sides.'],
['e and z','In an (E)-alkene, are the higher-priority groups on the two carbons on the same side or on opposite sides? Type same or opposite.',{w:['opposite','opposite sides']},'E from entgegen, opposite; Z from zusammen, together.'],
['cahn-ingold-prelog priority','Which has higher priority by the Cahn–Ingold–Prelog rules: −CH₂OH or −CH(CH₃)₂? Type its formula.',{w:['ch2oh','-ch2oh']},'Both attach through carbon. Compare what is on that carbon: (O, H, H) against (C, C, H). The first point of difference is O against C, and O wins.'],
['e and z','trans-2-Butene is E or Z? Type E or Z.',{w:['e']},'On each carbon CH₃ outranks H, and the CH₃ groups are on opposite sides.']],
g:[
['e and z,cahn-ingold-prelog priority','E or Z from the groups',()=>{const G=[['H',0],['CH₃',1],['CH₂CH₃',2],['NH₂',3],['OH',4],['Cl',5],['Br',6],['I',7]];const two=()=>{let a=R(0,7),b=R(0,7);while(b===a)b=R(0,7);return[G[a],G[b]]};
  const [a1,b1]=two(),[a2,b2]=two(),t1=a1[1]>b1[1]?'top':'bottom',t2=a2[1]>b2[1]?'top':'bottom',ans=t1===t2?'z':'e';
  return{q:`In an alkene drawn flat, the left carbon carries ${a1[0]} on top and ${b1[0]} below; the right carbon carries ${a2[0]} on top and ${b2[0]} below. Is it E or Z? Type E or Z.`,a:{w:[ans],show:ans.toUpperCase()},
  ex:`Higher priority on the left: ${(a1[1]>b1[1]?a1:b1)[0]} (${t1}); on the right: ${(a2[1]>b2[1]?a2:b2)[0]} (${t2}). ${t1===t2?'Same side: Z.':'Opposite sides: E.'} Priority goes by atomic number of the attached atom (I > Br > Cl > O > N > C > H), then outward.`}}],
['cahn-ingold-prelog priority','Higher priority of two groups',()=>{const G=[['−H',0,['hydrogen']],['−CH₃',1,['methyl']],['−CH₂CH₃',2,['ethyl']],['−CH(CH₃)₂',3,['isopropyl']],['−C(CH₃)₃',4,['tert-butyl','t-butyl','tert butyl']],['−NH₂',5,['amino']],['−OH',6,['hydroxy','hydroxyl']],['−F',7,['fluoro','fluorine']],['−Cl',8,['chloro','chlorine']],['−Br',9,['bromo','bromine']]];let i=R(0,9),j=R(0,9);while(j===i)j=R(0,9);const w=G[Math.max(i,j)];
  return{q:`Which has higher priority by the Cahn–Ingold–Prelog rules: ${G[i][0]} or ${G[j][0]}? Type its formula.`,a:{w:(x=>[x,'-'+x])(w[0].replace('−','').replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).toLowerCase()).concat(w[2]||[]),show:w[0]},
  ex:`Compare the attached atoms by atomic number (Br > Cl > F > O > N > C > H). For carbon groups, compare the sets on that carbon: C(CH₃)₃ (C,C,C) > CH(CH₃)₂ (C,C,H) > CH₂CH₃ (C,H,H) > CH₃ (H,H,H). ${w[0]} wins.`}}]]},

{id:'5.6',t:'Numbering, common names, and going from a name to a structure (5.6–5.8)',
q:[
['numbering,nomenclature','Name CH₃CH₂CH(CH₃)CH(CH₃)CH₃.',NM('2,3-dimethylpentane'),'Number from the right so the methyls get the lowest locants: 2 and 3, not 3 and 4.'],
['numbering,nomenclature','Name CH₃CH(OH)CH₂CH₃ by IUPAC rules.',NM('butan-2-ol','2-butanol'),'Four carbons, OH on C2 counting from the nearer end.'],
['numbering','What is the locant of the double bond in CH₃CH₂CH=CHCH₃ (pent-?-ene)?',{n:2},'Number from the end nearer the double bond: it starts at C2.'],
['common names','What is the common name of C₆H₅CH₃? Type it.',{w:['toluene']},'Methylbenzene is usually called toluene.'],
['common names','What is the common name of (CH₃)₂C=O? Type it.',{w:['acetone','dimethyl ketone']},'Its IUPAC name is propan-2-one (propanone).']],
g:[
['name to structure,molecular formulas','Formula from a name',()=>{const c=pk([['2-methylpropane',4,10],['2,2-dimethylbutane',6,14],['3-ethyl-2-methylhexane',9,20],['2,3,4-trimethylpentane',8,18],['methylcyclohexane',7,14],['1,2-dimethylcyclopentane',7,14],['3-methylhex-1-ene',7,14],['but-2-yne',4,6],['cyclohexanol',6,12],['4-ethyl-2,2-dimethyloctane',12,26],['cyclopentene',5,8],['hexa-1,3-diene',6,10]]);
  return{q:`Draw ${c[0]}. How many carbon atoms and hydrogen atoms does it have? Give C, H.`,a:{l:[c[1],c[2]]},ex:`${c[0]} is C<sub>${c[1]}</sub>H<sub>${c[2]}</sub>${c[0].endsWith('ol')?'O':''}. Count the parent chain or ring, add the substituents, and give each carbon four bonds.`}}]]});

// ---- Chapter 6: Conformations ----
SECS.push(
{id:'6.1',t:'Newman projections and their stability (6.1–6.2)',
q:[
['newman projections','In a staggered Newman projection, what is the dihedral angle between a front bond and the nearest back bond, in degrees?',{n:60},'The back carbon\'s three bonds sit halfway between the front bonds, which are 120° apart.'],
['newman projections,butane conformations','What is the most stable conformation of butane about C2–C3? Type anti, gauche or eclipsed.',{w:['anti','staggered anti','anti staggered']},'The two methyls are 180° apart: staggered and with no gauche interaction.'],
['gauche interactions,newman projections','Looking down C2–C3 of 2-methylbutane, how many gauche CH₃/CH₃ interactions does the most stable staggered conformation have?',{n:1},'C2 carries two CH₃ and an H, C3 carries one CH₃. Put C3\'s CH₃ anti to C2\'s H and it is gauche to both methyls (2); anti to one methyl and it is gauche to the other only (1).'],
['gauche interactions,butane conformations','How many gauche interactions does the anti conformation of butane have?',{n:0},'The methyls are 180° apart; each is gauche only to hydrogens.']],
g:[
['butane conformations,torsional strain','Energy of a butane conformation',()=>{const d=pk([0,60,120,180,240,300]),E={0:19,60:3.8,120:16,180:0,240:16,300:3.8}[d],kind={0:'eclipsed, CH₃ on CH₃',60:'gauche',120:'eclipsed, CH₃ on H',180:'anti',240:'eclipsed, CH₃ on H',300:'gauche'}[d];
  return{q:`Use these costs: H/H eclipsed 4.0 kJ/mol, CH₃/H eclipsed 6.0, CH₃/CH₃ eclipsed 11, CH₃/CH₃ gauche 3.8. In a Newman projection of butane down C2–C3, the front CH₃ is rotated ${d}° from the back CH₃. How far above the anti conformation is this one, in kJ/mol?`,a:{n:E,tol:.05},
  ex:`At ${d}° it is ${kind}. ${d===0?'One CH₃/CH₃ (11) and two H/H (8): 19.':d%120===0?'Two CH₃/H (12) and one H/H (4): 16.':d===180?'Nothing to pay: 0.':'One gauche interaction: 3.8.'}`}}],
['torsional strain','Energy of an eclipsed conformation',()=>{const c=pk([['ethane (down the C–C bond)',[0,0,3],12],['propane (down C1–C2)',[0,1,2],14],['2-methylpropane (down C1–C2)',[0,2,1],16],['2,2-dimethylpropane (down C1–C2)',[0,3,0],18]]);
  return{q:`Use these costs: H/H eclipsed 4.0 kJ/mol, CH₃/H eclipsed 6.0. What is the energy of the eclipsed conformation of ${c[0]} above its staggered conformation, in kJ/mol?`,a:{n:c[2],tol:.05},ex:`Eclipsed pairs: ${c[1][1]} CH₃/H and ${c[1][2]} H/H, so ${c[1][1]} × 6 + ${c[1][2]} × 4 = ${c[2]}.`}}]]},

{id:'6.3',t:'Drawing chairs and placing groups on them (6.3–6.4)',
q:[
['chair conformations','How many axial positions does a cyclohexane chair have?',{n:6},'One on each carbon, alternating up and down.'],
['chair conformations','On a chair, the axial position on C1 points up. Does the axial position on C2 point up or down? Type up or down.',{w:['down']},'Axial positions alternate up and down around the ring.'],
['chair conformations,cis and trans','In cis-1,2-dimethylcyclohexane, if one methyl is axial, is the other axial or equatorial? Type axial or equatorial.',{w:['equatorial']},'Cis-1,2 puts both on the top face; on neighbouring carbons one top position is axial and the other equatorial.']],
g:[
['chair conformations,cis and trans','The second group on a chair',()=>{const k=pk([2,3,4]),cis=R(0,1),ax=R(0,1);const f1=ax?1:-1,axk=(k-1)%2===0?1:-1,f2=cis?f1:-f1,ans=f2===axk?'axial':'equatorial';
  return{q:`In a chair of ${cis?'cis':'trans'}-1,${k}-dimethylcyclohexane, the methyl on C1 is ${ax?'axial':'equatorial'}. Is the methyl on C${k} axial or equatorial? Type axial or equatorial.`,a:{w:[ans]},
  ex:`Take C1's axial position as up. Axial positions alternate, so C${k}'s axial points ${axk>0?'up':'down'}. The C1 methyl is on the ${f1>0?'top':'bottom'} face; ${cis?'cis':'trans'} puts the C${k} methyl on the ${f2>0?'top':'bottom'} face, which at C${k} is the ${ans} position.`}}],
['chair conformations','Axial or equatorial after placing',()=>{const n=R(1,6),up=R(0,1);return{q:`On a chair whose C1 axial position points up, a group on C${n} points ${up?'up':'down'} (it is on the ${up?'top':'bottom'} face). Is it axial or equatorial? Type axial or equatorial.`,a:{w:[((n-1)%2===0)===!!up?'axial':'equatorial']},
  ex:`Axial up on odd carbons (C1, C3, C5), axial down on even ones. On C${n} the axial points ${(n-1)%2===0?'up':'down'}, so a group pointing ${up?'up':'down'} is ${((n-1)%2===0)===!!up?'axial':'equatorial'}.`}}]]},

{id:'6.5',t:'Ring flipping and comparing chairs (6.5–6.7)',
q:[
['ring flip','After a ring flip, a group that was axial becomes what? Type axial or equatorial.',{w:['equatorial']},'Every axial position becomes equatorial and every equatorial axial; up stays up.'],
['ring flip,cis and trans','Does a ring flip turn a cis compound into a trans one? Type yes or no.',{w:['no']},'A ring flip only rotates bonds. Which face each group is on does not change, so cis stays cis.'],
['chair stability','Which chair of tert-butylcyclohexane dominates: tert-butyl axial or equatorial? Type axial or equatorial.',{w:['equatorial']},'An axial tert-butyl group would clash badly with the axial hydrogens on C3 and C5; the ring is effectively locked.'],
['chair stability,cis and trans','In the more stable chair of trans-1,2-dimethylcyclohexane, where are the two methyls? Type axial or equatorial.',{w:['equatorial','both equatorial','diequatorial']},'Trans-1,2 is either both equatorial or both axial; both equatorial is far better.']],
g:[
['chair stability,equilibrium constant','Percent equatorial at 25 °C',()=>{const c=pk([['methyl',7.6],['ethyl',8.0],['isopropyl',9.2],['hydroxy',4.2],['chloro',2.0],['phenyl',11.7]]),K=Math.exp(c[1]*1000/(8.314*298)),p=100*K/(1+K);
  return{q:`The axial ${c[0]} group in ${c[0]==='hydroxy'?'cyclohexanol':c[0]==='chloro'?'chlorocyclohexane':c[0]+'cyclohexane'} costs ${c[1]} kJ/mol more than the equatorial one. What percent of the molecules have it equatorial at 298 K? Use R = 8.314 J/(mol·K) and give one decimal place.`,a:{n:p,tol:.1},
  ex:`K = e<sup>ΔG/RT</sup> = e<sup>${c[1]*1000}/(8.314 × 298)</sup> = ${K.toFixed(2)}. Fraction equatorial = K/(1 + K) = ${p.toFixed(1)}%.`}}],
['chair stability,ring flip','Energy difference between two chairs',()=>{const A=[['CH₃',7.6],['CH₂CH₃',8.0],['CH(CH₃)₂',9.2],['Cl',2.0],['OH',4.2]];let i=R(0,4),j=R(0,4);while(j===i)j=R(0,4);const k=pk([2,3,4]),cis=R(0,1);
  const same=(k%2===0)!==!!cis;// same: one chair has both equatorial, the other both axial
  const d=same?A[i][1]+A[j][1]:Math.abs(A[i][1]-A[j][1]);
  return{q:`Axial costs: CH₃ 7.6, CH₂CH₃ 8.0, CH(CH₃)₂ 9.2, Cl 2.0, OH 4.2 kJ/mol (ignore any other interaction). A cyclohexane carries ${A[i][0]} on C1 and ${A[j][0]} on C${k}, ${cis?'cis':'trans'} to each other. By how much is the better chair more stable than the other, in kJ/mol?`,a:{n:+d.toFixed(1),tol:.05},
  ex:same?`${cis?'Cis':'Trans'}-1,${k} puts the groups both equatorial in one chair and both axial in the other: ${A[i][1]} + ${A[j][1]} = ${+d.toFixed(1)}.`:`${cis?'Cis':'Trans'}-1,${k} has one group axial in each chair. The better chair puts the larger cost equatorial: ${Math.max(A[i][1],A[j][1])} − ${Math.min(A[i][1],A[j][1])} = ${+d.toFixed(1)}.`}}]]});

// ---- Chapter 7: Configurations ----
SECS.push(
{id:'7.1',t:'Locating stereocenters',
q:[
['stereocenters,chirality','How many different groups must a tetrahedral carbon carry to be a stereocenter?',{n:4},'Four different groups: then its mirror image cannot be superimposed on it.','org-12mhg04'],
['stereocenters','Can an sp² carbon of a C=C be a stereocenter of the kind with four different groups (a chirality center)? Type yes or no.',{w:['no']},'It has only three groups. A chirality center is an sp³ carbon with four different groups.'],
['stereocenters','How many stereocenters does cholesterol have?',{n:8},'Eight, all in its ring system and side chain: 2<sup>8</sup> = 256 possible stereoisomers, of which nature makes just one.'],
['stereocenters','How many stereocenters does 2-bromobutane, CH₃CHBrCH₂CH₃, have?',{n:1},'C2 carries H, Br, CH₃ and CH₂CH₃: four different groups.']],
g:[
['stereocenters,chirality','Counting stereocenters',()=>{const c=pk([['butan-2-ol',1],['butane-2,3-diol',2],['3-methylhexane',1],['2-methylbutane',0],['open-chain glucose (an aldohexose)',4],['lactic acid, CH₃CH(OH)COOH',1],['glycine, H₂NCH₂COOH',0],['alanine, CH₃CH(NH₂)COOH',1],['threonine, CH₃CH(OH)CH(NH₂)COOH',2],['menthol (2-isopropyl-5-methylcyclohexanol)',3],['methylcyclohexane',0],['1,2-dimethylcyclohexane',2],['1,3-dimethylcyclohexane',2],['3-methylcyclohexene',1],['pentan-3-ol',0],['2,3-dibromopentane',2]]);
  return{q:`How many stereocenters (carbons with four different groups) does ${c[0]} have?`,a:c[1],ex:`Check each sp³ carbon for four different groups; ignore CH₂ and CH₃ carbons. ${c[0]} has ${c[1]}.`}}]]},

{id:'7.2',t:'Determining and naming the configuration of a stereocenter (7.2–7.3)',
q:[
['cahn-ingold-prelog priority','Which group has the highest priority: −OH, −NH₂, −CH₃ or −H? Type its formula.',{w:['oh','-oh']},'O has the highest atomic number of the attached atoms.'],
['cahn-ingold-prelog priority','Which has higher priority: −Br or −CH₂Br? Type its formula.',{w:['br','-br']},'Compare the atoms attached to the stereocenter: Br (35) beats C (6). What lies further out never matters once the first atoms differ.'],
['r and s','Swapping any two groups on a stereocenter changes R to what? Type R or S.',{w:['s']},'One swap inverts the configuration.'],
['r and s','(R)-Butan-2-ol has an enantiomer. What is its configuration? Type R or S.',{w:['s']},'Enantiomers have the opposite configuration at every stereocenter.']],
g:[
['r and s,cahn-ingold-prelog priority','R or S from a drawing',()=>{const G=[['H',0],['CH₃',1],['CH₂CH₃',2],['CH₂OH',3],['NH₂',4],['OH',5],['Cl',6],['Br',7]];let s=[];while(s.length<4){const g=pk(G);if(!s.includes(g))s.push(g)}
  const low=s.reduce((a,b)=>a[1]<b[1]?a:b),rest=s.filter(x=>x!==low),back=R(0,1);// rest listed clockwise as seen
  const r=rest.map(x=>rest.filter(y=>y[1]>x[1]).length);// 0 = highest
  const cw=(r[1]===(r[0]+1)%3);let ans=cw?'r':'s';if(!back)ans=ans==='r'?'s':'r';
  return{q:`A stereocenter carries ${s.map(x=>x[0]).join(', ')}. The ${low[0]} points ${back?'away from you (on a dash)':'toward you (on a wedge)'}, and going clockwise as you look you meet ${rest.map(x=>x[0]).join(', then ')}. Is it R or S? Type R or S.`,a:{w:[ans],show:ans.toUpperCase()},
  ex:`Priorities: ${[...rest].sort((a,b)=>b[1]-a[1]).map(x=>x[0]).join(' > ')} > ${low[0]}. Going 1 → 2 → 3 is ${cw?'clockwise':'counterclockwise'} as drawn${back?'':', but the lowest group points toward you, so reverse it'}: ${ans.toUpperCase()}.`}}]]},

{id:'7.4',t:'Enantiomers and diastereomers (7.4–7.5)',
q:[
['enantiomers','Do two enantiomers have the same boiling point? Type yes or no.',{w:['yes']},'Enantiomers differ only in how they interact with other chiral things, such as polarised light or enzymes.'],
['diastereomers','Do two diastereomers generally have the same boiling point? Type yes or no.',{w:['no']},'Diastereomers are not mirror images and have different physical properties.'],
['enantiomers','To draw the enantiomer of a molecule drawn with wedges and dashes, you can replace every wedge with what? Type the word.',{w:['dash','a dash','dashes','hashed wedge','hash']},'Swapping all wedges and dashes reflects the molecule through the plane of the page.']],
g:[
['stereoisomer relationships','Enantiomers, diastereomers or identical',()=>{const n=R(2,3),a=Array.from({length:n},()=>pk(['R','S'])),t=R(0,2);let b;
  if(t===0)b=a.map(x=>x==='R'?'S':'R');else if(t===1)b=a.slice();else{b=a.slice();const k=R(0,n-1);b[k]=b[k]==='R'?'S':'R';if(n===3&&R(0,1)){const m=(k+1)%n;b[m]=b[m]==='R'?'S':'R'}}
  const L=x=>x.map((c,i)=>`${i+2}${c}`).join(','),ans=t===0?'enantiomers':t===1?'identical':'diastereomers';
  return{q:`A compound has ${n} stereocenters, at C2${n===3?', C3 and C4':' and C3'}, and is not meso. How are the (${L(a)}) and (${L(b)}) isomers related? Type enantiomers, diastereomers or identical.`,a:{w:[ans,ans==='identical'?'same':ans.slice(0,-1)]},
  ex:t===0?'Every stereocenter is inverted: mirror images, enantiomers.':t===1?'Every stereocenter is the same: it is one compound.':'Some but not all stereocenters are inverted: stereoisomers that are not mirror images, diastereomers.'}}],
['stereoisomer counts','Most stereoisomers from n stereocenters',()=>{const n=R(1,6);return{q:`A molecule has ${n} stereocenter${n>1?'s':''} and no symmetry (so no meso forms). How many stereoisomers does it have?`,a:2**n,ex:`Each stereocenter can be R or S: 2<sup>${n}</sup> = ${2**n}.`}}]]},

{id:'7.6',t:'Meso compounds and Fischer projections (7.6–7.7)',
q:[
['meso compounds,stereoisomer counts','How many stereoisomers does butane-2,3-diol have?',{n:3},'(2R,3R), (2S,3S) and the meso (2R,3S), which is its own mirror image.'],
['meso compounds','Is a meso compound chiral? Type yes or no.',{w:['no']},'It has an internal mirror plane, so it is superimposable on its mirror image and optically inactive.'],
['fischer projections','In a Fischer projection, do the horizontal lines point toward you or away from you? Type toward or away.',{w:['toward','towards','toward you','towards you']},'Horizontal bonds come out toward the viewer; vertical bonds go back.'],
['fischer projections','Rotating a Fischer projection by 180° in the plane of the page gives the same compound or its enantiomer? Type same or enantiomer.',{w:['same','the same','same compound','identical']},'A 180° turn keeps horizontals horizontal. A 90° turn would give the enantiomer.'],
['meso compounds,stereoisomer counts','Of the stereoisomers of tartaric acid, HOOC–CH(OH)–CH(OH)–COOH, how many are optically active?',{n:2},'There are three: the (R,R) and (S,S) pair are optically active, and the meso form is not.']],
g:[
['stereoisomer counts,meso compounds','Counting stereoisomers with meso forms',()=>{const c=pk([['butane-2,3-diol',3],['2,3-dibromobutane',3],['pentane-2,4-diol',3],['pentane-2,3-diol',4],['2-bromo-3-chlorobutane',4],['1,2-dimethylcyclohexane',3],['1,3-dimethylcyclopentane',3],['an aldopentose (open chain, 3 stereocenters)',8],['an aldohexose (open chain, 4 stereocenters)',16]]);
  return{q:`How many stereoisomers does ${c[0]} have, counting any meso form once?`,a:c[1],ex:c[1]===3?'Two stereocenters with the same set of groups: (R,R), (S,S) and one meso form, 2² − 1 = 3.':`No meso form is possible, so 2<sup>n</sup> = ${c[1]}.`}}]]},

{id:'7.8',t:'Optical activity',
q:[
['optical activity','What is the observed rotation of a racemic mixture?',{n:0},'The two enantiomers rotate light equally in opposite directions.'],
['optical activity,enantiomers','(R)-Carvone has a specific rotation of −61°. What is the specific rotation of (S)-carvone, in degrees?',{n:61,show:'+61'},'Enantiomers have equal and opposite specific rotations.'],
['optical activity,r and s','Can you tell from the R or S label whether a compound rotates light clockwise (+)? Type yes or no.',{w:['no']},'R and S come from a naming rule; the sign of rotation has to be measured.']],
g:[
['enantiomeric excess,optical activity','Enantiomeric excess from rotation',()=>{const sp=R(10,90),ee=R(10,95),obs=+(sp*ee/100).toFixed(2);
  return{q:`A pure enantiomer has specific rotation +${sp}°. A sample has specific rotation +${obs}°. What is its enantiomeric excess, in percent?`,a:{n:100*obs/sp,tol:.1},ex:`ee = observed/pure × 100 = ${obs}/${sp} × 100 = ${(100*obs/sp).toFixed(1)}%.`}}],
['enantiomeric excess','Percent of each enantiomer',()=>{const ee=R(5,95);return{q:`A mixture of enantiomers has an enantiomeric excess of ${ee}%. What percent of it is the major enantiomer?`,a:(100+ee)/2,ex:`The excess is ${ee}%; the remaining ${100-ee}% is racemic, half of each. Major = ${ee} + ${(100-ee)/2} = ${(100+ee)/2}%.`}}],
['specific rotation','Specific rotation from a measurement',()=>{const a=R(10,200)/10*pk([1,-1]),l=pk([1,2,0.5]),c=pk([0.1,0.2,0.25,0.5,0.05]),s=a/(l*c);
  return{q:`A solution of ${c} g/mL of a compound in a ${l} dm tube rotates light by ${M(a)}°. What is the specific rotation, in degrees?`,a:{n:s,tol:Math.abs(s)*.002+.01},ex:`[α] = α/(l·c) = ${M(a)}/(${l} × ${c}) = ${M(+s.toFixed(2))}°.`}}]]});

// ---- Chapter 8: Mechanisms ----
const NE=[['the hydroxide ion, HO⁻','nucleophile'],['ammonia, NH₃','nucleophile'],['the cyanide ion, NC⁻','nucleophile'],['the iodide ion, I⁻','nucleophile'],['the methoxide ion, CH₃O⁻','nucleophile'],['the π bond of an alkene','nucleophile'],['a carbocation, (CH₃)₃C⁺','electrophile'],['boron trifluoride, BF₃','electrophile'],['a proton, H⁺','electrophile'],['aluminium chloride, AlCl₃','electrophile'],['the carbon of a C=O group','electrophile'],['the carbon bonded to Br in CH₃Br','electrophile']];
const BN=[['the iodide ion, I⁻','nucleophile'],['the bromide ion, Br⁻','nucleophile'],['the hydrosulfide ion, HS⁻','nucleophile'],['a thiolate ion, CH₃S⁻','nucleophile'],['hydride from NaH, H⁻','base'],['DBU','base'],['tert-butoxide, (CH₃)₃CO⁻','base'],['hydroxide, HO⁻','both'],['methoxide, CH₃O⁻','both'],['ethoxide, CH₃CH₂O⁻','both']];
SECS.push(
{id:'8.1',t:'Introduction to mechanisms; nucleophiles and electrophiles (8.1–8.2)',
q:[
['nucleophiles and electrophiles','In the reaction of the hydroxide ion with bromomethane, which species is the nucleophile? Type its name or formula.',{w:['hydroxide','hydroxide ion','the hydroxide ion','oh','ho','oh-','ho-']},'A nucleophile donates an electron pair. Hydroxide attacks the electron-poor carbon bonded to bromine.','org-16bg4hu'],
['nucleophiles and electrophiles','In bromomethane, CH₃Br, which atom is the electrophilic site? Type the element.',{w:['carbon','c']},'Bromine pulls electron density from carbon, leaving it δ+.'],
['curved arrows,nucleophiles and electrophiles','In a mechanism, does the curved arrow for a nucleophilic attack start at the nucleophile or at the electrophile? Type nucleophile or electrophile.',{w:['nucleophile','the nucleophile','at the nucleophile']},'Arrows show electrons moving: from the electron-rich nucleophile to the electron-poor electrophile.'],
['nucleophiles and electrophiles','A nucleophile donates or accepts an electron pair? Type donates or accepts.',{w:['donates','donate']},'Nucleophile: "nucleus-loving", electron-rich. Electrophiles accept electron pairs.']],
g:[
['nucleophiles and electrophiles','Nucleophile or electrophile',()=>{const c=pk(NE);return{q:`Does ${c[0]} act as a nucleophile or an electrophile? Type nucleophile or electrophile.`,a:{w:[c[1]]},ex:c[1]==='nucleophile'?'It has an electron pair (a lone pair or a π bond) to give.':'It is electron-poor: an empty orbital, a positive charge, or a δ+ carbon.'}}]]},

{id:'8.3',t:'Basicity versus nucleophilicity',
q:[
['basicity and nucleophilicity','Basicity is a thermodynamic property. Is nucleophilicity thermodynamic or kinetic? Type one.',{w:['kinetic']},'Basicity is about where an equilibrium lies; nucleophilicity is about how fast an attack happens.'],
['basicity and nucleophilicity,polarizability','In a protic solvent, which is the better nucleophile, I⁻ or F⁻? Type its name or symbol.',{w:['i','iodide','i-','iodide ion']},'Iodide is large and polarisable, and is less tightly held by the solvent. Fluoride is the stronger base but the weaker nucleophile here.'],
['basicity and nucleophilicity','Which is the stronger base, HO⁻ or I⁻? Type its name or formula.',{w:['hydroxide','hydroxide ion','ho','oh','ho-','oh-']},'HI (pKa −10) is a far stronger acid than water (15.7), so I⁻ is a far weaker base than HO⁻.'],
['basicity and nucleophilicity,steric hindrance','Why does tert-butoxide act mainly as a base and not as a nucleophile? Type one word for the cause.',{w:['sterics','steric hindrance','steric','bulk','hindrance','size','bulkiness','steric effects']},'It is bulky. It can reach a proton on the outside of a molecule but not a crowded carbon.']],
g:[
['basicity and nucleophilicity,reagent function','Mainly a nucleophile, mainly a base, or both',()=>{const c=pk(BN);return{q:`Is ${c[0]} mainly a nucleophile, mainly a base, or strongly both? Type nucleophile, base or both.`,a:{w:[c[1]]},
  ex:c[1]==='nucleophile'?'It is large and polarisable but a weak base: a good nucleophile only.':c[1]==='base'?'It is a strong base that is a poor nucleophile (hydride has no polarisability; DBU and tert-butoxide are bulky).':'It is a strong base and, being small, also a strong nucleophile.'}}]]},

{id:'8.4',t:'Arrow-pushing patterns for ionic mechanisms',
q:[
['arrow-pushing patterns','How many arrow-pushing patterns does Klein list for ionic mechanisms?',{n:4},'Nucleophilic attack, loss of a leaving group, proton transfer, and rearrangement.'],
['arrow-pushing patterns,curved arrows','How many curved arrows does the attack of a nucleophile on a carbocation need?',{n:1},'A lone pair forms the new bond; nothing else moves.'],
['arrow-pushing patterns,curved arrows','How many curved arrows does a single SN2 step need?',{n:2},'One for the nucleophile attacking, one for the leaving group taking its bonding pair.'],
['arrow-pushing patterns,curved arrows','How many curved arrows does a nucleophile adding to the carbon of a C=O group need?',{n:2},'The nucleophile attacks the carbon, and the π bond moves onto oxygen.'],
['arrow-pushing patterns,leaving groups','An alcohol\'s OH is a poor leaving group until it is protonated. Which pattern turns it into a good one? Type its name.',{w:['proton transfer','protonation','a proton transfer']},'A proton transfer gives −OH₂⁺, which leaves as water.']],
g:[]},

{id:'8.5',t:'Carbocation rearrangements, and what a mechanism tells you (8.5–8.6)',
q:[
['carbocation stability','Which is the most stable: a primary, a secondary or a tertiary carbocation? Type one.',{w:['tertiary','tertiary carbocation','3','3°']},'Alkyl groups donate electron density (hyperconjugation), so more of them stabilise the cation more.'],
['carbocation rearrangements','The 3-methyl-2-butyl cation, (CH₃)₂CH–C⁺H–CH₃, rearranges. By a hydride shift or a methyl shift? Type hydride or methyl.',{w:['hydride','hydride shift','h','1,2-hydride shift']},'The H on the neighbouring CH moves with its electrons, leaving a tertiary cation.'],
['carbocation rearrangements','The 3,3-dimethyl-2-butyl cation, (CH₃)₃C–C⁺H–CH₃, rearranges. By a hydride shift or a methyl shift? Type hydride or methyl.',{w:['methyl','methyl shift','1,2-methyl shift','ch3']},'The neighbouring carbon has no H, only methyls; a methyl shift gives a tertiary cation.'],
['carbocation rearrangements,arrow-pushing patterns','How many curved arrows does a 1,2-hydride shift need?',{n:1},'The C–H bond moves, with its electrons, to the neighbouring cationic carbon.']],
g:[
['carbocation stability','Classifying a carbocation',()=>{const c=pk([['(CH₃)₃C⁺','tertiary'],['CH₃CH₂⁺','primary'],['(CH₃)₂CH⁺','secondary'],['CH₃⁺','methyl'],['CH₃CH₂C⁺HCH₃','secondary'],['(CH₃)₂C⁺CH₂CH₃','tertiary'],['CH₃CH₂CH₂C⁺H₂','primary'],['the cyclohexyl cation','secondary'],['the 1-methylcyclohexyl cation','tertiary']]);
  return{q:`Is ${c[0]} a methyl, primary, secondary or tertiary carbocation? Type one.`,a:{w:[c[1]]},ex:`Count the carbons bonded to the positive carbon: ${{methyl:0,primary:1,secondary:2,tertiary:3}[c[1]]}, so it is ${c[1]}.`}}]]});

// ---- Chapter 9: Substitution reactions ----
const SUB=[['bromomethane, CH₃Br','methyl','sn2'],['1-bromobutane','primary','sn2'],['2-bromobutane','secondary','both'],['bromocyclohexane','secondary','both'],['2-bromo-2-methylpropane','tertiary','sn1'],['1-bromo-1-methylcyclohexane','tertiary','sn1'],['iodoethane','primary','sn2']];
const LG=[['I⁻','HI',-10,'iodide'],['Br⁻','HBr',-9,'bromide'],['Cl⁻','HCl',-7,'chloride'],['F⁻','HF',3.2,'fluoride'],['CH₃COO⁻','CH₃COOH',4.75,'acetate'],['HO⁻','H₂O',15.7,'hydroxide','oh','oh-'],['NH₂⁻','NH₃',38,'amide']];
SECS.push(
{id:'9.1',t:'The mechanisms',
q:[
['substitution mechanisms','How many steps does an SN2 reaction have?',{n:1},'Bond-making and bond-breaking happen together, in one concerted step.'],
['substitution mechanisms','How many steps does an SN1 reaction have at its core (ignoring any proton transfers)?',{n:2},'Loss of the leaving group to make a carbocation, then nucleophilic attack.'],
['stereochemistry of substitution','An SN2 reaction at a stereocenter gives retention, inversion or racemization? Type one.',{w:['inversion','inversion of configuration']},'The nucleophile attacks from the back, opposite the leaving group, and the carbon turns inside out like an umbrella.'],
['stereochemistry of substitution','An SN1 reaction at a stereocenter gives retention, inversion or racemization? Type one.',{w:['racemization','racemisation','racemic','racemic mixture']},'The flat carbocation can be attacked from either face.'],
['substitution mechanisms','In an SN2 reaction, does the nucleophile attack from the side opposite the leaving group or the same side? Type back or front.',{w:['back','back side','backside','opposite','the back']},'Back-side attack puts the nucleophile into the C–LG σ* orbital.']],
g:[
['rate laws,substitution mechanisms','Effect of concentrations on rate',()=>{const m=pk(['SN1','SN2']),a=pk([2,3,0.5,4]),b=pk([2,3,0.5,1,5]),f=m==='SN2'?a*b:a;
  return{q:`A substitution goes by ${m}. The substrate concentration is multiplied by ${a} and the nucleophile concentration by ${b}. By what factor does the rate change?`,a:f,ex:m==='SN2'?`SN2: rate = k[substrate][Nu], so the factor is ${a} × ${b} = ${f}.`:`SN1: rate = k[substrate]; the nucleophile is not in the slow step, so the factor is ${a}.`}}]]},

{id:'9.2',t:'Factor 1: the electrophile (substrate)',
q:[
['substrate effects','Which substrate reacts fastest by SN2: methyl, primary, secondary or tertiary? Type one.',{w:['methyl']},'SN2 is slowed by crowding at the back of the carbon; methyl is the least crowded.'],
['substrate effects','Which kind of substrate essentially never undergoes SN2? Type methyl, primary, secondary or tertiary.',{w:['tertiary']},'Three alkyl groups block back-side attack.'],
['substrate effects,steric hindrance','Neopentyl bromide, (CH₃)₃CCH₂Br, is a primary halide. Is its SN2 reaction fast or slow? Type fast or slow.',{w:['slow','very slow']},'The tert-butyl group next door blocks the back side, though the carbon itself is primary.'],
['substrate effects,carbocation stability','Which substrate reacts fastest by SN1: primary, secondary or tertiary? Type one.',{w:['tertiary']},'SN1 runs through a carbocation, and tertiary cations are the most stable.']],
g:[
['substrate effects,substitution mechanisms','Which mechanism a substrate allows',()=>{const c=pk(SUB);return{q:`With a suitable nucleophile and solvent, which substitution mechanism can ${c[0]} (a ${c[1]} substrate) undergo? Type sn1, sn2 or both.`,a:{w:c[2]==='both'?['both','sn1 and sn2','sn2 and sn1']:[c[2]],show:c[2]==='both'?'both':c[2].toUpperCase()},
  ex:c[2]==='sn2'?'Methyl and primary carbocations are too unstable for SN1, and the carbon is open to back-side attack.':c[2]==='sn1'?'Back-side attack is blocked, but the tertiary carbocation is stable.':'Secondary substrates can do either; the nucleophile and solvent decide.'}}]]},

{id:'9.3',t:'Factors 2 and 3: the nucleophile and the leaving group (9.3–9.4)',
q:[
['nucleophile strength,substitution mechanisms','Does a strong nucleophile favour SN1 or SN2? Type sn1 or sn2.',{w:['sn2'],show:'SN2'},'The nucleophile is in the rate-determining step of SN2 only.'],
['nucleophile strength,substitution mechanisms','Does a weak nucleophile such as water favour SN1 or SN2? Type sn1 or sn2.',{w:['sn1'],show:'SN1'},'It waits for the carbocation to form.'],
['leaving groups','Which is the best leaving group: F⁻, Cl⁻, Br⁻ or I⁻? Type its name or symbol.',{w:['i','iodide','i-','iodide ion']},'The best leaving groups are the weakest bases, and I⁻ is the weakest of these.'],
['leaving groups','Protonating the OH of an alcohol turns the leaving group into which molecule? Type its name or formula.',{w:['water','h2o']},'−OH₂⁺ leaves as neutral water, a weak base and a good leaving group. HO⁻ itself is a poor one.']],
g:[
['leaving groups,pka','The better of two leaving groups',()=>{let i=R(0,6),j=R(0,6);while(j===i)j=R(0,6);const w=LG[Math.min(i,j)],o=LG[Math.max(i,j)];
  return{q:`Which is the better leaving group, ${LG[i][0]} or ${LG[j][0]}? (Their conjugate acids, ${LG[i][1]} and ${LG[j][1]}, have pKa ${M(LG[i][2])} and ${M(LG[j][2])}.) Type its formula.`,a:{w:[w[0].replace('⁻','').replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).toLowerCase(),w[0].replace('⁻','-').replace(/[₀-₉]/g,d=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).toLowerCase(),...w.slice(3)],show:w[0]},
  ex:`A good leaving group is a weak base, and the conjugate base of a stronger acid is weaker. ${w[1]} (pKa ${M(w[2])}) is stronger than ${o[1]} (pKa ${M(o[2])}), so ${w[0]} leaves better.`}}]]},

{id:'9.5',t:'Factor 4: the solvent',
q:[
['solvent effects','Do polar aprotic solvents favour SN1 or SN2? Type sn1 or sn2.',{w:['sn2'],show:'SN2'},'They dissolve the nucleophile\'s counter-ion but leave the anion bare and reactive.'],
['solvent effects','Do polar protic solvents favour SN1 or SN2? Type sn1 or sn2.',{w:['sn1'],show:'SN1'},'They stabilise the carbocation and the leaving group by solvation, and hydrogen-bond to the nucleophile, slowing SN2.'],
['solvent effects','A protic solvent has a hydrogen bonded to what kind of atom? Type one word.',{w:['electronegative','an electronegative atom','oxygen or nitrogen','o or n','heteroatom','electronegative atom']},'An O–H or N–H bond, which can hydrogen-bond.']],
g:[
['solvent effects','Protic or aprotic',()=>{const c=pk([['water','protic'],['methanol','protic'],['ethanol','protic'],['acetic acid','protic'],['DMSO (dimethyl sulfoxide)','aprotic'],['DMF (dimethylformamide)','aprotic'],['acetone','aprotic'],['acetonitrile','aprotic'],['HMPA','aprotic']]);
  return{q:`Is ${c[0]} a polar protic or a polar aprotic solvent? Type protic or aprotic.`,a:{w:[c[1],'polar '+c[1]]},ex:c[1]==='protic'?'It has an O–H bond and can donate hydrogen bonds.':'It has no O–H or N–H bond, so it cannot donate a hydrogen bond.'}}],
['solvent effects,substitution mechanisms','Which mechanism a solvent favours',()=>{const c=pk([['DMSO','sn2'],['acetone','sn2'],['DMF','sn2'],['water','sn1'],['ethanol','sn1'],['methanol','sn1']]);
  return{q:`For a secondary alkyl bromide, does ${c[0]} as solvent favour SN1 or SN2? Type sn1 or sn2.`,a:{w:[c[2]||c[1]],show:c[1].toUpperCase()},ex:c[1]==='sn2'?`${c[0][0].toUpperCase()+c[0].slice(1)} is polar aprotic: it leaves the nucleophile unsolvated and reactive.`:`${c[0][0].toUpperCase()+c[0].slice(1)} is polar protic: it stabilises the carbocation.`}}]]},

{id:'9.6',t:'Using all four factors, and the lessons of substitution (9.6–9.7)',
q:[
['stereochemistry of substitution,r and s','(R)-2-Bromobutane reacts with NaI in acetone. What is the configuration of the 2-iodobutane formed? Type R or S.',{w:['s']},'SN2 with inversion. I takes the place of Br as the highest-priority group, so inverting the geometry turns R into S.'],
['stereochemistry of substitution','(S)-3-Bromo-3-methylhexane is left in water. Is the alcohol formed one enantiomer or racemic? Type one enantiomer or racemic.',{w:['racemic','racemic mixture','racemate']},'Tertiary substrate, weak nucleophile, protic solvent: SN1 through a flat carbocation.'],
['substitution mechanisms,predicting products','2-Bromo-2-methylpropane is dissolved in methanol. Name the substitution product.',NM('2-methoxy-2-methylpropane','tert-butyl methyl ether','methyl tert-butyl ether','mtbe'),'Solvolysis by SN1: the tert-butyl cation is caught by methanol, which then loses a proton.'],
['carbocation rearrangements,substitution mechanisms','2-Bromo-3-methylbutane is warmed in water. Name the major alcohol formed.',NM('2-methylbutan-2-ol','2-methyl-2-butanol'),'SN1: the secondary cation at C2 takes a hydride from C3 to become tertiary, and water attacks there.']],
g:[
['substitution mechanisms,solvent effects','SN1 or SN2 from all four factors',()=>{const c=pk([['bromomethane','NaCN','DMSO','sn2'],['1-bromopropane','NaI','acetone','sn2'],['2-bromopentane','NaN₃','DMF','sn2'],['2-iodobutane','NaSH','DMSO','sn2'],['2-bromo-2-methylbutane','CH₃OH','CH₃OH','sn1'],['2-chloro-2-methylpropane','H₂O','H₂O','sn1'],['3-bromo-3-ethylpentane','CH₃CH₂OH','CH₃CH₂OH','sn1'],['1-chloro-1-methylcyclopentane','H₂O','H₂O','sn1']]);
  const self=c[1]===c[2];
  return{q:`${c[0][0].toUpperCase()+c[0].slice(1)} reacts with ${c[1]}${self?' as solvent':` in ${c[2]}`}. Does the substitution go by SN1 or SN2? Type sn1 or sn2.`,a:{w:[c[3]],show:c[3].toUpperCase()},
  ex:c[3]==='sn2'?'An unhindered (methyl, primary or secondary) substrate, a strong nucleophile and a polar aprotic solvent: SN2.':'A tertiary substrate, a weak nucleophile and a polar protic solvent: SN1 (solvolysis).'}}]]});

// ---- Chapter 10: Elimination reactions ----
const RX=[['primary','NaOEt','sn2'],['secondary','NaOEt','e2'],['tertiary','NaOEt','e2'],['primary','t-BuOK','e2'],['secondary','t-BuOK','e2'],['tertiary','t-BuOK','e2'],['primary','NaI','sn2'],['secondary','NaI','sn2'],['primary','NaOH','sn2'],['secondary','NaOH','e2'],['tertiary','NaOH','e2'],['tertiary','H₂O with heat','sn1 and e1'],['tertiary','CH₃OH with heat','sn1 and e1'],['primary','DBU','e2'],['secondary','DBU','e2'],['tertiary','DBU','e2']];
SECS.push(
{id:'10.1',t:'The E2 mechanism and its regiochemistry (10.1–10.2)',
q:[
['e2 mechanism','How many curved arrows does an E2 step need?',{n:3},'The base takes the β proton, the C–H bond becomes the π bond, and the leaving group takes its pair.'],
['e2 mechanism,rate laws','What is the overall order of the E2 rate law?',{n:2},'rate = k[substrate][base]: one step, both partners in it.'],
['regiochemistry of elimination','Which rule says that a small strong base gives mainly the more substituted alkene? Type its name.',{w:['zaitsev','saytzeff','zaitsev rule','zaitsev s rule','saytzev']},'The more substituted alkene is the more stable one.'],
['regiochemistry of elimination,steric hindrance','With tert-butoxide, 2-bromo-2-methylbutane gives mainly the less substituted alkene. What is that product called, by its rule\'s name? Type one word.',{w:['hofmann','hofmann product','hoffmann']},'The bulky base takes the more exposed proton on the CH₃.'],
['regiochemistry of elimination','2-Bromo-2-methylbutane is treated with sodium ethoxide. Name the major alkene.',NM('2-methylbut-2-ene','2-methyl-2-butene'),'Ethoxide is small, so the Zaitsev (trisubstituted) alkene wins.']],
g:[
['regiochemistry of elimination','How many alkenes can form',()=>{const c=pk([['2-bromobutane',2],['2-bromo-2-methylbutane',2],['2-bromopropane',1],['bromoethane',1],['3-bromopentane',1],['2-bromo-2-methylpropane',1],['2-bromopentane',2],['1-bromo-1-methylcyclohexane',2],['2-bromo-3-methylbutane',2],['bromocyclohexane',1]]);
  return{q:`How many constitutionally different alkenes (ignoring E and Z) can E2 of ${c[0]} give?`,a:c[1],ex:`Count the different β carbons that carry a hydrogen: ${c[0]} has ${c[1]} kind${c[1]>1?'s':''}, so ${c[1]} alkene${c[1]>1?'s':''}.`}}]]},

{id:'10.3',t:'The stereochemistry of E2',
q:[
['e2 stereochemistry','In E2, the β hydrogen and the leaving group must be arranged how? Type anti-periplanar or syn-periplanar.',{w:['anti-periplanar','antiperiplanar','anti periplanar','anti','anti coplanar']},'The C–H and C–LG bonds must be parallel and on opposite sides so the orbitals line up.'],
['e2 stereochemistry,chair conformations','On a cyclohexane ring, E2 needs the leaving group in which position? Type axial or equatorial.',{w:['axial']},'Only trans-diaxial H and leaving group are anti-periplanar on a chair.'],
['e2 stereochemistry','When the β carbon has two hydrogens, E2 favours the more stable (E) alkene but can give both. Is the reaction then stereospecific or stereoselective? Type one.',{w:['stereoselective']},'With only one β hydrogen there is no choice and it is stereospecific.'],
['e2 stereochemistry,chair conformations','trans-1-Chloro-2-methylcyclohexane reacts with NaOEt. Which is the major product: 1-methylcyclohexene or 3-methylcyclohexene? Type its name.',NM('3-methylcyclohexene'),'Cl must be axial; then the methyl on C2 is axial too and the H on C2 is equatorial. Only C6 has an axial H anti to Cl.'],
['e2 stereochemistry','Does E2 of 3-bromopentane give mainly (E)-pent-2-ene or (Z)-pent-2-ene? Type E or Z.',{w:['e','trans']},'The β carbon has two H; the conformer that puts the ethyl and methyl apart reacts faster.']],
g:[]},

{id:'10.4',t:'The E1 mechanism: its regiochemistry and stereochemistry (10.4–10.6)',
q:[
['e1 mechanism','How many steps does an E1 reaction have at its core?',{n:2},'Loss of the leaving group to a carbocation, then removal of a β proton.'],
['e1 mechanism,rate laws','What is the overall order of the E1 rate law?',{n:1},'rate = k[substrate]; the base is not in the slow step.'],
['e1 mechanism,regiochemistry of elimination','Can E1 be made to give the Hofmann product by using a bulky base? Type yes or no.',{w:['no']},'The base acts after the slow step on a free carbocation; E1 gives the Zaitsev product.'],
['e1 mechanism','What intermediate forms in E1? Type its name.',{w:['carbocation','a carbocation','carbocation intermediate','carbonium ion']},'The same intermediate as in SN1, so the two compete.'],
['e1 mechanism,dehydration','2-Methylbutan-2-ol is heated with H₂SO₄. Name the major alkene.',NM('2-methylbut-2-ene','2-methyl-2-butene'),'Protonated OH leaves as water, giving a tertiary cation; losing a β proton toward the most substituted alkene gives the trisubstituted product.'],
['e1 mechanism,e2 stereochemistry','Does E1 need the β hydrogen and leaving group to be anti-periplanar? Type yes or no.',{w:['no']},'The leaving group has already gone when the proton is removed.']],
g:[]},

{id:'10.7',t:'Substitution versus elimination, and the function of the reagent (10.7–10.8)',
q:[
['substitution versus elimination','Does heat favour substitution or elimination? Type one.',{w:['elimination']},'Elimination makes more molecules, so its ΔS is larger and −TΔS matters more at high T.'],
['reagent function','Klein sorts reagents into four groups: nucleophile only, base only, strong nucleophile and strong base, and which fourth? Type it.',{w:['weak nucleophile and weak base','weak nucleophile weak base','weak base and weak nucleophile','weak both','both weak','weak']},'Water and alcohols are weak at both.'],
['reagent function','Is water a strong nucleophile, a strong base, both strong, or weak at both? Type strong nucleophile, strong base, both or weak.',{w:['weak','weak at both','weak both','weak nucleophile and weak base']},'Neutral water is a weak nucleophile and a weak base.'],
['substitution versus elimination','Is a strong base more likely to give substitution or elimination with a tertiary halide? Type one.',{w:['elimination','e2']},'Substitution by SN2 is blocked; the base takes a β proton.']],
g:[
['reagent function,basicity and nucleophilicity','Classifying a reagent',()=>{const c=pk([['NaI','strong nucleophile'],['NaBr','strong nucleophile'],['NaSH','strong nucleophile'],['NaH','strong base'],['DBU','strong base'],['t-BuOK','strong base'],['NaOH','both'],['NaOCH₃','both'],['NaOCH₂CH₃','both'],['H₂O','weak'],['CH₃OH','weak'],['CH₃CH₂OH','weak']]);
  return{q:`Which of Klein's groups does ${c[0]} belong to? Type strong nucleophile, strong base, both or weak.`,a:{w:[c[1],...(c[1]==='both'?['strong both','strong nucleophile and strong base']:c[1]==='weak'?['weak both','weak nucleophile and weak base']:[c[1].replace('strong ','')])]},
  ex:{'strong nucleophile':'A polarisable or soft anion that is a weak base: it substitutes.','strong base':'A strong base that is a poor nucleophile (no polarisability, or bulky): it eliminates.',both:'A small, strongly basic alkoxide or hydroxide: both strong.',weak:'A neutral O–H compound: weak nucleophile and weak base.'}[c[1]]}}]]},

{id:'10.9',t:'Identifying the mechanisms and predicting the products (10.9–10.10)',
q:[
['predicting products,regiochemistry of elimination','2-Bromo-2-methylpropane reacts with sodium ethoxide. Name the major product.',NM('2-methylpropene','2-methylprop-1-ene','isobutylene','isobutene'),'Tertiary substrate with a strong base: E2.'],
['predicting products,substitution mechanisms','1-Bromobutane reacts with sodium ethoxide. Name the major product.',NM('1-ethoxybutane','butyl ethyl ether','ethyl butyl ether'),'Primary substrate with a strong, unhindered nucleophile: SN2 wins.'],
['predicting products,substitution mechanisms','2-Bromopropane reacts with sodium iodide in acetone. Name the product.',NM('2-iodopropane','isopropyl iodide'),'Iodide is a nucleophile only: SN2 at the secondary carbon.'],
['predicting products,regiochemistry of elimination','Bromocyclohexane is heated with DBU. Name the product.',{w:['cyclohexene']},'DBU is a base only: E2.'],
['predicting products,regiochemistry of elimination','1-Bromobutane reacts with potassium tert-butoxide. Name the major product.',NM('but-1-ene','1-butene'),'The bulky base cannot reach the carbon and takes a β proton: E2.']],
g:[
['identifying mechanisms','Which mechanism wins',()=>{const c=pk(RX);return{q:`A ${c[0]} alkyl bromide is treated with ${c[1]}. Which mechanism gives the major product? Type sn1, sn2, e1, e2, or sn1 and e1.`,a:{w:c[2]==='sn1 and e1'?['sn1 and e1','e1 and sn1','sn1 e1','e1 sn1','both sn1 and e1']:[c[2]],show:c[2].toUpperCase().replace(' AND ',' and ')},
  ex:`${c[1]} is ${{NaOEt:'strong at both',NaOH:'strong at both','t-BuOK':'a strong, bulky base',DBU:'a strong base only',NaI:'a nucleophile only','H₂O with heat':'weak at both','CH₃OH with heat':'weak at both'}[c[1]]}. With a ${c[0]} substrate: ${c[2].toUpperCase().replace(' AND ',' and ')}.`}}]]});

// ---- Chapter 11: Addition reactions ----
SECS.push(
{id:'11.1',t:'Terminology for regiochemistry and stereochemistry (11.1–11.2)',
q:[
['addition regiochemistry','HBr adds to propene so that H goes to the carbon that already has more hydrogens. What is this regiochemistry called? Type its name.',{w:['markovnikov','markovnikov addition','markownikoff']},'The H goes where it leaves the more stable carbocation.'],
['addition regiochemistry','Hydroboration-oxidation puts the OH on the less substituted carbon. What is this regiochemistry called? Type its name.',{w:['anti-markovnikov','anti markovnikov','antimarkovnikov']},'The opposite of Markovnikov.'],
['addition stereochemistry','Two groups added to the same face of a C=C: what is that called? Type syn or anti.',{w:['syn','syn addition']},'Anti addition puts them on opposite faces.'],
['addition regiochemistry,hydrohalogenation','In the Markovnikov addition of HBr to propene, CH₂=CH–CH₃, which carbon does the Br end up on? Type 1, 2 or 3.',{n:2},'H goes to C1, which already has two H; Br goes to C2.'],
['addition stereochemistry,enantiomers','An achiral alkene reacts with an achiral reagent and one new stereocenter forms. Is the product one enantiomer or racemic? Type one enantiomer or racemic.',{w:['racemic','racemic mixture','racemate']},'Nothing distinguishes the two faces, so both are attacked equally.']],
g:[]},

{id:'11.3',t:'Adding H and H',
q:[
['hydrogenation,addition stereochemistry','Is catalytic hydrogenation a syn or an anti addition? Type syn or anti.',{w:['syn']},'Both hydrogens are delivered from the metal surface to one face.'],
['hydrogenation','Name the product of hydrogenating but-2-ene over Pt.',{w:['butane','n-butane']},'Each carbon of the C=C gains an H.'],
['hydrogenation,cis and trans','1,2-Dimethylcyclohexene is hydrogenated over Pt. Is the product cis- or trans-1,2-dimethylcyclohexane? Type cis or trans.',{w:['cis']},'Syn addition puts both new H on one face, which pushes both methyls to the other face together.'],
['hydrogenation','Name a metal catalyst commonly used for hydrogenation. Type its name or symbol.',{w:['pt','platinum','pd','palladium','ni','nickel','raney nickel']},'Pt, Pd and Ni are the usual three.']],
g:[
['hydrogenation,degree of unsaturation','Moles of H₂ taken up',()=>{const c=pk([['hex-1-ene',1],['buta-1,3-diene',2],['hex-1-yne',2],['cyclohexene',1],['cycloocta-1,5-diene',2],['limonene (two C=C)',2],['pent-1-en-4-yne',3],['β-carotene (eleven C=C)',11]]);
  return{q:`Under conditions that reduce every C=C and C≡C (but no ring), how many moles of H₂ does one mole of ${c[0]} take up?`,a:c[1],ex:'One H₂ per C=C, two per C≡C. Rings stay.'}}]]},

{id:'11.4',t:'Adding H and X: Markovnikov, and H and Br anti-Markovnikov (11.4–11.5)',
q:[
['hydrohalogenation','Propene reacts with HBr. Name the major product.',NM('2-bromopropane','isopropyl bromide'),'H goes to C1, leaving the secondary carbocation at C2, which Br⁻ attacks.'],
['hydrohalogenation,radical addition','Propene reacts with HBr in the presence of peroxides (ROOR). Name the major product.',NM('1-bromopropane','propyl bromide','n-propyl bromide'),'A radical chain: Br· adds to C1 to give the more stable secondary radical.'],
['hydrohalogenation,carbocation rearrangements','3-Methylbut-1-ene reacts with HCl. Name the major product.',NM('2-chloro-2-methylbutane'),'The secondary carbocation at C2 takes a hydride from C3 to become tertiary; Cl⁻ attacks there.'],
['radical addition','Does the peroxide (anti-Markovnikov) method also work for HCl? Type yes or no.',{w:['no']},'Only HBr has both radical chain steps fast enough.'],
['hydrohalogenation','What intermediate forms in the Markovnikov addition of HBr to an alkene? Type its name.',{w:['carbocation','a carbocation']},'The proton adds first, giving the more stable carbocation.']],
g:[]},

{id:'11.6',t:'Adding H and OH: Markovnikov and anti-Markovnikov (11.6–11.7)',
q:[
['hydration','Propene reacts with dilute H₂SO₄ in water. Name the major product.',NM('propan-2-ol','2-propanol','isopropyl alcohol','isopropanol'),'Acid-catalysed hydration is Markovnikov: OH on the more substituted carbon.'],
['hydroboration','Propene undergoes hydroboration-oxidation (BH₃·THF, then H₂O₂, NaOH). Name the product.',NM('propan-1-ol','1-propanol','n-propanol','propyl alcohol'),'Anti-Markovnikov: boron, and then OH, goes to the less substituted carbon.'],
['hydroboration,addition stereochemistry','Hydroboration-oxidation adds H and OH syn or anti? Type syn or anti.',{w:['syn']},'B and H add together across one face; oxidation replaces B with OH in the same position.'],
['oxymercuration,carbocation rearrangements','Oxymercuration-demercuration gives Markovnikov alcohols but avoids what, which acid-catalysed hydration can suffer? Type one word.',{w:['rearrangements','rearrangement','carbocation rearrangements','rearranging']},'It goes through a mercurinium ion, not a free carbocation.'],
['hydration,carbocation rearrangements','3,3-Dimethylbut-1-ene reacts with H₃O⁺. Name the major alcohol.',NM('2,3-dimethylbutan-2-ol','2,3-dimethyl-2-butanol'),'The secondary cation at C2 takes a methyl from C3, giving a tertiary cation; water attacks there.']],
g:[]},

{id:'11.8',t:'Synthesis techniques, and adding X₂, OH and OH, and oxidative cleavage (11.8–11.12)',
q:[
['halogenation,addition stereochemistry','Br₂ adds to an alkene syn or anti? Type syn or anti.',{w:['anti']},'The bromonium ion is opened from the back by Br⁻.'],
['halogenation,meso compounds','cis-But-2-ene reacts with Br₂. Is the 2,3-dibromobutane formed meso or racemic? Type meso or racemic.',{w:['racemic','racemic mixture']},'Anti addition to a cis alkene gives the (R,R)/(S,S) pair. Anti addition to trans gives meso.'],
['dihydroxylation,meso compounds','cis-But-2-ene reacts with OsO₄, then NaHSO₃. Is the butane-2,3-diol meso or racemic? Type meso or racemic.',{w:['meso']},'Syn addition to a cis alkene gives the meso diol.'],
['dihydroxylation,addition stereochemistry','An alkene is turned into an epoxide with a peroxy acid, then opened with H₃O⁺. Are the two OH groups added syn or anti overall? Type syn or anti.',{w:['anti']},'Water opens the protonated epoxide from the back.'],
['ozonolysis','Ozonolysis of 2-methylbut-2-ene (O₃, then DMS) gives acetone and which aldehyde? Type its name.',{w:['acetaldehyde','ethanal']},'Cutting the C=C gives (CH₃)₂C=O from one side and CH₃CHO from the other.'],
['ozonolysis','Ozonolysis of cyclohexene gives a single product. How many carbons does it have?',{n:6},'The ring opens: OHC–(CH₂)₄–CHO, hexanedial. No carbon is lost.'],
['synthesis,radical addition','To move Br from C2 of 2-bromopropane to C1, eliminate with t-BuOK, then add HBr in the presence of what? Type one word.',{w:['peroxides','peroxide','roor','a peroxide']},'Elimination to propene, then anti-Markovnikov addition of HBr with ROOR.']],
g:[]});

// ---- Final exam: new problems on every chapter, none of them in a quiz ----
const FIN={q:[
['molecular formulas,bond-line drawings','A bond-line drawing shows a pentagon with one line sticking out of one corner. Give its molecular formula as C, H (the numbers of carbons and hydrogens).',{l:[6,12]},'Five ring carbons plus the methyl: methylcyclopentane, C₆H₁₂ (one ring, so 2·6 + 2 − 2 = 12).'],
['formal charge','In the cyanide ion, drawn [:C≡N:]⁻ with one lone pair on each atom, which atom carries the negative formal charge? Type the element.',{w:['carbon','c']},'Carbon: 4 − (2 + 3) = −1. Nitrogen: 5 − (2 + 3) = 0.'],
['lone pairs','Count every lone pair in nitromethane, CH₃NO₂, drawn with one N=O and one N–O⁻.',{n:5},'Two on the doubly bonded O, three on O⁻, none on N⁺ (four bonds) or on carbon.'],
['resonance,delocalization','In the resonance hybrid of the allyl cation, what fraction of a positive charge sits on each end carbon? Give a number.',{n:0.5,show:'1/2'},'Two equivalent structures put the whole charge on one end or the other, so each end has half.'],
['major resonance contributor,acidity and resonance','In the phenoxide ion, which carries the larger share of the negative charge: the oxygen or a ring carbon? Type oxygen or carbon.',{w:['oxygen','the oxygen','o']},'The structure with the charge on electronegative oxygen contributes most, though the ring carbons share some.'],
['ario,acidity trends','Of CH₃CH₂OH, CH₃COOH, CF₃COOH and CH₃CH₃, which is the weakest acid? Type its formula.',{w:['ch3ch3','c2h6','ethane']},'Its conjugate base has the charge on carbon, with no resonance and no induction to help.'],
['acid-base equilibrium','Ethanol has pKa 16. H₂ (the conjugate acid of hydride) has pKa 35 and H₂CO₃ (the conjugate acid of bicarbonate) has pKa 6.4. Which base deprotonates ethanol almost completely: NaH or NaHCO₃? Type its formula.',{w:['nah','sodium hydride']},'With NaH the products side has the weaker acid (H₂, pKa 35): K ≈ 10<sup>19</sup>. With NaHCO₃, K ≈ 10<sup>−9.6</sup>.'],
['hybridization','How many sp² carbons does acrylonitrile, CH₂=CH–C≡N, have?',{n:2},'The two alkene carbons. The nitrile carbon is sp.'],
['bond angles,molecular shape','What is the C=C=C angle in allene, H₂C=C=CH₂, in degrees?',{n:180,tol:.5},'The central carbon makes two π bonds and is sp: linear.'],
['numbering,nomenclature','Name (CH₃)₂CHCH₂CH(CH₃)₂.',NM('2,4-dimethylpentane'),'A five-carbon chain with methyls on C2 and C4 from either end.'],
['e and z,cahn-ingold-prelog priority','In 2-chlorobut-2-ene, CH₃CH=C(Cl)CH₃, the two CH₃ groups are on the same side of the double bond. Is it E or Z? Type E or Z.',{w:['e']},'On C3, CH₃ outranks H; on C2, Cl outranks CH₃. So the priority groups are the CH₃ on C3 and the Cl on C2, which are on opposite sides: E.'],
['chair stability,cis and trans','In the dominant chair of cis-1-tert-butyl-4-methylcyclohexane, is the methyl axial or equatorial? Type axial or equatorial.',{w:['axial']},'Cis-1,4 has one group axial and one equatorial; the tert-butyl takes the equatorial position.'],
['stereoisomer counts','Draw every stereoisomer of 3-bromobutan-2-ol, CH₃CH(OH)CH(Br)CH₃. How many are there?',{n:4},'Two stereocenters with different groups, so no meso form: 2² = 4.'],
['stereoisomer relationships,meso compounds','How are (2R,3R)-tartaric acid and meso-tartaric acid related? Type enantiomers, diastereomers or identical.',{w:['diastereomers','diastereomer']},'They are stereoisomers but not mirror images.'],
['fischer projections,r and s','In a Fischer projection, the lowest-priority group is on a horizontal line and 1 → 2 → 3 runs clockwise. R or S? Type R or S.',{w:['s']},'Horizontal groups point toward you, so the drawn sense must be reversed: S.'],
['basicity and nucleophilicity,polarizability','In methanol, which is the stronger nucleophile, CH₃S⁻ or CH₃O⁻? Type its formula.',{w:['ch3s','ch3s-','methanethiolate','thiolate']},'Sulfur is larger and more polarisable, and less tightly solvated, though CH₃O⁻ is the stronger base.'],
['arrow-pushing patterns,curved arrows','Count the curved arrows in the whole mechanism of tert-butyl bromide with water to tert-butanol, including the last proton transfer.',{n:4},'Loss of the leaving group (1), attack by water (1), proton transfer from the oxonium ion (2).'],
['carbocation rearrangements','The cation (CH₃)₃C–C⁺H–CH₂CH₃ can rearrange by a hydride shift from the CH₂ or a methyl shift from the quaternary carbon. Which gives a more stable cation? Type hydride or methyl.',{w:['methyl','methyl shift','1,2-methyl shift']},'The hydride shift gives another secondary cation; the methyl shift leaves a tertiary cation where the quaternary carbon was.'],
['stereochemistry of substitution,r and s','(S)-2-Bromopentane reacts with NaCN in DMSO. What is the configuration of the nitrile formed? Type R or S.',{w:['r']},'SN2 with inversion, and CN takes Br\'s place as the highest priority (C with N, N, N beats the propyl\'s C with C, H, H), so S becomes R.'],
['leaving groups,substitution mechanisms','Which reacts faster by SN1 in water: 2-bromo-2-methylpropane or 2-iodo-2-methylpropane? Type its name.',NM('2-iodo-2-methylpropane','tert-butyl iodide'),'Same carbocation; iodide is the better leaving group, so the slow step is faster.'],
['regiochemistry of elimination','In 2-bromo-2-methylbutane, how many hydrogens in all sit on β carbons (carbons next to the C–Br carbon)?',{n:8},'Three β carbons: C1 (3 H), the 2-methyl group (3 H) and C3 (2 H).'],
['identifying mechanisms','2-Bromo-2-methylbutane is heated in ethanol with no other reagent. Which mechanisms compete? Type sn1 and e1, sn2, or e2.',{w:['sn1 and e1','e1 and sn1','sn1 e1','e1 sn1','both sn1 and e1']},'Tertiary substrate and a reagent that is weak at both: a carbocation forms and is caught or loses a proton.'],
['e2 stereochemistry,chair conformations','cis- or trans-1-Bromo-4-tert-butylcyclohexane: which undergoes E2 with NaOEt much faster? Type cis or trans.',{w:['cis']},'The tert-butyl group stays equatorial. In the cis isomer that leaves Br axial, anti-periplanar to two axial β hydrogens.'],
['hydrohalogenation','1-Methylcyclohexene reacts with HBr. Name the major product.',NM('1-bromo-1-methylcyclohexane'),'Markovnikov: H adds to C2, leaving the tertiary cation at C1.'],
['hydroboration,addition stereochemistry','1-Methylcyclohexene undergoes hydroboration-oxidation to 2-methylcyclohexan-1-ol. Are the OH and CH₃ cis or trans in the product? Type cis or trans.',{w:['trans']},'H adds to C1 (the methyl carbon) and OH to C2, both on the same face. The methyl on C1 is pushed to the other face, opposite the OH.'],
['halogenation,addition stereochemistry','Cyclohexene reacts with Br₂ in water. Is the bromohydrin formed cis or trans? Type cis or trans.',{w:['trans']},'Water opens the bromonium ion from the back: anti addition of Br and OH.'],
['ozonolysis','Which alkene gives acetone as its only product on ozonolysis? Name it.',NM('2,3-dimethylbut-2-ene','2,3-dimethyl-2-butene','tetramethylethylene'),'Each half of the C=C must be (CH₃)₂C=: (CH₃)₂C=C(CH₃)₂.'],
['hydrogenation,degree of unsaturation','A compound C₁₀H₁₆ has two rings. How many moles of H₂ does a mole of it take up when every C=C is reduced?',{n:1},'Degree of unsaturation (2·10 + 2 − 16)/2 = 3. Two are rings, so one C=C.']],
g:[
['implied hydrogens,molecular formulas','Hydrogens of a chain with one double bond',()=>{const n=R(3,10);return{q:`A bond-line drawing shows an unbranched chain of ${n} carbons with one C=C somewhere in it and no rings. How many hydrogen atoms does the molecule have?`,a:2*n,ex:`An alkane of ${n} carbons has ${2*n+2} H; one π bond removes two: ${2*n}.`}}],
['acid-base equilibrium,pka','The pKa that gives a chosen K with hydroxide',()=>{const n=R(-4,8);return{q:`An acid HA reacts with hydroxide: HA + HO⁻ ⇌ A⁻ + H₂O. Water has pKa 15.7. What pKa must HA have for K to be 10<sup>${M(n)}</sup>? Give a number.`,a:{n:+(15.7-n).toFixed(1),tol:.01},ex:`K = 10<sup>pKa(H₂O) − pKa(HA)</sup>, so pKa(HA) = 15.7 − (${M(n)}) = ${M(+(15.7-n).toFixed(1))}.`}}],
['degree of unsaturation,molecular formulas','Hydrogens from rings and π bonds',()=>{const n=R(5,12),r=R(1,2),p=R(0,2);return{q:`A hydrocarbon has ${n} carbons, ${r} ring${r>1?'s':''} and ${p} C=C bond${p===1?'':'s'}, and nothing else unsaturated. How many hydrogens does it have?`,a:2*n+2-2*(r+p),ex:`Each ring or π bond removes two H from 2n + 2: ${2*n+2} − 2 × ${r+p} = ${2*n+2-2*(r+p)}.`}}],
['butane conformations,equilibrium constant','Gauche to anti ratio',()=>{const E=pk([3.8,3.6,4.0,3.4]),T=pk([298,273,350,400]),r=Math.exp(-E*1000/(8.314*T));return{q:`A gauche conformer of butane lies ${E} kJ/mol above anti. At ${T} K, what is the ratio of one gauche conformer to the anti conformer? Use R = 8.314 J/(mol·K) and give 3 decimal places.`,a:{n:r,tol:.0015},ex:`ratio = e<sup>−ΔE/RT</sup> = e<sup>−${E*1000}/(8.314 × ${T})</sup> = ${r.toFixed(3)}.`}}],
['chair stability,equilibrium constant','Axial cost from a measured ratio',()=>{const p=pk([70,75,80,85,90,95,97,99]),K=p/(100-p),G=8.314*298*Math.log(K)/1000;return{q:`At 298 K a monosubstituted cyclohexane is ${p}% equatorial. How much higher in energy is the axial chair, in kJ/mol? Use R = 8.314 J/(mol·K) and give 2 decimal places.`,a:{n:G,tol:.006},ex:`K = ${p}/${100-p} = ${K.toFixed(3)}, ΔG = RT ln K = 8.314 × 298 × ln ${K.toFixed(3)} = ${G.toFixed(2)} kJ/mol.`}}],
['enantiomeric excess,optical activity','Rotation of a weighed mixture',()=>{const s=R(10,80),x=R(3,9),y=R(1,x-1),v=s*(x-y)/(x+y);return{q:`Pure (R)-X has specific rotation +${s}°. A sample is made from ${x} g of (R)-X and ${y} g of (S)-X. What is the specific rotation of the mixture, in degrees? Give 2 decimal places.`,a:{n:v,tol:.006},ex:`ee = (${x} − ${y})/(${x} + ${y}) = ${((x-y)/(x+y)).toFixed(4)}, so [α] = ${s} × ${((x-y)/(x+y)).toFixed(4)} = ${v.toFixed(2)}°.`}}],
['rate laws,substitution mechanisms','New rate from an old one',()=>{const m=pk(['SN1','SN2']),r0=R(2,9),a=pk([0.1,0.2,0.4]),b=pk([0.1,0.2,0.5]),fa=pk([0.5,2,3]),fb=pk([0.5,2,3]),r=m==='SN2'?r0*fa*fb:r0*fa;
  return{q:`An ${m} reaction runs at ${r0} × 10<sup>−4</sup> M/s with [substrate] = ${a} M and [nucleophile] = ${b} M. What is the rate with [substrate] = ${+(a*fa).toFixed(2)} M and [nucleophile] = ${+(b*fb).toFixed(2)} M? Give it in units of 10<sup>−4</sup> M/s.`,a:{n:r,tol:.01},ex:m==='SN2'?`Rate ∝ [substrate][Nu]: ${r0} × ${fa} × ${fb} = ${r}.`:`Rate ∝ [substrate] only: ${r0} × ${fa} = ${r}.`}}]]};

course('org',{fresh:1,chs:{1:'Bond-line drawings',2:'Resonance',3:'Acid-base reactions',4:'Geometry',5:'Nomenclature',6:'Conformations',7:'Configurations',8:'Mechanisms',9:'Substitution reactions',10:'Elimination reactions',11:'Addition reactions'},secs:SECS,fin:FIN});}
