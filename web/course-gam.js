// Game theory, by the sections of Osborne, An Introduction to Game Theory: chapters 2–6 (Nash equilibrium,
// its illustrations, mixed strategies, extensive games and backward induction) and chapter 14 (the repeated
// Prisoner's Dilemma). Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Conceptual questions are typed too (a word such as yes, no, cooperate), so the course needs no multiple choice.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const fr=(p,q)=>MATH.frac(p,q);
// an exact fraction p/q; decimals within about 0.2% pass
const F=(p,q)=>{const v=p/q;return{n:v,tol:Math.abs(v)*2e-3+1e-9,show:fr(p,q)}};
// a decimal answer to be rounded to d places
const D=(v,d=2)=>({n:v,tol:.6*10**-d,show:M(+v.toFixed(d))});
const YN=b=>b?{w:['yes','y'],show:'yes'}:{w:['no','n'],show:'no'};
const W=(...w)=>({w,show:w[0]});
const CD=a=>a==='C'?W('C','cooperate','coop'):W('D','defect','fink');
// a payoff table: row names, column names, P[i][j] = [row payoff, column payoff]
const td=s=>`<span style="display:table-cell;padding:3px 12px;border:1px solid color-mix(in srgb,currentColor 30%,transparent);text-align:center">${s}</span>`;
const tr=cs=>`<span style="display:table-row">${cs.map(td).join('')}</span>`;
const G=(rn,cn,P)=>`<span style="display:table;border-collapse:collapse;margin:8px 0">${tr(['',...cn])}${P.map((r,i)=>tr([rn[i],...r.map(x=>M(x[0])+', '+M(x[1]))])).join('')}</span>`;
const RN=m=>m===2?['T','B']:['T','M','B'],CN=n=>n===2?['L','R']:['L','C','R'];
// a random game in which no player is ever indifferent between two of their actions
function rgame(m,n,hi=6){for(;;){const P=[...Array(m)].map(()=>[...Array(n)].map(()=>[R(0,hi),R(0,hi)]));let ok=1;
  for(let j=0;j<n;j++)if(new Set(P.map(r=>r[j][0])).size<m)ok=0;
  for(let i=0;i<m;i++)if(new Set(P[i].map(c=>c[1])).size<n)ok=0;if(ok)return P}}
const ne=P=>{const o=[];P.forEach((r,i)=>r.forEach((c,j)=>{if(P.every(x=>x[j][0]<=c[0])&&r.every(x=>x[1]<=c[1]))o.push([i,j])}));return o};
const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
// a list of cells such as TL, BR as a key (any order, with or without commas and spaces)
const cells=(E,rn,cn)=>{if(!E.length)return{w:['none','no','zero','0'],show:'none'};const c=E.map(([i,j])=>[rn[i],cn[j]]),w=[];
  for(const p of perms(c)){w.push(p.map(x=>(x[0]+x[1]).toLowerCase()).join(' '));w.push(p.map(x=>(x[0]+' '+x[1]).toLowerCase()).join(' '))}
  return{w,show:c.map(x=>x[0]+x[1]).join(', ')}};
const LIST='List every pure Nash equilibrium as a cell such as TL (row action, then column action), separated by commas, or type none.';
// iterated elimination of strictly dominated actions (by pure actions); returns the rows and columns left
function iesds(P){let r=P.map((_,i)=>i),c=P[0].map((_,j)=>j),ch=1;
  while(ch){ch=0;for(const i of r)if(r.some(k=>k!==i&&c.every(j=>P[k][j][0]>P[i][j][0]))){r=r.filter(x=>x!==i);ch=1;break}
    if(ch)continue;for(const j of c)if(c.some(k=>k!==j&&r.every(i=>P[i][k][1]>P[i][j][1]))){c=c.filter(x=>x!==j);ch=1;break}}
  return[r,c]}
// the mixed equilibrium of a 2×2 game with no pure equilibrium: p = Pr(T), q = Pr(L), as fractions
const mix2=P=>{const[[a,b],[c,d]]=P;return{pn:d[1]-c[1],pd:a[1]-c[1]-b[1]+d[1],qn:d[0]-b[0],qd:a[0]-b[0]-c[0]+d[0]}};
const TREE=s=>s.map(([h,p])=>`${h.split('').join(' ')}: (${M(p[0])}, ${M(p[1])})`).join('<br>');

// ---- Chapter 2: Nash equilibrium: theory ----
SECS.push(
{id:'2.1',t:'Strategic games and four classic examples (2.1–2.5)',
q:[
['prisoners dilemma,dominated actions','In a one-shot Prisoner’s Dilemma, against which of the other player’s actions is defecting (Osborne’s Fink) your better choice? Answer cooperate, defect or both.',W('both','either','both actions','always'),'Defect is better whatever the other player does: it is a dominant strategy.','gam-w4pg0s'],
['strategic games','Name the classic two-player game in which both players want to end up at the same concert but each prefers a different composer. Give its name.',W('bach or stravinsky','bos','battle of the sexes','bach or stravinsky?'),'Bach or Stravinsky? (also called the Battle of the Sexes): a coordination game with a conflict over which outcome to coordinate on.'],
['strategic games,coordination games','In the Stag Hunt, hunting the stag pays 2 if the other hunter also hunts it and 0 if not; hunting a hare pays 1 whatever the other does. What does hunting a hare pay you if the other hunter hunts the stag?',{n:1},'A hare can be caught alone, so it pays 1 against either action. That safety is what makes the hare tempting.'],
['strategic games','In Matching Pennies, the winner gets 1 and the loser −1. What do the two players’ payoffs add up to in every outcome?',{n:0},'One player’s gain is exactly the other’s loss: a strictly competitive game.']],
g:[
['strategic games','Counting action profiles',()=>{const n=R(2,4),a=[...Array(n)].map(()=>R(2,5));
  return{q:`A strategic game has ${n} players, with ${a.join(', ')} actions respectively. How many action profiles (lists of one action for each player) are there?`,a:a.reduce((x,y)=>x*y,1),ex:`A profile picks one action for each player: ${a.join(' × ')} = ${a.reduce((x,y)=>x*y,1)}.`}}],
['prisoners dilemma,dominated actions','Is it a Prisoner’s Dilemma?',()=>{let v;do v=[R(0,6),R(0,6),R(0,6),R(0,6)];while(new Set(v).size<4);const[r,s,t,p]=v,yes=t>r&&p>s;
  return{q:`The row player’s payoffs are: (C, C) ${r}, (C, D) ${s}, (D, C) ${t}, (D, D) ${p}, where the first letter is her own action. Is D better for her than C whatever the other player does? Answer yes or no.`,a:YN(yes),
  ex:`Against C: D gives ${t}, C gives ${r}. Against D: D gives ${p}, C gives ${s}. ${yes?'D is better in both cases.':'D is not better in both cases.'}`}}]]},

{id:'2.6',t:'Nash equilibrium',
q:[
['nash equilibrium','In a Nash equilibrium, can some player do better by changing their own action while the others keep theirs? Answer yes or no.',YN(0),'That is the definition: each player’s action is a best reply to the others’ actions. It need not be good for anyone overall: in the Prisoner’s Dilemma the equilibrium is worse for both than cooperating.','gam-1b3owk5'],
['nash equilibrium,prisoners dilemma','Must a Nash equilibrium give the players the largest possible total payoff? Answer yes or no.',YN(0),'The Prisoner’s Dilemma is the standard counterexample: (Fink, Fink) is the only equilibrium, yet both prefer (Quiet, Quiet).'],
['nash equilibrium','Osborne reads a Nash equilibrium as a steady state: each player acts optimally given a belief about the others’ actions. In equilibrium, are those beliefs correct or mistaken?',W('correct','right','true','accurate'),'In a steady state, experience has taught every player what the others do, so beliefs are correct and each action is optimal given them.']],
g:[
['nash equilibrium','Is this cell an equilibrium?',()=>{const P=rgame(2,2),i=R(0,1),j=R(0,1),E=ne(P),y=E.some(e=>e[0]===i&&e[1]===j),rn=RN(2),cn=CN(2);
  const r1=P[1-i][j][0],c1=P[i][1-j][1];
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}Is (${rn[i]}, ${cn[j]}) a Nash equilibrium? Answer yes or no.`,a:YN(y),
  ex:`At (${rn[i]}, ${cn[j]}) the row player gets ${P[i][j][0]} and would get ${r1} by switching to ${rn[1-i]}; the column player gets ${P[i][j][1]} and would get ${c1} by switching to ${cn[1-j]}. ${y?'Neither gains by switching.':'Someone gains by switching.'}`}}],
['nash equilibrium','Pure equilibria of a 2×2 game',()=>{const P=rgame(2,2),E=ne(P),rn=RN(2),cn=CN(2),k=cells(E,rn,cn);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}${LIST}`,a:k,ex:`Check each cell: is the row payoff the largest in its column, and the column payoff the largest in its row? ${E.length?'That holds at '+k.show+'.':'It holds nowhere.'}`}}],
['nash equilibrium,best responses','Gain from deviating',()=>{let P,i,j;do{P=rgame(2,2);i=R(0,1);j=R(0,1)}while(P[1-i][j][0]<=P[i][j][0]);const rn=RN(2),cn=CN(2);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}At (${rn[i]}, ${cn[j]}), how much does the row player gain by switching action while the column player keeps ${cn[j]}?`,a:P[1-i][j][0]-P[i][j][0],
  ex:`${rn[1-i]} against ${cn[j]} pays ${P[1-i][j][0]}, versus ${P[i][j][0]}: a gain of ${P[1-i][j][0]-P[i][j][0]}, so (${rn[i]}, ${cn[j]}) is not an equilibrium.`}}]]},

{id:'2.7',t:'Examples of Nash equilibrium',
q:[
['nash equilibrium,coordination games','In the Stag Hunt (both hunt the stag: 2 each; a hunter who goes for the hare gets 1; a lone stag hunter gets 0), list the pure Nash equilibria. Use S for stag and H for hare, as cells such as SH (row, then column), separated by commas.',{w:['ss hh','hh ss','s s h h','h h s s'],show:'SS, HH'},'If the other hunts the stag, so should you (2 > 1); if the other hunts a hare, a hare is better (1 > 0). Both coordinated profiles are equilibria.'],
['nash equilibrium,strategic games','Which of the four classic games (Prisoner’s Dilemma, Bach or Stravinsky, Matching Pennies, Stag Hunt) has no pure Nash equilibrium? Give its name.',W('matching pennies','pennies'),'In Matching Pennies the loser always wants to switch, so no cell is stable. It has an equilibrium only in mixed strategies (chapter 4).']],
g:[
['nash equilibrium,strategic games','Equilibria of a classic game',()=>{const g=pick([['the Prisoner’s Dilemma',1,'Only (Fink, Fink): finking is best whatever the other does.'],['Bach or Stravinsky?',2,'Both concerts where the players coordinate, (B, B) and (S, S).'],['Matching Pennies',0,'At every cell, the losing player wants to switch.'],['the Stag Hunt',2,'(Stag, Stag) and (Hare, Hare).']]);
  return{q:`How many pure-strategy Nash equilibria does ${g[0]} have, in its usual two-player form?`,a:g[1],ex:g[2]}}],
['nash equilibrium','Pure equilibria of a 3×3 game',()=>{const P=rgame(3,3),E=ne(P),rn=RN(3),cn=CN(3),k=cells(E,rn,cn);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}${LIST}`,a:k,ex:`Mark the row player’s best payoff in each column and the column player’s best in each row. Cells marked twice are equilibria: ${k.show}.`}}],
['nash equilibrium,coordination games','A minimum-effort game',()=>{const n=R(3,6),K=R(3,9),b=R(2,3);
  return{q:`${n} players each choose an effort level from 1 to ${K}. Each player’s payoff is ${b} × (the smallest effort chosen) − (their own effort). How many pure Nash equilibria are there?`,a:K,
  ex:`If everyone chooses the same e, raising your effort costs you and leaves the minimum at e, and lowering it to e′ gives ${b}e′ − e′ = ${b-1}e′ < ${b-1}e. So each of the ${K} common levels is an equilibrium. If efforts differ, anyone above the minimum gains by lowering theirs, so there are no others: ${K}.`}}],
