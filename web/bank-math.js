// g: generated problems, new numbers every time. Each returns {q, a, ex, tol?}.
mod({id:'prf',sub:'math',sym:'Pf',st:1,h:24,t:'Proof and sets',pre:['logic'],
sum:'The language everything later is written in. Axler assumes you can read and write short proofs.',
ideas:['Four methods cover most early proofs: direct, contrapositive, contradiction and induction.','To prove a "for all" claim, take an arbitrary element. To disprove it, one counterexample is enough.','A function is injective if it never merges inputs, and surjective if it hits the whole codomain. Infinite sets are compared by bijections.'],
read:[['Hammack, Book of Proof','https://richardhammack.github.io/BookOfProof/','Free. Parts I–III, with the odd exercises.'],['Velleman, How to Prove It','','A slower alternative.']],
task:'Prove that √2 is irrational and that there are infinitely many primes, from memory.',
q:[
['induction proof,proof','In a proof by induction, the inductive step shows that...','if the claim holds for n, it holds for n + 1','the claim holds for n + 1','the claim holds for every value of n that has been tested','the claim holds for n = 1','It proves a conditional. Together with the base case this reaches every natural number.'],
['proof,quantifiers','To disprove "every continuous function is differentiable" you need...','one continuous function that is not differentiable','a proof that no continuous function is differentiable','every non-differentiable function','a function that is neither','|x| at 0 is enough. The negation of "every" is "some ... not".'],
['functions,injective and surjective','f: ℝ → ℝ, f(x) = x² is...','neither injective nor surjective','injective but not surjective, as x ≥ 0','surjective only','bijective','f(2) = f(−2), and nothing maps to −1.'],
['cardinality,injective and surjective','Cantor\'s diagonal argument shows that...','no list of real numbers can contain them all','the rationals are uncountable','all infinite sets turn out to have the same size in the end','the reals do not exist','Any proposed list misses the number that differs from the nth entry in the nth digit.'],
['conditionals,proof','To prove "P if and only if Q" you must show...','P implies Q and Q implies P','P implies Q only','P and Q are both true','not P implies Q and not Q implies P','Each direction is a separate proof.']],
g:[['cardinality,sets','How many subsets',()=>{let n=R(4,9);return{q:`A set has ${n} elements. How many subsets does it have?`,a:2**n,ex:`Each element is in or out: 2<sup>${n}</sup> = ${2**n}.`}}]]});

