/* Toetskikker: extra rekenvormen zoals scholen ze geven, voor alle rekenmethodes (dec 2026).
   Cijferend vermenigvuldigen, delen met happen of staartdeling, volgorde van bewerkingen en snelheid.
   Geen eigen onderdeel: de vormen worden gemengd in de bestaande onderdelen (vermenigvuldigen, delen, meten),
   zodat niveau, herhaling en voortgang van de app gewoon blijven werken. Niets in app.js is hiervoor aangepast. */
(function(){
const prev=window.TK_GENX;if(!prev)return;
window.TK_GENX=function(H){
prev(H);
const {GEN,pick:P,rnd:R,shuf:S,nl:N,opts}=H;
const ok=q=>q&&q.q&&q.a&&Array.isArray(q.o)&&q.o.length===4&&new Set(q.o).size===4&&q.o.includes(q.a)&&!/NaN|undefined|Infinity/.test(JSON.stringify(q));
const mc=(q,ans,c,u,f)=>{const r=opts(ans,c,f||(x=>N(x)));return{q,a:r.a,o:r.o,u}};
const wrap=(k,kans,vormen)=>{const o=GEN[k];if(!o)return;
  GEN[k]=function(){
    if(!g5()&&Math.random()<kans){for(let t=0;t<6;t++){let q=null;try{q=P(vormen)()}catch(e){}if(ok(q))return q}}
    return o();
  }};
const lv=()=>{try{return H.lv()}catch(e){return 2}};
const g6=()=>!!window.TK_G6||!!window.TK_G5;/* groep 5 en lager doet dit nog niet */
const g5=()=>!!window.TK_G5;

/* cijferend vermenigvuldigen: onder elkaar of kolomsgewijs, het rekent hetzelfde */
const VERM=[
 ()=>{const a=R(23,89),b=R(12,39);if(b%10===0)return null;const t=a*b,t1=b%10,t10=b-t1,d1=a*t1,d10=a*t10;
  return mc(`Reken uit, onder elkaar of kolomsgewijs: ${a} × ${b} = ?`,t,[d10+d1+a,d1+a*(t10/10),t+10,t-a,d1+d10-10],
   `Splits ${b} in ${t10} en ${t1}. ${a} × ${t1} = ${N(d1)} en ${a} × ${t10} = ${N(d10)}. Samen ${N(d1)} + ${N(d10)} = ${N(t)}. Onder elkaar zet je bij de tientallen een 0, dat is dezelfde som.`)},
 ()=>{const a=R(23,89),b=R(12,39);if(b%10===0)return null;const t1=b%10,d1=a*t1;
  return mc(`Je rekent ${a} × ${b} onder elkaar. Je begint met de eenheden. Wat is de eerste stap: ${a} × ${t1} = ?`,d1,[d1+a,d1-a,d1+10,a+t1],
   `Eerst vermenigvuldig je met de eenheden van ${b}: ${a} × ${t1} = ${d1}. Daarna reken je met de tientallen.`)},
 ()=>{const a=R(23,89),b=R(12,39);if(b%10===0)return null;const t10=b-b%10,d10=a*t10,t=a*b;
  return mc(`Bij ${a} × ${b} reken je ook ${a} × ${t10}. Wat komt daar uit? (Vergeet de nul niet.)`,d10,[d10/10,d10*10,d10+a,d10-t10],
   `${a} × ${t10} is ${a} × ${t10/10} = ${N(d10/10)} met een 0 erachter: ${N(d10)}. Samen met de eenheden is de uitkomst ${N(t)}.`)}
];

const VERM3=[
 ()=>{const a=R(112,498),b=R(3,9),t=a*b;
  return mc(`${N(a)} × ${b} = ?`,t,[t+10,t-10,t+100,t-a],
   `Splits ${N(a)} in honderdtallen, tientallen en eenheden. ${N(a-a%100)} × ${b} = ${N((a-a%100)*b)}, ${N(a%100)} × ${b} = ${N((a%100)*b)}. Samen ${N(t)}.`)}
];

/* delen: happen of staartdeling, zonder rest */
const DEEL=[
 ()=>{const d=R(3,9),q=R(112,399);if(q%10===0)return null;const n=d*q,h=Math.floor(q/100)*100,r=q-h;
  return mc(`${N(n)} : ${d} = ?`,q,[q+10,q-10,q+100,q-1],
   `Happen: ${d} × ${h} = ${N(d*h)}, dan blijft ${N(n-d*h)} over. ${N(n-d*h)} : ${d} = ${r}. Samen ${h} + ${r} = ${q}. Staartdeling geeft hetzelfde antwoord.`)},
 ()=>{const d=R(4,9),q=R(12,48),n=d*q;
  return mc(`${n} : ${d} = ?`,q,[q+1,q-1,q+10,q-10],
   `Splits: ${d} × ${Math.floor(q/10)*10} = ${d*Math.floor(q/10)*10}. Er blijft ${n-d*Math.floor(q/10)*10} over, en ${n-d*Math.floor(q/10)*10} : ${d} = ${q%10}. Antwoord: ${q}.`)},
 ()=>{const d=R(3,9),q=R(14,60),r=R(1,d-1),n=d*q+r;
  return mc(`Een staartdeling: ${n} : ${d}. Wat is de rest?`,r,[r+1,d-r,q%10+1,d],
   `${d} × ${q} = ${d*q}. ${n} - ${d*q} = ${r}. De rest is ${r}. De rest is altijd kleiner dan ${d}.`,x=>String(x))},
 ()=>{const d=R(3,9),q=R(14,60),r=R(1,d-1),n=d*q+r,pk=P(['koekjes','knikkers','stickers','kaarten']);
  return mc(`Je verdeelt ${n} ${pk} eerlijk over ${d} kinderen. Hoeveel krijgt elk kind, zonder de rest mee te rekenen?`,q,[q+1,q-1,q+r,q*2],
   `${d} × ${q} = ${d*q}. Dat past, er blijven ${r} over. Elk kind krijgt ${q}, en ${r} ${pk} kun je niet eerlijk verdelen.`)}
];

/* volgorde van bewerkingen (rekenregels), vanaf groep 7 */
const VOLG=[
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return mc(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c,a+b*c+1],
   `Keer gaat voor plus. Eerst ${b} × ${c} = ${b*c}, dan ${a} + ${b*c} = ${a+b*c}.`)},
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return mc(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,[a+b*c,a+b+c,(a+b)*c+c,(a+b)*c-1],
   `Haakjes gaan voor. Eerst ${a} + ${b} = ${a+b}, dan ${a+b} × ${c} = ${(a+b)*c}.`)},
 ()=>{const c=R(2,6),b=R(2,9),a=R(20,60);const t=a-b*c;if(t<1)return null;return mc(`${a} - ${b} × ${c} = ?`,t,[(a-b)*c,a-b-c,a-b*c+c,a-b*c-c],
   `Keer gaat voor min. Eerst ${b} × ${c} = ${b*c}, dan ${a} - ${b*c} = ${t}.`)}
];