['nash equilibrium','How many pure equilibria?',()=>{const P=rgame(2,2),E=ne(P),rn=RN(2),cn=CN(2);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}How many pure Nash equilibria does this game have?`,a:E.length,ex:`Checking all four cells: ${E.length?cells(E,rn,cn).show:'none'}, so ${E.length}.`}}]]},

{id:'2.8',t:'Best response functions',
q:[
['best responses,nash equilibrium','Player 1’s best responses to player 2’s actions L, C, R are T, B, B. Player 2’s best responses to player 1’s actions T, B are C, C. Which profile is a Nash equilibrium? Give it as a cell such as TL.',{w:['bc','b c','cb'],show:'BC'},'A profile is an equilibrium when each action is a best response to the other. B is the best response to C, and C is the best response to B; (T, C) fails because the best response to C is B.'],
['best responses,nash equilibrium','Two players choose numbers. Player 1’s best response function is <i>b</i><sub>1</sub>(<i>a</i><sub>2</sub>) = (10 − <i>a</i><sub>2</sub>)/2 and player 2’s is <i>b</i><sub>2</sub>(<i>a</i><sub>1</sub>) = (8 − <i>a</i><sub>1</sub>)/2. Find the Nash equilibrium. Give <i>a</i><sub>1</sub>, <i>a</i><sub>2</sub> separated by a comma.',{l:[4,2]},'Solve a₁ = (10 − a₂)/2 and a₂ = (8 − a₁)/2. Substituting, a₁ = (10 − 4 + a₁/2)/2 = 3 + a₁/4, so a₁ = 4 and a₂ = 2.'],
['best responses','What do you call the points where the players’ best response functions all intersect?',W('nash equilibria','nash equilibrium','equilibria','equilibrium'),'A Nash equilibrium is a profile in which every player’s action is a best response to the others’, which is where the best response functions meet.']],
g:[
['best responses','Best response in a 3×3 game',()=>{const P=rgame(3,3),j=R(0,2),rn=RN(3),cn=CN(3),i=[0,1,2].reduce((a,b)=>P[b][j][0]>P[a][j][0]?b:a);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}What is the row player’s best response to ${cn[j]}? Type T, M or B.`,a:W(rn[i]),ex:`Against ${cn[j]} the row payoffs are ${P.map((r,k)=>rn[k]+' '+r[j][0]).join(', ')}. The largest is ${rn[i]}.`}}],
['best responses','A linear best response function',()=>{const c=R(4,20),d=pick([1,2]),e=pick([1,2,3]);
  return{q:`Player 1 chooses a number <i>a</i><sub>1</sub> ≥ 0 and gets <i>a</i><sub>1</sub>(${c} + ${d===1?'':d}<i>x</i> − ${e===1?'':e}<i>a</i><sub>1</sub>), where <i>x</i> ≥ 0 is player 2’s number. Find player 1’s best response as an expression in <i>x</i>.`,
  a:{e:`(${c}+${d}x)/${2*e}`,d:[0,5],show:`(${c} + ${d===1?'':d}<i>x</i>)/${2*e}`},ex:`The payoff is ${c}a₁ + ${d}xa₁ − ${e}a₁², a downward parabola in a₁. Setting its derivative ${c} + ${d}x − ${2*e}a₁ to 0 gives a₁ = (${c} + ${d}x)/${2*e}.`}}],
['best responses,nash equilibrium','Equilibrium from best responses',()=>{const e=pick([1,2]),d=1,k=2*e-d,c=k*R(2,10);
  return{q:`Two players each choose a number <i>a<sub>i</sub></i> ≥ 0. Player <i>i</i>’s payoff is <i>a<sub>i</sub></i>(${c} + <i>a<sub>j</sub></i> − ${e===1?'':e}<i>a<sub>i</sub></i>), where <i>a<sub>j</sub></i> is the other player’s number. Find the action each player takes in the symmetric Nash equilibrium.`,a:c/k,
  ex:`The best response is a_i = (${c} + a_j)/${2*e}. In a symmetric equilibrium a = (${c} + a)/${2*e}, so ${2*e-1}a = ${c} and a = ${c/k}.`}}]]},

{id:'2.9',t:'Dominated actions',
q:[
['dominated actions,nash equilibrium','Can a strictly dominated action be part of a Nash equilibrium? Answer yes or no.',YN(0),'Whatever the others do, the dominating action does strictly better, so a player using the dominated one could gain by switching.'],
['dominated actions,nash equilibrium','Can a weakly dominated action be part of a Nash equilibrium? Answer yes or no.',YN(1),'Yes. If the other player’s action is one where the two actions tie, the weakly dominated action can still be a best response. Osborne gives examples where an equilibrium uses one.'],
['dominated actions,prisoners dilemma','In the Prisoner’s Dilemma, which action strictly dominates the other? Answer cooperate or defect.',W('defect','fink','d','confess'),'Finking (defecting) pays more against either action of the other player.']],
g:[
['dominated actions','Find a dominated row',()=>{let P,d;do{P=rgame(3,3);d=[0,1,2].filter(i=>[0,1,2].some(k=>k!==i&&[0,1,2].every(j=>P[k][j][0]>P[i][j][0])))}while(d.length>1);const rn=RN(3),cn=CN(3);
  const by=d.length?[0,1,2].find(k=>k!==d[0]&&[0,1,2].every(j=>P[k][j][0]>P[d[0]][j][0])):0;
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}Which of the row player’s actions is strictly dominated by another of her actions? Type T, M or B, or none.`,a:d.length?W(rn[d[0]]):W('none','no'),
  ex:d.length?`${rn[by]} pays ${P[by].map(x=>x[0]).join(', ')} against L, C, R, more than ${rn[d[0]]}’s ${P[d[0]].map(x=>x[0]).join(', ')} every time.`:'For every pair of rows, each is better against some column, so no row is strictly dominated by another.'}}],
['dominated actions,nash equilibrium','Iterated elimination',()=>{let P,r,c;do{P=rgame(3,3);[r,c]=iesds(P)}while(r.length+c.length!==2);const rn=RN(3),cn=CN(3);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}Delete strictly dominated actions (row and column) one at a time until none is left. Which cell remains? Give it as a cell such as TL.`,a:{w:[(rn[r[0]]+cn[c[0]]).toLowerCase(),(rn[r[0]]+' '+cn[c[0]]).toLowerCase()],show:rn[r[0]]+cn[c[0]]},
  ex:`Repeatedly removing an action that another action beats against every remaining action of the other player leaves only (${rn[r[0]]}, ${cn[c[0]]}). It is then the game’s only Nash equilibrium.`}}],
['dominated actions','Does one row dominate another?',()=>{const a=[R(0,6),R(0,6),R(0,6)],b=[R(0,6),R(0,6),R(0,6)],y=a.every((x,j)=>x>b[j]);
  return{q:`Against the column player’s actions L, C, R, the row player’s action T pays ${a.join(', ')} and her action B pays ${b.join(', ')}. Does T strictly dominate B? Answer yes or no.`,a:YN(y),ex:y?'T pays strictly more against every column.':'T does not pay strictly more against every column.'}}]]},

// ---- Chapter 3: Nash equilibrium: illustrations ----
{id:'3.1',t:'Cournot’s model of oligopoly',
q:[
['cournot','In a Cournot oligopoly with linear demand and equal constant unit costs <i>c</i>, what does the price approach as the number of firms grows without bound? Give it in terms of <i>c</i>.',{e:'c',v:'c',d:[1,9],show:'<i>c</i>'},'Each firm produces (α − c)/(n + 1), so the price α − n(α − c)/(n + 1) tends to c: the competitive outcome.'],
['cournot,best responses','Inverse demand is <i>P</i> = 120 − <i>Q</i>. Firm 1’s unit cost is 20 and firm 2’s is 40. Find the Cournot equilibrium outputs <i>q</i><sub>1</sub>, <i>q</i><sub>2</sub>, separated by a comma.',{l:[40,20]},'Best responses: q₁ = (100 − q₂)/2 and q₂ = (80 − q₁)/2. Solving, q₁ = (120 − 2·20 + 40)/3 = 40 and q₂ = (120 − 2·40 + 20)/3 = 20.']],
g:[
['cournot','Cournot duopoly output',()=>{const c=R(1,10)*2,a=c+3*R(5,20);
  return{q:`Two firms choose quantities. Inverse demand is <i>P</i> = ${a} − <i>Q</i> and each firm’s unit cost is ${c}. How much does each firm produce in the Nash equilibrium?`,a:(a-c)/3,ex:`Firm i maximises (${a} − q_i − q_j − ${c})q_i, so q_i = (${a-c} − q_j)/2. In the symmetric equilibrium q = (${a-c} − q)/2, so q = ${a-c}/3 = ${(a-c)/3}.`}}],
['cournot','Cournot duopoly price',()=>{const c=R(1,10)*3,a=c+3*R(5,20);
  return{q:`Two Cournot duopolists face inverse demand <i>P</i> = ${a} − <i>Q</i> and each has unit cost ${c}. What is the equilibrium price?`,a:(a+2*c)/3,ex:`Each produces (${a} − ${c})/3 = ${(a-c)/3}, so Q = ${2*(a-c)/3} and P = ${a} − ${2*(a-c)/3} = ${(a+2*c)/3}.`}}],
['cournot','Many Cournot firms',()=>{const n=R(3,6),c=R(2,12),a=c+(n+1)*R(3,12);
  return{q:`${n} identical firms compete in quantities. Inverse demand is <i>P</i> = ${a} − <i>Q</i> and each firm’s unit cost is ${c}. What is total output in the Nash equilibrium?`,a:n*(a-c)/(n+1),ex:`Each firm’s first-order condition is ${a} − Q − q_i − ${c} = 0. With all equal, ${a-c} = (n + 1)q, so q = ${a-c}/${n+1} = ${(a-c)/(n+1)} and Q = ${n*(a-c)/(n+1)}.`}}],
['cournot,best responses','A Cournot best response',()=>{const c=R(1,10),a=c+2*R(10,30),q2=2*R(1,(a-c)/2-1);
  return{q:`Inverse demand is <i>P</i> = ${a} − <i>Q</i> and firm 1’s unit cost is ${c}. If firm 2 produces ${q2}, how much should firm 1 produce?`,a:(a-c-q2)/2,ex:`Firm 1 maximises (${a} − q₁ − ${q2} − ${c})q₁. The derivative ${a-c-q2} − 2q₁ = 0 gives q₁ = ${(a-c-q2)/2}.`}}],
['cournot','Cournot profit',()=>{const c=R(1,10),a=c+3*R(4,12);
  return{q:`Two Cournot duopolists face <i>P</i> = ${a} − <i>Q</i> with unit cost ${c}. What is each firm’s equilibrium profit?`,a:((a-c)/3)**2,ex:`q = ${(a-c)/3} each and P − c = ${a} − ${2*(a-c)/3} − ${c} = ${(a-c)/3}, so profit = ${(a-c)/3}² = ${((a-c)/3)**2}.`}}]]},

