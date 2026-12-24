// Quantum mechanics, by the sections of Susskind & Friedman, Quantum Mechanics: The Theoretical Minimum, lectures 1 to 10.
// Where the book's sections are short, neighbouring sections share one quiz (id '1.5–1.7' covers 1.5 to 1.7).
// Computational problems are cross-checked with Griffiths & Schroeter, Introduction to Quantum Mechanics, chapters 1 to 4.
// Every answer is typed; the final exam's problems appear in no quiz. Units: ħ = 1 unless a problem says otherwise.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−');
const pick=a=>a[R(0,a.length-1)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(p,q)=>MATH.frac(p,q);
// keys: an exact fraction; a decimal shown to 4 places (about 0.1%); a physical value to about 1% (rel), shown to 3 figures
const F=(p,q)=>{const v=p/q;return{n:v,tol:Math.abs(v)*1.2e-3+1e-9,show:fr(p,q)}};
const D=(v,tol)=>({n:v,tol:tol??Math.abs(v)*1.2e-3+1e-9,show:M(+v.toFixed(4))});
const P=(v,rel=.01)=>({n:v,tol:Math.abs(v)*rel+1e-12,show:M(+v.toPrecision(3))});
const dec=(x,k=3)=>M(+(+x).toFixed(k));
// complex numbers are pairs [re, im]
const cx=(a,b=0)=>[a,b],cadd=(z,w)=>[z[0]+w[0],z[1]+w[1]],csub=(z,w)=>[z[0]-w[0],z[1]-w[1]],
  cmul=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]],conj=z=>[z[0],-z[1]],abs2=z=>z[0]*z[0]+z[1]*z[1],
  cdiv=(z,w)=>{const d=abs2(w);return[(z[0]*w[0]+z[1]*w[1])/d,(z[1]*w[0]-z[0]*w[1])/d]},cscale=(z,s)=>[z[0]*s,z[1]*s];
// a complex number with integer parts, shown as 3 − 2<i>i</i>, <i>i</i>, −4 ...
const cs=z=>{const[a,b]=z.map(x=>Math.round(x*1e9)/1e9);const im=b===0?'':(Math.abs(b)===1?'':String(Math.abs(b)))+'<i>i</i>';
  if(!b)return M(a);if(!a)return(b<0?'−':'')+im;return`${M(a)} ${b<0?'−':'+'} ${im}`};
// a complex number with integer parts over a positive integer denominator N, shown as (3 − 2<i>i</i>)/5, <i>i</i>/3, −4/5, 0
const csN=(z,N)=>{const[a,b]=z;if(!a&&!b)return'0';if(N===1)return cs(z);if(a&&b)return`(${cs(z)})/${N}`;
  const s=cs(z);return s[0]==='−'?'−'+s.slice(1)+'/'+N:s+'/'+N};
// vectors and matrices of complex numbers
const inner=(u,v)=>u.reduce((s,x,i)=>cadd(s,cmul(conj(x),v[i])),[0,0]); // ⟨u|v⟩, antilinear in u
const mv=(A,v)=>A.map(r=>r.reduce((s,x,j)=>cadd(s,cmul(x,v[j])),[0,0]));
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>cadd(s,cmul(x,B[k][j])),[0,0])));
const dag=A=>A[0].map((_,j)=>A.map(r=>conj(r[j])));
const madd=(A,B)=>A.map((r,i)=>r.map((x,j)=>cadd(x,B[i][j]))),msc=(A,s)=>A.map(r=>r.map(x=>cscale(x,s)));
const tr=A=>A.reduce((s,r,i)=>cadd(s,r[i]),[0,0]);
const kron=(A,B)=>A.flatMap(ra=>B.map(rb=>ra.flatMap(a=>rb.map(b=>cmul(a,b)))));
// the Pauli matrices
const SX=[[cx(0),cx(1)],[cx(1),cx(0)]],SY=[[cx(0),cx(0,-1)],[cx(0,1),cx(0)]],SZ=[[cx(1),cx(0)],[cx(0),cx(-1)]],I2=[[cx(1),cx(0)],[cx(0),cx(1)]];
// a matrix or column vector of integer-part complex numbers, shown inline: [[0, −<i>i</i>], [<i>i</i>, 0]] and [3, 4<i>i</i>]
const showM=A=>'['+A.map(r=>'['+r.map(cs).join(', ')+']').join(', ')+']';
const showV=(v,N=1)=>'['+v.map(z=>csN(z,N)).join(', ')+']';
// a random unit 2-vector [α, β] with α = (a1 + a2 i)/N, β = (b1 + b2 i)/N; returns {v: numerators, N}. real:1 keeps it real.
const UNIT=[[3,4,0,0,5],[1,2,2,4,5],[1,2,2,0,3],[2,3,6,0,7],[1,4,4,4,7],[1,4,8,0,9],[4,4,7,0,9],[1,1,3,5,6],[5,12,0,0,13],[2,4,5,6,9]];
const unit2=real=>{let c,N;
  if(real){const t=pick([[3,4,5],[3,4,5],[5,12,13],[8,15,17]]);N=t[2];c=R(0,1)?[t[0],0,t[1],0]:[t[1],0,t[0],0]}
  else{const t=pick(UNIT);N=t[4];c=t.slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[c[i],c[j]]=[c[j],c[i]]}}
  c=c.map(x=>R(0,1)?-x:x);return{v:[[c[0],c[1]],[c[2],c[3]]],N}};
// a complex answer typed as its real and imaginary parts: z has integer parts over N
const RI=' Give the real and imaginary parts, separated by a comma.';
const CL=(z,N=1)=>({l:[z[0]/N,z[1]/N],tol:2e-3,show:`${fr(Math.round(z[0]),N)}, ${fr(Math.round(z[1]),N)}`});
// the six spin states of lecture 2, as columns times √2: u, d, r, l, i, o
const SIX={u:[[1.4142135623730951,0],[0,0]],d:[[0,0],[1.4142135623730951,0]],r:[[1,0],[1,0]],l:[[1,0],[-1,0]],i:[[1,0],[0,1]],o:[[1,0],[0,-1]]};
const ket=s=>SIX[s].map(z=>cscale(z,Math.SQRT1_2)); // the unit column of |s⟩
const K=s=>`|${s}⟩`;
// ---- Lecture 1: Systems and experiments ----
SECS.push(
{id:'1.1–1.4',t:'Spins, qubits and a first experiment',
q:[
['photoelectric effect,quantization','Light whose photons each carry 1.8 eV falls on a metal whose work function is 2.3 eV. However bright the light is made, how many electrons per second does it eject?',{n:0},'Each electron absorbs one photon, and 1.8 eV is less than the 2.3 eV needed to escape. Brighter light means more photons, each still too weak, so no electrons come out.','qum-1wxsacf'],
['spin measurement','An apparatus pointing along +z records σ<sub>z</sub> = +1 for a spin. Without touching the spin, the apparatus is turned upside down (pointing along −z) and measures again. What value does it record?',{n:-1},'Measuring along −z is measuring −σ<sub>z</sub>. The spin is still up along z, so the upside-down apparatus reads −1, every time.'],
['spin measurement','A spin is prepared with σ<sub>z</sub> = +1 and σ<sub>z</sub> is then measured 100 times in a row without disturbing it otherwise. How many of the 100 results are +1?',{n:100},'Repeating the same measurement gives the same answer: once σ<sub>z</sub> = +1 has been found, the spin stays in that state.'],
['spin measurement','In units where the spin component is σ, list every value that one measurement of a spin component along any axis can give.',{l:[1,-1],set:1},'Whatever the axis, a single measurement gives +1 or −1. Only averages over many runs take the in-between values.'],
['measurement disturbance,spin measurement','A spin is found to have σ<sub>z</sub> = +1. Then σ<sub>x</sub> is measured, and then σ<sub>z</sub> again. What is the probability that the second σ<sub>z</sub> measurement gives +1? Give a fraction.',F(1,2),'Measuring σ<sub>x</sub> leaves the spin along ±x, which has no memory of the earlier z result: each z outcome is then equally likely. Experiments are never gentle.']],
g:[
['photoelectric effect,quantization','Maximum kinetic energy of photoelectrons',()=>{const W=pick([[2.28,'sodium'],[2.3,'potassium'],[4.3,'zinc'],[4.7,'copper']]),lam=W[0]>4?R(18,26)*10:R(30,48)*10,E=1240/lam,K=E-W[0];
  return{q:`Light of wavelength ${lam} nm falls on ${W[1]}, whose work function is ${W[0]} eV. Find the maximum kinetic energy of the ejected electrons, in eV. (Use <i>hc</i> = 1240 eV·nm.)`,a:{n:K,tol:.02,show:dec(K,2)},
  ex:`Each photon carries hc/λ = 1240/${lam} = ${dec(E,3)} eV. The most energetic electrons keep what is left after the work function: ${dec(E,3)} − ${W[0]} = ${dec(K,2)} eV.`}}],
['expectation values,spin measurement','Average of tilted spin measurements',()=>{const t=pick([0,30,45,60,90,120,135,150,180]),c=Math.cos(t*Math.PI/180),avg=R(0,1);
  return avg?{q:`A spin is prepared with σ = +1 along a direction <b>n</b>. The apparatus measures along a direction <b>m</b> at ${t}° to <b>n</b>, and the experiment is repeated many times. What is the average of the results? Give a decimal to 3 places.`,a:D(c,1.5e-3),ex:`The average is n · m = cos ${t}° = ${dec(c,4)}. Each run gives ±1; only the average is cos θ.`}
  :{q:`A spin is prepared with σ = +1 along a direction <b>n</b>. The apparatus measures along a direction <b>m</b> at ${t}° to <b>n</b>. What is the probability of the result +1? Give a decimal to 3 places.`,a:D((1+c)/2,1.5e-3),ex:`The average result is cos ${t}° = ${dec(c,4)}, and average = P(+1) − P(−1) = 2P(+1) − 1, so P(+1) = (1 + cos θ)/2 = ${dec((1+c)/2,4)}.`}}]]},

{id:'1.5–1.7',t:'Propositions, classical and quantum',
q:[
['quantum propositions,measurement order','Let A be the proposition σ<sub>z</sub> = +1 and B the proposition σ<sub>x</sub> = +1. Can a single experiment confirm that "A and B" are both true of a spin at once? Answer yes or no.',{w:['no']},'Measuring σ<sub>x</sub> after σ<sub>z</sub> destroys the z information, and the other way round. No state has both values, so "A and B" can never be confirmed.'],
['classical propositions','The state space of a classical system has 6 states (a die). A proposition is any subset of the states, including the empty one and the whole space. How many propositions are there?',{n:64},'Each of the 6 states is in or out of the subset: 2<sup>6</sup> = 64.'],
['quantum propositions','In classical mechanics the states form a set and propositions are subsets. What kind of space do quantum states form? (two words)',{w:['vector space','a vector space','complex vector space','linear space','hilbert space']},'Quantum states are vectors, so propositions behave differently from subsets: the logic of "or" and "and" changes.']],
g:[
['classical propositions','Counting states in classical propositions',()=>{const n=R(6,12),S=[...Array(n)].map((_,i)=>i+1);let A=S.filter(()=>R(0,1)),B=S.filter(()=>R(0,1));if(!A.length)A=[1];if(!B.length)B=[n];
  const op=R(0,2),u=S.filter(x=>A.includes(x)||B.includes(x)),it=S.filter(x=>A.includes(x)&&B.includes(x)),nA=S.filter(x=>!A.includes(x));
  const [w,a]=op===0?['A or B',u.length]:op===1?['A and B',it.length]:['not A',nA.length];
  return{q:`A classical system has ${n} states, labelled 1 to ${n}. Proposition A is true in the states {${A.join(', ')}} and B in the states {${B.join(', ')}}. In how many states is "${w}" true?`,a,
  ex:`"${w}" is the ${op===0?'union':op===1?'intersection':'complement'} of the subsets${op===2?' (of A)':''}: {${(op===0?u:op===1?it:nA).join(', ')}}, which has ${a} states.`}}],
['quantum propositions,measurement order','Testing a quantum "or"',()=>{const prep=pick(['z','x']),first=pick(['z','x']),p=prep===first?1:3/4;
  return{q:`A spin is prepared with σ<sub>${prep}</sub> = +1. To test "σ<sub>z</sub> = +1 or σ<sub>x</sub> = +1", we measure σ<sub>${first}</sub> first and, only if it gives −1, then measure σ<sub>${first==='z'?'x':'z'}</sub>. The proposition counts as true if either result is +1. What is the probability that it is found true? Give a fraction.`,a:F(p*4,4),
  ex:prep===first?`The first measurement is along the axis the spin was prepared on, so it gives +1 with certainty: probability 1.`:`The first measurement, along the other axis, gives +1 half the time. Otherwise the spin is now along −${first} and the second measurement gives +1 half the time: 1/2 + 1/2 · 1/2 = 3/4. The order of the tests matters, unlike in classical logic.`}}],
['classical propositions','Number of propositions',()=>{const n=R(2,9);return{q:`A classical system has ${n} states. A proposition is any subset of them, including the empty subset and the whole space. How many propositions are there?`,a:2**n,ex:`Each state is either in the subset or not: 2<sup>${n}</sup> = ${2**n}.`}}]]},

{id:'1.8',t:'Mathematical interlude: complex numbers',
q:[
['complex numbers','Compute (1 + <i>i</i>)<sup>8</sup>. Give a number.',{n:16},'1 + i = √2 e<sup>iπ/4</sup>, so (1 + i)<sup>8</sup> = 16 e<sup>2πi</sup> = 16.'],
['complex numbers','Compute <i>i</i><sup>2027</sup>.'+RI,{l:[0,-1],show:'0, −1'},'Powers of i repeat every 4, and 2027 = 4 · 506 + 3, so i<sup>2027</sup> = i<sup>3</sup> = −i.'],
['polar form,complex numbers','For any real θ, what is (e<sup><i>i</i>θ</sup>)* e<sup><i>i</i>θ</sup>?',{n:1},'(e<sup>iθ</sup>)* = e<sup>−iθ</sup>, and e<sup>−iθ</sup>e<sup>iθ</sup> = 1. A phase factor has modulus 1.']],
g:[
['complex numbers','Product of complex numbers',()=>{const z=[R(-5,5),R(-5,5)],w=[R(-5,5),R(1,5)*(R(0,1)?1:-1)],p=cmul(z,w);
  return{q:`Compute (${cs(z)})(${cs(w)}).`+RI,a:CL(p),ex:`(a + bi)(c + di) = (ac − bd) + (ad + bc)i, here ${cs(p)}.`}}],
['complex numbers','Modulus squared',()=>{let a=R(-9,9),b=R(1,9)*(R(0,1)?1:-1);const z=[a,b];
  return{q:`For <i>z</i> = ${cs(z)}, compute <i>z</i>*<i>z</i>.`,a:a*a+b*b,ex:`z*z = (a − bi)(a + bi) = a<sup>2</sup> + b<sup>2</sup> = ${a*a} + ${b*b} = ${a*a+b*b}, always real and at least 0.`}}],
['complex numbers','Quotient of complex numbers',()=>{const z=[R(-6,6),R(-6,6)],w=[R(1,4)*(R(0,1)?1:-1),R(1,4)*(R(0,1)?1:-1)],q=cdiv(z,w),d=abs2(w),nu=cmul(z,conj(w));
  return{q:`Compute (${cs(z)})/(${cs(w)}).`+RI,a:{l:q,tol:2e-3,show:`${fr(nu[0],d)}, ${fr(nu[1],d)}`},ex:`Multiply top and bottom by the conjugate ${cs(conj(w))}: the bottom becomes ${d} and the top ${cs(nu)}.`}}],
['polar form,complex numbers','Polar form',()=>{const A=pick([[1,6,'π/6'],[1,4,'π/4'],[1,3,'π/3'],[1,2,'π/2'],[2,3,'2π/3'],[3,4,'3π/4'],[5,6,'5π/6'],[-1,4,'−π/4'],[-1,3,'−π/3'],[-2,3,'−2π/3']]),r=R(1,4),th=A[0]*Math.PI/A[1];
  if(R(0,1))return{q:`Write <i>z</i> = ${r===1?'':r}e<sup><i>i</i>${A[2]}</sup> as <i>x</i> + <i>iy</i>.`+' Give <i>x</i> and <i>y</i>, separated by a comma (decimals to 3 places, or exact forms such as sqrt(3)/2).',a:{l:[r*Math.cos(th),r*Math.sin(th)],tol:2e-3},
    ex:`x = r cos θ = ${r} cos(${A[2]}) = ${dec(r*Math.cos(th),4)}, y = r sin θ = ${dec(r*Math.sin(th),4)}.`};
  const x=r*Math.cos(th),y=r*Math.sin(th),f=v=>Math.abs(v-Math.round(v))<1e-9?M(Math.round(v)):`${v<0?'−':''}${Math.abs(v/Math.sqrt(3)-Math.round(v/Math.sqrt(3)))<1e-9?(Math.abs(Math.round(v/Math.sqrt(3)))===1?'':Math.abs(Math.round(v/Math.sqrt(3))))+'√3':Math.abs(v*2/Math.sqrt(3)-Math.round(v*2/Math.sqrt(3)))<1e-9?(Math.abs(Math.round(v*2/Math.sqrt(3)))===1?'':Math.abs(Math.round(v*2/Math.sqrt(3))))+'√3/2':Math.abs(v*Math.SQRT2-Math.round(v*Math.SQRT2))<1e-9?Math.abs(Math.round(v*Math.SQRT2))+'/√2':Math.abs(2*v-Math.round(2*v))<1e-9?Math.abs(Math.round(2*v))+'/2':dec(Math.abs(v),4)}`;
  return{q:`The complex number <i>z</i> = ${f(x)} ${y<0?'−':'+'} ${(t=>/[\/√]/.test(t)?'('+t+')':t)(f(Math.abs(y)))}<i>i</i> is written as <i>r</i>e<sup><i>i</i>θ</sup> with −π < θ ≤ π. Find θ, in radians (an exact form such as pi/3 is fine).`,a:{n:th,tol:2e-3,show:A[2]},
  ex:`|z| = ${r} and the point (${dec(x,3)}, ${dec(y,3)}) is at angle ${A[2]} from the positive real axis.`}}]]},

{id:'1.9',t:'Mathematical interlude: vector spaces',
q:[
['dimension,bras and kets','The column vectors with 4 complex entries form a complex vector space. What is its dimension?',{n:4},'The four unit columns form a basis, and every column is a unique complex combination of them.'],
['orthonormal bases,proof','Let |1⟩, |2⟩, …, |<i>N</i>⟩ be an orthonormal basis and |<i>A</i>⟩ = Σ<sub><i>i</i></sub> α<sub><i>i</i></sub>|<i>i</i>⟩. Prove that α<sub><i>j</i></sub> = ⟨<i>j</i>|<i>A</i>⟩.',{proof:[
  'Take the inner product of both sides with ⟨j|: ⟨j|A⟩ = Σ<sub>i</sub> α<sub>i</sub>⟨j|i⟩, using linearity of the inner product in the ket.',
  ['Orthonormality: ⟨j|i⟩ = δ<sub>ij</sub>, which is 1 when i = j and 0 otherwise.',{n:0},'What is ⟨j|i⟩ when i ≠ j?'],
  'So every term of the sum vanishes except the one with i = j, which is α<sub>j</sub> · 1.',
  'Hence ⟨j|A⟩ = α<sub>j</sub>, and |A⟩ = Σ<sub>j</sub> |j⟩⟨j|A⟩.']},
 'The components of a vector in an orthonormal basis are its inner products with the basis vectors.']],
g:[
['inner products,bras and kets','Inner product of two kets',()=>{const n=R(2,3),A=[...Array(n)].map(()=>[R(-3,3),R(-3,3)]),B=[...Array(n)].map(()=>[R(-3,3),R(-3,3)]),p=inner(A,B);
  return{q:`In an orthonormal basis, |<i>A</i>⟩ = ${showV(A)} and |<i>B</i>⟩ = ${showV(B)}. Compute ⟨<i>A</i>|<i>B</i>⟩.`+RI,a:CL(p),
  ex:`⟨A|B⟩ = Σ α<sub>i</sub>* β<sub>i</sub>: conjugate the components of |A⟩ first, then multiply and add, giving ${cs(p)}.`}}],
['bras and kets,inner products','Swapping bra and ket',()=>{const z=[R(-7,7),R(1,7)*(R(0,1)?1:-1)];
  return{q:`⟨<i>A</i>|<i>B</i>⟩ = ${cs(z)}. What is ⟨<i>B</i>|<i>A</i>⟩?`+RI,a:CL(conj(z)),ex:`⟨B|A⟩ = ⟨A|B⟩*, the complex conjugate: ${cs(conj(z))}.`}}],
['normalization,inner products','Normalizing a ket',()=>{const v=[[R(1,4),0],[0,R(1,4)*(R(0,1)?1:-1)]];if(R(0,1))v.push([R(-3,3),R(-2,2)]);const n=v.reduce((s,z)=>s+abs2(z),0);
  return{q:`Find the positive real constant <i>c</i> for which <i>c</i>${showV(v)} is a unit vector.`,a:{n:1/Math.sqrt(n),show:`1/√${n}`},
  ex:`The squared length is the sum of |component|<sup>2</sup> = ${n}, so c = 1/√${n} = ${dec(1/Math.sqrt(n),4)}.`}}],
['orthonormal bases,inner products','Choosing an orthogonal vector',()=>{const a=R(1,4),c=R(1,4)*(R(0,1)?1:-1),b=a*R(1,3)*(R(0,1)?1:-1);
  // u = [a, (b/a... )]: u = [a, b i], v = [x, c]; ⟨u|v⟩ = a x − b i c = 0, so x = (b c / a) i
  const x=[0,b*c/a];
  return{q:`|<i>u</i>⟩ = ${showV([[a,0],[0,b]])} and |<i>v</i>⟩ = [<i>x</i>, ${M(c)}]. Find the complex number <i>x</i> that makes ⟨<i>u</i>|<i>v</i>⟩ = 0.`+RI,a:CL(x),
  ex:`⟨u|v⟩ = ${a}x + (${cs([0,b])})* · ${M(c)} = ${a}x ${b*c>0?'−':'+'} ${Math.abs(b*c)}i. Setting this to 0 gives x = ${cs(x)}.`}}]]});

