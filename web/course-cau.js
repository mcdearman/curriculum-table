// Cause and evidence, by the sections of Angrist & Pischke, Mastering 'Metrics, chapters 1 to 6 (1.A is the
// chapter 1 appendix on inference), with a closing section on Card & Krueger (1994), id CK. Cunningham's Mixtape is
// the deeper reading. Computations (differences in means, Wald estimates, regression arithmetic, RD and DD
// estimates) are typed; conceptual questions take a word or two. The final's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pick=a=>a[R(0,a.length-1)];
const M=x=>String(x).replace(/-/g,'−');
const fr=(p,q)=>MATH.frac(p,q).replace('-','−');
const F=(p,q)=>({n:p/q,show:fr(p,q)});
const DP=(v,d)=>({n:v,tol:.5*10**-d+1e-9,show:M((+v).toFixed(d))});
const f2=x=>M(+(+x).toFixed(4));
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
// a probability with two decimals, as a string and a number
const pr=(lo,hi)=>R(lo,hi)/100;
// a signed term: '+ 3' or '− 3'
const sg=x=>(x<0?'− ':'+ ')+Math.abs(x);

// ---- Chapter 1: Randomized trials ----
SECS.push(
{id:'1.1',t:'In sickness and in health (insurance)',
q:[
['confounding,causal inference','People who carry lighters get more lung cancer than people who do not. What common cause most likely explains the link? Answer in one word.',{w:['smoking','smokers','cigarettes','tobacco','cigarette smoking']},'A common cause, smoking, makes people carry lighters and also causes cancer. Lighters themselves do nothing.','cau-1yjacmc'],
['randomization,causal inference','Fill in the word: random assignment makes the treatment and control groups alike on average both in characteristics we measure and in those we leave ___.',{w:['unmeasured','unobserved','not measured','unobservable','unmeasurable']},'Balance in unmeasured characteristics is what regression cannot give. Whether the people in the study represent a wider population (external validity) is a separate matter.','cau-12d38vx'],
['selection bias,potential outcomes','Fill in the two words: a difference in group means equals the average causal effect on the treated plus ___.',{w:['selection bias','the selection bias']},'Selection bias is the difference in average Y<sub>0i</sub> between the treated and the untreated.'],
['randomized trials,health insurance','In the RAND Health Insurance Experiment, families randomly given more generous coverage used more health care. Did their health improve measurably as a result? Answer yes or no.',{w:['no']},'Angrist and Pischke report that the extra care did not produce measurable gains in health for the average participant.']],
g:[
['potential outcomes,selection bias','Decomposing a difference in means',()=>{for(;;){const n=4,Y0=Array.from({length:n},()=>R(1,9)),eff=R(-2,3),Y1=Y0.map(y=>y+eff+R(-1,1)),D=[1,1,0,0],ask=R(0,2);
  const T=[0,1],C=[2,3],obs=mean(T.map(i=>Y1[i]))-mean(C.map(i=>Y0[i])),att=mean(T.map(i=>Y1[i]-Y0[i])),sb=mean(T.map(i=>Y0[i]))-mean(C.map(i=>Y0[i]));if(sb===0&&ask===2)continue;
  const nm=['Ann','Ben','Cal','Dee'];
  return{q:`Four people have these potential health scores, Y<sub>0</sub> without insurance and Y<sub>1</sub> with it: ${nm.map((x,i)=>`${x} (${M(Y0[i])}, ${M(Y1[i])})`).join(', ')}. Ann and Ben buy insurance; Cal and Dee do not. ${['What is the observed difference in average health between the insured and the uninsured?','What is the average causal effect of insurance on the insured?','How big is the selection bias in the comparison of insured and uninsured?'][ask]} Give a number.`,a:[obs,att,sb][ask],
  ex:`Observed: mean Y<sub>1</sub> of Ann and Ben (${f2(mean(T.map(i=>Y1[i])))}) minus mean Y<sub>0</sub> of Cal and Dee (${f2(mean(C.map(i=>Y0[i])))}) = ${f2(obs)}. Effect on the treated: mean of Y<sub>1</sub> − Y<sub>0</sub> for Ann and Ben = ${f2(att)}. Selection bias: mean Y<sub>0</sub> of Ann and Ben minus that of Cal and Dee = ${f2(sb)}. And ${f2(obs)} = ${f2(att)} + ${f2(sb)}.`}}}],
['potential outcomes,causal inference','Average causal effect',()=>{const n=5,Y0=Array.from({length:n},()=>R(0,9)),Y1=Y0.map(y=>y+R(-2,5));const v=mean(Y1.map((y,i)=>y-Y0[i]));
  return{q:`Five people have potential outcomes (Y<sub>0</sub>, Y<sub>1</sub>): ${Y0.map((y,i)=>`(${y}, ${Y1[i]})`).join(', ')}. What is the average causal effect of the treatment in this group? Give a number.`,a:v,
  ex:`The individual effects Y<sub>1</sub> − Y<sub>0</sub> are ${Y1.map((y,i)=>M(y-Y0[i])).join(', ')}; their mean is ${f2(v)}. We could never see both outcomes for the same person, which is why random assignment is needed.`}}],
['randomized trials,potential outcomes','What randomization delivers',()=>{const a=R(40,80),e=R(-5,10),n=pick([500,1000,2000]);
  return{q:`In a large randomized trial with ${n} people in each group, the average outcome without treatment would be ${a} in both groups, and the treatment raises everyone's outcome by ${M(e)}. What difference in group means do you expect to see?`,a:e,
  ex:`With random assignment, selection bias is zero on average, so the difference in means estimates the causal effect, ${M(e)}.`}}]]},

{id:'1.2',t:'The Oregon trail',
q:[
['intention to treat,randomized trials','Comparing everyone offered a treatment by lottery with everyone not offered, whether or not they took it up, estimates what effect? Answer with its name.',{w:['intention to treat','intention-to-treat','itt','intent to treat','intent-to-treat','the intention to treat effect','intention to treat effect','intention-to-treat effect']},'It keeps the comparison random; it measures the effect of the offer, not of insurance itself.'],
['health insurance,randomized trials','In the Oregon Medicaid lottery, did winning Medicaid lead to significant improvements in measured blood pressure or cholesterol? Answer yes or no.',{w:['no']},'Winners used more care and were less depressed and less financially strained, but measured physical health did not change significantly.'],
['health insurance,mental health','In the Oregon Medicaid lottery, did Medicaid coverage reduce rates of depression? Answer yes or no.',{w:['yes']},'Mental health and self-reported health improved, as did financial security.']],
g:[
['intention to treat','Intention-to-treat effect',()=>{const a=R(200,600)/10,d=R(-30,60)/10;
  return{q:`In a lottery for health insurance, winners made on average ${(a+d).toFixed(1)} doctor visits a year and losers ${a.toFixed(1)}. What is the intention-to-treat effect on doctor visits, to 1 decimal place?`,a:DP(d,1),
  ex:`ITT = mean among winners − mean among losers = ${(a+d).toFixed(1)} − ${a.toFixed(1)} = ${M(d.toFixed(1))}.`}}],
['first stage,intention to treat','How much did winning change coverage',()=>{const w=pr(30,70),l=pr(5,25);
  return{q:`${Math.round(w*100)}% of lottery winners ended up insured, against ${Math.round(l*100)}% of losers. By how much did winning raise the probability of being insured? Give a proportion to 2 decimal places.`,a:DP(w-l,2),
  ex:`${w.toFixed(2)} − ${l.toFixed(2)} = ${(w-l).toFixed(2)}. Many winners did not sign up and some losers found other coverage, so the offer changed coverage for only this share.`}}],
['intention to treat,first stage','Rescaling an intention-to-treat effect',()=>{const fs=pick([.2,.25,.4,.5]),eff=R(2,20)/10,itt=+(fs*eff).toFixed(3);
  return{q:`Winning an insurance lottery raised the probability of being insured by ${fs}, and the intention-to-treat effect of winning on a health index was ${itt}. If winning affected health only through insurance, what is the effect of insurance itself on the index for those whose coverage the lottery changed? Give a number.`,a:+(itt/fs).toFixed(6),
  ex:`Divide the effect of the offer by its effect on coverage: ${itt}/${fs} = ${+(itt/fs).toFixed(4)}. Chapter 3 calls this the Wald estimator.`}}]]},

{id:'1.A',t:'Appendix: mastering inference',
q:[
['standard errors,sample size','A sample\'s size is multiplied by 4. By what factor is the standard error of its mean multiplied? Give a number.',{n:0.5,show:'1/2'},'SE = S/√n, and √4 = 2, so the standard error halves.'],
['statistical significance,t-statistic','Fill in the word: a <i>t</i>-statistic larger than about 2 in absolute value means the estimate is statistically ___ at the 5% level.',{w:['significant','significantly different from zero']},'Angrist and Pischke use 2 as the rule of thumb; the exact cutoff for large samples is 1.96.']],
g:[
['standard errors','Standard error of a mean',()=>{const n=pick([25,49,64,100,144,400]),s=R(2,30);
  return{q:`A sample of ${n} observations has standard deviation ${s}. What is the standard error of the sample mean? Give it to 2 decimal places.`,a:DP(s/Math.sqrt(n),2),ex:`SE = S/√n = ${s}/${Math.sqrt(n)} = ${(s/Math.sqrt(n)).toFixed(2)}.`}}],
['t-statistic,standard errors','A t-statistic',()=>{const b=R(-80,80)/10||1.5,se=R(5,40)/10;
  return{q:`An estimated treatment effect is ${M(b)} with a standard error of ${se}. What is its <i>t</i>-statistic for the hypothesis that the effect is zero? Give it to 2 decimal places.`,a:DP(b/se,2),ex:`t = ${M(b)}/${se} = ${M((b/se).toFixed(2))}.`}}],
['standard errors,difference in means','Standard error of a difference in means',()=>{const S=R(5,40),n1=pick([50,100,200,400]),n0=pick([50,100,200,400]),v=S*Math.sqrt(1/n1+1/n0);
  return{q:`Treatment and control groups have ${n1} and ${n0} people, and the outcome's standard deviation is ${S} in both. What is the standard error of the difference in group means? Give it to 2 decimal places.`,a:DP(v,2),
  ex:`SE = S √(1/n<sub>1</sub> + 1/n<sub>0</sub>) = ${S} √(1/${n1} + 1/${n0}) = ${v.toFixed(2)}.`}}],
['confidence intervals,standard errors','A 95% confidence interval',()=>{const b=R(-50,80)/10,se=R(5,30)/10;
  return{q:`An estimate is ${M(b)} with standard error ${se}. Using ±1.96 standard errors, give the 95% confidence interval: the lower and upper ends to 2 decimal places, separated by a comma.`,a:{l:[b-1.96*se,b+1.96*se],tol:.0051,show:`${M((b-1.96*se).toFixed(2))}, ${M((b+1.96*se).toFixed(2))}`},
  ex:`${M(b)} ± 1.96 × ${se} = ${M(b)} ± ${(1.96*se).toFixed(3)}. ${Math.abs(b)>1.96*se?'Zero is outside it, so the estimate is significant at 5%.':'Zero is inside it, so the estimate is not significant at 5%.'}`}}],
['statistical significance,t-statistic','Significant or not',()=>{let b,se;for(;;){b=R(-60,60)/10;se=R(5,30)/10;const t=Math.abs(b/se);if(t<1.6||t>2.4)break}const s=Math.abs(b/se)>2;
  return{q:`An estimated effect is ${M(b)} with standard error ${se}. Is it statistically significant at the 5% level (|<i>t</i>| > 2)? Answer yes or no.`,a:{w:[s?'yes':'no']},ex:`t = ${M((b/se).toFixed(2))}, so |t| is ${s?'above':'below'} 2.`}}]]}
);