{id:'3.2',t:'Bertrand’s model of oligopoly',
q:[
['bertrand','Two firms with the same unit cost compete in prices, and consumers buy from the cheaper one (splitting equally at a tie). What is each firm’s profit in the Nash equilibrium?',{n:0},'Both charge the unit cost. Any higher common price invites undercutting, and pricing below cost loses money.'],
['bertrand,cournot','With two firms, linear demand and the same constant unit cost, which model gives the lower price: Bertrand or Cournot?',W('bertrand'),'Bertrand duopolists price at unit cost; Cournot duopolists keep the price above it.'],
['bertrand,best responses','In Bertrand’s duopoly with unit cost <i>c</i>, suppose firm 2 charges a price above <i>c</i> but below the monopoly price. Is matching firm 2’s price firm 1’s best response? Answer yes or no.',YN(0),'Matching gives half the market; a price just below firm 2’s takes the whole market at almost the same margin, which is more.']],
g:[
['bertrand','Bertrand price',()=>{const c=R(2,30),a=c+R(20,80);
  return{q:`Two firms each produce at unit cost ${c} and choose prices. Demand is <i>Q</i> = ${a} − <i>P</i>, all of it going to the lower-priced firm, split equally at a tie. What price does each firm charge in the Nash equilibrium?`,a:c,ex:`If the lowest price were above ${c}, a firm could undercut and take the market. So both charge ${c}, the unit cost, and earn nothing.`}}],
['bertrand','Sharing the monopoly price',()=>{const c=R(2,20),a=c+2*R(5,30),pm=(a+c)/2;
  return{q:`Demand is <i>Q</i> = ${a} − <i>P</i> and unit cost is ${c}. If both Bertrand duopolists charged the monopoly price and split the market equally, what would each firm’s profit be?`,a:(pm-c)*(a-pm)/2,
  ex:`The monopoly price maximises (P − ${c})(${a} − P): P = (${a} + ${c})/2 = ${pm}. Total profit is ${pm-c} × ${a-pm} = ${(pm-c)*(a-pm)}, so each gets ${(pm-c)*(a-pm)/2}. Undercutting slightly would nearly double that, which is why it is not an equilibrium.`}}],
['bertrand','The gain from undercutting',()=>{const c=R(2,20),a=c+2*R(5,30),pm=(a+c)/2;
  return{q:`Demand is <i>Q</i> = ${a} − <i>P</i> and unit cost is ${c}. Both firms charge the monopoly price ${pm} and share the market. Roughly how much profit would a firm make by cutting its price by a tiny amount? Give the limit as the cut shrinks to 0.`,a:(pm-c)*(a-pm),
  ex:`It takes the whole market at almost the same margin: (${pm} − ${c}) × ${a-pm} = ${(pm-c)*(a-pm)}, twice its share. So the monopoly price is not an equilibrium.`}}]]},

{id:'3.3',t:'Electoral competition',
q:[
['electoral competition','Five voters have favourite positions 2, 9, 4, 7 and 15 on a line. Two candidates care only about winning and each voter votes for the nearer candidate. Where do both candidates stand in the Nash equilibrium?',{n:7},'Sorted: 2, 4, 7, 9, 15. The median is 7. Any other position loses to an opponent at the median.'],
['electoral competition,nash equilibrium','In Osborne’s two-candidate model of electoral competition, how many Nash equilibria are there?',{n:1},'Only the profile in which both candidates take the median position.'],
['electoral competition','In that model, is there a Nash equilibrium in which the two candidates take different positions? Answer yes or no.',YN(0),'If the positions differ, a candidate who loses or ties can move toward the other and win outright.'],
['electoral competition','If one candidate stands at the median position, what is the largest share of the votes the other can get? Give a fraction.',F(1,2),'Standing at the median too gives a tie, 1/2. Anywhere else gives less than half.']],
g:[
['electoral competition','The median voter',()=>{const n=pick([5,7,9]),v=[];while(v.length<n){const x=R(1,40);if(!v.includes(x))v.push(x)}const s=[...v].sort((a,b)=>a-b);
  return{q:`${n} voters have favourite positions ${v.join(', ')}. Two office-seeking candidates choose positions and each voter votes for the nearer one. What position do both choose in equilibrium?`,a:s[(n-1)/2],ex:`Sorted: ${s.join(', ')}. The median is ${s[(n-1)/2]}.`}}],
['electoral competition','Vote shares on a line',()=>{const x1=R(5,60),x2=x1+R(4,30);
  return{q:`Voters’ favourite positions are spread evenly over 0 to 100. Candidate 1 stands at ${x1} and candidate 2 at ${x2}; each voter votes for the nearer candidate. What percent of the vote does candidate 1 get? Give a number.`,a:(x1+x2)/2,tol:.051,
  ex:`Voters left of the midpoint (${x1} + ${x2})/2 = ${(x1+x2)/2} vote for candidate 1: ${(x1+x2)/2}%.`}}]]},

// ---- Chapter 4: Mixed strategy equilibrium ----
{id:'4.3',t:'Mixed strategy Nash equilibrium (4.1–4.3)',
q:[
['mixed strategies','In Matching Pennies, with what probability does each player choose Heads in the mixed strategy equilibrium?',F(1,2),'Each must leave the other indifferent, which needs a fifty-fifty mix.'],
['mixed strategies,coordination games','In Bach or Stravinsky?, player 1 gets 2 at (B, B) and 1 at (S, S); player 2 gets 1 at (B, B) and 2 at (S, S); both get 0 if they miss. In the mixed equilibrium, with what probability does player 1 choose B?',F(2,3),'Player 1’s mix must leave player 2 indifferent: if p is the chance of B, player 2 gets p from B and 2(1 − p) from S. So p = 2(1 − p) and p = 2/3.'],
['mixed strategies,expected payoffs','In a mixed strategy equilibrium, a player gives positive probability to two actions. How do the expected payoffs of those two actions compare? Answer equal or different.',W('equal','the same','same'),'If one paid more, the player would put all the probability on it. Unused actions pay no more than this common payoff.'],
['mixed strategies,nash equilibrium','Does every finite strategic game have a Nash equilibrium once players may randomise? Answer yes or no.',YN(1),'That is Nash’s existence theorem: every finite game has at least one mixed strategy Nash equilibrium.']],
g:[
['mixed strategies,game theory,expectation','Mixed strategy',()=>{let a=R(1,6),b=R(1,6);return{q:`If you choose Left, you win ${a} when the rival picks Left and 0 otherwise. If you choose Right, you win ${b} when the rival picks Right and 0 otherwise. With what probability must the rival pick Left to leave you indifferent? Round to two decimals.`,a:b/(a+b),tol:.011,ex:`${a}p = ${b}(1 − p) gives p = ${b}/${a+b} ≈ ${(b/(a+b)).toFixed(3)}.`}}],
['mixed strategies','The row player’s mix',()=>{let P;do P=rgame(2,2);while(ne(P).length);const m=mix2(P),rn=RN(2),cn=CN(2);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}This game has no pure equilibrium. In its mixed equilibrium, with what probability does the row player choose T? Give a fraction.`,a:F(m.pn,m.pd),
  ex:`T’s probability p must make the column player indifferent: ${P[0][0][1]}p + ${P[1][0][1]}(1 − p) = ${P[0][1][1]}p + ${P[1][1][1]}(1 − p), so p = ${fr(m.pn,m.pd)}.`}}],
['mixed strategies,expected payoffs','The equilibrium payoff',()=>{let P;do P=rgame(2,2);while(ne(P).length);const m=mix2(P),rn=RN(2),cn=CN(2),q=m.qn/m.qd,v=q*P[0][0][0]+(1-q)*P[0][1][0];
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}This game has no pure equilibrium. What is the row player’s expected payoff in its mixed equilibrium? Give a fraction or a decimal.`,a:F(m.qn*P[0][0][0]+(m.qd-m.qn)*P[0][1][0],m.qd),
  ex:`The column player chooses L with the probability q that makes the row player indifferent: q = ${fr(m.qn,m.qd)}. Then T pays ${P[0][0][0]}q + ${P[0][1][0]}(1 − q) = ${fr(m.qn*P[0][0][0]+(m.qd-m.qn)*P[0][1][0],m.qd)}, and so does B.`}}],