// ---- Lecture 2: Quantum states ----
SECS.push(
{id:'2.1–2.2',t:'States and vectors; representing spin states',
q:[
['probability amplitudes,quantum states','A spin state is (3/5)|<i>u</i>⟩ + (4/5)|<i>d</i>⟩. What is the probability that a measurement of σ<sub>z</sub> gives "up" (+1)? Give a fraction.',F(9,25),'Square the amplitude: (3/5)<sup>2</sup> = 9/25. The squares of the two amplitudes add to 1.','qum-gyoro6'],
['orthonormal bases,quantum states','What is ⟨<i>d</i>|<i>u</i>⟩?',{n:0},'|u⟩ and |d⟩ are the results of one measurement that can be told apart with certainty, so they are orthogonal.'],
['phase factors,quantum states','A state |ψ⟩ is replaced by e<sup><i>i</i>θ</sup>|ψ⟩. By what factor is the probability of each measurement outcome multiplied?',{n:1},'Each amplitude is multiplied by e<sup>iθ</sup>, whose modulus is 1, so every |amplitude|<sup>2</sup> is unchanged. An overall phase has no physical effect.']],
g:[
['probability amplitudes,quantum states','Probability from complex amplitudes',()=>{const s=unit2(),[a,b]=s.v,up=R(0,1);
  return{q:`A spin is in the state α|<i>u</i>⟩ + β|<i>d</i>⟩ with α = ${csN(a,s.N)} and β = ${csN(b,s.N)}. What is the probability that σ<sub>z</sub> = ${up?'+1':'−1'}? Give a fraction.`,a:F(abs2(up?a:b),s.N*s.N),
  ex:`P = |${up?'α':'β'}|<sup>2</sup> = ${up?'α*α':'β*β'} = ${abs2(up?a:b)}/${s.N*s.N}${gcd(abs2(up?a:b),s.N*s.N)>1?' = '+fr(abs2(up?a:b),s.N*s.N):''}.`}}],
['expectation values,probability amplitudes','Average of σz',()=>{const s=unit2(),[a,b]=s.v,n=abs2(a)-abs2(b);
  return{q:`A spin is in the state α|<i>u</i>⟩ + β|<i>d</i>⟩ with α = ${csN(a,s.N)} and β = ${csN(b,s.N)}. What is the average of σ<sub>z</sub> over many measurements? Give a fraction.`,a:F(n,s.N*s.N),
  ex:`⟨σ<sub>z</sub>⟩ = (+1)|α|<sup>2</sup> + (−1)|β|<sup>2</sup> = (${abs2(a)} − ${abs2(b)})/${s.N*s.N} = ${fr(n,s.N*s.N)}.`}}],
['normalization,probability amplitudes','Probability from an unnormalized state',()=>{const a=R(1,6),b=R(1,6),im=R(0,1);
  return{q:`A spin state is proportional to ${a}|<i>u</i>⟩ ${im?'+ '+(b===1?'':b)+'<i>i</i>':'− '+b}|<i>d</i>⟩. After normalizing, what is the probability that σ<sub>z</sub> = −1? Give a fraction.`,a:F(b*b,a*a+b*b),
  ex:`The squared length is ${a*a} + ${b*b} = ${a*a+b*b}, so P(d) = ${b*b}/${a*a+b*b}${gcd(b*b,a*a+b*b)>1?' = '+fr(b*b,a*a+b*b):''}.`}}]]},

{id:'2.3–2.5',t:'Along the x and y axes; counting parameters',
q:[
['spin along x and y','Compute |⟨<i>i</i>|<i>r</i>⟩|<sup>2</sup>, the probability that a spin prepared along +x is found along +y. Give a fraction.',F(1,2),'⟨i|r⟩ = (1/2)(⟨u| − i⟨d|)(|u⟩ + |d⟩) = (1 − i)/2, whose squared modulus is 1/2. Any two of the x, y, z directions give 1/2.'],
['counting parameters','How many real parameters are needed to specify a spin state physically, once normalization and the overall phase are taken into account?',{n:2},'α|u⟩ + β|d⟩ has 4 real numbers. Normalization removes one and the irrelevant overall phase another, leaving 2: the direction the spin points.'],
['spin along x and y','Write |<i>i</i>⟩ = <i>a</i>|<i>r</i>⟩ + <i>b</i>|<i>l</i>⟩ with |<i>i</i>⟩ = (|<i>u</i>⟩ + <i>i</i>|<i>d</i>⟩)/√2, |<i>r</i>⟩ = (|<i>u</i>⟩ + |<i>d</i>⟩)/√2 and |<i>l</i>⟩ = (|<i>u</i>⟩ − |<i>d</i>⟩)/√2. Find <i>b</i>.'+RI,{l:[.5,-.5],tol:2e-3,show:'1/2, −1/2'},'|u⟩ = (|r⟩ + |l⟩)/√2 and |d⟩ = (|r⟩ − |l⟩)/√2, so |i⟩ = ((1 + i)|r⟩ + (1 − i)|l⟩)/2, and b = (1 − i)/2.'],
['spin along x and y,orthonormal bases','|<i>o</i>⟩ is the unit vector orthogonal to |<i>i</i>⟩ = (|<i>u</i>⟩ + <i>i</i>|<i>d</i>⟩)/√2, with ⟨<i>u</i>|<i>o</i>⟩ = 1/√2. Find ⟨<i>d</i>|<i>o</i>⟩, to 3 decimal places.'+RI,{l:[0,-Math.SQRT1_2],tol:2e-3,show:'0, −0.7071 (that is, −i/√2)'},'Write |o⟩ = (|u⟩ + c|d⟩)/√2. Then ⟨i|o⟩ = (1 + (i)* c)/2 = (1 − ic)/2 = 0 gives c = −i, so ⟨d|o⟩ = −i/√2.']],
g:[
['spin along x and y,probability amplitudes','Probability along x or y',()=>{const s=unit2(),[a,b]=s.v,w=pick(['r','l','i','o']);
  // ⟨r|ψ⟩=(α+β)/√2, ⟨l|ψ⟩=(α−β)/√2, ⟨i|ψ⟩=(α−iβ)/√2, ⟨o|ψ⟩=(α+iβ)/√2
  const amp={r:cadd(a,b),l:csub(a,b),i:csub(a,cmul([0,1],b)),o:cadd(a,cmul([0,1],b))}[w],nm=abs2(amp),de=2*s.N*s.N,lab={r:'σ<sub>x</sub> = +1',l:'σ<sub>x</sub> = −1',i:'σ<sub>y</sub> = +1',o:'σ<sub>y</sub> = −1'}[w];
  return{q:`A spin is in the state α|<i>u</i>⟩ + β|<i>d</i>⟩ with α = ${csN(a,s.N)} and β = ${csN(b,s.N)}. What is the probability that a measurement gives ${lab}? Give a fraction.`,a:F(nm,de),
  ex:`|${w}⟩ = (|u⟩ ${w==='r'?'+':w==='l'?'−':w==='i'?'+ i':'− i'}|d⟩)/√2, so ⟨${w}|ψ⟩ = (α ${w==='r'?'+ β':w==='l'?'− β':w==='i'?'− iβ':'+ iβ'})/√2 = (${cs(amp)})/(${s.N}√2). Its squared modulus is ${nm}/${de}${gcd(nm,de)>1?' = '+fr(nm,de):''}.`}}],
['spin along x and y,probability amplitudes','From the x basis to the z basis',()=>{const s=unit2(1),[a,b]=s.v,up=R(0,1),amp=up?a[0]+b[0]:a[0]-b[0];
  return{q:`A spin is in the state (${csN(a,s.N)})|<i>r</i>⟩ ${b[0]<0?'−':'+'} (${csN([Math.abs(b[0]),0],s.N)})|<i>l</i>⟩. What is the probability that σ<sub>z</sub> = ${up?'+1':'−1'}? Give a fraction.`,a:F(amp*amp,2*s.N*s.N),
  ex:`⟨${up?'u':'d'}|r⟩ = 1/√2 and ⟨${up?'u':'d'}|l⟩ = ${up?'':'−'}1/√2, so the amplitude is (${M(a[0])} ${up?'+':'−'} ${b[0]<0?'('+M(b[0])+')':b[0]})/(${s.N}√2) = ${M(amp)}/(${s.N}√2), and its square is ${amp*amp}/${2*s.N*s.N}${amp&&gcd(amp*amp,2*s.N*s.N)>1?' = '+fr(amp*amp,2*s.N*s.N):''}.`}}]]},

{id:'2.6–2.7',t:'Spin states as column vectors',
q:[
['column vectors,spin along x and y','Using |<i>u</i>⟩ = [1, 0] and |<i>d</i>⟩ = [0, 1], give |⟨<i>u</i>|<i>r</i>⟩|<sup>2</sup>, |⟨<i>r</i>|<i>i</i>⟩|<sup>2</sup> and |⟨<i>i</i>|<i>o</i>⟩|<sup>2</sup>, separated by commas.',{l:[.5,.5,0],show:'1/2, 1/2, 0'},'States along different axes overlap with probability 1/2; |i⟩ and |o⟩ are opposite directions along y, so they are orthogonal.'],
['column vectors','In the column representation |<i>u</i>⟩ = [1, 0], |<i>d</i>⟩ = [0, 1], the state |<i>o</i>⟩ is [1/√2, <i>c</i>]. Find √2 · <i>c</i>.'+RI,{l:[0,-1],show:'0, −1'},'|o⟩ = (|u⟩ − i|d⟩)/√2 = [1/√2, −i/√2], so √2 c = −i.']],
g:[
['column vectors,orthogonality','The orthogonal state',()=>{const s=unit2(),[a,b]=s.v,x=cscale(conj(a),1);
  return{q:`A spin state has column [${csN(a,s.N)}, ${csN(b,s.N)}]. The orthogonal unit state is written [${csN(cscale(conj(b),-1),s.N)}, <i>x</i>]. Find <i>x</i>, as a fraction or decimal for each part.`+RI,a:CL(x,s.N),
  ex:`[α, β] is orthogonal to [−β*, α*]: the inner product is α*(−β*) + β*α* = 0. So x = α* = ${csN(x,s.N)}.`}}],
['column vectors,normalization','Length of a combination of spin states',()=>{const ks=Object.keys(SIX);let s1=pick(ks),s2=pick(ks);while(s2===s1)s2=pick(ks);const c1=R(1,3),c2=R(1,3)*(R(0,1)?1:-1);
  const v=ket(s1).map((z,i)=>cadd(cscale(z,c1),cscale(ket(s2)[i],c2))),n=v.reduce((t,z)=>t+abs2(z),0),ov=inner(ket(s1),ket(s2));
  return{q:`Let |ψ⟩ = ${c1===1?'':c1}|${s1}⟩ ${c2<0?'−':'+'} ${Math.abs(c2)===1?'':Math.abs(c2)}|${s2}⟩, using the six standard spin states |u⟩, |d⟩, |r⟩, |l⟩, |i⟩, |o⟩. Compute ⟨ψ|ψ⟩.`,a:{n,show:dec(n,4)},
  ex:`⟨ψ|ψ⟩ = ${c1*c1} + ${c2*c2} + 2 · ${M(c1*c2)} · Re⟨${s1}|${s2}⟩, and Re⟨${s1}|${s2}⟩ = ${dec(ov[0],4)}, giving ${dec(n,4)}.`}}],
['column vectors,probability amplitudes','A spin pointing between z and x',()=>{const A=pick([[1,4,'π/4'],[1,3,'π/3'],[1,6,'π/6'],[2,3,'2π/3'],[1,2,'π/2'],[3,4,'3π/4']]),th=A[0]*Math.PI/A[1],up=R(0,1),p=up?Math.cos(th/2)**2:Math.sin(th/2)**2;
  return{q:`A spin state is [cos(θ/2), sin(θ/2)] with θ = ${A[2]}. What is the probability that σ<sub>z</sub> = ${up?'+1':'−1'}? Give a decimal to 3 places.`,a:D(p,1.5e-3),
  ex:`P = ${up?'cos':'sin'}<sup>2</sup>(${A[2]}/2) = ${dec(p,4)}. This is the state pointing at angle θ from the z axis in the x–z plane.`}}]]});

// ---- Lecture 3: Principles of quantum mechanics ----
SECS.push(
{id:'3.1',t:'Mathematical interlude: linear operators',
q:[
['hermitian operators,eigenvalues,proof','Prove that the eigenvalues of a Hermitian operator <i>L</i> are real.',{proof:[
  'Let L|λ⟩ = λ|λ⟩ with |λ⟩ ≠ 0. Take the inner product with ⟨λ|: ⟨λ|L|λ⟩ = λ⟨λ|λ⟩.',
  'Take the Hermitian conjugate of L|λ⟩ = λ|λ⟩: ⟨λ|L<sup>†</sup> = λ*⟨λ|. Since L<sup>†</sup> = L, ⟨λ|L|λ⟩ = λ*⟨λ|λ⟩.',
  ['Subtract: (λ − λ*)⟨λ|λ⟩ = 0.',{n:0},'What is (λ − λ*)⟨λ|λ⟩?'],
  'Since ⟨λ|λ⟩ > 0, λ − λ* = 0, so λ is real.']},'Real eigenvalues are why Hermitian operators can stand for measurable quantities.'],
['gram-schmidt,orthonormal bases','Apply Gram–Schmidt to |<i>v</i><sub>1</sub>⟩ = [1, 1, 0] and then |<i>v</i><sub>2</sub>⟩ = [1, 0, 1]. The second unit vector is [<i>a</i>, <i>b</i>, <i>c</i>]. Find <i>c</i> (exact, such as 2/sqrt(6), or a decimal).',{n:'2/sqrt(6)',show:'2/√6'},'e₁ = [1, 1, 0]/√2. v₂ − ⟨e₁|v₂⟩e₁ = [1, 0, 1] − (1/2)[1, 1, 0] = [1/2, −1/2, 1], whose length is √(3/2). So e₂ = [1, −1, 2]/√6 and c = 2/√6 ≈ 0.8165.']],
g:[
['eigenvalues,linear operators','Eigenvalues of a real symmetric matrix',()=>{const T=pick([[3,4,5],[4,3,5],[0,3,3],[0,2,2],[5,12,13],[12,5,13],[8,6,10],[6,8,10]]),m=T[0]*(R(0,1)?1:-1),n=T[1]*(R(0,1)?1:-1),h=T[2],c=R(-4,4),a=c+2*m;
  return{q:`Find the eigenvalues of the matrix [[${M(a)}, ${M(n)}], [${M(n)}, ${M(c)}]]. List them separated by commas.`,a:{l:[c+m+h,c+m-h],set:1},
  ex:`det(M − λI) = λ<sup>2</sup> − ${M(a+c)}λ + ${M(a*c-n*n)} = 0. λ = (${M(a+c)} ± √(${M(a-c)}<sup>2</sup> + 4 · ${n*n}))/2 = ${M(c+m)} ± ${h}.`}}],
['hermitian operators,eigenvalues','Eigenvalues of a Hermitian matrix',()=>{const T=pick([[0,3,4,5],[0,4,3,5],[3,0,4,5],[4,0,3,5],[1,2,2,3],[2,1,2,3],[2,2,1,3],[2,3,6,7],[6,2,3,7],[3,2,6,7]]),m=T[0]*(R(0,1)?1:-1),b=T[1]*(R(0,1)?1:-1),c=T[2]*(R(0,1)?1:-1),h=T[3],d=R(-3,3),a=d+2*m;
  const L=[[cx(a),cx(b,-c)],[cx(b,c),cx(d)]];
  return{q:`Find the eigenvalues of the Hermitian matrix ${showM(L)}. List them separated by commas.`,a:{l:[d+m+h,d+m-h],set:1},
  ex:`λ = (${M(a+d)} ± √((${M(a)} − ${M(d)})<sup>2</sup> + 4|${cs([b,-c])}|<sup>2</sup>))/2 = (${M(a+d)} ± √(${(a-d)**2} + ${4*(b*b+c*c)}))/2 = ${M(d+m)} ± ${h}. Both are real, as they must be.`}}],
['hermitian conjugation','An entry of the Hermitian conjugate',()=>{const A=[[0,0],[0,0]].map(r=>r.map(()=>cx(R(-4,4),R(-4,4)))),i=R(0,1),j=R(0,1),e=dag(A)[i][j];
  return{q:`<i>A</i> = ${showM(A)}. Find the entry in row ${i+1}, column ${j+1} of <i>A</i><sup>†</sup>.`+RI,a:CL(e),
  ex:`(A<sup>†</sup>)<sub>${i+1}${j+1}</sub> = (A<sub>${j+1}${i+1}</sub>)* = (${cs(A[j][i])})* = ${cs(e)}.`}}],
['hermitian operators','Is the matrix Hermitian?',()=>{const a=R(-4,4),d=R(-4,4),b=R(-3,3),c=R(1,3)*(R(0,1)?1:-1),k=R(0,3);
  let L=[[cx(a),cx(b,c)],[cx(b,-c),cx(d)]],why='the diagonal is real and the off-diagonal entries are conjugates of each other';
  if(k===1){L=[[cx(a),cx(b,c)],[cx(b,c),cx(d)]];why=`the off-diagonal entries ${cs([b,c])} and ${cs([b,c])} are not conjugates`}
  if(k===2){L=[[cx(a,R(1,2)),cx(b,c)],[cx(b,-c),cx(d)]];why='a Hermitian matrix needs a real diagonal'}
  return{q:`Is the matrix ${showM(L)} Hermitian? Answer yes or no.`,a:{w:[k===0||k===3?'yes':'no']},ex:`${k===0||k===3?'Yes':'No'}: ${why}. (L is Hermitian when L<sub>ji</sub> = L<sub>ij</sub>*.)`}}],
['linear operators','An operator acting on a ket',()=>{const A=[[0,0],[0,0]].map(r=>r.map(()=>cx(R(-3,3),R(-2,2)))),v=[cx(R(-3,3),R(-2,2)),cx(R(-3,3),R(-2,2))],w=mv(A,v),i=R(0,1);
  return{q:`<i>A</i> = ${showM(A)} acts on |<i>v</i>⟩ = ${showV(v)}. Find component ${i+1} of <i>A</i>|<i>v</i>⟩.`+RI,a:CL(w[i]),
  ex:`Row ${i+1} times the column: (${cs(A[i][0])})(${cs(v[0])}) + (${cs(A[i][1])})(${cs(v[1])}) = ${cs(w[i])}.`}}]]},

{id:'3.2',t:'The principles',
q:[
['eigenvalues,principles of measurement','An observable is represented by the matrix [[1, 2], [2, 1]]. Which values can a measurement of it give? List them separated by commas.',{l:[3,-1],set:1},'The possible results are the eigenvalues: λ<sup>2</sup> − 2λ − 3 = 0 gives 3 and −1. They are real because the matrix is Hermitian.','qum-1n50c33'],
['principles of measurement','A measurement of the observable <i>L</i> gives λ = 3. <i>L</i> is measured again at once. What is the probability that the result is 3 again?',{n:1},'After the measurement the system is in the eigenvector |λ = 3⟩, so an immediate repeat gives 3 with certainty.'],
['orthogonality,eigenvalues','An observable has two different eigenvalues, with eigenvectors [1, 2]/√5 and [2, <i>x</i>]/√5 (real). Find <i>x</i>.',{n:-1},'Eigenvectors of a Hermitian operator with different eigenvalues are orthogonal: 1 · 2 + 2x = 0, so x = −1.'],
['principles of measurement,orthonormal bases','By the principles, the eigenvectors of an observable form an orthonormal basis. If an observable on a 5-dimensional state space has 5 different eigenvalues, the probabilities of the 5 outcomes, for any state, add up to what?',{n:1},'The squared components of a unit vector in an orthonormal basis add to 1.']],
g:[
['principles of measurement,probability amplitudes','Probability of an eigenvalue',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,6,10],[6,8,10]]),m=T[0]*(R(0,1)?1:-1),n=T[1]*(R(0,1)?1:-1),h=T[2],c=R(-3,3),a=c+2*m,s=unit2(1),[al,be]=s.v;
  // eigenvector for λ+ = c+m+h: (n, h−m)
  const v=[n,h-m],nn=v[0]*v[0]+v[1]*v[1],amp=v[0]*al[0]+v[1]*be[0],num=amp*amp,den=nn*s.N*s.N;
  return{q:`An observable is [[${M(a)}, ${M(n)}], [${M(n)}, ${M(c)}]] and the state is [${csN(al,s.N)}, ${csN(be,s.N)}]. What is the probability that a measurement gives its larger eigenvalue, ${M(c+m+h)}? Give a fraction.`,a:F(num,den),
  ex:`An eigenvector for ${M(c+m+h)} is [${M(v[0])}, ${M(v[1])}] (check: (M − λ)v = 0), with squared length ${nn}. The amplitude is its inner product with the state, ${M(amp)}/(${s.N}√${nn}), and the probability is ${num}/${den}${num&&gcd(num,den)>1?' = '+fr(num,den):''}.`}}],