// ---- Chapter 2: Regression ----
SECS.push(
{id:'2.1',t:'A tale of two colleges',
q:[
['selection bias,survivorship bias,causal inference','"College graduates earn more than people who did not go to college, so college raises earnings by the whole gap." What kind of bias does this ignore? Answer in two words.',{w:['selection bias','selection','self-selection','self selection','self-selection bias']},'Those who attend may have earned more anyway. Careful studies still find sizeable effects, but not simply the raw gap.','cau-13m08jb'],
['matching,private colleges','Dale and Krueger compared students who applied to and were admitted by the same set of colleges. Was the earnings premium for attending a private college then large or small? Answer large or small.',{w:['small','close to zero','near zero','zero','negligible']},'Once the application and admission sets are held fixed, the private premium nearly vanishes: who you are matters more than where you go.']],
g:[
['matching,selection bias','A matched estimate',()=>{const nA=R(2,6),nB=R(2,6),dA=R(-10,10)*1000,dB=R(-10,30)*1000,v=(nA*dA+nB*dB)/(nA+nB);
  return{q:`Students fall into two groups by the colleges that admitted them. In group A (${nA} students), the private-minus-public earnings gap is $${M(dA.toLocaleString('en-US'))}; in group B (${nB} students), it is $${M(dB.toLocaleString('en-US'))}. Weighting each group by its number of students, what is the matched estimate of the private college effect, in dollars? Give it to the nearest dollar.`,a:{n:v,tol:.51,show:M(Math.round(v).toLocaleString('en-US'))},
  ex:`(${nA} × ${dA} + ${nB} × ${dB})/${nA+nB} = ${Math.round(v).toLocaleString('en-US')}.`}}],
['selection bias,matching','Raw comparison and its bias',()=>{const a=[R(80,120),R(80,120)].map(x=>x*1000),b=[R(40,70),R(40,70)].map(x=>x*1000),d=R(-5,10)*1000;
  // group A: 2 private (a+d each), 1 public (a); group B: 1 private (b+d), 2 public (b)
  const priv=[a[0]+d,a[0]+d,b[0]+d],pub=[a[0],b[0],b[0]],raw=mean(priv)-mean(pub),ask=R(0,1);
  return{q:`Group A contains three high earners: two went private and earn $${(a[0]+d).toLocaleString('en-US')} each, and one went public and earns $${a[0].toLocaleString('en-US')}. Group B contains three lower earners: one went private and earns $${(b[0]+d).toLocaleString('en-US')}, and two went public and earn $${b[0].toLocaleString('en-US')} each. ${ask?'What is the raw difference in mean earnings between all private and all public students, in dollars?':'Within each group the private premium is the same. How much of the raw private–public gap in mean earnings is selection bias, in dollars?'} Give it to the nearest dollar.`,a:{n:ask?raw:raw-d,tol:.51,show:M(Math.round(ask?raw:raw-d).toLocaleString('en-US'))},
  ex:`Private mean ${Math.round(mean(priv)).toLocaleString('en-US')}, public mean ${Math.round(mean(pub)).toLocaleString('en-US')}: raw gap ${M(Math.round(raw).toLocaleString('en-US'))}. The within-group premium is ${M(d.toLocaleString('en-US'))}, so selection bias is ${M(Math.round(raw-d).toLocaleString('en-US'))}: private students are disproportionately from the high-earning group.`}}],
['matching,weights','Weight on a matching group',()=>{const nA=R(2,9),nB=R(2,9);
  return{q:`A matched estimate averages the within-group differences of group A (${nA} students) and group B (${nB} students), weighting by group size. What weight does group A get? Give a fraction.`,a:F(nA,nA+nB),ex:`${nA}/(${nA} + ${nB}) = ${fr(nA,nA+nB)}.`}}]]},

{id:'2.2',t:'Make me a match, run me a regression',
q:[
['regression weights,regression','Regression with group dummies weights each group\'s treatment–control difference by its size times the variance of treatment within it. Treatment variance <i>p</i>(1 − <i>p</i>) is largest when the share treated <i>p</i> equals what? Give a number.',{n:0.5},'p(1 − p) peaks at p = 1/2, so regression leans on groups with an even mix of treated and untreated.']],
g:[
['regression,dummy variables','Regression on a dummy',()=>{const m0=R(20,60),m1=m0+R(-10,15),ask=R(0,1);
  return{q:`Mean earnings are ${m1} (thousand dollars) for people with <i>D</i> = 1 and ${m0} for people with <i>D</i> = 0. In the regression <i>Y</i> = α + β<i>D</i> + <i>e</i>, what is ${ask?'β':'α'}?`,a:ask?m1-m0:m0,
  ex:`With a single dummy, α is the mean for D = 0 (${m0}) and β is the difference in means (${M(m1-m0)}).`}}],
['regression weights,matching','Regression versus matching weights',()=>{for(;;){const nA=R(2,6),kA=R(1,nA-1),nB=R(2,6),kB=R(1,nB-1),dA=R(-10,10)*1000,dB=R(-10,30)*1000;if(dA===dB)continue;
  const wA=nA*(kA/nA)*(1-kA/nA),wB=nB*(kB/nB)*(1-kB/nB),v=(wA*dA+wB*dB)/(wA+wB);
  return{q:`Group A has ${nA} students, ${kA} of them at private colleges; group B has ${nB} students, ${kB} private. The private–public earnings gap is $${M(dA.toLocaleString('en-US'))} in A and $${M(dB.toLocaleString('en-US'))} in B. A regression on a private dummy and a group dummy weights each gap by <i>n</i><i>p</i>(1 − <i>p</i>), where <i>p</i> is the group's private share. What is the regression estimate of the private effect, in dollars? Give it to the nearest dollar.`,a:{n:v,tol:.51,show:M(Math.round(v).toLocaleString('en-US'))},
  ex:`Weights: A ${nA} × ${fr(kA,nA)} × ${fr(nA-kA,nA)} = ${fr(kA*(nA-kA),nA)}, B ${fr(kB*(nB-kB),nB)}. Weighted average: ${M(Math.round(v).toLocaleString('en-US'))}.`}}}],
['regression,fitted values','A fitted value',()=>{const a=R(90,110)/10,b=R(1,20)/100,c=R(-10,10)/100,s=R(10,16),x=R(0,1);
  return{q:`An estimated regression is ln <i>Y</i> = ${a.toFixed(1)} + ${b.toFixed(2)}·<i>S</i> ${c<0?'−':'+'} ${Math.abs(c).toFixed(2)}·<i>F</i>, where <i>S</i> is years of schooling and <i>F</i> = 1 for women. What is the fitted log earnings for ${x?'a woman':'a man'} with ${s} years of schooling? Give it to 2 decimal places.`,a:DP(a+b*s+c*x,2),
  ex:`${a.toFixed(1)} + ${b.toFixed(2)} × ${s}${x?` ${c<0?'−':'+'} ${Math.abs(c).toFixed(2)}`:''} = ${(a+b*s+c*x).toFixed(2)}.`}}],
['log points,regression','Log points to percent',()=>{const b=R(3,40)/100,v=(Math.exp(b)-1)*100;
  return{q:`In a regression of log earnings, a dummy's coefficient is ${b.toFixed(2)}. What is the exact percentage difference in earnings it implies, e<sup>β</sup> − 1? Give it to 1 decimal place (type 10.5 for 10.5%).`,a:DP(v,1),
  ex:`e<sup>${b.toFixed(2)}</sup> − 1 = ${(v/100).toFixed(4)}, or ${v.toFixed(1)}%. For small β the coefficient itself (${(b*100).toFixed(0)}%) is close.`}}],
['regression,control variables','Controls that do not matter',()=>{const d=R(1,20)*1000,g=R(2,9)*1000;
  return{q:`A regression of earnings on a private-college dummy and application-group dummies gives a private coefficient of $${d.toLocaleString('en-US')}. Adding a measure of family income, whose own coefficient turns out to be $${g.toLocaleString('en-US')}, leaves the private coefficient unchanged. By the omitted variables bias formula, what must be the coefficient on the private dummy in a regression of family income on the private dummy and the group dummies? Give a number.`,a:0,
  ex:`Short − long = (effect of family income) × (its regression on private) = ${g} × π. The coefficient did not move, and the effect of income is not zero, so π = 0.`}}]]},

{id:'2.3',t:'Ceteris paribus?',
q:[
['regression,confounding,projection','In a long regression of log earnings on schooling and ability, schooling\'s coefficient is 0.06 and ability\'s is 0.10. Regressing ability on schooling gives a slope of 0.2. What is schooling\'s coefficient in the short regression that leaves ability out?',{n:0.08},'Short = long + (effect of the omitted variable) × (its regression on the included one): 0.06 + 0.10 × 0.2 = 0.08. Leaving out a variable biases a coefficient only if the variable affects the outcome and is correlated with the regressor.','cau-wak01l'],
['regression anatomy,regression','Fill in the word: by regression anatomy, the coefficient on <i>X</i> in a multiple regression equals the slope from regressing <i>Y</i> on the ___ from a regression of <i>X</i> on the other regressors.',{w:['residual','residuals']},'Only the part of X not explained by the controls is used.']],
g:[
['omitted variables bias,regression','The omitted variables bias formula',()=>{const L=R(-5,15)/100,g=R(-10,20)/100,p=R(-10,10)/10,ask=R(0,1);const S=L+g*p;
  return{q:ask?`In the long regression, the coefficient on schooling is ${L.toFixed(2)} and the coefficient on ability is ${g.toFixed(2)}. Regressing ability on schooling gives a slope of ${M(p.toFixed(1))}. What is schooling's coefficient in the short regression without ability? Give it to 3 decimal places.`:
  `The short regression of log wages on schooling gives a coefficient of ${S.toFixed(3)}. In the long regression, ability's coefficient is ${g.toFixed(2)}, and the slope from regressing ability on schooling is ${M(p.toFixed(1))}. What is schooling's coefficient in the long regression? Give it to 3 decimal places.`,
  a:DP(ask?S:L,3),ex:`Short = long + ${g.toFixed(2)} × ${M(p.toFixed(1))}, so ${ask?`short = ${L.toFixed(2)} + ${M((g*p).toFixed(3))} = ${M(S.toFixed(3))}`:`long = ${S.toFixed(3)} − ${M((g*p).toFixed(3))} = ${M(L.toFixed(3))}`}.`}}],
['omitted variables bias','The sign of the bias',()=>{const e=pick(['raises','lowers']),c=pick(['positively','negatively']);const up=(e==='raises')===(c==='positively');
  return{q:`An omitted variable ${e} the outcome and is ${c} correlated with the treatment. Is the coefficient on the treatment in the short regression biased up or down? Answer up or down.`,a:{w:[up?'up':'down',up?'upward':'downward',up?'upwards':'downwards']},
  ex:`The bias is (effect of the omitted variable) × (its regression on the treatment): ${e==='raises'?'positive':'negative'} × ${c==='positively'?'positive':'negative'} is ${up?'positive':'negative'}.`}}],
['regression,covariance','Slope from covariance and variance',()=>{const v=R(2,20),b=R(-30,30)/10||1;const cv=+(b*v).toFixed(2);
  return{q:`C(<i>Y</i>, <i>X</i>) = ${M(cv)} and V(<i>X</i>) = ${v}. What is the slope coefficient from regressing <i>Y</i> on <i>X</i>? Give it to 2 decimal places.`,a:DP(cv/v,2),ex:`β = C(Y, X)/V(X) = ${M(cv)}/${v} = ${M((cv/v).toFixed(2))}.`}}],
['regression,covariance','A slope by hand',()=>{for(;;){const x=[0,1,2,3,4].sort(()=>Math.random()-.5).slice(0,4),y=x.map(()=>R(0,10));const mx=mean(x),my=mean(y),sxy=x.reduce((s,xi,i)=>s+(xi-mx)*(y[i]-my),0),sxx=x.reduce((s,xi)=>s+(xi-mx)**2,0);if(!sxx)continue;const b=sxy/sxx;
  return{q:`Four observations (<i>X</i>, <i>Y</i>): ${x.map((xi,i)=>`(${xi}, ${y[i]})`).join(', ')}. What is the least squares slope from regressing <i>Y</i> on <i>X</i>? Give a number or a fraction.`,a:{n:b,show:fr(Math.round(4*sxy),Math.round(4*sxx))},
  ex:`Means: X̄ = ${mx}, Ȳ = ${my}. Σ(X − X̄)(Y − Ȳ) = ${+sxy.toFixed(4)} and Σ(X − X̄)² = ${sxx}, so the slope is ${M(+b.toFixed(4))}.`}}}]]}
);

