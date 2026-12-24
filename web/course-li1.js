// Vector spaces, by the sections of Axler, Linear Algebra Done Right, 4th edition, chapters 1 and 2
// (1A to 1C, 2A to 2C). Each section has a quiz of typed problems and proofs; the final exam's problems
// appear in no quiz. Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const S_=n=>String(n).replace(/-/g,'−'),L_=a=>'('+a.map(S_).join(', ')+')';
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const cf=a=>a===1?'':a===-1?'−':S_(a);
const cx=(a,b)=>`${S_(a)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>i</i>`;
const gcd_=(a,b)=>b?gcd_(b,a%b):Math.abs(a);
// Rank by fraction-free row reduction (exact for small integers).
const rank=M=>{const A=M.map(r=>r.slice()),m=A.length,n=A[0].length;let r=0;
  for(let c=0;c<n&&r<m;c++){let p=r;while(p<m&&!A[p][c])p++;if(p===m)continue;[A[r],A[p]]=[A[p],A[r]];
    for(let i=0;i<m;i++)if(i!==r&&A[i][c]){const f=A[i][c],g=A[r][c];A[i]=A[i].map((x,j)=>x*g-A[r][j]*f);const d=A[i].reduce((a,x)=>gcd_(a,x),0)||1;A[i]=A[i].map(x=>x/d)}
    r++}return r};
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const rmat=(m,n,lo,hi)=>Array.from({length:m},()=>Array.from({length:n},()=>R(lo,hi)));
// An m × n integer matrix with small entries and (almost always) rank r.
const ofRank=(m,n,r)=>{let A;for(let t=0;t<400;t++){A=mul(rmat(m,r,-2,2),rmat(r,n,-2,2));if(rank(A)===r&&A.every(w=>w.some(x=>x))&&A.flat().every(x=>Math.abs(x)<=9))return A}return A};
const PR=['distributive property','distributive properties','distributivity','distributive','distributive law','distributive laws','the distributive property','the distributive properties','the distributive law'];
const ZERO=['0','zero','the zero vector','0 vector','zero vector','the 0 vector'];

