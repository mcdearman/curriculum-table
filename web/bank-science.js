mod({id:'nmc',sub:'phys',sym:'Nm',st:1,h:30,t:'Newtonian mechanics',pre:['ca1'],
sum:'Forces, motion and the habit of drawing a free-body diagram first.',
ideas:['Force changes velocity. It is not needed to maintain it, which is where everyday intuition goes wrong.','Third-law pairs act on different bodies, so they never cancel on one body.','Newton\'s second law is a differential equation: know the force, then solve for the motion.'],
read:[['OpenStax, University Physics Volume 1','https://openstax.org/details/books/university-physics-volume-1','Chapters 1–6, one quiz per section.'],['The Feynman Lectures, Vol. I','https://www.feynmanlectures.caltech.edu/','Free online. Read chapters 1–10 for the outlook.']],
task:'Draw free-body diagrams for a lift accelerating up, coasting, and braking. Predict the scale reading in each.',
q:[]}); // Sections, quizzes and the final exam are in course-nmc.js.

mod({id:'enr',sub:'phys',sym:'En',st:1,h:26,t:'Energy, momentum, rotation',pre:['nmc'],
sum:'Conservation laws: often the fastest way through a problem, and the deepest facts in mechanics.',
ideas:['Momentum is conserved when no net external force acts, in every kind of collision. Kinetic energy is conserved only in elastic ones.','Angular momentum is conserved when there is no net external torque, as with a skater pulling in their arms.','Noether\'s theorem links each conservation law to a symmetry: energy to time, momentum to space, angular momentum to rotation.'],
read:[['OpenStax, University Physics Volume 1','https://openstax.org/details/books/university-physics-volume-1','Chapters 7–13, one quiz per section.']],
task:'Solve the ballistic pendulum, and explain why energy conservation alone gives the wrong answer.',
q:[]}); // Sections, quizzes and the final exam are in course-enr.js.

mod({id:'wav',sub:'phys',sym:'Wv',st:2,h:22,t:'Oscillations, waves, light',pre:['enr','ca2'],
sum:'One equation, x″ = −ω²x, behind springs, sound, light and later quantum mechanics.',
ideas:['Near a stable equilibrium almost any system behaves like a spring, thanks to Taylor\'s theorem.','Waves superpose: they add and pass through each other, which produces interference and standing waves.','Diffraction is noticeable when the opening is comparable to the wavelength.'],
read:[['OpenStax, University Physics Volume 1, chs 15–17; Volume 3, chs 1–4','https://openstax.org/details/books/university-physics-volume-3','']],
task:'Derive the period of a pendulum and say exactly where the small-angle approximation enters.',
q:[]}); // Sections, quizzes and the final exam are in course-wav.js.

mod({id:'thm',sub:'phys',sym:'Th',st:2,h:26,t:'Thermal physics',pre:['enr','prb'],
sum:'Heat, entropy and why time seems to have a direction. Shared ground with chemistry.',
ideas:['Temperature tracks average kinetic energy per degree of freedom. Heat is energy in transit.','Entropy counts microscopic arrangements: S = k ln W. The second law is overwhelmingly probable, not logically necessary.','No engine beats the Carnot efficiency, 1 − T<sub>c</sub>/T<sub>h</sub>, with temperatures in kelvin.'],
read:[['Schroeder, An Introduction to Thermal Physics','','Chapters 1–3, then 6.'],['OpenStax, University Physics Volume 2, chs 1–4','https://openstax.org/details/books/university-physics-volume-2','Free alternative.']],
task:'Explain why a refrigerator with its door open warms the kitchen.',
q:[]}); // Sections, quizzes and the final exam are in course-thm.js.

mod({id:'elm',sub:'phys',sym:'El',st:3,h:38,t:'Electricity and magnetism',pre:['enr','mvc'],
sum:'Fields as real things, ending in Maxwell\'s equations and the nature of light.',
ideas:['A charge creates a field and the field acts on other charges. The potential is energy per unit charge.','Magnetic force acts only on moving charges, perpendicular to their motion, so it does no work.','Changing magnetic fields make electric fields, and changing electric fields make magnetic ones. Together they travel as light.'],
read:[['Purcell & Morin, Electricity and Magnetism','','Derives magnetism from relativity.'],['OpenStax, University Physics Volume 2, chs 5–16','https://openstax.org/details/books/university-physics-volume-2','Start here if you have not finished the multivariable module.']],
task:'Trace how energy gets from a battery to a bulb. Then look up the Poynting vector.',
q:[]}); // Sections, quizzes and the final exam are in course-elm.js.

