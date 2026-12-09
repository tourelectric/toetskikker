/* Toetskikker: makkelijke leesteksten (niveau 1) voor groep 6 en kinderen die lezen nog lastig vinden.
   Korte zinnen, bekende woorden. Eigen teksten (dec 2026). Ook: niveau voor oudere teksten zonder niveau (C.nvfix). */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.lezen=C.lezen||[];
const add=(t,p,q,lang)=>C.lezen.push(Object.assign({t,p,q,nv:1},lang?{lang:true}:{}));
const H='hoofdgedachte',V='verwijswoord',W='woordbetekenis',K='conclusie',F='feitmening',D='tekstdoel',O='volgorde';
const hg=(a,b,c,d)=>[H,'Waar gaat de tekst vooral over?',[a,b,c,d],'Kijk waar bijna alle zinnen over gaan. Dat is de hoofdgedachte.'];

add('De egel in de tuin','In onze tuin woont een egel. Overdag slaapt hij onder de struiken. Als het donker wordt, komt hij tevoorschijn. Hij zoekt slakken en kevers. Mama zet soms een bakje water neer. Melk geven we niet, want daar wordt een egel ziek van. In de winter slaapt de egel lang. Dan zien we hem maanden niet.',[
 hg('Over een egel die in de tuin woont','Over slakken en kevers','Over het weer in de winter','Over een bakje melk'),
 [V,'"Dan zien we hem maanden niet." Wie is "hem"?',['De egel','Papa','Een kever','Een slak'],'"Hem" verwijst naar de egel.'],
 [K,'Waarom geven ze de egel geen melk?',['Een egel wordt ziek van melk','De egel lust geen melk','Melk is te duur','Mama vergeet het'],'In de tekst staat dat een egel ziek wordt van melk.'],
 [W,'Wat betekent "tevoorschijn komen"?',['Te zien zijn','Gaan slapen','Weglopen','Zich verstoppen'],'Als iets tevoorschijn komt, kun je het zien.']]);

add('Naar de bibliotheek','Elke woensdag gaat Noor naar de bibliotheek. Ze mag vijf boeken lenen. Lenen is gratis voor kinderen. Noor kiest graag boeken over paarden. Na drie weken brengt ze de boeken terug. Is ze te laat? Dan hoeft ze niets te betalen. Wel moet ze het boek zo snel mogelijk terugbrengen.',[
 hg('Noor leent boeken in de bibliotheek','Noor rijdt op een paard','De bibliotheek is te klein','Noor koopt vijf boeken'),
 [K,'Hoeveel boeken mag Noor lenen?',['Vijf','Drie','Tien','Eén'],'In de tekst staat: ze mag vijf boeken lenen.'],
 [K,'Noor brengt een boek te laat terug. Wat gebeurt er?',['Ze hoeft niets te betalen','Ze krijgt een boete','Ze mag niet meer lenen','Ze moet een nieuw boek kopen'],'Is ze te laat, dan hoeft ze niets te betalen.'],
 [O,'Wat doet Noor eerst?',['Ze kiest boeken uit','Ze brengt de boeken terug','Ze is te laat met terugbrengen','Ze betaalt niets'],'Eerst kiest ze boeken. Pas na drie weken brengt ze ze terug.']]);

add('Een sneeuwpop maken','Gisteren viel er veel sneeuw. Sem en Lotte gingen meteen naar buiten. Eerst rolden ze een grote bal voor de buik. Daarna maakten ze een kleinere bal voor het hoofd. Lotte gaf de sneeuwpop een wortel als neus. Sem zette er een oude pet op. Aan het eind van de dag begon het te dooien.',[
 [O,'Wat deden ze eerst?',['Een grote bal rollen','Een wortel als neus geven','Een pet opzetten','Een kleine bal maken'],'Eerst rolden ze een grote bal voor de buik.'],
 [V,'"Daarna maakten ze een kleinere bal." Wie zijn "ze"?',['Sem en Lotte','De sneeuwpoppen','De buren','Papa en mama'],'"Ze" zijn Sem en Lotte.'],
 [W,'Wat betekent "dooien"?',['Sneeuw en ijs gaan smelten','Het gaat hard sneeuwen','Het gaat vriezen','Het gaat waaien'],'Als het dooit, smelten sneeuw en ijs.'],
 [K,'Wat zette Sem op de sneeuwpop?',['Een oude pet','Een wortel','Een sjaal','Een muts'],'Sem zette er een oude pet op.']]);

add('Waarom de zee zout is','Zeewater smaakt zout. Dat komt door de regen. Regen stroomt over stenen en neemt kleine stukjes zout mee. Rivieren brengen dat zout naar de zee. Het water in de zee verdampt door de zon. Het zout blijft achter. Zo blijft de zee zout.',[
 [H,'Wat legt de tekst uit?',['Waarom zeewater zout is','Hoe je zout maakt','Waarom het regent','Hoe groot de zee is'],'De tekst legt uit waar het zout in de zee vandaan komt.'],
 [D,'Wat is het doel van de tekst?',['Iets uitleggen','Een grap vertellen','Je overhalen om te zwemmen','Een recept geven'],'De tekst legt iets uit.'],
 [K,'Wat blijft achter als zeewater verdampt?',['Het zout','De regen','De stenen','De rivier'],'Het water verdampt, het zout blijft achter.'],
 [W,'Wat betekent "verdampen"?',['Water wordt een gas en gaat de lucht in','Water wordt ijs','Water stroomt weg','Water wordt zout'],'Bij verdampen gaat water als damp de lucht in.']]);

