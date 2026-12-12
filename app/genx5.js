/* Toetskikker groep 5: eigen rekenvragen voor kinderen van 8 en 9.
   Gebaseerd op de tussendoelen van SLO (tafels en deeltafels automatiseren, getallen tot 1000, optellen en aftrekken
   tot 1000, klok en geld). Alle vragen zijn zelf geschreven. Wordt gebruikt zodra het kind in groep 5 zit (window.TK_G5).
   Niveau 1 is rustig opbouwen, niveau 2 is gemengd, niveau 3 is snel en zonder hulp. */
window.TK_V5=function(H){
const {GEN,pick:P,rnd:R,shuf:S,nl:N,eur:E,uniq4,opts}=H;
const Lv=()=>H.lv();
const mc=(q,ans,c,u,f)=>{const r=opts(ans,c,f||(x=>N(x)));return{q,a:r.a,o:r.o,u}};
const tx=(q,a,w,u)=>{const o=uniq4(a,w);if(o.length<4)return null;return{q,a,o:S(o),u}};
const W=['Sara','Daan','Noor','Milan','Fenna','Luuk','Yara','Tim','Lotte','Jesse','Emma','Finn','Mila','Sem'];
const ok=q=>q&&q.q&&q.a&&Array.isArray(q.o)&&q.o.length===4&&new Set(q.o).size===4&&q.o.includes(q.a)&&!/NaN|undefined|Infinity|-\d/.test(q.o.join('|'));
const maak=(lijst)=>function(){for(let t=0;t<12;t++){let q=null;try{q=P(lijst)()}catch(e){}if(ok(q))return q}return lijst[0]()};

/* welke tafels bij welk niveau: 2, 5, 10 eerst, dan 3 en 4, dan 6 tot 9 */
const T1=[2,5,10],T2=[3,4],T3=[6,7,8,9];
const tafelKeus=()=>{const l=Lv();const r=Math.random();
  if(l<=1)return r<.7?P(T1):P(T2);
  if(l===2)return r<.25?P(T1):r<.6?P(T2):P(T3);
  return r<.1?P(T1):r<.3?P(T2):P(T3)};
const tipVoor=(t,b)=>{const g=t*b;
  if(t===2||b===2)return`${t} × ${b} = ${g}. Een keer 2 is dubbel zo veel.`;
  if(t===5||b===5)return`${t} × ${b} = ${g}. Bij de tafel van 5 eindigt het antwoord op 0 of 5.`;
  if(t===10||b===10)return`${t} × ${b} = ${g}. Bij de tafel van 10 zet je een 0 achter het getal.`;
  if(t===9||b===9){const o=t===9?b:t;return`${t} × ${b} = ${g}. Tip: ${o} × 10 = ${o*10} en dan ${o} eraf: ${o*10} - ${o} = ${g}.`}
  if(t===4||b===4){const o=t===4?b:t;return`${t} × ${b} = ${g}. Tip: ${o} × 4 is twee keer verdubbelen: ${o*2} en dan ${o*4}.`}
  if(t===3||b===3){const o=t===3?b:t;return`${t} × ${b} = ${g}. Tip: ${o} × 3 is ${o} × 2 en dan nog ${o}: ${o*2} + ${o} = ${g}.`}
  return`${t} × ${b} = ${g}. ${b} × ${t} is hetzelfde.`};

/* tafels */
const TAFELS=[
 ()=>{const t=tafelKeus(),b=R(1,10),r=Math.random()<.5;const g=t*b;const A=r?t:b,B=r?b:t;return mc(`${A} × ${B} = ?`,g,[g+t,g-t,g+B,g-B>0?g-B:g+10],tipVoor(t,b))},
 ()=>{const t=tafelKeus(),b=R(2,10);const g=t*b;return mc(`? × ${t} = ${g}`,b,[b+1,b-1,b+2,t],`${b} × ${t} = ${g}. Je zoekt hoe vaak ${t} in ${g} past.`)},
 ()=>{const t=tafelKeus();const b=R(2,9);const rij=[1,2,3,4].map(i=>t*(b-1+i-1));return mc(`Welk getal komt hierna? ${rij.slice(0,3).join(', ')}, ...`,rij[3],[rij[3]+t,rij[3]-t,rij[2]+1,rij[3]+1],`Dit is de tafel van ${t}. Je telt steeds ${t} erbij: ${rij[2]} + ${t} = ${rij[3]}.`)},
 ()=>{const t=tafelKeus(),b=R(2,10);const dingen=[['eieren','doos','elke'],['stickers','vel','elk'],['knikkers','zakje','elk'],['koekjes','pak','elk'],['pennen','bakje','elk'],['appels','mand','elke']];const [it,v,el]=P(dingen);const g=t*b;return mc(`In ${el} ${v} zitten ${t} ${it}. Er zijn ${b} ${v==='doos'?'dozen':v==='mand'?'manden':v==='bakje'?'bakjes':v==='vel'?'vellen':v==='zakje'?'zakjes':'pakken'}. Hoeveel ${it} zijn dat samen?`,g,[g+t,g-t,t+b,g+b],`${b} keer ${t} is ${g}. Dat is ${b} × ${t} = ${g}.`)},
 ()=>{const t=tafelKeus(),b=R(2,9);const g=t*b;const goed=`${b} × ${t}`;const fouten=[`${b} + ${t}`,`${b} × ${t+1}`,`${t} + ${t}`,`${b+1} × ${t}`];return tx(`Welke som heeft ${g} als antwoord?`,goed,fouten,`${b} × ${t} = ${g}.`)},
 ()=>{const t=tafelKeus(),b=R(2,9);const g=t*b;const gelijk=`${b} × ${t}`;return tx(`Welke som is hetzelfde als ${t} × ${b}?`,gelijk,[`${t} + ${b}`,`${t} × ${b+1}`,`${b} + ${t}`,`${t} - ${b}`],`Bij keersommen mag je de getallen omdraaien. ${t} × ${b} en ${b} × ${t} hebben allebei ${g} als antwoord.`)},
 ()=>{if(Lv()<2)return null;const t=P([3,4,6,7,8,9]);const b=R(3,9);const g=t*b;return mc(`Welke som klopt? ${t} × ${b} = ...`,g,[g+1,g-1,g+t,g-t],tipVoor(t,b))},
 ()=>{if(Lv()<3)return null;const t=P([6,7,8,9]),b=P([6,7,8,9]);const g=t*b;return mc(`${t} × ${b} = ?`,g,[g+t,g-t,g+b,g+10],tipVoor(t,b))}
];
GEN.tafels=maak(TAFELS);

/* deeltafels */
const DEEL=[
 ()=>{const t=tafelKeus(),b=R(2,10);const g=t*b;return mc(`${g} : ${t} = ?`,b,[b+1,b-1,b+2,t],`${t} × ${b} = ${g}. Dus ${g} : ${t} = ${b}.`)},
 ()=>{const t=tafelKeus(),b=R(2,10);const g=t*b;const w=P(W);const it=P(['kaartjes','snoepjes','stickers','potloden','knikkers']);return mc(`${w} verdeelt ${g} ${it} eerlijk over ${t} kinderen. Hoeveel krijgt elk kind?`,b,[b+1,b-1,g-t,t],`${t} × ${b} = ${g}. Dus ${g} : ${t} = ${b}.`)},
 ()=>{const t=tafelKeus(),b=R(2,10);const g=t*b;return mc(`Hoeveel keer past ${t} in ${g}?`,b,[b+1,b-1,b+2,t],`${t} × ${b} = ${g}. ${t} past ${b} keer in ${g}.`)},
 ()=>{const t=tafelKeus(),b=R(2,10);const g=t*b;return mc(`${g} : ? = ${b}`,t,[t+1,t-1,b,t+2],`Je zoekt ${b} × ? = ${g}. Dat is ${b} × ${t} = ${g}.`)},
 ()=>{const t=tafelKeus(),b=R(2,9);const g=t*b;const goed=`${t} × ${b}`;return tx(`Welke keersom helpt je bij ${g} : ${t}?`,goed,[`${t} + ${b}`,`${g} × ${t}`,`${t} - ${b}`,`${g} + ${t}`],`${t} × ${b} = ${g}. Dus ${g} : ${t} = ${b}.`)},
 ()=>{if(Lv()<2)return null;const t=P([3,4,6,7,8,9]),b=R(3,9);const g=t*b;return mc(`${g} : ${t} = ?`,b,[b+1,b-1,b+2,t],`${t} × ${b} = ${g}. Dus ${g} : ${t} = ${b}.`)}
];
GEN.deeltafels=maak(DEEL);

/* rekenen tot 1000 */
const HT=n=>Math.floor(n/100),TT=n=>Math.floor(n/10)%10,EE=n=>n%10;
const OPT=[
 /* getallen lezen en bouwen */
 ()=>{const h=R(1,9),t=R(0,9),e=R(0,9);const n=h*100+t*10+e;return mc(`Welk getal is ${h} honderdtallen, ${t} tientallen en ${e} eenheden?`,n,[h*100+e*10+t,t*100+h*10+e,n+10,n-100>0?n-100:n+100],`${h} honderdtallen is ${h*100}, ${t} tientallen is ${t*10}, ${e} eenheden is ${e}. Samen ${n}.`)},
 ()=>{const n=R(120,979);return mc(`Welk getal komt direct na ${n}?`,n+1,[n-1,n+10,n+100,n+2],`Na ${n} komt ${n+1}.`)},
 ()=>{const n=R(2,9)*100;return mc(`Welk getal komt direct voor ${n}?`,n-1,[n+1,n-10,n-100,n-2],`Voor ${n} komt ${n-1}.`)},
 ()=>{const n=R(120,890);const t=R(1,4)*10;return mc(`Wat is ${n} + ${t}?`,n+t,[n+t+10,n+t-10,n+t+1,n+t*10],`${n} + ${t}: de tientallen gaan erbij, de rest blijft. ${n} + ${t} = ${n+t}.`)},
 /* optellen */
 ()=>{const a=R(1,8)*100+R(0,4)*10,b=R(1,9-HT(a)<1?1:Math.min(8,9-HT(a)))*100;return mc(`${a} + ${b} = ?`,a+b,[a+b+10,a+b-100,a+b+100,a+b-10],`Eerst de honderdtallen: ${a} + ${b} = ${a+b}.`)},
 ()=>{const a=R(1,7)*100+R(1,8)*10,b=R(1,9)*10;if(a+b>=1000)return null;return mc(`${a} + ${b} = ?`,a+b,[a+b+10,a+b-10,a+b+100,a+b-100],`${a} + ${b}. Splits: ${a} + ${b} = ${a+b}.`)},
 ()=>{if(Lv()<2)return null;const a=R(2,7)*100+R(1,8)*10+R(1,9),b=R(11,69);if(a+b>=1000)return null;const bt=Math.floor(b/10)*10,be=b%10;return mc(`${a} + ${b} = ?`,a+b,[a+b+10,a+b-10,a+b+1,a+b-1],`Rijg: ${a} + ${bt} = ${a+bt}, dan + ${be} = ${a+b}.`)},
 ()=>{if(Lv()<3)return null;const a=R(2,5)*100+R(10,89),b=R(2,4)*100+R(11,89);if(a+b>=1000)return null;return mc(`${a} + ${b} = ?`,a+b,[a+b+10,a+b-10,a+b+100,a+b-100],`Splits ${b} in ${Math.floor(b/100)*100} en ${b%100}. ${a} + ${Math.floor(b/100)*100} = ${a+Math.floor(b/100)*100}, dan + ${b%100} = ${a+b}.`)},
 /* aftrekken */
 ()=>{const a=R(3,9)*100,b=R(1,Math.min(8,HT(a)-1)||1)*100;return mc(`${a} - ${b} = ?`,a-b,[a-b+100,a-b-100,a-b+10,a-b-10],`${HT(a)} honderdtallen min ${HT(b)} honderdtallen is ${HT(a)-HT(b)} honderdtallen. Dus ${a-b}.`)},
 ()=>{const a=R(3,9)*100+R(2,9)*10,b=R(1,Math.min(9,TT(a)))*10;return mc(`${a} - ${b} = ?`,a-b,[a-b+10,a-b-10,a-b+100,a-b-100],`${a} - ${b}. Je haalt ${b===10?'1 tiental':b/10+' tientallen'} eraf: ${a-b}.`)},
 ()=>{if(Lv()<2)return null;const a=R(3,9)*100+R(0,5)*10,b=R(11,59);const bt=Math.floor(b/10)*10,be=b%10;return mc(`${a} - ${b} = ?`,a-b,[a-b+10,a-b-10,a-b+1,a-b-1],`Rijg terug: ${a} - ${bt} = ${a-bt}, dan - ${be} = ${a-b}.`)},
 ()=>{if(Lv()<3)return null;const a=R(5,9)*100+R(10,40),b=R(2,4)*100+R(41,89);if(a-b<=0)return null;return mc(`${a} - ${b} = ?`,a-b,[a-b+10,a-b-10,a-b+100,a-b-100],`Tel op vanaf ${b}: ${b} + ${a-b} = ${a}. Dus ${a} - ${b} = ${a-b}.`)},
 ()=>{const a=R(1,9)*100;const b=R(1,9)*10;const n=a+b;return mc(`${n} - ${a} = ?`,b,[b+10,a,b-10>0?b-10:b+20,n-b],`${n} - ${a} = ${b}. De honderdtallen gaan eraf.`)},
 ()=>{const n=R(2,9)*100;const b=R(2,9)*10;return mc(`${n} + ${b} = ${n+b}. Dus ${n+b} - ${b} = ?`,n,[n+10,n-10,n-100,b],`Optellen en aftrekken horen bij elkaar. ${n+b} - ${b} = ${n}.`)},
 /* afronden en schatten, op tientallen */
 ()=>{const n=R(112,987);if(n%10===0||n%10===5)return null;const r=Math.round(n/10)*10;return mc(`Rond ${n} af op tientallen.`,r,[r+10,r-10,Math.floor(n/100)*100,r+100],`${n} ligt tussen ${Math.floor(n/10)*10} en ${Math.floor(n/10)*10+10}. Het ligt dichter bij ${r}.`)},
 ()=>{const n=R(2,9)*100+R(11,89);const g=n>=500?'groter':'kleiner';return tx(`Welk getal is ${g} dan ${n}?`,String(g==='groter'?n+R(5,40):n-R(5,40)),[String(g==='groter'?n-R(5,40):n+R(5,40)),String(g==='groter'?n-R(41,90):n+R(41,90)),String(g==='groter'?n-1:n+1)],`Kijk eerst naar de honderdtallen, dan naar de tientallen.`)}
];
GEN.optellen=maak(OPT);

/* rekenverhaaltjes (redactiesommen) */
const VERH=[
 ()=>{const w=P(W),a=R(2,6),b=R(3,9),c=R(2,9);const g=a*b+c;return mc(`${w} koopt ${a} pakjes met ${b} stickers en nog ${c} losse stickers. Hoeveel stickers heeft ${w} samen?`,g,[a+b+c,a*b,g+b,g-c-1],`Eerst ${a} × ${b} = ${a*b}. Dan + ${c} = ${g}.`)},
 ()=>{const w=P(W),a=R(3,9),p=R(2,5);const g=a*p;const rest=R(2,9);return mc(`${w} heeft ${g+rest} euro. ${w} koopt ${a} schriften van ${p} euro. Hoeveel euro houdt ${w} over?`,rest,[g,g+rest,rest+p,rest+1],`${a} × ${p} = ${g} euro. ${g+rest} - ${g} = ${rest} euro.`,x=>x+' euro')},
 ()=>{const a=R(120,450),b=R(30,290);return mc(`In de bieb staan ${a} boeken. Er komen ${b} boeken bij. Hoeveel boeken zijn er dan?`,a+b,[a+b+10,a+b-10,a-b,a+b+100],`${a} + ${b} = ${a+b}.`)},
 ()=>{const a=R(400,900),b=R(40,290);return mc(`Op een school zitten ${a} kinderen. Er gaan ${b} kinderen op schoolreis. Hoeveel kinderen blijven er op school?`,a-b,[a-b+10,a-b-10,a+b,a-b+100],`${a} - ${b} = ${a-b}.`)},
 ()=>{const w=P(W),t=P([2,3,4,5,6]),k=R(3,8);const g=t*k;return mc(`${w} deelt ${g} snoepjes eerlijk uit aan ${k} vrienden. Hoeveel snoepjes krijgt elke vriend?`,t,[t+1,t-1,g-k,k],`${g} : ${k} = ${t}, want ${k} × ${t} = ${g}.`)},
 ()=>{const w=P(W),d=R(3,8),a=R(2,5);const g=d*a;return mc(`Een bus heeft ${d} rijen met ${a} stoelen. ${w} telt hoeveel stoelen er zijn. Hoeveel stoelen zijn dat?`,g,[d+a,g+a,g-a,g+d],`${d} × ${a} = ${g}.`)},
 ()=>{const a=R(2,5)*2,b=R(3,6);const g=a*b;return mc(`Je schenkt ${b} bekers limonade in. In elke beker gaat ${a} deciliter. Hoeveel deciliter limonade is dat samen?`,g,[a+b,g+a,g-a,g+10],`${b} × ${a} = ${g} deciliter.`,x=>x+' deciliter')},
 ()=>{const a=R(2,9),b=R(2,9);const w=P(W);const g=a*10+b;return mc(`${w} telt ${a} tientallen en ${b} losse knikkers. Hoeveel knikkers zijn dat?`,g,[a+b,b*10+a,g+10,g-10>0?g-10:g+20],`${a} tientallen is ${a*10}. Dan + ${b} = ${g}.`)},
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);const w=P(W);const g=a+b+c;return mc(`${w} leest op maandag ${a} bladzijden, op dinsdag ${b} en op woensdag ${c}. Hoeveel bladzijden is dat samen?`,g,[g+1,g-1,a+b,g+10],`${a} + ${b} + ${c} = ${g}.`)}
];
GEN.redactie=maak(VERH);

