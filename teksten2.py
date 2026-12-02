# Korte leesteksten in drie niveaus (nv 1 = makkelijk, 2 = midden, 3 = moeilijk). Eigen teksten.
# Elke vraag: [vaardigheid, vraag, [goed, fout, fout, fout], uitleg]
T2 = []
def add(nv, titel, tekst, vragen):
    T2.append({"t": titel, "p": " ".join(tekst.split()), "q": vragen, "nv": nv})

# ---------------- niveau 1 ----------------
add(1, "De nieuwe hond", """
Yara heeft een nieuwe hond. Hij heet Boef en hij is pas tien weken oud. Boef bijt overal in: in schoenen, in kussens en zelfs in de tafelpoot. Yara's vader zegt dat puppy's dat doen omdat hun tanden jeuken. Daarom krijgt Boef een stevig touw om op te kauwen. Sindsdien laat hij de schoenen met rust.""",
 [["verwijswoord", "\"Hij is pas tien weken oud.\" Wie is \"hij\"?", ["Boef", "Yara's vader", "Yara", "De tafelpoot"], "De zin ervoor gaat over de hond Boef. \"Hij\" wijst daarnaar terug."],
  ["conclusie", "Waarom krijgt Boef een touw?", ["Zodat hij daarop kauwt en niet op andere spullen", "Omdat hij moet leren wandelen", "Omdat hij straf heeft", "Omdat hij honger heeft"], "Zijn tanden jeuken. Met het touw kan hij kauwen zonder iets kapot te maken."],
  ["volgorde", "Wat gebeurt er als laatste?", ["Boef laat de schoenen met rust", "Boef bijt in de kussens", "Yara krijgt een hond", "Boef bijt in de tafelpoot"], "De laatste zin vertelt wat er gebeurt nadat hij het touw kreeg."]])

add(1, "Regels in het zwembad", """
Welkom in zwembad De Plons. Douche altijd voordat je het water in gaat. Rennen langs de rand mag niet, want de tegels zijn glad. Kinderen zonder zwemdiploma dragen bandjes en blijven in het ondiepe bad. Hoor je drie keer de fluit? Dan moet iedereen meteen het water uit.""",
 [["tekstdoel", "Waarom is deze tekst geschreven?", ["Om te vertellen wat de regels zijn", "Om een spannend verhaal te vertellen", "Om reclame te maken voor zwemles", "Om te laten lachen"], "De tekst somt op wat wel en niet mag. Dat is uitleg geven."],
  ["conclusie", "Waarom mag je niet rennen langs de rand?", ["Je kunt uitglijden op de gladde tegels", "Het maakt te veel lawaai", "De badmeester houdt niet van rennen", "Het water wordt er vies van"], "Er staat: want de tegels zijn glad."],
  ["woordbetekenis", "Wat betekent \"ondiep\"?", ["Niet diep", "Heel koud", "Heel groot", "Vol met mensen"], "On- betekent hier niet. Ondiep is dus niet diep."]])

add(1, "Een brief van oma", """
Lieve Jesse, hier is het elke dag warm. Ik zit op het balkon en kijk naar de zee. Gisteren heb ik een boottocht gemaakt en ik zag drie dolfijnen. Ze zwommen vlak naast de boot. Zaterdag kom ik weer naar huis. Dan neem ik iets lekkers voor je mee. Groetjes, oma.""",
 [["verwijswoord", "\"Ze zwommen vlak naast de boot.\" Wie zijn \"ze\"?", ["De dolfijnen", "Oma en Jesse", "De mensen op de boot", "De golven"], "In de zin ervoor staat dat oma drie dolfijnen zag."],
  ["conclusie", "Waar is oma?", ["Op vakantie aan zee", "Thuis in de tuin", "Bij Jesse op bezoek", "In het ziekenhuis"], "Ze kijkt naar de zee, maakt een boottocht en komt zaterdag naar huis."],
  ["tekstdoel", "Waarom schrijft oma deze brief?", ["Om te vertellen hoe het met haar gaat", "Om Jesse iets te leren over dolfijnen", "Om Jesse over te halen ook te komen", "Om te klagen over het weer"], "Ze vertelt wat ze meemaakt en wanneer ze terugkomt."]])

add(1, "Waarom een egel stekels heeft", """
Een egel heeft ongeveer zesduizend stekels op zijn rug. Als hij schrikt, rolt hij zich op tot een bal. Een vos of een hond kan hem dan niet bijten. Egels eten slakken, kevers en wormen. Ze zoeken hun eten 's nachts. Overdag slapen ze onder een struik of in een hoop bladeren.""",
 [["hoofdgedachte", "Waar gaat de tekst vooral over?", ["Hoe een egel leeft en zich beschermt", "Dat vossen gevaarlijk zijn", "Welke kevers er zijn", "Hoe je een egel vangt"], "Bijna alle zinnen gaan over de egel: zijn stekels, zijn eten en zijn slaap."],
  ["conclusie", "Wanneer kun je een egel het best zien lopen?", ["Als het donker is", "Midden op de dag", "Alleen in de winter", "Als het regent"], "Hij zoekt 's nachts zijn eten en slaapt overdag."],
  ["feitmening", "Welke zin is een feit?", ["Een egel eet slakken en wormen", "Egels zijn de leukste dieren", "Een egel is eng", "Egels horen niet in de tuin"], "Wat een egel eet, kun je controleren. De andere zinnen zijn wat iemand vindt."]])

