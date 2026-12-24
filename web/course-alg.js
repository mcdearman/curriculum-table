// Abstract algebra, by the chapters of Pinter, A Book of Abstract Algebra (2nd ed.), chapters 2 to 20:
// groups, subgroups, permutations, isomorphisms, order, cyclic groups, cosets and Lagrange,
// homomorphisms and quotients, then rings, ideals, quotient rings and integral domains.
// A proof course: most sections have proofs to write in full; the final proves other statements.
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Permutations compose right to left, as in Pinter: (στ)(x) = σ(τ(x)).
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const md=(a,n)=>((a%n)+n)%n;
const phi=n=>{let c=0;for(let k=1;k<=n;k++)if(gcd(k,n)===1)c++;return c};
const divs=n=>{const o=[];for(let d=1;d<=n;d++)if(n%d===0)o.push(d);return o};
const inv=(a,n)=>{for(let x=1;x<n;x++)if(md(a*x,n)===1)return x;return null};
const pw=(a,k,n)=>{let r=1%n;a=md(a,n);while(k>0){if(k&1)r=r*a%n;a=a*a%n;k>>=1}return r};
const ordm=(a,n)=>{let x=md(a,n),k=1;while(x!==1){x=x*a%n;k++}return k};
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const P=x=>x<0?'('+M(x)+')':String(x);
const Zn=n=>`ℤ<sub>${n}</sub>`;
const PR=[5,7,11,13,17,19,23];
// permutations of 1..n as arrays p with p[i-1] = image of i
const rperm=n=>{const p=Array.from({length:n},(_,i)=>i+1);for(let i=n-1;i>0;i--){const j=R(0,i);[p[i],p[j]]=[p[j],p[i]]}return p};
const comp=(s,t)=>t.map(x=>s[x-1]); // (st)(x) = s(t(x))
const pinv=p=>{const q=[];p.forEach((y,i)=>q[y-1]=i+1);return q};
const cycles=p=>{const seen=[],o=[];for(let i=1;i<=p.length;i++){if(seen[i])continue;const c=[];let j=i;while(!seen[j]){seen[j]=1;c.push(j);j=p[j-1]}o.push(c)}return o};
const cyc=p=>{const c=cycles(p).filter(c=>c.length>1);return c.length?c.map(c=>'('+c.join(' ')+')').join(''):'ε'};
const pord=p=>cycles(p).reduce((a,c)=>lcm(a,c.length),1);
const ptr=p=>cycles(p).reduce((a,c)=>a+c.length-1,0);
const row=p=>`(${p.map((_,i)=>i+1).join(' ')} ↦ ${p.join(' ')})`;
SECS.push(
{id:'2',t:'Operations',
q:[
['identity element,operations','On ℝ define <i>a</i> ∗ <i>b</i> = <i>a</i> + <i>b</i> + <i>ab</i>. Find the identity element.',{n:0},'a ∗ 0 = a + 0 + 0 = a, and 0 ∗ a = a likewise, so 0 is the identity.'],
['inverses,operations','With <i>a</i> ∗ <i>b</i> = <i>a</i> + <i>b</i> + <i>ab</i> on ℝ, find the inverse of <i>x</i> (for <i>x</i> ≠ −1), as an expression in <i>x</i>.',{e:'-x/(1+x)',d:[0,3],show:'−<i>x</i>/(1 + <i>x</i>)'},'Solve x + y + xy = 0 for y: y(1 + x) = −x, so y = −x/(1 + x). The number −1 has no inverse.'],
['associativity,operations','On ℝ define <i>a</i> ∗ <i>b</i> = |<i>a</i> − <i>b</i>|. Is ∗ associative? Answer yes or no.',{w:['no']},'(1 ∗ 2) ∗ 3 = 1 ∗ 3 = 2, but 1 ∗ (2 ∗ 3) = 1 ∗ 1 = 0.'],
['commutativity,operations','On the positive integers define <i>a</i> ∗ <i>b</i> = <i>a</i><sup><i>b</i></sup>. Is ∗ commutative? Answer yes or no.',{w:['no']},'2 ∗ 3 = 8 but 3 ∗ 2 = 9.'],
['associativity,operations,proof','Prove that <i>a</i> ∗ <i>b</i> = <i>a</i> + <i>b</i> + <i>ab</i> is associative on ℝ.',{proof:[
  'Compute (a ∗ b) ∗ c = (a + b + ab) + c + (a + b + ab)c.',
  ['Expanding, (a ∗ b) ∗ c = a + b + c + ab + ac + bc + abc.',{e:'a+b+c+a*b+a*c+b*c+a*b*c',v:'a,b,c',show:'<i>a</i> + <i>b</i> + <i>c</i> + <i>ab</i> + <i>ac</i> + <i>bc</i> + <i>abc</i>'},'What is (a ∗ b) ∗ c, fully expanded, in a, b and c?'],
  'Compute a ∗ (b ∗ c) = a + (b + c + bc) + a(b + c + bc).',
  'Expanding gives the same a + b + c + ab + ac + bc + abc.',
  'So (a ∗ b) ∗ c = a ∗ (b ∗ c) for all a, b, c.']},
 'Note a ∗ b = (1 + a)(1 + b) − 1: the operation is ordinary multiplication in disguise, shifted by 1.']],
g:[
['operations','Computing with a defined operation',()=>{const k=R(1,3),x=R(-3,4),y=R(-3,4),z=R(-3,4),op=(a,b)=>a+b+k*a*b,v=op(op(x,y),z);
  return{q:`On ℝ define <i>a</i> ∗ <i>b</i> = <i>a</i> + <i>b</i> + ${k===1?'':k}<i>ab</i>. Compute (${P(x)} ∗ ${P(y)}) ∗ ${P(z)}.`,a:v,
  ex:`${M(x)} ∗ ${M(y)} = ${M(op(x,y))}, then ${M(op(x,y))} ∗ ${M(z)} = ${M(v)}.`}}]]},

{id:'3',t:'The definition of groups',
q:[
['groups','Is ℤ, the set of integers, a group under multiplication? Answer yes or no.',{w:['no']},'Multiplication is associative and 1 is the identity, but 2 has no integer inverse.','alg-beeoz8'],
['groups,units','How many elements has the group of units of ℤ<sub>12</sub> (the residues with multiplicative inverses mod 12)?',{n:4},'The units are the residues coprime to 12: 1, 5, 7, 11. Each is its own inverse.'],
['groups,matrices','Is the set of 2×2 real matrices with determinant 1 a group under matrix multiplication? Answer yes or no.',{w:['yes']},'det(AB) = det A · det B = 1 gives closure, I is the identity, and A⁻¹ exists with det A⁻¹ = 1. This is SL₂(ℝ).'],
['groups,operations,proof','Let <i>G</i> = ℝ ∖ {−1} with <i>a</i> ∗ <i>b</i> = <i>a</i> + <i>b</i> + <i>ab</i>. Prove that (<i>G</i>, ∗) is a group.',{proof:[
  ['Closure: a ∗ b + 1 = (1 + a)(1 + b), which is nonzero when a, b ≠ −1, so a ∗ b ≠ −1.',{e:'(1+a)*(1+b)',v:'a,b',show:'(1 + <i>a</i>)(1 + <i>b</i>)'},'Write a ∗ b + 1 as a product, in a and b.'],
  'Associativity: both (a ∗ b) ∗ c and a ∗ (b ∗ c) equal a + b + c + ab + ac + bc + abc.',
  'Identity: 0 is in G and a ∗ 0 = 0 ∗ a = a.',
  ['Inverses: for a ≠ −1, let a′ = −a/(1 + a). Then a ∗ a′ = 0.',{e:'-a/(1+a)',v:'a',d:[0,3],show:'−<i>a</i>/(1 + <i>a</i>)'},'Which element is the inverse of a? Give it in terms of a.'],
  'a′ ≠ −1, since −a/(1 + a) = −1 would give −a = −1 − a. So a′ ∈ G, and G is a group.']},
 'Check the four requirements in order: closure, associativity, identity, inverses. Here the inverse must also be shown to lie in G.']],
g:[
['modular arithmetic,groups','Modular arithmetic',()=>{let n=[7,9,11,13][R(0,3)],a=R(3,12),b=R(5,15);return{q:`Compute ${a} × ${b} mod ${n}.`,a:a*b%n,ex:`${a*b} = ${n} × ${Math.floor(a*b/n)} + ${a*b%n}.`}}],
['inverses,modular arithmetic','Inverse in an additive group',()=>{const n=R(5,30),a=R(1,n-1);
  return{q:`In the group ${Zn(n)} under addition mod ${n}, find the inverse of ${a}. Give a number from 0 to ${n-1}.`,a:n-a,
  ex:`${a} + ${n-a} = ${n} ≡ 0, the identity.`}}],
['inverses,modular arithmetic,units','Inverse modulo a prime',()=>{const p=pick(PR),a=R(2,p-1);
  return{q:`In the group of nonzero residues mod ${p} under multiplication, find the inverse of ${a}. Give a number from 1 to ${p-1}.`,a:inv(a,p),
  ex:`${a} · ${inv(a,p)} = ${a*inv(a,p)} = ${p}·${Math.floor(a*inv(a,p)/p)} + 1 ≡ 1 (mod ${p}).`}}]]},

{id:'4',t:'Elementary properties of groups',
q:[
['cancellation,groups','In a group, does <i>ab</i> = <i>ac</i> imply <i>b</i> = <i>c</i>? Answer yes or no.',{w:['yes']},'Multiply on the left by a⁻¹: a⁻¹ab = a⁻¹ac gives b = c. Cancellation holds in every group.'],
['powers,inverses','In a group, <i>a</i><sup>4</sup> = <i>e</i>. Then <i>a</i><sup>−1</sup> = <i>a</i><sup><i>k</i></sup> for which <i>k</i> with 0 ≤ <i>k</i> < 4?',{n:3},'a · a³ = a⁴ = e, so a³ is the inverse of a.'],
['inverses,groups,proof','Prove that in any group, (<i>ab</i>)<sup>−1</sup> = <i>b</i><sup>−1</sup><i>a</i><sup>−1</sup>.',{proof:[
  'Compute (ab)(b<sup>−1</sup>a<sup>−1</sup>) = a(bb<sup>−1</sup>)a<sup>−1</sup> by associativity.',
  ['Since bb<sup>−1</sup> = e, this is aa<sup>−1</sup> = e.',{w:['e','identity','the identity']},'What does a(bb⁻¹)a⁻¹ simplify to? (Type e for the identity.)'],
  'So b<sup>−1</sup>a<sup>−1</sup> is an inverse of ab (similarly (b<sup>−1</sup>a<sup>−1</sup>)(ab) = e).',
  'Inverses in a group are unique, so (ab)<sup>−1</sup> = b<sup>−1</sup>a<sup>−1</sup>.']},
 'The order reverses, like taking off shoes and socks. In an abelian group it is also a⁻¹b⁻¹.'],
['abelian groups,inverses,proof','Prove that if <i>x</i><sup>2</sup> = <i>e</i> for every <i>x</i> in a group <i>G</i>, then <i>G</i> is abelian.',{proof:[
  ['x<sup>2</sup> = e means x · x = e, so every element is its own inverse: x<sup>−1</sup> = x.',{w:['x']},'What is x⁻¹ when x² = e?'],
  'Let a, b ∈ G. Then ab is also its own inverse: ab = (ab)<sup>−1</sup>.',
  'By the rule for inverses of products, (ab)<sup>−1</sup> = b<sup>−1</sup>a<sup>−1</sup> = ba.',
  'So ab = ba for all a, b, and G is abelian.']},
 'Combine the hypothesis with (ab)⁻¹ = b⁻¹a⁻¹.'],
['inverses,groups,proof','Prove that in a group, if <i>ab</i> = <i>e</i> then <i>ba</i> = <i>e</i>.',{proof:[
  'Multiply ab = e on the right by b<sup>−1</sup>: abb<sup>−1</sup> = eb<sup>−1</sup>.',
  'So a = b<sup>−1</sup>.',
  ['Then ba = bb<sup>−1</sup> = e.',{w:['e','identity','the identity']},'What is bb⁻¹? (Type e for the identity.)'],
  'Hence ba = e: a one-sided inverse in a group is a two-sided inverse.']},
 'This is why one only needs to check xy = e to know that y = x⁻¹.']],
g:[
['equations in groups,modular arithmetic','Solving an equation in ℤn',()=>{const n=R(5,30),a=R(1,n-1),b=R(0,n-1);
  return{q:`Solve ${a} + <i>x</i> = ${b} in ${Zn(n)} (addition mod ${n}). Give <i>x</i> from 0 to ${n-1}.`,a:md(b-a,n),
  ex:`Add the inverse of ${a}, which is ${n-a}: x = ${b} + ${n-a} = ${md(b-a,n)} (mod ${n}).`}}],
['equations in groups,units','Solving ax = b modulo a prime',()=>{const p=pick(PR),a=R(2,p-1),b=R(1,p-1),x=md(inv(a,p)*b,p);
  return{q:`Solve ${a}<i>x</i> = ${b} in the multiplicative group of nonzero residues mod ${p}. Give <i>x</i> from 1 to ${p-1}.`,a:x,
  ex:`x = ${a}⁻¹ · ${b}. Here ${a}⁻¹ = ${inv(a,p)}, so x = ${inv(a,p)} · ${b} = ${inv(a,p)*b} ≡ ${x} (mod ${p}). Check: ${a} · ${x} = ${a*x} ≡ ${b}.`}}]]},

{id:'5',t:'Subgroups',
q:[
['subgroups','Is the set of odd integers a subgroup of (ℤ, +)? Answer yes or no.',{w:['no']},'It does not contain the identity 0, and 1 + 1 = 2 is not odd.'],
['subgroups,modular arithmetic','Is {0, 3, 6, 9} a subgroup of ℤ<sub>12</sub>? Answer yes or no.',{w:['yes']},'It is closed (sums of multiples of 3 mod 12 are multiples of 3), contains 0, and 3 and 9, 6 and 6 are inverse pairs. It is ⟨3⟩.'],
['subgroups,modular arithmetic','Is {0, 2, 5} a subgroup of ℤ<sub>6</sub>? Answer yes or no.',{w:['no']},'2 + 2 = 4 is not in the set, and the inverse of 2 (which is 4) is missing.'],
['subgroups,intersection,proof','Let <i>H</i> and <i>K</i> be subgroups of <i>G</i>. Prove that <i>H</i> ∩ <i>K</i> is a subgroup of <i>G</i>.',{proof:[
  ['e is in H and in K, so e ∈ H ∩ K, which is therefore not empty.',{w:['no']},'Can H ∩ K be empty? Answer yes or no.'],
  'Closure: if a, b ∈ H ∩ K, then ab ∈ H (H is a subgroup) and ab ∈ K, so ab ∈ H ∩ K.',
  'Inverses: if a ∈ H ∩ K, then a<sup>−1</sup> ∈ H and a<sup>−1</sup> ∈ K, so a<sup>−1</sup> ∈ H ∩ K.',
  'So H ∩ K is a subgroup.']},
 'Check the subgroup conditions one by one, using each of H and K. A union of subgroups is usually not a subgroup.'],
['subgroups,abelian groups,proof','Let <i>G</i> be an abelian group. Prove that <i>H</i> = {<i>x</i> ∈ <i>G</i> : <i>x</i><sup>2</sup> = <i>e</i>} is a subgroup.',{proof:[
  'e<sup>2</sup> = e, so e ∈ H.',
  ['If a, b ∈ H, then (ab)<sup>2</sup> = abab = aabb = a<sup>2</sup>b<sup>2</sup> = e, so ab ∈ H.',{w:['commutativity','abelian','commutative','g is abelian','that g is abelian']},'What property of G did the closure step use?'],
  'If a ∈ H, then (a<sup>−1</sup>)<sup>2</sup> = (a<sup>2</sup>)<sup>−1</sup> = e<sup>−1</sup> = e, so a<sup>−1</sup> ∈ H.',
  'So H is a subgroup of G.']},
 'In S₃ the elements with x² = e are e and the three transpositions, and they do not form a subgroup: commutativity matters.']],
g:[
['subgroups,gcd','Subgroup generated by two integers',()=>{const d=R(2,9),a=d*R(2,9),b=d*R(2,9),g=gcd(a,b);
  return{q:`The subgroup of (ℤ, +) generated by ${a} and ${b} is <i>m</i>ℤ for one positive integer <i>m</i>. Find <i>m</i>.`,a:g,
  ex:`The subgroup is {${a}x + ${b}y : x, y ∈ ℤ}, the multiples of gcd(${a}, ${b}) = ${g}, by Bézout’s identity.`}}]]},

{id:'6',t:'Functions',
q:[
['bijections,inverse functions','<i>f</i>: ℝ → ℝ is <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> + 1. It is a bijection. Give <i>f</i><sup>−1</sup>(<i>x</i>) as an expression in <i>x</i>.',{e:'cbrt(x-1)',show:'∛(<i>x</i> − 1)'},'Solve y = x³ + 1: x = ∛(y − 1). Every real has exactly one real cube root, so f is one-to-one and onto.'],
['injective functions,surjective functions','<i>f</i>: ℤ → ℤ is <i>f</i>(<i>n</i>) = 2<i>n</i>. Is it injective, surjective, both or neither? Answer with one word.',{w:['injective','one-to-one','one to one']},'2m = 2n forces m = n, so it is injective; 1 is not in the range, so it is not surjective.'],
['composition','<i>f</i>(<i>x</i>) = 2<i>x</i> + 1 and <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup>. Give (<i>g</i> ∘ <i>f</i>)(<i>x</i>) as an expression in <i>x</i>.',{e:'(2x+1)^2',show:'(2<i>x</i> + 1)<sup>2</sup>'},'(g ∘ f)(x) = g(f(x)) = (2x + 1)². Composition applies the right-hand function first.'],
['injective functions,composition,proof','Prove that if <i>f</i>: <i>A</i> → <i>B</i> and <i>g</i>: <i>B</i> → <i>C</i> are injective, then <i>g</i> ∘ <i>f</i> is injective.',{proof:[
  'Suppose (g ∘ f)(a) = (g ∘ f)(b), that is, g(f(a)) = g(f(b)).',
  ['g is injective, so f(a) = f(b).',{w:['f(a) = f(b)','f(a)=f(b)']},'What does injectivity of g give from g(f(a)) = g(f(b))?'],
  'f is injective, so a = b.',
  'Hence g ∘ f is injective.']},
 'To prove injective, assume two outputs are equal and show the inputs are.'],
['surjective functions,composition,proof','Prove that if <i>g</i> ∘ <i>f</i> is surjective (with <i>f</i>: <i>A</i> → <i>B</i>, <i>g</i>: <i>B</i> → <i>C</i>), then <i>g</i> is surjective.',{proof:[
  'Let z ∈ C.',
  'g ∘ f is surjective, so there is a ∈ A with g(f(a)) = z.',
  ['Let y = f(a), an element of B. Then g(y) = z.',{w:['f(a)','f a']},'Which element of B does g send to z?'],
  'So every z ∈ C has a preimage under g, and g is surjective.']},
 'f need not be surjective here: only the last map in the chain must reach everything.']],
g:[
['injective functions,counting','Counting injective functions',()=>{const k=R(2,4),n=k+R(0,4);let v=1;for(let i=0;i<k;i++)v*=n-i;
  return{q:`How many injective functions are there from a set of ${k} elements to a set of ${n} elements?`,a:v,
  ex:`The first element has ${n} possible images, the next ${n-1}, and so on: ${Array.from({length:k},(_,i)=>n-i).join(' · ')} = ${v}.`}}],
['surjective functions,counting','Counting surjective functions',()=>{const m=R(2,3),k=R(m,6),v=m===2?2**k-2:3**k-3*2**k+3;
  return{q:`How many surjective functions are there from a set of ${k} elements onto a set of ${m} elements?`,a:v,
  ex:m===2?`All 2<sup>${k}</sup> functions, minus the 2 constant ones: ${v}.`:`Inclusion–exclusion: 3<sup>${k}</sup> − 3 · 2<sup>${k}</sup> + 3 · 1 = ${v}.`}}]]},

{id:'7',t:'Groups of permutations',
q:[
['symmetric groups','How many elements has the symmetric group <i>S</i><sub>4</sub>?',{n:24},'Permutations of 4 objects: 4! = 24.'],
['symmetric groups,abelian groups','Is <i>S</i><sub>3</sub> abelian? Answer yes or no.',{w:['no']},'With σ = (1 2) and τ = (1 3): στ = (1 3 2) but τσ = (1 2 3).'],
['symmetric groups,stabilizers','How many permutations in <i>S</i><sub>3</sub> fix the element 1?',{n:2},'They permute {2, 3} freely: the identity and (2 3).'],
['symmetric groups,abelian groups,proof','Prove that <i>S<sub>n</sub></i> is not abelian for <i>n</i> ≥ 3.',{proof:[
  'Let σ swap 1 and 2 and τ swap 1 and 3, fixing everything else.',
  ['(στ)(1) = σ(τ(1)) = σ(3) = 3.',{n:3},'What is (στ)(1)?'],
  ['(τσ)(1) = τ(σ(1)) = τ(2) = 2.',{n:2},'What is (τσ)(1)?'],
  'So στ ≠ τσ, and S<sub>n</sub> is not abelian.']},
 'One counterexample disproves a universal claim. For n ≤ 2, Sₙ is abelian.']],
g:[
['permutations,composition','Composing permutations',()=>{const n=R(4,6),s=rperm(n),t=rperm(n),st=comp(s,t);
  return{q:`In <i>S</i><sub>${n}</sub>, σ sends 1, 2, …, ${n} to ${s.join(', ')} and τ sends them to ${t.join(', ')}. With (στ)(<i>x</i>) = σ(τ(<i>x</i>)), give the images of 1, 2, …, ${n} under στ, separated by commas.`,a:{l:st},
  ex:`Apply τ first, then σ: ${st.map((y,i)=>`${i+1} → ${t[i]} → ${y}`).join('; ')}.`}}],
['permutations,inverses','Inverse of a permutation',()=>{const n=R(4,7),s=rperm(n),q=pinv(s);
  return{q:`σ ∈ <i>S</i><sub>${n}</sub> sends 1, 2, …, ${n} to ${s.join(', ')}. Give the images of 1, 2, …, ${n} under σ<sup>−1</sup>, separated by commas.`,a:{l:q},
  ex:`σ<sup>−1</sup>(y) is the x with σ(x) = y: ${q.map((x,i)=>`σ(${x}) = ${i+1}`).join(', ')}.`}}],
['permutations,composition','One value of a composition',()=>{const n=R(5,7),s=rperm(n),t=rperm(n),k=R(1,n),v=t[s[k-1]-1];
  return{q:`σ ∈ <i>S</i><sub>${n}</sub> sends 1, …, ${n} to ${s.join(', ')}; τ sends them to ${t.join(', ')}. Find (τσ)(${k}), where (τσ)(<i>x</i>) = τ(σ(<i>x</i>)).`,a:v,
  ex:`σ(${k}) = ${s[k-1]}, then τ(${s[k-1]}) = ${v}.`}}]]},

{id:'8',t:'Permutations of a finite set',
q:[
['alternating groups','How many elements has the alternating group <i>A</i><sub>5</sub>?',{n:60},'Half of the 5! = 120 permutations are even.'],
['cycles,counting','How many 3-cycles are there in <i>S</i><sub>4</sub>?',{n:8},'Choose the 3 elements (4 ways); each set gives 2 different 3-cycles: 8.'],
['alternating groups,parity,proof','Prove that <i>A<sub>n</sub></i>, the set of even permutations, is a subgroup of <i>S<sub>n</sub></i>.',{proof:[
  'The identity is a product of zero transpositions (or of (1 2)(1 2)), so it is even.',
  'If α and β are even, products of r and s transpositions with r, s even, then αβ is a product of r + s transpositions, an even number.',
  ['If α = t<sub>1</sub>t<sub>2</sub>…t<sub>m</sub>, then α<sup>−1</sup> = t<sub>m</sub>…t<sub>2</sub>t<sub>1</sub> (each transposition is its own inverse), a product of m transpositions.',{e:'m',v:'m',d:[1,9],show:'<i>m</i>'},'How many transpositions are in that product for α⁻¹? Give an expression in m.'],
  'So the inverse of an even permutation is even, and A<sub>n</sub> is a subgroup.']},
 'Parity is well defined: no permutation is both a product of an even and of an odd number of transpositions. That is the hard theorem behind this.'],
['cycles,order of a permutation','What is the order of a 5-cycle?',{n:5},'Each application moves every element of the cycle one step round; after 5 steps all are back, and not before.']],
g:[
['order of a permutation,cycles','Order of a permutation',()=>{let p;do{p=rperm(R(5,8))}while(pord(p)===1);
  return{q:`Find the order of the permutation ${cyc(p)} in <i>S</i><sub>${p.length}</sub>.`,a:pord(p),
  ex:`The order of a product of disjoint cycles is the lcm of their lengths: lcm(${cycles(p).filter(c=>c.length>1).map(c=>c.length).join(', ')}) = ${pord(p)}.`}}],
['parity,transpositions','Parity of a permutation',()=>{let p;do{p=rperm(R(4,8))}while(pord(p)===1);const t=ptr(p);
  return{q:`Is the permutation ${cyc(p)} in <i>S</i><sub>${p.length}</sub> even or odd? Answer even or odd.`,a:{w:[t%2?'odd':'even']},
  ex:`A k-cycle is a product of k − 1 transpositions. Here: ${cycles(p).filter(c=>c.length>1).map(c=>c.length-1).join(' + ')} = ${t}, which is ${t%2?'odd':'even'}.`}}],
['transpositions,cycles','Writing a permutation with transpositions',()=>{let p;do{p=rperm(R(4,8))}while(pord(p)===1);const t=ptr(p);
  return{q:`Write ${cyc(p)} as a product of transpositions, splitting each cycle (<i>a</i><sub>1</sub> … <i>a<sub>k</sub></i>) as (<i>a</i><sub>1</sub> <i>a<sub>k</sub></i>)…(<i>a</i><sub>1</sub> <i>a</i><sub>2</sub>). How many transpositions do you get?`,a:t,
  ex:`Each k-cycle gives k − 1: ${cycles(p).filter(c=>c.length>1).map(c=>c.length-1).join(' + ')} = ${t}. (This is the fewest possible.)`}}]]},

{id:'9',t:'Isomorphism',
q:[
['isomorphism,cyclic groups','Is ℤ<sub>4</sub> isomorphic to ℤ<sub>2</sub> × ℤ<sub>2</sub>? Answer yes or no.',{w:['no']},'ℤ₄ has an element of order 4 (namely 1), while every element of ℤ₂ × ℤ₂ has order 1 or 2. An isomorphism preserves orders.'],
['isomorphism,inverse functions','ln is an isomorphism from (ℝ<sub>>0</sub>, ·) to (ℝ, +). Give its inverse as an expression in <i>x</i>.',{e:'exp(x)',show:'<i>e</i><sup><i>x</i></sup>'},'e<sup>x+y</sup> = e<sup>x</sup>e<sup>y</sup>: the exponential turns sums into products, undoing ln.'],
['isomorphism,abelian groups','Are ℤ<sub>6</sub> and <i>S</i><sub>3</sub> isomorphic? Answer yes or no.',{w:['no']},'Both have 6 elements, but ℤ₆ is abelian and S₃ is not, and isomorphisms preserve commutativity.'],
['isomorphism,identity element,proof','Prove that if <i>f</i>: <i>G</i> → <i>H</i> is an isomorphism, then <i>f</i>(<i>e<sub>G</sub></i>) = <i>e<sub>H</sub></i>.',{proof:[
  'f(e<sub>G</sub>) = f(e<sub>G</sub>e<sub>G</sub>) = f(e<sub>G</sub>)f(e<sub>G</sub>).',
  'Also f(e<sub>G</sub>) = f(e<sub>G</sub>)e<sub>H</sub>.',
  ['So f(e<sub>G</sub>)f(e<sub>G</sub>) = f(e<sub>G</sub>)e<sub>H</sub>, and cancelling f(e<sub>G</sub>) on the left gives f(e<sub>G</sub>) = e<sub>H</sub>.',{w:['cancellation','cancel','cancelling','the cancellation law']},'Which law of groups finishes the proof?'],
  'This uses only that f preserves the operation.']},
 'The same argument shows f(a⁻¹) = f(a)⁻¹ for any homomorphism.'],
['isomorphism,abelian groups,proof','Prove that if <i>G</i> ≅ <i>H</i> and <i>G</i> is abelian, then <i>H</i> is abelian.',{proof:[
  'Let f: G → H be an isomorphism, and let x, y ∈ H.',
  ['f is surjective, so x = f(a) and y = f(b) for some a, b ∈ G.',{w:['surjective','onto','surjectivity']},'Which property of f gives the preimages a and b?'],
  'Then xy = f(a)f(b) = f(ab) = f(ba) = f(b)f(a) = yx, using that G is abelian.',
  'So H is abelian.']},
 'Isomorphic groups share every property defined from the operation alone.']],
g:[
['automorphisms,modular arithmetic','Inverting an automorphism of ℤn',()=>{const n=R(7,20);let k;do{k=R(2,n-1)}while(gcd(k,n)!==1);const b=R(1,n-1),x=md(inv(k,n)*b,n);
  return{q:`<i>f</i>: ${Zn(n)} → ${Zn(n)}, <i>f</i>(<i>x</i>) = ${k}<i>x</i> mod ${n}, is an isomorphism. Find <i>f</i><sup>−1</sup>(${b}), from 0 to ${n-1}.`,a:x,
  ex:`Solve ${k}x ≡ ${b} (mod ${n}): ${k}⁻¹ ≡ ${inv(k,n)}, so x ≡ ${inv(k,n)} · ${b} ≡ ${x}. Check: ${k} · ${x} = ${k*x} ≡ ${b}.`}}],
['automorphisms,cyclic groups','Counting automorphisms of ℤn',()=>{const n=R(5,40);
  return{q:`How many isomorphisms are there from ${Zn(n)} to itself?`,a:phi(n),
  ex:`An automorphism must send the generator 1 to another generator, and the generators of ${Zn(n)} are the k coprime to ${n}: φ(${n}) = ${phi(n)}.`}}]]});
