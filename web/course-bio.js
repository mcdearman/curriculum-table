// Chemistry of life, by the sections of OpenStax Biology 2e, chapters 3 to 8, with Berg et al., Biochemistry as the deeper reading.
// Every answer is typed: a count, a number or a short word. The final's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const pk=a=>a[R(0,a.length-1)],M=x=>String(x).replace(/-/g,'−');
const NM=(...a)=>({w:[...new Set(a.flatMap(x=>[x,x.replace(/-/g,' '),x.replace(/[-, ]/g,'')]))],show:a[0]});
const COMP={A:'T',T:'A',G:'C',C:'G'};
const seq=n=>Array.from({length:n},()=>pk(['A','T','G','C'])).join('');
// ---- Chapter 3: Biological macromolecules ----
SECS.push(
{id:'3.1',t:'Synthesis of biological macromolecules',
q:[
['dehydration synthesis','Monomers are joined into polymers by a reaction that releases which small molecule? Type its name.',{w:['water','h2o']},'Dehydration (condensation) synthesis: an OH from one monomer and an H from the other leave as H₂O.'],
['hydrolysis','What is the reaction that breaks a polymer into monomers by adding water called? Type one word.',{w:['hydrolysis']},'Hydro-lysis, splitting with water: the reverse of dehydration synthesis.'],
['macromolecules','How many main classes of biological macromolecules does OpenStax describe?',{n:4},'Carbohydrates, lipids, proteins and nucleic acids.'],
['macromolecules','Which element is the backbone of every biological macromolecule? Type its name.',{w:['carbon','c']},'Carbon makes four covalent bonds, so it can build chains, branches and rings.']],
g:[
['dehydration synthesis','Water released in building a chain',()=>{const n=R(2,40),m=pk([['glucose units','a linear chain'],['amino acids','one polypeptide'],['nucleotides','one strand of DNA']]);
  return{q:`How many water molecules are released when ${n} ${m[0]} are joined into ${m[1]}?`,a:n-1,ex:`Each new bond releases one water, and a chain of ${n} has ${n-1} bonds between monomers.`}}],
['dehydration synthesis,molecular mass','Mass of a glucose polymer',()=>{const n=R(2,12);return{q:`Glucose has a molar mass of 180 g/mol and water 18 g/mol. What is the molar mass of a linear chain of ${n} glucose units, in g/mol?`,a:180*n-18*(n-1),ex:`${n} × 180 − ${n-1} × 18 = ${180*n-18*(n-1)} g/mol: each of the ${n-1} links loses one water.`}}]]},

{id:'3.2',t:'Carbohydrates',
q:[
['monosaccharides','What is the molecular formula of glucose? Type it, e.g. C6H12O6.',{w:['c6h12o6']},'A hexose: (CH₂O)₆.'],
['disaccharides','Sucrose is made of glucose and which other monosaccharide? Type its name.',{w:['fructose']},'Lactose is glucose with galactose; maltose is two glucoses.'],
['polysaccharides','Which glucose polymer do animals store in the liver and muscles? Type its name.',{w:['glycogen']},'Plants store starch; animals store the more highly branched glycogen.'],
['polysaccharides,glycosidic bonds','Cellulose links glucose with β 1-4 glycosidic bonds. Starch (amylose) links them with α or β 1-4 bonds? Type alpha or beta.',{w:['alpha']},'α 1-4 bonds make starch coil; β 1-4 bonds make cellulose straight, rigid fibres that humans cannot digest.'],
['polysaccharides','What polysaccharide forms the exoskeletons of insects and crustaceans and the cell walls of fungi? Type its name.',{w:['chitin']},'Chitin is a nitrogen-containing polysaccharide of N-acetylglucosamine.']],
g:[
['disaccharides,monosaccharides','Monosaccharides in a disaccharide',()=>{const c=pk([['sucrose',['glucose','fructose']],['lactose',['glucose','galactose']],['maltose',['glucose','glucose']]]);const other=c[1][1];
  return{q:`${c[0][0].toUpperCase()+c[0].slice(1)} is made of glucose and which monosaccharide? Type its name.`,a:{w:[other]},ex:`${c[0][0].toUpperCase()+c[0].slice(1)} = ${c[1].join(' + ')}, joined by a glycosidic bond.`}}]]},

{id:'3.3',t:'Lipids',
q:[
['triglycerides,dehydration synthesis','A triglyceride is made of one glycerol and how many fatty acids?',{n:3},'Each fatty acid is joined to one of glycerol\'s three OH groups by an ester bond.'],
['triglycerides','What kind of bond joins a fatty acid to glycerol in a fat? Type its name.',{w:['ester','ester bond','ester linkage']},'The acid\'s COOH and glycerol\'s OH condense, releasing water.'],
['fatty acids','A fatty acid with no C=C double bonds is called what? Type one word.',{w:['saturated']},'It is saturated with hydrogen. One or more C=C bonds make it unsaturated.'],
['phospholipids,hydrophobic effect','In a phospholipid, are the fatty acid tails hydrophobic or hydrophilic? Type one.',{w:['hydrophobic','nonpolar']},'The phosphate head is hydrophilic; the tails are hydrophobic, so phospholipids form bilayers in water.'],
['steroids','How many fused rings make up the core of a steroid such as cholesterol?',{n:4},'Three six-membered rings and one five-membered ring.']],
g:[
['fatty acids','Double bonds from a fatty acid formula',()=>{const n=pk([14,16,18,18,18,20,22]),k=R(0,Math.min(6,n/2-3)),H=2*n-2*k;
  return{q:`A fatty acid has the formula C<sub>${n}</sub>H<sub>${H}</sub>O<sub>2</sub>. How many C=C double bonds does its chain have?`,a:k,ex:`A saturated fatty acid with ${n} carbons is C<sub>${n}</sub>H<sub>${2*n}</sub>O<sub>2</sub> (the C=O of COOH is already counted). Each C=C removes two H: (${2*n} − ${H})/2 = ${k}.`}}],
['triglycerides,dehydration synthesis','Water released in making fats',()=>{const n=R(2,30);return{q:`How many water molecules are released when ${n} triglyceride molecules are made from glycerol and fatty acids?`,a:3*n,ex:`Each triglyceride has three ester bonds, each releasing one water: 3 × ${n} = ${3*n}.`}}]]},

{id:'3.4',t:'Proteins',
q:[
['amino acids','How many different amino acids are commonly found in proteins?',{n:20},'Twenty, each with the same backbone and a different R group.'],
['peptide bonds','What is the bond between two amino acids in a protein called? Type its name.',{w:['peptide','peptide bond']},'A covalent C–N bond formed by dehydration between one amino acid\'s carboxyl group and the next one\'s amino group.'],
['protein structure','Hydrogen bonds between backbone C=O and N–H groups give the α-helix and the β-pleated sheet. What level of protein structure are they? Type primary, secondary, tertiary or quaternary.',{w:['secondary']},'Primary is the sequence; tertiary the whole 3D fold set by R-group interactions; quaternary the joining of subunits.'],
['protein structure','Hemoglobin is built of four polypeptide subunits. What level of structure describes how they fit together? Type one word.',{w:['quaternary']},'Quaternary structure exists only in proteins with more than one subunit.'],
['protein folding,entropy,hydrophobic effect','The hydrophobic effect that folds proteins is driven mostly by an increase in what property of the surrounding water? Type one word.',{w:['entropy','disorder']},'Water orders itself around exposed oily surfaces. Burying them frees the water, raising its entropy.','bio-1mgb24y'],
['protein structure,mutations','In sickle-cell anemia one amino acid of the β chain of hemoglobin is changed. Glutamic acid is replaced by which amino acid? Type its name.',{w:['valine','val']},'A single change in primary structure: the oily valine makes the hemoglobin molecules stick together into fibres.']],
g:[
['amino acids,protein structure','Number of possible sequences',()=>{const n=R(2,6);return{q:`How many different sequences are possible for a peptide of ${n} amino acids, using the 20 standard amino acids?`,a:20**n,ex:`20 choices at each of ${n} positions: 20<sup>${n}</sup> = ${(20**n).toLocaleString('en-US')}.`}}]]},

{id:'3.5',t:'Nucleic acids',
q:[
['dna,hydrogen bonding','How many hydrogen bonds hold a G–C base pair together?',{n:3},'G–C pairs have three hydrogen bonds, A–T pairs two. Stacking between neighbouring bases matters too, and is the larger effect.','bio-qye6s7'],
['nucleotides','A nucleotide has a nitrogenous base, a five-carbon sugar and what third part? Type its name.',{w:['phosphate','phosphate group','a phosphate group','a phosphate']},'Nucleotides are joined through their phosphates into a sugar-phosphate backbone.'],
['nucleotides','Which pyrimidine base is found in RNA but not in DNA? Type its name.',{w:['uracil','u']},'RNA has uracil in place of thymine, and ribose in place of deoxyribose.'],
['nucleotides','Adenine and guanine have two rings. What class of bases are they? Type one word.',{w:['purines','purine']},'Purines have a double ring; the pyrimidines (C, T, U) have one.'],
['dna','What bond links the nucleotides along one strand of DNA? Type its name.',{w:['phosphodiester','phosphodiester bond','phosphodiester linkage']},'A phosphate bridges the 3′ carbon of one sugar and the 5′ carbon of the next.']],
g:[
['dna,base pairing','Chargaff\'s rule',()=>{const a=R(10,40),g=50-a,ask=pk(['G','C','T']),v=ask==='T'?a:g;
  return{q:`A double-stranded DNA sample is ${a}% adenine. What percent of its bases are ${{G:'guanine',C:'cytosine',T:'thymine'}[ask]}?`,a:v,ex:`A pairs with T, so T = ${a}%; that leaves ${100-2*a}% for G and C, split equally: ${g}% each.`}}],
['dna,hydrogen bonding','Hydrogen bonds in a duplex',()=>{const s=seq(R(6,12)),h=[...s].reduce((t,b)=>t+(b==='G'||b==='C'?3:2),0);
  return{q:`How many hydrogen bonds hold together the double-stranded DNA whose one strand is 5′-${s}-3′?`,a:h,ex:`Each A–T pair has 2 and each G–C pair 3. The strand has ${[...s].filter(b=>'GC'.includes(b)).length} G or C and ${[...s].filter(b=>'AT'.includes(b)).length} A or T: ${h}.`}}],
['base pairing,dna','Complementary strand',()=>{const s=seq(R(6,10)),c=[...s].map(b=>COMP[b]).reverse().join('');
  return{q:`One strand of DNA is 5′-${s}-3′. Write the complementary strand 5′ to 3′, letters only.`,a:{w:[c.toLowerCase()],show:c},ex:`Pair each base (A–T, G–C) and read the new strand from its own 5′ end, which lies opposite the given 3′ end: 5′-${c}-3′.`}}]]});