['expected payoffs,mixed strategies','Expected payoff of a mixed profile',()=>{const P=rgame(2,2),p=R(1,9)/10,q=R(1,9)/10,rn=RN(2),cn=CN(2),v=p*q*P[0][0][0]+p*(1-q)*P[0][1][0]+(1-p)*q*P[1][0][0]+(1-p)*(1-q)*P[1][1][0];
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}The row player chooses T with probability ${p} and the column player chooses L with probability ${q}, independently. What is the row player’s expected payoff? Give the exact decimal.`,a:{n:v,tol:.0011,show:M(+v.toFixed(4))},
  ex:`Sum each payoff times the chance of its cell: ${p}·${q}·${P[0][0][0]} + ${p}·${+(1-q).toFixed(1)}·${P[0][1][0]} + ${+(1-p).toFixed(1)}·${q}·${P[1][0][0]} + ${+(1-p).toFixed(1)}·${+(1-q).toFixed(1)}·${P[1][1][0]} = ${+v.toFixed(4)}.`}}]]},

{id:'4.4',t:'Dominated actions',
q:[
['dominated actions,mixed strategies','Against L and R, the row player’s action T pays 4 and 0, M pays 1 and 1, and B pays 0 and 4. For which probabilities <i>p</i> on T (and 1 − <i>p</i> on B) does the mix strictly dominate M? Give an open interval.',{iv:'(1/4,3/4)',show:'(1/4, 3/4)'},'The mix pays 4p against L and 4(1 − p) against R. Both exceed 1 when p > 1/4 and p < 3/4.'],
['dominated actions,mixed strategies','Is a strictly dominated action ever given positive probability in a mixed strategy equilibrium? Answer yes or no.',YN(0),'Shifting its probability to the action that dominates it would raise the player’s expected payoff against any mix of the others.'],
['dominated actions,mixed strategies','Can an action that no other pure action dominates still be strictly dominated by a mixed strategy? Answer yes or no.',YN(1),'Yes: in the problem with payoffs (4, 0), (1, 1), (0, 4), neither T nor B dominates M, but the half-half mix does.']],
g:[
['dominated actions,mixed strategies','Dominated by a mix?',()=>{const t1=R(4,9),m1=R(1,t1-1),b1=R(0,m1-1),b2=R(4,9),m2=R(1,b2-1),t2=R(0,m2-1),lo=(m1-b1)/(t1-b1),hi=(b2-m2)/(b2-t2),y=lo<hi;
  return{q:`Against L and R, the row player’s action T pays ${t1} and ${t2}, M pays ${m1} and ${m2}, and B pays ${b1} and ${b2}. Is M strictly dominated by some mix of T and B? Answer yes or no.`,a:YN(y),
  ex:`With p on T, the mix pays ${t1}p + ${b1}(1 − p) against L, which beats ${m1} when p > ${fr(m1-b1,t1-b1)}, and ${t2}p + ${b2}(1 − p) against R, which beats ${m2} when p < ${fr(b2-m2,b2-t2)}. ${y?'Some p satisfies both.':'No p satisfies both.'}`}}],
['dominated actions,mixed strategies','Which mixes dominate?',()=>{let t1,m1,b1,b2,m2,t2,lo,hi;do{t1=R(4,9);m1=R(1,t1-1);b1=R(0,m1-1);b2=R(4,9);m2=R(1,b2-1);t2=R(0,m2-1);lo=(m1-b1)/(t1-b1);hi=(b2-m2)/(b2-t2)}while(lo>=hi);
  return{q:`Against L and R, the row player’s action T pays ${t1} and ${t2}, M pays ${m1} and ${m2}, and B pays ${b1} and ${b2}. For which probabilities <i>p</i> on T (with 1 − <i>p</i> on B) does the mix strictly dominate M? Give an open interval.`,a:{iv:`(${lo},${hi})`,show:`(${fr(m1-b1,t1-b1)}, ${fr(b2-m2,b2-t2)})`},
  ex:`Against L: ${t1}p + ${b1}(1 − p) > ${m1} needs p > ${fr(m1-b1,t1-b1)}. Against R: ${t2}p + ${b2}(1 − p) > ${m2} needs p < ${fr(b2-m2,b2-t2)}.`}}]]},

{id:'4.8',t:'Illustration: reporting a crime',
q:[
['volunteers dilemma','Two people witness a crime. Each gets 4 if someone reports it and 0 if nobody does; reporting costs the reporter 1. In the symmetric mixed equilibrium, with what probability does each report? Give a fraction.',F(3,4),'A witness must be indifferent: reporting gives 4 − 1 = 3, not reporting gives 4 × (chance the other reports). So the other reports with probability 3/4.'],
['volunteers dilemma,nash equilibrium','In the reporting game with 5 witnesses, how many pure Nash equilibria are there?',{n:5},'In a pure equilibrium exactly one witness reports: if nobody did, anyone would gain by reporting; if two did, each could stop. Any one of the 5 can be the reporter.'],
['volunteers dilemma','In the symmetric mixed equilibrium of the reporting game, does the probability that nobody reports rise or fall as the number of witnesses grows?',W('rise','rises','increase','increases','goes up'),'Each witness reports with lower probability as n grows, by enough that the chance nobody reports, (c/v)^(n/(n − 1)), rises toward c/v.']],
g:[
['volunteers dilemma,mixed strategies','Each witness’s probability',()=>{const n=R(2,6),v=R(4,12),c=R(1,v-2),p=1-Math.pow(c/v,1/(n-1));
  return{q:`${n} people witness a crime. Each gets ${v} if at least one reports it and 0 otherwise; reporting costs the reporter ${c}. In the symmetric mixed equilibrium, with what probability does each person report? Round to three decimals.`,a:{n:p,tol:.0011,show:p.toFixed(3)},
  ex:`A witness is indifferent when ${v} − ${c} = ${v}(1 − (1 − p)^${n-1}), so (1 − p)^${n-1} = ${c}/${v} and p = 1 − (${c}/${v})^(1/${n-1}) ≈ ${p.toFixed(3)}.`}}],
['volunteers dilemma','Nobody reports',()=>{const n=R(2,6),v=R(4,12),c=R(1,v-2),z=Math.pow(c/v,n/(n-1));
  return{q:`${n} witnesses each get ${v} if someone reports a crime; reporting costs ${c}. In the symmetric mixed equilibrium, what is the probability that nobody reports? Round to three decimals.`,a:{n:z,tol:.0011,show:z.toFixed(3)},
  ex:`Each fails to report with probability q where q^${n-1} = ${c}/${v}. All ${n} fail with probability q^${n} = (${c}/${v})^(${n}/${n-1}) ≈ ${z.toFixed(3)}.`}}],
['volunteers dilemma,expected payoffs','A witness’s equilibrium payoff',()=>{const n=R(2,8),v=R(4,15),c=R(1,v-2);
  return{q:`${n} witnesses each get ${v} if someone reports a crime and 0 otherwise; reporting costs ${c}. What is each witness’s expected payoff in the symmetric mixed equilibrium?`,a:v-c,ex:`Each witness is indifferent, so the expected payoff equals the payoff from reporting for sure: ${v} − ${c} = ${v-c}.`}}]]},

{id:'4.10',t:'Extension: finding all mixed strategy Nash equilibria',
q:[
['mixed strategies,nash equilibrium','How many Nash equilibria, pure and mixed, does Bach or Stravinsky? have?',{n:3},'Two pure equilibria, (B, B) and (S, S), and one in which both players mix.'],
['mixed strategies,nash equilibrium','How many Nash equilibria, pure and mixed, does Matching Pennies have?',{n:1},'Only the one in which each player mixes fifty-fifty.']],
g:[
['mixed strategies,coordination games','Mixing in a stag hunt',()=>{const a=R(3,9),h=R(1,a-1);
  return{q:`Two hunters each choose Stag or Hare. Stag pays ${a} if both hunt it and 0 to a lone stag hunter; Hare pays ${h} whatever the other does. In the mixed equilibrium, with what probability does each hunt the stag? Give a fraction.`,a:F(h,a),ex:`Stag must pay as much as Hare: ${a}p = ${h}, so p = ${fr(h,a)}.`}}],
['mixed strategies,nash equilibrium','Counting all equilibria',()=>{const k=pick([0,1,2]);let P;do P=rgame(2,2);while(ne(P).length!==k);const E=ne(P),tot=k===1?1:k===2?3:1,rn=RN(2),cn=CN(2);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}How many Nash equilibria does this game have, counting mixed ones? (No player is ever indifferent between two pure actions here.)`,a:tot,
  ex:k===1?`One pure equilibrium, ${cells(E,rn,cn).show}. Here a player has a dominant action, or the best responses do not cycle, so no mixed equilibrium exists.`:k===2?`Two pure equilibria, ${cells(E,rn,cn).show}, and between them one mixed equilibrium: 3.`:'No pure equilibrium, so the best responses cycle and there is exactly one mixed equilibrium.'}}],
['mixed strategies','A mixed equilibrium of a coordination game',()=>{let P;do P=rgame(2,2);while(ne(P).length!==2);const m=mix2(P),rn=RN(2),cn=CN(2);
  return{q:`Payoffs are (row, column).${G(rn,cn,P)}Besides its two pure equilibria, this game has one equilibrium in which both players mix. In it, with what probability does the column player choose L? Give a fraction.`,a:F(m.qn,m.qd),
  ex:`The column player’s q on L must make the row player indifferent: ${P[0][0][0]}q + ${P[0][1][0]}(1 − q) = ${P[1][0][0]}q + ${P[1][1][0]}(1 − q), giving q = ${fr(m.qn,m.qd)}.`}}]]},

// ---- Chapters 5 and 6: Extensive games with perfect information ----
{id:'5.1',t:'Extensive games, strategies and outcomes (5.1–5.2)',
q:[
['extensive games,strategies','In the entry game, a challenger chooses In or Out, and if In, the incumbent chooses Acquiesce or Fight. How many strategies does the incumbent have?',{n:2},'The incumbent moves at one history (after In) with two actions.'],
['extensive games,strategies','In an extensive game, must a player’s strategy say what they would do at histories that the strategy itself prevents from being reached? Answer yes or no.',YN(1),'A strategy is a complete plan: it specifies an action at every history after which the player moves.'],
['extensive games,strategies','Player 1 chooses L or R. After L, player 2 chooses a or b; after R, player 2 chooses c or d. Payoffs (player 1, player 2): La (2, 1), Lb (0, 0), Rc (1, 2), Rd (3, 0). Player 1 plays R and player 2’s strategy is “b after L, c after R”. What is player 1’s payoff?',{n:1},'The outcome is the terminal history R then c, which pays player 1 1.']],
g:[
['strategies,extensive games','Counting a follower’s strategies',()=>{const a=R(2,4),b=R(2,3);
  return{q:`Player 1 chooses one of ${a} actions. Player 2 sees it and then chooses one of ${b} actions. How many strategies does player 2 have?`,a:b**a,ex:`Player 2 moves after each of player 1’s ${a} actions and needs a choice at each: ${b}^${a} = ${b**a}.`}}],
['extensive games','Counting terminal histories',()=>{const a=R(2,4),b=R(2,4),c=R(2,3);
  return{q:`Player 1 chooses one of ${a} actions, then player 2 one of ${b}, then player 1 again one of ${c}. Every sequence ends the game after player 1’s second move. How many terminal histories are there?`,a:a*b*c,ex:`${a} × ${b} × ${c} = ${a*b*c} sequences.`}}],
['strategies,extensive games','Counting a first mover’s strategies',()=>{const a=R(2,3),b=R(2,3),c=R(2,3);
  return{q:`Player 1 chooses one of ${a} actions, then player 2 one of ${b}, then player 1 again one of ${c}, after which the game ends. How many strategies does player 1 have?`,a:a*c**(a*b),
  ex:`Player 1 chooses at the start (${a} ways) and at each of the ${a*b} histories where she moves second (${c} ways each): ${a} × ${c}^${a*b} = ${a*c**(a*b)}.`}}]]},