SECS.push(
{id:'10',t:'Order of group elements',
q:[
['order of an element,inverses,proof','Prove that in any group, <i>a</i> and <i>a</i><sup>−1</sup> have the same order.',{proof:[
  'For any n, (a<sup>−1</sup>)<sup>n</sup> = (a<sup>n</sup>)<sup>−1</sup>.',
  ['So a<sup>n</sup> = e exactly when (a<sup>−1</sup>)<sup>n</sup> = e<sup>−1</sup> = e.',{w:['e','identity','the identity']},'What is e⁻¹? (Type e for the identity.)'],
  'The positive n with a<sup>n</sup> = e are the same as those with (a<sup>−1</sup>)<sup>n</sup> = e.',
  'So the least such n is the same, or there is none for either: a and a<sup>−1</sup> have the same order (finite or infinite).']},
 'Compare the sets of exponents that give e, not just one exponent.'],
['order of an element,division algorithm,proof','Prove that if <i>a</i> has order <i>n</i> and <i>a<sup>m</sup></i> = <i>e</i>, then <i>n</i> divides <i>m</i>.',{proof:[
  'Divide: m = nq + r with 0 ≤ r < n.',
  ['Then a<sup>r</sup> = a<sup>m</sup>(a<sup>n</sup>)<sup>−q</sup> = e · e = e.',{w:['e','identity','the identity']},'What is a^r? (Type e for the identity.)'],
  ['n is the least positive power giving e, and r < n, so r cannot be positive: r = 0.',{n:0},'What must r be?'],
  'So m = nq, and n divides m.']},
 'The division algorithm plus minimality: the standard way to prove divisibility in group theory.'],
['order of an element','In a group, do <i>ab</i> and <i>ba</i> always have the same order? Answer yes or no.',{w:['yes']},'ba = a⁻¹(ab)a is a conjugate of ab, and (a⁻¹xa)ⁿ = a⁻¹xⁿa, which is e exactly when xⁿ = e.']],
g:[
['order of an element,modular arithmetic','Order of an element of ℤn',()=>{const n=R(6,40),a=R(1,n-1),o=n/gcd(a,n);
  return{q:`Find the order of ${a} in ${Zn(n)} (addition mod ${n}).`,a:o,
  ex:`k · ${a} ≡ 0 (mod ${n}) first when k = ${n}/gcd(${a}, ${n}) = ${n}/${gcd(a,n)} = ${o}.`}}],
['order of an element,units','Order modulo a prime',()=>{const p=pick(PR),a=R(2,p-1),o=ordm(a,p);
  return{q:`Find the order of ${a} in the multiplicative group of nonzero residues mod ${p}.`,a:o,
  ex:`Powers of ${a} mod ${p}: ${Array.from({length:o},(_,i)=>pw(a,i+1,p)).join(', ')}. The first 1 is at power ${o} (which divides ${p-1}).`}}],
['order of an element,powers','Reducing a power',()=>{const m=R(3,12),k=R(m+1,200);
  return{q:`<i>a</i> has order ${m} in a group. Find the smallest <i>r</i> ≥ 0 with <i>a</i><sup>${k}</sup> = <i>a<sup>r</sup></i>.`,a:k%m,
  ex:`${k} = ${m} · ${Math.floor(k/m)} + ${k%m}, and a<sup>${m}</sup> = e, so a<sup>${k}</sup> = a<sup>${k%m}</sup>.`}}],
['order of an element,powers,gcd','Order of a power',()=>{const m=R(4,36),k=R(2,m-1),o=m/gcd(k,m);
  return{q:`<i>a</i> has order ${m}. Find the order of <i>a</i><sup>${k}</sup>.`,a:o,
  ex:`The order of a<sup>k</sup> is n/gcd(k, n) = ${m}/gcd(${k}, ${m}) = ${m}/${gcd(k,m)} = ${o}.`}}]]},

{id:'11',t:'Cyclic groups',
q:[
['cyclic groups,units','Is the group of units of ℤ<sub>8</sub>, {1, 3, 5, 7} under multiplication, cyclic? Answer yes or no.',{w:['no']},'3² = 5² = 7² = 1 mod 8, so no element has order 4.'],
['cyclic groups,abelian groups,proof','Prove that every cyclic group is abelian.',{proof:[
  'Let G = ⟨a⟩, and let x, y ∈ G.',
  'Then x = a<sup>m</sup> and y = a<sup>n</sup> for some integers m, n.',
  ['xy = a<sup>m</sup>a<sup>n</sup> = a<sup>m+n</sup>.',{e:'m+n',v:'m,n',show:'<i>m</i> + <i>n</i>'},'xy is a to which power? Give an expression in m and n.'],
  'Likewise yx = a<sup>n+m</sup> = a<sup>m+n</sup>, so xy = yx.']},
 'Powers of one element always commute with each other.'],
['cyclic groups,subgroups,division algorithm,proof','Prove that every subgroup of a cyclic group is cyclic.',{proof:[
  'Let G = ⟨a⟩ and H a subgroup. If H = {e}, H = ⟨e⟩ is cyclic.',
  'Otherwise H contains some a<sup>k</sup> with k ≠ 0, and then a<sup>−k</sup> too, so let m be the least positive integer with a<sup>m</sup> ∈ H.',
  'Take any a<sup>k</sup> ∈ H and divide: k = mq + r with 0 ≤ r < m. Then a<sup>r</sup> = a<sup>k</sup>(a<sup>m</sup>)<sup>−q</sup> ∈ H.',
  ['By the choice of m, r is not positive, so r = 0.',{n:0},'What must r be?'],
  'So every element of H is a power of a<sup>m</sup>: H = ⟨a<sup>m</sup>⟩.']},
 'The same least-element argument shows every subgroup of ℤ is nℤ.']],
g:[
['cyclic groups,generators','Number of generators of ℤn',()=>{const n=R(6,48);
  return{q:`How many elements of ${Zn(n)} generate the whole group?`,a:phi(n),
  ex:`k generates ${Zn(n)} exactly when gcd(k, ${n}) = 1. There are φ(${n}) = ${phi(n)} such k.`}}],
['cyclic groups,subgroups','Size of a cyclic subgroup of ℤn',()=>{const n=R(8,48),a=R(2,n-1);
  return{q:`How many elements are in the subgroup ⟨${a}⟩ of ${Zn(n)}?`,a:n/gcd(a,n),
  ex:`⟨${a}⟩ = ⟨gcd(${a}, ${n})⟩ = ⟨${gcd(a,n)}⟩ = {0, ${gcd(a,n)}, ${2*gcd(a,n)}, …}, with ${n}/${gcd(a,n)} = ${n/gcd(a,n)} elements.`}}],
['cyclic groups,subgroups,divisors','Number of subgroups of ℤn',()=>{const n=pick([6,8,10,12,15,16,18,20,24,28,30,36,40,42,48,60]);
  return{q:`How many subgroups does ${Zn(n)} have?`,a:divs(n).length,
  ex:`A cyclic group of order n has exactly one subgroup for each divisor of n. The divisors of ${n} are ${divs(n).join(', ')}: ${divs(n).length} subgroups.`}}],
['cyclic groups,order of an element','Elements of a given order in ℤn',()=>{const n=pick([12,18,20,24,30,36,40,48,60]),d=pick(divs(n).filter(x=>x>1));
  return{q:`How many elements of ${Zn(n)} have order exactly ${d}?`,a:phi(d),
  ex:`They are the generators of the unique subgroup of order ${d}, which is cyclic: φ(${d}) = ${phi(d)}.`}}]]},

{id:'12',t:'Partitions and equivalence relations',
q:[
['equivalence relations,modular arithmetic','On ℤ, <i>a</i> ~ <i>b</i> when 5 divides <i>a</i> − <i>b</i>. How many equivalence classes are there?',{n:5},'The classes are the residues 0, 1, 2, 3, 4 mod 5.'],
['equivalence relations,transitivity','On ℝ, <i>a</i> ~ <i>b</i> when |<i>a</i> − <i>b</i>| ≤ 1. Is ~ an equivalence relation? Answer yes or no.',{w:['no']},'It is reflexive and symmetric, but not transitive: 0 ~ 1 and 1 ~ 2, yet 0 is not ~ 2.'],
['partitions,counting','How many partitions does a 4-element set have?',{n:15},'By block sizes: 4 (1 way), 3+1 (4), 2+2 (3), 2+1+1 (6), 1+1+1+1 (1). Total 15, the Bell number B₄.'],
['equivalence relations,partitions','Two equivalence classes of the same equivalence relation share an element. Must they be equal? Answer yes or no.',{w:['yes']},'If c ~ a and c ~ b, then a ~ b by symmetry and transitivity, so [a] = [b]. Classes are equal or disjoint, which is why they partition the set.'],
['equivalence relations,subgroups,proof','Let <i>H</i> be a subgroup of <i>G</i>, and define <i>a</i> ~ <i>b</i> when <i>ab</i><sup>−1</sup> ∈ <i>H</i>. Prove that ~ is an equivalence relation.',{proof:[
  ['Reflexive: aa<sup>−1</sup> = e ∈ H, so a ~ a.',{w:['e','identity','the identity']},'What is aa⁻¹? (Type e for the identity.)'],
  'Symmetric: if ab<sup>−1</sup> ∈ H, then its inverse (ab<sup>−1</sup>)<sup>−1</sup> = ba<sup>−1</sup> ∈ H, so b ~ a.',
  'Transitive: if ab<sup>−1</sup> ∈ H and bc<sup>−1</sup> ∈ H, their product (ab<sup>−1</sup>)(bc<sup>−1</sup>) = ac<sup>−1</sup> ∈ H, so a ~ c.',
  'So ~ is an equivalence relation. Its classes are the right cosets Ha.']},
 'Each property of the relation comes from one subgroup property: identity, inverses, closure.']],
g:[
['equivalence relations,counting','Size of an equivalence class',()=>{const N=R(20,60),k=R(3,9),a=R(1,k);let c=0;for(let x=1;x<=N;x++)if(md(x-a,k)===0)c++;
  return{q:`On {1, 2, …, ${N}}, <i>x</i> ~ <i>y</i> when <i>x</i> − <i>y</i> is divisible by ${k}. How many elements are in the class of ${a}?`,a:c,
  ex:`The class of ${a} is ${a}, ${a+k}, ${a+2*k}, … up to ${N}: ⌊(${N} − ${a})/${k}⌋ + 1 = ${c} elements.`}}],
['equivalence relations,partitions','Classes of a relation on pairs',()=>{const n=R(3,8);
  return{q:`On the set of ordered pairs (<i>x</i>, <i>y</i>) with <i>x</i>, <i>y</i> ∈ {1, …, ${n}}, say (<i>x</i>, <i>y</i>) ~ (<i>u</i>, <i>v</i>) when <i>x</i> + <i>y</i> = <i>u</i> + <i>v</i>. How many equivalence classes are there?`,a:2*n-1,
  ex:`The classes are labelled by the sum, which takes every value from 2 to ${2*n}: ${2*n-1} classes.`}}]]},

{id:'13',t:'Counting cosets',
q:[
['lagrange theorem,groups','A group has order 15. Which of 3, 4 and 5 cannot be the order of one of its subgroups?',{n:4},'By Lagrange’s theorem a subgroup’s order divides 15, and 4 does not.','alg-1frgt5m'],
['lagrange theorem,order of an element','A group has order 35. List every possible order of its elements, separated by commas.',{l:[1,5,7,35],set:1},'The order of an element is the order of the cyclic subgroup it generates, so it divides 35: 1, 5, 7 or 35.'],
['lagrange theorem,cosets,proof','Prove Lagrange’s theorem: if <i>H</i> is a subgroup of a finite group <i>G</i>, then |<i>H</i>| divides |<i>G</i>|.',{proof:[
  'The left cosets aH partition G (they are the classes of an equivalence relation).',
  ['Each coset aH has exactly |H| elements: h ↦ ah is a bijection H → aH, onto by definition and one-to-one by cancellation. If |H| = m, then |aH| = m.',{e:'m',v:'m',d:[1,9],show:'<i>m</i>'},'If |H| = m, how many elements has aH?'],
  'If there are k cosets, then counting G coset by coset gives |G| = k|H|.',
  'So |H| divides |G|, with quotient k = [G : H], the index.']},
 'The proof shows more: |G| = [G : H] · |H|.'],
['cyclic groups,lagrange theorem,proof','Prove that every group of prime order <i>p</i> is cyclic.',{proof:[
  'p ≥ 2, so G has an element a ≠ e.',
  'By Lagrange, |⟨a⟩| divides p, so it is 1 or p.',
  ['⟨a⟩ contains e and a ≠ e, so |⟨a⟩| > 1 and |⟨a⟩| = p.',{e:'p',v:'p',d:[2,9],show:'<i>p</i>'},'What is the order of ⟨a⟩? Give it in terms of p.'],
  'So ⟨a⟩ = G, and G is cyclic (any element other than e generates it).']},
 'So there is only one group of each prime order, up to isomorphism: ℤₚ.']],
g:[
['cosets,index','Index of a subgroup of ℤn',()=>{const n=R(8,48),a=R(2,n-1);
  return{q:`Find the index [${Zn(n)} : ⟨${a}⟩], the number of cosets of ⟨${a}⟩ in ${Zn(n)}.`,a:gcd(a,n),
  ex:`|⟨${a}⟩| = ${n}/gcd(${a}, ${n}) = ${n/gcd(a,n)}, so the index is ${n}/${n/gcd(a,n)} = ${gcd(a,n)}.`}}],
['cosets,modular arithmetic','Listing a coset',()=>{const n=pick([12,15,18,20,24]),d=pick(divs(n).filter(x=>x>1&&x<n)),b=R(1,d-1),el=[];for(let x=b;x<n;x+=d)el.push(x);
  return{q:`List the elements of the coset ${b} + ⟨${d}⟩ in ${Zn(n)}, separated by commas.`,a:{l:el,set:1},
  ex:`⟨${d}⟩ = {${Array.from({length:n/d},(_,i)=>i*d).join(', ')}}; add ${b} to each: {${el.join(', ')}}.`}}],
['lagrange theorem,units,modular arithmetic','Fermat’s little theorem',()=>{const p=pick(PR),a=R(2,p-1),k=R(50,500),r=k%(p-1);
  return{q:`Compute ${a}<sup>${k}</sup> mod ${p}. Give a number from 0 to ${p-1}.`,a:pw(a,k,p),
  ex:`The nonzero residues mod ${p} form a group of order ${p-1}, so by Lagrange ${a}<sup>${p-1}</sup> ≡ 1. ${k} = ${p-1} · ${Math.floor(k/(p-1))} + ${r}, so ${a}<sup>${k}</sup> ≡ ${a}<sup>${r}</sup> ≡ ${pw(a,k,p)}.`}}]]},

{id:'14',t:'Homomorphisms',
q:[
['homomorphisms,null space,injective functions','The kernel of a group homomorphism plays the role of the null space of a linear map. A homomorphism <i>f</i> has trivial kernel {<i>e</i>} exactly when <i>f</i> is what? Answer injective or surjective.',{w:['injective','one-to-one','one to one']},'Both collect what is sent to the identity, and the map is injective exactly when they are trivial: f(a) = f(b) iff ab⁻¹ ∈ ker f.','alg-b1dq22'],
['homomorphisms','Is <i>f</i>: (ℤ, +) → (ℤ, +), <i>f</i>(<i>x</i>) = <i>x</i> + 1, a homomorphism? Answer yes or no.',{w:['no']},'f(0) = 1 is not the identity 0. (Also f(x + y) = x + y + 1 ≠ f(x) + f(y) = x + y + 2.)'],
['normal subgroups,homomorphisms','det: GL<sub>2</sub>(ℝ) → ℝ<sup>∗</sup> is a homomorphism with kernel SL<sub>2</sub>(ℝ). Is SL<sub>2</sub>(ℝ) a normal subgroup of GL<sub>2</sub>(ℝ)? Answer yes or no.',{w:['yes']},'Every kernel is normal: det(BAB⁻¹) = det A = 1 when det A = 1.'],
['kernels,subgroups,proof','Let <i>f</i>: <i>G</i> → <i>H</i> be a homomorphism. Prove that its kernel <i>K</i> = {<i>a</i> : <i>f</i>(<i>a</i>) = <i>e</i>} is a subgroup of <i>G</i>.',{proof:[
  'f(e) = e (homomorphisms send identity to identity), so e ∈ K.',
  ['If a, b ∈ K, then f(ab) = f(a)f(b) = ee = e, so ab ∈ K.',{w:['e','identity','the identity']},'What is f(a)f(b) for a, b in K? (Type e.)'],
  'If a ∈ K, then f(a<sup>−1</sup>) = f(a)<sup>−1</sup> = e<sup>−1</sup> = e, so a<sup>−1</sup> ∈ K.',
  'So K is a subgroup.']},
 'The kernel is in fact normal, which is what makes quotients by kernels possible.'],
['kernels,normal subgroups,proof','Let <i>f</i>: <i>G</i> → <i>H</i> be a homomorphism with kernel <i>K</i>. Prove that <i>K</i> is normal: <i>xax</i><sup>−1</sup> ∈ <i>K</i> for all <i>a</i> ∈ <i>K</i>, <i>x</i> ∈ <i>G</i>.',{proof:[
  'Let a ∈ K and x ∈ G.',
  'f(xax<sup>−1</sup>) = f(x)f(a)f(x<sup>−1</sup>) = f(x) e f(x)<sup>−1</sup>.',
  ['f(x) f(x)<sup>−1</sup> = e.',{w:['e','identity','the identity']},'What does f(x) e f(x)⁻¹ simplify to? (Type e.)'],
  'So xax<sup>−1</sup> ∈ K, and K is closed under conjugation: K is normal.']},
 'Conjugation inside G becomes conjugation inside H, which fixes the identity.']],
g:[
['kernels,homomorphisms,gcd','Kernel of a map from ℤ to ℤn',()=>{const n=R(6,40),k=R(2,n-1),m=n/gcd(k,n);
  return{q:`<i>f</i>: ℤ → ${Zn(n)} is <i>f</i>(<i>x</i>) = ${k}<i>x</i> mod ${n}. Its kernel is <i>m</i>ℤ for a positive integer <i>m</i>. Find <i>m</i>.`,a:m,
  ex:`${k}x ≡ 0 (mod ${n}) exactly when ${n}/gcd(${k}, ${n}) = ${m} divides x.`}}],
['homomorphisms,images','Image of a homomorphism of ℤn',()=>{const n=pick([12,18,20,24,30,36]),k=R(2,n-1);
  return{q:`<i>f</i>: ${Zn(n)} → ${Zn(n)} is <i>f</i>(<i>x</i>) = ${k}<i>x</i>. How many elements are in its image?`,a:n/gcd(k,n),
  ex:`The image is ⟨${k}⟩ = ⟨${gcd(k,n)}⟩, which has ${n}/${gcd(k,n)} = ${n/gcd(k,n)} elements.`}}]]},

{id:'15',t:'Quotient groups',
q:[
['quotient groups,cosets','In ℤ<sub>12</sub>/⟨4⟩, compute (3 + ⟨4⟩) + (3 + ⟨4⟩). Give the smallest nonnegative representative.',{n:2},'Add representatives: 6 + ⟨4⟩ = {2, 6, 10} = 2 + ⟨4⟩.'],
['normal subgroups,abelian groups','Is every subgroup of an abelian group normal? Answer yes or no.',{w:['yes']},'aH = {ah} = {ha} = Ha when everything commutes.'],
['normal subgroups,symmetric groups','Is {ε, (1 2)} a normal subgroup of <i>S</i><sub>3</sub>? Answer yes or no.',{w:['no']},'(1 3)(1 2)(1 3)⁻¹ = (2 3), which is not in the subgroup.'],
['normal subgroups,index','A subgroup <i>H</i> of <i>G</i> has index 2. Must <i>H</i> be normal? Answer yes or no.',{w:['yes']},'The left cosets are H and G ∖ H, and so are the right cosets, so aH = Ha for every a.'],
['quotient groups,normal subgroups,proof','Let <i>H</i> be normal in <i>G</i>. Prove that coset multiplication is well defined: if <i>aH</i> = <i>a</i>′<i>H</i> and <i>bH</i> = <i>b</i>′<i>H</i>, then <i>abH</i> = <i>a</i>′<i>b</i>′<i>H</i>.',{proof:[
  'From the hypothesis, a′ = ah<sub>1</sub> and b′ = bh<sub>2</sub> for some h<sub>1</sub>, h<sub>2</sub> ∈ H.',
  'Then a′b′ = ah<sub>1</sub>bh<sub>2</sub> = ab(b<sup>−1</sup>h<sub>1</sub>b)h<sub>2</sub>.',
  ['b<sup>−1</sup>h<sub>1</sub>b ∈ H because H is normal.',{w:['normal','normality','h is normal','that h is normal']},'What property of H puts b⁻¹h₁b in H?'],
  'So a′b′ = ab · h for some h ∈ H, which means a′b′H = abH.']},
 'Without normality the product of cosets depends on the representatives chosen, and G/H is not a group.'],
['quotient groups,abelian groups,proof','Prove that if <i>G</i> is abelian and <i>H</i> ≤ <i>G</i>, then <i>G</i>/<i>H</i> is abelian.',{proof:[
  'H is normal since G is abelian, so G/H is a group with (aH)(bH) = abH.',
  ['abH = baH because ab = ba in G.',{w:['ba','bah','ba h']},'ab equals which product in G? (Type it as two letters.)'],
  'So (aH)(bH) = abH = baH = (bH)(aH).',
  'Hence G/H is abelian.']},
 'Quotients inherit every identity that holds for all elements, such as commutativity.']],
g:[
['quotient groups,order of an element','Order of an element of a quotient',()=>{const n=pick([12,18,24,30,36,48]),d=pick(divs(n).filter(x=>x>2&&x<n)),b=R(1,d-1);
  return{q:`In ${Zn(n)}/⟨${d}⟩, find the order of the coset ${b} + ⟨${d}⟩.`,a:d/gcd(b,d),
  ex:`k(${b} + ⟨${d}⟩) is the identity when ${d} divides k·${b}, first at k = ${d}/gcd(${b}, ${d}) = ${d/gcd(b,d)}. (${Zn(n)}/⟨${d}⟩ ≅ ${Zn(d)}.)`}}]]},

{id:'16',t:'The fundamental homomorphism theorem',
q:[
['fundamental homomorphism theorem,alternating groups','The sign map <i>S<sub>n</sub></i> → {1, −1} is onto (for <i>n</i> ≥ 2) with kernel <i>A<sub>n</sub></i>. How many elements has <i>S<sub>n</sub></i>/<i>A<sub>n</sub></i>?',{n:2},'By the FHT, Sₙ/Aₙ ≅ {1, −1}, a group of order 2.'],
['fundamental homomorphism theorem,kernels','<i>f</i>: ℤ<sub>12</sub> → ℤ<sub>4</sub> is a homomorphism onto ℤ<sub>4</sub>. How many elements are in its kernel?',{n:3},'ℤ₁₂/ker f ≅ ℤ₄, so |ker f| = 12/4 = 3. (It is {0, 4, 8}.)'],
['homomorphisms,lagrange theorem','A homomorphism goes from ℤ<sub>6</sub> to ℤ<sub>4</sub>. Its image has order dividing both 6 (by the FHT) and 4 (by Lagrange). What is the largest possible order of the image?',{n:2},'gcd(6, 4) = 2. The map x ↦ 2x mod 4 has image {0, 2}.'],
['fundamental homomorphism theorem,modular arithmetic,proof','Use the FHT to prove that ℤ/<i>n</i>ℤ ≅ ℤ<sub><i>n</i></sub>.',{proof:[
  'Define f: ℤ → ℤ<sub>n</sub> by f(x) = x mod n.',
  'f is a homomorphism: (x + y) mod n = (x mod n) + (y mod n) in ℤ<sub>n</sub>.',
  'f is onto: each residue r is f(r).',
  ['The kernel is the set of multiples of n, nℤ.',{e:'n',v:'n',d:[1,9],show:'<i>n</i>'},'The kernel is the set of multiples of which number? Give it in terms of n.'],
  'By the FHT, ℤ/ker f ≅ f(ℤ), that is, ℤ/nℤ ≅ ℤ<sub>n</sub>.']},
 'To identify a quotient G/K, find a homomorphism out of G that is onto the group you want, with kernel K.'],
['homomorphisms,cyclic groups,proof','Prove that a homomorphic image of a cyclic group is cyclic: if <i>G</i> = ⟨<i>a</i>⟩ and <i>f</i>: <i>G</i> → <i>H</i> is onto, then <i>H</i> = ⟨<i>f</i>(<i>a</i>)⟩.',{proof:[
  'Let h ∈ H. f is onto, so h = f(x) for some x ∈ G.',
  'x = a<sup>k</sup> for some integer k, since G = ⟨a⟩.',
  ['So h = f(a<sup>k</sup>) = f(a)<sup>k</sup>.',{e:'k',v:'k',show:'<i>k</i>'},'h is f(a) to which power?'],
  'Every element of H is a power of f(a), so H = ⟨f(a)⟩ is cyclic.']},
 'By the FHT, the quotients of a cyclic group are cyclic too.']],
g:[
['fundamental homomorphism theorem,kernels','Size of a kernel from the FHT',()=>{const n=pick([12,18,24,30,36,40,48,60]),m=pick(divs(n).filter(x=>x>1&&x<n));
  return{q:`A homomorphism maps a group of order ${n} onto a group of order ${m}. How many elements are in its kernel?`,a:n/m,
  ex:`G/ker f ≅ f(G), so |G|/|ker f| = ${m} and |ker f| = ${n}/${m} = ${n/m}.`}}]]},

{id:'17',t:'Rings: definitions and elementary properties',
q:[
['zero divisors,rings','List the zero divisors of ℤ<sub>6</sub> (nonzero <i>a</i> with <i>ab</i> = 0 for some nonzero <i>b</i>), separated by commas.',{l:[2,3,4],set:1},'2 · 3 = 0 and 4 · 3 = 0. 1 and 5 are units and cannot be zero divisors.'],
['rings,unity','Does the ring 2ℤ of even integers have a unity (a multiplicative identity)? Answer yes or no.',{w:['no']},'1 is not in 2ℤ, and no even e satisfies e · 2 = 2.'],
['rings,commutativity','Is the ring of 2×2 real matrices commutative? Answer yes or no.',{w:['no']},'[[1, 0], [0, 0]] · [[0, 1], [0, 0]] = [[0, 1], [0, 0]], but the product in the other order is the zero matrix.'],
['rings,proof','Prove that in any ring, <i>a</i> · 0 = 0.',{proof:[
  'a · 0 = a(0 + 0), since 0 + 0 = 0.',
  'By the distributive law, a(0 + 0) = a · 0 + a · 0.',
  ['So a · 0 = a · 0 + a · 0, and adding −(a · 0) to both sides gives 0 = a · 0.',{n:0},'What is a · 0?'],
  'The same argument gives 0 · a = 0.']},
 'Distributivity is the only link between addition and multiplication, so it must be used.'],
['rings,negatives,proof','Prove that in any ring, (−<i>a</i>)<i>b</i> = −(<i>ab</i>).',{proof:[
  'Compute ab + (−a)b = (a + (−a))b by the distributive law.',
  ['(a + (−a))b = 0 · b = 0.',{n:0},'What is 0 · b?'],
  'So (−a)b is an additive inverse of ab.',
  'Additive inverses are unique, so (−a)b = −(ab).']},
 'From this, (−a)(−b) = ab follows.']],
g:[
['units,rings','Units of ℤn',()=>{const n=R(6,20),u=[];for(let k=1;k<n;k++)if(gcd(k,n)===1)u.push(k);
  return{q:`List the units (invertible elements) of the ring ${Zn(n)}, separated by commas.`,a:{l:u,set:1},
  ex:`k is a unit mod ${n} exactly when gcd(k, ${n}) = 1: ${u.join(', ')}.`}}],
['rings,modular arithmetic','Computing in the ring ℤn',()=>{const n=R(6,20),a=R(1,n-1),b=R(1,n-1),c=R(2,n-1);
  return{q:`In the ring ${Zn(n)}, compute (${a} + ${b}) · ${c}. Give a number from 0 to ${n-1}.`,a:md((a+b)*c,n),
  ex:`(${a} + ${b}) · ${c} = ${(a+b)*c} ≡ ${md((a+b)*c,n)} (mod ${n}).`}}]]},

{id:'18',t:'Ideals and homomorphisms',
q:[
['ideals','Is ℤ an ideal of the ring ℚ? Answer yes or no.',{w:['no']},'1/2 · 1 = 1/2 is not in ℤ, so ℤ does not absorb multiplication by elements of ℚ. It is a subring, not an ideal.'],
['ring homomorphisms','Is <i>f</i>: ℤ → ℤ, <i>f</i>(<i>x</i>) = 2<i>x</i>, a ring homomorphism? Answer yes or no.',{w:['no']},'It preserves addition, but f(1 · 1) = 2 while f(1)f(1) = 4.'],
['kernels,ring homomorphisms','The reduction map ℤ → ℤ<sub>5</sub> has kernel ⟨<i>m</i>⟩. Find <i>m</i>.',{n:5},'x mod 5 is 0 exactly when x is a multiple of 5.'],
['kernels,ideals,proof','Let <i>f</i>: <i>A</i> → <i>B</i> be a ring homomorphism with kernel <i>K</i>. Prove that <i>K</i> is an ideal of <i>A</i>.',{proof:[
  'K is the kernel of the additive group homomorphism f, so K is a subgroup of (A, +).',
  'Let a ∈ K and x ∈ A.',
  ['f(xa) = f(x)f(a) = f(x) · 0 = 0, and likewise f(ax) = 0.',{n:0},'What is f(x) · 0?'],
  'So xa, ax ∈ K: K absorbs multiplication, and K is an ideal.']},
 'Kernels of ring homomorphisms are exactly the ideals, just as kernels of group homomorphisms are exactly the normal subgroups.'],
['ideals,unity,proof','Let <i>A</i> be a ring with unity 1 and <i>I</i> an ideal with 1 ∈ <i>I</i>. Prove that <i>I</i> = <i>A</i>.',{proof:[
  'Let x ∈ A.',
  ['x = x · 1, a product of an element of A and an element of I.',{n:1},'Which element of I did you multiply x by?'],
  'I absorbs products, so x ∈ I.',
  'So A ⊆ I ⊆ A, and I = A.']},
 'The same holds if I contains any unit u: then 1 = u⁻¹u ∈ I.']],
g:[
['ideals,gcd','Sum of two ideals of ℤ',()=>{const d=R(2,8),a=d*R(2,9),b=d*R(2,9);
  return{q:`In ℤ, the ideal ⟨${a}⟩ + ⟨${b}⟩ = {${a}<i>x</i> + ${b}<i>y</i>} equals ⟨<i>m</i>⟩ for a positive integer <i>m</i>. Find <i>m</i>.`,a:gcd(a,b),
  ex:`Every ideal of ℤ is principal, generated by its least positive element, here gcd(${a}, ${b}) = ${gcd(a,b)}.`}}],
['ideals,lcm','Intersection of two ideals of ℤ',()=>{const a=R(2,15),b=R(2,15);
  return{q:`In ℤ, the ideal ⟨${a}⟩ ∩ ⟨${b}⟩ equals ⟨<i>m</i>⟩ for a positive integer <i>m</i>. Find <i>m</i>.`,a:lcm(a,b),
  ex:`The common multiples of ${a} and ${b} are the multiples of lcm(${a}, ${b}) = ${lcm(a,b)}.`}}]]},

{id:'19',t:'Quotient rings',
q:[
['prime ideals','Is ⟨4⟩ a prime ideal of ℤ? Answer yes or no.',{w:['no']},'2 · 2 = 4 ∈ ⟨4⟩, but 2 ∉ ⟨4⟩.'],
['maximal ideals','Is ⟨7⟩ a maximal ideal of ℤ? Answer yes or no.',{w:['yes']},'An ideal of ℤ containing ⟨7⟩ is ⟨d⟩ with d | 7, so it is ⟨7⟩ or ℤ. Equivalently ℤ/⟨7⟩ ≅ ℤ₇ is a field.'],
['quotient rings','How many elements has ℤ<sub>12</sub>/⟨3⟩?',{n:3},'⟨3⟩ = {0, 3, 6, 9} has 4 elements, so there are 12/4 = 3 cosets.'],
['prime ideals,proof','Prove that ⟨<i>p</i>⟩ is a prime ideal of ℤ when <i>p</i> is prime.',{proof:[
  'Suppose ab ∈ ⟨p⟩, so p divides ab.',
  ['By Euclid’s lemma, p divides a or p divides b.',{w:['euclid’s lemma','euclids lemma','euclid lemma','euclid']},'Which fact about primes is used?'],
  'So a ∈ ⟨p⟩ or b ∈ ⟨p⟩.',
  '⟨p⟩ ≠ ℤ since p > 1, so ⟨p⟩ is a prime ideal.']},
 'Equivalently ℤ/⟨p⟩ ≅ ℤₚ has no zero divisors.'],
['quotient rings,commutativity,proof','Let <i>A</i> be a commutative ring and <i>I</i> an ideal. Prove that <i>A</i>/<i>I</i> is commutative.',{proof:[
  'Multiplication in A/I is (a + I)(b + I) = ab + I.',
  ['Since A is commutative, ab + I = ba + I.',{w:['ba','ba i','ba + i']},'ab + I equals which coset? (Type the product of the letters in reversed order.)'],
  'And ba + I = (b + I)(a + I).',
  'So (a + I)(b + I) = (b + I)(a + I) for all cosets, and A/I is commutative.']},
 'A quotient keeps every identity of A that holds for all elements.']],
g:[
['quotient rings,modular arithmetic','Multiplying cosets in ℤ/⟨n⟩',()=>{const n=R(5,15),a=R(2,30),b=R(2,30);
  return{q:`In ℤ/⟨${n}⟩, (${a} + ⟨${n}⟩)(${b} + ⟨${n}⟩) = <i>r</i> + ⟨${n}⟩ with 0 ≤ <i>r</i> < ${n}. Find <i>r</i>.`,a:md(a*b,n),
  ex:`Multiply representatives: ${a} · ${b} = ${a*b} = ${n} · ${Math.floor(a*b/n)} + ${md(a*b,n)}.`}}],
['prime ideals,maximal ideals','Is ⟨m⟩ prime in ℤ?',()=>{const m=pick([2,3,5,7,11,13,4,6,8,9,10,12,14,15]),pr=[2,3,5,7,11,13].includes(m);
  return{q:`Is ⟨${m}⟩ a prime ideal of ℤ? Answer yes or no.`,a:{w:[pr?'yes':'no']},
  ex:pr?`${m} is prime, so ℤ/⟨${m}⟩ ≅ ${Zn(m)} is a field; ⟨${m}⟩ is prime (indeed maximal).`:`${m} is composite: ${(()=>{for(let d=2;d<m;d++)if(m%d===0)return`${d} · ${m/d} ∈ ⟨${m}⟩ but neither ${d} nor ${m/d} is`})()}.`}}]]},

{id:'20',t:'Integral domains',
q:[
['fields,integral domains','For which of <i>n</i> = 6, 7, 8 and 9 is ℤ<sub><i>n</i></sub> a field?',{n:7},'ℤₙ is a field exactly when n is prime. In ℤ₆, 2 · 3 = 0, so 2 has no inverse.','alg-uchpya'],
['characteristic','What is the characteristic of ℤ<sub>7</sub>?',{n:7},'7 · 1 = 0, and no smaller positive multiple of 1 is 0.'],
['characteristic','What is the characteristic of ℤ?',{n:0},'n · 1 = n is never 0 for n > 0, so the characteristic is 0 by convention.'],
['fields,integral domains,proof','Prove that every finite integral domain is a field.',{proof:[
  'Let A be a finite integral domain and a ≠ 0. Define f: A → A by f(x) = ax.',
  'f is injective: if ax = ay then a(x − y) = 0, and with no zero divisors x − y = 0.',
  'An injective map from a finite set to itself is surjective.',
  ['So some x has ax = 1, and a has an inverse.',{n:1},'Which element must f hit to give a an inverse?'],
  'Every nonzero element is invertible, so A is a field.']},
 'Finiteness is essential: ℤ is an integral domain but not a field.'],
['characteristic,integral domains,proof','Prove that the characteristic of an integral domain is 0 or a prime.',{proof:[
  'Suppose the characteristic n is positive and n = rs with 1 < r, s < n.',
  ['Then (r · 1)(s · 1) = (rs) · 1 = n · 1 = 0.',{n:0},'What is (r · 1)(s · 1)?'],
  'There are no zero divisors, so r · 1 = 0 or s · 1 = 0.',
  'That contradicts n being the least positive integer with n · 1 = 0. So n is prime.']},
 'For instance ℤ₆ has characteristic 6 and is not an integral domain.']],
g:[
['integral domains,zero divisors','Is ℤn an integral domain?',()=>{const n=R(4,30),pr=n>1&&divs(n).length===2;
  return{q:`Is ${Zn(n)} an integral domain? Answer yes or no.`,a:{w:[pr?'yes':'no']},
  ex:pr?`${n} is prime, so ab ≡ 0 (mod ${n}) forces ${n} | a or ${n} | b: no zero divisors.`:`${n} = ${divs(n)[1]} · ${n/divs(n)[1]}, so ${divs(n)[1]} · ${n/divs(n)[1]} = 0 in ${Zn(n)}: zero divisors.`}}],
['fields,modular arithmetic','Solving a linear equation in ℤp',()=>{const p=pick(PR),a=R(2,p-1),b=R(0,p-1),c=R(0,p-1),x=md(inv(a,p)*(c-b),p);
  return{q:`Solve ${a}<i>x</i> + ${b} = ${c} in the field ${Zn(p)}. Give <i>x</i> from 0 to ${p-1}.`,a:x,
  ex:`${a}x = ${c} − ${b} = ${md(c-b,p)}, and ${a}⁻¹ = ${inv(a,p)}, so x = ${inv(a,p)} · ${md(c-b,p)} ≡ ${x}. Check: ${a} · ${x} + ${b} = ${a*x+b} ≡ ${c}.`}}]]});