add(1, "De spreekbeurt", """
Daan moet morgen zijn spreekbeurt houden. Hij vertelt over vulkanen. Thuis oefent hij voor de spiegel. Eerst praat hij veel te snel. Zijn zus zegt dat hij rustig moet ademen en af en toe moet stoppen. Dat helpt. De volgende dag krijgt Daan een groot applaus van de klas.""",
 [["volgorde", "Wat doet Daan eerst?", ["Hij oefent voor de spiegel", "Hij krijgt applaus", "Hij vertelt het aan de klas", "Hij ademt rustig"], "Het oefenen thuis gebeurt voor de dag van de spreekbeurt."],
  ["conclusie", "Hoe ging de spreekbeurt?", ["Goed", "Slecht", "Hij ging niet door", "Dat staat er niet"], "De klas geeft een groot applaus. Dat doe je als iets goed ging."],
  ["verwijswoord", "\"Dat helpt.\" Wat helpt?", ["Rustig ademen en af en toe stoppen", "Praten over vulkanen", "Heel snel praten", "Voor de spiegel staan"], "\"Dat\" wijst naar de tip van zijn zus in de zin ervoor."]])

add(1, "Te koop: skeelers", """
Te koop: blauwe skeelers, maat 36. Ze zijn een jaar oud en bijna niet gebruikt. De wielen rollen nog soepel. Je krijgt er een helm en kniebeschermers bij. Ik vraag er vijftien euro voor. Bellen kan na vier uur. Vraag naar Mila.""",
 [["tekstdoel", "Wat wil de schrijver met deze tekst?", ["Iets verkopen", "Iets kopen", "Uitleggen hoe je skeelert", "Een verhaal vertellen"], "Er staat te koop en er staat een prijs bij."],
  ["conclusie", "Wat krijg je allemaal voor vijftien euro?", ["Skeelers, een helm en kniebeschermers", "Alleen de skeelers", "Skeelers en nieuwe wielen", "Een helm en een fiets"], "Bij de skeelers krijg je een helm en kniebeschermers."],
  ["feitmening", "Welke zin is een mening?", ["Skeeleren is leuker dan fietsen", "De skeelers zijn maat 36", "De skeelers zijn blauw", "Ze kosten vijftien euro"], "Wat leuker is, vindt iedereen anders. De rest kun je nakijken."]])

add(1, "Het schoolreisje", """
Groep 7 gaat vrijdag op schoolreis naar een pretpark. De bus vertrekt om half negen. Wie te laat is, kan niet mee. Neem een lunch, drinken en een regenjas mee. Geld meenemen hoeft niet, want een ijsje krijg je van school. Om vijf uur zijn we terug op het plein.""",
 [["conclusie", "Hoe laat moet je zeker op school zijn?", ["Voor half negen", "Om negen uur", "Om vijf uur", "Om tien uur"], "De bus vertrekt om half negen en wacht niet."],
  ["woordbetekenis", "Wat betekent \"vertrekt\"?", ["Gaat weg", "Komt aan", "Blijft staan", "Rijdt hard"], "Als een bus vertrekt, rijdt hij weg."],
  ["tekstdoel", "Waarom is deze tekst geschreven?", ["Om te vertellen wat je moet weten over de schoolreis", "Om reclame te maken voor het pretpark", "Om te vertellen hoe het was", "Om kinderen bang te maken"], "De tekst geeft tijden en zegt wat je meeneemt."]])

