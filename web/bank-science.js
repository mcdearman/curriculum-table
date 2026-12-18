mod({id:'nmc',sub:'phys',sym:'Nm',st:1,h:30,t:'Newtonian mechanics',pre:['ca1'],
sum:'Forces, motion and the habit of drawing a free-body diagram first.',
ideas:['Force changes velocity. It is not needed to maintain it, which is where everyday intuition goes wrong.','Third-law pairs act on different bodies, so they never cancel on one body.','Newton\'s second law is a differential equation: know the force, then solve for the motion.'],
read:[['OpenStax, University Physics Volume 1','https://openstax.org/details/books/university-physics-volume-1','Chapters 3–6.'],['The Feynman Lectures, Vol. I','https://www.feynmanlectures.caltech.edu/','Free online. Read chapters 1–10 for the outlook.']],
task:'Draw free-body diagrams for a lift accelerating up, coasting, and braking. Predict the scale reading in each.',
q:[
['Newton laws,inertia','A puck slides on frictionless ice at constant velocity. The net force on it is...','zero','in the direction of motion','opposite to the motion','equal to its weight','Constant velocity means zero acceleration.'],
['Newton laws,third law pairs','The reaction to the Earth pulling on an apple is...','the apple pulling on the Earth','the table pushing on the apple','air resistance on the apple','the apple\'s inertia','Pairs have the same type of force and act on two different bodies.'],
['circular motion,acceleration','A car rounds a bend at constant speed. Its acceleration points...','towards the centre of the bend','outward, away from the centre of the bend','forward','nowhere, as it is zero','Direction changes, so velocity changes. Friction supplies the force.'],
['free fall,acceleration','At the top of its flight, a ball thrown straight up has...','zero velocity and acceleration g downward','zero velocity and, for that instant, zero acceleration','velocity g and no acceleration','acceleration g upward','If acceleration were zero there, it would hang in the air.']],
g:[['Newton laws,acceleration','Net force',()=>{let m=R(2,12),a=R(2,8),f=R(3,15);return{q:`A ${m} kg box is pushed with ${m*a+f} N against ${f} N of friction. Find its acceleration in m/s².`,a:a,ex:`Net force ${m*a} N divided by ${m} kg = ${a} m/s².`}}],
['free fall,kinematics','Free fall',()=>{let t=R(2,6);return{q:`A stone falls from rest for ${t} s. How far does it fall, in metres? Use g = 10 m/s².`,a:5*t*t,ex:`½gt² = 5 × ${t*t} = ${5*t*t} m.`}}]]});

mod({id:'enr',sub:'phys',sym:'En',st:1,h:26,t:'Energy, momentum, rotation',pre:['nmc'],
sum:'Conservation laws: often the fastest way through a problem, and the deepest facts in mechanics.',
ideas:['Momentum is conserved when no net external force acts, in every kind of collision. Kinetic energy is conserved only in elastic ones.','Angular momentum is conserved when there is no net external torque, as with a skater pulling in their arms.','Noether\'s theorem links each conservation law to a symmetry: energy to time, momentum to space, angular momentum to rotation.'],
read:[['OpenStax, University Physics Volume 1','https://openstax.org/details/books/university-physics-volume-1','Chapters 7–11.']],
task:'Solve the ballistic pendulum, and explain why energy conservation alone gives the wrong answer.',
q:[
['conservation laws,momentum,collisions','Two clay balls collide and stick. What is conserved?','Momentum, but not kinetic energy','Kinetic energy, but not momentum','Both','Neither','Some kinetic energy becomes heat and deformation.'],
['conservation laws,energy,symmetry','By Noether\'s theorem, energy conservation reflects the fact that physics is the same...','at every time','in every place','in every direction','at every speed','Space gives momentum, and direction gives angular momentum.'],
['angular momentum,conservation laws','A skater pulls in her arms and spins faster because...','her moment of inertia falls while angular momentum stays fixed','pulling in her arms applies a torque that increases her angular momentum','her mass decreases','gravity does work on her','Her kinetic energy rises, paid for by the work her muscles do.'],
['work,energy','How much work does the string tension do on a ball whirled in a circle at constant speed?','None','An amount proportional to the radius','An amount proportional to the speed','Exactly its kinetic energy','The force is always perpendicular to the motion.']],
g:[['energy,conservation laws','Energy to speed',()=>{let v=R(2,9)*2;return{q:`A cart rolls without friction from a height of ${v*v/20} m. What is its speed at the bottom in m/s? Use g = 10 m/s².`,a:v,tol:.05,ex:`½v² = gh, so v = √(2 × 10 × ${v*v/20}) = ${v} m/s. Mass cancels.`}}],
['momentum,collisions,conservation laws','Sticking collision',()=>{let m=R(1,5),n=R(1,5),v=(m+n)*R(1,3);return{q:`A ${m} kg cart at ${v} m/s hits and sticks to a ${n} kg cart at rest. Find the final speed in m/s.`,a:m*v/(m+n),tol:.02,ex:`${m} × ${v} = ${m+n} × v, so v = ${+(m*v/(m+n)).toFixed(2)} m/s.`}}]]});

