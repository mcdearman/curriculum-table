// Eigenvalues, by the sections of Axler, Linear Algebra Done Right, 4th edition, chapters 4 and 5.
// Each section has a quiz of 5 to 10 typed problems or proofs; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const fm=x=>String(x).replace(/-/g,'−'),MX=A=>'['+A.map(r=>'['+r.map(fm).join(', ')+']').join(', ')+']';
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const PZ=cs=>({s:MATH.poly(cs,'<i>z</i>').s,e:MATH.poly(cs,'z').e});
const lf=r=>r===0?'<i>z</i>':`(<i>z</i> ${r>0?'−':'+'} ${Math.abs(r)})`,le=r=>`(z-(${r}))`;
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
// A 2×2 integer matrix S·diag(l1, l2)·S⁻¹ with S = [[1, p], [m, 1 + pm]] (det S = 1): (1, m) is an eigenvector for l1.
const dg=(l1,l2,p,m)=>mul(mul([[1,p],[m,1+p*m]],[[l1,0],[0,l2]]),[[1+p*m,-p],[-m,1]]);
SECS.push(
{id:'4',t:'Polynomials',
q:[
['real polynomials,zeros of polynomials','<i>p</i> is a polynomial of degree 5 with real coefficients. At least how many real zeros must <i>p</i> have?',{n:1},'Nonreal zeros of a real polynomial come in conjugate pairs λ, λ̄ with equal multiplicity. Over ℂ p has 5 zeros counted with multiplicity, an odd number, so at least one is real.'],
['division algorithm,polynomials','Divide <i>z</i><sup>4</sup> + 1 by <i>z</i><sup>2</sup> + 1. What is the remainder?',{n:2},'z<sup>4</sup> + 1 = (z<sup>2</sup> + 1)(z<sup>2</sup> − 1) + 2, and the remainder 2 has degree less than 2.'],
['zeros of polynomials,proof','Prove that a nonzero polynomial <i>p</i> ∈ 𝒫(𝐅) of degree <i>m</i> has at most <i>m</i> distinct zeros in 𝐅.',{proof:[
  'Use induction on m. If m = 0, p is a nonzero constant and has no zeros.',
  'Suppose m ≥ 1 and the result holds for degree m − 1. If p has no zeros we are done, so let λ be a zero of p.',
  ['Since p(λ) = 0, p(z) = (z − λ)q(z) for a polynomial q of degree m − 1.',{e:'m-1',v:'m',d:[1,9]},'What is the degree of q, in terms of m?'],
  'If w ≠ λ is another zero, then 0 = p(w) = (w − λ)q(w) with w − λ ≠ 0, so q(w) = 0.',
  ['By induction q has at most m − 1 distinct zeros, so p has at most (m − 1) + 1 = m.',{e:'m',v:'m',d:[1,9]},'Your count adds λ to the zeros of q. What total bound do you get, in terms of m?']]},
 'Factor out one zero with the division algorithm, then every other zero is a zero of the quotient, which has smaller degree.'],
['real polynomials,complex numbers,proof','Prove that if <i>p</i> has real coefficients and λ ∈ ℂ is a zero of <i>p</i>, then λ̄ is also a zero of <i>p</i>.',{proof:[
  'Write p(z) = a<sub>0</sub> + a<sub>1</sub>z + … + a<sub>m</sub>z<sup>m</sup> with every a<sub>k</sub> real.',
  'Then 0 = p(λ) = a<sub>0</sub> + a<sub>1</sub>λ + … + a<sub>m</sub>λ<sup>m</sup>.',
  'Take complex conjugates. Conjugation respects sums and products, and the conjugate of λ<sup>k</sup> is λ̄<sup>k</sup>.',
  ['Each a<sub>k</sub> is real, so its conjugate is a<sub>k</sub> itself, and the conjugate of 0 is 0.',{n:0},'What is the conjugate of p(λ) = 0?'],
  'So 0 = a<sub>0</sub> + a<sub>1</sub>λ̄ + … + a<sub>m</sub>λ̄<sup>m</sup> = p(λ̄).']},
 'Conjugate the equation p(λ) = 0. Real coefficients do not change, so the conjugated equation says p(λ̄) = 0.']],
g:[
['division algorithm,zeros of polynomials','Remainder on division by a linear factor',()=>{const cs=[nz(-3,3),R(-5,5),R(-5,5),R(-6,6)],c=nz(-3,3),p=PZ(cs),r=cs.reduce((s,a)=>s*c+a,0);
  return{q:`Find the remainder when <i>p</i>(<i>z</i>) = ${p.s} is divided by ${lf(c).replace(/^\(|\)$/g,'')}.`,a:r,
  ex:`By the division algorithm p(z) = (z − ${fm(c)})q(z) + r with r a constant. Put z = ${fm(c)}: r = p(${fm(c)}) = ${fm(r)}.`}}],
['zeros of polynomials,polynomials','Zeros of a cubic with integer zeros',()=>{const r=[];while(r.length<3){const x=R(-5,5);if(!r.includes(x))r.push(x)}
  const cs=[1,-(r[0]+r[1]+r[2]),r[0]*r[1]+r[0]*r[2]+r[1]*r[2],-r[0]*r[1]*r[2]],p=PZ(cs);
  return{q:`Find all zeros of <i>p</i>(<i>z</i>) = ${p.s}. They are integers. Give them separated by commas.`,a:{l:r,set:1},
  ex:`p(z) = ${r.map(lf).join('')}. Try the divisors of the constant term, divide out each zero you find, and solve the quadratic that is left.`}}],
['real polynomials,complex numbers','Real quadratic factor from a complex zero',()=>{const a=R(-4,4),b=R(1,4),p=PZ([1,-2*a,a*a+b*b]),bi=(b===1?'':b)+'<i>i</i>',L=(sg)=>a?`${fm(a)} ${sg} ${bi}`:(sg==='+'?bi:'−'+bi);
  return{q:`A polynomial with real coefficients has ${L('+')} as a zero. Give the monic real quadratic that divides it, as a polynomial in <i>z</i>.`,
  a:{e:p.e,v:'z',show:p.s},ex:`Its conjugate ${L('−')} is a zero too, and (z − λ)(z − λ̄) = z² − 2 Re(λ) z + |λ|² = ${p.s}.`}}]]},

{id:'5A',t:'Invariant subspaces',
q:[
['eigenvectors,eigenvalues','By definition, <i>v</i> is an eigenvector of <i>T</i> with eigenvalue λ when <i>Tv</i> = λ<i>v</i> and <i>v</i> meets one more condition. Which single vector can never be an eigenvector? Type it.',{w:['0','zero','the zero vector','zero vector','v = 0','v ≠ 0']},'Zero is excluded: T0 = λ0 holds for every λ, so allowing it would make every number an eigenvalue.','li3-1xj0z04'],
['eigenvalues,linear independence','<i>T</i> is an operator on a 7-dimensional vector space. At most how many distinct eigenvalues can <i>T</i> have?',{n:7},'Eigenvectors for distinct eigenvalues are linearly independent, and a linearly independent list in a 7-dimensional space has length at most 7.','li3-ky09uf'],
['eigenvalues,invariant subspaces','<i>D</i>(<i>p</i>) = <i>p</i>′ is the differentiation operator on 𝒫<sub>4</sub>(ℝ). Find its only eigenvalue.',{n:0},'Dp = λp with λ ≠ 0 is impossible: the degree of p′ is lower than that of p unless p is constant, and then p′ = 0. The nonzero constants are eigenvectors with eigenvalue 0.'],
['linear independence,eigenvectors,proof','Suppose <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub> are eigenvectors of <i>T</i> with eigenvalues λ<sub>1</sub> ≠ λ<sub>2</sub>. Prove that <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub> is linearly independent.',{proof:[
  'Suppose a<sub>1</sub>v<sub>1</sub> + a<sub>2</sub>v<sub>2</sub> = 0 for scalars a<sub>1</sub>, a<sub>2</sub>.',
  'Apply T − λ<sub>2</sub>I. It sends v<sub>2</sub> to 0 and v<sub>1</sub> to (λ<sub>1</sub> − λ<sub>2</sub>)v<sub>1</sub>, so a<sub>1</sub>(λ<sub>1</sub> − λ<sub>2</sub>)v<sub>1</sub> = 0.',
  ['λ<sub>1</sub> − λ<sub>2</sub> ≠ 0 and v<sub>1</sub> ≠ 0, so a<sub>1</sub> = 0.',{n:0},'What did your proof find a<sub>1</sub> to be?'],
  'Then a<sub>2</sub>v<sub>2</sub> = 0 with v<sub>2</sub> ≠ 0, so a<sub>2</sub> = 0.',
  'Only the trivial combination gives 0, so the list is linearly independent.']},
 'Apply T − λ₂I to kill one vector and keep a nonzero multiple of the other. Eigenvectors are nonzero, which is what lets you cancel.']],
g:[
['eigenvalues','Eigenvalues of a 2×2 matrix',()=>{const l1=R(-5,5);let l2=R(-5,5);while(l2===l1)l2=R(-5,5);const A=dg(l1,l2,R(-1,1),nz(-2,2));
  return{q:`Find the eigenvalues of ${MX(A)}. Give them separated by commas.`,a:{l:[l1,l2],set:1},
  ex:`λ is an eigenvalue exactly when the matrix minus λI is not invertible: (${fm(A[0][0])} − λ)(${fm(A[1][1])} − λ) − (${fm(A[0][1])})(${fm(A[1][0])}) = 0, that is ${MATH.poly([1,-(l1+l2),l1*l2],'λ').s} = 0, so λ = ${fm(l1)} or ${fm(l2)}.`.replace(/− −/g,'+ ').replace(/\+ −/g,'− ')}}],
['eigenvalues,diagonalization','Powers through eigenvectors',()=>{let l=R(2,4),k=R(2,4),c=R(2,5);return{q:`Tv = ${l}v. If T<sup>${k}</sup>(${c}v) = m·v, what is m?`,a:c*l**k,ex:`Each application multiplies by ${l}: ${c} × ${l}<sup>${k}</sup> = ${c*l**k}.`}}],
['polynomials of operators,eigenvalues','Polynomial applied to a diagonal operator',()=>{const d1=R(-3,3),d2=R(-3,3),b=R(-5,5),c=R(-6,6),x=nz(-3,3),y=nz(-3,3),p=PZ([1,b,c]),P=t=>t*t+b*t+c,cx=(d,v)=>d===0?'0':d===1?`<i>${v}</i>`:d===-1?`−<i>${v}</i>`:`${fm(d)}<i>${v}</i>`;
  return{q:`<i>T</i> ∈ ℒ(ℝ²) is <i>T</i>(<i>x</i>, <i>y</i>) = (${cx(d1,'x')}, ${cx(d2,'y')}) and <i>p</i>(<i>z</i>) = ${p.s}. Find <i>p</i>(<i>T</i>)(${fm(x)}, ${fm(y)}). Give the two coordinates separated by commas.`,
  a:{l:[P(d1)*x,P(d2)*y]},ex:`T acts on each coordinate by a scalar, so p(T) multiplies the first by p(${fm(d1)}) = ${fm(P(d1))} and the second by p(${fm(d2)}) = ${fm(P(d2))}: (${fm(P(d1)*x)}, ${fm(P(d2)*y)}).`}}]]},

{id:'5B',t:'The minimal polynomial',
q:[
['existence of eigenvalues,complex numbers,proof','Prove that every operator <i>T</i> on a finite-dimensional nonzero complex vector space <i>V</i> has an eigenvalue.',{proof:[
  'Let n = dim V > 0 and choose v ∈ V with v ≠ 0.',
  ['The list v, Tv, …, T<sup>n</sup>v is linearly dependent, because its length is more than dim V.',{e:'n+1',v:'n',d:[1,9]},'How long is the list v, Tv, …, Tⁿv, in terms of n?'],
  'So there is a nonzero polynomial p of smallest degree m ≥ 1 with p(T)v = 0. (m ≥ 1 because v ≠ 0.)',
  ['Over ℂ, p has a zero λ, so p(z) = (z − λ)q(z) with deg q = m − 1.',{e:'m-1',v:'m',d:[1,9]},'What is the degree of q, in terms of m?'],
  'q(T)v ≠ 0, because q is nonzero and has smaller degree than m.',
  'And 0 = p(T)v = (T − λI)(q(T)v), so q(T)v is an eigenvector with eigenvalue λ.']},
 'The complex numbers are used once, to factor p and find λ. Over ℝ the polynomial might be z² + 1, and rotation by 90° really has no eigenvalue.','li3-ibyvil'],
['eigenvalues,complex numbers','<i>T</i> ∈ ℒ(ℝ²) is rotation by 90°, <i>T</i>(<i>x</i>, <i>y</i>) = (−<i>y</i>, <i>x</i>). How many real eigenvalues does <i>T</i> have?',{n:0},'(−y, x) = λ(x, y) gives −y = λx and x = λy, so x = −λ²x and y = −λ²y. With λ real, 1 + λ² > 0, so x = y = 0. No line through 0 is kept in place. Over ℂ the eigenvalues are ±i.','li3-1sbk2gh'],
['minimal polynomial','Find the minimal polynomial of the operator on 𝐅² with matrix [[2, 1], [0, 2]]. Give it as a polynomial in <i>z</i>.',{e:'(z-2)^2',v:'z',show:'(<i>z</i> − 2)<sup>2</sup>'},'A − 2I = [[0, 1], [0, 0]] is not 0 but its square is, so (z − 2)² kills A and no monic polynomial of degree 1 (that is, no z − λ) does.'],
['minimal polynomial,eigenvalues','The minimal polynomial of <i>T</i> ∈ ℒ(ℂ<sup>5</sup>) is (<i>z</i> − 1)<sup>2</sup>(<i>z</i> + 3). List the eigenvalues of <i>T</i>, separated by commas.',{l:[1,-3],set:1},'The eigenvalues are exactly the zeros of the minimal polynomial: 1 and −3.'],
['minimal polynomial,polynomials of operators','<i>T</i> ∈ ℒ(<i>V</i>) satisfies <i>T</i><sup>2</sup> = 3<i>T</i> − 2<i>I</i>, and <i>T</i> is not a scalar multiple of <i>I</i>. Find the minimal polynomial of <i>T</i>, as a polynomial in <i>z</i>.',{e:'z^2-3z+2',v:'z',show:'<i>z</i><sup>2</sup> − 3<i>z</i> + 2'},'q(z) = z² − 3z + 2 satisfies q(T) = 0, so the minimal polynomial divides it. Degree 1 would mean T − λI = 0. So it is q itself, (z − 1)(z − 2).'],
['minimal polynomial','dim <i>V</i> = 6. What is the largest possible degree of the minimal polynomial of an operator on <i>V</i>?',{n:6},'The minimal polynomial has degree at most dim V. A cyclic operator, such as a single 6×6 Jordan block, reaches 6.'],
['minimal polynomial,eigenvalues,proof','Let <i>p</i> be the minimal polynomial of <i>T</i>. Prove that every eigenvalue of <i>T</i> is a zero of <i>p</i>.',{proof:[
  'Let λ be an eigenvalue of T, and v ≠ 0 with Tv = λv.',
  ['Applying T again and again gives T<sup>k</sup>v = λ<sup>k</sup>v for every k ≥ 0.',{n:9},'For instance, if Tv = 3v, then T²v = c·v. What is c?'],
  'Write p(z) = a<sub>0</sub> + a<sub>1</sub>z + … + z<sup>m</sup>. Then p(T)v = a<sub>0</sub>v + a<sub>1</sub>λv + … + λ<sup>m</sup>v = p(λ)v.',
  ['p(T) is the zero operator, so p(λ)v = p(T)v = 0.',{n:0},'What is p(T)v?'],
  'Since v ≠ 0, the scalar p(λ) must be 0.']},
 'On an eigenvector every polynomial in T acts as the same polynomial in λ. The converse, that every zero of p is an eigenvalue, also holds.']],
g:[
['minimal polynomial,eigenvalues','Minimal polynomial of a diagonal matrix',()=>{const v=[];while(v.length<3){const x=R(-4,4);if(!v.includes(x))v.push(x)}
  const pat=[[0,0,1],[0,1,1],[0,1,2],[0,1,0]][R(0,3)],d=pat.map(j=>v[j]),ds=[...new Set(d)];
  return{q:`Find the minimal polynomial of the diagonal matrix with diagonal entries ${d.map(fm).join(', ')}. Give it as a polynomial in <i>z</i>.`,
  a:{e:ds.map(le).join('*'),v:'z',show:ds.map(lf).join('')},ex:`A polynomial kills a diagonal matrix exactly when it vanishes at every diagonal entry. The smallest monic one has each distinct entry once: ${ds.map(lf).join('')}.`}}]]},

{id:'5C',t:'Upper-triangular matrices',
q:[
['invertibility,upper-triangular matrices','For which <i>t</i> is the matrix [[1, 4, 2], [0, <i>t</i> − 3, 5], [0, 0, 2]] not invertible?',{n:3},'An upper-triangular matrix is invertible exactly when every diagonal entry is nonzero. The diagonal is 1, t − 3, 2, so t = 3.'],
['upper-triangular matrices,minimal polynomial','<i>T</i> ∈ ℒ(ℂ<sup>3</sup>) has an upper-triangular matrix with diagonal entries 2, 2, 7. What is the smallest possible degree of its minimal polynomial?',{n:2},'The diagonal entries are the eigenvalues, 2 and 7, and both are zeros of the minimal polynomial, so its degree is at least 2. The diagonal matrix with entries 2, 2, 7 has minimal polynomial (z − 2)(z − 7).'],
['upper-triangular matrices,invariant subspaces,proof','Suppose <i>T</i> ∈ ℒ(<i>V</i>) has an upper-triangular matrix with respect to the basis <i>v</i><sub>1</sub>, …, <i>v<sub>n</sub></i>. Prove that span(<i>v</i><sub>1</sub>, …, <i>v<sub>k</sub></i>) is invariant under <i>T</i> for each <i>k</i>.',{proof:[
  'Column j of ℳ(T) holds the coefficients of Tv<sub>j</sub> in terms of v<sub>1</sub>, …, v<sub>n</sub>.',
  ['The entries below the diagonal are 0, so Tv<sub>j</sub> is a combination of v<sub>1</sub>, …, v<sub>j</sub> alone.',{e:'j',v:'j',d:[1,9]},'In column j of an upper-triangular matrix, at most how many entries can be nonzero? Give it in terms of j.'],
  'Fix k. For each j ≤ k, span(v<sub>1</sub>, …, v<sub>j</sub>) ⊆ span(v<sub>1</sub>, …, v<sub>k</sub>), so Tv<sub>j</sub> ∈ span(v<sub>1</sub>, …, v<sub>k</sub>).',
  'Any u in the span is a<sub>1</sub>v<sub>1</sub> + … + a<sub>k</sub>v<sub>k</sub>, and Tu = a<sub>1</sub>Tv<sub>1</sub> + … + a<sub>k</sub>Tv<sub>k</sub> is in the span too.',
  'So T maps span(v<sub>1</sub>, …, v<sub>k</sub>) into itself.']},
 'Read the matrix column by column: column j says where Tv_j goes. The converse holds as well, which is how Axler turns triangular matrices into a statement about invariant subspaces.'],
['upper-triangular matrices,minimal polynomial,real polynomials','<i>T</i> ∈ ℒ(ℝ²) is rotation by 90°, <i>T</i>(<i>x</i>, <i>y</i>) = (−<i>y</i>, <i>x</i>). Does <i>T</i> have an upper-triangular matrix with respect to some basis of ℝ²? Answer yes or no.',{w:['no']},'The first vector of such a basis would be an eigenvector, and T has no real eigenvalue. Put another way, its minimal polynomial z² + 1 is not a product of real linear factors.']],
g:[
['eigenvalues','Eigenvalues of a triangular matrix',()=>{let a=R(-4,6),d=R(-4,6),b=R(1,9);if(a==d)d++;return{q:`Find the larger eigenvalue of [[${a}, ${b}], [0, ${d}]].`,a:Math.max(a,d),ex:`For an upper-triangular matrix the eigenvalues are the diagonal entries: ${a} and ${d}.`}}],
['upper-triangular matrices,eigenvalues','Eigenvalues of a 3×3 upper-triangular matrix',()=>{const d=[R(-4,4),R(-4,4),R(-4,4)],A=[[d[0],R(-5,5),R(-5,5)],[0,d[1],R(-5,5)],[0,0,d[2]]],ds=[...new Set(d)];
  return{q:`List the distinct eigenvalues of ${MX(A)}, each once, separated by commas.`,a:{l:ds,set:1},ex:`The eigenvalues of an upper-triangular matrix are its diagonal entries: ${d.map(fm).join(', ')}. The entries above the diagonal do not matter.`}}],
['upper-triangular matrices,polynomials of operators','Diagonal of a power of a triangular matrix',()=>{const d=[nz(-3,3),nz(-3,3),nz(-3,3)],k=R(2,3),A=[[d[0],R(-4,4),R(-4,4)],[0,d[1],R(-4,4)],[0,0,d[2]]];
  return{q:`Let <i>A</i> = ${MX(A)}. Give the diagonal entries of <i>A</i><sup>${k}</sup>, from top left to bottom right, separated by commas.`,a:{l:d.map(x=>x**k)},
  ex:`Products of upper-triangular matrices are upper-triangular, and their diagonals multiply entry by entry: ${d.map(x=>`(${fm(x)})<sup>${k}</sup>`).join(', ')} = ${d.map(x=>fm(x**k)).join(', ')}.`}}]]},

{id:'5D',t:'Diagonalizable operators',
q:[
['eigenspaces,diagonalization','<i>T</i> ∈ ℒ(ℝ²) has matrix [[1, 1], [0, 1]], and its only eigenvalue is 1. What is dim <i>E</i>(1, <i>T</i>)?',{n:1},'E(1, T) = null(T − I), and T − I = [[0, 1], [0, 0]] has null space span((1, 0)). One dimension is less than 2, so the eigenvectors do not span ℝ² and T is not diagonalizable. Its minimal polynomial is (z − 1)².','li3-1hat0ct'],
['eigenspaces,diagonalization','<i>T</i> ∈ ℒ(ℂ<sup>4</sup>) is diagonalizable, its only eigenvalues are 3 and −1, and dim <i>E</i>(3, <i>T</i>) = 3. What is dim <i>E</i>(−1, <i>T</i>)?',{n:1},'T is diagonalizable exactly when the dimensions of its eigenspaces add up to dim V = 4. So dim E(−1, T) = 4 − 3 = 1.'],
['diagonalization,minimal polynomial','Four operators on ℂ<sup>4</sup> have minimal polynomials <i>z</i><sup>2</sup> − 1, (<i>z</i> − 1)<sup>2</sup>(<i>z</i> + 1), <i>z</i><sup>3</sup> − <i>z</i> and <i>z</i><sup>2</sup>. How many of the four are diagonalizable?',{n:2},'An operator is diagonalizable exactly when its minimal polynomial is a product of distinct linear factors. z² − 1 = (z − 1)(z + 1) and z³ − z = z(z − 1)(z + 1) qualify; (z − 1)²(z + 1) and z² repeat a factor.'],
['diagonalization,linear independence,proof','Suppose <i>T</i> ∈ ℒ(<i>V</i>) has dim <i>V</i> distinct eigenvalues. Prove that <i>T</i> is diagonalizable.',{proof:[
  'Let n = dim V, and let λ<sub>1</sub>, …, λ<sub>n</sub> be the distinct eigenvalues, with eigenvectors v<sub>1</sub>, …, v<sub>n</sub>.',
  'Eigenvectors for distinct eigenvalues are linearly independent, so v<sub>1</sub>, …, v<sub>n</sub> is linearly independent.',
  ['A linearly independent list whose length equals dim V is a basis of V.',{w:['basis','a basis']},'What is a linearly independent list of length dim V? Answer in one word.'],
  'With respect to this basis, Tv<sub>k</sub> = λ<sub>k</sub>v<sub>k</sub>, so column k of ℳ(T) has λ<sub>k</sub> in place k and 0 elsewhere.',
  'So ℳ(T) is diagonal, and T is diagonalizable.']},
 'Distinct eigenvalues give enough independent eigenvectors to fill a basis. The converse fails: I is diagonalizable with one eigenvalue.']],
g:[
['eigenvectors,diagonalization','Eigenvector of a diagonalizable matrix',()=>{const l1=R(-4,4);let l2=R(-4,4);while(l2===l1)l2=R(-4,4);const p=nz(-2,2),m=nz(-3,3),A=dg(l1,l2,p,m);
  return{q:`<i>A</i> = ${MX(A)} has eigenvalues ${fm(l1)} and ${fm(l2)}. Find the eigenvector of <i>A</i> for ${fm(l1)} of the form (1, <i>y</i>). Give <i>y</i>.`,a:m,
  ex:`Solve (A − (${fm(l1)})I)(1, y) = 0. The first row gives ${fm(A[0][0]-l1)} + (${fm(A[0][1])})y = 0, so y = ${fm(m)}. Check: A(1, ${fm(m)}) = (${fm(l1)}, ${fm(l1*m)}) = ${fm(l1)}·(1, ${fm(m)}).`}}],
['diagonalization,eigenvalues','Power of a diagonalizable matrix',()=>{const l1=R(-3,3);let l2=R(-3,3);while(l2===l1)l2=R(-3,3);const p=nz(-1,1),m=nz(-2,2),A=dg(l1,l2,p,m),k=3,P=mul(mul(A,A),A);
  return{q:`<i>A</i> = ${MX(A)} has eigenvector (1, ${fm(m)}) for ${fm(l1)} and (${fm(p)}, ${fm(1+p*m)}) for ${fm(l2)}. Find the top-left entry of <i>A</i><sup>3</sup>.`,a:P[0][0],
  ex:`A = SDS⁻¹ with S = ${MX([[1,p],[m,1+p*m]])} (its columns are the eigenvectors) and D = diag(${fm(l1)}, ${fm(l2)}). Then A³ = SD³S⁻¹ with S⁻¹ = ${MX([[1+p*m,-p],[-m,1]])}, whose top-left entry is ${fm(1+p*m)}·(${fm(l1)})³ + (${fm(p)})·(${fm(-m)})·(${fm(l2)})³ = ${fm(P[0][0])}.`}}],
['gershgorin disks,eigenvalues','Gershgorin disk radius',()=>{const A=[0,1,2].map(()=>[0,1,2].map(()=>R(-5,5))),j=R(0,2),r=A[j].reduce((s,x,k)=>k===j?s:s+Math.abs(x),0);
  return{q:`For <i>A</i> = ${MX(A)}, find the radius of the Gershgorin disk centred at the diagonal entry in row ${j+1}.`,a:r,
  ex:`The disk for row ${j+1} has centre A<sub>${j+1}${j+1}</sub> = ${fm(A[j][j])} and radius the sum of the absolute values of the other entries of that row: ${A[j].filter((x,k)=>k!==j).map(x=>Math.abs(x)).join(' + ')} = ${r}. Every eigenvalue lies in one of the three disks.`}}]]},

{id:'5E',t:'Commuting operators',
q:[
['commuting operators,invariant subspaces,proof','Suppose <i>S</i>, <i>T</i> ∈ ℒ(<i>V</i>) commute. Prove that null <i>S</i> is invariant under <i>T</i>.',{proof:[
  'Let v ∈ null S, so Sv = 0. We must show Tv ∈ null S.',
  'Since ST = TS, S(Tv) = T(Sv).',
  ['T(Sv) = T(0) = 0, because a linear map sends 0 to 0.',{n:0},'What is T(Sv) when v ∈ null S?'],
  'So S(Tv) = 0, that is, Tv ∈ null S.']},
 'Commuting lets you move T past S. The same argument shows that range S and every eigenspace of S are invariant under T.'],
['commuting operators,eigenvalues','<i>S</i> = [[0, 1], [0, 0]] and <i>T</i> = [[0, 0], [1, 0]] each have 0 as their only eigenvalue. Find the eigenvalues of <i>S</i> + <i>T</i>, separated by commas.',{l:[1,-1],set:1},'S + T = [[0, 1], [1, 0]] swaps the coordinates: (1, 1) ↦ (1, 1) and (1, −1) ↦ −(1, −1). So the eigenvalues are 1 and −1, not sums of eigenvalues of S and T. That rule needs S and T to commute, and here ST ≠ TS.'],
['commuting operators,eigenvectors','<i>A</i> = [[2, 1], [0, 3]] and <i>B</i> = [[1, 4], [0, 5]] commute, and (1, 1) is an eigenvector of <i>A</i> with eigenvalue 3. What is its eigenvalue for <i>B</i>?',{n:5},'AB = BA = [[2, 13], [0, 15]]. E(3, A) is one-dimensional and invariant under B, so (1, 1) is an eigenvector of B too: B(1, 1) = (5, 5).'],
['commuting operators,diagonalization','<i>T</i> = [[<i>a</i>, <i>b</i>], [<i>c</i>, <i>d</i>]] commutes with <i>S</i> = [[1, 0], [0, 2]]. What must <i>b</i> be?',{n:0},'ST = [[a, b], [2c, 2d]] and TS = [[a, 2b], [c, 2d]]. So b = 2b and 2c = c, giving b = c = 0. Commuting with a diagonal operator with distinct entries forces T to be diagonal in the same basis.']],
g:[
['commuting operators','Make two matrices commute',()=>{const a=R(-4,4),c=R(-4,4),e=nz(-4,4),t=R(-4,4),f=t+e*c-a*e;
  return{q:`<i>A</i> = ${MX([[a,1],[0,c]])} and <i>B</i> = [[${fm(t)}, ${fm(e)}], [0, <i>f</i>]]. For which <i>f</i> do <i>A</i> and <i>B</i> commute?`,a:f,
  ex:`Both are upper triangular, so AB and BA have the same diagonal and both have 0 in the lower left. The top-right entries are (${fm(a)})(${fm(e)}) + f for AB and (${fm(t)})(1) + (${fm(e)})(${fm(c)}) for BA. Setting them equal gives f = ${fm(f)}.`}}],
['commuting operators,upper-triangular matrices,eigenvalues','Eigenvalues of a sum or product of commuting operators',()=>{const s=[R(-3,3),R(-3,3),R(-3,3)],t=[R(-3,3),R(-3,3),R(-3,3)],sum=R(0,1),v=[...new Set(s.map((x,j)=>sum?x+t[j]:x*t[j]))];
  return{q:`<i>S</i>, <i>T</i> ∈ ℒ(ℂ<sup>3</sup>) commute, so some basis makes both matrices upper triangular. In such a basis <i>S</i> has diagonal ${s.map(fm).join(', ')} and <i>T</i> has diagonal ${t.map(fm).join(', ')}. List the distinct eigenvalues of ${sum?'<i>S</i> + <i>T</i>':'<i>ST</i>'}, each once.`,a:{l:v,set:1},
  ex:`In that basis ${sum?'S + T':'ST'} is upper triangular too, and its diagonal is the entrywise ${sum?'sum':'product'}: ${s.map((x,j)=>fm(sum?x+t[j]:x*t[j])).join(', ')}. Its eigenvalues are those entries.`}}]]}
);