mod({id:'ca1',sub:'math',sym:'C1',st:1,h:40,t:'Calculus I',pre:[],
sum:'Rates of change and accumulated totals, and the theorem that joins them. Physics and economics both start here.',
ideas:['The derivative is the best linear approximation at a point. Linear algebra generalises exactly this idea.','The fundamental theorem says that integrating a rate of change gives the net change.','At an interior maximum or minimum of a differentiable function the derivative is zero, but a zero derivative does not guarantee one.'],
read:[['OpenStax, Calculus Volume 1','https://openstax.org/details/books/calculus-volume-1','Free. Work the problems.'],['3Blue1Brown, Essence of Calculus','https://www.3blue1brown.com/topics/calculus','For the pictures.'],['Spivak, Calculus','','If you want the rigorous version now.']],
task:'Derive the derivative of x² from the limit definition, then explain the result with a picture of a growing square.',
q:[
['derivative,linear approximation','The derivative f′(a) is best thought of as...','the slope of the best linear approximation to f near a','the average value that f takes over a small interval around a','the area under f up to a','the value of f just after a','f(a + h) ≈ f(a) + f′(a)h for small h.'],
['fundamental theorem of calculus,integral','If v(t) is velocity, ∫ v dt from 0 to 5 gives...','net displacement over those 5 seconds','total distance travelled over those 5 seconds','acceleration at t = 5','average velocity','Distance would need |v|. Backwards motion cancels forwards motion in the integral.'],
['optimization,derivative','f′(a) = 0 guarantees that...','the tangent at a is horizontal','a is a maximum','a is a maximum or a minimum','f is constant near a','x³ at 0 has zero slope and no extremum.'],
['chain rule,derivative','The derivative of sin(x²) is...','2x cos(x²)','cos(x²)','2x sin(x)','cos(2x)','Outer derivative at the inner function, times the inner derivative.'],
['exponential growth,derivative','Which functions satisfy f′ = f?','f(x) = Ce<sup>x</sup>','f(x) = x<sup>e</sup>','f(x) = sin x','f(x) = ln x','Growth proportional to size is the signature of the exponential. It returns in decay, interest and kinetics.']],
g:[['derivative,power rule','Derivative at a point',()=>{let a=R(2,6),n=R(2,4),x=R(1,3);return{q:`f(x) = ${a}x<sup>${n}</sup>. Find f′(${x}).`,a:a*n*x**(n-1),ex:`f′(x) = ${a*n}x<sup>${n-1}</sup>, so f′(${x}) = ${a*n*x**(n-1)}.`}}],
['integral,fundamental theorem of calculus','Definite integral',()=>{let a=R(1,5)*2,b=R(2,5),c=R(1,6);return{q:`Evaluate ∫ from 0 to ${b} of (${a}x + ${c}) dx.`,a:a/2*b*b+c*b,ex:`Antiderivative: ${a/2}x² + ${c}x. At ${b}: ${a/2*b*b} + ${c*b} = ${a/2*b*b+c*b}.`}}],
['optimization,derivative','Maximum of a quadratic',()=>{let k=R(2,9),h=R(1,12);return{q:`For which x is f(x) = −x² + ${2*k}x + ${h} largest?`,a:k,ex:`f′(x) = −2x + ${2*k} = 0 gives x = ${k}. The second derivative is −2, so it is a maximum.`}}]]});

mod({id:'li1',sub:'math',sym:'L1',st:1,h:30,t:'Vector spaces (Axler 1–2)',pre:['prf'],
sum:'Linear Algebra Done Right, chapters 1 and 2: the setting, and why dimension makes sense.',
ideas:['A vector space is anything you can add and scale by the usual rules: lists, polynomials, functions.','A list is linearly independent if the only combination giving 0 is the trivial one. It spans if every vector is a combination of it. A basis does both.','In a finite-dimensional space, no independent list is longer than a spanning list. This is what makes dimension well defined.'],
read:[['Axler, Linear Algebra Done Right, 4th ed., chs 1–2','https://linear.axler.net/','Free from the author. Do at least six exercises a section.'],['3Blue1Brown, Essence of Linear Algebra','https://www.3blue1brown.com/topics/linear-algebra','Watch alongside for geometry.']],
task:'Show that the polynomials p of degree at most 4 with p(2) = 0 form a subspace, and find a basis.',
q:[
['subspaces','Which is a subspace of ℝ²?','{(x, y) : y = 3x}','{(x, y) : y = 3x + 1}','{(x, y) : xy = 0}','{(x, y) : x ≥ 0}','A subspace contains 0 and is closed under addition and scaling. The two axes together fail addition.'],
['linear independence','A list of vectors is linearly dependent exactly when...','some vector in it is in the span of the others','it contains two equal lengths','every vector in it is a scalar multiple of the first one','it spans the space','This is the linear dependence lemma, the engine of chapter 2.'],
['basis,dimension','Every basis of a finite-dimensional space has...','the same length','the same first vector','orthogonal vectors','only unit vectors','Compare two bases both ways using "independent lists are no longer than spanning lists".'],
['direct sum,subspaces','U + W is a direct sum exactly when...','U ∩ W = {0}','U ∩ W is empty','U ∪ W = V','dim U = dim W','The intersection always contains 0, so it is never empty. For three or more subspaces, pairwise trivial intersection is not enough.'],
['vector space,polynomials','Is the set of all real polynomials finite-dimensional?','No: any finite list has a largest degree, so it cannot span','Yes, with dimension equal to the largest degree','Yes, because every single polynomial has only finitely many nonzero terms','No, because polynomials cannot be scaled','Each polynomial is finite, but there is no bound that works for all of them.']],
g:[['dimension,subspaces','Dimension of a sum',()=>{let u=R(3,6),w=R(3,6),i=R(1,2);return{q:`dim U = ${u}, dim W = ${w} and dim(U ∩ W) = ${i}. Find dim(U + W).`,a:u+w-i,ex:`dim(U+W) = dim U + dim W − dim(U∩W) = ${u} + ${w} − ${i} = ${u+w-i}.`}}],
['dimension,polynomials','Dimension of polynomials',()=>{let n=R(3,9);return{q:`What is the dimension of the space of real polynomials of degree at most ${n}?`,a:n+1,ex:`1, x, …, x<sup>${n}</sup> is a basis with ${n+1} vectors. The constant counts.`}}]]});

