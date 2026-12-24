// Proof and sets, by the sections of Hammack, Book of Proof (third edition), Parts I–III, with the parts of
// chapters 12 (functions) and 14 (cardinality) that the module covers. ℕ = {1, 2, 3, …}, as in the book.
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const S=x=>String(x).replace(/-/g,'−'),pk=a=>a[R(0,a.length-1)];
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const P=(n,k)=>{let r=1;for(let i=0;i<k;i++)r*=n-i;return r},F=n=>n<2?1:n*F(n-1);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const rg=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const pickK=(arr,k)=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k).sort((x,y)=>x-y)};
const st=a=>'{'+a.map(S).join(', ')+'}',TF=b=>({w:[b?'true':'false']}),YN=b=>({w:[b?'yes':'no']});
const mpow=(a,k,n)=>{let r=1;a=((a%n)+n)%n;for(let i=0;i<k;i++)r=r*a%n;return r};
const I=s=>s.replace(/\b([PQR])\b/g,'<i>$1</i>'),imp=(a,b)=>!a||b,ROWS=[];
for(const p of[1,0])for(const q of[1,0])for(const r of[1,0])ROWS.push([!!p,!!q,!!r]);
// ---- Chapter 1: Sets ----
SECS.push(
{id:'1.1',t:'Introduction to sets',
q:[
['set notation','How many elements does the set {1, {1}, {1, 2}, ∅} have?',{n:4},'Its elements are 1, {1}, {1, 2} and ∅. A set that is an element counts once, however many elements it has itself.'],
['set notation','How many elements does {∅, {∅}, {∅, {∅}}} have?',{n:3},'Three different sets are listed: ∅, {∅} and {∅, {∅}}.'],
['set-builder notation','List the elements of {2<i>n</i> + 1 : <i>n</i> ∈ ℤ, −2 ≤ <i>n</i> ≤ 2}, separated by commas.',{l:[-3,-1,1,3,5],set:1},'n = −2, −1, 0, 1, 2 give −3, −1, 1, 3, 5.'],
['set notation','Is ∅ equal to {∅}? Answer yes or no.',YN(0),'∅ has no elements. {∅} has one element, namely the empty set.'],
['set-builder notation,cardinality of sets','Find |{<i>x</i> ∈ ℤ : <i>x</i><sup>2</sup> < 10}|.',{n:7},'x² < 10 for x = −3, −2, …, 3: seven integers.']],
g:[
['set-builder notation,cardinality of sets','Count the multiples in a range',()=>{const k=R(3,9),a=R(-30,10),b=a+R(20,60),L=rg(a,b).filter(x=>x%k===0);
  return{q:`Find |{<i>n</i> ∈ ℤ : ${S(a)} ≤ <i>n</i> ≤ ${b} and ${k} divides <i>n</i>}|.`,a:L.length,ex:`The multiples of ${k} in the range run from ${S(L[0])} to ${S(L.at(-1))} in steps of ${k}: (${S(L.at(-1))} − ${S(L[0])})/${k} + 1 = ${L.length}.`.replace('− −','+ ')}}]]},

{id:'1.2',t:'The Cartesian product',
q:[
['cartesian product','Is (1, 3) an element of {1, 2} × {3, 4}? Answer yes or no.',YN(1),'The first coordinate 1 is in {1, 2} and the second, 3, is in {3, 4}.'],
['cartesian product','Is (3, 1) an element of {1, 2} × {3, 4}? Answer yes or no.',YN(0),'Order matters. The first coordinate must come from {1, 2}, and 3 does not.'],
['cartesian product,cardinality of sets','Find |{1, 2, 3} × ∅|.',{n:0},'A pair needs a second coordinate from ∅, and there is none.'],
['cartesian product','Let <i>A</i> = {1, 2, 3, 4, 5}. How many elements (<i>x</i>, <i>y</i>) of <i>A</i> × <i>A</i> have <i>x</i> < <i>y</i>?',{n:10},'Of the 25 pairs, 5 have x = y. The other 20 split evenly between x < y and x > y.']],
g:[
['cartesian product,cardinality of sets','Size of a product of sets',()=>{const a=R(2,6),b=R(2,6),c=R(2,5),t=R(0,1);
  return t?{q:`|<i>A</i>| = ${a}, |<i>B</i>| = ${b} and |<i>C</i>| = ${c}. Find |<i>A</i> × <i>B</i> × <i>C</i>|.`,a:a*b*c,ex:`|A × B × C| = |A| · |B| · |C| = ${a} · ${b} · ${c} = ${a*b*c}.`}
  :{q:`|<i>A</i>| = ${a} and |<i>B</i>| = ${b}. Find |<i>A</i> × <i>B</i>| + |<i>B</i> × <i>B</i>|.`,a:a*b+b*b,ex:`${a} · ${b} + ${b} · ${b} = ${a*b} + ${b*b} = ${a*b+b*b}.`}}],
['cartesian product','Pairs with a given sum',()=>{const n=R(4,8),s=R(3,2*n-1),lo=Math.max(1,s-n),hi=Math.min(n,s-1);
  return{q:`How many elements (<i>x</i>, <i>y</i>) of {1, 2, …, ${n}} × {1, 2, …, ${n}} satisfy <i>x</i> + <i>y</i> = ${s}?`,a:hi-lo+1,ex:`x can be ${lo} to ${hi}, and then y = ${s} − x is between 1 and ${n}: ${hi-lo+1} pairs.`}}]]},

{id:'1.3',t:'Subsets',
q:[
['subsets,set notation','Is {1} a subset of {{1}, {2}}? Answer yes or no.',YN(0),'{1} ⊆ X needs 1 ∈ X. The elements of {{1}, {2}} are the sets {1} and {2}, not the number 1.'],
['subsets,set notation','Is {1} an element of {{1}, {2}}? Answer yes or no.',YN(1),'{1} is one of the two listed elements.'],
['subsets','Is ∅ a subset of every set? Answer yes or no.',YN(1),'∅ ⊆ A says that every element of ∅ is in A, which is true because ∅ has no elements to check.'],
['subsets,cardinality of sets','How many subsets of {<i>a</i>, <i>b</i>, <i>c</i>, <i>d</i>, <i>f</i>, <i>g</i>} contain <i>a</i> but not <i>b</i>?',{n:16},'a is in, b is out, and each of the other 4 elements is in or out freely: 2⁴ = 16.']],
g:[
['subsets,cardinality of sets','Proper subsets',()=>{const n=R(3,8);return{q:`How many proper subsets does a set with ${n} elements have? (A proper subset is any subset other than the set itself.)`,a:2**n-1,ex:`There are 2<sup>${n}</sup> = ${2**n} subsets. Leave out the set itself: ${2**n-1}.`}}],
['subsets','Subsets containing a given set',()=>{const n=R(5,9),k=R(1,3),T=['{1}','{1, 2}','{1, 2, 3}'][k-1];
  return{q:`How many subsets <i>X</i> of {1, 2, …, ${n}} satisfy ${T} ⊆ <i>X</i>?`,a:2**(n-k),ex:`The ${k} element${k>1?'s':''} of ${T} must be in X; the other ${n-k} are free: 2<sup>${n-k}</sup> = ${2**(n-k)}.`}}]]},

{id:'1.4',t:'Power sets',
q:[
['power sets','Find |𝒫(𝒫(∅))|.',{n:2},'𝒫(∅) = {∅} has one element, so its power set has 2¹ = 2 elements: ∅ and {∅}.'],
['power sets','Find |𝒫({1, {1, 2}})|.',{n:4},'The set has two elements, 1 and {1, 2}, so it has 2² = 4 subsets.'],
['power sets,subsets','Is ∅ an element of 𝒫(<i>A</i>) for every set <i>A</i>? Answer yes or no.',YN(1),'∅ ⊆ A for every A, so ∅ ∈ 𝒫(A).'],
['power sets,cartesian product','Let <i>A</i> = {1, 2}. Find |𝒫(<i>A</i> × <i>A</i>)|.',{n:16},'A × A has 4 pairs, so it has 2⁴ = 16 subsets.']],
g:[
['power sets,cardinality of sets','How many subsets',()=>{let n=R(4,9);return{q:`A set has ${n} elements. How many subsets does it have?`,a:2**n,ex:`Each element is in or out: 2<sup>${n}</sup> = ${2**n}.`}}],
['power sets,cartesian product','Power set of a product',()=>{const a=R(1,3),b=R(1,3);return{q:`|<i>A</i>| = ${a} and |<i>B</i>| = ${b}. Find |𝒫(<i>A</i> × <i>B</i>)|.`,a:2**(a*b),ex:`A × B has ${a*b} elements, so 2<sup>${a*b}</sup> = ${2**(a*b)} subsets.`}}]]},

{id:'1.5',t:'Union, intersection, difference',
q:[
['set operations','Let <i>A</i> = {1, 2, 3, 4} and <i>B</i> = {3, 4, 5}. Find |(<i>A</i> − <i>B</i>) × (<i>B</i> − <i>A</i>)|.',{n:2},'A − B = {1, 2} and B − A = {5}, so the product has 2 · 1 = 2 pairs.'],
['set operations','For any sets <i>A</i> and <i>B</i>, how many elements does (<i>A</i> − <i>B</i>) ∩ (<i>B</i> − <i>A</i>) have?',{n:0},'An element of both would be in A and also not in A.'],
['set operations,intervals','Write [0, 3] ∩ (1, 5) as an interval.',{iv:'(1,3]'},'The points in both: greater than 1 (1 is not in (1, 5)) and at most 3.'],
['set operations,intervals','Write [0, 3] − (1, 5) as an interval.',{iv:'[0,1]'},'Removing (1, 5) takes away the points of [0, 3] above 1. The point 1 itself stays, since 1 ∉ (1, 5).']],
g:[
['set operations','Union, intersection or difference',()=>{let A,B,op,L;do{A=pickK(rg(1,12),5);B=pickK(rg(1,12),5);op=R(0,2);
    L=op===0?[...new Set([...A,...B])].sort((x,y)=>x-y):op===1?A.filter(x=>B.includes(x)):A.filter(x=>!B.includes(x))}while(!L.length);
  const nm=['<i>A</i> ∪ <i>B</i>','<i>A</i> ∩ <i>B</i>','<i>A</i> − <i>B</i>'][op];
  return{q:`<i>A</i> = ${st(A)} and <i>B</i> = ${st(B)}. List the elements of ${nm}, separated by commas.`,a:{l:L,set:1},ex:`${['Everything in A or B','Everything in both A and B','Everything in A that is not in B'][op]}: ${st(L)}.`}}],
['set operations,cardinality of sets','Size of a union',()=>{const a=R(5,20),b=R(5,20),c=R(1,Math.min(a,b)-1);
  return{q:`|<i>A</i>| = ${a}, |<i>B</i>| = ${b} and |<i>A</i> ∩ <i>B</i>| = ${c}. Find |<i>A</i> ∪ <i>B</i>|.`,a:a+b-c,ex:`The overlap is counted twice in |A| + |B|: ${a} + ${b} − ${c} = ${a+b-c}.`}}]]},

{id:'1.6',t:'Complement',
q:[
['complements,intervals','The universal set is ℝ. Write the complement of [−1, 2) as a union of intervals.',{iv:'(-inf,-1) U [2,inf)'},'The complement holds the reals below −1 and those from 2 on (2 is not in [−1, 2)).'],
['complements,set operations','The universal set is <i>U</i> = {1, 2, …, 10}, <i>A</i> = {1, 2, 3, 4} and <i>B</i> = {3, 4, 5, 6}. How many elements has the complement of <i>A</i> ∪ <i>B</i>?',{n:4},'A ∪ B = {1, …, 6}, so its complement is {7, 8, 9, 10}.'],
['complements,de morgan','By De Morgan\'s law, the complement of <i>A</i> ∩ <i>B</i> is (complement of <i>A</i>) □ (complement of <i>B</i>). Is □ union or intersection?',{w:['union']},'x is outside A ∩ B exactly when x is outside A or outside B.']],
g:[
['complements','Complement in a small universe',()=>{const n=R(8,12),A=pickK(rg(1,n),R(3,n-2)),L=rg(1,n).filter(x=>!A.includes(x));
  return{q:`The universal set is <i>U</i> = {1, 2, …, ${n}} and <i>A</i> = ${st(A)}. List the elements of the complement of <i>A</i>, separated by commas.`,a:{l:L,set:1},ex:`The elements of U not in A: ${st(L)}.`}}],
['complements,cardinality of sets','Outside both sets',()=>{const a=R(5,15),b=R(5,15),c=R(1,Math.min(a,b)-1),u=a+b-c+R(1,15);
  return{q:`A universal set <i>U</i> has ${u} elements, and <i>A</i>, <i>B</i> ⊆ <i>U</i> with |<i>A</i>| = ${a}, |<i>B</i>| = ${b} and |<i>A</i> ∩ <i>B</i>| = ${c}. How many elements has the intersection of the complements of <i>A</i> and <i>B</i>?`,a:u-(a+b-c),ex:`|A ∪ B| = ${a} + ${b} − ${c} = ${a+b-c}, and by De Morgan the intersection of the complements is the complement of A ∪ B: ${u} − ${a+b-c} = ${u-(a+b-c)}.`}}]]},

{id:'1.7',t:'Venn diagrams',
q:[
['venn diagrams','A Venn diagram of three sets inside a universal set divides it into how many regions, counting the region outside all three?',{n:8},'A region is a choice of in or out for each of the three sets: 2³ = 8.'],
['venn diagrams,set operations','In a Venn diagram of two overlapping sets <i>A</i> and <i>B</i>, how many of the four regions make up (<i>A</i> − <i>B</i>) ∪ (<i>B</i> − <i>A</i>)?',{n:2},'The part of A outside B and the part of B outside A.'],
['venn diagrams,set operations','Is (<i>A</i> − <i>B</i>) ∪ (<i>A</i> ∩ <i>B</i>) equal to <i>A</i> for all sets <i>A</i> and <i>B</i>? Answer yes or no.',YN(1),'The two regions are the part of A outside B and the part inside B, which together make all of A.']],
g:[
['venn diagrams,cardinality of sets','A two-set survey',()=>{const m=R(10,30),p=R(10,30),b=R(2,Math.min(m,p)-2),T=m+p-b+R(0,20);
  return{q:`Of ${T} students, ${m} take maths, ${p} take physics and ${b} take both. How many take neither?`,a:T-(m+p-b),ex:`Maths or physics: ${m} + ${p} − ${b} = ${m+p-b}. Neither: ${T} − ${m+p-b} = ${T-(m+p-b)}.`}}],
['venn diagrams,set operations','Three sets from region counts',()=>{const r={};const K=['A','B','C','AB','AC','BC','ABC'];K.forEach(k=>r[k]=R(1,9));
  const t=R(0,2),inA=k=>k.includes('A'),inB=k=>k.includes('B'),inC=k=>k.includes('C');
  const f=[k=>(inA(k)||inB(k))&&!inC(k),k=>inA(k)&&(inB(k)||inC(k)),k=>inA(k)&&!(inB(k)&&inC(k))][t],nm=['(<i>A</i> ∪ <i>B</i>) − <i>C</i>','<i>A</i> ∩ (<i>B</i> ∪ <i>C</i>)','<i>A</i> − (<i>B</i> ∩ <i>C</i>)'][t];
  const ks=K.filter(f),v=ks.reduce((s,k)=>s+r[k],0),lab={A:'only A',B:'only B',C:'only C',AB:'A and B only',AC:'A and C only',BC:'B and C only',ABC:'all three'};
  return{q:`Three sets have these region counts: ${K.map(k=>lab[k]+' '+r[k]).join(', ')}. Find |${nm}|.`,a:v,ex:`${nm.replace(/<[^>]+>/g,'')} is made of the regions ${ks.map(k=>lab[k]).join(', ')}: ${ks.map(k=>r[k]).join(' + ')} = ${v}.`}}]]},

{id:'1.8',t:'Indexed sets',
q:[
['indexed sets,intervals','Write ⋃<sub><i>n</i>∈ℕ</sub> [1/<i>n</i>, 1] as an interval.',{iv:'(0,1]'},'Every x in (0, 1] lies in [1/n, 1] once 1/n ≤ x. The point 0, and anything outside [0, 1], lies in none of them.'],
['indexed sets,intervals','Write ⋂<sub><i>n</i>∈ℕ</sub> (−1/<i>n</i>, 1 + 1/<i>n</i>) as an interval.',{iv:'[0,1]'},'0 and 1 are in every set. A point below 0 or above 1 is left out once 1/n is smaller than its distance to [0, 1].'],
['indexed sets','⋂<sub><i>n</i>∈ℕ</sub> [0, 1/<i>n</i>) has exactly one element. Which number is it?',{n:0},'0 is in every set. Any x > 0 is left out once 1/n ≤ x.'],
['indexed sets,intervals','Write ⋃<sub><i>n</i>∈ℕ</sub> [<i>n</i>, <i>n</i> + 1) as an interval.',{iv:'[1,inf)'},'The intervals [1, 2), [2, 3), … fit end to end and cover every real number from 1 on.']],
g:[
['indexed sets,cardinality of sets','Union and intersection of a finite family',()=>{const n=R(3,6),m=R(n,n+5),u=R(0,1);
  return{q:`For <i>i</i> = 1, …, ${n} let <i>A</i><sub><i>i</i></sub> = {<i>i</i>, <i>i</i> + 1, …, <i>i</i> + ${m}}. Find |${u?'⋃':'⋂'}<sub><i>i</i>=1</sub><sup>${n}</sup> <i>A</i><sub><i>i</i></sub>|.`,a:u?n+m:m-n+2,
  ex:u?`The union runs from 1 (in A₁) to ${n+m} (in A<sub>${n}</sub>): ${n+m} integers.`:`The intersection runs from ${n} (the smallest element of A<sub>${n}</sub>) to ${1+m} (the largest of A₁): ${m-n+2} integers.`}}]]});

// ---- Chapter 2: Logic ----
const FM=[['(P ∧ Q) ∨ ∼R',(p,q,r)=>(p&&q)||!r],['P ⇒ (Q ∨ R)',(p,q,r)=>imp(p,q||r)],['(P ⇒ Q) ∧ (Q ⇒ R)',(p,q,r)=>imp(p,q)&&imp(q,r)],['∼P ∨ (Q ∧ R)',(p,q,r)=>!p||(q&&r)],
  ['(P ∨ Q) ⇒ R',(p,q,r)=>imp(p||q,r)],['P ⇔ (Q ∧ R)',(p,q,r)=>p===(q&&r)],['(P ∧ ∼Q) ⇒ R',(p,q,r)=>imp(p&&!q,r)],['∼(P ∨ Q) ∨ R',(p,q,r)=>!(p||q)||r],['(P ⇔ Q) ∨ R',(p,q,r)=>(p===q)||r],['P ∧ (Q ⇒ ∼R)',(p,q,r)=>p&&imp(q,!r)],['(P ∨ ∼Q) ∧ (Q ∨ R)',(p,q,r)=>(p||!q)&&(q||r)],['(P ⇒ Q) ⇔ R',(p,q,r)=>imp(p,q)===r]];
