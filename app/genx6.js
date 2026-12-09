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
/* ---------- extra groep 6 (9 dec 2026): eigen vragen voor hoeken, aanzichten, maatbeker en breuk/kommagetal, en meer variatie ---------- */
const deg6=x=>x+'°',cm6=x=>N(x)+' cm',ml6=x=>N(x)+' ml';
V.hoeken=[
 ()=>{const g=P([20,30,40,45,50,60,70,80,90,100,110,120,135,150,160]);const a=g<90?'scherpe hoek':g===90?'rechte hoek':'stompe hoek';return tx(`Een hoek van ${g}° is een...`,a,['scherpe hoek','rechte hoek','stompe hoek','gestrekte hoek'],`Kleiner dan 90° is scherp, precies 90° is recht en groter dan 90° is stomp.`)},
 ()=>{const f=[['een vierkant',4],['een rechthoek',4],['een gewone driehoek met één rechte hoek',1],['een A4-blaadje',4]];const [n,a]=P(f);return tx(`Hoeveel rechte hoeken heeft ${n}?`,String(a),['0','1','2','3','4','5'].filter(x=>x!==String(a)),`${n.charAt(0).toUpperCase()+n.slice(1)} heeft ${a} rechte hoek${a>1?'en':''}.`)},
 ()=>{const k=R(1,4);return mc(`Je draait ${k} kwartslag${k>1?'en':''}. Hoeveel graden is dat?`,90*k,[45*k,90*k+90,90*k-45,k*10],`Een kwartslag is 90°. ${k} × 90 = ${90*k}°.`,deg6)},
 ()=>{const r=['noorden','oosten','zuiden','westen'],s=R(0,3),k=R(1,2);const e=r[(s+k)%4];return tx(`Je kijkt naar het ${r[s]} en draait ${k} kwartslag${k>1?'en':''} rechtsom. Welke kant kijk je op?`,e,r.filter(x=>x!==e),`Rechtsom gaat het van noorden naar oosten, zuiden en westen. Je kijkt nu naar het ${e}.`)},
 ()=>{const h=P([3,9]);return tx(`Om ${h} uur staan de wijzers van de klok in een...`,'rechte hoek',['scherpe hoek','stompe hoek','rechte lijn'],`Om ${h} uur maken de wijzers een hoek van 90°: een rechte hoek.`)},
 ()=>{const g=R(1,8)*10;return mc(`Een rechte hoek wordt verdeeld in twee stukken. Het ene stuk is ${g}°. Hoe groot is het andere stuk?`,90-g,[g,180-g,90-g+10,90+g],`90 - ${g} = ${90-g}°.`,deg6)}
];
V.vooraanzicht=[
 ()=>{const n=R(2,3);return mc(`Een kubus is gemaakt van blokjes: ${n} lang, ${n} breed en ${n} hoog. Hoeveel blokjes zijn het?`,n*n*n,[n*n,n*3,n*n*n+1,n*4],`${n} × ${n} × ${n} = ${n*n*n}.`)},
 ()=>{const v=[R(1,4),R(1,4),R(1,4)];const t=v.reduce((s,x)=>s+x,0);return mc(`Drie torentjes staan naast elkaar: ${v.join(', ')} blokjes hoog. Hoeveel vierkantjes zie je van voren?`,t,[t+1,t-1,Math.max(...v),v.length],`Van voren zie je alle torentjes: ${v.join(' + ')} = ${t}.`)},
 ()=>{const v=[R(1,5),R(1,5),R(1,5),R(1,5)];const m=Math.max(...v);return mc(`Torentjes van ${v.join(', ')} blokjes staan achter elkaar in een rij. Hoe hoog is wat je van voren ziet?`,m,[v.reduce((s,x)=>s+x,0),Math.min(...v),m+1,4],`Achter elkaar zie je alleen de hoogste: ${m} blokjes.`)},
 ()=>{const f=[['kubus','vierkant'],['bal','cirkel'],['blik soep dat rechtop staat','cirkel'],['pak melk dat rechtop staat','vierkant'],['schoenendoos','rechthoek'],['tent (driehoekig dak), van voren','driehoek']];const [n,a]=P(f);return tx(`Welke vorm zie je als je naar een ${n} kijkt${n.includes('van voren')?'':' van boven'}?`,a,['vierkant','cirkel','rechthoek','driehoek'].filter(x=>x!==a),`Je ziet een ${a}.`)},
 ()=>{const f=[['kubus',6,'vlakken'],['balk',6,'vlakken'],['kubus',8,'hoekpunten'],['balk',8,'hoekpunten'],['piramide met een vierkant grondvlak',5,'vlakken']];const [n,a,w]=P(f);return tx(`Hoeveel ${w} heeft een ${n}?`,String(a),['4','5','6','8','12'].filter(x=>x!==String(a)),`Een ${n} heeft ${a} ${w}.`)}
];
V.maatbeker=[
 ()=>{const a=R(1,8)*100,b=R(1,4)*50;if(a+b>1000)return null;return mc(`In een maatbeker zit ${a} ml. Je giet er ${b} ml bij. Hoeveel zit er nu in?`,a+b,[a-b>0?a-b:a+b+100,a+b+50,a+b+100,a],`${a} + ${b} = ${a+b} ml.`,ml6)},
 ()=>{const l=R(1,5);return mc(`Hoeveel milliliter is ${l} liter?`,l*1000,[l*100,l*10,l*1000+100,l*500],`1 liter is 1000 ml. ${l} × 1000 = ${l*1000} ml.`,ml6)},
 ()=>{const f=P([['een halve liter',500],['een kwart liter',250],['anderhalve liter',1500]]);return mc(`Hoeveel ml is ${f[0]}?`,f[1],[f[1]/10,f[1]*2,f[1]+250,100],`1 liter is 1000 ml, dus ${f[0]} is ${f[1]} ml.`,ml6)},
 ()=>{const v=R(1,9)*100;return mc(`Er zit ${v} ml in een fles van 1 liter. Hoeveel kan er nog bij?`,1000-v,[v,1000-v+100,100,1000-v-100],`1 liter is 1000 ml. 1000 - ${v} = ${1000-v} ml.`,ml6)},
 ()=>{const g=P([100,200,250,500]),n=1000/g;return mc(`Je hebt een kan van 1 liter. Hoeveel bekers van ${g} ml kun je ermee vullen?`,n,[n+1,n-1,g/10,n*2],`1 liter is 1000 ml. 1000 : ${g} = ${n}.`)}
];
V.breukkomma=V.kommagetallen.concat([
 ()=>{const f=P([['1/2','0,5'],['1/4','0,25'],['3/4','0,75'],['1/10','0,1'],['3/10','0,3'],['7/10','0,7'],['9/10','0,9'],['1/5','0,2']]);return tx(`Welk kommagetal is ${f[0]}?`,f[1],['0,5','0,25','0,75','0,1','0,3','0,7','0,2','0,4','1,5'].filter(x=>x!==f[1]),`${f[0]} is hetzelfde als ${f[1]}.`)},
 ()=>{const n=R(1,9);return tx(`Hoe schrijf je ${n}/10 als kommagetal?`,`0,${n}`,[`${n},0`,`0,0${n}`,`${n}0`,`1,${n}`],`${n}/10 is ${n} tiende: 0,${n}.`)},
 ()=>{const e=R(1,9),h=P([['een halve',.5],['een kwart',.25],['driekwart',.75]]);return mc(`${e} euro en ${h[0]} euro. Hoeveel euro is dat?`,e+h[1],[e+1,e+h[1]+1,e,e+.1],`Een halve euro is 0,50, een kwart euro is 0,25 en driekwart euro is 0,75. Samen ${E(e+h[1])}.`,E)}
]);
V.spiegel.push(
 ()=>{const k=R(3,6),x=R(1,9),e=2*k-x;if(x===k||e<1||e>10)return null;return mc(`Een stip staat in kolom ${x}. De spiegellijn loopt bij kolom ${k}. In welke kolom komt het spiegelbeeld?`,e,[x,k,e+1,e-1],`De stip staat ${Math.abs(k-x)} kolom${Math.abs(k-x)>1?'men':''} van de lijn. Het spiegelbeeld staat even ver aan de andere kant: kolom ${e}.`,x=>'kolom '+x)},
 ()=>{const d=R(1,6);return mc(`Een punt ligt ${d} hokje${d>1?'s':''} links van de spiegellijn. Hoeveel hokjes ligt het spiegelbeeld rechts van de lijn?`,d,[d*2,d+1,d-1>0?d-1:d+2,0],'Het spiegelbeeld ligt even ver van de lijn, maar aan de andere kant.')},
 ()=>{const ok=['OTTO','WOW','MAM','TOT','AHA'],no=['ANNA','PAP','BOB','KOK','NON','SOS'];return tx('Welk woord blijft hetzelfde als je het in een staande spiegel bekijkt?',P(ok),S(no).slice(0,3),'Alle letters moeten links en rechts gelijk zijn, en het woord moet ook achterstevoren hetzelfde zijn.')}
);
V.pizza.push(
 ()=>{const d=P([2,3,4,5,6]),t=d*R(2,4);return mc(`Een taart heeft ${t} stukjes. Je eet 1/${d} deel van de taart. Hoeveel stukjes zijn dat?`,t/d,[t/d+1,t-t/d,d,t/d-1>0?t/d-1:t/d+2],`${t} : ${d} = ${t/d}.`)},
 ()=>{const d=P([4,6,8,10]),a=R(1,Math.floor(d/2)-1)||1,b=R(1,d-a-1);return tx(`Een pizza heeft ${d} stukken. Jij eet er ${a} en je vriend ${b}. Hoeveel deel is samen op?`,`${a+b}/${d}`,[`${a}/${d}`,`${a+b}/${d*2}`,`${d}/${a+b}`,`${a+b+1}/${d}`],`${a} + ${b} = ${a+b}. Dus ${a+b}/${d}.`)}
);
V.kaart.push(
 ()=>{const k=P([1,2,5,10]),c=R(2,9);return mc(`Op een kaart is 1 cm in het echt ${k} km. Twee dorpen liggen ${c} cm uit elkaar op de kaart. Hoe ver is dat echt?`,k*c,[c,k+c,k*c+k,k*c*10],`${c} × ${k} = ${k*c} km.`,x=>N(x)+' km')},
 ()=>{const c='ABCDEF',x=R(0,4),y=R(1,5);return tx(`Je staat in vakje ${c[x]}${y}. Je gaat 1 vakje naar rechts. Waar kom je uit?`,`${c[x+1]}${y}`,[`${c[x]}${y+1}`,`${c[x+1]}${y+1}`,x>0?`${c[x-1]}${y}`:`${c[x+2]}${y}`],`Naar rechts gaat de letter verder: ${c[x+1]}${y}.`)}
);
V.liniaal.push(
 ()=>{const a=R(10,40),b=R(2,9);if(b>=a)return null;return mc(`Een lint is ${a} cm lang. Je knipt er ${b} cm af. Hoe lang is het lint nu?`,a-b,[a+b,a-b+1,a-b-1,b],`${a} - ${b} = ${a-b} cm.`,cm6)},
 ()=>{const m=R(1,3),c=R(1,9)*10;return mc(`Hoeveel centimeter is ${m} meter en ${c} cm?`,m*100+c,[m+c,m*10+c,m*100+c+10,m*1000+c],`1 meter is 100 cm. ${m*100} + ${c} = ${m*100+c} cm.`,cm6)},
 ()=>{const a=R(3,15),b=R(3,15);return mc(`Twee stokjes van ${a} cm en ${b} cm leg je achter elkaar. Hoe lang samen?`,a+b,[a+b+1,a+b-1,Math.abs(a-b),a*b],`${a} + ${b} = ${a+b} cm.`,cm6)}
);
V.omtrekraster.push(
 ()=>{const z=R(2,9),n=P([3,4,5,6]),nm={3:'driehoek met gelijke zijden',4:'vierkant',5:'vijfhoek met gelijke zijden',6:'zeshoek met gelijke zijden'}[n];return mc(`Een ${nm} heeft zijden van ${z} cm. Hoe lang is de rand samen?`,n*z,[z*z,n+z,(n-1)*z,n*z+z],`${n} × ${z} = ${n*z} cm.`,cm6)},
 ()=>{const l=R(3,9),b=R(1,l-1);return mc(`Een rechthoek is ${l} hokjes lang en ${b} hokjes breed. Hoeveel hokjes is de omtrek?`,2*(l+b),[l*b,l+b,2*l+b,2*(l+b)+2],`2 × ${l} + 2 × ${b} = ${2*(l+b)}.`)}
);
V.blokken.push(
 ()=>{const r=R(2,4),c=R(2,5),l=R(2,3),w=R(1,3);return mc(`Een bouwwerk heeft ${l} lagen van ${r} bij ${c} blokjes. Je haalt er ${w} blokje${w>1?'s':''} af. Hoeveel blijven er?`,l*r*c-w,[l*r*c,l*r*c+w,r*c,l*r*c-w-1],`${l} × ${r} × ${c} = ${l*r*c}. Min ${w} = ${l*r*c-w}.`)}
);
if(V.tijd)V.tijd.push(
 ()=>{const h=R(1,11),m=R(0,11)*5,d=P([10,15,20,25,30,45]);const t=h*60+m+d,hh=Math.floor(t/60)%12||12,mm=t%60;return tx(`Het is ${h}:${String(m).padStart(2,'0')} uur. Hoe laat is het ${d} minuten later?`,`${hh}:${String(mm).padStart(2,'0')}`,[`${h}:${String((m+d)%60).padStart(2,'0')}`,`${hh}:${String((mm+5)%60).padStart(2,'0')}`,`${hh%12+1}:${String(mm).padStart(2,'0')}`],`Tel ${d} minuten bij ${h}:${String(m).padStart(2,'0')} op. Dan is het ${hh}:${String(mm).padStart(2,'0')}.`)},
 ()=>{const u=R(1,3),k=P([15,30,45]);return mc(`Hoeveel minuten is ${u} uur en ${k} minuten?`,u*60+k,[u*100+k,u+k,u*60+k+15,u*60],`1 uur is 60 minuten. ${u*60} + ${k} = ${u*60+k} minuten.`,x=>x+' minuten')}
);
if(V.breuken)V.breuken.push(
 ()=>{const d=P([2,3,4,5,10]),n=d*R(2,10);return mc(`Hoeveel is 1/${d} van ${n}?`,n/d,[n/d+1,n-n/d,n*d,n/d-1>0?n/d-1:n/d+2],`1/${d} van ${n} is ${n} : ${d} = ${n/d}.`)},
 ()=>{const d=P([2,4]),n=d*R(2,8),k=d===2?1:P([1,3]);return mc(`Hoeveel is ${k}/${d} van ${n}?`,n/d*k,[n/d,n-n/d*k,n/d*k+1,n*k],`${n} : ${d} = ${n/d}. Keer ${k} = ${n/d*k}.`)}
);
if(V.meten)V.meten.push(
 ()=>{const k=R(1,9),g=R(1,9)*100;return mc(`Hoeveel gram is ${k} kilo en ${g} gram?`,k*1000+g,[k*100+g,k+g,k*1000+g+100,k*1000],`1 kilo is 1000 gram. ${k*1000} + ${g} = ${k*1000+g} gram.`,x=>N(x)+' gram')},
 ()=>{const km=R(1,9);return mc(`Hoeveel meter is ${km} kilometer?`,km*1000,[km*100,km*10,km*1000+100,km],`1 kilometer is 1000 meter. ${km} × 1000 = ${km*1000} meter.`,x=>N(x)+' meter')}
);

