/* Toetskikker groep 6: eigen rekenvragen met getallen en situaties van groep 6.
   Wordt gebruikt zodra het kind in groep 6 zit (window.TK_G6). Niveau 1 is makkelijk, niveau 2 is wat verder. */
window.TK_V6=function(H){
const {pick:P,rnd:R,shuf:S,nl:N,eur:E,uniq4,opts}=H;
const L2=()=>H.lv()>=2;
const mc=(q,ans,c,u,f)=>{const r=opts(ans,c,f||(x=>N(x)));return{q,a:r.a,o:r.o,u}};
const tx=(q,a,w,u)=>{const o=uniq4(a,w);if(o.length<4)return null;return{q,a,o:S(o),u}};
const W=['Sara','Daan','Noor','Milan','Fenna','Luuk','Yara','Tim','Lotte','Jesse'];
const V={};
const f2=(h,m)=>`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
V.vermenigvuldigen=[
 ()=>{const a=R(2,10),b=R(2,10),t=a*b;return mc(`${a} × ${b} = ?`,t,[t+a,t-b,t+b,(a+1)*b],`${a} × ${b} = ${t}. Tip: ${b} × ${a} is hetzelfde.`)},
 ()=>{const w=P(W),a=R(3,9),b=R(3,9),it=P(['appels','stickers','knikkers','koekjes','pennen']);const t=a*b;return mc(`${w} heeft ${a} zakjes met ${b} ${it}. Hoeveel ${it} zijn dat samen?`,t,[a+b,t+a,t-b,t+10],`${a} × ${b} = ${t}.`)},
 ()=>{const a=P([10,20,30,40,50,60]),b=R(2,9),t=a*b;return mc(`${a} × ${b} = ?`,t,[t+10,t-10,a+b,t*10],`${a/10} × ${b} = ${t/10}. Dan nog × 10: ${t}.`)},
 ()=>{const a=R(11,25),b=R(2,5),t=a*b;return mc(`${a} × ${b} = ?`,t,[t+a,t-a,t+10,t-10],`${a} × ${b}: splits ${a} in ${Math.floor(a/10)*10} en ${a%10}. ${Math.floor(a/10)*10*b} + ${(a%10)*b} = ${t}.`)},
 ()=>{const d=R(2,10),n=R(2,5);const t=d*n;return mc(`${n} keer ${d} is ...`,t,[t+d,t-d,t+n,d+n],`${n} × ${d} = ${t}.`)},
 ()=>{const a=R(2,9),t=a*10,w=P(W);return mc(`${w} spaart elke week ${E(a)}. Hoeveel is dat na 10 weken?`,t,[t+a,t-a,t*10,a+10],`${a} × 10 = ${t}.`,E)}
];
V.delen=[
 ()=>{const b=R(2,10),t=R(2,10),a=b*t;return mc(`${a} : ${b} = ?`,t,[t+1,t-1,b,a-b],`${b} × ${t} = ${a}, dus ${a} : ${b} = ${t}.`)},
 ()=>{const w=P(W),n=R(2,6),per=R(3,9),t=n*per;return mc(`${w} verdeelt ${t} stickers eerlijk over ${n} vriendjes. Hoeveel krijgt ieder vriendje?`,per,[per+1,per-1,n,t-n],`${t} : ${n} = ${per}.`)},
 ()=>{const k=R(3,8),per=R(3,9),t=k*per;return mc(`In een doos passen ${per} eieren. Je hebt ${t} eieren. Hoeveel dozen heb je nodig?`,k,[k+1,k-1,per,t-per],`${t} : ${per} = ${k}.`)},
 ()=>{const b=R(2,9),q=R(2,9),r=R(1,b-1),a=b*q+r;return mc(`${a} : ${b} = ... rest ...`,q,[q+1,q-1,r,q+r],`${b} × ${q} = ${b*q}. ${a} - ${b*q} = ${r}. Dus ${q} rest ${r}.`,x=>`${N(x)} rest ${r}`)},
 ()=>{const t=P([20,40,60,80,100]),b=P([2,4,5,10]),a=t/b;return mc(`${t} : ${b} = ?`,a,[a+b,a-b,a*2,a+1],`${t} : ${b} = ${a}.`)},
 ()=>{const a=P([6,8,10,12,14,16,18,20,24,30,40,50]);return mc(`Wat is de helft van ${a}?`,a/2,[a/2+1,a/2-1,a*2,a/4+1],`De helft is delen door 2: ${a/2}.`)}
];
V.klok=[
 ()=>{const h=R(1,12),m=P([0,15,30,45]);const t=m===0?`${h} uur`:m===15?`kwart over ${h}`:m===30?`half ${h%12+1}`:`kwart voor ${h%12+1}`;const d=f2(h,m);const w=[f2(h%12+1,m),f2(h,(m+30)%60),f2(h,m===0?15:0),f2((h+10)%12+1,m)];return tx(`Hoe laat is het "${t}"?`,d,w,`${t} is ${d}.`)},
 ()=>{const h=R(8,15),m=P([0,15,30,45]);const t=h*60+m;const d=P([15,30,45,60]);const e=t+d;const F=x=>f2(Math.floor(x/60)%24,x%60);return tx(`Het is ${F(t)}. Over ${d} minuten gaat de bel. Hoe laat is dat?`,F(e),[F(e+15),F(e-15),F(e+30),F(t+d+5)],`${F(t)} plus ${d} minuten is ${F(e)}.`)},
 ()=>{const h=R(1,11),m=P([5,10,20,25,35,40,50]);const d=f2(h,m);const t=m<30?`${m} over ${h}`:`${60-m} voor ${h+1}`;return tx(`Hoe laat is het "${t}"?`,d,[f2(h+1,m),f2(h,60-m>=60?0:60-m),f2(h,(m+10)%60),f2(h+2,m)],`${t} is ${d}.`)},
 ()=>{const m=P([15,30,45,60,90,120]);const u=Math.floor(m/60),r=m%60;const a=r?`${u?u+' uur en ':''}${r} minuten`:`${u} uur`;return tx(`Hoeveel is ${m} minuten?`,a,[`${u+1} uur`,`${m/10} uur`,`${r||m} uur`,`${u} uur en ${r+5} minuten`],`60 minuten is 1 uur. ${m} minuten is ${a}.`)}
];
V.tijd=[
 ()=>{const u=R(1,6),m=u*60;return mc(`Hoeveel minuten zijn ${u} uur?`,m,[u*10,u*100,m+60,m-30],`1 uur is 60 minuten. ${u} × 60 = ${m}.`)},
 ()=>{const d=R(2,6);return mc(`Hoeveel dagen zijn ${d} weken?`,d*7,[d*5,d*10,d*7+7,d*6],`1 week is 7 dagen. ${d} × 7 = ${d*7}.`)},
 ()=>{const s=R(8,14),d=R(1,4);const e=s+d;return tx(`De film begint om ${f2(s,0)} en duurt ${d} uur. Hoe laat is de film klaar?`,f2(e,0),[f2(e+1,0),f2(e-1,0),f2(s+d+2,0),f2(s,d*10)],`${f2(s,0)} plus ${d} uur is ${f2(e,0)}.`)},
 ()=>{const m=R(2,11);const names=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];return tx(`Welke maand komt na ${names[m-1]}?`,names[m],names.filter((x,i)=>i!==m).slice(0,6),`Na ${names[m-1]} komt ${names[m]}.`)},
 ()=>{const w=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];const i=R(0,6),n=R(2,5);return tx(`Het is ${w[i]}. Welke dag is het over ${n} dagen?`,w[(i+n)%7],w.filter((x,j)=>j!==(i+n)%7).slice(0,5),`Tel ${n} dagen door vanaf ${w[i]}: ${w[(i+n)%7]}.`)}
];
V.geld=[
 ()=>{const p=R(2,17),pay=P([5,10,20]);if(p>=pay)return null;const a=pay-p;return mc(`Je koopt iets van ${E(p)} en betaalt met ${E(pay)}. Hoeveel krijg je terug?`,a,[a+1,a-1,a+2,pay+p],`${E(pay)} - ${E(p)} = ${E(a)}.`,E)},
 ()=>{const a=R(2,9),p=R(2,6),t=a*p;return mc(`Een ijsje kost ${E(p)}. Wat kosten ${a} ijsjes?`,t,[t+p,t-p,t+1,a+p],`${a} × ${E(p)} = ${E(t)}.`,E)},
 ()=>{const a=R(3,15),b=R(3,15),t=a+b;return mc(`${E(a)} + ${E(b)} = ?`,t,[t+1,t-1,t+2,t+10],`${a} + ${b} = ${t}.`,E)},
 ()=>{const w=P(W),sp=R(2,5),wk=R(3,9),t=sp*wk;return mc(`${w} krijgt elke week ${E(sp)} zakgeld. Hoeveel is dat na ${wk} weken?`,t,[t+sp,t-sp,t+5,sp+wk],`${wk} × ${E(sp)} = ${E(t)}.`,E)},
 ()=>{const p=P([0.5,1.5,2.5,3.5,4.5]),n=R(2,4),t=p*n;return mc(`Een pak sap kost ${E(p)}. Wat kosten ${n} pakken?`,t,[t+p,t-p,t+1,t+.5],`${n} × ${E(p)} = ${E(t)}.`,E)}
];
V.munten=[
 ()=>{const a=R(1,4),b=R(1,4),c=R(1,5);const t=a*2+b*1+c*.5;return mc(`Je hebt ${a} munten van €2, ${b} munten van €1 en ${c} munten van 50 cent. Hoeveel is dat samen?`,t,[t+1,t-1,t+.5,t-.5],`${a} × 2 = ${a*2}. ${b} × 1 = ${b}. ${c} × 50 cent = ${E(c*.5)}. Samen ${E(t)}.`,E)},
 ()=>{const a=R(1,5),b=R(1,5);const t=a*.1+b*.2;const tt=Math.round(t*100)/100;return mc(`Je hebt ${a} munten van 10 cent en ${b} munten van 20 cent. Hoeveel is dat samen?`,tt,[tt+.1,tt-.1,tt+.2,tt+.5],`${a} × 10 cent = ${a*10} cent. ${b} × 20 cent = ${b*20} cent. Samen ${(a*10+b*20)} cent.`,E)},
 ()=>{const t=R(3,19)*.5;const a=Math.floor(t/2),r=t-a*2;return tx(`Met welke munten betaal je precies ${E(t)}?`,`${a} × €2${r?' en 1 × 50 cent':''}`.replace(/^0 × €2 en /,''),[`${a+1} × €2`,`${a} × €2 en 2 × 50 cent`,`${a} × €1`,`${a+2} × €1`],`${E(t)} is ${a} × €2${r?' plus 50 cent':''}.`)}
];
V.meten=[
 ()=>{const c=P([100,200,300,400,500,150,250]);return mc(`Hoeveel meter is ${c} centimeter?`,c/100,[c/10,c,c*10,c/100+1],`100 cm is 1 meter. ${c} : 100 = ${N(c/100)} meter.`,x=>N(x)+' m')},
 ()=>{const m=R(2,9);return mc(`Hoeveel centimeter is ${m} meter?`,m*100,[m*10,m*1000,m*100+10,m+100],`1 meter is 100 cm. ${m} × 100 = ${m*100}.`,x=>N(x)+' cm')},
 ()=>{const k=R(2,9);return mc(`Hoeveel gram is ${k} kilogram?`,k*1000,[k*100,k*10,k*1000+100,k+1000],`1 kilogram is 1000 gram. ${k} × 1000 = ${N(k*1000)}.`,x=>N(x)+' gram')},
 ()=>{const l=R(2,8);return mc(`Hoeveel milliliter is ${l} liter?`,l*1000,[l*100,l*10,l*1000+500,l+1000],`1 liter is 1000 ml. ${l} × 1000 = ${N(l*1000)}.`,x=>N(x)+' ml')},
 ()=>{const k=R(2,9);return mc(`Hoeveel meter is ${k} kilometer?`,k*1000,[k*100,k*10,k*1000+100,k+1000],`1 km is 1000 m. ${k} × 1000 = ${N(k*1000)}.`,x=>N(x)+' m')},
 ()=>{const a=R(20,90),b=R(10,60);return mc(`Een touw is ${a} cm lang. Er wordt ${b} cm afgeknipt (bij ${b}<${a}). Hoe lang is het touw nu?`.replace(` (bij ${b}<${a})`,''),a-b>0?a-b:b,[a+b,a-b+10,a-b-10>0?a-b-10:a+1,b],`${a} - ${b} = ${a-b}.`,x=>N(x)+' cm')}
].filter(Boolean);
V.afronden=[
 ()=>{const x=R(11,99);const a=Math.round(x/10)*10;return mc(`Rond ${x} af op tientallen.`,a,[a+10,a-10,x+1,Math.floor(x/10)*10===a?a+10:Math.floor(x/10)*10],`Kijk naar de eenheden. Bij 5 of meer ga je omhoog. Het wordt ${a}.`)},
 ()=>{const x=R(105,985);const a=Math.round(x/100)*100;return mc(`Rond ${x} af op honderdtallen.`,a,[a+100,a-100,Math.round(x/10)*10,x+10],`Kijk naar de tientallen. Het wordt ${a}.`)},
 ()=>{const x=R(12,98)*10+R(1,9);const a=Math.round(x/10)*10;return mc(`Rond ${x} af op tientallen.`,a,[a+10,a-10,Math.round(x/100)*100,x-x%10===a?a+10:x-x%10],`Kijk naar de eenheden. Het wordt ${a}.`)},
 ()=>{const x=R(2,18)*10;const y=Math.round(x/100)*100;return mc(`Ongeveer hoeveel is ${x}? Rond af op honderdtallen.`,y,[y+100,y-100>=0?y-100:y+200,x,y+10],`Kijk naar het tientalcijfer. Het wordt ${y}.`)}
];
V.breuken=[
 ()=>{const t=P([2,4,6,8,10,12,16,20]);return mc(`Wat is de helft van ${t}?`,t/2,[t/2+1,t/2-1,t*2,t/4+1],`De helft is ${t} : 2 = ${t/2}.`)},
 ()=>{const t=P([4,8,12,16,20,24,40]);return mc(`Wat is een kwart van ${t}?`,t/4,[t/2,t/4+1,t/4-1,t*4],`Een kwart is ${t} : 4 = ${t/4}.`)},
 ()=>{const t=P([3,6,9,12,15,18,30]);return mc(`Wat is een derde van ${t}?`,t/3,[t/2,t/3+1,t/3-1,t*3],`Een derde is ${t} : 3 = ${t/3}.`)},
 ()=>{const d=P([4,8,12,16,20]);const k=R(1,3);return mc(`Wat is ${k}/4 van ${d}?`,d/4*k,[d/4*k+1,d/4*(k+1),d/2,d-k],`Eerst ${d} : 4 = ${d/4}. Dan × ${k} = ${d/4*k}.`)},
 ()=>{const d=P([4,5,6,8,10]),a=R(1,d-2),b=R(1,d-1-a);return tx(`${a}/${d} + ${b}/${d} = ?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a*b}/${d}`,`${a}/${d+b}`,`${a+b+1}/${d}`],`Gelijke noemers: tel alleen de tellers op. ${a} + ${b} = ${a+b}. De noemer blijft ${d}.`)},
 ()=>{const f=[['1/2','de helft'],['1/4','een kwart'],['3/4','drie kwart'],['1/3','een derde'],['1/10','een tiende']];const [a,b]=P(f);return tx(`Welke breuk hoort bij "${b}"?`,a,f.map(x=>x[0]),`${b} schrijf je als ${a}.`)}
];
V.pizza=[
 ()=>{const d=P([2,3,4,6,8]),k=R(1,d-1);return tx(`Een pizza is in ${d} gelijke stukken gesneden. Je eet ${k} stuk${k>1?'ken':''}. Welk deel heb je gegeten?`,`${k}/${d}`,[`${d}/${k}`,`${k}/${d+1}`,`${d-k}/${k}`,`${k+1}/${d}`],`${k} van de ${d} stukken is ${k}/${d}.`)},
 ()=>{const d=P([4,6,8]),k=R(1,d-1);return tx(`Een taart heeft ${d} stukken. Er zijn er ${k} op. Welk deel is nog over?`,`${d-k}/${d}`,[`${k}/${d}`,`${d}/${d-k}`,`${d-k}/${k}`,`${d-k}/${d+1}`],`${d} - ${k} = ${d-k}. Over is ${d-k}/${d}.`)}
];
V.breukplaatje=V.pizza;
V.oppervlakte=[
 ()=>{const l=R(2,8),b=R(2,6);return mc(`Een rechthoek is ${l} hokjes lang en ${b} hokjes breed. Hoeveel hokjes is dat samen?`,l*b,[l+b,2*(l+b),l*b+l,l*b-b],`${l} × ${b} = ${l*b} hokjes.`)},
 ()=>{const z=R(2,8);return mc(`Een vierkant is ${z} hokjes breed en ${z} hokjes hoog. Hoeveel hokjes is dat?`,z*z,[z*2,z*4,z*z+z,z*3],`${z} × ${z} = ${z*z}.`)}
];
V.omtrekraster=[
 ()=>{const l=R(2,9),b=R(2,6);return mc(`Een rechthoek is ${l} cm lang en ${b} cm breed. Hoe lang is een rondje langs de rand?`,2*(l+b),[l*b,l+b,2*l+b,2*(l+b)+2],`2 × ${l} + 2 × ${b} = ${2*(l+b)} cm.`,x=>N(x)+' cm')},
 ()=>{const z=R(2,9);return mc(`Een vierkant heeft zijden van ${z} cm. Hoe lang is een rondje langs de rand?`,4*z,[z*z,2*z,z+4,4*z+z],`4 × ${z} = ${4*z} cm.`,x=>N(x)+' cm')}
];
V.tabel=[
 ()=>{const d=['ma','di','wo','do','vr'];const v=[];while(v.length<5){const x=R(2,15);if(!v.includes(x))v.push(x)}const m=Math.max(...v);const dn={ma:'maandag',di:'dinsdag',wo:'woensdag',do:'donderdag',vr:'vrijdag'};return tx(`Ijsjes verkocht: ${d.map((x,i)=>dn[x]+' '+v[i]).join(', ')}. Op welke dag zijn de meeste ijsjes verkocht?`,dn[d[v.indexOf(m)]],d.filter((x,i)=>i!==v.indexOf(m)).map(x=>dn[x]),`Het hoogste getal is ${m}.`)},
 ()=>{const v=[R(2,12),R(2,12),R(2,12)];const t=v.reduce((a,b)=>a+b,0);return mc(`In een tabel staat: ${v.join(', ')} boeken gelezen. Hoeveel boeken zijn dat samen?`,t,[t+1,t-1,Math.max(...v),t+5],`${v.join(' + ')} = ${t}.`)}
];
V.grafiek=V.tabel;V.lijngrafiek=V.tabel;V.taartdiagram=V.tabel;
V.spiegel=[
 ()=>{const f=[['een vierkant',4],['een rechthoek',2],['een cirkel','heel veel'],['een gelijkzijdige driehoek',3]];const [n,a]=P(f);return tx(`Hoeveel symmetrieassen heeft ${n}?`,String(a),['1','2','3','4','heel veel','geen'].filter(x=>x!==String(a)),`Een symmetrieas is een lijn waarover je de vorm kunt spiegelen.`)},
 ()=>{const ok=['A','H','M','T','U','V','W','O','X'],no=['F','G','J','K','L','N','P','R','S','Z'];return tx(`Welke letter heeft een spiegellijn (links en rechts hetzelfde)?`,P(ok),S(no).slice(0,3),'Bij deze letter zijn links en rechts hetzelfde.')}
];
V.liniaal=[
 ()=>{const a=R(1,5),l=R(3,12);return mc(`Een potlood begint bij ${a} cm en eindigt bij ${a+l} cm op de liniaal. Hoe lang is het potlood?`,l,[a+l,l+1,l-1,a],`${a+l} - ${a} = ${l} cm.`,x=>N(x)+' cm')},
 ()=>{const mm=R(1,9)*10;return mc(`Hoeveel centimeter is ${mm} millimeter?`,mm/10,[mm,mm/100,mm/10+1,mm/10-1],`10 mm is 1 cm. ${mm} : 10 = ${mm/10}.`,x=>N(x)+' cm')}
];
V.thermometer=[
 ()=>{const a=R(2,25),d=R(2,10);return mc(`Het is ${a} °C. Het wordt ${d} graden warmer. Hoeveel is het nu?`,a+d,[a-d>0?a-d:a+d+2,a+d+1,a+d-1,d],`${a} + ${d} = ${a+d} °C.`,x=>x+' °C')},
 ()=>{const f=[['Bij hoeveel graden Celsius kookt water?','100 °C',['0 °C','50 °C','37 °C']],['Bij hoeveel graden Celsius bevriest water?','0 °C',['10 °C','100 °C','50 °C']]];const [q,a,w]=P(f);return tx(q,a,w,`Het antwoord is ${a}.`)}
];
V.getallenlijn=[
 ()=>{const s=P([2,5,10]),a=R(0,5)*s,n=R(3,7);return mc(`Op een getallenlijn zijn de stapjes ${s}. Je begint bij ${a}. Waar sta je na ${n} stapjes?`,a+s*n,[a+s*(n-1),a+s*(n+1),a+n,s*n],`${a} + ${n} × ${s} = ${a+s*n}.`)},
 ()=>{const a=R(10,40)*2;return mc(`Welk getal staat precies in het midden tussen ${a} en ${a+10}?`,a+5,[a+4,a+6,a+10,a+2],`Het midden is ${a} + 5 = ${a+5}.`)}
];
V.ordenen=[
 ()=>{const s=new Set();while(s.size<4)s.add(R(10,990));const a=[...s],m=Math.max(...a);return tx(`Welk getal is het grootst?`,N(m),a.filter(x=>x!==m).map(N),`Kijk eerst naar het aantal cijfers, dan naar het eerste cijfer. Het grootste is ${m}.`)},
 ()=>{const s=new Set();while(s.size<4)s.add(R(10,990));const a=[...s].sort((x,y)=>x-y);const f=l=>l.join(' - ');return tx(`Zet van klein naar groot: ${S(a).join(', ')}.`,f(a),[f(a.slice().reverse()),f([a[1],a[0],a[2],a[3]]),f([a[0],a[2],a[1],a[3]]),f([a[0],a[1],a[3],a[2]])],`Begin bij het kleinste getal.`)},
 ()=>{const s=S([2,3,4,5,6,8]).slice(0,4);const m=Math.min(...s);return tx(`Welke breuk is het grootst?`,`1/${m}`,s.filter(x=>x!==m).map(x=>`1/${x}`),`Hoe kleiner het getal onder de streep, hoe groter het stukje.`)}
];
V.blokken=[
 ()=>{const l=R(2,4),r=R(2,4),c=R(2,4);return mc(`Een bouwwerk heeft ${l} lagen van ${r} bij ${c} blokjes. Hoeveel blokjes zijn dat?`,l*r*c,[l+r+c,r*c,l*r*c+r,l*r*c-c],`Per laag ${r*c} blokjes. ${l} lagen: ${l*r*c}.`)}
];
V.kaart=[
 ()=>{const s=P(['noorden','oosten','zuiden','westen']);const m={noorden:'zuiden',oosten:'westen',zuiden:'noorden',westen:'oosten'};return tx(`Je loopt naar het ${s} en draait helemaal om. In welke richting loop je dan?`,m[s],Object.values(m).filter(x=>x!==m[s]).concat(['midden']),`Omdraaien is de andere kant op: het ${m[s]}.`)},
 ()=>{const a=R(2,9),b=R(2,9);return mc(`Je loopt ${a} blokken naar rechts en ${b} blokken omhoog. Hoeveel blokken loop je in totaal?`,a+b,[a*b,a+b+1,a+b-1,Math.abs(a-b)],`${a} + ${b} = ${a+b}.`)}
];
V.kommagetallen=[
 ()=>{const a=R(1,9),b=R(1,9),c=P([0.25,0.5,0.75]),d=P([0.25,0.5,0.75]);const t=Math.round((a+b+c+d)*100)/100;return mc(`€${a} en ${c*100} cent plus €${b} en ${d*100} cent is ...`,t,[t+1,t-1,t+.5,t-.5],`Tel de euro's en de centen apart op: ${E(t)}.`,E)},
 ()=>{const a=R(11,99)/10,b=R(11,99)/10;const t=Math.round((a+b)*10)/10;return mc(`${N(a)} + ${N(b)} = ?`,t,[t+1,t-1,t+.1,t-.1],`Tel de hele getallen en de tienden op: ${N(t)}.`)},
 ()=>{const c=R(1,9)*10;return mc(`Hoeveel euro is ${c} cent?`,c/100,[c,c/10,c/100+1,c/100+.5],`100 cent is 1 euro. ${c} : 100 = ${N(c/100)}.`,x=>E(x))}
];