mod({id:'wav',sub:'phys',sym:'Wv',st:2,h:22,t:'Oscillations, waves, light',pre:['enr','ca2'],
sum:'One equation, x″ = −ω²x, behind springs, sound, light and later quantum mechanics.',
ideas:['Near a stable equilibrium almost any system behaves like a spring, thanks to Taylor\'s theorem.','Waves superpose: they add and pass through each other, which produces interference and standing waves.','Diffraction is noticeable when the opening is comparable to the wavelength.'],
read:[['OpenStax, University Physics Volume 1, chs 15–17; Volume 3, chs 1–4','https://openstax.org/details/books/university-physics-volume-3','']],
task:'Derive the period of a pendulum and say exactly where the small-angle approximation enters.',
q:[
['harmonic motion,oscillation','Doubling the amplitude of an ideal spring oscillator changes its period by...','nothing','a factor of 2','a factor of √2','a factor of 1/2','The force grows with distance, so it covers the longer path in the same time.'],
['interference,superposition','In the double-slit pattern, dark fringes appear where path lengths differ by...','half a wavelength (or an odd multiple)','a whole wavelength (or a whole multiple)','a quarter wavelength only','zero','Crest meets trough. Whole-wavelength differences give bright fringes.'],
['waves,frequency','When light enters glass, which quantity stays the same?','Frequency','Wavelength','Speed','Direction, always','Crests arrive and leave at the same rate. Speed and wavelength both drop.'],
['harmonic motion,Taylor series,linear approximation','Why do so many systems oscillate harmonically?','Near an energy minimum, the potential is approximately quadratic','All forces are springs','Friction removes other motions','Energy is always exchanged sinusoidally between its kinetic and potential forms','The linear Taylor term vanishes at a minimum, leaving the quadratic one.']],
g:[['waves,frequency','Wave speed',()=>{let f=R(2,20)*10,l=R(1,9)/2;return{q:`A wave has frequency ${f} Hz and wavelength ${l} m. Find its speed in m/s.`,a:f*l,ex:`v = fλ = ${f} × ${l} = ${f*l} m/s.`}}]]});

mod({id:'thm',sub:'phys',sym:'Th',st:2,h:26,t:'Thermal physics',pre:['enr','prb'],
sum:'Heat, entropy and why time seems to have a direction. Shared ground with chemistry.',
ideas:['Temperature tracks average kinetic energy per degree of freedom. Heat is energy in transit.','Entropy counts microscopic arrangements: S = k ln W. The second law is overwhelmingly probable, not logically necessary.','No engine beats the Carnot efficiency, 1 − T<sub>c</sub>/T<sub>h</sub>, with temperatures in kelvin.'],
read:[['Schroeder, An Introduction to Thermal Physics','','Chapters 1–3, then 6.'],['OpenStax, University Physics Volume 2, chs 1–4','https://openstax.org/details/books/university-physics-volume-2','Free alternative.']],
task:'Explain why a refrigerator with its door open warms the kitchen.',
q:[
['entropy,probability','Entropy tends to increase in an isolated system because...','high-entropy states are vastly more numerous','energy is gradually used up as it changes form','molecules repel each other','temperature always falls','It is a statistical fact, which is why fluctuations matter for tiny systems.'],
['entropy','A freezer turns water into ice, lowering the water\'s entropy. The second law...','still holds, since the room\'s entropy rises by more','is violated briefly','does not apply to changes of state such as freezing and melting','applies only to living things','The law concerns total entropy of an isolated system.'],
['first law of thermodynamics,energy,conservation laws','A gas is compressed quickly with no heat exchange. Its temperature...','rises, because work is done on it','falls, because its volume shrinks','stays the same, because no heat enters','depends only on its colour','ΔU = Q + W with Q = 0 and W positive.'],
['temperature,heat,first law of thermodynamics','Metal feels colder than wood at the same temperature because metal...','conducts heat from your hand faster','is really at a slightly lower temperature','contains less energy','reflects cold','Your skin senses the rate of heat loss, not the object\'s temperature.']],
g:[['Carnot efficiency,entropy','Carnot limit',()=>{let c=R(2,4)*100,h=c+R(1,6)*100;return{q:`What is the maximum efficiency, in percent, of an engine running between ${h} K and ${c} K?`,a:(1-c/h)*100,tol:.6,ex:`1 − ${c}/${h} = ${((1-c/h)*100).toFixed(1)}%.`}}]]});

