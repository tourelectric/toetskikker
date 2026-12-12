/* Toetskikker: spelling en leestekens per categorie, zoals scholen die noemen (weetwoorden, regelwoorden, luisterwoorden).
   Item: [onderdeel, vraag, [goed, fout, fout, fout], uitleg, niveau, 'g6' voor groep 6 en lager]. Eigen teksten, dec 2026. */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.taal=C.taal||[];const T=C.taal;
const seen=new Set();
const put=(sk,q,o,u,l,easy)=>{if(new Set(o).size!==4)return;const k=q+'|'+o[0];if(seen.has(k))return;seen.add(k);
  T.push([sk,q,o,u,l]);if(easy)T.push([sk,q,o,u,l,'g6'])};
const GG='Welk woord is goed gespeld?';
/* weetwoorden: ei of ij, au of ou, eu of ui, ch of g */
const W=[
['tijdschrift','teidschrift','tijtschrift','teitschrift','"Tijdschrift" is een weetwoord: tijd met ij. Je moet het leren, je hoort het verschil niet.',2,0],
['meisje','maisje','meijsje','mijsje','"Meisje" is een weetwoord met ei: mei-sje.',1,1],
['kijken','keiken','keijken','kyken','"Kijken" schrijf je met ij. Denk aan: kijk, ik keek.',1,1],
['trein','treijn','trijn','trien','"Trein" is een weetwoord met ei.',1,1],
['vrouw','vrauw','vrow','frouw','"Vrouw" schrijf je met ou, achteraan met w. Een weetwoord.',1,1],
['blauw','blouw','blaw','blauuw','"Blauw" schrijf je met au. Ook dit moet je weten: je hoort au en ou hetzelfde.',1,1],
['pauze','pouze','pause','pauzze','"Pauze" schrijf je met au. De z hoor je als een z.',2,0],
['douane','dauane','doeane','duane','"Douane" is een leenwoord met ou: dou-a-ne.',3,0],
['geluid','gelud','gelueid','geleuid','"Geluid" schrijf je met ui. Een weetwoord: eu en ui klinken bijna hetzelfde.',1,1],
['fruit','freut','froit','fruut','"Fruit" schrijf je met ui.',1,1],
['sleutel','sluitel','sleutul','sleutell','"Sleutel" schrijf je met eu, en eindigt op -el.',1,1],
['kruis','kreus','kruus','kruys','"Kruis" schrijf je met ui.',2,0],
['echt','egt','eght','ecth','"Echt" schrijf je met ch. Je hoort de g-klank, maar je schrijft ch.',1,1],
['gewicht','gewigt','gewiecht','gewicth','"Gewicht" schrijf je met ch. Een weetwoord.',2,0]
];
W.forEach(([g,a,b,c,u,l,e])=>put('spelling',GG,[g,a,b,c],u,l,!!e));
/* regelwoorden: -ig, -lijk, verdubbelen, open en gesloten lettergreep */
const R=[
['gezellig','gezellieg','gezellich','gezelig','Aan het eind van een woord schrijf je -ig. En "gezel" heeft twee l\'s, want de korte klank blijft kort.',2,1],
['gelukkig','gelukig','geluckig','gelukkich','Eindigt een woord op -ig, dan schrijf je -ig. Het woord "gelukkig" heeft twee k\'s.',2,1],
['vrolijk','vrolijg','vrolick','vrolijc','Eindigt een woord op -lijk, dan schrijf je -lijk, met ij.',1,1],
['moeilijk','moeilijg','moeielijk','moeilik','Eindigt een woord op -lijk, dan schrijf je -lijk, met ij. "Moeilijk" heeft geen e na de i.',2,0],
['natuurlijk','natuurlijg','natuurlik','natuurlijck','Eindigt een woord op -lijk, dan schrijf je -lijk, met ij.',2,0],
['zonnig','zonig','zonnich','zonnieg','"Zon" heeft een korte klank. Komt er -ig achter, dan verdubbel je de n: zon-nig.',2,1],
['lopen','loopen','loppen','lopem','"Lopen" heeft de open lettergreep lo-pen. Een lange klank in een open lettergreep schrijf je met één o.',1,1],
['stoelen','stoellen','stoeelen','stulen','"Stoel" met -en erachter blijft stoelen. De klank is lang, dus de l wordt niet verdubbeld.',2,0]
];
R.forEach(([g,a,b,c,u,l,e])=>put('spelling',GG,[g,a,b,c],u,l,!!e));
/* luisterwoorden en leenwoorden */
const L=[
['jeans','jins','jeens','geans','"Jeans" is een leenwoord uit het Engels. Dat schrijf je zoals in het Engels.',2,0],
['bureau','buro','bureo','burau','"Bureau" is een leenwoord uit het Frans. De eau-klank schrijf je als eau.',2,0],
['restaurant','restorant','restaurand','resturant','"Restaurant" is een leenwoord uit het Frans, met au en eindigt op -ant.',3,0],
['trottoir','trotwaar','trottoire','trotoir','"Trottoir" is een leenwoord uit het Frans. De oir-klank schrijf je als oir.',3,0],
['concert','konsert','concerd','consert','"Concert" schrijf je met c-c-t: con-cert.',2,0],
['journaal','jurnaal','journal','sjoernaal','"Journaal" is een leenwoord uit het Frans: jour-naal.',3,0],
['pyjama','pijama','pyjamma','pijamma','"Pyjama" schrijf je met een y, en één m.',3,0]
];
L.forEach(([g,a,b,c,u,l,e])=>put('spelling',GG,[g,a,b,c],u,l,!!e));
/* verlengen: d of t aan het eind */
const D=[
['hond','hont','hondt','honnd','Verleng het woord: honden. Je hoort een d, dus schrijf je hond.',1,1],
['brood','broot','brod','broodt','Verleng het woord: broden of broodjes. Je hoort een d, dus schrijf je brood.',1,1],
['kind','kint','kindt','kiend','Verleng het woord: kinderen. Je hoort een d, dus schrijf je kind.',1,1],
['rood','root','roodt','rod','Verleng het woord: een rode jas. Je hoort een d, dus schrijf je rood.',1,1]
];
D.forEach(([g,a,b,c,u,l,e])=>put('spelling','Welk woord is goed gespeld? Verleng het woord om het te horen.',[g,a,b,c],u,l,!!e));
/* leestekens en hoofdletters */
put('leestekens','Welke zin heeft de komma\'s op de goede plek?',
 ['Ik koop appels, peren, bananen en druiven.','Ik koop appels peren, bananen, en druiven.','Ik koop, appels peren bananen en druiven.','Ik koop appels peren bananen, en druiven.'],
 'Bij een opsomming zet je komma\'s tussen de dingen. Voor "en" komt geen komma.',2,1);
