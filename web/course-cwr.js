// Cold War and after, by chapter groups of Odd Arne Westad, The Cold War: A World History (W1 ... W5: the
// introduction "World Making" and chapters 1–4, 5–9, 10–13, 14–18, 19–22 with "The World the Cold War Made"),
// chapter 1 of Frantz Fanon, The Wretched of the Earth (F1), and the four parts of Tony Judt, Postwar (J1 ... J4;
// the epilogue folded into J4). A history course: multiple choice with some typed names and dates, and a final that
// draws 20 quiz questions across the sections plus its own synthesis questions.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// ---- Westad ----
SECS.push(
{id:'W1',t:'World making; chapters 1–4 (Starting points to Reconstructions)',
q:[
['Cold War,containment','"Containment" meant...','limiting the spread of Soviet influence','rolling back Soviet power in Eastern Europe by force','keeping nuclear weapons secret','reducing trade with Europe','George Kennan set out the idea, and Truman\'s policy militarised it.'],
['Cold War,ideology','Where does Westad find the roots of the Cold War?','in the decades around 1900, when the United States and Russia became expanding powers and capitalism and its socialist critics split the world','in 1945 alone','in the Middle Ages','in the 1980s','The ideological conflict is older than the superpower confrontation.'],
['Cold War,ideology','How does Westad define the Cold War?','as a confrontation between capitalism and socialism, fought above all by the United States and the Soviet Union, roughly from 1945 to 1991','as a war between Britain and Germany','as a purely military contest with no ideas involved','as a quarrel between China and Japan','A systemic conflict, global in reach.'],
['containment,Cold War','What is Kennan\'s February 1946 dispatch from Moscow called?',{w:['the long telegram','long telegram']},'The Long Telegram argued that Soviet power could be contained by patient firmness.'],
['Marshall Plan,Cold War','In what year did George Marshall announce the plan for European recovery that bears his name?',{n:1947,tol:0},'June 1947, at Harvard. Aid flowed from 1948.'],
['Cold War,Eastern Europe','In which country did the communists seize full power in February 1948, a shock that sped the Marshall Plan through Congress?',{w:['czechoslovakia']},'The Prague coup of February 1948.'],
['Berlin,Cold War','What happened in the Berlin crisis of 1948–49?','the Soviets blockaded West Berlin and the Western allies supplied it by air until the blockade was lifted','the Berlin Wall was built','the Western allies left Berlin','Berlin became the capital of a united Germany','The airlift lasted from June 1948 to May 1949.'],
['NATO,Cold War','In what year was NATO founded?',{n:1949,tol:0},'April 1949.']]},

{id:'W2',t:'Chapters 5–9 (New Asia to China\'s Scourge)',
q:[
['decolonization,partition','The 1947 partition of British India led to...','mass migration and killing on a very large scale','a peaceful exchange of population agreed by both governments','immediate union with China','the end of the British monarchy','Around 15 million people were displaced, with deaths estimated from several hundred thousand to two million.'],
['Chinese revolution','Who proclaimed the People\'s Republic of China on 1 October 1949? Give the surname.',{w:['mao','mao zedong','mao tse-tung','mao tse tung','mao tsetung']},'Mao Zedong, in Beijing.'],
['Korean War','Along which parallel was Korea divided in 1945? Give the number.',{n:38,tol:0},'The 38th parallel, where the armistice line of 1953 also roughly lies.'],
['Korean War,Cold War','What was the course of the Korean War?','North Korea invaded in June 1950 with Stalin\'s approval; China entered in late 1950; an armistice was signed in July 1953','South Korea invaded the North and won in 1951','the war was fought only at sea','the United States did not take part','The armistice left Korea divided near where it had been.'],
['de-Stalinization,Eastern Europe','What did Khrushchev\'s "secret speech" of February 1956 do?','denounced Stalin\'s crimes and his cult of personality','praised Stalin as a genius','declared war on China','abolished the Communist Party','It shook communists everywhere and helped set off the crises in Poland and Hungary.'],
['Eastern Europe,Hungary 1956','What happened in Hungary in 1956?','Soviet tanks crushed a revolution, and its leader Imre Nagy was later executed','Hungary left the Soviet bloc peacefully','Hungary joined NATO','nothing of note','The West did not intervene.'],
['China,Great Leap Forward','What did the Great Leap Forward (1958–62) cause?','a famine that killed tens of millions of people','rapid and lasting prosperity','China\'s entry into NATO','the end of the Communist Party','Estimates run from about 30 million deaths upward.'],
['China,Sino-Soviet split','What was the Sino-Soviet split?','a break between China and the Soviet Union over ideology and leadership of the communist world, open by the early 1960s and with border clashes in 1969','an alliance against the United States','a trade agreement','a Soviet invasion of China in 1950','It turned the communist world into two rival camps.']]},

{id:'W3',t:'Chapters 10–13 (Breaking Empires to The Cold War and Latin America)',
q:[
['Cold War,nuclear deterrence,game theory','The Cuban Missile Crisis (1962) ended when the Soviets removed their missiles and the US...','pledged not to invade Cuba and secretly agreed to remove missiles from Turkey','agreed publicly to remove missiles from Turkey and to recognise Castro\'s government','gave up its nuclear weapons','withdrew from Berlin','The Turkish part stayed secret, which distorted the lesson drawn at the time.'],
['decolonization,Third World','In which Indonesian city did Asian and African states meet in 1955?',{w:['bandung']},'The Bandung Conference, a founding moment of the "Third World" as a political idea.'],
['decolonization,Congo','Who was the first prime minister of independent Congo, overthrown and murdered in January 1961? Give the surname.',{w:['lumumba','patrice lumumba']},'Patrice Lumumba; Belgian and American agents were involved in his removal.'],
['Berlin,Cold War','In what year was the Berlin Wall built?',{n:1961,tol:0},'August 1961.'],
['Cuba,Cold War','What was the Bay of Pigs (April 1961)?','an invasion of Cuba by CIA-trained exiles, which failed','a Soviet naval base','a US–Cuban treaty','a Cuban attack on Florida','It pushed Castro closer to Moscow.'],
['Vietnam War','In what year did Saigon fall to North Vietnamese forces?',{n:1975,tol:0},'April 1975.'],
['Latin America,Cold War','What happened in Guatemala in 1954?','the CIA helped overthrow the elected government of Jacobo Árbenz','Guatemala became a Soviet ally','Guatemala joined the United States','a peaceful election re-elected Árbenz','Árbenz\'s land reform had threatened the United Fruit Company.'],
['Latin America,Cold War','Which Chilean president died in the military coup of 11 September 1973? Give the surname.',{w:['allende','salvador allende']},'Salvador Allende. General Pinochet ruled until 1990.']]},

{id:'W4',t:'Chapters 14–18 (The Age of Brezhnev to Defeating Détente)',
q:[
['Brezhnev,Eastern Europe','What was the "Brezhnev Doctrine"?','the Soviet claim to a right to intervene in socialist states to preserve socialism, as in Czechoslovakia in 1968','a plan to withdraw from Eastern Europe','a treaty with the United States','an economic reform programme','It was abandoned under Gorbachev.'],
['détente,China','In what year did Nixon visit Beijing?',{n:1972,tol:0},'February 1972.'],
['détente','Which of these were achievements of détente?','the SALT I and ABM treaties (1972) and the Helsinki Final Act (1975)','the Berlin Wall and the Warsaw Pact','the Korean War armistice and NATO','the Bay of Pigs and the Cuban missile crisis','Helsinki also committed the Soviet bloc, on paper, to human rights.'],
['India,non-alignment','How did India stand in the Cold War?','non-aligned under Nehru, but it signed a treaty of friendship with the Soviet Union in 1971, before the war that created Bangladesh','it joined NATO','it was a Soviet satellite from 1947','it fought alongside the United States in Vietnam','Washington tilted towards Pakistan in 1971.'],
['Middle East,Iran','What did the Iranian revolution of 1979 do?','overthrew the US-backed Shah and created an Islamic republic hostile to both superpowers','brought a communist government to power','made Iran a US base','restored the monarchy','It showed that revolution in the Third World need not be Marxist.'],
['Afghanistan,détente','In what year did Soviet forces invade Afghanistan?',{n:1979,tol:0},'December 1979. Soviet troops left in February 1989.'],
['détente,Third World','What helped to destroy détente by the late 1970s?','Soviet-backed interventions in Angola and Ethiopia, and new arms build-ups on both sides','the end of all Soviet foreign policy','a US–Soviet alliance against China','the reunification of Germany','Each side saw the other exploiting détente.']]},

{id:'W5',t:'Chapters 19–22 (European Portents to European Realities) and The World the Cold War Made',
q:[
['China reform,economic growth','China\'s growth after 1978 began with...','letting farm households sell surplus output','selling state factories to foreign investors in one year','multi-party elections','leaving world trade','Reform was gradual and kept one-party rule.'],
['Poland,Eastern Europe','Who led the Solidarity trade union, founded in the Gdańsk shipyard in 1980? Give the surname.',{w:['walesa','wałęsa','lech walesa','lech wałęsa']},'Lech Wałęsa.'],
['Gorbachev,Soviet collapse','What were Gorbachev\'s reforms meant to do?','revive Soviet socialism through restructuring (perestroika) and openness (glasnost), which loosened the party\'s control','restore capitalism at once','end the Soviet Union','reimpose Stalinism','Their unintended effects undid the system they were meant to save.'],
['Berlin,1989','On which day of November 1989 was the Berlin Wall opened?',{n:9,tol:0},'9 November 1989.'],
['China,1989','What happened at Tiananmen Square in June 1989?','the Chinese leadership crushed protests by force and kept one-party rule while continuing market reform','the Communist Party fell','China became a democracy','the protesters won','The contrast with Europe in the same year is stark.'],
['Germany,1989','On what date was Germany reunified?','3 October 1990','9 November 1989','1 January 1992','8 May 1945','Less than a year after the Wall opened.'],
['Soviet collapse','In what year was the Soviet Union dissolved?',{n:1991,tol:0},'December 1991.'],
['Third World,Cold War','What is Westad\'s judgement on where the Cold War did most harm?','outside Europe, in Asia, Africa and the Middle East, where it fuelled wars and interventions','in Europe, where most of the fighting took place','nowhere: it was a "long peace" everywhere','only in the United States','He doubts the idea of a "long peace".']]}
);