{id:'5.3',t:'Nash equilibrium in extensive games',
q:[
['extensive games,nash equilibrium','In the entry game, Out gives (challenger, incumbent) (1, 2), In then Acquiesce gives (2, 1), and In then Fight gives (0, 0). How many pure Nash equilibria does it have?',{n:2},'(In, Acquiesce) and (Out, Fight). Against Fight, Out is best; and given Out, the incumbent’s choice does not affect its payoff.'],
['credible threats,nash equilibrium','In that entry game, one Nash equilibrium rests on a threat the incumbent would not carry out. What is the incumbent’s action in it?',W('fight'),'In (Out, Fight), if the challenger did enter, fighting would give the incumbent 0 instead of 1. The threat keeps the challenger out only because it is never tested.'],
['nash equilibrium,extensive games','In a Nash equilibrium of an extensive game, must each player’s strategy be optimal at histories that are not reached? Answer yes or no.',YN(0),'Nash equilibrium checks strategies only against each other as whole plans, so choices off the equilibrium path are unconstrained. Subgame perfection fixes this.']],
g:[
['nash equilibrium,extensive games','Equilibria of an entry game',()=>{let o,a,f,N;for(;;){o=[R(0,4),R(0,4)];a=[R(0,4),R(0,4)];f=[R(0,4),R(0,4)];
    if(o[0]===a[0]||o[0]===f[0]||a[1]===f[1])continue;const P=[[a,f],[o,o]];N=0;
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){const u=P[i][j];if(u[0]>=P[1-i][j][0]&&u[1]>=P[i][1-j][1])N++}break}
  return{q:`A challenger chooses In or Out; after In, the incumbent chooses A or F. Payoffs (challenger, incumbent): Out ${'('+M(o[0])+', '+M(o[1])+')'}, In then A (${a[0]}, ${a[1]}), In then F (${f[0]}, ${f[1]}). How many pure Nash equilibria (pairs of strategies) does the game have?`,a:N,
  ex:`Write the strategic form: rows In, Out; columns A, F. In: (${a}) and (${f}); Out: (${o}) in both columns. Checking the four cells gives ${N}.`.replace(/\((\d),(\d)\)/g,'($1, $2)')}}],
['strategies,nash equilibrium','The strategic form of a tree',()=>{const a=R(2,4),b=R(2,3);
  return{q:`Player 1 chooses one of ${a} actions; player 2 sees it and chooses one of ${b} actions; the game ends. How many cells does the strategic form of this game have?`,a:a*b**a,ex:`Player 1 has ${a} strategies and player 2 has ${b}^${a} = ${b**a}, so ${a*b**a} cells.`}}]]},

{id:'5.4',t:'Subgame perfect equilibrium',
q:[
['credible threats,subgame perfection','Burning your own bridge removes your option to retreat. Which of your threats or promises does that make credible: that you will fight, or that you will retreat? Answer fight or retreat.',W('fight'),'With retreat gone, fighting is your only move, so your rival must expect it. Removing your own options can change what others do.','gam-1nca4tf'],
['subgame perfection','In the entry game (a challenger chooses In or Out; after In, the incumbent chooses Acquiesce or Fight), how many subgames are there, counting the whole game?',{n:2},'One subgame follows each history that is not terminal: the empty history (the whole game) and the history In.'],
['subgame perfection,nash equilibrium','Is every subgame perfect equilibrium a Nash equilibrium? Answer yes or no.',YN(1),'It induces a Nash equilibrium in every subgame, including the whole game.'],
['subgame perfection,nash equilibrium','Is every Nash equilibrium of an extensive game subgame perfect? Answer yes or no.',YN(0),'In the entry game, (Out, Fight) is a Nash equilibrium but not subgame perfect: after In, Fight is not optimal.']],
g:[
['subgame perfection','Counting subgames',()=>{const a=R(2,5);
  return{q:`Player 1 chooses one of ${a} actions; player 2 sees it and chooses Yes or No, which ends the game. How many subgames does the game have, counting the whole game?`,a:a+1,ex:`One for the start and one after each of player 1’s ${a} actions: ${a+1}.`}}],
['subgame perfection,credible threats','The subgame perfect entry game',()=>{let o,a,f;do{o=[R(0,5),R(0,5)];a=[R(0,5),R(0,5)];f=[R(0,5),R(0,5)]}while(a[1]===f[1]||o[0]===(a[1]>f[1]?a:f)[0]);const r=a[1]>f[1]?a:f,inn=r[0]>o[0];
  return{q:`A challenger chooses In or Out; after In, the incumbent chooses A or F. Payoffs (challenger, incumbent): Out (${o[0]}, ${o[1]}), In then A (${a[0]}, ${a[1]}), In then F (${f[0]}, ${f[1]}). What is the challenger’s payoff in the subgame perfect equilibrium?`,a:inn?r[0]:o[0],
  ex:`After In, the incumbent chooses ${a[1]>f[1]?'A':'F'} (${r[1]} > ${(a[1]>f[1]?f:a)[1]}). Expecting that, the challenger compares ${r[0]} from In with ${o[0]} from Out and chooses ${inn?'In':'Out'}.`}}]]},

{id:'5.5',t:'Backward induction',
q:[
['backward induction,subgame perfection','In a finite game of perfect information in which no player is indifferent between any two terminal histories, how many subgame perfect equilibria are there?',{n:1},'Backward induction picks a unique optimal action at every history, so it gives exactly one subgame perfect equilibrium.'],
['backward induction','Can backward induction be applied directly to a game with an infinite horizon, in which histories can go on without end? Answer yes or no.',YN(0),'Backward induction starts from the last moves, and such a game has none. Subgame perfect equilibrium still makes sense there; it just has to be found another way.'],
['backward induction','A centipede game: at each of four turns, alternating between players 1 and 2, the mover can Take or Pass. Taking at turn <i>t</i> gives the mover <i>t</i> + 1 and the other <i>t</i> − 1; if everyone passes, both get 4. What is player 2’s payoff in the subgame perfect equilibrium?',{n:0},'At turn 4, taking (5) beats passing (4). At turn 3, taking (4) beats passing and being taken from (3); and so on back to turn 1, where player 1 takes: (2, 0).']],
g:[
['backward induction','Three moves deep',()=>{const H=['L','R'],h2=['l','r'],h3=['a','b'];let T,v;for(;;){T={};for(const x of H)for(const y of h2)for(const z of h3)T[x+y+z]=[R(0,9),R(0,9)];let ok=1;const best2={};
    for(const x of H){const c={};for(const y of h2){const A=T[x+y+'a'],B=T[x+y+'b'];if(A[0]===B[0])ok=0;c[y]=A[0]>B[0]?A:B}if(c.l[1]===c.r[1])ok=0;best2[x]=c.l[1]>c.r[1]?c.l:c.r}
    if(best2.L[0]===best2.R[0])ok=0;if(ok){v=best2.L[0]>best2.R[0]?best2.L:best2.R;break}}
  return{q:`Player 1 chooses L or R; player 2 sees it and chooses l or r; player 1 sees both and chooses a or b. Payoffs (player 1, player 2):<br>${TREE(Object.entries(T))}<br>What is player 1’s payoff in the subgame perfect equilibrium?`,a:v[0],
  ex:`Work backwards: at each of player 1’s last moves pick the better of a and b for her; then at each of player 2’s moves pick what is better for player 2 given that; then player 1’s first move. The path ends at (${v[0]}, ${v[1]}).`}}],
['backward induction','A follower’s choice',()=>{let T,v;for(;;){T={};for(const x of['A','B','C'])for(const y of['l','r'])T[x+y]=[R(0,9),R(0,9)];let ok=1;const c={};for(const x of['A','B','C']){if(T[x+'l'][1]===T[x+'r'][1])ok=0;c[x]=T[x+'l'][1]>T[x+'r'][1]?T[x+'l']:T[x+'r']}
    const s=Object.values(c).map(t=>t[0]);if(new Set(s).size<3)ok=0;if(ok){v=Object.values(c).reduce((a,b)=>b[0]>a[0]?b:a);break}}
  return{q:`Player 1 chooses A, B or C; player 2 sees it and chooses l or r. Payoffs (player 1, player 2):<br>${TREE(Object.entries(T))}<br>What is player 2’s payoff in the subgame perfect equilibrium?`,a:v[1],
  ex:`Player 2’s choice after each action: ${['A','B','C'].map(x=>x+' → '+(T[x+'l'][1]>T[x+'r'][1]?'l':'r')).join(', ')}. Player 1 picks the action whose result pays her most, which ends at (${v[0]}, ${v[1]}).`}}]]},

{id:'6.1',t:'The ultimatum game, the holdup game, and agenda control',
q:[
['ultimatum game,subgame perfection','In the ultimatum game, player 1 proposes how to split $10 (any amount, finely divisible) and player 2 accepts or rejects; rejection leaves both with nothing. How much does player 1 offer player 2 in the subgame perfect equilibrium?',{n:0},'Player 2 accepts any offer, since something (even 0, when indifferent) is no worse than nothing; in the subgame perfect equilibrium player 1 offers 0 and it is accepted.'],
['ultimatum game','In experiments, many responders reject small positive offers in the ultimatum game. Does subgame perfect equilibrium predict that they accept or reject them?',W('accept','accepts'),'Any positive amount beats nothing, so the theory predicts acceptance. The rejections suggest that people care about more than their own money.'],
['holdup game,backward induction','In the holdup game, person 2 first chooses effort (low, which costs 0, or high, which costs 3 and makes the pie 20 instead of 12); then person 1 proposes a split that person 2 accepts or rejects. If person 2 chose high effort, what would her payoff be, given the subgame perfect play that follows?',{n:-3,show:'−3'},'In the ultimatum stage person 1 offers 0, whatever the pie. So high effort leaves person 2 with 0 − 3 = −3, and she chooses low effort.']],
g:[
['holdup game,backward induction','Holdup',()=>{const cL=R(5,15),cH=cL+R(4,15),e=R(1,cH-cL-1);
  return{q:`Person 2 chooses low effort (cost 0, pie ${cL}) or high effort (cost ${e}, pie ${cH}). Then person 1 proposes how to divide the pie (finely divisible) and person 2 accepts or rejects; rejection gives both nothing. What does person 1 get in the subgame perfect equilibrium?`,a:cL,
  ex:`Whatever the pie, person 1 offers 0 and person 2 accepts. So high effort would give person 2 −${e} and low effort 0: she chooses low, and person 1 keeps the pie of ${cL}. The surplus ${cH-cL} − ${e} from high effort is lost.`}}],
['agenda control','Agenda control',()=>{const m=R(10,40),q=m+R(5,45);
  return{q:`Policies are numbers. A committee chair, whose favourite policy is 0, proposes a policy; the median committee member, whose favourite is ${m}, accepts it if it is at least as close to ${m} as the status quo ${q}, and otherwise the status quo stays. What does the chair propose in the subgame perfect equilibrium?`,a:Math.max(0,2*m-q),
  ex:`The median accepts any x with |x − ${m}| ≤ ${q-m}, that is x from ${2*m-q} to ${q}. The chair wants the lowest acceptable policy: ${Math.max(0,2*m-q)}${2*m-q<0?' (her own favourite is acceptable)':''}.`}}],
['ultimatum game,subgame perfection','A discrete ultimatum game',()=>{const n=R(5,20);
  return{q:`Player 1 proposes how to split ${n} indivisible coins; player 2 accepts or rejects, and rejection leaves both with nothing. In a subgame perfect equilibrium in which player 2 rejects an offer of 0 coins (being indifferent), how many coins does player 1 keep?`,a:n-1,
  ex:`Player 2 accepts every positive offer. If she rejects 0, player 1’s best acceptable offer is 1 coin, keeping ${n-1}. (The other subgame perfect equilibrium has player 2 accept 0, and player 1 keeps all ${n}.)`}}]]},

