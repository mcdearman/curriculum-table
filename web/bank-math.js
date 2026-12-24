// g: generated problems, new numbers every time. Each returns {q, a, ex, tol?}.
mod({id:'prf',sub:'math',sym:'Pf',st:1,h:24,t:'Proof and sets',pre:['logic'],
sum:'The language everything later is written in. Axler assumes you can read and write short proofs.',
ideas:['Four methods cover most early proofs: direct, contrapositive, contradiction and induction.','To prove a "for all" claim, take an arbitrary element. To disprove it, one counterexample is enough.','A function is injective if it never merges inputs, and surjective if it hits the whole codomain. Infinite sets are compared by bijections.'],
read:[['Hammack, Book of Proof','https://richardhammack.github.io/BookOfProof/','Free. Parts I–III, with the odd exercises.'],['Velleman, How to Prove It','','A slower alternative.']],
task:'Prove that √2 is irrational and that there are infinitely many primes, from memory.',
q:[]}); // Sections, quizzes and the final exam are in course-prf.js.

mod({id:'ca1',sub:'math',sym:'C1',st:1,h:40,t:'Calculus I',pre:[],
sum:'Rates of change and accumulated totals, and the theorem that joins them. Physics and economics both start here.',
ideas:['The derivative is the best linear approximation at a point. Linear algebra generalises exactly this idea.','The fundamental theorem says that integrating a rate of change gives the net change.','At an interior maximum or minimum of a differentiable function the derivative is zero, but a zero derivative does not guarantee one.'],
read:[['OpenStax, Calculus Volume 1','https://openstax.org/details/books/calculus-volume-1','Free. Chapters 1 to 5, one quiz per section.'],['3Blue1Brown, Essence of Calculus','https://www.3blue1brown.com/topics/calculus','For the pictures.'],['Spivak, Calculus','','If you want the rigorous version now.']],
task:'Derive the derivative of x² from the limit definition, then explain the result with a picture of a growing square.',
q:[]}); // Sections, quizzes and the final exam are in course-ca1.js.

mod({id:'li1',sub:'math',sym:'L1',st:1,h:30,t:'Vector spaces (Axler 1–2)',pre:['prf'],
sum:'Linear Algebra Done Right, chapters 1 and 2: the setting, and why dimension makes sense.',
ideas:['A vector space is anything you can add and scale by the usual rules: lists, polynomials, functions.','A list is linearly independent if the only combination giving 0 is the trivial one. It spans if every vector is a combination of it. A basis does both.','In a finite-dimensional space, no independent list is longer than a spanning list. This is what makes dimension well defined.'],
read:[['Axler, Linear Algebra Done Right, 4th ed., chs 1–2','https://linear.axler.net/','Free from the author. Do at least six exercises a section.'],['3Blue1Brown, Essence of Linear Algebra','https://www.3blue1brown.com/topics/linear-algebra','Watch alongside for geometry.']],
task:'Show that the polynomials p of degree at most 4 with p(2) = 0 form a subspace, and find a basis.',
q:[]}); // Sections, quizzes and the final exam are in course-li1.js.

mod({id:'li2',sub:'math',sym:'L2',st:2,h:34,t:'Linear maps (Axler 3)',pre:['li1'],
sum:'The maps that respect the structure. Matrices come second, as a way of writing maps down.',
ideas:['The fundamental theorem of linear maps: dim V = dim null T + dim range T.','Injective means the null space is {0}. On a finite-dimensional space, an operator is injective exactly when it is surjective.','A matrix records where a basis goes. Matrix multiplication is defined the way it is so that it matches composition.','Quotients and duals feel abstract at first, but they explain rank and transpose cleanly.'],
read:[['Axler, ch. 3','https://linear.axler.net/','The longest chapter. Split 3A–3D from 3E–3F.']],
task:'Use the fundamental theorem to prove that a homogeneous system with more variables than equations has a nonzero solution.',
q:[]}); // Sections, quizzes and the final exam are in course-li2.js.

mod({id:'ca2',sub:'math',sym:'C2',st:2,h:36,t:'Calculus II',pre:['ca1'],
sum:'Techniques of integration, infinite series, and approximating functions by polynomials.',
ideas:['Substitution undoes the chain rule, and integration by parts undoes the product rule.','Terms going to zero is needed for a series to converge, but not sufficient: the harmonic series diverges.','Taylor polynomials match a function\'s derivatives at a point. Most physics approximations are the first one or two terms.'],
read:[['OpenStax, Calculus Volume 2','https://openstax.org/details/books/calculus-volume-2','Integration, series, Taylor.']],
task:'Use a Taylor series to explain why sin θ ≈ θ works for small pendulum swings, and estimate the error at 20°.',
q:[]}); // Sections, quizzes and the final exam are in course-ca2.js.

mod({id:'prb',sub:'math',sym:'Pr',st:2,h:30,t:'Probability and statistics',pre:['ca1'],
sum:'Reasoning under uncertainty. It feeds directly into econometrics, statistical physics and epistemology.',
ideas:['Conditional probability is where intuition fails most. Bayes\' theorem turns P(evidence | cause) into P(cause | evidence) using base rates.','Expectation is linear even when variables are dependent. Variance adds only when they are uncorrelated.','By the central limit theorem, averages of many independent draws are roughly normal, with spread shrinking like 1/√n.'],
read:[['Blitzstein & Hwang, Introduction to Probability','https://projects.iq.harvard.edu/stat110','With the free Stat 110 lectures.'],['OpenStax, Introductory Statistics 2e','https://openstax.org/details/books/introductory-statistics-2e','For tests and intervals.']],
task:'Simulate the Monty Hall problem 1,000 times, then derive the answer with Bayes\' theorem.',
q:[]}); // Sections, quizzes and the final exam are in course-prb.js.

