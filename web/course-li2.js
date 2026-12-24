// Linear maps, by the sections of Axler, Linear Algebra Done Right, 4th edition, chapter 3 (3A to 3F).
// Each section has a quiz of typed problems and proofs; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const S_=n=>String(n).replace(/-/g,'−'),L_=a=>'('+a.map(S_).join(', ')+')',M_=A=>'[['+A.map(r=>r.map(S_).join(', ')).join('], [')+']]';
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const gcd_=(a,b)=>b?gcd_(b,a%b):Math.abs(a);
const rank=M=>{const A=M.map(r=>r.slice()),m=A.length,n=A[0].length;let r=0;
  for(let c=0;c<n&&r<m;c++){let p=r;while(p<m&&!A[p][c])p++;if(p===m)continue;[A[r],A[p]]=[A[p],A[r]];
    for(let i=0;i<m;i++)if(i!==r&&A[i][c]){const f=A[i][c],g=A[r][c];A[i]=A[i].map((x,j)=>x*g-A[r][j]*f);const d=A[i].reduce((a,x)=>gcd_(a,x),0)||1;A[i]=A[i].map(x=>x/d)}
    r++}return r};
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const rmat=(m,n,lo,hi)=>Array.from({length:m},()=>Array.from({length:n},()=>R(lo,hi)));
const ofRank=(m,n,r)=>{let A;for(let t=0;t<400;t++){A=mul(rmat(m,r,-2,2),rmat(r,n,-2,2));if(rank(A)===r&&A.every(w=>w.some(x=>x))&&A.flat().every(x=>Math.abs(x)<=9))return A}return A};
// A 2 × 2 integer matrix with determinant ±1, its determinant and its inverse.
const unimod=(lo,hi)=>{let P,d;do{P=rmat(2,2,lo,hi);d=P[0][0]*P[1][1]-P[0][1]*P[1][0]}while(Math.abs(d)!==1||P.flat().filter(x=>x).length<3);
  return{P,d,I:[[P[1][1]*d,-P[0][1]*d],[-P[1][0]*d,P[0][0]*d]]}};
// A linear expression such as 2x₁ − x₂ + 3x₄ (vars: names in HTML).
const lin=(row,vars)=>{let s='';row.forEach((c,k)=>{if(!c)return;const a=Math.abs(c),t=(a===1?'':a)+vars[k];s+=s?` ${c<0?'−':'+'} ${t}`:(c<0?'−':'')+t});return s||'0'};
const XS=['<i>x</i><sub>1</sub>','<i>x</i><sub>2</sub>','<i>x</i><sub>3</sub>','<i>x</i><sub>4</sub>','<i>x</i><sub>5</sub>'],XY=['<i>x</i>','<i>y</i>'];
const ID=['i','identity','the identity','identity map','the identity map','identity operator','the identity operator'];
const ZERO=['0','zero','the zero vector','0 vector','zero vector','the 0 vector'];
const ADD=['additivity','additive','additive property','the additive property','linearity'];

