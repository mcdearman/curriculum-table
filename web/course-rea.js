// Real analysis, by the sections of Abbott, Understanding Analysis (second edition), chapters 1 to 6
// (6.6 on Taylor series and 6.7 on Weierstrass approximation are left to the reading). Epilogue sections
// have no quiz, nor do 2.1, 2.8, 3.5, 4.6, 5.1, 5.4 and 6.1, which the module does not cover.
// Each section has a quiz of 5 to 10 typed problems, most with a proof; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const S=x=>String(x).replace(/-/g,'−'),pk=a=>a[R(0,a.length-1)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const fr=(p,q)=>{const g=gcd(p,q)||1;let a=p/g,b=q/g;if(b<0){a=-a;b=-b}return b===1?S(a):S(a)+'/'+b};
const TF=b=>({w:[b?'true':'false']}),YN=b=>({w:[b?'yes':'no']});
// ---- Chapter 1: The real numbers ----
SECS.push(
{id:'1.1',t:'The irrationality of √2',
q:[
['irrationality,proof by contradiction','Prove that there is no rational number whose square is 3.',{proof:[
  'Suppose for contradiction that (p/q)² = 3 with integers p, q, q ≠ 0, and p/q in lowest terms.',
  ['Then p² = 3q², so 3 | p², and since 3 is prime, 3 | p.',{e:'3q^2',v:'q'},'What is p² in terms of q?'],
  ['Write p = 3r. Then 9r² = 3q², so q² = 3r², and 3 | q as well.',{e:'3r^2',v:'r'},'After p = 3r, what is q² in terms of r?'],
  'So 3 divides both p and q, against lowest terms: a contradiction.']},
 'Abbott\'s √2 argument with 3. The step "3 | p² ⇒ 3 | p" uses that 3 is prime.'],
['irrationality,proof by contradiction','Run the √2 argument on √4: from (p/q)² = 4 in lowest terms, p² = 4q², so p is even; write p = 2r. What does q² equal, in terms of <i>r</i>?',{e:'r^2',v:'r'},'4r² = 4q² gives q² = r², which says nothing about the parity of q. The argument breaks down, as it must, since √4 = 2 is rational.'],
['irrationality','In Abbott\'s proof that √2 is irrational, p<sup>2</sup> = 2<i>q</i><sup>2</sup> makes <i>p</i> even. Writing <i>p</i> = 2<i>r</i>, what does <i>q</i><sup>2</sup> equal, in terms of <i>r</i>?',{e:'2r^2',v:'r'},'4r² = 2q², so q² = 2r², and q is even too, contradicting lowest terms.'],
['irrationality,rational approximation','Find the smallest rational number with denominator 100 that is greater than √2. Give it as a decimal.',{n:1.42,tol:1e-9},'1.41² = 1.9881 < 2 and 1.42² = 2.0164 > 2.']],
g:[
['irrationality,rational approximation','Rational approximation from above',()=>{let m;do{m=R(2,40)}while(Number.isInteger(Math.sqrt(m)));const d=pk([10,100]);let k=Math.floor(Math.sqrt(m)*d)-2;while(k*k<=m*d*d)k++;
  return{q:`√${m} is irrational. Find the smallest rational number with denominator ${d} that is greater than √${m}. Give it as a decimal.`,a:{n:k/d,tol:1e-9},ex:`(${(k-1)/d})² = ${((k-1)**2/d/d).toFixed(4)} < ${m} and (${k/d})² = ${(k*k/d/d).toFixed(4)} > ${m}.`}}]]},

{id:'1.2',t:'Some preliminaries',
q:[
['triangle inequality,absolute value','Write the set of <i>x</i> with |<i>x</i> + 1| ≥ 4 as a union of intervals.',{iv:'(-inf,-5] U [3,inf)'},'x + 1 ≥ 4 or x + 1 ≤ −4.'],
['triangle inequality','|<i>a</i>| ≤ 3 and |<i>b</i>| ≤ 5. What is the largest possible value of |<i>a</i> − <i>b</i>|?',{n:8},'|a − b| ≤ |a| + |b| ≤ 8, and a = 3, b = −5 attains it.'],
['nested sets','Let <i>A</i><sub><i>n</i></sub> = {<i>n</i>, <i>n</i> + 1, <i>n</i> + 2, …}. How many elements has ⋂<sub><i>n</i>=1</sub><sup>∞</sup> <i>A</i><sub><i>n</i></sub>?',{n:0},'Each A_n is infinite and A_{n+1} ⊆ A_n, but any k is missing from A_{k+1}.'],
['epsilon arguments,proof','Prove: two real numbers <i>a</i> and <i>b</i> are equal if and only if |<i>a</i> − <i>b</i>| < ε for every ε > 0.',{proof:[
  '(⇒) If a = b, then |a − b| = 0 < ε for every ε > 0.',
  '(⇐) Suppose |a − b| < ε for every ε > 0, and for contradiction that a ≠ b.',
  ['Then ε₀ = |a − b| is positive, so the hypothesis gives |a − b| < ε₀.',{e:'abs(a-b)',v:'a,b'},'Which ε did your proof choose? Give it in terms of a and b.'],
  'That says |a − b| < |a − b|, a contradiction. So a = b.']},
 'Abbott\'s Theorem 1.2.6. To show two numbers are equal it is enough to show they are closer than any ε.'],
['induction,recursive sequences','Let <i>y</i><sub>1</sub> = 6 and <i>y</i><sub><i>n</i>+1</sub> = (2<i>y</i><sub><i>n</i></sub> − 6)/3. Prove that <i>y</i><sub><i>n</i></sub> > −6 for every <i>n</i> ∈ ℕ.',{proof:[
  ['Base case: y<sub>1</sub> = 6 > −6. (And y<sub>2</sub> = 2.)',{n:2},'What is y₂?'],
  'Inductive step: suppose y<sub>k</sub> > −6.',
  ['Then 2y<sub>k</sub> − 6 > −18.',{n:-18},'2y_k − 6 > ? when y_k > −6.'],
  'Dividing by 3, y<sub>k+1</sub> = (2y<sub>k</sub> − 6)/3 > −6.',
  'By induction y<sub>n</sub> > −6 for all n.']},
 'Induction carries the bound from one term to the next.']],
g:[
['absolute value,triangle inequality','An absolute value inequality',()=>{const a=R(-6,6),r=R(1,5),t=R(0,1);
  return{q:`Write the set of <i>x</i> with |<i>x</i> ${a<0?'+':'−'} ${Math.abs(a)}| ${t?'≤':'<'} ${r} as an interval.`.replace(' − 0|','|').replace(' + 0|','|'),a:{iv:`${t?'[':'('}${a-r},${a+r}${t?']':')'}`},ex:`It says x is within ${r} of ${S(a)}: ${S(a-r)} ${t?'≤':'<'} x ${t?'≤':'<'} ${S(a+r)}.`}}]]},

{id:'1.3',t:'The axiom of completeness',
q:[
['supremum,completeness','<i>S</i> = {<i>q</i> ∈ ℚ : <i>q</i><sup>2</sup> < 2} is bounded above in ℚ but has no least upper bound there. What is its supremum in ℝ?',{n:Math.SQRT2,show:'√2'},'In ℝ the least upper bound is √2. Since √2 ∉ ℚ, ℚ is not complete.','rea-apy7s0'],
['supremum,epsilon arguments','Prove that sup{1 − 1/<i>n</i> : <i>n</i> ∈ ℕ} = 1.',{proof:[
  '1 is an upper bound, since 1/n > 0 gives 1 − 1/n < 1 for every n.',
  'By Lemma 1.3.8 it remains to show: for every ε > 0 some element exceeds 1 − ε.',
  ['1 − 1/n > 1 − ε exactly when 1/n < ε, that is, when n > 1/ε.',{e:'1/ε',v:'ε',d:[.05,2]},'How large must n be? n > (what), in terms of ε.'],
  'By the Archimedean property such an n exists, so 1 = sup.']},
 'An upper bound is the supremum when nothing smaller is an upper bound.'],
['supremum,upper bounds','Prove Lemma 1.3.8: if <i>s</i> is an upper bound for <i>A</i> and for every ε > 0 there is <i>a</i> ∈ <i>A</i> with <i>s</i> − ε < <i>a</i>, then <i>s</i> = sup <i>A</i>.',{proof:[
  'We must show s ≤ b for every upper bound b of A.',
  'Suppose for contradiction that b is an upper bound with b < s.',
  ['Take ε = s − b > 0.',{e:'s-b',v:'s,b'},'Which ε did your proof use? In terms of s and b.'],
  'Then some a ∈ A has a > s − ε = b, so b is not an upper bound: a contradiction.',
  'So s is the least upper bound.']},
 'Choose ε to be exactly the gap between s and the would-be smaller upper bound.'],
['supremum,infimum','Does {1/<i>n</i> : <i>n</i> ∈ ℕ} have a minimum? If not, give its infimum; if so, give the minimum.',{n:0},'No element is smallest, and the infimum is 0, which is not in the set.'],
['supremum','Is every maximum of a set also its supremum? Answer yes or no.',YN(1),'A maximum is an upper bound in the set, and any upper bound is at least as big as it.']],
g:[
['supremum,infimum','Supremum and infimum of a sequence set',()=>{let a=R(-5,5),b=R(1,6);const t=R(0,1),w=R(0,1);
  if(!t)return{q:`Let <i>A</i> = {${S(a)} − ${b}/<i>n</i> : <i>n</i> ∈ ℕ}. Find ${w?'sup':'inf'} <i>A</i>.`,a:w?a:a-b,ex:w?`${b}/n decreases to 0, so the elements increase toward ${S(a)} without reaching it: sup = ${S(a)}.`:`The smallest element is at n = 1: ${S(a)} − ${b} = ${S(a-b)}.`};
  return{q:`Let <i>A</i> = {${S(a)} + (−1)<sup><i>n</i></sup>${b}/<i>n</i> : <i>n</i> ∈ ℕ}. Find ${w?'sup':'inf'} <i>A</i>.`,a:{n:w?a+b/2:a-b,show:w?fr(2*a+b,2):S(a-b)},ex:w?`The largest element comes from the first even n, n = 2: ${S(a)} + ${b}/2.`:`The smallest comes from n = 1: ${S(a)} − ${b}.`}}],
['supremum,infimum','Supremum of a scaled set',()=>{const p=R(-4,2),q=p+R(1,5);let c=R(-4,4);while(!c)c=R(-4,4);const v=c>0?c*q:c*p;
  return{q:`Let <i>A</i> = [${S(p)}, ${S(q)}) and <i>c</i> = ${S(c)}. Find sup{<i>ca</i> : <i>a</i> ∈ <i>A</i>}.`,a:v,ex:c>0?`Multiplying by c > 0 keeps order: sup(cA) = c · sup A = ${S(c)} · ${S(q)} = ${S(v)}.`:`Multiplying by c < 0 reverses order: sup(cA) = c · inf A = ${S(c)} · ${S(p)} = ${S(v)}.`}}]]},

{id:'1.4',t:'Consequences of completeness',
q:[
['archimedean property,completeness','Prove the Archimedean property: for every <i>x</i> ∈ ℝ there is <i>n</i> ∈ ℕ with <i>n</i> > <i>x</i>.',{proof:[
  'Suppose not: then x is an upper bound for ℕ, and by completeness s = sup ℕ exists.',
  ['s − 1 is not an upper bound, so some n ∈ ℕ has n > s − 1.',{e:'s-1',v:'s'},'Which number smaller than s did your proof use?'],
  'Then n + 1 > s, and n + 1 ∈ ℕ.',
  'That contradicts s being an upper bound for ℕ.']},
 'Completeness, through sup ℕ, is what makes ℕ unbounded.'],
['archimedean property,nested interval property','Prove that ⋂<sub><i>n</i>=1</sub><sup>∞</sup> (0, 1/<i>n</i>) = ∅.',{proof:[
  'Suppose x is in every (0, 1/n). Then x > 0.',
  ['By the Archimedean property there is n with n > 1/x.',{e:'1/x'},'n > (what), in terms of x?'],
  'Then 1/n < x, so x ∉ (0, 1/n): a contradiction.',
  'So the intersection is empty. (The intervals are nested but not closed, so the nested interval property does not apply.)']},
 'The Archimedean property in its 1/n form.'],
['nested interval property','⋂<sub><i>n</i>=1</sub><sup>∞</sup> [0, 1/<i>n</i>] has exactly one element. Which?',{n:0},'0 is in every interval, and any x > 0 is left out once 1/n < x.'],
['nested interval property','⋂ (0, 1/<i>n</i>) is empty although the intervals are nested. Which hypothesis of the nested interval property fails? The intervals are not … (one word).',{w:['closed']},'The theorem needs closed intervals [a_n, b_n].'],
['density of rationals,irrationality','Is there an irrational number between any two different real numbers? Answer yes or no.',YN(1),'Apply density of ℚ to a − √2 < b − √2 and add √2 back (Corollary 1.4.4).']],
g:[
['density of rationals,archimedean property','Abbott\'s rational between two reals',()=>{const a=R(100,900)/1000,g=R(5,60)/1000,b=+(a+g).toFixed(3);let n=1;while(!(1/n<b-a-1e-12))n++;const m=Math.floor(n*a+1e-12)+1;
  return{q:`The proof that ℚ is dense picks <i>n</i> ∈ ℕ with 1/<i>n</i> < <i>b</i> − <i>a</i> and then the smallest integer <i>m</i> with <i>m</i> > <i>na</i>; then <i>a</i> < <i>m</i>/<i>n</i> < <i>b</i>. For <i>a</i> = ${a} and <i>b</i> = ${b}, take the smallest such <i>n</i>. What is <i>m</i>?`,a:m,ex:`b − a = ${(b-a).toFixed(3)}, so the smallest n is ${n}. Then na = ${(n*a).toFixed(3)} and m = ${m}, giving m/n = ${(m/n).toFixed(4)}.`}}]]},

{id:'1.5',t:'Cardinality',
q:[
['countable sets,bijections','Prove that ℤ is countable, using <i>f</i> : ℕ → ℤ with <i>f</i>(<i>n</i>) = (<i>n</i> − 1)/2 for odd <i>n</i> and <i>f</i>(<i>n</i>) = −<i>n</i>/2 for even <i>n</i>.',{proof:[
  'Odd n give 0, 1, 2, …, and even n give −1, −2, −3, ….',
  ['Every m ≥ 0 is f(2m + 1).',{e:'2m+1',v:'m'},'Which n gives f(n) = m for m ≥ 0?'],
  ['Every m < 0 is f(−2m).',{e:'-2m',v:'m'},'Which n gives f(n) = m for m < 0?'],
  'So f is onto, and it is one-to-one because each half is, and the two halves have disjoint ranges.',
  'f is a bijection, so ℤ is countable.']},
 'Abbott\'s bijection alternates between the nonnegative and negative integers.'],
['countable sets','Prove: if <i>A</i> ⊆ <i>B</i> and <i>B</i> is countable, then <i>A</i> is countable or finite.',{proof:[
  'Let f : ℕ → B be a bijection. Assume A is infinite.',
  'Let n<sub>1</sub> = min{n : f(n) ∈ A}, and for k ≥ 2 let n<sub>k</sub> = min{n > n<sub>k−1</sub> : f(n) ∈ A}; these exist by well-ordering, since A is infinite.',
  'Define g(k) = f(n<sub>k</sub>). It is one-to-one since the n<sub>k</sub> increase, and onto A since every element of A is some f(n) and is picked when the n<sub>k</sub> reach n.',
  ['For example, with B = ℕ, f(n) = n and A the even numbers, n<sub>3</sub> = 6.',{n:6},'In that example, what is n₃?']]},
 'Abbott\'s Theorem 1.5.7: list A in the order B\'s list meets it.'],
['countable sets','Is the union of countably many countable sets countable? Answer yes or no.',YN(1),'Abbott\'s Theorem 1.5.8 handles finite unions; for countably many, list them in a grid and run along diagonals.'],
['cardinality,bijections','<i>f</i>(<i>x</i>) = <i>x</i>/(<i>x</i><sup>2</sup> − 1) is a bijection from (−1, 1) to ℝ. Find <i>f</i>(1/2).',{n:-2/3,show:'−2/3'},'(1/2)/(1/4 − 1) = (1/2)/(−3/4) = −2/3.'],
['cardinality','Is (0, 1) countable? Answer yes or no.',YN(0),'Cantor\'s theorem (1.6): no list contains all of (0, 1).']],
g:[
['bijections,countable sets','Abbott\'s bijection from ℕ to ℤ',()=>{const n=R(1,80),v=n%2?(n-1)/2:-n/2;
  return{q:`<i>f</i> : ℕ → ℤ is <i>f</i>(<i>n</i>) = (<i>n</i> − 1)/2 for odd <i>n</i> and <i>f</i>(<i>n</i>) = −<i>n</i>/2 for even <i>n</i>. Find <i>f</i>(${n}).`,a:v,ex:`${n} is ${n%2?'odd':'even'}, so f(${n}) = ${S(v)}.`}}]]},

{id:'1.6',t:'Cantor\'s theorem',
q:[
['cantor\'s theorem,power sets','Prove that no function <i>f</i> : <i>A</i> → 𝒫(<i>A</i>) is onto.',{proof:[
  'Let B = {a ∈ A : a ∉ f(a)}. B ⊆ A, so B ∈ 𝒫(A). Suppose for contradiction that B = f(a′) for some a′ ∈ A.',
  'If a′ ∈ B, then by the definition of B, a′ ∉ f(a′) = B: a contradiction.',
  'If a′ ∉ B, then a′ ∉ f(a′), so by definition a′ ∈ B: a contradiction.',
  'Either way B is not in the range of f, so f is not onto.',
  ['For example, with A = {1, 2}, f(1) = {1} and f(2) = ∅, B = {2}.',{l:[2],set:1},'List B for that example.']]},
 'B is built to differ from every f(a) at the point a.'],
['diagonal argument,cardinality','Prove that (0, 1) is uncountable.',{proof:[
  'Suppose f : ℕ → (0, 1) is onto, and write f(m) = .a<sub>m1</sub>a<sub>m2</sub>a<sub>m3</sub>… in decimal.',
  'Define b<sub>n</sub> = 2 if a<sub>nn</sub> ≠ 2 and b<sub>n</sub> = 3 if a<sub>nn</sub> = 2, and let x = .b<sub>1</sub>b<sub>2</sub>b<sub>3</sub>…. Then x ∈ (0, 1).',
  ['x differs from f(m) in the mth decimal place, so x ≠ f(m) for every m.',{e:'m',v:'m'},'In which decimal place do x and f(m) differ?'],
  'x uses only the digits 2 and 3, so it has only one decimal expansion and the comparison is fair.',
  'So f is not onto: a contradiction.']},
 'Abbott\'s diagonal argument. Avoiding the digits 0 and 9 sidesteps numbers with two expansions.'],
['power sets,cantor\'s theorem','A set <i>A</i> has 5 elements. How many more elements has 𝒫(<i>A</i>) than <i>A</i>?',{n:27},'2⁵ − 5 = 27. Cantor\'s theorem says 𝒫(A) is always bigger, infinite A included.'],
['cardinality,power sets','Is |𝒫(ℕ)| = |ℝ|? Answer yes or no.',YN(1),'Abbott\'s exercises match subsets of ℕ with binary expansions; the Schröder–Bernstein theorem finishes it.']],
g:[
['diagonal argument','Abbott\'s diagonal number',()=>{const L=Array.from({length:5},()=>Array.from({length:6},()=>R(0,9)));L.forEach((r,i)=>{if(R(0,2)===0)r[i]=2});const d=L.map((r,i)=>r[i]===2?3:2).join('');
  return{q:`A list of numbers in (0, 1) begins ${L.map((r,i)=>`f(${i+1}) = .${r.join('')}…`).join(', ')}. With <i>b</i><sub><i>n</i></sub> = 2 if the <i>n</i>th digit of f(<i>n</i>) is not 2, and <i>b</i><sub><i>n</i></sub> = 3 if it is, give .<i>b</i><sub>1</sub><i>b</i><sub>2</sub><i>b</i><sub>3</sub><i>b</i><sub>4</sub><i>b</i><sub>5</sub> as a decimal.`,a:{n:+('0.'+d),tol:1e-7,show:'0.'+d},
  ex:`The diagonal digits are ${L.map((r,i)=>r[i]).join(', ')}, so the number begins 0.${d}.`}}],
['cantor\'s theorem,power sets','The set Cantor\'s proof builds',()=>{const n=4,F=Array.from({length:n},()=>[1,2,3,4].filter(()=>R(0,1)));const B=[1,2,3,4].filter(a=>!F[a-1].includes(a));
  const sh=s=>s.length?'{'+s.join(', ')+'}':'∅';
  return{q:`<i>f</i> : {1, 2, 3, 4} → 𝒫({1, 2, 3, 4}) has ${F.map((s,i)=>`<i>f</i>(${i+1}) = ${sh(s)}`).join(', ')}. How many elements has <i>B</i> = {<i>a</i> : <i>a</i> ∉ <i>f</i>(<i>a</i>)}?`,a:B.length,ex:`B = ${sh(B)}: the a with a ∉ f(a). It equals none of the f(a), as the theorem says.`}}]]});
