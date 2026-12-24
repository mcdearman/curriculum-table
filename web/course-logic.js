// Logic and argument, by the parts of forall x: Calgary (the current edition, parts I to VII: key notions,
// truth-functional logic, truth tables, natural deduction for TFL, first-order logic, interpretations, natural
// deduction for FOL), then a section on the SEP entry on modal logic (its first sections on the systems K, M, S4, S5,
// B and D and on deontic logic, with the possible-worlds truth condition and the frame conditions). A philosophy course:
// multiple choice, with typed answers where they are natural (true or false, counts of rows, valid or invalid), and
// generated truth-table problems that change on each retake. The final draws 20 quiz questions plus its own.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// Sentences of TFL as trees: an atom is a letter, ['¬',a] a negation, [op,a,b] a two-place connective.
const OPS=['∧','∨','→','↔'];
const ev=(f,v)=>typeof f==='string'?v[f]:f[0]==='¬'?!ev(f[1],v):f[0]==='∧'?ev(f[1],v)&&ev(f[2],v):f[0]==='∨'?ev(f[1],v)||ev(f[2],v):f[0]==='→'?!ev(f[1],v)||ev(f[2],v):ev(f[1],v)===ev(f[2],v);
const sh=(f,top)=>typeof f==='string'?f:f[0]==='¬'?'¬'+sh(f[1]):(top?'':'(')+sh(f[1])+' '+f[0]+' '+sh(f[2])+(top?'':')');
const atoms=f=>typeof f==='string'?[f]:f.slice(1).flatMap(atoms);
const rnd=(d,L)=>{if(d<=0||R(0,3)===0&&d<2)return R(0,4)?L[R(0,L.length-1)]:['¬',L[R(0,L.length-1)]];
  if(R(0,5)===0)return['¬',rnd(d-1,L)];return[OPS[R(0,3)],rnd(d-1,L),rnd(d-1,L)]};