add('Mijn hond Bolle','Ik heb een hond. Hij heet Bolle. Bolle is bruin met witte vlekken. Hij is drie jaar oud. Elke ochtend loop ik met hem door het park. Bolle rent graag achter ballen aan. Hij is bang voor onweer. Dan kruipt hij onder mijn bed. Ik vind Bolle de liefste hond van de wereld.',[
 hg('Over de hond van de schrijver','Over onweer','Over een park','Over ballen'),
 [F,'Welke zin is een mening?',['Bolle is de liefste hond van de wereld.','Bolle is drie jaar oud.','Bolle is bruin met witte vlekken.','Bolle rent graag achter ballen aan.'],'"De liefste" is wat de schrijver vindt. Dat is een mening.'],
 [V,'"Dan kruipt hij onder mijn bed." Wanneer is "dan"?',['Als het onweert','Als hij eet','Elke ochtend','In het park'],'"Dan" verwijst naar onweer.'],
 [K,'Waar loopt de schrijver met Bolle?',['In het park','Op het strand','In het bos','Op school'],'Elke ochtend loopt hij met Bolle door het park.']]);

add('De nieuwe juf','Groep 6 heeft een nieuwe juf. Ze heet juf Sanne. Juf Sanne komt uit Groningen. Ze houdt van zingen en tekenen. Op haar eerste dag nam ze een gitaar mee. Ze zong een liedje voor de klas. De kinderen moesten lachen, want het liedje ging over een kikker die niet kon springen.',[
 hg('Over de nieuwe juf van groep 6','Over kikkers','Over gitaar leren spelen','Over de stad Groningen'),
 [K,'Waarom moesten de kinderen lachen?',['Het liedje ging over een kikker die niet kon springen','De juf viel van haar stoel','De gitaar was kapot','De juf kwam te laat'],'Het staat in de laatste zin: het liedje ging over een kikker die niet kon springen.'],
 [V,'"Ze zong een liedje voor de klas." Wie is "ze"?',['Juf Sanne','De kikker','Een kind uit de klas','De directeur'],'"Ze" is juf Sanne.'],
 [K,'Waar komt juf Sanne vandaan?',['Uit Groningen','Uit Maastricht','Uit Utrecht','Uit Amsterdam'],'Juf Sanne komt uit Groningen.']]);

add('Een ijsje op het strand','Het was heel warm. Daan ging met zijn opa naar het strand. Ze bouwden een groot zandkasteel. Daarna kregen ze trek. Opa kocht twee ijsjes. Daan nam aardbei en opa nam vanille. Het ijs smolt snel in de zon. Daan moest flink likken om niet te knoeien.',[
 [W,'Wat betekent "trek krijgen"?',['Honger krijgen','Moe worden','Het koud krijgen','Ruzie krijgen'],'Trek hebben betekent dat je zin hebt in eten.'],
 [K,'Welke smaak nam opa?',['Vanille','Aardbei','Chocolade','Citroen'],'Daan nam aardbei en opa nam vanille.'],
 [K,'Waarom smolt het ijs snel?',['Het was heel warm','Het ijs was oud','Daan at te langzaam','Er stond veel wind'],'Het was heel warm en het ijs smolt in de zon.'],
 [O,'Wat gebeurde er eerst?',['Ze bouwden een zandkasteel','Opa kocht ijsjes','Het ijs smolt','Daan likte aan zijn ijsje'],'Eerst bouwden ze een zandkasteel. Daarna kregen ze trek.']]);

add('Fietsen naar school','Fenna fietst elke dag naar school. Het is twee kilometer. Ze fietst samen met haar buurjongen Luuk. Bij de grote weg stappen ze af. Daar steken ze over bij het zebrapad. Ze dragen allebei een geel hesje. Zo zien auto’s hen goed. Op school zetten ze hun fiets in het fietsenhok.',[
 [K,'Waarom dragen ze een geel hesje?',['Zodat auto’s hen goed zien','Omdat het koud is','Omdat het mooi is','Omdat geel hun lievelingskleur is'],'In de tekst staat: zo zien auto’s hen goed.'],
 [V,'"Zo zien auto’s hen goed." Wie zijn "hen"?',['Fenna en Luuk','De auto’s','De kinderen van de klas','De juf en de meester'],'"Hen" zijn Fenna en Luuk.'],
 [K,'Waar steken ze de grote weg over?',['Bij het zebrapad','Bij het stoplicht','Bij de brug','Bij de school'],'Ze steken over bij het zebrapad.'],
 hg('Hoe Fenna en Luuk naar school fietsen','Waarom hesjes geel zijn','Hoe groot het fietsenhok is','Waar Luuk woont')]);

