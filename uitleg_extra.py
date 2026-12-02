# Verdieping voor de tien meest gezochte uitlegpagina's.
# uit = uitgewerkt voorbeeld (vraag + regels), fout = de fout die het vaakst gemaakt wordt,
# extra = twee extra oefenvragen.
EXTRA = {
 "procenten": {
  "uit": ("Een jas kost €80. Hij is 15% afgeprijsd. Wat betaal je?",
          ["10% van €80 is €8 (delen door 10).", "5% is de helft daarvan: €4.", "15% is dus €8 + €4 = €12 korting.", "Je betaalt €80 - €12 = €68."]),
  "fout": "Veel kinderen stoppen bij de korting en antwoorden €12. Lees de vraag nog een keer: wordt de korting gevraagd of de nieuwe prijs?",
  "extra": [
   {"q":"In een klas van 30 kinderen komt 20% met de fiets. Hoeveel kinderen zijn dat?","o":["6","20","10","5"],"a":"6","u":"10% van 30 is 3. 20% is twee keer zoveel: 6."},
   {"q":"Een fiets kost €200 en wordt 10% duurder. Wat is de nieuwe prijs?","o":["€220","€210","€20","€180"],"a":"€220","u":"10% van €200 is €20. Duurder betekent erbij: €200 + €20 = €220."}]},
 "breuken": {
  "uit": ("Hoeveel is 1/2 + 1/4?",
          ["De noemers (onder de streep) zijn verschillend: 2 en 4.", "Maak ze gelijk: 1/2 is hetzelfde als 2/4.", "Nu tel je de tellers op: 2/4 + 1/4 = 3/4."]),
  "fout": "De fout die het meest voorkomt: boven en onder allebei optellen, dus 1/2 + 1/4 = 2/6. Dat kan niet kloppen, want 2/6 is minder dan een half.",
  "extra": [
   {"q":"Welke breuk is even groot als 2/3?","o":["4/6","3/4","2/6","4/9"],"a":"4/6","u":"Doe boven en onder keer 2: 2/3 = 4/6."},
   {"q":"Hoeveel is 3/5 van 40?","o":["24","8","15","12"],"a":"24","u":"40 : 5 = 8. Dan 8 × 3 = 24."}]},
 "kommagetallen": {
  "uit": ("Welk getal is groter: 0,7 of 0,65?",
          ["Vul aan met een nul, zodat beide getallen evenveel cijfers achter de komma hebben: 0,70 en 0,65.", "Vergelijk nu de tienden: 7 is meer dan 6.", "0,7 is dus groter."]),
  "fout": "Kinderen denken vaak dat 0,65 groter is dan 0,7, omdat 65 meer is dan 7. Achter de komma telt de plaats van het cijfer, de lengte van het getal zegt niets.",
  "extra": [
   {"q":"6 - 2,35 = ?","o":["3,65","4,35","3,75","4,65"],"a":"3,65","u":"Schrijf 6 als 6,00. 6,00 - 2,35 = 3,65."},
   {"q":"Welk getal ligt precies tussen 2,4 en 2,5?","o":["2,45","2,9","2,41","2,405"],"a":"2,45","u":"2,40 en 2,50: precies in het midden ligt 2,45."}]},
 "verhoudingen": {
  "uit": ("3 flessen sap kosten €4,50. Wat kosten 5 flessen?",
          ["Eerst 1 fles: €4,50 : 3 = €1,50.", "Dan 5 flessen: 5 × €1,50 = €7,50.", "In een verhoudingstabel staat boven 3, 1 en 5 en daaronder €4,50, €1,50 en €7,50."]),
  "fout": "Er wordt vaak opgeteld in plaats van vermenigvuldigd: 2 flessen erbij, dus €2 erbij. Bij een verhouding reken je altijd met keer en delen.",
  "extra": [
   {"q":"Een auto rijdt 150 km in 2 uur. Hoe ver komt hij in 3 uur met dezelfde snelheid?","o":["225 km","300 km","200 km","175 km"],"a":"225 km","u":"In 1 uur: 150 : 2 = 75 km. In 3 uur: 3 × 75 = 225 km."},
   {"q":"Limonade maak je met 1 deel siroop op 4 delen water. Hoeveel water bij 2 dl siroop?","o":["8 dl","4 dl","6 dl","2 dl"],"a":"8 dl","u":"Bij 1 deel siroop hoort 4 delen water. Bij 2 dl siroop dus 2 × 4 = 8 dl water."}]},
 "meten": {
  "uit": ("Een fles bevat 1,5 liter. Hoeveel glazen van 250 ml schenk je daaruit?",
          ["Maak de eenheden gelijk: 1,5 liter = 1500 ml.", "Deel door de inhoud van een glas: 1500 : 250 = 6.", "Je schenkt 6 glazen."]),
  "fout": "De komma wordt vaak de verkeerde kant op geschoven. Controleer met je gevoel: van kilometer naar meter moet het getal groter worden, want een meter is kleiner.",
  "extra": [
   {"q":"350 cm = ... m","o":["3,5 m","35 m","0,35 m","3500 m"],"a":"3,5 m","u":"1 m = 100 cm. 350 : 100 = 3,5 m."},
   {"q":"Een pak suiker weegt 750 gram. Hoeveel kilogram is dat?","o":["0,75 kg","7,5 kg","75 kg","0,075 kg"],"a":"0,75 kg","u":"1 kg = 1000 g. 750 : 1000 = 0,75 kg."}]},
 "oppervlakte": {
  "uit": ("Een tuin is 8 m lang en 6 m breed. Bereken de omtrek en de oppervlakte.",
          ["Omtrek: 8 + 6 + 8 + 6 = 28 m.", "Oppervlakte: 8 × 6 = 48 m².", "Schrijf de eenheid erbij. De omtrek is een lengte (m), de oppervlakte een vlak (m²)."]),
  "fout": "Omtrek en oppervlakte worden door elkaar gehaald. Onthoud: voor de omtrek loop je om de tuin heen, voor de oppervlakte leg je de tuin vol met tegels.",
  "extra": [
   {"q":"Een vierkant heeft zijden van 7 cm. Wat is de omtrek?","o":["28 cm","49 cm","14 cm","21 cm"],"a":"28 cm","u":"Een vierkant heeft 4 gelijke zijden: 4 × 7 = 28 cm."},
   {"q":"Een vloer van 4 m bij 3 m krijgt tegels van 1 m². Hoeveel tegels zijn er nodig?","o":["12","14","7","24"],"a":"12","u":"Oppervlakte: 4 × 3 = 12 m². Dat zijn 12 tegels."}]},
 "werkwoorden": {
  "uit": ("Hij (worden) morgen twaalf jaar.",
          ["Zoek de stam: ik word. De stam is 'word'.", "Het onderwerp is hij, dus stam + t.", "Hij wordt morgen twaalf jaar."]),
  "fout": "'Word jij' en 'jij wordt' leveren de meeste fouten op. Staat jij of je achter het werkwoord, dan vervalt de t: word jij, loop je. Staat het ervoor, dan blijft de t: jij wordt.",
  "extra": [
   {"q":"Welke zin is goed?","o":["Vind jij dat leuk?","Vindt jij dat leuk?","Vint jij dat leuk?","Vindd jij dat leuk?"],"a":"Vind jij dat leuk?","u":"Jij staat achter het werkwoord, dus alleen de stam: vind jij."},
   {"q":"Gisteren (fietsen) wij naar school. Wat is de goede vorm?","o":["fietsten","fietsden","fietste","gefietst"],"a":"fietsten","u":"De stam is fiets. De s zit in 't kofschip, dus -ten: wij fietsten."}]},
 "spelling": {
  "uit": ("Schrijf je 'pannenkoek' of 'pannekoek'?",
          ["Het is een samenstelling: pan + koek.", "Het meervoud van pan is pannen, alleen met -en.", "Dan komt er een tussen-n: pannenkoek."]),
  "fout": "Woorden worden vaak los geschreven terwijl ze aan elkaar horen: 'voetbal wedstrijd' moet 'voetbalwedstrijd' zijn. Hoor je één ding, dan schrijf je één woord.",
  "extra": [
   {"q":"Welk woord is goed geschreven?","o":["politie","polisie","politsie","poliesie"],"a":"politie","u":"Je hoort -sie, maar je schrijft -tie: politie, vakantie, actie."},
   {"q":"Welk woord is goed geschreven?","o":["fietsenstalling","fietsestalling","fietsen stalling","fiets-en-stalling"],"a":"fietsenstalling","u":"Samenstelling van fiets en stalling. Meervoud fietsen, dus met tussen-n en aan elkaar."}]},
 "grammatica": {
  "uit": ("Ontleed: 'Mijn broer koopt morgen een nieuwe fiets.'",
          ["Maak de zin vragend: Koopt mijn broer morgen een nieuwe fiets? 'Koopt' komt vooraan, dat is de persoonsvorm.", "Wie of wat koopt? Mijn broer. Dat is het onderwerp.", "Wie of wat koopt mijn broer? Een nieuwe fiets. Dat is het lijdend voorwerp."]),
  "fout": "Het eerste zinsdeel wordt vaak aangewezen als onderwerp. In 'Morgen koopt mijn broer een fiets' staat 'morgen' vooraan, maar het onderwerp blijft 'mijn broer'.",
  "extra": [
   {"q":"Wat is het onderwerp in: 'In de tuin spelen twee katten.'","o":["twee katten","In de tuin","spelen","de tuin"],"a":"twee katten","u":"Wie of wat spelen? Twee katten."},
   {"q":"Welk woord is een bijvoeglijk naamwoord in: 'De oude man loopt langzaam.'","o":["oude","man","loopt","De"],"a":"oude","u":"'Oude' zegt iets over het zelfstandig naamwoord man."}]},
 "hoofdgedachte": {
  "uit": ("Een tekst heeft de titel 'Waarom bijen belangrijk zijn'. De alinea's gaan over bestuiving, over fruit en groente, en over wat er gebeurt als er minder bijen zijn.",
          ["De titel zegt al veel: het gaat over het belang van bijen.", "Elke alinea geeft daar een reden of een voorbeeld bij.", "De hoofdgedachte: bijen zijn nodig omdat ze planten bestuiven waar wij van eten."]),
  "fout": "Kinderen kiezen vaak een zin die letterlijk in de tekst staat. Die zin klopt wel, maar gaat over één alinea. De hoofdgedachte past bij de hele tekst.",
  "extra": [
   {"q":"Een tekst gaat over wat je meeneemt op kamp, hoe je je tas inpakt en wat je beter thuis laat. Wat is de hoofdgedachte?","o":["Zo bereid je je voor op kamp","Een slaapzak is belangrijk","Kamp is leuk","Je telefoon blijft thuis"],"a":"Zo bereid je je voor op kamp","u":"Alle alinea's gaan over de voorbereiding. De andere antwoorden zijn details of staan er niet in."},
   {"q":"Waar staat de hoofdgedachte van een tekst het vaakst?","o":["In de titel, het begin of het slot","In het midden","Bij de plaatjes","In de langste zin"],"a":"In de titel, het begin of het slot","u":"Schrijvers zeggen aan het begin waar het over gaat en vatten het aan het eind samen."}]},
}