// ---- Chapter 3: Instrumental variables ----
SECS.push(
{id:'3.1',t:'The charter conundrum',
q:[
['local average treatment effect,compliers','When the effect of a lottery offer is rescaled by its effect on attendance, the result is the average causal effect for which group of students? Answer in one word.',{w:['compliers','complier','the compliers']},'It is a local average treatment effect: for those whose attendance the offer changes.'],
['exclusion restriction,instrumental variables','Fill in the word: the exclusion restriction says that a KIPP lottery offer affects test scores only through KIPP ___.',{w:['attendance','enrollment','enrolment','attending']},'If the offer itself mattered (for example by encouraging the family), the IV estimate would be biased.']],
g:[
['wald estimator,instrumental variables','The Wald estimator',()=>{const fs=pick([.4,.5,.6,.75,.8]),eff=R(1,6)/10,rf=+(fs*eff).toFixed(3),l=pr(0,15),w=+(l+fs).toFixed(2);
  return{q:`Among students offered a KIPP seat by lottery, ${Math.round(w*100)}% attended KIPP; among those not offered, ${Math.round(l*100)}% did. Offered students scored ${rf} standard deviations higher in maths. What is the IV (Wald) estimate of the effect of attending KIPP, in standard deviations? Give it to 2 decimal places.`,a:DP(rf/fs,2),
  ex:`First stage ${w.toFixed(2)} − ${l.toFixed(2)} = ${fs}. Reduced form ${rf}. Wald = ${rf}/${fs} = ${(rf/fs).toFixed(2)}.`}}],
['first stage,reduced form','Reduced form from the other two',()=>{const fs=pick([.3,.4,.5,.6,.7]),iv=R(1,8)/10;
  return{q:`The first stage of a lottery IV (the offer's effect on attendance) is ${fs}, and the IV estimate of the effect of attendance is ${iv}. What must the reduced form (the offer's effect on the outcome) have been? Give it to 3 decimal places.`,a:DP(fs*iv,3),
  ex:`IV = reduced form/first stage, so reduced form = ${fs} × ${iv} = ${(fs*iv).toFixed(3)}.`}}],
['compliers,instrumental variables','Name the compliance type',()=>{const c=pick([['attends KIPP if offered a seat and does not attend if not offered','complier',['complier','compliers','a complier']],['attends KIPP whether or not offered a seat in the lottery','always-taker',['always-taker','always taker','always-takers','always takers','an always-taker']],['does not attend KIPP whether or not offered','never-taker',['never-taker','never taker','never-takers','never takers','a never-taker']]]);
  return{q:`A student who ${c[0]} is what kind of student, in the language of IV? Answer complier, always-taker or never-taker.`,a:{w:c[2]},ex:`Such a student is ${c[1]==='complier'?'a':'an'} ${c[1]}. Only compliers' attendance is moved by the instrument, so only they contribute to the IV estimate.`}}],
['first stage,compliers','Share of compliers',()=>{const a=pr(2,20),c=pr(30,70);
  return{q:`${Math.round(a*100)}% of students attend a charter school even without a lottery offer, and ${Math.round((a+c)*100)}% attend when offered. Assuming no one attends only when not offered, what share of students are compliers? Give a proportion to 2 decimal places.`,a:DP(c,2),
  ex:`Always-takers attend in both cases (${a.toFixed(2)}). The extra ${c.toFixed(2)} who attend only when offered are the compliers, and that is the first stage.`}}]]},

{id:'3.2',t:'Abuse busters',
q:[
['noncompliance,minneapolis experiment','In the Minneapolis Domestic Violence Experiment, which kind of departure from the random assignment was common: officers arresting suspects assigned to be coddled, or coddling suspects assigned to be arrested? Answer arresting or coddling.',{w:['arresting','arrest','arresting suspects assigned to be coddled']},'Nearly everyone assigned to arrest was arrested, but officers sometimes arrested suspects assigned to advice or separation, often when the situation was more volatile.'],
['selection bias,noncompliance','Why not simply compare suspects by the treatment the police actually delivered? Because officers chose which suspects to arrest, that comparison suffers from what? Answer in two words.',{w:['selection bias','selection']},'The random assignment, used as an instrument, avoids the officers\' choices.'],
['instrumental variables,intention to treat','With a first stage between 0 and 1, is the IV estimate larger or smaller in absolute value than the intention-to-treat effect? Answer larger or smaller.',{w:['larger','bigger','greater']},'IV divides the ITT by the first stage, a number below 1.']],
g:[
['wald estimator,noncompliance','Effect of coddling',()=>{const ca=pr(70,90),cr=pr(0,3),eff=R(5,20)/100,fs=ca-cr,rf=+(fs*eff).toFixed(3),base=pr(8,15);
  return{q:`Among suspects assigned to be coddled (advised or separated), ${Math.round(ca*100)}% were in fact coddled; among those assigned to be arrested, ${Math.round(cr*100)}% were. The re-offence rate was ${(base+rf).toFixed(3)} for those assigned to coddling and ${base.toFixed(3)} for those assigned to arrest. What is the IV estimate of the effect of coddling on the re-offence rate? Give it to 3 decimal places.`,a:DP(rf/fs,3),
  ex:`Reduced form ${(base+rf).toFixed(3)} − ${base.toFixed(3)} = ${rf}. First stage ${ca.toFixed(2)} − ${cr.toFixed(2)} = ${fs.toFixed(2)}. IV = ${rf}/${fs.toFixed(2)} = ${(rf/fs).toFixed(3)}.`}}],
['two-stage least squares,first stage','Fitted values in two-stage least squares',()=>{const p0=pr(0,10),p1=pr(50,85),z=R(0,1);
  return{q:`The first stage of a 2SLS estimate is <i>D̂</i> = ${p0.toFixed(2)} + ${p1.toFixed(2)}<i>Z</i>, where <i>Z</i> = 1 for random assignment to the treatment. What fitted value of <i>D</i> enters the second stage for someone with <i>Z</i> = ${z}? Give it to 2 decimal places.`,a:DP(p0+p1*z,2),
  ex:`D̂ = ${p0.toFixed(2)} + ${p1.toFixed(2)} × ${z} = ${(p0+p1*z).toFixed(2)}. The second stage regresses the outcome on D̂.`}}],
['two-stage least squares,wald estimator','The second stage slope',()=>{const p1=pick([.4,.5,.6,.8]),rf=R(-30,30)/100||.1;
  return{q:`With one binary instrument <i>Z</i>, the first stage slope is ${p1} and the reduced form slope (outcome on <i>Z</i>) is ${M(rf.toFixed(2))}. What slope does the second stage of 2SLS give? Give it to 3 decimal places.`,a:DP(rf/p1,3),
  ex:`With one binary instrument, 2SLS equals the Wald estimator: ${M(rf.toFixed(2))}/${p1} = ${M((rf/p1).toFixed(3))}.`}}]]},

{id:'3.3',t:'The population bomb',
q:[
['family size,quantity-quality','Angrist, Lavy and Schlosser used twins and the sex mix of earlier children as instruments for family size in Israel. Did they find that larger families reduce children\'s education a lot or little? Answer a lot or little.',{w:['little','little or none','none','no effect','not much']},'Their IV estimates show little or no quantity–quality trade-off.'],
['instrumental variables,twins','Fill in the word: twin births make a good instrument for family size because which mothers have twins is close to ___ assigned.',{w:['randomly','random','as good as randomly']},'Twins add a child unexpectedly, unrelated (or nearly) to the family\'s plans.'],
['exclusion restriction,sex mix','Parents of two same-sex children are more likely to have a third. If same-sex siblings are cheaper to raise (shared clothes and rooms), would that threaten the exclusion restriction for the sex-mix instrument? Answer yes or no.',{w:['yes']},'Then sex mix would affect outcomes through a channel other than family size.']],
g:[
['twins,wald estimator','Twins as an instrument',()=>{const fs=pick([.5,.6,.7,.8]),eff=(R(-20,4)||-1)/100,rf=+(fs*eff).toFixed(3);
  return{q:`Families whose second birth was twins have on average ${fs} more children than other families with at least two births, and their first-born children's schooling is ${rf<0?'lower':'higher'} by ${Math.abs(rf)} years. What is the IV estimate of the effect of one more sibling on the first-born's schooling, in years? Give it to 3 decimal places.`,a:DP(rf/fs,3),
  ex:`Wald: ${M(rf)}/${fs} = ${M((rf/fs).toFixed(3))} years per extra sibling.`}}],
['sex mix,first stage','The sex-mix first stage',()=>{const a=pr(30,40),b=a+pr(4,9);
  return{q:`Among families with two children, ${Math.round(b*100)}% of those whose two children are the same sex go on to have a third, against ${Math.round(a*100)}% of those with a boy and a girl. What is the first stage of the sex-mix instrument? Give a proportion to 2 decimal places.`,a:DP(b-a,2),
  ex:`${b.toFixed(2)} − ${a.toFixed(2)} = ${(b-a).toFixed(2)}. A small first stage like this needs large samples.`}}],
['two-stage least squares,first stage','Fitted family size',()=>{const c=R(20,25)/10,s=R(3,9)/100,t=R(5,9)/10,S=R(0,1),T=R(0,1);
  return{q:`A first stage regresses number of children on two instruments: <i>N̂</i> = ${c.toFixed(1)} + ${s.toFixed(2)}·SAMESEX + ${t.toFixed(1)}·TWINS. What is the fitted number of children for a family with SAMESEX = ${S} and TWINS = ${T}? Give it to 2 decimal places.`,a:DP(c+s*S+t*T,2),
  ex:`${c.toFixed(1)} + ${s.toFixed(2)} × ${S} + ${t.toFixed(1)} × ${T} = ${(c+s*S+t*T).toFixed(2)}. With two instruments, 2SLS uses this fitted value in the second stage.`}}]]}
);