add('Pannenkoeken bakken','Zo bak je pannenkoeken. Doe eerst bloem in een kom. Voeg melk en een ei toe. Roer alles goed door tot er geen klontjes meer zijn. Doe een klontje boter in de pan. Giet er een beetje beslag in. Draai de pannenkoek om als de bovenkant droog is. Vraag altijd een volwassene om te helpen.',[
 [O,'Wat doe je eerst?',['Bloem in een kom doen','Boter in de pan doen','De pannenkoek omdraaien','Beslag in de pan gieten'],'Eerst doe je bloem in een kom.'],
 [D,'Wat is het doel van deze tekst?',['Uitleggen hoe je iets maakt','Een spannend verhaal vertellen','Je mening geven','Nieuws vertellen'],'De tekst legt stap voor stap uit hoe je pannenkoeken bakt.'],
 [W,'Wat is "beslag"?',['Het mengsel van bloem, melk en ei','Een soort pan','Boter','Een klontje'],'Beslag is wat je in de kom hebt gemengd.'],
 [K,'Wanneer draai je de pannenkoek om?',['Als de bovenkant droog is','Meteen','Na een uur','Als de pan koud is'],'Je draait hem om als de bovenkant droog is.']]);

add('De kat van de buren','De buren hebben een kat. Ze heet Minoes. Minoes is zwart en heeft groene ogen. Ze zit vaak op onze schutting. Soms komt ze bij ons binnen. Mijn broer vindt katten eng. Ik vind Minoes juist heel gezellig. Ze spint als je haar aait.',[
 [F,'Welke zin is een feit?',['Minoes heeft groene ogen.','Minoes is heel gezellig.','Katten zijn eng.','Minoes is de mooiste kat.'],'Dat Minoes groene ogen heeft, kun je controleren. Dat is een feit.'],
 [V,'"Ze spint als je haar aait." Wie is "ze"?',['Minoes','De buurvrouw','Mijn broer','Mama'],'"Ze" is Minoes.'],
 [K,'Wat vindt de broer van katten?',['Eng','Gezellig','Lief','Grappig'],'Mijn broer vindt katten eng.'],
 [W,'Wat doet een kat als hij spint?',['Een zacht brommend geluid maken','Hard blazen','Wegrennen','Krabben'],'Een kat spint als hij zich fijn voelt: een zacht brommend geluid.']]);

add('Naar de dierentuin','Groep 6 ging op schoolreis naar de dierentuin. Eerst keken ze naar de olifanten. Die stonden in de modder. Daarna gingen ze naar de apen. Een aap gooide met een banaan. Iedereen moest lachen. Om twaalf uur aten ze hun boterhammen op. Daarna zagen ze de pinguïns zwemmen.',[
 hg('Over een schoolreis naar de dierentuin','Over apen die met bananen gooien','Over boterhammen','Over modder'),
 [O,'Welke dieren zagen ze als eerste?',['De olifanten','De apen','De pinguïns','De leeuwen'],'Eerst keken ze naar de olifanten.'],
 [V,'"Die stonden in de modder." Wie zijn "die"?',['De olifanten','De apen','De kinderen','De pinguïns'],'"Die" verwijst naar de olifanten.'],
 [K,'Wat deden ze om twaalf uur?',['Ze aten hun boterhammen','Ze keken naar de olifanten','Ze zagen pinguïns','Ze gingen naar huis'],'Om twaalf uur aten ze hun boterhammen op.']]);

add('Een plantje op de vensterbank','Yara heeft een plantje gekregen. Het staat op de vensterbank. Daar krijgt het veel licht. Elke maandag geeft Yara het plantje water. Niet te veel, anders gaan de wortels rotten. Na een paar weken komt er een kleine bloem. Die is roze. Yara is er trots op.',[
 [K,'Waarom staat het plantje op de vensterbank?',['Daar krijgt het veel licht','Daar is het lekker koel','Daar staat het mooi','Daar kan de kat er niet bij'],'Op de vensterbank krijgt het plantje veel licht.'],
 [K,'Wat gebeurt er als je te veel water geeft?',['De wortels gaan rotten','Er komen meer bloemen','Het plantje groeit sneller','De bloem wordt roze'],'Te veel water en de wortels gaan rotten.'],
 [W,'Wat betekent "trots zijn"?',['Blij zijn met wat je hebt gedaan','Boos zijn','Bang zijn','Moe zijn'],'Trots ben je als je blij bent met iets wat je goed hebt gedaan.'],
 [V,'"Die is roze." Wat is "die"?',['De bloem','De vensterbank','De wortel','Yara'],'"Die" verwijst naar de bloem.']]);

add('Een brief aan oma','Lieve oma,\nHoe gaat het met u? Met mij gaat het goed. Ik heb een tien voor mijn spellingtoets! Volgende week ben ik jarig. Komt u ook naar mijn feestje? Mama bakt een taart met aardbeien. Ik hoop dat u er bent.\nVeel liefs van Milan',[
 [D,'Waarom schrijft Milan deze brief?',['Om oma uit te nodigen voor zijn feestje','Om oma te bedanken voor een cadeau','Om te vertellen dat hij ziek is','Om een recept te geven'],'Milan vraagt: komt u ook naar mijn feestje?'],
 [K,'Welk cijfer haalde Milan voor spelling?',['Een tien','Een acht','Een zes','Een negen'],'Milan haalde een tien.'],
 [V,'"Hoe gaat het met u?" Wie is "u"?',['Oma','Mama','Milan','De juf'],'Milan schrijft aan oma. "U" is oma.'],
 [K,'Wat voor taart bakt mama?',['Een taart met aardbeien','Een chocoladetaart','Een appeltaart','Een slagroomtaart'],'Mama bakt een taart met aardbeien.']]);

