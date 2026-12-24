// World wars, by the three parts of Christopher Clark, The Sleepwalkers (C1 ... C3; introduction and conclusion
// folded into C1 and C3), the chapters of Timothy Snyder, Bloodlands (S1 ... S11; the introduction "Hitler and Stalin"
// is folded into S1 and the conclusion "Humanity" into S11), and chapter 5 of Keynes, The Economic Consequences of
// the Peace (K5). A history course: multiple choice with some typed names and dates, and a final that draws 20 quiz
// questions across the sections plus its own synthesis questions.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// ---- Clark ----
SECS.push(
{id:'C1',t:'Roads to Sarajevo (chapters 1–2)',
q:[
['Serbia,regicide','In 1903 Serbian officers murdered King Alexander and Queen Draga in Belgrade. Which dynasty did they end?',{w:['obrenovic','obrenović','the obrenovic','the obrenović','obrenovic dynasty','the obrenovic dynasty','obrenović dynasty','the obrenović dynasty','house of obrenovic','house of obrenović','obrenovics']},'The Obrenović line ended and Peter Karađorđević took the throne.'],
['Serbia,Black Hand','By what nickname was Dragutin Dimitrijević, a leader of the 1903 conspiracy and later of the Black Hand, known?',{w:['apis']},'Apis, the sacred bull, for his strength.'],
['Black Hand,Serbia','The Black Hand\'s official name, founded 1911, was "___ or Death". Give the missing word.',{w:['unification','union','unity']},'Ujedinjenje ili smrt: Unification or Death.'],
['Austria-Hungary','How does Clark portray Austria-Hungary before 1914?','as a functioning, if fractious, state, not a doomed relic whose peoples were all trying to leave','as an empire on the point of collapse','as a democracy like Britain\'s','as a German province','He resists reading its end in 1918 back into 1914.'],
['Austria-Hungary,Franz Ferdinand','What was Franz Ferdinand\'s attitude to war with Serbia?','he opposed it and was a restraining influence in Vienna','he was the loudest advocate of war','he had no influence','he wanted war with Germany','His murder removed one of the leading doves.'],
['Austria-Hungary,First World War','Which chief of the Austro-Hungarian general staff urged war on Serbia again and again before 1914? Give the surname.',{w:['conrad','conrad von hotzendorf','conrad von hötzendorf','franz conrad von hotzendorf','franz conrad von hötzendorf','hotzendorf','hötzendorf']},'Franz Conrad von Hötzendorf called for preventive war many times.'],
['Bosnia,Austria-Hungary','In what year did Austria-Hungary annex Bosnia-Herzegovina, angering Serbia and Russia?',{n:1908,tol:0},'The Bosnian annexation crisis of 1908–09.'],
['Austria-Hungary','Clark\'s chapter on Austria-Hungary is called "The Empire without Qualities", after which Austrian novelist\'s The Man Without Qualities? Give the surname.',{w:['musil','robert musil']},'Robert Musil\'s novel is set in Vienna in 1913.']]},

{id:'C2',t:'One continent divided (chapters 3–6)',
q:[
['alliances,First World War','Which German decision of 1890 opened the way to the Franco-Russian alliance?','letting the Reinsurance Treaty with Russia lapse','invading Belgium','building a navy','joining the Entente','France and Russia allied by 1894.'],
['alliances','In what year was the Entente Cordiale between Britain and France signed?',{n:1904,tol:0},'1904, followed by the Anglo-Russian Convention of 1907.'],
['foreign policy,First World War','What does Clark mean by "the many voices of European foreign policy"?','foreign policy was made by competing ministers, diplomats, soldiers, monarchs and the press, so signals were mixed and hard to read','every country had one clear voice','only the public decided foreign policy','foreign policy was made in the colonies','This made it hard for any power to read the others\' intentions.'],
['Moroccan crises,alliances','In 1911 the arrival of a German gunboat at which Moroccan port set off the second Moroccan crisis?',{w:['agadir']},'The Panther at Agadir. The crisis drew Britain closer to France.'],
['Balkan entanglements,alliances','What does Clark mean by the "Balkanization" of the Franco-Russian alliance?','France came to back Russia\'s support for Serbia, so a Balkan quarrel could trigger the alliance','France and Russia split up','Russia gave up the Balkans','the alliance moved its capital to Belgrade','Poincaré\'s assurances to Russia from 1912 are central here.'],
['Balkan Wars,Serbia','What did the Balkan Wars of 1912–13 do to Serbia?','greatly enlarged its territory and its prestige, alarming Vienna','destroyed it as a state','made it part of Austria-Hungary','had no effect on it','Serbia emerged larger and more ambitious.'],
['détente,alliances','What does Clark argue in "Last Chances", on 1912–14?','there was real détente, such as Anglo-German cooperation over the Balkans and colonial agreements, so war was not inevitable','Europe was already at war','all the alliances had dissolved','Britain and Germany had become formal allies','Tension and détente coexisted until the summer of 1914.'],
['Balkan Wars,alliances','Italy\'s war on the Ottoman Empire in Libya in 1911...','encouraged a chain of attacks on Ottoman lands in the Balkans','ended all Balkan conflict','was fought against France','made Italy a Russian ally','The Balkan states saw Ottoman weakness and struck in 1912.']]},

{id:'C3',t:'Crisis (chapters 7–12) and conclusion',
q:[
['First World War,causation','Germany\'s "blank cheque" of July 1914 was...','a promise of support to Austria-Hungary','a loan to Russia','a payment to Belgium','an offer of peace to France in return for neutrality','It encouraged a hard line against Serbia.'],
['July Crisis','Franz Ferdinand was killed at Sarajevo on which day of June 1914?',{n:28,tol:0},'28 June 1914, the Serbian national holiday of Vidovdan.'],
['July Crisis','Who fired the shots that killed Franz Ferdinand? Give the surname.',{w:['princip','gavrilo princip']},'Gavrilo Princip, a Bosnian Serb student armed with help from the Black Hand.'],
['July Crisis','Austria-Hungary\'s ultimatum to Serbia was delivered on 23 July. How many hours did it give for a reply?',{n:48,tol:0},'Forty-eight hours. Serbia\'s reply accepted most demands but not all.'],
['July Crisis,alliances','Why does Clark stress the French state visit to St Petersburg of 20–23 July 1914?','Poincaré stiffened Russian resolve, and Vienna timed its ultimatum to arrive after he had left','it ended the alliance','it settled the crisis','Poincaré was arrested there','The French and Russian leaders could not coordinate a response once he was at sea.'],
['July Crisis,mobilization','What was Russia\'s "period preparatory to war", from 26 July?','secret pre-mobilisation measures begun before Austria declared war on Serbia, which Clark thinks quickened the crisis','a peace conference','a period of disarmament','Russia\'s surrender','Military steps outran diplomacy.'],
['July Crisis,Britain','On which day of August 1914 did Britain declare war on Germany?',{n:4,tol:0},'4 August, after Germany invaded Belgium.'],
['war guilt,First World War','What is Clark\'s conclusion?','the leaders of 1914 were sleepwalkers, watchful but unseeing; responsibility was shared, not Germany\'s alone','Germany alone planned and caused the war','Serbia alone caused the war','the war was an accident with no causes','Critics reply that Berlin and Vienna made the decisive choices.'],
['war guilt,historiography','Which German historian\'s 1961 book argued that Germany aimed at war and European dominance, the view Clark challenges? Give the surname.',{w:['fischer','fritz fischer']},'Fritz Fischer, Griff nach der Weltmacht.']]}
);