// ---- Chapter 4: Regression discontinuity designs ----
SECS.push(
{id:'4.1',t:'Birthdays and funerals',
q:[
['sharp rd,running variable','Fill in the word: in a sharp regression discontinuity design, treatment is a ___ and discontinuous function of the running variable.',{w:['deterministic']},'Everyone past the cutoff is treated and no one before it.'],
['minimum legal drinking age,sharp rd','In the minimum legal drinking age study, the death rate jumps at age 21. Which cause of death accounts for much of the jump: motor vehicle accidents, or internal causes such as cancer? Answer motor vehicle accidents or internal causes.',{w:['motor vehicle accidents','motor vehicle accident','motor vehicles','car accidents','traffic accidents','mva','motor vehicle']},'Deaths from internal causes show no jump, which is a useful check: drinking should not change them overnight.'],
['running variable,sharp rd','What is the running variable in the minimum legal drinking age RD? Answer in one word.',{w:['age']},'Age (measured in months or days from the 21st birthday) decides legal access.'],
['bandwidth,nonlinearity','If the true relationship is curved and you fit straight lines on each side of the cutoff over a wide range, might you find a jump that is not really there? Answer yes or no.',{w:['yes']},'Hence the checks with quadratic terms and narrower bandwidths.']],
g:[
['sharp rd,regression','Reading the jump from a regression',()=>{const a=R(80,95),r=R(5,12)/1,g=R(-5,5)/10;
  return{q:`An RD regression of deaths per 100,000 on age gives <i>Y</i> = ${a} + ${r}·OVER ${sg(g)}·(age − 21), where OVER = 1 at or above 21. What is the estimated jump in the death rate at 21?`,a:r,ex:`The coefficient on OVER is the jump: ${r} deaths per 100,000.`}}],
['sharp rd,fitted values','Predicted rates either side',()=>{const a=R(80,95),r=R(5,12),g=R(-6,6)/10,x1=pick([20.5,20.75]),x2=pick([21.25,21.5]);const y1=a+g*(x1-21),y2=a+r+g*(x2-21);
  return{q:`An RD regression gives <i>Y</i> = ${a} + ${r}·OVER ${sg(g)}·(age − 21), with OVER = 1 from age 21. By how much does the predicted death rate at age ${x2} exceed that at age ${x1}? Give it to 2 decimal places.`,a:DP(y2-y1,2),
  ex:`At ${x1}: ${a} + ${M(g)} × ${M(x1-21)} = ${y1.toFixed(3)}. At ${x2}: ${a} + ${r} + ${M(g)} × ${x2-21} = ${y2.toFixed(3)}. Difference: ${(y2-y1).toFixed(2)}, the jump plus the slope times ${x2-x1} year${x2-x1===1?'':'s'}.`}}],
['sharp rd,regression','Jump between two fitted lines',()=>{const aL=R(80,95),bL=R(-10,10)/10,aR=aL+R(4,12),bR=R(-10,10)/10;
  return{q:`Separate lines are fitted on each side of age 21. Below 21: <i>Y</i> = ${aL} ${sg(bL)}·(age − 21). From 21: <i>Y</i> = ${aR} ${sg(bR)}·(age − 21). What is the estimated jump at 21?`,a:aR-aL,ex:`At age 21 the lines give ${aL} and ${aR}; the jump is ${aR-aL}. The slopes do not enter, because age − 21 = 0 at the cutoff.`}}]]},

{id:'4.2',t:'The elite illusion',
q:[
['exam schools,fuzzy rd','Abdulkadiroğlu, Angrist and Pathak found that an offer from a Boston exam school sharply raised the quality of a student\'s peers. Did it raise the student\'s own test scores much? Answer yes or no.',{w:['no']},'The elite illusion: exam-school students do well because of who they are, not because of the school.'],
['fuzzy rd,exam schools','Some students who pass the admission cutoff do not enrol in the exam school. Is the RD at the cutoff then sharp or fuzzy? Answer sharp or fuzzy.',{w:['fuzzy']},'The probability of treatment jumps at the cutoff, but not from 0 to 1, so the jump in outcomes must be divided by the jump in enrolment.'],
['fuzzy rd,local average treatment effect','Does a fuzzy RD estimate an effect for students near the cutoff rather than for all students? Answer yes or no.',{w:['yes']},'It is a local effect for compliers at the threshold.']],
g:[
['fuzzy rd,wald estimator','A fuzzy RD estimate',()=>{const fs=pick([.4,.5,.6,.75]),eff=R(-10,10)/100,rf=+(fs*eff).toFixed(3);
  return{q:`At an exam school's admission cutoff, the probability of enrolling jumps by ${fs}, and average maths scores jump by ${M(rf)} standard deviations. What is the fuzzy RD estimate of the effect of enrolling, in standard deviations? Give it to 3 decimal places.`,a:DP(rf/fs,3),
  ex:`Like IV: ${M(rf)}/${fs} = ${M((rf/fs).toFixed(3))}.`}}],
['fuzzy rd,first stage','The jump in enrolment',()=>{const a=pr(0,15),b=pr(50,90);
  return{q:`Just below an exam school's cutoff, ${Math.round(a*100)}% of applicants enrol in it; just above, ${Math.round(b*100)}% do. What is the first stage of this fuzzy RD? Give a proportion to 2 decimal places.`,a:DP(b-a,2),ex:`${b.toFixed(2)} − ${a.toFixed(2)} = ${(b-a).toFixed(2)}.`}}],
['fuzzy rd,peer effects','Peer quality at the cutoff',()=>{const a=R(-5,5)/10,j=R(3,9)/10;
  return{q:`Just below an exam school's cutoff, applicants' classmates average ${M(a.toFixed(1))} standard deviations on a baseline test; just above, they average ${M((a+j).toFixed(1))}. By how many standard deviations does peer quality jump at the cutoff? Give it to 1 decimal place.`,a:DP(j,1),ex:`${M((a+j).toFixed(1))} − ${M(a.toFixed(1))} = ${j.toFixed(1)}: a large jump in peers, which (in the study) came with no jump in the students' own scores.`}}]]}
);