add('Paddenstoelen in het bos','In de herfst zie je veel paddenstoelen in het bos. Ze groeien goed als het nat is. Een paddenstoel is geen plant. Hij hoort bij de schimmels. Sommige paddenstoelen zijn giftig. Pluk ze daarom nooit om op te eten. Kijken mag natuurlijk wel.',[
 hg('Over paddenstoelen in de herfst','Over regen','Over planten in de tuin','Over koken'),
 [K,'Waarom mag je paddenstoelen niet plukken om op te eten?',['Sommige zijn giftig','Ze zijn te klein','Ze smaken vies','Ze zijn van de boswachter'],'Sommige paddenstoelen zijn giftig.'],
 [F,'Welke zin is een feit?',['Een paddenstoel hoort bij de schimmels.','Paddenstoelen zijn mooi.','Het bos is in de herfst het leukst.','Paddenstoelen zoeken is saai.'],'Dat een paddenstoel bij de schimmels hoort, kun je opzoeken. De andere zinnen zijn meningen.'],
 [K,'Wanneer groeien paddenstoelen goed?',['Als het nat is','Als het warm en droog is','Als het sneeuwt','Als het waait'],'Ze groeien goed als het nat is.']]);

add('Het verloren knuffelkonijn','Tim was zijn knuffelkonijn kwijt. Hij zocht onder zijn bed. Daar lag het niet. Hij zocht in de kast. Ook niet. Toen keek hij in de wasmand. Daar zat het konijn, helemaal vies! Papa deed het in de wasmachine. De volgende dag was het weer schoon.',[
 hg('Tim zoekt zijn knuffelkonijn','Papa doet de was','Tim ruimt zijn kast op','Een konijn in de tuin'),
 [O,'Waar zocht Tim als eerste?',['Onder zijn bed','In de kast','In de wasmand','In de wasmachine'],'Eerst zocht hij onder zijn bed.'],
 [K,'Waar vond Tim het konijn?',['In de wasmand','Onder zijn bed','In de kast','In de tuin'],'Het konijn zat in de wasmand.'],
 [V,'"Daar lag het niet." Wat is "het"?',['Het knuffelkonijn','Het bed','De kast','De wasmand'],'"Het" is het knuffelkonijn.']]);

add('Zwemles','Jesse zit op zwemles. Hij oefent voor zijn A-diploma. Eerst was hij bang voor het diepe water. Nu durft hij al onder water te zwemmen. De zwemjuf is erg geduldig. Volgende maand mag Jesse afzwemmen. Zijn hele familie komt kijken.',[
 hg('Jesse leert zwemmen voor zijn diploma','De zwemjuf is geduldig','Jesse is bang voor water','Een uitje met de familie'),
 [W,'Wat betekent "afzwemmen"?',['Laten zien wat je kunt om je diploma te halen','Uit het water gaan','Heel ver zwemmen','Stoppen met zwemles'],'Bij afzwemmen laat je zien wat je kunt. Dan krijg je je diploma.'],
 [W,'Wat betekent "geduldig"?',['Rustig kunnen wachten en niet snel boos worden','Heel streng','Snel klaar','Heel sterk'],'Een geduldige juf blijft rustig, ook als het even duurt.'],
 [K,'Waar was Jesse eerst bang voor?',['Het diepe water','De zwemjuf','Zijn familie','Het diploma'],'Eerst was hij bang voor het diepe water.']]);

add('Van kikkerdril tot kikker','In het voorjaar leggen kikkers eitjes in de vijver. Dat heet kikkerdril. Uit de eitjes komen kleine dikkopjes. Die hebben een staart en leven in het water. Na een paar weken krijgen ze poten. De staart wordt steeds korter. Dan zijn het kleine kikkers. Ze kunnen nu ook op het land leven.',[
 [O,'Wat komt er eerst?',['Kikkerdril','Dikkopjes met een staart','Dikkopjes met poten','Kleine kikkers'],'Eerst is er kikkerdril. Daaruit komen de dikkopjes.'],
 [W,'Wat is kikkerdril?',['Eitjes van een kikker','Een jonge kikker','Een soort vis','Een plant in de vijver'],'Kikkerdril zijn de eitjes van een kikker.'],
 [V,'"Die hebben een staart." Wie zijn "die"?',['De dikkopjes','De kikkers','De eitjes','De vissen'],'"Die" verwijst naar de dikkopjes.'],
 [D,'Wat is het doel van de tekst?',['Uitleggen hoe een kikker groeit','Een grappig verhaal vertellen','Reclame maken voor een vijver','Een mening geven over kikkers'],'De tekst legt uit hoe een kikker groeit.']]);