['expectation values,principles of measurement','Expectation value of an observable',()=>{const L=[[cx(R(-3,3)),cx(R(-2,2),R(-2,2))],[cx(0),cx(R(-3,3))]];L[1][0]=conj(L[0][1]);const s=unit2(),v=s.v,e=inner(v,mv(L,v))[0];
  return{q:`An observable is ${showM(L)} and the state is [${csN(v[0],s.N)}, ${csN(v[1],s.N)}]. Find ⟨<i>L</i>⟩ = ⟨ψ|<i>L</i>|ψ⟩. Give a fraction.`,a:F(Math.round(e),s.N*s.N),
  ex:`Multiply out ⟨ψ|L|ψ⟩ = Σ ψ<sub>i</sub>* L<sub>ij</sub> ψ<sub>j</sub>: it equals ${Math.round(e)}/${s.N*s.N}${gcd(Math.round(e),s.N*s.N)>1?' = '+fr(Math.round(e),s.N*s.N):''}, a real number as it must be for a Hermitian L.`}}]]},

{id:'3.3–3.4',t:'Spin operators and how they are built',
q:[
['spin operators,pauli matrices','σ<sub>x</sub> is built so that |<i>r</i>⟩ = [1, 1]/√2 has eigenvalue +1 and |<i>l</i>⟩ = [1, −1]/√2 has eigenvalue −1. What is the entry in row 1, column 2 of σ<sub>x</sub>?',{n:1},'σ<sub>x</sub> = |r⟩⟨r| − |l⟩⟨l| = [[0, 1], [1, 0]].'],
['pauli matrices','Compute σ<sub>x</sub>σ<sub>y</sub>, and give its entry in row 1, column 1.'+RI,{l:[0,1],show:'0, 1'},'[[0, 1], [1, 0]] · [[0, −i], [i, 0]] = [[i, 0], [0, −i]] = iσ<sub>z</sub>, so the entry is i.'],
['pauli matrices','What is the determinant of σ<sub>y</sub>?',{n:-1},'det [[0, −i], [i, 0]] = 0 − (−i)(i) = i<sup>2</sup> = −1. Each Pauli matrix has eigenvalues ±1, whose product is −1.']],
g:[
['expectation values,spin operators','Expectation of a spin component',()=>{const s=unit2(),[a,b]=s.v,w=pick(['x','y','z']),N2=s.N*s.N,ab=cmul(conj(a),b);
  const n=w==='x'?2*ab[0]:w==='y'?2*ab[1]:abs2(a)-abs2(b);
  return{q:`A spin is in the state [${csN(a,s.N)}, ${csN(b,s.N)}]. Find ⟨σ<sub>${w}</sub>⟩. Give a fraction.`,a:F(n,N2),
  ex:w==='z'?`⟨σ<sub>z</sub>⟩ = |α|<sup>2</sup> − |β|<sup>2</sup> = ${fr(n,N2)}.`:`⟨σ<sub>${w}</sub>⟩ = ${w==='x'?'2 Re':'2 Im'}(α*β), and α*β = ${csN(ab,N2)}, so ⟨σ<sub>${w}</sub>⟩ = ${fr(n,N2)}.`}}],
['commutators,pauli matrices','Commutators of Pauli matrices',()=>{const P=['x','y','z'],i=R(0,2),j=(i+R(1,2))%3,k=3-i-j,sg=(j-i+3)%3===1?1:-1;
  return{q:`[σ<sub>${P[i]}</sub>, σ<sub>${P[j]}</sub>] = <i>c</i> σ<sub>${P[k]}</sub>. Find <i>c</i>.`+RI,a:CL([0,2*sg]),
  ex:`[σ<sub>x</sub>, σ<sub>y</sub>] = 2iσ<sub>z</sub> and cyclic permutations (y, z, x) and (z, x, y); reversing the order flips the sign. Here c = ${sg>0?'':'−'}2i.`}}],
['pauli matrices,spin operators','A Pauli matrix acting on a state',()=>{const s=unit2(),w=pick(['x','y','z']),S={x:SX,y:SY,z:SZ}[w],out=mv(S,s.v),i=R(0,1);
  return{q:`Apply σ<sub>${w}</sub> to the state [${csN(s.v[0],s.N)}, ${csN(s.v[1],s.N)}]. Find component ${i+1} of the result.`+RI,a:CL(out[i],s.N),
  ex:`σ<sub>${w}</sub> = ${showM(S)}, so component ${i+1} is ${csN(out[i],s.N)}. Note that σ<sub>${w}</sub>|ψ⟩ is not the state after a measurement; it is just another vector.`}}]]},

{id:'3.5–3.8',t:'Spin along any direction; the spin-polarization principle',
q:[
['spin operators,measurement disturbance','A common misconception: σ<sub>x</sub>|<i>u</i>⟩ is the state left after measuring σ<sub>x</sub>. In fact σ<sub>x</sub>|<i>u</i>⟩ equals one of the basis states |<i>u</i>⟩ or |<i>d</i>⟩. Which? (type u or d)',{w:['d','down','|d⟩']},'σ<sub>x</sub> = [[0, 1], [1, 0]] swaps the components, so σ<sub>x</sub>|u⟩ = |d⟩. After a real σ<sub>x</sub> measurement the state is |r⟩ or |l⟩, not |d⟩.'],
['spin along any direction,eigenvalues','For the direction <b>n</b> = (3/5, 0, 4/5), list the eigenvalues of σ<sub><i>n</i></sub> = <b>n</b> · <b>σ</b>, separated by commas.',{l:[1,-1],set:1},'σ<sub>n</sub> = [[4/5, 3/5], [3/5, −4/5]]: trace 0 and determinant −16/25 − 9/25 = −1, so the eigenvalues are ±1, as for any direction.']],
g:[
['spin along any direction,spin operators','An entry of n · σ',()=>{const n=pick([[2,1,2,3],[1,2,2,3],[2,-2,1,3],[0,3,4,5],[3,0,4,5],[4,3,0,5],[2,3,6,7],[6,2,3,7]]).map((x,i)=>i<3&&R(0,1)?-x:x),N=n[3];
  return{q:`For the unit vector <b>n</b> = (${fr(n[0],N)}, ${fr(n[1],N)}, ${fr(n[2],N)}), find the entry in row 1, column 2 of σ<sub><i>n</i></sub> = <i>n<sub>x</sub></i>σ<sub>x</sub> + <i>n<sub>y</sub></i>σ<sub>y</sub> + <i>n<sub>z</sub></i>σ<sub>z</sub>.`+RI,a:CL([n[0],-n[1]],N),
  ex:`σ<sub>n</sub> = [[n<sub>z</sub>, n<sub>x</sub> − in<sub>y</sub>], [n<sub>x</sub> + in<sub>y</sub>, −n<sub>z</sub>]], so the entry is ${csN([n[0],-n[1]],N)}.`}}],
['spin along any direction,probability amplitudes','Probability between two directions',()=>{const V=[[2,1,2,3],[1,2,2,3],[2,-2,1,3],[0,0,3,3],[3,0,0,3],[0,3,0,3],[1,-2,2,3]],n=pick(V);let m=pick(V);while(m===n)m=pick(V);const s=R(0,1)?1:-1;
  const dot=s*(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]),p=9+dot;
  return{q:`A spin is prepared with σ = +1 along <b>n</b> = (${n.slice(0,3).map(x=>fr(x,3)).join(', ')}). It is then measured along <b>m</b> = (${m.slice(0,3).map(x=>fr(s*x,3)).join(', ')}). What is the probability of the result +1? Give a fraction.`,a:F(p,18),
  ex:`P(+1) = (1 + <b>n</b> · <b>m</b>)/2, and <b>n</b> · <b>m</b> = ${fr(dot,9)}, so P = ${fr(p,18)}.`}}],
['spin along any direction,eigenvectors','The eigenvector of a tilted spin',()=>{const A=pick([[60,'60°',1/Math.sqrt(3),'1/√3'],[90,'90°',1,'1'],[120,'120°',Math.sqrt(3),'√3'],[180/3*2.5,'150°',2+Math.sqrt(3),'2 + √3'],[30,'30°',2-Math.sqrt(3),'2 − √3']]);
  return{q:`<b>n</b> lies in the x–z plane at ${A[1]} from the z axis. The eigenvector of σ<sub><i>n</i></sub> with eigenvalue +1 is [α, β] with α, β real and positive. Find β/α (an exact form such as 1/sqrt(3) is fine).`,a:{n:A[2],show:A[3]},
  ex:`The +1 eigenvector is [cos(θ/2), sin(θ/2)], so β/α = tan(θ/2) = tan(${A[0]/2}°) = ${A[3]}.`}}],
['spin polarization','The spin-polarization principle',()=>{const T=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[2,10,11,15]]),p=[T[0],T[1],T[2]];for(let i=2;i>0;i--){const j=R(0,i);[p[i],p[j]]=[p[j],p[i]]}const N=T[3],sx=p[0]*(R(0,1)?1:-1),sz=p[2]*(R(0,1)?1:-1);
  return{q:`A spin is in a pure state with ⟨σ<sub>x</sub>⟩ = ${fr(sx,N)} and ⟨σ<sub>z</sub>⟩ = ${fr(sz,N)}. What is |⟨σ<sub>y</sub>⟩|? Give a fraction.`,a:F(p[1],N),
  ex:`For any pure state some direction has ⟨σ<sub>n</sub>⟩ = +1, which means ⟨σ<sub>x</sub>⟩<sup>2</sup> + ⟨σ<sub>y</sub>⟩<sup>2</sup> + ⟨σ<sub>z</sub>⟩<sup>2</sup> = 1. So ⟨σ<sub>y</sub>⟩<sup>2</sup> = 1 − ${fr(sx*sx,N*N)} − ${fr(sz*sz,N*N)} = ${fr(p[1]*p[1],N*N)}.`}}]]});
// ---- Lecture 4: Time and change ----
SECS.push(
{id:'4.1–4.4',t:'Unitarity and determinism',
q:[
['unitarity','Two states have ⟨Ψ(0)|Φ(0)⟩ = 0.3. Both evolve for time <i>t</i> by the same <i>U</i>(<i>t</i>). What is ⟨Ψ(<i>t</i>)|Φ(<i>t</i>)⟩?',{n:.3},'Evolution is unitary, and a unitary operator preserves inner products: ⟨Ψ|U<sup>†</sup>U|Φ⟩ = ⟨Ψ|Φ⟩.'],
['determinism,unitarity','Two states start out orthogonal and evolve under the same Hamiltonian. Later, what is the probability that a measurement which tells them apart finds one of them in the other?',{n:0},'Unitary evolution keeps them orthogonal, so distinctions are never lost: this is the quantum form of determinism (the minus-first law).'],
['unitarity,proof','Prove that a unitary operator <i>U</i> preserves inner products: if |Ψ′⟩ = <i>U</i>|Ψ⟩ and |Φ′⟩ = <i>U</i>|Φ⟩, then ⟨Φ′|Ψ′⟩ = ⟨Φ|Ψ⟩.',{proof:[
  'The bra of |Φ′⟩ = U|Φ⟩ is ⟨Φ′| = ⟨Φ|U<sup>†</sup>.',
  'So ⟨Φ′|Ψ′⟩ = ⟨Φ|U<sup>†</sup>U|Ψ⟩.',
  ['U is unitary, which means U<sup>†</sup>U is the identity operator I.',{w:['i','identity','the identity','identity operator','1']},'What is U<sup>†</sup>U for a unitary U?'],
  'Hence ⟨Φ′|Ψ′⟩ = ⟨Φ|I|Ψ⟩ = ⟨Φ|Ψ⟩.']},'In particular U keeps unit vectors unit, so probabilities still add to 1.']],
g:[
['unitarity','Completing a unitary matrix',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17]]),p=T[0]*(R(0,1)?1:-1),q=T[1]*(R(0,1)?1:-1),r=T[2];
  return{q:`The real matrix <i>U</i> = [[${fr(p,r)}, <i>x</i>], [${fr(q,r)}, ${fr(p,r)}]] is unitary. Find <i>x</i>. Give a fraction.`,a:F(-q,r),
  ex:`The columns of a unitary matrix are orthonormal: (${fr(p,r)})x + (${fr(q,r)})(${fr(p,r)}) = 0, so x = ${fr(-q,r)}.`}}],
['unitarity','Is the matrix unitary?',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]),a=T[0],b=T[1]*(R(0,1)?1:-1),N=T[2],k=R(0,2);
  const U=k===0?[[cx(a),cx(b)],[cx(-b),cx(a)]]:k===1?[[cx(a),cx(0,b)],[cx(0,b),cx(a)]]:[[cx(a),cx(b)],[cx(b),cx(a)]];
  const P=mm(dag(U),U),ok=Math.abs(P[0][1][0])+Math.abs(P[0][1][1])<1e-9&&P[0][0][0]===N*N&&P[1][1][0]===N*N;
  return{q:`Is (1/${N}) ${showM(U)} unitary? Answer yes or no.`,a:{w:[ok?'yes':'no']},
  ex:`Check U<sup>†</sup>U: the columns have squared length (${a*a} + ${b*b})/${N*N} = 1, and their inner product is ${cs(P[0][1])}/${N*N}. ${ok?'They are orthonormal, so U is unitary.':'They are not orthogonal, so U is not unitary.'}`}}],
['unitary evolution,hamiltonian','The Hamiltonian from a small time step',()=>{const h=[R(-4,4),R(-3,3),R(-4,4)],w=R(0,2),en=x=>x?`${x<0?'+':'−'} ${Math.abs(x)===1?'':Math.abs(x)}<i>i</i>ε`:'';
  const U=`[[1 ${en(h[0])}, ${h[1]?(h[1]>0?'−':'')+(Math.abs(h[1])===1?'':Math.abs(h[1]))+'<i>i</i>ε':'0'}], [${h[1]?(h[1]>0?'−':'')+(Math.abs(h[1])===1?'':Math.abs(h[1]))+'<i>i</i>ε':'0'}, 1 ${en(h[2])}]]`;
  const lab=['row 1, column 1','row 1, column 2','row 2, column 2'][w];
  return{q:`For a small time step ε (with ħ = 1), <i>U</i>(ε) = <i>I</i> − <i>i</i>ε<i>H</i>. Here <i>U</i>(ε) = ${U.replace(/1  /g,'1 ').replace(/ ,/g,',').replace(/ \]/g,']')}. Find the entry of the Hamiltonian <i>H</i> in ${lab}.`,a:h[w],
  ex:`Compare U(ε) − I with −iεH: each entry of U(ε) − I is −iε times the entry of H, so H<sub>${['11','12','22'][w]}</sub> = ${M(h[w])}. H is Hermitian, as unitarity of U requires.`}}]]},

{id:'4.5–4.8',t:'The Hamiltonian; expectation values and phases',
q:[
['schrodinger equation,hamiltonian','With ħ = 1, the generalized Schrödinger equation reads d|ψ⟩/d<i>t</i> = <i>c</i> <i>H</i>|ψ⟩. Find <i>c</i>.'+RI,{l:[0,-1],show:'0, −1'},'iħ d|ψ⟩/dt = H|ψ⟩, so d|ψ⟩/dt = −(i/ħ)H|ψ⟩, and c = −i when ħ = 1.'],
['hamiltonian','Give the reduced Planck constant ħ in J·s (for example 1.234e-34).',{n:1.0546e-34,tol:.003e-34,show:'1.055 × 10⁻³⁴'},'ħ = h/2π ≈ 1.0546 × 10<sup>−34</sup> J·s. It converts between frequency and energy, E = ħω.'],
['phase factors,expectation values','A state |ψ⟩ has ⟨σ<sub>z</sub>⟩ = 0.28. What is ⟨σ<sub>z</sub>⟩ in the state e<sup>0.7<i>i</i></sup>|ψ⟩?',{n:.28},'⟨ψ|e<sup>−0.7i</sup> σ<sub>z</sub> e<sup>0.7i</sup>|ψ⟩ = ⟨ψ|σ<sub>z</sub>|ψ⟩. Overall phases cancel in every expectation value.']],
g:[
['expectation values','Expectation from probabilities',()=>{const k=R(2,4),v=[...Array(k)].map(()=>R(-5,6));let w=[...Array(k)].map(()=>R(1,5));const T=w.reduce((a,b)=>a+b,0),e=v.reduce((s,x,i)=>s+x*w[i],0);
  return{q:`An observable has eigenvalues ${v.map(M).join(', ')}, found with probabilities ${w.map(x=>fr(x,T)).join(', ')}. What is its expectation value? Give a fraction.`,a:F(e,T),
  ex:`⟨L⟩ = Σ λ<sub>i</sub> P(λ<sub>i</sub>) = ${fr(e,T)}. It is the average over many runs, not a possible single result.`}}],
['energy eigenstates,schrodinger equation','Phase of an energy eigenstate',()=>{const E=R(1,4),k=pick([1,2,3,4,6]),den=4*E;
  // t = kπ/(4E), so E t = kπ/4
  const ang=-k*Math.PI/4;
  return{q:`With ħ = 1, a system starts in an energy eigenstate with <i>E</i> = ${E}. At <i>t</i> = ${k===1?'':k}π/${den}, its state is <i>z</i> times the initial state. Find <i>z</i> to 3 decimal places.`+RI,a:{l:[Math.cos(ang),Math.sin(ang)],tol:2e-3},
  ex:`|ψ(t)⟩ = e<sup>−iEt</sup>|ψ(0)⟩, and Et = ${E} · ${k}π/${den} = ${k}π/4, so z = e<sup>−i${k}π/4</sup> = ${dec(Math.cos(ang),4)} ${Math.sin(ang)<-1e-9?'−':'+'} ${dec(Math.abs(Math.sin(ang)),4)}i.`}}],
['energy eigenstates,expectation values','Energy probabilities do not change',()=>{const s=unit2(),t=R(2,9),w=R(0,1);
  return{q:`A system starts in α|<i>E</i><sub>1</sub>⟩ + β|<i>E</i><sub>2</sub>⟩ with α = ${csN(s.v[0],s.N)} and β = ${csN(s.v[1],s.N)}, where <i>E</i><sub>1</sub> ≠ <i>E</i><sub>2</sub> are energies. At time <i>t</i> = ${t}, what is the probability of measuring the energy <i>E</i><sub>${w+1}</sub>? Give a fraction.`,a:F(abs2(s.v[w]),s.N*s.N),
  ex:`Each amplitude only picks up a phase: α(t) = αe<sup>−iE₁t/ħ</sup>, β(t) = βe<sup>−iE₂t/ħ</sup>. The probabilities stay |${w?'β':'α'}|<sup>2</sup> = ${fr(abs2(s.v[w]),s.N*s.N)}.`}}]]},

