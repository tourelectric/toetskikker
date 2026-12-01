{
/* ---------- opslag ---------- */
const KEY='sprong.v1';/* opslag-sleutel blijft gelijk zodat bestaande voortgang bewaard blijft */
let S={profiles:[],settings:{sound:true,maxRounds:3,pin:null}};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nl=n=>{const r=Math.round(n*100)/100;return r.toLocaleString('nl-NL',{maximumFractionDigits:2})};
const eur=n=>'€'+(Math.round(n*100)/100).toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const COLORS=['#2E9E5B','#F2613F','#FFC531','#2B7DE9','#9C5BD9','#E8559A'];
const TOETS=new Date(2027,0,26);

/* ---------- kikker ---------- */
function frog(c='#2E9E5B',s=90,mood='blij'){return window.Kikker?Kikker.svg(c,s,mood):''}
const star=(f=true)=>`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="${f?'#FFC531':'none'}" stroke="${f?'#E0A300':'currentColor'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const ICON={
 uitleg:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#E1F1F4"/><path d="M24 13a8 8 0 0 0-5 14.2V31h10v-3.8A8 8 0 0 0 24 13zM20 35h8" stroke="#0F6E7D" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 proef:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#FFF1D0"/><circle cx="24" cy="26" r="11" stroke="#D99A00" stroke-width="3.5" fill="none"/><path d="M24 20v6l4 3M21 12h6" stroke="#D99A00" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
 tafels:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#E3F4EA"/><path d="M16 16l16 16M32 16L16 32" stroke="#2E9E5B" stroke-width="4" stroke-linecap="round"/></svg>`,
 brugklas:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#EDE4FA"/><path d="M10 22l14-7 14 7-14 7z" stroke="#7B4FC9" stroke-width="3.2" fill="none" stroke-linejoin="round"/><path d="M16 25v6c4 3 12 3 16 0v-6" stroke="#7B4FC9" stroke-width="3.2" fill="none"/></svg>`,
 zomer:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#FFE8C7"/><circle cx="24" cy="24" r="7" fill="#FFC531"/><path d="M24 9v4M24 35v4M9 24h4M35 24h4M13.4 13.4l2.8 2.8M31.8 31.8l2.8 2.8M13.4 34.6l2.8-2.8M31.8 16.2l2.8-2.8" stroke="#E0A300" stroke-width="3" stroke-linecap="round"/></svg>`,
 rekenen:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#E3F4EA"/><path d="M19 22h22M30 11v22M19 42l10 0M36 38l8 8M44 38l-8 8" stroke="#2E9E5B" stroke-width="5" stroke-linecap="round"/></svg>`,
 taal:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#FFF1D0"/><path d="M16 42l9-24 9 24M19.5 34h11" stroke="#D99A00" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M38 30h7M38 38h7" stroke="#D99A00" stroke-width="5" stroke-linecap="round"/></svg>`,
 lezen:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#FFE2D9"/><path d="M30 18c-5-3-11-3-15-2v24c4-1 10-1 15 2 5-3 11-3 15-2V16c-4-1-10-1-15 2zM30 18v24" stroke="#F2613F" stroke-width="4.5" stroke-linejoin="round" fill="none"/></svg>`};
const SUBNAME={rekenen:'Rekenen',taal:'Taal',lezen:'Lezen'};

/* ---------- geluid ---------- */
let AC;
function tone(f,d=.12,t=0,type='sine',v=.08){if(!S.settings.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t+d);o.connect(g).connect(AC.destination);o.start(AC.currentTime+t);o.stop(AC.currentTime+t+d+.02)}catch(e){}}
const sGood=()=>{tone(660,.1);tone(880,.16,.08)};
const sBad=()=>{tone(220,.18,0,'triangle',.06)};
const sTap=()=>tone(520,.04,0,'sine',.04);
if(window.Kikker)Kikker.onKwaak=()=>{tone(170,.07,0,'square',.045);tone(130,.09,.08,'square',.045)};
const fkAnim=(sel,ok,d=0)=>setTimeout(()=>{const f=document.querySelector(sel+' .fk');if(f&&window.Kikker)ok?Kikker.hop(f):Kikker.wobble(f)},d);
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- vragen ---------- */
function opts(ans,cands,fmt=x=>x){const out=[];const seen=new Set([fmt(ans)]);for(const c of shuf(cands)){const f=fmt(c);if(c>0&&!seen.has(f)&&out.length<3){seen.add(f);out.push(f)}}let k=1;while(out.length<3){const f=fmt(ans+k*(k%2?1:-1)*(Math.abs(ans)>20?5:1));if(!seen.has(f)&&ans+k>0){seen.add(f);out.push(f)}k++}return{a:fmt(ans),o:shuf([fmt(ans),...out])}}
const GEN={
 procenten(){const base=pick([40,60,80,120,160,200,240,300,360,400,480]);const p=pick([10,20,25,50,75,5,30]);const a=base*p/100;const it=pick([['Een fiets kost',' Je krijgt '+p+'% korting. Hoeveel euro korting is dat?'],['Een spel kost',' Het wordt '+p+'% duurder. Hoeveel euro gaat de prijs omhoog?'],['Een jas kost',' In de uitverkoop krijg je '+p+'% korting. Hoeveel korting krijg je?']]);const r=opts(a,[a*2,a/2,base-a,p,a+10,base*p/10],eur);return{q:it[0]+' '+eur(base)+'.'+it[1],a:r.a,o:r.o,u:`${p}% is ${p} van de 100. Eerst 1%: ${eur(base)} gedeeld door 100 = ${eur(base/100)}. Keer ${p} = ${r.a}.`}},
 breuken(){const d=pick([3,4,5,6,8]);const n=rnd(1,d-1);const k=rnd(3,12);const b=d*k;const a=n*k;const r=opts(a,[k,b-a,a+k,n*d,b/n|0]);return{q:`Hoeveel is ${n}/${d} van ${b}?`,a:String(r.a),o:r.o.map(String),u:`Eerst 1/${d}: ${b} : ${d} = ${k}. Dan keer ${n}: ${k} × ${n} = ${a}.`}},
 kommagetallen(){const x=rnd(100,899)/100,y=rnd(11,99)/10;const a=x+y;const r=opts(a,[x+y/10,a+1,a-.1,a+.1,x+y*10/100+1],nl);return{q:`${nl(x)} + ${nl(y)} = ?`,a:r.a,o:r.o,u:`Zet de komma's onder elkaar: ${nl(x)} + ${nl(y)}. Tel eerst de honderdsten, dan de tienden, dan de hele getallen. Dat is ${r.a}.`}},
 verhoudingen(){const p=pick([2,4,5]);const q=pick([3,6,8,10].filter(v=>v!==p));const per=pick([50,75,100,150]);const g=p*per;const a=q*per;const it=pick(['gram pasta','ml melk','gram meel']);const r=opts(a,[g+q,g*q,a+per,g+(q-p)*10]);return{q:`Voor ${p} personen heb je ${g} ${it} nodig. Hoeveel heb je nodig voor ${q} personen?`,a:r.a+' '+it.split(' ')[0],o:r.o.map(v=>v+' '+it.split(' ')[0]),u:`Voor 1 persoon: ${g} : ${p} = ${per}. Voor ${q} personen: ${per} × ${q} = ${a}.`}},
 meten(){const c=pick([['km','m',1000,()=>rnd(12,95)/10],['kg','gram',1000,()=>rnd(11,59)/10],['liter','ml',1000,()=>rnd(2,19)/4],['m','cm',100,()=>rnd(11,89)/10]]);const v=c[3]();const a=v*c[2];const r=opts(a,[v*10,v*100,v*10000,a/10,a*10],nl);return{q:`${nl(v)} ${c[0]} = ... ${c[1]}`,a:r.a+' '+c[1],o:r.o.map(x=>x+' '+c[1]),u:`1 ${c[0]} = ${c[2]} ${c[1]}. Dus ${nl(v)} × ${c[2]} = ${r.a} ${c[1]}.`}},
 tijd(){const h=rnd(13,19),m=pick([5,15,20,35,40,45,50]);const dh=rnd(1,2),dm=pick([10,25,35,40,50]);const tot=h*60+m+dh*60+dm;const f=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');const c=[tot+60,tot-60,tot+10,tot-10,h*60+m+dh*60+dm-40];const set=new Set([f(tot)]);const o=[];for(const x of shuf(c)){if(!set.has(f(x))&&o.length<3){set.add(f(x));o.push(f(x))}}const hs=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');return{q:`De film begint om ${hs} en duurt ${dh} uur en ${dm} minuten. Hoe laat is de film afgelopen?`,a:f(tot),o:shuf([f(tot),...o]),u:`Tel eerst de hele uren erbij: ${String(h+dh).padStart(2,'0')}:${String(m).padStart(2,'0')}. Dan nog ${dm} minuten erbij. Over het hele uur heen? Dan gaat het uur 1 omhoog. Zo kom je op ${f(tot)}.`}},
 geld(){const n=rnd(2,4);const pr=pick([2.95,3.45,4.95,1.85,3.75]);const pay=n*pr<10?10:20;const a=pay-n*pr;const it=pick(['boeken','schriften','ijsjes','stripboeken']);const r=opts(a,[a+1,a-1,n*pr,a+.1,pay-pr],eur);return{q:`Je koopt ${n} ${it} van ${eur(pr)}. Je betaalt met ${eur(pay)}. Hoeveel krijg je terug?`,a:r.a,o:r.o,u:`${n} × ${eur(pr)} = ${eur(n*pr)}. Dan ${eur(pay)} min ${eur(n*pr)} = ${r.a}.`}},
 delen(){const per=pick([24,28,32,36,45]);const n=rnd(6,14);const tot=per*n-rnd(1,per-2);const a=Math.ceil(tot/per);const r=opts(a,[a-1,a+1,a+2,Math.floor(tot/10)]);return{q:`Er gaan ${tot} kinderen op schoolreis. In één bus passen ${per} kinderen. Hoeveel bussen zijn er minstens nodig?`,a:String(r.a),o:r.o.map(String),u:`${tot} : ${per} = ${Math.floor(tot/per)} met een rest van ${tot%per}. Die ${tot%per} kinderen moeten ook mee, dus nog 1 bus erbij: ${a}.`}}
};
const SKILLNAME={procenten:'Procenten',breuken:'Breuken',kommagetallen:'Kommagetallen',verhoudingen:'Verhoudingen',meten:'Meten en omrekenen',tijd:'Tijd',geld:'Geld rekenen',delen:'Delen met rest',werkwoorden:'Werkwoordspelling',spelling:'Spelling',leestekens:'Leestekens',hoofdgedachte:'Hoofdgedachte',verwijswoord:'Verwijswoorden',woordbetekenis:'Woordbetekenis',feitmening:'Feit of mening'};
const TIPS={procenten:'Oefen samen met folders: hoeveel is 25% korting?',breuken:'Snij samen een pizza of taart in stukken en tel de delen.',kommagetallen:'Laat je kind boodschappen optellen op de kassabon.',verhoudingen:'Kook samen en reken het recept om naar meer personen.',meten:'Meet samen dingen in huis met een meetlint en reken om.',tijd:'Vraag bij elke rit of film: hoe laat zijn we klaar?',geld:'Laat je kind in de winkel uitrekenen wat je terugkrijgt.',delen:'Verzin verdeel-sommen met een rest: hoeveel auto\'s zijn nodig?',werkwoorden:'Gebruik het ezelsbruggetje: vervang door "lopen". Hoor je een t, schrijf een t.',spelling:'Laat je kind 5 lastige woorden per dag opschrijven.',leestekens:'Lees samen hardop en let op waar je even stopt.',hoofdgedachte:'Vraag na een stukje tekst: waar ging dit vooral over?',verwijswoord:'Vraag bij "hij", "dat" of "daar": naar wie of wat wijst dit?',woordbetekenis:'Zoek samen moeilijke woorden op en gebruik ze in een zin.',feitmening:'Lees samen nieuws en vraag: kun je dit controleren?'};

