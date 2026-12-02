# Tweede reeks korte leesteksten in drie niveaus. Eigen teksten.
T3 = []
def add(nv, titel, tekst, vragen):
    T3.append({"t": titel, "p": " ".join(tekst.split()), "q": vragen, "nv": nv})

# ---------------- niveau 1 ----------------
add(1, "De moestuin van opa", """
Opa heeft een kleine moestuin achter zijn huis. In het voorjaar zaait hij wortels, sla en bonen. Elke avond geeft hij de plantjes water. Slakken vinden de sla ook lekker. Daarom legt opa eierschalen om de plantjes heen. Daar kruipen slakken niet graag overheen. In de zomer mag Tess helpen met oogsten.""",
 [["conclusie", "Waarom legt opa eierschalen om de sla?", ["Om de slakken weg te houden", "Om de sla te voeden", "Omdat het mooi staat", "Om de grond warm te houden"], "Slakken kruipen niet graag over eierschalen."],
  ["volgorde", "Wat gebeurt er in de zomer?", ["Tess helpt met oogsten", "Opa zaait wortels", "Opa legt eierschalen neer", "De slakken komen"], "De laatste zin gaat over de zomer."],
  ["verwijswoord", "\"Daar kruipen slakken niet graag overheen.\" Waaroverheen?", ["Over de eierschalen", "Over de sla", "Over de bonen", "Over het water"], "\"Daar\" wijst terug naar de eierschalen."]])

add(1, "Uitnodiging", """
Hoi Finn! Ik word elf en dat ga ik vieren. Het feest is op zaterdag 6 juni van twee tot vijf uur. We gaan bowlen en daarna eten we patat. Trek sokken aan, want je krijgt bowlingschoenen. Laat je voor woensdag weten of je komt? Dan kan mijn moeder de baan reserveren. Groetjes van Sven.""",
 [["tekstdoel", "Waarom schrijft Sven dit?", ["Om Finn uit te nodigen voor zijn feest", "Om te vertellen hoe bowlen werkt", "Om Finn te bedanken", "Om patat te bestellen"], "Het is een uitnodiging met dag, tijd en wat ze gaan doen."],
  ["conclusie", "Waarom moet Finn voor woensdag antwoorden?", ["De moeder van Sven moet de baan reserveren", "Het feest is op woensdag", "Sven is woensdag jarig", "Anders zijn de schoenen op"], "Er staat: dan kan mijn moeder de baan reserveren."],
  ["volgorde", "Wat doen ze eerst op het feest?", ["Bowlen", "Patat eten", "Sokken kopen", "Naar huis gaan"], "Ze gaan bowlen en daarna eten ze patat."]])

add(1, "De giraf", """
De giraf is het hoogste dier dat op het land leeft. Een volwassen giraf kan wel vijf meter hoog worden. Met zijn lange nek kan hij bij bladeren waar andere dieren niet bij kunnen. Drinken is lastig. De giraf moet dan zijn voorpoten ver uit elkaar zetten. Zo staat hij heel wankel en moet hij goed opletten of er geen leeuw in de buurt is.""",
 [["conclusie", "Waarom is drinken gevaarlijk voor een giraf?", ["Hij staat dan wankel en kan niet snel wegrennen", "Het water is te koud", "Hij kan niet zwemmen", "Zijn nek is te kort"], "Met zijn poten wijd staat hij wankel. Dan is een leeuw gevaarlijk."],
  ["woordbetekenis", "Wat betekent \"wankel\"?", ["Niet stevig", "Heel hoog", "Heel snel", "Erg moe"], "Wie wankel staat, kan makkelijk omvallen."],
  ["feitmening", "Welke zin is een feit?", ["Een giraf kan vijf meter hoog worden", "De giraf is het mooiste dier", "Giraffen zijn grappig", "Een lange nek is onhandig"], "De hoogte kun je meten."]])

add(1, "Lekke band", """
Op weg naar school hoorde Roos een sissend geluid. Haar achterband werd steeds zachter. Ze stapte af en liep het laatste stuk. Na school hielp de conciërge haar. Hij hield de binnenband in een emmer water. Bij het gaatje kwamen er belletjes omhoog. Daar plakte hij een plakker op. Een kwartier later kon Roos weer fietsen.""",
 [["conclusie", "Waarom hield de conciërge de band in het water?", ["Om het gaatje te vinden", "Om de band schoon te maken", "Om de band af te koelen", "Om de plakker nat te maken"], "Waar belletjes omhoog komen, ontsnapt lucht. Daar zit het gat."],
  ["volgorde", "Wat gebeurde er het eerst?", ["Roos hoorde een sissend geluid", "De conciërge plakte de band", "Roos liep naar school", "Er kwamen belletjes omhoog"], "Het verhaal begint met het geluid."],
  ["verwijswoord", "\"Daar plakte hij een plakker op.\" Waarop?", ["Op het gaatje", "Op de emmer", "Op het zadel", "Op het water"], "\"Daar\" wijst naar de plek van het gaatje."]])

