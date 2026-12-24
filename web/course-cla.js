// The classical world, by the sections of OpenStax, World History Volume 1, that cover it (4.3 Persia, 5.1 China,
// 5.4 India, 6.2 to 6.5 Greece and Rome, 7.1 to 7.5 the Roman Empire, 10.1 the eastward shift and the fall of the West),
// then Thucydides' Funeral Oration (2.35–46) and Melian Dialogue (5.84–116), ids T1 and T2, and Mary Beard, SPQR
// (2015), by chapter groups, ids B1 ... B5.
// A history course: multiple choice with some typed names and dates, and a final that draws 20 quiz questions
// across the sections plus its own synthesis questions.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const BC=y=>({w:[`${y}`,`${y} bce`,`${y} bc`,`${y}bce`,`${y}bc`,`${y} b c e`,`${y} b c`,`-${y}`],show:y+' BCE'});
const AD=y=>({w:[`${y}`,`${y} ce`,`${y} ad`,`ad ${y}`,`${y}ce`,`${y}ad`,`${y} c e`,`${y} a d`,`a d ${y}`],show:y+' CE'});
SECS.push(
{id:'4.3',t:'The Persian Empire',
q:[
['Persia,empires','Who founded the Achaemenid Persian empire, conquering the Medes, Lydia and Babylon?',{w:['cyrus','cyrus ii','cyrus the great','cyrus 2'],show:'Cyrus II (the Great)'},'He died in battle in 530 BCE; his son Cambyses added Egypt.'],
['Persia,dates','In what year BCE did Cyrus take Babylon? Type the number.',BC(539),'The Neo-Babylonian empire fell almost without a fight.'],
['Persia,primary sources','The Cyrus Cylinder presents Cyrus as...','a king chosen by Babylon\'s god Marduk, who restored temples and let deported peoples go home','a conqueror who destroyed Babylon\'s temples','the servant of the Babylonian king','a Greek hero','It is royal propaganda in the Mesopotamian tradition, and also evidence of policy.'],
['Persia,administration','How did Darius I organise the empire?','into provinces called satrapies under royal governors (satraps), linked by roads such as the Royal Road','as a league of free cities','as a single province ruled from Athens','through elected assemblies','Royal messengers with relay stations carried orders across it fast; Herodotus admired them.'],
['Persia,primary sources','Why is Darius\'s Behistun inscription important?','it gives his account in three languages (Old Persian, Elamite and Babylonian) and helped scholars decipher cuneiform','it is the oldest Greek text','it lists every Persian king to Alexander','it is a law code','Like the Rosetta Stone for hieroglyphs.'],
['Persia,religion and empire','Compared with the Assyrians, the Persians generally...','ruled through local elites and tolerated local religions and customs','deported every conquered people','forced all subjects to worship Ahura Mazda','had no army','Tolerance was policy: it kept a vast, diverse empire quiet.'],
['religion,Persia','Zoroastrianism, the religion of the Persian kings, centred on...','Ahura Mazda and a cosmic struggle of good against evil, with a final judgment','a pantheon led by Zeus','the worship of the pharaoh','ancestors only','Ideas of judgment and a final reckoning may have influenced later Judaism and Christianity.']]},

{id:'5.1',t:'Ancient China',
q:[
['Han China,state formation','Compared with Rome, the Han state relied more on...','a salaried bureaucracy, with some officials chosen for learning','self-governing cities whose councils collected taxes for the centre','hired foreign kings','elected magistrates','The examination system became central much later, especially under the Song.'],
['Mandate of Heaven,legitimacy','The Mandate of Heaven was...','the Zhou idea that Heaven grants the right to rule to a just dynasty and withdraws it from a corrupt one','a law code of the Qin','a Buddhist text','the Han tax system','The Zhou used it to justify overthrowing the Shang (about 1045 BCE).'],
['primary sources,China','Most surviving Shang writing is found on what?',{w:['oracle bones','oracle bone','bones','oracle bone inscriptions','turtle shells','turtle shells and bones','bones and shells'],show:'oracle bones'},'Questions to the ancestors were carved on bones and turtle shells, then cracked by heat.'],
['Qin China,state formation','Which ruler unified China in 221 BCE and took the title "First Emperor"?',{w:['qin shi huang','qin shihuang','shi huangdi','qin shi huangdi','shihuangdi','ying zheng','qin shihuangdi'],show:'Qin Shi Huang'},'He standardised writing, coins, weights and laws.'],
['Legalism,Qin China','Legalism, the philosophy of Qin, taught...','strict laws with rewards and punishments, and a strong state above the hereditary nobility','that rulers should lead by moral example alone','that the state should wither away','reverence for the Buddha','Lord Shang\'s reforms made Qin a war machine.'],
['Han China,dates','The Han dynasty ruled from...','206 BCE to 220 CE, with a break under Wang Mang (9–23 CE)','1046 to 256 BCE','221 to 206 BCE','618 to 907 CE','The other options are the Zhou, the Qin and the Tang.'],
['Han China','The founder of the Han, a commoner who became Emperor Gaozu, was named...',{w:['liu bang']},'He kept much of Qin\'s centralised system but lightened its taxes and punishments.'],
['Confucianism,Han China','Confucius taught that order comes from...','virtue, ritual and proper relationships, with rulers leading by example','harsh laws and punishments','withdrawal from society','the worship of a single god','The Han later made Confucian learning the basis of official education.']]},

{id:'5.4',t:'Vedic India to the fall of the Maurya Empire',
q:[
['Ashoka,religion and empire,state formation','After the war in Kalinga, Ashoka\'s inscriptions promoted...','dhamma: restraint, tolerance and welfare','the conquest of Persia','a single language and religion for all his subjects','the abolition of monarchy','The edicts are primary sources written by a ruler, so read them as policy and as self-presentation.'],
['Maurya India','Who founded the Maurya dynasty in the late fourth century BCE?',{w:['chandragupta','chandragupta maurya']},'He built an empire across north India, with its capital at Pataliputra (Patna).'],
['Ashoka,religion and empire','Ashoka\'s remorse followed his bloody conquest of which kingdom on the east coast of India?',{w:['kalinga']},'Ashoka\'s own edicts describe the deaths and deportations and his regret.'],
['Ashoka,primary sources','How did Ashoka spread his teachings?','in edicts carved on rocks and pillars across his empire','in a holy book written by the emperor','only by word of mouth','by coins with his portrait','Most are in Prakrit in the Brahmi script; some in the northwest are in Greek and Aramaic.'],
['Maurya India,primary sources','Megasthenes, whose account of India survives only in fragments, was...','a Greek envoy from Seleucus I to the court of Chandragupta','a Buddhist monk from China','Ashoka\'s chief minister','a Persian king','Later Greek writers quoted his Indica.'],
['Ashoka,religion and empire','Under Ashoka, Buddhism...','was spread by missions abroad, including to Sri Lanka','was banned','became the only legal religion','was replaced by Christianity','His son Mahinda is said to have taken Buddhism to Sri Lanka.'],
['Vedic India,social hierarchy','The varna system of Vedic India ranked society into...','four classes: Brahmins (priests), Kshatriyas (warriors), Vaishyas (merchants and farmers) and Shudras (servants)','citizens and slaves only','nobles and commoners','twelve guilds','Later the many birth-groups (jati) developed within and beyond this scheme.']]},

{id:'6.2',t:'Ancient Greece',
q:[
['Athens,democracy,Roman Republic','Most offices in classical Athens were filled by...','lot','election','inheritance','appointment by a king','Election was thought to favour the rich and famous. Generals were an exception.'],
['Athens,democracy','Which Athenian reformer of about 508 BCE created ten new tribes and the Council of 500, laying the foundations of democracy?',{w:['cleisthenes','kleisthenes']},'The new tribes mixed citizens from different parts of Attica, breaking the power of old clans.'],
['Athens,debt','Solon\'s reforms of 594 BCE...','cancelled debts, ended enslavement for debt and based office on wealth rather than birth','created democracy with pay for office','made Athens a monarchy','abolished slavery entirely','A crisis of debt had reduced many Athenians to bondage.'],
['Sparta,slavery','The helots of Sparta were...','a subject population forced to farm the land for Spartan citizens','foreign mercenaries','Spartan priests','free merchants','Fear of helot revolt shaped Sparta\'s military way of life.'],
['Persian Wars,dates','In what year BCE did the Athenians defeat the Persians at Marathon? Type the number.',BC(490),'Ten years later came Thermopylae and Salamis (480) and then Plataea (479).'],
['Athenian empire,Athens','The Delian League...','began as an alliance against Persia and became an Athenian empire','was Sparta\'s alliance against Athens','was a religious festival','was founded by Alexander','Athens moved the league\'s treasury from Delos to Athens in 454 BCE.'],
['Peloponnesian War,dates','In what year BCE did the Peloponnesian War between Athens and Sparta begin? Type the number.',BC(431),'It ended with Athens\' surrender in 404 BCE.'],
['Athens,philosophy','In what year BCE was Socrates tried and put to death in Athens? Type the number.',BC(399),'Plato\'s Apology presents his defence speech.']]},

{id:'6.3',t:'The Hellenistic era',
q:[
['Macedon','Which Macedonian king defeated Athens and Thebes at Chaeronea in 338 BCE?',{w:['philip','philip ii','philip 2','philip of macedon','philip ii of macedon'],show:'Philip II'},'He was assassinated in 336 BCE, and his son Alexander succeeded him at twenty.'],
['Alexander,dates','In what year BCE did Alexander the Great die, at Babylon? Type the number.',BC(323),'He was 32. His death opens the Hellenistic period.'],
['Alexander,Hellenistic kingdoms','What happened to Alexander\'s empire after his death?','his generals fought over it and divided it into kingdoms such as the Seleucid and Ptolemaic','it passed intact to his son','it became a republic','it was conquered by Rome at once','The wars of the successors lasted some forty years.'],
['Hellenistic kingdoms,culture','"Hellenistic" refers to...','the spread and mixing of Greek culture with the cultures of the lands Alexander conquered','the culture of Athens before Persia','a style of Roman painting','the religion of Sparta','Greek became a common language from Egypt to Afghanistan.'],
['Hellenistic kingdoms,culture','Which city, founded by Alexander in Egypt, became the largest Hellenistic city, with its great library?',{w:['alexandria']},'Ruled by the Ptolemies until Cleopatra VII.'],
['philosophy,Hellenistic kingdoms','Stoicism, founded by Zeno in Athens, taught...','living by reason and virtue, and accepting calmly what lies beyond our control','that pleasure is the only good','that nothing can be known','that the gods must be bribed','Epicureanism, its rival, sought a quiet life free from pain and fear.'],
['Hellenistic kingdoms','Who was the last ruler of the Ptolemaic kingdom of Egypt, who died in 30 BCE?',{w:['cleopatra','cleopatra vii','cleopatra 7'],show:'Cleopatra VII'},'After Actium, Egypt became a Roman province.']]},

{id:'6.4',t:'The Roman Republic',
q:[
['Roman Republic,causation','A key cause of the Roman Republic\'s breakdown was that...','soldiers came to depend on generals for reward','Rome lost all its wars','the Senate had been abolished by popular vote in 200 BCE','Christianity became official','Sulla, Caesar and Octavian each used loyal armies in politics.'],
['Roman Republic,dates','In what year BCE, by tradition, was the last king expelled and the Republic founded? Type the number.',BC(509),'After the rape of Lucretia by the king\'s son, in the Roman story.'],
['Roman Republic,class conflict','The Struggle of the Orders was...','a long conflict between patricians and plebeians, in which plebeians won tribunes, written laws and access to office','a war between Rome and Carthage','a dispute among the Vestal Virgins','a quarrel over who should be king','After 367 BCE one consul could be a plebeian (and in practice one usually was).'],
['Roman Republic,law','The Twelve Tables were...','Rome\'s first written laws, of about 450 BCE','a calendar of festivals','the list of the kings','a treaty with Carthage','Writing the law down limited the arbitrary power of patrician magistrates.'],
['Punic Wars','Which Carthaginian general invaded Italy over the Alps in the Second Punic War?',{w:['hannibal','hannibal barca']},'He won at Cannae (216 BCE) but was defeated at Zama in 202 BCE by Scipio.'],
['Roman Republic,political violence','Which tribune was beaten to death in 133 BCE after pushing a law to redistribute public land?',{w:['tiberius gracchus','tiberius sempronius gracchus','tiberius'],show:'Tiberius Gracchus'},'His brother Gaius was killed in 121 BCE. Political violence had entered Roman politics.'],
['Roman Republic,armies','Marius\'s army reforms around 107 BCE...','recruited poor volunteers, who looked to their general for pay and land','reduced the army to a citizen militia','replaced soldiers with slaves','abolished the legions','Client armies made generals dangerous to the state.'],
['Roman expansion','What happened in 146 BCE?','Rome destroyed both Carthage and Corinth','Rome was sacked by the Gauls','Hannibal crossed the Alps','Caesar crossed the Rubicon','It marks Rome\'s mastery of the Mediterranean.']]},

{id:'6.5',t:'The age of Augustus',
q:[
['Roman Republic,civil war','Who formed the alliance known as the First Triumvirate in 60 BCE?','Pompey, Crassus and Julius Caesar','Octavian, Antony and Lepidus','Marius, Sulla and Cicero','Brutus, Cassius and Caesar','The second (43 BCE) was Octavian, Antony and Lepidus.'],
['civil war,dates','In what year BCE did Caesar lead his army across the Rubicon into Italy? Type the number.',BC(49),'Crossing his province\'s border with an army meant civil war with Pompey.'],
['civil war,dates','In what year BCE was Julius Caesar murdered, on the Ides of March? Type the number.',BC(44),'By senators led by Brutus and Cassius.'],
['civil war,dates','In what year BCE did Octavian defeat Antony and Cleopatra at Actium? Type the number.',BC(31),'Egypt was annexed the next year.'],
['principate,Augustus','What did Octavian do in 27 BCE?','claimed to restore the Republic, took the name Augustus, and kept control of the armies and key provinces','declared himself king','abolished the Senate','retired from public life','The "principate": republican forms, monarchical power.'],
['principate,Augustus','Augustus preferred to call himself by which Latin title, meaning "first citizen"?',{w:['princeps','princeps civitatis']},'Hence "principate" for the system he created.'],
['principate,succession','The "Year of the Four Emperors" was...','69 CE, after Nero\'s death, ending with Vespasian','14 CE, when Augustus died','212 CE','476 CE','Galba, Otho, Vitellius and Vespasian: armies in the provinces could make emperors.']]},

{id:'7.1',t:'The daily life of a Roman family',
q:[
['Roman family','What was the Latin term for the male head of a Roman household?',{w:['paterfamilias','pater familias']},'He held patria potestas over his household.'],
['Roman family,law','Patria potestas was...','the legal power of the father over his children and their property, even when they were adults','the right of mothers to choose their children\'s spouses','the Senate\'s power over the provinces','a tax on fathers','In law, an adult son could own nothing while his father lived.'],
['Roman cities,social hierarchy','Most people in the city of Rome lived in...','insulae, crowded apartment blocks several storeys high','large atrium houses','villas in the countryside','tents','The atrium house (domus) was for the well-off.'],
['patronage,social hierarchy','In the Roman patron-client relationship...','clients greeted their patron each morning and gave him support in return for favours and protection','patrons served their clients\' meals','clients were always slaves','patrons paid their clients a fixed salary by law','Patronage tied rich and poor together in a web of obligations.'],
['Roman values','What is the Latin phrase for "the way of the ancestors", the customs Romans held up as a standard?',{w:['mos maiorum','mos majorum']},'Funeral processions with ancestors\' masks displayed it.'],
['Augustus,Roman family','Augustus\'s laws on marriage...','punished adultery and rewarded citizens who had children','abolished marriage','allowed only senators to marry','made divorce impossible','Women convicted of adultery could be exiled; even his daughter Julia was.'],
['sources,Roman cities','Which towns, buried by Vesuvius in 79 CE, give much of our evidence for Roman daily life? Type one.',{w:['pompeii','herculaneum','pompeii and herculaneum','pompeii herculaneum']},'Houses, shops, graffiti and even food survive.']]},

{id:'7.2',t:'Slavery in the Roman Empire',
q:[
['slavery,war','In the Republic, the main source of slaves was...','war captives','debt bondage of citizens','criminals from other provinces','volunteers','Conquest flooded Italy with captives in the second century BCE.'],
['slavery,revolt','Which gladiator from Thrace led the great slave revolt of 73–71 BCE?',{w:['spartacus']},'Crassus crushed the revolt; thousands of captives were crucified along the Appian Way.'],
['slavery,freedmen','What was the term for formally freeing a slave?',{w:['manumission','manumissio']},'Romans freed slaves far more often than many other slave societies.'],
['slavery,freedmen','Freed slaves (freedmen and freedwomen) in Rome...','had limited rights and duties to their former owners, but their children were born free','were always re-enslaved','could become consuls','had no rights at all','Many prospered in trade; their tombs often boast of it.'],
['gladiators','Gladiatorial combat began as...','part of funeral games; the first recorded in Rome was in 264 BCE','a religious sacrifice to Jupiter','a punishment for Christians','a sport invented by Nero','The Colosseum, dedicated by Titus in 80 CE, held perhaps 50,000 spectators.'],
['gladiators,politics','Which Roman satirist mocked that the people want only "bread and circuses"?',{w:['juvenal','decimus junius juvenalis']},'Satire 10: free grain and games kept the urban plebs quiet.']]},

{id:'7.3',t:'The Roman economy: trade, taxes and conquest',
q:[
['trade,Roman economy','Why did Romans ship goods by sea where they could?','it was far cheaper than moving them over land','roads were forbidden to merchants','sea transport was faster than any messenger','there were no roads','Cities with ports, and Rome itself through Ostia, could be fed by grain from overseas.'],
['trade,Roman economy','What was the port of Rome at the mouth of the Tiber?',{w:['ostia','portus','ostia antica']},'Claudius and Trajan later built a larger harbour, Portus, nearby.'],
['grain supply,Roman economy','What was the state distribution of grain to the people of Rome called?',{w:['annona','the annona','cura annonae','grain dole','frumentatio'],show:'the annona'},'Overseen under the emperors by a prefect of the grain supply.'],
['taxes,Roman economy','Under the Republic, publicani were...','private companies that bid for the right to collect taxes in the provinces','public slaves','priests who collected temple dues','soldiers who guarded the treasury','They paid the state in advance and squeezed provincials for profit.'],
['grain supply,Roman expansion','Which province became the key grain supplier of Rome under the empire?','Egypt','Britain','Gaul','Greece','Sicily and North Africa also shipped grain; Egypt was special, held directly by the emperor.'],
['inflation,taxes','Which emperor issued the Edict on Maximum Prices in 301 CE to fight inflation?',{w:['diocletian']},'It failed: goods vanished from the markets.']]},

{id:'7.4',t:'Religion in the Roman Empire',
q:[
['Roman religion','Roman religio emphasised...','correct ritual and sacrifice, an obligation to the gods, more than inner belief','personal faith in a single god','meditation','the teachings of a founding prophet','Keeping the gods\' goodwill (the pax deorum) was a public duty.'],
['Roman religion','The Vestal Virgins were...','six priestesses who kept the sacred fire of Vesta burning','the wives of senators','dancers at public games','nuns of the early Church','A Vestal who broke her vow of chastity could be buried alive.'],
['Roman religion,mystery cults','Which mystery god, with a Persian name, was especially popular with Roman soldiers?',{w:['mithras','mithra']},'His cult was held in small underground halls (mithraea).'],
['Christianity,Roman religion','Why were Christians persecuted?','refusing to sacrifice to the gods and the emperor seemed to threaten the gods\' goodwill towards Rome','they refused to pay taxes','they were all foreigners','they worshipped too many gods','Persecutions were sporadic until the empire-wide ones of Decius (250) and Diocletian (303).'],
['Christianity','Which emperor blamed the Christians for the great fire of Rome in 64 CE?',{w:['nero']},'The historian Tacitus describes the executions.'],
['Christianity,dates','In what year was the Edict of Milan, granting toleration to Christians, issued? Type the year CE.',AD(313),'Under Constantine and Licinius. It did not make Christianity the state religion; that came in 380.'],
['Roman religion,emperors','Apotheosis, for a Roman emperor, meant...','being declared a god by the Senate after death','being crowned in the Senate','abdication','being exiled','Vespasian joked on his deathbed: "Alas, I think I am becoming a god."']]},

{id:'7.5',t:'The regions of Rome',
q:[
['provinces,administration','How were Roman provinces governed under the emperors?','settled provinces by senators sent for a year; frontier provinces with armies by the emperor\'s legates','all by the emperor in person','all by elected local kings','by the Vestal Virgins','Keeping the armies under his own men was the basis of the emperor\'s power.'],
['provinces,Britain','Which emperor\'s forces invaded Britain in 43 CE?',{w:['claudius']},'Caesar had raided Britain in 55 and 54 BCE but did not stay.'],
['provinces,Britain','What is the wall across northern Britain begun in the 120s CE called?',{w:["hadrian's wall",'hadrians wall','hadrian wall','hadrian s wall'],show:'Hadrian\'s Wall'},'About 73 miles long, from coast to coast.'],
['Judaea,dates','In what year did Roman forces destroy the Temple in Jerusalem? Type the year CE.',AD(70),'At the end of the revolt that began in 66. The Arch of Titus shows the spoils.'],
['Romanization,provinces','"Romanization" in the provinces usually meant...','local elites adopting Roman towns, baths, Latin and citizenship while much local culture continued','forced conversion of all people to Latin','the deportation of provincials to Italy','the end of all local religions','It was largely driven from below by provincials, not imposed by a plan.'],
['citizenship,dates','In what year did the emperor Caracalla extend Roman citizenship to almost all free inhabitants of the empire? Type the year CE.',AD(212),'The Antonine Constitution. Its effects are debated.']]},

{id:'10.1',t:'The eastward shift',
q:[
['fall of Rome,causation','In 476 CE, the Roman Empire...','ended in the west but continued in the east','ended everywhere when its last emperor was deposed','was conquered by the Huns','became a republic again','The eastern empire lasted until 1453.'],
['crisis of the third century','The Crisis of the Third Century (235–284) was...','half a century of short-lived emperors, civil war, invasions and inflation','a time of peace and prosperity','the reign of a single emperor','the founding of the Republic','Dozens of men claimed the throne in fifty years.'],
['Diocletian,administration','Diocletian\'s tetrarchy was...','rule by two senior emperors (augusti) and two junior emperors (caesares)','a council of four senators','a four-year term for emperors','a tax of a quarter of every harvest','Dividing the work was meant to defend every frontier and stop usurpers.'],
['Constantine,Christianity','Which emperor refounded Byzantium as his new capital in 330 CE?',{w:['constantine','constantine i','constantine the great']},'He had also called the Council of Nicaea (325).'],
['fall of Rome,dates','In what year did Alaric\'s Visigoths sack the city of Rome? Type the year CE.',AD(410),'The first sack of Rome by a foreign enemy in about 800 years.'],
['Christianity,state religion','The Edict of Thessalonica (380 CE), under Theodosius I,...','made Nicene Christianity the religion of the empire','banned Christianity','moved the capital to Ravenna','ended the persecution of Christians for the first time','After Theodosius died in 395, the empire was divided between his two sons.'],
['Christianity,Constantine','The Council of Nicaea (325 CE)...','was called by Constantine and produced the Nicene Creed, against the teaching of Arius','split the Church into east and west','elected the first pope','made Constantinople the capital','Emperors now took part in settling Christian doctrine.']]},

{id:'T1',t:'Pericles\' Funeral Oration (2.35–46)',
q:[
['Funeral Oration,Peloponnesian War','When and why did Pericles give the Funeral Oration, as Thucydides reports it?','in the winter of 431/430 BCE, at the public funeral of Athenians killed in the first year of the war','after the defeat in Sicily in 413 BCE','after the victory at Marathon','at his own trial','It was an Athenian custom to bury the war dead together each year with a speech.'],
['Funeral Oration,democracy','Pericles says Athens\' constitution is called a democracy because...','power rests in the hands not of a few but of the many','everyone holds office at once','there are no laws','the Spartans approved it','He adds that advancement depends on ability, not class, and that poverty is no bar.'],
['Funeral Oration,Athens','What does Pericles call Athens?','the school of Hellas (Greece)','the slave of Sparta','the daughter of Persia','a city at peace','He presents Athens as a model for all Greeks.'],
['Funeral Oration,gender','What does Pericles tell the widows of the dead?','their greatest glory is to be least talked about among men, for good or for ill','they must fight in the next battle','they may now vote in the Assembly','to remarry Spartans','A rare glimpse of the place of women in Athenian civic ideals.'],
['Funeral Oration,wealth','What does Pericles say about poverty?','there is no disgrace in admitting it; the disgrace is in doing nothing to escape it','poverty is the greatest disgrace','the poor should not take part in politics','poverty does not exist in Athens','Athenians, he says, use wealth for action rather than for show.'],
['primary sources,Thucydides','Why must readers treat the speeches in Thucydides with care?','he says he wrote what he thought each speaker had to say, keeping as close as he could to the general sense of what was actually said','he copied them from official transcripts word for word','they were written by Pericles himself','they were added by medieval monks','His statement of method is at 1.22.'],
['Peloponnesian War,Athens','What disaster struck Athens right after the Funeral Oration in Thucydides\' narrative?',{w:['plague','the plague','the plague of athens','plague of athens','epidemic','an epidemic'],show:'the plague'},'Thucydides caught it and survived; Pericles died in 429 BCE.']]},

{id:'T2',t:'The Melian Dialogue (5.84–116)',
q:[
['Melian Dialogue,dates','In what year BCE did Athens besiege Melos? Type the number.',BC(416),'During the uneasy peace in the middle of the Peloponnesian War.'],
['Melian Dialogue,power politics','The Athenian envoys\' central claim is that...','the strong do what they can and the weak suffer what they must','justice always wins in the end','the gods protect the weak','Melos is stronger than Athens','A classic statement of political realism.'],
['Melian Dialogue','What was Melos\'s situation?','an island settled by Spartan colonists, which refused to join the Athenian empire','an Athenian colony in revolt','a Persian province','an ally of Athens since Marathon','Athens could not allow an island to stay outside its sea empire.'],
['Melian Dialogue,power politics','Why do the Athenians refuse to argue about justice?','they say justice is in question only between equals in power','they say there is no such thing as justice','they say the gods forbid it','they say Sparta will decide','Between unequals, they argue, only interest and power count.'],
['Melian Dialogue','On what do the Melians rest their hopes?','justice, the gods, and the hope that Sparta will come to help','their larger army','a treaty with Persia','an Athenian promise','The Athenians reply that hope is an expensive comfort.'],
['Melian Dialogue,Athenian empire','What happened to Melos?','it surrendered after a siege; the Athenians killed the men of military age and enslaved the women and children','it defeated Athens','Sparta saved it','it joined Athens peacefully','Athens then resettled the island with its own colonists.'],
['Melian Dialogue,Thucydides','Many readers note what Thucydides narrates directly after the Melian Dialogue. What?','the Sicilian expedition, Athens\' great disaster','the Persian Wars','the founding of the Delian League','the death of Alexander','The arrogance shown at Melos seems to foreshadow the overreach that follows.']]},

{id:'B1',t:'The history of Rome, Cicero, and the beginnings (prologue, chapters 1 to 3)',
q:[
['Cicero,Roman Republic','Whose conspiracy did the consul Cicero denounce in the Senate in 63 BCE?',{w:['catiline','catilina','lucius sergius catilina','lucius sergius catiline'],show:'Catiline (Lucius Sergius Catilina)'},'"How long, Catiline, will you abuse our patience?" Cicero had conspirators executed without trial, and was later exiled for it.'],
['Cicero,primary sources','Why does Beard begin with the year 63 BCE?','it is the first moment of Roman history we can follow in rich contemporary detail, and it shows Romans arguing about liberty, law and their past','it is the year Rome was founded','it is the year the Republic ended','nothing else is known about Rome','Cicero\'s speeches and letters survive in large numbers.'],
['Roman identity','SPQR stands for Senatus Populusque Romanus. What does that mean in English?',{w:['the senate and the roman people','the senate and people of rome','senate and people of rome','the senate and the people of rome','senate and the roman people','the roman senate and people'],show:'the Senate and the Roman People'},'The formula named the Roman state.'],
['foundation myths,dates','What was the traditional date of the founding of Rome, in years BCE? Type the number.',BC(753),'A date worked out by ancient scholars, not a record.'],
['foundation myths,Roman identity','How does Beard treat the story of Romulus and Remus?','as myth that shows how Romans saw themselves, a city founded in fratricide and open to outsiders (Romulus\'s "asylum")','as an accurate record of the city\'s founding','as a story invented in the Middle Ages','as irrelevant to Roman history','Archaeology shows settlement on the site long before 753.'],
['kings of Rome','What do we know of the seven kings of Rome, on Beard\'s account?','they are largely legendary, though by the sixth century BCE Rome was a sizeable town with some kind of rulers','every detail of their reigns from official records','that there were no kings at all','that they were Greek tyrants','Later Romans projected their own institutions back onto the kings.'],
['foundation myths,Roman Republic','In the Roman story, what led to the expulsion of the last king and the founding of the Republic?','the rape of Lucretia by the king\'s son and her suicide','the murder of Remus','an invasion by Carthage','a vote of the Senate after an election','The story links political liberty to sexual violence and female virtue.']]},

{id:'B2',t:'Rome\'s great leap forward, and a wider world (chapters 4 and 5)',
q:[
['Roman expansion','Beard\'s "great leap forward" is...','the 4th and early 3rd centuries BCE, when Rome grew from a regional power into the master of most of Italy','the founding of the Empire by Augustus','the conquest of Britain','the building of Constantinople','The epitaph of Scipio Barbatus, consul in 298 BCE, boasts of these wars.'],
['Roman expansion,alliances','How did Rome treat defeated communities in Italy?','most kept self-government as "allies" but had to supply soldiers for Rome\'s armies','they were all enslaved','they paid heavy tribute in gold','they were given full citizenship at once','Rome\'s manpower grew with each conquest.'],
['Roman expansion,Roman Republic','Which Greek historian, taken to Rome as a hostage, asked how the Romans had conquered almost the whole known world in less than fifty-three years?',{w:['polybius']},'He explained it in part by Rome\'s "mixed constitution".'],
['Punic Wars,dates','In what year BCE did Hannibal destroy a Roman army at Cannae? Type the number.',BC(216),'Rome survived, and its Italian alliances mostly held.'],
['Roman expansion,Roman Republic','Around 390 BCE, Rome...','was sacked by Gauls, a trauma remembered for centuries','founded Carthage','became an empire','destroyed Corinth','Beard argues the damage was smaller than later legend claimed.'],
['Roman Republic,class conflict','The Licinian-Sextian laws of 367 BCE...','opened the consulship to plebeians','abolished the Senate','gave women the vote','made Rome a monarchy','The old patrician-plebeian divide gave way to a mixed elite of the office-holding families.']]},

{id:'B3',t:'New politics, and from empire to emperors (chapters 6 and 7)',
q:[
['Roman Republic,political violence','What did the brothers Tiberius and Gaius Gracchus do, and what happened to them?','they used the tribunate to push land redistribution and grain subsidies, and were killed in political violence','they founded the Empire','they conquered Carthage','they wrote the Twelve Tables','133 and 121 BCE.'],
['Roman Republic,citizenship','The Social War of 91–88 BCE was...','a war in which Rome\'s Italian allies fought for, and won, Roman citizenship','a slave revolt','a war against Carthage','a debate in the Senate','Rome won the war but granted the allies\' main demand.'],
['Roman Republic,armies','Who was the first Roman general to march his army on Rome, in 88 BCE?',{w:['sulla','lucius cornelius sulla','cornelius sulla']},'He later made himself dictator and published lists of enemies to be killed (proscriptions).'],
['Roman Republic,civil war','Why was Pompey\'s command against the pirates in 67 BCE a turning point?','it gave one man vast forces and money across the whole Mediterranean, a step towards one-man rule','it ended the Republic at once','it was the first naval battle in history','Pompey was killed in it','Beard sees such commands as emperor-like power inside the Republic.'],
['civil war,Roman Republic','Caesar\'s assassins said they acted...','in the name of liberty, against a man who had been made dictator for life','on the orders of Cleopatra','to make Pompey king','to restore the kings','The result was not a restored Republic but more civil war.']]},

{id:'B4',t:'The home front, and the transformations of Augustus (chapters 8 and 9)',
q:[
['Roman family,gender','Compared with women in classical Athens, Roman women...','could own and inherit property and moved more freely in public, though they had no political rights','could vote in the assemblies','could hold the consulship','were never allowed outside the house','Cicero\'s letters show his wife Terentia managing her own property.'],
['Cicero,Roman family','Why are Cicero\'s letters valuable for the "home front"?','they show family life from inside: marriage and divorce, money, slaves, and his grief at his daughter Tullia\'s death','they are the only laws of the Republic','they describe the founding of Rome as an eyewitness','they were written by his slaves','More than 900 letters to and from him survive.'],
['slavery,freedmen','What made Roman slavery unusual, as Beard stresses?','Romans freed slaves on a large scale, and the freed slaves of citizens usually became citizens','Rome had no slaves','slaves could vote','slaves were all from Italy','Freedmen were a large and visible part of Roman society.'],
['Augustus,primary sources','What was Augustus\'s own account of his achievements, set up in bronze outside his mausoleum?',{w:['res gestae','res gestae divi augusti','the res gestae'],show:'the Res Gestae'},'"Things accomplished." Copies survive in the provinces, best at Ankara.'],
['Augustus,principate','How, on Beard\'s account, did Augustus hold power?','he kept the forms of the Republic while holding real power through the army, money and patronage','by abolishing all republican institutions','as an elected annual consul only','through a written constitution','He remade Rome in marble and remade the meaning of Roman politics.'],
['Augustus,succession','What problem did Augustus leave unsolved?','there was no rule for succession, so each transfer of power was fraught','how to collect taxes','how to defend Italy','how to feed the city of Rome','He tried heir after heir; Tiberius succeeded only after others had died.']]},

{id:'B5',t:'Fourteen emperors, the haves and have-nots, Rome outside Rome (chapters 10 to 12, epilogue)',
q:[
['emperors,sources','What does Beard argue about the many emperors after Augustus?','their personalities mattered less than the stories suggest; the system worked in much the same way under "good" and "bad" emperors','each emperor changed Rome completely','only the mad emperors governed','emperors had no real power','Daily government ran on similar lines whoever was on the throne.'],
['emperors,sources','Why are some emperors remembered as monsters, on Beard\'s account?','the histories were often written under successors who gained from blackening murdered predecessors','they were all mad','their own inscriptions say so','modern films invented it','Caligula and Domitian were murdered and Nero was driven to suicide; their successors needed them to have been bad.'],
['social history,sources','How does Beard reach the lives of ordinary Romans, the "have-nots"?','through tombstones, graffiti, the remains of bars and shops, and jokes','through emperors\' memoirs','only through Cicero','she says it cannot be done','Most Romans were poor, and they left few writings of their own.'],
['provinces,Christianity','As governor of Bithynia about 111 CE, Pliny the Younger wrote to the emperor Trajan to ask...','how to deal with people accused of being Christians','how to build a road','whether to declare war on Persia','how to elect a new emperor','Trajan replied that Christians should not be hunted out, but punished if accused and they refused to sacrifice.'],
['citizenship,Roman identity','Why does Beard end her history in 212 CE?','Caracalla then made almost all free inhabitants of the empire citizens, transforming what it meant to be Roman','it is the year the Western empire fell','it is the year of Augustus\'s death','it is when Christianity became official','The privilege that had defined Romans for centuries became almost universal.'],
['Romanization,provinces','In "Rome outside Rome", what picture of the provinces does Beard give?','a varied empire where local cultures and Roman ways mixed, and many provincials became Roman by choice','an empire where every province became a copy of Rome','provinces in constant revolt','provinces that never saw a Roman official','Roman power relied on local elites.']]});

