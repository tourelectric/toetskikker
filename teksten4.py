# Derde reeks korte leesteksten in drie niveaus. Eigen teksten.
T4 = []
def add(nv, titel, tekst, vragen):
    T4.append({"t": titel, "p": " ".join(tekst.split()), "q": vragen, "nv": nv})

# ---------------- niveau 1 ----------------
add(1, "De eerste schooldag", """
Na de zomervakantie liep Liv met een nieuwe tas het plein op. Ze kende haar nieuwe meester nog niet. Bij de deur stond een lange man met een rode das. Hij gaf elk kind een hand en vroeg hoe de vakantie was geweest. Binnen lag op elke tafel een kaartje met een naam. Liv zat naast haar beste vriendin. Ze was meteen niet meer zenuwachtig.""",
 [["conclusie", "Wie is de man met de rode das?", ["De nieuwe meester", "De vader van Liv", "De conciërge", "Een buurman"], "Hij staat bij de deur en geeft elk kind een hand. Dat doet de meester."],
  ["conclusie", "Waarom was Liv niet meer zenuwachtig?", ["Ze zat naast haar beste vriendin", "Ze had een nieuwe tas", "De vakantie was voorbij", "Ze kreeg een kaartje"], "De laatste twee zinnen horen bij elkaar."],
  ["volgorde", "Wat deed de meester bij de deur?", ["Hij gaf elk kind een hand", "Hij legde kaartjes neer", "Hij deelde tassen uit", "Hij las een verhaal voor"], "Hij gaf een hand en vroeg naar de vakantie."]])