{id:'6.2',t:'Stackelberg’s model of duopoly',
q:[
['stackelberg,cournot','In Stackelberg’s duopoly with linear demand and equal unit costs, is the leader’s profit higher or lower than a Cournot duopolist’s?',W('higher','more','greater'),'Committing first lets the leader take a bigger share: profit (α − c)²/8 against (α − c)²/9 in Cournot.'],
['stackelberg,backward induction','In Stackelberg’s duopoly with linear demand and equal unit costs, is the follower’s output higher or lower than a Cournot duopolist’s? Answer higher or lower.',W('lower','less','smaller'),'Solving backwards, the leader expands to (α − c)/2, knowing the follower will cut back; the follower’s best response is (α − c)/4, below the Cournot (α − c)/3.']],
g:[
['stackelberg','Leader’s output',()=>{const c=R(1,10),a=c+4*R(3,15);
  return{q:`Firm 1 chooses its output first; firm 2 sees it and then chooses. Inverse demand is <i>P</i> = ${a} − <i>Q</i> and both have unit cost ${c}. How much does firm 1 produce in the subgame perfect equilibrium?`,a:(a-c)/2,
  ex:`Firm 2’s best response is q₂ = (${a-c} − q₁)/2. Firm 1 then maximises q₁(${a} − q₁ − (${a-c} − q₁)/2 − ${c}) = q₁(${a-c} − q₁)/2, so q₁ = ${a-c}/2 = ${(a-c)/2}.`}}],
['stackelberg,best responses','Follower’s output',()=>{const c=R(1,10),a=c+4*R(3,15);
  return{q:`In a Stackelberg duopoly, inverse demand is <i>P</i> = ${a} − <i>Q</i> and both firms have unit cost ${c}. How much does the follower produce in the subgame perfect equilibrium?`,a:(a-c)/4,ex:`The leader produces ${(a-c)/2}; the follower’s best response is (${a-c} − ${(a-c)/2})/2 = ${(a-c)/4}.`}}],
['stackelberg','Stackelberg price',()=>{const c=R(1,10),a=c+4*R(3,15);
  return{q:`In a Stackelberg duopoly, inverse demand is <i>P</i> = ${a} − <i>Q</i> and both firms have unit cost ${c}. What is the market price in the subgame perfect equilibrium?`,a:(a+3*c)/4,ex:`Outputs ${(a-c)/2} and ${(a-c)/4} make Q = ${3*(a-c)/4}, so P = ${a} − ${3*(a-c)/4} = ${(a+3*c)/4}.`}}],
['stackelberg','Leader’s profit',()=>{const c=R(1,10),a=c+4*R(2,10);
  return{q:`In a Stackelberg duopoly, inverse demand is <i>P</i> = ${a} − <i>Q</i> and both firms have unit cost ${c}. What is the leader’s profit in the subgame perfect equilibrium?`,a:(a-c)**2/8,ex:`q₁ = ${(a-c)/2} and P − c = ${(a-c)/4}, so profit = ${(a-c)/2} × ${(a-c)/4} = ${(a-c)**2/8}.`}}]]},

// ---- Chapter 14: Repeated games: the Prisoner's Dilemma ----
{id:'14.2',t:'Preferences: discounting (14.1–14.3)',
q:[
['discounting','A player receives 1 in every period forever and discounts by δ = 0.9 per period. What is the discounted sum of the stream (the first payment undiscounted)?',{n:10},'1 + 0.9 + 0.9² + … = 1/(1 − 0.9) = 10.'],
['discounting,repeated games','Osborne compares streams by their discounted average, (1 − δ) times the discounted sum. What is the discounted average of a constant stream of 3 per period?',{n:3},'The discounted sum is 3/(1 − δ), so the average is 3, whatever δ is.']],
g:[
['discounting','A discounted perpetuity',()=>{const x=R(1,9),d=pick([.5,.6,.75,.8,.9,.95]);
  return{q:`A stream pays ${x} in every period forever, starting now. With discount factor δ = ${d}, what is its discounted sum?`,a:{n:x/(1-d),tol:.011,show:M(+(x/(1-d)).toFixed(2))},ex:`${x}(1 + δ + δ² + …) = ${x}/(1 − ${d}) = ${+(x/(1-d)).toFixed(2)}.`}}],
['discounting','A finite discounted sum',()=>{const x=R(1,9),d=pick([.5,.8,.9]),T=R(2,5),v=x*(1-d**T)/(1-d);
  return{q:`A stream pays ${x} in each of the first ${T} periods (starting now) and nothing after. With δ = ${d}, what is its discounted sum? Round to two decimals.`,a:D(v),ex:`${x}(1 + δ + … + δ^${T-1}) = ${x}(1 − ${d}^${T})/(1 − ${d}) ≈ ${v.toFixed(2)}.`}}],
['discounting,repeated games','Comparing two streams',()=>{let d,a,b,c,s1,s2;do{d=pick([.5,.6,.8,.9]);a=R(3,8);b=R(1,a-1);c=R(b+1,a);s1=a+d*b/(1-d);s2=c/(1-d)}while(Math.abs(s1-s2)<.05);const y=s1>s2;
  return{q:`With δ = ${d}, which stream has the larger discounted sum: the first pays ${a} now and then ${b} in every later period; the second pays ${c} in every period. Answer first or second.`,a:W(y?'first':'second'),
  ex:`First: ${a} + ${d}·${b}/(1 − ${d}) = ${+s1.toFixed(3)}. Second: ${c}/(1 − ${d}) = ${+s2.toFixed(3)}.`}}]]},

{id:'14.4',t:'Finitely repeated Prisoner’s Dilemma',
q:[
['finitely repeated games,backward induction','The Prisoner’s Dilemma is played 10 times and both players know when it ends. In the subgame perfect equilibrium, what does each player do in the last period? Answer cooperate or defect.',CD('D'),'Nothing follows the last period, so it is a one-shot Prisoner’s Dilemma, where defecting dominates.'],
['finitely repeated games,backward induction','In that 10-period game, in how many periods do the players both cooperate in a subgame perfect equilibrium?',{n:0},'Since the last period is fixed at mutual defection whatever happened before, the second-to-last is in effect one-shot too, and so on back: they defect every period.'],
['finitely repeated games,nash equilibrium','In every Nash equilibrium (not only the subgame perfect ones) of the finitely repeated Prisoner’s Dilemma, what is the outcome in each period? Answer cooperate or defect.',CD('D'),'Osborne shows that every Nash equilibrium outcome of the finitely repeated game has both players defecting in every period.']],
g:[
['finitely repeated games,repeated games','Total payoff in the finite game',()=>{const r=R(3,6),p=R(1,r-1),T=R(3,12);
  return{q:`A Prisoner’s Dilemma in which mutual cooperation pays each player ${r} and mutual defection pays each ${p} is played ${T} times, with a known last period. What is each player’s total (undiscounted) payoff in the subgame perfect equilibrium?`,a:T*p,ex:`Backward induction gives defection in every period, so each gets ${p} × ${T} = ${T*p}, though ${T*r} was possible.`}}],
['finitely repeated games','What cooperation would have given',()=>{const r=R(3,6),p=R(1,r-1),T=R(3,12);
  return{q:`In a Prisoner’s Dilemma repeated ${T} times, mutual cooperation pays ${r} each per period and mutual defection ${p}. How much more would each player get in total if they cooperated in every period instead of following the subgame perfect equilibrium?`,a:T*(r-p),ex:`The equilibrium has defection every period, ${p} a period; cooperation gives ${r}: ${T} × (${r} − ${p}) = ${T*(r-p)}.`}}]]},

{id:'14.6',t:'Strategies in an infinitely repeated Prisoner’s Dilemma (14.5–14.6)',
q:[
['tit for tat','What does tit for tat play in the first period? Answer cooperate or defect.',CD('C'),'Tit for tat starts by cooperating and then copies the other player’s previous action.'],
['grim trigger','The grim trigger strategy can be drawn as a machine with states. How many states does it need?',{n:2},'One state in which it cooperates, and one, entered for ever after the other player first defects, in which it defects.']],
g:[
['tit for tat','Tit for tat in action',()=>{const s=[...Array(5)].map(()=>pick(['C','D'])),k=R(2,6),a=s[k-2];
  return{q:`Player 1 uses tit for tat. Player 2 plays ${s.join(', ')} in periods 1 to 5. What does player 1 play in period ${k}? Answer C or D.`,a:CD(a),ex:`Tit for tat plays in period ${k} what player 2 played in period ${k-1}: ${a}.`}}],
['grim trigger','Grim trigger in action',()=>{const s=[...Array(5)].map(()=>R(0,2)?'C':'D'),k=R(2,6),a=s.slice(0,k-1).includes('D')?'D':'C';
  return{q:`Player 1 uses the grim trigger strategy (cooperate until player 2 defects, then defect for ever). Player 2 plays ${s.join(', ')} in periods 1 to 5. What does player 1 play in period ${k}? Answer C or D.`,a:CD(a),
  ex:a==='D'?`Player 2 defected in period ${s.indexOf('D')+1}, before period ${k}, so player 1 defects from then on.`:`Player 2 has not defected in periods 1 to ${k-1}, so player 1 still cooperates.`}}],
['tit for tat,grim trigger','Counting cooperation',()=>{const s=[...Array(6)].map(()=>R(0,2)?'C':'D'),g=R(0,1);let n=0;for(let k=1;k<=7;k++){const a=k===1?'C':g?s[k-2]:s.slice(0,k-1).includes('D')?'D':'C';if(a==='C')n++}
  return{q:`Player 1 uses ${g?'tit for tat':'the grim trigger strategy'}. Player 2 plays ${s.join(', ')} in periods 1 to 6. In how many of periods 1 to 7 does player 1 cooperate?`,a:n,
  ex:g?'Tit for tat cooperates in period 1 and then in each period after player 2 cooperated.':'Grim trigger cooperates until the period after player 2’s first defection, and defects from then on.'}}]]},