/* snelheid en afstand */
const SNEL=[
 ()=>{const v=P([10,12,15,20,30,40,60,80,90]),t=R(2,5);return mc(`Een fietser rijdt ${v} kilometer per uur. Hoeveel kilometer fietst hij in ${t} uur?`,v*t,[v+t,v*t+v,v*(t+1),v*t-v],
   `Per uur ${v} km. In ${t} uur: ${t} × ${v} = ${v*t} km.`,x=>N(x)+' km')},
 ()=>{const v=P([20,40,60,80,100]);return mc(`Een auto rijdt ${v} kilometer per uur. Hoeveel kilometer rijdt de auto in een half uur?`,v/2,[v,v/4,v*2,v/2+10],
   `Een half uur is de helft van een uur. De helft van ${v} is ${v/2} km.`,x=>N(x)+' km')},
 ()=>{const v=P([15,20,30,40,60,80]),t=R(2,6),d=v*t;return mc(`Een trein legt ${d} kilometer af in ${t} uur. Hoeveel kilometer per uur is dat?`,v,[d-t,d+t,v+10,v*2],
   `${d} km in ${t} uur. Per uur: ${d} : ${t} = ${v} km.`,x=>N(x)+' km per uur')},
 ()=>{const v=P([5,6,8,10,12]),d=v*R(2,5),t=d/v;return mc(`Een hardloper rent ${v} kilometer per uur. Hoe lang doet hij over ${d} kilometer?`,t,[t+1,t*2,d-v,v],
   `${d} km : ${v} km per uur = ${t} uur.`,x=>N(x)+' uur')}
];