mod({id:'rel',sub:'phys',sym:'Rl',st:3,h:22,t:'Relativity',pre:['wav'],
sum:'Space and time after Einstein. Bring it back to presentism in the metaphysics module.',
ideas:['Two postulates: the laws are the same in every inertial frame, and so is the speed of light. Simultaneity becomes relative.','Observers disagree about time and length separately but agree on the spacetime interval.','General relativity treats gravity as curved spacetime. Free fall is the natural, force-free motion.'],
read:[['Taylor & Wheeler, Spacetime Physics','https://www.eftaylor.com/spacetimephysics/','Free from the author.'],['Einstein, Relativity: The Special and the General Theory','','His own popular account.']],
task:'Resolve the pole-in-the-barn paradox using the relativity of simultaneity.',
q:[]}); // Sections, quizzes and the final exam are in course-rel.js.

mod({id:'qum',sub:'phys',sym:'Qm',st:3,h:36,t:'Quantum mechanics',pre:['wav','li4'],
sum:'Axler chapters 6 and 7, with consequences. States are vectors and observables are self-adjoint operators.',
ideas:['A state is a unit vector. Measuring an observable gives one of its eigenvalues, with probability equal to the squared length of the projection.','Observables that do not commute, such as position and momentum, have no shared eigenbasis. Uncertainty follows from that.','Entangled states cannot be written as a state for each part. Bell\'s theorem rules out local hidden variables.'],
read:[['Susskind & Friedman, Quantum Mechanics: The Theoretical Minimum','','Fits a linear algebra background.'],['Griffiths & Schroeter, Introduction to Quantum Mechanics','','Chapters 1–4 for the standard treatment.'],['SEP: Philosophical issues in quantum theory','https://plato.stanford.edu/entries/qt-issues/','']],
task:'Work out the probabilities for three Stern–Gerlach devices in a row, along z, x and z.',
q:[]}); // Sections, quizzes and the final exam are in course-qum.js.

mod({id:'cos',sub:'phys',sym:'Cs',st:4,h:20,t:'Nuclei, particles, cosmos',pre:['rel','qum'],
sum:'From the nucleus to the universe, and what is still unknown.',
ideas:['Binding energy per nucleon peaks near iron, so light nuclei release energy by fusion and heavy ones by fission.','The standard model has quarks and leptons interacting by exchange of force-carrying bosons. Gravity is not part of it.','Redshifts, the microwave background and light-element abundances all support a hot, dense early universe about 13.8 billion years ago.'],
read:[['OpenStax, University Physics Volume 3, chs 10–11','https://openstax.org/details/books/university-physics-volume-3',''],['Weinberg, The First Three Minutes','','Old, but still the best short account of the evidence.']],
task:'List the evidence for dark matter, and say what would make you abandon it. Use the Kuhn and Popper module.',
q:[]}); // Sections, quizzes and the final exam are in course-cos.js.

mod({id:'atm',sub:'chem',sym:'At',st:1,h:18,t:'Atoms and the periodic table',pre:[],
sum:'Why the table has its shape, and how to read an element\'s behaviour from its place.',
ideas:['Protons set the element, neutrons the isotope, electrons the chemistry.','Electrons fill orbitals by energy. Columns share outer configurations, so they share chemistry.','Across a period nuclear pull grows: atoms shrink and ionisation energy generally rises. Down a group the reverse holds.'],
read:[['OpenStax, Chemistry 2e','https://openstax.org/details/books/chemistry-2e','Chapters 1–2 and 6.'],['Primo Levi, The Periodic Table','','Memoir in elements, for pleasure.']],
task:'Predict three properties of germanium from its neighbours, as Mendeleev did, then check them.',
q:[]}); // Sections, quizzes and the final exam are in course-atm.js.

mod({id:'bnd',sub:'chem',sym:'Bo',st:1,h:20,t:'Bonding and structure',pre:['atm'],
sum:'From shared electrons to shapes, polarity, and why water is liquid.',
ideas:['Bonds run from equal sharing to near-complete transfer, set by the difference in electronegativity.','Electron groups spread out around an atom, which gives molecular shape. Shape and bond polarity together decide whether a molecule is polar.','Forces between molecules are much weaker than bonds inside them. They set boiling points.'],
read:[['OpenStax, Chemistry 2e, chs 7–8 and 10','https://openstax.org/details/books/chemistry-2e','']],
task:'Explain why CO₂ is a gas and SiO₂ is sand, though carbon and silicon share a column.',
q:[]}); // Sections, quizzes and the final exam are in course-bnd.js.