// ---- Chapter 4: Cell structure ----
SECS.push(
{id:'4.1',t:'Studying cells',
q:[
['microscopy','What is the smallest unit of life? Type one word.',{w:['cell','the cell','a cell']},'Cell theory: all living things are made of cells, the cell is the basic unit of life, and new cells come from existing cells.'],
['microscopy','Which kind of microscope can show the inside of a cell at much higher magnification and resolution, but not living cells: light or electron? Type one.',{w:['electron','electron microscope']},'Electron beams have far shorter wavelengths than light, but the specimen must be fixed and kept in a vacuum.'],
['microscopy','Which kind of electron microscope shows the surface of a specimen in 3D, scanning or transmission? Type one.',{w:['scanning','scanning electron microscope','sem']},'A transmission electron microscope sends electrons through a thin section to show internal structure.']],
g:[
['magnification,microscopy','Total magnification',()=>{const o=pk([4,10,40,100]),e=pk([10,15]);return{q:`A light microscope has a ${o}× objective lens and a ${e}× eyepiece. What is the total magnification?`,a:o*e,ex:`Multiply the two lenses: ${o} × ${e} = ${o*e}×.`}}],
['magnification','Real size from an image',()=>{const m=pk([100,400,1000]),real=R(2,60),img=real*m/1000;return{q:`Under ${m}× total magnification, a cell's image measures ${img} mm across. What is the cell's real diameter, in micrometres (µm)?`,a:real,ex:`Real size = image size / magnification = ${img} mm / ${m} = ${+(img/m).toPrecision(6)} mm = ${real} µm.`}}]]},

{id:'4.2',t:'Prokaryotic cells',
q:[
['prokaryotes','Prokaryotes lack a nucleus. What is the region where their DNA sits called? Type its name.',{w:['nucleoid','the nucleoid']},'The chromosome sits in the nucleoid, with no membrane around it.'],
['prokaryotes','What do prokaryotes use for the protein synthesis that every cell needs? Type the organelle.',{w:['ribosomes','ribosome']},'All cells have plasma membrane, cytoplasm, DNA and ribosomes; prokaryotic ribosomes are smaller.'],
['cell size,surface area to volume','As a cell grows bigger, does its surface area to volume ratio go up or down? Type up or down.',{w:['down','decreases','decrease','goes down']},'Volume grows as the cube of the size, area only as the square, so a big cell has too little membrane for its volume.'],
['prokaryotes','Most bacteria have a cell wall made mainly of which polymer? Type its name.',{w:['peptidoglycan','murein']},'Peptidoglycan: sugar chains cross-linked by peptides.']],
g:[
['surface area to volume','Surface area to volume ratio',()=>{const sh=pk(['cube','sphere']),x=R(1,10);const v=sh==='cube'?6/x:3/x;
  return{q:`What is the surface area to volume ratio of a ${sh} ${sh==='cube'?`with sides of ${x} µm`:`of radius ${x} µm`}, in µm⁻¹? Give 3 decimal places.`,a:{n:v,tol:.0011},ex:sh==='cube'?`Area 6s², volume s³, ratio 6/s = 6/${x} = ${v.toFixed(3)}.`:`Area 4πr², volume (4/3)πr³, ratio 3/r = 3/${x} = ${v.toFixed(3)}.`}}],
['surface area to volume,cell size','How the ratio changes with size',()=>{const k=R(2,10);return{q:`A spherical cell grows to ${k} times its original diameter. By what factor does its surface area to volume ratio change? Give a fraction such as 1/3.`,a:{n:1/k,show:'1/'+k,tol:.0005},ex:`The ratio is 3/r, so multiplying r by ${k} divides it by ${k}: a factor of 1/${k}.`}}]]},

{id:'4.3',t:'Eukaryotic cells',
q:[
['organelles','Which organelle makes ATP by cellular respiration? Type its name.',{w:['mitochondrion','mitochondria','the mitochondrion','mitochondrium']},'Mitochondria carry out the citric acid cycle and oxidative phosphorylation.'],
['organelles','Which structure inside the nucleus assembles ribosomal subunits? Type its name.',{w:['nucleolus','the nucleolus']},'The nucleolus is a dense region where rRNA is made and combined with proteins.'],
['organelles,endosymbiosis','Mitochondria and chloroplasts have their own DNA and ribosomes and two membranes. What theory explains this? Type its name.',{w:['endosymbiosis','endosymbiotic theory','endosymbiont theory','the endosymbiotic theory','endosymbiotic']},'They descend from bacteria taken in by an ancestral eukaryotic cell.'],
['organelles','Which organelle carries out photosynthesis in plant cells? Type its name.',{w:['chloroplast','chloroplasts','the chloroplast']},'Chloroplasts hold chlorophyll in their thylakoid membranes.'],
['organelles','Which small organelle breaks down fatty acids and detoxifies, producing hydrogen peroxide? Type its name.',{w:['peroxisome','peroxisomes']},'Peroxisomes contain catalase, which breaks the H₂O₂ down to water and oxygen.']],
g:[]},

{id:'4.4',t:'The endomembrane system and proteins',
q:[
['endomembrane system','Which part of the endoplasmic reticulum is studded with ribosomes? Type rough or smooth.',{w:['rough','rough er','the rough er']},'The rough ER makes proteins for membranes and for secretion. The smooth ER makes lipids and stores calcium.'],
['endomembrane system','Which organelle sorts, tags and packages proteins and lipids it receives from the ER? Type its name.',{w:['golgi','golgi apparatus','the golgi apparatus','golgi body','golgi complex']},'Vesicles arrive at the cis face and leave from the trans face.'],
['endomembrane system','Which organelle digests worn-out organelles and food particles with enzymes that work best at low pH? Type its name.',{w:['lysosome','lysosomes']},'Lysosomes are part of the endomembrane system in animal cells.'],
['endomembrane system,protein targeting','A secreted protein travels from the rough ER through which organelle before a vesicle carries it to the plasma membrane? Type its name.',{w:['golgi','golgi apparatus','the golgi apparatus','golgi body','golgi complex']},'Rough ER, then Golgi, then a secretory vesicle that fuses with the plasma membrane.']],
g:[
['endomembrane system,organelles','Part of the endomembrane system or not',()=>{const c=pk([['the nuclear envelope','yes'],['the Golgi apparatus','yes'],['a lysosome','yes'],['a vesicle','yes'],['the plasma membrane','yes'],['the rough ER','yes'],['a mitochondrion','no'],['a chloroplast','no'],['a ribosome','no']]);
  return{q:`Is ${c[0]} part of the endomembrane system? Type yes or no.`,a:{w:[c[1]]},ex:c[1]==='yes'?'The endomembrane system is the nuclear envelope, ER, Golgi, lysosomes, vesicles, vacuoles and the plasma membrane, linked by vesicle traffic.':c[0]==='a ribosome'?'It is not: a ribosome has no membrane at all, though many sit on the rough ER.':'It is not: mitochondria and chloroplasts are not linked to the system by vesicle traffic.'}}]]},

{id:'4.5',t:'The cytoskeleton',
q:[
['cytoskeleton','Which protein makes up microfilaments? Type its name.',{w:['actin']},'Actin microfilaments, the thinnest fibres, work with myosin in muscle contraction and cell crawling.'],
['cytoskeleton','Which protein makes up microtubules? Type its name.',{w:['tubulin']},'Microtubules are hollow tubes of α- and β-tubulin dimers.'],
['cytoskeleton','Which of the three cytoskeleton fibres is the thickest? Type microfilaments, intermediate filaments or microtubules.',{w:['microtubules','microtubule']},'About 25 nm across, against about 7 nm for microfilaments and 8 to 10 nm for intermediate filaments.'],
['cytoskeleton,cilia and flagella','In the 9 + 2 arrangement of a cilium, how many microtubules are there in all (counting each doublet as two)?',{n:20},'Nine doublets around the edge (18) plus two in the centre.'],
['cytoskeleton','A centriole is a cylinder of how many triplets of microtubules?',{n:9},'Nine triplets; a centrosome has two centrioles at right angles.']],
g:[]},

{id:'4.6',t:'Connections between cells and cellular activities',
q:[
['cell junctions','What channels pass through plant cell walls to join the cytoplasm of neighbouring cells? Type their name.',{w:['plasmodesmata','plasmodesma']},'Plant cells have walls, so they connect through plasmodesmata.'],
['cell junctions','Which animal cell junction forms a watertight seal between cells, as in the lining of the bladder? Type its name.',{w:['tight junction','tight junctions']},'Desmosomes rivet cells together; gap junctions let small molecules pass.'],
['cell junctions','Which animal cell junction lets ions and small molecules pass directly between neighbouring cells, like plasmodesmata in plants? Type its name.',{w:['gap junction','gap junctions']},'Gap junctions are channels of connexin proteins.'],
['extracellular matrix','What is the most abundant protein of the animal extracellular matrix? Type its name.',{w:['collagen']},'Collagen fibres are woven with proteoglycans; integrins link the matrix to the cytoskeleton.'],
['cell junctions','Which junction rivets cells together like spot welds, linked to intermediate filaments, as in the skin? Type its name.',{w:['desmosome','desmosomes']},'Desmosomes are anchored by cadherins and keratin filaments.']],
g:[]});