// ---- Snyder ----
SECS.push(
{id:'S1',t:'Hitler and Stalin; the Soviet famines',
q:[
['Russian Revolution,First World War','The Bolsheviks gained support in 1917 with promises of...','peace, land and bread','empire and glory','a return of the Tsar','private industry','The Provisional Government had kept fighting the war.'],
['bloodlands','What does Snyder mean by the "bloodlands"?','the lands between Germany and Russia: Poland, Ukraine, Belarus, the Baltic states and western Russia','Germany itself','the Western Front of 1914–18','the whole Soviet Union','Both regimes did their worst killing there.'],
['bloodlands,mass killing','About how many people does Snyder count as deliberately killed in the bloodlands between 1933 and 1945? Give the number in millions.',{n:14,tol:0},'About 14 million, nearly all civilians or prisoners, killed by deliberate policy.'],
['Soviet famines,collectivization','About how many people died of starvation and related disease in Soviet Ukraine in 1932–33, by Snyder\'s count? Give the number in millions, to one decimal place.',{n:3.3,tol:.05},'About 3.3 million.'],
['Soviet famines,collectivization','What turned the Ukrainian famine into mass death, by Snyder\'s account?','collectivisation, then impossible grain quotas, blacklisted villages, and sealing Ukraine so peasants could not leave to find food','a drought alone','a German blockade','foreign invasion','Policy decisions in Moscow in late 1932 and early 1933 made it far worse.'],
['Soviet famines','Which Welsh journalist reported the famine from the Ukrainian countryside in 1933?',{w:['gareth jones','jones']},'Gareth Jones walked through the villages and reported what he saw.'],
['Soviet famines','Which New York Times correspondent in Moscow denied the famine? Give the surname.',{w:['duranty','walter duranty']},'Walter Duranty.']]},

{id:'S2',t:'Class terror',
q:[
['Great Depression,rise of Nazism,causation','The Nazi vote rose most sharply...','after 1929, as unemployment soared','in 1919, after the peace treaty','in 1923, with hyperinflation','in 1926, during recovery','They had 2.6% in 1928 and 37% in July 1932. Hitler was then appointed, not elected, chancellor.'],
['rise of Nazism','Which fire of February 1933 did Hitler use to suspend civil liberties? Give its name.',{w:['reichstag fire','the reichstag fire','reichstag']},'The decree after the Reichstag fire suspended basic rights.'],
['Great Terror','Under which NKVD order number, of July 1937, was the "kulak operation" launched? Give the number.',{n:447,tol:0,show:'00447'},'Order 00447.'],
['Great Terror','About how many people were shot in the kulak operation of 1937–38, by Snyder\'s figures?','about 387,000','about 3,800','about 38,000','about 3.8 million','Snyder gives 386,798.'],
['Great Terror','Who headed the NKVD during the Great Terror? Give the surname.',{w:['yezhov','ezhov','nikolai yezhov','nikolai ezhov']},'Nikolai Yezhov, himself shot in 1940.'],
['Great Terror','How was the killing in the kulak operation organised?','by quotas ("limits") for arrests and executions, carried out by three-person troikas','by courts with juries','by local elections','at random, with no plan','Regions often asked for their quotas to be raised.'],
['Great Terror,rise of Nazism','How did the number of people killed by Hitler\'s regime before 1938 compare with the number killed in the USSR in 1937–38?','far fewer: thousands, against hundreds of thousands','about the same','far more','neither regime killed anyone before 1939','Before the war, the Soviet Union was by far the more murderous state.']]},

{id:'S3',t:'National terror',
q:[
['national operations,Great Terror','On what invented organisation did the NKVD base the Polish operation?','a "Polish Military Organization" supposedly plotting sabotage and espionage','the Communist Party of Poland','the Black Hand','the Ukrainian Insurgent Army','A real Polish Military Organization had been dissolved in the early 1920s.'],
['national operations','Under which NKVD order number, of August 1937, was the Polish operation launched? Give the number.',{n:485,tol:0,show:'00485'},'Order 00485.'],
['national operations','About how many people were shot in the Polish operation?','about 111,000','about 1,100','about 11,000','about 1.1 million','Snyder gives 111,091.'],
['national operations,Great Terror','Who suffered most from the Great Terror relative to their numbers?','Soviet national minorities with ties to foreign states, above all Poles','Russians in Moscow','the army\'s private soldiers','foreigners on holiday','Poles were a tiny share of the population and a large share of the dead.'],
['Great Terror','About how many executions did the NKVD record for 1937–38 in all?','about 680,000','about 6,800','about 68,000','about 6.8 million','Official figures give 681,692.'],
['national operations','Which minority was deported en masse from the Soviet Far East to Central Asia in 1937?','Koreans','Poles','Finns','Greeks','About 170,000 people were moved.']]},

{id:'S4',t:'Molotov–Ribbentrop Europe',
q:[
['Molotov-Ribbentrop Pact','On which day of August 1939 was the Molotov–Ribbentrop pact signed?',{n:23,tol:0},'23 August 1939. A secret protocol divided eastern Europe.'],
['Molotov-Ribbentrop Pact,occupied Poland','On which day of September 1939 did the Red Army invade Poland from the east?',{n:17,tol:0},'17 September, sixteen days after Germany invaded from the west.'],
['Katyn,occupied Poland','In spring 1940 the NKVD shot about 22,000 Polish officers and others. The best-known site is which forest near Smolensk?',{w:['katyn','katyń','katyn forest','katyń forest','the katyn forest']},'Katyń, one of several killing sites.'],
['occupied Poland','What was the German AB-Aktion of 1940?','the killing of Polish educated and political elites in the German zone','a deportation of Jews to Madagascar','a peace agreement','a famine relief effort','It ran in parallel with Soviet killing of Polish elites.'],
['occupied Poland,Molotov-Ribbentrop Pact','How did the two occupiers of Poland behave in 1939–41, by Snyder\'s account?','both tried to destroy Polish society by killing its educated classes, each in its own zone','only the Germans killed anyone','only the Soviets killed anyone','both treated Poles as allies','About 200,000 Poles were killed in these years, roughly half by each.'],
['occupied Poland,deportations','What did Soviet authorities do to hundreds of thousands of people from eastern Poland in 1940–41?','deported them to Kazakhstan and Siberia','gave them land','sent them to Germany','made them officers','Whole families were taken as "enemy" elements.']]},

{id:'S5',t:'The economics of apocalypse',
q:[
['Second World War,Holocaust','In Europe, most German military deaths came on...','the Eastern Front','the Western Front after D-Day','the Italian front','the North African front','The Soviet Union lost around 27 million people, the most of any country.'],
['Barbarossa','Operation Barbarossa began on which day of June 1941?',{n:22,tol:0},'22 June 1941.'],
['Hunger Plan','What was the Hunger Plan?','a German plan to divert Soviet food to Germany and its army, starving some 30 million Soviet citizens','a Soviet relief programme','a British blockade','a plan to feed occupied Poland','It was never fully carried out, but starvation became a weapon.'],
['Hunger Plan','Which German official drew up the Hunger Plan? Give the surname.',{w:['backe','herbert backe']},'Herbert Backe, of the food ministry.'],
['Soviet POWs,Hunger Plan','About how many Soviet prisoners of war died in German captivity?','about 3 million','about 30,000','about 300,000','about 30 million','Snyder gives about 3.1 million, most of them starved.'],
['Hunger Plan,Leningrad','Snyder counts the deaths of about a million people in which besieged city as part of German starvation policy?',{w:['leningrad','st petersburg','saint petersburg','st. petersburg']},'Leningrad, besieged from September 1941.'],
['Generalplan Ost','What was Generalplan Ost?','a long-term plan to colonise the east, removing or killing tens of millions of Slavs','a plan to retreat from the east','a railway timetable','a Soviet five-year plan','It assumed a quick victory that never came.']]},

{id:'S6',t:'Final solution',
q:[
['Holocaust,rise of Nazism','The Wannsee Conference (January 1942)...','coordinated a genocide that had already begun','first proposed discrimination against Jews','was held by the Allies','ended the killing','Mass shootings in the east had killed hundreds of thousands of people by then.'],
['Holocaust','Who chaired the Wannsee Conference? Give the surname.',{w:['heydrich','reinhard heydrich']},'Reinhard Heydrich, head of the Reich Security Main Office.'],
['Holocaust,mass shooting','Which ravine at Kiev saw the shooting of 33,761 Jews in two days in September 1941? Give its name.',{w:['babi yar','babyn yar','babi yar ravine','babyn yar ravine','babiy yar']},'Babi Yar, 29–30 September 1941.'],
['Holocaust,mass shooting','Who carried out the mass shootings of Jews behind the eastern front?','SS Einsatzgruppen with police battalions and local helpers','the Red Army','the Allies','only local civilians, with no Germans','German police battalions did much of the shooting.'],
['Holocaust,deportations','What was the Madagascar plan?','a 1940 scheme to deport Europe\'s Jews to the island, dropped when Britain could not be defeated','a plan to rescue Jews','a French colonial reform','a trade agreement','Plans to deport Jews somewhere failed one after another.'],
['Holocaust','How does Snyder describe the emergence of the Final Solution?','it evolved as plans to deport Jews failed and the war in the east went badly; shooting in the east came before the death factories','it was fully planned in 1933','it began at Auschwitz in 1939','it was a Soviet policy','The killing began with bullets, not gas.']]},

{id:'S7',t:'Holocaust and revenge',
q:[
['Belarus,partisan war','What happened in German anti-partisan operations in Belarus?','hundreds of thousands of civilians were killed, and villages were burned with their people in them as supposed partisan bases','very few people died','the Germans fed the villages','the partisans were all German','The killing of Jews and the war on partisans merged.'],
['Belarus,partisan war','How did Soviet partisans affect civilians, in Snyder\'s account?','they also killed suspected collaborators, and their attacks drew German reprisals on villages','they protected every civilian','they had no effect','they worked for the Germans','Civilians were caught between the two.'],
['Holocaust,partisan war','Which brothers led a Jewish partisan unit in the forests of western Belarus that sheltered over a thousand Jews? Give the surname.',{w:['bielski','the bielski brothers','bielski brothers','bielskis','the bielskis']},'The Bielski brothers.'],
['partisan war,Belarus','Which SS unit, recruited from criminals, became notorious for burning Belarusian villages with their inhabitants? Give its commander\'s surname.',{w:['dirlewanger','oskar dirlewanger']},'The Dirlewanger unit.'],
['Holocaust,partisan war','How was anti-partisan war used against Jews?','Jews were killed as supposed partisans: the slogan was that where there is a Jew there is a partisan','Jews were exempted','Jews ran the operations','it was not connected','The pretext of security covered genocide.'],
['Belarus','What share of its prewar people did Belarus lose in the war, in Snyder\'s account?','about one in four','about one in fifty','about one in two hundred','none','Snyder calls Belarus the deadliest place in the world between 1941 and 1944.']]},

{id:'S8',t:'The Nazi death factories',
q:[
['death factories','Under what operation name were the death facilities at Bełżec, Sobibór and Treblinka run?',{w:['operation reinhard','reinhard','aktion reinhard','operation reinhardt','aktion reinhardt','reinhardt']},'Operation Reinhard, mainly to kill the Jews of occupied Poland.'],
['death factories','About how many Jews were killed at Treblinka?','about 780,000','about 7,800','about 78,000','about 7.8 million','More than at any site but Auschwitz.'],
['death factories,Auschwitz','What does Snyder argue about Auschwitz as the symbol of the Holocaust?','it misleads: most Jews killed were shot or gassed further east before Auschwitz became the main killing site','it is exactly right: most victims died there','Auschwitz was not a camp','no Jews died there','Auschwitz was also a labour camp, so it had survivors who could tell the story.'],
['death factories','At which place in western Poland did the gassing of Jews in vans begin in December 1941? Give its name.',{w:['chelmno','chełmno','kulmhof']},'Chełmno (Kulmhof).'],
['death factories,euthanasia','How did the "euthanasia" programme (T4) prepare the death factories?','its staff, experienced in killing the disabled by gas, were sent to run them','it trained doctors to save lives','it had no link','it was a Soviet programme','The techniques and men moved east.'],
['Holocaust,bloodlands','About how many Jews were killed in the bloodlands, by Snyder\'s count?','about 5.4 million','about 54,000','about 540,000','about 54 million','About 300,000 more were killed outside the region.']]},

{id:'S9',t:'Resistance and incineration',
q:[
['Warsaw Ghetto Uprising','In what year did the Warsaw Ghetto Uprising begin?',{n:1943,tol:0},'April 1943.'],
['Warsaw Ghetto Uprising','Who commanded the Jewish Combat Organization in the Warsaw Ghetto Uprising? Give the surname.',{w:['anielewicz','mordechai anielewicz','mordecai anielewicz']},'Mordechai Anielewicz died in the fighting.'],
['Warsaw Uprising','In what year did the Polish Home Army\'s Warsaw Uprising begin?',{n:1944,tol:0},'1 August 1944.'],
['Warsaw Uprising','Which Polish underground army led the 1944 uprising? Give its name.',{w:['home army','the home army','armia krajowa','ak']},'The Home Army (Armia Krajowa).'],
['Warsaw Uprising,Soviet policy','What did the Red Army do during the Warsaw Uprising?','halted across the Vistula while the Germans crushed it, and Stalin long refused even to let Allied planes land to supply it','captured Warsaw within a week','joined the uprising at once','was in Berlin already','The destruction of the Home Army suited Stalin\'s plans for Poland.'],
['Warsaw Uprising,mass killing','How did the Germans respond to the Warsaw Uprising?','with mass killing of civilians, as in the Wola district, and then the systematic destruction of the city','by surrendering','by negotiating independence','by evacuating the city peacefully','Tens of thousands were shot in Wola in a few days.'],
['Warsaw Ghetto Uprising,Warsaw Uprising','Why does Snyder insist on distinguishing the two Warsaw uprisings?','the 1943 rising was by Jews facing certain death; the 1944 rising was by the Polish Home Army; they are often confused','they were the same event','neither happened','both were led by the Red Army','Each has its own history and its own meaning.']]},

{id:'S10',t:'Ethnic cleansings',
q:[
['ethnic cleansing,borders','How were Poland\'s borders changed after the war?','it lost its eastern lands to the USSR and gained German lands in the west','it became part of Germany','it lost land on every side','they did not change','The country was moved westward, and people were moved with it.'],
['ethnic cleansing,Germans','About how many Germans were expelled or fled from eastern Europe at the war\'s end and after?','more than ten million','about ten thousand','about a hundred thousand','none','The largest single forced migration of the period.'],
['ethnic cleansing,Volhynia','Which nationalist force killed tens of thousands of Poles in Volhynia in 1943? Give its name or initials.',{w:['upa','ukrainian insurgent army','the ukrainian insurgent army']},'The Ukrainian Insurgent Army (UPA).'],
['ethnic cleansing','What was the 1947 Polish campaign that scattered Ukrainians from south-eastern Poland across the new western lands called?',{w:['operation vistula','vistula','akcja wisla','akcja wisła','the vistula operation']},'Operation Vistula.'],
['deportations,ethnic cleansing','Which peoples did Stalin deport as whole nations in 1943–44, accusing them of collaboration?','Chechens, Crimean Tatars and others','the Russians','the Poles of Warsaw','the Finns of Finland','Whole peoples were deported to Central Asia.'],
['ethnic cleansing,Soviet policy','What logic does Snyder see in Stalin\'s postwar population transfers?','ethnically homogeneous states would be easier to control and to bind to the Soviet Union','they were accidents','they aimed to restore the prewar borders','they were demanded by the Germans','Poles who feared German revenge needed Soviet protection.']]},

{id:'S11',t:'Stalinist antisemitism; humanity',
q:[
['Stalinist antisemitism','Which Soviet Jewish actor and head of the Jewish Anti-Fascist Committee was murdered in Minsk in January 1948? Give the surname.',{w:['mikhoels','solomon mikhoels']},'Solomon Mikhoels; the murder was staged as a road accident.'],
['Stalinist antisemitism','What happened to the leaders of the Jewish Anti-Fascist Committee?','they were arrested and many shot in 1952','they were honoured','they emigrated freely','they ran the Soviet state','A wartime body created to win Western support became a target.'],
['Stalinist antisemitism','Which Czechoslovak communist leader was the chief defendant of the 1952 Prague show trial, in which most of the accused were Jewish? Give the surname.',{w:['slansky','slánský','rudolf slansky','rudolf slánský']},'Rudolf Slánský was hanged.'],
['Stalinist antisemitism','What name was given to the alleged conspiracy of mostly Jewish Kremlin physicians announced in January 1953?',{w:["doctors plot","the doctors plot","doctors' plot","the doctors' plot","doctor's plot"]},'The "Doctors\' Plot".'],
['Stalinist antisemitism','In what year did Stalin die, ending the campaign around the Doctors\' Plot?',{n:1953,tol:0},'March 1953.'],
['mass killing,bloodlands','Whom does Snyder count among his 14 million?','non-combatants killed by deliberate policy','soldiers killed in battle','people killed by bombing','everyone who died in the war','He leaves out deaths in battle and from bombing.'],
['bloodlands,humanity','What does Snyder ask of the reader in his conclusion, "Humanity"?','to see the victims as individuals, not just numbers','to forget the dead','to compare the two regimes only by totals','to blame only one country','"Each of them was a person."']]}
);