{id:'14.7',t:'Some Nash equilibria of an infinitely repeated Prisoner’s Dilemma (14.7–14.8)',
q:[
['repeated games,discounting','Is cooperation in a repeated Prisoner’s Dilemma easier to sustain when players value the future highly or when they value it little? Answer highly or little.',W('highly','high','highly value','a lot'),'A patient player loses more from future punishment, so the gain from defecting now is less tempting. With a known last round, backward induction can unravel cooperation.','gam-1ac39y5'],
['grim trigger,discounting','In Osborne’s Prisoner’s Dilemma, (C, C) gives 2 each, (D, D) gives 1 each, and a defector against a cooperator gets 3 (the cooperator 0). What is the smallest discount factor δ for which the grim trigger strategies form a Nash equilibrium? Give a fraction.',F(1,2),'Cooperating forever gives 2/(1 − δ); defecting gives 3 now and 1 a period after: 3 + δ/(1 − δ). Cooperation is no worse when δ ≥ (3 − 2)/(3 − 1) = 1/2.']],
g:[
['grim trigger,discounting','The threshold for grim trigger',()=>{const p=R(1,3),r=p+R(1,4),t=r+R(1,5);
  return{q:`In a Prisoner’s Dilemma, mutual cooperation pays ${r} each, mutual defection ${p} each, and a defector against a cooperator gets ${t}. What is the smallest δ for which both players’ using grim trigger is a Nash equilibrium of the infinitely repeated game? Give a fraction.`,a:F(t-r,t-p),
  ex:`Cooperate: ${r}/(1 − δ). Best deviation: ${t} now, then ${p} forever: ${t} + δ·${p}/(1 − δ). Cooperation is no worse when ${r} ≥ (1 − δ)${t} + δ·${p}, i.e. δ ≥ (${t} − ${r})/(${t} − ${p}) = ${fr(t-r,t-p)}.`}}],
['grim trigger,repeated games','Is grim trigger an equilibrium?',()=>{let p,r,t,d,th;do{p=R(0,3);r=p+R(1,4);t=r+R(1,5);d=pick([.3,.4,.5,.6,.7,.8,.9]);th=(t-r)/(t-p)}while(Math.abs(d-th)<.02);
  return{q:`In a Prisoner’s Dilemma, mutual cooperation pays ${r} each, mutual defection ${p}, and a lone defector gets ${t}. With δ = ${d}, is the pair of grim trigger strategies a Nash equilibrium of the infinitely repeated game? Answer yes or no.`,a:YN(d>=th),
  ex:`It is when δ ≥ (${t} − ${r})/(${t} − ${p}) = ${fr(t-r,t-p)} ≈ ${th.toFixed(3)}. Here δ = ${d}, so ${d>=th?'yes':'no'}.`}}],
['grim trigger,discounting','The value of defecting',()=>{const p=R(1,3),t=p+R(3,6),d=pick([.5,.6,.75,.8,.9]),v=t+d*p/(1-d);
  return{q:`Against grim trigger, a player defects in every period from now on, getting ${t} now and ${p} in each later period. With δ = ${d}, what is the discounted sum of that stream? Round to two decimals.`,a:D(v),ex:`${t} + ${d} × ${p}/(1 − ${d}) = ${v.toFixed(2)}.`}}]]},

{id:'14.9',t:'Subgame perfect equilibria and the one-deviation property (14.9–14.11)',
q:[
['one-deviation property,subgame perfection','By the one-deviation property, to check that a strategy profile of an infinitely repeated game with discounting is subgame perfect, is it enough to check deviations in a single period (conforming afterwards) after every history? Answer yes or no.',YN(1),'With discounting, if some deviation is profitable, a deviation in just one period is profitable too, so these checks suffice.'],
['subgame perfection,repeated games','Is the strategy pair in which both players defect after every history a subgame perfect equilibrium of the infinitely repeated Prisoner’s Dilemma? Answer yes or no.',YN(1),'Whatever has happened, defecting is the best reply to an opponent who always defects, now and later.'],
['folk theorem,repeated games','When players are patient enough (δ close to 1), can every feasible pair of discounted average payoffs that gives each player more than mutual defection be supported by a subgame perfect equilibrium of the infinitely repeated Prisoner’s Dilemma? Answer yes or no.',YN(1),'That is the folk theorem for the Prisoner’s Dilemma: repetition supports a huge range of outcomes, cooperation among them.']],
g:[
['limited punishment,one-deviation property','Is a short punishment enough?',()=>{let p,r,t,d,k,g,l;do{p=R(0,2);r=p+R(1,3);t=r+R(1,4);d=pick([.5,.6,.7,.8,.9]);k=R(1,4);g=t-r;l=0;for(let i=1;i<=k;i++)l+=(r-p)*d**i}while(Math.abs(g-l)<.05);
  return{q:`Both players use a limited punishment strategy: cooperate, but after the other defects, defect for ${k} period${k>1?'s':''} and then return to cooperating. Mutual cooperation pays ${r}, mutual defection ${p}, a lone defector ${t}. With δ = ${d}, would a player gain by defecting once and then defecting through the ${k}-period punishment? Answer yes or no.`,a:YN(g>l),
  ex:`The gain now is ${t} − ${r} = ${g}. The loss is (${r} − ${p}) in each of the next ${k} periods: ${r-p}(δ${k>1?' + … + δ^'+k:''}) ≈ ${l.toFixed(3)}. ${g>l?'The gain is larger, so the punishment is too short.':'The loss is larger, so the deviation does not pay.'}`}}],
['one-deviation property,subgame perfection','A one-period deviation during punishment',()=>{const p=R(1,3),s=R(0,p-1),d=pick([.5,.8,.9]);
  return{q:`In the punishment phase of a strategy profile, both players defect in every period forever. Mutual defection pays ${p}; cooperating against a defector pays ${s}. With δ = ${d}, how much does a player gain (a negative number if she loses) by cooperating for one period and then defecting forever?`,a:s-p,
  ex:`Only the deviation period differs: she gets ${s} instead of ${p}, a change of ${s-p}. No one-period deviation pays here, so the punishment phase passes the one-deviation test.`}}]]});