// ---- Chapter 1: Vector spaces ----
SECS.push(
{id:'1A',t:'ℝⁿ and ℂⁿ',
q:[
['complex numbers,proof','Prove that for every α ∈ ℂ with α ≠ 0 there is exactly one β ∈ ℂ with αβ = 1.',{proof:[
  'Write α = <i>a</i> + <i>bi</i> with <i>a</i>, <i>b</i> ∈ ℝ not both 0, so <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> > 0.',
  ['(<i>a</i> + <i>bi</i>)(<i>a</i> − <i>bi</i>) = <i>a</i><sup>2</sup> − (<i>bi</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>, a positive real number.',{e:'a^2+b^2',v:'a,b',show:'<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>'},'Your proof multiplied α by its conjugate. What is (a + bi)(a − bi)? Give an expression in a and b.'],
  ['Existence: let β = (<i>a</i> − <i>bi</i>)/(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>). Then αβ = (<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>)/(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>) = 1.',{l:[0.2,-0.4],show:'1/5, −2/5'},'For α = 1 + 2i, what are the real and imaginary parts of the β your proof gives? Separate them with a comma.'],
  'Uniqueness: suppose αβ = 1 and αβ′ = 1.',
  'Then β = β · 1 = β(αβ′) = (βα)β′ = 1 · β′ = β′, using associativity and commutativity of multiplication in ℂ.']},
 'Existence comes from the conjugate, which turns α into the positive real a² + b². Uniqueness is the usual trick: insert 1 = αβ′ and regroup.'],
['lists,proof','Prove that if <i>a</i> ∈ <b>F</b> and <i>x</i> ∈ <b>F</b><sup><i>n</i></sup> satisfy <i>ax</i> = 0, then <i>a</i> = 0 or <i>x</i> = 0.',{proof:[
  'Suppose <i>ax</i> = 0 and <i>a</i> ≠ 0. We show <i>x</i> = 0.',
  'Write <i>x</i> = (<i>x</i><sub>1</sub>, …, <i>x</i><sub><i>n</i></sub>). Then <i>ax</i> = (<i>ax</i><sub>1</sub>, …, <i>ax</i><sub><i>n</i></sub>) = (0, …, 0), so <i>ax</i><sub><i>k</i></sub> = 0 for each <i>k</i>.',
  ['Multiply each equation by 1/<i>a</i>, which exists because <i>a</i> ≠ 0.',{e:'1/a',v:'a',d:[.5,3],show:'1/<i>a</i>'},'Your proof multiplied each equation ax<sub>k</sub> = 0 by a scalar. Which one? Give it in terms of a.'],
  ['This gives <i>x</i><sub><i>k</i></sub> = (1/<i>a</i>)(<i>ax</i><sub><i>k</i></sub>) = (1/<i>a</i>) · 0 = 0 for each <i>k</i>.',{n:0},'What does each coordinate x<sub>k</sub> turn out to be?'],
  'So <i>x</i> = (0, …, 0) = 0. Hence if <i>a</i> ≠ 0 then <i>x</i> = 0; that is, <i>a</i> = 0 or <i>x</i> = 0.']},
 'Assume the first alternative fails and prove the second. Scalar multiplication in Fⁿ works coordinate by coordinate, and a nonzero scalar can be divided out.'],
['complex numbers','Compute ((−1 + √3 <i>i</i>)/2)<sup>3</sup>. Give its real and imaginary parts separated by a comma.',{l:[1,0],show:'1, 0'},'Squaring gives (1 − 2√3 i − 3)/4 = (−1 − √3 i)/2. Multiplying by (−1 + √3 i)/2 gives (1 + 3)/4 = 1. So this number is a cube root of 1.'],
['complex numbers','Find the square root of <i>i</i> whose real part is positive. Give its real and imaginary parts separated by a comma.',{l:[Math.SQRT1_2,Math.SQRT1_2],show:'1/√2, 1/√2'},'Try (a + ai)² = a² + 2a²i − a² = 2a²i. This is i when a² = 1/2, so a = 1/√2. The other root is −(1 + i)/√2.']],
g:[
['complex numbers','Product of complex numbers',()=>{const a=nz(-5,5),b=nz(-5,5),c=nz(-5,5),d=nz(-5,5),re=a*c-b*d,im=a*d+b*c;
  return{q:`Compute (${cx(a,b)})(${cx(c,d)}). Give the real and imaginary parts separated by a comma.`,a:{l:[re,im]},
  ex:`Expand and use i² = −1: (${S_(a)})(${S_(c)}) − (${S_(b)})(${S_(d)}) = ${S_(re)} is the real part and (${S_(a)})(${S_(d)}) + (${S_(b)})(${S_(c)}) = ${S_(im)} is the imaginary part.`}}],
['complex numbers','Multiplicative inverse of a complex number',()=>{const a=nz(-4,4),b=nz(-4,4),n=a*a+b*b;
  return{q:`Find 1/(${cx(a,b)}). Give the real and imaginary parts separated by a comma.`,a:{l:[a/n,-b/n],show:`${MATH.frac(a,n)}, ${MATH.frac(-b,n)}`},
  ex:`Multiply top and bottom by the conjugate ${cx(a,-b)}: the bottom becomes (${S_(a)})² + (${S_(b)})² = ${n}, so 1/(${cx(a,b)}) = (${cx(a,-b)})/${n}.`}}],
['lists','Linear combination of lists',()=>{const x=Array.from({length:4},()=>R(-5,5)),y=Array.from({length:4},()=>R(-5,5)),al=nz(-3,3),be=nz(-3,3),z=x.map((v,k)=>al*v+be*y[k]);
  return{q:`In ℝ<sup>4</sup>, let <i>x</i> = ${L_(x)} and <i>y</i> = ${L_(y)}. Compute ${cf(al)}<i>x</i> ${be<0?'−':'+'} ${cf(Math.abs(be))}<i>y</i>. Give its four coordinates separated by commas.`,a:{l:z},
  ex:`Addition and scalar multiplication in Fⁿ work coordinate by coordinate: for example the first coordinate is (${S_(al)})(${S_(x[0])}) + (${S_(be)})(${S_(y[0])}) = ${S_(z[0])}. The result is ${L_(z)}.`}}]]},

{id:'1B',t:'Definition of vector space',
q:[
['vector space axioms,proof','Prove that 0<i>v</i> = 0 for every <i>v</i> in a vector space <i>V</i>. (On the left 0 is a scalar; on the right it is the zero vector.)',{proof:[
  ['0<i>v</i> = (0 + 0)<i>v</i> = 0<i>v</i> + 0<i>v</i>.',{w:PR},'Which vector space axiom gives (0 + 0)v = 0v + 0v? Name it.'],
  'Add the additive inverse of 0<i>v</i> to both sides.',
  ['The left side becomes 0. The right side becomes 0<i>v</i> + (0<i>v</i> + (−0<i>v</i>)) = 0<i>v</i> + 0 = 0<i>v</i>, by associativity and then the additive identity.',{w:['additive identity','additive identity property','identity','the additive identity']},'Which axiom justifies 0v + 0 = 0v? Name it.'],
  'So 0 = 0<i>v</i>.']},
 'Only the axioms may be used. Split the scalar 0 as 0 + 0, distribute, then cancel one copy of 0v by adding its additive inverse.'],
['vector space axioms,proof','Prove that (−1)<i>v</i> = −<i>v</i> for every <i>v</i> in a vector space <i>V</i>.',{proof:[
  ['<i>v</i> + (−1)<i>v</i> = 1<i>v</i> + (−1)<i>v</i>.',{w:['multiplicative identity','multiplicative identity property','the multiplicative identity']},'Which axiom lets you replace v by 1v? Name it.'],
  '= (1 + (−1))<i>v</i>, by the distributive property.',
  '= 0<i>v</i> = 0, by the result that 0<i>v</i> = 0.',
  'So (−1)<i>v</i> is an additive inverse of <i>v</i>.',
  'Additive inverses in a vector space are unique, so (−1)<i>v</i> = −<i>v</i>.']},
 'Show that (−1)v does what −v does, namely adds to v to give 0, and then use uniqueness of additive inverses.'],
['vector space axioms','Give ℝ<sup>2</sup> the usual addition, but define scalar multiplication by λ(<i>x</i>, <i>y</i>) = (λ<i>x</i>, <i>y</i>). Exactly one vector space axiom fails. Which one? Answer with its name.',{w:PR,show:'the distributive property'},'(a + b)(x, y) = ((a + b)x, y), but a(x, y) + b(x, y) = ((a + b)x, 2y). These differ when y ≠ 0, so (a + b)v = av + bv fails. The other axioms hold: for example 1(x, y) = (x, y) and a(b(x, y)) = (ab)(x, y).'],
['function spaces,vector space axioms','In ℝ<sup>ℝ</sup>, the vector space of functions from ℝ to ℝ, what is the additive inverse of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 3<i>x</i>? Give it as a function of <i>x</i>.',{e:'-x^2+3x',show:'−<i>x</i><sup>2</sup> + 3<i>x</i>'},'The additive identity of ℝ^ℝ is the zero function, and (f + g)(x) = f(x) + g(x). So −f is the function x ↦ −f(x) = −x² + 3x.']],
g:[
['vector space axioms','Additive identity in an unusual vector space',()=>{const c=nz(-6,6),t=R(0,2),a=nz(-9,9),l=R(2,4);
  const add=c>0?`<i>x</i> + <i>y</i> − ${c}`:`<i>x</i> + <i>y</i> + ${-c}`,sc=c>0?`λ(<i>x</i> − ${c}) + ${c}`:`λ(<i>x</i> + ${-c}) − ${-c}`;
  const head=`On <i>V</i> = ℝ, define the addition <i>x</i> ⊕ <i>y</i> = ${add} and the scalar multiplication λ ⊙ <i>x</i> = ${sc}. With these, <i>V</i> is a vector space over ℝ.`;
  if(t===0)return{q:`${head} What is its additive identity?`,a:c,ex:`The identity e needs x ⊕ e = x, that is x + e − (${S_(c)}) = x, so e = ${S_(c)}. (The map x ↦ x − (${S_(c)}) turns V into ordinary ℝ.)`};
  if(t===1)return{q:`${head} What is the additive inverse of ${S_(a)}?`,a:2*c-a,ex:`The identity is ${S_(c)}, since x ⊕ ${S_(c)} = x. The inverse y of ${S_(a)} needs ${S_(a)} ⊕ y = ${S_(c)}: ${S_(a)} + y − (${S_(c)}) = ${S_(c)}, so y = ${S_(2*c-a)}.`};
  return{q:`${head} Compute ${l} ⊙ ${S_(a)}.`,a:l*(a-c)+c,ex:`${l}(${S_(a)} − (${S_(c)})) + (${S_(c)}) = ${S_(l*(a-c)+c)}.`}}],
['function spaces','Evaluating in a function space',()=>{const p=nz(-4,4),q=R(-6,6),r=nz(-5,5),al=nz(-3,3),be=nz(-3,3),t=R(-3,3),v=al*(p*t*t+q)+be*r*t;
  return{q:`In ℝ<sup>ℝ</sup>, let <i>f</i>(<i>x</i>) = ${MATH.poly([p,0,q]).s} and <i>g</i>(<i>x</i>) = ${MATH.poly([r,0]).s}. Find (${cf(al)}<i>f</i> ${be<0?'−':'+'} ${cf(Math.abs(be))}<i>g</i>)(${S_(t)}).`,a:v,
  ex:`Operations in ℝ^ℝ are pointwise: f(${S_(t)}) = ${S_(p*t*t+q)} and g(${S_(t)}) = ${S_(r*t)}, so the value is (${S_(al)})(${S_(p*t*t+q)}) + (${S_(be)})(${S_(r*t)}) = ${S_(v)}.`}}]]},

{id:'1C',t:'Subspaces',
q:[
['subspaces','For which real number <i>b</i> is {(<i>x</i>, <i>y</i>) ∈ ℝ<sup>2</sup> : <i>y</i> = 3<i>x</i> + <i>b</i>} a subspace of ℝ<sup>2</sup>?',{n:0},'A subspace must contain 0, and (0, 0) is on the line only if 0 = 3·0 + b, so b = 0. The line y = 3x is closed under addition and scaling. (By contrast {xy = 0}, the two axes, fails addition, and {x ≥ 0} fails scaling by −1.)','li1-7macbs'],
['direct sum,subspaces','In ℝ<sup>3</sup>, let <i>U</i> = {(<i>x</i>, <i>y</i>, <i>z</i>) : <i>x</i> + <i>y</i> + <i>z</i> = 0} and <i>W</i> = span((1, 1, <i>k</i>)). For which <i>k</i> is <i>U</i> + <i>W</i> not a direct sum?',{n:-2},'U + W is direct exactly when U ∩ W = {0}. The line W meets U in more than 0 exactly when (1, 1, k) ∈ U, that is 1 + 1 + k = 0, so k = −2.','li1-1y6ebi9'],
['subspaces,proof','Let <i>b</i> ∈ <b>F</b>. Prove that {(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) ∈ <b>F</b><sup>4</sup> : <i>x</i><sub>3</sub> = 5<i>x</i><sub>4</sub> + <i>b</i>} is a subspace of <b>F</b><sup>4</sup> if and only if <i>b</i> = 0.',{proof:[
  'Call the set <i>U</i>. Suppose <i>U</i> is a subspace. Then 0 ∈ <i>U</i>.',
  ['0 ∈ <i>U</i> means 0 = 5 · 0 + <i>b</i>, so <i>b</i> = 0.',{n:0},'What value of b does 0 ∈ U force?'],
  'Conversely, let <i>b</i> = 0. Then 0 ∈ <i>U</i>, since 0 = 5 · 0.',
  'If <i>x</i>, <i>y</i> ∈ <i>U</i>, then <i>x</i><sub>3</sub> + <i>y</i><sub>3</sub> = 5<i>x</i><sub>4</sub> + 5<i>y</i><sub>4</sub> = 5(<i>x</i><sub>4</sub> + <i>y</i><sub>4</sub>), so <i>x</i> + <i>y</i> ∈ <i>U</i>.',
  'If <i>x</i> ∈ <i>U</i> and λ ∈ <b>F</b>, then λ<i>x</i><sub>3</sub> = 5(λ<i>x</i><sub>4</sub>), so λ<i>x</i> ∈ <i>U</i>. Hence <i>U</i> is a subspace.']},
 'For "only if", use that every subspace contains 0. For "if", check the three conditions: 0 is in it, and it is closed under addition and under scalar multiplication.'],
['subspaces,proof','Prove that the intersection of two subspaces <i>U</i> and <i>W</i> of <i>V</i> is a subspace of <i>V</i>.',{proof:[
  ['Both <i>U</i> and <i>W</i> contain the zero vector, so it lies in <i>U</i> ∩ <i>W</i>.',{w:ZERO},'Which vector did your proof show is in U ∩ W first?'],
  'Let <i>u</i>, <i>v</i> ∈ <i>U</i> ∩ <i>W</i>. Then <i>u</i> + <i>v</i> ∈ <i>U</i>, since <i>U</i> is closed under addition, and likewise <i>u</i> + <i>v</i> ∈ <i>W</i>. So <i>u</i> + <i>v</i> ∈ <i>U</i> ∩ <i>W</i>.',
  'Let <i>u</i> ∈ <i>U</i> ∩ <i>W</i> and λ ∈ <b>F</b>. Then λ<i>u</i> ∈ <i>U</i> and λ<i>u</i> ∈ <i>W</i>, so λ<i>u</i> ∈ <i>U</i> ∩ <i>W</i>.',
  'So <i>U</i> ∩ <i>W</i> contains 0 and is closed under addition and scalar multiplication: it is a subspace.']},
 'Check the three subspace conditions, each time using that the property holds in U and in W separately.'],
['direct sum,subspaces','In ℝ<sup>3</sup>, let <i>U</i><sub>1</sub> = {(<i>x</i>, <i>y</i>, 0)}, <i>U</i><sub>2</sub> = {(0, 0, <i>z</i>)} and <i>U</i><sub>3</sub> = {(0, <i>y</i>, <i>y</i>)}. Any two of them meet only in 0, yet the sum is not direct. Find <i>u</i><sub>1</sub> ∈ <i>U</i><sub>1</sub> and <i>u</i><sub>2</sub> ∈ <i>U</i><sub>2</sub> with <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> + (0, 1, 1) = 0. Give the three coordinates of <i>u</i><sub>1</sub> and then the three of <i>u</i><sub>2</sub>, six numbers separated by commas.',{l:[0,-1,0,0,0,-1]},'u₁ + u₂ = (0, −1, −1). With u₁ = (a, b, 0) and u₂ = (0, 0, c) this forces a = 0, b = −1, c = −1. So 0 = (0, −1, 0) + (0, 0, −1) + (0, 1, 1) is a second way to write 0, and the sum is not direct. For three or more subspaces, pairwise intersections {0} are not enough.']],
g:[
['direct sum,subspaces','A plane and a line that fail to be direct',()=>{const a=nz(-4,4),b=nz(-4,4),c=[1,-1][R(0,1)],m=R(-3,3),k=-(a+b*m)/c;
  const pl=MATH.poly([a,0]).s.replace('x','<i>x</i>')+` ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>y</i> ${c<0?'−':'+'} <i>z</i>`;
  return{q:`In ℝ<sup>3</sup>, let <i>U</i> = {(<i>x</i>, <i>y</i>, <i>z</i>) : ${pl} = 0} and <i>W</i> = span((1, ${S_(m)}, <i>k</i>)). For which <i>k</i> is the sum <i>U</i> + <i>W</i> not direct?`,a:k,
  ex:`U + W is direct exactly when U ∩ W = {0}, and the line W meets U nontrivially exactly when (1, ${S_(m)}, k) ∈ U: ${S_(a)} + (${S_(b)})(${S_(m)}) ${c<0?'−':'+'} k = 0, so k = ${S_(k)}.`}}],
['sums of subspaces,direct sum','Splitting a vector across two lines',()=>{const u=R(-6,6),w=R(-6,6),a=u+w,b=u-w;
  return{q:`ℝ<sup>2</sup> = <i>U</i> ⊕ <i>W</i> with <i>U</i> = {(<i>t</i>, <i>t</i>)} and <i>W</i> = {(<i>t</i>, −<i>t</i>)}. Write ${L_([a,b])} = <i>u</i> + <i>w</i> with <i>u</i> ∈ <i>U</i> and <i>w</i> ∈ <i>W</i>. Give the first coordinate of <i>u</i> and the first coordinate of <i>w</i>, separated by a comma.`,a:{l:[u,w]},
  ex:`u = (s, s) and w = (t, −t) need s + t = ${S_(a)} and s − t = ${S_(b)}, so s = ${S_(u)} and t = ${S_(w)}. Since the sum is direct, this is the only way.`}}]]});