// ---- Final exam: none of these appear in a quiz ----
const FIN={q:[
['identity element,operations','On ℝ ∖ {−2} define <i>a</i> ∗ <i>b</i> = <i>ab</i> + 2<i>a</i> + 2<i>b</i> + 2. Find the identity element of this group.',{n:-1},'a ∗ e = a means ae + 2a + 2e + 2 = a, so e(a + 2) = −(a + 2) and e = −1. (Note a ∗ b + 2 = (a + 2)(b + 2).)'],
['inverses,operations','With <i>a</i> ∗ <i>b</i> = <i>ab</i> + 2<i>a</i> + 2<i>b</i> + 2 on ℝ ∖ {−2}, whose identity is −1, find the inverse of 0.',{n:-1.5,show:'−3/2'},'0 ∗ y = 2y + 2 must equal −1, so y = −3/2.'],
['symmetric groups,order of a permutation','How many elements of <i>S</i><sub>4</sub> have order 2?',{n:9},'Order 2 means a transposition (C(4,2) = 6 of them) or a product of two disjoint transpositions (3 of them): 9.'],
['cycles,counting','Count the cycles of length 4 in the symmetric group <i>S</i><sub>5</sub>.',{n:30},'Choose and order 4 of the 5 elements (5 · 4 · 3 · 2 = 120 ways); each 4-cycle is written in 4 ways by its starting point: 30.'],
['lagrange theorem,cosets','How many left cosets does the subgroup ⟨(1 2 3)⟩ have in <i>S</i><sub>4</sub>?',{n:8},'|⟨(1 2 3)⟩| = 3, so the index is 24/3 = 8.'],
['quotient groups,fundamental homomorphism theorem,divisors','For which <i>k</i> does ℤ<sub>24</sub> have a quotient group isomorphic to ℤ<sub><i>k</i></sub>? List them all, separated by commas.',{l:[1,2,3,4,6,8,12,24],set:1},'ℤ₂₄ has one subgroup ⟨d⟩ for each divisor d of 24, and ℤ₂₄/⟨d⟩ ≅ ℤ_d. So k is any divisor of 24.'],
['ideals,divisors','How many ideals does the ring ℤ<sub>12</sub> have?',{n:6},'The ideals of ℤₙ are its additive subgroups ⟨d⟩, one for each divisor d of n: 1, 2, 3, 4, 6, 12.'],
['maximal ideals,quotient rings','How many maximal ideals does ℤ<sub>15</sub> have?',{n:2},'The ideals are ⟨1⟩, ⟨3⟩, ⟨5⟩, ⟨15⟩ = {0}. The maximal ones are ⟨3⟩ and ⟨5⟩, with quotients ℤ₃ and ℤ₅, both fields.'],
['equivalence relations,partitions','On ℤ, <i>a</i> ~ <i>b</i> when <i>a</i><sup>2</sup> = <i>b</i><sup>2</sup>. How many elements are in the equivalence class of −3?',{n:2},'The class is {x : x² = 9} = {−3, 3}. Only the class of 0 has a single element.'],
['fields,modular arithmetic','Solve <i>x</i><sup>2</sup> = 3 in the field ℤ<sub>11</sub>. List the solutions, separated by commas.',{l:[5,6],set:1},'5² = 25 ≡ 3 and 6² = 36 ≡ 3. A quadratic over a field has at most 2 roots, so there are no others.'],
['abelian groups,cancellation,proof','Prove that if (<i>ab</i>)<sup>2</sup> = <i>a</i><sup>2</sup><i>b</i><sup>2</sup> for all <i>a</i>, <i>b</i> in a group <i>G</i>, then <i>G</i> is abelian.',{proof:[
  'Let a, b ∈ G. The hypothesis says abab = aabb.',
  ['Cancel a on the left: bab = abb.',{w:['a']},'Which element do you cancel on the left first?'],
  ['Cancel b on the right: ba = ab.',{w:['ab']},'After both cancellations, ba equals what?'],
  'So every pair commutes, and G is abelian.']},
 'Cancellation on both sides is the whole argument.'],
['subgroups,proof','Prove that the center <i>Z</i>(<i>G</i>) = {<i>z</i> ∈ <i>G</i> : <i>zx</i> = <i>xz</i> for all <i>x</i> ∈ <i>G</i>} is a subgroup of <i>G</i>.',{proof:[
  ['ex = x = xe for every x, so e ∈ Z(G).',{w:['e','identity','the identity']},'Which element is in Z(G) because ex = xe? (Type e.)'],
  ['If y, z ∈ Z(G), then (yz)x = y(zx) = y(xz) = (yx)z = (xy)z = x(yz), so yz ∈ Z(G).',{w:['yz']},'(yz)x equals x times what?'],
  'If z ∈ Z(G), multiply zx = xz by z<sup>−1</sup> on both sides: xz<sup>−1</sup> = z<sup>−1</sup>x, so z<sup>−1</sup> ∈ Z(G).',
  'So Z(G) is a subgroup.']},
 'G is abelian exactly when Z(G) = G.'],
['order of an element,inverses,proof','Prove that a finite group of even order has an element of order 2.',{proof:[
  'Pair each x with x<sup>−1</sup>. The elements with x ≠ x<sup>−1</sup> fall into pairs {x, x<sup>−1</sup>}, so there is an even number of them.',
  ['So the number of x with x = x<sup>−1</sup> is |G| minus an even number.',{w:['even']},'Is the number of x with x = x⁻¹ even or odd?'],
  'e is one such element, so there is another, a ≠ e with a = a<sup>−1</sup>.',
  ['Then a<sup>2</sup> = e and a ≠ e, so a has order 2.',{n:2},'What is the order of a?']]},
 'This is the simplest case of Cauchy’s theorem: if a prime p divides |G|, G has an element of order p.'],
['kernels,injective functions,proof','Let <i>f</i>: <i>G</i> → <i>H</i> be a homomorphism with kernel {<i>e</i>}. Prove that <i>f</i> is injective.',{proof:[
  'Suppose f(a) = f(b).',
  'Then f(ab<sup>−1</sup>) = f(a)f(b)<sup>−1</sup> = e.',
  ['So ab<sup>−1</sup> is in the kernel {e}: ab<sup>−1</sup> = e.',{w:['e','identity','the identity']},'What is ab⁻¹? (Type e.)'],
  'Hence a = b, and f is injective.']},
 'The converse also holds: if f is injective, only e maps to e.'],
['normal subgroups,index,cosets,proof','Prove that a subgroup <i>H</i> of index 2 in <i>G</i> is normal.',{proof:[
  ['H has exactly 2 left cosets, H and G ∖ H.',{n:2},'How many left cosets has H?'],
  'For the same reason, its right cosets are H and G ∖ H.',
  'If a ∈ H, then aH = H = Ha.',
  'If a ∉ H, then aH ≠ H, so aH = G ∖ H; likewise Ha = G ∖ H. So aH = Ha.',
  'So aH = Ha for every a ∈ G, and H is normal.']},
 'For example Aₙ is normal in Sₙ.'],
['lagrange theorem,units,proof','Prove Fermat’s little theorem from Lagrange’s: if <i>p</i> is prime and <i>p</i> does not divide <i>a</i>, then <i>a</i><sup><i>p</i>−1</sup> ≡ 1 (mod <i>p</i>).',{proof:[
  'The nonzero residues mod p form a group U under multiplication, since p is prime and every nonzero residue has an inverse.',
  ['U has p − 1 elements.',{e:'p-1',v:'p',d:[2,9],show:'<i>p</i> − 1'},'How many elements has U? Give it in terms of p.'],
  'Let k be the order of a in U. By Lagrange, k divides p − 1: p − 1 = km.',
  ['Then a<sup>p−1</sup> = (a<sup>k</sup>)<sup>m</sup> = 1<sup>m</sup> = 1 in U.',{n:1},'What is a^k in U?'],
  'That is, a<sup>p−1</sup> ≡ 1 (mod p).']},
 'With the group of units of ℤₙ, the same proof gives Euler’s theorem a<sup>φ(n)</sup> ≡ 1.'],
['integral domains,zero divisors,proof','Prove that if <i>n</i> > 1 is not prime, then ℤ<sub><i>n</i></sub> is not an integral domain.',{proof:[
  'Write n = rs with 1 < r, s < n.',
  'Then r and s are nonzero elements of ℤ<sub>n</sub>.',
  ['But r · s = n ≡ 0 in ℤ<sub>n</sub>.',{n:0},'What is r · s in ℤₙ?'],
  'So r is a zero divisor, and ℤ<sub>n</sub> is not an integral domain.']},
 'With the converse (n prime gives a field), ℤₙ is an integral domain exactly when n is prime.'],
['ideals,intersection,proof','Let <i>I</i> and <i>J</i> be ideals of a ring <i>A</i>. Prove that <i>I</i> ∩ <i>J</i> is an ideal.',{proof:[
  ['I ∩ J contains 0, so it is not empty.',{n:0},'Which element shows that I ∩ J is not empty?'],
  'I ∩ J is an additive subgroup, as an intersection of two subgroups of (A, +).',
  'Let a ∈ I ∩ J and x ∈ A. Then xa and ax are in I, since I absorbs products, and in J for the same reason.',
  'So xa, ax ∈ I ∩ J, and I ∩ J is an ideal.']},
 'The union of two ideals is usually not an ideal: 2 + 3 ∉ ⟨2⟩ ∪ ⟨3⟩ in ℤ.'],
['isomorphism,inverse functions,proof','Prove that the inverse of an isomorphism <i>f</i>: <i>G</i> → <i>H</i> is an isomorphism <i>H</i> → <i>G</i>.',{proof:[
  'f<sup>−1</sup>: H → G is a bijection, since f is.',
  'Let x, y ∈ H, and put a = f<sup>−1</sup>(x), b = f<sup>−1</sup>(y), so that f(a) = x and f(b) = y.',
  ['Then f(ab) = f(a)f(b) = xy.',{w:['xy']},'What is f(ab), in terms of x and y?'],
  'Applying f<sup>−1</sup>: f<sup>−1</sup>(xy) = ab = f<sup>−1</sup>(x)f<sup>−1</sup>(y).',
  'So f<sup>−1</sup> preserves the operation, and it is an isomorphism.']},
 'So “G is isomorphic to H” is a symmetric relation (indeed an equivalence relation).'],
['homomorphisms,images,subgroups,proof','Let <i>f</i>: <i>G</i> → <i>H</i> be a homomorphism. Prove that its image <i>f</i>(<i>G</i>) is a subgroup of <i>H</i>.',{proof:[
  ['f(e) = e, so e ∈ f(G).',{w:['e','identity','the identity']},'Which element of H is f(e)? (Type e.)'],
  'Closure: f(a)f(b) = f(ab) ∈ f(G).',
  'Inverses: f(a)<sup>−1</sup> = f(a<sup>−1</sup>) ∈ f(G).',
  'So f(G) is a subgroup of H.']},
 'By the FHT, f(G) ≅ G/ker f.'],
['lagrange theorem,abelian groups,cyclic groups,proof','Prove that every group of order 4 is abelian.',{proof:[
  'By Lagrange, every element of G has order 1, 2 or 4.',
  ['If some element has order 4, it generates G, so G is cyclic and therefore abelian.',{n:4},'An element of which order would generate G?'],
  'Otherwise every element has order 1 or 2, so x<sup>2</sup> = e for every x ∈ G.',
  'Then ab = (ab)<sup>−1</sup> = b<sup>−1</sup>a<sup>−1</sup> = ba for all a, b, so G is abelian.',
  'Either way G is abelian (it is ℤ₄ or ℤ₂ × ℤ₂).']},
 'The smallest nonabelian group, S₃, has order 6.'],
['units,groups,rings,proof','Let <i>A</i> be a ring with unity. Prove that its units form a group under multiplication.',{proof:[
  'Let U be the set of units of A.',
  ['1 ∈ U, since 1 · 1 = 1, and 1 is the identity of U.',{n:1},'Which element is the identity of U?'],
  'Closure: if a, b ∈ U, then (ab)(b<sup>−1</sup>a<sup>−1</sup>) = 1 = (b<sup>−1</sup>a<sup>−1</sup>)(ab), so ab ∈ U.',
  'Associativity is inherited from multiplication in A.',
  'If a ∈ U, then a<sup>−1</sup> ∈ U (its inverse is a). So U is a group.']},
 'For ℤₙ this is the group of the k with gcd(k, n) = 1, of order φ(n).']],
g:[
['order of an element,lcm','Order of an element of a direct product',()=>{const m=pick([4,6,8,9,10,12]),n=pick([4,6,8,9,10,12,15]),a=R(1,m-1),b=R(1,n-1),o=lcm(m/gcd(a,m),n/gcd(b,n));
  return{q:`Find the order of (${a}, ${b}) in ${Zn(m)} × ${Zn(n)}.`,a:o,
  ex:`The order is the lcm of the orders of the coordinates: ${a} has order ${m/gcd(a,m)} in ${Zn(m)} and ${b} has order ${n/gcd(b,n)} in ${Zn(n)}, so lcm = ${o}.`}}],
['order of a permutation,composition,permutations','Order of a composite permutation',()=>{const n=R(5,7);let s,t,st;do{s=rperm(n);t=rperm(n);st=comp(s,t)}while(pord(st)<2);
  return{q:`In <i>S</i><sub>${n}</sub>, α sends 1, …, ${n} to ${s.join(', ')} and β sends 1, …, ${n} to ${t.join(', ')}. What is the order of αβ, where (αβ)(<i>x</i>) = α(β(<i>x</i>))?`,a:pord(st),
  ex:`αβ sends 1, …, ${n} to ${st.join(', ')}, which is ${cyc(st)}. Its order is the lcm of the cycle lengths: ${pord(st)}.`}}],
['cyclic groups,generators','Generators of a subgroup of ℤn',()=>{const n=pick([12,18,20,24,30,36,40,48]),a=R(2,n-1),m=n/gcd(a,n);
  return{q:`The subgroup ⟨${a}⟩ of ${Zn(n)} is cyclic. How many of its elements generate it?`,a:phi(m),
  ex:`⟨${a}⟩ = ⟨${gcd(a,n)}⟩ has order ${m}, so it is isomorphic to ${Zn(m)}, which has φ(${m}) = ${phi(m)} generators.`}}],
['homomorphisms,gcd','Counting homomorphisms between cyclic groups',()=>{const m=R(2,20),n=R(2,20);
  return{q:`How many group homomorphisms are there from ${Zn(m)} to ${Zn(n)}?`,a:gcd(m,n),
  ex:`A homomorphism is fixed by the image k of 1, which needs ${m}k ≡ 0 (mod ${n}). That happens for exactly gcd(${m}, ${n}) = ${gcd(m,n)} values of k mod ${n}.`}}],
['units,rings','Counting invertible residues',()=>{const n=R(20,60);
  return{q:`How many elements of the ring ${Zn(n)} have a multiplicative inverse?`,a:phi(n),
  ex:`k is invertible mod ${n} exactly when gcd(k, ${n}) = 1, and there are φ(${n}) = ${phi(n)} such k.`}}],
['zero divisors,rings','Counting zero divisors of ℤn',()=>{const n=R(8,40);
  return{q:`How many zero divisors does the ring ${Zn(n)} have (nonzero <i>a</i> with <i>ab</i> = 0 for some nonzero <i>b</i>)?`,a:n-1-phi(n),
  ex:`In ${Zn(n)} every nonzero element is a unit or a zero divisor: a with gcd(a, ${n}) = d > 1 has a · (${n}/d) = 0. So ${n} − 1 − φ(${n}) = ${n-1} − ${phi(n)} = ${n-1-phi(n)}.`}}],
['characteristic,lcm','Characteristic of a product ring',()=>{const m=R(2,12),n=R(2,12);
  return{q:`What is the characteristic of the ring ${Zn(m)} × ${Zn(n)}?`,a:lcm(m,n),
  ex:`k · (1, 1) = (k mod ${m}, k mod ${n}) is 0 first when k is a common multiple: lcm(${m}, ${n}) = ${lcm(m,n)}.`}}],
['lagrange theorem,units,modular arithmetic','Euler’s theorem for a composite modulus',()=>{const n=pick([10,12,14,15,16,18,20,21]);let a;do{a=R(2,n-1)}while(gcd(a,n)!==1);const k=R(40,400);
  return{q:`Find the remainder when ${a}<sup>${k}</sup> is divided by ${n}.`,a:pw(a,k,n),
  ex:`The units mod ${n} form a group of order φ(${n}) = ${phi(n)}, so ${a}<sup>${phi(n)}</sup> ≡ 1 by Lagrange. ${k} ≡ ${k%phi(n)} (mod ${phi(n)}), so ${a}<sup>${k}</sup> ≡ ${a}<sup>${k%phi(n)}</sup> ≡ ${pw(a,k,n)} (mod ${n}).`}}]]};
course('alg',{fresh:1,secs:SECS,fin:FIN});}