mod({id:'li2',sub:'math',sym:'L2',st:2,h:34,t:'Linear maps (Axler 3)',pre:['li1'],
sum:'The maps that respect the structure. Matrices come second, as a way of writing maps down.',
ideas:['The fundamental theorem of linear maps: dim V = dim null T + dim range T.','Injective means the null space is {0}. On a finite-dimensional space, an operator is injective exactly when it is surjective.','A matrix records where a basis goes. Matrix multiplication is defined the way it is so that it matches composition.','Quotients and duals feel abstract at first, but they explain rank and transpose cleanly.'],
read:[['Axler, ch. 3','https://linear.axler.net/','The longest chapter. Split 3A–3D from 3E–3F.']],
task:'Use the fundamental theorem to prove that a homogeneous system with more variables than equations has a nonzero solution.',
q:[
['linear maps,null space','A linear map T is injective exactly when...','null T = {0}','range T = {0}','null T is the whole space','T has a square matrix','If Tu = Tv then T(u − v) = 0.'],
['rank-nullity,dimension,linear maps','Can a linear map from ℝ⁵ to ℝ³ be injective?','No, since its null space has dimension at least 2','Yes, as long as its 3×5 matrix has the largest possible rank','Yes, if it is surjective','Only if it is zero','5 = dim null + dim range, and dim range is at most 3.'],
['matrices,linear maps','The columns of the matrix of T are...','the coordinates of T applied to each basis vector','the basis of the null space','the eigenvectors of T, scaled by their eigenvalues in order','the rows of T inverse','Column k holds the coefficients of Tv<sub>k</sub> in the output basis.'],
['linear maps,injective and surjective,dimension','On an infinite-dimensional space, an injective operator...','need not be surjective','must be surjective','cannot exist','must be the identity','The right shift (x₁, x₂, …) → (0, x₁, x₂, …) is injective and misses vectors with nonzero first entry.'],
['matrices,composition','Why is matrix multiplication not commutative?','Composing maps in a different order usually gives a different map','Matrices are not numbers','The determinant of a product depends on the order in which you multiply','Rows and columns have different lengths','Rotate then reflect is different from reflect then rotate.']],
g:[['rank-nullity,null space,dimension','Rank–nullity',()=>{let n=R(6,12),r=R(2,5);return{q:`T: ℝ<sup>${n}</sup> → ℝ<sup>${r+R(0,3)}</sup> has range of dimension ${r}. What is the dimension of its null space?`,a:n-r,ex:`dim null T = ${n} − ${r} = ${n-r}. The size of the target space does not matter.`}}],
['matrices,composition','Matrix product entry',()=>{let m=Array.from({length:8},()=>R(-3,5)),[a,b,c,d,e,f,g,h]=m;return{q:`A = [[${a}, ${b}], [${c}, ${d}]] and B = [[${e}, ${f}], [${g}, ${h}]], written row by row. Find the top-left entry of AB.`,a:a*e+b*g,ex:`First row of A times first column of B: (${a})(${e}) + (${b})(${g}) = ${a*e+b*g}.`}}]]});