add(1, "Een konijn als huisdier", """
Een konijn is geen dier om alleen te houden. In het wild leven konijnen in groepen. Een konijn dat alleen in een hok zit, verveelt zich en kan ziek worden. Neem daarom altijd twee konijnen. Ze hebben ook veel ruimte nodig om te rennen en te graven. Geef ze elke dag hooi, vers water en wat groente.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Konijnen hebben gezelschap en ruimte nodig", "Konijnen eten hooi", "Konijnen zijn makkelijke dieren", "Konijnen leven in het wild"], "De tekst legt uit wat een konijn nodig heeft om gezond te blijven."],
  ["conclusie", "Waarom moet je twee konijnen nemen?", ["Een konijn alleen verveelt zich", "Twee konijnen eten minder", "Dan heb je meer jongen", "Dat is goedkoper"], "Konijnen leven in groepen. Alleen worden ze ongelukkig."],
  ["tekstdoel", "Wat wil de schrijver?", ["Uitleggen hoe je goed voor konijnen zorgt", "Konijnen verkopen", "Een grappig verhaal vertellen", "Waarschuwen voor wilde konijnen"], "De tekst geeft advies over de verzorging."]])

add(1, "De nieuwe speelplaats", """
Bij ons in de wijk komt een nieuwe speelplaats. De gemeente vroeg aan kinderen wat ze wilden. De meeste kinderen kozen voor een kabelbaan en een klimtoren. Ook komt er een bankje voor ouders. Het werk begint in maart. In mei is alles klaar en komt de burgemeester het lint doorknippen.""",
 [["volgorde", "Wat gebeurt er in mei?", ["De speelplaats is klaar", "Het werk begint", "De kinderen mogen kiezen", "Het bankje wordt weggehaald"], "In maart begint het werk, in mei is het klaar."],
  ["conclusie", "Hoe wist de gemeente wat er moest komen?", ["Ze vroeg het aan de kinderen", "De burgemeester koos", "Het stond in de krant", "De ouders kozen"], "De gemeente vroeg aan kinderen wat ze wilden."],
  ["woordbetekenis", "Wat is een \"wijk\"?", ["Een deel van een dorp of stad", "Een speeltoestel", "Een straat met winkels", "Een soort school"], "Een wijk is een buurt met huizen."]])

add(1, "Waarom bladeren vallen", """
In de herfst worden de bladeren geel, rood en bruin. Daarna vallen ze van de boom. Dat doet de boom zelf. In de winter is er weinig zon en is het water in de grond vaak bevroren. Met bladeren zou de boom te veel water verliezen. Zonder bladeren rust de boom uit tot de lente.""",
 [["conclusie", "Waarom laat een boom zijn bladeren vallen?", ["Om in de winter geen water te verliezen", "Omdat de wind te hard waait", "Omdat de bladeren te zwaar zijn", "Omdat dieren ze opeten"], "Met bladeren verliest de boom te veel water."],
  ["verwijswoord", "\"Dat doet de boom zelf.\" Wat doet de boom?", ["De bladeren laten vallen", "De zon zoeken", "Water drinken", "Groeien"], "\"Dat\" wijst naar het vallen van de bladeren."],
  ["volgorde", "Wat gebeurt er eerst?", ["De bladeren krijgen een andere kleur", "De bladeren vallen", "De boom rust uit", "Het wordt lente"], "Eerst verkleuren ze, daarna vallen ze."]])

add(1, "De oppas", """
Vanavond gaan papa en mama naar een feest. Buurmeisje Jade komt oppassen. Ze is zestien en neemt altijd een spelletje mee. Om acht uur moet Tim naar bed. Jade leest dan nog een hoofdstuk voor. Als er iets is, mag ze altijd bellen. Het nummer hangt op de koelkast.""",
 [["conclusie", "Waarom hangt het nummer op de koelkast?", ["Zodat Jade kan bellen als er iets is", "Zodat Tim kan bellen met vrienden", "Omdat de telefoon kapot is", "Omdat mama het vergeet"], "Als er iets is, mag ze bellen. Daarom hangt het nummer klaar."],
  ["verwijswoord", "\"Ze is zestien.\" Wie is \"ze\"?", ["Jade", "Mama", "Tim", "De buurvrouw"], "De zin ervoor gaat over Jade."],
  ["volgorde", "Wat gebeurt er om acht uur?", ["Tim gaat naar bed", "Papa en mama komen thuis", "Jade komt binnen", "Ze spelen een spel"], "Om acht uur moet Tim naar bed."]])

add(1, "De markt", """
Elke zaterdag is er markt op het plein. Er staan kramen met groente, kaas, vis en bloemen. De visboer roept hard dat zijn haring vers is. Bij de kaasboer mag je altijd een stukje proeven. Aan het eind van de middag worden veel dingen goedkoper. De verkopers willen niets mee terug naar huis nemen.""",
 [["conclusie", "Waarom wordt het aan het eind van de middag goedkoper?", ["De verkopers willen alles kwijt", "Er komen meer klanten", "Het eten is bedorven", "De markt gaat verhuizen"], "Ze willen niets mee terug naar huis nemen."],
  ["feitmening", "Welke zin is een mening?", ["De markt is gezelliger dan de supermarkt", "Er is elke zaterdag markt", "Er staat een kraam met kaas", "Je mag een stukje kaas proeven"], "Wat gezellig is, vindt iedereen anders."],
  ["woordbetekenis", "Wat is een \"kraam\"?", ["Een tafel met een dak waar iets verkocht wordt", "Een soort vis", "Een winkelwagen", "Een grote tas"], "Op de markt verkoop je vanuit een kraam."]])

add(1, "Zwemles", """
Bo zit al een jaar op zwemles. Vandaag mag ze voor het eerst in het diepe bad. De badjuf legt een ring op de bodem. Bo haalt diep adem en duikt. Onder water is alles stil en blauw. Ze pakt de ring en schiet omhoog. Aan de kant staat haar opa te klappen.""",
 [["conclusie", "Hoe voelt Bo zich aan het eind?", ["Trots", "Bang", "Boos", "Moe"], "Het is gelukt en haar opa klapt."],
  ["volgorde", "Wat doet Bo vlak voordat ze duikt?", ["Ze haalt diep adem", "Ze pakt de ring", "Ze klapt", "Ze zwemt naar de kant"], "Bo haalt diep adem en duikt."],
  ["verwijswoord", "\"Ze pakt de ring en schiet omhoog.\" Wie is \"ze\"?", ["Bo", "De badjuf", "Opa", "Een ander kind"], "Het verhaal gaat over Bo die duikt."]])

add(1, "Honing", """
Bijen maken honing van nectar. Dat is een zoet sap uit bloemen. Een bij zuigt de nectar op en brengt hem naar de kast. Daar wordt hij van bij naar bij doorgegeven en ingedikt. Voor één pot honing moeten bijen miljoenen bloemen bezoeken. De imker haalt alleen de honing weg die de bijen over hebben.""",
 [["woordbetekenis", "Wat is \"nectar\"?", ["Zoet sap uit bloemen", "Een soort bij", "Een pot honing", "Een bijenkast"], "De tekst legt het uit in de tweede zin."],
  ["conclusie", "Waarom is honing maken veel werk voor bijen?", ["Ze moeten heel veel bloemen bezoeken", "De kast is ver weg", "De imker helpt niet", "Nectar is zwaar"], "Voor één pot zijn miljoenen bloemen nodig."],
  ["verwijswoord", "\"Daar wordt hij doorgegeven.\" Waar?", ["In de kast", "In de bloem", "In de pot", "Bij de imker"], "\"Daar\" wijst naar de kast uit de zin ervoor."]])

add(1, "Het spreekwoord", """
Juf schreef op het bord: 'Wie het kleine niet eert, is het grote niet weerd.' Niemand snapte het. Toen vertelde ze over een jongen die elke week vijftig cent in een pot deed. Zijn vrienden lachten erom. Na twee jaar kocht hij er een voetbal van. 'Zie je,' zei juf, 'kleine dingen tellen ook.'""",
 [["conclusie", "Wat betekent het spreekwoord?", ["Kleine dingen zijn ook belangrijk", "Grote dingen zijn duur", "Sparen is saai", "Je moet veel geld hebben"], "De jongen spaarde steeds een klein beetje en kon zo iets groots kopen."],
  ["conclusie", "Waarom vertelt juf over de jongen?", ["Om het spreekwoord uit te leggen", "Om te laten lachen", "Omdat hij in de klas zit", "Om voetbal aan te raden"], "Niemand snapte het, dus gaf ze een voorbeeld."],
  ["volgorde", "Wat deed de jongen elke week?", ["Vijftig cent in een pot doen", "Een voetbal kopen", "Zijn vrienden uitlachen", "Naar juf luisteren"], "Hij spaarde elke week vijftig cent."]])

add(1, "De tandarts", """
Twee keer per jaar ga je naar de tandarts. Hij kijkt of je tanden gezond zijn. Soms zit er een gaatje in een kies. Dat komt door suiker en door slecht poetsen. Poets daarom elke ochtend en avond twee minuten. Eet niet de hele dag door kleine snoepjes. Je tanden hebben tijd nodig om te herstellen.""",
 [["conclusie", "Waarom is de hele dag snoepen slecht?", ["Je tanden kunnen dan niet herstellen", "Je krijgt er buikpijn van", "De tandarts wordt boos", "Snoep is duur"], "De laatste zin geeft de reden."],
  ["tekstdoel", "Wat wil de schrijver?", ["Uitleggen hoe je je tanden gezond houdt", "Je bang maken voor de tandarts", "Tandpasta verkopen", "Een verhaal vertellen"], "De tekst geeft informatie en tips."],
  ["verwijswoord", "\"Dat komt door suiker.\" Wat komt daardoor?", ["Een gaatje in een kies", "Het poetsen", "De tandarts", "Gezonde tanden"], "\"Dat\" wijst naar het gaatje."]])

add(1, "Verstoppertje", """
Ali telde tot vijftig met zijn ogen dicht. Toen hij klaar was, was het doodstil in de tuin. Hij keek achter de schuur en onder de trampoline. Niemand. Opeens hoorde hij gegiechel uit de regenton. Hij tilde het deksel op. Daar zat zijn zusje, met haar hand voor haar mond.""",
 [["conclusie", "Hoe vond Ali zijn zusje?", ["Hij hoorde haar giechelen", "Hij zag haar schoen", "Ze riep hem", "Mama wees haar aan"], "Hij hoorde gegiechel uit de regenton."],
  ["conclusie", "Waarom hield zijn zusje haar hand voor haar mond?", ["Om niet hardop te lachen", "Omdat ze moest hoesten", "Omdat het stonk", "Omdat ze at"], "Ze probeerde stil te zijn, maar moest lachen."],
  ["volgorde", "Waar zocht Ali het laatst?", ["In de regenton", "Achter de schuur", "Onder de trampoline", "In huis"], "Eerst de schuur, dan de trampoline, dan de regenton."]])

add(1, "De vuilniswagen", """
Op dinsdag komt de vuilniswagen door onze straat. De grijze bak is voor restafval. In de groene bak gaan schillen en tuinafval. Papier breng je naar de container op de hoek. Glas gaat in de glasbak. Als iedereen goed scheidt, kan er veel opnieuw worden gebruikt. Van oud papier wordt bijvoorbeeld nieuw karton gemaakt.""",
 [["conclusie", "Waarom is afval scheiden nuttig?", ["Dan kan er veel opnieuw gebruikt worden", "Dan komt de wagen vaker", "Dan is de straat stiller", "Dan heb je meer bakken"], "Als iedereen goed scheidt, kan er veel opnieuw gebruikt worden."],
  ["conclusie", "In welke bak gaat een bananenschil?", ["In de groene bak", "In de grijze bak", "In de glasbak", "Bij het papier"], "Schillen gaan in de groene bak."],
  ["woordbetekenis", "Wat betekent \"scheiden\" hier?", ["Afval bij de goede soort doen", "Afval weggooien op straat", "Afval verbranden", "Afval bewaren"], "Elke soort afval gaat in een eigen bak."]])

add(1, "De maan", """
De maan geeft zelf geen licht. Wat wij zien, is zonlicht dat op de maan valt. De maan draait in ongeveer een maand om de aarde. Daardoor zien we elke avond een ander stuk verlicht. Soms is de maan helemaal rond. Dat heet volle maan. Soms zie je hem bijna niet. Dat heet nieuwe maan.""",
 [["conclusie", "Waarom kunnen we de maan zien?", ["De zon schijnt erop", "De maan brandt", "De sterren verlichten hem", "De aarde geeft licht"], "Wat wij zien, is zonlicht dat op de maan valt."],
  ["woordbetekenis", "Wat is \"nieuwe maan\"?", ["De maan is bijna niet te zien", "De maan is helemaal rond", "Er is een tweede maan", "De maan is rood"], "Bij nieuwe maan zie je hem bijna niet."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Waarom de maan er steeds anders uitziet", "Hoe ver de maan is", "Wie er op de maan is geweest", "Hoe de zon werkt"], "De tekst legt uit hoe het licht en het draaien de vorm bepalen."]])

add(1, "Het kampvuur", """
Op de laatste avond van het kamp maakte de leiding een vuur. Iedereen zat in een kring op boomstammen. Meester Tom speelde gitaar en de kinderen zongen mee. Later werd het stil. Je hoorde alleen het hout knetteren. Niemand wilde naar bed. Morgen gingen ze weer naar huis.""",
 [["conclusie", "Waarom wilde niemand naar bed?", ["Het was de laatste avond en het was fijn", "Het was nog licht", "De bedden waren nat", "Ze hadden honger"], "Het was de laatste avond. Morgen was het kamp voorbij."],
  ["woordbetekenis", "Wat betekent \"knetteren\"?", ["Een krakend geluid maken", "Heel hard branden", "Uitgaan", "Roken"], "Brandend hout maakt een knetterend geluid."],
  ["volgorde", "Wat gebeurde er na het zingen?", ["Het werd stil", "Het vuur werd gemaakt", "Ze gingen naar huis", "Meester Tom pakte zijn gitaar"], "Eerst zongen ze, later werd het stil."]])

add(1, "De pinguïn", """
Pinguïns zijn vogels, maar ze kunnen niet vliegen. Hun vleugels gebruiken ze om te zwemmen. Onder water zijn ze heel snel. Op het land lopen ze waggelend. Keizerspinguïns leven op Antarctica, waar het ijskoud is. Ze staan dicht tegen elkaar aan om warm te blijven. Om de beurt mogen ze in het midden staan.""",
 [["conclusie", "Waarom wisselen de pinguïns van plek?", ["Zodat iedereen een keer in het warme midden staat", "Omdat ze zich vervelen", "Omdat ze ruzie hebben", "Om eten te zoeken"], "In het midden is het warmst. Om de beurt is eerlijk."],
  ["feitmening", "Welke zin is een feit?", ["Pinguïns kunnen niet vliegen", "Pinguïns lopen grappig", "Pinguïns zijn de leukste vogels", "Antarctica is saai"], "Dat ze niet vliegen, kun je controleren."],
  ["woordbetekenis", "Wat betekent \"waggelend\"?", ["Schommelend van links naar rechts", "Heel snel", "Achteruit", "Op één poot"], "Pinguïns schommelen bij het lopen."]])

# ---------------- niveau 2 ----------------
add(2, "De schoolkrant", """
De redactie van de schoolkrant zoekt nieuwe schrijvers. De krant verschijnt vier keer per jaar en wordt gemaakt door kinderen uit groep 6, 7 en 8. Je kunt een interview houden, een strip tekenen of een recept bedenken. Elke dinsdag vergaderen we in de bibliotheek, van kwart over drie tot vier uur. Ervaring is niet nodig. Kom gewoon een keer kijken of het iets voor je is.""",
 [["tekstdoel", "Wat is het doel van deze tekst?", ["Kinderen vragen om mee te doen", "Vertellen wat er in de krant stond", "De krant verkopen", "Uitleggen hoe je een strip tekent"], "De redactie zoekt nieuwe schrijvers."],
  ["conclusie", "Mag een kind uit groep 5 meedoen?", ["Nee, de krant is voor groep 6, 7 en 8", "Ja, iedereen mag meedoen", "Alleen als het kan tekenen", "Alleen op dinsdag"], "De krant wordt gemaakt door kinderen uit groep 6, 7 en 8."],
  ["woordbetekenis", "Wat is een \"redactie\"?", ["De groep die de krant maakt", "Een soort interview", "De voorpagina", "Een leslokaal"], "De redactie zoekt schrijvers en vergadert over de krant."]])

add(2, "IJs in de sloot", """
Na drie nachten vorst lag er ijs op de sloot achter het huis. Thijs wilde er meteen op. Zijn opa hield hem tegen. Hij pakte een steen en gooide die een eind verderop. De steen ging er met een plons doorheen. 'Onder de brug stroomt het water,' zei opa. 'Daar wordt het ijs nooit dik.' Thijs zette zijn schaatsen terug in de schuur.""",
 [["conclusie", "Waarom gooide opa een steen?", ["Om te testen of het ijs sterk genoeg was", "Om Thijs te plagen", "Om een wak te maken voor de eenden", "Omdat hij boos was"], "De steen ging erdoorheen. Het ijs was dus te dun."],
  ["conclusie", "Wat besluit Thijs?", ["Hij gaat niet schaatsen", "Hij gaat onder de brug schaatsen", "Hij vraagt het aan zijn moeder", "Hij gooit ook een steen"], "Hij zet zijn schaatsen terug in de schuur."],
  ["verwijswoord", "\"Daar wordt het ijs nooit dik.\" Waar?", ["Onder de brug", "In de schuur", "Achter het huis", "Op de steen"], "\"Daar\" wijst naar de plek onder de brug."]])

add(2, "Vulkanen", """
Diep onder de grond is het zo heet dat steen vloeibaar wordt. Dat gesmolten gesteente heet magma. Op sommige plekken zoekt het een weg omhoog. Als het naar buiten komt, noemen we het lava. Een uitbarsting kan heel gevaarlijk zijn, maar levert ook iets op. De as die neerdaalt, maakt de grond vruchtbaar. Daarom wonen er al eeuwen mensen aan de voet van vulkanen.""",
 [["conclusie", "Waarom wonen mensen bij een vulkaan, ook al is dat gevaarlijk?", ["De grond is er vruchtbaar", "Het is er altijd warm", "Er is veel werk", "Ze willen de lava zien"], "De as maakt de grond vruchtbaar, dus groeit er veel."],
  ["woordbetekenis", "Wat is het verschil tussen magma en lava?", ["Magma zit onder de grond, lava is naar buiten gekomen", "Magma is koud, lava is heet", "Magma is as, lava is steen", "Er is geen verschil"], "Als magma naar buiten komt, noemen we het lava."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Wat een vulkaan is en waarom mensen er toch bij wonen", "Hoe je een uitbarsting voorspelt", "Welke vulkaan het hoogst is", "Dat stenen kunnen smelten"], "De tekst legt uit hoe een vulkaan werkt en noemt een voordeel."]])

add(2, "Gratis fruit op school", """
Sinds dit schooljaar krijgt elk kind op onze school drie dagen per week fruit. Sommige ouders vinden dat zonde van het geld. Zij geven hun kind zelf wel fruit mee. Toch is het een goed plan. Niet elk gezin heeft genoeg geld voor vers fruit. Bovendien proeven kinderen op school dingen die ze thuis nooit zouden nemen, zoals radijs of kiwi. Dat is winst voor iedereen.""",
 [["feitmening", "Welke zin is een feit?", ["Kinderen krijgen drie dagen per week fruit", "Het is een goed plan", "Het is zonde van het geld", "Dat is winst voor iedereen"], "Het aantal dagen kun je nakijken."],
  ["conclusie", "Welke twee redenen geeft de schrijver?", ["Niet elk gezin kan fruit betalen en kinderen proeven nieuwe dingen", "Fruit is goedkoop en lekker", "Ouders hebben geen tijd en kinderen hebben honger", "De school krijgt geld en de juf houdt van fruit"], "Dat staat in de laatste zinnen."],
  ["tekstdoel", "Wat wil de schrijver bereiken?", ["De lezer overtuigen dat schoolfruit een goed idee is", "Uitleggen welk fruit gezond is", "Ouders vragen om fruit mee te geven", "Vertellen hoe radijs smaakt"], "De schrijver noemt een tegenargument en weerlegt het."]])

add(2, "De postduif", """
Een postduif vindt altijd de weg terug naar zijn eigen hok, ook van honderden kilometers ver. Hoe dat precies kan, weten onderzoekers nog niet helemaal. Waarschijnlijk gebruikt de duif de stand van de zon en voelt hij het magnetisch veld van de aarde. Vroeger bond men een klein briefje aan de poot. Zo kon een bericht snel van het ene dorp naar het andere komen. De duif kon wel maar één kant op: naar huis.""",
 [["conclusie", "Waarom kon je met een postduif niet zomaar overal een bericht heen sturen?", ["De duif vliegt alleen terug naar zijn eigen hok", "De duif kan niet ver vliegen", "Het briefje was te zwaar", "Duiven vliegen alleen overdag"], "De duif kon maar één kant op: naar huis."],
  ["feitmening", "Welke zin is nog niet zeker?", ["De duif voelt het magnetisch veld van de aarde", "Een postduif vliegt terug naar zijn hok", "Men bond een briefje aan de poot", "Een duif is een vogel"], "Er staat waarschijnlijk. Onderzoekers weten het nog niet zeker."],
  ["woordbetekenis", "Wat betekent \"waarschijnlijk\"?", ["Het is bijna zeker, maar niet helemaal", "Het is onmogelijk", "Het is bewezen", "Het is een grap"], "Wie waarschijnlijk zegt, weet het niet honderd procent zeker."]])

add(2, "Het vergeten pakje", """
Bij de bushalte stond een bruin pakje op het bankje. Er zat een strik om, maar geen naam op. Isa keek om zich heen. De bus was net weggereden. Ze twijfelde. Meenemen voelde als stelen, laten staan voelde ook niet goed. Uiteindelijk bracht ze het naar de bakker aan de overkant. Die hing een briefje op de ruit: 'Pakje gevonden bij de halte. Binnen af te halen.'""",
 [["conclusie", "Waarom bracht Isa het pakje naar de bakker?", ["Daar kan de eigenaar het terugvinden", "Ze wilde brood kopen", "De bakker was jarig", "Ze dacht dat het van de bakker was"], "De bakker hangt een briefje op voor wie het zoekt."],
  ["conclusie", "Wat zegt dit verhaal over Isa?", ["Ze is eerlijk en denkt na", "Ze is nieuwsgierig en maakt het open", "Ze is bang voor de bus", "Ze houdt van cadeaus"], "Ze wil niet stelen en ook niets laten liggen. Ze zoekt een goede oplossing."],
  ["woordbetekenis", "Wat betekent \"uiteindelijk\"?", ["Na een tijdje nadenken, ten slotte", "Meteen", "Per ongeluk", "Stiekem"], "Ze twijfelde eerst. Daarna koos ze."]])

add(2, "Waarom we dromen", """
Iedereen droomt, ook mensen die zeggen dat ze nooit dromen. Ze zijn het bij het wakker worden alleen vergeten. Dromen komen vooral voor in een fase van de slaap waarin je ogen snel heen en weer bewegen. Wetenschappers denken dat het brein dan de dag opruimt. Wat belangrijk is, wordt bewaard. De rest gaat weg. Zeker weten doen ze het niet, want niemand kan in een droom van een ander kijken.""",
 [["conclusie", "Waarom denken sommige mensen dat ze nooit dromen?", ["Ze zijn hun dromen vergeten", "Ze slapen te kort", "Ze slapen te diep", "Ze hebben geen fantasie"], "Ze dromen wel, maar weten het niet meer."],
  ["feitmening", "Welke zin is een vermoeden en geen feit?", ["Het brein ruimt in een droom de dag op", "Iedereen droomt", "Bij dromen bewegen je ogen snel", "Niemand kan in een droom van een ander kijken"], "Er staat: wetenschappers denken dat. Zeker weten doen ze het niet."],
  ["verwijswoord", "\"Zeker weten doen ze het niet.\" Wie zijn \"ze\"?", ["De wetenschappers", "De dromen", "De ogen", "De mensen die slapen"], "De zin ervoor gaat over wat wetenschappers denken."]])

add(2, "Huisregels van de kinderboerderij", """
Welkom op kinderboerderij De Akker. Was je handen als je binnenkomt en als je weggaat. Voer de dieren alleen met het voer uit de automaat. Brood is slecht voor geiten en eenden. Til de konijnen niet op, maar aai ze in het hok. Honden blijven buiten het hek. Op woensdagmiddag kun je helpen met het uitmesten van de stal. Meld je dan om twee uur bij de beheerder.""",
 [["conclusie", "Waarom mag je de dieren geen brood geven?", ["Brood is slecht voor ze", "Brood is te duur", "De dieren lusten het niet", "Er is niet genoeg brood"], "Er staat: brood is slecht voor geiten en eenden."],
  ["tekstdoel", "Wat voor tekst is dit?", ["Een lijst met regels", "Een verhaal", "Een nieuwsbericht", "Een reclame"], "De tekst vertelt wat je wel en niet mag."],
  ["woordbetekenis", "Wat is \"uitmesten\"?", ["De stal schoonmaken", "De dieren voeren", "De dieren wassen", "Het hek verven"], "Bij uitmesten haal je de oude mest en het stro uit de stal."]])

add(2, "De woestijn", """
Een woestijn is niet altijd heet. Het belangrijkste kenmerk is dat er bijna geen regen valt. Daarom is ook een deel van Antarctica een woestijn. In een zandwoestijn zoals de Sahara kan het overdag vijftig graden worden. 's Nachts koelt het af tot rond het vriespunt, omdat er geen wolken zijn die de warmte vasthouden. Planten en dieren die er leven, zijn zuinig met water. Een cactus slaat het op in zijn stam.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Een woestijn is een droog gebied, niet per se een heet gebied", "In de Sahara is het heet", "Cactussen hebben water", "Antarctica is koud"], "De tekst begint met het belangrijkste kenmerk: weinig regen."],
  ["conclusie", "Waarom wordt het 's nachts koud in de Sahara?", ["Er zijn geen wolken die de warmte vasthouden", "De zon is te ver weg", "Het zand is nat", "Het waait er hard"], "Zonder wolken verdwijnt de warmte de lucht in."],
  ["conclusie", "Waarom is een deel van Antarctica een woestijn?", ["Er valt bijna geen neerslag", "Er ligt veel zand", "Het is er heet", "Er groeien cactussen"], "Het kenmerk is weinig regen. Dat geldt daar ook."]])

