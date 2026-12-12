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
 ()=>{let n,pc;do{n=P([20,24,25,30,40,50,60,80]);pc=P([10,20,25,50,75])}while(!int(n*pc/100));const a=n*pc/100;const [ww,wat]=P([['heeft','een huisdier'],['fietst','naar school'],['houdt','van pizza'],['heeft','een broertje of zusje'],['speelt','in een team']]);return mc(`In een groep van ${n} kinderen ${ww} ${pc}% ${wat}. Hoeveel kinderen zijn dat?`,a,[n-a,a+2,a-1,n/2],`${pc}% van ${n}: ${pc===25?'een kwart':pc===50?'de helft':pc===75?'drie kwart':pc===10?'delen door 10':'20% is delen door 5'}. Dat is ${a}.`)},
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
 ()=>{const t1=R(-9,3),t2=R(-3,9);if(t1===t2)return null;const d=Math.abs(t2-t1);return mc(`Gisteren was het ${t1} °C. Vandaag is het ${t2} °C. Hoeveel graden verschil is dat?`,d,[Math.abs(t1)+Math.abs(t2)===d?d+2:Math.abs(t1)+Math.abs(t2),d+1,d-1,Math.abs(t1)],`Tel de stappen tussen ${t1} en ${t2} op de getallenlijn: ${d}.`,x=>x+(Math.abs(x)===1?' graad':' graden'))},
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
 ()=>{const a=R(10,30),b=R(1,9);return mc(`Hoeveel graden warmer is ${a} °C dan ${b} °C?`,a-b,[a+b,a-b+1,a-b-1,b],`${a} - ${b} = ${a-b} ${a-b===1?'graad':'graden'}.`,x=>x+(Math.abs(x)===1?' graad':' graden'))},
 ()=>{const f=[['Bij hoeveel graden Celsius kookt water?','100 °C',['0 °C','50 °C','37 °C']],['Bij hoeveel graden Celsius bevriest water?','0 °C',['10 °C','-10 °C','100 °C']],['Hoeveel graden is een gezonde lichaamstemperatuur ongeveer?','37 °C',['20 °C','50 °C','27 °C']]];const [q,a,w]=P(f);return tx(q,a,w,`Het juiste antwoord is ${a}.`)}
];
V.getallenlijn=[
 ()=>{const a=R(2,30)*2,b=a+R(2,10)*2;return mc(`Welk getal staat precies in het midden tussen ${a} en ${b}?`,(a+b)/2,[a+1,b-1,(a+b)/2+1,(a+b)/2-2],`(${a} + ${b}) : 2 = ${(a+b)/2}.`)},
 ()=>{const s=P([2,5,10,25,50]),a=R(0,5)*s,n=R(3,8);return mc(`Op een getallenlijn zijn de stapjes ${s}. Je begint bij ${a}. Waar sta je na ${n} stapjes?`,a+s*n,[a+s*(n-1),a+s*(n+1),a+n,s*n],`${a} + ${n} × ${s} = ${a+s*n}.`)}
];
V.lijngrafiek=[
 ()=>{const d=['maandag','dinsdag','woensdag','donderdag','vrijdag'];const t=[];while(t.length<5){const x=R(4,22);if(!t.includes(x))t.push(x)}const m=Math.max(...t);return tx(`Temperatuur: ${d.map((x,i)=>`${x} ${t[i]}°`).join(', ')}. Op welke dag was het het warmst?`,d[t.indexOf(m)],d.filter(x=>x!==d[t.indexOf(m)]),`Het hoogste getal is ${m}°. Dat was op ${d[t.indexOf(m)]}.`)},
 ()=>{const t=[];while(t.length<5){const x=R(2,24);if(!t.includes(x))t.push(x)}const mx=Math.max(...t),mn=Math.min(...t);const a=mx-mn;return mc(`De temperatuur in vijf dagen was: ${t.map(x=>x+'°').join(', ')}. Wat is het verschil tussen de warmste en koudste dag?`,a,[mx,mn,a+1,a-1],`${mx} - ${mn} = ${a} graden.`,x=>x+(Math.abs(x)===1?' graad':' graden'))}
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
/* ---------- extra vormen (9 dec 2026): meer variatie bij hoeken, spiegelen, aanzichten, breuk/kommagetal/procent, maatbeker en meer ---------- */
const deg=x=>x+'°',ml=x=>N(x)+' ml',lit=x=>N(x)+' liter';
const add=(k,...f)=>{(V[k]=V[k]||[]).push(...f)};
add('hoeken',
 ()=>{const a=R(3,9)*10,b=R(2,Math.floor((170-a)/10))*10,c=180-a-b;if(c<10)return null;return mc(`In een driehoek zijn twee hoeken ${a}° en ${b}°. Hoe groot is de derde hoek?`,c,[a+b,360-a-b,c+10,c-10],`Samen zijn de hoeken van een driehoek 180°. 180 - ${a} - ${b} = ${c}°.`,deg)},
 ()=>{const a=R(6,13)*10,b=R(6,13)*10,c=R(6,13)*10,d=360-a-b-c;if(d<30||d>170)return null;return mc(`Een vierhoek heeft hoeken van ${a}°, ${b}° en ${c}°. Hoe groot is de vierde hoek?`,d,[180-a,d+10,d-10,a+b+c],`De vier hoeken van een vierhoek zijn samen 360°. 360 - ${a} - ${b} - ${c} = ${d}°.`,deg)},
 ()=>{const h=R(1,6);return mc(`Hoe groot is de kleinste hoek tussen de wijzers van de klok om ${h} uur?`,30*h,[30*h+30,30*h===30?60:30*h-30,360-30*h,h*10],`Tussen twee getallen op de klok zit 30°. Om ${h} uur zit er ${h} keer 30° tussen: ${30*h}°.`,deg)},
 ()=>{const g=R(1,8)*10;return mc(`Een rechte hoek is in twee hoeken verdeeld. De ene hoek is ${g}°. Hoe groot is de andere?`,90-g,[180-g,g,90-g+10,90+g],`Een rechte hoek is 90°. 90 - ${g} = ${90-g}°.`,deg)},
 ()=>{const a=R(6,15)*10,b=R(6,15)*10,c=360-a-b;if(c<40)return null;return mc(`Rond een punt liggen drie hoeken. Twee hoeken zijn ${a}° en ${b}°. Hoe groot is de derde?`,c,[180-a,c+10,c-10,a+b],`Rond een punt is het samen 360°. 360 - ${a} - ${b} = ${c}°.`,deg)},
 ()=>{const t=P([20,40,60,80,100,120,140]),b=(180-t)/2;return mc(`Een gelijkbenige driehoek heeft een tophoek van ${t}°. Hoe groot is elk van de twee andere hoeken?`,b,[180-t,t,b+10,90-t/2+10],`180 - ${t} = ${180-t}. Twee gelijke hoeken: ${180-t} : 2 = ${b}°.`,deg)},
 ()=>{const m=R(1,12)*5;return mc(`De grote wijzer draait ${m} minuten verder. Hoeveel graden is dat?`,6*m,[m,5*m,6*m+30,3*m],`In 60 minuten draait de grote wijzer 360°. Per minuut is dat 6°. ${m} × 6 = ${6*m}°.`,deg)},
 ()=>{const r=['noorden','oosten','zuiden','westen'],s=R(0,3),k=R(1,3),rechts=Math.random()<.5;const e=r[(s+(rechts?k:4-k))%4];return tx(`Je kijkt naar het ${r[s]} en draait ${k*90}° ${rechts?'rechtsom':'linksom'}. Welke kant kijk je nu op?`,e,r.filter(x=>x!==e),`Een kwartslag is 90°. Na ${k} kwartslag${k>1?'en':''} ${rechts?'rechtsom':'linksom'} kijk je naar het ${e}.`)}
);
add('spiegel',
 ()=>{const k=R(4,8),x=R(1,11),e=2*k-x;if(x===k||e<1||e>12)return null;return mc(`Op een rooster staat een stip in kolom ${x}. De spiegellijn loopt langs kolom ${k}. In welke kolom staat het spiegelbeeld?`,e,[x,k,e+1,e-1],`De stip staat ${Math.abs(k-x)} kolommen van de spiegellijn. Het spiegelbeeld staat even ver aan de andere kant: kolom ${e}.`,x=>'kolom '+x)},
 ()=>{const k=R(4,8),y=R(1,11),e=2*k-y;if(y===k||e<1||e>12)return null;return mc(`Een stip staat in rij ${y}. Je spiegelt in de lijn langs rij ${k}. In welke rij komt de stip?`,e,[y,k,e+1,e-1],`De afstand tot de spiegellijn is ${Math.abs(k-y)} rijen. Aan de andere kant: rij ${e}.`,x=>'rij '+x)},
 ()=>{const h=P([1,2,3,4,5,7,8,9,10,11]),e=12-h;return tx(`Je ziet een klok met wijzers in de spiegel. Het lijkt ${h} uur. Hoe laat is het echt?`,e+' uur',[h+' uur',(h+6>12?h-6:h+6)+' uur',(e%12+1)+' uur'],`In de spiegel zijn links en rechts omgedraaid. ${h} uur in de spiegel is in het echt ${e} uur.`)},
 ()=>{const f=[['gelijkzijdige driehoek',3],['vierkant',4],['regelmatige vijfhoek',5],['regelmatige zeshoek',6],['regelmatige achthoek',8],['regelmatige tienhoek',10]];const [n,a]=P(f);return tx(`Hoeveel symmetrieassen heeft een ${n}?`,String(a),['1','2','3','4','5','6','8','10'].filter(x=>x!==String(a)),`Een regelmatige veelhoek heeft evenveel symmetrieassen als hoeken. Een ${n} heeft er ${a}.`)},
 ()=>{const ok=['OTTO','WOW','MAM','TOT','AHA','TUT'],no=['ANNA','PAP','BOB','KOK','LEL','NON','SOS'];return tx('Welk woord blijft precies hetzelfde als je het in een staande spiegel bekijkt?',P(ok),S(no).slice(0,3),'Alle letters moeten links en rechts gelijk zijn, en het woord moet van achter naar voren hetzelfde zijn.')},
 ()=>{const d=R(1,8),kant=Math.random()<.5;const a=`${d} hokje${d>1?'s':''} ${kant?'rechts':'links'} van de lijn`;return tx(`Een punt ligt ${d} hokje${d>1?'s':''} ${kant?'links':'rechts'} van een staande spiegellijn. Waar ligt het spiegelbeeld?`,a,[`${d} hokje${d>1?'s':''} ${kant?'links':'rechts'} van de lijn`,`${d+1} hokjes ${kant?'rechts':'links'} van de lijn`,`${d*2} hokjes ${kant?'rechts':'links'} van de lijn`,'precies op de lijn'],'Het spiegelbeeld ligt even ver van de lijn, maar aan de andere kant.')}
);
add('vooraanzicht',
 ()=>{const n=R(2,5);return mc(`Een grote kubus is gemaakt van kleine kubusjes, ${n} lang, ${n} breed en ${n} hoog. Hoeveel kubusjes zijn het?`,n*n*n,[n*n,n*3,n*n*n+n,n*n*4],`${n} × ${n} × ${n} = ${n*n*n}.`)},
 ()=>{const n=R(2,6);return mc(`Een kubus is ${n} blokjes lang, breed en hoog. Hoeveel vierkantjes zie je als je er recht van voren naar kijkt?`,n*n,[n*n*n,n*4,n*n+n,n*2],`Van voren zie je één vlak van ${n} bij ${n}: ${n*n} vierkantjes.`)},
 ()=>{const n=R(3,6);return mc(`Een trap van blokjes heeft ${n} treden. Treden van 1, 2, 3 tot ${n} blokjes hoog. Hoeveel vierkantjes zie je van voren?`,n*(n+1)/2,[n*n,n*2,n*(n+1)/2+n,n+1],`1 + 2 + ... + ${n} = ${n*(n+1)/2}.`)},
 ()=>{const n=R(3,5);return mc(`Een kubus van ${n} bij ${n} bij ${n} blokjes wordt aan de buitenkant geverfd. Hoeveel blokjes hebben helemaal geen verf?`,(n-2)**3,[n**3-6*n,(n-1)**3,n*n,(n-2)**2],`Alleen de blokjes binnenin hebben geen verf. Binnenin zit een kubus van ${n-2} bij ${n-2} bij ${n-2}: ${(n-2)**3}.`)},
 ()=>{const f=[['kubus',12],['balk',12],['piramide met een vierkant grondvlak',8],['driehoeksprisma',9],['driehoekspiramide',6]];const [n,a]=P(f);return tx(`Hoeveel ribben heeft een ${n}?`,String(a),['6','8','9','10','12'].filter(x=>x!==String(a)),`Een ribbe is een rand waar twee vlakken samenkomen. Een ${n} heeft er ${a}.`)},
 ()=>{const v=[R(1,4),R(1,4),R(1,4)],a=[R(1,4),R(1,4),R(1,4)];const fr=v.reduce((s,x,i)=>s+Math.max(x,a[i]),0);return mc(`Op een plaat van 3 bij 2 vakjes staan torens van blokjes. Voorste rij: ${v.join(', ')} hoog. Achterste rij: ${a.join(', ')} hoog. Hoeveel vierkantjes zie je in het vooraanzicht?`,fr,[v.reduce((s,x)=>s+x,0),fr+1,v.concat(a).reduce((s,x)=>s+x,0),fr-1],`Van voren zie je per kolom de hoogste toren: ${v.map((x,i)=>Math.max(x,a[i])).join(' + ')} = ${fr}.`)},
 ()=>{const v=[R(1,4),R(1,4),R(1,4)],a=[R(1,4),R(1,4),R(1,4)];const t=v.concat(a).reduce((s,x)=>s+x,0);return mc(`Op een plaat van 3 bij 2 vakjes staan torens. Voorste rij: ${v.join(', ')} blokjes. Achterste rij: ${a.join(', ')} blokjes. Hoeveel blokjes zijn het samen?`,t,[t-1,t+1,v.reduce((s,x)=>s+x,0),t+3],`${v.concat(a).join(' + ')} = ${t}.`)}
);
add('breukkomma',
 ()=>{const d=P([2,4,5,8,10,20,25]),n=R(1,d-1),v=n/d;return mc(`Welk kommagetal is ${n}/${d}?`,v,[n/10,d/100,v+.1,v*10>9?v/10:v*10],`${n} gedeeld door ${d} is ${N(v)}.`,x=>N(Math.round(x*1000)/1000))},
 ()=>{const p=R(1,19)*5,v=p/100;return mc(`Welk kommagetal hoort bij ${p}%?`,v,[p/10,p,v+.1,v/10],`${p}% is ${p} honderdste: ${N(v)}.`,x=>N(Math.round(x*1000)/1000))},
 ()=>{const f=[[10,'1/10'],[20,'1/5'],[25,'1/4'],[50,'1/2'],[75,'3/4'],[40,'2/5'],[60,'3/5'],[80,'4/5'],[30,'3/10'],[70,'7/10'],[90,'9/10'],[5,'1/20']];const [p,b]=P(f);return tx(`Welke breuk is hetzelfde als ${p}%?`,b,f.map(x=>x[1]).filter(x=>x!==b),`${p}% is ${p}/100. Vereenvoudigd is dat ${b}.`)},
 ()=>{const pr=R(2,30)*4,k=P([['1/4',1/4],['1/2',1/2],['3/4',3/4]]);const a=pr*(1-k[1]);return mc(`Een spel kost ${E(pr)}. Je krijgt ${k[0]} korting. Wat betaal je?`,a,[pr*k[1],pr-k[1]*10,a+pr/4,pr],`${k[0]} van ${E(pr)} is ${E(pr*k[1])}. ${E(pr)} - ${E(pr*k[1])} = ${E(a)}.`,E)},
 ()=>{const L=[['0,3',.3],['1/4',.25],['35%',.35],['2/5',.4],['0,45',.45],['1/2',.5],['55%',.55],['3/5',.6],['0,65',.65],['7/10',.7],['3/4',.75],['80%',.8]];const k=S(L).slice(0,4);const m=k.reduce((a,b)=>b[1]>a[1]?b:a);return tx(`Wat is het grootst?`,m[0],k.filter(x=>x!==m).map(x=>x[0]),`Maak er kommagetallen van: ${k.map(x=>x[0]+' = '+N(x[1])).join(', ')}. Het grootst is ${m[0]}.`)},
 ()=>{const n=R(2,20)*20,p=P([10,20,25,50]);return mc(`${p}% van de ${n} leerlingen fietst naar school. Hoeveel leerlingen zijn dat?`,n*p/100,[n/p,n*p/10,n-n*p/100,n*p/100+5],`${p}% = ${p===10?'1/10':p===20?'1/5':p===25?'1/4':'1/2'}. ${n} : ${100/p} = ${n*p/100}.`)}
);
add('maatbeker',
 ()=>{const a=R(1,12)*50,b=R(1,8)*50;if(a+b>1000)return null;return mc(`In een maatbeker zit ${a} ml. Je giet er ${b} ml bij. Hoeveel zit er nu in?`,a+b,[a-b>0?a-b:a+b+50,a+b+50,a+b-50,a*b/100],`${a} + ${b} = ${a+b} ml.`,ml)},
 ()=>{const l=P([.25,.5,.75,1.5,2,2.5,1.25,3]);return mc(`Hoeveel milliliter is ${N(l)} liter?`,l*1000,[l*100,l*10,l*1000+100,l*500],`1 liter is 1000 ml. ${N(l)} × 1000 = ${N(l*1000)} ml.`,ml)},
 ()=>{const m=P([250,500,750,1500,2000,1250,100,50]);return mc(`Hoeveel liter is ${m} ml?`,m/1000,[m/100,m/10,m/1000+1,m/500],`1000 ml is 1 liter. ${m} : 1000 = ${N(m/1000)} liter.`,lit)},
 ()=>{const L=P([1,1.5,2,3]),g=P([200,250,300,500]);const n=L*1000/g;if(!Number.isInteger(n))return null;return mc(`Een fles bevat ${N(L)} liter. Hoeveel glazen van ${g} ml kun je ermee vullen?`,n,[n+1,n-1,L*1000,g/100],`${N(L)} liter is ${L*1000} ml. ${L*1000} : ${g} = ${n} glazen.`)},
 ()=>{const p=P([2,4,6]),m=R(2,8)*50,q=P([2,3])*p;return mc(`Voor ${p} personen heb je ${m} ml melk nodig. Hoeveel heb je nodig voor ${q} personen?`,m*q/p,[m*2,m+q,m*q,m*q/p+50],`${q} personen is ${q/p} keer zoveel. ${m} × ${q/p} = ${m*q/p} ml.`,ml)},
 ()=>{const d=R(1,15);return mc(`Hoeveel milliliter is ${d} deciliter?`,d*100,[d*10,d*1000,d,d*100+10],`1 dl is 100 ml. ${d} × 100 = ${d*100} ml.`,ml)},
 ()=>{const v=R(2,18)*50;return mc(`Er zit ${v} ml in een maatbeker van 1 liter. Hoeveel moet erbij om hem vol te maken?`,1000-v,[v,1000-v+50,1000-v-50,100-v>0?100-v:v+100],`1 liter is 1000 ml. 1000 - ${v} = ${1000-v} ml.`,ml)}
);
add('kaart',
 ()=>{const sc=P([1000,2000,5000,10000,25000]),cm=R(2,9);const m=cm*sc/100;return mc(`Op een plattegrond met schaal 1 : ${N(sc)} is een straat ${cm} cm lang. Hoeveel meter is dat in het echt?`,m,[m*10,m/10,cm*sc,m+100],`${cm} × ${N(sc)} = ${N(cm*sc)} cm. Dat is ${N(m)} meter.`,x=>N(x)+' m')},
 ()=>{const c='ABCDEFGH',x=R(0,4),y=R(1,6),dx=R(1,2),dy=R(1,3);return tx(`Je staat in vakje ${c[x]}${y}. Je gaat ${dx} vakje${dx>1?'s':''} naar rechts en ${dy} omlaag (de nummers worden groter). Waar kom je uit?`,`${c[x+dx]}${y+dy}`,[`${c[x+dx]}${y-dy>0?y-dy:y+dy+1}`,`${c[x+dy]}${y+dx}`,`${c[x]}${y+dy}`,`${c[x+dx+1]}${y+dy}`],`Naar rechts gaat de letter verder: ${c[x+dx]}. Omlaag gaat het nummer omhoog: ${y+dy}. Dus ${c[x+dx]}${y+dy}.`)}
);
add('gemiddelde',
 ()=>{const n=R(3,5),m=R(4,9),a=Array.from({length:n},()=>m);for(let i=0;i<n-1;i+=2){const d=R(1,3);a[i]+=d;a[i+1]-=d}if(a.some(x=>x<1||x>10))return null;return mc(`Je haalde deze cijfers: ${S(a).join(', ')}. Wat is je gemiddelde?`,m,[m+1,m-1,Math.max(...a),a.reduce((s,x)=>s+x,0)],`Tel op: ${a.reduce((s,x)=>s+x,0)}. Delen door ${n}: ${m}.`)},
 ()=>{const d=['ma','di','wo','do','vr'],m=R(10,40),v=[m-4,m+2,m-1,m+4,m-1];return mc(`In een week fietste je elke dag naar school: ${v.join(', ')} minuten (${d.join(', ')}). Hoeveel minuten was dat gemiddeld per dag?`,m,[m+2,m-2,m+4,v.reduce((s,x)=>s+x,0)],`Samen ${v.reduce((s,x)=>s+x,0)} minuten. Delen door 5: ${m}.`)}
);
add('taartdiagram',
 ()=>{const n=R(2,20)*20,f=P([['een kwart',1/4],['de helft',1/2],['driekwart',3/4],['een vijfde',1/5],['een tiende',1/10]]);return mc(`In een cirkeldiagram over ${n} kinderen is ${f[0]} van de cirkel groen: die kinderen houden van voetbal. Hoeveel kinderen zijn dat?`,n*f[1],[n-n*f[1],n*f[1]+10,n/10,n*f[1]*2],`${f[0]} van ${n} is ${n*f[1]}.`)},
 ()=>{const a=R(2,6)*5,b=R(2,6)*5,c=100-a-b;if(c<10)return null;return mc(`Een cirkeldiagram heeft drie delen. Rood is ${a}%, blauw is ${b}%. Hoeveel procent is geel?`,c,[a+b,100-a,c+5,c-5],`Samen is het 100%. 100 - ${a} - ${b} = ${c}%.`,x=>x+'%')}
);
add('getallenlijn',
 ()=>{const a=R(1,9)/10,b=Math.round((a+.1*R(1,5))*100)/100;const m=Math.round((a+b)/2*1000)/1000;return mc(`Welk getal ligt precies in het midden tussen ${N(a)} en ${N(b)}?`,m,[a+b,m+.1,m-.05,b-a],`(${N(a)} + ${N(b)}) : 2 = ${N(m)}.`,x=>N(Math.round(x*1000)/1000))},
 ()=>{const s=P([.1,.2,.25,.5]),n=R(2,8);const v=Math.round(s*n*100)/100;return mc(`Op een getallenlijn zijn de stapjes ${N(s)}. Je begint bij 0 en zet ${n} stapjes. Waar sta je?`,v,[n,v+s,Math.round((v-s)*100)/100,n*10*s],`${n} × ${N(s)} = ${N(v)}.`,x=>N(Math.round(x*100)/100))}
);
add('blokken',
 ()=>{const w=R(2,5),d=R(2,4),h=R(2,4),weg=R(1,3);return mc(`Een blok van ${w} bij ${d} bij ${h} blokjes. Er worden ${weg} blokjes uit gehaald. Hoeveel blijven er over?`,w*d*h-weg,[w*d*h,w*d*h+weg,w+d+h,w*d*h-weg-1],`${w} × ${d} × ${h} = ${w*d*h}. Min ${weg} = ${w*d*h-weg}.`)},
 ()=>{const n=R(3,7);return mc(`Een toren heeft ${n} lagen. Elke laag is 2 bij 2 blokjes. Hoeveel blokjes zijn het?`,4*n,[2*n,n*n,4*n+2,4*n-4],`Per laag 4 blokjes. ${n} × 4 = ${4*n}.`)}
);
add('munten',
 ()=>{const m=[[2,'€2'],[1,'€1'],[.5,'50 cent'],[.2,'20 cent'],[.1,'10 cent'],[.05,'5 cent']];const k=S(m).slice(0,3).map(x=>[x,R(1,4)]);const t=Math.round(k.reduce((s,[x,n])=>s+x[0]*n,0)*100)/100;return mc(`In je portemonnee zitten ${k.map(([x,n])=>`${n} munt${n>1?'en':''} van ${x[1]}`).join(', ')}. Hoeveel geld is dat?`,t,[t+1,t-.5>0?t-.5:t+2,t+.1,t*2],`Tel per soort: ${k.map(([x,n])=>`${n} × ${x[1]}`).join(' + ')} = ${E(t)}.`,E)},
 ()=>{const p=R(3,19)*.25+R(0,3),b=p<5?5:p<10?10:20;const t=Math.round((b-p)*100)/100;return mc(`Je koopt iets van ${E(p)} en betaalt met ${E(b)}. Hoeveel wisselgeld krijg je?`,t,[t+1,t-.25>0?t-.25:t+.5,b,t+.5],`${E(b)} - ${E(p)} = ${E(t)}.`,E)}
);
add('omtrekraster',
 ()=>{const z=R(2,12),n=P([3,5,6,8]);const nm={3:'gelijkzijdige driehoek',5:'regelmatige vijfhoek',6:'regelmatige zeshoek',8:'regelmatige achthoek'}[n];return mc(`Een ${nm} heeft zijden van ${z} cm. Wat is de omtrek?`,n*z,[z*z,n+z,(n-1)*z,n*z+z],`${n} zijden van ${z} cm: ${n} × ${z} = ${n*z} cm.`,x=>N(x)+' cm')},
 ()=>{const o=R(4,20)*4;return mc(`Een vierkant heeft een omtrek van ${o} cm. Hoe lang is één zijde?`,o/4,[o/2,o,o/4+2,o-4],`Een vierkant heeft 4 gelijke zijden. ${o} : 4 = ${o/4} cm.`,x=>N(x)+' cm')}
);
add('pizza',
 ()=>{const d=P([3,4,5,6,8]),k=R(1,d-1),t=d*R(2,4);return mc(`Een taart van ${t} stukjes. Je eet ${k}/${d} deel van de taart. Hoeveel stukjes zijn dat?`,t/d*k,[t/d,t-t/d*k,k*d,t/d*k+1],`${t} : ${d} = ${t/d}. ${k} × ${t/d} = ${t/d*k}.`)},
 ()=>{const d=P([4,6,8,10,12]),a=R(1,Math.floor(d/2)),b=R(1,d-a-1);const g=(x,y)=>y?g(y,x%y):x;const s=a+b,c=g(s,d);return tx(`Van een pizza in ${d} stukken eet Sara ${a} en Tim ${b} stuk${b>1?'ken':''}. Welk deel hebben ze samen op?`,`${s/c}/${d/c}`,[`${s}/${d+d}`,`${a}/${d}`,`${s+1}/${d}`,`${d-s}/${d}`].filter(x=>x!==`${s/c}/${d/c}`),`${a} + ${b} = ${s} van de ${d} stukken: ${s}/${d}${c>1?` = ${s/c}/${d/c}`:''}.`)}
);

/* koppelen */
const V6=window.TK_V6?window.TK_V6(H):{};
const V5=window.TK_V5?window.TK_V5(H):{};
const valid=q=>q&&q.q&&q.a&&Array.isArray(q.o)&&q.o.length===4&&new Set(q.o).size===4&&q.o.includes(q.a)&&!/NaN|undefined|Infinity/.test(JSON.stringify(q));
/* breuk als antwoord op "welk deel": altijd de eenvoudigste breuk goed rekenen (2/6 wordt 1/3), met de stap in de uitleg */
const frv=x=>{const m=/^(\d+)\/(\d+)$/.exec(String(x));return m&&+m[2]?[+m[1],+m[2]]:null};
const simp=q=>{try{const f=frv(q&&q.a);if(!f||!/deel|= \?/i.test(q.q)||/gelijknamig|\?\s*\//i.test(q.q))return q;const c=gcd(f[0],f[1]);if(c<=1)return q;
  const n=f[0]/c,d=f[1]/c,a=`${n}/${d}`,val=n/d,o=[a];
  for(const x of [...q.o,`${n+1}/${d}`,`${n}/${d+1}`,`${d}/${n}`,`${n+1}/${d+1}`,`${f[0]}/${f[1]+1}`]){const g=frv(x);if(o.length<4&&!o.includes(x)&&!(g&&Math.abs(g[0]/g[1]-val)<1e-9))o.push(x)}
  if(o.length<4)return q;return Object.assign({},q,{q:q.q+' Kies de eenvoudigste breuk.',a,o:S(o),u:`${q.u} Maak de breuk zo eenvoudig mogelijk: ${f[0]}/${f[1]} = ${a}.`})}catch(e){return q}};
for(const k of new Set([...Object.keys(V),...Object.keys(V6),...Object.keys(V5)])){const o=GEN[k];if(!o)continue;
  GEN[k]=function(){
    if(window.TK_G5&&V5[k]&&Math.random()<.95){for(let t=0;t<8;t++){let q=null;try{q=P(V5[k])()}catch(e){}if(valid(q))return simp(q)}}
    if(window.TK_G6&&V6[k]&&Math.random()<.9){for(let t=0;t<8;t++){let q=null;try{q=P(V6[k])()}catch(e){}if(valid(q))return simp(q)}}
    if(!window.TK_G6&&V[k]&&Math.random()<.65){for(let t=0;t<6;t++){let q=null;try{q=P(V[k])()}catch(e){}if(valid(q))return simp(q)}}
    return simp(o());
  };
}
};