V.oppervlakte.push(
 ()=>{const l=R(2,9),b=R(2,9),w=P(W);return mc(`${w} legt tegels van 1 bij 1. De vloer is ${l} tegels lang en ${b} tegels breed. Hoeveel tegels heeft ${w} nodig?`,l*b,[l+b,2*(l+b),l*b+l,l*b-1],`${l} × ${b} = ${l*b} tegels.`)},
 ()=>{const l=R(3,8),b=R(2,6);const a=l*b;return mc(`Een tuin is ${l} bij ${b} meter. Hoeveel vierkante meter is dat?`,a,[l+b,2*(l+b),a+l,a-b],`${l} × ${b} = ${a} vierkante meter.`,x=>N(x)+' m²')},
 ()=>{const l=R(2,6),b=R(2,5),k=R(1,3);const a=l*b+k;return mc(`Een figuur bestaat uit een rechthoek van ${l} bij ${b} hokjes en ${k} extra hokje${k>1?'s':''}. Hoeveel hokjes zijn het samen?`,a,[l*b,l+b+k,a+1,a-1],`${l} × ${b} = ${l*b}. Plus ${k} is ${a}.`)}
);
V.omtrekraster.push(
 ()=>{const l=R(2,9),b=R(2,9);return mc(`Een tuin is ${l} meter lang en ${b} meter breed. Je wilt een hek rondom zetten. Hoeveel meter hek heb je nodig?`,2*(l+b),[l*b,l+b,2*l+b,2*(l+b)+2],`Rondom is 2 × ${l} + 2 × ${b} = ${2*(l+b)} meter.`,x=>N(x)+' m')},
 ()=>{const z=R(2,9);return mc(`Een vierkante tafel heeft zijden van ${z} dm. Hoe lang is de rand?`,4*z,[z*z,2*z,z+4,z*3],`4 × ${z} = ${4*z} dm.`,x=>N(x)+' dm')}
);
V.pizza.push(
 ()=>{const d=P([2,4,8]),k=R(1,d-1);return tx(`Een reep chocola heeft ${d} stukjes. Jij eet ${k} stukje${k>1?'s':''}. Welk deel is dat van de hele reep?`,`${k}/${d}`,[`${d}/${k}`,`${k}/${d+2}`,`${d-k}/${d+1}`,`${k+1}/${d}`],`${k} van de ${d} stukjes: ${k}/${d}.`)},
 ()=>{const d=P([3,6]),k=R(1,d-1);return tx(`Een koek is verdeeld in ${d} gelijke stukken. ${k} stuk${k>1?'ken':''} zijn op. Welk deel is nog over?`,`${d-k}/${d}`,[`${k}/${d}`,`${d}/${d-k}`,`${d-k}/${d+1}`,`${k}/${d-k}`],`${d} - ${k} = ${d-k}. Over is ${d-k}/${d}.`)},
 ()=>{const t=P([6,8,10,12,16]);return mc(`Een taart heeft ${t} stukken. Je eet de helft. Hoeveel stukken zijn dat?`,t/2,[t/2+1,t/2-1,t,t/4],`De helft van ${t} is ${t/2}.`)}
);
V.breukplaatje=V.pizza;
V.blokken.push(
 ()=>{const r=R(2,5),c=R(2,5);return mc(`Een laag bestaat uit ${r} rijen met ${c} blokjes. Hoeveel blokjes zijn er in één laag?`,r*c,[r+c,r*c+1,r*c-1,2*(r+c)],`${r} × ${c} = ${r*c}.`)},
 ()=>{const k=R(2,5);return mc(`Een torentje is ${k} blokjes hoog. Je maakt er ${k+R(1,3)} naast elkaar... `.replace('... ','.')+` Hoeveel blokjes zijn het samen als je ${k} torentjes van ${k} blokjes hebt?`,k*k,[k+k,k*k+k,k*k-1,k*3],`${k} × ${k} = ${k*k}.`)}
);
V.spiegel.push(
 ()=>{const f=[['een vlinder','Ja'],['een gewone sok','Nee'],['een stoel van voren gezien','Ja'],['de letter R','Nee'],['de letter H','Ja'],['de letter F','Nee']];const [n,a]=P(f);return tx(`Kun je ${n} in het midden spiegelen, zodat links en rechts gelijk zijn?`,a,['Ja','Nee','Soms','Alleen een deel'].filter(x=>x!==a),`${a==='Ja'?'Links en rechts zijn gelijk.':'Links en rechts zijn niet gelijk.'}`)}
);
V.verhoudingen=V.vermenigvuldigen;V.procenten=V.breuken;V.gemiddelde=V.tabel;V.negatief=V.thermometer;
V.inhoud=V.meten;V.schaal=V.meten;V.breukkomma=V.kommagetallen;V.hoeken=V.spiegel;V.maatbeker=V.meten;V.vooraanzicht=V.spiegel;
return V;
};