mod({id:'ca2',sub:'math',sym:'C2',st:2,h:36,t:'Calculus II',pre:['ca1'],
sum:'Techniques of integration, infinite series, and approximating functions by polynomials.',
ideas:['Substitution undoes the chain rule, and integration by parts undoes the product rule.','Terms going to zero is needed for a series to converge, but not sufficient: the harmonic series diverges.','Taylor polynomials match a function\'s derivatives at a point. Most physics approximations are the first one or two terms.'],
read:[['OpenStax, Calculus Volume 2','https://openstax.org/details/books/calculus-volume-2','Integration, series, Taylor.']],
task:'Use a Taylor series to explain why sin θ ≈ θ works for small pendulum swings, and estimate the error at 20°.',
q:[
['series,convergence','If the terms aₙ go to 0, then Σaₙ...','may converge or diverge','must converge, by the ratio test','must diverge','must equal 0','Σ1/n diverges while Σ1/n² converges.'],
['Taylor series,linear approximation','Near x = 0, e<sup>x</sup> is approximately...','1 + x + x²/2','x + x²/2','1 + x²','1 − x + x²/2','Every derivative of e<sup>x</sup> at 0 is 1, giving terms xⁿ/n!.'],
['integral,integration by parts','Which integral calls for integration by parts?','∫ x e<sup>x</sup> dx','∫ 2x e<sup>x²</sup> dx','∫ cos(3x) dx','∫ 1/x dx','Differentiating x simplifies it. The second is a substitution with u = x².'],
['improper integrals,convergence','∫ from 1 to ∞ of 1/x<sup>p</sup> dx converges when...','p > 1','p < 1','p = 1 only','p > 0','The same threshold governs the series Σ1/n<sup>p</sup>.']],
g:[['series,geometric series','Geometric series',()=>{let a=R(2,9),d=R(2,5);return{q:`Sum the infinite series ${a} + ${a}/${d} + ${a}/${d**2} + … (2 decimals is fine).`,a:a*d/(d-1),tol:.01,ex:`a/(1 − r) with r = 1/${d}: ${a}·${d}/${d-1} ≈ ${(a*d/(d-1)).toFixed(3)}.`}}]]});

mod({id:'prb',sub:'math',sym:'Pr',st:2,h:30,t:'Probability and statistics',pre:['ca1'],
sum:'Reasoning under uncertainty. It feeds directly into econometrics, statistical physics and epistemology.',
ideas:['Conditional probability is where intuition fails most. Bayes\' theorem turns P(evidence | cause) into P(cause | evidence) using base rates.','Expectation is linear even when variables are dependent. Variance adds only when they are uncorrelated.','By the central limit theorem, averages of many independent draws are roughly normal, with spread shrinking like 1/√n.'],
read:[['Blitzstein & Hwang, Introduction to Probability','https://projects.iq.harvard.edu/stat110','With the free Stat 110 lectures.'],['OpenStax, Introductory Statistics 2e','https://openstax.org/details/books/introductory-statistics-2e','For tests and intervals.']],
task:'Simulate the Monty Hall problem 1,000 times, then derive the answer with Bayes\' theorem.',
q:[
['conditional probability,Bayesian updating','P(A | B) equals P(B | A) when...','P(A) = P(B), with both nonzero','always','A and B are independent of each other','A and B cannot both happen','Bayes: P(A|B) = P(B|A)P(A)/P(B). Mixing these two up is the prosecutor\'s fallacy.'],
['expectation','Expectation satisfies E[X + Y] = E[X] + E[Y]...','always, provided the expectations exist','only if X and Y are independent of each other','only if X and Y are uncorrelated','only for normal variables','Linearity needs no independence, which is what makes it so useful.'],
['p-value,hypothesis testing,conditional probability','A p-value of 0.03 means that...','data at least this extreme would occur 3% of the time if the null were true','there is a 3% chance that the null is true and a 97% chance that the effect is real','the effect is large','97% of replications will succeed','It is a probability of data given a hypothesis, not of the hypothesis given data.'],
['central limit theorem,sampling,expectation','To halve the standard error of a mean, you need...','four times the sample','twice the sample','half the sample','√2 times the sample','Standard error is σ/√n.'],
['independence,conditional probability','A fair coin lands heads five times running. The chance of heads next is...','1/2','less than 1/2','more than 1/2','1/64','Tosses are independent. 1/64 is the chance of six heads in a row seen from the start.']],
g:[['Bayesian updating,base rates,conditional probability','Bayes with a test',()=>{let b=[1,2,5,10][R(0,3)],s=[80,90,95][R(0,2)],f=[5,10][R(0,1)],p=b*s/(b*s+(100-b)*f)*100;return{q:`${b}% of people have a trait. A test detects it ${s}% of the time and gives false positives ${f}% of the time. Given a positive, what is the probability of the trait, in percent?`,a:p,tol:.6,ex:`Per 10,000 people: ${b*s} true positives and ${(100-b)*f} false positives. ${b*s}/${b*s+(100-b)*f} ≈ ${p.toFixed(1)}%.`}}],
['expectation','Expected value',()=>{let w=R(5,20)*2,p=[10,20,25,50][R(0,3)],c=R(1,6);return{q:`A game costs $${c} to play and pays $${w} with probability ${p}%. What is your expected net gain in dollars?`,a:w*p/100-c,tol:.01,ex:`${w} × ${p/100} − ${c} = ${(w*p/100-c).toFixed(2)}.`}}]]});

