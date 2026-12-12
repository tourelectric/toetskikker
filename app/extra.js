/* Toetskikker extra oefenstof: taal, Engels en plannen. Eigen teksten.
   Vormen van werkwoorden worden hier met regels gemaakt (zo klopt elke vorm), de rest staat als lijst.
   Item: [onderdeel, vraag, [goed, fout, fout, fout], uitleg, niveau 1-3] */
(function(){
const C=window.TK_CONTENT;if(!C)return;
C.taal=C.taal||[];C.engels=C.engels||[];C.plannen=C.plannen||[];
const T=C.taal;
/* ---------- werkwoorden: regelmatige werkwoorden in alle vormen ---------- */
const V=`fietsen|fiets|naar school|0|1
wandelen|wandel|door het bos|0|1
spelen|speel|met de bal
werken|werk|in de tuin
maken|maak|een tekening
praten|praat|met de juf
wachten|wacht|op de bus
leggen|leg|het boek op tafel
reizen|reis|naar Spanje|0|1
verhuizen|verhuis|naar een groter huis|1|1
zwaaien|zwaai|naar opa
kloppen|klop|op de deur
tekenen|teken|een paard
verven|verf|de muur
dansen|dans|op het feest
leren|leer|de tafels
wonen|woon|in een groot huis
voetballen|voetbal|op het veld
luisteren|luister|naar muziek
horen|hoor|een zacht geluid
noemen|noem|de hond Bello
bellen|bel|met oma
planten|plant|een boom
koken|kook|een grote pan soep
kussen|kus|de baby
schilderen|schilder|een mooi doek
bouwen|bouw|een hut in het bos
betalen|betaal|de rekening|1
antwoorden|antwoord|op de vraag
duwen|duw|tegen de deur
ontmoeten|ontmoet|een nieuwe vriend|1
herhalen|herhaal|de hele zin|1
gebruiken|gebruik|een potlood|1
versieren|versier|de kamer|1
ontdekken|ontdek|een geheime grot|1
vertellen|vertel|een spannend verhaal|1
verwachten|verwacht|een pakketje|1
bewaren|bewaar|het geheim|1
stoppen|stop|bij het stoplicht||1
knippen|knip|een papieren hart
plakken|plak|een foto in het schrift
missen|mis|de bus
trainen|train|in de sporthal
starten|start|de motor
sturen|stuur|een berichtje
poetsen|poets|de vloer
tellen|tel|de punten
vullen|vul|de fles
stofzuigen|stofzuig|de kamer
ruilen|ruil|stickers
delen|deel|een koekje
schoppen|schop|tegen de bal
klappen|klap|in de handen
wensen|wens|een nieuwe fiets
bedanken|bedank|de juf|1`.split('\n').map(l=>{const a=l.split('|');return{inf:a[0],stam:a[1],c:a[2],pref:a[3]==='1',zijn:a[4]==='1'}});
const KOF='tkfscphx';
const sub=[['Ik','ik'],['Jij','sg'],['Hij','sg'],['Zij','sg'],['Mijn broer','sg'],['De juf','sg'],['Wij','pl'],['De kinderen','pl'],['Mijn vrienden','pl'],['Sam','sg']];
const tijd=['Gisteren','Vorige week','Toen','Laatst'];
const uniq=(good,cands,n=3)=>{const o=[];for(const c of cands){if(c&&c!==good&&!o.includes(c)&&o.length<n)o.push(c)}return o};
for(const v of V){
  const base=v.inf.slice(0,-2),L=base.slice(-1),kof=KOF.includes(L);
  const sufS=kof?'te':'de',sufP=kof?'ten':'den',alS=kof?'de':'te',alP=kof?'den':'ten';
  const endTD=/[td]$/.test(v.stam),endT=/t$/.test(v.stam),voorv=(v.inf.match(/^(ver|ont|her|be|ge|er)/)||[''])[0];
  const lvl=v.pref||/[sfv]$/.test(base)?3:2;
  const kofTxt=`Haal -en weg van ${v.inf}: ${base}. De laatste letter is een ${L}. ${kof?'Die zit':'Die zit niet'} in 't ex-kofschip (t, x, k, f, s, ch, p)`;
  for(const [s,k] of sub){
    // tegenwoordige tijd
    let good,u;
    if(k==='ik'){good=v.stam;u=`Bij ik hoort alleen de stam: ${v.stam}.`}
    else if(k==='sg'){good=endT?v.stam:v.stam+'t';u=endT?`Bij jij, hij en zij (één persoon) hoort stam + t. De stam ${v.stam} eindigt al op een t, dus er komt geen t bij: ${good}.`:`Bij jij, hij en zij (één persoon) hoort stam + t: ${v.stam} + t = ${good}.`}
    else{good=v.inf;u=`Bij wij en zij (meer dan één) hoort het hele werkwoord: ${v.inf}.`}
    const wr=uniq(good,[v.stam,v.stam+'t',v.inf,v.stam+'d',v.stam+'dt',v.stam+'tt']);
    T.push(['werkwoorden',`${s} ... ${v.c}. (${v.inf})`,[good,...wr],u,k==='ik'||k==='pl'?1:2]);
  }
  // verleden tijd, 2 zinnen per werkwoord per getal
  for(const [s,k] of [['Ik','sg'],['Zij','sg'],['Mijn zus','sg'],['Wij','pl'],['De kinderen','pl'],['Jullie','pl']]){
    const t=tijd[(v.inf.length+s.length)%tijd.length];
    const pl=k==='pl',good=v.stam+(pl?sufP:sufS);
    const al=v.stam+(pl?alP:alS);
    const wr=uniq(good,[al,pl?v.stam+sufS:v.stam+sufP,v.stam+'t',v.stam+'dt',v.stam+'tte'+(pl?'n':'')]);
    const sl=s==='Ik'?'ik':s.charAt(0).toLowerCase()+s.slice(1);
    T.push(['werkwoorden',`${t} ... ${sl} ${v.c}. (${v.inf})`,[good,...wr],`Verleden tijd. ${kofTxt}, dus ${kof?'-te':'-de'}${pl?'n bij meer dan één':' bij één'}: ${good}.`,lvl]);
  }
  // voltooid deelwoord
  const dw=(v.pref?'':'ge')+v.stam+(endTD?'':(kof?'t':'d'));
  for(const [s,aux] of [['Ik',v.zijn?'ben':'heb'],['Hij',v.zijn?'is':'heeft'],['Wij',v.zijn?'zijn':'hebben'],['De kinderen',v.zijn?'zijn':'hebben']]){
    const wr=uniq(dw,[(v.pref?'ge':'')+v.stam+(endTD?'':kof?'t':'d'),(v.pref?'':'ge')+v.stam+(kof?'d':'t'),(v.pref?'':'ge')+v.stam+'dt',(v.pref?'':'ge')+v.stam+'tt','ge'+v.inf,v.stam+'en']);
    const u=v.pref?`Voltooid deelwoord. Dit werkwoord begint met een voorvoegsel (${voorv}-) zonder klemtoon, dus er komt geen ge- voor. ${kofTxt}: ${dw}.`:`Voltooid deelwoord: ge + stam + t of d. ${endTD?`De stam eindigt al op een ${v.stam.slice(-1)}, dus er komt niets achter: ${dw}.`:`${kofTxt}, dus ${kof?'-t':'-d'}: ${dw}.`}`;
    T.push(['werkwoorden',`${s} ${aux} ${v.c} ... (${v.inf})`,[dw,...wr],u,3]);
  }
}
/* ---------- spelling: goed | fout | fout | fout | tip ---------- */
const TIP={ei:'Ei en ij klinken hetzelfde. Leer het woord, of zoek een verwant woord.',au:'Au en ou klinken hetzelfde. Leer het woord, of zoek een verwant woord.',vl:'Maak het woord langer (meervoud) en luister: hond - honden, dus met d.',c:'Dit woord schrijf je met een c. Het komt uit een andere taal.',dub:'Let op dubbele letters. Hak het woord in klankgroepen: ap-pel.',ch:'Maak het woord langer en luister: dag - dagen, dus met g.',cht:'Voor een t schrijf je bijna altijd ch: nacht, licht, lucht.',x:'Dit is een woord dat je moet leren. Zeg het langzaam in stukjes.'};
const SP=`ei|konijn|konein|konijnn|koneijn
x|vlinder|vlindur|vlinderr|flinder
ei|trein|trijn|treijn|trien
ei|meisje|mijsje|meijsje|meissje
ei|tijger|teiger|tijker|tiiger
ei|seizoen|sijzoen|seisoen|seizoenn
ei|eiland|ijland|eijland|eilant
ei|reiziger|rijziger|reisiger|reizijger
ei|schrijven|schreiven|schrijfen|schrijvenn
ei|pijn|pein|pijnn|piin
ei|wijzen|weizen|wijsen|wijzenn
ei|krijgen|kreigen|krijchen|kriegen
ei|eigenlijk|ijgenlijk|eigenlijc|eigelijk
ei|leiding|lijding|leidding|leidingg
ei|vrijdag|vreidag|vrijdach|frijdag
x|verjaardag|verjaardach|vereardag|verjaarddag
ei|ijsbeer|eisbeer|ijsbeerr|iisbeer
ei|dreigen|drijgen|dreiggen|dreijen
ei|kleiner|klijner|kleijner|kleinner
au|koud|kaud|koudt|koutd
au|hout|haut|hoet|houtt
au|vrouw|vrauw|vrouww|vrow
au|blauw|blouw|blauww|blaauw
au|pauze|pouze|pauzee|paouze
au|auto|outo|aauto|autoo
au|oud|aud|oudt|ould
au|fout|faut|foudt|fouth
au|nauwkeurig|nouwkeurig|nauwkeurich|nauwkeuring
au|augustus|ougustus|augustuss|agustus
au|jouw|jauw|jouww|jauww
au|goud|gaud|goudt|goutt
au|rauw|rauww|raauw|rouww
au|pauw|pouw|pauww|paauw
vl|hond|hont|hondt|honnd
vl|paard|paart|paardt|paaard
vl|vriend|vrient|vriendt|vrijend
vl|kind|kint|kindt|kinnd
vl|zand|zant|zandt|zaand
vl|hand|hant|handt|haand
vl|goed|goet|goedt|gooed
vl|bloed|bloet|bloedt|bloedd
vl|brood|broot|broodt|broood
vl|rood|root|roodt|rooood
vl|dood|doot|doodt|dooood
vl|geld|gelt|gellt|geldd
vl|land|lant|landt|lannd
vl|stad|stat|stadt|staad
vl|wereld|werelt|wereldt|werrelt
vl|avond|avont|avondt|aavond
ch|berg|berch|bergh|bearg
ch|dag|dach|dagg|dagh
ch|weg|wech|wegg|wegh
x|zeggen|zechen|zeggem|zeggenn
cht|nacht|nagd|nach|naght
cht|licht|ligd|lich|lichtt
x|machine|magine|masjine|machiene
x|lachen|lakchen|lachem|lachenn
x|ruiken|ruichen|ruikken|rujken
c|circus|sirkus|cirkus|sircus
c|cirkel|sirkel|circel|zirkel
c|cent|sent|zent|cennt
c|citroen|sitroen|zitroen|citroenn
c|cadeau|kadeau|cado|cadau
c|computer|komputer|computr|compuuter
c|cactus|kactus|caktus|cactuss
c|chocolade|sjocolade|chokolade|chocolaade
x|politie|policie|politi|poletie
x|bibliotheek|bibliotek|biblioteek|bibliotheeck
dub|appel|apel|appell|aappel
dub|lekker|leker|lekkker|lekkr
dub|zomer|zommer|zoomer|zomerr
dub|stoppen|stopen|stoppem|stoppenn
dub|kippen|kipen|kippem|kippenn
dub|bakker|baker|bakkker|bakkr
dub|zonnig|zoonig|zonig|zonnich
dub|tennis|tenis|tennnis|tenniss
dub|ballon|balon|ballom|balllon
dub|knuffel|knufel|knuffell|nuffel
x|herfst|herfs|hervst|herfts
x|giraf|giraff|gieraf|jiraf
x|olifant|olefant|oliefant|olifantt
x|kangoeroe|kangeroe|kangoeroo|kangoerue
x|misschien|mischien|misschin|misschiën
x|natuurlijk|natuurlijc|natuurlik|natuurelijk
x|vandaag|vandag|vandaach|fandaag
x|morgen|morghen|morgenn|moorgen
x|zondag|zontag|zondach|zondagg
x|woensdag|woenzdag|woensdach|woensdagg
x|september|septembre|septemmber|septenber
x|februari|februarie|febuari|februarij
x|tegenwoordig|tegenwoordich|tegenwoordigg|tegenwoordeg
x|eeuw|eew|ieuw|eeuuw
x|gewoon|gewoom|gewoonn|gewon
x|exact|egzact|eksact|exakt
x|ongeveer|ongeveeer|ongevear|onngeveer
x|bijvoorbeeld|bijvoorbeelt|bijvorbeeld|byvoorbeeld
x|vooral|vooraal|voral|voorall
x|iedereen|iederen|iedereeen|ieder-een
x|ziekenhuis|ziekehuis|zieckenhuis|ziekenhuiss
x|oefenen|oeffenen|oefenn|oefeenen
x|probleem|problem|probleemm|proobleem
x|hartelijk|harthelijk|hartelijc|harteleik
x|zeker|zekker|zeeker|zekr`.split('\n').map(l=>l.split('|'));
for(const [t,g,a,b,c] of SP)T.push(['spelling','Welk woord is goed gespeld?',[g,a,b,c],`Goed is: ${g}. ${TIP[t]}`,t==='ei'||t==='au'||t==='x'?2:t==='vl'?1:3]);
/* ---------- woordenschat ---------- */
const SYN=`mooi|prachtig;groot|enorm;snel|vlug;boos|kwaad;blij|vrolijk;moe|vermoeid;beginnen|starten;stoppen|ophouden;praten|spreken;huis|woning;auto|wagen;kapot|stuk;klaar|gereed;raar|vreemd;lastig|moeilijk;makkelijk|eenvoudig;bang|angstig;slim|verstandig;rustig|kalm;ruzie|twist;eerlijk|oprecht;duur|kostbaar;plotseling|opeens;vaak|regelmatig;stelen|jatten;vertrekken|weggaan;aankomen|arriveren;kopen|aanschaffen;proberen|pogen;rennen|hollen;gezellig|knus;vuil|smerig;schoon|zuiver;rijk|welgesteld;vrijwel|bijna;waarschijnlijk|vermoedelijk;onmiddellijk|direct;gebruiken|benutten;gast|bezoeker;dokter|arts;leraar|docent;fiets|rijwiel;trots|fier;zeldzaam|schaars;erg|heel;snappen|begrijpen;uitleggen|toelichten;ontdekken|vinden;opletten|oppassen;samen|tezamen;pret|plezier;fout|vergissing;baan|werk;gevecht|vechtpartij`.split(';').map(x=>x.split('|'));
const BIJNA={onmiddellijk:['vlug','opeens'],snel:['direct','opeens'],plotseling:['direct','vlug'],blij:['fier','plezier','tevreden'],pret:['vrolijk'],trots:['vrolijk'],ontdekken:['begrijpen'],snappen:['vinden'],ruzie:['vechtpartij'],gevecht:['twist'],vaak:['nooit','heel'],altijd:['zelden'],erg:['bijna','enorm'],vrijwel:['heel'],raar:['moeilijk'],lastig:['vreemd'],hard:['zwak'],sterk:['zacht'],dik:['smal'],breed:['dun'],stoppen:['weggaan'],vertrekken:['ophouden'],uitleggen:['spreken'],praten:['toelichten'],proberen:['starten'],gast:['arts'],fout:['stuk'],kapot:['vergissing']};const magS=(w,c)=>!(BIJNA[w]||[]).includes(c);
SYN.forEach(([w,s],i)=>{for(const off of [7,19,31]){const wr=[];let j=i;while(wr.length<3){j=(j+off+wr.length*3)%SYN.length;const c=SYN[j][1];if(c!==s&&!wr.includes(c)&&SYN[j][0]!==w&&magS(w,c))wr.push(c)}T.push(['woordenschat',`Welk woord betekent ongeveer hetzelfde als "${w}"?`,[s,...wr],`"${w}" en "${s}" betekenen ongeveer hetzelfde.`,2])}});
const TEG=`hoog|laag;dik|dun;snel|langzaam;licht|donker;warm|koud;vol|leeg;jong|oud;sterk|zwak;rijk|arm;blij|verdrietig;schoon|vuil;hard|zacht;dichtbij|ver;vroeg|laat;winnen|verliezen;geven|nemen;breed|smal;diep|ondiep;nat|droog;lang|kort;zwaar|licht;goedkoop|duur;moeilijk|makkelijk;binnen|buiten;begin|einde;vrienden|vijanden;stil|luid;mooi|lelijk;nieuw|oud;gevaarlijk|veilig;toevallig|opzettelijk;vaak|zelden;altijd|nooit;uitgang|ingang;vertrekken|aankomen;lenen|uitlenen;vergeten|onthouden;toestaan|verbieden`.split(';').map(x=>x.split('|'));
TEG.forEach(([w,s],i)=>{for(const off of [5,13]){const wr=[];let j=i;while(wr.length<3){j=(j+off+wr.length*2)%TEG.length;const c=TEG[j][1];if(c!==s&&!wr.includes(c)&&TEG[j][0]!==w&&c!==w&&magS(w,c))wr.push(c)}T.push(['woordenschat',`Wat is het tegenovergestelde van "${w}"?`,[s,...wr],`Het tegenovergestelde van "${w}" is "${s}".`,2])}});
const BET=`nauwkeurig|precies en zonder fouten;ruzie|onenigheid tussen mensen;eigenaar|iemand die iets bezit;bezoeker|iemand die ergens op bezoek komt;uitvinding|iets nieuws dat iemand bedenkt;gevaarlijk|iets wat pijn of schade kan geven;nieuwsgierig|graag iets willen weten;bescheiden|niet opscheppen over jezelf;zuinig|niet veel verbruiken;gewoonte|iets wat je steeds opnieuw doet;afspraak|iets wat je samen vastlegt;oplossing|het antwoord op een probleem;veilig|zonder gevaar;beloning|iets wat je krijgt omdat je iets goed deed;ruim|met veel plaats;dapper|niet bang;verplicht|iets wat moet;toevallig|zonder dat iemand het plande;minstens|niet minder dan;hoogstens|niet meer dan;tijdelijk|voor korte tijd;uitzondering|iets wat anders is dan de regel;nadeel|een slechte kant van iets;voordeel|een goede kant van iets;afval|wat je weggooit;onderzoek|goed uitzoeken hoe iets zit;gemiddeld|wat ieder krijgt als je alles eerlijk verdeelt;vergelijken|kijken wat hetzelfde en anders is;verwachten|denken dat iets gaat gebeuren;herinneren|je iets weer voor de geest halen;bedenken|iets nieuws in je hoofd maken;onderweg|op de weg naar een plek;duidelijk|makkelijk te begrijpen;opvallend|iets wat je meteen ziet;belangrijk|iets wat veel betekent;tevreden|blij met hoe het is;teleurgesteld|verdrietig omdat het anders liep;geheim|iets wat niemand mag weten;vermoeden|denken dat iets zo is zonder het zeker te weten`.split(';').map(x=>x.split('|'));
BET.forEach(([w,s],i)=>{for(const off of [3,11]){const wr=[];let j=i;while(wr.length<3){j=(j+off+wr.length*4)%BET.length;const c=BET[j][1];if(c!==s&&!wr.includes(c)&&BET[j][0]!==w)wr.push(c)}T.push(['woordenschat',`Wat betekent "${w}"?`,[s,...wr],`"${w}" betekent: ${s}.`,w.length>9?3:2])}});
/* ---------- grammatica: zin | persoonsvorm | bijvoeglijk naamwoord | zelfstandig naamwoord ---------- */
const GR=`De kleine hond slaapt rustig|slaapt|kleine|hond
Mijn oude fiets staat buiten|staat|oude|fiets
Een lekkere appel hangt daar|hangt|lekkere|appel
De nieuwe juf lacht vaak|lacht|nieuwe|juf
Het donkere bos ligt hier|ligt|donkere|bos
De snelle auto rijdt voorbij|rijdt|snelle|auto
Een zwarte kat zit daar|zit|zwarte|kat
De vrolijke kinderen zingen hard|zingen|vrolijke|kinderen
Mijn kleine zusje slaapt nog|slaapt|kleine|zusje
De warme soep staat klaar|staat|warme|soep
Het koude water stroomt snel|stroomt|koude|water
Een gele vlinder vliegt weg|vliegt|gele|vlinder
De boze buurman roept luid|roept|boze|buurman
Het zachte konijn eet gras|eet|zachte|
Mijn nieuwe tas ligt hier|ligt|nieuwe|tas
De stoere jongen springt hoog|springt|stoere|jongen
Een grote wolk drijft langzaam|drijft|grote|wolk
De lange trein rijdt voorbij|rijdt|lange|trein
Het kleine meisje huilt zacht|huilt|kleine|meisje
Een gezellige kamer wacht daar|wacht|gezellige|kamer
De vriendelijke juf wacht buiten|wacht|vriendelijke|juf
Mijn jongere broer fietst vaak|fietst|jongere|broer
De sterke wind blaast hard|blaast|sterke|wind
Een heldere ster schijnt daar|schijnt|heldere|ster
De drukke bus rijdt voorbij|rijdt|drukke|bus
Het gouden ei ligt hier|ligt|gouden|ei
Een luie poes ligt hier|ligt|luie|poes
Mijn beste vriend belt vaak|belt|beste|vriend
De zure citroen ligt daar|ligt|zure|citroen
Een leuke film begint nu|begint|leuke|film
Hij werkt vaak|werkt||
Zij lacht heel hard|lacht||
Wij fietsen samen naar huis|fietsen||
De kinderen spelen buiten|spelen||kinderen
Mijn opa vertelt een verhaal|vertelt||
De bakker bakt vers brood|bakt|vers|
De dokter helpt de zieke jongen|helpt|zieke|`.split('\n').map(l=>l.split('|'));
for(const [z,pv,adj,zn] of GR){
  const ws=z.split(' ');
  const TWIJFEL=new Set(['rustig','hard','snel','luid','hoog','langzaam','zacht','klaar']);
  const pick3=(good,zonder)=>ws.filter(w=>w!==good&&w.toLowerCase()!==good.toLowerCase()&&!(zonder&&TWIJFEL.has(w))).filter((w,i,a)=>a.findIndex(x=>x.toLowerCase()===w.toLowerCase())===i).slice(0,12);
  const rot=(arr,i)=>arr.slice(i).concat(arr.slice(0,i));
  const mk=(vraag,good,tip,lvl,zonder)=>{const w=pick3(good,zonder);if(w.length<3)return;const sets=[rot(w,0).slice(0,3),rot(w,2).slice(0,3)];sets.forEach((s,i)=>{if(new Set(s).size===3)T.push(['grammatica',`${vraag} "${z}."`,[good,...s],tip,lvl])})};
  mk('Wat is de persoonsvorm in:',pv,`De persoonsvorm verandert mee als je de zin in de verleden tijd zet. Hier: ${pv}.`,2);
  if(adj)mk('Welk woord is een bijvoeglijk naamwoord in:',adj,`Een bijvoeglijk naamwoord zegt hoe iets is. Het staat bij een zelfstandig naamwoord. Hier: ${adj}.`,2,true);
  if(zn&&!/\s/.test(zn))mk('Welk woord is een zelfstandig naamwoord in:',zn,`Een zelfstandig naamwoord is een persoon, dier of ding. Je kunt er "de" of "het" voor zetten. Hier: ${zn}.`,1);
}
/* ---------- leestekens ---------- */
const PUNT='Ik fiets elke dag naar school;We gaan morgen naar de dierentuin;Mijn zus heeft een nieuwe jas;De bus komt over vijf minuten;Het regent al de hele dag;Opa woont in een klein huisje;Wij eten vanavond pannenkoeken;De juf leest een spannend verhaal voor;Ik heb mijn huiswerk al af;Het is vandaag mijn verjaardag;De kat slaapt op de bank;Mijn vriend woont naast de school;Ze bakt een taart voor haar moeder;De winkel gaat om zes uur dicht;Sam speelt graag buiten met zijn hond;We hebben een toets op donderdag;Ik drink elke ochtend een glas melk;De boer melkt zijn koeien;Het meer is bevroren;Vandaag leren we over breuken'.split(';');
const VRAAG='Wat doe je morgen;Waar woon jij;Heb je al gegeten;Hoe laat begint de les;Mag ik even jouw pen lenen;Wie komt er op mijn feestje;Wanneer ben je jarig;Waarom ben je zo laat;Kun je mij even helpen;Hoeveel kost deze fiets;Hebben jullie huiswerk;Welke kleur vind jij mooi;Is dit jouw jas;Ga je mee naar buiten;Wil je nog een koekje;Weet jij het antwoord;Wat is dat voor een geluid;Spelen we straks voetbal;Hoe heet jouw hond;Heb je dorst'.split(';');
const UIT='Kijk uit;Wat een mooie dag;Stop daarmee;Brand, iedereen naar buiten;Doe niet zo gek;Wat smaakt dat lekker;Hoera ik ben geslaagd;Pas op voor de auto;Niet aanraken;Wat een enorme hond;Wacht op mij;Ga weg;Wat een prachtig cadeau;Rennen allemaal;Wat ben jij snel'.split(';');
const mkP=(zin,g,lvl)=>T.push(['leestekens',`Welk leesteken hoort aan het einde van deze zin? "${zin}"`,[g,...['.','?','!',','].filter(x=>x!==g)],g==='.'?'Een gewone mededeling eindigt op een punt.':g==='?'?'Een vraag eindigt op een vraagteken.':'Een bevel of een uitroep eindigt op een uitroepteken.',lvl]);
PUNT.forEach(z=>mkP(z,'.',1));VRAAG.forEach(z=>mkP(z,'?',1));UIT.forEach(z=>mkP(z,'!',2));
const KOM=`Ik koop appels, peren en bananen.|Ik koop, appels peren en bananen.|Ik koop appels peren, en bananen.|Ik, koop appels peren en bananen.
Op de markt zijn kaas, brood en eieren.|Op de markt, zijn kaas brood en eieren.|Op de markt zijn kaas brood, en eieren.|Op de markt zijn, kaas brood en eieren.
Ik hou van voetbal, tennis en zwemmen.|Ik hou, van voetbal tennis en zwemmen.|Ik hou van voetbal tennis, en zwemmen.|Ik hou van, voetbal tennis en zwemmen.
We zagen een paard, een koe en een schaap.|We zagen, een paard een koe en een schaap.|We zagen een paard een koe, en een schaap.|We zagen een, paard een koe en een schaap.
Mijn tas is groot, zwaar en rood.|Mijn tas, is groot zwaar en rood.|Mijn tas is groot zwaar, en rood.|Mijn tas is, groot zwaar en rood.
Na school ga ik naar huis, maak ik mijn huiswerk en speel ik buiten.|Na school ga ik, naar huis maak ik mijn huiswerk en speel ik buiten.|Na school ga ik naar huis maak ik, mijn huiswerk en speel ik buiten.|Na school, ga ik naar huis maak ik mijn huiswerk en speel ik buiten.
Het was koud, maar we gingen toch naar buiten.|Het was koud maar, we gingen toch naar buiten.|Het was, koud maar we gingen toch naar buiten.|Het was koud maar we, gingen toch naar buiten.
Ik wilde komen, maar ik was ziek.|Ik wilde komen maar, ik was ziek.|Ik wilde, komen maar ik was ziek.|Ik wilde komen maar ik, was ziek.
Als het regent, blijf ik thuis.|Als het regent blijf, ik thuis.|Als, het regent blijf ik thuis.|Als het, regent blijf ik thuis.
Toen ik thuiskwam, was het al donker.|Toen ik thuiskwam was, het al donker.|Toen, ik thuiskwam was het al donker.|Toen ik, thuiskwam was het al donker.
Ja, dat vind ik ook.|Ja dat, vind ik ook.|Ja dat vind, ik ook.|Ja dat vind ik, ook.
Sam, kom je eten?|Sam kom, je eten?|Sam kom je, eten?|Sam kom je eten,?
Mama, mag ik een ijsje?|Mama mag, ik een ijsje?|Mama mag ik, een ijsje?|Mama mag ik een, ijsje?`.split('\n').map(l=>l.split('|'));
for(const [g,a,b,c] of KOM)T.push(['leestekens','Welke zin heeft de komma('+'s) op de goede plek?',[g,a,b,c],'Een komma zet je tussen de delen van een opsomming, voor "maar", na een bijzin die vooraan staat en na een naam of "ja" waarmee de zin begint.',2]);
const AAN=`Mama zei: "Kom je eten?"|Mama zei "Kom je eten?|Mama zei: Kom je eten?"|Mama zei "Kom je eten"?
Opa vroeg: "Wil je thee?"|Opa vroeg "Wil je thee?|Opa vroeg: Wil je thee?"|Opa vroeg "Wil je thee"?
Sam riep: "Ik ben er!"|Sam riep "Ik ben er!|Sam riep: Ik ben er!"|Sam riep "Ik ben er"!
De juf zei: "Pak je boek."|De juf zei "Pak je boek.|De juf zei: Pak je boek."|De juf zei "Pak je boek".
"Ik kom zo," zei Lotte.|"Ik kom zo" zei Lotte.|Ik kom zo," zei Lotte.|"Ik kom zo, zei Lotte.
"Het is laat," zei papa.|"Het is laat" zei papa.|Het is laat," zei papa.|"Het is laat, zei papa.
Anna vroeg: "Mag ik mee?"|Anna vroeg "Mag ik mee?|Anna vroeg: Mag ik mee?"|Anna vroeg "Mag ik mee"?
Hij zei: "Tot morgen!"|Hij zei "Tot morgen!|Hij zei: Tot morgen!"|Hij zei "Tot morgen"!`.split('\n').map(l=>l.split('|'));
for(const [g,a,b,c] of AAN)T.push(['leestekens','Welke zin is goed opgeschreven?',[g,a,b,c],'Wat iemand zegt zet je tussen aanhalingstekens. Na "zei" of "vroeg" komt een dubbele punt als het gesprek erachter staat.',3]);
/* ---------- Engels: Nederlands=Engels ---------- */
const have=new Set(C.engels.map(x=>x[0]));
`dier=animal;paard=horse;koe=cow;varken=pig;schaap=sheep;vogel=bird;vis=fish;muis=mouse;konijn=rabbit;eend=duck;kip=chicken;vlinder=butterfly;olifant=elephant;leeuw=lion;beer=bear;vos=fox;schildpad=turtle;slang=snake;spin=spider;brood=bread;kaas=cheese;melk=milk;boter=butter;ei=egg;appel=apple;peer=pear;banaan=banana;aardbei=strawberry;druif=grape;tomaat=tomato;aardappel=potato;wortel=carrot;ui=onion;vlees=meat;soep=soup;taart=cake;koekje=cookie;snoep=candy;sap=juice;ontbijt=breakfast;avondeten=dinner;honger=hunger;dorst=thirst;huis=house;kamer=room;keuken=kitchen;slaapkamer=bedroom;badkamer=bathroom;tuin=garden;deur=door;raam=window;trap=stairs;dak=roof;muur=wall;vloer=floor;tafel=table;stoel=chair;bed=bed;kast=cupboard;lamp=lamp;spiegel=mirror;bank=sofa;boom=tree;bloem=flower;gras=grass;bos=forest;berg=mountain;rivier=river;meer=lake;zee=sea;strand=beach;zon=sun;maan=moon;ster=star;wolk=cloud;regen=rain;sneeuw=snow;wind=wind;onweer=thunderstorm;hemel=sky;hoofd=head;haar=hair;oog=eye;oor=ear;neus=nose;mond=mouth;tand=tooth;hand=hand;vinger=finger;been=leg;voet=foot;knie=knee;rug=back;buik=stomach;hart=heart;moeder=mother;vader=father;zus=sister;broer=brother;oma=grandmother;opa=grandfather;oom=uncle;tante=aunt;kind=child;vriend=friend;dag=day;week=week;maand=month;jaar=year;vandaag=today;morgen=tomorrow;gisteren=yesterday;nu=now;altijd=always;nooit=never;soms=sometimes;vaak=often;groot=big;klein=small;snel=fast;langzaam=slow;oud=old;jong=young;nieuw=new;mooi=beautiful;lelijk=ugly;blij=happy;verdrietig=sad;boos=angry;moe=tired;bang=afraid;sterk=strong;koud=cold;heet=hot;lang=long;kort=short;hoog=high;laag=low;goed=good;slecht=bad;makkelijk=easy;moeilijk=difficult;lopen=walk;rennen=run;springen=jump;zwemmen=swim;eten=eat;drinken=drink;slapen=sleep;lezen=read;schrijven=write;praten=talk;luisteren=listen;kijken=look;spelen=play;werken=work;helpen=help;zingen=sing;dansen=dance;lachen=laugh;huilen=cry;vragen=ask;antwoorden=answer;kopen=buy;betalen=pay;wachten=wait;vinden=find;geven=give;nemen=take;komen=come;gaan=go;maken=make;rood=red;blauw=blue;groen=green;geel=yellow;zwart=black;wit=white;bruin=brown;paars=purple;oranje=orange;roze=pink;grijs=grey;winkel=shop;straat=street;stad=city;dorp=village;brug=bridge;ziekenhuis=hospital;station=station;vliegtuig=plane;schip=ship;fiets=bike;sleutel=key;tas=bag;jas=coat;schoen=shoe;hoed=hat;bril=glasses;klok=clock;geld=money;cadeau=present;feest=party;spel=game;lied=song;verhaal=story;vraag=question;antwoord=answer;werk=job;dokter=doctor;boer=farmer;bakker=baker;agent=police officer;brandweerman=fireman`.split(';').forEach(s=>{const [n,e]=s.split('=');if(!have.has(n)){have.add(n);C.engels.push([n,e])}});
/* ---------- plannen ---------- */
C.plannen.push(...[
['Je hebt volgende week een toets en een spreekbeurt. Wat doe je eerst?',['Opschrijven wanneer allebei zijn en een planning maken','Alleen voor de toets leren, de spreekbeurt komt wel','Beginnen op de avond ervoor','Wachten tot de juf het nog een keer zegt'],'Eerst alles opschrijven met de datum, dan kun je de dagen verdelen.',2],
['Je moet een boekverslag maken voor over twee weken. Hoe pak je het slim aan?',['Het opdelen in stukjes: lezen, aantekeningen, schrijven, nakijken','Alles in het weekend ervoor doen','Eerst gamen en later beginnen','Het boek pas op de laatste dag lezen'],'Een grote taak in kleine stappen geeft rust. Elke stap krijgt een dag.',2],
['Je kunt je huiswerk niet vinden. Wat is het slimst om te doen?',['Een vaste plek voor je schoolspullen maken','Elke dag in een andere tas zoeken','Het huiswerk onthouden zonder op te schrijven','Het huiswerk laten zitten'],'Een vaste plek en een agenda voorkomen dat je dingen kwijtraakt.',1],
['Je hebt veel huiswerk en je bent moe. Wat is een goed plan?',['Beginnen met het moeilijkste, dan een korte pauze','Alles uitstellen tot morgenochtend','Alleen de leuke opdrachten doen','De hele avond zonder pauze doorwerken'],'Als je het moeilijkste eerst doet, heb je daarna nog energie voor het makkelijke werk.',2],
['Waarom is een agenda handig?',['Je ziet in één oogopslag wat je wanneer moet doen','Je hoeft dan niets meer te onthouden en niets te doen','Je leraar kan je dan nakijken','Hij maakt je huiswerk korter'],'Een agenda helpt je om niets te vergeten en dingen op tijd te beginnen.',1],
['Je telefoon piept steeds terwijl je leert. Wat helpt?',['Je telefoon in een andere kamer leggen','Hem naast je boek leggen en soms kijken','Alle meldingen hard zetten','Leren met de tv aan'],'Zonder afleiding leer je sneller en onthoud je meer.',1],
['Je weet niet hoelang een opdracht duurt. Wat doe je?',['Een schatting maken en later kijken of het klopte','Er niet aan beginnen','Het aan een vriend laten doen','Altijd precies een uur nemen'],'Door te schatten en te controleren leer je steeds beter plannen.',3],
['Een groepsopdracht moet vrijdag klaar zijn. Wat is slim?',['Samen afspreken wie wat doet en wanneer','Wachten tot iemand begint','Alles zelf doen zonder te vertellen','Pas donderdag bellen'],'Duidelijke afspraken over wie wat doet en wanneer voorkomen ruzie en stress.',2],
['Je hebt een dag vrij en een proefwerk na het weekend. Hoe verdeel je het leren?',['Een beetje per dag, met herhaling op de laatste dag','Alles op de laatste dag','Niets doen en hopen op geluk','Alleen de leukste hoofdstukken leren'],'Een beetje per dag en herhalen onthoud je veel beter dan alles ineens.',2],
['Wat is een deadline?',['De dag en tijd waarop iets klaar moet zijn','Een soort pauze','Een moeilijke vraag','Een map voor je huiswerk'],'Een deadline is het laatste moment waarop iets af moet zijn.',1],
['Je vergeet steeds je gymspullen. Wat is een goed idee?',['De avond ervoor je tas klaarzetten','Elke ochtend rennen om ze te zoeken','Het aan je moeder overlaten','Liever niet meegaan naar gym'],'Je tas de avond ervoor inpakken maakt de ochtend rustig.',1],
['Je moet voor drie vakken leren. Wat is een slim begin?',['Een lijstje maken en kijken wat het eerst moet','Beginnen met het vak dat je het leukst vindt en de rest laten','Alles door elkaar leren','Wachten tot het weekend'],'Eerst een overzicht en dan kiezen wat het eerst moet, geeft houvast.',2],
['Waarom is een pauze tijdens het leren goed?',['Je hersenen kunnen dan rusten en je onthoudt meer','Je leert er sneller door dan zonder pauze, ook als hij lang duurt','Dan hoef je minder te leren','Pauzes zijn alleen voor jonge kinderen'],'Korte pauzes helpen je om langer geconcentreerd te blijven.',1],
['Wat is een goede manier om een toets te oefenen?',['Jezelf overhoren zonder in het boek te kijken','Het boek drie keer lezen en niets doen','Alleen de plaatjes bekijken','De samenvatting van iemand anders lezen'],'Jezelf overhoren laat zien wat je al weet en wat nog niet.',2],
['Je merkt dat een onderwerp moeilijk is. Wat doe je?',['Hulp vragen en er extra tijd voor inplannen','Het overslaan','Hopen dat het niet komt','Het aan iemand anders laten doen'],'Hulp vragen en meer tijd nemen is slim, zo wordt het onderwerp makkelijker.',2],
['Wat moet je doen als je vergeten bent een opdracht te maken?',['Het eerlijk zeggen en afspreken wanneer je hem inlevert','Zeggen dat je ziek was','Hem snel afschrijven','Doen alsof er niets aan de hand is'],'Eerlijk zijn en een nieuwe afspraak maken helpt je het beste verder.',2],
['Wat is het voordeel van een planning op papier?',['Je ziet wat je al gedaan hebt en wat nog komt','Je hoeft hem niet meer te lezen','Je leraar maakt hem voor je','Het kost geen tijd om te maken'],'Een planning geeft overzicht en motiveert, want je kunt dingen afvinken.',1],
['Je wilt twee dingen tegelijk doen: leren en sporten. Wat is slim?',['Een tijd kiezen voor allebei en dat opschrijven','Alleen sporten, leren komt later','Alleen leren en nooit sporten','Het laten gebeuren'],'Door voor allebei een tijd te kiezen, past alles in je week.',2],
['Wat doe je als je planning niet lukt?',['Kijken wat misging en de planning aanpassen','Stoppen met plannen','Het volgende keer weer net zo doen','Een ander de schuld geven'],'Een planning mag je bijstellen. Je leert er juist van.',3],
['Wat betekent "prioriteit"?',['Wat het belangrijkst is en dus eerst moet','Wat je het leukst vindt','Wat het langst duurt','Wat een ander ook doet'],'Een prioriteit is iets dat voorgaat omdat het belangrijk of dringend is.',3],
['Je moet morgen een werkstuk inleveren en je moet ook nog leren. Wat is de prioriteit?',['Het werkstuk, want dat moet morgen af','Het leren, want dat is saaier','Allebei uitstellen','Eerst een spel spelen'],'Wat eerst klaar moet, doe je eerst: dat is het belangrijkste.',3],
['Je wilt iets nieuws leren, zoals de klok. Wat helpt het meest?',['Elke dag een paar minuten oefenen','Eén keer heel lang oefenen','Alleen kijken hoe anderen het doen','Wachten tot je het vanzelf kunt'],'Kort en vaak oefenen werkt beter dan één keer lang.',2],
['Je moet over vijf dagen drie hoofdstukken leren. Hoe verdeel je dat?',['Eén hoofdstuk per dag en daarna nog twee dagen herhalen','Alles op de laatste avond','Elke dag een hele bladzijde, maar zonder plan','Alleen het laatste hoofdstuk'],'Verdelen over de dagen en herhalen geeft de beste kans op een goed cijfer.',3],
['Wat is een goede plek om te leren?',['Een rustige plek met genoeg licht en alles bij de hand','Op de bank met de tv aan','Op de trap terwijl iedereen langsloopt','In bed met je telefoon'],'Een rustige plek zonder afleiding helpt je om te focussen.',1],
['Een vriend vraagt of je meegaat spelen, maar je hebt nog huiswerk. Wat is slim?',['Eerst je huiswerk doen en daarna spelen','Meteen gaan en het huiswerk vergeten','Je huiswerk laten maken door iemand anders','Zeggen dat je geen huiswerk hebt'],'Eerst het werk afmaken. Daarna kun je zonder zorgen spelen.',1],
['Je werkt aan een grote opdracht en raakt de moed kwijt. Wat helpt?',['Een klein stukje afmaken en dat afvinken','Het hele werk weggooien','Even niets meer doen en het niet meer pakken','Wachten tot de juf het vergeet'],'Een klein stukje afmaken geeft energie om verder te gaan.',3],
['Wat is het slimst op de dag voor een toets?',['Rustig herhalen en op tijd naar bed','Heel laat nog nieuwe stof leren','Niets doen en niet eten','Tot middernacht doorwerken'],'Herhalen en genoeg slaap helpen je het meest om het te onthouden.',2],
['Wat zet je het liefst in je agenda?',['Toetsen, inleverdata en afspraken met datum','Alleen leuke dingen','Alleen wat je al onthouden hebt','Niets, het komt wel goed'],'Zet vooral op wat je niet mag vergeten, met de datum erbij.',1],
['Hoe gebruik je een weekplanner goed?',['Elke dag kijken wat je moet doen en afvinken wat klaar is','Hem een keer invullen en nooit meer bekijken','Hem alleen in het weekend gebruiken','Hem zo vol mogelijk plannen zonder pauzes'],'Elke dag kijken en afvinken houdt je planning levend.',2],
['Je merkt dat je altijd te laat begint. Wat kun je veranderen?',['Een vast moment kiezen waarop je begint met huiswerk','Nog later beginnen','Het meer uitstellen','Je huiswerk niet meer doen'],'Een vast moment helpt je gewoonte. Dan hoef je er niet steeds over na te denken.',2],
['Je moet een spreekbeurt houden. Wat is de eerste stap?',['Een onderwerp kiezen en een planning maken','Meteen op de dag zelf beginnen','Het voorlezen van het internet','Wachten tot iemand je helpt'],'Eerst een onderwerp en een planning. Daarna kun je stap voor stap werken.',2],
['Wat is de beste manier om iets te onthouden?',['Het meerdere keren herhalen, met tijd ertussen','Het één keer heel snel lezen','Alleen de titels lezen','Er een nacht niet aan denken'],'Herhalen met tijd ertussen werkt het best om iets lang te onthouden.',2]
].map(([q,o,u,l])=>['plannen',q,o,u,l]));
})();