// ---- Chapter 5: Differences-in-differences ----
SECS.push(
{id:'5.1',t:'A Mississippi experiment',
q:[
['difference-in-differences,causal inference','Fill in the word: difference-in-differences assumes that without the treatment both groups would have followed ___ trends.',{w:['parallel','common','parallel trends','common trends']},'Levels may differ; common shocks cancel out. Both groups need not have the same average before treatment.','cau-xsi8e7'],
['great depression,difference-in-differences','In the Mississippi experiment of 1930–31, which Federal Reserve district lent freely to banks in trouble: Atlanta (the Sixth) or St. Louis (the Eighth)? Answer Atlanta or St. Louis.',{w:['atlanta','the atlanta fed','sixth','the sixth district']},'The St. Louis Fed followed the tighter policy, and more of its banks failed.']],
g:[
['difference-in-differences','Difference-in-differences from four numbers',()=>{const a0=R(120,180),b0=R(110,170),da=R(-40,-5),db=R(-30,0);
  return{q:`Banks in business in Mississippi: in the district with easy lending, ${b0} in 1930 and ${b0+db} in 1931; in the district with tight lending, ${a0} in 1930 and ${a0+da} in 1931. What is the difference-in-differences estimate of the effect of easy lending on the number of banks?`,a:db-da,
  ex:`Change with easy lending: ${M(db)}. Change with tight lending: ${M(da)}. DD = ${M(db)} − (${M(da)}) = ${M(db-da)}.`}}],
['parallel trends,counterfactuals','The counterfactual under parallel trends',()=>{const t0=R(20,60),c0=R(20,60),dc=R(-10,10),dt=R(-10,10);
  return{q:`A treated group's outcome was ${t0} before and ${t0+dt} after a policy; a comparison group's went from ${c0} to ${c0+dc}. Under parallel trends, what would the treated group's outcome have been after, without the policy?`,a:t0+dc,
  ex:`Add the comparison group's change to the treated group's starting point: ${t0} + ${M(dc)} = ${t0+dc}. The effect is then ${t0+dt} − ${t0+dc} = ${M(dt-dc)}.`}}],
['parallel trends,pre-trends','Checking pre-trends',()=>{const t=[R(40,60)],c=[R(40,60)];const gt=R(-4,4),gc=R(-4,4);t.push(t[0]+gt);c.push(c[0]+gc);
  return{q:`Before a policy, a treated group's outcome went from ${t[0]} to ${t[1]} and a comparison group's from ${c[0]} to ${c[1]} over the same two years. By how much did the treated group's change exceed the comparison group's in this pre-period? (Zero would support parallel trends.)`,a:gt-gc,
  ex:`${M(gt)} − (${M(gc)}) = ${M(gt-gc)}. A pre-period gap suggests the trends were not parallel even before treatment.`}}]]},

{id:'5.2',t:'Drink, drank, …',
q:[
['regression dd,minimum legal drinking age','In Angrist and Pischke\'s state panel regressions, the treatment variable LEGAL measures the ___ of 18–20-year-olds in a state and year who may legally drink. Fill in one word.',{w:['share','proportion','fraction','percentage']},'It varies across states and years as states changed their minimum ages in the 1970s and 1980s.'],
['regression dd,parallel trends','Adding state-specific linear time trends to a DD regression relaxes which assumption? Answer in two words.',{w:['parallel trends','common trends','the parallel trends assumption','parallel trend']},'Each state may then have its own trend; identification comes from deviations at the time of the policy change.'],
['clustered standard errors,regression dd','Standard errors in a state–year DD regression should be clustered by what? Answer in one word.',{w:['state','states']},'Outcomes in the same state are correlated over time, and ignoring this understates the standard errors.'],
['minimum legal drinking age,regression dd','Is more legal access to alcohol for 18–20-year-olds associated with more or fewer deaths among them? Answer more or fewer.',{w:['more']},'The DD estimates show more deaths, especially in motor vehicle accidents.']],
g:[
['regression dd,difference-in-differences','A cell mean from a DD regression',()=>{const a=R(20,40),b=R(-5,5),g=R(-5,5),d=R(1,8),T=R(0,1),P=R(0,1);
  return{q:`A DD regression gives <i>Y</i> = ${a} ${sg(b)}·TREAT ${sg(g)}·POST + ${d}·(TREAT × POST). What is the predicted mean for the ${T?'treated':'comparison'} group in the ${P?'after':'before'} period?`,a:a+b*T+g*P+d*T*P,
  ex:`${a} + ${M(b)} × ${T} + ${M(g)} × ${P} + ${d} × ${T*P} = ${a+b*T+g*P+d*T*P}.`}}],
['regression dd,difference-in-differences','The interaction coefficient from cell means',()=>{const c0=R(20,40),c1=c0+R(-5,5),t0=R(20,40),t1=t0+R(-5,10);
  return{q:`Cell means: comparison group ${c0} before and ${c1} after; treated group ${t0} before and ${t1} after. In the regression <i>Y</i> = α + β·TREAT + γ·POST + δ·(TREAT × POST), what is δ?`,a:(t1-t0)-(c1-c0),
  ex:`δ is the DD: (${t1} − ${t0}) − (${c1} − ${c0}) = ${M((t1-t0)-(c1-c0))}. And α = ${c0}, β = ${M(t0-c0)}, γ = ${M(c1-c0)}.`}}]]}
);

