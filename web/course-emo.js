// Early modern world, by the parts of Charles Mann, 1493 (M1 is the introduction, "Two monuments" and Part one;
// M2 to M4 Parts two to four, with the coda), then Equiano's Interesting Narrative by chapter groups (E1 to E4),
// then the chapters of Steven Shapin, The Scientific Revolution (S1 is the introduction and chapter 1).
// A history course: multiple choice with some typed names and dates, and a final that draws quiz questions across
// the sections plus its own synthesis questions.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
SECS.push(
{id:'M1',t:'Introduction and Part one: Atlantic journeys',
q:[
['Columbian exchange,disease','The largest cause of population collapse in the Americas after 1492 was...','epidemic disease, worsened by conquest and forced labour','volcanic eruptions','emigration to Europe','deliberate massacre, which killed more people than any other cause','Violence and displacement made the epidemics deadlier.'],
['Homogenocene,Columbian exchange','What does Mann\'s word "Homogenocene" name?','The era in which the Columbian exchange mixed the world\'s species, making ecosystems everywhere more alike','The age of the dinosaurs','A Spanish law on trade','The period before 1492','Crops, animals, weeds and microbes moved between the hemispheres.'],
['Columbian exchange','Which historian coined the phrase "the Columbian exchange" in 1972?',{w:['alfred crosby','crosby','alfred w crosby','alfred w. crosby']},'Mann builds on Crosby\'s book The Columbian Exchange.'],
['Columbian exchange','Columbus\'s settlement on Hispaniola, founded on his second voyage, whose ruins open Mann\'s book, was called what?',{w:['la isabela','isabela']},'For Mann, the ecological exchange began there.'],
['tobacco,chronology','In what year was Jamestown, Virginia, founded?',{n:1607},'The English colony survived on tobacco.'],
['tobacco','Who introduced the sweeter Caribbean tobacco that made Virginia\'s fortune?',{w:['john rolfe','rolfe']},'Rolfe also married Pocahontas.'],
['Columbian exchange,tobacco','Besides people and crops, which European arrivals transformed Virginia\'s land, in Mann\'s account?','Earthworms, honeybees and free-ranging livestock','Elephants and camels','Potatoes and maize','Rubber trees','Many such species spread ahead of the colonists themselves.'],
['malaria,Atlantic slavery','Why, Mann argues, did malaria and yellow fever make African slavery attractive to planters in the warm Americas?','Many West Africans had inherited or acquired resistance, so they survived where Europeans died','Africans were immune to all diseases','The diseases came from Africa only after slavery ended','Planters did not know about the diseases','Hence the chapter title, "Evil air": mal aria.'],
['malaria,disease','Why did the Scottish colony at Darién (1698–1700) fail?','Disease, above all malaria and yellow fever, with Spanish hostility and poor planning','A Dutch invasion','The colonists found gold and left','A hurricane alone','The disaster bankrupted many Scots and helped bring about the union with England in 1707.']]},

{id:'M2',t:'Part two: Pacific journeys',
q:[
['silver trade,trade networks,money','Much American silver ended up in China because...','China\'s taxes and trade increasingly used silver, making it valuable there','China conquered Peru','Europe had banned silver','China had few goods to sell, so it had to buy European products with borrowed silver','Europeans paid in silver for silk, porcelain and tea. This is arbitrage on a world scale.'],
['silver trade,chronology','In what year was the silver mountain of Potosí discovered?',{n:1545},'Potosí, in present-day Bolivia, became one of the largest cities in the Americas.'],
['Manila galleons','Which Mexican port was the American end of the Manila galleon route?',{w:['acapulco']},'Galleons crossed the Pacific between Acapulco and Manila from 1565 to 1815.'],
['Manila galleons,chronology','In what year did Spain found Manila, linking the Americas and Asia by regular trade?',{n:1571},'Mann dates the beginning of the global economy to 1571.'],
['tobacco,China','What was the "lovesick grass" of Mann\'s chapter on China?',{w:['tobacco']},'Tobacco spread quickly in China after the galleons brought it.'],
['American crops in China,Columbian exchange','How did American crops such as sweet potatoes and maize change China?','They let migrants farm dry hills, which fed population growth but caused deforestation, erosion and floods','They had no effect','They replaced rice entirely in the lowlands','They were banned by the emperor','The "shack people" who farmed the hills cleared forests that had held the soil.'],
['silver trade,money','Which Ming tax reform made silver central to China\'s economy?','The Single Whip reform, which consolidated taxes into payments in silver','The Yellow River reform','The Mandate of Heaven','The Treaty of Tordesillas','China\'s demand for silver drew in metal from Japan and the Americas.']]},

{id:'M3',t:'Part three: Europe in the world',
q:[
['Columbian exchange','Which food came to Europe from the Americas?','The potato','Wheat','The banana','Rice','Maize, tomatoes, cacao and chillies did too.'],
['potato,guano','Mann\'s "agro-industrial complex" begins with what?','The potato and guano fertilizer, which together raised European yields','Steam engines','Sugar and cotton','Rubber and oil','Shipping fertilizer across oceans was the start of industrial farming.'],
['guano','Guano, the fertilizer that set off a boom in the 1840s, came chiefly from islands off which country?',{w:['peru']},'Seabird droppings piled for centuries on the Chincha Islands.'],
['potato,chronology','In what year did potato blight start the Irish famine?',{n:1845},'About a million people died and more than a million emigrated.'],
['potato,disease','Why was the Irish famine so deadly, in Mann\'s account?','A population dependent on one genetically uniform crop met a new pathogen','The weather was too hot for potatoes','The potatoes were stolen by England','The Irish had never grown potatoes before','Monoculture made the whole crop vulnerable at once.'],
['potato,disease','What causes potato blight?','Phytophthora infestans, a water mould','A virus carried by mosquitoes','Rats','Frost','It probably came from the Americas with shipments of guano or seed potatoes.'],
['rubber','What is the "black gold" of Mann\'s next chapter?',{w:['rubber','natural rubber']},'Rubber was essential for the industrial age: belts, gaskets and tyres.'],
['rubber','Who smuggled rubber-tree seeds from Brazil to Kew Gardens in 1876?',{w:['henry wickham','wickham','sir henry wickham']},'Seedlings went from Kew to British colonies in Asia.'],
['rubber,disease','Why did rubber plantations thrive in Southeast Asia but fail in the Amazon?','The tree\'s native leaf blight did not travel with the seeds','Asia had more rain than the Amazon','The Amazon had no rubber trees','Brazil banned plantations','Close-planted trees in Brazil were destroyed by the fungus.']]},

{id:'M4',t:'Part four: Africa in the world',
q:[
['Atlantic slavery','The largest number of enslaved Africans were taken to...','Brazil and the Caribbean','what became the United States','Europe','Canada','Roughly 4% were landed in mainland North America.'],
['African diaspora','Mann\'s chapter "Crazy soup" opens with Juan Garrido, who...','crossed with the conquistadors, fought with Cortés, and is credited with growing the first wheat in Mexico','was the first king of Kongo','sailed with Zheng He','led the revolt at Palmares','Mann uses him to show that Africans helped build the Spanish Americas from the start.'],
['African diaspora,Atlantic slavery','Before about 1820, who made up most of the people crossing the Atlantic to the Americas?','Enslaved Africans, who far outnumbered European migrants','Free European settlers','Chinese merchants','Indigenous Americans going to Europe','The Americas were, by numbers, an extension of Africa as much as of Europe.'],
['maroons','Communities of people who escaped slavery in the Americas are called what in English?',{w:['maroons','maroon','maroon communities','quilombos','cimarrones','mocambos']},'In Brazil they were called quilombos or mocambos.'],
['maroons','Which great quilombo in northeastern Brazil held out for most of the seventeenth century until it was destroyed in 1694?',{w:['palmares','quilombo dos palmares']},'Its people defeated many Dutch and Portuguese expeditions.'],
['maroons','Who was Palmares\'s last leader, killed in 1695?',{w:['zumbi','zumbi dos palmares']},'His death day, 20 November, is Black Consciousness Day in Brazil.'],
['maroons,African diaspora','How did maroon communities often survive?','By allying or mixing with Indigenous peoples in remote forests and mountains','By buying land from the colonial governments','By returning to Africa','By joining the Spanish army','Mann\'s chapter on them is called "Forest of fugitives".']]},

{id:'E1',t:'Chapters 1 and 2: Africa and the Middle Passage',
q:[
['Equiano','To which people of present-day Nigeria does Equiano say he belonged?',{w:['igbo','ibo','eboe','the igbo','the eboe']},'He describes his village, Essaka, and its customs.'],
['Equiano','At about what age does Equiano say he was kidnapped?',{n:11},'Kidnappers seized him while the adults were in the fields.'],
['Equiano','Who was kidnapped with Equiano?','His sister','His father','His master','No one','They were separated, briefly reunited, and parted again for good.'],
['Equiano,authorship','To whose customs does Equiano compare those of his people?','The ancient Jews','The Romans','The Chinese','The English gentry','The comparison claimed dignity and a biblical past for Africans.'],
['Middle Passage,Atlantic slavery','When he first saw the slave ship and its crew, what did Equiano fear?','That the white men with red faces and long hair were going to eat him','That the ship would sink in port','That he would be taken to China','Nothing; he was eager to go','The horror of the hold and the deaths on the voyage follow.'],
['Middle Passage','On which Caribbean island did the ship land and the captives get sold?',{w:['barbados','barbadoes']},'He describes the "scramble" in which buyers rushed to seize the captives.'],
['Equiano,Atlantic slavery','What does Equiano say about slavery in his own homeland?','It existed, mainly of war captives, but was far milder than in the West Indies','It did not exist at all','It was crueller than in the West Indies','It was run by Europeans','The contrast sharpens his attack on Caribbean slavery.']]},

{id:'E2',t:'Chapters 3 to 6: Virginia, the navy and the West Indies',
q:[
['Equiano','Which name did Michael Henry Pascal give Equiano, a name he used all his life?',{w:['gustavus vassa','gustavus vasa','vassa','gustavus']},'He resisted it at first; he had been called Jacob in Virginia.'],
['Equiano','What was Michael Henry Pascal?','A lieutenant in the Royal Navy','A Quaker merchant','A Virginia planter','A Methodist preacher','Pascal bought him in Virginia and took him to England.'],
['Equiano,Seven Years\' War','Which war did Equiano see from British warships, including the siege of Louisbourg in 1758?',{w:['seven years war',"seven years' war",'the seven years war','french and indian war']},'He served Pascal at sea through much of the war.'],
['Equiano','Which American boy on board ship became Equiano\'s closest friend?',{w:['richard baker','baker','dick baker','dick']},'Baker taught him English and the ways of the ship.'],
['Equiano,religion and society','Equiano was baptized in 1759 at St Margaret\'s, Westminster, with help from whom?','The Guerin sisters, relatives of Pascal','Robert King','George Whitefield','Dr Charles Irving','Baptism did not make him free; he learned to read and write in these years.'],
['Equiano,Atlantic slavery','What did Pascal do in December 1762, instead of freeing him?','He sold him to a captain bound for the West Indies','He freed him and paid him his prize money','He sent him to school','He made him an officer','Equiano had expected his freedom and his share of prize money.'],
['Equiano','On which island was Equiano sold to Robert King?',{w:['montserrat']},'He arrived there in 1763.'],
['Equiano,Atlantic slavery','Who was Robert King?','A Quaker merchant from Philadelphia, who used Equiano as a clerk and sailor','A Royal Navy captain','A Barbados planter','A Methodist bishop','King treated him comparatively well, and Equiano saw the cruelty of West Indian slavery all around.']]},

{id:'E3',t:'Chapters 7 to 9: Freedom and voyages',
q:[
['Equiano,chronology','In what year did Equiano buy his freedom?',{n:1766},'Volume II opens with his manumission.'],
['Equiano','How many pounds did King set as the price of Equiano\'s freedom?',{n:40},'Forty pounds was what King had paid for him.'],
['Equiano,trade networks','How did Equiano raise the money for his freedom?','By small trading on his own account during voyages','By winning a lottery','By a gift from the king','By borrowing from Pascal','He started with three pence and traded glasses, fruit and other goods.'],
['Equiano,Atlantic slavery','What happened to Equiano as a free man in Savannah, Georgia?','He was still in danger of being seized and re-enslaved','He was elected to the town council','He was given land','He was treated as a white man','Freedom papers protected a Black man only as far as whites chose to respect them.'],
['Equiano','Which scientist, who had found a way to distil fresh water from sea water, employed Equiano in London and later on the Mosquito Shore?',{w:['charles irving','irving','dr irving','doctor irving','dr charles irving']},'Equiano worked with him on the apparatus aboard ship.'],
['Equiano,science and empire','In 1773 Equiano sailed with an expedition seeking a northern passage to India. Which ocean\'s ice trapped it?',{w:['arctic','the arctic','arctic ocean','the arctic ocean']},'The ships, under Constantine Phipps, were held in the ice for days near Spitsbergen.']]},

{id:'E4',t:'Chapters 10 to 12: Conversion, the Mosquito Shore and abolition',
q:[
['Equiano,religion and society','Equiano\'s spiritual search ended in conversion to...','evangelical Protestant Christianity, close to the Methodists','Islam','Catholicism','Quakerism','The conversion narrative frames the whole book.'],
['Equiano','What did Equiano do on the Mosquito Shore of Central America?','He worked as overseer of Dr Irving\'s plantation and dealt with the Miskito people','He led a slave revolt','He served as governor','He searched for gold','He chose the enslaved workers himself, a part of his life the book does not hide.'],
['Equiano,abolition','In what year was Equiano appointed commissary for the expedition to resettle poor Black Londoners in Sierra Leone?',{n:1786},'He was the first Black man to hold such a post for the British government.'],
['Equiano,abolition','Why was Equiano dismissed from the Sierra Leone expedition?','He protested fraud and mistreatment of the settlers','He refused to sail','He stole the supplies','He joined the French','He named the abuses he saw and was removed for it.'],
['Equiano,abolition,chronology','In what year was The Interesting Narrative first published?',{n:1789},'It ran through nine editions in his lifetime.'],
['Equiano,authorship','Why does the book\'s title stress that it was "written by himself"?','To show that an African could write, and to give it authority as abolitionist testimony','Because a law required it','To hide the publisher\'s name','To mark it as fiction','Subscribers\' names were printed at the front as further proof of its credit.'],
['Equiano,authorship','What did Vincent Carretta find in his research on Equiano?','His baptism record and a naval muster give his birthplace as South Carolina, raising doubts about his African childhood','That the book was written by Pascal','That Equiano never went to sea','That he died in Sierra Leone','Others reply that the records may be wrong and his African chapters match what is known of Igbo life.']]},

{id:'S1',t:'Introduction and chapter 1: What was known?',
q:[
['Scientific Revolution','Shapin\'s book opens: "There was no such thing as the Scientific Revolution, and..."','this is a book about it','it never happened','Newton invented it','we should stop studying it','A famous opening.'],
['Scientific Revolution,historiography','What does Shapin mean by that opening?','The period had no single, coherent event or essence, though its changes were real and worth studying','Nothing changed in the seventeenth century','Science began only in the nineteenth century','Historians invented the evidence','The term itself only became common in the twentieth century.'],
['Copernicus,chronology','In what year did Copernicus publish On the Revolutions of the Heavenly Spheres?',{n:1543},'The year of his death.'],
['Galileo,Scientific Revolution','What did Galileo\'s telescope show him in 1609–1610?','Moons around Jupiter, mountains on the Moon and the phases of Venus','The rings of Saturn clearly, and a new planet beyond it','Cells in a piece of cork','That the Earth is flat','He named Jupiter\'s moons after the Medici, his patrons.'],
['mechanical philosophy','How did the mechanical philosophy explain nature?','By the size, shape and motion of tiny particles of matter, as in a clockwork','By the souls of things','By the will of the stars','By the four elements seeking their natural places','Corpuscular theories replaced Aristotelian qualities and forms.'],
['mechanical philosophy','What does the distinction between primary and secondary qualities say?','Size, shape and motion really belong to bodies, while colour, taste and smell arise in the perceiver','All qualities are in the mind','All qualities are in the thing','Colour is more real than shape','Galileo, Descartes, Boyle and Locke drew it in different ways.'],
['mechanical philosophy','Which machine was the favourite metaphor for the mechanical universe?',{w:['clock','a clock','the clock','clockwork']},'Boyle compared the world to the great clock at Strasbourg.']]},

{id:'S2',t:'Chapter 2: How was it known?',
q:[
['experiment','Why was Aristotelian "experience" different from the new experiments?','It meant how things usually happen, not particular, contrived events','It used more instruments','It was based on mathematics','It was done only by priests','A contrived experiment showed what happens in one case under artificial conditions.'],
['experiment,Boyle','Whose air pump, built in 1659, became the model experiment of the new science?',{w:['robert boyle','boyle']},'Robert Hooke helped build it.'],
['Royal Society,experiment','What is the Royal Society\'s motto, Latin for "take nobody\'s word for it"?',{w:['nullius in verba']},'It rejected authority as a ground for belief, though Shapin shows how much it still rested on trust.'],
['Royal Society,chronology','In what year was the Royal Society founded?',{n:1660},'It received its royal charter in 1662.'],
['matters of fact,Royal Society','Why did the Royal Society record who witnessed experiments?','Matters of fact were made credible by the testimony of trustworthy, gentlemanly witnesses','To charge them a fee','To report them to the king','So that they could be blamed for failures','Shapin stresses the role of trust and social standing in making knowledge.'],
['experiment','With what did Francis Bacon\'s programme for natural knowledge begin?','Large collections of natural history: careful records of particulars','Pure deduction from first principles','Reading Aristotle','Astrology','Generalization was to come only after much careful collecting.'],
['mathematics','What role did mathematics play in the new natural philosophy?','It was used more and more to describe nature, though how it related to experiment was disputed','None at all','It replaced all observation','It was banned by the Royal Society','Galileo wrote that the book of nature is written in the language of mathematics.']]},

{id:'S3',t:'Chapter 3: What was the knowledge for?',
q:[
['Reformation,printing,religion and empire','Luther\'s protest spread further than earlier ones partly because of...','the printing press','the telegraph','the Pope\'s support','universal literacy','Pamphlets reached a wide public. Protection from German princes mattered as well.'],
['Westphalia,state formation','The Peace of Westphalia (1648) ended...','the Thirty Years\' War','the Hundred Years\' War','the Seven Years\' War','the Napoleonic Wars','It is often cited as the start of the sovereign state system, though historians think that is overstated.'],
['natural theology,religion and society','How did natural philosophers such as Boyle present the study of nature?','As a form of worship that revealed God\'s design: natural theology','As a replacement for religion','As a purely commercial activity','As a form of magic','Boyle\'s will founded lectures defending Christianity.'],
['science and the state','What was Francis Bacon\'s claim about knowledge and power?','Human knowledge and human power meet in one: understanding nature lets us command it','Knowledge is useless','Power should never use knowledge','Only kings may have knowledge','The promise of useful knowledge was how the new science sought support.'],
['Newton,chronology','In what year was Newton\'s Principia published?',{n:1687},'Its full title is Philosophiae Naturalis Principia Mathematica.'],
['Boyle,experiment','Why did Thomas Hobbes attack Boyle\'s experimental programme?','He held that experiments could not give certain knowledge, and that disputes needed a sovereign\'s settlement','He thought experiments were too cheap','He wanted the Church to run them','He opposed all mathematics','In the aftermath of civil war, how to end disputes was a political question.'],
['science and the state','Why did governments sponsor bodies such as the Paris Academy of Sciences (1666)?','They hoped useful knowledge would strengthen the state: in navigation, trade and war','To keep scientists out of politics','To abolish the universities','To train priests','Louis XIV\'s minister Colbert founded the Academy.']]});

