// Inner products and spectra, by the sections of Axler, Linear Algebra Done Right, 4th edition, chapters 6 and 7.
// Each section has a quiz of 5 to 10 typed problems or proofs; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const fm=x=>String(x).replace(/-/g,'−'),MX=A=>'['+A.map(r=>'['+r.map(fm).join(', ')+']').join(', ')+']';
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const F=(p,q)=>MATH.frac(p,q),PY=[[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
// √n shown exactly: k√m, or an integer
const SQ=n=>{let k=1,m=n;for(let d=2;d*d<=m;d++)while(m%(d*d)===0){m/=d*d;k*=d}return m===1?String(k):(k===1?'':k)+'√'+m};
const dot=(u,v)=>u.reduce((s,x,j)=>s+x*v[j],0),V=v=>'('+v.map(fm).join(', ')+')';
SECS.push(
{id:'6A',t:'Inner products and norms',
q:[
['cauchy-schwarz,inner product','‖<i>u</i>‖ = 3 and ‖<i>v</i>‖ = 5. What is the largest possible value of |⟨<i>u</i>, <i>v</i>⟩|?',{n:15},'Cauchy–Schwarz: |⟨u, v⟩| ≤ ‖u‖ ‖v‖ = 15, with equality exactly when one vector is a scalar multiple of the other, for instance v = (5/3)u.','li4-l6hs43'],
['orthogonality,norms,proof','Prove the Pythagorean theorem: if ⟨<i>u</i>, <i>v</i>⟩ = 0, then ‖<i>u</i> + <i>v</i>‖<sup>2</sup> = ‖<i>u</i>‖<sup>2</sup> + ‖<i>v</i>‖<sup>2</sup>.',{proof:[
  'By definition of the norm, ‖u + v‖<sup>2</sup> = ⟨u + v, u + v⟩.',
  'Expand using additivity in each slot: ⟨u, u⟩ + ⟨u, v⟩ + ⟨v, u⟩ + ⟨v, v⟩.',
  ['⟨v, u⟩ is the complex conjugate of ⟨u, v⟩ = 0, so both middle terms are 0.',{n:0},'What is ⟨v, u⟩ when ⟨u, v⟩ = 0?'],
  'So ‖u + v‖<sup>2</sup> = ⟨u, u⟩ + ⟨v, v⟩ = ‖u‖<sup>2</sup> + ‖v‖<sup>2</sup>.']},
 'Write the norm squared as an inner product and expand. Orthogonality removes the cross terms, and conjugate symmetry handles the one in the other order.']],
g:[
['inner product,orthogonality','Make it orthogonal',()=>{let a=R(1,5),b=R(1,5),k=R(1,4);return{q:`For which t is (${a}, ${b}) orthogonal to (${b*k}, t)?`,a:-a*k,ex:`${a}·${b*k} + ${b}t = 0 gives t = −${a*k}.`}}],
['norms','Norm of a vector in ℝ³',()=>{const v=[R(-5,5),R(-5,5),nz(-5,5)],s=dot(v,v);
  return{q:`Find the norm of ${V(v)} in ℝ³ with the dot product. Exact forms such as sqrt(14) are fine.`,a:{n:Math.sqrt(s),show:SQ(s)},ex:`‖v‖ = √⟨v, v⟩ = √(${v.map(x=>x*x).join(' + ')}) = √${s}${SQ(s)!=='√'+s?' = '+SQ(s):''}.`}}],
['inner product','Integral inner product of polynomials',()=>{const a=R(-3,3),b=nz(-3,3),c=R(-3,3),d=nz(-3,3),N=6*a*c+3*(a*d+b*c)+2*b*d,p=MATH.poly([b,a]).s,q=MATH.poly([d,c]).s;
  return{q:`On 𝒫<sub>1</sub>(ℝ) let ⟨<i>p</i>, <i>q</i>⟩ = ∫<sub>0</sub><sup>1</sup> <i>p</i>(<i>x</i>)<i>q</i>(<i>x</i>) d<i>x</i>. Find ⟨${p}, ${q}⟩.`,a:{n:N/6,show:F(N,6)},
  ex:`The product is ${MATH.poly([b*d,a*d+b*c,a*c]).s}. Integrate from 0 to 1: (${fm(b*d)})/3 + (${fm(a*d+b*c)})/2 + (${fm(a*c)}) = ${F(N,6)}.`}}],
['norms,inner product','Parallelogram equality',()=>{const a=R(2,6),b=R(2,6),c=R(Math.abs(a-b)+1,a+b-1),s=2*a*a+2*b*b-c*c;
  return{q:`In a real inner product space, ‖<i>u</i>‖ = ${a}, ‖<i>v</i>‖ = ${b} and ‖<i>u</i> + <i>v</i>‖ = ${c}. Find ‖<i>u</i> − <i>v</i>‖. Exact forms such as sqrt(7) are fine.`,a:{n:Math.sqrt(s),show:SQ(s)},
  ex:`‖u + v‖² + ‖u − v‖² = 2(‖u‖² + ‖v‖²), so ‖u − v‖² = 2(${a*a} + ${b*b}) − ${c*c} = ${s}.`}}],
['orthogonality,inner product','Orthogonal decomposition',()=>{const u=[R(-4,4),R(-4,4)],v=[nz(-3,3),nz(-3,3)];let t=dot(u,v);if(!t)u[0]+=1,t=dot(u,v);const n=dot(v,v);
  return{q:`Write <i>u</i> = ${V(u)} as <i>cv</i> + <i>w</i> with <i>v</i> = ${V(v)} and ⟨<i>w</i>, <i>v</i>⟩ = 0, using the dot product. Find <i>c</i>.`,a:{n:t/n,show:F(t,n)},
  ex:`Take the inner product with v: ⟨u, v⟩ = c‖v‖² + 0, so c = ${fm(t)}/${n}${F(t,n)===fm(t)+'/'+n?'':' = '+F(t,n)}.`}}]]},

{id:'6B',t:'Orthonormal bases',
q:[
['gram-schmidt,orthonormal bases','Apply Gram–Schmidt to <i>v</i><sub>1</sub> = (1, 1, 0), <i>v</i><sub>2</sub> = (1, 0, 1) in ℝ³. The first step gives <i>e</i><sub>1</sub> = (1, 1, 0)/√2. Find <i>f</i><sub>2</sub> = <i>v</i><sub>2</sub> − ⟨<i>v</i><sub>2</sub>, <i>e</i><sub>1</sub>⟩<i>e</i><sub>1</sub>, before it is normalised. Give its coordinates separated by commas.',{l:[.5,-.5,1],show:'1/2, −1/2, 1'},'⟨v₂, e₁⟩ = 1/√2, so ⟨v₂, e₁⟩e₁ = (1/2)(1, 1, 0). Subtract: (1, 0, 1) − (1/2, 1/2, 0) = (1/2, −1/2, 1). Check: it is orthogonal to (1, 1, 0).'],
['riesz representation,inner product','On 𝒫<sub>1</sub>(ℝ) with ⟨<i>p</i>, <i>q</i>⟩ = ∫<sub>0</sub><sup>1</sup> <i>pq</i>, find the polynomial <i>u</i> with φ(<i>p</i>) = ⟨<i>p</i>, <i>u</i>⟩ for every <i>p</i>, where φ(<i>p</i>) = <i>p</i>(1). Give <i>u</i>(<i>x</i>).',{e:'6x-2',show:'6<i>x</i> − 2'},'Write u = a + bx and test p = 1 and p = x: ∫(a + bx) = a + b/2 = 1 and ∫x(a + bx) = a/2 + b/3 = 1. So b = 6 and a = −2. Check: ∫(c + dx)(6x − 2) dx = c + d = p(1).'],
['orthonormal bases,linear independence,proof','Prove that every orthonormal list <i>e</i><sub>1</sub>, …, <i>e<sub>m</sub></i> is linearly independent.',{proof:[
  'Suppose a<sub>1</sub>e<sub>1</sub> + … + a<sub>m</sub>e<sub>m</sub> = 0.',
  ['The e<sub>k</sub> are pairwise orthogonal unit vectors, so by Pythagoras ‖a<sub>1</sub>e<sub>1</sub> + … + a<sub>m</sub>e<sub>m</sub>‖<sup>2</sup> = |a<sub>1</sub>|<sup>2</sup> + … + |a<sub>m</sub>|<sup>2</sup>.',{n:25},'For instance, with a₁ = 3, a₂ = 4 and the rest 0, what is ‖a₁e₁ + a₂e₂‖²?'],
  ['The left side is ‖0‖<sup>2</sup> = 0.',{n:0},'What is the norm of the zero vector?'],
  'A sum of nonnegative numbers |a<sub>k</sub>|<sup>2</sup> is 0 only if each is 0, so every a<sub>k</sub> = 0.']},
 'The norm of a combination of orthonormal vectors is the root of the sum of the squared coefficients, so the only combination giving 0 is the trivial one.']],
g:[
['orthonormal bases,inner product','Coordinate in an orthonormal basis',()=>{const[p,q,r]=PY[R(0,2)],a=R(-6,6),b=nz(-6,6),j=R(0,1),N=j?-q*a+p*b:p*a+q*b;
  return{q:`<i>e</i><sub>1</sub> = (${p}/${r}, ${q}/${r}) and <i>e</i><sub>2</sub> = (−${q}/${r}, ${p}/${r}) form an orthonormal basis of ℝ². Write ${V([a,b])} = <i>c</i><sub>1</sub><i>e</i><sub>1</sub> + <i>c</i><sub>2</sub><i>e</i><sub>2</sub>. Find <i>c</i><sub>${j+1}</sub>.`,a:{n:N/r,show:F(N,r)},
  ex:`In an orthonormal basis the coefficients are inner products: c<sub>${j+1}</sub> = ⟨v, e<sub>${j+1}</sub>⟩ = (${j?`−${q}·(${fm(a)}) + ${p}·(${fm(b)})`:`${p}·(${fm(a)}) + ${q}·(${fm(b)})`})/${r} = ${F(N,r)}.`}}],
['orthonormal bases,inner product','Inner product from orthonormal coordinates',()=>{const a=[R(-4,4),R(-4,4),nz(-4,4)],b=[R(-4,4),nz(-4,4),R(-4,4)],t=(c,j)=>c?`${c===1?'':c===-1?'−':fm(c)}<i>e</i><sub>${j+1}</sub>`:'',S=x=>x.map(t).filter(Boolean).join(' + ');
  return{q:`<i>e</i><sub>1</sub>, <i>e</i><sub>2</sub>, <i>e</i><sub>3</sub> is an orthonormal basis of a real inner product space. Find ⟨<i>u</i>, <i>v</i>⟩ for <i>u</i> = ${S(a)} and <i>v</i> = ${S(b)}.`.replace(/\+ −/g,'− '),a:dot(a,b),
  ex:`Expand: ⟨e<sub>j</sub>, e<sub>k</sub>⟩ is 1 when j = k and 0 otherwise, so ⟨u, v⟩ = ${a.map((x,j)=>`(${fm(x)})(${fm(b[j])})`).join(' + ')} = ${fm(dot(a,b))}.`}}],
['gram-schmidt,projection','Gram–Schmidt in the plane',()=>{const v1=[nz(-3,3),R(-3,3)];let v2=[R(-4,4),R(-4,4)];while(v1[0]*v2[1]-v1[1]*v2[0]===0)v2=[R(-4,4),R(-4,4)];const t=dot(v1,v2),n=dot(v1,v1),f=[0,1].map(j=>(v2[j]*n-t*v1[j])/n);
  return{q:`Gram–Schmidt on <i>v</i><sub>1</sub> = ${V(v1)}, <i>v</i><sub>2</sub> = ${V(v2)} in ℝ² first subtracts from <i>v</i><sub>2</sub> its projection onto <i>v</i><sub>1</sub>: <i>f</i><sub>2</sub> = <i>v</i><sub>2</sub> − (⟨<i>v</i><sub>2</sub>, <i>v</i><sub>1</sub>⟩/‖<i>v</i><sub>1</sub>‖²)<i>v</i><sub>1</sub>. Find <i>f</i><sub>2</sub>. Give its coordinates separated by commas.`,
  a:{l:f,show:[0,1].map(j=>F(v2[j]*n-t*v1[j],n)).join(', ')},ex:`⟨v₂, v₁⟩ = ${fm(t)} and ‖v₁‖² = ${n}, so f₂ = ${V(v2)} − (${F(t,n)})${V(v1)} = (${[0,1].map(j=>F(v2[j]*n-t*v1[j],n)).join(', ')}), which is orthogonal to v₁.`}}]]},

{id:'6C',t:'Orthogonal complements and minimization problems',
q:[
['projection,minimization','<i>U</i> = span((1, 0, 1)) in ℝ³ with the dot product. Find the point of <i>U</i> closest to <i>v</i> = (2, 3, 4). Give its coordinates separated by commas.',{l:[3,0,3]},'The closest point is the orthogonal projection P<sub>U</sub>v = (⟨v, u⟩/‖u‖²)u = (6/2)(1, 0, 1) = (3, 0, 3). Any other point of U adds a perpendicular error, by Pythagoras.','li4-1lqdfml'],
['regression,orthogonal complements,projection','In least squares regression the fitted values are <i>P<sub>U</sub>y</i>, where <i>U</i> is the span of the regressor columns, and the residual is <i>r</i> = <i>y</i> − <i>P<sub>U</sub>y</i>. What is ⟨<i>r</i>, <i>x</i>⟩ for any regressor column <i>x</i>?',{n:0},'y − P<sub>U</sub>y is in U<sup>⊥</sup>, so it is orthogonal to every vector of U, in particular to each regressor.','li4-j1h1fr'],
['minimization,projection','Find the distance from <i>v</i> = (1, 0, 0) to <i>U</i> = span((1, 1, 1)) in ℝ³. Exact forms such as sqrt(6)/3 are fine.',{n:Math.sqrt(6)/3,show:'√6/3'},'P<sub>U</sub>v = (1/3)(1, 1, 1), so v − P<sub>U</sub>v = (2/3, −1/3, −1/3), whose norm is √(6/9) = √6/3.'],
['pseudoinverse,minimization','<i>T</i> : ℝ² → ℝ is <i>T</i>(<i>x</i>, <i>y</i>) = 3<i>x</i> + 4<i>y</i>. Find <i>T</i><sup>†</sup>(25), the solution of <i>Tv</i> = 25 of smallest norm. Give its coordinates separated by commas.',{l:[3,4]},'Every solution of Tv = 25 is the same plus something in null T, and the smallest is the one in (null T)<sup>⊥</sup> = span((3, 4)). t(3, 4) with 25t = 25 gives (3, 4).'],
['orthogonal complements,proof','Prove that <i>U</i> ∩ <i>U</i><sup>⊥</sup> = {0} for every subspace <i>U</i> of <i>V</i>.',{proof:[
  '0 is in both U and U<sup>⊥</sup>, so {0} ⊆ U ∩ U<sup>⊥</sup>.',
  'Now let u ∈ U ∩ U<sup>⊥</sup>. Since u ∈ U<sup>⊥</sup>, ⟨u, w⟩ = 0 for every w ∈ U.',
  ['Take w = u, which is allowed because u ∈ U: ⟨u, u⟩ = 0.',{n:0},'What is ⟨u, u⟩?'],
  'By definiteness of the inner product, u = 0.']},
 'A vector orthogonal to everything in U is orthogonal to itself if it lies in U, and only 0 is orthogonal to itself.']],
g:[
['orthogonal complements','Dimension of an orthogonal complement',()=>{const n=R(3,9),k=R(1,n-1);return{q:`<i>U</i> is a ${k}-dimensional subspace of a ${n}-dimensional inner product space <i>V</i>. What is dim <i>U</i><sup>⊥</sup>?`,a:n-k,ex:`V = U ⊕ U<sup>⊥</sup>, so dim U<sup>⊥</sup> = dim V − dim U = ${n} − ${k} = ${n-k}.`}}],
['projection,orthogonality','Projection onto a line in the plane',()=>{const u=[nz(-3,3),nz(-3,3)],v=[R(-5,5),R(-5,5)],t=dot(u,v),n=dot(u,u);
  return{q:`Find the orthogonal projection of ${V(v)} onto span(${V(u)}) in ℝ² with the dot product. Give its coordinates separated by commas.`,a:{l:u.map(x=>x*t/n),show:u.map(x=>F(x*t,n)).join(', ')},
  ex:`P<sub>U</sub>v = (⟨v, u⟩/‖u‖²)u = (${fm(t)}/${n})${V(u)} = (${u.map(x=>F(x*t,n)).join(', ')}).`}}],
['regression,minimization,projection','Least squares line through three points',()=>{let y=[R(-4,6),R(-4,6),R(-4,6)];while(y[2]===y[0])y=[R(-4,6),R(-4,6),R(-4,6)];const b=(y[2]-y[0])/2,a=(y[0]+y[1]+y[2])/3-b;
  return{q:`Find the least squares line <i>y</i> = <i>a</i> + <i>bx</i> through (0, ${fm(y[0])}), (1, ${fm(y[1])}) and (2, ${fm(y[2])}). Give <i>a</i> and <i>b</i>, in that order, separated by commas.`,a:{l:[a,b],show:`${F(2*y[0]+2*y[1]+2*y[2]-6*b,6)}, ${F(y[2]-y[0],2)}`},
  ex:`a + bx is the projection of (${y.map(fm).join(', ')}) onto span((1, 1, 1), (0, 1, 2)). The normal equations are 3a + 3b = ${fm(y[0]+y[1]+y[2])} and 3a + 5b = ${fm(y[1]+2*y[2])}, so b = ${F(y[2]-y[0],2)} and a = ${F(2*y[0]+2*y[1]+2*y[2]-6*b,6)}.`}}]]},

{id:'7A',t:'Self-adjoint and normal operators',
q:[
['self-adjoint operators,eigenvalues,proof','Prove that every eigenvalue of a self-adjoint operator <i>T</i> is real.',{proof:[
  'Let Tv = λv with v ≠ 0.',
  'Then λ‖v‖<sup>2</sup> = ⟨λv, v⟩ = ⟨Tv, v⟩.',
  'Since T = T*, ⟨Tv, v⟩ = ⟨v, Tv⟩ = ⟨v, λv⟩ = λ̄‖v‖<sup>2</sup>, as the inner product is conjugate-linear in the second slot.',
  ['So (λ − λ̄)‖v‖<sup>2</sup> = 0 with ‖v‖ ≠ 0, which forces λ − λ̄ = 0.',{n:0},'What is λ − λ̄?'],
  'λ equals its conjugate, so λ is real.']},
 'Move T across the inner product. On the left λ comes out as it is; on the right it comes out conjugated. This is why quantum observables are self-adjoint: measured values must be real.','li4-1otitfj'],
['normal operators,adjoints','For which real <i>t</i> is the matrix [[1, <i>t</i>], [−1, 1]] normal (with respect to the dot product on ℝ²)? Give all values, separated by commas.',{l:[1,-1],set:1},'With A = [[1, t], [−1, 1]], AAᵀ = [[1 + t², t − 1], [t − 1, 2]] and AᵀA = [[2, t − 1], [t − 1, 1 + t²]]. They agree exactly when 1 + t² = 2, so t = ±1. t = −1 is symmetric; t = 1 is a rotation scaled by √2.'],
['normal operators,norms','<i>T</i> is a normal operator and ‖<i>Tv</i>‖ = 5. What is ‖<i>T</i>*<i>v</i>‖?',{n:5},'‖Tv‖² = ⟨T*Tv, v⟩ = ⟨TT*v, v⟩ = ‖T*v‖², so normal operators satisfy ‖Tv‖ = ‖T*v‖ for every v.']],
g:[
['adjoints','Adjoint of a map between coordinate spaces',()=>{const A=[[R(-3,3),R(-3,3),R(-3,3)],[R(-3,3),R(-3,3),R(-3,3)]],s=nz(-3,3),t=nz(-3,3),row=r=>r.map((c,j)=>c?`${c<0?' − ':' + '}${Math.abs(c)===1?'':Math.abs(c)}<i>${'xyz'[j]}</i>`:'').join('').replace(/^ \+ /,'').replace(/^ − /,'−')||'0';
  return{q:`<i>T</i> : ℝ³ → ℝ² is <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) = (${row(A[0])}, ${row(A[1])}), with the dot products. Find <i>T</i>*(${fm(s)}, ${fm(t)}). Give its three coordinates separated by commas.`,a:{l:[0,1,2].map(j=>A[0][j]*s+A[1][j]*t)},
  ex:`With respect to the standard (orthonormal) bases the matrix of T* is the transpose of ${MX(A)}. So T*(${fm(s)}, ${fm(t)}) = (${[0,1,2].map(j=>fm(A[0][j]*s+A[1][j]*t)).join(', ')}).`}}],
['self-adjoint operators','Make a matrix self-adjoint',()=>{const c=R(-4,4),k=R(-6,6),a=R(-4,4),d=R(-4,4);
  return{q:`For which <i>t</i> is the matrix [[${fm(a)}, <i>t</i> ${c<0?'−':'+'} ${Math.abs(c)}], [${fm(k)}, ${fm(d)}]] self-adjoint, with respect to the dot product on ℝ²?`.replace(/ \+ 0\]/,']'),a:k-c,
  ex:`Self-adjoint means the matrix equals its transpose (here, a real matrix with an orthonormal basis), so t ${c<0?'−':'+'} ${Math.abs(c)} = ${fm(k)}, giving t = ${fm(k-c)}.`.replace(/t \+ 0/,'t')}}],
['self-adjoint operators,eigenvalues','Eigenvalues of a symmetric 2×2 matrix',()=>{const a=R(-4,4),b=nz(-4,4);
  return{q:`Find the eigenvalues of ${MX([[a,b],[b,a]])}, separated by commas.`,a:{l:[a+b,a-b],set:1},ex:`(1, 1) ↦ ${fm(a+b)}(1, 1) and (1, −1) ↦ ${fm(a-b)}(1, −1). The eigenvectors are orthogonal, as they must be for a self-adjoint operator.`}}]]},

{id:'7B',t:'Spectral theorem',
q:[
['spectral theorem,self-adjoint operators','<i>T</i> ∈ ℒ(ℝ<sup>3</sup>) is self-adjoint, its only eigenvalues are 1 and 4, and dim <i>E</i>(1, <i>T</i>) = 2. What is dim <i>E</i>(4, <i>T</i>)?',{n:1},'By the real spectral theorem ℝ³ has an orthonormal basis of eigenvectors, so the eigenspaces add up to all of ℝ³: dim E(4, T) = 3 − 2 = 1.'],
['spectral theorem,normal operators,orthogonality','Rotation [[0, −1], [1, 0]] is normal on ℂ², with eigenvectors (1, −<i>i</i>) for <i>i</i> and (1, <i>i</i>) for −<i>i</i>. Find ⟨(1, −<i>i</i>), (1, <i>i</i>)⟩ with the usual inner product on ℂ² (conjugate the second vector).',{n:0},'1·1̄ + (−i)·ī = 1 + (−i)(−i) = 1 + i² = 0. By the complex spectral theorem a normal operator has an orthonormal basis of eigenvectors, and here they are orthogonal.'],
['spectral theorem,self-adjoint operators,proof','Suppose 𝐅 = ℝ and <i>T</i> ∈ ℒ(<i>V</i>) has an orthonormal basis of eigenvectors. Prove that <i>T</i> is self-adjoint.',{proof:[
  'Let e<sub>1</sub>, …, e<sub>n</sub> be an orthonormal basis with Te<sub>k</sub> = λ<sub>k</sub>e<sub>k</sub>. The λ<sub>k</sub> are real since 𝐅 = ℝ.',
  ['ℳ(T) with respect to this basis is diagonal, with λ<sub>1</sub>, …, λ<sub>n</sub> on the diagonal and 0 elsewhere.',{n:0},'What is the entry of ℳ(T) in row 1, column 2?'],
  'With respect to an orthonormal basis, ℳ(T*) is the conjugate transpose of ℳ(T).',
  'A real diagonal matrix equals its conjugate transpose, so ℳ(T*) = ℳ(T).',
  'A map is determined by its matrix, so T* = T.']},
 'This is the easy half of the real spectral theorem. The hard half, that self-adjoint operators have such a basis, needs the existence of a real eigenvalue.']],
g:[
['spectral theorem,eigenvalues','Power through the spectral theorem',()=>{const a=R(-2,3),b=nz(-2,2),k=3,s=a+b,d=a-b,v=(s**k+d**k)/2;
  return{q:`<i>A</i> = ${MX([[a,b],[b,a]])} has orthonormal eigenvectors (1, 1)/√2 and (1, −1)/√2. Find the top-left entry of <i>A</i><sup>${k}</sup>.`,a:v,
  ex:`A = ${fm(s)}P₁ + ${fm(d)}P₂, where P₁ and P₂ project onto the two eigenvectors. Then A<sup>${k}</sup> = ${fm(s)}<sup>${k}</sup>P₁ + ${fm(d)}<sup>${k}</sup>P₂, and both projections have top-left entry 1/2: (${fm(s**k)} + ${fm(d**k)})/2 = ${fm(v)}.`.replace(/\+ −/g,'− ')}}],
['spectral theorem,orthogonality,eigenvectors','Second eigenvector of a self-adjoint operator',()=>{const p=nz(-3,3),q=nz(-4,4),l1=R(-3,3);let l2=R(-3,3);while(l2===l1)l2=R(-3,3);
  return{q:`<i>T</i> ∈ ℒ(ℝ²) is self-adjoint, (${fm(p)}, ${fm(q)}) is an eigenvector for ${fm(l1)}, and the other eigenvalue is ${fm(l2)}, with an eigenvector (<i>t</i>, 1). Find <i>t</i>.`,a:{n:-q/p,show:F(-q,p)},
  ex:`Eigenvectors of a self-adjoint operator for different eigenvalues are orthogonal: ${fm(p)}t + ${fm(q)} = 0, so t = ${F(-q,p)}.`.replace(/\+ −/g,'− ')}}],
['spectral theorem,self-adjoint operators','Matrix from its spectral decomposition',()=>{const l1=R(-4,4);let l2=l1+2*nz(-3,3);const a=(l1+l2)/2,b=(l1-l2)/2;
  return{q:`<i>T</i> ∈ ℒ(ℝ²) has eigenvalue ${fm(l1)} with eigenvector (1, 1) and eigenvalue ${fm(l2)} with eigenvector (1, −1). Find its matrix with respect to the standard basis. Give the four entries row by row, separated by commas.`,a:{l:[a,b,b,a]},
  ex:`T = ${fm(l1)}P₁ + ${fm(l2)}P₂ with P₁ = (1/2)[[1, 1], [1, 1]] and P₂ = (1/2)[[1, −1], [−1, 1]]. That is ${MX([[a,b],[b,a]])}.`.replace(/\+ −/g,'− ')}}]]},

{id:'7C',t:'Positive operators',
q:[
['positive operators,eigenvalues','For which real <i>t</i> is [[2, <i>t</i>], [<i>t</i>, 2]] a positive operator on ℝ²? Give an interval.',{iv:'[-2,2]'},'It is symmetric, so it is positive exactly when its eigenvalues are nonnegative. They are 2 + t (on (1, 1)) and 2 − t (on (1, −1)), so −2 ≤ t ≤ 2.'],
['positive operators,singular values','For <i>T</i> = [[1, 2], [0, 1]], find the eigenvalues of <i>T</i>*<i>T</i>, separated by commas. Exact forms such as 3 + 2sqrt(2) are fine.',{l:[3+2*Math.SQRT2,3-2*Math.SQRT2],set:1,show:'3 + 2√2, 3 − 2√2'},'TᵀT = [[1, 2], [2, 5]], with trace 6 and determinant 1, so the eigenvalues solve λ² − 6λ + 1 = 0: λ = 3 ± 2√2. Both are positive, as they must be, because T*T is positive.'],
['positive operators,proof','Prove that <i>T</i>*<i>T</i> is a positive operator for every <i>T</i> ∈ ℒ(<i>V</i>, <i>W</i>).',{proof:[
  '(T*T)* = T*(T*)* = T*T, so T*T is self-adjoint.',
  'For v ∈ V, ⟨T*Tv, v⟩ = ⟨Tv, (T*)*v⟩ = ⟨Tv, Tv⟩.',
  ['⟨Tv, Tv⟩ = ‖Tv‖<sup>2</sup> ≥ 0.',{n:9},'If ‖Tv‖ = 3, what is ⟨T*Tv, v⟩?'],
  'A self-adjoint operator with ⟨T*Tv, v⟩ ≥ 0 for all v is positive.']},
 'Move one T across the inner product and what is left is a squared norm. This is why singular values exist for every map.'],
['square roots,positive operators','A positive operator has eigenvalues 0, 4 and 9. List the eigenvalues of its positive square root, separated by commas.',{l:[0,2,3],set:1},'The positive square root has the same eigenvectors, with the nonnegative square roots of the eigenvalues.']],
g:[
['square roots,positive operators','Positive square root',()=>{const q=R(0,3);let p=q+2*R(1,2);const a=(p*p+q*q)/2,b=(p*p-q*q)/2;
  return{q:`Find the positive square root of the positive operator ${MX([[a,b],[b,a]])} on ℝ². Give its four entries row by row, separated by commas.`,a:{l:[(p+q)/2,(p-q)/2,(p-q)/2,(p+q)/2]},
  ex:`The matrix has eigenvalue ${p*p} on (1, 1) and ${q*q} on (1, −1). Its positive square root has eigenvalues ${p} and ${q} on the same vectors: ${MX([[(p+q)/2,(p-q)/2],[(p-q)/2,(p+q)/2]])}.`}}],
['positive operators,inner product','Value of ⟨Tv, v⟩',()=>{const a=R(1,5),d=R(1,5);let b=R(-3,3);while(b*b>a*d)b=R(-3,3);const v=[nz(-3,3),R(-3,3)],Tv=[a*v[0]+b*v[1],b*v[0]+d*v[1]];
  return{q:`<i>T</i> = ${MX([[a,b],[b,d]])} is a positive operator on ℝ² with the dot product. Find ⟨<i>Tv</i>, <i>v</i>⟩ for <i>v</i> = ${V(v)}.`,a:dot(Tv,v),ex:`Tv = ${V(Tv)}, and its dot product with ${V(v)} is ${fm(dot(Tv,v))}. It is ≥ 0, as it must be for a positive operator.`}}]]},

{id:'7D',t:'Isometries, unitary operators, and matrix factorization',
q:[
['unitary operators,orthonormal bases','For which <i>a</i>, <i>b</i> with <i>b</i> > 0 is [[3/5, <i>a</i>], [4/5, <i>b</i>]] unitary? Give <i>a</i> and <i>b</i> separated by commas.',{l:[-.8,.6],show:'−4/5, 3/5'},'The columns must be orthonormal. (a, b) must be a unit vector orthogonal to (3/5, 4/5), so it is ±(−4/5, 3/5), and b > 0 picks the plus sign.'],
['unitary operators,eigenvalues','<i>S</i> is a unitary operator on ℂ<sup><i>n</i></sup>. Which real numbers can be eigenvalues of <i>S</i>? List them, separated by commas.',{l:[1,-1],set:1},'Every eigenvalue of an isometry has absolute value 1, and the real numbers of absolute value 1 are 1 and −1.'],
['isometries,inner product','<i>S</i> ∈ ℒ(ℝ³) is an isometry and ⟨<i>u</i>, <i>v</i>⟩ = 4. What is ⟨<i>Su</i>, <i>Sv</i>⟩?',{n:4},'Isometries preserve inner products, not just norms: S*S = I, so ⟨Su, Sv⟩ = ⟨S*Su, v⟩ = ⟨u, v⟩. (The polarization identity gives the same from norms alone.)'],
['isometries,eigenvalues,proof','Prove that every eigenvalue λ of an isometry <i>S</i> satisfies |λ| = 1.',{proof:[
  'Let Sv = λv with v ≠ 0.',
  '‖Sv‖ = ‖v‖, because S is an isometry.',
  '‖Sv‖ = ‖λv‖ = |λ| ‖v‖.',
  ['So |λ| ‖v‖ = ‖v‖, and dividing by ‖v‖ ≠ 0 gives |λ| = 1.',{n:1},'What is |λ|?']]},
 'An isometry keeps every length, including the length of an eigenvector, which it can only multiply by λ.']],
g:[
['qr factorization,gram-schmidt','QR factorization',()=>{const[p,q,r]=PY[R(0,2)],k=R(1,2);let c=R(-4,4),d=R(-4,4);while(p*d-q*c===0)d=R(-4,4);
  return{q:`<i>A</i> = ${MX([[k*p,c],[k*q,d]])} = <i>QR</i>, with <i>Q</i> unitary and <i>R</i> upper triangular with positive diagonal. Give <i>R</i><sub>11</sub>, <i>R</i><sub>12</sub> and <i>R</i><sub>22</sub>, separated by commas.`,
  a:{l:[k*r,(p*c+q*d)/r,Math.abs(p*d-q*c)/r],show:`${k*r}, ${F(p*c+q*d,r)}, ${F(Math.abs(p*d-q*c),r)}`},
  ex:`Gram–Schmidt on the columns. R₁₁ = ‖(${k*p}, ${k*q})‖ = ${k*r} and q₁ = (${p}/${r}, ${q}/${r}). R₁₂ = ⟨(${fm(c)}, ${fm(d)}), q₁⟩ = ${F(p*c+q*d,r)}. R₂₂ = |det A|/R₁₁ = ${Math.abs(k*(p*d-q*c))}/${k*r} = ${F(Math.abs(p*d-q*c),r)}, the length of what is left of the second column.`}}],
['cholesky factorization,positive operators','Cholesky factorization',()=>{const p=R(1,4),q=R(-4,4),r=R(1,4);
  return{q:`The positive matrix ${MX([[p*p,p*q],[p*q,q*q+r*r]])} equals <i>R</i>*<i>R</i> for an upper-triangular <i>R</i> = [[<i>a</i>, <i>b</i>], [0, <i>c</i>]] with <i>a</i>, <i>c</i> > 0. Give <i>a</i>, <i>b</i> and <i>c</i>, separated by commas.`,a:{l:[p,q,r]},
  ex:`RᵀR = [[a², ab], [ab, b² + c²]]. So a = √${p*p} = ${p}, b = ${fm(p*q)}/${p} = ${fm(q)}, and c = √(${q*q+r*r} − ${q*q}) = ${r}.`}}]]},

{id:'7E',t:'Singular value decomposition',
q:[
['singular values,positive operators','<i>T</i> ∈ ℒ(ℝ<sup>3</sup>), and <i>T</i>*<i>T</i> has eigenvalues 9, 4 and 0. List the singular values of <i>T</i> in decreasing order, separated by commas.',{l:[3,2,0]},'The singular values are the nonnegative square roots of the eigenvalues of T*T, in decreasing order. T*T is positive even when T has no eigenvalues.','li4-10ubbn2'],
['singular values','<i>T</i> ∈ ℒ(ℝ<sup>5</sup>, ℝ<sup>3</sup>) has rank 2. Counting with multiplicity, how many of its singular values are 0?',{n:3},'T has dim ℝ⁵ = 5 singular values, one for each eigenvalue of T*T on ℝ⁵ counted with multiplicity. The number of positive ones is dim range T*T = dim range T = 2, so 3 are 0.'],
['singular values','Find the singular values of [[1, 1], [0, 0]] on ℝ², in decreasing order, separated by commas. Exact forms such as sqrt(2) are fine.',{l:[Math.SQRT2,0],show:'√2, 0'},'TᵀT = [[1, 1], [1, 1]] has eigenvalues 2 and 0, so the singular values are √2 and 0.'],
['singular values,svd','<i>T</i> is an operator on a 4-dimensional space with singular values 4, 1, 0, 0. What is dim null <i>T</i>?',{n:2},'null T = null T*T, which is the eigenspace of T*T for 0. That eigenvalue appears twice, so dim null T = 2.'],
['singular values,self-adjoint operators,proof','Suppose <i>T</i> ∈ ℒ(<i>V</i>) is self-adjoint. Prove that the singular values of <i>T</i> are the absolute values of its eigenvalues, with multiplicity.',{proof:[
  'By the spectral theorem V has an orthonormal basis e<sub>1</sub>, …, e<sub>n</sub> with Te<sub>k</sub> = λ<sub>k</sub>e<sub>k</sub>, each λ<sub>k</sub> real.',
  ['Since T* = T, T*Te<sub>k</sub> = T(λ<sub>k</sub>e<sub>k</sub>) = λ<sub>k</sub><sup>2</sup>e<sub>k</sub>.',{n:9},'If Te = −3e, what eigenvalue does e have for T*T?'],
  'So e<sub>1</sub>, …, e<sub>n</sub> is a basis of eigenvectors of T*T, with eigenvalues λ<sub>1</sub><sup>2</sup>, …, λ<sub>n</sub><sup>2</sup>.',
  'The singular values are their nonnegative square roots, √(λ<sub>k</sub><sup>2</sup>) = |λ<sub>k</sub>|.']},
 'For self-adjoint operators the singular values and eigenvalues differ only in sign. For other operators they can be quite different: [[0, 1], [0, 0]] has eigenvalue 0 only but singular values 1 and 0.']],
g:[
['singular values,self-adjoint operators','Singular values of a symmetric matrix',()=>{const a=R(-4,4),b=nz(-4,4),s=[Math.abs(a+b),Math.abs(a-b)].sort((x,y)=>y-x);
  return{q:`Find the singular values of ${MX([[a,b],[b,a]])}, in decreasing order, separated by commas.`,a:{l:s},ex:`The matrix is self-adjoint with eigenvalues ${fm(a+b)} and ${fm(a-b)}, so its singular values are their absolute values: ${s.join(', ')}.`}}],
['singular values,svd','Singular values of a wide matrix',()=>{const[p,q,r]=PY[R(0,2)];let c=nz(-9,9);while(Math.abs(c)===r)c=nz(-9,9);const s=[r,Math.abs(c)].sort((x,y)=>y-x).concat([0]);
  return{q:`<i>T</i> : ℝ<sup>3</sup> → ℝ<sup>2</sup> has matrix ${MX([[p,0,q],[0,c,0]])}. List its singular values in decreasing order, counted with multiplicity, separated by commas.`,a:{l:s},
  ex:`The rows are orthogonal, so TT* = diag(${p*p+q*q}, ${c*c}). T*T on ℝ³ has the same nonzero eigenvalues plus a 0 (as dim ℝ³ = 3), so the singular values are ${s.join(', ')}.`}}]]},

{id:'7F',t:'Consequences of singular value decomposition',
q:[
['volume,singular values','<i>T</i> ∈ ℒ(ℝ<sup>3</sup>) has singular values 2, 3 and 5. <i>T</i> maps the unit ball, of volume 4π/3, onto an ellipsoid. What is the ellipsoid\'s volume? Type pi for π.',{n:40*Math.PI,show:'40π'},'The image is an ellipsoid with semi-axes 2, 3 and 5, of volume (4π/3)·2·3·5 = 40π. Volume scales by the product of the singular values, which is |det T|.'],
['polar decomposition,square roots','Find the isometry <i>S</i> in the polar decomposition <i>T</i> = <i>S</i>√(<i>T</i>*<i>T</i>) of <i>T</i> = [[0, −2], [3, 0]]. Give its four entries row by row, separated by commas.',{l:[0,-1,1,0]},'TᵀT = [[9, 0], [0, 4]], so √(T*T) = [[3, 0], [0, 2]]. Then S = T(√(T*T))⁻¹ = [[0, −2], [3, 0]]·[[1/3, 0], [0, 1/2]] = [[0, −1], [1, 0]], a rotation.'],
['operator norm,singular values,proof','Let <i>s</i><sub>1</sub> be the largest singular value of <i>T</i> ∈ ℒ(<i>V</i>, <i>W</i>). Prove that ‖<i>Tv</i>‖ ≤ <i>s</i><sub>1</sub>‖<i>v</i>‖ for every <i>v</i> ∈ <i>V</i>.',{proof:[
  'By the singular value decomposition there are orthonormal lists e<sub>1</sub>, …, e<sub>m</sub> in V and f<sub>1</sub>, …, f<sub>m</sub> in W with Tv = s<sub>1</sub>⟨v, e<sub>1</sub>⟩f<sub>1</sub> + … + s<sub>m</sub>⟨v, e<sub>m</sub>⟩f<sub>m</sub>, where s<sub>1</sub>, …, s<sub>m</sub> are the positive singular values.',
  'The f<sub>k</sub> are orthonormal, so ‖Tv‖<sup>2</sup> = s<sub>1</sub><sup>2</sup>|⟨v, e<sub>1</sub>⟩|<sup>2</sup> + … + s<sub>m</sub><sup>2</sup>|⟨v, e<sub>m</sub>⟩|<sup>2</sup>.',
  'Each s<sub>k</sub> ≤ s<sub>1</sub>, so ‖Tv‖<sup>2</sup> ≤ s<sub>1</sub><sup>2</sup>(|⟨v, e<sub>1</sub>⟩|<sup>2</sup> + … + |⟨v, e<sub>m</sub>⟩|<sup>2</sup>).',
  ['By Bessel\'s inequality the bracket is at most ‖v‖<sup>2</sup>, so ‖Tv‖ ≤ s<sub>1</sub>‖v‖.',{n:12},'If s₁ = 4 and ‖v‖ = 3, what is the largest ‖Tv‖ can be?']]},
 'Write Tv in the singular bases and every coefficient is stretched by at most s₁. Taking v = e₁ shows the bound is reached, so ‖T‖ = s₁.']],
g:[
['operator norm,singular values','Norm of a linear map',()=>{const a=nz(-7,7),b=nz(-7,7);
  return{q:`Find the norm ‖<i>T</i>‖ = max{‖<i>Tv</i>‖ : ‖<i>v</i>‖ ≤ 1} of <i>T</i> with matrix ${MX([[0,a],[b,0]])} on ℝ², with the dot product.`,a:Math.max(Math.abs(a),Math.abs(b)),
  ex:`TᵀT = diag(${b*b}, ${a*a}), so the singular values are ${Math.abs(b)} and ${Math.abs(a)}. The norm of T is the largest singular value, ${Math.max(Math.abs(a),Math.abs(b))}.`}}],
['low-rank approximation,singular values','Distance to a map of lower rank',()=>{const s=[R(7,12),R(4,6),R(1,3)],k=R(1,2);
  return{q:`<i>T</i> ∈ ℒ(ℝ<sup>3</sup>) has singular values ${s.join(', ')}. What is the smallest value of ‖<i>T</i> − <i>S</i>‖ over all <i>S</i> ∈ ℒ(ℝ<sup>3</sup>) with dim range <i>S</i> ≤ ${k}?`,a:s[k],
  ex:`The best approximation keeps the ${k===1?'first term':'first two terms'} of the singular value decomposition. What is left has largest singular value s<sub>${k+1}</sub> = ${s[k]}, and no S of rank at most ${k} does better.`}}],
['volume,singular values','Area of the image of the unit disk',()=>{let A,d=0;while(!d){A=[[R(-4,4),R(-4,4)],[R(-4,4),R(-4,4)]];d=A[0][0]*A[1][1]-A[0][1]*A[1][0]}
  return{q:`<i>T</i> ∈ ℒ(ℝ²) has matrix ${MX(A)}. What is the area of the image of the unit disk under <i>T</i>? Type pi for π.`,a:{n:Math.abs(d)*Math.PI,show:`${Math.abs(d)}π`},
  ex:`The image is an ellipse with semi-axes s₁ and s₂, of area πs₁s₂ = π|det T| = π·|(${fm(A[0][0])})(${fm(A[1][1])}) − (${fm(A[0][1])})(${fm(A[1][0])})| = ${Math.abs(d)}π.`}}]]}
);

// The final exam. None of these are in the section quizzes: the same ideas, with other statements to prove and new shapes.
const FIN={q:[
['norms,cauchy-schwarz,proof','Prove the triangle inequality ‖<i>u</i> + <i>v</i>‖ ≤ ‖<i>u</i>‖ + ‖<i>v</i>‖ in an inner product space.',{proof:[
  '‖u + v‖<sup>2</sup> = ⟨u + v, u + v⟩ = ‖u‖<sup>2</sup> + ‖v‖<sup>2</sup> + ⟨u, v⟩ + ⟨v, u⟩ = ‖u‖<sup>2</sup> + ‖v‖<sup>2</sup> + 2 Re⟨u, v⟩.',
  'Re⟨u, v⟩ ≤ |⟨u, v⟩|.',
  ['By Cauchy–Schwarz, |⟨u, v⟩| ≤ ‖u‖ ‖v‖.',{n:12},'If ‖u‖ = 3 and ‖v‖ = 4, what bound does Cauchy–Schwarz give for |⟨u, v⟩|?'],
  'So ‖u + v‖<sup>2</sup> ≤ ‖u‖<sup>2</sup> + ‖v‖<sup>2</sup> + 2‖u‖ ‖v‖ = (‖u‖ + ‖v‖)<sup>2</sup>.',
  'Take nonnegative square roots.']},
 'Expand the square and bound the cross term by Cauchy–Schwarz.'],
['norms,inner product,proof','Prove the parallelogram equality ‖<i>u</i> + <i>v</i>‖<sup>2</sup> + ‖<i>u</i> − <i>v</i>‖<sup>2</sup> = 2(‖<i>u</i>‖<sup>2</sup> + ‖<i>v</i>‖<sup>2</sup>).',{proof:[
  '‖u + v‖<sup>2</sup> = ‖u‖<sup>2</sup> + ‖v‖<sup>2</sup> + ⟨u, v⟩ + ⟨v, u⟩.',
  '‖u − v‖<sup>2</sup> = ‖u‖<sup>2</sup> + ‖v‖<sup>2</sup> − ⟨u, v⟩ − ⟨v, u⟩.',
  ['Add: the cross terms cancel.',{n:0},'What do the cross terms ⟨u, v⟩ + ⟨v, u⟩ contribute to the sum?'],
  'What is left is 2‖u‖<sup>2</sup> + 2‖v‖<sup>2</sup>.']},
 'Expand both squares. The cross terms come with opposite signs.'],
['normal operators,eigenvectors,orthogonality,proof','Suppose <i>T</i> is normal, <i>Tu</i> = α<i>u</i> and <i>Tv</i> = β<i>v</i> with α ≠ β. Prove that ⟨<i>u</i>, <i>v</i>⟩ = 0.',{proof:[
  'T − βI is normal too, so ‖(T − βI)v‖ = ‖(T − βI)*v‖ = ‖(T* − β̄I)v‖. The left side is 0, so T*v = β̄v.',
  '⟨Tu, v⟩ = ⟨αu, v⟩ = α⟨u, v⟩.',
  '⟨Tu, v⟩ = ⟨u, T*v⟩ = ⟨u, β̄v⟩ = β⟨u, v⟩.',
  ['Subtract: (α − β)⟨u, v⟩ = 0.',{n:0},'What is ⟨Tu, v⟩ − ⟨u, T*v⟩?'],
  'α − β ≠ 0, so ⟨u, v⟩ = 0.']},
 'Normality gives T*v = β̄v, so T can be moved across the inner product and evaluated on either side.'],
['normal operators,adjoints,proof','Suppose <i>T</i> is normal. Prove that null <i>T</i> = null <i>T</i>*.',{proof:[
  '‖Tv‖<sup>2</sup> = ⟨Tv, Tv⟩ = ⟨T*Tv, v⟩.',
  'Since T*T = TT*, this is ⟨TT*v, v⟩ = ⟨T*v, T*v⟩ = ‖T*v‖<sup>2</sup>.',
  ['So ‖Tv‖ = ‖T*v‖ for every v.',{n:7},'If ‖Tv‖ = 7, what is ‖T*v‖?'],
  'Tv = 0 ⇔ ‖Tv‖ = 0 ⇔ ‖T*v‖ = 0 ⇔ T*v = 0.']},
 'For a normal operator, Tv and T*v always have the same length, so one is 0 exactly when the other is.'],
['orthogonal complements,proof','Prove that <i>U</i> ⊆ (<i>U</i><sup>⊥</sup>)<sup>⊥</sup> for every subset <i>U</i> of <i>V</i>.',{proof:[
  'Let u ∈ U. We must show ⟨u, w⟩ = 0 for every w ∈ U<sup>⊥</sup>.',
  ['Take w ∈ U<sup>⊥</sup>. By definition w is orthogonal to every vector of U, in particular ⟨w, u⟩ = 0.',{n:0},'What is ⟨w, u⟩?'],
  'Then ⟨u, w⟩, the conjugate of ⟨w, u⟩, is 0 too.',
  'So u is orthogonal to every vector of U<sup>⊥</sup>: u ∈ (U<sup>⊥</sup>)<sup>⊥</sup>.']},
 'Being orthogonal is symmetric. When U is a finite-dimensional subspace, equality holds.'],
['positive operators,eigenvalues,proof','Prove that every eigenvalue of a positive operator is nonnegative.',{proof:[
  'Let T be positive, Tv = λv and v ≠ 0.',
  'T is self-adjoint, so λ is real.',
  ['⟨Tv, v⟩ = ⟨λv, v⟩ = λ‖v‖<sup>2</sup>.',{n:3},'If ‖v‖ = 2 and ⟨Tv, v⟩ = 12, what is λ?'],
  'T is positive, so ⟨Tv, v⟩ ≥ 0, and ‖v‖<sup>2</sup> > 0. So λ = ⟨Tv, v⟩/‖v‖<sup>2</sup> ≥ 0.']},
 'Evaluate the defining inequality ⟨Tv, v⟩ ≥ 0 on an eigenvector.'],
['cauchy-schwarz,inner product','<i>u</i> = (1, 2, 3) and <i>v</i> = (2, 4, <i>t</i>) in ℝ³. For which <i>t</i> is |⟨<i>u</i>, <i>v</i>⟩| = ‖<i>u</i>‖ ‖<i>v</i>‖?',{n:6},'Equality in Cauchy–Schwarz holds exactly when one vector is a scalar multiple of the other. v = 2u needs t = 6.'],
['riesz representation,inner product','On 𝒫<sub>1</sub>(ℝ) with ⟨<i>p</i>, <i>q</i>⟩ = ∫<sub>0</sub><sup>1</sup> <i>pq</i>, the functional φ(<i>p</i>) = <i>p</i>′(0) is ⟨<i>p</i>, <i>u</i>⟩ for one polynomial <i>u</i>. Give <i>u</i>(<i>x</i>).',{e:'12x-6',show:'12<i>x</i> − 6'},'With u = a + bx: φ(1) = 0 = ∫(a + bx) = a + b/2 and φ(x) = 1 = ∫x(a + bx) = a/2 + b/3. So a = −b/2 and b/12 = 1: b = 12, a = −6.'],
['orthogonal complements','<i>U</i> ⊆ ℝ<sup>5</sup> is the set of solutions of <i>x</i><sub>1</sub> + <i>x</i><sub>2</sub> = 0 and <i>x</i><sub>3</sub> − <i>x</i><sub>4</sub> = 0. What is dim <i>U</i><sup>⊥</sup>?',{n:2},'U<sup>⊥</sup> is spanned by the two coefficient vectors (1, 1, 0, 0, 0) and (0, 0, 1, −1, 0), which are independent. Equivalently, dim U = 3 and 5 − 3 = 2.'],
['adjoints','<i>T</i> ∈ ℒ(ℝ²) is <i>T</i>(<i>x</i>, <i>y</i>) = (<i>x</i> + 2<i>y</i>, 3<i>y</i>), with the dot product. Find <i>T</i>*(1, 1). Give its coordinates separated by commas.',{l:[1,5]},'ℳ(T) = [[1, 2], [0, 3]], so ℳ(T*) = [[1, 0], [2, 3]] and T*(1, 1) = (1, 5). Check: ⟨T(x, y), (1, 1)⟩ = x + 5y = ⟨(x, y), (1, 5)⟩.'],
['positive operators,eigenvalues','For which real <i>t</i> is [[<i>t</i>, 2], [2, <i>t</i>]] a positive operator on ℝ²? Give an interval.',{iv:'[2,inf)'},'It is symmetric with eigenvalues t + 2 and t − 2. Both are ≥ 0 exactly when t ≥ 2.'],
['unitary operators','For which <i>t</i> is (1/√2)[[1, 1], [<i>t</i>, 1]] unitary?',{n:-1},'Its columns (1, t)/√2 and (1, 1)/√2 must be orthogonal unit vectors: 1 + t = 0 and (1 + t²)/2 = 1. t = −1 satisfies both.'],
['qr factorization,gram-schmidt','<i>A</i> = [[3, 1], [4, 7]] = <i>QR</i> with <i>Q</i> unitary and <i>R</i> upper triangular with positive diagonal. Find the second column of <i>Q</i>. Give its coordinates separated by commas.',{l:[-.8,.6],show:'−4/5, 3/5'},'q₁ = (3, 4)/5. Then (1, 7) − ⟨(1, 7), q₁⟩q₁ = (1, 7) − (31/5)(3/5, 4/5) = (17/25)(−4, 3), and normalising gives (−4/5, 3/5).'],
['operator norm,singular values','<i>T</i> has singular values 5, 2 and 1. What is the largest value of ‖<i>Tv</i>‖ over all <i>v</i> with ‖<i>v</i>‖ = 3?',{n:15},'‖Tv‖ ≤ s₁‖v‖ = 15, with equality when v is 3 times the first right singular vector.'],
['polar decomposition,volume','<i>T</i> ∈ ℒ(ℝ²) is invertible with det <i>T</i> = −6, and <i>T</i> = <i>S</i>√(<i>T</i>*<i>T</i>) is its polar decomposition. What is det √(<i>T</i>*<i>T</i>)?',{n:6},'det(T*T) = det(T)² = 36, and √(T*T) is positive, so its determinant (the product of the singular values) is √36 = 6. The isometry S then has det −1: a reflection.'],
['volume,singular values','<i>T</i> ∈ ℒ(ℝ<sup>3</sup>) has singular values 1, 2 and 4. <i>T</i> maps a box of volume 3 onto a parallelepiped. What is its volume?',{n:24},'Volume is multiplied by |det T| = 1·2·4 = 8, so the image has volume 24.']],
g:[
['inner product,norms','Cosine of the angle between two vectors',()=>{const[p,q,r]=PY[R(0,1)],u=[p,q,0],v=[R(-4,4),R(-4,4),R(-4,4)];if(!dot(v,v))v[2]=1;const s=dot(v,v),t=dot(u,v);
  return{q:`Find cos θ for the angle θ between ${V(u)} and ${V(v)} in ℝ³, that is ⟨<i>u</i>, <i>v</i>⟩/(‖<i>u</i>‖ ‖<i>v</i>‖). Exact forms such as 3/(5sqrt(2)) are fine.`,a:{n:t/(r*Math.sqrt(s)),show:`${fm(t)}/(${r}·${SQ(s)})`},
  ex:`⟨u, v⟩ = ${fm(t)}, ‖u‖ = ${r} and ‖v‖ = √${s}. By Cauchy–Schwarz this always lies in [−1, 1].`}}],
['inner product,norms','Inner product from ‖u + v‖ and ‖u − v‖',()=>{const a=R(2,9),b=R(1,9);
  return{q:`In a real inner product space, ‖<i>u</i> + <i>v</i>‖ = ${a} and ‖<i>u</i> − <i>v</i>‖ = ${b}. Find ⟨<i>u</i>, <i>v</i>⟩.`,a:{n:(a*a-b*b)/4,show:F(a*a-b*b,4)},
  ex:`‖u + v‖² − ‖u − v‖² = 4⟨u, v⟩ in a real space, so ⟨u, v⟩ = (${a*a} − ${b*b})/4 = ${F(a*a-b*b,4)}.`}}],
['gram-schmidt,minimization','Length before normalising in Gram–Schmidt',()=>{const v1=[nz(-3,3),nz(-3,3)];let v2=[R(-4,4),R(-4,4)];let d=v1[0]*v2[1]-v1[1]*v2[0];while(!d){v2[0]++;d=v1[0]*v2[1]-v1[1]*v2[0]}const n=dot(v1,v1);
  return{q:`Gram–Schmidt on ${V(v1)}, ${V(v2)} in ℝ² produces <i>f</i><sub>2</sub> = <i>v</i><sub>2</sub> − ⟨<i>v</i><sub>2</sub>, <i>e</i><sub>1</sub>⟩<i>e</i><sub>1</sub> before normalising. Find ‖<i>f</i><sub>2</sub>‖. Exact forms such as 7/sqrt(5) are fine.`,a:{n:Math.abs(d)/Math.sqrt(n),show:`${Math.abs(d)}/${SQ(n)}`},
  ex:`‖f₂‖ is the distance from v₂ to span(v₁), the height of the parallelogram on v₁ and v₂: area/base = |(${fm(v1[0])})(${fm(v2[1])}) − (${fm(v1[1])})(${fm(v2[0])})|/√${n} = ${Math.abs(d)}/${SQ(n)}.`}}],
['minimization,orthogonal complements','Distance from a point to a plane',()=>{const n=[nz(-3,3),R(-3,3),nz(-3,3)],v=[R(-4,4),R(-4,4),R(-4,4)];let t=dot(n,v);if(!t){v[0]+=Math.sign(n[0]);t=dot(n,v)}const s=dot(n,n);
  return{q:`<i>U</i> = {<i>x</i> ∈ ℝ³ : ⟨<i>x</i>, ${V(n)}⟩ = 0}. Find the distance from ${V(v)} to <i>U</i>. Exact forms such as 5/sqrt(6) are fine.`,a:{n:Math.abs(t)/Math.sqrt(s),show:`${Math.abs(t)}/${SQ(s)}`},
  ex:`U<sup>⊥</sup> = span(${V(n)}), and v − P<sub>U</sub>v = P<sub>U<sup>⊥</sup></sub>v, of length |⟨v, n⟩|/‖n‖ = ${Math.abs(t)}/√${s}.`}}],
['regression,minimization','Least squares line through the origin',()=>{const x=[1,2,3],y=[R(-3,6),R(-3,6),R(-3,9)],a=dot(x,y);
  return{q:`Find the slope <i>b</i> of the least squares line <i>y</i> = <i>bx</i>, through the origin, for the points (1, ${fm(y[0])}), (2, ${fm(y[1])}) and (3, ${fm(y[2])}).`,a:{n:a/14,show:F(a,14)},
  ex:`bx is the projection of y = (${y.map(fm).join(', ')}) onto span((1, 2, 3)): b = ⟨y, x⟩/‖x‖² = ${fm(a)}/14 = ${F(a,14)}.`}}],
['spectral theorem,self-adjoint operators,eigenvalues','Eigenvalues of a symmetric matrix',()=>{const l1=R(-4,4),l2=l1+5*nz(-1,1),A=[[(l1+4*l2)/5,(2*l1-2*l2)/5],[(2*l1-2*l2)/5,(4*l1+l2)/5]];
  return{q:`Find the eigenvalues of the symmetric matrix ${MX(A)}, separated by commas.`,a:{l:[l1,l2],set:1},
  ex:`(1, 2) ↦ ${fm(l1)}(1, 2) and (−2, 1) ↦ ${fm(l2)}(−2, 1). The eigenvectors are orthogonal, as the spectral theorem promises.`}}],
['singular values,svd','Singular values from orthogonal rows',()=>{const a=nz(-5,5);let b=nz(-5,5);while(Math.abs(b)===Math.abs(a))b=nz(-5,5);const s=[Math.abs(a),Math.abs(b)].sort((x,y)=>y-x);
  return{q:`Find the singular values of ${MX([[a,a],[b,-b]])}, in decreasing order, separated by commas. Exact forms such as 3sqrt(2) are fine.`,a:{l:s.map(x=>x*Math.SQRT2),show:s.map(x=>(x===1?'':x)+'√2').join(', ')},
  ex:`The rows are orthogonal, so TT* = diag(${2*a*a}, ${2*b*b}). T*T has the same eigenvalues, so the singular values are √${2*s[0]*s[0]} and √${2*s[1]*s[1]}.`}}]]};

course('li4',{chs:{6:'Inner product spaces',7:'Operators on inner product spaces'},fresh:1,secs:SECS,fin:FIN});}
