// Probability and statistics, by the sections of Blitzstein & Hwang, Introduction to Probability (2nd ed.),
// chapters 1 to 7 and 10, with a short statistics block from OpenStax Introductory Statistics 2e (sections 8.1–8.3,
// 9.2 and 9.4, ids S8.1 ...). Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Probabilities are exact fractions where they can be: type 5/36 or a decimal to about 3 significant figures.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(p,q)=>MATH.frac(p,q);
// an exact fraction p/q as a key; decimals within about 0.1% pass
const F=(p,q)=>{const v=p/q;return{n:v,tol:Math.abs(v)*1.2e-3+1e-12,show:fr(p,q)}};
// a decimal answer, shown to 4 decimals, passing within tol (default about 0.1%)
const D=(v,tol)=>({n:v,tol:tol??Math.abs(v)*1.2e-3+1e-12,show:String(+v.toFixed(4)).replace('-','−')});
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const fact=n=>n<=1?1:n*fact(n-1);
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const dec=(x,k=2)=>M(+x.toFixed(k));
// the standard normal CDF (error below 1e-7)
const erf=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x))};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
// ---- Chapter 1: Probability and counting ----
SECS.push(
{id:'1.3',t:'Naive definition of probability',
q:[
['naive probability,card hands','One card is drawn from a well-shuffled standard deck of 52. What is the probability that it is a heart or a face card (J, Q, K)? Give a fraction.',F(11,26),'13 hearts plus 12 face cards, minus the 3 face cards that are hearts: 22 favourable cards, and 22/52 = 11/26.'],
['naive probability','Three fair coins are tossed. What is the probability of at least one head? Give a fraction.',F(7,8),'Of the 2³ = 8 equally likely outcomes, only TTT has no head, so the answer is 1 − 1/8 = 7/8.'],
['naive probability','A letter is picked at random from the 10 letters of the word STATISTICS. What is the probability that it is a T? Give a fraction.',F(3,10),'S T A T I S T I C S has three Ts among ten letters, each letter equally likely.'],
['naive probability,card hands','Two cards are drawn without replacement from a standard deck. What is the probability that they have the same suit? Give a fraction.',F(4,17),'Whatever the first card is, 12 of the remaining 51 cards share its suit: 12/51 = 4/17.']],
g:[
['naive probability','Sum of two dice',()=>{const s=R(2,12),c=6-Math.abs(s-7);
  return{q:`Two fair six-sided dice are rolled. What is the probability that the sum is ${s}? Give a fraction.`,a:F(c,36),
  ex:`There are 36 equally likely ordered outcomes, and ${c} of them sum to ${s}, so the probability is ${c}/36${gcd(c,36)>1?' = '+fr(c,36):''}.`}}],
['naive probability,multiplication rule','All dice show different faces',()=>{const k=R(2,5);let p=1;for(let i=0;i<k;i++)p*=6-i;const t=6**k;
  return{q:`${k} fair six-sided dice are rolled. What is the probability that no two of them show the same face? Give a fraction.`,a:F(p,t),
  ex:`Ordered outcomes: 6<sup>${k}</sup> = ${t}. All different: ${Array.from({length:k},(_,i)=>6-i).join(' · ')} = ${p}. So ${p}/${t} = ${fr(p,t)}.`}}]]},

{id:'1.4',t:'How to count',
q:[
['binomial coefficients,card hands','A 5-card hand is dealt from a standard deck. What is the probability of a full house (three cards of one rank and two of another)? Give a fraction.',F(3744,2598960),'Choose the rank of the triple (13), its 3 suits (C(4,3) = 4), the rank of the pair (12) and its 2 suits (C(4,2) = 6): 13·4·12·6 = 3744 hands out of C(52,5) = 2,598,960, which is 6/4165.']],
g:[
['multiplication rule','Multiplication rule',()=>{const a=R(3,8),b=R(2,6),c=R(2,5);
  return{q:`An outfit is a shirt, a pair of trousers and a pair of shoes. You own ${a} shirts, ${b} pairs of trousers and ${c} pairs of shoes. How many different outfits are there?`,a:a*b*c,
  ex:`Each choice can be combined with every other: ${a} · ${b} · ${c} = ${a*b*c}.`}}],
['permutations,multiplication rule','Arranging people in a row',()=>{const n=R(5,10),k=R(2,4);let p=1;for(let i=0;i<k;i++)p*=n-i;const posts=['a president','a vice-president','a treasurer','a secretary'].slice(0,k);
  return{q:`From ${n} people, ${posts.slice(0,-1).join(', ')} and ${posts[k-1]} are chosen, all different people. In how many ways can this be done?`,a:p,
  ex:`${n} choices for the first post, ${n-1} for the second${k>2?', and so on':''}: ${Array.from({length:k},(_,i)=>n-i).join(' · ')} = ${p}.`}}],
['binomial coefficients','Choosing a committee',()=>{const n=R(6,14),k=R(2,5);
  return{q:`How many ways are there to choose a committee of ${k} people from ${n}, when the order of choosing does not matter?`,a:C(n,k),
  ex:`C(${n}, ${k}) = ${n}!/(${k}! · ${n-k}!) = ${C(n,k)}.`}}],
['binomial coefficients,naive probability','Exactly k heads in n tosses',()=>{const n=R(4,9),k=R(1,n-1),t=2**n;
  return{q:`A fair coin is tossed ${n} times. What is the probability of exactly ${k} heads? Give a fraction.`,a:F(C(n,k),t),
  ex:`Each of the 2<sup>${n}</sup> = ${t} sequences is equally likely, and C(${n}, ${k}) = ${C(n,k)} of them have ${k} heads: ${C(n,k)}/${t}${gcd(C(n,k),t)>1?' = '+fr(C(n,k),t):''}.`}}],
['multinomial counting,permutations','Arrangements of a word with repeated letters',()=>{const w=pick(['LEVEL','BANANA','PEPPER','COFFEE','LETTER','STATISTICS','MISSISSIPPI','BOOKKEEPER','ALABAMA']);
  const cn={};for(const ch of w)cn[ch]=(cn[ch]||0)+1;const rep=Object.entries(cn).filter(e=>e[1]>1);let v=fact(w.length);for(const e of rep)v/=fact(e[1]);
  return{q:`How many distinct arrangements are there of the letters of the word ${w}?`,a:v,
  ex:`${w.length}! orderings, divided by the orderings of each repeated letter (${rep.map(e=>e[0]+': '+e[1]+'!').join(', ')}): ${w.length}!/(${rep.map(e=>e[1]+'!').join(' · ')}) = ${v}.`}}],
['stars and bars,binomial coefficients','Indistinguishable balls in boxes',()=>{const n=R(3,6),k=R(3,8);
  return{q:`In how many ways can ${k} identical balls be put into ${n} distinguishable boxes (boxes may be empty)?`,a:C(n+k-1,k),
  ex:`Stars and bars: arrange ${k} stars and ${n-1} bars in a row, C(${n+k-1}, ${k}) = ${C(n+k-1,k)}.`}}]]},

{id:'1.5',t:'Story proofs',
q:[
['story proofs,binomial coefficients,proof','Prove by a story (counting one thing two ways) that C(<i>n</i>, <i>k</i>) = C(<i>n</i>, <i>n</i> − <i>k</i>) for 0 ≤ <i>k</i> ≤ <i>n</i>.',{proof:[
  'C(n, k) counts the ways to choose a committee of k people from n.',
  ['Choosing who is on the committee is the same as choosing who is left out, and the people left out number n − k.',{e:'n-k',v:'n,k',show:'<i>n</i> − <i>k</i>'},'How many people does a committee of k leave out of n? Give an expression in n and k.'],
  'Each committee matches exactly one set of people left out, and each such set matches one committee.',
  'So the number of committees is also C(n, n − k), the number of ways to choose those left out.',
  'Both sides count the same set, so C(n, k) = C(n, n − k).']},
 'A story proof counts one set in two ways. No algebra with factorials is needed.'],
['story proofs,binomial coefficients,proof','Prove Vandermonde’s identity by a story: C(<i>m</i> + <i>n</i>, <i>k</i>) = Σ<sub><i>j</i>=0</sub><sup><i>k</i></sup> C(<i>m</i>, <i>j</i>) C(<i>n</i>, <i>k</i> − <i>j</i>).',{proof:[
  'Take a group of m men and n women. The left side counts the committees of k people from these m + n people.',
  'Sort the committees by j, the number of men on them, which can be 0, 1, ..., k.',
  ['A committee with j men has k − j women.',{e:'k-j',v:'k,j',show:'<i>k</i> − <i>j</i>'},'A committee of k with j men has how many women? Give an expression in k and j.'],
  'There are C(m, j) C(n, k − j) committees with exactly j men (choose the men, then the women).',
  'The cases for different j do not overlap and cover every committee, so adding them over j gives the right side.']},
 'Split the count into disjoint cases by a feature of the chosen set, here how many come from the first group.'],
['story proofs,binomial coefficients,proof','Prove by a story that <i>k</i> · C(<i>n</i>, <i>k</i>) = <i>n</i> · C(<i>n</i> − 1, <i>k</i> − 1) for 1 ≤ <i>k</i> ≤ <i>n</i>.',{proof:[
  'Count the ways to choose, from n people, a team of k people with one of them named captain.',
  'First way: choose the team (C(n, k) ways), then its captain from its k members. This gives k · C(n, k).',
  ['Second way: choose the captain first (n ways), then the other team members from the people left.',{e:'n-1',v:'n',show:'<i>n</i> − 1'},'After the captain is chosen, how many people remain to choose from? Give an expression in n.'],
  ['The captain is already on the team, so k − 1 more members are chosen: C(n − 1, k − 1) ways, n · C(n − 1, k − 1) in all.',{e:'k-1',v:'k',show:'<i>k</i> − 1'},'How many more members are chosen after the captain? Give an expression in k.'],
  'Both count the same teams with captains, so k · C(n, k) = n · C(n − 1, k − 1).']},
 'This is the team captain identity. It also gives the mean of the Binomial quickly.']],
g:[
['story proofs,binomial coefficients','Sum of squared binomial coefficients',()=>{const n=R(3,8);
  return{q:`Find C(${n}, 0)<sup>2</sup> + C(${n}, 1)<sup>2</sup> + … + C(${n}, ${n})<sup>2</sup>. (A story: choose ${n} people from ${n} men and ${n} women.)`,a:C(2*n,n),
  ex:`C(${n}, j)<sup>2</sup> = C(${n}, j) C(${n}, ${n} − j) counts the choices with j men. Adding over j gives C(${2*n}, ${n}) = ${C(2*n,n)} by Vandermonde.`}}],
['story proofs,multiplication rule','Teams with a captain',()=>{const n=R(6,12),k=R(2,5);
  return{q:`From ${n} people, a team of ${k} is chosen and one team member is named captain. How many such teams with captains are there?`,a:k*C(n,k),
  ex:`Choose the team, C(${n}, ${k}) = ${C(n,k)}, then the captain, ${k} ways: ${k*C(n,k)}. Or the captain first: ${n} · C(${n-1}, ${k-1}) = ${n*C(n-1,k-1)}.`}}],
['story proofs,binomial coefficients','Subsets of a set',()=>{const n=R(4,10);
  return{q:`Find C(${n}, 0) + C(${n}, 1) + C(${n}, 2) + … + C(${n}, ${n}).`,a:2**n,
  ex:`Both sides count the subsets of a set of ${n} elements: by size on the left, and by deciding in or out for each element on the right, 2<sup>${n}</sup> = ${2**n}.`}}]]},

{id:'1.6',t:'Non-naive definition of probability',
q:[
['probability axioms,complements,proof','Prove from the axioms of probability that P(<i>A</i><sup>c</sup>) = 1 − P(<i>A</i>) for every event <i>A</i>.',{proof:[
  'A and A<sup>c</sup> are disjoint, and A ∪ A<sup>c</sup> = S, the whole sample space.',
  'By the second axiom (additivity for disjoint events), P(A ∪ A<sup>c</sup>) = P(A) + P(A<sup>c</sup>).',
  ['By the first axiom, P(S) = 1.',{n:1},'What is P(S) by the first axiom?'],
  'So P(A) + P(A<sup>c</sup>) = 1, and P(A<sup>c</sup>) = 1 − P(A).']},
 'The axioms are P(∅) = 0, P(S) = 1, and additivity over disjoint events. Every other rule is derived from them.'],
['probability axioms,proof','Prove from the axioms that if <i>A</i> ⊆ <i>B</i> then P(<i>A</i>) ≤ P(<i>B</i>).',{proof:[
  'Write B = A ∪ (B ∩ A<sup>c</sup>).',
  'A and B ∩ A<sup>c</sup> are disjoint, so by additivity P(B) = P(A) + P(B ∩ A<sup>c</sup>).',
  ['Probabilities are never negative, so P(B ∩ A<sup>c</sup>) ≥ 0.',{n:0},'What is the smallest value a probability such as P(B ∩ A<sup>c</sup>) can take?'],
  'Therefore P(B) ≥ P(A).']},
 'Break the bigger event into the smaller one and a disjoint remainder.']],
g:[
['inclusion-exclusion','Union of two events',()=>{const a=R(2,7)*10,b=R(2,6)*10,c=R(1,Math.min(a,b)/10)*10-R(0,1)*5;const u=a+b-c;
  return{q:`P(<i>A</i>) = ${a/100}, P(<i>B</i>) = ${b/100} and P(<i>A</i> ∩ <i>B</i>) = ${c/100}. Find P(<i>A</i> ∪ <i>B</i>).`,a:D(u/100),
  ex:`P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${a/100} + ${b/100} − ${c/100} = ${u/100}.`}}],
['inclusion-exclusion,complements','Probability of neither event',()=>{const a=R(1,5)*10,b=R(1,4)*10,c=R(0,Math.min(a,b)/10)*10;const u=a+b-c;
  return{q:`P(<i>A</i>) = ${a/100}, P(<i>B</i>) = ${b/100} and P(<i>A</i> ∩ <i>B</i>) = ${c/100}. What is the probability that neither <i>A</i> nor <i>B</i> happens?`,a:D(1-u/100),
  ex:`P(A ∪ B) = ${a/100} + ${b/100} − ${c/100} = ${u/100}, and neither is its complement: 1 − ${u/100} = ${+(1-u/100).toFixed(2)}.`}}],
['inclusion-exclusion','Divisible by one of three numbers',()=>{const ps=pick([[2,3,5],[2,3,7],[2,5,7],[3,5,7]]),N=pick([60,100,120,150,200,210]),[a,b,c]=ps,f=d=>Math.floor(N/d);
  const k=f(a)+f(b)+f(c)-f(a*b)-f(a*c)-f(b*c)+f(a*b*c);
  return{q:`An integer is picked uniformly from 1, 2, …, ${N}. What is the probability that it is divisible by ${a}, ${b} or ${c}? Give a fraction.`,a:F(k,N),
  ex:`Inclusion–exclusion on the counts: ${f(a)} + ${f(b)} + ${f(c)} − ${f(a*b)} − ${f(a*c)} − ${f(b*c)} + ${f(a*b*c)} = ${k}, so ${k}/${N}${gcd(k,N)>1?' = '+fr(k,N):''}.`}}],
['inclusion-exclusion,matching problem','Matching problem',()=>{const n=R(3,6),t=fact(n);let s=0;for(let k=1;k<=n;k++)s+=(k%2?1:-1)*t/fact(k);
  return{q:`${n} letters are put at random into ${n} addressed envelopes, one per envelope. What is the probability that at least one letter is in its own envelope? Give a fraction.`,a:F(s,t),
  ex:`By inclusion–exclusion, P(at least one match) = 1 − 1/2! + 1/3! − … ${n%2?'+':'−'} 1/${n}! = ${fr(s,t)}. As n grows this tends to 1 − 1/e ≈ 0.632.`}}]]});

