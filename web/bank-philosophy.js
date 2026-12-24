// Question format: [tags, question, correct, wrong, wrong, wrong, why]. Ids are module id + position: only append, never reorder.
mod({id:'easy',sub:'phil',sym:'Eo',st:1,h:16,t:'Easy ontology',pre:[],
sum:'Your current book. Thomasson argues that many existence questions are answered by trivial inferences from truths nobody disputes, so the heavyweight debate was never needed.',
ideas:['An easy argument moves from an undisputed truth ("there are five books on the table") by a conceptual truth to an ontological claim ("the number of books is five, so there are numbers").','The target is the neo-Quinean method: regiment your best theory, see what its quantifiers range over, and accept that as your ontology.','The view yields two results at once: simple realism about most disputed entities, and deflationism about the disputes themselves.','Watch for the pressure points: the bad company problem, whether the linking conditionals really are analytic, and fictionalism, which accepts the talk but not the entities.'],
read:[['Thomasson, Ontology Made Easy','','Finish it. After each chapter, write the strongest objection in three sentences.'],['Quine, "On What There Is"','','The 1948 essay the whole book is answering.'],['Carnap, "Empiricism, Semantics, and Ontology"','','The ancestor of the easy approach.'],['SEP: Ontological commitment','https://plato.stanford.edu/entries/ontological-commitment/','Background on the Quinean criterion.']],
task:'Build an easy argument for the existence of shadows. Then say exactly which premise a fictionalist would reject.',
q:[]}); // Sections, quizzes and the final exam are in course-easy.js.

mod({id:'logic',sub:'phil',sym:'Lo',st:1,h:24,t:'Logic and argument',pre:[],
sum:'The common tool of this whole curriculum: validity, quantifiers and modal operators, used in philosophy and in mathematical proof.',
ideas:['Validity concerns form: an argument is valid when no possible situation makes the premises true and the conclusion false. Soundness adds true premises.','"Every" and "some" change meaning with order: everyone loves someone (∀x∃y) is weaker than someone is loved by everyone (∃y∀x).','Modal logic adds □ (necessarily) and ◇ (possibly), read as truth at all or some accessible possible worlds.'],
read:[['forall x: Calgary','https://forallx.openlogicproject.org/','Free textbook with exercises. Do the truth-functional and first-order parts.'],['SEP: Modal logic','https://plato.stanford.edu/entries/logic-modal/','First three sections, before Naming and Necessity.']],
task:'Symbolise ten sentences from a newspaper editorial, then test one of its arguments for validity.',
q:[]}); // Sections, quizzes and the final exam are in course-logic.js.

mod({id:'greek',sub:'phil',sym:'Gr',st:1,h:30,t:'Presocratics, Plato, Aristotle',pre:[],
sum:'The opening questions: what persists through change, what makes many things one kind, and how a person should live.',
ideas:['Parmenides argued that change is impossible and Heraclitus put flux at the centre. Much of Plato and Aristotle responds to that clash.','Plato explains shared features by Forms: eternal, non-sensible and known by reason. He also raises the best early objection, the Third Man, in the Parmenides.','Aristotle brings form down into things: a substance is matter organised by form, explained through four causes.','For Aristotle the good life is activity in accordance with virtue, and virtue is a mean found by practical wisdom.'],
read:[['Plato, Euthyphro, Meno, Republic V–VII','','Short dialogues first, then the Republic\'s metaphysical core.'],['Aristotle, Categories 1–5, Physics II, Nicomachean Ethics I–II','','Substance, causes, virtue.'],['Anthony Kenny, A New History of Western Philosophy, Part 1','','The narrative spine for every history module here.']],
task:'State the Third Man argument in numbered premises. Choose which one Plato should drop.',
q:[]}); // Sections, quizzes and the final exam are in course-greek.js.