// ---- Fanon ----
SECS.push(
{id:'F1',t:'Fanon, The Wretched of the Earth, chapter 1: On violence',
q:[
['Fanon,violence','Fanon opens: "decolonization is always a ___ phenomenon." Give the missing word.',{w:['violent']},'So in Constance Farrington\'s translation; Richard Philcox\'s has "a violent event". For Fanon, decolonisation replaces one "species" of men by another.'],
['Fanon,colonial world','How does Fanon describe the colonial world?','as a world cut in two, Manichaean: the settlers\' town and the natives\' town','as a single, mixed society','as a world of equals','as a world without towns','The settlers\' town is well fed and lit; the natives\' town is hungry and crowded.'],
['Fanon,violence','What does Fanon say violence does for the colonised individual?','it is a cleansing force that frees him from his inferiority complex, despair and inaction','it destroys his self-respect','it makes him obey the settler','it has no effect','Farrington\'s translation; Philcox calls violence a "disintoxicating" force. The claim made the chapter famous and controversial.'],
['Fanon,decolonization','Which group does Fanon see as the truly revolutionary force in the colonies?','the peasantry','the urban working class','the colonial intellectuals','the national bourgeoisie','He thought the small urban working class was relatively privileged.'],
['Fanon,decolonization','Which phrase does Fanon use for the programme of decolonisation?','"the last shall be first and the first last"','"workers of the world, unite"','"liberty, equality, fraternity"','"peace, land and bread"','It means overturning the colonial order completely.'],
['Fanon,colonial world','Who speaks for the colonial order directly, in Fanon\'s account, without the mediators found in capitalist countries?','the policeman and the soldier','the priest and the teacher','the merchant and the banker','the judge and the journalist','In the colonies, the order is upheld openly by force.'],
['Fanon,imperialism','What does Fanon mean by "Europe is literally the creation of the Third World"?','Europe\'s wealth was built on the labour and resources of colonised peoples, so it owes them a debt','Europe was founded by settlers from Africa','Europe has no wealth','Europe was created in 1945','He argues for reparation, not charity.'],
['Fanon','On which Caribbean island was Fanon born?',{w:['martinique']},'Martinique, then a French colony; he worked as a psychiatrist in Algeria.'],
['Fanon,Algerian war','In what year was The Wretched of the Earth published?',{n:1961,tol:0},'1961, the year Fanon died, during the Algerian war of independence.']]}
);