{id:'4.9–4.10',t:'Connections to classical mechanics; conservation of energy',
q:[
['conservation of energy,commutators','An observable <i>L</i> commutes with the Hamiltonian: [<i>H</i>, <i>L</i>] = 0. What is d⟨<i>L</i>⟩/d<i>t</i>?',{n:0},'d⟨L⟩/dt = (i/ħ)⟨[H, L]⟩ = 0, so ⟨L⟩ is conserved (and so is every probability for L).'],
['commutators','<i>L</i> and <i>M</i> are Hermitian and [<i>L</i>, <i>M</i>] = <i>iN</i>. Is <i>N</i> Hermitian? Answer yes or no.',{w:['yes']},'[L, M]<sup>†</sup> = [M<sup>†</sup>, L<sup>†</sup>] = [M, L] = −[L, M], so (iN)<sup>†</sup> = −iN<sup>†</sup> = −iN, giving N<sup>†</sup> = N.'],
['ehrenfest equations,proof','Prove that for any observable <i>L</i>, d⟨<i>L</i>⟩/d<i>t</i> = (<i>i</i>/ħ)⟨ψ|[<i>H</i>, <i>L</i>]|ψ⟩.',{proof:[
  'The Schrödinger equation gives d|ψ⟩/dt = −(i/ħ)H|ψ⟩.',
  ['Its Hermitian conjugate, using H<sup>†</sup> = H, is d⟨ψ|/dt = c⟨ψ|H with c = i/ħ.',{l:[0,1],show:'0, 1'},'With ħ = 1, what is c? Give the real and imaginary parts.'],
  'By the product rule, d⟨ψ|L|ψ⟩/dt = (d⟨ψ|/dt)L|ψ⟩ + ⟨ψ|L(d|ψ⟩/dt) = (i/ħ)⟨ψ|HL|ψ⟩ − (i/ħ)⟨ψ|LH|ψ⟩.',
  'So d⟨L⟩/dt = (i/ħ)⟨ψ|HL − LH|ψ⟩ = (i/ħ)⟨[H, L]⟩.']},'With L = H the commutator vanishes, which is conservation of energy. The quantum commutator plays the role of iħ times the Poisson bracket.']],
g:[
['commutators','A commutator of matrices',()=>{const A=[[R(-3,3),R(-3,3)],[0,R(-3,3)]],B=[[R(-3,3),R(-3,3)],[0,R(-3,3)]];A[1][0]=A[0][1];B[1][0]=R(-3,3);
  const cA=A.map(r=>r.map(x=>cx(x))),cB=B.map(r=>r.map(x=>cx(x))),Cm=madd(mm(cA,cB),msc(mm(cB,cA),-1)),i=R(0,1),j=R(0,1);
  return{q:`<i>A</i> = ${showM(cA)} and <i>B</i> = ${showM(cB)}. Find the entry in row ${i+1}, column ${j+1} of [<i>A</i>, <i>B</i>] = <i>AB</i> − <i>BA</i>.`,a:Cm[i][j][0],
  ex:`AB = ${showM(mm(cA,cB))} and BA = ${showM(mm(cB,cA))}, so [A, B] = ${showM(Cm)}.`}}],
['ehrenfest equations,spin precession','Rate of change of a spin component',()=>{const P=['x','y','z'],a=R(0,2),b=(a+R(1,2))%3,c=3-a-b,eps=(b-a+3)%3===1?1:-1,w=R(1,6),s=R(-9,9)/10||.5,d=-w*eps*s;
  return{q:`With ħ = 1, a spin has Hamiltonian <i>H</i> = (ω/2)σ<sub>${P[a]}</sub> with ω = ${w}. At some moment ⟨σ<sub>${P[c]}</sub>⟩ = ${M(s)}. What is d⟨σ<sub>${P[b]}</sub>⟩/d<i>t</i> at that moment?`,a:{n:d,show:dec(d,3)},
  ex:`d⟨σ<sub>${P[b]}</sub>⟩/dt = i⟨[H, σ<sub>${P[b]}</sub>]⟩ = (iω/2)⟨[σ<sub>${P[a]}</sub>, σ<sub>${P[b]}</sub>]⟩ = (iω/2)(${eps>0?'':'−'}2i)⟨σ<sub>${P[c]}</sub>⟩ = ${eps>0?'−':''}ω⟨σ<sub>${P[c]}</sub>⟩ = ${dec(d,3)}.`}}]]},

{id:'4.11–4.14',t:'Spin in a magnetic field; solving the Schrödinger equation',
q:[
['collapse','A spin in the state (3/5)|<i>u</i>⟩ + (4/5)|<i>d</i>⟩ is measured and σ<sub>z</sub> = −1 is found. Which state is it in just afterwards? (type u or d)',{w:['d','down','|d⟩']},'The measurement collapses the state to the eigenvector of the result: |d⟩. The amplitudes before tell only how likely each result was.'],
['spin precession,energy eigenstates','With <i>H</i> = (ħω/2)σ<sub>z</sub>, what is the difference between the two energy levels, in units of ħω?',{n:1},'The eigenvalues of σ<sub>z</sub> are ±1, so E = ±ħω/2, and the gap is ħω: the precession frequency times ħ.']],
g:[
['energy eigenstates,schrodinger equation','Energy levels of a spin in a field',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[6,8,10],[0,2,2],[3,0,3]]),a=T[0]*(R(0,1)?1:-1),b=T[1]*(R(0,1)?1:-1),w=pick(['x','y']);
  return{q:`With ħ = 1, a spin has <i>H</i> = ${a?M(a)+'σ<sub>z</sub>':''}${a&&b?(b<0?' − ':' + ')+Math.abs(b):b?M(b):''}${b?'σ<sub>'+w+'</sub>':''}. List its energy levels, separated by commas.`,a:{l:[T[2],-T[2]],set:1},
  ex:`H = (aσ<sub>z</sub> + bσ<sub>${w}</sub>) = √(a<sup>2</sup> + b<sup>2</sup>) σ<sub>n</sub> for a unit direction n, and σ<sub>n</sub> has eigenvalues ±1. So E = ±√(${a*a} + ${b*b}) = ±${T[2]}.`}}],
['spin precession','Precession of a spin',()=>{const A=pick([[1,3,'π/3'],[1,2,'π/2'],[2,3,'2π/3'],[1,4,'π/4'],[1,1,'π'],[1,6,'π/6']]),w=R(1,5),ph=A[0]*Math.PI/A[1],k=R(0,2);
  const t=`${A[0]===1?'':A[0]}π/${A[1]*w===1?'':A[1]*w}`.replace(/\/$/,'');
  const v=k===0?Math.cos(ph):k===1?Math.sin(ph):(1+Math.cos(ph))/2,lab=k===0?'⟨σ<sub>x</sub>⟩':k===1?'⟨σ<sub>y</sub>⟩':'the probability that σ<sub>x</sub> = +1';
  return{q:`A spin starts in |<i>r</i>⟩ (along +x) with <i>H</i> = (ħω/2)σ<sub>z</sub> and ω = ${w}. Find ${lab} at <i>t</i> = ${t}. Give a decimal to 3 places.`,a:D(v,1.5e-3),
  ex:`|ψ(t)⟩ = (e<sup>−iωt/2</sup>|u⟩ + e<sup>iωt/2</sup>|d⟩)/√2, so ⟨σ<sub>x</sub>⟩ = cos ωt and ⟨σ<sub>y</sub>⟩ = sin ωt: the spin precesses about z. Here ωt = ${A[2]}, giving ${dec(v,4)}${k===2?' = (1 + cos ωt)/2':''}.`}}],
['schrodinger equation,energy eigenstates','The recipe for a Schrödinger ket',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]),N=T[2],a=T[0],b=T[1]*(R(0,1)?1:-1),A=pick([[1,3,'π/3'],[1,2,'π/2'],[2,3,'2π/3'],[1,1,'π'],[1,4,'π/4']]),ph=A[0]*Math.PI/A[1],E1=R(0,2),dE=R(1,3);
  const p=(1+2*a*b/(N*N)*Math.cos(ph))/2;
  return{q:`With ħ = 1, |ψ(0)⟩ = (${fr(a,N)})|<i>E</i><sub>1</sub>⟩ ${b<0?'−':'+'} (${fr(Math.abs(b),N)})|<i>E</i><sub>2</sub>⟩ for energy eigenstates with <i>E</i><sub>1</sub> = ${E1} and <i>E</i><sub>2</sub> = ${E1+dE}. Find the probability that at <i>t</i> = ${A[0]===1?'':A[0]}π/${A[1]*dE===1?'':A[1]*dE}`.replace(/π\/$/,'π')+` the system is found in (|<i>E</i><sub>1</sub>⟩ + |<i>E</i><sub>2</sub>⟩)/√2. Give a decimal to 3 places.`,a:D(p,1.5e-3),
  ex:`Each amplitude gets its own phase: |ψ(t)⟩ = αe<sup>−iE₁t</sup>|E₁⟩ + βe<sup>−iE₂t</sup>|E₂⟩. The probability is |αe<sup>−iE₁t</sup> + βe<sup>−iE₂t</sup>|<sup>2</sup>/2 = (1 + 2αβ cos((E₂ − E₁)t))/2, with (E₂ − E₁)t = ${A[2]}: ${dec(p,4)}.`}}],
['spin precession','Period of precession',()=>{const f=R(2,40)*5,w=2*Math.PI*f;
  return{q:`A spin in a magnetic field has <i>H</i> = (ħω/2)σ<sub>z</sub> with ω = ${(w).toFixed(1)} rad/s. How long does ⟨σ<sub>x</sub>⟩ take to return to its starting value, in seconds? Give a decimal.`,a:P(2*Math.PI/+w.toFixed(1),.005),
  ex:`⟨σ<sub>x</sub>⟩ and ⟨σ<sub>y</sub>⟩ rotate at angular frequency ω, so the period is 2π/ω = ${dec(2*Math.PI/+w.toFixed(1),5)} s.`}}]]});

// ---- Lecture 5: Uncertainty and time dependence ----
SECS.push(
{id:'5.1–5.2',t:'Complete sets of commuting variables; measurement',
q:[
['commuting observables,wave functions','σ<sub>z</sub> of spin 1 and σ<sub>z</sub> of spin 2 together form a complete set of commuting variables for two spins. How many basis states do their joint eigenvectors give?',{n:4},'Each has 2 values, so the joint labels (+,+), (+,−), (−,+), (−,−) give 4 orthonormal basis states.'],
['wave functions,normalization','A wave function on a complete set of commuting variables is ψ(<i>a</i>, <i>b</i>) = ⟨<i>a</i>, <i>b</i>|Ψ⟩. What is Σ<sub><i>a</i>,<i>b</i></sub> ψ*(<i>a</i>, <i>b</i>)ψ(<i>a</i>, <i>b</i>)?',{n:1},'It is ⟨Ψ|Ψ⟩ written out in the basis: total probability 1.'],
['degeneracy,commuting observables','<i>L</i> = diag(1, 1, 3) on a 3-dimensional space. How many independent eigenvectors does <i>L</i> have with eigenvalue 1?',{n:2},'The eigenvalue 1 is degenerate: every vector in the plane of the first two basis vectors has it. A second observable that commutes with L is needed to label those states.']],
g:[
['commuting observables,commutators','Do two observables commute?',()=>{const a=R(-3,3),b=R(1,3)*(R(0,1)?1:-1),c=R(-3,3),k=R(0,1);let B;
  if(k){const p=R(-2,2)||1,q=R(-3,3);B=[[p*a+q,p*b],[p*b,p*c+q]]}else{B=[[R(-3,3),R(-3,3)],[0,R(-3,3)]];B[1][0]=B[0][1]}
  const A=[[a,b],[b,c]],cA=A.map(r=>r.map(x=>cx(x))),cB=B.map(r=>r.map(x=>cx(x))),Cm=madd(mm(cA,cB),msc(mm(cB,cA),-1)),z=Cm.flat().every(x=>Math.abs(x[0])<1e-9);
  return{q:`Do the observables <i>A</i> = ${showM(cA)} and <i>B</i> = ${showM(cB)} commute? Answer yes or no.`,a:{w:[z?'yes':'no']},
  ex:`AB − BA = ${showM(Cm)}. ${z?'It is zero, so they commute and share a basis of eigenvectors: both can be known at once.':'It is not zero, so they have no common eigenbasis.'}`}}],
['wave functions,probability amplitudes','Probability from a two-variable wave function',()=>{const T=pick([[1,2,2,4,5],[2,4,5,6,9],[1,1,3,5,6],[1,4,4,4,7],[2,3,6,0,7],[1,2,2,0,3]]),N=T[4],c=T.slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[c[i],c[j]]=[c[j],c[i]]}const v=c.map(x=>R(0,1)?-x:x),w=R(0,1);
  const p=w?v[0]**2+v[1]**2:v[0]**2+v[2]**2;
  return{q:`Two spins have the wave function ψ(+,+) = ${fr(v[0],N)}, ψ(+,−) = ${fr(v[1],N)}, ψ(−,+) = ${fr(v[2],N)}, ψ(−,−) = ${fr(v[3],N)}, where ψ(<i>a</i>, <i>b</i>) has <i>a</i> for spin 1 and <i>b</i> for spin 2. What is the probability that spin ${w?1:2} is found +1? Give a fraction.`,a:F(p,N*N),
  ex:`Add |ψ|<sup>2</sup> over the other spin's values: ${w?'ψ(+,+)² + ψ(+,−)²':'ψ(+,+)² + ψ(−,+)²'} = ${fr(p,N*N)}.`}}],
['measurement,probability amplitudes','Two measurements in a row',()=>{const s=unit2(),k=R(0,1),p=abs2(s.v[k]);
  return{q:`A spin in the state [${csN(s.v[0],s.N)}, ${csN(s.v[1],s.N)}] has σ<sub>z</sub> measured twice in quick succession. What is the probability that both results are ${k?'−1':'+1'}? Give a fraction.`,a:F(p,s.N*s.N),
  ex:`The first measurement gives ${k?'−1':'+1'} with probability ${fr(p,s.N*s.N)} and leaves the spin in |${k?'d':'u'}⟩; the second then repeats it with certainty.`}}]]},

{id:'5.3–5.7',t:'The uncertainty principle and the Cauchy–Schwarz inequality',
q:[
['uncertainty principle','No state has both position and momentum sharply defined. With ħ = 1, a particle has Δ<i>x</i> = 0.5. What is the smallest Δ<i>p</i> it can have?',{n:1},'ΔxΔp ≥ ħ/2, so Δp ≥ 1/(2 · 0.5) = 1. This limits the states themselves, whatever the instrument.','qum-vgqiol'],
['uncertainty principle,variance','For the spin state |<i>u</i>⟩, give Δσ<sub>x</sub> · Δσ<sub>y</sub> and the lower bound ½|⟨[σ<sub>x</sub>, σ<sub>y</sub>]⟩|, separated by commas.',{l:[1,1]},'⟨σ<sub>x</sub>⟩ = ⟨σ<sub>y</sub>⟩ = 0 and σ<sup>2</sup> = I, so each Δ = 1. The bound is ½|⟨2iσ<sub>z</sub>⟩| = |⟨σ<sub>z</sub>⟩| = 1: the inequality holds with equality.'],
['cauchy-schwarz,proof','Prove the triangle inequality |<i>X</i> + <i>Y</i>| ≤ |<i>X</i>| + |<i>Y</i>| for vectors in a complex inner product space, using the Cauchy–Schwarz inequality |⟨<i>X</i>|<i>Y</i>⟩| ≤ |<i>X</i>||<i>Y</i>|.',{proof:[
  ['Expand: |X + Y|<sup>2</sup> = ⟨X|X⟩ + ⟨Y|Y⟩ + ⟨X|Y⟩ + ⟨Y|X⟩ = |X|<sup>2</sup> + |Y|<sup>2</sup> + k Re⟨X|Y⟩.',{n:2},'What is k?'],
  'For any complex number, Re z ≤ |z|, so Re⟨X|Y⟩ ≤ |⟨X|Y⟩|.',
  'By Cauchy–Schwarz, |⟨X|Y⟩| ≤ |X||Y|, so |X + Y|<sup>2</sup> ≤ |X|<sup>2</sup> + |Y|<sup>2</sup> + 2|X||Y| = (|X| + |Y|)<sup>2</sup>.',
  'Both sides are lengths, so taking square roots gives |X + Y| ≤ |X| + |Y|.']},'The same expansion, applied to the vectors (A − ⟨A⟩)|ψ⟩ and i(B − ⟨B⟩)|ψ⟩, gives the general uncertainty principle.']],
g:[
['variance,uncertainty principle','Uncertainty of σz',()=>{const s=unit2(),n=abs2(s.v[0])-abs2(s.v[1]),N4=s.N**4;
  return{q:`A spin is in the state [${csN(s.v[0],s.N)}, ${csN(s.v[1],s.N)}]. Find (Δσ<sub>z</sub>)<sup>2</sup> = ⟨σ<sub>z</sub><sup>2</sup>⟩ − ⟨σ<sub>z</sub>⟩<sup>2</sup>. Give a fraction.`,a:F(N4-n*n,N4),
  ex:`σ<sub>z</sub><sup>2</sup> = I, so ⟨σ<sub>z</sub><sup>2</sup>⟩ = 1; ⟨σ<sub>z</sub>⟩ = ${fr(n,s.N*s.N)}, so (Δσ<sub>z</sub>)<sup>2</sup> = 1 − ${fr(n*n,N4)} = ${fr(N4-n*n,N4)}.`}}],
['uncertainty principle,commutators','The uncertainty bound for two spin components',()=>{const s=unit2(),[a,b]=s.v,P=['x','y','z'],i=R(0,2),j=(i+1)%3,c=3-i-j,ab=cmul(conj(a),b),ex={x:2*ab[0],y:2*ab[1],z:abs2(a)-abs2(b)}[P[c]];
  return{q:`For the spin state [${csN(a,s.N)}, ${csN(b,s.N)}], find the lower bound ½|⟨[σ<sub>${P[i]}</sub>, σ<sub>${P[j]}</sub>]⟩| on Δσ<sub>${P[i]}</sub>Δσ<sub>${P[j]}</sub>. Give a fraction.`,a:F(Math.abs(ex),s.N*s.N),
  ex:`[σ<sub>${P[i]}</sub>, σ<sub>${P[j]}</sub>] = 2iσ<sub>${P[c]}</sub>, so the bound is |⟨σ<sub>${P[c]}</sub>⟩| = ${fr(Math.abs(ex),s.N*s.N)}.`}}],
['cauchy-schwarz,inner products','Cauchy–Schwarz for two vectors',()=>{const u=[R(-3,3),R(-3,3),R(1,3)],v=[R(-3,3),R(1,3),R(-3,3)],d=u.reduce((s,x,i)=>s+x*v[i],0),nu=u.reduce((s,x)=>s+x*x,0),nv=v.reduce((s,x)=>s+x*x,0);
  return{q:`For the real vectors <i>u</i> = (${u.map(M).join(', ')}) and <i>v</i> = (${v.map(M).join(', ')}), compute ⟨<i>u</i>|<i>v</i>⟩<sup>2</sup>/(⟨<i>u</i>|<i>u</i>⟩⟨<i>v</i>|<i>v</i>⟩). Give a fraction.`,a:F(d*d,nu*nv),
  ex:`⟨u|v⟩ = ${M(d)}, ⟨u|u⟩ = ${nu}, ⟨v|v⟩ = ${nv}: the ratio is ${fr(d*d,nu*nv)}, which is at most 1, as Cauchy–Schwarz says (it is cos² of the angle between them).`}}],
['variance','Variance from probabilities',()=>{const k=R(2,3),v=[...Array(k)].map(()=>R(-4,5)),w=[...Array(k)].map(()=>R(1,4)),T=w.reduce((a,b)=>a+b,0),m1=v.reduce((s,x,i)=>s+x*w[i],0),m2=v.reduce((s,x,i)=>s+x*x*w[i],0);
  return{q:`An observable gives the results ${v.map(M).join(', ')} with probabilities ${w.map(x=>fr(x,T)).join(', ')}. Find (Δ<i>L</i>)<sup>2</sup> = ⟨<i>L</i><sup>2</sup>⟩ − ⟨<i>L</i>⟩<sup>2</sup>. Give a fraction.`,a:F(m2*T-m1*m1,T*T),
  ex:`⟨L⟩ = ${fr(m1,T)} and ⟨L<sup>2</sup>⟩ = ${fr(m2,T)}, so (ΔL)<sup>2</sup> = ${fr(m2,T)} − (${fr(m1,T)})<sup>2</sup> = ${fr(m2*T-m1*m1,T*T)}.`}}]]});