const FIN={pick:20,q:[
['Athens,democracy,Roman Republic','How did political participation in Athens differ from that in the Roman Republic?','in Athens citizens voted directly in the Assembly and many offices went by lot; in Rome citizens voted in assemblies weighted by wealth and elected magistrates who joined the Senate','both chose all offices by lot','Rome was a direct democracy and Athens a monarchy','neither had any citizen votes','Polybius praised Rome\'s "mixed" constitution; Pericles praised Athens\' rule "of the many".'],
['Funeral Oration,Melian Dialogue,Athenian empire','How does the Melian Dialogue complicate the Funeral Oration?','the Oration praises Athenian freedom at home, while the Dialogue shows the same city ruling its empire by naked force','they say the same thing','the Dialogue praises Melos as a democracy','the Oration is about Sparta','Thucydides sets ideals and power side by side.'],
['Qin China,Augustus,state formation','What did Qin and Han China and Augustan Rome have in common?','central control over armies and standardised money, measures and law across a huge territory','both were city-states','both chose officials by lot','both were ruled by elected assemblies','The Han and Roman empires governed comparable populations at the same time.'],
['primary sources,Ashoka,Persia','What do Ashoka\'s edicts and the Cyrus Cylinder have in common as sources?','both are rulers\' own self-presentation: valuable evidence of policy that must also be read as propaganda','both are private letters','both were written by enemies of the ruler','both are modern forgeries','Ask who made a source, for whom, and why.'],
['fall of Rome,causation','Why do many historians now prefer "transformation" to "fall" for the end of the Roman west?','the east continued, and in the west Roman law, Latin and Christianity lived on under new kingdoms','nothing changed after 476','the west was never conquered','the Huns restored the empire','476 is a symbolic date, like 1177 BCE for the Bronze Age collapse.'],
['citizenship,Athens','How did Athens and Rome differ in their treatment of citizenship?','Athens kept it narrow (from 451 BCE both parents had to be Athenian), while Rome extended it step by step, at last to almost all free people in 212 CE','both granted it to everyone from the start','Athens gave it to all foreigners, Rome to none','neither had citizenship','Roman openness helps explain its manpower.'],
['Persian Wars,Alexander,dates','Which order is right?','Marathon, the Peloponnesian War, Chaeronea, the death of Alexander','Chaeronea, Marathon, the death of Alexander, the Peloponnesian War','the Peloponnesian War, Marathon, Chaeronea, the death of Alexander','the death of Alexander, Chaeronea, Marathon, the Peloponnesian War','490, 431–404, 338 and 323 BCE.'],
['Roman Republic,armies,principate','What links Marius\'s army reforms to the principate of Augustus?','armies loyal to their generals made one-man rule possible, and Augustus kept control of the armies himself','Marius abolished the army and Augustus restored it','Augustus disbanded the legions','there is no link','From Sulla to Octavian, the general with the most loyal soldiers won.']]};

course('cla',{chs:{4:'The Near East',5:'Asia in ancient times',6:'Mediterranean peoples',7:'Experiencing the Roman Empire',10:'Empires of faith',T:'Thucydides',B:'Beard, SPQR'},secs:SECS,fin:FIN});}