add(1, "Sneeuw", """
Sneeuw bestaat uit heel kleine ijskristallen. Ze ontstaan hoog in de lucht, waar het vriest. Elke sneeuwvlok heeft zes punten, maar geen twee vlokken zijn precies gelijk. Als het op de grond warmer is dan nul graden, smelt de sneeuw. Dan wordt het regen of natte sneeuw.""",
 [["verwijswoord", "\"Ze ontstaan hoog in de lucht.\" Wat ontstaat daar?", ["De ijskristallen", "De wolken", "De punten", "De graden"], "\"Ze\" wijst terug naar de ijskristallen uit de eerste zin."],
  ["conclusie", "Wanneer blijft sneeuw liggen?", ["Als het op de grond vriest", "Als het hard waait", "Als de zon schijnt", "Als het tien graden is"], "Boven nul smelt sneeuw. Onder nul blijft hij dus liggen."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Wat sneeuw is en wanneer hij smelt", "Hoe je een sneeuwpop maakt", "Dat winter leuk is", "Hoe koud het op de Noordpool is"], "De tekst legt uit waar sneeuw van gemaakt is en wat ermee gebeurt."]])

add(1, "Bananenbrood", """
Prak twee rijpe bananen in een kom. Doe er twee eieren en een beetje kaneel bij. Roer daarna het meel erdoor tot je geen klontjes meer ziet. Giet het beslag in een bakvorm. Zet de vorm een uur in de oven. Laat het brood eerst afkoelen voordat je het snijdt.""",
 [["volgorde", "Wat doe je direct nadat je de bananen hebt geprakt?", ["Eieren en kaneel erbij doen", "Het brood snijden", "De vorm in de oven zetten", "Het beslag in de vorm gieten"], "De tweede zin begint met: doe er twee eieren en een beetje kaneel bij."],
  ["tekstdoel", "Wat voor tekst is dit?", ["Een recept", "Een verhaal", "Een reclame", "Een nieuwsbericht"], "De tekst vertelt stap voor stap hoe je iets maakt."],
  ["woordbetekenis", "Wat is \"beslag\"?", ["Het mengsel dat je gaat bakken", "De bakvorm", "De oven", "Een soort banaan"], "Je giet het beslag in de vorm. Het is dus wat je hebt geroerd."]])

add(1, "De verloren sleutel", """
Noor staat voor de deur en voelt in haar jaszak. Geen sleutel. Ze kijkt in haar tas en in haar gymtas. Niets. Het begint te regenen. Dan ziet ze iets glimmen in het gras bij het hek. Daar ligt hij. Hij is vast uit haar zak gevallen toen ze haar fiets op slot zette.""",
 [["verwijswoord", "\"Daar ligt hij.\" Wat ligt daar?", ["De sleutel", "De fiets", "De tas", "De regen"], "Noor zoekt haar sleutel. \"Hij\" is de sleutel."],
  ["conclusie", "Hoe voelt Noor zich aan het eind?", ["Opgelucht", "Boos", "Bang", "Verdrietig"], "Ze vindt wat ze zocht, net nu het gaat regenen."],
  ["volgorde", "Waar zoekt Noor het eerst?", ["In haar jaszak", "In het gras", "In haar gymtas", "Bij het hek"], "De eerste zin zegt dat ze in haar jaszak voelt."]])

add(1, "Waarom we gapen", """
Iedereen gaapt, ook dieren. Je gaapt als je moe bent of als je je verveelt. Bij een gaap adem je veel lucht in en rek je de spieren in je gezicht. Gapen is ook aanstekelijk. Zie je iemand gapen, dan moet je vaak zelf ook. Sommige mensen gapen zelfs als ze er alleen over lezen.""",
 [["woordbetekenis", "Wat betekent \"aanstekelijk\" hier?", ["Anderen gaan het ook doen", "Het doet pijn", "Het is gevaarlijk", "Het duurt lang"], "Zie je iemand gapen, dan moet je zelf ook. Het gaat over op anderen."],
  ["feitmening", "Welke zin is een feit?", ["Bij een gaap adem je veel lucht in", "Gapen is onbeleefd", "Gapen ziet er gek uit", "Lezen over gapen is saai"], "Dat je lucht inademt, kun je controleren."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Wat gapen is en waarom je het doet", "Dat je vroeg naar bed moet", "Welke dieren er gapen", "Hoe je spieren traint"], "Alle zinnen gaan over gapen."]])

add(1, "De bibliotheek", """
In de bibliotheek mag je boeken lenen. Kinderen tot achttien jaar betalen niets. Je mag een boek drie weken houden. Breng je het te laat terug, dan krijg je een bericht. Er zijn ook strips, luisterboeken en tijdschriften. Op woensdagmiddag leest iemand voor in de kinderhoek.""",
 [["conclusie", "Hoeveel betaalt een kind van elf jaar om boeken te lenen?", ["Niets", "Drie euro", "Achttien euro", "Dat staat er niet"], "Kinderen tot achttien jaar betalen niets."],
  ["woordbetekenis", "Wat betekent \"lenen\"?", ["Iets een tijdje meenemen en weer terugbrengen", "Iets kopen", "Iets weggeven", "Iets kwijtraken"], "Je mag het boek drie weken houden en brengt het dan terug."],
  ["tekstdoel", "Waarom is deze tekst geschreven?", ["Om uit te leggen hoe de bibliotheek werkt", "Om een boek aan te raden", "Om te vertellen over een schrijver", "Om te klagen over boetes"], "De tekst geeft informatie over lenen en wat er te doen is."]])

# ---------------- niveau 2 ----------------
add(2, "Zonnepanelen op het dak van school", """
Sinds de herfstvakantie liggen er tachtig zonnepanelen op het dak van basisschool De Linde. Ze maken stroom van zonlicht. Op een zonnige dag levert het dak meer stroom dan de school gebruikt. Wat over is, gaat naar het stroomnet. In de hal hangt een scherm waarop de kinderen zien hoeveel er die dag is opgewekt. De directeur verwacht dat de panelen zich in zeven jaar terugbetalen.""",
 [["woordbetekenis", "Wat betekent \"opgewekt\" in deze tekst?", ["Gemaakt", "Verbruikt", "Betaald", "Weggegooid"], "Het scherm laat zien hoeveel stroom de panelen hebben gemaakt."],
  ["conclusie", "Wat gebeurt er op een zonnige dag met de stroom die de school niet nodig heeft?", ["Die gaat naar het stroomnet", "Die wordt bewaard in de hal", "Die gaat verloren", "Die gaat naar de directeur"], "Er staat: wat over is, gaat naar het stroomnet."],
  ["verwijswoord", "\"Ze maken stroom van zonlicht.\" Waar verwijst \"ze\" naar?", ["De zonnepanelen", "De kinderen", "De zonnige dagen", "De schermen"], "De zin ervoor gaat over de tachtig zonnepanelen."]])

add(2, "Moet de pauze langer?", """
Op onze school duurt de ochtendpauze een kwartier. Dat is te kort. Je moet eerst je jas pakken en in de rij staan, dus er blijft maar tien minuten over om te spelen. Uit onderzoek blijkt dat kinderen na beweging beter opletten. Een pauze van vijfentwintig minuten zou dus ook goed zijn voor de lessen. Ik vind dat de school dit een maand moet proberen.""",
 [["tekstdoel", "Wat wil de schrijver bereiken?", ["De lezer overhalen dat de pauze langer moet", "Uitleggen hoe lang de pauze duurt", "Een grap vertellen over de rij", "Vertellen wat er in de pauze gebeurt"], "De schrijver geeft een mening en redenen. Dat is overhalen."],
  ["feitmening", "Welke zin is een feit?", ["De ochtendpauze duurt een kwartier", "Dat is te kort", "De school moet dit een maand proberen", "Een langere pauze is veel leuker"], "Hoe lang de pauze duurt, kun je nakijken. De rest is wat de schrijver vindt."],
  ["conclusie", "Welke reden geeft de schrijver die ook voor de juf of meester telt?", ["Kinderen letten na beweging beter op", "Je moet in de rij staan", "Je moet je jas pakken", "Spelen is leuk"], "Beter opletten is goed voor de lessen."]])

add(2, "De wadden", """
De Waddenzee ligt tussen de kust en de Waddeneilanden. Twee keer per dag trekt het water zich terug. Dan valt een groot deel van de bodem droog en kun je er met een gids overheen lopen. Dat heet wadlopen. In de modder leven wormen, schelpdieren en krabben. Trekvogels stoppen hier om te eten voordat ze duizenden kilometers verder vliegen. Zonder die tussenstop zouden veel vogels hun reis niet halen.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte van de tekst?", ["De Waddenzee is een bijzonder gebied dat belangrijk is voor dieren", "Wadlopen doe je met een gids", "Krabben leven in de modder", "Het water gaat twee keer per dag weg"], "De tekst vertelt wat er bijzonder is aan het gebied en waarom dieren het nodig hebben."],
  ["conclusie", "Waarom is de Waddenzee belangrijk voor trekvogels?", ["Ze eten er genoeg om verder te kunnen vliegen", "Ze bouwen er hun nest", "Ze schuilen er voor de regen", "Ze leren er vliegen"], "Ze stoppen om te eten. Zonder die stop halen ze de reis niet."],
  ["woordbetekenis", "Wat betekent \"valt droog\"?", ["Er staat geen water meer", "Het wordt warm", "Het regent niet", "De bodem zakt weg"], "Het water trekt zich terug, dus de bodem ligt bloot."]])

add(2, "Het lege klaslokaal", """
Toen Ilias na de gymles het lokaal in kwam, bleef hij in de deuropening staan. Alle tafels stonden tegen de muur. Op het bord stond met grote letters: NIET AANKOMEN. Midden op de vloer lag een stapel kranten met daarop een emmer en vier kwasten. Achter hem hoorde hij de meester lachen. 'Verrassing,' zei die. 'Vandaag krijgt onze kast een nieuwe kleur.'""",
 [["conclusie", "Wat gaat de klas doen?", ["De kast verven", "Het lokaal schoonmaken", "Een toets maken", "Verhuizen naar een ander lokaal"], "Er liggen kranten, een emmer en kwasten, en de kast krijgt een nieuwe kleur."],
  ["verwijswoord", "\"'Verrassing,' zei die.\" Wie is \"die\"?", ["De meester", "Ilias", "De gymleraar", "De kast"], "De zin ervoor gaat over de meester die lacht."],
  ["volgorde", "Wat ziet Ilias het eerst?", ["De tafels tegen de muur", "De emmer met kwasten", "De meester", "De nieuwe kleur van de kast"], "De tekst noemt eerst de tafels, dan het bord en dan de kranten."]])

add(2, "Tweedehands kleding", """
Steeds meer mensen kopen kleding die al gedragen is. Dat scheelt geld, want een tweedehands trui kost vaak minder dan de helft. Het is ook beter voor het milieu. Voor één nieuwe spijkerbroek is ongeveer achtduizend liter water nodig. Die broek hoeft niet opnieuw gemaakt te worden als iemand hem nog een paar jaar draagt. Toch vinden sommige mensen gedragen kleding vies of ouderwets.""",
 [["conclusie", "Waarom is tweedehands kleding beter voor het milieu?", ["Er hoeft geen nieuwe kleding gemaakt te worden", "De kleding is mooier", "De winkels zijn kleiner", "De kleding wordt vaker gewassen"], "Voor nieuwe kleding is veel water nodig. Dat bespaar je."],
  ["feitmening", "Welke zin is een mening?", ["Gedragen kleding is ouderwets", "Voor een spijkerbroek is veel water nodig", "Een tweedehands trui kost vaak minder", "Steeds meer mensen kopen gedragen kleding"], "Of iets ouderwets is, vindt iemand. De andere zinnen kun je nakijken."],
  ["verwijswoord", "\"Dat scheelt geld.\" Wat scheelt geld?", ["Kleding kopen die al gedragen is", "Water gebruiken", "Nieuwe kleding maken", "Een spijkerbroek wassen"], "\"Dat\" wijst terug naar de eerste zin."]])

add(2, "Zo werkt een sluis", """
Een rivier of kanaal is niet overal even hoog. Met een sluis kan een schip toch verder varen. Het schip vaart de sluis in en de deuren achter het schip gaan dicht. Daarna stroomt er water in of uit de sluis, tot het water even hoog staat als aan de andere kant. Pas dan gaan de deuren aan de voorkant open. Het schip heeft zo een trede van soms wel vier meter genomen.""",
 [["volgorde", "Wat gebeurt er direct nadat het schip de sluis in is gevaren?", ["De deuren achter het schip gaan dicht", "De deuren aan de voorkant gaan open", "Het schip vaart verder", "Het water stroomt de rivier in"], "Eerst gaan de deuren achter het schip dicht. Daarna verandert de waterhoogte."],
  ["woordbetekenis", "Waarom gebruikt de schrijver het woord \"trede\"?", ["De sluis werkt als een trap voor schepen", "Het schip heeft een trap aan boord", "De sluis is van hout", "Je moet uitstappen"], "Een trede is een traptrede. Het schip gaat een stap omhoog of omlaag."],
  ["tekstdoel", "Wat is het doel van deze tekst?", ["Uitleggen hoe iets werkt", "De lezer overhalen", "Een spannend verhaal vertellen", "Reclame maken voor een boottocht"], "De tekst legt stap voor stap uit wat er in een sluis gebeurt."]])

add(2, "Oproep: wie helpt mee in de schooltuin?", """
De schooltuin achter het fietsenhok ligt er al een jaar verlaten bij. Dat is zonde, want er is plek voor groente, bloemen en een insectenhotel. We zoeken ouders en kinderen die op zaterdag 14 maart willen helpen met wieden en zaaien. Gereedschap is er genoeg, maar neem zelf handschoenen mee. Voor soep en brood wordt gezorgd. Opgeven kan bij juf Samira.""",
 [["tekstdoel", "Wat wil de schrijver met deze tekst?", ["Mensen vragen om te komen helpen", "Vertellen hoe je groente kweekt", "Klagen over het onkruid", "Soep verkopen"], "Het is een oproep: we zoeken ouders en kinderen."],
  ["conclusie", "Wat moet je zelf meenemen?", ["Handschoenen", "Gereedschap", "Soep en brood", "Zaadjes"], "Gereedschap is er, eten wordt geregeld. Alleen handschoenen neem je zelf mee."],
  ["woordbetekenis", "Wat betekent \"ligt er verlaten bij\"?", ["Niemand doet er iets mee", "Er groeit heel veel groente", "Hij is pas aangelegd", "Hij is op slot"], "Verlaten betekent dat er niemand komt."]])

add(2, "De eerste keer alleen met de trein", """
Sam mocht voor het eerst alleen met de trein naar zijn tante. Op het bord stond spoor 4, maar toen hij daar aankwam, riep een stem om dat de trein vanaf spoor 7 vertrok. Hij rende de trap op en weer af. De deuren piepten al. Een conducteur hield zijn hand ertussen en knikte. Hijgend liet Sam zich op een bank vallen. Zijn kaartje zat nog in zijn vuist geklemd.""",
 [["conclusie", "Heeft Sam de trein gehaald?", ["Ja, op het nippertje", "Nee, hij was te laat", "Nee, hij stond op het verkeerde spoor", "Dat weet je niet"], "De conducteur houdt de deur open en Sam valt op een bank in de trein."],
  ["conclusie", "Waarom moest Sam rennen?", ["De trein vertrok van een ander spoor", "Hij had zijn kaartje vergeten", "Hij was te laat van huis gegaan", "De trap was kapot"], "Het bord zei spoor 4, maar het werd spoor 7."],
  ["verwijswoord", "\"Een conducteur hield zijn hand ertussen.\" Waartussen?", ["Tussen de deuren", "Tussen de sporen", "Tussen de banken", "Tussen de trappen"], "De zin ervoor gaat over de deuren die al piepten."]])

add(2, "Hoe een regenboog ontstaat", """
Een regenboog zie je als de zon schijnt terwijl het regent. Zonlicht lijkt wit, maar het bestaat uit alle kleuren door elkaar. In een regendruppel buigt het licht af. Elke kleur buigt een klein beetje anders, waardoor de kleuren naast elkaar komen te liggen. Je ziet de boog alleen als je met je rug naar de zon staat. Rood zit altijd aan de buitenkant en paars aan de binnenkant.""",
 [["hoofdgedachte", "Waar gaat de tekst over?", ["Hoe een regenboog ontstaat", "Dat regen nodig is voor planten", "Welke kleur het mooist is", "Waarom de zon schijnt"], "De tekst legt uit wat er met zonlicht in regendruppels gebeurt."],
  ["conclusie", "Je staat met je gezicht naar de zon en het regent. Zie je de regenboog?", ["Nee, je moet je omdraaien", "Ja, recht voor je", "Ja, maar alleen rood", "Alleen als het hard regent"], "Je ziet de boog alleen met je rug naar de zon."],
  ["feitmening", "Welke zin is een feit?", ["Rood zit aan de buitenkant van de boog", "Een regenboog is het mooiste wat er is", "Regen is vervelend", "Paars is een saaie kleur"], "De volgorde van de kleuren kun je controleren."]])

add(2, "Krant: gymzaal dicht na lekkage", """
De gymzaal aan de Beukenlaan is deze week gesloten. Door de zware regen van zondag is het dak gaan lekken. Maandagochtend stond er een laag water op de vloer. De gemeente laat het dak deze week repareren. Daarna moet de houten vloer nog drogen. Scholen en sportclubs wijken uit naar de sporthal in het centrum. Naar verwachting gaat de zaal over twee weken weer open.""",
 [["volgorde", "Wat moet er gebeuren nadat het dak is gerepareerd?", ["De vloer moet drogen", "De scholen wijken uit", "Het gaat regenen", "De zaal gaat dicht"], "Er staat: daarna moet de houten vloer nog drogen."],
  ["woordbetekenis", "Wat betekent \"wijken uit naar\"?", ["Gaan tijdelijk ergens anders heen", "Betalen voor", "Klagen bij", "Wachten op"], "Ze kunnen niet in de gymzaal, dus ze gaan naar de sporthal."],
  ["tekstdoel", "Wat voor soort tekst is dit?", ["Een nieuwsbericht", "Een reclame", "Een verhaal", "Een recept"], "De tekst vertelt kort wat er gebeurd is, waar en wanneer."]])

add(2, "Huiswerk in groep 8?", """
Sommige ouders vinden dat kinderen in groep 8 elke dag huiswerk moeten krijgen. Zo wennen ze alvast aan de brugklas, zeggen zij. Anderen vinden dat kinderen na school vrij moeten zijn om te spelen en te sporten. Onze school kiest een middenweg. Kinderen krijgen één keer per week een taak mee en leren die zelf in te plannen. Daarmee oefenen ze het plannen, zonder dat elke middag vol zit.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["De school geeft een beetje huiswerk, zodat kinderen leren plannen", "Huiswerk is slecht voor kinderen", "Alle ouders willen elke dag huiswerk", "De brugklas is moeilijk"], "De tekst noemt twee meningen en legt uit wat de school kiest."],
  ["woordbetekenis", "Wat is een \"middenweg\"?", ["Een oplossing tussen twee meningen in", "De kortste route naar school", "Een taak voor thuis", "Een regel voor de brugklas"], "De school kiest niet voor elke dag en niet voor nooit, maar ertussenin."],
  ["verwijswoord", "\"Zo wennen ze alvast aan de brugklas, zeggen zij.\" Wie zijn \"zij\"?", ["De ouders die elke dag huiswerk willen", "De kinderen", "De leraren", "De ouders die tegen huiswerk zijn"], "\"Zij\" wijst terug naar de ouders uit de eerste zin."]])

add(2, "Waarom katten spinnen", """
Een kat spint als hij zich prettig voelt, bijvoorbeeld op schoot. Maar katten spinnen ook bij de dierenarts, terwijl ze dan juist bang zijn. Onderzoekers denken daarom dat spinnen de kat helpt om rustig te worden. Het geluid ontstaat doordat spieren in de keel heel snel aanspannen en ontspannen. Kittens kunnen het al als ze twee dagen oud zijn. Zo laten ze hun moeder weten dat alles goed gaat.""",
 [["conclusie", "Waarom denken onderzoekers dat spinnen een kat rustig maakt?", ["Katten spinnen ook als ze bang zijn", "Katten spinnen alleen op schoot", "Kittens spinnen heel hard", "De dierenarts aait de kat"], "Als een kat bij de dierenarts spint, is hij niet blij. Dus spinnen heeft nog een ander doel."],
  ["verwijswoord", "\"Kittens kunnen het al als ze twee dagen oud zijn.\" Wat kunnen ze?", ["Spinnen", "Lopen", "Zien", "Jagen"], "\"Het\" wijst terug naar het spinnen waar de tekst over gaat."],
  ["feitmening", "Welke zin is een mening?", ["Een spinnende kat is het gezelligste geluid dat er is", "Kittens spinnen als ze twee dagen oud zijn", "Het geluid komt uit de keel", "Katten spinnen ook bij de dierenarts"], "Wat gezellig is, vindt iedereen anders."]])

# ---------------- niveau 3 ----------------
add(3, "Minder verpakking, meer afval?", """
Een supermarkt haalde vorig jaar het plastic om de komkommers weg. Klanten waren tevreden, maar na een paar maanden bleek dat er meer komkommers werden weggegooid. Zonder folie drogen ze sneller uit. De supermarkt stond voor een lastige keuze: minder plastic of minder verspild voedsel. Uiteindelijk koos de winkel ervoor de komkommers vaker en in kleinere aantallen te laten bezorgen. Zo liggen ze korter in het schap en is de folie niet meer nodig.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte van de tekst?", ["Een oplossing voor het ene probleem kan een ander probleem veroorzaken", "Plastic is altijd slecht", "Komkommers zijn snel bedorven", "Klanten willen geen plastic"], "Minder plastic gaf meer weggegooid eten. Daar gaat de hele tekst over."],
  ["conclusie", "Waarom is de folie door de nieuwe aanpak niet meer nodig?", ["De komkommers liggen korter in de winkel", "De komkommers zijn kleiner geworden", "Klanten kopen meer komkommers", "De winkel verkoopt geen komkommers meer"], "Ze worden vaker bezorgd, dus ze drogen niet uit voordat ze verkocht zijn."],
  ["woordbetekenis", "Wat betekent \"verspild\"?", ["Weggegooid zonder dat het gebruikt is", "Goedkoop verkocht", "Lang bewaard", "Netjes ingepakt"], "Verspild voedsel is eten dat niemand opeet."]])

add(3, "De klok een uur terug", """
Twee keer per jaar verzetten we de klok. In maart gaat hij een uur vooruit, in oktober een uur terug. De zomertijd is ooit bedacht om energie te besparen: als het 's avonds langer licht is, hoeven de lampen later aan. Tegenwoordig is dat voordeel klein, omdat lampen veel zuiniger zijn geworden. Tegenstanders wijzen erop dat veel mensen na het verzetten dagenlang slechter slapen. Voorstanders vinden de lange zomeravonden juist de moeite waard.""",
 [["conclusie", "Waarom levert de zomertijd nu minder op dan vroeger?", ["Lampen gebruiken veel minder stroom", "Mensen slapen slechter", "De zomers zijn korter", "De klok loopt niet meer gelijk"], "Het doel was energie besparen op verlichting. Zuinige lampen maken dat voordeel klein."],
  ["feitmening", "Welke zin is een mening?", ["De lange zomeravonden zijn het verzetten waard", "In maart gaat de klok een uur vooruit", "Lampen zijn zuiniger geworden", "We verzetten de klok twee keer per jaar"], "Of iets de moeite waard is, vindt iemand. De andere zinnen kun je controleren."],
  ["tekstdoel", "Wat doet de schrijver in deze tekst?", ["Uitleggen en beide kanten laten zien", "De lezer overhalen de zomertijd af te schaffen", "Een grappig verhaal vertellen", "Reclame maken voor zuinige lampen"], "De schrijver noemt voorstanders en tegenstanders en kiest zelf niet."]])

add(3, "De proef van de juf", """
Juf Hanneke zette twee potten met tuinkers op de vensterbank. De ene kreeg elke dag water, de andere ook, maar die stond onder een kartonnen doos. Na een week waren de plantjes in het licht kort en donkergroen. Die onder de doos waren lang, slap en geel. 'Ze hebben zich uitgerekt om licht te zoeken,' legde de juf uit. 'Maar zonder licht kunnen ze geen voedsel maken, dus sterk worden ze niet.'""",
 [["conclusie", "Wat wilde de juf met deze proef laten zien?", ["Dat planten licht nodig hebben om goed te groeien", "Dat tuinkers lekker is", "Dat planten zonder water doodgaan", "Dat een doos planten beschermt"], "Het enige verschil tussen de potten was licht. Dat bepaalde hoe ze groeiden."],
  ["conclusie", "Waarom kregen beide potten evenveel water?", ["Zo kan het verschil alleen door het licht komen", "De juf had maar één gieter", "Tuinkers heeft veel water nodig", "Anders werd de doos nat"], "Bij een eerlijke proef verander je maar één ding."],
  ["verwijswoord", "\"Die onder de doos waren lang, slap en geel.\" Waar verwijst \"die\" naar?", ["De plantjes onder de doos", "De potten", "De dozen", "De plantjes in het licht"], "\"Die\" wijst naar de plantjes, en wel die onder de doos stonden."]])

add(3, "Stilte in de bieb", """
Vroeger moest het in een bibliotheek muisstil zijn. Wie fluisterde, kreeg al een strenge blik. Tegenwoordig zijn veel bibliotheken ingericht als ontmoetingsplek, met een koffiehoek, werktafels en zelfs een podium. Niet iedereen is daar blij mee. Wie rustig wil studeren, wordt afgeleid door pratende bezoekers. Sommige bibliotheken hebben daarom een aparte stilteruimte gemaakt. Op die manier proberen ze beide groepen tevreden te houden.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Bibliotheken zijn drukker geworden en zoeken een oplossing voor wie stilte wil", "In een bibliotheek moet je stil zijn", "Bibliotheken verkopen koffie", "Studeren kan alleen thuis"], "De tekst vergelijkt vroeger en nu en noemt de oplossing: een stilteruimte."],
  ["woordbetekenis", "Wat is een \"ontmoetingsplek\"?", ["Een plek waar mensen bij elkaar komen", "Een plek waar het stil is", "Een winkel", "Een leslokaal"], "Ontmoeten is elkaar zien en spreken."],
  ["verwijswoord", "\"Niet iedereen is daar blij mee.\" Waarmee?", ["Dat de bibliotheek een ontmoetingsplek is geworden", "Met de strenge blik", "Met de stilteruimte", "Met het fluisteren"], "\"Daar\" wijst terug naar de nieuwe inrichting uit de zin ervoor."]])

add(3, "De langste nacht", """
Het was half vier toen Lotte wakker schrok. Buiten sloeg iets tegen de tent. Ze hield haar adem in. Daar was het weer: een doffe klap, en daarna geritsel. Naast haar snurkte haar broer gewoon door. Ze zocht op de tast haar zaklamp en ritste de tent een klein stukje open. In de lichtbundel stond een schaap, dat rustig aan het scheerlijn stond te knabbelen. Lotte liet zich achterover vallen en lachte in haar slaapzak.""",
 [["conclusie", "Waardoor kwam het geluid?", ["Een schaap trok aan het touw van de tent", "Het stormde", "Haar broer maakte een grap", "Er liep een inbreker rond"], "In het licht van de zaklamp ziet ze een schaap dat aan de scheerlijn knabbelt."],
  ["conclusie", "Hoe verandert het gevoel van Lotte in dit verhaal?", ["Van bang naar opgelucht", "Van blij naar boos", "Van verdrietig naar bang", "Van boos naar verdrietig"], "Eerst houdt ze haar adem in. Aan het eind lacht ze."],
  ["woordbetekenis", "Wat betekent \"op de tast\"?", ["Voelend met je handen, zonder te zien", "Heel snel", "Met veel lawaai", "Met je ogen dicht van angst"], "Het is donker. Ze voelt met haar handen waar de zaklamp ligt."]])

add(3, "Waarom Nederland zoveel fietsen heeft", """
In Nederland zijn meer fietsen dan mensen. Dat komt niet alleen doordat het land vlak is. In de jaren zeventig kwamen er steeds meer auto's en vielen er veel verkeersdoden, ook onder kinderen. Bewoners gingen de straat op en eisten veiliger wegen. Gemeenten legden daarna aparte fietspaden aan en maakten binnensteden autoluw. Omdat fietsen daardoor veilig en snel werd, bleven mensen het doen. Andere landen komen nu kijken hoe dat is aangepakt.""",
 [["conclusie", "Wat was de belangrijkste reden dat er fietspaden kwamen?", ["Mensen protesteerden tegen de vele verkeersongelukken", "Het land is vlak", "Auto's waren te duur", "Andere landen vroegen erom"], "Er vielen veel verkeersdoden en bewoners eisten veiliger wegen."],
  ["woordbetekenis", "Wat betekent \"autoluw\"?", ["Met weinig auto's", "Alleen voor auto's", "Zonder fietsen", "Met veel parkeerplaatsen"], "Luw betekent rustig. In een autoluwe stad rijden weinig auto's."],
  ["volgorde", "Wat gebeurde er het eerst?", ["Er kwamen steeds meer auto's", "Gemeenten legden fietspaden aan", "Andere landen kwamen kijken", "Bewoners gingen de straat op"], "Eerst meer auto's en ongelukken, toen protest, toen fietspaden."]])

add(3, "Advertentie: de Slimme Fles", """
Vergeet nooit meer te drinken! De Slimme Fles geeft een lichtje als je een uur niets hebt gedronken. Negen van de tien gebruikers zeggen dat ze zich fitter voelen. De fles is er in zes kleuren en past in elke rugzak. Deze week krijg je er een gratis draagriem bij. Wacht niet te lang, want op is op.""",
 [["tekstdoel", "Wat is het doel van deze tekst?", ["De lezer overhalen iets te kopen", "Uitleggen waarom water gezond is", "Vertellen hoe de fles gemaakt wordt", "Waarschuwen voor te weinig drinken"], "Het is een advertentie. Alles in de tekst moet je zin geven om te kopen."],
  ["feitmening", "Welke zin kun je controleren?", ["De fles is er in zes kleuren", "Je voelt je er fitter door", "Het is de handigste fles die er is", "Je wilt nooit meer een andere fles"], "Het aantal kleuren kun je tellen. De rest is een belofte of een mening."],
  ["conclusie", "Waarom staat er \"op is op\"?", ["Om de lezer snel te laten beslissen", "Omdat de fles snel leeg is", "Omdat de winkel dichtgaat", "Omdat de draagriem klein is"], "Wie denkt dat iets bijna op is, koopt sneller."]])

add(3, "Eerlijk delen", """
Drie vrienden vonden op straat een briefje van twintig euro. Jip wilde het in drieën delen. Fenna vond dat zij het meeste moest krijgen, omdat zij het had zien liggen. Milan zei niets en wees naar de overkant. Daar liep een oudere man met zijn hoofd naar de grond, terwijl hij telkens in zijn jaszakken voelde. De drie keken elkaar aan. Even later stak Fenna als eerste de straat over.""",
 [["conclusie", "Wat gaan de vrienden waarschijnlijk doen?", ["Het geld teruggeven aan de man", "Het geld in drieën delen", "Het geld aan Fenna geven", "Weglopen met het geld"], "De man zoekt iets. Fenna, die het meeste wilde, steekt als eerste over naar hem."],
  ["conclusie", "Waarom wijst Milan naar de overkant?", ["Hij denkt dat het geld van die man is", "Hij wil daar gaan spelen", "Hij ziet een winkel", "Hij wil de anderen afleiden"], "De man kijkt naar de grond en voelt in zijn zakken. Hij is iets kwijt."],
  ["verwijswoord", "\"omdat zij het had zien liggen\" Wat is \"het\"?", ["Het briefje van twintig euro", "Het hoofd van de man", "De straat", "De jaszak"], "\"Het\" wijst terug naar het briefje dat ze vonden."]])

add(3, "Schermtijd", """
Veel ouders maken zich zorgen over hoe lang hun kind naar een scherm kijkt. Toch zegt het aantal uren niet alles. Een kind dat een uur een filmpje monteert, doet iets anders dan een kind dat een uur door korte video's veegt. Bij het eerste denk je na en maak je iets. Bij het tweede kies je steeds opnieuw, zonder dat je iets onthoudt. Deskundigen raden daarom aan om minder op de klok te letten en vaker te vragen: wat doe je eigenlijk?""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Wat je op een scherm doet, is belangrijker dan hoe lang", "Kinderen kijken te veel naar schermen", "Video's kijken is slecht", "Ouders moeten strenger zijn"], "De tekst zegt dat het aantal uren niet alles zegt. Het gaat om wat je doet."],
  ["verwijswoord", "\"Bij het eerste denk je na en maak je iets.\" Wat is \"het eerste\"?", ["Een filmpje monteren", "Door video's vegen", "Op de klok letten", "Je zorgen maken"], "De zin ervoor noemt eerst monteren en dan vegen."],
  ["feitmening", "Welke zin is een mening?", ["Ouders moeten minder op de klok letten", "Veel ouders maken zich zorgen", "Bij monteren maak je iets", "Sommige kinderen kijken korte video's"], "Wat ouders moeten doen, is een advies. Daar kun je het mee oneens zijn."]])

add(3, "De getijdenmolen", """
Lang voordat er elektriciteit was, gebruikten mensen aan de kust het getij om graan te malen. Bij vloed stroomde het zeewater een afgesloten kom in. Zodra het eb werd, ging er een schuif open. Het water liep terug naar zee en dreef daarbij een waterrad aan. Zo'n molen kon dus alleen op vaste uren draaien, en die uren verschoven elke dag. De molenaar moest zijn werktijden aanpassen aan de maan, niet aan de zon.""",
 [["conclusie", "Waarom moest de molenaar zich aanpassen aan de maan?", ["De maan bepaalt wanneer het eb en vloed is", "Hij werkte alleen 's nachts", "Het graan groeit bij maanlicht", "De molen stond op een heuvel"], "De molen draait op het getij. Eb en vloed hangen samen met de maan."],
  ["volgorde", "Wanneer draaide het waterrad?", ["Als het water terugliep naar zee", "Als het water de kom in stroomde", "Als de schuif dicht was", "Als het vloed was"], "Bij eb ging de schuif open en dreef het teruglopende water het rad aan."],
  ["woordbetekenis", "Wat betekent \"dreef aan\"?", ["Liet draaien", "Hield tegen", "Maakte nat", "Maakte schoon"], "Het water zette het rad in beweging."]])

add(3, "Een klacht", """
Geachte mevrouw De Boer, op 3 maart bestelde ik bij uw webwinkel een rugzak voor mijn dochter. Volgens uw website zou hij binnen twee werkdagen bezorgd worden. Het is nu drie weken later en ik heb nog niets ontvangen. Op twee e-mails heb ik geen antwoord gekregen. Ik verzoek u de rugzak deze week alsnog te sturen of het bedrag van 39 euro terug te storten. Met vriendelijke groet, R. Bakker.""",
 [["tekstdoel", "Wat wil de schrijver bereiken?", ["Dat de winkel de rugzak stuurt of het geld teruggeeft", "Dat anderen niet bij de winkel kopen", "Dat mevrouw De Boer ontslagen wordt", "Dat de winkel een andere rugzak stuurt"], "De schrijver vraagt om twee mogelijke oplossingen."],
  ["conclusie", "Waarom noemt de schrijver de twee e-mails?", ["Om te laten zien dat hij al eerder geduldig contact zocht", "Om te laten zien dat hij goed kan typen", "Omdat hij het adres kwijt is", "Omdat de rugzak per e-mail komt"], "Het maakt de klacht sterker: hij heeft het al twee keer netjes gevraagd."],
  ["woordbetekenis", "Wat betekent \"alsnog\"?", ["Toch nog, ook al is het laat", "Meteen", "Nooit meer", "Gratis"], "De rugzak had er al moeten zijn. Alsnog betekent: nu toch nog."]])

add(3, "Wolven in Nederland", """
Sinds 2019 leven er weer wolven in Nederland. Natuurbeschermers zijn daar blij mee, omdat de wolf hoort bij een gezond natuurgebied. Hij jaagt op herten en zwijnen, waardoor jonge bomen meer kans krijgen. Schapenhouders denken er anders over. Zij verliezen dieren en moeten dure hekken plaatsen. De overheid vergoedt de schade en betaalt mee aan de hekken. Toch blijft het een onderwerp waar mensen fel over van mening verschillen.""",
 [["conclusie", "Waarom krijgen jonge bomen meer kans als er wolven zijn?", ["Er zijn minder herten die de boompjes opeten", "Wolven planten bomen", "Schapen eten geen bomen meer", "Hekken beschermen de bomen"], "De wolf jaagt op herten en zwijnen. Die eten jonge bomen."],
  ["feitmening", "Welke zin is een feit?", ["De overheid betaalt mee aan hekken", "De wolf hoort hier niet thuis", "Wolven zijn prachtige dieren", "Schapenhouders overdrijven"], "Wat de overheid betaalt, kun je nakijken. De andere zinnen zijn meningen."],
  ["tekstdoel", "Wat doet de schrijver in deze tekst?", ["Twee kanten van een kwestie laten zien", "De lezer overhalen om voor de wolf te zijn", "De lezer bang maken", "Vertellen hoe je een hek bouwt"], "Zowel natuurbeschermers als schapenhouders komen aan het woord."]])