mod({id:'elm',sub:'phys',sym:'El',st:3,h:38,t:'Electricity and magnetism',pre:['enr','mvc'],
sum:'Fields as real things, ending in Maxwell\'s equations and the nature of light.',
ideas:['A charge creates a field and the field acts on other charges. The potential is energy per unit charge.','Magnetic force acts only on moving charges, perpendicular to their motion, so it does no work.','Changing magnetic fields make electric fields, and changing electric fields make magnetic ones. Together they travel as light.'],
read:[['Purcell & Morin, Electricity and Magnetism','','Derives magnetism from relativity.'],['OpenStax, University Physics Volume 2, chs 5–16','https://openstax.org/details/books/university-physics-volume-2','Start here if you have not finished the multivariable module.']],
task:'Trace how energy gets from a battery to a bulb. Then look up the Poynting vector.',
q:[
['electric field,inverse square law','Doubling the distance from a point charge changes the field strength to...','one quarter','one half','one eighth','double','Inverse square, the same as gravity.'],
['magnetic force,work','A magnetic field alone can change a charged particle\'s...','direction, but not its speed','speed, but not its direction','charge','kinetic energy','The force is perpendicular to the velocity, so it does no work.'],
['induction,Maxwell equations','A magnet resting inside a coil induces...','no current','a steady current','an alternating current','a growing current','Faraday\'s law needs changing flux.'],
['Maxwell equations,waves','Maxwell concluded that light is electromagnetic because...','the predicted wave speed matched the measured speed of light','he had shown that beams of light are bent by strong magnetic fields','light carries charge','light needs a wire','The speed comes out of two constants measured with charges and currents.'],
['Gauss law,divergence theorem,electric field','The electric field inside a hollow conductor with no charge in the cavity is...','zero','the same as outside','strongest at the centre','infinite','Charges on the conductor arrange themselves to cancel the field: a Faraday cage.']],
g:[['circuits,electric field','Ohm\'s law',()=>{let r=R(2,9),s=R(1,9),i=R(1,4);return{q:`A ${i*(r+s)} V battery drives resistors of ${r} Ω and ${s} Ω in series. Find the current in amperes.`,a:i,ex:`Total ${r+s} Ω. ${i*(r+s)}/${r+s} = ${i} A.`}}]]});

mod({id:'rel',sub:'phys',sym:'Rl',st:3,h:22,t:'Relativity',pre:['wav'],
sum:'Space and time after Einstein. Bring it back to presentism in the metaphysics module.',
ideas:['Two postulates: the laws are the same in every inertial frame, and so is the speed of light. Simultaneity becomes relative.','Observers disagree about time and length separately but agree on the spacetime interval.','General relativity treats gravity as curved spacetime. Free fall is the natural, force-free motion.'],
read:[['Taylor & Wheeler, Spacetime Physics','https://www.eftaylor.com/spacetimephysics/','Free from the author.'],['Einstein, Relativity: The Special and the General Theory','','His own popular account.']],
task:'Resolve the pole-in-the-barn paradox using the relativity of simultaneity.',
q:[
['relativity,simultaneity,time','Two events at different places are simultaneous for you. For someone moving past, they are...','generally not simultaneous','always simultaneous, as time is universal','impossible to order','in the same place','There is no frame-independent "now" across space, which is a problem for presentism.'],
['relativity,spacetime interval','What do all inertial observers agree on?','The spacetime interval between two events','The time that passes between the two events','The distance between two events','Which clock is at rest','Interval² = (cΔt)² − Δx², playing the role of distance in spacetime.'],
['general relativity,equivalence principle,relativity','In a freely falling lift you feel weightless because...','you and the lift accelerate together','gravity becomes negligible at that height','air pressure supports you','your mass becomes zero','Locally, free fall cannot be told apart from floating in empty space.'],
['mass-energy,energy','E = mc² implies that a hot cup of tea is...','very slightly heavier than the same cup cold','lighter than when cold','exactly the same mass, since no matter was added','radioactive','Internal energy contributes to mass. The change is far too small to weigh.']],
g:[['relativity,time dilation','Time dilation',()=>{let k=[[.6,1.25],[.8,5/3]][R(0,1)],t=R(2,9)*3;return{q:`A ship travels at ${k[0]}c. Its clock ticks off ${t} years. How many years pass on Earth?`,a:t*k[1],tol:.05,ex:`γ = 1/√(1 − ${k[0]}²) = ${k[1].toFixed(3)}. ${t} × γ = ${(t*k[1]).toFixed(2)} years.`}}]]});