add('Bakker Jan','Bakker Jan staat elke nacht om vier uur op. Dan bakt hij brood en broodjes. Om zeven uur gaat de winkel open. Er staat dan al een rij mensen. Iedereen wil vers brood. Op zaterdag bakt Jan ook taarten. \'s Middags gaat hij slapen, want hij is moe.',[
 hg('Over het werk van bakker Jan','Over taart eten','Over een rij mensen','Over slapen'),
 [K,'Waarom gaat Jan \'s middags slapen?',['Hij is moe, want hij staat heel vroeg op','Hij heeft vrij','De winkel is dicht','Hij is ziek'],'Jan staat om vier uur op. Daarom is hij \'s middags moe.'],
 [K,'Hoe laat gaat de winkel open?',['Om zeven uur','Om vier uur','Om acht uur','Om twaalf uur'],'Om zeven uur gaat de winkel open.'],
 [K,'Wanneer bakt Jan taarten?',['Op zaterdag','Elke dag','Op zondag','Op maandag'],'Op zaterdag bakt Jan ook taarten.']]);

add('Een regenachtige woensdag','Het regent al de hele dag. Luuk mag niet naar buiten. Hij verveelt zich. Dan pakt hij zijn tekenspullen. Hij tekent een draak met vleugels. Mama vindt het een prachtige tekening. Ze hangt hem op de koelkast. Luuk vindt regen nu toch niet zo erg.',[
 [F,'Welke zin is een mening?',['Het is een prachtige tekening.','Luuk tekent een draak.','Het regent de hele dag.','Mama hangt de tekening op.'],'"Prachtig" is wat mama vindt. Dat is een mening.'],
 [W,'Wat betekent "zich vervelen"?',['Niet weten wat je moet doen','Heel blij zijn','Ziek zijn','Boos zijn'],'Als je je verveelt, weet je niet wat je moet doen.'],
 [V,'"Ze hangt hem op de koelkast." Wat is "hem"?',['De tekening','De draak','De regen','Luuk'],'"Hem" verwijst naar de tekening.'],
 [K,'Wat tekent Luuk?',['Een draak met vleugels','Een paard','Een huis','Regen'],'Luuk tekent een draak met vleugels.']]);

add('Het dagboek van Sara','Lief dagboek,\nVandaag was een rare dag. Mijn fiets had een lekke band. Ik moest lopen naar school en kwam te laat. Gelukkig was de juf niet boos. In de pauze speelde ik met Fenna. \'s Avonds heeft papa mijn band geplakt. Morgen kan ik weer fietsen.',[
 [D,'Wat voor tekst is dit?',['Een dagboek','Een gedicht','Een nieuwsbericht','Een recept'],'Sara schrijft over haar eigen dag aan haar dagboek.'],
 [K,'Waarom kwam Sara te laat?',['Haar fiets had een lekke band','Ze had zich verslapen','Het regende','Ze was haar tas vergeten'],'Door de lekke band moest ze lopen.'],
 [W,'Wat betekent "een band plakken"?',['Een gat in een fietsband dichtmaken','Een nieuwe fiets kopen','Een sticker plakken','Een lint vastmaken'],'Bij plakken maak je het gat in de band dicht.'],
 [K,'Wie plakte de band?',['Papa','Sara','De juf','Fenna'],'Papa heeft de band geplakt.']]);

add('De reuzenpanda','Een reuzenpanda woont in de bergen van China. Hij eet bijna alleen bamboe. Dat is een soort hoog gras. Een panda eet wel twaalf uur per dag. Bamboe geeft namelijk niet veel energie. Een babypanda is bij de geboorte heel klein. Hij is ongeveer zo zwaar als een appel.',[
 [K,'Waarom eet een panda zo lang?',['Bamboe geeft niet veel energie','Panda’s hebben altijd honger','Bamboe is lekker','Er groeit veel bamboe'],'Bamboe geeft niet veel energie. Daarom eet een panda zo lang.'],
 [W,'Wat is bamboe volgens de tekst?',['Een soort hoog gras','Een boom met vruchten','Een soort vlees','Een bloem'],'In de tekst staat: dat is een soort hoog gras.'],
 [K,'Waar woont de reuzenpanda?',['In de bergen van China','In Afrika','In de zee','In Nederland'],'De reuzenpanda woont in de bergen van China.'],
 [D,'Wat is het doel van de tekst?',['Informatie geven over panda’s','Een grap vertellen','Reclame maken','Een gedicht laten lezen'],'De tekst geeft informatie over panda’s.']]);

add('Tafeltennis in de pauze','Op het schoolplein staat een tafeltennistafel. In de pauze is het daar druk. Je speelt om de beurt. Wie verliest, gaat achteraan in de rij staan. Milan is erg goed. Hij heeft al vijf keer gewonnen. Maar vandaag versloeg Yara hem. Iedereen klapte voor haar.',[
 hg('Tafeltennis spelen in de pauze','Milan wint altijd','Een nieuwe tafel op school','Klappen in de klas'),
 [K,'Wat gebeurt er met wie verliest?',['Die gaat achteraan in de rij staan','Die mag nog een keer','Die moet naar binnen','Die krijgt een prijs'],'Wie verliest, gaat achteraan in de rij staan.'],
 [W,'Wat betekent "versloeg"?',['Won van','Speelde met','Hielp','Gaf een klap'],'Yara versloeg Milan: ze won van hem.'],
 [V,'"Iedereen klapte voor haar." Wie is "haar"?',['Yara','De juf','Milan','De tafel'],'"Haar" is Yara.']]);

