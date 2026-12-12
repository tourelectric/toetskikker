/* Toetskikker groep 5: eigen taalvragen (spelling, woordenschat, woordsoorten) voor kinderen van 8 en 9.
   Gemaakt op basis van de spellingcategorieën van groep 5 (ei/ij, au/ou, eu/ui, ng/nk, sch, dubbele medeklinkers,
   -ig en -lijk, verkleinwoorden, meervoud, d en t aan het eind). Alle woorden en uitleg zijn zelf geschreven.
   Item: [onderdeel, vraag, [goed, fout, fout, fout], uitleg, niveau, 'g5']. */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.taal=C.taal||[];const T=C.taal;
let seed=50505;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const seen=new Set();
const put=(sk,q,good,wrong,u,l)=>{const w=wrong.filter((x,i)=>x!==good&&wrong.indexOf(x)===i);const o=[good,...w].slice(0,4);if(o.length<4)return;const k=q+'|'+good;if(seen.has(k))return;seen.add(k);T.push([sk,q,o,u,l,'g5'])};

/* spelling: welk woord is goed gespeld? [goed, fout, fout, fout, uitleg, niveau] */
const SP=[
/* ei of ij */
['eigen','ijgen','aigen','eijgen','"Eigen" schrijf je met ei.',1],['pijn','pein','peijn','pyn','"Pijn" schrijf je met ij.',1],
['meisje','mijsje','maisje','meijsje','"Meisje" schrijf je met ei.',1],['vrijdag','vreidag','vrydag','vrijdach','"Vrijdag" schrijf je met ij.',1],
['konijn','konein','koneijn','konyn','"Konijn" schrijf je met ij.',1],['trein','trijn','treijn','traen','"Trein" schrijf je met ei.',1],
['klein','klijn','kleijn','klain','"Klein" schrijf je met ei.',1],['mijn','mein','meijn','myn','"Mijn" schrijf je met ij.',1],
['schrijven','schreiven','schrijfen','schreifen','"Schrijven" schrijf je met ij. De v hoor je zacht.',2],['rijden','reiden','rijjen','rieden','"Rijden" schrijf je met ij.',1],
['zwijgen','zweigen','zwijchen','zweijgen','"Zwijgen" schrijf je met ij.',2],['wijzen','weizen','wijsen','weijzen','"Wijzen" schrijf je met ij.',2],
/* au of ou */
['koud','kaud','kout','kauwd','"Koud" schrijf je met ou.',1],['hout','haut','houd','hauwt','"Hout" schrijf je met ou.',1],
['blauw','blou','blauww','blaauw','"Blauw" schrijf je met au en w.',1],['vrouw','vrouuw','vrauw','vrow','"Vrouw" schrijf je met ou en w.',1],
['pauze','pouze','pauzze','pausze','"Pauze" schrijf je met au.',1],['bouwen','bauwen','bouuen','bowen','"Bouwen" schrijf je met ou en w.',1],
['auto','outo','awto','aouto','"Auto" schrijf je met au.',1],['jouw','jauw','jouuw','jow','"Jouw" schrijf je met ou en w.',2],
['trouw','trauw','trouuw','trow','"Trouw" schrijf je met ou en w.',2],['kauwen','kouwen','kauen','kaauwen','"Kauwen" schrijf je met au en w.',2],
/* eu of ui */
['keuken','kuken','keucken','keuke','"Keuken" schrijf je met eu.',1],['neus','nuis','neuz','nuus','"Neus" schrijf je met eu.',1],
['buiten','buijten','beuten','buyten','"Buiten" schrijf je met ui.',1],['tuin','toin','tuun','tuijn','"Tuin" schrijf je met ui.',1],
['deur','doer','deuhr','deurr','"Deur" schrijf je met eu.',1],['fluiten','fleuten','fluyten','fluijten','"Fluiten" schrijf je met ui.',2],
['kleuren','kluiren','kleurren','kleuhren','"Kleuren" schrijf je met eu.',2],['kruis','kreus','kruus','kruys','"Kruis" schrijf je met ui.',2],
/* ng en nk */
['jongen','jonjen','jongn','jonngen','"Jongen" schrijf je met ng.',1],['bank','bangk','banc','bamk','"Bank" schrijf je met nk. Je hoort een k.',1],
['drinken','dringken','drincken','drinke','"Drinken" schrijf je met nk.',1],['koning','konink','koningg','konnig','"Koning" schrijf je met ng.',2],
['honkbal','hongbal','hoonkbal','honkball','"Honkbal" schrijf je met nk.',2],['vinger','vinker','vingr','vinjer','"Vinger" schrijf je met ng.',1],
['plank','plang','plangk','planc','"Plank" schrijf je met nk.',2],['ring','ringk','ringg','rieng','"Ring" schrijf je met ng.',1],
/* sch */
['school','scool','schoul','skool','"School" schrijf je met sch.',1],['schaap','schaab','sgaap','skaap','"Schaap" schrijf je met sch.',1],
['schaar','schaer','scaar','sgaar','"Schaar" schrijf je met sch.',1],['schrijf','schreif','scrijf','sgrijf','"Schrijf" begint met sch.',2],
['schaduw','schaduuw','scaduw','schadu','"Schaduw" schrijf je met sch en uw.',2],['schep','scep','sgep','skep','"Schep" schrijf je met sch.',2],
/* dubbele medeklinker */
['bakker','baker','bakkker','backer','"Bakker" schrijf je met kk, want de eerste lettergreep is gesloten.',1],
['appel','apel','appell','apple','"Appel" schrijf je met pp.',1],['bellen','belen','bellem','bellien','"Bellen" schrijf je met ll.',1],
['tafel','taffel','tavel','tafell','"Tafel" schrijf je met een f. Je hoort lang: ta-fel.',1],['kippen','kipen','kippem','kibben','"Kippen" schrijf je met pp.',1],
['pakken','paken','pakkem','packen','"Pakken" schrijf je met kk.',1],['zomer','zommer','zoomer','somer','"Zomer" schrijf je met een o. Je hoort lang: zo-mer.',1],
['lopen','loopen','loppen','lopem','"Lopen" schrijf je met een o. Je hoort lang: lo-pen.',1],['spiegel','spiegell','spigel','spieghel','"Spiegel" schrijf je met ie.',2],
['kisten','kissten','kiesten','kistem','"Kisten" schrijf je met st.',2],['letter','leter','lettter','letterr','"Letter" schrijf je met tt.',1],
['banaan','banan','bananaan','banaen','"Banaan" schrijf je met aa aan het eind.',2],['hotel','hottel','hootel','hoteel','"Hotel" schrijf je met één t.',2],
/* ig en lijk */
['gezellig','gezellich','gezelig','gezzellig','Een woord op -ig schrijf je met g.',1],['eerlijk','eerlik','eerlijg','erlijk','"Eerlijk" eindigt op -lijk.',1],
['nodig','nodich','nodigg','noddig','"Nodig" eindigt op -ig.',1],['vrolijk','vrolik','vrolijg','vroolijk','"Vrolijk" eindigt op -lijk.',1],
['lastig','lastich','lastik','lasstig','"Lastig" eindigt op -ig.',1],['belangrijk','belangrijg','belangrijc','belanrijk','"Belangrijk" eindigt op -rijk.',2],
['jarig','jarich','jariech','jarrig','"Jarig" eindigt op -ig.',1],['gevaarlijk','gevaarlik','gevaarlijg','gevarelijk','"Gevaarlijk" eindigt op -lijk.',2],
['dapper','dappr','daper','dappur','"Dapper" schrijf je met pp.',2],['gek','gec','gegk','gekk','"Gek" schrijf je met k.',1],
/* ch, g, ij */
['lachen','laggen','lacchen','lakhen','"Lachen" schrijf je met ch.',1],['nacht','nachd','nach','nagcht','"Nacht" schrijf je met cht.',1],
['zacht','zagt','zach','zagcht','"Zacht" schrijf je met cht.',1],['vliegen','vlieggen','vliegn','vlieghen','"Vliegen" schrijf je met g.',1],
['licht','lichd','lich','lihcht','"Licht" schrijf je met cht.',1],['lucht','lugt','luch','luhcht','"Lucht" schrijf je met cht.',1],
/* lange klanken */
['leeuw','leew','lieuw','leuw','"Leeuw" schrijf je met eeuw.',2],['eeuw','eew','ieuw','euw','"Eeuw" schrijf je met eeuw.',2],
['sneeuw','sneew','snieuw','sneuw','"Sneeuw" schrijf je met eeuw.',2],['reuzen','roezen','reuzzen','reusen','"Reuzen" schrijf je met eu en z.',2],
['stoel','stoell','stuul','stool','"Stoel" schrijf je met oe.',1],['boek','boeck','boekk','buuk','"Boek" schrijf je met oe.',1],
['groen','gruun','groenn','gron','"Groen" schrijf je met oe.',1],['koek','koeck','koekk','kuuk','"Koek" schrijf je met oe.',1]
];
SP.forEach(([g,a,b,c,u,l])=>put('spelling','Welk woord is goed gespeld?',g,[a,b,c],u,l));