// ---- Chapter 5: Structure and function of plasma membranes ----
SECS.push(
{id:'5.1',t:'Components and structure',
q:[
['membrane structure','What is the name of the model that describes the plasma membrane as a fluid sheet of lipids with proteins moving in it? Type it.',{w:['fluid mosaic','fluid mosaic model','the fluid mosaic model']},'Proposed by Singer and Nicolson in 1972.'],
['membrane structure,phospholipids','How many layers of phospholipids make up a plasma membrane?',{n:2},'A bilayer, tails inward and heads facing the water on either side.'],
['membrane structure','Which lipid sits among the phospholipids of animal membranes and keeps them from becoming too fluid or too stiff? Type its name.',{w:['cholesterol']},'Cholesterol buffers membrane fluidity against temperature changes.'],
['membrane proteins','Proteins that span the whole membrane are integral or peripheral? Type one.',{w:['integral','integral proteins','transmembrane']},'Peripheral proteins sit on one surface only.'],
['membrane structure','Carbohydrate chains attached to membrane proteins make what? Type one word.',{w:['glycoproteins','glycoprotein']},'Attached to lipids they make glycolipids. Together they form the glycocalyx used for cell recognition.']],
g:[]},

{id:'5.2',t:'Passive transport',
q:[
['passive transport','Does passive transport use ATP? Type yes or no.',{w:['no']},'Substances move down their concentration gradient, so no energy is spent.'],
['osmosis','What is the diffusion of water across a selectively permeable membrane called? Type one word.',{w:['osmosis']},'Water moves toward the side with more solute.'],
['facilitated diffusion','Glucose crosses many membranes down its gradient through carrier proteins, without ATP. What is this called? Type it.',{w:['facilitated diffusion','facilitated transport']},'Passive, but helped by a protein.'],
['tonicity,osmosis','A red blood cell in a hypotonic solution takes up water. Does it swell or shrink? Type swell or shrink.',{w:['swell','swells','swell and burst','lyse','burst']},'Water flows in toward the higher solute concentration inside; it may lyse.']],
g:[
['tonicity','Hypertonic, hypotonic or isotonic',()=>{const ci=R(3,9)*50,cout=ci+pk([-1,0,1])*R(1,2)*50,w=cout>ci?'hypertonic':cout<ci?'hypotonic':'isotonic';
  return{q:`A cell's cytoplasm has a solute concentration of ${ci} mOsm/L. It is placed in a solution of ${cout} mOsm/L of a solute that cannot cross the membrane. Is the solution hypertonic, hypotonic or isotonic to the cell? Type one.`,a:{w:[w]},ex:w==='hypertonic'?'More solute outside: hypertonic. Water leaves the cell.':w==='hypotonic'?'Less solute outside: hypotonic. Water enters the cell.':'Equal concentrations: isotonic. No net water movement.'}}],
['osmosis,tonicity','Which way water moves',()=>{const ci=R(2,9)*50;let co=R(1,10)*50;while(co===ci)co=R(1,10)*50;const w=co>ci?'out':'in';
  return{q:`A cell with ${ci} mOsm/L of impermeant solute inside sits in ${co} mOsm/L outside. Does net water flow into the cell or out of it? Type in or out.`,a:{w:[w,w==='in'?'into the cell':'out of the cell']},ex:`Water moves toward the higher solute concentration, which is ${co>ci?'outside':'inside'}: ${w}.`}}]]},

{id:'5.3',t:'Active transport',
q:[
['active transport,sodium-potassium pump','How many Na⁺ ions does the sodium-potassium pump move out of the cell per ATP?',{n:3},'Three Na⁺ out and two K⁺ in, so each cycle moves one net positive charge out.'],
['active transport,sodium-potassium pump','How many K⁺ ions does the sodium-potassium pump move into the cell per ATP?',{n:2},'Two K⁺ in for three Na⁺ out.'],
['active transport','A transporter that moves two different substances in the same direction is called what? Type one word.',{w:['symporter','symport','cotransporter']},'A uniporter carries one substance; an antiporter moves two in opposite directions.'],
['active transport','Using the Na⁺ gradient made by the pump to drive glucose into a cell is primary or secondary active transport? Type one.',{w:['secondary','secondary active transport']},'Primary active transport spends ATP directly; secondary uses a gradient that ATP built.'],
['electrochemical gradient','A gradient that combines a concentration difference with a voltage across the membrane is called what? Type it.',{w:['electrochemical gradient','electrochemical']},'For an ion both matter: the inside of a cell is negative, which pulls cations in.']],
g:[
['sodium-potassium pump','Ions moved by the pump',()=>{const n=R(2,500),ask=pk(['Na⁺ ions does it move out','K⁺ ions does it move in','net positive charges does it move out']),v=ask[0]==='N'&&ask[1]==='a'?3*n:ask[0]==='K'?2*n:n;
  return{q:`The sodium-potassium pump hydrolyses ${n} ATP. How many ${ask}?`,a:v,ex:`Each ATP moves 3 Na⁺ out and 2 K⁺ in, a net 1 positive charge out. For ${n} ATP: ${v}.`}}]]},

{id:'5.4',t:'Bulk transport',
q:[
['bulk transport','What is the engulfing of large particles or whole cells by a cell called? Type one word.',{w:['phagocytosis']},'"Cell eating": macrophages do it to bacteria.'],
['bulk transport','What is the taking in of droplets of extracellular fluid called? Type one word.',{w:['pinocytosis']},'"Cell drinking".'],
['bulk transport','What is the release of a vesicle\'s contents by fusion with the plasma membrane called? Type one word.',{w:['exocytosis']},'The reverse of endocytosis: how cells secrete hormones and enzymes.'],
['bulk transport','Cells take up LDL cholesterol by binding it to specific receptors in coated pits. What is this called? Type it.',{w:['receptor-mediated endocytosis','receptor mediated endocytosis']},'In familial hypercholesterolemia the LDL receptor is faulty, so LDL builds up in the blood.'],
['bulk transport,active transport','Does bulk transport require energy? Type yes or no.',{w:['yes']},'Moving membrane and vesicles takes ATP.']],
g:[]});