// ---- Judt ----
SECS.push(
{id:'J1',t:'Post-war, 1945–1953',
q:[
['postwar Europe,displacement','What happened at the end of the Second World War that had not happened after the First, in Judt\'s account?','people were moved to fit borders, rather than borders drawn around people','borders were drawn around peoples','no one moved','all borders stayed the same','Millions of refugees, expellees and displaced persons crossed Europe.'],
['postwar Europe,retribution','How was retribution against collaborators carried out after the war?','unevenly, and soon cut short as states needed officials and the Cold War took priority','thoroughly, so that every collaborator was punished','not at all, anywhere','only by the United Nations','Purges and trials began fiercely and ended quickly.'],
['Marshall Plan,postwar Europe','About how much aid did the Marshall Plan give western Europe?','about $13 billion','about $13 million','about $130 billion','nothing; it was only a loan offer that was refused','Its political effect, binding western Europe to the US, mattered as much as the money.'],
['Germany,postwar Europe','What became of Germany in 1949?','it was divided into two states, the Federal Republic in the west and the German Democratic Republic in the east','it was reunified','it became part of France','it was divided into four states','The "impossible settlement".'],
['show trials,Eastern Europe','Which Hungarian communist leader was tried and hanged in a 1949 show trial? Give the surname.',{w:['rajk','laszlo rajk','lászló rajk']},'László Rajk, accused of Titoism.'],
['postwar Europe,intellectuals','What does Judt describe in "Culture Wars"?','many Western intellectuals, Sartre among them, sympathised with communism, while others such as Aron and Koestler opposed it','intellectuals stayed out of politics','all intellectuals were anti-communist','culture was banned','The Cold War was also a contest of ideas.'],
['postwar Europe,displacement','What did Judt mean by "the end of old Europe"?','the destruction of multi-ethnic communities, Jewish life and the German presence in the east','the end of the monarchy in Britain','the end of agriculture','the founding of the EEC','War, genocide and expulsions made central and eastern Europe far more homogeneous.']]},

{id:'J2',t:'Prosperity and its discontents, 1953–1971',
q:[
['decolonization','The Suez Crisis of 1956 is often seen as showing that...','Britain and France could no longer act as independent great powers','Egypt was a Soviet colony','the United States would back its allies in any colonial conflict of the age','the canal was no longer useful','US financial pressure forced them to withdraw.'],
['European integration','In what year was the Treaty of Rome, founding the European Economic Community, signed?',{n:1957,tol:0},'March 1957.'],
['European integration','How many countries signed the Treaty of Rome?',{n:6,tol:0},'Six: France, West Germany, Italy, Belgium, the Netherlands and Luxembourg.'],
['affluence,postwar Europe','What does Judt describe in "The Age of Affluence"?','rapid growth, with cars, television and consumer goods spreading across western Europe','famine and collapse','the return of rationing everywhere','a fall in living standards','West Germany\'s "economic miracle" and France\'s "thirty glorious years".'],
['welfare state,postwar Europe','What was "the social democratic hour"?','the high point of welfare states with universal benefits, most fully in Scandinavia','the rule of communist parties in the west','the end of taxation','a revolution in Sweden','Prosperity paid for the welfare state, and the welfare state underpinned stability.'],
['1968,postwar Europe','What happened in Paris in May 1968?','a student revolt was joined by a general strike, but de Gaulle survived','the French government fell to communists','France left NATO for the first time that month','nothing of note','The revolution was more cultural than political.'],
['Prague Spring,Eastern Europe','Whose reform programme, "socialism with a human face", was ended by the Warsaw Pact invasion of Czechoslovakia in August 1968? Give the surname.',{w:['dubcek','dubček','alexander dubcek','alexander dubček']},'Alexander Dubček. Judt calls it the end of the affair: the end of hopes for reform within communism.'],
['decolonization,Algerian war','How did France\'s war in Algeria end?','with Algerian independence in 1962, under de Gaulle\'s Fifth Republic','with an Algerian surrender in 1958','with Algeria joining the EEC','it never ended','The war had also brought down the Fourth Republic in 1958.']]},

{id:'J3',t:'Recessional, 1971–1989',
q:[
['oil shock,postwar Europe','What ended the postwar boom, in "Diminished Expectations"?','the oil shock of 1973, which quadrupled oil prices and brought stagflation','the Marshall Plan','the Treaty of Rome','the fall of the Berlin Wall','Growth slowed while inflation and unemployment rose together.'],
['terrorism','Which former Italian prime minister did the Red Brigades kidnap and murder in 1978? Give the surname.',{w:['moro','aldo moro']},'Aldo Moro.'],
['democratic transition','Portugal\'s dictatorship fell in April 1974 in what became known as the ___ Revolution. Give the missing word.',{w:['carnation','the carnation revolution','carnation revolution']},'The Carnation Revolution. Greece and Spain followed into democracy.'],
['democratic transition','Which three southern European dictatorships gave way to democracy in the mid-1970s?','Portugal, Greece and Spain','Italy, France and Belgium','Poland, Hungary and Czechoslovakia','Sweden, Norway and Denmark','Franco died in 1975.'],
['new realism','What does Judt mean by "the new realism" of the 1980s?','a turn from postwar economic orthodoxy, as in Thatcher\'s Britain and Mitterrand\'s change of course in 1983','a return to Stalinism','a new style of painting','the end of the European Community','Markets regained prestige on the left as well as the right.'],
['dissidents,Eastern Europe','Which Czech dissident wrote "The Power of the Powerless" (1978)? Give the surname.',{w:['havel','vaclav havel','václav havel']},'Václav Havel, later president.'],
['dissidents,Helsinki','What was Charter 77?','a petition demanding that Czechoslovakia respect the human rights it had signed up to at Helsinki','a NATO treaty','a Soviet economic plan','a trade union in Poland','Helsinki gave dissidents a text to hold their governments to.'],
['1989,Eastern Europe','How did the communist regimes of eastern Europe fall in 1989?','one after another, mostly peacefully, with Romania the violent exception','all through civil war','by NATO invasion','they did not fall','The speed surprised almost everyone.']]},

{id:'J4',t:'After the fall, 1989–2005, and epilogue',
q:[
['Yugoslavia,postcommunism','Czechoslovakia split peacefully into two states at the start of which year?',{n:1993,tol:0},'1 January 1993. Yugoslavia, by contrast, broke up in war from 1991.'],
['Yugoslavia','What happened at Srebrenica in July 1995?','Bosnian Serb forces killed about 8,000 Bosnian Muslim men and boys','a peace treaty was signed','NATO forces were defeated','an election was held','The worst massacre in Europe since 1945.'],
['European integration','Which 1992 treaty created the European Union? Give the town\'s name.',{w:['maastricht','the maastricht treaty','maastricht treaty']},'Maastricht.'],
['European integration','When did the euro begin?','as an accounting currency in 1999, with notes and coins from 2002','in 1957','in 1989','in 2008','Britain stayed outside.'],
['European integration,postcommunism','How many countries joined the European Union in 2004, most of them former communist states?',{n:10,tol:0},'Ten.'],
['postcommunism,memory','What was "the reckoning" after communism?','dealing with the communist past, through lustration, trials and opening secret-police files such as the Stasi\'s','a new war','the return of communist rule','the end of the European Community','Each country chose differently how much to remember and punish.'],
['memory,Holocaust','In his epilogue, what does Judt call Holocaust recognition?','"our contemporary European entry ticket"','"a German matter only"','"a closed chapter"','"an American invention"','Remembering the Holocaust had become part of what it meant to be European.']]}
);