// ---- Chapter 6: The wages of schooling ----
SECS.push(
{id:'6.1',t:'Schooling, experience and earnings',
q:[
['mincer equation,log points','In Mincer\'s earnings equation, is the dependent variable earnings or the log of earnings? Answer earnings or log of earnings.',{w:['log of earnings','log earnings','the log of earnings','log','ln earnings','logarithm of earnings']},'With log earnings, the schooling coefficient is approximately the percentage return to a year of school.'],
['omitted variables bias,ability bias','People with more ability get more schooling and earn more at any schooling level. Is the OLS return to schooling then biased up or down? Answer up or down.',{w:['up','upward','upwards']},'Ability is an omitted variable that raises earnings and is positively correlated with schooling.']],
g:[
['mincer equation,returns to schooling','Earnings gap from schooling',()=>{const r=R(5,12)/100,dS=R(1,6),v=(Math.exp(r*dS)-1)*100;
  return{q:`In a Mincer equation the coefficient on years of schooling is ${r.toFixed(2)}. Holding experience fixed, what exact percentage earnings difference does it imply for ${dS} more year${dS>1?'s':''} of schooling? Give it to 1 decimal place.`,a:DP(v,1),
  ex:`The log difference is ${r.toFixed(2)} × ${dS} = ${(r*dS).toFixed(2)}, so earnings differ by e<sup>${(r*dS).toFixed(2)}</sup> − 1 = ${v.toFixed(1)}%.`}}],
['mincer equation,experience','Peak of the experience profile',()=>{const b2=R(5,10)/10000,X=R(20,35),b1=+(2*b2*X).toFixed(4);
  return{q:`A Mincer equation has ln <i>Y</i> = … + ${b1}·<i>X</i> − ${b2}·<i>X</i><sup>2</sup>, where <i>X</i> is years of experience. At how many years of experience are predicted earnings highest?`,a:X,ex:`The derivative ${b1} − 2 × ${b2}·X is zero at X = ${b1}/(2 × ${b2}) = ${X}.`}}],
['mincer equation,experience','Potential experience',()=>{const S=R(10,18),A=R(S+8,60);
  return{q:`Mincer measured potential experience as age − schooling − 6. What is it for a ${A}-year-old with ${S} years of schooling?`,a:A-S-6,ex:`${A} − ${S} − 6 = ${A-S-6} years.`}}]]},

{id:'6.2',t:'Twins double the fun',
q:[
['measurement error,attenuation bias','Measurement error in reported schooling biases the within-twin estimate of the return to schooling in which direction? Answer toward zero or away from zero.',{w:['toward zero','towards zero','toward','towards','downward','down']},'Differencing removes the family and ability shared by twins, but it also removes much of the true variation in schooling, so the remaining variation is noisier and the attenuation worse.'],
['measurement error,twins','Ashenfelter and Krueger used one twin\'s report of the other\'s schooling as an instrument for the other\'s own report. Did this correction raise or lower the within-twin estimate? Answer raise or lower.',{w:['raise','raised','raises']},'Correcting the attenuation from measurement error pushed the estimate up.']],
g:[
['twins,difference-in-differences','A within-twin estimate',()=>{const dS=R(1,4),r=R(5,15)/100,dy=+(r*dS).toFixed(3);
  return{q:`One identical twin has ${dS} more year${dS>1?'s':''} of schooling than the other and earns ${dy} more in log points. What return to a year of schooling does this pair imply? Give it to 3 decimal places.`,a:DP(dy/dS,3),
  ex:`${dy}/${dS} = ${(dy/dS).toFixed(3)} log points per year. Differences between twins hold fixed what they share.`}}],
['measurement error,attenuation bias','Attenuation from measurement error',()=>{const b=R(6,15)/100,rel=pick([.5,.6,.7,.8,.9]);
  return{q:`The true return to schooling is ${b.toFixed(2)}. Schooling is measured with error, and the reliability ratio (the share of measured variance that is true variance) is ${rel}. What does OLS estimate, on average? Give it to 3 decimal places.`,a:DP(b*rel,3),
  ex:`Classical measurement error multiplies the coefficient by the reliability ratio: ${b.toFixed(2)} × ${rel} = ${(b*rel).toFixed(3)}.`}}],
['measurement error,reliability','The reliability ratio',()=>{const vt=R(4,12),ve=R(1,4);
  return{q:`True years of schooling have variance ${vt}, and reporting errors, unrelated to the truth, have variance ${ve}. What is the reliability ratio of reported schooling? Give it to 3 decimal places.`,a:DP(vt/(vt+ve),3),
  ex:`Reliability = V(true)/V(reported) = ${vt}/(${vt} + ${ve}) = ${(vt/(vt+ve)).toFixed(3)}.`}}]]},

{id:'6.3',t:'Econometricians are known by their … instruments',
q:[
['quarter of birth,compulsory schooling','Under compulsory attendance laws, children born in which quarter of the year tend to get slightly more schooling: the first or the fourth? Answer first or fourth.',{w:['fourth','the fourth','4th','q4','fourth quarter']},'They start school younger, so they have more schooling by the time they may legally drop out at 16 or 17.'],
['weak instruments,two-stage least squares','With many weak instruments, 2SLS estimates are biased toward which: the OLS estimate or zero? Answer OLS or zero.',{w:['ols','the ols estimate','ols estimate']},'Weak instruments let the first stage fit noise, which carries the OLS bias into 2SLS.'],
['weak instruments,first stage','By the usual rule of thumb, a first-stage <i>F</i>-statistic below what number signals weak instruments?',{n:10},'An F of 10 or more is the common rule of thumb.']],
g:[
['quarter of birth,wald estimator','A quarter-of-birth Wald estimate',()=>{const ds=pick([.08,.1,.12,.15]),r=R(5,12)/100,dy=+(ds*r).toFixed(4);
  return{q:`Men born in the fourth quarter have ${ds} more years of schooling on average than men born in the first, and their log weekly wages are higher by ${dy}. What is the Wald estimate of the return to a year of schooling? Give it to 3 decimal places.`,a:DP(dy/ds,3),
  ex:`${dy}/${ds} = ${(dy/ds).toFixed(3)}. The first stage is tiny, so such estimates need very large samples.`}}],
['compulsory schooling,quarter of birth','Schooling at the dropout age',()=>{const leave=pick([16,17]),m=pick([['January',6+8/12],['March',6+6/12],['October',5+11/12],['December',5+9/12]]);const yrs=leave-m[1];
  return{q:`A state requires children to start school in September of the calendar year in which they turn 6, and lets them leave on their ${leave}th birthday. A child born on the 1st of ${m[0]} leaves on that birthday. Roughly how many years of school has the child attended? Give it to 1 decimal place.`,a:{n:yrs,tol:.06,show:yrs.toFixed(1)},
  ex:`The child starts at age ${m[1].toFixed(2)} (September of the year they turn 6) and leaves at ${leave}: about ${yrs.toFixed(1)} years. Children born late in the year start younger and so get more school before they may leave.`}}]]},

{id:'6.4',t:'Rustling sheepskin in the Lone Star State',
q:[
['sheepskin effects,signaling','Fill in the word: a sheepskin effect is a gain in earnings from the ___ itself, beyond the years of schooling it took.',{w:['diploma','degree','credential','certificate']},'Signalling models predict such effects; human capital models do not.'],
['sheepskin effects,fuzzy rd','Clark and Martorell compared Texas students just above and just below the passing score on the high school exit exam. Did the diploma itself raise earnings much? Answer yes or no.',{w:['no']},'Passing sharply raised the chance of a diploma but not later earnings: little evidence of a sheepskin effect.'],
['running variable,fuzzy rd','In the Texas study, what is the running variable? Answer in a few words.',{w:['exit exam score','exam score','test score','the exit exam score','score on the exit exam','the score','score']},'Passing the exam is required for a diploma, so the score cutoff creates a fuzzy RD for diploma receipt.']],
g:[
['fuzzy rd,sheepskin effects','A diploma effect by fuzzy RD',()=>{const fs=pick([.4,.5,.6]),eff=R(-3,3)/100,rf=+(fs*eff).toFixed(4);
  return{q:`At the passing score of an exit exam, the probability of receiving a diploma jumps by ${fs}, and log earnings years later jump by ${M(rf)}. What is the fuzzy RD estimate of the effect of the diploma on log earnings? Give it to 3 decimal places.`,a:DP(rf/fs,3),
  ex:`${M(rf)}/${fs} = ${M((rf/fs).toFixed(3))}. Clark and Martorell's estimates were close to zero.`}}],
['fuzzy rd,first stage','Diploma rates either side of the cutoff',()=>{const a=pr(30,50),j=pr(30,50);
  return{q:`Among students who score just below the exit exam's passing mark, ${Math.round(a*100)}% eventually get a diploma (by passing a retake); among those just above, ${Math.round((a+j)*100)}% do. What is the first stage? Give a proportion to 2 decimal places.`,a:DP(j,2),ex:`${(a+j).toFixed(2)} − ${a.toFixed(2)} = ${j.toFixed(2)}.`}}]]}
);