// ---- Keynes ----
SECS.push(
{id:'K5',t:'Keynes, The Economic Consequences of the Peace, chapter 5: Reparation',
q:[
['reparations,Fourteen Points','What does Keynes take as the agreed basis for reparation?','the Fourteen Points as modified by the Allied note of 5 November 1918, which allowed claims for damage to civilians and their property','the full cost of the war','whatever the Allies chose after the war','no basis at all','"Compensation will be made by Germany for all damage done to the civilian population of the Allies."'],
['reparations,Fourteen Points','What does Keynes say about including pensions and separation allowances in the claim?','it roughly doubled the total and broke the terms agreed before the armistice','it was required by the Fourteen Points','it made little difference','Germany proposed it','Pensions are a cost of war, not damage to civilians.'],
['reparations,British election','How does Keynes judge the British general election of December 1918?','as a serious act of political unwisdom, in which candidates promised to make Germany pay the whole cost of the war','as a model of wise policy','as irrelevant to the peace','as a victory for moderation','The promises tied Lloyd George\'s hands at the conference.'],
['reparations','About how much did Keynes judge the Allies\' just claim for damage to be?','about $10 billion','about $100 million','about $40 billion','about $1 trillion','He estimated $10.6 billion and proposed $10 billion as a round figure.'],
['reparations','About how large did Keynes think the claim allowed by the treaty would be, pensions included?','about $40 billion','about $10 billion','about $1 billion','about $400 billion','Four times his estimate of the just claim.'],
['reparations,capacity to pay','How could Germany pay reparations year after year, by Keynes\'s analysis?','only from a surplus of exports over imports, which the loss of coal, iron, ships and colonies made very hard to achieve','by printing money','from its gold reserves alone','from taxes paid by the Allies','Transfer requires an export surplus.'],
['reparations,capacity to pay','What did Keynes conclude was a safe maximum of Germany\'s capacity to pay? Give the figure in billions of dollars.',{n:10,tol:0},'About $10 billion in all, far below what the treaty implied.'],
['war guilt,reparations','Which article of the Treaty of Versailles had Germany accept responsibility for the loss and damage caused by the war?',{n:231,tol:0},'Article 231, later called the "war guilt" clause.'],
['reparations,capacity to pay','The treaty let the Reparation Commission demand $5 billion by 1 May 1921. How much immediately transferable wealth did Keynes think Germany could hand over by then?','at most $1.25 to $1.75 billion','about $5 billion, exactly as demanded','about $40 billion','nothing at all','Gold, ships and foreign securities would not go far, and the costs of the armies of occupation came first.']]}
);