V.maatbeker=V.maatbeker.concat(V.meten||[]);
V.hoeken.push(
 ()=>{const s=new Set();while(s.size<4)s.add(R(2,17)*10);const a=[...s],m=Math.max(...a);return tx(`Welke hoek is het grootst?`,m+'°',a.filter(x=>x!==m).map(x=>x+'°'),`Hoe meer graden, hoe groter de hoek. De grootste is ${m}°.`)},
 ()=>{const h=R(1,6);return mc(`Hoeveel graden zitten er tussen de wijzers om ${h} uur? (tussen twee getallen op de klok zit 30°)`,30*h,[30*h+30,h*10,30*h===30?60:30*h-30,90],`${h} × 30 = ${30*h}°.`,x=>x+'°')},
 ()=>{const s=new Set();while(s.size<4)s.add(R(2,17)*10);const a=[...s],m=Math.min(...a);return tx(`Welke hoek is het kleinst?`,m+'°',a.filter(x=>x!==m).map(x=>x+'°'),`Hoe minder graden, hoe kleiner de hoek. De kleinste is ${m}°.`)}
);
V.spiegel.push(
 ()=>{const k=R(3,6),y=R(1,9),e=2*k-y;if(y===k||e<1||e>10)return null;return mc(`Een stip staat in rij ${y}. De spiegellijn ligt bij rij ${k}. In welke rij komt het spiegelbeeld?`,e,[y,k,e+1,e-1],`Even ver aan de andere kant van de lijn: rij ${e}.`,x=>'rij '+x)}
);
if(V.thermometer)V.thermometer.push(
 ()=>{const a=R(8,25),d=R(2,a-1);return mc(`Het is ${a} °C. Het wordt ${d} graden kouder. Hoeveel is het nu?`,a-d,[a+d,a-d+1,a-d-1,d],`${a} - ${d} = ${a-d} °C.`,x=>x+' °C')},
 ()=>{const a=R(10,30),b=R(1,a-2);return mc(`Overdag is het ${a} °C en 's nachts ${b} °C. Hoeveel graden is het verschil?`,a-b,[a+b,a-b+1,a-b-1,b],`${a} - ${b} = ${a-b} graden.`,x=>x+' graden')}
);

return V;
};