mod({id:'qum',sub:'phys',sym:'Qm',st:3,h:36,t:'Quantum mechanics',pre:['wav','li4'],
sum:'Axler chapters 6 and 7, with consequences. States are vectors and observables are self-adjoint operators.',
ideas:['A state is a unit vector. Measuring an observable gives one of its eigenvalues, with probability equal to the squared length of the projection.','Observables that do not commute, such as position and momentum, have no shared eigenbasis. Uncertainty follows from that.','Entangled states cannot be written as a state for each part. Bell\'s theorem rules out local hidden variables.'],
read:[['Susskind & Friedman, Quantum Mechanics: The Theoretical Minimum','','Fits a linear algebra background.'],['Griffiths & Schroeter, Introduction to Quantum Mechanics','','Chapters 1–4 for the standard treatment.'],['SEP: Philosophical issues in quantum theory','https://plato.stanford.edu/entries/qt-issues/','']],
task:'Work out the probabilities for three Stern–Gerlach devices in a row, along z, x and z.',
q:[
['quantum states,superposition,projection','A spin state is (3/5)|up⟩ + (4/5)|down⟩. The probability of "up" is...','9/25','3/5','1/2','3/7','Square the amplitude. The squares sum to 1.'],
['self-adjoint operators,quantum states,eigenvalues','The possible results of measuring an observable are...','its eigenvalues','its matrix entries','its eigenvectors','any real number','Self-adjointness makes them real.'],
['uncertainty principle,quantum states','The uncertainty principle says that...','no state has both position and momentum sharply defined','our measuring instruments are too crude to find both values exactly','measurement always adds noise of fixed size','particles move randomly','It limits the states themselves, whatever the instrument.'],
['entanglement,Bell theorem,quantum states','Experiments that violate Bell inequalities show that nature is not...','describable by local hidden variables','describable by the standard rules of quantum mechanics','probabilistic','consistent with relativity','Entanglement still cannot be used to send signals faster than light.'],
['photoelectric effect,quantization','In the photoelectric effect, brighter light below the threshold frequency ejects...','no electrons','more electrons','faster electrons','electrons after a delay','Each photon carries hf. More photons with too little energy do not help.']],
g:[['quantization,energy','Particle in a box',()=>{let n=R(2,6),e=R(1,5);return{q:`In a box, the ground state energy is ${e} eV. What is the energy of level n = ${n}, in eV?`,a:n*n*e,ex:`Energies go as n²: ${n*n} × ${e} = ${n*n*e} eV.`}}]]});