// ---- Card and Krueger ----
SECS.push(
{id:'CK',t:'Card and Krueger on the minimum wage',
q:[
['difference-in-differences,minimum wage','In Card and Krueger\'s data, full-time-equivalent employment per fast-food store was 20.44 before and 21.03 after New Jersey\'s 1992 increase, and 23.33 before and 21.17 after in eastern Pennsylvania. What is the difference-in-differences estimate of the effect on employment per store? Give it to 2 decimal places.',{n:2.75,tol:.015,show:'2.75 (the paper, from unrounded means, reports 2.76)'},'(21.03 − 20.44) − (21.17 − 23.33) = 0.59 + 2.16 = 2.75: employment rose in New Jersey relative to Pennsylvania.'],
['minimum wage','New Jersey\'s minimum wage rose from $4.25 to $5.05 an hour in April 1992. By what percentage did it rise? Give it to 1 decimal place.',{n:18.82,tol:.06,show:'18.8'},'0.80/4.25 = 0.188, an increase of 18.8%.'],
['minimum wage,difference-in-differences','Did Card and Krueger find that fast-food employment in New Jersey fell relative to Pennsylvania after the increase? Answer yes or no.',{w:['no']},'Their estimate was a small relative rise, contrary to the simple competitive prediction.'],
['minimum wage,replication','Which pair of economists re-examined the New Jersey case with payroll records and found that employment fell? Answer with their surnames.',{w:['neumark and wascher','neumark wascher','neumark & wascher','neumark']},'Card and Krueger replied with data from the Bureau of Labor Statistics that supported their original finding.'],
['parallel trends,minimum wage','Card and Krueger used eastern Pennsylvania as the comparison for New Jersey. What must be assumed about employment in the two areas without the increase? Answer in two words.',{w:['parallel trends','common trends','parallel','same trend','the same trend']},'Neighbouring areas share economic shocks, which makes parallel trends more plausible.']],
g:[
['difference-in-differences,minimum wage','A minimum wage DD',()=>{const a=R(180,240)/10,b=R(200,250)/10,da=R(-20,20)/10,db=R(-30,10)/10;
  return{q:`Average employment per store was ${a.toFixed(1)} before and ${(a+da).toFixed(1)} after a minimum wage increase in the treated state, and ${b.toFixed(1)} before and ${(b+db).toFixed(1)} after in a neighbouring comparison state. What is the DD estimate of the effect on employment per store? Give it to 1 decimal place.`,a:DP(da-db,1),
  ex:`(${(a+da).toFixed(1)} − ${a.toFixed(1)}) − (${(b+db).toFixed(1)} − ${b.toFixed(1)}) = ${M(da.toFixed(1))} − (${M(db.toFixed(1))}) = ${M((da-db).toFixed(1))}.`}}]]}
);