// ---- Chapter 2: Conditional probability ----
SECS.push(
{id:'2.2',t:'Definition and intuition',
q:[
['conditional probability,card hands','Two cards are dealt from a standard deck. Given that at least one of them is an ace, what is the probability that both are aces? Give a fraction.',F(1,33),'P(both aces) = C(4,2)/C(52,2) = 6/1326. P(at least one ace) = 1 − C(48,2)/C(52,2) = 198/1326. The ratio is 6/198 = 1/33.'],
['conditional probability','P(<i>A</i>) = 0.2 and P(<i>B</i>) = 0.5, and <i>A</i> ⊆ <i>B</i>. Find P(<i>A</i> | <i>B</i>).',D(.4),'Since A ⊆ B, A ∩ B = A, so P(A | B) = P(A)/P(B) = 0.2/0.5 = 0.4.']],
g:[
['conditional probability','Conditional probability from counts',()=>{const b=R(20,60),c=R(3,b-3),N=b+R(10,50);
  return{q:`Of ${N} people, ${b} own a bicycle and ${c} own both a bicycle and a car. One person is picked at random. Given that the person owns a bicycle, what is the probability that they own a car? Give a fraction.`,a:F(c,b),
  ex:`P(car | bicycle) = P(both)/P(bicycle) = (${c}/${N})/(${b}/${N}) = ${c}/${b}${gcd(c,b)>1?' = '+fr(c,b):''}.`}}],
['conditional probability','All heads given at least one',()=>{const n=R(2,6),t=2**n-1;
  return{q:`${n} fair coins are tossed. Given that at least one shows heads, what is the probability that all of them show heads? Give a fraction.`,a:F(1,t),
  ex:`Of the 2<sup>${n}</sup> outcomes, ${t} have at least one head and one is all heads: 1/${t}.`}}],
['conditional probability','A six given the sum',()=>{const s=R(7,10),c=13-s,k=2;
  return{q:`Two fair dice are rolled and the sum is ${s}. What is the probability that at least one die shows a 6? Give a fraction.`,a:F(k,c),
  ex:`The ${c} equally likely ordered outcomes with sum ${s} are (${s-6}, 6), …, (6, ${s-6}). ${k===2?`Two of them, (6, ${s-6}) and (${s-6}, 6), contain a 6`:'The only one, (6, 6), contains a 6'}: ${fr(k,c)}.`}}],
['chain rule,conditional probability','Several cards of one suit',()=>{const k=R(2,4);let p=1,q=1;for(let i=0;i<k;i++){p*=13-i;q*=52-i}
  return{q:`${k} cards are drawn without replacement from a standard deck. What is the probability that ${k===2?'both are':'all '+k+' are'} hearts? Give a fraction.`,a:F(p,q),
  ex:`Chain rule: P(first heart) · P(second heart | first) …: ${Array.from({length:k},(_,i)=>(13-i)+'/'+(52-i)).join(' · ')} = ${fr(p,q)}.`}}]]},

{id:'2.3',t:'Bayes’ rule and the law of total probability',
q:[
['conditional probability,Bayesian updating','P(<i>B</i> | <i>A</i>) = 0.6, P(<i>A</i>) = 0.2 and P(<i>B</i>) = 0.2. Find P(<i>A</i> | <i>B</i>).',D(.6),'Bayes: P(A | B) = P(B | A) P(A)/P(B) = 0.6 · 0.2/0.2 = 0.6. The two conditional probabilities are equal exactly when P(A) = P(B) (both nonzero). Mixing them up in general is the prosecutor’s fallacy.','prb-1q5mlc'],
['bayes rule,proof','Prove Bayes’ rule: if P(<i>A</i>) > 0 and P(<i>B</i>) > 0, then P(<i>A</i> | <i>B</i>) = P(<i>B</i> | <i>A</i>) P(<i>A</i>)/P(<i>B</i>).',{proof:[
  'By definition, P(A | B) = P(A ∩ B)/P(B).',
  'Also by definition, P(B | A) = P(A ∩ B)/P(A), so P(A ∩ B) = P(B | A) P(A).',
  ['Substitute into the first line: writing a = P(A), s = P(B | A) and b = P(B), P(A | B) = s·a/b.',{e:'s*a/b',v:'a,s,b',d:[.1,1],show:'<i>s</i><i>a</i>/<i>b</i>'},'Write a = P(A), s = P(B | A), b = P(B). What is P(A | B) in terms of a, s and b?'],
  'This is Bayes’ rule.']},
 'Bayes’ rule is two uses of the definition of conditional probability, joined at P(A ∩ B).']],
g:[
['Bayesian updating,base rates,conditional probability','Bayes with a test',()=>{let b=[1,2,5,10][R(0,3)],s=[80,90,95][R(0,2)],f=[5,10][R(0,1)],p=b*s/(b*s+(100-b)*f)*100;return{q:`${b}% of people have a trait. A test detects it ${s}% of the time and gives false positives ${f}% of the time. Given a positive, what is the probability of the trait, in percent?`,a:p,tol:.6,ex:`Per 10,000 people: ${b*s} true positives and ${(100-b)*f} false positives. ${b*s}/${b*s+(100-b)*f} ≈ ${p.toFixed(1)}%.`}}],
['law of total probability','Picking an urn, then a ball',()=>{const r1=R(1,6),n1=r1+R(1,6),r2=R(1,6),n2=r2+R(1,6);const p=r1*n2+r2*n1,q=2*n1*n2;
  return{q:`Urn 1 holds ${r1} red and ${n1-r1} blue balls; urn 2 holds ${r2} red and ${n2-r2} blue. A fair coin picks an urn, and a ball is drawn from it at random. What is the probability that the ball is red? Give a fraction.`,a:F(p,q),
  ex:`Law of total probability: ½ · ${r1}/${n1} + ½ · ${r2}/${n2} = ${fr(p,q)}.`}}],
['bayes rule,law of total probability','Which urn was it?',()=>{const r1=R(1,6),n1=r1+R(1,6),r2=R(1,6),n2=r2+R(1,6);const p=r1*n2,q=r1*n2+r2*n1;
  return{q:`Urn 1 holds ${r1} red and ${n1-r1} blue balls; urn 2 holds ${r2} red and ${n2-r2} blue. A fair coin picks an urn, and a ball drawn from it at random is red. What is the probability that it came from urn 1? Give a fraction.`,a:F(p,q),
  ex:`Bayes: P(urn 1 | red) = (½ · ${r1}/${n1}) / (½ · ${r1}/${n1} + ½ · ${r2}/${n2}) = ${fr(p,q)}.`}}],
['law of total probability,bayes rule','Defects from three machines',()=>{let a=R(2,5)*10,b=R(1,4)*10;if(a+b>90)b=10;const c=100-a-b,da=R(1,5),db=R(1,5),dc=R(1,5),t=a*da+b*db+c*dc;
  return{q:`Machines A, B and C make ${a}%, ${b}% and ${c}% of a factory’s parts. Their defect rates are ${da}%, ${db}% and ${dc}%. What is the probability that a random part is defective? Give a fraction or a decimal.`,a:F(t,10000),
  ex:`Total probability: ${a/100}·${da/100} + ${b/100}·${db/100} + ${c/100}·${dc/100} = ${t/10000}.`}}]]},

{id:'2.4',t:'Conditional probabilities are probabilities',
q:[
['conditional probability,law of total probability','P(<i>B</i> | <i>C</i>) = 0.3, P(<i>A</i> | <i>B</i>, <i>C</i>) = 0.9 and P(<i>A</i> | <i>B</i><sup>c</sup>, <i>C</i>) = 0.2. Find P(<i>A</i> | <i>C</i>).',D(.41),'Total probability with extra conditioning on C: 0.9 · 0.3 + 0.2 · 0.7 = 0.27 + 0.14 = 0.41.'],
['conditional probability,complements,proof','Prove that if P(<i>B</i>) > 0 then P(<i>A</i> | <i>B</i>) + P(<i>A</i><sup>c</sup> | <i>B</i>) = 1.',{proof:[
  'A ∩ B and A<sup>c</sup> ∩ B are disjoint, and their union is B.',
  'By additivity, P(A ∩ B) + P(A<sup>c</sup> ∩ B) = P(B).',
  ['Divide by P(B) > 0: P(A | B) + P(A<sup>c</sup> | B) = P(B)/P(B) = 1.',{n:1},'What is P(B)/P(B)?'],
  'So conditioning on B keeps the complement rule, as for any probability.']},
 'P( · | B) satisfies the axioms, so every rule about probabilities also holds after conditioning on B.']],
g:[
['bayes rule,conditional independence','Two positive tests',()=>{const b=pick([1,2,5,10]),s=pick([80,90,95]),f=pick([5,10,20]),p=b*s*s,q=b*s*s+(100-b)*f*f;
  return{q:`${b}% of people have a disease. A test is positive with probability ${s/100} for someone with the disease and ${f/100} for someone without it, and two tests are independent given the person’s status. Someone tests positive twice. What is the probability that they have the disease? Give a fraction.`,a:F(p,q),
  ex:`P(D | ++) = ${b/100}·${s/100}² / (${b/100}·${s/100}² + ${(100-b)/100}·${f/100}²) = ${fr(p,q)} ≈ ${(p/q).toFixed(4)}. Updating twice, once per test, gives the same.`}}],
['conditional probability,complements','Complement after conditioning',()=>{const y=R(3,9)*10,x=R(1,y/10-1)*10;
  return{q:`P(<i>A</i> ∩ <i>B</i>) = ${x/100} and P(<i>B</i>) = ${y/100}. Find P(<i>A</i><sup>c</sup> | <i>B</i>). Give a fraction.`,a:F(y-x,y),
  ex:`P(A | B) = ${x/100}/${y/100} = ${fr(x,y)}, and P(A<sup>c</sup> | B) = 1 − ${fr(x,y)} = ${fr(y-x,y)}.`}}],
['conditional independence,law of total probability','A random coin tossed twice',()=>{const k=R(6,9);
  return{q:`You pick one of two coins at random: a fair coin, or a coin that lands heads with probability ${k/10}. You toss it twice. Given that the first toss is heads, what is the probability that the second is heads? Give a fraction.`,a:F(25+k*k,50+10*k),
  ex:`Given the coin the tosses are independent, but not unconditionally. P(HH) = ½(¼) + ½(${k/10})², P(H) = ½(½) + ½(${k/10}). Ratio: (0.25 + ${(k*k/100)})/(0.5 + ${k/10}) = ${fr(25+k*k,50+10*k)}, more than either coin alone suggests at first.`}}],
['bayes rule,Bayesian updating','Updating one test at a time',()=>{const b=pick([10,20,25,50]),s=pick([60,75,80,90]),f=pick([10,20,25]);const p1n=b*s,p1d=b*s+(100-b)*f;
  return{q:`A hypothesis has prior probability ${b/100}. A piece of evidence has probability ${s/100} if the hypothesis is true and ${f/100} if it is false. After seeing the evidence, what is the posterior probability of the hypothesis? Give a fraction.`,a:F(p1n,p1d),
  ex:`Posterior = ${b/100}·${s/100} / (${b/100}·${s/100} + ${(100-b)/100}·${f/100}) = ${fr(p1n,p1d)}. It becomes the prior for the next piece of evidence.`}}]]},

{id:'2.5',t:'Independence of events',
q:[
['independence,conditional probability','A fair coin lands heads five times running. What is the probability of heads on the sixth toss? Give a fraction.',F(1,2),'Tosses are independent, so the past does not change the next toss. 1/64 is the chance of six heads in a row seen from the start.','prb-jzddv1'],
['independence,inclusion-exclusion','<i>A</i> and <i>B</i> are independent, with P(<i>A</i>) = 0.3 and P(<i>B</i>) = 0.5. Find P(<i>A</i> ∪ <i>B</i>).',D(.65),'P(A ∩ B) = 0.3 · 0.5 = 0.15, so P(A ∪ B) = 0.3 + 0.5 − 0.15 = 0.65.'],
['independence,disjoint events','Disjoint events <i>A</i> and <i>B</i> have P(<i>A</i>) = 0.3 and P(<i>B</i>) = 0.4. Are <i>A</i> and <i>B</i> independent? Answer yes or no.',{w:['no']},'P(A ∩ B) = 0 but P(A)P(B) = 0.12. Disjoint events with positive probabilities are dependent: knowing A happened rules B out.'],
['independence,complements,proof','Prove that if <i>A</i> and <i>B</i> are independent, then <i>A</i> and <i>B</i><sup>c</sup> are independent.',{proof:[
  'A is the disjoint union of A ∩ B and A ∩ B<sup>c</sup>, so P(A ∩ B<sup>c</sup>) = P(A) − P(A ∩ B).',
  'By independence, P(A ∩ B) = P(A)P(B).',
  ['Writing p = P(A) and q = P(B): P(A ∩ B<sup>c</sup>) = p − pq = p(1 − q).',{e:'p*(1-q)',v:'p,q',d:[0,1],show:'<i>p</i>(1 − <i>q</i>)'},'With p = P(A) and q = P(B), what is P(A ∩ B<sup>c</sup>)?'],
  'Since 1 − q = P(B<sup>c</sup>), P(A ∩ B<sup>c</sup>) = P(A)P(B<sup>c</sup>), which is independence.']},
 'Independence passes to complements, so A, B independent gives all four pairs independent.']],
g:[
['independence','Both independent events',()=>{const a=R(1,5),b=a+R(1,5),c=R(1,5),d=c+R(1,5);
  return{q:`<i>A</i> and <i>B</i> are independent, with P(<i>A</i>) = ${fr(a,b)} and P(<i>B</i>) = ${fr(c,d)}. Find P(<i>A</i> ∩ <i>B</i>). Give a fraction.`,a:F(a*c,b*d),
  ex:`Independence: P(A ∩ B) = P(A)P(B) = ${fr(a,b)} · ${fr(c,d)} = ${fr(a*c,b*d)}.`}}],
['independence,complements','At least one success',()=>{const k=pick([2,3,4,6]),n=R(2,5),t=k**n,m=(k-1)**n;
  return{q:`An independent trial succeeds with probability 1/${k}. It is repeated ${n} times. What is the probability of at least one success? Give a fraction.`,a:F(t-m,t),
  ex:`The complement is no successes: (${k-1}/${k})<sup>${n}</sup> = ${m}/${t}. So 1 − ${m}/${t} = ${fr(t-m,t)}.`}}]]},

{id:'2.7',t:'Conditioning as a problem-solving tool',
q:[
['monty hall,conditional probability','In the Monty Hall problem (three doors, one car; Monty knows where the car is and always opens a door with a goat that you did not pick, choosing at random if he can), what is the probability of winning the car if you always switch? Give a fraction.',F(2,3),'Switching wins exactly when your first pick was a goat, which happens with probability 2/3. Conditioning on which door Monty opens does not change this, by symmetry.'],
['gamblers ruin,first-step analysis,proof','In a fair game you win or lose $1 each round with probability 1/2, starting with $<i>i</i> and stopping at $0 or $<i>N</i>. Let <i>p<sub>i</sub></i> be the probability of reaching $<i>N</i>. Prove that <i>p<sub>i</sub></i> = <i>i</i>/<i>N</i>.',{proof:[
  'Condition on the first round: p<sub>i</sub> = ½ p<sub>i+1</sub> + ½ p<sub>i−1</sub> for 0 < i < N.',
  ['The boundary values are p<sub>0</sub> = 0 and p<sub>N</sub> = 1.',{n:0},'What is p<sub>0</sub>, the chance of reaching N starting from 0?'],
  'Rearranging, p<sub>i+1</sub> − p<sub>i</sub> = p<sub>i</sub> − p<sub>i−1</sub>, so the differences are all equal to some d.',
  ['Then p<sub>N</sub> = p<sub>0</sub> + N d, so 1 = N d and d = 1/N.',{e:'1/N',v:'N',d:[1,9],show:'1/<i>N</i>'},'What is the common difference d? Give it in terms of N.'],
  'So p<sub>i</sub> = p<sub>0</sub> + i d = i/N.']},
 'First-step analysis: condition on what happens first, get a recurrence, and solve it with the boundary values.']],
g:[
['monty hall,conditional probability','Monty Hall with more doors',()=>{const n=R(4,10);
  return{q:`Monty Hall with ${n} doors: one car, ${n-1} goats. You pick a door; Monty, who knows where the car is, opens one other door with a goat. You then switch to one of the ${n-2} other closed doors, chosen at random. What is the probability that you win? Give a fraction.`,a:F(n-1,n*(n-2)),
  ex:`You win only if your first pick was a goat, probability ${n-1}/${n}, and then the car is one of the ${n-2} doors you might switch to: (${n-1}/${n}) · 1/${n-2} = ${fr(n-1,n*(n-2))}. That beats staying, 1/${n}.`}}],
['gamblers ruin,first-step analysis','Gambler’s ruin, fair game',()=>{const N=R(5,20),i=R(1,N-1);
  return{q:`A gambler starts with $${i} and bets $1 on fair coin tosses until reaching $${N} or $0. What is the probability of reaching $${N}? Give a fraction.`,a:F(i,N),
  ex:`For a fair game the probability is linear in the start, i/N = ${i}/${N}${gcd(i,N)>1?' = '+fr(i,N):''}.`}}],
['gamblers ruin,first-step analysis','Gambler’s ruin, unfair game',()=>{const m=R(2,3),up=R(0,1),N=R(3,6),i=R(1,N-1);
  const p=up?`${m}/${m+1}`:`1/${m+1}`,num=up?m**N-m**(N-i):m**i-1,den=m**N-1;
  return{q:`A gambler starts with $${i} and bets $1 on each round, winning a round with probability ${p}, until reaching $${N} or $0. What is the probability of reaching $${N}? Give a fraction.`,a:F(num,den),
  ex:`With r = q/p = ${up?'1/'+m:m}, p<sub>i</sub> = (1 − r<sup>i</sup>)/(1 − r<sup>N</sup>) = (1 − ${up?'(1/'+m+')':m}<sup>${i}</sup>)/(1 − ${up?'(1/'+m+')':m}<sup>${N}</sup>) = ${fr(num,den)}.`}}],
['first-step analysis,conditional probability','Which sum comes first',()=>{let s=R(2,12);while(s===7)s=R(2,12);const c=6-Math.abs(s-7);
  return{q:`Two fair dice are rolled again and again. What is the probability that a sum of ${s} appears before a sum of 7? Give a fraction.`,a:F(c,c+6),
  ex:`Only rolls of ${s} or 7 matter. Conditioning on the first such roll: P = P(${s})/(P(${s}) + P(7)) = (${c}/36)/(${c}/36 + 6/36) = ${fr(c,c+6)}.`}}]]},

{id:'2.8',t:'Pitfalls and paradoxes',
q:[
['simpsons paradox','Dr. A did 90 heart surgeries (70 succeeded) and 10 band-aid removals (all 10 succeeded). Dr. B did 10 heart surgeries (2 succeeded) and 90 band-aid removals (81 succeeded). What is Dr. B’s overall success rate? Give a fraction or a decimal.',F(83,100),'Dr. B succeeded 2 + 81 = 83 times in 100. Dr. A’s overall rate is 80/100, lower, although A is better at each kind of operation: Simpson’s paradox.'],
['simpsons paradox','In the same records (Dr. A: heart surgery 70 of 90, band-aid 10 of 10; Dr. B: heart surgery 2 of 10, band-aid 81 of 90), which doctor has the higher success rate for heart surgery? Answer A or B.',{w:['a','dr a','doctor a']},'A: 70/90 ≈ 0.78; B: 2/10 = 0.2. A is also better at band-aid removal (1 against 0.9), yet worse overall, because A does mostly the hard operation.'],
['monty hall,conditional probability','Three doors, one car. You pick door 1. This time Monty does not know where the car is: he opens door 2 or door 3 at random, and it happens to show a goat. Given this, what is the probability that switching wins? Give a fraction.',F(1,2),'P(goat behind his door and car behind 1) = 1/3. P(goat behind his door) = 1/3 + (2/3)(1/2) = 2/3. So P(car behind 1 | goat shown) = 1/2, and switching wins with 1/2. What Monty knows matters.'],
['bonferroni inequality,inclusion-exclusion,proof','Prove that P(<i>A</i> ∩ <i>B</i>) ≥ P(<i>A</i>) + P(<i>B</i>) − 1 for any events <i>A</i>, <i>B</i>.',{proof:[
  'By inclusion–exclusion, P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
  ['A ∪ B is an event, so P(A ∪ B) ≤ 1.',{n:1},'What upper bound does every probability, P(A ∪ B) included, satisfy?'],
  'So P(A) + P(B) − P(A ∩ B) ≤ 1.',
  'Rearranging, P(A ∩ B) ≥ P(A) + P(B) − 1.']},
 'This lower bound (Bonferroni’s inequality) is useful when two events are both likely: they must overlap a lot.']],
g:[
['prosecutors fallacy,bayes rule','Prosecutor’s fallacy',()=>{const m=pick([1000,5000,10000,20000]),N=pick([2000,5000,10000,40000,50000]);
  return{q:`A crime was committed by one of ${N+1} people, each equally likely beforehand. The culprit’s DNA certainly matches; an innocent person’s matches with probability 1/${m}, independently. One person is found to match. What is the probability that this person is guilty? Give a fraction.`,a:F(m,m+N),
  ex:`Bayes: P(guilty | match) = (1/${N+1}) / (1/${N+1} + (${N}/${N+1})(1/${m})) = ${m}/(${m} + ${N}) = ${fr(m,m+N)}. Treating 1/${m} as the chance of innocence is the prosecutor’s fallacy.`}}],
['bonferroni inequality,inclusion-exclusion','Smallest possible overlap',()=>{const a=R(5,9)*10,b=R(3,9)*10;
  return{q:`P(<i>A</i>) = ${a/100} and P(<i>B</i>) = ${b/100}. What is the smallest value P(<i>A</i> ∩ <i>B</i>) can have?`,a:D(Math.max(0,a+b-100)/100),
  ex:`P(A ∩ B) ≥ P(A) + P(B) − 1 = ${M(+((a+b-100)/100).toFixed(2))}${a+b<=100?', and it cannot be negative, so the smallest value is 0 (the events can be disjoint)':', and this bound is reached when A ∪ B is everything'}.`}}]]});