/* verkleinwoorden: welk is goed? [woord, goed, fout, fout, uitleg, niveau] */
const VK=[
['tafel','tafeltje','tafelje','tafelte','Bij een woord op -el komt -tje: tafeltje.',1],['bloem','bloempje','bloemtje','bloemje','Na de m van bloem komt -pje: bloempje.',2],
['boom','boompje','boomtje','boomje','Na de m van boom komt -pje: boompje.',2],['man','mannetje','mantje','manje','Bij een korte klank met één medeklinker komt -etje: mannetje.',2],
['bal','balletje','baltje','balje','Bij een korte klank met één medeklinker komt -etje: balletje.',2],['pan','pannetje','pantje','panje','Bij een korte klank met één medeklinker komt -etje: pannetje.',2],
['ring','ringetje','ringtje','ringje','Bij een korte klank met ng komt -etje: ringetje.',2],['stoel','stoeltje','stoelje','stoeletje','Bij stoel komt -tje: stoeltje.',1],
['huis','huisje','huistje','huisse','Na een s komt -je: huisje.',1],['kaart','kaartje','kaarje','kaarttje','Na een t komt -je. Dat hoor je: kaartje.',1],
['kat','katje','kattetje','katte','Bij kat komt -je: katje.',1],['bank','bankje','banktje','bankeje','Bij bank komt -je: bankje.',1],
['deur','deurtje','deurje','deuretje','Bij deur komt -tje: deurtje.',1],['lamp','lampje','lamptje','lampeje','Na de p van lamp komt -je: lampje.',1],
['bed','bedje','bedtje','beddetje','Bij bed komt -je: bedje.',2],['vis','visje','vistje','visse','Na een s komt -je: visje.',1]
];
VK.forEach(([w,g,a,b,u,l])=>put('spelling',`Wat is het verkleinwoord van "${w}"?`,g,[a,b,w+'es'],u,l));

