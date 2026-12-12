/* Toetskikker groep 6: eigen taalvragen (spelling, werkwoorden, woordenschat, leestekens, woordsoorten).
   Item: [onderdeel, vraag, [goed, fout, fout, fout], uitleg, niveau, 'g6']. Alles wordt met vaste reeksen gemaakt. */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.taal=C.taal||[];const T=C.taal;
let seed=60606;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];
const seen=new Set();
const put=(sk,q,good,wrong,u,l)=>{const w=wrong.filter((x,i)=>x!==good&&wrong.indexOf(x)===i);const o=[good,...w].slice(0,4);if(o.length<4)return;const k=q+'|'+good;if(seen.has(k))return;seen.add(k);T.push([sk,q,o,u,l,'g6'])};
/* spelling: goed gespeld */
const SP=[
['ei','eigen','ijgen','aigen','eijgen','Het woord "eigen" schrijf je met ei.',1],['ij','pijn','pein','peijn','pyn','"Pijn" schrijf je met ij.',1],
['ij','rijden','reiden','rieden','rijjen','"Rijden" schrijf je met ij.',1],['ei','meisje','mijsje','maisje','meijsje','"Meisje" schrijf je met ei.',1],
['ij','vrijdag','vreidag','vrydag','vrijdach','"Vrijdag" schrijf je met ij.',1],['ei','leiding','lijding','laiding','leijding','"Leiding" schrijf je met ei.',2],
['au','sauzen','souzen','sauwzen','zauzen','"Sauzen" schrijf je met au.',2],['ou','koud','kaud','kout','kauwd','"Koud" schrijf je met ou.',1],
['au','pauze','pouze','pauzze','pausze','"Pauze" schrijf je met au.',1],['ou','school','scool','schoul','skool','"School" schrijf je met sch.',1],
['ou','houden','hauden','houdden','hooden','"Houden" schrijf je met ou.',1],['au','paus','pous','pauws','paas','"Paus" schrijf je met au.',2],
['ie','vriend','vrient','vrijnd','vreind','"Vriend" schrijf je met ie en d.',1],['ch','lachen','laggen','lacchen','lakhen','"Lachen" schrijf je met ch.',1],
['ng','jongen','jonjen','jongn','jonngen','"Jongen" schrijf je met ng.',1],['ig','nodig','nodich','nodigg','noddig','Een woord op -ig schrijf je met g.',2],
['lijk','gezellig','gezellich','gezelig','gezzellig','"Gezellig" schrijf je met ll en ig.',2],['lijk','eerlijk','eerlik','eerlijg','erlijk','"Eerlijk" eindigt op -lijk.',2],
['dubbel','ballon','balon','ballong','bbalon','"Ballon" schrijf je met ll.',1],['dubbel','bakker','baker','bakkker','backer','"Bakker" schrijf je met kk.',2],
['dubbel','zomer','zommer','zoomer','somer','"Zomer" schrijf je met z en een o.',1],['eu','keuken','kuken','keuke','keucken','"Keuken" schrijf je met eu.',1],
['ui','buiten','buijten','beuten','buyten','"Buiten" schrijf je met ui.',1],['sch','schaap','schaab','sgaap','skaap','"Schaap" schrijf je met sch.',1],
['t','kast','kasd','kasst','kaast','"Kast" eindigt op st.',1],['d','hond','hont','honnd','hondt','"Hond" eindig je op d (honden).',1],
['d','brood','broot','brod','broodt','"Brood" eindigt op d (broden).',1],['d','wand','wandt','wantd','wannd','"Wand" eindig je op d (wanden).',2],
['t','paard','paart','paarrd','paad','"Paard" eindigt op d (paarden).',1],['f','brief','brieff','brijf','brif','"Brief" eindig je op f (brieven).',1],
['s','huis','huiz','huijs','hius','"Huis" eindig je op s (huizen).',1],['aa','maan','maen','maam','maaan','"Maan" schrijf je met aa.',1],
['oo','boom','boum','bboom','boome','"Boom" schrijf je met oo.',1],['ee','teen','teeen','tein','tean','"Teen" schrijf je met ee.',1],
['uu','vuur','vur','vuuur','vuer','"Vuur" schrijf je met uu.',1],['oe','boek','bouk','boekk','boeck','"Boek" schrijf je met oe.',1],
['ij','tijd','teid','tijt','tyd','"Tijd" schrijf je met ij en d.',1],['ei','trein','trijn','traijn','treijn','"Trein" schrijf je met ei.',1],
['g','dag','dach','dagg','daag','"Dag" schrijf je met g (dagen).',1],['b','krab','kraab','krabb','krapp','"Krab" eindig je op b (krabben).',2],
['cht','nacht','nagt','nakt','nacjt','"Nacht" schrijf je met cht.',1],['ck','pakken','packen','paken','pakkken','"Pakken" schrijf je met kk.',2],
['aai','kraai','kraay','krai','krae','"Kraai" schrijf je met aai.',2],['ooi','mooi','moi','mooij','mooy','"Mooi" schrijf je met ooi.',1],
['eeuw','eeuw','euw','eew','eiuw','"Eeuw" schrijf je met eeuw.',2],['ieuw','nieuw','nuw','nieuuw','nieuv','"Nieuw" schrijf je met ieuw.',2],
['uw','duw','duuw','dew','dow','"Duw" schrijf je met uw.',2],['oei','groei','groey','grooi','groij','"Groei" schrijf je met oei.',2]
];
SP.forEach(([r,g,a,b,c,u,l])=>put('spelling','Welk woord is goed gespeld?',g,[a,b,c],u,l));
/* spelling: hoofdletter / ei-ij in zin */
const ZIN=[
['Op ___ is het feest.','vrijdag','vreidag'],['Hij ___ op de fiets naar school.','rijdt','reidt'],['Ik heb ___ aan mijn been.','pijn','pein'],
['Het ___ speelt buiten.','meisje','mijsje'],['Ik heb ___ in mijn bord.','soep','soup'],['De ___ scheen de hele dag.','zon','zonn'],
['Mijn oma woont in een groot ___.','huis','hius'],['Wij gaan met de ___ naar Utrecht.','trein','trijn'],['Het ___ is vandaag erg koud.','weer','wier'],
['Ik doe mijn ___ aan.','jas','jass'],['De ___ blaft hard.','hond','hont'],['Zij heeft een ___ gekregen van haar tante.','brief','brijf'],
['Het is ___ in de kamer.','koud','kaud'],['De ___ staat aan de hemel.','maan','man'],['Wij zijn ___ naar buiten gegaan.','vandaag','vandach']
];
ZIN.forEach(([z,g,w])=>put('spelling',`Welk woord past? ${z}`,g,[w,g+'e',g+'h'].map(x=>x),`Het goede woord is "${g}".`,1));
/* werkwoorden: tegenwoordige tijd */
const VW=[['fietsen','fiets','naar school'],['spelen','speel','op het plein'],['werken','werk','in de tuin'],['lopen','loop','naar huis'],['zingen','zing','een liedje'],['maken','maak','een tekening'],['kijken','kijk','naar de tv'],['wonen','woon','in een groot huis'],['bakken','bak','een taart'],['leren','leer','de tafels'],['helpen','help','met koken'],['koken','kook','de soep'],['dansen','dans','op de muziek'],['zwemmen','zwem','in het bad'],['lachen','lach','om de grap'],['tekenen','teken','een paard'],['lezen','lees','een boek'],['schrijven','schrijf','een brief'],['praten','praat','met de juf'],['vragen','vraag','om hulp']];
const PR=[['Ik','ik',''],['Jij','jij','t'],['Hij','hij','t'],['Zij','zij','t'],['Wij','wij','en'],['Jullie','jullie','en'],['De kinderen','zij','en']];
VW.forEach(([inf,st,rest])=>PR.forEach(([p,pk,suf])=>{
  const opT=/t$/.test(st);
  const good=suf==='en'?inf:suf==='t'&&opT?st:st+suf;
  const wrong=[st+'t',inf,st,st+'d',st+'dt'];
  put('werkwoorden',`Vul de goede vorm in: ${p} ___ (${inf}) ${rest}.`,good,wrong,`Bij "${pk}" hoort ${suf==='t'?(opT?`stam + t. De stam ${st} eindigt al op een t, dus er komt geen t bij`:'stam + t'):suf==='en'?'het hele werkwoord':'alleen de stam'}: ${good}.`,suf==='t'?2:1);
}));
const VD=[['vinden','vind','vindt','het leuk'],['worden','word','wordt','morgen tien jaar'],['houden','houd','houdt','van voetbal'],['zitten','zit','zit','op de bank'],['eten','eet','eet','een appel'],['bellen','bel','belt','met oma'],['rennen','ren','rent','naar huis'],['antwoorden','antwoord','antwoordt','op de vraag']];
VD.forEach(([inf,st,hij,rest])=>{
  put('werkwoorden',`Vul in: Hij ___ (${inf}) ${rest}.`,hij,[st,st+'t',st+'dt',st+'d',inf],hij===st?`Hij: stam + t. De stam ${st} eindigt al op een t, dus er komt geen t bij: ${hij}.`:`Hij: stam + t. De stam is ${st}, dus: ${hij}.`,2);
  put('werkwoorden',`Vul in: Ik ___ (${inf}) ${rest}.`,st,[st+'t',inf,st+'dt',st+'d'],`Bij "ik" hoort alleen de stam: ${st}.`,1);
});
/* woordenschat */
const SYN=[['groot','enorm'],['klein','piepklein'],['blij','vrolijk'],['boos','kwaad'],['mooi','prachtig'],['snel','vlug'],['bang','angstig'],['moe','slaperig'],['praten','spreken'],['lachen','giechelen'],['rennen','hollen'],['kijken','staren'],['eten','smullen'],['dun','mager'],['dik','vet'],['stil','rustig'],['druk','bezig'],['koud','ijskoud'],['warm','heet'],['lekker','heerlijk'],['gek','raar'],['makkelijk','eenvoudig'],['moeilijk','lastig'],['beginnen','starten']];
const ANT=[['groot','klein'],['warm','koud'],['hoog','laag'],['dag','nacht'],['jong','oud'],['blij','verdrietig'],['snel','langzaam'],['licht','donker'],['dik','dun'],['lang','kort'],['vol','leeg'],['sterk','zwak'],['hard','zacht'],['dicht','open'],['vroeg','laat'],['vrienden','vijanden'],['makkelijk','moeilijk'],['arm','rijk'],['schoon','vies'],['nat','droog']];
const allS=SYN.map(x=>x[1]),allA=ANT.map(x=>x[1]);
SYN.forEach(([w,s])=>put('woordenschat',`Welk woord betekent bijna hetzelfde als "${w}"?`,s,allS.filter(x=>x!==s).sort(()=>rnd()-.5).slice(0,3),`"${w}" en "${s}" betekenen bijna hetzelfde.`,1));
ANT.forEach(([w,a])=>put('woordenschat',`Wat is het tegenovergestelde van "${w}"?`,a,allA.filter(x=>x!==a).sort(()=>rnd()-.5).slice(0,3),`Het tegenovergestelde van "${w}" is "${a}".`,1));
const UIT=[['een bakker','iemand die brood maakt',['iemand die schoenen maakt','iemand die huizen bouwt','iemand die ziek is']],['een dokter','iemand die zieke mensen beter maakt',['iemand die brood verkoopt','iemand die auto\'s repareert','iemand die lesgeeft']],['een boer','iemand die dieren houdt en groente verbouwt',['iemand die schoenen verkoopt','iemand die huizen schildert','iemand die kranten bezorgt']],['een juf','iemand die lesgeeft op school',['iemand die brood bakt','iemand die zieke mensen helpt','iemand die vliegtuigen bestuurt']],['een brandweerman','iemand die branden blust',['iemand die brood bakt','iemand die lesgeeft','iemand die kranten bezorgt']],['een kapper','iemand die haren knipt',['iemand die tanden trekt','iemand die huizen bouwt','iemand die schoenen maakt']],['een postbode','iemand die post bezorgt',['iemand die brood bakt','iemand die bomen kapt','iemand die lesgeeft']],['een tuinman','iemand die planten en gras verzorgt',['iemand die ramen wast','iemand die pizza maakt','iemand die vliegtuigen bestuurt']]];
UIT.forEach(([w,g,x])=>put('woordenschat',`Wat is ${w}?`,g,x,`${w[0].toUpperCase()+w.slice(1)} is ${g}.`,1));
/* leestekens */
const LT=[['Hoe heet jij','?'],['Wat een mooie dag','!'],['Ik ga naar school','.'],['Waar woon jij','?'],['Pas op','!'],['De kat slaapt in de mand','.'],['Heb je zin in een ijsje','?'],['Wat lekker','!'],['Wij eten vanavond pasta','.'],['Hoe laat is het','?'],['Help','!'],['Mijn broer speelt voetbal','.'],['Mag ik een koekje','?'],['Wat ben je groot geworden','!'],['Het regent buiten','.']];
LT.forEach(([z,t])=>put('leestekens',`Welk leesteken hoort aan het einde? "${z}"`,t,['.','?','!',','].filter(x=>x!==t),t==='?'?'Bij een vraag zet je een vraagteken.':t==='!'?'Bij een uitroep of bevel zet je een uitroepteken.':'Een gewone zin eindigt met een punt.',1));
const KO=[['Ik koop appels peren en bananen.','Ik koop appels, peren en bananen.'],['Mijn vriend heet Tim en hij woont naast mij.','Mijn vriend heet Tim en hij woont naast mij.']];
put('leestekens','Welke zin heeft de komma op de goede plek?','Ik koop appels, peren en bananen.',['Ik koop, appels peren en bananen.','Ik koop appels peren, en bananen.','Ik, koop appels peren en bananen.'],'Bij een opsomming zet je komma\'s tussen de woorden.',2);
put('leestekens','Welke zin is goed geschreven?','Sam gaat morgen naar Utrecht.',['sam gaat morgen naar utrecht.','Sam gaat morgen naar utrecht.','sam gaat morgen naar Utrecht.'],'Een zin begint met een hoofdletter. Namen van mensen en plaatsen ook.',1);
put('leestekens','Welke zin is goed geschreven?','Hoe laat begint de les?',['hoe laat begint de les?','Hoe laat begint de les.','hoe laat begint de les.'],'Een zin begint met een hoofdletter en een vraag eindigt met een vraagteken.',1);
put('leestekens','Wat komt er in aanhalingstekens?','Wat iemand hardop zegt',['Wat de verteller denkt','De titel van het hoofdstuk','De naam van de schrijver'],'Wat iemand hardop zegt, zet je tussen aanhalingstekens.',2);
/* woordsoorten en lidwoorden */
const NN=[['hond','de'],['kat','de'],['auto','de'],['fiets','de'],['school','de'],['tafel','de'],['stoel','de'],['jas','de'],['tas','de'],['boom','de'],['huis','het'],['boek','het'],['paard','het'],['raam','het'],['bed','het'],['land','het'],['kind','het'],['water','het'],['brood','het'],['licht','het'],['hout','het'],['dier','het'],['meisje','het'],['konijn','het']];
NN.forEach(([n,l])=>put('grammatica',`Is het de of het? ___ ${n}`,l,[l==='de'?'het':'de','de en het kunnen allebei','er hoort geen lidwoord bij'],`Het is ${l} ${n}.`,1));
const ZS=[['De hond rent door het park.','hond','rent','park'],['Mijn zus leest een boek.','zus','leest','boek'],['De bakker maakt vers brood.','bakker','maakt','brood'],['Sam fietst naar de school.','Sam','fietst','school'],['De kat slaapt in de mand.','kat','slaapt','mand'],['Wij eten een lekkere pizza.','pizza','eten','Wij'],['De juf vertelt een verhaal.','juf','vertelt','verhaal'],['Papa kookt de soep.','Papa','kookt','soep']];
ZS.forEach(([z,n,w,n2])=>{
  put('grammatica',`Zin: "${z}" Welk woord is het werkwoord?`,w,[n,n2,'de'].filter(x=>x!==w).concat(['een']).slice(0,3),`Een werkwoord zegt wat iemand doet: ${w}.`,1);
});
const BN=[['De grote hond blaft.','groot'],['Een rode fiets staat buiten.','rood'],['Het kleine meisje lacht.','klein'],['Mijn nieuwe tas is blauw.','nieuw']];
const ADJ=[['De grote hond blaft.','grote','hond','blaft'],['Een rode fiets staat buiten.','rode','fiets','staat'],['Het kleine meisje lacht.','kleine','meisje','lacht'],['Mijn nieuwe jas is warm.','nieuwe','jas','is'],['De lekkere soep is heet.','lekkere','soep','is'],['Een oude boom staat in de tuin.','oude','boom','staat']];
ADJ.forEach(([z,a,n,w])=>put('grammatica',`Zin: "${z}" Welk woord zegt hoe iets is (bijvoeglijk naamwoord)?`,a,[n,w,'de','een'].filter(x=>x!==a).slice(0,3),`Een bijvoeglijk naamwoord zegt hoe iets is: ${a} ${n}.`,2));
const MV=[['kind','kinderen'],['ei','eieren'],['stad','steden'],['hond','honden'],['boom','bomen'],['auto','auto\'s'],['school','scholen'],['bal','ballen'],['tafel','tafels'],['jas','jassen'],['paard','paarden'],['blad','bladeren'],['boek','boeken'],['pen','pennen'],['mama','mama\'s'],['foto','foto\'s'],['kat','katten'],['vis','vissen']];
MV.forEach(([e,m])=>put('grammatica',`Wat is het meervoud van "${e}"?`,m,[e+'s',e+'en',e+'\'s',e+e.slice(-1)+'en',e+'ën'].filter(x=>x!==m).slice(0,3),`Het meervoud van ${e} is ${m}.`,1));
const VK=[['boom','boompje'],['huis','huisje'],['bloem','bloempje'],['ring','ringetje'],['jongen','jongetje'],['lamp','lampje'],['bal','balletje'],['pan','pannetje'],['man','mannetje'],['bed','bedje'],['raam','raampje'],['tas','tasje'],['stoel','stoeltje'],['kat','katje'],['hond','hondje'],['tafel','tafeltje']];
VK.forEach(([e,m])=>put('grammatica',`Wat is het verkleinwoord van "${e}"?`,m,[e+'tje',e+'je',e+'etje',e+'pje'].filter(x=>x!==m).slice(0,3),`Het verkleinwoord is ${m}.`,1));
})();