add(2, "De ruil", """
Mo had drie dubbele voetbalplaatjes. Lars had er één die Mo al weken zocht: de keeper van Oranje. 'Drie voor één,' stelde Mo voor. Lars schudde zijn hoofd. 'Die keeper is zeldzaam.' Mo dacht na. Toen haalde hij zijn glitterplaatje tevoorschijn, het mooiste dat hij had. Lars' ogen werden groot. Ze gaven elkaar een hand en ieder liep tevreden weg.""",
 [["conclusie", "Waarom zegt Lars eerst nee?", ["Hij vindt drie gewone plaatjes niet genoeg voor een zeldzame", "Hij wil niet ruilen", "Hij heeft de plaatjes al", "Hij is boos op Mo"], "De keeper is zeldzaam, dus meer waard."],
  ["conclusie", "Waarom liepen ze allebei tevreden weg?", ["Ieder kreeg iets wat hij graag wilde", "Mo had gewonnen", "Lars kreeg drie plaatjes", "Ze gingen voetballen"], "Mo kreeg de keeper, Lars het glitterplaatje."],
  ["woordbetekenis", "Wat betekent \"zeldzaam\"?", ["Komt weinig voor", "Is erg mooi", "Is heel oud", "Is kapot"], "Iets wat zeldzaam is, hebben maar weinig mensen."]])

