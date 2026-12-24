// Age of revolutions, by the sections of OpenStax World History Volume 2 on the revolutions (chapter 7, sections 7.1,
// 7.3 and 7.4, and chapter 8, with OpenStax's own section numbers), William Doyle, The French Revolution: A Very
// Short Introduction (2nd edition, 2019) by chapter (D1 to D6), and C. L. R. James, The Black Jacobins by chapter
// groups (J1 is the prologue and chapters I to III; J4 chapters XI to XIII and the appendix).
// A history course: multiple choice with some typed names and dates, and a final that draws quiz questions across
// the sections plus its own synthesis questions.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
SECS.push(
{id:'7.1',t:'The Enlightenment',
q:[
['Enlightenment,social contract','Jefferson\'s "life, liberty and the pursuit of happiness" most clearly echoes...','Locke','Hobbes','Hegel','Machiavelli','Locke had life, liberty and estate, and a right to resist a government that breaks its trust.'],
['Enlightenment,reasoning','What is deductive reasoning?','Starting from a general principle and applying it to reach specific conclusions','Gathering many observations to reach a generalization','Reasoning from authority alone','Guessing','Inductive reasoning goes the other way, from particular cases to a general rule.'],
['Enlightenment,reasoning','What does empiricism hold?','That all knowledge comes from sense experience','That knowledge is innate','That only mathematics is knowledge','That nothing can be known','Locke\'s mind as a blank slate is the classic statement.'],
['social contract,popular sovereignty','Which philosopher wrote The Social Contract (1762), with its idea of the "general will"?',{w:['rousseau','jean-jacques rousseau','jean jacques rousseau']},'For Rousseau a state is legitimate only when it expresses the general will of its people.'],
['Enlightenment','An absolute ruler guided by Enlightenment ideas, such as Frederick II of Prussia, is called an enlightened what?',{w:['despot','enlightened despot','absolutist','absolute monarch']},'Catherine II of Russia and Joseph II of Austria are other examples.'],
['Enlightenment,separation of powers','Who wrote The Spirit of the Laws (1748), arguing for the separation of powers?',{w:['montesquieu','baron de montesquieu','charles de montesquieu']},'The framers of the US Constitution drew heavily on him.'],
['Enlightenment,Atlantic slavery','What limit of the Enlightenment does OpenStax stress?','It reached only a small elite, and it coexisted with slavery and colonialism','It had no effect on politics','It was confined to Asia','It opposed all reason','Its principles were turned against slavery by others, above all in Haiti.']]},

{id:'7.3',t:'Revolutions: America, France and Haiti',
q:[
['American Revolution,chronology','In what year did Parliament pass the Stamp Act, taxing printed matter in the American colonies?',{n:1765},'"No taxation without representation" answered it.'],
['American Revolution,causation','What was the Proclamation Line of 1763?','A boundary limiting colonial settlement west of the Appalachians','The border between Canada and the colonies','A tax on tea','A line of forts along the coast','After the Seven Years\' War, Britain tried to tighten control and cut costs, angering colonists.'],
['Haitian Revolution','What French term names the free people of color of Saint-Domingue?',{w:['gens de couleur libres','gens de couleur','affranchis']},'Many owned property and slaves, yet were denied equal rights with whites.'],
['natural rights,American Revolution','Which idea did the American, French and Haitian revolutions all draw on?','Natural rights','The divine right of kings','Mercantilism','Feudal privilege','The Haitian Revolution applied it to enslaved people.'],
['American Revolution,Atlantic slavery','What did the American Revolution leave in place?','Slavery','The British monarchy\'s rule','The Proclamation Line','The Stamp Act','The new republic\'s founding documents spoke of equality while protecting slaveholding.'],
['Haitian Revolution,chronology','In what year did France force Haiti to agree to an indemnity in return for recognizing its independence?',{n:1825},'The debt burdened Haiti for more than a century.'],
['Haitian Revolution','Which syncretic religion, blending Catholic and West African practice, is associated with Haiti?',{w:['vodou','voodoo','vodun','vaudou']},'A Vodou ceremony is traditionally said to have launched the 1791 revolt.']]},

{id:'7.4',t:'Nationalism, liberalism, conservatism and the political order',
q:[
['nationalism,French Revolution','Napoleon\'s conquests encouraged nationalism in Germany and Spain mainly by...','provoking resistance to French rule','teaching nationalist theory in schools','uniting Europe by consent','abolishing monarchy everywhere','Occupation gave people a common enemy and a common experience.'],
['Congress of Vienna','Which Austrian statesman led the Congress of Vienna (1814–1815)?',{w:['metternich','klemens von metternich','clemens von metternich','prince metternich']},'He worked for a stable balance of power and against revolution.'],
['Congress of Vienna,conservatism','What did the Congress of Vienna aim to do?','Restore legitimate monarchs and a balance of power in Europe','Spread the French Revolution','Unify Italy','Abolish slavery worldwide','Britain, Russia, Prussia and Austria led it.'],
['liberalism','What did liberalism support?','Free expression, civil rights, private property and representative government','Absolute monarchy','The abolition of private property','Rule by the Church','Religious tolerance and equality before the law outlasted the reaction.'],
['conservatism','How does OpenStax define conservatism?','A political outlook favouring obedience to authority, with religion central to social order','Support for revolution','Support for free trade above all','A movement to abolish monarchy','It arose against the freedoms of the eighteenth-century revolutions.'],
['nationalism','What is the Italian unification called?',{w:['risorgimento','the risorgimento']},'Italy was unified under a monarchy by 1861.'],
['nationalism,Congress of Vienna','How many states were in the German Confederation set up in 1815?',{n:39},'It replaced the Holy Roman Empire, which Napoleon had ended in 1806.'],
['conservatism,French Revolution','Whose Reflections on the Revolution in France (1790) founded modern conservatism?',{w:['edmund burke','burke']},'Burke defended inherited institutions against plans drawn from abstract reason.']]},

{id:'D1',t:'Echoes',
q:[
['legacy of the Revolution','Where do the political terms "left" and "right" come from?','Where deputies sat in the French revolutionary assembly','The two sides of a battlefield','The order of names on a ballot','Roman law','Supporters of the king\'s veto sat on the president\'s right in 1789.'],
['legacy of the Revolution','Which system, still used worldwide, did revolutionary France create?','The metric system','The Gregorian calendar','The Julian calendar','The imperial system of units','The revolutionary calendar did not last; the metre did.'],
['legacy of the Revolution,chronology','In what year did France celebrate the bicentenary of the Revolution?',{n:1989},'The same year saw the fall of communism in eastern Europe.'],
['legacy of the Revolution','Which anthem, first sung by volunteers from Marseille in 1792, became France\'s national anthem?',{w:['la marseillaise','marseillaise']},'It was written at Strasbourg as a war song for the Army of the Rhine.'],
['legacy of the Revolution','France\'s national holiday marks the fall of the Bastille. Give its day and month.',{w:['14 july','july 14','14th july','july 14th','fourteenth of july','the fourteenth of july','14 juillet','quatorze juillet']},'The Bastille fell on 14 July 1789.'],
['legacy of the Revolution','Why does the French Revolution still "echo" so widely?','It gave the modern world much of its political language: rights, nation, left and right, and the idea of revolution itself','It was the first war in history','It created the first parliament','It ended monarchy everywhere','Later revolutionaries, from 1848 to 1917, saw themselves through it.']]},

{id:'D2',t:'Why it happened',
q:[
['French Revolution,causation','The immediate reason Louis XVI called the Estates-General was...','the crown\'s approaching bankruptcy','the army\'s defeat by Prussia the year before','the publication of Rousseau','a peasant army','Supporting the American Revolution had added to the debt.'],
['French Revolution,chronology','In what year did the French crown, in effect bankrupt, suspend payments and agree to call the Estates-General?',{n:1788},'In August 1788 the treasury suspended payments and the Estates-General was set for May 1789.'],
['French Revolution,causation','Which controller-general of finances called an Assembly of Notables in 1787 to approve new taxes?',{w:['calonne','de calonne','charles alexandre de calonne']},'The notables refused, and the crisis widened.'],
['historiography,French Revolution','How did the Marxist interpretation (Lefebvre, Soboul) see the Revolution?','As a bourgeois revolution that overthrew feudalism and the aristocracy','As a plot by foreign powers','As a religious war','As an accident with no causes','This was the orthodox view until the 1950s.'],
['historiography,French Revolution','What did revisionists such as Alfred Cobban reply to the Marxist view?','The revolutionaries were mostly lawyers and officials, not capitalists, and nobles and bourgeois were not clearly opposed classes','The Revolution never happened','The peasants caused nothing','The king planned the Revolution','Revisionists looked instead to politics and the crisis of the state.'],
['French Revolution,chronology','When had the Estates-General last met before 1789?',{n:1614},'No one alive knew how it should work, which made its form a fierce question.'],
['French Revolution,causation','Why did French support for the American Revolution matter so much?','It was paid for by borrowing, which deepened the crown\'s debt','It brought American troops to Paris','It ended French trade','It was paid for by a new tax on the nobility','Interest on the debt took a large share of revenue by the late 1780s.']]},

{id:'D3',t:'How it happened',
q:[
['French Revolution','What did the Third Estate do on 17 June 1789?','It declared itself the National Assembly','It stormed the Bastille','It executed the king','It dissolved itself','Three days later its members swore the Tennis Court Oath.'],
['French Revolution,chronology','In what year did Louis XVI\'s flight to Varennes fail?',{n:1791},'The flight destroyed trust in a constitutional monarchy.'],
['French Revolution,chronology','In what year was Louis XVI executed?',{n:1793},'He was guillotined on 21 January 1793.'],
['the Terror','Which body directed the Reign of Terror?','The Committee of Public Safety','The Directory','The Estates-General','The Senate','It governed France from 1793 to 1794.'],
['the Terror','Which Jacobin leader of the Committee was overthrown on 9 Thermidor (July 1794)?',{w:['robespierre','maximilien robespierre']},'He was guillotined the next day, and the Terror wound down.'],
['French Revolution','What was the Directory?','A five-member executive that governed France from 1795 until Bonaparte\'s coup in 1799','The committee that ran the Terror','The king\'s council','The first National Assembly','It faced coups from left and right.'],
['Napoleon,French Revolution','By the coup of which revolutionary month did Bonaparte take power in November 1799?',{w:['brumaire','18 brumaire','eighteenth brumaire','the 18th brumaire']},'He became First Consul.'],
['French Revolution,war','Against which power did France declare war in April 1792?','Austria','Britain','Spain','Russia','War radicalized the Revolution and helped bring down the monarchy.']]},

{id:'D4',t:'What it ended',
q:[
['old regime','What did the Assembly do on the night of 4 August 1789?','It abolished feudal privileges, tithes and the sale of offices','It declared war on Austria','It restored the king\'s powers','It founded the Republic','Deputies renounced privilege after privilege in one night.'],
['old regime','What was venality of office?','The buying and selling of government and judicial posts, which often carried nobility','The bribery of voters','A tax on wine','The king\'s right to appoint bishops','The Revolution abolished it; Doyle is a historian of the system.'],
['Church and Revolution','What did the Civil Constitution of the Clergy (1790) do?','It made priests elected state officials and required them to swear an oath, which split the Church','It made Catholicism the only religion','It abolished Christianity','It gave the pope control of France','About half the parish clergy refused the oath.'],
['old regime','Which institutions did the Revolution sweep away?','The old provinces and parlements, replaced by departments and new courts','The French language','The army','Paris','The new map was meant to be uniform and rational.'],
['old regime','Into how many departments was France divided in 1790?',{n:83},'Each was small enough to reach its capital in a day\'s ride.'],
['old regime,chronology','In what year was the monarchy abolished and the Republic proclaimed?',{n:1792},'After the overthrow of 10 August 1792, the new Convention proclaimed the Republic in September.'],
['old regime,chronology','In what year did the Assembly abolish hereditary nobility?',{n:1790},'Titles and coats of arms were abolished in June 1790.']]},

{id:'D5',t:'What it started',
q:[
['the Terror,war','What was the levée en masse of 1793?','A call-up of the nation\'s young men for the war','A tax on grain','A purge of the clergy','A peace treaty','Mass conscription changed European warfare.'],
['Napoleon,legacy of the Revolution','In what year did Napoleon issue the Civil Code?',{n:1804},'It kept equality before the law while strengthening fathers and property.'],
['counter-revolution','What was the revolt in the Vendée (1793)?','A Catholic and royalist rising in western France, crushed with mass killing','A rising of Paris workers for higher wages','A slave revolt','A mutiny in the navy','The war in the west was the bloodiest episode of the Revolution in France itself.'],
['popular sovereignty,legacy of the Revolution','Where did the Declaration of the Rights of Man and of the Citizen (1789) place sovereignty?','In the nation','In the king','In the Church','In the nobility','"The principle of all sovereignty resides essentially in the nation."'],
['Atlantic slavery,Napoleon','France abolished slavery in its colonies in 1794. What happened next?','Napoleon restored it in 1802','It was never restored','Haiti restored it','The pope restored it','The restoration helped turn Saint-Domingue\'s war into a war of independence.'],
['legacy of the Revolution','What new idea did the French Revolution start, which later revolutionaries took up?','That a people can remake its state and society by its own will, and that this is what a revolution is','That kings rule by divine right','That trade should be forbidden','That history never changes','Before 1789 "revolution" usually meant a turn of fortune, or a return.']]},

{id:'D6',t:'Where it stands',
q:[
['historiography','Which French historian declared in 1978 that "the French Revolution is over"?',{w:['furet','francois furet','françois furet']},'His Penser la Révolution française challenged the Marxist account.'],
['historiography','Toward what did François Furet shift the debate?','The Revolution\'s political culture and language, rather than class','The weather of 1788','The biographies of the generals','Economic statistics alone','He read the Terror as following from revolutionary ideas of sovereignty.'],
['historiography,Haitian Revolution','In what wider setting have recent historians increasingly placed the French Revolution?','An Atlantic and global one, including the Haitian Revolution','A purely Parisian one','A purely religious one','The history of ancient Rome','The colonies were at the heart of France\'s economy.'],
['historiography','Who wrote the classic Marxist account The Coming of the French Revolution (1939)?',{w:['lefebvre','georges lefebvre']},'Published for the 150th anniversary.'],
['historiography,old regime','What did Tocqueville argue in The Old Regime and the Revolution (1856)?','The Revolution continued the monarchy\'s centralization of power rather than breaking with it','The Revolution changed nothing','The Revolution was caused by the Haitian revolt','The old regime had no government','The continuity he saw is still debated.']]},

{id:'J1',t:'The prologue and chapters I to III: The colony before the revolution',
q:[
['Haitian Revolution,Atlantic slavery','The Haitian Revolution is distinctive because...','enslaved people overthrew slavery and founded an independent state','it was supported from the start by Spain, Britain and the United States','it was entirely peaceful','it restored French rule','France then demanded a crushing indemnity in 1825.'],
['Saint-Domingue','James\'s preface says that in 1789 San Domingo supplied what share of France\'s overseas trade? Give it as a fraction.',{n:2/3,show:'2/3'},'It was also the greatest single market for the European slave trade.'],
['Saint-Domingue,Atlantic slavery','On the labour of how many enslaved people, in James\'s words, did the colony\'s whole structure rest?','Half a million','Fifty thousand','Five million','Ten thousand','Whites and free people of colour numbered only some tens of thousands each.'],
['Saint-Domingue','What were the colony\'s poor whites (overseers, artisans, clerks) called?',{w:['petits blancs','petit blancs','small whites']},'The big whites were the planters and rich merchants.'],
['resistance to slavery','Who was François Mackandal?','A maroon leader who planned to poison the whites and was executed in 1758','A French governor','A mulatto deputy in Paris','A British admiral','Poison was one of the weapons of the enslaved.'],
['free people of color,Haitian Revolution','Which free man of colour came back from Paris in 1790, rose in revolt for the rights of free people of colour, and was broken on the wheel?',{w:['oge','ogé','vincent oge','vincent ogé']},'His execution in 1791 pushed the Assembly in Paris to debate the colonial question.'],
['Toussaint Louverture,Enlightenment','Which writer\'s call for a "courageous chief" to lead the enslaved does James say Toussaint read?',{w:['raynal','abbe raynal','abbé raynal','guillaume raynal']},'Raynal\'s History of the Two Indies foretold a Black avenger.'],
['Saint-Domingue','What was the "Exclusive"?','France\'s rule that the colony trade only with France','A club of planters','A slave market','A royal regiment','The planters resented it as much as any royal tax.']]},

{id:'J2',t:'Chapters IV to VI: The masses begin, and the rise of Toussaint',
q:[
['Haitian Revolution,chronology','In what year did the great slave revolt begin in the North Plain?',{n:1791},'It began on the night of 22 August 1791.'],
['Haitian Revolution','Which leader and Vodou priest led the ceremony at Bois Caïman and the first rising?',{w:['boukman','dutty boukman','boukman dutty']},'He was killed in November 1791.'],
['Haitian Revolution,Atlantic slavery','Which French commissioner proclaimed freedom for the slaves of the North in August 1793?',{w:['sonthonax','leger felicite sonthonax','léger-félicité sonthonax']},'He needed the ex-slaves to fight Spain and Britain.'],
['Atlantic slavery,French Revolution,chronology','In what year did the Convention in Paris abolish slavery in all French colonies?',{n:1794},'The decree of 16 Pluviôse, Year II: 4 February 1794.'],
['French Revolution,Haitian Revolution','Why does James say the "Paris masses complete" the abolition?','The radical sans-culottes and the Jacobins pushed the Convention to end slavery','The king freed the slaves','The planters asked for it','Britain forced it on France','James ties the two revolutions together: each drove the other.'],
['Toussaint Louverture','Who did Toussaint fight for before 1794?','The Spanish, before he switched to the French Republic after abolition','The British all along','The French planters','Napoleon','His switch turned the war in the colony.'],
['Toussaint Louverture','How does James present Toussaint\'s rise?','As a leader formed by the revolution, whose genius was to build the masses into a disciplined army','As a puppet of France','As a planter defending slavery','As a foreign invader','James weighs individual genius against the movement of the masses.']]},

{id:'J3',t:'Chapters VII to X: Mulattoes, slave-owners, the British, and Toussaint in power',
q:[
['Toussaint Louverture,free people of color','In 1796 Toussaint rescued Governor Laveaux from a coup by whom?','Mulatto officers led by Villatte','British marines','Spanish troops','Enslaved rebels','Laveaux made Toussaint lieutenant-governor.'],
['British in Saint-Domingue','Why did the British invade Saint-Domingue in 1793?','Planters invited them in, hoping to save slavery, and Britain hoped to take France\'s richest colony','To free the slaves','To help Toussaint','To protect the Spanish','The white slave-owners again: James\'s chapter title.'],
['British in Saint-Domingue,chronology','In what year did the British evacuate Saint-Domingue?',{n:1798},'Toussaint negotiated directly with the British commander, Maitland.'],
['British in Saint-Domingue,disease','What killed most of the British soldiers there?','Yellow fever and other disease','Toussaint\'s artillery alone','Starvation at sea','The Spanish','Britain lost tens of thousands of men in the Caribbean in these years.'],
['free people of color,Toussaint Louverture','Which mulatto general fought Toussaint in the civil war in the south (1799–1800)?',{w:['rigaud','andre rigaud','andré rigaud']},'Toussaint\'s victory left him master of the colony.'],
['Toussaint Louverture','Which French agent did Toussaint drive out in 1798?',{w:['hedouville','hédouville']},'James\'s chapter title: Toussaint seizes the power.']]},

{id:'J4',t:'Chapters XI to XIII and the appendix: The Black Consul and the war of independence',
q:[
['Toussaint Louverture,chronology','In what year did Toussaint issue a constitution naming himself governor for life?',{n:1801},'It kept nominal loyalty to France while giving France no real power.'],
['Toussaint Louverture','Why does James see the execution of Moïse (1801) as a turning point?','Toussaint shot his popular nephew for siding with the labourers, and so lost touch with the masses','Moïse was a French spy','It ended the war with Britain','It freed the slaves','Toussaint kept the plantations working under hard discipline; the masses could not follow his reasoning.'],
['Napoleon,Haitian Revolution','Who commanded Napoleon\'s expedition of 1802 to restore French rule?',{w:['leclerc','charles leclerc','general leclerc']},'Leclerc, Napoleon\'s brother-in-law, died of yellow fever in November 1802.'],
['Toussaint Louverture','In which French fortress, in the Jura mountains, did Toussaint die in 1803?',{w:['fort de joux','joux','fort-de-joux']},'He was seized by a trick in June 1802 and shipped to France.'],
['Haitian Revolution','Who led the final war and declared Haitian independence?',{w:['dessalines','jean-jacques dessalines','jean jacques dessalines']},'Dessalines tore the white out of the French tricolour to make the flag.'],
['Haitian Revolution,chronology','In what year did Haiti declare its independence?',{n:1804},'On 1 January 1804, at Gonaïves.'],
['Haitian Revolution,Atlantic slavery','What turned the Black army decisively against the French in late 1802?','News that France had restored slavery in Guadeloupe','A British invasion','Toussaint\'s return','A new constitution','Once it was clear what the French intended, the colonial generals deserted them.'],
['Haitian Revolution,historiography','What does James argue in his 1963 appendix, "From Toussaint L\'Ouverture to Fidel Castro"?','That the West Indies must find their national identity in their own history','That the West Indies should rejoin France','That revolution in the Caribbean is over','That Haiti\'s revolution failed','He wrote it for the new edition, in the era of Caribbean independence.']]},

{id:'8.1',t:'Revolution for whom?',
q:[
['creoles,Latin American independence','Who were the creoles of Spanish America?','American-born people of European descent','Spanish-born officials','Indigenous nobles','Africans born in America','Educated creoles read the Enlightenment and resented Spanish restrictions.'],
['creoles','What were the Spanish-born officials who held the top colonial posts called?',{w:['peninsulares','peninsular']},'Creoles resented their power.'],
['Latin American independence,Napoleon','What gave the creoles their chance in 1808?','Napoleon\'s overthrow of the Spanish king, which left local juntas governing in the king\'s name','A Spanish victory over Britain','The death of Bolívar','The Haitian invasion of Mexico','Self-government in the juntas showed that independence was possible.'],
['Latin American independence,liberalism','In what year did the Spanish Cortes, meeting at Cádiz, produce its short-lived liberal constitution?',{n:1812},'Fernando VII abolished it when he returned in 1814.'],
['creoles,Haitian Revolution','Why were creole elites cautious about revolution?','They feared revolts by Indigenous, enslaved and mixed-race people, as in Haiti','They had no grievances','They wanted Spain to rule forever','They were all royalists','Revolution for whom? was the question.'],
['Latin American independence','What were the local self-governing councils formed in 1808–1810 called?',{w:['juntas','junta']},'They claimed to rule for the captive king.']]},

{id:'8.2',t:'Spanish North America',
q:[
['Mexican independence','Which priest launched the Grito de Dolores, the first call to revolt in Mexico?',{w:['hidalgo','miguel hidalgo','miguel hidalgo y costilla']},'He led a mostly Indigenous and mestizo army.'],
['Mexican independence,chronology','In what year was the Grito de Dolores?',{n:1810},'16 September 1810, now Mexico\'s independence day.'],
['Mexican independence','Which priest succeeded Hidalgo and called for social equality?',{w:['morelos','jose maria morelos','josé maría morelos']},'He was captured and executed in 1815.'],
['Mexican independence,creoles','Why did Mexican creoles back independence in 1821?','Spain had adopted liberal reforms that threatened their privileges and the Church','Hidalgo had won','Britain had invaded','Spain had freed all slaves in Mexico','Independence came as a conservative move.'],
['Mexican independence','Which plan of 1821 declared Mexican independence with three guarantees?',{w:['plan de iguala','plan of iguala','iguala']},'Religion, independence and union (equality) were the guarantees.'],
['Mexican independence','Who became Mexico\'s first emperor in 1822?',{w:['iturbide','agustin de iturbide','agustín de iturbide']},'He abdicated in 1823 and Mexico became a republic.'],
['Mexican independence','Who was Vicente Guerrero?','The leader of Indigenous and mixed-race rebels, who allied with Iturbide','A Spanish viceroy','A creole bishop','The first president of Peru','Together they formed the Army of the Three Guarantees.']]},

{id:'8.3',t:'Spanish South America',
q:[
['Bolívar','Who led the patriots in Venezuela and liberated the lands that became Gran Colombia?',{w:['bolivar','bolívar','simon bolivar','simón bolívar']},'He is remembered as the Liberator.'],
['Bolívar,Haitian Revolution','What did Haiti\'s president Pétion ask of Bolívar in return for help?','A promise to abolish slavery','Half of Venezuela','Payment in gold','A military alliance against France','Haiti gave him refuge, ships and arms.'],
['Bolívar','What were Bolívar\'s mixed-race cowboys of the plains, his key cavalry, called?',{w:['llaneros','llanero']},'They had first fought for the royalists.'],
['San Martín','Who crossed the Andes in 1817 to free Chile?',{w:['san martin','san martín','jose de san martin','josé de san martín']},'He fought alongside Bernardo O\'Higgins.'],
['Bolívar','Which countries formed Gran Colombia?','Venezuela, Colombia and Ecuador, with Panama','Peru, Bolivia and Chile','Mexico and Central America','Argentina, Uruguay and Paraguay','It broke apart in 1830.'],
['Latin American independence,chronology','In what year did the provinces of the Río de la Plata declare independence?',{n:1816},'At the Congress of Tucumán.'],
['Latin American independence','Which country was the last royalist stronghold in South America?',{w:['peru']},'Bolívar and San Martín both advanced into Peru.']]},

{id:'8.4',t:'Portuguese South America',
q:[
['Brazilian independence,Napoleon','What did the Portuguese royal family do in 1807–1808?','It fled to Brazil ahead of a French invasion','It surrendered to Napoleon','It moved to London','It abdicated','The British navy escorted the fleet.'],
['Brazilian independence','Which Brazilian city became the seat of the Portuguese monarchy?',{w:['rio de janeiro','rio']},'João VI ruled the empire from there until 1821.'],
['Brazilian independence','Who declared Brazil independent on 7 September 1822?',{w:['pedro i','pedro','dom pedro','dom pedro i','pedro 1']},'He refused the Portuguese Cortes\' order to return to Europe.'],
['Brazilian independence','What power did the emperor hold under Brazil\'s 1824 constitution?','A "moderating power" over the other branches','None','Only command of the army','Only the power to declare war','Most power stayed with the emperor.'],
['Brazilian independence,chronology','In what year did Pedro I abdicate in favour of his son?',{n:1831},'Pedro II was five years old.'],
['Brazilian independence,Atlantic slavery','How did Brazil\'s independence differ from that of Spanish America?','It came under a monarchy with relatively little fighting, and kept slavery and the country\'s unity','It was the bloodiest of all','It made Brazil a republic at once','It abolished slavery at once','Brazil abolished slavery only in 1888.'],
['Brazilian independence','Which British admiral commanded Brazil\'s navy against Portugal?',{w:['cochrane','thomas cochrane','lord cochrane']},'He had already commanded Chile\'s navy.']]});