mod({id:'cos',sub:'phys',sym:'Cs',st:4,h:20,t:'Nuclei, particles, cosmos',pre:['rel','qum'],
sum:'From the nucleus to the universe, and what is still unknown.',
ideas:['Binding energy per nucleon peaks near iron, so light nuclei release energy by fusion and heavy ones by fission.','The standard model has quarks and leptons interacting by exchange of force-carrying bosons. Gravity is not part of it.','Redshifts, the microwave background and light-element abundances all support a hot, dense early universe about 13.8 billion years ago.'],
read:[['OpenStax, University Physics Volume 3, chs 10–11','https://openstax.org/details/books/university-physics-volume-3',''],['Weinberg, The First Three Minutes','','Old, but still the best short account of the evidence.']],
task:'List the evidence for dark matter, and say what would make you abandon it. Use the Kuhn and Popper module.',
q:[
['nuclear binding energy,mass-energy','Why does fusing light nuclei release energy?','The product is more tightly bound and has slightly less mass','Nuclei repel each other','Electrons are destroyed','The product has more nucleons, and so it has more energy to give away','The missing mass appears as energy, E = mc².'],
['cosmology,expansion','Distant galaxies are redshifted mainly because...','space has expanded while their light travelled','they are old and cool','dust between the galaxies scatters away blue light','they orbit the Milky Way','More distant galaxies show larger redshifts, as Hubble\'s law describes.'],
['cosmology,cosmic microwave background','The cosmic microwave background dates from when...','the universe cooled enough for neutral atoms to form','the first stars ignited and lit up the surrounding hydrogen gas','galaxies began to collide','inflation started','At about 380,000 years, light could travel freely for the first time.'],
['dark matter,cosmology','Flat galaxy rotation curves suggest that...','there is mass we do not see','stars are older than expected','gravity is repulsive at centres','light slows down in galaxies','Outer stars orbit too fast for the visible mass. Modified gravity is the minority alternative.']],
g:[['half-life,exponential decay','Half-life',()=>{let k=R(2,5),h=R(3,30);return{q:`An isotope has a half-life of ${h} days. What percentage remains after ${h*k} days?`,a:100/2**k,tol:.1,ex:`${k} half-lives: 100/2<sup>${k}</sup> = ${100/2**k}%.`}}]]});

// Chemistry
mod({id:'atm',sub:'chem',sym:'At',st:1,h:18,t:'Atoms and the periodic table',pre:[],
sum:'Why the table has its shape, and how to read an element\'s behaviour from its place.',
ideas:['Protons set the element, neutrons the isotope, electrons the chemistry.','Electrons fill orbitals by energy. Columns share outer configurations, so they share chemistry.','Across a period nuclear pull grows: atoms shrink and ionisation energy generally rises. Down a group the reverse holds.'],
read:[['OpenStax, Chemistry 2e','https://openstax.org/details/books/chemistry-2e','Chapters 1–2 and 6.'],['Primo Levi, The Periodic Table','','Memoir in elements, for pleasure.']],
task:'Predict three properties of germanium from its neighbours, as Mendeleev did, then check them.',
q:[
['atomic structure,isotopes','Carbon-12 and carbon-14 differ in...','number of neutrons','number of protons','chemical symbol','number of electrons when neutral','Same element, nearly the same chemistry, different mass and stability.'],
['periodic trends','Which atom is largest?','Potassium','Sodium','Chlorine','Bromine','Size increases down a group and decreases across a period.'],
['electron configuration,periodic trends','Sodium and potassium react alike because both have...','one electron in their outer shell','the same mass','the same number of protons in the nucleus','full outer shells','Each loses that electron readily to form a 1+ ion.'],
['periodic trends,ionization energy','The second ionisation energy of sodium is far larger than the first because...','the second electron comes from a filled inner shell','the atom has become negative and so repels electrons less','sodium has only one electron','neutrons hold the second electron','Jumps like this are evidence for shells.']],
g:[['atomic structure,isotopes','Count neutrons',()=>{let e=[['Iron',26,56],['Uranium',92,238],['Copper',29,63],['Gold',79,197],['Iodine',53,127]][R(0,4)];return{q:`${e[0]}-${e[2]} has atomic number ${e[1]}. How many neutrons does it have?`,a:e[2]-e[1],ex:`${e[2]} − ${e[1]} = ${e[2]-e[1]}.`}}]]});

mod({id:'bnd',sub:'chem',sym:'Bo',st:1,h:20,t:'Bonding and structure',pre:['atm'],
sum:'From shared electrons to shapes, polarity, and why water is liquid.',
ideas:['Bonds run from equal sharing to near-complete transfer, set by the difference in electronegativity.','Electron groups spread out around an atom, which gives molecular shape. Shape and bond polarity together decide whether a molecule is polar.','Forces between molecules are much weaker than bonds inside them. They set boiling points.'],
read:[['OpenStax, Chemistry 2e, chs 7–8 and 10','https://openstax.org/details/books/chemistry-2e','']],
task:'Explain why CO₂ is a gas and SiO₂ is sand, though carbon and silicon share a column.',
q:[
['molecular shape,polarity','CO₂ has polar bonds but is nonpolar because...','it is linear, so the bond dipoles cancel','oxygen is not electronegative enough to matter','it has no lone pairs at all','carbon is a metal','Water is bent, so its dipoles add up.'],
['hydrogen bonding,intermolecular forces','Water boils far higher than H₂S mainly because of...','hydrogen bonds between water molecules','stronger O–H bonds inside the molecule','water\'s greater mass','ionic bonding','Boiling separates molecules from each other. It does not break the covalent bonds.'],
['ionic bonding,polarity','Salt dissolves in water because...','water\'s polar molecules surround and stabilise the ions','water breaks the covalent bonds that join sodium to chlorine','salt melts in water','the ions evaporate','Polar solvents suit ions, and the entropy of mixing helps.'],
['molecular shape','Methane is tetrahedral because...','four electron pairs spread as far apart as possible','hydrogen atoms attract each other towards the four corners','carbon is cubic','it has two lone pairs','The angle is about 109.5°.']]});