// ---- Final exam: its own problems, none from the quizzes ----
const FIN={q:[
['selection bias,potential outcomes','A job training programme is offered to anyone who signs up, and those who sign up are more motivated than those who do not. Without the programme, motivated people would earn more anyway. Is the simple comparison of participants and non-participants biased up or down? Answer up or down.',{w:['up','upward','upwards']},'Selection bias, the difference in Y<sub>0</sub> between participants and others, is positive.'],
['randomized trials,intention to treat','In a randomized trial, many people assigned to treatment never take it. Should they be dropped from the treatment group before comparing means? Answer yes or no.',{w:['no']},'Dropping them breaks the randomization: those who take up treatment differ from those who do not. Compare as assigned (ITT) and rescale by the first stage.'],
['local average treatment effect,compliers','An IV estimate from a lottery tells us the effect for always-takers, never-takers or compliers? Answer one.',{w:['compliers','complier','the compliers']},'The instrument does not change the treatment of always-takers or never-takers, so the data say nothing about their effects.'],
['sharp rd,running variable','In an RD design, why should people not be able to manipulate the running variable precisely around the cutoff? Because then those just above and just below would differ in their ___. Fill in one word.',{w:['characteristics','types','potential outcomes','outcomes','composition','ability']},'RD works because, near the cutoff, who lands on which side is as good as random.'],
['clustered standard errors,parallel trends','A DD study has 50 states observed for 20 years. If standard errors are not clustered by state, are they likely too small or too large? Answer too small or too large.',{w:['too small','small']},'Serially correlated errors within states make each state-year less informative than it looks.'],
['omitted variables bias,ability bias','Ability raises earnings and is negatively correlated with a treatment. Is the treatment\'s coefficient in a regression that omits ability biased up or down? Answer up or down.',{w:['down','downward','downwards']},'Positive effect × negative correlation gives a negative bias.'],
['exclusion restriction,instrumental variables','A town uses distance to the nearest college as an instrument for college attendance. If families who care more about education live closer to colleges, which IV assumption fails? Answer in two words.',{w:['exclusion restriction','the exclusion restriction','independence','independence assumption','exogeneity']},'The instrument would then be related to the outcome other than through attendance, or not as good as randomly assigned.']],
g:[
['potential outcomes,selection bias','Average effect on the untreated',()=>{const Y0=[R(1,9),R(1,9),R(1,9),R(1,9)],Y1=Y0.map(y=>y+R(-2,4));const v=mean([2,3].map(i=>Y1[i]-Y0[i]));
  return{q:`Potential outcomes (Y<sub>0</sub>, Y<sub>1</sub>) for four people: A (${Y0[0]}, ${Y1[0]}), B (${Y0[1]}, ${Y1[1]}), C (${Y0[2]}, ${Y1[2]}), D (${Y0[3]}, ${Y1[3]}). A and B are treated; C and D are not. What would the average effect of treatment have been for C and D, the untreated? Give a number.`,a:v,
  ex:`For C: ${M(Y1[2]-Y0[2])}; for D: ${M(Y1[3]-Y0[3])}; mean ${f2(v)}. This average effect on the untreated need not equal the effect on the treated.`}}],
['standard errors,sample size','Sample size for a target standard error',()=>{const S=R(10,40),se=pick([0.5,1]);const n=(S/se)**2;
  return{q:`An outcome has standard deviation ${S}. How many observations are needed for the standard error of its sample mean to be ${se}?`,a:n,ex:`S/√n = ${se} gives √n = ${S/se} and n = ${n}.`}}],
['t-statistic,standard errors','Significance of a difference in means',()=>{const S=R(5,20),n=pick([100,200,400]),d=R(5,40)/10;const se=S*Math.sqrt(2/n),t=d/se;
  return{q:`Treatment and control groups each have ${n} people, the outcome's standard deviation is ${S}, and the treatment group's mean is ${d} higher. What is the <i>t</i>-statistic for the difference? Give it to 2 decimal places.`,a:DP(t,2),
  ex:`SE = ${S} √(2/${n}) = ${se.toFixed(4)}, so t = ${d}/${se.toFixed(4)} = ${t.toFixed(2)}.`}}],
['matching,regression weights','Matching and regression disagree',()=>{for(;;){const nA=R(3,8),kA=1,nB=R(3,8),kB=Math.floor(nB/2),dA=R(-10,10)*1000,dB=R(5,30)*1000;if(dA===dB||kB<1)continue;
  const m=(nA*dA+nB*dB)/(nA+nB),wA=kA*(nA-kA)/nA,wB=kB*(nB-kB)/nB,rg=(wA*dA+wB*dB)/(wA+wB);
  return{q:`Group A: ${nA} students, ${kA} at a private college, private–public earnings gap $${M(dA.toLocaleString('en-US'))}. Group B: ${nB} students, ${kB} private, gap $${M(dB.toLocaleString('en-US'))}. By how many dollars does the regression estimate (weights <i>n</i><i>p</i>(1 − <i>p</i>)) exceed the matching estimate (weights <i>n</i>)? Give it to the nearest dollar, negative if smaller.`,a:{n:rg-m,tol:.51,show:M(Math.round(rg-m).toLocaleString('en-US'))},
  ex:`Matching: ${Math.round(m).toLocaleString('en-US')}. Regression weights ${fr(kA*(nA-kA),nA)} and ${fr(kB*(nB-kB),nB)} give ${Math.round(rg).toLocaleString('en-US')}. Difference: ${M(Math.round(rg-m).toLocaleString('en-US'))}. Regression leans on the group with the more even mix of private and public.`}}}],
['omitted variables bias,regression','Recovering the omitted coefficient',()=>{const L=R(4,10)/100,g=R(2,20)/100,p=R(1,10)/10,S=+(L+g*p).toFixed(4);
  return{q:`A short regression gives a schooling coefficient of ${S}; adding an ability score gives a long-regression schooling coefficient of ${L.toFixed(2)}. Regressing ability on schooling gives a slope of ${p.toFixed(1)}. What is the coefficient on ability in the long regression? Give it to 3 decimal places.`,a:DP((S-L)/p,3),
  ex:`Short − long = γ × ${p.toFixed(1)}, so γ = (${S} − ${L.toFixed(2)})/${p.toFixed(1)} = ${((S-L)/p).toFixed(3)}.`}}],
['regression,covariance','A slope from summary statistics',()=>{const sx=R(2,8),sy=R(2,12),r=R(-9,9)/10||.5;const b=r*sy/sx;
  return{q:`<i>X</i> has standard deviation ${sx}, <i>Y</i> has standard deviation ${sy}, and their correlation is ${M(r)}. What is the slope from regressing <i>Y</i> on <i>X</i>? Give it to 3 decimal places.`,a:DP(b,3),
  ex:`β = C(Y, X)/V(X) = r·σ<sub>Y</sub>σ<sub>X</sub>/σ<sub>X</sub>² = ${M(r)} × ${sy}/${sx} = ${M(b.toFixed(3))}.`}}],
['wald estimator,compliers','A Wald estimate with always-takers',()=>{const at=pr(5,20),c=pr(30,60),eff=R(-10,20)/10,y0=R(40,60);const rf=+(c*eff).toFixed(3);
  return{q:`In a lottery study, ${Math.round(at*100)}% of losers take the treatment anyway and ${Math.round((at+c)*100)}% of winners take it. Mean outcomes are ${(y0+rf).toFixed(3)} for winners and ${y0} for losers. What is the IV estimate of the effect of treatment? Give it to 2 decimal places.`,a:DP(rf/c,2),
  ex:`First stage ${(at+c).toFixed(2)} − ${at.toFixed(2)} = ${c.toFixed(2)}; reduced form ${rf}. IV = ${rf}/${c.toFixed(2)} = ${(rf/c).toFixed(2)}.`}}],
['first stage,two-stage least squares','First stage from the other two',()=>{const iv=R(2,9)/10,fs=pick([.25,.4,.5,.8]),rf=+(iv*fs).toFixed(3);
  return{q:`An IV estimate of a treatment's effect is ${iv}, and the reduced form (the instrument's effect on the outcome) is ${rf}. What is the first stage? Give it to 2 decimal places.`,a:DP(fs,2),ex:`First stage = reduced form/IV = ${rf}/${iv} = ${fs}.`}}],
['sharp rd,regression','RD with different slopes',()=>{const a=R(50,70),r=R(2,10),g1=R(-10,10)/10,g2=(R(-10,9)||10)/10,x=pick([-1,-.5,.5,1]);const y=a+(x>=0?r+(g1+g2)*x:g1*x);
  return{q:`An RD regression with an interaction gives <i>Y</i> = ${a} + ${r}·D ${sg(g1)}·<i>x</i> ${sg(g2)}·D·<i>x</i>, where <i>x</i> is the running variable minus the cutoff and D = 1 when <i>x</i> ≥ 0. What is the predicted outcome at <i>x</i> = ${M(x)}? Give it to 2 decimal places.`,a:DP(y,2),
  ex:x>=0?`D = 1: ${a} + ${r} + (${M(g1)} + ${M(g2)}) × ${x} = ${y.toFixed(2)}.`:`D = 0: ${a} + ${M(g1)} × ${M(x)} = ${y.toFixed(2)}.`}}],
['fuzzy rd,first stage','Enrolment jump needed',()=>{const eff=pick([.25,.5,.6,.75]),fs=R(20,90)/100,rf=+(fs*eff).toFixed(4);
  return{q:`At an admissions cutoff, test scores jump by ${rf} standard deviations, and the fuzzy RD estimate of the effect of enrolling is ${eff}. By how much did the probability of enrolling jump at the cutoff? Give it to 2 decimal places.`,a:DP(fs,2),ex:`Fuzzy RD = jump in outcome/jump in enrolment, so the enrolment jump is ${rf}/${eff} = ${fs.toFixed(2)}.`}}],
['difference-in-differences,counterfactuals','Effect from a counterfactual',()=>{const t0=R(30,60),dc=R(-8,8),e=R(-6,10);const t1=t0+dc+e;
  return{q:`A treated city's outcome rose from ${t0} to ${t1}. A comparison city changed by ${M(dc)} over the same period. Under parallel trends, what is the effect of the treatment?`,a:e,ex:`Counterfactual: ${t0} + ${M(dc)} = ${t0+dc}. Effect: ${t1} − ${t0+dc} = ${M(e)}.`}}],
['regression dd,difference-in-differences','Reading a DD regression',()=>{const a=R(20,40),b=R(-5,5),g=R(-5,5),d=R(-4,8);const t1=a+b+g+d,c1=a+g;
  return{q:`In the regression <i>Y</i> = α + β·TREAT + γ·POST + δ·(TREAT × POST), α = ${a}, β = ${M(b)} and γ = ${M(g)}. The treated group's mean after treatment is ${t1}. What is δ?`,a:d,ex:`The treated-after mean is α + β + γ + δ = ${a} + ${M(b)} + ${M(g)} + δ = ${t1}, so δ = ${M(d)}.`}}],
['mincer equation,experience','Experience at the same predicted earnings',()=>{const b2=R(5,10)/10000,X=R(20,35),b1=+(2*b2*X).toFixed(4),x0=R(2,12);
  return{q:`In ln <i>Y</i> = … + ${b1}·<i>X</i> − ${b2}·<i>X</i><sup>2</sup>, a worker with ${x0} years of experience has the same predicted earnings as a worker with how many years (other things equal, other than ${x0})?`,a:2*X-x0,ex:`The profile is symmetric about its peak at ${b1}/(2 × ${b2}) = ${X}, so the other value is 2 × ${X} − ${x0} = ${2*X-x0}.`}}],
['measurement error,reliability','True return from an attenuated one',()=>{const rel=pick([.5,.6,.75,.8]),b=R(5,15)/100,ob=+(b*rel).toFixed(4);
  return{q:`OLS gives a return to schooling of ${ob}. Schooling is measured with classical error, with true variance ${rel*100} and error variance ${100-rel*100}. What is the return corrected for measurement error? Give it to 3 decimal places.`,a:DP(b,3),
  ex:`Reliability = ${rel*100}/100 = ${rel}. Corrected: ${ob}/${rel} = ${b.toFixed(3)}.`}}],
['quarter of birth,wald estimator','A first stage for quarter of birth',()=>{const r=R(6,12)/100,ds=pick([.08,.1,.12,.15]),dy=+(r*ds).toFixed(4);
  return{q:`Men born in the fourth quarter earn ${dy} more in log weekly wages than those born in the first. If the return to schooling is ${r.toFixed(2)} and quarter of birth affects wages only through schooling, how many more years of schooling must fourth-quarter men have? Give it to 2 decimal places.`,a:DP(ds,2),ex:`Wald: ${r.toFixed(2)} = ${dy}/Δs, so Δs = ${dy}/${r.toFixed(2)} = ${ds.toFixed(2)}.`}}],
['difference-in-differences,minimum wage','A DD in percent terms',()=>{const a=R(18,24),b=R(20,25),ga=R(-5,5),gb=R(-10,0);const a1=a*(1+ga/100),b1=b*(1+gb/100);
  return{q:`Employment per store went from ${a} to ${a1.toFixed(2)} in the treated state and from ${b} to ${b1.toFixed(2)} in the comparison state. Using percentage changes, what is the DD estimate, in percentage points? Give it to 1 decimal place.`,a:DP(ga-gb,1),
  ex:`Treated: ${M(ga)}%; comparison: ${M(gb)}%; DD = ${M(ga-gb)} percentage points.`}}]]};

course('cau',{fresh:1,chs:{1:'Randomized trials',2:'Regression',3:'Instrumental variables',4:'Regression discontinuity designs',5:'Differences-in-differences',6:'The wages of schooling',CK:'Card and Krueger (1994)'},secs:SECS,fin:FIN});}