mod({id:'hell',sub:'phil',sym:'Hm',st:2,h:22,t:'Hellenistic to medieval',pre:['greek'],
sum:'Philosophy as a way of living, then as the partner of theology in Latin, Arabic and Hebrew.',
ideas:['Stoics, Epicureans and Sceptics each offer a route to tranquillity: living by reason, by measured pleasure, or by suspending judgment.','Ibn Sina separates what a thing is (essence) from that it is (existence), a distinction Aquinas inherits.','The medieval problem of universals asks whether kinds exist in reality, in minds or only in words. Ockham defends the leanest option.'],
read:[['Epictetus, Enchiridion; Epicurus, Letter to Menoeceus','','Both are short and free online.'],['Anselm, Proslogion 2–4; Aquinas, Summa I q.2','','The classic arguments for God.'],['Peter Adamson, History of Philosophy Without Any Gaps','https://historyofphilosophy.net/','Podcast, with excellent coverage of the Islamic world.']],
task:'Reconstruct Anselm\'s argument. Find where Gaunilo\'s "perfect island" puts pressure on it.',
q:[]}); // Sections, quizzes and the final exam are in course-hell.js.

mod({id:'rat',sub:'phil',sym:'Ra',st:2,h:32,t:'Rationalists and empiricists',pre:['greek'],
sum:'Descartes to Hume: what reason can know on its own, and what experience can justify.',
ideas:['Descartes doubts until he finds the cogito, then rebuilds. His real distinction between mind and body leaves the problem of how they interact.','Spinoza allows one substance, and Leibniz infinitely many monads. Both rely on the principle of sufficient reason.','Hume finds no necessary connection in experience, only constant conjunction and habit, and shows that induction cannot be justified without circularity.'],
read:[['Descartes, Meditations','','Read whole, one meditation a sitting.'],['Hume, An Enquiry Concerning Human Understanding, §§2–7','','Impressions, induction, causation.'],['Leibniz, Monadology; Berkeley, Three Dialogues','','Two surprising systems, both short.'],['Early Modern Texts','https://www.earlymoderntexts.com/','Free versions in modernised English.']],
task:'Write the problem of induction as a dilemma, then give your best reply.',
q:[]}); // Sections, quizzes and the final exam are in course-rat.js.

mod({id:'kant',sub:'phil',sym:'Ka',st:2,h:34,t:'Kant',pre:['rat'],
sum:'The hinge of modern philosophy: the mind contributes structure to the world we experience.',
ideas:['Kant crosses two distinctions: analytic/synthetic (does the predicate add to the concept?) and a priori/a posteriori (is it known independently of experience?).','Synthetic a priori knowledge is possible because space, time and the categories are conditions of any experience of ours. The price is that we know appearances, not things in themselves.','In ethics, the categorical imperative asks whether your maxim could be a universal law, and forbids using persons merely as means.'],
read:[['Kant, Prolegomena','','His own short guide to the first Critique. Read it first.'],['Critique of Pure Reason: Introduction, Aesthetic, Second Analogy','','Selections are enough at this level.'],['Groundwork of the Metaphysics of Morals, I–II','','The moral theory.'],['SEP: Immanuel Kant','https://plato.stanford.edu/entries/kant/','Overview.']],
task:'Classify 7+5=12, "all bachelors are unmarried" and "every event has a cause" on both distinctions. Return to your answers after Kripke.',
q:[]}); // Sections, quizzes and the final exam are in course-kant.js.

mod({id:'ana',sub:'phil',sym:'An',st:3,h:28,t:'Frege to Quine',pre:['logic','kant'],
sum:'The analytic tradition: logic and language become the route to old problems. This sets up both Kripke and Thomasson.',
ideas:['Frege separates sense from reference to explain how "Hesperus is Phosphorus" can be informative while "Hesperus is Hesperus" is not.','Russell analyses "The present king of France is bald" as a quantified claim, so it is meaningful and false with no strange referent.','The early Wittgenstein pictures language as mirroring facts. The later Wittgenstein looks to use, games and rule-following.','Quine attacks the analytic/synthetic distinction and pictures knowledge as a web revised as a whole.'],
read:[['Frege, "On Sense and Reference"; Russell, "On Denoting"','','Essential before Naming and Necessity.'],['Quine, "Two Dogmas of Empiricism"','','Thomasson needs analyticity, so ask how she can answer this.'],['Wittgenstein, Philosophical Investigations §§1–133','','Read slowly, a few sections at a time.']],
task:'Give Russell\'s analysis of "The author of Waverley was Scottish" in symbols.',
q:[]}); // Sections, quizzes and the final exam are in course-ana.js.