/* meervoud */
const MV=[
['boom','bomen','boomen','boomsen','Boom heeft een lange o. Eén klinker in de lettergreep, dus bomen.',1],
['maan','manen','maanen','maans','Maan wordt manen. De aa wordt a, want de lettergreep is open.',2],
['dag','dagen','daggen','dags','Dag wordt dagen. Je hoort een lange a.',1],['week','weken','weeken','weeks','Week wordt weken. De ee wordt e, want de lettergreep is open.',2],
['bed','bedden','beden','beds','Bed wordt bedden, want de klank is kort.',1],['kind','kinderen','kinden','kinds','Kind heeft een bijzonder meervoud: kinderen.',1],
['ei','eieren','eien','eis','Ei heeft een bijzonder meervoud: eieren.',1],['glas','glazen','glassen','glaas','Glas wordt glazen, met een z.',2],
['huis','huizen','huisen','huissen','Huis wordt huizen, met een z.',2],['hand','handen','handten','hands','Hand wordt handen.',1],
['tafel','tafels','tafelen','tafelle','Bij tafel komt -s: tafels.',1],['lepel','lepels','lepelen','lepelle','Bij lepel komt -s: lepels.',1],
['auto','auto’s','autos','autoos','Bij auto komt een apostrof: auto’s.',1],['baby','baby’s','babys','babies','Bij baby komt een apostrof: baby’s.',1],
['foto','foto’s','fotos','fotoos','Bij foto komt een apostrof: foto’s.',1],['paraplu','paraplu’s','paraplus','paraplues','Bij paraplu komt een apostrof: paraplu’s.',2],
['brood','broden','brooden','broods','Brood wordt broden. De oo wordt o en de d hoor je weer.',2],['hond','honden','hontten','honds','Hond wordt honden. In het meervoud hoor je de d.',1]
];
MV.forEach(([w,g,a,b,u,l])=>put('spelling',`Wat is het meervoud van "${w}"?`,g,[a,b,w+'n'],u,l));