mod({id:'sto',sub:'chem',sym:'Sm',st:1,h:20,t:'Reactions and the mole',pre:['atm'],
sum:'Accounting for atoms. The arithmetic that makes chemistry quantitative.',
ideas:['A mole is a count, 6.022 × 10²³, chosen so that atomic masses in u become grams per mole.','Balanced equations give ratios of moles, not of grams.','The limiting reactant runs out first and sets the yield.'],
read:[['OpenStax, Chemistry 2e, chs 3–4 and 9','https://openstax.org/details/books/chemistry-2e','']],
task:'Estimate how many kilograms of CO₂ come from burning a tank of petrol, treating it as octane.',
q:[
['stoichiometry,conservation laws','A balanced equation must conserve...','the number of each kind of atom','the number of molecules','the volume','the number of moles of substance','2H₂ + O₂ → 2H₂O goes from three molecules to two.'],
['limiting reactant,stoichiometry','3 mol H₂ and 1 mol O₂ react to form water. What is left over?','1 mol H₂','1 mol O₂','2 mol H₂','Nothing','O₂ uses up 2 mol H₂ and runs out first.'],
['oxidation and reduction','In 2Na + Cl₂ → 2NaCl, sodium is...','oxidised, since it loses electrons','reduced, since it loses electrons','oxidised, since it gains electrons','unchanged','Oxidation is loss and reduction is gain. They always come together.'],
['gas laws,moles','At fixed temperature, halving a gas\'s volume...','doubles its pressure','halves its pressure','doubles its temperature','leaves pressure unchanged','PV = nRT.']],
g:[['stoichiometry,moles','Grams to moles',()=>{let s=[['water (H₂O)',18],['carbon dioxide (CO₂)',44],['methane (CH₄)',16],['sodium hydroxide (NaOH)',40]][R(0,3)],n=R(2,9)/2;return{q:`How many moles are in ${s[1]*n} g of ${s[0]}? Molar mass ${s[1]} g/mol.`,a:n,tol:.01,ex:`${s[1]*n} ÷ ${s[1]} = ${n} mol.`}}],
['stoichiometry,moles,limiting reactant','Mole ratios',()=>{let n=R(1,8);return{q:`CH₄ + 2O₂ → CO₂ + 2H₂O. How many grams of water come from burning ${n} mol of CH₄? (H₂O is 18 g/mol.)`,a:36*n,ex:`${n} mol CH₄ gives ${2*n} mol water: ${2*n} × 18 = ${36*n} g.`}}]]});