const TAAL=[
 ['werkwoorden','Hij ... elke dag naar school. (fietsen)',['fietst','fiets','fietsd','fietsdt'],'Bij hij hoort stam + t: fiets + t = fietst.'],
 ['werkwoorden','Gisteren ... wij een taart. (bakken)',['bakten','bakden','bakkte','bakte'],'Verleden tijd: zit de laatste letter van de stam in \'t kofschip? Bak eindigt op k, dus -te(n): bakten.'],
 ['werkwoorden','... jij morgen ook naar het feest? (worden, gaan)',['Ga','Gaat','Gaad','Gat'],'Staat jij achter het werkwoord? Dan geen t: ga jij.'],
 ['werkwoorden','Het pakketje is gisteren ... (bezorgen)',['bezorgd','bezorgt','bezorg','bezorgdt'],'Voltooid deelwoord. De verlengde vorm is bezorgde, met een d. Dus bezorgd.'],
 ['werkwoorden','Mijn zus ... heel goed. (zingen)',['zingt','zing','zingd','zingdt'],'Mijn zus = zij. Stam + t: zing + t = zingt.'],
 ['werkwoorden','Vorige week ... de hond de hele nacht. (blaffen)',['blafte','blafde','blaften','geblaft'],'Blaf eindigt op f, die zit in \'t kofschip. Dus blafte.'],
 ['werkwoorden','Wat ... jij een mooie tekening! (maken)',['maak','maakt','maakd','maakdt'],'Jij staat achter het werkwoord, dus geen t: maak jij.'],
 ['werkwoorden','De wedstrijd ... om drie uur. (beginnen)',['begint','begind','begin','begindt'],'De wedstrijd = hij. Stam + t: begin + t = begint.'],
 ['werkwoorden','Hij ... dat hij gelijk had. (vinden)',['vindt','vind','vint','vindd'],'Stam vind + t = vindt. Hoor je de t niet? Toch schrijven.'],
 ['werkwoorden','We hebben de hele dag ... (dansen)',['gedanst','gedansd','gedanste','gedans'],'Danste heeft een t (s zit in \'t kofschip). Dus gedanst.'],
 ['werkwoorden','Je ... het vast wel. (redden)',['redt','red','ret','redd'],'Jij staat voor het werkwoord: stam + t = redt.'],
 ['werkwoorden','De kat ... op de bank. (liggen)',['ligt','lig','ligd','ligdt'],'De kat = hij. Stam lig + t = ligt.'],
 ['spelling','Welk woord is goed geschreven?',['vakantie','vakansie','fakantie','vacantie'],'Je hoort een s, maar je schrijft -tie: vakantie.'],
 ['spelling','Welk woord is goed geschreven?',['politie','polietie','polisie','pollitie'],'Politie schrijf je met -tie, net als vakantie.'],
 ['spelling','Welk woord is goed geschreven?',['cadeau','kado','cado','kadeau'],'Cadeau komt uit het Frans en eindigt op -eau.'],
 ['spelling','Welk woord is goed geschreven?',['ambulance','ambulanse','ambulans','ampulance'],'Ambulance eindigt op -ance.'],
 ['spelling','Welk woord is goed geschreven?',['eigenlijk','eigelijk','eigenluk','eigenlek'],'Eigen + lijk: eigenlijk. Lijk schrijf je met ij.'],
 ['spelling','Welk woord is goed geschreven?',['typisch','tiepies','typies','tipisch'],'Typisch schrijf je met y en -isch.'],
 ['spelling','Welk woord is goed geschreven?',['horloge','horlosje','orloge','horlogie'],'Horloge komt uit het Frans. De zj-klank schrijf je als g.'],
 ['spelling','Welk woord is goed geschreven?',['bibliotheek','bibliotheik','bieblioteek','bibliotek'],'Bibliotheek: met th en ee.'],
 ['leestekens','Welke zin is goed?',['Waar woon jij?','Waar woon jij.','waar woon jij?','Waar woon jij!'],'Een vraag begint met een hoofdletter en eindigt met een vraagteken.'],
 ['leestekens','Welke zin is goed?',['Ik ga met Lisa naar Utrecht.','Ik ga met lisa naar utrecht.','ik ga met Lisa naar Utrecht.','Ik ga met Lisa naar utrecht'],'Namen van mensen en steden krijgen een hoofdletter.'],
 ['leestekens','Welke zin is goed?',['Ik koop appels, peren en bananen.','Ik koop appels peren en bananen.','Ik koop appels, peren, en bananen.','Ik koop, appels, peren en bananen.'],'Bij een opsomming zet je komma\'s, maar geen komma voor "en".'],
 ['leestekens','Welke zin is goed?',['Mama zei: "Kom je eten?"','Mama zei "kom je eten?"','Mama zei: kom je eten?','Mama zei, "Kom je eten"'],'Na "zei" komt een dubbele punt. Wat iemand zegt staat tussen aanhalingstekens.']
];
const LEZEN=[
 {t:'De slimme kraai',p:'Kraaien zijn veel slimmer dan veel mensen denken. In Japan leggen kraaien noten op de weg. Auto\'s rijden eroverheen en kraken de noten open. Daarna wachten de kraaien tot het verkeerslicht op rood springt. Dan pakken ze rustig de stukjes. Onderzoekers denken dat kraaien dit van elkaar leren.',q:[
  ['hoofdgedachte','Waar gaat deze tekst vooral over?',['Kraaien zijn slim en bedenken handige trucs','Verkeerslichten in Japan','Hoe je noten kraakt','Waarom auto\'s gevaarlijk zijn'],'De tekst laat steeds zien hoe slim kraaien zijn. Dat is de hoofdgedachte.'],
  ['verwijswoord','"Dan pakken ze rustig de stukjes." Wie zijn "ze"?',['De kraaien','De auto\'s','De onderzoekers','De mensen'],'Kijk terug in de tekst: de kraaien wachten en pakken de stukjes.']]},
 {t:'Een nieuwe speeltuin',p:'In onze wijk komt een nieuwe speeltuin. De gemeente heeft de kinderen gevraagd wat ze willen. Er komt een klimrek, een kabelbaan en een groot zandveld. Volgens mij wordt het de leukste speeltuin van de stad. De speeltuin gaat in mei open.',q:[
  ['feitmening','Welke zin is een mening?',['Volgens mij wordt het de leukste speeltuin van de stad.','Er komt een klimrek.','De speeltuin gaat in mei open.','De gemeente heeft de kinderen gevraagd wat ze willen.'],'"Volgens mij" laat zien dat het iemands mening is. Dat kun je niet controleren.'],
  ['woordbetekenis','Wat betekent "wijk" in deze tekst?',['Een deel van een stad','Een soort speeltoestel','Een boerderij','Een school'],'Een wijk is een stukje van een stad of dorp waar mensen wonen.']]},
 {t:'Plastic soep',p:'In de oceaan drijft heel veel plastic. Dat noemen we plastic soep. Vissen en vogels denken soms dat het eten is. Daar worden ze ziek van. Daarom ruimen vrijwilligers stranden op. Ook kun je zelf helpen door minder plastic te gebruiken.',q:[
  ['verwijswoord','"Daar worden ze ziek van." Waar verwijst "daar" naar?',['Het plastic eten','De oceaan','De vrijwilligers','Het strand'],'De dieren eten plastic. Daar worden ze ziek van.'],
  ['hoofdgedachte','Wat is de hoofdgedachte?',['Plastic in zee is slecht voor dieren en we kunnen helpen','Vogels eten graag vis','Stranden zijn mooi in de zomer','Vrijwilligers werken hard'],'De tekst legt het probleem uit en wat we eraan kunnen doen.']]},
 {t:'De uitvinding van de fiets',p:'De eerste fiets had geen trappers. Je moest jezelf vooruit duwen met je voeten. Dat ding heette een loopfiets. Later kwamen er trappers aan het voorwiel. Pas veel later kwam de ketting. Nu heeft Nederland meer fietsen dan inwoners.',q:[
  ['woordbetekenis','Wat is een "loopfiets"?',['Een fiets zonder trappers die je met je voeten duwt','Een fiets met een ketting','Een fiets voor hardlopers','Een elektrische fiets'],'In de tekst staat dat je jezelf vooruit moest duwen met je voeten.'],
  ['feitmening','Welke zin is een feit?',['De eerste fiets had geen trappers.','Fietsen is het leukste wat er is.','Loopfietsen zijn lelijk.','Iedereen zou moeten fietsen.'],'Een feit kun je controleren. De andere zinnen zijn meningen.']]}
];
/* ---------- extra oefenstof (eigen teksten, laten nakijken door leerkracht groep 8) ---------- */
Object.assign(GEN,{
 gemiddelde(){const n=pick([3,4,5]);let v;do{v=Array.from({length:n},()=>rnd(4,10))}while(v.reduce((a,b)=>a+b,0)%n);const s=v.reduce((a,b)=>a+b,0),a=s/n;const who=pick(['Lisa','Daan','Noor','Sem','Fatima','Milan']);const r=opts(a,[s,a+1,a-1,Math.max(...v),s/(n+1)|0]);return{q:`${who} haalt deze cijfers: ${v.join(', ')}. Wat is het gemiddelde?`,a:String(r.a),o:r.o.map(String),u:`Tel alles op: ${v.join(' + ')} = ${s}. Deel door het aantal cijfers (${n}): ${s} : ${n} = ${a}.`}},
 oppervlakte(){const l=rnd(4,15),b=rnd(3,12);const kind=pick(['opp','omtrek']);if(kind==='opp'){const a=l*b;const r=opts(a,[2*(l+b),l+b,a+l,a-b],x=>x+' m²');return{q:`Een tuin is ${l} meter lang en ${b} meter breed. Hoe groot is de oppervlakte?`,a:r.a,o:r.o,u:`Oppervlakte = lengte × breedte = ${l} × ${b} = ${a} m².`}}const a=2*(l+b);const r=opts(a,[l*b,l+b,a+2,a-l],x=>x+' m');return{q:`Om een tuin van ${l} bij ${b} meter komt een hek. Hoeveel meter hek is nodig?`,a:r.a,o:r.o,u:`Omtrek = alle zijden bij elkaar: ${l} + ${b} + ${l} + ${b} = ${a} meter.`}},
 schaal(){const s=pick([[100,'1 cm is 1 meter'],[500,'1 cm is 5 meter'],[25000,'1 cm is 250 meter'],[100000,'1 cm is 1 km']]);const cm=rnd(3,12);const m=cm*s[0]/100;const a=m>=1000?m/1000:m;const unit=m>=1000?'km':'m';const r=opts(a,[a*10,a/10,cm,a+1],x=>nl(x)+' '+unit);return{q:`Op een kaart met schaal 1 : ${s[0].toLocaleString('nl-NL')} is een weg ${cm} cm lang. Hoe lang is de weg echt?`,a:r.a,o:r.o,u:`Schaal 1 : ${s[0].toLocaleString('nl-NL')} betekent: ${s[1]}. Dus ${cm} × ${s[1].split(' is ')[1]} = ${r.a}.`}},
 breukkomma(){const f=pick([[1,2,.5],[1,4,.25],[3,4,.75],[1,5,.2],[2,5,.4],[3,5,.6],[1,10,.1],[7,10,.7],[1,8,.125]]);const w=pick(['komma','procent']);if(w==='komma'){const r=opts(f[2],[f[0]+f[1]/10,f[0]/10,f[1]/100,f[2]*10],nl);return{q:`Welk kommagetal is gelijk aan ${f[0]}/${f[1]}?`,a:r.a,o:r.o,u:`${f[0]}/${f[1]} betekent ${f[0]} gedeeld door ${f[1]} = ${r.a}.`}}const p=f[2]*100;const r=opts(p,[f[0]*10,f[1],p/10,100-p],x=>nl(x)+'%');return{q:`Hoeveel procent is ${f[0]}/${f[1]}?`,a:r.a,o:r.o,u:`Maak er eerst een kommagetal van: ${nl(f[2])}. Keer 100 = ${r.a}.`}},
 afronden(){const n=rnd(10000,99999);const t=pick([[10,'tientallen'],[100,'honderdtallen'],[1000,'duizendtallen']]);const a=Math.round(n/t[0])*t[0];const r=opts(a,[Math.floor(n/t[0])*t[0]===a?a+t[0]:Math.floor(n/t[0])*t[0],a+t[0]*10,a-t[0]*10,n],x=>x.toLocaleString('nl-NL'));return{q:`Rond ${n.toLocaleString('nl-NL')} af op ${t[1]}.`,a:r.a,o:r.o,u:`Kijk naar het cijfer rechts van de ${t[1]}. Is dat 5 of meer, dan rond je naar boven af. Anders naar beneden. Zo kom je op ${r.a}.`}},
 negatief(){const s=-rnd(2,9);let d=rnd(4,14);if(s+d===0)d++;const a=s+d;const f=x=>x+' °C';const set=[...new Set([a,d-s,s-d,d,a+2,a-2].map(f))].filter(x=>x!==f(a));return{q:`'s Nachts is het ${s} °C. Overdag wordt het ${d} graden warmer. Hoe warm is het dan?`,a:f(a),o:shuf([f(a),...shuf(set).slice(0,3)]),u:`Begin bij ${s} en tel ${d} op. Eerst ${-s} stappen naar 0, dan nog ${d+s} verder: ${a} °C.`}},
 inhoud(){const l=pick([10,20,25,30,40,50]),b=pick([10,20,30,40]),h=pick([10,15,20,30]);const cm3=l*b*h;const a=cm3/1000;const r=opts(a,[cm3/100,cm3,a*10,l+b+h],x=>nl(x)+' liter');return{q:`Een aquarium is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Hoeveel liter water past erin?`,a:r.a,o:r.o,u:`Inhoud = ${l} × ${b} × ${h} = ${cm3.toLocaleString('nl-NL')} cm³. 1 liter = 1000 cm³, dus ${r.a}.`}},
 tabel(){const d=['ma','di','wo','do','vr'];const v=d.map(()=>rnd(12,60));const ask=pick(['meest','verschil','totaal']);const tbl=d.map((x,i)=>x+' '+v[i]).join(' · ');if(ask==='meest'){const i=v.indexOf(Math.max(...v));return{q:`Een snackbar verkoopt ijsjes: ${tbl}. Op welke dag zijn de meeste ijsjes verkocht?`,a:d[i],o:shuf([d[i],...shuf(d.filter(x=>x!==d[i])).slice(0,3)]),u:`Zoek het grootste getal: ${Math.max(...v)}. Dat is op ${d[i]}.`}}if(ask==='verschil'){const a=Math.abs(v[0]-v[4]);const r=opts(a,[v[0]+v[4],a+10,a-2,v[0]]);return{q:`Een snackbar verkoopt ijsjes: ${tbl}. Hoeveel ijsjes verschil is er tussen maandag en vrijdag?`,a:String(r.a),o:r.o.map(String),u:`Grootste min kleinste: ${Math.max(v[0],v[4])} - ${Math.min(v[0],v[4])} = ${a}.`}}const a=v.reduce((x,y)=>x+y,0);const r=opts(a,[a-v[0],a+10,a-10,v[4]*5]);return{q:`Een snackbar verkoopt ijsjes: ${tbl}. Hoeveel ijsjes zijn er in totaal verkocht?`,a:String(r.a),o:r.o.map(String),u:`Tel alle dagen op: ${v.join(' + ')} = ${a}.`}},
 vermenigvuldigen(){const a1=pick([0.2,0.4,0.5,1.5,2.5,0.25,0.75]),b1=pick([12,16,20,24,30,40]);const a=a1*b1;const r=opts(a,[a*10,a/10,a1+b1,a+1],nl);return{q:`${nl(a1)} × ${b1} = ?`,a:r.a,o:r.o,u:`Reken eerst zonder komma, of denk in delen. ${nl(a1)} × ${b1} = ${r.a}.`}}
});
Object.assign(SKILLNAME,{gemiddelde:'Gemiddelde',oppervlakte:'Oppervlakte en omtrek',schaal:'Schaal en kaart',breukkomma:'Breuken, kommagetallen en procenten',afronden:'Afronden',negatief:'Negatieve getallen',inhoud:'Inhoud',tabel:'Tabellen lezen',vermenigvuldigen:'Keersommen met komma',woordenschat:'Woordenschat',grammatica:'Grammatica',tekstdoel:'Doel van de tekst',conclusie:'Conclusie trekken',volgorde:'Volgorde in een tekst'});
Object.assign(TIPS,{gemiddelde:'Bereken samen het gemiddelde van de rapportcijfers of de temperatuur van deze week.',oppervlakte:'Meet samen een kamer op en reken uit hoeveel vierkante meter vloer erin past.',schaal:'Pak een fietskaart of Google Maps en reken afstanden uit met de schaalbalk.',breukkomma:'Oefen met korting: 1/4 korting is 25% is 0,25 van de prijs.',afronden:'Rond bij boodschappen af op hele euro\'s en schat samen het totaal.',negatief:'Kijk samen naar de weersverwachting in de winter en reken temperatuurverschillen uit.',inhoud:'Meet samen een doos op en reken uit hoeveel liter erin past.',tabel:'Bekijk samen een dienstregeling of sporttabel en stel vragen over de getallen.',vermenigvuldigen:'Reken samen met geld: 0,5 × €12 is de helft van €12.',woordenschat:'Gebruik elke dag een nieuw moeilijk woord in een zin aan tafel.',grammatica:'Zoek samen in een zin: wie doet het, en wat doet hij?',tekstdoel:'Vraag bij een folder of krantenstuk: wil dit je iets leren, overtuigen of vermaken?',conclusie:'Vraag na een verhaal: wat weet je nu, ook al staat het er niet letterlijk?',volgorde:'Laat je kind na het lezen in eigen woorden vertellen wat er eerst, daarna en als laatste gebeurde.'});
TAAL.push(
 ['werkwoorden','Gisteren ... ik mijn fiets. (repareren)',['repareerde','repareerden','repareerte','repareerd'],'Repareer eindigt op r, die zit niet in \'t kofschip. Dus -de: repareerde.'],
 ['werkwoorden','Hij heeft de hele middag ... (fietsen)',['gefietst','gefietsd','gefiets','gefietste'],'Fietste met een t (s zit in \'t kofschip). Dus gefietst.'],
 ['werkwoorden','Jullie ... morgen naar de dierentuin. (gaan)',['gaan','gaat','gaad','ga'],'Bij jullie, wij en zij (meer) hoort de hele stam + en: gaan.'],
 ['werkwoorden','Het meisje ... haar broertje. (helpen)',['helpt','help','helpd','helpdt'],'Het meisje = zij. Stam + t: help + t = helpt.'],
 ['werkwoorden','Hoe laat ... de bus? (vertrekken)',['vertrekt','vertrek','vertrekd','vertrekdt'],'De bus = hij. Stam + t: vertrekt.'],
 ['werkwoorden','Wij ... vorig jaar in Spanje. (wonen)',['woonden','woonde','woonten','woonte'],'Verleden tijd meervoud. Woon eindigt op n, niet in \'t kofschip: woonden.'],
 ['werkwoorden','De taart is snel ... (verdwijnen)',['verdwenen','verdwijnd','verdwijnt','verdween'],'Verdwijnen is een sterk werkwoord. Het voltooid deelwoord is verdwenen.'],
 ['werkwoorden','... je het antwoord al? (weten)',['Weet','Weett','Weed','Weten'],'Je staat achter het werkwoord, dus geen extra t. De stam is al weet.'],
 ['werkwoorden','Mijn moeder ... elke ochtend koffie. (zetten)',['zet','zett','zetd','zetten'],'Stam zet + t = zet. Twee keer t schrijf je niet.'],
 ['werkwoorden','De hond had de bal ... (pakken)',['gepakt','gepakd','gepak','gepakte'],'Pakte met een t (k zit in \'t kofschip). Dus gepakt.'],
 ['spelling','Welk woord is goed geschreven?',['enthousiast','entousiast','enthousiasd','entoesiast'],'Enthousiast schrijf je met th en ou.'],
 ['spelling','Welk woord is goed geschreven?',['chauffeur','sjoffeur','chauffeuer','chaufeur'],'Chauffeur komt uit het Frans: ch, au en ff.'],
 ['spelling','Welk woord is goed geschreven?',['restaurant','restaurand','restorant','restaurang'],'Restaurant: au klinkt als o, en het eindigt op t.'],
 ['spelling','Welk woord is goed geschreven?',['ideeën','ideeen','idee\'en','ideëen'],'Bij ideeën komt een trema op de e om de klanken uit elkaar te houden.'],
 ['spelling','Welk woord is goed geschreven?',['auto\'s','autos','auto’es','autoos'],'Woorden op een a, i, o, u of y krijgen in het meervoud een apostrof: auto\'s.'],
 ['spelling','Welk woord is goed geschreven?',['geïnteresseerd','geinteresseerd','geïntresseerd','geïnteressseerd'],'Trema op de i, want ge-in hoort niet samen. En dubbel s.'],
 ['spelling','Welk woord is goed geschreven?',['nieuwsgierig','nieuwsgirig','nieuwsgierich','niewsgierig'],'Nieuwsgierig: met ie twee keer en eindigt op -ig.'],
 ['spelling','Welk woord is goed geschreven?',['politieagent','politie agent','politie-agent','polietieagent'],'Samenstellingen schrijf je aan elkaar: politieagent.'],
 ['leestekens','Welke zin is goed?',['Wat een mooie dag!','Wat een mooie dag?','wat een mooie dag!','Wat een mooie dag,'],'Een uitroep eindigt met een uitroepteken en begint met een hoofdletter.'],
 ['leestekens','Welke zin is goed?',['Op dinsdag 4 maart gaan we naar Parijs.','Op Dinsdag 4 Maart gaan we naar Parijs.','op dinsdag 4 maart gaan we naar parijs.','Op dinsdag 4 maart gaan we naar parijs.'],'Dagen en maanden krijgen geen hoofdletter, plaatsnamen wel.'],
 ['leestekens','Welke zin is goed?',['Omdat het regent, blijven we binnen.','Omdat het regent blijven, we binnen.','Omdat, het regent blijven we binnen.','omdat het regent, blijven we binnen.'],'Tussen twee persoonsvormen zet je vaak een komma: regent, blijven.'],
 ['woordenschat','Wat betekent "aarzelen"?',['twijfelen','hard rennen','luid lachen','iets kopen'],'Aarzelen betekent dat je twijfelt en nog niet weet wat je gaat doen.'],
 ['woordenschat','Wat betekent "noodzakelijk"?',['nodig','gevaarlijk','gezellig','verboden'],'Noodzakelijk betekent dat iets echt nodig is.'],
 ['woordenschat','Wat betekent "de knoop doorhakken"?',['een besluit nemen','iets kapotmaken','gaan naaien','ruzie maken'],'Als je de knoop doorhakt, neem je eindelijk een besluit.'],
 ['woordenschat','Wat betekent "voorzichtig"?',['met zorg, oplettend','heel snel','boos','vroeg in de ochtend'],'Voorzichtig betekent dat je goed oplet om geen fouten of schade te maken.'],
 ['woordenschat','Wat is het tegenovergestelde van "verplicht"?',['vrijwillig','belangrijk','moeilijk','gezond'],'Verplicht moet. Vrijwillig mag, maar hoeft niet.'],
 ['woordenschat','Wat betekent "met de deur in huis vallen"?',['meteen zeggen waar het om gaat','struikelen bij de deur','te laat komen','iets vergeten'],'Je vertelt direct waar het om gaat, zonder eerst eromheen te praten.'],
 ['woordenschat','Wat betekent "tijdelijk"?',['voor een korte tijd','voor altijd','op tijd','te laat'],'Tijdelijk betekent dat iets maar een tijdje duurt.'],
 ['grammatica','Wat is de persoonsvorm in: "Morgen gaan wij zwemmen."',['gaan','morgen','wij','zwemmen'],'Maak de zin vragend: Gaan wij morgen zwemmen? Het woord dat vooraan komt is de persoonsvorm: gaan.'],
 ['grammatica','Wat is het onderwerp in: "De oude hond slaapt in de mand."',['De oude hond','slaapt','in de mand','oude'],'Wie of wat slaapt? De oude hond. Dat is het onderwerp.'],
 ['grammatica','Welk woord is een bijvoeglijk naamwoord in: "Ik eet een rode appel."',['rode','eet','appel','Ik'],'Een bijvoeglijk naamwoord zegt iets over een zelfstandig naamwoord: rode zegt iets over de appel.'],
 ['grammatica','Wat is het lijdend voorwerp in: "Sara leest een spannend boek."',['een spannend boek','Sara','leest','spannend'],'Vraag: wie of wat + gezegde + onderwerp? Wat leest Sara? Een spannend boek.']
);
LEZEN.push(
 {t:'De ijsbaan',p:'Elk jaar in december komt er een ijsbaan op het plein. Kinderen tot 12 jaar mogen op woensdagmiddag gratis schaatsen. Je moet wel handschoenen dragen, anders mag je niet het ijs op. Schaatsen huren kost 3 euro. De ijsbaan is open van 10 uur tot 8 uur \'s avonds.',q:[
  ['tekstdoel','Wat is het doel van deze tekst?',['Informeren over de ijsbaan','Je overtuigen om te gaan schaatsen','Een grappig verhaal vertellen','Uitleggen hoe je schaatst'],'De tekst geeft vooral informatie: wanneer, hoe duur en welke regels.'],
  ['conclusie','Tim is 11 jaar en heeft geen handschoenen. Wat klopt?',['Hij mag niet het ijs op','Hij mag gratis schaatsen','Hij moet 3 euro betalen','Hij mag alleen \'s avonds'],'Zonder handschoenen mag je niet het ijs op, ook als je jonger bent dan 12.']]},
 {t:'Bijen in de stad',p:'Steeds meer mensen houden bijen op het dak van hun huis. In de stad bloeien veel verschillende bloemen en bomen, en er worden minder gifstoffen gebruikt dan op het platteland. Daardoor gaat het met stadsbijen vaak goed. Toch zijn er ook zorgen. Als er te veel honingbijen komen, blijft er minder voedsel over voor wilde bijen.',q:[
  ['hoofdgedachte','Wat is de hoofdgedachte?',['Bijen in de stad hebben voordelen, maar te veel honingbijen is een probleem','Honing uit de stad is lekkerder','Wilde bijen wonen op daken','Op het platteland zijn geen bloemen'],'De tekst noemt eerst wat goed gaat en daarna een zorg. Samen is dat de hoofdgedachte.'],
  ['verwijswoord','"Daardoor gaat het met stadsbijen vaak goed." Waar verwijst "daardoor" naar?',['Veel bloemen en minder gifstoffen','De daken van huizen','De zorgen over wilde bijen','Het platteland'],'Daardoor wijst terug naar de zin ervoor: veel bloemen en minder gif.'],
  ['woordbetekenis','Wat betekent "gifstoffen" hier?',['Middelen die schadelijk zijn voor dieren en planten','Soorten honing','Bloemen op het dak','Kleren van imkers'],'Gifstoffen zijn stoffen die schade doen, zoals bestrijdingsmiddelen.']]},
 {t:'Mobiel op school',p:'Op onze school mogen leerlingen in de pauze geen mobiel meer gebruiken. De directeur zegt dat kinderen nu meer met elkaar spelen. Ik vind dat een goede regel, want het is nu veel gezelliger op het plein. Sommige ouders vinden het lastig, omdat ze hun kind niet kunnen bereiken. Daarom mag je in noodgevallen de telefoon van de administratie gebruiken.',q:[
  ['feitmening','Welke zin is een mening?',['Ik vind dat een goede regel.','Leerlingen mogen in de pauze geen mobiel gebruiken.','In noodgevallen mag je de telefoon van de administratie gebruiken.','Sommige ouders vinden het lastig.'],'"Ik vind" laat zien dat het een mening is van de schrijver.'],
  ['conclusie','Waarom mag je de telefoon van de administratie gebruiken?',['Zodat ouders hun kind toch kunnen bereiken in een noodgeval','Omdat die sneller is','Omdat de directeur dat leuk vindt','Om spelletjes te spelen'],'De tekst noemt dat ouders hun kind niet kunnen bereiken. De oplossing is de telefoon van de administratie.']]},
 {t:'Het verloren kistje',p:'Mila vond op zolder een oud kistje. Het slot was verroest. Met de hulp van opa kreeg ze het open. In het kistje lagen brieven van haar overgrootmoeder uit 1944. Mila las ze aandachtig. Daarna wist ze waarom opa altijd stil werd als het over de oorlog ging.',q:[
  ['volgorde','Wat gebeurde er eerst?',['Mila vond het kistje op zolder','Mila las de brieven','Opa hielp het kistje open te maken','Mila begreep waarom opa stil werd'],'Kijk naar de volgorde in de tekst: eerst vinden, dan openmaken, dan lezen.'],
  ['conclusie','Waar gaan de brieven waarschijnlijk over?',['Over de oorlog','Over een vakantie','Over school','Over het kistje zelf'],'De brieven zijn uit 1944 en daarna begrijpt Mila iets over de oorlog. Dat staat er niet letterlijk, maar je kunt het afleiden.']]},
 {t:'Een stoeptegel minder',p:'De gemeente wil dat inwoners tegels uit hun tuin halen en er planten voor in de plaats zetten. Als het hard regent, kan het water dan beter de grond in. Zo komen straten minder snel onder water te staan. Wie meedoet, kan gratis een zak tuinaarde ophalen bij de milieustraat.',q:[
  ['tekstdoel','Wat wil de gemeente met deze tekst?',['Mensen overhalen om tegels te vervangen door planten','Uitleggen hoe regen ontstaat','Vertellen waar de milieustraat is','Een grap maken over tuinen'],'De gemeente geeft een reden en een beloning. Ze wil mensen overhalen mee te doen.'],
  ['woordbetekenis','Wat betekent "inwoners"?',['Mensen die in de gemeente wonen','Mensen die in een tuin werken','Medewerkers van de gemeente','Toeristen'],'Inwoners zijn de mensen die ergens wonen.']]},
 {t:'Spelen in het donker',p:'In Noorwegen is het in de winter bijna de hele dag donker. Toch spelen kinderen daar gewoon buiten. Ze dragen een lampje op hun jas en reflecterende kleding. Scholen hebben verlichte speelpleinen. Noorse ouders zeggen vaak: er bestaat geen slecht weer, alleen slechte kleding.',q:[
  ['hoofdgedachte','Waar gaat de tekst vooral over?',['Hoe kinderen in Noorwegen ook in het donker buiten spelen','Waarom het in Noorwegen koud is','Hoe je een lampje maakt','Noorse scholen in de zomer'],'Alle zinnen gaan over buiten spelen in het donker.'],
  ['woordbetekenis','Wat betekent "reflecterende kleding"?',['Kleding die licht terugkaatst','Kleding die warm houdt','Kleding met zakken','Oude kleding'],'Reflecterend betekent dat het licht terugkaatst, zodat je goed gezien wordt.']]}
);