/* d of t aan het eind */
const DT=[
['hond','honden','hond','De d hoor je in honden.'],['mand','manden','mand','Mand wordt manden. Dus mand met d.'],
['brood','broden','brood','Brood wordt broden. Dus brood met d.'],['hand','handen','hand','Hand wordt handen. Dus hand met d.'],
['kaart','kaarten','kaart','Kaart wordt kaarten. Dus kaart met t.'],['tent','tenten','tent','Tent wordt tenten. Dus tent met t.'],
['paard','paarden','paard','Paard wordt paarden. Dus paard met d.'],['pet','petten','pet','Pet wordt petten. Dus pet met t.'],
['wolk','wolken','wolk','Wolk wordt wolken. Dus wolk met k.'],['rood','rode','rood','Rood wordt rode. Dus rood met d.'],
['vogel','vogels','vogel','Dit woord eindigt op -el.'],['stad','steden','stad','Stad wordt steden. Dus stad met d.']
];
DT.filter(x=>['hond','mand','brood','hand','kaart','tent','paard','pet','rood','stad'].includes(x[0])).forEach(([w,m,g,u])=>{
  const last=g[g.length-1];const alt=g.slice(0,-1)+(last==='d'?'t':'d');
  put('spelling',`Hoe schrijf je het woord goed? Het meervoud is "${m}".`,g,[alt,g+g[g.length-1],g.slice(0,-1)],u,2)});

/* woordenschat: tegenovergestelde en bijna hetzelfde */
const ANT=[['warm','koud'],['groot','klein'],['snel','langzaam'],['dicht','open'],['oud','jong'],['licht','donker'],['vol','leeg'],['hard','zacht'],['vroeg','laat'],['lang','kort'],['blij','verdrietig'],['sterk','zwak'],['dik','dun'],['nat','droog'],['vuil','schoon'],['dag','nacht'],['boven','onder'],['binnen','buiten'],['kopen','verkopen'],['lachen','huilen']];
const allA=ANT.map(x=>x[1]);
ANT.forEach(([w,a])=>put('woordenschat',`Wat is het tegenovergestelde van "${w}"?`,a,shuf(allA.filter(x=>x!==a&&x!==w)).slice(0,3),`Het tegenovergestelde van "${w}" is "${a}".`,1));
const SYN=[['groot','enorm'],['mooi','prachtig'],['blij','vrolijk'],['bang','angstig'],['snel','vlug'],['raar','vreemd'],['klein','nietig'],['ruzie','onenigheid'],['rennen','hollen'],['kijken','staren'],['praten','spreken'],['lekker','heerlijk'],['moe','vermoeid'],['huilen','snikken'],['boos','kwaad'],['dom','onverstandig']];
const allS=SYN.map(x=>x[1]);
SYN.forEach(([w,s])=>put('woordenschat',`Welk woord betekent bijna hetzelfde als "${w}"?`,s,shuf(allS.filter(x=>x!==s)).slice(0,3),`"${w}" en "${s}" betekenen bijna hetzelfde.`,2));
const UIT=[['een kapitein','de baas van een schip',['de kok van een schip','een soort vis','een zeil']],['een bibliotheek','een plek waar je boeken leent',['een winkel met schoenen','een school voor muziek','een bakkerij']],['een vulkaan','een berg die vuur en as kan spuwen',['een meer met warm water','een soort eiland','een grote grot']],['een rups','een jong beestje dat later een vlinder wordt',['een soort slak','een kleine kever','een jonge mier']],['een kompas','iets waarmee je de richting vindt',['iets waarmee je tijd meet','een kaart van een stad','een soort lamp']]];
UIT.forEach(([w,g,x])=>put('woordenschat',`Wat is ${w}?`,g,x,`${w[0].toUpperCase()+w.slice(1)} is ${g}.`,2));