/* klok, geld en meten: voor groep 5 kiezen we eigen, rustige vormen */
const f2=(h,m)=>`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
const V={};
V.klok=[
 ()=>{const h=R(1,12);const m=P([0,15,30,45]);const woord=m===0?`${h} uur`:m===15?`kwart over ${h}`:m===30?`half ${h%12+1}`:`kwart voor ${h%12+1}`;const dig=f2(h,m);return tx(`Het is ${woord}. Wat staat er op een digitale klok?`,dig,[f2(h%12+1,m),f2(h,m===0?30:m===15?45:m===30?0:15),f2(h,m+5>59?m:m+5),f2((h+10)%12+1,m)],`${woord} is ${dig}.`)},
 ()=>{const h=R(1,11),m=P([5,10,20,25,35,40,50]);const dig=f2(h,m);const g=m;let woord;if(m<=25)woord=`${m} over ${h}`;else if(m===30)woord=`half ${h+1}`;else woord=`${60-m} voor ${h+1}`;return tx(`Een digitale klok toont ${dig}. Hoe laat is dat?`,woord,[`${m} over ${h+1}`,`${60-m} voor ${h}`,`half ${h}`,`${m} voor ${h}`],`${dig} lees je als ${woord}.`)},
 ()=>{const h=R(1,8),a=P([15,30,45,60,90]);const m=P([0,30]);const t=h*60+m+a;const eind=f2(Math.floor(t/60)%24,t%60);return tx(`Het is ${f2(h,m)}. Over ${a} minuten gaat de bel. Hoe laat is dat?`,eind,[f2(Math.floor((t+10)/60)%24,(t+10)%60),f2(Math.floor((t-10)/60)%24,(t-10)%60),f2(h+1,m),f2(h,a%60)],`${f2(h,m)} + ${a} minuten = ${eind}.`)}
];
V.geld=[
 ()=>{const a=P([0.5,1,1.5,2,2.5,3]),b=P([0.5,1,1.5,2]);const w=P(W);const bet=5;const t=a+b;return mc(`${w} koopt een kauwgom van ${E(a)} en een stickertje van ${E(b)}. ${w} betaalt met ${E(bet)}. Hoeveel krijgt ${w} terug?`,bet-t,[bet-t+0.5,bet-t-0.5>0?bet-t-0.5:bet-t+1,t,bet-a],`${E(a)} + ${E(b)} = ${E(t)}. ${E(bet)} - ${E(t)} = ${E(bet-t)}.`,E)},
 ()=>{const a=R(1,9)*5,b=R(1,9)*5;if(a+b>=100)return null;return mc(`Je hebt ${a} cent en ${b} cent. Hoeveel cent heb je samen?`,a+b,[a+b+5,a+b-5,a+b+10,a+b-10],`${a} + ${b} = ${a+b} cent.`,x=>x+' cent')},
 ()=>{const p=R(2,9),n=R(2,6);const g=p*n;return mc(`Een ijsje kost ${E(p)}. Je koopt er ${n}. Hoeveel moet je betalen?`,g,[g+p,g-p>0?g-p:g+1,p+n,g+1],`${n} × ${E(p)} = ${E(g)}.`,E)}
];
V.meten=[
 ()=>{const m=R(1,9);return mc(`Hoeveel centimeter is ${m} meter?`,m*100,[m*10,m*1000,m+100,m*100+10],`1 meter is 100 centimeter. ${m} meter is ${m*100} centimeter.`,x=>x+' cm')},
 ()=>{const k=R(1,9);return mc(`Hoeveel gram is ${k} kilogram?`,k*1000,[k*100,k*10,k+1000,k*1000+100],`1 kilogram is 1000 gram. ${k} kilogram is ${k*1000} gram.`,x=>N(x)+' gram')},
 ()=>{const l=R(1,6);return mc(`Hoeveel deciliter is ${l} liter?`,l*10,[l*100,l,l*10+10,l+10],`1 liter is 10 deciliter. ${l} liter is ${l*10} deciliter.`,x=>x+' deciliter')},
 ()=>{const a=R(1,9)*10;return mc(`Een potlood is ${a} millimeter lang. Hoeveel centimeter is dat?`,a/10,[a,a/10+1,a*10,a/10-1>0?a/10-1:a/10+2],`10 millimeter is 1 centimeter. ${a} : 10 = ${a/10} centimeter.`,x=>x+' cm')}
];
V.breuken=[
 ()=>{const d=P([2,4]);const n=d===2?1:P([1,3]);const wat=d===2?'helft':n===1?'kwart':'driekwart';const t=d*R(2,6);const a=t/d*n;return mc(`Wat is de ${wat} van ${t}?`,a,[t-a>0&&t-a!==a?t-a:a+2,a+1,a*2,t/2+1],`${wat==='helft'?`De helft is ${t} : 2 = ${a}.`:wat==='kwart'?`Een kwart is ${t} : 4 = ${a}.`:`Een kwart is ${t/d}. Driekwart is 3 × ${t/d} = ${a}.`}`)},
 ()=>{const d=P([2,3,4,5,6,8]);const n=R(1,d-1);return tx(`Een pizza is in ${d} gelijke stukken verdeeld. Je eet ${n} stuk${n>1?'ken':''}. Welk deel is dat?`,`${n}/${d}`,[`${d}/${n}`,`${n}/${d+1}`,`${n+1}/${d}`,`${d-n}/${d}`].filter(x=>x!==`${n}/${d}`),`Je eet ${n} van de ${d} stukken. Dat is ${n}/${d}.`)}
];
V.ordenen=[
 ()=>{const s=S([R(120,980),R(120,980),R(120,980),R(120,980)]).filter((v,i,a)=>a.indexOf(v)===i);if(s.length<4)return null;const g=Math.max(...s);return tx(`Welk getal is het grootst?`,String(g),s.filter(x=>x!==g).map(String),`Kijk eerst naar de honderdtallen. Bij gelijke honderdtallen kijk je naar de tientallen. ${g} is het grootst.`)},
 ()=>{const s=S([R(120,980),R(120,980),R(120,980),R(120,980)]).filter((v,i,a)=>a.indexOf(v)===i);if(s.length<4)return null;const g=Math.min(...s);return tx(`Welk getal is het kleinst?`,String(g),s.filter(x=>x!==g).map(String),`Kijk eerst naar de honderdtallen. ${g} is het kleinst.`)}
];
V.getallenlijn=[
 ()=>{const a=R(1,8)*100,st=P([10,20,50]);const i=R(1,3);return mc(`Tel verder op de getallenlijn: ${a}, ${a+st}, ${a+st*2}, ... Welk getal komt na ${a+st*(i+1)}?`,a+st*(i+2),[a+st*(i+2)+10,a+st*(i+2)-10,a+st*(i+1)-st,a+st*(i+2)+st],`Je telt steeds ${st} verder. ${a+st*(i+1)} + ${st} = ${a+st*(i+2)}.`)}
];
return V;
};