add(1, "Het weerbericht", """
Vandaag begint de dag grijs en fris. In de ochtend valt er op veel plaatsen regen. Rond de middag trekt de regen weg naar het oosten. Daarna breekt de zon door en wordt het vijftien graden. Vanavond koelt het snel af. Morgen blijft het de hele dag droog en zonnig.""",
 [["conclusie", "Wanneer kun je vandaag het best buiten spelen?", ["In de middag", "In de ochtend", "Heel vroeg", "Dat kan vandaag niet"], "In de ochtend regent het. Na de middag schijnt de zon."],
  ["tekstdoel", "Waarvoor is deze tekst bedoeld?", ["Om te vertellen wat voor weer het wordt", "Om te waarschuwen voor storm", "Om te vertellen over het klimaat", "Om een paraplu te verkopen"], "Het is een weerbericht."],
  ["woordbetekenis", "Wat betekent \"koelt af\"?", ["Het wordt kouder", "Het wordt warmer", "Het gaat waaien", "Het wordt donker"], "Afkoelen is kouder worden."]])

add(1, "Oma's oude telefoon", """
Bij oma thuis staat een telefoon met een draaischijf. Jayden snapt er niets van. Er zitten geen knoppen op en er is geen scherm. Oma laat zien hoe het moet. Je steekt je vinger in een gaatje en draait de schijf helemaal rond. Dat doe je voor elk cijfer. Jayden vindt het grappig, maar ook erg langzaam.""",
 [["feitmening", "Welke zin is een mening?", ["De telefoon is erg langzaam", "De telefoon heeft een draaischijf", "Er zit geen scherm op", "Je draait de schijf rond voor elk cijfer"], "Of iets langzaam is, vindt Jayden. De rest kun je zien."],
  ["verwijswoord", "\"Dat doe je voor elk cijfer.\" Wat doe je?", ["Je vinger in een gaatje steken en de schijf ronddraaien", "Op een knop drukken", "Het scherm aanraken", "Oma om hulp vragen"], "\"Dat\" wijst naar de zin ervoor."],
  ["conclusie", "Waarom snapt Jayden de telefoon eerst niet?", ["Hij kent alleen telefoons met knoppen of een scherm", "De telefoon is kapot", "Oma legt het niet uit", "Hij kan geen cijfers lezen"], "Hij ziet geen knoppen en geen scherm, zoals hij gewend is."]])

add(1, "De bakker", """
Een bakker begint al om drie uur 's nachts. Eerst maakt hij het deeg. Dat moet een tijd rusten, zodat het kan rijzen. Daarna vormt hij de broden en schuift ze in de oven. Om zes uur liggen de eerste broden klaar. Als de winkel om zeven uur opengaat, ruikt de hele straat naar vers brood.""",
 [["volgorde", "Wat doet de bakker nadat het deeg heeft gerust?", ["Hij vormt de broden", "Hij maakt het deeg", "Hij opent de winkel", "Hij gaat slapen"], "Na het rusten vormt hij de broden en gaan ze de oven in."],
  ["woordbetekenis", "Wat betekent \"rijzen\"?", ["Groter en luchtiger worden", "Bruin worden", "Afkoelen", "Hard worden"], "Deeg dat rijst, wordt groter."],
  ["conclusie", "Waarom begint een bakker zo vroeg?", ["Dan is het brood klaar als de winkel opengaat", "Dan is het koeler in de bakkerij", "Dan zijn er geen klanten", "Omdat hij niet kan slapen"], "Het maken duurt uren en de winkel gaat om zeven uur open."]])

add(1, "Gevonden!", """
Gevonden op het schoolplein: een rode drinkbeker met een dinosaurus erop. Hij lag onder de glijbaan. Er staat geen naam op. De beker staat nu bij de conciërge in de bak met gevonden voorwerpen. Daar liggen ook nog drie handschoenen en een gymschoen. Is er iets van jou bij? Kom het dan voor vrijdag ophalen.""",
 [["tekstdoel", "Waarom is deze tekst geschreven?", ["Zodat de eigenaar zijn spullen komt ophalen", "Om iets te verkopen", "Om kinderen straf te geven", "Om te vertellen over dinosaurussen"], "De schrijver wil dat de eigenaar zich meldt."],
  ["conclusie", "Waarom weet niemand van wie de beker is?", ["Er staat geen naam op", "Hij is kapot", "Hij is heel oud", "Hij lag buiten school"], "Er staat: er staat geen naam op."],
  ["verwijswoord", "\"Hij lag onder de glijbaan.\" Wat lag daar?", ["De drinkbeker", "De dinosaurus", "De gymschoen", "De conciërge"], "\"Hij\" wijst naar de drinkbeker uit de eerste zin."]])