add('Het weer van morgen','Morgen begint de dag met mist. Rond tien uur trekt de mist op. Daarna schijnt de zon. Het wordt ongeveer 15 graden. In de avond komt er een bui. Neem dus een regenjas mee als je laat naar huis gaat.',[
 [D,'Wat is het doel van de tekst?',['Vertellen wat voor weer het wordt','Een verhaal over mist vertellen','Uitleggen wat mist is','Reclame maken voor regenjassen'],'Dit is een weerbericht. Het vertelt wat voor weer het wordt.'],
 [K,'Wanneer komt er een bui?',['In de avond','In de ochtend','Om tien uur','Rond twaalf uur'],'In de avond komt er een bui.'],
 [W,'Wat betekent "de mist trekt op"?',['De mist verdwijnt','Het gaat harder misten','Het gaat regenen','Het wordt donker'],'Als de mist optrekt, verdwijnt hij.'],
 [K,'Hoe warm wordt het?',['Ongeveer 15 graden','Ongeveer 25 graden','Ongeveer 5 graden','Ongeveer 0 graden'],'Het wordt ongeveer 15 graden.']]);

add('Een nieuwe vriend','Er kwam een nieuwe jongen in de klas. Hij heette Omar. Hij kwam uit een andere stad en kende niemand. In de pauze stond hij alleen. Daan vroeg of hij mee wilde voetballen. Omar bleek heel goed te kunnen keepen. Nu zijn Daan en Omar beste vrienden.',[
 hg('Hoe Daan en Omar vrienden werden','Waarom voetbal leuk is','Hoe het is in een andere stad','Wie de beste keeper is'),
 [K,'Waarom stond Omar alleen?',['Hij kende nog niemand','Hij wilde niet spelen','Hij was ziek','Hij had straf'],'Omar was nieuw en kende niemand.'],
 [V,'"Hij heette Omar." Wie is "hij"?',['De nieuwe jongen','Daan','De meester','De keeper van het team'],'"Hij" is de nieuwe jongen.'],
 [W,'Wat betekent "keepen"?',['In het doel staan en de bal tegenhouden','Heel hard rennen','De bal ver schieten','Scheidsrechter zijn'],'Een keeper staat in het doel en houdt de bal tegen.']]);

add('Opruimen na het knutselen','In groep 6 zijn er afspraken over opruimen. Na het knutselen ruimt iedereen zijn eigen plek op. Lijm en scharen gaan terug in de bak. Papiersnippers gooi je in de papierbak. Kwasten was je uit in de wasbak. Pas als alles netjes is, mag de klas naar buiten.',[
 [D,'Wat is het doel van de tekst?',['Afspraken uitleggen','Een spannend verhaal vertellen','Een mening geven','Reclame maken voor lijm'],'De tekst vertelt welke afspraken er zijn.'],
 [K,'Waar gooi je papiersnippers?',['In de papierbak','In de bak met scharen','In de wasbak','Op de grond'],'Papiersnippers gooi je in de papierbak.'],
 [K,'Wanneer mag de klas naar buiten?',['Als alles netjes is','Na tien minuten','Als de bel gaat','Meteen na het knutselen'],'Pas als alles netjes is, mag de klas naar buiten.'],
 [W,'Wat zijn "snippers"?',['Kleine stukjes','Grote vellen','Kleurpotloden','Lijmpotjes'],'Snippers zijn kleine stukjes papier.']]);

add('De maan','De maan draait om de aarde. Hij geeft zelf geen licht. Wat je ziet, is licht van de zon. Daardoor lijkt de maan soms rond en soms een smal sikkeltje. In 1969 liep de eerste mens op de maan. Hij heette Neil Armstrong.',[
 hg('Over de maan','Over de zon','Over sterren','Over raketten'),
 [K,'Waarom kun je de maan zien?',['Hij wordt verlicht door de zon','Hij geeft zelf licht','Er staan lampen op','Hij is heel heet'],'De maan geeft zelf geen licht. Je ziet licht van de zon.'],
 [F,'Welke zin is een feit?',['In 1969 liep de eerste mens op de maan.','De maan is mooier dan de zon.','Een volle maan is het leukst.','De maan is eng in het donker.'],'Dat kun je opzoeken in een boek. Dus is het een feit.'],
 [K,'Wie liep als eerste op de maan?',['Neil Armstrong','Een Nederlander','Niemand','Een astronaut uit China'],'Neil Armstrong liep in 1969 als eerste op de maan.']]);