// ---- Chapter 6: Metabolism ----
const RT=8.314e-3*298;// kJ/mol at 298 K
SECS.push(
{id:'6.1',t:'Energy and metabolism',
q:[
['metabolism','What is the name for all the chemical reactions in a cell taken together? Type one word.',{w:['metabolism']},'Metabolism includes both building up and breaking down.'],
['anabolism and catabolism','Pathways that build complex molecules from simpler ones and need energy are anabolic or catabolic? Type one.',{w:['anabolic']},'Catabolic pathways break molecules down and release energy.'],
['anabolism and catabolism','Is photosynthesis, which builds sugar from CO₂ and water, anabolic or catabolic? Type one.',{w:['anabolic']},'It uses light energy to build glucose.'],
['anabolism and catabolism','Is cellular respiration, which breaks glucose down to CO₂ and water, anabolic or catabolic? Type one.',{w:['catabolic']},'It releases the energy stored in glucose, some of it captured as ATP.']],
g:[
['anabolism and catabolism','Anabolic or catabolic',()=>{const c=pk([['protein synthesis','anabolic'],['glycolysis','catabolic'],['DNA replication','anabolic'],['the digestion of starch to glucose','catabolic'],['fatty acid synthesis','anabolic'],['β-oxidation of fatty acids','catabolic'],['glycogen synthesis in the liver','anabolic'],['the breakdown of glycogen','catabolic'],['the citric acid cycle','catabolic']]);
  return{q:`Is ${c[0]} anabolic or catabolic? Type one.`,a:{w:[c[1]]},ex:c[1]==='anabolic'?'It builds a larger molecule from smaller ones, using energy.':'It breaks a molecule down, releasing energy.'}}]]},

{id:'6.2',t:'Potential, kinetic, free and activation energy',
q:[
['energy forms','Is the energy stored in chemical bonds potential or kinetic energy? Type one.',{w:['potential','potential energy']},'It is energy of position, the arrangement of electrons and nuclei. Kinetic energy is energy of motion.'],
['gibbs energy','An exergonic reaction has a ΔG that is negative or positive? Type one.',{w:['negative','negative δg','less than zero']},'It releases free energy and can happen spontaneously. Endergonic reactions have ΔG > 0.'],
['activation energy','What is the energy that must be put in to start a reaction, even an exergonic one, called? Type it.',{w:['activation energy','energy of activation','ea']},'It is the climb to the transition state.'],
['activation energy,catalysis','Does a catalyst change the ΔG of a reaction? Type yes or no.',{w:['no']},'It lowers the activation energy only; where the equilibrium lies is unchanged.']],
g:[
['gibbs energy','ΔG from ΔH and ΔS',()=>{const H=R(-80,80),S=R(-200,200),T=pk([273,298,310,350]),G=H-T*S/1000;
  return{q:`A reaction has ΔH = ${M(H)} kJ/mol and ΔS = ${M(S)} J/(mol·K). What is ΔG at ${T} K, in kJ/mol? Give 2 decimal places.`,a:{n:G,tol:.006},ex:`ΔG = ΔH − TΔS = ${M(H)} − ${T} × (${M(S)}/1000) = ${M(G.toFixed(2))} kJ/mol. ${G<0?'Negative: exergonic.':'Positive: endergonic.'}`}}],
['gibbs energy,equilibrium constant','ΔG away from standard conditions',()=>{const G0=R(-30,30),e=R(-4,4),G=G0+RT*Math.log(10**e);
  return{q:`A reaction has ΔG°′ = ${M(G0)} kJ/mol. In the cell the ratio [products]/[reactants] is 10<sup>${M(e)}</sup>. What is ΔG at 298 K, in kJ/mol? Use ΔG = ΔG°′ + RT ln Q with R = 8.314 J/(mol·K), and give 1 decimal place.`,a:{n:G,tol:.06},ex:`RT ln Q = 2.478 × ln(10<sup>${M(e)}</sup>) = ${M((RT*Math.log(10**e)).toFixed(2))}, so ΔG = ${M(G.toFixed(1))} kJ/mol.`}}]]},

{id:'6.3',t:'The laws of thermodynamics',
q:[
['thermodynamics','Which law of thermodynamics says that energy is neither created nor destroyed? Type first or second.',{w:['first','the first','first law']},'Energy only changes form.'],
['thermodynamics,entropy','The second law says every energy transfer increases the what of the universe? Type one word.',{w:['entropy','disorder']},'Some energy always ends up as unusable heat.'],
['thermodynamics','Is a living cell an open or a closed system? Type one.',{w:['open','an open system','open system']},'It exchanges both energy and matter with its surroundings.'],
['thermodynamics','In energy transfers in a cell, the energy that is not captured for work is released mostly as what? Type one word.',{w:['heat','thermal energy']},'That is why no transfer is 100% efficient.'],
['entropy','When an ice cube melts, does its entropy increase or decrease? Type one.',{w:['increase','increases']},'Liquid water is less ordered than ice.']],
g:[
['thermodynamics,atp yield','Energy captured and lost',()=>{const f=R(25,40),E=2870,c=E*f/100;
  return{q:`Oxidising a mole of glucose releases about 2870 kJ of free energy. If a cell captures ${f}% of it in ATP, how many kJ per mole of glucose are released as heat?`,a:{n:E-c,tol:.5},ex:`${100-f}% of 2870 = ${(E-c).toFixed(1)} kJ. The second law forbids capturing all of it.`}}]]},

{id:'6.4',t:'ATP: adenosine triphosphate',
q:[
['atp','How many phosphate groups does ATP have?',{n:3},'Adenine, ribose and three phosphates; hydrolysing the last bond gives ADP.'],
['atp','Hydrolysis of ATP gives ADP and what? Type its name.',{w:['phosphate','inorganic phosphate','pi','a phosphate','phosphate group']},'ATP + H₂O → ADP + Pᵢ.'],
['atp,energy coupling','Transferring a phosphate group from ATP to another molecule is called what? Type one word.',{w:['phosphorylation']},'The phosphorylated molecule is higher in free energy, which drives the next step.'],
['atp,gibbs energy','What is ΔG for ATP hydrolysis under standard conditions, in kcal/mol, as OpenStax gives it?',{n:-7.3,tol:.05,show:'−7.3'},'About −7.3 kcal/mol (−30.5 kJ/mol). In the cell, where ATP is kept far above its equilibrium level, it is more negative still.'],
['energy coupling,gibbs energy','A reaction with ΔG = +4.0 kcal/mol is coupled to the hydrolysis of one ATP (ΔG = −7.3 kcal/mol) through a shared intermediate. What is ΔG of the coupled reaction, in kcal/mol?',{n:-3.3,tol:.05,show:'−3.3'},'ΔG values add when reactions share an intermediate: +4.0 − 7.3 = −3.3, so the coupled reaction goes.','bio-1azos11']],
g:[
['energy coupling','How many ATP a reaction needs',()=>{let G=R(10,400)/10;while(Math.abs(G/7.3-Math.round(G/7.3))<1e-6)G=R(10,400)/10;const n=Math.floor(G/7.3)+1;
  return{q:`A reaction has ΔG = +${G} kcal/mol. What is the least number of ATP hydrolysed (−7.3 kcal/mol each) that makes the coupled reaction exergonic?`,a:n,ex:`Need 7.3n > ${G}: n > ${(G/7.3).toFixed(2)}, so n = ${n}.`}}]]},

{id:'6.5',t:'Enzymes',
q:[
['enzymes,catalysis,activation energy','Enzymes speed reactions mainly by stabilising which state of the reaction, lowering the activation energy? Type the term.',{w:['transition state','the transition state']},'Binding the transition state more tightly than the substrate lowers the barrier.','bio-1m3fipq'],
['enzymes','What is the region of an enzyme where the substrate binds called? Type it.',{w:['active site','the active site']},'Its R groups hold the substrate and help the reaction.'],
['enzymes','The model in which the enzyme changes shape slightly as the substrate binds is called what? Type it.',{w:['induced fit','induced-fit','the induced fit model','induced fit model']},'It replaced the rigid lock-and-key model.'],
['enzyme inhibition','An inhibitor that binds the active site and competes with the substrate is what kind? Type one word.',{w:['competitive']},'Enough substrate can outcompete it.'],
['enzyme inhibition','An inhibitor that binds elsewhere on the enzyme and changes its shape is what kind? Type one word.',{w:['allosteric','noncompetitive','non-competitive']},'Allosteric (noncompetitive) inhibition cannot be overcome by adding substrate.'],
['cofactors','Organic helper molecules such as vitamin-derived NAD⁺ are called cofactors or coenzymes? Type one.',{w:['coenzymes','coenzyme']},'Cofactors are inorganic ions such as Fe²⁺ and Mg²⁺.'],
['enzyme inhibition,regulation of respiration','When a pathway\'s end product inhibits an enzyme early in the pathway, what is that called? Type it.',{w:['feedback inhibition','negative feedback','feedback']},'It stops the cell making more than it needs.']],
g:[
['michaelis-menten','Rate from the Michaelis–Menten equation',()=>{const V=R(5,50),K=R(1,20)/2,S=R(1,40)/2,v=V*S/(K+S);
  return{q:`An enzyme has V<sub>max</sub> = ${V} µmol/min and K<sub>M</sub> = ${K} mM. What is the rate at [S] = ${S} mM, in µmol/min? Give 2 decimal places.`,a:{n:v,tol:.006},ex:`v = V<sub>max</sub>[S]/(K<sub>M</sub> + [S]) = ${V} × ${S}/(${K} + ${S}) = ${v.toFixed(2)}.`}}]]});