// ---- Final exam: the same ideas in other forms ----
const FIN={q:[
['nash equilibrium,dominated actions','A game in which every player has a strictly dominant action: how many Nash equilibria (pure or mixed) can it have?',{n:1},'Each player must use the dominant action, since any other action, or any mix giving it less than full weight, does strictly worse against everything.'],
['subgame perfection,credible threats','A parent threatens to cancel a holiday for everyone if a child misbehaves, though cancelling would hurt the parent too. In the subgame perfect equilibrium of this sequential game, does the threat deter the child? Answer yes or no.',YN(0),'After misbehaviour, cancelling is worse for the parent than going, so in a subgame perfect equilibrium the parent goes. The child, foreseeing this, is not deterred: the threat is not credible.'],
['folk theorem,finitely repeated games','Which kind of repetition of the Prisoner’s Dilemma can support cooperation in a subgame perfect equilibrium: a known finite number of periods, or an indefinite (infinite, discounted) horizon? Answer finite or infinite.',W('infinite','indefinite','infinitely','an indefinite horizon'),'With a known end, backward induction unravels cooperation; with no last period there is always a future to lose.'],
['bertrand,cournot','Three firms with equal unit cost 15 compete in prices for a homogeneous good. What price do they charge in equilibrium?',{n:15},'As in Bertrand duopoly, any price above cost is undercut, so price equals unit cost: the number of firms does not matter once there are two.'],
['mixed strategies,expected payoffs','The column player chooses L with probability 1/3 and R with probability 2/3. Against L and R, the row player’s action T pays 6 and 0, and B pays 1 and 3. Which action is her best response? Answer T or B.',W('B'),'T pays 6·(1/3) + 0 = 2; B pays 1/3 + 3·(2/3) = 7/3. B is better.'],
['electoral competition','Forty percent of voters have favourite position 1, twenty-five percent position 4, and thirty-five percent position 9. Two candidates seek only to win. Where do they both stand in equilibrium?',{n:4},'The median voter: positions 1 hold 40%, so the 50% mark falls among those at 4.'],
['volunteers dilemma','In the symmetric mixed equilibrium of the reporting game with 3 witnesses, each reports with probability 1/2. What is the ratio of the cost of reporting to the benefit of the crime being reported? Give a fraction.',F(1,4),'Indifference: (1 − p)^(n − 1) = c/v, so c/v = (1/2)² = 1/4.']],
g:[
['mixed strategies','The column player’s mix in a cycle',()=>{let P;do P=rgame(2,2);while(ne(P).length);const m=mix2(P),rn=['Up','Down'],cn=['Left','Right'];
  return{q:`Payoffs are (player 1, player 2).${G(rn,cn,P)}Player 1 chooses Up or Down, player 2 Left or Right. In the unique equilibrium, what probability does player 2 put on Left? Give a fraction.`,a:F(m.qn,m.qd),
  ex:`No cell is stable, so both mix. Player 2’s probability q on Left makes player 1 indifferent between Up and Down: q = ${fr(m.qn,m.qd)}.`}}],
['dominated actions,mixed strategies,nash equilibrium','Removing a row dominated by a mix',()=>{let t1,t2,b1,b2,m1,m2,c,Q;for(;;){t1=R(5,9);b2=R(5,9);t2=R(0,2);b1=R(0,2);m1=R(b1+1,t1-1);m2=R(t2+1,b2-1);
    if(!((m1-b1)/(t1-b1)<(b2-m2)/(b2-t2)))continue;c=[[R(0,5),R(0,5)],[R(0,5),R(0,5)]];Q=[[[t1,c[0][0]],[t2,c[0][1]]],[[b1,c[1][0]],[b2,c[1][1]]]];if(c[0][0]!==c[0][1]&&c[1][0]!==c[1][1]&&!ne(Q).length)break}
  const P=[Q[0],[[m1,R(0,5)],[m2,R(0,5)]],Q[1]],m=mix2(Q);
  return{q:`Payoffs are (row, column).${G(['T','M','B'],['L','R'],P)}First show that M is never used (it is strictly dominated by a mix of T and B). Then, in the game’s equilibrium, with what probability does the row player choose T? Give a fraction.`,a:F(m.pn,m.pd),
  ex:`A mix of T and B beats M against both columns, so M gets probability 0. The remaining 2×2 game has no pure equilibrium; T’s probability p makes the column player indifferent: p = ${fr(m.pn,m.pd)}.`}}],
['cournot','Cournot with a steeper demand',()=>{const n=R(2,4),b=R(2,3),c=R(1,10),a=c+b*(n+1)*R(2,8);
  return{q:`${n} firms with unit cost ${c} choose outputs; the price is ${a} − ${b}<i>Q</i>, where <i>Q</i> is total output. What does each firm produce in the Nash equilibrium?`,a:(a-c)/(b*(n+1)),
  ex:`Firm i’s first-order condition: ${a} − ${b}Q − ${b}q_i − ${c} = 0. With n equal firms, ${a-c} = ${b}(n + 1)q, so q = ${a-c}/${b*(n+1)} = ${(a-c)/(b*(n+1))}.`}}],
['cournot,best responses','Cournot with unequal costs',()=>{let a,c1,c2;do{c1=R(5,25);c2=R(5,25);a=R(60,150)}while((a-2*c1+c2)%3||(a-2*c2+c1)%3||c1===c2);const q1=(a-2*c1+c2)/3,q2=(a-2*c2+c1)/3;
  return{q:`Two firms choose outputs. The price is ${a} − <i>Q</i>. Firm 1’s unit cost is ${c1} and firm 2’s is ${c2}. Find the equilibrium price.`,a:a-q1-q2,
  ex:`Best responses q₁ = (${a-c1} − q₂)/2 and q₂ = (${a-c2} − q₁)/2 give q₁ = ${q1}, q₂ = ${q2}, so the price is ${a} − ${q1+q2} = ${a-q1-q2}.`}}],
['bertrand','A merger in a Bertrand market',()=>{const c=R(2,30),a=c+2*R(10,40);
  return{q:`Two price-setting firms with unit cost ${c} sell a homogeneous good with demand <i>Q</i> = ${a} − <i>P</i>. If they merged into a single monopoly, by how much would the price rise above its competitive Bertrand level?`,a:(a+c)/2-c,
  ex:`Bertrand duopolists price at ${c}. A monopolist maximises (P − ${c})(${a} − P), choosing P = ${(a+c)/2}: a rise of ${(a-c)/2}.`}}],
['stackelberg,cournot','Stackelberg against Cournot output',()=>{const c=R(1,10),a=c+12*R(1,8);
  return{q:`Inverse demand is <i>P</i> = ${a} − <i>Q</i> and two firms have unit cost ${c}. How much larger is total output when one firm moves first (Stackelberg) than when they move together (Cournot)?`,a:(a-c)/12,
  ex:`Cournot: 2(${a-c})/3 = ${2*(a-c)/3}. Stackelberg: ${(a-c)/2} + ${(a-c)/4} = ${3*(a-c)/4}. The difference is ${(a-c)/12}.`}}],
['stackelberg,backward induction','A leader with a cost advantage',()=>{let a,c1,c2;do{a=R(60,150);c1=R(5,20);c2=R(c1,30)}while((a-2*c1+c2)%2||a-3*c2+2*c1<=0);const q1=(a-2*c1+c2)/2;
  return{q:`Firm 1 (unit cost ${c1}) chooses its output first; firm 2 (unit cost ${c2}) sees it and responds. The price is ${a} − <i>Q</i>. How much does firm 1 produce?`,a:q1,
  ex:`Firm 2 responds with q₂ = (${a-c2} − q₁)/2. Firm 1 maximises q₁(${a} − q₁ − q₂ − ${c1}) = q₁(${a-2*c1+c2} − q₁)/2, so q₁ = ${q1}.`}}],
['backward induction,subgame perfection','Three players in turn',()=>{let T,v;for(;;){T={};for(const x of['L','R'])for(const y of['l','r'])for(const z of['a','b'])T[x+y+z]=[R(0,9),R(0,9),R(0,9)];let ok=1;const b2={};
    for(const x of['L','R']){const c={};for(const y of['l','r']){const A=T[x+y+'a'],B=T[x+y+'b'];if(A[2]===B[2])ok=0;c[y]=A[2]>B[2]?A:B}if(c.l[1]===c.r[1])ok=0;b2[x]=c.l[1]>c.r[1]?c.l:c.r}
    if(b2.L[0]===b2.R[0])ok=0;if(ok){v=b2.L[0]>b2.R[0]?b2.L:b2.R;break}}
  return{q:`Player 1 chooses L or R, then player 2 (having seen it) chooses l or r, then player 3 (having seen both) chooses a or b. Payoffs (player 1, player 2, player 3):<br>${Object.entries(T).map(([h,p])=>`${h.split('').join(' ')}: (${p.join(', ')})`).join('<br>')}<br>What is player 2’s payoff in the subgame perfect equilibrium?`,a:v[1],
  ex:`Player 3 picks a or b to maximise her own payoff at each of her four histories; player 2 then picks l or r knowing that; then player 1. The path ends at (${v.join(', ')}).`}}],
['strategies,extensive games','Strategies in a longer tree',()=>{const a=R(2,3),b=R(2,3),c=R(2,3);
  return{q:`Player 1 picks one of ${a} actions; player 2 sees it and picks one of ${b}; then player 1 picks one of ${c}, which ends the game. How many strategies does player 2 have, and how many does player 1 have? Give player 2’s number, then player 1’s, separated by a comma.`,a:{l:[b**a,a*c**(a*b)]},
  ex:`Player 2 moves at ${a} histories: ${b}^${a} = ${b**a}. Player 1 moves at the start and at ${a*b} later histories: ${a} × ${c}^${a*b} = ${a*c**(a*b)}.`}}],
['subgame perfection,nash equilibrium','Nash but not subgame perfect',()=>{const o=[R(1,4),R(1,5)],a=[R(o[0]+1,6),R(1,5)],f=[R(0,o[0]-1),R(0,a[1]-1)];
  return{q:`A challenger chooses In or Out; after In, the incumbent chooses A or F. Payoffs (challenger, incumbent): Out (${o[0]}, ${o[1]}), In then A (${a[0]}, ${a[1]}), In then F (${f[0]}, ${f[1]}). How many Nash equilibria of this game are not subgame perfect?`,a:1,
  ex:`The subgame perfect equilibrium is (In, A): A pays the incumbent ${a[1]} > ${f[1]}, and In then pays the challenger ${a[0]} > ${o[0]}. (Out, F) is also a Nash equilibrium, since against F staying out pays ${o[0]} > ${f[0]} and after Out the incumbent’s choice costs it nothing. But F is not optimal after In: one non-perfect equilibrium.`}}],
['agenda control,ultimatum game','A status quo near the chair',()=>{const m=R(20,50),q=R(1,m-1);
  return{q:`A chair whose favourite policy is 0 proposes a policy to a median member whose favourite is ${m}; if rejected, the status quo ${q} stays. The median accepts a proposal at least as close to ${m} as ${q}. What policy results in the subgame perfect equilibrium?`,a:q,
  ex:`Acceptable proposals lie from ${q} to ${2*m-q}. The chair prefers the lowest, which is the status quo itself: proposing ${q} (or anything rejected) leaves ${q}.`}}],
['grim trigger,repeated games','The largest temptation',()=>{const p=R(0,3),r=p+R(1,4),d=pick([.5,.6,.75,.8]);const t=(r-d*p)/(1-d);
  return{q:`In a Prisoner’s Dilemma, mutual cooperation pays ${r} and mutual defection ${p}. Both players use grim trigger and δ = ${d}. What is the largest payoff from defecting against a cooperator for which grim trigger is still a Nash equilibrium? Round to two decimals.`,a:D(t),
  ex:`Grim trigger is an equilibrium when ${r}/(1 − δ) ≥ T + δ·${p}/(1 − δ), i.e. T ≤ (${r} − δ·${p})/(1 − δ) = ${t.toFixed(2)}.`}}],
['limited punishment,discounting','How long must punishment last?',()=>{let p,r,t,d,k;for(;;){p=R(0,2);r=p+R(1,3);t=r+R(1,5);d=pick([.6,.7,.8,.9]);let l=0;k=0;while(l<t-r&&k<12){k++;l+=(r-p)*d**k}if(k<12&&k>=2&&Math.abs(l-(t-r))>.01)break}
  return{q:`Players punish a defection by defecting for <i>k</i> periods and then cooperating again. Mutual cooperation pays ${r}, mutual defection ${p}, a lone defector ${t}, and δ = ${d}. What is the smallest whole number <i>k</i> that makes a deviation (defecting now and through the punishment) unprofitable?`,a:k,
  ex:`Need ${t} − ${r} = ${t-r} ≤ ${r-p}(δ + δ² + … + δ^k). The sum first reaches ${t-r} at k = ${k}.`}}],
['discounting,tit for tat','An alternating stream',()=>{const t=R(3,7),s=R(0,2),d=pick([.5,.6,.8,.9]),v=(t+d*s)/(1+d);
  return{q:`A player gets ${t}, ${s}, ${t}, ${s}, … alternating forever (as when two tit-for-tat players are locked in alternation). With δ = ${d}, what is the discounted average payoff, (1 − δ) times the discounted sum? Round to two decimals.`,a:D(v),
  ex:`The discounted sum is (${t} + δ·${s})/(1 − δ²), so the average is (${t} + ${d}·${s})/(1 + ${d}) = ${v.toFixed(2)}.`}}],
['finitely repeated games,discounting','Discounted payoff in a finite game',()=>{const p=R(1,4),T=R(2,4),d=pick([.5,.8,.9]),v=p*(1-d**T)/(1-d);
  return{q:`A Prisoner’s Dilemma with mutual-defection payoff ${p} is repeated ${T} times with a known end, and payoffs are discounted by δ = ${d}. What is each player’s discounted payoff in the subgame perfect equilibrium? Round to two decimals.`,a:D(v),
  ex:`Both defect every period, getting ${p} each time: ${p}(1 − ${d}^${T})/(1 − ${d}) = ${v.toFixed(2)}.`}}],
['coordination games,nash equilibrium','A costly minimum-effort game',()=>{const K=R(4,9),b=R(2,4),e=R(2,K);
  return{q:`Four players choose efforts from 1 to ${K}; each gets ${b} × (the minimum effort) − (own effort). If the other three all choose ${e}, what is a player’s best effort?`,a:e,
  ex:`Choosing x ≤ ${e} gives ${b}x − x = ${b-1}x, highest at x = ${e}; choosing more than ${e} only adds cost. So ${e}: matching the others.`}}],
['mixed strategies,coordination games','Both hunt the stag',()=>{const a=R(3,9),h=R(1,a-1);
  return{q:`In a stag hunt, Stag pays ${a} if both hunt it and 0 alone, and Hare pays ${h} regardless. In the mixed equilibrium, what is the probability that both hunters go for the stag? Give a fraction.`,a:F(h*h,a*a),
  ex:`Each hunts the stag with probability ${fr(h,a)} (so that ${a}p = ${h}); independently, both do with probability (${fr(h,a)})² = ${fr(h*h,a*a)}.`}}],
['expected payoffs,mixed strategies','Expected payoff in a 3×3 game',()=>{const P=rgame(3,3),p=[1,2,1],q=[1,1,2];let v=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)v+=p[i]*q[j]*P[i][j][1];
  return{q:`Payoffs are (row, column).${G(RN(3),CN(3),P)}The row player plays T, M, B with probabilities 1/4, 1/2, 1/4, and the column player plays L, C, R with probabilities 1/4, 1/4, 1/2, independently. What is the column player’s expected payoff? Give a fraction or a decimal.`,a:F(v,16),
  ex:`Sum P(row) × P(column) × (column payoff) over the nine cells: ${fr(v,16)}.`}}],
['holdup game,ultimatum game','Holdup with a contract',()=>{const cL=R(5,15),cH=cL+R(6,15),e=R(1,cH-cL-2);
  return{q:`Person 2 can make high effort (cost ${e}, pie ${cH}) or low effort (cost 0, pie ${cL}), after which person 1 makes an ultimatum offer. If a contract could instead guarantee person 2 half the pie, how much would person 2 get from high effort?`,a:cH/2-e,
  ex:`With half guaranteed, high effort gives ${cH}/2 − ${e} = ${cH/2-e}, against ${cL/2} from low effort. In the ultimatum game itself she would get nothing from either, so she would choose low effort.`}}],
['best responses,nash equilibrium','Asymmetric linear best responses',()=>{const x=R(1,8),y=R(1,8),k=pick([2,3]);const c1=k*x+y,c2=k*y+x;
  return{q:`Two players choose numbers. Player 1’s best response to <i>a</i><sub>2</sub> is (${c1} − <i>a</i><sub>2</sub>)/${k}, and player 2’s best response to <i>a</i><sub>1</sub> is (${c2} − <i>a</i><sub>1</sub>)/${k}. What is <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> in the Nash equilibrium?`,a:x+y,
  ex:`Solve ${k}a₁ + a₂ = ${c1} and a₁ + ${k}a₂ = ${c2}: a₁ = ${x}, a₂ = ${y}, so the sum is ${x+y}.`}}]]};

course('gam',{fresh:1,chs:{2:'Nash equilibrium: theory',3:'Nash equilibrium: illustrations',4:'Mixed strategy equilibrium',5:'Extensive games: theory',6:'Extensive games: illustrations',14:'Repeated games: the Prisoner’s Dilemma'},secs:SECS,fin:FIN});}