const EQ=[['∼(P ∨ Q)','∼P ∧ ∼Q',(p,q,r)=>!(p||q),(p,q,r)=>!p&&!q],['P ⇒ Q','∼P ∨ Q',(p,q,r)=>imp(p,q),(p,q,r)=>!p||q],['P ⇒ Q','∼P ⇒ ∼Q',(p,q,r)=>imp(p,q),(p,q,r)=>imp(!p,!q)],
  ['P ∧ (Q ∨ R)','(P ∧ Q) ∨ (P ∧ R)',(p,q,r)=>p&&(q||r),(p,q,r)=>(p&&q)||(p&&r)],['P ∨ (Q ∧ R)','(P ∨ Q) ∧ R',(p,q,r)=>p||(q&&r),(p,q,r)=>(p||q)&&r],['∼(P ⇒ Q)','P ∧ ∼Q',(p,q,r)=>!imp(p,q),(p,q,r)=>p&&!q],
  ['(P ⇒ R) ∧ (Q ⇒ R)','(P ∨ Q) ⇒ R',(p,q,r)=>imp(p,r)&&imp(q,r),(p,q,r)=>imp(p||q,r)],['(P ⇒ Q) ∨ (P ⇒ R)','P ⇒ (Q ∧ R)',(p,q,r)=>imp(p,q)||imp(p,r),(p,q,r)=>imp(p,q&&r)],
  ['P ⇔ Q','(P ∧ Q) ∨ (∼P ∧ ∼Q)',(p,q,r)=>p===q,(p,q,r)=>(p&&q)||(!p&&!q)],['P ⇒ (Q ⇒ R)','(P ∧ Q) ⇒ R',(p,q,r)=>imp(p,imp(q,r)),(p,q,r)=>imp(p&&q,r)],['(P ⇒ Q) ⇒ R','P ⇒ (Q ⇒ R)',(p,q,r)=>imp(imp(p,q),r),(p,q,r)=>imp(p,imp(q,r))],
  ['∼(P ∧ Q)','∼P ∧ ∼Q',(p,q,r)=>!(p&&q),(p,q,r)=>!p&&!q]];