// ---- Chapter 7: Cellular respiration ----
SECS.push(
{id:'7.1',t:'Energy in living systems',
q:[
['redox','Is the loss of electrons oxidation or reduction? Type one.',{w:['oxidation']},'OIL RIG: oxidation is loss, reduction is gain.'],
['electron carriers,redox','What does NAD⁺ become when it is reduced? Type its formula.',{w:['nadh','nadh h','nadh + h+']},'It takes two electrons and a proton: NAD⁺ + 2e⁻ + H⁺ → NADH.'],
['redox','In cellular respiration, is glucose oxidised or reduced? Type one.',{w:['oxidised','oxidized']},'Its electrons are passed, step by step, to oxygen.'],
['redox','In cellular respiration, is oxygen oxidised or reduced? Type one.',{w:['reduced']},'It gains the electrons and becomes water.'],
['atp','Making ATP by the direct transfer of a phosphate from a substrate molecule to ADP is called what? Type it.',{w:['substrate-level phosphorylation','substrate level phosphorylation']},'As in glycolysis. Most ATP is made instead by oxidative phosphorylation.'],
['electron carriers','What is the reduced form of FAD? Type its formula.',{w:['fadh2']},'FAD takes two electrons and two protons.']],
g:[]},

{id:'7.2',t:'Glycolysis',
q:[
['glycolysis','Where in the cell does glycolysis happen? Type one word.',{w:['cytoplasm','cytosol','the cytoplasm','the cytosol']},'Every cell, prokaryote or eukaryote, does it there.'],
['glycolysis','How many ATP are spent in the first half of glycolysis per glucose?',{n:2},'Two phosphorylations trap and destabilise the sugar before it is split.'],
['glycolysis','How many ATP are made in the second half of glycolysis per glucose?',{n:4},'Two per three-carbon sugar, by substrate-level phosphorylation; net 2.'],
['glycolysis','How many carbon atoms does a pyruvate molecule have?',{n:3},'Glucose (6 C) is split into two three-carbon pieces.'],
['glycolysis,enzymes','Which enzyme catalyses the first step of glycolysis, phosphorylating glucose? Type its name.',{w:['hexokinase','glucokinase']},'Glucose-6-phosphate cannot leave the cell.']],
g:[
['glycolysis','Glycolysis products',()=>{const n=R(2,50),c=pk([['net ATP',2],['NADH',2],['pyruvate molecules',2],['ATP made in the second half',4]]);
  return{q:`${n} glucose molecules go through glycolysis. How many ${c[0]} result?`,a:c[1]*n,ex:`Per glucose: ${c[1]}. For ${n}: ${c[1]*n}.`}}]]},

{id:'7.3',t:'Oxidation of pyruvate and the citric acid cycle',
q:[
['citric acid cycle','Where in the cell does the citric acid cycle run in eukaryotes? Type it.',{w:['matrix','mitochondrial matrix','the mitochondrial matrix','the matrix']},'Pyruvate is carried into the mitochondrion and oxidised there.'],
['pyruvate oxidation','How many CO₂ are released when one pyruvate is turned into acetyl CoA?',{n:1},'One carbon leaves as CO₂, and one NADH is made.'],
['citric acid cycle','Acetyl CoA joins with oxaloacetate to form which molecule? Type its name.',{w:['citrate','citric acid']},'Hence the name of the cycle.'],
['citric acid cycle,electron carriers','How many NADH does one turn of the citric acid cycle produce?',{n:3},'Plus one FADH₂, one ATP (or GTP) and two CO₂.'],
['citric acid cycle,electron carriers','How many FADH₂ does one turn of the citric acid cycle produce?',{n:1},'From the oxidation of succinate.']],
g:[
['citric acid cycle,pyruvate oxidation','Totals from glucose to the end of the cycle',()=>{const n=R(1,20),c=pk([['CO₂ molecules',6],['NADH molecules',10],['FADH₂ molecules',2],['ATP or GTP made by substrate-level phosphorylation',4]]);
  return{q:`${n} glucose molecules are taken through glycolysis, pyruvate oxidation and the citric acid cycle. In total, how many ${c[0]} are produced?`,a:c[1]*n,ex:{6:'Per glucose: 2 CO₂ from pyruvate oxidation and 4 from two turns of the cycle, 6.',10:'Per glucose: 2 NADH from glycolysis, 2 from pyruvate oxidation and 6 from two turns of the cycle, 10.',2:'Per glucose: 1 FADH₂ per turn, two turns: 2.',4:'Per glucose: 2 net from glycolysis and 1 per turn of the cycle: 4.'}[c[1]]+` For ${n}: ${c[1]*n}.`}}]]},

{id:'7.4',t:'Oxidative phosphorylation',
q:[
['oxidative phosphorylation','What is the final electron acceptor of the electron transport chain? Type its name.',{w:['oxygen','o2','molecular oxygen']},'Oxygen takes the electrons and protons and becomes water.'],
['oxidative phosphorylation','In eukaryotes, the electron transport chain sits in which membrane? Type it.',{w:['inner mitochondrial membrane','the inner mitochondrial membrane','inner membrane','mitochondrial inner membrane']},'Its folds, the cristae, give it a large area.'],
['chemiosmosis','Which enzyme uses the flow of protons back across the membrane to make ATP? Type its name.',{w:['atp synthase']},'Protons turn its rotor; the turning drives ADP + Pᵢ → ATP.'],
['chemiosmosis','Making ATP with the energy of a proton gradient is called what? Type one word.',{w:['chemiosmosis']},'Peter Mitchell\'s idea.'],
['chemiosmosis,oxidative phosphorylation','The chain pumps protons from the matrix into which compartment? Type it.',{w:['intermembrane space','the intermembrane space']},'That is where the H⁺ concentration builds up.']],
g:[
['atp yield,oxidative phosphorylation','ATP from carriers',()=>{const a=R(2,12),b=R(0,4),s=R(0,4),p=pk([2.5,3]),r=pk([1.5,2]),t=a*p+b*r+s;
  return{q:`Assume each NADH yields ${p} ATP and each FADH₂ ${r} ATP. How many ATP come from ${a} NADH, ${b} FADH₂ and ${s} ATP made by substrate-level phosphorylation?`,a:{n:t,tol:.01},ex:`${a} × ${p} + ${b} × ${r} + ${s} = ${t}.`}}],
['chemiosmosis','A pH difference as a proton ratio',()=>{const d=R(5,20)/10,r=10**d;
  return{q:`The pH of the intermembrane space is ${d.toFixed(1)} units lower than that of the matrix. How many times higher is the H⁺ concentration there? Give 3 significant figures.`,a:{n:r,tol:r*.006},ex:`pH is −log[H⁺], so a difference of ${d.toFixed(1)} is a factor of 10<sup>${d.toFixed(1)}</sup> = ${+r.toPrecision(3)}.`}}]]},

{id:'7.5',t:'Metabolism without oxygen',
q:[
['fermentation,electron carriers','Fermentation regenerates which electron carrier so that glycolysis can continue? Type its name.',{w:['nad+','nad','nad plus']},'Pyruvate (or a product of it) takes the electrons back from NADH.'],
['fermentation','How many ATP does fermentation make per glucose?',{n:2},'Only the net 2 from glycolysis.'],
['fermentation','Alcohol fermentation in yeast produces ethanol and which gas? Type its name.',{w:['carbon dioxide','co2']},'Pyruvate loses CO₂ to give acetaldehyde, which NADH reduces to ethanol.'],
['fermentation','What do muscle cells make from pyruvate when oxygen runs short? Type its name.',{w:['lactate','lactic acid']},'Lactic acid fermentation.'],
['fermentation','Organisms that can switch between aerobic respiration and fermentation are called what? Type it.',{w:['facultative anaerobes','facultative anaerobe','facultative']},'Yeast and E. coli are examples.']],
g:[
['fermentation','Products of alcohol fermentation',()=>{const n=R(2,40),c=pk(['ethanol','CO₂']);return{q:`Yeast ferments ${n} glucose molecules to alcohol. How many ${c} molecules are produced?`,a:2*n,ex:`C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂: 2 × ${n} = ${2*n}.`}}]]},

{id:'7.6',t:'Connections of carbohydrate, protein and lipid metabolic pathways',
q:[
['beta-oxidation','What is the breakdown of fatty acids into two-carbon acetyl units called? Type it.',{w:['beta-oxidation','beta oxidation','b-oxidation','b oxidation']},'It happens in the mitochondrial matrix; each acetyl unit enters the cycle as acetyl CoA.'],
['metabolic connections','Glycerol from a fat is phosphorylated and enters glycolysis as what? Type its name.',{w:['glycerol-3-phosphate','glycerol 3-phosphate','glycerol 3 phosphate','glycerol phosphate']},'As OpenStax puts it, glycerol-3-phosphate continues through glycolysis.'],
['metabolic connections','Removing the amino group from an amino acid before its carbon skeleton is used for energy is called what? Type one word.',{w:['deamination']},'The carbon skeleton enters respiration at pyruvate, acetyl CoA or the cycle.'],
['metabolic connections','In mammals, excess nitrogen from amino acids is excreted mainly as which compound? Type its name.',{w:['urea']},'Ammonia is toxic, so the liver converts it to urea.']],
g:[
['beta-oxidation','Acetyl CoA from a fatty acid',()=>{const n=2*R(6,12),c=pk(['acetyl CoA molecules','rounds of β-oxidation']);return{q:`A saturated fatty acid with ${n} carbons is fully broken down by β-oxidation. How many ${c} are there?`,a:c[0]==='a'?n/2:n/2-1,ex:`${n} carbons make ${n/2} two-carbon acetyl units; the last round splits the last four carbons into two, so ${n/2-1} rounds.`}}]]},

{id:'7.7',t:'Regulation of cellular respiration',
q:[
['regulation of respiration','Which enzyme is the main control point of glycolysis? Type its name.',{w:['phosphofructokinase','pfk','phosphofructokinase-1','pfk-1','pfk1']},'It catalyses the committed step, making fructose-1,6-bisphosphate.'],
['regulation of respiration','Does a high level of ATP activate or inhibit phosphofructokinase? Type one.',{w:['inhibit','inhibits']},'Plenty of ATP means less need for glycolysis.'],
['regulation of respiration','Does a high level of ADP or AMP activate or inhibit phosphofructokinase? Type one.',{w:['activate','activates']},'They signal that energy is running low.'],
['regulation of respiration,citric acid cycle','Which citric acid cycle intermediate also inhibits phosphofructokinase? Type its name.',{w:['citrate','citric acid']},'Citrate building up signals that the cycle is backed up.'],
['regulation of respiration','Does NADH building up speed or slow the citric acid cycle? Type speed or slow.',{w:['slow','slows','slow it']},'Its enzymes, such as isocitrate dehydrogenase, are inhibited by high NADH and ATP.']],
g:[]});