const FIN={pick:25,q:[
['Haitian Revolution,chronology','How many years separate the Declaration of the Rights of Man and of the Citizen from Haiti\'s declaration of independence?',{n:15},'1789 to 1804.'],
['Haitian Revolution,French Revolution','What links the revolutions in France and Saint-Domingue, in James\'s account?','The fight over whom the rights of man applied to: events in Paris and in the colony drove each other on','Nothing: they were unconnected','Both were led by Napoleon','Both restored monarchy','The colonial question divided every assembly in Paris.'],
['natural rights,Haitian Revolution','Which revolution applied "the rights of man" most fully to everyone?','The Haitian','The American','The Mexican of 1821','The Brazilian','It abolished slavery and the colour bar alike.'],
['Haitian Revolution,Latin American independence','What do Bolívar\'s debt to Pétion and the creoles\' fear of Haiti together show?','Haiti shaped Latin American independence both as a model and as a warning','Haiti had no influence','Haiti opposed all independence movements','Latin America ignored Haiti','Pétion\'s help came with a condition: abolition.'],
['French Revolution,causation,American Revolution','Which statement about the role of war debts is right?','Britain\'s debts after 1763 led to new colonial taxes, and France\'s debts from the American war led to bankruptcy','War debts played no role in either','Only Spain had war debts','The debts were paid off before 1789','Fiscal crisis caused by war turned grievances into revolutions.'],
['Napoleon,Latin American independence','Which is true of Napoleon\'s part in these revolutions?','He restored slavery, failed to retake Haiti, and his invasion of Spain opened the way to Spanish American independence','He freed the slaves of Haiti','He led the revolt in Mexico','He opposed the Congress of Vienna\'s aims and attended it','His actions touched every revolution in the module.'],
['Mexican independence,Brazilian independence','What did Mexico and Brazil have in common in 1821–1822?','Both began independence under an emperor','Both became republics at once','Both abolished slavery at once','Both were conquered by Britain','Iturbide in Mexico and Pedro I in Brazil.'],
['conservatism,Congress of Vienna','How did Burke and the Vienna settlement answer the Revolution?','By defending inherited institutions and restoring legitimate monarchs','By spreading revolution','By abolishing monarchy','By uniting Germany at once','Conservatism was born as an answer to 1789.']]};

course('rev',{chs:{7:'OpenStax: revolutions in Europe and North America',D:'Doyle, The French Revolution',J:'James, The Black Jacobins',8:'OpenStax: revolutions in Latin America'},secs:SECS,fin:FIN});}