// a sentence of depth 2 or 3 that uses every letter in L and is a two-place compound at the top
const same=f=>typeof f!=='string'&&(f[0]!=='¬'&&JSON.stringify(f[1])===JSON.stringify(f[2])||f.slice(1).some(same));
const gen=(L,d)=>{for(;;){const f=[OPS[R(0,3)],rnd(d-1,L),rnd(d-1,L)];if(L.every(a=>atoms(f).includes(a))&&!same(f)&&sh(f,1).length<=40)return f}};
const rows=L=>Array.from({length:1<<L.length},(_,i)=>Object.fromEntries(L.map((a,j)=>[a,!(i>>(L.length-1-j)&1)])));
const TV=b=>b?'true':'false',TW=b=>({w:b?['true','t']:['false','f']});
const subs=f=>typeof f==='string'?[]:[...f.slice(1).flatMap(subs),f];
SECS.push(
{id:'I',t:'Key notions of logic',
q:[
['validity','A valid argument can have...','false premises and a false conclusion','true premises and a false conclusion','no logical form','premises that make the conclusion merely likely','Validity rules out only one combination: true premises with a false conclusion.'],
['soundness,validity','An argument is sound when...','it is valid and all of its premises are true','its conclusion is true','it is valid, whatever its premises','its premises are plausible and its conclusion likely','Soundness adds true premises to validity, so a sound argument has a true conclusion.'],
['arguments,indicator words','Which of these words usually marks a conclusion, not a premise?','hence','because','since','given that','"Hence", "so" and "therefore" mark conclusions; "because", "since" and "given that" mark premises.'],
['validity,arguments','An argument is valid and its conclusion is false. Must at least one of its premises be false? Answer yes or no.',{w:['yes','y']},'If every premise were true, validity would make the conclusion true too.'],
['inductive arguments,validity','"Every swan I have seen is white, so all swans are white." This argument is...','invalid, though it may give some support to its conclusion','valid but unsound','valid but unsound, since its form is good and only its premise is false','valid, because its premise is true','The premise could be true and the conclusion false (there are black swans), so it is not valid. Inductive arguments are judged by other standards.'],
['joint possibility','Some sentences are jointly possible when...','it is possible for all of them to be true at the same time','each of them, taken alone, could be true','each of them, taken on its own, could be true in some situation or other','they are all necessary truths','"A is red" and "A is not red" are each possible, but not jointly possible.'],
['necessary truth,contingency','Is "It is raining or it is not raining" a necessary truth, a necessary falsehood or contingent?',{w:['necessary truth','a necessary truth','necessarily true']},'It is true however the weather turns out.'],
['necessary truth,contingency','Is "Some dogs live in Calgary" a necessary truth, a necessary falsehood or contingent?',{w:['contingent','contingency']},'It is true, but it could have been false.']]},

{id:'II',t:'Truth-functional logic',
q:[
['unless,symbolization','With P: Paula goes and Q: Quentin goes, how does forall x symbolize "Paula goes unless Quentin goes"?','P ∨ Q','P ∧ ¬Q','Q → P','P → ¬Q','"P unless Q" says that if Quentin does not go, Paula does: ¬Q → P, which is equivalent to P ∨ Q.'],
['only if,conditionals,symbolization','Symbolize "Paula goes only if Quentin goes".','P → Q','Q → P','P ↔ Q','P ∧ Q','"Only if" introduces a necessary condition, which goes in the consequent.'],
['neither nor,symbolization','Symbolize "Neither Paula nor Quentin goes".','¬(P ∨ Q)','¬P ∨ ¬Q','¬(P ∧ Q)','¬P → Q','"Neither... nor" denies both: ¬(P ∨ Q), or equivalently ¬P ∧ ¬Q.'],
['main connective','What is the main connective of ¬(P ∧ Q) → R? Name it: negation, conjunction, disjunction, conditional or biconditional.',{w:['conditional','the conditional','arrow']},'The negation applies only to (P ∧ Q). The whole sentence is a conditional with ¬(P ∧ Q) as its antecedent.'],
['main connective','What is the main connective of ¬((P → Q) ∨ R)? Name it.',{w:['negation','the negation','not']},'The negation sign stands outside the brackets, so it governs everything.'],
['ambiguity,scope','"Paula goes and Quentin goes or Rachel goes" is ambiguous between...','(P ∧ Q) ∨ R and P ∧ (Q ∨ R)','P ∧ Q and Q ∧ P','(P ∨ Q) ∧ R and P ∨ (Q ∧ R)','P ∧ (Q ∧ R) and (P ∧ Q) ∧ R','The English sentence leaves the scope of "and" and "or" open. TFL\'s brackets force a choice, and the two readings differ when P is false and R is true.'],
['sentences of TFL,scope','Which of these is not a sentence of TFL?','P ∧ Q ∨ R','¬¬P','(P → Q) ↔ R','¬(P ∨ Q)','Every two-place connective brings its own brackets. Only the outermost pair may be dropped, so P ∧ Q ∨ R is not well formed.'],
['use and mention','Which sentence mentions, rather than uses, the word "Calgary"?','"Calgary" has seven letters.','Calgary is in Alberta.','Calgary is bigger than Banff.','I flew to Calgary.','The quotation marks make a name of the word itself. The others use the word to talk about the city.']]},

{id:'III',t:'Truth tables',
q:[
['conditionals,validity','From "If it rained, the street is wet" and "The street is wet", what follows?','Nothing about rain','It rained','It did not rain','It probably did not rain','Inferring rain is affirming the consequent. A burst pipe would also wet the street.'],
['complete truth tables','How many rows does a complete truth table need for a sentence with four different atomic sentences?',{n:16},'Each atomic sentence doubles the rows: 2<sup>4</sup> = 16.'],
['truth-functional connectives','Which of these English connectives is not truth-functional?','because','and','or','it is not the case that','The truth of "A because B" is not settled by the truth values of A and B: both may be true while B is not the reason for A.'],
['material conditional,limitations of TFL','Why does the TFL symbolization of "If Mars is a planet, then 2 + 2 = 4" strike many people as odd?','the material conditional is true whenever its consequent is true, whatever the link between the two parts','the material conditional is false whenever its antecedent is true','the material conditional is false whenever its antecedent is true, which makes this sentence false although both parts are true','the sentence is false in TFL','A → B is false only when A is true and B false. English "if" often suggests a connection that the truth table ignores.'],
['partial truth tables,semantic concepts','To show with a partial truth table that a sentence is not a tautology, how many rows do you need?',{n:1},'One valuation that makes the sentence false is enough.'],
['entailment,semantic concepts','In forall x, "A, B ⊨ C" means...','there is no valuation on which A and B are both true and C is false','C can be proved from A and B by natural deduction','C is true on every valuation','A and B are each true on some valuation on which C is true','The double turnstile is the semantic notion, defined by truth tables. The single turnstile ⊢ is provability.']],
g:[
['truth tables,truth-functional connectives','Truth value of a sentence on a valuation',()=>{const L=['A','B','C'],f=gen(L,R(2,3)),v=Object.fromEntries(L.map(a=>[a,!!R(0,1)])),t=ev(f,v);
  const parts=subs(f).filter(x=>typeof x!=='string'&&x!==f&&!(x[0]==='¬'&&typeof x[1]==='string'));
  return{q:`Let A be ${TV(v.A)}, B ${TV(v.B)} and C ${TV(v.C)}. Is ${sh(f,1)} true or false?`,a:TW(t),
  ex:(parts.length?'Working outward: '+parts.map(x=>`${sh(x,1)} is ${TV(ev(x,v))}`).join('; ')+'. ':'')+`So the main connective, ${f[0]}, makes the whole sentence ${TV(t)}.`}}],
['complete truth tables,truth tables','Rows on which a sentence is true',()=>{const L=R(0,2)?['A','B']:['A','B','C'],f=gen(L,R(2,3)),T=rows(L).filter(v=>ev(f,v));
  return{q:`Draw the complete truth table for ${sh(f,1)}, with one row for each valuation of ${L.join(', ')}. On how many rows is it true?`,a:T.length,
  ex:`There are 2<sup>${L.length}</sup> = ${1<<L.length} rows. ${T.length?`It is true on ${T.length}: ${T.map(v=>L.map(a=>`${a}=${v[a]?'T':'F'}`).join(' ')).join('; ')}.`:'It is false on every row.'}`}}],
['semantic concepts,complete truth tables','Tautology, contradiction or contingent',()=>{const want=R(0,2),L=['A','B'];let f,k;
  for(let i=0;;i++){f=gen(L,R(2,3));k=rows(L).filter(v=>ev(f,v)).length;const c=k===4?0:k===0?1:2;if(c===want||i>3000)break}
  const c=k===4?0:k===0?1:2,w=[['tautology','a tautology'],['contradiction','a contradiction'],['contingent','contingency','a contingency']][c];
  return{q:`Is ${sh(f,1)} a tautology, a contradiction or contingent?`,a:{w},
  ex:`It is true on ${k} of the 4 rows of its truth table, so it is ${['a tautology','a contradiction','contingent'][c]}.`}}]]},

{id:'IV',t:'Natural deduction for TFL',
q:[
['conditionals,proof','The contrapositive of "If n² is even then n is even" is...','if n is odd then n² is odd','if n is even then n² is even','if n² is odd then n is odd','n² is even and n is odd','Contrapositive swaps and negates both parts, and is always equivalent to the original. The converse is not.'],
['conditional introduction,subproofs','To prove A → B by conditional introduction (→I), you...','assume A in a subproof, derive B, then close the subproof and write A → B','derive A and B on separate lines of the main proof, and then combine them with ∧I','assume ¬B and derive ⊥','assume B and derive A','The subproof shows that B follows once A is granted, so the conditional holds outright.'],
['indirect proof','Indirect proof (IP) lets you write A after a subproof that...','assumes ¬A and ends in ⊥','assumes A and ends in ⊥','assumes A and ends in A','assumes ¬A and ends in ¬A','Assuming A and reaching ⊥ gives ¬A by ¬I. IP is the rule for the other direction.'],
['explosion','Once ⊥ stands on an available line, the rule X (explosion) lets you write...','any sentence at all','only ¬⊥','only the sentence you assumed','nothing more, since the proof must end','From a contradiction anything follows.'],
['disjunction elimination,subproofs','To use ∨E on A ∨ B to reach C, you need...','a subproof from A to C and a subproof from B to C','a proof of A and then a proof of C','¬A and then C','a subproof from C back to A ∨ B, closed before C is written','Whichever disjunct holds, C follows, so C follows from the disjunction.'],
['modus tollens,derived rules','From A → B and ¬B, which derived rule lets you write ¬A in one step? Give its name.',{w:['modus tollens','mt','tollens']},'Modus tollens (MT), which forall x derives from the basic rules.'],
['disjunctive syllogism,derived rules','From A ∨ B and ¬A, which derived rule lets you write B in one step? Give its name.',{w:['disjunctive syllogism','ds']},'Disjunctive syllogism (DS).'],
['theorems,proof-theoretic concepts','What is a sentence called that can be proved with no premises at all?',{w:['theorem','a theorem']},'A theorem: ⊢ A. P ∨ ¬P is one.'],
['soundness and completeness','Soundness of the natural deduction system for TFL says that...','if C can be proved from A₁, …, Aₙ, then A₁, …, Aₙ ⊨ C','if A₁, …, Aₙ ⊨ C, then C can be proved from A₁, …, Aₙ','every sentence can be proved','every tautology has a short proof','Soundness: what is provable is entailed. The converse is completeness. Together, ⊢ and ⊨ agree.']]},

{id:'V',t:'First-order logic',
q:[
['quantifiers,quantifier order','"∃y∀x Loves(x,y)" says that...','there is someone whom everyone loves','everyone loves someone or other','someone loves everyone, including themselves','everyone is loved by someone','One y is chosen first and works for every x. Swapping the order gives the weaker claim that each person loves someone.'],
['universal quantifier,symbolization','With Dx: x is a dog and Bx: x barks, symbolize "All dogs bark".','∀x(Dx → Bx)','∀x(Dx ∧ Bx)','∃x(Dx → Bx)','∀xDx → ∀xBx','"All Fs are Gs" becomes ∀x(Fx → Gx). With ∧ it would say everything is a barking dog.'],
['existential quantifier,symbolization','Symbolize "Some dog barks".','∃x(Dx ∧ Bx)','∃x(Dx → Bx)','∀x(Dx ∧ Bx)','∃xDx → ∃xBx','"Some Fs are Gs" becomes ∃x(Fx ∧ Gx). With → it would be true as soon as anything is not a dog.'],
['only,symbolization','Symbolize "Only dogs bark".','∀x(Bx → Dx)','∀x(Dx → Bx)','∃x(Bx ∧ Dx)','∀x(Dx ↔ ¬Bx)','Anything that barks is a dog. "Only" reverses the conditional.'],
['quantifier order','Which is true of ∀x∃yLxy and ∃y∀xLxy?','∃y∀xLxy entails ∀x∃yLxy, but not conversely','∀x∃yLxy entails ∃y∀xLxy, but not conversely','each entails the other','neither entails the other','If one y works for every x, then each x has some y. But each person loving someone does not give one person whom all love.'],
['identity,numerical quantity','Symbolize "There are at least two dogs".','∃x∃y((Dx ∧ Dy) ∧ ¬x = y)','∃x∃y(Dx ∧ Dy)','∃x(Dx ∧ ¬x = x)','∀x∀y((Dx ∧ Dy) → x = y)','Without ¬x = y the two variables could pick out the same dog. The last option says there is at most one dog.'],
['definite descriptions,Russell','On Russell\'s analysis, symbolize "The dog barks".','∃x((Dx ∧ ∀y(Dy → x = y)) ∧ Bx)','∃x(Dx ∧ Bx)','∀x(Dx → Bx)','Bd, with d a name for the dog','There is a dog, it is the only dog, and it barks.'],
['definite descriptions,scope','On Russell\'s analysis, "The present King of France is not bald" is ambiguous between...','"there is exactly one present King of France and that one is not bald" and "it is not the case that there is exactly one present King of France who is bald"','"there is a King of France" and "there is no King of France"','"there is at least one King of France" and "there is at most one King of France", which the sentence leaves open','two sentences that are both true','On the second (wide-scope negation) reading the sentence is true, since there is no King of France. On the first it is false.']]},

{id:'VI',t:'Interpretations',
q:[
['interpretations,extensionality','In an interpretation of FOL, what does a one-place predicate get?','a set of objects in the domain: its extension','a meaning or sense, which fixes the predicate\'s extension in every possible situation','a truth value','a single object','FOL is extensional: only which objects a predicate is true of matters, not how it is described.'],
['domains,interpretations','Which is a requirement on an interpretation of FOL as forall x sets it up?','the domain is not empty, and every name picks out an object in it','the domain is finite','different names must pick out different objects, and the domain must be finite','every predicate has a non-empty extension','Two names may name the same object, and a predicate may be true of nothing, but every name must name something.'],
['validity,interpretations','A sentence of FOL is valid when...','it is true in every interpretation','it is true in some interpretation','it is true in the intended interpretation','it can be proved from true premises','Validity in FOL plays the role of being a tautology in TFL.'],
['countermodels,using interpretations','To show that ∃xFx does not entail ∀xFx, you...','give one interpretation in which ∃xFx is true and ∀xFx is false','check every interpretation','check every interpretation, and show that in each one ∀xFx is true whenever ∃xFx is','show that ∀xFx is false in every interpretation','One countermodel is enough: say, domain {1, 2} with F true of 1 only.'],
['properties of relations','Which of the properties reflexive, symmetric and transitive does "x is taller than y" have? Name it.',{w:['transitive','transitivity']},'No one is taller than themselves, and if a is taller than b, b is not taller than a. But taller-than chains: it is transitive.'],
['properties of relations','The domain is 1, 2, 3, and R holds of exactly ⟨1,1⟩, ⟨2,2⟩, ⟨3,3⟩, ⟨1,2⟩ and ⟨2,1⟩. Is R reflexive, symmetric and transitive (an equivalence relation)? Answer yes or no.',{w:['yes','y']},'Every object bears R to itself; ⟨1,2⟩ comes with ⟨2,1⟩; and the only chains, 1 to 2 to 1 and 2 to 1 to 2, end in pairs that are there.']],
g:[
['truth in FOL,interpretations','Truth of a quantified sentence in a small interpretation',()=>{const D=[1,2,3,4],F=D.filter(()=>R(0,1)),G=D.filter(()=>R(0,1)),f=x=>F.includes(x),g=x=>G.includes(x);
  const set=A=>A.length?A.join(', '):'nothing',ls=A=>A.join(', ');
  const all=(s,p,what,yes)=>{const c=D.filter(x=>!p(x));return[s,!c.length,c.length?`It is false: ${ls(c)} ${c.length>1?'are':'is'} ${what}.`:`It is true: ${yes}.`]};
  const some=(s,p,what)=>{const w=D.filter(p);return[s,!!w.length,w.length?`It is true: ${ls(w)} ${w.length>1?'are':'is'} ${what}.`:`No object is ${what}, so it is false.`]};
  const T=[()=>all('∀x(Fx → Gx)',x=>!f(x)||g(x),'F but not G',F.length?'every F is also G':'nothing is F, so nothing is a counterexample'),()=>some('∃x(Fx ∧ Gx)',x=>f(x)&&g(x),'both F and G'),()=>some('∃x(Fx ∧ ¬Gx)',x=>f(x)&&!g(x),'F but not G'),
    ()=>all('∀x(Fx ∨ Gx)',x=>f(x)||g(x),'neither F nor G','every object is F or G'),()=>all('∀x(Gx ↔ Fx)',x=>g(x)===f(x),'in one of the extensions but not the other','F and G are true of the same objects'),
    ()=>{const w=D.filter(x=>g(x)&&!f(x));return['¬∃x(Gx ∧ ¬Fx)',!w.length,w.length?`It is false: ${ls(w)} ${w.length>1?'are':'is'} G but not F.`:'Nothing is G but not F, so it is true.']},
    ()=>{const a=D.some(f),b=D.every(g);return['∃xFx → ∀xGx',!a||b,`∃xFx is ${TV(a)}${a?` (${ls(F)})`:''} and ∀xGx is ${TV(b)}, so the conditional is ${TV(!a||b)}.`]},
    ()=>{const a=D.every(f),b=D.every(g);return['∀xFx ∨ ∀xGx',a||b,`∀xFx is ${TV(a)} and ∀xGx is ${TV(b)}, so the disjunction is ${TV(a||b)}.`]}];
  const[s,t,why]=T[R(0,T.length-1)]();
  return{q:`The domain is 1, 2, 3, 4. F is true of ${set(F)}, and G is true of ${set(G)}. Is ${s} true or false?`,a:TW(t),ex:why}}]]},

{id:'VII',t:'Natural deduction for FOL',
q:[
['quantifiers','Which is the negation of "Every philosopher has read Kant"?','Some philosopher has not read Kant','No philosopher has read Kant','Every philosopher has not read Kant','Some philosopher has read Kant','Negation flips ∀ to ∃ and moves inside: ¬∀x(Px→Kx) is ∃x(Px∧¬Kx).'],
['universal introduction','When may you infer ∀xFx from Fc by ∀I?','when c occurs in no undischarged assumption (nor in ∀xFx itself)','whenever Fc stands on an earlier line of the proof, whatever else has been assumed about c','only when c is the only name in the proof','only inside a subproof that assumes Fc','If nothing assumed is special to c, then c was an arbitrary object, and what holds of it holds of everything.'],
['existential elimination','To use ∃E on ∃xFx, you assume Fc in a subproof. The name c must...','be new: not in ∃xFx, in any undischarged assumption, or in the conclusion you draw','already occur earlier in the proof, so that we know which object the witness is','be the same name as in the conclusion','be any name at all','c stands for an unknown witness, so nothing else may say anything about it.'],
['existential introduction','From Raa, which sentence does ∃I give in one step?','∃xRxa','∀xRxa','∃xRxb','∃x∃yRxy','∃I replaces some or all occurrences of a name with a new variable bound by ∃; ∃xRxx is also allowed. ∃x∃yRxy takes two steps.'],
['conversion of quantifiers','By the conversion of quantifier rules, ¬∃x¬Fx is provably equivalent to...','∀xFx','∃xFx','¬∀xFx','∀x¬Fx','"Nothing fails to be F" says that everything is F.'],
['identity rules','Identity elimination (=E) lets you...','go from a = b and a sentence containing a to the same sentence with some occurrences of a replaced by b','infer a = b from Fa and Fb, since things that share a property are the same thing','write a = b whenever a and b are different names','infer Fa from a = a','Identical things share everything sayable in FOL. Note that Fa and Fb together do not give a = b.'],
['identity rules','The sentence c = c may be written on any line, citing no earlier lines, by...','identity introduction (=I)','reiteration (R)','universal elimination (∀E)','explosion (X)','Everything is identical to itself, so =I needs no premises.'],
['proofs and semantics,soundness and completeness','You have tried and failed both to prove C from A and to find a countermodel. What do soundness and completeness for FOL tell you?','exactly one of the two exists, so keep looking','neither may exist','perhaps neither exists, since some arguments have no proof and no countermodel','A must be inconsistent','Either A ⊨ C, and then there is a proof (completeness), or not, and then there is a countermodel. Soundness rules out having both.']]},

{id:'SEP',t:'SEP: Modal logic',
q:[
['possible worlds,necessity,modal logic','On the standard semantics, "□p" is true at a world w when...','p is true at every world accessible from w','p is true at w and is known','p is true at some world accessible from w','p is provable without premises','Box is a universal quantifier over accessible worlds, and diamond is the existential one.'],
['diamond,modal logic','In the system K, ◇A is defined as...','¬□¬A','□¬A','¬□A','□A → A','"Possibly A" means "not necessarily not A".'],
['necessitation,system K','The Necessitation Rule of K says that...','if A is a theorem, then so is □A','if A is true, then □A is true','□A → A is a theorem','if □A is a theorem, then so is A','It applies to theorems only: what logic alone proves is necessary. A merely true sentence need not be necessary.'],
['distribution axiom,system K','Complete K\'s Distribution Axiom: □(A → B) → ...','(□A → □B)','(□B → □A)','(A → □B)','□(B → A)','If a conditional is necessary and its antecedent is necessary, so is its consequent.'],
['system M,frame conditions','Which axiom, added to K to give M (also called T), holds on frames whose accessibility relation is reflexive?','□A → A','□A → □□A','◇A → □◇A','A → □◇A','What is necessary is true. On the frame side, each world can see itself.'],
['frame conditions,S4','Axiom 4, □A → □□A, holds on every frame whose accessibility relation is (one word)...',{w:['transitive','transitivity']},'If w sees v and v sees u, then w sees u; so whatever holds at all worlds w sees also holds at all worlds those see.'],
['frame conditions,system D','The axiom D, □A → ◇A, holds on every frame whose accessibility relation is (one word)...',{w:['serial','seriality']},'Every world sees at least one world, so what holds at all accessible worlds holds at some.'],
['deontic logic,system D','Why does deontic logic reject OA → A (the M axiom, read with O for "it is obligatory that") and use D, OA → PA, instead?','what ought to be is not always the case, but obligations should be consistent: what is obligatory is permitted','because obligations are always fulfilled','because obligations are always fulfilled, so OA → A is true but too strong to be an axiom','because P and O mean the same','OA → A would say every obligation is met. D is weaker and only rules out conflicting obligations.'],
['S5,frame conditions','S5 is M plus ◇A → □◇A, so its frames are reflexive and euclidean. That means its accessibility relation is...','an equivalence relation: reflexive, symmetric and transitive','only symmetric','only transitive, since the euclidean condition adds transitivity to reflexivity','empty','A reflexive euclidean relation is symmetric and transitive. In S5 every world sees every world in its class.']]}
);