mod({id:'sto',sub:'chem',sym:'Sm',st:1,h:20,t:'Reactions and the mole',pre:['atm'],
sum:'Accounting for atoms. The arithmetic that makes chemistry quantitative.',
ideas:['A mole is a count, 6.022 × 10²³, chosen so that atomic masses in u become grams per mole.','Balanced equations give ratios of moles, not of grams.','The limiting reactant runs out first and sets the yield.'],
read:[['OpenStax, Chemistry 2e, chs 3–4 and 9','https://openstax.org/details/books/chemistry-2e','']],
task:'Estimate how many kilograms of CO₂ come from burning a tank of petrol, treating it as octane.',
q:[]}); // Sections, quizzes and the final exam are in course-sto.js.

mod({id:'equ',sub:'chem',sym:'Eq',st:2,h:24,t:'Energy and equilibrium',pre:['sto'],
sum:'Which way reactions go and where they stop. The partner of thermal physics.',
ideas:['ΔG = ΔH − TΔS decides direction at constant temperature and pressure: negative means spontaneous.','At equilibrium the forward and reverse rates are equal. The reactions have not stopped.','Le Chatelier: a disturbed equilibrium shifts to oppose the change. Only temperature alters K itself.'],
read:[['OpenStax, Chemistry 2e, chs 5, 13, 16','https://openstax.org/details/books/chemistry-2e','']],
task:'Explain the Haber process compromise: why use high pressure, a moderate temperature and a catalyst?',
q:[]}); // Sections, quizzes and the final exam are in course-equ.js.

mod({id:'acd',sub:'chem',sym:'Ac',st:2,h:18,t:'Acids, bases, buffers',pre:['equ'],
sum:'Proton transfer, the logarithmic pH scale, and how blood keeps its balance.',
ideas:['Acids donate protons and bases accept them. Strong means fully ionised. Concentrated means a lot per litre. These are different things.','pH = −log[H⁺], so one unit is a factor of ten.','A buffer is a weak acid with its conjugate base. It works best when pH is near pK<sub>a</sub>.'],
read:[['OpenStax, Chemistry 2e, chs 14–15','https://openstax.org/details/books/chemistry-2e','']],
task:'Explain how holding your breath changes blood pH, using the carbonic acid equilibrium.',
q:[]}); // Sections, quizzes and the final exam are in course-acd.js.

mod({id:'kin',sub:'chem',sym:'Ki',st:3,h:20,t:'Kinetics and electrochemistry',pre:['equ','ca1'],
sum:'How fast reactions go, and how to run them through a wire.',
ideas:['Thermodynamics says whether, kinetics says how fast. Diamond is unstable to graphite and in no hurry.','Rate constants depend exponentially on activation energy over temperature. Catalysts offer a path with a lower barrier.','A battery separates oxidation from reduction, so the electrons must travel through your circuit.'],
read:[['OpenStax, Chemistry 2e, chs 12 and 17','https://openstax.org/details/books/chemistry-2e','']],
task:'Compare first-order drug elimination with radioactive decay, writing the shared equation.',
q:[]}); // Sections, quizzes and the final exam are in course-kin.js.

mod({id:'org',sub:'chem',sym:'Or',st:3,h:30,t:'Organic chemistry',pre:['bnd','acd'],
sum:'Carbon\'s chemistry, learned as a few patterns of electron flow and not as a list of reactions.',
ideas:['Functional groups react in characteristic ways whatever they are attached to.','Most mechanisms are a nucleophile (electron-rich) attacking an electrophile (electron-poor). Curved arrows track electron pairs.','Mirror-image molecules can behave very differently in the body, because enzymes and receptors are themselves chiral.'],
read:[['Klein, Organic Chemistry as a Second Language','','Teaches the reasoning.'],['Master Organic Chemistry','https://www.masterorganicchemistry.com/','Free reference.']],
task:'Draw every isomer of C₄H₁₀O and name the functional group in each.',
q:[]}); // Sections, quizzes and the final exam are in course-org.js.

mod({id:'bio',sub:'chem',sym:'Bc',st:4,h:22,t:'Chemistry of life',pre:['org','kin'],
sum:'Proteins, membranes, energy and information: everything so far, at work in a cell.',
ideas:['Life runs near equilibrium\'s edge by coupling: ATP hydrolysis drives reactions that would not go alone.','A protein\'s sequence determines its fold in many cases, largely by burying oily side chains. Its fold determines its function.','Respiration moves electrons from food to oxygen, storing energy as a proton gradient that spins ATP synthase.'],
read:[['Berg et al., Biochemistry, opening chapters','',''],['OpenStax, Biology 2e, chs 3–8','https://openstax.org/details/books/biology-2e','Free and gentler.'],['Nick Lane, The Vital Question','','A chemist\'s argument about the origin of life.']],
task:'Follow one glucose molecule to carbon dioxide and say where the energy is at each stage.',
q:[]}); // Sections, quizzes and the final exam are in course-bio.js.