// ---- Chapter 8: Photosynthesis ----
const PH=6.626e-34,CL=2.998e8,NA=6.022e23;
SECS.push(
{id:'8.1',t:'Overview of photosynthesis',
q:[
['photosynthesis overview','Which gas does photosynthesis release? Type its name.',{w:['oxygen','o2']},'6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.'],
['photosynthesis overview','What is the fluid around the thylakoids inside a chloroplast called? Type it.',{w:['stroma','the stroma']},'The Calvin cycle runs in the stroma.'],
['photosynthesis overview','What is a stack of thylakoids called? Type it.',{w:['granum','grana']},'Grana are joined by stroma lamellae.'],
['photosynthesis overview','Through what pores in leaves do CO₂ and O₂ pass? Type their name.',{w:['stomata','stoma','stomates']},'They also lose water, so plants open and close them.'],
['photosynthesis overview','What is the main pigment of photosynthesis? Type its name.',{w:['chlorophyll','chlorophyll a']},'Chlorophyll a, helped by chlorophyll b and carotenoids.']],
g:[
['photosynthesis overview','Amounts in the overall equation',()=>{const n=R(2,30),c=pk([['CO₂ molecules does it use',6],['water molecules does it use',6],['O₂ molecules does it release',6]]);return{q:`By the overall equation, a plant makes ${n} glucose molecules by photosynthesis. How many ${c[0]}?`,a:6*n,ex:`6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂: 6 per glucose, ${6*n} for ${n}.`}}],
['photosynthesis overview,molecular mass','Mass of glucose from CO₂',()=>{const m=R(10,200)*2,g=m/(6*44.01)*180.16;return{q:`Using C₆H₁₂O₆ = 180.16 g/mol and CO₂ = 44.01 g/mol, how many grams of glucose can be made from ${m} g of CO₂? Give 1 decimal place.`,a:{n:g,tol:.06},ex:`${m}/44.01 = ${(m/44.01).toFixed(3)} mol CO₂, which makes one sixth as much glucose: ${(m/44.01/6).toFixed(4)} mol × 180.16 = ${g.toFixed(1)} g.`}}]]},

{id:'8.2',t:'The light-dependent reactions of photosynthesis',
q:[
['light reactions','Which photosystem do electrons pass through first in the light-dependent reactions? Type I or II.',{w:['ii','2','photosystem ii','psii','photosystem 2','ps ii']},'Photosystem II (P680) comes first and is named second because it was discovered later.'],
['light reactions','At what wavelength, in nanometres, does the reaction centre of photosystem I absorb best?',{n:700},'P700. Photosystem II is P680.'],
['light reactions','What molecule is split to replace the electrons lost from photosystem II? Type its name.',{w:['water','h2o']},'Its oxygen is released as O₂.'],
['light reactions,calvin cycle','The light reactions make ATP and which other energy carrier used by the Calvin cycle? Type its formula.',{w:['nadph']},'NADP⁺ is reduced at the end of the chain after photosystem I.'],
['light reactions','What colour of light does chlorophyll reflect? Type it.',{w:['green']},'It absorbs blue and red light best.']],
g:[
['photon energy','Energy of a photon',()=>{const l=R(40,70)*10,E=PH*CL/(l*1e-9);return{q:`Using h = 6.626 × 10<sup>−34</sup> J·s and c = 2.998 × 10<sup>8</sup> m/s, what is the energy of one ${l} nm photon? Give it in units of 10<sup>−19</sup> J, to 3 significant figures.`,a:{n:E*1e19,tol:E*1e19*.003},ex:`E = hc/λ = (6.626 × 10<sup>−34</sup>)(2.998 × 10<sup>8</sup>)/(${l} × 10<sup>−9</sup>) = ${(E*1e19).toFixed(3)} × 10<sup>−19</sup> J. Shorter wavelengths carry more energy.`}}],
['light reactions','Water split for oxygen released',()=>{const n=R(2,60),c=pk([['water molecules must be split',2],['electrons does that give to photosystem II',4]]);return{q:`The light reactions release ${n} O₂ molecules. How many ${c[0]}?`,a:c[1]*n,ex:`2H₂O → O₂ + 4H⁺ + 4e⁻: per O₂, 2 water and 4 electrons. ${c[1]} × ${n} = ${c[1]*n}.`}}]]},

{id:'8.3',t:'Using light energy to make organic molecules',
q:[
['calvin cycle','Which enzyme fixes CO₂ in the Calvin cycle? Type its name.',{w:['rubisco','ribulose bisphosphate carboxylase','rubp carboxylase']},'RuBisCO, perhaps the most abundant protein on Earth.'],
['calvin cycle','What five-carbon molecule accepts CO₂ in the Calvin cycle? Type its name or abbreviation.',{w:['rubp','ribulose bisphosphate','ribulose-1,5-bisphosphate','ribulose 1,5-bisphosphate','ribulose 1 5 bisphosphate']},'RuBP + CO₂ gives an unstable six-carbon molecule that splits into two 3-PGA.'],
['calvin cycle','What three-carbon molecule is the first stable product of carbon fixation? Type its name or abbreviation.',{w:['3-pga','pga','3-phosphoglycerate','3-phosphoglyceric acid','phosphoglycerate','3pga','3 pga']},'Two 3-PGA per CO₂ fixed; ATP and NADPH then reduce it to G3P.'],
['calvin cycle','Where in the chloroplast does the Calvin cycle run? Type it.',{w:['stroma','the stroma']},'The light reactions are in the thylakoid membranes.'],
['calvin cycle','How many turns of the Calvin cycle (each fixing one CO₂) make one exported G3P?',{n:3},'G3P has three carbons, so three CO₂ must be fixed.']],
g:[
['calvin cycle','Calvin cycle bookkeeping',()=>{const n=R(1,12),c=pk([['CO₂ molecules must be fixed',3],['ATP does it use',9],['NADPH does it use',6]]);return{q:`The Calvin cycle exports ${n} molecules of G3P. How many ${c[0]}?`,a:c[1]*n,ex:`Per exported G3P: 3 CO₂, 9 ATP and 6 NADPH. ${c[1]} × ${n} = ${c[1]*n}.`}}]]});