// ---- Lecture 6: Combining systems: entanglement ----
SECS.push(
{id:'6.1–6.3',t:'Tensor products; classical correlation; combining quantum systems',
q:[
['tensor products,orthonormal bases','In the two-spin basis |<i>uu</i>⟩, |<i>ud</i>⟩, |<i>du</i>⟩, |<i>dd</i>⟩, what is ⟨<i>ud</i>|<i>du</i>⟩?',{n:0},'⟨ud|du⟩ = ⟨u|d⟩⟨d|u⟩ = 0. The four product basis states are orthonormal.'],
['classical correlation','Charlie puts a +1 coin in one box and a −1 coin in the other, at random, and gives one box to Alice and one to Bob. Alice opens hers and sees +1. What is the probability that Bob\'s shows −1?',{n:1},'The coins are perfectly anticorrelated. Classically, Alice merely learns what was already there.'],
['product states,tensor products','Alice\'s spin is in (3/5)|<i>u</i>⟩ + (4/5)|<i>d</i>⟩ and Bob\'s is in |<i>r</i>⟩, independently. Find the component of the joint state on |<i>du</i>⟩ (Alice <i>d</i>, Bob <i>u</i>), to 4 decimal places.',{n:4/(5*Math.SQRT2),show:'4/(5√2) ≈ 0.5657'},'The product state\'s components multiply: ⟨d|α⟩⟨u|β⟩ = (4/5)(1/√2) = 0.5657.']],
g:[
['dimension,tensor products','Dimension of a combined system',()=>{const m=R(2,6),n=R(2,6),k=R(0,1),third=R(2,3);
  return k?{q:`Alice's system has a ${m}-dimensional state space and Bob's a ${n}-dimensional one. What is the dimension of the state space of the combined system?`,a:m*n,ex:`The tensor product's basis is all pairs |a b⟩: ${m} × ${n} = ${m*n}. (Classically the state sets would multiply as well, but quantum dimensions multiply, not add.)`}
  :{q:`How many complex components does a state vector of ${third===2?'four':'three'} spins have?`,a:2**(third===2?4:3),ex:`Each spin doubles the dimension: 2<sup>${third===2?4:3}</sup> = ${2**(third===2?4:3)}.`}}],
['classical correlation,correlation','Correlation of two classical variables',()=>{let p=[R(0,5),R(0,5),R(0,5),R(0,5)];if(!p.some(x=>x))p[0]=1;const T=p.reduce((a,b)=>a+b,0);
  const A=p[0]+p[1]-p[2]-p[3],B=p[0]-p[1]+p[2]-p[3],AB=p[0]-p[1]-p[2]+p[3],num=AB*T-A*B;
  return{q:`Two classical variables σ<sub>A</sub>, σ<sub>B</sub> = ±1 have joint probabilities P(+,+) = ${fr(p[0],T)}, P(+,−) = ${fr(p[1],T)}, P(−,+) = ${fr(p[2],T)}, P(−,−) = ${fr(p[3],T)}. Find the correlation ⟨σ<sub>A</sub>σ<sub>B</sub>⟩ − ⟨σ<sub>A</sub>⟩⟨σ<sub>B</sub>⟩. Give a fraction.`,a:F(num,T*T),
  ex:`⟨σ<sub>A</sub>⟩ = ${fr(A,T)}, ⟨σ<sub>B</sub>⟩ = ${fr(B,T)}, ⟨σ<sub>A</sub>σ<sub>B</sub>⟩ = ${fr(AB,T)}. The correlation is ${fr(AB,T)} − (${fr(A,T)})(${fr(B,T)}) = ${fr(num,T*T)}.`}}],
['product states,inner products','Overlap of two product states',()=>{const ks=Object.keys(SIX),a=pick(ks),b=pick(ks),c=pick(ks),d=pick(ks),o1=abs2(inner(ket(a),ket(c))),o2=abs2(inner(ket(b),ket(d))),p=o1*o2;
  return{q:`Find |⟨<i>${a}</i><i>${b}</i>|<i>${c}</i><i>${d}</i>⟩|<sup>2</sup>, where the first letter of each pair is Alice's spin state and the second Bob's (u, d, r, l, i, o as usual). Give a fraction.`,a:F(Math.round(p*4),4),
  ex:`⟨${a}${b}|${c}${d}⟩ = ⟨${a}|${c}⟩⟨${b}|${d}⟩, so the squared modulus is ${fr(Math.round(o1*2),2)} × ${fr(Math.round(o2*2),2)} = ${fr(Math.round(p*4),4)}. (Same state: 1; opposite: 0; different axes: 1/2.)`}}]]},

{id:'6.4–6.6',t:'Two spins; product states; counting parameters',
q:[
['counting parameters,product states','Counting real parameters after normalization and overall phase, a product state of two spins has some number, and a general two-spin state has some number. Give both, separated by commas.',{l:[4,6]},'Each spin alone needs 2 (a direction), so a product state needs 4. A general state has 4 complex components: 8 real numbers, less 1 for normalization and 1 for phase, which is 6. The extra 2 are entanglement.'],
['two spins','Bob\'s spin operator τ<sub>z</sub> acts on |<i>ud</i>⟩ (Alice up, Bob down). τ<sub>z</sub>|<i>ud</i>⟩ = <i>c</i>|<i>ud</i>⟩. Find <i>c</i>.',{n:-1},'τ<sub>z</sub> acts only on Bob\'s label, which is d: eigenvalue −1.'],
['two spins,spin operators','Alice\'s σ<sub>x</sub> acts on |<i>du</i>⟩. Which basis state results? (type two letters, Alice first)',{w:['uu','|uu⟩']},'σ<sub>x</sub> flips Alice\'s spin, d to u, and leaves Bob\'s alone: σ<sub>x</sub>|du⟩ = |uu⟩.']],
g:[
['product states,tensor products','A component of a product state',()=>{const a=unit2(1),b=unit2(1),i=R(0,1),j=R(0,1),num=a.v[i][0]*b.v[j][0];
  return{q:`Alice's spin is in [${csN(a.v[0],a.N)}, ${csN(a.v[1],a.N)}] and Bob's in [${csN(b.v[0],b.N)}, ${csN(b.v[1],b.N)}], as a product state. Find the amplitude ψ<sub>${['u','d'][i]}${['u','d'][j]}</sub> (Alice ${['u','d'][i]}, Bob ${['u','d'][j]}). Give a fraction.`,a:F(num,a.N*b.N),
  ex:`For a product state ψ<sub>ab</sub> = α<sub>a</sub>β<sub>b</sub> = (${fr(a.v[i][0],a.N)})(${fr(b.v[j][0],b.N)}) = ${fr(num,a.N*b.N)}.`}}],
['product states,entanglement','Is the state a product state?',()=>{let v;const k=R(0,1);if(k){const a=[R(-3,3),R(1,3)],b=[R(1,3),R(-3,3)];v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]]}else{v=[R(-3,3),R(-3,3),R(-3,3),R(-3,3)];if(v.every(x=>!x))v[0]=1}
  const prod=v[0]*v[3]===v[1]*v[2];
  return{q:`A two-spin state is proportional to ${v.map((x,i)=>({x,b:['uu','ud','du','dd'][i]})).filter(t=>t.x).map((t,i)=>(i?(t.x<0?' − ':' + '):(t.x<0?'−':''))+(Math.abs(t.x)===1?'':Math.abs(t.x))+'|'+t.b+'⟩').join('')}. Is it a product state? Answer yes or no.`,a:{w:[prod?'yes':'no']},
  ex:`ψ<sub>uu</sub>ψ<sub>dd</sub> = ${M(v[0]*v[3])} and ψ<sub>ud</sub>ψ<sub>du</sub> = ${M(v[1]*v[2])}. A state is a product α<sub>a</sub>β<sub>b</sub> exactly when these are equal${prod?', as here.':'; they differ, so it is entangled.'}`}}],
['product states,expectation values','Correlations in a product state',()=>{const a=unit2(),b=unit2(),za=abs2(a.v[0])-abs2(a.v[1]),zb=abs2(b.v[0])-abs2(b.v[1]);
  return{q:`Alice's spin is in [${csN(a.v[0],a.N)}, ${csN(a.v[1],a.N)}] and Bob's in [${csN(b.v[0],b.N)}, ${csN(b.v[1],b.N)}], as a product state. Find ⟨σ<sub>z</sub>τ<sub>z</sub>⟩. Give a fraction.`,a:F(za*zb,(a.N*b.N)**2),
  ex:`In a product state the expectation of a product factorizes: ⟨σ<sub>z</sub>⟩⟨τ<sub>z</sub>⟩ = (${fr(za,a.N*a.N)})(${fr(zb,b.N*b.N)}) = ${fr(za*zb,(a.N*b.N)**2)}. There is no correlation.`}}]]},

{id:'6.7–6.9',t:'Entangled states; Alice\'s, Bob\'s and composite observables',
q:[
['singlet,entanglement','In the singlet state (|<i>ud</i>⟩ − |<i>du</i>⟩)/√2, give ⟨σ<sub>x</sub>⟩ and ⟨σ<sub>z</sub>τ<sub>z</sub>⟩, separated by commas.',{l:[0,-1]},'Alice\'s spin alone averages to zero along every axis, yet σ<sub>z</sub>τ<sub>z</sub> = −1 with certainty: the spins are always opposite.'],
['composite observables,singlet','List the distinct eigenvalues of σ · τ = σ<sub>x</sub>τ<sub>x</sub> + σ<sub>y</sub>τ<sub>y</sub> + σ<sub>z</sub>τ<sub>z</sub>, separated by commas.',{l:[-3,1],set:1},'The singlet has σ · τ = −3, and the three triplet states have +1.'],
['singlet,entanglement','In the singlet, Alice measures σ<sub>z</sub> and gets +1. What is the probability that Bob then gets τ<sub>z</sub> = +1?',{n:0},'The singlet has no |uu⟩ component. After Alice finds u, the state is |ud⟩ and Bob finds d for certain.'],
['entanglement,spin polarization','In a maximally entangled two-spin state such as the singlet, what is ⟨σ<sub>x</sub>⟩<sup>2</sup> + ⟨σ<sub>y</sub>⟩<sup>2</sup> + ⟨σ<sub>z</sub>⟩<sup>2</sup> for Alice\'s spin?',{n:0},'For a pure single spin the sum is 1. For Alice\'s half of the singlet each average is 0: the state tells everything about the pair and nothing about either spin.']],
g:[
['correlation,entanglement','Correlation in a two-spin state',()=>{const T=pick([[1,2,2,4,5],[2,4,5,6,9],[1,1,3,5,6],[1,4,4,4,7],[2,3,6,0,7],[1,2,2,0,3],[3,4,0,0,5]]),N=T[4],c=T.slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[c[i],c[j]]=[c[j],c[i]]}const v=c.map(x=>R(0,1)?-x:x),sq=v.map(x=>x*x),N2=N*N;
  const sA=sq[0]+sq[1]-sq[2]-sq[3],sB=sq[0]-sq[1]+sq[2]-sq[3],sAB=sq[0]-sq[1]-sq[2]+sq[3],num=sAB*N2-sA*sB;
  return{q:`Two spins are in (${fr(v[0],N)})|<i>uu</i>⟩ ${v[1]<0?'−':'+'} (${fr(Math.abs(v[1]),N)})|<i>ud</i>⟩ ${v[2]<0?'−':'+'} (${fr(Math.abs(v[2]),N)})|<i>du</i>⟩ ${v[3]<0?'−':'+'} (${fr(Math.abs(v[3]),N)})|<i>dd</i>⟩. Find ⟨σ<sub>z</sub>τ<sub>z</sub>⟩ − ⟨σ<sub>z</sub>⟩⟨τ<sub>z</sub>⟩. Give a fraction.`,a:F(num,N2*N2),
  ex:`⟨σ<sub>z</sub>⟩ = ${fr(sA,N2)}, ⟨τ<sub>z</sub>⟩ = ${fr(sB,N2)} and ⟨σ<sub>z</sub>τ<sub>z</sub>⟩ = ${fr(sAB,N2)} (the signs of the squared amplitudes follow the eigenvalues). The correlation is ${fr(num,N2*N2)}${num?'; a nonzero value is a sign of entanglement':''}.`}}],
['singlet,probability amplitudes','Joint results in the singlet',()=>{const t=pick([0,30,45,60,90,120,135,150,180]),c=Math.cos(t*Math.PI/180),k=R(0,1),p=k?(1-c)/4:(1+c)/4;
  return{q:`Two spins are in the singlet. Alice measures along <b>n</b> and Bob along <b>m</b>, at ${t}° to each other. What is the probability that Alice gets +1 and Bob gets ${k?'+1':'−1'}? Give a decimal to 3 places.`,a:D(p,1.5e-3),
  ex:`Alice gets +1 with probability 1/2, after which Bob's spin points along −<b>n</b>. Bob then gets ${k?'+1':'−1'} with probability (1 ${k?'−':'+'} cos ${t}°)/2, so the joint probability is (1 ${k?'−':'+'} cos ${t}°)/4 = ${dec(p,4)}.`}}]]});

// ---- Lecture 7: More on entanglement ----
SECS.push(
{id:'7.1–7.2',t:'Tensor products in component form; outer products',
q:[
['tensor products,eigenvalues','List all four eigenvalues of σ<sub>z</sub> ⊗ σ<sub>x</sub>, with repeats, separated by commas.',{l:[1,1,-1,-1],set:1},'The eigenvalues of A ⊗ B are the products of those of A and B: (±1)(±1) gives 1, 1, −1, −1.'],
['tensor products,pauli matrices','σ<sub>x</sub> ⊗ σ<sub>z</sub> acts on |<i>u</i>⟩ ⊗ |<i>d</i>⟩ and gives <i>c</i>|<i>d</i>⟩ ⊗ |<i>d</i>⟩. Find <i>c</i>.',{n:-1},'(A ⊗ B)(|a⟩ ⊗ |b⟩) = A|a⟩ ⊗ B|b⟩. σ<sub>x</sub>|u⟩ = |d⟩ and σ<sub>z</sub>|d⟩ = −|d⟩.'],
['outer products,projectors','|ψ⟩ is a unit vector and <i>P</i> = |ψ⟩⟨ψ|. Find the trace of <i>P</i>.',{n:1},'Tr |ψ⟩⟨ψ| = ⟨ψ|ψ⟩ = 1. P is the projector onto |ψ⟩: P<sup>2</sup> = P.']],
g:[
['tensor products','An entry of a tensor product matrix',()=>{const A=[[R(-3,3),R(-3,3)],[R(-3,3),R(-3,3)]],B=[[R(-3,3),R(-3,3)],[R(-3,3),R(-3,3)]],r=R(0,3),c=R(0,3),v=A[r>>1][c>>1]*B[r&1][c&1];
  return{q:`<i>A</i> = ${showM(A.map(x=>x.map(y=>cx(y))))} and <i>B</i> = ${showM(B.map(x=>x.map(y=>cx(y))))}. In the basis |<i>uu</i>⟩, |<i>ud</i>⟩, |<i>du</i>⟩, |<i>dd</i>⟩, find the entry of the 4 × 4 matrix <i>A</i> ⊗ <i>B</i> in row ${r+1}, column ${c+1}.`,a:v,
  ex:`(A ⊗ B)<sub>(a b),(a′ b′)</sub> = A<sub>aa′</sub>B<sub>bb′</sub>. Row ${r+1} is (a, b) = (${'ud'[r>>1]}, ${'ud'[r&1]}) and column ${c+1} is (${'ud'[c>>1]}, ${'ud'[c&1]}), so the entry is ${M(A[r>>1][c>>1])} × ${M(B[r&1][c&1])} = ${M(v)}.`}}],
['outer products','An entry of an outer product',()=>{const p=[cx(R(-3,3),R(-2,2)),cx(R(-3,3),R(-2,2))],f=[cx(R(-3,3),R(-2,2)),cx(R(-3,3),R(-2,2))],i=R(0,1),j=R(0,1),e=cmul(p[i],conj(f[j]));
  return{q:`|ψ⟩ = ${showV(p)} and |φ⟩ = ${showV(f)}. Find the entry in row ${i+1}, column ${j+1} of the outer product |ψ⟩⟨φ|.`+RI,a:CL(e),
  ex:`(|ψ⟩⟨φ|)<sub>ij</sub> = ψ<sub>i</sub>φ<sub>j</sub>*: (${cs(p[i])})(${cs(conj(f[j]))}) = ${cs(e)}.`}}],
['projectors,spin along any direction','The projector onto a spin direction',()=>{const n=pick([[2,1,2,3],[1,2,2,3],[2,-2,1,3],[0,3,4,5],[3,0,4,5],[4,3,0,5]]).map((x,i)=>i<3&&R(0,1)?-x:x),N=n[3],w=R(0,1);
  return w?{q:`Find the entry in row 1, column 2 of the projector |+<i>n</i>⟩⟨+<i>n</i>| = (<i>I</i> + <b>n</b> · <b>σ</b>)/2 for <b>n</b> = (${fr(n[0],N)}, ${fr(n[1],N)}, ${fr(n[2],N)}).`+RI,a:CL([n[0],-n[1]],2*N),
    ex:`n · σ has (n<sub>x</sub> − in<sub>y</sub>) in row 1, column 2, and I has 0 there, so the entry is ${csN([n[0],-n[1]],2*N)}.`}
  :{q:`Find the entry in row 1, column 1 of the projector |+<i>n</i>⟩⟨+<i>n</i>| = (<i>I</i> + <b>n</b> · <b>σ</b>)/2 for <b>n</b> = (${fr(n[0],N)}, ${fr(n[1],N)}, ${fr(n[2],N)}). Give a fraction.`,a:F(N+n[2],2*N),
    ex:`(1 + n<sub>z</sub>)/2 = ${fr(N+n[2],2*N)}: the probability that a spin along +n is found up along z.`}}]]},

{id:'7.3–7.6',t:'Density matrices and entanglement',
q:[
['density matrices,purity','Alice\'s half of the singlet has density matrix ρ = <i>I</i>/2. Find Tr(ρ<sup>2</sup>). Give a fraction.',F(1,2),'ρ<sup>2</sup> = I/4, whose trace is 1/2. A pure state would give 1; 1/2 is the smallest possible for a spin, the sign of maximal entanglement.'],
['density matrices,expectation values','A spin has density matrix ρ = [[0.7, 0.2], [0.2, 0.3]]. Give ⟨σ<sub>z</sub>⟩ and ⟨σ<sub>x</sub>⟩ = Tr(ρσ), separated by commas.',{l:[.4,.4]},'Tr(ρσ<sub>z</sub>) = 0.7 − 0.3 = 0.4, and Tr(ρσ<sub>x</sub>) = 0.2 + 0.2 = 0.4.'],
['density matrices,mixed states','List the eigenvalues of the density matrix [[1/2, 1/2], [1/2, 1/2]], separated by commas.',{l:[0,1],set:1},'The eigenvalues of a density matrix are the probabilities of its pure components. Here they are 1 and 0, so ρ = |r⟩⟨r| is a pure state.']],
g:[
['mixed states,density matrices','A mixture of two spin states',()=>{const ks=Object.keys(SIX),a=pick(ks);let b=pick(ks);while(b===a)b=pick(ks);const p=R(1,9),w=pick(['x','y','z']),S={x:SX,y:SY,z:SZ}[w];
  const e1=Math.round(inner(ket(a),mv(S,ket(a)))[0]),e2=Math.round(inner(ket(b),mv(S,ket(b)))[0]),num=p*e1+(10-p)*e2;
  return{q:`A spin is prepared in |${a}⟩ with probability ${p/10} and in |${b}⟩ with probability ${(10-p)/10}. Find ⟨σ<sub>${w}</sub>⟩ = Tr(ρσ<sub>${w}</sub>). Give a decimal or a fraction.`,a:F(num,10),
  ex:`ρ = ${p/10}|${a}⟩⟨${a}| + ${(10-p)/10}|${b}⟩⟨${b}|, so Tr(ρσ<sub>${w}</sub>) = ${p/10} · ${M(e1)} + ${(10-p)/10} · ${M(e2)} = ${dec(num/10,2)}.`}}],
['purity,mixed states','Purity of a mixture',()=>{const ks=Object.keys(SIX),a=pick(ks);let b=pick(ks);while(b===a)b=pick(ks);const p=R(1,4),q=4-p,o=Math.round(abs2(inner(ket(a),ket(b)))*2),num=2*(p*p+q*q)+2*p*q*o;
  return{q:`A spin is in |${a}⟩ with probability ${fr(p,4)} and in |${b}⟩ with probability ${fr(q,4)}. Find Tr(ρ<sup>2</sup>). Give a fraction.`,a:F(num,32),
  ex:`Tr(ρ<sup>2</sup>) = p<sup>2</sup> + q<sup>2</sup> + 2pq|⟨${a}|${b}⟩|<sup>2</sup> = ${fr(p*p,16)} + ${fr(q*q,16)} + 2 · ${fr(p*q,16)} · ${fr(o,2)} = ${fr(num,32)}. It is 1 only for a pure state.`}}],
['density matrices,entanglement','Alice\'s density matrix',()=>{const T=pick([[1,2,2,4,5],[2,4,5,6,9],[1,1,3,5,6],[1,4,4,4,7],[2,3,6,0,7],[1,2,2,0,3]]),N=T[4],c=T.slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[c[i],c[j]]=[c[j],c[i]]}const v=c.map(x=>R(0,1)?-x:x),[a,b,cc,d]=v,N2=N*N,k=R(0,2);
  const r11=a*a+b*b,r12=a*cc+b*d,r22=cc*cc+d*d,pur=r11*r11+r22*r22+2*r12*r12;
  const lab=['the entry in row 1, column 1 of ρ<sub>A</sub>','the entry in row 1, column 2 of ρ<sub>A</sub>','Tr(ρ<sub>A</sub><sup>2</sup>)'][k];
  return{q:`Two spins are in (${fr(a,N)})|<i>uu</i>⟩ ${b<0?'−':'+'} (${fr(Math.abs(b),N)})|<i>ud</i>⟩ ${cc<0?'−':'+'} (${fr(Math.abs(cc),N)})|<i>du</i>⟩ ${d<0?'−':'+'} (${fr(Math.abs(d),N)})|<i>dd</i>⟩ (Alice's label first). Find ${lab}, for Alice's density matrix ρ<sub>A</sub>. Give a fraction.`,a:k===2?F(pur,N2*N2):F(k?r12:r11,N2),
  ex:`ρ<sub>A</sub>(a, a′) = Σ<sub>b</sub> ψ(a, b)ψ*(a′, b): ρ<sub>A</sub> = [[${fr(r11,N2)}, ${fr(r12,N2)}], [${fr(r12,N2)}, ${fr(r22,N2)}]]${k===2?`, and Tr(ρ<sub>A</sub><sup>2</sup>) = ${fr(pur,N2*N2)}`:''}.`}}]]},

