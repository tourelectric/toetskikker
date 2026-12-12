/* Uitleg voor groep 5, in de volgorde en met de trucjes die op school gebruikt worden. Eigen teksten. */
(function(){const U=(window.TK_CONTENT||{}).uitleg;if(!U)return;
const mk=(titel,kort,stappen,q,o,a,u,ouder)=>({sub:'rekenen',titel,slug:'',kort,stappen,voorbeeld:{q,o,a,u},ouder});
U.tafels=Object.assign({},U.tafels,{titel:'De tafels',kort:'Tafels leer je in een vaste volgorde. Eerst de makkelijke, dan de rest met een trucje.',
 stappen:['Begin met 2, 5 en 10. De 10 hoort bij hele tientallen en de 5 is de helft van de 10.','Dan 3 en 4. De 4 is twee keer verdubbelen: 4 × 6 is 2 × 6 = 12 en dan nog een keer dubbel = 24.','De moeilijke splits je: 7 × 8 is 5 × 8 en 2 × 8, dus 40 + 16 = 56. Bij 9 doe je keer 10 en haal je er één af.','Ken je 3 × 7, dan ken je ook 7 × 3. Je hoeft dus maar de helft te leren.'],
 voorbeeld:{q:'9 × 6 = ?',o:['54','56','63','45'],a:'54',u:'10 × 6 = 60. Eén keer 6 eraf: 60 - 6 = 54.'}});
U.deeltafels=mk('Deeltafels','Een deelsom is een keersom die je omdraait. Ken je de tafel, dan ken je ook het delen.',
 ['Vraag jezelf: welk getal keer het getal waardoor je deelt, geeft het getal waar je mee begint?','Bij 42 : 6 denk je: 6 keer wat is 42? Dat is 6 × 7.','Controleer door terug te keren: 7 × 6 = 42, dat klopt.'],
 '42 : 6 = ?',['7','6','8','9'],'7','6 × 7 = 42, dus 42 : 6 = 7.','Vraag tussendoor: "Hoeveel keer past 6 in 42?" Dat is delen in gewone taal.');
U.optellen=mk('Rekenen tot 1000','Bij grote getallen splits je in honderdtallen, tientallen en eenheden. Je rekent stap voor stap.',
 ['Optellen: 346 + 27. Eerst de 300 laten staan, dan 40 + 20 = 60 en 6 + 7 = 13.','Samen: 346 + 20 = 366 en dan + 7 = 373. Je springt op de getallenlijn, eerst de tientallen en dan de eenheden.','Aftrekken: 500 - 168. Ga van 168 naar 200 (32), dan naar 500 (300). Samen 332. Dat heet aanvullen.','Rond af om te controleren: 350 + 30 is ongeveer 380.'],
 '346 + 27 = ?',['373','363','383','372'],'373','346 + 20 = 366. 366 + 7 = 373.','Laat je kind hardop vertellen hoe het springt. Wie kan uitleggen hoe, snapt het echt.');
U.redactie=mk('Rekenverhaaltjes','Bij een verhaaltje zoek je eerst uit wat er gevraagd wordt. Pas dan reken je.',
 ['Lees het verhaaltje twee keer en onderstreep de getallen.','Vraag jezelf: wat moet ik weten? Komt er iets bij, gaat er iets af, of zijn het gelijke groepen?','Maak de som en reken uit. Kijk dan of je antwoord logisch is.','Schrijf een antwoordzin met de eenheid, bijvoorbeeld "Dat zijn 24 appels."'],
 'Een doos heeft 6 rijen met 4 koekjes. Hoeveel koekjes zijn dat?',['24','10','20','28'],'24','Gelijke groepen, dus keer: 6 × 4 = 24.','Laat je kind het verhaaltje eerst navertellen of tekenen. Dan pas rekenen.');
U.klok=mk('De klok','Op de klok kijk je naar de kleine en de grote wijzer. Je leest de tijd op verschillende manieren.',
 ['De kleine wijzer wijst het uur, de grote wijzer de minuten.','Grote wijzer op de 3 is kwart over, op de 6 is half, op de 9 is kwart voor.','Half drie betekent half uur voor drie: het is 2:30.','Digitaal staan eerst de uren en dan de minuten: 14:15 is kwart over twee.'],
 'De grote wijzer staat op de 9 en de kleine wijzer tussen de 4 en de 5. Hoe laat is het?',['kwart voor vijf','kwart over vier','half vijf','vier uur'],'kwart voor vijf','Grote wijzer op 9 is kwart voor. Het volgende uur is 5, dus kwart voor vijf.','Laat je kind de tijd zeggen als je op een echte klok kijkt. Ook digitaal.');
U.getallenlijn=mk('De getallenlijn','Op een getallenlijn liggen de getallen op volgorde. Je telt in sprongen vooruit of achteruit.',
 ['Kijk eerst hoe groot de stap tussen twee streepjes is.','Tel vanaf het begin in die stap door.','Ga je terug, dan tel je af. Controleer of je antwoord tussen de streepjes past.'],
 'Tel verder op de getallenlijn: 100, 200, 300, 400. Welk getal komt hierna?',['500','410','600','450'],'500','De stap is 100. 400 + 100 = 500.','Tel in de auto samen in sprongen, bijvoorbeeld in 5, 10 of 100.');
U.ordenen=mk('Getallen ordenen','Bij ordenen vergelijk je getallen. Begin bij het grootste cijfer vooraan.',
 ['Kijk eerst naar de honderdtallen. Meer honderdtallen is groter.','Zijn die gelijk, dan kijk je naar de tientallen en daarna naar de eenheden.','Gebruik de tekens: < is kleiner dan, > is groter dan.'],
 'Welk getal is het grootst?',['708','687','699','670'],'708','7 honderdtallen is meer dan 6, dus 708 is het grootst.','Laat je kind prijzen in de winkel vergelijken: wat is duurder?');
})();