mod({id:'equ',sub:'chem',sym:'Eq',st:2,h:24,t:'Energy and equilibrium',pre:['sto'],
sum:'Which way reactions go and where they stop. The partner of thermal physics.',
ideas:['ΔG = ΔH − TΔS decides direction at constant temperature and pressure: negative means spontaneous.','At equilibrium the forward and reverse rates are equal. The reactions have not stopped.','Le Chatelier: a disturbed equilibrium shifts to oppose the change. Only temperature alters K itself.'],
read:[['OpenStax, Chemistry 2e, chs 5, 13, 16','https://openstax.org/details/books/chemistry-2e','']],
task:'Explain the Haber process compromise: why use high pressure, a moderate temperature and a catalyst?',
q:[
['chemical equilibrium,equilibrium','At chemical equilibrium...','forward and reverse reactions proceed at equal rates','all reaction has stopped','the concentrations of reactants and products have become equal','the reactants are used up','It is dynamic. Amounts are constant but need not be equal.'],
['Gibbs energy,entropy','Ice melts above 0 °C, though melting absorbs heat, because...','the gain in entropy outweighs the enthalpy cost','melting releases heat','enthalpy does not matter','ice is the form of water with the higher entropy of the two','At higher T, the TΔS term wins and ΔG turns negative.'],
['Le Chatelier,equilibrium','For N₂ + 3H₂ ⇌ 2NH₃, raising the pressure shifts the mixture...','towards ammonia, the side with fewer gas molecules','towards nitrogen and hydrogen, the side with more gas molecules','nowhere','towards whichever is heavier','4 mol of gas becomes 2 mol.'],
['catalysis,equilibrium','Adding a catalyst to a system at equilibrium...','leaves the equilibrium amounts unchanged','increases the amount of product at equilibrium','increases K','makes the reaction exothermic','It speeds both directions equally, so equilibrium is only reached sooner.']],
g:[['Gibbs energy,entropy','Gibbs energy',()=>{let h=-R(2,12)*10,s=R(1,9)*(R(0,1)?1:-1)/20,t=300;return{q:`ΔH = ${h} kJ/mol, ΔS = ${s} kJ/(mol·K), T = ${t} K. Find ΔG in kJ/mol.`,a:h-t*s,tol:.1,ex:`ΔG = ${h} − ${t}(${s}) = ${+(h-t*s).toFixed(1)} kJ/mol, so it is ${h-t*s<0?'spontaneous':h-t*s>0?'not spontaneous':'at equilibrium'}.`}}]]});

mod({id:'acd',sub:'chem',sym:'Ac',st:2,h:18,t:'Acids, bases, buffers',pre:['equ'],
sum:'Proton transfer, the logarithmic pH scale, and how blood keeps its balance.',
ideas:['Acids donate protons and bases accept them. Strong means fully ionised. Concentrated means a lot per litre. These are different things.','pH = −log[H⁺], so one unit is a factor of ten.','A buffer is a weak acid with its conjugate base. It works best when pH is near pK<sub>a</sub>.'],
read:[['OpenStax, Chemistry 2e, chs 14–15','https://openstax.org/details/books/chemistry-2e','']],
task:'Explain how holding your breath changes blood pH, using the carbonic acid equilibrium.',
q:[
['pH,logarithms','A solution of pH 3 compared with pH 5 has H⁺ concentration...','100 times higher','2 times higher','100 times lower','20 times higher','Each unit is a factor of 10.'],
['acid strength','A "weak" acid is one that...','only partly ionises in water','is always dilute when dissolved in water','has a pH above 7','cannot harm you','Concentrated weak acids can still be dangerous.'],
['buffers,Le Chatelier,equilibrium','A buffer resists added acid because...','its conjugate base takes up the extra protons','its water evaporates','its pH is always 7','it contains a strong acid that outcompetes the added one','The equilibrium absorbs most of the change.'],
['acid strength,conjugate pairs','The conjugate base of a strong acid is...','a very weak base','a strong base','a strong acid','always a metal','HCl gives up its proton readily, so Cl⁻ hardly wants it back.']],
g:[['pH,logarithms','pH of a strong acid',()=>{let n=R(1,5);return{q:`Find the pH of a ${(10**-n).toFixed(n)} M solution of HCl.`,a:n,ex:`HCl ionises fully, so [H⁺] = 10<sup>−${n}</sup> and pH = ${n}.`}}]]});

mod({id:'kin',sub:'chem',sym:'Ki',st:3,h:20,t:'Kinetics and electrochemistry',pre:['equ','ca1'],
sum:'How fast reactions go, and how to run them through a wire.',
ideas:['Thermodynamics says whether, kinetics says how fast. Diamond is unstable to graphite and in no hurry.','Rate constants depend exponentially on activation energy over temperature. Catalysts offer a path with a lower barrier.','A battery separates oxidation from reduction, so the electrons must travel through your circuit.'],
read:[['OpenStax, Chemistry 2e, chs 12 and 17','https://openstax.org/details/books/chemistry-2e','']],
task:'Compare first-order drug elimination with radioactive decay, writing the shared equation.',
q:[
['activation energy,reaction rates','Paper in air does not burst into flame at room temperature because...','the activation energy is too high','burning paper is not spontaneous','there is no oxygen','the reaction is at equilibrium','It is thermodynamically favourable and kinetically slow.'],
['catalysis,activation energy','A catalyst speeds a reaction by...','providing a pathway with lower activation energy','raising the average kinetic energy of the reacting molecules','increasing ΔG','adding energy to the products','It is regenerated, and ΔG is unchanged.'],
['reaction rates,exponential decay,half-life','In a first-order reaction, the half-life...','does not depend on the starting concentration','doubles when the starting concentration is doubled','shrinks as reactant is used up','is always one second','Rate = k[A], the same equation as radioactive decay.'],
['oxidation and reduction,electrochemistry','In a working battery, electrons leave from the...','anode, where oxidation happens','cathode, where oxidation happens','anode, where reduction happens','electrolyte','Anode and oxidation both begin with vowels.']]});