{id:'7.7–7.11',t:'Tests for entanglement; measurement; locality and Bell',
q:[
['bell theorem,locality','Experiments violate Bell inequalities, so nature is not describable by local hidden variables. In the CHSH form, any local hidden-variable theory keeps |<i>S</i>| at or below what number?',{n:2},'S = E(a, b) − E(a, b′) + E(a′, b) + E(a′, b′). With predetermined ±1 values each run gives ±2, so the average is at most 2 in size. Quantum mechanics reaches 2√2, and entanglement still sends no signals.','qum-welmyq'],
['bell theorem,singlet','For the singlet, the correlation along directions at angle θ is <i>E</i> = −cos θ. Alice uses <i>a</i> = 0° or <i>a</i>′ = 90°, Bob <i>b</i> = 45° or <i>b</i>′ = 135°. Find |<i>S</i>| = |<i>E</i>(<i>a</i>, <i>b</i>) − <i>E</i>(<i>a</i>, <i>b</i>′) + <i>E</i>(<i>a</i>′, <i>b</i>) + <i>E</i>(<i>a</i>′, <i>b</i>′)|, to 3 decimal places.',D(2*Math.SQRT2,1.5e-3),'The angles are 45°, 135°, 45° and 45°: S = −0.7071 − 0.7071 − 0.7071 − 0.7071 = −2√2, so |S| = 2.828, above the local bound 2.'],
['locality,singlet','Bob measures τ<sub>x</sub> on his half of the singlet, far from Alice. What is now the probability that Alice finds σ<sub>z</sub> = +1? Give a fraction.',F(1,2),'Alice\'s density matrix is I/2 whatever Bob does, so her statistics cannot change: no signal goes from Bob to Alice.'],
['measurement,purity','An apparatus measures a spin in (3/5)|<i>u</i>⟩ + (4/5)|<i>d</i>⟩, leaving the pair in (3/5)|<i>u</i>, <i>b</i><sub>+</sub>⟩ + (4/5)|<i>d</i>, <i>b</i><sub>−</sub>⟩ with orthogonal apparatus states. Find Tr(ρ<sup>2</sup>) for the spin alone. Give a fraction.',F(337,625),'The spin is now entangled with the apparatus: ρ = diag(9/25, 16/25), and Tr ρ<sup>2</sup> = 81/625 + 256/625 = 337/625.']],
g:[
['entanglement tests,purity','The density-matrix test for entanglement',()=>{const A=pick([[1,6,'π/6'],[1,4,'π/4'],[1,3,'π/3'],[1,8,'π/8'],[1,12,'π/12'],[1,2,'π/2']]),th=A[0]*Math.PI/A[1],p=Math.cos(th)**4+Math.sin(th)**4;
  return{q:`Two spins are in cos θ|<i>ud</i>⟩ − sin θ|<i>du</i>⟩ with θ = ${A[2]}. Find Tr(ρ<sub>A</sub><sup>2</sup>) for Alice's density matrix, to 3 decimal places.`,a:D(p,1.5e-3),
  ex:`ρ<sub>A</sub> = diag(cos<sup>2</sup>θ, sin<sup>2</sup>θ), so Tr ρ<sub>A</sub><sup>2</sup> = cos<sup>4</sup>θ + sin<sup>4</sup>θ = ${dec(p,4)}. ${p>1-1e-9?'This is 1: a product state.':'Less than 1 means entangled; 1/2 is maximal.'}`}}],
['entanglement tests,singlet','Singlet correlation between two directions',()=>{const t=pick([0,30,45,60,90,120,135,150,180]),c=-Math.cos(t*Math.PI/180);
  return{q:`Two spins are in the singlet. Alice measures σ<sub><i>n</i></sub> and Bob τ<sub><i>m</i></sub>, with <b>n</b> and <b>m</b> at ${t}°. Find ⟨σ<sub><i>n</i></sub>τ<sub><i>m</i></sub>⟩, to 3 decimal places.`,a:D(c,1.5e-3),
  ex:`For the singlet ⟨σ<sub>n</sub>τ<sub>m</sub>⟩ = −<b>n</b> · <b>m</b> = −cos ${t}° = ${dec(c,4)}, while ⟨σ<sub>n</sub>⟩ = ⟨τ<sub>m</sub>⟩ = 0: the correlation is entirely entanglement.`}}]]});
// ---- Lecture 8: Particles and waves ----
SECS.push(
{id:'8.1',t:'Mathematical interlude: working with continuous functions',
q:[
['hermitian operators,wave functions','Is the operator d/d<i>x</i> Hermitian on wave functions that vanish at infinity? Answer yes or no.',{w:['no']},'Integration by parts gives ⟨ψ|D|φ⟩ = −⟨Dψ|φ⟩: D is anti-Hermitian. Multiplying by −i makes it Hermitian, which is why momentum is −iħ d/dx.']],
g:[
['normalization,wave functions','Normalizing a wave function',()=>{const k=R(0,1);if(k){const L=R(1,3);return{q:`Find |<i>A</i>|<sup>2</sup> so that ψ(<i>x</i>) = <i>A</i><i>x</i>(${L} − <i>x</i>) for 0 ≤ <i>x</i> ≤ ${L} (and 0 elsewhere) is normalized. Give a fraction.`,a:F(30,L**5),
    ex:`∫<sub>0</sub><sup>L</sup> x<sup>2</sup>(L − x)<sup>2</sup> dx = L<sup>5</sup>/30, so |A|<sup>2</sup> = 30/L<sup>5</sup> = ${fr(30,L**5)}.`}}
  const a=R(1,5);return{q:`Find |<i>A</i>|<sup>2</sup> so that ψ(<i>x</i>) = <i>A</i>e<sup>−${a===1?'':a}|<i>x</i>|</sup> is normalized on the whole line.`,a,ex:`∫ e<sup>−2a|x|</sup> dx = 2 · 1/(2a) = 1/a, so |A|<sup>2</sup> = a = ${a}.`}}],
['wave functions,infinite square well','Probability in part of a box',()=>{const n=R(1,3),k=pick([2,3,4,6]),p=1/k-Math.sin(2*n*Math.PI/k)/(2*n*Math.PI);
  return{q:`A particle in a box 0 ≤ <i>x</i> ≤ <i>L</i> has ψ(<i>x</i>) = √(2/<i>L</i>) sin(${n===1?'':n}π<i>x</i>/<i>L</i>). Find the probability that it is found between 0 and <i>L</i>/${k}, to 3 decimal places.`,a:D(p,1.5e-3),
  ex:`P = (2/L)∫<sub>0</sub><sup>L/${k}</sup> sin<sup>2</sup>(${n}πx/L) dx = 1/${k} − sin(${2*n}π/${k})/(${2*n}π) = ${dec(p,4)}.`}}],
['normalization,wave functions','Normalizing a Gaussian',()=>{const s=pick([[1,'1'],[2,'2'],[3,'3'],[.5,'1/2']]),v=1/(s[0]*Math.sqrt(Math.PI));
  return{q:`Find |<i>A</i>|<sup>2</sup> so that ψ(<i>x</i>) = <i>A</i>e<sup>−<i>x</i><sup>2</sup>/(2<i>s</i><sup>2</sup>)</sup> with <i>s</i> = ${s[1]} is normalized, to 4 decimal places.`,a:D(v,6e-4),
  ex:`|ψ|<sup>2</sup> = |A|<sup>2</sup>e<sup>−x²/s²</sup>, and ∫ e<sup>−x²/s²</sup> dx = s√π. So |A|<sup>2</sup> = 1/(s√π) = ${dec(v,5)}.`}}],
['dirac delta','Integrating against a delta function',()=>{const a=R(-3,3),c=[R(-3,3),R(-4,4),R(-5,5)],p=MATH.poly(c),v=c[0]*a*a+c[1]*a+c[2];
  return{q:`Evaluate ∫<sub>−∞</sub><sup>∞</sup> δ(<i>x</i> ${a<0?'+':'−'} ${Math.abs(a)}) (${p.s}) d<i>x</i>.`,a:v,ex:`The delta function picks out the value at x = ${M(a)}: ${M(v)}. δ(x − a) is the position eigenvector with eigenvalue a.`}}],
['wave functions,expectation values','Moments of a uniform wave function',()=>{const L=R(1,6),k=R(0,2);const [lab,p,q]=[['⟨<i>x</i>⟩',L,2],['⟨<i>x</i><sup>2</sup>⟩',L*L,3],['(Δ<i>x</i>)<sup>2</sup>',L*L,12]][k];
  return{q:`ψ(<i>x</i>) = 1/√${L} for 0 ≤ <i>x</i> ≤ ${L} and 0 elsewhere. Find ${lab}. Give a fraction.`,a:F(p,q),
  ex:`⟨x⟩ = L/2 and ⟨x<sup>2</sup>⟩ = (1/L)∫<sub>0</sub><sup>L</sup> x<sup>2</sup>dx = L<sup>2</sup>/3, so (Δx)<sup>2</sup> = L<sup>2</sup>/3 − L<sup>2</sup>/4 = L<sup>2</sup>/12. Here ${fr(p,q)}.`}}]]},

{id:'8.2',t:'The state of a particle: position and momentum eigenvectors',
q:[
['position operator,eigenvectors','The position operator <i>X</i> multiplies a wave function by <i>x</i>. <i>X</i> δ(<i>x</i> − 2.5) = λ δ(<i>x</i> − 2.5). Find λ.',{n:2.5},'xδ(x − 2.5) = 2.5 δ(x − 2.5), since the delta function vanishes everywhere else. Position eigenvectors are delta functions.'],
['momentum operator,normalization','Is the momentum eigenfunction e<sup><i>ikx</i></sup> a normalizable state on the whole line? Answer yes or no.',{w:['no']},'|e<sup>ikx</sup>|<sup>2</sup> = 1 everywhere, so its integral diverges. Like δ(x − a), it is an idealized basis vector; real states are superpositions.'],
['momentum operator,expectation values','With ħ = 1, ψ(<i>x</i>) = (2/π)<sup>1/4</sup>e<sup>−<i>x</i><sup>2</sup></sup>e<sup>5<i>ix</i></sup>. Find ⟨<i>p</i>⟩.',{n:5},'For ψ = φ(x)e<sup>ikx</sup> with φ real and normalized, ⟨p⟩ = −i∫φφ′dx + k = 0 + k, since ∫φφ′ dx = [φ²/2] = 0.']],
g:[
['momentum operator,de broglie wavelength','Momentum and wavelength of a plane wave',()=>{const k=R(1,9)*(R(0,1)?1:-1),w=R(0,1);
  return w?{q:`With ħ = 1, the momentum operator −<i>i</i> d/d<i>x</i> acts on e<sup>${k<0?'−':''}${Math.abs(k)===1?'':Math.abs(k)}<i>ix</i></sup>. Find its eigenvalue.`,a:k,ex:`−i d/dx e<sup>ikx</sup> = −i(ik)e<sup>ikx</sup> = k e<sup>ikx</sup>, so p = ħk = ${M(k)}.`}
  :{q:`A wave function is e<sup>${k<0?'−':''}${Math.abs(k)===1?'':Math.abs(k)}<i>ix</i></sup> (<i>x</i> in nm). What is its wavelength, in nm? Give a decimal to 3 places.`,a:D(2*Math.PI/Math.abs(k),1.5e-3),ex:`λ = 2π/|k| = 2π/${Math.abs(k)} = ${dec(2*Math.PI/Math.abs(k),4)} nm, and p = h/λ = ħk.`}}],
['de broglie wavelength','de Broglie wavelength of an electron',()=>{const E=pick([1,2,4,5,10,20,50,100,150,500,1000]),l=1239.84/Math.sqrt(2*510999*E);
  return{q:`Find the de Broglie wavelength of an electron with kinetic energy ${E} eV, in nm. (Use <i>hc</i> = 1240 eV·nm and <i>m</i><sub>e</sub><i>c</i><sup>2</sup> = 511 keV.)`,a:P(l,.01),
  ex:`p = √(2mE), so λ = h/p = hc/√(2mc<sup>2</sup>E) = 1240/√(2 · 511000 · ${E}) = ${dec(l,4)} nm.`}}],
['momentum operator','The momentum operator on a power of x',()=>{const n=R(2,6);
  return{q:`With ħ = 1, (−<i>i</i> d/d<i>x</i>)<i>x</i><sup>${n}</sup> = <i>c</i> <i>x</i><sup>${n-1}</sup>. Find <i>c</i>.`+RI,a:CL([0,-n]),ex:`d/dx x<sup>${n}</sup> = ${n}x<sup>${n-1}</sup>, so c = −${n}i. A power of x is not a momentum eigenfunction.`}}]]},

{id:'8.3–8.5',t:'The momentum basis, commutators and the Heisenberg uncertainty principle',
q:[
['canonical commutator','[<i>X</i>, <i>P</i>] = <i>c</i>ħ. Find <i>c</i>.'+RI,{l:[0,1],show:'0, 1'},'[X, P]ψ = −iħ(xψ′ − (xψ)′) = iħψ. So c = i.'],
['canonical commutator','With ħ = 1, [<i>P</i>, e<sup>2<i>X</i></sup>] = <i>c</i> e<sup>2<i>X</i></sup>. Find <i>c</i>.'+RI,{l:[0,-2],show:'0, −2'},'[P, f(X)] = −iħ f′(X), and the derivative of e<sup>2x</sup> is 2e<sup>2x</sup>, so c = −2i.'],
['poisson brackets,canonical commutator','In classical mechanics, what is the Poisson bracket {<i>x</i>, <i>p</i>}?',{n:1},'{x, p} = ∂x/∂x ∂p/∂p − ∂x/∂p ∂p/∂x = 1. Quantizing replaces it by [X, P]/(iħ).']],
g:[
['canonical commutator,commutators','Commutator of a power of X with P',()=>{const n=R(2,5);
  return{q:`With ħ = 1, [<i>X</i><sup>${n}</sup>, <i>P</i>] = <i>c</i> <i>X</i><sup>${n-1}</sup>. Find <i>c</i>.`+RI,a:CL([0,n]),ex:`[X<sup>n</sup>, P] = iħ n X<sup>n−1</sup> (apply it to a test function, or use [AB, P] = A[B, P] + [A, P]B). So c = ${n}i.`}}],
['heisenberg uncertainty','Minimum spread in velocity',()=>{const k=R(0,1);if(k){const dx=pick([.1,.2,.5,1,2]),v=1.05457e-34/(2*9.10938e-31*dx*1e-9)/1000;
    return{q:`An electron is localized to Δ<i>x</i> = ${dx} nm. Using Δ<i>x</i>Δ<i>p</i> ≥ ħ/2, find the smallest possible Δ<i>v</i>, in km/s. (ħ = 1.055 × 10<sup>−34</sup> J·s, <i>m</i><sub>e</sub> = 9.11 × 10<sup>−31</sup> kg.)`,a:P(v,.01),ex:`Δv = ħ/(2mΔx) = 1.055 × 10<sup>−34</sup>/(2 · 9.11 × 10<sup>−31</sup> · ${dx} × 10<sup>−9</sup>) = ${dec(v,1)} km/s.`}}
  const dx=pick([1,2,5,10]),v=1.05457e-34/(2*1.67262e-27*dx*1e-15)/1e6;
  return{q:`A proton is localized to Δ<i>x</i> = ${dx} fm, about the size of a nucleus. Using Δ<i>x</i>Δ<i>p</i> ≥ ħ/2, find the smallest possible Δ<i>v</i>, in units of 10<sup>6</sup> m/s. (ħ = 1.055 × 10<sup>−34</sup> J·s, <i>m</i><sub>p</sub> = 1.673 × 10<sup>−27</sup> kg.)`,a:P(v,.01),ex:`Δv = ħ/(2mΔx) = 1.055 × 10<sup>−34</sup>/(2 · 1.673 × 10<sup>−27</sup> · ${dx} × 10<sup>−15</sup>) = ${dec(v,2)} × 10<sup>6</sup> m/s, a tenth of the speed of light for 1 fm.`}}],
['heisenberg uncertainty,fourier transforms','Momentum spread of a Gaussian',()=>{const s=pick([[1,1,'1'],[1,2,'1/2'],[2,1,'2'],[3,1,'3'],[1,4,'1/4'],[5,1,'5']]);
  return{q:`With ħ = 1, ψ(<i>x</i>) ∝ e<sup>−<i>x</i><sup>2</sup>/(4σ<sup>2</sup>)</sup> with σ = ${s[2]}, so that Δ<i>x</i> = σ. Its Fourier transform is again a Gaussian. Find Δ<i>p</i>. Give a fraction.`,a:F(s[1],2*s[0]),
  ex:`The Fourier transform is ∝ e<sup>−σ²p²</sup>, so Δp = 1/(2σ) = ${fr(s[1],2*s[0])}. ΔxΔp = 1/2: a Gaussian has the least uncertainty possible.`}}]]});