SECS.push(
{id:'3A',t:'Vector space of linear maps',
q:[
['linear maps,proof','Prove that <i>T</i>(0) = 0 for every linear map <i>T</i>: <i>V</i> → <i>W</i>.',{proof:[
  ['<i>T</i>(0) = <i>T</i>(0 + 0) = <i>T</i>(0) + <i>T</i>(0).',{w:ADD},'Which property of a linear map gives T(0 + 0) = T(0) + T(0)? Name it.'],
  'Add the additive inverse of <i>T</i>(0) to both sides.',
  'The left side becomes 0, and the right side becomes <i>T</i>(0).',
  'So <i>T</i>(0) = 0.']},
 'Write 0 as 0 + 0 inside T, use additivity, and cancel one copy of T(0).'],
['linear maps,proof','Let <i>b</i>, <i>c</i> ∈ ℝ and define <i>T</i>: ℝ<sup>3</sup> → ℝ<sup>2</sup> by <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) = (2<i>x</i> − 4<i>y</i> + 3<i>z</i> + <i>b</i>, 6<i>x</i> + <i>cxyz</i>). Prove that <i>T</i> is linear if and only if <i>b</i> = <i>c</i> = 0.',{proof:[
  'Suppose <i>T</i> is linear. Then <i>T</i>(0) = 0.',
  ['<i>T</i>(0, 0, 0) = (<i>b</i>, 0), so <i>b</i> = 0.',{n:0},'What value of b does T(0) = 0 force?'],
  ['Homogeneity gives <i>T</i>(2, 2, 2) = 2<i>T</i>(1, 1, 1). The second coordinate of <i>T</i>(2, 2, 2) is 12 + 8<i>c</i>, and that of 2<i>T</i>(1, 1, 1) is 2(6 + <i>c</i>) = 12 + 2<i>c</i>.',{e:'12+8c',v:'c',show:'12 + 8<i>c</i>'},'What is the second coordinate of T(2, 2, 2), in terms of c?'],
  'So 12 + 8<i>c</i> = 12 + 2<i>c</i>, that is 6<i>c</i> = 0, and <i>c</i> = 0.',
  'Conversely, if <i>b</i> = <i>c</i> = 0 then <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) = (2<i>x</i> − 4<i>y</i> + 3<i>z</i>, 6<i>x</i>). Each coordinate is a fixed combination of <i>x</i>, <i>y</i>, <i>z</i>, so <i>T</i>(<i>u</i> + <i>v</i>) = <i>Tu</i> + <i>Tv</i> and <i>T</i>(λ<i>u</i>) = λ<i>Tu</i> hold coordinate by coordinate.']},
 'For "only if", test the definition on well-chosen vectors: T(0) = 0 catches the constant, and doubling the input catches the cubic term. For "if", check additivity and homogeneity.'],
['products of linear maps,polynomials','On P(ℝ), let <i>D</i> be differentiation and <i>M</i> multiplication by <i>x</i><sup>2</sup>. Compute (<i>MD</i> − <i>DM</i>)(<i>x</i><sup>3</sup>). Give a polynomial in <i>x</i>.',{e:'-2x^4',show:'−2<i>x</i><sup>4</sup>'},'MD(x³) = M(3x²) = 3x⁴ and DM(x³) = D(x⁵) = 5x⁴, so the difference is −2x⁴. Products of linear maps need not commute.']],
g:[
['linear map lemma,linear maps','Linear map from the images of a basis',()=>{const a=R(-5,5),b=R(-5,5),c=R(-5,5),d=R(-5,5),s=nz(-4,4),t=nz(-4,4),p=s+t,q=s-t,w=[s*a+t*c,s*b+t*d];
  return{q:`<i>T</i>: ℝ<sup>2</sup> → ℝ<sup>2</sup> is linear, with <i>T</i>(1, 1) = ${L_([a,b])} and <i>T</i>(1, −1) = ${L_([c,d])}. Find <i>T</i>${L_([p,q])}. Give both coordinates separated by a comma.`,a:{l:w},
  ex:`(1, 1), (1, −1) is a basis, so T is determined by these values. ${L_([p,q])} = ${S_(s)}(1, 1) + (${S_(t)})(1, −1), so T${L_([p,q])} = ${S_(s)}${L_([a,b])} + (${S_(t)})${L_([c,d])} = ${L_(w)}.`}}],
['products of linear maps,composition','Composition of two linear maps on ℝ²',()=>{const A=rmat(2,2,-3,3),B=rmat(2,2,-3,3),p=R(-4,4),q=R(-4,4),t=[B[0][0]*p+B[0][1]*q,B[1][0]*p+B[1][1]*q],w=[A[0][0]*t[0]+A[0][1]*t[1],A[1][0]*t[0]+A[1][1]*t[1]];
  return{q:`<i>S</i>, <i>T</i> ∈ L(ℝ<sup>2</sup>) are <i>S</i>(<i>x</i>, <i>y</i>) = (${lin(A[0],XY)}, ${lin(A[1],XY)}) and <i>T</i>(<i>x</i>, <i>y</i>) = (${lin(B[0],XY)}, ${lin(B[1],XY)}). Find (<i>ST</i>)${L_([p,q])}, where <i>ST</i> means <i>S</i> ∘ <i>T</i>. Give both coordinates separated by a comma.`,a:{l:w},
  ex:`Apply T first: T${L_([p,q])} = ${L_(t)}. Then S${L_(t)} = ${L_(w)}.`}}],
['linear maps,polynomials','Integration as a linear map',()=>{const a=R(-4,4),b=R(-4,4),c=R(-4,4),d=R(-4,4),p=MATH.poly([a||4,b,c,d]),A=a||4,num=3*A+4*b+6*c+12*d;
  return{q:`<i>T</i>: P(ℝ) → ℝ is the linear map <i>Tp</i> = ∫<sub>0</sub><sup>1</sup> <i>p</i>. Find <i>T</i>(${p.s}).`,a:{n:num/12,show:MATH.frac(num,12)},
  ex:`T is linear and T(x<sup>k</sup>) = 1/(k + 1), so the value is ${S_(A)}/4${[[b,'/3'],[c,'/2'],[d,'']].filter(t=>t[0]).map(([v,w])=>` ${v<0?'−':'+'} ${Math.abs(v)}${w}`).join('')} = ${MATH.frac(num,12)}.`}}]]},

{id:'3B',t:'Null spaces and ranges',
q:[
['injective and surjective,null space','<i>T</i>: ℝ<sup>3</sup> → ℝ<sup>3</sup> is <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) = (<i>x</i> + <i>y</i>, <i>y</i> + <i>z</i>, <i>x</i> + <i>kz</i>). For which <i>k</i> is <i>T</i> not injective?',{n:-1},'T is injective exactly when null T = {0}. Tv = 0 means x = −y and z = −y, and then x + kz = −y(1 + k) = 0. A nonzero solution exists exactly when 1 + k = 0. (If Tu = Tv then T(u − v) = 0, which is why the null space decides injectivity.)','li2-h5ayfq'],
['rank-nullity,null space,injective and surjective','What is the smallest possible dimension of null <i>T</i> for a linear map <i>T</i>: ℝ<sup>5</sup> → ℝ<sup>3</sup>?',{n:2},'5 = dim null T + dim range T and dim range T ≤ 3, so dim null T ≥ 2; the projection onto the first three coordinates reaches 2. So no linear map from ℝ⁵ to ℝ³ is injective.','li2-lktxpl'],
['injective and surjective,null space,proof','Prove that a linear map <i>T</i>: <i>V</i> → <i>W</i> is injective if and only if null <i>T</i> = {0}.',{proof:[
  'Suppose <i>T</i> is injective. If <i>Tv</i> = 0, then <i>Tv</i> = <i>T</i>(0), so <i>v</i> = 0. Hence null <i>T</i> = {0}.',
  'Conversely, suppose null <i>T</i> = {0}, and let <i>Tu</i> = <i>Tv</i>.',
  ['Then <i>T</i>(<i>u</i> − <i>v</i>) = <i>Tu</i> − <i>Tv</i> = 0.',{w:ZERO},'What is T(u − v)?'],
  'So <i>u</i> − <i>v</i> ∈ null <i>T</i> = {0}, which gives <i>u</i> = <i>v</i>. Hence <i>T</i> is injective.']},
 'One direction uses T(0) = 0. For the other, turn Tu = Tv into a statement about the null space by linearity.'],
['rank-nullity,null space,proof','Prove that a homogeneous system of <i>m</i> linear equations in <i>n</i> variables, with <i>n</i> > <i>m</i>, has a nonzero solution.',{proof:[
  'Write the system as <i>T</i>(<i>x</i><sub>1</sub>, …, <i>x</i><sub><i>n</i></sub>) = 0, where <i>T</i>: <b>F</b><sup><i>n</i></sup> → <b>F</b><sup><i>m</i></sup> sends a list to the <i>m</i> left-hand sides. <i>T</i> is linear, and its null space is the set of solutions.',
  'By the fundamental theorem of linear maps, dim null <i>T</i> = <i>n</i> − dim range <i>T</i>.',
  ['range <i>T</i> ⊆ <b>F</b><sup><i>m</i></sup>, so dim range <i>T</i> ≤ <i>m</i>.',{n:4},'For 4 equations in 7 variables, what upper bound on dim range T does this give?'],
  ['So dim null <i>T</i> ≥ <i>n</i> − <i>m</i> > 0.',{n:3},'For 4 equations in 7 variables, what lower bound on dim null T follows?'],
  'A null space of positive dimension contains a nonzero vector, which is a nonzero solution.']},
 'Turn the system into a linear map whose null space is the solution set, and bound the null space from below with the fundamental theorem.'],
['rank-nullity,null space,range','<i>T</i>: P<sub>4</sub>(ℝ) → P<sub>4</sub>(ℝ) is <i>Tp</i> = <i>p</i>″, the second derivative. Find dim null <i>T</i> and dim range <i>T</i>, separated by a comma.',{l:[2,3]},'null T is the polynomials of degree at most 1 (dimension 2), and range T is P₂(ℝ), since every polynomial of degree at most 2 is the second derivative of one of degree at most 4 (dimension 3). Check: 2 + 3 = 5 = dim P₄(ℝ).']],
g:[
['rank-nullity,null space,dimension','Rank–nullity',()=>{let n=R(6,12),r=R(2,5);return{q:`T: ℝ<sup>${n}</sup> → ℝ<sup>${r+R(0,3)}</sup> has range of dimension ${r}. What is the dimension of its null space?`,a:n-r,ex:`dim null T = ${n} − ${r} = ${n-r}. The size of the target space does not matter.`}}],
['null space,rank-nullity,rank','Null space of a matrix map',()=>{const n=R(4,5),r=R(1,3),A=ofRank(3,n,r),d=rank(A);
  return{q:`<i>T</i>: ℝ<sup>${n}</sup> → ℝ<sup>3</sup> is <i>T</i>(<i>x</i>) = <i>Ax</i>, where <i>A</i> = ${M_(A)}, written row by row. What is dim null <i>T</i>?`,a:n-d,
  ex:`Row reducing A leaves ${d} nonzero rows, so dim range T = ${d} (the column rank equals the row rank). By the fundamental theorem, dim null T = ${n} − ${d} = ${n-d}.`}}]]},

{id:'3C',t:'Matrices',
q:[
['matrices,linear maps,polynomials','<i>D</i>: P<sub>2</sub>(ℝ) → P<sub>2</sub>(ℝ) is differentiation, and both bases are 1, <i>x</i>, <i>x</i><sup>2</sup>. What is the third column of M(<i>D</i>)? Give its three entries separated by commas.',{l:[0,2,0]},'Column k of M(D) holds the coordinates of D applied to the kth basis vector. D(x²) = 2x = 0·1 + 2·x + 0·x², so the third column is 0, 2, 0.','li2-1o2alij'],
['matrices,composition','<i>A</i> = [[0, 1], [0, 0]] and <i>B</i> = [[0, 0], [1, 0]], written row by row. Find the top-left entry of <i>AB</i> and the top-left entry of <i>BA</i>, separated by a comma.',{l:[1,0]},'AB = [[1, 0], [0, 0]] and BA = [[0, 0], [0, 1]]. Matrix multiplication matches composition of the maps, and composing in the other order usually gives a different map, so AB ≠ BA in general.','li2-1khe8tu'],
['rank,transpose,proof','Prove that for every matrix <i>A</i>, the column rank of <i>A</i> equals the row rank of <i>A</i>.',{proof:[
  ['Let <i>A</i> be <i>m</i> × <i>n</i> with column rank <i>c</i>. Take a basis of the span of the columns of <i>A</i>, and let <i>C</i> be the <i>m</i> × <i>c</i> matrix with these vectors as its columns.',{n:3},'If A is 4 × 6 with column rank 3, how many columns does C have?'],
  'Each column of <i>A</i> is a combination of the columns of <i>C</i>. Put the coefficients for column <i>k</i> of <i>A</i> into column <i>k</i> of a <i>c</i> × <i>n</i> matrix <i>R</i>. Then <i>A</i> = <i>CR</i>.',
  'Row <i>j</i> of <i>CR</i> is a combination of the rows of <i>R</i>, with coefficients from row <i>j</i> of <i>C</i>. So the rows of <i>A</i> lie in the span of the <i>c</i> rows of <i>R</i>, and row rank <i>A</i> ≤ <i>c</i> = column rank <i>A</i>.',
  ['Applying this to the transpose: column rank <i>A</i> = row rank <i>A</i><sup>t</sup> ≤ column rank <i>A</i><sup>t</sup> = row rank <i>A</i>.',{w:['transpose','the transpose','a transpose','transposed matrix']},'To get the reverse inequality, your proof applied the same result to which matrix built from A?'],
  'The two inequalities give column rank <i>A</i> = row rank <i>A</i>.']},
 'Factor A as CR through a basis of its column space: that bounds the row rank by the column rank. The transpose gives the other inequality.'],
['transpose,matrices,proof','Prove that (<i>AB</i>)<sup>t</sup> = <i>B</i><sup>t</sup><i>A</i><sup>t</sup> whenever <i>A</i> is <i>m</i> × <i>n</i> and <i>B</i> is <i>n</i> × <i>p</i>.',{proof:[
  ['Both sides are <i>p</i> × <i>m</i>: <i>AB</i> is <i>m</i> × <i>p</i>, and <i>B</i><sup>t</sup><i>A</i><sup>t</sup> is (<i>p</i> × <i>n</i>)(<i>n</i> × <i>m</i>).',{n:4},'If A is 2 × 3 and B is 3 × 4, how many rows does (AB)<sup>t</sup> have?'],
  'Entry (<i>j</i>, <i>k</i>) of (<i>AB</i>)<sup>t</sup> is entry (<i>k</i>, <i>j</i>) of <i>AB</i>, which is Σ<sub><i>r</i></sub> <i>A</i><sub><i>k</i>,<i>r</i></sub><i>B</i><sub><i>r</i>,<i>j</i></sub>.',
  'Entry (<i>j</i>, <i>k</i>) of <i>B</i><sup>t</sup><i>A</i><sup>t</sup> is Σ<sub><i>r</i></sub> (<i>B</i><sup>t</sup>)<sub><i>j</i>,<i>r</i></sub>(<i>A</i><sup>t</sup>)<sub><i>r</i>,<i>k</i></sub> = Σ<sub><i>r</i></sub> <i>B</i><sub><i>r</i>,<i>j</i></sub><i>A</i><sub><i>k</i>,<i>r</i></sub>.',
  'The two sums have the same terms, so every entry agrees and (<i>AB</i>)<sup>t</sup> = <i>B</i><sup>t</sup><i>A</i><sup>t</sup>.',
  ['For example, with <i>A</i> = [[1, 2], [0, 1]] and <i>B</i> = [[3, 0], [1, 1]], both sides are [[5, 1], [2, 1]].',{l:[5,1,2,1]},'Compute (AB)<sup>t</sup> for A = [[1, 2], [0, 1]] and B = [[3, 0], [1, 1]]. Give its entries row by row, separated by commas.']]},
 'Compare entry (j, k) of the two sides using the formula for an entry of a product.'],
['column-row factorization,rank','<i>A</i> = [[1, 2, 3], [2, 4, 6], [−1, −2, −3]] has rank 1, and <i>A</i> = <i>CR</i> with <i>C</i> the 3 × 1 matrix [[1], [2], [−1]]. What is the 1 × 3 matrix <i>R</i>? Give its entries separated by commas.',{l:[1,2,3]},'The columns of A are 1, 2 and 3 times the column C, so R = [[1, 2, 3]]. Each row of A is then a multiple of R, which is why the row rank is 1 too.']],
g:[
['matrices,composition','Matrix product entry',()=>{let m=Array.from({length:8},()=>R(-3,5)),[a,b,c,d,e,f,g,h]=m;return{q:`A = [[${a}, ${b}], [${c}, ${d}]] and B = [[${e}, ${f}], [${g}, ${h}]], written row by row. Find the top-left entry of AB.`,a:a*e+b*g,ex:`First row of A times first column of B: (${a})(${e}) + (${b})(${g}) = ${a*e+b*g}.`}}],
['matrices,polynomials','Matrix of a shift on polynomials',()=>{const a=nz(-4,4),M=[[1,a,a*a],[0,1,2*a],[0,0,1]];
  return{q:`<i>T</i> ∈ L(P<sub>2</sub>(ℝ)) is (<i>Tp</i>)(<i>x</i>) = <i>p</i>(<i>x</i> ${a<0?'−':'+'} ${Math.abs(a)}). Find M(<i>T</i>) with respect to the basis 1, <i>x</i>, <i>x</i><sup>2</sup>. Give its nine entries row by row, separated by commas.`,a:{l:M.flat()},
  ex:`Columns are the coordinates of T(1) = 1, T(x) = x ${a<0?'−':'+'} ${Math.abs(a)} and T(x²) = x² ${a<0?'−':'+'} ${2*Math.abs(a)}x + ${a*a}. So M(T) = ${M_(M)}.`}}],
['rank,matrices','Rank of a matrix',()=>{const t=R(0,1),r=R(1,3),A=t?ofRank(3,4,r):ofRank(4,3,r),d=rank(A);
  return{q:`What is the rank of the matrix ${M_(A)}, written row by row?`,a:d,
  ex:`Row reduction leaves ${d} nonzero rows, so the row rank is ${d}, and the column rank equals the row rank. The rank is ${d}.`}}]]},

{id:'3D',t:'Invertibility and isomorphisms',
q:[
['injective and surjective,invertibility','On <b>F</b><sup>∞</sup>, the right shift <i>S</i>(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, …) = (0, <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, …) is injective. Is it surjective? Answer yes or no.',{w:['no']},'(1, 0, 0, …) is not in its range, since every output starts with 0. On a finite-dimensional space an injective operator is surjective, but F^∞ is infinite-dimensional.','li2-zydbf'],
['invertibility,proof','Prove that an invertible linear map has only one inverse.',{proof:[
  'Suppose <i>S</i><sub>1</sub> and <i>S</i><sub>2</sub> are both inverses of <i>T</i>, so <i>S</i><sub>1</sub><i>T</i> = <i>TS</i><sub>1</sub> = <i>I</i> and <i>S</i><sub>2</sub><i>T</i> = <i>TS</i><sub>2</sub> = <i>I</i>.',
  ['Then <i>S</i><sub>1</sub> = <i>S</i><sub>1</sub><i>I</i> = <i>S</i><sub>1</sub>(<i>TS</i><sub>2</sub>).',{w:ID},'Your proof replaced I by a product. Which map is TS<sub>2</sub> equal to?'],
  '= (<i>S</i><sub>1</sub><i>T</i>)<i>S</i><sub>2</sub>, by associativity of composition, = <i>IS</i><sub>2</sub> = <i>S</i><sub>2</sub>.',
  'So <i>S</i><sub>1</sub> = <i>S</i><sub>2</sub>.']},
 'Insert I = TS₂ next to S₁ and regroup.'],
['invertibility,rank-nullity,proof','Prove that if <i>V</i> is finite-dimensional and <i>T</i> ∈ L(<i>V</i>) is injective, then <i>T</i> is surjective.',{proof:[
  ['Injective means null <i>T</i> = {0}, so dim null <i>T</i> = 0.',{n:0},'What is dim null T for an injective T?'],
  ['By the fundamental theorem, dim range <i>T</i> = dim <i>V</i> − dim null <i>T</i> = dim <i>V</i>.',{n:6},'If dim V = 6, what is dim range T?'],
  'range <i>T</i> is a subspace of <i>V</i> with the same dimension as <i>V</i>, so range <i>T</i> = <i>V</i>.',
  'Hence <i>T</i> is surjective, and so invertible.']},
 'The fundamental theorem turns "null space is 0" into "range is everything" when the domain and the target space are the same finite-dimensional space.'],
['invertibility,polynomials','<i>T</i> ∈ L(P<sub>3</sub>(ℝ)) is <i>Tp</i> = <i>p</i> + <i>p</i>′. It is invertible. Find <i>T</i><sup>−1</sup>(<i>x</i><sup>3</sup>). Give a polynomial in <i>x</i>.',{e:'x^3-3x^2+6x-6',show:'<i>x</i><sup>3</sup> − 3<i>x</i><sup>2</sup> + 6<i>x</i> − 6'},'Find q with q + q′ = x³. Try q = x³ + ax² + bx + c: q + q′ = x³ + (a + 3)x² + (b + 2a)x + (c + b), so a = −3, b = 6, c = −6. (T is injective since p + p′ = 0 forces p = 0 by comparing degrees, and so invertible.)']],
g:[
['invertibility,matrices','Inverse of a 2 × 2 matrix',()=>{const{P,d,I}=unimod(-4,4);
  return{q:`Find the inverse of <i>A</i> = ${M_(P)}, written row by row. Give the four entries of <i>A</i><sup>−1</sup> row by row, separated by commas.`,a:{l:I.flat()},
  ex:`det A = ${S_(d)}. For [[a, b], [c, d]] the inverse is (1/det)[[d, −b], [−c, a]], here ${M_(I)}. Check: A · A<sup>−1</sup> = I.`}}],
['change of basis,matrices','Matrix of an operator in a new basis',()=>{const A=rmat(2,2,-3,3),{P,I}=unimod(-2,2),B=mul(I,mul(A,P)),v1=[P[0][0],P[1][0]],v2=[P[0][1],P[1][1]];
  return{q:`<i>T</i> ∈ L(ℝ<sup>2</sup>) has matrix ${M_(A)} (row by row) with respect to the standard basis. Find M(<i>T</i>) with respect to the basis <i>v</i><sub>1</sub> = ${L_(v1)}, <i>v</i><sub>2</sub> = ${L_(v2)}. Give its four entries row by row, separated by commas.`,a:{l:B.flat()},
  ex:`Column k is the coordinates of Tv<sub>k</sub> in the new basis. Tv₁ = ${L_(mul(A,[[v1[0]],[v1[1]]]).flat())} = ${S_(B[0][0])}v₁ + (${S_(B[1][0])})v₂ and Tv₂ = ${L_(mul(A,[[v2[0]],[v2[1]]]).flat())} = ${S_(B[0][1])}v₁ + (${S_(B[1][1])})v₂. Equivalently M = C<sup>−1</sup>AC, with C the matrix whose columns are v₁ and v₂.`}}],
['isomorphisms,dimension','Dimension of a space of linear maps',()=>{const m=R(1,5),n=R(2,5);
  return{q:`What is the dimension of L(P<sub>${m}</sub>(ℝ), ℝ<sup>${n}</sup>)?`,a:(m+1)*n,
  ex:`Choosing bases makes L(V, W) isomorphic to the ${n} × ${m+1} matrices, so dim L(V, W) = (dim V)(dim W) = ${m+1} · ${n} = ${(m+1)*n}.`}}]]},

{id:'3E',t:'Products and quotients of vector spaces',
q:[
['translates,quotient spaces,proof','Let <i>U</i> be a subspace of <i>V</i> and <i>v</i> ∈ <i>V</i>. Prove that the translate <i>v</i> + <i>U</i> is a subspace of <i>V</i> if and only if <i>v</i> ∈ <i>U</i>.',{proof:[
  'Suppose <i>v</i> + <i>U</i> is a subspace. Then 0 ∈ <i>v</i> + <i>U</i>, so 0 = <i>v</i> + <i>u</i> for some <i>u</i> ∈ <i>U</i>.',
  ['So <i>v</i> = −<i>u</i>, which is in <i>U</i> because <i>U</i> is closed under scalar multiplication.',{e:'-u',v:'u',show:'−<i>u</i>'},'From 0 = v + u, what is v in terms of u?'],
  'Conversely, suppose <i>v</i> ∈ <i>U</i>. Then each <i>v</i> + <i>u</i> with <i>u</i> ∈ <i>U</i> lies in <i>U</i>, and each <i>u</i> ∈ <i>U</i> equals <i>v</i> + (<i>u</i> − <i>v</i>) with <i>u</i> − <i>v</i> ∈ <i>U</i>.',
  'So <i>v</i> + <i>U</i> = <i>U</i>, which is a subspace.']},
 'A subspace must contain 0. For the converse, show the translate is U itself.'],
['quotient spaces,rank-nullity,proof','Prove that if <i>V</i> is finite-dimensional and <i>U</i> is a subspace of <i>V</i>, then dim <i>V</i>/<i>U</i> = dim <i>V</i> − dim <i>U</i>.',{proof:[
  'Let π: <i>V</i> → <i>V</i>/<i>U</i> be the quotient map, π(<i>v</i>) = <i>v</i> + <i>U</i>. It is linear.',
  ['null π = <i>U</i>, since <i>v</i> + <i>U</i> = 0 + <i>U</i> exactly when <i>v</i> ∈ <i>U</i>.',{w:['u','the subspace u','null u','null π = u']},'What is null π? Name the subspace.'],
  'range π = <i>V</i>/<i>U</i>, since every element of <i>V</i>/<i>U</i> is some <i>v</i> + <i>U</i> = π(<i>v</i>).',
  ['By the fundamental theorem, dim <i>V</i> = dim null π + dim range π = dim <i>U</i> + dim <i>V</i>/<i>U</i>.',{n:5},'If dim V = 9 and dim U = 4, what is dim V/U?'],
  'So dim <i>V</i>/<i>U</i> = dim <i>V</i> − dim <i>U</i>.']},
 'Apply the fundamental theorem to the quotient map, whose null space is U and which is onto V/U.'],
['translates,quotient spaces','<i>U</i> = {(<i>x</i>, <i>y</i>, <i>z</i>) ∈ ℝ<sup>3</sup> : <i>x</i> + <i>y</i> + <i>z</i> = 0}. Find <i>c</i> such that (2, 5, <i>c</i>) + <i>U</i> = (1, 1, 1) + <i>U</i>.',{n:-4},'Two translates v + U and w + U are equal exactly when v − w ∈ U. Here v − w = (1, 4, c − 1), and 1 + 4 + c − 1 = 0 gives c = −4.'],
['quotient spaces,dimension','<i>U</i> = {(<i>x</i><sub>1</sub>, …, <i>x</i><sub>6</sub>) ∈ ℝ<sup>6</sup> : <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> = <i>x</i><sub>3</sub>}. What is dim ℝ<sup>6</sup>/<i>U</i>?',{n:2},'U is cut out by two independent equations, x₁ = x₂ and x₂ = x₃, so dim U = 4 (x₁, x₄, x₅, x₆ are free). Then dim ℝ⁶/U = 6 − 4 = 2.']],
g:[
['products of vector spaces,dimension','Dimension of a product',()=>{const b=R(1,5),a=R(2,5),c=R(2,3),d=R(2,3),n=b+1+a+c*d;
  return{q:`What is the dimension of P<sub>${b}</sub>(ℝ) × ℝ<sup>${a}</sup> × L(ℝ<sup>${c}</sup>, ℝ<sup>${d}</sup>)?`,a:n,
  ex:`The dimension of a product is the sum of the dimensions: ${b+1} + ${a} + ${c}·${d} = ${n}.`}}],
['translates,quotient spaces','When two translates are equal',()=>{const m=nz(-4,4),p=R(-5,5),q=R(-5,5),r=R(-5,5),k=q-m*(p-r);
  return{q:`<i>U</i> = span((1, ${S_(m)})) in ℝ<sup>2</sup>. Find <i>k</i> such that ${L_([p,q])} + <i>U</i> = (${S_(r)}, <i>k</i>) + <i>U</i>.`,a:k,
  ex:`The translates are equal exactly when ${L_([p,q])} − (${S_(r)}, k) = (${S_(p-r)}, ${S_(q)} − k) is in U, that is ${S_(q)} − k = ${S_(m)} · ${S_(p-r)}. So k = ${S_(k)}.`}}]]},

{id:'3F',t:'Duality',
q:[
['duality,dimension,proof','Prove that if <i>V</i> is finite-dimensional, then dim <i>V</i>′ = dim <i>V</i>.',{proof:[
  '<i>V</i>′ = L(<i>V</i>, <b>F</b>), by definition.',
  ['For finite-dimensional <i>V</i> and <i>W</i>, dim L(<i>V</i>, <i>W</i>) = (dim <i>V</i>)(dim <i>W</i>).',{n:12},'If dim V = 4 and dim W = 3, what is dim L(V, W)?'],
  ['<b>F</b> is a vector space over itself with basis 1.',{n:1},'What is the dimension of F as a vector space over F?'],
  'So dim <i>V</i>′ = (dim <i>V</i>)(1) = dim <i>V</i>.']},
 'The dual space is a space of linear maps, so use the dimension of L(V, W).'],
['dual map,annihilator,proof','Let <i>V</i>, <i>W</i> be finite-dimensional and <i>T</i> ∈ L(<i>V</i>, <i>W</i>). Prove that null <i>T</i>′ = (range <i>T</i>)<sup>0</sup>.',{proof:[
  'Let φ ∈ <i>W</i>′. By definition <i>T</i>′(φ) = φ ∘ <i>T</i>.',
  'φ ∈ null <i>T</i>′ ⟺ φ ∘ <i>T</i> = 0 ⟺ φ(<i>Tv</i>) = 0 for every <i>v</i> ∈ <i>V</i>.',
  'φ(<i>Tv</i>) = 0 for every <i>v</i> ∈ <i>V</i> ⟺ φ is 0 on range <i>T</i> ⟺ φ ∈ (range <i>T</i>)<sup>0</sup>.',
  ['So null <i>T</i>′ = (range <i>T</i>)<sup>0</sup>, and in particular dim null <i>T</i>′ = dim <i>W</i> − dim range <i>T</i>.',{n:3},'If dim W = 5 and dim range T = 2, what is dim null T′?']]},
 'Unwind the definitions: T′(φ) = φ ∘ T is zero exactly when φ kills every Tv.'],
['dual map,transpose,matrices','<i>T</i>: ℝ<sup>3</sup> → ℝ<sup>2</sup> has matrix [[1, 2, 3], [4, 5, 6]] (row by row) with respect to the standard bases. What is M(<i>T</i>′) with respect to the dual bases? Give its entries row by row, separated by commas.',{l:[1,4,2,5,3,6]},'M(T′) is the transpose of M(T): T′ goes from (ℝ²)′ to (ℝ³)′, so M(T′) is 3 × 2, namely [[1, 4], [2, 5], [3, 6]].']],
g:[
['dual basis,duality','Dual basis of a basis of ℝ²',()=>{const{P,I}=unimod(-3,3),j=R(0,1),v1=[P[0][0],P[1][0]],v2=[P[0][1],P[1][1]];
  return{q:`<i>v</i><sub>1</sub> = ${L_(v1)}, <i>v</i><sub>2</sub> = ${L_(v2)} is a basis of ℝ<sup>2</sup>, with dual basis φ<sub>1</sub>, φ<sub>2</sub>. Write φ<sub>${j+1}</sub>(<i>x</i>, <i>y</i>) = α<i>x</i> + β<i>y</i>. Give α and β, separated by a comma.`,a:{l:I[j]},
  ex:`φ<sub>${j+1}</sub> must be 1 on v<sub>${j+1}</sub> and 0 on v<sub>${2-j}</sub>. The coefficients of φ₁ and φ₂ are the rows of the inverse of the matrix with columns v₁, v₂, which is ${M_(I)}. So (α, β) = ${L_(I[j])}.`}}],
['annihilator,dimension','Dimension of an annihilator',()=>{const m=R(2,3),r=R(1,m),A=ofRank(m,5,r),d=rank(A);
  return{q:`<i>U</i> = span(${A.map(L_).join(', ')}) in ℝ<sup>5</sup>. What is the dimension of its annihilator <i>U</i><sup>0</sup> ⊆ (ℝ<sup>5</sup>)′?`,a:5-d,
  ex:`dim U = ${d} (row reduce the spanning vectors), and dim U<sup>0</sup> = dim ℝ⁵ − dim U = 5 − ${d} = ${5-d}.`}}],
['dual map','The dual map applied to a functional',()=>{const A=rmat(2,2,-4,4),p=nz(-3,3),q=nz(-3,3),w=[p*A[0][0]+q*A[1][0],p*A[0][1]+q*A[1][1]];
  return{q:`<i>T</i>(<i>x</i>, <i>y</i>) = (${lin(A[0],XY)}, ${lin(A[1],XY)}) on ℝ<sup>2</sup>, and φ(<i>x</i>, <i>y</i>) = ${lin([p,q],XY)}. Write (<i>T</i>′φ)(<i>x</i>, <i>y</i>) = α<i>x</i> + β<i>y</i>. Give α and β, separated by a comma.`,a:{l:w},
  ex:`T′φ = φ ∘ T, so (T′φ)(x, y) = ${S_(p)}(${lin(A[0],XY)}) + (${S_(q)})(${lin(A[1],XY)}) = ${lin(w,XY)}.`.replace(/<\/?i>/g,'')}}]]});