// ---- Chapter 2: Sequences and series ----
SECS.push(
{id:'2.2',t:'The limit of a sequence',
q:[
['epsilon-n,sequence limits','Prove from the definition that lim 1/√<i>n</i> = 0.',{proof:[
  'Let ε > 0 be arbitrary.',
  ['Choose N ∈ ℕ with N > 1/ε².',{e:'1/ε^2',v:'ε',d:[.05,2]},'N > (what)? In terms of ε.'],
  'For n ≥ N, √n ≥ √N > 1/ε.',
  'So |1/√n − 0| = 1/√n < ε for all n ≥ N, which is the definition of the limit.']},
 'Work backwards from |1/√n| < ε to see how large n must be, then write the proof forwards.'],
['epsilon-n,sequence limits','Prove from the definition that lim 2<i>n</i><sup>2</sup>/(<i>n</i><sup>3</sup> + 3) = 0.',{proof:[
  'Let ε > 0.',
  ['For every n, 2n²/(n³ + 3) < 2n²/n³ = 2/n.',{e:'2/n',v:'n',d:[1,5]},'Your proof bounded 2n²/(n³ + 3) by a simpler expression in n. Which?'],
  ['Choose N > 2/ε.',{e:'2/ε',v:'ε',d:[.05,2]},'N > (what)? In terms of ε.'],
  'Then for n ≥ N, |2n²/(n³ + 3) − 0| < 2/n ≤ 2/N < ε.']},
 'Bound the expression by something simpler first, then choose N for the simpler bound.'],
['quantifier order,sequence limits','A sequence satisfies: there is an <i>N</i> such that for every ε > 0, |<i>a</i><sub><i>n</i></sub> − <i>a</i>| < ε for all <i>n</i> ≥ <i>N</i>. Must <i>a</i><sub><i>n</i></sub> = <i>a</i> for every <i>n</i> ≥ <i>N</i>? Answer yes or no.',YN(1),'With N fixed first, |a_n − a| is below every ε, so it is 0. Swapping the quantifiers turns convergence into eventually constant.'],
['sequence limits','Find lim (−1)<sup><i>n</i></sup>/<i>n</i>.',{n:0},'|(−1)ⁿ/n| = 1/n → 0.']],
g:[
['epsilon-n,sequence limits','The N for 1/√n',()=>{const k=R(2,12);return{q:`For <i>a</i><sub><i>n</i></sub> = 1/√<i>n</i> and ε = 1/${k}, find the smallest <i>N</i> such that |<i>a</i><sub><i>n</i></sub> − 0| < ε for every <i>n</i> ≥ <i>N</i>.`,a:k*k+1,ex:`1/√n < 1/${k} means √n > ${k}, that is n > ${k*k}. The smallest N is ${k*k+1}.`}}],
['epsilon-n,sequence limits','The N for a rational sequence',()=>{const a=R(1,5),c=R(1,4);let b=R(-5,5),d=R(1,6);while(b*c===a*d)b=R(-5,5);const L=a/c,eps=pk([.1,.05,.01,.02]);let N=1;for(let n=1;n<5000;n++)if(Math.abs((a*n+b)/(c*n+d)-L)>=eps)N=n+1;
  return{q:`<i>a</i><sub><i>n</i></sub> = (${a===1?'':a}<i>n</i> ${b<0?'−':'+'} ${Math.abs(b)})/(${c===1?'':c}<i>n</i> + ${d}) converges to ${fr(a,c)}. For ε = ${eps}, find the smallest <i>N</i> such that |<i>a</i><sub><i>n</i></sub> − ${fr(a,c)}| < ε for every <i>n</i> ≥ <i>N</i>.`,a:N,
  ex:`|a<sub>n</sub> − ${fr(a,c)}| = ${Math.abs(b*c-a*d)}/(${c}(${c}n + ${d})), which decreases in n. It is below ${eps} exactly when n ≥ ${N}.`}}]]},

{id:'2.3',t:'The algebraic and order limit theorems',
q:[
['algebraic limit theorem,epsilon-n','Prove: if (<i>a</i><sub><i>n</i></sub>) → <i>a</i> and <i>c</i> ≠ 0, then (<i>ca</i><sub><i>n</i></sub>) → <i>ca</i>.',{proof:[
  'Let ε > 0.',
  ['Since a<sub>n</sub> → a, choose N with |a<sub>n</sub> − a| < ε/|c| for all n ≥ N.',{e:'ε/abs(c)',v:'ε,c',d:[.2,3]},'Your proof made |a_n − a| smaller than what? In terms of ε and c.'],
  'Then for n ≥ N, |ca<sub>n</sub> − ca| = |c| · |a<sub>n</sub> − a| < |c| · ε/|c| = ε.',
  'So (ca<sub>n</sub>) → ca.']},
 'Convergence gives |a_n − a| below any positive number you name, so name ε/|c|.'],
['algebraic limit theorem,bounded sequences','Prove: if (<i>x</i><sub><i>n</i></sub>) → 0 and |<i>y</i><sub><i>n</i></sub>| ≤ <i>M</i> for all <i>n</i> (with <i>M</i> > 0), then (<i>x</i><sub><i>n</i></sub><i>y</i><sub><i>n</i></sub>) → 0.',{proof:[
  'Let ε > 0.',
  ['Choose N with |x<sub>n</sub>| < ε/M for all n ≥ N.',{e:'ε/M',v:'ε,M',d:[.2,3]},'|x_n| is made smaller than what? In terms of ε and M.'],
  'Then |x<sub>n</sub>y<sub>n</sub> − 0| = |x<sub>n</sub>| |y<sub>n</sub>| ≤ M|x<sub>n</sub>| < ε for n ≥ N.',
  'So x<sub>n</sub>y<sub>n</sub> → 0, even though (y<sub>n</sub>) need not converge.']},
 'Abbott\'s Exercise 2.3.9. The bound M absorbs the second factor.'],
['order limit theorem,proof by contradiction','Prove: if (<i>a</i><sub><i>n</i></sub>) → <i>a</i> and <i>a</i><sub><i>n</i></sub> ≥ 0 for every <i>n</i>, then <i>a</i> ≥ 0.',{proof:[
  'Suppose for contradiction that a < 0.',
  ['Take ε = −a > 0, and N with |a<sub>n</sub> − a| < −a for n ≥ N.',{e:'-a',v:'a',d:[-3,-.2]},'Which ε did your proof use? In terms of a.'],
  'Then a<sub>N</sub> < a + (−a) = 0.',
  'That contradicts a<sub>N</sub> ≥ 0, so a ≥ 0.']},
 'Pick ε so small that the ε-neighbourhood of a lies entirely below 0.'],
['order limit theorem,squeeze theorem','<i>a</i><sub><i>n</i></sub> → 3 and <i>a</i><sub><i>n</i></sub> ≤ <i>b</i><sub><i>n</i></sub> ≤ 3 + 1/<i>n</i> for every <i>n</i>. Find lim <i>b</i><sub><i>n</i></sub>.',{n:3},'Both bounds tend to 3, so the squeeze theorem (Exercise 2.3.3) gives 3.'],
['bounded sequences','Every convergent sequence is bounded. Is every bounded sequence convergent? Answer yes or no.',YN(0),'(−1)ⁿ is bounded and does not converge.']],
g:[
['algebraic limit theorem','Limit of a rational sequence',()=>{const a=R(-6,6)||1,b=R(1,9)*pk([1,-1]),c=R(1,9)*pk([1,-1]),d=R(1,6),e=R(1,9);
  return{q:`Find lim (${S(a)}<i>n</i><sup>2</sup> ${b<0?'−':'+'} ${Math.abs(b)}<i>n</i> ${c<0?'−':'+'} ${Math.abs(c)})/(${d}<i>n</i><sup>2</sup> + ${e}).`.replace(/\(1<i>n/,'(<i>n').replace(/\(−1<i>n/,'(−<i>n'),a:{n:a/d,show:fr(a,d)},ex:`Divide top and bottom by n²: (${S(a)} ${b<0?'−':'+'} ${Math.abs(b)}/n ${c<0?'−':'+'} ${Math.abs(c)}/n²)/(${d} + ${e}/n²) → ${fr(a,d)} by the algebraic limit theorem.`}}],
['algebraic limit theorem','Combining limits',()=>{const A=R(-4,5),B=R(-5,5),k=R(1,4);const den=A*A+k;
  return{q:`(<i>a</i><sub><i>n</i></sub>) → ${S(A)} and (<i>b</i><sub><i>n</i></sub>) → ${S(B)}. Find lim (<i>a</i><sub><i>n</i></sub><i>b</i><sub><i>n</i></sub> − ${k===1?'':k}<i>b</i><sub><i>n</i></sub>)/(<i>a</i><sub><i>n</i></sub><sup>2</sup> + ${k}).`,a:{n:(A*B-k*B)/den,show:fr(A*B-k*B,den)},ex:`The denominator tends to ${den} ≠ 0, so the limit is ((${S(A)})(${S(B)}) − ${k}(${S(B)}))/${den} = ${fr(A*B-k*B,den)}.`}}]]},

{id:'2.4',t:'The monotone convergence theorem and a first look at infinite series',
q:[
['monotone convergence theorem,recursive sequences','Let <i>x</i><sub>1</sub> = √2 and <i>x</i><sub><i>n</i>+1</sub> = √(2 + <i>x</i><sub><i>n</i></sub>). Prove that (<i>x</i><sub><i>n</i></sub>) converges and find its limit.',{proof:[
  ['Bounded: x<sub>1</sub> ≤ 2, and if x<sub>k</sub> ≤ 2 then x<sub>k+1</sub> ≤ √4 = 2. So x<sub>n</sub> ≤ 2 for all n.',{n:2},'What upper bound did your proof show by induction?'],
  'Increasing: x<sub>2</sub> = √(2 + √2) > √2 = x<sub>1</sub>, and if x<sub>k+1</sub> ≥ x<sub>k</sub> then x<sub>k+2</sub> = √(2 + x<sub>k+1</sub>) ≥ √(2 + x<sub>k</sub>) = x<sub>k+1</sub>.',
  'By the monotone convergence theorem, x<sub>n</sub> → L for some L.',
  ['Taking limits in x<sub>n+1</sub> = √(2 + x<sub>n</sub>) gives L = √(2 + L), so L² − L − 2 = 0 and, as L ≥ 0, L = 2.',{n:2},'What is the limit?']]},
 'Monotone and bounded gives convergence first; only then may you take limits in the recursion.'],
['series,harmonic series','Prove that the harmonic series Σ 1/<i>n</i> diverges.',{proof:[
  'Group the partial sum s<sub>2<sup>k</sup></sub> as 1 + 1/2 + (1/3 + 1/4) + (1/5 + … + 1/8) + … + (1/(2<sup>k−1</sup> + 1) + … + 1/2<sup>k</sup>).',
  'Each group of 2<sup>j−1</sup> terms is at least 2<sup>j−1</sup> · 1/2<sup>j</sup> = 1/2.',
  ['So s<sub>2<sup>k</sup></sub> ≥ 1 + k/2.',{e:'1+k/2',v:'k'},'Your lower bound for s_(2^k), in terms of k?'],
  'The partial sums are unbounded, so the series diverges.']},
 'Abbott\'s argument from 2.4: bounded partial sums are needed for convergence of a series of positive terms.'],
['monotone convergence theorem,recursive sequences','<i>x</i><sub>1</sub> = 3 and <i>x</i><sub><i>n</i>+1</sub> = 1/(4 − <i>x</i><sub><i>n</i></sub>). The sequence decreases and is bounded below, so it converges. Find its limit exactly or to 4 significant figures.',{n:2-Math.sqrt(3),show:'2 − √3'},'L = 1/(4 − L) gives L² − 4L + 1 = 0, so L = 2 ± √3. The terms 3, 1, 1/3, 3/11, … are below 2 + √3, so L = 2 − √3.'],
['series,p-series','For <i>p</i> > 0, Σ 1/<i>n</i><sup><i>p</i></sup> converges exactly for which <i>p</i>? Give an interval.',{iv:'(1,inf)'},'Cauchy condensation turns it into the geometric series Σ (2<sup>1−p</sup>)ᵏ, which converges when 2<sup>1−p</sup> < 1.']],
g:[
['recursive sequences,monotone convergence theorem','Limit of a square-root recursion',()=>{const L=R(2,6),a=L*L-L;return{q:`<i>x</i><sub>1</sub> = √${a} and <i>x</i><sub><i>n</i>+1</sub> = √(${a} + <i>x</i><sub><i>n</i></sub>). The sequence increases and is bounded, so it converges. Find its limit.`,a:L,ex:`L = √(${a} + L) gives L² − L − ${a} = 0, so L = ${L} (the positive root).`}}],
['series,telescoping series','A telescoping series',()=>{const k=R(1,4);let s=0;for(let j=1;j<=k;j++)s+=1/j;s/=k;const H=[0,1,1.5,11/6,25/12],sh=['','1','3/4','11/18','25/48'][k];
  return{q:`Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> 1/(<i>n</i>(<i>n</i> + ${k})).`,a:{n:s,show:sh},ex:k===1?'1/(n(n + 1)) = 1/n − 1/(n + 1), and the partial sums 1 − 1/(N + 1) tend to 1.':`1/(n(n + ${k})) = (1/${k})(1/n − 1/(n + ${k})). The sum telescopes to (1/${k})(${['1','1 + 1/2','1 + 1/2 + 1/3','1 + 1/2 + 1/3 + 1/4'][k-1]}) = ${sh}.`}}],
['series,geometric series','A geometric series',()=>{const p=R(1,4),q=p+R(1,4),s=pk([1,-1]),a=R(1,5),st=R(0,1);const r=s*p/q,v=a*(st?r:1)/(1-r);
  return{q:`Find Σ<sub><i>n</i>=${st}</sub><sup>∞</sup> ${a===1?'':a}(${s<0?'−':''}${p}/${q})<sup><i>n</i></sup>.`,a:{n:v,show:fr(a*(st?s*p:q),q-s*p)},ex:`A geometric series with ratio ${s<0?'−':''}${p}/${q} and first term ${st?fr(a*s*p,q):a}: (first term)/(1 − ratio) = ${fr(a*(st?s*p:q),q-s*p)}.`}}]]},

{id:'2.5',t:'Subsequences and the Bolzano–Weierstrass theorem',
q:[
['subsequences,sequence limits','Prove that every subsequence of a convergent sequence converges to the same limit.',{proof:[
  'Let a<sub>n</sub> → a and let (a<sub>n<sub>k</sub></sub>) be a subsequence. Let ε > 0.',
  'Choose N with |a<sub>n</sub> − a| < ε for all n ≥ N.',
  ['The indices increase, n<sub>1</sub> < n<sub>2</sub> < …, so n<sub>k</sub> ≥ k for every k.',{e:'k',v:'k'},'n_k is at least what, in terms of k?'],
  'So for k ≥ N, n<sub>k</sub> ≥ N and |a<sub>n<sub>k</sub></sub> − a| < ε.']},
 'Abbott\'s Theorem 2.5.2. The one fact needed is n_k ≥ k.'],
['subsequences,divergence','Prove that ((−1)<sup><i>n</i></sup>) diverges.',{proof:[
  ['The even-indexed subsequence is constantly 1, so it converges to 1.',{n:1},'Limit of the even subsequence?'],
  ['The odd-indexed subsequence converges to −1.',{n:-1},'Limit of the odd subsequence?'],
  'If the sequence converged, every subsequence would converge to its limit.',
  'Two subsequences with different limits rule that out, so the sequence diverges.']},
 'Two subsequences with different limits are the standard divergence test.'],
['subsequential limits,subsequences','List the limits of all convergent subsequences of (−1)<sup><i>n</i></sup>(1 + 1/<i>n</i>), separated by commas.',{l:[-1,1],set:1},'Even terms tend to 1, odd terms to −1, and every subsequence has infinitely many of one kind.'],
['subsequential limits,subsequences','List the limits of all convergent subsequences of sin(<i>n</i>π/2), separated by commas.',{l:[-1,0,1],set:1},'The sequence runs 1, 0, −1, 0, 1, …, taking only those values.'],
['bolzano-weierstrass','Does the sequence (<i>n</i>) have a convergent subsequence? Answer yes or no.',YN(0),'Every subsequence is unbounded. Bolzano–Weierstrass needs a bounded sequence.']],
g:[
['subsequential limits','Subsequential limits of an oscillating sequence',()=>{const c=R(-5,5),d=R(1,5);return{q:`List the limits of all convergent subsequences of <i>a</i><sub><i>n</i></sub> = ${S(c)} + (−1)<sup><i>n</i></sup> · ${d}<i>n</i>/(<i>n</i> + 1), separated by commas.`,a:{l:[c-d,c+d],set:1},ex:`${d}n/(n + 1) → ${d}, so even terms tend to ${S(c+d)} and odd terms to ${S(c-d)}.`}}]]},

{id:'2.6',t:'The Cauchy criterion',
q:[
['cauchy sequences,epsilon-n','Prove that every convergent sequence is a Cauchy sequence.',{proof:[
  'Let x<sub>n</sub> → x and ε > 0.',
  ['Choose N with |x<sub>n</sub> − x| < ε/2 for all n ≥ N.',{e:'ε/2',v:'ε'},'|x_n − x| is made smaller than what?'],
  'For m, n ≥ N, |x<sub>n</sub> − x<sub>m</sub>| ≤ |x<sub>n</sub> − x| + |x − x<sub>m</sub>| < ε/2 + ε/2 = ε.',
  'So (x<sub>n</sub>) is Cauchy.']},
 'The triangle inequality through the limit x, with ε split in two.'],
['cauchy sequences,bounded sequences','Prove that every Cauchy sequence is bounded.',{proof:[
  ['Take ε = 1: there is N with |x<sub>m</sub> − x<sub>n</sub>| < 1 for all m, n ≥ N.',{n:1},'Which ε did your proof use?'],
  'For n ≥ N, |x<sub>n</sub>| ≤ |x<sub>n</sub> − x<sub>N</sub>| + |x<sub>N</sub>| < |x<sub>N</sub>| + 1.',
  'Let M = max{|x<sub>1</sub>|, …, |x<sub>N−1</sub>|, |x<sub>N</sub>| + 1}.',
  'Then |x<sub>n</sub>| ≤ M for every n.']},
 'Beyond N the terms are within 1 of x_N; the finitely many before N are bounded by their maximum.'],
['cauchy sequences','Is (√<i>n</i>) a Cauchy sequence? Answer yes or no.',YN(0),'√(n + 1) − √n → 0, but the sequence is unbounded, and Cauchy sequences are bounded.'],
['cauchy sequences,harmonic series','For the harmonic partial sums <i>s</i><sub><i>n</i></sub> = 1 + 1/2 + … + 1/<i>n</i>, <i>s</i><sub>2<i>n</i></sub> − <i>s</i><sub><i>n</i></sub> is at least which number for every <i>n</i>?',{n:0.5,show:'1/2'},'It has n terms, each at least 1/(2n). So (s_n) is not Cauchy and diverges.'],
['cauchy sequences,completeness','In ℚ, does every Cauchy sequence of rational numbers converge to a rational number? Answer yes or no.',YN(0),'Decimal truncations of √2 are Cauchy in ℚ with no rational limit. The Cauchy criterion is another form of completeness.']],
g:[
['cauchy sequences,epsilon-n','The Cauchy N for 1/n',()=>{const d=R(3,40),eps=d/100,N=Math.ceil(100/d);return{q:`For <i>a</i><sub><i>n</i></sub> = 1/<i>n</i> and ε = ${eps}, find the smallest <i>N</i> such that |<i>a</i><sub><i>m</i></sub> − <i>a</i><sub><i>n</i></sub>| < ε for all <i>m</i>, <i>n</i> ≥ <i>N</i>.`,a:N,ex:`For m, n ≥ N both terms lie in (0, 1/N], so their distance is less than 1/N, and it comes as close to 1/N as you like. So the condition holds exactly when 1/N ≤ ${eps}, that is N ≥ ${(100/d).toFixed(3)}: N = ${N}.`}}]]},

{id:'2.7',t:'Properties of infinite series',
q:[
['series,divergence','Prove: if Σ <i>a</i><sub><i>n</i></sub> converges, then <i>a</i><sub><i>n</i></sub> → 0.',{proof:[
  'Let s<sub>n</sub> be the partial sums, with s<sub>n</sub> → S.',
  'For n ≥ 2, a<sub>n</sub> = s<sub>n</sub> − s<sub>n−1</sub>.',
  ['Both s<sub>n</sub> and s<sub>n−1</sub> tend to S, so a<sub>n</sub> → S − S = 0.',{n:0},'What is lim a_n?'],
  'So the terms of a convergent series tend to 0.']},
 'The converse fails: the harmonic series.'],
['absolute convergence,cauchy sequences','Prove that if Σ |<i>a</i><sub><i>n</i></sub>| converges, then Σ <i>a</i><sub><i>n</i></sub> converges.',{proof:[
  'Let ε > 0. By the Cauchy criterion for series, there is N with |a<sub>m+1</sub>| + … + |a<sub>n</sub>| < ε for all n > m ≥ N.',
  ['Then |a<sub>m+1</sub> + … + a<sub>n</sub>| ≤ |a<sub>m+1</sub>| + … + |a<sub>n</sub>| < ε.',{w:['triangle inequality','the triangle inequality','triangle']},'Which inequality gives the first ≤?'],
  'So the partial sums of Σ a<sub>n</sub> satisfy the Cauchy criterion.',
  'By the Cauchy criterion for series, Σ a<sub>n</sub> converges.']},
 'Abbott\'s Theorem 2.7.6, through the Cauchy criterion.'],
['alternating series','The alternating series test: Σ (−1)<sup><i>n</i>+1</sup><i>a</i><sub><i>n</i></sub> converges when <i>a</i><sub><i>n</i></sub> is decreasing and tends to which number?',{n:0},'Abbott\'s Theorem 2.7.7: a₁ ≥ a₂ ≥ … ≥ 0 and a_n → 0.'],
['absolute convergence,rearrangements','A conditionally convergent series can be rearranged to sum to any real number. Can a rearrangement of an absolutely convergent series change its sum? Answer yes or no.',YN(0),'Theorem 2.7.10: every rearrangement converges to the same sum.']],
g:[
['absolute convergence,alternating series','Absolutely, conditionally or not at all',()=>{const p=pk([[0,'1'],[.5,'√<i>n</i>'],[1,'<i>n</i>'],[1.5,'<i>n</i><sup>3/2</sup>'],[2,'<i>n</i><sup>2</sup>'],[3,'<i>n</i><sup>3</sup>']]);const w=p[0]>1?'absolutely':p[0]>0?'conditionally':'diverges';
  return{q:`Does Σ<sub><i>n</i>=1</sub><sup>∞</sup> (−1)<sup><i>n</i>+1</sup>/${p[1]} converge absolutely, converge conditionally, or diverge? Type absolutely, conditionally or diverges.`,a:{w:[w]},ex:p[0]>1?'Σ 1/nᵖ converges for p > 1, so the series converges absolutely.':p[0]>0?'Σ 1/nᵖ diverges for p ≤ 1, but the terms decrease to 0, so the alternating series test gives convergence: conditional.':'The terms do not tend to 0, so the series diverges.'}}],
['series,geometric series','A difference of geometric series',()=>{const a=R(2,5);let b=R(2,6);while(b===a)b=R(2,6);const v=1/(a-1)-1/(b-1);
  return{q:`Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> (1/${a}<sup><i>n</i></sup> − 1/${b}<sup><i>n</i></sup>).`,a:{n:v,show:fr(b-a,(a-1)*(b-1))},ex:`Both series converge, so subtract their sums (Theorem 2.7.1): 1/${a-1} − 1/${b-1} = ${fr(b-a,(a-1)*(b-1))}.`}}]]});
// ---- Chapter 3: Basic topology of R ----
const TOP=[['[0, 1)','neither'],['(0, 1)','open'],['[0, 1]','closed'],['ℤ','closed'],['ℚ','neither'],['ℝ','both'],['∅','both'],['{1/<i>n</i> : <i>n</i> ∈ ℕ}','neither'],['{1/<i>n</i> : <i>n</i> ∈ ℕ} ∪ {0}','closed'],['(0, ∞)','open'],['[0, ∞)','closed'],['the Cantor set','closed'],['{5}','closed'],['(0, 1) ∪ (2, 3)','open']];
const CPT=[['[0, 1]',1],['(0, 1]',0],['ℤ',0],['{1/<i>n</i> : <i>n</i> ∈ ℕ} ∪ {0}',1],['{1/<i>n</i> : <i>n</i> ∈ ℕ}',0],['the Cantor set',1],['[0, ∞)',0],['ℚ ∩ [0, 1]',0],['{1, 2, 3}',1],['[0, 1] ∪ [2, 3]',1],['ℝ',0]];
const CON=[['[0, 1]',1],['(0, 1) ∪ (1, 2)',0],['ℝ',1],['ℤ',0],['{5}',1],['the Cantor set',0],['ℚ',0],['(−∞, 3]',1],['[0, 1] ∪ {2}',0]];
SECS.push(
{id:'3.1',t:'The Cantor set',
q:[
['cantor set','What is the total length of the open intervals removed from [0, 1] to build the Cantor set?',{n:1},'1/3 + 2/9 + 4/27 + … = (1/3)/(1 − 2/3) = 1.'],
['cantor set,ternary expansions','Is 1/4 in the Cantor set? Answer yes or no.',YN(1),'1/4 = 0.020202… in base 3, which uses no 1s. (It is in C without being an endpoint.)'],
['cantor set','Is 1/2 in the Cantor set? Answer yes or no.',YN(0),'1/2 lies in the middle third (1/3, 2/3), removed at the first step.'],
['cantor set,ternary expansions','Is 3/4 in the Cantor set? Answer yes or no.',YN(1),'3/4 = 0.202020… in base 3, with no 1s. It is the mirror image of 1/4 under x ↦ 1 − x.'],
['cantor set,measure zero','Prove that the Cantor set has total length 0: for every ε > 0, it is covered by finitely many intervals of total length less than ε.',{proof:[
  ['C<sub>n</sub>, the set left after n steps, is 2<sup>n</sup> closed intervals of length 3<sup>−n</sup>, of total length (2/3)<sup>n</sup>.',{e:'(2/3)^n',v:'n',d:[1,5]},'Total length of C_n, in terms of n?'],
  'The Cantor set is C = ⋂ C<sub>n</sub>, so C ⊆ C<sub>n</sub> for every n.',
  'Given ε > 0, (2/3)<sup>n</sup> → 0, so some n has (2/3)<sup>n</sup> < ε.',
  'The 2<sup>n</sup> intervals of C<sub>n</sub> cover C and have total length less than ε.']},
 'Small in length, yet uncountable: the Cantor set separates size from length.']],
g:[
['cantor set','The nth stage of the construction',()=>{const n=R(2,7),t=R(0,1);return t?{q:`How many closed intervals make up <i>C</i><sub>${n}</sub>, the set left after ${n} steps of the Cantor construction?`,a:2**n,ex:`Each step splits every interval into two: 2<sup>${n}</sup> = ${2**n}.`}
  :{q:`What is the total length of <i>C</i><sub>${n}</sub>, the set left after ${n} steps of the Cantor construction?`,a:{n:(2/3)**n,show:`${2**n}/${3**n}`},ex:`Each step keeps 2/3 of the length: (2/3)<sup>${n}</sup> = ${2**n}/${3**n}.`}}]]},

{id:'3.2',t:'Open and closed sets',
q:[
['open sets,epsilon arguments','Prove that every open interval (<i>a</i>, <i>b</i>) is an open set.',{proof:[
  'Let x ∈ (a, b).',
  ['Take ε = min(x − a, b − x), which is positive.',{e:'min(x-a,b-x)',v:'x,a,b',d:[0,1]},'Which ε did your proof choose? In terms of x, a, b.'],
  'If |y − x| < ε, then y > x − ε ≥ a and y < x + ε ≤ b, so y ∈ (a, b).',
  'So V<sub>ε</sub>(x) ⊆ (a, b) for every x, and (a, b) is open.']},
 'The neighbourhood must fit on both sides, so take the smaller distance to an end.'],
['closed sets,limit points','Prove that {1/<i>n</i> : <i>n</i> ∈ ℕ} is not closed.',{proof:[
  'A set is closed when it contains all of its limit points.',
  ['0 is a limit point: every V<sub>ε</sub>(0) contains 1/n for n > 1/ε.',{n:0},'Which limit point did your proof find?'],
  '0 is not of the form 1/n, so it is not in the set.',
  'So the set misses a limit point and is not closed.']},
 'A sequence in the set converging to a point outside it shows the set is not closed.'],
['limit points','List the limit points of {1/<i>n</i> : <i>n</i> ∈ ℕ}, separated by commas.',{l:[0],set:1},'Only 0. Each 1/n is isolated: a small neighbourhood holds no other point of the set.'],
['closure,density of rationals','Write the closure of ℚ ∩ [0, 1] as an interval.',{iv:'[0,1]'},'Every point of [0, 1] is a limit of rationals in [0, 1], and [0, 1] is closed.'],
['open sets','Is ⋂<sub><i>n</i>=1</sub><sup>∞</sup> (−1/<i>n</i>, 1/<i>n</i>) open? Answer yes or no.',YN(0),'It is {0}, which is not open. Only finite intersections of open sets are guaranteed open.']],
g:[
['open sets,closed sets','Open, closed, both or neither',()=>{const s=pk(TOP);return{q:`Is ${s[0]} open, closed, both or neither, as a subset of ℝ? Type one word.`,a:{w:[s[1]]},ex:{neither:'It is not open (some point has no neighbourhood inside) and not closed (it misses a limit point).',open:'Every point has a neighbourhood inside the set, and it misses some limit point, so it is not closed.',closed:'It contains all its limit points, but some point has no neighbourhood inside the set.',both:'ℝ and ∅ are the only subsets of ℝ that are open and closed.'}[s[1]]}}]]},

{id:'3.3',t:'Compact sets',
q:[
['compactness,bounded sequences','Prove that a compact set <i>K</i> ⊆ ℝ is bounded.',{proof:[
  'Suppose K is not bounded.',
  ['Then for every n ∈ ℕ there is x<sub>n</sub> ∈ K with |x<sub>n</sub>| > n.',{e:'n',v:'n'},'|x_n| is bigger than what, in terms of n?'],
  'By compactness some subsequence (x<sub>n<sub>k</sub></sub>) converges.',
  'Convergent sequences are bounded, but |x<sub>n<sub>k</sub></sub>| > n<sub>k</sub> ≥ k is not: a contradiction.']},
 'Abbott defines compact by sequences: every sequence in K has a subsequence converging to a point of K.'],
['compactness,closed sets','Prove that the intersection of a compact set <i>K</i> and a closed set <i>F</i> is compact.',{proof:[
  'Let (x<sub>n</sub>) be a sequence in K ∩ F.',
  'It lies in K, so some subsequence converges to a limit x ∈ K.',
  'The subsequence lies in F and F is closed, so x ∈ F.',
  'So x ∈ K ∩ F, and K ∩ F is compact.',
  ['For example [0, 2] ∩ [1, ∞) is compact. Write it as an interval.',{iv:'[1,2]'},'Write [0, 2] ∩ [1, ∞) as an interval.']]},
 'Compactness supplies the limit; closedness keeps it in F.'],
['open covers,compactness','The open sets (1/<i>n</i>, 1), <i>n</i> ∈ ℕ, cover (0, 1). Do finitely many of them cover (0, 1)? Answer yes or no.',YN(0),'Finitely many have a largest n, and they miss (0, 1/n]. So (0, 1) is not compact.'],
['open covers,heine-borel','The sets (−<i>n</i>, <i>n</i>), <i>n</i> ∈ ℕ, cover [−5.5, 5.5]. What is the fewest of them that still cover it?',{n:1},'(−6, 6) alone does. A finite subcover exists, as Heine–Borel says it must.']],
g:[
['compactness,heine-borel','Compact or not',()=>{const s=pk(CPT);return{q:`Is ${s[0]} compact? Answer yes or no.`,a:YN(s[1]),ex:s[1]?'It is closed and bounded, so compact by Heine–Borel.':'It is not both closed and bounded, so by Heine–Borel it is not compact.'}}]]},

{id:'3.4',t:'Perfect sets and connected sets',
q:[
['connected sets,separated sets','Prove that ℚ is not connected.',{proof:[
  ['Split at an irrational: A = ℚ ∩ (−∞, √2) and B = ℚ ∩ (√2, ∞).',{n:Math.SQRT2,show:'√2'},'At which number did your proof split ℚ?'],
  'Both are nonempty and A ∪ B = ℚ, since √2 ∉ ℚ.',
  'The closure of A lies in (−∞, √2], which misses B, and the closure of B lies in [√2, ∞), which misses A.',
  'So A and B are separated, and ℚ is disconnected.']},
 'A set is disconnected when it is the union of two nonempty separated sets.'],
['connected sets','Which subsets of ℝ are connected? Answer in one word.',{w:['intervals','interval','the intervals']},'Theorem 3.4.7: E ⊆ ℝ is connected exactly when it is an interval (a single point counts).'],
['perfect sets,isolated points','Is {0} ∪ {1/<i>n</i> : <i>n</i> ∈ ℕ} a perfect set? Answer yes or no.',YN(0),'It is closed, but each 1/n is an isolated point. A perfect set is closed with no isolated points.'],
['perfect sets,cantor set','Is the Cantor set perfect? Answer yes or no.',YN(1),'It is closed, and every point is a limit of endpoints of the C_n.'],
['perfect sets','Can a nonempty perfect set be countable? Answer yes or no.',YN(0),'Theorem 3.4.3: a nonempty perfect set is uncountable.']],
g:[
['connected sets','Connected or not',()=>{const s=pk(CON);return{q:`Is ${s[0]} a connected subset of ℝ? Answer yes or no.`,a:YN(s[1]),ex:s[1]?'It is an interval, so it is connected.':'It is not an interval: two of its points have a point between them that is missing, and that gap separates it.'}}]]});

// ---- Chapter 4: Functional limits and continuity ----
SECS.push(
{id:'4.1',t:'Examples of Dirichlet and Thomae',
q:[
['thomae\'s function,continuity','Thomae\'s function <i>t</i> is 1/<i>n</i> at <i>m</i>/<i>n</i> in lowest terms (<i>n</i> > 0), 1 at 0, and 0 at irrationals. Is it continuous at the rationals or at the irrationals? Type rationals or irrationals.',{w:['irrationals','the irrationals','irrational numbers','at the irrationals']},'Near any point only finitely many rationals have small denominators, so t(x) → 0 everywhere. It is continuous exactly where t = 0.'],
['dirichlet\'s function,continuity','Dirichlet\'s function is 1 on rationals and 0 on irrationals. At how many points is it continuous?',{n:0},'Every interval holds rationals and irrationals, so the values jump between 0 and 1 near every point.'],
['dirichlet\'s function,continuity','<i>h</i>(<i>x</i>) = <i>x</i> for rational <i>x</i> and <i>h</i>(<i>x</i>) = 0 for irrational <i>x</i> is continuous at exactly one point. Which?',{n:0},'|h(x)| ≤ |x|, so h(x) → 0 = h(0) at 0. At c ≠ 0 the values near c are near c or 0.'],
['dirichlet\'s function,sequential criterion','Prove that Dirichlet\'s function <i>g</i> is discontinuous at every point.',{proof:[
  'Use the sequential criterion: g is continuous at c only if g(x<sub>n</sub>) → g(c) for every x<sub>n</sub> → c.',
  ['At a rational c, take irrationals x<sub>n</sub> → c (for instance c + √2/n). Then g(x<sub>n</sub>) = 0 for all n, which does not tend to g(c) = 1.',{n:0},'What is g(x_n) along the irrational sequence?'],
  ['At an irrational c, take rationals x<sub>n</sub> → c (by density). Then g(x<sub>n</sub>) = 1, which does not tend to g(c) = 0.',{n:1},'What is g(x_n) along the rational sequence?'],
  'So g is continuous nowhere.']},
 'Density of ℚ and of the irrationals supplies a bad sequence at every point.'],
['thomae\'s function,continuity','Prove that Thomae\'s function <i>t</i> is continuous at every irrational <i>a</i>.',{proof:[
  'Let ε > 0. Since t(a) = 0, we need |t(x)| < ε for x near a.',
  ['A rational m/n in lowest terms has t(m/n) = 1/n ≥ ε only if n ≤ 1/ε.',{e:'1/ε',v:'ε',d:[.05,1]},'t(m/n) ≥ ε forces n ≤ (what)?'],
  'In (a − 1, a + 1) there are only finitely many rationals with denominator n ≤ 1/ε.',
  'None of them equals a, so choose δ > 0 smaller than the distance from a to each of them.',
  'Then 0 < |x − a| < δ gives t(x) < ε (either x is irrational and t(x) = 0, or its denominator exceeds 1/ε).']},
 'Only finitely many rationals near a have large values of t; step around them.']],
g:[
['thomae\'s function','A value of Thomae\'s function',()=>{const q=R(2,20),p=R(1,3*q),k=R(1,4),g=gcd(p,q);
  return{q:`Find <i>t</i>(${p*k}/${q*k}), where <i>t</i> is Thomae's function.`,a:{n:g/q,show:`1/${q/g}`},ex:`${p*k}/${q*k} = ${p/g}/${q/g} in lowest terms, so t = 1/${q/g}.`}}]]},

{id:'4.2',t:'Functional limits',
q:[
['epsilon-delta,functional limits','Prove from the definition that lim<sub><i>x</i>→2</sub> (<i>x</i><sup>2</sup> + 1) = 5.',{proof:[
  'Let ε > 0.',
  ['Choose δ = min(1, ε/5).',{e:'min(1,ε/5)',v:'ε',d:[.05,20]},'What δ did your proof choose? In terms of ε.'],
  'Suppose 0 < |x − 2| < δ. Then |(x<sup>2</sup> + 1) − 5| = |x − 2| · |x + 2|.',
  ['Since |x − 2| < 1, 1 < x < 3 and |x + 2| < 5.',{n:5},'Your bound on |x + 2| while |x − 2| < 1?'],
  'So |(x<sup>2</sup> + 1) − 5| < 5 · ε/5 = ε.']},
 'Keep x near 2 first to bound the other factor, then shrink δ.'],
['epsilon-delta,functional limits','Prove from the definition that lim<sub><i>x</i>→4</sub> √<i>x</i> = 2.',{proof:[
  'Let ε > 0, and work with x ≥ 0 in the domain.',
  ['|√x − 2| = |x − 4|/(√x + 2) ≤ |x − 4|/2.',{n:2},'You bounded √x + 2 below by which number?'],
  ['Choose δ = 2ε.',{e:'2ε',v:'ε',d:[.05,2]},'What δ did your proof choose?'],
  'Then 0 < |x − 4| < δ gives |√x − 2| < 2ε/2 = ε.']},
 'Rationalize: multiply by (√x + 2)/(√x + 2).'],
['sequential criterion,divergence','lim<sub><i>x</i>→0</sub> sin(1/<i>x</i>) does not exist. Along <i>x</i><sub><i>n</i></sub> = 1/(2<i>n</i>π) the values tend to 0. Along <i>y</i><sub><i>n</i></sub> = 1/(2<i>n</i>π + π/2), what do they tend to?',{n:1},'sin(2nπ + π/2) = 1. Two sequences tending to 0 with different limits of f show the limit does not exist (Corollary 4.2.5).'],
['functional limits,squeeze theorem','Find lim<sub><i>x</i>→0</sub> <i>x</i> sin(1/<i>x</i>).',{n:0},'|x sin(1/x)| ≤ |x| → 0.'],
['functional limits,thomae\'s function','Find lim<sub><i>x</i>→1/2</sub> <i>t</i>(<i>x</i>), where <i>t</i> is Thomae\'s function.',{n:0},'Near any point t is small except at finitely many rationals, so the limit is 0 everywhere, though t(1/2) = 1/2.']],
g:[
['epsilon-delta,functional limits','The δ for a line',()=>{let m=R(-7,7);while(Math.abs(m)<2)m=R(-7,7);const b=R(-9,9),a=R(-4,4),L=m*a+b;
  return{q:`For lim<sub><i>x</i>→${S(a)}</sub> (${S(m)}<i>x</i> ${b<0?'−':'+'} ${Math.abs(b)}) = ${S(L)}, give the largest δ, in terms of ε, such that 0 < |<i>x</i> − ${S(a)}| < δ always gives |(${S(m)}<i>x</i> ${b<0?'−':'+'} ${Math.abs(b)}) − ${S(L)}| < ε.`.replace('− −','+ '),a:{e:`ε/${Math.abs(m)}`,v:'ε',d:[.05,2],show:`ε/${Math.abs(m)}`},ex:`|(${m}x + ${b}) − ${L}| = ${Math.abs(m)}|x − ${a}|, which is below ε exactly when |x − ${a}| < ε/${Math.abs(m)}.`.replace(/-/g,'−').replace(/\+ −/g,'− ').replace(/− −/g,'+ ')}}]]},

{id:'4.3',t:'Continuous functions',
q:[
['continuity,epsilon-delta','Prove that <i>f</i>(<i>x</i>) = √<i>x</i> is continuous at every <i>a</i> > 0.',{proof:[
  'Let ε > 0.',
  ['|√x − √a| = |x − a|/(√x + √a) ≤ |x − a|/√a.',{e:'sqrt(a)',v:'a',d:[.1,3]},'You bounded √x + √a below by what?'],
  ['Choose δ = ε√a.',{e:'ε*sqrt(a)',v:'ε,a',d:[.1,3]},'What δ did your proof choose? In terms of ε and a.'],
  'Then |x − a| < δ (with x ≥ 0) gives |√x − √a| < ε√a/√a = ε.']},
 'Abbott\'s Example 4.3.3, rationalizing the difference.'],
['continuity,epsilon-delta','Prove that <i>f</i>(<i>x</i>) = 1/<i>x</i> is continuous at every <i>a</i> > 0.',{proof:[
  'Let ε > 0. For x > 0, |1/x − 1/a| = |x − a|/(xa).',
  ['If |x − a| < a/2, then x > a/2, so |1/x − 1/a| < 2|x − a|/a².',{e:'a/2',v:'a',d:[.5,3]},'While |x − a| < a/2, x is bigger than what?'],
  ['Choose δ = min(a/2, a²ε/2).',{e:'min(a/2,a^2*ε/2)',v:'a,ε',d:[.1,3]},'What δ did your proof choose? In terms of a and ε.'],
  'Then |x − a| < δ gives |1/x − 1/a| < (2/a²)(a²ε/2) = ε.']},
 'First keep x away from 0, then make the remaining factor small.'],
['continuity','Is <i>f</i>(<i>x</i>) = <i>x</i> sin(1/<i>x</i>) for <i>x</i> ≠ 0, with <i>f</i>(0) = 0, continuous at 0? Answer yes or no.',YN(1),'|f(x) − f(0)| ≤ |x|, so δ = ε works.'],
['continuity,sequential criterion','Prove: if <i>g</i> is continuous at <i>c</i> and <i>f</i> is continuous at <i>g</i>(<i>c</i>), then <i>f</i> ∘ <i>g</i> is continuous at <i>c</i>.',{proof:[
  'Use the sequential criterion. Let x<sub>n</sub> → c.',
  'Since g is continuous at c, g(x<sub>n</sub>) → g(c).',
  'Since f is continuous at g(c), f(g(x<sub>n</sub>)) → f(g(c)).',
  'So (f ∘ g)(x<sub>n</sub>) → (f ∘ g)(c) for every such sequence, and f ∘ g is continuous at c.',
  ['For example with g(x) = x² and f(x) = x + 1, (f ∘ g)(3) = 10.',{n:10},'In that example, what is (f ∘ g)(3)?']]},
 'Abbott\'s Theorem 4.3.9, one sequence at a time.']],
g:[
['continuity,removable discontinuities','Filling a removable discontinuity',()=>{let a=R(-5,5);while(!a)a=R(-5,5);const t=R(0,1),v=t?3*a*a:2*a;
  return{q:`<i>f</i>(<i>x</i>) = (<i>x</i><sup>${t?3:2}</sup> − ${S(t?a**3:a*a)})/(<i>x</i> ${a<0?'+':'−'} ${Math.abs(a)}) for <i>x</i> ≠ ${S(a)}. What value of <i>f</i>(${S(a)}) makes <i>f</i> continuous at ${S(a)}?`.replace('− −','+ '),a:v,ex:`x<sup>${t?3:2}</sup> − ${S(t?a**3:a*a)} = (x − ${S(a)})(${t?`x² ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}x + ${a*a}`:`x ${a<0?'−':'+'} ${Math.abs(a)}`}), so f(x) → ${t?`3 · ${a*a}`:`2 · ${S(a)}`} = ${S(v)}.`.replace(/\+ −/g,'− ').replace(/− −/g,'+ ')}}],
['continuity','Matching a piecewise function',()=>{const c=R(-5,5),p=R(1,4),k=R(1,4);const v=(p*p+c-k)/p;
  return{q:`<i>f</i>(<i>x</i>) = <i>mx</i> + ${k} for <i>x</i> < ${p} and <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> ${c<0?'−':'+'} ${Math.abs(c)} for <i>x</i> ≥ ${p}. Which <i>m</i> makes <i>f</i> continuous?`.replace(' + 0 for',' for'),a:{n:v,show:fr(p*p+c-k,p)},ex:`The two pieces must agree at ${p}: ${p}m + ${k} = ${p*p+c}, so m = ${fr(p*p+c-k,p)}.`}}]]},

{id:'4.4',t:'Continuous functions on compact sets',
q:[
['uniform continuity,epsilon-delta','<i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> is uniformly continuous on [0, 3]: |<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>| = |<i>x</i> + <i>y</i>| · |<i>x</i> − <i>y</i>|, so δ = ε/<i>k</i> works at every point at once. What is the smallest <i>k</i> this bound gives?',{n:6},'|x + y| ≤ 6 on [0, 3], so δ = ε/6. One δ works everywhere at once; on ℝ no such bound exists.','rea-20ku6i'],
['extreme value theorem,compactness','<i>f</i>(<i>x</i>) = <i>x</i>(1 − <i>x</i>) is continuous on the compact set [0, 1], so it attains a maximum. What is the maximum value?',{n:0.25,show:'1/4'},'The vertex is at x = 1/2, giving 1/4. On (0, 1) a continuous function can fail to attain a maximum, as 1/x shows by being unbounded.','rea-hppa47'],
['uniform continuity,sequential criterion','Prove that <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> is not uniformly continuous on ℝ.',{proof:[
  'By Theorem 4.4.5 it is enough to find x<sub>n</sub>, y<sub>n</sub> with |x<sub>n</sub> − y<sub>n</sub>| → 0 but |f(x<sub>n</sub>) − f(y<sub>n</sub>)| ≥ ε₀ for some ε₀ > 0.',
  'Take x<sub>n</sub> = n and y<sub>n</sub> = n + 1/n, so |x<sub>n</sub> − y<sub>n</sub>| = 1/n → 0.',
  ['Then |f(y<sub>n</sub>) − f(x<sub>n</sub>)| = 2 + 1/n².',{e:'2+1/n^2',v:'n',d:[1,5]},'Compute (n + 1/n)² − n².'],
  'That is at least ε₀ = 2 for every n, so f is not uniformly continuous.']},
 'Far out, x² is steep: points 1/n apart have values 2 apart.'],
['uniform continuity,lipschitz functions','Prove: if |<i>f</i>(<i>x</i>) − <i>f</i>(<i>y</i>)| ≤ 3|<i>x</i> − <i>y</i>| for all <i>x</i>, <i>y</i>, then <i>f</i> is uniformly continuous.',{proof:[
  'Let ε > 0.',
  ['Choose δ = ε/3, which does not depend on the point.',{e:'ε/3',v:'ε'},'What δ did your proof choose?'],
  'Then |x − y| < δ gives |f(x) − f(y)| ≤ 3|x − y| < ε.',
  'One δ works for all x and y, so f is uniformly continuous.']},
 'A Lipschitz bound hands you δ directly.'],
['uniform continuity','Is 1/<i>x</i> uniformly continuous on (0, 1)? Answer yes or no.',YN(0),'x_n = 1/n and y_n = 1/(n + 1) get close while 1/x differs by 1.'],
['uniform continuity','Is 1/<i>x</i> uniformly continuous on [1, ∞)? Answer yes or no.',YN(1),'|1/x − 1/y| = |x − y|/(xy) ≤ |x − y| there, so δ = ε works.']],
g:[
['extreme value theorem','Maximum of a cubic on a closed interval',()=>{const a=R(-3,0),b=R(1,3),t=R(0,1),f=x=>x**3-3*x,C=[...new Set([a,b,-1,1])].filter(x=>x>=a&&x<=b),V=C.map(f),v=t?Math.max(...V):Math.min(...V);
  return{q:`<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − 3<i>x</i> is continuous on [${S(a)}, ${b}], so it attains a ${t?'maximum':'minimum'}. Find it.`,a:v,ex:`Compare the endpoints and the critical points ±1 inside: ${C.map(x=>`f(${S(x)}) = ${S(f(x))}`).join(', ')}. The ${t?'largest':'smallest'} is ${S(v)}.`}}]]},

{id:'4.5',t:'The intermediate value theorem',
q:[
['intermediate value theorem','Prove that <i>x</i><sup>5</sup> + <i>x</i> − 1 = 0 has a solution in (0, 1).',{proof:[
  'f(x) = x⁵ + x − 1 is a polynomial, so it is continuous on [0, 1].',
  ['f(0) = −1 < 0.',{n:-1},'What is f(0)?'],
  ['f(1) = 1 > 0.',{n:1},'What is f(1)?'],
  'By the intermediate value theorem, f(c) = 0 for some c ∈ (0, 1).']},
 'A continuous function that changes sign has a zero.'],
['intermediate value theorem,fixed points','Prove: every continuous <i>f</i> : [0, 1] → [0, 1] has a fixed point, some <i>c</i> with <i>f</i>(<i>c</i>) = <i>c</i>.',{proof:[
  'Let g(x) = f(x) − x, continuous on [0, 1].',
  ['g(0) = f(0) ≥ 0, since f(0) ∈ [0, 1].',{n:0},'g(0) is at least which number?'],
  'g(1) = f(1) − 1 ≤ 0, since f(1) ≤ 1.',
  'If either is 0 we are done; otherwise g changes sign, and the IVT gives c with g(c) = 0, that is f(c) = c.']},
 'Turn "f(c) = c" into "g(c) = 0" and apply the IVT.'],
['intermediate value theorem,derivatives','How many solutions has <i>x</i><sup>3</sup> − 3<i>x</i> + 1 = 0 in [0, 1]?',{n:1},'f(0) = 1 and f(1) = −1, so there is at least one by the IVT; f′ = 3x² − 3 < 0 on (0, 1), so f is decreasing and there is only one.'],
['intermediate value theorem','A continuous <i>f</i> : [0, 1] → ℝ has <i>f</i>(0) = −2 and <i>f</i>(1) = 3. Must it take the value <i>e</i> somewhere in (0, 1)? Answer yes or no.',YN(1),'e ≈ 2.718 lies between −2 and 3, so the IVT gives c ∈ (0, 1) with f(c) = e. (For a value outside [−2, 3], such as π, the IVT says nothing.)']],
g:[
['bisection,intermediate value theorem','Bisection',()=>{const c=pk([2,3,5,6,7,10]),k=R(2,4);let lo=1,hi=c<4?2:3;if(c>=9){lo=3;hi=4}const f=x=>x*x-c;for(let i=0;i<k;i++){const m=(lo+hi)/2;if(f(m)>0)hi=m;else lo=m}
  return{q:`Bisection for a root of <i>x</i><sup>2</sup> − ${c} starts on [${c>=9?3:1}, ${c>=9?4:c<4?2:3}], where the function changes sign, and keeps the half on which the sign still changes. Give the interval after ${k} halvings.`,a:{iv:`[${lo},${hi}]`},ex:`√${c} ≈ ${Math.sqrt(c).toFixed(4)}, and after ${k} halvings the interval of length ${(hi-lo)} is [${lo}, ${hi}].`}}]]});
// ---- Chapter 5: The derivative ----
SECS.push(
{id:'5.2',t:'Derivatives and the intermediate value property',
q:[
['differentiability,continuity','Prove: if <i>f</i> is differentiable at <i>c</i>, then <i>f</i> is continuous at <i>c</i>.',{proof:[
  'For x ≠ c, write f(x) − f(c) = [(f(x) − f(c))/(x − c)] · (x − c).',
  'As x → c, the bracket tends to f′(c), and x − c tends to 0.',
  ['By the algebraic limit theorem for functional limits, f(x) − f(c) → f′(c) · 0 = 0.',{n:0},'What does f(x) − f(c) tend to?'],
  'So lim<sub>x→c</sub> f(x) = f(c), and f is continuous at c.']},
 'Abbott\'s Theorem 5.2.3. The converse fails: |x| at 0.'],
['interior extremum theorem,derivatives','Prove: if <i>f</i> is differentiable on (<i>a</i>, <i>b</i>) and has a maximum at <i>c</i> ∈ (<i>a</i>, <i>b</i>), then <i>f</i>′(<i>c</i>) = 0.',{proof:[
  'For x > c near c, f(x) ≤ f(c), so (f(x) − f(c))/(x − c) ≤ 0; letting x → c⁺ gives f′(c) ≤ 0.',
  'For x < c near c, f(x) − f(c) ≤ 0 and x − c < 0, so the quotient is ≥ 0, and f′(c) ≥ 0.',
  ['Together, f′(c) is at most and at least the same number.',{n:0},'f′(c) ≤ ? and f′(c) ≥ ?'],
  'So f′(c) = 0. (The order limit theorem lets the inequalities pass to the limit.)']},
 'Abbott\'s Theorem 5.2.6. The two one-sided difference quotients have opposite signs.'],
['derivatives,differentiability','<i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup> sin(1/<i>x</i>) for <i>x</i> ≠ 0 and <i>g</i>(0) = 0. Find <i>g</i>′(0).',{n:0},'(g(x) − g(0))/x = x sin(1/x) → 0. Yet g′(x) = 2x sin(1/x) − cos(1/x) has no limit at 0: a derivative need not be continuous.'],
['derivatives,differentiability','Find the derivative of <i>f</i>(<i>x</i>) = <i>x</i>|<i>x</i>| at 0.',{n:0},'(f(x) − f(0))/x = |x| → 0.'],
['differentiability','For which <i>a</i> > 0 is <i>g</i><sub><i>a</i></sub>(<i>x</i>) = <i>x</i><sup><i>a</i></sup> sin(1/<i>x</i>) (with <i>g</i><sub><i>a</i></sub>(0) = 0, for <i>x</i> ≥ 0) differentiable at 0? Give an interval.',{iv:'(1,inf)'},'The difference quotient is x^(a−1) sin(1/x), which tends to 0 when a > 1 and has no limit when a ≤ 1.'],
['darboux\'s theorem,derivatives','Can a derivative have a jump discontinuity? Answer yes or no.',YN(0),'Darboux\'s theorem: derivatives have the intermediate value property, and a jump would skip values.']],
g:[
['derivatives','A derivative from the definition',()=>{const t=R(0,1),a=R(2,5),k=R(-5,5);
  return t?{q:`Use the definition to find <i>f</i>′(${a}) for <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> ${k<0?'−':'+'} ${Math.abs(k)}<i>x</i>.`.replace(' + 0<i>x</i>',''),a:2*a+k,ex:`(f(x) − f(${a}))/(x − ${a}) = x + ${a} ${k<0?'−':'+'} ${Math.abs(k)} for x ≠ ${a}, which tends to ${2*a+k}.`}
  :{q:`Use the definition to find <i>f</i>′(${a}) for <i>f</i>(<i>x</i>) = 1/<i>x</i>.`,a:{n:-1/(a*a),show:`−1/${a*a}`},ex:`(1/x − 1/${a})/(x − ${a}) = −1/(${a}x) for x ≠ ${a}, which tends to −1/${a*a}.`}}]]},

{id:'5.3',t:'The mean value theorems',
q:[
['mean value theorem','Prove: if <i>f</i> is differentiable on an interval <i>A</i> and <i>f</i>′(<i>x</i>) = 0 for every <i>x</i> ∈ <i>A</i>, then <i>f</i> is constant on <i>A</i>.',{proof:[
  'Take any x < y in A. f is continuous on [x, y] and differentiable on (x, y).',
  'By the mean value theorem, f(y) − f(x) = f′(c)(y − x) for some c ∈ (x, y).',
  ['f′(c) = 0, so f(y) − f(x) = 0.',{n:0},'What is f(y) − f(x)?'],
  'Since x and y were arbitrary, f takes one value on all of A.']},
 'Abbott\'s Corollary 5.3.4. The MVT turns a statement about f′ into one about f.'],
['mean value theorem,inequalities','Prove that |arctan <i>a</i> − arctan <i>b</i>| ≤ |<i>a</i> − <i>b</i>| for all real <i>a</i>, <i>b</i>.',{proof:[
  'If a = b there is nothing to prove. Otherwise arctan is differentiable on ℝ, so the MVT applies on the interval between a and b.',
  ['The derivative of arctan is 1/(1 + x²).',{e:'1/(1+x^2)'},'What is the derivative of arctan x?'],
  'So arctan a − arctan b = (a − b)/(1 + c²) for some c between a and b.',
  ['Since 1/(1 + c²) ≤ 1, |arctan a − arctan b| ≤ |a − b|.',{n:1},'1/(1 + c²) is at most which number?']]},
 'A bounded derivative makes a function Lipschitz.'],
['rolle\'s theorem','<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup> − <i>x</i> has <i>f</i>(0) = <i>f</i>(1) = 0. Find the <i>c</i> in (0, 1) that Rolle\'s theorem promises.',{n:1/Math.sqrt(3),show:'1/√3'},'f′(c) = 3c² − 1 = 0 gives c = 1/√3 ≈ 0.577.'],
['mean value theorem,derivatives','If <i>f</i>′(<i>x</i>) > 0 for every <i>x</i> in (<i>a</i>, <i>b</i>) and <i>f</i> is continuous on [<i>a</i>, <i>b</i>], is <i>f</i> increasing or decreasing on [<i>a</i>, <i>b</i>]?',{w:['increasing','strictly increasing']},'For x < y, f(y) − f(x) = f′(c)(y − x) > 0.'],
['l\'hospital\'s rule','Find lim<sub><i>x</i>→0</sub> (1 − cos <i>x</i>)/<i>x</i><sup>2</sup>.',{n:0.5,show:'1/2'},'0/0: L\'Hospital gives sin x/(2x), then cos x/2 → 1/2.']],
g:[
['mean value theorem','The point the mean value theorem gives',()=>{const t=R(0,1);if(t){const b=R(1,6);return{q:`Find the <i>c</i> in (0, ${b}) with <i>f</i>′(<i>c</i>) = (<i>f</i>(${b}) − <i>f</i>(0))/${b} for <i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup>.`,a:{n:b/Math.sqrt(3),show:`${b}/√3`},ex:`The slope is ${b**3}/${b} = ${b*b}, and 3c² = ${b*b} gives c = ${b}/√3.`}}
  const a=R(-4,3),b=a+R(1,5),k=R(-4,4);return{q:`Find the <i>c</i> in (${S(a)}, ${S(b)}) with <i>f</i>′(<i>c</i>) = (<i>f</i>(${S(b)}) − <i>f</i>(${S(a)}))/${b-a} for <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> ${k<0?'−':'+'} ${Math.abs(k)}<i>x</i>.`.replace(' + 0<i>x</i>',''),a:{n:(a+b)/2},ex:`The slope is ${S(a+b+k)}, and f′(c) = 2c${k?` ${k<0?'−':'+'} ${Math.abs(k)}`:''} = ${S(a+b+k)} gives c = ${S((a+b)/2)}, the midpoint.`}}],
['l\'hospital\'s rule','A 0/0 limit',()=>{const t=R(0,2),a=R(2,6);let b=R(2,7);while(b===a)b=R(2,7);
  return[{q:`Find lim<sub><i>x</i>→0</sub> (<i>e</i><sup>${a}<i>x</i></sup> − 1)/<i>x</i>.`,a,ex:`L'Hospital: ${a}e<sup>${a}x</sup>/1 → ${a}.`},
  {q:`Find lim<sub><i>x</i>→0</sub> sin(${a}<i>x</i>)/sin(${b}<i>x</i>).`,a:{n:a/b,show:fr(a,b)},ex:`L'Hospital: ${a}cos(${a}x)/(${b}cos(${b}x)) → ${fr(a,b)}.`},
  {q:`Find lim<sub><i>x</i>→0</sub> (1 − cos(${a}<i>x</i>))/<i>x</i><sup>2</sup>.`,a:{n:a*a/2,show:fr(a*a,2)},ex:`L'Hospital twice: ${a}sin(${a}x)/(2x), then ${a*a}cos(${a}x)/2 → ${fr(a*a,2)}.`}][t]}]]});

// ---- Chapter 6: Sequences and series of functions ----
SECS.push(
{id:'6.2',t:'Uniform convergence of a sequence of functions',
q:[
['pointwise convergence,continuity','<i>f</i><sub><i>n</i></sub>(<i>x</i>) = <i>x</i><sup><i>n</i></sup> on [0, 1]. The pointwise limit <i>f</i> is continuous except at one point. Which <i>x</i>?',{n:1},'f(x) = 0 for x < 1 and f(1) = 1. Each f_n is continuous, so the convergence cannot be uniform (uniform limits of continuous functions are continuous).','rea-7tepg6'],
['uniform convergence,epsilon-n','Prove that <i>f</i><sub><i>n</i></sub>(<i>x</i>) = (<i>x</i><sup>2</sup> + <i>nx</i>)/<i>n</i> converges uniformly to <i>f</i>(<i>x</i>) = <i>x</i> on [0, 1].',{proof:[
  ['|f<sub>n</sub>(x) − x| = x²/n ≤ 1/n for every x in [0, 1].',{e:'1/n',v:'n',d:[1,5]},'Your bound for |f_n(x) − x|, the same for every x in [0, 1]?'],
  'Let ε > 0.',
  ['Choose N > 1/ε.',{e:'1/ε',v:'ε',d:[.05,2]},'N > (what)?'],
  'For n ≥ N and every x ∈ [0, 1], |f<sub>n</sub>(x) − x| ≤ 1/n < ε. One N works for all x, so the convergence is uniform.']},
 'A bound on |f_n − f| that does not depend on x gives uniform convergence.'],
['uniform convergence,continuity','Prove: if <i>f</i><sub><i>n</i></sub> → <i>f</i> uniformly on <i>A</i> and each <i>f</i><sub><i>n</i></sub> is continuous at <i>c</i>, then <i>f</i> is continuous at <i>c</i>.',{proof:[
  'Let ε > 0.',
  ['Choose N with |f<sub>N</sub>(x) − f(x)| < ε/3 for every x ∈ A.',{e:'ε/3',v:'ε'},'|f_N(x) − f(x)| is made smaller than what?'],
  'f<sub>N</sub> is continuous at c: choose δ with |f<sub>N</sub>(x) − f<sub>N</sub>(c)| < ε/3 when |x − c| < δ.',
  'Then |f(x) − f(c)| ≤ |f(x) − f<sub>N</sub>(x)| + |f<sub>N</sub>(x) − f<sub>N</sub>(c)| + |f<sub>N</sub>(c) − f(c)| < ε.']},
 'Abbott\'s Theorem 6.2.6, the ε/3 argument.'],
['uniform convergence','<i>f</i><sub><i>n</i></sub>(<i>x</i>) = <i>nx</i>/(1 + <i>n</i><sup>2</sup><i>x</i><sup>2</sup>) on [0, 1]. Find sup<sub><i>x</i></sub> |<i>f</i><sub><i>n</i></sub>(<i>x</i>)|.',{n:0.5,show:'1/2'},'At x = 1/n the value is 1/2. So although f_n → 0 pointwise, the sup never shrinks: the convergence is not uniform.'],
['pointwise convergence','<i>f</i><sub><i>n</i></sub>(<i>x</i>) = (<i>x</i><sup>2</sup> + <i>nx</i>)/<i>n</i>. Find lim<sub><i>n</i>→∞</sub> <i>f</i><sub><i>n</i></sub>(3).',{n:3},'f_n(3) = 9/n + 3 → 3.']],
g:[
['uniform convergence','A sup distance',()=>{const t=R(0,1),n=R(2,9);if(t){const b=R(1,6);return{q:`<i>f</i><sub><i>n</i></sub>(<i>x</i>) = <i>x</i>/<i>n</i> → 0 on [0, ${b}]. Find sup<sub><i>x</i>∈[0, ${b}]</sub> |<i>f</i><sub>${n}</sub>(<i>x</i>) − 0|.`,a:{n:b/n,show:fr(b,n)},ex:`x/${n} is largest at x = ${b}: ${fr(b,n)}. The sup is ${b}/n → 0, so the convergence is uniform on [0, ${b}].`}}
  const d=pk([2,3,4]);return{q:`<i>f</i><sub><i>n</i></sub>(<i>x</i>) = <i>x</i><sup><i>n</i></sup> → 0 on [0, 1/${d}]. Find sup<sub><i>x</i>∈[0, 1/${d}]</sub> |<i>f</i><sub>${n}</sub>(<i>x</i>) − 0|.`,a:{n:1/d**n,show:`1/${d**n}`},ex:`xⁿ is largest at x = 1/${d}: (1/${d})<sup>${n}</sup> = 1/${d**n}. The sup tends to 0, so the convergence is uniform on [0, 1/${d}].`}}]]},

{id:'6.3',t:'Uniform convergence and differentiation',
q:[
['uniform convergence,differentiable limit theorem','Prove that <i>h</i><sub><i>n</i></sub>(<i>x</i>) = √(<i>x</i><sup>2</sup> + 1/<i>n</i>) converges uniformly to |<i>x</i>| on ℝ.',{proof:[
  'Multiply and divide by the conjugate: h<sub>n</sub>(x) − |x| = (1/n)/(√(x² + 1/n) + |x|).',
  ['The denominator is at least √(1/n), so 0 ≤ h<sub>n</sub>(x) − |x| ≤ 1/√n for every x.',{e:'1/sqrt(n)',v:'n',d:[1,9]},'Your bound for h_n(x) − |x|, the same for all x?'],
  ['Given ε > 0, choose N > 1/ε².',{e:'1/ε^2',v:'ε',d:[.05,2]},'N > (what)?'],
  'For n ≥ N, |h<sub>n</sub>(x) − |x|| < ε for every x, so h<sub>n</sub> → |x| uniformly. Each h<sub>n</sub> is differentiable, but |x| is not differentiable at 0.']},
 'Uniform convergence of the functions does not carry differentiability over; Theorem 6.3.1 asks for uniform convergence of the derivatives.'],
['differentiable limit theorem','The differentiable limit theorem asks that <i>f</i><sub><i>n</i></sub> → <i>f</i> pointwise and that <i>f</i><sub><i>n</i></sub>′ → <i>g</i> in which way? One word.',{w:['uniformly','uniform']},'Theorem 6.3.1: if f_n′ → g uniformly (and f_n → f pointwise), then f is differentiable and f′ = g.'],
['uniform convergence,derivatives','<i>f</i><sub><i>n</i></sub>(<i>x</i>) = sin(<i>nx</i>)/<i>n</i> → 0 uniformly on ℝ. Find <i>f</i><sub><i>n</i></sub>′(0).',{n:1},'f_n′(x) = cos(nx), so f_n′(0) = 1 for every n, while the limit function has derivative 0.'],
['uniform convergence,derivatives','<i>f</i><sub><i>n</i></sub>(<i>x</i>) = <i>x</i><sup><i>n</i></sup>/<i>n</i> → 0 uniformly on [0, 1]. Find lim<sub><i>n</i>→∞</sub> <i>f</i><sub><i>n</i></sub>′(1).',{n:1},'f_n′(x) = xⁿ⁻¹, which is 1 at x = 1. The derivatives converge, but not uniformly, and not to the derivative 0 of the limit.'],
['differentiability','Are the functions <i>h</i><sub><i>n</i></sub>(<i>x</i>) = √(<i>x</i><sup>2</sup> + 1/<i>n</i>) differentiable at 0? Answer yes or no.',YN(1),'x² + 1/n > 0, so h_n is a composition of differentiable functions. Their uniform limit |x| is not differentiable at 0.']]},

{id:'6.4',t:'Series of functions',
q:[
['weierstrass m-test,series of functions','Prove that Σ<sub><i>k</i>=1</sub><sup>∞</sup> cos(<i>kx</i>)/<i>k</i><sup>2</sup> converges uniformly on ℝ to a continuous function.',{proof:[
  ['For every x, |cos(kx)/k²| ≤ M<sub>k</sub> = 1/k².',{e:'1/k^2',v:'k',d:[1,5]},'Which M_k did your proof use?'],
  'Σ 1/k² converges.',
  'By the Weierstrass M-test the series converges uniformly on ℝ.',
  'Each partial sum is continuous, and a uniform limit of continuous functions is continuous.']},
 'The M-test needs a bound on each term that does not depend on x and sums to a finite number.'],
['weierstrass m-test,geometric series','Prove that Σ<sub><i>k</i>=0</sub><sup>∞</sup> <i>x</i><sup><i>k</i></sup> converges uniformly on [−1/2, 1/2].',{proof:[
  ['For |x| ≤ 1/2, |x<sup>k</sup>| ≤ M<sub>k</sub> = (1/2)<sup>k</sup>.',{e:'(1/2)^k',v:'k',d:[1,5]},'Which M_k did your proof use?'],
  ['Σ (1/2)<sup>k</sup> converges, to 2.',{n:2},'What is Σ (1/2)^k from k = 0?'],
  'By the Weierstrass M-test the series converges uniformly on [−1/2, 1/2].',
  'Its sum is 1/(1 − x) there, a continuous function, as a uniform limit of continuous partial sums must be.']},
 'Away from the endpoints ±1, a geometric series is dominated by a convergent one.'],
['uniform convergence,series of functions','Does Σ <i>x</i><sup><i>k</i></sup> converge uniformly on (−1, 1)? Answer yes or no.',YN(0),'Its sum 1/(1 − x) is unbounded on (−1, 1), while each partial sum is bounded; uniform convergence would make the sum bounded near 1.'],
['series of functions,term-by-term differentiation','Differentiating Σ<sub><i>k</i>≥0</sub> <i>x</i><sup><i>k</i></sup> = 1/(1 − <i>x</i>) term by term on (−1, 1) gives Σ <i>kx</i><sup><i>k</i>−1</sup>. Find its value at <i>x</i> = 1/2.',{n:4},'The derivative of 1/(1 − x) is 1/(1 − x)², which is 4 at x = 1/2. Theorem 6.4.3 justifies the term-by-term step.']],
g:[
['weierstrass m-test','Does the M-test apply',()=>{const p=pk([['1/2','<i>k</i><sup>1/2</sup>',0],['1','<i>k</i>',0],['3/2','<i>k</i><sup>3/2</sup>',1],['2','<i>k</i><sup>2</sup>',1],['3','<i>k</i><sup>3</sup>',1]]),f=pk(['sin','cos']);
  return{q:`For Σ<sub><i>k</i>=1</sub><sup>∞</sup> ${f}(<i>kx</i>)/${p[1]} on ℝ, take <i>M</i><sub><i>k</i></sub> = 1/${p[1]}. Does Σ <i>M</i><sub><i>k</i></sub> converge, so that the Weierstrass M-test applies? Answer yes or no.`,a:YN(p[2]),ex:p[2]?`Σ 1/k<sup>${p[0]}</sup> converges since ${p[0]} > 1, so the series converges uniformly on ℝ.`:`Σ 1/k<sup>${p[0]}</sup> diverges since ${p[0]} ≤ 1, so the M-test gives no conclusion.`}}],
['series of functions,geometric series','The sum of a geometric series of functions',()=>{const a=R(2,5),x=R(1,a-1)*pk([1,-1]);return{q:`Find Σ<sub><i>k</i>=0</sub><sup>∞</sup> <i>x</i><sup><i>k</i></sup>/${a}<sup><i>k</i></sup> at <i>x</i> = ${S(x)}.`,a:{n:a/(a-x),show:fr(a,a-x)},ex:`The ratio is x/${a} = ${fr(x,a)}, so the sum is 1/(1 − ${fr(x,a)}) = ${fr(a,a-x)}.`}}]]},

{id:'6.5',t:'Power series',
q:[
['power series,absolute convergence','Prove: if Σ <i>a</i><sub><i>n</i></sub><i>x</i><sub>0</sub><sup><i>n</i></sup> converges and |<i>x</i>| < |<i>x</i><sub>0</sub>|, then Σ <i>a</i><sub><i>n</i></sub><i>x</i><sup><i>n</i></sup> converges absolutely.',{proof:[
  'The terms a<sub>n</sub>x<sub>0</sub><sup>n</sup> tend to 0, so they are bounded: |a<sub>n</sub>x<sub>0</sub><sup>n</sup>| ≤ M.',
  ['Then |a<sub>n</sub>x<sup>n</sup>| = |a<sub>n</sub>x<sub>0</sub><sup>n</sup>| · |x/x<sub>0</sub>|<sup>n</sup> ≤ M r<sup>n</sup>, with r = |x/x<sub>0</sub>| < 1.',{e:'abs(x/y)',v:'x,y',d:[.5,3]},'Write r in terms of x and x₀ (type y for x₀).'],
  'Σ M r<sup>n</sup> is a convergent geometric series.',
  'By the comparison test Σ |a<sub>n</sub>x<sup>n</sup>| converges.']},
 'Abbott\'s Theorem 6.5.1: convergence at one point gives absolute convergence at every point closer to 0.'],
['power series,alternating series','Σ <i>x</i><sup><i>n</i></sup>/<i>n</i> diverges at <i>x</i> = 1. Does it converge or diverge at <i>x</i> = −1?',{w:['converges','converge','it converges']},'At −1 it is the alternating harmonic series, which converges conditionally.'],
['power series,radius of convergence','Find the radius of convergence of Σ <i>x</i><sup><i>n</i></sup>/<i>n</i>!. Type inf if it converges everywhere.',{n:Infinity,show:'∞'},'The ratio test gives |x|/(n + 1) → 0 < 1 for every x.'],
['power series,radius of convergence','Find the radius of convergence of Σ <i>n</i>! <i>x</i><sup><i>n</i></sup>.',{n:0},'The ratio (n + 1)|x| → ∞ for every x ≠ 0, so it converges only at 0.']],
g:[
['radius of convergence,power series','Radius of convergence',()=>{const b=R(2,6),t=R(0,3);
  const L=[[`<i>x</i><sup><i>n</i></sup>/${b}<sup><i>n</i></sup>`,b,`${b}`],[`<i>n</i><sup>2</sup><i>x</i><sup><i>n</i></sup>/${b}<sup><i>n</i></sup>`,b,`${b}`],[`${b}<sup><i>n</i></sup><i>x</i><sup><i>n</i></sup>/<i>n</i>`,1/b,`1/${b}`],[`<i>x</i><sup><i>n</i></sup>/(<i>n</i> · ${b}<sup><i>n</i></sup>)`,b,`${b}`]][t];
  return{q:`Find the radius of convergence of Σ<sub><i>n</i>≥1</sub> ${L[0]}.`,a:{n:L[1],show:L[2]},ex:`The ratio test: |a<sub>n+1</sub>x<sup>n+1</sup>|/|a<sub>n</sub>xⁿ| → ${t===2?b:'1/'+b} · |x|, which is below 1 exactly when |x| < ${L[2]}.`}}],
['power series,radius of convergence','Interval of convergence',()=>{const c=R(-4,4),b=R(2,4);return{q:`Find the interval of convergence of Σ<sub><i>n</i>≥1</sub> (<i>x</i> ${c<0?'+':'−'} ${Math.abs(c)})<sup><i>n</i></sup>/(<i>n</i> · ${b}<sup><i>n</i></sup>), endpoints included where it converges.`.replace(' − 0)',')'),a:{iv:`[${c-b},${c+b})`},ex:`The radius is ${b} about ${S(c)}. At x = ${S(c+b)} it is Σ 1/n, which diverges; at x = ${S(c-b)} it is Σ (−1)ⁿ/n, which converges.`}}]]});
// The final exam. None of these are in the section quizzes: the same ideas, in other statements and shapes.
const FIN={q:[
['irrationality,proof by contradiction','Prove that √2 + √3 is irrational. You may use that √6 is irrational.',{proof:[
  'Suppose for contradiction that r = √2 + √3 is rational.',
  ['Then r² = 5 + 2√6.',{n:5+2*Math.sqrt(6),show:'5 + 2√6'},'What is (√2 + √3)²?'],
  ['So √6 = (r² − 5)/2.',{e:'(r^2-5)/2',v:'r'},'Solve for √6 in terms of r.'],
  'That is a rational number, since r is, contradicting the irrationality of √6.']},
 'Squaring turns a sum of square roots into a single one.'],
['supremum,epsilon arguments','Prove that if <i>A</i> and <i>B</i> are nonempty and bounded above, then sup(<i>A</i> + <i>B</i>) = sup <i>A</i> + sup <i>B</i>, where <i>A</i> + <i>B</i> = {<i>a</i> + <i>b</i> : <i>a</i> ∈ <i>A</i>, <i>b</i> ∈ <i>B</i>}.',{proof:[
  'Let s = sup A and t = sup B. For a ∈ A and b ∈ B, a + b ≤ s + t, so s + t is an upper bound for A + B.',
  'Let ε > 0. By Lemma 1.3.8 there are a ∈ A and b ∈ B with a > s − ε/2 and b > t − ε/2.',
  ['Then a + b > s + t − ε.',{e:'ε',v:'ε'},'a + b exceeds s + t minus what?'],
  'By Lemma 1.3.8 again, s + t = sup(A + B).']},
 'Split ε between the two sets.'],
['supremum,infimum','Find sup{<i>x</i> ∈ ℝ : <i>x</i><sup>2</sup> + <i>x</i> < 6}.',{n:2},'x² + x − 6 = (x + 3)(x − 2) < 0 for −3 < x < 2.'],
['infimum,archimedean property','Find inf{<i>m</i>/<i>n</i> + <i>n</i>/<i>m</i> : <i>m</i>, <i>n</i> ∈ ℕ}.',{n:2},'t + 1/t ≥ 2 for t > 0, with equality at t = 1 (m = n). So the infimum is 2, attained.'],
['density of rationals,irrationality','Prove that between any two real numbers <i>a</i> < <i>b</i> there is an irrational number.',{proof:[
  ['a − √2 < b − √2, so by the density of ℚ there is a rational r with a − √2 < r < b − √2.',{n:Math.SQRT2,show:'√2'},'Which irrational number did your proof shift by?'],
  'Then a < r + √2 < b.',
  'r + √2 is irrational: if it were rational, √2 = (r + √2) − r would be too.',
  'So r + √2 is an irrational number between a and b.']},
 'Shift, use density of ℚ, shift back.'],
['countable sets','Is the set of all finite subsets of ℕ countable? Answer yes or no.',YN(1),'There are finitely many subsets of {1, …, n} for each n, and the finite subsets are their countable union.'],
['cantor\'s theorem,power sets','A set <i>A</i> has 3 elements. How many functions are there from <i>A</i> to 𝒫(<i>A</i>)? (Cantor\'s theorem says none is onto.)',{n:512},'𝒫(A) has 8 elements, so there are 8³ = 512 functions, and each misses at least one subset.'],
['epsilon-n,sequence limits','Prove from the definition that lim (2<i>n</i> + 1)/(<i>n</i> + 2) = 2.',{proof:[
  'Let ε > 0.',
  ['|(2n + 1)/(n + 2) − 2| = 3/(n + 2) < 3/n.',{e:'3/(n+2)',v:'n',d:[1,9]},'Simplify |(2n + 1)/(n + 2) − 2|.'],
  ['Choose N > 3/ε.',{e:'3/ε',v:'ε',d:[.05,2]},'N > (what)?'],
  'Then n ≥ N gives |(2n + 1)/(n + 2) − 2| < 3/n ≤ 3/N < ε.']},
 'Compute the distance to the limit exactly, then bound it simply.'],
['algebraic limit theorem','Find lim (√(<i>n</i><sup>2</sup> + <i>n</i>) − <i>n</i>).',{n:0.5,show:'1/2'},'Multiply by the conjugate: n/(√(n² + n) + n) = 1/(√(1 + 1/n) + 1) → 1/2.'],
['monotone convergence theorem,supremum','Prove the monotone convergence theorem for increasing sequences: if (<i>a</i><sub><i>n</i></sub>) is increasing and bounded, it converges to <i>s</i> = sup{<i>a</i><sub><i>n</i></sub>}.',{proof:[
  'The set {a<sub>n</sub>} is bounded, so s = sup exists by completeness. Let ε > 0.',
  ['s − ε is not an upper bound, so a<sub>N</sub> > s − ε for some N.',{e:'s-ε',v:'s,ε'},'Which number below s did your proof use?'],
  'For n ≥ N, a<sub>N</sub> ≤ a<sub>n</sub> ≤ s, since the sequence increases and s is an upper bound.',
  'So s − ε < a<sub>n</sub> ≤ s and |a<sub>n</sub> − s| < ε for all n ≥ N.']},
 'Completeness provides the limit; monotonicity keeps the tail close to it.'],
['recursive sequences,monotone convergence theorem','<i>x</i><sub>1</sub> = 1 and <i>x</i><sub><i>n</i>+1</sub> = 3 − 1/<i>x</i><sub><i>n</i></sub>. The sequence increases and is bounded by 3, so it converges. Find its limit exactly or to 4 significant figures.',{n:(3+Math.sqrt(5))/2,show:'(3 + √5)/2'},'L = 3 − 1/L gives L² − 3L + 1 = 0, so L = (3 ± √5)/2. The terms 1, 2, 2.5, 2.6, … pass the smaller root, so L = (3 + √5)/2.'],
['series,geometric series','Find Σ<sub><i>n</i>=1</sub><sup>∞</sup> (2<sup><i>n</i></sup> + 3<sup><i>n</i></sup>)/6<sup><i>n</i></sup>.',{n:1.5,show:'3/2'},'Split: Σ (1/3)ⁿ + Σ (1/2)ⁿ = 1/2 + 1 = 3/2.'],
['alternating series,absolute convergence','Does Σ (−1)<sup><i>n</i></sup><i>n</i>/(<i>n</i><sup>2</sup> + 1) converge absolutely, converge conditionally, or diverge? Type absolutely, conditionally or diverges.',{w:['conditionally']},'|terms| behave like 1/n, so not absolutely; they decrease to 0, so the alternating series test gives convergence.'],
['subsequential limits,subsequences','<i>r</i><sub><i>n</i></sub> is the remainder of <i>n</i> on division by 3. List the limits of all convergent subsequences of <i>r</i><sub><i>n</i></sub> + 1/<i>n</i>, separated by commas.',{l:[0,1,2],set:1},'Along n ≡ 0, 1, 2 (mod 3) the terms tend to 0, 1 and 2.'],
['cauchy sequences,alternating series','Is the sequence of partial sums of Σ (−1)<sup><i>k</i></sup>/<i>k</i> a Cauchy sequence? Answer yes or no.',YN(1),'The alternating harmonic series converges, and convergent sequences are Cauchy.'],
['cantor set,ternary expansions','Does the Cantor set contain the point 1/10? Answer yes or no.',YN(1),'In base 3, 1/10 = 0.00220022…, which uses no 1s.'],
['closed sets,open sets','Prove that [<i>a</i>, <i>b</i>] is closed by showing that its complement is open.',{proof:[
  'The complement is (−∞, a) ∪ (b, ∞).',
  ['For x > b, take ε = x − b; then V<sub>ε</sub>(x) ⊆ (b, ∞).',{e:'x-b',v:'x,b'},'Which ε works for x > b?'],
  ['For x < a, take ε = a − x; then V<sub>ε</sub>(x) ⊆ (−∞, a).',{e:'a-x',v:'a,x'},'Which ε works for x < a?'],
  'So the complement is open, and [a, b] is closed (Theorem 3.2.13).']},
 'A set is closed exactly when its complement is open.'],
['compactness,heine-borel','Is {<i>x</i> ∈ ℚ : <i>x</i><sup>2</sup> ≤ 4} compact? Answer yes or no.',YN(0),'It is bounded but not closed: rationals in it converge to irrational points of [−2, 2] such as √2.'],
['connected sets','Is {<i>x</i> ∈ ℝ : <i>x</i><sup>2</sup> > 1} connected? Answer yes or no.',YN(0),'It is (−∞, −1) ∪ (1, ∞), not an interval.'],
['epsilon-delta,functional limits','Prove from the definition that lim<sub><i>x</i>→3</sub> 1/<i>x</i> = 1/3.',{proof:[
  'Let ε > 0. For x ≠ 0, |1/x − 1/3| = |x − 3|/(3|x|).',
  ['If |x − 3| < 1, then x > 2, so |1/x − 1/3| < |x − 3|/6.',{n:6},'While |x − 3| < 1, you bounded 3|x| below by which number?'],
  ['Choose δ = min(1, 6ε).',{e:'min(1,6ε)',v:'ε',d:[.01,1]},'What δ did your proof choose?'],
  'Then 0 < |x − 3| < δ gives |1/x − 1/3| < 6ε/6 = ε.']},
 'Keep x away from 0 first, then shrink δ.'],
['continuity,triangle inequality','Prove that <i>f</i>(<i>x</i>) = |<i>x</i>| is continuous at every <i>c</i> ∈ ℝ.',{proof:[
  'Let ε > 0.',
  'The reverse triangle inequality gives ||x| − |c|| ≤ |x − c|.',
  ['Choose δ = ε.',{e:'ε',v:'ε'},'What δ did your proof choose?'],
  'Then |x − c| < δ gives ||x| − |c|| < ε.']},
 'A Lipschitz bound with constant 1.'],
['uniform continuity','√<i>x</i> is uniformly continuous on [0, ∞), since |√<i>x</i> − √<i>y</i>| ≤ √|<i>x</i> − <i>y</i>|. For ε = 0.1, what is the largest δ this inequality gives?',{n:0.01},'√|x − y| < 0.1 exactly when |x − y| < 0.01, so δ = ε².'],
['extreme value theorem,derivatives','<i>f</i>(<i>x</i>) = <i>xe</i><sup>−<i>x</i></sup> is continuous on [0, 3]. Find its maximum value there.',{n:1/Math.E,show:'1/e'},'f′(x) = (1 − x)e^(−x) is 0 at x = 1, and f(1) = 1/e beats f(0) = 0 and f(3) = 3e^(−3).'],
['intermediate value theorem','Prove that cos <i>x</i> = <i>x</i> has a solution in [0, π/2].',{proof:[
  'Let g(x) = cos x − x, continuous on [0, π/2].',
  ['g(0) = 1 > 0.',{n:1},'What is g(0)?'],
  ['g(π/2) = −π/2 < 0.',{n:-Math.PI/2,show:'−π/2'},'What is g(π/2)?'],
  'By the IVT there is c ∈ (0, π/2) with g(c) = 0, that is cos c = c.']},
 'Move everything to one side and look for a sign change.'],
['differentiability,dirichlet\'s function','<i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> for rational <i>x</i> and <i>f</i>(<i>x</i>) = 0 for irrational <i>x</i>. Find <i>f</i>′(0).',{n:0},'|(f(x) − f(0))/x| ≤ |x| → 0. At every other point f is not even continuous.'],
['mean value theorem,inequalities','Prove that <i>e</i><sup><i>x</i></sup> ≥ 1 + <i>x</i> for every real <i>x</i>.',{proof:[
  'At x = 0 both sides are 1. Otherwise apply the MVT to e<sup>t</sup> on the interval between 0 and x.',
  ['e<sup>x</sup> − 1 = e<sup>c</sup> · x for some c between 0 and x.',{e:'x',v:'x'},'e^x − e^0 = e^c times what?'],
  'If x > 0, then c > 0 and e<sup>c</sup> > 1, so e<sup>x</sup> − 1 > x.',
  'If x < 0, then c < 0 and 0 < e<sup>c</sup> < 1; multiplying by x < 0 reverses the order, so e<sup>c</sup>x > x and again e<sup>x</sup> − 1 > x.']},
 'The MVT compares e^x − 1 with x through the size of e^c.'],
['l\'hospital\'s rule','Find lim<sub><i>x</i>→0</sub> (<i>x</i> − sin <i>x</i>)/<i>x</i><sup>3</sup>.',{n:1/6,show:'1/6'},'Three applications of L\'Hospital: (1 − cos x)/(3x²), sin x/(6x), cos x/6 → 1/6.'],
['uniform convergence','<i>f</i><sub><i>n</i></sub>(<i>x</i>) = <i>x</i>/(1 + <i>nx</i>) on [0, ∞). Find sup<sub><i>x</i>≥0</sub> <i>f</i><sub>10</sub>(<i>x</i>).',{n:0.1,show:'1/10'},'x/(1 + nx) increases toward 1/n as x → ∞ without reaching it. The sup 1/n → 0, so f_n → 0 uniformly.'],
['radius of convergence,power series','Find the radius of convergence of Σ <i>n</i><sup><i>n</i></sup><i>x</i><sup><i>n</i></sup>/<i>n</i>!. Give it exactly or to 4 significant figures.',{n:1/Math.E,show:'1/e'},'The ratio of terms is ((n + 1)/n)ⁿ|x| → e|x|, which is below 1 when |x| < 1/e.'],
['weierstrass m-test,power series','Prove that Σ<sub><i>k</i>=1</sub><sup>∞</sup> <i>x</i><sup><i>k</i></sup>/<i>k</i><sup>2</sup> converges uniformly on [−1, 1].',{proof:[
  ['For |x| ≤ 1, |x<sup>k</sup>/k²| ≤ 1/k².',{e:'1/k^2',v:'k',d:[1,5]},'Which bound M_k did your proof use?'],
  'Σ 1/k² converges.',
  'By the Weierstrass M-test the series converges uniformly on [−1, 1], endpoints included.',
  'So its sum is continuous on [−1, 1].']},
 'Unlike Σ xᵏ, here the coefficients shrink fast enough to dominate at the endpoints.'],
['thomae\'s function','Find <i>t</i>(0.375), where <i>t</i> is Thomae\'s function.',{n:0.125,show:'1/8'},'0.375 = 3/8 in lowest terms.'],
['pointwise convergence,uniform convergence','<i>g</i><sub><i>n</i></sub>(<i>x</i>) = <i>x</i><sup><i>n</i></sup>(1 − <i>x</i>) on [0, 1] converges to 0. Its maximum is at <i>x</i> = <i>n</i>/(<i>n</i> + 1). Find that maximum for <i>n</i> = 2.',{n:4/27,show:'4/27'},'(2/3)² · (1/3) = 4/27. In general the max is (n/(n + 1))ⁿ/(n + 1) → 0, so here the convergence is uniform.']]};

course('rea',{fresh:1,chs:{1:'The real numbers',2:'Sequences and series',3:'Basic topology of ℝ',4:'Functional limits and continuity',5:'The derivative',6:'Sequences and series of functions'},secs:SECS,fin:FIN});}
