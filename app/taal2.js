/* Toetskikker extra taalstof groep 7/8: zinsdelen (ontleden) en woordsoorten.
   Alles wordt met een vaste reeks getallen gemaakt, zodat elke vorm klopt en elke keer hetzelfde is. */
(function(){
const C=window.TK_CONTENT;if(!C)return;C.taal=C.taal||[];const T=C.taal;
let seed=20261207;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const seen=new Set();
const put=(sk,q,good,wrong,u,l)=>{const o=[good,...wrong.filter((w,i)=>w!==good&&wrong.indexOf(w)===i)].slice(0,4);if(o.length<4)return;const k=q+'|'+good;if(seen.has(k))return;seen.add(k);T.push([sk,q,o,u,l])};
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* zinsdelen */
const SG=['De buurvrouw','Mijn oma','De trainer','Het meisje','Sam','De bakker','Onze juf','Mijn broertje','De dokter','Lisa'];
const PL=['De kinderen','Mijn ouders','De buren','De voetballers','Onze vrienden','De bakkers'];
/* per werkwoord alleen bepalingen die bij de zin passen (nummers uit BP), zodat er geen rare zinnen ontstaan */
const VB=[['bakt','bakken','een appeltaart','134567'],['koopt','kopen','een nieuw boek','1567'],['leest','lezen','de krant','01457'],['repareert','repareren','de fiets','0123567'],['tekent','tekenen','een paard','01234567'],['vindt','vinden','een sleutel','0124'],['wast','wassen','de auto','123567'],['pakt','pakken','de jas','156'],['schildert','schilderen','de muur','134567'],['plukt','plukken','verse bloemen','0137'],['draagt','dragen','een zware tas','1256'],['maakt','maken','een werkstuk','134567']];
const BP=['in de tuin','na het eten','op het plein','met veel zorg','in de keuken','vanavond','zonder hulp','op zaterdag'];
for(let i=0;i<260;i++){
  const pl=rnd()<.4,s=pick(pl?PL:SG),[a,b,lv,past]=pick(VB),bp=BP[+pick(past.split(''))];
  const pv=pl?b:a;const inv=rnd()<.45;
  const zin=inv?`${cap(bp)} ${pv} ${s.toLowerCase().replace(/^(de|het|mijn|onze)\b/,m=>m)} ${lv}.`:`${s} ${pv} ${lv} ${bp}.`;
  const nm=/^(Sam|Lisa)$/.test(s)?s:s[0].toLowerCase()+s.slice(1);
  const subj=inv?(/^(Sam|Lisa)$/.test(s)?s:nm):s;
  const delen=[subj,pv,lv,bp];
  const lvl=inv?(pl?3:2):(pl?2:1);
  const Z=inv?`${cap(bp)} ${pv} ${subj} ${lv}.`:zin;
  const q=t=>`Zin: "${Z}" ${t}`;
  put('grammatica',q('Wat is de persoonsvorm?'),pv,[subj,lv,bp],`De persoonsvorm verandert mee met het onderwerp. Hier is het "${pv}".`,lvl);
  put('grammatica',q('Wat is het onderwerp?'),subj,[pv,lv,bp],`Vraag: wie of wat ${pv}? Dat is "${subj}".`,lvl);
  put('grammatica',q('Wat is het lijdend voorwerp?'),lv,[subj,pv,bp],`Vraag: wie of wat ${pv} ${nm}? Dat is "${lv}".`,Math.min(3,lvl+1));
  put('grammatica',q('Welk zinsdeel vertelt wanneer, waar of hoe het gebeurt?'),bp,[subj,pv,lv],`Een bijwoordelijke bepaling vertelt wanneer, waar of hoe het gebeurt: "${bp}".`,lvl);
}
/* woordsoorten */
const LID=['de','het','een'];
/* Zinnen die kloppen: alleen mensen en dieren doen iets, het werkwoord past bij wie het doet, en de plek past bij het werkwoord. */
const ADJ=['kleine','grote','vrolijke','boze','lieve','snelle','rustige','slimme'];
const NOUN=[['hond','de',0],['kat','de',0],['paard','het',0],['jongen','de',1],['meisje','het',1],['kind','het',1]];
const WWP=[['rent',0,1,[['naar','de','tuin'],['naar','het','huis'],['achter','de','fiets'],['achter','de','kat']]],
 ['kijkt',0,0,[['naar','de','fiets'],['naar','het','paard'],['in','de','tas'],['naar','het','huis']]],
 ['springt',0,1,[['in','de','tuin'],['over','de','tas'],['achter','het','huis']]],
 ['wacht',0,0,[['bij','de','school'],['voor','het','huis'],['bij','de','fiets'],['in','de','tuin']]],
 ['speelt',0,0,[['in','de','tuin'],['bij','de','school'],['met','de','hond'],['met','de','kat'],['achter','het','huis']]],
 ['loopt',0,1,[['naar','de','school'],['naar','de','tuin'],['achter','de','hond'],['in','de','tuin']]],
 ['zingt',1,0,[['in','de','tuin'],['voor','de','school'],['in','het','huis']]],
 ['lacht',1,0,[['in','de','tuin'],['bij','de','school'],['met','het','meisje'],['met','de','jongen']]],
 ['zoekt',1,0,[['in','de','tas'],['in','het','huis'],['achter','het','huis'],['onder','de','fiets'],['bij','de','school']]],
 ['werkt',1,0,[['in','de','tuin'],['in','het','huis'],['bij','de','school'],['met','de','jongen']]]];
const BIJ=['vaak','nooit','altijd','soms','vandaag','weleens'];
const VG=['en','maar','want','dus','omdat','of'];
for(let i=0;i<220;i++){
  const adj=pick(ADJ),[n,lidw,mens]=pick(NOUN),[ww,alleenMens,beweging,plekken]=pick(WWP.filter(x=>!x[1]||mens));
  const [vz,l2,n2]=pick(plekken.filter(x=>x[2]!==n)),bij=pick(beweging?[...BIJ,'snel']:BIJ);
  const lidwoord=lidw==='de'?'De':'Het';
  const zin=`${lidwoord} ${adj} ${n} ${ww} ${bij} ${vz} ${l2} ${n2}.`;
  const lvl=2;
  const alle=[adj,n,ww,bij,vz,n2];
  const q=t=>`Zin: "${zin}" ${t}`;
  put('grammatica',q('Welk woord is een zelfstandig naamwoord?'),n,[adj,ww,bij,vz],`Een zelfstandig naamwoord is een ding, dier of persoon. Je kunt er "de" of "het" voor zetten: ${lidw} ${n}.`,lvl);
  put('grammatica',q('Welk woord is een bijvoeglijk naamwoord?'),adj,[n,ww,vz,n2],`Een bijvoeglijk naamwoord zegt hoe iets is: ${adj} ${n}.`,lvl);
  put('grammatica',q('Welk woord is een werkwoord?'),ww,[adj,n,bij,n2],`Een werkwoord zegt wat iemand doet: ${ww}.`,lvl);
  put('grammatica',q('Welk woord is een voorzetsel?'),vz,[adj,n,ww,bij],`Een voorzetsel staat voor een zelfstandig naamwoord en zegt waar of hoe: ${vz} ${l2} ${n2}.`,3);
  put('grammatica',q('Welk woord is een bijwoord?'),bij,[adj,n,vz,n2],`Een bijwoord zegt hoe, wanneer of hoe vaak het gebeurt: ${bij}.`,3);
}
/* verbinden: voegwoorden */
/* Bij elke zin past maar één voegwoord. De foute antwoorden zijn zo gekozen dat ze echt niet kunnen. */
const VGZ=[['Ik blijf thuis','het regent','omdat',['maar','of','dus'],'"Omdat" geeft de reden: waarom blijf ik thuis?'],
 ['Ik wil een ijsje','ik heb geen geld','maar',['want','dus','of'],'"Maar" laat een tegenstelling zien: ik wil het wel, het kan niet.'],
 ['Ze pakt haar tas','ze loopt naar buiten','en',['want','of','omdat'],'"En" zet twee dingen achter elkaar die allebei gebeuren.'],
 ['Hij moet slapen','hij is erg moe','want',['maar','of','dus'],'"Want" geeft de reden: waarom moet hij slapen?'],
 ['Wil je thee','wil je liever koffie?','of',['want','dus','omdat'],'"Of" laat een keuze zien: het een of het ander.'],
 ['Het is koud','ik doe mijn jas aan','dus',['maar','want','of'],'"Dus" geeft het gevolg: wat doe ik doordat het koud is?']];
VGZ.forEach(([a,b,v,fout,u])=>put('grammatica',`Welk voegwoord past: "${a} ___ ${b}${/\?$/.test(b)?'':'.'}"`,v,fout,u,3));
/* meervoud en verkleinwoord */
const MV=[['kind','kinderen'],['ei','eieren'],['stad','steden'],['blad','bladeren'],['lied','liederen'],['schip','schepen'],['dag','dagen'],['glas','glazen'],['hoed','hoeden'],['pad','paden'],['jas','jassen'],['mand','manden'],['rad','raderen'],['gat','gaten'],['stuk','stukken'],['auto','auto\'s'],['foto','foto\'s'],['paraplu','paraplu\'s'],['baby','baby\'s'],['dorp','dorpen']];
MV.forEach(([e,m])=>{put('spelling',`Wat is het meervoud van "${e}"?`,m,[e+'s',e+'en',e+'\'s',e+e.slice(-1)+'en',e+'ën'].filter(x=>x!==m).slice(0,3),`Het meervoud van ${e} is ${m}.`,2)});
const VK=[['boom','boompje'],['huis','huisje'],['bloem','bloempje'],['ring','ringetje'],['koning','koninkje'],['jongen','jongetje'],['lamp','lampje'],['kar','karretje'],['stam','stammetje'],['vis','visje'],['bal','balletje'],['pan','pannetje'],['man','mannetje'],['bed','bedje'],['raam','raampje'],['mes','mesje'],['tas','tasje'],['wolk','wolkje']];
VK.forEach(([e,m])=>put('spelling',`Wat is het verkleinwoord van "${e}"?`,m,[e+'tje',e+'je',e+'etje',e+'pje'].filter(x=>x!==m).slice(0,3),`Het verkleinwoord is ${m}.`,2));
})();