// The final exam. None of these are in the section quizzes: the same ideas, with other statements to prove and new shapes.
const FIN={q:[
['minimal polynomial,eigenvalues,proof','Let <i>p</i> be the minimal polynomial of <i>T</i> ∈ ℒ(<i>V</i>). Prove that every zero of <i>p</i> in 𝐅 is an eigenvalue of <i>T</i>.',{proof:[
  'Let λ ∈ 𝐅 with p(λ) = 0.',
  ['Then p(z) = (z − λ)q(z) for a monic polynomial q of degree deg p − 1.',{e:'d-1',v:'d',d:[1,9]},'If deg p = d, what is deg q?'],
  'q(T) ≠ 0, because q has smaller degree than the minimal polynomial. So there is u ∈ V with q(T)u ≠ 0.',
  ['0 = p(T)u = (T − λI)(q(T)u).',{n:0},'What is p(T)u?'],
  'So q(T)u is a nonzero vector sent to 0 by T − λI: it is an eigenvector, and λ is an eigenvalue.']},
 'Split off the factor z − λ and use minimality to find a vector that the other factor does not kill.'],
['diagonalization,minimal polynomial,proof','Suppose <i>T</i> ∈ ℒ(<i>V</i>) satisfies <i>T</i><sup>2</sup> = <i>I</i>, where 𝐅 is ℝ or ℂ. Prove that <i>T</i> is diagonalizable.',{proof:[
  ['The polynomial q(z) = z² − 1 satisfies q(T) = T² − I = 0.',{e:'z^2-1',v:'z'},'Which polynomial in z does T satisfy?'],
  'So the minimal polynomial of T divides q.',
  ['q(z) = (z − 1)(z + 1), a product of distinct linear factors, since 1 ≠ −1.',{l:[1,-1],set:1},'What are the zeros of q?'],
  'Every monic divisor of q is z − 1, z + 1 or (z − 1)(z + 1), each a product of distinct linear factors.',
  'An operator whose minimal polynomial is a product of distinct linear factors is diagonalizable.']},
 'A polynomial that kills T bounds the minimal polynomial from above. Here every divisor has distinct linear factors.'],
['real polynomials,zeros of polynomials,proof','Prove that every polynomial of odd degree with real coefficients has a real zero.',{proof:[
  'Let p have real coefficients and odd degree m. Over ℂ, p factors as c(z − λ<sub>1</sub>)⋯(z − λ<sub>m</sub>), so it has m zeros counted with multiplicity.',
  'If λ is a nonreal zero, so is λ̄, because p has real coefficients, and they have the same multiplicity.',
  ['So the nonreal zeros, counted with multiplicity, come in pairs: their number is even.',{n:2},'Nonreal zeros come in groups of what size?'],
  'An odd number m minus an even number is odd, so at least one zero, counted with multiplicity, is not nonreal: it is real.']},
 'Pair each nonreal zero with its conjugate. An odd total cannot be made of pairs.'],
['eigenvalues,invertibility,proof','Suppose <i>T</i> ∈ ℒ(<i>V</i>) is invertible and λ is an eigenvalue of <i>T</i>. Prove that λ ≠ 0 and that 1/λ is an eigenvalue of <i>T</i><sup>−1</sup>.',{proof:[
  'Let v ≠ 0 with Tv = λv.',
  'If λ = 0 then Tv = 0 with v ≠ 0, so T is not injective, which is impossible. So λ ≠ 0.',
  'Apply T<sup>−1</sup> to Tv = λv: v = λT<sup>−1</sup>v.',
  ['Divide by λ: T<sup>−1</sup>v = (1/λ)v, with the same v ≠ 0.',{n:.25,show:'1/4'},'If λ = 4, what eigenvalue of T⁻¹ does v have?'],
  'So 1/λ is an eigenvalue of T<sup>−1</sup>, with the same eigenvector.']},
 'T and T⁻¹ share eigenvectors, with reciprocal eigenvalues.'],
['commuting operators,eigenspaces,proof','Suppose <i>S</i>, <i>T</i> ∈ ℒ(<i>V</i>) commute and λ ∈ 𝐅. Prove that the eigenspace <i>E</i>(λ, <i>S</i>) is invariant under <i>T</i>.',{proof:[
  'Let v ∈ E(λ, S), so Sv = λv. We must show S(Tv) = λ(Tv).',
  'Since ST = TS, S(Tv) = T(Sv).',
  'T(Sv) = T(λv) = λTv, by linearity.',
  ['So S(Tv) = λTv: Tv ∈ E(λ, S).',{n:6},'If Sv = 3v and Tv = 2v, then S(Tv) = c·v. What is c?']]},
 'E(λ, S) = null(S − λI), and S − λI commutes with T whenever S does.'],
['real polynomials,zeros of polynomials','Write <i>z</i><sup>4</sup> − 16 as a product of irreducible polynomials with real coefficients. Give the quadratic factor, as a polynomial in <i>z</i>.',{e:'z^2+4',v:'z',show:'<i>z</i><sup>2</sup> + 4'},'z⁴ − 16 = (z² − 4)(z² + 4) = (z − 2)(z + 2)(z² + 4). z² + 4 has the nonreal zeros ±2i, so it does not factor over ℝ.'],
['zeros of polynomials,complex numbers','How many distinct zeros in ℂ does (<i>z</i><sup>2</sup> + 1)(<i>z</i> − 1)<sup>2</sup> have?',{n:3},'i, −i and 1. The zero 1 has multiplicity 2 but counts once among distinct zeros.'],
['minimal polynomial,polynomials of operators','<i>P</i> ∈ ℒ(<i>V</i>) satisfies <i>P</i><sup>2</sup> = <i>P</i>, with <i>P</i> ≠ 0 and <i>P</i> ≠ <i>I</i>. Find its minimal polynomial, as a polynomial in <i>z</i>.',{e:'z^2-z',v:'z',show:'<i>z</i><sup>2</sup> − <i>z</i>'},'z² − z kills P, so the minimal polynomial divides z(z − 1). It is not z (P ≠ 0) and not z − 1 (P ≠ I).'],
['existence of eigenvalues,real polynomials','At least how many distinct eigenvalues must every operator on ℝ<sup>5</sup> have?',{n:1},'Every operator on an odd-dimensional real space has an eigenvalue. Rotations show that even dimensions get no such guarantee, and a scalar multiple of I shows that one eigenvalue may be all there is.'],
['eigenvalues,diagonalization','The Fibonacci matrix is [[0, 1], [1, 1]]. Find its eigenvalues, separated by commas. Exact forms such as (1 + sqrt(5))/2 are fine.',{l:[(1+Math.sqrt(5))/2,(1-Math.sqrt(5))/2],set:1,show:'(1 + √5)/2, (1 − √5)/2'},'[[−λ, 1], [1, 1 − λ]] is not invertible when −λ(1 − λ) − 1 = 0, that is λ² − λ − 1 = 0, so λ = (1 ± √5)/2.'],
['diagonalization,eigenvectors','[[0, 1], [1, 1]] sends (<i>F<sub>n</sub></i>, <i>F</i><sub><i>n</i>+1</sub>) to (<i>F</i><sub><i>n</i>+1</sub>, <i>F</i><sub><i>n</i>+2</sub>), with <i>F</i><sub>0</sub> = 0 and <i>F</i><sub>1</sub> = 1. Diagonalising it gives <i>F<sub>n</sub></i> = <i>c</i>(φ<sup><i>n</i></sup> − ψ<sup><i>n</i></sup>), where φ and ψ are its eigenvalues with φ > ψ. Find <i>c</i>.',{n:1/Math.sqrt(5),show:'1/√5'},'Write (0, 1) = a(1, φ) + b(1, ψ) in eigenvectors: a + b = 0 and aφ + bψ = 1, so a = 1/(φ − ψ) = 1/√5 and b = −a. Applying the matrix n times multiplies each part by φⁿ or ψⁿ, and the first coordinate is Fₙ = (φⁿ − ψⁿ)/√5.'],
['eigenspaces,diagonalization','Find dim <i>E</i>(2, <i>T</i>) for <i>T</i> with matrix [[2, 0, 1], [0, 2, 0], [0, 0, 2]].',{n:2},'T − 2I = [[0, 0, 1], [0, 0, 0], [0, 0, 0]] has rank 1, so its null space has dimension 3 − 1 = 2. That is short of 3, so T is not diagonalizable.'],
['eigenspaces,minimal polynomial,diagonalization','<i>T</i> ∈ ℒ(ℂ<sup>3</sup>) has minimal polynomial (<i>z</i> − 2)(<i>z</i> − 5), and dim <i>E</i>(2, <i>T</i>) = 2. What is dim <i>E</i>(5, <i>T</i>)?',{n:1},'The minimal polynomial has distinct linear factors, so T is diagonalizable and ℂ³ = E(2, T) ⊕ E(5, T). So dim E(5, T) = 3 − 2 = 1.'],
['eigenvalues,minimal polynomial','The minimal polynomial of <i>T</i> is <i>z</i><sup>3</sup> − 4<i>z</i>. List the eigenvalues of <i>T</i>, separated by commas.',{l:[0,2,-2],set:1},'z³ − 4z = z(z − 2)(z + 2), and the eigenvalues are its zeros. In particular T is not invertible.'],
['eigenvalues,invariant subspaces','<i>T</i> ∈ ℒ(ℝ<sup>3</sup>) is <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) = (2<i>x</i>, <i>x</i> + 3<i>y</i>, <i>y</i> + 5<i>z</i>). List its eigenvalues, separated by commas.',{l:[2,3,5],set:1},'Its matrix [[2, 0, 0], [1, 3, 0], [0, 1, 5]] is lower triangular, so T − λI fails to be invertible exactly when λ is a diagonal entry. In the reversed basis e₃, e₂, e₁ the matrix is upper triangular.']],
g:[
['eigenvalues','Eigenvalues of an operator given by a formula',()=>{const l1=R(-4,4);let l2=R(-4,4);while(l2===l1)l2=R(-4,4);const A=dg(l1,l2,nz(-1,1),nz(-2,2)),t=(c,v,first)=>c===0?'':`${first?(c<0?'−':''):(c<0?' − ':' + ')}${Math.abs(c)===1?'':Math.abs(c)}<i>${v}</i>`,row=r=>(t(r[0],'x',1)+t(r[1],'y',!r[0]))||'0';
  return{q:`<i>T</i> ∈ ℒ(ℝ²) is <i>T</i>(<i>x</i>, <i>y</i>) = (${row(A[0])}, ${row(A[1])}). Find all eigenvalues of <i>T</i>, separated by commas.`,a:{l:[l1,l2],set:1},
  ex:`Its matrix is ${MX(A)}. It minus λI is not invertible when ${MATH.poly([1,-(l1+l2),l1*l2],'λ').s} = 0, which factors as (λ − ${fm(l1)})(λ − ${fm(l2)}).`.replace(/− −/g,'+ ').replace(/\+ −/g,'− ')}}],
['division algorithm,polynomials','Remainder on division by z² − 1',()=>{const cs=[R(1,3),R(-4,4),R(-4,4),R(-4,4),R(-5,5)],p=PZ(cs),P=x=>cs.reduce((s,a)=>s*x+a,0),u=P(1),w=P(-1),al=(u-w)/2,be=(u+w)/2,r=PZ([al,be]);
  return{q:`Write <i>p</i>(<i>z</i>) = ${p.s} as (<i>z</i><sup>2</sup> − 1)<i>q</i>(<i>z</i>) + <i>r</i>(<i>z</i>) with deg <i>r</i> &lt; 2. Give <i>r</i>(<i>z</i>).`,a:{e:r.e,v:'z',show:r.s},
  ex:`r(z) = αz + β. Putting z = 1 and z = −1 kills the first term: α + β = p(1) = ${fm(u)} and −α + β = p(−1) = ${fm(w)}. So α = ${fm(al)}, β = ${fm(be)}.`}}],
['minimal polynomial,eigenvalues','Minimal polynomial of a block matrix',()=>{const a=R(-3,3);let b=R(-3,3);const same=!R(0,3);if(same)b=a;else while(b===a)b=R(-3,3);
  return{q:`Find the minimal polynomial of ${MX([[a,1,0],[0,a,0],[0,0,b]])}, as a polynomial in <i>z</i>.`,a:{e:same?`${le(a)}^2`:`${le(a)}^2*${le(b)}`,v:'z',show:same?`${lf(a)}<sup>2</sup>`:`${lf(a)}<sup>2</sup>${lf(b)}`},
  ex:`The top-left 2×2 block needs (z − ${fm(a)})², because A − (${fm(a)})I is nonzero on it but its square is 0 there. The last entry needs the factor ${lf(b)}.${same?' Here that factor is already present.':''}`}}],
['upper-triangular matrices,polynomials of operators,eigenvalues','Eigenvalues of a polynomial in a triangular operator',()=>{const d=[R(-3,3),R(-3,3),R(-3,3)],b=R(-3,3),c=R(-4,4),P=t=>t*t+b*t+c,p=PZ([1,b,c]),v=[...new Set(d.map(P))];
  return{q:`<i>T</i> has an upper-triangular matrix with diagonal entries ${d.map(fm).join(', ')}, and <i>p</i>(<i>z</i>) = ${p.s}. List the distinct eigenvalues of <i>p</i>(<i>T</i>), each once.`,a:{l:v,set:1},
  ex:`p(T) has an upper-triangular matrix in the same basis, with diagonal entries p(${d.map(fm).join('), p(')}) = ${d.map(x=>fm(P(x))).join(', ')}. Those are its eigenvalues.`}}],
['commuting operators,eigenvectors','Shared eigenvector of commuting matrices',()=>{const a=R(-3,3);let c=R(-3,3);while(c===a)c=R(-3,3);const b=nz(-3,3),al=nz(-2,2),be=R(-3,3),B=[[al*a+be,al*b],[0,al*c+be]];
  return{q:`<i>A</i> = ${MX([[a,b],[0,c]])} and <i>B</i> = ${MX(B)} commute. The vector (${fm(b)}, ${fm(c-a)}) is an eigenvector of <i>A</i> for ${fm(c)}. What is its eigenvalue for <i>B</i>?`,a:al*c+be,
  ex:`B = ${fm(al)}A + ${fm(be)}I, so B commutes with A, and E(${fm(c)}, A) is one-dimensional and invariant under B. B(${fm(b)}, ${fm(c-a)}) = (${fm(B[0][0]*b+B[0][1]*(c-a))}, ${fm(B[1][1]*(c-a))}) = ${fm(al*c+be)}·(${fm(b)}, ${fm(c-a)}).`.replace(/\+ −/g,'− ')}}],
['gershgorin disks,eigenvalues','Gershgorin bound on the size of eigenvalues',()=>{const A=[0,1,2].map(()=>[0,1,2].map(()=>R(-4,4))),b=A.map((r,j)=>Math.abs(r[j])+r.reduce((s,x,k)=>k===j?s:s+Math.abs(x),0)),M=Math.max(...b);
  return{q:`By the Gershgorin disk theorem, every eigenvalue λ of <i>A</i> = ${MX(A)} satisfies |λ| ≤ <i>M</i> for the largest of the numbers |<i>A<sub>jj</sub></i>| + (sum of |<i>A<sub>jk</sub></i>| over <i>k</i> ≠ <i>j</i>). Find that <i>M</i>.`,a:M,
  ex:`λ lies in a disk with centre A<sub>jj</sub> and radius r<sub>j</sub>, so |λ| ≤ |A<sub>jj</sub>| + r<sub>j</sub>. The rows give ${b.join(', ')}, and the largest is ${M}.`}}],
['eigenvalues,eigenvectors','Eigenvalue from an eigenvector',()=>{const l1=R(-5,5);let l2=R(-5,5);while(l2===l1)l2=R(-5,5);const m=nz(-3,3),A=dg(l1,l2,nz(-1,1),m);
  return{q:`(1, ${fm(m)}) is an eigenvector of ${MX(A)}. What is its eigenvalue?`,a:l1,ex:`Multiply: the first coordinate of the image is ${fm(A[0][0])} + ${fm(A[0][1])}·${fm(m)} = ${fm(l1)}, and the second is ${fm(l1*m)} = ${fm(l1)}·${fm(m)}.`.replace(/\+ −/g,'− ')}}]]};

course('li3',{chs:{4:'Polynomials',5:'Eigenvalues and eigenvectors'},fresh:1,secs:SECS,fin:FIN});}