// ---- Final exam: 20 quiz questions spread over the sections, plus these synthesis questions ----
const FIN={pick:20,q:[
['war guilt,reparations','How do Clark and Keynes each treat the idea of German guilt for 1914?','Clark rejects the view that Germany alone caused the war; Keynes attacks the reparations that the treaty built on German responsibility','both accept German sole guilt','both ignore it','Keynes rejects German guilt and Clark attacks reparations','One questions the verdict, the other its bill.'],
['rise of Nazism,reparations','How does the timing of the Nazi vote complicate a simple "Versailles made Hitler" story?','the Nazis did best after 1929, in the Depression, not right after the treaty','the Nazis won a majority in 1919','the treaty was signed in 1933','the Nazis never won votes','The treaty mattered, but the Depression gave the Nazis their mass support.'],
['bloodlands,Austria-Hungary','Snyder\'s bloodlands lay largely in the borderlands of which empires before 1914?','the Russian, Habsburg and German empires','the British and French empires','the Ottoman and Persian empires','the Spanish and Portuguese empires','The empires that collapsed in 1917–18 left the space where both regimes killed.'],
['Great Terror,Molotov-Ribbentrop Pact','Which order of events is right?','Polish operation (1937–38), Molotov–Ribbentrop pact (1939), Katyń (1940), Babi Yar (1941)','Katyń, Polish operation, Babi Yar, pact','pact, Babi Yar, Polish operation, Katyń','Babi Yar, Katyń, pact, Polish operation','The Soviet killing of Poles began before the war.'],
['July Crisis,Barbarossa','How many years passed between the Sarajevo assassination (1914) and Operation Barbarossa (1941)?',{n:27,tol:0},'1941 − 1914 = 27.'],
['mass killing,Hunger Plan','Which group does Snyder leave out of his 14 million?','German soldiers killed in battle','starved Soviet prisoners of war','Ukrainian peasants starved in 1933','Jews shot at Babi Yar','He counts deliberate killing of non-combatants.'],
['Russian Revolution,bloodlands','How does the First World War lead into Snyder\'s story?','it destroyed the old empires and brought the Bolsheviks to power, and both regimes then tried to remake the lands between them','it has no link to Bloodlands','it began in Ukraine','it ended with a German victory','His introduction starts from the war\'s ruins.'],
['capacity to pay,Hunger Plan','Keynes worried about Germany\'s food and exports after 1919; Hitler\'s Hunger Plan aimed to feed Germany by...','seizing Soviet food and starving its people','buying food on world markets','paying reparations','restoring the 1914 trade system','The obsession with food security turned into a plan for mass starvation.']]};

course('war',{chs:{C:'Clark, The Sleepwalkers',S:'Snyder, Bloodlands',K:'Keynes, The Economic Consequences of the Peace'},secs:SECS,fin:FIN});}