mod({id:'li3',sub:'math',sym:'L3',st:3,h:32,t:'Eigenvalues (Axler 4–5)',pre:['li2'],
sum:'Axler\'s signature move: eigenvalues through polynomials and invariant subspaces, with no determinants.',
ideas:['An eigenvector spans a line that the operator maps into itself. Finding invariant subspaces is how we break operators into simple pieces.','Every operator on a nonzero finite-dimensional complex space has an eigenvalue, because complex polynomials factor.','The eigenvalues are exactly the zeros of the minimal polynomial. T is diagonalizable exactly when that polynomial is a product of distinct linear factors.'],
read:[['Axler, chs 4–5','https://linear.axler.net/','Chapter 4 is short. Know the existence proof in 5B by heart.']],
task:'Diagonalise the Fibonacci matrix [[0,1],[1,1]] and recover a closed formula for the Fibonacci numbers.',
q:[
['eigenvalues','v is an eigenvector of T with eigenvalue λ when...','v ≠ 0 and Tv = λv','Tv = λv for some v, possibly 0','Tv = v + λ','T = λI','Zero is excluded, or every number would be an eigenvalue.'],
['eigenvalues,complex numbers','Which operator on ℝ² has no real eigenvalue?','Rotation by 90°','Reflection across a line','Projection onto a line','Scaling by 2','No line through 0 is kept in place. Over ℂ its eigenvalues are ±i.'],
['eigenvalues,linear independence','Eigenvectors for distinct eigenvalues are always...','linearly independent','orthogonal to each other','unit length','a basis','So an operator on an n-dimensional space has at most n distinct eigenvalues. Orthogonality needs a normal operator.'],
['diagonalization,minimal polynomial','[[1,1],[0,1]] is not diagonalizable because...','its eigenvectors span only a line','it has no eigenvalues','it is not invertible, as its rows are equal','its entries are not distinct','Its minimal polynomial is (z − 1)², which has a repeated factor.'],
['eigenvalues,polynomials,complex numbers','Why does Axler\'s existence proof for eigenvalues need complex scalars?','It factors a polynomial into linear factors','It divides by a determinant','It uses an inner product','It needs a vector space with infinitely many vectors','v, Tv, …, Tⁿv is dependent, giving p(T)v = 0. Factoring p shows that some T − λI is not injective.']],
g:[['eigenvalues','Eigenvalues of a triangular matrix',()=>{let a=R(-4,6),d=R(-4,6),b=R(1,9);if(a==d)d++;return{q:`Find the larger eigenvalue of [[${a}, ${b}], [0, ${d}]].`,a:Math.max(a,d),ex:`For an upper-triangular matrix the eigenvalues are the diagonal entries: ${a} and ${d}.`}}],
['eigenvalues,diagonalization','Powers through eigenvectors',()=>{let l=R(2,4),k=R(2,4),c=R(2,5);return{q:`Tv = ${l}v. If T<sup>${k}</sup>(${c}v) = m·v, what is m?`,a:c*l**k,ex:`Each application multiplies by ${l}: ${c} × ${l}<sup>${k}</sup> = ${c*l**k}.`}}]]});