const NUMP=[['<i>n</i> is even',n=>n%2===0],['<i>n</i> > 10',n=>n>10],['<i>n</i> is a multiple of 3',n=>n%3===0],['<i>n</i> is prime',n=>isP(n)]];
SECS.push(
{id:'2.1',t:'Statements',
q:[
['statements','Is "<i>x</i> + 1 = 3" a statement, true or false as it stands? Answer yes or no.',YN(0),'Its truth depends on x. It is an open sentence, which becomes a statement once x is given a value.'],
['statements','Is "Every even integer greater than 2 is the sum of two primes" a statement? Answer yes or no.',YN(1),'It is either true or false, though no one yet knows which (it is Goldbach\'s conjecture).'],
['statements','Is "Add 5 to both sides" a statement? Answer yes or no.',YN(0),'It is a command, neither true nor false.'],
['open sentences','<i>P</i>(<i>x</i>) is the open sentence "<i>x</i><sup>2</sup> = 4<i>x</i>". List the integers <i>x</i> for which <i>P</i>(<i>x</i>) is true, separated by commas.',{l:[0,4],set:1},'x² − 4x = x(x − 4) = 0 exactly when x = 0 or x = 4.']],
g:[
['statements,primes','Is it prime',()=>{const n=R(30,200),p=isP(n),d=p?0:rg(2,n).find(d=>n%d===0);
  return{q:`Is the statement "The integer ${n} is prime" true or false?`,a:TF(p),ex:p?`No integer from 2 to √${n} divides ${n}, so it is prime and the statement is true.`:`${n} = ${d} · ${n/d}, so the statement is false.`}}]]},

{id:'2.2',t:'And, or, not',
q:[
['and or not','In how many of the four rows of its truth table is <i>P</i> ∧ ∼<i>Q</i> true?',{n:1},'Only in the row where P is true and Q is false.'],
['and or not','In how many of the four rows of its truth table is <i>P</i> ∨ <i>Q</i> false?',{n:1},'Only when both P and Q are false.'],
['and or not,intervals','Write {<i>x</i> ∈ ℝ : <i>x</i> < 1 or <i>x</i> > 3} as a union of intervals.',{iv:'(-inf,1) U (3,inf)'},'"Or" gives a union: (−∞, 1) ∪ (3, ∞).'],
['and or not,intervals','Write {<i>x</i> ∈ ℝ : <i>x</i> ≥ 2 and ∼(<i>x</i> > 5)} as an interval.',{iv:'[2,5]'},'∼(x > 5) is x ≤ 5, and "and" gives the overlap with x ≥ 2.']],
g:[
['and or not','Truth of a compound sentence',()=>{const n=R(1,20),[a,b]=pickK([0,1,2,3],2).map(i=>NUMP[i]),t=R(0,3);
  const A=a[1](n),B=b[1](n),v=[A&&!B,!A||B,!(A&&B),A!==B&&(A||B)][t];
  const sx=[`(${a[0]}) ∧ ∼(${b[0]})`,`∼(${a[0]}) ∨ (${b[0]})`,`∼((${a[0]}) ∧ (${b[0]}))`,`(${a[0]}) ∨ (${b[0]}), but not both`][t];
  return{q:`Let <i>n</i> = ${n}. Is "${sx}" true or false?`,a:TF(v),ex:`For n = ${n}, "${a[0].replace(/<[^>]+>/g,'')}" is ${A} and "${b[0].replace(/<[^>]+>/g,'')}" is ${B}, so the whole sentence is ${v}.`}}]]},

{id:'2.3',t:'Conditional statements',
q:[
['conditionals','In how many of the four rows of its truth table is <i>P</i> ⇒ <i>Q</i> true?',{n:3},'It is false only when P is true and Q is false.'],
['conditionals','Is "If 2 + 2 = 5, then 7 is even" true or false?',TF(1),'The hypothesis is false, so the conditional is true, whatever the conclusion.'],
['conditionals','Find the integer <i>x</i> in {1, 2, …, 10} for which "if <i>x</i> is prime, then <i>x</i> is odd" is false.',{n:2},'It fails exactly when x is prime and even, and 2 is the only even prime.']],
g:[
['conditionals','A conditional at a number',()=>{const n=R(-8,8),k=R(5,30),t=R(0,2);
  const L=[[`<i>n</i> is even`,n%2===0,`<i>n</i><sup>2</sup> > ${k}`,n*n>k],[`<i>n</i> > 0`,n>0,`<i>n</i><sup>3</sup> > ${k}`,n**3>k],[`<i>n</i><sup>2</sup> < ${k}`,n*n<k,`<i>n</i> is odd`,n%2!==0]][t],v=imp(L[1],L[3]);
  return{q:`Let <i>n</i> = ${S(n)}. Is "if ${L[0]}, then ${L[2]}" true or false?`,a:TF(v),ex:`The hypothesis is ${L[1]} and the conclusion is ${L[3]}. ${v?'A conditional is true unless a true hypothesis leads to a false conclusion.':'A true hypothesis with a false conclusion makes it false.'}`}}],
['conditionals,and or not','Count the true rows of a conditional',()=>{const t=R(0,3),L=[['(P ∧ Q) ⇒ R',(p,q,r)=>imp(p&&q,r)],['P ⇒ (Q ∧ R)',(p,q,r)=>imp(p,q&&r)],['(P ∨ Q) ⇒ ∼R',(p,q,r)=>imp(p||q,!r)],['∼P ⇒ (Q ∨ R)',(p,q,r)=>imp(!p,q||r)]][t],c=ROWS.filter(x=>L[1](...x)).length;
  return{q:`In how many of the 8 rows of its truth table is ${I(L[0])} true?`,a:c,ex:`It is false only in the rows where the hypothesis is true and the conclusion false: ${8-c} of them, so ${c} rows are true.`}}]]},

{id:'2.4',t:'Biconditional statements',
q:[
['biconditionals','In how many of the four rows of its truth table is <i>P</i> ⇔ <i>Q</i> true?',{n:2},'It is true when P and Q have the same truth value: both true or both false.'],
['biconditionals','Is "for every real number <i>x</i>, <i>x</i><sup>2</sup> = 9 ⇔ <i>x</i> = 3" true or false?',TF(0),'x = −3 makes the left side true and the right side false.'],
['biconditionals','Is "for every integer <i>n</i>, <i>n</i> is even ⇔ <i>n</i><sup>2</sup> is even" true or false?',TF(1),'Even squared is even, and odd squared is odd, so the two sides always agree.'],
['biconditionals,conditionals','<i>P</i> ⇔ <i>Q</i> means (<i>P</i> ⇒ <i>Q</i>) ∧ (<i>Q</i> ⇒ <i>P</i>). If <i>P</i> ⇒ <i>Q</i> is true and <i>P</i> ⇔ <i>Q</i> is false, is <i>Q</i> ⇒ <i>P</i> true or false?',TF(0),'The conjunction is false while one part is true, so the other part is false.']],
g:[
['biconditionals','A biconditional at a number',()=>{const r=R(1,6),x=pk([r,-r,R(-8,8)]);const A=x*x===r*r,B=x===r;
  return{q:`Let <i>x</i> = ${S(x)}. Is "<i>x</i><sup>2</sup> = ${r*r} ⇔ <i>x</i> = ${r}" true or false?`,a:TF(A===B),ex:`x² = ${r*r} is ${A} and x = ${r} is ${B}. A biconditional is true when the two sides agree, so it is ${A===B}.`}}]]},

{id:'2.5',t:'Truth tables for statements',
q:[
['truth tables,conditionals','Give the truth-table column of <i>P</i> ⇒ <i>Q</i> for the rows (<i>P</i>, <i>Q</i>) = (T, T), (T, F), (F, T), (F, F), in that order, writing 1 for true and 0 for false, separated by commas.',{l:[1,0,1,1]},'Only the row with P true and Q false gives false.'],
['truth tables','For the same four rows, give the column of (<i>P</i> ∨ <i>Q</i>) ∧ ∼(<i>P</i> ∧ <i>Q</i>), as 1s and 0s separated by commas.',{l:[0,1,1,0]},'This is "exactly one of P and Q": true in the two middle rows.'],
['truth tables,tautologies','Is (<i>P</i> ∧ (<i>P</i> ⇒ <i>Q</i>)) ⇒ <i>Q</i> a tautology? Answer yes or no.',YN(1),'The hypothesis is true only when P and Q are both true, and then Q is true. In every row the conditional is true.'],
['truth tables','How many rows has the truth table of a statement built from four letters <i>P</i>, <i>Q</i>, <i>R</i>, <i>S</i>?',{n:16},'Each letter is true or false: 2⁴ = 16 rows.']],
g:[
['truth tables','Count the true rows',()=>{const f=pk(FM),c=ROWS.filter(x=>f[1](...x)).length;
  return{q:`In how many of the 8 rows of its truth table is ${I(f[0])} true?`,a:c,ex:`Going through the 8 rows (P, Q, R) = (T, T, T), …, (F, F, F), it is true in ${c} of them: ${ROWS.map(x=>f[1](...x)?1:0).join(', ')}.`}}]]},

{id:'2.6',t:'Logical equivalence',
q:[
['logical equivalence,contrapositive','Is <i>P</i> ⇒ <i>Q</i> logically equivalent to ∼<i>Q</i> ⇒ ∼<i>P</i>? Answer yes or no.',YN(1),'This is the contrapositive. Both are false exactly when P is true and Q is false.'],
['logical equivalence,converse','Is <i>P</i> ⇒ <i>Q</i> logically equivalent to <i>Q</i> ⇒ <i>P</i>? Answer yes or no.',YN(0),'The converse differs in the rows (T, F) and (F, T).'],
['logical equivalence,de morgan','By De Morgan\'s law, ∼(<i>P</i> ∧ <i>Q</i>) is equivalent to ∼<i>P</i> □ ∼<i>Q</i>. Is □ and or or?',{w:['or']},'P ∧ Q fails exactly when at least one of P, Q fails.'],
['logical equivalence,conditionals','<i>P</i> ⇒ <i>Q</i> is equivalent to ∼<i>P</i> □ <i>Q</i>. Is □ and or or?',{w:['or']},'P ⇒ Q is true when P is false or Q is true.']],
g:[
['logical equivalence','Equivalent or not',()=>{const e=pk(EQ),same=ROWS.every(x=>e[2](...x)===e[3](...x)),bad=ROWS.find(x=>e[2](...x)!==e[3](...x));
  return{q:`Is ${I(e[0])} logically equivalent to ${I(e[1])}? Answer yes or no.`,a:YN(same),ex:same?'Their truth tables agree in all 8 rows.':`They differ when (P, Q, R) = (${bad.map(v=>v?'T':'F').join(', ')}).`}}]]},

{id:'2.7',t:'Quantifiers',
q:[
['quantifiers','Is ∀<i>x</i> ∈ ℝ, <i>x</i><sup>2</sup> ≥ 0 true or false?',TF(1),'Every real number squared is at least 0.'],
['quantifiers','Is ∃<i>x</i> ∈ ℤ, <i>x</i><sup>2</sup> = 2 true or false?',TF(0),'1² = 1 and 2² = 4, and no integer lies between; √2 is not an integer.'],
['quantifiers,quantifier order','Is ∀<i>n</i> ∈ ℕ, ∃<i>m</i> ∈ ℕ, <i>m</i> > <i>n</i> true or false?',TF(1),'For each n, m = n + 1 works. Here m may depend on n.'],
['quantifiers,quantifier order','Is ∃<i>m</i> ∈ ℕ, ∀<i>n</i> ∈ ℕ, <i>m</i> > <i>n</i> true or false?',TF(0),'One m would have to beat every n, including n = m.']],
g:[
['quantifiers','A quantified statement over a finite set',()=>{const A=pickK(rg(-9,9),5),k=R(1,40),t=R(0,3);
  const L=[[`∀<i>x</i> ∈ <i>S</i>, <i>x</i><sup>2</sup> < ${k}`,A.every(x=>x*x<k)],[`∃<i>x</i> ∈ <i>S</i>, <i>x</i><sup>2</sup> > ${k}`,A.some(x=>x*x>k)],[`∃<i>x</i> ∈ <i>S</i>, <i>x</i> is even and <i>x</i> > 0`,A.some(x=>x%2===0&&x>0)],[`∀<i>x</i> ∈ <i>S</i>, <i>x</i> < 0 or <i>x</i> is odd`,A.every(x=>x<0||x%2!==0)]][t];
  return{q:`Let <i>S</i> = ${st(A)}. Is ${L[0]} true or false?`,a:TF(L[1]),ex:`Check each of ${st(A)}: the statement is ${L[1]}. A "for all" needs every element; a "there exists" needs one.`}}]]},

{id:'2.8',t:'More on conditional statements',
q:[
['necessary and sufficient,conditionals','"<i>P</i> only if <i>Q</i>" means one of <i>P</i> ⇒ <i>Q</i> and <i>Q</i> ⇒ <i>P</i>. Which? Type "p implies q" or "q implies p".',{w:['p implies q','if p then q','p q']},'P can hold only when Q holds: whenever P, then Q.'],
['necessary and sufficient,conditionals','"<i>P</i> if <i>Q</i>" means which of <i>P</i> ⇒ <i>Q</i> and <i>Q</i> ⇒ <i>P</i>? Type "p implies q" or "q implies p".',{w:['q implies p','if q then p','q p']},'The "if" introduces the hypothesis: if Q, then P.'],
['necessary and sufficient,conditionals','"<i>Q</i> is necessary for <i>P</i>" means which of <i>P</i> ⇒ <i>Q</i> and <i>Q</i> ⇒ <i>P</i>? Type "p implies q" or "q implies p".',{w:['p implies q','if p then q','p q']},'P cannot happen without Q, so P ⇒ Q.'],
['converse,conditionals','For real <i>x</i>, "if <i>x</i> > 2 then <i>x</i><sup>2</sup> > 4" is true. Is its converse true for every real <i>x</i>? Answer yes or no.',YN(0),'The converse "if x² > 4 then x > 2" fails at x = −3.'],
['contrapositive,parity','The contrapositive of "if <i>n</i><sup>2</sup> is odd, then <i>n</i> is odd" is "if <i>n</i> is even, then <i>n</i><sup>2</sup> is ___". Fill in the word.',{w:['even']},'Negate both parts and swap them: not odd is even.']]},

{id:'2.9',t:'Translating English to symbolic logic',
q:[
['translating to symbols,quantifiers','"Every real number has an additive inverse" is ∀<i>x</i> ∈ ℝ, ∃<i>y</i> ∈ ℝ, <i>x</i> + <i>y</i> = 0. For <i>x</i> = 7, which <i>y</i> works?',{n:-7},'The y can depend on x: y = −x.'],
['translating to symbols,quantifiers','"There is a smallest natural number" is ∃<i>m</i> ∈ ℕ, ∀<i>n</i> ∈ ℕ, <i>m</i> ≤ <i>n</i>. Is it true or false?',TF(1),'m = 1 works.'],
['translating to symbols,quantifiers','"There is a smallest integer" is ∃<i>m</i> ∈ ℤ, ∀<i>n</i> ∈ ℤ, <i>m</i> ≤ <i>n</i>. Is it true or false?',TF(0),'For any m, n = m − 1 is smaller.'],
['translating to symbols,negation','"Not every prime is odd" says ∃<i>p</i>, <i>p</i> is prime and <i>p</i> is even. Which <i>p</i> makes it true?',{n:2},'2 is the only even prime.']],
g:[
['translating to symbols,quantifiers','Smallest N for a given epsilon',()=>{const d=R(11,99),eps=d/1000,N=Math.floor(1000/d)+1;
  return{q:`"For every ε > 0 there is a natural number <i>N</i> with 1/<i>N</i> < ε." For ε = ${eps}, give the smallest <i>N</i> that works.`,a:N,ex:`1/N < ${eps} means N > 1/${eps} = ${(1/eps).toFixed(3)}, so the smallest is ${N}.`}}]]},

{id:'2.10',t:'Negating statements',
q:[
['negation,quantifiers','Is the negation of ∀<i>x</i> ∈ ℕ, <i>x</i><sup>2</sup> ≥ <i>x</i> true or false?',TF(0),'The statement itself is true (x² ≥ x for x ≥ 1), so its negation is false.'],
['negation,counterexamples','"For every <i>n</i> ∈ ℕ, <i>n</i><sup>2</sup> + <i>n</i> + 41 is prime" is false. What is the smallest <i>n</i> ∈ ℕ that makes its negation true?',{n:40},'The values are prime for n = 1 to 39, but 40² + 40 + 41 = 1681 = 41².'],
['negation,conditionals','∼(<i>P</i> ⇒ <i>Q</i>) is equivalent to <i>P</i> ∧ □. What is □? Type it in words, such as "not p".',{w:['not q']},'P ⇒ Q fails exactly when P is true and Q is false.'],
['negation,intervals','Over ℝ, write the set where ∼(<i>x</i> < 3 or <i>x</i> > 7) holds as an interval.',{iv:'[3,7]'},'By De Morgan it is x ≥ 3 and x ≤ 7.'],
['negation,quantifiers','The negation of ∃<i>x</i> ∈ ℝ, <i>x</i><sup>2</sup> < 0 begins with which quantifier? Type "for all" or "there exists".',{w:['for all','for every']},'∼∃x P(x) is ∀x ∼P(x): for all x ∈ ℝ, x² ≥ 0.']],
g:[
['negation,quantifiers','Truth of a negation over a finite set',()=>{const A=pickK(rg(-9,9),5),k=R(0,6),t=R(0,1),v=t?A.every(x=>x>-k):A.some(x=>x%2===0);
  const s=t?`∀<i>x</i> ∈ <i>S</i>, <i>x</i> > ${S(-k)}`:`∃<i>x</i> ∈ <i>S</i>, <i>x</i> is even`,ng=t?`∃x ∈ S, x ≤ ${S(-k)}`:`∀x ∈ S, x is odd`;
  return{q:`Let <i>S</i> = ${st(A)}. Is the negation of "${s}" true or false?`,a:TF(!v),ex:`The negation is "${ng}". The original is ${v} for this S, so the negation is ${!v}.`}}]]},

{id:'2.11',t:'Logical inference',
q:[
['logical inference','<i>P</i> ⇒ <i>Q</i> is true and <i>P</i> is true. Is <i>Q</i> true or false?',TF(1),'Modus ponens.'],
['logical inference','<i>P</i> ⇒ <i>Q</i> is true and <i>Q</i> is false. Is <i>P</i> true or false?',TF(0),'Modus tollens: if P were true, Q would be true.'],
['logical inference','<i>P</i> ∨ <i>Q</i> is true and <i>P</i> is false. Is <i>Q</i> true or false?',TF(1),'Elimination: one of them is true, and it is not P.'],
['logical inference','<i>P</i> ⇒ <i>Q</i> is true and <i>Q</i> is true. Can you conclude that <i>P</i> is true? Answer yes or no.',YN(0),'P ⇒ Q is also true when P is false and Q true. Concluding P here is the fallacy of affirming the conclusion.'],
['logical inference','<i>P</i> ⇒ <i>Q</i>, <i>Q</i> ⇒ <i>R</i> and ∼<i>R</i> are all true. Is <i>P</i> true or false?',TF(0),'P ⇒ R by chaining, and R is false, so P is false.']]});
// ---- Chapter 3: Counting ----
const WORDS=['LEVEL','BANANA','LETTER','PEPPER','COFFEE','BOOKKEEPER','STATISTICS','ALGEBRA','PARALLEL','REFERENCE','MATHEMATICS','TENNESSEE'];
const arr=w=>{const c={};for(const x of w)c[x]=(c[x]||0)+1;return{c,n:F(w.length)/Object.values(c).reduce((s,v)=>s*F(v),1)}};
SECS.push(
{id:'3.1',t:'Lists',
q:[
['lists','How many lists of length 3 can be made from the symbols <i>a</i>, <i>b</i>, <i>c</i>, <i>d</i>, <i>f</i>, <i>g</i>, <i>h</i> if repetition is allowed?',{n:343},'7 choices for each of the 3 entries: 7³ = 343.'],
['lists','How many lists of length 3 can be made from the symbols <i>a</i>, <i>b</i>, <i>c</i>, <i>d</i>, <i>f</i>, <i>g</i>, <i>h</i> if repetition is not allowed?',{n:210},'7 · 6 · 5 = 210.'],
['lists','Are (1, 2, 3) and (3, 2, 1) the same list? Answer yes or no.',YN(0),'A list is ordered: lists are equal only when their entries agree position by position.']],
g:[
['lists,multiplication principle','Lists with repetition',()=>{const n=R(3,10),k=R(2,5);return{q:`How many lists of length ${k} can be made from ${n} symbols if repetition is allowed?`,a:n**k,ex:`${n} choices for each of ${k} entries: ${n}<sup>${k}</sup> = ${n**k}.`}}],
['lists,multiplication principle','Lists without repetition',()=>{const n=R(5,12),k=R(2,4);return{q:`How many lists of length ${k} can be made from ${n} symbols if no symbol is used twice?`,a:P(n,k),ex:`${rg(0,k-1).map(i=>n-i).join(' · ')} = ${P(n,k)}.`}}]]},

{id:'3.2',t:'The multiplication principle',
q:[
['multiplication principle','How many 4-digit numbers (1000 to 9999) have four different digits?',{n:4536},'The first digit is 1–9 (9 ways), then 9, 8 and 7 choices remain: 9 · 9 · 8 · 7 = 4536.'],
['multiplication principle','A license plate is 3 letters (A–Z) followed by 3 digits. How many plates have no repeated letter, if digits may repeat?',{n:15600000},'26 · 25 · 24 · 10³ = 15,600,000.'],
['multiplication principle','How many 5-letter lists from A–Z begin with a vowel (A, E, I, O, U) and have no repeated letter?',{n:1518000},'5 · 25 · 24 · 23 · 22 = 1,518,000.']],
g:[
['multiplication principle','Lists with a restricted first entry',()=>{const n=R(6,12),m=R(2,n-2),k=R(3,4);
  return{q:`How many lists of length ${k} with no repeated entry can be made from {1, 2, …, ${n}} if the first entry must be one of 1, …, ${m}?`,a:m*P(n-1,k-1),ex:`${m} choices for the first entry, then ${rg(1,k-1).map(i=>n-i).join(' · ')} for the rest: ${m*P(n-1,k-1)}.`}}],
['multiplication principle','Passwords',()=>{const k=R(3,5),t=R(0,1);
  return t?{q:`A password is ${k} characters, each a letter (26 choices) or a digit (10 choices), and the first must be a letter. How many passwords are there?`,a:26*36**(k-1),ex:`26 · 36<sup>${k-1}</sup> = ${26*36**(k-1)}.`}
  :{q:`A password is ${k} characters, each a letter (26 choices) or a digit (10 choices). How many passwords are there?`,a:36**k,ex:`36 choices for each character: 36<sup>${k}</sup> = ${36**k}.`}}]]},

{id:'3.3',t:'The addition and subtraction principles',
q:[
['subtraction principle','How many 4-digit strings (0000 to 9999) contain at least one 7?',{n:3439},'All strings minus those with no 7: 10⁴ − 9⁴ = 10000 − 6561 = 3439.'],
['addition principle,subtraction principle','How many 3-digit numbers (100 to 999) are odd or have first digit 9?',{n:500},'Odd: 450. First digit 9: 100. Both: 50. So 450 + 100 − 50 = 500.']],
g:[
['subtraction principle','At least one repeated entry',()=>{const n=R(4,9),k=R(2,4);return{q:`How many lists of length ${k} from ${n} symbols have at least one repeated entry?`,a:n**k-P(n,k),ex:`All lists minus those with no repetition: ${n}<sup>${k}</sup> − ${P(n,k)} = ${n**k-P(n,k)}.`}}],
['addition principle','Begins with one letter or ends with another',()=>{const n=R(4,10),k=R(3,5);
  return{q:`Lists of length ${k} are made from ${n} letters, one of which is <i>a</i> and another <i>z</i>, with repetition allowed. How many begin with <i>a</i> or end with <i>z</i>?`,a:2*n**(k-1)-n**(k-2),ex:`Begin with a: ${n}<sup>${k-1}</sup>. End with z: ${n}<sup>${k-1}</sup>. Both: ${n}<sup>${k-2}</sup>. Total ${2*n**(k-1)} − ${n**(k-2)} = ${2*n**(k-1)-n**(k-2)}.`}}],
['subtraction principle,multiplication principle','Two equal neighbours',()=>{const k=R(3,5);return{q:`How many ${k}-digit strings of digits 0–9 (leading zeros allowed) have two equal adjacent digits somewhere?`,a:10**k-10*9**(k-1),ex:`Strings with no two equal neighbours: 10 · 9<sup>${k-1}</sup> (each digit differs from the one before). Subtract from 10<sup>${k}</sup>: ${10**k-10*9**(k-1)}.`}}]]},

{id:'3.4',t:'Factorials and permutations',
q:[
['permutations','In how many ways can 6 people sit in a row of 6 chairs if two of them, Ana and Ben, must sit next to each other?',{n:240},'Glue Ana and Ben into one block: 5! arrangements of 5 units, times 2 orders inside the block: 240.'],
['factorials','Find 12!/10!.',{n:132},'12!/10! = 12 · 11 = 132.']],
g:[
['permutations','k-permutations',()=>{const n=R(6,12),k=R(2,5);return{q:`Find <i>P</i>(${n}, ${k}), the number of ${k}-permutations of ${n} things.`,a:P(n,k),ex:`P(${n}, ${k}) = ${n}!/${n-k}! = ${rg(0,k-1).map(i=>n-i).join(' · ')} = ${P(n,k)}.`}}],
['permutations','Two people not side by side',()=>{const n=R(4,8);return{q:`In how many ways can ${n} people sit in a row if two particular people must not sit next to each other?`,a:F(n)-2*F(n-1),ex:`All arrangements minus those with the two together: ${n}! − 2 · ${n-1}! = ${F(n)} − ${2*F(n-1)} = ${F(n)-2*F(n-1)}.`}}],
['permutations,factorials','Arrangements with one fixed place',()=>{const n=R(5,9);return{q:`In how many ways can the numbers 1, 2, …, ${n} be arranged in a row so that 1 is first and ${n} is last?`,a:F(n-2),ex:`The middle ${n-2} numbers can go in any order: ${n-2}! = ${F(n-2)}.`}}]]},

{id:'3.5',t:'Counting subsets',
q:[
['counting subsets','A committee of 4 is chosen from 7 women and 5 men. How many committees have exactly 2 women?',{n:210},'C(7, 2) · C(5, 2) = 21 · 10 = 210.'],
['counting subsets','How many 5-card hands from a standard 52-card deck are all hearts?',{n:1287},'C(13, 5) = 1287.'],
['counting subsets,lists','How many lists of ten 0s and 1s have exactly three 1s?',{n:120},'Choose the 3 positions of the 1s: C(10, 3) = 120.']],
g:[
['counting subsets','A binomial coefficient',()=>{const n=R(6,15),k=R(2,5);return{q:`Find C(${n}, ${k}), the number of ${k}-element subsets of a set with ${n} elements.`,a:C(n,k),ex:`C(${n}, ${k}) = ${n}!/(${k}! ${n-k}!) = ${C(n,k)}.`}}],
['counting subsets','Subsets with a required element',()=>{const n=R(6,14),k=R(2,5);return{q:`How many ${k}-element subsets of {1, 2, …, ${n}} contain 1?`,a:C(n-1,k-1),ex:`1 is in; choose the other ${k-1} from the remaining ${n-1}: C(${n-1}, ${k-1}) = ${C(n-1,k-1)}.`}}],
['counting subsets,subtraction principle','At least one from a group',()=>{const a=R(3,8),b=R(4,8),k=R(3,4);return{q:`A team of ${k} is chosen from ${a} women and ${b} men. How many teams include at least one woman?`,a:C(a+b,k)-C(b,k),ex:`All teams minus the all-men teams: C(${a+b}, ${k}) − C(${b}, ${k}) = ${C(a+b,k)} − ${C(b,k)} = ${C(a+b,k)-C(b,k)}.`}}]]},

{id:'3.6',t:'Pascal\'s triangle and the binomial theorem',
q:[
['binomial theorem','Find the coefficient of <i>x</i><sup>3</sup> in (<i>x</i> + 2)<sup>5</sup>.',{n:40},'C(5, 3) · 2² = 10 · 4 = 40.'],
['pascals triangle','Pascal\'s rule says C(9, 4) + C(9, 5) = C(10, <i>k</i>) for which <i>k</i> with 1 ≤ <i>k</i> ≤ 5?',{n:5},'C(n, k − 1) + C(n, k) = C(n + 1, k) with n = 9, k = 5.'],
['binomial theorem','Find C(8, 0) + C(8, 1) + … + C(8, 8).',{n:256},'Put x = y = 1 in (x + y)⁸: the sum is 2⁸ = 256.']],
g:[
['binomial theorem','Coefficient in a binomial power',()=>{const n=R(4,7),k=R(1,n-1);let a=R(-3,3);while(!a)a=R(-3,3);let b=R(-3,3);while(!b)b=R(-3,3);const c=C(n,k)*a**k*b**(n-k);
  const tm=(v,s)=>(v===1?'':v===-1?'−':S(v))+s,pw=(s,e)=>s+(e>1?`<sup>${e}</sup>`:'');
  return{q:`Find the coefficient of ${pw('<i>x</i>',k)}${pw('<i>y</i>',n-k)} in (${tm(a,'<i>x</i>')} ${b<0?'−':'+'} ${tm(Math.abs(b),'<i>y</i>')})<sup>${n}</sup>.`,a:c,ex:`C(${n}, ${k}) · (${S(a)})<sup>${k}</sup> · (${S(b)})<sup>${n-k}</sup> = ${C(n,k)} · ${S(a**k)} · ${S(b**(n-k))} = ${S(c)}.`}}],
['pascals triangle','An entry of Pascal\'s triangle',()=>{const n=R(6,14),k=R(2,n-2);return{q:`Rows and entries of Pascal's triangle are numbered from 0, so row 2 is 1, 2, 1. Find entry ${k} of row ${n}.`,a:C(n,k),ex:`Entry k of row n is C(n, k) = C(${n}, ${k}) = ${C(n,k)}.`}}],
['binomial theorem','Constant term',()=>{const m=R(2,6);return{q:`Find the term of (<i>x</i> + 1/<i>x</i>)<sup>${2*m}</sup> that does not involve <i>x</i>.`,a:C(2*m,m),ex:`The term C(${2*m}, k) x<sup>k</sup> x<sup>−(${2*m}−k)</sup> is constant when k = ${m}: C(${2*m}, ${m}) = ${C(2*m,m)}.`}}]]},

{id:'3.7',t:'The inclusion-exclusion principle',
q:[
['inclusion-exclusion','How many integers from 1 to 1000 are divisible by 2, 3 or 5?',{n:734},'500 + 333 + 200 − 166 − 100 − 66 + 33 = 734.'],
['inclusion-exclusion,lists','How many lists of length 6 from {0, 1, 2} use every symbol at least once?',{n:540},'3⁶ minus lists missing some symbol: 729 − 3 · 2⁶ + 3 · 1⁶ = 729 − 192 + 3 = 540.']],
g:[
['inclusion-exclusion,divisibility','Divisible by one of two numbers',()=>{const [a,b]=pk([[2,3],[3,5],[4,6],[6,10],[4,10],[3,7],[5,7],[6,9]]),N=R(100,999),l=a*b/gcd(a,b),v=Math.floor(N/a)+Math.floor(N/b)-Math.floor(N/l);
  return{q:`How many integers from 1 to ${N} are divisible by ${a} or by ${b}?`,a:v,ex:`⌊${N}/${a}⌋ + ⌊${N}/${b}⌋ − ⌊${N}/${l}⌋ (multiples of lcm ${l} were counted twice) = ${Math.floor(N/a)} + ${Math.floor(N/b)} − ${Math.floor(N/l)} = ${v}.`}}],
['inclusion-exclusion,divisibility','Divisible by none of three primes',()=>{const [p,q,r]=pk([[2,3,5],[2,3,7],[2,5,7],[3,5,7]]),N=p*q*r*R(2,9),u=N/p+N/q+N/r-N/(p*q)-N/(p*r)-N/(q*r)+N/(p*q*r);
  return{q:`How many integers from 1 to ${N} are divisible by none of ${p}, ${q} and ${r}?`,a:N-u,ex:`Divisible by at least one: ${N/p} + ${N/q} + ${N/r} − ${N/(p*q)} − ${N/(p*r)} − ${N/(q*r)} + ${N/(p*q*r)} = ${u}. So ${N} − ${u} = ${N-u}.`}}],
['inclusion-exclusion,cardinality of sets','Union of three sets',()=>{const z=Array.from({length:7},()=>R(1,8)),[a,b,c,ab,ac,bc,abc]=z,A=a+ab+ac+abc,B=b+ab+bc+abc,Cc=c+ac+bc+abc,AB=ab+abc,AC=ac+abc,BC=bc+abc,U=z.reduce((s,v)=>s+v,0);
  return{q:`|<i>A</i>| = ${A}, |<i>B</i>| = ${B}, |<i>C</i>| = ${Cc}, |<i>A</i> ∩ <i>B</i>| = ${AB}, |<i>A</i> ∩ <i>C</i>| = ${AC}, |<i>B</i> ∩ <i>C</i>| = ${BC} and |<i>A</i> ∩ <i>B</i> ∩ <i>C</i>| = ${abc}. Find |<i>A</i> ∪ <i>B</i> ∪ <i>C</i>|.`,a:U,ex:`${A} + ${B} + ${Cc} − ${AB} − ${AC} − ${BC} + ${abc} = ${U}.`}}]]},

{id:'3.8',t:'Counting multisets',
q:[
['multisets','How many multisets of size 4 can be made from {<i>a</i>, <i>b</i>, <i>c</i>}?',{n:15},'Stars and bars: 4 stars and 2 bars, C(6, 2) = 15.'],
['multisets','A bakery sells 5 kinds of doughnut. In how many ways can you choose a dozen, if only how many of each kind matters?',{n:1820},'Multisets of size 12 from 5 kinds: C(16, 4) = 1820.']],
g:[
['multisets','Nonnegative integer solutions',()=>{const r=R(3,5),n=R(5,12);return{q:`How many solutions in nonnegative integers has <i>x</i><sub>1</sub> + … + <i>x</i><sub>${r}</sub> = ${n}?`,a:C(n+r-1,r-1),ex:`${n} stars and ${r-1} bars: C(${n+r-1}, ${r-1}) = ${C(n+r-1,r-1)}.`}}],
['multisets','Positive integer solutions',()=>{const r=R(3,5),n=R(r+2,14);return{q:`How many solutions in positive integers has <i>x</i><sub>1</sub> + … + <i>x</i><sub>${r}</sub> = ${n}?`,a:C(n-1,r-1),ex:`Give each variable 1 first, leaving ${n-r} to share freely: C(${n-r+r-1}, ${r-1}) = ${C(n-1,r-1)}.`}}],
['multisets','Multisets of a given size',()=>{const n=R(3,7),k=R(3,8);return{q:`How many multisets of size ${k} can be made from a set of ${n} elements?`,a:C(n+k-1,k),ex:`${k} stars and ${n-1} bars: C(${n+k-1}, ${k}) = ${C(n+k-1,k)}.`}}]]},

{id:'3.9',t:'The division and pigeonhole principles',
q:[
['division principle','How many different arrangements of the letters of MISSISSIPPI are there?',{n:34650},'11!/(4! 4! 2!) = 34650: divide out the orders of the repeated I, S and P.'],
['pigeonhole principle','How many people must be in a room to be sure that two of them were born in the same month?',{n:13},'With 12 people all months could differ. With 13, two share a month.'],
['division principle','In how many ways can 6 people sit at a round table, if seatings that differ by a rotation count as the same?',{n:120},'6! seatings in a row, and each round seating comes from 6 rotations: 720/6 = 120.']],
g:[
['division principle','Arrangements of a word',()=>{const w=pk(WORDS),{c,n}=arr(w),rep=Object.entries(c).filter(([,v])=>v>1);
  return{q:`How many different arrangements of the letters of ${w} are there?`,a:n,ex:`${w.length}! divided by ${rep.map(([k,v])=>`${v}! for the ${k}s`).join(', ')}: ${n}.`}}],
['pigeonhole principle','Socks in the dark',()=>{const n=R(3,8),k=R(2,5);return{q:`A drawer holds socks of ${n} colours, many of each. How many socks must you take, without looking, to be sure of ${k} of the same colour?`,a:n*(k-1)+1,ex:`With ${n*(k-1)} socks you could have ${k-1} of each colour. One more forces ${k} of one colour: ${n*(k-1)+1}.`}}]]},

{id:'3.10',t:'Combinatorial proof',
q:[
['combinatorial proof,counting subsets','Give a combinatorial proof that <i>k</i> · C(<i>n</i>, <i>k</i>) = <i>n</i> · C(<i>n</i> − 1, <i>k</i> − 1) for 1 ≤ <i>k</i> ≤ <i>n</i>.',{proof:[
  'Count the ways to choose, from n people, a committee of k with one of its members named chair.',
  ['Choose the committee first, in C(n, k) ways, then its chair from its k members: k · C(n, k) ways.',{e:'k',v:'k'},'Once the committee is chosen, in how many ways can its chair be picked? Give an expression in k.'],
  ['Or choose the chair first, in n ways, then the other k − 1 members from the remaining n − 1 people: n · C(n − 1, k − 1) ways.',{e:'n-1',v:'n'},'After the chair is picked, from how many people are the other members chosen? Give an expression in n.'],
  'Both expressions count the same set of committees with chairs, so k · C(n, k) = n · C(n − 1, k − 1).']},
 'Count one set in two ways. Here the set is committees with a chair.'],
['combinatorial proof,binomial theorem','Give a combinatorial proof that C(<i>n</i>, 0) + C(<i>n</i>, 1) + … + C(<i>n</i>, <i>n</i>) = 2<sup><i>n</i></sup>.',{proof:[
  'Count the subsets of an n-element set A.',
  ['Each element is in the subset or not, so there are 2<sup>n</sup> subsets.',{n:2},'How many choices does each element have?'],
  ['Sorting the subsets by size, there are C(n, k) subsets of size k, for k = 0, 1, …, n.',{e:'k',v:'k'},'A subset counted by C(n, k) has how many elements? Give an expression in k.'],
  'Adding over k counts each subset once, so the sum of the C(n, k) is also the number of subsets.',
  'The two counts agree: C(n, 0) + … + C(n, n) = 2<sup>n</sup>.']},
 'The same set, the subsets of A, is counted all at once and then size by size.'],
['combinatorial proof,counting subsets','Give a combinatorial proof that C(<i>n</i>, <i>k</i>) = C(<i>n</i>, <i>n</i> − <i>k</i>).',{proof:[
  'C(n, k) counts the k-element subsets of an n-element set A.',
  ['Each k-element subset leaves out the elements of its complement, a subset of size n − k.',{e:'n-k',v:'n,k'},'How many elements has the complement of a k-element subset? Give an expression in n and k.'],
  'Taking complements matches the k-element subsets one to one with the (n − k)-element subsets: the complement of the complement is the set itself.',
  'So the two kinds of subsets are equally many: C(n, k) = C(n, n − k).']},
 'Choosing what to take is the same as choosing what to leave.'],
['combinatorial proof,pascals triangle','Give a combinatorial proof of Pascal\'s rule, C(<i>n</i> + 1, <i>k</i>) = C(<i>n</i>, <i>k</i>) + C(<i>n</i>, <i>k</i> − 1), for 1 ≤ <i>k</i> ≤ <i>n</i>.',{proof:[
  'C(n + 1, k) counts the k-element subsets of {1, 2, …, n + 1}.',
  'Sort them by whether they contain the element n + 1.',
  ['Those without n + 1 are k-element subsets of {1, …, n}: C(n, k) of them.',{e:'k',v:'k'},'A subset without n + 1 chooses how many elements from {1, …, n}? Give an expression in k.'],
  ['Those with n + 1 choose their other k − 1 elements from {1, …, n}: C(n, k − 1) of them.',{e:'k-1',v:'k'},'A subset with n + 1 chooses how many more elements from {1, …, n}? Give an expression in k.'],
  'Every subset falls in exactly one group, so C(n + 1, k) = C(n, k) + C(n, k − 1).']},
 'Fix one element and split the subsets by whether they contain it.'],
['combinatorial proof,binomial theorem','Both sides of C(<i>n</i>, 0) + 2C(<i>n</i>, 1) + 4C(<i>n</i>, 2) + … + 2<sup><i>n</i></sup>C(<i>n</i>, <i>n</i>) = 3<sup><i>n</i></sup> count the lists of length <i>n</i> from {<i>a</i>, <i>b</i>, <i>c</i>}: choose the k positions that are not <i>a</i>, then fill each with <i>b</i> or <i>c</i>. For <i>n</i> = 5, what is the common value?',{n:243},'3⁵ = 243. On the left, 1 + 10 + 40 + 80 + 80 + 32 = 243.']]});
// ---- Chapters 4 to 6: Direct, contrapositive and contradiction proof ----
SECS.push(
{id:'4.3',t:'Direct proof',
q:[
['direct proof,parity','Prove: if <i>x</i> is an odd integer, then <i>x</i><sup>3</sup> is odd.',{proof:[
  'Suppose x is odd. By definition x = 2k + 1 for some integer k.',
  ['Then x<sup>3</sup> = 8k<sup>3</sup> + 12k<sup>2</sup> + 6k + 1 = 2(4k<sup>3</sup> + 6k<sup>2</sup> + 3k) + 1.',{e:'4k^3+6k^2+3k',v:'k'},'Your proof wrote x³ = 2m + 1. What is m in terms of k?'],
  'Since k is an integer, m = 4k<sup>3</sup> + 6k<sup>2</sup> + 3k is an integer.',
  'So x<sup>3</sup> = 2m + 1 is odd.']},
 'Unpack the definition of odd, compute, and pack the result back into the same form.'],
['direct proof,divisibility','Prove: for integers <i>a</i>, <i>b</i>, <i>c</i>, if <i>a</i> | <i>b</i> and <i>b</i> | <i>c</i>, then <i>a</i> | <i>c</i>.',{proof:[
  'Suppose a | b and b | c.',
  'By definition b = ad and c = bf for some integers d and f.',
  ['Substituting, c = (ad)f = a(df).',{e:'d*f',v:'d,f'},'Your proof wrote c = a · (something). What, in terms of d and f?'],
  'df is an integer, so a | c by definition.']},
 'Divisibility is defined by an equation, so substitute one equation into the other.'],
['direct proof,divisibility','Prove: for integers <i>a</i> and <i>b</i>, if <i>a</i> | <i>b</i>, then <i>a</i><sup>2</sup> | <i>b</i><sup>2</sup>.',{proof:[
  'Suppose a | b, so b = ac for some integer c.',
  ['Square: b<sup>2</sup> = a<sup>2</sup>c<sup>2</sup>.',{e:'c^2',v:'c'},'Your proof wrote b² = a² · (something). What, in terms of c?'],
  'c<sup>2</sup> is an integer.',
  'So a<sup>2</sup> | b<sup>2</sup> by the definition of divisibility.']},
 'A direct proof: from b = ac, square both sides.'],
['direct proof,parity,divisibility','Prove: if <i>n</i> is an odd integer, then 8 | <i>n</i><sup>2</sup> − 1.',{proof:[
  'Suppose n is odd, so n = 2k + 1 for an integer k.',
  ['Then n<sup>2</sup> − 1 = 4k<sup>2</sup> + 4k = 4k(k + 1).',{e:'4k^2+4k',v:'k'},'What is n² − 1, expanded, in terms of k?'],
  'k and k + 1 are consecutive integers, so one of them is even, and k(k + 1) = 2m for an integer m.',
  ['So n<sup>2</sup> − 1 = 8m, and 8 | n<sup>2</sup> − 1.',{n:8},'n² − 1 is what number times m?']]},
 'After the algebra, use that a product of consecutive integers is even.'],
['direct proof,parity','In a direct proof that the product of two odd integers is odd, write <i>a</i> = 2<i>k</i> + 1 and <i>b</i> = 2<i>m</i> + 1. Then <i>ab</i> = 2(□) + 1. Give □ in terms of <i>k</i> and <i>m</i>.',{e:'2*k*m+k+m',v:'k,m'},'ab = 4km + 2k + 2m + 1 = 2(2km + k + m) + 1.']],
g:[
['divisibility','Divides or not',()=>{const a=R(3,15),b=pk([a*R(2,15),a*R(2,15)+R(1,a-1)]),y=b%a===0;
  return{q:`Does ${a} divide ${b}? Answer yes or no.`,a:YN(y),ex:y?`${b} = ${a} · ${b/a}.`:`${b} = ${a} · ${Math.floor(b/a)} + ${b%a}, with remainder ${b%a} ≠ 0.`}}]]},

{id:'4.4',t:'Using cases',
q:[
['cases,parity','Prove that <i>n</i><sup>2</sup> + <i>n</i> is even for every integer <i>n</i>.',{proof:[
  'Every integer is even or odd. Treat the two cases.',
  ['Case n even: n = 2k, and n<sup>2</sup> + n = 4k<sup>2</sup> + 2k = 2(2k<sup>2</sup> + k), which is even.',{e:'2k^2+k',v:'k'},'In the even case, n² + n = 2 · (what)? In terms of k.'],
  ['Case n odd: n = 2k + 1, and n<sup>2</sup> + n = 4k<sup>2</sup> + 6k + 2 = 2(2k<sup>2</sup> + 3k + 1), which is even.',{e:'2k^2+3k+1',v:'k'},'In the odd case, n² + n = 2 · (what)? In terms of k.'],
  'In both cases n<sup>2</sup> + n is even.']},
 'Two cases cover every integer. (Or note n² + n = n(n + 1).)'],
['cases,divisibility','Prove that 3 does not divide <i>n</i><sup>2</sup> + 1 for any integer <i>n</i>.',{proof:[
  'Divide n by 3: n = 3k, 3k + 1 or 3k + 2 for an integer k.',
  ['If n = 3k, then n<sup>2</sup> + 1 = 3(3k<sup>2</sup>) + 1.',{e:'3k^2',v:'k'},'For n = 3k, n² + 1 = 3 · (what) + 1? In terms of k.'],
  ['If n = 3k + 1, then n<sup>2</sup> + 1 = 3(3k<sup>2</sup> + 2k) + 2.',{e:'3k^2+2k',v:'k'},'For n = 3k + 1, n² + 1 = 3 · (what) + 2? In terms of k.'],
  ['If n = 3k + 2, then n<sup>2</sup> + 1 = 9k<sup>2</sup> + 12k + 5 = 3(3k<sup>2</sup> + 4k + 1) + 2.',{e:'3k^2+4k+1',v:'k'},'For n = 3k + 2, n² + 1 = 3 · (what) + 2? In terms of k.'],
  'In every case n<sup>2</sup> + 1 leaves remainder 1 or 2 on division by 3, so 3 does not divide it.']},
 'Cases by the remainder on division by 3.'],
['cases,parity','Every square <i>n</i><sup>2</sup> leaves remainder 0 or 1 on division by 4. Which remainder does it leave when <i>n</i> is odd?',{n:1},'(2k + 1)² = 4(k² + k) + 1.'],
['cases','A proof by cases on the remainder of <i>n</i> on division by 5 has how many cases?',{n:5},'The remainders are 0, 1, 2, 3 and 4.']],
g:[
['cases,divisibility','Remainder of a square',()=>{const n=R(10,99),m=R(3,9);return{q:`What remainder does ${n}<sup>2</sup> leave on division by ${m}?`,a:n*n%m,ex:`${n} = ${m} · ${Math.floor(n/m)} + ${n%m}, so ${n}² leaves the same remainder as ${n%m}² = ${(n%m)**2}, which is ${n*n%m}.`}}]]},

{id:'4.5',t:'Treating similar cases',
q:[
['similar cases,parity','Prove: if two integers have opposite parity, their sum is odd.',{proof:[
  'Suppose m and n have opposite parity. Without loss of generality m is even and n is odd; the other case is the same with the names swapped.',
  'Then m = 2a and n = 2b + 1 for integers a and b.',
  ['So m + n = 2a + 2b + 1 = 2(a + b) + 1.',{e:'a+b',v:'a,b'},'Your proof wrote m + n = 2 · (what) + 1? In terms of a and b.'],
  'a + b is an integer, so m + n is odd.']},
 'The two cases differ only by renaming, so one argument covers both.'],
['similar cases','Prove that max(<i>x</i>, <i>y</i>) + min(<i>x</i>, <i>y</i>) = <i>x</i> + <i>y</i> for all real <i>x</i>, <i>y</i>.',{proof:[
  'The statement does not change when x and y are swapped, so without loss of generality x ≤ y.',
  ['Then max(x, y) = y and min(x, y) = x.',{e:'y',v:'x,y'},'When x ≤ y, what is max(x, y)?'],
  'So max(x, y) + min(x, y) = y + x = x + y.',
  'The case y ≤ x is the same with the names swapped.']},
 'Symmetry in x and y lets one case stand for both.'],
['similar cases,parity','<i>m</i> and <i>n</i> have opposite parity. Is <i>m</i><sup>2</sup> + <i>n</i><sup>2</sup> even or odd?',{w:['odd']},'One square is even and the other odd, and even + odd is odd.'],
['similar cases,parity','<i>m</i> and <i>n</i> have the same parity. Is <i>m</i> − <i>n</i> even or odd?',{w:['even']},'Both even: 2a − 2b. Both odd: (2a + 1) − (2b + 1). Either way 2(a − b).'],
['similar cases','"Without loss of generality, suppose <i>x</i> ≤ <i>y</i>" lets one argument stand for how many cases?',{n:2},'The case x ≤ y and the case y ≤ x, which is the same with the names swapped.']]},

{id:'5.1',t:'Contrapositive proof',
q:[
['contrapositive,parity','Prove: for an integer <i>n</i>, if <i>n</i><sup>2</sup> is even, then <i>n</i> is even.',{proof:[
  'Prove the contrapositive: if n is odd, then n<sup>2</sup> is odd.',
  'Suppose n is odd, so n = 2k + 1 for an integer k.',
  ['Then n<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 2(2k<sup>2</sup> + 2k) + 1.',{e:'2k^2+2k',v:'k'},'Your proof wrote n² = 2 · (what) + 1? In terms of k.'],
  'So n<sup>2</sup> is odd, which proves the contrapositive and so the statement.']},
 'Directly, n² = 2a tells you little about n. The contrapositive starts from a usable form of n.'],
['contrapositive,parity','Prove: for an integer <i>x</i>, if <i>x</i><sup>2</sup> − 6<i>x</i> + 5 is even, then <i>x</i> is odd.',{proof:[
  'Prove the contrapositive: if x is even, then x<sup>2</sup> − 6x + 5 is odd.',
  'Suppose x is even, so x = 2a for an integer a.',
  ['Then x<sup>2</sup> − 6x + 5 = 4a<sup>2</sup> − 12a + 5 = 2(2a<sup>2</sup> − 6a + 2) + 1.',{e:'2a^2-6a+2',v:'a'},'Your proof wrote x² − 6x + 5 = 2 · (what) + 1? In terms of a.'],
  'So x<sup>2</sup> − 6x + 5 is odd.']},
 'Assume "x is not odd" and show "the expression is not even".'],
['contrapositive,inequalities','Prove: for real <i>x</i>, <i>y</i>, if <i>y</i><sup>3</sup> + <i>yx</i><sup>2</sup> ≤ <i>x</i><sup>3</sup> + <i>xy</i><sup>2</sup>, then <i>y</i> ≤ <i>x</i>.',{proof:[
  'Prove the contrapositive: if y > x, then y<sup>3</sup> + yx<sup>2</sup> > x<sup>3</sup> + xy<sup>2</sup>.',
  ['Suppose y > x. Then (y<sup>3</sup> + yx<sup>2</sup>) − (x<sup>3</sup> + xy<sup>2</sup>) = (y − x)(x<sup>2</sup> + y<sup>2</sup>).',{e:'(y-x)*(x^2+y^2)',v:'x,y'},'Factor y³ + yx² − x³ − xy². Give the factored form in x and y.'],
  'y − x > 0, and x<sup>2</sup> + y<sup>2</sup> > 0 because x and y are not both 0 (they are different).',
  'So the difference is positive: y<sup>3</sup> + yx<sup>2</sup> > x<sup>3</sup> + xy<sup>2</sup>.']},
 'The contrapositive turns the goal into showing a product is positive.'],
['contrapositive','The contrapositive of "if 7<i>x</i> + 9 is even, then <i>x</i> is odd" begins "if <i>x</i> is …". Even or odd?',{w:['even']},'The contrapositive of P ⇒ Q is ∼Q ⇒ ∼P, and "not odd" is even.']],
g:[
['contrapositive,parity','Parity from a linear expression',()=>{const a=2*R(1,6)+1,b=R(1,20);return{q:`<i>x</i> is an integer and ${a}<i>x</i> + ${b} is even. Is <i>x</i> even or odd?`,a:{w:[b%2?'odd':'even']},ex:`${a} is odd, so ${a}x has the parity of x. ${a}x + ${b} is even exactly when x has the parity of ${b}: ${b%2?'odd':'even'}.`}}]]},

{id:'5.2',t:'Congruence of integers',
q:[
['congruence,modular arithmetic','Find the remainder of 2<sup>100</sup> on division by 7.',{n:2},'2³ = 8 ≡ 1 (mod 7), and 100 = 3 · 33 + 1, so 2¹⁰⁰ ≡ 2.'],
['congruence','Find the integer <i>x</i> with 0 ≤ <i>x</i> < 9 and <i>x</i> ≡ −22 (mod 9).',{n:5},'−22 + 27 = 5, and 27 is a multiple of 9.'],
['congruence,direct proof','Prove: if <i>a</i> ≡ <i>b</i> (mod <i>n</i>), then <i>a</i><sup>2</sup> ≡ <i>b</i><sup>2</sup> (mod <i>n</i>).',{proof:[
  'Suppose a ≡ b (mod n), so n | a − b and a − b = nk for an integer k.',
  ['Then a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b) = n · k(a + b).',{e:'k*(a+b)',v:'k,a,b'},'Your proof wrote a² − b² = n · (what)? In terms of k, a, b.'],
  'k(a + b) is an integer, so n | a<sup>2</sup> − b<sup>2</sup>.',
  'By the definition of congruence, a<sup>2</sup> ≡ b<sup>2</sup> (mod n).']},
 'Factor the difference of squares to bring out a − b.'],
['congruence,direct proof','Prove: if <i>a</i> ≡ <i>b</i> (mod <i>n</i>) and <i>c</i> ≡ <i>d</i> (mod <i>n</i>), then <i>a</i> + <i>c</i> ≡ <i>b</i> + <i>d</i> (mod <i>n</i>).',{proof:[
  'Suppose a − b = nk and c − d = nl for integers k and l.',
  ['Then (a + c) − (b + d) = (a − b) + (c − d) = n(k + l).',{e:'k+l',v:'k,l'},'Your proof wrote (a + c) − (b + d) = n · (what)?'],
  'k + l is an integer, so n | (a + c) − (b + d).',
  'That is, a + c ≡ b + d (mod n).']},
 'Rearrange the difference into the two given differences.']],
g:[
['congruence','Congruent or not',()=>{const n=R(3,12),a=R(-40,60),b=pk([a+n*R(-5,5),a+n*R(-5,5)+R(1,n-1)]),y=(a-b)%n===0;
  return{q:`Is ${S(a)} ≡ ${S(b)} (mod ${n})? Answer yes or no.`,a:YN(y),ex:`${S(a)} − ${S(b)} = ${S(a-b)}, which ${y?'is':'is not'} a multiple of ${n}.`.replace('− −','+ ')}}],
['congruence,modular arithmetic','Remainder of a power',()=>{const n=R(5,13),a=R(2,9),k=R(10,60),v=mpow(a,k,n);return{q:`Find the remainder of ${a}<sup>${k}</sup> on division by ${n}.`,a:v,ex:`Reduce step by step: the powers of ${a} mod ${n} repeat, and ${a}<sup>${k}</sup> ≡ ${v} (mod ${n}).`}}]]},

{id:'6.1',t:'Proving statements with contradiction',
q:[
['proof by contradiction,irrationality','Prove that √2 is irrational.',{proof:[
  'Suppose for contradiction that √2 is rational: √2 = a/b with integers a, b, b ≠ 0, and the fraction in lowest terms.',
  ['Squaring, a<sup>2</sup> = 2b<sup>2</sup>, so a<sup>2</sup> is even and therefore a is even.',{e:'2b^2',v:'b'},'Squaring √2 = a/b gives a² = ? In terms of b.'],
  ['Write a = 2c. Then 4c<sup>2</sup> = 2b<sup>2</sup>, so b<sup>2</sup> = 2c<sup>2</sup>, and b is even too.',{e:'2c^2',v:'c'},'After a = 2c, what does b² equal? In terms of c.'],
  'Both a and b are even, so a/b is not in lowest terms: a contradiction.',
  'So √2 is irrational.']},
 'Assume a lowest-terms fraction and show 2 divides both its top and bottom.'],
['proof by contradiction,divisibility','Prove that there are no integers <i>a</i> and <i>b</i> with 21<i>a</i> + 30<i>b</i> = 1.',{proof:[
  'Suppose for contradiction that 21a + 30b = 1 for some integers a, b.',
  ['The left side is 3(7a + 10b), a multiple of 3.',{n:3},'Which prime divides 21a + 30b for every a and b?'],
  'So 3 | 1, which is false.',
  'No such integers exist.']},
 'A common factor of the coefficients must divide the right side.'],
['proof by contradiction,irrationality','Prove that log<sub>2</sub> 3 is irrational.',{proof:[
  'Suppose log<sub>2</sub> 3 = a/b with positive integers a, b (it is positive, since 3 > 1).',
  'Then 2<sup>a/b</sup> = 3, and raising to the power b gives 2<sup>a</sup> = 3<sup>b</sup>.',
  ['2<sup>a</sup> is even because a ≥ 1.',{w:['even']},'Is 2ᵃ even or odd?'],
  ['3<sup>b</sup> is odd, as a product of odd numbers.',{w:['odd']},'Is 3ᵇ even or odd?'],
  'An even number cannot equal an odd one: a contradiction, so log<sub>2</sub> 3 is irrational.']},
 'Clear the fraction by raising to a power, then compare parities.'],
['proof by contradiction','In a proof by contradiction of a statement <i>P</i>, what do you assume? Type it in words, such as "not p".',{w:['not p']},'Assume ∼P and derive a contradiction, so ∼P cannot be true.'],
['proof by contradiction,irrationality','Is √2 + 1 rational or irrational?',{w:['irrational']},'If √2 + 1 = r were rational, then √2 = r − 1 would be rational.']]},

{id:'6.2',t:'Proving conditional statements by contradiction',
q:[
['proof by contradiction,parity','Prove: if <i>a</i>, <i>b</i> ∈ ℤ, then <i>a</i><sup>2</sup> − 4<i>b</i> ≠ 2.',{proof:[
  'Suppose for contradiction that a<sup>2</sup> − 4b = 2 for some integers a, b.',
  'Then a<sup>2</sup> = 4b + 2 = 2(2b + 1) is even, so a is even: a = 2c.',
  ['So 4c<sup>2</sup> − 4b = 2, and dividing by 2, 2c<sup>2</sup> − 2b = 1.',{n:1},'After dividing 4c² − 4b = 2 by 2, the even number 2c² − 2b equals which number?'],
  'The left side is even and 1 is odd: a contradiction. So a<sup>2</sup> − 4b ≠ 2.']},
 'Assume the equation holds and chase parity.'],
['proof by contradiction,inequalities','Prove: if <i>x</i> > 0, then <i>x</i> + 1/<i>x</i> ≥ 2.',{proof:[
  'Suppose x > 0 and, for contradiction, x + 1/x < 2.',
  'Multiply by x > 0: x<sup>2</sup> + 1 < 2x, so x<sup>2</sup> − 2x + 1 < 0.',
  ['That says (x − 1)<sup>2</sup> < 0.',{e:'(x-1)^2'},'Write x² − 2x + 1 as a square. Give the whole expression.'],
  'A square is never negative: a contradiction. So x + 1/x ≥ 2.']},
 'Assume P and ∼Q, then reach an impossible inequality.'],
['proof by contradiction,irrationality','Prove: if <i>r</i> is rational and <i>x</i> is irrational, then <i>r</i> + <i>x</i> is irrational.',{proof:[
  'Suppose r is rational, x is irrational, and for contradiction r + x is rational.',
  'Write r = c/d and r + x = a/b with integers and b, d ≠ 0.',
  ['Then x = a/b − c/d = (ad − bc)/(bd).',{e:'(a*d-b*c)/(b*d)',v:'a,b,c,d',d:[1,3]},'Write x = a/b − c/d as a single fraction in a, b, c, d.'],
  'ad − bc and bd are integers with bd ≠ 0, so x is rational: a contradiction.']},
 'Solve for x and see that it would be a quotient of integers.'],
['proof by contradiction,conditionals','To prove <i>P</i> ⇒ <i>Q</i> by contradiction, you assume <i>P</i> and what else? Type it in words, such as "not q".',{w:['not q']},'Assume P and ∼Q, the one case in which P ⇒ Q is false, and reach a contradiction.'],
['proof by contradiction,congruence','Is there an integer <i>n</i> with <i>n</i><sup>2</sup> = 4<i>k</i> + 3 for some integer <i>k</i>? Answer yes or no.',YN(0),'Squares leave remainder 0 or 1 on division by 4, never 3.']]},

{id:'6.3',t:'Combining techniques',
q:[
['infinitely many primes,proof by contradiction','Prove that there are infinitely many primes.',{proof:[
  'Suppose for contradiction that there are only finitely many primes, p<sub>1</sub>, …, p<sub>k</sub>.',
  'Let a = p<sub>1</sub>p<sub>2</sub>⋯p<sub>k</sub> + 1. Since a > 1, some prime divides a, and it is one of the p<sub>i</sub>.',
  ['Then p<sub>i</sub> divides a − p<sub>1</sub>⋯p<sub>k</sub> = 1.',{n:1},'p_i divides a and the product p₁⋯p_k, so it divides their difference. What is it?'],
  'No prime divides 1: a contradiction. So there are infinitely many primes.']},
 'Euclid: the product of all the primes plus one has a prime factor not on the list.'],
['proof by contradiction,irrationality','Prove that every nonzero rational number <i>r</i> is the product of two irrational numbers.',{proof:[
  'Write r = √2 · (r/√2). √2 is irrational.',
  ['It remains to show that r/√2 is irrational. Suppose it equals a rational s. Then s ≠ 0 and √2 = r/s.',{e:'r/s',v:'r,s',d:[1,3]},'If r/√2 = s, what is √2 in terms of r and s?'],
  'r/s is a quotient of nonzero rationals, so it is rational, contradicting that √2 is irrational.',
  'So r is the product of the irrational numbers √2 and r/√2.']},
 'A direct construction, with a proof by contradiction inside it.'],
['infinitely many primes,primes','In Euclid\'s argument with the primes 2, 3, 5, 7, 11, 13, the number 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 is not prime. Give its smallest prime factor.',{n:59},'30031 = 59 · 509. Euclid\'s number need not be prime; its prime factors are just new primes.'],
['infinitely many primes,primes','Is 2 · 3 · 5 · 7 + 1 = 211 prime? Answer yes or no.',YN(1),'No prime up to √211 ≈ 14.5 divides it: 2, 3, 5, 7, 11 and 13 all fail.'],
['proof by contradiction,irrationality','√2 is irrational. Is √2/3 rational or irrational?',{w:['irrational']},'If √2/3 = r were rational, √2 = 3r would be rational.']]});