add(2, "Leren fietsen zonder zijwieltjes", """
Veel ouders zetten zijwieltjes op de eerste fiets. Toch leren kinderen daar het belangrijkste niet mee: evenwicht houden. Met zijwieltjes kun je scheef hangen zonder te vallen. Een loopfiets werkt beter. Daarop zet een kind zich af met zijn voeten en merkt het vanzelf hoe het recht blijft. Wie eerst een loopfiets heeft gehad, kan vaak binnen een middag op een gewone fiets rijden.""",
 [["conclusie", "Waarom werkt een loopfiets beter dan zijwieltjes?", ["Je leert er je evenwicht mee houden", "Hij is goedkoper", "Hij is lichter", "Je kunt er harder mee"], "Evenwicht is het belangrijkste, en dat oefen je op een loopfiets."],
  ["tekstdoel", "Wat wil de schrijver?", ["Ouders overtuigen om een loopfiets te gebruiken", "Vertellen hoe een fiets gemaakt wordt", "Waarschuwen voor vallen", "Een fiets verkopen"], "De schrijver vergelijkt twee manieren en raadt er één aan."],
  ["verwijswoord", "\"Daarop zet een kind zich af met zijn voeten.\" Waarop?", ["Op een loopfiets", "Op zijwieltjes", "Op de stoep", "Op een gewone fiets"], "\"Daarop\" wijst naar de loopfiets uit de zin ervoor."]])