mod({id:'nn',sub:'phil',sym:'Nn',st:3,h:22,t:'Naming and Necessity',pre:['ana','logic'],
sum:'Three lectures by Kripke from 1970 that split necessity from the a priori and brought essence back into respectable philosophy.',
ideas:['A rigid designator picks out the same thing in every possible world where that thing exists. Names are rigid, and most descriptions are not.','Kripke has three arguments against descriptivism: modal (Aristotle might not have taught Alexander), epistemic (it is not a priori that he did) and semantic (the Gödel/Schmidt case).','If names are rigid, true identities between names are necessary, even when discovered empirically.','Reference is passed along a causal chain from an initial baptism. Natural kind terms such as "water" work similarly.'],
read:[['Kripke, Naming and Necessity','','One lecture a week. Summarise each before starting the next.'],['Putnam, "The Meaning of \'Meaning\'"','','Twin Earth and natural kinds.'],['SEP: Rigid designators','https://plato.stanford.edu/entries/rigid-designators/',''],['SEP: Names','https://plato.stanford.edu/entries/names/','Includes the descriptivist replies.']],
task:'Fill a two-by-two grid of necessary/contingent and a priori/a posteriori with one example each, and defend the two odd cells.',
q:[]}); // Sections, quizzes and the final exam are in course-nn.js.

mod({id:'cont',sub:'phil',sym:'Nc',st:3,h:28,t:'Hegel to existentialism',pre:['kant'],
sum:'History, suspicion and existence: the line from Hegel through Marx and Nietzsche to Heidegger, Sartre and Beauvoir.',
ideas:['Hegel sees reason unfolding historically, with each stage undone by its own tensions and preserved in a richer one.','Marx turns this towards material conditions. Nietzsche turns suspicion on morality, asking what its values are for.','Phenomenology describes experience from within. Heidegger starts from everyday involvement, and Sartre from radical freedom.'],
read:[['Nietzsche, On the Genealogy of Morality','','Three essays, very readable.'],['Sartre, "Existentialism Is a Humanism"; Beauvoir, The Second Sex, Introduction','','Accessible starting points.'],['Hegel, Phenomenology: "Lordship and Bondage"','','Read it with a commentary.'],['SEP: Hegel','https://plato.stanford.edu/entries/hegel/','']],
task:'Compare a Marxist and a Nietzschean explanation of why humility is praised.',
q:[]}); // Sections, quizzes and the final exam are in course-cont.js.

mod({id:'eth',sub:'phil',sym:'Et',st:3,h:26,t:'Ethics',pre:['kant'],
sum:'What to do, and what moral claims are: the three main normative theories and the basics of metaethics.',
ideas:['Consequentialism judges by outcomes, deontology by duties and rights, and virtue ethics by character. Each is strongest where another is weak.','Moore\'s open question argument says any natural definition of "good" leaves it sensible to ask whether that thing is good.','Metaethics divides over whether moral claims are truth-apt, and if so whether any are true.'],
read:[['Mill, Utilitarianism','',''],['Foot, "The Problem of Abortion and the Doctrine of the Double Effect"; Thomson on trolleys','','The source of the trolley literature.'],['Parfit, Reasons and Persons, Part 4','','Population ethics at its hardest.'],['SEP: Moral realism','https://plato.stanford.edu/entries/moral-realism/','Compare with ontological realism.']],
task:'Find a case where your judgment conflicts with the theory you like best, and decide which should give way.',
q:[]}); // Sections, quizzes and the final exam are in course-eth.js.