// ---- Chapter 3: Random variables and their distributions ----
SECS.push(
{id:'3.2',t:'Distributions and probability mass functions',
q:[
['pmf','Is <i>p</i>(<i>x</i>) = (<i>x</i> − 1)/5 for <i>x</i> = 0, 1, 2, 3, 4 (and 0 elsewhere) a valid PMF? Answer yes or no.',{w:['no']},'The values add to (−1 + 0 + 1 + 2 + 3)/5 = 1, but p(0) = −1/5 is negative, and a PMF must be nonnegative.'],
['support,pmf','<i>X</i> is the sum of two fair dice. How many values are in the support of <i>X</i> (the values with positive probability)?',{n:11},'The sum can be any integer from 2 to 12: eleven values.']],
g:[
['pmf','Finding the constant in a PMF',()=>{const n=R(3,9),t=n*(n+1);
  return{q:`<i>X</i> takes the values 1, 2, …, ${n} with P(<i>X</i> = <i>k</i>) = <i>c</i><i>k</i>. Find <i>c</i>. Give a fraction.`,a:F(2,t),
  ex:`The probabilities add to 1: c(1 + 2 + … + ${n}) = c · ${t/2} = 1, so c = 1/${t/2}.`}}],
['pmf,naive probability','PMF of the larger of two dice',()=>{const m=R(1,6);
  return{q:`Two fair dice are rolled and <i>X</i> is the larger of the two numbers (either one if they are equal). Find P(<i>X</i> = ${m}). Give a fraction.`,a:F(2*m-1,36),
  ex:`The outcomes with maximum ${m} have both dice ≤ ${m} but not both ≤ ${m-1}: ${m}² − ${m-1}² = ${2*m-1} of the 36. So ${fr(2*m-1,36)}.`}}],
['pmf','Probability of an event from a PMF',()=>{const w=[R(1,5),R(1,5),R(1,5),R(1,5)],W=w[0]+w[1]+w[2]+w[3],a=R(1,3);let s=0;for(let k=a;k<4;k++)s+=w[k];
  return{q:`<i>X</i> has P(<i>X</i> = 0) = ${w[0]}/${W}, P(<i>X</i> = 1) = ${w[1]}/${W}, P(<i>X</i> = 2) = ${w[2]}/${W} and P(<i>X</i> = 3) = ${w[3]}/${W}. Find P(<i>X</i> ≥ ${a}). Give a fraction.`,a:F(s,W),
  ex:`Add the PMF over the values ${a} to 3: ${w.slice(a).join(' + ')} over ${W}, which is ${fr(s,W)}.`}}],
['discrete uniform,pmf','A discrete uniform event',()=>{const n=R(10,40),k=R(3,7),c=Math.floor(n/k);
  return{q:`<i>X</i> is uniform on {1, 2, …, ${n}}. Find the probability that <i>X</i> is a multiple of ${k}. Give a fraction.`,a:F(c,n),
  ex:`Each value has probability 1/${n}, and ${c} of them are multiples of ${k} (up to ${c*k}). So ${c}/${n}${gcd(c,n)>1?' = '+fr(c,n):''}.`}}]]},

{id:'3.3',t:'Bernoulli and Binomial',
q:[
['binomial,complements','If <i>X</i> ~ Bin(<i>n</i>, <i>p</i>), then <i>n</i> − <i>X</i> ~ Bin(<i>n</i>, ?). Give the second parameter in terms of <i>p</i>.',{e:'1-p',v:'p',d:[0,1],show:'1 − <i>p</i>'},'n − X counts the failures, and each trial fails with probability 1 − p, independently.'],
['binomial,pmf','<i>X</i> ~ Bin(10, 0.3). Which value of <i>k</i> makes P(<i>X</i> = <i>k</i>) largest?',{n:3},'The ratio P(X = k + 1)/P(X = k) = (n − k)p/((k + 1)q) is above 1 while k < (n + 1)p − 1 = 2.3, so the PMF rises up to k = 3 and then falls. The mode is ⌊(n + 1)p⌋ = 3.'],
['binomial,independence,proof','Prove that if <i>X</i> ~ Bin(<i>n</i>, <i>p</i>) and <i>Y</i> ~ Bin(<i>m</i>, <i>p</i>) are independent, then <i>X</i> + <i>Y</i> ~ Bin(<i>n</i> + <i>m</i>, <i>p</i>).',{proof:[
  'Represent X as the number of successes in n independent Bernoulli(p) trials.',
  'Represent Y, independent of X, as the number of successes in m further independent Bernoulli(p) trials.',
  ['Then X + Y is the number of successes in all the trials together, of which there are n + m.',{e:'n+m',v:'n,m',show:'<i>n</i> + <i>m</i>'},'How many trials are there in all? Give an expression in n and m.'],
  'These n + m trials are independent, each with success probability p.',
  'So X + Y ~ Bin(n + m, p), by the story of the Binomial.']},
 'The story proof avoids summing the convolution of two PMFs, which would need Vandermonde’s identity.']],
g:[
['binomial,pmf','Binomial probability',()=>{const n=R(3,8),k=R(0,n),b=pick([2,3,4,5,6]),a=R(1,b-1),num=C(n,k)*a**k*(b-a)**(n-k),den=b**n;
  return{q:`<i>X</i> ~ Bin(${n}, ${fr(a,b)}). Find P(<i>X</i> = ${k}). Give a fraction.`,a:F(num,den),
  ex:`C(${n}, ${k}) (${fr(a,b)})<sup>${k}</sup> (${fr(b-a,b)})<sup>${n-k}</sup> = ${C(n,k)} · ${a**k} · ${(b-a)**(n-k)}/${den} = ${fr(num,den)}.`}}],
['binomial,complements','Binomial at most one',()=>{const n=R(3,8),b=pick([2,3,4,6]),a=1,num=(b-1)**n+n*(b-1)**(n-1),den=b**n;
  return{q:`A fair ${b===2?'coin':b+'-sided die'} is ${b===2?'tossed':'rolled'} ${n} times. What is the probability that ${b===2?'heads':'a 1'} comes up at most once? Give a fraction.`,a:F(num,den),
  ex:`X ~ Bin(${n}, 1/${b}). P(X = 0) + P(X = 1) = (${fr(b-1,b)})<sup>${n}</sup> + ${n}(1/${b})(${fr(b-1,b)})<sup>${n-1}</sup> = ${fr(num,den)}.`}}],
['binomial','Binomial, nearly all successes',()=>{const n=R(3,7),b=pick([3,4,5]),a=b-1,num=a**n+n*a**(n-1)*(b-a),den=b**n;
  return{q:`Each of ${n} independent shots hits with probability ${fr(a,b)}. What is the probability that at least ${n-1} of them hit? Give a fraction.`,a:F(num,den),
  ex:`P(X = ${n}) + P(X = ${n-1}) = (${fr(a,b)})<sup>${n}</sup> + ${n}(${fr(a,b)})<sup>${n-1}</sup>(${fr(b-a,b)}) = ${fr(num,den)}.`}}]]},

{id:'3.4',t:'Hypergeometric',
q:[
['hypergeometric,card hands','A 5-card hand is dealt from a standard deck. What is the probability that it has exactly 2 aces? Give a fraction or a decimal.',F(103776,2598960),'Choose 2 of the 4 aces and 3 of the 48 other cards: C(4,2) C(48,3)/C(52,5) = 6 · 17296/2598960 = 103776/2598960 ≈ 0.0399.'],
['hypergeometric','In a lottery you pick 6 numbers from 1 to 49, and 6 winning numbers are drawn. What is the probability that exactly 3 of your numbers are winners? Give a fraction or a decimal.',F(246820,13983816),'Hypergeometric: C(6,3) C(43,3)/C(49,6) = 20 · 12341/13983816 ≈ 0.01765.'],
['hypergeometric,binomial','Is the number of aces in a 5-card hand a Binomial random variable? Answer yes or no.',{w:['no']},'The cards are drawn without replacement, so the draws are dependent: it is Hypergeometric(4, 48, 5), not Binomial.']],
g:[
['hypergeometric','Hypergeometric probability',()=>{const w=R(3,8),b=R(3,8),n=R(2,Math.min(5,w+b-1)),k=R(Math.max(0,n-b),Math.min(n,w)),num=C(w,k)*C(b,n-k),den=C(w+b,n);
  return{q:`An urn has ${w} white and ${b} black balls. ${n} are drawn without replacement. What is the probability that the number of white balls drawn is ${k}? Give a fraction.`,a:F(num,den),
  ex:`C(${w}, ${k}) C(${b}, ${n-k})/C(${w+b}, ${n}) = ${C(w,k)} · ${C(b,n-k)}/${den} = ${fr(num,den)}.`}}],
['hypergeometric,capture-recapture','Capture–recapture',()=>{const N=R(15,30),m=R(4,8),n=R(3,6),k=R(1,Math.min(3,n)),num=C(m,k)*C(N-m,n-k),den=C(N,n);
  return{q:`A forest has ${N} elk, of which ${m} were caught and tagged. Later ${n} elk are caught at random (all different). What is the probability that the number of tagged elk among them is ${k}? Give a fraction.`,a:F(num,den),
  ex:`Hypergeometric: C(${m}, ${k}) C(${N-m}, ${n-k})/C(${N}, ${n}) = ${fr(num,den)}.`}}],
['hypergeometric,card hands','Hearts in a bridge hand',()=>{const k=R(0,6),num=C(13,k)*C(39,13-k),den=C(52,13);
  return{q:`A 13-card hand is dealt from a standard deck. What is the probability that it has exactly ${k} hearts? Give a fraction or a decimal.`,a:F(num,den),
  ex:`C(13, ${k}) C(39, ${13-k})/C(52, 13) = ${fr(num,den)} ≈ ${(num/den).toFixed(4)}.`}}]]},

{id:'3.6',t:'Cumulative distribution functions',
q:[
['cdf','<i>F</i> is the CDF of a random variable. What is the limit of <i>F</i>(<i>x</i>) as <i>x</i> → ∞?',{n:1},'F(x) = P(X ≤ x) increases to P(X is finite) = 1. The limit at −∞ is 0.'],
['cdf,bernoulli','<i>X</i> ~ Bern(0.3). Find <i>F</i>(0) = P(<i>X</i> ≤ 0).',D(.7),'X ≤ 0 exactly when X = 0, which has probability 1 − 0.3 = 0.7. F jumps from 0 to 0.7 at 0 and to 1 at 1.'],
['cdf,binomial','<i>X</i> ~ Bin(3, 1/2). Find <i>F</i>(1.5). Give a fraction.',F(1,2),'F(1.5) = P(X ≤ 1) = (1 + 3)/8 = 1/2. A discrete CDF is flat between the support points.']],
g:[
['cdf,independence','CDF of the maximum of several dice',()=>{const k=R(2,4),x=R(2,5);
  return{q:`<i>X</i> is the largest number shown when ${k} fair dice are rolled. Find P(<i>X</i> ≤ ${x}). Give a fraction.`,a:F(x**k,6**k),
  ex:`The maximum is ≤ ${x} exactly when every die is ≤ ${x}: (${x}/6)<sup>${k}</sup> = ${fr(x**k,6**k)}.`}}],
['cdf','Probability from a CDF',()=>{const W=pick([10,12,20]);let c=[R(1,3)];for(let i=1;i<4;i++)c.push(c[i-1]+R(1,Math.max(1,Math.floor((W-c[i-1])/(4-i)))));c[3]=W;const a=R(0,1),b=R(a+1,3);
  return{q:`<i>X</i> takes the values 0, 1, 2, 3 and has CDF <i>F</i>(0) = ${fr(c[0],W)}, <i>F</i>(1) = ${fr(c[1],W)}, <i>F</i>(2) = ${fr(c[2],W)}, <i>F</i>(3) = 1. Find P(${a} < <i>X</i> ≤ ${b}). Give a fraction.`,a:F(c[b]-c[a],W),
  ex:`P(a < X ≤ b) = F(b) − F(a) = ${fr(c[b],W)} − ${fr(c[a],W)} = ${fr(c[b]-c[a],W)}.`}}],
['cdf,pmf','PMF from a CDF',()=>{const W=pick([10,12,20]);let c=[R(1,3)];for(let i=1;i<4;i++)c.push(c[i-1]+R(1,Math.max(1,Math.floor((W-c[i-1])/(4-i)))));c[3]=W;const x=R(1,3);
  return{q:`<i>X</i> takes the values 0, 1, 2, 3 and has CDF <i>F</i>(0) = ${fr(c[0],W)}, <i>F</i>(1) = ${fr(c[1],W)}, <i>F</i>(2) = ${fr(c[2],W)}, <i>F</i>(3) = 1. Find P(<i>X</i> = ${x}). Give a fraction.`,a:F(c[x]-c[x-1],W),
  ex:`The PMF is the size of the jump: P(X = ${x}) = F(${x}) − F(${x-1}) = ${fr(c[x]-c[x-1],W)}.`}}]]},

{id:'3.7',t:'Functions of random variables',
q:[
['functions of random variables,binomial','<i>X</i> is the number of heads in 3 fair tosses. Find P(<i>X</i><sup>2</sup> = 4). Give a fraction.',F(3,8),'X ≥ 0, so X² = 4 exactly when X = 2, with probability C(3,2)/8 = 3/8.'],
['functions of random variables,binomial','If <i>X</i> ~ Bin(<i>n</i>, <i>p</i>) with <i>n</i> ≥ 1 and 0 < <i>p</i> < 1, is 2<i>X</i> a Binomial random variable? Answer yes or no.',{w:['no']},'2X takes only even values, up to 2n, and could not count successes in 2n trials with that PMF. A function of a Binomial need not be Binomial.'],
['functions of random variables,discrete uniform','<i>X</i> is uniform on {1, 2, 3, 4} and <i>Y</i> = max(<i>X</i>, 2). Find P(<i>Y</i> = 2). Give a fraction.',F(1,2),'Y = 2 when X is 1 or 2: probability 2/4 = 1/2.']],
g:[
['functions of random variables,discrete uniform','PMF of a square',()=>{const n=R(2,5),k=R(0,n),num=k?2:1,den=2*n+1;
  return{q:`<i>X</i> is uniform on {−${n}, …, ${n}} (the ${2*n+1} integers from −${n} to ${n}) and <i>Y</i> = <i>X</i><sup>2</sup>. Find P(<i>Y</i> = ${k*k}). Give a fraction.`,a:F(num,den),
  ex:`Add P(X = x) over the x with x² = ${k*k}: ${k?`x = ${k} and x = −${k}, so 2/${den}`:`only x = 0, so 1/${den}`}.`}}],
['functions of random variables,binomial','Heads minus tails',()=>{const n=R(3,8),h=R(Math.ceil(n/2),n),d=2*h-n,num=(d?2:1)*C(n,h),den=2**n;
  return{q:`A fair coin is tossed ${n} times. Let <i>Y</i> = |(number of heads) − (number of tails)|. Find P(<i>Y</i> = ${d}). Give a fraction.`,a:F(num,den),
  ex:`With X heads, Y = |2X − ${n}|, so Y = ${d} when X = ${h}${d?` or X = ${n-h}`:''}: ${d?'2 · ':''}C(${n}, ${h})/2<sup>${n}</sup> = ${fr(num,den)}.`}}],
['functions of random variables,independence','Difference of two dice',()=>{const d=R(0,5),c=d?2*(6-d):6;
  return{q:`Two fair dice are rolled and <i>D</i> is the absolute difference of the numbers shown. Find P(<i>D</i> = ${d}). Give a fraction.`,a:F(c,36),
  ex:`${d?`The ordered pairs (a, a + ${d}) and (a + ${d}, a) for a = 1, …, ${6-d}`:'The six pairs (a, a)'}: ${c} of the 36 outcomes, ${fr(c,36)}.`}}]]},

{id:'3.8',t:'Independence of random variables',
q:[
['independence,bernoulli','<i>X</i> and <i>Y</i> are independent Bern(1/2). Are <i>X</i> + <i>Y</i> and <i>X</i> − <i>Y</i> independent? Answer yes or no.',{w:['no']},'If X + Y = 0 then X = Y = 0, so X − Y = 0 for sure, while unconditionally P(X − Y = 0) = 1/2.'],
['independence,binomial','<i>X</i> ~ Bin(4, 1/2) and <i>Y</i> ~ Bin(6, 1/2) are independent. Find P(<i>X</i> + <i>Y</i> = 5). Give a fraction.',F(63,256),'X + Y ~ Bin(10, 1/2), so P(X + Y = 5) = C(10,5)/1024 = 252/1024 = 63/256.'],
['pairwise independence,independence','<i>X</i> and <i>Y</i> are independent Bern(1/2), and <i>Z</i> = 1 if <i>X</i> ≠ <i>Y</i>, 0 otherwise. Are <i>X</i>, <i>Y</i>, <i>Z</i> pairwise independent? Answer yes or no.',{w:['yes']},'Z is Bern(1/2), and given X, Z is still equally likely 0 or 1 (it depends on Y), so X and Z are independent; likewise Y and Z.'],
['pairwise independence,independence','With the same <i>X</i>, <i>Y</i> and <i>Z</i> (<i>Z</i> = 1 exactly when <i>X</i> ≠ <i>Y</i>), are <i>X</i>, <i>Y</i>, <i>Z</i> independent (mutually)? Answer yes or no.',{w:['no']},'X and Y together determine Z: P(X = 0, Y = 0, Z = 1) = 0, but P(X = 0)P(Y = 0)P(Z = 1) = 1/8. Pairwise independence is weaker.'],
['independence,conditional probability,proof','Prove that if discrete random variables <i>X</i> and <i>Y</i> are independent and P(<i>Y</i> = <i>y</i>) > 0, then P(<i>X</i> = <i>x</i> | <i>Y</i> = <i>y</i>) = P(<i>X</i> = <i>x</i>).',{proof:[
  'By definition, P(X = x | Y = y) = P(X = x, Y = y)/P(Y = y).',
  'By independence, P(X = x, Y = y) = P(X = x)P(Y = y).',
  ['Writing a = P(X = x) and b = P(Y = y), the ratio is ab/b = a.',{e:'a',v:'a,b',d:[.1,1],show:'<i>a</i>'},'With a = P(X = x) and b = P(Y = y), what does ab/b simplify to?'],
  'So P(X = x | Y = y) = P(X = x): learning Y tells nothing about X.']},
 'Independence of random variables means every event about X is independent of every event about Y.']],
g:[
['independence','Two independent dice conditions',()=>{const a=R(1,5),b=R(2,6);
  return{q:`Two fair dice are rolled, showing <i>X</i> and <i>Y</i>. Find P(<i>X</i> ≤ ${a} and <i>Y</i> ≥ ${b}). Give a fraction.`,a:F(a*(7-b),36),
  ex:`X and Y are independent: (${a}/6) · (${7-b}/6) = ${fr(a*(7-b),36)}.`}}],
['independence,cdf','Minimum of several dice',()=>{const k=R(2,4),m=R(2,5);
  return{q:`${k} fair dice are rolled. What is the probability that the smallest number shown is at least ${m}? Give a fraction.`,a:F((7-m)**k,6**k),
  ex:`The minimum is ≥ ${m} exactly when every die is ≥ ${m}, each with probability ${7-m}/6, independently: (${7-m}/6)<sup>${k}</sup> = ${fr((7-m)**k,6**k)}.`}}]]});

