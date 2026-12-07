/* Toetskikker extra rekenvormen. Elke vorm maakt zelf nieuwe getallen en een controleerbaar antwoord.
   app.js geeft de hulpfuncties door en deze vormen worden bij elk onderdeel gemengd met de bestaande vormen. */
window.TK_GENX=function(H){
const {GEN,pick:P,rnd:R,shuf:S,nl:N,eur:E,uniq4,opts}=H;
const Lv=()=>H.lv();
const mc=(q,ans,cands,u,fmt)=>{const r=opts(ans,cands,fmt||(x=>N(x)));return{q,a:r.a,o:r.o,u}};
const tx=(q,a,wr,u)=>{const o=uniq4(a,wr);if(o.length<4)return null;return{q,a,o:S(o),u}};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const int=n=>Number.isInteger(n);
const sgn=x=>String(x);
const V={};
/* procenten */
V.procenten=[
 ()=>{const it=P(['jas','spel','paar schoenen','fiets','rugzak','boek','horloge','tent']),pr=P([20,40,50,60,80,100,120,150,200]),pc=P([10,20,25,50]);const a=pr*(100-pc)/100;return mc(`Een ${it} kost ${E(pr)}. Er is ${pc}% korting. Wat betaal je nu?`,a,[pr*pc/100,pr+pr*pc/100,pr-pc,pr/2],`${pc}% van ${E(pr)} is ${E(pr*pc/100)}. Dus ${E(pr)} - ${E(pr*pc/100)} = ${E(a)}.`,E)},
 ()=>{let n,pc;do{n=P([20,24,25,30,40,50,60,80]);pc=P([10,20,25,50,75])}while(!int(n*pc/100));const a=n*pc/100;const wat=P(['heeft een huisdier','fietst naar school','houdt van pizza','heeft een broertje of zusje','speelt in een team']);return mc(`In een groep van ${n} kinderen ${wat} ${pc}%. Hoeveel kinderen zijn dat?`,a,[n-a,a+2,a-1,n/2],`${pc}% van ${n}: ${pc===25?'een kwart':pc===50?'de helft':pc===75?'drie kwart':pc===10?'delen door 10':'20% is delen door 5'}. Dat is ${a}.`)},
 ()=>{const b=P([10,20,25,50]),g=R(1,b-1);const a=g*100/b;return mc(`Je hebt ${g} van de ${b} vragen goed. Hoeveel procent is dat?`,a,[g,100-a,a+10,a-5],`${b} vragen is ${100/b} keer zo weinig als 100. Dus ${g} × ${100/b} = ${a}%.`,x=>N(x)+'%')},
 ()=>{const pr=P([20,40,60,80,100,120]),pc=P([10,20,25,50]);const a=pr+pr*pc/100;return mc(`Een kaartje kostte ${E(pr)}. De prijs gaat ${pc}% omhoog. Wat kost het kaartje nu?`,a,[pr-pr*pc/100,pr*pc/100,a+5,pr+pc],`${pc}% van ${E(pr)} is ${E(pr*pc/100)}. Erbij: ${E(a)}.`,E)},
 ()=>{const x=P([40,60,80,120,200,400,240,160]),pc=P([10,25,50,75,20]);const a=x*pc/100;return mc(`Hoeveel is ${pc}% van ${x}?`,a,[x/10,a*2,a+10,x-a],`${pc}% van ${x} is ${N(a)}.`)},
 ()=>{const f=[['1/2','50%'],['1/4','25%'],['3/4','75%'],['1/5','20%'],['1/10','10%'],['2/5','40%'],['3/10','30%'],['1/20','5%']];const [a,b]=P(f);return tx(`Welk percentage is hetzelfde als ${a}?`,b,f.map(x=>x[1]),`${a} is ${b}, want 100% is het geheel.`)}
];
/* schaal */
V.schaal=[
 ()=>{const sc=P([10000,25000,50000,100000]),cm=P([2,4,5,6,8,10]);const a=cm*sc/100000;return mc(`Op een kaart is de afstand tussen twee dorpen ${cm} cm. De schaal is 1 : ${N(sc)}. Hoeveel kilometer is dat echt?`,a,[a*10,a/10,cm*sc/1000,cm],`1 cm op de kaart is ${N(sc)} cm echt. ${cm} × ${N(sc)} = ${N(cm*sc)} cm. Dat is ${N(a)} km.`,x=>N(x)+' km')},
 ()=>{const sc=P([50000,100000,200000]),km=P([10,20,25,50,100]);const a=km*100000/sc;return mc(`Twee steden liggen ${km} km uit elkaar. Op een kaart met schaal 1 : ${N(sc)} is dat hoeveel centimeter?`,a,[a*10,a/10,km,a*2],`${km} km is ${N(km*100000)} cm. Delen door ${N(sc)} geeft ${N(a)} cm.`,x=>N(x)+' cm')},
 ()=>{const n=P([10,20,25,50]),m=P([4,5]);const a=m*100/n;return mc(`Een modelauto heeft schaal 1 : ${n}. De echte auto is ${m} meter lang. Hoe lang is het model?`,a,[a*2,a/2,m,a+10],`${m} meter is ${m*100} cm. ${m*100} : ${n} = ${N(a)} cm.`,x=>N(x)+' cm')},
 ()=>{const sc=P([20,50,100]),cm=P([6,8,12,15,20]);const a=cm*sc/100;return mc(`Op een bouwtekening met schaal 1 : ${sc} is een muur ${cm} cm lang. Hoe lang is de muur echt?`,a,[a*10,a/10,cm*sc,cm],`${cm} × ${sc} = ${cm*sc} cm. Dat is ${N(a)} meter.`,x=>N(x)+' m')},
 ()=>{const n=P([10,50,100,1000]);const a=`1 cm op de tekening is ${N(n)} cm in het echt`;return tx(`Een tekening heeft schaal 1 : ${N(n)}. Wat betekent dat?`,a,[`1 cm in het echt is ${N(n)} cm op de tekening`,`${N(n)} cm op de tekening is 1 cm in het echt`,`Het echte ding is ${N(n)} cm lang`,`1 meter op de tekening is ${N(n)} cm in het echt`],`Bij schaal 1 : ${N(n)} is alles op de tekening ${N(n)} keer zo klein.`)}
];
/* negatieve getallen */
const ints=(a,c,f)=>{const o=[a];for(const x of S(c)){if(x!==a&&!o.includes(x)&&o.length<4)o.push(x)}let k=1;while(o.length<4){if(!o.includes(a+k))o.push(a+k);else if(!o.includes(a-k))o.push(a-k);k++}return{a:f(a),o:S(o).map(f)}};
V.negatief=[
 ()=>{const t1=R(-9,3),t2=R(-3,9);if(t1===t2)return null;const d=Math.abs(t2-t1);return mc(`Gisteren was het ${t1} °C. Vandaag is het ${t2} °C. Hoeveel graden verschil is dat?`,d,[Math.abs(t1)+Math.abs(t2)===d?d+2:Math.abs(t1)+Math.abs(t2),d+1,d-1,Math.abs(t1)],`Tel de stappen tussen ${t1} en ${t2} op de getallenlijn: ${d}.`,x=>x+' graden')},
 ()=>{const d=R(3,12),u=R(2,d+6);const a=-d+u;const r=ints(a,[d+u,-d-u,u-d+1,u],x=>x+' m');return{q:`Een duiker zit op ${-d} meter (onder het water). Hij stijgt ${u} meter. Op welke hoogte zit hij nu?`,a:r.a,o:r.o,u:`${-d} + ${u} = ${a}.`}},
 ()=>{const x=R(3,9),y=R(2,12);const a=y-x;const r=ints(a,[x+y,-(x+y),x-y+1,y],v=>'€'+v);return{q:`Op je rekening staat -€${x} (je staat rood). Je krijgt €${y}. Hoeveel staat er nu op je rekening?`,a:r.a,o:r.o,u:`-${x} + ${y} = ${a}.`}},
 ()=>{const s=S([R(-9,-1),R(-6,5),R(1,9),R(-3,3),R(-12,-7)]).filter((v,i,a)=>a.indexOf(v)===i).slice(0,4);if(s.length<4)return null;const min=Math.min(...s);return tx(`Welk getal is het kleinst: ${s.join(', ')}?`,String(min),s.filter(v=>v!==min).map(String).concat([String(min+1)]),`Hoe verder links op de getallenlijn, hoe kleiner. Het kleinste is ${min}.`)},
 ()=>{const x=R(-4,4),k=R(2,5);const a=x-k;const r=ints(a,[x+k,-x,a+1,a-1],sgn);return{q:`Welk getal staat ${k} stappen links van ${x} op de getallenlijn?`,a:r.a,o:r.o,u:`${x} - ${k} = ${a}.`}}
];
/* vermenigvuldigen */
V.vermenigvuldigen=[
 ()=>{const a=P([12,15,24,25,36,18]),b=R(3,9),t=a*b;return mc(`Een doos bevat ${a} pennen. Een school bestelt ${b} dozen. Hoeveel pennen zijn dat?`,t,[t+a,t-a,t+10,a+b],`${a} × ${b} = ${t}.`)},
 ()=>{const n=R(12,32),e=R(3,9),t=n*e;return mc(`${n} kinderen krijgen elk ${e} stickers. Hoeveel stickers zijn dat samen?`,t,[t+e,t-n,t+10,t-10],`${n} × ${e} = ${t}.`)},
 ()=>{const r=R(8,25),s=R(6,18),t=r*s;return mc(`In een zaal staan ${r} rijen met ${s} stoelen. Hoeveel stoelen zijn dat?`,t,[t+s,t-r,t+10,t-10],`${r} × ${s} = ${t}.`)},
 ()=>{const p=P([3.5,4.25,7.5,8.75,2.4,6.2]),n=R(3,8),t=p*n;return mc(`Een kaartje kost ${E(p)}. Wat kosten ${n} kaartjes?`,t,[t+p,t-p,t+1,t-1],`${E(p)} × ${n} = ${E(t)}.`,E)},
 ()=>{const a=R(13,49),b=R(3,9),t=a*b;return mc(`${a} × ${b} = ?`,t,[t+a,t-b,t+10,t-10],`${a} × ${b}: ${a*(b-1)} + ${a} = ${t}.`)},
 ()=>{const n=R(3,12),t=25*n;return mc(`Wat is 25 × ${n}?`,t,[t+25,t-25,t+10,n*20],`25 × ${n}: ${n} kwartjes zijn ${n*25} cent.`)}
];
/* afronden */
const rd=(x,u)=>Math.round(x/u)*u;
V.afronden=[
 ()=>{const x=R(105,998)*10+R(1,9);const a=rd(x,10);return mc(`Rond ${N(x)} af op tientallen.`,a,[a+10,a-10,rd(x,100),Math.floor(x/10)*10===a?a+10:Math.floor(x/10)*10],`Kijk naar de cijfers rechts van de tientallen. Bij 5 of meer ga je omhoog. Het wordt ${N(a)}.`)},
 ()=>{const x=R(1005,9895);const a=rd(x,100);return mc(`Rond ${N(x)} af op honderdtallen.`,a,[a+100,a-100,rd(x,10),rd(x,1000)],`Kijk naar het tientalcijfer. Het wordt ${N(a)}.`)},
 ()=>{const x=R(12050,89990);const a=rd(x,1000);return mc(`Rond ${N(x)} af op duizendtallen.`,a,[a+1000,a-1000,rd(x,100),rd(x,10000)],`Kijk naar het honderdtalcijfer. Het wordt ${N(a)}.`)},
 ()=>{const t=R(21,89),h=R(1,9),x=t/10+h/100;const a=Math.round(x*10)/10;return mc(`Rond ${N(x)} af op één cijfer achter de komma.`,a,[Math.round(a*10+1)/10,Math.round(a*10-1)/10,Math.round(x),Math.floor(x*10)/10===a?a+.1:Math.floor(x*10)/10],`Kijk naar het tweede cijfer achter de komma: ${h}. ${h>=5?'Dat is 5 of meer, dus omhoog':'Dat is minder dan 5, dus omlaag'}.`)},
 ()=>{const x=R(105,985)/100;const a=Math.round(x);return mc(`Rond ${E(x)} af op hele euro's.`,a,[a+1,a-1,Math.floor(x),a+2],`Kijk naar de cent. ${x%1>=.5?'50 cent of meer, dus omhoog':'Minder dan 50 cent, dus omlaag'}.`,v=>'€'+v)},
 ()=>{const x=R(2105,48895);const a=rd(x,100);const wat=P(['bezoekers in het stadion','boeken in de bibliotheek','inwoners van het dorp','bezoekers van de dierentuin']);return mc(`Er zijn ${N(x)} ${wat}. Rond af op honderdtallen.`,a,[a+100,a-100,rd(x,1000),rd(x,10)],`Kijk naar het tientalcijfer. Het wordt ${N(a)}.`)}
];
/* ordenen */
const dec=()=>{const x=R(1,99)/10+R(0,9)/100;return Math.round(x*100)/100};
V.ordenen=[
 ()=>{const s=new Set();while(s.size<4)s.add(dec());const a=[...s],m=Math.max(...a);return tx(`Welk getal is het grootst?`,N(m),a.filter(x=>x!==m).map(N).concat([N(m-.1)]),`Vergelijk eerst de hele getallen, dan de tienden. Het grootste is ${N(m)}.`)},
 ()=>{const s=new Set();while(s.size<4)s.add(dec());const a=[...s],m=Math.min(...a);return tx(`Welk getal is het kleinst?`,N(m),a.filter(x=>x!==m).map(N).concat([N(m+.1)]),`Vergelijk eerst de hele getallen, dan de tienden. Het kleinste is ${N(m)}.`)},
 ()=>{const s=S([2,3,4,5,6,8,10,12]).slice(0,4);const big=Math.random()<.5;const m=big?Math.min(...s):Math.max(...s);return tx(`Welke breuk is het ${big?'grootst':'kleinst'}?`,`1/${m}`,s.filter(x=>x!==m).map(x=>`1/${x}`),`Bij breuken met 1 boven de streep geldt: hoe groter het getal onder de streep, hoe kleiner het stukje. Dus ${big?'het grootst':'het kleinst'} is 1/${m}.`)},
 ()=>{const f=P([[3,4,.7],[2,5,.5],[1,4,.3],[3,5,.5],[7,10,.6],[1,2,.4],[4,5,.75],[3,8,.4]]);const [n,d,k]=f;const fv=n/d;const a=fv>k?`${n}/${d}`:`${N(k)}`;return tx(`Welk getal is groter: ${n}/${d} of ${N(k)}?`,a,[fv>k?N(k):`${n}/${d}`,'Ze zijn gelijk','Dat kun je niet zeggen'],`${n}/${d} is ${N(fv)}. Dat is ${fv>k?'groter':'kleiner'} dan ${N(k)}.`)},
 ()=>{const s=new Set();while(s.size<4)s.add(R(10,99)*P([1,10,100]));const a=[...s].sort((x,y)=>x-y);const f=l=>l.map(N).join(' - ');const w=[a.slice().reverse(),[a[1],a[0],a[2],a[3]],[a[0],a[2],a[1],a[3]],[a[0],a[1],a[3],a[2]]];return tx(`Zet van klein naar groot: ${S(a).map(N).join(', ')}.`,f(a),w.map(f),`Begin bij het kleinste getal en eindig bij het grootste.`)},
 ()=>{const s=new Set();while(s.size<4)s.add(R(10000,999999));const a=[...s],m=Math.max(...a);return tx(`Welk getal is het grootst?`,N(m),a.filter(x=>x!==m).map(N),`Kijk eerst naar het aantal cijfers, dan naar het eerste cijfer. Het grootste is ${N(m)}.`)}
];
/* munten en geld */
V.munten=[
 ()=>{const c=S([.05,.1,.2,.5,1,2]).slice(0,3);const n=c.map(()=>R(1,4));const t=c.reduce((s,x,i)=>s+x*n[i],0);const s=c.map((x,i)=>`${n[i]} van ${E(x)}`);return mc(`Je hebt ${s[0]}, ${s[1]} en ${s[2]}. Hoeveel is dat samen?`,t,[t+.5,t-.5,t+.1,t+1],`Tel alles op: ${E(t)}.`,E)},
 ()=>{const p=R(115,495)/100,pay=P([5,10,20]);const a=pay-p;return mc(`Je koopt iets van ${E(p)} en betaalt met ${E(pay)}. Hoeveel krijg je terug?`,a,[a+1,a-1,pay-Math.floor(p),a+.1],`${E(pay)} - ${E(p)} = ${E(a)}.`,E)},
 ()=>{const w=P([1.5,2,2.5,3,4,5]),n=R(3,12),t=w*n;return mc(`Je spaart elke week ${E(w)}. Hoeveel heb je na ${n} weken?`,t,[t+w,t-w,t+1,t-1],`${E(w)} × ${n} = ${E(t)}.`,E)},
 ()=>{const a=R(0,2),b=R(0,2),c=R(1,3),d=R(0,3);const t=a*2+b+c*.5+d*.2;const f=(a,b,c,d)=>[a?`${a} × €2`:'',b?`${b} × €1`:'',c?`${c} × €0,50`:'',d?`${d} × €0,20`:''].filter(Boolean).join(' en ');const good=f(a,b,c,d);const wr=[f(a+1,b,c,d),f(a,b,c+1,d),f(a,b+1,c,d),f(a,b,c,d+1),f(a,b,c+2,d)];return tx(`Met welke munten betaal je precies ${E(t)}?`,good,wr,`Tel op: ${E(t)}.`)}
];
/* breuken en kommagetallen */
const BK=[['1/2','0,5','50%'],['1/4','0,25','25%'],['3/4','0,75','75%'],['1/5','0,2','20%'],['2/5','0,4','40%'],['3/5','0,6','60%'],['4/5','0,8','80%'],['1/10','0,1','10%'],['3/10','0,3','30%'],['7/10','0,7','70%'],['9/10','0,9','90%'],['1/20','0,05','5%'],['3/20','0,15','15%'],['1/8','0,125','12,5%'],['3/8','0,375','37,5%']];
V.breukkomma=[
 ()=>{const [f,k]=P(BK);return tx(`Welk kommagetal hoort bij ${f}?`,k,BK.map(x=>x[1]),`${f} = ${k}.`)},
 ()=>{const [f,k]=P(BK);return tx(`Welke breuk hoort bij ${k}?`,f,BK.map(x=>x[0]),`${k} = ${f}.`)},
 ()=>{const [f,k,p]=P(BK);return tx(`Welk percentage hoort bij ${f}?`,p,BK.map(x=>x[2]),`${f} = ${k} = ${p}.`)},
 ()=>{const [f,k,p]=P(BK);return tx(`Welke breuk hoort bij ${p}?`,f,BK.map(x=>x[0]),`${p} = ${f}.`)}
];
V.breuken=[
 ()=>{const d=P([4,5,6,8,10,12]),n=R(1,d-1),m=R(2,6);const a=n*m;return mc(`Een reep heeft ${d*m} stukjes. Jij eet ${n}/${d} van de reep. Hoeveel stukjes zijn dat?`,a,[a+m,a-m,d*m-a,n+m],`${d*m} : ${d} = ${m}. Dan ${m} × ${n} = ${a}.`)},
 ()=>{const d=P([4,6,8,10,12]),k=R(1,d-2);return tx(`Een pizza is in ${d} gelijke stukken gesneden. Jij eet ${k} stuk${k>1?'ken':''}. Welk deel van de pizza is nog over?`,`${d-k}/${d}`,[`${k}/${d}`,`${d-k}/${d+1}`,`${d}/${k}`,`${k}/${d-k}`],`${d} - ${k} = ${d-k} stukken over. Dat is ${d-k}/${d}.`)},
 ()=>{const d=P([5,6,7,8,9,10]),a=R(1,d-3),b=R(1,d-1-a);return tx(`${a}/${d} + ${b}/${d} = ?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a*b}/${d}`,`${a+b}/${d+d}`,`${a}/${d+b}`],`Bij gelijke noemers tel je alleen de tellers op: ${a} + ${b} = ${a+b}. De noemer blijft ${d}.`)}
];
V.kommagetallen=[
 ()=>{const a=R(11,99)/10,b=R(11,99)/10,t=Math.round((a+b)*10)/10;return mc(`${N(a)} + ${N(b)} = ?`,t,[t+1,t-1,t+.1,t-.1],`Tel eerst de hele getallen en dan de tienden op: ${N(t)}.`)},
 ()=>{const a=R(40,99)/10,b=R(11,39)/10,t=Math.round((a-b)*10)/10;return mc(`${N(a)} - ${N(b)} = ?`,t,[t+1,t-1,t+.1,t-.1],`${N(a)} - ${N(b)} = ${N(t)}.`)},
 ()=>{const p=R(12,99)/10,n=R(2,6),t=Math.round(p*n*10)/10;return mc(`Een fles kost ${E(p)}. Wat kosten ${n} flessen?`,t,[t+p,t-p,t+1,t-1],`${E(p)} × ${n} = ${E(t)}.`,E)},
 ()=>{const m=R(15,95)/10,t=Math.round(m*10);return mc(`Hoeveel is ${N(m)} × 10?`,m*10,[m*100,m/10,m+10,m*10+1],`Keer 10: de komma schuift één plaats naar rechts: ${N(m*10)}.`)}
];
V.verhoudingen=[
 ()=>{const p=P([2,3,4,5]),g=R(2,6)*p,per=g/p,n=R(2,9);const a=per*n;return mc(`Voor ${p} personen heb je ${g} koekjes. Hoeveel koekjes heb je voor ${n} personen?`,a,[a+p,a-p,g+n,per*(n+1)],`Per persoon ${per} koekjes. ${per} × ${n} = ${a}.`)},
 ()=>{const km=P([30,40,50,60,80]),h=P([2,3,4]);const a=km*h;return mc(`Een auto rijdt ${km} km per uur. Hoeveel kilometer rijdt hij in ${h} uur?`,a,[a+km,a-km,km+h,a/2],`${km} × ${h} = ${a} km.`,x=>N(x)+' km')},
 ()=>{const p=P([4,5,6,8]),pr=P([1.5,2,2.5,3]),n=R(2,5);const a=pr*n;return mc(`${p} appels kosten ${E(pr*p)}. Wat kosten ${p*n} appels?`,a*p,[a*p+pr,a*p-pr,pr*p*n+1,a],`${p} appels kosten ${E(pr*p)}. ${p*n} appels is ${n} keer zoveel: ${E(a*p)}.`,E)}
];
V.meten=[
 ()=>{const km=R(2,9),m=R(1,9)*100;const t=km*1000+m;return mc(`Een wandeling is ${km} km en ${m} meter. Hoeveel meter is dat samen?`,t,[km*100+m,t+1000,t-100,km+m],`${km} km is ${N(km*1000)} m. Erbij ${m} m: ${N(t)} m.`,x=>N(x)+' m')},
 ()=>{const a=R(2,9),b=R(15,85)/10;const t=Math.round((a+b)*10)/10;return mc(`Je hebt een touw van ${a} meter en een touw van ${N(b)} meter. Hoeveel meter is dat samen?`,t,[t+1,t-1,a*b,t+.1],`${a} + ${N(b)} = ${N(t)} meter.`,x=>N(x)+' m')},
 ()=>{const g=R(2,9)*250;return mc(`Een zak weegt ${N(g)} gram. Hoeveel kilogram is dat?`,g/1000,[g/100,g/10,g,g/1000+1],`1000 gram is 1 kilogram. ${N(g)} : 1000 = ${N(g/1000)} kg.`,x=>N(x)+' kg')}
];
V.tijd=[
 ()=>{const m=R(20,170);const u=Math.floor(m/60),r=m%60;if(!r||!u)return null;const a=`${u} uur en ${r} minuten`;return tx(`Hoeveel uur en minuten is ${m} minuten?`,a,[`${u} uur en ${r+10>59?r-10:r+10} minuten`,`${u+1} uur en ${r} minuten`,`${r} uur en ${u} minuten`],`60 minuten is 1 uur. ${m} = ${u} × 60 + ${r}.`)},
 ()=>{const h=R(1,5),m=P([15,30,45]);const t=h*60+m;return mc(`Een film duurt ${h} uur en ${m} minuten. Hoeveel minuten is dat?`,t,[h*100+m,t+30,t-15,h*60],`${h} × 60 + ${m} = ${t} minuten.`,x=>N(x)+' minuten')},
 ()=>{const d=R(3,30),w=R(2,6);const t=w*7;return mc(`Een vakantie duurt ${w} weken. Hoeveel dagen is dat?`,t,[w*5,w*30,t+7,t-7],`1 week is 7 dagen. ${w} × 7 = ${t}.`,x=>N(x)+' dagen')}
];
V.klok=[
 ()=>{const h=R(1,11),m=P([0,15,30,45]);const t=m===0?`${h} uur`:m===15?`kwart over ${h}`:m===30?`half ${h%12+1}`:`kwart voor ${h%12+1}`;const dig=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;const f=(hh,mm)=>`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;return tx(`Hoe laat is het "${t}"?`,dig,[f(h%12+1,m),f(h,(m+30)%60),f(h,m===0?15:0),f((h+10)%12+1,m)],`${t} schrijf je als ${dig}.`)},
 ()=>{const h=R(8,15),m=P([10,20,25,35,40,50]),d=P([25,35,40,50,55]);const t=h*60+m+d;const f=x=>`${String(Math.floor(x/60)%24).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`;return tx(`Het is ${f(h*60+m)}. Over ${d} minuten gaat de bel. Hoe laat is dat?`,f(t),[f(t+10),f(t-10),f(t+60),f(h*60+m+d-5)],`${f(h*60+m)} + ${d} minuten = ${f(t)}.`)}
];
V.geld=[
 ()=>{const n=R(2,6),p=P([1.2,2.5,3.75,4.5,0.8]),pay=P([10,20,50]);const t=n*p;if(t>pay)return null;const a=pay-t;return mc(`Je koopt ${n} stuks van ${E(p)} en betaalt met ${E(pay)}. Hoeveel krijg je terug?`,a,[a+p,a-p,t,a+1],`${n} × ${E(p)} = ${E(t)}. ${E(pay)} - ${E(t)} = ${E(a)}.`,E)},
 ()=>{const w=P([3,4,5,6,8,10]),tot=P([30,40,50,60,80,100]);const a=Math.ceil(tot/w);return mc(`Je wilt ${E(tot)} sparen en spaart elke week ${E(w)}. Hoeveel weken duurt het minstens?`,a,[a-1,a+1,tot/w+2,w],`${tot} : ${w} = ${N(tot/w)}. Naar boven afgerond: ${a} weken.`,x=>N(x)+' weken')}
];
V.delen=[
 ()=>{const k=R(3,9),per=R(3,9),t=k*per;return mc(`${t} kinderen verdelen zich in groepen van ${per}. Hoeveel groepen zijn dat?`,k,[k+1,k-1,per,t/2],`${t} : ${per} = ${k}.`)},
 ()=>{const d=R(4,9),a=R(5,15),r=R(1,d-1),t=d*a+r;return mc(`${t} : ${d} = ... rest ...`,a,[a+1,a-1,r,t-d*a+1],`${d} × ${a} = ${d*a}. ${t} - ${d*a} = ${r}. Dus ${a} rest ${r}.`,x=>`${N(x)} rest ${r}`)},
 ()=>{const w=R(3,8),a=R(3,12),t=w*a;return mc(`Een koek van ${t} stukjes wordt eerlijk verdeeld over ${w} kinderen. Hoeveel krijgt ieder kind?`,a,[a+1,a-1,w,t-w],`${t} : ${w} = ${a}.`)}
];
V.gemiddelde=[
 ()=>{const a=[R(4,10),R(4,10),R(4,10)];const s=a.reduce((x,y)=>x+y,0);const m=Math.round(s/3*10)/10;if(!int(s/3))return null;return mc(`Je haalt de cijfers ${a.join(', ')}. Wat is het gemiddelde?`,m,[m+1,m-1,Math.max(...a),Math.min(...a)],`Tel alles op: ${s}. Deel door 3: ${m}.`)},
 ()=>{const n=R(3,5),m=R(5,9);const t=n*m;return mc(`${n} kinderen hebben samen ${t} stickers. Ze hebben evenveel. Hoeveel heeft ieder?`,m,[m+1,m-1,t-n,n],`${t} : ${n} = ${m}.`)}
];
V.oppervlakte=[
 ()=>{const l=R(4,15),b=R(3,12);return mc(`Een tuin is ${l} m lang en ${b} m breed. Hoe groot is de oppervlakte?`,l*b,[l+b,2*(l+b),l*b+b,l*b-l],`Lengte × breedte: ${l} × ${b} = ${l*b} m².`,x=>N(x)+' m²')},
 ()=>{const z=R(3,14);return mc(`Een vierkant heeft zijden van ${z} cm. Hoe groot is de oppervlakte?`,z*z,[z*4,z*2,z*z+z,z*3],`Zijde × zijde: ${z} × ${z} = ${z*z} cm².`,x=>N(x)+' cm²')},
 ()=>{const l=R(5,15),b=R(4,10),w=R(2,4);const a=l*b-w*w;return mc(`Een rechthoek van ${l} bij ${b} cm heeft een vierkant gat van ${w} bij ${w} cm. Hoe groot is de oppervlakte die over is?`,a,[l*b,l*b+w*w,l*b-w,a+w],`${l} × ${b} = ${l*b}. Min ${w*w} is ${a} cm².`,x=>N(x)+' cm²')}
];
V.inhoud=[
 ()=>{const l=R(2,9),b=R(2,8),h=R(2,7);return mc(`Een doos is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Wat is de inhoud?`,l*b*h,[l+b+h,l*b,l*b*h+l,2*(l*b+b*h+l*h)],`Lengte × breedte × hoogte: ${l} × ${b} × ${h} = ${l*b*h} cm³.`,x=>N(x)+' cm³')},
 ()=>{const k=R(2,8),a=R(2,5);const t=k*k*k;return mc(`Een kubus heeft ribben van ${k} cm. Hoe groot is de inhoud?`,t,[k*k,k*3,t+k,k*k*2],`${k} × ${k} × ${k} = ${t} cm³.`,x=>N(x)+' cm³')},
 ()=>{const l=R(1,9)*100;return mc(`Een emmer heeft een inhoud van ${N(l)} ml. Hoeveel liter is dat?`,l/1000,[l/100,l/10,l,l/1000+1],`1000 ml is 1 liter. ${N(l)} : 1000 = ${N(l/1000)} liter.`,x=>N(x)+' liter')}
];
V.liniaal=[
 ()=>{const a=R(1,5),l=R(3,12);return mc(`Een potlood begint bij ${a} cm en eindigt bij ${a+l} cm op de liniaal. Hoe lang is het potlood?`,l,[a+l,l+1,l-1,a],`${a+l} - ${a} = ${l} cm.`,x=>N(x)+' cm')},
 ()=>{const mm=R(3,19)*5;return mc(`Een lijn is ${mm} mm lang. Hoeveel centimeter is dat?`,mm/10,[mm,mm/100,mm/10+1,mm/10-.5],`10 mm is 1 cm. ${mm} : 10 = ${N(mm/10)} cm.`,x=>N(x)+' cm')},
 ()=>{const c=R(15,95)/10;return mc(`Hoeveel millimeter is ${N(c)} cm?`,c*10,[c,c*100,c*10+5,c*10-5],`1 cm is 10 mm. ${N(c)} × 10 = ${N(c*10)} mm.`,x=>N(x)+' mm')}
];
V.omtrekraster=[
 ()=>{const l=R(3,14),b=R(2,9);return mc(`Een rechthoek is ${l} cm lang en ${b} cm breed. Wat is de omtrek?`,2*(l+b),[l*b,l+b,2*l+b,2*(l+b)+2],`Omtrek is alle zijden samen: 2 × (${l} + ${b}) = ${2*(l+b)} cm.`,x=>N(x)+' cm')},
 ()=>{const z=R(3,15);return mc(`Een vierkant heeft zijden van ${z} cm. Wat is de omtrek?`,4*z,[z*z,2*z,z+4,4*z+z],`4 × ${z} = ${4*z} cm.`,x=>N(x)+' cm')},
 ()=>{const l=R(5,14),b=R(3,9);const o=2*(l+b);return mc(`Een rechthoek heeft een omtrek van ${o} cm. De lengte is ${l} cm. Hoe breed is hij?`,b,[o-l,o/2,l-b,b+1],`${o} : 2 = ${o/2}. ${o/2} - ${l} = ${b} cm.`,x=>N(x)+' cm')}
];
V.maatbeker=[
 ()=>{const a=R(1,8)*50,b=R(1,8)*50;return mc(`Een beker bevat ${a} ml. Er wordt ${b} ml bijgegoten. Hoeveel zit er nu in de beker?`,a+b,[a+b+50,a+b-50,a-b>0?a-b:a+b+100,a*b],`${a} + ${b} = ${a+b} ml.`,x=>N(x)+' ml')},
 ()=>{const l=P([1,1.5,2,3]),g=P([100,250,500,150,300]);const t=l*1000;if(t%g!==0)return null;return mc(`Een fles bevat ${N(l)} liter. Je schenkt glazen van ${g} ml. Hoeveel glazen kun je vullen?`,t/g,[t/g+1,t/g-1,t/g*2,l*g/100],`${N(l)} liter is ${N(t)} ml. ${N(t)} : ${g} = ${t/g}.`)}
];
V.hoeken=[
 ()=>tx(`Hoeveel graden zijn de hoeken van een driehoek samen?`,'180°',['90°','360°','270°','100°'],'In elke driehoek zijn de drie hoeken samen 180°.'),
 ()=>tx(`Hoeveel graden zijn de hoeken van een vierkant of rechthoek samen?`,'360°',['180°','90°','270°','100°'],'Vier rechte hoeken van 90°: 4 × 90 = 360°.'),
 ()=>{const g=P([20,30,45,60,80,90,100,120,135,150,180]);const a=g<90?'scherpe hoek':g===90?'rechte hoek':g<180?'stompe hoek':'gestrekte hoek';return tx(`Een hoek van ${g}° is een...`,a,['scherpe hoek','rechte hoek','stompe hoek','gestrekte hoek'],`Kleiner dan 90° is scherp, 90° is recht, tussen 90° en 180° is stomp en 180° is gestrekt.`)},
 ()=>{const g=R(2,16)*10;return mc(`Een rechte lijn is 180°. Een hoek is ${g}°. Hoeveel graden is de andere hoek op de rechte lijn?`,180-g,[g,90-g>0?90-g:g+10,360-g,180-g+10],`180 - ${g} = ${180-g}°.`,x=>x+'°')}
];
V.blokken=[
 ()=>{const l=R(2,5),r=R(2,5),c=R(2,6);return mc(`Een bouwwerk heeft ${l} lagen van ${r} bij ${c} blokjes. Hoeveel blokjes zijn dat?`,l*r*c,[l+r+c,r*c,l*r*c+r,l*r*c-c],`Per laag ${r*c} blokjes. ${l} lagen: ${l*r*c}.`)},
 ()=>{const a=R(2,8),b=R(2,6),c=R(2,5);return mc(`Een doos is ${a} cm lang, ${b} cm breed en ${c} cm hoog. Hoeveel blokjes van 1 cm passen erin?`,a*b*c,[a+b+c,a*b,2*(a*b+b*c+a*c),a*b*c+a],`${a} × ${b} × ${c} = ${a*b*c}.`)}
];
V.spiegel=[
 ()=>{const f=[['een vierkant',4],['een rechthoek',2],['een gelijkzijdige driehoek',3],['een gelijkbenige driehoek',1],['een ruit',2],['een regelmatige vijfhoek',5]];const [n,a]=P(f);return tx(`Hoeveel symmetrieassen heeft ${n}?`,String(a),['1','2','3','4','5','6'].filter(x=>x!==String(a)),`Een symmetrieas is een lijn waarover je de figuur kunt spiegelen. ${n} heeft er ${a}.`)},
 ()=>{const ok=['A','H','M','T','U','V','W','Y','I','O','X'],no=['F','G','J','K','L','N','P','Q','R','S','Z','B','C','D','E'];return tx(`Welke letter blijft hetzelfde als je hem spiegelt in een verticale lijn?`,P(ok),S(no).slice(0,3),'Een letter die links en rechts hetzelfde is, blijft gelijk bij spiegelen in een verticale lijn.')}
];
V.vooraanzicht=[
 ()=>{const f=[['kubus','vierkant'],['balk','rechthoek'],['bol','cirkel'],['cilinder die rechtop staat','cirkel'],['piramide met een vierkant grondvlak','vierkant'],['kegel die op zijn grondvlak staat','cirkel']];const [n,a]=P(f);return tx(`Welke vorm zie je als je een ${n} van boven bekijkt?`,a,['vierkant','cirkel','rechthoek','driehoek'].filter(x=>x!==a),`Van boven gezien zie je het bovenvlak of de ronde vorm: ${a}.`)},
 ()=>{const f=[['kubus',8],['balk',8],['piramide met vierkant grondvlak',5],['driehoeksprisma',6],['cilinder',0]];const [n,a]=P(f);return tx(`Hoeveel hoekpunten heeft een ${n}?`,String(a),['0','4','5','6','8','12'].filter(x=>x!==String(a)),`Een hoekpunt is een punt waar ribben samenkomen. Een ${n} heeft er ${a}.`)},
 ()=>{const f=[['kubus',6],['balk',6],['piramide met vierkant grondvlak',5],['driehoeksprisma',5]];const [n,a]=P(f);return tx(`Hoeveel vlakken heeft een ${n}?`,String(a),['4','5','6','7','8'].filter(x=>x!==String(a)),`Een ${n} heeft ${a} vlakken.`)}
];
V.thermometer=[
 ()=>{const a=R(2,25),d=R(2,12);return mc(`De thermometer wijst ${a} °C. Het wordt ${d} graden warmer. Hoeveel is het nu?`,a+d,[a-d>0?a-d:a+d+2,a+d+1,a+d-1,d],`${a} + ${d} = ${a+d} °C.`,x=>x+' °C')},
 ()=>{const a=R(10,30),b=R(1,9);return mc(`Hoeveel graden warmer is ${a} °C dan ${b} °C?`,a-b,[a+b,a-b+1,a-b-1,b],`${a} - ${b} = ${a-b} graden.`,x=>x+' graden')},
 ()=>{const f=[['Bij hoeveel graden Celsius kookt water?','100 °C',['0 °C','50 °C','37 °C']],['Bij hoeveel graden Celsius bevriest water?','0 °C',['10 °C','-10 °C','100 °C']],['Hoeveel graden is een gezonde lichaamstemperatuur ongeveer?','37 °C',['20 °C','50 °C','27 °C']]];const [q,a,w]=P(f);return tx(q,a,w,`Het juiste antwoord is ${a}.`)}
];
V.getallenlijn=[
 ()=>{const a=R(2,30)*2,b=a+R(2,10)*2;return mc(`Welk getal staat precies in het midden tussen ${a} en ${b}?`,(a+b)/2,[a+1,b-1,(a+b)/2+1,(a+b)/2-2],`(${a} + ${b}) : 2 = ${(a+b)/2}.`)},
 ()=>{const s=P([2,5,10,25,50]),a=R(0,5)*s,n=R(3,8);return mc(`Op een getallenlijn zijn de stapjes ${s}. Je begint bij ${a}. Waar sta je na ${n} stapjes?`,a+s*n,[a+s*(n-1),a+s*(n+1),a+n,s*n],`${a} + ${n} × ${s} = ${a+s*n}.`)}
];
V.lijngrafiek=[
 ()=>{const d=['maandag','dinsdag','woensdag','donderdag','vrijdag'];const t=[];while(t.length<5){const x=R(4,22);if(!t.includes(x))t.push(x)}const m=Math.max(...t);return tx(`Temperatuur: ${d.map((x,i)=>`${x} ${t[i]}°`).join(', ')}. Op welke dag was het het warmst?`,d[t.indexOf(m)],d.filter(x=>x!==d[t.indexOf(m)]),`Het hoogste getal is ${m}°. Dat was op ${d[t.indexOf(m)]}.`)},
 ()=>{const t=[];while(t.length<5){const x=R(2,24);if(!t.includes(x))t.push(x)}const mx=Math.max(...t),mn=Math.min(...t);const a=mx-mn;return mc(`De temperatuur in vijf dagen was: ${t.map(x=>x+'°').join(', ')}. Wat is het verschil tussen de warmste en koudste dag?`,a,[mx,mn,a+1,a-1],`${mx} - ${mn} = ${a} graden.`,x=>x+' graden')}
];
V.pizza=[
 ()=>{const d=P([4,6,8,10,12]),k=R(1,d-1);return tx(`Een pizza is in ${d} gelijke stukken gesneden. Jij eet ${k} stuk${k>1?'ken':''}. Welk deel van de pizza eet je?`,`${k}/${d}`,[`${d}/${k}`,`${k}/${d+1}`,`${d-k}/${k}`,`${k+1}/${d}`],`Je eet ${k} van de ${d} stukken: ${k}/${d}.`)},
 ()=>{const d=P([4,5,6,8,10]),k=R(1,d-1),m=R(2,5);return mc(`Een taart heeft ${d*m} stukjes. Welk aantal is ${k}/${d} van de taart?`,k*m,[k*m+m,k*m-1,d*m-k*m,k+m],`${d*m} : ${d} = ${m}. ${k} × ${m} = ${k*m}.`)}
];
V.breukplaatje=[
 ()=>{const d=P([4,6,8,10,12]),k=R(1,d-1);return tx(`Een reep chocola heeft ${d} stukjes. Je hebt er ${k} van gegeten. Welk deel is nog over?`,`${d-k}/${d}`,[`${k}/${d}`,`${d}/${d-k}`,`${d-k}/${k}`,`${d-k}/${d+1}`],`${d} - ${k} = ${d-k}. Over: ${d-k}/${d}.`)},
 ()=>{const d=P([4,5,8,10]),a=R(1,d-1),b=R(1,d-a);return tx(`Aan een taart van ${d} stukken eet Sara ${a} stuk${a>1?'ken':''} en Tim ${b} stuk${b>1?'ken':''}. Welk deel hebben ze samen gegeten?`,`${a+b}/${d}`,[`${a*b}/${d}`,`${a+b}/${d*2}`,`${a}/${b}`,`${d-a-b}/${d}`],`${a} + ${b} = ${a+b}. Samen ${a+b}/${d}.`)}
];
/* kaart, grafiek en taartdiagram: korte tekstvormen */
V.kaart=[
 ()=>{const a=R(2,9),b=R(2,9);return mc(`Op een kaart loop je ${a} blokken naar het oosten en ${b} blokken naar het noorden. Hoeveel blokken loop je in totaal?`,a+b,[a*b,a+b+1,a+b-1,Math.abs(a-b)],`${a} + ${b} = ${a+b}.`)},
 ()=>{const s=P(['noorden','oosten','zuiden','westen']);const m={noorden:'zuiden',oosten:'westen',zuiden:'noorden',westen:'oosten'};return tx(`Je loopt naar het ${s} en draait dan helemaal om. In welke richting loop je nu?`,m[s],Object.values(m).filter(x=>x!==m[s]).concat(Object.keys(m).filter(x=>x!==s&&x!==m[s])),`Omdraaien is de tegenovergestelde richting: het ${m[s]}.`)}
];
V.grafiek=[
 ()=>{const n=['Sam','Noor','Lars','Eva'];const v=[];while(v.length<4){const x=R(3,18);if(!v.includes(x))v.push(x)}const mx=Math.max(...v);return tx(`Boeken gelezen: ${n.map((x,i)=>x+' '+v[i]).join(', ')}. Wie heeft de meeste boeken gelezen?`,n[v.indexOf(mx)],n.filter(x=>x!==n[v.indexOf(mx)]),`${mx} is het hoogste aantal. Dat is ${n[v.indexOf(mx)]}.`)},
 ()=>{const v=[R(3,12),R(3,12),R(3,12)];const s=v.reduce((a,b)=>a+b,0);return mc(`In een staafdiagram zie je ${v.join(', ')} ijsjes verkocht op drie dagen. Hoeveel ijsjes zijn dat samen?`,s,[s+1,s-1,Math.max(...v),s+5],`${v.join(' + ')} = ${s}.`)}
];
V.taartdiagram=[
 ()=>{const p=P([25,50,75,10,20]),n=P([20,40,80,100,200]);const a=n*p/100;return mc(`In een taartdiagram is ${p}% van ${n} leerlingen blij. Hoeveel leerlingen zijn dat?`,a,[n-a,a+5,a/2,p],`${p}% van ${n} = ${N(a)}.`)},
 ()=>{const a=P([10,20,25,30,40]),b=P([10,20,25,30]),c=100-a-b;if(c<=0)return null;return mc(`In een taartdiagram is het ene stuk ${a}% en het andere ${b}%. Hoeveel procent is het derde stuk?`,c,[a+b,100-a,100-b,c+10],`Alles samen is 100%. 100 - ${a} - ${b} = ${c}.`,x=>x+'%')}
];

/* meerstaps verhaalsommen (groep 8) */
const W=['Sara','Daan','Noor','Milan','Fenna','Luuk','Yara','Tim'];
V.geld.push(
 ()=>{const w=P(W),a=P([2,3,4]),p=P([1.5,2.5,3.5,4]),b=P([5,8,10,12]),pay=P([20,30,50]);const t=a*p+b;if(t>=pay)return null;const r=pay-t;return mc(`${w} koopt ${a} ijsjes van ${E(p)} en een drankje van ${E(b)}. ${w} betaalt met ${E(pay)}. Hoeveel krijgt ${w} terug?`,r,[r+p,r-p,a*p,pay-b],`${a} × ${E(p)} = ${E(a*p)}. Plus ${E(b)} is ${E(t)}. ${E(pay)} - ${E(t)} = ${E(r)}.`,E)},
 ()=>{const w=P(W),sp=P([4,5,6,8]),wk=R(5,12),t=sp*wk,h=t+P([5,10,15]);const r=h-t;return mc(`${w} spaart elke week ${E(sp)}. Een spel kost ${E(h)}. Na ${wk} weken heeft ${w} nog niet genoeg. Hoeveel geld ontbreekt er nog?`,r,[t,r+sp,r-1,h+t],`${wk} × ${E(sp)} = ${E(t)} gespaard. ${E(h)} - ${E(t)} = ${E(r)} te weinig.`,E)}
);
V.verhoudingen.push(
 ()=>{const w=P(W),r=P([4,6,8,10]),a=R(2,4),p=R(2,4)*2;const n=r*a;return mc(`Een recept voor ${r} personen gebruikt ${p} eieren. ${w} kookt voor ${n} personen. Hoeveel eieren heeft ${w} nodig?`,p*a,[p+a,p*a+p,p*a-2,n],`${n} personen is ${a} keer zoveel als ${r}. Dus ${p} × ${a} = ${p*a} eieren.`)},
 ()=>{const km=P([40,60,80,90]),m=P([30,45,90,120]),h=R(1,3);const a=km*h+km*m/60;if(!int(a))return null;return mc(`Een bus rijdt ${km} km per uur. Hoeveel kilometer rijdt de bus in ${h} uur en ${m} minuten?`,a,[km*h,km*(h+1),a+10,a-10],`${h} uur is ${km*h} km. ${m} minuten is ${N(m/60)} uur, dat is ${N(km*m/60)} km. Samen ${N(a)} km.`,x=>N(x)+' km')}
);
V.tijd.push(
 ()=>{const h=R(8,10),m=P([0,15,30,45]),d1=P([45,50,60]),d2=P([20,30,40]);const t=h*60+m+d1+d2;const f=x=>`${String(Math.floor(x/60)%24).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`;return tx(`De les begint om ${f(h*60+m)}. Eerst is er ${d1} minuten rekenen en daarna ${d2} minuten taal. Hoe laat is de les klaar?`,f(t),[f(t+10),f(t-10),f(t+30),f(h*60+m+d1)],`${d1} + ${d2} = ${d1+d2} minuten. ${f(h*60+m)} plus ${d1+d2} minuten is ${f(t)}.`)}
);
V.oppervlakte.push(
 ()=>{const l=R(6,14),b=R(4,9),pr=P([2,3,5]);const a=l*b;return mc(`Een kamer is ${l} m lang en ${b} m breed. Een m² vloer kost ${E(pr)}. Wat kost de hele vloer?`,a*pr,[a,2*(l+b)*pr,a*pr+pr,a+pr],`Eerst de oppervlakte: ${l} × ${b} = ${a} m². Dan ${a} × ${E(pr)} = ${E(a*pr)}.`,E)},
 ()=>{const l=R(4,12),b=R(3,8),z=P([20,25,50]);const o=2*(l+b);return mc(`Rond een weiland van ${l} m bij ${b} m komt een hek. Elke meter hek kost €${z}. Wat kost het hek?`,o*z,[l*b*z,o,o*z+z,(l+b)*z],`Omtrek: 2 × (${l} + ${b}) = ${o} m. ${o} × €${z} = €${o*z}.`,E)}
);
V.procenten.push(
 ()=>{const pr=P([40,60,80,120,200]),pc=P([10,20,25,50]),n=R(2,4);const nw=pr*(100-pc)/100;return mc(`Een jas kost ${E(pr)}. Met ${pc}% korting. Je koopt er ${n}. Wat betaal je samen?`,nw*n,[pr*n,nw+n,nw*n+pr*pc/100,pr*pc/100*n],`Eén jas kost ${E(nw)}. ${n} × ${E(nw)} = ${E(nw*n)}.`,E)}
);
V.gemiddelde.push(
 ()=>{const a=[R(5,9),R(5,9),R(5,9),R(5,9)];const s=a.reduce((x,y)=>x+y,0);if(s%4)return null;const m=s/4,wil=m+1,need=wil*5-s;if(need<1||need>10)return null;return mc(`Je haalde 4 cijfers: ${a.join(', ')}. Je wilt gemiddeld een ${wil} halen na 5 toetsen. Welk cijfer moet je voor de vijfde toets halen?`,need,[wil,need+1,need-1,m],`Voor 5 toetsen met gemiddeld ${wil} heb je ${wil*5} punten nodig. Je hebt er ${s}. Dus ${wil*5} - ${s} = ${need}.`)}
);
/* koppelen */
const V6=window.TK_V6?window.TK_V6(H):{};
const valid=q=>q&&q.q&&q.a&&Array.isArray(q.o)&&q.o.length===4&&new Set(q.o).size===4&&q.o.includes(q.a)&&!/NaN|undefined|Infinity/.test(JSON.stringify(q));
for(const k of new Set([...Object.keys(V),...Object.keys(V6)])){const o=GEN[k];if(!o)continue;
  GEN[k]=function(){
    if(window.TK_G6&&V6[k]&&Math.random()<.9){for(let t=0;t<8;t++){let q=null;try{q=P(V6[k])()}catch(e){}if(valid(q))return q}}
    if(!window.TK_G6&&V[k]&&Math.random()<.65){for(let t=0;t<6;t++){let q=null;try{q=P(V[k])()}catch(e){}if(valid(q))return q}}
    return o();
  };
}
};