// ---- Lecture 9: Particle dynamics ----
SECS.push(
{id:'9.1–9.3',t:'Free particles and the time-independent Schrödinger equation',
q:[
['free particle','For a toy Hamiltonian <i>H</i> = <i>cP</i>, every wave function moves rigidly: ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i> − <i>ct</i>, 0). With <i>c</i> = 2 m/s, how far has the peak moved after 3 s, in metres?',{n:6},'Every momentum component has the same velocity c, so the packet moves without spreading: 2 × 3 = 6 m.'],
['free particle,energy eigenstates','For a nonrelativistic free particle, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. What is the ratio of the group velocity dω/d<i>k</i> to the phase velocity ω/<i>k</i>?',{n:2},'dω/dk = ħk/m and ω/k = ħk/2m. The packet moves at the group velocity p/m, the classical velocity.']],
g:[
['infinite square well,energy eigenstates','Particle in a box',()=>{let n=R(2,6),e=R(1,5);return{q:`In a box, the ground state energy is ${e} eV. What is the energy of level <i>n</i> = ${n}, in eV?`,a:n*n*e,ex:`Energies go as n<sup>2</sup>: ${n*n} × ${e} = ${n*n*e} eV.`}}],
['infinite square well,de broglie wavelength','Electron in an infinite well',()=>{const L=pick([.2,.3,.5,1,2]),k=R(0,1),n=R(1,4),E1=.37603/(L*L);
  if(k)return{q:`An electron is in an infinite square well of width ${L} nm. Find the energy of level <i>n</i> = ${n}, in eV. (<i>E<sub>n</sub></i> = <i>n</i><sup>2</sup><i>h</i><sup>2</sup>/8<i>mL</i><sup>2</sup>; <i>h</i><sup>2</sup>/8<i>m</i><sub>e</sub> = 0.376 eV·nm<sup>2</sup>.)`,a:P(n*n*E1,.01),ex:`E<sub>${n}</sub> = ${n*n} × 0.376/${L}<sup>2</sup> = ${dec(n*n*E1,3)} eV.`};
  const m=n+R(1,2),dE=(m*m-n*n)*E1,lam=1239.84/dE;
  return{q:`An electron in an infinite square well of width ${L} nm drops from level ${m} to level ${n}, emitting a photon. Find the photon's wavelength, in nm. (<i>h</i><sup>2</sup>/8<i>m</i><sub>e</sub> = 0.376 eV·nm<sup>2</sup>, <i>hc</i> = 1240 eV·nm.)`,a:P(lam,.01),
  ex:`ΔE = (${m*m} − ${n*n}) × 0.376/${L}<sup>2</sup> = ${dec(dE,3)} eV, and λ = 1240/ΔE = ${dec(lam,1)} nm.`}}],
['free particle,time-independent schrodinger equation','Energy of a plane wave',()=>{const k=R(1,6),m=R(1,3);
  return{q:`With ħ = 1, a free particle of mass ${m} has the energy eigenfunction e<sup>${k===1?'':k}<i>ix</i></sup>. Solve −(1/2<i>m</i>)ψ″ = <i>E</i>ψ for <i>E</i>. Give a fraction.`,a:F(k*k,2*m),ex:`ψ″ = −${k*k}ψ, so E = k<sup>2</sup>/2m = ${fr(k*k,2*m)}.`}}],
['infinite square well,expectation values','Average energy of a superposition in a box',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[1,1,0]]),n=R(1,3);let m=R(1,4);while(m===n)m=R(1,4);
  if(T[2]===0)return{q:`A particle in a box is in (ψ<sub>${n}</sub> + ψ<sub>${m}</sub>)/√2, where ψ<sub><i>k</i></sub> has energy <i>k</i><sup>2</sup><i>E</i><sub>1</sub>. Find ⟨<i>H</i>⟩ in units of <i>E</i><sub>1</sub>. Give a fraction.`,a:F(n*n+m*m,2),ex:`⟨H⟩ = (1/2)(${n*n}) + (1/2)(${m*m}) = ${fr(n*n+m*m,2)} E<sub>1</sub>. Each eigenstate's weight is its squared amplitude.`};
  const [a,b,N]=T,num=a*a*n*n+b*b*m*m;
  return{q:`A particle in a box is in (${a}/${N})ψ<sub>${n}</sub> + (${b}/${N})ψ<sub>${m}</sub>, where ψ<sub><i>k</i></sub> has energy <i>k</i><sup>2</sup><i>E</i><sub>1</sub>. Find ⟨<i>H</i>⟩ in units of <i>E</i><sub>1</sub>. Give a fraction.`,a:F(num,N*N),ex:`⟨H⟩ = (${a*a}/${N*N})(${n*n}) + (${b*b}/${N*N})(${m*m}) = ${fr(num,N*N)} E<sub>1</sub>.`}}]]},

{id:'9.4–9.8',t:'Velocity, quantization, forces and path integrals',
q:[
['commutators,ehrenfest equations','With ħ = 1 and <i>H</i> = <i>P</i><sup>2</sup>/2<i>m</i>, [<i>H</i>, <i>X</i>] = <i>c</i> <i>P</i>/<i>m</i>. Find <i>c</i>.'+RI,{l:[0,-1],show:'0, −1'},'[P<sup>2</sup>, X] = P[P, X] + [P, X]P = −2iP, so [H, X] = −iP/m. Then d⟨X⟩/dt = i⟨[H, X]⟩ = ⟨P⟩/m: velocity is momentum over mass.'],
['path integrals','In the path integral, each path contributes e<sup><i>iS</i>/ħ</sup>. What factor does a path with action <i>S</i> = πħ contribute? Give a real number.',{n:-1},'e<sup>iπ</sup> = −1. Paths near the classical one have nearly equal actions and add up; far ones cancel.'],
['classical limit,ehrenfest equations','For a potential that is at most quadratic in <i>x</i> (a free particle, a constant force, a harmonic oscillator), do ⟨<i>x</i>⟩ and ⟨<i>p</i>⟩ follow the classical equations of motion exactly? Answer yes or no.',{w:['yes']},'Then V′ is linear, so ⟨V′(x)⟩ = V′(⟨x⟩) exactly. Otherwise they agree only while the packet is narrow compared with the scale on which the force changes.']],
g:[
['ehrenfest equations,free particle','Motion of a free wave packet',()=>{const x0=R(-5,5),p=R(-6,6)||1,m=R(1,4),t=R(1,5);
  return{q:`A free particle of mass ${m} has ⟨<i>x</i>⟩ = ${M(x0)} and ⟨<i>p</i>⟩ = ${M(p)} at <i>t</i> = 0. Find ⟨<i>x</i>⟩ at <i>t</i> = ${t}. Give a fraction.`,a:F(x0*m+p*t,m),ex:`d⟨x⟩/dt = ⟨p⟩/m, and ⟨p⟩ is constant for a free particle: ⟨x⟩ = ${M(x0)} + (${M(p)}/${m}) · ${t} = ${fr(x0*m+p*t,m)}.`}}],
['forces,ehrenfest equations','The quantum force',()=>{const k=R(0,1);if(k){const K=R(1,5),b=R(-4,4),x=R(-3,3),f=-K*x-b;
    return{q:`A particle has <i>V</i>(<i>x</i>) = ${K===2?'':K%2?'('+fr(K,2)+')':fr(K,2)}<i>x</i><sup>2</sup>${b?` ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>x</i>`:''}. At some moment ⟨<i>x</i>⟩ = ${M(x)}. Find d⟨<i>p</i>⟩/d<i>t</i>.`,a:f,ex:`d⟨p⟩/dt = −⟨V′(x)⟩ = −⟨${K}x ${b<0?'−':'+'} ${Math.abs(b)}⟩ = −${K} · (${M(x)}) ${b<0?'+':'−'} ${Math.abs(b)} = ${M(f)}.`}}
  const c=R(1,3)*(R(0,1)?1:-1),x=R(-2,2),x2=x*x+R(1,4),f=-3*c*x2;
  return{q:`A particle has <i>V</i>(<i>x</i>) = ${c<0?'−':''}${Math.abs(c)===1?'':Math.abs(c)}<i>x</i><sup>3</sup>. At some moment ⟨<i>x</i>⟩ = ${M(x)} and ⟨<i>x</i><sup>2</sup>⟩ = ${x2}. Find d⟨<i>p</i>⟩/d<i>t</i>.`,a:f,
  ex:`d⟨p⟩/dt = −⟨V′(x)⟩ = −${3*c}⟨x<sup>2</sup>⟩ = ${M(f)}. This is not −V′(⟨x⟩) = ${M(-3*c*x*x)}: for a non-quadratic potential the average does not follow the classical force exactly.`}}],
['classical limit,forces','A wave packet under a constant force',()=>{const m=R(1,4),F0=R(-6,6)||2,v=R(-3,3),x0=R(-4,4),t=R(1,4);
  return{q:`A particle of mass ${m} is in a constant force <i>F</i> = ${M(F0)} (so <i>V</i> = ${F0<0?'':'−'}${Math.abs(F0)}<i>x</i>). At <i>t</i> = 0, ⟨<i>x</i>⟩ = ${M(x0)} and ⟨<i>p</i>⟩/<i>m</i> = ${M(v)}. Find ⟨<i>x</i>⟩ at <i>t</i> = ${t}. Give a fraction.`,a:F(2*m*(x0+v*t)+F0*t*t,2*m),
  ex:`d⟨p⟩/dt = F exactly, so ⟨x⟩ = x₀ + vt + Ft<sup>2</sup>/2m = ${M(x0)} + ${M(v*t)} + ${fr(F0*t*t,2*m)} = ${fr(2*m*(x0+v*t)+F0*t*t,2*m)}.`}}]]});

// ---- Lecture 10: The harmonic oscillator ----
SECS.push(
{id:'10.1–10.4',t:'The harmonic oscillator and its energy levels',
q:[
['harmonic oscillator,energy levels','With ħ = 1, what is the ground-state energy of a harmonic oscillator with ω = 2?',{n:1},'E<sub>n</sub> = ħω(n + 1/2), so E<sub>0</sub> = ω/2 = 1: the zero-point energy.'],
['harmonic oscillator,time-independent schrodinger equation','With ħ = <i>m</i> = ω = 1, the oscillator\'s equation is −ψ″/2 + <i>x</i><sup>2</sup>ψ/2 = <i>E</i>ψ. ψ(<i>x</i>) = <i>x</i>e<sup>−<i>x</i><sup>2</sup>/2</sup> solves it. Find <i>E</i>. Give a fraction.',F(3,2),'ψ″ = (x<sup>3</sup> − 3x)e<sup>−x²/2</sup>, so −ψ″/2 + x<sup>2</sup>ψ/2 = (3/2)ψ. It is the first excited state, n = 1.']],
g:[
['classical oscillator','Frequency of a classical oscillator',()=>{const m=pick([.5,1,2,4]),w0=R(2,10),k=m*w0*w0,a=R(0,1);
  return a?{q:`A mass of ${m} kg on a spring of constant ${k} N/m oscillates. Find the angular frequency ω, in rad/s.`,a:w0,ex:`ω = √(k/m) = √(${k}/${m}) = ${w0} rad/s.`}
  :{q:`A mass of ${m} kg on a spring of constant ${k} N/m oscillates. Find the period, in seconds, to 3 decimal places.`,a:D(2*Math.PI/w0,1.5e-3),ex:`ω = √(k/m) = ${w0} rad/s, so T = 2π/ω = ${dec(2*Math.PI/w0,4)} s.`}}],
['energy levels,harmonic oscillator','Energy levels of an oscillator',()=>{const hw=pick([.1,.2,.25,.3,.5]),n=R(0,5),k=R(0,1);
  if(k)return{q:`An oscillator has ħω = ${hw} eV. Find the energy of level <i>n</i> = ${n}, in eV.`,a:D(hw*(n+.5),1e-4),ex:`E<sub>n</sub> = ħω(n + 1/2) = ${hw} × ${n+.5} = ${dec(hw*(n+.5),4)} eV.`};
  const lam=1239.84/hw;return{q:`An oscillator with ħω = ${hw} eV drops from level ${n+1} to level ${n}. Find the wavelength of the photon emitted, in nm. (<i>hc</i> = 1240 eV·nm.)`,a:P(lam,.005),ex:`Adjacent levels differ by ħω = ${hw} eV whatever n is: λ = 1240/${hw} = ${dec(lam,0)} nm.`}}],
['harmonic oscillator,expectation values','Average energy of an oscillator superposition',()=>{const T=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]),[a,b,N]=T,n=R(0,3);let m=R(0,4);while(m===n)m=R(0,4);const num=a*a*(2*n+1)+b*b*(2*m+1);
  return{q:`An oscillator is in (${a}/${N})|${n}⟩ ${R(0,1)?'+':'−'} (${b}/${N})|${m}⟩. Find ⟨<i>H</i>⟩ in units of ħω. Give a fraction.`,a:F(num,2*N*N),ex:`⟨H⟩ = (${a*a}/${N*N})(${n} + 1/2) + (${b*b}/${N*N})(${m} + 1/2) = ${fr(num,2*N*N)} ħω. The relative sign does not matter for ⟨H⟩.`}}]]},

{id:'10.5–10.8',t:'The ground state and creation and annihilation operators',
q:[
['number operator,ladder operators','With <i>N</i> = <i>a</i><sup>†</sup><i>a</i> and [<i>a</i>, <i>a</i><sup>†</sup>] = 1, [<i>N</i>, <i>a</i>] = <i>c</i> <i>a</i>. Find <i>c</i>.',{n:-1},'[a<sup>†</sup>a, a] = a<sup>†</sup>[a, a] + [a<sup>†</sup>, a]a = −a. So a lowers the eigenvalue of N by 1.'],
['ground state,harmonic oscillator','With ħ = <i>m</i> = 1 and ω = 3, the ground state is annihilated by <i>a</i>, which gives ψ<sub>0</sub>(<i>x</i>) ∝ e<sup>−<i>cx</i><sup>2</sup></sup>. Find <i>c</i>. Give a fraction.',F(3,2),'aψ<sub>0</sub> = 0 reads ωxψ<sub>0</sub> + ψ<sub>0</sub>′ = 0, so ψ<sub>0</sub> ∝ e<sup>−ωx²/2</sup> and c = 3/2.'],
['harmonic oscillator,wave functions','How many nodes (zeros at finite <i>x</i>) does the oscillator wave function ψ<sub>5</sub> have?',{n:5},'ψ<sub>n</sub> is a Hermite polynomial of degree n times a Gaussian, and it has n nodes, like the levels of a box.']],
g:[
['ladder operators','Raising and lowering a level',()=>{const n=R(1,8),up=R(0,1),k=up?n+1:n;
  return{q:`<i>a</i>${up?'<sup>†</sup>':''}|${n}⟩ = <i>c</i>|${up?n+1:n-1}⟩ for the oscillator's ${up?'creation':'annihilation'} operator. Find <i>c</i> (an exact form such as sqrt(3) is fine).`,a:{n:Math.sqrt(k),show:Number.isInteger(Math.sqrt(k))?String(Math.sqrt(k)):'√'+k},
  ex:`${up?`a<sup>†</sup>|n⟩ = √(n + 1)|n + 1⟩`:`a|n⟩ = √n|n − 1⟩`}, so c = √${k}. Then a<sup>†</sup>a|n⟩ = n|n⟩.`}}],
['ladder operators,ground state','Building excited states',()=>{const k=R(2,6),f=[1,1,2,6,24,120,720][k];
  return{q:`(<i>a</i><sup>†</sup>)<sup>${k}</sup>|0⟩ = <i>c</i>|${k}⟩. Find <i>c</i> (an exact form such as sqrt(2) is fine).`,a:{n:Math.sqrt(f),show:'√'+f},ex:`Each a<sup>†</sup> brings √(n + 1): √1 · √2 ⋯ √${k} = √(${k}!) = √${f}.`}}],
['ladder operators,harmonic oscillator','Position in an oscillator eigenstate',()=>{const n=R(0,5),w=R(1,4),k=R(0,1);
  if(k)return{q:`With ħ = <i>m</i> = 1, an oscillator has ω = ${w}. Using <i>X</i> = (<i>a</i> + <i>a</i><sup>†</sup>)/√(2ω), find ⟨${n}|<i>X</i><sup>2</sup>|${n}⟩. Give a fraction.`,a:F(2*n+1,2*w),
    ex:`(a + a<sup>†</sup>)<sup>2</sup> has diagonal part aa<sup>†</sup> + a<sup>†</sup>a = 2N + 1, so ⟨X<sup>2</sup>⟩ = (2n + 1)/(2ω) = ${fr(2*n+1,2*w)}.`};
  return{q:`With ħ = <i>m</i> = 1, an oscillator has ω = ${w}. Using <i>X</i> = (<i>a</i> + <i>a</i><sup>†</sup>)/√(2ω), find ⟨${n+1}|<i>X</i>|${n}⟩ (an exact form such as sqrt(3/8) is fine).`,a:{n:Math.sqrt((n+1)/(2*w)),show:Number.isInteger(Math.sqrt((n+1)/(2*w)))?String(Math.sqrt((n+1)/(2*w))):`√(${fr(n+1,2*w)})`},
  ex:`Only a<sup>†</sup> connects |${n}⟩ to |${n+1}⟩: ⟨${n+1}|a<sup>†</sup>|${n}⟩ = √${n+1}, so the answer is √(${n+1}/(2 · ${w})) = ${dec(Math.sqrt((n+1)/(2*w)),4)}.`}}]]});
// ---- Final exam: new problems on the same principles ----
const FIN={q:[
['complex numbers','Simplify <i>z</i> = (2 + <i>i</i>)/(1 − 2<i>i</i>).'+RI,{l:[0,1],show:'0, 1'},'Multiply top and bottom by 1 + 2i: (2 + i)(1 + 2i) = 2 + 5i + 2i<sup>2</sup> = 5i, and |1 − 2i|<sup>2</sup> = 5, so z = i.'],
['orthogonality,inner products','|<i>A</i>⟩ = (|<i>u</i>⟩ + 2<i>i</i>|<i>d</i>⟩)/√5. A unit vector |<i>B</i>⟩ orthogonal to it has ⟨<i>u</i>|<i>B</i>⟩ = 2/√5. Find √5 · ⟨<i>d</i>|<i>B</i>⟩.'+RI,{l:[0,-1],show:'0, −1'},'Write ⟨d|B⟩ = y/√5. ⟨A|B⟩ = (1 · 2 + (2i)* y)/5 = (2 − 2iy)/5 = 0, so y = 1/i = −i. Check: |2|² + |−i|² = 5, so |B⟩ is a unit vector.'],
['eigenvalues,degeneracy','List all three eigenvalues of [[2, 0, 0], [0, 1, 1], [0, 1, 1]], with repeats, separated by commas.',{l:[0,2,2],set:1},'The first basis vector has eigenvalue 2. The lower block [[1, 1], [1, 1]] has eigenvalues 2 and 0. So 2 is degenerate.'],
['hermitian operators,orthogonality,proof','Prove that eigenvectors of a Hermitian operator <i>L</i> belonging to different eigenvalues λ<sub>1</sub> ≠ λ<sub>2</sub> are orthogonal.',{proof:[
  'Let L|λ₁⟩ = λ₁|λ₁⟩ and L|λ₂⟩ = λ₂|λ₂⟩. The eigenvalues are real, since L is Hermitian.',
  'Then ⟨λ₂|L|λ₁⟩ = λ₁⟨λ₂|λ₁⟩, letting L act to the right.',
  'Also ⟨λ₂|L = (L|λ₂⟩)<sup>†</sup> = λ₂*⟨λ₂| = λ₂⟨λ₂|, so ⟨λ₂|L|λ₁⟩ = λ₂⟨λ₂|λ₁⟩.',
  ['Subtracting, (λ₁ − λ₂)⟨λ₂|λ₁⟩ = 0.',{n:0},'What is (λ₁ − λ₂)⟨λ₂|λ₁⟩?'],
  'Since λ₁ − λ₂ ≠ 0, ⟨λ₂|λ₁⟩ = 0.']},'This is why the results of one measurement can be told apart with certainty.'],
['eigenvectors,pauli matrices','The eigenvector of σ<sub>y</sub> with eigenvalue −1 is proportional to [1, <i>c</i>]. Find <i>c</i>.'+RI,{l:[0,-1],show:'0, −1'},'σ<sub>y</sub>[1, c] = [−ic, i]. Setting it equal to −[1, c]: −ic = −1 gives c = 1/i = −i (and i = −c agrees). This is |o⟩.'],
['conservation of energy,expectation values','With ħ = 1, a spin has <i>H</i> = σ<sub>x</sub> + 2σ<sub>z</sub> and starts in |<i>u</i>⟩. What is ⟨<i>H</i>⟩ at <i>t</i> = 5?',{n:2},'⟨H⟩ is conserved, so it equals its initial value ⟨u|σ<sub>x</sub>|u⟩ + 2⟨u|σ<sub>z</sub>|u⟩ = 0 + 2 = 2, even though the state itself changes.'],
['commuting observables,degeneracy,proof','<i>A</i> and <i>B</i> commute, and every eigenvalue of <i>A</i> is non-degenerate. Prove that every eigenvector of <i>A</i> is also an eigenvector of <i>B</i>.',{proof:[
  'Let A|a⟩ = a|a⟩. Then A(B|a⟩) = BA|a⟩ = B(a|a⟩) = a(B|a⟩), using AB = BA.',
  'So B|a⟩ is either 0 or an eigenvector of A with the same eigenvalue a.',
  ['The eigenvalue a is non-degenerate: its eigenvectors form a space of dimension 1.',{n:1},'What is the dimension of the space of eigenvectors of A with eigenvalue a?'],
  'So B|a⟩ is a multiple of |a⟩: B|a⟩ = b|a⟩, and |a⟩ is an eigenvector of B (b = 0 covers the case B|a⟩ = 0).']},'Commuting observables share an eigenbasis, so both can be known at once; with degeneracy one can still choose such a basis.'],
['product states,entanglement','A two-spin state is proportional to |<i>uu</i>⟩ + 2|<i>ud</i>⟩ + 3|<i>du</i>⟩ + <i>x</i>|<i>dd</i>⟩. For which <i>x</i> is it a product state?',{n:6},'(α<sub>u</sub>|u⟩ + α<sub>d</sub>|d⟩)(β<sub>u</sub>|u⟩ + β<sub>d</sub>|d⟩) has ψ<sub>uu</sub>ψ<sub>dd</sub> = ψ<sub>ud</sub>ψ<sub>du</sub>, so x = 2 · 3 = 6: it is (|u⟩ + 3|d⟩)(|u⟩ + 2|d⟩).'],
['composite observables,correlation','For the triplet state (|<i>ud</i>⟩ + |<i>du</i>⟩)/√2, give ⟨σ<sub>z</sub>τ<sub>z</sub>⟩ and ⟨σ<sub>x</sub>τ<sub>x</sub>⟩, separated by commas.',{l:[-1,1]},'Both terms have opposite z spins, so σ<sub>z</sub>τ<sub>z</sub> = −1. σ<sub>x</sub>τ<sub>x</sub> flips both spins, turning |ud⟩ into |du⟩ and back, so the state is an eigenvector with +1.'],
['singlet,tensor products','Rewritten in the x basis, the singlet (|<i>ud</i>⟩ − |<i>du</i>⟩)/√2 equals <i>c</i>(|<i>rl</i>⟩ − |<i>lr</i>⟩)/√2. Find <i>c</i>.',{n:-1},'With |u⟩ = (|r⟩ + |l⟩)/√2 and |d⟩ = (|r⟩ − |l⟩)/√2, |ud⟩ − |du⟩ = |lr⟩ − |rl⟩. So c = −1: the singlet looks the same along every axis, up to a sign.'],
['density matrices,entanglement','Two spins are in (3|<i>uu</i>⟩ + 4|<i>dd</i>⟩)/5. List the eigenvalues of Alice\'s density matrix, separated by commas.',{l:[9/25,16/25],set:1,show:'9/25, 16/25'},'ρ<sub>A</sub> = Σ<sub>b</sub> ψ(a, b)ψ*(a′, b) = diag(9/25, 16/25). It is not a projector, so the pair is entangled, though not maximally.'],
['canonical commutator,commutators','With ħ = 1, [<i>X</i>, <i>P</i><sup>2</sup>] = <i>c</i> <i>P</i>. Find <i>c</i>.'+RI,{l:[0,2],show:'0, 2'},'[X, P<sup>2</sup>] = [X, P]P + P[X, P] = 2iP.'],
['ladder operators','With ħ = <i>m</i> = ω = 1, <i>a</i> = (<i>X</i> + <i>iP</i>)/√2. Then <i>P</i> = <i>c</i>(<i>a</i> − <i>a</i><sup>†</sup>). Find <i>c</i>, to 4 decimal places.'+RI,{l:[0,-Math.SQRT1_2],tol:2e-3,show:'0, −0.7071 (that is, −i/√2)'},'a<sup>†</sup> = (X − iP)/√2, so a − a<sup>†</sup> = √2 iP and P = (a − a<sup>†</sup>)/(√2 i) = −i(a − a<sup>†</sup>)/√2.'],
['energy levels,harmonic oscillator','How many energy levels of a harmonic oscillator lie below 10ħω?',{n:10},'E<sub>n</sub> = (n + 1/2)ħω < 10ħω for n = 0, 1, …, 9: ten levels.'],
['quantum propositions,measurement order','A spin is prepared with σ<sub>x</sub> = +1. We measure σ<sub>z</sub> and then σ<sub>x</sub>. What is the probability that both results are +1? Give a fraction.',F(1,4),'P(σ<sub>z</sub> = +1) = 1/2, after which the spin is |u⟩ and P(σ<sub>x</sub> = +1) = 1/2: 1/4. Measured the other way round, σ<sub>x</sub> then σ<sub>z</sub>, it would be 1/2.'],
['measurement,collapse','A spin in |<i>u</i>⟩ has σ<sub>x</sub>, then σ<sub>y</sub>, then σ<sub>z</sub> measured. What is the probability that all three results are +1? Give a fraction.',F(1,8),'Each measurement collapses the spin onto an axis perpendicular to the next, so each result is +1 with probability 1/2: (1/2)<sup>3</sup>.']],
g:[
['expectation values,principles of measurement','Expectation value of a three-level observable',()=>{const T=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11]]),c=T.slice(0,3);for(let i=2;i>0;i--){const j=R(0,i);[c[i],c[j]]=[c[j],c[i]]}const N=T[3],l=[R(-3,3),R(-3,3),R(1,5)],num=c.reduce((s,x,i)=>s+x*x*l[i],0);
  return{q:`An observable has eigenvalues ${l.map(M).join(', ')} with eigenvectors |1⟩, |2⟩, |3⟩. The state is (${c[0]}|1⟩ ${R(0,1)?'+':'−'} ${c[1]}<i>i</i>|2⟩ + ${c[2]}|3⟩)/${N}. Find the expectation value. Give a fraction.`,a:F(num,N*N),
  ex:`⟨L⟩ = Σ λ<sub>k</sub>|α<sub>k</sub>|<sup>2</sup> = (${c.map((x,i)=>`${x*x} · ${M(l[i])}`).join(' + ')})/${N*N} = ${fr(num,N*N)}. Phases of the amplitudes do not matter here.`}}],