// ---- Chapters 7 to 9: Non-conditional statements, sets, disproof ----
SECS.push(
{id:'7.1',t:'If-and-only-if proof',
q:[
['iff proof,parity','Prove: an integer <i>n</i> is odd if and only if <i>n</i><sup>2</sup> is odd.',{proof:[
  ['(⇒) If n is odd, n = 2k + 1 and n<sup>2</sup> = 2(2k<sup>2</sup> + 2k) + 1 is odd.',{e:'2k^2+2k',v:'k'},'For n = 2k + 1, n² = 2 · (what) + 1? In terms of k.'],
  '(⇐) Use the contrapositive: if n is even, n<sup>2</sup> is even.',
  ['If n = 2k, then n<sup>2</sup> = 2(2k<sup>2</sup>), which is even.',{e:'2k^2',v:'k'},'For n = 2k, n² = 2 · (what)? In terms of k.'],
  'Both directions hold, so n is odd ⇔ n<sup>2</sup> is odd.']},
 'Two proofs: one for each direction.'],
['iff proof,divisibility','Prove: for an integer <i>a</i>, 14 | <i>a</i> if and only if 7 | <i>a</i> and 2 | <i>a</i>.',{proof:[
  ['(⇒) If a = 14k, then a = 7(2k) and a = 2(7k).',{e:'2k',v:'k'},'a = 14k = 7 · (what)?'],
  '(⇐) Suppose 7 | a and 2 | a, so a = 7k. Then 2 | 7k.',
  'Since 7k is even and 7 is odd, k is even: k = 2m (an odd k would make 7k odd).',
  ['So a = 7(2m) = 14m and 14 | a.',{e:'m',v:'m'},'a = 14 · (what)? In terms of m.']]},
 'The backward direction is the harder one: use that 2 and 7 share no factor.'],
['iff proof,biconditionals','A proof of <i>P</i> ⇔ <i>Q</i> proves <i>P</i> ⇒ <i>Q</i> and one other conditional. Which? Type it like "q implies p".',{w:['q implies p','if q then p','q p']},'P ⇔ Q is (P ⇒ Q) ∧ (Q ⇒ P). Each direction is a separate proof.','prf-oh32t3'],
['iff proof,divisibility','Is "for an integer <i>a</i>, 6 | <i>a</i> ⇔ (2 | <i>a</i> and 3 | <i>a</i>)" true or false?',TF(1),'2 and 3 share no factor, so a multiple of both is a multiple of 6.'],
['iff proof,divisibility','Is "for an integer <i>a</i>, 24 | <i>a</i> ⇔ (4 | <i>a</i> and 6 | <i>a</i>)" true or false?',TF(0),'a = 12 is divisible by 4 and 6 but not by 24. (4 and 6 share the factor 2.)']]},

{id:'7.2',t:'Equivalent statements',
q:[
['equivalent statements','To prove four statements equivalent with the cycle <i>P</i><sub>1</sub> ⇒ <i>P</i><sub>2</sub> ⇒ <i>P</i><sub>3</sub> ⇒ <i>P</i><sub>4</sub> ⇒ <i>P</i><sub>1</sub>, how many implications do you prove?',{n:4},'One for each arrow. Any other implication follows by going round the cycle.'],
['equivalent statements','Proving each of 5 statements implies each other one directly takes 5 · 4 = 20 implications. How many fewer does a cycle need?',{n:15},'A cycle needs 5, so 20 − 5 = 15 fewer.'],
['equivalent statements,parity','Prove that for an integer <i>n</i> these are equivalent: (a) <i>n</i> is odd; (b) <i>n</i><sup>2</sup> is odd; (c) <i>n</i><sup>2</sup> + 2<i>n</i> is odd.',{proof:[
  ['(a) ⇒ (b): n = 2k + 1 gives n<sup>2</sup> = 2(2k<sup>2</sup> + 2k) + 1.',{e:'2k^2+2k',v:'k'},'For n = 2k + 1, n² = 2 · (what) + 1?'],
  '(b) ⇒ (c): n<sup>2</sup> + 2n is the odd number n<sup>2</sup> plus the even number 2n, so it is odd.',
  ['(c) ⇒ (a), by contrapositive: if n = 2k, then n<sup>2</sup> + 2n = 2(2k<sup>2</sup> + 2k), which is even.',{e:'2k^2+2k',v:'k'},'For n = 2k, n² + 2n = 2 · (what)?'],
  'The cycle (a) ⇒ (b) ⇒ (c) ⇒ (a) shows all three are equivalent.']},
 'Three implications in a cycle instead of six.'],
['equivalent statements','<i>P</i>, <i>Q</i> and <i>R</i> are equivalent statements and <i>Q</i> is false. How many of the three are true?',{n:0},'Equivalent statements all have the same truth value.'],
['equivalent statements,logical inference','<i>P</i> ⇒ <i>Q</i>, <i>Q</i> ⇒ <i>R</i> and <i>R</i> ⇒ <i>P</i> have all been proved. Does <i>Q</i> ⇒ <i>P</i> follow? Answer yes or no.',YN(1),'Q ⇒ R and R ⇒ P chain to Q ⇒ P.']]},

{id:'7.3',t:'Existence proofs; existence and uniqueness proofs',
q:[
['existence proof,congruence','Find the integer <i>x</i> with 0 ≤ <i>x</i> < 12 and 7<i>x</i> ≡ 1 (mod 12).',{n:7},'7 · 7 = 49 = 4 · 12 + 1.'],
['existence proof','Find the natural numbers <i>x</i> < <i>y</i> with <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 25. Give <i>x</i>, <i>y</i>.',{l:[3,4]},'9 + 16 = 25, and no other pair of positive integers works.'],
['uniqueness proof,existence proof','Prove that there is exactly one real number <i>x</i> with 5<i>x</i> − 3 = 12.',{proof:[
  ['Existence: x = 3 works, since 5 · 3 − 3 = 12.',{n:3},'Which x did your proof exhibit?'],
  'Uniqueness: suppose 5x − 3 = 12 and 5y − 3 = 12.',
  'Then 5x − 3 = 5y − 3, so 5x = 5y and x = y.',
  'So there is one and only one such x.']},
 'Existence and uniqueness are two separate claims, each with its own proof.'],
['existence proof','Prove that there are three consecutive integers whose sum is 2025.',{proof:[
  'Three consecutive integers n, n + 1, n + 2 sum to 3n + 3.',
  ['3n + 3 = 2025 gives n = 674.',{n:674},'Which n did your proof find?'],
  'Check: 674 + 675 + 676 = 2025.',
  'So such integers exist.']},
 'A constructive existence proof: name the example and check it.']],
g:[
['existence proof,congruence','A modular inverse',()=>{let n,a;do{n=R(5,19);a=R(2,n-1)}while(gcd(a,n)!==1);const x=rg(0,n-1).find(x=>a*x%n===1);
  return{q:`Find the integer <i>x</i> with 0 ≤ <i>x</i> < ${n} and ${a}<i>x</i> ≡ 1 (mod ${n}).`,a:x,ex:`${a} · ${x} = ${a*x} = ${n} · ${(a*x-1)/n} + 1. It exists because gcd(${a}, ${n}) = 1, and it is unique between 0 and ${n-1}.`}}]]},

{id:'7.4',t:'Constructive versus non-constructive proofs',
q:[
['constructive proof,irrationality','Prove that there are irrational numbers <i>a</i> and <i>b</i> with <i>a</i><sup><i>b</i></sup> rational, without deciding which pair works.',{proof:[
  'Consider √2<sup>√2</sup>. It is either rational or irrational.',
  'If it is rational, take a = b = √2: both irrational, and a<sup>b</sup> is rational.',
  ['If it is irrational, take a = √2<sup>√2</sup> and b = √2.',{n:Math.SQRT2,show:'√2'},'In the second case, what is b?'],
  ['Then a<sup>b</sup> = √2<sup>√2 · √2</sup> = √2<sup>2</sup> = 2, which is rational.',{n:2},'What is (√2^√2)^√2?'],
  'In either case the required a and b exist.']},
 'Non-constructive: the proof shows a pair exists but does not say which.'],
['constructive proof,irrationality','A constructive example: <i>a</i> = √2 and <i>b</i> = log<sub>2</sub> 9 are irrational. Find <i>a</i><sup><i>b</i></sup>.',{n:3},'√2^(log₂ 9) = 2^((log₂ 9)/2) = 9^(1/2) = 3.'],
['constructive proof','"There is a prime greater than 10<sup>100</sup>, because there are infinitely many primes." Is that a constructive proof? Answer yes or no.',YN(0),'It proves the prime exists without naming one.'],
['constructive proof,primes','Give the smallest <i>n</i> > 10 for which <i>n</i> and <i>n</i> + 2 are both prime.',{n:11},'11 and 13 are both prime. Naming it is a constructive proof that such an n exists.'],
['constructive proof,irrationality','Give the one rational number with denominator 2 strictly between √2 and √3.',{n:1.5,show:'3/2'},'√2 ≈ 1.414 and √3 ≈ 1.732; 1 and 2 are outside, 3/2 is inside.']]},

{id:'8.1',t:'How to prove a ∈ A',
q:[
['set membership,congruence','Is 2026 an element of {<i>x</i> ∈ ℤ : <i>x</i> ≡ 2 (mod 4)}? Answer yes or no.',YN(1),'2026 = 4 · 506 + 2.'],
['set membership,power sets','Is {1, 3} an element of 𝒫({1, 2, 3})? Answer yes or no.',YN(1),'{1, 3} ⊆ {1, 2, 3}.'],
['set membership,divisibility','Let <i>B</i> = {<i>x</i> ∈ ℤ : 6 | <i>x</i>}. Prove that <i>n</i><sup>3</sup> − <i>n</i> ∈ <i>B</i> for every integer <i>n</i>.',{proof:[
  'To show n<sup>3</sup> − n ∈ B, show it satisfies the defining condition: 6 | n<sup>3</sup> − n.',
  ['Factor: n<sup>3</sup> − n = (n − 1)n(n + 1), a product of three consecutive integers.',{e:'(n-1)*n*(n+1)',v:'n'},'Give n³ − n in factored form.'],
  'One of two consecutive integers is even, so 2 divides the product.',
  ['One of three consecutive integers is a multiple of 3, so 3 divides the product.',{n:3},'Among three consecutive integers, one is always a multiple of which prime (other than 2)?'],
  '2 and 3 both divide it and share no factor, so 6 | n<sup>3</sup> − n, and n<sup>3</sup> − n ∈ B.']},
 'Membership means meeting the set\'s condition.']],
g:[
['set membership,congruence','Membership in a congruence class',()=>{const m=R(3,11),r=R(0,m-1),x=R(-60,120),y=((x-r)%m+m)%m===0;
  return{q:`Is ${S(x)} an element of {<i>k</i> ∈ ℤ : <i>k</i> ≡ ${r} (mod ${m})}? Answer yes or no.`,a:YN(y),ex:`${S(x)} leaves remainder ${((x%m)+m)%m} on division by ${m}, ${y?'the':'not the'} same as ${r}.`}}],
['set membership,divisibility','Membership in a set of combinations',()=>{const a=pk([4,6,8,9,10,12,14,15]),b=pk([6,9,10,15,21,25]),n=R(1,40),g=gcd(a,b),y=n%g===0;
  return{q:`Is ${n} an element of {${a}<i>x</i> + ${b}<i>y</i> : <i>x</i>, <i>y</i> ∈ ℤ}? Answer yes or no.`,a:YN(y),ex:`The set is the multiples of gcd(${a}, ${b}) = ${g} (by Bézout), and ${n} ${y?'is':'is not'} one.`}}]]},

{id:'8.2',t:'How to prove A ⊆ B',
q:[
['subset proofs,divisibility','Prove that {12<i>a</i> + 4<i>b</i> : <i>a</i>, <i>b</i> ∈ ℤ} ⊆ {4<i>c</i> : <i>c</i> ∈ ℤ}.',{proof:[
  'Take an arbitrary x in the first set: x = 12a + 4b for some integers a and b.',
  ['Then x = 4(3a + b).',{e:'3a+b',v:'a,b'},'x = 4 · (what)? In terms of a and b.'],
  'c = 3a + b is an integer, so x = 4c is in the second set.',
  'Every element of the first set is in the second, so the first is a subset of the second.']},
 'Take an arbitrary element of the left set and show it meets the right set\'s condition.'],
['subset proofs,parity','Prove that {<i>n</i> ∈ ℤ : <i>n</i> ≡ 3 (mod 4)} is a subset of the set of odd integers.',{proof:[
  'Let n ≡ 3 (mod 4). Then 4 | n − 3, so n = 4k + 3 for an integer k.',
  ['So n = 2(2k + 1) + 1.',{e:'2k+1',v:'k'},'n = 2 · (what) + 1? In terms of k.'],
  '2k + 1 is an integer, so n is odd.',
  'Every element of the first set is odd, so the first set is a subset of the odd integers.']},
 'Unpack the congruence, then rewrite in the form of an odd number.'],
['subset proofs,divisibility','Prove that {<i>x</i> ∈ ℤ : 18 | <i>x</i>} ⊆ {<i>x</i> ∈ ℤ : 6 | <i>x</i>}.',{proof:[
  'Let x be in the first set, so x = 18k for an integer k.',
  ['Then x = 6(3k).',{e:'3k',v:'k'},'x = 6 · (what)?'],
  '3k is an integer, so 6 | x, and x is in the second set.',
  'So every element of the first set is in the second: the first is a subset of the second.']},
 'The elements of the left set are multiples of 18, and those are multiples of 6.'],
['subset proofs,subsets','To prove <i>A</i> ⊆ <i>B</i>, you begin with an arbitrary element of which set? Type a or b.',{w:['a']},'A ⊆ B says every element of A is in B, so start with any x ∈ A.']],
g:[
['subset proofs,divisibility','Is one divisibility set inside another',()=>{const a=R(2,30),b=R(2,15),y=a%b===0;
  return{q:`Is {<i>x</i> ∈ ℤ : ${a} | <i>x</i>} a subset of {<i>x</i> ∈ ℤ : ${b} | <i>x</i>}? Answer yes or no.`,a:YN(y),ex:y?`${b} | ${a}, so every multiple of ${a} is a multiple of ${b}.`:`${a} itself is in the first set but ${b} does not divide ${a}.`}}]]},

{id:'8.3',t:'How to prove A = B',
q:[
['set equality,divisibility','Prove that {12<i>a</i> + 25<i>b</i> : <i>a</i>, <i>b</i> ∈ ℤ} = ℤ.',{proof:[
  'The first set is a subset of ℤ, since 12a + 25b is an integer.',
  'For ℤ ⊆ the first set, take any integer n and write it as 12a + 25b.',
  ['12 · (−2) + 25 · b = 1 for one integer b.',{n:1},'What b makes 12 · (−2) + 25b = 1?'],
  'Multiply by n: n = 12(−2n) + 25n, which is in the first set.',
  'Each set is a subset of the other, so they are equal.']},
 'Two inclusions. The hard one rests on writing 1 as a combination of 12 and 25.'],
['set equality,set operations','Prove that <i>A</i> − (<i>B</i> ∪ <i>C</i>) = (<i>A</i> − <i>B</i>) ∩ (<i>A</i> − <i>C</i>) for all sets <i>A</i>, <i>B</i>, <i>C</i>.',{proof:[
  '(⊆) Let x ∈ A − (B ∪ C). Then x ∈ A and x ∉ B ∪ C, so x ∉ B and x ∉ C.',
  'So x ∈ A − B and x ∈ A − C, that is, x ∈ (A − B) ∩ (A − C).',
  '(⊇) Let x ∈ (A − B) ∩ (A − C). Then x ∈ A, x ∉ B and x ∉ C.',
  'So x ∉ B ∪ C and x ∈ A − (B ∪ C).',
  ['A check on small sets: with A = {1, …, 6}, B = {1, 2} and C = {2, 3}, each side has this many elements.',{n:3},'How many elements has A − (B ∪ C) for these sets?']]},
 'Chase an arbitrary element through each side.'],
['set equality,divisibility','{<i>x</i> ∈ ℤ : 6 | <i>x</i>} ∩ {<i>x</i> ∈ ℤ : 4 | <i>x</i>} = {<i>x</i> ∈ ℤ : <i>k</i> | <i>x</i>}. Find the positive integer <i>k</i>.',{n:12},'Common multiples of 6 and 4 are the multiples of lcm(6, 4) = 12.'],
['set equality,subsets','To prove <i>A</i> = <i>B</i>, prove <i>A</i> ⊆ <i>B</i> and what else? Type it like "b subset a".',{w:['b subset a','b subset of a','b a']},'Equality is inclusion both ways.']],
g:[
['set equality,divisibility','Intersection of two divisibility sets',()=>{const a=R(2,12),b=R(2,12),l=a*b/gcd(a,b);return{q:`{<i>x</i> ∈ ℤ : ${a} | <i>x</i>} ∩ {<i>x</i> ∈ ℤ : ${b} | <i>x</i>} = {<i>x</i> ∈ ℤ : <i>k</i> | <i>x</i>}. Find the positive integer <i>k</i>.`,a:l,ex:`The common multiples of ${a} and ${b} are the multiples of lcm(${a}, ${b}) = ${l}.`}}]]},

{id:'9.1',t:'Counterexamples',
q:[
['counterexamples,quantifiers','How many counterexamples do you need to disprove a statement of the form "for all <i>x</i>, <i>P</i>(<i>x</i>)"? Give a number.',{n:1},'The negation is "there exists x with ∼P(x)", so one example is enough. (For instance |x| disproves "every continuous function is differentiable".)','prf-1aigr1l'],
['counterexamples,primes','Disprove "for every <i>n</i> ∈ ℕ, <i>n</i><sup>2</sup> − <i>n</i> + 11 is prime": give the smallest counterexample.',{n:11},'For n = 1 to 10 the values 11, 13, 17, 23, 31, 41, 53, 67, 83, 101 are prime, but 11² − 11 + 11 = 121 = 11².'],
['counterexamples,divisibility','Disprove "if <i>a</i> | <i>bc</i>, then <i>a</i> | <i>b</i> or <i>a</i> | <i>c</i>" using <i>b</i> = 2 and <i>c</i> = 3: give the <i>a</i> > 1 that does it.',{n:6},'6 | 6 but 6 ∤ 2 and 6 ∤ 3. The other divisors of 6 above 1, namely 2 and 3, divide b or c.'],
['counterexamples,intervals','"For every real <i>x</i>, <i>x</i><sup>2</sup> ≥ <i>x</i>" is false. Give the set of all counterexamples as an interval.',{iv:'(0,1)'},'x² < x means x(x − 1) < 0, so 0 < x < 1.']],
g:[
['counterexamples,primes','The smallest counterexample',()=>{const s=pk([1,-1]),c=pk(s>0?[3,5,11,17]:[3,5,17,41]),f=n=>n*n+s*n+c,n=rg(1,200).find(n=>!isP(f(n))),v=f(n),d=rg(2,v).find(d=>v%d===0);
  return{q:`Disprove "for every <i>n</i> ∈ ℕ, <i>n</i><sup>2</sup> ${s>0?'+':'−'} <i>n</i> + ${c} is prime": give the smallest counterexample.`,a:n,ex:`For n = 1 to ${n-1} the values are prime; at n = ${n} it is ${v} = ${d} · ${v/d}.`}}]]},

{id:'9.2',t:'Disproving existence statements',
q:[
['disproving existence,divisibility','Disprove: there exist integers <i>a</i> and <i>b</i> with 6<i>a</i> + 9<i>b</i> = 1.',{proof:[
  'The statement claims existence, so to disprove it show that no integers a, b work.',
  ['For any integers a, b, 6a + 9b = 3(2a + 3b) is a multiple of 3.',{n:3},'Which number greater than 1 divides 6a + 9b for every a and b?'],
  '1 is not a multiple of 3, so 6a + 9b ≠ 1 for all a and b.',
  'So the statement is false.']},
 'Disproving "there exists" means proving "for all, not".'],
['disproving existence,cases','Disprove: there is an integer <i>n</i> with <i>n</i><sup>2</sup> ≡ 2 (mod 4).',{proof:[
  'Show that every square leaves remainder 0 or 1 on division by 4.',
  ['If n = 2k, then n<sup>2</sup> = 4k<sup>2</sup> ≡ 0 (mod 4).',{n:0},'What remainder does (2k)² leave on division by 4?'],
  ['If n = 2k + 1, then n<sup>2</sup> = 4(k<sup>2</sup> + k) + 1 ≡ 1 (mod 4).',{n:1},'What remainder does (2k + 1)² leave on division by 4?'],
  'So no square is ≡ 2 (mod 4), and no such n exists.']},
 'Show that the property fails for every integer, by cases.'],
['disproving existence','Is one example where <i>P</i>(<i>x</i>) fails enough to disprove "∃<i>x</i> ∈ <i>S</i>, <i>P</i>(<i>x</i>)"? Answer yes or no.',YN(0),'You must show P(x) fails for every x in S.'],
['disproving existence,parity','Is there an integer <i>n</i> with <i>n</i><sup>2</sup> + <i>n</i> odd? Answer yes or no.',YN(0),'n² + n = n(n + 1) is a product of consecutive integers, always even.']],
g:[
['disproving existence,divisibility','Can the equation be solved',()=>{const a=pk([4,6,9,10,12,14,15,21]),b=pk([6,8,10,15,18,25,35]),c=R(1,30),g=gcd(a,b),y=c%g===0;
  return{q:`Do there exist integers <i>x</i> and <i>y</i> with ${a}<i>x</i> + ${b}<i>y</i> = ${c}? Answer yes or no.`,a:YN(y),ex:`gcd(${a}, ${b}) = ${g} divides every ${a}x + ${b}y, and ${y?`it divides ${c}, so by Bézout a solution exists`:`it does not divide ${c}, so there is none`}.`}}]]},

{id:'9.3',t:'Disproof by contradiction',
q:[
['disproof by contradiction,inequalities','Disprove: there is a real number <i>x</i> with <i>x</i><sup>4</sup> < <i>x</i> < <i>x</i><sup>2</sup>.',{proof:[
  'Suppose for contradiction that x<sup>4</sup> < x < x<sup>2</sup>.',
  ['x<sup>4</sup> ≥ 0 and x<sup>4</sup> < x, so x is greater than this number.',{n:0},'x > ? from x⁴ < x.'],
  ['Divide x < x<sup>2</sup> by x > 0: 1 < x.',{n:1},'x > ? after dividing x < x² by x.'],
  'But then x<sup>3</sup> > 1, so x<sup>4</sup> = x · x<sup>3</sup> > x, contradicting x<sup>4</sup> < x.',
  'So no such x exists.']},
 'Assume the statement and squeeze x until it contradicts itself.'],
['disproof by contradiction,parity','Disprove: there is a rational number <i>r</i> with <i>r</i><sup>3</sup> + <i>r</i> + 1 = 0.',{proof:[
  'Suppose r = a/b in lowest terms satisfies r<sup>3</sup> + r + 1 = 0.',
  ['Multiply by b<sup>3</sup>: a<sup>3</sup> + ab<sup>2</sup> + b<sup>3</sup> = 0.',{e:'b^3',v:'b'},'After multiplying by b³, the constant term 1 becomes what?'],
  'a and b are not both even. If both are odd, or one is even and the other odd, check each case.',
  ['In every case the left side is odd.',{w:['odd']},'Is a³ + ab² + b³ even or odd in each case?'],
  'An odd number is not 0: a contradiction. So no rational root exists.']},
 'Clear denominators, then a parity argument by cases.'],
['disproof by contradiction','In a disproof by contradiction of a statement <i>P</i>, you assume <i>P</i> and derive what?',{w:['a contradiction','contradiction']},'If P leads to a contradiction, P is false.'],
['disproof by contradiction,inequalities','Is "there is a real <i>x</i> with <i>x</i><sup>2</sup> < <i>x</i> < <i>x</i><sup>3</sup>" true or false?',TF(0),'x² < x forces 0 < x < 1, and then x³ < x.'],
['disproof by contradiction,parity','Is "there are natural numbers <i>m</i>, <i>n</i> with <i>m</i><sup>2</sup> − <i>n</i><sup>2</sup> = 2" true or false?',TF(0),'m² − n² = (m − n)(m + n), and the two factors have the same parity. Their product is odd or a multiple of 4, never 2.']]});
// ---- Chapter 10: Mathematical induction ----
const FIB=n=>{let a=1,b=1;for(let i=2;i<n;i++)[a,b]=[b,a+b];return n<=2?1:b};
const PR=[2,3,5,7,11],fac=E=>E.map((e,i)=>e?PR[i]+(e>1?`<sup>${e}</sup>`:''):'').filter(Boolean).join(' · '),val=E=>E.reduce((s,e,i)=>s*PR[i]**e,1);
SECS.push(
{id:'10.1',t:'Proof by induction',
q:[
['induction','In a proof by induction that <i>P</i>(<i>n</i>) holds for every <i>n</i> ∈ ℕ, the base case proves <i>P</i>(1), and the inductive step proves that <i>P</i>(<i>k</i>) implies which statement? Type it like p(k+1).',{w:['p(k+1)','p(k + 1)']},'The step proves a conditional, P(k) ⇒ P(k + 1). With the base case this reaches every natural number.','prf-1izshoy'],
['induction,sums','Prove that 1 + 3 + 5 + … + (2<i>n</i> − 1) = <i>n</i><sup>2</sup> for every <i>n</i> ∈ ℕ.',{proof:[
  'Base case: for n = 1 the left side is 1 and the right side is 1² = 1.',
  'Inductive step: suppose 1 + 3 + … + (2k − 1) = k² for some k ≥ 1.',
  ['The next term is 2(k + 1) − 1 = 2k + 1, so the sum up to it is k² + (2k + 1).',{e:'2k+1',v:'k'},'Which term is added to go from k to k + 1? In terms of k.'],
  ['And k² + 2k + 1 = (k + 1)², which is the statement for k + 1.',{e:'(k+1)^2',v:'k'},'k² + 2k + 1 equals what?'],
  'By induction the formula holds for every n ∈ ℕ.']},
 'Use the statement for k to rewrite most of the sum for k + 1.'],
['induction,divisibility','Prove that 3 | <i>n</i><sup>3</sup> − <i>n</i> for every <i>n</i> ∈ ℕ.',{proof:[
  'Base case: 1³ − 1 = 0 = 3 · 0.',
  'Inductive step: suppose 3 | k³ − k, so k³ − k = 3a for an integer a.',
  ['(k + 1)³ − (k + 1) = k³ + 3k² + 3k + 1 − k − 1 = (k³ − k) + 3(k² + k).',{e:'k^2+k',v:'k'},'(k + 1)³ − (k + 1) = (k³ − k) + 3 · (what)?'],
  'So (k + 1)³ − (k + 1) = 3(a + k² + k), which is divisible by 3.',
  'By induction, 3 | n³ − n for all n ∈ ℕ.']},
 'Expand the k + 1 case and find the k case inside it.'],
['induction,inequalities','Prove that 2<sup><i>n</i></sup> > <i>n</i><sup>2</sup> for every integer <i>n</i> ≥ 5.',{proof:[
  ['Base case: 2⁵ = 32 > 25 = 5².',{n:5},'At which n does your base case sit?'],
  'Inductive step: suppose 2<sup>k</sup> > k² for some k ≥ 5. Then 2<sup>k+1</sup> = 2 · 2<sup>k</sup> > 2k².',
  ['2k² − (k + 1)² = k² − 2k − 1 = (k − 1)² − 2, which is at least 14 for k ≥ 5.',{e:'k^2-2k-1',v:'k'},'Simplify 2k² − (k + 1)².'],
  'So 2k² > (k + 1)², and 2<sup>k+1</sup> > (k + 1)².',
  'By induction the inequality holds for all n ≥ 5.']},
 'The induction can start at any integer; here it starts at 5 because the claim fails at 2, 3 and 4.']],
g:[
['induction,inequalities','Where an inequality holds for good',()=>{const [b,p]=pk([[2,2],[2,3],[2,4],[3,3],[3,4],[3,5]]);let N=1;for(let n=1;n<=200;n++)if(!(b**n>n**p))N=n+1;
  return{q:`Find the smallest <i>N</i> such that ${b}<sup><i>n</i></sup> > <i>n</i><sup>${p}</sup> for every integer <i>n</i> ≥ <i>N</i>.`,a:N,ex:`${b}<sup>${N-1}</sup> = ${b**(N-1)} ≤ ${(N-1)**p} = ${N-1}<sup>${p}</sup>, but ${b}<sup>${N}</sup> = ${b**N} > ${N**p}, and from there induction keeps it true.`}}],
['sums,induction','A sum by its formula',()=>{const n=R(5,30),t=R(0,1),v=t?(n*(n+1)/2)**2:n*(n+1)*(2*n+1)/6;
  return{q:`Induction proves 1${t?'³':'²'} + 2${t?'³':'²'} + … + <i>n</i>${t?'³':'²'} = ${t?'(<i>n</i>(<i>n</i> + 1)/2)<sup>2</sup>':'<i>n</i>(<i>n</i> + 1)(2<i>n</i> + 1)/6'}. Find 1${t?'³':'²'} + 2${t?'³':'²'} + … + ${n}${t?'³':'²'}.`,a:v,ex:t?`(${n} · ${n+1}/2)² = ${n*(n+1)/2}² = ${v}.`:`${n} · ${n+1} · ${2*n+1}/6 = ${v}.`}}]]},

{id:'10.2',t:'Proof by strong induction',
q:[
['strong induction,postage problems','Prove that every integer <i>n</i> ≥ 12 is a sum of 4s and 5s.',{proof:[
  'Base cases: 12 = 4 + 4 + 4, 13 = 4 + 4 + 5, 14 = 4 + 5 + 5 and 15 = 5 + 5 + 5.',
  ['That is four base cases, n = 12 to 15.',{n:4},'How many base cases did your proof check?'],
  'Inductive step: let n ≥ 16 and suppose every m with 12 ≤ m < n is a sum of 4s and 5s.',
  ['Then n − 4 ≥ 12, so n − 4 is a sum of 4s and 5s, and adding one 4 gives n.',{n:4},'Your proof used the case n minus what?'],
  'By strong induction every n ≥ 12 is a sum of 4s and 5s.']},
 'The step reaches back 4, not 1, so it needs four base cases.'],
['strong induction,recurrences','Let <i>a</i><sub>1</sub> = 1, <i>a</i><sub>2</sub> = 3 and <i>a</i><sub><i>n</i></sub> = <i>a</i><sub><i>n</i>−1</sub> + 2<i>a</i><sub><i>n</i>−2</sub> for <i>n</i> ≥ 3. Prove that <i>a</i><sub><i>n</i></sub> = (2<sup><i>n</i>+1</sup> + (−1)<sup><i>n</i></sup>)/3 for every <i>n</i> ∈ ℕ.',{proof:[
  'Base cases: n = 1 gives (4 − 1)/3 = 1 and n = 2 gives (8 + 1)/3 = 3.',
  'Let n ≥ 3 and suppose the formula holds for every smaller index.',
  'Then a<sub>n</sub> = a<sub>n−1</sub> + 2a<sub>n−2</sub> = (2<sup>n</sup> + (−1)<sup>n−1</sup>)/3 + 2(2<sup>n−1</sup> + (−1)<sup>n−2</sup>)/3.',
  ['The powers of 2 give 2<sup>n</sup> + 2 · 2<sup>n−1</sup> = 2<sup>n+1</sup>, and the signs give (−1)<sup>n−1</sup> + 2(−1)<sup>n−2</sup> = c · (−1)<sup>n</sup>.',{n:1},'What is c in (−1)ⁿ⁻¹ + 2(−1)ⁿ⁻² = c · (−1)ⁿ?'],
  'So a<sub>n</sub> = (2<sup>n+1</sup> + (−1)<sup>n</sup>)/3, and the formula holds for all n.',
  ['As a check, a<sub>4</sub> = 5 + 2 · 3 = 11 = (32 + 1)/3.',{n:11},'What is a₄?']]},
 'The step uses the two previous cases, so there are two base cases.'],
['postage problems,strong induction','Can 11 be written as a sum of 4s and 5s? Answer yes or no.',YN(0),'4, 5, 8, 9 and 10 can be made, but 11 cannot (11 − 4 = 7 and 11 − 5 = 6 cannot either).']],
g:[
['postage problems,strong induction','The largest amount you cannot make',()=>{let a,b;do{a=R(3,8);b=R(a+1,11)}while(gcd(a,b)!==1);
  return{q:`Stamps come in values ${a} and ${b}. Every large enough amount can be made from them. What is the largest amount that cannot be made?`,a:a*b-a-b,ex:`For coprime a and b the answer is ab − a − b = ${a*b} − ${a} − ${b} = ${a*b-a-b}. Every larger amount can be made, which strong induction proves once ${a} consecutive amounts are made.`}}],
['recurrences,strong induction','A term of a recurrence',()=>{const a1=R(1,4),a2=R(1,5),p=R(1,3),q=R(1,3),k=R(5,8),A=[0,a1,a2];for(let i=3;i<=k;i++)A[i]=p*A[i-1]+q*A[i-2];
  return{q:`<i>a</i><sub>1</sub> = ${a1}, <i>a</i><sub>2</sub> = ${a2} and <i>a</i><sub><i>n</i></sub> = ${p===1?'':p}<i>a</i><sub><i>n</i>−1</sub> + ${q===1?'':q}<i>a</i><sub><i>n</i>−2</sub> for <i>n</i> ≥ 3. Find <i>a</i><sub>${k}</sub>.`,a:A[k],ex:`The terms are ${A.slice(1).join(', ')}.`}}]]},

{id:'10.3',t:'Proof by smallest counterexample',
q:[
['smallest counterexample,divisibility','Prove by smallest counterexample that 4 | 5<sup><i>n</i></sup> − 1 for every <i>n</i> ∈ ℕ.',{proof:[
  'Suppose not, and let k be the smallest n ∈ ℕ with 4 ∤ 5<sup>n</sup> − 1.',
  ['k ≠ 1, since 5¹ − 1 = 4 is divisible by 4.',{n:4},'What is 5¹ − 1?'],
  'So k ≥ 2, and k − 1 is not a counterexample: 5<sup>k−1</sup> − 1 = 4a for an integer a.',
  ['Then 5<sup>k</sup> − 1 = 5(4a + 1) − 1 = 4(5a + 1).',{e:'5a+1',v:'a'},'5ᵏ − 1 = 4 · (what)? In terms of a.'],
  'So 4 | 5<sup>k</sup> − 1, contradicting the choice of k. There is no counterexample.']},
 'The smallest counterexample has a non-counterexample just below it, and that is enough to rule it out.'],
['smallest counterexample,sums','Prove by smallest counterexample that 1 · 2 + 2 · 3 + … + <i>n</i>(<i>n</i> + 1) = <i>n</i>(<i>n</i> + 1)(<i>n</i> + 2)/3 for every <i>n</i> ∈ ℕ.',{proof:[
  'Suppose not, and let k be the smallest n for which the formula fails.',
  'k ≠ 1, because 1 · 2 = 2 = 1 · 2 · 3/3.',
  'So the formula holds at k − 1: 1 · 2 + … + (k − 1)k = (k − 1)k(k + 1)/3.',
  ['Add the last term: the sum up to k is (k − 1)k(k + 1)/3 + k(k + 1).',{e:'k*(k+1)',v:'k'},'Which term is added to go from k − 1 to k?'],
  ['That is k(k + 1)(k − 1 + 3)/3 = k(k + 1)(k + 2)/3, so the formula holds at k: a contradiction.',{e:'k*(k+1)*(k+2)/3',v:'k'},'Simplify (k − 1)k(k + 1)/3 + k(k + 1).']]},
 'Same algebra as induction, framed as a contradiction.'],
['smallest counterexample','In a proof by smallest counterexample, the smallest counterexample <i>k</i> is not 1. For which number just below <i>k</i> does the statement then hold? Give an expression in <i>k</i>.',{e:'k-1',v:'k'},'k − 1 is in ℕ and smaller than the smallest counterexample, so it is not a counterexample.'],
['well-ordering','Does every nonempty set of positive rational numbers have a smallest element? Answer yes or no.',YN(0),'{1/n : n ∈ ℕ} has none. The method depends on ℕ being well ordered.'],
['well-ordering','Does every nonempty set of integers have a smallest element? Answer yes or no.',YN(0),'ℤ itself, or the negative integers, have none.']]},

{id:'10.4',t:'The fundamental theorem of arithmetic',
q:[
['prime factorization,strong induction','Prove that every integer <i>n</i> ≥ 2 is a product of primes.',{proof:[
  'Use strong induction. Base case: 2 is prime, a product of one prime.',
  'Let n > 2 and suppose every m with 2 ≤ m < n is a product of primes.',
  'If n is prime, it is a product of one prime.',
  'Otherwise n = ab with 1 < a < n and 1 < b < n. By hypothesis a and b are products of primes, so n = ab is too.',
  ['For example 360 = 2³ · 3² · 5. How many primes is that, counted with repetition?',{n:6},'How many primes, with repetition, multiply to 360?']]},
 'This is the existence half of the fundamental theorem. Uniqueness needs Euclid\'s lemma: if p | ab then p | a or p | b.'],
['prime factorization','Is 1 a prime? Answer yes or no.',YN(0),'Primes are integers greater than 1. If 1 were prime, factorizations could not be unique: 6 = 2 · 3 = 1 · 2 · 3.']],
g:[
['prime factorization,divisibility','Number of divisors',()=>{let E;do{E=[R(0,4),R(0,3),R(0,2),R(0,1),0]}while(val(E)<12||val(E)>5000);const n=val(E),d=E.reduce((s,e)=>s*(e+1),1);
  return{q:`How many positive divisors has ${n}?`,a:d,ex:`${n} = ${fac(E)}. A divisor picks each exponent from 0 up to its value: ${E.filter(e=>e).map(e=>e+1).join(' · ')} = ${d}.`}}],
['prime factorization,divisibility','gcd from factorizations',()=>{let A,B;do{A=[R(0,4),R(0,3),R(0,2),R(0,1),R(0,1)];B=[R(0,4),R(0,3),R(0,2),R(0,1),R(0,1)]}while(val(A)<10||val(B)<10||val(A)>3000||val(B)>3000||val(A)===val(B));const g=val(A.map((e,i)=>Math.min(e,B[i])));
  return{q:`Find gcd(${val(A)}, ${val(B)}). (${val(A)} = ${fac(A)} and ${val(B)} = ${fac(B)}.)`,a:g,ex:`Take each prime to the smaller of its two exponents: gcd = ${g}.`}}],
['prime factorization,divisibility','lcm from factorizations',()=>{let A,B;do{A=[R(0,3),R(0,2),R(0,1),R(0,1),0];B=[R(0,3),R(0,2),R(0,1),R(0,1),0]}while(val(A)<4||val(B)<4||val(A)===val(B));const l=val(A.map((e,i)=>Math.max(e,B[i])));
  return{q:`Find lcm(${val(A)}, ${val(B)}). (${val(A)} = ${fac(A)} and ${val(B)} = ${fac(B)}.)`,a:l,ex:`Take each prime to the larger of its two exponents: lcm = ${l}.`}}]]},

{id:'10.5',t:'Fibonacci numbers',
q:[
['fibonacci numbers,induction','The Fibonacci numbers are <i>F</i><sub>1</sub> = <i>F</i><sub>2</sub> = 1 and <i>F</i><sub><i>n</i></sub> = <i>F</i><sub><i>n</i>−1</sub> + <i>F</i><sub><i>n</i>−2</sub>. Prove that <i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> + … + <i>F</i><sub><i>n</i></sub> = <i>F</i><sub><i>n</i>+2</sub> − 1 for every <i>n</i> ∈ ℕ.',{proof:[
  ['Base case n = 1: F<sub>1</sub> = 1 and F<sub>3</sub> − 1 = 2 − 1 = 1.',{n:2},'What is F₃?'],
  'Suppose F<sub>1</sub> + … + F<sub>k</sub> = F<sub>k+2</sub> − 1 for some k ≥ 1.',
  'Then F<sub>1</sub> + … + F<sub>k+1</sub> = F<sub>k+2</sub> − 1 + F<sub>k+1</sub>.',
  ['F<sub>k+1</sub> + F<sub>k+2</sub> = F<sub>k+3</sub>, so the sum is F<sub>k+3</sub> − 1, the formula for k + 1.',{e:'k+3',v:'k'},'F_(k+1) + F_(k+2) is the Fibonacci number with which index? In terms of k.'],
  'By induction the formula holds for all n.']},
 'The recurrence is what turns F_{k+2} + F_{k+1} into a single Fibonacci number.'],
['fibonacci numbers,induction','Prove that <i>F</i><sub>1</sub><sup>2</sup> + <i>F</i><sub>2</sub><sup>2</sup> + … + <i>F</i><sub><i>n</i></sub><sup>2</sup> = <i>F</i><sub><i>n</i></sub><i>F</i><sub><i>n</i>+1</sub> for every <i>n</i> ∈ ℕ.',{proof:[
  'Base case n = 1: F<sub>1</sub>² = 1 = F<sub>1</sub>F<sub>2</sub>.',
  'Suppose F<sub>1</sub>² + … + F<sub>k</sub>² = F<sub>k</sub>F<sub>k+1</sub>.',
  'Adding F<sub>k+1</sub>²: the sum up to k + 1 is F<sub>k</sub>F<sub>k+1</sub> + F<sub>k+1</sub>² = F<sub>k+1</sub>(F<sub>k</sub> + F<sub>k+1</sub>).',
  ['F<sub>k</sub> + F<sub>k+1</sub> = F<sub>k+2</sub>, so the sum is F<sub>k+1</sub>F<sub>k+2</sub>.',{e:'k+2',v:'k'},'F_k + F_(k+1) is the Fibonacci number with which index?'],
  'That is the formula for k + 1, so it holds for all n.']},
 'Factor out F_{k+1} and apply the recurrence.'],
['fibonacci numbers,divisibility','Find gcd(<i>F</i><sub>20</sub>, <i>F</i><sub>21</sub>).',{n:1},'Consecutive Fibonacci numbers share no factor: a common divisor of F_{n+1} and F_n divides F_{n−1} = F_{n+1} − F_n, and so on down to F_1 = 1.'],
['fibonacci numbers,parity','<i>F</i><sub><i>n</i></sub> is even exactly when 3 | <i>n</i>. Is <i>F</i><sub>30</sub> even or odd?',{w:['even']},'The parities run odd, odd, even, odd, odd, even, …, and 3 | 30.']],
g:[
['fibonacci numbers','A Fibonacci number',()=>{const n=R(8,25);return{q:`With <i>F</i><sub>1</sub> = <i>F</i><sub>2</sub> = 1 and <i>F</i><sub><i>n</i></sub> = <i>F</i><sub><i>n</i>−1</sub> + <i>F</i><sub><i>n</i>−2</sub>, find <i>F</i><sub>${n}</sub>.`,a:FIB(n),ex:`… F<sub>${n-2}</sub> = ${FIB(n-2)}, F<sub>${n-1}</sub> = ${FIB(n-1)}, so F<sub>${n}</sub> = ${FIB(n)}.`}}]]});