mod({id:'li3',sub:'math',sym:'L3',st:3,h:32,t:'Eigenvalues (Axler 4–5)',pre:['li2'],
sum:'Axler\'s signature move: eigenvalues through polynomials and invariant subspaces, with no determinants.',
ideas:['An eigenvector spans a line that the operator maps into itself. Finding invariant subspaces is how we break operators into simple pieces.','Every operator on a nonzero finite-dimensional complex space has an eigenvalue, because complex polynomials factor.','The eigenvalues are exactly the zeros of the minimal polynomial. T is diagonalizable exactly when that polynomial is a product of distinct linear factors.'],
read:[['Axler, chs 4–5','https://linear.axler.net/','Chapter 4 is short. Know the existence proof in 5B by heart.']],
task:'Diagonalise the Fibonacci matrix [[0,1],[1,1]] and recover a closed formula for the Fibonacci numbers.',
q:[]}); // Sections, quizzes and the final exam are in course-li3.js.

mod({id:'li4',sub:'math',sym:'L4',st:3,h:36,t:'Inner products and spectra (Axler 6–7)',pre:['li3'],
sum:'Length and angle enter, and the spectral theorem and singular value decomposition follow. This is the mathematics of quantum mechanics.',
ideas:['Gram–Schmidt turns any basis into an orthonormal one, where coordinates are just inner products.','Orthogonal projection gives the closest point in a subspace. Least squares regression is exactly this.','Spectral theorem: real self-adjoint operators, and complex normal ones, have an orthonormal basis of eigenvectors.','Every linear map has a singular value decomposition, with no conditions at all.'],
read:[['Axler, chs 6–7','https://linear.axler.net/','The fourth edition expands the treatment of singular values.']],
task:'Derive the best-fit line through three points as an orthogonal projection.',
q:[]}); // Sections, quizzes and the final exam are in course-li4.js.

mod({id:'mvc',sub:'math',sym:'Mv',st:3,h:40,t:'Multivariable calculus and ODEs',pre:['ca2','li2'],
sum:'Calculus in several dimensions, and equations whose unknown is a function. Needed for electromagnetism and consumer theory.',
ideas:['The derivative of a map ℝⁿ → ℝᵐ is a linear map, written as the Jacobian matrix.','The gradient points in the direction of steepest increase and is perpendicular to level sets. Lagrange multipliers follow from this.','Linear systems x′ = Ax are solved by eigenvectors. Signs of the real parts decide stability.'],
read:[['OpenStax, Calculus Volume 3','https://openstax.org/details/books/calculus-volume-3',''],['MIT OCW 18.03, Differential Equations','https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/','']],
task:'Maximise xy subject to x + y = 10, with substitution and then Lagrange multipliers. Interpret λ.',
q:[]}); // Sections, quizzes and the final exam are in course-mvc.js.

mod({id:'rea',sub:'math',sym:'Re',st:4,h:44,t:'Real analysis',pre:['ca2','prf'],
sum:'Calculus proved. The payoff is knowing which steps are safe.',
ideas:['Completeness is what separates ℝ from ℚ: every nonempty set bounded above has a least upper bound.','Epsilon–delta definitions are games with quantifiers, and order matters: uniform continuity swaps two of them.','On a closed bounded interval, continuous functions are bounded, reach their maximum and are uniformly continuous.'],
read:[['Abbott, Understanding Analysis','','The friendliest rigorous text. Chapters 1–6.'],['Tao, Analysis I','','Builds the number systems from scratch.']],
task:'Prove the intermediate value theorem from the least upper bound property.',
q:[]}); // Sections, quizzes and the final exam are in course-rea.js.

mod({id:'li5',sub:'math',sym:'L5',st:4,h:34,t:'Structure and determinants (Axler 8–9)',pre:['li4'],
sum:'The finish of the book: generalized eigenvectors, Jordan form, then determinants from alternating forms.',
ideas:['Over ℂ, generalized eigenspaces always break the space into a direct sum, even when ordinary eigenspaces fall short.','Jordan form is the closest to diagonal that every complex operator can reach.','The determinant measures signed volume change. Axler gets it from alternating multilinear forms, so its properties become natural.'],
read:[['Axler, chs 8–9','https://linear.axler.net/','Chapter 9 is new and includes tensor products.']],
task:'Explain to a friend why det(AB) = det(A)det(B) in terms of volume, then prove it Axler\'s way.',
q:[]}); // Sections, quizzes and the final exam are in course-li5.js.

mod({id:'alg',sub:'math',sym:'Ag',st:4,h:36,t:'Abstract algebra',pre:['prf','li1'],
sum:'Groups, rings and fields: symmetry and arithmetic in general.',
ideas:['A group captures symmetry: an associative operation with identity and inverses.','Lagrange\'s theorem: the order of a subgroup divides the order of a finite group.','Quotients need normal subgroups. The first isomorphism theorem is the same idea as rank–nullity, without dimension.'],
read:[['Pinter, A Book of Abstract Algebra','','Short chapters built around exercises.'],['Judson, Abstract Algebra: Theory and Applications','http://abstract.ups.edu/','Free.']],
task:'List the eight symmetries of a square, build the table, and find every subgroup.',
q:[]}); // Sections, quizzes and the final exam are in course-alg.js.