// ---- Final exam: its own problems, none of them in a quiz ----
const FIN={q:[
['linear map lemma,proof','Let <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>n</i></sub> be a basis of <i>V</i> and <i>w</i><sub>1</sub>, …, <i>w</i><sub><i>n</i></sub> ∈ <i>W</i>. Prove that there is exactly one linear map <i>T</i>: <i>V</i> → <i>W</i> with <i>Tv</i><sub><i>k</i></sub> = <i>w</i><sub><i>k</i></sub> for each <i>k</i>.',{proof:[
  'Each <i>v</i> ∈ <i>V</i> is uniquely <i>c</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>c</i><sub><i>n</i></sub><i>v</i><sub><i>n</i></sub>. Define <i>T</i>(<i>c</i><sub>1</sub><i>v</i><sub>1</sub> + … + <i>c</i><sub><i>n</i></sub><i>v</i><sub><i>n</i></sub>) = <i>c</i><sub>1</sub><i>w</i><sub>1</sub> + … + <i>c</i><sub><i>n</i></sub><i>w</i><sub><i>n</i></sub>. Uniqueness of the coefficients makes this well defined, and <i>Tv</i><sub><i>k</i></sub> = <i>w</i><sub><i>k</i></sub>.',
  'Additivity: the coefficients of <i>u</i> + <i>v</i> are the sums of those of <i>u</i> and of <i>v</i>, so <i>T</i>(<i>u</i> + <i>v</i>) = <i>Tu</i> + <i>Tv</i>.',
  'Homogeneity: λ<i>v</i> has coefficients λ<i>c</i><sub>1</sub>, …, λ<i>c</i><sub><i>n</i></sub>, so <i>T</i>(λ<i>v</i>) = λ<i>Tv</i>.',
  'Uniqueness: any linear <i>S</i> with <i>Sv</i><sub><i>k</i></sub> = <i>w</i><sub><i>k</i></sub> has <i>S</i>(Σ<i>c</i><sub><i>k</i></sub><i>v</i><sub><i>k</i></sub>) = Σ<i>c</i><sub><i>k</i></sub><i>Sv</i><sub><i>k</i></sub> = Σ<i>c</i><sub><i>k</i></sub><i>w</i><sub><i>k</i></sub> = <i>T</i>(Σ<i>c</i><sub><i>k</i></sub><i>v</i><sub><i>k</i></sub>), so <i>S</i> = <i>T</i>.',
  ['For example, in ℝ<sup>2</sup> with the standard basis, <i>T</i>(1, 0) = (2, 5) and <i>T</i>(0, 1) = (−1, 3) force <i>T</i>(3, −2) = 3(2, 5) − 2(−1, 3).',{l:[8,9]},'With T(1, 0) = (2, 5) and T(0, 1) = (−1, 3), what is T(3, −2)? Give both coordinates separated by a comma.']]},
 'Define T on combinations of the basis by the only formula linearity allows, check it is linear, and show any other such map agrees with it.'],
['linear maps,linear map lemma','Is there a linear map <i>T</i>: ℝ<sup>2</sup> → ℝ<sup>2</sup> with <i>T</i>(1, 2) = (1, 0) and <i>T</i>(2, 4) = (0, 1)? Answer yes or no.',{w:['no']},'(2, 4) = 2(1, 2), so linearity forces T(2, 4) = 2T(1, 2) = (2, 0) ≠ (0, 1). The images can be chosen freely only on a basis, and (1, 2), (2, 4) is not one.'],
['range,proof','Prove that for every linear map <i>T</i>: <i>V</i> → <i>W</i>, range <i>T</i> is a subspace of <i>W</i>.',{proof:[
  ['<i>T</i>(0) = 0, so 0 ∈ range <i>T</i>.',{w:ZERO},'What is T(0)?'],
  ['If <i>w</i><sub>1</sub> = <i>Tv</i><sub>1</sub> and <i>w</i><sub>2</sub> = <i>Tv</i><sub>2</sub>, then <i>w</i><sub>1</sub> + <i>w</i><sub>2</sub> = <i>T</i>(<i>v</i><sub>1</sub> + <i>v</i><sub>2</sub>) ∈ range <i>T</i>.',{w:ADD},'Which property of T gives Tv<sub>1</sub> + Tv<sub>2</sub> = T(v<sub>1</sub> + v<sub>2</sub>)? Name it.'],
  'If <i>w</i> = <i>Tv</i> and λ ∈ <b>F</b>, then λ<i>w</i> = <i>T</i>(λ<i>v</i>) ∈ range <i>T</i>, by homogeneity.',
  'So range <i>T</i> contains 0 and is closed under addition and scalar multiplication: it is a subspace of <i>W</i>.']},
 'Check the three subspace conditions, each time producing a vector of V that T sends to the vector in question.'],
['rank-nullity,null space,range,proof','Prove that there is no <i>T</i> ∈ L(ℝ<sup>5</sup>) with range <i>T</i> = null <i>T</i>.',{proof:[
  'Suppose range <i>T</i> = null <i>T</i>, and let <i>d</i> be their common dimension.',
  ['The fundamental theorem gives 5 = dim null <i>T</i> + dim range <i>T</i> = 2<i>d</i>.',{n:2},'The fundamental theorem gives 5 = k · d. What is k?'],
  'But 2<i>d</i> is even and 5 is odd, a contradiction.',
  'So no such <i>T</i> exists.']},
 'If the null space and the range were equal, the fundamental theorem would split 5 into two equal whole numbers.'],
['null space,rank-nullity','<i>T</i>: P<sub>3</sub>(ℝ) → ℝ<sup>2</sup> is <i>Tp</i> = (<i>p</i>(1), <i>p</i>(2)). What is dim null <i>T</i>?',{n:2},'T is onto ℝ²: (a, b) = T(p) for the line p through (1, a) and (2, b). So dim range T = 2 and dim null T = 4 − 2 = 2. (null T is spanned by (x − 1)(x − 2) and x(x − 1)(x − 2).)'],
['proof,matrices','Let <i>S</i>, <i>T</i> ∈ L(<i>V</i>, <i>W</i>), and fix bases of <i>V</i> and <i>W</i>. Prove that M(<i>S</i> + <i>T</i>) = M(<i>S</i>) + M(<i>T</i>).',{proof:[
  'Let the bases be <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>n</i></sub> and <i>w</i><sub>1</sub>, …, <i>w</i><sub><i>m</i></sub>, and write <i>A</i> = M(<i>S</i>), <i>C</i> = M(<i>T</i>).',
  'By definition, <i>Sv</i><sub><i>k</i></sub> = Σ<sub><i>j</i></sub> <i>A</i><sub><i>j</i>,<i>k</i></sub><i>w</i><sub><i>j</i></sub> and <i>Tv</i><sub><i>k</i></sub> = Σ<sub><i>j</i></sub> <i>C</i><sub><i>j</i>,<i>k</i></sub><i>w</i><sub><i>j</i></sub>.',
  ['So (<i>S</i> + <i>T</i>)<i>v</i><sub><i>k</i></sub> = <i>Sv</i><sub><i>k</i></sub> + <i>Tv</i><sub><i>k</i></sub> = Σ<sub><i>j</i></sub> (<i>A</i><sub><i>j</i>,<i>k</i></sub> + <i>C</i><sub><i>j</i>,<i>k</i></sub>)<i>w</i><sub><i>j</i></sub>.',{n:7},'If A<sub>2,1</sub> = 3 and C<sub>2,1</sub> = 4, what is entry (2, 1) of M(S + T)?'],
  'So column <i>k</i> of M(<i>S</i> + <i>T</i>) has entries <i>A</i><sub><i>j</i>,<i>k</i></sub> + <i>C</i><sub><i>j</i>,<i>k</i></sub>, which is column <i>k</i> of <i>A</i> + <i>C</i>.',
  'This holds for every <i>k</i>, so M(<i>S</i> + <i>T</i>) = M(<i>S</i>) + M(<i>T</i>).']},
 'Compare column k of both sides: it records where v_k goes, and (S + T)v_k = Sv_k + Tv_k.'],
['rank','What is the rank of [[1, 2, 3], [4, 5, 6], [7, 8, 9]], written row by row?',{n:2},'Row 3 − row 2 = row 2 − row 1 = (3, 3, 3), so row 3 = 2·row 2 − row 1, while rows 1 and 2 are independent. The row rank, and so the rank, is 2.'],
['invertibility,proof','Prove that if <i>S</i>, <i>T</i> ∈ L(<i>V</i>) are invertible, then <i>ST</i> is invertible and (<i>ST</i>)<sup>−1</sup> = <i>T</i><sup>−1</sup><i>S</i><sup>−1</sup>.',{proof:[
  ['(<i>ST</i>)(<i>T</i><sup>−1</sup><i>S</i><sup>−1</sup>) = <i>S</i>(<i>TT</i><sup>−1</sup>)<i>S</i><sup>−1</sup> = <i>SIS</i><sup>−1</sup> = <i>SS</i><sup>−1</sup> = <i>I</i>.',{w:ID},'Which map is TT<sup>−1</sup>?'],
  '(<i>T</i><sup>−1</sup><i>S</i><sup>−1</sup>)(<i>ST</i>) = <i>T</i><sup>−1</sup>(<i>S</i><sup>−1</sup><i>S</i>)<i>T</i> = <i>T</i><sup>−1</sup><i>IT</i> = <i>T</i><sup>−1</sup><i>T</i> = <i>I</i>.',
  'So <i>T</i><sup>−1</sup><i>S</i><sup>−1</sup> is an inverse of <i>ST</i>.',
  'Hence <i>ST</i> is invertible, and since inverses are unique, (<i>ST</i>)<sup>−1</sup> = <i>T</i><sup>−1</sup><i>S</i><sup>−1</sup>.']},
 'Multiply ST by the candidate on both sides and use associativity; note the order reverses.'],
['invertibility,injective and surjective,proof','Let <i>V</i> be finite-dimensional and <i>S</i>, <i>T</i> ∈ L(<i>V</i>) with <i>ST</i> = <i>I</i>. Prove that <i>TS</i> = <i>I</i>.',{proof:[
  ['If <i>Tv</i> = 0, then <i>v</i> = <i>Iv</i> = <i>S</i>(<i>Tv</i>) = <i>S</i>(0) = 0. So <i>T</i> is injective.',{w:ZERO},'If Tv = 0, what is S(Tv)?'],
  'An injective operator on a finite-dimensional space is invertible, so <i>T</i><sup>−1</sup> exists.',
  'Then <i>S</i> = <i>SI</i> = <i>S</i>(<i>TT</i><sup>−1</sup>) = (<i>ST</i>)<i>T</i><sup>−1</sup> = <i>IT</i><sup>−1</sup> = <i>T</i><sup>−1</sup>.',
  'So <i>TS</i> = <i>TT</i><sup>−1</sup> = <i>I</i>.']},
 'ST = I makes T injective; in finite dimensions that makes T invertible, and then S must be its inverse.'],
['quotient spaces,translates,proof','Let <i>U</i> be a subspace of <i>V</i>. Prove that two translates <i>v</i> + <i>U</i> and <i>w</i> + <i>U</i> are either equal or disjoint.',{proof:[
  'Suppose <i>v</i> + <i>U</i> and <i>w</i> + <i>U</i> have a common element.',
  ['Then <i>v</i> + <i>a</i> = <i>w</i> + <i>b</i> for some <i>a</i>, <i>b</i> ∈ <i>U</i>, so <i>v</i> − <i>w</i> = <i>b</i> − <i>a</i>.',{e:'b-a',v:'a,b',show:'<i>b</i> − <i>a</i>'},'From v + a = w + b, what is v − w in terms of a and b?'],
  '<i>b</i> − <i>a</i> ∈ <i>U</i>, since <i>U</i> is a subspace, so <i>v</i> − <i>w</i> ∈ <i>U</i>.',
  'For any <i>u</i> ∈ <i>U</i>, <i>v</i> + <i>u</i> = <i>w</i> + ((<i>v</i> − <i>w</i>) + <i>u</i>) ∈ <i>w</i> + <i>U</i>, so <i>v</i> + <i>U</i> ⊆ <i>w</i> + <i>U</i>. Swapping <i>v</i> and <i>w</i> gives the reverse inclusion.',
  'So if the translates meet they are equal; otherwise they are disjoint.']},
 'A common element shows v − w ∈ U, and that makes each translate contain the other.'],
['annihilator,duality','<i>U</i> = span((1, 1, 0)) in ℝ<sup>3</sup>. Find <i>c</i> such that the functional φ(<i>x</i>, <i>y</i>, <i>z</i>) = <i>x</i> + <i>cy</i> + 4<i>z</i> lies in the annihilator <i>U</i><sup>0</sup>.',{n:-1},'φ ∈ U⁰ means φ is 0 on all of U, and it is enough to check the spanning vector: φ(1, 1, 0) = 1 + c = 0, so c = −1. The coefficient of z does not matter.'],
['dual map,injective and surjective,proof','Let <i>V</i>, <i>W</i> be finite-dimensional and <i>T</i> ∈ L(<i>V</i>, <i>W</i>). Prove that <i>T</i>′ is injective if and only if <i>T</i> is surjective.',{proof:[
  '<i>T</i>′ is injective exactly when null <i>T</i>′ = {0}.',
  'null <i>T</i>′ = (range <i>T</i>)<sup>0</sup>.',
  ['For a subspace <i>U</i> of <i>W</i>, dim <i>U</i><sup>0</sup> = dim <i>W</i> − dim <i>U</i>, so <i>U</i><sup>0</sup> = {0} exactly when <i>U</i> = <i>W</i>.',{n:0},'If dim W = 4 and U = W, what is dim U<sup>0</sup>?'],
  'So null <i>T</i>′ = {0} ⟺ (range <i>T</i>)<sup>0</sup> = {0} ⟺ range <i>T</i> = <i>W</i> ⟺ <i>T</i> is surjective.']},
 'Translate injectivity of T′ into its null space, which is the annihilator of range T, and use the dimension of an annihilator.'],
['dual basis,proof','Let <i>v</i><sub>1</sub>, …, <i>v</i><sub><i>n</i></sub> be a basis of <i>V</i> with dual basis φ<sub>1</sub>, …, φ<sub><i>n</i></sub>, so φ<sub><i>j</i></sub>(<i>v</i><sub><i>k</i></sub>) is 1 if <i>j</i> = <i>k</i> and 0 otherwise. Prove that φ<sub>1</sub>, …, φ<sub><i>n</i></sub> is linearly independent.',{proof:[
  'Suppose <i>a</i><sub>1</sub>φ<sub>1</sub> + … + <i>a</i><sub><i>n</i></sub>φ<sub><i>n</i></sub> = 0, the zero functional.',
  ['Apply both sides to <i>v</i><sub><i>k</i></sub>: (<i>a</i><sub>1</sub>φ<sub>1</sub> + … + <i>a</i><sub><i>n</i></sub>φ<sub><i>n</i></sub>)(<i>v</i><sub><i>k</i></sub>) = <i>a</i><sub><i>k</i></sub>.',{n:-5},'For n = 3, what is (2φ<sub>1</sub> − 5φ<sub>2</sub> + 7φ<sub>3</sub>)(v<sub>2</sub>)?'],
  'The zero functional sends <i>v</i><sub><i>k</i></sub> to 0, so <i>a</i><sub><i>k</i></sub> = 0.',
  'This holds for every <i>k</i>, so the list is linearly independent. (Its length is <i>n</i> = dim <i>V</i>′, so it is a basis of <i>V</i>′.)']},
 'Evaluate a vanishing combination of the φs at each basis vector: it picks out one coefficient.']],
g:[
['linear maps,matrices','Standard matrix from images of (1, 1) and (1, 2)',()=>{const a=R(-4,4),b=R(-4,4),c=R(-4,4),d=R(-4,4),M=[[2*a-c,c-a],[2*b-d,d-b]];
  return{q:`<i>T</i> ∈ L(ℝ<sup>2</sup>) has <i>T</i>(1, 1) = ${L_([a,b])} and <i>T</i>(1, 2) = ${L_([c,d])}. Find its matrix with respect to the standard basis. Give the four entries row by row, separated by commas.`,a:{l:M.flat()},
  ex:`e₁ = 2(1, 1) − (1, 2) and e₂ = (1, 2) − (1, 1), so Te₁ = 2${L_([a,b])} − ${L_([c,d])} = ${L_(M.map(r=>r[0]))} and Te₂ = ${L_([c,d])} − ${L_([a,b])} = ${L_(M.map(r=>r[1]))}. These are the columns: ${M_(M)}.`}}],
['rank-nullity,null space,range','Higher derivatives on polynomials',()=>{const n=R(3,9),k=R(1,n);
  return{q:`On P<sub>${n}</sub>(ℝ), let <i>T</i> send each polynomial to its derivative of order ${k}. Give dim null <i>T</i> and dim range <i>T</i>, separated by a comma.`,a:{l:[k,n+1-k]},
  ex:`null T is the polynomials of degree below ${k}, of dimension ${k}. range T is P<sub>${n-k}</sub>(ℝ), of dimension ${n+1-k}. They add up to ${n+1} = dim P<sub>${n}</sub>(ℝ).`}}],
['rank,rank-nullity,range','Rank of a map given by formulas',()=>{const r=R(1,3),A=ofRank(3,4,r),d=rank(A);
  return{q:`<i>T</i>: ℝ<sup>4</sup> → ℝ<sup>3</sup> is <i>T</i>(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) = (${A.map(w=>lin(w,XS)).join(', ')}). What is dim range <i>T</i>?`,a:d,
  ex:`The matrix of T has rows ${A.map(L_).join(', ')}. Row reduction leaves ${d} nonzero rows, and dim range T is the column rank, which equals the row rank: ${d}. (Then dim null T = ${4-d}.)`}}],
['matrices,polynomials','Matrix of an evaluation map',()=>{const a=nz(-3,3),b=nz(-3,3),M=[[1,a,a*a],[0,1,2*b]];
  return{q:`<i>T</i>: P<sub>2</sub>(ℝ) → ℝ<sup>2</sup> is <i>Tp</i> = (<i>p</i>(${S_(a)}), <i>p</i>′(${S_(b)})). Find M(<i>T</i>) with respect to the bases 1, <i>x</i>, <i>x</i><sup>2</sup> and the standard basis of ℝ<sup>2</sup>. Give its six entries row by row, separated by commas.`,a:{l:M.flat()},
  ex:`T(1) = (1, 0), T(x) = (${S_(a)}, 1), T(x²) = (${a*a}, ${S_(2*b)}). These are the columns, so M(T) = ${M_(M)}.`}}],
['matrices,composition','Product of a 2 × 3 and a 3 × 2 matrix',()=>{const A=rmat(2,3,-3,3),B=rmat(3,2,-3,3),C=mul(A,B);
  return{q:`Find <i>AB</i> for <i>A</i> = ${M_(A)} and <i>B</i> = ${M_(B)}, both written row by row. Give the four entries of <i>AB</i> row by row, separated by commas.`,a:{l:C.flat()},
  ex:`Entry (j, k) is row j of A times column k of B. For example entry (1, 1) is (${S_(A[0][0])})(${S_(B[0][0])}) + (${S_(A[0][1])})(${S_(B[1][0])}) + (${S_(A[0][2])})(${S_(B[2][0])}) = ${S_(C[0][0])}. AB = ${M_(C)}.`}}],
['isomorphisms,dimension','A polynomial space isomorphic to a space of maps',()=>{const a=R(2,4),b=R(2,4);
  return{q:`For which <i>n</i> is P<sub><i>n</i></sub>(ℝ) isomorphic to L(ℝ<sup>${a}</sup>, ℝ<sup>${b}</sup>)?`,a:a*b-1,
  ex:`Finite-dimensional spaces are isomorphic exactly when they have the same dimension. dim L(ℝ<sup>${a}</sup>, ℝ<sup>${b}</sup>) = ${a*b} and dim P<sub>n</sub>(ℝ) = n + 1, so n = ${a*b-1}.`}}],
['invertibility,matrices','Solving a system with the inverse matrix',()=>{const{P,d,I}=unimod(-4,4),x=[R(-5,5),R(-5,5)],b=[P[0][0]*x[0]+P[0][1]*x[1],P[1][0]*x[0]+P[1][1]*x[1]];
  return{q:`<i>A</i> = ${M_(P)}, written row by row, is invertible. Find the vector <i>x</i> ∈ ℝ<sup>2</sup> with <i>Ax</i> = ${L_(b)}. Give its two coordinates separated by a comma.`,a:{l:x},
  ex:`det A = ${S_(d)}, so A<sup>−1</sup> = ${M_(I)} and x = A<sup>−1</sup>${L_(b)} = ${L_(x)}.`}}],
['change of basis,invertibility','Coordinates after a change of basis',()=>{const{P,I}=unimod(-3,3),c=[R(-5,5),R(-5,5)],v=[P[0][0]*c[0]+P[0][1]*c[1],P[1][0]*c[0]+P[1][1]*c[1]];
  return{q:`Find M(<i>v</i>), the coordinates of <i>v</i> = ${L_(v)} with respect to the basis <i>u</i><sub>1</sub> = ${L_([P[0][0],P[1][0]])}, <i>u</i><sub>2</sub> = ${L_([P[0][1],P[1][1]])} of ℝ<sup>2</sup>. Give them separated by a comma.`,a:{l:c},
  ex:`If C has columns u₁, u₂, then C·M(v) = v, so M(v) = C<sup>−1</sup>v with C<sup>−1</sup> = ${M_(I)}: M(v) = ${L_(c)}.`}}],
['quotient spaces,dimension,polynomials','Dimension of a quotient of polynomials',()=>{const n=R(3,7),k=R(1,3),pts=[];while(pts.length<k){const a=R(-4,4);if(!pts.includes(a))pts.push(a)}pts.sort((a,b)=>a-b);
  return{q:`<i>V</i> = P<sub>${n}</sub>(ℝ) and <i>U</i> = {<i>p</i> ∈ <i>V</i> : ${pts.map(a=>`<i>p</i>(${S_(a)})`).join(' = ')} = 0}. What is dim <i>V</i>/<i>U</i>?`,a:k,
  ex:`U is the null space of p ↦ ${k===1?`p(${S_(pts[0])}), a map onto ℝ (constant polynomials take every value)`:`(${pts.map(a=>`p(${S_(a)})`).join(', ')}), a map onto ℝ<sup>${k}</sup> (a polynomial of degree below ${k} can take any values at ${k} points)`}. So dim U = ${n+1} − ${k}, and dim V/U = dim V − dim U = ${k}.`}}],
['products of vector spaces,rank-nullity','The addition map from a product',()=>{const u=R(2,6),w=R(2,6),i=R(0,Math.min(u,w)),s=u+w-i;
  return{q:`<i>U</i> and <i>W</i> are subspaces of <i>V</i> with dim <i>U</i> = ${u}, dim <i>W</i> = ${w} and dim(<i>U</i> + <i>W</i>) = ${s}. The linear map Γ: <i>U</i> × <i>W</i> → <i>U</i> + <i>W</i> is Γ(<i>u</i>, <i>w</i>) = <i>u</i> + <i>w</i>. What is dim null Γ?`,a:i,
  ex:`dim(U × W) = ${u} + ${w} = ${u+w}, and Γ is onto U + W. The fundamental theorem gives dim null Γ = ${u+w} − ${s} = ${i}. (null Γ = {(v, −v) : v ∈ U ∩ W}, which is how dim(U + W) = dim U + dim W − dim(U ∩ W) can be proved.)`}}],
['dual basis,polynomials','A dual basis of polynomials',()=>{const a=nz(-3,3),j=R(1,2),A=nz(-4,4),B=R(-5,5),C=R(-5,5),p=MATH.poly([A,B,C]),val=j===1?A*a*a+B*a+C:2*A*a+B;
  return{q:`1, <i>x</i> − ${S_(a)}, (<i>x</i> − ${S_(a)})<sup>2</sup> is a basis of P<sub>2</sub>(ℝ), with dual basis φ<sub>1</sub>, φ<sub>2</sub>, φ<sub>3</sub>. Compute φ<sub>${j}</sub>(${p.s}).`.replace(/− −/g,'+ '),a:val,
  ex:(`φ<sub>${j}</sub> gives the coefficient of ${j===1?'1':`x − ${S_(a)}`} when a polynomial is written in this basis. By Taylor's formula that coefficient is ${j===1?`p(${S_(a)})`:`p′(${S_(a)})`}, which is ${S_(val)} here.`).replace(/− −/g,'+ ')}}],
['dual map,transpose','The dual map in terms of dual bases',()=>{const A=rmat(3,2,-4,4),j=R(1,3);
  return{q:`<i>T</i>: ℝ<sup>2</sup> → ℝ<sup>3</sup> has matrix ${M_(A)} (row by row) with respect to the standard bases. Let φ<sub>1</sub>, φ<sub>2</sub> and ψ<sub>1</sub>, ψ<sub>2</sub>, ψ<sub>3</sub> be the dual bases of (ℝ<sup>2</sup>)′ and (ℝ<sup>3</sup>)′. Write <i>T</i>′(ψ<sub>${j}</sub>) = αφ<sub>1</sub> + βφ<sub>2</sub>. Give α and β, separated by a comma.`,a:{l:A[j-1]},
  ex:`T′(ψ<sub>${j}</sub>) = ψ<sub>${j}</sub> ∘ T takes e<sub>k</sub> to coordinate ${j} of Te<sub>k</sub>, which is entry (${j}, k) of M(T). So the coefficients are row ${j} of M(T), ${L_(A[j-1])}; this is column ${j} of M(T′) = M(T)<sup>t</sup>.`}}]]};

course('li2',{chs:{3:'Linear maps'},fresh:1,secs:SECS,fin:FIN});}