mod({id:'li4',sub:'math',sym:'L4',st:3,h:36,t:'Inner products and spectra (Axler 6–7)',pre:['li3'],
sum:'Length and angle enter, and the spectral theorem and singular value decomposition follow. This is the mathematics of quantum mechanics.',
ideas:['Gram–Schmidt turns any basis into an orthonormal one, where coordinates are just inner products.','Orthogonal projection gives the closest point in a subspace. Least squares regression is exactly this.','Spectral theorem: real self-adjoint operators, and complex normal ones, have an orthonormal basis of eigenvectors.','Every linear map has a singular value decomposition, with no conditions at all.'],
read:[['Axler, chs 6–7','https://linear.axler.net/','The fourth edition expands the treatment of singular values.']],
task:'Derive the best-fit line through three points as an orthogonal projection.',
q:[
['orthogonality,projection','The point of a subspace U closest to v is...','the orthogonal projection of v onto U','the vector in U with the same length as v','0','any basis vector of U','Pythagoras: any other point adds a perpendicular error.'],
['inner product,Cauchy-Schwarz','Cauchy–Schwarz says |⟨u, v⟩| is at most...','‖u‖ ‖v‖','‖u‖ + ‖v‖','‖u + v‖','‖u‖² ‖v‖²','Equality holds exactly when one vector is a multiple of the other.'],
['spectral theorem,self-adjoint operators,eigenvalues','Eigenvalues of a self-adjoint operator are...','real','positive','distinct','imaginary','This is why quantum observables are self-adjoint: measured values must be real.'],
['singular values,eigenvalues','The singular values of T are...','the nonnegative square roots of the eigenvalues of T*T','the eigenvalues of T','the diagonal entries of T','the absolute values of the eigenvalues of T, listed in decreasing order','T*T is positive even when T has no eigenvalues or is not square.'],
['projection,regression,orthogonality','In least squares regression, the residual vector is...','orthogonal to every regressor','zero','parallel to the fitted values','in the span of the regressors','Fitted values are the projection of y onto the span of the regressors.']],
g:[['inner product,orthogonality','Make it orthogonal',()=>{let a=R(1,5),b=R(1,5),k=R(1,4);return{q:`For which t is (${a}, ${b}) orthogonal to (${b*k}, t)?`,a:-a*k,ex:`${a}·${b*k} + ${b}t = 0 gives t = −${a*k}.`}}]]});