// ---- Chapter 4: Expectation ----
SECS.push(
{id:'4.1',t:'Definition of expectation',
q:[
['expectation,indicator random variables','<i>X</i> is 1 if a fair die shows a six and 0 otherwise. Find E[<i>X</i>]. Give a fraction.',F(1,6),'E[X] = 1 · 1/6 + 0 · 5/6 = 1/6. A Bernoulli(p) has mean p.'],
['expectation,binomial','Find the expected number of heads in 3 fair coin tosses. Give a fraction.',F(3,2),'E[X] = 0 · 1/8 + 1 · 3/8 + 2 · 3/8 + 3 · 1/8 = 12/8 = 3/2.'],
['expectation,geometric series','P(<i>X</i> = <i>k</i>) = 1/2<sup><i>k</i></sup> for <i>k</i> = 1, 2, 3, …. Find E[<i>X</i>].',{n:2},'E[X] = Σ k/2<sup>k</sup> = 2. (Differentiate Σ x<sup>k</sup> = 1/(1 − x) and take x = 1/2: Σ k x<sup>k</sup> = x/(1 − x)<sup>2</sup> = 2.)']],
g:[
['expectation','Expected value',()=>{let w=R(5,20)*2,p=[10,20,25,50][R(0,3)],c=R(1,6);return{q:`A game costs $${c} to play and pays $${w} with probability ${p}%. What is your expected net gain in dollars?`,a:w*p/100-c,tol:.01,ex:`${w} × ${p/100} − ${c} = ${(w*p/100-c).toFixed(2)}.`}}],
['expectation','Expectation of an unusual die',()=>{const f=Array.from({length:6},()=>R(0,9)),s=f.reduce((a,x)=>a+x,0);
  return{q:`A fair six-sided die has faces labelled ${f.join(', ')}. Find the expected value of a roll. Give a fraction.`,a:F(s,6),
  ex:`Each face has probability 1/6: (${f.join(' + ')})/6 = ${s}/6${gcd(s,6)>1?' = '+fr(s,6):''}.`}}],
['expectation,pmf','Expectation from a PMF',()=>{const v=[R(-3,0),R(1,3),R(4,6)],w=[R(1,4),R(1,4),R(1,4)],W=w[0]+w[1]+w[2],s=v[0]*w[0]+v[1]*w[1]+v[2]*w[2];
  return{q:`<i>X</i> takes the values ${M(v[0])}, ${v[1]} and ${v[2]} with probabilities ${fr(w[0],W)}, ${fr(w[1],W)} and ${fr(w[2],W)}. Find E[<i>X</i>]. Give a fraction.`,a:F(s,W),
  ex:`E[X] = Σ x P(X = x) = (${M(v[0])} · ${w[0]} + ${v[1]} · ${w[1]} + ${v[2]} · ${w[2]})/${W} = ${fr(s,W)}.`}}]]},

{id:'4.2',t:'Linearity of expectation',
q:[
['expectation,linearity','<i>X</i> and <i>Y</i> are dependent, with E[<i>X</i>] = 3 and E[<i>Y</i>] = −1. Find E[2<i>X</i> + <i>Y</i>].',{n:5},'Linearity always holds, provided the expectations exist, with no need for independence: 2 · 3 + (−1) = 5.','prb-tt4724'],
['linearity,hypergeometric','Find the expected number of aces in a 5-card hand. Give a fraction.',F(5,13),'Each of the 5 cards is an ace with probability 4/52, so by linearity the mean is 5 · 4/52 = 5/13, even though the cards are dependent.'],
['linearity,expectation,proof','Let <i>X</i> and <i>Y</i> be random variables on a finite sample space <i>S</i>. Prove that E[<i>X</i> + <i>Y</i>] = E[<i>X</i>] + E[<i>Y</i>].',{proof:[
  'On a finite sample space, E[X] = Σ<sub>s∈S</sub> X(s) P({s}), adding over the pebbles s.',
  'So E[X + Y] = Σ<sub>s</sub> (X(s) + Y(s)) P({s}).',
  'Split the sum: Σ<sub>s</sub> X(s)P({s}) + Σ<sub>s</sub> Y(s)P({s}) = E[X] + E[Y].',
  ['No assumption about how X and Y are related was used.',{w:['no']},'Did the proof need X and Y to be independent? Answer yes or no.']]},
 'Grouping by pebbles rather than by values of X makes linearity immediate.']],
g:[
['linearity,expectation','Linearity with constants',()=>{const a=R(-4,5)||2,b=R(-3,4)||1,c=R(-9,9),ex=R(-5,6),ey=R(-5,6);
  return{q:`E[<i>X</i>] = ${M(ex)} and E[<i>Y</i>] = ${M(ey)}. Find E[${a===1?'':a===-1?'−':M(a)}<i>X</i> ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>Y</i> ${c<0?'−':'+'} ${Math.abs(c)}].`,a:a*ex+b*ey+c,
  ex:`Linearity: ${M(a)} · ${M(ex)} + ${M(b)} · ${M(ey)} + ${M(c)} = ${M(a*ex+b*ey+c)}.`}}],
['linearity,expectation','Expected sum of dice',()=>{const k=R(2,9);
  return{q:`${k} fair dice are rolled. Find the expected total. Give a fraction or a decimal.`,a:F(7*k,2),
  ex:`Each die has mean 7/2, so the total has mean ${k} · 7/2 = ${fr(7*k,2)}.`}}],
['linearity,binomial','Expected number of sixes',()=>{const n=R(6,40);
  return{q:`A fair die is rolled ${n} times. Find the expected number of sixes. Give a fraction.`,a:F(n,6),
  ex:`The number of sixes is a sum of ${n} indicators, each with mean 1/6: ${n}/6${gcd(n,6)>1?' = '+fr(n,6):''}.`}}]]},

{id:'4.3',t:'Geometric and Negative Binomial',
q:[
['geometric,memorylessness','<i>X</i> ~ Geom(<i>p</i>) counts the failures before the first success. P(<i>X</i> ≥ 5 | <i>X</i> ≥ 2) equals P(<i>X</i> ≥ <i>m</i>) for which <i>m</i>?',{n:3},'P(X ≥ k) = q<sup>k</sup>, so the ratio is q<sup>5</sup>/q<sup>2</sup> = q<sup>3</sup> = P(X ≥ 3). The Geometric is memoryless.'],
['negative binomial,expectation','A fair coin is tossed until the third head. Find the expected number of tails before then.',{n:3},'Failures before the r-th success: NBin(r, p) has mean rq/p = 3 · (1/2)/(1/2) = 3. It is a sum of three Geom(1/2) waiting times, each with mean 1.']],
g:[
['geometric,pmf','Geometric PMF',()=>{const b=pick([2,3,4,5,6]),a=R(1,b-1),k=R(0,4),num=(b-a)**k*a,den=b**(k+1);
  return{q:`Independent trials each succeed with probability ${fr(a,b)}. What is the probability that exactly ${k} failure${k===1?' comes':'s come'} before the first success? Give a fraction.`,a:F(num,den),
  ex:`Geom(p): P(X = ${k}) = q<sup>${k}</sup>p = (${fr(b-a,b)})<sup>${k}</sup> · ${fr(a,b)} = ${fr(num,den)}.`}}],
['geometric,expectation','Mean of a Geometric',()=>{const b=pick([3,4,5,6,8,10,12]),a=R(1,Math.min(3,b-1));
  return{q:`Independent trials each succeed with probability ${fr(a,b)}. Find the expected number of failures before the first success. Give a fraction.`,a:F(b-a,a),
  ex:`E[Geom(p)] = q/p = (${fr(b-a,b)})/(${fr(a,b)}) = ${fr(b-a,a)}. Counting the success too (First Success) adds 1.`}}],
['negative binomial,pmf','Negative Binomial PMF',()=>{const r=R(2,4),n=R(0,4),b=pick([2,3,4]),a=R(1,b-1),num=C(n+r-1,r-1)*a**r*(b-a)**n,den=b**(n+r);
  return{q:`Independent trials each succeed with probability ${fr(a,b)}. What is the probability that exactly ${n} failure${n===1?' happens':'s happen'} before the ${r}${r===2?'nd':r===3?'rd':'th'} success? Give a fraction.`,a:F(num,den),
  ex:`NBin(${r}, p): C(${n+r-1}, ${r-1}) p<sup>${r}</sup> q<sup>${n}</sup> = ${C(n+r-1,r-1)} · ${a**r}/${b**r} · ${(b-a)**n}/${b**n} = ${fr(num,den)}. The last trial is the ${r}th success; the ${r-1} earlier successes go among the first ${n+r-1} trials.`}}],
['coupon collector,geometric,linearity','Coupon collector',()=>{const n=R(2,7),f=fact(n);let s=0;for(let k=1;k<=n;k++)s+=f/k;
  return{q:`Each box of cereal holds one of ${n} toys, each type equally likely and independent of other boxes. Find the expected number of boxes needed to collect all ${n} types. Give a fraction.`,a:F(n*s,f),
  ex:`After j types, the wait for a new one is First Success with p = (${n} − j)/${n}, mean ${n}/(${n} − j). Sum: ${n}(1 + 1/2 + … + 1/${n}) = ${fr(n*s,f)}.`}}]]},

{id:'4.4',t:'Indicator random variables and the fundamental bridge',
q:[
['indicator random variables,matching problem','<i>n</i> people put their hats in a pile and each takes one back at random. Find the expected number of people who get their own hat (for any <i>n</i> ≥ 1).',{n:1},'Each person gets their own hat with probability 1/n, and there are n indicators: n · 1/n = 1.'],
['indicator random variables,linearity','A random ordering of 1, 2, 3, 4, 5 is chosen. A record is a number larger than all the numbers before it (the first number is always a record). Find the expected number of records. Give a fraction.',F(137,60),'The j-th number is a record with probability 1/j (it is the largest of the first j, by symmetry). Sum: 1 + 1/2 + 1/3 + 1/4 + 1/5 = 137/60.'],
['fundamental bridge,indicator random variables,proof','Prove the fundamental bridge: for an event <i>A</i> with indicator <i>I<sub>A</sub></i>, E[<i>I<sub>A</sub></i>] = P(<i>A</i>).',{proof:[
  'I<sub>A</sub> = 1 if A happens and I<sub>A</sub> = 0 if it does not.',
  ['So I<sub>A</sub> ~ Bern(p) with p = P(A): it equals 1 with probability P(A) and 0 with probability 1 − P(A).',{n:0},'What value does I<sub>A</sub> take when A does not happen?'],
  'By definition, E[I<sub>A</sub>] = 1 · P(A) + 0 · (1 − P(A)).',
  'So E[I<sub>A</sub>] = P(A).']},
 'Combined with linearity, the bridge turns an expected count into a sum of probabilities.']],
g:[
['indicator random variables,linearity','Expected number of empty boxes',()=>{const n=R(3,6),k=R(2,6),num=n*(n-1)**k,den=n**k;
  return{q:`${k} balls are put into ${n} boxes, each ball independently into a uniformly random box. Find the expected number of empty boxes. Give a fraction.`,a:F(num,den),
  ex:`Each box is empty with probability (${fr(n-1,n)})<sup>${k}</sup>, so by linearity the mean is ${n}(${fr(n-1,n)})<sup>${k}</sup> = ${fr(num,den)}.`}}],
['indicator random variables,linearity','Expected number of shared birthdays',()=>{const n=R(5,40),d=pick([365,100,30]),p=n*(n-1)/2;
  return{q:`${n} people each have a birthday uniformly at random among ${d} days, independently. Find the expected number of pairs of people with the same birthday. Give a fraction.`,a:F(p,d),
  ex:`There are C(${n}, 2) = ${p} pairs, each matching with probability 1/${d}: ${p}/${d}${gcd(p,d)>1?' = '+fr(p,d):''}.`}}],
['indicator random variables,linearity','Expected number of HH pairs',()=>{const n=R(3,30);
  return{q:`A fair coin is tossed ${n} times. Find the expected number of positions <i>j</i> (1 ≤ <i>j</i> ≤ ${n-1}) where toss <i>j</i> and toss <i>j</i> + 1 are both heads. Give a fraction.`,a:F(n-1,4),
  ex:`${n-1} indicators, each with probability 1/4: ${fr(n-1,4)}. The indicators are dependent, but linearity does not care.`}}],
['indicator random variables,linearity','Expected number of distinct faces',()=>{const k=R(2,8),num=6*(6**k-5**k),den=6**k;
  return{q:`A fair die is rolled ${k} times. Find the expected number of different faces that appear. Give a fraction.`,a:F(num,den),
  ex:`Face j appears with probability 1 − (5/6)<sup>${k}</sup>. Six indicators: 6(1 − (5/6)<sup>${k}</sup>) = ${fr(num,den)}.`}}]]},

{id:'4.5',t:'Law of the unconscious statistician (LOTUS)',
q:[
['lotus,jensen','<i>X</i> is 0 or 2, each with probability 1/2, and <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup>. Find E[<i>g</i>(<i>X</i>)] − <i>g</i>(E[<i>X</i>]).',{n:1},'E[X²] = (0 + 4)/2 = 2 by LOTUS, while (E[X])² = 1. In general E[g(X)] ≠ g(E[X]).'],
['lotus,geometric','<i>X</i> ~ Geom(1/2), counting failures before the first success. Find E[2<sup>−<i>X</i></sup>]. Give a fraction.',F(2,3),'LOTUS: Σ<sub>k≥0</sub> 2<sup>−k</sup> (1/2)<sup>k+1</sup> = (1/2) Σ (1/4)<sup>k</sup> = (1/2)(4/3) = 2/3.'],
['lotus,discrete uniform','<i>X</i> is uniform on {1, 2, 3}. Find E[1/<i>X</i>]. Give a fraction.',F(11,18),'LOTUS: (1 + 1/2 + 1/3)/3 = (11/6)/3 = 11/18. Note that 1/E[X] = 1/2 is different.']],
g:[
['lotus,discrete uniform','E of a square for a uniform',()=>{const n=R(3,12),num=(n+1)*(2*n+1),den=6;
  return{q:`<i>X</i> is uniform on {1, 2, …, ${n}}. Find E[<i>X</i><sup>2</sup>]. Give a fraction.`,a:F(num,den),
  ex:`LOTUS: (1² + 2² + … + ${n}²)/${n} = (${n}·${n+1}·${2*n+1}/6)/${n} = ${fr(num,den)}.`}}],
['lotus,binomial','E of a power of two for a Binomial',()=>{const n=R(2,8);
  return{q:`<i>X</i> ~ Bin(${n}, 1/2). Find E[2<sup><i>X</i></sup>]. Give a fraction.`,a:F(3**n,2**n),
  ex:`LOTUS: Σ 2<sup>k</sup> C(${n}, k)/2<sup>${n}</sup> = (1 + 2)<sup>${n}</sup>/2<sup>${n}</sup> = ${fr(3**n,2**n)}, by the binomial theorem.`}}],
['lotus,pmf','LOTUS from a PMF',()=>{const v=[-2,-1,0,1,2,3],w=v.map(()=>R(0,3));while(w.filter(x=>x).length<3)w[R(0,5)]=R(1,3);const W=w.reduce((a,x)=>a+x,0),s=v.reduce((a,x,i)=>a+x*x*w[i],0);const used=v.map((x,i)=>[x,w[i]]).filter(e=>e[1]);
  return{q:`<i>X</i> has P(<i>X</i> = <i>x</i>) as follows: ${used.map(e=>`P(<i>X</i> = ${M(e[0])}) = ${fr(e[1],W)}`).join(', ')}. Find E[<i>X</i><sup>2</sup>]. Give a fraction.`,a:F(s,W),
  ex:`LOTUS: Σ x² P(X = x) = (${used.map(e=>`${e[0]*e[0]} · ${e[1]}`).join(' + ')})/${W} = ${fr(s,W)}.`}}]]},

{id:'4.6',t:'Variance',
q:[
['variance,independence','<i>X</i> and <i>Y</i> are independent with Var(<i>X</i>) = 2 and Var(<i>Y</i>) = 3. Find Var(<i>X</i> − <i>Y</i>).',{n:5},'Var(X − Y) = Var(X) + (−1)² Var(Y) = 5 for independent X and Y. Variances add even for a difference.'],
['variance,expectation,proof','Prove that Var(<i>X</i>) = E[<i>X</i><sup>2</sup>] − (E[<i>X</i>])<sup>2</sup>, where Var(<i>X</i>) = E[(<i>X</i> − μ)<sup>2</sup>] and μ = E[<i>X</i>].',{proof:[
  ['Expand: (X − μ)<sup>2</sup> = X<sup>2</sup> − 2μX + μ<sup>2</sup>.',{n:-2},'In the expansion, what is the coefficient of μX?'],
  'Take expectations using linearity (μ is a constant): E[X<sup>2</sup>] − 2μE[X] + μ<sup>2</sup>.',
  'Since E[X] = μ, this is E[X<sup>2</sup>] − 2μ<sup>2</sup> + μ<sup>2</sup> = E[X<sup>2</sup>] − μ<sup>2</sup>.',
  'So Var(X) = E[X<sup>2</sup>] − (E[X])<sup>2</sup>.']},
 'This form is usually easier to compute, with E[X²] from LOTUS.']],
g:[
['variance,discrete uniform','Variance of a uniform',()=>{const n=R(3,12);
  return{q:`<i>X</i> is uniform on {1, 2, …, ${n}}. Find Var(<i>X</i>). Give a fraction.`,a:F(n*n-1,12),
  ex:`E[X] = ${fr(n+1,2)}, E[X²] = ${fr((n+1)*(2*n+1),6)}, so Var(X) = E[X²] − (E[X])² = (${n}² − 1)/12 = ${fr(n*n-1,12)}.`}}],
['variance,pmf','Variance from a PMF',()=>{const v=[0,1,2,3],w=v.map(()=>R(1,4)),W=w.reduce((a,x)=>a+x,0),s1=v.reduce((a,x,i)=>a+x*w[i],0),s2=v.reduce((a,x,i)=>a+x*x*w[i],0),num=s2*W-s1*s1,den=W*W;
  return{q:`<i>X</i> has P(<i>X</i> = 0) = ${fr(w[0],W)}, P(<i>X</i> = 1) = ${fr(w[1],W)}, P(<i>X</i> = 2) = ${fr(w[2],W)} and P(<i>X</i> = 3) = ${fr(w[3],W)}. Find Var(<i>X</i>). Give a fraction.`,a:F(num,den),
  ex:`E[X] = ${fr(s1,W)}, E[X²] = ${fr(s2,W)}. Var(X) = ${fr(s2,W)} − (${fr(s1,W)})² = ${fr(num,den)}.`}}],
['variance','Variance of a linear transformation',()=>{const v=R(2,9);let a=R(-5,5);while(!a)a=R(-5,5);const b=R(-9,9);
  return{q:`Var(<i>X</i>) = ${v}. Find Var(${a===1?'':a===-1?'−':M(a)}<i>X</i> ${b<0?'−':'+'} ${Math.abs(b)}).`,a:a*a*v,
  ex:`Adding a constant does not change the spread, and scaling multiplies the variance by the square: (${M(a)})² · ${v} = ${a*a*v}.`}}],
['variance,binomial','Binomial variance',()=>{const n=R(5,60),b=pick([2,3,4,5,6,10]),a=R(1,b-1);
  return{q:`<i>X</i> ~ Bin(${n}, ${fr(a,b)}). Find Var(<i>X</i>). Give a fraction.`,a:F(n*a*(b-a),b*b),
  ex:`Var = npq = ${n} · ${fr(a,b)} · ${fr(b-a,b)} = ${fr(n*a*(b-a),b*b)}, a sum of ${n} independent Bernoulli variances pq.`}}]]},

{id:'4.7',t:'Poisson',
q:[
['poisson,pmf','<i>X</i> ~ Pois(λ) and P(<i>X</i> = 0) = P(<i>X</i> = 1). Find λ.',{n:1},'e<sup>−λ</sup> = λe<sup>−λ</sup> gives λ = 1.'],
['poisson,pmf','<i>X</i> ~ Pois(6). Find P(<i>X</i> = 3)/P(<i>X</i> = 2).',{n:2},'P(X = k)/P(X = k − 1) = λ/k, so 6/3 = 2.']],
g:[
['poisson,pmf','Poisson probability',()=>{const l=pick([.5,1,1.5,2,2.5,3,4,5]),k=R(0,5),v=Math.exp(-l)*l**k/fact(k);
  return{q:`<i>X</i> ~ Pois(${l}). Find P(<i>X</i> = ${k}) to 4 decimal places.`,a:D(v,6e-5),
  ex:`e<sup>−${l}</sup> · ${l}<sup>${k}</sup>/${k}! = ${v.toFixed(5)}.`}}],
['poisson,complements','Poisson at least one',()=>{const l=pick([.2,.5,1,1.5,2,3]),v=1-Math.exp(-l);
  return{q:`Calls arrive at a desk at a rate that makes the number in an hour Pois(${l}). Find the probability of at least one call in an hour, to 4 decimal places.`,a:D(v,6e-5),
  ex:`1 − P(X = 0) = 1 − e<sup>−${l}</sup> = ${v.toFixed(5)}.`}}],
['poisson,variance','Second moment of a Poisson',()=>{const l=R(1,9);
  return{q:`<i>X</i> ~ Pois(${l}). Find E[<i>X</i><sup>2</sup>].`,a:l+l*l,
  ex:`A Poisson has mean and variance λ, so E[X²] = Var(X) + (E[X])² = ${l} + ${l*l} = ${l+l*l}.`}}],
['poisson,independence','Sum of independent Poissons',()=>{const a=R(1,4),b=R(1,4),k=R(0,4),l=a+b,v=Math.exp(-l)*l**k/fact(k);
  return{q:`<i>X</i> ~ Pois(${a}) and <i>Y</i> ~ Pois(${b}) are independent. Find P(<i>X</i> + <i>Y</i> = ${k}) to 4 decimal places.`,a:D(v,6e-5),
  ex:`X + Y ~ Pois(${a} + ${b}) = Pois(${l}), so P = e<sup>−${l}</sup> · ${l}<sup>${k}</sup>/${k}! = ${v.toFixed(5)}.`}}]]},

{id:'4.8',t:'Connections between Poisson and Binomial',
q:[
['poisson approximation,birthday problem','Use the Poisson approximation to estimate the probability that no two of 23 people share a birthday (365 equally likely days), to 3 decimal places.',D(Math.exp(-253/365),6e-4),'There are C(23,2) = 253 pairs, each matching with probability 1/365, so the number of matching pairs is about Pois(253/365). P(0) ≈ e<sup>−253/365</sup> ≈ 0.500. (The exact answer is 0.4927.)'],
['chicken-egg,poisson','A hen lays N ~ Pois(10) eggs, and each hatches with probability 0.3, independently. Find the expected number of eggs that hatch.',{n:3},'The number hatched is Pois(λp) = Pois(3) by the chicken–egg story, with mean 3.'],
['chicken-egg,poisson,independence','In the same story (N ~ Pois(10) eggs, each hatching with probability 0.3), are the number that hatch and the number that do not hatch independent? Answer yes or no.',{w:['yes']},'This is the surprise of the chicken–egg story: they are independent Pois(3) and Pois(7). It fails if N is not Poisson.']],
g:[
['poisson approximation,binomial','Poisson approximation to a Binomial',()=>{const n=pick([100,200,500,1000]),p=pick([.001,.002,.005,.01]),k=R(0,3),l=n*p,v=Math.exp(-l)*l**k/fact(k);
  return{q:`<i>X</i> ~ Bin(${n}, ${p}). Use the Poisson approximation to estimate P(<i>X</i> = ${k}), to 4 decimal places.`,a:D(v,6e-5),
  ex:`λ = np = ${l}. P(X = ${k}) ≈ e<sup>−${l}</sup> · ${l}<sup>${k}</sup>/${k}! = ${v.toFixed(5)}.`}}],
['binomial,poisson approximation','Exact chance of no successes',()=>{const n=pick([50,100,200]),p=pick([.01,.02,.005]),v=(1-p)**n;
  return{q:`<i>X</i> ~ Bin(${n}, ${p}). Find P(<i>X</i> = 0) exactly, to 4 decimal places.`,a:D(v,6e-5),
  ex:`(1 − ${p})<sup>${n}</sup> = ${v.toFixed(5)}. The Poisson approximation e<sup>−${+(n*p).toFixed(3)}</sup> = ${Math.exp(-n*p).toFixed(5)} is close.`}}],
['poisson,binomial,conditional probability','A Poisson given the total',()=>{const a=R(1,4),b=R(1,4),n=R(2,5),k=R(0,n),num=C(n,k)*a**k*b**(n-k),den=(a+b)**n;
  return{q:`<i>X</i> ~ Pois(${a}) and <i>Y</i> ~ Pois(${b}) are independent. Find P(<i>X</i> = ${k} | <i>X</i> + <i>Y</i> = ${n}). Give a fraction.`,a:F(num,den),
  ex:`Given X + Y = n, X ~ Bin(n, λ₁/(λ₁ + λ₂)) = Bin(${n}, ${fr(a,a+b)}): C(${n}, ${k}) (${fr(a,a+b)})<sup>${k}</sup> (${fr(b,a+b)})<sup>${n-k}</sup> = ${fr(num,den)}.`}}]]});
// ---- Chapter 5: Continuous random variables ----
SECS.push(
{id:'5.1',t:'Probability density functions',
q:[
['pdf,continuous random variables','<i>X</i> is a continuous random variable. What is P(<i>X</i> = 2)?',{n:0},'A single point has no length, so ∫ from 2 to 2 of f(x) dx = 0. Only intervals get positive probability.'],
['pdf','Can a PDF take values greater than 1? Answer yes or no.',{w:['yes']},'A PDF is a density, not a probability. Unif(0, 1/2) has density 2 on its interval. Only its integral must be 1.'],
['cdf,pdf','<i>X</i> has CDF <i>F</i>(<i>x</i>) = 1 − 1/<i>x</i><sup>2</sup> for <i>x</i> ≥ 1 (and 0 for <i>x</i> < 1). Find P(2 < <i>X</i> ≤ 3). Give a fraction.',F(5,36),'F(3) − F(2) = (1 − 1/9) − (1 − 1/4) = 1/4 − 1/9 = 5/36.']],
g:[
['pdf,integration','Normalizing constant of a PDF',()=>{const k=R(1,4),a=R(1,3),num=k+1,den=a**(k+1);
  return{q:`<i>X</i> has PDF <i>f</i>(<i>x</i>) = <i>c</i><i>x</i><sup>${k}</sup> for 0 ≤ <i>x</i> ≤ ${a} (and 0 elsewhere). Find <i>c</i>. Give a fraction.`,a:F(num,den),
  ex:`∫₀<sup>${a}</sup> c x<sup>${k}</sup> dx = c · ${a}<sup>${k+1}</sup>/${k+1} = 1, so c = ${k+1}/${den}${gcd(num,den)>1?' = '+fr(num,den):''}.`}}],
['pdf,cdf','Probability from a PDF',()=>{const k=R(1,3),q=R(2,5),p=R(1,q-1),num=p**(k+1),den=q**(k+1);
  return{q:`<i>X</i> has PDF <i>f</i>(<i>x</i>) = ${k+1}<i>x</i><sup>${k}</sup> for 0 ≤ <i>x</i> ≤ 1. Find P(<i>X</i> ≤ ${fr(p,q)}). Give a fraction.`,a:F(num,den),
  ex:`F(x) = x<sup>${k+1}</sup> on [0, 1], so P(X ≤ ${fr(p,q)}) = (${fr(p,q)})<sup>${k+1}</sup> = ${fr(num,den)}.`}}],
['expectation,pdf','Expectation from a PDF',()=>{const k=R(1,6);
  return{q:`<i>X</i> has PDF <i>f</i>(<i>x</i>) = ${k+1}<i>x</i><sup>${k}</sup> for 0 ≤ <i>x</i> ≤ 1. Find E[<i>X</i>]. Give a fraction.`,a:F(k+1,k+2),
  ex:`E[X] = ∫₀¹ x · ${k+1}x<sup>${k}</sup> dx = ${k+1}/${k+2}.`}}],
['pdf,cdf','Probability of an interval from a PDF',()=>{const a=R(1,4),b=a+R(1,4),L=b+R(0,3),num=b*b-a*a,den=L*L;
  return{q:`<i>X</i> has PDF <i>f</i>(<i>x</i>) = 2<i>x</i>/${L*L} for 0 ≤ <i>x</i> ≤ ${L}. Find P(${a} ≤ <i>X</i> ≤ ${b}). Give a fraction.`,a:F(num,den),
  ex:`∫ from ${a} to ${b} of 2x/${L*L} dx = (${b*b} − ${a*a})/${L*L} = ${fr(num,den)}.`}}]]},

{id:'5.2',t:'Uniform',
q:[
['uniform,expectation','A stick of length 1 is broken at a uniformly random point. Find the expected length of the longer piece. Give a fraction.',F(3,4),'With break point U, the longer piece is max(U, 1 − U), which is uniform on [1/2, 1], with mean 3/4.'],
['uniform,functions of random variables','<i>U</i> ~ Unif(0, 1). Find P(<i>U</i><sup>2</sup> < 1/4). Give a fraction.',F(1,2),'U² < 1/4 exactly when U < 1/2 (U is nonnegative), which has probability 1/2.'],
['uniform,location-scale','<i>U</i> ~ Unif(0, 1). Then 3<i>U</i> + 2 ~ Unif(<i>a</i>, <i>b</i>). Give <i>a</i> and <i>b</i>, separated by a comma.',{l:[2,5]},'A linear map keeps a Uniform uniform, sending 0 to 2 and 1 to 5.']],
g:[
['uniform','Uniform probability',()=>{const a=R(-5,3),b=a+R(4,12),c=R(a,b-2),d=R(c+1,b);
  return{q:`<i>X</i> ~ Unif(${M(a)}, ${M(b)}). Find P(${M(c)} < <i>X</i> < ${M(d)}). Give a fraction.`,a:F(d-c,b-a),
  ex:`For a Uniform, probability is proportional to length: (${M(d)} − ${M(c)})/(${M(b)} − ${M(a)}) = ${fr(d-c,b-a)}.`}}],
['uniform,variance','Variance of a continuous Uniform',()=>{const a=R(-5,5),b=a+R(1,10);
  return{q:`<i>X</i> ~ Unif(${M(a)}, ${M(b)}). Find Var(<i>X</i>). Give a fraction.`,a:F((b-a)**2,12),
  ex:`Var = (b − a)²/12 = ${(b-a)**2}/12${gcd((b-a)**2,12)>1?' = '+fr((b-a)**2,12):''}.`}}],
['uniform,conditional probability','A Uniform given that it is large',()=>{const L=R(6,20),c=R(1,L-3),d=R(c+1,L-1);
  return{q:`<i>X</i> ~ Unif(0, ${L}). Find P(<i>X</i> > ${d} | <i>X</i> > ${c}). Give a fraction.`,a:F(L-d,L-c),
  ex:`Given X > ${c}, X is uniform on (${c}, ${L}), so the probability is (${L} − ${d})/(${L} − ${c}) = ${fr(L-d,L-c)}.`}}]]},

{id:'5.3',t:'Universality of the Uniform',
q:[
['universality of the uniform,exponential','The Expo(1) CDF is <i>F</i>(<i>x</i>) = 1 − <i>e</i><sup>−<i>x</i></sup> for <i>x</i> > 0. Find its inverse <i>F</i><sup>−1</sup>(<i>u</i>) for 0 < <i>u</i> < 1, as an expression in <i>u</i>.',{e:'-ln(1-u)',v:'u',d:[.05,.95],show:'−ln(1 − <i>u</i>)'},'Solve u = 1 − e<sup>−x</sup>: x = −ln(1 − u). Then −ln(1 − U) ~ Expo(1), and so is −ln U, since 1 − U is also uniform.'],
['universality of the uniform','The logistic CDF is <i>F</i>(<i>x</i>) = <i>e</i><sup><i>x</i></sup>/(1 + <i>e</i><sup><i>x</i></sup>). Find <i>F</i><sup>−1</sup>(<i>u</i>) for 0 < <i>u</i> < 1, as an expression in <i>u</i>.',{e:'ln(u/(1-u))',v:'u',d:[.05,.95],show:'ln(<i>u</i>/(1 − <i>u</i>))'},'Solve u = eˣ/(1 + eˣ): eˣ = u/(1 − u), so x = ln(u/(1 − u)). Plugging in U ~ Unif(0, 1) simulates a logistic variable.'],
['universality of the uniform,cdf,proof','Let <i>F</i> be a continuous, strictly increasing CDF and <i>U</i> ~ Unif(0, 1). Prove that <i>X</i> = <i>F</i><sup>−1</sup>(<i>U</i>) has CDF <i>F</i>.',{proof:[
  'For any x, P(X ≤ x) = P(F<sup>−1</sup>(U) ≤ x).',
  'F is strictly increasing, so F<sup>−1</sup>(U) ≤ x exactly when U ≤ F(x).',
  ['For 0 ≤ u ≤ 1, P(U ≤ u) = u.',{e:'u',v:'u',d:[0,1],show:'<i>u</i>'},'What is P(U ≤ u) for U ~ Unif(0, 1) and 0 ≤ u ≤ 1?'],
  'So P(X ≤ x) = P(U ≤ F(x)) = F(x), since F(x) is in [0, 1].',
  'Hence X has CDF F.']},
 'This is how computers simulate from almost any distribution: start with a uniform and apply the inverse CDF.']],
g:[
['universality of the uniform','Inverse CDF of a power distribution',()=>{const k=R(2,5);
  return{q:`<i>X</i> has CDF <i>F</i>(<i>x</i>) = <i>x</i><sup>${k}</sup> for 0 ≤ <i>x</i> ≤ 1. Find <i>F</i><sup>−1</sup>(<i>u</i>) for 0 < <i>u</i> < 1, as an expression in <i>u</i>.`,a:{e:`u^(1/${k})`,v:'u',d:[.05,.95],show:`<i>u</i><sup>1/${k}</sup>`},
  ex:`Solve u = x<sup>${k}</sup> for x: x = u<sup>1/${k}</sup>. So U<sup>1/${k}</sup> has CDF x<sup>${k}</sup>.`}}],
['universality of the uniform,exponential','Uniform from a CDF',()=>{const l=R(1,5),c=R(1,9)/10;
  return{q:`<i>X</i> ~ Expo(${l}) and <i>Y</i> = 1 − <i>e</i><sup>−${l}<i>X</i></sup>. Find P(<i>Y</i> ≤ ${c}).`,a:D(c),
  ex:`Y = F(X), where F is the CDF of X. By universality of the uniform, F(X) ~ Unif(0, 1), so P(Y ≤ ${c}) = ${c}.`}}],
['universality of the uniform,exponential','Simulating an Exponential',()=>{const l=R(1,4),u=R(1,9)/10,v=-Math.log(1-u)/l;
  return{q:`To simulate <i>X</i> ~ Expo(${l}), a uniform draw <i>u</i> = ${u} is put through the inverse CDF, <i>X</i> = −ln(1 − <i>u</i>)/${l}. What value of <i>X</i> results? Give 4 decimal places.`,a:D(v,6e-5),
  ex:`−ln(1 − ${u})/${l} = ${v.toFixed(5)}.`}}]]},

{id:'5.4',t:'Normal',
q:[
['normal,symmetry','Φ(1.2) ≈ 0.8849. Find Φ(−1.2).',D(.1151,2e-4),'By the symmetry of the standard normal PDF, Φ(−z) = 1 − Φ(z) = 0.1151.'],
['normal,symmetry','<i>Z</i> ~ N(0, 1). Find E[<i>Z</i><sup>3</sup>].',{n:0},'Z and −Z have the same distribution, so E[Z³] = E[(−Z)³] = −E[Z³], which forces 0. Every odd moment of Z is 0.']],
g:[
['normal,standardizing','Normal probability by standardizing',()=>{const mu=R(-5,20)*5,s=R(1,6)*2,z=pick([-2,-1.5,-1,-.5,.5,1,1.5,2,2.5]),x=mu+z*s,v=Phi(z);
  return{q:`<i>X</i> ~ N(${M(mu)}, ${s*s}), so its standard deviation is ${s}. Find P(<i>X</i> ≤ ${M(x)}) to 3 decimal places.`,a:D(v,6e-4),
  ex:`Standardize: z = (${M(x)} − ${M(mu)})/${s} = ${M(z)}, and Φ(${M(z)}) ≈ ${v.toFixed(4)}.`}}],
['normal,standardizing','Within k standard deviations',()=>{const mu=R(0,100),s=R(2,15),k=R(1,3),v=2*Phi(k)-1;
  return{q:`<i>X</i> ~ N(${mu}, ${s}<sup>2</sup>). Find P(${M(mu-k*s)} < <i>X</i> < ${mu+k*s}) to 3 decimal places.`,a:D(v,6e-4),
  ex:`That is within ${k} standard deviation${k>1?'s':''} of the mean: 2Φ(${k}) − 1 ≈ ${v.toFixed(4)} (the 68–95–99.7 rule).`}}],
['normal,quantiles','Normal quantile',()=>{const [p,z]=pick([[.95,1.645],[.975,1.96],[.9,1.2816],[.99,2.3263]]),mu=R(5,60),s=R(2,12);
  return{q:`<i>X</i> ~ N(${mu}, ${s}<sup>2</sup>). Given Φ(${z}) ≈ ${p}, find the value <i>x</i> with P(<i>X</i> ≤ <i>x</i>) = ${p}. Give 2 decimal places.`,a:D(mu+z*s,.006),
  ex:`x = μ + zσ = ${mu} + ${z} · ${s} = ${(mu+z*s).toFixed(3)}.`}}],
['normal,independence','Comparing two Normals',()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]),z=pick([-1,-.5,0,.5,1,1.5,2]),m2=R(10,50),m1=m2+z*c,v=Phi(z);
  return{q:`<i>X</i> ~ N(${m1}, ${a}<sup>2</sup>) and <i>Y</i> ~ N(${m2}, ${b}<sup>2</sup>) are independent. Find P(<i>X</i> > <i>Y</i>) to 3 decimal places.`,a:D(v,6e-4),
  ex:`X − Y ~ N(${M(m1-m2)}, ${a*a} + ${b*b}) = N(${M(m1-m2)}, ${c}²). P(X − Y > 0) = Φ(${M(m1-m2)}/${c}) = Φ(${M(z)}) ≈ ${v.toFixed(4)}.`}}]]},