if(location.hash==='#selftest')window.__selftest=()=>{const bad=[];for(const k in GEN)for(let i=0;i<400;i++){const q=GEN[k]();if(q.o.length!==4||!q.o.includes(q.a)||new Set(q.o).size!==4||/NaN|undefined|Infinity/.test(JSON.stringify(q)))bad.push([k,q.q,q.a,q.o])}TAAL.forEach(t=>{if(new Set(t[2]).size!==4)bad.push(['taal',t[1],t[2]])});LEZEN.forEach(l=>l.q.forEach(t=>{if(new Set(t[2]).size!==4)bad.push(['lezen',t[1]])}));return {bad:bad.slice(0,12),n:bad.length,gen:Object.keys(GEN).length,taal:TAAL.length,lezen:LEZEN.length,leesvragen:LEZEN.reduce((a,l)=>a+l.q.length,0)}};
function bankQ(item,skill){const [s,q,o,u]=item;return{skill:s||skill,q,a:o[0],o:shuf(o.filter((v,i,arr)=>arr.indexOf(v)===i)),u}}
/* ---------- inhoud uit content.js ---------- */
const TKC=window.TK_CONTENT||{uitleg:{},taal:[],lezen:[],engels:[],plannen:[]};
TAAL.push(...TKC.taal);LEZEN.push(...TKC.lezen);
const UITLEG=TKC.uitleg;
for(const k in UITLEG){if(!SKILLNAME[k])SKILLNAME[k]=UITLEG[k].titel;if(!TIPS[k])TIPS[k]=UITLEG[k].ouder}
Object.assign(SUBNAME,{tafels:'Tafels',brugklas:'Brugklas',zomer:'Zomer',proef:'Proeftoets',instap:'Instaptoets'});
const REKEN=Object.keys(GEN);
const BASIC=['kommagetallen','geld','tijd','meten','afronden','tabel','vermenigvuldigen','delen','gemiddelde'];
const XGEN={
 tafels(t){t=t||rnd(2,10);const b=rnd(2,10);const a=t*b;const r=opts(a,[a+t,a-t,a+b,(t+1)*b]);return{q:`${t} × ${b} = ?`,a:String(r.a),o:r.o.map(String),u:`${t} × ${b} = ${a}. Tip: ${b} × ${t} is hetzelfde.`,tafel:t,type:true}},
 engels(){const pair=pick(TKC.engels);const dir=Math.random()<.5;const others=shuf(TKC.engels.filter(x=>x!==pair)).slice(0,3);if(dir)return{q:`Wat is "${pair[0]}" in het Engels?`,a:pair[1],o:shuf([pair[1],...others.map(x=>x[1])]),u:`${pair[0]} = ${pair[1]}.`};return{q:`Wat betekent "${pair[1]}"?`,a:pair[0],o:shuf([pair[0],...others.map(x=>x[0])]),u:`${pair[1]} = ${pair[0]}.`}}
};
function skillQ(k){
  if(GEN[k]){return{sub:'rekenen',skill:k,...GEN[k]()}}
  if(k==='tafels')return{sub:'tafels',skill:'tafels',...XGEN.tafels()};
  if(k==='engels')return{sub:'brugklas',skill:'engels',...XGEN.engels()};
  if(k==='plannen')return{sub:'brugklas',...bankQ(pick(TKC.plannen))};
  const t=TAAL.filter(x=>x[0]===k);if(t.length)return{sub:'taal',...bankQ(pick(t))};
  const L=LEZEN.filter(x=>x.q.some(q=>q[0]===k));if(L.length){const tx=pick(L);return{sub:'lezen',passage:tx,...bankQ(pick(tx.q.filter(q=>q[0]===k)))}}
  return null;
}
function findBank(q){const t=TAAL.find(x=>x[1]===q);if(t)return{sub:'taal',...bankQ(t)};for(const tx of LEZEN){const it=tx.q.find(x=>x[1]===q);if(it)return{sub:'lezen',passage:tx,...bankQ(it)}}const pl=TKC.plannen.find(x=>x[1]===q);if(pl)return{sub:'brugklas',...bankQ(pl)};return null}
function weakSkills(p){const sk={};(p.log||[]).slice(-300).forEach(x=>{(sk[x.skill]=sk[x.skill]||{n:0,no:0});sk[x.skill].n++;if(!x.ok)sk[x.skill].no++});return Object.entries(sk).filter(([k,v])=>v.no>0).sort((a,b)=>b[1].no/b[1].n-a[1].no/a[1].n).slice(0,3).map(x=>x[0])}
function levelOf(p){const l=(p.log||[]).filter(x=>x.sub==='rekenen').slice(-60);if(l.length<10)return p.groep>=8?2:1;const a=l.filter(x=>x.ok).length/l.length;let lv=a>=.8?3:a>=.6?2:1;if(p.groep<8&&lv===3&&a<.9)lv=2;return lv}
function pickReken(p){const w=p?weakSkills(p).filter(x=>GEN[x]):[];if(w.length&&Math.random()<.35)return pick(w);const lv=p?levelOf(p):2;const adv=REKEN.filter(k=>!BASIC.includes(k));if(lv===1)return Math.random()<.75?pick(BASIC):pick(adv);if(lv===2)return Math.random()<.5?pick(BASIC):pick(adv);return Math.random()<.25?pick(BASIC):pick(adv)}
const typeable=a=>/^[€\s]*-?[\d.]+(,\d+)?(\s?[a-z°²%]+.*)?$/i.test(a)&&!/:/.test(a);
const normNum=s=>{s=String(s).replace(/[€\s]/g,'').replace(/[a-z°²%]+.*$/i,'');if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'');return parseFloat(s.replace(',','.'))};
function unitOf(a){const m=String(a).match(/[a-z°²%]+.*$/i);return m?m[0]:''}
function rekenQ(p,k){const g=GEN[k]();const q={sub:'rekenen',skill:k,...g};const lv=p?levelOf(p):2;if(typeable(q.a)&&Math.random()<(lv>=3?.5:lv===2?.3:.12))q.type=true;return q}
function longText(){const L=LEZEN.filter(x=>x.lang);return L.length?pick(L):pick(LEZEN)}
function srsDue(p){const now=Date.now();return Object.values(p.srs||{}).filter(x=>x.due<=now)}
function makeRound(sub,n=10){
  const p=P();const out=[];
  if(sub==='fout'){
    for(const s of srsDue(p).slice(0,n)){const q=s.q?findBank(s.q):skillQ(s.skill);if(q){q.srs=s.k;if(q.sub==='rekenen'&&typeable(q.a))q.type=Math.random()<.4;out.push(q)}}
    const w=weakSkills(p);let i=0;while(out.length<n&&w.length){const q=skillQ(w[i++%w.length]);if(q)out.push(q);if(i>40)break}
    return out;
  }
  if(sub==='tafels'){const weakT=tafelWeak(p);for(let i=0;i<20;i++)out.push({sub:'tafels',skill:'tafels',...XGEN.tafels(weakT.length&&Math.random()<.5?pick(weakT):rnd(2,10))});return out}
  if(sub==='brugklas'){for(let i=0;i<n;i++)out.push(i%3===2?skillQ('plannen'):skillQ('engels'));return out}
  if(sub==='proef'){
    shuf(REKEN).slice(0,16).forEach(k=>out.push(rekenQ(null,k)));
    shuf(TAAL).slice(0,12).forEach(t=>out.push({sub:'taal',...bankQ(t)}));
    const lt=longText();lt.q.forEach(it=>out.push({sub:'lezen',passage:lt,...bankQ(it)}));
    shuf(LEZEN.filter(x=>x!==lt&&!x.lang)).slice(0,3).forEach(tx=>out.push({sub:'lezen',passage:tx,...bankQ(pick(tx.q))}));
    out.forEach(q=>q.type=false);return out;
  }
  if(sub==='instap'){shuf(BASIC).slice(0,3).concat(shuf(REKEN.filter(k=>!BASIC.includes(k))).slice(0,3)).forEach(k=>out.push(rekenQ(null,k)));shuf(TAAL).slice(0,3).forEach(t=>out.push({sub:'taal',...bankQ(t)}));shuf(LEZEN).slice(0,3).forEach(tx=>out.push({sub:'lezen',passage:tx,...bankQ(pick(tx.q))}));out.forEach(q=>q.type=false);return out}
  if(sub.startsWith('skill:')){const k=sub.slice(6);for(let i=0;i<8;i++){const q=GEN[k]?rekenQ(p,k):skillQ(k);if(q)out.push(q)}return out}
  const add=s=>{
    if(s==='rekenen')out.push(rekenQ(p,pickReken(p)));
    if(s==='taal'){const wt=p?weakSkills(p).filter(x=>TAAL.some(t=>t[0]===x)):[];const pool=(wt.length&&Math.random()<.35)?TAAL.filter(t=>wt.includes(t[0])):TAAL;out.push({sub:s,...bankQ(pick(pool))})}
    if(s==='lezen'){const t=Math.random()<.2?longText():pick(LEZEN.filter(x=>!x.lang));out.push({sub:s,passage:t,...bankQ(pick(t.q))})}
  };
  const pattern=sub==='zomer'?['rekenen','taal','rekenen','lezen','taal']:['rekenen','rekenen','taal','lezen'];
  for(let i=0;i<n;i++)add(sub==='mix'||sub==='zomer'?pattern[i%pattern.length]:sub);
  return out;
}
function tafelWeak(p){const st={};(p.log||[]).filter(x=>x.skill==='tafels'&&x.tafel).slice(-300).forEach(x=>{(st[x.tafel]=st[x.tafel]||[]).push(x.ok)});const w=[];for(let t=2;t<=10;t++){const a=(st[t]||[]).slice(-10);if(a.length<8||a.filter(Boolean).length<8)w.push(t)}return w}
const owns=(p,f)=>(p&&p.owned&&p.owned.includes(f))||(S.settings.owned||[]).includes(f);
const inTrial=p=>Date.now()-(p.created||Date.now())<7*864e5;
const hasPass=p=>p.paid||S.settings.paid||owns(p,'toetspas')||inTrial(p);