mod({id:'mind',sub:'phil',sym:'Mi',st:4,h:24,t:'Philosophy of mind',pre:['nn','rat'],
sum:'How thought and experience fit into a physical world, with Kripke\'s modal tools in heavy use.',
ideas:['Functionalism identifies mental states by their causal role, so the same state can be realised in different materials.','The knowledge argument and zombies press that physical facts may leave out what experience is like.','Kripke argues that if pain is C-fibre firing, the identity must be necessary, and its apparent contingency cannot be explained away as it can for heat.'],
read:[['Nagel, "What Is It Like to Be a Bat?"; Jackson, "Epiphenomenal Qualia"','',''],['Chalmers, "Facing Up to the Problem of Consciousness"','',''],['Dennett, "Quining Qualia"','','The leading deflationary reply.'],['SEP: Consciousness','https://plato.stanford.edu/entries/consciousness/','']],
task:'Reply to the zombie argument twice: once denying conceivability, once denying that conceivability implies possibility.',
q:[]}); // Sections, quizzes and the final exam are in course-mind.js.

mod({id:'epi',sub:'phil',sym:'Ep',st:4,h:24,t:'Knowledge and science',pre:['rat','logic'],
sum:'What knowledge is, what justifies it, and what makes science a good way to get it.',
ideas:['Gettier cases show that justified true belief can be true by luck, so it falls short of knowledge.','Popper replaces confirmation with severe attempts at refutation. Kuhn argues that normal science works within paradigms that shift in revolutions.','Bayesians model rational belief as probability revised by evidence, which connects to the probability module.'],
read:[['Gettier, "Is Justified True Belief Knowledge?"','','Three pages.'],['Kuhn, The Structure of Scientific Revolutions','',''],['Godfrey-Smith, Theory and Reality','','The best single introduction to philosophy of science.'],['SEP: Epistemology','https://plato.stanford.edu/entries/epistemology/','']],
task:'Pick one episode from the physics modules and narrate it once as Popper would and once as Kuhn would.',
q:[]}); // Sections, quizzes and the final exam are in course-epi.js.

mod({id:'met',sub:'phil',sym:'Mt',st:4,h:24,t:'Metaphysics after Kripke',pre:['nn','easy'],
sum:'Composition, modality, time and persistence. Then ask which of these debates Thomasson would call easy.',
ideas:['Lewis takes possible worlds to be as concrete as ours. "Actual" just means "here", as "I" picks out the speaker.','The special composition question asks when some things make up a further thing: always, never, or sometimes.','Grounding and fundamentality offer a rival to both Quine and easy ontology: ask what depends on what, not only what exists.'],
read:[['Lewis, On the Plurality of Worlds, chs 1–2','',''],['van Inwagen, Material Beings, opening chapters','','The special composition question.'],['Schaffer, "On What Grounds What"','','The neo-Aristotelian alternative.'],['Sider, Writing the Book of the World, selections','','The strongest opposition to easy ontology.']],
task:'Take the composition debate and write the paragraph Thomasson would write, then Sider\'s reply.',
q:[]}); // Sections, quizzes and the final exam are in course-met.js.

mod({id:'pol',sub:'phil',sym:'Po',st:4,h:20,t:'Political philosophy',pre:['eth'],
sum:'Authority, justice, liberty and equality, from Hobbes to Rawls and his critics.',
ideas:['Social contract theories justify authority by what people would agree to, with very different starting points in Hobbes, Locke and Rousseau.','Rawls picks principles from behind a veil of ignorance: equal liberties first, then inequalities only if they benefit the worst off.','Nozick replies that justice depends on how holdings came about, not on their pattern.'],
read:[['Hobbes, Leviathan, chs 13–18','',''],['Rawls, A Theory of Justice, §§1–4, 11–17, 24','',''],['Nozick, Anarchy, State, and Utopia, ch. 7','',''],['Berlin, "Two Concepts of Liberty"','','']],
task:'Use the economics module on welfare to state precisely what Rawls and a utilitarian disagree about.',
q:[]}); // Sections, quizzes and the final exam are in course-pol.js.

