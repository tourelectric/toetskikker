/* Toetskikker "Vandaag": Raadsel van de dag en Kikkerkaartjes.
   Alles gratis, 1x per dag, na je eerste sprong. Geen kopen, geen online deel, je wint altijd iets. */
(function () {
  const D = document, T = () => window.TKG;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = n => Math.floor(Math.random() * n);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dayOf = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
  const today = () => dayOf(Date.now());
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FLY = '<svg class="vfly" viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="8.6" cy="9" rx="7" ry="4.4" transform="rotate(-25 8.6 9)" fill="#E9F8FF" stroke="#0E2A33" stroke-width="1.5"/><ellipse cx="19.4" cy="9" rx="7" ry="4.4" transform="rotate(25 19.4 9)" fill="#E9F8FF" stroke="#0E2A33" stroke-width="1.5"/><ellipse cx="14" cy="17" rx="4.6" ry="7" fill="#2B3A42"/></svg>';

  /* ---- kaartjes ---- */
  const RAR = { g: ['Gewoon', '#8FA3AD', 60], z: ['Zeldzaam', '#2B7DE9', 28], e: ['Episch', '#8E5CE6', 10], l: ['Legendarisch', '#F2B90F', 2] };
  const CARDS = [
    ['pet', 'Petje Pip', 'g', '#2FC468'], ['bril', 'Bril Bram', 'g', '#FF8A5B'], ['strik', 'Strik Sien', 'g', '#FF7AB8'], ['sjaal', 'Sjaal Sam', 'g', '#00B5B8'],
    ['muts', 'Muts Mo', 'g', '#8E5CE6'], ['hoed', 'Hoed Hugo', 'g', '#2FC468'], ['bloem', 'Bloem Bo', 'g', '#FF7AB8'], ['vlinder', 'Vlinder Fleur', 'g', '#00B5B8'],
    ['ster', 'Ster Stan', 'g', '#FF8A5B'], ['koptel', 'Beat Bas', 'g', '#4A5A63'],
    ['zonnebril', 'Cool Cas', 'z', '#FF8A5B'], ['kroon', 'Koning Kwak', 'z', '#2FC468'], ['cape', 'Held Hidde', 'z', '#8E5CE6'], ['sneakers', 'Snelle Sem', 'z', '#00B5B8'],
    ['skateboard', 'Skate Sky', 'z', '#FF7AB8'], ['spionbril', 'Agent Aad', 'z', '#4A5A63'], ['zaklamp', 'Zoek Zoë', 'z', '#2FC468'], ['verrekijker', 'Kijk Kai', 'z', '#FF8A5B'],
    ['superheld', 'Super Sev', 'e', '#00B5B8'], ['ridderhelm', 'Ridder Rens', 'e', '#4A5A63'], ['jetpack', 'Jet Jip', 'e', '#FF7AB8'], ['draak', 'Draak Dex', 'e', '#8E5CE6'],
    ['ninjaband', 'Ninja Nox', 'e', '#4A5A63'], ['robotpak', 'Robo Rik', 'e', '#00B5B8'],
    ['galaxy', 'Galaxy Gijs', 'l', '#8E5CE6'], ['vuurkroon', 'Vuur Vik', 'l', '#FF8A5B'], ['diamantkroon', 'Diamant Dio', 'l', '#00B5B8'], ['regenboog', 'Regenboog Rosa', 'l', '#C7A400']
  ].map(([id, naam, r, c]) => ({ id, naam, r, c }));
  const cardOf = id => CARDS.find(c => c.id === id);
  function drawCard(p) {
    const col = p.kk || (p.kk = {});
    let x = rnd(100), r = 'g', acc = 0;
    for (const k of ['g', 'z', 'e', 'l']) { acc += RAR[k][2]; if (x < acc) { r = k; break; } }
    const pool = CARDS.filter(c => c.r === r), fresh = pool.filter(c => !col[c.id]);
    const c = (fresh.length && rnd(10) < 7) ? fresh[rnd(fresh.length)] : pool[rnd(pool.length)];
    const nieuw = !col[c.id]; col[c.id] = (col[c.id] || 0) + 1;
    return { c, nieuw };
  }
  const cardHTML = (c, size, own, n) => own === false
    ? `<div class="vcard lock" aria-label="Nog niet gevonden"><div class="vcf"><b>?</b></div><span>Nog niet</span></div>`
    : `<div class="vcard r-${c.r}"><div class="vhd"><em>#${String(CARDS.indexOf(c) + 1).padStart(2, '0')}</em><u style="color:${RAR[c.r][1]}">${'★'.repeat('gzel'.indexOf(c.r) + 1)}</u></div>${n > 1 ? `<i class="vx2">×${n}</i>` : ''}<div class="vcf">${T().frog(c.c, size || 84, 'blij', c.id + '+nohat')}</div><b>${esc(c.naam)}</b><span style="color:${RAR[c.r][1]}">${RAR[c.r][0]}</span></div>`;

  /* ---- raadsels: [categorie, niveau, vraag, goed, [fout, fout], uitleg]. Niveau 1 = ook groep 6, niveau 2 = lastiger ---- */
  const Q = [
    ['Natuur', 1, 'Hoeveel poten heeft een spin?', '8', ['6', '10'], 'Een spin heeft 8 poten. Insecten hebben er 6, dus een spin is geen insect.'],
    ['Natuur', 1, 'Welke planeet staat het dichtst bij de zon?', 'Mercurius', ['Venus', 'Mars'], 'Mercurius is de kleinste planeet en staat het dichtst bij de zon.'],
    ['Natuur', 1, 'Hoe heet een jonge kikker?', 'Een dikkopje', ['Een kuiken', 'Een veulen'], 'Een dikkopje heeft een staart en kieuwen. Later krijgt het poten en wordt het een kikker.'],
    ['Natuur', 1, 'Waar maakt een bij honing van?', 'Nectar', ['Bladeren', 'Water'], 'Bijen halen nectar uit bloemen en maken daar in de kast honing van.'],
    ['Natuur', 1, 'Welke vogel kan niet vliegen?', 'De struisvogel', ['De merel', 'De zwaluw'], 'De struisvogel is de grootste vogel. Hij kan niet vliegen, maar wel heel hard rennen.'],
    ['Natuur', 1, 'Welk gas hebben mensen nodig om te ademen?', 'Zuurstof', ['Stikstof', 'Koolstofdioxide'], 'Wij ademen zuurstof in. Planten doen het andersom: zij nemen koolstofdioxide op en geven zuurstof af.'],
    ['Natuur', 1, 'Wat is het grootste dier ter wereld?', 'De blauwe vinvis', ['De olifant', 'De haai'], 'Een blauwe vinvis wordt zo\'n 30 meter lang. Dat is langer dan twee bussen achter elkaar.'],
    ['Natuur', 1, 'Welk landdier is het snelst?', 'De jachtluipaard', ['De leeuw', 'Het paard'], 'Een jachtluipaard haalt in een korte sprint meer dan 100 kilometer per uur.'],
    ['Natuur', 1, 'Wat gebeurt er als water gaat verdampen?', 'Het wordt een gas', ['Het wordt ijs', 'Het verdwijnt echt'], 'Verdampt water is waterdamp. Het is nog steeds water, maar je kunt het niet zien.'],
    ['Natuur', 1, 'Welke kleur krijg je als je blauw en geel mengt?', 'Groen', ['Oranje', 'Paars'], 'Blauw en geel geeft groen. Rood en geel geeft oranje.'],
    ['Nederland', 1, 'Hoeveel provincies heeft Nederland?', '12', ['10', '14'], 'Nederland heeft 12 provincies. Flevoland is de jongste.'],
    ['Nederland', 1, 'Wat is de hoogste berg van Nederland?', 'De Vaalserberg', ['De Utrechtse Heuvelrug', 'De Hondsrug'], 'De Vaalserberg in Limburg is 322 meter hoog.'],
    ['Nederland', 1, 'Welke rivier stroomt door Maastricht?', 'De Maas', ['De Rijn', 'De IJssel'], 'De Maas stroomt door Maastricht. De stad heeft zijn naam van die rivier.'],
    ['Wereld', 1, 'Wat is de hoofdstad van België?', 'Brussel', ['Antwerpen', 'Gent'], 'Brussel is de hoofdstad van België. Ook de Europese Unie vergadert er.'],
    ['Wereld', 1, 'Wat is de hoofdstad van Duitsland?', 'Berlijn', ['München', 'Hamburg'], 'Berlijn is de hoofdstad en de grootste stad van Duitsland.'],
    ['Wereld', 1, 'Hoeveel dagen heeft een schrikkeljaar?', '366', ['364', '365'], 'Om de vier jaar is er een extra dag: 29 februari.'],
    ['Rekenen', 1, 'Hoeveel is 7 × 8?', '56', ['54', '63'], '7 × 8 = 56. Ezelsbruggetje: 5, 6, 7, 8 (56 = 7 × 8).'],
    ['Rekenen', 1, 'Hoeveel minuten zijn 2 uur?', '120', ['100', '200'], '2 × 60 minuten = 120 minuten.'],
    ['Rekenen', 1, 'Welke breuk is gelijk aan 0,5?', '1/2', ['1/5', '2/5'], '0,5 is de helft, dus 1/2.'],
    ['Rekenen', 1, 'Hoeveel graden is een rechte hoek?', '90', ['45', '180'], 'Een rechte hoek is 90 graden. 180 graden is een rechte lijn.'],
    ['Rekenen', 1, 'Hoeveel hoeken heeft een kubus?', '8', ['6', '12'], 'Een kubus heeft 8 hoeken, 12 ribben en 6 vlakken.'],
    ['Rekenen', 1, 'Hoeveel is 25% van 80?', '20', ['25', '40'], '25 procent is een kwart. Een kwart van 80 is 20.'],
    ['Taal', 1, 'Welke zin is goed geschreven?', 'Hij vindt het leuk.', ['Hij vind het leuk.', 'Hij vint het leuk.'], 'Bij hij, zij en het komt er een t achter de stam: ik vind, hij vindt.'],
    ['Taal', 1, 'Welke zin is goed geschreven?', 'Ik word later piloot.', ['Ik wordt later piloot.', 'Ik wort later piloot.'], 'Bij ik blijft het de stam: ik word. Bij hij is het: hij wordt.'],
    ['Taal', 1, 'Welk woord is een zelfstandig naamwoord?', 'Tafel', ['Rennen', 'Snel'], 'Een zelfstandig naamwoord is een ding, dier, mens of plek. Je kunt er "de" of "het" voor zetten.'],
    ['Taal', 1, 'Wat is het tegenovergestelde van duur?', 'Goedkoop', ['Zwaar', 'Nieuw'], 'Duur en goedkoop zijn tegenstellingen.'],
    ['Taal', 1, 'Hoeveel lettergrepen heeft het woord olifant?', '3', ['2', '4'], 'O-li-fant: drie lettergrepen. Klap maar mee!'],
    ['Natuur', 2, 'Hoeveel botten heeft een volwassene ongeveer?', '206', ['106', '306'], 'Een baby heeft er ongeveer 300. Later groeien sommige botten aan elkaar vast.'],
    ['Natuur', 2, 'Hoeveel hartjes heeft een octopus?', '3', ['1', '8'], 'Een octopus heeft drie harten. Twee pompen het bloed langs de kieuwen, een pompt het door het lijf.'],
    ['Natuur', 2, 'Hoe lang doet zonlicht erover om bij de aarde te komen?', 'Ongeveer 8 minuten', ['Ongeveer 8 seconden', 'Ongeveer 8 uur'], 'Het zonlicht dat je nu ziet, is ruim 8 minuten geleden vertrokken.'],
    ['Natuur', 2, 'Hoeveel van de aarde is bedekt met water?', 'Ongeveer driekwart', ['Ongeveer de helft', 'Ongeveer een kwart'], 'Zo\'n 70 procent van de aarde is water. Daarom heet ze de blauwe planeet.'],
    ['Natuur', 2, 'Wat is de grootste planeet van ons zonnestelsel?', 'Jupiter', ['Saturnus', 'Aarde'], 'Jupiter is zo groot dat er meer dan 1000 aardes in passen.'],
    ['Natuur', 2, 'Waarom is het zomer en winter op aarde?', 'De aardas staat schuin', ['De aarde is in de zomer dichter bij de zon', 'De zon wordt in de zomer heter'], 'Door de schuine stand krijgt de ene helft in de zomer meer zonlicht. In januari is de aarde zelfs het dichtst bij de zon.'],
    ['Wereld', 2, 'Wat is het grootste land van de wereld?', 'Rusland', ['Canada', 'China'], 'Rusland is bijna twee keer zo groot als Canada.'],
    ['Nederland', 2, 'Wat is het grootste meer van Nederland?', 'Het IJsselmeer', ['De Loosdrechtse Plassen', 'Het Veluwemeer'], 'Het IJsselmeer ontstond toen de Afsluitdijk in 1932 klaar was.'],
    ['Rekenen', 2, 'Welk getal is een priemgetal?', '17', ['9', '15'], '17 kun je alleen delen door 1 en door zichzelf. 9 en 15 kun je door 3 delen.'],
    ['Rekenen', 2, 'Hoeveel is 3/4 van 20?', '15', ['12', '16'], 'Een kwart van 20 is 5. Drie kwart is 3 × 5 = 15.'],
    ['Rekenen', 2, 'Welke breuk is het grootst?', '3/5', ['1/2', '2/5'], '3/5 is 0,6. 1/2 is 0,5 en 2/5 is 0,4.'],
    ['Rekenen', 2, 'Een trein vertrekt om 14.45 uur en rijdt 50 minuten. Hoe laat komt hij aan?', '15.35 uur', ['15.25 uur', '15.45 uur'], '14.45 plus 15 minuten is 15.00. Dan nog 35 minuten erbij: 15.35 uur.'],
    ['Rekenen', 2, 'Wat is de omtrek van een vierkant met zijden van 6 cm?', '24 cm', ['12 cm', '36 cm'], '4 × 6 = 24 cm. Dat is de omtrek. De oppervlakte is 36 cm².'],
    ['Rekenen', 2, 'Welke breuk hoort bij 0,75?', '3/4', ['1/4', '3/5'], '0,75 is driekwart, dus 3/4.'],
    ['Taal', 2, 'Wat is de stam van het werkwoord lopen?', 'Loop', ['Lopen', 'Lopt'], 'De stam is het werkwoord bij ik: ik loop. Daar maak je hij loopt en wij lopen van.'],
    ["Natuur", 1, "Hoeveel poten heeft een insect?", "6", ["4", "8"], "Insecten, zoals mieren en kevers, hebben 6 poten."],
    ["Natuur", 1, "Wat eet een panda vooral?", "Bamboe", ["Vis", "Gras"], "Een reuzenpanda eet bijna de hele dag bamboe."],
    ["Natuur", 1, "Welk dier houdt een winterslaap?", "De egel", ["De mus", "De koe"], "Een egel slaapt in de winter in een warm nest van bladeren."],
    ["Natuur", 1, "Hoe heet een jong paard?", "Een veulen", ["Een kalf", "Een lam"], "Een jong paard is een veulen. Een jonge koe is een kalf."],
    ["Natuur", 1, "Hoe heet een jonge koe?", "Een kalf", ["Een veulen", "Een big"], "Een jonge koe heet een kalf. Een jong varken is een big."],
    ["Natuur", 1, "Waarmee ademt een vis?", "Met kieuwen", ["Met longen", "Met zijn vinnen"], "Een vis haalt zuurstof uit het water met zijn kieuwen."],
    ["Natuur", 1, "Welk orgaan pompt je bloed door je lichaam?", "Het hart", ["De longen", "De maag"], "Je hart is een spier die de hele dag bloed rondpompt."],
    ["Natuur", 1, "Wat maakt een rups voordat hij een vlinder wordt?", "Een pop", ["Een nest", "Een ei"], "In de pop verandert de rups langzaam in een vlinder."],
    ["Natuur", 1, "Welke planeet wordt de rode planeet genoemd?", "Mars", ["Venus", "Jupiter"], "Mars ziet er rood uit door roestig stof op de grond."],
    ["Natuur", 1, "Hoeveel planeten draaien om onze zon?", "8", ["7", "9"], "Er zijn 8 planeten. Pluto telt sinds 2006 als dwergplaneet."],
    ["Natuur", 1, "Wat is de zon?", "Een ster", ["Een planeet", "Een maan"], "De zon is een ster, net als de sterren die je 's nachts ziet. Hij staat alleen veel dichterbij."],
    ["Natuur", 1, "Welk dier is een zoogdier?", "De walvis", ["De haai", "De zalm"], "Een walvis ademt met longen en geeft zijn jong melk. Daarom is hij een zoogdier."],
    ["Natuur", 1, "Hoe noem je een dier dat alleen planten eet?", "Een planteneter", ["Een vleeseter", "Een alleseter"], "Koeien en konijnen zijn planteneters."],
    ["Natuur", 1, "Hoeveel ogen heeft een spin meestal?", "8", ["2", "6"], "De meeste spinnen hebben 8 ogen, maar zien er toch niet zo scherp mee."],
    ["Natuur", 1, "Wat gebeurt er met water bij 0 °C?", "Het bevriest", ["Het kookt", "Het verdampt"], "Bij 0 °C wordt water ijs. Bij 100 °C kookt het."],
    ["Natuur", 1, "Welk seizoen komt na de zomer?", "De herfst", ["De lente", "De winter"], "Na de zomer komt de herfst. Dan vallen de bladeren van de bomen."],
    ["Natuur", 1, "Wat heeft een plant nodig om te groeien?", "Water en licht", ["Alleen zand", "Alleen wind"], "Planten hebben water, licht en lucht nodig."],
    ["Natuur", 2, "Welk zoogdier kan echt vliegen?", "De vleermuis", ["De pinguïn", "De kangoeroe"], "De vleermuis is het enige zoogdier dat echt kan vliegen."],
    ["Natuur", 2, "Welk zoogdier legt eieren?", "Het vogelbekdier", ["De dolfijn", "De vleermuis"], "Het vogelbekdier uit Australië is een zoogdier dat eieren legt."],
    ["Natuur", 2, "Hoe heet de laag lucht om de aarde heen?", "De atmosfeer", ["De horizon", "De evenaar"], "De atmosfeer beschermt de aarde en bevat de lucht die we inademen."],
    ["Natuur", 2, "Wat doet een plant bij fotosynthese?", "Voedsel maken met zonlicht", ["Slapen in de winter", "Water laten bevriezen"], "Met zonlicht, water en koolstofdioxide maakt een plant suiker. Daarbij komt zuurstof vrij."],
    ["Natuur", 2, "Welk deel van een plant neemt water op uit de grond?", "De wortels", ["De bladeren", "De bloemen"], "De wortels zuigen water en voedingsstoffen op."],
    ["Natuur", 2, "Wat is het grootste orgaan van je lichaam?", "De huid", ["Het hart", "De hersenen"], "Je huid bedekt je hele lichaam. Daarmee is het je grootste orgaan."],
    ["Natuur", 2, "Hoe lang doet de aarde erover om één keer om de zon te draaien?", "Een jaar", ["Een dag", "Een maand"], "In ongeveer 365 dagen draait de aarde één keer om de zon."],
    ["Natuur", 2, "Hoe lang doet de aarde erover om één keer om haar eigen as te draaien?", "Ongeveer 24 uur", ["Een week", "Een jaar"], "Door dat draaien heb je dag en nacht."],
    ["Natuur", 2, "Wat is een amfibie?", "Een dier dat in het water en op het land leeft", ["Een vis met poten", "Een vogel die zwemt"], "Kikkers en salamanders zijn amfibieën. Als jong leven ze in het water."],
    ["Natuur", 2, "Hoeveel kamers heeft het hart van een mens?", "4", ["2", "3"], "Het hart heeft twee boezems en twee kamers. Samen zijn dat vier ruimtes."],
    ["Natuur", 2, "Waarom zie je de bliksem eerder dan je de donder hoort?", "Licht gaat sneller dan geluid", ["Geluid gaat sneller dan licht", "De donder komt van verder weg"], "Licht is bijna meteen bij je. Geluid doet ongeveer 3 seconden over een kilometer."],
    ["Natuur", 2, "Wat adem je uit dat planten weer gebruiken?", "Koolstofdioxide", ["Zuurstof", "Helium"], "Jij ademt koolstofdioxide uit. Planten nemen dat op en maken er zuurstof van."],
    ["Nederland", 1, "Wat is de hoofdstad van Nederland?", "Amsterdam", ["Den Haag", "Rotterdam"], "Amsterdam is de hoofdstad. De regering zit in Den Haag."],
    ["Nederland", 1, "In welke stad werken de regering en de Tweede Kamer?", "Den Haag", ["Amsterdam", "Utrecht"], "In Den Haag zitten de regering en het parlement."],
    ["Nederland", 1, "Welke kleuren heeft de Nederlandse vlag?", "Rood, wit en blauw", ["Rood, wit en geel", "Oranje, wit en groen"], "De vlag heeft drie banen: rood, wit en blauw."],
    ["Nederland", 1, "Op welke dag is Koningsdag?", "27 april", ["5 mei", "30 april"], "Koningsdag is op 27 april, de verjaardag van koning Willem-Alexander. Valt die op zondag, dan is het een dag eerder."],
    ["Nederland", 1, "Wat vieren we op 5 mei?", "Bevrijdingsdag", ["Koningsdag", "Sinterklaas"], "Op 5 mei vieren we dat Nederland in 1945 weer vrij werd. Op 4 mei herdenken we de doden."],
    ["Nederland", 1, "In welke provincie ligt Maastricht?", "Limburg", ["Noord-Brabant", "Gelderland"], "Maastricht is de hoofdstad van de provincie Limburg."],
    ["Nederland", 1, "Welke Nederlandse stad heeft de grootste haven van Europa?", "Rotterdam", ["Amsterdam", "Groningen"], "De haven van Rotterdam is de grootste van Europa."],
    ["Nederland", 1, "Wat is een polder?", "Land dat lager ligt dan het water eromheen", ["Een hoge heuvel van zand", "Een soort bos"], "Een polder is drooggemaakt land met dijken eromheen. Het water wordt weggepompt."],
    ["Nederland", 1, "Welke zee ligt aan de westkust van Nederland?", "De Noordzee", ["De Oostzee", "De Middellandse Zee"], "Langs onze westkust ligt de Noordzee, met lange zandstranden."],
    ["Nederland", 1, "Wat is de hoofdstad van de provincie Friesland?", "Leeuwarden", ["Sneek", "Groningen"], "Leeuwarden is de hoofdstad van Friesland."],
    ["Nederland", 1, "Hoe heten de eilanden in het noorden van Nederland?", "De Waddeneilanden", ["De Canarische Eilanden", "De Kanaaleilanden"], "Texel, Vlieland, Terschelling, Ameland en Schiermonnikoog zijn Waddeneilanden."],
    ["Nederland", 2, "Wie wordt de Vader des Vaderlands genoemd?", "Willem van Oranje", ["Michiel de Ruyter", "Rembrandt"], "Willem van Oranje leidde de opstand tegen Spanje in de zestiende eeuw."],
    ["Nederland", 2, "Wie schilderde De Nachtwacht?", "Rembrandt", ["Vincent van Gogh", "Johannes Vermeer"], "Rembrandt schilderde De Nachtwacht in 1642. Het hangt in het Rijksmuseum."],
    ["Nederland", 2, "Welke dijk scheidt het IJsselmeer van de Waddenzee?", "De Afsluitdijk", ["De Deltawerken", "De Hondsbossche Zeewering"], "De Afsluitdijk is in 1932 klaar gekomen en is ruim 30 kilometer lang."],
    ["Nederland", 2, "Welke provincie is het jongst?", "Flevoland", ["Zeeland", "Drenthe"], "Flevoland is grotendeels drooggemaakt land en werd in 1986 een provincie."],
    ["Nederland", 2, "Waarom zijn de Deltawerken gebouwd?", "Om Zeeland en Zuid-Holland te beschermen tegen de zee", ["Om stroom te maken", "Om nieuwe havens te bouwen"], "Na de grote overstroming van 1953 zijn de Deltawerken gebouwd."],
    ["Nederland", 2, "Wie schreef een beroemd dagboek in het Achterhuis?", "Anne Frank", ["Annie M.G. Schmidt", "Astrid Lindgren"], "Anne Frank zat in de oorlog ondergedoken in Amsterdam en hield een dagboek bij."],
    ["Nederland", 2, "Hoeveel mensen wonen er ongeveer in Nederland?", "Ongeveer 18 miljoen", ["Ongeveer 8 miljoen", "Ongeveer 50 miljoen"], "Nederland heeft ongeveer 18 miljoen inwoners."],
    ["Wereld", 1, "Wat is de hoofdstad van Frankrijk?", "Parijs", ["Lyon", "Marseille"], "Parijs is de hoofdstad van Frankrijk. Daar staat de Eiffeltoren."],
    ["Wereld", 1, "Wat is de hoofdstad van Spanje?", "Madrid", ["Barcelona", "Sevilla"], "Madrid ligt midden in Spanje en is de hoofdstad."],
    ["Wereld", 1, "Wat is het grootste werelddeel?", "Azië", ["Afrika", "Europa"], "Azië is het grootste werelddeel. Er wonen ook de meeste mensen."],
    ["Wereld", 1, "In welk werelddeel ligt Egypte?", "Afrika", ["Azië", "Europa"], "Egypte ligt in het noordoosten van Afrika."],
    ["Wereld", 1, "Wat is de grootste oceaan?", "De Grote Oceaan", ["De Atlantische Oceaan", "De Indische Oceaan"], "De Grote Oceaan, ook Stille Oceaan genoemd, is de grootste en diepste oceaan."],
    ["Wereld", 1, "Welk land lijkt op de kaart op een laars?", "Italië", ["Spanje", "Griekenland"], "Italië heeft de vorm van een laars die in de Middellandse Zee steekt."],
    ["Wereld", 1, "Wat is de hoogste berg ter wereld?", "De Mount Everest", ["De Mont Blanc", "De Kilimanjaro"], "De Mount Everest is ongeveer 8849 meter hoog."],
    ["Wereld", 1, "In welk land staan de piramides van Gizeh?", "Egypte", ["Mexico", "Peru"], "De piramides van Gizeh zijn meer dan 4000 jaar geleden gebouwd."],
    ["Wereld", 1, "Welk geld gebruiken ze in Duitsland?", "De euro", ["De dollar", "Het pond"], "Duitsland gebruikt de euro, net als Nederland en België."],
    ["Wereld", 1, "In welk land ligt de stad New York?", "De Verenigde Staten", ["Canada", "Engeland"], "New York ligt aan de oostkust van de Verenigde Staten."],
    ["Wereld", 2, "Welke taal spreken de meeste mensen in Brazilië?", "Portugees", ["Spaans", "Engels"], "Brazilië was vroeger een kolonie van Portugal. Daarom spreken ze er Portugees."],
    ["Wereld", 2, "Wat is de grootste hete woestijn ter wereld?", "De Sahara", ["De Gobi", "De Kalahari"], "De Sahara in Noord-Afrika is bijna zo groot als de Verenigde Staten."],
    ["Wereld", 2, "Hoe heet de denkbeeldige lijn die de aarde in een noord- en zuidhelft verdeelt?", "De evenaar", ["De nulmeridiaan", "De datumgrens"], "Rond de evenaar is het het hele jaar warm."],
    ["Wereld", 2, "Welk land heeft de meeste inwoners?", "India", ["China", "De Verenigde Staten"], "Sinds 2023 heeft India meer inwoners dan China."],
    ["Wereld", 2, "Wat is de hoofdstad van Japan?", "Tokio", ["Osaka", "Peking"], "Tokio is de hoofdstad van Japan. Peking is de hoofdstad van China."],
    ["Wereld", 2, "Wat is de langste rivier van Afrika?", "De Nijl", ["De Kongo", "De Niger"], "De Nijl stroomt door onder andere Egypte en is meer dan 6500 kilometer lang."],
    ["Wereld", 2, "Wat is het koudste werelddeel?", "Antarctica", ["Azië", "Europa"], "Antarctica ligt rond de zuidpool en is bijna helemaal bedekt met ijs."],
    ["Rekenen", 1, "Hoeveel is 9 × 6?", "54", ["56", "45"], "9 × 6 = 54. Tip: 10 × 6 = 60, min 6 = 54."],
    ["Rekenen", 1, "Hoeveel centimeter is 1 meter?", "100", ["10", "1000"], "1 meter is 100 centimeter."],
    ["Rekenen", 1, "Hoeveel minuten is een kwartier?", "15", ["25", "30"], "Een uur is 60 minuten. Een kwart daarvan is 15 minuten."],
    ["Rekenen", 1, "Hoeveel is de helft van 150?", "75", ["65", "70"], "De helft van 100 is 50 en de helft van 50 is 25. Samen 75."],
    ["Rekenen", 1, "Hoeveel zijden heeft een zeshoek?", "6", ["5", "8"], "Een zeshoek heeft 6 zijden en 6 hoeken."],
    ["Rekenen", 1, "Hoeveel dagen heeft februari in een gewoon jaar?", "28", ["29", "30"], "Februari heeft 28 dagen. In een schrikkeljaar zijn het er 29."],
    ["Rekenen", 1, "Hoeveel is 100 - 37?", "63", ["73", "67"], "100 - 30 = 70. 70 - 7 = 63."],
    ["Rekenen", 1, "Hoeveel gram is 1 kilo?", "1000", ["100", "10"], "1 kilogram is 1000 gram."],
    ["Rekenen", 1, "Wat is het dubbele van 45?", "90", ["80", "85"], "45 + 45 = 90."],
    ["Rekenen", 1, "Hoeveel is 6 × 7?", "42", ["36", "48"], "6 × 7 = 42."],
    ["Rekenen", 2, "Hoeveel is 15% van 200?", "30", ["15", "20"], "10% van 200 is 20, 5% is 10. Samen 30."],
    ["Rekenen", 2, "Hoeveel procent is 0,25?", "25%", ["2,5%", "0,25%"], "0,25 is 25 honderdste, dus 25%."],
    ["Rekenen", 2, "Hoeveel is 12 × 12?", "144", ["124", "142"], "12 × 12 = 144."],
    ["Rekenen", 2, "Een fiets kost €200. Je krijgt 10% korting. Wat betaal je?", "€180", ["€190", "€100"], "10% van €200 is €20. €200 - €20 = €180."],
    ["Rekenen", 2, "Hoeveel seconden zitten er in een uur?", "3600", ["360", "600"], "60 minuten × 60 seconden = 3600 seconden."],
    ["Rekenen", 2, "Wat is het gemiddelde van 4, 6 en 8?", "6", ["5", "18"], "4 + 6 + 8 = 18. 18 : 3 = 6."],
    ["Rekenen", 2, "Hoeveel is 2/3 van 30?", "20", ["10", "15"], "1/3 van 30 is 10. 2/3 is 2 × 10 = 20."],
    ["Rekenen", 2, "Wat is de oppervlakte van een rechthoek van 7 bij 5 meter?", "35 m²", ["24 m²", "12 m²"], "Oppervlakte is lengte keer breedte: 7 × 5 = 35 m²."],
    ["Rekenen", 2, "Rond 3456 af op honderdtallen.", "3500", ["3400", "3460"], "Kijk naar het tientallen-cijfer: 5. Dan rond je naar boven af: 3500."],
    ["Rekenen", 2, "Hoeveel is -3 + 8?", "5", ["-5", "11"], "Vanaf -3 ga je 8 stappen omhoog: -2, -1, 0, 1, 2, 3, 4, 5."],
    ["Rekenen", 2, "Hoeveel is 1,5 + 2,75?", "4,25", ["3,25", "4,8"], "1,5 + 2,75 = 4,25. Zet de komma's onder elkaar."],
    ["Taal", 1, "Wat is het meervoud van kind?", "Kinderen", ["Kinds", "Kinden"], "Eén kind, twee kinderen."],
    ["Taal", 1, "Wat is het verkleinwoord van boom?", "Boompje", ["Boomtje", "Boometje"], "Na een m komt -pje: boompje."],
    ["Taal", 1, "Welk woord rijmt op muis?", "Huis", ["Muur", "Mus"], "Muis en huis eindigen allebei op -uis."],
    ["Taal", 1, "Wat is het tegenovergestelde van hoog?", "Laag", ["Groot", "Lang"], "Hoog en laag zijn tegenovergestelden."],
    ["Taal", 1, "Welk woord is een werkwoord?", "Springen", ["Tafel", "Mooi"], "Een werkwoord zegt wat iemand doet: springen."],
    ["Taal", 1, "Hoeveel lettergrepen heeft het woord pannenkoek?", "3", ["2", "4"], "Pan-nen-koek: drie lettergrepen."],
    ["Taal", 1, "Welk woord betekent ongeveer hetzelfde als blij?", "Vrolijk", ["Boos", "Moe"], "Blij en vrolijk betekenen bijna hetzelfde."],
    ["Taal", 1, "Hoeveel letters heeft ons alfabet?", "26", ["24", "28"], "Het alfabet heeft 26 letters, van a tot z."],
    ["Taal", 1, "Welk woord is een bijvoeglijk naamwoord?", "Groen", ["Lopen", "Fiets"], "Een bijvoeglijk naamwoord zegt iets over een ding: een groene fiets."],
    ["Taal", 1, "Welk woord is goed geschreven?", "Fiets", ["Feits", "Fiest"], "Fiets schrijf je met ie."],
    ["Taal", 2, "Wat is het onderwerp in de zin: De hond blaft hard?", "De hond", ["blaft", "hard"], "Wie of wat blaft? De hond. Dat is het onderwerp."],
    ["Taal", 2, "Wat is de persoonsvorm in de zin: Morgen gaan wij zwemmen?", "gaan", ["Morgen", "zwemmen"], "Maak er een vraag van: Gaan wij morgen zwemmen? Het woord vooraan is de persoonsvorm."],
    ["Taal", 2, "Wat betekent het spreekwoord Oost west, thuis best?", "Thuis is het het fijnst", ["Je moet veel reizen", "In het oosten is het mooi"], "Hoe leuk het ergens anders ook is: thuis is het het fijnst."],
    ["Taal", 2, "Wat betekent de kat uit de boom kijken?", "Eerst afwachten wat er gebeurt", ["Een kat redden", "Heel nieuwsgierig zijn"], "Je wacht eerst rustig af voor je iets doet."],
    ["Taal", 2, "Welk woord is een voorzetsel?", "Onder", ["Lopen", "Snel"], "Een voorzetsel zegt vaak waar iets is: onder de tafel."],
    ["Taal", 2, "Wat is de verleden tijd van: ik fiets?", "Ik fietste", ["Ik fietsde", "Ik fietsten"], "De s van fiets zit in 't ex-kofschip, dus -te: ik fietste."],
    ["Taal", 2, "Wat is het meervoud van foto?", "Foto's", ["Fotos", "Fotoos"], "Na een lange klank aan het eind komt een apostrof: foto's."],
    ["Taal", 2, "Wat betekent met de deur in huis vallen?", "Meteen zeggen waar het om gaat", ["Struikelen bij de voordeur", "Te laat binnenkomen"], "Je begint meteen over het belangrijkste."],
    ["Taal", 2, "In welke zin staat een bijvoeglijk naamwoord?", "De rode bal rolt weg.", ["De bal rolt weg.", "Hij rolt de bal weg."], "Rode zegt iets over de bal. Dat is een bijvoeglijk naamwoord."]
  ];
  const qOf = p => {
    const pool = Q.filter(q => (p && p.groep <= 6) ? q[1] === 1 : true);
    return pool[Math.floor(today() / 864e5) % pool.length];
  };

  /* ---- staat ---- */
  const prof = () => T() && T().P();
  const st = p => { if (!p.vd || p.vd.d !== today()) p.vd = { d: today(), rs: 0, kk: 0 }; return p.vd; };
  const sprongGedaan = p => (p.rounds || []).some(r => !r.kerst && dayOf(r.t) === today());
  const left = p => { const s = st(p); return (s.rs ? 0 : 1) + (s.kk ? 0 : 1); };
  const give = (p, n) => { p.bonus = (p.bonus || 0) + n; T().save(); };

  const css = `
.vd{position:fixed;inset:0;z-index:900;background:#0B4A57;color:#fff;display:none;flex-direction:column;font-family:Nunito,system-ui;overflow:hidden}
.vd.on{display:flex}
.vd .vtop{display:flex;align-items:center;gap:8px;padding:12px 16px;padding-top:calc(12px + env(safe-area-inset-top))}
.vd .vtop h2{font:800 22px/1.1 "Baloo 2";margin:0;flex:1}
.vd .vx{width:48px;height:48px;border-radius:14px;border:0;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}
.vd .vtop h2{margin-left:8px}
.vrow.slot .vgo{background:rgba(14,42,51,.18)!important;color:#0E2A33!important;box-shadow:none!important;display:inline-flex;align-items:center;gap:4px}
.vd .vjump{display:block;width:100%;min-height:56px;margin:0 0 24px;border:0;border-radius:18px;background:#FFC531;color:#3A2400;font:800 20px "Baloo 2";box-shadow:0 5px 0 #C9951A;cursor:pointer}
.vd .vbody{flex:1;overflow:auto;padding:8px 16px 32px;-webkit-overflow-scrolling:touch}
.vd .vw{max-width:640px;margin:0 auto}
.vd .vintro{font-weight:700;color:#d7eef0;margin:0 0 16px}
.vd .vrow{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;border:0;border-radius:20px;padding:12px 16px;margin:0 0 12px;cursor:pointer;color:#0E2A33;text-align:left;font-family:inherit;box-shadow:0 5px 0 rgba(0,0,0,.2)}
.vd .vrow:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.2)}
.vd .vrow b{font:800 20px/1.1 "Baloo 2";display:block}.vd .vrow small{font-weight:700;font-size:14px;opacity:.8;display:block;margin-top:2px}
.vd .vrow .vgo{font:800 14px Nunito;background:#0E2A33;color:#fff;border-radius:999px;padding:8px 12px;white-space:nowrap}
.vd .vrow.klaar{background:rgba(255,255,255,.12);color:#d7eef0;box-shadow:none;cursor:default}.vd .vrow.klaar .vgo{background:rgba(255,255,255,.2)}
.vd .vrow.slot{opacity:.8}
.vd .vrow .vgo{display:inline-flex;align-items:center;justify-content:center}
.vd .vrow>span:nth-child(2){justify-self:stretch;min-width:0;text-align:left}
.vd .vrow .vgo.vlock{width:48px;height:48px;min-height:48px;padding:0;border-radius:50%;flex:none}
.vd .vic{width:64px;height:64px;display:grid;place-items:center}
.vd .vback{border:0;background:rgba(255,255,255,.14);color:#fff;font:800 15px Nunito;border-radius:999px;padding:8px 16px;cursor:pointer;margin:0 0 12px}
.vd h3{font:800 24px/1.1 "Baloo 2";margin:0 0 8px;text-align:center}
.vd .vsub{text-align:center;font-weight:700;color:#d7eef0;margin:0 0 16px}
.vfly{width:26px;height:26px;vertical-align:-7px}
.vd .vbig{display:block;margin:0 auto;border:0;border-radius:999px;background:#FFC531;color:#0E2A33;font:800 22px "Baloo 2";padding:12px 32px;box-shadow:0 5px 0 #C9951A;cursor:pointer}
.vd .vbig:active{transform:translateY(3px);box-shadow:0 2px 0 #C9951A}.vd .vbig[disabled]{opacity:.6}
.vd .vopts{display:grid;gap:8px;margin:16px 0}
.vd .vopt{border:0;border-radius:16px;background:#fff;color:#0E2A33;font:800 18px/1.2 "Baloo 2";padding:16px 16px;text-align:left;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2)}
.vd .vopt.ok{background:#3DDC84;box-shadow:0 4px 0 #1F8F4E}.vd .vopt.no{background:#FFB3A8;box-shadow:0 4px 0 #C95A4A}
.vd .vuitleg{background:rgba(255,255,255,.12);border-radius:16px;padding:12px 16px;font-weight:700;margin-top:8px}
.vd .vq{font:800 24px/1.2 "Baloo 2";text-align:center;margin:8px 0 4px}
.vcard{position:relative;border-radius:18px;background:#fff;color:#0E2A33;text-align:center;padding:8px 8px 8px;box-shadow:0 4px 0 rgba(0,0,0,.22);border:3px solid #cfe0e4;min-width:0}
.vcard b{display:block;font:800 15px/1.1 "Baloo 2";margin-top:2px;overflow-wrap:anywhere}.vcard span{font:800 11.5px Nunito;display:block;margin-top:2px}
.vcard .vcf{display:grid;place-items:center;border-radius:12px;background:#EAF7F0;margin:0 0 4px;aspect-ratio:1/.92;overflow:hidden}.vcard .vcf svg{max-width:100%;height:auto}
.vcard.r-z{border-color:#2B7DE9}.vcard.r-e{border-color:#8E5CE6}.vcard.r-e .vcf{background:#EFE7FF}.vcard.r-z .vcf{background:#E4F0FF}
.vcard.r-l{border-color:#F2B90F;background:linear-gradient(160deg,#FFF6CC,#FFE699)}.vcard.r-l .vcf{background:radial-gradient(circle,#fff8d8,#ffe27a)}
.vcard.lock{background:rgba(255,255,255,.1);color:#9cc6cc;border-color:rgba(255,255,255,.2);box-shadow:none}.vcard.lock .vcf{background:rgba(0,0,0,.18)}.vcard.lock .vcf b{font:800 38px "Baloo 2";margin:0;color:#6fa3ab}
.vd .vpair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:420px;margin:8px auto 16px}
.vd .vgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}@media(max-width:560px){.vd .vgrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.vd .vcard b{font-size:13px}.vd .vcard .vhd{padding:0 4px 2px}}
.vd .vnew{position:absolute;top:4px;right:4px;z-index:2;background:#FF4D6D;color:#fff;font:800 11px Nunito;padding:4px 8px;border-radius:999px;transform:rotate(8deg)}
.vd .vprize{text-align:center;font:800 28px "Baloo 2";margin:4px 0 16px}
.vd .vcenter{text-align:center;margin:0 0 8px}.vchip{display:inline-block;color:#fff;font:800 13px Nunito;border-radius:999px;padding:4px 12px}
.vd .vsmall{text-align:center;font-weight:700;font-size:14px;color:#9cc6cc;margin:16px 0 0}
.vd .vsec{display:flex;align-items:center;gap:8px;font:800 19px "Baloo 2";margin:24px 0 8px}.vd .vsec span{width:14px;height:14px;border-radius:50%}.vd .vsec small{font:800 14px Nunito;opacity:.7}
.vd .vbar{height:12px;border-radius:99px;background:rgba(255,255,255,.14);margin:0 auto 4px;max-width:420px;overflow:hidden}.vd .vbar i{display:block;height:100%;background:linear-gradient(90deg,#FFC531,#FF8A5B);border-radius:99px;min-width:12px}
.vcard .vhd{display:flex;justify-content:space-between;align-items:center;padding:0 8px 4px;font:800 12px Nunito}.vcard .vhd em{font-style:normal;color:#7C929B}.vcard .vhd u{text-decoration:none;letter-spacing:1px;font-size:12px}
.vcard .vx2{position:absolute;right:-4px;bottom:36px;background:#0E2A33;color:#fff;font:800 12px Nunito;border-radius:99px;padding:2px 8px;font-style:normal;z-index:2;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.vcard.r-l::after{content:"";position:absolute;inset:0;border-radius:15px;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.65) 50%,transparent 65%);background-size:250% 100%;animation:vshine 3.2s infinite;pointer-events:none}
.vcard.r-e{box-shadow:0 4px 0 rgba(0,0,0,.22),0 0 14px rgba(142,92,230,.55)}.vcard.r-l{box-shadow:0 4px 0 rgba(0,0,0,.22),0 0 18px rgba(255,197,49,.8)}
@keyframes vshine{0%{background-position:150% 0}60%,100%{background-position:-60% 0}}
.vd .vback2{aspect-ratio:.72;border-radius:18px;background:repeating-linear-gradient(45deg,#1FA35B,#1FA35B 10px,#2FC468 10px,#2FC468 20px);border:3px solid #fff;display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.25)}
.vd .vback2 span{font:800 54px "Baloo 2";color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.25)}
.vd .vflipc{border:0;background:none;padding:0;cursor:pointer;perspective:700px;font:inherit;color:inherit;position:relative;display:block;width:100%}
.vd .vflipc .vin{display:grid;transition:transform .6s;transform-style:preserve-3d}
.vd .vflipc .vin>*{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.vd .vflipc .vbk{transform:rotateY(180deg);align-self:center}.vd .vflipc.om .vin{transform:rotateY(180deg)}
.vd .vdub{position:absolute;top:30px;left:6px;z-index:2;background:#FFC531;color:#0E2A33;font:800 10.5px Nunito;padding:2px 8px;border-radius:99px;font-style:normal}
@media(prefers-reduced-motion:reduce){.vd .vflipc .vin{transition:none}.vcard.r-l::after{animation:none}}
.tile.vandaag{position:relative}
.tile.vandaag .vbadge{position:absolute;top:-7px;right:-5px;min-width:24px;height:24px;border-radius:12px;background:#FF4D6D;color:#fff;font:800 14px/24px Nunito;text-align:center;padding:0 8px;box-shadow:0 2px 0 rgba(0,0,0,.2)}
`;
  const style = D.createElement('style'); style.textContent = css; D.head.appendChild(style);
  const root = D.createElement('div'); root.className = 'vd'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Vandaag');
  root.innerHTML = '<div class="vtop"><button class="vx" aria-label="Terug"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h2 id="vT">Vandaag</h2></div><div class="vbody"><div class="vw" id="vB"></div></div>';
  D.body.appendChild(root);
  const B = () => D.getElementById('vB');
  const sfx = n => { try { const s = T().SFX; s && s[n] && s[n](); } catch (e) { } };

  const iconQ = '<svg viewBox="0 0 48 48" width="56" height="56"><circle cx="24" cy="24" r="21" fill="#8E5CE6" stroke="#0E2A33" stroke-width="2.5"/><text x="24" y="33" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="28" fill="#fff">?</text></svg>';
  const iconAlbum = '<svg viewBox="0 0 48 48" width="56" height="56"><rect x="8" y="8" width="32" height="34" rx="5" fill="#2B7DE9" stroke="#0E2A33" stroke-width="2.5"/><rect x="13" y="13" width="10" height="11" rx="2" fill="#fff"/><rect x="25" y="13" width="10" height="11" rx="2" fill="#FFC531"/><rect x="13" y="26" width="10" height="11" rx="2" fill="#FF7AB8"/><rect x="25" y="26" width="10" height="11" rx="2" fill="#fff" opacity=".4"/></svg>';
  const iconCards = '<svg viewBox="0 0 48 48" width="56" height="56"><rect x="7" y="9" width="24" height="32" rx="5" fill="#FF7AB8" stroke="#0E2A33" stroke-width="2.5" transform="rotate(-10 19 25)"/><rect x="17" y="7" width="24" height="32" rx="5" fill="#fff" stroke="#0E2A33" stroke-width="2.5" transform="rotate(8 29 23)"/><circle cx="29" cy="22" r="6" fill="#2FC468" stroke="#0E2A33" stroke-width="2"/></svg>';

  const catCol = { Natuur: '#2FC468', Nederland: '#FF8A5B', Wereld: '#2B7DE9', Rekenen: '#8E5CE6', Taal: '#FF7AB8' };
  const nPlaced = c => CARDS.indexOf(c) + 1;
  function hub() {
    const p = prof(); if (!p) return; const s = st(p), ok = sprongGedaan(p), have = Object.keys(p.kk || {}).length;
    $T('Vandaag'); cur = 'hub';
    const row = (act, bg, ic, titel, klein, done) => {
      const dis = !ok && !done;
      return `<button class="vrow${done ? ' klaar' : ''}${dis ? ' slot' : ''}" data-v="${act}" style="${done ? '' : 'background:' + bg}"><span class="vic">${ic}</span><span><b>${titel}</b><small>${klein}</small></span><span class="vgo${dis ? ' vlock' : ''}"${dis ? ' aria-label="Gaat open na je sprong"' : ''}>${done ? 'Klaar ✓' : (dis ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' : 'Open')}</span></button>`;
    };
    const q = qOf(p);
    B().innerHTML = `<p class="vintro">${ok ? 'Twee dingen voor vandaag. Elke dag nieuw en gratis.' : 'Doe eerst je sprong van vandaag. Daarna gaan deze twee open.'}</p>${ok ? '' : '<button class="vjump" data-v="jump">Spring nu</button>'}
      ${row('raad', '#D9C8FF', iconQ, 'Raadsel van de dag', s.rs ? 'Morgen een nieuw raadsel' : q[0] + '. Weet jij het?', s.rs)}
      ${row('kaart', '#BDEFD2', iconCards, 'Kikkerkaartjes', s.kk ? 'Morgen weer 2 nieuwe' : 'Pak 2 gratis kaartjes', s.kk)}
      <button class="vrow" data-v="album" style="background:rgba(255,255,255,.14);color:#fff;box-shadow:none"><span class="vic">${iconAlbum}</span><span><b>Mijn album</b><small>${have} van ${CARDS.length} kaartjes</small></span><span class="vgo" style="background:rgba(255,255,255,.2)">Bekijk</span></button>`;
  }
  function $T(t) { D.getElementById('vT').textContent = t; }
  let cur = 'hub';
  const back = () => { cur = 'sub'; return ''; };
  const lockMsg = () => { T().toast('Eerst je sprong van vandaag, dan gaat dit open.'); };

  function raadsel() {
    const p = prof(), s = st(p); $T('Raadsel van de dag');
    const q = qOf(p), chip = `<span class="vchip" style="background:${catCol[q[0]] || '#8E5CE6'}">${q[0]}</span>`;
    const stat = p.rsN ? `<p class="vsmall">Je hebt ${p.rsOk || 0} van ${p.rsN} raadsels goed.</p>` : '';
    if (s.rs) { B().innerHTML = `${back()}<h3>Klaar voor vandaag</h3><p class="vsub">Morgen staat er een nieuw raadsel.</p><div class="vcenter">${chip}</div><div class="vq">${esc(q[2])}</div><div class="vuitleg"><b>${esc(q[3])}.</b> ${esc(q[5])}</div>${stat}`; return; }
    const opts = shuf([q[3], ...q[4]]);
    B().innerHTML = `${back()}<h3>Raadsel van de dag</h3><p class="vsub">Goed antwoord? Dan krijg je ${FLY} 1 vliegje.</p><div class="vcenter">${chip}</div><div class="vq">${esc(q[2])}</div><div class="vopts">${opts.map(o => `<button class="vopt" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="vRes"></div>`;
    B().querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      if (s.rs) return; const goed = b.dataset.a === q[3]; s.rs = goed ? 1 : 2; p.rsN = (p.rsN || 0) + 1; if (goed) p.rsOk = (p.rsOk || 0) + 1;
      B().querySelectorAll('.vopt').forEach(x => { x.disabled = true; if (x.dataset.a === q[3]) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      if (goed) { give(p, 1); sfx('munt'); } else T().save();
      D.getElementById('vRes').innerHTML = `<div class="vuitleg"><b>${goed ? 'Goed zo! +1 vliegje.' : 'Nu weet je het! Het goede antwoord is groen.'}</b> ${esc(q[5])}</div><button class="vbig" style="margin-top:16px" data-v="hub">Verder</button>`;
    });
  }

  function kaartjes() {
    const p = prof(), s = st(p); if (s.kk) return album();
    $T('Kikkerkaartjes');
    B().innerHTML = `${back()}<h3>Kikkerkaartjes</h3><p class="vsub">Elke dag 2 gratis kaartjes. Verzamel ze allemaal!</p>
      <div class="vpair"><div class="vback2"><span>?</span></div><div class="vback2"><span>?</span></div></div><button class="vbig" id="vOpen">Pak open!</button>`;
    D.getElementById('vOpen').onclick = () => {
      s.kk = 1; const d = [drawCard(p), drawCard(p)]; const extra = d.filter(x => !x.nieuw).length; if (extra) p.bonus = (p.bonus || 0) + extra;
      const full = Object.keys(p.kk).length === CARDS.length && !p.kkDone; if (full) { p.kkDone = 1; p.bonus = (p.bonus || 0) + 10; }
      T().save(); sfx('munt');
      B().innerHTML = `${back()}<h3>Tik op je kaartjes</h3><p class="vsub" id="vHint">Draai ze om en kijk wie je hebt.</p>
        <div class="vpair">${d.map((x, i) => `<button class="vflipc" data-i="${i}" aria-label="Kaartje ${i + 1} omdraaien"><span class="vin"><span class="vfr vback2"><span>?</span></span><span class="vbk" style="position:relative">${x.nieuw ? '<i class="vnew">NIEUW</i>' : (x.c.r === 'l' ? '' : '<i class="vdub">Dubbel</i>')}${cardHTML(x.c, 130)}</span></span></button>`).join('')}</div><div id="vRes"></div>`;
      let n = 0;
      B().querySelectorAll('.vflipc').forEach(b => b.onclick = () => {
        if (b.classList.contains('om')) return; b.classList.add('om'); sfx('tik'); n++;
        const x = d[+b.dataset.i]; if (x.c.r === 'e' || x.c.r === 'l') { try { T().cheer && T().cheer(); } catch (e) { } }
        if (n === 2) setTimeout(() => {
          D.getElementById('vHint').textContent = '';
          D.getElementById('vRes').innerHTML = `${extra ? `<p class="vsub">Dubbel kaartje? Dan krijg je ${FLY} 1 vliegje (+${extra}).</p>` : ''}${full ? `<p class="vsub"><b>Je hebt ze allemaal! +10 vliegjes.</b></p>` : ''}<button class="vbig" data-v="album">Naar mijn album</button>`;
        }, reduce ? 100 : 650);
      });
    };
  }

  function album() {
    const p = prof(), col = p.kk || {}, have = Object.keys(col).length; $T('Mijn album');
    const sec = r => { const L = CARDS.filter(c => c.r === r), h = L.filter(c => col[c.id]).length;
      return `<h4 class="vsec"><span style="background:${RAR[r][1]}"></span>${RAR[r][0]} <small>${h}/${L.length}</small></h4><div class="vgrid">${[...L.filter(c => col[c.id]), ...L.filter(c => !col[c.id])].map(c => col[c.id] ? cardHTML(c, 110, true, col[c.id]) : cardHTML(c, 70, false)).join('')}</div>`; };
    B().innerHTML = `${back()}<h3>Mijn album</h3><p class="vsub">${have} van ${CARDS.length} kaartjes gevonden</p><div class="vbar"><i style="width:${Math.round(have / CARDS.length * 100)}%"></i></div>${['g', 'z', 'e', 'l'].map(sec).join('')}`;
  }

  function open() {
    const p = prof(); if (!p) return;
    root.classList.add('on'); hub();
  }
  const close = () => { root.classList.remove('on'); try { window.dispatchEvent(new Event('tk-daily-close')); } catch (e) { } };
  root.addEventListener('click', e => {
    if (e.target.closest('.vx')) return cur === 'hub' ? close() : hub();
    const b = e.target.closest('[data-v]'); if (!b) return; const v = b.dataset.v, p = prof(), s = st(p), ok = sprongGedaan(p);
    if (v === 'hub') return hub();
    if (v === 'jump') { close(); const db = D.getElementById('dailyBtn'); if (db && !db.disabled) setTimeout(() => db.click(), 150); return; }
    if (v === 'album') return album();
    if (['raad', 'kaart'].includes(v)) {
      if (!ok && !({ raad: s.rs, kaart: s.kk }[v])) return lockMsg();
      if (v === 'raad') return raadsel(); return kaartjes();
    }
  });
  D.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('on')) { if (cur === 'hub') close(); else hub(); } });
  window.TKDaily = { open, close, left: () => { const p = prof(); return p && sprongGedaan(p) ? left(p) : 0; }, CARDS };
})();