/* langere makkelijke teksten, met 6 vragen zoals op de toets */
add('Op schoolkamp','Volgende week gaat groep 6 op schoolkamp. Het kamp duurt drie dagen. We slapen in een groot huis in het bos.\n\nOp de eerste dag maken we een speurtocht. Je zoekt in groepjes naar briefjes met opdrachten. Op de tweede dag gaan we zwemmen in het meer. De meester gaat mee het water in. \'s Avonds is er een bonte avond. Elk groepje doet dan een toneelstukje of een liedje. Op de laatste dag ruimen we alles op. Om drie uur halen de ouders ons op bij school.\n\nWat neem je mee? Een slaapzak, een kussen, een zaklamp en kleren voor drie dagen. Telefoons blijven thuis.',[
 hg('Wat groep 6 doet op schoolkamp','Hoe je zwemt in een meer','Hoe je een toneelstuk maakt','Waarom telefoons slecht zijn'),
 [O,'Wat doen ze op de eerste dag?',['Een speurtocht','Zwemmen in het meer','Een bonte avond','Opruimen'],'Op de eerste dag maken ze een speurtocht.'],
 [K,'Hoe lang duurt het kamp?',['Drie dagen','Een week','Twee dagen','Vier dagen'],'Het kamp duurt drie dagen.'],
 [K,'Wat mag je niet meenemen?',['Je telefoon','Een zaklamp','Een slaapzak','Een kussen'],'Telefoons blijven thuis.'],
 [W,'Wat is een "bonte avond"?',['Een avond waarop groepjes iets laten zien, zoals een liedje','Een avond waarop je vroeg naar bed gaat','Een avond met een kleurwedstrijd','Een avond waarop je naar huis gaat'],'Op de bonte avond doet elk groepje een toneelstukje of een liedje.'],
 [K,'Waar halen de ouders de kinderen op?',['Bij school','Bij het huis in het bos','Bij het meer','Bij het station'],'Om drie uur halen de ouders ze op bij school.']],1);

add('Het dierenasiel','In een dierenasiel wonen honden en katten die geen baas meer hebben. Soms zijn ze op straat gevonden. Soms kon hun baas niet meer voor ze zorgen. In het asiel krijgen ze eten, een warme mand en aandacht. Vrijwilligers laten de honden elke dag uit.\n\nWil je een dier uit het asiel? Dan kom je eerst kennismaken. Je praat met de medewerkers. Zij vragen of je genoeg tijd en ruimte hebt. Past het dier bij jou? Dan mag het mee naar huis. Je betaalt een klein bedrag. Daarvan koopt het asiel eten en medicijnen.',[
 hg('Hoe een dierenasiel werkt','Hoe je een hond traint','Waarom katten op straat leven','Wat dierenvoer kost'),
 [W,'Wat is een "vrijwilliger"?',['Iemand die helpt zonder er geld voor te krijgen','Iemand die dieren verkoopt','Een dierenarts','De baas van een hond'],'Een vrijwilliger helpt omdat hij dat zelf wil, zonder loon.'],
 [O,'Wat doe je eerst als je een dier uit het asiel wilt?',['Kennismaken','Betalen','Het dier mee naar huis nemen','Eten kopen'],'Eerst kom je kennismaken.'],
 [K,'Waarvoor gebruikt het asiel het geld dat je betaalt?',['Voor eten en medicijnen','Voor een nieuw gebouw','Voor de vrijwilligers','Voor speelgoed'],'Daarvan koopt het asiel eten en medicijnen.'],
 [K,'Waarom zitten dieren in een asiel?',['Ze hebben geen baas meer','Ze zijn allemaal ziek','Ze zijn te oud','Ze zijn ontsnapt uit de dierentuin'],'In een asiel wonen dieren die geen baas meer hebben.'],
 [V,'"Zij vragen of je genoeg tijd en ruimte hebt." Wie zijn "zij"?',['De medewerkers','De honden','De katten','Je ouders'],'"Zij" zijn de medewerkers van het asiel.']],1);

add('Mijn spreekbeurt over dolfijnen','Mijn spreekbeurt gaat over dolfijnen. Dolfijnen leven in de zee. Ze lijken op vissen, maar het zijn zoogdieren. Ze ademen lucht door een gat boven op hun kop. Dat heet het blaasgat. Dolfijnen leven in groepen. Ze praten met elkaar met fluitjes en klikjes. Een jong dolfijntje drinkt melk bij zijn moeder.\n\nDolfijnen zijn heel slim. Ze kunnen spelen en trucjes leren. Ik vind dolfijnen de mooiste dieren van de zee. Heeft iemand nog een vraag?',[
 hg('Wat dolfijnen zijn en hoe ze leven','Hoe je een spreekbeurt houdt','Welke vissen er in de zee leven','Hoe je dieren trucjes leert'),
 [W,'Wat is het "blaasgat"?',['Het gat waardoor een dolfijn ademt','Een gat in de bodem van de zee','De bek van een dolfijn','Het oor van een dolfijn'],'Een dolfijn ademt lucht door het blaasgat boven op zijn kop.'],
 [F,'Welke zin is een mening?',['Dolfijnen zijn de mooiste dieren van de zee.','Dolfijnen leven in groepen.','Dolfijnen ademen lucht.','Een jong dolfijntje drinkt melk.'],'"De mooiste" is wat de schrijver vindt. Dat is een mening.'],
 [K,'Waarom zijn dolfijnen zoogdieren?',['Ze ademen lucht en drinken melk als ze jong zijn','Ze leven in de zee','Ze zijn slim','Ze kunnen fluiten'],'Zoogdieren ademen lucht en drinken als jong melk bij hun moeder.'],
 [K,'Hoe praten dolfijnen met elkaar?',['Met fluitjes en klikjes','Met hun staart','Ze praten niet','Met kleuren'],'Ze praten met fluitjes en klikjes.'],
 [D,'Wat voor tekst is dit?',['Een spreekbeurt','Een gedicht','Een recept','Een brief'],'De schrijver houdt een spreekbeurt en vraagt aan het eind of er nog vragen zijn.']],1);