mod({id:'org',sub:'chem',sym:'Or',st:3,h:30,t:'Organic chemistry',pre:['bnd','acd'],
sum:'Carbon\'s chemistry, learned as a few patterns of electron flow and not as a list of reactions.',
ideas:['Functional groups react in characteristic ways whatever they are attached to.','Most mechanisms are a nucleophile (electron-rich) attacking an electrophile (electron-poor). Curved arrows track electron pairs.','Mirror-image molecules can behave very differently in the body, because enzymes and receptors are themselves chiral.'],
read:[['Klein, Organic Chemistry as a Second Language','','Teaches the reasoning.'],['Master Organic Chemistry','https://www.masterorganicchemistry.com/','Free reference.']],
task:'Draw every isomer of C₄H₁₀O and name the functional group in each.',
q:[
['functional groups,acid strength','Which functional group is found in carboxylic acids?','−COOH','−OH alone','−NH₂','−CHO','−OH alone is an alcohol, −NH₂ an amine, and −CHO an aldehyde.'],
['nucleophiles and electrophiles,functional groups','A nucleophile is a species that...','donates an electron pair','accepts an electron pair','always carries a positive charge','contains a nucleus','Hydroxide is a typical example. It attacks electron-poor carbon.'],
['chirality,molecular shape','A carbon is a stereocentre when it has...','four different groups attached','a double bond','three identical groups and one different group','at least one oxygen','Its mirror image cannot then be superimposed on it.'],
['isomers,chirality','Ethanol and dimethyl ether are both C₂H₆O. They are...','structural isomers','enantiomers','isotopes','the same substance','Same formula, different connections, and very different boiling points because only ethanol hydrogen-bonds to itself.'],
['aromaticity,delocalization,molecular shape','Benzene is unusually stable because its electrons are...','delocalised around the ring','held in three fixed double bonds','all unpaired','ionised','All six bonds are the same length.']]});

mod({id:'bio',sub:'chem',sym:'Bc',st:4,h:22,t:'Chemistry of life',pre:['org','kin'],
sum:'Proteins, membranes, energy and information: everything so far, at work in a cell.',
ideas:['Life runs near equilibrium\'s edge by coupling: ATP hydrolysis drives reactions that would not go alone.','A protein\'s sequence determines its fold in many cases, largely by burying oily side chains. Its fold determines its function.','Respiration moves electrons from food to oxygen, storing energy as a proton gradient that spins ATP synthase.'],
read:[['Berg et al., Biochemistry, opening chapters','',''],['OpenStax, Biology 2e, chs 3–8','https://openstax.org/details/books/biology-2e','Free and gentler.'],['Nick Lane, The Vital Question','','A chemist\'s argument about the origin of life.']],
task:'Follow one glucose molecule to carbon dioxide and say where the energy is at each stage.',
q:[
['protein folding,entropy,hydrophobic effect','The hydrophobic effect that folds proteins is driven mostly by...','the increased entropy of the surrounding water','strong covalent bonds that form between the oily groups','gravity','the cell membrane','Water orders itself around exposed oily surfaces. Hiding them frees the water.'],
['enzymes,catalysis,activation energy','Enzymes work mainly by...','stabilising the transition state','making reactions exothermic','shifting the equilibrium towards products','heating the substrate','That lowers the activation energy.'],
['ATP coupling,Gibbs energy','Cells drive unfavourable reactions by...','coupling them to ATP hydrolysis so the total ΔG is negative','raising their temperature','breaking the second law locally, which is allowed for living systems','removing all the enzymes','ΔG values add when reactions share an intermediate.'],
['DNA,hydrogen bonding','G–C pairs hold DNA together more firmly than A–T pairs partly because they have...','three hydrogen bonds instead of two','covalent links between the two strands','more phosphates','larger sugars','Stacking between neighbouring bases contributes too, and is the larger effect.']]});