mod({id:'mvc',sub:'math',sym:'Mv',st:3,h:40,t:'Multivariable calculus and ODEs',pre:['ca2','li2'],
sum:'Calculus in several dimensions, and equations whose unknown is a function. Needed for electromagnetism and consumer theory.',
ideas:['The derivative of a map ℝⁿ → ℝᵐ is a linear map, written as the Jacobian matrix.','The gradient points in the direction of steepest increase and is perpendicular to level sets. Lagrange multipliers follow from this.','Linear systems x′ = Ax are solved by eigenvectors. Signs of the real parts decide stability.'],
read:[['OpenStax, Calculus Volume 3','https://openstax.org/details/books/calculus-volume-3',''],['MIT OCW 18.03, Differential Equations','https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/','']],
task:'Maximise xy subject to x + y = 10, with substitution and then Lagrange multipliers. Interpret λ.',
q:[
['gradient,derivative','The gradient of f at a point is perpendicular to...','the level set of f through that point','the direction of steepest increase','every direction','the position vector','Moving along a level set does not change f.'],
['Lagrange multipliers,optimization,gradient','At a constrained optimum, the gradients of f and of the constraint g are...','parallel','perpendicular','both zero','equal','Otherwise you could move along the constraint and improve f.'],
['differential equations,eigenvalues','For x′ = Ax, solutions decay to 0 from every start when...','all eigenvalues of A have negative real part','all eigenvalues of A are real and less than one','A is invertible','A has determinant 1','Each mode behaves like e<sup>λt</sup>.'],
['divergence theorem,fundamental theorem of calculus','The divergence theorem equates...','flux out through a closed surface with total divergence inside','circulation round a closed loop with the total curl through the surface inside','the gradient with the curl','volume with surface area','Like the fundamental theorem, it trades a boundary for an interior. Gauss\'s law is one use.']],
g:[['differential equations,exponential decay,half-life','Exponential decay',()=>{let h=R(2,9),k=R(2,4),n=R(1,5)*160;return{q:`y′ = −ky with half-life ${h} hours. Starting from ${n}, what is y after ${h*k} hours?`,a:n/2**k,ex:`${h*k} hours is ${k} half-lives: ${n}/2<sup>${k}</sup> = ${n/2**k}.`}}],
['gradient,partial derivatives','Partial derivative',()=>{let a=R(2,6),x=R(1,4),y=R(1,4);return{q:`f(x, y) = ${a}x²y. Find ∂f/∂x at (${x}, ${y}).`,a:2*a*x*y,ex:`Treat y as constant: ∂f/∂x = ${2*a}xy = ${2*a*x*y}.`}}]]});

mod({id:'rea',sub:'math',sym:'Re',st:4,h:44,t:'Real analysis',pre:['ca2','prf'],
sum:'Calculus proved. The payoff is knowing which steps are safe.',
ideas:['Completeness is what separates ℝ from ℚ: every nonempty set bounded above has a least upper bound.','Epsilon–delta definitions are games with quantifiers, and order matters: uniform continuity swaps two of them.','On a closed bounded interval, continuous functions are bounded, reach their maximum and are uniformly continuous.'],
read:[['Abbott, Understanding Analysis','','The friendliest rigorous text. Chapters 1–6.'],['Tao, Analysis I','','Builds the number systems from scratch.']],
task:'Prove the intermediate value theorem from the least upper bound property.',
q:[
['completeness,limits','Which set shows that ℚ is not complete?','{q in ℚ : q² < 2}','{q in ℚ : q < 2}','{1/n : n ≥ 1}','the integers','It is bounded above in ℚ but has no least upper bound there.'],
['limits,quantifier order,quantifiers','In uniform continuity, unlike ordinary continuity, δ...','may not depend on the point x','may not depend on ε','must equal ε','must be the same for all functions','One δ must work everywhere at once. This is again ∃∀ against ∀∃.'],
['compactness,optimization','A continuous function on [0, 1]...','attains a maximum','must be differentiable somewhere','must be increasing','can be unbounded','On (0, 1) it can fail: 1/x is unbounded.'],
['convergence,limits','The pointwise limit of continuous functions is...','not necessarily continuous','always continuous, if the domain is closed','never continuous','always differentiable','xⁿ on [0, 1] converges to a function with a jump at 1. Uniform convergence would preserve continuity.']]});