/* ---------- views ---------- */
let cur=null;
function show(v){document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));scrollTo(0,0);if(R[v])R[v]()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;sTap();const v=g.dataset.go;if(v==='gate')return openGate();show(v)});
const P=()=>S.profiles.find(p=>p.id===cur);
const roundsToday=p=>(p.rounds||[]).filter(r=>dayKey(r.t)===dayKey(Date.now())).length;
const starsOf=p=>(p.rounds||[]).reduce((a,r)=>a+r.stars,0);
const daysLeft=()=>Math.max(0,Math.ceil((TOETS-new Date())/864e5));

const R={
 welkom(){
  $('#heroScene').innerHTML=scene();
  $('#profiles').innerHTML=S.profiles.map(p=>`<button class="prof" data-id="${esc(p.id)}">${frog(p.c,84)}<b>${esc(p.name)}</b><small>Groep ${esc(p.groep)} · <span class="num">${starsOf(p)}</span> sterren</small></button>`).join('')+`<button class="prof add" id="addProf"><span><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><br>Nieuw kind</span></button>`;
 },
 home(){
  const p=P();if(!p)return show('welkom');
  $('#hiName').textContent='Hoi '+p.name+'!';
  const d=daysLeft();$('#hiSub').textContent=p.groep==8?(d>0?`Nog ${d} dagen tot de doorstroomtoets`:'Toetsperiode! Je kunt het.'):p.groep==7?'Groep 7: bouw je basis voor de doorstroomtoets':`Groep ${p.groep}: alvast oefenen voor later`;
  $('#starChip').innerHTML=`<span style="width:22px;height:22px;display:inline-block">${star()}</span>${starsOf(p)}`;
  soundIcon();
  $('#path').innerHTML=pathSVG(p);
  const acc=s=>{const l=(p.log||[]).filter(x=>x.sub===s).slice(-40);return l.length?Math.round(l.filter(x=>x.ok).length/l.length*100):0};
  $('#subjects').innerHTML=['rekenen','taal','lezen'].map(s=>`<button class="subj" data-sub="${s}">${ICON[s]}<b>${SUBNAME[s]}</b><div class="meter"><i style="width:${acc(s)}%"></i></div><small class="num">${acc(s)}% goed</small></button>`).join('');
  const rt=roundsToday(p),mx=limitFor(p),done=rt>=mx;
  const first=!(p.log||[]).length&&!p.instapDone;
  $('#instapCard').style.display=first?'flex':'none';
  $('#dailyBtn').disabled=done;document.querySelectorAll('.subj').forEach(b=>b.disabled=done);
  const due=srsDue(p).length,nw=(p.log||[]).slice(-300).filter(x=>!x.ok).length;
  const fb=$('#foutBtn');fb.style.display=(due||nw>=3)?'flex':'none';fb.disabled=done;fb.innerHTML=`Oefen je lastige vragen${due?` <span class="pill y num">${due}</span>`:''}`;
  // extra tegels
  const proefToday=(p.rounds||[]).some(r=>r.sub==='proef'&&dayKey(r.t)===dayKey(Date.now()));
  const tiles=[];
  tiles.push(`<button class="tile" data-act="uitleg"><span class="ti">${ICON.uitleg}</span><b>Uitleg</b><small>Hoe werkt het?</small></button>`);
  if(hasPass(p))tiles.push(`<button class="tile" data-act="proef" ${proefToday?'disabled':''}><span class="ti">${ICON.proef}</span><b>Proeftoets</b><small>${proefToday?'Morgen weer':'Zoals de echte toets'}</small></button>`);
  if(owns(p,'tafels'))tiles.push(`<button class="tile" data-act="tafels" ${done?'disabled':''}><span class="ti">${ICON.tafels}</span><b>Tafeldiploma</b><small>${9-tafelWeak(p).length} van 9 tafels</small></button>`);
  if(owns(p,'brugklas'))tiles.push(`<button class="tile" data-act="brugklas" ${done?'disabled':''}><span class="ti">${ICON.brugklas}</span><b>Brugklas</b><small>Engels en plannen</small></button>`);
  if(owns(p,'zomer')){const zd=(p.rounds||[]).filter(r=>r.sub==='zomer');const zToday=zd.some(r=>dayKey(r.t)===dayKey(Date.now()));tiles.push(`<button class="tile" data-act="zomer" ${zToday?'disabled':''}><span class="ti">${ICON.zomer}</span><b>Zomerdag ${Math.min(30,zd.length+(zToday?0:1))}</b><small>${zd.length} van 30 klaar</small></button>`)}
  $('#tiles').innerHTML=tiles.join('');
  // dag, weekdoel, beloning
  const dow=((new Date().getDay()+6)%7)+1;const planDay=!p.planDays||p.planDays.includes(dow);
  const wk=Math.round((p.log||[]).filter(x=>x.t>Date.now()-7*864e5).reduce((a,x)=>a+x.ms,0)/60000),goal=p.weekGoal||60;
  const txt=done?(hasPass(p)||limitFor(p)>1?'Je hebt vandaag genoeg geoefend. Lekker buiten spelen! Morgen weer verder.':'Je gratis sprong van vandaag is klaar. Morgen kun je weer!'):`${planDay?'Vandaag is een oefendag. ':''}Vandaag ${rt} van ${mx} ${mx===1?'sprong':'sprongen'} gedaan.`+(p.className?` · ${p.className}`:'');
  {const hp=$('#homePeek');if(hp&&hp.dataset.c!==p.c){hp.dataset.c=p.c;hp.innerHTML=frog(p.c,96);delete hp.dataset.shown;delete hp.dataset.t}}
  $('#homeNote').innerHTML=esc(txt)+`<span class="wk"><span>Weekdoel</span><span class="meter"><i style="width:${Math.min(100,wk/goal*100)}%"></i></span><b class="num">${wk} / ${goal} min</b></span>`+(p.reward?`<span class="reward">${wk>=goal?'Doel gehaald! Je beloning:':'Haal je weekdoel en je krijgt:'} <b>${esc(p.reward)}</b></span>`:'');
 },
 admin(){renderAdmin()}
};
function scene(){let s='<rect width="760" height="150" fill="none"/>';const pads=[[90,110,58],[250,90,48],[410,118,62],[575,95,50],[700,120,40]];pads.forEach(([x,y,r],i)=>{s+=`<ellipse cx="${x}" cy="${y+6}" rx="${r}" ry="${r*.32}" fill="rgba(0,0,0,.12)"/><path d="M${x} ${y} m-${r} 0 a${r} ${r*.34} 0 1 0 ${r*2} 0 a${r} ${r*.34} 0 0 0 -${r*.9} -${r*.3} L${x} ${y} Z" fill="${i%2?'#3DBB70':'#2E9E5B'}"/>`});const cs=S.profiles.length?S.profiles.map(p=>p.c):['#2E9E5B','#F2613F','#FFC531'];cs.slice(0,4).forEach((c,i)=>{const [x,y]=pads[i+(i>1?1:0)]||pads[i];s+=`<g transform="translate(${x-34},${y-70})">${frog(c,68).replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`.replace('<g transform',`<g transform`)});return s.replace(/<g transform="translate\(([^)]+)\)">/g,'<g transform="translate($1) scale(.68)">')}
function pathSVG(p){
  const done=(p.rounds||[]).length;const lvl=Math.floor(done/10);const pos=done%10;
  const pts=[];for(let i=0;i<10;i++){const row=i<5?0:1;const c=row?9-i:i;pts.push([90+c*145,row?205:95])}
  let s='';const d='M'+pts.map(q=>q.join(' ')).join(' L');
  s+=`<path d="${d}" stroke="rgba(255,255,255,.25)" stroke-width="8" stroke-dasharray="2 18" stroke-linecap="round" fill="none"/>`;
  pts.forEach(([x,y],i)=>{const on=i<pos;const r=i===9?56:46;s+=`<ellipse cx="${x}" cy="${y+8}" rx="${r}" ry="${r*.36}" fill="rgba(0,0,0,.15)"/><path d="M${x} ${y} L${x+r*.55} ${y-r*.3} A${r} ${r*.36} 0 1 1 ${x+r*.2} ${y-r*.36} Z" fill="${on?'#3DBB70':'rgba(255,255,255,.17)'}"/>`;if(i===9)s+=`<text x="${x}" y="${y-46}" text-anchor="middle" fill="#fff" font-family="Baloo 2" font-weight="800" font-size="26">${p.groep==8?'Toets!':'Level '+(lvl+2)}</text>`;if(on)s+=`<g transform="translate(${x-13},${y-14}) scale(1.1)">${star().replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`});
  const [fx,fy]=pts[Math.min(pos,9)];
  s+=`<g transform="translate(${fx-50},${fy-92})"><g transform="scale(1)">${frog(p.c,100).replace(/<svg[^>]*>|<\/svg>/g,'')}</g></g>`;
  s+=`<text x="745" y="30" text-anchor="end" fill="#fff" opacity=".85" font-family="Nunito" font-weight="800" font-size="24">Level ${lvl+1} · ${pos} van 10</text>`;
  return s;
}
function soundIcon(){$('#soundBtn').innerHTML=S.settings.sound?'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'}
$('#soundBtn').onclick=()=>{S.settings.sound=!S.settings.sound;save();soundIcon();sTap()};