// ---- Final exam: new problems on every chapter, none of them in a quiz ----
const FIN={q:[
['triglycerides,dehydration synthesis','A triglyceride is made from glycerol (C₃H₈O₃) and three palmitic acids (C₁₆H₃₂O₂). What is its molecular formula? Give the numbers of C, H and O, as C, H, O.',{l:[51,98,6]},'Add the parts, C₅₁H₁₀₄O₉, and take away three waters (H₆O₃) for the three ester bonds: C₅₁H₉₈O₆.'],
['protein structure','Heat denatures an enzyme. Which level of its structure is left intact? Type primary, secondary, tertiary or quaternary.',{w:['primary','primary structure']},'Denaturing breaks the hydrogen bonds and other weak interactions; the peptide bonds of the sequence survive.'],
['polysaccharides,glycosidic bonds','What is the bond between two glucose units in starch called? Type its name.',{w:['glycosidic','glycosidic bond','glycosidic linkage','alpha 1-4 glycosidic bond','alpha glycosidic bond']},'A glycosidic bond, α 1-4 in amylose, with α 1-6 branches in amylopectin.'],
['base pairing,nucleotides','In RNA, which base pairs with adenine? Type its name.',{w:['uracil','u']},'RNA has no thymine; uracil takes its place.'],
['endomembrane system,organelles','A pancreatic cell secretes large amounts of digestive enzymes. Would you expect it to have a lot of rough ER or of smooth ER? Type rough or smooth.',{w:['rough','rough er']},'Secreted proteins are made on ribosomes bound to the rough ER.'],
['organelles,endosymbiosis','Besides the nucleus, which organelle of an animal cell has its own DNA? Type its name.',{w:['mitochondrion','mitochondria','the mitochondrion']},'A trace of its bacterial ancestry.'],
['cytoskeleton','Which cytoskeleton fibres make the spindle that pulls chromosomes apart in cell division? Type microfilaments, intermediate filaments or microtubules.',{w:['microtubules','microtubule']},'The spindle grows from the centrosome.'],
['tonicity,osmosis','A red blood cell (about 300 mOsm/L inside) is put into seawater (about 1000 mOsm/L). Does it swell or shrink? Type one.',{w:['shrink','shrinks','shrivel','crenate']},'Seawater is hypertonic to the cell, so water leaves it.'],
['passive transport','Oxygen crosses the plasma membrane by what kind of transport? Type it.',{w:['simple diffusion','diffusion','passive diffusion']},'O₂ is small and nonpolar, so it slips through the bilayer down its gradient with no protein.'],
['bulk transport','A neuron releases neurotransmitter from vesicles at a synapse. What kind of bulk transport is that? Type one word.',{w:['exocytosis']},'The vesicles fuse with the plasma membrane and empty outside.'],
['atp,gibbs energy','Is making ATP from ADP and Pᵢ exergonic or endergonic? Type one.',{w:['endergonic']},'It is the reverse of ATP hydrolysis, so ΔG ≈ +7.3 kcal/mol; it must be driven by respiration or light.'],
['enzyme inhibition','Does a competitive inhibitor change the V<sub>max</sub> of an enzyme? Type yes or no.',{w:['no']},'Enough substrate can still outcompete it and reach V<sub>max</sub>; it raises the apparent K<sub>M</sub> instead.'],
['citric acid cycle','Per glucose, how many CO₂ come from the citric acid cycle itself (not counting pyruvate oxidation)?',{n:4},'Two per turn, two turns per glucose.'],
['atp yield,oxidative phosphorylation','A cell yields 2.5 ATP per mitochondrial NADH and 1.5 per FADH₂, but the two NADH from glycolysis enter by a shuttle that yields only 1.5 ATP each. Counting the 4 ATP made by substrate-level phosphorylation, how many ATP does one glucose give?',{n:30},'Glycolysis NADH 2 × 1.5 = 3; the other 8 NADH × 2.5 = 20; 2 FADH₂ × 1.5 = 3; plus 4: 30.'],
['regulation of respiration','After a large meal, ATP is plentiful. Does its effect on phosphofructokinase speed glycolysis up or slow it down? Type speed or slow.',{w:['slow','slows','slow it down','slows it down']},'ATP is an allosteric inhibitor of PFK.'],
['light reactions,photosynthesis overview','Does the O₂ released by photosynthesis come from CO₂ or from water? Type its formula.',{w:['h2o','water']},'It comes from splitting water at photosystem II, as experiments with heavy oxygen (¹⁸O) showed.']],
g:[
['hydrolysis,dehydration synthesis','Water used to hydrolyse a chain',()=>{const n=R(10,500);return{q:`An unbranched chain of ${n} glucose units is completely hydrolysed to free glucose. How many water molecules are used up?`,a:n-1,ex:`Each of the ${n-1} glycosidic bonds takes one water to break.`}}],
['dna,hydrogen bonding','Hydrogen bonds from length and GC content',()=>{const L=R(5,40)*10,g=R(3,7)*10,gc=L*g/100,h=3*gc+2*(L-gc);return{q:`A double-stranded DNA of ${L} base pairs is ${g}% G + C. How many hydrogen bonds hold its strands together?`,a:h,ex:`${gc} G–C pairs × 3 + ${L-gc} A–T pairs × 2 = ${h}.`}}],
['surface area to volume,cell size','Comparing two cells',()=>{const r1=pk([0.5,1,2]),k=R(5,20),r2=r1*k;return{q:`A spherical bacterium has radius ${r1} µm and a spherical animal cell radius ${r2} µm. How many times larger is the bacterium's surface area to volume ratio?`,a:k,ex:`The ratio is 3/r, so it is r₂/r₁ = ${r2}/${r1} = ${k} times larger for the small cell.`}}],
['magnification,microscopy','Image size from real size',()=>{const o=pk([10,40,100]),e=10,real=R(2,30);return{q:`A cell ${real} µm across is viewed with a ${o}× objective and a ${e}× eyepiece. How large is its image, in millimetres?`,a:{n:real*o*e/1000,tol:.0005},ex:`Total magnification ${o*e}×, so the image is ${real} × ${o*e} = ${real*o*e} µm = ${real*o*e/1000} mm.`}}],
['sodium-potassium pump,active transport','K⁺ moved for a given Na⁺',()=>{const n=3*R(10,300);return{q:`The sodium-potassium pump has moved ${n} Na⁺ ions out of a cell. How many K⁺ ions has it moved in, and how many ATP has it used? Give K⁺, ATP.`,a:{l:[2*n/3,n/3]},ex:`${n} Na⁺ is ${n/3} pump cycles, each using one ATP and bringing in 2 K⁺: ${2*n/3} K⁺ and ${n/3} ATP.`}}],
['gibbs energy','Temperature where ΔG is zero',()=>{const H=R(10,90)*pk([1,-1]),S=R(50,300)*Math.sign(H),T=1000*H/S;return{q:`A reaction has ΔH = ${M(H)} kJ/mol and ΔS = ${M(S)} J/(mol·K). At what temperature is ΔG = 0, in kelvin? Give 1 decimal place.`,a:{n:T,tol:.06},ex:`ΔG = ΔH − TΔS = 0 gives T = ΔH/ΔS = ${M(H*1000)}/${M(S)} = ${T.toFixed(1)} K.`}}],
['gibbs energy,equilibrium constant','Equilibrium constant from ΔG°′',()=>{const G=R(-40,40)/2,L=-G/(RT*Math.LN10);return{q:`A reaction has ΔG°′ = ${M(G)} kJ/mol at 298 K. What is log<sub>10</sub> of its equilibrium constant? Use ΔG°′ = −RT ln K with R = 8.314 J/(mol·K), and give 2 decimal places.`,a:{n:L,tol:.006},ex:`ln K = −ΔG°′/RT = ${M((-G/RT).toFixed(3))}, so log K = ln K/2.303 = ${M(L.toFixed(2))}.`}}],
['michaelis-menten','Substrate for a chosen rate',()=>{const K=R(1,20)/2,f=pk([0.2,0.25,0.5,0.75,0.8,0.9]),S=f*K/(1-f);return{q:`An enzyme has K<sub>M</sub> = ${K} mM. At what substrate concentration does it run at ${f*100}% of V<sub>max</sub>, in mM? Give 2 decimal places.`,a:{n:S,tol:.006},ex:`v/V<sub>max</sub> = [S]/(K<sub>M</sub> + [S]) = ${f} gives [S] = ${f}K<sub>M</sub>/(1 − ${f}) = ${S.toFixed(2)} mM.`}}],
['beta-oxidation,atp yield','ATP from a fatty acid',()=>{const n=2*R(6,10),a=n/2,r=n/2-1,t=a*10+r*4-2;return{q:`Count 10 ATP per acetyl CoA oxidised in the citric acid cycle and oxidative phosphorylation, 4 ATP per round of β-oxidation (its NADH and FADH₂), and 2 ATP spent to activate the fatty acid. How many ATP does one saturated fatty acid of ${n} carbons yield?`,a:t,ex:`${a} acetyl CoA × 10 = ${a*10}; ${r} rounds × 4 = ${r*4}; minus 2: ${t}.`}}],
['fermentation,molecular mass','Glucose needed for a mass of ethanol',()=>{const m=R(5,100)*2,g=m/46.07/2*180.16;return{q:`Yeast makes ${m} g of ethanol (46.07 g/mol) by alcohol fermentation. How many grams of glucose (180.16 g/mol) did it ferment? Give 1 decimal place.`,a:{n:g,tol:.06},ex:`${m}/46.07 = ${(m/46.07).toFixed(4)} mol ethanol; each glucose gives two, so ${(m/46.07/2).toFixed(4)} mol glucose × 180.16 = ${g.toFixed(1)} g.`}}],
['calvin cycle','Turns of the cycle for glucose',()=>{const n=R(1,20);return{q:`How many turns of the Calvin cycle (one CO₂ fixed per turn) are needed to make the carbon for ${n} glucose molecule${n>1?'s':''}?`,a:6*n,ex:`Each glucose has 6 carbons, so 6 turns per glucose: ${6*n}.`}}],
['photon energy,light reactions','Energy of a mole of photons',()=>{const l=pk([430,450,480,550,600,650,680,700]),E=PH*CL/(l*1e-9)*NA/1000;return{q:`Using h = 6.626 × 10<sup>−34</sup> J·s, c = 2.998 × 10<sup>8</sup> m/s and N<sub>A</sub> = 6.022 × 10<sup>23</sup>/mol, what is the energy of one mole of ${l} nm photons, in kJ? Give 1 decimal place.`,a:{n:E,tol:.06},ex:`E = N<sub>A</sub>hc/λ = ${E.toFixed(1)} kJ/mol. Red light at 680 to 700 nm carries about 171 to 176 kJ/mol.`}}]]};

course('bio',{fresh:1,chs:{3:'Biological macromolecules',4:'Cell structure',5:'Plasma membranes',6:'Metabolism',7:'Cellular respiration',8:'Photosynthesis'},secs:SECS,fin:FIN});}