{id:'5.5',t:'Exponential',
q:[
['exponential,median','Find the median of the Expo(1) distribution.',{n:Math.LN2,show:'ln 2'},'Solve 1 − e<sup>−m</sup> = 1/2: m = ln 2 ≈ 0.693, below the mean 1, because the distribution is right-skewed.'],
['exponential,independence','<i>X</i> ~ Expo(2) and <i>Y</i> ~ Expo(3) are independent. Find P(<i>X</i> < <i>Y</i>). Give a fraction.',F(2,5),'P(X < Y) = λ₁/(λ₁ + λ₂) = 2/5: think of two Poisson processes racing, and which one arrives first.']],
g:[
['exponential','Exponential tail',()=>{const l=pick([.5,1,2,3]),t=pick([.5,1,1.5,2,3]),v=Math.exp(-l*t);
  return{q:`<i>X</i> ~ Expo(${l}). Find P(<i>X</i> > ${t}) to 4 decimal places.`,a:D(v,6e-5),
  ex:`P(X > t) = e<sup>−λt</sup> = e<sup>−${+(l*t).toFixed(3)}</sup> ≈ ${v.toFixed(5)}.`}}],
['exponential,memorylessness','Memoryless waiting',()=>{const l=pick([.2,.5,1,2]),s=R(1,10),t=pick([1,2,3]),v=Math.exp(-l*t);
  return{q:`The waiting time <i>T</i> for a bus is Expo(${l}) (in minutes). You have already waited ${s} minutes. Find P(<i>T</i> > ${s+t} | <i>T</i> > ${s}) to 4 decimal places.`,a:D(v,6e-5),
  ex:`Memorylessness: P(T > ${s} + ${t} | T > ${s}) = P(T > ${t}) = e<sup>−${+(l*t).toFixed(3)}</sup> ≈ ${v.toFixed(5)}. The wait so far makes no difference.`}}],
['exponential,variance','Exponential variance',()=>{const m=R(2,12),d=R(1,3);
  return{q:`<i>X</i> ~ Expo(λ) with λ = ${fr(d,m)}. Find Var(<i>X</i>). Give a fraction.`,a:F(m*m,d*d),
  ex:`Var = 1/λ² = (${fr(m,d)})² = ${fr(m*m,d*d)}.`}}],
['exponential,order statistics','Minimum of Exponentials',()=>{const n=R(2,4),ls=Array.from({length:n},()=>R(1,5)),s=ls.reduce((a,x)=>a+x,0);
  return{q:`Independent <i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> have <i>X</i><sub><i>j</i></sub> ~ Expo(λ<sub><i>j</i></sub>) with rates ${ls.join(', ')}. Find E[min(<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub>)]. Give a fraction.`,a:F(1,s),
  ex:`P(min > t) = Π e<sup>−λⱼt</sup> = e<sup>−${s}t</sup>, so the minimum is Expo(${s}), with mean 1/${s}.`}}]]},

{id:'5.6',t:'Poisson processes',
q:[
['poisson process,exponential','In a Poisson process with rate 3 per hour, the times between consecutive arrivals are i.i.d. Expo(λ). What is λ?',{n:3},'The first arrival time T₁ has P(T₁ > t) = P(no arrivals in [0, t]) = e<sup>−3t</sup>, and the process starts afresh after each arrival.'],
['poisson process,uniform','A Poisson process has exactly one arrival in [0, 10]. Find the probability that it came during [0, 3]. Give a fraction.',F(3,10),'Given one arrival in [0, 10], its time is uniform on [0, 10]: P(N(0, 3] = 1, N(3, 10] = 0)/P(N(0, 10] = 1) = 3/10.']],
g:[
['poisson process,poisson','Counts in a Poisson process',()=>{const l=pick([.5,1,2,3]),t=pick([1,2,3,4]),k=R(0,5),m=l*t,v=Math.exp(-m)*m**k/fact(k);
  return{q:`Emails arrive as a Poisson process at ${l} per hour. Find the probability of exactly ${k} emails in ${t} hour${t>1?'s':''}, to 4 decimal places.`,a:D(v,6e-5),
  ex:`N(${t}) ~ Pois(λt) = Pois(${m}): e<sup>−${m}</sup> ${m}<sup>${k}</sup>/${k}! ≈ ${v.toFixed(5)}.`}}],
['poisson process,expectation','Waiting for the k-th arrival',()=>{const k=R(2,6),a=R(1,4),b=R(1,3);
  return{q:`Customers arrive as a Poisson process with rate ${fr(a,b)} per minute. Find the expected time, in minutes, until the ${k}${k===2?'nd':k===3?'rd':'th'} customer arrives. Give a fraction.`,a:F(k*b,a),
  ex:`T<sub>${k}</sub> is the sum of ${k} i.i.d. Expo(${fr(a,b)}) interarrival times, each with mean ${fr(b,a)}: ${k} · ${fr(b,a)} = ${fr(k*b,a)}.`}}],
['poisson process,independence','Arrivals in disjoint intervals',()=>{const l=pick([1,2]),a=R(0,3),b=R(0,3),v=Math.exp(-l)*l**a/fact(a)*Math.exp(-l)*l**b/fact(b);
  return{q:`A Poisson process has rate ${l} per hour. Find the probability of exactly ${a} arrivals in the first hour and exactly ${b} in the second hour, to 4 decimal places.`,a:D(v,6e-5),
  ex:`Counts in disjoint intervals are independent Pois(${l}): (e<sup>−${l}</sup>${l}<sup>${a}</sup>/${a}!)(e<sup>−${l}</sup>${l}<sup>${b}</sup>/${b}!) ≈ ${v.toFixed(5)}.`}}],
['poisson process,binomial,conditional probability','Arrivals given the total count',()=>{const T=pick([4,5,6,8,10]),s=R(1,T-1),n=R(2,5),k=R(0,n),num=C(n,k)*s**k*(T-s)**(n-k),den=T**n;
  return{q:`A Poisson process has exactly ${n} arrivals in [0, ${T}]. Find the probability that exactly ${k} of them are in [0, ${s}]. Give a fraction.`,a:F(num,den),
  ex:`Given ${n} arrivals in [0, ${T}], they are i.i.d. uniform on it, so the count in [0, ${s}] is Bin(${n}, ${fr(s,T)}): C(${n}, ${k}) (${fr(s,T)})<sup>${k}</sup>(${fr(T-s,T)})<sup>${n-k}</sup> = ${fr(num,den)}.`}}]]},

{id:'5.7',t:'Symmetry of i.i.d. continuous random variables',
q:[
['symmetry,continuous random variables','<i>X</i><sub>1</sub> and <i>X</i><sub>2</sub> are i.i.d. continuous. Find P(<i>X</i><sub>1</sub> = <i>X</i><sub>2</sub>).',{n:0},'Given X₂, the chance that X₁ hits that one value is 0, so ties have probability 0. That is why all orderings are equally likely.'],
['symmetry,conditional probability','<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, <i>X</i><sub>3</sub> are i.i.d. continuous. Find P(<i>X</i><sub>1</sub> < <i>X</i><sub>2</sub> | <i>X</i><sub>2</sub> < <i>X</i><sub>3</sub>). Give a fraction.',F(1,3),'P(X₁ < X₂ < X₃) = 1/6 (one of 3! equally likely orders) and P(X₂ < X₃) = 1/2, so the answer is (1/6)/(1/2) = 1/3.']],
g:[
['symmetry','Which one is largest',()=>{const n=R(3,12);
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. continuous random variables. Find the probability that <i>X</i><sub>1</sub> is the largest of them. Give a fraction.`,a:F(1,n),
  ex:`By symmetry each of the ${n} is equally likely to be the largest (and ties have probability 0): 1/${n}.`}}],
['symmetry,permutations','A given order',()=>{const n=R(3,7);
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. continuous. Find P(<i>X</i><sub>1</sub> < <i>X</i><sub>2</sub> < … < <i>X</i><sub>${n}</sub>). Give a fraction.`,a:F(1,fact(n)),
  ex:`All ${n}! orderings are equally likely, so 1/${fact(n)}.`}}],
['symmetry,indicator random variables','Expected number of records',()=>{const n=R(3,8),f=fact(n);let s=0;for(let k=1;k<=n;k++)s+=f/k;
  return{q:`Daily rainfall amounts <i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. continuous. Day <i>j</i> is a record if <i>X</i><sub><i>j</i></sub> is larger than all earlier days (day 1 counts). Find the expected number of records. Give a fraction.`,a:F(s,f),
  ex:`Day j is a record with probability 1/j by symmetry. By linearity: 1 + 1/2 + … + 1/${n} = ${fr(s,f)}.`}}],
['symmetry','Largest among the first few',()=>{const n=R(4,12),k=R(1,n-1);
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. continuous. Find the probability that the largest of them is one of <i>X</i><sub>1</sub>, …, <i>X</i><sub>${k}</sub>. Give a fraction.`,a:F(k,n),
  ex:`Each of the ${n} is equally likely to be the largest, so ${k}/${n}${gcd(k,n)>1?' = '+fr(k,n):''}.`}}]]});

// ---- Chapter 6: Moments ----
SECS.push(
{id:'6.1',t:'Summaries of a distribution',
q:[
['mode,poisson','Find the mode of the Pois(4.5) distribution.',{n:4},'P(X = k)/P(X = k − 1) = 4.5/k, which is above 1 for k ≤ 4 and below for k ≥ 5. So the PMF peaks at 4.'],
['mean,median,squared error','The mean minimizes E[(<i>X</i> − <i>c</i>)<sup>2</sup>] over <i>c</i>. Which summary minimizes E|<i>X</i> − <i>c</i>|? Answer mean, median or mode.',{w:['median']},'Moving c past more than half the probability increases the mean absolute error, so the best c has half on each side: a median.'],
['symmetry,mean','<i>X</i> has a distribution symmetric about 3 (<i>X</i> − 3 and 3 − <i>X</i> have the same distribution) and its mean exists. Find E[<i>X</i>].',{n:3},'E[X − 3] = E[3 − X] = −E[X − 3], so E[X − 3] = 0. The median is also 3.']],
g:[
['median,exponential','Median of an Exponential',()=>{const l=pick([.5,1,2,3,4,5]),v=Math.LN2/l;
  return{q:`Find the median of the Expo(${l}) distribution, to 4 decimal places.`,a:D(v,6e-5),
  ex:`Solve 1 − e<sup>−${l}m</sup> = 1/2: m = ln 2/${l} ≈ ${v.toFixed(5)}. The mean, 1/${l}, is larger.`}}],
['median,pdf','Median of a power distribution',()=>{const k=R(1,4),v=Math.pow(.5,1/(k+1));
  return{q:`<i>X</i> has PDF ${k+1}<i>x</i><sup>${k}</sup> on [0, 1]. Find its median, to 4 decimal places.`,a:D(v,6e-5),
  ex:`F(m) = m<sup>${k+1}</sup> = 1/2, so m = (1/2)<sup>1/${k+1}</sup> ≈ ${v.toFixed(5)}.`}}],
['mean,median,exponential','Mean minus median',()=>{const l=pick([1,2,4,5,10]),v=(1-Math.LN2)/l;
  return{q:`<i>X</i> ~ Expo(${l}). Find E[<i>X</i>] − median(<i>X</i>), to 4 decimal places.`,a:D(v,6e-5),
  ex:`Mean 1/${l}, median ln 2/${l}: the difference is (1 − ln 2)/${l} ≈ ${v.toFixed(5)}. A long right tail pulls the mean above the median.`}}]]},

{id:'6.3',t:'Sample moments',
q:[
['sample variance,unbiasedness','<i>X</i><sub>1</sub>, …, <i>X</i><sub>5</sub> are i.i.d. with variance σ<sup>2</sup>. If the sample variance divides by <i>n</i> = 5 instead of <i>n</i> − 1 = 4, its expected value is <i>c</i>σ<sup>2</sup>. Find <i>c</i>. Give a fraction.',F(4,5),'E[Σ(Xⱼ − X̄)²] = (n − 1)σ², so dividing by n gives (n − 1)/n · σ² = 4σ²/5. Dividing by n − 1 makes it unbiased.'],
['sample mean,variance,uniform','<i>X</i><sub>1</sub>, …, <i>X</i><sub>10</sub> are i.i.d. Unif(0, 1). Find Var(<i>X̄</i>), the variance of their sample mean. Give a fraction.',F(1,120),'Var(Unif(0, 1)) = 1/12, and Var(X̄) = σ²/n = (1/12)/10 = 1/120.'],
['sample mean,variance,proof','<i>X</i><sub>1</sub>, …, <i>X<sub>n</sub></i> are i.i.d. with mean μ and variance σ<sup>2</sup>. Prove that E[<i>X̄</i>] = μ and Var(<i>X̄</i>) = σ<sup>2</sup>/<i>n</i>.',{proof:[
  'By linearity, E[X̄] = (1/n)(E[X₁] + … + E[Xₙ]) = (1/n)(nμ) = μ.',
  ['The Xⱼ are independent, so their variances add: Var(X₁ + … + Xₙ) = nσ<sup>2</sup>.',{e:'n*s^2',v:'n,s',d:[1,5],show:'<i>n</i>σ<sup>2</sup>'},'What is Var(X₁ + … + Xₙ)? Write s for σ.'],
  ['Var(cY) = c<sup>2</sup>Var(Y) with c = 1/n, so Var(X̄) = nσ<sup>2</sup>/n<sup>2</sup> = σ<sup>2</sup>/n.',{e:'s^2/n',v:'n,s',d:[1,5],show:'σ<sup>2</sup>/<i>n</i>'},'What is Var(X̄)? Write s for σ.'],
  'So X̄ is centred at μ and its spread shrinks like 1/√n.']},
 'Linearity needs no independence; adding variances does (uncorrelatedness is enough).']],
g:[
['sample mean','Sample mean',()=>{const n=R(4,7),x=Array.from({length:n},()=>R(-3,15)),s=x.reduce((a,b)=>a+b,0);
  return{q:`Find the sample mean of the data ${x.map(M).join(', ')}. Give a fraction or a decimal.`,a:F(s,n),
  ex:`(${x.map(M).join(' + ')})/${n} = ${M(s)}/${n}${gcd(s,n)>1?' = '+fr(s,n):''}.`}}],
['sample variance','Sample variance',()=>{const n=R(4,6),x=Array.from({length:n},()=>R(0,12)),s=x.reduce((a,b)=>a+b,0),ss=x.reduce((a,b)=>a+b*b,0),num=n*ss-s*s,den=n*(n-1);
  return{q:`Find the sample variance <i>S</i><sup>2</sup> (dividing by <i>n</i> − 1) of the data ${x.join(', ')}. Give a fraction or a decimal.`,a:F(num,den),
  ex:`Mean ${fr(s,n)}. Σx² = ${ss}, so Σ(x − x̄)² = ${ss} − (${s})²/${n} = ${fr(num,n)}, and S² = that/${n-1} = ${fr(num,den)}.`}}],
['sample mean,variance','Variance of a sample mean',()=>{const v=R(2,30),n=R(4,50);
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. with variance ${v}. Find Var(<i>X̄</i>). Give a fraction.`,a:F(v,n),
  ex:`Var(X̄) = σ²/n = ${v}/${n}${gcd(v,n)>1?' = '+fr(v,n):''}.`}}]]},

{id:'6.4',t:'Moment generating functions',
q:[
['mgf','<i>M</i> is the MGF of a random variable <i>X</i>. Find <i>M</i>(0).',{n:1},'M(0) = E[e<sup>0·X</sup>] = E[1] = 1.'],
['mgf,bernoulli','Give the MGF of <i>X</i> ~ Bern(1/3) as an expression in <i>t</i>.',{e:'2/3+exp(t)/3',v:'t',show:'2/3 + <i>e</i><sup><i>t</i></sup>/3'},'E[e<sup>tX</sup>] = e<sup>0</sup> · 2/3 + e<sup>t</sup> · 1/3.'],
['mgf,uniform,integration','Give the MGF of <i>U</i> ~ Unif(0, 1) for <i>t</i> ≠ 0, as an expression in <i>t</i>.',{e:'(exp(t)-1)/t',v:'t',d:[.2,3],show:'(<i>e</i><sup><i>t</i></sup> − 1)/<i>t</i>'},'∫₀¹ e<sup>tu</sup> du = (e<sup>t</sup> − 1)/t.']],
g:[
['mgf,poisson','MGF of a Poisson at a point',()=>{const l=pick([.5,1,1.5,2]),k=pick([2,3]),v=Math.exp(l*(k-1));
  return{q:`<i>X</i> ~ Pois(${l}) has MGF <i>M</i>(<i>t</i>) = <i>e</i><sup>${l}(<i>e</i><sup><i>t</i></sup> − 1)</sup>. Find <i>M</i>(ln ${k}), to 4 decimal places.`,a:D(v),
  ex:`e<sup>ln ${k}</sup> = ${k}, so M(ln ${k}) = e<sup>${l}(${k} − 1)</sup> = e<sup>${l*(k-1)}</sup> ≈ ${v.toFixed(4)}. This is E[${k}<sup>X</sup>].`}}],
['mgf,exponential','MGF of an Exponential',()=>{const l=R(2,6),t=R(1,l-1),d=R(1,2);
  return{q:`Find the MGF of <i>X</i> ~ Expo(${l}) at <i>t</i> = ${fr(t,d)}. Give a fraction.`,a:F(l*d,l*d-t),
  ex:`M(t) = λ/(λ − t) for t < λ: ${l}/(${l} − ${fr(t,d)}) = ${fr(l*d,l*d-t)}.`}}],
['mgf,binomial','Recognizing a Binomial MGF',()=>{const n=R(3,20),b=pick([2,4,5,10]),a=R(1,b-1);
  return{q:`<i>X</i> has MGF <i>M</i>(<i>t</i>) = (${fr(b-a,b)} + (${fr(a,b)})<i>e</i><sup><i>t</i></sup>)<sup>${n}</sup>, which is the MGF of Bin(<i>n</i>, <i>p</i>). Give <i>n</i> and <i>p</i>, separated by a comma.`,a:{l:[n,a/b],show:`${n}, ${fr(a,b)}`},
  ex:`A Bern(p) has MGF q + pe<sup>t</sup>, and a sum of n independent ones has its nth power: n = ${n}, p = ${fr(a,b)}. The MGF determines the distribution.`}}]]},