// ---- Chapters 12 and 14: Functions and cardinality (as far as the module goes) ----
SECS.push(
{id:'12.1',t:'Functions',
q:[
['functions','Is {(1, 2), (2, 2), (3, 1)} a function from {1, 2, 3} to {1, 2}? Answer yes or no.',YN(1),'Each element of the domain appears exactly once as a first coordinate. Two inputs may share an output.'],
['functions','Is {(1, 2), (1, 3), (2, 1), (3, 1)} a function from {1, 2, 3} to {1, 2, 3}? Answer yes or no.',YN(0),'1 has two outputs.'],
['functions','<i>f</i> = {(1, 3), (2, 3), (3, 5)} is a function from {1, 2, 3} to {3, 4, 5}. List its range, separated by commas.',{l:[3,5],set:1},'The range is the set of outputs actually reached. 4 is in the codomain but not the range.'],
['functions,counting subsets','How many functions from {1, 2, 3} to {0, 1} take the value 1 exactly twice?',{n:3},'Choose which 2 inputs go to 1: C(3, 2) = 3.']],
g:[
['counting functions,functions','Number of functions',()=>{const m=R(2,5),n=R(2,5);return{q:`How many functions are there from a set with ${m} elements to a set with ${n} elements?`,a:n**m,ex:`Each of the ${m} inputs has ${n} possible outputs: ${n}<sup>${m}</sup> = ${n**m}.`}}]]},

{id:'12.2',t:'Injective and surjective functions',
q:[
['injective and surjective,functions','<i>f</i> : ℝ → ℝ, <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup>. Is it injective, surjective, both or neither? Type one word.',{w:['neither']},'f(2) = f(−2), so it is not injective, and nothing maps to −1, so it is not surjective.','prf-10zjd3j'],
['injective and surjective,bijections','Prove that <i>f</i> : ℝ → ℝ, <i>f</i>(<i>x</i>) = 5<i>x</i> − 3, is bijective.',{proof:[
  'Injective: suppose f(a) = f(b). Then 5a − 3 = 5b − 3, so 5a = 5b and a = b.',
  ['Surjective: given y ∈ ℝ, let x = (y + 3)/5.',{e:'(y+3)/5',v:'y'},'Which x did your proof give for y? In terms of y.'],
  'Then f(x) = 5 · (y + 3)/5 − 3 = y.',
  'f is injective and surjective, so it is bijective.']},
 'Injective: equal outputs force equal inputs. Surjective: solve f(x) = y for x.'],
['injective and surjective','Prove that <i>f</i> : ℤ → ℤ, <i>f</i>(<i>n</i>) = 2<i>n</i> + 1, is injective but not surjective.',{proof:[
  'Injective: if 2a + 1 = 2b + 1, then 2a = 2b and a = b.',
  ['Not surjective: 0 has no preimage, because 2n + 1 = 0 gives n = −1/2, not an integer.',{n:-0.5,show:'−1/2'},'Solving 2n + 1 = 0 gives which n?'],
  'In fact every value 2n + 1 is odd, so no even integer is in the range.',
  'So f is injective but not surjective.']},
 'One element of the codomain that is missed is enough to show a function is not surjective.'],
['injective and surjective,inclusion-exclusion','How many functions from {1, 2, 3} onto {<i>a</i>, <i>b</i>} are surjective?',{n:6},'2³ = 8 functions, minus the 2 constant ones.'],
['injective and surjective','<i>f</i> : ℕ → ℕ, <i>f</i>(<i>n</i>) = <i>n</i> + 1. Which element of ℕ is not in its range?',{n:1},'n + 1 ≥ 2 for every n ∈ ℕ, so 1 is missed. f is injective but not surjective.']],
g:[
['injective and surjective,counting functions','Count injective functions',()=>{const m=R(2,4),n=R(m,7);return{q:`How many injective functions are there from a set with ${m} elements to a set with ${n} elements?`,a:P(n,m),ex:`The inputs must get different outputs: ${rg(0,m-1).map(i=>n-i).join(' · ')} = ${P(n,m)}.`}}]]},

{id:'14.1',t:'Sets with equal cardinalities',
q:[
['bijections,cardinality of infinite sets','Prove that |ℕ| = |{2, 4, 6, 8, …}|.',{proof:[
  'Define f : ℕ → {2, 4, 6, …} by f(n) = 2n.',
  'Injective: 2a = 2b gives a = b.',
  ['Surjective: an even m ≥ 2 is f(m/2), and m/2 ∈ ℕ.',{e:'m/2',v:'m'},'Which n has f(n) = m? In terms of m.'],
  'f is a bijection, so the two sets have the same cardinality.']},
 'Two sets have equal cardinality when there is a bijection between them, even if one is a proper subset of the other.'],
['bijections,cardinality of infinite sets','Prove that |(0, 1)| = |(2, 5)|.',{proof:[
  ['Define f(x) = 3x + 2. For 0 < x < 1 it gives 2 < f(x) < 5.',{e:'3x+2'},'Which linear map did your proof use from (0, 1) to (2, 5)?'],
  'Injective: 3a + 2 = 3b + 2 gives a = b.',
  ['Surjective: for y in (2, 5), x = (y − 2)/3 is in (0, 1) and f(x) = y.',{e:'(y-2)/3',v:'y'},'Which x maps to y?'],
  'f is a bijection, so the intervals have the same cardinality.']},
 'Any two open intervals are matched by a linear map.'],
['cardinality of infinite sets','Is |ℤ| = |ℕ|? Answer yes or no.',YN(1),'List ℤ as 0, 1, −1, 2, −2, …: that is a bijection from ℕ.'],
['bijections','<i>f</i>(<i>x</i>) = <i>x</i>/(1 − <i>x</i>) is a bijection from [0, 1) to [0, ∞). Find <i>f</i><sup>−1</sup>(3).',{n:0.75,show:'3/4'},'x/(1 − x) = 3 gives x = 3 − 3x, so x = 3/4.']],
g:[
['bijections,cardinality of infinite sets','A bijection from ℕ to ℤ',()=>{const f=n=>n%2===0?n/2:-(n-1)/2,t=R(0,1);
  if(t){const n=R(1,60);return{q:`<i>f</i> : ℕ → ℤ is <i>f</i>(<i>n</i>) = <i>n</i>/2 for even <i>n</i> and <i>f</i>(<i>n</i>) = −(<i>n</i> − 1)/2 for odd <i>n</i>, a bijection. Find <i>f</i>(${n}).`,a:f(n),ex:`${n} is ${n%2?'odd':'even'}, so f(${n}) = ${S(f(n))}.`}}
  const m=R(-30,30),n=m>0?2*m:1-2*m;return{q:`<i>f</i> : ℕ → ℤ is <i>f</i>(<i>n</i>) = <i>n</i>/2 for even <i>n</i> and <i>f</i>(<i>n</i>) = −(<i>n</i> − 1)/2 for odd <i>n</i>, a bijection. Find the <i>n</i> with <i>f</i>(<i>n</i>) = ${S(m)}.`,a:n,ex:m>0?`Positive values come from even n: n = 2 · ${m} = ${n}.`:`Values ≤ 0 come from odd n: −(n − 1)/2 = ${S(m)} gives n = ${n}.`}}]]},

{id:'14.2',t:'Countable and uncountable sets',
q:[
['diagonal argument,cardinality of infinite sets','Cantor\'s diagonal argument builds, from any list of real numbers in (0, 1), a number that is not on the list. So is the set of real numbers countable or uncountable?',{w:['uncountable']},'No list can contain every real number, so no bijection from ℕ exists.','prf-1lzfg3h'],
['countable sets','Is ℚ countable? Answer yes or no.',YN(1),'Arrange the fractions a/b in a grid and list them along diagonals, skipping repeats.'],
['countable sets,bijections','<i>f</i>(<i>m</i>, <i>n</i>) = 2<sup><i>m</i>−1</sup>(2<i>n</i> − 1) is a bijection from ℕ × ℕ to ℕ. Find <i>f</i>(3, 2).',{n:12},'2² · 3 = 12.'],
['countable sets,bijections','With the same bijection <i>f</i>(<i>m</i>, <i>n</i>) = 2<sup><i>m</i>−1</sup>(2<i>n</i> − 1), which pair maps to 40? Give <i>m</i>, <i>n</i>.',{l:[4,3]},'40 = 2³ · 5, so m − 1 = 3 and 2n − 1 = 5.'],
['diagonal argument,cardinality of infinite sets','Prove that the set of infinite sequences of 0s and 1s is uncountable.',{proof:[
  'Suppose for contradiction that the sequences can be listed as s<sub>1</sub>, s<sub>2</sub>, s<sub>3</sub>, ….',
  'Build a new sequence t whose nth entry is 1 − (the nth entry of s<sub>n</sub>): flip the diagonal.',
  ['For a list beginning s<sub>1</sub> = (0, 1, 1, …), s<sub>2</sub> = (1, 1, 0, …), s<sub>3</sub> = (0, 0, 0, …), the first three entries of t are 1, 0, 1.',{l:[1,0,1]},'For that list, give the first three entries of t, separated by commas.'],
  'For every n, t differs from s<sub>n</sub> in the nth entry, so t is not on the list.',
  'That contradicts the list containing every sequence, so the set is uncountable.']},
 'Cantor\'s diagonal argument, with the digits 0 and 1 and no worry about two expansions.'],
['countable sets,power sets','Is 𝒫(ℕ) countable? Answer yes or no.',YN(0),'Cantor\'s theorem: no function from ℕ onto 𝒫(ℕ) exists, since {n : n ∉ f(n)} is never a value of f.']],
g:[
['diagonal argument','Build the diagonal number',()=>{const L=Array.from({length:5},()=>Array.from({length:6},()=>R(0,9)));L.forEach((r,i)=>{if(R(0,2)===0)r[i]=5});
  const d=L.map((r,i)=>r[i]===5?6:5).join('');
  return{q:`The first five numbers on a list are ${L.map(r=>'0.'+r.join('')+'…').join(', ')}. Build x = 0.<i>d</i><sub>1</sub><i>d</i><sub>2</sub><i>d</i><sub>3</sub><i>d</i><sub>4</sub><i>d</i><sub>5</sub>… by taking <i>d</i><sub><i>n</i></sub> = 6 if the <i>n</i>th digit of the <i>n</i>th number is 5, and 5 otherwise. Give 0.<i>d</i><sub>1</sub><i>d</i><sub>2</sub><i>d</i><sub>3</sub><i>d</i><sub>4</sub><i>d</i><sub>5</sub>.`,a:{n:+('0.'+d),tol:1e-7,show:'0.'+d},
  ex:`The diagonal digits are ${L.map((r,i)=>r[i]).join(', ')}, so x begins 0.${d}. It differs from the nth number in the nth digit, so it is not on the list.`}}]]});