// ---- Chapter 2: Finite-dimensional vector spaces ----
SECS.push(
{id:'2A',t:'Span and linear independence',
q:[
['linear independence,span','In ℝ<sup>3</sup>, the list (1, 0, 1), (0, 1, 1), (2, 3, <i>k</i>) is linearly dependent for exactly one value of <i>k</i>. Find it.',{n:5},'A list is dependent exactly when some vector is in the span of the others (the linear dependence lemma). Here (2, 3, k) = a(1, 0, 1) + b(0, 1, 1) forces a = 2, b = 3, and then k = 2 + 3 = 5.','li1-gllfiu'],
['finite-dimensional,polynomials','Is the vector space P(ℝ) of all real polynomials finite-dimensional? Answer yes or no.',{w:['no']},'Any finite list of polynomials has a largest degree m, and x<sup>m+1</sup> is not in its span. So no finite list spans P(ℝ). Each polynomial has finitely many terms, but no single bound on the degree works for all of them.','li1-170jjd7'],
['linear independence,span,proof','Suppose <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub> is linearly independent in <i>V</i> and <i>w</i> ∈ <i>V</i> is not in span(<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub>). Prove that <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub>, <i>w</i> is linearly independent.',{proof:[
  'Suppose <i>a</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub><i>v</i><sub><i>m</i></sub> + <i>bw</i> = 0.',
  'If <i>b</i> ≠ 0, then <i>w</i> = −(<i>a</i><sub>1</sub>/<i>b</i>)<i>v</i><sub>1</sub> − … − (<i>a</i><sub><i>m</i></sub>/<i>b</i>)<i>v</i><sub><i>m</i></sub> lies in span(<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub>), which is false.',
  ['So <i>b</i> = 0.',{n:0},'What does your proof conclude about the coefficient b of w?'],
  'Then <i>a</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub><i>v</i><sub><i>m</i></sub> = 0, and independence of the <i>v</i>s gives <i>a</i><sub>1</sub> = … = <i>a</i><sub><i>m</i></sub> = 0.',
  'All coefficients are 0, so <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub>, <i>w</i> is linearly independent.']},
 'Take a combination equal to 0. The coefficient of w must vanish, or else w could be solved for; after that the old list\'s independence finishes the job.'],
['linear independence,proof','Suppose <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, <i>v</i><sub>3</sub>, <i>v</i><sub>4</sub> is linearly independent in <i>V</i>. Prove that <i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>, <i>v</i><sub>2</sub> − <i>v</i><sub>3</sub>, <i>v</i><sub>3</sub> − <i>v</i><sub>4</sub>, <i>v</i><sub>4</sub> is linearly independent.',{proof:[
  'Suppose <i>a</i>(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) + <i>b</i>(<i>v</i><sub>2</sub> − <i>v</i><sub>3</sub>) + <i>c</i>(<i>v</i><sub>3</sub> − <i>v</i><sub>4</sub>) + <i>d</i><i>v</i><sub>4</sub> = 0.',
  ['Regroup: <i>a</i><i>v</i><sub>1</sub> + (<i>b</i> − <i>a</i>)<i>v</i><sub>2</sub> + (<i>c</i> − <i>b</i>)<i>v</i><sub>3</sub> + (<i>d</i> − <i>c</i>)<i>v</i><sub>4</sub> = 0.',{e:'b-a',v:'a,b,c,d',show:'<i>b</i> − <i>a</i>'},'After regrouping, what is the coefficient of v<sub>2</sub>? Give it in terms of a, b, c, d.'],
  'Independence of <i>v</i><sub>1</sub>, …, <i>v</i><sub>4</sub> gives <i>a</i> = 0, <i>b</i> − <i>a</i> = 0, <i>c</i> − <i>b</i> = 0 and <i>d</i> − <i>c</i> = 0.',
  ['Working through these in order, <i>a</i> = <i>b</i> = <i>c</i> = <i>d</i> = 0.',{n:0},'What common value do a, b, c and d turn out to have?'],
  'So the new list is linearly independent.']},
 'Write a combination of the new list equal to 0, regroup it as a combination of the old list, and use the old list\'s independence.'],
['independent vs spanning length,linear independence','P<sub>3</sub>(ℝ) is spanned by the four polynomials 1, <i>x</i>, <i>x</i><sup>2</sup>, <i>x</i><sup>3</sup>. What is the largest number of vectors a linearly independent list in P<sub>3</sub>(ℝ) can have?',{n:4},'In a finite-dimensional space, every linearly independent list is at most as long as every spanning list. So no independent list has more than 4 vectors, and 1, x, x², x³ itself is independent with 4.']],
g:[
['span,linear independence','Coefficients of a linear combination',()=>{const p=R(-4,4),q=R(-4,4),a=nz(-5,5),b=nz(-5,5),w=[a+b,a-b,a*p+b*q];
  return{q:`In ℝ<sup>3</sup>, let <i>v</i><sub>1</sub> = ${L_([1,1,p])} and <i>v</i><sub>2</sub> = ${L_([1,-1,q])}. Find <i>a</i> and <i>b</i> with <i>av</i><sub>1</sub> + <i>bv</i><sub>2</sub> = ${L_(w)}. Give <i>a</i> and <i>b</i> separated by a comma, in that order.`,a:{l:[a,b]},
  ex:`The first two coordinates give a + b = ${S_(w[0])} and a − b = ${S_(w[1])}, so a = ${S_(a)} and b = ${S_(b)}. The third coordinate checks: (${S_(a)})(${S_(p)}) + (${S_(b)})(${S_(q)}) = ${S_(w[2])}. They are unique since v₁, v₂ is independent.`}}],
['linear independence,polynomials','A dependent list of polynomials',()=>{let a=nz(-3,3),b=nz(-3,3);while(Math.abs(a*b)>4){a=nz(-3,3);b=nz(-3,3)}const ab=a*b;
  return{q:`In P<sub>2</sub>(ℝ), the list 1 + ${S_(a)}<i>x</i>, <i>x</i> + ${S_(b)}<i>x</i><sup>2</sup>, <i>c</i> + <i>x</i><sup>2</sup> is linearly dependent for exactly one value of <i>c</i>. Find it.`.replace(/\+ −/g,'− ').replace(/ 1<i>x/g,' <i>x'),a:{n:-1/ab,show:MATH.frac(-1,ab)},
  ex:`Suppose α(1 + ${S_(a)}x) + β(x + ${S_(b)}x²) + γ(c + x²) = 0. The x coefficient gives β = ${S_(-a)}α, the x² coefficient gives γ = ${S_(-b)}β = ${S_(ab)}α, and the constant gives α + γc = α(1 + ${S_(ab)}c) = 0. A nonzero solution needs 1 + ${S_(ab)}c = 0, so c = ${MATH.frac(-1,ab)}.`.replace(/\+ −/g,'− ').replace(/([ (−])1([xαβγc])/g,'$1$2')}}]]},

{id:'2B',t:'Bases',
q:[
['basis,coordinates,proof','Prove that if <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>n</i></sub> is a basis of <i>V</i>, then every <i>v</i> ∈ <i>V</i> can be written in exactly one way as <i>a</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>a</i><sub><i>n</i></sub><i>v</i><sub><i>n</i></sub>.',{proof:[
  'Existence: a basis spans <i>V</i>, so <i>v</i> = <i>a</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>a</i><sub><i>n</i></sub><i>v</i><sub><i>n</i></sub> for some scalars.',
  'Uniqueness: suppose also <i>v</i> = <i>c</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>c</i><sub><i>n</i></sub><i>v</i><sub><i>n</i></sub>.',
  ['Subtracting, 0 = (<i>a</i><sub>1</sub> − <i>c</i><sub>1</sub>)<i>v</i><sub>1</sub> + … + (<i>a</i><sub><i>n</i></sub> − <i>c</i><sub><i>n</i></sub>)<i>v</i><sub><i>n</i></sub>.',{e:'a-c',v:'a,c',show:'<i>a</i> − <i>c</i>'},'Writing a and c for a<sub>k</sub> and c<sub>k</sub>, what is the coefficient of v<sub>k</sub> after subtracting?'],
  'A basis is linearly independent, so every <i>a</i><sub><i>k</i></sub> − <i>c</i><sub><i>k</i></sub> = 0.',
  'So <i>a</i><sub><i>k</i></sub> = <i>c</i><sub><i>k</i></sub> for each <i>k</i>: the two expressions are the same.']},
 'Spanning gives existence and independence gives uniqueness: subtract two expressions for the same vector.'],
['basis,polynomials,proof','Let <i>U</i> = {<i>p</i> ∈ P<sub>4</sub>(<b>F</b>) : <i>p</i>(6) = 0}. Prove that (<i>x</i> − 6), (<i>x</i> − 6)<sup>2</sup>, (<i>x</i> − 6)<sup>3</sup>, (<i>x</i> − 6)<sup>4</sup> is a basis of <i>U</i>.',{proof:[
  'Each (<i>x</i> − 6)<sup><i>k</i></sup> with <i>k</i> ≥ 1 has degree at most 4 and is 0 at <i>x</i> = 6, so it lies in <i>U</i>.',
  'They are linearly independent: in a combination equal to 0, the polynomials have degrees 1, 2, 3, 4, so the coefficient of the degree 4 one must be 0, then the degree 3 one, and so on down.',
  'They span <i>U</i>: for <i>p</i> ∈ <i>U</i>, expand <i>p</i>(<i>x</i>) = <i>p</i>((<i>x</i> − 6) + 6) by the binomial theorem to get <i>p</i> = <i>c</i><sub>0</sub> + <i>c</i><sub>1</sub>(<i>x</i> − 6) + … + <i>c</i><sub>4</sub>(<i>x</i> − 6)<sup>4</sup>.',
  ['Putting <i>x</i> = 6 gives <i>c</i><sub>0</sub> = <i>p</i>(6) = 0, so <i>p</i> is in the span of (<i>x</i> − 6), …, (<i>x</i> − 6)<sup>4</sup>.',{n:0},'What is the constant coefficient c<sub>0</sub> for p ∈ U?'],
  ['Hence the list is a basis of <i>U</i>.',{n:4},'How many vectors are in the basis your proof found?']]},
 'Show the list lies in U, is independent (distinct degrees) and spans U (rewrite p in powers of x − 6 and use p(6) = 0).'],
['basis','In ℝ<sup>3</sup>, which standard basis vectors <i>e</i><sub><i>k</i></sub> can be added to (1, 1, 0), (0, 0, 1) to give a basis of ℝ<sup>3</sup>? Give all such <i>k</i>, separated by commas.',{l:[1,2],set:1},'Adding e_k gives a basis exactly when e_k is not in span((1, 1, 0), (0, 0, 1)) = {(s, s, t)}. e₃ = (0, 0, 1) is in it; e₁ = (1, 0, 0) and e₂ = (0, 1, 0) are not, since their first two coordinates differ.'],
['coordinates,basis','<i>U</i> = {(<i>x</i><sub>1</sub>, …, <i>x</i><sub>5</sub>) ∈ ℝ<sup>5</sup> : <i>x</i><sub>1</sub> = 3<i>x</i><sub>2</sub>, <i>x</i><sub>3</sub> = 7<i>x</i><sub>4</sub>} has the basis (3, 1, 0, 0, 0), (0, 0, 7, 1, 0), (0, 0, 0, 0, 1). Find the coordinates of (6, 2, 14, 2, 5) in this basis, separated by commas.',{l:[2,2,5]},'The 2nd coordinate of the vector is the coefficient of the first basis vector, the 4th is the coefficient of the second, and the 5th is the coefficient of the third: 2(3, 1, 0, 0, 0) + 2(0, 0, 7, 1, 0) + 5(0, 0, 0, 0, 1) = (6, 2, 14, 2, 5).']],
g:[
['coordinates,basis','Coordinates in a basis of ℝ²',()=>{let P;do{P=[[R(-3,3),R(-3,3)],[R(-3,3),R(-3,3)]]}while(Math.abs(P[0][0]*P[1][1]-P[0][1]*P[1][0])!==1);const a=R(-5,5),b=R(-5,5),v=[a*P[0][0]+b*P[0][1],a*P[1][0]+b*P[1][1]];
  return{q:`<i>v</i><sub>1</sub> = ${L_([P[0][0],P[1][0]])}, <i>v</i><sub>2</sub> = ${L_([P[0][1],P[1][1]])} is a basis of ℝ<sup>2</sup>. Find the coordinates of ${L_(v)} in this basis. Give the coefficients of <i>v</i><sub>1</sub> and <i>v</i><sub>2</sub>, separated by a comma.`,a:{l:[a,b]},
  ex:`Solve a v₁ + b v₂ = ${L_(v)}: a·${S_(P[0][0])} + b·${S_(P[0][1])} = ${S_(v[0])} and a·${S_(P[1][0])} + b·${S_(P[1][1])} = ${S_(v[1])} give a = ${S_(a)}, b = ${S_(b)}.`}}],
['coordinates,polynomials,basis','Coordinates in powers of x − c',()=>{const c=nz(-3,3),A=nz(-3,3),B=R(-5,5),C=R(-5,5),p=MATH.poly([A,B,C]),c0=A*c*c+B*c+C,c1=2*A*c+B;
  return{q:`1, <i>x</i> − ${S_(c)}, (<i>x</i> − ${S_(c)})<sup>2</sup> is a basis of P<sub>2</sub>(ℝ). Find the coordinates of <i>p</i>(<i>x</i>) = ${p.s} in this basis, separated by commas.`.replace(/− −/g,'+ '),a:{l:[c0,c1,A]},
  ex:`Write p = c₀ + c₁(x − ${S_(c)}) + c₂(x − ${S_(c)})². Then c₂ = ${S_(A)} (the x² coefficient), c₀ = p(${S_(c)}) = ${S_(c0)} and c₁ = p′(${S_(c)}) = ${S_(c1)}.`.replace(/− −/g,'+ ')}}]]},

{id:'2C',t:'Dimension',
q:[
['dimension,basis','A subspace <i>U</i> of ℝ<sup>7</sup> is spanned by a list of length 3 and contains a linearly independent list of length 3. What is dim <i>U</i>?',{n:3},'The spanning list contains a basis, so dim U ≤ 3. The independent list extends to a basis, so dim U ≥ 3. This comparison, used both ways, is also why all bases have the same length.','li1-n4cza1'],
['dimension of a sum,dimension,proof','Prove that if <i>U</i> and <i>W</i> are 5-dimensional subspaces of ℝ<sup>9</sup>, then <i>U</i> ∩ <i>W</i> ≠ {0}.',{proof:[
  'dim(<i>U</i> ∩ <i>W</i>) = dim <i>U</i> + dim <i>W</i> − dim(<i>U</i> + <i>W</i>).',
  ['<i>U</i> + <i>W</i> is a subspace of ℝ<sup>9</sup>, so dim(<i>U</i> + <i>W</i>) ≤ 9.',{n:9},'What upper bound on dim(U + W) did your proof use?'],
  ['So dim(<i>U</i> ∩ <i>W</i>) ≥ 5 + 5 − 9 = 1.',{n:1},'What lower bound on dim(U ∩ W) does this give?'],
  'A subspace of positive dimension contains a nonzero vector, so <i>U</i> ∩ <i>W</i> ≠ {0}.']},
 'Use the formula for the dimension of a sum, with the bound that a subspace of ℝ⁹ has dimension at most 9.'],
['dimension,proof','Prove that if <i>V</i> is finite-dimensional and <i>U</i> is a subspace of <i>V</i> with dim <i>U</i> = dim <i>V</i>, then <i>U</i> = <i>V</i>.',{proof:[
  'Let <i>u</i><sub>1</sub>, …, <i>u</i><sub><i>m</i></sub> be a basis of <i>U</i>, so <i>m</i> = dim <i>U</i> = dim <i>V</i>.',
  'This list is linearly independent in <i>V</i>.',
  ['A linearly independent list in <i>V</i> of length dim <i>V</i> is a basis of <i>V</i>.',{n:6},'If dim V = 6, how long must a linearly independent list in V be for this to make it a basis?'],
  'So <i>u</i><sub>1</sub>, …, <i>u</i><sub><i>m</i></sub> spans <i>V</i>: each <i>v</i> ∈ <i>V</i> is a combination of vectors in <i>U</i>, and <i>U</i> is closed under combinations, so <i>v</i> ∈ <i>U</i>.',
  'Hence <i>V</i> ⊆ <i>U</i> ⊆ <i>V</i>, so <i>U</i> = <i>V</i>.']},
 'A basis of U is an independent list in V of the right length, so it is already a basis of V.'],
['dimension,polynomials','Let <i>U</i> = {<i>p</i> ∈ P<sub>4</sub>(ℝ) : ∫<sub>−1</sub><sup>1</sup> <i>p</i> = 0}. What is dim <i>U</i>?',{n:4},'U ≠ P₄(ℝ) because 1 ∉ U, so dim U ≤ 4. And x, x³, x² − 1/3, x⁴ − 1/5 are in U and independent (distinct degrees), so dim U ≥ 4.']],
g:[
['dimension,subspaces','Dimension of a sum',()=>{let u=R(3,6),w=R(3,6),i=R(1,2);return{q:`dim U = ${u}, dim W = ${w} and dim(U ∩ W) = ${i}. Find dim(U + W).`,a:u+w-i,ex:`dim(U+W) = dim U + dim W − dim(U∩W) = ${u} + ${w} − ${i} = ${u+w-i}.`}}],
['dimension,polynomials','Dimension of polynomials',()=>{let n=R(3,9);return{q:`What is the dimension of the space of real polynomials of degree at most ${n}?`,a:n+1,ex:`1, x, …, x<sup>${n}</sup> is a basis with ${n+1} vectors. The constant counts.`}}],
['dimension,span','Dimension of a span',()=>{const m=R(3,4),r=R(1,m),A=ofRank(m,4,r),d=rank(A);
  return{q:`What is the dimension of span(${A.map(L_).join(', ')}) in ℝ<sup>4</sup>?`,a:d,
  ex:`Put the vectors in the rows of a matrix and row reduce. Row operations do not change the span, and the nonzero rows left at the end are linearly independent, so they form a basis of the span. ${d} nonzero rows remain, so the dimension is ${d}.`}}],
['dimension,polynomials,subspaces','Polynomials with given roots',()=>{const n=R(3,7),k=R(1,3),pts=[];while(pts.length<k){const a=R(-4,4);if(!pts.includes(a))pts.push(a)}pts.sort((a,b)=>a-b);
  return{q:`Let <i>U</i> = {<i>p</i> ∈ P<sub>${n}</sub>(ℝ) : ${pts.map(a=>`<i>p</i>(${S_(a)})`).join(' = ')} = 0}. What is dim <i>U</i>?`,a:n+1-k,
  ex:`p ∈ U exactly when p = ${pts.map(a=>a?`(x ${a<0?'+':'−'} ${Math.abs(a)})`:'x').join('')}q with q of degree at most ${n-k}. So the products of ${pts.map(a=>a?`(x ${a<0?'+':'−'} ${Math.abs(a)})`:'x').join('')} with 1, x, …, x<sup>${n-k}</sup> form a basis: dim U = ${n+1-k}.`}}]]});

// ---- Final exam: its own problems, none of them in a quiz ----
const FIN={q:[
['complex numbers','Find the square root of −8 − 6<i>i</i> whose real part is positive. Give its real and imaginary parts separated by a comma.',{l:[1,-3]},'Set (a + bi)² = a² − b² + 2abi = −8 − 6i, so a² − b² = −8 and ab = −3. With a > 0 this gives a = 1, b = −3: (1 − 3i)² = 1 − 6i − 9 = −8 − 6i. The other root is −1 + 3i.'],
['vector space axioms,proof','Prove that a vector space has only one additive identity.',{proof:[
  'Suppose 0 and 0′ are both additive identities of <i>V</i>.',
  '0′ = 0′ + 0, because 0 is an additive identity.',
  ['0′ + 0 = 0 + 0′.',{w:['commutativity','commutative','commutative property','commutative law','the commutative property']},'Which axiom gives 0′ + 0 = 0 + 0′? Name it.'],
  '0 + 0′ = 0, because 0′ is an additive identity.',
  'So 0′ = 0.']},
 'Combine the two identities in one sum, 0′ + 0, and evaluate it each way.'],
['subspaces,proof','Let <i>U</i> and <i>W</i> be subspaces of <i>V</i>. Prove that if <i>U</i> ∪ <i>W</i> is a subspace of <i>V</i>, then <i>U</i> ⊆ <i>W</i> or <i>W</i> ⊆ <i>U</i>.',{proof:[
  'Suppose not: then there are <i>u</i> ∈ <i>U</i> with <i>u</i> ∉ <i>W</i>, and <i>w</i> ∈ <i>W</i> with <i>w</i> ∉ <i>U</i>.',
  '<i>U</i> ∪ <i>W</i> is a subspace, so <i>s</i> = <i>u</i> + <i>w</i> ∈ <i>U</i> ∪ <i>W</i>.',
  ['If <i>s</i> ∈ <i>U</i>, then <i>w</i> = <i>s</i> − <i>u</i> ∈ <i>U</i>, which is false.',{e:'s-u',v:'s,u',show:'<i>s</i> − <i>u</i>'},'Write s = u + w. If s ∈ U, your proof wrote w using s and u. What is w?'],
  'If <i>s</i> ∈ <i>W</i>, then <i>u</i> = <i>s</i> − <i>w</i> ∈ <i>W</i>, which is false.',
  'Either way there is a contradiction, so <i>U</i> ⊆ <i>W</i> or <i>W</i> ⊆ <i>U</i>.']},
 'Argue by contradiction: take one vector from each subspace outside the other, and ask where their sum can lie.'],
['subspaces,function spaces','For which real number <i>c</i> is {<i>f</i> : <i>f</i> is continuous on [0, 1] and ∫<sub>0</sub><sup>1</sup> <i>f</i> = <i>c</i>} a subspace of the space of continuous real functions on [0, 1]?',{n:0},'A subspace contains the zero function, whose integral is 0, so c = 0. For c = 0 the set is closed under addition and scaling because the integral is linear.'],
['subspaces,polynomials','Is the set of real polynomials of degree exactly 3, together with the zero polynomial, a subspace of P(ℝ)? Answer yes or no.',{w:['no']},'It is not closed under addition: x³ and −x³ + x both have degree 3, but their sum x has degree 1.'],
['direct sum,proof','Prove that for subspaces <i>U</i> and <i>W</i> of <i>V</i>, the sum <i>U</i> + <i>W</i> is a direct sum if and only if <i>U</i> ∩ <i>W</i> = {0}.',{proof:[
  'Suppose <i>U</i> + <i>W</i> is direct, and let <i>v</i> ∈ <i>U</i> ∩ <i>W</i>.',
  ['Then 0 = <i>v</i> + (−<i>v</i>) with <i>v</i> ∈ <i>U</i> and −<i>v</i> ∈ <i>W</i>. The only way to write 0 is 0 + 0, so <i>v</i> = 0.',{w:ZERO},'What does uniqueness force v to be?'],
  'Conversely, suppose <i>U</i> ∩ <i>W</i> = {0}, and let 0 = <i>u</i> + <i>w</i> with <i>u</i> ∈ <i>U</i> and <i>w</i> ∈ <i>W</i>.',
  'Then <i>u</i> = −<i>w</i> ∈ <i>W</i>, so <i>u</i> ∈ <i>U</i> ∩ <i>W</i> = {0}. So <i>u</i> = 0, and then <i>w</i> = 0.',
  'So 0 can be written only as 0 + 0, which is the test for a direct sum.']},
 'Use the test: a sum is direct exactly when 0 has only the trivial expression as a sum.'],
['linear independence','For which real numbers <i>t</i> is the list (1, 1, <i>t</i>), (1, <i>t</i>, 1), (<i>t</i>, 1, 1) linearly dependent in ℝ<sup>3</sup>? Give all such <i>t</i>, separated by commas.',{l:[1,-2],set:1},'For t = 1 all three vectors are equal. Otherwise row reduce, or compute the determinant, (t + 2)(t − 1)², which is 0 for t = 1 and t = −2. For t = −2 the three vectors add up to 0.'],
['linear independence,span,proof','Suppose <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub> is linearly independent in <i>V</i> and <i>w</i> ∈ <i>V</i>. Prove that if <i>v</i><sub>1</sub> + <i>w</i>, …, <i>v</i><sub><i>m</i></sub> + <i>w</i> is linearly dependent, then <i>w</i> ∈ span(<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub>).',{proof:[
  'There are <i>a</i><sub>1</sub>, …, <i>a</i><sub><i>m</i></sub>, not all 0, with <i>a</i><sub>1</sub>(<i>v</i><sub>1</sub> + <i>w</i>) + … + <i>a</i><sub><i>m</i></sub>(<i>v</i><sub><i>m</i></sub> + <i>w</i>) = 0.',
  'Rearranging, <i>a</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub><i>v</i><sub><i>m</i></sub> = −(<i>a</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub>)<i>w</i>.',
  'If <i>a</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub> = 0, the left side is a combination equal to 0 with coefficients not all 0, contradicting independence. So <i>a</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub> ≠ 0.',
  ['Dividing, <i>w</i> = −(<i>a</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub><i>v</i><sub><i>m</i></sub>)/(<i>a</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub>), which is in span(<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>m</i></sub>).',{l:[-0.4,-0.6],show:'−2/5, −3/5'},'Take m = 2 with a<sub>1</sub> = 2 and a<sub>2</sub> = 3. Then w = c<sub>1</sub>v<sub>1</sub> + c<sub>2</sub>v<sub>2</sub>. Give c<sub>1</sub> and c<sub>2</sub>, separated by a comma.']]},
 'Expand the dependence relation and collect the w terms. The total coefficient of w cannot be 0, so w can be solved for.'],
['basis,direct sum,proof','Prove that every subspace <i>U</i> of a finite-dimensional vector space <i>V</i> has a subspace <i>W</i> of <i>V</i> with <i>V</i> = <i>U</i> ⊕ <i>W</i>.',{proof:[
  'Take a basis <i>u</i><sub>1</sub>, …, <i>u</i><sub><i>m</i></sub> of <i>U</i>. It is linearly independent in <i>V</i>, so it extends to a basis <i>u</i><sub>1</sub>, …, <i>u</i><sub><i>m</i></sub>, <i>w</i><sub>1</sub>, …, <i>w</i><sub><i>n</i></sub> of <i>V</i>.',
  ['Let <i>W</i> = span(<i>w</i><sub>1</sub>, …, <i>w</i><sub><i>n</i></sub>).',{n:4},'If dim V = 7 and dim U = 3, how many vectors w<sub>1</sub>, …, w<sub>n</sub> are added?'],
  '<i>V</i> = <i>U</i> + <i>W</i>: every <i>v</i> ∈ <i>V</i> is a combination of the whole basis, which is a vector of <i>U</i> plus a vector of <i>W</i>.',
  ['<i>U</i> ∩ <i>W</i> = {0}: if <i>v</i> = <i>a</i><sub>1</sub><i>u</i><sub>1</sub> + … + <i>a</i><sub><i>m</i></sub><i>u</i><sub><i>m</i></sub> = <i>c</i><sub>1</sub><i>w</i><sub>1</sub> + … + <i>c</i><sub><i>n</i></sub><i>w</i><sub><i>n</i></sub>, then moving everything to one side and using independence of the basis makes every coefficient 0, so <i>v</i> = 0.',{n:0},'What are the coefficients a<sub>i</sub> and c<sub>j</sub>, by independence of the basis?'],
  'A sum with trivial intersection is direct, so <i>V</i> = <i>U</i> ⊕ <i>W</i>.']},
 'Extend a basis of U to a basis of V, and let W be spanned by the new vectors.'],
['dimension,basis,proof','Prove that if dim <i>V</i> = <i>n</i>, then every list of <i>n</i> vectors that spans <i>V</i> is a basis of <i>V</i>.',{proof:[
  'Let <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>n</i></sub> span <i>V</i>.',
  'Every spanning list contains a basis: removing some of its vectors (possibly none) leaves a basis of <i>V</i>.',
  ['Every basis of <i>V</i> has length dim <i>V</i> = <i>n</i>.',{w:['n']},'How long is every basis of V, in terms of n?'],
  'So no vector was removed, and <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>n</i></sub> is itself a basis.']},
 'Cut the spanning list down to a basis and count: there is nothing to cut.'],
['dimension of a sum,direct sum,proof','Suppose <i>U</i> and <i>W</i> are subspaces of ℝ<sup>8</sup> with dim <i>U</i> = 3, dim <i>W</i> = 5 and <i>U</i> + <i>W</i> = ℝ<sup>8</sup>. Prove that ℝ<sup>8</sup> = <i>U</i> ⊕ <i>W</i>.',{proof:[
  ['Since <i>U</i> + <i>W</i> = ℝ<sup>8</sup>, dim(<i>U</i> + <i>W</i>) = 8.',{n:8},'What is dim(U + W)?'],
  'dim(<i>U</i> + <i>W</i>) = dim <i>U</i> + dim <i>W</i> − dim(<i>U</i> ∩ <i>W</i>).',
  ['So 8 = 3 + 5 − dim(<i>U</i> ∩ <i>W</i>), and dim(<i>U</i> ∩ <i>W</i>) = 0.',{n:0},'What is dim(U ∩ W)?'],
  'A subspace of dimension 0 is {0}, so <i>U</i> ∩ <i>W</i> = {0}.',
  'With trivial intersection the sum is direct: ℝ<sup>8</sup> = <i>U</i> ⊕ <i>W</i>.']},
 'Compute dim(U ∩ W) from the formula for the dimension of a sum, then use that U + W is direct when U ∩ W = {0}.'],
['dimension,complex numbers','ℂ<sup>2</sup> is also a vector space over ℝ, if only real scalars are allowed. What is its dimension over ℝ?',{n:4},'(1, 0), (i, 0), (0, 1), (0, i) is a basis over ℝ: (a + bi, c + di) = a(1, 0) + b(i, 0) + c(0, 1) + d(0, i) in exactly one way. Over ℂ the dimension is 2.'],
['dimension,function spaces','<i>S</i> = {1, 2, 3, 4, 5}. What is the dimension of <b>F</b><sup><i>S</i></sup>, the space of functions from <i>S</i> to <b>F</b>?',{n:5},'The functions that are 1 at one point of S and 0 at the others form a basis: f is the combination with coefficients f(1), …, f(5). So F^S is like F⁵.'],
['linear independence,independent vs spanning length','Is the list (1, 2), (3, 4), (5, 6) linearly independent in ℝ<sup>2</sup>? Answer yes or no.',{w:['no']},'ℝ² is spanned by two vectors, and an independent list is no longer than a spanning list, so three vectors in ℝ² are always dependent. Here (5, 6) = 2(3, 4) − (1, 2).']],
g:[
['complex numbers','Quotient of complex numbers',()=>{let c,d,re,im,a,b;do{c=nz(-3,3);d=nz(-3,3);re=nz(-4,4);im=nz(-4,4);a=re*c-im*d;b=re*d+im*c}while(!a||!b);
  return{q:`Compute (${cx(a,b)})/(${cx(c,d)}). Give the real and imaginary parts separated by a comma.`,a:{l:[re,im]},
  ex:`Multiply top and bottom by ${cx(c,-d)}: the bottom becomes ${c*c+d*d} and the top ${cx(re*(c*c+d*d),im*(c*c+d*d))}. So the quotient is ${cx(re,im)}; check: (${cx(re,im)})(${cx(c,d)}) = ${cx(a,b)}.`}}],
['lists','An unknown list in an equation',()=>{const x=Array.from({length:4},()=>R(-5,5)),u=Array.from({length:4},()=>R(-6,6)),al=[-3,-2,2,3][R(0,3)],v=x.map((t,k)=>al*t+u[k]);
  return{q:`Find <i>x</i> ∈ ℝ<sup>4</sup> with ${S_(al)}<i>x</i> + ${L_(u)} = ${L_(v)}. Give its four coordinates separated by commas.`,a:{l:x},
  ex:`Subtract ${L_(u)} and divide by ${S_(al)}, coordinate by coordinate: x = (${L_(v)} − ${L_(u)})/${S_(al)} = ${L_(x)}.`}}],
['vector space axioms','Positive reals as a vector space',()=>{const t=R(0,2),a=R(2,9),b=R(2,5),l=R(2,3);
  const head='The positive reals <i>V</i> = (0, ∞) form a vector space over ℝ with addition <i>x</i> ⊕ <i>y</i> = <i>xy</i> and scalar multiplication λ ⊙ <i>x</i> = <i>x</i><sup>λ</sup>.';
  if(t===0)return{q:`${head} What is the additive inverse of ${a}?`,a:{n:1/a,show:`1/${a}`},ex:`The additive identity is 1, since x ⊕ 1 = x. The inverse y of ${a} needs ${a}y = 1, so y = 1/${a}.`};
  if(t===1)return{q:`${head} Compute ${l} ⊙ ${a}.`,a:a**l,ex:`${l} ⊙ ${a} = ${a}<sup>${l}</sup> = ${a**l}.`};
  return{q:`${head} Compute ${l} ⊙ (${a} ⊕ ${b}).`,a:(a*b)**l,ex:`${a} ⊕ ${b} = ${a*b}, and ${l} ⊙ ${a*b} = ${a*b}<sup>${l}</sup> = ${(a*b)**l}. (Distributivity says this also equals (${l} ⊙ ${a}) ⊕ (${l} ⊙ ${b}) = ${a**l} · ${b**l}.)`}}],
['direct sum,polynomials','Even and odd parts of a polynomial',()=>{const cs=[nz(-4,4),R(-5,5),R(-5,5),R(-5,5),R(-6,6)];if(!cs[1]&&!cs[3])cs[3]=nz(-5,5);const p=MATH.poly(cs),ev=MATH.poly([cs[0],0,cs[2],0,cs[4]]),od=MATH.poly([cs[1],0,cs[3],0]);
  return{q:`P<sub>4</sub>(ℝ) = <i>U</i><sub>e</sub> ⊕ <i>U</i><sub>o</sub>, where <i>U</i><sub>e</sub> is the even polynomials (<i>p</i>(−<i>x</i>) = <i>p</i>(<i>x</i>)) and <i>U</i><sub>o</sub> the odd ones (<i>p</i>(−<i>x</i>) = −<i>p</i>(<i>x</i>)). Write <i>p</i>(<i>x</i>) = ${p.s} as <i>u</i> + <i>w</i> with <i>u</i> ∈ <i>U</i><sub>e</sub> and <i>w</i> ∈ <i>U</i><sub>o</sub>. Give <i>u</i> as a polynomial in <i>x</i>.`,a:{e:ev.e,show:ev.s},
  ex:`u = (p(x) + p(−x))/2 keeps the even powers and w = (p(x) − p(−x))/2 the odd ones: u = ${ev.s} and w = ${od.s}. The sum is direct, so this split is the only one.`}}],
['span,polynomials','A constant forced by a span',()=>{const a=nz(-6,6),b=nz(-5,5),c=nz(-5,5),k=a+c*b;
  const sp=(s,n)=>`${s} ${n<0?'−':'+'} ${Math.abs(n)}`;
  return{q:`For which <i>k</i> is <i>x</i><sup>2</sup> ${c<0?'−':'+'} ${Math.abs(c)===1?'':Math.abs(c)}<i>x</i> + <i>k</i> in span(${sp('<i>x</i><sup>2</sup>',a)}, ${sp('<i>x</i>',b)}) in P<sub>2</sub>(ℝ)?`,a:k,
  ex:`A combination α(x² ${a<0?'−':'+'} ${Math.abs(a)}) + β(x ${b<0?'−':'+'} ${Math.abs(b)}) must match the x² and x coefficients, so α = 1 and β = ${S_(c)}. Its constant term is then ${S_(a)} + (${S_(c)})(${S_(b)}) = ${S_(k)}.`}}],
['coordinates,basis','Coordinates in the basis 1, 1 + x, 1 + x + x²',()=>{const a=R(-6,6),b=R(-6,6),c=nz(-5,5),p=MATH.poly([c,b,a]);
  return{q:`1, 1 + <i>x</i>, 1 + <i>x</i> + <i>x</i><sup>2</sup> is a basis of P<sub>2</sub>(ℝ). Find the coordinates of ${p.s} in this basis, separated by commas.`,a:{l:[a-b,b-c,c]},
  ex:`Write it as α + β(1 + x) + γ(1 + x + x²). Match coefficients: x² gives γ = ${S_(c)}, x gives β + γ = ${S_(b)}, so β = ${S_(b-c)}, and the constant gives α + β + γ = ${S_(a)}, so α = ${S_(a-b)}.`}}],
['dimension of a sum,dimension','Dimension of an intersection',()=>{let U,W,du,dw,ds;do{U=ofRank(2,4,2);const t=R(0,2),c=()=>mul([[nz(-2,2),R(-2,2)]],U)[0];W=t===0?ofRank(2,4,2):t===1?[c(),ofRank(1,4,1)[0]]:[c(),mul([[R(-2,2),nz(-2,2)]],U)[0]];du=rank(U);dw=rank(W);ds=rank([...U,...W])}while(du<2||dw<2||W.flat().some(x=>Math.abs(x)>9));
  return{q:`In ℝ<sup>4</sup>, let <i>U</i> = span(${U.map(L_).join(', ')}) and <i>W</i> = span(${W.map(L_).join(', ')}). What is dim(<i>U</i> ∩ <i>W</i>)?`,a:du+dw-ds,
  ex:`dim U = ${du} and dim W = ${dw}. U + W is spanned by all four vectors, which row reduce to ${ds} nonzero rows, so dim(U + W) = ${ds}. Then dim(U ∩ W) = ${du} + ${dw} − ${ds} = ${du+dw-ds}.`}}],
['dimension,polynomials','Dimension of the even polynomials',()=>{const n=R(3,10),d=Math.floor(n/2)+1;
  return{q:`What is the dimension of the subspace of P<sub>${n}</sub>(ℝ) made of the even polynomials, those with <i>p</i>(−<i>x</i>) = <i>p</i>(<i>x</i>)?`,a:d,
  ex:`A polynomial is even exactly when only even powers appear, so 1, x², …, x<sup>${2*(d-1)}</sup> is a basis: ${d} vectors.`}}]]};

course('li1',{chs:{1:'Vector spaces',2:'Finite-dimensional vector spaces'},fresh:1,secs:SECS,fin:FIN});}