wrap('vermenigvuldigen',.28,VERM);const o0=GEN.vermenigvuldigen;GEN.vermenigvuldigen=function(){if(!g6()&&Math.random()<.1){for(let t=0;t<6;t++){let q=null;try{q=P(VERM3)()}catch(e){}if(ok(q))return q}}return o0()};
wrap('delen',.3,DEEL);const od=GEN.delen;GEN.delen=function(){let q=od();if(g6()&&q&&/^[\d.]+ : \d = \?$/.test(q.q)&&+String(q.a).replace(/\./g,'')>=100){q=od()}return q};
/* volgorde en snelheid alleen voor groep 7 en 8 (niet bij groep 6 of lager) */
const o1=GEN.vermenigvuldigen;GEN.vermenigvuldigen=function(){if(!g6()&&lv()>=2&&Math.random()<.18){for(let t=0;t<6;t++){let q=null;try{q=P(VOLG)()}catch(e){}if(ok(q))return q}}return o1()};
const o2=GEN.meten;if(o2)GEN.meten=function(){if(!g6()&&Math.random()<.25){for(let t=0;t<6;t++){let q=null;try{q=P(SNEL)()}catch(e){}if(ok(q))return q}}return o2()};

/* plaatswaarde en grote getallen (Getal en Ruimte Junior, Wereld in Getallen), vanaf groep 6 */
const PL=['eenheden','tientallen','honderdtallen','duizendtallen','tienduizendtallen','honderdduizendtallen','miljoenen'];
const PLAATS=[
 ()=>{const n=R(5,7),dg=[];while(dg.length<n){const d=R(1,9);if(!dg.includes(d))dg.push(d)}
  const i=R(0,n-1),d=dg[i],pw=n-1-i,getal=+dg.join(''),w=d*Math.pow(10,pw);
  return mc(`Wat is de waarde van het cijfer ${d} in ${N(getal)}?`,w,[w*10,w/10,d,d*Math.pow(10,pw+(pw<6?1:-1))],
   `Het cijfer ${d} staat bij de ${PL[pw]}. Dus ${d} × ${N(Math.pow(10,pw))} = ${N(w)}.`)},
 ()=>{const a=R(1,9),b=R(1,9),t=a*1000000+b*100000;
  return mc(`Schrijf als getal: ${a} miljoen en ${b} honderdduizend.`,t,[a*1000000+b*10000,a*100000+b*100000,a*1000000+b*1000,t*10],
   `${a} miljoen is ${N(a*1000000)}. ${b} honderdduizend is ${N(b*100000)}. Samen ${N(t)}.`)},
 ()=>{const d=R(2,8),n=R(10,99)*1000+R(1,9)*100,a=Math.round(n/1000)*1000;if(a===n)return null;
  return mc(`Rond ${N(n)} af op duizendtallen.`,a,[Math.floor(n/1000)*1000===a?a+1000:Math.floor(n/1000)*1000,a+1000,a-1000,Math.round(n/100)*100].filter(x=>x!==a),
   `Kijk naar het cijfer bij de honderdtallen: ${Math.floor(n/100)%10}. ${Math.floor(n/100)%10>=5?'Dat is 5 of meer, dus naar boven afronden':'Dat is minder dan 5, dus naar beneden afronden'}: ${N(a)}.`)}
];
if(GEN.ordenen){const oo=GEN.ordenen;GEN.ordenen=function(){if(!g5()&&Math.random()<.3){for(let t=0;t<6;t++){let q=null;try{q=P(PLAATS)()}catch(e){}if(ok(q))return q}}return oo()}}
};
})();