// The final exam. None of these are in the section quizzes: the same ideas, in other statements and shapes.
const FIN={q:[
['power sets,set operations','Find |𝒫({1, 2, 3}) − 𝒫({1, 2})|.',{n:4},'𝒫({1, 2, 3}) has 8 subsets, and the 4 subsets of {1, 2} are among them. The other 4 are the subsets containing 3.'],
['indexed sets,intervals','Write ⋃<sub><i>n</i>∈ℕ</sub> (−<i>n</i>, 1/<i>n</i>) as an interval.',{iv:'(-inf,1)'},'The left ends run off to −∞, and the largest right end is 1 (at n = 1), which is not included.'],
['subsets,cartesian product','How many subsets of {1, 2} × {1, 2, 3} contain the pair (1, 1)?',{n:32},'The product has 6 pairs. (1, 1) is in, and each of the other 5 is free: 2⁵ = 32.'],
['truth tables,tautologies','Is (<i>P</i> ⇒ <i>Q</i>) ∨ (<i>Q</i> ⇒ <i>P</i>) a tautology? Answer yes or no.',YN(1),'If Q is true the first part is true; if Q is false the second part is true.'],
['truth tables,conditionals','In how many of the 8 rows of its truth table is (<i>P</i> ⇒ <i>Q</i>) ⇒ <i>R</i> true, where the rows run over all values of <i>P</i>, <i>Q</i>, <i>R</i>?',{n:5},'P ⇒ Q is false in 2 rows, which make the whole true. In the other 6 rows it needs R true: 3 of them.'],
['logical equivalence,biconditionals','Is ∼(<i>P</i> ⇔ <i>Q</i>) logically equivalent to <i>P</i> ⇔ ∼<i>Q</i>? Answer yes or no.',YN(1),'Both say that P and Q have different truth values.'],
['quantifiers,quantifier order','Is ∀<i>x</i> ∈ ℝ, ∃<i>y</i> ∈ ℝ, <i>y</i><sup>2</sup> = <i>x</i> true or false?',TF(0),'x = −1 has no real square root.'],
['negation,counterexamples','"For every <i>n</i> ∈ ℕ, 2<sup><i>n</i></sup> + 1 is prime" is false. Give the smallest <i>n</i> ∈ ℕ that makes its negation true.',{n:3},'3 and 5 are prime, but 2³ + 1 = 9 = 3².'],
['counting subsets,lists','How many 6-digit strings of digits 0–9 have their digits in strictly increasing order?',{n:210},'Such a string is fixed by which 6 of the 10 digits it uses: C(10, 6) = 210.'],
['multisets','In how many ways can 10 identical sweets be shared among 4 children so that each child gets at least 2?',{n:10},'Give each child 2 first; the other 2 sweets are shared freely: C(2 + 3, 3) = 10.'],
['inclusion-exclusion,divisibility','How many of the integers 1, 2, …, 600 share no common factor with 30 (other than 1)?',{n:160},'Coprime to 30 means divisible by none of 2, 3, 5: 600 − (300 + 200 + 120 − 100 − 60 − 40 + 20) = 600 − 440 = 160.'],
['binomial theorem','Find the coefficient of <i>x</i><sup>4</sup> in (1 − 2<i>x</i>)<sup>7</sup>.',{n:560},'C(7, 4)(−2)⁴ = 35 · 16 = 560.'],
['division principle','How many different arrangements of the letters of ARRANGEMENT are there?',{n:2494800},'11 letters with A, R, N and E each twice: 11!/(2!)⁴ = 2,494,800.'],
['pigeonhole principle','How many integers must you choose from {1, 2, …, 20} to be sure that two of them add up to 21?',{n:11},'The pairs {1, 20}, {2, 19}, …, {10, 11} are 10 boxes. Ten numbers can take one from each box; eleven force a whole pair.'],
['combinatorial proof,binomial theorem','Give a combinatorial proof that 1 · C(<i>n</i>, 1) + 2 · C(<i>n</i>, 2) + … + <i>n</i> · C(<i>n</i>, <i>n</i>) = <i>n</i> · 2<sup><i>n</i>−1</sup>.',{proof:[
  'Count the ways to choose, from n people, a committee of any size together with a chair who is on it.',
  ['By size: a committee of k people can be chosen in C(n, k) ways and its chair in k ways, giving k · C(n, k); add over k.',{e:'k',v:'k'},'For a committee of size k, how many ways to choose its chair?'],
  ['By chair: choose the chair in n ways, then any subset of the other n − 1 people: 2<sup>n−1</sup> ways.',{e:'n-1',v:'n'},'After the chair is chosen, how many other people are free to join or not?'],
  'Both count the same committees with chairs, so the sum equals n · 2<sup>n−1</sup>.']},
 'Chair first or committee first: the sum appears one way, the product the other.'],
['direct proof,irrationality','Prove: if <i>x</i> and <i>y</i> are rational, then <i>x</i> + <i>y</i> is rational.',{proof:[
  'Suppose x = a/b and y = c/d with integers a, b, c, d and b, d ≠ 0.',
  ['Then x + y = (ad + bc)/(bd).',{e:'(a*d+b*c)/(b*d)',v:'a,b,c,d',d:[1,3]},'Write x + y as a single fraction in a, b, c, d.'],
  'ad + bc and bd are integers, and bd ≠ 0.',
  'So x + y is rational.']},
 'Unpack "rational" as a quotient of integers and put the result back in that form.'],
['contrapositive,divisibility','Prove: for an integer <i>n</i>, if 3 ∤ <i>n</i><sup>2</sup>, then 3 ∤ <i>n</i>.',{proof:[
  'Prove the contrapositive: if 3 | n, then 3 | n<sup>2</sup>.',
  'Suppose 3 | n, so n = 3k for an integer k.',
  ['Then n<sup>2</sup> = 9k<sup>2</sup> = 3(3k<sup>2</sup>).',{e:'3k^2',v:'k'},'n² = 3 · (what)? In terms of k.'],
  'So 3 | n<sup>2</sup>, which proves the contrapositive.']},
 'Negations of divisibility are hard to use directly, so flip to the contrapositive.'],
['proof by contradiction,irrationality','Prove that √3 is irrational. You may use that if 3 | <i>m</i><sup>2</sup>, then 3 | <i>m</i>.',{proof:[
  'Suppose √3 = a/b in lowest terms, with integers a, b and b ≠ 0.',
  ['Then a<sup>2</sup> = 3b<sup>2</sup>, so 3 | a<sup>2</sup> and hence 3 | a.',{e:'3b^2',v:'b'},'Squaring √3 = a/b gives a² = ? In terms of b.'],
  ['Write a = 3c. Then 9c<sup>2</sup> = 3b<sup>2</sup>, so b<sup>2</sup> = 3c<sup>2</sup> and 3 | b.',{e:'3c^2',v:'c'},'After a = 3c, what is b²?'],
  'So 3 divides both a and b, against lowest terms: a contradiction.']},
 'The √2 argument with 3 in place of 2, using divisibility by 3 instead of parity.'],
['congruence,modular arithmetic','3<sup>50</sup> ≡ <i>r</i> (mod 8) for exactly one <i>r</i> with 0 ≤ <i>r</i> ≤ 7. Find <i>r</i>.',{n:1},'3² = 9 ≡ 1 (mod 8), so 3⁵⁰ = (3²)²⁵ ≡ 1.'],
['iff proof,congruence','Prove: for integers <i>a</i> and <i>b</i>, <i>a</i> ≡ <i>b</i> (mod 5) if and only if <i>a</i> and <i>b</i> leave the same remainder on division by 5.',{proof:[
  'Write b = 5s + r with 0 ≤ r < 5.',
  ['(⇐) If also a = 5q + r, then a − b = 5(q − s), so a ≡ b (mod 5).',{e:'q-s',v:'q,s'},'a − b = 5 · (what)? In terms of q and s.'],
  ['(⇒) If a − b = 5k, then a = b + 5k = 5(s + k) + r.',{e:'s+k',v:'s,k'},'a = 5 · (what) + r?'],
  'Since 0 ≤ r < 5, r is the remainder of a too, so a and b leave the same remainder.']},
 'One direction subtracts the two division equations, the other adds a multiple of 5 to one of them.'],
['set equality,cartesian product','Prove that <i>A</i> × (<i>B</i> ∩ <i>C</i>) = (<i>A</i> × <i>B</i>) ∩ (<i>A</i> × <i>C</i>) for all sets <i>A</i>, <i>B</i>, <i>C</i>.',{proof:[
  '(⊆) Let (x, y) ∈ A × (B ∩ C). Then x ∈ A, y ∈ B and y ∈ C.',
  'So (x, y) ∈ A × B and (x, y) ∈ A × C, that is, (x, y) is in the intersection.',
  '(⊇) Let (x, y) ∈ (A × B) ∩ (A × C). Then x ∈ A, y ∈ B and y ∈ C, so y ∈ B ∩ C and (x, y) ∈ A × (B ∩ C).',
  ['A check: with |A| = 2, |B| = 4, |C| = 3 and |B ∩ C| = 2, each side has this many elements.',{n:4},'How many elements has A × (B ∩ C) for these sizes?']]},
 'Elements of a Cartesian product are pairs, so chase an arbitrary pair.'],
['counterexamples,set operations','The claim "<i>A</i> − (<i>B</i> − <i>C</i>) = (<i>A</i> − <i>B</i>) − <i>C</i> for all sets" is false. Take <i>A</i> = <i>B</i> = <i>C</i> = {1}. How many elements has the left side?',{n:1},'B − C = ∅, so the left side is A = {1}. The right side is ∅ − {1} = ∅, so the two differ.'],
['induction,factorials','Prove that 1 · 1! + 2 · 2! + … + <i>n</i> · <i>n</i>! = (<i>n</i> + 1)! − 1 for every <i>n</i> ∈ ℕ.',{proof:[
  'Base case n = 1: 1 · 1! = 1 = 2! − 1.',
  'Suppose 1 · 1! + … + k · k! = (k + 1)! − 1.',
  ['Add the next term: the sum up to k + 1 is (k + 1)! − 1 + (k + 1) · (k + 1)!.',{e:'k+1',v:'k'},'The next term is (what) · (what)!? Give the number it starts with, in terms of k.'],
  ['(k + 1)! + (k + 1)(k + 1)! = (k + 1)!(k + 2) = (k + 2)!, so the sum is (k + 2)! − 1.',{e:'k+2',v:'k'},'(k + 1)! times which factor gives (k + 2)!?'],
  'That is the formula for k + 1, so by induction it holds for all n.']},
 'Factor out (k + 1)! to see the next factorial.'],
['strong induction,prime factorization','Prove that every <i>n</i> ∈ ℕ is a sum of distinct powers of 2 (such as 13 = 8 + 4 + 1).',{proof:[
  'Base case: 1 = 2⁰.',
  'Let n ≥ 2 and suppose every m with 1 ≤ m < n is a sum of distinct powers of 2.',
  ['If n is even, n/2 < n is such a sum. Doubling each power gives n as a sum of distinct powers of 2.',{e:'n/2',v:'n'},'Which smaller number does the even case use? In terms of n.'],
  ['If n is odd, (n − 1)/2 < n is such a sum (n ≥ 3 here, so (n − 1)/2 ≥ 1). Doubling gives n − 1 as a sum of distinct powers 2¹ or higher, and adding 2⁰ gives n.',{n:1},'Which power of 2, as a number, is added in the odd case?'],
  'By strong induction every n ∈ ℕ is a sum of distinct powers of 2.']},
 'The step reaches back to n/2, far below n − 1, which is why strong induction is needed.'],
['smallest counterexample,factorials','Prove by smallest counterexample that <i>n</i>! ≥ 2<sup><i>n</i>−1</sup> for every <i>n</i> ∈ ℕ.',{proof:[
  'Suppose not, and let k be the smallest n ∈ ℕ with n! < 2<sup>n−1</sup>.',
  ['k ≠ 1, because 1! = 1 = 2⁰.',{n:1},'What is 2⁰?'],
  'So k ≥ 2, and k − 1 is not a counterexample: (k − 1)! ≥ 2<sup>k−2</sup>.',
  ['Then k! = k · (k − 1)! ≥ k · 2<sup>k−2</sup> ≥ 2 · 2<sup>k−2</sup> = 2<sup>k−1</sup>, using k ≥ 2.',{n:2},'k is at least which number here?'],
  'So k! ≥ 2<sup>k−1</sup>, contradicting the choice of k.']},
 'The smallest counterexample is at least 2, so multiplying by k at least doubles.'],
['fibonacci numbers','For Fibonacci numbers, <i>F</i><sub><i>n</i>+1</sub><sup>2</sup> − <i>F</i><sub><i>n</i></sub><i>F</i><sub><i>n</i>+2</sub> = ±1. Compute <i>F</i><sub>11</sub><sup>2</sup> − <i>F</i><sub>10</sub><i>F</i><sub>12</sub>.',{n:1},'89² − 55 · 144 = 7921 − 7920 = 1.'],
['prime factorization,divisibility','Counting 1 and the number itself, how many positive divisors has 2<sup>4</sup> · 3<sup>3</sup> · 7?',{n:40},'(4 + 1)(3 + 1)(1 + 1) = 40.'],
['injective and surjective,inclusion-exclusion','How many functions from {1, 2, 3, 4} to {<i>a</i>, <i>b</i>, <i>c</i>} are surjective?',{n:36},'3⁴ − 3 · 2⁴ + 3 · 1⁴ = 81 − 48 + 3 = 36.'],
['injective and surjective,bijections','Prove that <i>f</i>(<i>x</i>) = (<i>x</i> + 1)/(<i>x</i> − 1) is a bijection from ℝ − {1} to ℝ − {1}.',{proof:[
  'f(x) ≠ 1, since (x + 1)/(x − 1) = 1 would give x + 1 = x − 1. So f maps into ℝ − {1}.',
  'Injective: (a + 1)/(a − 1) = (b + 1)/(b − 1) gives ab − a + b − 1 = ab + a − b − 1, so 2b = 2a and a = b.',
  ['Surjective: for y ≠ 1, solve y(x − 1) = x + 1: x = (y + 1)/(y − 1), which is not 1.',{e:'(y+1)/(y-1)',v:'y',d:[2,5]},'Which x maps to y? In terms of y.'],
  'So f is a bijection (in fact it is its own inverse).']},
 'Check that f lands in the codomain, then injective and surjective as usual.'],
['bijections,cardinality of infinite sets','Prove that |ℤ| = |{…, −6, −3, 0, 3, 6, …}|, the set of multiples of 3.',{proof:[
  ['Define f : ℤ → 3ℤ by f(n) = 3n.',{e:'3n',v:'n'},'Which map did your proof use?'],
  'Injective: 3a = 3b gives a = b.',
  'Surjective: a multiple of 3 is m = 3k for some integer k, and f(k) = m.',
  'f is a bijection, so the sets have the same cardinality.']},
 'A subset of ℤ can be as large as ℤ.'],
['countable sets,diagonal argument','Is the set of irrational numbers countable or uncountable?',{w:['uncountable']},'ℝ is the union of ℚ and the irrationals. If both were countable, ℝ would be countable.'],
['existence proof','Find the smallest natural number that is a sum of two cubes of natural numbers in two different ways.',{n:1729},'1729 = 1³ + 12³ = 9³ + 10³ (Ramanujan\'s taxi-cab number).'],
['logical inference,quantifiers','Every prime greater than 2 is odd, and 91 is odd. Does it follow that 91 is prime? Answer yes or no.',YN(0),'That would affirm the conclusion. In fact 91 = 7 · 13.']]};

course('prf',{fresh:1,chs:{1:'Sets',2:'Logic',3:'Counting',4:'Direct proof',5:'Contrapositive proof',6:'Proof by contradiction',7:'Proving non-conditional statements',8:'Proofs involving sets',9:'Disproof',10:'Mathematical induction',12:'Functions',14:'Cardinality of sets'},secs:SECS,fin:FIN});}