mod({id:'li5',sub:'math',sym:'L5',st:4,h:34,t:'Structure and determinants (Axler 8–9)',pre:['li4'],
sum:'The finish of the book: generalized eigenvectors, Jordan form, then determinants from alternating forms.',
ideas:['Over ℂ, generalized eigenspaces always break the space into a direct sum, even when ordinary eigenspaces fall short.','Jordan form is the closest to diagonal that every complex operator can reach.','The determinant measures signed volume change. Axler gets it from alternating multilinear forms, so its properties become natural.'],
read:[['Axler, chs 8–9','https://linear.axler.net/','Chapter 9 is new and includes tensor products.']],
task:'Explain to a friend why det(AB) = det(A)det(B) in terms of volume, then prove it Axler\'s way.',
q:[
['determinant','det T = 0 exactly when T...','is not invertible','is the zero map','has no eigenvalues','is self-adjoint','Volume is flattened, so something nonzero maps to 0.'],
['generalized eigenvectors,eigenvalues','v is a generalized eigenvector for λ when v ≠ 0 and...','(T − λI)<sup>k</sup>v = 0 for some k','Tv = λ<sup>k</sup>v','T<sup>k</sup>v = v','(T − λI)v = v','Ordinary eigenvectors are the case k = 1.'],
['trace,eigenvalues','Over ℂ, the trace equals...','the sum of the eigenvalues with multiplicity','the product of the eigenvalues with multiplicity','the number of eigenvalues','the largest eigenvalue','The determinant is the product. Both are independent of the basis chosen.'],
['Cayley-Hamilton,minimal polynomial','The Cayley–Hamilton theorem says that every operator...','satisfies its own characteristic polynomial','has a real eigenvalue','is diagonalizable','commutes with every other operator on the space','So the minimal polynomial divides the characteristic polynomial.']],
g:[['determinant','2×2 determinant',()=>{let a=R(-5,6),b=R(-5,6),c=R(-5,6),d=R(-5,6);return{q:`Find the determinant of [[${a}, ${b}], [${c}, ${d}]].`,a:a*d-b*c,ex:`ad − bc = (${a})(${d}) − (${b})(${c}) = ${a*d-b*c}.`}}],
['trace,determinant,eigenvalues','Product of eigenvalues',()=>{let p=R(2,7),q=R(1,6);return{q:`A 2×2 matrix has trace ${p+q} and one eigenvalue ${p}. What is its determinant?`,a:p*q,ex:`The other eigenvalue is ${p+q} − ${p} = ${q}. The product is ${p*q}.`}}]]});

mod({id:'alg',sub:'math',sym:'Ag',st:4,h:36,t:'Abstract algebra',pre:['prf','li1'],
sum:'Groups, rings and fields: symmetry and arithmetic in general.',
ideas:['A group captures symmetry: an associative operation with identity and inverses.','Lagrange\'s theorem: the order of a subgroup divides the order of a finite group.','Quotients need normal subgroups. The first isomorphism theorem is the same idea as rank–nullity, without dimension.'],
read:[['Pinter, A Book of Abstract Algebra','','Short chapters built around exercises.'],['Judson, Abstract Algebra: Theory and Applications','http://abstract.ups.edu/','Free.']],
task:'List the eight symmetries of a square, build the table, and find every subgroup.',
q:[
['groups','Which is not a group?','The integers under multiplication','The integers under addition','Nonzero reals under multiplication','Rotations of a square','2 has no integer inverse.'],
['Lagrange theorem,groups','A group of order 15 cannot have a subgroup of order...','4','3','5','15','4 does not divide 15.'],
['homomorphisms,null space','The kernel of a group homomorphism plays the same role as...','the null space of a linear map','the range (column space) of a linear map','the trace of a matrix','a basis','Both collect what is sent to the identity, and the map is injective exactly when they are trivial.'],
['fields,vector space','Which is a field?','The integers mod 7','The integers mod 6','The integers','2×2 real matrices','In mod 6, 2 × 3 = 0, so 2 has no inverse. Axler works over ℝ and ℂ, but much carries over to any field.']],
g:[['modular arithmetic,groups','Modular arithmetic',()=>{let n=[7,9,11,13][R(0,3)],a=R(3,12),b=R(5,15);return{q:`Compute ${a} × ${b} mod ${n}.`,a:a*b%n,ex:`${a*b} = ${n} × ${Math.floor(a*b/n)} + ${a*b%n}.`}}]]});