// ---- Final exam: 20 quiz questions spread over the sections, plus these synthesis questions ----
const FIN={pick:20,q:[
['Third World,postwar Europe','How do Westad and Judt differ in where they look?','Westad stresses the Third World, where the Cold War was hot; Judt keeps to Europe, where it stayed cold','both look only at the United States','Judt covers Asia and Westad Europe','both ignore Europe','Read together, they show the two faces of the same conflict.'],
['Fanon,Third World','How does Fanon\'s chapter fit Westad\'s story?','it voices the anticolonial radicalism that both superpowers tried to court or contain','it is a defence of the Soviet Union','it argues for staying in the French empire','it has no connection','Westad sees the Third World as the Cold War\'s main battleground.'],
['decolonization,Algerian war','Which pair of events of 1956 to 1962 showed Britain\'s and France\'s loss of imperial power?','the Suez Crisis and the Algerian war','the Berlin airlift and NATO','the Korean War and the Marshall Plan','the Prague Spring and Helsinki','Fanon wrote from inside the Algerian war.'],
['Cold War,détente','Which order of events is right?','Bandung (1955), Cuban missile crisis (1962), invasion of Czechoslovakia (1968), Helsinki Final Act (1975)','Helsinki, Bandung, Cuba, Czechoslovakia','Cuba, Bandung, Helsinki, Czechoslovakia','Czechoslovakia, Helsinki, Bandung, Cuba','Decolonisation, crisis, repression, détente.'],
['containment,Soviet collapse','How many years separate the founding of NATO (1949) from the dissolution of the Soviet Union (1991)?',{n:42,tol:0},'1991 − 1949 = 42.'],
['1989,China','What was the great contrast of 1989?','Europe\'s communist regimes fell, while China\'s party crushed the Tiananmen protests and kept power','both Europe\'s and China\'s regimes fell','neither fell','China\'s regime fell and Europe\'s survived','China had reformed its economy first and kept its politics; the Soviet Union opened its politics first.'],
['Gorbachev,Brezhnev','Why could 1989 in eastern Europe be mostly peaceful?','Gorbachev abandoned the Brezhnev Doctrine and would not use force to hold the bloc','NATO invaded','the regimes had already become democracies','the Red Army had left in 1956','Without Soviet tanks, the regimes had little to stand on.'],
['dissidents,détente','How did détente help the dissidents Judt describes?','the Helsinki Final Act gave them human-rights commitments to hold their governments to','it banned dissent','it ended the Cold War in 1975','it had no effect on them','Charter 77 is the clearest case.']]};

course('cwr',{chs:{W:'Westad, The Cold War: A World History',F:'Fanon, The Wretched of the Earth',J:'Judt, Postwar'},secs:SECS,fin:FIN});}