/* profielen */
let draft={c:COLORS[0],groep:8};
$('#profiles').addEventListener('click',e=>{const b=e.target.closest('.prof');if(!b)return;sTap();if(b.id==='addProf'){draft={c:pick(COLORS),groep:8};$('#nName').value='';$('#nSave').disabled=true;renderNew();show('nieuw');return}cur=b.dataset.id;show('home')});
function renderNew(){$('#newFrog').innerHTML=frog(draft.c,130);$('#swatches').innerHTML=COLORS.map(c=>`<button class="sw" aria-label="Kleur" aria-pressed="${c===draft.c}" data-c="${c}"><span style="width:36px;height:36px;border-radius:12px;background:${c};display:block"></span></button>`).join('');document.querySelectorAll('#groepSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==draft.groep))}
$('#swatches').addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;sTap();draft.c=b.dataset.c;renderNew()});
$('#groepSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sTap();draft.groep=+b.dataset.g;renderNew()});
$('#nName').addEventListener('input',e=>$('#nSave').disabled=e.target.value.trim().length<2);
$('#nSave').onclick=()=>{const p={id:'k'+Date.now().toString(36),name:$('#nName').value.trim(),c:draft.c,groep:draft.groep,created:Date.now(),log:[],rounds:[]};S.profiles.push(p);save();cur=p.id;sGood();show('home')};

/* quiz */
let Q=null;
$('#subjects').addEventListener('click',e=>{const b=e.target.closest('.subj');if(!b||b.disabled)return;sTap();start(b.dataset.sub)});
$('#dailyBtn').onclick=()=>{sTap();start('mix')};
$('#foutBtn').onclick=()=>{sTap();start('fout')};
$('#instapBtn').onclick=()=>{sTap();start('instap')};
$('#tiles').addEventListener('click',e=>{const b=e.target.closest('.tile');if(!b||b.disabled)return;sTap();const a=b.dataset.act;if(a==='uitleg')return openUitlegList();if(a==='proef'){$('#proefModal').classList.add('on');return}start(a)});
$('#proefGo').onclick=()=>{$('#proefModal').classList.remove('on');start('proef')};
$('#proefCancel').onclick=()=>$('#proefModal').classList.remove('on');
function speak(){const it=Q&&Q.items[Q.i];if(!it)return;try{const ss=window.speechSynthesis;ss.cancel();const txt=(it.passage?it.passage.t+'. '+it.passage.p+' ':'')+it.q+(it.type?'':' '+it.o.map((o,i)=>'ABCD'[i]+': '+o).join('. '));const u=new SpeechSynthesisUtterance(txt.replace(/\.\.\./g,' puntje puntje puntje '));u.lang='nl-NL';u.rate=.92;const v=ss.getVoices().find(v=>/^nl/i.test(v.lang));if(v)u.voice=v;ss.speak(u)}catch(e){}}
let timerH=null;
function start(sub){
  const items=makeRound(sub);if(!items.length)return;
  Q={sub,items,i:0,res:[],t0:Date.now(),qt:Date.now(),fast:0,exam:sub==='proef',tries:0};
  clearInterval(timerH);$('#timer').style.display='none';
  if(Q.exam){Q.end=Date.now()+45*60000;$('#timer').style.display='inline-flex';const tick=()=>{if(!Q||!Q.exam){clearInterval(timerH);return}const left=Math.max(0,Q.end-Date.now());$('#timer').textContent=String(Math.floor(left/60000)).padStart(2,'0')+':'+String(Math.floor(left/1000)%60).padStart(2,'0');$('#timer').classList.toggle('low',left<300000);if(!left){clearInterval(timerH);finish()}};tick();timerH=setInterval(tick,1000)}
  show('quiz');renderQ();
}
function renderQ(){
  const it=Q.items[Q.i];Q.tries=0;
  $('#dots').innerHTML=Q.items.length>20?`<span class="prog num">Vraag ${Q.i+1} van ${Q.items.length}</span><span class="pbar"><i style="width:${Q.i/Q.items.length*100}%"></i></span>`:Q.items.map((_,i)=>`<i class="${i<Q.i?(Q.exam?'ok':Q.res[i]?'ok':'no'):i===Q.i?'cur':''}"></i>`).join('');
  $('#qTag').textContent=(SUBNAME[it.sub]||'')+' · '+(SKILLNAME[it.skill]||'');
  $('#qPassage').innerHTML=it.passage?`<div class="passage${it.passage.lang?' long':''}"><b>${esc(it.passage.t)}</b><br>${esc(it.passage.p).replace(/\n\n/g,'<br><br>')}</div>`:'';
  $('#qText').textContent=it.q;
  if(it.type){
    const u=unitOf(it.a);
    $('#opts').innerHTML=`<form class="typeq" id="typeForm"><label class="sr" for="typeIn">Jouw antwoord</label><div class="typerow">${/^€/.test(it.a)?'<span class="unit">€</span>':''}<input id="typeIn" class="t num" inputmode="decimal" autocomplete="off" placeholder="Typ je antwoord">${u?`<span class="unit">${esc(u)}</span>`:''}</div><button class="big" type="submit">Controleer</button><button class="ghost" type="button" id="toChoice">Liever kiezen uit 4 antwoorden</button></form>`;
    setTimeout(()=>{const i=$('#typeIn');if(i)i.focus()},60);
  }else{
    $('#opts').innerHTML=it.o.map((o,i)=>`<button class="opt" data-v="${esc(o)}"><span class="k">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('');
  }
  $('#fb').className='fb';$('#nextBtn').style.display='none';$('#uitlegBtn').style.display='none';Q.qt=Date.now();Q.locked=false;
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  if(P()&&P().voorlezen)setTimeout(speak,250);
}
$('#opts').addEventListener('submit',e=>{e.preventDefault();const v=$('#typeIn').value.trim();if(!v)return;const it=Q.items[Q.i];answer(Math.abs(normNum(v)-normNum(it.a))<1e-6,v,null)});
$('#opts').addEventListener('click',e=>{
  if(e.target.id==='toChoice'){Q.items[Q.i].type=false;renderQ();return}
  const b=e.target.closest('.opt');if(!b||Q.locked||b.disabled)return;
  answer(b.dataset.v===Q.items[Q.i].a,b.dataset.v,b);
});
function hintFor(it){const u=UITLEG[it.skill];if(u)return u.stappen[0];return (it.u||'').split('. ')[0]+'.'}
function answer(ok,given,btn){
  const it=Q.items[Q.i];const p=P();
  const ms=Date.now()-Q.qt;
  if(Q.tries===0){
    const fast=ms<(it.passage?6000:2500);Q.fast=fast?Q.fast+1:0;Q.ff=Q.ff||[];Q.ff[Q.i]=Q.fast>=3;Q.res[Q.i]=ok;
    p.log.push({t:Date.now(),sub:it.sub,skill:it.skill,ok,ms:Math.min(ms,120000),fast,q:it.q.slice(0,90),g:String(given).slice(0,40),a:it.a,tafel:it.tafel});
    if(p.log.length>2000){const cut=p.log.length-2000;p.log=p.log.slice(cut);p.sl=Math.max(0,(p.sl||0)-cut)}
    // herhalen op het juiste moment (1, 3, 7 dagen)
    p.srs=p.srs||{};const key=it.passage||TAAL.some(t=>t[1]===it.q)||TKC.plannen.some(t=>t[1]===it.q)?'b:'+it.q:'g:'+it.skill;
    if(!ok)p.srs[key]={k:key,skill:it.skill,sub:it.sub,q:key[0]==='b'?it.q:null,due:Date.now()+864e5,step:0};
    else if(it.srs&&p.srs[it.srs]){const s=p.srs[it.srs];s.step++;if(s.step>=3)delete p.srs[it.srs];else s.due=Date.now()+[1,3,7][s.step]*864e5}
    save();
  }
  if(Q.exam){Q.locked=true;sTap();setTimeout(()=>{if(Q&&Q.exam)next()},180);return}
  // eerste fout: hint en nog een kans
  if(!ok&&Q.tries===0&&!Q.ff[Q.i]){
    Q.tries=1;sBad();buzz(30);
    if(btn){btn.classList.add('no');btn.disabled=true}else{const i=$('#typeIn');i.classList.add('shake');i.select()}
    $('#fbFrog').innerHTML=frog(p.c,52,'oei');fkAnim('#fbFrog',false);$('#fbT').textContent='Kijk nog eens';$('#fbP').textContent='Hint: '+hintFor(it);$('#fb').className='fb on hint';
    return;
  }
  Q.locked=true;
  if(btn||!it.type)document.querySelectorAll('.opt').forEach(x=>{if(x.dataset.v===it.a)x.classList.add('ok');else if(x===btn)x.classList.add('no');else x.classList.add('dim')});
  else{const i=$('#typeIn');i.disabled=true;i.classList.add(ok?'okin':'noin')}
  const firstOk=Q.res[Q.i];
  if(ok){sGood();buzz(15)}else{sBad();buzz([30,40,30])}
  $('#fbFrog').innerHTML=frog(p.c,52,ok?'blij':'oei');fkAnim('#fbFrog',ok);
  $('#fbT').textContent=ok?(firstOk?pick(['Goed zo!','Top gedaan!','Yes, goed!','Lekker bezig!']):'Goed, met de hint gelukt!'):'Bijna! Zo zit het:';
  $('#fbP').textContent=(ok?'':(it.type?`Het antwoord is ${it.a}. `:'')+it.u)+(Q.fast>=3?(ok?'':' ')+'Ho, niet te snel! Lees de vraag rustig. Snel klikken levert geen sterren op.':'');
  if(Q.fast>=3&&ok)$('#fbT').textContent='Goed, maar rustig aan!';
  $('#fb').className='fb on '+(ok?'good':'bad');
  document.querySelectorAll('#dots i')[Q.i]&&(document.querySelectorAll('#dots i')[Q.i].className=firstOk?'ok':'no');
  $('#uitlegBtn').style.display=(!ok&&UITLEG[it.skill])?'flex':'none';
  $('#nextBtn').textContent=Q.i===Q.items.length-1?'Klaar!':'Verder';$('#nextBtn').style.display='flex';
  $('#nextBtn').focus({preventScroll:true});
  const idx=Q.i;if(ok&&firstOk&&Q.fast<3)setTimeout(()=>{if(Q&&Q.locked&&Q.i===idx)next()},1100);
}
function next(){sTap();if(Q.i<Q.items.length-1){Q.i++;renderQ()}else finish()}
$('#nextBtn').onclick=next;
$('#uitlegBtn').onclick=()=>{const it=Q&&Q.items[Q.i];if(it)openUitleg(it.skill,true)};
$('#speakBtn').onclick=()=>{sTap();speak()};
$('#qClose').onclick=()=>{sTap();if(Q&&Q.exam&&!Q.confirmStop){Q.confirmStop=true;toast('Tik nog een keer om de proeftoets te stoppen.');return}clearInterval(timerH);Q=null;show('home')};
function finish(){
  clearInterval(timerH);$('#timer').style.display='none';
  const p=P();const tot=Q.items.length;
  const n=Q.res.filter((r,i)=>r&&!(Q.ff&&Q.ff[i])).length;
  const pct=n/Math.max(1,tot);const st=pct>=.9?3:pct>=.7?2:pct>=.4?1:0;
  p.rounds.push({t:Date.now(),sub:Q.sub,n,tot,stars:st,secs:Math.round((Date.now()-Q.t0)/1000)});
  $('#resExtra').innerHTML='';
  if(Q.sub==='instap'){p.instapDone=true;const lv=levelOf(p);$('#resExtra').innerHTML=`<div class="panel resbox"><b>We weten nu waar je staat.</b><p>${lv===1?'We beginnen rustig en bouwen het stap voor stap op.':lv===2?'Je zit op een mooi niveau. We gaan je uitdagen.':'Sterk! Je krijgt meteen de pittige vragen.'}</p></div>`}
  if(Q.exam){
    const by={};Q.items.forEach((it,i)=>{const s=it.sub;(by[s]=by[s]||{n:0,ok:0});by[s].n++;if(Q.res[i])by[s].ok++});
    const sc={};for(const s in by)sc[s]=Math.round(by[s].ok/by[s].n*100);
    (p.proef=p.proef||[]).push({t:Date.now(),sc,n,tot});
    const ind=v=>v>=80?'2F/1S in zicht':v>=60?'Op weg naar 2F/1S':'Eerst 1F stevig maken';
    $('#resExtra').innerHTML=`<div class="panel resbox"><b>Jouw proeftoets per onderdeel</b>${['rekenen','taal','lezen'].map(s=>`<div class="row"><span>${SUBNAME[s]}</span><div class="meter"><i class="${cls(sc[s])}" style="width:${sc[s]||0}%"></i></div><em class="num">${sc[s]??0}%</em></div><div class="small" style="margin:-4px 0 6px">${ind(sc[s]||0)}</div>`).join('')}<p class="small">Dit is een indicatie, geen echte toetsuitslag. 1F is het basisniveau, 2F en 1S het streefniveau voor groep 8.</p></div>`;
  }
  if(Q.sub==='tafels'&&!tafelWeak(p).length&&!p.diploma){p.diploma=Date.now();setTimeout(()=>openDiploma(p),900)}
  save();
  $('#resFrog').innerHTML=frog(p.c,120,pct>=.4?'blij':'oei');fkAnim('#resFrog',pct>=.4,350);
  $('#resT').textContent=Q.exam?'Proeftoets klaar!':st===3?'Super sprong!':st===2?'Mooi gedaan!':st===1?'Goed geoefend!':'Knap dat je het probeert!';
  $('#resScore').textContent=n+' / '+tot;
  $('#resStars').innerHTML=[0,1,2].map(i=>`<span style="color:var(--line)">${star(i<st).replace('<svg ',`<svg style="animation-delay:${i*.18}s" `)}</span>`).join('');
  const rt=roundsToday(p);
  $('#resP').textContent=Q.exam?'Bekijk hieronder waar je staat.':rt>=limitFor(p)?'Dat was je laatste sprong voor vandaag. Morgen kun je weer verder.':'Je kikker springt een blaadje verder.';
  [0,1,2].slice(0,st).forEach(i=>tone(660+i*220,.14,i*.18));
  Q=null;show('res');syncKid(p);
}
/* uitleg */
function openUitlegList(){
  const groups={rekenen:[],taal:[],lezen:[]};const p=P();
  for(const k in UITLEG){const u=UITLEG[k];if(groups[u.sub])groups[u.sub].push(k);else if((u.sub==='tafels'&&owns(p,'tafels'))||(u.sub==='brugklas'&&owns(p,'brugklas'))){(groups[u.sub]=groups[u.sub]||[]).push(k)}}
  $('#uxBody').innerHTML=`<h3>Uitleg</h3><p class="small">Kies wat je wilt leren.</p>`+Object.entries(groups).map(([g,ks])=>ks.length?`<h4>${SUBNAME[g]}</h4><div class="uxlist">${ks.map(k=>`<button class="uxitem" data-k="${k}">${esc(UITLEG[k].titel)}</button>`).join('')}</div>`:'').join('');
  $('#uxModal').classList.add('on');
}
function openUitleg(k,fromQuiz){
  const u=UITLEG[k];if(!u)return;const p=P();const v=u.voorbeeld;const extra=owns(p,'uitleg');
  let worked='';
  if(extra){const ex=[];for(let i=0;i<3;i++){const q=skillQ(k);if(q)ex.push(q)}worked=`<h4>Voorgedaan</h4>${ex.map(q=>`<div class="worked"><b>${esc(q.q)}</b><div>Antwoord: <b>${esc(q.a)}</b></div><div class="small">${esc(q.u)}</div></div>`).join('')}`}
  $('#uxBody').innerHTML=`<button class="ghost" id="uxBack" style="padding:6px 0">← Alle uitleg</button><h3>${esc(u.titel)}</h3><p class="lead2">${esc(u.kort)}</p><ol class="steps">${u.stappen.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
   <h4>Probeer het zelf</h4><div class="worked"><b>${esc(v.q)}</b><div class="uxopts">${shuf(v.o).map(o=>`<button class="opt small-opt" data-ux="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="small" id="uxFb"></div></div>${worked}
   ${extra?'':'<p class="small">Met de uitleglessen zie je bij elk onderdeel nog 3 voorgedane sommen. Vraag het aan je ouder.</p>'}
   ${fromQuiz?'<button class="big" id="uxClose2">Terug naar de vraag</button>':`<button class="big" id="uxPractice" data-k="${k}">Oefen dit (8 vragen)</button>`}`;
  $('#uxModal').classList.add('on');$('#uxModal').scrollTop=0;
  $('#uxBody').querySelectorAll('[data-ux]').forEach(b=>b.onclick=()=>{const ok=b.dataset.ux===v.a;b.classList.add(ok?'ok':'no');$('#uxFb').textContent=(ok?'Goed! ':'Niet helemaal. ')+v.u;ok?sGood():sBad()});
  $('#uxBack').onclick=openUitlegList;
  const c2=$('#uxClose2');if(c2)c2.onclick=()=>$('#uxModal').classList.remove('on');
  const pr=$('#uxPractice');if(pr)pr.onclick=()=>{const pp=P();if(roundsToday(pp)>=limitFor(pp)){toast('Je hebt vandaag genoeg geoefend. Morgen weer!');return}$('#uxModal').classList.remove('on');start('skill:'+k)};
}
$('#uxBody').addEventListener('click',e=>{const b=e.target.closest('.uxitem');if(b)openUitleg(b.dataset.k)});
$('#uxX').onclick=()=>$('#uxModal').classList.remove('on');
/* diploma */
function openDiploma(p){
  $('#diploma').innerHTML=`<div class="dip"><div class="dipb">${frog(p.c,110)}<div class="diph">Tafeldiploma</div><div>Dit diploma is voor</div><div class="dipn">${esc(p.name)}</div><div>omdat ${p.name.length>12?'je':'jij'} alle tafels van 2 tot en met 10 goed kent.</div><div class="dipd">${new Date(p.diploma||Date.now()).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'})}</div><div class="dips">Toetskikker</div></div></div><div class="dipact"><button class="big sun" id="dipPrint">Printen</button><button class="ghost" id="dipClose">Sluiten</button></div>`;
  document.body.classList.add('show-diploma');
  $('#dipPrint').onclick=()=>window.print();$('#dipClose').onclick=()=>document.body.classList.remove('show-diploma');
  [0,1,2,3].forEach(i=>tone(523+i*130,.18,i*.15));
}

/* ---------- ouderpoort ---------- */
let pinBuf='',pinStage='enter',pinFirst='';
function openGate(){pinBuf='';pinStage=S.settings.pin?'enter':'new';drawGate();$('#gate').classList.add('on')}
function drawGate(){
  $('#gT').textContent=pinStage==='enter'?'Alleen voor ouders':'Kies een pincode';
  $('#gP').textContent=pinStage==='enter'?'Vul je pincode in.':pinStage==='new'?'Kies 4 cijfers die je kind niet weet. Hiermee open je dit deel.':'Vul dezelfde 4 cijfers nog een keer in.';
  document.querySelectorAll('#pinDots i').forEach((d,i)=>d.classList.toggle('f',i<pinBuf.length));
  $('#pad').innerHTML=[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-k="${k}" aria-label="${k==='⌫'?'Wissen':k}">${k}</button>`).join('');
}
$('#pad').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sTap();const k=b.dataset.k;$('#gErr').textContent='';
  if(k==='⌫'){pinBuf=pinBuf.slice(0,-1);return drawGate()}
  if(pinBuf.length<4)pinBuf+=k;drawGate();
  if(pinBuf.length===4)setTimeout(()=>{
    if(pinStage==='enter'){if(pinBuf===S.settings.pin){$('#gate').classList.remove('on');aTab=recovery?'account':'ouder';show('admin')}else{$('#gErr').textContent='Dat klopt niet. Probeer opnieuw.';buzz(60);pinBuf='';drawGate()}}
    else if(pinStage==='new'){pinFirst=pinBuf;pinBuf='';pinStage='confirm';drawGate()}
    else{if(pinBuf===pinFirst){S.settings.pin=pinBuf;save();$('#gate').classList.remove('on');aTab=recovery?'account':'ouder';show('admin')}else{$('#gErr').textContent='Niet hetzelfde. Begin opnieuw.';pinBuf='';pinStage='new';drawGate()}}
  },160)});
$('#gCancel').onclick=()=>$('#gate').classList.remove('on');

function statsFor(p,days=7){
  const now=Date.now(),from=now-days*864e5;const L=(p.log||[]).filter(x=>x.t>=from);
  const mins=Math.round(L.reduce((a,x)=>a+x.ms,0)/60000);const acc=L.length?Math.round(L.filter(x=>x.ok).length/L.length*100):null;
  const days14=[];for(let i=13;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);const k=dayKey(d);const m=(p.log||[]).filter(x=>dayKey(x.t)===k).reduce((a,x)=>a+x.ms,0)/60000;days14.push({d,m,today:i===0})}
  const sk={};(p.log||[]).slice(-400).forEach(x=>{(sk[x.skill]=sk[x.skill]||{n:0,ok:0,sub:x.sub});sk[x.skill].n++;if(x.ok)sk[x.skill].ok++});
  const skills=Object.entries(sk).map(([k,v])=>({k,sub:v.sub,n:v.n,p:Math.round(v.ok/v.n*100)})).sort((a,b)=>a.p-b.p);
  const sub={};['rekenen','taal','lezen'].forEach(s=>{const l=(p.log||[]).filter(x=>x.sub===s).slice(-150);sub[s]=l.length?Math.round(l.filter(x=>x.ok).length/l.length*100):null});
  const activeDays=new Set(L.map(x=>dayKey(x.t))).size;
  const last=(p.log||[]).length?p.log[p.log.length-1].t:null;
  const guess=L.filter(x=>x.fast&&!x.ok).length;
  const ready={};const SK={rekenen:Object.keys(GEN),taal:['werkwoorden','spelling','leestekens','woordenschat','grammatica'],lezen:['hoofdgedachte','verwijswoord','woordbetekenis','feitmening','tekstdoel','conclusie','volgorde']};
  for(const s in SK){const cov=SK[s].filter(k=>(p.log||[]).filter(x=>x.skill===k).length>=3).length/SK[s].length;ready[s]=sub[s]==null?0:Math.round(sub[s]*(.4+.6*cov))}
  return{L,mins,acc,days14,skills,sub,activeDays,last,count:L.length,guess,ready};
}
const cls=p=>p==null?'':p>=75?'':p>=55?'mid':'low';
const ago=t=>{if(!t)return'nog niet';const m=Math.round((Date.now()-t)/60000);if(m<60)return m+' min geleden';const h=Math.round(m/60);if(h<24)return h+' uur geleden';const d=Math.round(h/24);return d===1?'gisteren':d+' dagen geleden'};
const WD=['zo','ma','di','wo','do','vr','za'];
/* ---------- online: Supabase ---------- */
const SB_URL='https://kkigybjlqkebbcwziqae.supabase.co',SB_KEY='sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
let sb=null;try{if(window.supabase)sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,detectSessionInUrl:true,autoRefreshToken:true}})}catch(e){}
let ME=null,RK=null,RC=null,RCK={},aClass=null,aStudent=null,authMode='login',authRole='ouder',busy=0,recovery=false;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),3800)}
const ERR={not_logged_in:'Log eerst in.',unknown_class:'Deze klascode bestaat niet.',bad_code:'Deze koppelcode klopt niet of is verlopen.',too_many_kids:'Je kunt maximaal 8 kinderen koppelen.',not_allowed:'Dat mag niet met dit account.','Invalid login credentials':'E-mail of wachtwoord klopt niet.','Email not confirmed':'Bevestig eerst je e-mailadres via de mail die we stuurden.','User already registered':'Dit e-mailadres heeft al een account. Log in.'};
const errText=e=>{const m=(e&&e.message)||String(e);for(const k in ERR)if(m.includes(k))return ERR[k];return navigator.onLine?'Er ging iets mis. Probeer het opnieuw.':'Je bent offline.'};
async function loadMe(role,name){
  if(!sb){ME=null;return}
  const {data:{session}}=await sb.auth.getSession();
  if(!session){ME=null;return}
  const {data,error}=await sb.rpc('sprong_ensure_account',{p_role:role||'ouder',p_name:name||null});
  ME={user:session.user,role:error?'ouder':data.role,name:error?null:data.name,paid:!error&&data.paid,owned:error?[]:(data.owned||[]),ref:error?null:data.ref_code,weekly:error?true:data.weekly_mail,referred:!error&&data.referred,created_at:error?null:data.created_at};if(!error){S.settings.owned=data.owned||[];save()}
  if(ME.paid){S.settings.paid=true;save()}
}
async function fetchAll(make,max=10000){let out=[];for(let from=0;from<max;from+=1000){const {data,error}=await make().range(from,from+999);if(error)throw error;out=out.concat(data||[]);if(!data||data.length<1000)break}return out}
function toProfile(k,ans,rnd){return{id:'r_'+k.id,remoteId:k.id,remote:true,name:k.nickname,c:k.color,groep:k.groep,className:k.class_name||null,created:Date.parse(k.created_at),maxRounds:k.max_rounds,weekGoal:k.week_goal_min||60,voorlezen:!!k.voorlezen,planDays:k.plan_days,reward:k.reward,
  log:ans.filter(a=>a.kid_id===k.id).map(a=>({t:Date.parse(a.t),sub:a.sub,skill:a.skill,ok:a.ok,ms:a.ms,fast:a.fast,q:a.q||'',g:a.given||'',a:a.correct||''})),
  rounds:rnd.filter(r=>r.kid_id===k.id).map(r=>({t:Date.parse(r.t),sub:r.sub,n:r.n,tot:r.tot,stars:r.stars,secs:r.secs}))}}
async function loadKidsData(kids,days){
  const ids=kids.map(k=>k.id);if(!ids.length)return[];
  const since=new Date(Date.now()-days*864e5).toISOString();
  const ans=await fetchAll(()=>sb.from('sprong_answers').select('kid_id,t,sub,skill,ok,ms,fast,q,given,correct').in('kid_id',ids).gte('t',since).order('t',{ascending:true}));
  const rnd=await fetchAll(()=>sb.from('sprong_rounds').select('kid_id,t,sub,n,tot,stars,secs').in('kid_id',ids).gte('t',since).order('t',{ascending:true}),3000);
  return kids.map(k=>toProfile(k,ans,rnd));
}
async function loadParent(){const {data,error}=await sb.rpc('sprong_my_kids');if(error)throw error;RK=await loadKidsData(data||[],90)}
async function loadTeacher(){
  const {data,error}=await sb.from('sprong_classes').select('id,name,code,created_at').order('created_at');if(error)throw error;RC=data||[];
  if(!RC.find(c=>c.id===aClass))aClass=RC[0]?RC[0].id:null;
  if(aClass){const {data:kids,error:e2}=await sb.from('sprong_kids').select('id,nickname,color,groep,created_at').eq('class_id',aClass);if(e2)throw e2;RCK[aClass]=await loadKidsData(kids||[],60)}
}
/* sync van kindapparaat naar server */
const syncing=new Set();
async function syncKid(p){
  if(!sb||!p.key||!navigator.onLine||syncing.has(p.id))return;syncing.add(p.id);
  try{for(let i=0;i<20;i++){
    p.sl=p.sl||0;p.sr=p.sr||0;const a=p.log.slice(p.sl,p.sl+400),r=p.rounds.slice(p.sr,p.sr+100);
    const {data,error}=await sb.rpc('sprong_kid_sync',{p_key:p.key,p_answers:a,p_rounds:r});
    if(error){if(/unknown_device/.test(error.message)){delete p.key;delete p.remoteId;save()}break}
    p.sl+=a.length;p.sr+=r.length;
    if(data){p.paid=!!data.paid;p.className=data.class_name||null;p.name=data.nickname;p.c=data.color;p.groep=data.groep;p.maxRounds=data.max_rounds;p.weekGoal=data.week_goal_min;p.voorlezen=!!data.voorlezen;p.owned=data.owned||[];p.planDays=data.plan_days;p.reward=data.reward}
    save();if(a.length<400&&r.length<100)break}}
  finally{syncing.delete(p.id)}
}
const syncAll=()=>S.profiles.forEach(p=>syncKid(p));
addEventListener('online',syncAll);
function limitFor(p){return hasPass(p)?(p.maxRounds||S.settings.maxRounds):1}

/* ---------- winkel, printen, reviews ---------- */
const PRODUCTS=[
 {id:'toetspas',name:'Toetspas groep 7 en 8',price:24.95,desc:'Onbeperkt oefenen, proeftoetsen en alle onderdelen. Tot en met de doorstroomtoets.'},
 {id:'tafels',name:'Tafeldiploma',price:9.95,desc:'De tafels van 2 tot en met 10 snel uit je hoofd, met een printbaar diploma. Ook leuk voor broertjes en zusjes in groep 4 en 5.'},
 {id:'brugklas',name:'Brugklas-starter',price:14.95,desc:'Engelse basiswoorden en leren plannen. Voor een goede start op de middelbare school.'},
 {id:'zomer',name:'Zomerpakket',price:9.95,desc:'30 zomerdagen van 10 minuten. Zo zakt het niveau niet weg in de vakantie.'},
 {id:'print',name:'Printbare oefenboekjes',price:4.95,desc:'Onbeperkt oefenbladen printen per onderdeel, met antwoordenblad.'},
 {id:'uitleg',name:'Uitleglessen',price:7.95,desc:'Bij elk onderdeel 3 voorgedane sommen met uitleg, stap voor stap.'},
 {id:'alles',name:'Alles-in-één',price:49,desc:'Alle pakketten hierboven. Je bespaart €23,70.'}
];
const ownedAll=()=>new Set([...(ME&&ME.owned||[]),...(S.settings.owned||[])]);
function shopPanel(){
  const own=ownedAll();const parent=ME&&ME.role==='ouder';
  const trialKids=S.profiles.filter(p=>inTrial(p)&&!own.has('toetspas'));
  const left=trialKids.length?Math.max(1,Math.ceil(7-(Date.now()-trialKids[0].created)/864e5)):0;
  const trialCard=left&&left<=2?`<div class="panel trialc"><div class="trialf">${frog(trialKids[0].c,56)}</div><div><b>De proefweek van ${esc(trialKids[0].name)} loopt nog ${left} ${left===1?'dag':'dagen'}.</b><div class="small">Daarna blijft 1 sprong per dag gratis. Er wordt nooit automatisch iets afgeschreven. Wil je dat ${esc(trialKids[0].name)} onbeperkt blijft oefenen? Dan kun je hieronder de toetspas kopen.</div></div></div>`:'';
  return trialCard+`<div class="panel shop"><h3>Pakketten</h3>
  <p class="small" style="margin:-6px 0 12px">Eén keer betalen, geen abonnement, niets op te zeggen. Voor alle kinderen in je gezin. Prijzen inclusief btw. Niet tevreden? Binnen 14 dagen geld terug.${trialKids.length?` Proefperiode: nog ${Math.max(1,Math.ceil(7-(Date.now()-trialKids[0].created)/864e5))} dagen alles gratis.`:''}</p>
  <div class="prods">${PRODUCTS.map(pr=>{const have=pr.id==='alles'?['toetspas','tafels','brugklas','zomer','print','uitleg'].every(x=>own.has(x)):own.has(pr.id);return `<div class="prod${pr.id==='toetspas'?' main':''}${pr.id==='alles'?' best':''}"><div><b>${esc(pr.name)}</b><div class="small">${esc(pr.desc)}</div></div><div class="pp"><b class="num">€${pr.price.toFixed(2).replace('.',',')}</b>${have?'<span class="pill g">In bezit</span>':parent?`<button class="btn2 dark" data-buy="${pr.id}">Kopen</button>`:''}</div></div>`}).join('')}</div>
  ${parent?`<label class="agree dark"><input type="checkbox" id="agree"> Ik wil direct toegang en weet dat ik daarmee afzie van mijn herroepingsrecht van 14 dagen. De geld-terug-garantie van 14 dagen blijft gelden.</label>`:`<div class="acts" style="margin-top:12px"><div class="small">Log in als ouder om een pakket te kopen.</div><button class="btn2 dark" data-tab="account">Inloggen</button></div>`}</div>`;
}
function bindShop(){document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>pay(b,b.dataset.buy))}
async function pay(btn,product='toetspas'){
  const ag=$('#agree');if(!ag||!ag.checked){toast('Vink eerst het vakje onder de pakketten aan.');ag&&ag.focus();return}
  btn.disabled=true;const old=btn.textContent;btn.textContent='Even geduld...';
  const {data,error}=await sb.functions.invoke('sprong-pay',{body:{back:location.href.split('#')[0],product}});
  if(error||!data||!data.checkout){let msg='Betalen lukt nu niet. Probeer het later opnieuw.';try{const j=await error.context.json();if(j.error==='betalen_niet_ingesteld')msg='Betalen staat nog niet aan. Probeer het binnenkort opnieuw.';if(j.error==='al_betaald')msg='Dit pakket heb je al.'}catch(e){}toast(msg);btn.disabled=false;btn.textContent=old;return}
  location.href=data.checkout;
}
function printPanel(){
  if(!ownedAll().has('print'))return '';
  return `<div class="panel"><h3>Oefenboekje printen</h3><p class="small" style="margin:-6px 0 10px">Elke keer nieuwe vragen, met antwoordenblad.</p><div class="inrow">${['rekenen','taal','lezen','mix'].map(s=>`<button class="btn2" data-print="${s}">${s==='mix'?'Alles door elkaar':SUBNAME[s]}</button>`).join('')}</div></div>`;
}
function openPrint(sub,name){
  const items=[];const add=s=>{if(s==='rekenen'){const k=pick(REKEN);items.push({sub:s,skill:k,...GEN[k]()})}if(s==='taal')items.push({sub:s,...bankQ(pick(TAAL))});if(s==='lezen'){const t=pick(LEZEN.filter(x=>!x.lang));items.push({sub:s,passage:t,...bankQ(pick(t.q))})}};
  for(let i=0;i<20;i++)add(sub==='mix'?['rekenen','rekenen','taal','lezen'][i%4]:sub);
  const date=new Date().toLocaleDateString('nl-NL');
  $('#printSheet').innerHTML=`<div class="sheet-p"><div class="ph"><b>Toetskikker oefenblad · ${esc(sub==='mix'?'Alles door elkaar':SUBNAME[sub])}</b><span>Naam: ${esc(name||'..................')} · ${date}</span></div><ol class="pq">${items.map(q=>`<li>${q.passage?`<div class="ppass"><b>${esc(q.passage.t)}</b> ${esc(q.passage.p)}</div>`:''}<div>${esc(q.q)}</div><div class="popts">${q.o.map((o,i)=>`<span>${'ABCD'[i]}. ${esc(o)}</span>`).join('')}</div></li>`).join('')}</ol></div>
  <div class="sheet-p pbreak"><div class="ph"><b>Antwoorden</b><span>${date}</span></div><ol class="pa">${items.map(q=>`<li><b>${'ABCD'[q.o.indexOf(q.a)]}. ${esc(q.a)}</b> <span>${esc(q.u)}</span></li>`).join('')}</ol></div>`;
  document.body.classList.add('show-print');
}
function reviewPanel(){
  if(!(ME&&ME.role==='ouder')||S.settings.reviewed)return '';
  const age=Date.now()-Date.parse(ME.created_at||Date.now());if(age<7*864e5)return '';
  return `<div class="panel" id="revPanel"><h3>Hoe bevalt Toetskikker?</h3><p class="small" style="margin:-6px 0 10px">Je review helpt andere ouders kiezen. We plaatsen alleen echte reviews, na controle.</p>
  <div class="starsel" id="starSel">${[1,2,3,4,5].map(n=>`<button data-s="${n}" aria-label="${n} sterren">${star(false)}</button>`).join('')}</div>
  <textarea class="fld" id="revText" rows="3" maxlength="500" placeholder="Wat vind je goed, wat kan beter?"></textarea>
  <input class="fld" id="revName" maxlength="40" placeholder="Naam bij de review, bijv. Moeder van Sem" style="margin-top:8px">
  <button class="btn2 dark" id="revSend" style="margin-top:10px">Versturen</button></div>`;
}
function bindReview(){
  const ss=$('#starSel');if(!ss)return;let stars=0;
  ss.onclick=e=>{const b=e.target.closest('button');if(!b)return;stars=+b.dataset.s;ss.querySelectorAll('button').forEach((x,i)=>x.innerHTML=star(i<stars))};
  $('#revSend').onclick=async()=>{if(!stars){toast('Kies eerst een aantal sterren.');return}const {data,error}=await sb.rpc('sprong_submit_review',{p_stars:stars,p_text:$('#revText').value,p_name:$('#revName').value});if(error||data.error){toast(errText(error||{}));return}S.settings.reviewed=true;save();$('#revPanel').innerHTML='<h3>Dank je wel!</h3><p class="small">Je review is ontvangen.</p>'};
}
function alertsFor(p,s){
  const a=[];const last=s.last;
  if(!last||Date.now()-last>7*864e5)a.push(`${esc(p.name)} heeft ${last?'al meer dan een week':'nog'} niet geoefend.`);
  if(s.guess>=3)a.push(`${esc(p.name)} klikte deze week ${s.guess} keer heel snel een fout antwoord. Misschien wordt er gegokt.`);
  const avg=(s.ready.rekenen+s.ready.taal+s.ready.lezen)/3;if(p.groep==8&&daysLeft()>0&&daysLeft()<=21&&avg<60)a.push(`De toets is over ${daysLeft()} dagen en de toetsklaar-meter staat nog laag. Elke dag een korte sprong helpt.`);
  return a.length?`<div class="alerts">${a.map(x=>`<div class="alert">${x}</div>`).join('')}</div>`:'';
}
const refLevel=v=>v>=75?'2F/1S in zicht':v>=50?'Op weg naar 2F/1S':'Eerst 1F stevig maken';

/* ---------- dashboard ---------- */
function kidDetail(p,who){
  const s=statsFor(p);const weak=s.skills.filter(x=>x.n>=3)[0];const nm=esc(p.name);const mm=n=>n===1?'minuut':'minuten';
  const lead=!s.count?`${nm} heeft deze week nog niet geoefend.`:weak&&weak.p<70?`${nm} oefende ${s.mins} ${mm(s.mins)} deze week. ${esc(SKILLNAME[weak.k])} gaat nog lastig (${weak.p}% goed).`:`${nm} oefende ${s.mins} ${mm(s.mins)} deze week en doet het goed.`;
  const mx=Math.max(10,...s.days14.map(d=>d.m));
  return `<p class="lead">${lead}</p>${who==='ouder'?alertsFor(p,s):''}
  <div class="kpis">
    <div class="kpi"><small>Minuten deze week</small><b class="num">${s.mins}</b></div>
    <div class="kpi"><small>Vragen gemaakt</small><b class="num">${s.count}</b></div>
    <div class="kpi"><small>Goed beantwoord</small><b class="num">${s.acc==null?'–':s.acc+'%'}</b></div>
    <div class="kpi"><small>Dagen geoefend</small><b class="num">${s.activeDays} / 7</b></div>
  </div>
  <div class="grid2">
    <div class="panel"><h3>Oefentijd per dag</h3><div class="bars">${s.days14.map(d=>`<div title="${Math.round(d.m)} min"><i class="${d.today?'today':''}" style="height:${d.m/mx*100}%"></i></div>`).join('')}</div><div class="blab">${s.days14.map((d,i)=>`<span>${i%2?'':WD[d.d.getDay()]}</span>`).join('')}</div><p class="small" style="margin:10px 0 0">Laatste 14 dagen, in minuten. Groen is vandaag.</p></div>
    <div class="panel"><h3>Per onderdeel</h3>${['rekenen','taal','lezen'].map(k=>`<div class="row"><span>${SUBNAME[k]}</span><div class="meter"><i class="${cls(s.sub[k])}" style="width:${s.sub[k]||0}%"></i></div><em class="num">${s.sub[k]==null?'–':s.sub[k]+'%'}</em></div>`).join('')}
    ${weak?`<div class="tip"><b>${who==='leraar'?'Instructie-idee':'Tip voor thuis'}:</b> ${esc(TIPS[weak.k]||'')}</div>`:''}
    ${s.guess>=3?`<div class="tip warn"><b>Let op:</b> ${nm} klikte deze week ${s.guess} keer heel snel een fout antwoord. Misschien wordt er gegokt.${who==='leraar'?'':' Zit er even bij of zet het voorlezen aan.'}</div>`:''}</div>
  </div>
  ${planPanel(p,s,who)}
  <div class="panel" style="margin-top:14px"><h3>Toetsklaar-meter</h3><p class="small" style="margin:-6px 0 10px">Schatting op basis van hoeveel goed is en hoeveel onderdelen al geoefend zijn. Geen echte toetsuitslag.</p>${['rekenen','taal','lezen'].map(k=>`<div class="row"><span>${SUBNAME[k]}</span><div class="meter"><i class="${cls(s.ready[k])}" style="width:${s.ready[k]}%"></i></div><em class="num">${s.ready[k]}%</em></div><div class="small" style="margin:-4px 0 6px">${refLevel(s.ready[k])}</div>`).join('')}<p class="small">1F is het basisniveau, 2F/1S het streefniveau aan het eind van groep 8.</p>${proefList(p)}</div>
  <div class="grid2">
    <div class="panel"><h3>Vaardigheden, zwakste eerst</h3>${s.skills.length?`<p class="small" style="margin:-6px 0 6px">Tik op een vaardigheid voor uitleg${who==='ouder'?' hoe je het thuis uitlegt':''}.</p>`+s.skills.map(x=>`<details class="skd"><summary class="row"><span>${esc(SKILLNAME[x.k]||x.k)}</span><div class="meter"><i class="${cls(x.p)}" style="width:${x.p}%"></i></div><em class="num">${x.p}%</em></summary>${UITLEG[x.k]?`<div class="skx"><p><b>${who==='ouder'?'Zo leg je het uit':'Kern'}:</b> ${esc(UITLEG[x.k].ouder)}</p><ol>${UITLEG[x.k].stappen.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></div>`:''}</details>`).join(''):'<div class="empty">Nog geen gegevens</div>'}</div>
    <div class="panel"><h3>Wat ${nm} deed</h3>${(p.log||[]).length?`<ul class="log">${p.log.slice(-40).reverse().map(x=>`<li><span class="m ${x.ok?'y':'n'}">${x.ok?'✓':'✗'}</span><div>${esc(x.q)}${x.ok?'':`<br><small>Koos ${esc(x.g)}, goed is ${esc(x.a)}</small>`}</div><small class="num">${ago(x.t)}</small></li>`).join('')}</ul>`:'<div class="empty">Nog niets gedaan</div>'}</div>
  </div>`;
}
function proefList(p){const r=(p.rounds||[]).filter(x=>x.sub==='proef').slice(-5).reverse();if(!r.length)return '';return `<h3 style="margin-top:14px">Proeftoetsen</h3><ul class="plan">${r.map(x=>`<li>${new Date(x.t).toLocaleDateString('nl-NL',{day:'numeric',month:'short'})}: <b class="num">${Math.round(x.n/x.tot*100)}%</b> goed (${x.n} van ${x.tot})</li>`).join('')}</ul>`}
function planPanel(p,s,who){
  const goal=p.weekGoal||60,pct=Math.min(100,Math.round(s.mins/goal*100));const dl=daysLeft();
  const focus=s.skills.filter(x=>x.n>=3&&x.p<75).slice(0,3).map(x=>SKILLNAME[x.k]||x.k);
  const untried=[...Object.keys(GEN),'werkwoorden','spelling','leestekens','woordenschat','grammatica'].filter(k=>!(p.log||[]).some(x=>x.skill===k)).slice(0,2).map(k=>SKILLNAME[k]||k);
  const R=34,C=2*Math.PI*R;
  return `<div class="grid2"><div class="panel ringp"><svg viewBox="0 0 90 90" class="ring" aria-hidden="true"><circle cx="45" cy="45" r="${R}" fill="none" stroke="var(--tint)" stroke-width="10"/><circle cx="45" cy="45" r="${R}" fill="none" stroke="var(--lily)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}" transform="rotate(-90 45 45)"/></svg><div><h3 style="margin-bottom:4px">Weekdoel</h3><b class="num big2">${s.mins} / ${goal} min</b><div class="small">${pct>=100?'Doel gehaald deze week!':`Nog ${goal-s.mins} minuten te gaan deze week.`}</div></div></div>
  <div class="panel"><h3>Oefenplan${p.groep==8&&dl>0?` · nog ${dl} dagen`:''}</h3>
  <ul class="plan">${focus.length?`<li><b>Extra aandacht:</b> ${esc(focus.join(', '))}</li>`:'<li><b>Mooi bezig:</b> geen vaardigheid onder de 75% goed.</li>'}${untried.length?`<li><b>Nog niet geoefend:</b> ${esc(untried.join(', '))}</li>`:''}<li><b>Ritme:</b> elke dag 1 tot 2 sprongen werkt beter dan 1 keer per week heel lang.</li>${who==='ouder'?'<li><b>Tip:</b> de knop "Oefen je lastige vragen" op het startscherm oefent precies de zwakke punten.</li>':''}</ul></div></div>`;
}
const loading='<div class="empty"><span class="spin"></span>Gegevens ophalen...</div>';
let aTab='ouder',aKid=null;
$('#aTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;aTab=b.dataset.t;renderAdmin()});
$('#aBody').addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){aTab=t.dataset.tab;renderAdmin()}});
async function renderAdmin(){
  document.querySelectorAll('#aTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===aTab));
  const B=$('#aBody');const my=++busy;
  if(sb&&ME===null){try{await loadMe()}catch(e){}}
  if(my!==busy)return;
  $('#who').textContent=ME?(ME.role==='leraar'?'Leraar · ':'Ouder · ')+ME.user.email:'Niet ingelogd';
  try{
    if(aTab==='ouder')await renderOuder(B,my);
    else if(aTab==='leraar')await renderLeraar(B,my);
    else if(aTab==='account')renderAccount(B);
    else renderInst(B);
  }catch(e){if(my===busy)B.innerHTML=`<div class="empty">${esc(errText(e))}<br><button class="btn2" style="margin-top:12px" id="retry">Opnieuw</button></div>`;const r=$('#retry');if(r)r.onclick=()=>{RK=null;RC=null;renderAdmin()}}
}
async function renderOuder(B,my){
  const online=ME&&ME.role==='ouder';
  if(online&&RK===null){B.innerHTML=loading;await loadParent();if(my!==busy)return}
  const remote=online?RK:[];const rids=new Set(remote.map(r=>r.remoteId));
  const local=S.profiles.filter(p=>!p.remoteId||!rids.has(p.remoteId)||!online);
  const list=online?[...remote,...local.filter(p=>!p.remoteId||!rids.has(p.remoteId))]:local;
  if(!list.length){B.innerHTML=`${online?'':banner()}<div class="empty">Nog geen kinderen. Laat je kind op dit apparaat een kikker maken, of koppel een ander apparaat met een koppelcode.</div>${shopPanel()}${printPanel()}${reviewPanel()}`;bindShop();bindReview();document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>openPrint(b.dataset.print,''));return}
  if(!list.find(p=>p.id===aKid))aKid=list[0].id;
  const p=list.find(x=>x.id===aKid);
  const isLocal=!p.remote;
  let acts='';
  if(online&&isLocal&&!p.remoteId)acts=`<div class="panel acts"><div><b>${esc(p.name)} staat alleen op dit apparaat.</b><div class="small">Koppel aan je account. Dan zie je de voortgang ook op je eigen telefoon en kan de leraar meekijken als je dat wilt.</div></div><button class="btn2 dark" id="linkBtn">Koppel aan mijn account</button></div>`;
  if(online&&p.remote)acts=`<div class="panel acts wrapacts">
     <div class="act"><b>Ander apparaat koppelen</b><div class="small">Maak een code. Vul die op de tablet van je kind in bij "Ik heb een koppelcode".</div><div id="pairOut"></div><button class="btn2" id="pairBtn">Maak koppelcode</button></div>
     <div class="act"><b>Klas</b><div class="small">${p.className?`Zit in <b>${esc(p.className)}</b>. De leraar ziet alleen de bijnaam en de oefenresultaten.`:'Vul de klascode van de leraar in. Dan kan de leraar de oefenresultaten zien.'}</div>
       <div class="inrow"><input class="fld" id="classCode" maxlength="6" placeholder="Klascode" autocomplete="off" aria-label="Klascode"><button class="btn2" id="joinBtn">Opslaan</button>${p.className?'<button class="btn2 red" id="leaveBtn">Uit klas</button>':''}</div></div>
     <div class="act"><b>Regels voor ${esc(p.name)}</b><div class="small">Geldt op elk apparaat van je kind.</div>
       <label class="srow">Sprongen per dag <select id="kMax">${[1,2,3,4,5,6,8,10].map(n=>`<option ${n==(p.maxRounds||3)?'selected':''}>${n}</option>`).join('')}</select></label>
       <label class="srow">Weekdoel <select id="kGoal">${[30,45,60,90,120,180].map(n=>`<option value="${n}" ${n==(p.weekGoal||60)?'selected':''}>${n} min</option>`).join('')}</select></label>
       <label class="srow">Vragen voorlezen <input type="checkbox" id="kRead" ${p.voorlezen?'checked':''}></label>
       <div class="srow" style="flex-wrap:wrap"><span>Oefendagen</span><span class="days" id="kDays">${['ma','di','wo','do','vr','za','zo'].map((d,i)=>`<button type="button" aria-pressed="${(p.planDays||[1,2,3,4,5]).includes(i+1)}" data-d="${i+1}">${d}</button>`).join('')}</span></div>
       <label class="srow" style="flex-wrap:wrap">Beloning bij weekdoel <input class="fld" id="kReward" maxlength="60" placeholder="Bijv. samen pannenkoeken bakken" value="${esc(p.reward||'')}" style="flex:1;min-width:180px"></label></div>
   </div>`;
  B.innerHTML=`${online?'':banner()}<div class="kidsel">${list.map(k=>`<button aria-pressed="${k.id===aKid}" data-k="${esc(k.id)}">${frog(k.c,32)}${esc(k.name)}${!k.remote&&online?' <small class="dev">dit apparaat</small>':''}</button>`).join('')}</div>${acts}${kidDetail(p,'ouder')}${shopPanel()}${printPanel()}${reviewPanel()}`;
  B.querySelector('.kidsel').onclick=e=>{const b=e.target.closest('button');if(b){aKid=b.dataset.k;renderAdmin()}};
  bindShop();bindReview();document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>openPrint(b.dataset.print,p.name));
  const lb=$('#linkBtn');if(lb)lb.onclick=async()=>{lb.disabled=true;const {data,error}=await sb.rpc('sprong_link_kid',{p_nickname:p.name,p_color:p.c,p_groep:p.groep});if(error){toast(errText(error));lb.disabled=false;return}p.key=data.device_key;p.remoteId=data.id;p.sl=0;p.sr=0;save();await syncKid(p);RK=null;aKid='r_'+data.id;toast(p.name+' is gekoppeld.');renderAdmin()};
  const pb=$('#pairBtn');if(pb)pb.onclick=async()=>{pb.disabled=true;const {data,error}=await sb.rpc('sprong_make_pair_code',{p_kid:p.remoteId});pb.disabled=false;if(error){toast(errText(error));return}$('#pairOut').innerHTML=`<div class="code-big num">${esc(data.slice(0,4))} ${esc(data.slice(4))}</div><div class="small">30 minuten geldig, 1 keer te gebruiken.</div>`};
  const jb=$('#joinBtn');if(jb)jb.onclick=async()=>{const c=$('#classCode').value.trim();if(c.length<6){toast('Een klascode heeft 6 tekens.');return}jb.disabled=true;const {data,error}=await sb.rpc('sprong_join_class',{p_kid:p.remoteId,p_code:c});jb.disabled=false;if(error){toast(errText(error));return}toast(p.name+' zit nu in '+data.name+'.');RK=null;renderAdmin()};
  const saveKid=async patch=>{const {error}=await sb.from('sprong_kids').update(patch).eq('id',p.remoteId);if(error){toast(errText(error));return}Object.assign(p,{maxRounds:patch.max_rounds??p.maxRounds,weekGoal:patch.week_goal_min??p.weekGoal,voorlezen:patch.voorlezen??p.voorlezen});toast('Opgeslagen.')};
  const km=$('#kMax');if(km){$('#kDays').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const days=[...$('#kDays').querySelectorAll('[aria-pressed=true]')].map(x=>+x.dataset.d);p.planDays=days;saveKid({plan_days:days})};$('#kReward').onchange=e=>{p.reward=e.target.value.trim();saveKid({reward:p.reward||null})};km.onchange=e=>saveKid({max_rounds:+e.target.value});$('#kGoal').onchange=e=>saveKid({week_goal_min:+e.target.value});$('#kRead').onchange=e=>saveKid({voorlezen:e.target.checked})}
  const lv=$('#leaveBtn');if(lv)lv.onclick=async()=>{const {error}=await sb.rpc('sprong_join_class',{p_kid:p.remoteId,p_code:''});if(error){toast(errText(error));return}RK=null;renderAdmin()};
}
function banner(){return sb?`<div class="panel acts"><div><b>Kijk mee op je eigen telefoon</b><div class="small">Maak een gratis ouder-account en koppel je kind. Je ziet dan overal wat je kind oefent.</div></div><button class="btn2 dark" data-tab="account">Account maken</button></div>`:''}
async function renderLeraar(B,my){
  if(!(ME&&ME.role==='leraar')){
    const rows=demoClass();
    B.innerHTML=`<div class="panel acts"><div><b>${ME?'Je bent ingelogd als ouder.':'Ben je leraar?'}</b><div class="small">${ME?'Maak een leraar-account met een ander e-mailadres om klassen te beheren.':'Maak een gratis leraar-account. Je krijgt een klascode die ouders invullen bij hun kind.'}</div></div>${ME?'':'<button class="btn2 dark" data-tab="account">Leraar-account maken</button>'}</div>
    <p class="lead">Voorbeeldklas: zo ziet jouw overzicht eruit.</p><p class="small" style="margin:-8px 0 14px">Verzonnen leerlingen, alleen als voorbeeld.</p>${classTable(rows,true)}`;return}
  if(RC===null||(aClass&&!RCK[aClass])){B.innerHTML=loading;await loadTeacher();if(my!==busy)return}
  const cl=RC.find(c=>c.id===aClass);const rows=cl?(RCK[aClass]||[]):[];
  B.innerHTML=`<div class="kidsel">${RC.map(c=>`<button aria-pressed="${c.id===aClass}" data-c="${esc(c.id)}">${esc(c.name)}</button>`).join('')}
    <span class="inrow"><input class="fld" id="newClass" maxlength="40" placeholder="Nieuwe klas, bijv. Groep 8B" aria-label="Naam nieuwe klas"><button class="btn2" id="newClassBtn">Maak klas</button></span></div>
    ${cl?`<div class="panel acts"><div><div class="small">Klascode voor ${esc(cl.name)}</div><div class="code-big num">${esc(cl.code)}</div><div class="small">Geef deze code aan ouders. Zij vullen hem in bij hun kind. Zo geven ouders zelf toestemming.</div></div><button class="btn2" id="copyCode">Kopieer tekst voor ouders</button></div>
    ${rows.length?classTable(rows,false):'<div class="empty">Nog geen leerlingen in deze klas. Zodra ouders de klascode invullen, verschijnen ze hier.</div>'}
    <div id="student"></div>`:'<div class="empty">Maak je eerste klas om te beginnen.</div>'}`;
  B.querySelector('.kidsel').onclick=e=>{const b=e.target.closest('button[data-c]');if(b){aClass=b.dataset.c;aStudent=null;renderAdmin()}};
  $('#newClassBtn').onclick=async()=>{const n=$('#newClass').value.trim();if(!n){toast('Geef de klas een naam.');return}const {data,error}=await sb.rpc('sprong_create_class',{p_name:n});if(error){toast(errText(error));return}aClass=data.id;RC=null;renderAdmin()};
  const cc=$('#copyCode');if(cc)cc.onclick=async()=>{const txt=`Beste ouders, onze klas oefent voor de doorstroomtoets met Toetskikker (reclamevrij, toetskikker.nl). Wilt u dat ik de oefenresultaten van uw kind kan zien? Log in op toetskikker.nl, kies uw kind en vul bij Klas deze code in: ${cl.code}. Ik zie alleen de bijnaam en de resultaten.`;try{await navigator.clipboard.writeText(txt);toast('Tekst gekopieerd.')}catch(e){toast('Kopiëren lukt niet. De code is '+cl.code)}};
  B.querySelectorAll('tr[data-s]').forEach(tr=>tr.onclick=()=>{aStudent=tr.dataset.s;const p=rows.find(r=>r.id===aStudent);$('#student').innerHTML=`<h2 style="font-size:26px;margin:22px 0 8px">${frog(p.c,36)} ${esc(p.name)}</h2>`+kidDetail(p,'leraar');$('#student').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
}
function classTable(rows,demo){
  const R=rows.map(r=>({id:r.id,name:r.name,s:r.s||statsFor(r)}));
  const sig=r=>{if(!r.s.count)return'<span class="pill y">Niet geoefend</span>';if(r.s.acc<60)return'<span class="pill r">Aandacht</span>';return'<span class="pill g">Op koers</span>'};
  const avg=k=>{const v=R.map(r=>r.s.sub[k]).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length)+'%':'–'};
  const wa={};R.forEach(r=>r.s.skills.forEach(x=>{(wa[x.k]=wa[x.k]||[]).push(x.p)}));
  const ws=Object.entries(wa).map(([k,v])=>({k,p:Math.round(v.reduce((a,b)=>a+b,0)/v.length)})).sort((a,b)=>a.p-b.p).slice(0,4);
  const need=R.filter(r=>r.s.count&&r.s.acc<60).length;const pct=v=>v==null?'–':v+'%';
  return `<p class="lead">${need?`${need} van de ${R.length} ${R.length===1?'leerling heeft':'leerlingen hebben'} extra aandacht nodig.`:`${R.length===1?'Deze leerling is':'Alle '+R.length+' leerlingen zijn'} op koers.`}${ws[0]?` Klassikaal lastig: ${esc((SKILLNAME[ws[0].k]||ws[0].k).toLowerCase())}.`:''}</p>
  <div class="kpis"><div class="kpi"><small>Leerlingen</small><b class="num">${R.length}</b></div><div class="kpi"><small>Rekenen gemiddeld</small><b class="num">${avg('rekenen')}</b></div><div class="kpi"><small>Taal gemiddeld</small><b class="num">${avg('taal')}</b></div><div class="kpi"><small>Lezen gemiddeld</small><b class="num">${avg('lezen')}</b></div></div>
  <div class="grid2"><div class="panel"><h3>Klasoverzicht</h3>${demo?'':'<p class="small" style="margin:-6px 0 8px">Tik op een leerling voor alle details.</p>'}<table class="stack"><thead><tr><th>Leerling</th><th class="n">Min/week</th><th class="n">Rekenen</th><th class="n">Taal</th><th class="n">Lezen</th><th>Laatst</th><th>Signaal</th></tr></thead><tbody>${R.sort((a,b)=>(a.s.acc??-1)-(b.s.acc??-1)).map(r=>`<tr ${demo?'':`data-s="${esc(r.id)}" class="click" tabindex="0"`}><td><b>${esc(r.name)}</b></td><td class="n">${r.s.mins}</td><td class="n">${pct(r.s.sub.rekenen)}</td><td class="n">${pct(r.s.sub.taal)}</td><td class="n">${pct(r.s.sub.lezen)}</td><td>${ago(r.s.last)}</td><td>${sig(r)}</td></tr>`).join('')}</tbody></table></div>
  <div class="panel"><h3>Lastigste vaardigheden in de klas</h3>${ws.map(x=>`<div class="row"><span>${esc(SKILLNAME[x.k]||x.k)}</span><div class="meter"><i class="${cls(x.p)}" style="width:${x.p}%"></i></div><em class="num">${x.p}%</em></div>`).join('')||'<div class="empty">Nog geen gegevens</div>'}
  ${ws[0]?`<div class="tip"><b>Instructie-idee:</b> korte herhaling ${esc((SKILLNAME[ws[0].k]||'').toLowerCase())} in de kleine kring met de leerlingen met het signaal Aandacht.</div>`:''}</div></div>`;
}
function renderAccount(B){
  if(!sb){B.innerHTML='<div class="empty">De online functies laden niet. Controleer je internet en vernieuw de pagina.</div>';return}
  if(recovery){B.innerHTML=`<div class="panel form"><h3>Nieuw wachtwoord</h3><label class="l2" for="np">Nieuw wachtwoord (minimaal 8 tekens)</label><input class="fld" id="np" type="password" autocomplete="new-password"><button class="big" id="npBtn">Opslaan</button></div>`;
    $('#npBtn').onclick=async()=>{const v=$('#np').value;if(v.length<8){toast('Minimaal 8 tekens.');return}const {error}=await sb.auth.updateUser({password:v});if(error){toast(errText(error));return}recovery=false;toast('Wachtwoord opgeslagen.');renderAdmin()};return}
  if(ME){B.innerHTML=`<div class="panel form"><h3>Je account</h3>
    <div class="set"><div><b>E-mail</b><div class="small">${esc(ME.user.email)}</div></div></div>
    <div class="set"><div><b>Soort account</b><div class="small">${ME.role==='leraar'?'Leraar':'Ouder'}</div></div></div>
    ${ME.role==='ouder'?`<div class="set"><div><b>Toetspas</b><div class="small">${ME.paid?'Actief':'Nog niet gekocht'}</div></div>${ME.paid?'':'<button class="btn2" data-tab="ouder">Bekijk</button>'}</div>`:''}
    ${ME.role==='ouder'?`<div class="set"><div><b>Weekoverzicht per mail</b><div class="small">Elke zondag een kort bericht: wat ging goed, wat kan beter, en een tip.</div></div><input type="checkbox" id="wkMail" ${ME.weekly?'checked':''} style="width:24px;height:24px"></div>
    <div class="set" style="flex-wrap:wrap"><div style="flex:1;min-width:220px"><b>Aanbrengbonus</b><div class="small">Deel je code. Koopt iemand een pakket, dan krijg jij er gratis een extra pakket bij.</div><div class="code-big num" style="font-size:28px">${esc(ME.ref||'')}</div></div><button class="btn2" id="refCopy">Kopieer bericht</button></div>
    ${!ME.referred&&Date.now()-Date.parse(ME.created_at||0)<30*864e5?`<div class="set" style="flex-wrap:wrap"><div><b>Heb je een aanbrengcode?</b><div class="small">Van een andere ouder. Dan krijgt die ouder een bonus.</div></div><span class="inrow"><input class="fld" id="refIn" maxlength="8" placeholder="KIK....." style="width:150px"><button class="btn2" id="refBtn">Opslaan</button></span></div>`:''}`:''}
    <div class="set"><div><b>Mijn gegevens downloaden</b><div class="small">Alles wat we over jou${ME.role==='ouder'?' en je kinderen':''} bewaren, in één bestand.</div></div><button class="btn2" id="expBtn">Download</button></div>
    <div class="set"><div><b>Uitloggen</b><div class="small">Op een tablet van je kind? Log uit als je klaar bent. Het kind blijft gekoppeld.</div></div><button class="btn2" id="outBtn">Uitloggen</button></div>
    <div class="set"><div><b>Account verwijderen</b><div class="small">Wist je account${ME.role==='ouder'?', je gekoppelde kinderen en al hun oefendata':' en je klassen'}. Dit kan niet ongedaan worden.</div></div><button class="btn2 red" id="delBtn">Verwijderen</button></div>
    <p class="small" style="margin-top:14px"><a href="../privacy.html">Privacy en voorwaarden</a></p></div>`;
    $('#expBtn').onclick=async e=>{e.target.disabled=true;const {data,error}=await sb.rpc('sprong_export_my_data');e.target.disabled=false;if(error){toast(errText(error));return}const b=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='toetskikker-mijn-gegevens.json';document.body.appendChild(a);a.click();a.remove();toast('Bestand gedownload.')};
    const wm=$('#wkMail');if(wm)wm.onchange=async e=>{const {error}=await sb.from('sprong_accounts').update({weekly_mail:e.target.checked}).eq('id',ME.user.id);if(error){toast(errText(error));return}ME.weekly=e.target.checked;toast(e.target.checked?'Je krijgt het weekoverzicht.':'Geen weekoverzicht meer.')};
    const rc=$('#refCopy');if(rc)rc.onclick=async()=>{const t=`Wij oefenen voor de doorstroomtoets met Toetskikker: reclamevrij, geen abonnement. Probeer het 7 dagen gratis op toetskikker.nl en vul bij Account mijn code ${ME.ref} in.`;try{await navigator.clipboard.writeText(t);toast('Bericht gekopieerd. Plak het in WhatsApp.')}catch(e){toast('Je code is '+ME.ref)}};
    const rb=$('#refBtn');if(rb)rb.onclick=async()=>{const {data,error}=await sb.rpc('sprong_set_referrer',{p_code:$('#refIn').value});if(error||data.error){toast(data&&data.error==='bad_code'?'Deze code bestaat niet.':data&&data.error==='too_late'?'Een code invullen kan alleen in de eerste 30 dagen.':errText(error||{}));return}ME.referred=true;toast('Code opgeslagen. Dank je!');renderAdmin()};
    $('#outBtn').onclick=async()=>{await sb.auth.signOut();ME=null;RK=null;RC=null;RCK={};toast('Uitgelogd.');renderAdmin()};
    $('#delBtn').onclick=async e=>{const b=e.target;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Zeker? Tik nog een keer';return}b.disabled=true;const {error}=await sb.functions.invoke('sprong-delete-account',{body:{}});if(error){toast('Verwijderen lukte niet. Probeer het opnieuw.');b.disabled=false;return}S.profiles.forEach(p=>{delete p.key;delete p.remoteId});S.settings.paid=false;save();await sb.auth.signOut();ME=null;RK=null;RC=null;toast('Je account is verwijderd.');renderAdmin()};
    return}
  const reg=authMode==='register';
  B.innerHTML=`<div class="panel form"><div class="seg small-seg" id="modeSeg"><button aria-pressed="${!reg}" data-m="login">Inloggen</button><button aria-pressed="${reg}" data-m="register">Account maken</button></div>
    ${reg?`<label class="l2">Ik ben</label><div class="seg small-seg" id="roleSeg"><button aria-pressed="${authRole==='ouder'}" data-r="ouder">Ouder</button><button aria-pressed="${authRole==='leraar'}" data-r="leraar">Leraar</button></div>
    <label class="l2" for="fName">Voornaam (mag leeg)</label><input class="fld" id="fName" autocomplete="given-name" maxlength="60">`:''}
    <label class="l2" for="fMail">E-mail</label><input class="fld" id="fMail" type="email" autocomplete="email" inputmode="email">
    <label class="l2" for="fPass">Wachtwoord${reg?' (minimaal 8 tekens)':''}</label><input class="fld" id="fPass" type="password" autocomplete="${reg?'new-password':'current-password'}">
    ${reg?'<label class="agree dark"><input type="checkbox" id="fAgree"> Ik ben 18 jaar of ouder, ik ben ouder, verzorger of leraar, en ik ga akkoord met de <a href="../privacy.html" target="_blank" rel="noopener">privacy en voorwaarden</a>.</label>':''}
    <button class="big" id="authBtn">${reg?'Account maken':'Inloggen'}</button>
    ${reg?'':'<button class="ghost" id="forgot" style="margin-top:8px">Wachtwoord vergeten?</button>'}
    <p class="small" style="margin-top:12px">Kinderen hebben geen account nodig. Alleen ouders en leraren loggen in.</p></div>`;
  $('#modeSeg').onclick=e=>{const b=e.target.closest('button');if(b){authMode=b.dataset.m;renderAccount(B)}};
  const rs=$('#roleSeg');if(rs)rs.onclick=e=>{const b=e.target.closest('button');if(b){authRole=b.dataset.r;rs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}};
  const fg=$('#forgot');if(fg)fg.onclick=async()=>{const m=$('#fMail').value.trim();if(!m){toast('Vul eerst je e-mail in.');return}await sb.auth.resetPasswordForEmail(m,{redirectTo:location.href.split('#')[0]});toast('Als dit adres bestaat, krijg je een mail.')};
  $('#authBtn').onclick=async e=>{
    const b=e.target,mail=$('#fMail').value.trim(),pw=$('#fPass').value;
    if(!/^\S+@\S+\.\S+$/.test(mail)){toast('Vul een geldig e-mailadres in.');return}
    if(reg&&pw.length<8){toast('Kies een wachtwoord van minimaal 8 tekens.');return}
    if(reg&&!$('#fAgree').checked){toast('Ga eerst akkoord met de voorwaarden.');return}
    b.disabled=true;
    if(reg){const name=$('#fName').value.trim();const {data,error}=await sb.auth.signUp({email:mail,password:pw,options:{data:{app:'sprong',role:authRole,name},emailRedirectTo:location.href.split('#')[0]}});b.disabled=false;
      if(error){toast(errText(error));return}
      if(!data.session){B.innerHTML=`<div class="panel form"><h3>Check je mail</h3><p>We stuurden een bevestigingsmail naar <b>${esc(mail)}</b>. Klik op de link en log daarna hier in.</p><button class="btn2" id="toLogin">Naar inloggen</button></div>`;$('#toLogin').onclick=()=>{authMode='login';renderAccount(B)};return}
      await loadMe(authRole,name)}
    else{const {error}=await sb.auth.signInWithPassword({email:mail,password:pw});b.disabled=false;if(error){toast(errText(error));return}await loadMe()}
    RK=null;RC=null;aTab=ME&&ME.role==='leraar'?'leraar':'ouder';toast('Ingelogd.');renderAdmin()};
}
function renderInst(B){
  B.innerHTML=`<div class="panel form">
    <h3>Instellingen op dit apparaat</h3>
    <div class="set"><div><b>Sprongen per dag</b><div class="small">Na dit aantal rondes krijgt je kind een pauze. Zonder toetspas na 7 dagen: 1 per dag.</div></div><select id="sMax">${[1,2,3,4,5,8].map(n=>`<option ${n==S.settings.maxRounds?'selected':''}>${n}</option>`).join('')}</select></div>
    <div class="set"><div><b>Geluid</b><div class="small">Piepjes bij goed en fout.</div></div><select id="sSnd"><option value="1" ${S.settings.sound?'selected':''}>Aan</option><option value="0" ${S.settings.sound?'':'selected'}>Uit</option></select></div>
    <div class="set"><div><b>Pincode wijzigen</b><div class="small">Je kiest bij de volgende keer openen een nieuwe.</div></div><button class="btn2" id="sPin">Wijzigen</button></div>
    <div class="set"><div><b>Back-up maken</b><div class="small">Kopieer alle voortgang van dit apparaat (JSON).</div></div><button class="btn2" id="sCopy">Kopieer</button></div>
    <div class="set" style="flex-wrap:wrap"><div><b>Back-up terugzetten</b><div class="small">Plak hier een back-up.</div></div><textarea id="sRest" rows="2" class="fld" style="font-size:14px"></textarea><button class="btn2" id="sRestBtn">Terugzetten</button></div>
    ${S.profiles.map(p=>`<div class="set"><div style="display:flex;gap:10px;align-items:center">${frog(p.c,36)}<div><b>${esc(p.name)}</b><div class="small">${p.key?'Gekoppeld aan een account':'Alleen op dit apparaat'}</div></div></div><button class="btn2 red" data-del="${esc(p.id)}">Van dit apparaat halen</button></div>`).join('')}
    <p class="small" style="margin-top:16px">Privacy: zonder account blijft alles op dit apparaat. Met account staat de oefendata versleuteld opgeslagen bij Supabase in de EU (Ierland). Geen reclame, geen tracking, geen verkoop van gegevens. <a href="../privacy.html">Lees meer</a>.</p>
  </div>`;
  $('#sMax').onchange=e=>{S.settings.maxRounds=+e.target.value;save()};
  $('#sSnd').onchange=e=>{S.settings.sound=e.target.value==='1';save()};
  $('#sPin').onclick=e=>{S.settings.pin=null;save();e.target.textContent='Gedaan'};
  $('#sCopy').onclick=async e=>{try{await navigator.clipboard.writeText(JSON.stringify(S.profiles.map(({key,...r})=>r),null,1));e.target.textContent='Gekopieerd'}catch(err){e.target.textContent='Lukt niet'}};
  $('#sRestBtn').onclick=e=>{try{const a=JSON.parse($('#sRest').value);if(!Array.isArray(a))throw 0;a.forEach(p=>{if(p&&p.id&&p.name&&!S.profiles.find(x=>x.id===p.id))S.profiles.push({id:String(p.id),name:String(p.name).slice(0,14),c:COLORS.includes(p.c)?p.c:COLORS[0],groep:+p.groep||8,created:+p.created||Date.now(),log:Array.isArray(p.log)?p.log:[],rounds:Array.isArray(p.rounds)?p.rounds:[]})});save();renderAdmin()}catch(err){e.target.textContent='Klopt niet'}};
  B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(b.dataset.sure){S.profiles=S.profiles.filter(p=>p.id!==b.dataset.del);save();renderAdmin()}else{b.dataset.sure=1;b.textContent='Zeker? Tik nog een keer'}});
}
function demoClass(){
  const names=['Noor','Daan','Sem','Lotte','Finn','Julia','Mees','Saar','Liam','Emma','Bram','Zoë','Milan','Isa','Luuk','Fenna','Ravi','Yara'];
  let seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
  return names.map((n,i)=>{const base=45+r()*50;const sk=['procenten','breuken','werkwoorden','verwijswoord','tijd','kommagetallen'].map(k=>({k,p:Math.round(Math.min(100,base+(r()-.5)*40))}));const cnt=i===16?0:Math.round(20+r()*80);
   return{id:'d'+i,name:n+' '+String.fromCharCode(65+Math.floor(r()*26))+'.',s:{mins:cnt?Math.round(cnt*.45):0,acc:cnt?Math.round(base):null,count:cnt,sub:{rekenen:cnt?Math.round(Math.min(99,base+(r()-.5)*20)):null,taal:cnt?Math.round(Math.min(99,base+(r()-.5)*24)):null,lezen:cnt?Math.round(Math.min(99,base+(r()-.5)*24)):null},skills:cnt?sk:[],last:cnt?Date.now()-r()*4*864e5:null}}});
}
/* koppelcode op kindapparaat */
$('#pairOpen').onclick=()=>{sTap();if(!sb){toast('Je bent offline. Probeer het later.');return}$('#pairIn').value='';$('#pairErr').textContent='';$('#pairModal').classList.add('on');setTimeout(()=>$('#pairIn').focus(),50)};
$('#pairCancel').onclick=()=>$('#pairModal').classList.remove('on');
$('#pairGo').onclick=async e=>{
  const code=$('#pairIn').value.replace(/\s/g,'').toUpperCase();if(code.length!==8){$('#pairErr').textContent='Een koppelcode heeft 8 tekens.';return}
  e.target.disabled=true;const {data,error}=await sb.rpc('sprong_pair',{p_code:code});e.target.disabled=false;
  if(error||data.error){$('#pairErr').textContent=data&&data.error==='too_many_attempts'?'Te vaak geprobeerd. Wacht een kwartier.':errText(error||{message:data.error});return}
  const m=data.meta;S.profiles=S.profiles.filter(p=>p.remoteId!==data.id);
  const log=(data.answers||[]).map(a=>({...a,t:+a.t}));const rounds=(data.rounds||[]).map(r=>({...r,t:+r.t}));
  const p={id:'k'+Date.now().toString(36),remoteId:data.id,key:data.device_key,name:m.nickname,c:m.color,groep:m.groep,className:m.class_name,paid:!!m.paid,maxRounds:m.max_rounds,weekGoal:m.week_goal_min,voorlezen:!!m.voorlezen,owned:m.owned||[],planDays:m.plan_days,reward:m.reward,created:Date.parse(m.created_at),log,rounds,sl:log.length,sr:rounds.length};
  S.profiles.push(p);save();$('#pairModal').classList.remove('on');sGood();cur=p.id;show('home');toast('Gekoppeld! Hoi '+p.name+'.');
};
$('#pairIn').addEventListener('keydown',e=>{if(e.key==='Enter')$('#pairGo').click()});
if(sb)sb.auth.onAuthStateChange((ev)=>{if(ev==='PASSWORD_RECOVERY'){recovery=true;aTab='account';openGate()}});

/* print */
$('#printGo').onclick=()=>window.print();$('#printClose').onclick=()=>document.body.classList.remove('show-print');
/* start */
show('welkom');syncAll();if(sb){loadMe().then(()=>{if(location.hash==='#betaald'){history.replaceState(null,'',location.pathname);toast('Bedankt! We checken je betaling.');let n=0;const iv=setInterval(async()=>{await loadMe();if((ME&&ME.paid)||++n>8){clearInterval(iv);if(ME&&ME.paid){toast('Je toetspas is actief!');syncAll()}}},3000)}}).catch(()=>{})}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('../sw.js',{scope:'../'}).catch(()=>{});
}