add(2, "Brand in de keuken", """
Een pan met olie kan plotseling vlam vatten. Gooi er dan nooit water op. Het water verdampt in een klap en slingert de brandende olie de keuken in. Zet het vuur uit en schuif een deksel over de pan. Zonder zuurstof dooft de vlam vanzelf. Laat de pan daarna staan tot hij is afgekoeld. Til je het deksel te vroeg op, dan kan het vuur opnieuw beginnen.""",
 [["conclusie", "Waarom dooft de vlam onder een deksel?", ["Er komt geen zuurstof meer bij", "Het deksel is koud", "De olie raakt op", "Het deksel is nat"], "Zonder zuurstof dooft de vlam."],
  ["volgorde", "Wat doe je nadat het deksel op de pan ligt?", ["De pan laten staan tot hij is afgekoeld", "Water erop gooien", "Het deksel optillen om te kijken", "De pan naar buiten dragen"], "Laat de pan staan. Te vroeg optillen is gevaarlijk."],
  ["tekstdoel", "Waarom is deze tekst geschreven?", ["Om uit te leggen wat je moet doen bij vlam in de pan", "Om een recept te geven", "Om olie te verkopen", "Om een verhaal te vertellen"], "De tekst geeft een instructie voor een gevaarlijke situatie."]])

add(2, "De oudste boom van het dorp", """
Op het plein van Zandhoven staat een lindeboom van ruim driehonderd jaar oud. De gemeente wilde hem vorig jaar kappen, omdat er takken naar beneden vielen. Bewoners kwamen in actie. Een boomverzorger onderzocht de linde en zag dat alleen de bovenste takken ziek waren. Die zijn nu weggehaald. Stalen kabels houden de kroon bij elkaar. De boom kan zo nog tientallen jaren mee.""",
 [["conclusie", "Waarom is de boom niet gekapt?", ["Alleen een deel was ziek en dat kon worden weggehaald", "De gemeente had geen geld", "De boom was te dik", "De bewoners hielden de zaag tegen"], "De boomverzorger vond alleen zieke takken bovenin."],
  ["volgorde", "Wat gebeurde er nadat bewoners in actie kwamen?", ["Een boomverzorger onderzocht de linde", "De gemeente kapte de boom", "Er vielen takken naar beneden", "De boom werd geplant"], "Na de actie volgde het onderzoek."],
  ["woordbetekenis", "Wat is de \"kroon\" van een boom?", ["De takken en bladeren bovenaan", "De wortels", "De schors", "De stam"], "Kabels houden de kroon bij elkaar. Dat zijn de takken bovenin."]])

add(2, "De zus van Noah", """
Noahs zus Elin is doof. Thuis praten ze met hun handen. Op school doet Noah dat soms per ongeluk ook. Zijn vrienden vonden dat eerst raar. Toen leerde hij ze een paar gebaren: 'voetbal', 'pauze' en 'dank je'. Nu gebruiken ze die in de klas, als ze eigenlijk stil moeten zijn. De juf doet alsof ze het niet ziet. Stiekem kent zij ze ook al.""",
 [["conclusie", "Waarom gebruiken de vrienden de gebaren in de klas?", ["Zo kunnen ze iets zeggen zonder geluid", "Omdat de juf doof is", "Omdat het een opdracht is", "Om Elin te plagen"], "Ze gebruiken ze als ze eigenlijk stil moeten zijn."],
  ["conclusie", "Wat laat de laatste zin zien?", ["De juf vindt het stiekem leuk", "De juf is boos", "De juf snapt er niets van", "De juf is ook doof"], "Ze doet alsof ze niets ziet, maar heeft de gebaren zelf geleerd."],
  ["verwijswoord", "\"Stiekem kent zij ze ook al.\" Wat kent de juf?", ["De gebaren", "De vrienden", "De regels", "De namen"], "\"Ze\" wijst terug naar de gebaren."]])

