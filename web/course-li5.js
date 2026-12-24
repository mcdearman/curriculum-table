// Structure and determinants, by the sections of Axler, Linear Algebra Done Right, 4th edition, chapters 8 and 9.
// Each section has a quiz of 5 to 10 typed problems or proofs; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const fm=x=>String(x).replace(/-/g,'−'),MX=A=>'['+A.map(r=>'['+r.map(fm).join(', ')+']').join(', ')+']';
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const F=(p,q)=>MATH.frac(p,q),V=v=>'('+v.map(fm).join(', ')+')',dot=(u,v)=>u.reduce((s,x,j)=>s+x*v[j],0);
const lf=r=>r===0?'<i>z</i>':`(<i>z</i> ${r>0?'−':'+'} ${Math.abs(r)})`,le=r=>`(z-(${r}))`,pw=(f,k)=>k===1?f:(f.startsWith('(')?f:`(${f})`)+`<sup>${k}</sup>`;
const det3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
// a random partition of n into parts, largest first
const part=n=>{const o=[];let r=n;while(r){const p=R(1,r);o.push(p);r-=p}return o.sort((a,b)=>b-a)};
const perm=n=>{const a=[...Array(n)].map((_,j)=>j+1);for(let j=n-1;j>0;j--){const k=R(0,j);[a[j],a[k]]=[a[k],a[j]]}return a};
const inv=p=>{let c=0;for(let j=0;j<p.length;j++)for(let k=j+1;k<p.length;k++)if(p[j]>p[k])c++;return c};
SECS.push(
{id:'8A',t:'Generalized eigenvectors and nilpotent operators',
q:[
['generalized eigenvectors,nilpotent operators','<i>N</i> = [[0, 1, 0], [0, 0, 1], [0, 0, 0]] and <i>v</i> = (0, 0, 1). What is the smallest <i>k</i> ≥ 1 with <i>N<sup>k</sup>v</i> = 0?',{n:3},'Nv = (0, 1, 0), N²v = (1, 0, 0) and N³v = 0. So v is a generalized eigenvector for 0 but not an eigenvector (that would be k = 1).','li5-tcgayk'],
['nilpotent operators,null spaces of powers','<i>N</i> is a nilpotent operator on a 6-dimensional space. What is the smallest exponent <i>m</i> such that <i>N<sup>m</sup></i> = 0 holds for every such <i>N</i>?',{n:6},'N<sup>dim V</sup> = 0 for every nilpotent N, and the 6×6 shift needs all 6: its fifth power is not 0.'],
['generalized eigenspaces,generalized eigenvectors','<i>T</i> ∈ ℒ(ℂ²) has matrix [[2, 1], [0, 2]]. Find dim <i>G</i>(2, <i>T</i>).',{n:2},'(T − 2I)² = 0, so every vector is a generalized eigenvector for 2 and G(2, T) = ℂ². The eigenspace E(2, T) is only one-dimensional.'],
['null spaces of powers','<i>T</i> ∈ ℒ(ℂ<sup>5</sup>) and dim null <i>T</i><sup>5</sup> = 2. What is dim range <i>T</i><sup>5</sup>?',{n:3},'With n = dim V = 5, V = null Tⁿ ⊕ range Tⁿ, so the dimensions add up to 5.'],
['nilpotent operators,eigenvalues,proof','Prove that 0 is the only eigenvalue of a nilpotent operator <i>N</i> on a nonzero space <i>V</i>.',{proof:[
  'Let Nv = λv with v ≠ 0, and let m be such that N<sup>m</sup> = 0.',
  'Applying N repeatedly gives N<sup>m</sup>v = λ<sup>m</sup>v.',
  ['So λ<sup>m</sup>v = 0 with v ≠ 0, which forces λ<sup>m</sup> = 0, so λ = 0.',{n:0},'What must λ be?'],
  'And 0 is an eigenvalue: N is not injective, since otherwise N<sup>m</sup> would be injective too, but N<sup>m</sup> = 0 on V ≠ {0}.']},
 'On an eigenvector, N acts as multiplication by λ, so Nᵐ = 0 forces λᵐ = 0. Over ℂ the converse holds too: an operator whose only eigenvalue is 0 is nilpotent.']],
g:[
['null spaces of powers,nilpotent operators','Null spaces of powers of a shift',()=>{const n=R(4,7),k=R(1,n+1);
  return{q:`<i>N</i> ∈ ℒ(𝐅<sup>${n}</sup>) is the shift <i>N</i>(<i>x</i><sub>1</sub>, …, <i>x</i><sub>${n}</sub>) = (<i>x</i><sub>2</sub>, …, <i>x</i><sub>${n}</sub>, 0). Find dim null <i>N</i><sup>${k}</sup>.`,a:Math.min(k,n),
  ex:k>=n?`N<sup>${n}</sup> = 0 already, so N<sup>${k}</sup> = 0 and its null space is all of 𝐅<sup>${n}</sup>, of dimension ${n}.`:`N<sup>${k}</sup> shifts ${k} places, so it kills exactly the vectors whose last ${n-k} coordinates vanish: the span of e₁, …, e<sub>${k}</sub>, of dimension ${k}. The null spaces grow by one at each power until they fill 𝐅<sup>${n}</sup>.`}}],
['nilpotent operators','Square of a strictly upper-triangular matrix',()=>{const a=nz(-4,4),b=R(-4,4),c=nz(-4,4);
  return{q:`<i>N</i> = ${MX([[0,a,b],[0,0,c],[0,0,0]])}. Find the top-right entry of <i>N</i><sup>2</sup>.`,a:a*c,
  ex:`Row 1 of N times column 3 of N: 0·(${fm(b)}) + (${fm(a)})(${fm(c)}) + (${fm(b)})·0 = ${fm(a*c)}. Every other entry of N² is 0, and N³ = 0.`}}]]},

{id:'8B',t:'Generalized eigenspace decomposition',
q:[
['cayley-hamilton,characteristic polynomial','<i>T</i> ∈ ℒ(ℂ²) has characteristic polynomial <i>z</i><sup>2</sup> − 5<i>z</i> + 6. By the Cayley–Hamilton theorem <i>T</i><sup>2</sup> = <i>aT</i> + <i>bI</i>. Give <i>a</i> and <i>b</i>, separated by commas.',{l:[5,-6]},'Cayley–Hamilton: every operator satisfies its own characteristic polynomial, so T² − 5T + 6I = 0, that is T² = 5T − 6I. So the minimal polynomial divides the characteristic polynomial.','li5-ygrg4w'],
['multiplicity,generalized eigenspaces','What is the multiplicity of the eigenvalue 3 of the operator with matrix [[3, 1, 0], [0, 3, 0], [0, 0, 5]]?',{n:2},'The multiplicity is dim G(3, T). Here (T − 3I)² kills e₁ and e₂ but not e₃, so it is 2. For an upper-triangular matrix it is the number of times 3 appears on the diagonal.'],
['minimal polynomial,characteristic polynomial','<i>T</i> has characteristic polynomial (<i>z</i> − 1)<sup>2</sup>(<i>z</i> − 3)<sup>3</sup>. What are the smallest and the largest possible degrees of its minimal polynomial? Give them in that order, separated by commas.',{l:[2,5]},'The minimal polynomial divides the characteristic polynomial and has every eigenvalue as a zero, so it is (z − 1)ᵃ(z − 3)ᵇ with 1 ≤ a ≤ 2 and 1 ≤ b ≤ 3. Its degree runs from 2 (diagonalizable) to 5.'],
['cayley-hamilton,invertibility,proof','Suppose <i>T</i> ∈ ℒ(ℂ<sup><i>n</i></sup>) is invertible. Prove that <i>T</i><sup>−1</sup> is a polynomial in <i>T</i>.',{proof:[
  'Let q(z) = z<sup>n</sup> + a<sub>n−1</sub>z<sup>n−1</sup> + … + a<sub>1</sub>z + a<sub>0</sub> be the characteristic polynomial of T. By Cayley–Hamilton, q(T) = 0.',
  'The constant term a<sub>0</sub> is ± the product of the eigenvalues with multiplicity. T is invertible, so 0 is not an eigenvalue and a<sub>0</sub> ≠ 0.',
  'Rearrange q(T) = 0 as T(T<sup>n−1</sup> + a<sub>n−1</sub>T<sup>n−2</sup> + … + a<sub>1</sub>I) = −a<sub>0</sub>I.',
  ['Divide by −a<sub>0</sub>: T<sup>−1</sup> = −(1/a<sub>0</sub>)(T<sup>n−1</sup> + a<sub>n−1</sub>T<sup>n−2</sup> + … + a<sub>1</sub>I).',{l:[-1/6,5/6],show:'−1/6, 5/6'},'For instance, if the characteristic polynomial is z² − 5z + 6, then T⁻¹ = aT + bI. Give a and b, separated by commas.']]},
 'Cayley–Hamilton gives a polynomial equation in T. Its nonzero constant term lets you solve for the identity as T times something.']],
g:[
['characteristic polynomial,multiplicity','Characteristic polynomial from multiplicities',()=>{const a=R(-3,3);let b=R(-3,3);while(b===a)b=R(-3,3);const m=R(1,3),k=R(1,3);
  return{q:`<i>T</i> ∈ ℒ(ℂ<sup>${m+k}</sup>) has eigenvalues ${fm(a)} and ${fm(b)}, with multiplicities ${m} and ${k}. Give its characteristic polynomial, as a polynomial in <i>z</i>.`,
  a:{e:`${le(a)}^${m}*${le(b)}^${k}`,v:'z',show:pw(lf(a),m)+pw(lf(b),k)},ex:`The characteristic polynomial is the product of (z − λ)<sup>d</sup> over the eigenvalues λ, with d the multiplicity, dim G(λ, T): ${pw(lf(a),m)}${pw(lf(b),k)}. Its degree is dim V = ${m+k}.`}}],
['multiplicity,generalized eigenspaces','Multiplicity from a dimension count',()=>{const m1=R(1,3),m2=R(1,3),m3=R(1,3),n=m1+m2+m3;
  return{q:`<i>T</i> ∈ ℒ(ℂ<sup>${n}</sup>) has exactly three eigenvalues, 1, 2 and 4. The multiplicities of 1 and 2 are ${m1} and ${m2}. What is the multiplicity of 4?`,a:m3,
  ex:`ℂ<sup>${n}</sup> = G(1, T) ⊕ G(2, T) ⊕ G(4, T), so the multiplicities add up to ${n}: ${n} − ${m1} − ${m2} = ${m3}.`}}]]},

{id:'8C',t:'Consequences of generalized eigenspace decomposition',
q:[
['square roots,nilpotent operators','<i>N</i> = [[0, 1, 0], [0, 0, 1], [0, 0, 0]], so <i>N</i><sup>3</sup> = 0. The square root of <i>I</i> + <i>N</i> from the Taylor series of √(1 + <i>x</i>) is <i>I</i> + <i>N</i>/2 − <i>N</i><sup>2</sup>/8. Find its top-right entry.',{n:-1/8,show:'−1/8'},'N² has a single 1 in the top-right corner and N has 0 there, so the entry is −1/8. Check: (I + N/2 − N²/8)² = I + N + (1/4 − 1/4)N² = I + N.'],
['jordan form,minimal polynomial','<i>T</i> ∈ ℒ(ℂ<sup>5</sup>) has characteristic polynomial (<i>z</i> − 2)<sup>5</sup>, minimal polynomial (<i>z</i> − 2)<sup>2</sup> and dim <i>E</i>(2, <i>T</i>) = 3. List the sizes of its Jordan blocks in decreasing order, separated by commas.',{l:[2,2,1]},'There is one block per independent eigenvector, so 3 blocks. The largest has the size of the exponent in the minimal polynomial, 2. The sizes add up to 5, so they are 2, 2, 1.'],
['nilpotent operators,invertibility,proof','Suppose <i>N</i> is nilpotent. Prove that <i>I</i> + <i>N</i> is invertible.',{proof:[
  'Let m be such that N<sup>m</sup> = 0.',
  'Let S = I − N + N<sup>2</sup> − … + (−1)<sup>m−1</sup>N<sup>m−1</sup>.',
  'Multiply out (I + N)S: the terms telescope and leave I + (−1)<sup>m−1</sup>N<sup>m</sup>.',
  ['N<sup>m</sup> = 0, so (I + N)S = I, and likewise S(I + N) = I.',{n:1},'If N³ = 0, then (I + N)⁻¹ = I − N + aN². What is a?'],
  'So I + N is invertible, with inverse S.']},
 'Copy the geometric series 1/(1 + x) = 1 − x + x² − …, which stops because Nᵐ = 0. The square root of I + N is built the same way.']],
g:[
['jordan form,null spaces of powers','Jordan blocks from null spaces',()=>{const n=R(3,6),p=part(n),M=p[0],d=[...Array(M)].map((_,k)=>p.reduce((s,x)=>s+Math.min(x,k+1),0));
  return{q:`<i>N</i> ∈ ℒ(ℂ<sup>${n}</sup>) is nilpotent, and dim null <i>N<sup>k</sup></i> for <i>k</i> = 1, …, ${M} is ${d.join(', ')}. List the sizes of the Jordan blocks of <i>N</i> in decreasing order, separated by commas.`,a:{l:p},
  ex:`dim null N<sup>k</sup> − dim null N<sup>k−1</sup> counts the blocks of size at least k: ${d.map((x,k)=>x-(k?d[k-1]:0)).join(', ')}. So the sizes are ${p.join(', ')}.`}}],
['jordan form,minimal polynomial','Minimal polynomial from Jordan blocks',()=>{const a=R(-3,3);let b=R(-3,3);while(b===a)b=R(-3,3);const A=part(R(2,4)),B=part(R(1,3));
  return{q:`The Jordan form of <i>T</i> has blocks of sizes ${A.join(', ')} for the eigenvalue ${fm(a)} and blocks of sizes ${B.join(', ')} for ${fm(b)}. Give the minimal polynomial of <i>T</i>, as a polynomial in <i>z</i>.`,
  a:{e:`${le(a)}^${A[0]}*${le(b)}^${B[0]}`,v:'z',show:pw(lf(a),A[0])+pw(lf(b),B[0])},ex:`A Jordan block of size k for λ is killed by (z − λ)<sup>k</sup> and no lower power. So each eigenvalue needs the exponent of its largest block: ${pw(lf(a),A[0])}${pw(lf(b),B[0])}.`}}],
['jordan form,eigenspaces','Number of Jordan blocks',()=>{const n=R(3,7),r=R(0,n-1);
  return{q:`<i>T</i> ∈ ℒ(ℂ<sup>${n}</sup>) has only one eigenvalue, λ, and <i>T</i> − λ<i>I</i> has rank ${r}. How many blocks does the Jordan form of <i>T</i> have?`,a:n-r,
  ex:`Each Jordan block contributes exactly one independent eigenvector, so the number of blocks is dim E(λ, T) = dim null(T − λI) = ${n} − ${r} = ${n-r}.`}}]]},

{id:'8D',t:'Trace: a connection between matrices and operators',
q:[
['trace,eigenvalues','<i>T</i> ∈ ℒ(ℂ<sup>3</sup>) has eigenvalues 2, 2 and 5, counted with multiplicity. What is trace <i>T</i>?',{n:9},'Over ℂ the trace is the sum of the eigenvalues with multiplicity: 2 + 2 + 5 = 9. It also equals the sum of the diagonal entries of the matrix of T in any basis.','li5-ediqrw'],
['trace,projection','<i>P</i> ∈ ℒ(ℂ<sup>6</sup>) satisfies <i>P</i><sup>2</sup> = <i>P</i>, and range <i>P</i> has dimension 4. What is trace <i>P</i>?',{n:4},'ℂ⁶ = range P ⊕ null P, with P = I on the first and 0 on the second. In a basis adapted to that the matrix is diag(1, 1, 1, 1, 0, 0), with trace 4.'],
['trace,nilpotent operators','<i>D</i>(<i>p</i>) = <i>p</i>′ on 𝒫<sub>3</sub>(ℝ). What is trace <i>D</i>?',{n:0},'With respect to 1, x, x², x³ the matrix of D has 1, 2, 3 just above the diagonal and 0 on the diagonal. D is nilpotent, and its trace is 0.'],
['trace,proof','Prove that there are no operators <i>S</i>, <i>T</i> on a nonzero finite-dimensional complex vector space <i>V</i> with <i>ST</i> − <i>TS</i> = <i>I</i>.',{proof:[
  'Suppose ST − TS = I and take traces of both sides.',
  ['trace(ST − TS) = trace(ST) − trace(TS) = 0, since trace(ST) = trace(TS).',{n:0},'What is trace(ST − TS)?'],
  ['trace I = dim V.',{e:'n',v:'n',d:[1,9]},'If dim V = n, what is trace I?'],
  'So dim V = 0, which contradicts V ≠ {0}.']},
 'Trace is linear and trace(ST) = trace(TS), so a commutator always has trace 0. In infinite dimensions, differentiation and multiplication by x do satisfy DM − MD = I.']],
g:[
['trace','Trace of a product',()=>{const A=[[R(-4,4),R(-4,4)],[R(-4,4),R(-4,4)]],B=[[R(-4,4),R(-4,4)],[R(-4,4),R(-4,4)]],t=A[0][0]*B[0][0]+A[0][1]*B[1][0]+A[1][0]*B[0][1]+A[1][1]*B[1][1];
  return{q:`<i>A</i> = ${MX(A)} and <i>B</i> = ${MX(B)}. Find trace(<i>AB</i>).`,a:t,ex:`trace(AB) = Σ<sub>j,k</sub> A<sub>jk</sub>B<sub>kj</sub> = ${fm(t)}. It equals trace(BA), though AB and BA usually differ.`}}],
['trace,eigenvalues','Trace of a square from eigenvalues',()=>{const e=[R(-4,4),R(-4,4),R(-4,4)];
  return{q:`<i>T</i> ∈ ℒ(ℂ<sup>3</sup>) has eigenvalues ${e.map(fm).join(', ')}, counted with multiplicity. Find trace(<i>T</i><sup>2</sup>).`,a:e.reduce((s,x)=>s+x*x,0),
  ex:`In a basis where T is upper triangular, T² is upper triangular with the squares on its diagonal. So trace T² = ${e.map(x=>`(${fm(x)})²`).join(' + ')} = ${e.reduce((s,x)=>s+x*x,0)}.`}}]]},

{id:'9A',t:'Bilinear forms and quadratic forms',
q:[
['bilinear forms,symmetric bilinear forms','The symmetric bilinear form β on ℝ² has matrix [[1, 2], [2, 1]] with respect to the standard basis. Find its matrix with respect to the basis (1, 1), (1, −1). Give the four entries row by row, separated by commas.',{l:[6,0,0,-2]},'Entry (j, k) is β(b<sub>j</sub>, b<sub>k</sub>) = b<sub>j</sub>ᵀAb<sub>k</sub>: β((1, 1), (1, 1)) = 6, β((1, 1), (1, −1)) = 0 and β((1, −1), (1, −1)) = −2. Equivalently CᵀAC, where C has the new basis as columns.'],
['symmetric bilinear forms,bilinear forms','dim <i>V</i> = 4. What is the dimension of the space of symmetric bilinear forms on <i>V</i>?',{n:10},'A symmetric form is fixed by the entries of its matrix on and above the diagonal: 4·5/2 = 10.'],
['quadratic forms,bilinear forms','<i>q</i>(<i>v</i>) = β(<i>v</i>, <i>v</i>), where β has matrix [[1, 2], [2, 1]]. Find <i>q</i>(1, −1).',{n:-2},'q(x, y) = x² + 4xy + y², so q(1, −1) = 1 − 4 + 1 = −2. The form is not positive, matching the eigenvalue −1 of the matrix.'],
['symmetric bilinear forms,alternating forms,proof','Prove that every bilinear form β on a real or complex vector space <i>V</i> is the sum of a symmetric bilinear form and an alternating bilinear form.',{proof:[
  'Define ρ(u, v) = (β(u, v) + β(v, u))/2 and α(u, v) = (β(u, v) − β(v, u))/2. Both are bilinear.',
  'ρ(v, u) = ρ(u, v), so ρ is symmetric.',
  ['α(v, v) = (β(v, v) − β(v, v))/2 = 0 for every v, so α is alternating.',{n:0},'What is α(v, v)?'],
  'ρ(u, v) + α(u, v) = β(u, v), so β = ρ + α.']},
 'Average β with its transpose and take half the difference, exactly as a matrix splits into symmetric and skew parts. Dividing by 2 needs 2 ≠ 0, which holds in ℝ and ℂ.']],
g:[
['bilinear forms','Value of a bilinear form',()=>{const A=[[R(-3,3),R(-3,3)],[R(-3,3),R(-3,3)]],u=[R(-3,3),nz(-3,3)],v=[nz(-3,3),R(-3,3)],Av=[dot(A[0],v),dot(A[1],v)];
  return{q:`β(<i>u</i>, <i>v</i>) = <i>u</i>ᵀ<i>Av</i> on ℝ² with <i>A</i> = ${MX(A)}. Find β(${V(u)}, ${V(v)}).`,a:dot(u,Av),ex:`Av = ${V(Av)}, and uᵀ(Av) = ${fm(dot(u,Av))}.`}}],
['quadratic forms,symmetric bilinear forms','Matrix of a quadratic form',()=>{const a=R(-4,4),b=2*R(-3,3),c=R(-4,4),t=(k,s)=>k?`${k<0?' − ':' + '}${Math.abs(k)===1?'':Math.abs(k)}${s}`:'',Q=(t(a,'<i>x</i><sup>2</sup>')+t(b,'<i>xy</i>')+t(c,'<i>y</i><sup>2</sup>')).replace(/^ \+ /,'').replace(/^ − /,'−')||'0';
  return{q:`Find the symmetric matrix of the quadratic form <i>q</i>(<i>x</i>, <i>y</i>) = ${Q} on ℝ², so that <i>q</i>(<i>v</i>) = <i>v</i>ᵀ<i>Av</i>. Give the four entries row by row, separated by commas.`,a:{l:[a,b/2,b/2,c]},
  ex:`vᵀAv = A₁₁x² + (A₁₂ + A₂₁)xy + A₂₂y². A symmetric A splits the xy coefficient evenly: ${MX([[a,b/2],[b/2,c]])}.`}}]]},

{id:'9B',t:'Alternating multilinear forms',
q:[
['alternating forms,multilinear forms','α is an alternating 3-linear form with α(<i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, <i>v</i><sub>3</sub>) = 5. Find α(<i>v</i><sub>1</sub>, <i>v</i><sub>2</sub> + 2<i>v</i><sub>1</sub>, <i>v</i><sub>3</sub>).',{n:5},'Expand in the second slot: α(v₁, v₂, v₃) + 2α(v₁, v₁, v₃). The second term repeats v₁, so it is 0.'],
['alternating forms,determinant','dim <i>V</i> = 3. What is the dimension of the space of alternating 3-linear forms on <i>V</i>?',{n:1},'An alternating n-linear form on an n-dimensional space is fixed by its value on one basis. This one-dimensional space is what makes the determinant possible.'],
['alternating forms,permutations,proof','Prove that swapping two entries changes the sign of an alternating multilinear form: α(…, <i>u</i>, …, <i>w</i>, …) = −α(…, <i>w</i>, …, <i>u</i>, …).',{proof:[
  'Fix all the other entries and write α(u, w) for the value with u and w in the two slots.',
  ['α is alternating, so α(u + w, u + w) = 0.',{n:0},'What is α(u + w, u + w)?'],
  'Expand by multilinearity: α(u, u) + α(u, w) + α(w, u) + α(w, w) = 0.',
  'The first and last terms repeat a vector, so they are 0. That leaves α(u, w) + α(w, u) = 0.']},
 'Put the sum in both slots and expand. Over ℝ or ℂ the converse holds too: a form that changes sign under swaps is alternating.']],
g:[
['permutations','Sign of a permutation',()=>{const n=R(4,5),p=perm(n),k=inv(p);
  return{q:`Find the sign of the permutation (${p.join(', ')}) of (${[...Array(n)].map((_,j)=>j+1).join(', ')}). Type 1 or −1.`,a:k%2?-1:1,
  ex:`Count the pairs that are out of order: there are ${k}. The sign is (−1)<sup>${k}</sup> = ${k%2?'−1':'1'}.`}}],
['alternating forms,permutations','Reordering an alternating form',()=>{const p=perm(R(3,4)),c=nz(-9,9),s=inv(p)%2?-1:1,args=n=>[...Array(n)].map((_,j)=>`<i>v</i><sub>${j+1}</sub>`).join(', ');
  return{q:`α is an alternating ${p.length}-linear form and α(${args(p.length)}) = ${fm(c)}. Find α(${p.map(j=>`<i>v</i><sub>${j}</sub>`).join(', ')}).`,a:s*c,
  ex:`Reordering the entries multiplies α by the sign of the permutation. (${p.join(', ')}) has ${inv(p)} pairs out of order, so the sign is ${s} and the value is ${fm(s*c)}.`}}]]},

{id:'9C',t:'Determinants',
q:[
['determinant,invertibility','For which <i>t</i> is the matrix [[1, 2], [3, <i>t</i>]] not invertible?',{n:6},'An operator is invertible exactly when its determinant is nonzero. det = t − 6, so t = 6. Then the columns are parallel, and the parallelogram they span is flat.','li5-1y3rvff'],
['determinant,characteristic polynomial','Find the characteristic polynomial det(<i>zI</i> − <i>A</i>) of <i>A</i> = [[1, 2], [3, 4]], as a polynomial in <i>z</i>.',{e:'z^2-5z-2',v:'z',show:'<i>z</i><sup>2</sup> − 5<i>z</i> − 2'},'(z − 1)(z − 4) − 6 = z² − 5z − 2. The coefficient of z is minus the trace and the constant is the determinant.'],
['determinant,alternating forms,proof','Prove that det(<i>ST</i>) = (det <i>S</i>)(det <i>T</i>) for <i>S</i>, <i>T</i> ∈ ℒ(<i>V</i>), with <i>n</i> = dim <i>V</i>, using alternating forms.',{proof:[
  'Let α be a nonzero alternating n-linear form on V. For any operator A, the form α<sub>A</sub>(v<sub>1</sub>, …, v<sub>n</sub>) = α(Av<sub>1</sub>, …, Av<sub>n</sub>) is alternating and n-linear.',
  'The space of such forms is one-dimensional, and det A is defined by α<sub>A</sub> = (det A)α.',
  'α(STv<sub>1</sub>, …, STv<sub>n</sub>) = α<sub>S</sub>(Tv<sub>1</sub>, …, Tv<sub>n</sub>) = (det S)α(Tv<sub>1</sub>, …, Tv<sub>n</sub>).',
  'That equals (det S)(det T)α(v<sub>1</sub>, …, v<sub>n</sub>).',
  ['So α<sub>ST</sub> = (det S)(det T)α, that is det(ST) = (det S)(det T).',{n:-6},'If det S = 3 and det T = −2, what is det(ST)?']]},
 'Each operator scales the one alternating n-form, and doing ST scales it twice. No matrix entries are needed.']],
g:[
['determinant','2×2 determinant',()=>{let a=R(-5,6),b=R(-5,6),c=R(-5,6),d=R(-5,6);return{q:`Find the determinant of [[${a}, ${b}], [${c}, ${d}]].`,a:a*d-b*c,ex:`ad − bc = (${a})(${d}) − (${b})(${c}) = ${a*d-b*c}.`}}],
['trace,determinant,eigenvalues','Product of eigenvalues',()=>{let p=R(2,7),q=R(1,6);return{q:`A 2×2 matrix has trace ${p+q} and one eigenvalue ${p}. What is its determinant?`,a:p*q,ex:`The other eigenvalue is ${p+q} − ${p} = ${q}. The product is ${p*q}.`}}],
['determinant','3×3 determinant',()=>{const A=[0,1,2].map(()=>[0,1,2].map(()=>R(-3,3)));
  return{q:`Find the determinant of ${MX(A)}.`,a:det3(A),ex:`Expand along the first row: ${fm(A[0][0])}·(${fm(A[1][1]*A[2][2]-A[1][2]*A[2][1])}) − (${fm(A[0][1])})·(${fm(A[1][0]*A[2][2]-A[1][2]*A[2][0])}) + (${fm(A[0][2])})·(${fm(A[1][0]*A[2][1]-A[1][1]*A[2][0])}) = ${fm(det3(A))}.`}}],
['determinant,invertibility','Determinant of a product',()=>{const a=nz(-4,4),b=nz(-4,4),k=R(0,2),E=['<i>A</i><sup>2</sup><i>B</i><sup>−1</sup>','<i>A</i><sup>−1</sup><i>B</i><sup>3</sup>','<i>A</i>*<i>B</i><i>A</i><sup>−1</sup>'][k],v=[[a*a,b],[b**3,a],[b,1]][k];
  return{q:`<i>A</i> and <i>B</i> are invertible operators on ℝ<sup>3</sup> with det <i>A</i> = ${fm(a)} and det <i>B</i> = ${fm(b)}. Find det(${E}).`,a:{n:v[0]/v[1],show:F(v[0],v[1])},
  ex:`det is multiplicative, det(A⁻¹) = 1/det A, and det(A*) = det A on a real space. So the answer is ${['(det A)²/det B','(det B)³/det A','det B'][k]} = ${F(v[0],v[1])}.`}}]]},

{id:'9D',t:'Tensor products',
q:[
['tensor products','In <i>V</i> ⊗ <i>W</i>, simplify <i>v</i> ⊗ <i>w</i> + <i>v</i> ⊗ (3<i>w</i>) = <i>c</i>(<i>v</i> ⊗ <i>w</i>). Find <i>c</i>.',{n:4},'⊗ is bilinear: v ⊗ (3w) = 3(v ⊗ w), and the sum is 4(v ⊗ w).'],
['tensor products,norms','<i>V</i> and <i>W</i> are inner product spaces, ‖<i>v</i>‖ = 3 and ‖<i>w</i>‖ = 5. What is ‖<i>v</i> ⊗ <i>w</i>‖ in <i>V</i> ⊗ <i>W</i>?',{n:15},'⟨v ⊗ w, v ⊗ w⟩ = ⟨v, v⟩⟨w, w⟩ = 9·25 = 225, so the norm is 15.'],
['tensor products,proof','Prove that <i>v</i> ⊗ 0 = 0 in <i>V</i> ⊗ <i>W</i> for every <i>v</i> ∈ <i>V</i>.',{proof:[
  'In W, 0 = 0 + 0.',
  'By linearity of ⊗ in the second slot, v ⊗ 0 = v ⊗ (0 + 0) = v ⊗ 0 + v ⊗ 0.',
  ['Add −(v ⊗ 0) to both sides. The left side becomes 0.',{n:0},'Bilinearity also gives v ⊗ (0·w) = c(v ⊗ w). What is c?'],
  'The right side becomes v ⊗ 0, so v ⊗ 0 = 0.']},
 'The same argument shows that any bilinear map sends (v, 0) to 0. A pure tensor is 0 exactly when one of its factors is.']],
g:[
['tensor products','Dimension of a tensor product',()=>{const m=R(2,6),n=R(2,6);
  return{q:`dim <i>V</i> = ${m} and dim <i>W</i> = ${n}. What is dim(<i>V</i> ⊗ <i>W</i>)?`,a:m*n,ex:`If e<sub>j</sub> and f<sub>k</sub> are bases, the e<sub>j</sub> ⊗ f<sub>k</sub> form a basis of V ⊗ W, and there are ${m}·${n} = ${m*n} of them.`}}],
['tensor products','Coordinates of a pure tensor',()=>{const u=[nz(-3,3),R(-3,3)],w=[R(-3,3),nz(-3,3),R(-3,3)],c=u.flatMap(a=>w.map(b=>a*b));
  return{q:`In 𝐅<sup>2</sup> ⊗ 𝐅<sup>3</sup>, write ${V(u)} ⊗ ${V(w)} in the basis <i>e</i><sub>1</sub> ⊗ <i>f</i><sub>1</sub>, <i>e</i><sub>1</sub> ⊗ <i>f</i><sub>2</sub>, <i>e</i><sub>1</sub> ⊗ <i>f</i><sub>3</sub>, <i>e</i><sub>2</sub> ⊗ <i>f</i><sub>1</sub>, <i>e</i><sub>2</sub> ⊗ <i>f</i><sub>2</sub>, <i>e</i><sub>2</sub> ⊗ <i>f</i><sub>3</sub>, from the standard bases. Give the six coordinates in that order, separated by commas.`,a:{l:c},
  ex:`Expand by bilinearity: the coefficient of e<sub>j</sub> ⊗ f<sub>k</sub> is u<sub>j</sub>w<sub>k</sub>. That gives ${c.map(fm).join(', ')}.`}}],
['tensor products,inner product','Inner product of pure tensors',()=>{const u=[R(-3,3),nz(-3,3)],x=[nz(-3,3),R(-3,3)],v=[R(-2,2),nz(-2,2),R(-2,2)],y=[nz(-2,2),R(-2,2),R(-2,2)];
  return{q:`With the dot products on ℝ<sup>2</sup> and ℝ<sup>3</sup>, find ⟨${V(u)} ⊗ ${V(v)}, ${V(x)} ⊗ ${V(y)}⟩ in ℝ<sup>2</sup> ⊗ ℝ<sup>3</sup>.`,a:dot(u,x)*dot(v,y),
  ex:`The inner product on V ⊗ W satisfies ⟨u ⊗ v, x ⊗ y⟩ = ⟨u, x⟩⟨v, y⟩ = (${fm(dot(u,x))})(${fm(dot(v,y))}) = ${fm(dot(u,x)*dot(v,y))}.`}}]]}
);