add(1, "Vleermuizen", """
Vleermuizen zijn de enige zoogdieren die echt kunnen vliegen. Overdag hangen ze ondersteboven te slapen, bijvoorbeeld op een zolder of in een holle boom. Als het donker wordt, gaan ze op jacht naar insecten. Ze maken heel hoge piepjes die wij niet kunnen horen. Aan de echo horen ze waar een mug of een mot vliegt.""",
 [["conclusie", "Hoe vindt een vleermuis zijn eten in het donker?", ["Hij luistert naar de echo van zijn piepjes", "Hij ruikt de insecten", "Hij ziet heel goed", "Hij wacht tot het licht wordt"], "Aan de echo hoort hij waar een insect vliegt."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Hoe vleermuizen leven en jagen", "Welke insecten er zijn", "Dat zolders donker zijn", "Hoe je een vleermuis vangt"], "Alle zinnen gaan over vleermuizen."],
  ["feitmening", "Welke zin is een mening?", ["Vleermuizen zijn enge dieren", "Vleermuizen jagen op insecten", "Vleermuizen slapen overdag", "Vleermuizen kunnen vliegen"], "Of iets eng is, vindt iemand."]])

add(1, "Samen opruimen", """
Na de tekenles was het lokaal een puinhoop. Overal lagen snippers en de tafels zaten onder de verf. De juf verdeelde de klas in vier groepjes. Het ene groepje veegde de vloer, het andere waste de kwasten. Na tien minuten was alles schoon. 'Zie je wel,' zei de juf, 'samen gaat het vier keer zo snel.'""",
 [["hoofdgedachte", "Wat wil de juf de klas laten zien?", ["Als je samenwerkt, ben je sneller klaar", "Tekenen maakt veel rommel", "Verf gaat moeilijk van tafels", "Opruimen is saai"], "Dat zegt ze aan het eind: samen gaat het sneller."],
  ["woordbetekenis", "Wat is een \"puinhoop\" in deze tekst?", ["Een grote rommel", "Een stapel stenen", "Een mooie tekening", "Een kast met verf"], "Overal lagen snippers en verf. Het was een rommel."],
  ["volgorde", "Wat deed de juf voordat het opruimen begon?", ["Ze verdeelde de klas in groepjes", "Ze waste de kwasten", "Ze veegde de vloer", "Ze gaf een compliment"], "Eerst maakte ze groepjes. Daarna ging iedereen aan het werk."]])

# ---------------- niveau 2 ----------------
add(2, "Bijen tellen", """
Elk voorjaar vragen onderzoekers aan mensen in heel Nederland om een half uur bijen te tellen in hun tuin. Iedereen kan meedoen, ook met een balkon. Je noteert welke soorten je ziet en geeft dat door op een website. Doordat duizenden mensen tegelijk tellen, krijgen onderzoekers een beeld dat ze zelf nooit zouden kunnen maken. Zo zien ze welke soorten het moeilijk hebben en waar extra bloemen nodig zijn.""",
 [["conclusie", "Waarom vragen onderzoekers hulp van gewone mensen?", ["Samen kunnen ze op veel meer plekken tegelijk tellen", "Onderzoekers kennen geen bijen", "Mensen hebben mooiere tuinen", "Het tellen is te gevaarlijk"], "Duizenden tellers geven een beeld dat onderzoekers alleen niet kunnen maken."],
  ["tekstdoel", "Wat is het doel van de tekst?", ["Uitleggen wat de bijentelling is en waarom die nuttig is", "Waarschuwen voor bijensteken", "Honing verkopen", "Een verhaal over een tuin vertellen"], "De tekst geeft informatie over de telling en het nut ervan."],
  ["verwijswoord", "\"Zo zien ze welke soorten het moeilijk hebben.\" Wie zijn \"ze\"?", ["De onderzoekers", "De bijen", "De tuinen", "De bloemen"], "Het zijn de onderzoekers die de gegevens bekijken."]])

add(2, "De kluis", """
In de gang van de school staat sinds maandag een kluis met twintig kleine deurtjes. Elke ochtend leggen de kinderen van groep 8 daar hun telefoon in. Om drie uur krijgen ze hem terug. Eerst werd er flink gemopperd. Na twee weken merkte juf Anouk dat er in de pauze weer werd gevoetbald en getikt. 'Vroeger stonden ze in groepjes naar een scherm te kijken,' vertelde ze.""",
 [["conclusie", "Wat veranderde er in de pauze?", ["Kinderen gingen weer samen spelen", "Kinderen gingen meer mopperen", "Er werd niet meer gevoetbald", "De pauze werd korter"], "Er werd weer gevoetbald en getikt in plaats van naar schermen gekeken."],
  ["volgorde", "Hoe reageerden de kinderen in het begin?", ["Ze mopperden", "Ze waren blij", "Ze gingen voetballen", "Ze merkten niets"], "Er staat: eerst werd er flink gemopperd."],
  ["verwijswoord", "\"Om drie uur krijgen ze hem terug.\" Wat krijgen ze terug?", ["Hun telefoon", "De kluis", "De sleutel", "De bal"], "\"Hem\" wijst terug naar de telefoon."]])

add(2, "Recept of reclame?", """
Op de verpakking van ontbijtgranen staat vaak een vrolijk figuurtje en woorden als 'vol energie' en 'bron van vitamines'. Dat klinkt gezond. Wie het lijstje op de achterkant leest, ziet soms iets anders. In sommige pakken zit per kom net zo veel suiker als in drie koekjes. Fabrikanten mogen de voorkant mooi maken, maar wat op de achterkant staat, moet kloppen. Daar vind je dus de echte informatie.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["De achterkant van een verpakking vertelt meer dan de voorkant", "Ontbijtgranen zijn ongezond", "Koekjes bevatten suiker", "Vitamines geven energie"], "De tekst vergelijkt de mooie voorkant met het eerlijke lijstje achterop."],
  ["conclusie", "Waarom staat er een vrolijk figuurtje op het pak?", ["Om het product aantrekkelijk te maken", "Om te laten zien wat erin zit", "Omdat dat verplicht is", "Om kinderen te leren lezen"], "De voorkant is bedoeld om te verkopen."],
  ["feitmening", "Welke zin kun je controleren?", ["In sommige pakken zit veel suiker", "Het figuurtje is leuk", "Ontbijtgranen zijn het lekkerste ontbijt", "De verpakking is te druk"], "Hoeveel suiker erin zit, staat op het pak."]])

add(2, "Een dag zonder afval", """
Groep 7 van basisschool Het Kompas deed vorige week mee aan een dag zonder afval. Iedereen nam eten mee in een trommel en drinken in een eigen beker. Aan het eind van de dag werd het afval van de klas gewogen: 300 gram. Op een gewone dag is dat ruim twee kilo. De meeste winst zat in de drinkpakjes. De klas wil nu elke vrijdag zo'n dag houden.""",
 [["conclusie", "Waardoor was er vooral minder afval?", ["Er werden geen drinkpakjes gebruikt", "Er werd minder gegeten", "De klas was kleiner", "Het afval werd niet gewogen"], "De meeste winst zat in de drinkpakjes."],
  ["conclusie", "Hoeveel afval was er ongeveer minder dan op een gewone dag?", ["Bijna twee kilo", "300 gram", "Vijf kilo", "Niets"], "Van ruim twee kilo naar 300 gram is bijna twee kilo minder."],
  ["tekstdoel", "Wat voor tekst is dit?", ["Een verslag van wat er gebeurd is", "Een uitnodiging", "Een reclame", "Een sprookje"], "De tekst vertelt wat de klas deed en wat het opleverde."]])

add(2, "De reddingsbrigade", """
Aan het strand houden vrijwilligers van de reddingsbrigade de zee in de gaten. Ze letten vooral op muien. Dat zijn plekken waar het water met kracht terug de zee in stroomt. Wie in een mui komt, wordt van het strand weggetrokken. Recht terugzwemmen lukt dan niet. Je moet eerst een stuk opzij zwemmen, langs de kust, tot je uit de stroming bent. Pas daarna zwem je terug naar het strand.""",
 [["volgorde", "Wat doe je als eerste wanneer je in een mui zit?", ["Opzij zwemmen, langs de kust", "Recht naar het strand zwemmen", "Naar de bodem duiken", "Je schoenen uitdoen"], "Eerst opzij tot je uit de stroming bent, dan pas terug."],
  ["woordbetekenis", "Wat is een \"mui\"?", ["Een plek waar het water sterk naar zee stroomt", "Een hoge golf", "Een zandbank", "Een reddingsboot"], "De tekst legt het uit: water dat met kracht terug de zee in stroomt."],
  ["tekstdoel", "Waarom is deze tekst geschreven?", ["Om uit te leggen wat je moet doen bij gevaar in zee", "Om mensen bang te maken voor het strand", "Om vrijwilligers te zoeken", "Om een spannend verhaal te vertellen"], "De tekst legt uit wat een mui is en hoe je eruit komt."]])

add(2, "De nieuwe leerling", """
Toen Amira de klas in kwam, keek iedereen op. Ze bleef bij de deur staan met haar tas tegen zich aan. De meester wees naar de lege stoel naast Koen. Koen schoof zijn etui opzij en zei niets. In de pauze stond Amira alleen bij het hek. Koen aarzelde even. Toen liep hij naar haar toe met de bal onder zijn arm. 'Wij komen er één tekort,' zei hij.""",
 [["conclusie", "Wat bedoelt Koen met zijn laatste zin?", ["Hij vraagt of Amira mee wil doen", "Hij wil dat Amira de bal haalt", "Hij zegt dat er te veel kinderen zijn", "Hij wil haar stoel terug"], "Ze komen iemand tekort. Hij nodigt haar uit om mee te spelen."],
  ["conclusie", "Hoe voelt Amira zich aan het begin?", ["Onzeker", "Boos", "Vrolijk", "Verveeld"], "Ze blijft bij de deur staan en houdt haar tas tegen zich aan."],
  ["woordbetekenis", "Wat betekent \"aarzelde\"?", ["Twijfelde even", "Rende weg", "Lachte hard", "Riep iets"], "Wie aarzelt, weet nog niet zeker of hij iets zal doen."]])

add(2, "Hoe werkt een thermoskan?", """
Een thermoskan houdt warme thee urenlang warm. Dat komt door de dubbele wand. Tussen de binnenste en de buitenste wand zit bijna geen lucht. Warmte kan zich moeilijk verplaatsen door een ruimte zonder lucht. Daardoor ontsnapt de warmte nauwelijks. De dop sluit de bovenkant af. Hetzelfde werkt ook andersom: koude limonade blijft in een thermoskan lang koud, omdat de warmte van buiten er niet in kan.""",
 [["conclusie", "Waarom blijft koude limonade koud in een thermoskan?", ["Warmte van buiten kan er moeilijk in", "De kan maakt het drinken kouder", "Er zit ijs in de wand", "De dop is van metaal"], "De wand houdt warmte tegen, van binnen naar buiten en andersom."],
  ["verwijswoord", "\"Dat komt door de dubbele wand.\" Wat komt daardoor?", ["Dat de thee warm blijft", "Dat de kan zwaar is", "Dat de dop sluit", "Dat de thee lekker is"], "\"Dat\" wijst naar de eerste zin: de thee blijft warm."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Hoe een thermoskan warmte tegenhoudt", "Hoe je thee zet", "Dat limonade lekker is", "Welke kannen er te koop zijn"], "De tekst legt uit hoe de dubbele wand werkt."]])

add(2, "Moet je altijd je hand opsteken?", """
In veel klassen steek je je vinger op als je iets wilt zeggen. Dat is eerlijk, want zo komt iedereen aan de beurt. Maar het heeft ook een nadeel. Kinderen die snel zijn, krijgen vaker de beurt dan kinderen die langer nadenken. Sommige leraren werken daarom met naamstokjes. Ze trekken een stokje en dat kind geeft antwoord. Ik vind dat een goed idee, omdat dan iedereen moet meedenken.""",
 [["feitmening", "Welke zin is een mening?", ["Naamstokjes zijn een goed idee", "Sommige leraren werken met naamstokjes", "In veel klassen steek je je vinger op", "De leraar trekt een stokje"], "De schrijver zegt zelf: ik vind dat een goed idee."],
  ["conclusie", "Welk nadeel heeft vingers opsteken volgens de schrijver?", ["Snelle kinderen krijgen vaker de beurt", "Het duurt te lang", "Je arm wordt moe", "De leraar ziet niet iedereen"], "Wie langer nadenkt, komt minder vaak aan bod."],
  ["tekstdoel", "Wat wil de schrijver?", ["De lezer overtuigen van een andere manier", "Uitleggen hoe je een stokje maakt", "Vertellen over zijn eigen klas", "Leraren uitlachen"], "De schrijver geeft een mening met een reden."]])

add(2, "De zwerfkat", """
Al een week zat er elke avond een magere, grijze kat op de schutting. Hij rende weg zodra de achterdeur openging. Mees zette een schoteltje brokjes neer en ging op het stoepje zitten, een heel eind ervandaan. De eerste avond kwam de kat niet. De tweede avond at hij snel en verdween. Na vijf dagen bleef hij zitten wassen terwijl Mees toekeek.""",
 [["conclusie", "Waarom ging Mees ver van het schoteltje zitten?", ["Zodat de kat niet bang zou worden", "Omdat hij allergisch is", "Omdat hij de kat niet aardig vond", "Omdat het regende"], "De kat rende steeds weg. Afstand houden geeft de kat rust."],
  ["conclusie", "Wat laat de laatste zin zien?", ["De kat begint Mees te vertrouwen", "De kat is ziek", "De kat heeft geen honger meer", "Mees is weggegaan"], "De kat blijft rustig zitten terwijl Mees kijkt. Eerst vluchtte hij."],
  ["volgorde", "Wat deed de kat op de tweede avond?", ["Hij at snel en verdween", "Hij kwam niet", "Hij bleef zitten wassen", "Hij sprong op schoot"], "Eerste avond niets, tweede avond snel eten, na vijf dagen bleef hij."]])

add(2, "Buslijn 12 verdwijnt", """
Vanaf 1 januari rijdt buslijn 12 niet meer door het dorp Hoogveld. Volgens de vervoerder stappen er te weinig mensen in. Voor veel bewoners is dat een probleem. Scholieren moeten straks vier kilometer fietsen naar de dichtstbijzijnde halte. Ouderen zonder auto kunnen moeilijker naar het ziekenhuis. De dorpsraad heeft al driehonderd handtekeningen opgehaald en wil in december met de gemeente praten.""",
 [["conclusie", "Waarom wil de vervoerder de lijn stoppen?", ["Er rijden te weinig mensen mee", "De bus is kapot", "De weg wordt afgesloten", "De chauffeurs staken"], "Er stappen te weinig mensen in."],
  ["conclusie", "Waarom haalt de dorpsraad handtekeningen op?", ["Om te laten zien dat veel bewoners de bus willen houden", "Om een nieuwe bus te kopen", "Om de vervoerder te bedanken", "Om een fietspad aan te leggen"], "Met handtekeningen laat je zien hoeveel mensen het ermee oneens zijn."],
  ["woordbetekenis", "Wat betekent \"dichtstbijzijnde\"?", ["Die het minst ver weg is", "Die het mooist is", "Die het drukst is", "Die het nieuwst is"], "De halte die het dichtst bij is."]])

# ---------------- niveau 3 ----------------
add(3, "Het geheugen van een goudvis", """
Vaak wordt gezegd dat een goudvis maar drie seconden iets kan onthouden. Dat klopt niet. In proeven leerden goudvissen dat er voer kwam als ze tegen een hendel zwommen. Weken later wisten ze dat nog. Sommige vissen leerden zelfs op welk uur van de dag de hendel werkte. Waar het verhaal over die drie seconden vandaan komt, weet niemand precies. Het laat wel zien hoe makkelijk een bewering wordt doorverteld zonder dat iemand hem controleert.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Een bekende bewering over goudvissen blijkt niet te kloppen", "Goudvissen eten graag", "Proeven met dieren zijn moeilijk", "Vissen kunnen klokkijken"], "De tekst weerlegt het verhaal van de drie seconden met proeven."],
  ["conclusie", "Wat bewijst dat goudvissen langer dan drie seconden onthouden?", ["Ze wisten weken later nog hoe de hendel werkte", "Ze zwemmen in rondjes", "Ze herkennen hun eigenaar", "Ze eten elke dag"], "Na weken kenden ze het trucje nog."],
  ["conclusie", "Wat wil de schrijver met de laatste zin zeggen?", ["Geloof niet alles wat vaak verteld wordt", "Goudvissen zijn slimmer dan mensen", "Niemand weet iets over vissen", "Je moet nooit iets doorvertellen"], "De bewering werd doorverteld zonder controle. Dat is de waarschuwing."]])

add(3, "De stille coupé", """
In de trein bestaat een stiltecoupé. Daar mag je niet bellen of hardop praten. In de praktijk gaat het vaak mis. De een vindt fluisteren al storend, de ander denkt dat een kort telefoontje geen kwaad kan. Omdat er geen duidelijke grens is, durven reizigers elkaar zelden aan te spreken. Een conducteur vertelde dat hij liever een heldere regel zou hebben, zoals: geen geluid dat je buurman kan horen. Dan weet iedereen waar hij aan toe is.""",
 [["conclusie", "Waarom gaat het in de stiltecoupé vaak mis?", ["Mensen denken verschillend over wat stil is", "Er zijn te weinig stoelen", "De trein maakt lawaai", "De conducteur is er nooit"], "De een vindt fluisteren storend, de ander vindt bellen kunnen."],
  ["woordbetekenis", "Wat betekent \"waar hij aan toe is\"?", ["Wat er van hem verwacht wordt", "Waar hij moet uitstappen", "Hoe laat hij aankomt", "Wat het kaartje kost"], "Met een heldere regel weet je wat wel en niet mag."],
  ["verwijswoord", "\"Daar mag je niet bellen.\" Waar?", ["In de stiltecoupé", "Op het perron", "In de hele trein", "Bij de conducteur"], "\"Daar\" wijst terug naar de stiltecoupé."]])

add(3, "Zout op de weg", """
Als het gaat vriezen, rijden er strooiwagens uit. Zout zorgt ervoor dat water pas bij een lagere temperatuur bevriest. Daardoor blijft een natte weg langer vloeibaar. Het zout werkt het best als er verkeer overheen rijdt, want banden mengen het met het water. Op een rustig fietspad kan het daarom toch glad zijn, ook al is er gestrooid. Bij strenge vorst, onder de min tien, helpt gewoon strooizout nauwelijks meer.""",
 [["conclusie", "Waarom kan een gestrooid fietspad toch glad zijn?", ["Er rijdt te weinig verkeer om het zout te mengen", "Er wordt op fietspaden nooit gestrooid", "Fietsbanden maken ijs", "Het zout waait weg"], "Zout werkt het best als banden het met water mengen."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Hoe strooizout werkt en wanneer het minder goed werkt", "Hoe je veilig fietst", "Wat een strooiwagen kost", "Waarom het in de winter vriest"], "De tekst legt de werking uit en noemt twee grenzen."],
  ["conclusie", "Wat gebeurt er bij min vijftien graden?", ["Het zout helpt bijna niet meer", "Het zout werkt extra goed", "De weg wordt droog", "Er wordt niet meer gereden"], "Onder de min tien helpt gewoon strooizout nauwelijks."]])

add(3, "Het cadeau", """
Voor zijn verjaardag kreeg Ruben van zijn opa een oud zakmes met een houten heft. Het lemmet was bot en er zat een barst in het hout. Ruben bedankte beleefd en legde het in een la. Die avond vertelde zijn moeder dat opa het mes als jongen van zijn eigen vader had gekregen, op de dag dat hij van school ging. Ruben haalde het mes weer tevoorschijn. Hij draaide het lang om in zijn hand.""",
 [["conclusie", "Waarom haalt Ruben het mes weer uit de la?", ["Hij begrijpt nu dat het mes veel voor opa betekent", "Hij wil het weggooien", "Hij wil het slijpen", "Zijn moeder zegt dat het moet"], "Na het verhaal van zijn moeder ziet hij het mes anders."],
  ["conclusie", "Wat vond Ruben eerst van het cadeau?", ["Hij was er niet blij mee", "Hij vond het prachtig", "Hij was er bang voor", "Hij wilde het ruilen"], "Hij bedankt beleefd en legt het in een la. Het mes is bot en gebarsten."],
  ["woordbetekenis", "Wat is het \"lemmet\" van een mes?", ["Het deel waarmee je snijdt", "Het handvat", "Het hoesje", "De punt van het hout"], "Het lemmet was bot. Dat zegt je van het snijdende deel."]])

add(3, "Elektrische steps", """
In steeds meer steden staan elektrische deelsteps. Voorstanders zeggen dat ze korte autoritten vervangen en dus goed zijn voor de lucht. Uit onderzoek in enkele steden blijkt iets anders: de meeste gebruikers zouden anders zijn gaan lopen of fietsen. De step vervangt dan geen auto, maar beweging. Daar komt bij dat de steps maar kort meegaan. Of ze werkelijk beter zijn voor het milieu, hangt dus af van welke rit ze vervangen.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Of deelsteps goed zijn voor het milieu, hangt af van wat ze vervangen", "Deelsteps zijn slecht", "Iedereen moet gaan lopen", "Steps gaan snel kapot"], "De slotzin vat het samen: het hangt af van welke rit ze vervangen."],
  ["conclusie", "Waarom is het een probleem als een step een wandeling vervangt?", ["Dan bespaar je geen uitstoot en beweeg je minder", "Dan is de step te duur", "Dan zijn er te weinig steps", "Dan wordt het te druk op de stoep"], "Lopen was al schoon. De step levert dan geen winst op."],
  ["feitmening", "Welke zin is een mening?", ["Deelsteps horen niet in de stad", "In steeds meer steden staan deelsteps", "De steps gaan maar kort mee", "Veel gebruikers zouden anders lopen of fietsen"], "Wat ergens hoort, is een oordeel."]])

add(3, "Een brief uit 1943", """
Bij het opruimen van de zolder vond Sanne een stapel brieven met een touwtje eromheen. De bovenste was van haar overgrootmoeder, geschreven in 1943. Het handschrift was sierlijk en lastig te lezen. Er stond niets in over de oorlog. Het ging over een geit die was ontsnapt en over een jurk die vermaakt moest worden. Juist daardoor leek die tijd voor Sanne opeens heel dichtbij. Mensen maakten zich toen ook druk om gewone dingen.""",
 [["conclusie", "Waarom voelt die tijd voor Sanne ineens dichtbij?", ["De brief gaat over heel gewone zorgen", "De brief gaat over de oorlog", "Ze herkent het handschrift", "Ze heeft dezelfde jurk"], "Een ontsnapte geit en een jurk zijn alledaagse dingen. Dat herkent ze."],
  ["woordbetekenis", "Wat betekent \"vermaakt\" in deze tekst?", ["Anders gemaakt zodat hij weer past", "Leuk gevonden", "Weggegeven", "Gewassen"], "Een jurk vermaken is hem veranderen, bijvoorbeeld korter of wijder."],
  ["verwijswoord", "\"Juist daardoor leek die tijd heel dichtbij.\" Waardoor?", ["Doordat de brief over gewone dingen ging", "Doordat het handschrift sierlijk was", "Doordat de zolder vol lag", "Doordat er een touwtje omheen zat"], "\"Daardoor\" wijst terug naar de inhoud van de brief."]])

add(3, "Waarom winkels muziek draaien", """
In bijna elke winkel hoor je muziek, en die is niet zomaar gekozen. Langzame muziek zorgt ervoor dat klanten rustiger lopen. Wie langer in de winkel is, koopt gemiddeld meer. In een fastfoodrestaurant klinkt juist snelle muziek. Daar is het de bedoeling dat je vlot eet en plaatsmaakt voor de volgende. De meeste mensen merken niet dat hun tempo wordt gestuurd. Dat maakt het middel zo werkzaam.""",
 [["conclusie", "Waarom draait een fastfoodrestaurant snelle muziek?", ["Zodat klanten sneller eten en weer vertrekken", "Omdat het personeel dat leuk vindt", "Zodat klanten meer bestellen", "Omdat langzame muziek duurder is"], "Het doel is dat je vlot eet en plaatsmaakt."],
  ["hoofdgedachte", "Wat is de hoofdgedachte?", ["Muziek wordt gebruikt om het gedrag van klanten te sturen", "Winkels houden van muziek", "Snelle muziek is beter", "Klanten kopen te veel"], "Zowel de winkel als het restaurant kiest muziek met een doel."],
  ["conclusie", "Waarom werkt de muziek zo goed, volgens de laatste zinnen?", ["Mensen hebben het niet door", "De muziek staat hard", "Iedereen houdt van muziek", "De liedjes zijn bekend"], "Juist omdat je het niet merkt, verzet je je er niet tegen."]])

add(3, "De proefles", """
Jesper had zich een heel andere judoles voorgesteld. Hij dacht aan worpen en aan een zwarte band. In plaats daarvan oefenden ze een half uur lang vallen. Voorover, achterover, opzij. Na afloop vroeg hij de leraar wanneer het echte judo begon. Die glimlachte. 'Dit is het echte judo,' zei hij. 'Wie niet durft te vallen, durft ook niet aan te vallen.'""",
 [["conclusie", "Wat bedoelt de leraar met zijn laatste zin?", ["Je moet eerst veilig leren vallen voordat je kunt judoën", "Jesper is te bang", "Vallen is belangrijker dan winnen", "Jesper mag niet meer komen"], "Als je bang bent om te vallen, durf je zelf niets te proberen."],
  ["conclusie", "Hoe voelde Jesper zich na de les?", ["Teleurgesteld", "Trots", "Boos", "Bang"], "Hij had worpen verwacht en vraagt wanneer het echte judo begint."],
  ["verwijswoord", "\"Die glimlachte.\" Wie glimlachte?", ["De leraar", "Jesper", "Een andere leerling", "De vader van Jesper"], "\"Die\" wijst naar de leraar uit de zin ervoor."]])

add(3, "Water uit de kraan", """
Nederlands kraanwater wordt strenger gecontroleerd dan water in flessen. Toch kopen veel mensen flessenwater, vaak omdat ze denken dat het zuiverder is. Een liter kraanwater kost minder dan een cent. Voor een fles uit de winkel betaal je al snel het honderdvoudige. Daar komen het plastic en het vervoer nog bij. Wie de smaak van kraanwater niet lekker vindt, kan het een uur in de koelkast zetten. Koud water proeft frisser.""",
 [["tekstdoel", "Wat wil de schrijver bereiken?", ["De lezer overhalen vaker kraanwater te drinken", "Uitleggen hoe water gezuiverd wordt", "Flessenwater verkopen", "Waarschuwen voor vies water"], "De schrijver noemt alleen voordelen van kraanwater en geeft een tip."],
  ["woordbetekenis", "Wat betekent \"het honderdvoudige\"?", ["Honderd keer zoveel", "Honderd euro", "Honderd flessen", "Een honderdste deel"], "Een fles kost al snel honderd keer zoveel als kraanwater."],
  ["feitmening", "Welke zin is een mening?", ["Koud water is lekkerder", "Een liter kraanwater kost minder dan een cent", "Kraanwater wordt gecontroleerd", "Veel mensen kopen flessenwater"], "Wat lekker is, verschilt per persoon."]])

add(3, "De langzaamste post", """
In een dorp aan zee staat een brievenbus met een bijzondere regel. Wat je erin stopt, wordt pas over een jaar bezorgd. Bezoekers schrijven er een kaart aan zichzelf of aan iemand thuis. Sommigen zijn tegen die tijd al vergeten dat ze iets hebben gestuurd. Een vrouw vertelde dat ze een kaart kreeg van haar vader, die een paar maanden eerder was overleden. 'Het was alsof hij nog even iets tegen me zei,' zei ze.""",
 [["conclusie", "Waarom was de kaart voor de vrouw zo bijzonder?", ["Haar vader leefde niet meer toen de kaart aankwam", "De kaart kwam te laat", "De kaart was erg mooi", "Ze had de kaart zelf geschreven"], "Hij schreef hem toen hij nog leefde. De kaart kwam na zijn dood."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Een brievenbus waarvan de post pas na een jaar aankomt", "Hoe duur postzegels zijn", "Vakantie aan zee", "Een vrouw die haar vader mist"], "Bijna alle zinnen gaan over de brievenbus en wat die doet."],
  ["verwijswoord", "\"Sommigen zijn tegen die tijd al vergeten dat ze iets hebben gestuurd.\" Welke tijd?", ["Een jaar later, als de post bezorgd wordt", "De dag van vertrek", "De zomer", "De tijd van vroeger"], "\"Die tijd\" wijst naar het moment van bezorgen, een jaar later."]])