const FIN={pick:20,q:[
['Atlantic slavery,malaria','What do Equiano\'s narrative and Mann\'s "Evil air" both show?','How Atlantic slavery tied Africa, the Caribbean, North America and Britain together','That slavery was confined to Africa','That disease played no part in slavery','That slavery ended in 1700','Equiano moved through every corner of the system; Mann explains why it settled where it did.'],
['silver trade,Manila galleons,chronology','How many years passed between the discovery of Potosí and the founding of Manila?',{n:26},'1545 to 1571: Potosí\'s silver then had a direct route to China.'],
['rubber,science and the state','The transfer of rubber seeds through Kew Gardens is an example of what?','Science serving imperial power, as Bacon and the royal academies had promised','Science opposing empire','Free trade between equals','A purely private hobby','Botanical gardens were tools of empire.'],
['matters of fact,authorship','What do Equiano\'s "written by himself" and the Royal Society\'s witnesses have in common?','Each sought credibility through testimony and the trustworthiness of the witness','Both were anonymous','Both rejected all testimony','Both were works of fiction','Who could be believed was a social question in both cases.'],
['Westphalia,chronology','How many years separate Columbus\'s first voyage from the Peace of Westphalia?',{n:156},'1492 to 1648.'],
['guano,silver trade','What do China\'s demand for silver and Europe\'s demand for Peruvian guano both show?','A commodity\'s value depended on distant markets in a global economy','Trade was confined to neighbouring countries','Prices never changed','Both were worthless','Mann\'s world economy rested on such long-distance links.'],
['potato,Columbian exchange','How does the potato show both sides of the Columbian exchange?','It fed population growth in Europe, and its genetic uniformity made the famine possible','It was never eaten in Europe','It caused the Black Death','It came from Europe to America','Mann tells both halves of the story.'],
['disease,Atlantic slavery','Disease decided the fate of the Americas\' Indigenous peoples. What else did it shape, in Mann\'s account?','Where plantation slavery was most profitable','Nothing else','The rise of the Royal Society','The Reformation','Malaria and yellow fever favoured people with some resistance.']]};

course('emo',{chs:{M:'Mann, 1493',E:'Equiano, The Interesting Narrative',S:'Shapin, The Scientific Revolution'},secs:SECS,fin:FIN});}