put('leestekens','Welke zin is goed geschreven?',
 ['Op maandag gaan we met de trein naar Amsterdam.','Op Maandag gaan we met de trein naar Amsterdam.','Op maandag gaan we met de Trein naar amsterdam.','op maandag gaan we met de trein naar Amsterdam.'],
 'Een zin begint met een hoofdletter. Een plaats als Amsterdam krijgt ook een hoofdletter. Dagen van de week schrijf je met een kleine letter.',1,1);
put('leestekens','Welke zin is goed geschreven?',
 ['Lieve oma, bedankt voor het cadeau.','Lieve oma bedankt, voor het cadeau.','Lieve, oma bedankt voor het cadeau.','Lieve oma bedankt voor het cadeau,'],
 'Na een aanspreking zet je een komma. Dus: Lieve oma, ...',1,1);
put('leestekens','Welke zin is goed geschreven?',
 ['Dit heb ik nodig: een pen, een gum en een liniaal.','Dit heb ik nodig, een pen: een gum en een liniaal.','Dit heb ik: nodig een pen een gum en een liniaal.','Dit heb ik nodig een pen, een gum en een liniaal:'],
 'Voor een opsomming die je aankondigt zet je een dubbele punt. Daarna komen komma\'s tussen de dingen.',2,0);
})();