{id:'6.5',t:'Generating moments with MGFs',
q:[
['moments,normal','<i>Z</i> ~ N(0, 1). Find E[<i>Z</i><sup>4</sup>].',{n:3},'M(t) = e<sup>t²/2</sup> = Σ t<sup>2n</sup>/(2<sup>n</sup>n!). The coefficient of t⁴ is 1/8, and E[Z⁴] = 4! · 1/8 = 3.'],
['moments,mgf,exponential','<i>X</i> has MGF <i>M</i>(<i>t</i>) = 1/(1 − 2<i>t</i>) for <i>t</i> < 1/2. Find Var(<i>X</i>).',{n:4},'This is the MGF of Expo(1/2), with mean 2 and variance 1/λ² = 4. Or: M′(0) = 2, M″(0) = 8, so Var = 8 − 4 = 4.'],
['mgf,moments,proof','Assuming the MGF <i>M</i>(<i>t</i>) = E[<i>e</i><sup><i>tX</i></sup>] is finite near 0 and can be differentiated inside the expectation, prove that <i>M</i>′(0) = E[<i>X</i>].',{proof:[
  'M(t) = E[e<sup>tX</sup>].',
  'Differentiate inside the expectation: M′(t) = E[X e<sup>tX</sup>].',
  ['At t = 0 the exponential is e<sup>0</sup>.',{n:1},'What is e<sup>0·X</sup>?'],
  'So M′(0) = E[X · 1] = E[X].',
  'Likewise the nth derivative at 0 is E[X<sup>n</sup>].']},
 'The MGF stores every moment: E[Xⁿ] is the nth derivative at 0, or n! times the coefficient of tⁿ.']],
g:[
['moments,exponential','Moments of an Exponential',()=>{const n=R(2,5),l=R(1,4);
  return{q:`<i>X</i> ~ Expo(${l}). Find E[<i>X</i><sup>${n}</sup>]. Give a fraction.`,a:F(fact(n),l**n),
  ex:`M(t) = ${l}/(${l} − t) = Σ (t/${l})<sup>k</sup>, so E[X<sup>n</sup>] = n!/λ<sup>n</sup> = ${fact(n)}/${l**n}${gcd(fact(n),l**n)>1?' = '+fr(fact(n),l**n):''}.`}}],
['moments,mgf,binomial','Mean from an MGF',()=>{const n=R(2,12),b=pick([2,3,4,5]),a=R(1,b-1);
  return{q:`<i>X</i> has MGF <i>M</i>(<i>t</i>) = (${fr(b-a,b)} + (${fr(a,b)})<i>e</i><sup><i>t</i></sup>)<sup>${n}</sup>. Find E[<i>X</i>] from <i>M</i>′(0). Give a fraction.`,a:F(n*a,b),
  ex:`M′(t) = ${n}(${fr(b-a,b)} + ${fr(a,b)}e<sup>t</sup>)<sup>${n-1}</sup> · ${fr(a,b)}e<sup>t</sup>, so M′(0) = ${n} · ${fr(a,b)} = ${fr(n*a,b)}.`}}],
['moments,mgf,normal','Second moment from a Normal MGF',()=>{const mu=R(-5,5),s2=R(1,9);
  return{q:`<i>X</i> has MGF <i>M</i>(<i>t</i>) = <i>e</i><sup>${mu?(mu===1?'':mu===-1?'−':M(mu))+'<i>t</i> + ':''}${s2}<i>t</i><sup>2</sup>/2</sup>. Find E[<i>X</i><sup>2</sup>].`,a:mu*mu+s2,
  ex:`This is the N(${M(mu)}, ${s2}) MGF, so E[X²] = Var(X) + (E[X])² = ${s2} + ${mu*mu} = ${mu*mu+s2}. (Or compute M″(0).)`}}]]},

{id:'6.6',t:'Sums of independent random variables via MGFs',
q:[
['mgf,normal,independence','Independent <i>X</i> and <i>Y</i> have MGFs <i>e</i><sup><i>t</i><sup>2</sup></sup> and <i>e</i><sup>2<i>t</i><sup>2</sup></sup>. Find Var(<i>X</i> + <i>Y</i>).',{n:6},'The MGF of X + Y is the product, e<sup>3t²</sup> = e<sup>6t²/2</sup>: the N(0, 6) MGF, so the variance is 6.'],
['mgf,binomial,independence','<i>X</i> ~ Bin(5, 1/2) and <i>Y</i> ~ Bin(5, 1/3) are independent. Is <i>X</i> + <i>Y</i> Binomial? Answer yes or no.',{w:['no']},'Its MGF is (1/2 + e<sup>t</sup>/2)<sup>5</sup>(2/3 + e<sup>t</sup>/3)<sup>5</sup>, which is not of the form (q + pe<sup>t</sup>)<sup>10</sup>. The success probabilities must match.'],
['mgf,poisson,independence,proof','Prove with MGFs that if <i>X</i> ~ Pois(<i>a</i>) and <i>Y</i> ~ Pois(<i>b</i>) are independent, then <i>X</i> + <i>Y</i> ~ Pois(<i>a</i> + <i>b</i>).',{proof:[
  'The Pois(λ) MGF is e<sup>λ(e<sup>t</sup> − 1)</sup>.',
  'By independence, M<sub>X+Y</sub>(t) = E[e<sup>tX</sup>e<sup>tY</sup>] = M<sub>X</sub>(t)M<sub>Y</sub>(t).',
  ['So M<sub>X+Y</sub>(t) = e<sup>a(e<sup>t</sup> − 1)</sup>e<sup>b(e<sup>t</sup> − 1)</sup> = e<sup>(a + b)(e<sup>t</sup> − 1)</sup>.',{e:'a+b',v:'a,b',d:[.1,5],show:'<i>a</i> + <i>b</i>'},'Which Poisson parameter appears in the product?'],
  'That is the Pois(a + b) MGF, and an MGF determines the distribution.',
  'Hence X + Y ~ Pois(a + b).']},
 'Products of MGFs are much easier than convolution sums.']],
g:[
['mgf,poisson,independence','Sum of Poissons from MGFs',()=>{const a=R(1,6),b=R(1,6);
  return{q:`Independent <i>X</i> and <i>Y</i> have MGFs <i>e</i><sup>${a}(<i>e</i><sup><i>t</i></sup> − 1)</sup> and <i>e</i><sup>${b}(<i>e</i><sup><i>t</i></sup> − 1)</sup>. <i>X</i> + <i>Y</i> is Poisson. What is its parameter?`,a:a+b,
  ex:`The product is e<sup>${a+b}(e<sup>t</sup> − 1)</sup>, the Pois(${a+b}) MGF.`}}],
['normal,independence,mgf','Sum of independent Normals',()=>{const m1=R(-5,8),m2=R(-5,8),v1=R(1,9),v2=R(1,9);
  return{q:`<i>X</i> ~ N(${M(m1)}, ${v1}) and <i>Y</i> ~ N(${M(m2)}, ${v2}) are independent (the second parameter is the variance). <i>X</i> + <i>Y</i> is Normal. Give its mean and variance, separated by a comma.`,a:{l:[m1+m2,v1+v2]},
  ex:`Multiply the MGFs: e<sup>${M(m1)}t + ${v1}t²/2</sup> · e<sup>${M(m2)}t + ${v2}t²/2</sup> = e<sup>${M(m1+m2)}t + ${v1+v2}t²/2</sup>, so N(${M(m1+m2)}, ${v1+v2}).`}}],
['exponential,gamma,mgf','Sum of i.i.d. Exponentials',()=>{const n=R(2,6),l=R(1,4);
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. Expo(${l}). Find Var(<i>X</i><sub>1</sub> + … + <i>X</i><sub>${n}</sub>). Give a fraction.`,a:F(n,l*l),
  ex:`The sum has MGF (${l}/(${l} − t))<sup>${n}</sup>, a Gamma(${n}, ${l}); its variance is n/λ² = ${n}/${l*l}${gcd(n,l*l)>1?' = '+fr(n,l*l):''}.`}}]]});
// ---- Chapter 7: Joint distributions ----
// a joint PMF of X, Y in {0, 1} x {0, 1, 2}, as counts over W
const JT=()=>{let w;do{w=[[R(0,4),R(0,4),R(0,4)],[R(0,4),R(0,4),R(0,4)]]}while(w[0].reduce((a,b)=>a+b,0)===0||w[1].reduce((a,b)=>a+b,0)===0||[0,1,2].some(j=>w[0][j]+w[1][j]===0));
  const W=w.flat().reduce((a,b)=>a+b,0);return{w,W}};
const JTS=t=>` The joint PMF of <i>X</i> and <i>Y</i> is: ${t.w.map((r,i)=>r.map((c,j)=>`P(<i>X</i> = ${i}, <i>Y</i> = ${j}) = ${fr(c,t.W)}`).join('; ')).join('; ')}.`;
SECS.push(
{id:'7.1',t:'Joint, marginal, and conditional',
q:[
['joint pdf','<i>X</i> and <i>Y</i> have joint PDF <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i> on the triangle 0 < <i>y</i> < <i>x</i> < 1 (and 0 elsewhere). Find <i>c</i>.',{n:2},'The triangle has area 1/2, and a constant density must integrate to 1, so c = 2.'],
['marginal distributions,joint pdf','<i>X</i> and <i>Y</i> have joint PDF <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i> + <i>y</i> on the unit square 0 < <i>x</i>, <i>y</i> < 1. Find the marginal PDF of <i>X</i>, for 0 < <i>x</i> < 1, as an expression in <i>x</i>.',{e:'x+1/2',d:[0,1],show:'<i>x</i> + 1/2'},'Integrate out y: ∫₀¹ (x + y) dy = x + 1/2.']],
g:[
['marginal distributions,joint pmf','Marginal from a joint PMF',()=>{const t=JT(),i=R(0,1),s=t.w[i].reduce((a,b)=>a+b,0);
  return{q:`${JTS(t)} Find P(<i>X</i> = ${i}). Give a fraction.`,a:F(s,t.W),
  ex:`Add the joint PMF over y: ${t.w[i].map(c=>fr(c,t.W)).join(' + ')} = ${fr(s,t.W)}.`}}],
['conditional distributions,joint pmf','Conditional from a joint PMF',()=>{const t=JT(),j=R(0,2),i=R(0,1),cs=t.w[0][j]+t.w[1][j];
  return{q:`${JTS(t)} Find P(<i>X</i> = ${i} | <i>Y</i> = ${j}). Give a fraction.`,a:F(t.w[i][j],cs),
  ex:`P(X = ${i}, Y = ${j})/P(Y = ${j}) = (${fr(t.w[i][j],t.W)})/(${fr(cs,t.W)}) = ${fr(t.w[i][j],cs)}.`}}],
['joint pdf,uniform','Sum of two uniforms below a value',()=>{const q=pick([2,3,4,5]),p=R(1,2*q-1),c=p/q,num=p<=q?p*p:2*q*q-(2*q-p)**2,den=2*q*q;
  return{q:`<i>X</i> and <i>Y</i> are i.i.d. Unif(0, 1). Find P(<i>X</i> + <i>Y</i> < ${fr(p,q)}). Give a fraction.`,a:F(num,den),
  ex:p<=q?`The region x + y < ${fr(p,q)} in the unit square is a triangle with legs ${fr(p,q)}: area (${fr(p,q)})²/2 = ${fr(num,den)}.`:`The complement x + y ≥ ${fr(p,q)} is a corner triangle with legs 2 − ${fr(p,q)} = ${fr(2*q-p,q)}: 1 − (${fr(2*q-p,q)})²/2 = ${fr(num,den)}.`}}],
['independence,joint pmf','Independent or not, from a joint PMF',()=>{const ind=R(0,1);let a,b,w;
  if(ind){a=[R(1,3),R(1,3)];b=[R(1,3),R(1,3),R(1,3)];w=a.map(x=>b.map(y=>x*y))}else{do{w=[[R(1,4),R(1,4),R(1,4)],[R(1,4),R(1,4),R(1,4)]]}while(w[0][0]*w[1][1]===w[0][1]*w[1][0]&&w[0][1]*w[1][2]===w[0][2]*w[1][1])}
  const W=w.flat().reduce((x,y)=>x+y,0),t={w,W};
  return{q:`${JTS(t)} Are <i>X</i> and <i>Y</i> independent? Answer yes or no.`,a:{w:[ind?'yes':'no']},
  ex:ind?`Each entry is P(X = i)P(Y = j): the rows are proportional (${w[0].join(' : ')} and ${w[1].join(' : ')}), so the conditional distribution of Y is the same for each x.`:`The rows ${w[0].join(' : ')} and ${w[1].join(' : ')} are not proportional, so the conditional distribution of Y depends on X: dependent.`}}]]},

{id:'7.2',t:'2D LOTUS',
q:[
['2d lotus,uniform','<i>X</i> and <i>Y</i> are i.i.d. Unif(0, 1). Find E|<i>X</i> − <i>Y</i>|. Give a fraction.',F(1,3),'2D LOTUS: ∫₀¹∫₀¹ |x − y| dx dy = 2∫₀¹∫₀ˣ (x − y) dy dx = 2∫₀¹ x²/2 dx = 1/3.'],
['2d lotus,joint pdf','<i>X</i> and <i>Y</i> have joint PDF <i>x</i> + <i>y</i> on the unit square. Find E[<i>XY</i>]. Give a fraction.',F(1,3),'∫∫ xy(x + y) dx dy = ∫∫ x²y + ∫∫ xy² = 1/6 + 1/6 = 1/3.'],
['2d lotus,exponential','<i>X</i> and <i>Y</i> are i.i.d. Expo(1). Find E[max(<i>X</i>, <i>Y</i>)]. Give a fraction.',F(3,2),'max = min + (max − min). The minimum is Expo(2), mean 1/2, and by memorylessness the extra wait is Expo(1), mean 1: total 3/2.']],
g:[
['2d lotus,joint pmf','E of a product from a joint PMF',()=>{const t=JT();let s=0;t.w.forEach((r,i)=>r.forEach((c,j)=>s+=i*j*c));
  return{q:`${JTS(t)} Find E[<i>XY</i>]. Give a fraction.`,a:F(s,t.W),
  ex:`2D LOTUS: Σ xy P(X = x, Y = y). Only x = 1 contributes: 1 · ${fr(t.w[1][1],t.W)} + 2 · ${fr(t.w[1][2],t.W)} = ${fr(s,t.W)}.`}}],
['2d lotus,discrete uniform','Expected maximum of two dice',()=>{const n=pick([4,6,8,10,12,20]);let s=0;for(let m=1;m<=n;m++)s+=m*(2*m-1);
  return{q:`Two fair ${n}-sided dice (faces 1 to ${n}) are rolled. Find the expected value of the larger number shown. Give a fraction.`,a:F(s,n*n),
  ex:`P(max = m) = (2m − 1)/${n*n}, so E = Σ m(2m − 1)/${n*n} = ${s}/${n*n}${gcd(s,n*n)>1?' = '+fr(s,n*n):''}.`}}],
['2d lotus,variance','Expected squared difference',()=>{const n=R(3,12);
  return{q:`<i>X</i> and <i>Y</i> are i.i.d. uniform on {1, 2, …, ${n}}. Find E[(<i>X</i> − <i>Y</i>)<sup>2</sup>]. Give a fraction.`,a:F(n*n-1,6),
  ex:`E[(X − Y)²] = Var(X − Y) + 0 = 2 Var(X) = 2(${n}² − 1)/12 = ${fr(n*n-1,6)}.`}}]]},

{id:'7.3',t:'Covariance and correlation',
q:[
['covariance,normal','<i>X</i> ~ N(0, 1) and <i>Y</i> = <i>X</i><sup>2</sup>. Find Cov(<i>X</i>, <i>Y</i>).',{n:0},'Cov = E[X³] − E[X]E[X²] = 0 − 0 = 0. Yet Y is a function of X: uncorrelated does not imply independent.'],
['covariance,expectation,proof','Prove that Cov(<i>X</i>, <i>Y</i>) = E[<i>XY</i>] − E[<i>X</i>]E[<i>Y</i>], where Cov(<i>X</i>, <i>Y</i>) = E[(<i>X</i> − μ<sub><i>X</i></sub>)(<i>Y</i> − μ<sub><i>Y</i></sub>)].',{proof:[
  'Expand: (X − μ<sub>X</sub>)(Y − μ<sub>Y</sub>) = XY − μ<sub>Y</sub>X − μ<sub>X</sub>Y + μ<sub>X</sub>μ<sub>Y</sub>.',
  'Take expectations by linearity: E[XY] − μ<sub>Y</sub>μ<sub>X</sub> − μ<sub>X</sub>μ<sub>Y</sub> + μ<sub>X</sub>μ<sub>Y</sub>.',
  ['Writing a = μ<sub>X</sub>, b = μ<sub>Y</sub> and c = E[XY], this is c − ab.',{e:'c-a*b',v:'a,b,c',show:'<i>c</i> − <i>ab</i>'},'With a = μ_X, b = μ_Y and c = E[XY], what does the expression simplify to?'],
  'So Cov(X, Y) = E[XY] − E[X]E[Y].']},
 'With Y = X this gives Var(X) = E[X²] − (E[X])².']],
g:[
['covariance,joint pmf','Covariance from a joint PMF',()=>{const t=JT();let exy=0,ex=0,ey=0;t.w.forEach((r,i)=>r.forEach((c,j)=>{exy+=i*j*c;ex+=i*c;ey+=j*c}));const num=exy*t.W-ex*ey,den=t.W*t.W;
  return{q:`${JTS(t)} Find Cov(<i>X</i>, <i>Y</i>). Give a fraction.`,a:F(num,den),
  ex:`E[XY] = ${fr(exy,t.W)}, E[X] = ${fr(ex,t.W)}, E[Y] = ${fr(ey,t.W)}. Cov = E[XY] − E[X]E[Y] = ${fr(num,den)}.`}}],
['covariance,variance','Variance of a sum with covariance',()=>{const vx=R(1,9),vy=R(1,9),c=R(-2,3),a=pick([1,-1,2]);const v=vx+a*a*vy+2*a*c;
  return{q:`Var(<i>X</i>) = ${vx}, Var(<i>Y</i>) = ${vy} and Cov(<i>X</i>, <i>Y</i>) = ${M(c)}. Find Var(<i>X</i> ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}<i>Y</i>).`,a:v,
  ex:`Var(X + aY) = Var(X) + a²Var(Y) + 2a Cov(X, Y) = ${vx} + ${a*a*vy} + ${M(2*a*c)} = ${v}.`}}],
['correlation,covariance','Correlation from covariance',()=>{const sx=R(1,5),sy=R(1,5),num=R(-sx*sy,sx*sy);
  return{q:`Var(<i>X</i>) = ${sx*sx}, Var(<i>Y</i>) = ${sy*sy} and Cov(<i>X</i>, <i>Y</i>) = ${M(num)}. Find Corr(<i>X</i>, <i>Y</i>). Give a fraction.`,a:F(num,sx*sy),
  ex:`Corr = Cov/(SD(X)SD(Y)) = ${M(num)}/(${sx} · ${sy}) = ${fr(num,sx*sy)}.`}}],
['covariance,linearity','Covariance of linear combinations',()=>{const vx=R(1,9),c=R(-3,4);let a=R(-3,3);while(!a)a=R(-3,3);let b=R(-3,3);while(!b)b=R(-3,3);
  return{q:`Var(<i>X</i>) = ${vx} and Cov(<i>X</i>, <i>Y</i>) = ${M(c)}. Find Cov(${a===1?'':a===-1?'−':M(a)}<i>X</i> ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>Y</i>, <i>X</i>).`,a:a*vx+b*c,
  ex:`Covariance is bilinear: ${M(a)} Cov(X, X) + ${M(b)} Cov(Y, X) = ${M(a)} · ${vx} + ${M(b)} · ${M(c)} = ${M(a*vx+b*c)}.`}}]]},

{id:'7.4',t:'Multinomial',
q:[
['multinomial','A fair die is rolled 12 times. Find the probability that each face appears exactly twice. Give a fraction or a decimal.',F(7484400,2176782336),'Multinomial: 12!/(2!)<sup>6</sup> · (1/6)<sup>12</sup> = 7484400/2176782336 ≈ 0.00344.'],
['multinomial,lumping','(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, <i>X</i><sub>3</sub>) ~ Mult<sub>3</sub>(10, (0.2, 0.3, 0.5)). Then <i>X</i><sub>1</sub> + <i>X</i><sub>2</sub> ~ Bin(10, <i>p</i>). Find <i>p</i>.',D(.5),'Lumping categories 1 and 2 gives one category with probability 0.2 + 0.3 = 0.5.'],
['multinomial,conditional distributions','(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, <i>X</i><sub>3</sub>) ~ Mult<sub>3</sub>(10, (0.2, 0.3, 0.5)). Given <i>X</i><sub>1</sub> = 4, <i>X</i><sub>2</sub> ~ Bin(6, <i>p</i>). Find <i>p</i>. Give a fraction.',F(3,8),'The other 6 objects fall in categories 2 or 3 with probabilities renormalized: 0.3/(0.3 + 0.5) = 3/8.']],
g:[
['multinomial','Multinomial probability',()=>{const W=pick([4,5,6,10]),p1=R(1,W-2),p2=R(1,W-1-p1),p3=W-p1-p2,n=R(3,7),a=R(0,n),b=R(0,n-a),c=n-a-b,num=fact(n)/(fact(a)*fact(b)*fact(c))*p1**a*p2**b*p3**c,den=W**n;
  return{q:`Each of ${n} independent trials lands in category 1, 2 or 3 with probabilities ${fr(p1,W)}, ${fr(p2,W)} and ${fr(p3,W)}. Find the probability of exactly ${a}, ${b} and ${c} outcomes in categories 1, 2 and 3. Give a fraction.`,a:F(num,den),
  ex:`${n}!/(${a}! ${b}! ${c}!) (${fr(p1,W)})<sup>${a}</sup>(${fr(p2,W)})<sup>${b}</sup>(${fr(p3,W)})<sup>${c}</sup> = ${fr(num,den)}.`}}],
['multinomial,variance','Variance of a Multinomial count',()=>{const W=pick([4,5,6,10]),p1=R(1,W-2),n=R(5,60);
  return{q:`(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, <i>X</i><sub>3</sub>) ~ Mult<sub>3</sub>(${n}, <b>p</b>) with <i>p</i><sub>1</sub> = ${fr(p1,W)}. Find Var(<i>X</i><sub>1</sub>). Give a fraction.`,a:F(n*p1*(W-p1),W*W),
  ex:`Marginally X₁ ~ Bin(${n}, ${fr(p1,W)}), so Var = ${n} · ${fr(p1,W)} · ${fr(W-p1,W)} = ${fr(n*p1*(W-p1),W*W)}.`}}],
['multinomial,covariance','Covariance in a Multinomial',()=>{const W=pick([4,5,6,10]),p1=R(1,W-2),p2=R(1,W-1-p1),n=R(5,60);
  return{q:`(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, <i>X</i><sub>3</sub>) ~ Mult<sub>3</sub>(${n}, (${fr(p1,W)}, ${fr(p2,W)}, ${fr(W-p1-p2,W)})). Find Cov(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>). Give a fraction.`,a:F(-n*p1*p2,W*W),
  ex:`Cov(Xᵢ, Xⱼ) = −n pᵢ pⱼ = −${n} · ${fr(p1,W)} · ${fr(p2,W)} = ${fr(-n*p1*p2,W*W)}. Negative: more in one category leaves fewer for the others.`}}]]},

{id:'7.5',t:'Multivariate Normal',
q:[
['multivariate normal,independence','(<i>X</i>, <i>Y</i>) is bivariate Normal with Corr(<i>X</i>, <i>Y</i>) = 0. Are <i>X</i> and <i>Y</i> independent? Answer yes or no.',{w:['yes']},'Within a Multivariate Normal, uncorrelated components are independent: the joint PDF factors when the covariance matrix is diagonal.'],
['multivariate normal,covariance','<i>X</i> and <i>Y</i> are each Normal, but (<i>X</i>, <i>Y</i>) is not bivariate Normal. Does Cov(<i>X</i>, <i>Y</i>) = 0 guarantee independence? Answer yes or no.',{w:['no']},'Example: X ~ N(0, 1), S a random sign independent of X, Y = SX. Y is N(0, 1) and Cov(X, Y) = E[S]E[X²] = 0, but |Y| = |X|.']],
g:[
['multivariate normal,variance','Variance of a linear combination',()=>{const vx=R(1,9),vy=R(1,9),c=R(-2,2);let a=R(-3,3);while(!a)a=R(-3,3);let b=R(-3,3);while(!b)b=R(-3,3);const v=a*a*vx+b*b*vy+2*a*b*c;
  return{q:`(<i>X</i>, <i>Y</i>) is bivariate Normal with Var(<i>X</i>) = ${vx}, Var(<i>Y</i>) = ${vy} and Cov(<i>X</i>, <i>Y</i>) = ${M(c)}. ${a===1?'':a===-1?'−':M(a)}<i>X</i> ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>Y</i> is Normal. Find its variance.`,a:v,
  ex:`a²Var(X) + b²Var(Y) + 2ab Cov(X, Y) = ${a*a*vx} + ${b*b*vy} + ${M(2*a*b*c)} = ${v}.`}}],
['multivariate normal,normal,standardizing','Probability for a sum in a bivariate Normal',()=>{const vx=R(1,6),vy=R(1,6),c=R(0,2),mx=R(-3,5),my=R(-3,5),s=Math.sqrt(vx+vy+2*c),k=R(-2,6),v=Phi((k-mx-my)/s);
  return{q:`(<i>X</i>, <i>Y</i>) is bivariate Normal with means ${M(mx)} and ${M(my)}, Var(<i>X</i>) = ${vx}, Var(<i>Y</i>) = ${vy}, Cov(<i>X</i>, <i>Y</i>) = ${c}. Find P(<i>X</i> + <i>Y</i> ≤ ${M(k)}) to 3 decimal places.`,a:D(v,6e-4),
  ex:`X + Y ~ N(${M(mx+my)}, ${vx} + ${vy} + 2·${c} = ${vx+vy+2*c}). P = Φ((${M(k)} − ${M(mx+my)})/√${vx+vy+2*c}) = Φ(${M(((k-mx-my)/s).toFixed(3))}) ≈ ${v.toFixed(4)}.`}}],
['multivariate normal,independence,covariance','Making two combinations independent',()=>{const v1=R(1,9),v2=R(1,9);
  return{q:`<i>X</i> ~ N(0, ${v1}) and <i>Y</i> ~ N(0, ${v2}) are independent. For which <i>a</i> are <i>X</i> + <i>Y</i> and <i>aX</i> − <i>Y</i> independent? Give a fraction.`,a:F(v2,v1),
  ex:`(X + Y, aX − Y) is bivariate Normal, so independence is Cov = 0: Cov(X + Y, aX − Y) = a·${v1} − ${v2} = 0, so a = ${fr(v2,v1)}.`}}]]});

// ---- Chapter 10: Inequalities and limit theorems ----
SECS.push(
{id:'10.1',t:'Inequalities',
q:[
['jensen','<i>X</i> is a positive random variable. Is E[ln <i>X</i>] ≤ ln E[<i>X</i>] always true (when both exist)? Answer yes or no.',{w:['yes']},'ln is concave, so Jensen’s inequality gives E[ln X] ≤ ln E[X].'],
['cauchy-schwarz','E[<i>X</i><sup>2</sup>] = 4 and E[<i>Y</i><sup>2</sup>] = 9. What is the largest possible value of E[<i>XY</i>]?',{n:6},'Cauchy–Schwarz: |E[XY]| ≤ √(E[X²]E[Y²]) = √36 = 6, with equality when Y = 1.5X.'],
['markov inequality,proof','Prove Markov’s inequality: if <i>X</i> ≥ 0 and <i>a</i> > 0, then P(<i>X</i> ≥ <i>a</i>) ≤ E[<i>X</i>]/<i>a</i>.',{proof:[
  'Let I be the indicator of the event X ≥ a.',
  ['Claim: aI ≤ X. If X < a, then aI = 0 ≤ X since X ≥ 0.',{n:0},'If X < a, what is aI?'],
  'If X ≥ a, then aI = a ≤ X. So aI ≤ X always.',
  'Take expectations: a E[I] ≤ E[X], and E[I] = P(X ≥ a) by the fundamental bridge.',
  'Divide by a > 0: P(X ≥ a) ≤ E[X]/a.']},
 'Chebyshev’s inequality is Markov’s applied to (X − μ)².']],
g:[
['markov inequality','Markov bound',()=>{const m=R(1,10),a=m+R(1,20);
  return{q:`<i>X</i> ≥ 0 and E[<i>X</i>] = ${m}. What upper bound does Markov’s inequality give for P(<i>X</i> ≥ ${a})? Give a fraction.`,a:F(m,a),
  ex:`P(X ≥ a) ≤ E[X]/a = ${m}/${a}${gcd(m,a)>1?' = '+fr(m,a):''}.`}}],
['chebyshev inequality','Chebyshev bound',()=>{const v=R(1,9),a=R(2,8);
  return{q:`<i>X</i> has mean μ and variance ${v}. What upper bound does Chebyshev’s inequality give for P(|<i>X</i> − μ| ≥ ${a})? Give a fraction.`,a:F(v,a*a),
  ex:`P(|X − μ| ≥ a) ≤ Var(X)/a² = ${v}/${a*a}${gcd(v,a*a)>1?' = '+fr(v,a*a):''}.`}}],
['chebyshev inequality,binomial','Chebyshev for a Binomial',()=>{const n=pick([16,20,36,40,64,100]),k0=Math.ceil(Math.sqrt(n)/2)+1,k=R(k0,k0+5);
  return{q:`<i>X</i> ~ Bin(${n}, 1/2). Use Chebyshev’s inequality to bound P(|<i>X</i> − ${n/2}| ≥ ${k}). Give a fraction.`,a:F(n,4*k*k),
  ex:`Var(X) = npq = ${n}/4. Chebyshev: P ≤ (${n}/4)/${k*k} = ${fr(n,4*k*k)}.`}}],
['jensen,variance','Jensen with a square',()=>{const m=R(1,6),v=R(1,9);
  return{q:`<i>X</i> has E[<i>X</i>] = ${m} and Var(<i>X</i>) = ${v}. Find E[<i>X</i><sup>2</sup>] − (E[<i>X</i>])<sup>2</sup>, the gap in Jensen’s inequality for <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup>.`,a:v,
  ex:`E[X²] − (E[X])² is exactly Var(X) = ${v}, which is ≥ 0 as Jensen says for the convex x².`}}]]},

{id:'10.2',t:'Law of large numbers',
q:[
['law of large numbers,exponential','<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, … are i.i.d. Expo(2). With probability 1, the sample mean <i>X̄<sub>n</sub></i> converges to what number? Give a fraction.',F(1,2),'The strong law: X̄ₙ → E[X₁] = 1/λ = 1/2.'],
['law of large numbers,independence','A fair coin has landed heads 20 times in a row. Does the law of large numbers say tails is now more likely on the next toss? Answer yes or no.',{w:['no']},'Tosses are independent. The law works by swamping the early excess with many later tosses, not by correcting it.']],
g:[
['law of large numbers,lotus','LLN for an average of powers',()=>{const k=R(1,6);
  return{q:`<i>U</i><sub>1</sub>, <i>U</i><sub>2</sub>, … are i.i.d. Unif(0, 1). With probability 1, (<i>U</i><sub>1</sub><sup>${k}</sup> + … + <i>U<sub>n</sub></i><sup>${k}</sup>)/<i>n</i> converges to what number? Give a fraction.`,a:F(1,k+1),
  ex:`The U<sub>j</sub><sup>${k}</sup> are i.i.d. with mean ∫₀¹ u<sup>${k}</sup> du = 1/${k+1}, so by the strong law the average tends to 1/${k+1}.`}}],
['chebyshev inequality,sample mean','Chebyshev for a sample mean',()=>{let v,n,e;do{v=R(1,9);n=pick([25,50,100,200,400]);e=pick([.1,.2,.5,1])}while(v/(n*e*e)>=.8);const den=n*e*e;
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. with mean μ and variance ${v}. Use Chebyshev’s inequality to bound P(|<i>X̄</i> − μ| ≥ ${e}). Give a decimal or a fraction.`,a:D(v/den),
  ex:`Var(X̄) = ${v}/${n}, so P ≤ (${v}/${n})/${e}² = ${+(v/den).toFixed(6)}. This is the idea behind the weak law.`}}],
