// Acids, bases, buffers, by the sections of OpenStax Chemistry 2e, chapters 14 (acid-base equilibria)
// and 15 (equilibria of other reaction classes). All at 25 °C (K<sub>w</sub> = 1.0 × 10⁻¹⁴) unless a problem says otherwise.
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Generated problems show every constant they use, so the key is computed from the numbers on the screen.
{const SECS=[];
const MN=x=>String(x).replace(/-/g,'−');
const sf=(x,d=3)=>{if(!x)return'0';const a=Math.abs(x);if(a<1e-3||a>=1e5){let e=Math.floor(Math.log10(a)),m=+(x/10**e).toFixed(d-1);if(Math.abs(m)>=10){m/=10;e++}return MN(m.toFixed(d-1))+' × 10<sup>'+MN(e)+'</sup>'}return MN(+x.toPrecision(d))};
const rd=(x,d=3)=>+(+x).toPrecision(d);
const K=(x,p=.01,d=3)=>({n:x,tol:Math.abs(x)*p,show:sf(x,d)});
const PH=x=>({n:x,tol:.02,show:MN(x.toFixed(2))});
const SM=' Powers of ten can be typed like 2.5e-4.';
const pick=a=>a[R(0,a.length-1)];
const lg=Math.log10,Kw=1e-14;
// a small number m × 10^−e with m to 2 significant figures
const small=(lo,hi)=>rd(R(10,99)/10*10**-R(lo,hi),2);
// x for x²/(c − x) = k, solved exactly
const wk=(k,c)=>(-k+Math.sqrt(k*k+4*k*c))/2;
// weak acids: name, formula, conjugate base, Ka
const ACIDS=[['acetic acid','CH₃COOH','CH₃COO⁻',1.8e-5],['formic acid','HCOOH','HCOO⁻',1.8e-4],['benzoic acid','C₆H₅COOH','C₆H₅COO⁻',6.3e-5],
 ['hypochlorous acid','HClO','ClO⁻',2.9e-8],['hydrocyanic acid','HCN','CN⁻',4.9e-10],['hydrofluoric acid','HF','F⁻',6.8e-4],['nitrous acid','HNO₂','NO₂⁻',4.6e-4]];
const WA=ACIDS.filter(a=>a[3]<2e-4);  // weak enough that x is small at 0.1 M and up
// sodium salts of those acids
const SALT={'CH₃COO⁻':'sodium acetate, NaCH₃COO','HCOO⁻':'sodium formate, NaHCOO','C₆H₅COO⁻':'sodium benzoate, NaC₆H₅COO','ClO⁻':'sodium hypochlorite, NaClO','CN⁻':'sodium cyanide, NaCN','F⁻':'sodium fluoride, NaF','NO₂⁻':'sodium nitrite, NaNO₂'};
// weak bases: name, formula, conjugate acid, its chloride, Kb
const BASES=[['ammonia','NH₃','NH₄⁺','NH₄Cl',1.8e-5],['methylamine','CH₃NH₂','CH₃NH₃⁺','CH₃NH₃Cl',4.4e-4],['pyridine','C₅H₅N','C₅H₅NH⁺','C₅H₅NHCl',1.7e-9],['aniline','C₆H₅NH₂','C₆H₅NH₃⁺','C₆H₅NH₃Cl',4.3e-10]];
// salts for solubility: formula, cation count, anion count, Ksp, molar mass
const SOL=[['AgCl',1,1,1.6e-10,143.32],['AgBr',1,1,5.0e-13,187.77],['BaSO₄',1,1,1.1e-10,233.39],['CaF₂',1,2,3.9e-11,78.07],['PbI₂',1,2,1.4e-8,461.0],['Ag₂CrO₄',2,1,9.0e-12,331.73],['Ag₃PO₄',3,1,1.8e-18,418.58],['Mg(OH)₂',1,2,8.9e-12,58.32]];
const kspOf=(a,b,s)=>(a*s)**a*(b*s)**b;
const kspTxt=(a,b)=>`(${a>1?a:''}s)${a>1?'<sup>'+a+'</sup>':''}(${b>1?b:''}s)${b>1?'<sup>'+b+'</sup>':''}`;
const solOf=(a,b,k)=>(k/(a**a*b**b))**(1/(a+b));
const ACID={w:['acidic','acid']},BASIC={w:['basic','base','alkaline']},NEUT={w:['neutral']};

// ---- Chapter 14: Acid-base equilibria ----
SECS.push(
{id:'14.1',t:'Brønsted-Lowry acids and bases',
q:[
['conjugate pairs,bronsted-lowry acids','What is the conjugate acid of NH₃? Type its formula, such as NH4+.',{w:['nh4+','nh4','ammonium','ammonium ion']},'Adding a proton (H⁺) to NH₃ gives NH₄⁺.'],
['conjugate pairs,bronsted-lowry acids','What is the conjugate base of HSO₄⁻? Type its formula, such as SO4 2-.',{w:['so4 2-','so42-','so4-2','so4 -2','so4 2','so4','sulfate','sulfate ion']},'Removing a proton from HSO₄⁻ leaves SO₄²⁻.'],
['bronsted-lowry acids','In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, which reactant acts as the Brønsted-Lowry acid? Type its formula.',{w:['h2o','water']},'Water gives a proton to ammonia and becomes OH⁻.'],
['amphiprotic,bronsted-lowry acids','A species such as HCO₃⁻ or H₂O that can either donate or accept a proton is called what? One word.',{w:['amphiprotic','amphoteric']},'HCO₃⁻ can lose a proton (to CO₃²⁻) or gain one (to H₂CO₃).']],
g:[
['water autoionization','Hydroxide from hydronium',()=>{const h=small(1,13),o=Kw/h;
  return{q:`At 25 °C, a solution has [H₃O⁺] = ${sf(h,2)} M. What is [OH⁻], in M?${SM}`,a:K(o),ex:`[H₃O⁺][OH⁻] = K<sub>w</sub> = 1.0 × 10<sup>−14</sup>, so [OH⁻] = 1.0 × 10<sup>−14</sup>/${sf(h,2)} = ${sf(o)} M.`}}],
['water autoionization','Neutral water at another temperature',()=>{const[T,k]=pick([[0,1.14e-15],[10,2.92e-15],[37,2.42e-14],[50,5.47e-14],[100,5.13e-13]]),h=Math.sqrt(k);
  return{q:`At ${T} °C, K<sub>w</sub> = ${sf(k)}. What is [H₃O⁺] in pure water at this temperature, in M?${SM}`,a:K(h),ex:`Pure water has [H₃O⁺] = [OH⁻], so [H₃O⁺]<sup>2</sup> = K<sub>w</sub> and [H₃O⁺] = √(${sf(k)}) = ${sf(h)} M. It is still neutral.`}}]]},

{id:'14.2',t:'pH and pOH',
q:[
['pH,logarithms','How many times higher is [H₃O⁺] in a solution of pH 3 than in one of pH 5?',{n:100},'pH is −log[H₃O⁺], so each unit is a factor of 10: two units is a factor of 100.','acd-z00rry'],
['pOH,pH','At 25 °C a solution has pH 4.25. What is its pOH?',{n:9.75,tol:.005},'pH + pOH = 14.00, so pOH = 14.00 − 4.25 = 9.75.']],
g:[
['pH,logarithms','pH of a strong acid',()=>{const n=R(1,5);return{q:`Find the pH of a ${(10**-n).toFixed(n)} M solution of HCl.`,a:n,ex:`HCl ionizes fully, so [H₃O⁺] = 10<sup>−${n}</sup> M and pH = ${n}.`}}],
['pH,logarithms','pH from hydronium concentration',()=>{const h=small(1,12),p=-lg(h);
  return{q:`A solution has [H₃O⁺] = ${sf(h,2)} M. What is its pH? Give 2 decimal places.`,a:PH(p),ex:`pH = −log(${sf(h,2)}) = ${p.toFixed(2)}.`}}],
['pH,logarithms','Hydronium from pH',()=>{const p=R(100,1300)/100,h=10**-p;
  return{q:`A solution has pH ${p.toFixed(2)}. What is [H₃O⁺], in M?${SM}`,a:K(h,.02),ex:`[H₃O⁺] = 10<sup>−pH</sup> = 10<sup>−${p.toFixed(2)}</sup> = ${sf(h)} M.`}}],
['pOH,pH','pH of a strong base',()=>{const[b,n]=pick([['NaOH',1],['KOH',1],['Ba(OH)₂',2],['Sr(OH)₂',2]]),c=small(2,4),o=n*c,p=14+lg(o);
  return{q:`What is the pH of a ${sf(c,2)} M solution of ${b} at 25 °C? Give 2 decimal places.`,a:PH(p),ex:`${b} dissociates fully${n>1?', giving 2 OH⁻ each':''}: [OH⁻] = ${sf(o)} M, pOH = ${(-lg(o)).toFixed(2)}, pH = 14.00 − ${(-lg(o)).toFixed(2)} = ${p.toFixed(2)}.`}}]]},

{id:'14.3',t:'Relative strengths of acids and bases',
q:[
['acid strength,percent ionization','A weak acid ionizes only partly. A 0.10 M solution of a weak acid HA is 1.3% ionized. What is [H₃O⁺], in M?'+SM,K(.0013),'Only 1.3% of the 0.10 M of HA has given up its proton: 0.013 × 0.10 = 1.3 × 10<sup>−3</sup> M. A weak acid can be concentrated; weak means partly ionized.','acd-11ddvzi'],
['acid strength,conjugate pairs','HCl is a strong acid, with K<sub>a</sub> ≈ 1 × 10<sup>6</sup>. Using K<sub>a</sub>K<sub>b</sub> = K<sub>w</sub>, what is K<sub>b</sub> of its conjugate base Cl⁻ at 25 °C?'+SM,K(1e-20),'K<sub>b</sub> = 1.0 × 10<sup>−14</sup>/(1 × 10<sup>6</sup>) = 1 × 10<sup>−20</sup>. The conjugate base of a strong acid is far too weak to act as a base in water.','acd-kef1yd']],
g:[
['conjugate pairs,acid strength','Kb from Ka',()=>{const[n,f,b,ka]=pick(ACIDS),kb=Kw/ka;
  return{q:`${n[0].toUpperCase()+n.slice(1)}, ${f}, has K<sub>a</sub> = ${sf(ka,2)}. What is K<sub>b</sub> of its conjugate base ${b} at 25 °C?${SM}`,a:K(kb),ex:`K<sub>a</sub>K<sub>b</sub> = K<sub>w</sub>, so K<sub>b</sub> = 1.0 × 10<sup>−14</sup>/${sf(ka,2)} = ${sf(kb)}. The weaker the acid, the stronger its conjugate base.`}}],
['weak acids,pH','pH of a weak acid',()=>{const[n,f,,ka]=pick(WA),c=R(10,100)/100,x=wk(ka,c);
  return{q:`What is the pH of a ${c.toFixed(2)} M solution of ${n}, ${f} (K<sub>a</sub> = ${sf(ka,2)})? Give 2 decimal places.`,a:PH(-lg(x)),
  ex:`x<sup>2</sup>/(${c} − x) = ${sf(ka,2)}. x is small next to ${c}, so x ≈ √(${sf(ka,2)} × ${c}) = ${sf(x)} M = [H₃O⁺], and pH = ${(-lg(x)).toFixed(2)}.`}}],
['weak acids,acid strength','Ka from pH',()=>{const[n,f,,k0]=pick(WA),c=R(10,100)/100,p=+(-lg(wk(k0,c))).toFixed(2),x=10**-p,ka=x*x/(c-x);
  return{q:`A ${c.toFixed(2)} M solution of ${n}, ${f}, has pH ${p.toFixed(2)}. What is K<sub>a</sub>?${SM}`,a:K(ka,.05,2),ex:`[H₃O⁺] = [A⁻] = 10<sup>−${p.toFixed(2)}</sup> = ${sf(x)} M, so K<sub>a</sub> = (${sf(x)})<sup>2</sup>/(${c} − ${sf(x)}) = ${sf(ka,2)}.`}}],
['percent ionization,weak acids','Percent ionization',()=>{const[n,f,,ka]=pick(ACIDS),c=R(5,100)/100,x=wk(ka,c);
  return{q:`What percentage of the ${n} (${f}, K<sub>a</sub> = ${sf(ka,2)}) in a ${c.toFixed(2)} M solution is ionized? Solve the equilibrium exactly if x is not small.`,a:K(100*x/c,.02),
  ex:`x<sup>2</sup>/(${c} − x) = ${sf(ka,2)} gives x = ${sf(x)} M, so ${sf(x)}/${c} × 100 = ${sf(100*x/c)}%.`}}],
['weak bases,pOH','pH of a weak base',()=>{const[n,f,,,kb]=pick(BASES.filter(b=>b[4]<1e-4)),c=R(10,100)/100,x=wk(kb,c),p=14+lg(x);
  return{q:`What is the pH of a ${c.toFixed(2)} M solution of ${n}, ${f} (K<sub>b</sub> = ${sf(kb,2)})? Give 2 decimal places.`,a:PH(p),
  ex:`x<sup>2</sup>/(${c} − x) = ${sf(kb,2)} with x = [OH⁻] ≈ √(${sf(kb,2)} × ${c}) = ${sf(x)} M. pOH = ${(-lg(x)).toFixed(2)}, so pH = ${p.toFixed(2)}.`}}]]},

{id:'14.4',t:'Hydrolysis of salts',
q:[
['salt hydrolysis,pH','A 0.10 M solution of Al(NO₃)₃ contains hydrated Al(H₂O)₆³⁺, a weak acid with K<sub>a</sub> = 1.4 × 10<sup>−5</sup>. What is the pH? Give 2 decimal places.',PH(-lg(wk(1.4e-5,.1))),'Al(H₂O)₆³⁺ + H₂O ⇌ Al(H₂O)₅(OH)²⁺ + H₃O⁺: x ≈ √(1.4 × 10<sup>−5</sup> × 0.10) = 1.18 × 10<sup>−3</sup> M, pH = 2.93. Small, highly charged metal ions make their water acidic.'],
['salt hydrolysis,acid strength','NH₄F dissolves in water. NH₄⁺ has K<sub>a</sub> = 5.6 × 10<sup>−10</sup> and F⁻ has K<sub>b</sub> = 1.5 × 10<sup>−11</sup>. Is the solution acidic, basic or neutral?',ACID,'Both ions react with water, and the acid strength of NH₄⁺ is larger than the base strength of F⁻, so H₃O⁺ wins.']],
g:[
['salt hydrolysis','Acidic, basic or neutral salt',()=>{const[s,k,why]=pick([['NaCl',NEUT,'Na⁺ and Cl⁻ come from a strong base and a strong acid; neither reacts with water.'],['KNO₃',NEUT,'K⁺ and NO₃⁻ come from a strong base and a strong acid; neither reacts with water.'],['KBr',NEUT,'K⁺ and Br⁻ come from a strong base and a strong acid; neither reacts with water.'],
  ['NaF',BASIC,'F⁻ is the conjugate base of the weak acid HF and takes protons from water.'],['NaCH₃COO',BASIC,'Acetate is the conjugate base of the weak acetic acid and takes protons from water.'],['Na₂CO₃',BASIC,'CO₃²⁻ is the conjugate base of the weak acid HCO₃⁻.'],['KCN',BASIC,'CN⁻ is the conjugate base of the weak acid HCN.'],
  ['NH₄Cl',ACID,'NH₄⁺ is the conjugate acid of the weak base NH₃; Cl⁻ does nothing.'],['NH₄NO₃',ACID,'NH₄⁺ is the conjugate acid of the weak base NH₃; NO₃⁻ does nothing.'],['FeCl₃',ACID,'Hydrated Fe³⁺ is small and highly charged, so its water molecules give up protons.'],['Al(NO₃)₃',ACID,'Hydrated Al³⁺ is small and highly charged, so its water molecules give up protons.']]);
  return{q:`Is a solution of ${s} in water acidic, basic or neutral?`,a:k,ex:why}}],
['salt hydrolysis,conjugate pairs','pH of a salt of a weak acid',()=>{const[n,f,b,ka]=pick(ACIDS),c=R(5,50)/100,kb=Kw/ka,x=wk(kb,c),p=14+lg(x);
  return{q:`What is the pH of a ${c.toFixed(2)} M solution of ${SALT[b]}? K<sub>a</sub> of ${f} is ${sf(ka,2)}. Give 2 decimal places.`,a:PH(p),
  ex:`${b} is a base with K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub> = ${sf(kb)}. [OH⁻] ≈ √(${sf(kb)} × ${c}) = ${sf(x)} M, pOH = ${(-lg(x)).toFixed(2)}, pH = ${p.toFixed(2)}.`}}],
['salt hydrolysis,conjugate pairs','pH of a salt of a weak base',()=>{const[n,f,a,s,kb]=pick(BASES),c=R(5,50)/100,ka=Kw/kb,x=wk(ka,c);
  return{q:`What is the pH of a ${c.toFixed(2)} M solution of ${s}? K<sub>b</sub> of ${f} is ${sf(kb,2)}. Give 2 decimal places.`,a:PH(-lg(x)),
  ex:`${a} is an acid with K<sub>a</sub> = K<sub>w</sub>/K<sub>b</sub> = ${sf(ka)}. [H₃O⁺] ≈ √(${sf(ka)} × ${c}) = ${sf(x)} M, so pH = ${(-lg(x)).toFixed(2)}.`}}]]},

{id:'14.5',t:'Polyprotic acids',
q:[
['polyprotic acids','How many protons can phosphoric acid, H₃PO₄, donate in water?',{n:3},'H₃PO₄ → H₂PO₄⁻ → HPO₄²⁻ → PO₄³⁻: three ionizable protons, each held more tightly than the last.'],
['polyprotic acids,acid strength','For any polyprotic acid, which is larger, K<sub>a1</sub> or K<sub>a2</sub>? Type ka1 or ka2.',{w:['ka1','ka 1','k a1','the first','first']},'Each proton must leave a more negative ion than the one before, so it is held more tightly: K<sub>a1</sub> > K<sub>a2</sub> > K<sub>a3</sub>.'],
['polyprotic acids','Carbonic acid has K<sub>a1</sub> = 4.3 × 10<sup>−7</sup> and K<sub>a2</sub> = 4.7 × 10<sup>−11</sup>. What is [CO₃²⁻] in a 0.033 M H₂CO₃ solution, in M?'+SM,K(4.7e-11,.03),'The first step sets [H₃O⁺] = [HCO₃⁻] ≈ 1.2 × 10<sup>−4</sup> M. In the second step these cancel: [CO₃²⁻] = K<sub>a2</sub>[HCO₃⁻]/[H₃O⁺] ≈ K<sub>a2</sub>.'],
['polyprotic acids','Phosphoric acid has K<sub>a1</sub> = 7.5 × 10<sup>−3</sup>, K<sub>a2</sub> = 6.2 × 10<sup>−8</sup> and K<sub>a3</sub> = 4.2 × 10<sup>−13</sup>. In 0.10 M H₃PO₄, what is [HPO₄²⁻], in M?'+SM,K(6.2e-8,.03),'The first step gives [H₂PO₄⁻] ≈ [H₃O⁺]; in K<sub>a2</sub> = [H₃O⁺][HPO₄²⁻]/[H₂PO₄⁻] they cancel, so [HPO₄²⁻] ≈ K<sub>a2</sub>.']],
g:[
['polyprotic acids,pH','pH of a diprotic acid',()=>{const[n,f,k1,k2]=pick([['carbonic acid','H₂CO₃',4.3e-7,4.7e-11],['hydrogen sulfide','H₂S',8.9e-8,1.0e-19],['sulfurous acid','H₂SO₃',1.6e-2,6.4e-8],['oxalic acid','H₂C₂O₄',5.9e-2,6.4e-5]]),c=R(5,20)/100,x=wk(k1,c);
  return{q:`What is the pH of a ${c.toFixed(2)} M solution of ${n}, ${f} (K<sub>a1</sub> = ${sf(k1,2)}, K<sub>a2</sub> = ${sf(k2,2)})? Give 2 decimal places.`,a:PH(-lg(x)),
  ex:`Nearly all the H₃O⁺ comes from the first step: x<sup>2</sup>/(${c} − x) = ${sf(k1,2)}${k1>1e-3?', solved as a quadratic,':''} gives x = ${sf(x)} M and pH = ${(-lg(x)).toFixed(2)}. The second step adds a negligible amount.`}}],
['polyprotic acids','Hydronium in sulfuric acid',()=>{const c=R(1,10)/100,k=1.2e-2,x=(-(c+k)+Math.sqrt((c+k)**2+4*k*c))/2;
  return{q:`The first ionization of H₂SO₄ is complete, and HSO₄⁻ has K<sub>a2</sub> = 1.2 × 10<sup>−2</sup>. What is [H₃O⁺] in ${c.toFixed(2)} M H₂SO₄, in M?`,a:K(c+x),
  ex:`After step one, [H₃O⁺] = [HSO₄⁻] = ${c} M. Then (${c} + x)x/(${c} − x) = 0.012, a quadratic: x = ${sf(x)} M. [H₃O⁺] = ${c} + ${sf(x)} = ${sf(c+x)} M.`}}]]},

{id:'14.6',t:'Buffers',
q:[
['buffers,Le Chatelier,equilibrium','A buffer holds 0.500 mol of acetic acid and 0.500 mol of sodium acetate. 0.010 mol of HCl is added. How many moles of acetate are left?',{n:.49,tol:5e-4},'The acetate takes up the added protons, CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O, so it falls to 0.490 mol and the acid rises to 0.510 mol. The pH hardly moves.','acd-gib7iq'],
['buffers,henderson-hasselbalch','Acetic acid has K<sub>a</sub> = 1.8 × 10<sup>−5</sup>. What is the pH of a buffer with equal concentrations of acetic acid and acetate? Give 2 decimal places.',PH(-lg(1.8e-5)),'When [A⁻] = [HA], pH = pK<sub>a</sub> = −log(1.8 × 10<sup>−5</sup>) = 4.74. A buffer works best near this pH.']],
g:[
['henderson-hasselbalch,buffers','Buffer pH',()=>{const[n,f,b,ka]=pick(ACIDS),ca=R(5,50)/100,cb=R(5,50)/100,p=-lg(ka)+lg(cb/ca);
  return{q:`A buffer is ${ca.toFixed(2)} M ${f} and ${cb.toFixed(2)} M ${b} (as its sodium salt). K<sub>a</sub> = ${sf(ka,2)}. What is its pH? Give 2 decimal places.`,a:PH(p),
  ex:`pH = pK<sub>a</sub> + log([${b}]/[${f}]) = ${(-lg(ka)).toFixed(2)} + log(${cb}/${ca}) = ${p.toFixed(2)}.`}}],
['buffers,henderson-hasselbalch','Buffer after adding strong acid',()=>{const[n,f,b,ka]=pick(ACIDS),V=R(2,10)*50,na=R(10,30)/100*V/1000,nb=R(10,30)/100*V/1000,h=R(1,Math.floor(nb*1000*.5))/1000,p=-lg(ka)+lg((nb-h)/(na+h));
  return{q:`${V} mL of buffer holds ${sf(na,3)} mol ${f} and ${sf(nb,3)} mol ${b} (K<sub>a</sub> = ${sf(ka,2)}). ${sf(h,2)} mol of HCl is added without changing the volume much. What is the new pH? Give 2 decimal places.`,a:PH(p),
  ex:`H₃O⁺ turns ${b} into ${f}: base ${sf(nb,3)} − ${sf(h,2)} = ${sf(nb-h,3)} mol, acid ${sf(na,3)} + ${sf(h,2)} = ${sf(na+h,3)} mol. pH = ${(-lg(ka)).toFixed(2)} + log(${sf(nb-h,3)}/${sf(na+h,3)}) = ${p.toFixed(2)}.`}}],
['buffers,henderson-hasselbalch','Buffer after adding strong base',()=>{const[n,f,b,ka]=pick(ACIDS),na=R(10,30)/100,nb=R(10,30)/100,h=R(1,Math.floor(na*100*.5))/100,p=-lg(ka)+lg((nb+h)/(na-h));
  return{q:`A 1.00 L buffer holds ${na.toFixed(2)} mol ${f} and ${nb.toFixed(2)} mol ${b} (K<sub>a</sub> = ${sf(ka,2)}). ${h.toFixed(2)} mol of solid NaOH is dissolved in it. What is the new pH? Give 2 decimal places.`,a:PH(p),
  ex:`OH⁻ turns ${f} into ${b}: acid ${na} − ${h} = ${sf(na-h)} mol, base ${nb} + ${h} = ${sf(nb+h)} mol. pH = ${(-lg(ka)).toFixed(2)} + log(${sf(nb+h)}/${sf(na-h)}) = ${p.toFixed(2)}.`}}],
['henderson-hasselbalch','Base-to-acid ratio for a target pH',()=>{const[n,f,b,ka]=pick(ACIDS),pk=-lg(ka),p=+(pk+R(-80,80)/100).toFixed(2),r=10**(p+lg(ka));
  return{q:`You want a buffer of pH ${p.toFixed(2)} from ${f} (K<sub>a</sub> = ${sf(ka,2)}) and ${b}. What ratio [${b}]/[${f}] do you need?`,a:K(r,.02),
  ex:`log([${b}]/[${f}]) = pH − pK<sub>a</sub> = ${p.toFixed(2)} − ${pk.toFixed(3)} = ${(p-pk).toFixed(3)}, so the ratio is 10<sup>${(p-pk).toFixed(3)}</sup> = ${sf(r)}.`.replace(/<sup>-/,'<sup>−')}}]]},

{id:'14.7',t:'Acid-base titrations',
q:[
['titrations,pH','At 25 °C, what is the pH at the equivalence point when a strong acid is titrated with a strong base?',{n:7,tol:.01},'The solution holds only water and a salt of a strong acid and a strong base, neither of whose ions reacts with water.'],
['titrations,salt hydrolysis','Acetic acid is titrated with NaOH. Is the pH at the equivalence point above or below 7?',{w:['above','above 7','higher','greater','more']},'At equivalence the flask holds acetate, a weak base, so the solution is basic. Choose an indicator such as phenolphthalein that changes above 7.']],
g:[
['titrations,pH','Strong acid titrated with strong base',()=>{const Va=R(2,5)*10,ca=R(5,20)/100,cb=R(5,20)/100,Veq=ca*Va/cb,Vb=+(Veq*R(10,90)/100).toFixed(1),h=(ca*Va-cb*Vb)/(Va+Vb);
  return{q:`${Va}.0 mL of ${ca.toFixed(2)} M HCl is titrated with ${cb.toFixed(2)} M NaOH. What is the pH after ${Vb} mL of NaOH has been added? Give 2 decimal places.`,a:PH(-lg(h)),
  ex:`HCl: ${sf(ca*Va,4)} mmol; NaOH: ${sf(cb*Vb,4)} mmol. Excess H₃O⁺ = ${sf(ca*Va-cb*Vb,4)} mmol in ${sf(Va+Vb,4)} mL = ${sf(h)} M, so pH = ${(-lg(h)).toFixed(2)}.`}}],
['titrations','Volume to the equivalence point',()=>{const[f,n]=pick([['HCl',1],['HNO₃',1],['CH₃COOH',1],['HF',1]]),Va=R(10,50),ca=R(5,30)/100,cb=R(5,30)/100,V=ca*Va/cb;
  return{q:`What volume of ${cb.toFixed(2)} M NaOH, in mL, reaches the equivalence point with ${Va}.0 mL of ${ca.toFixed(2)} M ${f}?`,a:K(V,.005),ex:`Moles of base = moles of acid: ${ca} × ${Va} = ${sf(ca*Va,4)} mmol, and ${sf(ca*Va,4)}/${cb} = ${sf(V,4)} mL.`}}],
['titrations,henderson-hasselbalch','Halfway to the equivalence point',()=>{const[n,f,,ka]=pick(ACIDS);
  return{q:`${n[0].toUpperCase()+n.slice(1)}, ${f} (K<sub>a</sub> = ${sf(ka,2)}), is titrated with NaOH. What is the pH when half the volume needed for equivalence has been added? Give 2 decimal places.`,a:PH(-lg(ka)),
  ex:`Halfway, half the acid has become its conjugate base, so [A⁻] = [HA] and pH = pK<sub>a</sub> = ${(-lg(ka)).toFixed(2)}.`}}],
['titrations,buffers','Weak acid titration before equivalence',()=>{const[n,f,b,ka]=pick(ACIDS),Va=R(2,5)*10,c=R(5,20)/100,cb=R(5,20)/100,Veq=c*Va/cb,Vb=+(Veq*R(15,85)/100).toFixed(1),nb=cb*Vb,na=c*Va-nb,p=-lg(ka)+lg(nb/na);
  return{q:`${Va}.0 mL of ${c.toFixed(2)} M ${f} (K<sub>a</sub> = ${sf(ka,2)}) is titrated with ${cb.toFixed(2)} M NaOH. What is the pH after ${Vb} mL of NaOH? Give 2 decimal places.`,a:PH(p),
  ex:`${sf(cb*Vb,4)} mmol OH⁻ makes ${sf(nb,4)} mmol ${b} and leaves ${sf(na,4)} mmol ${f}: a buffer. pH = ${(-lg(ka)).toFixed(2)} + log(${sf(nb,4)}/${sf(na,4)}) = ${p.toFixed(2)}.`}}],
['titrations,salt hydrolysis','pH at the equivalence point of a weak acid',()=>{const[n,f,b,ka]=pick(ACIDS),Va=R(2,5)*10,c=R(5,20)/100,cb=R(5,20)/100,Veq=c*Va/cb,cs=c*Va/(Va+Veq),kb=Kw/ka,x=wk(kb,cs),p=14+lg(x);
  return{q:`${Va}.0 mL of ${c.toFixed(2)} M ${f} (K<sub>a</sub> = ${sf(ka,2)}) is titrated with ${cb.toFixed(2)} M NaOH. What is the pH at the equivalence point? Give 2 decimal places.`,a:PH(p),
  ex:`Equivalence needs ${sf(Veq,4)} mL. All ${sf(c*Va,4)} mmol of acid is now ${b} in ${sf(Va+Veq,4)} mL: ${sf(cs)} M. K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub> = ${sf(kb)}, [OH⁻] ≈ √(K<sub>b</sub> × ${sf(cs)}) = ${sf(x)} M, pH = ${p.toFixed(2)}.`}}]]});

// ---- Chapter 15: Equilibria of other reaction classes ----
SECS.push(
{id:'15.1',t:'Precipitation and dissolution',
q:[
['solubility product','AgCl has K<sub>sp</sub> = 1.6 × 10<sup>−10</sup> and molar mass 143.32 g/mol. How many grams dissolve in 1.00 L of water?'+SM,K(Math.sqrt(1.6e-10)*143.32,.02),'s = √(1.6 × 10<sup>−10</sup>) = 1.26 × 10<sup>−5</sup> M, and × 143.32 g/mol = 1.81 × 10<sup>−3</sup> g/L.'],
['solubility product','For Ca₃(PO₄)₂, K<sub>sp</sub> = k·s<sup>5</sup>, where s is the molar solubility. What is the number k?',{n:108},'Each mole that dissolves gives 3s of Ca²⁺ and 2s of PO₄³⁻: K<sub>sp</sub> = (3s)<sup>3</sup>(2s)<sup>2</sup> = 27 × 4 s<sup>5</sup> = 108s<sup>5</sup>.']],
g:[
['solubility product','Ksp from molar solubility',()=>{const[f,a,b,k0]=pick(SOL),s=rd(solOf(a,b,k0)*R(5,20)/10,2),k=kspOf(a,b,s);
  return{q:`The molar solubility of ${f} is ${sf(s,2)} M. What is its K<sub>sp</sub>?${SM}`,a:K(k),ex:`K<sub>sp</sub> = ${kspTxt(a,b)} with s = ${sf(s,2)}: ${sf(k)}.`}}],
['solubility product','Molar solubility from Ksp',()=>{const[f,a,b,k]=pick(SOL),s=solOf(a,b,k);
  return{q:`${f} has K<sub>sp</sub> = ${sf(k,2)}. What is its molar solubility in pure water, in M?${SM}`,a:K(s),ex:`K<sub>sp</sub> = ${kspTxt(a,b)} = ${a**a*b**b===1?'':a**a*b**b}s<sup>${a+b}</sup>, so s = (${sf(k,2)}${a**a*b**b===1?'':'/'+a**a*b**b})<sup>1/${a+b}</sup> = ${sf(s)} M.`}}],
['common ion effect,solubility product','Solubility with a common ion',()=>{const[f,ion,k,n]=pick([['AgCl','NaCl',1.6e-10,1],['AgBr','KBr',5.0e-13,1],['BaSO₄','Na₂SO₄',1.1e-10,1],['CaF₂','NaF',3.9e-11,2],['PbI₂','KI',1.4e-8,2]]),c=R(5,20)/100;let lo=0,hi=1e-2;for(let i=0;i<200;i++){const m=(lo+hi)/2;(n===1?m*(c+m):m*(c+2*m)**2)<k?lo=m:hi=m}const s=lo;
  return{q:`What is the molar solubility of ${f} (K<sub>sp</sub> = ${sf(k,2)}) in ${c.toFixed(2)} M ${ion}, in M?${SM}`,a:K(s),
  ex:`The ${ion} supplies ${c} M of the anion, far more than dissolves. K<sub>sp</sub> = s(${c} + ${n>1?'2':''}s)${n>1?'<sup>2</sup>':''} ≈ s(${c})${n>1?'<sup>2</sup>':''}, so s = ${sf(k,2)}/${n>1?`${c}<sup>2</sup>`:c} = ${sf(s)} M, much less than in pure water.`}}],
['precipitation,solubility product','Will a precipitate form?',()=>{const[f,a,b,k]=pick(SOL.filter(s=>s[1]===1&&s[2]===1)),ions={AgCl:['Ag⁺','Cl⁻'],AgBr:['Ag⁺','Br⁻'],'BaSO₄':['Ba²⁺','SO₄²⁻']}[f],up=R(0,1),x=small(2,6);let y=rd(k/x*(up?R(5,50):1/R(5,50)),2);const Q=x*y;
  return{q:`A solution has [${ions[0]}] = ${sf(x,2)} M and [${ions[1]}] = ${sf(y,2)} M. ${f} has K<sub>sp</sub> = ${sf(k,2)}. Does ${f} precipitate? Answer yes or no.`,a:{w:[Q>k?'yes':'no']},
  ex:`Q = [${ions[0]}][${ions[1]}] = ${sf(Q)}, which is ${Q>k?'greater':'less'} than K<sub>sp</sub>, so ${Q>k?'it precipitates until Q falls to K<sub>sp</sub>':'the solution is unsaturated and nothing precipitates'}.`}}]]},

{id:'15.2',t:'Lewis acids and bases',
q:[
['lewis acids and bases','In BF₃ + NH₃ → F₃B–NH₃, which reactant is the Lewis acid? Type its formula.',{w:['bf3','boron trifluoride']},'BF₃ has an empty orbital on boron and accepts the lone pair from NH₃.'],
['lewis acids and bases','A Lewis base is a species that donates what? Two words.',{w:['electron pair','an electron pair','a pair of electrons','pair of electrons','lone pair','a lone pair','electron pairs']},'Lewis acids accept an electron pair; Lewis bases donate one, forming a coordinate covalent bond.'],
['complex ions,lewis acids and bases','In the complex ion [Cu(NH₃)₄]²⁺, what is the coordination number of copper?',{n:4},'Four NH₃ ligands each donate a lone pair to Cu²⁺.'],
['complex ions','A complex ion has formation constant K<sub>f</sub> = 1.0 × 10<sup>10</sup>. What is its dissociation constant K<sub>d</sub>?'+SM,K(1e-10),'Dissociation is formation run backwards: K<sub>d</sub> = 1/K<sub>f</sub>.']],
g:[
['complex ions','Free metal ion with excess ligand',()=>{const[ion,M0,n,kf]=pick([['[Ag(NH₃)₂]⁺','Ag⁺',2,1.7e7],['[Cu(NH₃)₄]²⁺','Cu²⁺',4,1.1e13],['[Zn(NH₃)₄]²⁺','Zn²⁺',4,2.9e9]]),c=R(1,10)/1000,L=R(5,20)/10,m=c/(kf*L**n);
  return{q:`A solution contains ${sf(c,2)} M ${ion} in equilibrium with free NH₃ at ${L.toFixed(1)} M. K<sub>f</sub> of ${ion} is ${sf(kf,2)}. What is [${M0}], in M?${SM}`,a:K(m),
  ex:`K<sub>f</sub> = [complex]/([${M0}][NH₃]<sup>${n}</sup>), so [${M0}] = ${sf(c,2)}/(${sf(kf,2)} × ${L.toFixed(1)}<sup>${n}</sup>) = ${sf(m)} M. Almost all the metal is complexed.`}}],
['complex ions','Formation constant from concentrations',()=>{const[ion,M0,L0,n,k0]=pick([['[Ag(NH₃)₂]⁺','Ag⁺','NH₃',2,1.7e7],['[Ag(CN)₂]⁻','Ag⁺','CN⁻',2,1e21],['[Co(NH₃)₆]³⁺','Co³⁺','NH₃',6,4.5e33],['[Cu(NH₃)₄]²⁺','Cu²⁺','NH₃',4,1.1e13]]),c=R(10,90)/1000,L=R(1,10)/10,m=rd(c/(k0*L**n)*R(5,20)/10,2),kf=c/(m*L**n);
  return{q:`At equilibrium a solution has [${ion}] = ${sf(c,2)} M, [${M0}] = ${sf(m,2)} M and [${L0}] = ${L.toFixed(1)} M. What is K<sub>f</sub> of ${ion}?${SM}`,a:K(kf),
  ex:`K<sub>f</sub> = [${ion}]/([${M0}][${L0}]<sup>${n}</sup>) = ${sf(c,2)}/(${sf(m,2)} × ${L.toFixed(1)}<sup>${n}</sup>) = ${sf(kf)}.`}}]]},

{id:'15.3',t:'Coupled equilibria',
q:[
['coupled equilibria,solubility product','CaCO₃ (K<sub>sp</sub> = 8.7 × 10<sup>−9</sup>) dissolves in acid: CaCO₃(s) + H₃O⁺(aq) ⇌ Ca²⁺(aq) + HCO₃⁻(aq) + H₂O(l). K<sub>a2</sub> of H₂CO₃ (for HCO₃⁻ ⇌ H⁺ + CO₃²⁻) is 4.7 × 10<sup>−11</sup>. What is K for the reaction?',K(8.7e-9/4.7e-11),'The reaction is dissolution plus the reverse of the K<sub>a2</sub> step: K = K<sub>sp</sub>/K<sub>a2</sub> = 8.7 × 10<sup>−9</sup>/4.7 × 10<sup>−11</sup> = 185. Acid dissolves limestone.'],
['coupled equilibria,Le Chatelier','Acid is added to a saturated solution of Mg(OH)₂ with solid present. Does the solubility of Mg(OH)₂ increase or decrease?',{w:['increase','increases','it increases','goes up','higher']},'H₃O⁺ removes OH⁻ as water, so Mg(OH)₂(s) ⇌ Mg²⁺ + 2OH⁻ shifts to the right and more dissolves.'],
['coupled equilibria,complex ions','NH₃ is added to AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). The NH₃ binds Ag⁺ as [Ag(NH₃)₂]⁺. Which way does the AgCl equilibrium shift? Answer forward or reverse.',{w:['forward','forwards','right','to the right','toward products','towards products']},'Taking free Ag⁺ away pulls the dissolution forward. Coupling the two equilibria dissolves the precipitate.']],
g:[
['coupled equilibria,complex ions','Overall constant for dissolving with a ligand',()=>{const[s,ksp]=pick([['AgCl',1.6e-10],['AgBr',5.0e-13],['AgI',1.5e-16]]),[L,cx,kf]=pick([['2NH₃','[Ag(NH₃)₂]⁺',1.7e7],['2S₂O₃²⁻','[Ag(S₂O₃)₂]³⁻',4.7e13]]),an=s.slice(2)+'⁻',k=ksp*kf;
  return{q:`Find K for ${s}(s) + ${L}(aq) ⇌ ${cx}(aq) + ${an}(aq), given K<sub>sp</sub> of ${s} = ${sf(ksp,2)} and K<sub>f</sub> of ${cx} = ${sf(kf,2)}.${SM}`,a:K(k),
  ex:`The reaction is dissolution followed by complex formation, so K = K<sub>sp</sub> × K<sub>f</sub> = ${sf(ksp,2)} × ${sf(kf,2)} = ${sf(k)}.`}}],
['coupled equilibria,solubility product','Solubility in ammonia',()=>{const ksp=1.6e-10,kf=1.7e7,k=ksp*kf,c=R(5,30)/10,r=Math.sqrt(k),s=r*c/(1+2*r);
  return{q:`AgCl(s) + 2NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq) has K = K<sub>sp</sub>K<sub>f</sub> = ${sf(k)}. What is the molar solubility of AgCl in ${c.toFixed(1)} M NH₃, in M?`,a:K(s),
  ex:`With s dissolved: s<sup>2</sup>/(${c} − 2s)<sup>2</sup> = ${sf(k)}. Square roots: s/(${c} − 2s) = ${sf(r)}, so s = ${sf(s)} M, far more than in water (1.3 × 10<sup>−5</sup> M).`}}]]});

// ---- Final exam: new problems on the same principles ----
const FIN={q:[
['conjugate pairs,acid strength','HF has K<sub>a</sub> = 6.8 × 10<sup>−4</sup> and acetic acid has K<sub>a</sub> = 1.8 × 10<sup>−5</sup>. Which is the stronger base: fluoride or acetate? Answer fluoride or acetate.',{w:['acetate','acetate ion','ch3coo-','ch3coo','c2h3o2-']},'The weaker acid has the stronger conjugate base: K<sub>b</sub>(acetate) = 5.6 × 10<sup>−10</sup> beats K<sub>b</sub>(F⁻) = 1.5 × 10<sup>−11</sup>.'],
['amphiprotic,salt hydrolysis','HCO₃⁻ is amphiprotic: as an acid its K<sub>a</sub> is 4.7 × 10<sup>−11</sup>, and as a base its K<sub>b</sub> is 2.3 × 10<sup>−8</sup>. Is a solution of NaHCO₃ acidic or basic?',BASIC,'K<sub>b</sub> > K<sub>a</sub>, so HCO₃⁻ takes protons from water more than it gives them: the solution is basic, which is why baking soda neutralizes acid.'],
['lewis acids and bases,complex ions','When Fe³⁺ dissolves in water it forms [Fe(H₂O)₆]³⁺. In forming this ion, is water acting as a Lewis acid or a Lewis base?',{w:['lewis base','base','a lewis base','a base']},'Each water molecule donates a lone pair on its oxygen to the metal ion, which accepts it.'],
['coupled equilibria,complex ions','AgBr (K<sub>sp</sub> = 5.0 × 10<sup>−13</sup>) is dissolved by thiosulfate, as in photographic fixer, forming [Ag(S₂O₃)₂]³⁻ (K<sub>f</sub> = 4.7 × 10<sup>13</sup>). What is K for AgBr(s) + 2S₂O₃²⁻ ⇌ [Ag(S₂O₃)₂]³⁻ + Br⁻?',K(23.5),'K = K<sub>sp</sub> × K<sub>f</sub> = 5.0 × 10<sup>−13</sup> × 4.7 × 10<sup>13</sup> = 23.5. K > 1, so thiosulfate dissolves AgBr readily.'],
['polyprotic acids','A solution is 0.10 M in H₂S and buffered at pH 3.00. H₂S has K<sub>a1</sub> = 8.9 × 10<sup>−8</sup> and K<sub>a2</sub> = 1.0 × 10<sup>−19</sup>. What is [S²⁻], in M?'+SM,K(8.9e-8*1e-19*.1/1e-6),'Multiplying the two steps: K<sub>a1</sub>K<sub>a2</sub> = [H₃O⁺]<sup>2</sup>[S²⁻]/[H₂S], so [S²⁻] = 8.9 × 10<sup>−27</sup> × 0.10/(1.0 × 10<sup>−3</sup>)<sup>2</sup> = 8.9 × 10<sup>−22</sup> M. Controlling pH controls [S²⁻].'],
['water autoionization,pH','At 50 °C, K<sub>w</sub> = 5.5 × 10<sup>−14</sup>. What is the pH of pure water at 50 °C? Give 2 decimal places.',PH(-lg(Math.sqrt(5.5e-14))),'[H₃O⁺] = √(5.5 × 10<sup>−14</sup>) = 2.3 × 10<sup>−7</sup> M, pH = 6.63. The water is still neutral, since [H₃O⁺] = [OH⁻]; neutral is pH 7 only at 25 °C.'],
['conjugate pairs,pOH','The pK<sub>b</sub> of ammonia is 4.74. What is the pK<sub>a</sub> of the ammonium ion at 25 °C?',{n:9.26,tol:.005},'K<sub>a</sub>K<sub>b</sub> = K<sub>w</sub> gives pK<sub>a</sub> + pK<sub>b</sub> = 14.00, so pK<sub>a</sub> = 9.26.']],
g:[
['titrations,pH','Mixing acid and base solutions',()=>{const Va=R(10,50),ca=R(5,20)/100,Vb=R(10,50),cb=R(5,20)/100,na=ca*Va,nb=cb*Vb;if(Math.abs(na-nb)<.05){return{q:`${Va} mL of ${ca.toFixed(2)} M HNO₃ is mixed with ${Va} mL of ${ca.toFixed(2)} M KOH at 25 °C. What is the pH of the mixture? Give 2 decimal places.`,a:PH(7),ex:`Equal moles of strong acid and strong base: only water and KNO₃ remain, so pH = 7.00.`}}
  const ex=Math.abs(na-nb)/(Va+Vb),p=na>nb?-lg(ex):14+lg(ex);
  return{q:`${Va} mL of ${ca.toFixed(2)} M HNO₃ is mixed with ${Vb} mL of ${cb.toFixed(2)} M KOH at 25 °C. What is the pH of the mixture? Give 2 decimal places.`,a:PH(p),
  ex:`H₃O⁺: ${sf(na,4)} mmol; OH⁻: ${sf(nb,4)} mmol. The excess ${na>nb?'H₃O⁺':'OH⁻'}, ${sf(Math.abs(na-nb),4)} mmol in ${Va+Vb} mL, is ${sf(ex)} M, so ${na>nb?`pH = ${p.toFixed(2)}`:`pOH = ${(-lg(ex)).toFixed(2)} and pH = ${p.toFixed(2)}`}.`}}],
['weak bases','Kb from the pH of a weak base',()=>{const[n,f,,,k0]=pick(BASES.filter(b=>b[4]<1e-4)),c=R(10,100)/100,p=+(14+lg(wk(k0,c))).toFixed(2),x=10**(p-14),kb=x*x/(c-x);
  return{q:`A ${c.toFixed(2)} M solution of ${n}, ${f}, has pH ${p.toFixed(2)} at 25 °C. What is K<sub>b</sub> of ${f}?${SM}`,a:K(kb,.05,2),
  ex:`pOH = ${(14-p).toFixed(2)}, so [OH⁻] = 10<sup>−${(14-p).toFixed(2)}</sup> = ${sf(x)} M = [${BASES.find(b=>b[1]===f)[2]}]. K<sub>b</sub> = (${sf(x)})<sup>2</sup>/(${c} − ${sf(x)}) = ${sf(kb,2)}.`}}],
['weak acids,pH','Acid concentration for a target pH',()=>{const[n,f,,ka]=pick(WA),p=+(-lg(wk(ka,R(1,100)/100))).toFixed(2),x=10**-p,c=x*x/ka+x;
  return{q:`What concentration of ${n}, ${f} (K<sub>a</sub> = ${sf(ka,2)}), has pH ${p.toFixed(2)}? Give it in M.${SM}`,a:K(c,.02),
  ex:`[H₃O⁺] = 10<sup>−${p.toFixed(2)}</sup> = ${sf(x)} M = x. From K<sub>a</sub> = x<sup>2</sup>/(c − x): c = x<sup>2</sup>/K<sub>a</sub> + x = ${sf(c)} M.`}}],
['buffers,henderson-hasselbalch','Making a buffer by partial neutralization',()=>{const[n,f,b,ka]=pick(ACIDS),Va=R(5,10)*10,c=R(10,30)/100,Vb=+(c*Va/0.5*R(15,85)/100).toFixed(1),nb=0.5*Vb,na=c*Va-nb,p=-lg(ka)+lg(nb/na);
  return{q:`${Va} mL of ${c.toFixed(2)} M ${f} (K<sub>a</sub> = ${sf(ka,2)}) is mixed with ${Vb} mL of 0.50 M NaOH. What is the pH of the resulting buffer? Give 2 decimal places.`,a:PH(p),
  ex:`The NaOH (${sf(nb,4)} mmol) converts that much ${f} into ${b}, leaving ${sf(na,4)} mmol of acid. pH = ${(-lg(ka)).toFixed(2)} + log(${sf(nb,4)}/${sf(na,4)}) = ${p.toFixed(2)}.`}}],
['buffers,henderson-hasselbalch','Mass of salt for a buffer',()=>{const[,f,b,ka,M,s]=pick([[0,'CH₃COOH','CH₃COO⁻',1.8e-5,82.03,'sodium acetate (NaCH₃COO, 82.03 g/mol)'],[0,'HCOOH','HCOO⁻',1.8e-4,68.01,'sodium formate (NaHCOO, 68.01 g/mol)'],[0,'C₆H₅COOH','C₆H₅COO⁻',6.3e-5,144.10,'sodium benzoate (NaC₆H₅COO, 144.10 g/mol)']]),V=R(2,10)*100,c=R(10,50)/100,p=+(-lg(ka)+R(-50,50)/100).toFixed(2),g=c*V/1000*10**(p+lg(ka))*M;
  return{q:`How many grams of ${s} must be added to ${V} mL of ${c.toFixed(2)} M ${f} (K<sub>a</sub> = ${sf(ka,2)}) to make a buffer of pH ${p.toFixed(2)}? Ignore any volume change.`,a:K(g,.02),
  ex:`[${b}]/[${f}] = 10<sup>pH − pK<sub>a</sub></sup> = ${sf(10**(p+lg(ka)))}, so [${b}] = ${sf(c*10**(p+lg(ka)))} M. In ${V/1000} L that is ${sf(c*V/1000*10**(p+lg(ka)))} mol, or ${sf(g)} g.`}}],
['precipitation,solubility product','Precipitation after mixing',()=>{const[f,c1,c2,k,s1,s2]=pick([['PbI₂','Pb(NO₃)₂','KI',1.4e-8,'Pb²⁺','I⁻'],['CaF₂','Ca(NO₃)₂','NaF',3.9e-11,'Ca²⁺','F⁻'],['Mg(OH)₂','MgCl₂','NaOH',8.9e-12,'Mg²⁺','OH⁻']]),V1=R(2,10)*10,V2=R(2,10)*10,up=R(0,1),a0=small(2,4),a=a0*V1/(V1+V2),bNeed=Math.sqrt(k/a),b=bNeed*(up?R(3,10):1/R(3,10)),b0=rd(b*(V1+V2)/V2,2),bb=b0*V2/(V1+V2),Q=a*bb*bb;
  return{q:`${V1} mL of ${sf(a0,2)} M ${c1} is mixed with ${V2} mL of ${sf(b0,2)} M ${c2}. ${f} has K<sub>sp</sub> = ${sf(k,2)}. Does ${f} precipitate? Answer yes or no.`,a:{w:[Q>k?'yes':'no']},
  ex:`After mixing in ${V1+V2} mL: [${s1}] = ${sf(a)} M and [${s2}] = ${sf(bb)} M. Q = [${s1}][${s2}]<sup>2</sup> = ${sf(Q)}, ${Q>k?'greater':'less'} than K<sub>sp</sub>, so ${Q>k?'it precipitates':'nothing precipitates'}.`}}],
['solubility product','Ion concentration in a saturated solution',()=>{const[f,a,b,k]=pick(SOL.filter(s=>s[1]+s[2]>2)),s=solOf(a,b,k),ion=a>1?'cation':'anion',v=(a>1?a:b)*s;
  return{q:`${f} has K<sub>sp</sub> = ${sf(k,2)}. In a saturated solution in pure water, what is the concentration of its ${ion}, in M?${SM}`,a:K(v),
  ex:`K<sub>sp</sub> = ${kspTxt(a,b)} gives s = ${sf(s)} M. Each formula unit releases ${a>1?a:b} of the ${ion}s, so its concentration is ${sf(v)} M.`}}],
['solubility product,pH','pH of a saturated hydroxide',()=>{const[f,k]=pick([['Mg(OH)₂',8.9e-12],['Ca(OH)₂',1.3e-6],['Fe(OH)₂',4.9e-17]]),s=solOf(1,2,k),p=14+lg(2*s);
  return{q:`What is the pH of a saturated solution of ${f} (K<sub>sp</sub> = ${sf(k,2)}) at 25 °C? Give 2 decimal places.`,a:PH(p),
  ex:`K<sub>sp</sub> = s(2s)<sup>2</sup> = 4s<sup>3</sup>, so s = ${sf(s)} M and [OH⁻] = 2s = ${sf(2*s)} M. pOH = ${(-lg(2*s)).toFixed(2)}, pH = ${p.toFixed(2)}.`}}],
['precipitation,pOH','pH at which a hydroxide begins to precipitate',()=>{const[f,m,k]=pick([['Mg(OH)₂','Mg²⁺',8.9e-12],['Fe(OH)₂','Fe²⁺',4.9e-17],['Zn(OH)₂','Zn²⁺',3.0e-17]]),c=R(1,10)/100,o=Math.sqrt(k/c),p=14+lg(o);
  return{q:`A solution is ${c.toFixed(2)} M in ${m}. NaOH is added slowly. At what pH does ${f} (K<sub>sp</sub> = ${sf(k,2)}) begin to precipitate? Give 2 decimal places.`,a:PH(p),
  ex:`Precipitation starts when [${m}][OH⁻]<sup>2</sup> = K<sub>sp</sub>: [OH⁻] = √(${sf(k,2)}/${c}) = ${sf(o)} M. pOH = ${(-lg(o)).toFixed(2)}, pH = ${p.toFixed(2)}.`}}],
['titrations,polyprotic acids','Equivalence volume for a diprotic acid',()=>{const[f]=pick([['H₂SO₄'],['H₂C₂O₄ (oxalic acid)'],['H₂SO₃']]),Va=R(10,40),ca=R(5,20)/100,cb=R(5,30)/100,V=2*ca*Va/cb;
  return{q:`How many mL of ${cb.toFixed(2)} M NaOH are needed to neutralize both protons of ${Va}.0 mL of ${ca.toFixed(2)} M ${f}?`,a:K(V,.005),
  ex:`Each mole of the acid needs 2 mol OH⁻: 2 × ${ca} × ${Va} = ${sf(2*ca*Va,4)} mmol, and ${sf(2*ca*Va,4)}/${cb} = ${sf(V,4)} mL.`}}],
['titrations,salt hydrolysis','Weak base titration at the equivalence point',()=>{const[n,f,a,,kb]=pick(BASES.filter(b=>b[4]>1e-6)),Vb=R(2,5)*10,c=R(5,20)/100,ca=R(5,20)/100,Veq=c*Vb/ca,cs=c*Vb/(Vb+Veq),ka=Kw/kb,x=wk(ka,cs);
  return{q:`${Vb}.0 mL of ${c.toFixed(2)} M ${n}, ${f} (K<sub>b</sub> = ${sf(kb,2)}), is titrated with ${ca.toFixed(2)} M HCl. What is the pH at the equivalence point? Give 2 decimal places.`,a:PH(-lg(x)),
  ex:`Equivalence needs ${sf(Veq,4)} mL, leaving ${sf(c*Vb,4)} mmol of ${a} in ${sf(Vb+Veq,4)} mL: ${sf(cs)} M. K<sub>a</sub> = K<sub>w</sub>/K<sub>b</sub> = ${sf(ka)}, [H₃O⁺] ≈ √(K<sub>a</sub> × ${sf(cs)}) = ${sf(x)} M, pH = ${(-lg(x)).toFixed(2)}.`}}],
['percent ionization,weak acids','Ionization after dilution',()=>{const[n,f,,ka]=pick(WA),c=R(5,10)/10,d=pick([10,100,1000]),c2=c/d,x1=wk(ka,c),x2=wk(ka,c2);
  return{q:`A ${c.toFixed(1)} M solution of ${n}, ${f} (K<sub>a</sub> = ${sf(ka,2)}), is diluted ${d}-fold with water. What percentage of the acid is ionized after dilution? Solve exactly if x is not small.`,a:K(100*x2/c2,.02),
  ex:`Before dilution ${sf(100*x1/c)}% is ionized. At ${sf(c2)} M: x<sup>2</sup>/(${sf(c2)} − x) = ${sf(ka,2)} gives x = ${sf(x2)} M, or ${sf(100*x2/c2)}%. Dilution raises the percent ionization.`}}],
['buffers,henderson-hasselbalch','Buffer capacity',()=>{const[n,f,b,ka]=pick(ACIDS),na=R(10,50)/100,nb=R(10,50)/100,r=nb/na/10,x=(nb-r*na)/(1+r);
  return{q:`A 1.00 L buffer holds ${na.toFixed(2)} mol ${f} and ${nb.toFixed(2)} mol ${b} (K<sub>a</sub> = ${sf(ka,2)}). How many moles of HCl can be added before the pH falls by exactly 1.00 unit?`,a:K(x,.01),
  ex:`The pH falls by 1 when the ratio base/acid falls tenfold, to ${sf(r)}. After x mol HCl: (${nb} − x)/(${na} + x) = ${sf(r)}, so x = (${nb} − ${sf(r)} × ${na})/(1 + ${sf(r)}) = ${sf(x)} mol.`}}]]};

course('acd',{fresh:1,chs:{14:'Acid-base equilibria',15:'Equilibria of other reaction classes'},secs:SECS,fin:FIN});}