// The final exam. None of these are in the section quizzes: the same ideas, with other statements to prove and new shapes.
const FIN={q:[
['null spaces of powers,proof','Prove that null <i>T<sup>k</sup></i> ⊆ null <i>T</i><sup><i>k</i>+1</sup> for every <i>T</i> ∈ ℒ(<i>V</i>) and every <i>k</i> ≥ 0.',{proof:[
  'Let v ∈ null T<sup>k</sup>, so T<sup>k</sup>v = 0.',
  'Then T<sup>k+1</sup>v = T(T<sup>k</sup>v).',
  ['T(T<sup>k</sup>v) = T(0) = 0.',{n:0},'What is T(0)?'],
  'So v ∈ null T<sup>k+1</sup>.']},
 'The null spaces of powers form an increasing chain. In finite dimensions it stops growing by the power dim V.'],
['trace,nilpotent operators,proof','Prove that every nilpotent operator <i>N</i> on a complex vector space <i>V</i> has trace 0.',{proof:[
  'Over ℂ the trace of N is the sum of its eigenvalues, counted with multiplicity.',
  ['0 is the only eigenvalue of a nilpotent operator.',{n:0},'Which eigenvalue does a nilpotent operator have?'],
  'Its multiplicity is dim V, so every term in the sum is 0.',
  'So trace N = 0 + … + 0 = 0.']},
 'Equivalently, N has an upper-triangular matrix with 0 on the diagonal, and the trace is the sum of the diagonal entries.'],
['determinant,invertibility,proof','Prove that det(<i>T</i><sup>−1</sup>) = 1/det <i>T</i> for every invertible <i>T</i> ∈ ℒ(<i>V</i>).',{proof:[
  'T T<sup>−1</sup> = I.',
  ['det I = 1, since I leaves every alternating form unchanged.',{n:1},'What is det I?'],
  'By multiplicativity, (det T)(det T<sup>−1</sup>) = det(TT<sup>−1</sup>) = 1.',
  'So det T ≠ 0, and det(T<sup>−1</sup>) = 1/det T.']},
 'Take determinants of T T⁻¹ = I.'],
['alternating forms,multilinear forms,proof','Prove that an alternating <i>m</i>-linear form α is 0 on every linearly dependent list <i>v</i><sub>1</sub>, …, <i>v<sub>m</sub></i>.',{proof:[
  'If the list is dependent, some v<sub>j</sub> is a combination of the others: v<sub>j</sub> = Σ<sub>k≠j</sub> a<sub>k</sub>v<sub>k</sub>.',
  'Substitute it in slot j and expand by linearity in that slot: α(v<sub>1</sub>, …, v<sub>m</sub>) = Σ<sub>k≠j</sub> a<sub>k</sub>α(v<sub>1</sub>, …, v<sub>k</sub>, …, v<sub>m</sub>), with v<sub>k</sub> in slot j.',
  ['Each term has v<sub>k</sub> in two slots, so each term is 0.',{n:0},'What is the value of an alternating form when two entries are equal?'],
  'So α(v<sub>1</sub>, …, v<sub>m</sub>) = 0.']},
 'This is why an alternating m-form with m > dim V is 0, and why det T = 0 when T is not invertible.'],
['quadratic forms,symmetric bilinear forms,proof','Let β be a symmetric bilinear form on a real vector space and <i>q</i>(<i>v</i>) = β(<i>v</i>, <i>v</i>). Prove that β(<i>u</i>, <i>v</i>) = (<i>q</i>(<i>u</i> + <i>v</i>) − <i>q</i>(<i>u</i>) − <i>q</i>(<i>v</i>))/2.',{proof:[
  'q(u + v) = β(u + v, u + v) = β(u, u) + β(u, v) + β(v, u) + β(v, v), by bilinearity.',
  ['β is symmetric, so this is q(u) + 2β(u, v) + q(v).',{n:7},'If q(u) = 2, q(v) = 3 and β(u, v) = 1, what is q(u + v)?'],
  'Subtract q(u) + q(v) from both sides: q(u + v) − q(u) − q(v) = 2β(u, v).',
  'Divide by 2.']},
 'A symmetric form is determined by its quadratic form. This is polarization, as for inner products.'],
['null spaces of powers,nilpotent operators','<i>N</i> = [[0, 1, 1], [0, 0, 1], [0, 0, 0]]. Give dim null <i>N</i>, dim null <i>N</i><sup>2</sup> and dim null <i>N</i><sup>3</sup>, in that order, separated by commas.',{l:[1,2,3]},'N has rank 2, so null N has dimension 1. N² = [[0, 0, 1], [0, 0, 0], [0, 0, 0]] has rank 1, so dimension 2. N³ = 0. So N is one Jordan block of size 3.'],
['generalized eigenspaces,null spaces of powers','<i>T</i> = [[5, 1, 0], [0, 5, 1], [0, 0, 5]]. Find dim null (<i>T</i> − 5<i>I</i>)<sup>2</sup>.',{n:2},'T − 5I is the 3×3 shift, which loses one dimension of rank with each power: (T − 5I)² has rank 1, so its null space has dimension 2. G(5, T) = null (T − 5I)³ is all of 𝐅³.'],
['jordan form,minimal polynomial,characteristic polynomial','<i>T</i> ∈ ℒ(ℂ<sup>6</sup>) has characteristic polynomial (<i>z</i> − 1)<sup>4</sup>(<i>z</i> + 2)<sup>2</sup>, minimal polynomial (<i>z</i> − 1)<sup>2</sup>(<i>z</i> + 2), and dim <i>E</i>(1, <i>T</i>) = 3. How many Jordan blocks does <i>T</i> have in all?',{n:5},'For 1 there are dim E(1, T) = 3 blocks. For −2 the largest block has size 1, the exponent in the minimal polynomial, and the sizes add up to its multiplicity 2: two blocks. So 5.'],
['square roots,nilpotent operators','Find <i>b</i> so that [[2, <i>b</i>], [0, 2]] is a square root of [[4, 1], [0, 4]].',{n:.25,show:'1/4'},'With N = [[0, 1], [0, 0]], (2I + bN)² = 4I + 4bN + b²N² = 4I + 4bN, since N² = 0. So 4b = 1.'],
['trace,projection','<i>A</i> is a 3×3 matrix with <i>A</i><sup>2</sup> = <i>A</i> and trace <i>A</i> = 2. What is the rank of <i>A</i>?',{n:2},'A projection is diagonalizable with eigenvalues 0 and 1 only, so its trace counts the 1s, which is dim range A.'],
['symmetric bilinear forms,alternating forms','dim <i>V</i> = 5. What is the dimension of the space of alternating bilinear forms on <i>V</i>?',{n:10},'An alternating bilinear form has a skew-symmetric matrix (zero diagonal, and each entry below the diagonal is minus its mirror image), fixed by the entries above the diagonal: 5·4/2 = 10. With the 15 symmetric ones that makes all 25 bilinear forms.'],
['alternating forms,multilinear forms','<i>V</i> is 5-dimensional and α is an alternating 6-linear form on <i>V</i>. What is α(<i>v</i><sub>1</sub>, …, <i>v</i><sub>6</sub>), for any <i>v</i><sub>1</sub>, …, <i>v</i><sub>6</sub> in <i>V</i>?',{n:0},'Any 6 vectors in a 5-dimensional space are linearly dependent, and an alternating form is 0 on every dependent list. So the only such α is 0.'],
['determinant','<i>T</i> ∈ ℒ(ℝ<sup>3</sup>) has the upper-triangular matrix [[2, 7, 1], [0, −3, 4], [0, 0, 5]]. What is det <i>T</i>?',{n:-30},'The determinant of an upper-triangular matrix is the product of its diagonal entries: 2·(−3)·5 = −30.'],
['tensor products','What is dim(ℂ<sup>2</sup> ⊗ ℂ<sup>3</sup> ⊗ ℂ<sup>4</sup>)?',{n:24},'The pure tensors of basis vectors e<sub>i</sub> ⊗ f<sub>j</sub> ⊗ g<sub>k</sub> form a basis: 2·3·4 = 24.']],
g:[
['generalized eigenspaces,multiplicity','Generalized eigenspace from a triangular matrix',()=>{let d=[R(-2,2),R(-2,2),R(-2,2),R(-2,2)];const l=d[R(0,3)],A=d.map((x,j)=>d.map((y,k)=>k===j?x:k>j?R(-3,3):0));
  return{q:`Find dim <i>G</i>(${fm(l)}, <i>T</i>) for the operator on ℂ<sup>4</sup> with matrix ${MX(A)}.`,a:d.filter(x=>x===l).length,
  ex:`For an upper-triangular matrix, the multiplicity of λ (that is, dim G(λ, T)) is the number of times λ appears on the diagonal. ${fm(l)} appears ${d.filter(x=>x===l).length} time${d.filter(x=>x===l).length>1?'s':''}.`}}],
['cayley-hamilton,invertibility','Inverse from the characteristic polynomial',()=>{const a=nz(-4,4);let b=nz(-4,4);const s=a+b,p=a*b;
  return{q:`<i>T</i> ∈ ℒ(ℂ²) has characteristic polynomial ${MATH.poly([1,-s,p],'<i>z</i>').s}. Write <i>T</i><sup>−1</sup> = <i>aT</i> + <i>bI</i>. Give <i>a</i> and <i>b</i>, separated by commas.`,a:{l:[-1/p,s/p],show:`${F(-1,p)}, ${F(s,p)}`},
  ex:`Cayley–Hamilton: T² ${s?`${s>0?'−':'+'} ${Math.abs(s)===1?'':Math.abs(s)}T `:''}${p>0?'+':'−'} ${Math.abs(p)}I = 0, so T(T${s?` ${s>0?'−':'+'} ${Math.abs(s)}I`:''}) = ${fm(-p)}I. Divide by ${fm(-p)}: T⁻¹ = (${F(-1,p)})T + (${F(s,p)})I.`}}],
['jordan form,null spaces of powers','Jordan blocks from ranks',()=>{const n=R(3,6),p=part(n),M=p[0],r=[...Array(M)].map((_,k)=>n-p.reduce((s,x)=>s+Math.min(x,k+1),0));
  return{q:`<i>T</i> ∈ ℒ(ℂ<sup>${n}</sup>) has 3 as its only eigenvalue. The ranks of (<i>T</i> − 3<i>I</i>)<sup><i>k</i></sup> for <i>k</i> = 1, …, ${M} are ${r.join(', ')}. List the sizes of its Jordan blocks in decreasing order, separated by commas.`,a:{l:p},
  ex:`dim null (T − 3I)<sup>k</sup> = ${n} − rank, which is ${r.map(x=>n-x).join(', ')}. The jumps, ${r.map((x,k)=>(k?r[k-1]:n)-x).join(', ')}, count the blocks of size at least 1, 2, …. So the sizes are ${p.join(', ')}.`}}],
['trace,determinant,characteristic polynomial','Trace or determinant from a characteristic polynomial',()=>{const e=[R(-3,3),R(-3,3),R(-3,3)],c1=-(e[0]+e[1]+e[2]),c2=e[0]*e[1]+e[0]*e[2]+e[1]*e[2],c3=-e[0]*e[1]*e[2],t=R(0,1);
  return{q:`<i>T</i> ∈ ℒ(ℂ<sup>3</sup>) has characteristic polynomial ${MATH.poly([1,c1,c2,c3],'<i>z</i>').s}. Find ${t?'trace <i>T</i>':'det <i>T</i>'}.`,a:t?-c1:-c3,
  ex:`If the eigenvalues with multiplicity are λ₁, λ₂, λ₃, the polynomial is (z − λ₁)(z − λ₂)(z − λ₃) = z³ − (trace T)z² + … − det T. So ${t?`trace T = ${fm(-c1)}`:`det T = ${fm(-c3)}`}.`}}],
['quadratic forms,symmetric bilinear forms','Bilinear form from its quadratic form',()=>{const a=R(-4,4),b=nz(-6,6),c=R(-4,4),t=(k,s)=>k?`${k<0?' − ':' + '}${Math.abs(k)===1?'':Math.abs(k)}${s}`:'',Q=(t(a,'<i>x</i><sup>2</sup>')+t(b,'<i>xy</i>')+t(c,'<i>y</i><sup>2</sup>')).replace(/^ \+ /,'').replace(/^ − /,'−');
  return{q:`<i>q</i>(<i>x</i>, <i>y</i>) = ${Q} is the quadratic form of a symmetric bilinear form β on ℝ². Find β((1, 0), (0, 1)).`,a:{n:b/2,show:F(b,2)},
  ex:`Polarize: β(u, v) = (q(u + v) − q(u) − q(v))/2 = (q(1, 1) − q(1, 0) − q(0, 1))/2 = (${fm(a+b+c)} − ${fm(a)} − ${fm(c)})/2 = ${F(b,2)}, half the xy coefficient.`.replace(/− −/g,'+ ')}}],
['determinant,permutations','Determinant of a permutation matrix',()=>{const p=perm(R(3,4)),n=p.length,A=[...Array(n)].map((_,j)=>[...Array(n)].map((_,k)=>p[k]===j+1?1:0)),s=inv(p)%2?-1:1;
  return{q:`The matrix ${MX(A)} permutes the standard basis vectors. What is its determinant?`,a:s,ex:`It sends e<sub>k</sub> to e<sub>σ(k)</sub> with σ = (${p.join(', ')}). Reordering the basis multiplies an alternating form by the sign of σ, which is (−1)<sup>${inv(p)}</sup> = ${s}, so det = ${s}.`}}],
['determinant,eigenvalues','Determinant of a scalar multiple',()=>{const n=R(2,4),c=nz(-3,3),d=nz(-5,5);
  return{q:`<i>A</i> is an <i>n</i>×<i>n</i> matrix with <i>n</i> = ${n} and det <i>A</i> = ${fm(d)}. Find det(${fm(c)}<i>A</i>).`,a:c**n*d,
  ex:`Multiplying A by ${fm(c)} multiplies each of its ${n} columns by ${fm(c)}, and det is linear in each column: (${fm(c)})<sup>${n}</sup>·(${fm(d)}) = ${fm(c**n*d)}.`}}],
['determinant','Area of a parallelogram',()=>{let u,v,d=0;while(!d){u=[R(-5,5),R(-5,5)];v=[R(-5,5),R(-5,5)];d=u[0]*v[1]-u[1]*v[0]}
  return{q:`Find the area of the parallelogram in ℝ² with sides ${V(u)} and ${V(v)}.`,a:Math.abs(d),ex:`The area is |det| of the matrix with these columns: |(${fm(u[0])})(${fm(v[1])}) − (${fm(v[0])})(${fm(u[1])})| = ${Math.abs(d)}.`}}],
['tensor products','Coefficient in a sum of pure tensors',()=>{const u=[R(-3,3),R(-3,3)],w=[R(-3,3),R(-3,3),R(-3,3)],x=[R(-3,3),R(-3,3)],y=[R(-3,3),R(-3,3),R(-3,3)],j=R(1,2),k=R(1,3);
  return{q:`In 𝐅<sup>2</sup> ⊗ 𝐅<sup>3</sup> with the standard bases, find the coefficient of <i>e</i><sub>${j}</sub> ⊗ <i>f</i><sub>${k}</sub> in ${V(u)} ⊗ ${V(w)} + ${V(x)} ⊗ ${V(y)}.`,a:u[j-1]*w[k-1]+x[j-1]*y[k-1],
  ex:`The coefficient of e<sub>j</sub> ⊗ f<sub>k</sub> in u ⊗ w is u<sub>j</sub>w<sub>k</sub>. Adding the two: (${fm(u[j-1])})(${fm(w[k-1])}) + (${fm(x[j-1])})(${fm(y[k-1])}) = ${fm(u[j-1]*w[k-1]+x[j-1]*y[k-1])}.`}}]]};

course('li5',{chs:{8:'Operators on complex vector spaces',9:'Multilinear algebra and determinants'},fresh:1,secs:SECS,fin:FIN});}