['chebyshev inequality,law of large numbers','Sample size from Chebyshev',()=>{const v=R(1,9),e=pick([.1,.2,.5]),d=pick([.05,.1,.01]),n=Math.ceil(v/(e*e*d)-1e-9);
  return{q:`<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, … are i.i.d. with variance ${v}. What is the smallest <i>n</i> for which Chebyshev’s inequality guarantees P(|<i>X̄<sub>n</sub></i> − μ| ≥ ${e}) ≤ ${d}?`,a:n,
  ex:`Need ${v}/(n · ${e}²) ≤ ${d}, i.e. n ≥ ${v}/(${e}² · ${d}) = ${+(v/(e*e*d)).toFixed(4)}, so n = ${n}.`}}]]},

{id:'10.3',t:'Central limit theorem',
q:[
['central limit theorem,sampling,expectation','To halve the standard error of a sample mean, by what factor must the sample size be multiplied?',{n:4},'Standard error is σ/√n, so halving it needs √n to double: four times the sample.','prb-vnep56'],
['central limit theorem,uniform','<i>S</i> is the sum of 100 i.i.d. Unif(0, 1) variables. By the CLT, <i>S</i> is approximately Normal. Give its mean and variance, separated by a comma.',{l:[50,100/12],show:'50, 25/3'},'Mean 100 · 1/2 = 50 and variance 100 · 1/12 = 25/3.'],
['central limit theorem','Does the central limit theorem need the summands themselves to be Normal? Answer yes or no.',{w:['no']},'Any i.i.d. summands with finite variance will do. That is why Normal distributions are everywhere.']],
g:[
['central limit theorem,sample mean','CLT for a sample mean',()=>{const mu=R(10,50),s=R(2,10),n=pick([16,25,36,49,64,100]),z=pick([-1.5,-1,-.5,.5,1,1.5,2]),se=s/Math.sqrt(n),x=+(mu+z*se).toFixed(4),v=Phi((x-mu)/se);
  return{q:`<i>X</i><sub>1</sub>, …, <i>X</i><sub>${n}</sub> are i.i.d. with mean ${mu} and standard deviation ${s}. Use the CLT to approximate P(<i>X̄</i> ≤ ${x}) to 3 decimal places.`,a:D(v,6e-4),
  ex:`X̄ ≈ N(${mu}, (${s}/√${n})²), with standard error ${+se.toFixed(4)}. z = (${x} − ${mu})/${+se.toFixed(4)} ≈ ${M(+((x-mu)/se).toFixed(4))}, Φ(z) ≈ ${v.toFixed(4)}.`}}],
['central limit theorem,binomial,continuity correction','Normal approximation to the Binomial',()=>{const n=pick([100,64,36,144]),sd=Math.sqrt(n)/2,k=n/2+R(1,Math.round(2*sd)),v=Phi((k+.5-n/2)/sd);
  return{q:`<i>X</i> ~ Bin(${n}, 1/2). Use the Normal approximation with the continuity correction to estimate P(<i>X</i> ≤ ${k}), to 3 decimal places.`,a:D(v,6e-4),
  ex:`Mean ${n/2}, SD √(${n}/4) = ${sd}. P(X ≤ ${k}) ≈ Φ((${k} + 0.5 − ${n/2})/${sd}) = Φ(${+((k+.5-n/2)/sd).toFixed(4)}) ≈ ${v.toFixed(4)}.`}}],
['central limit theorem,sampling','Standard error',()=>{const s=R(2,30),n=pick([4,9,16,25,36,49,64,81,100]);
  return{q:`A population has standard deviation ${s}. Find the standard error of the mean of an i.i.d. sample of size ${n}. Give a fraction or a decimal.`,a:F(s,Math.sqrt(n)),
  ex:`σ/√n = ${s}/${Math.sqrt(n)}${gcd(s,Math.sqrt(n))>1?' = '+fr(s,Math.sqrt(n)):''}.`}}]]},

{id:'10.4',t:'Chi-Square and Student-t',
q:[
['chi-square','<i>Z</i><sub>1</sub>, …, <i>Z</i><sub>7</sub> are i.i.d. N(0, 1). Find E[<i>Z</i><sub>1</sub><sup>2</sup> + … + <i>Z</i><sub>7</sub><sup>2</sup>].',{n:7},'Each Zⱼ² has mean Var(Zⱼ) = 1, so the χ²₇ variable has mean 7.'],
['student-t,normal','As the degrees of freedom <i>n</i> → ∞, the Student-<i>t<sub>n</sub></i> distribution approaches which distribution? Answer in words.',{w:['normal','standard normal','the standard normal','n 0 1','gaussian']},'T = Z/√(V/n) with V ~ χ²ₙ, and V/n → 1 by the law of large numbers, so T → Z ~ N(0, 1).'],
['chi-square,sample variance','For an i.i.d. Normal sample of size 10 with variance σ<sup>2</sup>, (<i>n</i> − 1)<i>S</i><sup>2</sup>/σ<sup>2</sup> has a χ<sup>2</sup> distribution. How many degrees of freedom?',{n:9},'n − 1 = 9: one degree of freedom is used up by estimating the mean with X̄.'],
['student-t,variance','The Student-<i>t<sub>n</sub></i> distribution has variance <i>n</i>/(<i>n</i> − 2) for <i>n</i> > 2. Find the variance of <i>t</i><sub>5</sub>. Give a fraction.',F(5,3),'5/(5 − 2) = 5/3, more than 1: the t has heavier tails than N(0, 1).']],
g:[
['chi-square,variance','Variance of a Chi-Square',()=>{const n=R(1,30);
  return{q:`<i>V</i> ~ χ<sup>2</sup><sub>${n}</sub>. Find Var(<i>V</i>).`,a:2*n,
  ex:`V is a sum of ${n} i.i.d. Z², each with variance E[Z⁴] − 1 = 3 − 1 = 2, so Var(V) = ${2*n}.`}}],
['chi-square,normal','Square of a standard Normal',()=>{const c=pick([1,4,9]),v=2*Phi(Math.sqrt(c))-1;
  return{q:`<i>Z</i> ~ N(0, 1), so <i>Z</i><sup>2</sup> ~ χ<sup>2</sup><sub>1</sub>. Find P(<i>Z</i><sup>2</sup> ≤ ${c}) to 3 decimal places.`,a:D(v,6e-4),
  ex:`Z² ≤ ${c} exactly when |Z| ≤ ${Math.sqrt(c)}: 2Φ(${Math.sqrt(c)}) − 1 ≈ ${v.toFixed(4)}.`}}]]});