/* woordsoorten (lichte grammatica) */
const WW=[['De hond rent door de tuin.','rent','werkwoord'],['Sara leest een boek.','leest','werkwoord'],['De vogel zingt een liedje.','zingt','werkwoord'],['Wij spelen buiten.','spelen','werkwoord'],['Mijn opa fietst naar de winkel.','fietst','werkwoord'],['De baby slaapt de hele dag.','slaapt','werkwoord']];
const ZW=[['De hond rent snel.','hond'],['Mijn opa fietst vrolijk.','opa'],['Het kind lacht hard.','kind'],['De juf leest voor.','juf'],['Een koe staat stil.','koe'],['De kat slaapt rustig.','kat']];
const BW=[['De grote hond blaft.','grote'],['Het blauwe huis staat daar.','blauwe'],['Ik heb een nieuwe fiets.','nieuwe'],['De kleine poes slaapt.','kleine'],['Het lekkere brood is op.','lekkere'],['Een koude wind waait.','koude']];
WW.forEach(([z,w])=>put('grammatica',`Welk woord in de zin is het werkwoord? "${z}"`,w,z.replace(/[.!?]/g,'').split(' ').filter(x=>x!==w&&x.length>2).slice(0,3).concat(['en','het','de']),`Een werkwoord zegt wat iemand doet. Hier is dat "${w}".`,1));
ZW.forEach(([z,w])=>put('grammatica',`Welk woord in de zin is een zelfstandig naamwoord? "${z}"`,w,z.replace(/[.!?]/g,'').split(' ').filter(x=>x!==w&&x.length>2).slice(0,3).concat(['en','het','de']),`Een zelfstandig naamwoord kun je met "de" of "het" zeggen. Hier is dat "${w}".`,1));
BW.forEach(([z,w])=>put('grammatica',`Welk woord in de zin is een bijvoeglijk naamwoord? "${z}"`,w,z.replace(/[.!?]/g,'').split(' ').filter(x=>x!==w&&x.length>2).slice(0,3).concat(['en','het','de']),`Een bijvoeglijk naamwoord zegt hoe iets is. Hier is dat "${w}".`,2));
const LW=[['hond','de'],['huis','het'],['school','de'],['paard','het'],['boek','het'],['tafel','de'],['kind','het'],['stoel','de'],['water','het'],['jas','de']];
LW.forEach(([w,l])=>put('grammatica',`Welk lidwoord hoort bij het woord "${w}"?`,l,[l==='de'?'het':'de','een','ze'],`Het is ${l} ${w}.`,1));
/* leestekens */
const LT=[['Hoe schrijf je de zin goed? "hoe heet jij"','Hoe heet jij?'],['Hoe schrijf je de zin goed? "ik ga morgen naar school"','Ik ga morgen naar school.'],['Welke zin is goed? "wat leuk"','Wat leuk!'],['Hoe schrijf je de zin goed? "mama wil je helpen"','Mama, wil je helpen?'],['Welke zin is goed? "Waar is mijn jas"','Waar is mijn jas?']];
const LTw={'Hoe heet jij?':['Hoe heet jij.','hoe heet jij?','Hoe heet jij!'],'Ik ga morgen naar school.':['ik ga morgen naar school.','Ik ga morgen naar school?','Ik ga morgen naar school'],'Wat leuk!':['wat leuk!','Wat leuk?','Wat leuk,'],'Mama, wil je helpen?':['Mama wil je helpen.','mama, wil je helpen?','Mama, wil je helpen.'],'Waar is mijn jas?':['Waar is mijn jas.','waar is mijn jas?','Waar is mijn jas,']};
LT.forEach(([q,g])=>put('leestekens',q,g,LTw[g],'Een zin begint met een hoofdletter en eindigt met een punt, vraagteken of uitroepteken.',1));
})();