['spin along any direction,probability amplitudes','Measuring along a direction given by spherical angles',()=>{const th=pick([[30,.5,'30°'],[60,Math.sqrt(3)/2,'60°'],[90,1,'90°'],[120,Math.sqrt(3)/2,'120°'],[45,Math.SQRT1_2,'45°']]),ph=pick([[0,1,0],[60,.5,Math.sqrt(3)/2],[90,0,1],[180,-1,0],[120,-.5,Math.sqrt(3)/2]]),ax=pick(['x','y']),d=th[1]*(ax==='x'?ph[1]:ph[2]),p=(1+d)/2;
  return{q:`A spin is prepared with σ<sub>${ax}</sub> = +1 and then measured along <b>n</b> with polar angle θ = ${th[2]} (from z) and azimuth φ = ${ph[0]}° (from x, towards y). What is the probability of +1? Give a decimal to 3 places.`,a:D(p,1.5e-3),
  ex:`<b>n</b> = (sin θ cos φ, sin θ sin φ, cos θ), and P(+1) = (1 + <b>n</b> · ${ax==='x'?'x̂':'ŷ'})/2 = (1 + sin θ ${ax==='x'?'cos':'sin'} φ)/2 = ${dec(p,4)}.`}}],
['spin polarization,expectation values','Expectation of σy for a general spin state',()=>{const th=pick([[60,Math.sqrt(3)/2,'π/3'],[90,1,'π/2'],[30,.5,'π/6'],[120,Math.sqrt(3)/2,'2π/3']]),ph=pick([[1,6,'π/6',.5],[1,2,'π/2',1],[1,4,'π/4',Math.SQRT1_2],[-1,2,'−π/2',-1],[5,6,'5π/6',.5]]),v=th[1]*ph[3];
  return{q:`A spin is in cos(θ/2)|<i>u</i>⟩ + e<sup><i>i</i>φ</sup>sin(θ/2)|<i>d</i>⟩ with θ = ${th[2]} and φ = ${ph[2]}. Find ⟨σ<sub>y</sub>⟩, to 3 decimal places.`,a:D(v,1.5e-3),
  ex:`⟨σ<sub>y</sub>⟩ = 2 Im(α*β) = 2 cos(θ/2) sin(θ/2) sin φ = sin θ sin φ = ${dec(v,4)}. The state points along (sin θ cos φ, sin θ sin φ, cos θ).`}}],
['unitary evolution,spin precession','A spin flipped by a transverse field',()=>{const w=R(1,4),A=pick([[1,6,'π/6'],[1,4,'π/4'],[1,3,'π/3'],[1,2,'π/2'],[2,3,'2π/3']]),ph=A[0]*Math.PI/A[1],p=Math.sin(ph)**2;
  return{q:`With ħ = 1, a spin starts in |<i>u</i>⟩ with <i>H</i> = ${w===1?'':w}σ<sub>x</sub>. Find the probability of finding it in |<i>d</i>⟩ at <i>t</i> = ${A[0]===1?'':A[0]}π/${A[1]*w}, to 3 decimal places.`,a:D(p,1.5e-3),
  ex:`σ<sub>x</sub><sup>2</sup> = I, so U(t) = e<sup>−iωtσx</sup> = cos(ωt)I − i sin(ωt)σ<sub>x</sub> with ω = ${w}. Then ⟨d|U|u⟩ = −i sin ωt and P = sin<sup>2</sup>(ωt) = sin<sup>2</sup>(${A[2]}) = ${dec(p,4)}.`}}],
['spin precession,ehrenfest equations','Rotating the average spin',()=>{const a=R(-9,9)/10,b=R(-9,9)/10,A=pick([[1,2,'π/2',0,1],[1,1,'π',-1,0],[3,2,'3π/2',0,-1],[1,3,'π/3',.5,Math.sqrt(3)/2]]),w=R(1,3),x=a*A[3]-b*A[4];
  return{q:`With <i>H</i> = (ħω/2)σ<sub>z</sub> and ω = ${w}, a spin has ⟨σ<sub>x</sub>⟩ = ${M(a)} and ⟨σ<sub>y</sub>⟩ = ${M(b)} at <i>t</i> = 0. Find ⟨σ<sub>x</sub>⟩ at <i>t</i> = ${(`${A[0]===1?'':A[0]}π/${A[1]*w}`).replace(/π\/1$/,'π')}, to 3 decimal places.`,a:D(x,1.5e-3),
  ex:`d⟨σ<sub>x</sub>⟩/dt = −ω⟨σ<sub>y</sub>⟩ and d⟨σ<sub>y</sub>⟩/dt = ω⟨σ<sub>x</sub>⟩: the pair rotates by ωt = ${A[2]}. So ⟨σ<sub>x</sub>⟩ = ${M(a)} cos ωt − ${b<0?'('+M(b)+')':b} sin ωt = ${dec(x,4)}.`}}],
['uncertainty principle,variance','Uncertainty of two components of a tilted spin',()=>{const A=pick([[30,'π/6'],[45,'π/4'],[60,'π/3'],[90,'π/2'],[120,'2π/3']]),th=A[0]*Math.PI/180,v=Math.abs(Math.cos(th)*Math.sin(th));
  return{q:`A spin is in cos(θ/2)|<i>u</i>⟩ + sin(θ/2)|<i>d</i>⟩ with θ = ${A[1]}. Find Δσ<sub>x</sub> · Δσ<sub>z</sub>, to 3 decimal places.`,a:D(v,1.5e-3),
  ex:`⟨σ<sub>x</sub>⟩ = sin θ and ⟨σ<sub>z</sub>⟩ = cos θ, and each σ<sup>2</sup> = I, so Δσ<sub>x</sub> = |cos θ| and Δσ<sub>z</sub> = |sin θ|. The product is |sin θ cos θ| = ${dec(v,4)}, above the bound |⟨σ<sub>y</sub>⟩| = 0.`}}],
['counting parameters,tensor products','Real parameters of a combined system',()=>{const m=R(2,4),n=R(2,5),D=m*n;
  return{q:`A system with a ${m}-dimensional state space is combined with one with a ${n}-dimensional space. How many real parameters specify a general state of the combination, after normalization and the overall phase are removed?`,a:2*D-2,
  ex:`The combined space has dimension ${m} × ${n} = ${D}: ${2*D} real numbers, less 1 for normalization and 1 for phase, giving ${2*D-2}. Product states need only ${2*m-2} + ${2*n-2} = ${2*m+2*n-4}.`}}],
['density matrices,expectation values','Expectation of σy from a density matrix',()=>{const p=R(3,7),c=[R(-2,2),R(-2,2)],c10=z=>{const a=z[0]/10,b=z[1]/10;if(!b)return M(a);const im=(Math.abs(b))+'<i>i</i>';return a?`${M(a)} ${b<0?'−':'+'} ${im}`:(b<0?'−':'')+im};
  return{q:`A spin has density matrix ρ = [[${p/10}, ${c10(c)}], [${c10(conj(c))}, ${(10-p)/10}]]. Find ⟨σ<sub>y</sub>⟩ = Tr(ρσ<sub>y</sub>). Give a decimal.`,a:{n:-2*c[1]/10,show:dec(-2*c[1]/10,2)},
  ex:`Tr(ρσ<sub>y</sub>) = ρ<sub>12</sub>(σ<sub>y</sub>)<sub>21</sub> + ρ<sub>21</sub>(σ<sub>y</sub>)<sub>12</sub> = iρ<sub>12</sub> − iρ<sub>21</sub> = −2 Im ρ<sub>12</sub> = ${dec(-2*c[1]/10,2)}.`}}],
['bell theorem,singlet','The CHSH quantity for other angles',()=>{const S=pick([[0,60,30,90],[0,90,30,60],[0,90,22.5,67.5],[0,45,22.5,67.5],[0,120,60,180]]),[a,a2,b,b2]=S,E=(x,y)=>-Math.cos((x-y)*Math.PI/180),v=Math.abs(E(a,b)-E(a,b2)+E(a2,b)+E(a2,b2));
  return{q:`Two spins are in the singlet, where the correlation along directions at angle θ is −cos θ. Alice measures along <i>a</i> = ${a}° or <i>a</i>′ = ${a2}°, Bob along <i>b</i> = ${b}° or <i>b</i>′ = ${b2}° (all in one plane). Find |<i>S</i>| = |<i>E</i>(<i>a</i>, <i>b</i>) − <i>E</i>(<i>a</i>, <i>b</i>′) + <i>E</i>(<i>a</i>′, <i>b</i>) + <i>E</i>(<i>a</i>′, <i>b</i>′)|, to 3 decimal places.`,a:D(v,1.5e-3),
  ex:`E(a, b) = ${dec(E(a,b),4)}, E(a, b′) = ${dec(E(a,b2),4)}, E(a′, b) = ${dec(E(a2,b),4)}, E(a′, b′) = ${dec(E(a2,b2),4)}, so |S| = ${dec(v,4)}${v>2+1e-9?', above the local bound 2':', within the local bound 2: not every choice of angles shows the violation'}.`}}],
['normalization,wave functions','Normalizing x e^(−bx)',()=>{const b=R(1,3);
  return{q:`Find |<i>A</i>|<sup>2</sup> so that ψ(<i>x</i>) = <i>A</i><i>x</i>e<sup>−${b===1?'':b}<i>x</i></sup> for <i>x</i> ≥ 0 (and 0 for <i>x</i> < 0) is normalized.`,a:4*b**3,ex:`∫<sub>0</sub><sup>∞</sup> x<sup>2</sup>e<sup>−2bx</sup>dx = 2/(2b)<sup>3</sup> = 1/(4b<sup>3</sup>), so |A|<sup>2</sup> = 4b<sup>3</sup> = ${4*b**3}.`}}],
['infinite square well,momentum operator','Moments of position and momentum in a box',()=>{const n=R(1,4),L=R(1,3),k=R(0,1);
  if(k){const v=(n*Math.PI/L)**2;return{q:`With ħ = 1, a particle in a box of width ${L} is in ψ<sub>${n}</sub> = ${L===1?'√2':'√(2/'+L+')'} sin(${n===1?'':n}π<i>x</i>${L===1?'':'/'+L}). Find ⟨<i>p</i><sup>2</sup>⟩, to 3 decimal places.`,a:D(v,1.5e-3),
    ex:`−d²/dx² ψ<sub>n</sub> = (nπ/L)<sup>2</sup>ψ<sub>n</sub>, so ⟨p<sup>2</sup>⟩ = (${n}π/${L})<sup>2</sup> = ${dec(v,4)}, while ⟨p⟩ = 0: equal mixtures of ±nπ/L.`}}
  const v=L*L*(1/3-1/(2*n*n*Math.PI*Math.PI));return{q:`A particle in a box of width ${L} is in ψ<sub>${n}</sub> = ${L===1?'√2':'√(2/'+L+')'} sin(${n===1?'':n}π<i>x</i>${L===1?'':'/'+L}). Find ⟨<i>x</i><sup>2</sup>⟩, to 3 decimal places.`,a:D(v,1.5e-3),
    ex:`⟨x<sup>2</sup>⟩ = L<sup>2</sup>(1/3 − 1/(2n<sup>2</sup>π<sup>2</sup>)) = ${dec(v,4)}. For large n it tends to L²/3, the classical (uniform) value.`}}],
['heisenberg uncertainty,harmonic oscillator','Uncertainties in the oscillator ground state',()=>{const w=pick([[1,'1'],[2,'2'],[4,'4'],[8,'8'],[.5,'1/2']]),k=R(0,1),v=k?Math.sqrt(w[0]/2):1/Math.sqrt(2*w[0]);
  return{q:`With ħ = <i>m</i> = 1, an oscillator with ω = ${w[1]} is in its ground state ψ<sub>0</sub> ∝ e<sup>−ω<i>x</i><sup>2</sup>/2</sup>. Find Δ${k?'<i>p</i>':'<i>x</i>'}, to 3 decimal places.`,a:D(v,1.5e-3),
  ex:`|ψ<sub>0</sub>|<sup>2</sup> ∝ e<sup>−ωx²</sup>, a Gaussian with (Δx)<sup>2</sup> = 1/(2ω). Its momentum spread is (Δp)<sup>2</sup> = ω/2, so ΔxΔp = 1/2: the minimum. Here Δ${k?'p':'x'} = ${dec(v,4)}.`}}],
['ehrenfest equations,harmonic oscillator,classical limit','The average position of an oscillator',()=>{const x0=R(-3,3),p0=R(-4,4),m=R(1,2),w=R(1,3),A=pick([[1,2,'π/2',0,1],[1,1,'π',-1,0],[1,3,'π/3',.5,Math.sqrt(3)/2],[1,6,'π/6',Math.sqrt(3)/2,.5]]),x=x0*A[3]+p0/(m*w)*A[4];
  return{q:`An oscillator of mass ${m} and angular frequency ω = ${w} has ⟨<i>x</i>⟩ = ${M(x0)} and ⟨<i>p</i>⟩ = ${M(p0)} at <i>t</i> = 0. Find ⟨<i>x</i>⟩ at <i>t</i> = ${A[0]===1?'':A[0]}π/${A[1]*w}`.replace(/π\/1$/,'π')+`, to 3 decimal places.`,a:D(x,1.5e-3),
  ex:`The potential is quadratic, so ⟨x⟩ and ⟨p⟩ obey the classical equations exactly: ⟨x⟩ = x₀ cos ωt + (p₀/mω) sin ωt, with ωt = ${A[2]}: ${dec(x,4)}.`}}],
['de broglie wavelength','Wavelength of a slow neutron',()=>{const E=pick([.01,.025,.05,.1,1]),l=1239.84/Math.sqrt(2*939.565e6*E);
  return{q:`Find the de Broglie wavelength of a neutron with kinetic energy ${E} eV, in nm. (Use <i>hc</i> = 1240 eV·nm and <i>m</i><sub>n</sub><i>c</i><sup>2</sup> = 939.6 MeV.)`,a:P(l,.01),
  ex:`λ = hc/√(2mc<sup>2</sup>E) = 1240/√(2 · 9.396 × 10<sup>8</sup> · ${E}) = ${dec(l,4)} nm, comparable to the spacing of atoms in a crystal.`}}],
['ladder operators,harmonic oscillator','A fourth moment by ladder operators',()=>{const n=R(0,4);
  return{q:`With ħ = <i>m</i> = ω = 1 and <i>X</i> = (<i>a</i> + <i>a</i><sup>†</sup>)/√2, find ⟨${n}|<i>X</i><sup>4</sup>|${n}⟩. Give a fraction.`,a:F(3*(2*n*n+2*n+1),4),
  ex:`(a + a<sup>†</sup>)<sup>4</sup> has diagonal element 6n<sup>2</sup> + 6n + 3 in |n⟩ (count the orderings of two a's and two a<sup>†</sup>'s), so ⟨X<sup>4</sup>⟩ = (6n<sup>2</sup> + 6n + 3)/4 = ${fr(3*(2*n*n+2*n+1),4)}.`}}],
['photoelectric effect','Threshold wavelength',()=>{const W=pick([2.1,2.3,2.5,3.7,4.3,4.7,5.1]);
  return{q:`A metal has work function ${W} eV. What is the longest wavelength of light that can eject electrons from it, in nm? (<i>hc</i> = 1240 eV·nm.)`,a:P(1240/W,.005),ex:`At the threshold a photon just supplies the work function: λ = hc/W = 1240/${W} = ${dec(1240/W,1)} nm. Longer waves fail however bright they are.`}}]]};
course('qum',{fresh:1,chs:{1:'Lecture 1: Systems and experiments',2:'Lecture 2: Quantum states',3:'Lecture 3: Principles of quantum mechanics',4:'Lecture 4: Time and change',5:'Lecture 5: Uncertainty and time dependence',6:'Lecture 6: Combining systems: entanglement',7:'Lecture 7: More on entanglement',8:'Lecture 8: Particles and waves',9:'Lecture 9: Particle dynamics',10:'Lecture 10: The harmonic oscillator'},secs:SECS,fin:FIN});}