// ---- Statistics (OpenStax Introductory Statistics 2e) ----
const Z={90:1.645,95:1.96,99:2.576};
const TT={4:2.776,9:2.262,14:2.145,15:2.131,19:2.093,24:2.064,29:2.045};
SECS.push(
{id:'S8.1',t:'A single population mean using the normal distribution',
q:[
['confidence intervals','A 95% confidence interval for a mean is (10.2, 12.8). Give the point estimate and the margin of error, separated by a comma.',{l:[11.5,1.3]},'The interval is x̄ ± EBM: the midpoint (10.2 + 12.8)/2 = 11.5 and half the width, 1.3.'],
['confidence intervals,confidence level','With the sample size and σ fixed, raising the confidence level from 90% to 95% makes the interval wider or narrower? Answer wider or narrower.',{w:['wider']},'z rises from 1.645 to 1.96, so the margin zσ/√n grows: more confidence costs precision.']],
g:[
['confidence intervals,normal','Confidence interval with σ known',()=>{const cl=pick([90,95,99]),z=Z[cl],n=pick([16,25,36,49,64,100]),s=R(2,15),xb=R(20,90)+R(0,9)/10,e=z*s/Math.sqrt(n);
  return{q:`A sample of ${n} has mean ${xb}. The population standard deviation is known to be ${s}. Find the ${cl}% confidence interval for μ (use <i>z</i> = ${z}). Give the two endpoints to 2 decimal places, separated by a comma.`,a:{l:[xb-e,xb+e],tol:.006,show:`${(xb-e).toFixed(2)}, ${(xb+e).toFixed(2)}`},
  ex:`EBM = z σ/√n = ${z} · ${s}/${Math.sqrt(n)} = ${e.toFixed(4)}. Interval: ${xb} ± ${e.toFixed(4)}.`}}],
['confidence intervals,margin of error','Margin of error',()=>{const cl=pick([90,95,99]),z=Z[cl],n=pick([9,16,25,36,64,81,100]),s=R(2,20),e=z*s/Math.sqrt(n);
  return{q:`σ = ${s} and <i>n</i> = ${n}. Find the margin of error (EBM) of a ${cl}% confidence interval for μ (use <i>z</i> = ${z}), to 3 decimal places.`,a:D(e,6e-4),
  ex:`EBM = ${z} · ${s}/√${n} = ${e.toFixed(4)}.`}}],
['confidence intervals,sample size','Sample size for a margin of error',()=>{const cl=pick([90,95,99]),z=Z[cl],s=R(3,20),E=pick([1,2,.5,1.5]),n=Math.ceil((z*s/E)**2-1e-9);
  return{q:`σ = ${s}. What is the smallest sample size giving a ${cl}% confidence interval for μ with margin of error at most ${E} (use <i>z</i> = ${z})?`,a:n,
  ex:`n = (zσ/EBM)² = (${z} · ${s}/${E})² = ${((z*s/E)**2).toFixed(3)}, rounded up to ${n}.`}}]]},

{id:'S8.2',t:'A single population mean using the Student t distribution',
q:[
['student-t,degrees of freedom','A sample of size 16 is used for a <i>t</i> confidence interval for μ. How many degrees of freedom does the <i>t</i> distribution have?',{n:15},'df = n − 1 = 15.'],
['student-t,confidence intervals','For the same sample, is a <i>t</i> interval with <i>s</i> in place of σ wider or narrower than the <i>z</i> interval with σ = <i>s</i>? Answer wider or narrower.',{w:['wider']},'t* exceeds z* for the same confidence level, allowing for the extra uncertainty of estimating σ by s.']],
g:[
['student-t,confidence intervals','Confidence interval with t',()=>{const df=pick([4,9,15,24]),n=df+1,t=TT[df],s=R(2,12),xb=R(20,90)+R(0,9)/10,e=t*s/Math.sqrt(n);
  return{q:`A sample of ${n} has mean ${xb} and standard deviation <i>s</i> = ${s}. Find the 95% <i>t</i> confidence interval for μ, using <i>t</i>* = ${t} for ${df} degrees of freedom. Give the endpoints to 2 decimal places, separated by a comma.`,a:{l:[xb-e,xb+e],tol:.006,show:`${(xb-e).toFixed(2)}, ${(xb+e).toFixed(2)}`},
  ex:`EBM = t* s/√n = ${t} · ${s}/√${n} = ${e.toFixed(4)}. Interval: ${xb} ± ${e.toFixed(4)}.`}}],
['student-t,margin of error','Margin of error with t',()=>{const df=pick([9,15,24]),n=df+1,t=TT[df],s=R(2,20),e=t*s/Math.sqrt(n);
  return{q:`<i>n</i> = ${n} and <i>s</i> = ${s}. Find the margin of error of a 95% <i>t</i> interval for μ, using <i>t</i>* = ${t}, to 3 decimal places.`,a:D(e,6e-4),
  ex:`EBM = ${t} · ${s}/√${n} = ${e.toFixed(4)}.`}}],
['student-t,sampling','Standard error from data',()=>{const n=R(4,6),x=Array.from({length:n},()=>R(1,12)),m=x.reduce((a,b)=>a+b,0)/n,s=Math.sqrt(x.reduce((a,b)=>a+(b-m)**2,0)/(n-1)),se=s/Math.sqrt(n);
  return{q:`Data: ${x.join(', ')}. Find the estimated standard error of the mean, <i>s</i>/√<i>n</i>, to 3 decimal places.`,a:D(se,6e-4),
  ex:`x̄ = ${+m.toFixed(4)}, s = ${s.toFixed(4)} (dividing by n − 1 = ${n-1}), so s/√${n} = ${se.toFixed(4)}.`}}]]},

{id:'S8.3',t:'A population proportion',
q:[
['proportions,plus-four','In a sample of 20, 3 have a trait. The plus-four method adds 2 successes and 2 failures before estimating. Find the adjusted estimate of <i>p</i>. Give a fraction.',F(5,24),'(3 + 2)/(20 + 4) = 5/24 ≈ 0.208.'],
['proportions,margin of error','With the same sample size and confidence level, which sample proportion gives the largest margin of error? Give the number between 0 and 1.',D(.5),'EBP = z√(p′(1 − p′)/n), and p′(1 − p′) is largest at p′ = 0.5. That is why 0.5 is the conservative choice when planning n.']],
g:[
['proportions,confidence intervals','Confidence interval for a proportion',()=>{const cl=pick([90,95,99]),z=Z[cl],n=pick([100,200,400,500,1000]),x=R(Math.round(n*.15),Math.round(n*.85)),p=x/n,e=z*Math.sqrt(p*(1-p)/n);
  return{q:`In a random sample of ${n}, ${x} say yes. Find the ${cl}% confidence interval for the population proportion (use <i>z</i> = ${z}). Give the endpoints to 3 decimal places, separated by a comma.`,a:{l:[p-e,p+e],tol:6e-4,show:`${(p-e).toFixed(3)}, ${(p+e).toFixed(3)}`},
  ex:`p′ = ${x}/${n} = ${p}. EBP = ${z}√(${p} · ${+(1-p).toFixed(4)}/${n}) = ${e.toFixed(4)}. Interval: ${p} ± ${e.toFixed(4)}.`}}],
['proportions,sample size','Sample size for a proportion',()=>{const cl=pick([90,95,99]),z=Z[cl],E=pick([.01,.02,.03,.04,.05]),n=Math.ceil(z*z*.25/(E*E)-1e-9);
  return{q:`With no prior estimate (use <i>p</i>′ = 0.5), what is the smallest sample size for a ${cl}% confidence interval for a proportion with margin of error at most ${E} (use <i>z</i> = ${z})?`,a:n,
  ex:`n = z² p′q′/EBP² = ${z}² · 0.25/${E}² = ${(z*z*.25/(E*E)).toFixed(3)}, rounded up to ${n}.`}}],
['proportions','Point estimate of a proportion',()=>{const n=R(40,500),x=R(5,n-5);
  return{q:`In a sample of ${n}, ${x} have a property. Find the point estimate <i>p</i>′ of the population proportion. Give a fraction or a decimal.`,a:F(x,n),
  ex:`p′ = x/n = ${x}/${n}${gcd(x,n)>1?' = '+fr(x,n):''} ≈ ${(x/n).toFixed(4)}.`}}]]},

{id:'S9.2',t:'Outcomes and the Type I and Type II errors',
q:[
['type i error,significance level','The probability of a Type I error, set in advance, is named by which Greek letter? Type its name.',{w:['alpha']},'α is the significance level: the chance of rejecting H₀ when H₀ is true.'],
['power,type ii error','A test has β = 0.2, the probability of a Type II error. Find its power.',D(.8),'Power = 1 − β = 0.8, the chance of rejecting H₀ when it is false.'],
['type i error','H₀: the patient is healthy. A doctor concludes the patient is ill when the patient is in fact healthy. Is this a Type 1 or a Type 2 error? Give the number.',{n:1},'Rejecting a true H₀ is a Type I error.'],
['type ii error','H₀: the bridge is safe. Engineers fail to reject H₀ although the bridge is unsafe. Is this a Type 1 or a Type 2 error? Give the number.',{n:2},'Failing to reject a false H₀ is a Type II error.'],
['type ii error,significance level','With the sample size fixed, if α is made smaller, does β increase or decrease? Answer increase or decrease.',{w:['increase','increases']},'A stricter rejection rule rejects less often, including when H₀ is false, so Type II errors become more likely.']],
g:[
['type i error,binomial','Type I error of a coin test',()=>{const n=R(6,12),c=R(Math.ceil(n*.7),n);let s=0;for(let k=c;k<=n;k++)s+=C(n,k);
  return{q:`To test H₀: a coin is fair, it is tossed ${n} times and H₀ is rejected if there are at least ${c} heads. Find α, the probability of a Type I error. Give a fraction.`,a:F(s,2**n),
  ex:`Under H₀, X ~ Bin(${n}, 1/2): P(X ≥ ${c}) = (${Array.from({length:n-c+1},(_,i)=>C(n,c+i)).join(' + ')})/2<sup>${n}</sup> = ${fr(s,2**n)}.`}}],
['type ii error,binomial','Type II error of a coin test',()=>{const n=R(5,8),c=R(Math.ceil(n*.7),n),b=pick([3,4]),a=b-1;let s=0;for(let k=0;k<c;k++)s+=C(n,k)*a**k*(b-a)**(n-k);
  return{q:`The hypothesis H₀ that a coin is fair is rejected if ${n} tosses give at least ${c} heads. In fact the coin lands heads with probability ${fr(a,b)}. Find β, the probability of a Type II error. Give a fraction.`,a:F(s,b**n),
  ex:`A Type II error is not rejecting: P(X ≤ ${c-1}) for X ~ Bin(${n}, ${fr(a,b)}) = ${fr(s,b**n)}.`}}]]},

{id:'S9.4',t:'Rare events, the sample, and the decision and conclusion',
q:[
['p-value,hypothesis testing,conditional probability','A p-value of 0.03 is the probability of data at least this extreme, computed assuming which hypothesis is true? Answer in words.',{w:['the null hypothesis','null hypothesis','null','h0','the null','h 0']},'It is a probability of data given the null hypothesis, not of the hypothesis given the data. So it is not a 3% chance that H₀ is true.','prb-131i57f'],
['hypothesis testing,alternative hypothesis','A test asks whether a mean is more than 50. The alternative hypothesis is μ ? 50. Answer greater, less or not equal.',{w:['greater','greater than','more','more than']},'The claim to find evidence for goes in Hₐ: μ > 50, a right-tailed test. H₀ is μ = 50 (or μ ≤ 50).'],
['hypothesis testing,confidence intervals','A 95% confidence interval for μ is (48.1, 53.6). At α = 0.05, a two-sided test of H₀: μ = 55 would reject or not reject H₀? Answer reject or do not reject.',{w:['reject','reject h0','reject the null']},'55 lies outside the 95% interval, so a two-sided test at the 5% level rejects it. The interval holds exactly the values that are not rejected.']],
g:[
['hypothesis testing,p-value','Decision from a p-value',()=>{const a=pick([.01,.05,.1]),p=pick([.001,.004,.02,.03,.04,.06,.08,.12,.3]),rej=p<a;
  return{q:`A hypothesis test at significance level α = ${a} gives a p-value of ${p}. Should H₀ be rejected? Answer reject or do not reject.`,a:{w:rej?['reject','reject h0','reject the null']:['do not reject','fail to reject','dont reject','don t reject','do not reject h0','not reject']},
  ex:rej?`p = ${p} < α = ${a}: the data are rare enough under H₀, so reject it.`:`p = ${p} ≥ α = ${a}: not rare enough under H₀, so do not reject it (which is not the same as accepting it).`}}],
['hypothesis testing,test statistic,normal','z test statistic',()=>{const mu0=R(20,80),s=R(3,15),n=pick([16,25,36,49,64,100]),z=R(-25,25)/10,xb=+(mu0+z*s/Math.sqrt(n)).toFixed(2),zz=(xb-mu0)/(s/Math.sqrt(n));
  return{q:`H₀: μ = ${mu0}, with σ = ${s} known. A sample of ${n} has mean ${xb}. Find the test statistic <i>z</i> = (<i>x̄</i> − μ₀)/(σ/√<i>n</i>), to 2 decimal places.`,a:D(zz,.006),
  ex:`σ/√n = ${s}/${Math.sqrt(n)} = ${+(s/Math.sqrt(n)).toFixed(4)}, so z = (${xb} − ${mu0})/${+(s/Math.sqrt(n)).toFixed(4)} = ${M(zz.toFixed(3))}.`}}],
['p-value,normal,hypothesis testing','p-value of a z test',()=>{const z=pick([1.2,1.5,1.8,2,2.2,2.5,2.8,3]),two=R(0,1),v=two?2*(1-Phi(z)):1-Phi(z);
  return{q:`A z test gives <i>z</i> = ${z}. Find the ${two?'two-sided':'one-sided (right-tailed)'} p-value, to 4 decimal places.`,a:D(v,1.2e-4),
  ex:`${two?'2(1 − Φ('+z+'))':'1 − Φ('+z+')'} ≈ ${v.toFixed(5)}.`}}]]});
// ---- Final exam: none of these appear in a quiz ----
const FIN={q:[
['naive probability,card hands,binomial coefficients','Five cards are dealt. Find the probability that all five share one suit (straight flushes included). Give a fraction or a decimal.',F(5148,2598960),'Choose the suit (4 ways) and 5 of its 13 cards: 4 · C(13,5) = 5148 of the C(52,5) = 2,598,960 hands, about 0.00198.'],
['naive probability,complements','A 4-digit PIN is chosen uniformly from 0000 to 9999. Find the probability that it contains at least one 7. Give a fraction or a decimal.',F(3439,10000),'No 7 anywhere: (9/10)<sup>4</sup> = 6561/10000. The complement is 3439/10000.'],
['story proofs,binomial coefficients,proof','Prove by a story that Σ<sub><i>k</i>=0</sub><sup><i>n</i></sup> <i>k</i> C(<i>n</i>, <i>k</i>) = <i>n</i> · 2<sup><i>n</i>−1</sup>.',{proof:[
  'Count the ways to choose, from n people, a committee of any size together with a chair who is on it.',
  'By size: a committee of k people can be chosen in C(n, k) ways and its chair in k ways, giving Σ k C(n, k).',
  ['Chair first: n ways. Then each of the others is in or out of the committee.',{e:'n-1',v:'n',show:'<i>n</i> − 1'},'After the chair is chosen, how many people are left to decide on? Give an expression in n.'],
  ['Each of those n − 1 people has 2 choices, so 2<sup>n−1</sup> committees for each chair, n · 2<sup>n−1</sup> in all.',{n:2},'How many choices does each remaining person have?'],
  'Both count the same pairs (committee, chair), so the two expressions are equal.']},
 'This is the team-captain idea with every team size at once.'],
['bayes rule,law of total probability','Three coins are in a bag: a fair coin, a two-headed coin, and a coin that lands heads with probability 1/4. One is drawn at random and tossed, and it lands heads. Find the probability that it is the two-headed coin. Give a fraction.',F(4,7),'P(H) = (1/2 + 1 + 1/4)/3 = 7/12. P(two-headed and H) = 1/3. Ratio: (1/3)/(7/12) = 4/7.'],
['conditional probability','Two fair dice show different numbers. Given this, find the probability that their sum is 7. Give a fraction.',F(1,5),'30 ordered outcomes have different numbers, and all 6 outcomes summing to 7 are among them: 6/30 = 1/5.'],
['first-step analysis,conditional probability','Two players take turns rolling a fair die, and the first to roll a six wins. Find the probability that the player who rolls first wins. Give a fraction.',F(6,11),'Let p be the answer. The first player wins at once with 1/6, or both miss (25/36) and the game restarts: p = 1/6 + (25/36)p, so p = 6/11.'],
['binomial,complements','A fair die is rolled 5 times. Find the probability of at least two sixes. Give a fraction.',F(1526,7776),'1 − P(0) − P(1) = 1 − 3125/7776 − 5 · 625/7776 = 1526/7776 = 763/3888.'],
['hypergeometric','A committee of 5 is chosen at random from 6 women and 4 men. Find the probability that women are a majority on it. Give a fraction.',F(31,42),'P(at least 3 women) = (C(6,3)C(4,2) + C(6,4)C(4,1) + C(6,5))/C(10,5) = (120 + 60 + 6)/252 = 31/42.'],
['cdf,independence,pmf','Three fair dice are rolled. Find the probability that the smallest number shown is exactly 2. Give a fraction.',F(61,216),'P(min = 2) = P(min ≥ 2) − P(min ≥ 3) = (5/6)³ − (4/6)³ = (125 − 64)/216 = 61/216.'],
['indicator random variables,linearity','5 men and 5 women stand in a line in random order. Find the expected number of adjacent pairs consisting of a man and a woman.',{n:5},'Each of the 9 adjacent pairs is mixed with probability 2 · (5/10)(5/9) = 5/9. By linearity: 9 · 5/9 = 5.'],
['geometric,expectation','A fair die is rolled until a six appears. Counting the roll of the six, find the expected number of rolls.',{n:6},'The number of failures is Geom(1/6) with mean 5; add the final roll: 6 (the First Success distribution, mean 1/p).'],
['negative binomial,expectation,linearity','A fair die is rolled until the third six appears. Counting every roll, find the expected number of rolls.',{n:18},'The total is a sum of three First Success(1/6) waiting times, each with mean 6: 18.'],
['poisson,complements','Typing errors per page are Pois(0.5). Find the probability of at least two errors on a page, to 4 decimal places.',D(1-Math.exp(-.5)*1.5,6e-5),'1 − e<sup>−0.5</sup>(1 + 0.5) ≈ 0.0902.'],
['lotus,poisson','<i>X</i> ~ Pois(2). Find E[1/(<i>X</i> + 1)], to 4 decimal places.',D((1-Math.exp(-2))/2,6e-5),'LOTUS: Σ e<sup>−2</sup>2<sup>k</sup>/(k + 1)! = (e<sup>−2</sup>/2) Σ 2<sup>k+1</sup>/(k + 1)! = (e<sup>−2</sup>/2)(e<sup>2</sup> − 1) = (1 − e<sup>−2</sup>)/2 ≈ 0.4323.'],
['normal,standardizing,symmetry','Heights are N(170, 10<sup>2</sup>) in cm. Find the probability that a height is more than 15 cm from 170, to 3 decimal places.',D(2*(1-Phi(1.5)),6e-4),'P(|Z| > 1.5) = 2(1 − Φ(1.5)) ≈ 0.134.'],
['exponential,memorylessness','A machine’s lifetime is Exponential with mean 10 years. A machine has already run for 5 years. Find its expected total lifetime, in years.',{n:15},'By memorylessness the remaining life is again Exponential with mean 10, so the expected total is 5 + 10 = 15.'],
['universality of the uniform','A Pareto distribution has CDF <i>F</i>(<i>x</i>) = 1 − <i>x</i><sup>−2</sup> for <i>x</i> ≥ 1. To simulate it from <i>U</i> ~ Unif(0, 1), give <i>F</i><sup>−1</sup>(<i>u</i>) as an expression in <i>u</i>.',{e:'1/sqrt(1-u)',v:'u',d:[.05,.95],show:'1/√(1 − <i>u</i>)'},'Solve u = 1 − x<sup>−2</sup>: x<sup>−2</sup> = 1 − u, so x = (1 − u)<sup>−1/2</sup>.'],
['poisson process,poisson','Arrivals form a Poisson process with rate 2 per hour. Find the probability that the second arrival comes after time 1 (hour), to 4 decimal places.',D(3*Math.exp(-2),6e-5),'T₂ > 1 exactly when there are at most 1 arrivals in [0, 1]: e<sup>−2</sup>(1 + 2) = 3e<sup>−2</sup> ≈ 0.4060.'],
['mgf,moments,gamma','<i>X</i> has MGF (1 − <i>t</i>)<sup>−3</sup> for <i>t</i> < 1. Find E[<i>X</i><sup>2</sup>].',{n:12},'M′(t) = 3(1 − t)<sup>−4</sup>, M″(t) = 12(1 − t)<sup>−5</sup>, so E[X²] = M″(0) = 12. (It is Gamma(3, 1): mean 3, variance 3.)'],
['sample variance,unbiasedness','Eight measurements are 2, 4, 4, 4, 5, 5, 7, 9. Find the unbiased estimate of the population variance. Give a fraction.',F(32,7),'The mean is 5, the squared deviations add to 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32, and dividing by n − 1 = 7 gives 32/7.'],
['mgf,exponential,independence','<i>X</i> and <i>Y</i> are i.i.d. Expo(1). Find the MGF of <i>X</i> + <i>Y</i> at <i>t</i> = 1/2.',{n:4},'Each has MGF 1/(1 − t), so the sum has 1/(1 − t)², which is 4 at t = 1/2.'],
['covariance,correlation,variance','Var(<i>X</i>) = 4, Var(<i>Y</i>) = 9 and Corr(<i>X</i>, <i>Y</i>) = 0.5. Find Var(<i>X</i> − <i>Y</i>).',{n:7},'Cov = 0.5 · 2 · 3 = 3, so Var(X − Y) = 4 + 9 − 2 · 3 = 7.'],
['multinomial,correlation,covariance','(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, <i>X</i><sub>3</sub>) ~ Mult<sub>3</sub>(<i>n</i>, (1/2, 1/3, 1/6)). Find Corr(<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>) to 4 decimal places (it does not depend on <i>n</i>).',D(-Math.SQRT1_2,6e-5),'Cov = −n(1/2)(1/3) = −n/6; Var(X₁) = n/4, Var(X₂) = 2n/9. Corr = (−n/6)/√(n/4 · 2n/9) = −1/√2 ≈ −0.7071.'],
['multivariate normal,independence','<i>X</i> and <i>Y</i> are i.i.d. N(0, 1). Find P(<i>X</i> + <i>Y</i> > 0 and <i>X</i> − <i>Y</i> > 0). Give a fraction.',F(1,4),'X + Y and X − Y are jointly Normal with covariance Var(X) − Var(Y) = 0, so they are independent, each positive with probability 1/2.'],
['chebyshev inequality','<i>X</i> has mean 50 and standard deviation 5. What lower bound does Chebyshev’s inequality give for P(40 < <i>X</i> < 60)? Give a fraction.',F(3,4),'P(|X − 50| ≥ 10) ≤ 25/100 = 1/4, so P(40 < X < 60) ≥ 3/4.'],
['chebyshev inequality,markov inequality,proof','Prove Chebyshev’s inequality from Markov’s: if <i>X</i> has mean μ and variance σ<sup>2</sup>, then P(|<i>X</i> − μ| ≥ <i>a</i>) ≤ σ<sup>2</sup>/<i>a</i><sup>2</sup> for <i>a</i> > 0.',{proof:[
  'The event |X − μ| ≥ a is the same as (X − μ)<sup>2</sup> ≥ a<sup>2</sup>.',
  '(X − μ)<sup>2</sup> is a nonnegative random variable, so Markov’s inequality applies to it.',
  ['Markov: P((X − μ)<sup>2</sup> ≥ a<sup>2</sup>) ≤ E[(X − μ)<sup>2</sup>]/a<sup>2</sup>, and E[(X − μ)<sup>2</sup>] = σ<sup>2</sup>. Writing s for σ, the bound is s<sup>2</sup>/a<sup>2</sup>.',{e:'s^2/a^2',v:'s,a',d:[.5,3],show:'σ<sup>2</sup>/<i>a</i><sup>2</sup>'},'What bound does Markov give? Write s for σ.'],
  'So P(|X − μ| ≥ a) ≤ σ<sup>2</sup>/a<sup>2</sup>.']},
 'Applying Markov to a well-chosen nonnegative function of X is a general method; Chernoff uses e<sup>tX</sup>.'],
['central limit theorem,binomial,continuity correction','A fair die is rolled 180 times. Use the Normal approximation with the continuity correction to estimate the probability of at least 40 sixes, to 3 decimal places.',D(1-Phi(1.9),6e-4),'X ~ Bin(180, 1/6): mean 30, SD √(180 · 1/6 · 5/6) = 5. P(X ≥ 40) ≈ P(Z ≥ (39.5 − 30)/5 = 1.9) ≈ 0.029.'],
['law of large numbers,lotus,exponential','<i>X</i><sub>1</sub>, <i>X</i><sub>2</sub>, … are i.i.d. Expo(1). With probability 1, (<i>X</i><sub>1</sub><sup>2</sup> + … + <i>X<sub>n</sub></i><sup>2</sup>)/<i>n</i> tends to what number?',{n:2},'By the strong law, the average tends to E[X²] = Var(X) + (E[X])² = 1 + 1 = 2.'],
['student-t,chi-square,degrees of freedom','<i>Z</i> ~ N(0, 1) and <i>V</i> ~ χ<sup>2</sup><sub>4</sub> are independent. <i>Z</i>/√(<i>V</i>/4) has a Student-<i>t</i> distribution. With how many degrees of freedom?',{n:4},'By definition Z/√(V/n) ~ tₙ when V ~ χ²ₙ, here n = 4.'],
['confidence intervals,proportions,hypothesis testing','A poll of 1000 people finds 520 in favour. Does the 95% confidence interval for the proportion (z = 1.96) contain 0.5? Answer yes or no.',{w:['yes']},'EBP = 1.96√(0.52 · 0.48/1000) ≈ 0.031, so the interval is about (0.489, 0.551), which contains 0.5.'],
['hypothesis testing,p-value,test statistic','H₀: μ = 100 with σ = 15 known. A sample of 36 has mean 104.5. Find the two-sided p-value, to 3 decimal places.',D(2*(1-Phi(1.8)),6e-4),'z = (104.5 − 100)/(15/6) = 1.8, and 2(1 − Φ(1.8)) ≈ 0.072.'],
['power,type ii error,binomial','A test of H₀: p = 1/2 for a coin rejects H₀ only if 4 tosses are all heads. The coin in fact has p = 3/4. Find the power of the test. Give a fraction.',F(81,256),'Power = P(reject | p = 3/4) = (3/4)<sup>4</sup> = 81/256.']],
g:[
['stars and bars,binomial coefficients','Counting integer solutions',()=>{const k=R(3,6),s=R(5,15);
  return{q:`How many solutions are there to <i>x</i><sub>1</sub> + … + <i>x</i><sub>${k}</sub> = ${s} in nonnegative integers?`,a:C(s+k-1,k-1),
  ex:`Stars and bars: ${s} stars and ${k-1} bars, C(${s+k-1}, ${k-1}) = ${C(s+k-1,k-1)}.`}}],
['independence,complements','Reliability of a system',()=>{const a=R(6,9),b=R(5,9),c=R(5,9),v=a/10*(1-(1-b/10)*(1-c/10));
  return{q:`A system works if component 1 works and at least one of components 2 and 3 works. The components work independently with probabilities ${a/10}, ${b/10} and ${c/10}. Find the probability that the system works, to 4 decimal places.`,a:D(v,6e-5),
  ex:`${a/10} · (1 − ${+(1-b/10).toFixed(1)} · ${+(1-c/10).toFixed(1)}) = ${+v.toFixed(5)}.`}}]]};
course('prb',{fresh:1,chs:{1:'Probability and counting',2:'Conditional probability',3:'Random variables and their distributions',4:'Expectation',5:'Continuous random variables',6:'Moments',7:'Joint distributions',10:'Inequalities and limit theorems',S8:'Statistics: confidence intervals (OpenStax ch. 8)',S9:'Statistics: hypothesis tests (OpenStax ch. 9)'},secs:SECS,fin:FIN});}