// ---- Final exam: 20 quiz questions spread over the sections, plus these synthesis questions ----
const FIN={pick:20,q:[
['limitations of TFL,validity','An English argument comes out invalid when symbolized in TFL. Does that show the argument is invalid?','No: it may be valid because of quantifier structure TFL cannot see, as in "All men are mortal; Socrates is a man; so Socrates is mortal"','Yes: TFL-invalid arguments are always invalid','Yes: an argument that is invalid in TFL is invalid in every logic, since TFL is the weakest','No: TFL never shows anything about English arguments','TFL treats the three sentences as unrelated atoms P, Q, R. FOL shows the argument valid.'],
['soundness and completeness,entailment','In TFL, if A ⊨ B, must there be a natural deduction proof of B from A? Answer yes or no.',{w:['yes','y']},'That is completeness: whatever is entailed can be proved.'],
['conversion of quantifiers,quantifier order','Which is the negation of ∀x∃yLxy, with the negation moved all the way in?','∃x∀y¬Lxy','∀x∃y¬Lxy','∃x∃y¬Lxy','∀x∀y¬Lxy','Each quantifier flips as ¬ passes it: ¬∀x∃y becomes ∃x¬∃y, then ∃x∀y¬.'],
['diamond,conversion of quantifiers','□ is to accessible worlds as ∀ is to the domain. Which modal equivalence mirrors ¬∀x¬Fx ↔ ∃xFx?','¬□¬A ↔ ◇A','□A ↔ ◇A','¬□A ↔ □¬A','□A ↔ A','◇ is the existential quantifier over worlds, so it is the dual of □ as ∃ is of ∀.'],
['validity,conditional introduction','Is the argument P → Q, Q → R, therefore P → R valid? Answer valid or invalid.',{w:['valid']},'No row makes both premises true and P → R false; a proof assumes P, uses →E twice, and closes by →I.'],
['properties of relations,frame conditions','A frame has as its worlds a few people of different heights, and w sees v when v is taller than w. Which axiom is valid on it?','□A → □□A','□A → A','A → □◇A','□A → ◇A','Taller-than is transitive, so 4 holds. It is not reflexive (M fails), not symmetric (B fails), and the tallest person sees no one (D fails).'],
['definite descriptions,existential quantifier','On Russell\'s analysis, "The F is G" is false when...','there is no F, or there is more than one F, or the only F is not G','there is exactly one F and it is G, or there is more than one F and all of them are G','there is an F that is G','everything is G','The sentence says there is exactly one F and it is G; failing any part makes it false.'],
['countermodels,quantifier order','Which interpretation shows that ∀x∃yLxy does not entail ∃y∀xLxy?','domain {1, 2}; L true of ⟨1,2⟩ and ⟨2,1⟩ only','domain {1}; L true of ⟨1,1⟩','domain {1, 2}; L true of ⟨1,1⟩ and ⟨2,1⟩ only','domain {1, 2}; L true of nothing','Each object bears L to the other, so ∀x∃yLxy is true; but neither object is borne L by both, since no one bears L to themselves.'],
['indirect proof,soundness and completeness','You prove A from some premises by indirect proof. Why does this show the premises entail A?','by soundness, whatever can be proved from the premises is entailed by them','because indirect proof only works for tautologies','because indirect proof is only ever used when the premises are inconsistent, and so entail everything','it does not show this','Every rule, IP included, preserves truth, so a proof guarantees entailment.']]};

course('logic',{secs:SECS,fin:FIN});}
