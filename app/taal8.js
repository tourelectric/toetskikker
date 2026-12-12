/* Toetskikker: taalbeschouwing en werkwoordspelling met de begrippen uit Staal en Taal op Maat (stam, 't kofschip, tijden,
   woordsoorten, zinsdelen). Item: [onderdeel, vraag, [goed, fout, fout, fout], uitleg, niveau, 'g6' voor groep 6 en lager]. Eigen teksten, dec 2026. */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.taal=C.taal||[];const T=C.taal;
const seen=new Set();
const put=(sk,q,o,u,l,easy)=>{if(new Set(o).size!==4)return;const k=q+'|'+o[0];if(seen.has(k))return;seen.add(k);T.push([sk,q,o,u,l]);if(easy)T.push([sk,q,o,u,l,'g6'])};
/* stam en 't kofschip */
put('werkwoorden','Wat is de stam van "werken"?',['werk','werkt','werke','werkn'],'De stam vind je door -en weg te halen van de hele werkwoordsvorm: werk-en wordt werk.',1,1);
put('werkwoorden','Wat is de stam van "reizen"?',['reis','reiz','reist','reizt'],'Haal -en weg: reiz-en. Maar de stam schrijf je met een s, want je hoort een s: ik reis.',2,1);
put('werkwoorden','Wat is de stam van "leven"?',['leef','lev','leev','leeft'],'Haal -en weg: lev-en. De klank is lang, en je hoort een f: ik leef.',2,1);
put('werkwoorden','Wat is de stam van "schrijven"?',['schrijf','schrijv','schrijft','schrijfd'],'Haal -en weg: schrijv-en. Je hoort een f, dus de stam is schrijf: ik schrijf.',2,0);
put('werkwoorden','Welke letters horen bij \'t kofschip?',['t, k, f, s, ch, p','t, k, f, s, g, p','t, k, v, s, ch, p','d, k, f, s, ch, b'],'\'t kofschip: t, k, f, s, ch, p. Eindigt de stam op een van die letters, dan schrijf je in de verleden tijd -te of -ten.',2,1);
put('werkwoorden','Waarom schrijf je "hij kookte" met -te?',['De stam kook eindigt op de k, een letter van \'t kofschip','De stam kook eindigt op een o, dus altijd -te','Het is een onregelmatig werkwoord dat altijd -te heeft','Het woord is in het meervoud gezet en krijgt -te'],'De stam is kook. De k zit in \'t kofschip, dus je schrijft kookte met -te.',2,1);
put('werkwoorden','Vorige week ... ik mijn tas. (pakken)',['pakte','pakde','pakt','pakd'],'De stam is pak. De k zit in \'t kofschip, dus de verleden tijd is pakte.',1,1);
put('werkwoorden','Gisteren ... wij in de tuin. (spelen)',['speelden','speelten','speelde','speelt'],'De stam is speel. De l zit niet in \'t kofschip, en het gaat om wij (meer personen): speelden.',2,1);
put('werkwoorden','In welke tijd staat: "Ik fietste naar school."?',['Verleden tijd','Tegenwoordige tijd','Toekomende tijd','Voltooid deelwoord'],'Het gebeurde al, dus verleden tijd. Het woord fietste is een verleden tijdsvorm.',1,1);
put('werkwoorden','In welke tijd staat: "De kinderen spelen buiten."?',['Tegenwoordige tijd','Verleden tijd','Toekomende tijd','Voltooid deelwoord'],'Het gebeurt nu, dus tegenwoordige tijd.',1,1);
/* zinsdelen en woordsoorten (groep 7 en 8) */
put('grammatica','Wat is het werkwoordelijk gezegde in: "Gisteren heeft Eva een boek gelezen."?',['heeft gelezen','heeft','gelezen een boek','Eva heeft'],'Het werkwoordelijk gezegde is de persoonsvorm met alle andere werkwoorden: heeft gelezen.',3,0);
put('grammatica','Wat is het meewerkend voorwerp in: "Mijn vader geeft mijn zusje een cadeau."?',['mijn zusje','een cadeau','mijn vader','geeft'],'Vraag: aan wie geeft hij iets? Aan mijn zusje. Dat is het meewerkend voorwerp.',3,0);
put('grammatica','Wat is de bijwoordelijke bepaling in: "De kinderen spelen in de tuin."?',['in de tuin','de kinderen','spelen','de tuin'],'Vraag: waar spelen ze? In de tuin. Dat zegt iets over plaats: de bijwoordelijke bepaling.',3,0);
put('grammatica','Welk woord is een voegwoord in: "Ik wil mee, maar ik heb geen tijd."?',['maar','wil','mee','tijd'],'Een voegwoord verbindt twee zinnen of delen van een zin. Hier verbindt "maar" twee zinnen.',2,0);
put('grammatica','Welk woord is een voorzetsel in: "De kat zit onder de tafel."?',['onder','kat','zit','tafel'],'Een voorzetsel zegt waar iets staat of gebeurt ten opzichte van iets anders: onder de tafel.',2,0);
put('grammatica','Welk woord is een telwoord in: "Er staan drie fietsen bij de school."?',['drie','staan','fietsen','bij'],'Een telwoord zegt hoeveel: drie.',2,1);
put('grammatica','Welk woord is een bezittelijk voornaamwoord in: "Dat is mijn fiets."?',['mijn','Dat','is','fiets'],'Een bezittelijk voornaamwoord laat zien van wie iets is: mijn fiets.',2,0);
put('grammatica','Wat voor woord is "altijd" in: "Ik ben altijd op tijd."?',['Bijwoord','Zelfstandig naamwoord','Voegwoord','Lidwoord'],'Een bijwoord zegt iets over wanneer, hoe vaak of hoe iets gebeurt. Altijd zegt hoe vaak.',3,0);
})();