add('Nieuw zwembad in Meerdal','In het dorp Meerdal is zaterdag het nieuwe zwembad geopend. De burgemeester knipte een lint door. Daarna mochten de eerste kinderen het water in. Het zwembad heeft een groot bad, een peuterbad en een glijbaan van twintig meter.\n\nHet oude zwembad was meer dan vijftig jaar oud. Het dak lekte en het water was vaak te koud. Daarom besloot de gemeente een nieuw bad te bouwen. Dat duurde twee jaar.\n\nKinderen tot 12 jaar zwemmen op woensdagmiddag gratis. Op andere dagen betalen ze 3 euro.',[
 [D,'Wat is het doel van de tekst?',['Nieuws vertellen over het zwembad','Een verhaal verzinnen','Uitleggen hoe je zwemt','Een mening geven over de burgemeester'],'Dit is een nieuwsbericht over de opening van het zwembad.'],
 [K,'Waarom kwam er een nieuw zwembad?',['Het oude was oud, het dak lekte en het water was koud','Er kwamen te veel mensen','De burgemeester wilde een glijbaan','Het oude zwembad was afgebrand'],'Het oude zwembad was oud, het dak lekte en het water was vaak te koud.'],
 [K,'Hoe lang duurde het bouwen?',['Twee jaar','Vijftig jaar','Een jaar','Drie jaar'],'Het bouwen duurde twee jaar.'],
 [K,'Sara is 10 jaar. Ze gaat op woensdagmiddag zwemmen. Wat betaalt ze?',['Niets','3 euro','2 euro','5 euro'],'Kinderen tot 12 jaar zwemmen op woensdagmiddag gratis.'],
 [O,'Wat gebeurde er eerst bij de opening?',['De burgemeester knipte een lint door','De kinderen gingen het water in','Iemand ging van de glijbaan','Het dak ging lekken'],'Eerst knipte de burgemeester een lint door. Daarna mochten de kinderen erin.'],
 [W,'Wat betekent "geopend"?',['Voor het eerst open voor iedereen','Gesloten','Gerepareerd','Verkocht'],'Geopend betekent: het is open gegaan.']],1);

/* niveau voor oudere teksten zonder niveau, berekend uit zinslengte, woordlengte en lange woorden (zie app.js) */
C.nvfix={"De slimme kraai": 3, "Een nieuwe speeltuin": 1, "Plastic soep": 2, "De uitvinding van de fiets": 1, "De ijsbaan": 2, "Bijen in de stad": 3, "Mobiel op school": 3, "Het verloren kistje": 2, "Een stoeptegel minder": 2, "Spelen in het donker": 3, "De Afsluitdijk": 3, "Een spreekbeurt over haaien": 3, "Fietsen naar school": 3, "Het weer van morgen": 1, "De nieuwe juf": 2, "Een recept voor pannenkoeken": 1, "De bever is terug": 2, "Pannenkoeken bakken": 1, "Spelregels: Kikkersprong": 1, "Een brief aan de burgemeester": 2, "Moet het schoolplein groen worden?": 3, "De verdwenen fiets": 1, "Folder: Dierenpark De Wilgenhoek": 1, "Krant: Ooievaar broedt op schoolgebouw": 3, "Waarom slapen zo belangrijk is": 1, "De wedstrijd": 1, "Statiegeld op blikjes": 3, "Help! Mijn broertje": 1, "Het eerste vliegtuig": 3, "Wie heeft de koekjes gepakt?": 2, "Vrijwilligers in de dierenopvang": 3, "De zeespiegel stijgt": 3, "Een dag zonder stroom": 2, "Tekenen met licht": 3, "Moeten kinderen een telefoon hebben?": 2, "Het geheim van de oude kast": 2, "Lunchen op school": 3, "Een nieuw land, een nieuwe taal": 2, "De bibliotheek op wielen": 3, "Waarom je slaap nodig hebt": 2, "Brief over het speelplein": 3, "Folder: Zwembad De Waterlelie": 2, "De verdwenen sleutel": 1, "School wint prijs voor energie besparen": 3, "Interview met een imker": 1, "Zo maak je een insectenhotel": 1, "Hoe werkt een sluis?": 2, "Huiswerk op de basisschool: goed idee?": 3, "De eerste dag": 1, "De egel in de winter": 2, "Boekbespreking: Het geheim van de vuurtoren": 2, "Brief: schoolreis naar het Scheepvaartmuseum": 2, "Plastic in zee": 3, "De generale repetitie": 1, "Van cacaoboon tot chocoladereep": 3, "Oproep: dierenasiel zoekt vrijwilligers": 2, "Hoe weten ze wat voor weer het wordt?": 3, "Dagboek van een logeerweek": 1, "Dienstregeling: buslijn 47": 2, "Weerbericht voor deze week": 2, "Nieuwsbericht: klas bouwt insectenhotel": 3, "Huisregels van de bibliotheek": 1};
})();