add(2, "Waarom de zee zout is", """
Regen is zoet, rivieren zijn zoet, en toch is de zee zout. Dat komt doordat regenwater een heel klein beetje zout uit stenen en aarde oplost. Rivieren voeren dat mee naar zee. Daar verdampt het water door de zon, maar het zout blijft achter. Dat gaat al miljoenen jaren zo. Een rivier bevat dus ook zout, alleen zo weinig dat je het niet proeft.""",
 [["conclusie", "Waarom wordt de zee steeds zouter en een rivier niet?", ["In zee verdampt het water en blijft het zout achter", "In zee valt geen regen", "Rivieren zijn kouder", "Vissen maken zout"], "Het water verdampt, het zout blijft. In een rivier stroomt alles door."],
  ["verwijswoord", "\"Daar verdampt het water door de zon.\" Waar?", ["In de zee", "In de rivier", "In de regen", "In de stenen"], "\"Daar\" wijst naar de zee uit de zin ervoor."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Hoe het zout in de zee komt", "Waarom regen zoet is", "Hoe je zout maakt", "Dat rivieren naar zee stromen"], "De hele tekst geeft antwoord op de vraag uit de titel."]])

add(2, "Het lokaal zonder stoelen", """
In groep 7 van basisschool De Wissel staan sinds kort statafels. Wie wil, mag staand werken. Meester Ruud kwam op het idee toen hij merkte dat veel kinderen na een uur zitten gingen wiebelen. Niet iedereen is enthousiast. Sommige kinderen krijgen er moeie benen van. Daarom zijn er ook nog gewone tafels. Na de herfstvakantie mag de klas stemmen of de statafels blijven.""",
 [["conclusie", "Waarom zette de meester statafels neer?", ["Kinderen werden onrustig van lang zitten", "De stoelen waren kapot", "Het lokaal was te klein", "De directeur wilde het"], "Veel kinderen gingen na een uur zitten wiebelen."],
  ["feitmening", "Welke zin is een mening?", ["Staand werken is veel prettiger", "Er staan statafels in het lokaal", "De klas mag stemmen", "Er zijn ook gewone tafels"], "Wat prettig is, verschilt per kind."],
  ["volgorde", "Wat gebeurt er na de herfstvakantie?", ["De klas stemt over de statafels", "De statafels worden geplaatst", "De meester krijgt het idee", "De gewone tafels gaan weg"], "Dan mag de klas stemmen of ze blijven."]])

# ---------------- niveau 3 ----------------
add(3, "De eerlijke winkel", """
In een dorp in Friesland staat een groentekraam zonder verkoper. Je weegt zelf af, rekent zelf uit wat het kost en stopt het geld in een blikje. De eigenaar vertelt dat er zelden iets wordt gestolen. Volgens hem komt dat doordat klanten weten dat hij hen vertrouwt. Wie vertrouwen krijgt, wil dat niet beschamen. In een grote stad, waar niemand elkaar kent, zou het volgens hem minder goed gaan.""",
 [["conclusie", "Waarom wordt er volgens de eigenaar weinig gestolen?", ["Mensen willen het vertrouwen niet beschamen", "Er hangt een camera", "De groente is goedkoop", "De politie controleert vaak"], "Wie vertrouwen krijgt, wil dat niet beschamen."],
  ["woordbetekenis", "Wat betekent \"vertrouwen beschamen\"?", ["Iemand teleurstellen die op je rekende", "Iemand bedanken", "Iemand helpen", "Iemand iets lenen"], "Als je steelt terwijl iemand je vertrouwt, stel je hem teleur."],
  ["feitmening", "Welke uitspraak is een mening van de eigenaar?", ["In een grote stad zou het minder goed gaan", "Er staat een blikje voor het geld", "Je weegt de groente zelf af", "De kraam heeft geen verkoper"], "Dat is zijn verwachting. Het is niet onderzocht."]])

add(3, "Het vierde doelpunt", """
Met nog twee minuten te spelen stond het 3-3. Fay kreeg de bal op het middenveld. Voor haar liep Roos vrij, maar Fay zag alleen het doel. Ze schoot. De bal vloog een meter naast. In de laatste seconde scoorde de tegenstander. In de kleedkamer zei niemand iets. Fay trok langzaam haar scheenbeschermers uit. Toen Roos langsliep, zei ze zacht: 'Ik had moeten afspelen.'""",
 [["conclusie", "Waarom is het stil in de kleedkamer?", ["Het team heeft net verloren", "De trainer is boos", "Iedereen is moe", "Er is iemand geblesseerd"], "De tegenstander scoorde in de laatste seconde."],
  ["conclusie", "Wat laat de laatste zin zien over Fay?", ["Ze ziet in dat ze een fout maakte en geeft dat toe", "Ze is boos op Roos", "Ze wil stoppen met voetbal", "Ze vindt dat Roos schuld heeft"], "Ze zegt zelf dat ze had moeten afspelen."],
  ["verwijswoord", "\"Toen Roos langsliep, zei ze zacht...\" Wie is \"ze\"?", ["Fay", "Roos", "De trainer", "De keeper"], "Fay is degene die schoot en nu spijt heeft."]])

add(3, "Lichtvervuiling", """
In Nederland wordt het bijna nergens meer echt donker. Straatlantaarns, kassen en reclameborden verlichten de hemel. Daardoor zie je in een stad hooguit een paar tientallen sterren, terwijl het er op een donkere plek duizenden zijn. Het licht stoort ook dieren. Trekvogels raken hun richting kwijt en vleermuizen mijden verlichte wegen. Enkele gemeenten doven daarom na middernacht de helft van de lantaarns. Uit metingen blijkt dat het aantal ongelukken daardoor niet toeneemt.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Te veel licht in de nacht heeft nadelen, en er is iets aan te doen", "Sterren zijn mooi", "Lantaarns zijn gevaarlijk", "Vleermuizen houden van donker"], "De tekst noemt het probleem, de gevolgen en een oplossing."],
  ["conclusie", "Waarom noemt de schrijver de metingen in de laatste zin?", ["Om te laten zien dat minder licht niet onveiliger is", "Om te laten zien dat er veel ongelukken zijn", "Om gemeenten te bekritiseren", "Om uit te leggen hoe je meet"], "Een bezwaar tegen doven is veiligheid. De metingen nemen dat weg."],
  ["woordbetekenis", "Wat betekent \"mijden\"?", ["Ergens wegblijven", "Ergens naartoe gaan", "Iets opeten", "Iets beschermen"], "Vleermuizen blijven weg van verlichte wegen."]])

add(3, "De opdracht", """
Voor aardrijkskunde moest groep 8 in tweetallen een land presenteren. Jelle werd gekoppeld aan Sara, die bijna nooit iets zei. Hij zuchtte. Bij de eerste afspraak legde Sara een map op tafel. Ze had kaarten getekend, een tijdlijn gemaakt en drie boeken uit de bibliotheek gehaald. Jelle bladerde zwijgend. 'Ik praat niet graag voor de klas,' zei ze. 'Maar jij wel.' Jelle knikte langzaam. Dit ging beter worden dan hij had gedacht.""",
 [["conclusie", "Waarom zuchtte Jelle eerst?", ["Hij dacht dat Sara weinig zou bijdragen", "Hij hield niet van aardrijkskunde", "Hij wilde alleen werken", "Hij was moe"], "Sara zei bijna nooit iets. Hij verwachtte er weinig van."],
  ["conclusie", "Hoe gaan ze het werk verdelen?", ["Sara bereidt voor, Jelle presenteert", "Jelle doet alles", "Sara doet alles", "Ze doen allebei hetzelfde"], "Zij praat niet graag voor de klas, hij wel. Zij had het werk al gedaan."],
  ["hoofdgedachte", "Wat is de boodschap van dit verhaal?", ["Wie stil is, kan toch veel in huis hebben", "Samenwerken is lastig", "Presenteren is eng", "Aardrijkskunde is leuk"], "Jelle had Sara verkeerd ingeschat."]])

add(3, "Waarom treinen vertraging hebben bij bladeren", """
Elk najaar klagen reizigers over vertraagde treinen door bladeren op het spoor. Dat klinkt als een smoes, maar het is echt een probleem. Bladeren worden door de wielen tot een dunne, gladde laag geperst. Een trein kan daarop minder goed remmen en optrekken. Machinisten moeten daarom eerder beginnen met remmen en rijden voorzichtiger. Speciale treinen spuiten 's nachts een mengsel van zand en gel op de rails om de grip te herstellen.""",
 [["conclusie", "Waarom rijden treinen langzamer als er bladeren liggen?", ["De rails worden glad, dus remmen duurt langer", "De bladeren blokkeren de wielen", "De machinist ziet minder", "Het spoor zakt weg"], "De gladde laag geeft minder grip bij remmen en optrekken."],
  ["tekstdoel", "Wat wil de schrijver bereiken?", ["Uitleggen dat bladeren op het spoor een echt probleem zijn", "Reizigers gelijk geven dat het een smoes is", "Reclame maken voor de trein", "Vertellen hoe je een trein bestuurt"], "De schrijver legt uit waarom het geen smoes is."],
  ["woordbetekenis", "Wat is een \"smoes\"?", ["Een verzonnen excuus", "Een soort blad", "Een deel van een trein", "Een waarschuwing"], "Het klinkt als een smoes: alsof het niet echt de reden is."]])

add(3, "De proefwerkweek", """
Sommige scholen plannen alle toetsen in één week. Voorstanders vinden dat duidelijk: je weet precies waar je aan toe bent en daarna ben je vrij. Tegenstanders zien een nadeel. Leerlingen stampen alles in een paar dagen in hun hoofd en zijn het een maand later weer kwijt. Onderzoek naar leren wijst uit dat je stof beter onthoudt als je er met tussenpozen op terugkomt. Verspreide, kleinere toetsen passen daar beter bij, ook al voelt dat rommeliger.""",
 [["conclusie", "Wat pleit volgens de tekst tegen een toetsweek?", ["Je onthoudt beter als je verspreid leert", "Het is te duidelijk", "Leerlingen hebben te veel vrije tijd", "Leraren moeten te veel nakijken"], "Onderzoek laat zien dat herhalen met tussenpozen beter werkt."],
  ["woordbetekenis", "Wat betekent \"met tussenpozen\"?", ["Met steeds wat tijd ertussen", "Zonder pauze", "Heel snel", "Samen met anderen"], "Je komt er later nog eens op terug, en daarna weer."],
  ["feitmening", "Welke zin is een mening?", ["Een toetsweek is lekker duidelijk", "Sommige scholen plannen alle toetsen in één week", "Onderzoek wijst uit dat herhalen helpt", "Leerlingen leren dan in een paar dagen"], "Of iets lekker duidelijk is, vindt iemand."]])

add(3, "De ansichtkaart", """
Oma stuurt nog altijd kaarten. Elke vakantie valt er één op de mat, met een postzegel en haar schuine handschrift. Mijn neef vindt het ouderwets. Hij stuurt een foto met zijn telefoon, die er in twee seconden is. Toch hangen oma's kaarten bij ons op de koelkast en zijn de foto's van mijn neef na een dag weggezakt in een lange rij berichten. Blijkbaar is snel niet hetzelfde als blijvend.""",
 [["hoofdgedachte", "Wat bedoelt de schrijver met de laatste zin?", ["Iets wat snel aankomt, wordt ook snel vergeten", "Kaarten zijn sneller dan foto's", "Oma is ouderwets", "Telefoons zijn slecht"], "De foto is er snel, maar verdwijnt. De kaart blijft hangen."],
  ["verwijswoord", "\"Hij stuurt een foto met zijn telefoon, die er in twee seconden is.\" Wat is er in twee seconden?", ["De foto", "De telefoon", "De kaart", "De neef"], "\"Die\" wijst terug naar de foto."],
  ["conclusie", "Wat vindt de schrijver van de kaarten van oma?", ["Waardevol", "Overbodig", "Lelijk", "Te duur"], "Ze hangen op de koelkast. De schrijver waardeert dat ze blijven."]])

add(3, "Schoolpleinen van tegels", """
Veel schoolpleinen bestaan uit tegels met een klimrek in het midden. Dat is makkelijk schoon te houden, maar het heeft nadelen. Op een warme dag wordt zo'n plein heter dan de straat eromheen. Bij een flinke bui kan het water nergens heen. En kinderen spelen er minder gevarieerd: vooral rennen en voetballen. Op pleinen met struiken, zand en heuveltjes zien onderzoekers meer soorten spel en minder ruzie. De aanleg kost wel meer, en het onderhoud ook.""",
 [["conclusie", "Welk nadeel van een groen plein noemt de schrijver?", ["Het is duurder in aanleg en onderhoud", "Er is minder ruimte", "Kinderen worden vies", "Er is meer ruzie"], "De laatste zin noemt de kosten."],
  ["conclusie", "Waarom is er op een tegelplein een probleem bij regen?", ["Het water kan niet in de grond zakken", "De tegels gaan kapot", "Het klimrek roest", "Kinderen mogen niet naar buiten"], "Tegels laten geen water door."],
  ["tekstdoel", "Hoe gaat de schrijver met het onderwerp om?", ["Hij noemt voor- en nadelen van beide soorten pleinen", "Hij is fel tegen groene pleinen", "Hij vertelt alleen een verhaal", "Hij maakt reclame voor tegels"], "Tegels zijn makkelijk maar heet. Groen is beter voor spel maar duurder."]])

add(3, "De getuige", """
Na het ongeluk op het kruispunt ondervroeg de politie drie omstanders. De eerste wist zeker dat de fietser door rood reed. De tweede zei dat het licht net op groen sprong. De derde had vooral op de vrachtwagen gelet en wist het niet. Alle drie waren eerlijk. Toch klopte er hooguit één verhaal. Ons geheugen vult ontbrekende stukjes ongemerkt in met wat het meest logisch lijkt. Daarom hecht een rechter meer waarde aan camerabeelden dan aan één getuige.""",
 [["hoofdgedachte", "Wat wil de schrijver duidelijk maken?", ["Een eerlijke getuige kan zich toch vergissen", "Getuigen liegen vaak", "Fietsers rijden door rood", "De politie werkt slordig"], "Alle drie waren eerlijk, toch klopten de verhalen niet met elkaar."],
  ["conclusie", "Waarom vertrouwt een rechter liever op camerabeelden?", ["Een camera vult niets zelf in", "Camera's zijn goedkoper", "Getuigen komen niet opdagen", "Beelden zijn sneller"], "Het geheugen vult stukjes in. Een camera doet dat niet."],
  ["woordbetekenis", "Wat betekent \"ongemerkt\"?", ["Zonder dat je het doorhebt", "Met opzet", "Heel langzaam", "Op verzoek"], "Je merkt zelf niet dat je geheugen iets aanvult."]])

add(3, "Het laatste stuk taart", """
Op het bord lag nog één punt appeltaart. Vier neven en nichten keken ernaar. 'Ik ben de oudste,' zei Daan. 'Ik heb nog niks gehad,' zei Evi, wat niet waar was. Tante pakte een mes. 'Wie snijdt, kiest als laatste,' zei ze, en ze gaf het mes aan Daan. Daan staarde naar de punt. Hij sneed langzamer dan hij ooit iets had gesneden. De vier stukjes waren precies even groot.""",
 [["conclusie", "Waarom snijdt Daan zo precies?", ["Hij krijgt zelf het stuk dat overblijft", "Hij wil indruk maken op tante", "Hij is bang voor het mes", "Hij houdt niet van taart"], "Wie snijdt, kiest als laatste. Een ongelijk stuk is dus in zijn nadeel."],
  ["conclusie", "Wat laat de regel van tante zien?", ["Ze zorgt slim voor eerlijk delen zonder ruzie", "Ze heeft een hekel aan taart", "Ze trekt Daan voor", "Ze wil de taart zelf opeten"], "Door de regel heeft de snijder er belang bij om eerlijk te zijn."],
  ["verwijswoord", "\"'Ik heb nog niks gehad,' zei Evi, wat niet waar was.\" Wat was niet waar?", ["Dat Evi nog niets had gehad", "Dat Daan de oudste was", "Dat er nog taart was", "Dat tante een mes pakte"], "\"Wat\" wijst terug naar wat Evi zegt."]])

add(3, "Stadsduiven voeren", """
In veel steden is het verboden om duiven te voeren. Dat lijkt hard, want de dieren zien er hongerig uit. Toch helpt voeren ze niet. Duiven die veel eten vinden, krijgen meer jongen. Na een jaar zijn er dan twee keer zoveel vogels die om hetzelfde voedsel vechten. Bovendien trekt het brood dat blijft liggen ratten aan. Gemeenten die het voeren stoppen en nestplekken dichtmaken, zien het aantal duiven langzaam dalen zonder dat er dieren verhongeren.""",
 [["conclusie", "Waarom maakt voeren het probleem groter?", ["Er komen meer duiven, die samen weer te weinig hebben", "Duiven worden er ziek van", "Duiven vliegen dan weg", "Brood is te duur"], "Meer eten geeft meer jongen. Dan is er opnieuw te weinig."],
  ["tekstdoel", "Wat wil de schrijver bereiken?", ["Uitleggen waarom een voerverbod zinvol is", "Mensen aanmoedigen om duiven te voeren", "Duiven belachelijk maken", "Vertellen hoe duiven nesten bouwen"], "De tekst neemt het bezwaar weg dat een verbod hard zou zijn."],
  ["woordbetekenis", "Wat betekent \"dalen\"?", ["Minder worden", "Meer worden", "Gelijk blijven", "Wegvliegen"], "Het aantal duiven wordt langzaam kleiner."]])

add(3, "De uitvinder van de rits", """
De ritssluiting zit nu aan bijna elke jas, maar het duurde lang voordat hij werkte. De eerste versies uit de negentiende eeuw sprongen open of roestten vast. Pas rond 1913 kwam er een ontwerp met kleine, in elkaar grijpende tandjes dat betrouwbaar was. Kledingmakers bleven nog jaren aan knopen vasthouden. De rits brak door toen hij in laarzen en legerkleding werd gebruikt. Een goede uitvinding heeft dus niet alleen een bedenker nodig, maar ook iemand die hem durft te gebruiken.""",
 [["hoofdgedachte", "Wat is de hoofdgedachte?", ["Een uitvinding slaagt pas als mensen hem gaan gebruiken", "De rits is in 1913 bedacht", "Knopen zijn beter dan ritsen", "Legerkleding heeft ritsen"], "De slotzin vat het samen."],
  ["volgorde", "Wat gebeurde er nadat het betrouwbare ontwerp klaar was?", ["Kledingmakers bleven eerst nog knopen gebruiken", "De rits roestte vast", "De eerste rits werd gemaakt", "Iedereen droeg meteen ritsen"], "Ze bleven nog jaren aan knopen vasthouden."],
  ["woordbetekenis", "Wat betekent \"betrouwbaar\"?", ["Je kunt erop rekenen dat het werkt", "Het is goedkoop", "Het is nieuw", "Het is mooi"], "De eerdere versies sprongen open. Deze deed het wel."]])

add(3, "Wie het eerst komt", """
Bij de bakker op de hoek trek je geen nummertje. Je onthoudt gewoon wie er voor je was. Dat gaat bijna altijd goed. Wie voordringt, krijgt een boze blik en dat is meestal straf genoeg. Toen de winkel een tijd een nummerautomaat had, werd het er niet eerlijker op. Mensen keken alleen nog naar het scherm en niet meer naar elkaar. Een oudere klant die haar bril vergeten was, werd drie keer overgeslagen. De automaat is weer weggehaald.""",
 [["conclusie", "Waarom is de nummerautomaat weggehaald?", ["Mensen letten niet meer op elkaar", "Hij was te duur", "Hij ging steeds kapot", "Er kwamen te weinig klanten"], "Iedereen keek naar het scherm. Een klant werd zelfs overgeslagen."],
  ["hoofdgedachte", "Wat wil de schrijver zeggen?", ["Een systeem is niet altijd beter dan op elkaar letten", "Nummertjes zijn altijd oneerlijk", "Oudere mensen moeten voorgaan", "De bakker is ouderwets"], "Zonder automaat ging het goed, met automaat slechter."],
  ["woordbetekenis", "Wat is \"voordringen\"?", ["Voor je beurt gaan", "Achteraan aansluiten", "Lang wachten", "Iets terugbrengen"], "Wie voordringt, slaat anderen in de rij over."]])

add(3, "Het stille kind", """
Op de eerste ouderavond vertelde de juf dat Mira weinig zei in de kring. Haar vader knikte. Thuis was dat ook zo. De juf probeerde iets nieuws. Voortaan mochten kinderen hun antwoord eerst opschrijven en dan pas voorlezen. In de derde week stak Mira haar blaadje omhoog. Ze las twee zinnen voor, met een rood hoofd. Niemand lachte. De week daarna las ze er vier.""",
 [["conclusie", "Waarom liet de juf kinderen hun antwoord eerst opschrijven?", ["Zo kreeg Mira tijd om na te denken en durfde ze meer", "Om het schrijven te oefenen", "Omdat de klas te druk was", "Omdat de vader dat vroeg"], "Na die verandering ging Mira voorlezen."],
  ["conclusie", "Wat laat de laatste zin zien?", ["Mira durft steeds meer", "Mira leest te lang", "De juf geeft meer werk", "De klas verveelt zich"], "Eerst twee zinnen, een week later vier."],
  ["verwijswoord", "\"Thuis was dat ook zo.\" Wat was thuis ook zo?", ["Dat Mira weinig zei", "Dat de juf iets nieuws probeerde", "Dat niemand lachte", "Dat Mira voorlas"], "\"Dat\" wijst naar het weinig zeggen uit de zin ervoor."]])

add(3, "Regen meten", """
Een regenmeter is een eenvoudig instrument: een trechter boven een smalle buis met streepjes. Toch kun je er makkelijk verkeerd mee meten. Staat hij onder een boom, dan vangt hij te weinig op. Staat hij vlak naast een muur, dan spat er water in en meet je te veel. Weerkundigen plaatsen hem daarom op een open veld, op een vaste hoogte. Alleen dan kun je de metingen van verschillende plaatsen eerlijk met elkaar vergelijken.""",
 [["conclusie", "Waarom moet een regenmeter overal op dezelfde manier staan?", ["Anders kun je metingen niet vergelijken", "Anders valt hij om", "Anders vriest hij kapot", "Anders is hij te duur"], "De laatste zin geeft de reden."],
  ["conclusie", "Wat gaat er mis als de meter onder een boom staat?", ["Hij meet te weinig regen", "Hij meet te veel regen", "Hij raakt verstopt met zand", "Hij meet de wind"], "De boom houdt een deel van de regen tegen."],
  ["hoofdgedachte", "Waar gaat de tekst over?", ["Waar je een regenmeter moet zetten om goed te meten", "Hoe je een regenmeter maakt", "Hoeveel regen er valt", "Waarom het regent"], "De tekst gaat over fouten door de plaats en de oplossing."]])
